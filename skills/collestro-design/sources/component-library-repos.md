# Component Library Repos: Reference Sources for the Collestro Design Skill

This file records what eight public component libraries and component utilities actually promise, how they enforce those promises, and where their contracts are useful to a Collestro design task. It is the second of three source files produced for task 2-a; the first (`design-skill-repos.md`) covers the instructable layer of agent design skills, and the third (`motion-icons-tooling-repos.md`) covers motion, icon, and diagram tooling. This file sits in the middle: it covers the building blocks a design task is actually made of, and the contracts those blocks offer to whoever composes them.

Fetched 2026-12-05. Method: README files pulled from raw.githubusercontent.com across candidate branches, plus repo tarballs via codeload.github.com where the README alone was too thin to describe structure honestly. The GitHub REST API was rate-limited at fetch time, so no popularity metrics (stars, forks, downloads beyond what READMEs print themselves) appear in this file.

## Table of contents

- [1. How to read this file](#1-how-to-read-this-file)
- [2. shadcn/ui](#2-shadcnui)
- [3. Radix UI Primitives](#3-radix-ui-primitives)
- [4. Material UI (MUI)](#4-material-ui-mui)
- [5. Chakra UI](#5-chakra-ui)
- [6. Headless UI](#6-headless-ui)
- [7. Ant Design](#7-ant-design)
- [8. Fluent UI](#8-fluent-ui)
- [9. nice-modal-react (eBay)](#9-nice-modal-react-ebay)
- [10. Cross-library comparison and selection guide](#10-cross-library-comparison-and-selection-guide)
- [11. Status table](#11-status-table)
- [12. What was not verified](#12-what-was-not-verified)

## 1. How to read this file

### 1.1 Why component contracts matter to a design skill

A design skill can demand tokens, states, and accessibility, but the demand lands on real code: a dialog, a menu, a form. Component libraries are where those demands are pre-paid or not. A primitive that manages focus and ARIA for you means the design skill's accessibility gate starts mostly green; a styling system that fights tokens means the same gate starts red. Reading what each library actually commits to - in its own words, from its own repository - lets Collestro pick the right base for a task and, more importantly, know which guarantees it inherits and which it must verify itself.

### 1.2 Status legend

| Status | Meaning |
|---|---|
| FETCHED | The repository's README (and where noted, extra files from a repo tarball) was downloaded and read. Sections N.1 and N.2 for that repo are derived from that fetched content. |
| UNAVAILABLE | The repository could not be fetched under the given URL. It gets no content section, only a status line. |

All eight repositories assigned to this file are FETCHED. None are unavailable.

### 1.3 What is repo-derived and what is not

Three kinds of content are separated, and they must not be confused when quoting:

- **Repo-derived facts** (sections N.1 and N.2): what the fetched README or tarball files actually say - purpose, structure, stated conventions, stated accessibility commitments. These are attributed inline ("the README states", "the SKILL.md rule"). Anything not traceable to fetched content is excluded from these subsections.

- **Standard practice** (sections N.3 through N.6): usage patterns, principles, application steps, and verification advice drawn from general public knowledge of these widely used tools. This knowledge is legitimate engineering craft, but it is never presented as "the repo says". Where the repo actually does say something, the N.1/N.2 subsections carry it instead.

- **Judgment calls** (mostly N.5 and N.6): this file's recommendations for Collestro routing - when to adopt a library, when to extract its principles instead. Advice, not fact.

### 1.4 Reading conventions

- Each repo gets one numbered section with six fixed subsections: what it is, what it enforces, patterns worth copying (good/bad pairs with a one-line why), laws and principles it embodies, how to apply it in a Collestro design task, and verification plus common mistakes.

- This file deliberately reads the libraries as contracts rather than as feature lists. A feature list goes stale in a release; a contract (who owns the DOM, who owns focus, who owns styling) survives.

- Two of these repos (shadcn/ui and Radix) are directly coupled in practice: shadcn/ui components are distributed as source that composes Radix primitives (or, more recently, alternative bases). The file notes the coupling where it matters but keeps each repo's facts in its own section.

- Version-sensitive details (major versions, package names that changed) are reported as the fetched READMEs state them, with the fetch date as the anchor. Verify against the live repo before making release decisions.

### 1.5 What this file is not

- It is not a ranking. No popularity or quality score is assigned; the status table records fetch success, nothing else.

- It is not an adoption guide for every stack. Collestro tasks touch React most often, but two of these libraries ship Vue variants (Headless UI) and one ships across many frameworks (Radix via community ports; Fluent UI ships Web Components). Framework advice lives in `collestro-web`, not here.

- It is not a substitute for the documentation sites. Where a README is thin (shadcn/ui is 467 bytes), this file says so and leans on the extra repo files it fetched, while pointing to the official docs for the rest.

## 2. shadcn/ui

### 2.1 What it is (repo-derived facts only)

- The repository `shadcn-ui/ui` has a deliberately short README (467 bytes at fetch time) whose thesis is one sentence: "A set of beautifully designed components that you can customize, extend, and build on. Start here then make it your own. Open Source. Open Code. **Use this to build your own component library**."

- Documentation lives at ui.shadcn.com/docs; contributing via the repo's CONTRIBUTING.md; licensed MIT. That is the entire README.

- The repository is much larger than its README. The fetched tarball (22.4 MB, 7,304 archive entries) shows a monorepo: `apps/v4` (the documentation app, including `content/docs/*.mdx` pages and a registry of components), `packages/shadcn` (the CLI), and a component registry whose structure the SKILL.md and file tree reveal.

- The registry is organized by "bases": the file tree contains `apps/v4/registry/bases/aria`, `bases/base`, `bases/radix`, and `bases/ui-sdk` - parallel implementations of the same components against different underlying primitive systems, selected per project.

- The repo ships its own agent skills inside `skills/`: `skills/shadcn/SKILL.md` plus rule files (`rules/styling.md`, `rules/forms.md`, `rules/composition.md`, `rules/icons.md`, `rules/chat.md`, `rules/base-vs-radix.md`, `rules/ui-sdk.md`) and topic files (`design-system.md`, `design-system-page.md`, `registry.md`, `cli.md`, `customization.md`, `mcp.md`); and a second skill, `skills/migrate-radix-to-base/`, with per-domain migration guides (class-mapping, consumer-props, universal-patterns, overlays, form-controls, menus, wrapper-shapes, disclosure, display-misc).

- The SKILL.md defines the project's identity in one line: "A framework for building ui, components and design systems. Components are added as source code to the user's project via the CLI." It instructs agents to run all CLI commands through the project's package runner (`npx shadcn@latest`, `pnpm dlx shadcn@latest`, or `bunx --bun shadcn@latest` per the project's `packageManager`).

- The SKILL.md embeds live project context: it instructs the agent to read `npx shadcn@latest info --json` output (project config and installed components) and to use `npx shadcn@latest docs <component>` for per-component documentation and example URLs.

- Installation is CLI-driven: components are copied into the user's project as source code, owned and modified by the user. A `components.json` file in the consuming project marks a shadcn-managed project, and the skill's trigger conditions include "any project with a components.json file".

### 2.2 What it enforces (conventions, rules, guidelines, accessibility commitments)

The fetched SKILL.md states four principles, then a list of "critical rules" with per-domain files. The principles:

- "Use existing components first. Use `npx shadcn@latest search` to check registries before writing custom UI. Check community registries too."

- "Compose, don't reinvent. Settings page = Tabs + Card + form controls. Dashboard = Sidebar + Card + Chart + Table."

- "Use built-in variants before custom styles. `variant="outline"`, `size="sm"`, etc."

- "Use semantic colors. `bg-primary`, `text-muted-foreground` - never raw values like `bg-blue-500`."

Styling rules (from `rules/styling.md` as summarized in the SKILL.md):

- `className` is for layout, not styling; never override component colors or typography.

- No `space-x-*` or `space-y-*`; use `flex` with `gap-*` (for vertical stacks, `flex flex-col gap-*`).

- Use `size-*` when width and height are equal (`size-10`, not `w-10 h-10`).

- Use the `truncate` shorthand instead of the three-property equivalent.

- No manual `dark:` color overrides; use semantic tokens (`bg-background`, `text-muted-foreground`).

- Use `cn()` for conditional classes instead of manual template-literal ternaries.

- No manual `z-index` on overlay components; Dialog, Sheet, Popover handle their own stacking.

Form rules: forms use `FieldGroup` + `Field`, never raw divs with spacing utilities; `InputGroup` uses `InputGroupInput`/`InputGroupTextarea`, never raw `Input` inside it; buttons inside inputs use `InputGroupAddon`; option sets of two to seven choices use `ToggleGroup` rather than loops of buttons with manual active state; `FieldSet` + `FieldLegend` group related checkboxes and radios; validation uses `data-invalid` on the `Field` plus `aria-invalid` on the control, with `data-disabled`/`disabled` pairs for disabled state.

Composition rules: items always live inside their group (`SelectItem` in `SelectGroup`, `DropdownMenuItem` in `DropdownMenuGroup`); custom triggers use `asChild` (Radix base) or `render` (base and ui-sdk bases), chosen per the project's base from `npx shadcn@latest info`; Dialog, Sheet, and Drawer always need a Title (`DialogTitle` etc., `className="sr-only"` if visually hidden) for accessibility; full Card composition (`CardHeader`/`CardTitle`/`CardDescription`/`CardContent`/`CardFooter`) instead of dumping everything into `CardContent`; Button has no `isPending` prop - compose with `Spinner` + `data-icon` + `disabled`; `TabsTrigger` must sit inside `TabsList`; `Avatar` always needs `AvatarFallback` for load failure.

"Use components, not custom markup": callouts use `Alert`; empty states use `Empty`; toasts follow the project base (`toast.add()` for Base UI, `toast()` from sonner for Radix and React Aria projects); `Separator` instead of `<hr>` or border divs; `Skeleton` for loading placeholders instead of custom `animate-pulse` divs; `Badge` instead of custom styled spans.

Icon rules: icons inside `Button` use `data-icon="inline-start"` or `data-icon="inline-end"`; no sizing classes on icons inside components (components handle icon sizing via CSS); pass icons as objects, not string keys.

Chat rules: chat UI composes the chat primitives (`MessageScroller`, `Message`, `Bubble`); `MessageScroller` owns scroll behavior including streaming follow and jump-to-latest - agents must not write their own `useStickToBottom` or `ResizeObserver` hooks; attachments use `Attachment`, system notes and dividers use `Marker`; assistant activity uses `Trace` with `TraceLine`s.

CLI rules: never decode preset codes or build preset URLs manually - use `npx shadcn@latest preset decode/url/open`; apply presets with `npx shadcn@latest apply <code>` or `init --preset <code>`.

### 2.3 Patterns worth copying

Pattern A: source ownership changes the styling contract.

```tsx
BAD:  // fight a black-box component with overrides
      <Modal className="!bg-white !rounded-none" style={{ zIndex: 9999 }} />

GOOD: // edit the component's source; it lives in your repo
      // components/ui/dialog.tsx -> adjust tokens and composition
      <Dialog> ... </Dialog>

WHY:  shadcn/ui's core move is ownership: the code is yours, so the
      fix is in the component, not in override battles.
```

Pattern B: semantic tokens over raw values.

```tsx
BAD:  <div className="bg-blue-500 dark:bg-blue-700 text-white">

GOOD: <div className="bg-primary text-primary-foreground">

WHY:  the rule is explicit in the SKILL.md: semantic tokens, never
      raw palette values - dark mode then works without per-file edits.
```

Pattern C: gap-based layout, never space utilities.

```tsx
BAD:  <div className="space-y-4">
         <Field1 /> <Field2 />
       </div>   // spacing collapses on wrapping, hidden margin bugs

GOOD: <div className="flex flex-col gap-4">
         <Field1 /> <Field2 />
       </div>

WHY:  the SKILL.md bans space-y/space-x; gap survives wrapping,
      responsive reflow, and conditional children.
```

Pattern D: accessible defaults are enforced by composition, not convention.

```tsx
BAD:  <div role="dialog" className="modal">  // no title, no focus trap

GOOD: <DialogContent>
        <DialogTitle>Invite member</DialogTitle>  // required
        ...
      </DialogContent>

WHY:  the rule makes DialogTitle mandatory; the sr-only class keeps
      it when the design shows no visible title.
```

Pattern E: check the registry before hand-rolling.

```bash
BAD:  writing a custom date-range picker from scratch on every task

GOOD: npx shadcn@latest search date-picker
      npx shadcn@latest docs <component>   # props + example URLs

WHY:  the first principle: existing components first; the CLI
      documents itself so the agent verifies before inventing.
```

Pattern F: composition over props sprawl.

```tsx
BAD:  <Button isLoading label="Saving..." iconLeft={Spinner} />

GOOD: <Button disabled>
        <Spinner data-icon="inline-start" /> Saving...
      </Button>

WHY:  the SKILL.md removes isPending entirely: the state is composed
      from primitives, so any state shape works without API growth.
```

### 2.4 Laws and principles it embodies

- **Ownership law.** "Use this to build your own component library": the user owns the source. Collestro's design tasks inherit this - the right fix is editing the component, not piling on overrides, and upgrades are deliberate diffs, not lockstep dependency bumps.

- **Token law with teeth.** Semantic color tokens are a critical rule with a rule file behind them; raw values are named as violations. This is Collestro's token concept made mechanically checkable in the most-used component layer.

- **Composition law.** Variants before custom styles; groups before loose items; full subcomponent composition instead of catch-all props. Collestro's review vocabulary can cite these as structure findings, not taste.

- **Accessibility by required structure.** Mandatory titles on dialogs, fallbacks on avatars, items inside groups: the accessible structure is enforced by the component contract, which is the strongest kind of a11y commitment - it fails visibly when skipped.

- **Anti-default at the system level.** The registry of bases (aria, base, radix, ui-sdk) plus community registries push agents toward searching for existing, designed solutions before inventing another look-alike.

- **Evidence loop.** `info --json` and `docs <component>` give the agent ground truth about the project before it writes code - a small, clean version of Collestro's verify-before-claiming posture.

### 2.5 How to apply it in a Collestro design task

1. Detect the project first: if `components.json` exists, the shadcn skill's rules apply wholesale; run the info command (or its Collestro equivalent) before writing any component code.

2. Search the registry before building anything: `search` first, `docs` second, write third. Record in the task sheet what was searched and what was found, so reuse is evidence, not assumption.

3. Style with semantic tokens and layout utilities only; treat raw color values and space-y/space-x as findings in review, exactly as the SKILL.md does.

4. Compose states (pending, disabled, loading) from primitives rather than requesting new props; if a variant is missing, extend the owned source component, not the call site.

5. Respect the base split: check which base the project uses (radix, base, aria, or ui-sdk) and match its trigger API (`asChild` versus `render`); the migrate-radix-to-base skill exists precisely because mixing them is a real failure mode.

6. Keep overlays' z-index and scroll behavior inside the components; never patch stacking from call sites.

7. When to reach for shadcn/ui: React + Tailwind projects wanting owned, tokenized components; tasks needing a design system scaffolded fast with a CLI; projects that want components as editable source rather than dependencies.

8. When NOT to reach for it: non-Tailwind styling systems (the rules assume Tailwind idioms); projects with an existing, incompatible component system (migrate deliberately or do not start); design tasks that must not change component source (a strict-consumer constraint changes the calculus).

### 2.6 Verification and common mistakes

- Verify tokens: grep call sites for raw palette classes (`bg-blue-500`-style) and spacing utilities (`space-y-*`); both are rule violations, not style preferences.

- Verify dialog accessibility: every Dialog/Sheet/Drawer in the diff has a Title (visible or `sr-only`), and focus handling is left to the component.

- Verify composition: no item rendered outside its group; Tabs triggers inside TabsList; Avatar with AvatarFallback; Card using its full subcomponent structure.

- Verify the base: the trigger API used matches the project's base (asChild for radix; render for base/ui-sdk); a mismatch is a runtime bug, not a style nit.

- Verify the CLI was actually used: preset codes applied via the CLI, never hand-decoded; component docs consulted via `docs <component>` before hand-writing usage.

- Common mistake: treating shadcn/ui components as an immutable dependency. They are source; the override battle is the wrong shape entirely.

- Common mistake: mixing bases in one project - radix-flavored and base-flavored components side by side. Pick per project and keep the choice in `components.json`.

- Common mistake: building chat scroll behavior by hand when `MessageScroller` owns it. The rule exists because homegrown stick-to-bottom hooks are a recurring bug source.

- Common mistake: adding `isPending`-style props to Button instead of composing Spinner + disabled, which breaks the design system's state vocabulary.

## 3. Radix UI Primitives

### 3.1 What it is (repo-derived facts only)

- The repository `radix-ui/primitives` describes itself in its README as "An open-source UI component library for building high-quality, accessible design systems and web apps" and as "a low-level UI component library with a focus on accessibility, customization and developer experience."

- The README states the two usage modes that define the project: "You can use these components either as the base layer of your design system, or adopt them incrementally."

- Documentation lives at radix-ui.com/primitives/docs, releases at the docs releases page, community on Discord and Twitter, contributions via the repo's contributing guidelines. The README credits Chromatic for "the visual testing platform that helps us review UI changes and catch visual regressions."

- License: MIT, Copyright (c) 2022-present WorkOS (stated in the README).

- The fetched tarball (1.26 MB, 1,004 archive entries) shows the architecture precisely: dozens of `packages/react/<primitive>` packages, each with its own README and CHANGELOG. Observed packages include: accordion, alert-dialog, announce, aspect-ratio, avatar, checkbox, collapsible, context-menu, dialog, direction, dismissable-layer, dropdown-menu, focus-guards, focus-scope, form, hover-card, id, label, menu, menubar, navigation-menu, one-time-password-field, password-toggle-field, popper, portal, presence, primitive, progress, radio-group, roving-focus, scroll-area, select, separator, slider, slot, switch, tabs, toast, toggle, toggle-group, toolbar, tooltip, and visually-hidden.

- Alongside the visible primitives, the tree shows the infrastructure packages that make them work: `use-rect`, `use-size`, `use-controllable-state`, `use-callback-ref`, `use-escape-keydown`, `use-effect-event`, `use-previous`, `use-layout-effect`, `use-is-hydrated`, `compose-refs`, `collection`, `context`, `direction`, `accessible-icon`, plus `packages/core/` with `primitive`, `utils`, `env-check`, `rect`, and `number`.

- An aggregate package (`packages/react/radix-ui`) exists, with its own README, providing a single entry point for the primitives.

- The presence of per-package READMEs and CHANGELOGs for every primitive is itself a structural fact: each component documents and versions independently, which is what makes "adopt incrementally" a real option rather than a slogan.

- Development tooling named in the README: pnpm as the package manager for working on the repo itself.

### 3.2 What it enforces (conventions, rules, guidelines, accessibility commitments)

- The primary commitment, stated in the README's first lines: accessibility and customization at the low level. The library's value proposition is that the hard behavioral parts - focus management, ARIA wiring, keyboard interaction, dismissal - are handled, while the visual parts are left entirely open.

- Unstyled by contract: the primitives ship behavior and structure, not appearance. A consumer that does not style them will get functional but visually bare UI; this is the design decision that makes Radix the base layer of many design systems rather than a finished kit.

- Controlled and uncontrolled state support is visible in the infrastructure: the `use-controllable-state` package exists precisely so every primitive can be driven or self-managed, a convention consumers rely on.

- Layered behavior packages encode the rules of overlays and focus: `dismissable-layer` (outside-click and escape dismissal semantics), `focus-scope` and `focus-guards` (trapping focus where it belongs), `roving-focus` (roving tabindex for composite widgets), `popper` (positioning with collision awareness), `portal` (rendering outside the DOM tree), `presence` (mount/unmount with exit animations intact), `announce` (live-region announcements), `direction` (RTL support as a cross-cutting concern), `visually-hidden` (content for assistive tech without pixels).

- Form primitives carry the semantics of inputs: `label`, `form`, `checkbox`, `radio-group`, `select`, `slider`, `switch`, plus modern form surfaces like `one-time-password-field` and `password-toggle-field`, each a standalone package with its own contract.

- The `accessible-icon` package encodes an icon convention: an icon that is purely visual must be hidden from assistive tech while its accessible name lives on the parent control.

- The naming discipline of the packages is itself an enforcement: behavior packages are named for the behavior (dismissable-layer, roving-focus), not for the widget, which pushes consumers to think in terms of interaction semantics rather than component shapes.

### 3.3 Patterns worth copying

Pattern A: compose the primitive, style the parts.

```tsx
BAD:  <div className="dropdown" onClick={open}>      // hand-rolled menu:
        <ul>{items.map(i => <li onClick={i.go}>{i.label}</li>)}</ul>
      </div>                                          // no focus, no ARIA

GOOD: <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>Open</DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content className="menu">
            <DropdownMenu.Item onSelect={go}>Label</DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>

WHY:  behavior is inherited (focus trap, escape, ARIA, roving
      focus); the only job left is the styling via className.
```

Pattern B: controlled and uncontrolled are both legal.

```tsx
BAD:  const [open, setOpen] = useState(false)   // forced control even
      <Dialog open={open}>...                    // for simple cases

GOOD: <Dialog>                                   // uncontrolled: fine
      // or, when a parent must drive it:
      <Dialog open={open} onOpenChange={setOpen}>

WHY:  primitives support both; forcing controlled state everywhere
      adds plumbing that the component already manages.
```

Pattern C: exit animations survive unmounting.

```tsx
BAD:  {open && <Modal className="animate-out" />}  // unmount kills the
                                                     // exit animation

GOOD: <Dialog.Portal forceMount={undefined}>
        <Dialog.Content className="animate-in data-[state=closed]:animate-out">
      ...
WHY:  the presence package exists so exit animations can play before
      unmount; hand-rolled conditionals throw that away.
```

Pattern D: make purely decorative icons silent.

```tsx
BAD:  <button><SearchIcon aria-label="Search icon" /> Search</button>

GOOD: <button aria-label="Search">
        <SearchIcon aria-hidden="true" />   // or use AccessibleIcon
      </button>

WHY:  the accessible-icon convention: the name belongs to the
      control; a decorative icon repeating it adds noise for
      screen reader users.
```

Pattern E: RTL is a cross-cutting prop, not a rewrite.

```tsx
BAD:  styling a mirrored layout by hand with left/right swaps

GOOD: <DirectionProvider dir="rtl"> ... </DirectionProvider>

WHY:  a direction package exists because directional behavior
      (arrows, popper alignment, roving order) must flip together.
```

### 3.4 Laws and principles it embodies

- **Behavior and appearance are different contracts.** Radix draws the line explicitly: it owns behavior and structure; the consumer owns pixels. Collestro's token and styling layers sit exactly on the consumer side of that line.

- **Accessibility is the product.** The README's first sentence commits to accessible design systems; the package tree is the proof - focus, dismissal, roving, announcements, and direction are named packages, not hidden details.

- **Incremental adoption is structural.** Per-package versioning and an aggregate entry point mean a team can take one primitive (a dialog) without a framework conversion - a good model for how Collestro should introduce any practice: one surface at a time.

- **Semantic naming.** Packages named for behaviors rather than widgets teach the right abstraction; Collestro's review language should name behaviors (dismissal, roving focus) rather than widgets when describing what a diff got wrong.

- **Visual regression is part of the workflow.** The README's Chromatic credit makes visual testing an acknowledged need of an unstyled library; Collestro's gates should assume screenshot-level verification for any styling work on primitives.

### 3.5 How to apply it in a Collestro design task

1. When a task needs a complex interactive element (dialog, dropdown, select, tooltip, popover), start from the primitive and budget the time for styling, not for behavior. Behavior bugs (focus loss, escape handling) should be inherited, not written.

2. Keep the primitive's structure intact when styling: the data-state attributes and part names are the styling API. Do not flatten the composition to make styling easier; flatten nothing.

3. Use the infrastructure deliberately: portal for overlays, presence for exit animations, roving-focus for composite widgets, direction for RTL, announce for dynamic status text.

4. Wire forms through the semantic primitives (label, form fields) rather than custom div structures; accessible names come from structure, not from aria-label patches.

5. When to reach for Radix: as the base layer of a design system; when a project needs accessibility guarantees without a visual system attached; when shadcn/ui-style ownership is wanted (shadcn components compose these primitives under the radix base).

6. When NOT to reach for it: when a finished visual system is wanted out of the box (this is deliberately unstyled); when a framework beyond React is the target without a maintained port; when the task is a tiny static page where the behavioral machinery outweighs the need.

7. Adopt incrementally as the README suggests: take the one primitive with the worst hand-rolled behavior in the codebase (usually select or dialog), replace it, verify with keyboard and screen reader passes, and only then widen.

### 3.6 Verification and common mistakes

- Verify keyboard behavior after styling: tab order, escape to close, arrow-key navigation inside menus and radio groups. Styling changes that break these are regressions, not polish.

- Verify accessible names: every interactive element has one; decorative icons are hidden; labels come from structure (Label wrapping or htmlFor) rather than scattered aria-labels.

- Verify overlays: portal in use, dismissal layers correct (outside click and escape close what should close, and only that), focus trapped inside dialogs and returned to the trigger on close.

- Verify exit animations through the presence mechanism; if an animation is cut off at close, the unmount is happening too early.

- Verify RTL with the direction provider rather than mirrored hand-CSS; check popper-collision behavior at viewport edges after styling changes.

- Common mistake: re-implementing dismissal or focus behavior on top of a primitive because a design detail seemed easier that way. The primitive's behavior is the contract; extend it upstream in the owned source instead.

- Common mistake: styling by target-hacking the DOM instead of the documented parts, which breaks silently on upgrades.

- Common mistake: treating the aggregate package as the only entry point and shipping every primitive into the bundle; the per-package structure exists for selective adoption.

- Common mistake: assuming unstyled means unstyled behavior - behavior is fully present; visual absence is not an excuse to skip testing interaction.


## 4. Material UI (MUI)

### 4.1 What it is (repo-derived facts only)

- The repository `mui/material-ui` introduces itself as "Material UI: a comprehensive library of React components that features our independent implementation of Google's Material Design system", and states it is "trusted by some of the world's greatest product teams because it's been rigorously battle-tested through more than a decade of development by thousands of open-source contributors."

- Core functionality is extended by MUI X, described as "a suite of complex components for advanced use cases" - the data-grid-class components live in a separate repository.

- The README documents a long release lineage with migration guides for each step: v5.x, v4.x, v3.x, and even v0.x, each with a dedicated upgrade page. The `@next` distribution channel points to pre-releases; `@latest` is the stable channel. The fetched README came from the master branch and references next.mui.com URLs, indicating the next-major documentation was live at fetch time.

- The repo structure around the library is visible in the README: an examples collection (linked in the repository tree under `examples/`), premium templates in the MUI Store, a roadmap page, a changelog driven by GitHub releases, and a security policy.

- Support channels are contract-like: how-to questions go to Stack Overflow rather than GitHub issues; the contributing guide covers the development process, proposing fixes, and testing.

- License: MIT. The README carries OpenSSF Best Practices and coverage badges, and lists its sponsoring infrastructure services.

- The README's sponsor structure (Diamond at 1,500 USD per month or more, Gold at 500 USD per month or more, via Open Collective or Patreon) is part of how the project sustains itself; it is organizational fact, not design guidance.

### 4.2 What it enforces (conventions, rules, guidelines, accessibility commitments)

- The library's central contract, stated in its self-description: an implementation of Material Design. Adopting Material UI means adopting that design language's components, states, and interaction conventions as the default substrate - the library enforces a system, not a bag of parts.

- Battle-tested stability is an explicit commitment: the README frames the library's value as a decade of hardening by thousands of contributors. For a design task, this translates to predictable default states (hover, focus, disabled, error) that have survived a decade of bug reports.

- TypeScript with predictable static types is a stated feature of the component set; props contracts are meant to be discoverable from the types without leaving the editor.

- Internationalization and RTL support are part of the documented feature surface; the library ships localization utilities so component text (and its direction handling) is replaceable per locale.

- Theme customization is the styling contract: the library is configured through a theme rather than through ad-hoc CSS, and the README's docs structure (getting started, customization, migration) treats theming as a first-class workflow.

- Server-side rendering support is documented as part of the environment support matrix, alongside modern browsers and Electron.

- Versioning discipline: the README points every user to migration guides per major version; breaking changes are expected to be walked, not discovered.

- The issue policy enforces signal: bugs and changes in the tracker, questions in community channels - a workflow discipline Collestro can mirror in its own repos.

### 4.3 Patterns worth copying

Pattern A: theme as the single source of visual truth.

```tsx
BAD:  <Button style={{ backgroundColor: "#1976d2", borderRadius: 8 }} />

GOOD: const theme = createTheme({
        palette: { primary: { main: brand.blue } },
        shape:  { borderRadius: 8 },
        typography: { fontFamily: brand.face },
      });
      <ThemeProvider theme={theme}>
        <Button color="primary">Save</Button>
      </ThemeProvider>

WHY:  the theme is the token layer; per-instance style overrides
      fork the design system at the call site.
```

Pattern B: states come with the component.

```tsx
BAD:  <button className={loading ? "btn-loading" : "btn"} disabled={loading}>
        {/* hand-managed hover, focus, disabled, loading states */}

GOOD: <LoadingButton loading={submitting}>Save</LoadingButton>
      // hover, focus, disabled, and the loading affordance are
      // the component's job

WHY:  the decade of battle-testing lives in the state handling;
      hand-rolling it re-opens fixed bugs.
```

Pattern C: variants and slots over CSS patches.

```tsx
BAD:  .MuiButton-root { text-transform: none !important; }

GOOD: const theme = createTheme({
        components: {
          MuiButton: { styleOverrides: { root: { textTransform: "none" } } },
        },
      });

WHY:  overrides belong in the theme's component slot, versioned and
      centralized - not scattered as global CSS force-wins.
```

Pattern D: sx for one-off layout, never for system changes.

```tsx
BAD:  <Card sx={{ background: "linear-gradient(...)", boxShadow: 24 }}>

GOOD: <Card sx={{ mt: 2, alignSelf: "start" }}>
      // spacing/position in sx; system look in the theme

WHY:  sx is an escape hatch for one-off layout; visual system
      decisions go through the theme so every surface inherits.
```

Pattern E: migrate on the documented path.

```text
BAD:  upgrading majors by feel; runtime breaks appear per-screen.

GOOD: read the version's upgrade guide (v5->v6->v7 paths are
      documented in the repo), run codemods where offered,
      verify per migration notes.

WHY:  the README's migration guides are the contract for upgrades;
      skipping them converts a release into an archaeology dig.
```

### 4.4 Laws and principles it embodies

- **A design language is a dependency.** Material UI's premise is that adopting a coherent design language (Material Design) is cheaper than inventing one per project. Collestro's anti-default instinct must be weighed against this: the "default look" risk is real, but so is the cohesion benefit. The Collestro answer is to adopt the substrate and re-theme it into the subject world through the theme layer, not to fight components per-screen.

- **Tokens through theming.** The theme object is the token contract: palette, shape, typography, and component slots. This is the same two-tier idea the skill sources encode (primitives and semantics), realized in library form.

- **States are inherited, not improvised.** A decade of state handling ships with the components; a design task that hand-rolls hover/focus/disabled on top of them is paying twice and getting less.

- **Upgrades are documented walks.** Migration guides per major version make evolution part of the contract. Collestro's "smallest sufficient change" rule pairs well: upgrade deliberately, with the guide open.

- **Community routing discipline.** Questions and bugs are separated by policy. Knowledge-base hygiene (where does a report go) is part of the engineering standard, not overhead.

### 4.5 How to apply it in a Collestro design task

1. If the project already uses MUI, do not fight it: re-theme toward the subject world through `createTheme` (palette, typography, shape, component styleOverrides) and treat per-instance overrides as review findings.

2. Map Collestro tokens into the theme layer at the start of the task: color roles (primary, secondary, error, and custom), typography scale, radius, and elevation; then verify components pick them up without local patches.

3. Use MUI X deliberately for complex data surfaces (grids and the advanced suite) when the task demands them, keeping the theming consistent across both packages.

4. For forms, use the library's field components with their built-in error/helper-text states, then apply the design skill's content rules (error text under the field, no hype words) on top.

5. When to reach for MUI: enterprise-flavored admin and dashboard work where Material's density and states fit; projects needing deep battle-tested behavior and TypeScript contracts; teams that benefit from a documented migration path across years.

6. When NOT to reach for it: marketing pages that must escape the Material look (re-theming to a fully distinct identity is possible but heavier than starting from unstyled primitives); tiny static sites where the dependency weight is not earned; projects where bundle size discipline rules out a full component system.

7. When the Material look is acceptable but the identity must differ: invest in the theme (palette, typography, radius, component slots) before touching call sites, and verify the result still passes the design skill's anti-default review - a re-themed MUI must not read as default Material.

### 4.6 Verification and common mistakes

- Verify the theme carries the brand: palette roles, typography, radius, and component overrides exist in code as a theme, and call sites reference semantic roles rather than hex values.

- Verify state coverage on the diff: hover, focus-visible, disabled, error, and loading states render correctly in both light and dark themes (or in the project's single theme if dark mode is out of scope).

- Verify overrides live in the theme's component slots; global CSS with `!important` targeting library classes is a finding.

- Verify RTL and localization survive: if the app supports locales, run the diff's screens in an RTL locale before declaring done.

- Common mistake: mixing theming systems (theme + emotion props + global CSS) until the source of truth is unclear. Pick the theme as the single system and route everything else through documented slots.

- Common mistake: upgrading majors without the guide, then patching symptoms per screen. The migration guide is the fix; per-screen patches are the debt.

- Common mistake: using `sx` for system-level look changes, which forks the design at the call site and defeats the theme.

- Common mistake: assuming Material states cover accessibility without verification; still run focus-visible and contrast checks on the re-themed result.

## 5. Chakra UI

### 5.1 What it is (repo-derived facts only)

- The repository `chakra-ui/chakra-ui` opens with "Build Accessible React Apps with Speed" and describes Chakra UI as "a component system for building products with speed. Accessible React components for building high-quality web apps and design systems. Works with Next.js RSC."

- Installation is two packages: `@chakra-ui/react` plus its peer dependency `@emotion/react`, with install commands documented for yarn, npm, pnpm, and Bun.

- Documentation is versioned by major: latest at chakra-ui.com, with separate sites preserved for v2, v1, and v0 - the project keeps its history reachable.

- The README highlights an MCP server integration (an installable `@chakra-ui/react-mcp` command surfaced as a one-click Cursor MCP install), signaling that agent-facing integration is a supported surface of the project.

- Community support is structured through Open Collective (organizations and individuals), and the README preserves testimonials from known React community figures about the API's composability and the completeness of accessibility on the components reviewed.

- Awards and mentions are recorded (Technology Radar "Solution Worth Pursuing" for 2020-2021; an Open Source Award in 2020); these are the project's own citations.

- License: MIT (badge in the README).

### 5.2 What it enforces (conventions, rules, guidelines, accessibility commitments)

- The headline commitment is in the title itself: accessibility as a speed feature. The README's positioning argues that accessible components and fast product building are the same activity, not a trade-off.

- The component-system framing ("component system", not "component library") signals a styling and composition model that goes beyond a fixed look: the system provides parts that are styled and combined per project.

- Peer-dependency minimalism: one runtime peer (`@emotion/react`) keeps the styling contract explicit rather than hidden inside the package.

- Version honesty: by hosting four documentation sites (v0 through latest), the project treats old versions as supported context rather than broken links - the same instinct as MUI's migration guides, executed as separate sites.

- Next.js RSC compatibility is stated as a first-class property, committing the library to the server-component era of React.

- Agent integration via MCP: the README ships an MCP server, which formalizes how coding agents query the library instead of guessing its API from training data.

- Focus styling and subtle animation: the README's own testimonial selection emphasizes "consistent use of focus styling and the subtle animation" - the project treats consistent focus treatment as an identity-level feature.

### 5.3 Patterns worth copying

Pattern A: style props for one-off values, system for the rest.

```tsx
BAD:  <Box className="p-3 rounded shadow" bg="#EDF2F7">

GOOD: <Box p={4} borderRadius="md" bg="gray.50">

WHY:  style props keep values in the system's scale (tokens),
      producing consistent spacing and colors without CSS files.
```

Pattern B: composition of small parts over mega-components.

```tsx
BAD:  <SuperCard title subtitle footer actions theme variant padded />

GOOD: <Card.Root>
        <Card.Header /> <Card.Body /> <Card.Footer />
      </Card.Root>

WHY:  part-based composition lets any state or layout be assembled
      without growing a prop for every case.
```

Pattern C: disclosure state via a hook, not via DOM.

```tsx
BAD:  const [open, setOpen] = useState(false)
      // + manual onEscKeyDown, focus return, aria-expanded wiring

GOOD: const { open, onOpen, onClose } = useDisclosure()
      <Drawer open={open} onOpenChange={...}>

WHY:  the hook carries the state contract; the component carries
      the behavior - neither is improvised at the call site.
```

Pattern D: keep the docs-version honest.

```text
BAD:  a v2 codebase copy-pasted from the v3 docs site; APIs half-wrong.

GOOD: confirm the major in package.json, read the matching docs
      version (the project hosts v0/v1/v2/latest), then write code.

WHY:  four live doc sites exist because majors differ; version
      mismatches are the most common Chakra integration bug.
```

Pattern E: accessibility as composition, verified not assumed.

```tsx
BAD:  <div onClick={toggle} className="switch">   // a hand-made switch

GOOD: <Switch checked={on} onCheckedChange={setOn} />

WHY:  the library's promise covers the components it ships; any
      hand-rolled control exits the promise and must re-earn it.
```

### 5.4 Laws and principles it embodies

- **Accessibility is a speed feature.** The framing matters: it removes the excuse that accessible components cost velocity. Collestro should reuse this framing when pushing back on "no time for a11y".

- **Systems over patches.** Style props route every value through scales; a raw hex in a style prop is the same violation as a raw hex in Tailwind classes - a token-law finding.

- **Part composition.** Small composable parts (root, header, body, footer) replace prop sprawl; this matches the composition law from shadcn/ui and Radix and should be a shared Collestro expectation across libraries.

- **Versioned honesty.** Four doc sites and explicit peer dependencies make the contract inspectable. Collestro task sheets should record the major version in use as part of the plan.

- **Agent-first integration.** Shipping an MCP server treats agents as real consumers; Collestro's tooling should prefer libraries that expose their API mechanically, because agents that guess APIs invent bugs.

### 5.5 How to apply it in a Collestro design task

1. Detect the major version first (v3's API differs materially from v2's) and note it on the task sheet; read the matching documentation site before writing components.

2. Use style props with scale values for layout and one-off styling; push repeated visual decisions into the theme/recipe layer so call sites stay clean.

3. Prefer the composable part-based components for new surfaces; when working in a v2 codebase, follow its component APIs exactly and record any v3-isms as migration notes.

4. Keep disclosure and overlay state in the provided hooks; do not hand-wire escape handling or focus return that the components own.

5. Map Collestro tokens into the system's scales at setup: color roles, spacing steps, radius, shadows - then verify call sites only use scale names.

6. When to reach for Chakra: product UIs where speed and consistent states matter; teams that like style-prop ergonomics; projects already on React with Emotion acceptable.

7. When NOT to reach for it: strict Tailwind-only projects (two styling systems in one codebase is a finding, not a convenience); server-first codebases unless the RSC compatibility of the installed major is confirmed; pixel-perfect recreations of a bespoke design language that a component system would fight.

### 5.6 Verification and common mistakes

- Verify version alignment: installed major, docs version read, and code APIs all match; mismatch produces silent runtime errors or missed props.

- Verify tokens: no raw hex or off-scale pixel values in style props; colors resolve to roles, spacing to steps.

- Verify focus treatment: the library's focus rings are consistent across the diff's components; a component with suppressed focus styling is a finding.

- Verify composition: part-based components assembled per structure; no mega-props or DOM surgery to force layouts.

- Common mistake: assuming accessibility transfers to hand-rolled controls. The promise covers shipped components; anything custom re-earns it with role, name, and keyboard checks.

- Common mistake: mixing Tailwind utility classes with style props on the same components, creating two spacing systems that disagree.

- Common mistake: upgrading majors by swapping the package without walking the version docs; the multi-site versioning exists to make the walk explicit.

- Common mistake: ignoring the peer dependency (`@emotion/react`) in setup, then debugging missing styles at runtime.

## 6. Headless UI

### 6.1 What it is (repo-derived facts only)

- The repository `tailwindlabs/headlessui` describes itself as "A set of completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS."

- Documentation lives at headlessui.com; latest versions install via `@headlessui/react@latest` and `@headlessui/vue@latest`.

- An "insiders" distribution channel is documented: `@insiders` tracks the latest commit on the main branch, and the README warns explicitly that "The insiders build doesn't follow semver and therefore doesn't guarantee that the APIs will be the same once they are released."

- The README documents three packages: `@headlessui/react`, `@headlessui/vue`, and `@headlessui/tailwindcss` (a companion package for Tailwind integration), each with version and download badges.

- The fetched tarball (581 KB, 645 entries) confirms a two-framework monorepo: `packages/@headlessui-react` and `packages/@headlessui-vue` with their own README and CHANGELOG files, plus the tailwindcss companion package - the same component set is implemented and versioned per framework.

- Community support routes to GitHub Discussions; contributing requires reading the contributing docs before opening a pull request.

### 6.2 What it enforces (conventions, rules, guidelines, accessibility commitments)

- "Completely unstyled, fully accessible" is the two-sided contract: no visual system is imposed, and accessibility is not optional. The library occupies the same contract space as Radix primitives, with Tailwind as its styling soulmate.

- Cross-framework parity: the React and Vue packages are separate implementations of the same component concepts, so an accessible pattern learned in one is meant to transfer to the other.

- Semver honesty: stable channels follow semver; the insiders channel is explicitly exempt. The README makes the risk of living on insiders a stated fact rather than a surprise.

- The Tailwind companion package exists to smooth the styling integration, acknowledging that "integrates beautifully with Tailwind CSS" is a design goal with tooling behind it.

- The component set (known from the library's documented surface) covers the interactive core of product UIs: menus, listboxes, comboboxes, dialogs, popovers, disclosures, switches, radio groups, transitions - each an accessibility-sensitive widget.

- Contributing discipline: read the docs first; the repo treats contribution procedure as part of the contract.

### 6.3 Patterns worth copying

Pattern A: the `as` prop keeps semantics flexible.

```tsx
BAD:  <Menu.Button className="link-style">       // a link look forced
         // onto a button; or a button forced onto a nav item

GOOD: <Menu.Button as="a" href="/settings">      // renders an <a>,
          // keeps menu behavior and ARIA wiring

WHY:  the element name is a prop; the visual and semantic layers
      stop fighting each other.
```

Pattern B: state attributes drive styling.

```tsx
BAD:  <button className={open ? "menu-open" : ""}>

GOOD: <Menu.Items
        className="data-[closed]:opacity-0 data-[open]:opacity-100">

WHY:  the component exposes open/closed/disabled/active states as
      data attributes; styling reads state instead of duplicating it.
```

Pattern C: transition as a composed part.

```tsx
BAD:  CSS keyframes triggered by class toggles, fighting unmounts

GOOD: <Transition show={open} enter="transition duration-150 ease-out"
        enterFrom="opacity-0 scale-95" enterTo="opacity-100 scale-100"
        leave="transition duration-100 ease-in"
        leaveFrom="opacity-100" leaveTo="opacity-0 scale-95">

WHY:  enter and exit are declared alongside the state that owns
      them; unmount timing is handled so exits complete.
```

Pattern D: same concept, other framework, same contract.

```vue
BAD:  Vue port with hand-rolled focus handling "because the React
      one is over there"

GOOD: use @headlessui/vue's <MenuButton>, <MenuItems> - the parity
      is the point of the monorepo

WHY:  accessibility patterns must not fork per framework; the
      packages exist to keep them aligned.
```

Pattern E: stable channel in production.

```text
BAD:  production app on @insiders "for the latest fixes"

GOOD: production on @latest; insiders only in a branch verifying
      an unreleased fix

WHY:  the README's semver warning is a contract: insiders can and
      will change APIs without notice.
```

### 6.4 Laws and principles it embodies

- **Unstyled means the design owns the look.** Like Radix, Headless UI refuses to impose a visual system; Collestro's tokens and styling layers fill the gap, and the design skill's anti-default review has full jurisdiction over the result.

- **Accessibility is not a variant.** "Fully accessible" is unconditional; there is no light-accessibility mode. Collestro's a11y gates start from this baseline and verify the styling has not broken it.

- **Semantics as props.** The `as` prop (and its Vue equivalents) encodes a law: visual styling and HTML semantics are independent decisions that must not be coupled by the component.

- **State as attributes.** Exposing open/closed/active/disabled as data attributes makes styling reactive to true state - the same states law Collestro applies, at the library boundary.

- **Framework parity.** React and Vue implementations of the same concepts treat accessibility patterns as portable knowledge, which is how a design organization should treat them.

### 6.5 How to apply it in a Collestro design task

1. For Tailwind projects needing interactive widgets without a visual system, use the matching package (`@headlessui/react` or `@headlessui/vue`) and style through Tailwind utilities keyed to the exposed state attributes.

2. Wire transitions through the provided transition component; declare enter and leave explicitly and keep durations in the project's motion tokens (150ms-class feedback, per the skill sources).

3. Keep semantics intentional: choose the `as` element per context (link inside nav, button inside a form) instead of restyling one element to impersonate another.

4. Verify keyboard and focus behavior per widget after styling; the library handles behavior, but styling regressions can still hide focus indicators or break contrast.

5. When to reach for Headless UI: Tailwind-first projects wanting accessible widgets without adopting a design language; Vue or React codebases needing the same pattern in both; teams that want a small, focused widget set rather than a full system.

6. When NOT to reach for it: projects already standardized on another primitives layer (mixing two primitives libraries is a consistency finding); needs outside the widget set (advanced grids, virtualized lists) where other tools specialize; non-Tailwind styling systems, where the companion package's value is lost.

7. Treat the insiders channel as a lab tool: verify an unreleased fix on a branch, pin production to stable, and record the decision on the task sheet.

### 6.6 Verification and common mistakes

- Verify keyboard behavior per widget: menu arrows and typeahead, listbox selection, dialog focus trap and return, combobox filtering and selection - after styling, not just before.

- Verify state attributes: styling keys off data-open/data-closed/data-active; no duplicated open state in local component code.

- Verify focus visibility survived Tailwind styling: rings and outlines present on all interactive states; `outline-none` without a replacement is a finding.

- Verify transitions complete on close (no cut-off exits) and respect reduced-motion preferences when the project defines them.

- Common mistake: forcing semantics through styling (a styled div acting as a button) instead of the `as` prop; screen readers inherit the lie.

- Common mistake: duplicating component state in call-site code for styling purposes; read the attributes instead.

- Common mistake: leaving production on insiders despite the semver warning, then diagnosing an API change as a bug.

- Common mistake: mixing Headless UI and another primitives library in one project; overlapping widgets with different behavior contracts confuse both reviewers and users.

## 7. Ant Design

### 7.1 What it is (repo-derived facts only)

- The repository `ant-design/ant-design` opens with one thesis line: "An enterprise-class UI design language and React UI library." The fetch came from the `master` branch (`main` returned 404 at fetch time), and the README pairs the thesis with a sponsor table and a badge wall.

- The stated feature list: enterprise-class UI designed for web applications; "A set of high-quality React components out of the box"; "Written in TypeScript with predictable static types"; a "Whole package of design resources and development tools"; "Internationalization support for dozens of languages"; and "Powerful theme customization based on CSS-in-JS".

- Environment support is stated as modern browsers (the badge table shows Edge, Firefox, Chrome, Safari, and Electron, each at "last 2 versions"), Server-side Rendering, and Electron.

- Installation is a single package: `npm install antd` (or the yarn, pnpm, and bun equivalents), with a usage example that imports `Button` and `DatePicker` directly from `antd` - one entry point, no per-component packages.

- Beyond the feature list, the README's substance is largely a link index: home page, Components Overview, Changelog, FAQ, the Customize Theme docs, and an Online Playground "for bug reports" - a repro-before-reporting contract stated as a link.

- The ecosystem is part of the pitch. The links section enumerates sibling surfaces: Ant Design X, Ant Design Pro, Pro Components, Ant Design Mobile, Ant Design Mini, Ant Design Charts, Ant Design Web3, Landing Pages, Ant Motion, and Scaffold Market, plus `rc-components`, the underlying React component base.

- Development is documented as workflow: an opensumi.run online dev environment, or a local clone with `npm install` and `npm start` visiting port 8001; the docs are built with dumi (badge credit).

- Contribution is documented with the same discipline: a Contribution Guide, a "Pull Request Principle" wiki page plus a Pull Request Template for collaborators, issue funding via Issuehunt, and sponsors and backers via Open Collective.

- The README is maintained in two languages (English alongside a linked README-zh_CN.md), and a wiki page on the versioning and release process is linked next to the changelog - release process is documented, not tribal.

### 7.2 What it enforces (conventions, rules, guidelines, accessibility commitments)

- The central contract is the pairing in the thesis line: a design language and a component library shipped together. Adopting antd means adopting enterprise-class defaults for web applications - density, form-and-table structures, feedback idioms - not assembling a look from unstyled parts.

- TypeScript with predictable static types is a stated feature: the props contract is meant to be discoverable from the types without leaving the editor.

- Internationalization is a stated, first-class feature ("dozens of languages"), which implies provider-scoped locale configuration rather than per-string edits at call sites.

- Theme customization through CSS-in-JS is the stated styling path, and the README links the Customize Theme docs directly: tokens flow through theme configuration, not through ad-hoc CSS.

- The environment support matrix (modern browsers, SSR, Electron) is a stated compatibility commitment, with "last 2 versions" as the support bar it prints.

- Process enforcement is unusually explicit for a README: repro via the Online Playground before filing, PRs via a stated principle and template, a maintained changelog. The workflow is part of the contract.

- The "Whole package of design resources and development tools" claim implies the language ships assets and tooling alongside the components - design side and code side are one deliverable, so a Collestro task in an antd codebase should look for the design-side artifacts (tokens, resources) before inventing replacements.

- Honesty note: the fetched README states no accessibility commitment. Nothing in it claims accessible components. For a Collestro task, antd's accessibility must therefore be verified per component and per re-theme, never assumed from the library's maturity. The subsections below treat accessibility as standard-practice verification, not as a repo claim.

- The family structure (Pro, Mobile, Mini, Charts, Web3) enforces a design-language span: the language is intended to cover admin scaffolds, mobile surfaces, mini-programs, and data-heavy views coherently, which makes "one visual system across surfaces" a realistic goal in an antd codebase.

### 7.3 Patterns worth copying

Pattern A: brand through theme tokens, not per-instance styles.

```tsx
BAD:  <Button style={{ background: "#1677ff", borderRadius: 4 }}>
        Save
      </Button>

GOOD: <ConfigProvider
        theme={{ token: { colorPrimary: brand.blue, borderRadius: 4 } }}>
        <Button type="primary">Save</Button>
      </ConfigProvider>

WHY:  CSS-in-JS theming is the stated customization path; a per-instance
      style forks the design language at the call site and spreads by
      copy-paste into every screen after it.
```

Pattern B: preset props before custom classes.

```tsx
BAD:  <Button className="btn-danger-outline btn-ghost">Delete</Button>

GOOD: <Button danger ghost>Delete</Button>

WHY:  variant presets (type, danger, ghost, shape, size) already encode
      the language's looks; hand-built class names re-implement them
      badly and break on upgrades.
```

Pattern C: forms own validation state.

```tsx
BAD:  const [emailError, setEmailError] = useState(false)
      <Input className={emailError ? "input-error" : ""} />

GOOD: <Form onFinish={submit}>
        <Form.Item name="email" rules={[{ required: true, type: "email" }]}>
          <Input />
        </Form.Item>
      </Form>

WHY:  the form system carries validation, error display, and layout
      wiring; hand-wired error state duplicates it and drifts from the
      language's error presentation.
```

Pattern D: feedback through the language's primitives.

```tsx
BAD:  a hand-made toast: fixed-position div, setTimeout to clear,
      z-index guessed

GOOD: message.success("Saved")
      // or notification / Modal.confirm for heavier flows

WHY:  the feedback components exist with consistent placement, queueing,
      and dismissal; bespoke toasts break the interaction grammar the
      rest of the app speaks.
```

Pattern E: layout primitives instead of margin hacks.

```tsx
BAD:  <Button style={{ marginRight: 8 }}>Cancel</Button>
      <Button type="primary">Save</Button>

GOOD: <Space>
        <Button>Cancel</Button>
        <Button type="primary">Save</Button>
      </Space>

WHY:  Space, Row, Col, and Flex encode the language's spacing rhythm;
      inline margins fight it and reflow badly.
```

Pattern F: locale as configuration, not string swaps.

```tsx
BAD:  hard-coded English strings deep inside each component

GOOD: <ConfigProvider locale={zhCN}>
        <DatePicker placeholder="select date" />
      </ConfigProvider>

WHY:  "dozens of languages" is delivered through provider-scoped
      locales; per-call-site string edits cannot honor that feature.
```

Pattern G: empty, loading, and terminal states are shipped surfaces.

```tsx
BAD:  <div className="no-data">Nothing here yet</div>

GOOD: <Empty description="No projects yet" />
      // <Skeleton /> while loading; <Result status="404" /> for
      // terminal states

WHY:  the language ships dedicated surfaces for empty, loading, and
      error states; bespoke one-offs fragment the system's voice.
```

### 7.4 Laws and principles it embodies

- **A design language is the product.** antd sells the language first and the components as its implementation. For Collestro this sharpens the anti-default question: if you adopt antd, the review target is whether the re-themed result still reads as generic enterprise UI, and the fix lives in the theme layer, not in per-screen patches.

- **Enterprise defaults are a feature, not a rut.** Density, table-first layouts, and form-heavy screens are pre-designed. A design task inside that world moves faster by accepting the defaults and spending effort on the theme and the few bespoke surfaces.

- **Tokens through CSS-in-JS theming.** The theme configuration is the token contract; the same two-tier idea the skill sources encode (primitives and semantics) reappears here as design tokens and component tokens.

- **One language across surfaces.** The family links promise coherence across product types; Collestro should treat "which sibling covers this surface" as a routing question before inventing anything new.

- **Process as contract.** Repro-before-report, PR principle, changelog discipline: the project's engineering standard is partly workflow, and Collestro's own task hygiene (evidence, recorded decisions) should mirror it.

- **Silence is a finding.** The README's silence on accessibility is information. Maturity is not an a11y guarantee; the verification budget must be allocated accordingly.

- **Weight is part of the bargain.** A complete language ships as one dependency with opinions on every surface. Adopt it where the density of forms and tables earns the weight, and accept that the theme is the single legitimate door for look changes.

### 7.5 How to apply it in a Collestro design task

1. Detect the stack first: confirm `antd` in package.json and identify the major (v5's CSS-in-JS token theming differs materially from v4's Less-variable approach - standard practice, verify in code before styling).

2. Route the brand through ConfigProvider theme tokens (design and component tokens) at the app root before touching call sites; treat per-instance `style` props for system look as review findings.

3. Prefer preset props (`type`, `danger`, `ghost`, `shape`, `size`) over custom class names; if a needed variant is missing, extend the theme or wrap the component in the project's own layer, never restyle it ad hoc at call sites.

4. Build forms through the Form system (rules, Form.Item) and keep the design skill's content rules on top: error text under the field, no hype words.

5. Use the feedback primitives (message, notification, Modal.confirm) for status and confirmation flows; do not introduce a parallel toast system.

6. Budget explicit accessibility verification: keyboard passes on pickers, selects, and modals; focus-visible styling on re-themed components; contrast on the re-themed palette. The README's silence makes this non-optional.

7. Use the family deliberately: Pro Components for heavy admin scaffolds, Charts for data views, Mobile for the small surface - each on the same theme, so the language stays one language.

8. When to reach for antd: enterprise admin and dashboard work with dense forms and tables; products that benefit from a complete design language out of the box; multi-surface products that can lean on the family (Pro Components, Charts, Mobile).

9. When NOT to reach for it: marketing pages that must escape the enterprise look; Tailwind-first codebases (two styling systems is a finding, not a convenience); small surfaces where the dependency weight is not earned; tasks whose a11y budget cannot absorb per-component verification.

### 7.6 Verification and common mistakes

- Verify the theme carries the brand: design and component tokens live in a ConfigProvider at the root, and the diff's call sites reference presets and tokens rather than raw hex values.

- Verify the theming path matches the major: v5-style token configuration in a v5 codebase, v4-style Less variables in a v4 codebase; mixing idioms produces half-applied themes.

- Verify accessibility by hand on the diff: focus-visible rings present after re-theming, keyboard operation on DatePicker, Select, and Modal, contrast checked against the re-themed palette. The README states no commitment, so this pass is mandatory.

- Verify locale behavior: provider locale set, the diff's strings render in the configured locale, no hard-coded strings introduced.

- Verify feedback flows use the language's primitives; a parallel toast or confirm system is a finding.

- Verify the family shares the theme: sibling packages (Pro Components, Charts) sit under the same ConfigProvider; a sibling rendering un-themed is a split system.

- Common mistake: fighting the styling with global CSS overrides against antd class names instead of theme tokens; the overrides break silently on upgrades.

- Common mistake: mixing major-version idioms (v4 Less-variable customization inside v5, or the reverse) after copy-pasting from mixed-age examples.

- Common mistake: hand-rolling toasts, confirm dialogs, or error states the language already provides, re-opening solved problems and splitting the interaction grammar.

- Common mistake: treating enterprise polish as an accessibility guarantee; the fetched README states none, and only the verification pass proves anything.

- Common mistake: importing the whole library for a handful of components instead of the documented per-component imports; the dependency weight is earned by usage, and the bundle is a review surface.

## 8. Fluent UI

### 8.1 What it is (repo-derived facts only)

- The repository `microsoft/fluentui` is titled "Fluent UI Web" and states: "Fluent UI web represents a collection of utilities, React components, and Web Components for building web applications." The fetch came from the `master` branch (`main` returned 404 at fetch time), plus the v9 package README that the root README points to.

- The headline note: "Fluent UI React is shipping its v9 final stable release", with a wiki page for the release schedule.

- The repo is explicitly three projects in one, with a comparison table: React Components (v9), package `@fluentui/react-components`, "New, future-proof and forward looking", used by Microsoft 365; React (v8), package `@fluentui/react`, "Mature", used by Office; Web Components, package `@fluentui/web-components`, used by Edge. Each project has its own README, CHANGELOG, quick start, docs site, and issue label.

- Coexistence is stated as supported: "Combining Fluent UI React v9 components with Fluent UI React v8 or v0 components is possible and allows gradual migration to Fluent UI v9", with a migration overview (including a component mapping) linked. The README asks and answers: "Why are there two React versions? Fluent UI v8 is still widely used. We encourage you to migrate to Fluent UI v9."

- The v9 package README describes `@fluentui/react-components` as "Converged Fluent UI React components", a suite package that is "a result of a dedupe effort for `@fluentui/react` and `@fluentui/react-northstar`".

- The stated v9 usage: add the package, wrap the application in a `FluentProvider` with a theme "close to the root", and instantiate components inside the provider's subtree. The example imports `FluentProvider, teamsLightTheme, Button` and renders `<Button appearance="primary">`. Docs are hosted at react.fluentui.dev.

- Documentation is per line, as the table shows: react.fluentui.dev for v9, aka.ms/fluentui-react for v8, aka.ms/fluentui-web-components for Web Components, each with its own quick start - the version split extends to the docs themselves.

- History is documented rather than hidden: "The Office UI Fabric React project has evolved to Fluent UI" - the `office-ui-fabric-react` repo is now this repo, and the library formerly known by that name ships as `@fluentui/react`. Separately: "Fluent UI React Northstar has been superseded by Fluent UI React Components v9 and reached End Of Life in July 2025."

- The README's Fluent UI Insights series lists the decisions behind the system as topics: positioning, styling, Griffel, foundational APIs, theming, and "Accessible by default" (episode titles as printed in the table).

- Licensing is split explicitly: repo code is MIT, while "Usage of the fonts and icons referenced in Fluent UI React is subject to the terms of the assets license agreement." The project follows the Microsoft Open Source Code of Conduct.

### 8.2 What it enforces (conventions, rules, guidelines, accessibility commitments)

- One design language, many delivery surfaces: the same Fluent system ships as React v9, React v8, and Web Components, each versioned and changelogged independently. A design task inherits the language but must pick its surface deliberately.

- Provider-scoped theming is the stated styling contract: a `FluentProvider` with a theme object near the root; the README's example uses a named preset (`teamsLightTheme`), signaling that themes are first-class, nameable artifacts.

- Variants are props: the example's `appearance="primary"` shows the variant vocabulary living on the component, not in custom CSS.

- Styling is a documented design decision: the Insights series names Griffel as its styling topic, so the styling engine is part of the stated architecture, not an implementation detail to discover.

- Convergence discipline: v9 exists specifically as a dedupe of two earlier lines, and the superseded line (Northstar) is marked end-of-life with a date. The repo treats its own fragmentation as a defect to engineer away.

- Migration as a designed state: v8 and v9 combination is documented as possible and gradual migration is the stated intent, with a component-mapping doc. Moving between versions is a walk, not a rewrite.

- Accessibility is surfaced as a design topic ("Accessible by default" as an episode title), but the fetched README states no testable commitment in prose. Collestro should read it as a claimed default to verify per diff, not a guarantee.

- Asset licensing is a compliance contract: MIT code does not cover the fonts and icons; consumers must check the assets license agreement before shipping them.

### 8.3 Patterns worth copying

Pattern A: the provider is the token layer.

```tsx
BAD:  <Button style={{ background: "#5b5fc7" }}>Checkout</Button>

GOOD: <FluentProvider theme={brandTheme}>
        <Button appearance="primary">Checkout</Button>
      </FluentProvider>

WHY:  the stated usage puts the theme in the provider; components read
      tokens from context, so one theme object re-skins the whole tree.
```

Pattern B: appearance presets over re-styled parts.

```tsx
BAD:  <button className="fluent-btn fluent-btn-primary cta-override">

GOOD: <Button appearance="primary" size="large">Checkout</Button>

WHY:  appearance and size are the variant vocabulary; custom class
      stacks fork it and lose the system's state handling.
```

Pattern C: gradual migration as an explicit strategy.

```text
BAD:  a big-bang v8 -> v9 rewrite that blocks all shipping

GOOD: keep both versions running as the README describes, migrate
      screen by screen against the component-mapping doc, delete v8
      last

WHY:  the repo documents coexistence as the intended path; treating
      migration as a walk converts a release risk into a plan.
```

Pattern D: the same language beyond React.

```text
BAD:  hand-porting Fluent tokens into CSS variables for a non-React
      surface

GOOD: @fluentui/web-components - the design language as custom
      elements, themed at the provider/config level

WHY:  the repo ships Web Components precisely so the language does not
      fork per framework; a hand-ported token set drifts from it.
```

Pattern E: dead lines stay dead.

```text
BAD:  starting a new build on Northstar (v0) because its examples look
      nicer

GOOD: new work on v9 (`@fluentui/react-components`); when coming from
      v8, follow the component mapping

WHY:  the README states Northstar reached end of life in July 2025;
      adopting a dead line is deferred rewrite debt.
```

Pattern F: themes as named artifacts.

```tsx
BAD:  ad-hoc theme tweaks scattered across layout components

GOOD: const brandTheme = createDarkTheme(brandTokens)
      <FluentProvider theme={brandTheme}>

WHY:  the example imports a named theme (teamsLightTheme); themes as
      named artifacts can be reviewed, versioned, and swapped.
```

Pattern G: dark surfaces are a theme swap, not a restyle.

```tsx
BAD:  a dark look assembled from per-component className patches

GOOD: <FluentProvider theme={teamsDarkTheme}>
        <Button appearance="primary">Checkout</Button>
      </FluentProvider>

WHY:  the example imports a named theme (teamsLightTheme); the dark
      surface is another named theme, so nothing is restyled per
      component.
```

### 8.4 Laws and principles it embodies

- **A design language is bigger than its React package.** Fluent deliberately ships beyond React (Web Components), so Collestro should think of design tokens as portable artifacts that outlive any one framework binding.

- **Convergence is an engineering duty.** The v9 "dedupe effort" shows a system treating its own fragmentation as a defect. A component layer should consolidate instead of letting parallel implementations accumulate.

- **Coexistence over big bang.** Documented v8/v9 combination makes gradual migration the official posture - the same "smallest sufficient change" instinct the skill sources encode.

- **Tokens enter through one door.** Provider-scoped themes make the design's identity reviewable in one place; per-instance styling is a fork and a finding.

- **Claims of defaults are test obligations.** "Accessible by default" is a topic and a posture; until the diff's components pass focus, name, and contrast checks, it is an assumption, not a fact.

- **Licensing boundaries are part of the contract.** Code license and asset license are separated on purpose; a design task that ships Fluent fonts or icons without checking the assets agreement has a compliance bug.

### 8.5 How to apply it in a Collestro design task

1. Identify the surface first: which package the project imports (`@fluentui/react-components`, `@fluentui/react`, or `@fluentui/web-components`) - the three lines have different APIs, and mixed imports need a plan.

2. For v9 work, set up the FluentProvider with a brand theme near the root and map Collestro tokens into it before touching components; verify components pick the tokens up without inline values.

3. Prefer appearance and size presets; custom styling goes through the theme, and one-off layout tweaks stay one-off.

4. In mixed v8/v9 codebases, follow the component mapping when porting a screen, and record which screens still sit on v8 in the task sheet.

5. For non-React surfaces, use the Web Components line rather than hand-porting tokens; keep theme definitions shared across surfaces.

6. Track the per-package CHANGELOG for the line you are on (the README's table links one per project); release notes are part of the contract, and upgrade decisions should cite them.

7. Check the assets license before shipping Fluent fonts or icons with the design.

8. When to reach for Fluent UI: products in the Microsoft ecosystem (365/Teams/Office identity); token-driven React apps wanting a maintained enterprise system; mixed React and non-React estates needing one language.

9. When NOT to reach for it: marketing surfaces that must escape the Fluent look; Tailwind-first projects (two styling systems); tiny sites where a multi-package system is not earned; teams unwilling to track which major line they are on.

### 8.6 Verification and common mistakes

- Verify the package line: imports match the project's intended major (v8 and v9 APIs differ); a v9 pattern pasted into v8 code is a runtime bug, not a style nit.

- Verify provider presence: every themed subtree sits under a FluentProvider with an explicit theme; un-themed subtrees silently fall back and split the look.

- Verify the diff's states after re-theming: hover, focus-visible, disabled, and error in light and dark; "accessible by default" is a claim to re-verify per diff, not to skip.

- Verify asset licensing if Fluent fonts or icons ship with the design.

- Verify dark mode through theme swaps: a dark surface built from per-component patches instead of a named dark theme is a finding.

- Common mistake: mixing v8 and v9 components ad hoc without the migration mapping, producing two interaction grammars in one product.

- Common mistake: hand-restyling buttons and inputs instead of using appearance presets and theme tokens.

- Common mistake: copying Northstar-era examples into a v9 codebase; the line is end-of-life by the repo's own statement.

- Common mistake: treating the Web Components package and the React packages as interchangeable APIs; the shared language does not make the bindings identical.

- Common mistake: hard-coding colors at call sites instead of mapping brand tokens into a theme object; the provider never sees the brand, and the fork spreads.

## 9. nice-modal-react (eBay)

### 9.1 What it is (repo-derived facts only)

- The repository `eBay/nice-modal-react` opens with: "A small, zero-dependency utility for managing modals in React. It uses context to persist modal state globally so that you can easily show/hide modals either by the modal component or by id." License: MIT. The fetch came from the `main` branch.

- The boundary is stated in a NOTE: "`@ebay/nice-modal-react` is not a React modal component but should be used with other modal/dialog implementations by UI libraries like Material UI, Ant.Design, Bootstrap React, etc." It manages modal state; it is not a dialog.

- Key features, as the README lists them: zero dependencies and small ("~2kb after gzip" - the README's own figure); uncontrolled ("You can close the modal itself within the modal component"); decoupled ("You don't have to import a modal component to use it. Modals can be managed by id"); "Your modal component code is not executed when it's invisible"; "Doesn't break the transitions when showing/hiding a modal"; promise-based interaction; easy integration with any UI library.

- The motivation section names the failure mode it exists to fix: declaring modal JSX wherever used means maintaining modal state everywhere; declaring it in the root component is "unreasonable" once several modals need state and arguments, and showing or hiding from child components means passing setters down. Its conclusion: "the essential nature of a modal" has been misunderstood.

- The design thesis, quoted: from the dictionary definition of a modal, "a modal is a global view that's not necessarily related to a specific context", similar to a page in a single-page application; a URL is a global id for a page, so "what if you assign a unique id to a modal and then show/hide it by the id? This is exactly how we designed NiceModal."

- The API surface the README documents: the `NiceModal.create` higher-order component; the `useModal` hook (usable inside the modal or anywhere, by id or by component); `NiceModal.Provider` backed by React context; `NiceModal.show`, `hide`, and `register`; the promise API (`modal.resolve` / `modal.reject` settling the promise returned by `show`); the lifecycle (`modal.visible`, `modal.hide`, `modal.remove` after transitions, `modal.keepMounted`); a Redux integration (`NiceModal.reducer` plus state and dispatch passed to the provider, for Redux devtools tracking); and helper bindings (`muiDialog`, `muiDialogV5`, `antdModal`, `antdModalV5`, `antdDrawer`, `antdDrawerV5`, `bootstrapDialog`).

- A declarative escape hatch is documented: a created modal can also be rendered as JSX with an `id` prop, which inherits React context "from a parent component node" and allows arguments via props. A NOTE states the honest failure mode: if a modal is shown by id without being declared or registered, "nothing will happen except for a warning message in the dev console."

- Testing is documented with an example: render `NiceModal.Provider`, call `NiceModal.show` inside `act`, then `expect(screen.getByRole('dialog')).toBeVisible()` - the accessible role is the test anchor. An API reference lives at ebay.github.io/nice-modal-react/api/ with examples at ebay.github.io/nice-modal-react; the introduction links an eBay tech blog post and a companion utility, `nice-form-react`.

### 9.2 What it enforces (conventions, rules, guidelines, accessibility commitments)

- Modals are global, id-addressable state. The core enforcement is architectural: modal visibility and arguments live in one provider-scoped store (React context by default, optionally Redux), not in whatever component happens to render the trigger.

- Uncontrolled inside, promise outside. The modal component closes itself through `useModal`; callers get results through the promise returned by `show`. The contract splits cleanly: orchestration on one side, rendering on the other.

- Mount discipline. Invisible modals do not execute their code; `modal.remove` unmounts after the close transition; `modal.keepMounted` opts out when state must survive hiding. The show/hide/remove distinction is the library's answer to the transition-cutting unmount problem.

- One binding layer for any UI library. The lifecycle (visible/hide/remove) is designed to map onto any modal implementation, with prebuilt helpers for three libraries and props-after-spread overriding documented as the extension path.

- Declarative rendering remains available where context inheritance or prop-driven arguments matter, keeping the pattern compatible with ordinary React composition rather than replacing it.

- Observability is opt-in: the Redux integration exists so modal state changes can be tracked in devtools, but the default path stays context-only - instrumentation is a choice, not a requirement.

- Accessibility is deliberately out of scope: the README states the library is not a modal component and ships no focus trap, ARIA, or title machinery. Those duties stay with the underlying dialog library - and with the Collestro verification pass.

- Failure is warning-level, not silent corruption: showing an unregistered id logs a dev-console warning and does nothing else. Predictable, diagnosable, non-destructive.

### 9.3 Patterns worth copying

Pattern A: dialogs as promises.

```tsx
BAD:  const [open, setOpen] = useState(false)
      const [confirmed, setConfirmed] = useState(false)
      // child calls onDone, parent flips both states, the list
      // refresh is threaded through callbacks

GOOD: const ok = await NiceModal.show(ConfirmDialog, { item: item })
      if (ok) removeItem(item)   // resolves via modal.resolve(true)

WHY:  the promise API turns dialog interaction into ordinary control
      flow; the state plumbing for "what happened in the dialog" is
      gone entirely.
```

Pattern B: the id is the global handle.

```tsx
BAD:  lifting setVisible to the root and prop-drilling it down so a
      context-menu item can open the modal

GOOD: NiceModal.register('new-ticket', NewTicketModal)
      NiceModal.show('new-ticket', { project })   // from anywhere

WHY:  the README's motivation: maintaining modal state at every call
      site does not scale; the id decouples trigger from component.
```

Pattern C: hide is not remove.

```tsx
BAD:  onOk={() => modal.remove()}   // unmounts during the close
                                    // transition: exit animation cut

GOOD: onOk={() => modal.hide()}             // plays the transition
      afterClose={() => modal.remove()}     // then frees the tree

WHY:  hide changes visibility; remove unmounts after transitions.
      Conflating them is exactly the cut-off-exit bug the features
      list says the library prevents.
```

Pattern D: the modal owns its own close.

```tsx
BAD:  <Modal open={open} onClose={setOpen} />   // parent must hold
                                                // and pass the state

GOOD: const modal = useModal()
      <Modal visible={modal.visible} onCancel={() => modal.hide()}>

WHY:  uncontrolled by design: the component hides itself regardless of
      who showed it, so the same modal works from every trigger.
```

Pattern E: bind once, override deliberately.

```tsx
BAD:  re-wiring visible/onOk/onCancel/afterClose by hand in every
      antd modal

GOOD: <Modal {...antdModal(modal)} onOk={handleSubmit} />

WHY:  the helper maps the lifecycle onto the library's props, and
      props after the spread override it - extension without
      re-plumbing, as the README documents.
```

Pattern F: declare in the tree when context matters.

```tsx
BAD:  showing by id and then debugging why the modal cannot read the
      theme or router context above the provider root

GOOD: <MyAntdModal id="my-antd-modal" name="Nate" />
      // declared in the tree: inherits context from its parent

WHY:  the README documents the declarative form for exactly this case;
      provider-mounted modals get app context, not parent context.
```

### 9.4 Laws and principles it embodies

- **A modal is a route without a URL.** The README's own analogy: a global view, addressable by a global id, from anywhere. Dialogs should be application-level state with application-level names, not local JSX accidents.

- **Orchestration and presentation are different layers.** nice-modal owns orchestration (who can open what, with which arguments, and what came back); the UI library owns presentation. Neither bleeds into the other - the same behavior-versus-appearance split the primitives encode, applied to state.

- **Result-oriented interaction.** A dialog that asks something should resolve or reject, not just disappear. Collestro's interaction reviews can adopt this vocabulary: every blocking surface has a result contract.

- **Mount discipline is a performance and correctness law.** Invisible modals cost nothing; unmount happens after transitions; state persistence is an explicit choice (`keepMounted`), not an accident.

- **Composition neutrality.** A state utility that refuses to own pixels composes with any styling system - antd, MUI, Bootstrap, or headless dialogs. Cross-library stacks are legal when each layer's contract is respected.

- **Verify the layer boundary.** Because the library explicitly does not do accessibility, every dialog built on it must get its role, title, focus trap, and focus return from the underlying modal component - and must be verified there.

### 9.5 How to apply it in a Collestro design task

1. Use nice-modal as the orchestration layer on top of whatever modal component the project already renders; never as a replacement for a dialog implementation. The README states this boundary and so does this file.

2. Wrap the app in `NiceModal.Provider` once; keep registrations in one module (the README's suggested modals file) so the id namespace is auditable.

3. Prefer the promise API for confirm- and input-style flows: `show` returns a promise, success resolves with the payload, cancel and error reject. Handle both paths - unresolved promises leak.

4. Respect the lifecycle: bind `visible`, call `hide` to close, call `remove` in the after-close hook once the transition ends; use `keepMounted` only when modal state must survive hiding.

5. Keep the accessibility duties where they belong: accessible name and title, focus trap, focus return, and escape handling come from the underlying dialog library; verify them after wiring, since nice-modal adds none of them.

6. When context inheritance or prop-driven arguments matter, use the declarative JSX form with an `id` - the README documents it for exactly that case.

7. For dialogs whose state must survive hiding (multi-step forms, drafts), choose keepMounted deliberately and record it; for everything else, let remove() keep the tree clean.

8. When to reach for nice-modal-react: products where the same modal opens from many unrelated places; promise-style confirm flows; codebases drowning in lifted modal state and prop-drilled setters.

9. When NOT to reach for it: a single simple modal (provider machinery is not earned); server-component-first architectures where imperative show calls fit awkwardly; projects already standardized on one library's own managed-modal API (a second orchestration layer is a finding).

### 9.6 Verification and common mistakes

- Verify the accessibility boundary: every dialog in the diff has a role, accessible name, and title from the underlying library; focus is trapped and returned; nice-modal contributes none of this and must not be credited with it.

- Verify the lifecycle wiring: hide on the close actions, remove in the after-close hook, transitions complete before unmount; no cut-off exits.

- Verify promise hygiene: success paths resolve with a payload, cancel and error paths reject or resolve falsy deliberately, and callers handle both.

- Verify the test anchor the README itself uses: `getByRole('dialog')` is visible when shown and absent after remove; a modal that renders nothing under the provider fails here first.

- Verify the id namespace: shown ids are registered or declared; an unmatched id is a dev-console warning and a silent no-op on production paths.

- Common mistake: calling `remove()` immediately instead of `hide()`, cutting every exit animation in the app.

- Common mistake: showing by id without registering (or declaring) the modal, then debugging why nothing happens; the warning is the only signal.

- Common mistake: duplicating state - both provider-managed visibility and a local `open` boolean in the same component - until the two disagree.

- Common mistake: assuming nice-modal provides focus management, ARIA, or transitions of its own; it provides state only, and the verification pass must cover what it does not.

- Common mistake: invoking NiceModal.show or useModal without a Provider above the app; the provider is the state store, and without it nothing shows.

## 10. Cross-library comparison and selection guide

### 10.1 The contract map

Each library owns a different slice of a design task. Reading the eight together, the slices line up as layers:

| Library | Layer it owns | Styling ownership | Accessibility posture (as stated, or absent) |
|---|---|---|---|
| shadcn/ui | Owned source components over a primitives base | Consumer owns the source; semantic tokens enforced by rules | Inherited from the base (radix, base, aria); enforced by required structure |
| Radix UI Primitives | Behavior and structure only | Consumer owns all pixels | Accessibility is the stated product |
| Material UI | Full styled system (Material Design) | Library owns the look; theme is the token layer | Material states ship with components; verify per re-theme |
| Chakra UI | Styled component system with style props | Library owns defaults; scales carry the tokens | "Accessible" is the headline commitment |
| Headless UI | Behavior only, Tailwind-shaped | Consumer owns all pixels | "Completely unstyled, fully accessible" stated |
| Ant Design | Full design language and components | Library owns the look; CSS-in-JS theme config | Silent in the fetched README; verify per component |
| Fluent UI | Design language across React versions and Web Components | Library owns the look; FluentProvider themes | "Accessible by default" surfaced as a topic; verify per diff |
| nice-modal-react | Modal state orchestration | None - composes with any | Out of scope by stated design; stays with the dialog library |

Two readings of the table: the styled systems (MUI, Chakra, antd, Fluent v9) sell pre-paid states and cohesion; the behavior layers (Radix, Headless UI) and the source-ownership layer (shadcn/ui) sell jurisdiction over the final look. nice-modal-react is orthogonal to both - it composes with any of them.

The same map as owners: exactly one layer should own the DOM (the styled system or the design's own source), one owns focus and behavior (the primitives or the styled system's built-ins), one owns styling (the theme layer or the design's tokens), and one owns dialog state (nice-modal-react or the styled system's own modal API). A Collestro task sheet can literally fill in this four-slot owner list per project, and every later diff is checked against it.

### 10.2 When to pick which library in a Collestro task

1. React + Tailwind project, components wanted as owned, editable source: shadcn/ui. Its rules (semantic tokens, gap over space-y, composition over props sprawl) are the closest thing to Collestro's laws already encoded in a library.

2. Bespoke design language with accessibility-sensitive widgets (dialogs, menus, selects, popovers): Radix primitives or Headless UI. Behavior is inherited; the design owns every pixel; the anti-default review has full jurisdiction.

3. Tailwind-first, small focused widget set, or a Vue codebase needing the same patterns: Headless UI (React and Vue packages in one repo).

4. Enterprise admin and dashboard work with dense forms and tables: Ant Design or MUI. Both sell a complete language with pre-paid states; pick by ecosystem fit and the team's existing stack, then re-theme through tokens (ConfigProvider theme or createTheme).

5. Microsoft-ecosystem identity, or an estate mixing React and non-React surfaces: Fluent UI - one language delivered as v9, v8, and Web Components with documented coexistence.

6. Product UIs where speed and consistent accessible states matter and style props fit the team: Chakra UI.

7. Modal state sprawl - the same dialog opened from many unrelated places, promise-style confirm flows: nice-modal-react layered on top of whichever component library is already in use.

8. Data-grid-heavy advanced surfaces: MUI X (MUI's separate advanced suite) or the Pro Components family in the antd ecosystem, kept on the same theme as the base library.

9. When the consumer of the design is an agent as well as a team: favor libraries that expose their APIs mechanically - shadcn/ui's CLI commands and info output, Chakra's MCP server - because agents that guess APIs invent bugs.

10. Landing or marketing surfaces needing a bespoke identity with few interactive widgets: none of the styled systems by default; build with the project's tokens and reach for Radix or Headless UI only where behavior is accessibility-sensitive.

11. Never adopt two primitives layers or two styling systems in one project; overlapping widgets with different behavior contracts are a consistency finding in every case.

### 10.3 Accessibility commitment comparison

The eight repos make accessibility claims of very different strengths, and the difference should change where Collestro spends verification effort:

- Claimed as the product: Radix ("accessible design systems and web apps" in the first sentence) and Headless UI ("completely unstyled, fully accessible"). Chakra's headline ("Build Accessible React Apps with Speed") makes accessibility the speed argument. For these, behavior verification after styling is the remaining duty - the machinery exists.

- Claimed as a default or a posture: Fluent UI surfaces "Accessible by default" as a design topic (an episode title) without stating a testable guarantee in the fetched README. MUI's claim is implicit in its Material Design implementation and its decade-of-hardening framing. Treat both as defaults to re-verify per diff: focus-visible, names, contrast, keyboard.

- Silent on the fetched README: Ant Design. Its README states enterprise polish, TypeScript, i18n, and theming, and nothing about accessibility. Whatever the wider docs may say, this file's fetched evidence is silence, and silence means the per-component verification pass is mandatory, not optional.

- Out of scope by stated design: nice-modal-react is "not a React modal component"; all dialog accessibility duties stay with the underlying library. shadcn/ui distributes the commitment: the primitives base carries behavior, while its rules (DialogTitle mandatory, AvatarFallback mandatory, items inside groups) enforce accessible structure that fails visibly when skipped.

The verification add-ons, per library:

| Library | Claim strength (fetched README) | Collestro verifies per diff |
|---|---|---|
| shadcn/ui | Enforced by required structure over inherited behavior | Titles on overlays, fallbacks, items in groups; keyboard on the base |
| Radix UI Primitives | Stated as the product | Keyboard and focus after styling; names from structure |
| Material UI | Implicit (Material states; battle-tested framing) | Focus-visible and contrast on the re-theme; RTL and locale if used |
| Chakra UI | Stated headline | Consistent focus styling; hand-rolled controls re-earn a11y |
| Headless UI | Stated ("fully accessible") | Keyboard per widget; rings and contrast after Tailwind styling |
| Ant Design | Silent in the fetched README | Full pass: keyboard, names, contrast, per component |
| Fluent UI | Topic ("Accessible by default") | States after re-theme; names and contrast per diff |
| nice-modal-react | Out of scope by stated design | Role, name, title, and focus from the underlying dialog library |

The working rule: the strength of a library's accessibility claim determines what is inherited and what is verified, but nothing makes verification skippable. Every Collestro diff still gets the keyboard pass, the name pass, and the contrast pass.

### 10.4 Headless versus styled trade-offs

Headless (Radix, Headless UI, plus shadcn/ui's unstyled bases and nice-modal-react's orchestration-only stance):

- The design owns the whole visual layer: tokens, states, motion, and identity flow directly from Collestro's system, and the anti-default review has full authority over the result.

- Behavior - the expensive, bug-prone part of interactive widgets - is inherited: focus management, dismissal, roving focus, ARIA wiring.

- The cost is budget: every state must be designed and built (hover, focus-visible, disabled, error, loading), and styling regressions can silently break the inherited behavior, so keyboard and screen-reader passes run after every styling change.

- Best when identity must be distinctive (brand worlds, marketing-adjacent surfaces) or when the project already has a token system to express.

Styled (MUI, Chakra, antd, Fluent v9):

- States and cohesion are pre-paid: years of interaction edge cases ship inside the components, and the design task spends its effort on the theme layer and content.

- The cost is jurisdiction: the default look is strong, and escaping it requires disciplined re-theming through the library's token mechanism (createTheme, ConfigProvider theme, FluentProvider theme, style props and scales). Half-themed results read as the library default - exactly the anti-default failure.

- Upgrades and ecosystem affordances (families, advanced suites, locales) come with the package; the price is dependency weight and walking documented migration paths.

- Best when speed, density, and consistent states matter more than a bespoke identity, or when the product's world genuinely matches the language (enterprise tools for antd, MUI, and Fluent; product UIs for Chakra).

The trade-offs, side by side:

| Dimension | Headless | Styled |
|---|---|---|
| Time to first screen | Slower: the visual layer is built | Faster: defaults exist on arrival |
| Identity control | Full - every pixel is the design's | Through theme tokens; the default look resists |
| State coverage | Built per project (hover, focus, disabled, error, loading) | Pre-paid and battle-worn |
| Upgrade path | Deliberate diffs on owned source, or pinned primitives | Documented migrations per major |
| Verification load | Behavior inherited; styling verified each pass | States shipped; re-theme verified each pass |

The Collestro decision rule: start from the project's existing stack (never introduce a second system), then from the identity requirement (bespoke means headless or deeply re-themed; an acceptable default means styled), then from the a11y budget (claims are inherited; verification is always owed).

### 10.5 Stacking rules when libraries compose

- Legal stacks observed across this file: shadcn/ui over Radix (source ownership over behavior); nice-modal-react over antd, MUI, or Bootstrap dialogs (orchestration over presentation); Headless UI inside Tailwind projects; Fluent v9 beside v8 during a documented migration. Each works because exactly one layer owns each contract.

- Illegal stack one: two primitives layers (Radix and Headless UI in one project) - overlapping widgets with different dismissal and focus contracts.

- Illegal stack two: two styling systems (Tailwind utilities and a styled library restyled ad hoc against each other) - token law cannot have a single source of truth.

- Illegal stack three: a second modal orchestration layer next to nice-modal-react - two sources of truth for dialog state.

- When stacking is intentional, name the owner of each contract (DOM, focus, styling, state) in the task sheet; the review then checks each diff against the named owner.

### 10.6 Reading order by task type

The section is a router: match the task shape to the reading order, then carry the library-specific sections' N.5 and N.6 lists into the task sheet.

| Task shape | Read first | Then |
|---|---|---|
| New product build, identity matters | 10.4 (headless versus styled) | 3 (Radix) or 6 (Headless UI); 2 (shadcn/ui) if Tailwind |
| New product build, enterprise density | 10.2 items 4 and 5 | 7 (antd) or 4 (MUI), theme mapping first |
| Feature inside an existing styled stack | The library's N.5 and N.6 | 10.3 for the verification add-ons |
| Modal or dialog state refactor | 9 (nice-modal-react) | The underlying library's section for a11y duties |
| Accessibility audit of a diff | 10.3 (commitment comparison) | The library's N.6 verification list |
| Mixed React and non-React estate | 8 (Fluent UI) | 10.5 for the stacking rules |

## 11. Status table

All eight repositories assigned to this file were fetched and read. Fetch method: repository pages pulled from github.com, with the README files from raw.githubusercontent.com across candidate branches as the citable text (the GitHub REST API was not used, so no popularity metrics appear anywhere in this file). Where extra files were read for a repository, the notes column says so.

| # | Repository | URL | Status | Notes |
|---|---|---|---|---|
| 1 | shadcn/ui | https://github.com/shadcn-ui/ui | FETCHED | Short README (467 bytes) plus tarball files (SKILL.md, rules files, registry tree) |
| 2 | Radix UI Primitives | https://github.com/radix-ui/primitives | FETCHED | README plus tarball (per-package tree) |
| 3 | Material UI (MUI) | https://github.com/mui/material-ui | FETCHED | README from the master branch |
| 4 | Chakra UI | https://github.com/chakra-ui/chakra-ui | FETCHED | README |
| 5 | Headless UI | https://github.com/tailwindlabs/headlessui | FETCHED | README plus tarball (two-framework monorepo) |
| 6 | Ant Design | https://github.com/ant-design/ant-design | FETCHED | README from the master branch (`main` 404) |
| 7 | Fluent UI | https://github.com/microsoft/fluentui | FETCHED | Root README plus the v9 package README, both from the master branch (`main` 404) |
| 8 | nice-modal-react (eBay) | https://github.com/eBay/nice-modal-react | FETCHED | README from the `main` branch |

Eight fetched; zero unavailable. Sections 2 through 9 carry the content; this table carries the evidence status and nothing else.

## 12. What was not verified

- No repository tarballs were pulled for the three repositories added in sections 7 through 9; their subsections N.1 and N.2 rest on the fetched READMEs only (plus, for Fluent UI, the v9 package README that the root README points to). Package trees, source code, and per-package documentation were not inspected for them.

- The documentation sites were not fetched: ant.design, react.fluentui.dev and the Fluent UI Insights videos, the nice-modal-react API reference and examples site, and the eBay tech blog post. Claims that exist only there are not in this file.

- The GitHub REST API was not used; no stars, forks, contributor counts, or download figures appear beyond what the READMEs print themselves.

- Version-specific behavior was not verified against repository files: antd v5 CSS-in-JS token theming versus v4 Less variables, Fluent UI v8 versus v9 API differences, and shadcn/ui base selection are described as standard practice in the N.3 through N.6 subsections and must be confirmed in the codebase before release decisions.

- Accessibility behavior was not tested for any library. Claims are recorded as claims (including antd's silence and Fluent UI's "Accessible by default" topic); the per-diff keyboard, name, and contrast passes remain Collestro's duty.

- Licenses are recorded as the READMEs state them (MIT across the eight, plus Fluent UI's separate assets license for fonts and icons); license files were not read for every repository.

- The sibling ecosystem packages (Ant Design Pro, Pro Components, Ant Design X, MUI X, nice-form-react) are referenced only as the READMEs reference them; their repositories were not fetched for this file.

## 13. Migration and adoption playbooks

This section turns the contracts of sections 2 through 9 into migration procedure. It covers three situations: an existing codebase moving to shadcn/ui (13.2), a custom design system moving its behavior layer to Radix primitives (13.3), and a codebase that must run two libraries side by side while a cutover proceeds (13.4), with stepwise cutover checklists for MUI (13.5), Chakra UI (13.6), Ant Design (13.7), and a Fluent UI v8-to-v9 move (13.8). Section 13.9 keeps the rollback ledger.

Provenance convention: the playbooks below are engineering craft (standard practice), not repo claims. Where a step leans on something a fetched README actually documents, the text cites the section that carries the fetched evidence. Version-specific commands and APIs must be verified against the installed major before execution; the gaps are recorded in section 16.

### 13.1 Principles that carry across every migration

Nine principles, stated once and assumed by every checklist below:

1. Inventory before import. List the components in actual use (not the library's full surface), their call-site counts, and the CSS that targets them. The inventory is the unit of work and the definition of done.

2. One owner per contract for the whole migration window. DOM, focus behavior, styling, and dialog state each keep exactly one owner (the four-slot map of section 10.1); a step that temporarily creates a second owner must say which surfaces it covers and when it retires.

3. Behavioral parity is a test target; visual parity is a design decision. Decide per component whether the migrated version must look identical, look re-themed, or look new, and write the decision down before the first diff.

4. Pilot on a low-traffic surface. The first migrated component proves the toolchain (build, tests, review, rollback) on a screen whose failure is cheap, not on the flagship flow.

5. Migration diffs are design diffs. They pass the same gates as feature work: the keyboard, name, and contrast passes of section 10.3, plus the token checks of section 15.

6. Rollback is designed at step zero. Every step below carries a rollback note; a step with no rollback is two steps wearing one label.

7. Migrate for a reason. A library move buys behavior, accessibility, or maintainability; it does not buy a redesign. If the driving reason is the look, re-theme instead of migrating (sections 4.5 and 7.5 carry the re-theme paths).

8. Sequence by dependency, not alphabetically: the theme bridge before everything, overlays before the surfaces that host them, forms before the screens full of them.

9. Freeze the parity scope: the migration ports what exists, and new features wait or build on the new layer. A migration that also designs new features is two projects sharing one calendar.

### 13.2 Moving an existing codebase to shadcn/ui

Preconditions: React, Tailwind, and a willingness to own component source. The SKILL.md rules assume Tailwind idioms (section 2.2), so a non-Tailwind codebase converts its styling system first or does not start (section 2.5, item 8).

What not to migrate: pure presentation components (dividers, static cards) gain nothing from behavior machinery. The migration budget belongs to interactive components, where the accessibility debt lives.

Steps:

1. Run the init command through the project's package runner (`npx shadcn@latest init` or the project's pnpm/bun equivalent, per the package-runner rule of section 2.1). It writes the config file and installs the token block into the global stylesheet. Keep this as its own commit: it is the one commit that touches global CSS, and the rollback note depends on that isolation.

2. Review the generated config before adding components. The exact fields vary by version; the ones that matter for migration planning:

```text
{
  // aliases: where owned source lands (components, ui, lib, hooks).
  //          Point these at the directories the project already uses,
  //          or every generated import fights the existing tree.
  // tailwind: which stylesheet holds the token block, whether CSS
  //          variables are enabled, and the base color palette.
  // style / iconLibrary: which component flavor and icon set the
  //          generated files target.
  // Field names are illustrative; read the file the init command
  // actually generates and diff it in review.
}
```

3. Adopt components one at a time. Each add produces an owned file; keep one component per commit so the ownership diff stays readable and any single component can be reverted alone.

4. Map legacy components to registry equivalents before porting anything: run the search command, record what was found on the task sheet (section 2.5, item 2), and prefer the registry hit over a port of the legacy implementation.

5. Keep the owner map current: migrated components own their DOM, focus, and styling; legacy components keep theirs. No diff may restyle a legacy component with the new utilities, or the reverse, until its cutover commit lands.

6. New screens go through the new layer; existing screens move when touched. Retirement rule: a legacy component is deleted when its last call site moves, not eventually - set a delete-by date per component on the task sheet.

7. In agent contexts, run the info command before writing anything (the SKILL.md instruction, section 2.1), so the agent reads the installed set instead of guessing it.

8. Verify the base before the first component lands: the trigger API (asChild versus render) is decided by the project's base, and one wrong trigger pattern in an early file propagates by copy-paste (sections 2.2 and 2.6).

Pitfalls:

- Mixing bases: pick radix, base, aria, or ui-sdk per project and keep the choice in the config (section 2.6); a mid-migration base switch rewrites every owned file, it is not a config edit.

- Format drift: owned files are project files; run them through the project's formatter and linter, or every future add fights the diff.

- Token drift: the generated token block uses the registry's default role names; rename roles to the project's semantic names in the same commit that adopts them (section 15.2 carries the mapping), or two naming systems coexist in the CSS.

- History debt: treat the owned directory as product code from day one - review, tests, and ownership noted in the task sheet - so a later hand-off does not inherit an unowned pile of generated files.

Rollback: per-component reverts (delete the owned file, restore the legacy component at its call sites) plus the isolated init commit. The library owns no runtime, so no package revert or provider removal is ever needed; the rollback unit is the file.

Checklist before declaring the migration done:

- [ ] the generated config reviewed and committed in isolation
- [ ] every added component is one formatter-clean commit
- [ ] token block renamed to the project's semantic role names
- [ ] base choice recorded; no cross-base files
- [ ] agent contexts run the info command, not memory
- [ ] legacy component list carries a delete-by date per item
- [ ] keyboard and contrast passes run on every migrated surface, in both modes
- [ ] portal-heavy components verified against the token provider
- [ ] bundle analysis run after the last legacy deletion

### 13.3 Moving to Radix primitives inside a custom design system

Situation: the project already owns a styled design system whose interactive components hand-roll focus, dismissal, and ARIA. The move puts Radix under the existing wrappers so the public API never changes.

Steps:

1. Fix the wrapper boundary first. The design system component keeps its name and props; inside, it delegates behavior to the primitive. Call sites do not migrate at all - that is the point of the wrapper.

2. Adopt per package. Every primitive versions independently (section 3.1), so the dependency tree grows one behavior at a time. Order: start from the components whose hand-rolled behavior is worst (typically dialog and dropdown-menu), then tooltip and popover, and take the composites (menubar, navigation-menu) last.

3. Style through the documented surface only: parts and data-state attributes. If a needed hook is missing from that surface, extend the wrapper upstream rather than targeting DOM internals; a styling shortcut must not become a permanent DOM contract.

4. Match the controlled/uncontrolled contract deliberately. Both are legal on the primitives (section 3.3, Pattern B); where the old wrapper forced controlled state, decide per prop whether control is worth the plumbing and record the choice in the wrapper's types.

5. Delete the old behavior code in the same commit that adds the primitive. Double focus management is the classic migration bug: two focus traps fighting over Tab, or an old keydown handler closing the new menu. Grep the wrapper subtree for the old handlers before review.

6. Decide the portal story. Primitives render overlays in a portal (section 3.1); the design system's token provider must cover the portal target, and overlay stacking stays centralized (the no-manual-z-index rule of section 2.2 is the shape to copy). Section 15.2 shows the token side.

7. Keep exit animations through the presence mechanism rather than conditional rendering (section 3.3, Pattern C). If the old component cut exits, this migration is when that bug class dies - do not port it.

If the product ships RTL locales, adopt the direction story in the same move (section 3.3, Pattern E); retrofitting direction handling into migrated wrappers costs more than adopting it once, during the migration.

Annotated wrapper sketch:

```tsx
// Design system wrapper: public API unchanged, behavior delegated.
// (Illustrative names; adapt to the project's own system.)
export function Menu({ label, items, onSelect }) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <SystemButton>{label}</SystemButton>  {/* keeps DS visuals */}
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content className="ds-menu">
          {items.map((item) => (
            <DropdownMenu.Item
              key={item.id}
              className="ds-menu-item"
              onSelect={() => onSelect(item.id)}
            >
              {item.label}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
// WHY: call sites keep <Menu items={...} />; focus, dismissal, ARIA,
// and roving focus come from the primitive; the design system keeps
// every pixel through its own classes.
```

Rollback: the wrapper API never changes, so rollback is internal - re-enable the legacy implementation inside the same wrapper behind a flag and revert the dependency addition; no call site notices. Delete the flag and the losing implementation after the next minor.

Checklist:

- [ ] wrapper boundary fixed; zero call-site changes in the migration diff
- [ ] old behavior handlers deleted in the same commit
- [ ] portal targets covered by the token provider
- [ ] one primitive per dependency commit
- [ ] RTL verified if the product ships RTL locales
- [ ] keyboard pass per replaced component (section 14.5)

### 13.4 Coexistence: running two libraries during a migration

Rules that hold no matter which pair is running:

1. Cut at the route or layout boundary, not the widget boundary. A screen is either migrated or not; a form holding both libraries' buttons has one component speaking two interaction conventions at once, which is the failure coexistence exists to avoid.

2. The token layer is the bridge. Both libraries read the same CSS custom properties (section 15); if the two themes disagree on a role, that is a release blocker, not a preference.

3. Lint the boundary. New code in migrated directories must not import the legacy library:

```js
// eslint sketch (illustrative; adapt to the config format in use)
{
  rules: {
    "no-restricted-imports": ["error", {
      patterns: [{
        group: ["@mui/material/*", "@mui/icons-material/*"],
        message: "MUI is retired in migrated directories; use the new layer.",
      }],
    }],
  },
  overrides: [{
    // Legacy directories keep the old library until their cutover lands.
    files: ["src/legacy/**/*.tsx"],
    rules: { "no-restricted-imports": "off" },
  }],
}
```

4. Cost the coexistence. Two libraries mean two bundles, two theme systems, two upgrade calendars. Record the legacy package's deletion deadline on the task sheet; a deadline that slips twice is a decision point, not a delay.

5. Snapshot the owner map (DOM, focus, styling, dialog state) at the start and re-verify it at every step; coexistence violates the map silently when a component from one library is restyled by the other's utilities.

6. Keep interaction tests per boundary: each migrated screen's keyboard tests (section 14.5) must be green before and after its cutover commit; a suite that only runs against the legacy stack hides half the migration.

7. Decide the form-state story early: if both libraries render fields into one form during coexistence, pick one form-state owner and make the other library's fields controlled inputs into it. Two form-state systems on one screen is the deepest seam there is.

8. Agree on the review vocabulary: during coexistence, findings must name the owner layer (whose DOM, whose focus, whose token), or reviews argue taste instead of contracts (the owner-map language of section 10.1).

Rollback for coexistence itself: the legacy library stays installed and lint-exempt in its directories until the deadline, so any migrated surface reverts by reverting its cutover commits. The dangerous state is not coexistence but drift: the longer the two token layers stay unmerged (section 15), the harder every later rollback becomes.

### 13.5 Cutover checklist: MUI

Baseline capture (do first): the theme object (palette, typography, shape, component styleOverrides) and the inventory of sx usages that encode system decisions rather than one-off layout (the distinction is section 4.3, Pattern D).

Steps:

1. Map components on paper: every MUI component in use gets a target equivalent and a note where none exists. Unmapped components get a written decision (build, wrap, or defer) before any code moves.

2. Bridge the theme: target tokens flow into the MUI theme (section 15.2), so during coexistence both libraries render from one source.

3. Pilot one low-traffic screen end to end: imports swapped, states re-verified (hover, focus-visible, disabled, error - the state coverage MUI pre-pays), tests updated.

4. Run codemods where the per-major migration guides offer them (the guides are a documented feature of the repo, section 4.1), and review codemod output like any diff.

5. Move forms as units: field, error display, and helper text together, so validation state never straddles the two libraries.

6. Move dark mode as a step, not a side effect: re-verify every migrated surface in both modes (section 15.3 carries the pitfalls).

7. Re-theme check per screen: the migrated surface must pass the anti-default review in its new layer, not inherit the old default look by omission.

8. Delete per component: remove the import, then the usage, then (at the deadline) the package.

9. Performance spot-check after each deletion: a migration that ends heavier than it started failed one of its own reasons; run the project's bundle analysis at each deletion step, not only at the end.

Rollback notes: the rollback unit is the screen commit. Two cautions: (a) theme bridging means a rollback must revert the screen's token overrides too, or the legacy render returns re-skinned; (b) if the exit crossed majors on the way out, rolling back across majors means re-walking upgrade guides in reverse - one more reason to keep the version jump and the library swap in separate steps.

### 13.6 Cutover checklist: Chakra UI

Baseline capture: the installed major and its matching documentation site (docs are hosted per major, section 5.1), the style-prop scales in use, and any theme or recipe layer.

Steps:

1. Version audit before anything: the installed major decides the component APIs, the theme format, and the CLI surface. Record the major on the task sheet; do not mix majors' idioms mid-migration.

2. Map scales to tokens: color roles, spacing steps, radii, and shadows flow into the bridge (section 15.2) so call sites move without re-deciding values.

3. Equivalence audit: list the parts-composed components in use (root, header, body, footer shapes, section 5.3, Pattern B) and their target equivalents.

4. Pilot screen, then screen-by-screen cutover, keeping each call site and its replacement in the same commit so no surface renders with half of each system.

5. Forms move with their state hooks: hook-owned disclosure state (section 5.3, Pattern C) maps to the target layer's state contract in the same commit as the component.

6. Plan the peer dependency: Emotion is the stated runtime peer (section 5.1). If the target layer does not use Emotion, removing it is a late, separate step after the last import dies - never part of a screen cutover.

7. Record the new layer's mechanical surface for agents (docs commands, CLI entry points) in the task sheet, so agents query rather than guess during and after the migration (the agent-integration posture of section 5.2, generalized).

Rollback notes: the rollback unit is the screen commit, with two extras: (a) keep theme and recipe translations scoped per screen, or a rollback un-themes unrelated surfaces; (b) if Emotion removal already happened, rollback reinstalls the peer dependency in the same revert.

### 13.7 Cutover checklist: Ant Design

Baseline capture: the ConfigProvider theme inventory (design and component tokens), the locale configuration, the Form-based screens, and which sibling family packages are in use (Pro Components, Charts; section 7.1).

Steps:

1. Decide family packages before the base: a screen on Pro Components cannot cutover independently of the base library's plan; unmapped family surfaces get a defer decision up front.

2. Bridge the theme: ConfigProvider token values read from the shared CSS variable layer (section 15.2), so both systems render one brand during coexistence.

3. Locale provider placement: the locale object moves with the provider; after each screen moves, verify its strings render in the configured locale (the locale-as-configuration pattern, section 7.3, Pattern F).

4. Forms move as units per screen: form rules, item wiring, and error display together; hand-wired error state must not survive the move (section 7.3, Pattern C is the anti-pattern to retire).

5. Bridge the feedback primitives: message, notification, and confirm flows get a call-site-neutral shim during coexistence, so screens do not fork between two toast systems (section 7.3, Pattern D names the primitives).

6. Make accessibility verification explicit and per component: the fetched README states no accessibility commitment (section 7.2), so every migrated surface gets the full keyboard, name, and contrast pass (section 14.5) before its cutover is declared done.

7. Run the bundle analysis after the package removal, not before: the single-package install makes package removal the real finish line (the weight point of section 7.6, applied to migration).

Rollback notes: the library installs as one package (section 7.1), so package rollback is trivial; the work is keeping screens revertible. The shims from steps 4 and 5 are what make that possible - cutover commits that edit screens directly against the target system with no shim turn rollback into re-writing, not reverting.

### 13.8 Cutover checklist: Fluent UI v8 to v9

This is the intra-family migration the repo itself documents: coexistence of v8 and v9 is stated as supported, gradual migration is the stated intent, and a component-mapping overview is linked from the README (section 8.1). The checklist follows that shape:

1. Start from the mapping doc, not from intuition: each v8 component gets its v9 counterpart from the documented mapping; unmapped components get a written decision.

2. One brand through both lines: keep brand tokens in one module and feed both the v8 theme and the v9 provider theme from it (section 15.2), so the seam between v8 and v9 screens is invisible in the brand.

3. Track the per-package CHANGELOG for the line being left and the line being joined (section 8.5, item 6): release notes are the contract for what changes underfoot during the migration window.

4. Port screen by screen against the mapping, recording which screens remain on v8 in the task sheet until the deletion step.

5. The superseded line stays dead: new work never starts on Northstar (section 8.3, Pattern E), and a v8 screen porting to v9 does not pass through v0 idioms on the way.

6. Accessibility states cross the mapping too: focus-visible, disabled, and error styling belong in each component's mapping entry, not in an afterthought pass (the verify-per-diff posture of section 8.2).

7. Delete at the deadline: remove v8 imports per directory (the lint rule of 13.4), then the package.

Rollback notes: coexistence is the rollback plan - a badly ported screen reverts to its v8 implementation without touching the rest, which is exactly why the repo documents coexistence as the intended state (section 8.1). The rollback expires when v8 is removed; after that, rollback becomes a re-port.

### 13.9 Rollback ledger

The ledger consolidates the rollback notes above; it is the page to open when a cutover must be undone under time pressure.

| Migration | Rollback unit | Must stay isolated | Expires when |
|---|---|---|---|
| to shadcn/ui | one owned file per component | the init commit (global CSS token block) | never while ownership stays per-file |
| to Radix under a custom DS | one wrapper's internals | the wrapper's public API | flag deletion after the next minor |
| MUI cutover | one screen commit | the theme bridge module | package removal at the deadline |
| Chakra cutover | one screen commit | per-screen theme and recipe modules; Emotion until last | peer dependency removal |
| antd cutover | one screen commit | form and feedback shims | shim removal after the last screen |
| Fluent v8 to v9 | one screen commit | both packages during coexistence | v8 package removal |

The ledger's rule: a rollback that requires re-writing screens was never a migration step - it was a rewrite wearing a migration's clothes. With the machinery defined, the next section deepens the accessibility half of the bargain these steps promise to keep.

## 14. Accessibility deep-dive across the libraries

This section goes a level below the commitment comparison of section 10.3: how each library manages focus, what ARIA wiring a dialog, menu, or popover needs and who sets it, the keyboard contract per widget class, how status changes reach screen readers, and a verification script plus per-library checklist for one component built with each library.

Provenance: the ARIA and keyboard contracts below are the WAI-ARIA authoring-practices contracts these libraries implement; they are standard practice here, not repo claims, except where a line explicitly cites a fetched fact (the Radix package tree, the shadcn rules, the nice-modal boundary). Attribute sets shift between versions - verify in the DOM per diff. Section 16 records the split.

### 14.1 Focus management differences

The question per library: who moves focus on open, who contains it while open, who restores it on close, and where the visible indicator comes from.

| Library | On open | While open | On close | Indicator source |
|---|---|---|---|---|
| Radix Primitives | moves focus into the content | contains focus for modal surfaces; the focus-scope and focus-guards packages exist in the tree (3.1) | returns to the trigger | consumer styles the ring; behavior inherited |
| shadcn/ui | inherited from the chosen base | inherited; the rules add required structure such as mandatory dialog titles (2.2) | inherited | base behavior plus project tokens |
| Headless UI | the component moves focus per widget | contained in dialogs | restored | consumer styling must keep rings visible |
| MUI | overlay components manage initial focus | contained inside modal overlays | restored to the opener | theme; verify after re-theme |
| Chakra UI | components manage focus per widget | contained in overlays | restored | consistent focus styling is part of the stated pitch (5.2) |
| Ant Design | per component; no README commitment (7.2) | verify per component | verify per component | verify per re-theme |
| Fluent UI v9 | per component; "Accessible by default" is a stated topic, verify per diff (8.2) | verify per component | verify per component | theme tokens |
| nice-modal-react | none - state only (9.2) | delegated | delegated | delegated to the dialog library |

Notes the table cannot carry:

- Radix's infrastructure is the reference shape: focus-scope for containment, focus-guards to keep Tab from escaping at the edges, roving-focus for composite widgets (section 3.1 lists the packages). When another library's behavior is in doubt, this is the baseline to compare against.

- The two handoff moments are where regressions cluster: focus on open (it must land on a sensible first element, not on the overlay wrapper) and focus on close (it must return to the trigger that opened the surface, or a documented alternative).

- Portal rendering (Radix portal, MUI portals, Fluent portals) moves the DOM node out of the app subtree; focus containment and token coverage must both survive the move (sections 13.3 and 15.2 handle the token side).

### 14.2 ARIA wiring for dialogs, menus, and popovers

What the ARIA authoring patterns require, and who is expected to set it. The owner column separates library wiring from design-supplied content; verify per diff, because attribute sets shift between versions.

Dialog (modal):

| Wiring | Expected shape | Owner |
|---|---|---|
| role="dialog" on the surface | set on the rendered surface | library |
| aria-modal="true" while modal | set while the dialog is modal | library |
| aria-labelledby pointing at the title | wired through the required title component | design supplies the title text |
| aria-describedby for longer context | optional | design |
| Escape closes; focus contained while open | behavior | library |

Menu (dropdown or context):

| Wiring | Expected shape | Owner |
|---|---|---|
| trigger aria-haspopup="menu" and aria-expanded | set on the trigger | library |
| surface role="menu"; items role="menuitem", or menuitemcheckbox and menuitemradio when checkable | set on render | library |
| aria-orientation on the surface | vertical by default per the pattern | library |
| group labels via role="group" or aria-label | wired through group components | design supplies the labels |
| arrows move focus; Enter or Space activates; Escape closes and restores | behavior | library |

Popover (non-modal):

| Wiring | Expected shape | Owner |
|---|---|---|
| trigger aria-expanded (aria-controls where the API exposes an id) | set by the library or the wrapper | library |
| surface role: dialog without aria-modal when focusable, or the tooltip pattern when hover-only | depends on the pattern chosen | design decides |
| Escape dismisses without surprising focus | behavior | library |

The popover rows are where hand-rolled versions fail most: a div with a click handler, no role, no expanded state, and no dismissal contract. If the project builds popovers by hand anywhere, that component is the first candidate for the 13.3 playbook.

### 14.3 Keyboard contracts per widget class

| Widget class | Contract to verify |
|---|---|
| Dialog / modal | Tab and Shift+Tab cycle inside; Escape closes; focus returns to the trigger; background content is inert |
| Menu | Arrows move between items per orientation; Home and End jump; Enter or Space activates; Escape closes and restores focus; printable characters typeahead |
| Select / listbox | Arrows move the active option; Enter or Space selects; Escape cancels; typeahead; Home and End |
| Combobox | Typing controls the listbox state; arrows traverse; Enter selects; Escape closes; the input keeps its own value semantics |
| Popover | Escape dismisses; focus moves in or the content is reachable by Tab; no trap unless the pattern is dialog-like |
| Tabs | Arrows move per orientation; Home and End; activation follows focus or is explicit, per the pattern chosen |
| Switch / checkbox / radio | Space toggles; radio groups use arrows; Enter does nothing surprising |
| Accordion / disclosure | Enter or Space toggles; arrows may move between headers per the pattern |
| Tooltip | Opens on focus as well as hover; Escape dismisses; the target keeps its own name |
| Slider | Arrows adjust the value; Home and End bound it; focus stays on the thumb |

Per-library notes:

- Radix and Headless UI: the contract is the product; run it per widget after styling (sections 3.6 and 6.6 carry the per-widget lists). Styling regressions, not behavior, are the usual failure.

- shadcn/ui: the base carries behavior; the rules add structure (items inside groups, titles on overlays). The keyboard pass is a pass over the base's contract, not the project's.

- MUI, Chakra, and Fluent v9: states are pre-paid, so the keyboard contract mostly arrives with the component; the failure mode is styling and wrappers that swallow events - a div between the component and its handler.

- Ant Design: no README commitment; the pass is mandatory and per component (sections 7.2 and 10.3).

- nice-modal-react: adds no keyboard behavior; the underlying dialog library owns the contract (section 9.2).

### 14.4 Screen-reader announcements

Principles (standard practice):

- State changes the user must notice get a live region: role="status" for polite updates (saved, results count), role="alert" or an assertive region for urgent failures. One region per purpose; a region that churns announces nothing usefully.

- Overlays are announced by focus, not by magic: when a dialog opens, the screen reader reads it because focus moved into it and it has a name. The name comes from the title wiring of 14.2. An unnamed overlay announces nothing - the single most common announcement bug.

- Toasts and message systems: the library's feedback components already place a live region (the Radix tree even ships a dedicated announce package, section 3.1; antd's message and notification and their equivalents elsewhere do the same job). Replacing them with bespoke toasts silently removes the announcement - one more cost of the hand-rolled toast, beyond the interaction grammar argument of section 7.3.

- Decorative icons stay silent (the accessible-icon convention, section 3.2); status icons that carry meaning need text or an accessible name on the control.

- Loading and progress: progress bars announce through their roles; spinners need a text alternative for the state they represent.

- Do not announce visual-only events (hover states, layout reflow); do announce the completion of async operations the user initiated.

- Direction matters too: in RTL locales the reading order flips, and the direction machinery (Radix's direction package, section 3.1) and the locale configuration (antd, section 7.3) must agree with the order in which announcements land.

### 14.5 Verification script and per-library checklist

Static pass over a diff (bash sketch; adapt the globs and paths to the project):

```bash
# Static pass over a diff: flags suspects; proves nothing by itself.
FILES=$(git diff --name-only | grep '\.tsx$')

# 1. Overlay titles wired somewhere in each touched file.
echo "$FILES" | xargs grep -L 'DialogTitle\|aria-label' || echo "check: every touched file carries a title or label"

# 2. Icon components not hidden from assistive tech.
grep -rn 'Icon' src --include='*.tsx' | grep '<[A-Z].*Icon' | grep -v 'aria-hidden' | head

# 3. Focus indicators removed without a replacement.
grep -rn 'outline-none\|outline: none' src --include='*.tsx' | head

# 4. Click handlers on non-interactive elements (the popover failure mode).
grep -rn 'onClick=' src --include='*.tsx' | grep -E '<div|<span' | head
```

The script is a heuristic over source text; it cannot prove accessibility, only point the manual pass at suspects.

Behavioral smoke test for one dialog (illustrative; adapt to the project's test stack):

```js
// Behavioral smoke test for a modal dialog (adapt to the test stack).
const trigger = screen.getByRole("button", { name: /invite/i });
await userEvent.click(trigger);

const dialog = screen.getByRole("dialog", { name: /invite members/i });
expect(dialog).toBeVisible();
expect(dialog).toHaveAttribute("aria-modal", "true");

await userEvent.tab();                        // focus moves inside
expect(dialog).toContainElement(document.activeElement);
await userEvent.keyboard("{Escape}");         // escape closes
expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
expect(trigger).toHaveFocus();                // focus returned
```

The role-query anchor is the same one the nice-modal README uses in its own testing example (section 9.1): querying by role fails when either the role or the accessible name is missing, which makes it the strongest first check.

Per-library checklist (the full lists live in each library's N.6):

- Radix: run the keyboard contract of 14.3 per widget after styling; the behavior is inherited, styling regressions are the risk.

- Headless UI: keyboard per widget after Tailwind styling; rings and contrast re-checked on every state-attribute variant.

- shadcn/ui: titles on every overlay, items inside their groups, fallbacks on avatars; then the base's keyboard pass.

- MUI: focus-visible and contrast on the re-theme; overlay focus on open and close; the RTL pass if locales ship.

- Chakra: consistent focus treatment across the diff; hand-rolled controls re-earn role, name, and keyboard.

- Ant Design: the full pass per component - keyboard, name, contrast; the README's silence exempts nothing.

- Fluent UI v9: states re-verified after the theme swap; names and contrast per diff.

- nice-modal-react: role, name, title, trap, and return all come from the dialog library; verify after wiring.

## 15. Theming and token interop with the Collestro token system

The Collestro token system's portable form is a block of CSS custom properties defining semantic roles. Every library in this file can consume those roles; what differs is the door each one exposes. This section maps roles into each library's theming API, lists the dark-mode pitfalls per library, and closes with one annotated example. It generalizes the per-library theming patterns of sections 4 through 8 without restating them.

### 15.1 The bridge

The bridge is a stylesheet block of CSS custom properties carrying semantic role names. Illustrative role names (the project's own role names are authoritative):

```css
:root {
  --collestro-surface: white;
  --collestro-surface-raised: white;
  --collestro-text: black;
  --collestro-text-muted: gray;
  --collestro-border: gray;
  --collestro-accent: blue;
  --collestro-accent-foreground: white;
  --collestro-danger: red;
  --collestro-focus-ring: blue;
}
```

Rules:

1. One direction: the variables are the source and library themes consume them. A theme that writes back into the variables forks the system.

2. The mapping is code, reviewed like code: one committed module or stylesheet section per library, never ad hoc per screen.

3. Portal targets and shadow roots must still see the variables: defined on :root they reach portals in the same document, but anything rendered into a shadow root or a separate document needs the variables re-declared at its boundary.

4. Values may be computed at build time, but the variable layer stays the contract, so dark mode and re-theming remain CSS operations rather than rebuilds.

### 15.2 Per-library mapping

Every library takes tokens through a different door; the table sketches each mapping and the notes carry the traps.

| Library | Door | Mapping sketch |
|---|---|---|
| shadcn/ui | the token block the init command writes into the stylesheet; Tailwind maps variables to semantic utilities | surface to background, text to foreground, accent to primary; keep role names semantic, never palette names |
| Radix Primitives | direct var() in the consumer's styles, keyed to parts and data-state attributes | a menu class uses var(--collestro-surface-raised) for its background |
| Headless UI | same door as Radix: var() inside Tailwind utilities or component classes | state-attribute variants read tokens, not raw values |
| MUI | the theme object: palette, typography, and shape read from the variables | verify the installed major resolves variable strings where used, or mirrors values at bootstrap |
| Chakra UI | the theme and token configuration referencing the variables; style props then use semantic names | verify the installed major's token format before writing the mapping |
| Ant Design | ConfigProvider theme token values read from the variables at bootstrap | colorPrimary mapped to the accent role; some algorithms need concrete values (15.3) |
| Fluent UI v9 | the provider theme factory consuming brand values derived from the variables | one module reads the variables and feeds both the theme and any non-React surfaces |

Notes:

- The shadcn mapping is the most native one: the semantic-token rule of section 2.2 and the Collestro roles are the same idea, so rename the roles once, in the init commit, and the rule enforces the bridge from then on.

- MUI, antd, and Fluent themes are JavaScript objects; they snapshot values when the theme is built. If the variables change at runtime (a dark-mode class swap), the theme must either hold the variable references as strings so the CSS resolves them live, or rebuild on change. Pick one path per major and verify it - this is the single biggest interop pitfall, and 15.3 carries its per-library form.

- Two styling systems is a finding (section 10.5); the bridge must be the only place the two token vocabularies meet.

### 15.3 Dark-mode pitfalls per library

- shadcn/ui: dark mode re-points the same semantic variables under a class or media switch, and the rules ban per-file dark color overrides (section 2.2). Pitfalls: a raw palette utility skips the bridge and ignores the mode switch; shadow and ring colors that were never tokenized stay light.

- Radix and Headless UI: no mode machinery - the variables are the machinery. Pitfalls: data-state styling that hardcodes a light color next to tokenized colors; focus rings built from raw values that vanish on dark surfaces.

- MUI: mode-switching mechanics differ by major (scheme configuration versus swapping the theme object); verify what the installed major does. Pitfalls: sx hex values that bypass the palette; module-scope code that snapshots the theme before the mode resolves; styleOverrides written against light assumptions.

- Chakra UI: color-mode handling (storage, server-rendered flash) differs per major, and the docs are versioned per major (section 5.1). Pitfalls: two majors' color-mode idioms mixed after copying examples; raw hex in style props skipping the scales.

- Ant Design: dark themes are algorithm-driven in the CSS-in-JS theming (v5-era standard practice; verify against the installed major). Pitfalls: component tokens pinned to light-only values, which do not auto-derive; theme values snapshotted as concrete colors instead of variable references; the older Less-variable idiom mixed into a CSS-in-JS codebase - the version-mixing risk of section 7.6 in its dark-mode form.

- Fluent UI v9: dark mode is another named theme through the provider (section 8.3, Pattern G). Pitfalls: partial theme overrides that leave some roles light; inline styles at call sites the provider never sees; brand ramps rebuilt ad hoc per surface instead of coming from one factory module.

- nice-modal-react: no theming of its own; the pitfall is provider placement. A modal shown by id mounts under the state provider and may sit outside a nested theme provider, so it inherits the root theme rather than the surface's (the context question of section 9.3, Pattern F, in its theme variant).

### 15.4 One annotated example

```css
/* tokens.css - the bridge file, committed and reviewed */
:root {
  --collestro-surface: #ffffff;
  --collestro-text: #101014;
  --collestro-accent: #0f6cbd;
  --collestro-focus-ring: #0f6cbd;
}
.dark {
  --collestro-surface: #141417;
  --collestro-text: #f3f3f6;
  --collestro-accent: #4ba0f4;
  --collestro-focus-ring: #4ba0f4;
}
```

```tsx
// Theme mirror for a JS-object theme library (illustrative; verify
// the major's handling of variable strings before shipping).
const brandTheme = {
  palette: {
    primary: { main: "var(--collestro-accent)" },
    text: { primary: "var(--collestro-text)" },
    background: { default: "var(--collestro-surface)" },
  },
};
// WHY: the theme holds references, not snapshots; the mode switch
// re-points the variables and the whole tree follows without a
// theme rebuild. If the installed major resolves theme values
// eagerly, rebuild the theme on mode change instead - pick one
// path per major and test both modes on a pilot screen first.
```

## 16. Source integrity notes

This section records provenance for the whole file, with emphasis on the appended sections 13 through 15.

### 16.1 Provenance

- Sections 2 through 9: repo-derived in subsections N.1 and N.2 (fetched READMEs and, where noted, tarball files); standard practice and judgment in N.3 through N.6. Section 1.3 defines the split and section 11 records what was fetched.

- Sections 10 and 12: analysis over the fetched claims (10.3 quotes claim strengths exactly as the READMEs state them); 12 is the unverified list.

- Sections 13 through 15: engineering craft, not repo claims. The migration playbooks, cutover checklists, rollback notes, ARIA tables, keyboard contracts, verification script, and token-bridge examples are standard practice over these widely used libraries. No migration guide, theming doc, or accessibility doc was fetched while writing them, and none of their steps may be quoted as what the repo says.

- Repo-derived anchors that sections 13 through 15 deliberately reuse (each already carried by an earlier section): the shadcn SKILL.md commands and rules (2.1, 2.2); the Radix package tree with focus-scope, focus-guards, roving-focus, presence, portal, announce, and direction (3.1); the Radix README's adopt-incrementally line (3.1); the Fluent UI README's v8/v9 coexistence statement and component-mapping pointer (8.1); the antd README's single-package install and family links (7.1) and its silence on accessibility (7.2); the Chakra README's peer dependency and per-major docs sites (5.1); the nice-modal README's not-a-modal boundary and its testing anchor (9.1, 9.2).

- The Collestro token role names in section 15 are illustrative for this file; the file does not publish the token system's actual specification.

### 16.2 Known gaps

- No documentation sites were fetched for sections 13 through 15 (no migration guides, no theming docs, no accessibility docs). Version-specific behaviors flagged with verify notes were not checked against any release.

- ARIA attribute sets and keyboard contracts vary by library version and by widget configuration; the tables in 14.2 and 14.3 describe the authoring-practices shape to verify, not a version-pinned fact about any release.

- The verification script in 14.5 is a static heuristic over source text; it proves nothing by itself and was not run against a real codebase for this file.

- The token-mapping sketches in 15.2 and 15.4 were not executed against any library release; CSS-variable behavior inside JS-object themes varies by major and must be tested per project.

- Performance, bundle-size effects of coexistence, CI integration of the checklists, and the playbooks' React assumption (the Vue line of Headless UI and the Web Components line of Fluent get pointers only) are out of scope and untested.

- No popularity metrics appear anywhere, per the fetch method (section 11); accessibility was not runtime-tested for any library, and the appended sections do not change that status (section 12 still stands).
