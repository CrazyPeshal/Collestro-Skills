# Web Gate Checklists

Ten printable gates for the `collestro-web` knowledge base. A gate is a batched, markable checklist: run it at the moment its name implies, mark every item, attach evidence, and record the result. Gates turn the rule catalog into a merge decision - a diff does not pass because the author remembers the rules; it passes because each item has a mark and a pointer to proof.

This file is the verification layer. The layers it verifies against:

- `../rules/web-rule-catalog.md` (R-WEB-01..60) - the atomic rules each item enforces.
- `../laws/web-architecture-laws.md` (LAW-WEB-01..15) - the principles behind the rules.
- `../examples/annotated-react-examples.md` (EX-01..12) - worked BAD/GOOD code for most items.
- `../workflows/web-feature-workflows.md` (WF-WEB-01..09) - when in a feature's sequence each gate runs.
- `../checklists/web-production-controls.md` (PR-031..090) - the operational controls that take over after deploy.

## Table of contents

- [1. Marking rule and evidence standard](#1-marking-rule-and-evidence-standard)
- [2. Gate 1 - Pre-flight](#2-gate-1---pre-flight)
- [3. Gate 2 - Component design](#3-gate-2---component-design)
- [4. Gate 3 - State and data](#4-gate-3---state-and-data)
- [5. Gate 4 - TypeScript](#5-gate-4---typescript)
- [6. Gate 5 - Form](#6-gate-5---form)
- [7. Gate 6 - Performance](#7-gate-6---performance)
- [8. Gate 7 - Accessibility](#8-gate-7---accessibility)
- [9. Gate 8 - Testing](#9-gate-8---testing)
- [10. Gate 9 - SEO and metadata](#10-gate-9---seo-and-metadata)
- [11. Gate 10 - Production readiness](#11-gate-10---production-readiness)
- [12. Gate summary card](#12-gate-summary-card)
- [13. Failures, waivers, and the gate log](#13-failures-waivers-and-the-gate-log)
- [14. Gate-to-knowledge-base mapping](#14-gate-to-knowledge-base-mapping)
- [15. Appendix - tool configuration snippets](#15-appendix---tool-configuration-snippets)
- [16. Print pack and glossary](#16-print-pack-and-glossary)
- [17. Release sweep](#17-release-sweep)
- [18. Gate health metrics](#18-gate-health-metrics)
- [19. Adopting the gates in an existing team](#19-adopting-the-gates-in-an-existing-team)
- [20. Worked gate run](#20-worked-gate-run)
- [21. Common failure patterns per gate](#21-common-failure-patterns-per-gate)
- [22. Worked performance-gate run](#22-worked-performance-gate-run)
- [23. Worked accessibility-gate run](#23-worked-accessibility-gate-run)
- [24. Reviewer quick reference](#24-reviewer-quick-reference)
- [25. Maintaining this file](#25-maintaining-this-file)
- [26. Gate process FAQ](#26-gate-process-faq)
- [27. How to write a good gate item](#27-how-to-write-a-good-gate-item)
- [28. Worked testing-gate run](#28-worked-testing-gate-run)
- [29. Additional CI snippets](#29-additional-ci-snippets)
- [30. Per-role runbooks](#30-per-role-runbooks)
- [31. Verification command cheat sheet](#31-verification-command-cheat-sheet)
- [32. Consistency contract with the knowledge base](#32-consistency-contract-with-the-knowledge-base)
- [33. Copy-paste gate result block](#33-copy-paste-gate-result-block)
- [34. Known trade-offs in the gate design](#34-known-trade-offs-in-the-gate-design)

## 1. Marking rule and evidence standard

### 1.1 The marking rule

Every item is a list item with a box. Mark the box with exactly one of three letters:

- `[P]` - **Pass.** The item holds for the changed surface, and the Evidence line names the proof.
- `[F]` - **Fail.** The item does not hold. A `[F]` on a MUST item blocks merge; a `[F]` on a SHOULD item needs a written justification in the PR to pass. The item stays marked `[F]` either way - a justified fail is recorded, not erased.
- `[N/A]` - **Not applicable.** The item's subject is genuinely outside the change (no forms in the diff, no images shipped). Write the one-line reason on the Evidence line. `[N/A]` by laziness - "did not check" - is treated as `[F]` in gate review.

A filled item looks like this (from the component design gate):

```
- [P] **CD-04** No changed component fetches data with useEffect plus local useState for server data.
  Evidence: `ProductReviews.tsx` uses useQuery with key ['reviews', slug]; grep shows no fetch() in components/.
  Refs: R-WEB-19..26; LAW-WEB-01; EX-03, EX-06.
  Fail if: any changed component starts a request in an effect and mirrors the response into useState.
```

The four lines are fixed: the check, the evidence, the references, the disqualifier. Reviewers add the mark and fill the Evidence line; they do not reformat items.

### 1.2 The evidence standard

Evidence is a pointer a second person can open and verify in under a minute. In order of strength:

1. **CI output** - a job URL or pasted summary showing the check ran and passed (typecheck, lint, bundle budget, Lighthouse CI, axe). Strongest because it is reproducible.
2. **Command output** - the exact command and its result, pasted into the PR (`npx tsc --noEmit`, `npx size-limit`, `pnpm dlx @lhci/cli autorun --collect.staticDistDir=out`).
3. **Recorded observation** - a screenshot, screen recording, or note from a real browser session (keyboard path, zoom at 200 percent, screen-reader spot check). Name the browser and OS.
4. **Code pointer** - file and line for structural facts ("no `any` in the diff: 0 matches in changed files").

Not evidence: "checked", "looks fine", "worked on my machine", a green build that runs none of the relevant checks. A MUST item without acceptable evidence is marked `[F]` by the gate runner, not `[P]` by optimism.

### 1.3 Scope rule

Items apply to the **changed surface**: files in the diff, routes touched, flows the change can reach in one navigation. Gate 1 fixes the scope before any other gate runs; the scope statement goes into the PR description. Re-running a gate after scope creep is the runner's call, and the safe answer is yes.

### 1.4 Severity mapping

Items inherit severity from the rule they enforce:

- **MUST items** enforce `MUST` / `MUST NOT` rules from `../rules/web-rule-catalog.md`. Any `[F]` blocks merge. There is no "small" MUST.
- **SHOULD items** enforce `SHOULD` rules. A `[F]` passes with a written justification that names the trade-off; an unexplained `[F]` on a SHOULD item blocks like a MUST.
- Items with no direct rule (process items in Gate 1, handoff items in Gate 10) are MUST by default because they are cheap and the cost of skipping them is invisible until production.

### 1.5 When gates run

| Gate | Moment | Runner |
| --- | --- | --- |
| 1 Pre-flight | Before the first commit of a task | Author |
| 2 Component design | Pre-PR self-review | Author |
| 3 State and data | Pre-PR self-review | Author |
| 4 TypeScript | CI on every PR | CI + author confirms |
| 5 Form | Any diff touching inputs, validation, or server actions | Author |
| 6 Performance | Pre-merge, and CI budget checks on every PR | CI + author |
| 7 Accessibility | Pre-merge for UI diffs; full sweep before release | Author + reviewer |
| 8 Testing | Pre-merge | CI + reviewer |
| 9 SEO and metadata | Pre-merge for route diffs; full sweep before release | Author |
| 10 Production readiness | Pre-deploy | Author + reviewer + on-call |

A single small diff may clear in minutes: most items are `[N/A]` with one-line reasons, and CI carries the mechanical checks. The gates are sized for a feature, not for a typo fix; for typo fixes, run Gate 1 only and say so in the PR.

### 1.6 Where results are recorded

The filled gates are appended to the PR description under a `## Gate results` heading, in this order: result letter per gate (`PF: P`, `CD: P`, `PM: P with 1 waiver`), the Evidence lines for every non-`[P]` mark, and the waiver texts. The gate log (section 13) is the long-term record; the PR is the per-change record. If a gate is run manually, paste the filled block; do not link "the checklist file" without the marks.

## 2. Gate 1 - Pre-flight

**Run when:** before the first commit of a task.
**Runner:** author.
**Blocking:** yes - a failed pre-flight turns into re-planning, which is cheap now and expensive later.
**Typical duration:** 5 minutes.

### Scope

Pre-flight checks the task's framing, not the code. Its output is the scope statement that every later gate uses: which files, routes, and flows are in play.

### Items

- [ ] **PF-01** The change maps to a named workflow in `../workflows/web-feature-workflows.md` (or a written note why none fits).
  Evidence: WF id and link in the PR description.
  Refs: workflows file, section 1.
  Fail if: the task is "just a small change" with no workflow and no note - that is how scope statements get skipped.
- [ ] **PF-02** The scope statement lists the files, routes, and user flows the change can affect in one navigation.
  Evidence: scope paragraph in the PR description.
  Refs: this file, section 1.3.
  Fail if: scope is "frontend" or the ticket title restated.
- [ ] **PF-03** The design or wireframe shows loading, empty, and error states for every new screen region.
  Evidence: link to design, with the three states named.
  Refs: R-WEB-01..10 group intent; LAW-WEB-11.
  Fail if: only the happy state exists and "we will improvise the loader" is the plan.
- [ ] **PF-04** Data sources for the change are reachable from the runtime that will call them (server component, route handler, or client query).
  Evidence: name the source and the runtime; note any CORS or auth constraints.
  Refs: LAW-WEB-01; R-WEB-19..26.
  Fail if: the plan fetches cross-origin user data from the browser without an agreed API surface.
- [ ] **PF-05** Auth requirements are named: who can see the route, who can run each mutation.
  Evidence: role list or "public" note; pointer to the session mechanism.
  Refs: LAW-WEB-15; WF-WEB-05.
  Fail if: mutations exist with no server-side authorization plan.
- [ ] **PF-06** Performance budget for the change is stated (route-level JS budget or "within current baseline plus X KB").
  Evidence: budget line in the PR description, matching the CI budget config.
  Refs: LAW-WEB-04; R-WEB-41..48; PM gate.
  Fail if: no budget exists anywhere for the affected route.
- [ ] **PF-07** Accessibility requirements are stated: keyboard-only path exists for any new interaction.
  Evidence: one sentence naming the keyboard flow.
  Refs: LAW-WEB-09; R-WEB-49..54; AX gate.
  Fail if: a new interactive widget is planned with no keyboard story.
- [ ] **PF-08** Browser and device targets are confirmed (evergreen browsers, the project's stated mobile floor).
  Evidence: link to the project's support matrix or a note restating it.
  Refs: project docs; RD gate.
  Fail if: the change assumes an API not in the support matrix.
- [ ] **PF-09** i18n requirements are named: new user-visible strings go through the project's string pipeline.
  Evidence: string keys listed or "no new strings" note.
  Refs: project i18n setup; SE gate.
  Fail if: hardcoded English copy planned in a localized app.
- [ ] **PF-10** Existing patterns were searched before inventing: an equivalent component, hook, or query already exists to reuse or extend.
  Evidence: name the reused artifact or "none found" with the search terms used.
  Refs: R-WEB-01..10; EX-04.
  Fail if: a near-duplicate lands while a suitable one exists.
- [ ] **PF-11** Rollback is stated: how the change ships behind a flag, or why it is safe unflagged.
  Evidence: flag name or safety note.
  Refs: RD gate.
  Fail if: a schema-affecting or flow-changing feature ships with no rollback story.
- [ ] **PF-12** Telemetry for the change is named: what will be measured to know it works.
  Evidence: event or metric names.
  Refs: RD gate; production controls file.
  Fail if: the feature ships with no way to observe it.
- [ ] **PF-13** Dependencies to add are justified: the package, its size, its license, and what it replaces.
  Evidence: list with gzip sizes from the registry or bundlephobia-style source.
  Refs: LAW-WEB-04.
  Fail if: a runtime dependency is added for a function 20 lines would cover.
- [ ] **PF-14** The task's acceptance criteria are testable: each one maps to a manual path or an automated test name.
  Evidence: criteria list with mapping.
  Refs: TN gate.
  Fail if: acceptance is "it looks right".
- [ ] **PF-15** Security-sensitive inputs are listed (user uploads, URL params rendered, HTML generation).
  Evidence: input list with the handling plan for each.
  Refs: LAW-WEB-15; collestro-secure Security Gate.
  Fail if: a new input exists with no sanitization or validation plan.
- [ ] **PF-16** The team's review capacity is confirmed: reviewer named, and the diff size is reviewable (or is split).
  Evidence: reviewer handle; diff size note.
  Refs: team process.
  Fail if: a 3,000-line diff opens with "quick review please".

### Sign-off

| Field | Value |
| --- | --- |
| Gate result | P / F / P with waivers |
| Reviewed by | |
| Date | |
| Evidence links | |

## 3. Gate 2 - Component design

**Run when:** pre-PR self-review for any diff touching components.
**Runner:** author, then reviewer confirms two sampled items.
**Blocking:** MUST items block merge.
**Typical duration:** 10-15 minutes for a feature diff.

### Scope

All component files in the diff. Structural facts are verified by reading the diff; behavioral ones by the fastest reproduction in a browser.

### Items

- [ ] **CD-01** Each changed component does one job: present data, own one interaction, or fetch one resource - never two of these.
  Evidence: per changed file, name its single job in one line.
  Refs: R-WEB-01; EX-01.
  Fail if: a component both fetches and lays out complex UI, or owns two unrelated interactions.
- [ ] **CD-02** No changed component exceeds roughly 200 lines without a written reason in the file header.
  Evidence: line counts for changed components.
  Refs: R-WEB-01 note on file length as a smell.
  Fail if: a 350-line component lands silently.
- [ ] **CD-03** Props surfaces are typed at the boundary; no `any` prop, no untyped `props` object.
  Evidence: TS gate output plus a read of the changed props types.
  Refs: R-WEB-27..34; EX-01.
  Fail if: `user: any` or `data: object` appears in a props type.
- [ ] **CD-04** Boolean-flag soup is absent: no component takes three or more orthogonal booleans that switch render structure.
  Evidence: count flags per changed props type; variants are modeled as discriminated unions.
  Refs: EX-01; LAW-WEB-14.
  Fail if: `compact`, `dense`, `mini`, `slim` flags coexist on one component.
- [ ] **CD-05** Composition slots (`children`, `actions`, named slots) are used instead of flags for caller-specific content.
  Evidence: point to the slot; or note that no such content exists.
  Refs: EX-01 edge cases.
  Fail if: a `showFooter` boolean where the caller could pass a footer.
- [ ] **CD-06** Callbacks follow one-intent-one-callback naming (`onSelect`, `onEmailClick`); no overlapping callback trios with undocumented precedence.
  Evidence: list callbacks in changed props types.
  Refs: EX-01.
  Fail if: `onClick` plus `onSelect` plus `onPress` on one component.
- [ ] **CD-07** Server data is not mirrored into local state: no changed component copies query results into `useState`.
  Evidence: grep changed files for `useState(` following `useQuery(`-style patterns; read the flagged ones.
  Refs: LAW-WEB-01; R-WEB-19..26; EX-06, EX-07.
  Fail if: `const [items, setItems] = useState(serverItems)` appears.
- [ ] **CD-08** Effects exist only to synchronize with systems outside React (network, DOM, timers, subscriptions).
  Evidence: per effect in the diff, name the external system.
  Refs: EX-03.
  Fail if: an effect exists to derive displayed data or to react to user events.
- [ ] **CD-09** Every effect lists its complete dependency set; `react-hooks/exhaustive-deps` warnings are zero.
  Evidence: lint CI output; any disable has a written justification naming the pattern.
  Refs: R-WEB-11..18; EX-03.
  Fail if: an eslint-disable line without the pattern name in a comment.
- [ ] **CD-10** Every effect that fetches cancels its request on cleanup (AbortController or query library).
  Evidence: read the effects; or the fetch runs through a query library that cancels.
  Refs: EX-03, EX-06.
  Fail if: a bare fetch promise whose `.then` calls setState with no cancellation.
- [ ] **CD-11** Duplicated stateful behavior (second copy of an effect + state cluster) is extracted into a custom hook.
  Evidence: name the hook; note single-use effects left inline deliberately.
  Refs: EX-04.
  Fail if: two components carry visibly parallel effect logic.
- [ ] **CD-12** Custom hooks own behavior, not markup; they return data and stable actions, and start with `use`.
  Evidence: read changed hooks; check `useCallback` on returned handlers used in deps.
  Refs: EX-04.
  Fail if: a hook returns JSX or reaches into module singletons silently.
- [ ] **CD-13** Context providers are split by change frequency; provider values are memoized; no god-context.
  Evidence: name each context, its members, and its change rate.
  Refs: EX-05; LAW-WEB-13.
  Fail if: one context value object rebuilt every render holding unrelated state.
- [ ] **CD-14** Prop drilling is bounded: pass-through chains longer than two levels moved to context, store, or composition.
  Evidence: name any remaining chains and why they stay.
  Refs: R-WEB-01..10; EX-05.
  Fail if: a prop crosses four components that never use it.
- [ ] **CD-15** Error boundaries exist at route level and around independently failing regions (widgets, panels).
  Evidence: name the boundary components and their regions.
  Refs: EX-08.
  Fail if: one root boundary covers a multi-widget page.
- [ ] **CD-16** Error boundary fallbacks name the region, report to telemetry, and offer a reset.
  Evidence: read the fallback render; telemetry call present.
  Refs: EX-08.
  Fail if: fallback is `<h1>Something went wrong</h1>` with no action.
- [ ] **CD-17** Loading, empty, and error states exist for every changed data-backed region.
  Evidence: screenshot or code pointer for each of the three states per region.
  Refs: LAW-WEB-11; PF-03.
  Fail if: an empty list renders as blank space.
- [ ] **CD-18** Client boundaries are minimal: `'use client'` sits at leaves; providers wrap server children via the children pattern.
  Evidence: list `'use client'` files in the diff and their size; bundle delta from CI.
  Refs: LAW-WEB-03, LAW-WEB-04; EX-11.
  Fail if: `'use client'` on a page or layout root without a written reason.
- [ ] **CD-19** Lists render with stable, meaningful keys (domain IDs, not array indexes) when order can change.
  Evidence: read the maps in changed files.
  Refs: R-WEB-01..10; EX-10 note on stable IDs.
  Fail if: `key={index}` on a reorderable or filterable list.
- [ ] **CD-20** Component and hook names use domain vocabulary (`OrderRow`, `useInvoiceTotals`), not shape words (`Wrapper2`, `DataBox`).
  Evidence: read the new names.
  Refs: team naming conventions.
  Fail if: `data2`, `temp`, `NewFolder`-grade naming in a component.
- [ ] **CD-21** Memoization is targeted: `memo`/`useMemo`/`useCallback` appear where a measured or structural re-render problem exists, not everywhere.
  Evidence: each memo has a one-line reason; or none used and none needed.
  Refs: LAW-WEB-13.
  Fail if: every component wrapped in `memo` as a ritual.
- [ ] **CD-22** No changed component reads or mutates `document`/`window` during render; such work lives in effects or event handlers.
  Evidence: grep changed files for `document.` and `window.` outside handlers and effects.
  Refs: EX-03; R-WEB-11..18.
  Fail if: `document.title = ...` executed in the component body.

### Sign-off

| Field | Value |
| --- | --- |
| Gate result | P / F / P with waivers |
| Reviewed by | |
| Date | |
| Evidence links | |

## 4. Gate 3 - State and data

**Run when:** any diff touching state, hooks, queries, mutations, or caching.
**Runner:** author, with reviewer sampling.
**Blocking:** MUST items block merge; state bugs are the most expensive class to fix after merge.
**Typical duration:** 15 minutes for a feature diff.

### Scope

All state-owning code in the diff: `useState`/`useReducer`/context, custom hooks, query keys, mutations, and any hand-rolled fetching. Read the diff top to bottom; the bugs this gate catches are cross-file.

### Items

- [ ] **SD-01** State lives as close to its consumers as possible; nothing is lifted or global "just in case".
  Evidence: for each new piece of state, name the consumers and why the placement matches.
  Refs: LAW-WEB-12; R-WEB-11..18; EX-05.
  Fail if: state placed in a page-level provider used by one leaf.
- [ ] **SD-02** Derived values are computed during render, not stored or synchronized by effects.
  Evidence: grep the diff for setState calls inside useEffect that transform existing state.
  Refs: EX-03.
  Fail if: a second state field mirrors a transform of the first.
- [ ] **SD-03** Mutually exclusive conditions are modeled as one union status, not parallel booleans.
  Evidence: read the state shapes; name any status unions.
  Refs: EX-02; LAW-WEB-14.
  Fail if: `isLoading`, `isError`, `isSuccess` triples maintained by hand outside a query library.
- [ ] **SD-04** Invalid states are unrepresentable: discriminated unions or named status fields where combination logic existed.
  Evidence: point to the union or explain why plain state is sufficient.
  Refs: LAW-WEB-14; R-WEB-27..34.
  Fail if: a comment says "never set both of these".
- [ ] **SD-05** Form-like or transition-heavy state uses a reducer with typed actions when three or more fields change together.
  Evidence: reducer present with action union; or a note why useState suffices.
  Refs: EX-02.
  Fail if: six setters orchestrated in handlers by order-of-calls luck.
- [ ] **SD-06** Query keys include every dependency: resource, filters, pagination, tenant, and current user where relevant.
  Evidence: show the key construction for each new query.
  Refs: LAW-WEB-01, LAW-WEB-02; R-WEB-19..26; EX-06.
  Fail if: a key omits a filter the query function uses.
- [ ] **SD-07** Query keys are built by a key factory (hierarchical arrays), not string concatenation.
  Evidence: factory file named; string keys absent.
  Refs: EX-06.
  Fail if: `queryKey: ['orders-' + id]` style keys.
- [ ] **SD-08** Mutations invalidate or update the affected cache slices; no blanket `invalidateQueries()` without arguments.
  Evidence: show the invalidation scope per mutation.
  Refs: LAW-WEB-02; EX-06, EX-07.
  Fail if: `onSuccess: () => qc.invalidateQueries()`.
- [ ] **SD-09** Optimistic updates implement the full contract: cancelQueries, snapshot, rollback in onError, reconcile in onSettled.
  Evidence: read the mutation's three hooks; confirm all four moves.
  Refs: EX-07.
  Fail if: optimistic write with no snapshot or no rollback.
- [ ] **SD-10** Optimistic UI is reserved for low-stakes, high-frequency actions; money, destructive, and legal actions are pessimistic.
  Evidence: name the optimistic actions and their stakes rationale.
  Refs: EX-07 edge cases.
  Fail if: a payment or delete is optimistic.
- [ ] **SD-11** Every fetch path handles error, empty, and loading outcomes distinctly.
  Evidence: for each query in the diff, point to the three branches.
  Refs: R-WEB-19..26; CD-17.
  Fail if: `data?.map` with no else branch anywhere.
- [ ] **SD-12** Effects that fetch cancel in-flight requests on cleanup or re-run.
  Evidence: AbortController or query library confirmed for each effect fetch.
  Refs: EX-03.
  Fail if: two rapid query changes can interleave responses.
- [ ] **SD-13** Timers, subscriptions, and listeners added in effects are removed in cleanup.
  Evidence: read each effect's return statement.
  Refs: EX-04.
  Fail if: `addEventListener` with no matching `removeEventListener`.
- [ ] **SD-14** Session-scoped caches are cleared on logout or user switch.
  Evidence: name the clear call (queryClient removal or storage wipe) and its trigger.
  Refs: LAW-WEB-15; EX-06 `useClearUserData`.
  Fail if: user A's data reachable after user B signs in on the same tab.
- [ ] **SD-15** No server state is duplicated into context, localStorage, or a store library.
  Evidence: grep for cache-to-store copies; read any found.
  Refs: LAW-WEB-01.
  Fail if: a zustand store mirroring query results.
- [ ] **SD-16** URL state (filters, page, tab) lives in the URL, not component state, when it must survive reload or be shared.
  Evidence: searchParams usage or a note why component state is correct.
  Refs: WF-WEB-04; R-WEB-11..18.
  Fail if: a filter that vanishes on refresh and cannot be linked.
- [ ] **SD-17** localStorage/sessionStorage use is bounded to non-sensitive, user-scoped values with a versioned key.
  Evidence: list storage keys written in the diff.
  Refs: LAW-WEB-15.
  Fail if: tokens or PII in localStorage.
- [ ] **SD-18** Polling or refetch intervals stop when the tab is hidden and when the component unmounts.
  Evidence: interval setup read; visibility handling named.
  Refs: EX-04.
  Fail if: an interval that outlives its component.
- [ ] **SD-19** Race conditions in concurrent mutations are considered: version fields, per-item pending, or serialized queues where needed.
  Evidence: note the concurrency model per mutating feature.
  Refs: EX-07 edge cases.
  Fail if: two users editing the same record with last-write-wins silently.
- [ ] **SD-20** No state updates during render of another component (no "render phase" parent-child setState chains without the documented pattern).
  Evidence: grep for setState calls in render bodies.
  Refs: R-WEB-11..18.
  Fail if: a child setState called directly in a parent's render.
- [ ] **SD-21** Reducers and key factories are pure and unit-tested where they encode non-trivial logic.
  Evidence: test file names for the reducer/factory.
  Refs: TN gate; EX-02.
  Fail if: a 100-line reducer with no direct tests.
- [ ] **SD-22** Error recovery paths exist for failed mutations (retry affordance, message, or both).
  Evidence: read the mutation error branches in the UI.
  Refs: EX-07; CD-16.
  Fail if: a failed mutation leaves the UI silent.

### Method notes

- **The mirror grep.** Search changed files for `useState` assignments whose initial value comes from props, query data, or storage: this finds LAW-WEB-01 violations in seconds. Confirm each hit by reading it; some are legitimate form initialization.
- **The key audit.** For each `useQuery` in the diff, write the key on paper next to every variable the `queryFn` reads. Anything the function reads that the key omits is a stale-data bug waiting for the right filter combination.
- **The cancellation audit.** For each effect that starts a request, verify one of: an AbortController wired to cleanup, a query library call, or a written reason none is needed (fire-and-forget telemetry).
- **The logout trace.** Sign in as user A, produce cached data, sign out, sign in as user B in the same tab, and navigate to the same routes. Anything of user A visible is an SD-14 failure - run this once per feature that adds tenant-scoped data.

### Sign-off

| Field | Value |
| --- | --- |
| Gate result | P / F / P with waivers |
| Reviewed by | |
| Date | |
| Evidence links | |

## 5. Gate 4 - TypeScript

**Run when:** CI on every PR; author confirms the sampled items.
**Runner:** CI (mechanical checks) + author.
**Blocking:** CI failures block merge by branch protection, not by opinion.
**Typical duration:** 2 minutes of human time when CI is wired.

### Scope

Type-level correctness across the diff. CI carries the mechanical load; the human items are the ones no linter reliably catches: model quality and boundary honesty.

### Items

- [ ] **TS-01** `strict: true` is on and the diff adds no new suppressions (`@ts-ignore`, `@ts-expect-error` without a reason comment).
  Evidence: CI typecheck output; grep diff for suppression comments.
  Refs: R-WEB-27..34.
  Fail if: a suppression without a linked issue or explanation.
- [ ] **TS-02** No `any` in the diff, including `any[]`, `Promise<any>`, and inferred `any` from untyped libraries.
  Evidence: `npx tsc --noEmit` plus lint rule `no-explicit-any`; review untyped imports.
  Refs: R-WEB-27..34; EX-01.
  Fail if: `any` used "temporarily".
- [ ] **TS-03** Unknown external input is narrowed at the boundary with a schema parse (zod/valibot or equivalent) before use.
  Evidence: point to the parse for each new input source (API responses, URL params, forms).
  Refs: LAW-WEB-14; WF-WEB-09.
  Fail if: an API response is cast (`as User`) without validation.
- [ ] **TS-04** No non-null assertions (`!`) on values that can legitimately be absent.
  Evidence: grep diff for `!.` and `!;` patterns; review each.
  Refs: R-WEB-27..34.
  Fail if: `order!.customer!.name` chain anywhere.
- [ ] **TS-05** Unnecessary casts removed: no `as` except narrowing a genuinely wider type with a comment, and never `as unknown as X`.
  Evidence: list `as` occurrences in the diff with reasons.
  Refs: R-WEB-27..34.
  Fail if: `as unknown as` double casts.
- [ ] **TS-06** Domain concepts have named types (`UserId`, `OrderStatus`) instead of bare primitives at API boundaries.
  Evidence: read exported types in the diff.
  Refs: LAW-WEB-14.
  Fail if: `id: string` passed interchangeably between user and order contexts.
- [ ] **TS-07** Discriminated unions model variant state; switches are exhaustive (no default that swallows new members).
  Evidence: union types in the diff; switch statements checked for exhaustiveness.
  Refs: EX-01, EX-02; LAW-WEB-14.
  Fail if: a union with a `default: break` that hides a future variant.
- [ ] **TS-08** Generics used where a type relationship exists, not for decoration; no `extends any`.
  Evidence: read generic signatures in the diff.
  Refs: R-WEB-27..34.
  Fail if: `<T>` unused or unconstrained where a relationship was the point.
- [ ] **TS-09** Return types are explicit on exported functions and hooks.
  Evidence: read exports; spot-check inference.
  Refs: R-WEB-27..34.
  Fail if: an exported hook whose return type is an opaque inference accident.
- [ ] **TS-10** Component props types are exported and named (`Props` suffix or descriptive name) for reuse by callers and tests.
  Evidence: props type exports in the diff.
  Refs: EX-01.
  Fail if: inline anonymous props types on exported components.
- [ ] **TS-11** Enums vs unions follow the project convention; string literal unions preferred unless the team chose enums.
  Evidence: convention note or existing usage matched.
  Refs: project conventions.
  Fail if: numeric enums for wire values.
- [ ] **TS-12** Type-only imports use `import type` where the bundler could otherwise pull runtime code.
  Evidence: lint rule `consistent-type-imports` output.
  Refs: LAW-WEB-04.
  Fail if: value imports of types dragging server modules into client bundles.
- [ ] **TS-13** No `@types` packages missing for used libraries (no implicit-any modules).
  Evidence: tsc output clean; `npm ls @types/*` for new deps.
  Refs: R-WEB-27..34.
  Fail if: a new dependency imported without types.
- [ ] **TS-14** `unknown` used instead of `any` for genuinely unknown values (catch clauses, JSON.parse results), narrowed before use.
  Evidence: read catch blocks and parse sites in the diff.
  Refs: EX-02, EX-06.
  Fail if: `catch (err: any)`.
- [ ] **TS-15** Generic catch blocks re-throw or report unknown errors; they do not assume Error shape blindly.
  Evidence: read the diff's catch blocks.
  Refs: EX-08.
  Fail if: `err.message` accessed without narrowing.
- [ ] **TS-16** Configuration objects and API contracts have single-source-of-truth types shared between client and server where they are the same contract.
  Evidence: name the shared type file.
  Refs: WF-WEB-09.
  Fail if: the same payload shape hand-copied in two files.
- [ ] **TS-17** The diff introduces no new `// eslint-disable` lines without a same-line justification naming the pattern.
  Evidence: grep diff for eslint-disable.
  Refs: section 1 evidence standard.
  Fail if: bare disables.
- [ ] **TS-18** CI typecheck runs the same command locally (`tsc --noEmit`), and the diff passes both.
  Evidence: CI job link plus local command output.
  Refs: section 1 evidence standard.
  Fail if: CI green but local fails due to differing versions.

### Method notes

- **The boundary walk.** Trace one value of each new type from its entry point (network, storage, URL) to its use. Every hop must be typed; any hop that is `any`/cast is a finding.
- **The union read-aloud test.** For each union in the diff, read its members as sentences. If a member is meaningless ("status: error but also success"), the model is wrong.
- **Suppression budget.** Track the diff's suppressions; a feature with five `@ts-expect-error` lines is designing around the compiler, which LAW-WEB-14 calls design feedback ignored.

### Sign-off

| Field | Value |
| --- | --- |
| Gate result | P / F / P with waivers |
| Reviewed by | |
| Date | |
| Evidence links | |

## 6. Gate 5 - Form

**Run when:** any diff touching inputs, validation, server actions handling forms, or form state.
**Runner:** author; reviewer runs the keyboard path on one form.
**Blocking:** MUST items block merge.
**Typical duration:** 15 minutes including one manual pass.

### Scope

All forms in the changed surface: auth forms, settings panels, filters, checkout, inline editors. A "form" includes any input element the user can change.

### Items

- [ ] **FM-01** Every input has a programmatic label (`label`/`htmlFor`, `aria-label`, or legend) - placeholders are not labels.
  Evidence: read the form JSX; list label associations.
  Refs: R-WEB-35..40, R-WEB-49..54; EX-02.
  Fail if: placeholder-only input.
- [ ] **FM-02** Validation errors are linked to inputs via `aria-describedby` and `aria-invalid`.
  Evidence: read error rendering; confirm the ID wiring.
  Refs: EX-02.
  Fail if: an error text rendered with no association to its field.
- [ ] **FM-03** Error summary or focus management moves focus to the first invalid field on failed submit.
  Evidence: keyboard test note or code pointer.
  Refs: R-WEB-35..40.
  Fail if: submit fails silently with errors below the fold.
- [ ] **FM-04** Validation timing is deliberate: on-blur or on-submit for disruptive checks, not on every keystroke unless the UX demands it.
  Evidence: name the timing rule per form.
  Refs: EX-02 edge cases.
  Fail if: "Password must contain a digit" fires on the first typed character.
- [ ] **FM-05** Client and server validate the same rules; the server does not trust the client.
  Evidence: schema shared or duplicated deliberately with a note.
  Refs: LAW-WEB-15; WF-WEB-03, WF-WEB-09.
  Fail if: server accepts payloads the client would reject without re-validation.
- [ ] **FM-06** Double submit is impossible: submit disabled while pending or a guard on the submit handler.
  Evidence: read the submit branch.
  Refs: EX-02.
  Fail if: two rapid clicks create two records.
- [ ] **FM-07** Submit state is visible: pending label or spinner, and the button announces completion for screen readers where relevant.
  Evidence: read the pending render.
  Refs: EX-02, EX-07.
  Fail if: a frozen-looking button during a slow request.
- [ ] **FM-08** Server errors are displayed in context (field-level where field-level, form-level summary otherwise) with `role="alert"` or equivalent.
  Evidence: read the error render path.
  Refs: EX-02.
  Fail if: server error only in console.
- [ ] **FM-09** Success paths state what happened and what happens next (confirmation copy), and reset or navigate deliberately.
  Evidence: read the success branch.
  Refs: EX-02.
  Fail if: a successful submit that looks identical to failure.
- [ ] **FM-10** Unsaved-changes guard exists where users can lose meaningful input (route leave, dialog close).
  Evidence: point to the guard or note why not needed.
  Refs: EX-09.
  Fail if: a 20-field settings form lost by pressing Esc.
- [ ] **FM-11** Input types and keyboards are correct (`type="email"`, `inputMode`, `autocomplete` attributes).
  Evidence: read input attributes in the diff.
  Refs: R-WEB-35..40.
  Fail if: numeric field with `type="text"` and no `inputMode`.
- [ ] **FM-12** Fieldsets and legends group related controls (radio groups, checkbox clusters).
  Evidence: read group markup.
  Refs: R-WEB-49..54.
  Fail if: five radios announced without their group question.
- [ ] **FM-13** Required fields are marked accessibly (`required` or `aria-required` plus visible text), not by color alone.
  Evidence: read required markers.
  Refs: R-WEB-49..54.
  Fail if: red asterisk only.
- [ ] **FM-14** Disabled submit buttons explain why (tooltip, helper text) or remain enabled with validation on click.
  Evidence: read the disabled logic.
  Refs: EX-02.
  Fail if: a mysteriously dead button as the only "invalid form" signal.
- [ ] **FM-15** File inputs and uploads state constraints (size, type) before selection and handle rejection gracefully.
  Evidence: read the upload flow if present; else N/A.
  Refs: PF-15.
  Fail if: an upload that fails after a 30-second wait with "error".
- [ ] **FM-16** The form works end to end with JavaScript-loaded late and on slow 3G throttling (the HTML form contract holds).
  Evidence: throttled manual run note.
  Refs: LAW-WEB-06.
  Fail if: a form that cannot submit at all without JS when the platform supports a native path.

### Method notes

- **The keyboard run.** Tab through the form twice: once filling it correctly, once triggering errors. Every control reachable, every error perceivable, focus lands sensibly. Record browser and OS.
- **The two-click test.** Double-click submit on a slow throttle; assert exactly one record exists (or the UI prevents the second).
- **The schema diff.** Compare client validation and server validation rule lists. Any rule on one side only is a finding for FM-05.

### Sign-off

| Field | Value |
| --- | --- |
| Gate result | P / F / P with waivers |
| Reviewed by | |
| Date | |
| Evidence links | |

## 7. Gate 6 - Performance

**Run when:** CI budget checks on every PR; full gate before merging feature diffs; full field-data review before release.
**Runner:** CI (budgets) + author (lab measurements) + reviewer (confirms the budget diff).
**Blocking:** a red budget in CI blocks merge; a red Core Web Vitals lab number on the changed route blocks merge.
**Typical duration:** 30 minutes for a feature diff including one throttled run.

### Scope

The changed routes and every asset they load. Lab numbers from a production build (never dev mode); field numbers from the project's RUM pipeline where one exists.

### Method notes: how to measure each number

- **Environment rule.** All lab measurements run against a production build (`next build` output or the framework's equivalent), on a clean profile, with cache disabled for first-load checks. Dev-mode numbers are not evidence; they are routinely 3-10x off.
- **LCP (Largest Contentful Paint).** Lab: Lighthouse (via Chrome DevTools or Lighthouse CI) on the changed route, mobile emulation, report the LCP value and the element. Field: `web-vitals` library reporting to the project's analytics (`import { onLCP } from 'web-vitals'`), or CrUX data for high-traffic routes. Threshold: 2.5 s good, 4.0 s poor (75th percentile for field data).
- **INP (Interaction to Next Paint).** Lab: Chrome DevTools Performance panel - record an interaction-heavy flow (open the heaviest menu, filter the table, type in the search), read the longest input delay plus render time; Lighthouse reports TBT (Total Blocking Time) as the lab proxy. Field: `web-vitals` `onINP` with attribution builds (`web-vitals/attribution`) to name the offending interaction. Threshold: 200 ms good, 500 ms poor (75th percentile field).
- **CLS (Cumulative Layout Shift).** Lab: Lighthouse CLS score plus the Layout Shift regions table in DevTools Performance panel. Field: `onCLS` from `web-vitals`. Threshold: 0.1 good, 0.25 poor. The dominant fix per LAW-WEB-10 is reserving space: width/height on media, fixed slots for embeds, skeletons matching final layout.
- **Bundle budget in CI.** Configured with `size-limit` (or the framework's analyzer action): the config lists per-route or per-entry budgets; CI fails when the budget is exceeded. The PR must contain the before/after table from the budget job. First-load JS budget defaults: 100 KB gzip per route hard ceiling, 200 KB total route JS unless the team documents a higher budget for a heavy route.
- **Throttled run.** One manual run per feature on "Fast 4G" (or 3G for first-visit checks) with CPU throttling at 4x: note when the shell paints, when content is interactive, and anything that jumps. This catches the perceived-latency issues (LAW-WEB-11) that scores alone hide.
- **Recording results.** Paste the Lighthouse JSON summary line (scores + LCP/TBT/CLS), the size-limit table, and the throttled-run notes into the PR. Screenshots of the DevTools trace are acceptable evidence for INP work.

### Items

- [ ] **PM-01** The changed route's bundle delta is within the configured budget; the CI size-limit job is green.
  Evidence: size-limit table before/after in the PR.
  Refs: LAW-WEB-04; R-WEB-41..48.
  Fail if: budget exceeded and the PR asks "can we bump the budget" without an argument.
- [ ] **PM-02** No new runtime dependency ships without a size justification recorded in pre-flight (PF-13).
  Evidence: dependency list with gzip sizes.
  Refs: LAW-WEB-04.
  Fail if: a 40 KB library for a 2 KB function.
- [ ] **PM-03** Heavy client components are code-split (`next/dynamic`, lazy import) where they are below the fold or behind interaction.
  Evidence: bundle analysis showing the split; interaction loads the chunk.
  Refs: LAW-WEB-04; EX-11.
  Fail if: a chart library bundled into the initial route payload for a widget the user must click to see.
- [ ] **PM-04** Images use the framework's image component or explicit `width`/`height`, responsive `sizes`, and lazy loading below the fold.
  Evidence: read changed image markup; verify no layout-shifted `<img>` without dimensions.
  Refs: LAW-WEB-10; R-WEB-41..48; WF-WEB-07.
  Fail if: a hero image without dimensions pushing content down.
- [ ] **PM-05** Fonts are self-hosted or `font-display` is non-blocking; fallback metrics reduce shift (`size-adjust` or framework font optimization).
  Evidence: font setup note; FOIT/FOUT behavior observed on throttle.
  Refs: LAW-WEB-10; performance gate history.
  Fail if: invisible text for 2+ seconds on first visit.
- [ ] **PM-06** LCP on the changed route is 2.5 s or better on mobile emulation, and the LCP element is named.
  Evidence: Lighthouse summary line; element name.
  Refs: method notes above; LAW-WEB-11.
  Fail if: LCP over 4 s with no mitigation plan.
- [ ] **PM-07** The longest interaction (INP proxy) on the changed route's primary flow is under ~200 ms in the profiled trace, or the offender is identified with a fix plan.
  Evidence: DevTools trace screenshot or attribution output.
  Refs: method notes above.
  Fail if: a visible multi-hundred-ms freeze on typing or filtering.
- [ ] **PM-08** CLS on the changed route is 0.1 or better; no shift from late-loading media, embeds, or fonts.
  Evidence: Lighthouse CLS plus the shift regions table.
  Refs: LAW-WEB-10.
  Fail if: content jumps as ads, images, or banners arrive.
- [ ] **PM-09** Third-party scripts are audited: loaded with strategy (async, defer, facades), and none load on first paint unless essential.
  Evidence: third-party inventory for the changed routes.
  Refs: R-WEB-41..48.
  Fail if: a marketing tag synchronously blocking parse on a landing route.
- [ ] **PM-10** Data fetching avoids request waterfalls: parallel starts where independent (see EX-12), server-side batching where the framework provides it.
  Evidence: read the fetch sequence in changed server components.
  Refs: EX-12; LAW-WEB-11.
  Fail if: three serial awaits gating the first paint.
- [ ] **PM-11** Caching contracts are explicit: each route's data is static, ISR, or dynamic by decision, not by accident.
  Evidence: route config notes (`revalidate`, cache options).
  Refs: WF-WEB-01; R-WEB-19..26.
  Fail if: a mostly-static page fully dynamic because one widget awaited.
- [ ] **PM-12** List rendering is bounded: virtualization or pagination for lists over ~200 rows in the changed surface.
  Evidence: list implementation note.
  Refs: R-WEB-41..48.
  Fail if: a 5,000-row table rendering all rows.
- [ ] **PM-13** Re-render hotspots checked: no component re-renders per keystroke with expensive children un-memoized where measurement showed cost.
  Evidence: React Profiler trace for the main interactive flow, or a note why none was needed.
  Refs: LAW-WEB-13; EX-05.
  Fail if: profiler shows a table re-rendering per character typed.
- [ ] **PM-14** Animations run on transform/opacity only; layout-triggering properties are not animated.
  Evidence: read changed animation CSS/JS.
  Refs: LAW-WEB-05.
  Fail if: animating `top`/`left`/`width` on a hot path.
- [ ] **PM-15** No forced synchronous layout in hot paths (read-after-write of layout properties in loops).
  Evidence: grep diff for interleaved offset/scroll reads and writes.
  Refs: LAW-WEB-05.
  Fail if: a resize handler that reads `offsetHeight` per element per frame.
- [ ] **PM-16** Route-level preloading is used for likely next navigations (`next/link` prefetch defaults or equivalent).
  Evidence: link usage in changed navigation.
  Refs: LAW-WEB-11.
  Fail if: custom navigation bypassing prefetch without reason.
- [ ] **PM-17** API responses serving the changed routes are within the route's data budget (payload size sane, fields pruned).
  Evidence: network trace of the primary query.
  Refs: R-WEB-41..48; WF-WEB-09.
  Fail if: a 2 MB JSON response for a 50-row table.
- [ ] **PM-18** Static assets are content-hashed and cacheable; the deploy does not bust HTML caching unnecessarily.
  Evidence: build output filenames; cache headers note.
  Refs: PR-031 in production controls.
  Fail if: HTML served with immutable caching or assets without hashes.
- [ ] **PM-19** The throttled manual run was performed and its observations recorded.
  Evidence: throttle notes in the PR (shell paint time, interaction readiness, observed jank).
  Refs: method notes above; LAW-WEB-11.
  Fail if: nobody ran the page like a user with bad Wi-Fi.
- [ ] **PM-20** Field data (if RUM exists) reviewed for the changed routes over the previous week; regressions attributed.
  Evidence: RUM dashboard link or "no RUM yet" note with PF-12 telemetry plan.
  Refs: method notes above.
  Fail if: RUM exists and shows the route regressed with no comment.
- [ ] **PM-21** No metrics are gathered in dev mode and reported as evidence; every number in this gate is from a production build.
  Evidence: build command recorded alongside the numbers.
  Refs: method notes above.
  Fail if: Lighthouse run against `next dev`.
- [ ] **PM-22** Performance work is measurement-driven: any optimization in the diff cites the number it improves.
  Evidence: before/after pair per optimization.
  Refs: skill standard "Measure before optimizing".
  Fail if: speculative `memo` everywhere with no trace.

### Sign-off

| Field | Value |
| --- | --- |
| Gate result | P / F / P with waivers |
| LCP (lab) | |
| INP / TBT (lab) | |
| CLS (lab) | |
| Route JS delta | |
| Reviewed by | |
| Date | |
| Evidence links | |

## 8. Gate 7 - Accessibility

**Run when:** every UI diff before merge; full sweep before each release.
**Runner:** author performs items 1-4; reviewer spot-checks; automated axe run in CI.
**Blocking:** MUST items block merge.
**Typical duration:** 25 minutes for a feature diff including one keyboard and one screen-reader pass.

### Scope

All interactive elements, landmarks, and media in the changed surface. The gate covers four verification families required by the knowledge base: keyboard path, computed contrast, screen-reader spot check, and zoom/reflow.

### Method notes: how to verify each family

- **Keyboard path (AX family 1).** Unplug the mouse equivalent: run the changed flow with keyboard only. Verify: every interactive element is reachable (no `tabindex` traps or skips), focus is visible at all times (never removed without replacement), `Enter`/`Space` activate what a click activates, `Esc` closes overlays (EX-09), arrow keys work in composite widgets (EX-10), and focus moves logically into and out of dialogs. Record browser + OS. Evidence: a short written path log ("Tab order: nav -> search -> table; Enter opens row menu; Esc closes").
- **Computed contrast (AX family 2).** Do not trust design-tool swatches: contrast is checked against **computed** colors after theme, opacity, and overlays. Tooling: axe DevTools or the browser's built-in contrast checker in the inspector (Firefox) / DevTools color picker contrast line (Chrome); for dynamic states, sample the rendered style with `getComputedStyle(el).color` and compute the ratio (the WCAG formula: (L1 + 0.05) / (L2 + 0.05)). Thresholds: 4.5:1 normal text, 3:1 large text (18.66px bold or 24px) and UI borders/icons. Evidence: list checked pairs with ratios; screenshots for failures.
- **Screen-reader spot check (AX family 3).** One screen reader, ten minutes, the changed flow: VoiceOver (macOS, Cmd+F5) or NVDA (Windows) or Orca (Linux). Verify: page title and landmarks announce correctly; interactive elements have accessible names; state changes (`aria-expanded`, `aria-selected`, errors via live regions) are announced; images have meaningful alt or are marked decorative; form fields announce label + error together (FM-02). Evidence: notes on what was heard, per region; a recording is gold-standard evidence.
- **Zoom and reflow (AX family 4).** Zoom the page to 200 percent (browser zoom) and verify: no content or function lost, no horizontal scrolling for text content, layouts reflow to a single column where designed. Then at 320 px viewport width (WCAG 1.4.10 reflow) verify the same. Evidence: two screenshots (200 percent desktop, 320 px mobile) of the changed screen.
- **Automated layer.** `axe` (via `@axe-core/react` in dev or `axe-playwright` in CI) catches the mechanical half: missing labels, roles, contrast, ARIA misuse. It catches none of the judgment half - which is why the four manual families above are not optional.

### Items

- [ ] **AX-01** The changed flow was completed with keyboard only; the path log is recorded.
  Evidence: written tab-order and activation log with browser/OS.
  Refs: LAW-WEB-09; R-WEB-49..54.
  Fail if: any control unreachable, or focus invisible at any point.
- [ ] **AX-02** Focus indicators are visible on all changed interactive elements (never `outline: none` without a replacement).
  Evidence: read changed CSS; keyboard screenshot.
  Refs: R-WEB-49..54.
  Fail if: a custom control removing the outline and adding nothing.
- [ ] **AX-03** Tab order follows the visual and logical order; no positive `tabindex` values.
  Evidence: grep diff for `tabindex`; positive values explained or removed.
  Refs: R-WEB-49..54.
  Fail if: `tabindex="3"` choreography.
- [ ] **AX-04** Overlays implement the dialog contract: focus in on open, trapped while open, restored on close, Esc closes (EX-09).
  Evidence: keyboard path log covering open, operate, close; code pointer.
  Refs: EX-09.
  Fail if: focus stays behind the modal after open.
- [ ] **AX-05** Composite widgets (combobox, listbox, tabs, menus) implement their ARIA pattern including keyboard map (EX-10).
  Evidence: pattern checklist per widget; keyboard log covering arrows/Enter/Esc.
  Refs: EX-10.
  Fail if: a dropdown reachable only by mouse.
- [ ] **AX-06** Every image has `alt` (meaningful text, or `alt=""` for decorative); complex images have longer descriptions where needed.
  Evidence: read changed image markup.
  Refs: R-WEB-49..54.
  Fail if: `alt="image"` or a filename as alt.
- [ ] **AX-07** Icon-only buttons have accessible names (`aria-label` or visually hidden text).
  Evidence: read changed icon buttons.
  Refs: R-WEB-49..54.
  Fail if: a bare X icon button announced as "button".
- [ ] **AX-08** Computed contrast passes for all changed text and UI borders: 4.5:1 normal text, 3:1 large text and UI.
  Evidence: ratio list for the changed palette pairs, computed from rendered styles.
  Refs: method notes; LAW-WEB-09.
  Fail if: gray-on-gray placeholder text below 4.5:1.
- [ ] **AX-09** Contrast is verified in every state the user sees: hover, focus, disabled, and error, not just default.
  Evidence: per-state samples noted.
  Refs: method notes.
  Fail if: a disabled state at 1.8:1 that is also the only invalid-form signal (see FM-14).
- [ ] **AX-10** Information is never conveyed by color alone (error states have text or icons; chart series have labels or patterns).
  Evidence: read changed status UI.
  Refs: R-WEB-49..54.
  Fail if: "the red fields are wrong" as the only signal.
- [ ] **AX-11** A screen-reader spot check was run on the changed flow and the announcements recorded.
  Evidence: notes per region (names heard, states announced); recorder file if available.
  Refs: method notes; EX-09, EX-10.
  Fail if: the check skipped because "axe passed".
- [ ] **AX-12** Landmarks and headings are correct in changed regions: one `h1` per page, logical heading levels, regions in landmarks.
  Evidence: heading outline screenshot or document outline dump.
  Refs: R-WEB-49..54.
  Fail if: headings chosen for font size.
- [ ] **AX-13** Live regions announce async results (search counts, form errors, toasts) politely without hijacking focus.
  Evidence: `role="status"`/`aria-live` usage in the diff; screen-reader notes.
  Refs: EX-10; FM-08.
  Fail if: a toast that screen readers never hear.
- [ ] **AX-14** Zoom to 200 percent loses no content or function; the changed screen's screenshot at 200 percent is attached.
  Evidence: screenshot; notes on any reflow compromises.
  Refs: method notes; LAW-WEB-10.
  Fail if: text clipped or controls overlapping at 200 percent.
- [ ] **AX-15** At 320 px viewport the changed screen reflows without horizontal scrolling of text content.
  Evidence: screenshot at 320 px.
  Refs: method notes; WCAG 1.4.10.
  Fail if: a fixed-width table row forcing sideways scroll for paragraphs.
- [ ] **AX-16** Motion respects preferences: `prefers-reduced-motion` disables non-essential animation in changed code.
  Evidence: media query usage; manual toggle test note.
  Refs: R-WEB-49..54.
  Fail if: a parallax hero that cannot be stopped.
- [ ] **AX-17** Touch targets are at least 24x24 px (ideally 44x44) on the changed surface.
  Evidence: measure the smallest changed control.
  Refs: R-WEB-49..54.
  Fail if: an 18 px icon checkbox.
- [ ] **AX-18** The automated axe run is green on the changed routes (CI or dev overlay), with zero critical/serious issues.
  Evidence: axe output link; every found issue either fixed or waived with reason.
  Refs: method notes.
  Fail if: axe criticals marked as "known issues" indefinitely.
- [ ] **AX-19** Language attributes correct: `lang` on the document, `lang` switches for changed foreign-language content.
  Evidence: read the changed markup.
  Refs: R-WEB-49..54.
  Fail if: a French quote read in an English voice with no `lang`.
- [ ] **AX-20** Page titles are unique and descriptive for changed routes (see also SE gate).
  Evidence: title strings listed.
  Refs: R-WEB-49..54; SE-02.
  Fail if: every page titled the app name.
- [ ] **AX-21** Skip navigation exists and works for changed page shells.
  Evidence: keyboard log noting the skip link.
  Refs: R-WEB-49..54.
  Fail if: 40 nav links before the main content with no skip.
- [ ] **AX-22** Timeouts and auto-refreshing content are announced and controllable where present in the diff.
  Evidence: session/dialog timers read; or N/A.
  Refs: R-WEB-49..54.
  Fail if: a session modal that vanishes silently mid-task.

### Sign-off

| Field | Value |
| --- | --- |
| Gate result | P / F / P with waivers |
| Keyboard path (browser/OS) | |
| Screen reader used | |
| Axe result | |
| Contrast pairs checked | |
| Zoom/reflow screenshots | |
| Reviewed by | |
| Date | |
| Evidence links | |

## 9. Gate 8 - Testing

**Run when:** CI on every PR; author confirms behavior coverage.
**Runner:** CI + reviewer.
**Blocking:** failing CI blocks; a MUST gap (no test for a stated acceptance criterion) blocks.
**Typical duration:** 10 minutes when CI is wired.

### Scope

Automated coverage of the changed behavior across the project's pyramid: unit (pure logic), integration (component + interaction), end-to-end (route-level flows). The gate enforces the knowledge base standard: test behavior, not implementation.

### Method notes

- **The behavior question.** For each test in the diff, ask: does it survive a refactor that keeps behavior identical? A test asserting component internals (state variable names, effect call counts, class names) fails this question; a test asserting rendered output, user-visible state transitions, or network contract passes it.
- **User-facing queries.** Component tests query by role, label, and text (`getByRole('button', { name: 'Add to cart' })`), not by test-id when a role exists. Test IDs are the fallback for visual containers, not the primary accessor.
- **The pyramid split.** Reducers, key factories, validators, and formatters: unit tests (pure, fast). Components with interaction: integration tests with `@testing-library/react`. Route flows (form submit, filter, auth): one end-to-end test per critical flow in Playwright - not per widget.
- **Async discipline.** All tests use the async utilities (`findBy`, `waitFor`); no arbitrary sleeps. A `waitFor` timeout is a bug signal, not something to raise to 30 seconds.

### Items

- [ ] **TN-01** Each acceptance criterion from pre-flight (PF-14) maps to at least one automated test.
  Evidence: criterion-to-test table in the PR.
  Refs: PF-14; R-WEB-55..60.
  Fail if: a criterion verified only by "I tried it".
- [ ] **TN-02** Tests assert observable behavior (rendered output, state transitions, network contracts), not implementation details.
  Evidence: sample two tests and explain what user-visible behavior each protects.
  Refs: R-WEB-55..60; method notes.
  Fail if: `expect(component.state.counter).toBe(3)` style assertions.
- [ ] **TN-03** Component tests query by role/label/text where such semantics exist.
  Evidence: read the changed test files.
  Refs: method notes; EX-09, EX-10.
  Fail if: everything by `data-testid` while real roles exist.
- [ ] **TN-04** Pure logic extracted this diff (reducers, validators, key factories) has direct unit tests.
  Evidence: test file names and key cases.
  Refs: EX-02, EX-06.
  Fail if: a 100-line reducer tested only through UI.
- [ ] **TN-05** Loading, error, and empty states of changed data regions are covered by tests, not just the loaded state.
  Evidence: test names per state.
  Refs: SD-11; EX-06.
  Fail if: only the happy path exists.
- [ ] **TN-06** Mutation error paths are tested: mocked failure produces the documented UI outcome (rollback, message, retry).
  Evidence: test names for failure branches.
  Refs: EX-07, EX-08.
  Fail if: optimistic rollback untested.
- [ ] **TN-07** One end-to-end test covers each critical changed flow (submit, filter, auth, checkout).
  Evidence: Playwright (or equivalent) spec names; CI run link.
  Refs: R-WEB-55..60.
  Fail if: zero e2e for a checkout change.
- [ ] **TN-08** The e2e suite is hermetic: no dependence on external live services, ordering, or shared mutable state.
  Evidence: CI stability (flaky rate); fixtures/mocks noted.
  Refs: R-WEB-55..60.
  Fail if: tests pass only in one specific order.
- [ ] **TN-09** No arbitrary sleeps; async assertions use `findBy`/`waitFor` semantics.
  Evidence: grep diff for `sleep(`/`setTimeout` in tests.
  Refs: method notes.
  Fail if: `await new Promise(r => setTimeout(r, 3000))` in a test.
- [ ] **TN-10** Tests for accessibility-critical interactions cover the keyboard path where feasible (focus movement, Esc handling).
  Evidence: test names (e.g., dialog Esc test).
  Refs: EX-09; AX-04.
  Fail if: the dialog trap tested only manually, forever.
- [ ] **TN-11** Snapshot tests, if any, are few and deliberate (design tokens, serialization formats) - not whole-component output dumps.
  Evidence: count snapshot files; rationale.
  Refs: R-WEB-55..60.
  Fail if: a 400-line component snapshot updated blindly in the same PR.
- [ ] **TN-12** Coverage of the changed code is reported and discussed (not a global percentage ritual).
  Evidence: coverage diff for changed files.
  Refs: R-WEB-55..60.
  Fail if: new branches at 0 percent with no comment.
- [ ] **TN-13** Test names state behavior ("shows rollback message when toggle fails"), not methods.
  Evidence: read the changed test names.
  Refs: method notes.
  Fail if: `test('handleSubmit')`.
- [ ] **TN-14** Flaky tests in the changed area are fixed or quarantined with an owner and date - never ignored.
  Evidence: quarantine list state.
  Refs: R-WEB-55..60.
  Fail if: `it.only`/skips left to dodge failures.
- [ ] **TN-15** The diff does not delete or weaken tests to make CI green.
  Evidence: diff review of deleted tests with justification per deletion.
  Refs: R-WEB-55..60.
  Fail if: silent test removal in a feature PR.
- [ ] **TN-16** Visual regression checks exist for changed high-risk UI (design-system components) where the project uses them.
  Evidence: visual diff report; or N/A with note.
  Refs: R-WEB-55..60.
  Fail if: a redesigned nav shipped with pixel diffs nobody reviewed.

### Sign-off

| Field | Value |
| --- | --- |
| Gate result | P / F / P with waivers |
| CI run link | |
| New tests | |
| Deleted/weakened tests | |
| Reviewed by | |
| Date | |
| Evidence links | |

## 10. Gate 9 - SEO and metadata

**Run when:** route diffs before merge; full sweep before release.
**Runner:** author.
**Blocking:** MUST items block merge on public routes; internal tools can waive with a note.
**Typical duration:** 10 minutes.

### Scope

Everything crawlers and link-preview consumers see: titles, descriptions, canonical URLs, structured data, sitemap, robots, redirects, and the rendered HTML of changed routes.

### Method notes

- **Verify against the production build.** Metadata bugs live in builds, not dev: run `next start` (or equivalent) against the built output and `curl -s <url> | head` (or view-source) to confirm the final HTML contains the intended title, description, canonical, and og tags.
- **The crawler check.** Confirm changed content is present in the rendered HTML for content that must be indexed. Streaming and client-only content: view-source is the first check; the rendered DOM (via the URL inspection tools or an HTML-dumping fetch) is the second.
- **Link integrity.** For changed routes, list inbound internal links updated, redirects added for moved paths (`301` for permanent), and the sitemap entry added or removed.

### Items

- [ ] **SE-01** Each changed public route has a unique, descriptive title (template + specific part).
  Evidence: title list per route.
  Refs: R-WEB-41..48 metadata rules; WF-WEB-01.
  Fail if: duplicated titles across routes.
- [ ] **SE-02** Each changed public route has a meta description written for humans (not truncated template output).
  Evidence: description text per route.
  Refs: same.
  Fail if: a 300-character cut-off description.
- [ ] **SE-03** Canonical URLs are set and correct (no self-canonical conflicts, no parameter pollution in canonicals).
  Evidence: canonical per route; parameter handling note.
  Refs: same.
  Fail if: canonical pointing at a redirect.
- [ ] **SE-04** Open Graph and Twitter card metadata present for shareable routes.
  Evidence: og:title/og:image presence in built HTML.
  Refs: same.
  Fail if: a link preview rendering with a generic logo.
- [ ] **SE-05** Structured data (JSON-LD) present where the route type expects it (product, article, breadcrumb), and validates in the rich-results checker.
  Evidence: validator output link.
  Refs: same.
  Fail if: product page with no product schema.
- [ ] **SE-06** Heading structure is crawler-meaningful: one h1, logical nesting (overlaps AX-12).
  Evidence: heading outline.
  Refs: AX-12.
  Fail if: h1 missing on a landing route.
- [ ] **SE-07** Load-bearing content is in the server-rendered HTML for routes that must be indexed.
  Evidence: view-source or rendered-DOM check for key content.
  Refs: LAW-WEB-06; EX-11, EX-12.
  Fail if: a product description only rendered after a client effect.
- [ ] **SE-08** The sitemap includes added routes and excludes removed ones; lastmod is honest.
  Evidence: sitemap diff.
  Refs: same.
  Fail if: sitemap listing 404s.
- [ ] **SE-09** robots.txt and per-page robots directives correct (no accidental `noindex` on public routes, no accidental indexing of admin routes).
  Evidence: robots directives per changed route.
  Refs: same.
  Fail if: a staging page left indexable in production.
- [ ] **SE-10** Moved or removed routes have 301 redirects to the nearest equivalent; no chains longer than one hop.
  Evidence: redirect table.
  Refs: same.
  Fail if: a deleted product URL returning 404 with no redirect.
- [ ] **SE-11** Internal links to changed routes updated (no orphaned new pages).
  Evidence: link audit for the new paths.
  Refs: same.
  Fail if: a new landing page linked from nowhere.
- [ ] **SE-12** Pagination and filtered views handle crawler signals (rel canonical per page, no infinite filter URL space crawlable).
  Evidence: URL space note for changed list routes.
  Refs: WF-WEB-04.
  Fail if: a filter combination space of 10^6 URLs all indexable.
- [ ] **SE-13** hreflang present where the change ships localized alternates.
  Evidence: hreflang set or N/A.
  Refs: PF-09.
  Fail if: localized pages with no alternate signals.
- [ ] **SE-14** The production build was checked, not dev: metadata evidence comes from built output.
  Evidence: build command recorded with the checks.
  Refs: method notes.
  Fail if: evidence gathered from `next dev` where metadata differs.

### Sign-off

| Field | Value |
| --- | --- |
| Gate result | P / F / P with waivers |
| Routes checked | |
| Reviewed by | |
| Date | |
| Evidence links | |

## 11. Gate 10 - Production readiness

**Run when:** before deploy of the change.
**Runner:** author + reviewer + on-call (for anything touching data or infra).
**Blocking:** any `[F]` blocks deploy; waivers require the on-call's initials.
**Typical duration:** 20 minutes for a feature release.

### Scope

The handoff between "merged" and "safe in production": configuration, observability, rollout, rollback, and the operational controls that take over after deploy (`../checklists/web-production-controls.md`).

### Items

- [ ] **RD-01** Environment configuration for the change is complete in all target environments (no missing env vars; no `NEXT_PUBLIC_` secrets).
  Evidence: env var list per environment; deployment config diff.
  Refs: LAW-WEB-15.
  Fail if: a secret shipped in a client-visible variable.
- [ ] **RD-02** Database or data-model changes ship in the documented order (schema first, code second) with a tested migration path.
  Evidence: migration files and their test run.
  Refs: collestro-build standards.
  Fail if: code deploying before its schema.
- [ ] **RD-03** Feature flags for the change exist and default to the documented state per environment.
  Evidence: flag list with defaults.
  Refs: PF-11.
  Fail if: a flag defaulting to on in staging and undocumented in prod.
- [ ] **RD-04** Rollback plan tested or rehearsed: reverting the deploy returns the system to the previous working state (including schema compatibility).
  Evidence: rollback steps written; schema backward-compatibility note.
  Refs: PF-11.
  Fail if: rollback requires a manual data fix nobody has scripted.
- [ ] **RD-05** Telemetry events/metrics for the change are deployed and visible on the dashboard.
  Evidence: dashboard link with the new series.
  Refs: PF-12.
  Fail if: events fired but no dashboard shows them.
- [ ] **RD-06** Alert thresholds reviewed for the changed routes (error rate, latency, CWV field data).
  Evidence: alert config diff or "existing alerts cover it" note.
  Refs: PR-031..090 operational controls.
  Fail if: a new route invisible to all alerts.
- [ ] **RD-07** Error tracking shows the change's known errors, not new noise (error boundaries report, no unhandled rejections).
  Evidence: error tracker search for the change's deploy.
  Refs: EX-08.
  Fail if: a spike of unhandled promise rejections from the new code.
- [ ] **RD-08** The change's API surface (new routes/actions) is documented and the error contract stated.
  Evidence: link to API doc or WF-WEB-09 output.
  Refs: WF-WEB-09.
  Fail if: consumers discover the error contract from production 500s.
- [ ] **RD-09** Rate limiting and abuse controls exist for new public endpoints.
  Evidence: limiter config for each new route.
  Refs: LAW-WEB-15; PR-031..090.
  Fail if: a public POST endpoint with no throttle.
- [ ] **RD-10** Cache invalidation on deploy verified: users get new assets promptly (hashed assets, HTML cache TTL sane).
  Evidence: deploy notes on cache strategy; post-deploy check.
  Refs: PR-031.
  Fail if: users stuck on a stale JS bundle after deploy.
- [ ] **RD-11** The staged (or canary) deploy was smoke-tested: core flows pass, CWV field proxy sane.
  Evidence: smoke test checklist output.
  Refs: PM gate; TN-07.
  Fail if: first human contact with the build is production.
- [ ] **RD-12** Accessibility release sweep done for the release's UI changes (AX gate across the release, not just per PR).
  Evidence: release-level AX results.
  Refs: AX gate.
  Fail if: three merged PRs each deferring the sweep to each other.
- [ ] **RD-13** SEO release sweep done for release route changes (SE gate across the release).
  Evidence: release-level SE results.
  Refs: SE gate.
  Fail if: a released route with a broken canonical found by search console later.
- [ ] **RD-14** Performance field data baseline recorded for the release day (to compare after).
  Evidence: RUM snapshot or CWV dashboard link.
  Refs: PM gate.
  Fail if: a CWV regression discovered two weeks later with no baseline to blame.
- [ ] **RD-15** Communication prepared: changelog entry, stakeholder note, and support talking points for user-visible changes.
  Evidence: links to each.
  Refs: team process.
  Fail if: support learns about the redesign from tickets.
- [ ] **RD-16** Ownership recorded: who owns the change, who is called when it breaks, where the runbook lives.
  Evidence: CODEOWNERS or team doc entry.
  Refs: production controls file.
  Fail if: an unowned subsystem.
- [ ] **RD-17** The knowledge base was updated where this change established a new pattern (example, FAQ entry, rule proposal).
  Evidence: link to the KB change or "none needed" note.
  Refs: this file, section 13.
  Fail if: the fifth occurrence of a pattern with no KB entry.
- [ ] **RD-18** Post-deploy verification scheduled: who checks telemetry at +1 hour and +1 day.
  Evidence: names and times in the deploy doc.
  Refs: PF-12, RD-05.
  Fail if: nobody watches the deploy.
- [ ] **RD-19** Security items closed: PF-15 inputs sanitized, dependencies audited (`npm audit` clean or findings triaged), secrets scanned in the diff.
  Evidence: audit output; secret-scan run.
  Refs: collestro-secure Security Gate.
  Fail if: a flagged finding marked "will fix next sprint" without a ticket.
- [ ] **RD-20** Legal/compliance items for the change checked where applicable (consent for new tracking, data retention for new stored fields).
  Evidence: checklist with owner sign-off or N/A.
  Refs: collestro-secure.
  Fail if: a new tracking pixel shipped without a consent-path check.

### Sign-off

| Field | Value |
| --- | --- |
| Gate result | P / F / P with waivers |
| On-call initials | |
| Deploy window | |
| Post-deploy checker | |
| Reviewed by | |
| Date | |
| Evidence links | |

## 12. Gate summary card

The card below is the one-page version for print or terminal. It is not a substitute for the gates: it is the memory jog that tells you which gate to open. Each line is a gate's non-negotiable core; the full item lists live in the gate sections.

```
GATE 1  PRE-FLIGHT            workflow named | scope statement | states designed | budget named | rollback named
GATE 2  COMPONENT DESIGN      one job per component | typed props | no flag soup | boundaries minimal | regions guarded
GATE 3  STATE AND DATA        state local | no server-state mirrors | complete keys | targeted invalidation | rollback contract
GATE 4  TYPESCRIPT            strict on | no any | unknown narrowed | no bare non-null | no unexplained casts
GATE 5  FORM                  labels wired | errors linked + announced | double-submit blocked | server validates too
GATE 6  PERFORMANCE           budget green in CI | LCP <= 2.5s | INP proxy sane | CLS <= 0.1 | throttled run done
GATE 7  ACCESSIBILITY         keyboard path logged | contrast computed | SR spot check | 200% + 320px reflow | axe green
GATE 8  TESTING               criteria -> tests | behavior not internals | failure paths covered | e2e for critical flows
GATE 9  SEO + METADATA        unique titles | descriptions | canonical | og tags | sitemap + robots correct | redirects
GATE 10 PRODUCTION READINESS  env complete | rollback tested | telemetry visible | smoke tested | post-deploy watcher
```

Per-gate pocket lists, for printing on the back of the card:

**Gate 1 - Pre-flight (16 items, 5 minutes).** The five that catch the most rework: (1) the change maps to a named workflow; (2) the scope statement lists files, routes, flows; (3) loading/empty/error states exist in the design; (4) a performance budget line exists; (5) a rollback story exists. The other eleven are quick confirmations - do not skip them, but if any of the five fails, stop and re-plan before writing code.

**Gate 2 - Component design (22 items, 15 minutes).** The five: (1) one job per component; (2) props typed, no `any`; (3) no three-plus orthogonal booleans switching structure; (4) `'use client'` at leaves only; (5) error boundaries per region with reset. Everything else is hygiene that this gate's method notes verify in one reading of the diff.

**Gate 3 - State and data (22 items, 15 minutes).** The five: (1) no server state mirrored into `useState`; (2) query keys contain every dependency including tenant and user; (3) invalidation is scoped by key family, never blanket; (4) optimistic writes have the four-move contract; (5) session-scoped caches clear on logout. Run the mirror grep and the key audit from the method notes; they find 90 percent of state bugs.

**Gate 4 - TypeScript (18 items, mostly CI).** The five: (1) `strict: true` and clean; (2) zero `any`; (3) unknown input narrowed by schema parse at the boundary; (4) no unjustified suppressions; (5) domain types named at API boundaries. The human time is the boundary walk, not the lint pass.

**Gate 5 - Form (16 items, 15 minutes).** The five: (1) labels wired programmatically; (2) errors linked via `aria-describedby` and announced; (3) double submit impossible; (4) server re-validates everything; (5) success and failure states both visible and distinct. The keyboard run is the method that verifies all five in one pass.

**Gate 6 - Performance (22 items, 30 minutes).** The five: (1) CI bundle budget green with the before/after table; (2) LCP at or under 2.5 s on the changed route (production build, mobile emulation); (3) the primary interaction's latency sane in a trace; (4) CLS at or under 0.1 with space reserved for media and embeds; (5) the throttled manual run was actually performed. Numbers without the production-build caveat are not evidence.

**Gate 7 - Accessibility (22 items, 25 minutes).** The five: (1) keyboard path logged end to end; (2) contrast computed on rendered styles in every state; (3) screen-reader spot check performed and noted; (4) 200 percent zoom and 320 px reflow screenshots taken; (5) axe run green with zero criticals. The four manual families are the gate; axe alone is not the gate.

**Gate 8 - Testing (16 items, 10 minutes).** The five: (1) every acceptance criterion maps to a test; (2) tests assert behavior, not internals; (3) loading/error/empty states covered; (4) one e2e per critical flow; (5) no tests deleted or weakened to go green.

**Gate 9 - SEO and metadata (14 items, 10 minutes).** The five: (1) unique titles and human descriptions per changed route; (2) canonicals correct; (3) og/card tags present in built HTML; (4) sitemap and robots updated; (5) redirects for moved routes. All verified against the production build.

**Gate 10 - Production readiness (20 items, 20 minutes).** The five: (1) environment config complete, no public secrets; (2) rollback rehearsed including schema order; (3) telemetry visible on a dashboard; (4) staged or canary smoke test passed; (5) a named person watches telemetry at plus one hour and plus one day.

## 13. Failures, waivers, and the gate log

### 13.1 When an item fails

1. **Mark it `[F]` and stop that gate's remaining items for the affected area.** A MUST failure usually invalidates neighboring items; finishing the list wastes the runner's time and softens the signal.
2. **Fix or waive.** The author decides: fix the diff (preferred, usually minutes for the classes this file covers) or request a waiver (section 13.2).
3. **Re-run the gate after the fix, at least the failed items and their neighbors.** A gate with stale marks is worse than no gate: it manufactures false confidence.
4. **Record the failure in the gate log (13.3)** even after a clean fix - the failure pattern is the knowledge base's best input.

### 13.2 Waiver policy

A waiver is a written exception with an owner and an expiry. The format is fixed:

```
WAIVER - Gate N, item ID
What: the item's requirement, restated in one line.
Why now: the constraint that prevents compliance (deadline, dependency, infra).
Cost of the waiver: what risk it leaves open, in one concrete sentence.
Expires: date or release number when the waiver must be revisited.
Owner: person responsible for removing it.
```

Rules:

- MUST items get waivers only from the reviewer or on-call named in the gate's sign-off, and only with all five fields. "We are in a hurry" is not a constraint; "the vendor SDK has no typed build until v4 ships in March" is.
- A waiver on the same item twice in a row escalates: the second occurrence becomes a tracked rule proposal in `../rules/web-rule-catalog.md` section 19 rather than a repeated exception.
- Waivers do not stack silently: the PR's gate block lists every active waiver it inherits.
- Expired waivers are `[F]` by definition; the gate log flags them automatically in review.

### 13.3 The gate log

Keep one running log per project (a file, a wiki table, or the PR labels - any place a retro can read it). One row per gate run that produced a failure or a waiver:

| Date | Gate | Item | Outcome | PR | Pattern noted |
| --- | --- | --- | --- | --- | --- |
| 2024-05-02 | 3 | SD-06 | waiver, expired 2024-06-01 | #482 | keys omit tenant when moving screens |
| 2024-05-09 | 6 | PM-03 | fixed in PR | #489 | chart lib above the fold again |

The log's purpose is pattern extraction, not bookkeeping. At each retro: read the last month's rows, and any pattern appearing three times becomes one of:

- a rule proposal (`../rules/web-rule-catalog.md` section 19 template),
- an example proposal (`../examples/annotated-react-examples.md` maintenance rules),
- a workflow amendment (`../workflows/web-feature-workflows.md` section 13).

This loop is how the gates stay calibrated instead of ossifying: repeated failures mean the rule, the example, or the workflow - not the developers - needs to change.

### 13.4 Disputes

When author and reviewer disagree about an item:

1. **Read the rule behind the item** in `../rules/web-rule-catalog.md` - most disputes dissolve when the rule's Good/Bad pair is read aloud.
2. **If the rules conflict with context**, apply the resolution procedure in `../laws/web-architecture-laws.md` section 17: name the laws in tension, pick a heuristic, write the decision down in the PR.
3. **If the item itself is wrong for the project**, propose an amendment through section 13.3's loop. Do not silently skip items; the next reader inherits the silence.

## 14. Gate-to-knowledge-base mapping

The tables below map each gate to the layers it enforces, so a gate reviewer can jump from any item to its rule, law, example, workflow, or production control. IDs: R-WEB rules in `../rules/web-rule-catalog.md`; LAW-WEB in `../laws/web-architecture-laws.md`; EX in `../examples/annotated-react-examples.md`; WF-WEB in `../workflows/web-feature-workflows.md`; PR-0xx in `../checklists/web-production-controls.md`.

| Gate | Primary rule groups | Laws | Examples | Workflows | Production controls |
| --- | --- | --- | --- | --- | --- |
| 1 Pre-flight | all groups (scope-setting) | LAW-WEB-01, 04, 09, 11, 15 | EX-01, EX-11 | WF-WEB-01..09 selection | PR-031 (caching strategy), PR-060s (monitoring) |
| 2 Component design | R-WEB-01..10 | LAW-WEB-03, 12, 13, 14 | EX-01..05, EX-08, EX-11 | WF-WEB-02, WF-WEB-06 | - |
| 3 State and data | R-WEB-11..18, R-WEB-19..26 | LAW-WEB-01, 02, 12, 15 | EX-02..07 | WF-WEB-03, 04, 05, 09 | PR-060s (monitoring), PR-070s (data) |
| 4 TypeScript | R-WEB-27..34 | LAW-WEB-14, 15 | EX-01, EX-02, EX-06 | WF-WEB-09 | - |
| 5 Form | R-WEB-35..40, R-WEB-49..54 | LAW-WEB-06, 09, 15 | EX-02, EX-07, EX-09 | WF-WEB-03, WF-WEB-05 | - |
| 6 Performance | R-WEB-41..48 | LAW-WEB-03, 04, 05, 10, 11 | EX-11, EX-12 | WF-WEB-07, WF-WEB-08 | PR-031 (CDN), PR-040s (images/assets) |
| 7 Accessibility | R-WEB-49..54 | LAW-WEB-06, 09, 10 | EX-09, EX-10 | WF-WEB-02, WF-WEB-06 | - |
| 8 Testing | R-WEB-55..60 | LAW-WEB-13 (behavior over internals) | EX-02, EX-07, EX-08 | all workflows' exit criteria | - |
| 9 SEO and metadata | R-WEB-41..48 (metadata items) | LAW-WEB-06, 07 | EX-11, EX-12 | WF-WEB-01 | - |
| 10 Production readiness | all groups at release scope | LAW-WEB-15 | EX-08 | WF-WEB-01, 05 | PR-031..090 (the controls file) |

Item-level spot map - the items reviewers most often need a source for:

| Item | Enforced by | Demonstrated in |
| --- | --- | --- |
| CD-07, SD-01, SD-15 (no server-state mirrors) | LAW-WEB-01; R-WEB-19..26 | EX-06, EX-07 |
| SD-06, SD-07, SD-08 (keys and invalidation) | LAW-WEB-02; R-WEB-19..26 | EX-06 |
| SD-09, SD-10 (optimistic contract) | LAW-WEB-02, LAW-WEB-11 | EX-07 |
| CD-09, SD-12 (deps and cancellation) | R-WEB-11..18 | EX-03, EX-04 |
| CD-13, CD-14 (context and drilling) | LAW-WEB-12, LAW-WEB-13 | EX-05 |
| CD-15, CD-16 (boundaries and resets) | R-WEB-01..10 | EX-08 |
| CD-18 (client boundary minimalism) | LAW-WEB-03, LAW-WEB-04; R-WEB-41..48 | EX-11 |
| PM-04..PM-08 (media, fonts, CWV) | LAW-WEB-10, LAW-WEB-11 | EX-12; WF-WEB-07 |
| AX-01..AX-05 (keyboard and patterns) | LAW-WEB-09; R-WEB-49..54 | EX-09, EX-10 |
| TS-01..TS-05 (strictness surface) | LAW-WEB-14; R-WEB-27..34 | EX-01, EX-02 |
| SE-07 (server-rendered content) | LAW-WEB-06, LAW-WEB-07 | EX-11, EX-12 |
| RD-01, SD-14, RD-09 (boundaries and hygiene) | LAW-WEB-15 | EX-06 (`useClearUserData`) |

## 15. Appendix - tool configuration snippets

The snippets below wire the mechanical half of the gates into CI. They are starting points: adapt package manager, paths, and thresholds to the project, and record the adaptation in the PR when a gate's evidence depends on it.

### 15.1 Bundle budget (Gate 6) with size-limit

```json
{
  "name": "web-app",
  "size-limit": [
    { "path": "dist/routes/home-*.js", "limit": "100 KB", "gzip": true },
    { "path": "dist/routes/product-*.js", "limit": "120 KB", "gzip": true },
    { "path": "dist/chunks/vendor-*.js", "limit": "150 KB", "gzip": true }
  ]
}
```

```json
{
  "scripts": {
    "size": "size-limit",
    "size:why": "size-limit --why"
  }
}
```

CI fails the PR when any entry exceeds its limit; the job output is the before/after table the gate expects as evidence for PM-01.

### 15.2 Lighthouse CI (Gate 6 lab numbers)

```js
// lighthouserc.js
module.exports = {
  ci: {
    collect: {
      staticDistDir: './out',
      numberOfRuns: 3,
      settings: { preset: 'mobile' },
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.9 }],
        'largest-contentful-paint': ['error', { maxNumericValue: 2500 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
        'total-blocking-time': ['warn', { maxNumericValue: 300 }],
      },
    },
    upload: { target: 'temporary-public-storage' },
  },
};
```

The assertion block encodes PM-06 and PM-08 as CI policy; the uploaded report links become the Evidence lines.

### 15.3 Field vitals collection (Gate 6 field numbers)

```ts
// report-vitals.ts - import once in the client entry.
import { onCLS, onINP, onLCP } from 'web-vitals';

function report(metric: { name: string; value: number; id: string; rating: string }) {
  navigator.sendBeacon?.('/api/vitals', JSON.stringify(metric)) ??
    fetch('/api/vitals', { method: 'POST', body: JSON.stringify(metric), keepalive: true });
}

onCLS(report);
onINP(report);
onLCP(report);
```

Route the payload into the analytics pipeline; the RUM dashboard referenced by PM-20 and RD-14 reads from there.

### 15.4 Axe in CI (Gate 7 automated layer)

```ts
// e2e/accessibility.spec.ts - Playwright + @axe-core/playwright
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const ROUTES = ['/', '/product/orchid-kit', '/settings'];

test.describe('accessibility smoke', () => {
  for (const route of ROUTES) {
    test(`no critical or serious violations on ${route}`, async ({ page }) => {
      await page.goto(route);
      const results = await new AxeBuilder({ page }).analyze();
      const blocking = results.violations.filter(
        (v) => v.impact === 'critical' || v.impact === 'serious',
      );
      expect(blocking).toEqual([]);
    });
  }
});
```

### 15.5 Computed contrast check (Gate 7 family 2)

```ts
// contrast.ts - compute the WCAG ratio from two computed styles.
function luminance(rgb: [number, number, number]): number {
  const [r, g, b] = rgb.map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fg: [number, number, number], bg: [number, number, number]): number {
  const l1 = luminance(fg);
  const l2 = luminance(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export function checkContrast(el: Element): number {
  const fg = getComputedStyle(el).color.match(/\d+/g) as unknown as [number, number, number];
  const bg = getComputedStyle(el.parentElement as Element).backgroundColor.match(/\d+/g) as unknown as [number, number, number];
  return contrastRatio(fg, bg);
}
```

Use in a dev-only script or a Storybook test; the ratio list it prints is the AX-08/AX-09 evidence.

### 15.6 Type and lint gates (Gate 4) in one job

```yaml
# .github/workflows/gates.yml (excerpt)
jobs:
  static:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npx tsc --noEmit
      - run: npx eslint . --max-warnings 0
      - run: npm run size
```

Branch protection sets this job required; a red `static` job is a TS-01..TS-05 and PM-01 failure before any human looks.

### 15.7 Hermetic Playwright setup (Gate 8)

```ts
// playwright.config.ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 4 : 1,
  use: {
    baseURL: process.env.E2E_BASE_URL ?? 'http://127.0.0.1:3000',
    trace: 'on-first-retry',
  },
  webServer: {
    command: 'npm run build && npm run start',
    port: 3000,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
```

Hermeticity comes from the environment: the e2e job runs against a seeded database container, never a shared staging tenant. The TN-08 evidence is this config plus the seeded fixture list.

### 15.8 PR template gate block

```markdown
## Gate results

- PF: [P | F | P with waivers] - notes
- CD: 
- SD: 
- TS: CI green, human items:
- FM: [N/A if no forms]
- PM: budget table + LCP/INP/CLS lines
- AX: keyboard log + contrast pairs + SR notes + zoom/reflow shots + axe link
- TN: CI link + criteria-to-test table
- SE: [N/A if no route changes]
- RD: (pre-deploy)

Active waivers inherited: none | list
```

A PR missing this block is returned unreviewed; the block is what makes the gates auditable weeks later.

### 15.9 Bundle analysis on demand (Gate 6 investigation)

```json
{
  "scripts": {
    "analyze": "ANALYZE=true next build"
  }
}
```

```js
// next.config.js excerpt
const withBundleAnalyzer = require('@next/bundle-analyzer')({ enabled: process.env.ANALYZE === 'true' });
module.exports = withBundleAnalyzer({});
```

Not a gate itself - the diagnostic you run when `size:why` points at a chunk and the PM-03/PM-02 items need a name.

## 16. Print pack and glossary

### 16.1 What to print, per role

- **Every developer:** the Gate summary card (section 12) and the PR template gate block (15.8). Two pages, taped to the monitor, worth more than any style guide.
- **Reviewers:** sections 1 and 14. Section 1 makes the marking rules unambiguous; section 14 jumps from any item to its rule and example.
- **Tech leads:** sections 13 and 18 (waivers, gate log, health metrics). The loop from repeated failures to rule and example amendments lives there.
- **Release managers:** Gate 10 (section 11), the release sweep (section 17), and the production controls file index.

### 16.2 Glossary of gate terms

- **Changed surface** - the files, routes, and one-navigation flows a diff can affect; fixed by PF-02 and used to scope every later item.
- **Gate** - a batched, markable checklist run at a named moment, producing a recorded result (P / F / P with waivers).
- **Evidence** - a pointer a second person verifies in under a minute: CI output, command output, recorded observation, or code pointer.
- **MUST item** - an item whose `[F]` blocks merge; inherits severity from its rule.
- **SHOULD item** - an item whose `[F]` passes only with a written justification.
- **Waiver** - a five-field written exception with an owner and an expiry; never silent, never indefinite.
- **Gate log** - the running record of failures and waivers, mined each retro for patterns.
- **Method note** - the per-gate procedure that tells the runner how to actually verify (keyboard run, key audit, throttled run).
- **Pocket list** - a gate's five highest-yield items, for when the full list is impractical.
- **Release sweep** - a cross-PR run of a gate (accessibility, SEO) that per-PR runs deferred to release time.
- **Production controls** - the PR-031..090 operational layer in `../checklists/web-production-controls.md` that owns the system after deploy; gates own the diff before it.

## 17. Release sweep

Per-PR gates sample a diff; a release rolls up many diffs, and some checks are only meaningful in aggregate. The sweep is run once per release on the release candidate build, in order:

1. **Aggregate bundle review.** Sum the per-PR budget deltas of the release. A release of four PRs each adding 60 KB is a 240 KB release; the PM-01 evidence of each PR was true individually and false together. Re-run the size-limit table on the release branch.
2. **Accessibility release pass.** Re-run the four families (keyboard, contrast, screen reader, zoom/reflow) across every route the release touched, not just per-PR samples. Reuse the per-PR logs as the starting map; verify the seams - flows that span two PRs are where keyboard traps hide.
3. **SEO release pass.** Sitemap, robots, redirects, and canonicals for the release's route set, plus a crawl of the changed paths on the release candidate build.
4. **Field-data freeze.** Record the RUM baselines (RD-14) for the routes the release touches, so the post-deploy comparison has a reference.
5. **Smoke matrix.** One run of the e2e critical flows (TN-07 set) against the release candidate in a staging environment with production-like data volumes.
6. **Sign-off.** The sweep result rides with the release: sweep result per gate, inherited waivers, and the on-call initials from RD.

The sweep exists because gates sample; releases do not. It typically takes an hour on a normal release and is the cheapest bug filter the project owns.

## 18. Gate health metrics

Track these per month; they are the evidence the gates themselves work:

- **Gate duration.** Median wall-clock per gate from the PR timestamps. Rising duration means items have rotted or evidence has gotten harder to collect; investigate the top two time sinks.
- **First-pass rate.** Share of gate runs with zero `[F]` marks. A healthy project trends upward; a flat 60 percent means the gates are doing the review team's job, and the pre-flight gate is weak.
- **Failure distribution.** Count `[F]` marks by item. The top three items each month are either (a) a training gap - link the example in standup, or (b) a rule mis-fit - open a rule proposal.
- **Waiver count and age.** Active waivers, their remaining time, and repeat waivers on the same item. Repeat waivers trigger the section 13.2 escalation.
- **N/A honesty.** Share of `[N/A]` marks with a one-line reason. N/A without a reason is a skipped gate wearing a costume.
- **Escape rate.** Defects found in production that a gate item exists to catch, mapped back to the gate run that passed them. Every escape gets a one-line postmortem entry in the gate log; three escapes of the same item mean the item's verification method is broken, not the developers.

Publish the six numbers where the team can see them. Gates that hide their own scorecard decay into ritual within a quarter.

## 19. Adopting the gates in an existing team

Do not introduce ten gates at once. The adoption order that has worked, one phase per sprint:

1. **Phase 1 - Gates 4 and 8 in CI.** Typecheck, lint, tests, and the PR template block (15.8). These are mechanical, cheap, and make the rest credible: the team learns that "evidence" means a link, not a claim.
2. **Phase 2 - Gate 6 budgets.** Add the size-limit config with generous initial budgets, then tighten one budget per sprint until the numbers are honest. Budgets set at fantasy levels get disabled within a month.
3. **Phase 3 - Gate 2 and Gate 3 as author self-review.** Introduce the pocket lists first (section 12), the full lists second. Authors adopt the mirror grep and key audit quickly because they find real bugs in minutes.
4. **Phase 4 - Gate 7.** Start with the keyboard run and axe in CI; add contrast computation, then the screen-reader spot check as reviewer training lands. Accessibility gates fail hardest at first; sequence the training before the enforcement.
5. **Phase 5 - Gates 1, 5, 9, 10.** Process gates go last, when the evidence culture exists to make them real rather than theater.

Legacy codebase adjustments:

- **Scope honesty over fiction.** On a legacy surface, mark genuinely pre-existing violations `[N/A]` with "pre-existing outside changed lines" rather than failing every gate forever. The gate governs the diff; the codebase debt gets its own tracked plan.
- **Budget from reality.** Set initial bundle budgets at current production numbers plus 5 percent; tightening is a scheduled activity, not a gate-time negotiation.
- **Waiver hygiene from day one.** Legacy surfaces generate waivers; enforce the five-field format immediately so the waiver log is meaningful when the modernization plan starts.

Success looks like: first-pass rate above 80 percent, gate durations stable, the top failure items changing month to month (patterns being fixed at the root), and zero unexplained escapes of gate-class defects for a full quarter.

## 20. Worked gate run

A filled example, abbreviated, so the marking style has a model. The diff: "Add saved filters to the orders table" - a client-side filter bar storing named filter sets per user, one new query parameter, one new server action to persist the filter sets. Scope: `OrderFilters.tsx` (new client component), `orders/page.tsx` (modified), `actions.ts` (new server action), one e2e test.

### Gate 1 - Pre-flight (abbreviated run)

- [P] **PF-01** Maps to WF-WEB-04 (data table with filters and pagination, URL state).
  Evidence: WF-WEB-04 linked in PR description with the deviation note (saved sets are new, base flow unchanged).
  Refs: workflows file section 5.
  Fail if: no workflow named.
- [P] **PF-02** Scope: orders route, filter bar, the save/load dialog, the `filterSets` table.
  Evidence: scope paragraph present.
  Refs: section 1.3.
  Fail if: scope one-liner without routes.
- [P] **PF-03** Design shows loading and empty states for the saved-filter menu.
  Evidence: Figma frame 4 shows the empty "no saved filters" state with a create button.
  Refs: LAW-WEB-11.
  Fail if: only loaded state drawn.
- [P] **PF-06** Budget: route JS within baseline plus 8 KB.
  Evidence: budget line matches size-limit config diff in the same PR.
  Refs: LAW-WEB-04.
  Fail if: budget invented post-hoc.
- [P] **PF-11** Rollback: behind `saved-filters` flag, default off in production.
  Evidence: flag default documented; RD-03 will re-verify.
  Refs: Gate 10.
  Fail if: unflagged schema change.
- [N/A] **PF-09** No new user-visible strings outside the project's string pipeline.
  Evidence: all new copy uses `t('orders.savedFilters.*')` keys.
  Refs: i18n setup.
  Fail if: hardcoded copy.

Result: PF = P. Note recorded: the saved-sets table is new data, so Gate 3 runs the logout trace (SD-14) this time.

### Gate 2 - Component design (abbreviated run)

- [P] **CD-01** `OrderFilters` presents and owns filter interaction; persistence lives in `actions.ts` and a hook.
  Evidence: component reads filters state and dispatches intents; no fetch calls inside.
  Refs: R-WEB-01; EX-01.
  Fail if: fetch calls inside the bar.
- [P] **CD-04** Props are `{ scope: 'header' | 'panel'; onApply: (f: OrderFilters) => void }` - no boolean soup.
  Evidence: props type quoted.
  Refs: EX-01; LAW-WEB-14.
  Fail if: three orthogonal flags.
- [P] **CD-13** Saved sets read through `useSavedFilterSets()` query hook; no context added.
  Evidence: hook file shown; no new provider.
  Refs: EX-05; LAW-WEB-12.
  Fail if: a SavedSetsContext wrapping the table.
- [P] **CD-17** Menu has loading spinner, empty state (from design), error state with retry.
  Evidence: three branches in the component, screenshot of empty state.
  Refs: CD-17; PF-03.
  Fail if: error branch missing.

Result: CD = P with one note: the dialog reuses the shared `ConfirmDialog` (EX-09 pattern) rather than a bespoke overlay - recorded as a positive finding.

### Gate 3 - State and data (abbreviated run)

- [F] **SD-06** (first run) Query key for saved sets omitted the user id.
  Evidence: key was `['saved-filter-sets', tenantId]`; the endpoint is user-scoped.
  Refs: LAW-WEB-01, LAW-WEB-02; EX-06.
  Fail if: any key dependency missing.
  Fix: key becomes `['saved-filter-sets', tenantId, userId]` via the key factory; re-run of this item and SD-07 after fix.
- [P] **SD-08** Saving a set invalidates the `saved-filter-sets` family only.
  Evidence: `qc.invalidateQueries({ queryKey: savedFilterKeys.lists() })`.
  Refs: EX-06.
  Fail if: blanket invalidation.
- [P] **SD-14** Logout trace run: user A's saved sets invisible after user B signs in.
  Evidence: trace notes in PR; `useClearUserData` extended with the new key family.
  Refs: LAW-WEB-15; EX-06.
  Fail if: cross-user leakage.
- [P] **SD-22** Failed save shows an inline error with retry in the dialog.
  Evidence: error branch read; e2e covers the failure path (TN-06).
  Refs: EX-07.
  Fail if: silent failure.

Result: SD = P after one fixed `[F]` and a re-run. The failure is recorded in the gate log (section 13.3) under "keys omit user for user-scoped resources" - second occurrence this quarter, so a rule proposal note is filed.

### What the run demonstrates

- A fixed `[F]` stays in the record with its fix note; the gate result letter is P for the final state, and the log carries the history.
- N/A marks have reasons, one line each.
- Evidence lines point at artifacts (frames, keys, trace notes), not adjectives.
- The gate log entry converts a one-off failure into a pattern signal - the loop section 13 describes.

## 21. Common failure patterns per gate

The ten patterns below account for most `[F]` marks historically. Each names the gate, the typical story, and the fastest correct fix.

- **Gate 2, CD-07.** Story: "we just copy the query result into state so we can mutate it locally." Fix: mutate through the query cache (EX-06/EX-07) or model a client-only draft state distinctly from server data; the two must never blend.
- **Gate 2, CD-09.** Story: an effect with `[]` deps reading a prop, plus an eslint-disable "because the lint kept warning." Fix: the warning was the bug; list the dependency or derive in render (EX-03).
- **Gate 3, SD-06/SD-07.** Story: keys grow by string concatenation and omit the newest filter. Fix: extend the key factory; add the missing scope member; re-run the key audit for the whole file, not just the new query.
- **Gate 3, SD-14.** Story: a user-scoped resource cached without the user in the key, discovered by the logout trace. Fix: user id into the key family and a clear-on-logout removal for the family root.
- **Gate 4, TS-03.** Story: an API response cast `as UserProfile` because "the backend types it." Fix: schema-parse at the boundary; the cast moves the trust boundary into the renderer where it cannot be verified.
- **Gate 5, FM-08.** Story: server error surfaced only as a console log during a demo. Fix: render the form-level error with `role="alert"`, focus the summary, and test the path with a mocked failure.
- **Gate 6, PM-03.** Story: a dashboard lands 180 KB over budget because a chart library rides in the route bundle. Fix: dynamic import behind interaction or viewport; re-run size table; record the delta.
- **Gate 6, PM-21.** Story: Lighthouse numbers collected from a dev server "to save time." Fix: rerun on the production build; the dev numbers are not comparable to anything.
- **Gate 7, AX-02.** Story: custom focus styling removed the outline globally "to match the design." Fix: restore a visible indicator (outline offset or a focus ring token); verify with the keyboard run screenshot.
- **Gate 7, AX-08.** Story: contrast checked against the design-tool swatches, which differ from the rendered color after opacity and overlays. Fix: recompute from `getComputedStyle` (section 15.5); adjust the token, not the screenshot.

When a pattern shows up three times in the gate log, it graduates: rule proposal, example, or workflow amendment (section 13.3).

## 22. Worked performance-gate run

The same saved-filters diff, Gate 6. The route is `/orders`, the app is a Next.js App Router build, and the CI job runs Lighthouse CI and size-limit on the PR merge commit.

### Evidence collected first (PM-21)

- Build: `next build` on the PR branch, served with `next start` locally and on the CI runner.
- All numbers below come from that build; a dev-mode run was made only to sanity-check the interaction before the real measurement.
- This order matters: the gate rejects numbers without their build provenance.

### Budget check (PM-01)

```
size-limit report:
  orders route:  96.4 KB -> 103.1 KB gzip   (limit 120 KB)  PASS
  shared vendor: 149.2 KB -> 149.2 KB gzip  (limit 150 KB)  PASS, note: +0.0
  home route:    89.9 KB -> 89.9 KB gzip    (limit 100 KB)  PASS
```

Delta: +6.7 KB gzip on the orders route - inside the PF-06 budget line (baseline plus 8 KB), so PM-01 is `[P]`. Evidence: the table above plus the CI job link.

### LCP (PM-06)

Lighthouse mobile run (throttled 4G, 4x CPU, three runs, median): LCP 2.1 s. LCP element: the orders table's first row region. The saved-filter bar does not affect the LCP element; the number moved 0.0 s versus the base build. `[P]`. Evidence: Lighthouse median line pasted, plus the previous-release comparison.

### INP proxy (PM-07)

DevTools Performance trace of the primary flow: open filter menu, apply filter, save filter set. Longest interaction: applying a filter at 41 ms input delay plus 22 ms render. Saving a set (server action round trip) is pending-state, not blocking. `[P]`. Evidence: trace screenshot attached; the attribution line for the apply interaction named.

### CLS (PM-08)

Lighthouse CLS 0.00. The saved-filter menu renders in an absolutely positioned layer with a reserved anchor slot, so opening it shifts nothing; the empty state (PF-03 design frame) reserves the menu's height. `[P]`. Evidence: score line plus the shift-regions table showing zero entries.

### Manual throttled run (PM-19)

Fast 4G, 4x CPU, clean profile: shell paints at 1.3 s, filter bar interactive at 1.6 s, table rows at 2.0 s. No jank opening the menu; the save button shows a pending label during the server action. One observation: the first open of the menu fetches saved sets and shows the spinner for ~300 ms - acceptable and covered by the designed loading state. `[P]`. Evidence: notes in the PR (this exact paragraph).

### Item marks and result

- [P] PM-01, PM-06, PM-07, PM-08, PM-19 with the evidence above.
- [P] PM-04/PM-05 `[N/A]`: no images or fonts changed by this diff.
- [P] PM-09: no new third-party scripts.
- [P] PM-13: the filter bar re-renders on keystroke; the table is a sibling, not a child, and the profiler trace shows no table re-render per keystroke.
- [N/A] PM-20 with note: RUM pipeline ships next sprint (PF-12 tracks it).

Result: PM = P. The one structural finding (menu fetch on open) is noted for a future `preload` improvement, tracked as a rule-catalog-adjacent note rather than a failure.

### What this run demonstrates

- Every number carries its provenance (build, throttle, run count) - PM-21 is the item that makes the others meaningful.
- A `[N/A]` with a reason is a complete mark; a blank would not be.
- The manual run finds the things scores miss (the perceived spinner pause) without producing failures - the gate's purpose is visibility, not drama.

## 23. Worked accessibility-gate run

The same diff, Gate 7. Browsers available: Chrome (primary), Firefox (secondary). Screen reader: VoiceOver on macOS for the spot check.

### Keyboard path (AX-01..AX-05)

Path log, Chrome, keyboard only:

1. `Tab` from address bar: skip link -> "Orders" heading region -> filter inputs -> filter bar buttons -> table.
2. Saved-filter menu button: `Enter` opens; focus moves to the first item; `ArrowDown`/`ArrowUp` move within the list (combobox pattern, EX-10); `Esc` closes and focus returns to the button.
3. Save dialog (`ConfirmDialog`): focus enters on the first control; `Tab` cycles inside; `Esc` cancels; on close, focus returns to the save button.
4. One finding on first run: the menu's `Esc` handler did not restore focus (it stayed on `body`). Fixed in the diff before merge; re-run confirmed restore. Mark: `[P]` after fix, finding recorded.

Evidence: the log above plus a 40-second recording. Browser/OS recorded: Chrome 126, macOS 14.5.

### Computed contrast (AX-08, AX-09)

Checked pairs (computed from rendered styles, section 15.5 helper):

- Filter bar text on panel background: 7.9:1 - pass.
- Menu item highlighted state: 4.6:1 - pass.
- Disabled "Save" button label on disabled background: 2.9:1 - reviewed against FM-14: the button stays enabled and validates on click instead of disabling, so the low-contrast disabled state never occurs. `[P]` with the design note that a disabled variant must not ship below 4.5:1.
- Error text in the save dialog on alert background: 5.2:1 - pass.

Evidence: ratio list above; the helper script output is in the PR.

### Screen-reader spot check (AX-11)

VoiceOver, macOS 14.5, Chrome:

- Menu button announces "Saved filters, pop-up button" - acceptable; a follow-up task notes it should be "menu button" (the ARIA pattern upgrade is tracked).
- Opening the menu announces its label and the item count via the live region: "3 saved filter sets".
- The empty menu announces "No saved filters yet" (the designed empty state uses `role="status"`).
- Save dialog announces its title through `aria-labelledby` (EX-09 wiring) and the server error through `role="alert"`.
- One finding: the success toast after saving was silent. Fixed by moving it into the existing polite live region. Re-run confirmed.

Evidence: notes above; recording for the second run.

### Zoom and reflow (AX-14, AX-15)

- 200 percent zoom: menu items remain on-screen, the table scrolls internally by design, no clipped text. Screenshot attached.
- 320 px viewport: the filter bar wraps into two rows; the saved-filter menu becomes a full-width sheet per the design's mobile frame; no horizontal scroll for text. Screenshot attached.

### Automated layer (AX-18)

Axe CI run on `/orders`: zero critical, zero serious. One moderate finding ("landmark regions" heuristic on the new dialog wrapper) reviewed and accepted with a comment, since the dialog uses the shared pattern. Evidence: CI axe report link.

### Item marks and result

- [P] AX-01..AX-05 with the path log and fixes noted.
- [P] AX-08/AX-09 with the ratio list and the disabled-state design note.
- [P] AX-11 with the VoiceOver notes and two fixed findings.
- [P] AX-14/AX-15 with the two screenshots.
- [P] AX-18 with the axe link and the accepted moderate.

Result: AX = P. Both findings were fixed inside the diff - the gate did its job at the cheapest possible moment.

### What this run demonstrates

- Findings mid-run are normal: the gate exists to catch them here, and the mark is `[P]` for the final state with the finding recorded.
- Contrast is computed, never eyeballed, and every state is sampled (AX-09 caught the disabled-button design question).
- The screen-reader spot check is notes-per-region, not a certification ritual; ten focused minutes per run is the expected cost.

## 24. Reviewer quick reference

When a reviewer sees a symptom in a diff, this table names the gate item to cite. The right-hand column is the example or method that settles the discussion fastest.

| What the reviewer sees | Cite | Fastest disproof or proof |
| --- | --- | --- |
| `useState(serverData)` | CD-07, SD-15 | Read EX-06/EX-07; check the mirror grep |
| `useEffect(() => { fetch(...) }, [])` | CD-08, SD-12 | List what the effect reads vs its deps (EX-03) |
| Key built with `+` or missing a filter | SD-06, SD-07 | Key audit; write the key next to the queryFn inputs (EX-06) |
| `invalidateQueries()` bare | SD-08 | Show the cache family it nukes (EX-06) |
| Optimistic write, no snapshot | SD-09 | Ask: what restores the cache on a 500? (EX-07) |
| `user: any` in props | CD-03, TS-02 | Show what breaks downstream when a field renames (EX-01) |
| `as unknown as X` | TS-05 | Ask what the compiler was not allowed to check |
| `catch (err: any)` | TS-14 | Narrow to `unknown`; read EX-02's reject path |
| Three structural booleans on one component | CD-04 | Count combinations out loud (EX-01) |
| `'use client'` on a page root | CD-18 | Show the bundle invoice from the size job (EX-11) |
| `key={index}` on a filterable list | CD-19 | Reorder the list in a story and watch the state jump |
| div with onClick | CD-01 adjacent, AX-01 | Keyboard-tab to it and watch nothing happen |
| Dialog without focus restore | AX-04 | Close it with Esc and Tab from the top of the page |
| Dropdown, mouse-only | AX-05 | Unplug the mouse; EX-10 is the pattern |
| Placeholder as the only label | FM-01 | Focus it in a screen reader; hear silence |
| Submit button silent on server error | FM-08 | Mock a 500 in the e2e; watch the void |
| Text contrast eyeballed "looks fine" | AX-08 | Run the computed contrast helper (15.5) |
| "Axe passed" as the a11y evidence | AX-11 | Axe catches roughly half; ask for the keyboard log |
| Dev-mode Lighthouse numbers | PM-21 | Ask for the production-build run |
| memo everywhere, no trace | PM-22, CD-21 | Ask which number improved |
| Snapshot updated in the feature PR | TN-11 | Ask what behavior the new snapshot locks in |
| Tests deleted to go green | TN-15 | List what each deleted test protected |
| `next dev` metadata check | SE-14 | Curl the built output instead |
| No rollback story for a schema change | RD-02, RD-04 | Ask what happens if the deploy reverts mid-migration |
| Secrets in `NEXT_PUBLIC_*` | RD-01 | Open the shipped JS; read the secret aloud |

The table is a review accelerator, not a substitute for the gates: it gets the conversation to the right item in one line.

## 25. Maintaining this file

- **Items are versioned with the rules they enforce.** When `../rules/web-rule-catalog.md` changes a rule (new rule, severity change), the enforcing item is updated in the same PR as the rule change, and the gate log records the item ID change.
- **Method notes are the file's experimental section.** A better verification procedure (a new tool, a faster trace) replaces an old one with a note; items change only when the requirement changes, not when the tooling does.
- **Additions follow the item format exactly**: check, Evidence, Refs, Fail if - four lines, no prose paragraphs inside item blocks. New items get IDs continuing the gate's sequence.
- **Removals are rare and recorded.** An item removed leaves a tombstone line in section 25 of the file's change history (below) with the reason, so audits can trace what a past gate run meant.
- **The file targets roughly 2,000-2,300 lines.** Growth beyond that goes into per-gate deep-dive files rather than inflating the single printable source.
- **Change history (running):** v1 - initial ten gates, marking rule, method notes, appendix; worked runs added (sections 20, 22, 23); quick reference added (section 24).

## 26. Gate process FAQ

- **Q: Do I run all ten gates on every PR?**
  A: Run the gates whose scope intersects the diff; mark the rest's gates `[N/A]` at the top line of the PR gate block. A copy tweak runs Gate 1 and nothing else, and says so. A route change runs 1, 2, 3, 4, 6, 8, 9. The scope rule in section 1.3 decides, not habit.
- **Q: Who signs off when author and reviewer disagree on a mark?**
  A: Section 13.4's ladder: rule text, then laws-conflict procedure, then amendment proposal. Nobody "wins" a gate argument by seniority; the rule and the evidence decide.
- **Q: Can CI replace the human marks?**
  A: CI replaces mechanical items (most of Gate 4, parts of 6, 7, 8). The judgment items - keyboard paths, key audits, rollback stories - have no CI equivalent. The split is stated per gate in its runner line.
- **Q: What if the fix for a failed item is a follow-up ticket?**
  A: For MUST items, the fix lands with the diff or the diff does not land; that is what MUST means. For SHOULD items, the justification field is the follow-up ticket, with the waiver format if it will outlive the sprint.
- **Q: How do gates interact with the Security Gate in `collestro-secure`?**
  A: They complement it: PF-15 and RD-19 collect the security-relevant facts the Security Gate reviews. The Security Gate runs after the technical gates, on the same evidence.
- **Q: A gate item is impossible on our stack. Change it?**
  A: Propose the amendment (section 13.4). Until it changes, mark `[F]` with the written justification - the visible `[F]` is what gets the item fixed or amended; silent skips get neither.
- **Q: How detailed should Evidence lines be?**
  A: One to two lines, pointer-style. "Axe link + 0 criticals" is perfect. "Considered accessibility" is a Fail-if in costume.
- **Q: Do gates apply to prototypes and spikes?**
  A: Spikes behind flags that never ship to users run Gate 1 only, labeled spike. The moment a spike's code is proposed for real users, all in-scope gates apply - the flag is not an amnesty.

End of the gate checklists. The production phase hands off to `../checklists/web-production-controls.md`; the next feature starts again at Gate 1.

## 27. How to write a good gate item

New items are added when a failure pattern repeats (section 13.3) or a rule lands without an enforcing item. The difference between an item that gates and an item that decorates is specificity. Criteria, with examples from this file:

- **One checkable claim.** "No server state mirrored into useState" (CD-07) is one claim; "components are well-architected" is a mood. If the Evidence line cannot name a pointer, the claim is too vague.
- **Fail-able by a specific observation.** Every item has a Fail-if line naming the concrete disqualifier. If nothing in the world would fail it, it is not an item.
- **Cheap to verify.** The item's method should be minutes, not hours. Items whose verification is expensive get a method note that reduces the cost (the computed-contrast helper exists for exactly this reason), never an exemption from evidence.
- **Scoped to the changed surface.** Items govern diffs, not the universe; the N/A rule plus the pre-existing convention (section 19) keeps legacy noise out of feature gate runs.
- **Referenced, not self-contained.** An item cites its rule, law, and example. Depth lives there; duplication here would rot twice.
- **Stable IDs.** Item IDs never shift meaning; a new check gets a new ID even when it replaces an old one, because past gate logs cite IDs.

Item anti-patterns:

- The essay item: five requirements comma-spliced into one check. Split it; a partial pass is unrecordable.
- The aspirational item: "teams should consider..." - it belongs in a law or skill file, not a gate.
- The tool-coupled item: "Prettier reports zero diffs" belongs in CI config, not a gate; gates cite CI jobs, they do not restate them.
- The unversioned tool item: naming a tool version in the check guarantees staleness; name the outcome, put the tool in the method note.

### 27.1 Template

```
- [ ] **XX-NN** One checkable claim in one sentence.
  Evidence: the artifact that proves it, and where it lands (PR, log, dashboard).
  Refs: R-WEB-xx; LAW-WEB-xx; EX-xx.
  Fail if: the concrete observation that marks it F.
```

### 27.2 Review checklist for a proposed item

1. Would two reviewers mark it the same way on the same diff? If not, sharpen the claim.
2. Can the Evidence line be filled in under a minute for a clean diff?
3. Does a law back the claim, and does an example demonstrate it? If neither, start with the example, not the item.
4. Is the item in the gate whose moment catches the failure cheapest? (State bugs fail at Gate 3, not Gate 10.)

## 28. Worked testing-gate run

The saved-filters diff, Gate 8. The project pyramid: Vitest for units, React Testing Library for integration, Playwright for e2e.

### Criteria-to-test table (TN-01)

| Acceptance criterion (PF-14) | Automated test |
| --- | --- |
| User can save the current filter set with a name | e2e `orders-filters.spec.ts: saves a named filter set` |
| Saved sets load on the orders route for the signed-in user | integration `OrderFilters.test.tsx: renders saved sets from the query` |
| A failed save shows an inline error and keeps the dialog open | integration + mocked `actions.ts` failure |
| Another user's saved sets are never visible | unit `savedFilterKeys.test.ts` key scoping + e2e logout trace |
| Applying a saved set updates the URL query params | e2e `updates searchParams on apply` |

Evidence: the table is in the PR; the e2e names are clickable CI links.

### Behavior-over-internals check (TN-02, TN-03, TN-13)

Two sampled tests, explained:

- `OrderFilters.test.tsx: shows an error message when saving fails` - renders the bar, clicks save with the server action mocked to reject, asserts `findByText('Could not save the filter set')` and that the dialog remains open. Survives any refactor of internals; queries by role and text.
- `savedFilterKeys.test.ts: user id is part of every saved-filter key` - pure unit on the factory: builds keys for two users and asserts inequality plus family membership. Protects the SD-06 fix from regression without touching UI.

### Failure paths (TN-05, TN-06)

- Loading state: integration test with the query in pending state asserts the spinner renders.
- Empty state: integration test with an empty query response asserts the designed empty message and the create button.
- Error state: integration test asserts the retry affordance.
- Mutation failure: the mocked-failure integration test above plus the e2e logout trace.

### E2E hermeticity (TN-07, TN-08)

- The e2e spec runs against a seeded database container (section 15.7 config); the seed creates two users with disjoint filter sets.
- CI: 4 workers, retries 2, trace on first retry. Flaky rate last month: 0.3 percent; no quarantines.

### Marks and result

- [P] TN-01 with the table; [P] TN-02/03/13 with the sampled explanations; [P] TN-05/06 with the state tests; [P] TN-07/08 with the config and seed list; [P] TN-09 (grep shows zero sleeps); [P] TN-14 (no new skips).
- [N/A] TN-11/16: no snapshots or visual-regression checks in this project's current scope, noted.

Result: TN = P. Two sampled tests are the reviewer's standard ask; the table carries the rest.

## 29. Additional CI snippets

### 29.1 Unit tests for reducers and key factories (Gates 3, 8)

```ts
// savedFilterKeys.test.ts
import { describe, expect, it } from 'vitest';
import { savedFilterKeys } from './savedFilterKeys';

describe('savedFilterKeys', () => {
  it('scopes every key by tenant and user', () => {
    const a = savedFilterKeys.list({ tenantId: 't1', userId: 'u1' });
    const b = savedFilterKeys.list({ tenantId: 't1', userId: 'u2' });
    expect(a).not.toEqual(b);
    expect(a).toEqual(['saved-filter-sets', 'list', { tenantId: 't1', userId: 'u1' }]);
  });

  it('matches the family root for invalidation', () => {
    const key = savedFilterKeys.list({ tenantId: 't1', userId: 'u1' });
    expect(key.slice(0, 2)).toEqual(savedFilterKeys.lists());
  });
});
```

### 29.2 ESLint excerpt enforcing Gate 4 basics

```js
// eslint.config.js excerpt
{
  rules: {
    '@typescript-eslint/no-explicit-any': 'error',
    '@typescript-eslint/no-non-null-assertion': 'error',
    '@typescript-eslint/consistent-type-imports': 'error',
    'react-hooks/exhaustive-deps': 'error',
    'react-hooks/rules-of-hooks': 'error',
  },
}
```

CI runs ESLint with `--max-warnings 0` so SHOULD-level warnings cannot silently accumulate into accepted noise.

### 29.3 Web vitals attribution (Gate 6 INP investigation)

```ts
import { onINP } from 'web-vitals/attribution';

onINP((metric) => {
  const target = (metric as unknown as { attribution?: { interactionTarget?: string } }).attribution?.interactionTarget;
  sendToAnalytics('inp', {
    value: metric.value,
    rating: metric.rating,
    interaction: target ?? 'unknown',
  });
});
```

The `interaction` field is what turns "INP is bad" into "the filter apply button is bad" - the difference between a month of guessing and an afternoon fix.

### 29.4 Gate job summary (aggregating evidence for the PR comment)

```yaml
- name: Summarize gate evidence
  if: always()
  run: |
    echo "## Gate evidence" >> gate-summary.md
    echo "- size-limit: see job log section 'size'" >> gate-summary.md
    echo "- lighthouse: see uploaded report URL above" >> gate-summary.md
    echo "- axe: see e2e-accessibility job artifact" >> gate-summary.md
```

The summary comment is where Evidence lines point; keep the artifact names stable so the gate block template (15.8) does not rot.

## 30. Per-role runbooks

**Author, feature diff (typical month day).** Before coding: Gate 1 (5 min). After coding, before opening the PR: pocket lists for Gates 2, 3, 5 as self-review (10 min); run the mirror grep and key audit; fill the PR gate block template (15.8) while CI runs. Attach the two screenshots (zoom/reflow) and the keyboard log as you go - collected at the end, they take twice as long.

**Author, typo fix.** Gate 1 only, marked with "scope: copy-only diff, no gates beyond PF" in the gate block. If the diff grows, the scope statement grows with it.

**Reviewer (per PR).** Read the scope statement first; sample two items per gate from section 24's table that match what you see; verify the Evidence pointers open (section 1.2). Budget: 15 minutes for a feature PR. Escalate disputes per 13.4, and log recurring findings for the retro loop.

**On-call / release manager.** Own Gate 10 and the release sweep (section 17). Before deploy: RD items with the on-call initials on any waiver. After deploy: the +1 hour telemetry check is scheduled at the moment the deploy is scheduled, not after.

**Tech lead (per sprint).** Read the gate log rows from the sprint; run the six health metrics (section 18); convert top patterns into rule proposals, examples, or training. One hour per sprint, and it is the hour that keeps the gates alive.

End of file.

## 31. Verification command cheat sheet

The commands a gate runner reaches for most, one line each. Project paths vary; the shapes are stable.

```
Typecheck (Gate 4)          npx tsc --noEmit
Lint (Gates 2-5)            npx eslint . --max-warnings 0
Suppression audit (TS-01)   git diff --unified=0 | grep -E "@ts-(ignore|expect-error)|eslint-disable"
Any audit (TS-02)           git diff --unified=0 | grep -E ": any|any\[\]|as any"
Mirror grep (CD-07, SD-15)  git diff --unified=0 | grep -n "useState(" -A1 | grep -E "props\.|data|query"
Key audit (SD-06)           open the key factory; write each key next to its queryFn inputs
Effect audit (CD-09)        npx eslint --rule '{"react-hooks/exhaustive-deps": "error"}' src
Bundle budget (PM-01)       npm run size
Lighthouse (PM-06/08)       npx @lhci/cli autorun --collect.staticDistDir=out
Vitals field (PM-20)        dashboard: /api/vitals pipeline
Contrast (AX-08)            section 15.5 helper against rendered styles
Axe (AX-18)                 npm run e2e -- --grep accessibility
Keyboard path (AX-01)       manual; log tab order and activations
Screen reader (AX-11)       VoiceOver Cmd+F5 / NVDA; notes per region
Zoom/reflow (AX-14/15)      browser zoom 200%; viewport 320px; screenshots
Unit tests (TN-04)          npx vitest run
E2E (TN-07)                 npx playwright test
Sitemap check (SE-08)       curl -s https://site/sitemap.xml | head -40
Built metadata (SE-14)      npm run build && npm run start; curl -s localhost:3000/route | head -30
Secrets scan (RD-19)        npx gitleaks detect --redact -l
Dependency audit (RD-19)    npm audit --omit=dev
```

Rules for using the sheet:

- A command that must pass is wired into CI (section 15.6); the sheet is for the human-verified remainder and for reproducing CI locally.
- Grep-based audits run on the diff, not the codebase, per the scope rule (1.3) - pre-existing hits outside the changed lines are not gate failures.
- Any command the team runs more than twice per sprint belongs in CI; the sheet is a staging area, not a destination.

## 32. Consistency contract with the knowledge base

This file makes promises to the other files; the list here is what to check when any of them changes:

- Item IDs are stable forever; new checks get new IDs (section 27).
- Gate result letters, evidence vocabulary, and the waiver format are cited by `../workflows/web-feature-workflows.md` exit criteria - wording changes there and here move together.
- The mapping tables (section 14) mirror the rule catalog's structure; a rule added to the catalog requires a mapping-row check.
- The examples file's cross-reference matrix (its section 14) points back to gate IDs used here; EX IDs and gate prefixes are shared vocabulary.
- The production controls file owns everything post-deploy; if a control there (PR-0xx) changes what it verifies, the corresponding RD item here references it, not re-verification.
- Line-count target: roughly 2,000-2,300 lines. Beyond that, split per-gate deep dives into their own files rather than shrinking the printable core.

End of file.

## 33. Copy-paste gate result block

The block below is the filled example of what lands in the PR description (template in 15.8). Copy it, adjust letters and notes, and keep the ordering stable so reviewers can scan it in seconds.

```
## Gate results

- PF: P - workflow WF-WEB-04; scope: orders route + filter bar + saved-sets dialog + filterSets table; budget baseline +8 KB; rollback via saved-filters flag
- CD: P - one note: dialog reuses ConfirmDialog (EX-09)
- SD: P - one fixed F: SD-06 key lacked userId (fixed via factory; logout trace passed)
- TS: CI green; human items: boundary walk done for savedSets payload (schema parse at actions.ts)
- FM: P - keyboard run logged; double-submit blocked by isPending guard; server re-validates via shared schema
- PM: P - size table +6.7 KB gzip on orders (limit 120 KB); LCP 2.1s; apply interaction 63ms; CLS 0.00; throttled run notes in PR
- AX: P - keyboard log + 40s recording; contrast pairs 7.9/4.6/5.2 (disabled state note); VoiceOver notes; 200% + 320px shots; axe 0 critical
- TN: P - criteria table in PR; 2 sampled tests explained; e2e seeded
- SE: N/A - no route additions or moves; titles/canonicals unchanged
- RD: pending - runs at deploy

Active waivers inherited: none
```

Notes on the conventions this block uses:

- A fixed `[F]` is stated inline ("one fixed F") with the item ID - history preserved, final state clear.
- `[N/A]` gates carry a one-line reason, always.
- Evidence pointers stay in the per-item Evidence lines of the run itself; the block summarizes and links.
- RD stays pending until the deploy checklist runs; the PR merges with RD pending only when the deploy is a separate, tracked step.

## 34. Known trade-offs in the gate design

Recorded so the next maintainer inherits the reasoning, not just the rules:

- **Sampling over exhaustion.** Reviewers sample two items rather than re-verifying every mark. Full re-verification would triple review time for marginal signal; the escape rate metric (section 18) watches the cost of this trade.
- **Diff scope over codebase scope.** Gates govern the changed surface, so a legacy violation next to the diff is not a failure. This is deliberate: gates that fail on pre-existing code get bypassed within a month. The modernization plan owns the rest.
- **Human evidence for judgment items.** Keyboard logs and screen-reader notes cannot be fully automated today; the recording culture (short clips) is the compensation for their subjectivity.
- **Ten gates, not twenty.** Every candidate item fought for a slot; items that duplicated CI checks or each other lost. New candidates must displace something or fill a documented gap (section 27.2).
- **Printability over tooling.** The file is plain markdown with fixed item lines so it can be printed, diffed, and quoted in PRs without tooling. If a gate platform is adopted later, the item IDs are the stable interface to migrate.

End of file.
