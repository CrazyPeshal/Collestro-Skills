# Motion, Icon and Diagramming Repos: Reference Sources for the Collestro Design Skill

This file is a research source, not a rulebook. It records what seven repositories say about themselves -- Motion (animation for JavaScript, React and Vue), GSAP (framework-agnostic animation engine), Lottie for web (rendering of After Effects exports), AutoAnimate (one-line list and element transitions), Mermaid (text-to-diagram rendering), Lucide (stroke icon system), and Storybook (component workshop) -- and then interprets those findings for the Collestro design skill. Where a statement comes from a repository's own README it is marked as repo-derived. Where a statement comes from general, standard public knowledge of the web platform or of how these tools are commonly used, it is marked as standard knowledge and is never attributed to "the repo says". The file contains no star counts, no download counts, and no popularity ranking, because popularity is not evidence and this file does not treat it as such.

Each repository section follows the same six-part shape so findings can be compared across sections: what the repo is (facts only), what it enforces (conventions, contracts, performance and accessibility commitments), patterns worth copying, laws and principles it embodies, how to apply it in a Collestro design task, and verification notes with common mistakes. Section 9 collapses the four motion-related tools plus plain CSS into one decision guide, and sections 10 and 11 record fetch status and the limits of what was checked.

## Table of contents

