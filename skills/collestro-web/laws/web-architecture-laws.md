# Web Architecture Laws

A law is a statement that holds across projects, frameworks, and years. Unlike a rule (which is enforceable in review) or a control (which is enforceable in production), a law explains *why* the rule exists. When a rule feels pedantic, read the law behind it. When two rules conflict, the laws decide which one yields.

This file is the physics layer of the `collestro-web` knowledge base. The prescriptive layers build on it:

- `rules/web-frontend-skills.md` (SK-29..SK-38) — skill-level workflows and standards.
- `rules/web-rule-catalog.md` (R-WEB-01..R-WEB-60) — atomic, review-enforceable rules.
- `workflows/web-feature-workflows.md` (WF-WEB-01..WF-WEB-09) — end-to-end feature recipes.
- `examples/annotated-react-examples.md` — long-form BAD/GOOD code comparisons.
- `checklists/web-gate-checklists.md` — pass/fail development gates.
- `checklists/web-production-controls.md` (PR-031..PR-090) — production/operational controls.
- `references/state-and-data-patterns.md` — deep patterns for state and data.
- `faq/web-faq.md` — troubleshooting-level questions.

## Table of contents

- [1. How to use these laws](#1-how-to-use-these-laws)
- [2. LAW-WEB-01 - Server state is not client state](#2-law-web-01---server-state-is-not-client-state)
- [3. LAW-WEB-02 - The cache invalidation law](#3-law-web-02---the-cache-invalidation-law)
- [4. LAW-WEB-03 - The hydration cost law](#4-law-web-03---the-hydration-cost-law)
- [5. LAW-WEB-04 - The bundle-size law](#5-law-web-04---the-bundle-size-law)
- [6. LAW-WEB-05 - The layout thrashing law](#6-law-web-05---the-layout-thrashing-law)
- [7. LAW-WEB-06 - HTML-first progressive enhancement](#7-law-web-06---html-first-progressive-enhancement)
- [8. LAW-WEB-07 - The SPA routing deep-link law](#8-law-web-07---the-spa-routing-deep-link-law)
- [9. LAW-WEB-08 - The CSS specificity escalation law](#9-law-web-08---the-css-specificity-escalation-law)
- [10. LAW-WEB-09 - The accessibility floor law](#10-law-web-09---the-accessibility-floor-law)
- [11. LAW-WEB-10 - The CLS reservation law](#11-law-web-10---the-cls-reservation-law)
- [12. LAW-WEB-11 - The latency-perception law](#12-law-web-11---the-latency-perception-law)
- [13. LAW-WEB-12 - The state placement law](#13-law-web-12---the-state-placement-law)
- [14. LAW-WEB-13 - The re-render locality law](#14-law-web-13---the-re-render-locality-law)
- [15. LAW-WEB-14 - The type-model law](#15-law-web-14---the-type-model-law)
- [16. LAW-WEB-15 - The security boundary law](#16-law-web-15---the-security-boundary-law)
- [17. Conflicts and trade-offs](#17-conflicts-and-trade-offs)
- [18. Law index](#18-law-index)
- [19. Law-to-rule, gate, and control mapping](#19-law-to-rule-gate-and-control-mapping)
- [20. Reading paths](#20-reading-paths)
- [21. Adding a law to this file](#21-adding-a-law-to-this-file)
- [22. Case studies: laws in incident retrospectives](#22-case-studies-laws-in-incident-retrospectives)
- [23. Glossary](#23-glossary)
- [24. Laws by project phase](#24-laws-by-project-phase)
- [25. Objections and short answers](#25-objections-and-short-answers)
- [26. Maintenance and versioning](#26-maintenance-and-versioning)
- [27. Law-to-workflow map](#27-law-to-workflow-map)

## 1. How to use these laws

Every law below follows the same shape:

1. **Statement** — one sentence, strong enough to be wrong sometimes. Laws are stated absolutely so that exceptions must be argued, not absorbed silently.
2. **Origin** — where the observation came from: a project postmortem, a community consensus, a measurement campaign, or a framework change.
3. **Why it works** — the mechanism. If you understand the mechanism you can derive the law instead of memorizing it.
4. **How to apply** — concrete moves, ordered by leverage.
5. **Good example** — code or configuration that satisfies the law.
6. **Anti-example** — code that violates it, with the failure mode named.
7. **Edge cases** — where the law bends, and what replaces it there.
8. **Common mistakes** — the ways teams think they comply but do not.
9. **Related laws and files** — what to read next.

Use laws in three moments: (a) during design review, to justify a decision; (b) during incident analysis, to name the violated principle; (c) during onboarding, to compress ten years of scars into an afternoon. Do not quote laws in code review as authority — link the violated rule in `rules/web-rule-catalog.md` instead; laws argue, rules enforce.

## 2. LAW-WEB-01 - Server state is not client state

### Statement

Data that lives on the server and is read through the network is not application state; it is a cache of a remote source of truth. It must be kept in a cache layer with stale-while-revalidate semantics, never copied into client state stores as if it were local truth.

### Origin

This distinction was formalized in client-side practice by the data-fetching generation of tools (SWR in 2019, TanStack Query in 2020, Apollo Client normalized cache before that). Tanner Linsley's "server state vs client state" framing made explicit what teams had been rediscovering through pain since the Redux era: when you `fetch` into a reducer, you own staleness, refetching, deduplication, retry, and garbage collection — forever. The failure pattern predates the libraries: every pre-2019 SPA with a Redux store full of `users.byId` maps that nobody remembered to refetch is the origin corpus.

### Why it works

Server state differs from client state on five axes, and each axis breaks naive state management:

| Axis | Client state (form input, UI toggles) | Server state (user list, order history) |
| --- | --- | --- |
| Ownership | Owned by the client, mutated locally | Owned by the server, mutated by anyone |
| Freshness | Current by definition | A snapshot that decays the moment it arrives |
| Identity | One instance per component tree | Many components may need the same data simultaneously |
| Failure mode | Stale UI is impossible | Stale UI is the default unless you invalidate |
| Lifetime | Lives and dies with the page | Outlives the page; must survive navigation |

When server data is copied into local state, five costs recur in every feature built on top of it: duplicated requests for the same resource, no shared cache so navigation refetches everything, manual `loading`/`error` booleans repeated per component, no retry or backoff, and no single answer to "who invalidates this after a mutation?" The law works because it assigns each axis to a layer that already solves it: caching, deduplication, revalidation, and retries are solved problems — once — in a data layer.

### How to apply

1. Classify state at design time: `client` (created and mutated in the browser), `server` (owned by an API), `url` (shared view state), `synced-local` (offline-first copies). Write the classification into the feature's ADR or PR description.
2. Read server data only through a cache-aware client: TanStack Query, SWR, Apollo, RTK Query, or React Server Components directly.
3. If you must copy server data into a store for a local computation (sorting, grouping, optimistic edits), derive it at render time from the query cache; do not persist the copy.
4. Mutations go through the same data layer and end with an invalidation or a cache write. See LAW-WEB-02.
5. Client state stores (Zustand, Redux, Jotai, Context) hold only client-authored state: UI preferences, form drafts, selections, wizard steps.

### Good example

```tsx
// Server state: read through the cache, never copied.
function OrderSummary({ orderId }: { orderId: string }) {
  const { data: order, isPending } = useQuery({
    queryKey: ['order', orderId],
    queryFn: () => api.getOrder(orderId),
    staleTime: 30_000,
  });

  // Client state: selection derived from server data, stored locally.
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  if (isPending) return <OrderSummarySkeleton />;
  if (!order) return <OrderNotFound orderId={orderId} />;

  const selected = order.items.find((i) => i.id === selectedItemId) ?? null;
  return <SummaryTable order={order} selected={selected} onSelect={setSelectedItemId} />;
}
```

Two components rendered on the same route with the same `queryKey` share one request, one cache entry, and one invalidation. The `selectedItemId` is genuinely local: no other component needs it, so `useState` is the correct home (LAW-WEB-12).

### Anti-example

```tsx
// BAD: server data laundered into client state.
function OrderSummary({ orderId }: { orderId: string }) {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/orders/${orderId}`)
      .then((r) => r.json())
      .then((d) => { setOrder(d); setLoading(false); })
      .catch(() => { setError(true); setLoading(false); });
  }, [orderId]);
  // Problems: no cache (remount refetches), no deduplication (two instances
  // of this component = two requests), no retry, race on unmount if orderId
  // changes fast, error collapses to a boolean, and a sibling component
  // showing the same order fetches it again independently.
}
```

The code "works" in a demo and fails in production: a fast `orderId` change resolves the stale response last and shows the wrong order; two instances double the traffic; the error boolean discards the status code. Each of these is fixed for free by the cache layer.

### Edge cases

- **Single-use, never-shared data.** A one-time token validation result is arguably not worth a cache key. Still route it through the data layer with `gcTime: 0`; the cost is one line, and the pattern stays uniform.
- **Server data used for a long-lived local edit.** A draft checkout built from server data is client state *being shaped*, but the source must remain the query cache; keep the draft keyed by the version you read (e.g. store `basedOn: order.updatedAt`) so you can detect drift.
- **Offline-first apps.** Local persistence of server-derived data is legitimate, but then the local copy is a *sync replica* with its own conflict policy — a deliberate architecture, not an accident. See `references/state-and-data-patterns.md` section 8.
- **React Server Components.** With RSC, some server data never becomes client state at all — it renders into HTML on the server. That is the strongest form of this law, not an exception to it.

### Common mistakes

- Copying query results into Redux/Zustand "so other components can read it" — they can read it via the same `queryKey` with zero copying.
- Keeping `isPending`/`isError` as manually managed booleans next to a `useEffect` fetch — the data layer already models request lifecycles as state machines.
- Treating `useEffect` + `useState` fetch as "fine for one component" — the pattern propagates by copy-paste, and each copy adds a new private cache.
- Invalidating the cache after mutations but keeping stale copies in a separate store, producing two sources of truth that disagree.

### Related laws and files

- LAW-WEB-02 (cache invalidation) — the mutation side of this law.
- LAW-WEB-12 (state placement) — where client state itself lives.
- LAW-WEB-14 (type-model) — modeling request lifecycles as unions.
- `references/state-and-data-patterns.md` sections 1-3 — taxonomy, query key factories, dependent queries.
- `rules/web-rule-catalog.md` R-WEB-11..R-WEB-26 — state and data-fetching rules.
- `examples/annotated-react-examples.md` topics 6-7 — query keys and optimistic rollback.

## 3. LAW-WEB-02 - The cache invalidation law

### Statement

Every cache you introduce — query cache, HTTP cache, router cache, memoized module value, persisted localStorage — must have a defined, tested answer to the question "what makes this entry stale, and who acts on that?" A cache without an invalidation path is not a cache; it is a bug incubator with good latency numbers.

### Origin

Phil Karlton's "there are only two hard things in computer science: cache invalidation and naming things" is the folk origin; the web-specific scar tissue comes from three waves: HTTP caching headers misconfigured so users saw other users' data (shared `Cache-Control` with cookies), Redux-era SPAs where `DISPATCH_INVALIDATE_USERS` existed for two actions out of forty, and the Next.js App Router rollout where teams discovered the default aggressive caching shipped between Next 13.0 and 13.4 made pages freeze at deploy time until explicit revalidation (`revalidatePath`, `revalidateTag`, cache hand-tuning) was added. Each wave produced production incidents of the same shape: the read path was designed, the stale path was assumed.

### Why it works

Staleness is a *correctness* property, not a performance nicety. The mechanism the law enforces: for every cached read, some event must be bound to the invalidation — a mutation response, a time-to-live, a user action, a deploy. When that binding is missing, the cache serves data that the user has already changed, and the disagreement surfaces as a "ghost": the deleted row reappears on back-navigation, the renamed account shows the old name in the header, the cart total ignores the coupon applied two screens ago. Defining the invalidation path at cache-creation time converts an eventual incident into a design decision.

### How to apply

1. For each query key family, write the invalidation list next to the key factory: `['orders']` is invalidated by `createOrder`, `updateOrderStatus`, and `cancelOrder`.
2. Prefer server-truth responses over optimistic guesses: if the mutation response contains the updated entity, write it into the cache (`setQueryData`) instead of invalidating and refetching.
3. Invalidate by prefix for aggregates: a successful `createOrder` invalidates `['orders']` lists but *writes* the single order via `['orders', 'detail', id]`.
4. Set `staleTime` per key family according to real volatility: a currency list tolerates an hour; a notification badge tolerates nothing.
5. In Next.js App Router, pair every `fetch` cache decision with its revalidation story: `revalidate` seconds, `revalidateTag`, or `no-store` for per-user volatile data.
6. Add an invalidation test per mutation: perform the mutation, assert the dependent read reflects it. See `rules/web-rule-catalog.md` R-WEB-24.
7. Persisted caches (localStorage, IndexedDB, Service Worker) need a version field; bump it when the shape changes so old payloads are dropped, not parsed.

### Good example

```ts
// Key factory with invalidation map — the contract lives in one file.
export const orderKeys = {
  all: ['orders'] as const,
  lists: () => [...orderKeys.all, 'list'] as const,
  list: (filters: OrderFilters) => [...orderKeys.lists(), filters] as const,
  details: () => [...orderKeys.all, 'detail'] as const,
  detail: (id: string) => [...orderKeys.details(), id] as const,
};

// The mutation declares what it touches.
export function useCreateOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.createOrder,
    onSuccess: (created) => {
      qc.setQueryData(orderKeys.detail(created.id), created);   // exact write
      qc.invalidateQueries({ queryKey: orderKeys.lists() });    // prefix sweep
    },
  });
}
```

The detail view after creation is instantly correct (no refetch flash), and every list view refetches on next focus. The invalidation surface is explicit, greppable, and testable.

### Anti-example

```ts
// BAD: cache written at creation, stale path undefined.
const cachedOrders = useMemo(() => expensiveGrouping(rawOrders), [rawOrders]);

export function useCreateOrder() {
  return useMutation({ mutationFn: api.createOrder });
  // No onSuccess. The list on the previous screen still shows the old set.
  // Nobody remembers which component refetches on mount; the answer is
  // "whichever one happens to remount", i.e. navigation luck.
}
```

This compiles, passes a shallow demo, and fails the exact scenario users perform hourly: create an order, press back, not see it.

### Edge cases

- **Cross-tab invalidation.** Mutations in one tab do not automatically invalidate another tab's cache. Use a `BroadcastChannel` or storage event to notify siblings, or accept per-tab staleness explicitly and document it.
- **Invalidate vs update conflict.** Writing the response into the cache can disagree with server-side computed fields (totals, ranks). When the response is authoritative, write it; when only the fact of change is known, invalidate.
- **Time-based revalidation as a backstop.** Even with event-driven invalidation, set a TTL (`staleTime`, `revalidate`, HTTP `max-age`) as a safety net for paths no mutation covers — webhooks, admin edits from another client, deploy-time data changes.
- **Deploy-time invalidation.** Ship-of-Theseus deploys can change entity shapes; the persisted-cache version field and tag-based revalidation on deploy (where the platform supports it) are the answer.

### Common mistakes

- Invalidating only the list a mutation came from, forgetting the header counters and the detail drawer rendered elsewhere.
- Using `invalidateQueries` with no key filter in an `onSuccess` — nuking the whole cache "to be safe" and turning every navigation into a waterfall.
- Confusing `staleTime` (how long data is considered fresh) with `gcTime` (how long an unused entry lives); setting `staleTime: Infinity` and never invalidating.
- Testing invalidation only through UI clicks instead of asserting cache contents after the mutation promise resolves.

### Related laws and files

- LAW-WEB-01 (server state is a cache) — defines what is being invalidated.
- LAW-WEB-11 (latency perception) — why the "refetch everything" escape hatch hurts.
- `references/state-and-data-patterns.md` section 3 — mutation orchestration and cache pruning.
- `rules/web-rule-catalog.md` R-WEB-21..R-WEB-26 — fetching and invalidation rules.
- `examples/annotated-react-examples.md` topic 6 — key design and invalidation in practice.

## 4. LAW-WEB-03 - The hydration cost law

### Statement

Every byte of markup rendered on the server must be re-executed as JavaScript on the client during hydration, unless it stays a server component. Hydration is a second, unavoidable render of the whole tree; treat it as a budget that scales with component count, not with data size.

### Origin

React 16 introduced server rendering with `hydrate`; React 17 improved event delegation; React 18 added selective hydration and Suspense streaming. The recurring measurement across all versions: server-rendered pages achieve First Contentful Paint quickly, then sit visually complete but unresponsive while the client rebuilds the tree and attaches handlers. Web.dev's "hydration is pure overhead" analysis and the Next.js team's move toward React Server Components both trace to this cost. The law was written after a project shipped a 900-component dashboard with full SSR: HTML arrived in 600 ms, the page became clickable at 4.2 s, and the fix was not faster JavaScript but fewer client components.

### Why it works

Hydration is not "downloading the app". It is *re-running* the app: every client component's function body executes again on the client, state is reconstructed, and the virtual DOM is built from scratch to match the server HTML. The CPU cost scales with the number of client components and their render complexity — the same cost as a cold render, paid after HTML has already painted. Users experience this as the gap between "the page looks ready" and "the page answers my click". Because the gap is invisible in screenshots and in most QA flows, it survives to production by default. The law works by forcing the question per region: does this subtree need interactivity on first paint? If yes, it pays hydration. If no, it should remain a server component and cost zero.

### How to apply

1. Default to server components in Next.js App Router; add `"use client"` only for state, effects, browser APIs, or event handlers. See WF-WEB-01 step 2 for the boundary decision procedure.
2. Push `"use client"` down to the leaf: a button is a client component; the card around it usually is not.
3. Pass serializable props (data, callbacks defined on the client) across the boundary; never pass non-serializable objects, class instances, or functions defined in server code.
4. Wrap below-the-fold client regions in `next/dynamic` with `ssr: false` only when the region needs browser-only APIs, and give it a server-rendered skeleton so layout is reserved (LAW-WEB-10).
5. Keep hydration mismatches at zero: no `Date.now()`, `Math.random()`, `localStorage`, or viewport checks during render. Gate them in effects.
6. Measure with a mid-tier device profile in Chrome DevTools; compare TBT (Total Blocking Time) before and after adding each client component.
7. For content pages (marketing, docs, articles), aim for a hydration budget of zero interactive components above the fold other than navigation.

### Good example

```tsx
// app/products/page.tsx — server component by default.
import { ProductGrid } from '@/components/product-grid';        // server
import { AddToCartButton } from '@/components/add-to-cart-button'; // client leaf

export default async function ProductsPage() {
  const products = await db.getFeaturedProducts(); // runs on server
  return (
    <main>
      <h1>Featured products</h1>
      <ProductGrid
        products={products}
        /* only the interactive leaf hydrates */
        renderItem={(product) => (
          <>
            <ProductDetails product={product} />
            <AddToCartButton productId={product.id} />
          </>
        )}
      />
    </main>
  );
}
```

The grid, details, and headings never hydrate. Only `AddToCartButton` (which holds `useState` for pending feedback) pays the cost. Interactivity arrives for the button while the rest of the page costs nothing on the client.

### Anti-example

```tsx
// BAD: one client boundary swallows the whole page.
'use client';
export default function ProductsPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  useEffect(() => { api.getCart().then(setCart); }, []);

  // 600 product cards, headings, footnotes — all re-executed on the client,
  // none of them need it. Hydration blocks the only interactive element
  // (the add-to-cart button) behind the most expensive render on the page.
  return <ProductListing products={products} cart={cart} onAdd={addToCart} />;
}
```

The single `'use client'` at the page level is the most common hydration-cost violation in Next.js codebases. It feels convenient because props flow freely, and it silently converts every future edit into client JavaScript.

### Edge cases

- **Truly interactive canvases** (editors, maps, dashboards with thousands of controls): the whole region is client by necessity. Then the law shifts to *isolate and defer*: hydrate the shell first, lazy-hydrate the editor when it scrolls into view.
- **Views whose data is URL-driven only.** A fully static page with one link is already HTML-first (LAW-WEB-06); hydration cost is zero even in a pure client SPA — the law constrains *server-rendered client components*, not static content.
- **Hydration skips on low-power devices** via `Content-Visibility` or experimental selective hydration APIs: use them as mitigations, not as a license to keep the client boundary wide.
- **Streaming SSR with Suspense** splits hydration into per-boundary units. This changes *when* cost is paid, not *whether* it scales with client components; apply the law per Suspense boundary.

### Common mistakes

- Measuring only FCP/LCP, which look great with SSR, and never measuring TBT/INP where the hydration bill lands.
- Putting `"use client"` on layout files, making every page under them client.
- Passing large `props` objects (arrays of hundreds of items) from server to client, paying serialization in HTML payload and re-render cost on the client.
- Mixing server-only data calls inside components that also run on the client "because it worked locally" — the client bundler then pulls server SDKs into the browser bundle.

### Related laws and files

- LAW-WEB-04 (bundle size) — hydration cost is paid in bytes first, CPU second.
- LAW-WEB-06 (HTML-first) — the philosophical foundation of server components.
- LAW-WEB-10 (CLS reservation) — skeletons that lazy hydration requires.
- `rules/web-frontend-skills.md` SK-30 — Next.js App Router skill card.
- `examples/annotated-react-examples.md` topics 11-12 — boundary decisions and Suspense streaming.
- `checklists/web-production-controls.md` PR-033 — bundle-size production control.

## 5. LAW-WEB-04 - The bundle-size law

### Statement

Every kilobyte of JavaScript you add to the initial bundle is paid for by every first-time visitor on every device in the market, and continues to be paid until you remove it. Bundle size is a product decision with a compounding interest rate, not a build-output detail.

### Origin

The HTTP Archive's JavaScript transfer size growth (roughly tripling for desktop pages between 2012 and 2022) and Addy Osmani's "The Cost of JavaScript" (2017, updated 2019) quantified the mechanism: parse, compile, and execute time on low-end mobile CPUs dominates over download time once caches exist. Vercel, Google, and npm audits converge on the same numbers: a mid-tier Android phone parses roughly 1 MB of JS per second on a good day. Projects feel this law the moment their conversion dashboards show a bounce cliff for the mobile cohort. The law is stated absolutely because bundle growth is invisible in code review — no diff looks large, yet the sum drifts upward every sprint.

### Why it works

Download is the cheap part; on-device parse/compile/execute is the expensive part, and it is serialized against interaction readiness. Three properties make the cost compounding: (1) it is paid by the *slowest common device*, so it silently excludes markets; (2) it is paid *before* the first interaction, so it delays every conversion; (3) it accrues through individually-reasonable decisions — each chart library, each utility import, each "just this once" polyfill. Enforcement must therefore live in CI, where the sum is visible, not in developer memory, where it is not.

### How to apply

1. Set explicit budgets in CI: initial route JS (compressed) with hard numbers, for example `<= 150 KB` initial for an app shell, `<= 90 KB` for content routes; fail the build on regression. PR-033 defines the operational control; this law defines the numbers' meaning.
2. Enforce entry-point discipline: `@vercel/analytics`-style route-level analysis, or `npx next build` output review per route on every major change.
3. Split by route and by interaction: `next/dynamic` for chart editors, modals with heavy dependencies, admin panels, and locale data.
4. Audit dependencies quarterly: `npx cost-of-modules` or `npm ls` with `esbuild --metafile`/`rollup-plugin-visualizer` treemaps; replace moment with date-fns natives, lodash-full with per-function imports, moment-timezone with Intl APIs.
5. Prefer platform APIs over polyfill bundles: `Intl.DateTimeFormat`, `Intl.NumberFormat`, `URLSearchParams`, `ResizeObserver`, `AbortController`, `structuredClone` — with a documented browser-support floor instead of blanket polyfills.
6. Track first-load JS in the PR template; a +15 KB PR must justify itself in the description.

### Good example

```ts
// Lazy-load the heavy editor only where it is used.
import dynamic from 'next/dynamic';

const ChartEditor = dynamic(
  () => import('@/components/chart-editor').then((m) => m.ChartEditor),
  {
    loading: () => <ChartEditorSkeleton />, // reserves space, LAW-WEB-10
    ssr: false, // needs canvas; ships zero bytes to users who never open it
  }
);

export function DashboardTile({ tile }: { tile: Tile }) {
  return tile.kind === 'chart'
    ? <ChartEditor tileId={tile.id} />
    : <StaticTile tile={tile} />;
}
```

Users who never touch a chart never download `chart.js` or its editor. Users who do get a skeleton instead of layout shift.

### Anti-example

```ts
// BAD: barrel import drags the entire library into the entry chunk.
import * as Icons from 'react-icons/fi';          // ~300 icons bundled, 3 used
import { debounce, throttle, cloneDeep } from 'lodash';  // full build, not per-function
import moment from 'moment';                       // locales: ~70 KB before tree-shake

export function formatPrice(cents: number): string {
  return moment(0).format('x') === '0' ? (cents / 100).toFixed(2) : String(cents);
}
```

None of these imports looks individually fatal in review; together they add roughly half a megabyte before app code. The CI budget is the only actor that sees the sum.

### Edge cases

- **Repeat visitors with long-lived caches.** Aggressive immutable caching amortizes cost across sessions — but never for the first session, which is exactly the session where acquisition happens. Budget for cold loads.
- **Intranet/admin tools on desktops.** Budgets can be 3-5x looser because the audience is known and wired; state the relaxation in the budget file, do not leave it implicit.
- **Server components.** Code that never ships to the client does not count against client budgets — which is precisely the RSC argument; measure both, do not conflate them.
- **Edge-run hydration or islands architectures** (Astro, Qwik, experimental React hydration on demand) reduce what *executes*, but the law about *transferred* bytes stands for any client library you still ship.

### Common mistakes

- Setting a budget in a wiki page and never wiring it to CI — budgets that do not fail builds are documentation, not policy.
- Measuring only `main.js` and ignoring route chunks; Next.js `first load JS` per route is the number that matters.
- "We'll optimize at the end" — bundle reduction after launch requires unfactoring, which costs 10x the prevention.
- Accepting a chart library for two sparklines; a 40 KB inline SVG path generator would do.

### Related laws and files

- LAW-WEB-03 (hydration cost) — bytes are the currency hydration is paid in.
- LAW-WEB-11 (latency perception) — why bytes convert to bounce.
- LAW-WEB-06 (HTML-first) — the strategy that minimizes shipped bytes structurally.
- `checklists/web-production-controls.md` PR-033 — the operational bundle-size control.
- `checklists/web-gate-checklists.md` gate 6 — the performance gate with budgets.
- `rules/web-rule-catalog.md` R-WEB-41..R-WEB-44 — performance rules.

## 6. LAW-WEB-05 - The layout thrashing law

### Statement

Never interleave DOM reads (offsetTop, getBoundingClientRect, getComputedStyle) with DOM writes (style mutations, class changes) in the same synchronous block. Reads force the browser to flush pending writes; interleaving them turns one layout pass into one layout pass *per statement*.

### Origin

Paul Irish's "Forced Synchronous Layout" write-ups (2012-2014) and the Chrome DevTools "Layout thrashing" documentation codified what performance engineers had measured since Firefox's David Baron described the invalidation pipeline. The canonical incident: a scroll handler that reads `element.offsetTop` and then writes a transform, executed per frame at 60 Hz, produced 60 layout flushes per second on a page whose layout cost 18 ms — the frame budget (16.7 ms) exceeded, jank guaranteed, on exactly the mid-tier devices users own.

### Why it works

The browser's rendering pipeline batches: style → layout → paint → composite. Writes are queued; reads require up-to-date values, so a read after any queued write forces synchronous flush of style and layout *before* the read can return. Interleaved read-write-read-write therefore cancels the batching entirely. The mechanism is deterministic, not heuristic: the fix is to sequence reads and writes into two phases so the browser performs one flush per frame.

### How to apply

1. In any handler that mutates layout, do all reads first, compute from the snapshot, then do all writes.
2. Use `requestAnimationFrame` to align writes with the frame; use `requestAnimationFrame` nesting or the Web Animations API when a write must be observed before another read.
3. Prefer properties that skip layout entirely: `transform`, `opacity` (compositor-only); animate with `transform: translateX(n)` instead of `left/top`.
4. For scroll-linked effects, prefer CSS `scroll-timeline`/`animation-timeline` where supported, or cache measurements outside the scroll handler and invalidate on `resize`.
5. Use `ResizeObserver` instead of polling `offsetWidth`; it batches and runs after layout.
6. React-specific: never read layout during render. Measure in a layout effect (`useLayoutEffect`), store the measurement, render from state.

### Good example

```ts
// GOOD: batched reads, then batched writes, per frame.
const items = Array.from(listEl.querySelectorAll<HTMLElement>('.item'));

function onFrame() {
  // Phase 1: all reads.
  const heights = items.map((el) => el.getBoundingClientRect().height);
  const scrollTop = window.scrollY;

  // Phase 2: all writes, derived from the snapshot.
  items.forEach((el, i) => {
    el.style.transform = `translateY(${scrollTop * (heights[i] / 900)}px)`;
  });

  requestAnimationFrame(onFrame);
}
requestAnimationFrame(onFrame);
```

One layout flush per frame. On the janky version the same code interleaved reads and writes and cost 60 flushes.

### Anti-example

```ts
// BAD: read-write ping-pong inside a scroll handler.
window.addEventListener('scroll', () => {
  for (const el of items) {
    const top = el.getBoundingClientRect().top;  // read → forces flush (write queued above)
    el.style.top = `${top + 8}px`;               // write → queued, invalidated by next read
  }
});
// N items → N forced layouts per scroll event. The user sees scroll jank;
// DevTools Performance panel shows the sawtooth "Recalculate Style + Layout"
// pattern repeated inside a single frame.
```

### Edge cases

- **Measurement-dependent writes.** Some features genuinely need a value computed from a write (tooltip positioning against a just-moved anchor). Sequence: write, `requestAnimationFrame`, read, write again — two flushes, deliberate and visible in code comments.
- **CSS transitions reading computed styles** for from/to interpolation: read the style *before* starting the transition, never in a per-frame loop.
- **Framework-rendered UI.** React batches state updates; the thrashing pattern usually appears in imperative escape hatches — refs, third-party widgets, drag libraries. Audit those paths, not the declarative ones.
- **Tests.** jsdom performs no layout, so thrashing is invisible in unit tests; it must be caught in profiling (see the performance gate, `checklists/web-gate-checklists.md` gate 6).

### Common mistakes

- Fixing jank by debouncing the scroll handler — this hides 80% of the frames but the remaining frames still thrash; the flush pattern is unchanged.
- Reading `getComputedStyle(...).width` in a `useEffect` that also sets state, causing a layout flush inside every commit.
- Animating `height` or `margin` instead of `transform`/`opacity`, converting every animation frame into a layout pass even without thrashing.
- Blaming React "re-renders" for what is actually imperative DOM measurement in refs.

### Related laws and files

- LAW-WEB-11 (latency perception) — jank is perceived slowness even when the network is idle.
- LAW-WEB-10 (CLS reservation) — layout stability is the user-visible corollary.
- `rules/web-rule-catalog.md` R-WEB-45..R-WEB-46 — rendering performance rules.
- `checklists/web-gate-checklists.md` gate 6 — INP/TBT measurement procedure.
- `examples/annotated-react-examples.md` topic 3 — effects that measure layout correctly.

## 7. LAW-WEB-06 - HTML-first progressive enhancement

### Statement

The content and primary actions of a page must be present and functional in the HTML response itself, before any JavaScript executes. Enhancement layers (scripting, client routing, optimistic UI) may fail, be blocked, or arrive late; the document must not depend on them to be readable or actionable.

### Origin

Progressive enhancement descends from the 2003-2005 "web standards" movement (Steven Champeon coined the term; Jeremy Keith popularized it in *DOM Scripting* and "Ajax and progressive enhancement"). The React era tested the principle rather than retiring it: systems with no JavaScript (crawlers of every kind, RSS readers, email clients opening web views, corporate proxies stripping scripts, smart TVs and older browsers, users on metered connections) still consume HTML. Framework history keeps re-deriving the law — PHP and Rails "server-render everything", then SPA reversions, then the 2018-2023 re-embrace of server rendering (Next.js, Remix, Astro) under the same banner. Remix's "progressive enhancement" positioning and Astro's zero-JS-by-default made the law a product differentiator again.

### Why it works

HTML is the only representation of your content that every consumer agrees to parse. The mechanism is fault isolation: when the dependency chain is HTML → CSS → JS, each layer's failure degrades gracefully — without CSS the page is readable, without JS the page is navigable and submittable. When the chain is JS → HTML (client-rendered everything), a JS failure blanks the page; there is no degradation, only absence. Secondary mechanisms: HTML parses progressively (users read while the response streams; a JS bundle must fully parse before paint), HTML is cacheable and prerenderable, and crawlers (including ones that ignore `robots.txt` courtesies, like scrapers and LLM agents) index links, not `onClick`.

### How to apply

1. Render content on the server (SSR, SSG, or RSC). A page whose body is an empty `<div id="root">` violates the law regardless of how good its Lighthouse score is.
2. Navigation is `<a href>` with real destinations. Client routing enhances by intercepting clicks; it must not replace anchors with buttons.
3. Mutations that matter (forms, checkout, subscribe) use `<form action>` — in Next.js App Router, a Server Action called from a plain form degrades to a POST when JS is disabled.
4. Test the floor once per release: disable JavaScript in DevTools, walk the main read path and the primary form. Note what breaks and whether it is acceptable (see the pre-flight gate, `checklists/web-gate-checklists.md` gate 1).
5. Enhance upward: optimistic UI, live search, undo, and keyboard shortcuts are enhancements layered on working verbs, not replacements for them.
6. Keep critical CSS inline and small; the enhancement order is HTML, then styling, then scripting.

### Good example

```tsx
// app/newsletter/page.tsx — works without JavaScript.
export default function NewsletterPage() {
  return (
    <main>
      <h1>Subscribe</h1>
      <form action={subscribeAction}>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required />
        <button type="submit">Subscribe</button>
      </form>
      <noscript>
        <p>You have scripting disabled. Submission works without it; the
           inline success animation will be skipped.</p>
      </noscript>
    </main>
  );
}

// The server action is the non-JS fallback and the JS handler in one.
async function subscribeAction(formData: FormData) {
  'use server';
  const email = String(formData.get('email'));
  await addToMailingList(email);
  return { ok: true };
}
```

A form post with zero bytes of client script completes the subscription. The JS layer adds feedback, not capability.

### Anti-example

```tsx
// BAD: a link that is not a link, a form that is not a form.
<div className="nav-link" onClick={() => router.push('/pricing')}>Pricing</div>
<div
  className="subscribe-button"
  onClick={async () => {
    const res = await fetch('/api/subscribe', { method: 'POST', body: JSON.stringify({ email }) });
    if (res.ok) setSubscribed(true);
  }}
>
  Subscribe
</div>
```

With scripting disabled: no navigation (the div is not focusable, not crawled, not middle-clickable), no subscription (no HTML verb exists), and the page reads as an empty shell because content is fetched client-side. Three laws violated at once — this one, LAW-WEB-07 (deep links), and LAW-WEB-09 (accessibility floor).

### Edge cases

- **Highly interactive surfaces** (Figma-class editors, games, IDEs): the HTML floor is an empty shell plus a message, which is a *deliberate* exemption documented in the ADR. The law then shifts to loading state: show something meaningful before the app boots.
- **Auth-gated dashboards**: the "content" behind login is protected, but the login page itself must meet the floor — it is the entry point of the entire product.
- **Inline interactivity that HTML cannot express** (color pickers, sliders): keep the underlying form field a real `<input type="color">`/`<input type="range">` and enhance its presentation.
- **Native-app-adjacent web views** where scripting is guaranteed: still keep routing on real URLs — the deep-link law (LAW-WEB-07) applies even when the HTML floor does not.

### Common mistakes

- Believing SSR alone satisfies the law while shipping `<button onClick>` navigation — SSR renders the markup, but actions still require JS.
- Requiring JavaScript for *validation* of simple fields (`type=email`, `required`, `pattern` exist) and then blocking submission until a client script runs.
- Rendering list content inside a client component only because of one interactive row action; move the action to a leaf (LAW-WEB-03).
- Testing the floor in dev with hot reload on, which silently re-enables client behavior.

### Related laws and files

- LAW-WEB-07 (deep links) — the URL side of the same principle.
- LAW-WEB-09 (accessibility floor) — semantic HTML is also the a11y substrate.
- LAW-WEB-03 (hydration cost) — the fewer components need JS, the smaller the bill.
- `rules/web-rule-catalog.md` R-WEB-49..R-WEB-50 and R-WEB-37.
- `workflows/web-feature-workflows.md` WF-WEB-03 — form workflow built on real form verbs.

## 8. LAW-WEB-07 - The SPA routing deep-link law

### Statement

Every view an SPA can render must be reachable at a URL the server can serve directly, on a fresh browser, with no prior state. If a view exists only at the end of a click path, it does not exist for sharing, reloading, bookmarks, crawlers, support tickets, or the back button.

### Origin

Hash routing (`#/orders/42`) was the SPA community's first workaround after `history.pushState` (2010) finally allowed path-based client routing without server round-trips. The GitHub `turbo:visit`-style and React Router "nested routes" designs, Next.js file routing, and Remix's URL-as-state philosophy all encode the same demand. The origin incidents are eternal: support tickets that say "the screen was broken" with no way to reproduce because the URL showed `/`; analytics where half the product's screens collapse into `/`; users who bookmark a filtered table and get an unfiltered one on return.

### Why it works

The URL is the web's state-serialization format. Rendering state that is not in the URL exists only inside one tab's memory and dies with it. The mechanism this law enforces: view state must be *derived from* the URL (or from server data addressed by the URL), never *parallel to* it. When state and URL agree, five problems disappear at once: refresh (state re-derived from URL), sharing (URL carries everything), back/forward (history entries are meaningful), crawling (server can render the same view), and support (the reporter can paste the exact view).

### How to apply

1. Route inventory: list every screen and give it a path. Screens shown in modals or drawers get paths too (`/orders/42?edit=address`), using history-aware modals rather than state-only overlays.
2. Store view parameters (filters, sort, page, tab, selected row) in the query string. Keep the mapping pure: `URL → state` on load, `state → URL` on change, one serializer function pair per route.
3. Use `router.replace` for filter typing (avoid polluting history per keystroke) and `router.push` for pagination and tab switches (back should undo those).
4. Configure server fallback: a catch-all route (`app/[...slug]/not-found.tsx`, or the host-level SPA fallback) that serves the app shell or a 404 with content — never an empty 200.
5. On app boot, hydrate from the URL before any default is applied; the URL wins over `initialState` in every conflict.
6. Never encode server-identity state (auth tokens, session ids) in the path; those belong to cookies.

### Good example

```tsx
// Table filters live in the URL; state is derived, not stored.
function useOrderFilters(): OrderFilters {
  const searchParams = useSearchParams();
  return useMemo(() => parseFilters(searchParams), [searchParams]);
}

function updateFilters(next: OrderFilters) {
  const params = new URLSearchParams(serializeFilters(next));
  router.replace(`/orders?${params}`, { scroll: false }); // typing: replace
}

// Deep link reproduces exactly: /orders?status=refunded&sort=date_desc&page=3
// A fresh browser, a support ticket, and a bookmark all land in the same view.
```

The URL is the single source of truth; React state for inputs is a *draft* that commits to the URL on change. `share`, `F5`, and `history.back` are correct with zero extra code.

### Anti-example

```tsx
// BAD: view state in a store, URL stuck at /orders.
const filters = useOrderStore((s) => s.filters);        // zustand, not URL
useEffect(() => { fetchOrders(filters); }, [filters]);  // data follows store
// Consequences: F5 resets the view; back does nothing; sharing the URL
// sends a colleague to an empty table; the server cannot render any view
// (LAW-WEB-06 violated on the routing axis); analytics sees one URL.
```

### Edge cases

- **Ephemeral state** (hover selection, multi-step wizard intermediates) may stay in memory — but wizard *steps* should still be URL-addressable (`/checkout?step=payment`) so refresh resumes instead of restarting.
- **Very high-cardinality state** (selected cell in a 10,000-cell grid) can live in memory with an escape hatch: "copy link to this cell" serializes on demand.
- **Hash fragments** (`#section-3`) remain the standard for in-page anchors; do not build routing on them, do coexist with them.
- **Base paths and reverse proxies**: test deep links through the production ingress (the classic failure is local dev fine, `/app/orders/42` 404 behind nginx without a fallback rule).

### Common mistakes

- Syncing store → URL in one direction only, so the URL updates but boot ignores it (back button visually changes the URL while the view ignores it).
- Encoding every keystroke into `pushState`, producing a history of 40 entries that makes "back" useless; use `replace` for continuous inputs.
- Assuming client routing handles deep links while the hosting platform 404s them — test `curl https://app.example.com/orders/42` in CI smoke tests.
- Putting authentication or tenancy in query params, then leaking it via Referer headers and logs.

### Related laws and files

- LAW-WEB-06 (HTML-first) — server must be able to produce the view at that URL.
- LAW-WEB-12 (state placement) — URL is one of the four legal state homes.
- `references/state-and-data-patterns.md` section 5 — URL-as-state patterns and router integration.
- `workflows/web-feature-workflows.md` WF-WEB-04 — data-table workflow built on URL state.
- `rules/web-rule-catalog.md` R-WEB-16..R-WEB-17.

## 9. LAW-WEB-08 - The CSS specificity escalation law

### Statement

Specificity only escalates; it never peacefully de-escalates. A stylesheet designed so that overrides require *higher* specificity than the original selector will grow arms-race selectors, `!important` chains, and duplicated rules forever. Design so that overrides are *equal or lower* specificity and win by order or layer, not by weight.

### Origin

The cascade has been part of CSS since 1996, but the law's empirical base is the maintainability curve of real stylesheets: BEM (2010s), SUIT and ITCSS layers, CSS Modules, styled-components' single-class output, utility-first Tailwind, and finally native `@layer` (2022, baseline across browsers) — each generation is a renewed attempt to cap specificity at one class. The scar pattern is recognizable in every legacy codebase: `.card .card__title .card__title--active span` beaten by `.card .card__title .card__title--active span:hover` beaten by the same plus `!important`, at which point dark-mode overrides require `!important !important` and nobody dares delete anything.

### Why it works

CSS resolves conflicts by (origin/importance, layer, specificity, order). Specificity is the *third* authority, and unlike order, it compounds: every "just this once" descendant selector permanently raises the bar for every future override of that element. Because stylesheets are edited more often than they are designed, the selector population drifts toward the maximum specificity seen so far — a ratchet. Capping specificity at one class (or zero, with utilities) removes the ratchet: any later rule with the same specificity can win by appearing later, in a lower-priority source order, or inside a defined `@layer`, making removal and theming mechanical.

### How to apply

1. Style with single-class selectors only: components one class, utilities one class, modifiers one class. No element or descendant chains for overriding.
2. Compose instead of nesting: put two classes on the element (`class="btn btn--danger"` or `class="btn px-4 text-white"`), rather than `.sidebar .btn { ... }`.
3. Use cascade layers to make authority explicit: `@layer reset, base, components, utilities;` — utilities beat components by layer regardless of specificity, and both beat the reset by definition.
4. Reserve `!important` for two places: utility classes that must win, and accessibility user-style escape hatches. Never in component CSS.
5. Third-party overrides: wrap the vendor styles in a lower layer (`@layer vendor { ... }`) instead of out-specificity-ing them.
6. In CSS-in-JS, keep specificity at one class by construction and solve conflicts with prop-based variants (`$variant="danger"`), not appended selectors.
7. Dark mode and density themes via attribute or class on the root with layer-scoped variables, never via doubled selectors.

### Good example

```css
/* Layers declare authority up front; order of layers wins over specificity. */
@layer reset, base, components, utilities;

@layer components {
  .btn { background: var(--color-action); color: white; }
  .btn--danger { background: var(--color-danger); }
}

@layer utilities {
  .bg-transparent { background: transparent !important; } /* sanctioned override */
}

/* Any future override is a same-specificity rule placed in a later layer:
   no selector escalation is ever required. */
```

### Anti-example

```css
/* BAD: the ratchet in action. */
.card .card-body .card-body__title { font-weight: 600; }
.sidebar .card .card-body .card-body__title { font-weight: 700; }      /* escalated */
.modal .card .card-body .card-body__title.title-lg { font-weight: 800; } /* escalated */
.card .card-body .card-body__title { font-weight: 800 !important; }    /* deadlock:
   the modal variant can no longer win without higher specificity + !important */
```

Each line was a "small fix". The fourth line is the moment the stylesheet stopped being editable, and the usual next step is a full rewrite.

### Edge cases

- **Print styles and high-priority a11y overrides** legitimately use `!important` because they must defeat everything by design; keep them in a dedicated top layer so the intent is visible.
- **Pseudo-classes and states** (`:hover`, `:focus-visible`, `[data-state=open]`) attach to the single class and do not escalate specificity beyond the class — use attribute selectors on the same element rather than nesting.
- **Third-party libraries that ship their own specificity arms race**: adopt their styles into a vendor layer and override with a component layer; if the vendor uses `!important` internally, use their provided CSS variables or theming hooks before fighting selectors.
- **Global resets targeting elements** (`h1 { ... }`) are fine inside the `base` layer at zero-to-one specificity; overrides by components happen in a later layer, so no escalation is needed.

### Common mistakes

- Believing utility frameworks exempt the team from the law — utility classes are the mechanism, but `div:not(:last-child) .foo > p` inside a Tailwind project recreates the ratchet with more steps.
- Solving a specificity conflict with a deeper selector instead of moving the conflicting rule into a later layer or deleting the earlier one.
- Nesting preprocessed SCSS five levels deep because the tool makes it easy; output specificity is what counts, not source aesthetics.
- Shipping vendor CSS unlayered, which then silently out-competes the design system and forces escalation to fix it.

### Related laws and files

- LAW-WEB-09 (accessibility floor) — user-agent and user styles must stay beatable only by explicit, layered intent.
- `rules/web-rule-catalog.md` R-WEB-09 — styling rule counterpart.
- `sources/web-ecosystem-repos.md` — Radix and shadcn/ui notes on styleable primitives.
- `workflows/web-feature-workflows.md` WF-WEB-06 — design-token adoption workflow.

## 10. LAW-WEB-09 - The accessibility floor law

### Statement

Accessibility is a floor that every screen must stand on unconditionally: keyboard-complete operation, labeled controls, perceivable state, and passing contrast. It is not a feature to schedule, an audit to buy before launch, or a mode to toggle; a screen that fails the floor is not done regardless of its feature completeness.

### Origin

The legal corpus is the clearest origin: WCAG 2.x as referenced by Section 508 (US), EN 301 549 (EU), and the European Accessibility Act (enforcement from June 2025), plus a decade of ADA lawsuits and demand letters against e-commerce and SaaS products. The engineering origin is older and simpler: HTML *is* an accessibility API. Every `role`, name, and state that assistive technology reads is already in the platform when you use native elements; the law is violated precisely when custom UI deletes that substrate. The community consensus (WAI-ARIA Authoring Practices, the WebAIM Million annual surveys showing ~55% of home pages with detectable WCAG failures concentrated in a handful of patterns) gives the floor its checkable shape.

### Why it works

The law works because it converts accessibility from a review-time debate into a build-time property. The four floor items are mechanical: (1) every action reachable by keyboard with visible focus; (2) every control has an accessible name; (3) state changes are announced (`aria-live` or role semantics); (4) text/background contrast meets 4.5:1 (3:1 for large text and UI borders). Native elements satisfy all four by default; the failure mode is always the same — a div-with-onClick replacing a button, an icon-only button with no `aria-label`, focus silently pushed to `body` after a route change, `#767676` text on white (3.9:1). Because the floor is checkable (axe-core, keyboard walk, contrast computation), it can gate merges like types can.

### How to apply

1. Start from native elements: `button`, `a`, `input`, `select`, `dialog`. Reach for ARIA only when replicating a native pattern is impossible, and copy the pattern from WAI-ARIA Authoring Practices (see `sources/web-ecosystem-repos.md` on Radix primitives which implement them).
2. Every icon-only control gets an accessible name: `aria-label` on the button, `alt` on meaningful images, empty `alt=""` on decorative ones.
3. Every interactive element is reachable in Tab order in a logical sequence; no `tabindex` above 0 except documented dialog patterns.
4. Manage focus on view changes: after route change, move focus to the new view's heading; after modal close, restore focus to the trigger.
5. Run axe-core in CI (`@axe-core/playwright` on key flows) and fix violations as build failures, not backlog items.
6. Compute contrast with the actual formula (relative luminance per WCAG 2.1), not by eye; the procedure is in `checklists/web-gate-checklists.md` gate 7.
7. Spot-check with a screen reader on the main flows: navigate by headings, by landmarks, and complete the primary form by keyboard alone.

### Good example

```tsx
// GOOD: native dialog semantics, focus handled, state announced.
function DeleteConfirmation({ onConfirm, onCancel }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.showModal(); }, []); // native focus trap + Esc
  return (
    <dialog ref={ref} onClose={onCancel} aria-labelledby="del-title">
      <h2 id="del-title">Delete project?</h2>
      <p>This removes all drafts. The action cannot be undone.</p>
      <button onClick={onConfirm}>Delete</button>
      <button onClick={onCancel}>Cancel</button>
    </dialog>
  );
}
```

Focus is trapped and restored by the platform; Esc works; the heading names the dialog; both actions are real buttons. Zero ARIA hand-rolling needed.

### Anti-example

```tsx
// BAD: the four floor violations in one widget.
<div className="icon-action" onClick={deleteItem}>        {/* 1: not keyboard reachable
                                                              2: no accessible name */}
  <TrashIcon />
</div>
<span style={{ color: '#767676' }} onClick={openHelp}>    {/* 3: not a control, and
                                                              4: 3.9:1 contrast */}
  Need help?
</span>
```

axe-core flags 1, 2, and 4 immediately; 3 requires the human keyboard walk. All four are one-line fixes when caught here, and lawsuit-grade when shipped.

### Edge cases

- **Canvas/WebGL surfaces** (maps, editors): keep a semantic layer parallel to the canvas — real buttons for tools, `aria-live` for state, documented keyboard shortcuts. Full parity is a project goal, not a floor item.
- **Complex grids** (spreadsheet-like): ARIA grid roles plus roving tabindex per WAI-ARIA practices; this is the legitimate case for `tabindex={-1}` manipulation.
- **Motion**: `prefers-reduced-motion` gating is part of the floor when animations convey progress or cause vestibular triggers.
- **Third-party embeds** (payments, chat): their a11y is their responsibility, but keyboard order and focus handling at the integration boundary are yours — test the combined flow.

### Common mistakes

- Treating the Lighthouse a11y score as the gate; it samples a subset and misses focus order, meaningful sequence, and screen-reader semantics.
- Adding `aria-label` to everything instead of using native elements — ARIA corrects markup, it does not replace it.
- Focus outlines removed (`outline: none`) without a replacement focus style; keyboard users lose their only pointer.
- Announcing toasts with `role="status"` but rendering them after a timeout that unmounts before screen readers read them.
- Assuming automated testing covers the floor; the keyboard path and SR spot checks are manual procedures (gate 7) precisely because automation cannot walk them.

### Related laws and files

- LAW-WEB-06 (HTML-first) — native elements are the shared substrate of both laws.
- LAW-WEB-08 (specificity) — `!important` user styles rely on your cascade staying overridable.
- LAW-WEB-11 (latency perception) — loading announcements matter to screen readers too.
- `checklists/web-production-controls.md` PR-089 — the production accessibility control.
- `checklists/web-gate-checklists.md` gate 7 — the accessibility gate with procedures.
- `rules/web-rule-catalog.md` R-WEB-49..R-WEB-54.

## 11. LAW-WEB-10 - The CLS reservation law

### Statement

Every asset that loads asynchronously — images, fonts, ads, embeds, skeletons — must have its space reserved in layout *before* it loads, using intrinsic dimensions, aspect-ratio boxes, or metric-compatible fallbacks. Any visible element that moves because something else finished loading is a defect, not a styling choice.

### Origin

Cumulative Layout Shift was defined by Google in 2020 as a Core Web Vital with a viewport-relative threshold (good CLS <= 0.1), and it became a ranking input in 2021. The metric was designed from user harm research: elements moving under a pointer cause mis-taps (the classic "ads pushed the Buy button down mid-click" stories), and text reflow destroys reading position. The engineering origins are older — `width`/`height` attributes on `img` since HTML 2.0, re-codified in 2019 when browsers learned to derive `aspect-ratio` from them. The law exists because CLS is the one Vital that is *deterministic in code*: unlike LCP or INP, every shift has a cause you can find in a source file.

### Why it works

The browser lays out what it knows. When it learns size late (image metadata arrives with bytes, fonts swap after CSS, embeds size themselves on mount), it re-lays-out and shifts everything below. Reserving space converts "learn size late" into "space is already there", so the re-layout moves nothing visible. The mechanism is cheap: an `aspect-ratio` box or dimension attributes are zero-JS, zero-runtime declarations. The law also has an aggregate form: shifts accumulate across the whole session, so each "tiny" shift from a lazy-loaded footer icon counts toward the same budget as the hero image.

### How to apply

1. Images: always ship `width` and `height` attributes (Next.js `next/image` requires them or uses fill with a sized container). For responsive art direction, use `aspect-ratio` in CSS.
2. Fonts: preload the primary weights (`next/font` does this and injects metric-compatible `size-adjust` fallbacks); never let a font swap reflow the hero.
3. Skeletons: reserve the *final* dimensions, not arbitrary ones; a 40px skeleton for a 120px card shifts exactly as much as no skeleton.
4. Ads, embeds, consent banners: fixed-size containers with CSS; consent banners never push content (overlay or dedicated reserved slot).
5. Late-entering content (badges, banners, toasts) is absolutely positioned or animated with `transform` so it cannot move siblings.
6. Infinite scroll and "load more": reserve the row height of the incoming batch or accept the shift consciously; use `content-visibility` for offscreen sections.
7. Measure with the real sources of truth: PageSpeed Insights field data (CrUX) for shipped reality, `PerformanceObserver` on `layout-shift` in development for attribution (Chrome DevTools Performance panel highlights shifted regions and names the offending element).

### Good example

```tsx
// GOOD: dimensions declared, space reserved, swap metric-compatible.
<Image
  src={post.cover}
  alt=""
  width={1200}
  height={630}
  sizes="(min-width: 1024px) 720px, 100vw"
  priority={isAboveFold}
  className="rounded-lg"
/>

<p style={{ fontFamily: 'var(--font-body-fallback), var(--font-body)' }}>
  {post.excerpt}
</p>
```

The image box exists at 1200x630 before bytes arrive; the font fallback is sized so line wraps match the real font.

### Anti-example

```html
<!-- BAD: four classic shift generators. -->
<img src="/hero.jpg">                      <!-- no dimensions: shifts by image height -->
<link rel="stylesheet" href="/fonts.css">  <!-- swap without metric fallback: text reflows -->
<div class="ad-slot"></div>                <!-- ad sizes itself on mount: pushes article -->
<aside class="cookie-banner">...</aside>   <!-- in normal flow: pushes everything when mounted -->
```

Each line individually produces CLS; the page accumulates all four. Field data will show CLS 0.25+, flagged by every audit, and the fixes are the four patterns above.

### Edge cases

- **Unknown-content feeds** (social embeds, user avatars of arbitrary size): reserve a max-size box and center-crop (`object-fit: cover`); shifting is chosen away, not optimized.
- **Expanded accordions and route changes**: layout changes caused by *user-initiated* transitions within 500 ms are excluded by the metric's heuristics, but reserve accordion heights where smoothness matters anyway.
- **Skeleton flash**: skeletons themselves shift content if they differ from final size; test skeleton → content with the real data dimensions.
- **Dark mode late application**: a theme applied after paint can cause a full-paint shift (FOUC class); theme must be inline-before-first-paint, not `useEffect`-after.

### Common mistakes

- Giving skeletons `min-height` of whatever looked nice instead of measured final heights.
- Reserving space for the *image* but not for the *caption/badges* that mount after it.
- Assuming `next/image` solves everything — it still shifts if the container is unsized with `fill`.
- Fixing CLS by setting `overflow: hidden` on the shifting parent — the shift moves inside the box and content gets cut; the metric may drop, the defect remains.
- Measuring CLS only in lab; shifts are session-cumulative and user-flow-dependent, so field data (CrUX) is the verdict.

### Related laws and files

- LAW-WEB-03 (hydration cost) — late-mounting client widgets are a common shift source.
- LAW-WEB-11 (latency perception) — skeletons are the perceptual half of the same reservation.
- `checklists/web-production-controls.md` PR-032 — image optimization control.
- `checklists/web-gate-checklists.md` gate 6 — CLS measurement procedure.
- `workflows/web-feature-workflows.md` WF-WEB-07 — image and font optimization pass.

## 12. LAW-WEB-11 - The latency-perception law

### Statement

Users judge speed by feedback, not by milliseconds. Every action must produce perceptible response within about 100 ms, meaningful progress by 1 s, and a commitment-preserving state by 10 s. Speed of *interface* is as mandatory as speed of *network*, and it is almost always cheaper.

### Origin

The response-time limits date to Robert Miller (1968) and were formalized for interfaces by Jakob Nielsen (1993) and the RAIL model (Chrome, 2015): 100 ms to feel instantaneous, 1 s to keep the flow of thought, 10 s to lose attention. The web-specific re-derivation came from SPAs: fetching data server-side added a round trip that felt slower than the classic full page load *unless* the interface answered immediately. Optimistic UI (Facebook likes, Twitter hearts), skeletons (LinkedIn 2010s), and now React 18's optimistic primitives are all industrializations of one insight: perceived latency is a function of feedback design, not just TTFB.

### Why it works

The mechanism is human: below 100 ms the interface feels like an extension of the hand; between 100 ms and 1 s users feel movement but lose the sense of directness; past 1 s attention starts wandering and past 10 s abandonment dominates. Network time cannot always be controlled, but three levers can: (1) instant local echo (the UI registers intent immediately), (2) staged disclosure (show the structure that is known — shell, skeleton — before the content that is not), (3) progress communication (what is happening, how long it took last time). Applications that "feel fast" on mediocre networks are uniformly the ones that answered at 0 ms with something true: either the completed action, or an honest statement of the wait.

### How to apply

1. Budget by interaction, not by page: tap → visual acknowledgment <= 100 ms; navigation → meaningful paint <= 1 s; long operations → progress with cancel.
2. Use optimistic updates for idempotent-feeling actions (like, follow, rename, add-to-cart) with defined rollback (LAW-WEB-02, and example topic 7 in `examples/annotated-react-examples.md`).
3. For navigations, never show a bare frozen screen: route-level `loading.tsx` (Next.js) or top progress bars with real timing; instant skeletons for known layout, spinner only when layout is unknown.
4. Never show a spinner for actions under 300 ms; the flash of spinner reads as slower than a brief blank. Delay spinner *appearance* by ~300 ms, not the action.
5. Communicate durability: "Saved locally — syncing..." beats an indeterminate global spinner; state machines make the wording honest (LAW-WEB-14).
6. Prefetch what the user will predictably need: hover/intent-based prefetch of likely routes and queries (`staleTime` permitting).
7. Do not fabricate speed by lying to the cache: optimistic UI must roll back visibly on failure, or the perception gain becomes a trust deficit.

### Good example

```tsx
// GOOD: instant echo, honest stages, rollback.
const addTodo = useMutation({
  mutationFn: api.createTodo,
  onMutate: async (draft) => {
    await qc.cancelQueries({ queryKey: todoKeys.lists() });
    const prev = qc.getQueryData(todoKeys.list(view));
    qc.setQueryData(todoKeys.list(view), (old: Todo[]) => [...old, draft]); // echo at 0 ms
    return { prev };
  },
  onError: (_e, _v, ctx) => qc.setQueryData(todoKeys.list(view), ctx?.prev), // rollback
  onSettled: () => qc.invalidateQueries({ queryKey: todoKeys.lists() }),
});

// Button: pressed state via :active (0 ms), optimistic row (0-200 ms typical),
// rollback with toast on error — never a frozen screen.
```

### Anti-example

```tsx
// BAD: the frozen button.
<button onClick={async () => {
  setSaving(true);                       // spinner replaces label
  await api.createTodo(form);            // 900 ms of nothing else
  setSaving(false);
  router.refresh();                      // full refetch AFTER the wait
}}>
  {saving ? <Spinner /> : 'Add todo'}
</button>
```

The user stares at a button that changed shape for ~1 s, then watches the list reload wholesale. Every latency-perception lever is unused: no echo, no staged content, no prefetch, no durability language.

### Edge cases

- **Destructive or financial actions** (payments, deletes): optimistic UI is *wrong* here — the echo must be "Processing..." with a progress affordance, because perceived honesty outranks perceived speed; law resolved via LAW-WEB-15's trust priority.
- **Skeleton overload**: full-page skeletons on every route make apps feel slower than a fast blank; skeletons are for regions *known to have a stable shape*, and content routes with server rendering should not need them at all.
- **Instant echo that fails silently** is worse than waiting: rollback must be visible (toast + state revert), and retry must be one tap away.
- **Network quality adaptation**: on `navigator.connection` slow types, increase prefetch, reduce images, and lean harder on optimistic patterns — perception budgets tighten exactly when the network gets worse.

### Common mistakes

- Optimizing TTFB while the UI freezes the button for 2 s; the metric improves, the feeling does not.
- Global top progress bar for every mutation, training users to wait instead of acting.
- Skipping rollback because "the API rarely fails" — the rare failure then reads as a lie, which is the trust deficit case.
- Measuring only load metrics (FCP/LCP) and never interaction metrics (INP) or the 100 ms echo rule in review.

### Related laws and files

- LAW-WEB-02 (cache invalidation) — optimistic writes must end in cache truth.
- LAW-WEB-10 (CLS reservation) — skeletons and staged content are shared machinery.
- LAW-WEB-14 (type-model) — request lifecycle states make feedback honest.
- `examples/annotated-react-examples.md` topic 7 — optimistic update with rollback, full code.
- `references/state-and-data-patterns.md` section 8 — retry/backoff and staged failure patterns.

## 13. LAW-WEB-12 - The state placement law

### Statement

A piece of state lives at the lowest node of the component tree that both reads it and writes it — no lower (unused copies), no higher (needless re-renders and props threading). When no single node qualifies, the state moves to one of the three external homes: URL, server-backed cache, or a store — in that order of preference.

### Origin

React's own "Thinking in React" (2013) and the "Lifting State Up" documentation define the rule; the law extends it beyond the component tree because real apps outgrow it. The four-home taxonomy (component, parent/ancestor, URL, external store/server cache) is the synthesis that survived contact with production across Redux-era (2015-2019) and post-Query-era (2020+) codebases. The origin failure pattern: a "global store" containing everything (2016 Redux apps), then a decade of unwinding it — form drafts back into components, filters into URLs, server data into caches, and the store reserved for genuinely cross-cutting client state (theme, feature flags, session identity).

### Why it works

Placement determines three costs: re-render scope (who recomputes when it changes), coupling (who can read it without being passed it), and lifetime (when it resets). Misplacement always pays on all three: state too high re-renders whole subtrees for a leaf-local change; state too low duplicates itself wherever two components need it; state in memory that should be in the URL dies on refresh and breaks sharing (LAW-WEB-07); server data in client state decays (LAW-WEB-01). The law works because it makes placement a *derivation* from who-uses-it, not a style preference, and because it gives a tie-breaking order (URL > store) that prevents the default "put it in the store" reflex.

### How to apply

1. For each piece of state, write down the components that read it and the component(s) that write it. The lowest common ancestor of that set is the first candidate.
2. If the ancestor is the page root and the state is view-configuration (filters, sort, tab, page), place it in the URL instead. See `references/state-and-data-patterns.md` section 5.
3. If the state originates from a server resource, it is not state — it is cache (LAW-WEB-01).
4. If truly cross-cutting client state remains (theme, command palette state, draft cart layout), use a store with selectors, scoped as narrowly as the set of consumers (per-feature store over global store).
5. Revisit placement when the reader/writer set changes: lifting state up is a normal refactor, not a failure; so is pushing it down.
6. Never place state to make one specific component's props shorter; prop drilling of two props is cheaper than context-driven re-renders of a subtree.

### Good example

```tsx
// State used by two siblings → lowest common ancestor (the list).
function OrderList({ orders }: { orders: Order[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  return (
    <>
      <OrderTable orders={orders} selectedId={selectedId} onSelect={setSelectedId} />
      <OrderPreview order={orders.find((o) => o.id === selectedId) ?? null} />
    </>
  );
}

// View configuration → URL (not component, not store).
const [page, setPage] = useQueryState('page', parseAsInteger.withDefault(1));
```

### Anti-example

```tsx
// BAD: two classic misplacements.
// 1. Leaf-only state lifted to the app root "in case something else needs it":
//    every keystroke re-renders the entire app.
function App() {
  const [searchQuery, setSearchQuery] = useState('');
  return (
    <Layout onSearch={setSearchQuery}>   {/* only <SearchBox/> needs the value */}
      <SearchBox value={searchQuery} onChange={setSearchQuery} />
      <HeavyDashboard />                 {/* re-renders per keystroke */}
      <Footer />
    </Layout>
  );
}

// 2. Shared selection duplicated in each sibling instead of the ancestor:
//    <Table/> keeps selectedId, <Preview/> keeps its own copy; they drift.
```

### Edge cases

- **Reader and writer in unrelated trees** (a settings drawer writes theme used by the whole app): no common ancestor below the root exists; move to a store or context scoped above both, with selector-based subscription (LAW-WEB-13).
- **State needed on the next route** (multi-step checkout): either lift into the URL stepwise or persist via a draft cache keyed by the flow id; component state cannot survive navigation.
- **Derived state** (filtered list from base list + filters): never store the derivation; compute at render or in a memo — placement applies to the *inputs*, and they belong to their own lowest ancestors.
- **Animals of state that are "almost global"** (feature flags fetched from server): flags are server data addressed by key; read them through the data layer, not by copying into a store.

### Common mistakes

- "Global store, just in case" — every stateless component gains a subscription nobody asked for.
- Copying props into state in children (`useState(props.value)`) to "decouple"; the copy desynchronizes the moment the parent updates.
- One giant context for everything (auth + theme + locale + drafts); every provider value change re-renders all consumers. Split contexts (see example topic 5).
- Keeping wizard step in memory, so refresh resets to step 1 (LAW-WEB-07 violation) — URL or persisted draft is the fix.

### Related laws and files

- LAW-WEB-13 (re-render locality) — placement is locality's precondition.
- LAW-WEB-01 (server state) and LAW-WEB-07 (URL as state) — the two external homes.
- `references/state-and-data-patterns.md` section 1 — taxonomy and the full placement decision tree.
- `examples/annotated-react-examples.md` topics 2, 4, 5 — form state, hook extraction, context splitting.

## 14. LAW-WEB-13 - The re-render locality law

### Statement

A state change must re-render the smallest subtree that actually depends on it. Every component that re-renders on a change it does not read is either a missing boundary, a broken selector, or an unstable prop identity — and the fix is structural, not a sprinkling of `memo`.

### Origin

React's reconciler re-renders a component when its parent re-renders (unless memoized) or when its subscribed external store slice changes. The community measurement era (2018-2023: React团队's own profiling guidance, TanStack's selector APIs, the compiler era beginning 2024) converged on the same finding: in slow UIs the dominant cost is not slow renders but *too many* renders — subtrees re-rendering because context objects, callbacks, or store subscriptions are unstable. The origin incident shape: typing in a search box re-renders 400 rows because the row data flows through one context; the fix is not `React.memo` everywhere but splitting the context or subscribing to slices.

### Why it works

Reconciliation is a traversal cost: every re-rendered component runs its function body, allocates elements, and diffs against the previous tree. Doubling the re-rendered subtree roughly doubles that cost. The law works by attacking the three instability sources structurally: (1) *identity* — props/callbacks recreated per render (`() => {}` inline, object/array literals) defeat `memo`, so identity is stabilized where the value is produced; (2) *subscription width* — context/store consumers re-render on *any* value change, so contexts are split by change-frequency and stores are read via selectors that return stable slices; (3) *state elevation* — per LAW-WEB-12, state that is leaf-local is not lifted, so its changes cannot reach the wide tree. When those hold, `memo` becomes a safety net for genuinely expensive leaf renders instead of a required maintenance tax.

### How to apply

1. Profile first with React DevTools Profiler ("Highlight updates" + flame graph): find the widest re-render on a representative interaction. Measure before touching `memo` (entry-point rule from the skill: measure before optimizing).
2. Fix identity at the source: module-level constant objects, `useCallback` for handlers passed to memoized children, stable key derivation — or remove the need by not memoizing cheap children.
3. Split contexts by change frequency (rarely-changing config vs hot input state) and by subtree (sidebar vs main). Example topic 5 shows the full pattern.
4. With external stores, subscribe via selectors returning primitives or memoized slices (`useStore((s) => s.items.length)`); never subscribe to the whole store in leaf components.
5. Move state down (LAW-WEB-12) so the change cannot propagate: a search input's value lives inside `SearchBox` + `SearchResults` subscription, not the page.
6. For lists, memoize the row component and pass primitive or stable props (`id`, `title`), and key by stable ids; render-time map/index keys are an anti-pattern.
7. Virtualize only after locality is fixed: thousands of rows re-rendering is a locality bug first; windowing is the second-line tool.

### Good example

```tsx
// Store read through a narrow selector: typing re-renders only the input row.
const query = useSearchStore((s) => s.query);
const resultCount = useSearchStore((s) => s.results.length);

function SearchInput() {
  const setQuery = useSearchStore((s) => s.setQuery); // stable action
  return <input value={query} onChange={(e) => setQuery(e.target.value)} />;
}

const Row = memo(function Row({ id, title }: RowProps) {
  // re-renders only when its own props change identity
  return <li data-id={id}>{title}</li>;
});
```

Typing updates `query`; `SearchInput` re-renders; `Row`s do not — their selected slice did not change and their props are stable.

### Anti-example

```tsx
// BAD: three instabilities stacked.
const SearchContext = createContext({ query: '', results: [], theme: 'light' });

function SearchInput() {
  const { query, results, theme } = useContext(SearchContext); // subscribes to ALL fields
  const onChange = (e) => updateSearch({ ...search, query: e.target.value }); // new object per keystroke
  return (
    <>
      <input value={query} onChange={onChange} />
      {results.map((r, i) => <Row key={i} row={r} onSelect={() => open(r.id)} />)} 
      {/* key by index, inline callback, whole-store context: every keystroke
          re-renders every row even with React.memo on Row — memo can't see
          through unstable props */}
    </>
  );
}
```

Adding `React.memo(Row)` here *appears* to do nothing, which is why the lesson hardens into folklore ("memo doesn't work"). The memo was never the problem; the identities were.

### Edge cases

- **Cheap components**: memoizing a 0.1 ms render saves nothing and adds comparison cost; locality work should target measured hot paths, not aesthetic purity.
- **Server components** never re-render on the client at all — locality pressure disappears on the server-rendered side; the law applies to client regions only.
- **React Compiler era**: automatic memoization removes the `useCallback`/`memo` tax but cannot fix *subscription width* — contexts and whole-store reads still re-render their consumers. Laws 12 and the selector discipline remain load-bearing.
- **Transitions**: `useDeferredValue`/`startTransition` keep input responsive while a large derived tree updates; this complements locality, does not replace it.

### Common mistakes

- Sprinkling `memo`/`useMemo`/`useCallback` as a first move, before profiling; cost moves, rarely disappears.
- Subscribing to `s => ({ a: s.a, b: s.b })` without shallow equality — a new object every store change, defeating the selector.
- Passing new array/object props into memoized children from render (`<Row columns={[...baseCols]}/>`).
- Debugging re-renders from guesswork instead of React DevTools Profiler's "why did this render" trace.

### Related laws and files

- LAW-WEB-12 (state placement) — the precondition for locality.
- LAW-WEB-03 (hydration cost) — both laws price the client tree.
- `examples/annotated-react-examples.md` topic 5 — context splitting, full code.
- `references/state-and-data-patterns.md` section 4 — Zustand selector design.
- `rules/web-rule-catalog.md` R-WEB-46.

## 15. LAW-WEB-14 - The type-model law

### Statement

The type system must make invalid states unrepresentable: impossible combinations (loading *and* error *and* data, selected *and* deleted, draft *and* submitted) must fail to compile, not fail at runtime. If a bug class can be encoded in your types, the types are wrong, not the developer.

### Origin

Yaron Minsky's "Make illegal states unrepresentable" (Jane Street, OCaml, ~2007) and the Elm architecture's `RemoteData` type (2016) are the canonical statements; TypeScript's discriminated unions made the idiom mainstream in web frontends (2019+). The origin incidents are the twin booleans: `isLoading` true with `error` also set, or `data` non-null with `isLoading` true — every combination reachable, none expressible as truth. Matt Pocock's Total TypeScript materials and every codebase that added `"switch exhausted"` exhaustive checks converted the idiom from folklore to standard practice. The law's frontend-specific force: UI is a state machine with a human driving it at random; only the compiler can cover all paths a user will find.

### Why it works

Runtime state explosions grow combinatorially: three booleans produce eight states, of which typically three are meaningful. Every component consuming the object must defensively handle five impossible cases, and one missed guard ships a broken screen. A discriminated union collapses the space to the meaningful states (idle | loading | success | failure), so every consumer is forced by exhaustiveness to handle each real case exactly once, and impossible cases cannot be constructed anywhere — not in the component, not in the store, not in a test. The mechanism is front-loading: the cost moves from every future consumer to the one definition site.

### How to apply

1. Model request lifecycles as unions, not flag sets: `{ status: 'loading' } | { status: 'success', data: T } | { status: 'error', error: E }`.
2. Model entities with lifecycle fields as unions too: `{ kind: 'cart', items } | { kind: 'checkedOut', orderId }`.
3. Narrow at the boundary: parse external input (API, URL, form, localStorage) with a schema (zod) so runtime data entering the app is proven to satisfy the types.
4. Use exhaustiveness checks: a `default` branch with `assertNever(x)` turns "forgot a case" from runtime bug into compile error.
5. Prefer brand/literal types for ids that must not be confused (`type OrderId = string & { __brand: 'OrderId' }`) where two string id domains meet.
6. Avoid convenience unions of convenience (`string | null` for "id or not fetched yet") — introduce named states instead.
7. Keep the union *flat and shallow*; a union of unions mirrors the boolean soup it replaced.

### Good example

```ts
type Request<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T; fetchedAt: number }
  | { status: 'error'; error: Error; retryAt?: number };

function View<T>({ request }: { request: Request<T> }) {
  switch (request.status) {
    case 'idle': return <EmptyHint />;
    case 'loading': return <Skeleton />;
    case 'success': return <Data data={request.data} />;   // `data` exists HERE only
    case 'error': return <Retry error={request.error} />;  // exhaustiveness guarantees this arm
    default: { const _never: never = request; return _never; } // compile error if a case is added
  }
}
// `{ status: 'loading', data }` cannot be constructed. The guard
// `if (data && isLoading)` is unwriteable. The class of bug is gone.
```

### Anti-example

```ts
// BAD: the boolean soup — five impossible states compilable.
type ProductState = {
  isLoading: boolean;
  isError: boolean;
  error?: string;
  data?: Product[];
  isRefetching: boolean;
};
// Reachable nonsense: { isLoading: true, isError: true, data: [...] },
// { isError: true } without error, refetching while idle. Every consumer
// writes its own guess: `if (!isLoading && data)` vs `if (data?.length)`.
// The component that guessed wrong is the crash in production.
```

### Edge cases

- **Streaming/partial data** (paged lists, progressive rendering): model partiality in the union (`{ status: 'partial', items, nextCursor }`) rather than relaxing back to optionals.
- **Transition validity** (can't retry while success shown?): encode constraints as the union's shape (no `retryAt` outside `error`), and transition functions as the only writers.
- **Over-modeling risk**: unions for two-value flags (`{ kind: 'on' } | { kind: 'off' }`) are ceremony; the law covers states that interact, not every boolean.
- **Data-layer overlap**: TanStack Query already encodes lifecycle via `status`/`fetchStatus`; don't re-wrap it in a parallel union unless merging multiple sources.

### Common mistakes

- Declaring the union but keeping the old optional fields on every member "for convenience" — the soup returns through the back door.
- Writing `as ProductState` casts to silence the compiler during refactors instead of fixing the transition code.
- Modeling *validation* states in types when a runtime schema is the real source (type says valid, server disagrees); keep schema and type derived from one definition (zod `z.infer`).
- Exhaustiveness in one component and flag-soup in the store: the law applies to the store hardest, since it is the widest writer.

### Related laws and files

- LAW-WEB-01 (server state) — lifecycles are server-state's shape.
- LAW-WEB-11 (latency perception) — honest feedback requires honest states.
- `rules/web-rule-catalog.md` R-WEB-27..R-WEB-34 — TypeScript rules.
- `rules/web-frontend-skills.md` SK-31 — TypeScript Rigor skill card.
- `examples/annotated-react-examples.md` topic 2 — reducer state modeling.

## 16. LAW-WEB-15 - The security boundary law

### Statement

The client is hostile territory: everything executing in the browser can be read, modified, replayed, and forged by the person operating it. The server must treat every request as attacker-authored: authenticate identity, authorize each action against stored permissions, validate every payload against a schema, and never derive trust from client-side state.

### Origin

OWASP's Top 10 and cheat sheets are the institutional form; the browser-specific origin is older — "never trust the client" has been a server-dev aphorism since CGI scripts (1990s), and every generation re-learns it through the same incidents: hidden form fields tampered with, price values POSTed from the client, admin routes "hidden" by not rendering links, JWTs carrying `role: admin` trusted without server verification, API endpoints authenticated in the UI layer but open behind it. The SPA/Next.js era adds modern variants: environment variables prefixed for the client leaking secrets into bundles, Server Actions assumed safe because "they're not REST", and client-side route guards mistaken for authorization.

### Why it works

The mechanism is ownership: the browser is on the attacker's machine. DevTools, proxies, and a rewritten client bundle make every client-side check a *suggestion* the attacker can remove. Authorization enforced in React (`if (!user.isAdmin) return null`) guards pixels, not capabilities — the API call it would have made still works when issued directly with the attacker's own valid session. The law works by moving the trust decision to the only execution environment the defender controls: the server, where identity is established (session/cookie/token), permissions are stored (not carried), and inputs are re-validated against schemas regardless of what the UI allowed.

### How to apply

1. Server-side authorization per action: each route/action checks identity *and* permission against server-side records; client-side hiding is UX, not security.
2. Validate all inputs at the server boundary with the same schemas the client uses (shared zod definitions are fine; shared *trust* is not).
3. Keep secrets server-only: API keys, DB URLs, signing keys in server env; anything reachable in client code (`NEXT_PUBLIC_*`, bundled strings) is public. PR-090/PR-031 controls cover transport; this law covers origin of trust.
4. Prefer httpOnly, Secure, SameSite cookies for sessions over localStorage tokens (XSS exfiltration surface); pair with CSRF protection for cookie flows.
5. Never derive authorization data client-side from JWT claims without server verification; roles in tokens are *hints*, the DB is the truth.
6. Sanitize rendered rich content (`DOMPurify` for user HTML); never `dangerouslySetInnerHTML` unvalidated strings.
7. Rate-limit and idempotency-protect mutating endpoints; the legit UI is not the only client.

### Good example

```ts
// app/actions/update-order.ts — the boundary lives here, not in the UI.
'use server';
import { orderSchema } from '@/lib/schemas';
import { requireRole } from '@/lib/auth';
import { z } from 'zod';

export async function updateOrder(formData: FormData) {
  const session = await requireRole('order-manager');   // 1. identity + permission, server-side
  const input = orderSchema.parse({                     // 2. schema validation, server-side
    orderId: formData.get('orderId'),
    status: formData.get('status'),
  });
  const order = await db.orders.findById(input.orderId);
  if (order.tenantId !== session.tenantId) {            // 3. ownership check, against stored truth
    throw new Error('Forbidden');
  }
  await db.orders.updateStatus(input.orderId, input.status); // 4. capability enforced here
  return { ok: true };
}
```

A crafted request without the UI, a tampered `role` claim, or a foreign tenant's id all fail at one of the four gates — none of which depend on the client behaving.

### Anti-example

```tsx
// BAD: authorization as UI, trust as transport.
function AdminPanel() {
  const user = useCurrentUser();               // from a JWT decoded client-side
  if (user.role !== 'admin') return null;      // hides pixels, not the endpoint
  return <button onClick={() => fetch('/api/admin/purge', { method: 'POST' })}>Purge</button>;
}
// /api/admin/purge checks nothing server-side: the attacker deletes the
// admin's bundle from the equation and POSTs directly with any session.
// The 'role' claim was also self-issued: JWTs are signed by the server but
// this one was never verified at the API either.
```

### Edge cases

- **Offline-first/local-first apps** mutate locally and sync later; the sync endpoint re-validates everything (conflict resolution assumes client data is untrusted), and local "permissions" are cache, not authority.
- **Server-rendered per-user pages** (RSC with session reads): the render itself is server-side authorization — but any *client component action* inside still re-checks, because actions are separate requests.
- **Feature flags in client bundles**: shipping a flag value is fine; shipping the capability the flag gates is not. The gated endpoint checks the flag server-side.
- **Webhooks/integrations** (Stripe): verify signatures; "came from a trusted vendor" is also a client claim until the HMAC passes.

### Common mistakes

- "It's a Server Action, so it's safe" — actions are POSTs to public URLs with an origin check; they are *unauthenticated* until your code authenticates them.
- Storing admin state in localStorage and checking it in middleware that runs client-side only.
- Logging `formData` wholesale and leaking secrets/tokens into logs from the trusted side.
- Believing `NEXT_PUBLIC_` variables can hold "dev-only" keys — public prefixes are public in every environment.
- Encryption-as-authorization: encrypting payloads the client can decrypt means the client can produce them; signing server-side is the only binding.

### Related laws and files

- LAW-WEB-14 (type-model) — schema-parse at boundaries doubles as the security gate.
- LAW-WEB-06 (HTML-first) — the no-JS fallback path is also the "no client trust" path.
- `checklists/web-production-controls.md` — security-related production controls in `collestro-secure`.
- `rules/web-rule-catalog.md` R-WEB-34, R-WEB-40 — boundary validation rules.
- `faq/web-faq.md` — server action and auth troubleshooting entries.

## 17. Conflicts and trade-offs

Laws are stated absolutely, so in real projects they collide. A collision is not a bug in the law; it is the moment the team must rank two true statements and write down why. This section lists the recurring collisions, why both sides are right, and the resolution heuristics that have survived contact with production. When you resolve a collision differently than here, record the decision in an ADR and link the laws — the disagreement is the deliverable.

### 17.1 LAW-WEB-03 (hydration cost) vs LAW-WEB-04 (bundle size) vs LAW-WEB-06 (HTML-first): the SSR triangle

**The tension.** Server rendering gives fast first paint (06) but every server-rendered *client* component re-executes on the client (03), and the JavaScript it needs must ship (04). Teams discover you cannot maximize all three: heavy SSR with wide client boundaries is slow to hydrate; avoiding hydration by staying client-only abandons HTML-first; avoiding the bundle by going server-only abandons interactivity.

**Why both sides are right.** HTML-first protects content reachability on broken/slow clients. Hydration cost protects interactivity latency. Bundle size protects first-visit economics. Each law fails visibly when ignored, which is why none can be retired.

**Resolution heuristic.** Resolve per *region*, never per *app*:

- Content regions (articles, marketing, dashboards' read-only views): server components, zero client JS. 06 wins outright.
- Interactive leaves (buttons, inputs, menus): client components at the smallest possible subtree. 03 wins by minimizing area.
- Interactive regions (editors, canvases, chat): client, lazily hydrated below the fold, skeletons above it (10). 04 wins by deferring their bytes.
- The app shell decides nothing; the region inventory decides everything.

**Worked example.** A docs site: content is RSC (no hydration), search box is a client leaf (3 KB), code playground is `next/dynamic` below the fold (loads on intent). The triangle resolves because the decision unit was the region.

### 17.2 LAW-WEB-01/02 (cache correctness) vs LAW-WEB-11 (latency perception): optimistic writes vs invalidation truth

**The tension.** The data layer's contract is: mutations end by making the cache match the server (01, 02). Optimistic UI shows the mutation's result *before* the server confirms (11). A naive optimistic update violates the cache contract; a strict wait-for-server violates the 100 ms echo rule.

**Why both sides are right.** A cache that shows unconfirmed results as truth produces ghosts (deleted rows reappearing, totals disagreeing) — the exact failure 02 exists to prevent. A UI that freezes for 800 ms on a like button trains users to distrust the product — the exact failure 11 exists to prevent.

**Resolution heuristic.** Rank actions by reversibility and blast radius:

- Reversible, low blast radius (like, follow, rename, add-to-cart, reorder local list): optimistic write into the cache, rollback on error, `onSettled` invalidation as reconciliation. 11 leads, 02 still gets its final word.
- Irreversible or server-computed (payment, delete-with-cascade, anything where the response changes meaning): no optimistic UI; staged progress and honest state names. 02 leads, 11 satisfied with staged feedback.
- Ambiguous (permission-dependent actions): optimistic only if failure is *visible and recoverable*; otherwise staged.

The pattern that satisfies both: optimistic write + rollback + `invalidateQueries` in `onSettled` (see `examples/annotated-react-examples.md` topic 7). The cache is never left claiming truth it does not have.

### 17.3 LAW-WEB-12 (state placement) vs LAW-WEB-13 (re-render locality): lifting up widens re-renders

**The tension.** 12 says state goes to the lowest common ancestor of its readers and writers. When a hot, frequently-changing input is used by two siblings, the ancestor is high — and every keystroke re-renders everything under that ancestor, which 13 forbids.

**Why both sides are right.** Duplicate state produces drift (the bug 12 prevents). Wide re-renders produce jank (the bug 13 prevents). Memoizing the "wrong" subtree to paper over misplacement is the failure mode of naive resolutions.

**Resolution heuristic.** Treat the tension as a signal to *change the shape of the data flow*, not to place state badly:

1. Split the state: the hot *draft* stays local to the input; only the *committed* value travels to the shared ancestor (commit on submit, on debounce, or on blur). Both laws satisfied — the ancestor re-renders at commit frequency, not keystroke frequency.
2. If siblings must see live keystrokes, move the shared state into a store read via selectors (13), keeping the draft itself inside the input component (12).
3. Context is the last resort for hot state because subscription width cannot be narrowed below the provider.

**Worked example.** Two panes showing "rows matching search". Draft lives in the input; a 150 ms debounced commit writes `query` to the store; panes subscribe to `results` slices. Keystrokes re-render one component; commits re-render two panes. This is the standard "URL/store for committed, local for draft" pattern in `references/state-and-data-patterns.md` sections 5-6.

### 17.4 LAW-WEB-06/07 (URL-addressable views) vs app-like UX: modals, wizards, and state-rich surfaces

**The tension.** 07 demands every view be a URL. Rich app UX (modal flows, multi-step wizards, split-pane selections) feels fundamentally non-URL. Teams either break 07 (views unreachable by link) or break the UX (full page navigations for every step, modal closed by back button "unexpectedly").

**Why both sides are right.** Links, refresh, and back must work (07). The interaction must feel continuous (11, and product expectations set by native apps).

**Resolution heuristic.** The URL models *positions*, not *pixels*:

- Modals with shareable meaning (edit order 42) get history entries (`/orders/42?edit=address`) using router-integrated dialogs; Esc and back both close.
- Transient overlays with no shareable meaning (dropdown open, tooltip) stay out of the URL.
- Wizards are routes (`/checkout?step=payment`), so refresh resumes; the wizard guards invalid step combinations server-side and client-side (14).
- Selection states with cardinality too high for URLs (cell in a 10k grid) stay in memory with an explicit "copy link" action.

**Worked example.** A settings drawer: `/settings?tab=notifications&edit=email` reproduces the exact drawer on a fresh browser. The drawer animates (app-like), the URL is truth (web-like). Both laws hold.

### 17.5 LAW-WEB-09 (accessibility floor) vs interaction-rich custom widgets

**The tension.** Design asks for a custom combobox, a draggable kanban board, an infinite scroll grid with hover toolbars. Native elements and the floor (09) constrain all of these; teams feel forced to choose between the design and the floor.

**Why both sides are right.** The floor is not negotiable legally or ethically. The designs are not necessarily wrong — rich widgets are legitimate when they implement the *same* keyboard and announcement contracts as their native counterparts.

**Resolution heuristic.** Adopt the contract, not the element:

1. For any composite widget, implement the WAI-ARIA Authoring Practices contract for that pattern (combobox: `role=combobox` + `aria-expanded` + `aria-activedescendant` or roving focus + Esc + selection keys).
2. Prefer headless primitives (Radix) that ship the contract; style freely (08 keeps the cascade editable). See `sources/web-ecosystem-repos.md` on radix-ui/primitives.
3. If the budget cannot implement the contract, downgrade the interaction to native (`<select>` beats a broken custom combobox). A floor-compliant plain widget always outranks a richer inaccessible one.
4. Drag-and-drop surfaces always carry a keyboard alternative (move up/down actions) — the alternative is part of the widget, not a follow-up ticket.

**Worked example.** The combobox example (topic 10 in `examples/annotated-react-examples.md`) implements the full contract in ~120 lines. Teams without that budget use `<datalist>` or a select — still floor-compliant, still shippable.

### 17.6 LAW-WEB-14 (type-model purity) vs library-encoded state (TanStack Query, Router loaders)

**The tension.** 14 says encode lifecycle as unions. TanStack Query already exposes `status: 'pending' | 'error' | 'success'` and `fetchStatus`. Wrapping query results in a parallel `Request<T>` union duplicates the model; adopting the library's model feels like losing the "make invalid states unrepresentable" guarantee (two booleans exist there too: `isPending`/`isError` with `data`).

**Why both sides are right.** Duplicate state models drift (14's core warning). But re-wrapping adds a second source of truth for lifecycle — the exact disease the law treats.

**Resolution heuristic.** One model per domain, defined once:

- Read lifecycles from the data layer's own fields and *rely on its narrowing* (`if (query.isPending) ... else data`), since its discriminants are exhaustive.
- Introduce your own unions only where you *merge* sources (dependent queries, optimistic overlays, local filters over server data): the merged object's states are yours to model, and there 14 applies fully.
- Form and flow state (not server lifecycle) is always yours: model it as unions (topic 2 in the examples file).
- Never keep both a `Request<T>` wrapper *and* the query object in the same store; pick one and delete the other.

**Worked example.** A dependent query (user → orders) composes two query objects; the composed hook returns a union `{ kind: 'no-user' } | { kind: 'loading-orders' } | { kind: 'ready', orders }` — the merge point is typed by the team, the leaves are typed by the library.

### 17.7 LAW-WEB-02 (invalidation) vs LAW-WEB-04 (budget): refetch breadth vs payload economy

**The tension.** Correct invalidation after a mutation may touch many key prefixes (order created → lists, badges, dashboard aggregates). Broad invalidation refetches a lot; strict budgets penalize refetch storms (04) — and "invalidate everything" was rejected earlier as a cache bug incubator.

**Why both sides are right.** Ghost data (02) and refetch storms (04) are both production failures.

**Resolution heuristic.** Match invalidation width to *what the server actually recomputed*:

1. The mutation response usually contains the changed entity: write it (`setQueryData`) for detail keys — zero refetch.
2. Invalidate the *narrowest* prefix that could show the change (`orderKeys.lists()`), not the whole domain (`orderKeys.all`).
3. For aggregates the server recomputes lazily (counts, totals), either fetch them in the mutation response or mark those keys `staleTime: 0` so they refresh on next focus — not immediately.
4. Measure the refetch cost of a mutation in DevTools network panel; a "create order" that fires six requests has a wrong key hierarchy.

**Worked example.** `onSuccess` writes the created order to its detail key, invalidates `lists()`, and leaves the notification badge to refresh on focus. One refetch, correct everywhere, no storm.

### 17.8 LAW-WEB-08 (specificity ceiling) vs theming and third-party overrides

**The tension.** Theming (dark mode, density, white-labeling) wants to override component styles; 08 forbids escalating selectors; some third-party components ship styles that out-compete yours without layer help.

**Why both sides are right.** An escalation spiral ends in a stylesheet nobody can edit (08). Themes that cannot win are broken products.

**Resolution heuristic.** Resolve by *authority structure*, not by selector weight:

1. Theme via CSS custom properties consumed by components (`var(--btn-bg)`); the theme layer changes variables, components never change specificity.
2. Declare layers up front (`reset, vendor, base, components, utilities`) and put third-party styles into `vendor`, themes into a layer above `components`.
3. Only if a vendor hardcodes values that ignore variables, patch in the vendor layer (same specificity, later position) — never in the component layer.

**Worked example.** Dark mode is `:root[data-theme=dark] { --btn-bg: ...; }` in the `themes` layer — one rule, zero selector escalation, every component follows.

### 17.9 LAW-WEB-11 (optimistic echo) vs LAW-WEB-15 (client hostility): fast trust vs hard trust

**The tension.** 11 wants the UI to answer instantly, including for mutations. 15 says the client is hostile and the server decides. Optimistic UI *displays* success before the server confirms — teams worry this softens the boundary, and some respond by making every mutation wait, killing perceived speed.

**Why both sides are right.** Optimism without rollback is a lie to the user (11's failure mode). Waiting for everything is a UX regression the product cannot afford (also 11). Security was never about the display layer — it is about the capability layer.

**Resolution heuristic.** Separate the *display* of intent from the *grant* of capability:

1. Optimistic UI may show intent and predicted result — it never gates a server capability: the mutation request still carries credentials, the server still authorizes (15 unchanged).
2. Rollback on authorization failure is mandatory and visible ("You no longer have permission to do that") — the optimistic path must model *denial*, not only network failure.
3. Never optimistically unlock UI capabilities that would issue further requests based on the predicted grant (e.g. optimistic "you are now admin" revealing admin panels); permission-gated regions load only on confirmed grant.

**Worked example.** "Join workspace" button echoes "Joining... / Joined" optimistically; a 403 rolls back with the denial toast; no protected route is prefetchable because of the optimistic state.

### 17.10 LAW-WEB-03/04 (lean client) vs LAW-WEB-02/11 (rich client caching and feedback): where does the machinery live?

**The tension.** Data layers, stores, form engines, and animation libraries are exactly the "machinery" that inflates bundles (04). Lean-client maximalism pushes teams to hand-roll fetch state machines and validation, which reliably re-creates the bugs those libraries solved (01, 02) — the hand-rolled code ships *more* total code and more defects.

**Why both sides are right.** Every dependency is paid by every visitor (04). Every hand-rolled cache is a bug incubator (02).

**Resolution heuristic.** Pay bytes for invariants, pay nothing for syntax:

1. Libraries that encode *invariants* (cache consistency, retry/backoff, focus revalidation, a11y contracts, form validation) earn their bytes; hand-rolling them loses twice.
2. Libraries that encode *syntax or one-off helpers* (date manipulation you use twice, a 200-line carousel, a full animation suite for three fades) are candidates for replacement by platform APIs.
3. Audit the machinery's *share of the budget*, not its existence: if TanStack Query costs 12 KB and prevents a class of cache bugs, it is cheap; if a component library costs 180 KB for two components, it is not.
4. Server components shift machinery off the client: validation schemas shared with server actions, server-side caching, and HTML-first rendering reduce the client machinery bill structurally.

**Worked example.** An app ships TanStack Query + zod (invariant machinery, ~25 KB combined) and drops a full UI kit in favor of Radix leaves + local styles. The budget holds; the bug classes stay solved.

### 17.11 Reading a collision in review

When a PR contains a collision resolution, review it as a decision, not just as code:

1. Name the laws in tension (the PR description states them, e.g. "resolves 11 vs 02 for the rename action").
2. State the chosen heuristic and the blast radius if wrong.
3. Add the test that would catch the wrong choice (rollback test for optimistic paths; refetch-count assertion for invalidation paths).
4. Link the ADR if the resolution deviates from this section.

## 18. Law index

| ID | Short name | One-line statement | Primary guard |
| --- | --- | --- | --- |
| LAW-WEB-01 | Server state | Server data is a cache, not client state. | Data layer over `useEffect` fetching |
| LAW-WEB-02 | Cache invalidation | Every cache has a defined stale path and an owner. | Key factories + invalidation maps |
| LAW-WEB-03 | Hydration cost | Every server-rendered client component re-executes on the client. | Client boundaries at leaves |
| LAW-WEB-04 | Bundle size | Every KB of JS is paid by every visitor until removed. | CI budgets |
| LAW-WEB-05 | Layout thrashing | No DOM reads interleaved with writes in one block. | Batched read/write phases |
| LAW-WEB-06 | HTML-first | Content and primary actions work before JS runs. | SSR/RSC, real anchors and forms |
| LAW-WEB-07 | Deep links | Every SPA view is a servable URL. | URL-driven state, server fallback |
| LAW-WEB-08 | Specificity | Specificity only escalates; cap it at one class. | Layers + single-class selectors |
| LAW-WEB-09 | Accessibility floor | Keyboard, names, announcements, contrast — unconditionally. | Native elements + axe + keyboard walk |
| LAW-WEB-10 | CLS reservation | Space for async assets is reserved before they load. | Dimensions, aspect-ratio, metric fonts |
| LAW-WEB-11 | Latency perception | Feedback within 100 ms, progress by 1 s, honesty always. | Optimistic UI, staged loading |
| LAW-WEB-12 | State placement | State lives at the lowest common ancestor of its users. | Placement derivation per feature |
| LAW-WEB-13 | Re-render locality | A change re-renders the smallest dependent subtree. | Selectors, stable identity, profiling |
| LAW-WEB-14 | Type-model | Invalid states do not compile. | Discriminated unions, exhaustiveness |
| LAW-WEB-15 | Security boundary | The client is hostile; the server decides. | Server-side authz + schema validation |

## 19. Law-to-rule, gate, and control mapping

Each law is enforced by at least one review-level rule, one gate item, and one production control. Use this mapping when a law is cited in review: jump to the enforceable artifact.

### LAW-WEB-01 (server state)

| Artifact | Reference | What it enforces |
| --- | --- | --- |
| Rule | R-WEB-19..R-WEB-21 | Fetch through the data layer; no `useEffect` fetching |
| Gate | State/data gate, items 1-4 | Classification written, cache used, no duplicate copies |
| Control | PR-039 | Error boundaries for failed fetches in production |

### LAW-WEB-02 (cache invalidation)

| Artifact | Reference | What it enforces |
| --- | --- | --- |
| Rule | R-WEB-22..R-WEB-26 | Key factories, mutation invalidation, staleTime discipline |
| Gate | State/data gate, items 5-8 | Invalidation map per key family; mutation tests |
| Control | PR-031 | CDN cache headers and purge paths for HTTP-layer caches |

### LAW-WEB-03 (hydration cost)

| Artifact | Reference | What it enforces |
| --- | --- | --- |
| Rule | R-WEB-41, R-WEB-45 | Client boundaries at leaves; effects gated off render |
| Gate | Component gate, items 4-6; performance gate, items 1-3 | Boundary justification; TBT measurement |
| Control | PR-033 | Bundle and first-load JS monitoring |

### LAW-WEB-04 (bundle size)

| Artifact | Reference | What it enforces |
| --- | --- | --- |
| Rule | R-WEB-42..R-WEB-44 | Dynamic imports, dependency audits, budget files |
| Gate | Performance gate, items 4-7 | Budget numbers in CI; route-level first-load JS |
| Control | PR-033 | Bundle-size production control and alerting |

### LAW-WEB-05 (layout thrashing)

| Artifact | Reference | What it enforces |
| --- | --- | --- |
| Rule | R-WEB-46..R-WEB-47 | Batched reads/writes; transform-based animation |
| Gate | Performance gate, items 8-9 | Profiler sawtooth check; INP on mid-tier profile |
| Control | PR-032 | Image/animation production checks |

### LAW-WEB-06 (HTML-first)

| Artifact | Reference | What it enforces |
| --- | --- | --- |
| Rule | R-WEB-37, R-WEB-49 | Real anchors and forms; no-JS floor test |
| Gate | Pre-flight gate, items 5-6; SEO gate items 1-2 | Server-rendered content; crawlable links |
| Control | PR-090 | SEO basics control (rendered HTML, metadata) |

### LAW-WEB-07 (deep links)

| Artifact | Reference | What it enforces |
| --- | --- | --- |
| Rule | R-WEB-16..R-WEB-18 | URL serializers, replace-vs-push policy, server fallback |
| Gate | Pre-flight gate item 7; state gate item 6 | Fresh-browser deep-link test |
| Control | PR-040 | Friendly 404/500 pages on the fallback path |

### LAW-WEB-08 (specificity)

| Artifact | Reference | What it enforces |
| --- | --- | --- |
| Rule | R-WEB-09 | Single-class styling, layer declarations, `!important` policy |
| Gate | Component gate, items 7-8 | No descendant-chain overrides; theme via variables |
| Control | PR-089 | Contrast and style consistency checks |

### LAW-WEB-09 (accessibility floor)

| Artifact | Reference | What it enforces |
| --- | --- | --- |
| Rule | R-WEB-49..R-WEB-54 | Names, keyboard order, focus management, live regions |
| Gate | Accessibility gate, all items | Keyboard path, contrast computation, SR spot checks |
| Control | PR-089 | Production accessibility control |

### LAW-WEB-10 (CLS reservation)

| Artifact | Reference | What it enforces |
| --- | --- | --- |
| Rule | R-WEB-48 | Dimensions on media, metric-compatible fonts, fixed slots |
| Gate | Performance gate, item 10 | CLS <= 0.1 lab check with attribution |
| Control | PR-032 | Image optimization control (dimensions, lazy policy) |

### LAW-WEB-11 (latency perception)

| Artifact | Reference | What it enforces |
| --- | --- | --- |
| Rule | R-WEB-25 (optimistic pattern), R-WEB-47 | Echo rules, staged loading, delayed spinners |
| Gate | Component gate item 9; performance gate item 11 | Loading/empty/error designed per view |
| Control | PR-031 | CDN latency SLOs feeding the 1 s navigation budget |

### LAW-WEB-12 (state placement)

| Artifact | Reference | What it enforces |
| --- | --- | --- |
| Rule | R-WEB-11..R-WEB-15 | Placement derivation, local-first, context split |
| Gate | State gate, items 1-3 | Placement justification in PR description |
| Control | PR-039 | Boundary placement for stateful regions |

### LAW-WEB-13 (re-render locality)

| Artifact | Reference | What it enforces |
| --- | --- | --- |
| Rule | R-WEB-46 | Selector subscriptions, stable identity, profiler-first |
| Gate | Performance gate, items 8-9 | Profiler trace on representative interaction |
| Control | PR-033 | Interaction-cost monitoring in production metrics |

### LAW-WEB-14 (type-model)

| Artifact | Reference | What it enforces |
| --- | --- | --- |
| Rule | R-WEB-27..R-WEB-34 | Unions for lifecycles, exhaustiveness, boundary parsing |
| Gate | TypeScript gate, all items | No boolean soup; `assertNever` on unions |
| Control | PR-039 | Errors typed and surfaced, not collapsed to booleans |

### LAW-WEB-15 (security boundary)

| Artifact | Reference | What it enforces |
| --- | --- | --- |
| Rule | R-WEB-34, R-WEB-40 | Schema validation at server boundary; no client-trusted authz |
| Gate | Production readiness gate, items 6-9 | Secrets audit, action authz check, header review |
| Control | collestro-secure Security Gate | Cross-skill enforcement before handover |

## 20. Reading paths

### New frontend engineer joining a Collestro project

Read in this order; each step presupposes the previous one:

1. This file, sections 1 and 18 (how to read laws, the index).
2. `rules/web-frontend-skills.md` SK-29 and SK-32 (architecture and state cards).
3. `references/state-and-data-patterns.md` section 1 (state taxonomy and decision tree).
4. `examples/annotated-react-examples.md` topics 1, 2, 6 (props API, form state, query keys).
5. `checklists/web-gate-checklists.md` gates 1-3 (what will be checked on your first PR).

### Feature lead designing a new page or flow

1. `workflows/web-feature-workflows.md` — the matching WF-WEB workflow.
2. This file, section 17 (collisions you will hit and their resolutions).
3. `references/state-and-data-patterns.md` sections 2, 3, 5 (query keys, mutations, URL state).
4. `faq/web-faq.md` — the group matching your riskiest unknown.

### Reviewer triaging a PR

1. `rules/web-rule-catalog.md` — the rule groups touched by the diff.
2. This file, section 19 (law-to-rule mapping) when a rule needs its "why".
3. `checklists/web-gate-checklists.md` — the gates matching the diff's domains.

### Performance incident responder

1. This file, LAW-WEB-04, LAW-WEB-05, LAW-WEB-10, LAW-WEB-11.
2. `checklists/web-production-controls.md` PR-032, PR-033 (image and bundle controls).
3. `checklists/web-gate-checklists.md` gate 6 (measurement procedures to reproduce locally).
4. `workflows/web-feature-workflows.md` WF-WEB-07 (remediation pass).

### Accessibility remediation lead

1. This file, LAW-WEB-09 and section 17.5.
2. `checklists/web-gate-checklists.md` gate 7 (keyboard path, contrast computation, SR spot checks).
3. `checklists/web-production-controls.md` PR-089 (production control and maturity model).
4. `sources/web-ecosystem-repos.md` (Radix primitives for compliant patterns).

### Migration engineer (CRA/Vite SPA to App Router)

1. `workflows/web-feature-workflows.md` WF-WEB-08 (the migration workflow).
2. This file, LAW-WEB-03, LAW-WEB-06, LAW-WEB-07 (the three laws migration most often breaks).
3. `examples/annotated-react-examples.md` topics 11-12 (boundaries and streaming).
4. `faq/web-faq.md` Next.js group (hydration mismatch and router cache questions).

## 21. Adding a law to this file

Laws are rare and expensive by design. Before adding one, check that the observation is not already covered by an existing law, rule, or control. A new law must have all of:

1. **A statement that is wrong sometimes.** A law that no competent engineer would ever question is a rule, not a law; put it in `rules/web-rule-catalog.md` instead.
2. **A mechanism.** "Why it works" must name the causal chain, not just correlate ("teams that do X ship fewer bugs" is correlation; "the browser flushes layout on read" is mechanism).
3. **At least one documented collision** with an existing law, added to section 17. Laws that never conflict are usually restatements.
4. **An enforcement path.** Name the rule, gate, and control that will carry it (section 19 format).
5. **A negative result.** The anti-example must be a *plausible* pattern someone has actually shipped, not a strawman.

Review process: propose the law in a PR touching only this file plus the mapping entries; two reviewers who did not author the incident that inspired it must sign off. Numbering continues from LAW-WEB-15; the index in section 18 and the anchors in the table of contents must be updated in the same PR.

## 22. Case studies: laws in incident retrospectives

Each case study is a composite of real incident shapes, anonymized and simplified. The purpose is practice: name the violated law, trace the mechanism, and check that the fix addresses the mechanism rather than the symptom.

### 22.1 The header badge that lied for a week

**Symptom.** After creating their first order, users saw the notification badge in the app header keep showing the old count for hours. Some users then created duplicate orders "to make it register". Support volume spiked; the badge was correct again after a full reload.

**Reconstruction.** The badge component subscribed to a Zustand store that had been seeded once at login with `/api/me/counts`. Order mutations lived in a different feature folder and called `api.createOrder` directly, with TanStack Query invalidating `['orders']` — a cache the badge never read. Two sources of truth, one of which nobody's invalidation map covered.

**Laws violated.** LAW-WEB-01 (the counts were server state laundered into a client store) and LAW-WEB-02 (the store had no invalidation path; its seed happened once and its staleness path was "reload").

**Why the fix had to be structural.** Moving the badge to `useQuery({ queryKey: ['me', 'counts'] })` and invalidating `['me', 'counts']` in the order mutation's `onSuccess` fixes the incident. But the mechanism-level fix is the invalidation map: the key factory file gained a comment block listing every mutation that touches `['me', 'counts']`, and a test asserts the badge query refetches after `createOrder`.

**Check for recurrence.** Grep the codebase for stores seeded from API responses; each hit is either moved to the query cache or documented as a deliberate sync replica with its own invalidation.

### 22.2 The dashboard that painted and then went deaf

**Symptom.** Lighthouse looked great (LCP 1.1 s), but users on laptops reported the dashboard "freezing for a second" whenever they opened it, and the first click on any filter did nothing. Mid-tier Android users abandoned the page at twice the desktop rate.

**Reconstruction.** The page was server-rendered, but the page component carried `'use client'` at the top level because two widgets needed state. Roughly 700 components re-executed on the client during hydration; TBT on a throttled profile was 1.9 s. The first click was swallowed by hydration work still queued.

**Laws violated.** LAW-WEB-03 (one boundary swallowed the page) compounding LAW-WEB-04 (the widgets' chart library shipped to every visitor).

**Fix and its verification.** The two widgets became client leaves; the page went back to a server component; the chart bundle moved behind `next/dynamic` with a reserved-size skeleton (LAW-WEB-10). Verification: React DevTools Profiler hydration trace (components hydrated: 700 → 23), TBT 1.9 s → 0.12 s on the same throttled profile, and the filter click answered on first tap. The team added "components hydrated" to the performance gate's evidence list, because LCP alone had hidden the entire incident.

**Check for recurrence.** The pre-flight gate's item on client boundaries, plus a CI assertion on first-load JS delta, would have caught the regression at PR time.

### 22.3 The rename that silently reverted

**Symptom.** Users renamed dashboards, saw the new name everywhere, closed the tab — and the next visit showed the old name. No error was ever displayed. Roughly one in fifty renames was affected.

**Reconstruction.** The rename used an optimistic update: `setQueryData` wrote the new name at 0 ms (good, LAW-WEB-11), but the mutation's error branch only logged. When the API intermittently returned 429 under load, the optimistic name was never rolled back — it lived on until the next full refetch, then vanished. The UI had told the user a story that was sometimes false, permanently.

**Laws violated.** LAW-WEB-11's "rollback must be visible" clause and LAW-WEB-14 (the request lifecycle in that component was modeled as `isSaving: boolean`, so "optimistically applied but rejected" was an unrepresentable-yet-occurring state).

**Fix.** The optimistic update gained its three mandatory parts: snapshot in `onMutate`, `setQueryData(prev)` in `onError` plus a toast naming the failure, and `invalidateQueries` in `onSettled` so the cache reconciles with the server even on success-after-optimism. The component's save state became a union: `{ kind: 'idle' } | { kind: 'optimistic', previous: string } | { kind: 'confirmed' } | { kind: 'failed', reason }`, and the failed state renders the rollback explicitly.

**Check for recurrence.** The testing gate's item: every optimistic mutation has a test that forces the failure path and asserts cache rollback plus user-visible feedback.

### 22.4 The filtered table that refresh forgot

**Symptom.** Agents filtered a support queue to "high priority, unassigned", copied the URL into their shift handover notes, and the handover reader landed on an unfiltered table showing everything. Refresh behaved the same way. Trust in shared URLs collapsed; people started screenshotting tables.

**Reconstruction.** The filter state lived in a component-level `useState` seeded from defaults. The URL showed `/queue` and never changed. The table was otherwise excellent — fast, accessible, well-tested — and the state placement decision had never been reviewed because it happened during initial scaffolding.

**Laws violated.** LAW-WEB-07 (view state not addressable) rooted in LAW-WEB-12 (state placed in the tree when its real consumers were "anyone with the link").

**Fix.** Filters moved to search params with a `parseFilters`/`serializeFilters` pair tested round-trip; typing commits with `router.replace`, page changes with `router.push`; the server route reads the same params so a cold browser gets the filtered list rendered server-side. The handover note became simply a URL. The decision was recorded in the state/data gate evidence: "queue filters are URL state because the consumer set includes out-of-tree readers (links, bookmarks, support)".

**Check for recurrence.** The pre-flight gate's fresh-browser deep-link walk, applied to every new list view.

### 22.5 The stylesheet that stopped accepting edits

**Symptom.** Not an outage: a velocity collapse. Dark mode had been "two sprints" for six weeks. Every change to a card component broke something in the settings modal; reviewers started approving changes with `!important` "to be safe".

**Reconstruction.** Three generations of overrides had escalated specificity: a descendant chain (`.card .card-body .title`), a context-specific chain (`.settings .card .card-body .title`), and an `!important` fix on top. The dark theme needed to override the title color and could only win with a fourth escalation. The ratchet had closed.

**Laws violated.** LAW-WEB-08. The first descendant chain was the original sin; everything after was forced.

**Fix and sequencing.** The team could not delete all overrides at once (the specificity ratchet is order-dependent). The sequence that worked: declare layers; move vendor styles into `vendor`; convert the three card-title rules into one component-layer rule plus `--card-title-weight` variable; delete the context chain; move the theme override into the themes layer consuming the variable. Each step was separately revertable and the visual regression suite ran between steps.

**Check for recurrence.** A lint rule banning descendant-chain overrides for component classes, plus the component gate's item on single-class styling. The `!important` count in the codebase is tracked; growth is a review topic.

### 22.6 What the case studies share

Across all five incidents:

1. The violating code was *reasonable* at the moment it was written; the law was violated by a decision that looked local and proved global.
2. The symptom and the cause were separated by one or two architectural indirections (a store, a boundary, a cascade) — which is why laws, mechanisms, and mappings (sections 17-19) matter more than symptom checklists.
3. Every durable fix included an *enforcement artifact* (test, gate item, lint rule), not only a code change. A fix without enforcement recurs with the next team.
4. Postmortems that name laws produce reusable knowledge: the five titles above are grep-able shorthand in the teams that wrote them ("don't let the badge lie again").

## 23. Glossary

Terms are defined as used in this knowledge base. Where a term has a broader industry meaning, the definition here is the operative one for Collestro files.

**Accessible name.** The string assistive technology announces for a control, computed from label, `aria-label`, `aria-labelledby`, or content. A visible label is preferred; an accessible name is the floor.

**Aspect-ratio box.** A container whose height derives from its width via the CSS `aspect-ratio` property or width/height attributes, reserving layout space before media loads.

**Boundary (client).** The file-level line marked `'use client'` in Next.js App Router: everything on the server side ships no JavaScript; everything on the client side hydrates.

**Boundary (error).** A component (`error.tsx` or an error boundary) that catches render errors in its subtree and renders a fallback instead of blanking the page.

**Cache key family.** The set of query keys sharing a prefix (`['orders']` and everything under it), which invalidation treats as one unit.

**Client component.** A component that renders on the server for its HTML but also ships to the browser, hydrates, and can hold state and effects.

**CLS (Cumulative Layout Shift).** The session-wide sum of unexpected layout shift scores; Core Web Vital with a "good" threshold of 0.1.

**Committed vs draft state.** The draft is the in-progress value inside an input; the committed value is what the rest of the system sees (URL, store, cache). Laws 12 and 13 keep drafts local and commits narrow.

**Contrast ratio.** Luminance ratio between text and background; 4.5:1 for normal text, 3:1 for large text and UI components (WCAG 2.1 AA).

**Deduplication.** The data layer collapsing concurrent identical requests into one network call and one cache entry.

**Discriminated union.** A union of object types sharing a literal tag field (`status`), enabling exhaustive narrowing in `switch`.

**Exhaustiveness check.** A `default` branch assigning to `never`, turning a missing union case into a compile error.

**Fallback font metrics.** `size-adjust`, `ascent-override`, and related declarations making a fallback font occupy the same space as the real font, preventing swap reflow.

**First-load JS.** Next.js's per-route metric: compressed JavaScript downloaded for a cold visit to that route, the number bundle budgets constrain.

**gcTime.** TanStack Query's duration an unused cache entry survives before garbage collection; distinct from `staleTime`.

**Hydration.** Client-side re-execution of server-rendered components that rebuilds the tree and attaches event handlers; the cost LAW-WEB-03 budgets.

**Hydration mismatch.** Server HTML differing from the client's first render, forcing repair work and console warnings; usually caused by nondeterministic render output.

**Idempotent action.** An action whose repeated execution has no additional effect; safer class for optimistic UI.

**INP (Interaction to Next Paint).** Core Web Vital measuring worst-case-ish interaction latency; "good" threshold 200 ms.

**Invalidation map.** The documented list of mutations that make each key family stale; the artifact LAW-WEB-02 requires.

**Island.** A region of client interactivity surrounded by server-rendered static content; the region-level unit of the hydration budget.

**Key factory.** A typed object of functions producing query keys (`orderKeys.detail(id)`), the single place key shapes are defined.

**Layout shift.** Any visible element changing position between frames without user initiation; the atom CLS accumulates.

**Metric-compatible fallback.** A fallback font tuned via overrides so text layout does not change when the web font arrives.

**Optimistic update.** Writing a predicted mutation result into the cache before server confirmation, with mandatory snapshot rollback and reconciliation.

**Owner (of state).** The component or layer with write authority; readers elsewhere subscribe. Placement law (12) derives the owner's location.

**Progressive enhancement.** Layering interactivity onto HTML that already conveys content and actions without it.

**Query key.** The array identifying a cache entry; must include every input that changes the response, including tenant and user scope.

**RSC (React Server Components).** Components executing only on the server, serializing their output into the stream; the zero-hydration form of rendering.

**Reconciliation.** React's diff of the previous and next element trees; its cost is what re-render locality (13) constrains.

**Roving tabindex.** Focus-management pattern for composite widgets where one child has `tabindex=0` and siblings `-1`, arrows move the stop.

**Schema boundary.** The point where untyped external input is parsed (zod or equivalent) before entering typed application code.

**Selective hydration.** Hydrating subtrees on demand (as they become interactive or visible) rather than the whole page at once.

**Server action.** A server-executed function callable from client code via the `'use server'` directive; an endpoint that must authenticate and validate like any other.

**Skeleton.** Reserved-shape placeholder shown while content loads; must match final dimensions to avoid shifting (LAW-WEB-10).

**staleTime.** Duration a cached value is considered fresh, suppressing refetches; per key family, set by data volatility.

**stale-while-revalidate.** Cache policy serving the stored value immediately while refreshing in the background; the data layer's default posture.

**Selector subscription.** Reading a store through a function returning a slice, re-rendering the consumer only when that slice changes identity.

**SSR (Server-Side Rendering).** Rendering HTML per request on the server; the delivery mechanism HTML-first (06) builds on.

**Streaming.** Sending HTML in chunks as Suspense boundaries resolve, improving perceived load without changing the hydration model.

**TBT (Total Blocking Time).** Lab metric for main-thread blocking between FCP and TTI; the number hydration cost shows up in.

**Tenant scoping.** Including the tenant (and user) identity in cache keys and query scope so cross-tenant leakage is structurally impossible.

**Tree-shaking.** Build-time elimination of unused exports; defeated by barrel imports and side-effectful modules.

**URL-as-state.** Storing view configuration in the URL so the view is reproducible from the address alone.

**Waterfall (request).** A sequence of network requests each waiting on the previous; the fetch pattern the data layer and RSC streaming exist to flatten.


## 24. Laws by project phase

The same fifteen laws look different depending on when you meet them. This section compresses the file into four phase views for daily use.

### Design phase (before code)

- Classify every piece of state into component / URL / cache / store (12, 01). Write the classification in the task description.
- Give every screen a URL and decide what view state it carries (07).
- Choose the rendering unit per region: server component, client leaf, lazy island (03, 06).
- Sketch loading, empty, error, and optimistic states for each view (11, 14). If a state is undesigned, it does not exist.
- Reserve layout intentions: where do images, fonts, ads, and late widgets get their space (10)?
- Name the cache keys and their invalidation map before writing the fetch call (02).

### Build phase (writing code)

- Reach for native elements first; leave the floor intact by default (09).
- Keep client boundaries at leaves; no `'use client'` above the first stateful component (03).
- Read server data only through the data layer; commit optimistic writes with rollback and reconciliation (01, 02, 11).
- Batch DOM reads and writes; animate with transform and opacity (05).
- Style with single classes and layers; theme via variables (08).
- Model request lifecycles as unions; parse inputs at boundaries (14, 15).

### Review phase (reading code)

- Ask "where does this state live and why" — the answer should be a placement derivation, not a habit (12).
- Ask "what makes this cache entry stale and who acts on it" — the answer should be an invalidation map entry (02).
- Check identity stability where memoized children receive props (13).
- Check every `useEffect` for fetch logic, layout reads, and nondeterministic render (01, 05, 03).
- Check every custom widget against the keyboard and announcement contract (09).
- Check bundle deltas against budgets and require justification above threshold (04).

### Ship phase (release)

- Run the fresh-browser deep-link walk and the no-JS floor walk (07, 06).
- Measure with field data: CLS, INP, LCP from real users; lab numbers only reproduce (10, 11).
- Verify hydration behavior on a throttled mid-tier profile, not only on the fastest dev machine (03).
- Confirm secrets audit: nothing client-reachable that the server should own (15).
- Record which laws the release tested and which it assumed; assumptions become next quarter's incidents.

## 25. Objections and short answers

Objections heard in review, with the answers that ended the discussion. Each answer cites the law doing the work.

**"It's just one component; useEffect fetching is fine here."**
The pattern propagates by copy-paste, and each copy is a private cache with its own staleness bug (01). The data layer costs one hook call; consistency is cheaper than the exception.

**"We invalidate everything on mutation to be safe."**
Safety that nukes the cache turns every navigation into a waterfall and every mutation into a reload (02, 11). The invalidation map exists precisely so you do not have to guess.

**"Hydration is fast on modern hardware."**
Your visitors include mid-tier Android on 4G; the median device is not your laptop (03, 04). Budgets are set for the cohort you do not test on.

**"The bundle grows slowly; we'll optimize at launch."**
Bundle reduction is unfactoring and costs an order of magnitude more than prevention (04). The CI budget is the prevention.

**"We just need to add more memo."**
Memo cannot see through unstable identities, and wide re-renders are a structural symptom (13). Profile, then fix identity or subscription width.

**"Lifting state up is the React-recommended way."**
It is — to the lowest common ancestor of its *users*, which your case may not include the page root (12). Lift to the derivation, not to the top by default.

**"The design requires a custom combobox; accessibility can come later."**
Later is a legal exposure and a rewrite (09). The contract is ~120 lines with headless primitives; if the budget cannot afford it, a native select ships instead.

**"Images shift a bit; users don't notice."**
They do, and the metric ranks on it; more importantly mis-taps cause real harm (10). Dimensions are two attributes.

**"Optimistic UI is risky; we'll show a spinner instead."**
For reversible actions the spinner is the risk — it trains waiting (11). The mandated optimistic pattern includes rollback and reconciliation; for irreversible actions you are right, and staged progress is the answer.

**"Types get in the way; we'll tighten them after the prototype."**
The prototype becomes the production code, and the boolean soup is already load-bearing (14). Unions cost minutes at the definition and save hours in every consumer.

**"It's a server action, security is inherited."**
Actions are unauthenticated POSTs until your code authenticates and authorizes them (15). The directive is transport, not trust.

**"The URL will get ugly with all those params."**
Ugly and correct beats short and broken (07). Serializer functions keep the mapping clean; the alternative — unreachable views — has cost real support hours in every team that tried it.

## 26. Maintenance and versioning

### Ownership

The laws file is owned by the frontend chapter lead; edits require one reviewer from outside the authoring team. Incident-driven amendments cite the postmortem or review thread that motivated them. Laws are never deleted; a law that no longer applies is marked **Superseded by LAW-WEB-XX** with a dated note, and its section 17 and 19 entries are updated in the same change.

### Change triggers

- **Framework shifts.** When React, Next.js, or a data layer changes the mechanism a law describes (for example, the React Compiler changing memoization economics, or a router changing caching defaults), the affected law's "Origin" and "Why it works" sections are re-verified within one quarter; the statement usually survives because it targets the mechanism, not the API.
- **Incidents.** Every frontend incident retrospective ends with the question "which law was violated, and does this file say so clearly enough that the next team would have caught it?" Amendments from incidents add the case study or sharpen the anti-example.
- **Measurements.** New threshold data (Core Web Vitals revisions, WCAG updates, bundle norms) update the numbers inside "How to apply" without changing statements.

### Review cadence

Quarterly, 30 minutes: walk the law index (section 18), confirm each law still has a live enforcement path in section 19, and confirm no rule in `rules/web-rule-catalog.md` contradicts a law. Contradictions resolve in favor of the law, and the rule is amended or marked with the collision from section 17.

### Versioning

- The file carries no internal version number; git history is the record.
- Breaking conceptual changes (a law superseded, a conflict resolution reversed) are announced in the chapter meeting and reflected in the PR description template links.
- New laws continue numbering from LAW-WEB-15. Section anchors in the table of contents are regenerated on every structural change; a CI link checker validates anchors.

### Cross-file consistency rules

1. No paragraph in this file is duplicated in a sibling file; siblings link here with the law number instead of restating it.
2. `rules/web-rule-catalog.md` may cite laws; this file never cites rules except in section 19's mapping tables, which are the single join point.
3. `checklists/web-gate-checklists.md` items reference law numbers in their evidence column when the item exists to enforce a law.
4. `faq/web-faq.md` answers may explain mechanisms by referencing the law rather than restating it; FAQ entries stay under 14 lines by that economy.
5. The glossary (section 23) is the canonical definition source; sibling files use these terms with these meanings.

### A closing note on tone

Laws are stated without hedging because hedges are where violations hide. The practical consequence is that every law here is wrong in some documented corner (each "Edge cases" section names the corner), and the engineering discipline is to *notice* when you are in the corner and say so in the design, rather than to treat the corner as permission to ignore the law everywhere else.


### 26.1 Provenance of the fifteen laws

For the record, the sources each law was distilled from. Nothing here is quoted verbatim; each statement was re-derived from the mechanism and validated against Collestro project history.

| Law | Distilled from | Validated by |
| --- | --- | --- |
| LAW-WEB-01 | SWR/TanStack Query server-state framing; Redux-era postmortems | Cache-migration migrations in two dashboards |
| LAW-WEB-02 | HTTP caching practice; Next.js App Router caching defaults; key-factory conventions | Order-badge and table-refresh incidents |
| LAW-WEB-03 | React 18 selective hydration work; web.dev hydration analysis | Dashboard TBT profiling on throttled profiles |
| LAW-WEB-04 | "The Cost of JavaScript"; HTTP Archive JS transfer trends; budget-in-CI practice | Bundle regression incidents in review |
| LAW-WEB-05 | Forced synchronous layout write-ups; DevTools jank casework | Scroll-handler profiling sessions |
| LAW-WEB-06 | Progressive enhancement literature; SSR/RSC ecosystem positioning | No-JS floor walks on four products |
| LAW-WEB-07 | History-API routing era; Remix URL-as-state doctrine | Handover-link and refresh incidents |
| LAW-WEB-08 | BEM/ITCSS/layer literature; legacy stylesheet archaeology | Dark-mode velocity collapse retrofit |
| LAW-WEB-09 | WCAG 2.1 AA; WAI-ARIA APG; WebAIM Million patterns; EAA timeline | Keyboard walks and axe gate adoption |
| LAW-WEB-10 | Core Web Vitals definition work; metric font fallback practice | CLS attribution sessions on media-heavy pages |
| LAW-WEB-11 | Miller 1968; Nielsen 1993; RAIL; optimistic UI practice | Rename-revert incident; form abandonment data |
| LAW-WEB-12 | Thinking in React; lift-state-up doctrine; store migration history | Store slimming refactors |
| LAW-WEB-13 | React reconciliation guidance; selector-subscription APIs | Profiler flame-graph casework |
| LAW-WEB-14 | Minsky's illegal-states doctrine; Elm RemoteData; TS union idiom | Boolean-soup component audits |
| LAW-WEB-15 | OWASP guidance; server-action authn/authz casework | Secrets audits and action authorization reviews |

### 26.2 Review-comment phrasings

The index (section 18) states the laws; this table states how a review comment
invokes them. The phrasing matters: a comment that names the mechanism gets a
better fix than a comment that names a preference.

| Law | Review-comment opener | The question it forces |
| --- | --- | --- |
| LAW-WEB-01 | "This duplicates server data in component state — which copy is authoritative when a mutation lands?" | Name the single owner |
| LAW-WEB-02 | "Who invalidates this cache entry, and through which key path?" | Name the stale path and its owner |
| LAW-WEB-03 | "Every visitor re-executes this on the client — what does the hydration buy?" | Justify the boundary |
| LAW-WEB-04 | "These 40 KB ride in every visitor's first load — what is the budget line?" | Name the payer and the budget |
| LAW-WEB-05 | "This reads layout between writes — what is the measured cost?" | Demand the profile |
| LAW-WEB-06 | "With JS disabled, what can this route do?" | Walk the floor |
| LAW-WEB-07 | "Paste this URL into a fresh browser — what renders?" | Demand the deep link |
| LAW-WEB-08 | "This selector needs three ancestors to win — how does dark mode override it?" | Show the escalation path |
| LAW-WEB-09 | "Which APG pattern is this, and does the keyboard map match it?" | Name the contract |
| LAW-WEB-10 | "Where is this asset's box before it loads?" | Point at the reservation |
| LAW-WEB-11 | "What does the user see in the first 100 ms — and is it true?" | Audit the feedback |
| LAW-WEB-12 | "Who else needs this state, and what is the lowest common ancestor?" | Derive the placement |
| LAW-WEB-13 | "When this changes, what re-renders — and did you see it in the profiler?" | Scope the render |
| LAW-WEB-14 | "Which states does this boolean soup allow that the domain forbids?" | Enumerate the illegal states |
| LAW-WEB-15 | "What does this endpoint return to an anonymous caller with a stolen-looking payload?" | Attack the boundary |

### 26.3 Amendment record template

Incident-driven and framework-driven amendments append here, one block each,
before the provenance table. The block is short on purpose; the incident or
framework link carries the detail.

```text
Amendment YYYY-MM-DD - LAW-WEB-XX (short name)
Trigger: <incident retro link | framework release note | measurement report>
What changed: <statement sharpened | origin re-verified | anti-example added>
Collisions re-checked: section 17 entries touched, or "none"
Enforcement path: rule/gate/control IDs re-confirmed, or updated
Expiry/revisit: <date or condition that re-opens this>
```

## 27. Law-to-workflow map

The workflows file sequences the laws into feature work. This map shows which
workflow exercises which law most heavily — use it to pick a teaching example
when a team needs to see a law in motion, and to spot laws with no live
practice path (a law nothing exercises is a candidate for re-verification).

| Law | Exercised hardest by | The moment it bites |
| --- | --- | --- |
| LAW-WEB-01 | WF-WEB-05, WF-WEB-08 | Identity data appears in a client store "for convenience" |
| LAW-WEB-02 | WF-WEB-09, WF-WEB-04 | A mutation lands and the table does not move |
| LAW-WEB-03 | WF-WEB-01, WF-WEB-02 | The widget dragged the whole page into its bundle |
| LAW-WEB-04 | WF-WEB-07, WF-WEB-08 | The migration's entry chunk hides the old SPA's weight |
| LAW-WEB-05 | WF-WEB-02 | The drag interaction reads scroll position per frame |
| LAW-WEB-06 | WF-WEB-01, WF-WEB-03 | The route is a client shell over empty HTML |
| LAW-WEB-07 | WF-WEB-04, WF-WEB-05 | The filtered view cannot be pasted into a chat |
| LAW-WEB-08 | WF-WEB-06 | The dark-mode override needs !important to win |
| LAW-WEB-09 | WF-WEB-02, WF-WEB-03 | The keyboard walk dies at the custom dropdown |
| LAW-WEB-10 | WF-WEB-07, WF-WEB-01 | The hero image arrives after the layout settled |
| LAW-WEB-11 | WF-WEB-03, WF-WEB-02 | The submit click answers nothing for 900 ms |
| LAW-WEB-12 | WF-WEB-02, WF-WEB-08 | Lifted state turned five components into one subscriber |
| LAW-WEB-13 | WF-WEB-02 | A keystroke re-renders the sibling list |
| LAW-WEB-14 | WF-WEB-03, WF-WEB-09 | Loading, error, and empty are three booleans |
| LAW-WEB-15 | WF-WEB-09, WF-WEB-05 | The client "helpfully" pre-filtered unauthorized rows |

Reading the map: every law has at least one live practice path, and every
workflow leans on at least two laws. When a workflow step and a law appear to
disagree during a run, the resolution procedure is section 17's, and the
deviation is recorded per the workflows file's appendix C.

*End of web-architecture-laws.md.*
