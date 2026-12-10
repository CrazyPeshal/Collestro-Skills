# Performance - Depth Reference

This file is the mechanics layer of performance knowledge in `collestro-web`. The other layers stay deliberately shallow per topic so they can be enforced; this one goes deep so it can be used to debug. Read it when a number is wrong and someone asks why.

How this file relates to the rest of the knowledge base:

- `laws/web-architecture-laws.md` - LAW-WEB-03 (hydration cost), LAW-WEB-04 (bundle size), LAW-WEB-05 (layout thrashing), LAW-WEB-10 (CLS reservation), LAW-WEB-11 (latency perception), and LAW-WEB-13 (re-render locality) explain *why* the mechanics below matter.
- `rules/web-rule-catalog.md` - R-WEB-41..R-WEB-48 turn the highest-leverage mechanics into review-enforceable rules. This file does not restate them; it explains the machinery behind them.
- `checklists/web-production-controls.md` - PR-031 (CDN), PR-032 (image optimization), and PR-033 (bundle size) keep the fixes operational in production.
- `references/state-and-data-patterns.md` covers data-layer patterns (caching, invalidation, request waterfalls) at the state level; section 4 and section 6 here cover their performance cost at the browser level.
- `faq/web-faq.md` carries the one-question-one-answer form of the same problems.

Conventions used here: all numbers are field percentiles unless marked lab; all byte sizes are compressed (gzip or brotli) unless marked raw; every snippet is minimal, not production-complete.

## Table of contents

