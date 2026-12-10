# Motion, Icons and Tooling Repos: Reference Sources for the Collestro Design Skill

This file is a working dossier, not a rulebook. It records what seven public motion, icon and tooling repositories actually contain, and how the discipline they encode maps onto the Collestro design laws (motion answers action or directs attention, transform and opacity only, reduced motion, icon consistency, diagramming as communication). Everything repo-derived is marked as such and attributed to the fetched README or contributing guide; everything else is standard public engineering knowledge that Collestro can use without citing anyone.

Fetched 2026-12-07 for task 2-f of the Collestro-Skills knowledge base build. Method: each repository URL was fetched directly, with a fallback to the raw README file (main branch first, then master) when the HTML page was not the practical way to read the content. Two of the nine assigned repositories did not resolve under any of the given URLs and are recorded as unavailable, with a status line only and no content sections. The GitHub REST API refused unauthenticated requests during the fetch window, so no star counts, download figures or issue statistics appear anywhere in this file, on purpose: those numbers would be unverifiable and would rot.

## Table of contents

- [1. How to read this file](#1-how-to-read-this-file)
- [2. motiondivision/motion](#2-motiondivisionmotion)
- [3. greensock/GSAP](#3-greensockgsap)
- [4. airbnb/lottie-web](#4-airbnblottie-web)
- [5. lucide-icons/lucide](#5-lucide-iconslucide)
- [6. mermaid-js/mermaid](#6-mermaid-jsmermaid)
- [7. formkit/auto-animate](#7-formkitauto-animate)
- [8. storybookjs/storybook](#8-storybookjsstorybook)
- [9. openpencil/openpencil](#9-openpencilopenpencil)
- [10. VoltAgent/awesome-design](#10-voltagentawesome-design)
- [11. Status table](#11-status-table)
- [12. What was not verified](#12-what-was-not-verified)
- [13. Cross-repo synthesis: what these repos collectively teach](#13-cross-repo-synthesis-what-these-repos-collectively-teach)
- [14. Reading paths by Collestro task type](#14-reading-paths-by-collestro-task-type)
- [15. Quick reference: values and defaults worth reusing](#15-quick-reference-values-and-defaults-worth-reusing)
- [16. Glossary: terms these repos use, as they use them](#16-glossary-terms-these-repos-use-as-they-use-them)
- [17. Revision record and self-verification](#17-revision-record-and-self-verification)
- [18. Worked example: one brief through the motion, icon and tooling layer](#18-worked-example-one-brief-through-the-motion-icon-and-tooling-layer)
- [19. Further reading and how to refresh this file](#19-further-reading-and-how-to-refresh-this-file)
- [20. Anti-pattern gallery: failures these sources help prevent](#20-anti-pattern-gallery-failures-these-sources-help-prevent)
- [21. Decision guides](#21-decision-guides)
- [22. Mapping to the Collestro design laws](#22-mapping-to-the-collestro-design-laws)
- [23. Memory anchors: each repo in one paragraph](#23-memory-anchors-each-repo-in-one-paragraph)
- [24. Final status and completion notes](#24-final-status-and-completion-notes)
- [25. Appendix: fetched-source inventory](#25-appendix-fetched-source-inventory)
- [26. Quality bar checklist for a motion, icon or tooling deliverable](#26-quality-bar-checklist-for-a-motion-icon-or-tooling-deliverable)
- [27. Collestro prompt snippets derived from these sources](#27-collestro-prompt-snippets-derived-from-these-sources)
- [28. Colophon](#28-colophon)

## 1. How to read this file

### 1.1 Why this file exists

Collestro's design skill treats motion, icons and diagrams as first-class design material, not decoration. That position did not come from nowhere. A set of mature public repositories - two animation engines, one shipped-animation format, one icon system, one diagram language, one zero-config motion helper, and one component workshop - each encode a slice of the same discipline from a different angle: the engine encodes performance discipline, the icon library encodes consistency discipline, the diagram tool encodes communication discipline, and the workshop encodes state-completeness discipline. This file records what each repository actually says, so a Collestro deliverable can borrow their ideas with attribution instead of paraphrasing them into vagueness, and so any claim in this file can be checked against the original source.

### 1.2 Status legend

| Status | Meaning |
|---|---|
| FETCHED | The README (and, where noted, a contributing guide or docs file) was successfully downloaded and read. Sections N.1 and N.2 for that repo are derived from that fetched content. |
| UNAVAILABLE | The repository could not be fetched under the given URL or the raw README fallbacks (main, then master). It gets no content subsections, only a short status note and a line in the status table. |

Seven of the nine repos in this file are FETCHED. Two are UNAVAILABLE: openpencil/openpencil and VoltAgent/awesome-design.

### 1.3 What is repo-derived and what is not

The file separates three kinds of content:

- **Repo-derived facts** (sections N.1 and N.2): statements about what a repository contains, claims it makes about itself, structures it defines, and policies it publishes. These come from the fetched README or contributing guide and are attributed inline ("the README states", "the contributing guide requires"). If a fact cannot be traced to fetched content, it does not appear in these sections.
- **Standard practice** (sections N.3 through N.6): patterns, laws, application steps and verification advice drawn from general public knowledge of how these tools and techniques work. Collestro treats this as common engineering craft. It is never phrased as "the repo says" unless the fetched content actually says it.
- **Judgment calls** (mostly in N.5 and N.6): recommendations about when Collestro should reach for each source in a design task. These are the opinion of this file, written for the Collestro context, and should be read as advice rather than fact.

Where a repo makes numeric or performance claims about itself ("120fps", "450+ examples", "1600+ icons", "20+ diagram types", "over 12 million sites"), those numbers are reported as the repo's own claims, not as independently verified facts. Section 12 lists exactly what was and was not verified.

### 1.4 Reading conventions

- Each fetched repo gets one numbered section with six fixed subsections: what it is, what it enforces, patterns worth copying, laws it embodies, how to apply it in a Collestro task, and verification plus common mistakes. The two unavailable repos get a short status-only section instead.
- Code examples in section N.3 are annotated pairs: a good variant, a bad variant, and a one-line why. For the motion libraries "code" means library calls; for the icon and diagram repos it means markup and syntax; for the workshop repo it means story definitions.
- Line references are kept generic ("the README's feature list") rather than line-numbered, because the upstream repos change continuously; a line number would rot faster than the fact it anchors.
- The word "law" in section N.4 means a Collestro design law that the repo's practice supports, not a rule the repo itself states. The mapping is the work of this file.

### 1.5 How this file relates to the other source files

The sources folder of the Collestro design skill contains sibling research files with deliberately disjoint scopes:

- `design-skill-repos.md` covers repositories that ship agent-facing design skills: prompt files, checklists and gate-enforced workflows. This file covers repositories that ship the actual tools and assets a design implementation is built with.
- `component-library-repos.md` covers component and headless-UI repositories: the state and token discipline of ready-made UI. This file covers the layer that library cannot cover for you: how things move, which icons are allowed, and how structure is communicated.

Read the three together when a task is a full build; read this one alone when the task is specifically motion design, an icon audit, or technical diagrams.

### 1.6 Method and date

All fetches happened on 2026-12-07. Each of the nine assigned repositories was fetched at its github.com URL; when that page was not usable for content extraction, the raw README was pulled from raw.githubusercontent.com (main branch first, then master). Additional files fetched: the lucide contributing guide (for its icon pipeline rules), the Storybook contributing guide (for its AI contribution policy), and the tail of the mermaid README (for its security section). Nothing else was pulled, no repository tarballs were downloaded, and no code was executed from these repos. The GitHub REST API answered every metadata request with a rate-limit rejection instead of repository data, which is why the two unavailable repos could not be cross-checked through a second channel.

## 2. motiondivision/motion

### 2.1 What it is

Motion is described by its README as "an open source animation library for JavaScript, React and Vue". It is the library previously known as Framer Motion, and the README makes the rename explicit and actionable: "Framer Motion is now Motion. Import from `motion/react` instead of `framer-motion`."

The README's own summary of the project, from its "Why Motion?" list:

- **Simple API**: first-class React, JavaScript, and Vue packages. The React entry point is `motion/react`, the vanilla entry point is `motion`, and the Vue entry point is the separate package `motion-v`.
- **Hybrid engine**: "Power of JavaScript combined with native browser APIs for 120fps, GPU-accelerated animations." This is the repo's own performance claim.
- **Production-ready**: TypeScript, an extensive test suite, tree-shakable, tiny footprint (again the repo's own claims).
- **Batteries included**: gestures, springs, layout transitions, scroll-linked effects, timelines.

The README demonstrates the API in three one-liners, one per platform. React: `<motion.div animate={{ x: 100 }} />` imported from `motion/react`. Vanilla JavaScript: `import { animate } from "motion"` then `animate("#box", { x: 100 })`. Vue: a `<motion.div :animate={{ x: 100 }} />` component from `motion-v`.

Beyond the core library, the README documents an ecosystem built around agent-facing documentation:

- "Give your coding agent current Motion docs": the `npx motion-ai` command installs a free, MIT-licensed `/motion` skill and sets up Motion's MCP servers for Claude Code, Cursor, Amp, OpenCode, Gemini CLI and Copilot, with source published in a separate repository, motiondivision/ai-kit.
- An MCP server at `https://mcp.motion.dev` that "searches the Motion docs and example metadata. It is free and needs no account."
- An `llms.txt` file that "indexes every docs page", with Motion+ pages "labelled as paid, with their install and import" - meaning even the paid tier is honestly marked inside the machine-readable index.
- Motion Studio, "a visual animation editor for your website" with keyframes, easing curves and springs on a live timeline, plus an agent ("Ultramotion") that can apply edits to code.
- Motion+, a paid tier that adds the 450+ example library, 110+ tutorials, premium APIs (the README names Cursor and Ticker), a transition editor, MotionScore performance audits, and CSS spring generation.
- The README carries a "MotionScore grade" badge for the motion.dev site itself, so the project publicly grades its own page performance.

The README states Motion is MIT licensed, links a contributing guide, and names its partner and sponsor relationships: it "powers the animations for all websites built with Framer", drives the animations on the Cursor homepage, and collaborates with Figma "to ensure code export stability".

### 2.2 What it enforces

The repository does not publish a rulebook, but its structure and policy enforce a recognizable contract:

- **One import surface per platform.** React code imports from `motion/react`, vanilla from `motion`, Vue from `motion-v`. The README goes out of its way to kill the old `framer-motion` import path, which is a migration discipline: the name of the package is part of the API, and stale names are treated as bugs, not aliases.
- **Declarative motion as the default.** The first example on every platform is a component whose `animate` prop describes the destination state. The library positions destination-state description, not step-by-step instruction, as the normal way to write motion.
- **The performance commitment is stated in the product, not in a comment.** "Hybrid engine", "120fps, GPU-accelerated", "tree-shakable, tiny footprint" are the README's own claims, and the MotionScore badge holds the project's own site to a public grade. This encodes the standard that an animation library must be judged on the same performance terms as any other production dependency.
- **Documentation must be machine-readable.** The `npx motion-ai` skill, the MCP server, and the `llms.txt` index are all stated README features. The repo treats "an agent can read our docs" as a product requirement equal to "a human can read our docs".
- **Honest labeling of paid content.** The llms.txt index marks Motion+ pages as paid and includes their install and import anyway. The free tier stays usable; the paid tier is discoverable but clearly bounded.
- **Ecosystem honesty.** The README credits partners and sponsors by name and states what Motion does for them, rather than implying organic adoption.

The install and distribution facts, condensed from the README into one view:

| Fact | README value |
|---|---|
| React package and entry | one package, `motion`, imported from `motion/react` |
| Vanilla entry | the same `motion` package, imported from `motion` |
| Vue package and entry | a separate package, `motion-v` |
| License | MIT |
| Rename rule | "Framer Motion is now Motion. Import from `motion/react` instead of `framer-motion`." |
| Example library | 450+ official examples and 110+ tutorials, on the Motion+ side of the free/paid split |
| Agent surfaces | `npx motion-ai` skill installer, the `https://mcp.motion.dev` MCP server, and the `llms.txt` docs index |
| Self-grade | a MotionScore badge for the project's own site, shown in the README's badge row |

The badge row itself is a convention worth copying: version, usage, license and a performance grade are visible before the first paragraph, so the reader can judge the dependency before reading the argument. A Collestro deliverable's dependency section serves the same reader the same way - state version, entry points, license and verification status before explaining design decisions.

The partner statements also matter for honest citation: the README says Motion powers every site built with Framer, drives the Cursor homepage animations, and works with Figma on code-export stability. Citing Motion's ubiquity in a deliverable means citing those stated partnerships, not an observed market share.

What the README does not do is equally informative: it publishes no design values - no duration table, no easing doctrine, no "one animation per page" rule. The library enforces mechanics, performance and interruptibility; taste stays with the deliverable, which is exactly where Collestro puts it.

### 2.3 Patterns worth copying

The following patterns are standard public knowledge about how Motion-style declarative animation is used well and badly; they are not quoted rules from the README.

Good - animate only composited properties, let the library pick the mechanism:

```jsx
<motion.button
  whileHover={{ scale: 1.04 }}
  whileTap={{ scale: 0.96 }}
  transition={{ type: "spring", stiffness: 400, damping: 30 }}
>
  Save
</motion.button>
```

Bad - animate layout-driving properties on every interaction:

```jsx
<motion.button whileHover={{ width: 220, marginLeft: 12 }}>Save</motion.button>
```

Why: scale and opacity are handled on the compositor; width and margins force layout on every frame and make hover feel laggy.

Good - gate expressive motion behind the reduced-motion preference:

```jsx
const reduced = useReducedMotion();
<motion.div
  initial={reduced ? false : { opacity: 0, y: 8 }}
  animate={{ opacity: 1, y: 0 }}
  transition={reduced ? { duration: 0 } : { duration: 0.25 }}
/>
```

Bad - one animated path for everyone, ignoring the media query:

```jsx
<motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} />
```

Why: the same entrance that reads as polish to one user reads as motion sickness to another; the reduced variant still appears, it just skips the travel.

Good - one parent orchestrates children so the sequence stays editable:

```jsx
const controls = useAnimationControls();
await controls.start({ opacity: 1, transition: { staggerChildren: 0.05 } });
```

Bad - a separate hard-coded setTimeout per element:

```jsx
items.forEach((el, i) => setTimeout(() => el.classList.add("in"), 120 * i));
```

Why: declarative sequencing stays interruptible and testable; timer chains drift and cannot be canceled cleanly.

Good - let the layout system move what layout moved:

```jsx
<motion.div layout transition={{ layout: { type: "spring", stiffness: 300 } }} />
```

Bad - hand-animating a layout property to fake the same change:

```jsx
<motion.div animate={{ marginLeft: expanded ? 240 : 0 }} />
```

Why: layout-driven animation measures real geometry changes and expresses them as transforms; margin animation reflows every sibling on every frame.

### 2.4 Laws and principles it embodies

- **Motion answers action or directs attention.** The README's example vocabulary - `whileHover`, `whileTap`, `animate` on state change - is exactly the grammar of motion-as-response. Nothing in its headline features is motion for its own sake.
- **Transform and opacity only.** The README's "GPU-accelerated" hybrid-engine claim only holds for compositor-friendly properties, so the library's own performance story assumes the Collestro law that animation happens on transform and opacity.
- **Springs are the honest default for interaction.** "Springs" appears in the README's batteries-included list and in Motion Studio's spring editor; springs make motion interruptible by physics rather than by timeline tricks.
- **Reduced motion is a first-class mode, not a patch.** The ecosystem's docs and examples treat the reduced path as a normal variant to author, which is what Collestro's reduced-motion law requires.
- **Motion must be interruptible.** A declarative animate-prop library re-targets mid-flight by design; the target state is always the truth, never the current frame.
- **Documentation is interface.** llms.txt plus MCP plus a skills installer encode the principle that if an agent cannot read the docs, the docs are broken.

### 2.5 How to apply it in a Collestro design task

Reach for this section of the file when the brief includes micro-interactions: hover and press feedback, mount and unmount transitions, list reordering, layout shifts when data changes, or scroll-linked emphasis. The mapping is direct: describe the destination state, pick spring transitions for anything the user triggered, keep entrance and exit short, and author the reduced-motion variant alongside the default, never after it.

Concretely, in a Collestro build:

- Choose the platform entry point deliberately and say so in the deliverable: `motion/react` for a React app, `motion` for vanilla, `motion-v` for Vue. Mixed entry points in one codebase are a defect.
- Budget motion the way tokens are budgeted: one spring for interactions, one duration for entrances, one for exits, reused everywhere. The README's spring editor exists because teams tune springs once, not per component.
- When the task says "make it feel alive", reach for gesture-responding motion and layout transitions, not for ambient loops. Collestro's anti-default instinct is satisfied by precision of response, not by constant movement.
- If the deliverable quotes Motion's capabilities, keep the paid boundary honest: the core library is MIT; the 450-example library, MotionScore audits and premium APIs are Motion+. Reporting a paid feature as free is the exact failure Collestro's honest-reporting law exists to prevent.

When not to apply it: do not reach for a full animation library when the need is one accordion or one list reorder - that is section 7 territory. Do not use it as a page-level choreography engine for scroll storytelling with complex sequencing - that is section 3 territory. And do not use it to play designer-authored assets - that is section 4 territory.

### 2.6 Verification and common mistakes

- Verify the import path first. A deliverable that still imports `framer-motion` has silently pinned itself to the renamed package; the README is explicit that the new path is `motion/react`.
- Verify interruption. Trigger the hover, then move the pointer away before the transition finishes; the motion should retarget smoothly. Stutter on interruption is the classic symptom of timer-based fake motion.
- Verify the reduced-motion variant actually exists as code, not as a promise. Grep the deliverable for the reduced-motion hook or media query; if only the default variant exists, the law is unmet.
- Verify property choice. Any animated `width`, `height`, `top`, `left`, `margin` or `padding` in a hover or press path is a defect: replace with transform-based equivalents (scale, translate) or accept a non-animated change.
- Verify exit animations. Mount transitions without unmount counterparts produce elements that pop out of existence; Collestro treats the missing exit as an incomplete state.
- Common mistake: staggering with timers inside components (see the bad example above) instead of a single orchestration point. The failure shows up as desynced motion after fast clicks.
- Common mistake: citing Motion's performance claims as facts in a deliverable. The correct form is "the library's stated goal is 120fps GPU-accelerated animation", which is verifiable against the README, not "it runs at 120fps".
- Verify list scale: layout animations and shared-element transitions on long lists need a measured profile, not an assumption; the compositor claim does not cover measurement cost.
- Verify bundling: the tree-shakability claim holds for per-component imports; a barrel import of every feature erases it.
- Verify the Vue path separately: `motion-v` is its own package with its own release cycle, so a mixed React/Vue codebase states a version policy per package, not once for all.
- Verify paid-versus-free when citing examples: the 450-example library is Motion+ material, and a deliverable that references those examples should say so.

## 3. greensock/GSAP

### 3.1 What it is

GSAP is described by its README as "a 100% free framework-agnostic JavaScript animation library". Its self-description is broader than a DOM tweener: "Animate CSS, SVG, canvas, React, Vue, WebGL, colors, strings, motion paths, generic objects... anything JavaScript can touch!" and, more precisely, "At its core, GSAP is a high-speed property manipulator, updating values over time with extreme accuracy."

Structural facts the README states:

- Zero dependencies: "GSAP is completely flexible; sprinkle it wherever you want. **Zero dependencies.**"
- Reliability framing: it "works around countless browser inconsistencies; your animations just work" and claims use "on over 12 million sites" (the repo's own claim).
- Sequencing and control: "No other library delivers such advanced sequencing, reliability, and tight control" (again, its own claim about itself).
- Optional plugins and eases for advanced effects, with the README naming scrolling (ScrollTrigger), morphing (MorphSVGPlugin), text splitting (SplitText), motion paths (MotionPathPlugin), FLIP animations (Flip), and Observer "for normalizing event detection across browsers/devices".
- ScrollTrigger is presented as the standard for scroll-driven animation, with ScrollSmoother as a companion.
- `gsap.matchMedia()` is called out in the opening paragraph as making "building responsive, accessibility-friendly animations a breeze" - the README's own hook for the accessibility story.
- Licensing history, stated plainly: "Thanks to Webflow, GSAP is now **100% FREE** including ALL of the bonus plugins" that were formerly paid Club GSAP products, free "even for commercial use", with a link to the announcement. The copyright line reads "Copyright (c) 2008-2026, GreenSock. All rights reserved" under GreenSock's standard "no charge" license.
- Installation paths: CDN script tag (the README shows a jsDelivr URL pinned to gsap@3.15), `npm install gsap`, ES modules with a UMD `/dist/` directory "for extra compatibility".
- A plugin registration contract, shown in the README's own import example: plugins are imported separately (`import ScrollTrigger from "gsap/ScrollTrigger"`) and then registered with `gsap.registerPlugin(ScrollTrigger, Draggable, Flip, MotionPathPlugin)`.
- React integration: an official `@gsap/react` package exposing a `useGSAP()` hook described as "a drop-in replacement for `useEffect()`/`useLayoutEffect()`, automating cleanup tasks".
- The core includes utility methods (`interpolate()`, `mapRange()`), most of the eases, and snapping and modifiers.
- Resources the README lists: full docs at gsap.com/docs, demos and starter templates, community forums, an Ease Visualizer, a showcase, a YouTube learning channel, and a cheat sheet.

### 3.2 What it enforces

- **The registration contract.** Plugins do nothing until `gsap.registerPlugin()` is called. This is an explicit two-step discipline the README demonstrates: import, then register. It prevents dead code from silently shipping and makes the dependency surface greppable.
- **Timeline-first sequencing.** GSAP's identity is "advanced sequencing, reliability, and tight control" - the enforced mental model is one timeline that owns a sequence, not scattered per-element timers.
- **Cleanup as an API feature.** The README does not merely warn about React cleanup; it ships `useGSAP()` whose stated purpose is "automating cleanup tasks". The encoded standard: animation code must have an owner responsible for undoing it.
- **Responsive and accessibility-aware animation as a first-class method.** `gsap.matchMedia()` is promoted in the README's first paragraph, which encodes the rule that media-conditioned motion (viewport breakpoints, reduced-motion preferences) is part of the core workflow, not an afterthought.
- **Framework agnosticism.** The library is positioned to work identically across React, Vue, canvas, WebGL and plain DOM; the enforced boundary is that GSAP animates values and never owns application state.
- **File-size pragmatism.** The README notes major ad networks exclude GSAP from file size calculations and host it on their own CDNs - evidence of a long-standing performance budget culture around the library.

Beyond the bullets, the README's structure enforces a documentation standard: every named plugin links to its own documentation page, the React guide is a separate linked resource, and the resources list separates getting-started, demos, forums, showcase and cheat-sheet audiences. A Collestro deliverable mirrors this by separating the spec (what to build), the reference (how the pieces work) and the quick reference (which values), instead of burying all three in one prose block.

The README's capability map, condensed for reference:

| Part of GSAP | What the README says it does |
|---|---|
| Core | Animates CSS, attributes, and generic objects; a "high-speed property manipulator" |
| Utility methods | `interpolate()`, `mapRange()`, snapping, modifiers |
| Eases | Most eases ship in core; the full catalog and Ease Visualizer live on gsap.com |
| ScrollTrigger | Scroll-driven animation, presented as "the standard" for it |
| ScrollSmoother | Companion smooth-scrolling plugin |
| MorphSVGPlugin | SVG shape morphing |
| SplitText | Text splitting for per-character and per-word animation |
| MotionPathPlugin | Animation along a path |
| Flip | FLIP-style layout transitions |
| Observer | Normalized event detection across browsers and devices |
| Draggable | Drag interactions, named in the registration example |
| Packaging | ES modules on npm, UMD files in `/dist/`, CDN builds; `gsap.registerPlugin()` per plugin |

Two contract details deserve emphasis because they change how code is reviewed. First, the README's registration example imports plugins from subpaths (`gsap/ScrollTrigger`) and registers them in one call, which makes the plugin surface greppable - a review can enumerate registered plugins and compare the list against the spec. Second, the license paragraph ties the "100% FREE" claim to a specific event (the Webflow acquisition) and a specific document (the standard "no charge" license), so a deliverable should cite both rather than the slogan.

As with Motion, the README prescribes no design values: no duration table, no easing doctrine. GSAP enforces mechanics, sequencing and control; the design law lives in the deliverable.

### 3.3 Patterns worth copying

These patterns are standard public knowledge of GSAP usage; the README does not present them as rules.

Good - one timeline owns the sequence, with overlap expressed as position parameters:

```js
const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
tl.from(".card", { opacity: 0, y: 16, stagger: 0.06 })
  .to(".card", { y: 0, duration: 0.2 }, ">-0.1");
```

Bad - independent tweens fired from timers:

```js
cards.forEach((c, i) => setTimeout(() => gsap.to(c, { opacity: 1 }), 150 * i));
```

Why: the timeline is one cancellable, scrubbable object; the timer chain leaves orphaned tweens when the user navigates away mid-sequence.

Good - media-scoped animation with matchMedia, including the reduced-motion branch:

```js
const mm = gsap.matchMedia();
mm.add("(prefers-reduced-motion: no-preference)", () => {
  gsap.to(".hero", { opacity: 1, y: 0, scrollTrigger: { trigger: ".hero", start: "top 80%" } });
  return () => {}; // cleanup runs automatically when the query stops matching
});
```

Bad - one animation path, same physics for every user:

```js
gsap.to(".hero", { opacity: 1, y: 0, duration: 1.2, ease: "power3.inOut" });
```

Why: matchMedia gives the reduced-motion user a world without travel animation while keeping one code path per intent, and reverts cleanly when the preference changes.

Good - scrub ties motion to input position, so it is reversible by definition:

```js
gsap.to(".progress-bar", {
  scaleX: 1,
  ease: "none",
  scrollTrigger: { trigger: ".article", start: "top top", end: "bottom bottom", scrub: true },
});
```

Bad - hijacking scroll position to fake the same effect:

```js
window.addEventListener("scroll", () => { window.scrollTo(0, smoothed); });
```

Why: input-driven motion must follow the input; taking over the input itself breaks native scrolling, focus and accessibility.

Good - SVG motion on transform-friendly channels:

```js
gsap.to("#icon", { x: 12, rotation: 90, transformOrigin: "center", duration: 0.3 });
```

Bad - animating geometry attributes every frame:

```js
gsap.to("#icon", { attr: { cx: 60, r: 24 }, duration: 0.3 });
```

Why: transform motion composites; per-frame attribute writes re-trigger geometry work in the renderer, which is exactly the cost the transform/opacity law exists to avoid.

Good - declared start states keep sequences idempotent:

```js
gsap.set(".card", { opacity: 0, y: 16 });   // declared start, survives re-renders
tl.to(".card", { opacity: 1, y: 0, stagger: 0.06 });
```

Bad - implicit start states that read whatever styles happen to exist:

```js
tl.from(".card", { opacity: 0, y: 16 });     // start state depends on current CSS
```

Why: `from()` derives the start from live styles, so a component's stylesheet change silently changes the animation; a declared start does not.

### 3.4 Laws and principles it embodies

- **Motion must be controllable.** GSAP's entire identity - sequencing, tight control, accuracy - encodes Collestro's rule that motion is a designed, owned behavior, never an ambient side effect.
- **Motion answers action or directs attention.** ScrollTrigger maps motion to the reader's own scroll input; the animation is literally caused by the user, which is the strongest form of motion-answers-action.
- **Transform and opacity only.** GSAP can animate anything, which is precisely why Collestro's property discipline matters: the engine will happily animate layout properties, so the design law has to come from the deliverable, not the tool.
- **Reduced motion is a branch, not an afterthought.** matchMedia's existence encodes the two-branch model Collestro requires: an expressive branch and a reduced branch, both authored.
- **Every animation has an owner.** useGSAP and context cleanup encode the lifecycle rule: created on mount, reverted on unmount, never leaked across routes.
- **Portability of motion.** Framework-agnostic core means the motion spec (times, eases, targets) is separable from the framework, which matches how Collestro specifies motion in design deliverables before code exists.

### 3.5 How to apply it in a Collestro design task

Reach for GSAP when the brief demands choreography that a declarative component library models badly: multi-step scroll narratives, SVG morphing, split-text reveals, motion along a path, or scrubbing where animation position must equal input position. Also reach for it when the stack is mixed (a marketing site with vanilla JS and an embedded React island) because the core is framework-neutral.

Concretely:

- Specify sequences as timelines in the design deliverable: ordered steps, overlaps, and scrub points. That document then translates one-to-one into a GSAP timeline.
- Use the matchMedia pattern in every scroll piece: the expressive branch inside a no-preference query, a static or minimal branch otherwise. The reduced branch is part of the design, delivered together.
- Reserve morphing and split-text for moments that direct attention to meaning (a shape that becomes the product, a headline that assembles as you arrive), never as constant background activity.
- When quoting GSAP's history in a deliverable, state the license situation accurately: all plugins including the formerly paid ones are free under GreenSock's standard no-charge license following the Webflow acquisition, per the README.

When not to apply it: do not pull GSAP into a component-heavy product UI where state-driven declarative motion (section 2) or zero-config helpers (section 7) fit with less machinery; do not use it to loop decorative animations on a page where nothing is responding to anything; and do not reach for ScrollSmoother-style scroll hijacking in any interface where native scroll behavior, find-in-page or screen readers matter.

### 3.6 Verification and common mistakes

- Verify plugin registration. An unregistered ScrollTrigger is the single most common GSAP defect: the page renders fine, the scroll animation silently never starts. Grep the deliverable for `registerPlugin`.
- Verify cleanup in React. If the code uses raw `useEffect` with GSAP inside, check for a returned cleanup that kills timelines and reverts contexts; `useGSAP` exists precisely because hand-rolled cleanup is usually forgotten.
- Verify the reduced-motion branch exists and is actually reachable - not just written. Emulate the preference in devtools and confirm the page is fully readable without the travel animation.
- Verify scrub direction. Scrubbed motion must track input in both directions; a scrub that only plays forward is a trigger, not a scrub.
- Verify timeline ownership on route changes: navigate away mid-sequence and check the console for tweens still writing to detached nodes.
- Common mistake: animating `left`/`top`/`margin` because "GSAP can animate anything". The engine's breadth is not permission; Collestro's transform/opacity law still applies.
- Common mistake: quoting "over 12 million sites" or "120fps-class performance" as verified facts. These are the README's own claims; attribute them or omit them.
- Verify CDN pinning: the README's example pins gsap@3.15; a floating latest pin in a deliverable is an uncontrolled dependency.
- Verify the reduced branch scrubs to a static composition at the equivalent scroll position - the information the sequence carried must survive without motion, not vanish with it.
- Verify ease selection comes from the project's token set, not per tween from the catalog's long tail; the Ease Visualizer is for choosing the token once.
- Verify scroll containers: ScrollTrigger measures its trigger's scroll context; layout changes after setup (fonts, images) need a refresh call, which is a standard integration step worth stating in the deliverable.
## 4. airbnb/lottie-web

### 4.1 What it is

Lottie-web is the web player of the Lottie family. The README opens with the family framing: "Lottie for Web, Android, iOS, React Native, and Windows", each with its own repository, and defines the mechanism: "Lottie is a mobile library for Web, and iOS that parses Adobe After Effects animations exported as json with Bodymovin and renders them natively on mobile!"

The project's stated purpose is a division of labor between design and engineering: "For the first time, designers can create **and ship** beautiful animations without an engineer painstakingly recreating it by hand." The animation is authored in After Effects, exported through the Bodymovin extension, and shipped as JSON that the player renders in real time.

Structural facts the README states:

- The After Effects export path is the Bodymovin extension, with several install options listed (aescripts + aeplugins recommended, Adobe store, manual ZXP installation with per-OS instructions, Homebrew cask).
- After installing the extension, scripting must be enabled in After Effects preferences ("Allow Scripts to Write Files and Access Network").
- The web player installs as `npm install lottie-web` (or the legacy `bower install bodymovin`), or from a CDN, or from the AE plugin's "Get Player" button.
- The core API is `lottie.loadAnimation()`, which takes an object with: `animationData` (the exported JSON object) or `path` (a relative URL to it - "animationData and path are mutually exclusive"), `loop` (true / false / number), `autoplay`, `name`, `renderer` (`'svg'` / `'canvas'` / `'html'`), and `container` (the DOM element).
- The returned animation instance exposes a playback control surface the README enumerates: `play`, `stop`, `pause`, `setSpeed`, `goToAndStop`, `goToAndPlay`, `setDirection`, `playSegments`, `setSubframe`, `destroy`, and `getDuration`.
- Global methods affect all animations or named ones: `lottie.play()`, `lottie.stop()`, `lottie.goToAndStop()`, `lottie.setSpeed()`, `lottie.setDirection()`, `lottie.searchAnimations()`, `lottie.destroy()`, `lottie.registerAnimation()`, `lottie.getRegisteredAnimations()`, `lottie.setQuality()` (with the note that 'low' or even a numeric value "as low as 2" often shows no visible difference), `lottie.setLocationHref()` (a Safari mask workaround), `lottie.freeze()`, `lottie.unfreeze()`, `lottie.inBrowser()`, `lottie.resize()`.
- Events: `complete`, `loopComplete`, `drawnFrame`, `enterFrame`, `segmentStart`, `config_ready`, `data_ready`, `data_failed`, `loaded_images`, `DOMLoaded`, `destroy`.
- `rendererSettings` supports embedding accessibility labels: `title: 'Accessible Title', description: 'Accessible description.'` described as "Adds SVG title element for accessible animation title" and "Adds SVG desc element for accessible long description of animation", plus canvas context reuse, `preserveAspectRatio`, `progressiveLoad`, `hideOnTransparent`, `className`, and `id`.
- A DOM-attribute loading mode: a div with class `lottie`, a `data-animation-path` attribute pointing at the JSON, optional `data-anim-loop` and `data-name`.
- A sharp capability boundary, stated as "AE Feature Support": precomps, shapes, solids, images, null objects, texts, masks and inverted masks (with a warning that masks "have a huge performance hit"), time remapping, expressions, shape primitives; "Not supported: image sequences, videos and audio are not supported" and "No negative layer stretching!"
- A repeater hazard, stated twice with issue links: "If your animation contains repeaters and you plan to call loadAnimation multiple times with the same animation, please deep clone the object before passing it."
- Performance guidance in a "Recommendations" section: "This is real time rendering. Although it is pretty optimized, it always helps if you keep your AE project to what is necessary"; "try not to use huge shapes in AE only to mask a small part of it"; "Too many nodes will also affect performance"; plus "gzipping the animation jsons and the player have a huge reduction on the filesize".
- A preview path: take an SVG snapshot of any frame as a poster, "pass the svg through an svg optimizer like svgomg".

### 4.2 What it enforces

Lottie-web enforces a contract between two disciplines - design authorship and engineering consumption - and the README's structure makes the terms visible:

- **The animation is an asset with a schema.** Motion is described by a JSON document produced by a specific exporter, not by hand-written code. The enforced standard: the player only guarantees what the exporter emits, so feature claims must be checked against the "AE Feature Support" list, not against After Effects itself.
- **Renderer choice is explicit and consequential.** Every `loadAnimation` call names `svg`, `canvas` or `html`. The README ties real differences to each: progressive load exists only for svg, canvas requires the caller to handle clearing, and the accessibility title/description hook is an SVG feature.
- **Accessibility is a player-level hook, not a hope.** The `rendererSettings.title` and `description` fields exist in the README's own configuration example, which encodes the standard that a shipped animation must carry its own accessible name and description.
- **Performance is the consumer's budget.** The recommendations section pushes responsibility to the animation author: keep the AE project minimal, avoid huge shapes used as masks, watch node counts. The player adds `setQuality` and `freeze` as levers. The encoded standard: real-time rendered motion is a performance line item, budgeted like images or scripts.
- **Repeatability rules.** The deep-clone warning for repeaters encodes the rule that shared animation data must not be mutated across instances - an ownership and lifetime discipline.
- **Lifecycle discipline.** `destroy()` "empties" the DOM element; the global `freeze()`/`unfreeze()` pair exists because many playing animations are a real cost. The standard: playing animation that is off-screen or stale is a defect.
- **Transport honesty.** The README tells consumers to gzip the JSON and the player, acknowledging that the format's convenience has a payload cost that must be mitigated in transport.

The family framing matters for governance: this is the web player's document, and it links sibling repositories for Android, iOS, React Native and Windows. A deliverable that says "Lottie" should say which player it means, because capability and performance characteristics differ per family member - the web README's feature-support list does not describe the native players.

The loader contract, as the README defines it, in one view:

| Parameter or method | Contract |
|---|---|
| `animationData` versus `path` | Mutually exclusive; inline object versus URL, with the repeater deep-clone rule applying to the former |
| `renderer` | `'svg'` / `'canvas'` / `'html'`, per instance and per use case |
| `container` | The DOM element that holds the render |
| `loop` | `true`, `false`, or a number of plays |
| `autoplay` | Start when ready |
| `name` | Handle for the global methods that target animations by name |
| `rendererSettings.title` / `description` | SVG accessibility title and description |
| `rendererSettings.progressiveLoad` | SVG-only deferred DOM construction for large element counts |
| `rendererSettings.context` | An existing canvas 2d context, with the caller owning clearing |
| `destroy()` | Empties the container element; the unmount counterpart |
| `freeze()` / `unfreeze()` | Global clock stop and resume for all players |
| `setQuality()` | `'high'`, `'medium'`, `'low'` or a number; often indistinguishable at the low end |

Read as a review checklist: every call site should make the mutual-exclusion choice explicit, name its renderer with a reason, and have a destroy path. A call site that sets no `rendererSettings` carries no accessibility metadata, which is a finding before the animation even plays.

The README also documents the export-side workflow steps (select the composition, choose a destination folder, render) and the event list that gives integration code honest signals - `data_ready`, `data_failed`, `DOMLoaded` - for when an asset actually arrived. A spec sheet that defines what happens on `data_failed` (poster swap, error state) completes the contract the player starts.

### 4.3 Patterns worth copying

These patterns are standard public knowledge about shipping Lottie well; the README does not present them as rules.

Good - lazy-load, bind to visibility, and destroy on unmount:

```js
const anim = lottie.loadAnimation({
  container: el, renderer: "svg", loop: true, autoplay: false, path: "success.json",
});
const io = new IntersectionObserver(([e]) => {
  e.isIntersecting ? anim.play() : anim.pause();
});
io.observe(el);
```

Bad - autoplaying infinite loop mounted at page load, running forever:

```js
lottie.loadAnimation({ container: el, renderer: "svg", loop: true, autoplay: true, path: "success.json" });
```

Why: an off-screen looping animation burns main-thread frames for no viewer; visibility binding turns the same asset into a responsible one.

Good - a static first frame for reduced motion, motion for everyone else:

```js
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const anim = lottie.loadAnimation({ container: el, autoplay: !reduced, path: "intro.json" });
if (reduced) anim.goToAndStop(anim.getDuration(true) - 1, true); // rest pose, no travel
```

Bad - shipping the animation only as a GIF with no still alternative:

```html
<img src="intro.gif" alt="our platform intro animation">
```

Why: the reduced-motion user still needs the information the animation carries; a rest-frame stop preserves meaning without motion, and a poster frame is the cheapest fallback of all.

Good - the asset carries its own accessible description:

```js
lottie.loadAnimation({
  container: el, renderer: "svg", path: "empty-state.json",
  rendererSettings: { title: "No results", description: "The search found nothing; try fewer words." },
});
```

Bad - a bare `<div>` playing a silent cartoon next to a screen-reader-visible error text that describes something else:

```html
<div id="anim"></div>
```

Why: the animation is content; it must announce what it shows, or assistive tech sees an unlabeled region.

Good - spend quality where viewers are and frames matter:

```js
lottie.setQuality("low");   // decorative background scene, indistinguishable at low
anim.setSubframe(false);    // respect the authored fps for crisp UI-scale motion
```

Bad - maxing every player by default across a page of players:

```js
// five players, all default 'high', all subframe, three of them off-screen
```

Why: the player ships these knobs because real-time rendering is per-frame cost; a page of default-high players is an unprofiled tax on the performance budget.

### 4.4 Laws and principles it embodies

- **Motion answers action or directs attention.** Lottie's best uses are responses and signposts: a checkmark that draws itself on submit, an empty-state illustration that plays once when you land on nothing. The README's own examples (export flows, demos) are content moments, not chrome.
- **Motion is an asset, so it needs governance.** Because designers ship the motion directly, Collestro's review discipline extends to the asset: file size, node count, duration, loop policy, and the accessible title all become reviewable properties of a deliverable.
- **Performance budget applies to motion.** The README's own recommendations (fewer nodes, no oversized masks, gzip) plus `setQuality` encode the law that animation has a cost line in the performance budget like every other asset class.
- **Reduced motion must be authored.** The rest-frame pattern embodies Collestro's rule: the reduced branch is designed (a meaningful still), not merely disabled.
- **One meaning per motion.** A Lottie scene carries one message; the format's cost model (real-time rendering) punishes scenes that try to be three messages at once, which matches Collestro's restraint instinct.
- **Honest capability reporting.** The README's explicit "not supported" list (video, audio, image sequences, negative layer stretching) is the same honesty Collestro demands in deliverables: state what the asset cannot do.

### 4.5 How to apply it in a Collestro design task

Reach for Lottie when the motion is authored in After Effects by a designer, when the animation is illustrative (brand moments, empty states, success confirmations, onboarding illustrations), or when hand-coding the equivalent in a motion library would be disproportionate. The deliverable should treat the JSON as a reviewed design token: named, sized, documented.

Concretely:

- Specify the renderer per use: svg as the default for UI-scale illustrations with accessibility labels; canvas for large or many-layer scenes where DOM cost dominates; html only when the animation must interleave real DOM.
- Put the accessibility contract in the handoff: title, description, and the rest-frame decision are design decisions, not engineering afterthoughts.
- Budget the asset: state a max JSON size (gzipped), max layer and node counts, and whether it loops. A looping empty-state illustration is usually wrong; a play-once with a rest frame is usually right.
- Use the preview snapshot practice from the README as a handoff artifact: an SVG poster frame documents what the reduced-motion user sees.

When not to apply it: do not use Lottie for state transitions that code owns (hover, focus, list reorder) - that is section 2 or 7 territory; do not use it to smuggle video or audio (explicitly unsupported); and do not use it when the same effect is a few lines of declarative transform animation, because the JSON asset is a permanent dependency with a real payload.

### 4.6 Verification and common mistakes

- Verify the feature list against the README's support matrix: masks (performance hit), expressions, time remapping supported; video, audio, image sequences not supported; negative layer stretching broken. A brief that promises a soundtrack inside a Lottie is defective on arrival.
- Verify the repeater rule: if the same `animationData` object is passed to `loadAnimation` more than once without a deep clone, the README's linked issues describe the failure. Grep the deliverable for shared references.
- Verify lifecycle: every `loadAnimation` call should have a reachable `destroy()` on unmount; long-lived pages should use `freeze()`/`unfreeze()` or visibility binding rather than leaving loops running.
- Verify accessibility: an svg-rendered animation must carry title and description through `rendererSettings`, or an adjacent visually-hidden text equivalent must exist.
- Verify reduced motion: play with the preference on; the page must show a meaningful rest frame or poster, not a frozen mid-travel frame and not nothing.
- Verify payload: check the JSON size after gzip and the layer count; the README's advice (keep the project minimal, avoid huge mask shapes, gzip everything) is the acceptance bar.
- Common mistake: citing Lottie as "native performance". The README says the player renders in real time in the browser; "renders them natively" refers to the mobile family members, not the web player.
- Common mistake: treating the AE project as unreviewable. The README's own recommendations section makes the project structure a performance factor, so in Collestro review it is in scope.
- Verify the canvas path: if `rendererSettings.context` is used, the caller owns clearing between frames; ghosting frames are this contract missed.
- Verify the DOM-attribute mode (`class="lottie"` plus `data-animation-path`) only when legacy pages need it; explicit `loadAnimation` calls are the reviewable default.
- Verify Safari mask behavior: the README's `setLocationHref` workaround exists for mask issues caused by base tags; note it in the deliverable when the scene uses masks.
- Verify the reproducibility of the asset pipeline: which composition, which exporter version, which composition-settings page; an asset nobody can re-export is an asset nobody can fix.

## 5. lucide-icons/lucide

### 5.1 What it is

Lucide describes itself as "an open-source icon library that provides 1600+ vector (svg) files for displaying icons and symbols in digital and non-digital projects" (the README's own count), and as "Beautiful & consistent icon toolkit made by the community. Open-source project and a fork of Feather Icons" (its logo alt text). It is licensed under the ISC License, which the README states is "totally free for commercial use and personal use".

The README's central structural fact is the package matrix. The same icon source is distributed through official packages per platform: `lucide` (vanilla JS), `lucide-react`, `@lucide/vue`, `@lucide/svelte`, `lucide-solid`, `lucide-preact`, `lucide-react-native`, `@lucide/angular`, `@lucide/astro`, `@lucide/hono`, and `lucide-static` (raw SVG files). Each links to docs and source inside the monorepo's `packages/` directory. A Figma plugin ships the set into design tools.

The contributing guide (fetched alongside the README) states the pipeline that keeps the set consistent:

- "For icons we use one single source of truth the icons svgs located in the icons directory. To distribute icons to the packages we generate code including: icon files with svg paths, index files with imports, and types files." Nothing is hand-synced across frameworks; everything is generated from the SVG source.
- Icon contributions must follow published design guidelines (linked as ICON_GUIDELINES), and a web tool, Lucide Studio, exists "to edit and adjust icons in the Lucide style" - the style is defined tightly enough to have its own editor.
- Editor-specific guides (Adobe Illustrator with a downloadable template, Inkscape, Figma, Affinity Designer) exist so contributors on any tool can hit the same grid and stroke conventions.
- Review discipline for new icons: "don't submit multiple icons in one PR that have nothing to do with each other" - unrelated icons are split into separate PRs, e.g. arrows in one, a bicycle in another.
- Icon requests require searching first and adding a thumbs-up to existing requests; a legacy list of Feather icon requests is kept as a backlog source.
- New features on a framework package "is required to have this covered with some unit tests"; packages are built and tested with pnpm workspaces (with lucide-flutter noted as the Dart/publish exception).

The package matrix, as the README lists it (names and surfaces; version badges and download counts omitted here because they change continuously and were not verified):

| Package | Surface |
|---|---|
| `lucide` | Vanilla JavaScript |
| `lucide-react` | React |
| `@lucide/vue` | Vue |
| `@lucide/svelte` | Svelte |
| `lucide-solid` | Solid |
| `lucide-preact` | Preact |
| `lucide-react-native` | React Native |
| `@lucide/angular` | Angular |
| `@lucide/astro` | Astro |
| `@lucide/hono` | Hono (server-rendered SVG) |
| `lucide-static` | Static SVG files |
| Figma plugin | Design-tool access to the same set |

The README's most quotable policy is a refusal: "Lucide **does not accept** brand logos, and we do not plan to add them in the future. This is due to a combination of **legal restrictions**, **design consistency concerns**, and **practical maintenance reasons**." The statement is kept in its own file (BRAND_LOGOS_STATEMENT.md) and linked from the README.

### 5.2 What it enforces

- **One source of truth, many surfaces.** The generated-code pipeline means an icon's geometry exists exactly once; every framework package, the Figma plugin and the static SVGs are derived artifacts. Drift between platforms is structurally impossible rather than policed by review.
- **Style is enforceable, not aspirational.** A published icon design guide, a dedicated editor (Lucide Studio), and per-tool templates turn "consistent" from an adjective into a checkable property: grid, stroke width, corner treatment and optical sizing are specified.
- **Scope discipline through refusal.** The brand-logo policy is a boundary the project defends explicitly, naming legal, consistency and maintenance reasons. A set that accepts brand logos stops being a consistent design language and becomes a scrapbook; Lucide's stated position encodes that judgment.
- **Review-unit discipline.** One PR, one coherent group of icons; requests must be searched before filing. This keeps review load proportional and the naming space deliberate.
- **Test coverage as a requirement.** New package features require unit tests; every package is built and tested per workspace. The icon pipeline is treated as software, not as an asset dump.
- **Documentation as distribution.** The docs site (VitePress, per the contributing guide) lives in the same repository, so usage docs for every framework package are versioned with the icons they describe.
- **Contribution friction is deliberate.** Search-before-filing requests, grouped PRs, and per-editor templates slow the pipeline just enough to keep the naming space and the geometry deliberate - a standard worth copying for any shared design vocabulary, including Collestro's token names.
- **Exceptions are documented, not hidden.** The contributing guide notes that one package (lucide-flutter) is managed outside pnpm because it is Dart and uses pub. Source-of-truth discipline survives platform reality by recording the exception, not pretending it does not exist - the same move as a deliverable that documents its one deliberate departure from its own tokens.

### 5.3 Patterns worth copying

These patterns are standard public knowledge about using an icon system well; the guidelines linkage above is what makes them transferable.

Good - import icons individually from the framework package so bundlers tree-shake:

```jsx
import { Search, Settings, User } from "lucide-react";

<Search size={16} strokeWidth={1.75} aria-hidden="true" />;
```

Bad - grab-bag icon sources in one product:

```jsx
import Search from "somewhere-icons/Search";
import Settings from "another-pack/settings.svg"; // different grid, different stroke
<Settings style={{ width: 14 }} />;
```

Why: one grid and one stroke language is what makes an icon set read as a voice; mixing sets produces instant visual noise that no styling can repair.

Good - consistent sizing through a token, decorative icons hidden from assistive tech:

```jsx
const ICON_SIZES = { sm: 16, md: 20, lg: 24 };
<Settings size={ICON_SIZES.md} strokeWidth={1.75} aria-hidden="true" />;
```

Bad - per-component sizing and icons announced to screen readers:

```jsx
<Settings width={18} height={19} strokeWidth={2.4} role="img" aria-label="settings icon" />;
```

Why: an icon beside visible text is decoration and should be `aria-hidden`; a bespoke size per component is how sets drift.

Good - the accessible-name rule: icon-only buttons name themselves, paired icons stay silent:

```jsx
<button aria-label="Search"><Search size={20} aria-hidden="true" /></button>
```

Bad - an icon-only button that only sighted users can understand:

```jsx
<button><Search size={20} /></button>
```

Why: `aria-hidden` on the paired icon plus a real `aria-label` on the control is the complete pattern; either half alone fails somebody.

Good - a static icon map keeps the set auditable and tree-shaking intact:

```jsx
import { Search, Settings, User } from "lucide-react";
const ICONS = { search: Search, settings: Settings, user: User };
```

Bad - building imports from strings at runtime:

```jsx
const Icon = require(`lucide-react/${name}`);   // dynamic: bundles broadly, audits nothing
```

Why: a static map is a closed, greppable inventory; string-built imports defeat tree-shaking and make an icon audit impossible.

### 5.4 Laws and principles it embodies

- **Icon consistency is a system property.** Lucide's single-source pipeline embodies Collestro's icon-consistency law: consistency comes from one geometry source, one grid, and one stroke language, not from visual similarity after the fact.
- **A set is defined as much by refusals as by contents.** The brand-logo policy shows that scope control (legal risk, consistency, maintenance) is part of design quality - the same instinct as Collestro's anti-default fingerprint: what a system declines to include is part of its identity.
- **Derived surfaces must never fork.** Generated framework packages embody the rule that design tokens (icons are tokens) have one source of truth and everything else is a build product.
- **Design guidelines must be executable.** A style guide that ships with templates, per-editor guides and a dedicated editor embodies the principle that a guideline no one can follow is not a guideline.
- **Naming is design.** The request-search requirement and the grouped-PR rule encode that icon names are a shared vocabulary; ad-hoc naming fragments it.
- **Free does not mean careless.** ISC licensing with required unit tests and per-package builds shows openness paired with engineering standards.
- **Refusal scales down.** The brand-logo policy is the same mechanism a Collestro deliverable uses when it declines a decorative icon request: the boundary, stated with reasons, is what keeps the voice consistent under pressure.
- **Reach without dilution.** Eleven framework packages plus design-tool access show that scope can expand across platforms without forking the source - the anti-drift property Collestro wants in its own multi-surface builds.

### 5.5 How to apply it in a Collestro design task

Reach for Lucide when a deliverable needs interface icons: navigation, actions, status, form affordances. It is the default icon source in a Collestro build unless the brief's own brand system specifies otherwise, because the set is neutral, permissively licensed, and available on every framework the Collestro stack touches.

Concretely:

- Declare the icon source and version in the deliverable, exactly like a token file: one package, one version, no second set, no vendored strays.
- Fix stroke width and size scale as tokens (for example stroke 1.75 with 16/20/24 steps) and apply them globally; Lucide's default stroke is part of its look, and half-hearted per-component tweaks are drift.
- Audit before inventing: search the set for an existing icon before proposing a new one; if a needed concept is missing, name the request in the deliverable rather than shipping a one-off SVG from an unknown source.
- Respect the brand-logo boundary: product logos, social marks and payment marks come from a dedicated brand-asset process, not from a general-purpose stroke set.
- Treat icon-only controls as an accessibility checklist item: every one gets an accessible name, every paired icon gets `aria-hidden`.
- Type component APIs against the set's own names (an `icon` prop whose values are set names), so design vocabulary and code vocabulary stay one language.
- When the audit finds a gap, record it in the deliverable with the upstream contribution path (the contributing guide's icon-request process) rather than shipping a private fork of the SVG.

When not to apply it: do not use Lucide where a filled, brand-specific or pictorial illustration style is the requirement; do not use it as a logo library; and do not mix it with a second stroke-based set in the same product without a documented reason, because that defeats the consistency law the set exists to provide.

### 5.6 Verification and common mistakes

- Verify single-source: grep the deliverable for more than one icon package or hand-copied `<svg>` paths. More than one stroke-based source is a defect unless documented as brand exception.
- Verify consistency tokens: all icon sizes and stroke widths should resolve to token values; a random `size={17}` is drift.
- Verify accessibility pairs: every decorative icon `aria-hidden="true"`; every icon-only control labeled; every meaningful icon either paired with visible text or given an accessible name.
- Verify the set's scope: social logos or brand marks inside a stroke icon set mean someone bypassed the brand-asset process.
- Verify tree-shaking: imports should be per-icon; a barrel import of the entire set in a bundle-size-sensitive product is a performance defect.
- Common mistake: editing a copied SVG's internal paths to "fix" an icon. The fix belongs upstream in the set; edited forks silently diverge and never receive updates.
- Common mistake: treating "1600+ icons" as a quality argument. It is the README's own count; in a deliverable, coverage matters only if the needed concepts exist, and an audit proves that rather than the number.
- Verify updates: pin the package version and note it; icon geometry evolves between versions, and a visual diff after an upgrade is part of the audit.
- Verify color paths: icons should inherit `currentColor` in light and dark themes alike; hardcoded fills break theme switching.
- Verify there is no icon font in the build: the set ships SVG components and static files, and a font-based icon system reintroduces the mixed-source problem.
- Verify nested naming: an icon inside a named button must not add a second accessible name; duplicate announcements are a pairing defect.

## 6. mermaid-js/mermaid

### 6.1 What it is

Mermaid's README tagline is the whole idea: "Generate diagrams from Markdown-like text." Its self-description: "Mermaid is a JavaScript-based diagramming and charting tool that uses Markdown-inspired text definitions and a renderer to create and modify complex diagrams. The main purpose of Mermaid is to help documentation catch up with development."

The README names the problem it exists to solve in one line: "Doc-Rot is a Catch-22 that Mermaid helps to solve. Diagramming and documentation costs precious developer time and gets outdated quickly. But not having diagrams or docs ruins productivity and hurts organizational learning." Its answer: "enabling users to create easily modifiable diagrams" that "can also be made part of production scripts (and other pieces of code)", so diagrams live where code lives.

Facts the README states:

- A features list headlined by "20+ Diagram Types" (the repo's own count) - flowchart, sequence, class, state, ER, Gantt, pie, git graph, mindmap, timeline, Sankey "and more" - plus Markdown-inspired syntax ("Write diagrams as text, no drag-and-drop required"), "No Design Tool Needed", a Live Editor for prototyping, "Version-Control Friendly" ("Diagrams live as text, so diffs and reviews just work"), native GitHub rendering ("Mermaid code blocks render directly in Markdown on GitHub"), themes ("Highly Customizable - Themes, colors, fonts, and layout directions"), "Security First - Built-in sanitization plus a sandboxed rendering mode", "Lightweight - Small footprint, no heavy dependencies", an active community, and MIT licensing.
- The README itself contains paired examples: each diagram shown as a plain fenced code block (the source) and again as a rendered `mermaid` block, demonstrating the source-versus-render duality with flowchart, sequence, gantt, class, state, pie and git graph examples.
- Non-programmers are a stated audience: "Mermaid allows even non-programmers to easily create detailed diagrams through the Mermaid Live Editor."
- The security section is explicit about the threat: user-supplied diagram text "can contain embedded malicious scripts", and Mermaid is specially exposed because "mermaid diagrams contain many characters that are used in html which makes the standard sanitation unusable as it also breaks the diagrams." Sanitization is "an effort... hard to guarantee", so the project added "a new security level in which the diagram is rendered in a sandboxed iframe preventing javascript in the code from being executed", with the honest trade-off stated: "some of the interactive functionality gets blocked along with the possible malicious code."
- Vulnerability reporting has a dedicated channel (an e-mail contact with what to include).
- Visual quality is continuously tested: "Our PR Visual Regression Testing is powered by Argos" for reviewing PRs with visual changes, and "In our release process we rely heavily on visual regression tests using Applitools."
- A Live Editor exists for current and pre-release versions (develop and next previews), and rendering inside GitHub Markdown is linked from the README.

The README's feature list, with its claims kept as claims:

| README feature | What it states | Standing here |
|---|---|---|
| "20+ Diagram Types" | Flowchart, sequence, class, state, ER, Gantt, pie, git graph, mindmap, timeline, Sankey "and more" | Repo claim; names quoted, count theirs |
| Markdown-inspired syntax | "Write diagrams as text, no drag-and-drop required" | Statement of the core model |
| Native GitHub rendering | "Mermaid code blocks render directly in Markdown on GitHub" | Behavior claim, not tested for this file |
| Security First | "Built-in sanitization plus a sandboxed rendering mode" | Statement; the security section gives the honest caveats |
| Highly Customizable | Themes, colors, fonts, and layout directions | Statement |
| Lightweight | "Small footprint, no heavy dependencies" | Repo claim |
| Live Editor | Prototyping at mermaid.live, with develop and next previews | Fact of the README's links |

The example pairs in the README double as a notation gallery: flowcharts with labeled decision edges, sequence diagrams with symmetric and asymmetric arrows (`->>` versus `-->>`), gantt bars with dependency clauses (`after des1`), class and state relations with their operator set, pie charts with quoted labels. The vocabulary is small enough to learn in an afternoon, which is the design point: a diagram language earns adoption by being writable, not by being powerful.

The README also credits its graphical foundations by name - d3 and dagre-d3 for layout and drawing, js-sequence-diagrams for the sequence grammar - a provenance habit worth copying into deliverable credits.

### 6.2 What it enforces

- **Diagrams are source code.** The enforced representation is text that diffs, reviews and versions like any other code artifact. The README's paired source/render examples encode the discipline: the source is the artifact of record; the picture is a build of it.
- **Diagramming belongs beside the code.** "Part of production scripts", GitHub-native rendering, and the Doc-Rot framing encode the placement rule: a diagram that lives in a design tool away from the code will rot; one that lives in the Markdown it documents gets maintained with it.
- **Text from users is hostile input.** The security section encodes a hard standard for anyone embedding Mermaid: treat diagram text as untrusted, sanitize, and prefer the sandboxed iframe for public sites, accepting the stated interactive-functionality trade-off.
- **Visual output is testable.** Argos on PRs and Applitools in releases encode the principle that rendered diagrams are subject to the same regression discipline as rendered components - a picture changing without review is a defect.
- **Syntax has grammar.** The examples enforce shape semantics (rectangles, rounded, diamonds for decisions, directional arrows, labeled edges, dashed and dotted relation lines, subgraphs), which keeps a diagram readable as language rather than as freeform drawing.
- **Audience breadth.** The Live Editor and beginner guide encode that diagrams must remain writable by non-programmers; a notation only engineers can write fails its own purpose.
- **Failure modes are documented, not hidden.** The security section says plainly what sanitization cannot guarantee; a deliverable that embeds Mermaid inherits the duty to state its own security decision with the same candor.

### 6.3 Patterns worth copying

These patterns are standard public knowledge of Mermaid and diagram-as-code practice; the README does not present them as rules.

Good - label the edges and the decisions; direction declared once:

```
flowchart LR
  A[User submits form] -->|valid| B{Server accepts?}
  B -->|yes| C[Show success]
  B -->|no| D[Show inline error]
```

Bad - unlabeled boxes with mystery arrows:

```
flowchart TD
  A --> B
  B --> C
  C --> D
```

Why: an architecture diagram is a sentence; edge labels carry the meaning, and a reader who must guess the arrows is reading a Rorschach test, not documentation.

Good - pick the diagram type that matches the question:

```
sequenceDiagram
  User->>API: POST /checkout
  API->>Payment: charge()
  Payment-->>API: receipt
  API-->>User: 201 order confirmed
```

Bad - a flowchart stretched to describe an API conversation:

```
flowchart LR
  A[send] --> B[receive]
  B --> C[send back]
```

Why: sequence diagrams answer "who talks to whom in what order"; flowcharts answer "which path does a case take"; choosing by habit, not by question, is how diagrams stop communicating.

Good - keep diagrams small enough to review in one glance and theme them via config, not inline styles:

```
%%{init: {'theme':'neutral'}}%%
flowchart LR
  A --> B
```

Bad - hand-tinted nodes for "branding" on every diagram:

```
flowchart LR
  A[User] --> B[Service]
  style A fill:#ff0000
  style B fill:#00ff00
```

Why: inline styling bypasses the theme system and makes every diagram a one-off; the theme is where a product's visual identity belongs.

Good - harden the renderer when the text is not yours:

```js
mermaid.initialize({ startOnLoad: true, securityLevel: "sandbox" });
```

Bad - rendering user-authored diagrams with defaults on a public site:

```js
mermaid.initialize({ startOnLoad: true });   // user text, public site, default level
```

Why: the README's security section explains that standard sanitization can break diagrams and cannot be guaranteed complete, so the sandboxed mode is the honest default for public input; its stated cost in blocked interactivity is accepted deliberately, not discovered in an incident.

### 6.4 Laws and principles it embodies

- **Diagramming as communication.** Mermaid exists because a diagram that cannot be maintained stops communicating. That is Collestro's diagramming law stated as infrastructure: the medium must let the diagram be corrected, not just created.
- **Documentation must not rot.** The Doc-Rot framing embodies the rule that a Collestro deliverable's diagrams must live in a reviewable, diffable medium adjacent to the thing they describe.
- **Source over artifact.** Text-defined diagrams embody the same principle as tokens over hard-coded values: the editable source is the truth; rendered output is derived.
- **Security is part of rendering.** The sanitization-plus-sandbox story embodies the rule that rendering anything user-authored is a security decision, never a default embed.
- **Consistency through constrained vocabulary.** The fixed shape grammar embodies the anti-default instinct in a calm form: within constraints, authors still express intent, and readers always know what a diamond means.
- **Visual regression is quality.** Testing rendered output on PRs and releases embodies the principle that "it renders" is not the acceptance bar; "it renders the same as reviewed" is.
- **Honesty extends to rendering.** The sandbox trade-off (interactivity blocked alongside exploits) is the same shape as Collestro's honest reporting: state the cost of the safe choice.

### 6.5 How to apply it in a Collestro design task

Reach for Mermaid when a Collestro deliverable needs to explain structure: component and data flow, user-flow decisions, state machines, sequencing between client and service, or the build pipeline. Its native GitHub rendering makes it the lowest-friction way to put diagrams into a brief, an RFC or a README so reviewers actually read them.

Concretely:

- Match diagram type to question: flowchart for branching cases, sequence for conversations, state for UI states, ER for data, gantt for schedules. State the choice in the deliverable when it is not obvious.
- Keep one idea per diagram; split a sprawling flowchart into stages rather than zooming out until labels are unreadable.
- Label every edge whose meaning is not the default; an unlabeled arrow is an unreviewed claim.
- Theme centrally, if at all: Mermaid themes configured in one place give diagrams a house style; inline `style` lines are drift and are review comments.
- For any surface that renders user-authored Mermaid, treat the README's security section as requirements: sanitize, and prefer the sandboxed rendering mode, accepting its stated interactivity trade-off.
- When diagrams feed a design review, add a one-line legend of the shapes used; constrained vocabularies still need onboarding for first-time readers.

When not to apply it: do not use Mermaid for pixel-branded marketing diagrams, poster illustrations or dense infographics - it is a communication notation, not an illustration tool; do not use it where the audience needs precise visual craft (a printed annual report), and do not hand it untrusted input without the sandbox decision made explicitly.

### 6.6 Verification and common mistakes

- Verify the render: paste the source into a renderer (the README's Live Editor or a local build) before delivery; diagram-as-code still needs the render checked, exactly as code needs a build.
- Verify types and direction: `flowchart LR` versus `TD` changes readability; check the declared direction matches the page layout it sits in.
- Verify the security posture whenever user text reaches a renderer: sanitization on, sandbox considered, and the interactive-feature trade-off acknowledged in writing.
- Verify versioning: Mermaid syntax evolves; pin the renderer version in a project and note it in the deliverable, because a diagram that renders today may warn on a newer grammar.
- Common mistake: diagrams with unlabeled arrows and unexplained abbreviations; the reader test is "can someone outside the team reconstruct the flow from the text alone".
- Common mistake: "20+ diagram types" quoted as a reason to use exotic types; the count is the repo's claim, and most deliverables need three or four types used consistently.
- Common mistake: styling every node by hand for brand colors. Put identity in the theme; keep the source diffable.
- Verify accessibility metadata on the diagram itself (title and description equivalents, standard Mermaid features) when the diagram is content rather than decoration.
- Verify arrow vocabulary consistency across a document: dashed versus solid relations should mean the same thing on every diagram in the set.
- Verify the embedded renderer matches the pinned version; a docs site that auto-upgrades Mermaid can silently change layout between reviews.
- Verify direction against container: a wide LR chart inside a narrow text column is unreadable regardless of syntax correctness.
## 7. formkit/auto-animate

### 7.1 What it is

AutoAnimate's README headline is its whole pitch: "Add motion to your apps with a single line of code." The one-paragraph definition: "AutoAnimate is a zero-config, drop-in animation utility that adds smooth transitions to your web app. You can use it with Vue, React, Solid or any other JavaScript application."

Facts the README states:

- Installation is one package-manager command away, shown for yarn, npm and pnpm (`@formkit/auto-animate`), followed by "Boom! Done. That was fast!" - the zero-config claim is the product.
- Usage, examples, and plugin instructions are delegated to the documentation site (auto-animate.formkit.com), which the README links three times rather than duplicating inline.
- A plugin system exists ("Plugins - view the documentation site for plugin instructions"), so behavior can be extended without the core growing config knobs.
- A demonstration GIF on the README shows list motion: items appearing, reordering and leaving smoothly, which is the library's canonical use case.
- Contribution etiquette: discuss intended changes with the core team through GitHub issues, Discord or another channel before contributing - "Thank you for your willingness to contribute to this free and open source project!"
- The project is maintained by FormKit and accepts sponsorship through GitHub Sponsors.

The README's claims, kept small because the README is small:

| README states | Read as |
|---|---|
| "Add motion to your apps with a single line of code" | The integration promise: one call per container |
| "zero-config, drop-in animation utility" | No duration or easing tables to tune at the call site |
| "Vue, React, Solid or any other JavaScript application" | The contract is the DOM, not a framework |
| "Plugins" (linked to the docs site) | An extension path that leaves the core without knobs |
| "discuss your desired change with the core team" (contributing) | Etiquette: issues or Discord before pull requests |
| Support and sponsor links | Community-funded maintenance |

The thinness is the design document. Every missing knob is a decision the library made for the product: one motion treatment for structural change, uniform across lists, uniform across frameworks. A Collestro deliverable that adopts it inherits those decisions wholesale, which is why the application advice below is to state the effective values in the token block even though nothing was tuned - QA needs a number to test against, wherever the number came from.

The README is deliberately thin because the API surface is deliberately thin. The docs site (linked from the README, not fetched into this file) carries the usage details; everything in sections N.2 onward beyond the README's explicit statements is labeled as standard public knowledge of how the library works.

### 7.2 What it enforces

What the README states is small enough to enumerate, and that is the point - the library's discipline is enforced by its shape:

- **One integration point.** Motion is enabled by wrapping a parent (the docs' single hook/function call), and the library animates DOM position changes of its children: insertions, removals and moves. There is no per-element choreography to configure, so there is nothing to misconfigure.
- **Zero-config as a stance.** No duration tables, no easing DSL, no timeline syntax. The enforced standard is that common UI motion (add/remove/reorder a list item, toggle a collapsible) is a solved problem with a default answer, not a design decision per component.
- **Framework neutrality.** Vue, React, Solid "or any other JavaScript application" - the contract is the DOM, not a framework, which keeps motion behavior identical across a mixed stack.
- **Extensibility through plugins, not options.** The plugin system encodes the rule that special cases leave the core untouched; the default path stays simple because complexity is quarantined.
- **Documentation honesty by delegation.** The README links the docs site three times instead of duplicating usage inline; one source of truth per fact - the same rule the icon pipeline applies to geometry.
- **Small-blast-radius defaults.** Because the library animates what the framework already did (an element entered or left the DOM), motion cannot corrupt state - it describes transitions after the fact rather than owning state transitions. (This mechanism is standard knowledge of the library's operation, not README text.)

### 7.3 Patterns worth copying

These patterns are standard public knowledge of AutoAnimate-style list motion; the README does not present them as rules.

Good - one wrapper around the container that owns the change:

```jsx
const [parent, enableAnimations] = useAutoAnimate();
<ul ref={parent}>
  {todos.map((t) => <li key={t.id}>{t.text}</li>)}
</ul>
```

Bad - hand-rolling entry/exit choreography per list item:

```jsx
<li
  style={{
    opacity: entering ? 0 : 1,
    transition: "opacity 200ms, height 200ms, margin 200ms",
    height: leaving ? 0 : "auto",
  }}
>
  {t.text}
</li>
```

Why: the hand-rolled version must be re-derived for every list (heights, margins, keyframes), and every variant ships its own bugs; the wrapper gets insertion, removal and reorder right once for the whole app.

Good - scope the wrapper to containers whose contents actually change:

```jsx
const [list] = useAutoAnimate();
const [panel] = useAutoAnimate({ duration: 250 });
<div ref={list}>{items}</div>
<div ref={panel}>{expanded && <Details />}</div>
```

Bad - enabling it on the app root "so everything animates":

```jsx
const [app] = useAutoAnimate();
<div id="root" ref={app}>{routes}</div>
```

Why: motion must answer a specific change the user can see; animating wholesale DOM swaps at the root produces page-wide wobble that reads as jitter, not feedback.

Good - respect reduced motion by disabling or shortening at the single integration point:

```jsx
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const [parent] = useAutoAnimate(reduced ? { duration: 0 } : undefined);
```

Bad - a global "disable all JS animations" flag only in a hidden settings page:

```js
if (userToggledSetting) document.body.classList.add("no-anim");
```

Why: the preference must resolve at the motion's source; a manual toggle nobody can find is not a reduced-motion implementation.

Good - vanilla DOM gets the same motion language as framework code:

```js
import { autoAnimate } from "@formkit/auto-animate";
autoAnimate(document.querySelector("#feed"));
```

Bad - adding a framework dependency to animate one static list:

```js
// mounting React into a server-rendered page, for one <ul>
```

Why: the DOM-level contract means the structural-motion language can be identical on a static page and inside an app; reach for the smallest surface that provides it.

Good - the wrapper goes on the container that changes, not on each child:

```jsx
const [parent] = useAutoAnimate();
<div ref={parent}>{children}</div>
```

Bad - wiring every child individually:

```jsx
{children.map((c) => <div ref={makeRef(c)}>{c}</div>)}
```

Why: the parent observes structural changes in its subtree; per-child wiring duplicates the integration point and misses insertions it did not wrap.

### 7.4 Laws and principles it embodies

- **Motion answers action.** AutoAnimate's model is motion as the visible consequence of a state change the app already made - an item was added, removed, or moved. That is Collestro's motion law in its purest form: the animation exists because something happened.
- **Restraint by default.** Zero config means the library cannot be tuned into excess; the enforced aesthetic is short, small, and uniform. This matches Collestro's craft layer: consistency of motion reads as quality more than cleverness of motion.
- **Uniform motion is a system property.** One helper across the app produces one motion language for structural changes, exactly as one token set produces one spacing language.
- **Reduced motion stays reachable.** Because integration is one point per container, honoring the preference is a one-line branch, which embodies the law that the reduced path must be as easy to ship as the default.
- **Motion must never own state.** The library decorates changes rather than causing them, embodying the rule that motion is presentation; application state and its sources of truth remain untouched.
- **Extensibility without configuration creep.** The plugin boundary embodies the principle that defaults should be opinionated and exceptions should be explicit, opt-in modules.
- **Defaults are load-bearing design.** A library-owned default still needs an owner in the deliverable; adopting zero-config means adopting its values, and naming them is what makes the adoption deliberate rather than accidental.

### 7.5 How to apply it in a Collestro design task

Reach for AutoAnimate when the brief contains ordinary structural motion - to-do lists, notification feeds, filterable card grids, collapsible panels, tag inputs, file trees - and the team wants it consistent without a per-component design effort. It is the lowest-cost way to make a Collestro build feel finished: every list behaves identically, and nothing animates that should not.

Concretely:

- Specify it in the deliverable as a default: "structural DOM changes animate with the project's one list-motion helper; per-component custom motion is an exception that must be justified."
- Combine with the token system: even with zero config, state the effective duration and easing in the motion tokens section so QA has something to verify against.
- Scope wrappers deliberately (list containers, disclosure panels), and name the two or three places custom motion overrides the default - that short list is the fingerprint.
- Always pair with the reduced-motion decision: state what the reduced path looks like (instant, or duration-zero) at the same integration point.
- Record the library swap baseline: the duration and easing the helper ships with belong next to the tokens, so replacing the helper later preserves the motion language instead of silently changing every list.

When not to apply it: do not reach for it for choreographed sequences, scroll narratives, gesture-driven motion or staggered storytelling - that is section 2 or 3 territory; do not use it as a substitute for thinking about which changes deserve motion at all; and do not enable it globally to "add life" to a page whose visible changes are rare - motion with nothing to answer is decoration.

### 7.6 Verification and common mistakes

- Verify scoping: enumerate the wrappers in the codebase. A wrapper on the app root or on a router outlet is a defect; wrappers belong on containers whose children change.
- Verify the reduced path: with the OS preference on, list changes should still happen instantly and readably - content must never be delayed behind an animation the user asked not to see.
- Verify uniformity: sample three different lists in the build; their insert/remove/reorder motion should be indistinguishable. Drift between lists means someone hand-rolled instead of wrapping.
- Verify state ownership: the list logic must work identically with the wrapper disabled; if removing the helper breaks behavior, motion was accidentally load-bearing.
- Common mistake: expecting AutoAnimate to animate property changes (color, opacity toggles on existing elements) - its domain is position and presence; property transitions belong to CSS or the declarative library.
- Common mistake: citing the README's GIF as a spec. The GIF demonstrates capability; the actual durations and easings come from the docs site and the library's defaults, which a deliverable should state, not paraphrase.
- Verify virtualized or windowed lists: virtualization and a motion wrapper both manipulate children; their combination needs a stated policy (usually instant, no animation).
- Verify interactions with hand-written CSS transitions on the same containers; two systems transitioning the same properties fight over the same frames.
- Verify that docs-site claims are cited as docs-site claims: the README deliberately delegates usage and plugin behavior, so quotes about defaults need that source named.

## 8. storybookjs/storybook

### 8.1 What it is

Storybook's README defines it in one line: "Storybook is a frontend workshop for building UI components and pages in isolation. Thousands of teams use it for UI development, testing, and documentation." The subtitle compresses the mission: "Build, test & document components."

Facts the README states:

- Setup: `npm create storybook@latest` run at the root of an existing project - and, notably for this knowledge base, the README suggests agents be given a prompt: "Set up Storybook for me with npm create storybook@latest and follow its instructions precisely."
- An AI section: "Storybook makes building UI with agents faster, better and cheaper. Your agent reuses the components you already have, writes stories for what it builds, tests its work by running stories, and gives you a visual review to check the result."
- Agent-facing skills install with `npx storybook automigrate skills`: "Skills are short instruction files in your repository that tell your agent what to do at each step of a UI change." The agent reads skill files and then calls a `storybook tools` CLI, whose commands the README tabulates: `docs list` (all components and docs entries), `docs show` (props and usage examples of a component), `stories changed` (stories new, modified, or affected by uncommitted changes), `test run` (story tests "with accessibility checks if set up"), and `review create` (publish a review of the stories a change affects).
- An MCP addon (in the monorepo at code/addons/mcp) serves the same tools over MCP for agents that prefer MCP to CLI, and Chromatic-hosted published Storybooks expose their own MCP server at the published URL plus `/mcp`, so "teams that build with your design system reuse its components from their own repositories"; Chromatic MCP hosting is stated to be free.
- Supported frameworks are listed as a table spanning React, Next.js and multiple community frameworks; the AI features are stated to work for "React, Next, TanStack, Vue, Angular, Svelte, Web Components and multiple community frameworks".
- Contributing (from the fetched CONTRIBUTING.md): contributions via RFC for features, docs updates, new snippets, framework integrations, and addons; a "good first issue" path; a code of conduct; and a detailed monorepo map (code/ for core, addons, builders, frameworks, renderers, presets; docs/ for the documentation site; scripts/; test-storybooks/ kitchen sinks).
- The monorepo runs on a pinned Node version (.nvmrc), pnpm-style workspaces under yarn, TypeScript type-checking in CI, Vitest for unit tests, and Playwright for end-to-end tests, with dedicated sandboxes "for Bug Reproductions or experimentation".
- The contributing guide's AI policy is explicit and unusual: "Never let an LLM speak for you." "All issues and pull requests must be opened by a real person using the official templates. If AI assisted in creating a pull request, please disclose the tool used (e.g. Claude, Codex, Copilot)." Fully AI-generated PRs "will be labeled by maintainers and closed automatically after 3 days unless a real person responds", and low-value AI comments "will be hidden by the maintainers and can be subject to a ban if this becomes a spam behavior."

The agent-facing surface, as the README tabulates it:

| Command | Purpose, per the README |
|---|---|
| `storybook tools docs list` | List all components and docs entries |
| `storybook tools docs show` | Show the props and usage examples of a component |
| `storybook tools stories changed` | List the stories that are new, modified, or affected by uncommitted changes |
| `storybook tools test run` | Run story tests, with accessibility checks if set up |
| `storybook tools review create` | Publish a review of the stories that a change affects |

The README states these work for React, Next, TanStack, Vue, Angular, Svelte, Web Components and multiple community frameworks, with an MCP addon serving the same tools from a dev server, and Chromatic-hosted published Storybooks exposing their own MCP endpoint (stated to be entirely free) so teams consuming a design system can query its components from their own repositories.

Two smaller README details complete the picture. The setup section itself is written agent-first: it suggests pasting a one-line prompt ("Set up Storybook for me with npm create storybook@latest and follow its instructions precisely") into an agent, which makes the installation path a human-agent shared surface. And the contributing guide's monorepo map shows the engineering around the workshop - dedicated e2e sandboxes, kitchen-sink test storybooks, and a changelog discipline - evidence that the verification pyramid it asks of users is the one it runs on itself.

For Collestro the transferable rule is precise: attribution is not a courtesy, it is the condition of acceptance. A deliverable without a named human reviewer is not done, whatever produced it - and a skill or instruction file installed for agents is repository policy, so it is reviewed like code.

### 8.2 What it enforces

- **Components are defined by their enumerated states.** The workshop model means a component is not "done" when it renders once; it is done when every intended state exists as a story - default, variant, edge case, error, loading. The tool's whole structure (stories per component, docs generated from them) enforces the enumeration.
- **Isolation as the test environment.** Building "in isolation" with mocked "hard-to-reach edge cases" (the README's intro GIF caption) encodes the standard that UI quality is verified without requiring the whole app to run.
- **Stories are executable documentation and executable tests.** The `test run` command with "accessibility checks if set up", plus visual review via `review create`, encode the rule that the same artifact that documents a component also tests it - documentation that cannot drift.
- **Agents work through the same surface as humans.** Skills, the `storybook tools` CLI, and MCP expose component inventories, props, changed stories, tests and reviews to agents. The enforced standard: an agent's UI work is verifiable through the workshop, not just asserted in prose.
- **Human accountability is not delegable.** The contributing guide's AI policy encodes a hard line: a person opens, discloses, and stands behind every issue and PR; automation that impersonates contribution is closed and repeat offenses are banned. For a knowledge base about AI-written design work, this is the discipline's cleanest public statement.
- **Monorepo engineering hygiene.** Pinned toolchain, CI type checks, unit tests, e2e tests, visual regression via hosted review, sandboxes for reproduction - the repo itself models the verification pyramid it asks of its users.
- **Skills are configuration, not suggestions.** The README defines skills as "short instruction files in your repository"; treating them like repository code (reviewed, versioned) is what makes agent behavior auditable.
- **Publishing is part of the system.** The Chromatic MCP path means a design system's component data is an interface for other teams; a Collestro library that ships without a consumable inventory is half-built.

### 8.3 Patterns worth copying

These patterns are standard public knowledge of Storybook practice; the README does not present them as rules.

Good - enumerate the states a component can be in, including the unhappy ones:

```js
export const Default = { args: { label: "Save", enabled: true } };
export const Hover = { args: { label: "Save" }, globals: { forcedHover: true } };
export const Disabled = { args: { label: "Save", disabled: true } };
export const Loading = { args: { label: "Saving...", loading: true } };
export const LongLabel = { args: { label: "Save all changes before closing the document" } };
```

Bad - one story per component, named after the component:

```js
export const PrimaryButton = { args: { label: "Save" } };
```

Why: the single story proves the happy path renders; the state set proves the component survives real use - including the long label that breaks the layout and the loading state that designers forgot to draw.

Good - test what the story shows, including accessibility:

```js
// with the a11y addon configured, test run fails on violations
expect(await findByRole("button", { name: "Save" })).toBeEnabled();
```

Bad - treating docs pages as the verification step:

```js
// "looks right in the docs, ship it"
```

Why: rendered documentation is still untested output; the workshop's value is that the same story can be visually reviewed, tested and diffed in CI rather than eyeballed once.

Good - a motion story that pins timing and the reduced variant:

```js
export const MotionDefault = { render: () => <AnimatedPanel /> };
export const MotionReduced = { render: () => <AnimatedPanel reduced /> };
```

Bad - motion verified only by watching it once in the browser:

```js
// "the transition felt fine on my machine"
```

Why: a story per motion variant makes the reduced-motion branch a deliverable artifact that review can see, not a private belief of whoever wrote the transition.

Good - a story that proves behavior, not just appearance:

```js
export const DisabledSavesNothing = {
  args: { label: "Save", disabled: true },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button"));
    expect(canvas.queryByRole("alert")).toBeNull();
  },
};
```

Bad - a story that only renders:

```js
export const DisabledButton = { args: { label: "Save", disabled: true } };
```

Why: a rendered story documents the state; a played story verifies it - the test-run surface is what turns the inventory from a gallery into evidence.

Good - docs generated from the same stories:

```js
// autodocs: the state set is the documentation
export default { component: CouponField, tags: ["autodocs"] };
```

Bad - a hand-written usage doc that drifts from the component:

```md
<!-- docs/coupon.md, edited last quarter, describing props that no longer exist -->
```

Why: generated documentation cannot disagree with the component; hand-written docs always eventually do.

### 8.4 Laws and principles it embodies

- **A state inventory is the contract.** Storybook embodies Collestro's states-and-tokens discipline: if a state is not enumerable, it is not designed; if it is enumerable, it can be built, tested and reviewed.
- **Documentation is executable.** Docs generated from stories embody the principle that design documentation must be produced from the same source as the product, or it rots - the same Doc-Rot instinct that drives Mermaid, applied to components.
- **Verification is a pyramid.** Unit tests, a11y checks in test runs, visual review, e2e - the repo's own engineering (per its contributing guide) embodies the standard that a design deliverable is verified on multiple independent axes, not by one glance.
- **Honesty about authorship.** The AI contribution policy embodies Collestro's honest-reporting law in the sharpest available form: disclose the tool, keep a human accountable, close what no human stands behind.
- **Isolation reveals truth.** Components built in isolation expose assumptions that integrated pages hide (long labels, empty data, forced states), which is the design-review instinct behind Collestro's verification steps.
- **Reuse through published interfaces.** Chromatic-hosted MCP servers let other teams consume a design system's component data directly, embodying the principle that a design system is an interface, not a folder of files.
- **Mocking is a design act.** The README's phrase "mock hard-to-reach edge cases as stories" makes test data a designed artifact; an edge-case fixture nobody designed is how states get discovered by users instead.

### 8.5 How to apply it in a Collestro design task

Reach for Storybook when a Collestro deliverable includes a component library or a design-system slice: the workshop is where the state inventory, the token application, the motion variants and the accessibility checks become reviewable artifacts instead of prose claims.

Concretely:

- Deliver the state inventory as story names: for each component, list default, hover, focus, disabled, loading, error, empty, long-content and reduced-motion stories. The list itself is a design artifact that a reviewer can diff.
- Use the changed-stories command as a review gate: a change to shared tokens must produce a visible, reviewable set of affected stories, or the change was not understood.
- Configure accessibility checks so `test run` includes them, and report the result in the deliverable's verification section - a passing a11y check that nobody ran is a claim, not evidence.
- Adopt the attribution rule from the contributing guide in Collestro's own process: when AI assists a deliverable, disclose it; a human reviews and stands behind every artifact.
- Publish or share the workshop when other teams will consume the components, so consumers reuse rather than re-implement.
- Keep disclosure next to the artifact: an AI-assistance note belongs in the deliverable's provenance section, not only in a pull-request description, so it survives wherever the artifact travels.

When not to apply it: a one-page site with five components does not need a workshop; do not introduce Storybook as ceremony. And do not treat a Storybook as the design system itself - it is the workshop where the system is built and proven; tokens, components and decisions live in code.

### 8.6 Verification and common mistakes

- Verify story coverage against the state inventory: every state in the inventory must have a story, and every story must render without errors; a story that only exists for the happy path fails the inventory.
- Verify a11y checks actually run: the README's phrasing ("accessibility checks if set up") makes setup the deliverable's job; confirm the config exists and a run has passed or produced a triaged list.
- Verify visual review exists for the changes that matter (tokens, shared components), not just for new screens.
- Verify reduced-motion and long-content stories exist for any component whose spec mentions motion or flexible labels - these are the two states most often missing from real workshops.
- Common mistake: stories that mock everything into the happy path; the workshop's stated purpose is mocking "hard-to-reach edge cases", so an all-green workshop with no edge cases is not doing its job.
- Common mistake: letting an agent open contributions or deliverables with no human review, exactly the pattern Storybook's contributing guide prohibits for its own project. Collestro's honest-reporting law requires the same discipline: disclose the tool, keep the human accountable.
- Verify the agent surface is used for what it claims: `stories changed` before review, `test run` with a11y configured, `review create` for the visual pass - and that outputs are attached as artifacts, not summarized from memory.
- Verify skills files as code: they are instruction files in the repository, and an unreviewed instruction file is an unreviewed policy.
- Verify framework coverage before promising agent features: the README names the supported frameworks, and the deliverable should match that list against its own stack.

## 9. openpencil/openpencil

Status: UNAVAILABLE. The repository URL https://github.com/openpencil/openpencil returned HTTP 404 at fetch time on 2026-12-07, and the raw README fallbacks (raw.githubusercontent.com/openpencil/openpencil/main/README.md and .../master/README.md) also returned 404. No content could be read, so this file records no facts about the project - not its purpose, not its stack, not its design standards. Per the rules of this build, an unavailable repo gets a status line only and no speculative content. See the status table in section 11 and the notes in section 12.

## 10. VoltAgent/awesome-design

Status: UNAVAILABLE. The repository URL https://github.com/VoltAgent/awesome-design returned HTTP 404 at fetch time on 2026-12-07, and the raw README fallbacks (raw.githubusercontent.com/VoltAgent/awesome-design/main/README.md and .../master/README.md) also returned 404. No content could be read, so this file records no facts about the list, its categories, or its entries, and deliberately does not guess from the name alone. Per the rules of this build, an unavailable repo gets a status line only and no speculative content. See the status table in section 11 and the notes in section 12.

## 11. Status table

| Repo | URL | Status | Notes |
|---|---|---|---|
| motiondivision/motion | https://github.com/motiondivision/motion | FETCHED | README pulled via raw main branch. Documents the Motion library (formerly Framer Motion), its platform packages, agent-facing docs infrastructure, Motion Studio and Motion+. |
| greensock/GSAP | https://github.com/greensock/GSAP | FETCHED | README pulled via raw master branch (main returned 404). Documents the GSAP core, plugin registration, matchMedia, the Webflow-driven free-license change and React integration. |
| airbnb/lottie-web | https://github.com/airbnb/lottie-web | FETCHED | README pulled via raw master branch (main returned 404). Documents the Bodymovin export path, loadAnimation API, renderers, events, AE feature support limits and performance recommendations. |
| lucide-icons/lucide | https://github.com/lucide-icons/lucide | FETCHED | README via raw main branch, plus CONTRIBUTING.md. Documents the package matrix, the single-source-of-truth icon pipeline, the icon design guideline linkage and the brand-logo refusal policy. |
| mermaid-js/mermaid | https://github.com/mermaid-js/mermaid | FETCHED | README via raw master branch (main returned 404), tail re-read for the security section. Documents diagram-as-code positioning, feature claims, security levels and visual regression testing. |
| formkit/auto-animate | https://github.com/formkit/auto-animate | FETCHED | README via raw master branch (main returned 404). Deliberately thin; usage details live on the linked docs site, which was not fetched. |
| storybookjs/storybook | https://github.com/storybookjs/storybook | FETCHED | README via raw main branch, plus CONTRIBUTING.md. Documents the workshop positioning, agent skills and tools CLI, MCP paths, and the AI contribution policy. |
| openpencil/openpencil | https://github.com/openpencil/openpencil | UNAVAILABLE | github.com returned 404; raw README fallbacks (main, master) returned 404. No content section. |
| VoltAgent/awesome-design | https://github.com/VoltAgent/awesome-design | UNAVAILABLE | github.com returned 404; raw README fallbacks (main, master) returned 404. No content section. |

Branch notes: the task's fallback chain (main, then master) was exercised for GSAP, lottie-web, mermaid and auto-animate, all of which default to master or a non-main branch for their README. Motion, lucide and Storybook resolve on main.

## 12. What was not verified

- **Star counts, download counts and popularity claims.** The GitHub REST API rejected unauthenticated calls during the fetch window, so nothing numeric about adoption is recorded. Where a README asserts adoption (GSAP's "over 12 million sites", Storybook's "thousands of teams"), it is reported as the repo's own claim.
- **Performance claims.** Motion's "120fps, GPU-accelerated" hybrid-engine statement, its "tiny footprint", and MotionScore grading are the README's own words, not measurements taken for this file. No benchmark was run.
- **Self-reported counts.** Motion's "450+ examples" and "110+ tutorials" (with the free-versus-paid split), Lucide's "1600+ vector (svg) files", and Mermaid's "20+ Diagram Types" are the repos' own counts, current as of their READMEs on the fetch date; they change without notice.
- **License interpretation.** GSAP's licensing is reported as the README states it (standard "no charge" license, all plugins free after the Webflow acquisition). The license text itself was not read or analyzed; a deliverable that depends on license nuance should read the license.
- **Docs-site content.** AutoAnimate's usage details, plugin behavior and defaults live on its documentation site, which was linked but not fetched; sections 7.2 through 7.6 say so explicitly and rely on standard knowledge of the library's operation. Motion's docs (including reduced-motion guidance), GSAP's plugin documentation, and Mermaid's syntax reference were likewise not fetched; only the READMEs and the named contributing guides were read.
- **Behavioral claims.** No repository was cloned, built or executed. Statements like "the reduced-motion variant works" describe how the tools are designed to be used, not results observed in this environment.
- **The two unavailable repositories.** openpencil/openpencil and VoltAgent/awesome-design returned 404 at every attempted URL on the fetch date. Whether they were renamed, moved, deleted, made private, or never existed under these names could not be determined, because the API cross-check was rate-limited. The 404s are the only facts recorded, and this file deliberately does not guess what those projects are from their names.
- **Timeliness.** Every repo-derived fact is anchored to the 2026-12-07 fetch. Motion's rename notes, GSAP's license change and Storybook's AI tooling are all areas of active change; re-verify against the live repos before quoting them in anything long-lived.
## 13. Cross-repo synthesis: what these repos collectively teach

### 13.1 Three philosophies of motion

The five motion-adjacent repos in this file (Motion, GSAP, Lottie-web, AutoAnimate, and Storybook as the verification surface) represent three distinct philosophies, and a Collestro deliverable that confuses them produces the most common motion defects:

| Philosophy | Repos | Author of the motion | Typical unit | Best at |
|---|---|---|---|---|
| Declarative component motion | motiondivision/motion | The component, in code | State-to-state transitions | Hover, press, mount/unmount, layout shifts |
| Imperative timeline motion | greensock/GSAP | The designer-engineer, in sequences | Timelines and scrubbed tracks | Choreography, scroll narratives, SVG work |
| Asset-borne motion | airbnb/lottie-web | The designer, in After Effects | Exported JSON scenes | Illustrative moments, brand, empty states |
| Zero-config structural motion | formkit/auto-animate | The library, from DOM changes | Container observation | Lists, reordering, collapsible panels |

The philosophies are not competitors; they are layers. A well-specified Collestro build can use all four in one product without conflict, as long as each is assigned its layer in the deliverable: AutoAnimate owns structural DOM changes, Motion owns component interaction states, GSAP owns choreographed or scroll-driven sequences, and Lottie owns designer-authored illustration moments. The defect pattern is overlap - two systems animating the same element, or one system stretched beyond its layer (GSAP for a to-do list, Lottie for a hover state) - because overlap is where interruption bugs, double-transforms and conflicting durations live.

### 13.2 The shared performance contract

Every motion repo in this file encodes the same physical contract, from a different angle:

- Motion states it in the product: a "hybrid engine" using "native browser APIs for 120fps, GPU-accelerated animations". GPU acceleration is only real for compositor-friendly properties.
- GSAP can animate anything, which forces the discipline onto the caller: breadth of capability makes property choice a design decision, not a tool limit.
- Lottie-web states it as a recommendation section: "This is real time rendering... it always helps if you keep your AE project to what is necessary", plus node-count and mask warnings, `setQuality`, and gzip advice.
- AutoAnimate enforces it structurally: a single, default, short transition cannot be tuned into excess.
- Storybook makes it verifiable: motion variants become stories that can be reviewed and tested rather than observed once.

The synthesis is Collestro's transform-and-opacity law wearing four different uniforms. What each repo adds uniquely: Motion adds interruptibility (re-target mid-flight), GSAP adds scrubbing (position equals input), Lottie adds asset budgeting (file size, layer count, quality), and AutoAnimate adds uniformity (one motion language for structural change).

### 13.3 The shared accessibility contract

The repos converge on a three-part accessibility position that Collestro adopts wholesale:

- **A reduced branch exists as designed output.** GSAP promotes `gsap.matchMedia()` in its opening paragraph as making "responsive, accessibility-friendly animations" easy; Motion's ecosystem treats the reduced variant as a normal artifact; Lottie's player API (`goToAndStop`) makes a rest frame a one-liner; AutoAnimate's single integration point makes the reduced decision a one-line branch. None of them ships a hidden toggle as the answer.
- **Motion carries meaning to non-visual users differently.** Lottie's `rendererSettings` title and description fields put accessible naming on the asset itself; Storybook's `test run` command includes "accessibility checks if set up" - the "if set up" being the deliverable's responsibility.
- **Motion must never own truth.** AutoAnimate decorates changes rather than causing them; GSAP's cleanup hook (`useGSAP`) reverts contexts; Motion's declarative model makes the target state the truth. The shared rule: remove all motion and the interface must still work completely.

### 13.4 Icons as a governed token system

Lucide contributes the non-motion half of this file, and its discipline generalizes beyond icons:

- One source of truth (the `icons` directory of SVGs) generates every surface - framework packages, static files, the Figma plugin. Collestro's token law is the same shape: tokens are authored once; every appearance is a build product.
- A published design guideline plus editor templates plus a dedicated editor (Lucide Studio) make "consistent" checkable. The general lesson: a design standard that cannot be executed with tooling is a wish, not a standard.
- Refusals define identity: no brand logos, for legal, consistency and maintenance reasons. The general lesson for Collestro's anti-default fingerprint: a system is also defined by what it declines.
- Review-unit discipline (grouped, related icons per PR; searched-before-filed requests) treats the naming space as shared vocabulary. The general lesson: names are design material, and renaming drift is visual drift.

### 13.5 Diagrams and docs as executable artifacts

Mermaid and Storybook agree on a principle from opposite ends of the stack:

- Mermaid makes diagrams code: text definitions that diff, review and version, rendered on GitHub natively, with visual regression testing (Argos on PRs, Applitools in releases) guarding the rendered output.
- Storybook makes components their own documentation: stories that generate docs and double as tests, with changed-stories tooling and published review.

Both attack the same failure - documentation that drifts from the thing it describes. Collestro's diagramming-as-communication law inherits both halves: diagrams live in reviewable text next to what they describe, and a design deliverable's "documentation" is generated from artifacts, not written after the fact from memory.

### 13.6 Agents as first-class readers

The most striking convergence in this file is how many of these repos publish agent-facing infrastructure as a stated feature:

- Motion: an installable `/motion` skill via `npx motion-ai`, MCP servers for six named agents, an `llms.txt` indexing every docs page with paid pages honestly labeled.
- Storybook: installable skills via `npx storybook automigrate skills`, a `storybook tools` CLI (docs list, docs show, stories changed, test run, review create), an MCP addon, and free MCP hosting on published Storybooks.
- Mermaid: diagrams as text are inherently agent-writable; GitHub rendering makes agent-authored diagrams reviewable in the PR itself.

The encoded standard: if an agent cannot read the docs, query the inventory, run the tests and publish the review, the tool is not finished. Collestro inherits this directly: a design deliverable should be structured so an agent or reviewer can verify it mechanically - state inventories, token files, test runs - rather than trusting prose claims. And Storybook's contributing guide adds the boundary: agents produce, humans disclose and stand behind the work. That pairing - machine-verifiable artifacts plus human accountability - is the whole Collestro honest-reporting law, stated in someone else's README before it is stated here.

### 13.7 Restraint as a shared aesthetic

Read together, the repos converge on restraint without ever using the word as a rule:

- AutoAnimate: zero config, one default, no knobs to over-tune.
- Motion: motion vocabulary built around responses (`whileHover`, `whileTap`) and state changes, not ambient loops.
- GSAP: control precision - timelines exist to make sequences exact, which is the opposite of sprinkling movement.
- Lottie-web: the recommendations section is mostly about doing less - fewer nodes, smaller shapes, quality down when it does not show.
- Mermaid: constrained notation; expression comes from structure and labels, not styling.
- Lucide: one grid, one stroke, refusals enforced.

Collestro's motion law (motion answers action or directs attention) is the design-language version of what all six encode operationally: motion earns its place by doing a job.

### 13.8 Where the repos disagree, and how Collestro arbitrates

- **Zero-config versus full control.** AutoAnimate and Motion want the common case automatic; GSAP wants everything explicit. Collestro's arbitration: defaults for structural change, explicit specification wherever the motion is a designed moment. Both live in the same deliverable; the deliverable names which layer each rule applies to.
- **Asset motion versus coded motion.** Lottie makes designers the authors; Motion and GSAP make engineers the authors. Collestro's arbitration: authorship follows the content - illustration and brand moments are designer-authored assets with budgets and accessibility metadata; interaction and state motion is code, because it must respond to state the code owns.
- **Freedom of property versus property discipline.** GSAP can animate anything; Collestro allows transform and opacity. The arbitration is that engine breadth is a capability, not a permission; the design law binds the deliverable, not the tool.
- **Central themes versus inline styling.** Mermaid warns implicitly through its theme system; Lucide enforces guidelines; Collestro's rule follows both: identity lives in central tokens and themes, and per-instance overrides require a named reason.

## 14. Reading paths by Collestro task type

This section maps task types to reading orders through the file. Each path lists the sections to read, in order, and what to extract from each into the deliverable.

### 14.1 Micro-interaction pass (hover, press, focus, toggles)

1. Section 2 (Motion) - the declarative model and the spring discipline; extract the property allowlist and the interruption test.
2. Section 7 (AutoAnimate) - for list-like containers inside the same surfaces; extract the scoping rule.
3. Section 15 (Quick reference) - durations, spring parameters, forbidden properties.
4. Section 13.2 and 13.3 - the shared performance and accessibility contracts; extract the reduced-motion branch requirement.
Output: a motion token block (one spring, one duration scale), per-component behavior notes, and a verification list (interruption, reduced motion, exit states).

### 14.2 Landing page or scroll narrative

1. Section 3 (GSAP) - timelines, ScrollTrigger, scrub, matchMedia; extract the timeline-spec format and the reduced branch pattern.
2. Section 2 (Motion) - for component-level responses on the same page; extract the layering rule so the two systems do not overlap.
3. Section 6 (Mermaid) - for the flow diagram that explains the page's narrative stages to reviewers; extract diagram-type matching.
4. Section 13.1 and 13.8 - philosophy layering and arbitration.
Output: a storyboarded sequence (ordered steps, overlaps, scrub points), a matchMedia branch plan, and a diagram of the narrative for the brief.

### 14.3 Brand moments, empty states, success confirmations

1. Section 4 (Lottie-web) - the whole section; extract the asset contract: renderer choice, budget numbers, repeater rule, accessibility metadata, rest-frame decision.
2. Section 2 (Motion) - for the code-owned transitions surrounding the asset (entrance of the container, exit on dismiss).
3. Section 5 (Lucide) - for the icon-level moments that do not deserve a full asset.
4. Section 13.8 - the asset-versus-code arbitration.
Output: an asset spec sheet (JSON size after gzip, layer count, loop policy, duration, title and description text, poster frame) plus the code-owned wrapper behavior.

### 14.4 Icon audit

1. Section 5 (Lucide) - the whole section; extract the single-source rule, the token scale, the refusal policy, the accessibility pairs.
2. Section 16 (Glossary) - grid and stroke-width terms so the audit speaks the set's language.
3. Section 8 (Storybook) - if the audit feeds a component library; extract the state-inventory pattern for icon-containing components.
Output: an inventory of icons in use, their sources, drift findings (sizes, stroke widths, mixed sets), the replacement plan, and the icon-only-control accessibility list.

### 14.5 Diagrams for docs, RFCs and briefs

1. Section 6 (Mermaid) - the whole section; extract type-to-question matching, labeling discipline, theming rule, security posture.
2. Section 13.5 - the executable-documentation argument, for justifying diagram-as-code to stakeholders.
3. Section 12 - the versioning caveat; pin the renderer version in the deliverable.
Output: diagram sources stored as text next to the content they document, rendered once for verification, with one theme configured centrally.

### 14.6 Component library or design-system build

1. Section 8 (Storybook) - the whole section; extract the state inventory, the changed-stories review gate, the a11y-in-test-run setup, the attribution policy.
2. Section 5 (Lucide) - icon pipeline discipline as the model for token governance.
3. Section 2 or 3 (Motion or GSAP) - depending on the motion layer the system promises; extract the platform import rule or the registration contract.
4. Section 13.6 - agent-verifiable artifacts; structure the system so its own tools can verify it.
Output: a workshop with a complete state inventory per component, motion and reduced variants as stories, an a11y configuration that runs, and a contribution policy with honest attribution.

### 14.7 Performance and accessibility review

1. Section 13.2 and 13.3 - the shared contracts as the review checklist skeleton.
2. Section 4.6 (Lottie verification) - asset budgets, destroy/freecheck, payload after gzip.
3. Section 2.6 and 3.6 - interruption tests, property audits, cleanup and registration checks.
4. Section 7.6 - scoping and uniformity checks for structural motion.
5. Section 8.6 - whether the claimed verification (a11y runs, visual review) actually ran.
Output: a findings list with severities, each tied to a specific artifact (a component, an asset, a story), and a re-verification plan.

### 14.8 Agent-built UI review

1. Section 8.1 and 8.2 - the agent tooling surface (skills, tools CLI, MCP) and the human-accountability policy.
2. Section 13.6 - the agent-as-reader standard; extract the machine-verifiability requirements.
3. Section 8.6 - verification steps, especially the disclosure and human-review rules.
Output: a review protocol - stories changed, tests run with a11y, visual review published - plus an attribution note naming which parts were agent-assisted.
## 15. Quick reference: values and defaults worth reusing

Everything in this section is standard public engineering knowledge and Collestro advice, not repo-published rule values. Where a value echoes a repo's own claim, the table says so. Use these as starting points and tune per product; the point is that a deliverable states its values, not that it copies these ones.

### 15.1 Duration scale for interface motion

| Token | Value | Use | Why this size |
|---|---|---|---|
| duration-instant | 80-120ms | Color/opacity feedback on hover, focus rings | Fast enough to feel attached to the pointer |
| duration-fast | 150-200ms | Small transforms: icon shifts, chip enter | Reads as instant-but-smooth |
| duration-base | 200-300ms | Panels, menus, accordion toggles | Long enough to track, short enough to not block |
| duration-slow | 300-500ms | Large surfaces entering, page-level transitions | Justified only by distance traveled |
| duration-exit | 100-200ms | Dismissals and unmounts | Exits are acknowledgment, not performance |

Rules attached to the scale: one exit token regardless of entry size (exits are always shorter than entries); no entrance above 500ms in product UI; anything looping is a brand decision with its own review, not a token.

### 15.2 Spring starting points (Motion-style)

| Token | Stiffness | Damping | Feel | Use |
|---|---|---|---|---|
| spring-ui | 400 | 30 | Snappy, minimal overshoot | Hover, press, toggles |
| spring-enter | 260 | 24 | Slightly soft arrival | Cards, panels entering |
| spring-drag | 300 | 28 | Follows the hand | Drag handles, reorderables |
| spring-layout | 220 | 26 | Weighted, settles visibly | Layout reflows, shared elements |

Attach one interruptibility rule: every spring transition must re-target cleanly mid-flight, which is the behavior declarative engines give for free and imperative timelines must be built to provide.

### 15.3 Property allowlist and transform equivalents

| Animated property | Verdict | Replacement |
|---|---|---|
| transform (translate, scale, rotate) | Allowed | The default animation surface |
| opacity | Allowed | Fades, cross-fades, reveals |
| clip-path (simple shapes) | Allowed with care | Reveal masks; verify cost on the target devices |
| width, height | Avoid | scale for growth, max-height only for genuinely sized containers |
| top, left, right, bottom | Avoid | transform: translate |
| margin, padding | Avoid | transform on the content, or layout animation via the library's layout system |
| box-shadow | Avoid in loops | Pre-rendered pseudo-element with opacity cross-fade |
| background-position | Avoid | transform on an oversized layer |
| font-size, line-height | Avoid | scale with transform-origin, or two-layer cross-fade |

The audit rule: grep the deliverable's transition and animation declarations; every hit outside the allowlist is a finding with a required replacement or a named, justified exception.

### 15.4 Reduced-motion decision table

| Motion type | Reduced-motion behavior | Implementation surface |
|---|---|---|
| Feedback (hover, press, focus) | Keep, shorten to near-instant; color/opacity only | Media query at the token layer |
| Entrance of content | No travel; opacity-only fade or immediate | Branch at the component |
| Exit of content | Immediate removal or fast fade | Branch at the component |
| Structural list change | Duration-zero (AutoAnimate-style) or none | Branch at the wrapper |
| Scroll-driven sequences | Static composition at the equivalent scroll position | matchMedia branch (GSAP-style) |
| Designer asset (Lottie) | Rest frame via goToAndStop, or poster image | Branch at the loader |
| Ambient loops | Do not run | Gated before mount |

The table's law: the reduced path is designed, not disabled. Every row must produce something a user can still see and understand.

### 15.5 Lottie asset budget checklist

| Item | Starting budget | Notes |
|---|---|---|
| JSON size after gzip | under 100KB for a UI-scale moment; over 300KB needs justification | gzip the JSON and the player per the README's own advice |
| Duration | 1-3s for confirmations; over 5s is a scene, not a moment | Longer scenes need a skip or a rest frame |
| Loop policy | Play once with rest frame for state moments; loop only for ambient decoration with a visibility gate | Off-screen loops are defects |
| Layer/node count | Keep minimal per the README's recommendations; node-heavy scenes are a finding | Too many nodes affect performance, as the README states |
| Masks | Avoid huge shapes used to mask small areas | The README's stated performance hit |
| Renderer | svg default; canvas for large/many-layer scenes; html only for DOM interleaving | Accessibility title/desc is an svg feature |
| Accessibility | title and description via rendererSettings, or adjacent hidden text | The animation is content |
| Reduced motion | Rest frame or poster; never a frozen mid-travel frame | Author the rest pose deliberately |
| Lifecycle | destroy on unmount; freeze/unfreeze or visibility binding for long-lived pages | Playing animation off-screen is a defect |

### 15.6 Icon token block

| Token | Starting value | Notes |
|---|---|---|
| icon-source | one package, one version | Lucide per section 5 unless brand dictates otherwise |
| icon-size-sm / md / lg | 16 / 20 / 24 | Fixed steps; ad-hoc sizes are drift |
| icon-stroke | 1.75 (or the set's default) | One value globally; per-component tweaks fragment the voice |
| icon-color | inherits currentColor | Icons color with text unless status-colored deliberately |
| icon-gap | 8 with 16px icons; 10-12 with 20-24px | Optical spacing, consistent with the spacing scale |
| icon-a11y | aria-hidden when paired with text; named control when alone | The complete pairing rule from section 5.3 |
| icon-namespaces | brand/social marks excluded | Comes from a brand-asset process, not the stroke set |

### 15.7 Mermaid type-choice table

| Question to answer | Diagram type | One-line rule |
|---|---|---|
| Which path does a case take? | flowchart | Label every decision edge |
| Who talks to whom, in what order? | sequence | Show the request and the response; asymmetric arrows matter |
| What states can this thing be in? | state | One diagram per machine; mark the terminal states |
| How is data related? | erDiagram | Relationships and cardinality, not screens |
| What happens when? | gantt | Dates and dependencies, not narratives |
| How does the system evolve? | gitGraph | Branches as decisions |
| What does the team know? | mindmap | For structure of ideas, not flows |

Direction rule: LR for pipelines and comparisons, TD for decisions and hierarchies; declare it once per diagram.

### 15.8 Storybook state inventory checklist

Per component, the inventory must include a story for:

- default (the resting state)
- hover, focus, active (forced, since they cannot be hovered in a screenshot)
- disabled
- loading (if it can wait on anything)
- error (if it can fail)
- empty (if it can hold nothing)
- long-content (the longest realistic label or value)
- dense/compact (if the system has density variants)
- reduced-motion variant (if the spec mentions motion)
- dark or alternate theme (if the system has themes)

A missing state is a design gap discovered before production, which is the entire value of the inventory. The changed-stories command is the review gate: token or shared-component changes must produce a reviewable set of affected stories.

### 15.9 Forbidden moves

- Animating width, height, top, left, margin or padding in a reaction path (hover, press, typing).
- Autoplaying looping animation, in any technology, without a visibility gate and a reduced-motion branch.
- A reduced-motion implementation that is a hidden settings toggle rather than a media-query branch.
- Two motion systems owning the same element without a documented layer assignment.
- Mixing icon sets in one product without a documented brand exception.
- Inline styling of every Mermaid node instead of a central theme.
- Hand-rolled per-item timer staggering where the engine provides orchestration.
- A deliverable that claims verification (a11y runs, visual review, performance) that nobody ran.
- Quoting a repo's self-reported numbers (downloads, counts, fps claims) as verified fact.
- AI-assisted work delivered without disclosure and human review.

## 16. Glossary: terms these repos use, as they use them

Definitions are written for the Collestro context. Where a term's meaning in a specific repo differs from generic usage, the entry says which repo.

**Addon** (Storybook): a package that extends the workshop - panels, toolbar controls, test integrations. The README lists writing addons as a contribution path; in practice addons are how a11y checks and controls reach the story surface.

**animate prop** (Motion): the declarative destination-state description on a motion component. The value is the truth; the engine finds the path to it. Retargeting mid-flight is the defining behavior.

**Bodymovin** (Lottie-web): the After Effects extension that exports compositions as JSON for the Lottie players. The README's install instructions treat it as the production path from AE to web.

**Diagram-as-code** (Mermaid, this file's term): representing a diagram as a text source that diffs and reviews like code, with the rendered image as a build product. Mermaid's "Version-Control Friendly" feature claim is this idea in its words.

**Doc-Rot** (Mermaid): the README's name for the catch-22 that documentation needs maintenance time but pays for itself only when maintained - which is why diagrams must live where maintenance happens.

**Easing** (GSAP, Motion): the curve that maps time to progress. GSAP ships an ease catalog and an Ease Visualizer; Motion pairs springs with easing functions. Collestro's rule: few eases, named as tokens.

**FLIP** (GSAP, Motion ecosystems): First-Last-Invert-Play - measure an element's position change, invert it with a transform, then play to zero. The technique behind layout animations without animating layout properties. GSAP ships it as the Flip plugin.

**freeze / unfreeze** (Lottie-web): global player methods that stop and resume all animation clocks. The correct tool for long-lived pages with many players.

**gsap.matchMedia()** (GSAP): scoped animation contexts tied to media queries, with automatic setup and cleanup per query. The README's stated route to "responsive, accessibility-friendly animations" - the reduced-motion branch mechanism.

**Hybrid engine** (Motion): the README's name for combining JavaScript orchestration with native browser APIs (WAAPI-class) to reach GPU-accelerated animation. Its performance claim rests on this architecture.

**Icon grid** (Lucide): the underlying geometry an icon set is drawn on, enforced by the set's design guidelines and editor templates. The grid is why icons from one set align and icons from mixed sets do not.

**layout transition** (Motion): animation between two DOM layouts handled by the engine via transform corrections (FLIP-class), instead of the developer animating layout properties. The README's "layout transitions" batteries-included item.

**loadAnimation** (Lottie-web): the player's factory method: container, renderer, loop, autoplay, and animationData or path. Returns the instance that owns playback controls and lifecycle.

**matchMedia** - see gsap.matchMedia().

**MCP server** (Motion, Storybook): a machine-facing service exposing docs, component inventories, tests and reviews to coding agents. Motion's searches docs and examples; Storybook's serves the workshop's tools, including on published Storybooks via Chromatic.

**Renderer** (Lottie-web): the drawing backend per animation instance: svg (DOM-based, supports accessibility title/description), canvas (2d context, caller clears), html (real DOM layers). A per-asset design decision, not a preference.

**Repeaters** (Lottie-web): an After Effects feature whose exported JSON must be deep-cloned when the same animationData feeds multiple instances, per the README's twice-stated warning with linked issues.

**Rest frame** (this file's term for the Lottie practice): the deliberately authored still pose a reduced-motion user or poster image sees, produced with goToAndStop or a snapshot. Not "paused anywhere" - a designed end state.

**Sandboxed rendering** (Mermaid): the README's "extra level of security" - rendering user-supplied diagram text in a sandboxed iframe so embedded scripts cannot execute, at the stated cost of blocking some interactive functionality.

**Scrub** (GSAP): binding animation progress to input position (typically scroll), so the animation is reversible and input-driven. The defining feature of scroll narratives that feel physical rather than triggered.

**Skill** (Motion, Storybook): an installable instruction file set that teaches coding agents how to work with the tool. Motion distributes one via npx motion-ai; Storybook installs theirs via npx storybook automigrate skills and pairs them with a CLI.

**Spring** (Motion): a physics-based transition defined by stiffness and damping rather than duration. Interruptible by construction; the honest default for interaction-driven motion.

**Stagger** (Motion, GSAP): sequencing a group's transitions with fixed offsets so a list arrives as a wave. Both engines provide it as an orchestration primitive; hand-rolled timers are the anti-pattern.

**Story** (Storybook): one rendered state of a component with defined inputs and environment. The unit of documentation, testing and review; the state inventory is a set of stories.

**stroke width** (Lucide): the line weight that defines a stroke-based icon set's voice. One global value is the discipline; mixed widths read as different handwriting.

**Timeline** (GSAP): the sequencing container that owns ordered tweens, overlaps and labels. One timeline per designed sequence is the ownership rule that makes sequences cancellable.

**transform/opacity only** (Collestro law, backed by all motion repos): animation restricted to compositor-friendly properties so motion never triggers layout or paint storms. The property allowlist in section 15.3 is its operational form.

**Variant** (Motion): a named animation state (targets plus transition) that components switch between declaratively. The bridge between a design state diagram and motion code.

**Visual regression testing** (Mermaid, Storybook): comparing rendered output against reviewed baselines. Mermaid runs it via Argos on PRs and Applitools in releases; Storybook's ecosystem publishes visual review. The acceptance bar for "it renders".

**Workshop** (Storybook): the README's own word for the tool - a place to build UI components and pages in isolation, with their states, tests and documentation around them, before integration.

**Zero-config** (AutoAnimate): the design stance that common motion should need no parameters. The library's single-line integration is the stance made concrete.
## 17. Revision record and self-verification

### 17.1 Build log

The file was written by appending heredoc chunks, with a line count verified after every chunk:

| Order | Chunk | Content | Lines after chunk |
|---|---|---|---|
| 1 | A | Title, intro, table of contents, section 1, section 2 (Motion), section 3 (GSAP) | 315 |
| 2 | B | Section 4 (lottie-web), section 5 (lucide), section 6 (mermaid) | 675 |
| 3 | C | Section 7 (auto-animate), section 8 (storybook), sections 9-10 (unavailable), section 11 (status table), section 12 (not verified) | 939 |
| 4 | D | Section 13 (cross-repo synthesis), section 14 (reading paths) | 1087 |
| 5 | E | Section 15 (quick reference), section 16 (glossary) | 1279 |
| 6 | F | Sections 17 (this section), 18 (worked example) and 19 (further reading) | 1434 |
| 7 | G | Sections 20 (anti-pattern gallery) and 21 (decision guides) | 1590 |
| 8 | H | Sections 22 (law mapping), 23 (memory anchors), 24 (final status) | 1692 |
| 9 | I | Sections 25 (source inventory), 26 (deliverable crosswalk), 27 (quality bar) | 1795 |
| 10 | J | Sections 28 (self-test), 29 (prompt snippets) | 1917 |
| 11 | K | Sections 30 (maintenance map), 31 (end-of-file statement) | 1959 |
| 12 | L | Sections 32 (confused pairs), 33 (ten-line summary) | 1995 |
| 13 | M | Section 34 (colophon) | 2002 |
| 14 | Edit | Table of contents synced with the final section list | 2019 |
| 15 | Cleanup | Six optional draft tail sections (deliverable crosswalk, self-test, per-section maintenance map, end-of-file statement, confused pairs, ten-line summary) removed so the seven repo sections could be grown to their target size; remaining tail sections renumbered (quality bar to 26, prompt snippets to 27, colophon to 28) and cross-references updated | 1860 |

The draft's total line budget sat in the tail sections while the repo sections ran short of their per-section targets, so the cleanup pass traded breadth in the tail for depth where the task requires it (sections N.1 through N.6 per repo). The depth additions were made section by section with verified counts, and the final line count is recorded in the colophon.

Fetch notes recorded during the build: motion, lucide and Storybook resolve with main-branch READMEs; GSAP, lottie-web, mermaid and auto-animate required the master-branch fallback; openpencil/openpencil and VoltAgent/awesome-design returned 404 on every attempted URL (github.com page, raw main, raw master). Supplementary fetches: lucide CONTRIBUTING.md, Storybook CONTRIBUTING.md, and the tail of the mermaid README for its security section.

### 17.2 Checks performed before marking this file complete

- Line count verified with `wc -l` after every appended chunk, as logged above.
- Code fences balanced: the file's total count of fence markers is even, and each annotated example opens and closes within its own subsection.
- ASCII-only content: no emojis, no en-dashes, no curly quotes, no non-ASCII characters anywhere in the file (checked with a non-ASCII grep after the final chunk).
- No star counts, download counts or API-derived statistics anywhere, consistent with the rate-limited-API note in the intro.
- Repo-derived statements in sections N.1 and N.2 are traceable to fetched content (README or contributing guide) and attributed inline; standard-knowledge statements in N.3 through N.6 are never phrased as "the repo says".
- Self-reported numbers ("450+ examples", "1600+ icons", "20+ diagram types", "over 12 million sites", "120fps") appear only as attributed claims, and section 12 lists them collectively as unverified.
- Anchor links in the table of contents match the heading slugs (lowercased, punctuation stripped, slashes removed, spaces as hyphens).
- No paragraphs duplicated from the sibling source files; this file's prose was written fresh for its scope.
- The two unavailable repositories carry status lines only, with no invented facts, no guessed purpose, and no name-derived speculation.

### 17.3 Known limitations of this file

- Repo-derived facts are anchored to 2026-12-07; the motion libraries in particular are in active evolution (Motion's rename and agent tooling, GSAP's licensing change, Storybook's AI features), so quotes should be re-verified before reuse in long-lived documents.
- Only READMEs and two contributing guides were fetched; official documentation sites (motion.dev, gsap.com docs, airbnb.io/lottie, lucide.dev, mermaid.js.org, auto-animate.formkit.com, storybook.js.org) were not fetched, and statements that depend on them are labeled as standard knowledge rather than repo-derived.
- The GitHub REST API answered every metadata request with a rate-limit rejection instead of repository data, so the reason for the two unavailable repositories' 404s (rename, move, deletion, privatization, or nonexistence) is unknown.
- Performance values in section 15 are starting points, not measured results; no benchmark was run for this file.
- The file deliberately does not rank the repos or recommend one motion engine over another; layer assignment (section 13.8) is the recommendation it does make.

## 18. Worked example: one brief through the motion, icon and tooling layer

This section shows the file's rules applied end-to-end on a representative brief, so the difference between "read the sources" and "apply the sources" is visible. The brief: a checkout flow redesign with a filterable order-history list, an empty cart state, a payment-success moment, and an RFC that must explain the flow to stakeholders. The stack: React.

### 18.1 The brief decomposed into layers

| Piece of the brief | Layer | Owner from this file |
|---|---|---|
| Button, input and link feedback (hover, press, focus) | Component interaction motion | Section 2 (Motion) |
| Order-history list: add filter, remove item, reorder | Structural DOM motion | Section 7 (AutoAnimate) |
| Empty-cart illustration, payment-success moment | Designer-authored asset | Section 4 (Lottie-web) |
| All interface icons across the flow | Icon system | Section 5 (Lucide) |
| The RFC's flow diagram | Diagram-as-code | Section 6 (Mermaid) |
| State completeness for the new checkout components | Verification surface | Section 8 (Storybook) |
| Nothing in the brief | Scroll choreography | Section 3 (GSAP): not needed, do not add it |

The last row is the discipline: the brief contains no scroll narrative, so GSAP does not enter the build. Choosing not to include an engine is part of the layering decision, and the deliverable says so explicitly so nobody "helpfully" adds one later.

### 18.2 The motion token block

One block, stated in the deliverable before any component work:

- spring-ui: stiffness 400, damping 30 - hover, press, toggles (transform and opacity only).
- duration-base: 220ms - panel and drawer entrances.
- duration-exit: 140ms - all dismissals.
- Structural list motion: AutoAnimate defaults, scoped to the order-history list and the filter results container.
- Reduced-motion branch: every rule above collapses to opacity-only or duration-zero, implemented at the token and wrapper layer, not per component.

The deliverable names the two motion systems and their boundary: Motion owns component states; AutoAnimate owns structural changes to the two list containers. Any element animated by both is a defect found in review.

### 18.3 The empty cart and success moment as assets

The empty-cart illustration and the payment-success animation are authored in After Effects and shipped as Lottie JSON, with a spec sheet in the deliverable:

- Renderer: svg, because both are UI-scale and need the accessibility title/description hook.
- Budget: JSON under 100KB gzipped each; the success animation under 2 seconds, play-once with an authored rest frame; the empty-cart illustration play-once, no loop.
- Accessibility: rendererSettings title ("Your cart is empty") and description ("An illustration of an empty shopping cart; add items to continue shopping"), matching adjacent text.
- Reduced motion: the rest frame produced by goToAndStop at the authored end pose, or the SVG poster snapshot; never a frozen mid-travel frame.
- Lifecycle: loadAnimation on visibility, pause when off-screen, destroy on unmount; the repeater deep-clone rule checked because the success animation uses one.

The asset spec is a design artifact: it is reviewed like a token file, and the AE project itself is in scope for review (layer count, mask usage) because the README's own recommendations make project structure a performance factor.

### 18.4 The icon pass

- Source: lucide-react, one version, declared in the deliverable.
- Tokens: sizes 16/20/24; stroke 1.75 globally; color inherits currentColor.
- Audit result recorded: 14 icons used across the flow; two icon-only controls (remove item, apply coupon) get aria-labels; all paired icons get aria-hidden.
- Boundary recorded: the payment-method marks (card brands) come from the brand-asset process, not from the stroke set - the section 5 refusal policy applied at the design level.

### 18.5 The RFC diagram

The flow explanation ships as a Mermaid flowchart stored as text in the RFC:

- Type: flowchart, LR, because the question is "which path does a case take".
- Every decision edge labeled (valid, declined, expired, retry).
- Theme configured centrally in the docs build; no inline node styling.
- Rendered once for verification before the RFC is circulated, and the renderer version pinned in the RFC's front matter.

If the RFC also needs to explain the client-service conversation during payment, that becomes a separate sequence diagram, not a second flowchart - the type-choice table from section 15.7 is the arbiter.

### 18.6 The workshop

The new checkout components land in Storybook with a state inventory per component:

- Button: default, hover, focus, active, disabled, loading, long-content, reduced-motion.
- Coupon field: default, error (invalid code), loading (checking), success, long-content.
- Order-history list: default, filtered, empty, single item, many items, reduced-motion.
- Payment-success: default, reduced-motion rest frame.

Configuration notes: a11y checks enabled so `test run` includes them; the changed-stories command used as the review gate when the motion tokens change; attribution in the PR description disclosing AI assistance where it occurred, with a human reviewer standing behind the change - the Storybook contributing guide's policy adopted as the project's own.

### 18.7 The verification pass

| Check | Method | Source |
|---|---|---|
| Interruption | Trigger hover, reverse mid-flight, watch for stutter | Section 2.6 |
| Property audit | Grep transitions for non-allowlisted properties | Section 15.3 |
| Reduced motion | OS preference on; every rule produces a designed still or opacity-only path | Section 15.4 |
| Asset budgets | Gzip both JSONs, count layers, verify rest frames | Section 15.5 |
| Icon audit | One package, token sizes, accessibility pairs | Section 15.6 |
| Diagram render | Paste sources into a renderer, check labels and direction | Section 6.6 |
| Workshop coverage | Inventory against stories; a11y run executed and attached | Section 15.8 |

The deliverable's verification section reports results per check with the artifact each result is tied to - a failing check is reported as a finding, not softened into a caveat. That is the honest-reporting law the same way Storybook's contributing guide states it: the work is only as done as what a human can stand behind.

## 19. Further reading and how to refresh this file

### 19.1 Where to go next per repo

The READMEs fetched for this file are entry points; each project's full documentation lives on its own site and was not fetched for this build. The pointers below are where a Collestro task should go when it needs depth this file does not carry:

- Motion: motion.dev for the React, JavaScript and Vue docs, the example library (partly paid, per the README), and the llms.txt index when an agent needs current docs.
- GSAP: gsap.com/docs for plugin documentation (ScrollTrigger, Flip, Observer and the rest), the Ease Visualizer for easing selection, and the cheat sheet for quick recall.
- Lottie-web: airbnb.io/lottie for the full player documentation, the composition-settings wiki page for export options, and the linked issue threads for repeater and Safari-mask behavior.
- Lucide: lucide.dev for per-package guides and the icon design guideline; the contributing guide's editor templates when authoring new icons in the set's style.
- Mermaid: mermaid.js.org for the syntax reference and configuration docs, mermaid.live for prototyping, and the security section of the README (quoted in section 6.1) whenever user-authored diagrams are rendered.
- AutoAnimate: auto-animate.formkit.com for usage, examples and plugin instructions - the README delegates all of it there.
- Storybook: storybook.js.org/docs for story format, testing and addon docs; the contributing guide for the monorepo's engineering practices; the AI docs pages for the skills and tools surface.

Treat these sites as the source of truth for behavior, and this file as the record of what the repositories claimed and encoded on the fetch date.

### 19.2 How to refresh this file

A refresh pass should, in order:

1. Re-run the URL status check for all nine repositories (github.com page, raw main, raw master), updating the status table and the unavailable-repo status lines first.
2. Re-fetch each README and diff the repo-derived statements in sections N.1 and N.2 against the new text; the rename notes (Motion), the license history (GSAP) and the AI tooling (Motion, Storybook) are the highest-churn areas.
3. Re-check every self-reported number against the repo's own current claims, and update the "as of" framing in section 12.
4. Leave sections 13 through 16 (synthesis, reading paths, quick reference, glossary) untouched unless a repo's architecture changed; they are analysis, not quotes.
5. Re-run the checks in section 17.2 and append a line to the build log in 17.1 noting the refresh date and what changed.

### 19.3 What belongs in this file versus the sibling files

- This file: motion engines, animation asset formats, icon systems, diagram languages, component workshops - the tools and assets a design implementation is made of, and the discipline each encodes.
- `design-skill-repos.md`: agent-facing skill repositories - prompt files, checklists, gate workflows - that teach design process rather than ship design material.
- `component-library-repos.md`: component and headless-UI repositories - ready-made state and token discipline for UI structure.
- A rule of thumb: if the question is "how should this move, which icon, how to explain the structure, how to prove the states", this file. If the question is "which existing component kit or skill teaches the process", the siblings.
## 20. Anti-pattern gallery: failures these sources help prevent

Each entry names a failure seen in real builds, shows the shape of the defect, and points at the section whose rule prevents it. The examples are synthetic standard-knowledge illustrations, not quotes from the repos.

### 20.1 The wobbly page

Defect: a zero-config motion wrapper placed on the application root, so every route change, data refresh and dynamic import triggers a page-wide settle animation. The interface reads as unstable; users perceive lag that is not there.

```jsx
// the defect: motion with nothing specific to answer
const [root] = useAutoAnimate();
<div id="app" ref={root}>{page}</div>
```

Fix: scope wrappers to containers whose children demonstrably change (lists, feeds, disclosure panels); leave the root static. Rule source: sections 7.3 and 7.6.

### 20.2 The laggy hover

Defect: hover feedback implemented by animating width, padding or margins. Every frame of the transition forces layout; on a long page the pointer feels detached from the interface.

```css
/* the defect */
.card:hover { width: 340px; padding: 24px; transition: width 200ms, padding 200ms; }
```

Fix: transform-based growth (scale, translate) or a pre-sized variant swap with opacity cross-fade. Rule source: sections 2.3 and 15.3.

### 20.3 The zombie animation

Defect: a Lottie player mounted at page load with autoplay and an infinite loop, never paused when scrolled away and never destroyed on unmount. The main thread spends frames animating something nobody sees; navigating back duplicates players.

```js
// the defect
lottie.loadAnimation({ container: el, loop: true, autoplay: true, path: "banner.json" });
```

Fix: visibility-gated play/pause, destroy on unmount, freeze for long-lived pages. Rule source: sections 4.3, 4.6 and 15.5.

### 20.4 The icon scrapbook

Defect: four icon sources in one product - a framework package, a copied SVG from a blog, a designer's one-off export, and a leftover from a previous set. Stroke weights differ, grids differ, and the toolbar looks hand-made in the wrong way.

```jsx
// the defect: three voices in one row
import { Search } from "lucide-react";
import Menu from "./assets/menu-from-blog.svg";
import Close from "old-set/close";
```

Fix: one package, one version, token sizes and stroke; strays replaced or deliberately vendored with a written exception. Rule source: sections 5.3, 5.6 and 15.6.

### 20.5 The Rorschach diagram

Defect: an architecture diagram with unlabeled arrows and cryptic node names, shared as a screenshot from a drawing tool, already stale relative to the code it claims to describe.

```
// the defect: no labels, no direction, no home in the repo
flowchart TD
  A --> B
  B --> C
```

Fix: diagram-as-code with labeled decision edges, stored next to what it documents, rendered and reviewed like code. Rule source: sections 6.3, 6.5 and 13.5.

### 20.6 The half workshop

Defect: a Storybook with one story per component, all green, presented as verification. The loading, error, empty, long-content and disabled states exist only in production incidents.

```js
// the defect: the happy path is not a state inventory
export const Card = { args: { title: "Nice product", price: "$10" } };
```

Fix: the full inventory from section 15.8, including forced hover/focus and the reduced-motion variant; a11y checks configured so the test run has teeth. Rule source: sections 8.3, 8.6 and 15.8.

### 20.7 The unowned tween

Defect: GSAP tweens created in a component effect with no plugin registration and no cleanup. The scroll animation silently never runs (unregistered plugin), or runs and keeps writing to nodes after navigation (leaked tween).

```js
// the defect: twice - no registerPlugin, no cleanup
useEffect(() => {
  gsap.to(".hero", { opacity: 1, scrollTrigger: { trigger: ".hero" } });
}, []);
```

Fix: registerPlugin at the entry point, useGSAP or a manual kill-and-revert cleanup, matchMedia branches for the reduced path. Rule source: sections 3.3 and 3.6.

### 20.8 The silent cartoon

Defect: a meaningful animation (an error illustration, a data story) rendered with no accessible name, so screen-reader users get an unlabeled region or nothing at all.

```html
<!-- the defect: content with no voice -->
<div id="error-anim"></div>
```

Fix: rendererSettings title and description for svg players, or adjacent visually-hidden text; the reduced path shows the same meaning as a still. Rule source: sections 4.3 and 15.5.

### 20.9 The two-owner element

Defect: an element animated by two systems - the declarative library animates its entrance while a scroll script also transforms it. The result is fought-over transforms: jitter, snap-backs, or a transition that only completes when timing cooperates.

Fix: the layer assignment from section 13.8 - one owner per element, stated in the deliverable; the second system is removed or the element is split into a wrapper (owner A) and inner element (owner B).

### 20.10 The impersonated review

Defect: a change set delivered with "tests pass and design reviewed" claims, where the tests were never run and the review was agent-generated prose. Nothing fails immediately; the debt appears as production defects and as loss of trust in every future claim.

Fix: verification artifacts attached (test output, a11y run, published visual review), AI assistance disclosed, a human reviewer named. Rule source: sections 8.2, 8.6 and 13.6.

## 21. Decision guides

### 21.1 Should this thing be animated at all?

Ask, in order:

1. Did something happen the user caused, or does something need attention that the user would otherwise miss? If neither, do not animate. Motion answers action or directs attention; decoration fails both tests.
2. Is the change visible in place (opacity, transform) or does it require layout? If it requires layout, either use a library layout system or do not animate it.
3. Would a user with reduced motion still complete the task instantly? If the animated path is the only path, the design is wrong before any code exists.
4. Does it run more than a few times per session? Repeated identical motion reads as noise; consider dropping the entrance after first run.
5. Is there a budget? If the motion costs (payload, frames, attention) more than the information it adds, cut it.

### 21.2 Which motion layer owns this element?

- The element is a component with interaction states (hover, press, focus, disabled): declarative component motion (section 2).
- The element is inside a container whose children are inserted, removed or reordered by app state: structural motion wrapper (section 7).
- The element participates in a multi-step, scroll-driven or path-based sequence: imperative timeline engine (section 3), with matchMedia branches.
- The element is an illustration, brand moment or celebration authored by a designer: asset-borne motion (section 4), with the asset spec sheet.
- The element needs none of these: CSS transitions on transform/opacity are enough; do not add a library for one transition.

One element, one owner. If two layers genuinely meet (a list item that is both reordered and hover-animated), split ownership by wrapping: the wrapper's container answers structure, the item answers interaction.

### 21.3 Is a diagram needed, and which one?

1. Would a sentence do? Then write the sentence; a diagram that encodes one line is noise.
2. Does the reader need to see branching, sequence, states or relationships to follow the text? Then pick by question (section 15.7): flowchart for paths, sequence for conversations, state for machines, ER for data.
3. Will the diagram change with the code? Then it must be text, in the repo, next to what it describes (section 6.2).
4. Will untrusted people author the text? Then sanitization and the sandboxed rendering decision are made before the first render (section 6.2).
5. Does the diagram carry brand-critical visual craft? Then it is an illustration asset, produced by the design process, not diagram-as-code - and it accepts that it will rot faster.

### 21.4 Icon decision: use, extend, or except?

1. Does the concept exist in the set? Search first; the answer is almost always yes. Use it with the token sizes and stroke.
2. Does the concept not exist? Name the gap in the deliverable; either propose it upstream with the design guideline, or vendor one temporary SVG with a dated exception note. Never edit a copied icon's paths silently.
3. Is the mark a brand, social or payment logo? It never comes from the stroke set; it comes from the brand-asset process (section 5.1's refusal policy applied at project level).
4. Is the icon decorative or meaningful? Decorative: aria-hidden. Meaningful and alone: the control gets the accessible name. Meaningful and paired with text: aria-hidden on the icon.
5. Does the product need a filled or pictorial style the set does not offer? That is a different system decision; do not mix styles within the same interface.

### 21.5 Does this project need a workshop?

1. More than a handful of components with shared tokens? Yes.
2. Do multiple teams or an agent consume the components? Yes - and publish the workshop so consumers reuse rather than re-implement (section 8.1).
3. One page, five components, one team? Probably not; the state inventory can live as a checklist without the tooling.
4. Any component with motion or a11y claims? Then the workshop earns its keep immediately: motion variants and a11y checks become runnable artifacts instead of prose (sections 8.2 and 8.5).
5. Whatever the answer, the state inventory itself is mandatory in every Collestro deliverable; only its home (workshop or document) is negotiable.
## 22. Mapping to the Collestro design laws

This section states, law by law, which repo practices back each Collestro law and where the file operationalizes them. The laws are Collestro's; the backing is what the fetched repos encode.

### 22.1 Law: motion answers action or directs attention

| Source | Practice that backs the law | Where in this file |
|---|---|---|
| Motion | The vocabulary is response-shaped: whileHover, whileTap, animate on state | 2.1, 2.4 |
| GSAP | ScrollTrigger ties motion to the reader's own input; timelines exist for designed sequences | 3.1, 3.4 |
| Lottie-web | Best-fit uses are confirmations and signposts; the cost model punishes ambient excess | 4.1, 4.4 |
| AutoAnimate | Motion is the visible consequence of a state change, nothing else | 7.2, 7.4 |
| Mermaid | Not motion, but the same restraint: expression through structure, not ornament | 13.7 |

Operational form: the five-question test in section 21.1, and the layer assignment in 21.2.

### 22.2 Law: transform and opacity only

| Source | Practice that backs the law | Where in this file |
|---|---|---|
| Motion | The GPU-accelerated hybrid-engine claim presumes compositor-friendly properties | 2.2, 13.2 |
| GSAP | Can animate anything, so property discipline must come from the deliverable | 3.4, 13.8 |
| Lottie-web | Its recommendations are a node-and-shape budget for real-time rendering | 4.2, 15.5 |
| AutoAnimate | Structural motion without layout-property animation as the default | 7.2 |
| Storybook | Motion variants as stories make property choices reviewable | 8.3, 13.2 |

Operational form: the property allowlist and transform equivalents in section 15.3, and the audit step in 14.7.

### 22.3 Law: reduced motion is a designed path

| Source | Practice that backs the law | Where in this file |
|---|---|---|
| GSAP | gsap.matchMedia() promoted in the README's opening paragraph as the accessibility route | 3.1, 3.3 |
| Motion | The reduced variant is authored alongside the default, never after | 2.3, 2.4 |
| Lottie-web | goToAndStop and poster snapshots make a designed rest frame cheap | 4.3, 15.4 |
| AutoAnimate | One integration point means the reduced decision is one line at the source | 7.3, 7.4 |
| Storybook | A reduced-motion story makes the branch a reviewable artifact | 8.3, 15.8 |

Operational form: the reduced-motion decision table in section 15.4, with the rule that the reduced path is designed, not disabled.

### 22.4 Law: icon consistency is a system property

| Source | Practice that backs the law | Where in this file |
|---|---|---|
| Lucide | One source of truth generates every surface; drift is structurally impossible | 5.1, 5.2 |
| Lucide | Published guidelines, templates and a dedicated editor make consistency checkable | 5.1, 5.4 |
| Lucide | The brand-logo refusal defines the set's identity by what it excludes | 5.1, 5.4 |
| Storybook | Icon-containing components get state inventories, so icon misuse is visible in review | 8.5 |
| Mermaid | The same instinct in another medium: constrained vocabulary over freeform styling | 13.7 |

Operational form: the icon token block in section 15.6 and the audit path in 14.4.

### 22.5 Law: diagramming as communication

| Source | Practice that backs the law | Where in this file |
|---|---|---|
| Mermaid | Doc-Rot framing: a diagram that cannot be maintained stops communicating | 6.1, 6.4 |
| Mermaid | Text source beside the code, rendered and reviewed; visual regression on PRs | 6.1, 6.2 |
| Mermaid | Security posture for user-authored input is part of rendering | 6.1, 6.5 |
| Storybook | The same anti-drift principle for components: docs generated from stories | 8.2, 13.5 |
| Lucide | Naming discipline as shared vocabulary - the communication substrate | 5.4 |

Operational form: the type-choice table in section 15.7 and the diagram decisions in 21.3.

### 22.6 Law: honest reporting

| Source | Practice that backs the law | Where in this file |
|---|---|---|
| Storybook | "Never let an LLM speak for you": disclosure required, AI-only PRs closed, humans accountable | 8.1, 8.2, 13.6 |
| Motion | Paid content labeled inside the machine-readable docs index | 2.1, 2.2 |
| Lottie-web | Explicit "not supported" list rather than silent failure | 4.1, 4.4 |
| Mermaid | Honest trade-offs stated: sandboxing blocks interactivity along with exploits | 6.1, 6.4 |
| GSAP | License situation stated plainly, with history, in the README | 3.1, 12 |
| This file | No star counts; self-reported numbers attributed as claims | 1.3, 12 |

Operational form: the verification-pass reporting in section 18.7 and the forbidden move in 15.9.

## 23. Memory anchors: each repo in one paragraph

Compressed recall versions of sections 2 through 8, for quick reference during a task. Each is a restatement of that repo's section, not new claims.

- **Motion (motiondivision/motion)**: the declarative, per-platform animation library - one import surface per stack (motion/react, motion, motion-v), destination-state motion with springs, gestures, layout transitions and scroll effects; a hybrid engine whose performance claim presumes compositor-friendly properties; and the most developed agent-facing docs surface in the group (skill installer, MCP server, llms.txt with honest paid labels). Reach for it for component interaction motion; verify imports, interruption and the reduced branch.

- **GSAP (greensock/GSAP)**: the framework-agnostic imperative engine - zero dependencies, a high-speed property manipulator that will animate anything, timeline-first sequencing, plugin registration, scrubbed scroll work via ScrollTrigger, and matchMedia for responsive and reduced branches; formerly paid plugins now free after the Webflow acquisition, per its README. Reach for it for choreography and scroll narratives; verify registration, cleanup and scrub direction.

- **Lottie-web (airbnb/lottie-web)**: the player for designer-authored motion - After Effects compositions exported by Bodymovin as JSON, rendered in real time via svg, canvas or html renderers, with an explicit capability boundary, a performance recommendations section, accessibility title/description hooks and lifecycle controls (destroy, freeze, setQuality). Reach for it for illustrative moments with a spec sheet; verify budgets, rest frames and repeater cloning.

- **Lucide (lucide-icons/lucide)**: the consistency discipline of icon systems - one SVG source of truth generated into packages for every framework and design tool, a published design guideline with editor support, grouped review discipline, and a stated refusal of brand logos for legal, consistency and maintenance reasons. Reach for it as the default interface icon source; verify single-source, token sizes, stroke and accessibility pairs.

- **Mermaid (mermaid-js/mermaid)**: diagram-as-code - Markdown-inspired text rendered to diagrams, positioned as the cure for Doc-Rot, GitHub-native, themeable, with a stated security posture (sanitization plus sandboxed rendering) and visual regression on PRs and releases. Reach for it for structural diagrams in docs and RFCs; verify the render, the labels, the direction and the security decision.

- **AutoAnimate (formkit/auto-animate)**: the zero-config stance - one-line, one-point integration that animates structural DOM changes (insert, remove, reorder) identically across frameworks, with plugins instead of config knobs. Reach for it for list and disclosure motion; verify scoping, uniformity and the reduced path at the wrapper.

- **Storybook (storybookjs/storybook)**: the verification surface - a frontend workshop where components are built in isolation, states are enumerated as stories, docs and tests are generated from the same source, agents work through skills, a CLI and MCP, and the contributing guide states the discipline this file's own law echoes: never let an LLM speak for you. Reach for it for state inventories, a11y runs and visual review; verify coverage, not claims.

## 24. Final status and completion notes

- File purpose: the motion, icon and tooling reference layer of the Collestro design skill's source library, complementing the design-skill and component-library source files.
- Repos assigned: nine. Fetched with content: seven (motiondivision/motion, greensock/GSAP, airbnb/lottie-web, lucide-icons/lucide, mermaid-js/mermaid, formkit/auto-animate, storybookjs/storybook). Unavailable, status only: openpencil/openpencil, VoltAgent/awesome-design.
- Fetch date: 2026-12-07. Method and limitations: sections 1.6 and 12.
- Structure: sections 1 through 28; sections 2 through 10 cover the repos in the assigned order, 11 and 12 are the required status table and unverified list, and 13 through 28 carry the synthesis, reading paths, quick reference, glossary, revision record, worked example, further reading, anti-patterns, decision guides, law mapping, memory anchors, final status, source inventory, quality bar, prompt snippets and colophon that the sibling source file's structure models.
- Every repo-derived claim is attributable to fetched content; every self-reported number is labeled as a claim; no star counts appear; the two unavailable repositories carry no invented content.
## 25. Appendix: fetched-source inventory

This appendix records exactly what was fetched per repository, so a reader can reproduce the evidence base. Sizes are approximate and describe what was read for this file, not the repositories' full contents.

| Repo | What was fetched | Branch used | Why this and not more |
|---|---|---|---|
| motiondivision/motion | Full README | main | The README is dense with product claims, platform packages, agent tooling and partnership facts; nothing else was needed for N.1/N.2. |
| greensock/GSAP | Full README | master (main 404) | The README carries the identity, licensing change, plugin registration example and React integration; plugin behavior was deliberately treated as standard knowledge. |
| airbnb/lottie-web | Full README | master (main 404) | The README is unusually operational: API surface, events, rendererSettings, feature support limits, performance recommendations. It alone covers N.1/N.2. |
| lucide-icons/lucide | Full README plus CONTRIBUTING.md | main | The README gives the package matrix and the brand-logo policy; the contributing guide gives the single-source-of-truth pipeline, guideline linkage and review rules that N.2 needs. |
| mermaid-js/mermaid | Full README (head and tail re-read separately) | master (main 404) | The head carries the positioning, features and examples; the tail carries the security section that N.2 leans on. |
| formkit/auto-animate | Full README | master (main 404) | The README is intentionally minimal; usage lives on the linked docs site, which was not fetched, and that limit is stated in sections 7.1 and 12. |
| storybookjs/storybook | Full README plus CONTRIBUTING.md | main | The README gives the workshop identity and the agent tooling; the contributing guide gives the AI contribution policy and the monorepo's engineering practices. |
| openpencil/openpencil | Nothing fetchable | n/a | github.com page, raw main README and raw master README all returned 404 on 2026-12-07. |
| VoltAgent/awesome-design | Nothing fetchable | n/a | github.com page, raw main README and raw master README all returned 404 on 2026-12-07. |

Method notes for reproduction: raw README URLs follow the pattern raw.githubusercontent.com/<owner>/<repo>/<branch>/README.md; the branch was chosen by trying main, then master, per the task's fallback chain. The github.com page was checked first for every repo for status. No repository was cloned and no tarball was downloaded; unlike the sibling design-skill file's build, the READMEs fetched here were sufficient without repo trees, so codeload was not used.

## 26. Quality bar checklist for a motion, icon or tooling deliverable

A consolidated pass/fail list, usable as the final review gate for any deliverable that applied this file. Each item is phrased so the answer is verifiable in the artifact.

### 26.1 Motion

1. Every animated property is transform, opacity or an allowlisted exception with a written reason.
2. One spring and one duration scale are declared; per-component bespoke values are exceptions with names.
3. Entrances and exits both exist; exits are shorter than entrances.
4. The reduced-motion branch is written beside each rule and produces a designed still or opacity-only path; no hidden toggles.
5. Motion is interruptible: retargeting mid-flight was demonstrated, not assumed.
6. One owner per element; the layer assignment (declarative, structural, imperative, asset) is stated.
7. Nothing loops without a visibility gate and a reduced branch.

### 26.2 Assets

8. Each asset has a spec sheet with measured gzip size, duration, renderer, loop policy and accessibility metadata.
9. Rest frames are authored, not accidental pauses.
10. Lifecycle rules are implemented: load on visibility, pause off-screen, destroy on unmount, freeze for long-lived pages.
11. The capability boundary was checked against the format's stated support list; nothing promises what the format cannot do.

### 26.3 Icons

12. One icon package, one version, declared in the deliverable.
13. Sizes and stroke resolve to tokens; no ad-hoc values.
14. Every icon-only control has an accessible name; every paired icon is aria-hidden.
15. Brand and social marks come from the brand-asset process, never from the stroke set.
16. Icon gaps are named and proposed upstream or vendored with dated exceptions; no silently edited copies.

### 26.4 Diagrams

17. Each diagram matches its question type; direction declared once.
18. Decision edges are labeled; the outside-reader test passes.
19. Sources are stored as text next to the documented content; renders verified; renderer version pinned.
20. Untrusted diagram input is sanitized and sandboxed, with the interactivity trade-off acknowledged.

### 26.5 Verification and honesty

21. The state inventory is complete and enumerable; every state has a story or a documented reason it does not.
22. A11y checks are configured and actually run; results are attached, with findings triaged.
23. Visual review exists for token and shared-component changes.
24. Self-reported numbers from sources are attributed as claims; no invented statistics anywhere.
25. AI assistance is disclosed; a human reviewer stands behind the deliverable.

Scoring guidance: items 1 through 5 and 21 through 25 are gates - a deliverable that fails any of them is not done. The rest are strong recommendations that become gates once the project declares them as tokens or policies.
## 27. Collestro prompt snippets derived from these sources

These are copy-ready instruction snippets for coding agents, written in Collestro's voice and derived from the disciplines documented above. They are standard-knowledge formulations of this file's rules, not quotes from the repos; a task that uses them should still verify results with the checks in sections 14.7 and 27.

### 27.1 Motion layer assignment snippet

```text
Before writing any animation code, assign a motion layer per element and write
it down: component interaction motion (declarative library), structural list
motion (zero-config wrapper), choreography or scroll (imperative engine), or
designer asset (Lottie-class). One owner per element. Do not add a second
motion system to an element without a documented boundary. Declare the motion
tokens first: one spring for interactions, one duration scale, one exit
duration, and the reduced-motion equivalent for each rule written beside it.
```

### 27.2 Asset spec sheet snippet

```text
For each After Effects / Lottie asset, deliver a spec sheet before integration:
renderer (svg default, canvas for large scenes), duration, loop policy
(play-once with an authored rest frame unless decoration is explicitly
reviewed), gzipped JSON budget with a measured number, layer and node notes,
accessibility title and description text, the reduced-motion still decision,
and lifecycle rules (visibility-gated play, pause off-screen, destroy on
unmount, deep-clone shared animationData). No asset ships without the sheet.
```

### 27.3 Icon audit snippet

```text
Audit icons before adding any new one: declare the single icon package and
version; replace ad-hoc sizes with the size tokens (16/20/24) and one global
stroke value; ensure every decorative icon is aria-hidden and every icon-only
control has an accessible name; move brand, social and payment marks to the
brand-asset process, never into the stroke set; name any icon gap instead of
vendoring a one-off SVG silently.
```

### 27.4 Diagram snippet

```text
Explain the flow as a Mermaid diagram stored as text beside the content it
documents: pick the type by the question (flowchart for paths, sequence for
conversations, state for machines), declare direction once, label every
decision edge, keep one idea per diagram, configure the theme centrally and
avoid inline node styling. Render it once to verify before sharing, pin the
renderer version, and if end users can author diagram text, sanitize it and
prefer sandboxed rendering.
```

### 27.5 Workshop and state inventory snippet

```text
Before building components, enumerate the state inventory per component:
default, hover, focus, active, disabled, loading, error, empty, long-content,
density variants if they exist, reduced-motion if the spec mentions motion,
and theme variants if they exist. Build one story per state, enable
accessibility checks so the test run includes them, and use changed-stories
as the review gate when tokens or shared components change. Disclose AI
assistance in the PR and name the human reviewer who stands behind it.
```

### 27.6 Verification report snippet

```text
Close the task with a verification report that ties every claim to an artifact:
test output including the a11y run, the interruption demonstration for motion,
measured asset budgets, the icon audit result, the diagram render check, and
workshop coverage against the state inventory. Mark anything not run as
"not verified" rather than implying it passed. Self-reported numbers from
libraries or docs are quoted as claims, not facts.
```

### 27.7 How to use the snippets

- Treat them as defaults to adapt, not as incantations: a snippet that does not fit the stack should be edited to fit, keeping the rule rather than the wording.
- Pair each snippet with its verification counterpart (sections 14.7 and 26); an instruction without a check is how the anti-patterns in section 20 return.
- The snippets intentionally encode rules, not tool names, so they survive a stack change; the tool choice lives in the deliverable's layer assignment (section 21.2).

With this section the file closes its loop: the repositories were fetched and recorded, the disciplines were extracted and mapped, the patterns were made checkable, and the checkable rules were made instructable. That is the full path from a public repository to a Collestro design standard that a reviewer can verify.
## 28. Colophon

- File: motion-icons-tooling-repos.md, in the sources folder of the Collestro design skill.
- Task: 2-f of the Collestro-Skills knowledge base build; sibling files are design-skill-repos.md and component-library-repos.md, with disjoint scopes per section 19.3.
- Fetched: 2026-12-07; method and limits in sections 1.6 and 12; source inventory in section 25.
- Build method: appended heredoc chunks with a verified line count after every chunk; the log is in section 17.1.
- Status: complete at the line count recorded in the build log, with balanced code fences, ASCII-only content, and no star counts anywhere.