- [1. How to read this file](#1-how-to-read-this-file)
- [2. motiondivision/motion (Motion)](#2-motiondivisionmotion-motion)
- [3. greensock/GSAP](#3-greensockgsap)
- [4. airbnb/lottie-web (Lottie for web)](#4-airbnblottie-web-lottie-for-web)
- [5. formkit/auto-animate (AutoAnimate)](#5-formkitauto-animate-autoanimate)
- [6. mermaid-js/mermaid](#6-mermaid-jsmermaid)
- [7. lucide-icons/lucide](#7-lucide-iconslucide)
- [8. storybookjs/storybook](#8-storybookjsstorybook)
- [9. Motion library decision guide](#9-motion-library-decision-guide)
- [10. Status table](#10-status-table)
- [11. What was not verified](#11-what-was-not-verified)

## 1. How to read this file

### 1.1 Why this file exists

A design skill that produces motion, icons, and diagrams needs sources it can trust and cite. This file collects the primary self-descriptions of the seven repositories assigned to it, in one place, in a fixed structure. The intent is that a later Collestro task can look up "what does Lottie actually commit to", "what does Mermaid treat as its purpose", or "which motion tool fits this brief" without re-deriving everything from scratch or trusting second-hand summaries.

This file complements the sibling source files in this folder. Those cover general design-skills and component libraries; this one covers the motion layer, the icon layer, and the diagramming layer. It deliberately repeats none of their prose.

### 1.2 Status legend

Every factual line in sections 2 through 8 carries one of three labels:

- `R:` repo-derived. The statement was read directly in the repository's README at fetch time. If the README turns out to be wrong about the world, the statement is still a correct report of the repo.
- `S:` standard knowledge. The statement is common, non-controversial knowledge about the web platform or about how these tools are widely used. It is not claimed to be in the README.
- `C:` repo claim. The repo asserts it about itself (performance, scale, coverage). Plausible, but not independently verified inside this file.

Unlabeled prose in N.4-N.6 is interpretation written for Collestro; it leans on standard knowledge and is meant to be judged, not trusted.

### 1.3 What is repo-derived and what is not

Repo-derived facts are limited to what a README states: descriptions, package names, feature lists, license names, installation commands, API signatures shown in examples, and stated positions (for example, Lucide's stated refusal of brand logos). Everything that a README cannot honestly establish -- runtime performance, bundle cost in your build, accessibility behavior under a screen reader, whether a demo actually looks good -- is either labeled `S:` or left to section 11.

### 1.4 Method and date

All seven README files were fetched on 2026-12-07 from raw.githubusercontent.com with branch fallback (main, then master, then develop, then next). All seven succeeded on the first or second branch: Motion and Lucide and Storybook from `main`, GSAP and Lottie and AutoAnimate and Mermaid from `master`. Mermaid's README is maintained on its develop branch flow but a master copy rendered fine at fetch time. Notes were taken from the fetched text only; no repository code was executed and no issue trackers were mined. Where this file quotes a version number (for example GSAP 3.15 in the CDN snippet), that is the version visible in the README, not a promise of currency.

### 1.5 Reading conventions

- Code examples in N.3 sections are illustrative and annotated GOOD/BAD; they encode standard practice, not repo policy, unless marked otherwise.
- "Collestro design task" in N.5 means: an agent task that specifies, builds, or reviews interface design -- motion, iconography, diagrams, or component states.
- Durations, easings, and property names used in examples follow common web-platform conventions (transform, opacity, 150-250ms micro-interactions, ease-out for entrances).
- Nothing here overrides an explicit Collestro task instruction; this file is input, not instruction.

### 1.6 How this file relates to its siblings

Three sibling files live in this folder and this file is written to stand beside them, not to overlap them:

- design-skill-repos.md covers repositories that teach general design taste and process. This file covers executable layers: motion engines, an icon system, a diagram renderer, and a component workshop.
- component-library-repos.md covers ready-made component systems and their contracts. This file deliberately does not restate component API conventions; where Storybook's story contract touches component documentation, the emphasis here is on states, review, and machine-readable surfaces rather than on component design.
- motion-icons-tooling-repos.md was an earlier pass over the same tool layer. This file re-derives everything from fresh fetches with a stricter label discipline (R/S/C) and an explicitly different structure; no sentences were reused from it.

When a Collestro task touches several layers at once (motion plus icons, or icons plus diagrams), read the relevant sections here first for the tool's own commitments, then consult the sibling files for taste and component-level rules that this file intentionally does not duplicate.

## 2. motiondivision/motion (Motion)

### 2.1 What it is (repo-derived facts only)

- R: The repository describes Motion as "An open source animation library for JavaScript, React and Vue".
- R: Install targets are `npm install motion` for React/JavaScript and `npm install motion-v` for Vue.
- R: The README states "Framer Motion is now Motion. Import from `motion/react` instead of `framer-motion`." This is a rename-and-migrate instruction, not a fork.
- R: The "Why Motion?" list gives four pillars: a simple API with first-class React, JavaScript, and Vue packages; a hybrid engine combining JavaScript with native browser APIs "for 120fps, GPU-accelerated animations"; production readiness (TypeScript, extensive test suite, tree-shakable, tiny footprint); and "batteries included" features: gestures, springs, layout transitions, scroll-linked effects, timelines.
- R: Minimal usage is shown in three flavors: a React component `<motion.div animate={{ x: 100 }} />` imported from `motion/react`; a vanilla `animate("#box", { x: 100 })` imported from `motion`; and a Vue `<motion.div :animate={{ x: 100 }} />` from `motion-v`.
- R: The README advertises 450+ official examples with copy-paste code and 110+ of them with step-by-step tutorials (a `C:` claim in scale, an `R:` fact that the example library exists).
- R: Motion ships an AI integration surface: `npx motion-ai` installs a MIT-licensed `/motion` agent skill and sets up Motion MCP servers for several coding agents; `https://mcp.motion.dev` searches docs and example metadata; `motion.dev/llms.txt` indexes every docs page and labels paid Motion+ pages.
- R: Motion Studio is described as "A visual animation editor for your website" for editing keyframes, easing curves and springs on a live timeline, with an agent that applies results to code.
- R: Motion+ is a paid tier adding premium APIs (Cursor, Ticker), a transition editor for Cursor and VS Code, MotionScore performance audits, and CSS spring generation.
- R: License: "Motion is MIT licensed."
- R: The sponsors section states Motion powers animations for all websites built with Framer, drives animations on the Cursor homepage, and collaborates with Figma to ensure code export stability.
- R: The README's own table of contents enumerates: Why Motion?, Platforms, Examples, Motion Studio, Using Motion with AI, Motion+, License, Contribute, and Sponsors -- a documentation-first organization where the feature story comes before the commercial story.
- R: A MotionScore grade badge is displayed on the README itself, meaning the project's own page is subject to the performance audit culture its paid tier sells.
- R: The npm badge block references the `motion` package while its download metric references `framer-motion`, a deliberate continuity signal bridging the rename for existing users.
- R: Sponsorship is structured in tiers (Partners, Platinum, Gold, Silver, Personal) with named sponsors; the README states Motion "is sustainable thanks to the kind support of its sponsors."
- R: A contributing guide is linked from the README, keeping contribution instructions one click from the front door.

### 2.2 What it enforces (conventions, API contracts, performance and a11y commitments)

- R: One import path per framework is the contract: `motion/react` for React, `motion` for vanilla JS, `motion-v` for Vue. The README explicitly retires the old `framer-motion` import, which enforces naming discipline on consumers.
- R: The declarative `animate` prop or `animate(...)` call is the primary surface. Motion does not ask you to write per-frame code; you declare end states (or keyframes) and it interpolates.
- R: The hybrid-engine statement encodes a performance stance: use native browser animation APIs where they exist so work can be GPU-accelerated, and fall back to JavaScript where control is needed. Consumers inherit this stance by default rather than opting in.
- R: "Tree-shakable, tiny footprint" is stated as a production-readiness requirement, which signals the library is designed to be paid for per-feature at bundle time rather than as a monolith.
- R: The gestures, springs, layout transitions, scroll-linked effects, and timelines feature list defines the scope of problems Motion considers normal: interaction feedback, physics-feel transitions, DOM position changes across renders, scroll coupling, and multi-step choreography.
- R: MotionScore performance audits (Motion+) encode an engineering standard: animations are graded, not just shipped. Even though the audit tool is paid, its existence states the expectation that animation performance is measurable.
- R: The AI kit, MCP server, and llms.txt investment encodes a documentation standard: machine-readable current docs, so agents do not hallucinate APIs from stale training data.
- S: Standard knowledge of the library (consistent with the README's feature list): `motion.div` animates only values it can interpolate; layout animations are opt-in via the `layout` prop; gestures are expressed as props (`whileHover`, `whileTap`, `whileFocus`, `whileInView`, `drag`); presence transitions for mount/unmount require the `AnimatePresence` wrapper; reduced-motion is exposed through a `useReducedMotion` hook and MotionConfig.
- S: Variants are the standard knowledge answer to choreography: named transition states on a parent (`variants`, `initial`, `animate`) with `staggerChildren` and `delayChildren` coordinate groups declaratively, keeping sequences reviewable as data rather than timers.
- S: Visibility and scroll are standard-knowledge surfaces: `whileInView` gates entrance on intersection, and scroll-linked values (a scroll progress value piped through transforms to opacity or position) replace imperative scroll listeners.
- S: `layoutId` is the standard-knowledge mechanism for shared-element transitions -- two components claiming the same layout id hand off position and size, which is how cards-to-detail-page morphs are built in this library.
- S: `MotionConfig` provides app-level defaults (reduced-motion behavior, default transitions), which is the standard place to enforce product-wide motion tokens instead of repeating them per component.
- S: The `initial={false}` idiom disables the mount animation so the first paint matches the declared state; combined with the reduced-motion hook it is the standard way to guarantee no unwanted motion on load.

### 2.3 Patterns worth copying (annotated good/bad usage examples from standard public knowledge)

The examples below are standard public knowledge about how Motion-class declarative animation libraries should be used. They are not quoted from the README.

Pattern: an animation must answer an action.

```
// GOOD: the user submitted a row; the row confirms with one short motion.
// The motion answers the action, it does not decorate the page.
<motion.tr
  initial={{ opacity: 0, y: -6 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.18, ease: "easeOut" }}
/>
```

```
// BAD: ambient looping animation on a static element. Nothing happened;
// the loop draws the eye forever and costs battery.
<motion.div animate={{ rotate: [0, 4, 0, -4, 0] }} transition={{ repeat: Infinity }} />
// Prefer: reserve infinite animation for genuinely ongoing states
// (a live indicator, a recording badge), never for empty decoration.
```

Pattern: animate transform and opacity only.

```
// GOOD: compositor-friendly. x and y are transforms; opacity paints cheaply.
animate(el, { x: 12, opacity: 1 }, { duration: 0.2 })
```

```
// BAD: animating layout properties forces layout and paint every frame.
animate(el, { width: 240, marginLeft: 8 }) // reflows the whole document per frame
// Prefer: animate scale/x, or use Motion's `layout` prop for genuine
// layout changes, which routes through transform correction instead.
```

Pattern: gestures declare intent.

```
// GOOD: press feedback lives next to the element that has the state.
<motion.button whileTap={{ scale: 0.97 }} whileHover={{ y: -1 }} />
```

```
// BAD: hover effect without a state change behind it, or duplicated
// CSS transition fighting the JS-driven one on the same property.
// Prefer: pick one owner per property. If CSS owns `transition`, do not
// also run a JS animation on the same value.
```

Pattern: exit states for elements that unmount.

```
// GOOD: AnimatePresence keeps the element mounted until the exit finishes,
// so removal reads as motion instead of a flash.
<AnimatePresence>{open && <motion.dialog exit={{ opacity: 0, y: 8 }} />}</AnimatePresence>
```

```
// BAD: toggling display:none on a component that has no exit definition.
// The element disappears in one frame; the user loses the object
// they were just looking at.
```

Pattern: reduced motion is a first-class state.

```
// GOOD: read the OS setting once and degrade to a state change.
const reduced = useReducedMotion();
<motion.div
  initial={reduced ? false : { opacity: 0, y: 8 }}
  transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 30 }}
/>
```

```
// BAD: wrapping the whole app in "if reduced motion, disable everything".
// Standard practice: keep opacity fades under ~200ms, remove movement
// (x, y, scale, rotate), never remove the state change itself.
```

Pattern: springs for interaction, tweens for ambience.

```
// GOOD: a spring on a draggable card communicates physics the hand expects.
<motion.div drag transition={{ type: "spring", stiffness: 400, damping: 32 }} />
```

```
// BAD: a 600ms linear tween on a tap response. It feels laggy and
// reads as video, not UI. Micro-feedback wants short, snappy curves.
```

Pattern: choreography as data, not timers.

```
// GOOD: a parent variant owns the sequence; children declare states;
// stagger is a number, not a chain of setTimeout.
const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } }
};
const item = {
  hidden: { opacity: 0, y: 8 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.25 } }
};
<motion.ul variants={list} initial="hidden" animate="show">
  {rows.map(r => <motion.li key={r.id} variants={item} />)}
</motion.ul>
```

```
// BAD: encoding stagger as per-item `transition: { delay: i * 0.05 }`
// computed in render for every list in the app. The stagger lives in
// fifteen places and none of them agree.
```

Pattern: scroll-linked values stay declarative.

```
// GOOD: scroll progress drives values; no listener, no cleanup headache,
// and the mapping is a pure expression you can unit-test.
const { scrollYProgress } = useScroll({ container: ref });
const y = useTransform(scrollYProgress, [0, 1], [0, -80]);
const fade = useTransform(scrollYProgress, [0, 0.2, 1], [1, 1, 0]);
<motion.section style={{ y, opacity: fade }} />
```

```
// BAD: window.addEventListener('scroll', ...) writing style properties
// by hand. It bypasses every batching and reduced-motion guarantee the
// library provides, and it is the code nobody wants to inherit.
```

Pattern: product springs are named, not invented per component.

```
// GOOD: two or three named spring presets cover the whole product;
// components reference them, and tuning one preset updates every
// surface that shares it.
const springs = {
  press: { stiffness: 500, damping: 30 },     // snappy, minimal travel
  settle: { stiffness: 260, damping: 26 },    // cards, panels, sheets
};
```

```
// BAD: spring constants copied from demos into components. Five
// components with five different feels read as five different products,
// and no one can tune the feel without a codebase-wide hunt.
```

### 2.4 Laws and principles it embodies

- Motion answers an action or directs attention. Motion's whole API surface is state-driven (`animate`, `whileHover`, `whileInView`, `drag`): motion exists as the visible half of a state change or as a pointer to what matters next. An animation with no state behind it has no seat in this model.
- Animate the cheap properties. The hybrid-engine commitment only pays off if consumers animate compositor-friendly values. Motion's `layout` prop exists precisely so that genuine layout changes get transformed into compositor work instead of frame-by-frame reflow.
- Reduced motion is a supported state, not an afterthought. A library that exposes the OS preference through its own API is stating that every animation has a degraded form and that the degraded form is still an answer to the original action.
- Physics is the default vocabulary for interaction. Springs and gestures being "batteries included" states that interactive motion should feel mass-and-damping, not timeline-and-keyframe.
- Performance is auditable. MotionScore encodes the principle that animation quality includes frame cost, not just aesthetics; what gets measured gets maintained.
- Declarative over imperative. You describe states; the engine finds the frames. This keeps motion reviewable in code review the same way other UI state is.
- Consistency comes from shared tokens, not shared taste. App-level defaults (MotionConfig) plus a small set of durations and springs make unrelated components feel related; per-component improvisation is what makes a product feel assembled from parts.
- Object permanence is a design law. Anything that unmounts in place owes the user an exit; anything that hands off to another view owes a shared-element transition where the metaphor supports it. Presence APIs exist because disappearing is a design failure, not a technicality.

### 2.5 How to apply it in a Collestro design task

Reach for Motion when the task is component-level UI animation in React, Vue, or plain JS: enter/exit transitions, hover and press feedback, list and layout changes that must survive re-renders, scroll-linked reveals, or drag with physics. It is the default choice when a brief says "animate" and the target is a componentized interface.

Concretely: declare transitions next to the state they answer; prefer springs for anything the user directly manipulates; use `AnimatePresence` for anything that unmounts; route genuine layout changes through `layout` rather than animating width/height; wire `useReducedMotion` (or a global MotionConfig) into every new motion surface; and keep durations in the 150-300ms band for feedback, longer only for scene transitions.

Do NOT reach for Motion when: the effect is a one-line CSS transition on transform or opacity (CSS is cheaper and has no runtime); the asset is an After Effects-designed brand animation (that is Lottie's territory, section 4); the brief is scroll-choreography showpiece work with complex sequencing across many elements (GSAP's territory, section 3); or the need is "make this list animate" with zero configuration appetite (AutoAnimate, section 5). Also do not import from `framer-motion` in new code; the README explicitly renames the package to `motion` with framework-scoped entry points.

### 2.6 Verification and common mistakes

Additional verification notes for larger tasks:

- S-check: motion tokens (durations, springs, easings) are defined once at app level and referenced by components; a grep for hard-coded `duration: 0.47` style values comes back clean.
- S-check: variants own all choreography; no render-time delay arithmetic on list indices.
- S-check: scroll-linked surfaces use the library's scroll primitives rather than manual listeners, and they degrade (show final state) under reduced motion.
- S-check: shared-element transitions (`layoutId`) do not span route boundaries that remount unrelated trees, where measurement cost outweighs the effect.

Verification checklist for a Collestro task that used Motion:

- R-check: the package in package.json is `motion`, `motion-v`, or `motion/react` imports -- not `framer-motion` -- matching the README's current naming.
- S-check: every animated property is transform- or opacity-based, or goes through `layout`/`layoutId`.
- S-check: a `prefers-reduced-motion` path exists for each animation and the degraded version still communicates the state change.
- S-check: exit animations are wrapped in `AnimatePresence`; nothing unmounts mid-flight.
- S-check: no JS animation and CSS transition are fighting over the same property.
- S-check: infinite animations are limited to genuine ongoing states and stop under reduced motion.

Common mistakes:

- Importing `framer-motion` out of muscle memory and shipping two copies of the same idea.
- Animating `width`, `height`, `top`, `left`, or `margin` per frame because it is the obvious property; this reflows the document at 60fps.
- Putting `transition` on a parent and expecting children to inherit choreography they were never given.
- Using long linear durations for interaction feedback, which reads as lag.
- Hard-coding durations in many components instead of a small set of motion tokens, so the product feels inconsistent.
- Treating `layout` animations as free; they are powerful but cost measurement and should not wrap huge subtrees.
- Skipping `initial={false}` on components that should not animate on first paint, so every page load performs its entrance twice (once wrong, once right).
- Nesting `AnimatePresence` incorrectly and losing exits on nested children.
- Setting `whileHover` on a container and `whileTap` on a child, then wondering why both fire; gesture surfaces should be the element the user actually touches.
- Copying spring constants from a tutorial into five components instead of naming two or three product springs.
- Leaving development-only motion debugging (slow-motion flags, visual bounds) enabled in production builds.
- Animating a component that is also under CSS `transition: all`, which silently adopts every animated property into the CSS system and doubles the work.
- Using `whileInView` on content above the fold without `margin`/viewport options, so the entrance fires before the user can see it (or after they have scrolled past).

## 3. greensock/GSAP

### 3.1 What it is (repo-derived facts only)

- R: GSAP stands for GreenSock Animation Platform and is described as "a 100% free framework-agnostic JavaScript animation library".
- R: The README lists its animate-anything surface: "CSS, SVG, canvas, React, Vue, WebGL, colors, strings, motion paths, generic objects... anything JavaScript can touch".
- R: It positions ScrollTrigger as its headline plugin, delivering "scroll-based animations with minimal code", with ScrollSmoother as a companion.
- R: `gsap.matchMedia()` is called out for "building responsive, accessibility-friendly animations".
- R: The engine is characterized as "a high-speed property manipulator, updating values over time with extreme accuracy", working "around countless browser inconsistencies".
- R: "Zero dependencies" and "completely flexible; sprinkle it wherever you want" are stated explicitly.
- R: Optional plugins and eases named in the README: ScrollTrigger, ScrollSmoother, MorphSVG (morphing), SplitText (text splitting), MotionPathPlugin (motion path), Flip (FLIP animations), Observer (normalized event detection across browsers and devices), Draggable.
- R: As of the Webflow acquisition, "GSAP is now 100% FREE including ALL of the bonus plugins like SplitText, MorphSVG... even for commercial use" -- formerly Club GSAP members-only plugins are in the free toolset.
- R: Installation is CDN (`https://cdn.jsdelivr.net/npm/gsap@3.15/dist/gsap.min.js`), npm (`npm install gsap`), or a `/dist/` directory of UMD files alongside ES modules.
- R: Plugin usage has a registration contract, shown in code: `import ScrollTrigger from "gsap/ScrollTrigger"` then `gsap.registerPlugin(ScrollTrigger, Draggable, Flip, MotionPathPlugin)`. An "all" export file bundles tools: `import { gsap, ScrollTrigger, Draggable, MotionPathPlugin } from "gsap/all"`.
- R: The core includes utility methods (`interpolate()`, `mapRange()`), most eases, snapping and modifiers.
- R: React users are pointed to the `@gsap/react` package whose `useGSAP()` hook is "a drop-in replacement for useEffect()/useLayoutEffect(), automating cleanup tasks".
- R: The README claims real-world scale: "solving real-world problems on over 12 million sites" (C: marketing claim, not independently verified here).
- R: License: GreenSock's standard "no charge" license at gsap.com/standard-license; copyright line reads "Copyright (c) 2008-2026, GreenSock."
- R: Supporting materials: full docs, installation guide, demos and starter templates, community forums, Ease Visualizer, showcase, YouTube learning channel, cheat sheet.
- R: A distribution detail with real-world weight: "Every major ad network excludes GSAP from file size calculations and most have it on their own CDNs" -- the README treats the payload of the library as a solved, institutionalized concern.
- R: The NPM files "are ES modules, but there's also a /dist/ directory with UMD files for extra compatibility" -- dual-format packaging is part of the contract.
- R: The React guidance is explicit that `useGSAP()` is "a drop-in replacement for useEffect()/useLayoutEffect()", i.e., the hook owns the lifecycle slot those primitives would otherwise occupy.
- R: Community structure: bugs go to the forums first ("or file an issue here if you prefer"), which encodes a forum-first support culture with the issue tracker as the formal record.

### 3.2 What it enforces (conventions, API contracts, performance and a11y commitments)

- R: The plugin registration contract: a plugin must be registered with `gsap.registerPlugin(...)` before use. This is an explicit API contract that turns silent failure into a loud, debuggable one, and it makes plugin usage greppable across a codebase.
- R: Sequencing as a first-class concept: the README's pitch leads with "advanced sequencing, reliability, and tight control". GSAP is built around timelines -- declared sequences of tweens with positions, overlaps, and labels -- rather than isolated single tweens.
- R: A cross-browser correctness commitment: the README states GSAP "works around countless browser inconsistencies; your animations just work". That is an enforcement of normalization: consumers write one animation and the engine absorbs platform variance.
- R: An accessibility and responsiveness contract: `gsap.matchMedia()` is promoted in the opening paragraph as the way to build "responsive, accessibility-friendly animations". The library thus encodes the expectation that animation code carries its own responsive and reduced-motion branching, not that a global stylesheet handles it.
- R: A cleanup contract for React: the dedicated `useGSAP()` hook automates cleanup, which states the expectation that GSAP contexts must be reverted when components unmount rather than leaking tweens on orphaned DOM.
- R: Ownership of time: "updating values over time with extreme accuracy" enforces a single authoritative clock. Standard knowledge adds the practical rule: do not run competing timers (setInterval/setTimeout chains) that fight GSAP's ticker for the same properties.
- R: Zero dependencies: GSAP does not impose a framework. The flip side it enforces on consumers is explicit lifecycle management -- you decide when animations start, revert, and die.
- R: The eases are a shipped, named vocabulary (a dedicated Eases docs section plus an Ease Visualizer), which enforces that easing choices are deliberate selections from a catalog, not hand-rolled cubic-bezier guesses per feature.
- R: Observer is described as "normalizing event detection across browsers/devices", extending the normalization commitment from rendering behavior to input behavior.
- R: The utility layer (interpolate, mapRange, eases, snapping, modifiers) being included in core encodes: value math is library-owned so feature code does not fork it.
- S: Standard knowledge of the contract around ScrollTrigger: triggers, start/end positions, scrub values, and pinning are declared on the trigger element, and a ScrollTrigger must be refreshed/killed alongside its timeline -- the same one-owner-per-effect rule as everything else in the engine.

### 3.3 Patterns worth copying (annotated good/bad usage examples from standard public knowledge)

The examples below are standard public knowledge about GSAP and web animation. They are not quoted from the README.

Pattern: one timeline per choreographed moment.

```
// GOOD: a declared sequence with labels. Order, overlap, and timing
// are all reviewable in one place, and the whole thing can be reversed.
const tl = gsap.timeline({ defaults: { ease: "power2.out", duration: 0.4 } });
tl.from(".card", { y: 24, opacity: 0, stagger: 0.06 })
  .from(".card-title", { opacity: 0 }, "-=0.15")
  .add("ready")
  .to(".cta", { scale: 1.04, duration: 0.2 }, "ready");
```

```
// BAD: chaining setTimeout calls to coordinate animation steps.
// Timers drift, cannot be paused or reversed, and desync when the tab
// throttles. Sequencing belongs in a timeline, not in timeouts.
```

Pattern: animate transforms, not layout.

```
// GOOD: compositor-friendly properties.
gsap.to(el, { x: 100, opacity: 1, duration: 0.3 });
```

```
// BAD: per-frame layout properties.
gsap.to(el, { top: 100, width: 320 }); // reflows layout on every tick
// Prefer x/y/scale, or the Flip plugin for genuine repositioning,
// which measures before and transforms after.
```

Pattern: matchMedia owns responsive and reduced-motion branches.

```
// GOOD: each condition declares its own animation story and cleans up.
const mm = gsap.matchMedia();
mm.add("(prefers-reduced-motion: no-preference)", () => {
  const tl = gsap.to(".hero", { y: -40, scrollTrigger: { trigger: ".hero", scrub: true } });
  return () => tl.kill();
});
mm.add("(prefers-reduced-motion: reduce)", () => {
  gsap.set(".hero", { y: 0 }); // state change without movement
});
```

```
// BAD: building scroll effects first and promising to "add reduced motion
// later". With matchMedia the reduced path is a sibling branch, not a patch.
```

Pattern: register what you use, clean up what you start.

```
// GOOD in React with the official hook:
useGSAP(() => {
  gsap.from(".row", { opacity: 0, y: 8, stagger: 0.05 });
}, { scope: containerRef }); // context auto-reverts on unmount
```

```
// BAD: calling gsap.to() inside useEffect with no revert, then unmounting.
// Orphaned tweens keep writing to detached nodes and break StrictMode
// double-invocation expectations.
```

Pattern: scroll effects must respect the reader.

```
// GOOD: scrub effects tie progress to actual scroll position, so content
// is never trapped behind an animation the user cannot skip.
gsap.to(".chart path", {
  strokeDashoffset: 0,
  scrollTrigger: { trigger: ".chart", start: "top 80%", end: "top 30%", scrub: 1 }
});
```

```
// BAD: hijacking wheel events to build custom scroll momentum on
// content pages. It breaks expected scrolling and assistive tech.
// ScrollSmoother-style smoothing is a showpiece tool, not a default.
```

Pattern: use utilities instead of hand-rolled math.

```
// GOOD: standard library helpers keep value math consistent.
gsap.utils.mapRange(0, 100, 0, 1, scrollPercent);
gsap.utils.clamp(0, 1, progress);
```

```
// BAD: re-implementing lerp/clamp per feature. Divergent easing and
// rounding across features reads as sloppiness in the final product.
```

Pattern: stagger and `from()` declare entrances without per-item math.

```
// GOOD: the engine distributes the delay; the intent is one line.
gsap.from('.tile', { y: 16, opacity: 0, duration: 0.35, stagger: 0.04, ease: 'power2.out' });
```

```
// BAD: mapping over items to compute `delay: i * 40` into per-element
// tween calls. Same visual, none of the reviewability, and it breaks
// the moment items are inserted mid-list.
```

Pattern: input normalization belongs to Observer, not to ad hoc handlers.

```
// GOOD: wheel, touch, and pointer gestures arrive through one normalized
// API, so a drag-carousel behaves the same on every device class.
```

```
// BAD: separate wheel + touchstart + keydown branches per widget, each
// with its own thresholds. Divergent thresholds between widgets are
// exactly the inconsistency users can feel but cannot name.
```

Pattern: FLIP for repositioning that genuinely changes layout.

```
// GOOD: capture state, let the DOM change, animate the delta. This is
// the sanctioned path for list re-sorting, grid re-flow, and tab moves.
```

```
// BAD: tweening left/top to fake a move, then fighting the layout
// engine forever. If the DOM truly re-flowed, animate the delta, not
// the destination.
```

Pattern: pinned scroll sections need an exit strategy.

```
// GOOD: pinning is scoped to the section, the pinned duration is
// proportional to the content, and matchMedia disables pinning on
// short viewports and reduced motion.
```

```
// BAD: pinning the whole page for a ten-second sequence. Users on
// short viewports, slow connections, or with motion sensitivity are
// trapped; pinned sections should feel like a stop, not a jail.
```

### 3.4 Laws and principles it embodies

- Tight control is a feature. GSAP's identity is precision over time: sequences, labels, reversibility, pausing. The principle for Collestro: choreography should be a written artifact that can be reviewed, scrubbed, and reversed, not an accident of async code.
- Normalization is the engine's job. Browser inconsistencies, event normalization (Observer), and value handling are absorbed below the API. Application code should not carry per-browser motion branches.
- Animation code carries its own accessibility. `gsap.matchMedia()` in the opening paragraph of the README is a statement: reduced-motion and responsive behavior are part of the animation declaration, not a global concern bolted on later.
- A single clock, a single owner. Every animated value should have exactly one driver. Two systems writing one property (a CSS transition plus a GSAP tween, or a timer plus a ticker) produce jitter, and the fix is architectural: pick the owner.
- Start cheap, add plugins only when the brief demands them. The plugin architecture (scroll, morphing, text, paths, FLIP) maps one-to-one to named effects; reaching for a plugin should mean the brief contains that effect.
- Cleanup is part of authorship. The existence of `useGSAP()` and context revert semantics encodes: an animation that outlives its component is a bug, not a nuance.
- Easing is a shared vocabulary. A named ease catalog with a visualizer states that motion feel is a system property: two teams choosing from the same catalog converge; two teams inventing curves diverge.
- Showpieces and interfaces obey different budgets. The plugin catalog maps effects to named needs (scroll, morph, split, flip, path, drag); reaching for a plugin without the matching need is how interfaces become demos.

### 3.5 How to apply it in a Collestro design task

Reach for GSAP when the brief contains one or more of: multi-element scroll-driven storytelling; complex sequenced choreography (staggered reveals with overlapping phases, reversals, scrubbing); SVG morphing or motion-path animation; text-splitting reveals; drag with snapping; FLIP-style repositioning across DOM states. It is also the natural choice when the target is not a componentized React/Vue app -- vanilla pages, marketing sites, canvas or WebGL scenes -- because it is framework-agnostic with zero dependencies.

Concretely: build choreography as named timelines; register every plugin used; wrap React usage in `useGSAP()`; declare reduced-motion and responsive branches with `gsap.matchMedia()` as siblings of the default branch; keep the value math in `gsap.utils`; and limit scroll-smoothing effects to showpiece surfaces.

Do NOT reach for GSAP when: the need is a simple hover/enter transition that one CSS rule covers; the app is componentized and the animation is state-driven per component (a declarative library like Motion keeps it closer to the component model); the asset is a designer-authored After Effects piece (Lottie); or the need is list-mutation polish with zero config (AutoAnimate). GSAP's flexibility is a superpower, but importing a full engine for what a transition rule expresses is added runtime cost with no design gain.

Mixing GSAP with other layers is legitimate and common in larger products: GSAP owns the marketing/scroll surface while component state animation stays declarative (Motion) or CSS-based; the boundary is drawn per element and per property, never by splitting one element's animation across two owners. When mixing, standard practice is to let GSAP sections own their DOM subtree completely (no CSS transitions inside them on animated properties) and to document the boundary in the codebase so the next engineer does not "fix" the inconsistency by unifying under the wrong owner.

### 3.6 Verification and common mistakes

Verification checklist for a Collestro task that used GSAP:

- R-check: every imported plugin is passed to `gsap.registerPlugin(...)` exactly once per entry point.
- S-check: each animation writes only transform/opacity per frame (or uses Flip for layout), not top/left/width/height.
- S-check: a `prefers-reduced-motion: reduce` branch exists via `gsap.matchMedia()` and still communicates the state change.
- S-check: React usage goes through `useGSAP()` or an explicitly reverted context; no tween outlives its component.
- S-check: one owner per animated property -- no CSS transitions fighting GSAP tweens on the same element.
- S-check: scroll-driven content remains readable when animations are disabled (no content hidden behind a scroll animation that never runs).

Common mistakes:

- Forgetting `registerPlugin`, then debugging why ScrollTrigger "does nothing".
- Sequencing with setTimeout chains instead of a timeline, producing drift and non-reversible motion.
- Animating layout properties and blaming the engine for jank.
- Building reduced-motion support as a late patch rather than a matchMedia sibling branch.
- Leaving scrubbed scroll effects without easing on the scrub value, so scroll-linked motion feels mechanical.
- Killing timelines but not ScrollTrigger instances (or vice versa), leaving listeners attached to dead DOM.
- Building pinning without testing reduced motion; pinned sections must unpin or disable entirely under `prefers-reduced-motion: reduce`.
- Scrubbing without a smoothing value, making scroll-linked motion jitter with the input device.
- Registering plugins in multiple entry points with inconsistent sets, so behavior differs between bundles.
- Using `gsap.from()` on server-rendered or slow-hydration content, flashing the un-animated state before the tween runs.
- Assuming the formerly paid plugins need license keys after the Webflow-era free announcement -- and shipping a stale bundled copy instead of updating to the current release.
- Treating ScrollTrigger's refresh as automatic; dynamic content (images, fonts, collapsed panels) changes layout and must trigger a refresh or the trigger positions go stale.

## 4. airbnb/lottie-web (Lottie for web)

### 4.1 What it is (repo-derived facts only)

- R: Lottie for web is the browser player of the Lottie family ("Lottie for Web, Android, iOS, React Native, and Windows"), which parses "Adobe After Effects animations exported as json with Bodymovin and renders them natively".
- R: The stated value proposition: "For the first time, designers can create and ship beautiful animations without an engineer painstakingly recreating it by hand."
- R: The pipeline is two-sided: an After Effects extension (Bodymovin, installed via aescripts + aeplugins, the Adobe store, a ZXP installer, or a manual CEP-folder copy) exports a JSON file; the web player (`npm install lottie-web`, or a CDN script) renders that JSON.
- R: The core API is `lottie.loadAnimation()` taking a config object with: `animationData` (the exported object) or `path` (its URL; the two are "mutually exclusive"), `loop` (true / false / number), `autoplay`, `name`, `renderer` ("'svg' / 'canvas' / 'html'"), and `container` (the target DOM element).
- R: It returns an animation instance with the documented methods: play, stop, pause, setSpeed, goToAndStop, goToAndPlay, setDirection, playSegments, setSubframe, destroy, getDuration -- plus updateDocumentData for text layers.
- R: Global helpers affect all animations: lottie.play, stop, goToAndStop, setSpeed, setDirection, searchAnimations (finds elements with class "lottie" or "bodymovin"), loadAnimation, destroy, registerAnimation (element with a `data-animation-path` attribute), getRegisteredAnimations, setQuality ('high'/'medium'/'low' or a number > 1 "to improve player performance"), setLocationHref, freeze, unfreeze, inBrowser, resize.
- R: DOM-attribute loading is a supported path: a div with class "lottie", a required `data-animation-path` attribute, optional `data-anim-loop` and `data-name`, picked up automatically or via `lottie.searchAnimations()`.
- R: Events are documented on two levels: callbacks (onComplete, onLoopComplete, onEnterFrame, onSegmentStart) and addEventListener names (complete, loopComplete, drawnFrame, enterFrame, segmentStart, config_ready, data_ready, data_failed, loaded_images, DOMLoaded, destroy).
- R: `rendererSettings` exposes render-level options: `context` (canvas 2d context), `preserveAspectRatio`, `title` ("Adds SVG title element for accessible animation title"), `description` ("Adds SVG desc element for accessible long description"), `clearCanvas`, `progressiveLoad` (svg only, "loads dom elements when needed"), `hideOnTransparent`, `className`, `id`.
- R: Documented After Effects feature support: precomps, shapes, solids, images, null objects, texts; masks and inverted masks ("huge performance hit"); time remapping; expressions; shapes, rectangles, ellipses, stars. Explicitly "Not supported: image sequences, videos and audio". Also: "No negative layer stretching!"
- R: Stated performance guidance: "This is real time rendering... keep your AE project to what is necessary"; avoid huge shapes used only to mask a small part; "Too many nodes will also affect performance."
- R: Distribution advice: "gzipping the animation jsons and the player have a huge reduction on the filesize."
- R: Poster workflow: take an SVG snapshot of any frame as a poster, and pass it "through an svg optimizer like https://jakearchibald.github.io/svgomg/".
- R: A documented trap: "If your animation contains repeaters and you plan to call loadAnimation multiple times with the same animation, please deep clone the object before passing it" (issues #1159 and #2151 referenced).
- R: Safari workaround documented: for missing masks in Safari (often caused by a base tag), call `lottie.setLocationHref(locationHref)` before the animation is generated.
- R: The player is installable several ways: npm (`npm install lottie-web`), bower (`bower install bodymovin`), a CDN script, or the file shipped directly from the AE plugin's "Get Player" button -- the legacy ecosystem is part of the project's identity.
- R: The README tells integrators to "remember to gzip it for production" when including the player script, repeating the gzip discipline for the player itself, not just the JSON.
- R: Demos and examples live outside the repo: a CodePen editor link for a basic implementation and a CodePen collection for examples, plus a video tutorial explaining the export-and-load flow.
- R: Composition settings are delegated to a wiki page, and text layers have a documented `updateDocumentData` method with its own wiki entry -- deep documentation lives in the wiki layer, not the README.
- R: The After Effects feature list includes expressions support (with a wiki reference) and warns that mask modes beyond the supported ones "will come" but carry "a huge performance hit" -- capability and cost are stated together.
- R: Development tooling: `npm install`/`bower install` then `npm start`, with gulp commands mentioned for simplifying parser and player modifications.

### 4.2 What it enforces (conventions, API contracts, performance and a11y commitments)

- R: A designer-engineer division of labor is the core contract: motion craft lives in After Effects, engineering consumes an exported JSON artifact. The contract is the JSON schema, and feature support is explicitly enumerated (including what is NOT supported), so briefs can be checked against the export surface before work starts.
- R: The renderer choice (svg / canvas / html) is a consumer decision with stated trade-offs in the API surface: svg keeps DOM elements and supports progressiveLoad and accessible title/description; canvas takes a 2d context and shifts frame-clearing responsibility to you ("Doing this you will have to handle the canvas clearing after each frame").
- R: Instance lifecycle is enforced through the API: `destroy()` empties the DOM element, and every config is expected to be owned by exactly one instance. Deep cloning `animationData` for repeaters when creating multiple instances is documented as mandatory, not optional.
- R: Accessibility hooks are part of the API contract: `title` and `description` in rendererSettings produce real SVG `<title>` and `<desc>` elements. The library does not pretend an animation is self-describing; it requires the author to describe it.
- R: Performance is framed as real-time rendering with author-side responsibility: node count, oversized shapes used for masking, and mask-heavy comps are called out as author choices that hurt playback. `setQuality()` exists as an explicit performance dial.
- R: Payload hygiene is a stated recommendation: gzip the JSON and the player; optimize poster SVGs through SVGOMG; convert image/AI layers to shape layers so they export as vectors.
- R: Naming and targeting conventions: named instances (`name`), class-based search ("lottie"/"bodymovin"), and `data-animation-path` attributes define how animations are found and controlled, which pushes teams toward predictable, inspectable wiring instead of ad-hoc globals.
- S: Standard knowledge of renderer selection in practice: svg for interactive or accessibility-sensitive pieces and for crisp scaling at any size; canvas for comps dense enough that DOM nodes become the bottleneck; html only for special cases that need real DOM elements inside the animation. The README documents all three without mandating one, so the choice is a design decision the consumer owns.
- S: Standard knowledge of interaction patterns around the player: `playSegments` turns one long comp into multiple interaction states (rest, hover, success) without extra files; `setSpeed` tunes feel after QA; `goToAndStop` with frame numbers gives deterministic poster frames for tests and thumbnails.
- S: Standard knowledge of the failure surface: JSON version mismatches between exporter and player, expressions that the exporter cannot translate, and fonts/text layers that need the font loaded or will fall back silently.

### 4.3 Patterns worth copying (annotated good/bad usage examples from standard public knowledge)

The examples below are standard public knowledge about Lottie-class players. They are not quoted from the README.

Pattern: reserve Lottie for authored, illustration-grade motion.

```
// GOOD: a brand illustration with layers, easing and detail that no
// CSS/GSAP rewrite would reproduce faithfully. One JSON, rendered exactly.
lottie.loadAnimation({
  container: el,
  renderer: 'svg',
  loop: false,
  autoplay: false,          // play on trigger, not on load
  path: '/anim/empty-state.json'
});
```

```
// BAD: using Lottie for a button hover shimmer. It is a full player and
// a JSON payload to express one property tween. CSS does this in 3 lines.
```

Pattern: assets are lazy, controlled, and destroyed.

```
// GOOD: load when in view, play on intent, release on unmount.
const io = new IntersectionObserver(([e]) => {
  if (e.isIntersecting) { anim.play(); } else { anim.pause(); }
});
io.observe(container);
const anim = lottie.loadAnimation({ container, renderer: 'svg',
  path: '/anim/hero.json', autoplay: false, loop: true });
// later: io.disconnect(); anim.destroy();
```

```
// BAD: autoplay+loop in a hero on every page load, running forever even
// when scrolled away or when the tab is in a background window.
```

Pattern: reduced motion swaps animation for a still.

```
// GOOD: a poster frame is a designed answer, not a missing feature.
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduced) {
  container.innerHTML = '<img src="/anim/hero-frame-0.svg" alt="Hero illustration">';
} else {
  lottie.loadAnimation({ /* full motion */ });
}
```

```
// BAD: respecting reduced motion by only disabling loop while still
// rendering 60fps transforms. Reduce means the movement stops.
```

Pattern: accessibility is configured, not assumed.

```
// GOOD: the SVG gets a real title and description; decorative ones are
// hidden from assistive tech entirely.
lottie.loadAnimation({
  rendererSettings: {
    title: 'Sync progress',
    description: 'Rotating arrows indicating files are syncing',
  },
  // or, for purely decorative loops:
  // container.setAttribute('aria-hidden', 'true');
});
```

```
// BAD: shipping an animation that conveys state ("uploading...") with no
// text alternative. Motion that carries meaning must have a text path.
```

Pattern: keep payloads honest.

```
// GOOD: gzip the JSON server-side; audit KB before accepting the asset;
// ask the designer for segments (playSegments) of one long comp instead
// of five separate files when they share artwork.
anim.playSegments([12, 48], true); // play only the hover loop frames
```

```
// BAD: accepting a 900KB un-gzipped export because "the designer sent it".
// Or shipping raster images inside the export that should have been
// converted to shapes (README: "Create shapes from Vector Layers").
```

Pattern: one instance, one data owner.

```
// GOOD: cloning shared animationData before multiple instances.
import cloneDeep from 'lodash.clonedeep';
for (const el of containers) {
  lottie.loadAnimation({ container: el, animationData: cloneDeep(data) });
}
```

```
// BAD: passing the same animationData object to several loadAnimation
// calls for repeater-containing comps. Documented to corrupt state
// across instances (README references issues #1159 and #2151).
```

Pattern: renderer choice is an architecture decision, not a flag.

```
// GOOD: svg for a small interactive badge (stays crisp, keeps DOM,
// supports title/desc); canvas for a dense full-viewport background.
lottie.loadAnimation({ container, renderer: 'svg' });   // badge
lottie.loadAnimation({ container, renderer: 'canvas',   // background
  rendererSettings: { context: ctx, clearCanvas: true } });
```

```
// BAD: defaulting everything to svg, then wondering why a 4,000-node
// comp drops frames on mid-range phones. Node count in the DOM is the
// svg renderer's tax; the README's own performance notes point here.
```

Pattern: deterministic frames enable testing and art direction.

```
// GOOD: frame-accurate control gives QA and design a shared vocabulary.
anim.goToAndStop(120, true);  // review the exact approved frame
anim.playSegments([0, 60], true);  // only the approved rest loop
```

```
// BAD: "just play it and see" review loops, where nobody can point at
// the frame that is wrong. Authored motion deserves deterministic
// inspection, same as a component state deserves a story.
```

Pattern: progressive load for heavyweight comps.

```
// GOOD: progressiveLoad keeps first paint fast on svg comps with many
// elements by loading DOM nodes as needed (README-documented option).
```

```
// BAD: accepting a multi-second data_ready stall on the main thread for
// a comp that could be split into segments or simplified in AE.
```

### 4.4 Laws and principles it embodies

- Authored motion is an asset, not code. When the design intent lives in an After Effects composition, the honest engineering move is to ship the artifact rather than approximate it by hand. The inverse is equally binding: motion that is NOT authored should not be manufactured into a JSON asset.
- Real-time rendering makes the author a performance owner. The README's warnings (node count, masks, huge shapes) state that playback cost is decided at design time. Performance review belongs before export, not after.
- Motion that carries meaning must be describable. The title/description settings embody the rule that if an animation communicates state, that state must exist in text too; if it communicates nothing, it should be marked decorative.
- Payload discipline is part of design quality. Gzip advice, SVGOMG for posters, shape conversion for layers: the pipeline treats file size as a design property of the animation, on par with timing.
- Explicit lifecycle. play/pause/destroy and the events around data readiness encode: an animation is a running process, and processes are started deliberately, paused when unseen, and torn down when done.
- Determinism is a feature of authored motion. Frame-accurate methods (goToAndStop, playSegments, setSubframe) state that animation assets can be inspected, approved, and reproduced frame-for-frame -- the asset equivalent of a component story.
- The pipeline is a shared contract between crafts. The exporter documents exactly what it supports and what it does not; the player documents exactly what it will render. Neither side may silently exceed the contract -- which is the same law that governs component APIs.

### 4.5 How to apply it in a Collestro design task

Reach for Lottie when the brief supplies (or justifies) designer-authored animation: brand illustration moments, celebratory empty states, onboarding sequences, character or logo motion with complex layers, anything where an AE comp already exists or where a motion designer is part of the loop. Also reach for it when multi-platform consistency matters -- the same JSON renders on web, Android, and iOS players -- which is the family's stated reason to exist.

Concretely: check the requested effect against the README's supported-features list (no video/audio/image sequences; masks are expensive; no negative layer stretching) before promising it; pick the renderer deliberately (svg for DOM-scale, interactive, or accessibility-sensitive pieces; canvas for dense raster-heavy comps); configure title/description or aria-hidden; gate autoplay behind intersection and reduced-motion; gzip and size-audit the JSON; destroy instances on teardown.

Do NOT reach for Lottie when: the motion is expressible as a few property tweens (CSS or the Motion/GSAP layer is smaller and sharper); the animation must respond to user input continuously (Lottie is playback-centric; segment tricks are a workaround); the JSON is unaffordable in the payload budget and cannot be redesigned; or the effect needs features the exporter does not support. A common Collestro failure is defaulting to Lottie for "some animation" when the actual need was a 200ms transition.

A practical negotiation pattern for Collestro tasks: when a brief says "animated illustration", first ask whether the motion carries information (a loading state, a success confirmation) or only atmosphere. Informational motion must survive reduced motion with its meaning intact -- a poster plus text, or an SVG still with the same message. Atmospheric motion is the candidate for pausing entirely under reduced motion. Deciding this BEFORE requesting the AE asset changes what the motion designer delivers (a comp with a natural rest frame versus one without), and it is much cheaper than retrofitting a still from a finished comp.

### 4.6 Verification and common mistakes

Verification checklist for a Collestro task:

- R-check: the export was produced by Bodymovin and the JSON loads with `data_ready` (and never `data_failed`) before the first play is attempted.
- S-check: the JSON (gzipped) plus player cost is within budget; a poster still exists for reduced motion.
- S-check: every instance is either destroyed on teardown or explicitly managed (pause when offscreen; freeze when hidden).
- S-check: decorative animations are aria-hidden; meaningful ones have title/description or adjacent text.
- S-check: multiple instances sharing one comp with repeaters receive cloned animationData.
- S-check: Safari + `<base>` tag scenarios have `setLocationHref` handled.

Common mistakes:

- autoplay + loop + IntersectionObserver-less hero: the most expensive and most common Lottie mistake; the animation burns frames forever, unseen.
- Reusing one animationData object across instances and hitting the documented repeater corruption.
- Choosing the canvas renderer and forgetting that frame clearing is then your job.
- Shipping an AE comp with video/audio/image-sequence layers, then discovering at runtime that those silently do not render.
- Treating the JSON as free: no gzip, no size review, and a 1MB "micro-interaction".
- Playing meaningful-state animations with no text alternative for screen readers.
- Building reduced-motion as a loop-toggle instead of a poster swap.
- Dropping the IntersectionObserver after the first play and letting the animation loop while scrolled far away.
- Forgetting `hideOnTransparent`/className/id renderer settings that the design system's containers expect, producing unstyleable, untestable markup.
- Shipping text-heavy comps without loading (or licensing) the fonts the comp uses, silently falling back to a default face.
- Mixing svg- and canvas-rendered instances in one container layout without testing focus, hit-testing, and z-order behavior.
- Updating the exporter without re-testing previously exported assets, since JSON output can change between versions.
- Leaving `setSubframe` at its default for comps intended to match AE exports frame-for-frame, then wondering why playback looks subtly different from the preview render.

## 5. formkit/auto-animate (AutoAnimate)

### 5.1 What it is (repo-derived facts only)

- R: The tagline is the whole pitch: "Add motion to your apps with a single line of code."
- R: The description: "AutoAnimate is a zero-config, drop-in animation utility that adds smooth transitions to your web app."
- R: Framework stance: "You can use it with Vue, React, Solid or any other JavaScript application."
- R: Installation is one dependency: `yarn add @formkit/auto-animate`, `npm install @formkit/auto-animate`, or `pnpm add @formkit/auto-animate` -- and the README's framing ("Boom! Done. That was fast!") states that installation is deliberately the entire setup.
- R: The README delegates usage, examples, and plugins entirely to the documentation site at auto-animate.formkit.com: three separate sections ("Usage", "Examples", "Plugins") are single links with no in-README code. The in-repo documentation footprint is intentionally minimal.
- R: A "Plugins" concept exists as a documented extension point of the tool, with plugin instructions hosted on the docs site.
- R: The example shown in the README is a list-motion GIF ("Simple example of AutoAnimate motion"), positioned under the sentence "With one line of code, you can improve your interfaces" -- lists are the canonical showcase.
- R: Governance note: contributors are asked to "consider first discussing your desired change with the core team via GitHub issues, Discord, or other method" before building -- a small-project convention that keeps the API surface deliberately tiny.
- R: The project is part of the FormKit ecosystem and solicits GitHub sponsors.
- R: The README displays a CI build badge (GitHub Actions workflow for the main branch), so automated verification is a visible, published concern even for a tiny utility.
- R: The docs links are versioned by imagery: the README links to a "read-docs-auto-animate-v2" asset, signaling a v2 documentation generation exists and is the canonical target.
- R: The installation section ends with a rhetorical flourish ("Boom! Done. That was fast!") -- the README itself performs the zero-friction promise it makes.
- R: Support is requested as sponsorship rather than paywalling: "Is AutoAnimate saving you time? Please consider supporting us with a recurring or one-time donation" -- the free, open model is the stated posture.
- R: Contribution channels named: GitHub issues and a Discord server, both presented as first steps BEFORE code changes.

### 5.2 What it enforces (conventions, API contracts, performance and a11y commitments)

- R: Zero configuration is the contract. No keyframes, no timelines, no per-element declarations: the tool's promise is that smooth transitions arrive by attaching it to a parent element. This enforces a specific philosophy on teams -- default motion should be good enough that nobody hand-tunes it for routine cases.
- R: One integration point per app area. The one-line model pushes the convention that animation is a property of a container (a list, a grid, a panel), not a property of each item. Standard knowledge of the API (consistent with the docs-site-only presentation): a single function wraps a parent element; framework wrappers expose a ref or hook; the tool observes mutations of that parent's children and applies enter, leave, and move transitions automatically; small config options exist for duration and easing and for disabling the behavior.
- R: Uniformity over expressiveness. With no choreography API, the tool enforces that all mutations of the container animate the same way. That is a deliberate constraint: the win is consistency across every list in the product, at the cost of bespoke choreography.
- R: Framework portability. The same utility and mental model are stated to work across Vue, React, Solid, and plain JavaScript, which enforces a product-level rule: motion behavior should not diverge between framework codebases.
- R: Minimal surface as governance. The README's ask to discuss changes before contributing, plus its refusal to document the API in the repo (pointing to one canonical docs site), encodes: this tool is finished-shaped, and its smallness is maintained on purpose.
- S: Standard knowledge of the implementation approach: the utility observes the wrapped parent for child additions, removals, and position changes (a MutationObserver-driven model) and drives transitions with the Web Animations API, which is why it needs no per-element declarations and no re-render hookups.
- S: Standard knowledge of the config surface (docs-site material): a small options object allowing duration and easing overrides and a disabled flag; framework wrappers (React/Vue hooks returning a ref plus an enable/disable function) so the one-line model survives idiomatic framework code.
- S: Standard knowledge of scope limits: no timeline API, no gesture support, no scroll integration, no physics -- enter, leave, and move are the entire vocabulary, and that completeness-within-smallness is the design.
- S: Standard knowledge of composition: it is commonly combined with component libraries and CSS transitions elsewhere on the page; the boundary rule is that the wrapped container's children must not have competing transform/opacity transitions.

### 5.3 Patterns worth copying (annotated good/bad usage examples from standard public knowledge)

The examples below are standard public knowledge about AutoAnimate-class tools. They are not quoted from the README.

Pattern: wrap the container, not the items.

```
// GOOD: one call owns the list. Items added, removed, or reordered
// inside it animate consistently, including siblings shuffling
// to make room (the "move" transition).
const list = document.querySelector('#todos');
autoAnimate(list);
```

```
// BAD: animating each item with its own library call. Enter animations
// will fire, but removals flash and siblings snap. The container is the
// unit that mutates; the container is the unit that animates.
```

Pattern: use it exactly where mutations happen.

```
// GOOD surfaces (standard practice):
//   - todo/task lists, notification feeds, cart line items
//   - toast stacks
//   - form rows that appear/disappear (multi-field inputs)
//   - tag/chip collections that grow and shrink
//   - tab panels and accordion bodies swapping content
```

```
// BAD surfaces:
//   - the entire <body> or app root "just in case": mutation observation
//     over the whole tree costs more and hides intent
//   - canvas/WebGL scenes, virtualized lists with recycled nodes
//     (recycling defeats the enter/leave model)
//   - elements whose children change every render for unrelated reasons
```

Pattern: keep the defaults unless a measured reason exists.

```
// GOOD: default duration and easing everywhere; the product reads as
// one system because every list moves identically.
autoAnimate(el);
```

```
// BAD: overriding duration/easing per widget. Once three lists in one
// app animate at three speeds, the zero-config win is gone -- you have
// rebuilt hand-tuned motion with extra steps.
```

Pattern: reduced motion still needs an owner.

```
// GOOD (standard practice): disable the utility when the user asks for
// less motion; the state change itself (item appears/disappears) remains.
const prefersStillness = matchMedia('(prefers-reduced-motion: reduce)').matches;
autoAnimate(el, { disabled: prefersStillness });
```

```
// BAD: assuming a one-liner is too small to need a reduced-motion story.
// Any movement, however short, should honor the OS preference.
```

Pattern: do not stack two motion owners.

```
// GOOD: AutoAnimate owns child mutations; CSS owns simple hover states
// on the items; nothing owns the same property twice.
```

```
// BAD: adding CSS transitions on transform/opacity to the same items
// AutoAnimate wraps. The two systems interpolate against each other and
// items visibly fight during enter/leave.
```

Pattern: leave big choreography to bigger tools.

```
// GOOD: AutoAnimate for the list; a declarative library (section 2) or
// GSAP (section 3) for the marketing hero, scroll scenes, and drag.
```

```
// BAD: trying to force AutoAnimate to do staggered multi-step
// choreography. It has no sequencing vocabulary by design; forcing it
// produces clever, fragile code that the next engineer will delete.
```

Pattern: toasts and stacks are the highest-value single line in the codebase.

```
// GOOD: notifications enter, exit, and shuffle upward as older ones
// dismiss -- all from one wrapper on the stack container.
autoAnimate(toastStackEl);
```

```
// BAD: hand-writing enter/leave CSS for toasts with keyframes that
// assume four positions, then breaking on the fifth. Stacks are
// mutation-shaped; animate them with a mutation observer.
```

Pattern: accordions and disclosure panels.

```
// GOOD: wrapping the accordion body's parent makes open/close animate
// height-independent (the leave animation runs before unmount), with
// zero configuration of measured heights.
```

```
// BAD: CSS height transitions requiring a measured max-height guess.
// Guessed heights are why hand-rolled accordions clip or lag.
```

Pattern: forms with dynamic rows.

```
// GOOD: multi-field inputs (phone numbers, address lines, invitees)
// appear and disappear as data changes; the container wrapper keeps
// focus management and animation independent of each other.
```

```
// BAD: animating row mounts by hand with useEffect timers, which
// double-fires under StrictMode and desyncs from keyboard flows.
```

Pattern: keep it out of drag-sort implementations that transform.

```
// GOOD: if drag-reorder uses transforms to preview the drop and then
// commits real DOM order, let the commit be instant (or handled by a
// layout/FLIP library) and keep AutoAnimate for non-drag mutations.
```

```
// BAD: expecting the observer to animate a reorder that never happened
// in the DOM because the drag library only moved transforms.
```

Pattern: tab panels swap content, not layout.

```
// GOOD: the tab body's parent is wrapped; panel swaps animate as
// enter/leave while the tab strip itself stays still. Motion goes
// where content changes, not where chrome already moved.
```

```
// BAD: animating the tab strip's underline AND the panel AND the
// container height in three different systems. One change, one owner,
// one motion -- anything more is noise stacked on meaning.
```

### 5.4 Laws and principles it embodies

- The best motion system is the one nobody configures. AutoAnimate's zero-config stance is a claim that default motion quality can be high enough that teams stop hand-tuning routine transitions -- and that consistency (everyone gets the same defaults) beats expressiveness for ambient UI motion.
- Motion follows mutation. The tool's model -- animate what changed when a container's children change -- is exactly the Collestro principle that motion answers an action. The action is the mutation; the motion is its visible acknowledgment.
- One container, one motion owner. Attaching animation at the parent level prevents the per-item inconsistency that makes hand-rolled list motion feel broken.
- Small tools should stay small. The docs-only-in-one-place, discuss-before-contribute governance encodes: resist feature creep; a utility that does one thing well outlives a framework that does ten things adequately.
- Portability is a design constraint. Same behavior across Vue, React, Solid, vanilla JS: motion should be a property of the product, not of a framework choice.
- Defaults are a feature you maintain, not a limitation you tolerate. The team's discipline (discuss before adding) exists to protect the defaults; a utility that grows an option for every edge case becomes a framework with worse defaults.
- Ambient motion has a budget of one line. If a transition needs more than one line to describe, it is not ambient anymore and should move up a layer (variants, timelines) rather than grow the utility.

### 5.5 How to apply it in a Collestro design task

Reach for AutoAnimate when the task is: making a list, grid, stack, or panel feel alive under add/remove/reorder; adding polish to CRUD interfaces with near-zero code; unifying list motion across frameworks; shipping motion in a codebase with no animation budget for hand-tuning. It is the lowest-cost answer to "make this list animate" and the right default for internal tools and data-heavy UIs.

Concretely: attach it to the smallest container that actually mutates; keep defaults; disable it under prefers-reduced-motion while keeping the state change; make sure no CSS transitions compete on the same elements; and verify it composes with, rather than replaces, component-level animation libraries used elsewhere.

Do NOT reach for AutoAnimate when: the brief wants choreography, staggering, scroll scenes, or physics (use sections 2 and 3); the container is virtualized or recycles nodes; the list is enormous and re-renders constantly (observation overhead and visual noise both rise); or the animation must be designer-authored (section 4). Also do not treat it as a full motion system: it has no timeline, no gesture, and no scroll vocabulary, and pretending otherwise produces hacks.

Sequencing tip for Collestro tasks that adopt it: introduce AutoAnimate to a codebase as a standing rule ("all list/grid mutation containers get it") rather than as a per-feature decision. The tool's value compounds with coverage -- the tenth wrapped list costs nothing and inherits the established feel -- whereas wrapping one list here and one there produces the inconsistency the tool exists to remove.

### 5.6 Verification and common mistakes

Verification checklist for a Collestro task:

- S-check: the utility is attached at container level and only where mutations genuinely occur.
- S-check: reduced-motion disables the movement while keeping the state change visible.
- S-check: no competing CSS/JS transitions animate the same properties on wrapped items.
- S-check: virtualized or recycled-node lists were excluded or proven to behave.
- S-check: framework wrappers (ref/hook) are used idiomatically in React/Vue codebases rather than raw DOM queries inside render cycles.

Common mistakes:

- Wrapping the app root: broad observation, surprising animations on unrelated mutations, and harder debugging.
- Per-item overrides that quietly re-introduce hand-tuned motion.
- Forgetting reduced motion because the tool is "just one line".
- Expecting exit animations on unmount outside a mutation context the tool observes.
- Using it on drag-sort implementations that reorder via transforms rather than DOM mutations, then debugging why nothing moves.
- Wrapping a container whose children include an open `<select>`, video, or canvas and being surprised that re-parenting during leave animations disturbs them.
- Leaving the wrapper on during bulk re-renders (hundreds of rows), producing a wave of motion the user did not ask for.
- Combining it with a component library that already animates its own list items, double-animating every row.
- Assuming SSR safety without checking; observer-based behavior only acts after hydration, which is usually fine but worth one test on first paint.
- Skipping verification that leave animations complete before removal when the app unmounts containers programmatically (route changes, tab switches); observed mutations are not the same as unmount flows.

## 6. mermaid-js/mermaid

### 6.1 What it is (repo-derived facts only)

- R: Mermaid is "a JavaScript-based diagramming and charting tool that uses Markdown-inspired text definitions and a renderer to create and modify complex diagrams."
- R: The stated main purpose: "to help documentation catch up with development." The README names the enemy explicitly: "Doc-Rot is a Catch-22 that Mermaid helps to solve" -- diagramming and documentation cost developer time and get outdated quickly, but their absence ruins productivity and hurts organizational learning.
- R: The remedy it sells: "enabling users to create easily modifiable diagrams" that "can also be made part of production scripts (and other pieces of code)."
- R: The feature list states: 20+ diagram types (Flowchart, Sequence, Class, State, ER, Gantt, Pie, Git Graph, Mindmap, Timeline, Sankey, and more); Markdown-inspired syntax ("no drag-and-drop required"); "No Design Tool Needed -- Generate professional diagrams straight from code"; a Live Editor at mermaid.live; "Version-Control Friendly -- Diagrams live as text, so diffs and reviews just work"; native GitHub rendering of mermaid code blocks in Markdown; customization via "Themes, colors, fonts, and layout directions"; "Security First -- Built-in sanitization plus a sandboxed rendering mode"; "Lightweight -- Small footprint, no heavy dependencies"; MIT license.
- R: The README demonstrates syntax for flowchart (with edge labels and node shapes), sequenceDiagram (actors, loops, notes, dashed replies), gantt (sections, dated tasks, status flags), classDiagram (inheritance and member blocks), stateDiagram-v2 (transitions from and to a start state), pie, gitGraph (branch/checkout/merge), user journey (activities with actors and scores), C4Context (persons, systems, boundaries, relationships), and a bar chart expressed through gantt syntax.
- R: It "allows even non-programmers to easily create detailed diagrams through the Mermaid Live Editor" and "can be used within GitHub as well as many other favorite applications" (an integrations list is maintained in the docs).
- R: Engineering process facts: PR visual regression testing is powered by Argos; the release process "relies heavily on visual regression tests using Applitools"; CI, coverage, bundle-size, and OpenSSF Scorecard badges are published on the README.
- R: Security posture, in the README's own words: user-supplied diagram text is risky because diagrams "contain many characters that are used in html", which makes standard sanitization unusable "as it also breaks the diagrams"; the project keeps refining sanitization but "it is hard to guarantee that there are no loop holes"; as an extra level for sites with external users, a security level renders "the diagram in a sandboxed iframe preventing javascript in the code from being executed", at the acknowledged cost of blocking "some of the interactive functionality". Vulnerabilities are reported by e-mail to security@mermaid.live.
- R: Lineage credit is given: "Many thanks to the d3 and dagre-d3 projects for providing the graphical layout and drawing libraries", and to js-sequence-diagrams for the sequence grammar.
- R: Ecosystem projects named in the README: mermaid-cli (command line), mermaid-live-editor, mermaid-server.
- R: Release mechanics: bump the version in package.json and `npm publish`, which "generates files into the dist folder and publishes them to npm".
- R: The project won the JS Open Source Awards (2019) in "The most exciting use of technology" category, per the README's own trophy callout.
- R: An official book exists: a banner for "The Official Guide to Mermaid.js" links to a landing page -- the project has outgrown its docs into print.
- R: Translations exist in the repo (a Simplified Chinese README is linked at the top), indicating a multilingual community practice.
- R: The Live Editor has preview deployments for unreleased branches: "Try Live Editor previews of future releases" links to develop and next versions of mermaid.live -- release validation is public.
- R: A "Good first issue" label is advertised in the contributors section as an entry point, with issue #866 linked as a starting place for helpers.
- R: CI infrastructure sponsorship is acknowledged (a CI provider badge), alongside the standard build/coverage/bundle badges -- the README treats supply-chain transparency as part of the project's face.

### 6.2 What it enforces (conventions, API contracts, performance and a11y commitments)

- R: Text is the single source of truth. A diagram exists as a string in a Markdown file or code block, which enforces: version control, diffs, review comments, and updates made in the same pull request as the code change being described. The README's "Version-Control Friendly" line is a contract with the development workflow, not a feature bullet.
- R: Diagrams live where the facts live. By making diagrams "part of production scripts" and rendering natively in GitHub Markdown, Mermaid enforces docs-next-to-code and attacks Doc-Rot structurally: the diagram that is a build artifact cannot quietly diverge from the code it describes.
- R: Semantics over layout. The author declares nodes, edges, labels, and direction (LR/TB); the renderer -- standing on dagre-d3 per the README's own credit -- decides positions and routes. This enforces a division of labor: authors state meaning, the engine guarantees legibility, and nobody drags boxes.
- R: Security is a shipped concern, not a footnote. Because diagram text is HTML-adjacent and often user-supplied, the project enforces sanitization by default and offers a sandboxed rendering mode for untrusted input, with an honest statement of the trade-off (interactivity is limited in the sandbox).
- R: Rendering correctness is regression-tested. Visual regression tooling (Argos on PRs, Applitools in releases) encodes the standard that a change to rendering is reviewed pixel-by-pixel, which is the diagram-world equivalent of snapshot tests.
- R: One grammar per diagram type. Flowcharts, sequences, states, gantt, C4, journeys each have their own declared grammar; mixing them is impossible by construction. This enforces that the author picks the right diagram genre for the question being answered.
- S: Standard knowledge of usage conventions that follow from the tool: keep node identifiers stable and meaningful; prefer short labels with detail in notes or docs; declare direction explicitly; theme through a central config rather than per-node inline styles; treat a diagram that no longer matches reality as a bug with the same severity as broken code.
- S: Standard knowledge of the embedding contract: mermaid code blocks in GitHub-flavored Markdown render automatically; docs sites integrate via the released npm package or CDN builds; a CLI exists for pre-rendering to files when runtime rendering is unwanted. Choosing between runtime rendering, build-time rendering, and CLI output is an architecture decision each docs surface must make once.
- S: Standard knowledge of the initialization surface: a global `initialize` call sets security level, theme, font family, and per-diagram defaults; per-diagram directives (the `%%{init: ...}%%` comment syntax) override locally. Two layers, one precedence rule.
- S: Standard knowledge of scale limits: layout engines degrade non-linearly past roughly a hundred nodes; large diagrams need subgraphs, direction changes, or splitting, not patience.

### 6.3 Patterns worth copying (annotated good/bad usage examples from standard public knowledge)

The examples below are standard public knowledge about Mermaid and diagram-as-code. Syntax families are as documented in the README; judgments are standard practice.

Pattern: flowcharts for decisions, kept shallow.

```
// GOOD: direction declared, decisions diamond-shaped, edge labels carry
// the conditions. Reads top-to-bottom like the incident it documents.
flowchart TD
  A[Deploy started] --> B{Tests pass?}
  B -- yes --> C[Deploy to staging]
  B -- no  --> D[Block and notify]
  C --> E{Smoke tests pass?}
  E -- yes --> F[Promote to production]
  E -- no  --> D
```

```
// BAD: a 60-node flowchart with crossing edges and no direction, built
// by accretion. If a diagram needs a magnifier, it needs to be split
// into a parent flow plus subgraphs or per-flow pages.
```

Pattern: sequence diagrams for protocols between systems.

```
// GOOD: participants, request/reply arrows (solid vs dashed), and a loop
// block document an API contract unambiguously.
sequenceDiagram
  participant Web
  participant API
  participant DB
  Web->>API: POST /orders
  API->>DB: insert order
  DB-->>API: order id
  loop until confirmed
    API-->>Web: status: pending
  end
  API-->>Web: 201 Created
```

```
// BAD: prose paragraphs describing "then the client asks the server".
// Sequence questions (who calls whom, in what order, what returns)
// are exactly what this grammar exists for.
```

Pattern: state diagrams for lifecycle.

```
// GOOD: states and transitions only -- no narrative padding.
stateDiagram-v2
  [*] --> Draft
  Draft --> Review: submit
  Review --> Published: approve
  Review --> Draft: request changes
  Published --> [*]: archive
```

```
// BAD: a flowchart used for a state machine, or a state diagram with
// actions buried in notes. Pick the grammar whose shapes answer the
// question: flowcharts answer routing, state diagrams answer lifecycle.
```

Pattern: consistent theming from one place.

```
// GOOD: theme decisions in one init block, mirroring product tokens.
%%{init: {'theme': 'base', 'themeVariables': {
  'primaryColor': '#eef2ff', 'lineColor': '#475569',
  'fontFamily': 'Inter, system-ui, sans-serif'}}}%%
flowchart LR
  Client --> Gateway --> Service
```

```
// BAD: inline per-node colors chosen ad hoc. A diagram set where every
// file invents its own palette reads as five vendors, not one product.
```

Pattern: diagrams in review, not after it.

```
// GOOD: the PR that changes the auth flow updates the auth flowchart
// in the same commit, and reviewers diff the diagram as text.
// GOOD: the ADR embeds a small sequence diagram of the chosen design.
```

```
// BAD: exporting PNGs from a drawing tool into docs/ and promising to
// refresh them. Stale diagrams are worse than none: they teach lies.
```

Pattern: treat user-supplied diagram text as untrusted input.

```
// GOOD: rendering end-user-authored Mermaid inside a sandboxed
// security level (the README's documented hardening), accepting that
// interactivity is reduced.
mermaid.initialize({ startOnLoad: false, securityLevel: 'strict' });
```

```
// BAD: piping user text into full-trust rendering on a public site.
// The README states plainly why: diagram text is HTML-adjacent and
// sanitization alone cannot be guaranteed airtight.
```

Pattern: size each diagram to its question.

```
// GOOD: one diagram answers one question; overview diagrams link out
// to per-domain detail diagrams. Gantt for schedules, pie for shares,
// C4 for system context, ER for data relationships.
```

```
// BAD: one mega-diagram answering every question. Layout engines can
// route almost anything; humans still have to read it.
```

Pattern: ER diagrams for data shape, gantt for plans.

```
// GOOD: entities, cardinality, and keys in a few lines; this is the
// diagram a PR that changes the schema should update.
erDiagram
  USER ||--o{ ORDER : places
  ORDER ||--|{ LINE_ITEM : contains
  PRODUCT ||--o{ LINE_ITEM : appears
```

```
// BAD: describing the data model in bullet lists inside a design doc.
// Cardinality mistakes are invisible in prose and obvious in ER syntax.
```

Pattern: gantt for plans that change.

```
// GOOD: phases, dependencies, and status flags as text; the roadmap
// diff in review shows exactly what moved.
gantt
  section Beta
  Auth        :done,    a1, 2026-01-06, 5d
  Billing     :active,  a2, after a1, 8d
  Reporting   :         a3, after a2, 6d
```

```
// BAD: a screenshot of a project-management tool pasted into the README.
// It cannot be diffed, cannot be updated in the PR, and is stale on arrival.
```

Pattern: journey and C4 have specific audiences.

```
// GOOD: user journey diagrams for service design reviews; C4 context
// diagrams for architecture onboarding. Each answers a question the
// other grammar cannot.
```

```
// BAD: using a journey diagram to document an API or a C4 diagram to
// show a checkout flow. Genre mismatches force readers to translate.
```

### 6.4 Laws and principles it embodies

- Diagrams are documentation, and documentation is code. The anti-Doc-Rot stance states the law: a diagram that is not in version control next to the thing it describes will rot, and rotting documentation is negative productivity. (In Collestro terms: any diagram a task produces should be committed as text, diff-able in review, and updateable in the same change as the design it depicts.)
- Authors declare meaning; engines own geometry. Hand-positioned boxes are why drawing-tool diagrams rot and why they take so long to make. Text-to-diagram inverts the cost: describing a relationship is cheap, updating one is a one-line diff.
- Every diagram genre answers a different question. The 20+ grammars are not variety for its own sake: flowcharts answer routing, sequences answer order, state diagrams answer lifecycle, ER answers data shape, gantt answers time, C4 answers boundaries. Choosing a genre IS the thinking step.
- Legibility beats expressiveness. Sub-100-node diagrams, short labels, explicit direction, and one question per diagram keep renderings readable; the layout engine cannot save an overloaded model.
- Untrusted text is a security boundary. Any feature that renders user-supplied text as markup must ship with a sandbox and say so honestly, including its costs.
- Visual output deserves regression tests. A renderer is code; its pixels are its behavior. The Argos/Applitools practice is a transferable standard for any skill that produces rendered design artifacts.
- Non-programmers are a first-class audience. The Live Editor exists so that PMs, designers, and technical writers can produce and maintain the same diagrams engineers produce; a documentation format gated on engineering skill recreates the bottleneck it was meant to remove.
- Ecosystem honesty: crediting d3, dagre-d3, and js-sequence-diagrams by name in the README states where the geometry magic lives. Reuse with attribution is part of the project's identity, and the same honesty should hold in Collestro outputs that build on existing systems.

### 6.5 How to apply it in a Collestro design task

Reach for Mermaid when the Collestro deliverable includes: architecture or flow documentation (READMEs, ADRs, runbooks, design docs), state machine documentation for components with complex lifecycle, sequence documentation for API or interaction protocols, ER sketches for data models, journey or gantt views in planning docs -- and when the output must be reviewable and maintainable as text.

Concretely: pick the grammar that matches the question; declare direction; keep labels short and put qualifiers in notes; theme centrally to match product tokens; keep each diagram under roughly a screenful; commit the diagram text beside the code or design it documents; when rendering third-party or end-user text, enable the sandboxed security level and document the trade-off.

Do NOT reach for Mermaid when: the artifact is a designed infographic, a marketing visual, or an illustration where layout IS the message (that is design-tool work); the diagram is auto-generated from a huge live system without filtering (render the ten edges that matter, not the ten thousand); or precise pixel control is required. Also do not hand-position anything: if you find yourself fighting the layout engine with invisible nodes and styling hacks, the model is wrong -- split or simplify the diagram instead.

A note on diagram sets in larger deliverables: when a Collestro task produces several diagrams (overview, flows, states, data), standard practice is to give them one shared init block, one naming convention for files and node ids, and one place in the docs tree, ordered by the reader's descent from context to detail. Diagram sets that each make their own aesthetic choices read like a collection of contractor work; diagram sets with one shared configuration read like a system.

### 6.6 Verification and common mistakes

Verification checklist for a Collestro task:

- S-check: each diagram answers exactly one question and fits on one screen.
- S-check: direction and genre were chosen deliberately (sequence for order, state for lifecycle, flow for routing).
- S-check: theming is centralized; no per-node color improvisation.
- S-check: the diagram text renders successfully in the target environment (GitHub block, docs site, or CLI) before the task is called done.
- S-check: diagrams were updated in the same change as the behavior they describe.
- R-check: any user-supplied Mermaid goes through sanitization plus sandboxed rendering, never full trust.

Common mistakes:

- Using a flowchart to document a state machine (and vice versa), which forces readers to reconstruct the semantics.
- Stale diagrams: the code changed and the committed diagram did not -- a review failure, not an inconvenience.
- Mega-diagrams: everything in one graph, unreadable output, guaranteed.
- Node labels carrying entire paragraphs; labels should be names, with detail in adjacent prose.
- Inventing palettes per diagram instead of one init block shared by the doc set.
- Rendering untrusted diagram text at full trust because "it is just documentation".
- Fighting the auto-layout with hacks instead of restructuring the model.
- Forgetting that the diagram is now load-bearing: once the diagram is committed next to the code, review expectations include it, and an outdated diagram is a review-blocking defect rather than a cosmetic lapse.
- Rendering user-authored diagrams with default security settings on a public site instead of the strict/sandboxed level.
- Relying on experimental diagram types (the README marks gitGraph experimental) in load-bearing docs without a fallback plan.
- Not stating the renderer decision (runtime vs build-time vs CLI) per docs surface, then debugging inconsistencies that are actually three different rendering paths.
- Pasting live-editor URLs into docs as the canonical source of a diagram; the committed text is the source, the live link is a convenience and can rot with service changes.

## 7. lucide-icons/lucide

### 7.1 What it is (repo-derived facts only)

- R: Lucide describes itself as "an open-source icon library that provides 1600+ vector (svg) files for displaying icons and symbols in digital and non-digital projects" (a C: claim in count, R: in substance), and its repo art brands it "Beautiful & consistent icon toolkit made by the community. Open-source project and a fork of Feather Icons."
- R: The library ships as an official package matrix rather than one bundle: `lucide` (vanilla JS), `lucide-react`, `@lucide/vue`, `@lucide/svelte`, `lucide-solid`, `lucide-preact`, `lucide-react-native`, `@lucide/angular`, `@lucide/astro`, `@lucide/hono`, and `lucide-static` -- each with its own npm version badge and docs link.
- R: `lucide-static` is the package designated for plain SVG files, i.e., for stacks without a component layer.
- R: An official Figma plugin exists, published on the Figma community page, so designers consume the identical set rather than a parallel export.
- R: A policy statement with unusual force: "Lucide does not accept brand logos, and we do not plan to add them in the future. This is due to a combination of legal restrictions, design consistency concerns, and practical maintenance reasons," backed by a dedicated BRAND_LOGOS_STATEMENT.md.
- R: License: ISC, "totally free for commercial use and personal use."
- R: Governance: community-driven ("made by the community"), a Discord server, contribution guidelines referenced from the README, and documentation edits invited directly via GitHub.
- R: CI is a first-class badge (build status workflow), and the docs site lucide.dev carries Icons, Guide, Packages, License, and Showcase sections.
- S: Standard knowledge of the design system itself (not claimed by this README): icons are drawn on a 24 by 24 grid as stroke-based outlines with rounded caps and joins; the default stroke width is 2 and is adjustable; icons inherit `currentColor`; and every framework package exposes the same icon names, so `circle-check` is `circle-check` everywhere.
- R: The package matrix itself carries design weight: it includes a package for server-side templating (`@lucide/hono`) and a static package (`lucide-static`), meaning the set's consistency contract extends beyond SPA frameworks to email/HTML generators and plain-file workflows.
- R: The README invites docs edits directly ("Edit this page on Github"), treating documentation corrections as low-friction contributions -- the same openness expected for icon proposals.
- R: Sponsorship tiers are named and shown with logos (with light/dark variants of sponsor art), including a Vercel "powered by" mark -- even the sponsor display follows the dark-mode-aware practice the icon set itself supports.
- R: The README's picture element uses `prefers-color-scheme` media queries for its own artwork (dark and light variants of the repo logo), practicing the environment-adaptive rendering it enables for consumers.

### 7.2 What it enforces (conventions, API contracts, performance and a11y commitments)

- R: One source of truth, many renderers. The package matrix enforces that the same 1600+ SVG definitions render idiomatically in every framework -- React components, Vue components, Angular, Svelte, static files -- instead of each team importing raw SVGs by hand and drifting.
- R: Consistency is the brand. "Beautiful & consistent" in the repo's own art and the design-consistency rationale in the brand-logo refusal together encode: an icon set is a system with rules, not a clip-art folder. Membership is governed by the rules, and contributions to the set go through review against them.
- R: Scope control as an explicit policy. The no-brand-logos statement is enforcement in the strongest form: a category of requests is pre-refused with published reasons (legal, consistency, maintenance). For Collestro this is a model: say what a system will never contain, and why, in writing.
- R: Per-framework naming discipline. The matrix shows versioned, independently released packages; consumers pin and update per framework. The `@lucide/vue` and `@lucide/angular` scoped names show a move toward org-scoped packages, which standard knowledge notes differs from older unscoped names found in legacy guides.
- R: Designer-engineer parity through the Figma plugin. The same set serves Figma files and production code, which enforces that design mockups and shipped interfaces use literally identical glyphs.
- S: The API contract common to all framework packages (standard knowledge, consistent with the docs site): components accept size, color (usually via currentColor inheritance), stroke-width, and standard SVG attributes; icons render as inline SVG; tree-shaking works with per-icon named imports.
- S: Standard knowledge of the naming conventions: icons use kebab-case file names mapped to PascalCase components in framework packages (so a `circle-check.svg` becomes a `CircleCheck` component); aliases exist for renamed icons, which matters when upgrading across versions.
- S: Standard knowledge of icon-set composition rules the community applies: corner radius, end caps, and optical alignment are consistent across glyphs; glyphs are designed to read at 16px even though they are drawn at 24; filled variants are out of scope for the core set by design.
- S: Standard knowledge of the accessibility model: an icon is an image; it either has an accessible name (when icon-only) or is hidden from assistive technology (when adjacent to a visible label). The packages pass through SVG attributes so `aria-hidden` and `aria-label` flow to the element.

### 7.3 Patterns worth copying (annotated good/bad usage examples from standard public knowledge)

The examples below are standard public knowledge about icon systems and Lucide-style stroke icon sets. They are not quoted from the README.

Pattern: one stroke width per surface.

```
// GOOD: every icon on a toolbar shares stroke-width; size changes with
// the text scale, weight never does.
<Settings size={18} strokeWidth={2} />   // toolbar
<Settings size={24} strokeWidth={2} />   // settings page header
```

```
// BAD: stroke-width 1.5 here, 2 there, 2.5 in the sidebar. Weight drift
// is the fastest way to make a UI look homemade.
// Rule: pick one width (the set default, 2) and one optical exception
// for dense surfaces at most -- then document it.
```

Pattern: size in steps, from the text grid.

```
// GOOD: icon sizes snap to the type scale: 16 in buttons/inputs,
// 20 next to body text, 24 in headers. Icons align to line height.
<button class="btn">
  <Plus size={16} aria-hidden="true" />
  <span>Add item</span>
</button>
```

```
// BAD: arbitrary sizes (17px, 19px) or sizing icons by eye per screen.
// Icons are typography-adjacent; they inherit the same rhythm rules.
```

Pattern: color via inheritance, never hard-coded.

```
// GOOD: icons inherit currentColor, so themes, disabled states, and
// dark mode work without icon-specific styles.
<span class="muted"><Info size={16} aria-hidden="true" /></span>
```

```
// BAD: fill="#4F46E5" on an icon "for the brand". The icon now breaks
// in dark mode, in disabled states, and next to every other color.
// Colored exceptions belong to a documented status-color system.
```

Pattern: meaning is never carried by an icon alone.

```
// GOOD: ambiguous actions pair icon with text; icon-only buttons
// carry an accessible name.
<button aria-label="Delete row">
  <Trash2 size={16} aria-hidden="true" />
</button>
```

```
// BAD: a bare floppy-disk-style icon for "save", or a hamburger whose
// only name is "menu-hamburger". If an icon needs a tooltip to be
// understood, it needs a label at least as often.
```

Pattern: consistent icon families, consistently sourced.

```
// GOOD: one source (this set) for every UI icon; the Figma plugin uses
// the same set; a missing glyph is added to the set, not vendored from
// another library.
```

```
// BAD: one icon from set A because it looked nicer, two from set B
// left over from the old design. Mixed stroke languages read instantly
// as drift; icons from different families rarely share grids, weights,
// or corner radii.
```

Pattern: animated icons animate their own strokes, sparingly.

```
// GOOD (standard practice): micro-motion on an icon reinforces state --
// a copy icon briefly becoming a check on success, or a refresh icon
// spinning only while the request is in flight.
{pending ? <Loader2 size={16} className="spin" aria-hidden="true" /> : <RefreshCw size={16} />}
```

```
// BAD: perpetual animation on static icons. An icon that dances forever
// directs attention to nothing (violating the Collestro rule that motion
// answers an action or directs attention) and costs battery.
```

Pattern: imports stay tree-shaken.

```
// GOOD: per-icon named imports keep only used glyphs in the bundle.
import { Search, Bell } from 'lucide-react';
```

```
// BAD: importing the entire module namespace into a component library
// "to save keystrokes", then shipping every icon to every page.
```

Pattern: empty states pair one icon with one action.

```
// GOOD: a single glyph, sized to the text scale, next to one sentence
// and one button. The icon sets tone; text and action carry the job.
<FolderOpen size={24} strokeWidth={2} aria-hidden="true" />
<p>No projects yet</p>
<Button><Plus size={16} aria-hidden="true" /> New project</Button>
```

```
// BAD: three decorative icons stacked in an empty state because one
// looked lonely. Decoration is not communication; it dilutes the one
// message the state exists to deliver.
```

Pattern: status icons follow a fixed semantic vocabulary.

```
// GOOD: the same glyph always means the same thing across the product:
// one check for success, one alert triangle for warnings, one octagon
// for errors. Users learn the vocabulary once.
```

```
// BAD: alternate icons per surface (a check here, a smiley there) for
// the same success state. Novelty in status glyphs costs comprehension.
```

Pattern: icon buttons align on the text baseline, not the box.

```
// GOOD: icons inside buttons sit on the same vertical center as the
// label text, with spacing from the same scale as text gaps; the icon
// never determines the button's height by itself.
```

```
// BAD: icon size 24 inside a 32px button and icon size 16 inside a
// 36px button across neighboring toolbars. Aligned tops, misaligned
// centers -- the toolbars read as two products.
```

Pattern: focus and disabled states are drawn, not implied.

```
// GOOD: the same glyph renders its states through color inheritance;
// focus rings come from the button's focus style, not from swapping
// the icon for a "focused variant". One glyph, many states.
```

```
// BAD: a separate icon per state (icon-active, icon-disabled, icon-hover)
// multiplied across a toolbar. State variants belong to CSS; the glyph
// set exists for meaning, not for styling.
```

### 7.4 Laws and principles it embodies

- Stroke consistency is identity. A stroke-based set with one grid and one weight system makes thousands of distinct glyphs read as one voice; the discipline is systemic (grid, cap, join, weight), not per-icon taste.
- Icons inherit context. currentColor inheritance (standard knowledge of the set's behavior) embodies the law that icons are typography-adjacent: they take their color from text, their size from the scale, and their weight from the surface.
- Scope is a published policy. The brand-logo refusal shows a system stating its boundary and reasons; a system that will not say "no" in writing eventually says yes to everything and stops being a system.
- One set everywhere, including design tools. The Figma plugin plus the package matrix enforce designer-engineer parity: the glyph in the mockup is byte-for-byte the glyph in production.
- Membership is earned by review. Community governance plus CI encodes: new icons are proposals against the system's rules, not additions to a folder.
- Consistency is enforced at the source, not by consumer discipline. The refusal of brand logos and the review of every glyph mean consumers get consistency for free; nothing in the set can violate the system because nothing enters the set without passing it. Products that rely on consumer-side discipline ("please keep stroke widths at 2") get exactly the drift they permit.
- A set's scope statement is as valuable as its glyphs. Knowing in advance that a category (brand logos) will never be included prevents the slow accumulation of exceptions that turns any system into a junk drawer.

### 7.5 How to apply it in a Collestro design task

Reach for Lucide as the default icon source whenever a Collestro task specifies interface iconography: navigation, actions, form affordances, status indicators, empty states. Use the framework package that matches the target stack, prefer per-icon named imports, snap sizes to the type scale, keep one stroke width per surface, inherit color from text, and give every icon-only control an accessible name.

When a task needs a glyph the set does not contain: first check for a semantically equivalent existing icon (renaming is cheaper than adding); if truly missing, source the addition through the project's own governance rather than pasting an arbitrary SVG into the codebase, and keep the new glyph on the same grid and stroke rules.

Do NOT reach for Lucide when: the need is brand or social logos (the project states it will never include them; source those from their owners under trademark guidance); the need is rich filled illustrations or emoji-grade pictorial content (different medium, different tool); or a design system already mandates another icon set -- consistency within the product beats consistency across products, and mixing sets is worse than a set you did not choose.

A procurement note for Collestro tasks: when the task brief references an icon by description ("a trash icon", "a settings cog"), verify the glyph exists under its actual name in the current set before writing import statements -- icon names evolve with the set's vocabulary, and stale names are a common build failure. When a glyph genuinely does not exist, prefer a semantically close existing icon over sourcing an external SVG; external glyphs arrive with foreign grids, weights, and licenses attached.

### 7.6 Verification and common mistakes

Verification checklist for a Collestro task:

- R-check: the package used matches the framework matrix (`lucide-react`, `@lucide/vue`, `lucide-static`, and so on) rather than raw SVG dumps.
- S-check: one stroke width per surface; sizes snap to the type scale.
- S-check: no hard-coded fills where currentColor inheritance is expected; theme exceptions are a documented status-color set.
- S-check: every icon-only control has an accessible name; decorative icons are aria-hidden.
- S-check: no icons from a second icon family appear anywhere in the surface.
- S-check: imports are per-icon and tree-shaken.

Common mistakes:

- Mixing icon families because a search engine surfaced a nicer glyph from another set.
- Resizing an icon by eye per screen instead of snapping to the scale.
- Setting stroke-width per component "until it looks right", producing weight drift.
- Hard-coding brand colors into glyphs that then break in dark mode and disabled states.
- Shipping brand logos copied into the icon set -- precisely the category the project refuses and for good legal reason.
- Forgetting the accessible name on icon-only buttons; the icon is an image, not a label.
- Animating static icons forever instead of tying motion to a live state (pending, syncing, error).
- Mixing the framework packages (importing from `lucide-static` inside a React component tree) instead of using the package that matches the layer.
- Sizing icons via CSS font-size rather than the size prop or explicit width/height, then inheriting stray sizes from ancestor typography.
- Using `stroke-width` tweaks to fake a "bold" variant instead of choosing a visually heavier glyph where the set offers one.
- Copying an SVG's inner markup into a codebase to "save an import", which forks the glyph from its source and breaks on the next set update.
- Assuming aliases exist for very old names without checking; renamed icons may not alias in every package at every version.
- Using decorative icons inside text links without aria-hidden, so screen readers announce the glyph's name before the link text.

## 8. storybookjs/storybook

### 8.1 What it is (repo-derived facts only)

- R: The one-line self-description: "Build, test & document components."
- R: The fuller statement: "Storybook is a frontend workshop for building UI components and pages in isolation. Thousands of teams use it for UI development, testing, and documentation" (C: in scale, R: in role).
- R: Setup is one command at the root of an existing project: `npm create storybook@latest`, with an installation guide for other package managers and manual setup.
- R: An agent-first posture, stated in an "AI" section of the README: "Storybook makes building UI with agents faster, better and cheaper. Your agent reuses the components you already have, writes stories for what it builds, tests its work by running stories, and gives you a visual review to check the result."
- R: Skills are installed with `npx storybook automigrate skills`; the README defines them: "Skills are short instruction files in your repository that tell your agent what to do at each step of a UI change. Most AI agents support skills. Your agent learns how to interact with Storybook by reading skill files, and then calls the `storybook tools` command to get work done."
- R: The `storybook tools` command surface is documented as a table: `docs list` (list all components and docs entries), `docs show` (show the props and usage examples of a component), `stories changed` (list stories that are new, modified, or affected by uncommitted changes), `test run` ("Run story tests, with accessibility checks if set up"), `review create` ("Publish a review of the stories that a change affects").
- R: An MCP addon serves the same tools from the dev server for agents that prefer MCP to CLI; supported frameworks for these features include "React, Next, TanStack, Vue, Angular, Svelte, Web Components and multiple community frameworks".
- R: Publishing: when a Storybook is published with Chromatic, "Chromatic also publishes its MCP server, at your published Storybook's URL followed by `/mcp`". The README spells out the consequence: agents connected to that server "can look up your components, with their props and usage examples, without running Storybook. This lets the teams that build with your design system reuse its components from their own repositories." Chromatic MCP hosting is stated to be free.
- R: Supporting material: a docs site with step-by-step tutorials, a Showcase of "how leading teams use Storybook", and storybook.new for instant example projects in StackBlitz.
- R: Community and governance: license badge, Discord, community page, Bluesky and X follow badges, development scripts, sponsor and backer sections in the README.
- R: The README offers a literal copy-paste prompt for agents: "Set up Storybook for me with npm create storybook@latest and follow its instructions precisely" -- setup is designed to be delegated to automation, not memorized by humans.
- R: The supported-frameworks list for the AI features is explicit: "React, Next, TanStack, Vue, Angular, Svelte, Web Components and multiple community frameworks".
- R: The MCP addon lives inside the monorepo (`code/addons/mcp/`), so the agent surface is shipped with the product rather than as a separate tool.
- R: Showcase and storybook.new are positioned as evaluation paths: see how leading teams use it, or create an example project instantly in StackBlitz.
- R: Tutorials are called out as a step-by-step learning path on the docs site, distinct from reference documentation.

### 8.2 What it enforces (conventions, API contracts, performance and a11y commitments)

- R: Isolation is the primary contract. Building "components and pages in isolation" enforces that UI is developed as a system of parts with controlled inputs (props, state, context) rather than only inside full screens where states are hard to reach and harder to review.
- R: Stories are the unit of work. The tooling contract (`stories changed`, `test run`, `review create`) enforces that every UI change is expressed as changes to stories -- which makes UI work diffable, testable, and reviewable like any other code.
- R: Documentation runs, it does not rot. "Build, test & document" in one phrase plus `docs list` / `docs show` commands enforces that the documentation of a component is generated from the same source as its rendered examples; a doc that drifts from the component is impossible by construction, because both come from the story.
- R: Accessibility is a test, not a vibe. `test run` is documented to include "accessibility checks if set up" -- an explicit contract that a11y verification is part of the standard story-test loop, and that teams must opt in and keep it on.
- R: Reviews happen against rendered states. `review create` publishes "a review of the stories that a change affects", enforcing that design and code review see actual rendered UI, not descriptions of it.
- R: Agents get a first-class interface. Skills files, a stable CLI (`storybook tools`), and MCP endpoints enforce the convention that automation talks to the workshop through published commands, not by scraping the UI. This encodes an engineering standard increasingly relevant to Collestro: design systems must expose machine-consumable surfaces or they will be bypassed.
- R: Reuse happens across repositories. The Chromatic-published MCP statement -- teams that build with your design system "reuse its components from their own repositories" -- enforces that a workshop's contract extends beyond its own codebase: props and usage examples are the API other teams consume.
- S: Standard knowledge of the story format contract: stories are functions or objects per component with args, argTypes, decorators, and parameters; the format is framework-agnostic (CSF-style), which is what makes the surrounding tooling (docs, tests, review, MCP) work uniformly across React, Vue, Angular, Svelte, and Web Components.
- S: Standard knowledge of the addon contract: UI behavior (controls, docs panels, a11y runners, viewport and background tools) is delivered as addons, so team-specific checks can be added without forking the workshop.
- S: Standard knowledge of the isolation mechanics: each story renders in its own iframe with its own configuration, so global styles from one story cannot leak into another -- isolation is enforced by the runtime, not by convention.
- S: Standard knowledge of the testing pyramid position: story tests cover component-level behavior and appearance; they complement, not replace, end-to-end flow tests and unit tests of non-UI logic.

### 8.3 Patterns worth copying (annotated good/bad usage examples from standard public knowledge)

The examples below are standard public knowledge about Storybook workflows and component documentation. They are not quoted from the README.

Pattern: one story per meaningful state.

```
// GOOD: the states a consumer can reach are enumerable and each has
// a story. Review, test, and design QA all happen against these.
//   Button
//     - Default
//     - Hover (via interaction or pseudo state)
//     - FocusVisible
//     - Loading
//     - Disabled
//     - Destructive
```

```
// BAD: one "demo" story with interactive fiddling. States that must be
// clicked into do not get reviewed, do not get tested, and regress
// silently. If a state exists in code, it exists as a story.
```

Pattern: args describe variation, code stays declarative.

```
// GOOD: variation via args keeps stories honest and generates controls
// for non-coders (standard knowledge of the args/controls model).
export const Loading = {
  args: { loading: true, children: 'Save' },
};
```

```
// BAD: copying the same story ten times and editing the JSX string
// inside each. Duplication guarantees drift between docs and truth.
```

Pattern: interactions are tests.

```
// GOOD (standard practice): play functions assert behavior -- click the
// button, expect the counter to increment -- so story runs double as
// component tests, and a11y checks ride along in the same run.
```

```
// BAD: treating screenshots alone as verification. A pixel-identical
// button that cannot be clicked is a bug no snapshot catches.
```

Pattern: docs generated from stories.

```
// GOOD: the docs page renders from the same stories that test the
// component, so the usage example cannot lie (autodocs-style pages).
```

```
// BAD: maintaining a separate documentation site with hand-written
// examples. Two sources of truth diverge on the first refactor.
```

Pattern: wire the change list into review.

```
// GOOD workflow implied by the tools table:
//   1. make the UI change
//   2. stories changed -> enumerate affected stories
//   3. test run -> run those stories with a11y checks
//   4. review create -> publish the affected states for human review
```

```
// BAD: "review the deployed staging site when you get a chance".
// Unscoped review finds nothing; scoped, published state review
// finds everything the change touched.
```

Pattern: the workshop is the design system's front door.

```
// GOOD: other teams (or agents) discover components via the published
// workshop -- its docs, props, and usage examples -- instead of reading
// source files. The README states this reuse pattern explicitly for
// published Storybooks with MCP.
```

```
// BAD: design system adoption by Slack message ("just import from
// packages/ui, you'll figure it out"). Undiscoverable systems get
// reimplemented, then the org has two buttons.
```

Pattern: motion and icons live in stories too.

```
// GOOD: a component whose motion matters has stories for the motion:
// rest, hover, pressed, and a reduced-motion variant; an icon set has
// a story per glyph at the sizes it ships at (standard practice for
// reviewing icon stroke consistency at a glance).
```

```
// BAD: reviewing animation only by clicking around the app, where
// states cannot be frozen long enough to look at.
```

Pattern: controls make the workshop the negotiation table.

```
// GOOD: designers and PMs flip args in the controls panel and discover
// constraints themselves -- what props exist, what ranges are valid --
// without reading source or opening tickets to ask.
```

```
// BAD: hard-coded props in every story, so the workshop shows one
// frozen look per component. Nobody can explore, and edge states
// (very long labels, zero items) are never seen until production.
```

Pattern: boundary content is a story, not an afterthought.

```
// GOOD: stories exist for the hostile inputs: 200-character titles,
// empty lists, zero results, one item, exactly enough to overflow.
// These are the states that break layouts in production.
```

```
// BAD: reviewing only the happy-path mockup content. Layouts collapse
// on the data the mockup never imagined -- and there was no story to
// catch it because the state "did not exist".
```

Pattern: the reduced-motion story is part of state enumeration.

```
// GOOD: a component with motion has its motion states enumerated as
// stories (rest, entering, exiting) AND a global reduced-motion story
// or addon setting that renders the degraded states on purpose.
```

```
// BAD: reviewing animation only in the default workshop environment,
// where the OS preference is off and the degraded path never renders.
```

Pattern: the docs page structure is part of the contract.

```
// GOOD: every component's docs page answers, in order: what it is,
// when to use it, props, states (linked stories), a11y notes, and
// motion notes where relevant. Consumers navigate by that shape.
```

```
// BAD: docs pages ordered by whatever the author added first. Discover-
// ability is a design property of the workshop; an unordered docs page
// teaches consumers to give up and read source.
```

### 8.4 Laws and principles it embodies

- Isolation reveals truth. A component seen with controlled inputs, one state at a time, cannot hide behind page-level context; the workshop makes the part the unit of review.
- Documentation that cannot drift. When docs, tests, and examples all render from stories, the documentation is an executable property of the component. The moment of divergence from production is the moment of divergence from docs.
- States are enumerable or they are fiction. The stories-changed / test-run / review-create contract states: if you cannot list the states you changed, you did not finish the change. Enumerated states make a11y, motion, and empty states first-class review objects.
- Accessibility is a runnable check. The "accessibility checks if set up" clause is both a commitment and a responsibility: the tool can enforce it only if the team enables it; enforcement is a partnership.
- Systems are consumed through published contracts. The MCP endpoint for a published Storybook encodes the newest law in this file: a design system's API includes a machine-readable discovery surface, because both human teammates and agents consume the system through it.
- Review should look at the thing. Published state reviews replace adjectives ("looks good") with artifacts (the exact states a change affects).
- The workshop is a contract with two audiences: humans and agents. Skills files and MCP endpoints exist because both consume the same component truth; a workshop readable only by humans will be bypassed by automation, and one readable only by machines will be bypassed by teams.
- Setup that cannot be delegated is a tax on every new teammate and every agent. The one-command installer plus copy-paste agent prompt states that a workshop must bootstrap itself.
- Evaluation paths matter. Showcase (proof at scale) and instant examples (proof in one click) are both published because adopting a workshop is a trust decision that evidence, not advocacy, settles.

### 8.5 How to apply it in a Collestro design task

Reach for Storybook patterns whenever a Collestro task builds or modifies components: enumerate the states first (default, hover, focus, loading, error, empty, disabled, reduced-motion), give each one a story, wire a11y checks into the test run, and scope review to the stories the change affects. When documenting a design decision, attach it to the stories that embody it rather than to a separate document that will drift.

When the Collestro output is a design system or a set of shared components, treat the workshop as the delivery artifact: installable via the standard one-command setup, docs generated from stories, and -- where publishing is available -- a machine-readable surface (tools CLI or MCP) so that other teams and agents reuse rather than reimplement.

Do NOT reach for Storybook when: the task is a single-page marketing build with no component system (the workshop overhead buys nothing); the goal is end-to-end user-flow testing (stories isolate parts; flows need E2E tooling); or the team has no path to keeping stories current -- an abandoned workshop is worse than none, because it advertises stale states as truth.

A note on where the workshop sits in Collestro's output chain: when a design task produces components, the workshop is both the verification surface and the handoff surface. Design QA happens against enumerated states; engineering handoff happens against the same stories; downstream consumers (human teams or agents in other repos) consume the published docs and machine-readable surface. Skipping the workshop does not remove these needs -- it just scatters them across screenshots, wikis, and Slack threads, where they drift apart.

### 8.6 Verification and common mistakes

Verification checklist for a Collestro task:

- R-check: every reachable state of each new or modified component has a story.
- R-check: the stories the change affected were enumerated (`stories changed`) and reviewed as rendered output (`review create`), not described in prose.
- R-check: accessibility checks are actually set up and passing in `test run` -- the clause is conditional, so verify the condition.
- S-check: docs pages render from stories; no parallel hand-written usage docs exist for the same components.
- S-check: motion-bearing components include rest and reduced-motion stories; icon surfaces include a size/weight overview story.
- S-check: props and usage examples are consumable without reading source (docs show, or published docs).

Common mistakes:

- One demo story per component instead of one story per state; unreviewed states regress first.
- Stories that mock data differently from production and quietly test a fiction.
- Enabling snapshot testing and calling it testing -- interactions and a11y need the run, not the pixels.
- Letting stories fall behind during refactors ("update stories later" means never); the tools table exists precisely to make updating them a scoped, cheap step.
- Treating the workshop as an internal-only artifact when the org consumes the components from other repos; discovery is the adoption channel.
- Documenting a component in a wiki and never linking the story; two sources of truth, both wrong eventually.
- Writing stories that import directly from app internals (routers, global stores) and then breaking isolation; stories should supply their own context or use decorators.
- Treating the a11y addon's silence as proof of accessibility; automated checks catch a subset, and manual keyboard and screen-reader passes remain necessary.
- Letting stories accumulate dead variants for components that changed, because nobody runs `stories changed` before review.
- Publishing the workshop without configuring the machine-readable surface, then wondering why other teams copy-paste from source instead of consuming props and examples.
- Omitting motion notes from component docs pages, so animation behavior is discovered at runtime instead of reviewed at handoff.

## 9. Motion library decision guide

This section is synthesis (standard public knowledge applied to the findings of sections 2-5), written for Collestro tasks that must pick a motion approach. It covers five options: plain CSS, Motion, GSAP, Lottie, and AutoAnimate. Icon and diagramming choices are separate decisions and are covered by their own sections (7 and 6); the bridge between them and this guide is at 9.5.

### 9.1 The decision rules, in order

Apply these rules top to bottom; first match wins.

1. Is there an animation file (JSON/AE export) designed by a motion designer, or should there be one? If yes: Lottie (section 4).
2. Is the effect a single property transition on an element whose state changed -- hover, focus, collapse, fade -- expressible in a few CSS lines? If yes: plain CSS.
3. Is the need "list/grid/panel children get added, removed, or reordered and should animate"? If yes: AutoAnimate (section 5).
4. Is the animation state-driven inside a componentized React/Vue/JS app -- presence, gestures, drag, layout transitions, scroll-linked component effects? If yes: Motion (section 2).
5. Is the need multi-element choreography, scroll storytelling, SVG morphing, text reveals, FLIP across arbitrary DOM, canvas/WebGL, or framework-agnostic showpiece work? If yes: GSAP (section 3).
6. Still unsure: choose CSS for anything stateless, Motion for component state, and escalate to GSAP only when the brief names an effect CSS/Motion cannot express.

### 9.2 Comparison table

| Dimension | CSS | Motion | GSAP | Lottie | AutoAnimate |
| --- | --- | --- | --- | --- | --- |
| Core model | declarations | declarative state | timeline engine | authored asset playback | mutation observer |
| Best at | simple transitions | component states, gestures, layout | choreography, scroll, SVG, FLIP | designer-authored illustration | list mutations |
| Setup cost | zero | package + import | package + register | package + JSON pipeline | one line |
| Authoring skill | engineer | engineer | engineer | motion designer (AE) | engineer |
| Choreography depth | none | sequences via variants | deepest (labels, scrub, reverse) | none (baked in AE) | none |
| Reduced-motion story | media query | built-in hook/config | gsap.matchMedia() | swap to poster | disable option |
| Framework fit | all | React/JS/Vue first-class | all (React via useGSAP) | all (player per platform) | Vue/React/Solid/JS |
| Payload cost | none | small runtime | runtime + plugins | player + JSON asset | tiny runtime |
| Failure mode | jank if layout props | two owners of one value | leaked tweens, unregistered plugins | oversized JSON, offscreen loops | fights other transitions |
| When NOT | anything stateful | one-line transitions | simple state tweaks | micro-interactions | choreography |

How to read the table: the rows are ranked by how often they decide a task. The "Core model" and "Best at" rows usually settle the choice; "Payload cost" and "Failure mode" settle it for teams with strict budgets or thin maintenance capacity; "Reduced-motion story" is non-negotiable in every direction -- an option with a weak reduced-motion story is only acceptable when the motion itself is optional decoration that can be dropped entirely.

Two meta-notes the table cannot carry. First, the options are not mutually exclusive; mature products run two or three of them at different layers (see 9.5). Second, "CSS" is not a do-nothing baseline -- it is a real motion system with media queries, scroll-driven animation, and view transitions in modern engines, and it should be the first thing evaluated, not the last.

### 9.3 What each option is actually for

Plain CSS -- the default layer.

- For: hover, focus-visible, active states; collapsible disclosure with grid-template-rows or height transitions on small subtrees; opacity fades; transform-based micro-feedback; media-query-gated animations; scroll-driven animations where the CSS feature set is sufficient (S: progressive enhancement, check support before relying on it).
- Enforces: zero runtime, zero dependency, compositor-friendly defaults if authored on transform/opacity.
- Not for: sequencing multiple dependent steps, reacting to unmount, physics, measuring layout, interruptible scrubbing.
- A11y story: one media query (`prefers-reduced-motion`) handles the whole layer; keep the fade, drop the movement.
- Tell: if you are writing keyframes with more than three steps or coordinating two elements by delay alone, CSS is being stretched.

Motion -- the component-state layer.

- For: enter/exit with AnimatePresence; hover/press/drag gestures; layout and shared-layout transitions; spring physics on user-manipulated elements; scroll-linked component effects; sequencing via variants when the states are the source of truth.
- Enforces: motion declared next to state; springs for interaction; reduced-motion as a first-class branch.
- Not for: one-property transitions CSS already covers; document-level scroll showpieces; designer-authored assets.
- Failure modes to check: animating layout props by hand, JS/CSS fighting over one property, missing AnimatePresence exits.

GSAP -- the choreography layer.

- For: multi-element timelines with labels and overlap; scrubbed scroll storytelling; SVG morphing and motion paths; split-text reveals; FLIP across arbitrary DOM; drag with snapping; normalization across browsers; canvas/WebGL value driving.
- Enforces: one clock, registered plugins, explicit cleanup, matchMedia for responsive/reduced branches.
- Not for: single-element state feedback inside components; anything a CSS rule expresses; teams unwilling to manage contexts and cleanup.
- Failure modes: unregistered plugins, setTimeout choreography, tweens outliving components, scrub without easing.

Lottie -- the authored-asset layer.

- For: AE-designed illustration, brand moments, empty states with character, logo stings; multi-platform parity of the same asset; segments of long comps used as interactions.
- Enforces: designer-engineer pipeline, payload discipline (gzip, node count), renderer choice, title/description or aria-hidden, destroy on teardown.
- Not for: anything state-reactive per user input; micro-interactions; interfaces where the JSON budget is unaffordable.
- Failure modes: autoplay+loop heroes running unseen, uncloned animationData with repeaters, canvas renderer with unhandled clearing, missing poster for reduced motion.

AutoAnimate -- the ambient-polish layer.

- For: list/grid/stack mutations; toast stacks; form rows appearing and disappearing; tag chips; tab and accordion content swaps; zero-budget motion in internal tools.
- Enforces: container-level ownership, default consistency, framework portability.
- Not for: choreography, gestures, scroll, virtualized recycled lists, anything needing bespoke timing.
- Failure modes: wrapped app root, per-item overrides, competition with CSS transitions.

A negotiation rule for briefs: when a brief names a technology ("do it in GSAP") or forbids one, treat that as a constraint to record, not a decision to relitigate silently -- but if the constraint contradicts the failure-mode rows above, surface the conflict in the task output in one sentence ("GSAP requested for hover states; a CSS rule expresses this with zero runtime; proceeding per brief"). Briefs can be wrong; the wrongness should be visible, not hidden by either compliance or quiet defiance.

### 9.4 Scenario walkthroughs

The scenarios below are standard-practice judgments, not repo claims. Each names the recommended layer and the deciding rule.

Scenario: search input clearing icon fades when text is present. Recommendation: CSS. One class toggle, one opacity transition, done.

Scenario: product card lifts on hover and its shadow deepens. Recommendation: CSS (transform + box-shadow transition), unless the card also animates layout (then Motion layout).

Scenario: a todo list where completing an item strikes it through and the rest slide up. Recommendation: AutoAnimate on the list container; the strike-through is CSS.

Scenario: a drawer that slides in and traps focus, unmounting on close. Recommendation: Motion with AnimatePresence, or CSS class-based if the drawer stays mounted; AutoAnimate is not the tool for presence of a single element.

Scenario: drag-to-reorder kanban cards with spring settle. Recommendation: Motion (drag + layout springs), or GSAP Draggable/Flip if the board is not framework-managed.

Scenario: marketing page where a chart draws itself as the user scrolls through the story. Recommendation: GSAP ScrollTrigger with scrub; stroke-dashoffset tween; reduced-motion branch shows the final chart.

Scenario: a hero where 40 words stagger in with overlapping phases, then a CTA pulses once. Recommendation: GSAP timeline (SplitText-class work); Motion variants could do a smaller version if the page is React and the effect must live with component state.

Scenario: onboarding empty state with a mascot illustration that blinks and waves. Recommendation: Lottie from the motion designer; poster for reduced motion; play on first paint in view, destroy on route change.

Scenario: settings page rows that appear as users add custom fields. Recommendation: AutoAnimate on the rows container.

Scenario: an SVG logo morph into another shape on scroll through a brand section. Recommendation: GSAP MorphSVG (a named plugin in section 3.1); Lottie only if the motion designer authored the morph in AE.

Scenario: a data table with hundreds of virtualized rows; rows update live. Recommendation: no list animation at all, or CSS on the row contents; AutoAnimate on a virtualized container is a known mismatch (5.3).

Scenario: a button that shows a spinner while a request is in flight. Recommendation: CSS keyframe spin; icon swaps per section 7.3; no library needed.

Scenario: scroll-linked progress bar for a wizard. Recommendation: CSS scroll-driven animation where supported; Motion useScroll-class API in React apps; GSAP when other scroll choreography already owns the section.

Scenario: dashboards where number tiles count up when the page loads. Recommendation: Motion (value animation on state) or GSAP once on load; keep under reduced-motion (show final value instantly).

Scenario: modal with scale-in, backdrop fade, exit on Esc. Recommendation: Motion presence transitions if React; CSS + a tiny JS state toggle otherwise; both honor reduced motion with instant show/hide.

Scenario: a tooltip that follows the cursor with slight lag. Recommendation: Motion (spring-follow on a value) or GSAP quickTo-class utilities; plain CSS cannot lag a position that changes every frame. Under reduced motion: position instantly, no lag.

Scenario: a horizontal scroller whose cards peek based on scroll velocity. Recommendation: GSAP (velocity-aware scrubbing via Observer/ticker) -- this is velocity-driven choreography, outside CSS's declarative reach.

Scenario: skeleton screens that shimmer while data loads. Recommendation: CSS keyframes on a masked gradient, paused or simplified under reduced motion. No library.

Scenario: a confetti burst on form success. Recommendation: Lottie if the motion designer authored it; a small JS particle library otherwise; GSAP only if one is already resident. Confetti is one-shot choreography with no state coupling -- do not wire it to a framework animation system.

Scenario: text in a hero revealing word by word with mixed emphasis. Recommendation: GSAP SplitText-class workflow if the budget justifies it; Motion variants per word otherwise; CSS only for a whole-block fade.

Scenario: a settings list where toggling a row expands an inline panel. Recommendation: AutoAnimate on the rows container (the mutation does the work), or CSS grid-rows transition for a single fixed panel.

Scenario: number counters animating during a price comparison scroll. Recommendation: Motion or GSAP driven by in-view/scroll triggers; must degrade to final values under reduced motion.

Scenario: page-to-page navigation where the shared header persists and content swaps. Recommendation: CSS view-transition API where supported (S: progressive enhancement), Motion shared layout in React apps, GSAP FLIP elsewhere; content swaps must remain instant under reduced motion.

Scenario: a dashboard widget grid where users drag tiles to rearrange. Recommendation: FLIP (GSAP Flip or Motion layout) for the commit; AutoAnimate is not the tool because the reflow is not a plain child mutation under observer control.

Scenario: an image carousel with momentum and snapping. Recommendation: GSAP Draggable with snap, or a dedicated carousel primitive; Motion for the spring settle if the carousel lives in React state.

Scenario: a long legal document that fades sections in as the user scrolls. Recommendation: none, or the mildest CSS opacity entrance gated by in-view -- text-heavy reading surfaces get the most conservative motion budget of any surface in a product.

Scenario: an offline banner that slides down from the top of the viewport when connectivity drops. Recommendation: Motion or CSS one-shot entrance (transform + opacity), dismissible, no loop; under reduced motion it appears instantly with the state change retained.

Scenario: a file upload row that morphs from progress bar to checkmark. Recommendation: Motion (layout/state transition within the row) with the icon swap per the icon section's rules; CSS alone only if the morph is a simple crossfade.

### 9.5 Combining tools and the icon/diagram bridge

Combination is normal, ownership per property is the law.

- CSS owns static-state micro-transitions in every product, regardless of what else is installed. Removing CSS from consideration is the most common architecture mistake.
- Motion owns component lifecycle and gestures in framework code; AutoAnimate may own container mutations in the same app; GSAP may own one marketing section of the same site. Boundaries are drawn by element, never by property on the same element.
- Lottie assets play inside components that Motion or GSAP orchestrate: the library drives the container, the asset plays inside. Two owners of one element are fine when they own different things (position vs. content).
- The bridge to icons (section 7): icon micro-motion (spin while pending, swap to check on success) belongs to the same ownership rules as everything else -- CSS or Motion, one owner, reduced-motion honored. Never mix a second icon family to get an animation; animate the icon you have.
- The bridge to diagrams (section 6): diagrams are documentation, not motion surfaces. If a task asks for an animated architecture diagram, first ask whether the motion carries information; if it does, sequence it with GSAP or Motion and keep the Mermaid source as the static truth the animation illustrates.
- The bridge to component workshops (section 8): motion states are enumerable states like any other. A component that animates should have rest, entering, exiting, and reduced-motion stories; the workshop is where motion review becomes repeatable instead of performative. Animate-then-screenshot review is how products end up with motion nobody approved.
- The bridge to icon systems (section 7) is also a budget line: icon micro-motion lives in the same ownership model, and icon sets that ship motion variants (spinners, progress glyphs) are the sanctioned source of animated glyphs -- never a second icon family.
- Budget the layers in order: CSS (0KB) < AutoAnimate (tiny) < Motion (small) < GSAP (runtime + plugins) < Lottie (player + asset KBs). A product should be able to name, in one sentence, which layer owns which surface.

### 9.6 Cross-cutting defaults for any motion decision

- Property whitelist: transform (x, y, scale, rotate) and opacity animate freely; everything else needs a justification (layout prop, FLIP, or a measured reason). Layout properties per frame are never acceptable.
- Duration bands (standard practice): 100-200ms state confirmations; 200-300ms entrances/exits; 300-500ms scene transitions; anything above 500ms needs to be choreography the user controls.
- Easing: ease-out for entrances, ease-in for exits, springs for direct manipulation; linear only for loops and scrubbing.
- Reduced motion is a sibling branch, never a patch: the state change survives, the movement does not. Poster/still variants exist for authored assets.
- One owner per property per element; competition is a bug, not a style.
- Exit animations are mandatory for anything that unmounts in place; disappearing-in-one-frame loses the user's object permanence.
- Every animation must answer "what action does this acknowledge, or what does it direct attention to?" -- if the answer is nothing, delete it.
- Interruptibility: user-initiated actions can interrupt running animations without queueing; the new state wins, and the transition is from wherever the animation currently is, not from its start.
- Token naming mirrors function, not effect: `feedback-press`, `panel-enter`, `scene-wipe` -- names that encode purpose survive redesigns; names that encode values (`fast-150`) go stale immediately.
- Motion review belongs in the same review as the state change it answers; a motion PR separate from the behavior PR is how orphaned animations are born.
- When in doubt between two layers, choose the smaller one and document the escalation path: it is cheaper to add GSAP to one section later than to remove it from an app that never needed it.
- Assets and effects have a deprecation story or they do not ship: an animation that can be turned off by one flag (layer removal, feature switch) is reviewed as product surface, not as garnish.
- Test motion at both ends of the hardware range and at both ends of the motion-preference range; the middle is where everyone develops, and it is not where everyone lives.
- Durations halve on interrupt: if a user re-triggers mid-flight, the remaining transition should feel snappier, not stacked.
- Repeated actions get shorter motion than first-time actions: the tenth dismissal of the same dialog should be quicker than the first, and the quickest correct answer is often to remove the animation entirely for repeat views.
- Any animation tied to real-time data (prices, statuses, counters) needs a settled visual state for screenshots, tests, and accessibility -- motion is a layer on a stable final state, never the state itself.

### 9.7 Rapid answers for common Collestro questions

Each answer below is standard-practice judgment applying the decision rules of this section. Use them as defaults; justify departures in the task output.

Q: The brief says "add some animation" with no specifics. Where do I start?
A: Enumerate the interactions first (hover, focus, expand, submit, list changes), give each a one-line CSS transition where a state changes, wrap mutating lists with AutoAnimate, and report what was deliberately left unanimated. "Some animation" is almost always satisfied by acknowledging existing actions, not by adding ambient motion.

Q: The team will maintain exactly one motion dependency. Which one?
A: For a componentized React/Vue product, Motion. For a marketing/docs-heavy site with scroll storytelling, GSAP. Everything CSS can express belongs to CSS either way; the one dependency is for what CSS cannot do.

Q: Does JS-driven motion break server-side rendering or first paint?
A: Declarative libraries animate after hydration; CSS rules apply pre-hydration. Gate JS motion on hydration, avoid `from()` tweens on server-rendered content (they flash the un-animated state), and keep above-the-fold state changes CSS-based so they survive slow JS.

Q: Mid-range Android is a hard constraint. What changes?
A: Strict transform/opacity discipline, fewer simultaneous animations, staggered groups instead of all-at-once, canvas renderer for dense Lottie comps, and a real device pass -- emulation lies about frame pacing.

Q: Is an 800KB animation JSON acceptable for a hero?
A: Negotiate the asset, not the budget: ask for segments, simplified nodes, and gzip (the Lottie section's payload laws), load it only in view, and require a poster. If the asset cannot shrink, it is a design problem and goes back to the motion designer.

Q: How do I animate list reordering in React without layout thrash?
A: Motion `layout` props on items or a FLIP approach; the DOM reorders once and transforms animate the delta. Never animate top/left per frame to fake it.

Q: We already use Motion. Do we need GSAP too?
A: Only if the brief contains GSAP-named effects (scroll storytelling with pinning, SVG morphing, split-text). Run the 9.1 rules; "we already have GSAP" is not a reason, and "GSAP can do it too" is not a reason either.

Q: Which animations survive `prefers-reduced-motion: reduce`?
A: Opacity fades at or under ~200ms, color and state changes, and anything that communicates meaning without movement. Movement itself (translate, scale, rotate, parallax, velocity effects) is removed; the state change stays.

Q: Line-drawing animations (SVG stroke-dashoffset) violate the transform/opacity whitelist. Allowed?
A: As the sanctioned exception for drawing effects: it is the standard technique for chart and logo line reveals, it scales with path length rather than layout, and it must still be reduced-motion-aware (show the drawn state). Test cost on long paths.

Q: Scroll parallax -- still acceptable?
A: As scroll-linked value mapping (Motion useTransform-style or GSAP scrub) on decorative background layers only, never on content the user is reading, and disabled entirely under reduced motion. Parallax on text is a legibility bug.

Q: How many simultaneous animations are too many?
A: There is no universal number; there is a budget per surface. Stagger groups instead of animating everything at once, cap decorative animation on any one screen, and let a low-end device pass arbitrate. If a screen needs a spreadsheet to track its animations, the design is carrying motion debt.

Q: Should a page animate on first load?
A: First-visit entrances are legitimate choreography (one short sequence, under ~500ms total, content never hostage to it). Repeat views within a session should skip or shorten entrances; nothing should animate on every navigation.

Q: What duration token set should a product standardize on?
A: Three to five: an instant/feedback token (~120-150ms), a default transition (~200-250ms), an entrance/exit token (~250-300ms), and a scene token (~400-500ms). Fewer than three and everything feels rushed or mushy; more than five and nobody remembers which is which.

Q: Do hover animations matter on touch devices?
A: Never as the sole carrier of meaning -- touch has no hover. Any hover-revealed control needs a touch equivalent (visible affordance, tap-to-reveal), and hover styles should be gated to hover-capable pointers so sticky-hover does not haunt mobile browsers.

Q: Motion for empty states?
A: Either an authored asset (Lottie territory) with a rest frame and a reduced-motion poster, or a static illustration. Empty-state loops that run forever are the most common pointless battery drain in product UIs.

Q: Who owns motion tokens -- design or engineering?
A: Both, in one codified file. Design names and tunes them; engineering reviews their cost and platform behavior; neither edits them ad hoc in feature code. A motion token that lives only in a Figma file or only in a stylesheet is a future inconsistency.

Q: How is motion QA done without watching every animation by hand?
A: Enumerate motion states as stories (workshop section), review them as frozen states, run a reduced-motion pass and a slow-motion pass on changed surfaces, and spot-check on a low-end device. Manual watching is the acceptance pass, not the review system.

Q: When is "no animation" the right recommendation?
A: Long-form reading surfaces, high-frequency repeated actions, live-updating data regions, error recovery flows, and anywhere the motion cannot name the action it acknowledges. Recommending nothing, with reasons, is a valid and senior answer.

## 10. Status table

Fetch date for all rows: 2026-12-07. Branch shown is the one the README was fetched from after fallback. Status "available" means the README was retrieved and its content is reflected in the section named.

| # | Repository | URL | Branch fetched | Status | Section |
| --- | --- | --- | --- | --- | --- |
| 1 | motiondivision/motion | https://github.com/motiondivision/motion | main | available | 2 |
| 2 | greensock/GSAP | https://github.com/greensock/GSAP | master | available | 3 |
| 3 | airbnb/lottie-web | https://github.com/airbnb/lottie-web | master | available | 4 |
| 4 | formkit/auto-animate | https://github.com/formkit/auto-animate | master | available | 5 |
| 5 | mermaid-js/mermaid | https://github.com/mermaid-js/mermaid | master | available | 6 |
| 6 | lucide-icons/lucide | https://github.com/lucide-icons/lucide | main | available | 7 |
| 7 | storybookjs/storybook | https://github.com/storybookjs/storybook | main | available | 8 |

No repository was marked unavailable. No star counts, download counts, or contributor counts are recorded in this file, by scope decision: popularity metrics are not design evidence.

Reading notes for the table: the "Branch fetched" column matters because several of these projects develop on non-default branches (GSAP's README lives on master; Mermaid's flow centers on develop with master as the published mirror; Storybook uses main). A future refresher of this file should reproduce the fallback order (main, then master, then develop, then next) and re-verify any R-labeled statement whose wording could have changed. Sections of this file can be refreshed independently; the per-repo sections are self-contained by design, and section 9 needs no refresh unless the tool layer itself shifts.

## 11. What was not verified

Scope of verification: README text only, fetched on the date above. The following were NOT verified and should not be cited as verified from this file:

- Runtime behavior of any library. No code was executed; API behavior described in sections 2-9 beyond the README (hooks, props, options, configuration keys) is labeled S and rests on standard public knowledge.
- Version currency. The GSAP version visible in the README CDN snippet was 3.15; package versions shown as npm badges were not recorded, and any of them may have moved since fetch. A Collestro task must check current versions before pinning.
- Numeric claims are C-labeled, not verified: Motion's "120fps, GPU-accelerated" engine statement, 450+ examples and 110+ tutorials; GSAP's "over 12 million sites"; Lottie's ecosystem breadth; Mermaid's "20+ diagram types"; Lucide's "1600+" icon count; Storybook's "thousands of teams".
- Bundle sizes. "Tiny footprint", "small footprint", and "tree-shakable" are repo claims; no measurement was taken in this file.
- Accessibility behavior under real assistive technology. The a11y commitments recorded (reduced-motion APIs, SVG title/desc, story-level a11y checks, aria guidance) are what the repos document or standard practice prescribes; screen-reader behavior was not tested.
- Security claims. Mermaid's sanitization and sandbox modes are recorded as documented; no penetration or bypass testing was done here.
- Issue trackers, changelogs, source code, and docs sites beyond the READMEs were not mined. Statements in this file that those sources would refine include Motion's premium-API scope, GSAP's plugin availability details, Lottie's feature matrix edge cases, AutoAnimate's exact options surface (docs-site-only in the README), Mermaid's per-diagram-type config, Lucide's package naming migration details, and Storybook's skill file contents.
- Whether sibling files' guidance conflicts with anything here. This file was written to avoid duplicating sibling prose, but no conflict audit was performed against design-skill-repos.md, component-library-repos.md, or motion-icons-tooling-repos.md; a maintainer reconciling all source files should treat that audit as outstanding.
- The exact content of Motion's llms.txt, Motion's MCP server responses, Storybook's skill files, and Mermaid's per-diagram-type configuration pages: all were linked from the READMEs but not fetched; statements about them here are limited to what the README itself says.
- Licenses beyond the primary one: sub-projects, examples, and sponsor-linked properties referenced from the READMEs may carry different terms; only the README's stated license for the main project was recorded (MIT for Motion and Mermaid, the GSAP standard no-charge license, ISC for Lucide; Lottie and AutoAnimate and Storybook licenses were visible in badges or not stated and were not chased).
- Accessibility conformance of any demo or example code shown in the READMEs; the examples are illustrative snippets, not audited surfaces.
- Whether the R-labeled quotes remain verbatim in the repos at read time; READMEs are living documents and wording can change without notice. Re-verify before quoting any line of this file in external materials.
- Framework-level accessibility behavior of the icon packages under specific screen reader/browser pairs; the guidance here reflects standard SVG accessibility practice, not per-environment testing.
- Performance behavior of AutoAnimate's observation on very large or rapidly re-rendered containers; the guidance to avoid those containers is standard practice, not a measured threshold.

If a Collestro task needs any of the above verified, the correct step is to fetch the specific docs page or run the specific measurement for that task, then record the result in the task's own notes -- not to upgrade an S or C label in this file without evidence.

Maintenance guidance for this file: refresh the status table first (re-run the fetch with the documented fallback order and update branches and availability), then refresh individual repo sections only when their READMEs changed in ways that touch R-labeled statements. S-labeled material ages slowly and should be edited only with a specific reason; C-labeled claims should be re-checked whenever a refresher touches the section. If a repository is renamed, archived, or moved, record that in the status table and leave the body text as a dated snapshot rather than rewriting history -- the file is a research log, and logs keep their dates.