- [1. Core Web Vitals mechanics](#1-core-web-vitals-mechanics)
- [2. Bundle analysis and reduction](#2-bundle-analysis-and-reduction)
- [3. Rendering performance](#3-rendering-performance)
- [4. Network performance](#4-network-performance)
- [5. Server performance basics for frontend developers](#5-server-performance-basics-for-frontend-developers)
- [6. React-specific costs](#6-react-specific-costs)
- [7. Next.js-specific patterns](#7-nextjs-specific-patterns)
- [8. Performance budgets in CI](#8-performance-budgets-in-ci)
- [9. Measurement playbook](#9-measurement-playbook)
- [10. Anti-pattern gallery](#10-anti-pattern-gallery)
- [11. Cross-reference index](#11-cross-reference-index)
- [12. Maintenance notes](#12-maintenance-notes)
- [13. Worked triage walkthroughs](#13-worked-triage-walkthroughs)
- [14. Performance review quick reference](#14-performance-review-quick-reference)
- [15. Reading paths and closing summary](#15-reading-paths-and-closing-summary)
- [16. Hydration cost in depth](#16-hydration-cost-in-depth)
- [17. Third-party script governance](#17-third-party-script-governance)
- [18. Glossary](#18-glossary)
- [19. Appendix: environment presets and device classes](#19-appendix-environment-presets-and-device-classes)
- [20. Advanced debugging: from aggregate number to line of code](#20-advanced-debugging-from-aggregate-number-to-line-of-code)
- [21. The performance decision log](#21-the-performance-decision-log)
- [22. Frequently confused pairs](#22-frequently-confused-pairs)
- [23. Quick-reference card](#23-quick-reference-card)
- [24. Source provenance and further reading](#24-source-provenance-and-further-reading)

## 1. Core Web Vitals mechanics

### 1.1 What each vital measures, exactly

Core Web Vitals are three user-centered metrics with one contract: they are reported as the 75th percentile of real visits per page group, split by mobile and desktop. A page "passes" when its p75 field value is in the "good" range for all three.

| Metric | Question it answers | Good | Needs improvement | Poor | Reported as |
| --- | --- | --- | --- | --- | --- |
| LCP | "Did the main content appear fast?" | <= 2.5 s | <= 4.0 s | > 4.0 s | p75 of page loads |
| INP | "Did the page respond to me when I interacted?" | <= 200 ms | <= 500 ms | > 500 ms | p75 of interactions |
| CLS | "Did the page jump around while I used it?" | <= 0.1 | <= 0.25 | > 0.25 | p75 of page loads |

Three properties of the contract matter more than the thresholds themselves:

1. **p75, not average.** The average hides the tail, and the tail is where churn lives. Any internal dashboard that reports means or medians is measuring a different thing than the search ranking report is.
2. **Per page group, not per site.** A homepage at 1.8 s LCP does not compensate a product page at 5.5 s. Aggregate site scores are a management number, not an engineering one.
3. **Field data wins.** Lab numbers (Lighthouse, DevTools traces) are hypotheses generators; the verdict comes from real-user data.

LCP is measured from navigation start to the paint of the largest content element. INP is measured per interaction as input delay + event processing + next paint, and the report is the worst-ish interaction at p75 (technically the highest of per-page interaction samples at p75 of that distribution). CLS sums layout-shift scores over the page's lifetime using session windows.

### 1.2 LCP - largest contentful paint

#### What can be the LCP element

The browser tracks candidate elements and upgrades the candidate as the page paints. The final candidate is the largest of:

- an `<img>` element (poster image for `<video>` counts too),
- an `<image>` inside a first-screen `<svg>`,
- an element with a background image set via the `url()` function (CSS gradients do not count),
- a block-level element containing text nodes.

Notable exclusions and traps:

- Elements with `opacity: 0` or `visibility: hidden` do not become candidates until visible.
- `loading="lazy"` images are excluded from candidacy entirely, which is why lazy-loading the hero is a classic self-inflicted LCP regression.
- The candidate only changes while the page is loading; the first user interaction (scroll, keypress, click) stops candidate updates and freezes the metric.
- Margins and padding do not count toward size, only the content box.

#### The four phases and their levers

| Phase | What happens | Typical share on slow pages | Levers |
| --- | --- | --- | --- |
| TTFB | Server, network, redirects | 20-60% | HTML caching, CDN, fewer redirects (see section 5) |
| Resource discovery | Browser finds the LCP resource | 0-20% | Preload, `fetchpriority`, non-blocking markup, no lazy on hero |
| Resource load | Bytes for the LCP resource arrive | 20-60% | Right-sized image, modern format, CDN, cache |
| Render delay | Resource arrived but paint is blocked | 0-40% | No render-blocking JS on the path, CSS discipline, fonts not delaying paint |

The render-delay row is the one teams forget: a fully downloaded hero image still paints late if the main thread is busy parsing JavaScript or if CSS blocks. On client-heavy single-page apps the "LCP resource" is often JavaScript itself, and the render delay is hydration.

#### Causes seen in the field, ranked by frequency

1. **No image optimization pipeline.** Full-resolution JPEGs over a slow origin. Fix: image CDN or build-time variants (`srcset`/`sizes`), AVIF/WebP, correct `sizes` (PR-032).
2. **Hero image lazy-loaded.** Fix: `loading="eager"` (the default) plus `fetchpriority="high"` on the LCP image only.
3. **Render-blocking chain.** Synchronous scripts before the content, or CSS whose render-blocking set includes styles only a modal uses. Fix: split critical CSS, defer scripts.
4. **Client-rendered shell.** Empty HTML that waits for JS, then for data, then paints. Fix: server render or stream the shell (section 5.2, section 7.1).
5. **Slow TTFB on dynamic HTML.** Fix: cache HTML at the edge with revalidation; measure with the TTFB phase table in section 5.1.
6. **Redirect chains on landing URLs.** Each hop is a full round trip before any byte of page.

#### Snippet: the hero image, done deliberately

```html
<!-- LCP candidate: state its priority explicitly, reserve its space,
     and make the browser download the right variant on the first try. -->
<img
  src="/img/hero-1200.avif"
  srcset="/img/hero-800.avif 800w, /img/hero-1200.avif 1200w, /img/hero-1800.avif 1800w"
  sizes="(max-width: 800px) 100vw, 1200px"
  fetchpriority="high"
  width="1200"
  height="675"
  alt="Product overview diagram"
/>
```

`fetchpriority="high"` replaces the older `rel=preload` hero trick and avoids the double-download footgun (preloaded URL not matching the `srcset` selection byte-for-byte). `width`/`height` exist for CLS, not LCP, but setting both in one element is the habit that survives code review.

#### Snippet: instrumenting LCP in the field

```ts
import { onLCP, onINP, onCLS } from 'web-vitals';

// Attribution build: adds `attribution` describing WHICH element and phase.
onLCP((metric) => {
  // metric.value - the ms at p75-relevant sampling granularity
  // metric.entries - PerformanceEntry list, last one is the final candidate
  // metric.attribution.elementSelector - CSS path of the LCP element
  // metric.attribution.url - the LCP resource URL if the element is media
  sendToAnalytics('lcp', metric);
});
```

Ship this on real pages for one sprint before optimizing anything. The attribution selector answers "what is actually the LCP element" for real users, which routinely differs from what the team guessed (it is frequently a text block or a footer-visible banner, not the hero).

### 1.3 INP - interaction to next paint

#### Anatomy of one interaction

INP decomposes each interaction into three phases, and the fixes differ per phase:

| Phase | Definition | Dominant causes | Fix direction |
| --- | --- | --- | --- |
| Input delay | Time from input event to when its handler starts running | Long tasks queued ahead; main thread blocked by hydration | Shorten or break long tasks (section 3.2) |
| Processing | Handler execution | Heavy synchronous work in handlers; oversized re-renders triggered synchronously | Move work off the critical path; smaller updates (section 3.3, section 6) |
| Presentation | Style/layout/paint/commit of the resulting frame | Layout thrash; large DOM diffs; big style recalcs | Composite-only changes; smaller DOM (section 3.1, 3.6) |

INP replaced FID because FID measured only input delay - it ignored the work the page did in the handler, which is exactly where apps hurt themselves. A page with instant handler start and 900 ms of synchronous rendering inside the handler scored a perfect FID.

#### Causes seen in the field, ranked by frequency

1. **Hydration still in progress when the user interacts.** The handler exists but React has not attached it, or a long hydration task sits in the queue. INP samples early interactions disproportionately; first-click latency is a hydration problem. Fix: less client JS (section 2), streamed/partial hydration (section 7.1).
2. **One long task from a click handler.** Sorting 10,000 rows synchronously, parsing a 5 MB payload, or running a sync DOM measurement loop. Fix: chunk work with `scheduler.yield()`, move to a worker, or move to the server.
3. **Re-render cascade inside the handler.** The click updates a top-level store; the whole page re-renders before paint. Fix: re-render locality (LAW-WEB-13, section 6.1).
4. **Forced synchronous layout in the handler.** Reading `offsetHeight` after writing style, in a loop. Fix: batch reads and writes (section 3.6).

#### Snippet: yielding to keep the main thread responsive

```ts
async function saveAndRefresh(items: Item[]) {
  for (const item of items) {
    process(item);                    // synchronous chunk, a few ms
    if (needsYield()) {
      // Hand control back so pending input events can run.
      // scheduler.yield is the intended API; fall back to a macrotask.
      if ('scheduler' in window && 'yield' in (window.scheduler as any)) {
        await (window.scheduler as any).yield();
      } else {
        await new Promise((r) => setTimeout(r, 0));
      }
    }
  }
}
```

#### Snippet: measuring what interactions actually cost

```ts
// Long tasks (>50ms) correlate with input delay: whatever blocks now
// will block the next click too.
new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    report('longtask', {
      duration: Math.round(entry.duration),
      start: Math.round(entry.startTime),
    });
  }
}).observe({ type: 'longtask', buffered: true });
```

Lab tools approximate INP with Total Blocking Time (TBT) - the sum over long tasks of the time beyond 50 ms. TBT has no threshold of its own; treat it as "how much queue-able work did load create", and expect field INP to disagree with it when the disagreement is about interactions that happen after load.

### 1.4 CLS - cumulative layout shift

#### Score mechanics

A layout shift is recorded when a visible element changes its start position between two frames (size-only changes do not count; moving does). The shift score is:

```
score = impact fraction x distance fraction
```

- impact fraction: viewport area covered by the union of everything that moved (plus the stable elements around it),
- distance fraction: the largest movement, divided by viewport dimension, capped at 1.

Two mitigations are built in and matter when debugging:

1. **500 ms input exemption.** Shifts within 500 ms of a real user input (click, keydown, pointer down) are excluded. A dropdown that pushes content when *the user* opened it is not penalized; one that opens itself is.
2. **Session windows.** Shifts accumulate in windows of up to 5 s with a 1 s gap threshold, and the final CLS is the max window sum, not the raw total. Many tiny jitters inside one scroll session therefore count once at the window level.

#### Causes seen in the field, ranked by frequency

1. **Images and video without reserved space.** The classic. Fix: `width`/`height` attributes or CSS `aspect-ratio` (LAW-WEB-10).
2. **Web font swap.** Fallback font renders, real font arrives with different metrics, text reflows. Fix: `font-display: optional`, or metric-matched fallbacks via `size-adjust` (section 4.3).
3. **Injected content above existing content.** Cookie banners, announcement bars, lazy-hydrated headers, ads. Fix: reserve the space up front, or inject below the fold, or animate with `transform` (which does not shift layout).
4. **Late-loading embeds.** Maps, social widgets, consent iframes that resolve after first paint. Fix: wrapper with reserved dimensions + skeleton.
5. **State-driven skeleton swaps with different heights than content.** A 60 px skeleton replaced by an 84 px card is a shift. Fix: skeletons match final geometry.

#### Snippet: reserving space for arbitrary media

```css
/* Reserve by ratio, independent of intrinsic size or format. */
.media-frame {
  aspect-ratio: 16 / 9;
  width: 100%;
  /* background acts as the pre-load placeholder and prevents a flash */
  background: #ececec;
  contain: layout; /* keep reservation immune to inner reflow */
}
.media-frame > img,
.media-frame > video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
```

#### Snippet: metric-matched font fallback (kills swap-shift without hurting LCP)

```css
/* Fallback face tuned to shadow the real font's metrics. */
@font-face {
  font-family: 'BrandSans-Fallback';
  src: local('Arial'), local('Helvetica');
  size-adjust: 105%;       /* match x-height/width of BrandSans */
  ascent-override: 90%;
  descent-override: 22%;
  line-gap-override: 0%;
}
body { font-family: 'BrandSans', 'BrandSans-Fallback', sans-serif; }
```

Generate `size-adjust`/override values with a font-metrics tool (or `next/font`, which does it automatically). The fallback then occupies near-identical space, so swap causes no shift, and text is never invisible.

### 1.5 Lab versus field: which number to trust when

| Source | Kind | What it answers | Limits |
| --- | --- | --- | --- |
| Chrome UX Report (CrUX), via PageSpeed Insights or API | Field | "What do real users at p75 experience on this URL?" | Needs sufficient traffic per URL group; monthly granularity; no session detail |
| `web-vitals` library in your own analytics | Field | "What do MY users hit, per page/segment, with attribution?" | You own the sampling and the dashboard quality |
| Lighthouse (PageSpeed Insights lab part, CLI, CI) | Lab | "Does this specific build regress under fixed conditions?" | Simulated throttling; single device profile; no real interactions |
| DevTools Performance panel | Lab | "Where did the time go in this one trace?" | One machine, one run; measurement observer effect is real |
| WebPageTest | Lab | "How does it look from other geos/networks, filmstrip by filmstrip?" | Setup cost; test budget |

Protocol when lab and field disagree: trust field for the verdict (it is what the report and users see), use lab for the diagnosis (it is reproducible). Concretely: confirm the regression in CrUX/RUM p75, then reproduce with Lighthouse or DevTools under matching throttling, then fix, then watch field for two-to-four weeks - field recovery lags the deploy by that much because CrUX aggregates monthly windows.

Common measurement mistakes, each seen more than once in incident reviews:

- Measuring Lighthouse on `localhost` or on an unthrottled connection and reporting it as "our LCP".
- Gating CI on lab scores while field regresses (lab misses third-party variability and real device distributions).
- Debugging a p75 problem using a single median trace.
- Comparing CrUX (URL group, origin-normalized) against Lighthouse (single run of a specific URL) and declaring one of them "wrong".
- Sampling RUM only from desktop power users and concluding mobile is fine.
## 2. Bundle analysis and reduction

### 2.1 Reading a bundle report

A bundle report is a treemap of rectangles, one per module, sized by contribution to the chunk. Before trusting it, know what kind of number you are reading:

| Dimension | Raw size | Compressed size (gzip/brotli) |
| --- | --- | --- |
| What it tells you | How much work the parser and minifier did | What the wire actually carries |
| What it misleads on | JS compresses 3-4x; raw sizes panic people | Does not reflect parse/compile cost on device |
| Use it for | Finding fat modules in a treemap | Budgets, regressions, PR comments (R-WEB-41) |

Chunk types to know by name, because fixes differ per type:

- **Entry chunk** - code the route needs to start. Anything here is paid by every visitor of the route. This is the chunk budgets protect.
- **Async chunk** - loaded on demand via dynamic import. Free until the user asks for it.
- **Shared/vendor chunk** - common dependencies extracted between routes. Good when genuinely shared, harmful when extraction forces a download for code only one route uses.
- **Runtime chunk** - the module loader itself; small, always paid.

Tooling: `webpack-bundle-analyzer` for webpack, `rollup-plugin-visualizer` for Vite/Rollup, `next build` (printed first-load JS per route) plus `ANALYZE=true` in Next apps, `source-map-explorer` for a quick per-file breakdown without wiring a plugin.

### 2.2 Import discipline and tree-shaking traps

Tree-shaking removes unused exports only when the bundler can prove removal is safe. Four things defeat that proof in practice, and together they explain most "we import nothing big but the bundle grew 90 KB" incidents.

**Trap 1: barrel files.** A `index.ts` re-exporting 300 modules forces the bundler to evaluate every module's side effects before it can drop any of them, and some tools then keep all of them anyway.

```ts
// BAD: pulls the icon package's barrel; evaluation touches ~300 modules for 3 used.
import { FiTrash, FiEdit, FiSearch } from 'react-icons/fi';

// GOOD: path-import bypasses the barrel entirely.
import FiTrash from 'react-icons/fi/FiTrash';
import FiEdit from 'react-icons/fi/FiEdit';
import FiSearch from 'react-icons/fi/FiSearch';
```

**Trap 2: the `sideEffects` field is lying or missing.** If a package does not declare `"sideEffects": false`, the bundler must assume importing any module runs code, and keeps it. Your own packages need the same declaration.

```json
// package.json of a UI library - makes tree-shaking possible at all.
{
  "name": "@corp/ui",
  "sideEffects": ["**/*.css"],
  "exports": {
    ".": "./dist/index.js",
    "./button": "./dist/button.js"
  }
}
```

CSS files and polyfills are genuine side effects and belong in the list; everything else should be declared pure.

**Trap 3: CommonJS interop.** CJS exports are a mutable object assigned at runtime; bundlers cannot statically know which keys are used. A single CJS module imported through a barrel can poison a whole section of the graph.

```ts
// BAD: moment ships CJS; the whole locale corpus tends to ride along.
import { format } from 'moment'; // still pulls the CJS runtime

// GOOD: an ESM-native library shakes cleanly.
import { format } from 'date-fns'; // tree-shakable ESM
```

The general rule: prefer packages that ship true ESM (`"type": "module"` or `module`/`exports` fields), check with the analyzer output, not with the package's README.

**Trap 4: namespace imports.** `import * as X` is legal for genuinely shakable ESM, but in mixed packages it drags the namespace object in, defeating elimination.

```ts
// BAD: namespace import on a mixed CJS/ESM package.
import * as utils from 'big-utils';

// GOOD: named imports the bundler can eliminate.
import { debounce } from 'big-utils';
```

**Trap 5: importing the entry when the leaf exists.** Some packages expose both a heavy default entry and per-function paths; the deep import is the cheap one.

```ts
// BAD: entry point ships plugin registry + all validators.
import { z } from 'zod'; // fine if zod, but for many libs:

// GOOD: the documented per-feature entry.
import debounce from 'lodash/debounce';
```

Verification, not faith: after each import change, run the build and diff the chunk. The analyzer output is the only arbiter (R-WEB-43's verification clause says exactly this).

### 2.3 Code splitting: four levels, in order of leverage

**Level 1: route-level splitting.** Different routes get different entry chunks. Frameworks do this by default (Next.js per `app/` or `pages/` route); hand-rolled SPAs must wire it via the router's lazy-loading. Route splitting is the only level every user benefits from.

**Level 2: intent-based splitting.** Heavy interactive regions load when the user signals intent. This is R-WEB-42's rule; the mechanics below.

```tsx
// Route region over ~40 KB compressed, loaded on navigation intent,
// with a skeleton that reserves final size (no CLS, LAW-WEB-10).
const ReportBuilder = lazy(() => import('./report-builder'));

function ReportsPage() {
  return (
    <Suspense fallback={<BuilderSkeleton />}>
      <ReportBuilder />
    </Suspense>
  );
}
```

```tsx
// Prefetch the chunk on hover/focus - the request starts ~200ms
// before the click, so the async chunk usually arrives "instantly".
function EditorNavItem({ onMouseEnter }: { onMouseEnter?: () => void }) {
  return (
    <a
      href="/editor"
      onMouseEnter={() => { void import('./editor'); }}   // warm the chunk
      onFocus={() => { void import('./editor'); }}
    >
      Editor
    </a>
  );
}
```

**Level 3: library splitting.** One heavy dependency used by two of nine routes should not sit in a shared chunk paid by all nine. Extract per-route vendor chunks, or accept duplication when duplication is smaller.

```js
// Vite/Rollup manualChunks: keep truly shared vendors in one chunk,
// but leave heavy single-route libs to the route's own chunk.
export default {
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'framework';
          return undefined; // default: follow usage graph, no forced mega-vendor
        },
      },
    },
  },
};
```

The anti-pattern here is the "vendor chunk of everything": one file with every dependency, invalidated on any dependency bump, downloaded entirely by every page. Forced extraction is a trade-off, not a default.

**Level 4: framework islands / partial hydration.** React Server Components, Astro islands, or lazy hydration defer JavaScript for static regions. Covered for Next.js in section 7.1.

Decision table for "should this be split?":

| Situation | Split? | Level |
| --- | --- | --- |
| Chart editor used by 2% of users on one route | Yes, on intent | 2 |
| Datepicker used on every form | Usually no; it is small and everywhere | - |
| 200 KB map SDK on a contact page | Yes, on route | 1 |
| Icon set used everywhere, 4 icons actually used | Fix imports instead | - |
| Admin-only analytics dashboard | Yes, on route + audience budget | 1 |

### 2.4 Verifying the win

```js
// CI wiring: fail the build when the route budget regresses.
// (Full CI setup in section 8; this is the local quick check.)
// package.json
{
  "scripts": {
    "build": "vite build",
    "size": "size-limit"
  },
  "size-limit": [
    { "path": "dist/assets/index-*.js", "limit": "90 KB", "gzip": true },
    { "path": "dist/assets/editor-*.js", "limit": "160 KB", "gzip": true, "running": false }
  ]
}
```

What to record after every reduction attempt (R-WEB-41 discipline, numbers in the PR):

1. first-load JS per affected route, before and after, compressed;
2. module count of the entry chunk (parse cost proxy);
3. whether the removed code still exists anywhere (a module dropped from the entry but still fetched as an async chunk is a move, not a win - legitimate, but say so);
4. lab TBT or field INP delta if the reduction targeted main-thread work, not just bytes.

Bytes are the proxy; the user-visible win is parse/compile time on mid-tier mobile and reduced hydration work. A 100 KB reduction on a route nobody loads is noise dressed as a metric.

### 2.5 Rapid checklist for bundle growth PRs

- New dependency over ~15 KB compressed: justify or replace with platform API (R-WEB-44: `Intl`, `structuredClone`, `ResizeObserver` before polyfill bundles).
- Barrel import of a large library: replace with path or named imports.
- `import *` anywhere: replace, unless the package is verified pure ESM.
- New code added to a component used on high-traffic routes: consider whether it belongs behind an async chunk.
- Duplicated utility across packages (two date libs, two HTTP clients): consolidation candidate.
- Entry chunk grew but no dependency changed: check for a barrel that stopped shaking, or CSS imported from a barrel.

## 3. Rendering performance

### 3.1 The frame pipeline and where time goes

At 60 Hz the frame budget is 16.7 ms; at 120 Hz it is 8.3 ms. A frame that misses the deadline is not late - it is dropped, and the user sees the previous frame for another full interval. The pipeline per frame:

| Stage | What runs | Expensive when |
| --- | --- | --- |
| Input | Events dispatched to handlers | Handlers do heavy work (INP) |
| Style | Selectors matched, computed styles resolved | Huge DOM, attribute selector churn |
| Layout | Geometry computed for changed subtrees | Layout-invalidating writes (width, top, font-size) |
| Paint | Pixels rasterized into layers | Large repaint areas, expensive effects |
| Composite | Layers assembled on the GPU | Too many layers (memory), layer explosion |

The single most useful fact: `transform` and `opacity` changes usually skip style/layout/paint and run on the compositor. Everything animated should move toward them. `will-change: transform` is a hint, not a fix - applied to hundreds of elements it causes layer memory pressure and can be slower than no hint at all.

Layout writes invalidate layout; layout reads (offsetTop, getBoundingClientRect, getComputedStyle) force it to be computed *now*. Interleaving writes and reads in a loop is layout thrashing (LAW-WEB-05) - section 3.6 covers the fix.

### 3.2 Long tasks and the interaction budget

A long task is any main-thread task over 50 ms. Everything queued behind it - including input events - waits. Long tasks are the mechanical link between "big JavaScript" and "INP": parse, compile, hydration, and handler work all show up as long tasks.

```ts
// Chunk array processing so no single task exceeds ~50ms.
async function processAll(items: Item[], onProgress: (n: number) => void) {
  const CHUNK = 200;
  for (let i = 0; i < items.length; i += CHUNK) {
    const slice = items.slice(i, i + CHUNK);
    slice.forEach(process);            // a few ms per chunk
    onProgress(i + slice.length);
    await new Promise((r) => setTimeout(r, 0)); // release to input queue
  }
}
```

`scheduler.yield()` (section 1.3) is the purpose-built version of that `setTimeout` trick and preserves priority better. On supported browsers prefer it; the fallback keeps the pattern working everywhere.

Two load-time long-task sources deserve names because they are systematic, not incidental: hydration of a large tree (fix: smaller client tree, section 7.1) and third-party scripts (fix: load after interaction or via a worker/facade; see section 10, failure 10).
### 3.3 Re-renders: what triggers them and what they cost

A React component re-renders when its state or context value changes, or when its parent re-renders without the child being memoized. Two facts keep this discussion honest:

1. **A re-render is not a DOM update.** Render means "run the function, diff the output". The cost scales with the size of the subtree that re-renders, not with the size of the DOM that changes. A re-render of a 2,000-node tree that changes one text node still pays for running and diffing 2,000 components.
2. **The fix is locality, not blanket memoization.** Move state down so the update re-renders the smallest subtree that needs it (LAW-WEB-13), lift expensive-but-static subtrees out of the changing parent, and only then consider `memo`.

```tsx
// BAD: searchQuery lives at the top; every keystroke re-renders
// the 500-row table next to the input.
function Page() {
  const [query, setQuery] = useState('');
  return (
    <>
      <SearchBox query={query} onChange={setQuery} />
      <ResultsTable query={query} />
    </>
  );
}

// GOOD: the input owns its own state; the table only sees the
// debounced value, and ResultsTable itself can subscribe to just
// the query via a selector store instead of prop drilling.
function Page() {
  return (
    <>
      <SearchBox />          {/* useState inside */}
      <ResultsTable />       {/* reads query from the store */}
    </>
  );
}
```

The default posture: unstable state at the leaves, stable data from above. Inverting that posture is how "we memoized everything and it is still slow" happens.

### 3.4 Memoization honesty

`memo`, `useMemo`, and `useCallback` solve exactly one problem: keeping referential equality so a child skips a re-render, or so a dependency array does not change. They cost memory, comparison time, and readability. The honest protocol:

1. Measure first: React DevTools Profiler flamegraph, or the `why-did-you-render`/React Compiler lint output. Confirm the re-render actually costs milliseconds.
2. Memoize the component whose subtree is expensive AND whose props are actually stable between renders.
3. Fix prop instability at the source instead of papering over it with memoization.

```tsx
// useMemo done right: expensive derived value, cheap stable deps.
const visible = useMemo(
  () => rows.filter(r => matches(r, term)),
  [rows, term]                       // rows identity stable between keystrokes
);
```

```tsx
// Memo that does nothing: the object/handler props are new every render,
// so shallow comparison always fails. The memoization is decoration.
const Row = memo(function Row({ item, onSelect }) { ... });

<Row
  item={row}
  onSelect={(id) => select(id)}   // new function identity per render
  style={{ height: 48 }}          // new object identity per render
/>

// Fix: stable references.
const handleSelect = useCallback((id: string) => select(id), [select]);
const rowStyle = useMemo(() => ({ height: 48 }), []);
```

Also note what memoization cannot fix: a component subscribed to a changing context or store re-renders regardless of `memo`. If the expensive component reads the store, narrow the subscription (selector) instead of wrapping it in `memo`.

The React Compiler (React 19 era) automates memoization, but it automates the *safety* part, not the *locality* part: an unstable context provider value or a giant store still fans out. Compiler and locality rules complement each other; one does not retire the other.

### 3.5 Virtualization

Rendering 10,000 rows means 10,000 components, 10,000 style recalc participants, and a multi-hundred-ms commit. Virtualization renders only the window in view (plus overscan), which caps both commit cost and memory.

```tsx
// Windowed list: only visible rows exist in the DOM.
function VirtualTable({ rows }: { rows: Row[] }) {
  return (
    <FixedSizeList
      height={600}
      width="100%"
      itemCount={rows.length}
      itemSize={48}          // fixed row height keeps math trivial
      overscanCount={8}
    >
      {({ index, style }) => <Row key={rows[index].id} row={rows[index]} style={style} />}
    </FixedSizeList>
  );
}
```

When it is worth it: lists beyond a few hundred rows, feeds, logs, large tables. When it is not: short lists where virtualization adds complexity, breaks find-in-page, and complicates accessibility.

Pitfalls that make virtualization its own incident:

- Variable row heights need a measured or estimated-height implementation (`Virtuoso`, `react-window` v2 dynamic); hard-coded wrong heights cause scroll jumps.
- Scroll restoration and keyboard navigation need explicit re-implementation ("go to row 4,000" requires scrollToIndex support).
- Content inside virtualized rows must not rely on document-level queries (infinite scroll sentinels, tooltips positioned by DOM walk).
- Screen readers see only the window; provide a static alternative for data tables where comprehension depends on full content, or paginate instead.

### 3.6 Layout thrashing and read/write batching

The loop that murders frame rate: in each iteration, write to layout-affecting properties, then read geometry. Each read flushes pending layout. Ten iterations = ten forced synchronous layouts (LAW-WEB-05).

```ts
// BAD: write, read, write, read... each read flushes layout.
for (const el of items) {
  el.style.height = el.scrollHeight + 'px';  // read forces layout, then write invalidates
}

// GOOD: batch all reads, then batch all writes.
const heights = items.map((el) => el.scrollHeight); // one layout flush
items.forEach((el, i) => { el.style.height = heights[i] + 'px'; }); // one invalidation
```

For interleaved cases (measure then position, repeatedly across frames), split across rAF: read in one frame callback, write in the next, or use a micro-batching utility. In React this mostly hides itself (render = reads, commit = writes), but it reappears in ref callbacks, direct DOM animation code, and resize handlers.

### 3.7 Animation discipline

```css
/* BAD: animating layout properties = style+layout+paint every frame. */
.drawer { transition: left 200ms; }

/* GOOD: compositor-only animation; layout runs once. */
.drawer {
  transform: translateX(-100%);
  transition: transform 200ms ease-out;
}
.drawer.open { transform: translateX(0); }
```

For animations that must look like layout (expanding a card from a list item into a detail view), use the FLIP pattern: measure First, apply the Inverted transform, Play the transition to Last:

```ts
function flip(el: HTMLElement, applyDomChange: () => void) {
  const first = el.getBoundingClientRect();       // F: before
  applyDomChange();                               // DOM change happens
  const last = el.getBoundingClientRect();        // L: after
  const dx = first.left - last.left;
  const dy = first.top - last.top;
  el.style.transform = `translate(${dx}px, ${dy}px)`;        // I: invert
  el.style.transition = 'transform 180ms ease-out';
  requestAnimationFrame(() => {
    el.style.transform = '';                    // P: play to natural position
  });
}
```

FLIP turns a layout-triggering animation into a compositor-only one while keeping the DOM semantics of real layout. Rules-of-thumb: never animate `width`/`height`/`top`/`left`/`margin` when a `transform` equivalent exists; pause offscreen animations (`animation-play-state` via IntersectionObserver) to stop invisible paint work; cap simultaneous animated layers - a hundred `will-change` elements is layer thrash.

### 3.8 Input handlers: debounce, throttle, passive

```ts
// Scroll/pointer listeners that do not call preventDefault: passive,
// so the compositor thread scrolls without waiting for the main thread.
window.addEventListener('scroll', onScroll, { passive: true });

// Search input: debounce network + filter work to one run per pause.
const debouncedSearch = useMemo(
  () => debounce((q: string) => runSearch(q), 250),
  []                       // stable identity, or the debounce resets per render
);

// Resize: throttle if you must paint during drag, else debounce to end.
const onResize = debounce(() => recomputeLayout(), 100);
```

Distinction worth memorizing: debounce waits for silence (search-as-you-type), throttle guarantees a rate (scroll-linked progress bars). Handler work itself belongs after the paint for non-critical updates - the `scheduler.postTask`/`requestIdleCallback` family - so the interaction's visual feedback lands first.

## 4. Network performance

### 4.1 The caching layers, top to bottom

A request can be served by any of these; each layer has different invalidation rules, and confusion between them is the root cause of both "stale content after deploy" and "why is this fetch not cached".

| Layer | Who serves it | Key configuration | Typical TTL |
| --- | --- | --- | --- |
| Memory cache | Browser tab | Automatic, per-session | Navigation lifetime |
| HTTP disk cache | Browser | `Cache-Control` response headers | Header-controlled |
| Service worker | Your JS | Fetch handler + Cache Storage API | Your code |
| CDN / edge | CDN provider | Cache key, `s-maxage`, `stale-while-revalidate` | Header-controlled |
| Server / app cache | Your backend | Application-level memoization, fragment caches | App-controlled |

Directives that matter, with their actual semantics:

- `Cache-Control: max-age=31536000, immutable` - hashed static assets only. The filename changes when content changes; the cache never needs invalidation.
- `Cache-Control: no-cache` - store it, but revalidate before use (paired with `ETag`/`Last-Modified`). Not "do not cache".
- `Cache-Control: no-store` - never persist. For authenticated, per-user HTML.
- `Cache-Control: max-age=60, stale-while-revalidate=300` - serve stale up to 5 min while refetching in the background; the sweet spot for semi-dynamic HTML and API reads.
- `ETag` / `If-None-Match` - revalidation: 304 answers are cheap but still a round trip; do not confuse "cached" with "validated".

Versioned URLs + long `max-age` + `immutable` is the only pattern that never produces stale assets; everything else is a trade between staleness and revalidation round trips (PR-031). If deploys break asset caching, the bug is in hashing or in the HTML's cache policy, not in the browser.

### 4.2 Resource hints: preload, prefetch, modulepreload

| Hint | Meaning | Correct use | Failure mode when abused |
| --- | --- | --- | --- |
| `rel=preload` | Fetch now, high priority, for THIS page's critical resource | Hero image, critical font, blocking script's CSS | Preloading something not used on the page: console warning + wasted bytes |
| `rel=modulepreload` | Fetch AND parse/compile an ES module graph early | The route's main module | Same as preload |
| `rel=prefetch` | Low priority, for the NEXT likely navigation | Next step in a wizard, hover-prefetched route chunk | Prefetching everything: bandwidth contention with current page |
| `rel=preconnect` | Warm DNS+TCP+TLS to an origin | Third-party origin you will call within seconds | Too many: connection setup churn |
| `rel=dns-prefetch` | Resolve DNS only | Fallback for preconnect on old browsers | Negligible cost; harmless |

The `<link rel="preload" as="font" ... crossorigin>` footnote matters: font preloads require `crossorigin` even for same-origin fonts, or the browser fetches twice. And preload must match the URL the CSS/JS eventually requests byte-for-byte - a mismatch double-downloads. Prefer `fetchpriority="high"` on the element itself for images; keep preload for fonts and non-element resources.

### 4.3 Font loading strategies

Fonts sit in an awkward spot: they block text paint (invisible or fallback text), they can shift layout, and they are often the largest render-critical resource. Six patterns, ordered from most conservative to most aggressive:

**Pattern 1: self-host + preload + swap.** The default for brand-critical fonts.

```html
<link rel="preload" href="/fonts/brand-sans.woff2" as="font" type="font/woff2" crossorigin />
<style>
  @font-face {
    font-family: 'BrandSans';
    src: url('/fonts/brand-sans.woff2') format('woff2');
    font-display: swap;      /* show fallback immediately, swap when ready */
  }
</style>
```

Self-hosting removes a third-party DNS/TLS hop and a privacy leak; preload moves discovery from "after CSS parse" to "immediately". Cost: swap can shift layout - pair with pattern 3.

**Pattern 2: `font-display: optional`.** Zero CLS, zero FOUT, at the cost of sometimes showing the fallback.

```css
@font-face {
  font-family: 'BrandSans';
  src: url('/fonts/brand-sans.woff2') format('woff2');
  font-display: optional;   /* 100ms window; miss it and fallback is used for the visit */
}
```

The font is still cached after the first visit, so repeat visits usually render the real font. Right choice for body text on content sites where layout stability beats brand typography on first view.

**Pattern 3: metric-matched fallback.** The CLS fix from section 1.4 applied here: `size-adjust` + ascent/descent overrides on the fallback face so swap causes no reflow.

**Pattern 4: subsetting with `unicode-range`.** Serve CJK, Cyrillic, and Latin as separate files; the browser downloads only the subsets the page's glyphs require.

```css
@font-face {
  font-family: 'BrandSans';
  src: url('/fonts/brand-sans-latin.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+2000-206F;  /* Latin + punctuation */
}
@font-face {
  font-family: 'BrandSans';
  src: url('/fonts/brand-sans-cyrillic.woff2') format('woff2');
  unicode-range: U+0400-04FF;
}
```

**Pattern 5: one variable font.** A single variable WOFF2 covering weights 100-900 often beats four static weights once you use more than two weights.

**Pattern 6: framework integration.** `next/font` (section 7.4) implements patterns 1+3 automatically: self-hosting, preloading, metric-matched fallback, and no render-blocking Google Fonts request.

### 4.4 Image CDN parameters

Image CDNs (and `next/image`) transform images on the fly via URL parameters. The parameters and what they actually control:

| Parameter | Controls | Notes |
| --- | --- | --- |
| `w` / width | Output pixel width | Drives everything else; never serve more than the layout needs |
| `q` / quality | Encoder quality | 60-80 is the perceptual sweet spot; 90+ doubles bytes for invisible gains |
| `fm` / format | Output format | `auto` negotiates AVIF, falls back WebP, falls back JPEG |
| `dpr` | Device pixel ratio | Multiplies output resolution for hi-dpi screens |
| `fit=crop` + `crop` | Resize strategy | Crop beats letterboxing for fixed slots |
| `blur` / `auto=enhance` | Optional processing | Use sparingly; adds transform latency |

```html
<!-- srcset/sizes: the browser picks the right variant; the CDN renders it. -->
<img
  src="/cdn/img-800.avif"
  srcset="/cdn/img-400.avif 400w, /cdn/img-800.avif 800w, /cdn/img-1600.avif 1600w"
  sizes="(max-width: 700px) 100vw, 700px"
  width="800" height="450"
  loading="lazy" decoding="async"
  alt="Dashboard screenshot"
/>
```

`sizes` is where implementations go wrong: a wrong `sizes` makes the browser download the 2x variant on 1x screens (LCP regression) or the 1x on retina (blur). Derive `sizes` from the rendered CSS widths, and re-check it whenever the layout changes. LCP images: no `loading="lazy"`, add `fetchpriority="high"` (section 1.2). Everything below the fold: `loading="lazy"` + `decoding="async"` (PR-032).

Two structural notes: always set intrinsic dimensions (or `aspect-ratio`) for CLS, and prefer the CDN doing format negotiation over hand-authored `<picture>` trees - one less thing to drift.
## 5. Server performance basics for frontend developers

Frontend engineers own more server behavior than job titles suggest: HTML caching policy, streaming shape, compression settings, and the headers that decide what the CDN does. This section covers exactly those; deeper backend concerns stay out of scope.

### 5.1 TTFB anatomy

Time To First Byte is the duration from navigation start to the first byte of the HTML response. Field guidance: good <= 800 ms at p75. Decomposition:

| Phase | What happens | Frontend-relevant levers |
| --- | --- | --- |
| Redirect | 301/302 hops before the real URL | Eliminate chains; each hop is a full RTT |
| DNS + TLS | Connection setup | Keep HTML on the same CDN'd origin; preconnect where split is unavoidable |
| Request | Request travels to origin | Edge caching so the request never reaches origin |
| Server think | App renders or queries the response | HTML caching, streaming, ISR/SSG, fewer sequential awaits server-side |
| First byte flushed | Response begins | Flush early (streaming) instead of buffering the whole document |

The dominant mistake in dynamic apps: treating every HTML request as personal. Most pages are identical for most users; the cacheable portion (shell, layout, public content) can be served from edge with short TTL + revalidation, while only the personal fragments stay dynamic. The measurement that decides this: what fraction of the response actually varies per user? If it is a 60 px header line, do not make the whole document uncacheable for it.

### 5.2 Streaming HTML

A server that waits to render the complete document before sending anything pays full server think time before TTFB. Streaming sends the shell first (TTFB drops), then flushes content chunks as they resolve, letting the browser start parsing, fetching CSS/JS, and painting the shell immediately.

```tsx
// Suspense boundaries are flush points: shell flushes immediately,
// the reviews panel flushes whenever its data resolves.
export default function ProductPage({ id }: { id: string }) {
  return (
    <Layout>
      <ProductSummary id={id} />        {/* fast query, flushes in shell */}
      <Suspense fallback={<ReviewsSkeleton />}>
        <Reviews id={id} />             {/* slow query, streams in later */}
      </Suspense>
      <Suspense fallback={<RecsSkeleton />}>
        <Recommendations id={id} />     {/* independent, streams in parallel */}
      </Suspense>
    </Layout>
  );
}
```

Two mechanics to understand before blaming the server: the skeleton must reserve final space (skeleton-to-content height mismatch is CLS), and a stream that flushes the shell but then stalls on one blocking query serializes everything behind that query - split the slow part into its own Suspense boundary instead of letting it gate the others.

### 5.3 Compression

- Use brotli (level 5-6) for dynamic responses where CPU allows; gzip level 5 is the fallback. Static assets should be precompressed at build time and served from disk - brotli level 11 at runtime burns CPU per request for zero extra ratio.
- Compress text formats only (JS, CSS, HTML, SVG, JSON, source-less text). Already-compressed formats (images, fonts, video) gain nothing and cost CPU.
- Source maps: ship to logged-in engineers or an error aggregator, never to production users by accident - they are multi-hundred-KB text payloads.
- Verify with response headers (`content-encoding: br`), not with "we enabled it in the config" - a proxy or CDN in the middle can silently re-negotiate or strip it.

### 5.4 Caching headers cookbook

```nginx
# Hashed static assets: immutable, forever. Filename is the version.
location /_next/static/ {
  add_header Cache-Control "public, max-age=31536000, immutable";
}

# HTML: short freshness + background revalidation at the edge.
location = /index.html {
  add_header Cache-Control "public, max-age=0, s-maxage=60, stale-while-revalidate=300";
  add_header Vary "Accept-Encoding";
}

# Per-user HTML/API: cannot be shared. Keep it out of every shared cache.
location /api/me {
  add_header Cache-Control "private, no-store";
}
```

Three headers worth special attention:

1. **`Vary: Accept-Encoding`** - required wherever compressed and uncompressed variants are cached under one key; its absence serves brotli to gzip-only clients (the classic "page is garbage after enabling brotli" incident).
2. **`ETag` on HTML** - enables cheap revalidation for the `no-cache` HTML case; make sure your framework does not emit per-instance weak ETags that defeat shared caching.
3. **`Clear-Site-Data` / cache purge tooling** - decide the rollback story before the incident: purge-by-URL at the CDN is the deploy-time invalidation plan for non-hash URLs (PR-031.2 lists this failure mode as "old assets served after deploy").

### 5.5 CDN interactions frontend developers should know

- The **cache key** decides hits: by default usually URL + host (+ sometimes query). A cache key that includes every query param turns one page into N cache entries and craters hit ratio; one that strips a meaningful param serves wrong content. Know your provider's keying rules.
- **Hit ratio** is the health metric: below ~80% on static assets means something is keying wrong or TTLs are short.
- **`stale-while-revalidate` at the edge** (via `s-maxage` + SWR directives or provider config) is how HTML gets CDN speed without deploy-time staleness pain.
- Micro-caching (1-10 s TTL) on anonymous dynamic HTML is a legitimate emergency lever under traffic spikes; it does not replace proper page caching.

## 6. React-specific costs

React performance problems cluster into a small set of mechanisms. Each subsection names the mechanism, shows the minimal broken form, and the minimal fixed form. Re-render basics live in section 3.3-3.4; this section covers the React-idiomatic variants.

### 6.1 Context fan-out

A context value change re-renders every consumer of that context - and, because the provider re-renders on its own state changes, an unstable context value turns every provider render into a full consumer-tree re-render (LAW-WEB-13's largest-scale case).

```tsx
// BAD: the value object is new on every provider render, so ALL
// consumers re-render whenever ANY state in this component changes.
function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [locale, setLocale] = useState('en');
  const value = { user, setUser, locale, setLocale };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
```

```tsx
// FIX 1: split by change frequency + memoize each value.
const UserContext = createContext<UserCtx | null>(null);
const LocaleContext = createContext<LocaleCtx>('en');

function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [locale, setLocale] = useState('en');
  const userValue = useMemo(() => ({ user, setUser }), [user]);
  return (
    <UserContext.Provider value={userValue}>
      <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
    </UserContext.Provider>
  );
}
```

Rules that fall out of the mechanics:

- Split contexts by change frequency: identity/auth (changes rarely), locale (rarely), live data (constantly). One provider for everything means the live-data cadence governs the whole app.
- Components that consume a big context but use one field should read through a selector store instead (Zustand/Jotai) - `useStore(s => s.theme)` re-renders only when the selected slice changes.
- Passing the dispatch/setter separately from the state halves re-renders for pure-action consumers.

```tsx
// FIX 2: selector store for high-frequency data (no context at all).
const theme = useSettingsStore((s) => s.theme);   // re-renders on theme only
const unread = useInboxStore((s) => s.unreadCount); // re-renders on that number
```

### 6.2 Prop instability: the memo killer

The most common false "React is slow" diagnosis is a memoized child receiving unstable props, so memo never triggers. Fix the source, not the symptom (R-WEB-46: profiling first).

```tsx
// BAD: three unstable props; memo compares and gives up every render.
<Row
  item={row}
  columns={visibleColumns}          // rebuilt each render: []
  onSelect={(id) => select(id)}     // inline closure
  config={{ dense: true }}          // inline object
/>

// GOOD: identities are stable.
const columns = useMemo(() => pickColumns(view), [view]);
const handleSelect = useCallback((id: string) => select(id), [select]);
<Row item={row} columns={columns} onSelect={handleSelect} config={ROW_CONFIG} />
```

### 6.3 Effects chains and fetch waterfalls

R-WEB-45 prohibits fetching in effects. Beyond the rule's correctness rationale, the performance cost is a serial waterfall: each link waits for the previous, and each fetch lands a re-render that triggers the next effect.

```tsx
// BAD: four sequential network hops, each gated on the previous render.
const { data: user } = useQuery({ queryKey: ['me'], queryFn: getMe });
const { data: org }  = useQuery({ queryKey: ['org', user?.orgId], queryFn: () => getOrg(user.orgId), enabled: !!user });
const { data: perms } = useQuery({ queryKey: ['perms', org?.id], queryFn: () => getPerms(org.id), enabled: !!org });
```

```tsx
// GOOD: the server resolves the chain in one response (or the backend
// gives a combined endpoint). Client holds ONE cache entry.
// Route handler: getMe -> getOrg -> getPerms server-side, return { user, org, perms }.
const { data: session, isPending } = useQuery({ queryKey: ['session'], queryFn: getSession });
```

The same mechanism appears without fetching: an effect that sets state from props triggers a second render; that render's effect triggers a third. Derive during render instead:

```tsx
// BAD: effect-synced derived state = extra render + flash of stale value.
const [fullName, setFullName] = useState('');
useEffect(() => { setFullName(`${first} ${last}`); }, [first, last]);

// GOOD: derive during render. Zero extra renders, no staleness window.
const fullName = `${first} ${last}`.trim();
```

When a value genuinely must survive identity changes (uncontrolled input seeded by props), React's documented pattern is adjusting state during render with a "previous value" ref, not an effect.

### 6.4 List keys: index keys cost correctness and performance

```tsx
// BAD: index keys. Prepending shifts every key; React re-renders every
// row, re-creates input state, and reconciliation degenerates to "all changed".
{rows.map((row, i) => <Row key={i} row={row} />)}

// GOOD: stable identity keys. Only the actually-changed rows re-render.
{rows.map((row) => <Row key={row.id} row={row} />)}
```

Mechanics: React matches old and new children by key. Index keys on insert-at-top/reorder/sort make every element's identity change, so memoization on rows is useless and any local state (input drafts, checkbox state, animation state) migrates to the wrong row. Index keys are acceptable only when the list is static, never reordered, and stateless.

### 6.5 Hydration weight: what mounts, when

Hydration cost is proportional to the client tree size. Below-the-fold and rarely-used regions can defer until near-visibility:

```tsx
// Below-fold section hydrates only when scrolled near.
function LazySection({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); io.disconnect(); }
    }, { rootMargin: '400px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref}>{near ? children : <SectionSkeleton />}</div>;
}
```

This is the hand-rolled version of partial hydration; framework-level options are in section 7.1. The skeleton must reserve real height (LAW-WEB-10), or the deferred section becomes a CLS generator.
## 7. Next.js-specific patterns

Next.js restructures where the performance costs land: bytes shift from client to server, but latency, caching, and boundary mistakes create new failure modes. This section assumes the App Router; where Pages Router differs, it says so.

### 7.1 RSC boundaries: the cost model

A Server Component ships zero JavaScript to the browser - its "render" is an HTML fragment (or serialized RSC payload) produced on the server. A Client Component (`"use client"`) ships its code, hydrates, and pays runtime cost on every device. The cost model produces one design rule: push `"use client"` as far down the tree as possible, so the server renders everything above and around the interactive leaf.

```tsx
// BAD: the whole page becomes a client bundle because the interactive
// part sits inside a "use client" page shell.
'use client';
export default function ProductPage() {
  const [qty, setQty] = useState(1);
  return (
    <Layout>                            {/* static: should be server-rendered */}
      <ProductDetails />                {/* static: should be server-rendered */}
      <QtyStepper qty={qty} onChange={setQty} />  {/* the only interactive leaf */}
    </Layout>
  );
}
```

```tsx
// GOOD: page is a Server Component; only the stepper is a client island.
// product-page.tsx (no "use client")
import { QtyStepper } from './qty-stepper';
export default function ProductPage() {
  return (
    <Layout>
      <ProductDetails />
      <QtyStepper />
    </Layout>
  );
}

// qty-stepper.tsx
'use client';
import { useState } from 'react';
export function QtyStepper() { /* ... */ }
```

Mechanics worth internalizing:

- **Props crossing an RSC boundary must be serializable.** Functions, class instances, Dates-as-objects-behaving-badly: anything non-serializable either forces a client parent or breaks. This is not a style rule; it is the wire format.
- **Server-rendered data passed as props is free.** Refetching the same data in the client doubles the request and adds a loading state that did not need to exist (server-state caching belongs to the server; see `references/state-and-data-patterns.md` for the data-layer rules).
- **Composition keeps locality.** Pass server-rendered subtrees as `children`/slots into client components instead of passing raw data and re-rendering them on the client.

```tsx
// Client wrapper holding server content: the modal shell is interactive,
// the expensive content stays server-rendered and never re-renders on client.
function Section({ title, content }: { title: string; content: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <section>
      <button onClick={() => setOpen(!open)}>{title}</button>
      {open ? content : null}   {/* content is an RSC subtree, already rendered */}
    </section>
  );
}
```

### 7.2 Server Actions: latency model

A Server Action is a POST to the current route's endpoint with a serialized argument list. Every call is a full round trip plus serialization, so the latency model is identical to any API call - the trap is that the call syntax looks like a local function.

```tsx
// BAD: three sequential awaits inside one action = 3 RTTs minimum.
'use server';
export async function createInvoice(formData: FormData) {
  const customer = await upsertCustomer(parse(formData));   // RTT 1
  const invoice = await db.insertInvoice(customer.id);      // RTT 2
  await sendEmail(invoice.id);                              // RTT 3, user is still waiting
  revalidatePath('/invoices');
}
```

```tsx
// GOOD: only what must be serial (email) stays after the response;
// the user-visible path is one RTT.
'use server';
export async function createInvoice(formData: FormData) {
  const customer = await upsertCustomer(parse(formData));
  const invoice = await db.insertInvoice(customer.id);
  void sendEmail(invoice.id).catch(logError);   // fire-and-forget, off the user path
  revalidateTag('invoices');
  return invoice.id;
}
```

Frontend-side mitigations for the unavoidable RTT: optimistic updates (`useOptimistic` or a data-layer mutation), pending states sized to the action's real duration, and batching form fields so one submit is one action call, not one call per field.

```tsx
// Optimistic add: UI updates instantly, server action confirms.
function AddComment({ postId }: { postId: string }) {
  const [comments, startTransition] = useOptimistic(
    useComments(postId), (list, text: string) => [...list, { id: 'optimistic', text }]
  );
  return (
    <form action={async (formData: FormData) => {
      const text = String(formData.get('text') ?? '');
      startTransition(async () => {
        await addComment(postId, text);       // the actual POST
      });
    }}>
      <input name="text" />
    </form>
  );
}
```

### 7.3 Route and fetch caching: what is cached where

Next.js has at least four caches; debugging requires knowing which one is misbehaving:

| Cache | Layer | What it holds | Controlled by |
| --- | --- | --- | --- |
| Client-side Router Cache | Browser | Prefetched RSC payloads per visited/prefetched route | `<Link prefetch>`, `staleTimes` config; in Next 14: static prefetch ~5 min, dynamic ~30 s; Next 15 defaults dynamic staleness to 0 |
| Full Route Cache | Server | Rendered route output at build/revalidate time | Static vs dynamic route detection, `revalidate`, ISR |
| Data Cache / fetch memoization | Server | `fetch()` results, deduplicated per request or across requests | Fetch options (`cache`, `next.revalidate`, `next.tags`); Next 15 defaults fetch to `no-store` |
| HTTP cache | Browser/CDN | Actual responses | Response headers (section 5.4) |

Common incidents, mapped to the guilty cache:

- "Data is stale on navigation but fresh on reload" - Router Cache serving a prefetched payload (fix: `router.refresh()`, revalidation, or `staleTimes` tuning).
- "Page never updates after deploy" - Full Route Cache built at deploy time with no `revalidate` (fix: add `revalidate`, or make the route dynamic, or `revalidateTag` on deploy hooks).
- "The same fetch fires twice" - two components fetching the same URL without matching cache keys, or memoization defeated by different request options.
- "I set `cache: force-cache` and prod still refetches" - a header/query difference makes the cache keys unequal; log the key.

```tsx
// Tag-based invalidation: write path invalidates, read paths revalidate.
// Read:
export async function Invoices() {
  const data = await fetch('https://api.example.com/invoices', {
    next: { tags: ['invoices'], revalidate: 300 },
  });
  return <Table rows={await data.json()} />;
}

// Write (server action or route handler):
'use server';
export async function markPaid(id: string) {
  await api.markPaid(id);
  revalidateTag('invoices');        // exact-tag invalidation, no blunt purge
}
```

### 7.4 Built-in optimizations worth using rather than re-implementing

- **`next/font`** - self-hosts fonts, preloads them, and generates the metric-matched fallback automatically (implements patterns 1+3 of section 4.3). Use it instead of hand-rolled `@font-face` for Google/local fonts.
- **`next/image`** - format negotiation, sizing, lazy-loading defaults; remember LCP images still need `priority` (which sets fetchpriority/preload correctly).

```tsx
// next/dynamic for a heavy interactive region, skeleton reserves space.
const ChartEditor = dynamic(() => import('./chart-editor'), {
  loading: () => <EditorSkeleton />,
  ssr: false,          // only for window-dependent code; SSR-capable
});                    // components should keep ssr on for paint value
```

- **Streaming and Suspense** - section 5.2's mechanics; in App Router, Suspense boundaries above data-dependent components are the flush points.
- **Middleware** - runs on every matched request before caching; middleware doing per-request work (auth DB lookups) silently becomes the new TTFB floor. Edge-runtime it, or move work into the page/action.

### 7.5 Quick decision table for "where should this code run"

| Code | Runs where | Why |
| --- | --- | --- |
| Data fetching for initial paint | Server Component | Zero client cost, streamed, cached server-side |
| Form with server mutation | Server Action + optimistic UI | One RTT, no client mutation layer |
| Complex interaction (drag, canvas, charts) | Client Component island | Interactivity requires client JS; keep it small and local |
| Global theme/locale state | Client context or cookie + server read | Changes rarely; both sides can read it |
| Per-request auth checks | Middleware or server layout | Runs before/around render; never trust client checks |

## 8. Performance budgets in CI

Budgets exist to convert "the bundle felt big" into "the build failed". Two enforcement layers cover the gap between them: bundle-size checks (fast, per-PR, deterministic) and Lighthouse CI (slower, per-PR or per-night, holistic). Both are required by R-WEB-41; this section is the wiring.

### 8.1 What to gate, precisely

Gating philosophy: deterministic numbers (bytes, counts) gate hard; lab scores (Lighthouse) gate with tolerance because they are noisier. Typical policy:

| Check | Gate | Warn |
| --- | --- | --- |
| First-load JS per route (gzip) | +15 KB over budget fails | - |
| Total CSS per route | +10 KB | - |
| Module count in entry | +5% | - |
| Lighthouse Performance score | < 85 fails | < 90 |
| Lab LCP / TBT / CLS | metric-specific asserts | drift warnings |

The +15 KB justification rule (R-WEB-41) is deliberately small: it catches every dependency addition and every "small" copy-paste that accumulates.

### 8.2 Bundle budget: `size-limit` wiring

```json
// package.json - one entry per protected chunk.
{
  "scripts": { "size": "size-limit" },
  "size-limit": [
    { "name": "Home entry", "path": "dist/assets/index-*.js", "limit": "90 KB", "gzip": true },
    { "name": "Dashboard entry", "path": "dist/assets/dashboard-*.js", "limit": "150 KB", "gzip": true },
    { "name": "Editor async chunk", "path": "dist/assets/editor-*.js", "limit": "180 KB", "gzip": true }
  ]
}
```

```yaml
# .github/workflows/size.yml - fail PRs on budget regression, comment the diff.
name: size
on: pull_request
jobs:
  size:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run build
      - run: npx size-limit --json > size.json
      - name: Check budgets
        run: npx size-limit          # exits non-zero on budget breach
      - name: Report to PR
        if: always()
        uses: andresz1/size-limit-action@v1
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
```

Notes from operating this: glob patterns must match the hashed filenames; `gzip: true` matches how budgets were set; keep the budget file in the repo root so diffs to it are reviewable - a budget bump is a PR decision, never a CI config tweak.

### 8.3 Lighthouse CI wiring

```yaml
# lighthouserc.yml - annotated.
ci:
  collect:
    # For a built static export: serve the dist folder.
    staticDistDir: ./dist
    # For a server app instead:
    # startServerCommand: npm run start
    # startServerReadyPattern: 'ready on'
    numberOfRuns: 3              # median-of-3 defeats most single-run flake
    settings:
      preset: desktop            # or default mobile; pick ONE and keep it
  assert:
    assertions:
      categories:performance: ['error', { minScore: 0.85 }]
      largest-contentful-paint: ['error', { maxNumericValue: 4000 }]
      total-blocking-time: ['warn', { maxNumericValue: 300 }]
      cumulative-layout-shift: ['error', { maxNumericValue: 0.1 }]
      resource-summary:script:size: ['error', { maxNumericValue: 300000 }]
      uses-responsive-images: 'off'   # do not gate on audits you have not triaged
  upload:
    target: temporary-public-storage   # or filesystem/lhci for private reports
```

```yaml
# .github/workflows/lighthouse.yml
name: lighthouse
on:
  pull_request:
  schedule: [{ cron: '0 4 * * 1' }]   # weekly trend run on main
jobs:
  lhci:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci && npm run build
      - run: npx @lhci/cli autorun
```

Operating notes that save hours of confusion:

- **Pin the environment.** Lighthouse CI runs on datacenter CPUs with no real network; scores there are not field numbers. Only *deltas* between runs on the same runner are trustworthy signals.
- **Median of N runs**, and gate on the median - single runs flake by several points.
- **Assert metrics, not just scores.** The score is a weighted blend; metric assertions tell you WHICH regression happened.
- **Triage before enabling.** Start with everything at `warn` for two weeks, convert to `error` only the assertions that are stable in your repo. An untriaged Lighthouse gate becomes "someone disabled the job" within a month.
- **A failing budget is a decision point**: fix the regression, justify it (R-WEB-41's written justification), or raise the budget explicitly in the same PR. Never green-wipe by re-running.

### 8.4 Where budgets live and who owns them

The budget file is a product artifact, not a tool artifact: per-route numbers with owner and audience noted (admin routes get higher budgets, explicitly, in the same file - R-WEB-41's edge case). Review cadence: budgets are re-derived from field data quarterly (take p75 targets from section 1, back-compute byte allowances from lab correlation), not incremented silently.
## 9. Measurement playbook

This section is the operational counterpart to section 1: for each tool, how to run it, what to record, and the traps. The discipline that makes measurements comparable is simple - fixed environment, fixed route set, recorded numbers. Every entry below assumes the route set is the same small list: landing, listing, detail, one heavy authenticated route.

### 9.1 Field instrumentation: the `web-vitals` library

This is the only source of the numbers that actually count (real users, p75). Run it continuously, not per-incident.

Setup steps:

1. Add the `web-vitals` package; use the attribution build (`web-vitals/attribution`).
2. Send `onLCP`, `onINP`, `onCLS`, plus `onTTFB` and `onFCP` for phase decomposition, to your analytics endpoint on page hide (`visibilitychange` to `hidden`), not on load.
3. Tag each sample with: route or URL group, device category (from UA or client hints), connection class if available, build ID.
4. Build the dashboard at p75 per route group, split mobile/desktop, with build ID so regressions point at deploys.

What to record per incident or PR that claims a performance fix:

- p75 LCP/INP/CLS for the affected route group, before window and after window (field data needs 2-4 weeks to settle after a deploy);
- sample counts for both windows - p75 from 40 sessions is noise;
- the attribution data (LCP element selector, INP interaction target) for the "poor" bucket.

Traps: sampling only successful loads (crashed/abandoned loads are exactly the tail you are hunting); bucketing by full URL (fragments the data; use route patterns); ignoring INP on pages where users interact rarely (low-interaction pages hide INP problems that other pages reveal).

### 9.2 PageSpeed Insights and CrUX: the public field verdict

Run: paste a production URL into PageSpeed Insights, or query the CrUX API. PSI shows field data (CrUX) on top and a Lighthouse lab run below.

How to run it properly:

1. Run against the deployed production URL, not staging - CrUX data exists only for URLs with enough production traffic.
2. Read the FIELD section first: p75 LCP/INP/CLS and their origins (CrUX origin data if the URL group is too small).
3. Use the lab section only to reproduce what field already reported.
4. For trend checks, query the CrUX API for the same URL monthly and store the response - PSI's UI is a snapshot, your storage is the trend.

What to record: the four p75 numbers, origin-level values, assessment date. Traps: CrUX updates monthly in 28-day windows, so day-over-day movement is not meaningful; origin-level data includes pages you may not care about; PSI lab runs use simulated throttling on a datacenter device (never quote them as user experience).

### 9.3 Lighthouse: controlled lab reproduction

Run (three equivalent ways, pick per situation):

```bash
# Local CLI against a built app, for CI parity.
npx lighthouse http://localhost:4173/ \
  --preset=desktop \
  --throttling-method=simulate \
  --output=json --output-path=./lh-report.json \
  --only-categories=performance

# Via Lighthouse CI with the repo's lighthouserc (section 8.3).
npx @lhci/cli autorun
```

Steps for a reproduction that compares fairly: same device preset as the CI config, same build, 3+ runs, medians. Change one variable at a time - a comparison of "before, unthrottled wifi" vs "after, CPU 4x" is fiction.

What to record: LCP, TBT (the INP proxy), CLS, performance score, plus the diagnostics that name causes (render-blocking requests, main-thread tasks, unused JavaScript). Traps: extensions and devtools open skew runs (use a clean profile); `--throttling-method=devtools` vs `simulate` produce different numbers; third-party scripts behave differently in lab than in field (they often defer or A/B off in lab runs).

### 9.4 DevTools Performance panel: the where-did-time-go tool

Run:

1. Open the target route in a new Incognito window with extensions disabled.
2. Set CPU throttling to 4x (mid-tier mobile proxy) and network to Fast 3G for load traces, or leave native for interaction traces.
3. Record a load: reload the page with the recorder armed. Record an interaction: stop recording, then interact while recording continues.
4. In the trace, read in this order: the Interactions track (each event's phases), Long Tasks (red blocks >50 ms), then the Bottom-Up view sorted by Self Time for the worst task.
5. Check the LCP and CLS markers in the Performance panel's Web Vitals overlay (checkbox in the toolbar).

What to record: the worst long task with its top 3 self-time functions; interaction phases (input delay vs processing vs presentation) for the slowest interaction; script evaluation total; layout shift attributions. Traps: recording with the panel visible perturbs timing slightly (acceptable for cause analysis, not for verdicts); hardware acceleration differences between your machine and CI make cross-machine trace comparisons useless; traces from `localhost` lie about network phases - profile against a deployed or locally-served-with-throttling build.

### 9.5 WebPageTest: geometry, filmstrips, and geographies

Run: create a test with test location matching your user distribution, connection (e.g., 4G / Fast 3G), device profile (Moto G4-class or your stated support floor), 3 runs, "Capture video" on. Use scripting only for authenticated routes.

What to record: filmstrip frame where the LCP appears (does content arrive progressively or in one late dump?); first-byte and start-render times; connection view (per-request waterfalls - who waits on whom); bytes by type. Traps: single-location tests hide CDN behavior (run at least two geographies); scripted logins can invalidate cache assumptions; the "repeat view" toggle is the only way to see your caching actually working - record both views.

### 9.6 Bundle analyzer: the byte census

Run per bundler (section 2.1). Procedure for a meaningful reading:

1. Build a production build with source maps enabled for the analysis run.
2. Generate the treemap and sort by chunk: entry chunk first.
3. Walk the largest 20 modules of the entry chunk and classify each: framework, first-party shipped to all users, first-party that should be async, third-party justified, third-party that needs replacement.
4. Diff the treemap against the last release's saved report; every new >5 KB entry chunk module gets named in the PR.

What to record: entry chunk compressed size and module count per route, the classification list above, and the treemap artifact attached to the release PR (this is R-WEB-43's verification artifact). Traps: raw sizes overstate JS (compression); source-map-explorer on minified code without maps names nothing; analyzer runs on dev builds measure dev-only overhead (React strict, HMR glue).

### 9.7 The recording template

A finding without recorded numbers is an opinion. Paste this block into the incident doc or PR description; fill every line or write "N/A - reason".

```md
## Performance finding: <one line>

- Date / build ID:
- Route(s) affected:
- Metric and value (field, p75, before window):
- Metric and value (field, p75, after window):
- Sample counts (before / after):
- Lab reproduction: tool, device preset, throttling, median values (LCP/TBT/CLS):
- Root cause (one sentence):
- Change made (one sentence, PR link):
- What did NOT change (things ruled out, with the evidence):
- Follow-up owner and date to re-read field data:
```

The last two lines are the ones teams skip and regret: the ruled-out list prevents the same investigation next month, and the follow-up date is the only way field verification actually happens.

### 9.8 Choosing the tool: quick index

| Symptom | First tool | Confirming tool |
| --- | --- | --- |
| Field p75 regressed on a route | PSI/CrUX trend | DevTools trace of that route |
| "Page feels sluggish when I click" | DevTools Performance (interaction trace) | web-vitals INP attribution |
| Bundle grew after a dependency change | size-limit diff | Bundle treemap diff |
| LCP is a mystery element | web-vitals attribution | DevTools Web Vitals overlay |
| "Works on my machine" debates | WebPageTest from 2 geos, 3 runs | CrUX p75 verdict |
| CI gate flaking | Median of 5 CI runs | Assert metrics, not score |
## 10. Anti-pattern gallery

Ten performance failures that recur across teams and stacks. Each entry: the symptom as users and tools report it, the mechanism, the minimal broken and fixed forms, and where the deeper mechanics live in this file. The gallery is intentionally redundant with earlier sections - it is the search-friendly index into them.

### 10.1 The barrel bomb

**Symptom.** Entry chunk grows 60-120 KB after "just adding a few icons". Bundle treemap shows hundreds of icon modules.

**Mechanism.** A barrel (`index.ts`) re-exporting hundreds of modules defeats tree-shaking: the bundler must evaluate every module for side effects, and CJS interop or undeclared `sideEffects` makes it keep them (section 2.2).

```ts
// BAD
import { FiTrash, FiEdit } from 'react-icons/fi';

// GOOD
import FiTrash from 'react-icons/fi/FiTrash';
import FiEdit from 'react-icons/fi/FiEdit';
```

**Why the fix works.** Path imports bypass the barrel, so the bundler's module graph contains only the modules named. **Refs:** R-WEB-43, LAW-WEB-04, section 2.2 traps 1 and 4.

### 10.2 Lazy-loading the LCP hero

**Symptom.** LCP in the 4-6 s range in the field while everything else looks fast; DevTools shows the hero image starting its download late, after JS.

**Mechanism.** `loading="lazy"` excludes the image from LCP candidacy and delays its fetch until layout; on SPA routes the delay compounds because layout happens after hydration (section 1.2).

```html
<!-- BAD -->
<img src="/img/hero.avif" loading="lazy" alt="...">

<!-- GOOD -->
<img src="/img/hero.avif" fetchpriority="high" width="1200" height="675"
     sizes="(max-width: 800px) 100vw, 1200px"
     srcset="/img/hero-800.avif 800w, /img/hero-1200.avif 1200w" alt="...">
```

**Why the fix works.** The browser starts the hero fetch during HTML parse, at high priority, without hydration on the critical path. **Refs:** section 1.2, PR-032, R-WEB-48.

### 10.3 The unreserved media slot

**Symptom.** CLS > 0.25; the filmstrip shows text jumping as images and embeds resolve.

**Mechanism.** The browser lays out without knowing intrinsic media size; when the media loads, everything below it moves (LAW-WEB-10).

```css
/* BAD: nothing reserves the slot. */
.card img { max-width: 100%; }

/* GOOD */
.card .media { aspect-ratio: 16 / 9; background: #ececec; }
.card .media img { width: 100%; height: 100%; object-fit: cover; }
```

**Why the fix works.** The aspect-ratio box reserves exact final geometry before the network delivers; the image paints into space that already existed. **Refs:** R-WEB-48, section 1.4, section 4.4.

### 10.4 The context sprinkler

**Symptom.** Typing in a search box re-renders a table 40 screens down. React Profiler shows the whole app under one provider per keystroke.

**Mechanism.** One context holding high-frequency state fans every provider render out to every consumer; the context value identity changes even when the consumed fields did not (section 6.1, LAW-WEB-13).

```tsx
// BAD: everything rides one value object.
const value = { user, theme, query, results };
return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;

// GOOD: split by change frequency; query/results move to a selector store.
const userValue = useMemo(() => ({ user }), [user]);
return (
  <UserCtx.Provider value={userValue}>
    <ThemeCtx.Provider value={theme}>{children}</ThemeCtx.Provider>
  </UserCtx.Provider>
);
```

**Why the fix works.** Consumer re-render scope becomes proportional to the data that actually changed, not to the provider's overall state. **Refs:** section 6.1, section 3.3, R-WEB-46.

### 10.5 The waterfall form

**Symptom.** A settings page takes 3-5 s to show data; the DevTools network track shows requests lined up like rail cars: each starts when the previous finishes.

**Mechanism.** Fetch-on-render chains: each response's re-render triggers the next fetch; every link adds an RTT plus a render (section 6.3, R-WEB-45).

```tsx
// BAD: 3 serial hops.
const me = useQuery({ queryKey: ['me'], queryFn: getMe });
const org = useQuery({ queryKey: ['org', me.data?.id], enabled: !!me.data, queryFn: () => getOrg(me.data.id) });
const perms = useQuery({ queryKey: ['perms', org.data?.id], enabled: !!org.data, queryFn: () => getPerms(org.data.id) });

// GOOD: one resolved payload from the server.
const session = useQuery({ queryKey: ['session'], queryFn: getSession });
```

**Why the fix works.** The server owns the dependency chain and can run parts of it in parallel; the client makes one request and renders once. **Refs:** R-WEB-45, section 6.3, `references/state-and-data-patterns.md`.

### 10.6 Memo-everything

**Symptom.** The codebase is full of `memo`/`useCallback`/`useMemo`, the page is still slow, and every handler needs a dependency-array comment to survive review.

**Mechanism.** Memoization applied without profiling: unstable props make `memo` a no-op, memoization costs memory and comparisons, and the real problem (state placement, context fan-out) remains (section 3.4, R-WEB-46).

```tsx
// BAD: memoized child with unstable props - memo never fires.
<memoizedRow onSelect={(id) => select(id)} style={{ h: 48 }} />

// GOOD: stable identities, or better: move the state down.
const onSelect = useCallback((id: string) => select(id), [select]);
```

**Why the fix works.** Prop identity stability lets the comparison actually short-circuit; moving state down makes memoization unnecessary. **Refs:** section 3.4, section 6.2, LAW-WEB-13, R-WEB-46.

### 10.7 Index keys on a sortable table

**Symptom.** Sorting a table takes 500 ms and input values in rows "jump" between rows; row-level state (checkboxes, drafts) attaches to the wrong item after reorder.

**Mechanism.** Index keys make React match old and new children positionally, so reorder means "every row changed": full reconciliation, destroyed row state (section 6.4).

```tsx
// BAD
{rows.map((row, i) => <Row key={i} row={row} />)}

// GOOD
{rows.map((row) => <Row key={row.id} row={row} />)}
```

**Why the fix works.** Stable keys let reconciliation match items across moves, so only genuinely-changed rows re-render and row-local state travels with its item. **Refs:** section 6.4.

### 10.8 The JSON hydrator

**Symptom.** HTML looks fine but the page is unusable for seconds after it paints; `next build` shows huge first-load JS; the network tab shows a multi-MB JSON payload.

**Mechanism.** The entire dataset (whole rows, whole relations) is fetched, serialized into state, and hydrated on the client - bytes become parse time, render time, and memory (LAW-WEB-01, LAW-WEB-03).

```tsx
// BAD: fetch everything, ship everything, render everything.
const { data } = useQuery({ queryKey: ['orders'], queryFn: () => api.get('/orders?all=true') });

// GOOD: paginate server-side; project only the fields the view uses.
const { data } = useQuery({
  queryKey: ['orders', page],
  queryFn: () => api.get(`/orders?page=${page}&fields=id,total,status`),
});
```

**Why the fix works.** Byte count, module count, and commit size all scale with what the view actually renders, not with what the API could return. **Refs:** LAW-WEB-01, sections 2.1, 3.5, 6.5.

### 10.9 The self-reloading effect

**Symptom.** A request fires in an infinite loop; console shows the same fetch every few hundred ms; the CPU flamegraph is all render.

**Mechanism.** An effect whose dependency is a new object/array each render (inline object literal, `location.search` string split per render) re-runs after each render it triggers, and the loop closes (section 6.3).

```tsx
// BAD: deps include an inline object - new identity every render.
useEffect(() => { load(filters); }, [filters]);

// GOOD: depend on primitives, or memoize the object at the source.
const from = filters.from;
const to = filters.to;
useEffect(() => { load({ from, to }); }, [from, to]);
```

**Why the fix works.** Primitive dependencies compare by value, so the effect runs only when the inputs genuinely change. The better fix is structural: the fetch belongs to the data layer, keyed by those primitives (R-WEB-45). **Refs:** R-WEB-45, section 6.3, `references/state-and-data-patterns.md`.

### 10.10 The blocking third-party tag

**Symptom.** TTFB and first paint fine, but LCP and TBT terrible; the waterfall shows a request to a marketing/analytics origin sitting before first paint; occasionally the page stalls entirely on a slow third party.

**Mechanism.** A synchronous `<script src>` in the head (or a render-blocking tag manager) makes first paint wait on a third-party DNS+TLS+download, and its execution occupies the main thread during the LCP window (section 1.2, 1.3).

```html
<!-- BAD: synchronous third party in the head. -->
<script src="https://vendor.example/tag.js"></script>

<!-- GOOD: defer, load after interaction, or use a facade for embeds. -->
<script defer src="https://vendor.example/tag.js"></script>
```

**Why the fix works.** `defer` removes the render-blocking dependency; interaction-gated loading removes the main-thread cost from the load window entirely; video/chat embed facades load the real widget only on click. For tag managers, the server-side or first-party proxy variant also removes the third-party connection setup. **Refs:** sections 1.2, 1.3, 3.2; PR-031 for edge proxying of third parties.

### 10.11 Gallery index by symptom

| What you observed | Suspect failure | First section to read |
| --- | --- | --- |
| Bundle grew, no feature changed | 10.1, 10.8 | 2.2 |
| Hero appears late | 10.2, 10.10 | 1.2 |
| Page jumps while loading | 10.3 | 1.4 |
| Typing lags everywhere | 10.4, 10.6 | 3.3, 6.1 |
| Data pages load slowly, serially | 10.5 | 6.3 |
| Sorting/moving rows is expensive | 10.7 | 6.4 |
| Big payload, slow after paint | 10.8 | 3.5 |
| Infinite request loop | 10.9 | 6.3 |
| Load stalls on a slow origin | 10.10 | 4.2, 5.5 |

## 11. Cross-reference index

Where each performance topic lives across the knowledge base, for reviewers and onboarding:

| Topic | Law | Rules | Controls | Depth here |
| --- | --- | --- | --- | --- |
| Bundle size and budgets | LAW-WEB-04 | R-WEB-41, R-WEB-43, R-WEB-44 | PR-033 | Sections 2, 8 |
| Heavy region loading | LAW-WEB-04, LAW-WEB-03 | R-WEB-42 | - | Sections 2.3, 7.4 |
| CLS and space reservation | LAW-WEB-10 | R-WEB-48 | PR-032 | Sections 1.4, 4.3, 4.4 |
| Layout thrashing and compositing | LAW-WEB-05 | R-WEB-47 | - | Sections 3.1, 3.6, 3.7 |
| Re-render locality | LAW-WEB-13 | R-WEB-46 | - | Sections 3.3, 3.4, 6.1, 6.2 |
| Effects, fetching, waterfalls | LAW-WEB-01 | R-WEB-45 | - | Sections 6.3, 10.5, 10.9 |
| Hydration cost | LAW-WEB-03 | R-WEB-42 | - | Sections 1.3, 6.5, 7.1 |
| CDN and caching headers | LAW-WEB-11 | - | PR-031 | Sections 4.1, 5.4, 5.5 |
| Images | LAW-WEB-10 | - | PR-032 | Sections 1.2, 4.4 |
| Latency perception (spinners, skeletons, optimism) | LAW-WEB-11 | - | - | Sections 5.2, 7.2, 9.1 |
| State and server cache patterns | LAW-WEB-01, LAW-WEB-02 | R-WEB-19..26 | - | `references/state-and-data-patterns.md` |
| Review gates that enforce all of the above | - | R-WEB-41..48 | - | `checklists/web-gate-checklists.md` |

## 12. Maintenance notes

- **Number stability.** Section numbers are referenced from other files and from PR review comments. Never renumber sections; additions go at the end of a section or as a new trailing subsection.
- **Version sensitivity.** Framework behavior changes (Next.js cache defaults, React Compiler coverage, `scheduler.yield` support) should be updated in place with a dated note in the affected subsection, not a changelog appendix.
- **Threshold stability.** Core Web Vitals thresholds are set by the Chrome Web Vitals program; if they change, update the table in section 1.1 and re-derive CI budgets in section 8 rather than assuming old budgets.
- **Snippet policy.** Snippets stay minimal by design. If a snippet needs ten lines of setup to be real, the depth belongs in `examples/annotated-react-examples.md`, not here.
- **Adding an anti-pattern.** A new gallery entry requires: a field-observed symptom, a mechanism that maps to an existing law, and a fixed form that survives review. Failures that lack a law behind them belong in `faq/web-faq.md` until they do.
- **Tool drift.** Section 9 names tools, not versions. When a tool's UI changes enough to invalidate the run steps, update the steps in place; keep the "what to record" lists stable - they are the contract with the recording template.
## 13. Worked triage walkthroughs

Three end-to-end triages, written the way they actually unfold. Each shows the tool sequence from section 9, the mechanism from earlier sections, and the evidence trail that a fix needs. These are the templates for "someone said the page is slow" incidents.

### 13.1 LCP regression on the marketing landing page

**Situation.** Field p75 LCP moved from 2.1 s to 3.8 s two days after a redesign deploy. Marketing notices, engineering has no reproduction.

**Step 1 - establish the field shape (section 9.1, 9.2).** Pull the RUM dashboard filtered to the landing route group, mobile, split by build ID. The regression starts exactly at build 2E41F. CrUX confirms: URL-group p75 mobile went 2.3 -> 3.9 s in the latest window. Record both numbers and the sample counts.

**Step 2 - get attribution.** The web-vitals attribution data shows two things: the LCP element for the poor bucket is `img.hero`, and `attribution.loadTime` is large while `ttfb` is unchanged. So this is a resource-load problem, not a server problem.

**Step 3 - reproduce in lab (section 9.3, 9.4).** Lighthouse on the deployed page, mobile preset, median of 3: LCP 4.1 s, and the trace shows the hero image request starting 1.9 s after navigation. The DevTools trace makes the mechanism visible: the request fires only after a JS chunk evaluates, because the redesign renders the hero through a client component that picks the image source at runtime.

**Step 4 - name the mechanism.** The hero moved from static markup (discovered at HTML parse, high priority) into a runtime-selected render (discovered after hydration). Discovery delay plus a `sizes` mismatch (the new code passes `sizes="(max-width: 800px) 100vw"` while the CSS renders it at 1200 px on desktop, so desktop users fetch a 800w variant... or the opposite: too large) explains the load-phase growth.

**Step 5 - fix at the mechanism, not the symptom.** Restore static discovery for the LCP image:

```tsx
// Server-rendered hero: URL known at build time, no runtime selection.
export function Hero({ imgBase, variant }: { imgBase: string; variant: 'summer' | 'winter' }) {
  return (
    <img
      src={`${imgBase}/${variant}-1200.avif`}
      srcset={`${imgBase}/${variant}-800.avif 800w, ${imgBase}/${variant}-1200.avif 1200w`}
      sizes="(max-width: 800px) 100vw, 1200px"
      fetchpriority="high"
      width={1200}
      height={675}
      alt="Seasonal collection"
    />
  );
}
```

If product demands runtime selection (per-session creative), keep the element server-rendered with the default variant and swap via CSS/attribute mutation after paint - the LCP candidate is registered from the first static element either way.

**Step 6 - verify the fix, then verify the field.** Lab median LCP back to ~1.6 s. Field verification: check RUM daily at p75 for the route group; expect full CrUX recovery in the next 28-day window. The recording template (section 9.7) captures the whole trail; the "what did NOT change" line records that TTFB was stable throughout, which prevents the next person from auditing the server for a client problem.

### 13.2 INP disaster on the dashboard filter

**Situation.** Users report the filter button "freezes" the dashboard. Field INP p75 on the dashboard route group: 640 ms. Lab Lighthouse is green (TBT low) because the interaction happens after load.

**Step 1 - reproduce the interaction, not the load.** DevTools Performance panel, CPU 4x, record a click on the filter. The Interactions track shows one event: input delay 90 ms, processing 470 ms, presentation 80 ms. Processing dominates - the handler's synchronous work is the problem.

**Step 2 - find the work.** Bottom-Up, Self Time: 300 ms inside a component that sorts and formats 9,000 rows, 120 ms in style recalc across 2,100 DOM nodes. A single context provider wraps the dashboard, and the filter state lives there, so every consumer re-rendered on click (sections 3.3, 6.1).

**Step 3 - split the fix by phase.**

```tsx
// Before: filter state in a dashboard-wide context; the table re-renders
// 9,000 rows synchronously inside the click handler's commit.
const [range, setRange] = useDashboardContext('range');

// After: (a) the context keeps only identity and nav state;
//        (b) the table reads filter state from a scoped store;
//        (c) sorting happens incrementally, off the critical path.
const range = useFilterStore((s) => s.range);            // table-local subscription
const rows = useVisibleRows(range);                      // virtualized window (3.5)
```

Plus a scheduling change for the sort itself: chunk the sort (section 3.2) or move it server-side (the API can sort 9,000 rows faster than the client can format them).

**Step 4 - verify per phase.** Re-run the interaction trace: processing should drop under 60 ms, presentation under 30 ms. Field check after deploy: INP p75 on the route group, and specifically the interaction target `button.filter-apply` attribution to confirm the fixed interaction is the one improving.

### 13.3 CLS on checkout

**Situation.** CLS p75 on checkout: 0.31. Conversion tracking blames "the page moves when I try to tap Pay".

**Step 1 - get shift attributions.** web-vitals CLS attribution reports the largest session window; the sources are `div.promo-banner` and the document body (text reflow). Two mechanisms, one page.

**Step 2 - reproduce and separate.** DevTools Performance with Layout Shift regions on: shift 1 - a promo banner injects above the payment form ~2 s after load; shift 2 - the heading font swaps, moving a three-line paragraph down ~20 px.

**Step 3 - fix mechanism 1: injected banner.**

```tsx
// BAD: banner mounts after a /promo fetch resolves, pushing the form down.
{promo && <PromoBanner {...promo} />}

// GOOD: the slot always exists; the fetch only decides what fills it.
<div className="promo-slot">{promo ? <PromoBanner {...promo} /> : null}</div>
```

```css
.promo-slot { min-height: 56px; }   /* reserved final geometry (LAW-WEB-10) */
```

If the banner should not appear at all when empty, reserve anyway and collapse only within 500 ms of a user input, or animate with `transform` from a reserved slot.

**Step 4 - fix mechanism 2: font swap.** Move the checkout font to `next/font` (or apply the section 4.3 pattern 3 metric override). Verify by reloading with the font cache disabled (DevTools, "Disable cache") - the paragraph must not move.

**Step 5 - verify.** Lab trace with throttling: no layout-shift regions during load. Field: CLS p75 on the checkout group over the next two RUM windows, and note that the 500 ms input exemption means user-triggered shifts (expanding a coupon field on click) legitimately do not count - do not "fix" those by breaking the interaction.

## 14. Performance review quick reference

What to check in a diff, by diff type. Each line is one question a reviewer can answer in under a minute, plus the tool check when the answer matters.

| Diff touches | Questions | Tool check |
| --- | --- | --- |
| Adds a dependency | Size over 15 KB compressed? ESM-native? Platform API equivalent exists (R-WEB-44)? | `npx size-limit`, treemap diff |
| Adds an import from a big package | Per-symbol/path import, not barrel or namespace? | Treemap: new modules named? |
| Adds UI to a high-traffic route | Is the LCP candidate still server-discovered and eager? Does anything new sit above it? | Lighthouse trace: LCP element unchanged |
| Adds media or embeds | Intrinsic dimensions or aspect-ratio set? Lazy only below fold? | DevTools layout-shift regions |
| Adds state or context | Change frequency split? Provider value memoized? Consumers narrowed? | React Profiler on one interaction |
| Adds an effect | Does it fetch (R-WEB-45) or read layout? Are deps primitives/stable? | Effect run count in Profiler |
| Adds a list | Keys stable IDs? Virtualized past a few hundred rows? | Render count on sort |
| Adds animation | transform/opacity only? Pauses offscreen? | Compositor frame flags in trace |
| Adds a form + mutation | One action call? Optimistic or pending state sized to reality? | Network: request count on submit |
| Adds third-party script | Deferred/interaction-gated/facade? Who owns the perf regression it can cause? | Waterfall before first paint |
| Changes caching headers or CDN config | Who can serve stale, and for how long? Is the rollback (purge) tested? | Repeat-view WebPageTest |
| Touches fonts | `font-display` choice + metric-matched fallback? Preload matches requested URL? | Load with cache disabled: no reflow |

Review etiquette: cite the rule or section (R-WEB-xx or section number here), not taste. "This violates R-WEB-43; here is the treemap diff" closes arguments that "I prefer path imports" opens.

## 15. Reading paths and closing summary

**Onboarding path (one afternoon).** Section 1 (mechanics) -> section 2.2 and 3.3-3.4 (the two most common causes of slow) -> section 9.1 and 9.7 (instrument and record) -> the gallery (section 10) as pattern recognition training. Skim laws LAW-WEB-03, 04, 05, 10, 11, 13 in parallel.

**Incident path.** Section 9 (run the right tool) -> section 13 (follow the matching walkthrough) -> the mechanism section the walkthrough cites -> the gallery index (10.11) to rule out adjacent causes.

**Review path.** Section 14 table + the rule catalog section 7. When a review escalates into a design discussion, move to the laws file; this file provides mechanisms, not authority.

**Closing summary.** The whole reference compresses to five sentences:

1. Field p75 is the verdict; lab is the microscope; never quote lab numbers as user experience.
2. Bytes become main-thread time; every dependency is a hydration and parse decision.
3. Layout shifts are reserved-space failures; interaction lag is long-task failures; slow content is discovery or delivery failures.
4. Re-render cost is a locality problem before it is a memoization problem.
5. Every fix ends in a number: recorded, dated, and re-read after the deploy.
## 16. Hydration cost in depth

Hydration deserves its own section because it is the invisible tax on every React SSR setup: the HTML paints fast, then the browser spends seconds making it interactive, and every metric that samples during that window (INP on early interactions especially) pays.

### 16.1 What hydration actually does

Hydration = re-running every component that produced the server HTML, in the browser, on the client bundle, to attach handlers and build the reconciler's tree. The cost has three parts:

1. **Download** - the client bundle for the route (section 2 owns this).
2. **Evaluate** - parse and run the bundle: module graph execution, top-level side effects.
3. **Hydrate** - re-render every component, walk the existing DOM, attach event handlers.

The third part is proportional to component count, not page size: a 5,000-node page rendered by 40 components hydrates much faster than a 2,000-node page rendered by 400 components. This is why component-count discipline (R-WEB-01's one-responsibility rule, without fragmentation into thousands of wrappers) is a performance rule in disguise.

### 16.2 Measuring hydration on a real page

```ts
// Mark the milestones around hydration work.
performance.mark('hydrate-start');

createRoot(document.getElementById('root')!).render(<App />);

requestAnimationFrame(() => {
  performance.mark('hydrate-end');
  performance.measure('hydrate', 'hydrate-start', 'hydrate-end');
  const [m] = performance.getEntriesByName('hydrate');
  report('hydrate', { duration: Math.round(m.duration) });
});
```

Record alongside: script evaluation total (DevTools Bottom-Up, "Evaluate Script"), and first INP on the route. A healthy profile has hydration completing before most users' first interaction; if early INP is terrible and the trace shows the click waiting behind hydration, section 1.3's input-delay phase is hydration in disguise.

### 16.3 What makes hydration expensive, and what actually helps

| Cost driver | Mechanism | Real fix |
| --- | --- | --- |
| Big client tree | More components to re-run | Server-render more, client-render less (7.1) |
| Heavy modules evaluated at startup | Module graph runs top-to-bottom | Async-import non-critical modules; lazy hydration (6.5) |
| Data re-derived on client | Server data re-fetched/re-serialized | Pass server data as props; do not refetch what you already rendered |
| Synchronous whole-page hydration | One long task | Selective hydration (below) |
| Work in module top-levels | Runs at evaluate, before any paint | Move work into effects/lazy init |

Selective hydration options, in framework terms: Next.js App Router hydrates routes as chunks arrive (streamed HTML unlocks progressive hydration for free); islands architectures (Astro) hydrate per-component on visibility/idle/interaction; hand-rolled lazy hydration via IntersectionObserver (section 6.5) covers below-fold sections in any SPA. The decision input is always the same: which regions does the user interact with in the first seconds? Those must hydrate first; everything else can wait.

### 16.4 The double-render trap during SSR

A component that renders differently on server and client (Date formatting, random IDs, `Math.random`, viewport-dependent markup) forces the reconciler to repair DOM mismatches after hydration - wasted work and visible flickers. The rule: identical output for identical input on both sides. For genuine client-only values, produce them in an effect or gate on a mounted flag whose default matches the server output.

## 17. Third-party script governance

Third-party scripts (analytics, marketing tags, chat, A/B, consent) regularly out-weigh the application bundle, and they are owned by no one on the engineering side. Governance is a performance control, not a legal one.

### 17.1 Taxonomy and default loading policy

| Category | Examples | Default policy |
| --- | --- | --- |
| Consent-required | Tag manager, ad pixels | Load only after consent; never before it |
| Analytics (first-party-ish) | Product analytics | `defer` or async after load; session-sampled on mobile |
| Chat / support widgets | Intercom-class | Facade: button only, real widget on click |
| A/B / personalization | Experiment SDKs | Server-side where possible; else load with consent + after paint |
| Social embeds | Video, post embeds | Facade with poster image; load on click |
| Maps / rich embeds | Map SDKs | Async chunk on intent (section 2.3, level 2) |

Every third-party addition answers three questions in the PR: what bytes and main-thread time does it cost (measured, section 9.6), when may it load (the policy above), and who owns its performance regressions (a name, not a vendor).

### 17.2 Containment patterns

```tsx
// Facade: render a static poster + play affordance; load the real
// embed's ~500 KB only when the user opts in.
function VideoFacade({ videoId, title }: { videoId: string; title: string }) {
  const [load, setLoad] = useState(false);
  if (!load) {
    return (
      <button
        className="video-poster"               // aspect-ratio reserved
        onClick={() => setLoad(true)}
        aria-label={`Play video: ${title}`}
      >
        <img src={`/img/posters/${videoId}.jpg`} alt="" loading="lazy" width="640" height="360" />
      </button>
    );
  }
  return <VideoPlayer videoId={videoId} title={title} />;
}
```

```html
<!-- Deferred third party: never render-blocking, loads after the app
     has finished its critical work. -->
<script defer src="https://static.example-chat.com/widget.js"></script>
```

For tag-manager-heavy sites, the escalation path is: audit what the container actually loads (it is usually 10-20 tags doing the work of 3), cut the dead tags, then move remaining tags server-side or behind a worker offload (worker-based solutions run third-party code off the main thread; the setup cost is real but so is the INP win on tag-heavy pages).

### 17.3 The audit cadence

Quarterly: pull the third-party inventory from a DevTools trace or a request log, list every non-first-party origin with bytes, main-thread time, and owner. Anything without an owner or a page-visible purpose is a removal candidate. This pairs with PR-031's operational detection: stale third-party tags are found exactly the same way stale assets are - by looking.

## 18. Glossary

| Term | Meaning as used in this file |
| --- | --- |
| CLS | Cumulative Layout Shift; sum of shift scores in session windows, reported p75 |
| Composited layer | GPU-managed surface; transform/opacity changes usually skip layout and paint |
| CrUX | Chrome UX Report; the public field dataset behind Core Web Vitals reporting |
| Entry chunk | Code a route needs to start; the chunk budgets protect |
| Facade | Static stand-in that loads the real third-party widget on user intent |
| FCP | First Contentful Paint; first text/image paint, useful as the shell-arrival milestone |
| FID | First Input Delay; INP's predecessor, measured input delay only, retired |
| FLIP | First-Inverted-Played; technique turning layout animations into transforms |
| Forced synchronous layout | Layout flushed mid-frame by reading geometry after writing it |
| INP | Interaction to Next Paint; per-interaction input delay + processing + presentation, p75 |
| LCP | Largest Contentful Paint; paint time of the largest first-viewport element |
| Long task | Main-thread task over 50 ms; queues input behind it |
| Metric-matched fallback | Fallback font with size-adjust/overrides shadowing the real font's metrics |
| RSC | React Server Component; render runs on server, ships no component JS |
| Router cache | Client-side cache of prefetched route payloads |
| Selective hydration | Hydrating subtrees as they become visible or needed |
| TBT | Total Blocking Time; lab proxy for interaction latency during load |
| Tree-shaking | Bundler elimination of unused exports; requires ESM and truthful `sideEffects` |
| TTFB | Time To First Byte; navigation start to first response byte |
| Virtualization | Rendering only the viewport window of a list |

## 19. Appendix: environment presets and device classes

Throttling presets that make lab numbers comparable, and when each is the right emulation:

| Preset | CPU | Network | Use for |
| --- | --- | --- | --- |
| Lighthouse default (mobile) | 4x slowdown | Fast 3G (1.6 Mbps down / 750 Kbps up, 150 ms RTT) | Default gate; matches the mobile-first support floor |
| Desktop preset | none | 40 Mbps / 10 Mbps, 0 ms added RTT | Desktop-only surfaces; CI parity requires both runs agree |
| DevTools 4x + Fast 3G | 4x | Fast 3G | Reproducing field numbers in a real browser trace |
| DevTools 6x + Slow 3G | 6x | ~400 Kbps, 400 ms RTT | Worst-case gut checks; not a gate |
| No throttling | none | none | Debugging logic only; numbers are meaningless for users |

Device classes for manual testing: one low-end Android (or an emulator profile at 4x CPU), one mid-tier Android, one current iPhone. The support floor is a product decision recorded with the budgets (section 8.4); the emulator CPU multiplier exists precisely so a desk machine can approximate the floor without buying hardware.

Two consistency rules close this reference: always run before-and-after comparisons on the same preset, and always say which preset a number came from - a sentence like "LCP 2.1 s" without environment and percentile is not a measurement, it is a vibe (R-WEB-46 exists partly because of such sentences).
## 20. Advanced debugging: from aggregate number to line of code

Sections 1 and 9 establish what to measure; this section is the last mile - the browser APIs that attribute a bad p75 to a specific script, component, or interaction when dashboards only say "INP is 600 ms".

### 20.1 The Event Timing API: per-interaction forensics

The same API that powers INP exposes everything about individual interactions. In production, sample the slow ones:

```ts
new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    if (entry.duration > 200) {           // only the slow interactions
      report('slow-interaction', {
        name: entry.name,                  // 'click' | 'keydown' | 'pointerdown'
        target: (entry.target as HTMLElement)?.tagName,
        duration: Math.round(entry.duration),
        inputDelay: Math.round(entry.processingStart - entry.startTime),
        processing: Math.round(entry.processingEnd - entry.processingStart),
        presentationDelay: Math.round(entry.startTime + entry.duration - entry.processingEnd),
      });
    }
  }
}).observe({ type: 'event', buffered: true, durationThreshold: 200 });
```

Reading the three phases against section 1.3's table: input delay points at long tasks queued ahead (fix: section 3.2); processing points at handler and re-render work (fix: sections 3.3-3.4, 6.1); presentation delay points at layout/paint cost (fix: sections 3.1, 3.6). Ship this observer for a sprint on a problematic route and the "which interaction, which phase" question stops being a guessing game.

### 20.2 Long Animation Frames (LoAF): naming the guilty script

Long tasks say "something ran for 900 ms". The Long Animation Frames API adds attribution: which script, which source file, how it split between style/layout and handler work.

```ts
new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    report('loaf', {
      duration: Math.round(entry.duration),
      scripts: entry.scripts.slice(0, 5).map((s) => ({
        src: s.src || '(inline)',
        duration: Math.round(s.duration),
        forcedStyleAndLayout: Math.round(s.forcedStyleAndLayoutDuration ?? 0),
      })),
    });
  }
}).observe({ type: 'long-animation-frame', buffered: true });
```

The `forcedStyleAndLayoutDuration` field is the layout-thrashing detector at scale: a script whose frames repeatedly show forced layout cost is interleaving reads and writes (section 3.6), and now you have the filename. LoAF also captures work after load - long tasks from `longtask` observations cover only load-adjacent windows in some engines, while LoAF frames continue for the page's lifetime.

### 20.3 The evidence ladder

Escalate only as far as needed, and record at every rung:

1. Dashboard says the route group is poor (aggregate).
2. Event Timing sampling says which interaction type and phase (per-interaction).
3. LoAF says which script file and what kind of work (per-frame, per-script).
4. DevTools trace says which component or function (single reproduction).

Most incidents resolve at rung 2-3; rung 4 is for the cases where the field data and the mental model disagree. A fix that skips the ladder - "we rewrote the component because INP is bad" - is how teams ship large changes that move nothing.

## 21. The performance decision log

Some performance choices are trade-offs, not fixes: shipping more JS for a faster workflow, caching stale-for-5-minutes to keep the origin healthy, deferring hydration for sections product wants interactive-now. These decisions deserve a written record or they get re-litigated every quarter.

Each entry is five lines, appended to the feature's ADR or the team's performance log:

```md
### Decision: defer hydration of the pricing calculator below the fold
- Date / owner: 2025-03 / @frontend-team
- Trade-off: calculator is inert ~1s longer on slow devices, in exchange
  for -80 KB first-load JS on the pricing route (p75 INP win measured on
  the dashboard group, transferred conservatively).
- Evidence: sections 6.5 and 7.1; route first-load 210 KB -> 130 KB.
- Revisit condition: if calculator clicks become a top-3 interaction
  target in RUM, hydrate on intent instead (hover/focus prefetch).
- Alternatives rejected: full immediate hydration (cost), moving calc
  server-side (stateful widgets need client runtime).
```

The "revisit condition" line is what makes the log living: every deferral, budget raise, or staleness trade-off carries its own trigger for reconsideration, so the log replaces arguments with triggers. Tie entries to the laws they bend (a deferral bends LAW-WEB-11's latency-perception law; a stale cache bends LAW-WEB-02's invalidation law) - the laws file's conflict-resolution procedure expects exactly this written form.

## 22. Frequently confused pairs

Performance vocabulary that gets mixed up in reviews, with the one-line difference and the section that owns the details:

| Pair | The difference | Section |
| --- | --- | --- |
| FCP vs LCP | First paint of anything vs paint of the largest content element; optimizing FCP can leave LCP untouched | 1.2 |
| TBT vs INP | Lab proxy over load-window long tasks vs field metric over real interactions; a green TBT says nothing about post-load INP | 1.3, 1.5 |
| `no-cache` vs `no-store` | Store-then-revalidate vs never-store; the first is cacheable, the second is not | 4.1 |
| `max-age` vs `s-maxage` | Browser cache vs shared (CDN) cache lifetime; set both deliberately | 4.1, 5.4 |
| `preload` vs `prefetch` | This page, high priority vs next navigation, low priority; swapping them wastes bytes or regresses LCP | 4.2 |
| `memo` vs `useMemo` | Component-level render skip vs value-level computation skip; neither fixes unstable dependencies by itself | 3.4 |
| Re-render vs repaint | Running the render function and diffing vs the browser painting pixels; a re-render may produce zero repaints | 3.1, 3.3 |
| Debounce vs throttle | Wait for silence vs guarantee a rate; the wrong one feels broken | 3.8 |
| `router.refresh()` vs reload | Re-fetch server data for the current route, keep client state vs full page load, lose client state | 7.3 |
| `revalidateTag` vs `revalidatePath` | Invalidate one data tag everywhere vs re-render one route's output; wrong granularity shows up as either stale data or origin load | 7.3 |
| Lazy loading vs code splitting | Deferring an element/resource load vs deferring module bytes; you usually want both, separately | 2.3, 4.4 |
| SSR vs streaming | Where HTML is produced vs when it is sent; server-rendered pages can still buffer and stream nothing | 5.2 |
## 23. Quick-reference card

The one-screen version of this file, for keeping open during review. Each line compresses to a section that owns the detail.

**Metrics and measurement**

- Field p75 per route group is the verdict; lab is the microscope (1.1, 1.5).
- LCP phases: TTFB, discovery, load, render delay - fix the phase that is big (1.2).
- INP phases: input delay, processing, presentation - the phase names the fix (1.3, 20.1).
- CLS = impact x distance, session windows, 500 ms input exemption (1.4).
- Record with the template in 9.7 or the finding is an opinion.

**Bytes**

- Path imports, no barrels, `sideEffects` truthful, ESM preferred (2.2).
- Split by route, then by intent, then by library - in that order (2.3).
- Budgets are numbers in CI, +15 KB needs a written reason (2.4, 8.1-8.3).

**Rendering**

- Move state down before reaching for memo; memo needs stable props to fire (3.3, 3.4, 6.2).
- Virtualize past a few hundred rows; skeletons reserve real height (3.5, 1.4).
- Batch reads then writes; animate transform/opacity only (3.6, 3.7).
- Debounce typing, throttle scroll, passive listeners where allowed (3.8).

**Network and server**

- Hashed assets: `immutable` forever; HTML: short TTL + revalidation (4.1, 5.4).
- Preload fonts and heroes only; prefetch the next navigation; never preload unused URLs (4.2).
- Fonts: self-host, preload, swap or optional, metric-matched fallback (4.3).
- Images: CDN parameters, correct `sizes`, eager+priority above fold only (4.4).
- Stream the shell; compress text only; brotli static assets precompressed (5.2, 5.3).

**React and Next.js**

- Context: split by change frequency, memoize values, or use selector stores (6.1).
- Effects never fetch and never read layout (6.3, R-WEB-45).
- List keys are stable IDs; index keys corrupt state and kill memoization (6.4).
- Push `"use client"` to the leaves; props crossing the boundary are serializable (7.1).
- Server Actions are POSTs: one RTT on the user path, email after (7.2).
- Router cache, full route cache, fetch cache, HTTP cache - know which one lied to you (7.3).

**Ownership**

- Third parties load after consent, behind facades, with an owner's name (17).
- Hydration cost is component count; hydrate what users touch first (16).
- Every accepted trade-off gets a decision log entry with a revisit trigger (21).
- A number without percentile and environment is a vibe, not a measurement (19, 9.7).
## 24. Source provenance and further reading

This reference synthesizes standard public knowledge; where a claim is version-sensitive, the section says so. Canonical sources to check when behavior may have moved:

- **Core Web Vitals thresholds and mechanics** - the web.dev Vital section (Chrome team); the source of the section 1.1 table and the INP/FID transition.
- **web-vitals library** - the attribution build documentation for section 9.1's fields and section 20.1's Event Timing usage.
- **Event Timing, Long Animation Frames, scheduler.yield** - MDN and Chrome developer documentation; these APIs are the forensics layer of section 20.
- **React documentation** - `useMemo`/`memo` semantics, `useOptimistic`, the "adjusting state during render" pattern cited in section 6.3, and the React Compiler's current coverage notes.
- **Next.js documentation** - caching model (`revalidateTag`, `revalidatePath`, router cache `staleTimes`), `next/font`, `next/image`, Server Actions; the section 7.3 table tracks Next 14 vs 15 default changes explicitly.
- **HTTP caching semantics** - RFC 9111 for directive truth (`no-cache`, `stale-while-revalidate`, `Vary`); section 4.1 follows it.
- **WebPageTest and Lighthouse CI documentation** - throttling presets and CI assertion syntax used in sections 8.3 and 9.5.

Reading order for someone who wants the primary sources behind a specific section: read this file first for the mechanism and the project-specific rules, then the primary source for the version-sensitive details. Do not quote version numbers from this file in a dispute without checking the primary source - framework cache defaults in particular have changed twice in recent history and will change again.
