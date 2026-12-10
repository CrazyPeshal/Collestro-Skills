# Web Feature Workflows (WF-WEB-01 .. WF-WEB-09)

End-to-end recipes for the nine most common web feature shapes. Each workflow carries preconditions, numbered steps with per-step verification, decision points as trees, deliverables, failure points, and exit criteria. Rules cited as R-WEB-xx live in `rules/web-rule-catalog.md`; laws as LAW-WEB-xx in `laws/web-architecture-laws.md`; gates in `checklists/web-gate-checklists.md`.

## Table of contents

- [1. How to run a workflow](#1-how-to-run-a-workflow)
- [2. WF-WEB-01 - New page in Next.js App Router](#2-wf-web-01---new-page-in-nextjs-app-router)
- [3. WF-WEB-02 - Client-heavy interactive widget](#3-wf-web-02---client-heavy-interactive-widget)
- [4. WF-WEB-03 - Form with validation, server action, and optimistic UI](#4-wf-web-03---form-with-validation-server-action-and-optimistic-ui)
- [5. WF-WEB-04 - Data table with filters and pagination (URL state)](#5-wf-web-04---data-table-with-filters-and-pagination-url-state)
- [6. WF-WEB-05 - Auth flow: login, session refresh, protected routes](#6-wf-web-05---auth-flow-login-session-refresh-protected-routes)
- [7. WF-WEB-06 - Design-token adoption](#7-wf-web-06---design-token-adoption)
- [8. WF-WEB-07 - Image and font optimization pass](#8-wf-web-07---image-and-font-optimization-pass)
- [9. WF-WEB-08 - Migrating a CRA/Vite SPA to App Router](#9-wf-web-08---migrating-a-cravite-spa-to-app-router)
- [10. WF-WEB-09 - API route with validation and error contract](#10-wf-web-09---api-route-with-validation-and-error-contract)
- [11. Choosing between workflows and combining them](#11-choosing-between-workflows-and-combining-them)
- [12. Workflow failure taxonomy](#12-workflow-failure-taxonomy)
- [13. Maintenance and versioning of the workflow set](#13-maintenance-and-versioning-of-the-workflow-set)
- [14. Traceability: workflows to laws, rules, and gates](#14-traceability-workflows-to-laws-rules-and-gates)
- [15. Summary card](#15-summary-card)
- [16. Change log](#16-change-log)
- [Appendix A - Worked combination traces](#appendix-a---worked-combination-traces)
- [Appendix B - Condensed exit checklists (printable)](#appendix-b---condensed-exit-checklists-printable)
- [Appendix C - Deviations and conflict resolution in practice](#appendix-c---deviations-and-conflict-resolution-in-practice)
- [Appendix D - Scoping and estimation heuristics](#appendix-d---scoping-and-estimation-heuristics)
- [Appendix E - Adoption ladder for a team new to the workflows](#appendix-e---adoption-ladder-for-a-team-new-to-the-workflows)
- [Appendix F - Environment and tooling prerequisites](#appendix-f---environment-and-tooling-prerequisites)
- [Appendix G - When not to run a workflow](#appendix-g---when-not-to-run-a-workflow)
- [Appendix H - Evidence and telemetry each run leaves behind](#appendix-h---evidence-and-telemetry-each-run-leaves-behind)
- [Appendix I - The workflow habit in one page](#appendix-i---the-workflow-habit-in-one-page)

## 1. How to run a workflow

1. **Pick the workflow** by feature shape, not by ticket title. Section 10 has the selection table; a ticket often combines two workflows (a page containing a widget, a form inside a table).
2. **Check preconditions.** A workflow assumes its preconditions are true; if one is false, stop and resolve it first — most failed features trace to an unmet precondition, not a botched step.
3. **Execute steps in order with verification after each.** The **Verify** line is not optional ceremony: it is the cheapest moment to catch the step's characteristic failure. Skipping verification converts each step's failure point into a later debugging session.
4. **Record decision points.** When a step hits a decision tree, the chosen branch goes into the PR description with its reason; unrecorded branches are re-litigated at review.
5. **Exit only when the exit criteria are all green.** Exit criteria are deliberately few and objective; "it works on my machine" never appears in them.

Steps cite their enforcing rules. When a step and local reality conflict (constraints, deadlines), the resolution procedure is the laws file's conflicts section, and the deviation is written down like any other decision.

## 2. WF-WEB-01 - New page in Next.js App Router

**Goal.** A new route with server-rendered content, correct boundaries, loading/error handling, metadata, and deep-linkable state.

### Preconditions

- Next.js App Router project with `app/` directory; TypeScript strict (R-WEB-27).
- The route's data source exists and is reachable from the server (DB or internal API).
- Design or wireframe exists showing loading and empty shapes.
- If the route is user-specific: session mechanism works (WF-WEB-05 output).

### Deliverables

- Route file(s) under `app/<segment>/page.tsx` with layout-level `loading.tsx` and `error.tsx`.
- Metadata (static or generated) and, for dynamic params, `generateStaticParams` or a documented no-prerender decision.
- Gate evidence: component gate + performance gate snippets for the new route.
- A fresh-browser deep-link check recorded in the PR.

### Step 1 - Decide the rendering plan per region

Walk the decision tree for every region of the page:

```text
Does the region need interactivity on first paint (state, effects, handlers)?
├─ NO  → server component (default)
└─ YES → Can it be a leaf (one control, one input)?
         ├─ YES → client component at the leaf            [R-WEB-07]
         └─ NO  → client shell around the minimal subtree;
                   static siblings stay server-rendered
Does the region load heavy libraries (>40 KB)?
├─ YES → next/dynamic on intent + reserved skeleton     [R-WEB-42]
└─ NO  → direct import
Is the data per-user/volatile?
├─ YES → request-time rendering (no cache or short revalidate)
└─ NO  → consider static or ISR with a revalidate interval
```

**Verify.** Write the region inventory into the PR description (region → decision). Every `'use client'` file maps to a tree branch. Count: client components should be the minority; if they are the majority, re-walk the tree with the hydration-cost law in mind.

### Step 2 - Fetch data in the route (server side first)

1. Use the server data layer: direct DB access in the route, or a typed internal API client. Parse external responses at the boundary with the shared schema (R-WEB-31).
2. Pass only the fields the view needs to client components (R-WEB-03); serialize nothing a client component can fetch itself through the cache if the same data appears elsewhere on the client.
3. For data that client components also read (shared with the page), either keep it server-only or move the read entirely to the client cache — never both copies (LAW-WEB-01).

**Verify.** The route file contains no `'use client'` and no browser API. Run `next build`: the route appears in the build output with its rendering mode; a wrong-mode surprise (e.g. dynamic when you expected static) is investigated now, not at deploy.

### Step 3 - Write loading, error, and empty UI

1. Add `loading.tsx` per route segment with skeletons matching final layout dimensions (LAW-WEB-10, R-WEB-25).
2. Add `error.tsx` per segment: it is a client component; render the error message, a retry control, and log through the error reporting pipeline (never swallow).
3. Add `not-found.tsx` for expected misses (bad ids).
4. Design the empty state as a distinct branch with an action, not a variant of loading.

**Verify.** Three manual states: (a) throttle the network and observe the skeleton shape matches the loaded layout with no shift; (b) force an error (mock 500) and observe the retry loop works; (c) empty result shows the empty state, not the skeleton.

### Step 4 - Wire view state into the URL

1. Filters, tabs, page: search params with parse/serialize helpers (R-WEB-16, R-WEB-17).
2. The server route reads the same params, so a cold browser renders the same view (LAW-WEB-07).
3. Typing commits with `replace`; discrete actions with `push`.

**Verify.** Deep-link walk: copy the URL after interacting, open in a fresh profile, compare views pixel-by-pixel for content parity.

### Step 5 - Metadata and SEO surface

1. `export const metadata` (static) or `generateMetadata` (dynamic) with title template, description, canonical; Open Graph image via `opengraph-image` where social sharing matters.
2. Canonical URLs handle param noise: filters do not produce duplicate canonicals.
3. Structured data (JSON-LD) only where the page type has a schema (product, article).

**Verify.** `curl -s https://<env>/route | grep -i '<title>'` shows the expected title; the SEO gate checklist (gate 8) runs green.

### Step 6 - Boundaries and hydration check

1. Interact in a throttled profile: the first click answers (LAW-WEB-03).
2. No console hydration warnings; if any, fix the nondeterminism per R-WEB-09 before proceeding.

**Verify.** DevTools console clean; TBT under budget for the route class; hydration component count matches the region inventory from step 1.

### Step 7 - Tests and gates

1. Component/integration tests for the four states (R-WEB-55, R-WEB-25).
2. E2E happy path added to the route's critical-path set (R-WEB-58).
3. Run the component gate and the state/data gate sections relevant to the route.

**Verify.** CI green including e2e; gate checklists attached; PR description carries the region inventory, decision records, and deep-link evidence.

### Failure points

- **The page became one big client component** (step 1 walked lazily). Symptom: first-load JS jumps, TBT rises. Fix: re-walk the tree region by region.
- **Loading skeleton mismatch** (step 3 guessed dimensions). Symptom: CLS on navigation. Fix: measure the loaded layout and rebuild the skeleton.
- **Params that only the client reads** (step 4 skipped server read). Symptom: fresh browser loads unfiltered data, then filters client-side in a flash. Fix: read params server-side too.
- **Metadata exported but the page is client-only** (steps 1 and 5 disagree). Symptom: no SSR title. Fix: rendering plan first, metadata second.

### Exit criteria

- All six verification points recorded.
- Gates: component, state/data, performance, SEO pass.
- Deep-link and four-state walks documented.
- No hydration warnings; budgets not regressed.

### Data-path decision tree (companion to step 2)

Step 1's tree decides how a region renders; this tree decides how a region's data
travels. Walk it per data requirement, not per page — one page routinely mixes branches.

```text
Where does this region's data come from?
├─ Owned by this route alone, read at request time
│    └─ Fetch in the server component; pass only the view's fields down (R-WEB-03)
├─ Also read by client components after interaction
│    ├─ First paint does not need it
│    │    └─ Client cache owns the copy; the server renders nothing for it
│    └─ Needed at first paint AND after interaction
│         └─ One owner: the client cache, primed once server-side
│           (two live copies is a LAW-WEB-01 violation, not a trade-off)
├─ Rendered identically on other routes
│    └─ Key-factory cache entry (R-WEB-21); the route reads it, never
│       re-fetches privately with a one-off key
└─ Third-party / external API
     └─ Parse at the boundary with the shared schema (R-WEB-31), set
        `revalidate` explicitly (LAW-WEB-02), treat the payload as untrusted
```

**Verify.** For each requirement, the PR names its branch. The two-copy branch
requires a paragraph in the PR explaining why priming is safe (key equality,
serialization) — that paragraph is the review artifact.

### Worked example trace: orders list page

| Region | Rendering (step 1) | Data path (this tree) | Evidence in PR |
| --- | --- | --- | --- |
| Order stats strip | Server component | Route-owned fetch, props down | Fields listed, 4 props |
| Orders table | Server component | Route-owned fetch, same query | Shared loader function |
| Filter bar | Client leaf | URL params only, no data copy | Serialize/parse helpers |
| Row actions menu | Client leaf | Mutation via client cache | Key factory reuse shown |
| Live status badge | Client leaf | Client cache, 15 s stale time | Key family documented |

Trace through the steps: step 2 picked "route-owned fetch" for the table because
the client never reads orders outside this page; step 4 wired the filter bar to
search params so the cold-browser render is already filtered (LAW-WEB-07);
step 6 confirmed the only hydrated components are the two leaf controls —
the tree's promise, checked against the build output's client-component list.

### Verification recipes for WF-WEB-01

- **Deep-link parity (step 4).** Interact, copy the URL, open it in a fresh
  profile with a cold cache; diff the rendered DOM of the two sessions. Any
  content difference is a finding, not a flake.
- **Hydration hygiene (step 6).** Run the production build, open the route with
  the console filter `hydration`, interact through the primary flow; zero
  warnings is the pass bar. A warning fixed by suppression is a fail (R-WEB-09).
- **Mode surprise (step 2).** `next build` output names the route's mode. If it
  says `Dynamic` and the PR expected `Static` (or the reverse), stop and resolve
  before review — the mode encodes the caching decision the whole workflow
  leaned on.
- **Boundary count (step 6).** Count `'use client'` directives in the route's
  module graph; compare against the region inventory. A count above the
  inventory means a boundary leaked — usually a utility file carrying the
  directive it does not need.

## 3. WF-WEB-02 - Client-heavy interactive widget

**Goal.** A genuinely interactive region (kanban board, editor, planner, dashboard configurator) delivered without dragging the page's budget or the users' patience.

### Preconditions

- The widget's state machine is designed on paper or in the task: states, transitions, and which transitions hit the network.
- The widget's data sources are query-keyed (existing factories or new ones planned).
- A11y contract named: which APG pattern (grid, tree, combobox) the widget implements.

### Deliverables

- Widget folder: `<widget>/` with `state.ts` (machine or store), `api.ts` (mutations), components, and `README.md` documenting the state diagram.
- Lazy-loading wrapper with reserved-size skeleton.
- Keyboard contract test + failure-path mutation tests.

### Step 1 - Design the state machine before components

1. Enumerate widget states (viewing, dragging, editing cell X, saving, error) as a union (R-WEB-29, LAW-WEB-14).
2. Enumerate transitions and mark which are local (pure UI) and which end in a mutation (network).
3. Local transitions may live in `useReducer`; server-touching transitions route through the data layer's mutation hooks.

**Verify.** The state diagram in `README.md` shows every state and transition; a reviewer can trace a full user story (open, edit, save, fail, retry) through it without asking questions.

```text
[viewing] --click cell--> [editing cell]
[editing cell] --Esc--> [viewing]
[editing cell] --Enter--> [saving] --ok--> [viewing]
                        └─fail--> [error] --retry--> [saving]
[viewing] --drag start--> [dragging] --drop--> [saving order]
```

### Step 2 - Draw the client boundary around the widget

1. The widget root is a client component; the page hosting it stays server (R-WEB-07).
2. Inputs from server: props carry ids and initial data the widget cannot fetch (small); bulk data flows through the cache (R-WEB-03).
3. The widget root gets a `README.md` noting why the boundary is wide (the LAW-WEB-03 justification comment).

**Verify.** Build output: the widget chunk contains widget code only; page first-load JS unchanged within noise.

### Step 3 - Load the widget on intent

1. `next/dynamic` with `ssr: false` only if the widget needs browser-only APIs on mount; otherwise let it SSR and hydrate (LAW-WEB-06 prefers reachable content).
2. Reserve the widget's size with a skeleton (R-WEB-48).
3. Prefer trigger-on-scroll-into-view or trigger-on-click for below-fold widgets; nav-level widgets load with the page.

**Verify.** Network panel: widget chunk absent on page load, present after intent trigger; no layout shift at skeleton-to-widget swap.

### Step 4 - Implement local state with the machine

1. `useReducer` with the union from step 1; exhaustive switch with `assertNever` (R-WEB-30).
2. Hot transient state (drag positions, hover) stays in refs or the reducer without re-renders where possible; measured re-render scopes stay local (LAW-WEB-13).
3. Store subscriptions (if any) use selectors returning primitives or stable slices (R-WEB-12's third rung only when proven necessary).

**Verify.** Profiler: a full drag-edit-save interaction re-renders only the widget subtree; the page does not appear in the flame graph.

### Step 5 - Wire mutations to the machine

1. Each network transition calls one mutation with the optimistic triad if it is reversible (R-WEB-24) or staged progress if not (laws 17.2).
2. Machine transitions and mutation callbacks correspond one-to-one: `saving → ok → viewing` is `onSuccess`; `saving → fail → error` is `onError`.
3. Optimistic writes go through the shared key factories, not widget-private keys (R-WEB-21).

**Verify.** Failure-path test: mock the API to fail; assert the machine reaches `error`, the cache rolled back, and the UI shows retry (R-WEB-59).

### Step 6 - Implement the a11y contract

1. Follow the named APG pattern's keyboard map exactly (R-WEB-49, R-WEB-54); roving tabindex for grids/trees; Esc semantics for overlays.
2. Announce state transitions that matter (saved, error, item moved) via the persistent live region (R-WEB-52).
3. Provide the keyboard alternative for pointer-only interactions (drag → move buttons).

**Verify.** Keyboard walk completes a full user story without the mouse; screen reader announces save success and failure.

### Step 7 - Performance ceiling check

1. Profile the worst interaction (largest dataset the feature promises); frame budget held (LAW-WEB-05, R-WEB-47).
2. Virtualize only if locality fixes are insufficient (R-WEB-46).
3. Confirm compositor-safe animations.

**Verify.** Profiler trace attached to the PR; INP proxy (long tasks) under threshold on mid-tier throttling.

### Failure points

- **Machine drift:** components read booleans instead of the union (someone "just checked a flag"). Symptom: impossible states reappear. Fix: lint/grep for boolean reads; re-exhaustive the consumers.
- **Widget chunk loaded eagerly** (step 3 skipped). Symptom: budget regression. Fix: re-check the dynamic import and its trigger.
- **Drag state re-rendering the world** (step 4 used provider context for pointer positions). Symptom: jank during drag. Fix: move pointer state to refs/rAF, commit on drop.
- **Keyboard story broken by pointer-first design** (step 6 late). Symptom: the walk fails. Fix: implement the pattern's keyboard map before cosmetic iteration.

### Exit criteria

- State diagram documented and exhaustive; failure-path tests pass.
- Keyboard walk and SR announcements recorded.
- Budget and frame checks pass on mid-tier profile.
- Widget loads on intent with zero shift.

### Machine completeness checklist (companion to step 1)

Before components are written, the machine in `README.md` must survive this
checklist. Every "no" is a design gap to close on paper, where it costs minutes.

- [ ] Every state has a name a product person would use ("saving", not "flag2").
- [ ] Every transition names its trigger (event, not "sometime").
- [ ] Network transitions name their failure branch — no transition into a
      network state without a drawn fail path (R-WEB-59 tests it later).
- [ ] No state is reachable only by luck: walk each one back to a start path.
- [ ] Two states that differ by one datum are one state carrying the datum
      (editing with an id), not two states (LAW-WEB-14).
- [ ] The error state names who can recover: retry button, back, or reload.
- [ ] Interrupts are drawn: what happens to `saving` when the user navigates
      away or presses Esc mid-flight?

### Worked example trace: command palette

The widget: a palette opened by a shortcut, querying commands and entities.

1. **Machine (step 1).** `closed → open-empty → open-querying → open-results →
   open-detail`; `open-querying --fail--> open-error`. Esc from any open state
   returns to `closed`. The checklist caught one gap on paper: selecting a
   result during a in-flight query — resolved as "selection cancels the query
   via abort, then transitions".
2. **Boundary (step 2).** One client root; the page passes only the current
   user's id and the palette's keybindings hint. Commands load through the
   cache on open, not on page load.
3. **Load on intent (step 3).** Chunk is imported on first open (keyboard
   shortcut or button click). Skeleton reserves the palette's final size, so
   the first open does not shift the page (R-WEB-48).
4. **State (step 4).** `useReducer` with the union; the query string lives in
   the reducer, debounced effects dispatch `query-settled`; the in-flight
   request id is carried in state so stale responses are dropped by comparison,
   not by faith.
5. **Mutations (step 5).** The two commands that write (pin, archive) route
   through the shared mutation hooks with the optimistic triad (R-WEB-24);
   rollback returns the machine to `open-results` with the pre-command row.
6. **A11y (step 6).** APG combobox pattern: input owns focus on open, results
   are `listbox` options with roving focus, `aria-activedescendant` tracks the
   highlighted row, Esc and focus-out close and restore focus to the opener.
7. **Ceiling (step 7).** The worst case — 500 entities typed to two chars —
   profiles clean because results render in a windowed list; the trace is
   attached to the PR.

**Verify.** The palette keyboard walk (open, type, arrow, enter, Esc, reopen)
runs without a mouse; the failure-path test kills the network after `open-querying`
and asserts `open-error` with retry returning to `open-querying`.

### Verification recipes for WF-WEB-02

- **Chunk isolation (step 3).** Build, then grep the chunk graph for the
  widget's name: it must appear in its own chunk, referenced only by the intent
  trigger — never in the page's first-load entry.
- **Machine drift (step 4).** Grep the widget folder for boolean state reads
  (`isOpen`, `isLoading`) outside the reducer file. One hit is one drift.
- **Announcement timing (step 6).** The live region exists before the first
  mutation fires (persistent, not mounted on demand), and announces the
  settled outcome — success and failure — in one assertable string.

## 4. WF-WEB-03 - Form with validation, server action, and optimistic UI

**Goal.** A form that validates with one shared schema, submits through a server action with full server-side verification, gives staged or optimistic feedback, and survives failure gracefully.

### Preconditions

- The entity's schema fields and constraints are agreed (API contract exists or is being defined in the same PR).
- Server action infrastructure exists (`'use server'`, session middleware reachable).
- Decision made: which fields may be optimistic (reversible, low blast radius) and which must wait (irreversible).

### Deliverables

- `lib/schemas/<entity>.ts` — the single schema (R-WEB-37).
- Form component with labels, timing, and submit states (R-WEB-35, 36, 38, 39).
- Server action with the three checks (R-WEB-40).
- Failure-path tests and the form gate checklist.

### Step 1 - Define the schema once

1. Write the zod schema in `lib/schemas/`, exporting both the schema and `z.infer` type (R-WEB-34).
2. Include server-only extensions via `.extend()` (honeypot, captcha) in a server-side module importing the shared base.
3. Error messages are written for humans now, not defaulted later (R-WEB-38).

**Verify.** The schema imports resolve from both client and server code; a temporary `.parse()` in a scratch test proves both sides agree.

### Step 2 - Build the form on form semantics

1. `<form action={serverAction}>` (or client handler for multi-step flows); every field labeled with `htmlFor`; `name` attributes match schema keys (R-WEB-35).
2. No-JS check by design: the action path works without client script (LAW-WEB-06).
3. Autocomplete attributes where applicable (`name`, `email`, `one-time-code`).

**Verify.** Disable JavaScript and submit: the action runs; errors render; back preserves input. Re-enable JS for the rest of the flow.

### Step 3 - Client-side validation wiring

1. Hook the shared schema into the form library with `mode: 'onSubmit'`, `reValidateMode: 'onChange'` (R-WEB-36).
2. Errors render adjacent to fields with `aria-describedby` and `aria-invalid` (R-WEB-38).
3. Cross-field rules live in the schema via refinement, not in component booleans.

**Verify.** The timing walk from R-WEB-36 passes: pristine typing shows no errors; empty submit shows all; corrections revalidate only their field.

### Step 4 - Server action with the three checks

1. Order fixed: authenticate → authorize → parse (R-WEB-40).
2. Return typed results, never raw exceptions to the client: `{ ok: true, data } | { ok: false, fieldErrors?, formError }` as a union (LAW-WEB-14).
3. Rate-limit or idempotency-key mutating actions as the platform allows.

**Verify.** Direct POST to the action without a session returns auth failure; with a session but no permission returns 403; with permission and malformed payload returns field errors — all three tested with curl.

### Step 5 - Submit feedback model

1. Submit button states per R-WEB-39: pending (disabled, `aria-busy`, label change), error (re-enabled, focus to summary), success.
2. Optimistic feedback only for agreed reversible fields (step 0 decision); otherwise staged: "Saving… / Saved" with a persistent live region (R-WEB-52).
3. Double-submit prevented structurally (disabled + token/idempotency), not by hope.

**Verify.** Rapid double-click yields exactly one network call; pending and error states each observed once in a controlled run.

### Step 6 - Optimistic UI (only where agreed)

1. Apply the optimistic triad (R-WEB-24): snapshot in `onMutate`, rollback plus toast in `onError`, reconcile in `onSettled`.
2. The optimistic state is typed (LAW-WEB-14): `{ kind: 'optimistic', previous }` — the rollback is a state, not a hope.
3. Optimistic UI never unlocks follow-on capabilities that assume success (laws 17.9).

**Verify.** Failure-path test asserts rollback + visible error (R-WEB-59); success-path test asserts reconciliation shows server-authoritative values.

### Step 7 - Recovery, draft, and multi-step concerns

1. Long forms persist a draft (localStorage keyed by form id + user) with a schema version tag; stale drafts are dropped, not parsed.
2. Multi-step flows: steps are URL-addressable (`?step=`), guarded for illegal step combinations (LAW-WEB-07, LAW-WEB-14).
3. File uploads reserve their layout and announce progress.

**Verify.** Refresh mid-form restores the draft; navigating away and back keeps answers; the step guard rejects `/wizard?step=3` without step-1 completion.

### Failure points

- **Twin schemas** (step 1 skipped): client allows what server rejects; users lose work. Fix: one schema, both imports.
- **Validation too eager** (step 3 mode wrong): users scolded mid-typing; abandonment rises. Fix: timing walk.
- **Optimism without rollback** (step 6 incomplete): silent reverts (laws file case study 22.3). Fix: the triad is atomic.
- **The form that needs JS to submit** (step 2 skipped): floor walk fails; the fix is real form semantics, which is also the a11y fix.

### Exit criteria

- Schema single-source verified; server checks tested with direct requests.
- Submit states and timing walk recorded.
- Failure-path tests green; optimistic paths (if any) tested both ways.
- No-JS and keyboard walks pass on this form.
- Form gate checklist attached.

### Validation-timing and feedback decision tree (companion to steps 3 and 5)

```text
When does a field validate?
├─ Server-only concern (uniqueness, permission, balance)
│    └─ On submit; surfaced as a form-level or field-level server error
├─ Client-checkable format (email shape, length, pattern)
│    ├─ Field is cheap to re-check and users type fast
│    │    └─ Validate on blur, re-validate on change after first blur (R-WEB-36)
│    └─ Field errors would interrupt every keystroke (password meters aside)
│         └─ Validate on submit only; never on change before first submit
What feedback does the submit get?
├─ Action is reversible and low-risk (rename, toggle, reorder)
│    └─ Optimistic with the full triad: snapshot, rollback, reconcile (R-WEB-24)
├─ Action is irreversible or multi-step (delete, payment, invite-batch)
│    └─ Staged progress: pending state with honest stages, no fake success
└─ Action is slow but cancellable
     └─ Pending state + cancel control wired to the abort path
```

**Verify.** The PR records one line per field: its timing branch; one line for
the submit branch. Reviewers check the code against those lines, not against
their mood about forms.

### Worked example trace: invite teammates form

The feature: an owner invites 1-5 teammates by email with a role each.

1. **Schema (step 1).** One zod schema: `invites: array(min 1, max 5)` of
   `{ email: email(), role: enum(['admin','member','viewer']) }`. The client
   form and the server action import the same file; the action re-parses with
   the identical schema (R-WEB-37).
2. **Semantics (step 2).** A real `<form>` with one submit button; each row is
   a fieldset with a visually hidden legend "Invitee 1"; the remove-row control
   is a button, not a div with onClick.
3. **Timing (step 3).** Emails validate on blur and on change after first
   blur; roles never validate client-side (enum is trusted, no typing cost).
4. **Server action (step 4).** Order is fixed: authenticate, authorize
   (org ownership), parse, then act (R-WEB-40). The action returns a typed
   result union: `{ ok: true; invited: number } | { ok: false; issues: FieldIssue[] }`
   — never thrown strings, never raw adapter errors.
5. **Feedback (step 5).** Submit button shows "Inviting..." with
   `aria-busy`; the result union drives either a success announcement (live
   region: "3 invitations sent") or per-row server errors rendered next to the
   offending email input with `aria-describedby`.
6. **Optimism (step 6).** The invitee list (already-sent invites) updates
   optimistically on resubmit after a failure — reversible and reconciled by
   the mutation's `onSettled`. The *submission itself* is not faked as done:
   the button stays honest until the union returns.
7. **Recovery (step 7).** A failed batch keeps every entered row in the form
   (state survives, focus moves to the first offending row); navigation away
   with a dirty form prompts once.

**Verify.** Tests cover: valid batch, one bad email (row error, others kept),
server rejection on the third row, double-submit guard, and the dirty-navigate
prompt (R-WEB-55, R-WEB-59).

### Verification recipes for WF-WEB-03

- **Schema drift (step 1).** Grep the feature folder for hand-rolled regexes
  and `typeof` checks outside the schema file. A hit is drift toward two
  validation truths.
- **Server checks (step 4).** Read the action top-to-bottom: the three checks
  (identity, permission, payload) appear before any write, and nothing between
  them can early-return a success.
- **Error adjacency (step 5).** Keyboard to the first invalid field after a
  failed submit; the message is adjacent in the DOM, referenced by
  `aria-describedby`, and focus moved to the field — all three, or the form is
  not done.

## 5. WF-WEB-04 - Data table with filters and pagination (URL state)

**Goal.** A table whose filters, sorting, and pagination live in the URL, render server-side, and stay fast with local interactions.

### Preconditions

- Column inventory and sortable/filterable fields agreed; backend supports filter params or the filtering is client-side within a bounded page.
- Key factory exists or is planned for the table's resource.
- Fresh-browser deep-link behavior is an explicit requirement (it always is for tables).

### Deliverables

- Route reading filters from search params (server-rendered first page).
- Table components with four states; URL serializer pair tested round-trip.
- E2E covering filter → share → fresh-load → paginate.

### Step 1 - Define the URL contract first

1. List params: `status`, `q`, `sort`, `dir`, `page`, `pageSize`; define defaults and validation (unknown values fall back with a note, never crash).
2. Write `parseFilters(searchParams)` and `serializeFilters(filters)` as pure functions; test round-trip in a unit test (R-WEB-16).
3. Decide `replace` vs `push` per param class (R-WEB-17): typing = replace, pagination/sort/tab = push.

**Verify.** Unit test round-trips arbitrary filter objects through parse→serialize→parse; defaults documented in the serializer's doc comment.

### Step 2 - Server route reads the same params

1. The route parses params server-side, validates/coerces, and renders the first page server-side (LAW-WEB-07, LAW-WEB-06).
2. Invalid params produce the default view (or a 404 for malformed ids) — never a stack trace.

**Verify.** `curl "/route?status=refunded&page=3"` returns the filtered page's HTML with content (not an empty shell).

### Step 3 - Client interaction layer

1. Filter inputs hold drafts locally (R-WEB-15); commit on debounce/submit with `replace`.
2. Sort and pagination commit immediately with `push` and `scroll: false`.
3. Selection (row checkboxes) is local state with an explicit "copy link" when shareability is required (laws 17.4).

**Verify.** Typing does not flood history (DevTools history count); back/forward steps through *applied* filter states, not keystrokes.

### Step 4 - Data fetching and caching

1. Client refetches (if the table updates without navigation) use the key factory with full params (R-WEB-20, R-WEB-21).
2. Server render handles first paint; the client cache takes over for subsequent interactions — no double fetch of identical params on mount (use `staleTime` deliberately, R-WEB-23).
3. Mutations from row actions invalidate the narrowest family (R-WEB-22).

**Verify.** Network panel: navigation to the route issues one server render; client-side filter change issues one request with the full key; no duplicate concurrent requests.

### Step 5 - Table states and empty/edge handling

1. Four states per R-WEB-25; the empty state distinguishes "no data at all" from "no results for filters" with a clear-filters action.
2. Loading the next page appends with reserved height (no shift, R-WEB-48); page-size changes reset to page 1 explicitly.
3. Out-of-range page (deep link to page 999) clamps or 404s — the choice is written down.

**Verify.** Walk all four states plus the out-of-range deep link; observe no layout shift on page append.

### Step 6 - A11y and keyboard story

1. `<table>` semantics with `<th scope>`; sort buttons in headers with `aria-sort`; row actions reachable by keyboard (R-WEB-49, R-WEB-54).
2. Live region announces "43 results" after filter changes (R-WEB-52).
3. Focus policy: filter changes move focus to the results heading or announce; pagination preserves focus context.

**Verify.** Keyboard-only user completes: filter → results announced → sort → paginate → open row detail. Screen reader announces the result count.

### Step 7 - Performance and e2e

1. Column-level re-render locality: row memo + stable props (R-WEB-46) if profiling shows cost; virtualize beyond ~500 visible rows.
2. E2E: filter → copy URL → fresh context → assert identical view → paginate → assert page 2 (R-WEB-58).

**Verify.** CI e2e green; profiler trace on a 1,000-row sample attached if memoization was applied.

### Failure points

- **The URL contract grew organically** (step 1 skipped): params like `f_status`, `filter_status`, `status_new` accumulate. Fix: serializer owns naming; migration collapses legacy params.
- **Client and server disagree on parsing** (step 2 skipped): server default view, client filtered view, flash of wrong content. Fix: one parser shared.
- **History flooded by typing** (step 3): back becomes useless. Fix: replace/push discipline.
- **Empty state conflated with zero results** (step 5): support tickets "the table is broken". Fix: two distinct empty branches.

### Exit criteria

- Round-trip serializer tests green; deep-link e2e green.
- Four states plus out-of-range handled and observed.
- Keyboard walk recorded; announcements verified.
- No history flood; no layout shift; one request per interaction in the network panel.

### URL-contract decision tree (companion to steps 1 and 3)

Every interactive control on the table walks this tree once; the answers are
the URL contract, written as a table in the PR (param, type, default, serialization).

```text
Does the control change which rows are fetched?
├─ NO (column visibility, density, row expansion)
│    └─ Local component state; never enters the URL
├─ YES, and the view must survive share/refresh/back
│    ├─ Discrete choice (tab, page number, sort key, enum filter)
│    │    └─ Search param, push on change (R-WEB-17)
│    └─ Continuous input (free-text search, price range)
│         └─ Search param, debounced replace on typing,
│            push only when the user presses Enter or blurs
└─ YES, but derived (clear-all, per-column reset)
     └─ A control that removes params; never a magic param value
Is pagination server-side or client-side?
├─ Dataset unbounded or user-scoped (orders, invoices, audit log)
│    └─ Server-side: page + per-page params, keys in the query (R-WEB-20)
└─ Small, bounded, static (feature flags, team roster < 200)
     └─ Client-side: fetch once, paginate in memory, URL keeps the page param
```

**Verify.** For each param: parse function, serialize function, default when
absent — all three exist and round-trip (`parse(serialize(v)) === v`). A param
that fails round-trip is a finding before any component work is reviewed.

### Worked example trace: invoices table

The contract that came out of the tree, one row per control:

| Param | Shape | Default | Change event | Notes |
| --- | --- | --- | --- | --- |
| `q` | string, trimmed, max 80 | absent | debounced 300 ms replace | server-side LIKE filter |
| `status` | enum csv, max 3 | absent | push | multi-select checkboxes |
| `sort` | `field:dir` whitelist | `issued:desc` | push | server validates field list |
| `page` | int >= 1 | 1 | push | resets to 1 on any other param change |
| `per` | 25 \| 50 \| 100 | 25 | push | resets `page` too |

Degenerate cases, decided up front: `page=999999` past the last page renders
the empty state with a "back to page 1" link, not an error; `status` with an
unknown value is dropped by the parser (render with the default, never 500);
`q` longer than 80 is truncated at parse — the URL is state, and state has a
schema (R-WEB-31 applied to your own URL).

The server route reads the same params through the same parser (step 2), so
`/invoices?q=overdue&sort=issued:desc&page=3` cold-renders exactly what the
interacting user saw — the deep-link walk in step 7 diffing DOM proves it.

**Verify.** The param table above appears in the PR; the e2e test walks
filter -> sort -> page 2 -> copy URL -> fresh context -> assert identical
table state (R-WEB-58).

### Verification recipes for WF-WEB-04

- **Parser is the only reader (steps 1-2).** Grep the route and components for
  raw `searchParams` access outside the parser module. A second reader is two
  URL truths; consolidate before review.
- **Reset coherence (step 3).** Change `q` while on page 12: the resulting URL
  must not contain `page=12` against a now-shrunken result set. One automated
  assertion covers the whole class.
- **Sort whitelist (step 2).** `sort=;DROP` in the URL renders the default
  sort and logs nothing scary; the whitelist lives next to the parser.
- **Cache key equality (step 4).** The query key serializes the parsed params
  object with stable key order — two URL strings that parse equal must hit one
  cache entry (R-WEB-20).

## 6. WF-WEB-05 - Auth flow: login, session refresh, protected routes

**Goal.** Credential login, session persistence with refresh, route protection that is real (server-side), and logout that leaves nothing behind.

### Preconditions

- Auth backend exists (identity provider or internal session service) with its contract documented.
- Decision recorded: cookie-based httpOnly session (default) versus token-in-memory; rationale written (LAW-WEB-15).
- Middleware capability available (route-level server middleware).

### Deliverables

- Login route with accessible form (WF-WEB-03 applied to credentials).
- Session utilities: `getSession()` server-side, `requireUser()`, `requireRole()` used by actions and routes.
- Middleware protecting route groups; redirect-back mechanism (`?next=` validated).
- Logout flow clearing cookies and client caches.
- E2E: login → protected page → refresh → logout → protected page redirects.

### Step 1 - Session mechanics decided and implemented server-side

1. Default: httpOnly + Secure + SameSite=Lax cookie holding an opaque session id; server stores session records (LAW-WEB-15).
2. If tokens (OAuth/JWT): the access token lives in memory or httpOnly cookie; refresh tokens never in localStorage; roles in tokens are hints re-checked against storage (R-WEB-40).
3. CSRF strategy for cookie flows (double-submit or SameSite+origin checks) documented in one place.

**Verify.** Cookie flags inspected in DevTools (httpOnly, Secure, SameSite); no token in `localStorage` or `sessionStorage` (Application panel screenshot in PR).

### Step 2 - Login form

1. Build with WF-WEB-03: shared schema, server action verifying credentials with constant-time comparison path via the auth backend, generic failure message (no user enumeration), rate limiting per IP+identifier.
2. Success sets the cookie server-side and redirects to the validated `next` param (allowlist same-origin; reject absolute URLs).
3. Errors announce via live region; focus returns to the form.

**Verify.** Wrong password shows the generic error with no timing/enumeration signal; the `next` param rejects `https://evil.example` redirects.

### Step 3 - Protected routes and middleware

1. Middleware checks session presence and validity for route groups; missing/invalid → redirect to login with `next`.
2. **Client-side guards are UX, not security**: every protected action re-checks server-side (R-WEB-40); route-level checks are the real boundary.
3. Per-tenant scoping: session carries tenant; all queries include tenant in keys and filters (R-WEB-20).

**Verify.** `curl` the protected route without a cookie → 30x to login; with a valid-but-wrong-tenant session → 403. The UI hiding test: a user without permission can still reach nothing by URL.

### Step 4 - Session refresh and expiry UX

1. Refresh mechanism: sliding server-side expiry, or refresh-token rotation; rotation invalidates previous tokens (detects reuse).
2. Expiry UX: proactive refresh on activity (schedule from server-provided expiry); on expiry mid-flow, save state where possible and redirect with `next` back to the same view.
3. Concurrent-tab policy: sessions shared via cookie by default; document any per-tab quirks.

**Verify.** Simulated expiry (short TTL in a test env): user completes a form step, is redirected to login, returns to the same step with state preserved; refresh happens transparently on activity.

### Step 5 - Client cache and identity coupling

1. After login/logout, clear or scope the client cache: either `queryClient.clear()` on logout or per-user key scoping from the start (R-WEB-20: keys include user/tenant).
2. Per-user data never persists to localStorage caches without the user-id in the key and a logout purge (R-WEB-13's edge case rules).
3. Identity state (`useSession`) reads from the server-verified session (RSC or `['me']` query), never from a client-decoded token as authority (R-WEB-40).

**Verify.** Logout then login as user B: no user-A data flashes anywhere (manual walk + e2e); key scoping grep confirms user/tenant in shared-resource keys.

### Step 6 - Logout and cleanup

1. Logout invalidates the server session (not just the cookie), clears cookies with matching attributes, purges client caches and service-worker data if any.
2. Logout is a POST (CSRF-safe), not a GET link.
3. After logout, protected routes redirect with `next` to where the user was.

**Verify.** After logout: server session record invalidated (API rejects the old cookie); back button on a protected route redirects to login.

### Step 7 - Tests and adversarial checks

1. E2E: full lifecycle (step deliverables list).
2. Adversarial checklist: replayed old cookie rejected; `next` param injection rejected; role escalation via token edit rejected (server re-checks).
3. A11y: login and MFA forms pass the form gate; error states announce.

**Verify.** E2E green including the adversarial scenarios scripted as tests; form gate attached.

### Failure points

- **Token in localStorage** (step 1 deviation unrecorded): XSS exfiltration surface. Fix: httpOnly cookies or in-memory with refresh; document the exception if legacy requires it.
- **Client-only route guards** (step 3): "hidden" routes callable by URL. Fix: middleware + server action checks; client guards only redirect UX.
- **Cache bleed between users** (step 5): user A's dashboard flashes for user B. Fix: user/tenant-scoped keys + purge on logout.
- **Session expiry mid-form** (step 4 unhandled): lost work and rage. Fix: state-preserving redirect flow.

### Exit criteria

- Cookie/flag verification recorded; no client-stored tokens.
- Adversarial tests (replay, injection, escalation) green in CI.
- Cache scoping verified across a user switch.
- Expiry UX exercised with state preservation.
- Auth-related gate sections pass.

### Session-mechanics decision tree (companion to step 1)

Decide once, write the answer down, build everything else on it:

```text
Where does the session token live?
├─ HttpOnly, Secure, SameSite=Lax cookie (default choice)
│    └─ Server components and middleware can read it; JS cannot; XSS cannot steal it
├─ Authorization header with a bearer token in memory
│    └─ Only for native-app-shared backends; accept the refresh complexity
└─ localStorage / sessionStorage
     └─ Do not build this; XSS reads it in one line (LAW-WEB-15)
Who enforces protection?
├─ Middleware for coarse gating (redirect anonymous to login)
│    └─ Fast, cookie-only checks; no DB in middleware
├─ Per-route/per-action checks for authorization (role, ownership)
│    └─ The only place authz is decided; middleware never authorizes
└─ Client-side-only gating (hidden nav without server enforcement)
     └─ Do not build this; it is decoration, not protection
How does refresh work?
├─ Sliding cookie session, server-verified per request
│    └─ Simplest; no client refresh code exists to be wrong
├─ Short access token + rotating refresh token
│    └─ Refresh on 401 via a single choke point (the client), with a
│       single-flight lock so N parallel 401s trigger one refresh
└─ Refresh in multiple components "where convenient"
     └─ Do not build this; races and token storms follow
```

**Verify.** The three decisions (storage, enforcement, refresh) appear in the
PR as three checked lines; every code path that touches the token agrees with
them. A fourth path discovered later is a defect, not an optimization.

### Worked example trace: session dies mid-mutation

The scenario every app hits: the user fills a long form, their access token
expires, they hit submit.

1. The mutation posts; the API answers 401 with a machine-readable code.
2. The single-flight client sees the code, locks, refreshes once; the five
   parallel requests that failed in the same second all await the one refresh.
3. On success: the failed mutation retries once automatically; the user never
   saw an error. On refresh failure: the client clears cache identity data
   (step 5), redirects to login with `?next=<current url>` (LAW-WEB-07 — the
   user lands back where they were after authenticating).
4. The form's state survived the round trip (it was client state, never
   server-held), so the retry submits exactly what the user typed.

**Verify.** A test forces expiry (short TTL in the test env), submits, and
asserts: one refresh call on the wire, one retry, no error surface, form data
intact. The negative test: refresh fails -> login redirect carries `next` ->
post-login navigation restores the route.

### Verification recipes for WF-WEB-05

- **No authz in the client (steps 3, 4).** Remove the session cookie in a
  fresh profile and request a protected route's data URL directly: the answer
  is 401/redirect, never data. Hidden-until-login is not a control (R-WEB-40).
- **Logout completeness (step 6).** After logout, back-button into the app
  shows no cached user data; the cache is cleared and the bfcache-safe pages
  re-check the session on activation.
- **Single-flight (step 4).** Throttle the network, open a page firing five
  queries with an expired token: exactly one refresh request appears; the
  other four await it.
- **Login surface (step 2).** The login form meets WF-WEB-03's rules in full —
  auth forms are forms; autocomplete hints (`autocomplete="current-password"`)
  are present and password managers work.

## 7. WF-WEB-06 - Design-token adoption

**Goal.** Move a feature (or a codebase) onto a token system (colors, spacing, typography, radii, shadows, motion) so themes and density changes are variable edits, not selector hunts.

### Preconditions

- Token inventory drafted (naming, scales, semantic roles) and agreed with design.
- Cascade layers declared (R-WEB-08): `reset, vendor, base, components, utilities, themes`.
- Decision recorded: CSS custom properties as the runtime mechanism (over CSS-in-JS theming) with reasons.

### Deliverables

- `tokens.css` (or generated equivalent) defining primitive and semantic tokens.
- Theme layer consuming tokens per theme (`:root`, `[data-theme='dark']`, density variants).
- Contrast assertions computed in CI (R-WEB-53).
- Migration report: before/after hardcoded value counts.

### Step 1 - Name and layer the tokens

1. Two tiers: primitives (`--color-blue-500`) and semantics (`--color-action`, `--text-body`, `--space-md`). Components consume semantics only (R-WEB-08).
2. Naming is role-based, not value-based (`--color-danger` not `--color-red`); the theme layer remaps roles per theme.
3. Motion and z-index are tokens too (`--motion-fast`, `--z-modal`).

**Verify.** Component layer grep: zero raw hex/px in component styles after migration scope; every consumed variable resolves.

### Step 2 - Wire themes through the variables

1. Theme switches set attributes on the root (`data-theme`), applied inline-before-first-paint to avoid FOUC shifts (LAW-WEB-10's dark-mode edge case).
2. Each theme redefines semantic tokens; components and specificity never change per theme (laws 17.8).
3. Density/scale variants follow the same mechanism.

**Verify.** Theme toggle flips with zero specificity changes in DevTools (Elements panel shows only variable changes); no paint shift on load in either theme.

### Step 3 - Migrate components in bounded passes

1. Per component: replace raw values with semantic tokens; move overrides to variables; delete descendant chains (R-WEB-08).
2. One component family per PR; visual regression screenshots in the PR.
3. Do not mix token migration with layout changes; keep diffs mechanical.

**Verify.** Before/after screenshots reviewed; hardcoded-value count trends down (report in PR); no specificity escalations added.

### Step 4 - Compute the accessibility floor

1. Assert contrast for every semantic text/background pair per theme in CI (R-WEB-53).
2. Assert focus-visible styling exists as a token (`--focus-ring`) and is consumed by interactive components.
3. State tokens (hover, disabled, selected) are defined per theme, not per component.

**Verify.** Contrast CI job green for all themes; axe run on migrated pages passes color rules.

### Step 5 - Document consumption rules

1. Components may consume semantic tokens only; new primitives require a design review.
2. `!important` remains banned outside the sanctioned utility layer (R-WEB-08).
3. Third-party styling lives in `vendor`; overrides happen via variables where the vendor exposes them, vendor-layer patches otherwise.

**Verify.** The token README lists the rules; a sample vendor override shown in the PR demonstrates the pattern without specificity escalation.

### Failure points

- **Value-based names** (`--color-red` consumed for "error"): dark mode maps it wrong. Fix: role-based semantics (step 1).
- **Theme applied after paint** (step 2): FOUC shift flagged by CLS. Fix: inline attribute before first paint.
- **Migration mixed with redesign** (step 3): unreviewable diffs. Fix: split PRs.
- **Components consuming primitives** (step 5 ignored): theming silently breaks. Fix: lint rule against primitive consumption in components.

### Exit criteria

- Token files merged; semantic consumption enforced by lint.
- All themes pass contrast CI; no specificity escalations added.
- Migration report shows the hardcoded count dropping to the agreed floor.
- Theme toggle verified paint-stable.
### Token-candidacy decision tree (companion to step 1)

Not every value becomes a token. Over-tokenizing is its own maintenance tax;
walk each candidate value class through this tree before it enters the token files.

```text
Does the value express a design decision (role, rhythm, hierarchy)?
├─ NO (a one-off illustration offset, a marketing banner quirk)
│    └─ Leave it local to the component; tokens are not a dumping ground
├─ YES, and it changes with theme (colors, shadows, focus ring)
│    └─ Semantic token consumed by components, redefined per theme
├─ YES, and it changes with density or scale (spacing, radii, font sizes)
│    └─ Scale token consumed via calc/refs; components never hardcode px
└─ YES, but only one value will ever exist (content widths, z-index bands)
     └─ Primitive token, single definition, no theme variance
Does the component consume it directly?
├─ Components consume semantic tokens only (color-danger, space-4)
└─ Raw primitives consumed by components
     └─ Do not build this; it defeats the theme layer by construction
```

**Verify.** The token files' diff shows role-based names only; a reviewer can
point at any token and name the design decision it encodes in one sentence.

### Worked example trace: settings page dark-mode retrofit

The feature: an existing settings page gains dark mode and a compact density
toggle, using the token system adopted in steps 1-3.

1. **Census (step 1 prep).** Grep the page's components for hex codes, rgb(),
   px values, and z-index literals: 23 hits across 6 components. Each hit is
   mapped to a semantic token or marked "leave local" with a reason.
2. **Tokens (step 1).** Nine new semantic tokens (surface-raised, text-muted,
   border-subtle, focus-ring, and five state colors), defined for light and
   dark in the theme layer; two density tokens wired to the compact toggle.
3. **Migration (step 3).** One PR per component family: values replaced,
   descendant-chain overrides deleted, before/after screenshots attached.
   The hardcoded count drops 23 -> 4 (the four are documented one-offs).
4. **Contrast (step 4).** The new text-muted on dark surface fails the first
   CI run at 4.1:1; the token value is corrected to pass 4.5:1 before merge —
   this is the system working, not a delay.
5. **Toggle (step 2 output).** The density toggle sets `data-density` on the
   root before first paint from the user's stored preference; no shift is
   measurable on toggle in either direction.

**Verify.** The PR carries the census table, the corrected contrast job, and a
toggle recording showing zero layout movement; the next component that needs
"muted text" consumes the token instead of inventing a fourth gray.

### Verification recipes for WF-WEB-06

- **Consumption audit.** Lint rule: component styles may reference semantic
  tokens and nothing else; a new raw hex in a component fails CI, not review.
- **Theme parity.** A CI job renders the migrated page in both themes and
  asserts identical DOM structure — theming changes variables, never markup.
- **Escape hatch ledger.** Every `!important` and every "leave local" value
  lives in the token README's ledger with a reason and an owner; unledgered
  escapes are findings.

## 8. WF-WEB-07 - Image and font optimization pass

**Goal.** Take an existing route (or the app shell) and bring its images and fonts inside budget: LCP element served at the right size in the right format, zero layout shift from media, fonts that do not swap visibly or block paint.

### Preconditions

- A route or set of routes is chosen; the pass is scoped, not aspirational.
- Budget numbers exist (R-WEB-41): target LCP, CLS ceiling, and a page-weight ceiling.
- A production build and a deploy preview exist; media results on dev servers mislead.
- Access to real traffic shapes if available (which images are actually seen, at which viewports).

### Deliverables

- Asset census table (per route: images, formats, served sizes, candidates).
- Optimized images: right format, right intrinsic sizes, `sizes` set, priority hints on the LCP image.
- Font strategy: self-hosted subsets, metric-compatible fallbacks, explicit `font-display`.
- Reserved space everywhere media loads async (LAW-WEB-10).
- Before/after field or lab numbers: LCP, CLS, transferred bytes for the scoped routes.
- CI budget entries updated so the wins are locked (R-WEB-41).

### Step 1 - Census and baseline

1. List every image and font the scoped routes load: markup images, CSS backgrounds, favicon set, OG images, icon fonts (icon fonts are a smell; plan their retirement).
2. Record per image: intrinsic size, served size, format, whether it is the LCP element, above/below fold.
3. Baseline lab run on the deployed preview: LCP, CLS, total transfer, per-route. Save the trace; every later claim compares against it.

**Verify.** The census table exists with real numbers (viewed in DevTools, not guessed), and the baseline trace file is attached to the PR. A pass without a baseline cannot prove its wins.

### Step 2 - Decide format and sizing per image

Walk the census through this tree:

```text
What kind of image is it?
├─ Decorative or duplicated by text (background flourish, gradient wash)
│    └─ Question whether it should exist; CSS may replace it outright
├─ Icon / small UI glyph
│    └─ Inline SVG (styled by CSS) or sprite; never a raster icon font
├─ Content image with stable aspect (product photo, article figure)
│    └─ next/image with width/height or fill + aspect-ratio wrapper (R-WEB-48)
├─ User-generated (avatars, uploads)
│    └─ Loader + allowlisted remote patterns, enforced size caps,
│       reserved space, error fallback box
└─ Full-bleed hero / LCP candidate
     └─ Priority hint (fetchPriority="high", no lazy), preloaded,
        responsive sizes so phones do not pull the desktop file
Format, if raster:
├─ Photographic  -> AVIF with WebP fallback (the framework handles both)
├─ UI screenshot / flat art -> WebP/PNG by palette; SVG if vector-able
└─ Animated -> video or CSS/SVG animation; never GIF in the critical path
```

**Verify.** The census table gains two columns (decision, resulting format/widths). Every LCP-candidate image has an explicit decision; "default" is not a decision.

### Step 3 - Apply the framework image path

1. Use `next/image` with explicit `sizes` that match the actual layout width at each breakpoint — a wrong `sizes` is the silent budget killer (desktop file on a phone).
2. The LCP image gets `priority` (or `fetchPriority="high"`) and is never `loading="lazy"`; everything below the fold is lazy by default.
3. Wrap `fill` images in a container with a locked aspect ratio so the reserved space is real before bytes arrive (LAW-WEB-10).
4. Delete ad-hoc `<img>` handling code the framework now owns (manual srcset builders, resize scripts).

```tsx
// Good: sizes matches the layout, priority on the LCP image
<div className="relative aspect-[16/9]">
  <Image
    src={cover.url}
    alt={cover.alt}
    fill
    priority
    sizes="(max-width: 768px) 100vw, 768px"
    className="object-cover"
  />
</div>
```

**Verify.** Network panel on the preview at mobile emulation: the LCP image's fetched width matches the rendered slot (no desktop file), priority starts the request before the JS bundle, and below-fold images do not appear until scroll.

### Step 4 - Remote and user-generated images

1. Allowlist remote patterns explicitly; an open loader is an open redirect for image bytes and a privacy hole.
2. Enforce maximum input dimensions at upload; do not optimize garbage in, do not ship a 6000 px avatar.
3. Every remote image has a reserved box (aspect or fixed height) and an error fallback — a dead URL must not shift or blank the layout.
4. Thumbnails are generated server-side at display sizes; the client never downloads a original to show a 48 px row.

**Verify.** The upload path rejects oversized inputs with a clear message; a deliberately broken remote URL in staging renders the fallback box with zero CLS contribution.

### Step 5 - Fonts: self-host, subset, and metric fallbacks

1. Self-host through the framework's font loader (`next/font`): subsets narrowed to the scripts actually used; weights pruned to those in the design (4 weights, not 12).
2. `display: swap` with a metric-compatible fallback (`adjustFontFallback`): the fallback occupies the same box so the swap does not reflow text (LAW-WEB-10).
3. Preload only the one or two weights used at first paint; the rest load on use.
4. Icon fonts are replaced by SVG sprites during this pass, not "later".

```ts
// Good: subset, two weights, automatic metric fallback
import { Inter } from 'next/font/google';
export const inter = Inter({ subsets: ['latin'], weight: ['400', '600'] });
```

**Verify.** The swap is invisible in a throttled recording (no text jump at swap time); the font waterfall shows at most two preloaded font files; the CSS carries the size-adjust fallback.

### Step 6 - Preload, preconnect, and render-path trim

1. Preconnect to the origins that serve above-fold media before the CSS parses; preloading third-party hosts you do not control is banned (wasted bytes, double-fetch risk).
2. No preload of resources the first paint does not need; each preload entry names the paint it serves.
3. CSS background images used above the fold are either inlined, converted to `<img>` (so they can be prioritized), or preloaded deliberately.

**Verify.** DevTools coverage and the network waterfall: no preload sits unused at load end; the LCP resource starts before the stylesheet finishes.

### Step 7 - Re-measure, lock, and gate

1. Repeat the step-1 lab run on the same preview URL; record deltas.
2. Field-check where possible (RUM or the next release's data): lab wins that do not appear in the field are re-investigated, not celebrated.
3. Update the CI budgets (R-WEB-41) so the new numbers are the floor, not the peak; a regression gate without a number is a wish.
4. Run the performance gate sections for the scoped routes; attach evidence.

**Verify.** The PR shows before/after pairs: LCP improved or already under target, CLS contribution from media at zero, transfer for the route down by the census-estimated amount. Budget entries merged.

### Failure points

- **Wrong `sizes`** (step 3 guessed). Symptom: mobile pulls desktop-width files; transfer barely moves despite AVIF. Fix: read the layout widths per breakpoint and set `sizes` from them.
- **Skeleton without a ratio** (step 3 skipped the aspect lock). Symptom: CLS persists post-migration, attributed to "images" in the report. Fix: aspect-ratio wrapper or explicit dimensions.
- **Font swap shift** (step 5 skipped metrics). Symptom: CLS spike at swap on slow networks; text reflows a full line. Fix: metric-compatible fallback.
- **Priority on everything** (step 3 over-applied). Symptom: bandwidth contention; LCP actually regresses. Fix: one priority image per route, the real LCP element.
- **OG/preview images forgotten** (census scoped to the page body). Symptom: shares still hit the old unoptimized pipeline. Fix: include OG generation in the census.
- **Budget not updated** (step 7 skipped). Symptom: the next feature slowly re-inflates the route; the pass's wins evaporate within a quarter. Fix: budgets are a deliverable, not a bonus.

### Exit criteria

- Census, decisions, and before/after numbers recorded in the PR.
- Media-driven CLS is zero on the scoped routes (lab trace shows no media in the shift attribution).
- LCP under target with the right-size file on mobile emulation.
- Font swap is metric-safe; at most two preloaded font files.
- CI budgets updated and green; performance gate evidence attached.


## 9. WF-WEB-08 - Migrating a CRA/Vite SPA to App Router

**Goal.** Move a client-rendered SPA (Create React App, Vite, or similar) onto Next.js App Router incrementally, preserving URLs, behavior, and the team's ability to ship during the migration.

### Preconditions

- A route inventory exists: every URL pattern, its data needs, its interactivity level, and its traffic (top routes by views).
- E2E coverage of the primary flows exists or is built first — a migration without a behavioral safety net is a rewrite.
- Auth mechanics are located in code (token storage, guards, refresh) — they move last and carefully (WF-WEB-05).
- The team agrees migration PRs are migration-only: no feature work rides along, no "small cleanups".

### Deliverables

- Route inventory table with per-route: rendering decision, data decision, owner, status.
- Hybrid host configuration (both routers coexisting) or a documented cutover branch strategy.
- Migrated routes in App Router with parity: URL, DOM structure of content, loading and error behavior.
- Global concerns migrated deliberately: fonts, global CSS, providers, error boundary, analytics.
- Budget and parity evidence: per-route first-load JS before/after, deep-link parity checks, e2e suite green on both stacks during the transition.

### Step 1 - Inventory and decide the migration shape

Walk the shape decision once, in writing:

```text
How many routes, how tangled is the global state?
├─ Few routes, weak globals (a marketing SPA, a small dashboard)
│    └─ Big-bang cutover on a branch is viable; timebox it hard
├─ Many routes or strong globals (stores, root-level auth, theme systems)
│    └─ Strangler: host App Router alongside; migrate route by route
└─ Mostly static content + a few interactive islands
     └─ Strangler with server components first; islands last (WF-WEB-02)
Strangler specifics:
├─ App Router can mount under a path prefix while the SPA serves the rest
├─ Or reverse-proxy split: legacy server keeps un-migrated paths
└─ Navigation between the two worlds must be full-page at first
   (correctness), later upgraded to client-side where both are migrated
```

**Verify.** The inventory table has a row per route with traffic and tangle notes; the shape decision (cutover vs strangler, host mechanism) is one paragraph in a committed doc, not a Slack thread.

### Step 2 - Stand up the hybrid host

1. Scaffold the App Router app with `app/` and the legacy app mounted per the chosen mechanism; build and deploy the hybrid skeleton with zero migrated routes to prove the host works before any real route moves.
2. Establish the URL parity contract now: no redirects invented "temporarily"; a migrated URL byte-identical to the legacy URL (query params included).
3. Decide the shared-chrome strategy: during strangling, the shell (nav, footer, theme) renders once per world; visual differences at boundaries are accepted and tracked, not papered over with global CSS.

**Verify.** The deployed hybrid serves the SPA untouched and `/app-router-health` (a throwaway route) renders; the URL contract line exists in the migration doc.

### Step 3 - Migrate globals deliberately

1. Fonts move via `next/font` (WF-WEB-07 step 5 semantics); global CSS moves into the root layout with an import-order audit — specificity collisions between the two stacks surface here (LAW-WEB-08).
2. Providers (theme, client cache, feature flags) move into a client root layout component; anything reading `window` at module scope is refactored behind guards or effects (R-WEB-09: deterministic render).
3. Analytics/error-reporting bootstrap moves to the layout; verify it fires on server-navigations, not just full loads — the classic migration miss.

**Verify.** On the health route: fonts identical, theme toggles, the error-reporting test error is captured, and analytics fires on a client-side navigation. Console is clean of hydration warnings.

### Step 4 - Migrate leaf routes first (read-only pages)

1. Order by traffic-value over tangle: high-traffic read-only pages first — they prove the pipeline and bank the wins (LCP drop from server rendering).
2. Per route: server component fetches what it can (WF-WEB-01 steps 1-2); client-only behaviors become leaf boundaries; the legacy page's DOM for content is compared (structure, not class names).
3. Delete the legacy route's code in the same PR — dead routes are how both stacks stay alive forever.

**Verify.** Per migrated route: e2e for its flow passes, deep-link walk passes (fresh profile, cold cache), first-load JS for the route recorded and below the legacy number. Two stacks, one URL: the proxy sends the path to App Router now.

### Step 5 - Migrate data-dependent routes

1. Decide per route with WF-WEB-01's data-path tree: server-owned reads move into server components; interaction-lived data stays in the client cache — bridged once, not duplicated.
2. If the client cache must survive navigation between migrated and legacy routes (session-scoped data), the provider lives at the shared root and both stacks mount under it; document which keys are authoritative (LAW-WEB-02: one stale path per key).
3. Mutations move with their routes; optimistic triads and invalidation maps come along unchanged (they were stack-independent if R-WEB-22 was followed).

**Verify.** Network panel during a legacy -> migrated -> legacy navigation: no duplicate fetch of the same key family, no 401 storms, mutations from the migrated route invalidate what they always invalidated (check a dependent view updates).

### Step 6 - Migrate interactive islands

1. Widgets migrate as client leaves per WF-WEB-02; their chunking usually improves because App Router splits per segment instead of one SPA bundle.
2. State machines and stores that predate the migration get their placement re-derived (LAW-WEB-12) — a migration is the one moment "we always did it this way" loses the argument.
3. Drag-and-drop, editors, canvas-heavy things keep their libraries; the boundary is the line where their props cross.

**Verify.** Profiler comparison per island: re-render scope not wider than legacy; widget chunk not in the route's first-load entry; keyboard contract test passes.

### Step 7 - Auth, middleware, and protected routes

1. Implement WF-WEB-05's session decision on the App Router side; middleware does coarse gating, routes/actions do authz. The SPA's token storage (often localStorage) is retired here, not ported (LAW-WEB-15).
2. Protected legacy routes must already be server-gated before their migration; if they were client-gated, fix the gate first — migration does not launder a security hole.
3. Login redirect contract (`next` param) preserved byte-for-byte across both stacks during the transition.

**Verify.** The adversarial checks from WF-WEB-05 run against both stacks: direct data-URL access without a session fails identically; refresh single-flight works on migrated routes.

### Step 8 - Retire the legacy stack and lock the gains

1. Last legacy route moves; the SPA build, its router, its polyfill set, and the host split are deleted in one closure PR — the deletion is the migration's payoff (LAW-WEB-04: bytes are paid until removed).
2. Budgets re-baselined per route in CI; the legacy numbers stay in the migration doc as the "before" record.
3. A parity sweep: crawl every internal URL, compare status, title, and content presence against the inventory; every mismatch is fixed or accepted in writing.

**Verify.** The repo has one router; the e2e suite, a11y walks, and budgets are green on the unified stack; the migration doc's checklist shows every route closed with evidence links.

### Worked example trace: 40-route admin SPA

A Vite SPA with a global store, 40 routes, localStorage tokens.

- **Shape (step 1).** Strangler via reverse-proxy split; inventory showed 6 routes carried 80% of traffic.
- **Skeleton (step 2).** Deployed week 1; the proxy rule table lived in the migration doc and was the only merge-queue-relevant config change.
- **Globals (step 3).** The store provider wrapped both stacks at the shared root for six weeks; two module-scope `window` reads surfaced as build failures, fixed with guards.
- **Leaves (step 4).** The six traffic routes first: settings profile, list pages. First-load JS dropped 38-52% per route; the team stopped arguing about the migration after the first LCP graph.
- **Data (step 5).** One bridged key family (current user) stayed authoritative in the client cache during the transition; the doc named it, and a comment in the key factory warned it is transitional.
- **Islands (step 6).** The scheduling calendar moved as one client leaf; its chunk left the main bundle, cutting legacy's fixed 610 KB entry to a 190 KB shared entry.
- **Auth (step 7).** localStorage tokens replaced by HttpOnly cookies at week 9 — the security review that had been blocking the migration closed with it.
- **Retire (step 8).** Week 11: one router, 40 routes closed, budgets re-baselined. The inventory table became the release-notes backbone.

**Verify.** The closure PR's checklist shows all eight steps' verify lines collected; the migration doc is archived with the inventory as the permanent record of what moved and why.

### Failure points

- **Migrating globals last, routes first** (step 3 skipped). Symptom: every migrated route "almost works" — fonts flash, providers missing, analytics blind. Fix: globals before the first real route.
- **URL "improvements" mid-migration** (step 2 contract ignored). Symptom: bookmarks break, SEO dips, the team hunts ghosts. Fix: byte-identical URLs; improvements are separate PRs after retirement.
- **Both copies of data** (step 5 bridged badly). Symptom: stale/incorrect values depending on entry path; flaky bug reports. Fix: one authoritative owner per key family, named in the doc.
- **Client-gated auth ported as-is** (step 7 shortcut). Symptom: "migration broke login" is actually a pre-existing hole becoming visible. Fix: server-gate first, then migrate.
- **Legacy code lingers** (step 4/8 deletions skipped). Symptom: bundle grows instead of shrinking; two stacks to test forever. Fix: deletion is part of the route's definition of done.
- **E2E gap** (precondition unmet). Symptom: parity is argued by screenshots in review; regressions ship. Fix: stop migrating, build the behavioral net first.

### Exit criteria

- One router in the repo; the legacy build pipeline deleted.
- URL parity verified by crawl; no invented redirects.
- Per-route budgets re-baselined and green; first-load JS flat or down on every migrated route.
- Auth meets WF-WEB-05 on the unified stack; adversarial checks pass.
- The migration doc (inventory, decisions, evidence links) is committed.


## 10. WF-WEB-09 - API route with validation and error contract

**Goal.** A route handler (or the backend of a server action) that validates everything it receives, authenticates and authorizes before it acts, returns a typed error contract the client can code against, and never leaks internals.

### Preconditions

- The error contract shape is decided app-wide (one result union, machine-readable codes) or this route's PR proposes it for the app.
- A schema library is in the shared dependencies; the route's input schema will live in a shared module (R-WEB-37).
- Logging/monitoring pipeline exists with a place for structured request logs.
- It is known who calls this route: only the app's own client, partner integrations, or the public internet — the answer changes the hardening steps.

### Deliverables

- The route module: schema parse, identity/permission checks, handler, error mapping, cache headers.
- The shared contract module: input schema, result union type, error codes enum — imported by both the route and its client (R-WEB-37).
- Tests: happy path, each error code, adversarial inputs (oversized, malformed, wrong types), authz negatives (wrong user, wrong role, anonymous).
- A contract note in the API surface doc: codes, statuses, rate-limit behavior, and what is logged.

### Shape decision tree

Walk once, before writing the contract — the answers shape it:

```text
Where does this logic live?
├─ Mutating action from this app's own UI, needs cookies + revalidation
│    └─ Server action; the error contract still applies, transport is RPC-ish
├─ GET/cacheable, or consumed by something that is not this app's UI
│    └─ Route handler; full HTTP semantics per step 6
└─ Both UI and third parties call it
     └─ Route handler is the authority; the server action (if any) calls it
Who authenticates the caller?
├─ The app's own session (cookie)
│    └─ Authn from the session; authz per resource below (LAW-WEB-15)
├─ Machine-to-machine (service token)
│    └─ Scoped token with least privilege; rotate on a schedule
└─ "Nobody, it's internal"
     └─ Do not build this; internal means your session, or it means public
Is the action retry-safe?
├─ Yes (idempotent by construction)
│    └─ Document it; clients may retry on timeout without a key
├─ No, but retry is expected
│    └─ Idempotency key, honored window, duplicate behavior specified
└─ No, and retry is unexpected
     └─ Document as unsafe-to-retry; the client's failure UI owns the story
```

**Verify.** Four lines in the PR: location, authentication source, retry
posture, and the caller class. The contract (step 1) and the tests (step 8)
both derive from those four lines; a change to one re-opens the others.

### Step 1 - Define the error contract before the handler

1. Enumerate the outcomes the caller must distinguish: success payload, validation failure, unauthorized, forbidden, not-found, conflict, rate-limited, unknown. Anything the caller cannot branch on is decoration, not contract.
2. Give each a stable machine code (short string, versioned by app convention) and an HTTP status pairing. The client switches on the code, never on message text.
3. The result union is one exported type; the handler returns it; the client consumes it. Two shapes for the same route is a broken contract before it is written.

```ts
export type InviteResult =
  | { ok: true; invited: number }
  | { ok: false; code: 'VALIDATION' | 'UNAUTHORIZED' | 'FORBIDDEN' | 'CONFLICT'; issues?: FieldIssue[] };
```

**Verify.** The union compiles into the shared module and the client feature already imports it (type-only import is fine at this stage). A reviewer can enumerate every `code` from the doc and the type agreeing.

### Step 2 - Schema at the boundary

1. Parse the raw input (JSON body, form data, query params) with the schema; unknown keys are stripped or rejected per app convention — decided once, applied everywhere (R-WEB-31).
2. Coercions live in the schema (strings that must be ints, csv enums), not in handler `if` statements; the handler receives parsed, typed data or does not run.
3. Size limits are enforced before parse where the platform allows (body size caps), so a 50 MB payload never reaches zod.

**Verify.** A test posts each malformed class (wrong type, missing field, unknown key, oversized) and asserts the `VALIDATION` result with field-level issues and no stack trace in the response.

### Step 3 - Identity and permission, in order, before action

1. Authenticate: the session/credential check happens before parsing is trusted for anything but logging — an anonymous caller gets `UNAUTHORIZED` regardless of payload validity.
2. Authorize: the ownership/role check against the parsed identifiers; `FORBIDDEN` is distinct from `UNAUTHORIZED` so clients and logs can tell them apart.
3. The checks are inline and explicit at the top of the handler (R-WEB-40); a helper may perform them, but the call site shows the order — authn, authz, parse-or-act.

**Verify.** The authz negatives in the test suite prove the order: a valid payload from a user without ownership returns `FORBIDDEN`, and nothing was written (the test asserts the database or an audit log, not just the response).

### Step 4 - Handler logic on narrowed data

1. The body of the handler reads like the domain action: no re-validation, no defensive typeof checks, no casts — the schema did that work (R-WEB-28, R-WEB-32).
2. Side effects are explicit and ordered; multi-step writes consider what happens between steps (idempotency keys for retries, transactions where the store supports them).
3. Timeouts and external calls inside the handler carry their own failure mapping — an upstream 500 becomes the route's `INTERNAL` with context logged, never the upstream body passed through.

**Verify.** The handler has no `any`, no non-null assertions, no try/catch that swallows; the happy-path test exercises the real side effect (assert against the store or its test double's call log).

### Step 5 - Error mapping: leak nothing

1. One mapping function turns thrown errors into the contract: expected errors become their codes; unexpected errors become `INTERNAL` with the correlation id — the stack and message go to the log, not the response (LAW-WEB-15).
2. Messages are safe by construction: no SQL, no file paths, no upstream vendor text, no "user X does not exist" enumeration where existence is sensitive.
3. Rate limiting, when applicable, returns `RATE_LIMITED` with `Retry-After`; the limiter sits before authn only if it must shed load pre-cost, and the contract note says which.

```ts
// Good: expected errors mapped, unexpected logged with correlation id
try {
  const result = await inviteMembers(authorized, parsed);
  return Response.json(result);
} catch (error) {
  if (error instanceof DomainError) return respond(error.code, error.issues);
  logger.error('invite.unexpected', { correlationId, error });
  return respond('INTERNAL'); // stack stays on the server
}
```

**Verify.** The adversarial tests grep responses for stack fragments, driver names, and table names — a hit is a leak finding. The log receives the correlation id and the full error.

### Step 6 - Status codes, headers, and caching

1. Status pairs are per contract: 200 with `ok: false` is acceptable for action results (the *request* succeeded, the *action* did not) — but pick one convention app-wide and write it down.
2. Cache headers are explicit: mutations are never cacheable; GET routes declare `Cache-Control` and revalidation deliberately (LAW-WEB-02) even if the value is `no-store`.
3. Idempotency: POST routes that clients may retry carry an idempotency key or are documented as unsafe-to-retry; "the client will be careful" is not a design.

**Verify.** `curl -i` against the deployed preview shows the documented status, headers, and body shape for one success and one failure case; the doc matches the wire byte-for-byte.

### Step 7 - Client consumption

1. The calling feature consumes the union with an exhaustive switch (R-WEB-30); a new code added server-side becomes a compile error in the client until handled — that is the contract working.
2. Loading and error UI follow WF-WEB-03 step 5 or WF-WEB-02 step 5 depending on the surface; the `INTERNAL` code renders the generic retry, not a blank box.
3. No client-side re-validation of the same schema beyond UX timing (WF-WEB-03): the server remains the authority; the client's copy is for feedback speed.

**Verify.** The client's switch is exhaustive (compiler-enforced); the integration test drives the shared module from both sides — one schema, one union, two consumers.

### Step 8 - Tests, logs, and the adversarial pass

1. The test matrix covers: happy path, every code in the union, authz negatives, malformed inputs, oversized input, double-submit (idempotency or documented conflict), and concurrent-invocation behavior where state allows races.
2. Structured logs exist for each code path with the correlation id, actor id, and outcome — enough to answer "who did what failed" from the log line alone.
3. If the route is public-internet-facing: rate limits, payload caps, and an abuse note join the API surface doc; if it is app-only, the note records that too (and the authn requirement that enforces it).

**Verify.** The matrix is checked in the PR; the on-call runbook links the route's doc line. A route whose failures cannot be diagnosed from logs and tests alone is not done.

### Worked example trace: bulk-invite route

`POST /api/orgs/:orgId/invites` with a JSON body of 1-5 emails and roles.

1. **Contract (step 1).** `InviteResult` union above; `CONFLICT` exists because one email may already be pending — product asked for "which ones failed", so issues carry per-email indices.
2. **Schema (step 2).** Body schema from WF-WEB-03's form, imported from the shared module — one definition; query params are none, path param parsed to a branded `OrgId` (R-WEB-33).
3. **Order (step 3).** Session check (anonymous -> `UNAUTHORIZED`), then org-membership + owner-role check (`FORBIDDEN`), then parse. The test asserts an oversized body from an anonymous caller returns `UNAUTHORIZED`, not `VALIDATION`.
4. **Handler (step 4).** Single transaction: insert invites, enqueue emails; duplicate pending email maps to `CONFLICT` with the index list.
5. **Mapping (step 5).** The mail provider's outage surfaces as `INTERNAL` with correlation id; the response says "unknown error, try later" — not "SES 453 Throttling".
6. **Headers (step 6).** `Cache-Control: no-store`; idempotency key accepted and honored for 10 minutes; the doc states retry semantics.
7. **Client (step 7).** The invite form (WF-WEB-03) switches on the union; `CONFLICT` renders the per-row "already invited" state; the compiler forced the client to handle `RATE_LIMITED` when it was added a month later.
8. **Tests (step 8).** Eleven matrix cases green; the log-line sample in the PR shows actor, org, outcome, correlation id.

**Verify.** The trace above is reconstructible from the PR: contract type, schema import path, the three checks' order, and the matrix results.

### Verification recipes for WF-WEB-09

- **Contract drift.** Grep the client feature for string comparisons against message text (`includes('already')`). A hit means the client codes against prose; move the distinction into a code.
- **Leak sweep.** Run the adversarial suite with response-body assertions against a denylist (stack frames, vendor names, SQL fragments); wire it into CI so new routes inherit it.
- **Order audit.** Read the handler top-to-bottom: nothing writes before all three checks pass; the audit log records denials too.
- **Log sufficiency.** From a sample log line alone, reproduce the request's actor, target, and outcome. If any is missing, the structured fields need the addition before merge.


## 11. Choosing between workflows and combining them

### Selection by feature shape

Pick the workflow by what the feature *is*, not by ticket title, team, or
sprint. Most tickets combine two workflows; the combination patterns below
cover the recurring pairs.

| Ticket says | Feature shape | Primary workflow | Companion |
| --- | --- | --- | --- |
| "New page for X" | Route with data and states | WF-WEB-01 | WF-WEB-05 if user-scoped |
| "Build the planner/board/editor" | Interactive island | WF-WEB-02 | WF-WEB-01 for the host page |
| "Form that does X" | Input, validation, mutation | WF-WEB-03 | WF-WEB-09 for the backend route |
| "Table with filters, CSV, paging" | URL-state table | WF-WEB-04 | WF-WEB-09 if it needs a new endpoint |
| "Add login / SSO / session" | Identity flow | WF-WEB-05 | WF-WEB-03 for the login surface |
| "Adopt the design system / dark mode" | Styling system retrofit | WF-WEB-06 | WF-WEB-07 if media-heavy |
| "Images are slow, LCP is red" | Asset optimization | WF-WEB-07 | WF-WEB-01 for route restructuring |
| "Move the SPA to Next.js" | Stack migration | WF-WEB-08 | WF-WEB-05, WF-WEB-02 along the way |
| "Endpoint for the mobile team" | API surface | WF-WEB-09 | WF-WEB-05 for its auth |
| "Make the dashboard fast" | Unknown cause | Measure first (R-WEB-46) | Then route to 01/02/04/07 |

The last row is the escape hatch: "fast" is a symptom, not a shape. Run the
profiler before choosing; the profile's cause names the workflow.

### Combination patterns

Four pairs recur often enough to have a fixed order of operations:

1. **Page + widget (WF-WEB-01 then WF-WEB-02).** Run the page workflow to
   establish the route, its boundaries, and its data paths; the widget work
   then starts with step 1 (the machine) instead of arguing about the boundary.
   Doing them in one PR is possible for a small widget and forbidden for a
   heavy one — the review questions differ.
2. **Form + API route (WF-WEB-03 then WF-WEB-09).** Define the contract first
   (WF-WEB-09 step 1), share the schema (WF-WEB-03 step 1 imports it), build
   the surface, then finish the route's hardening. One schema, one union, two
   workflows — the shared module is the join point.
3. **Table + auth (WF-WEB-04 inside WF-WEB-05).** When a table lives behind a
   login, the auth workflow's session decision (step 1) comes first; the table
   then assumes session mechanics exist, which its preconditions require.
4. **Migration + anything (WF-WEB-08 as the container).** During strangling,
   every new feature on an un-migrated route asks "build on the legacy stack
   or migrate first?" Default: migrate the route if it is in the top-traffic
   half of the inventory, otherwise build legacy-compatible and move later.
   The decision is recorded per feature in the migration doc.

### Combining decision trees without contradiction

Two workflows' trees can pull in opposite directions; resolve with this
order of authority, which mirrors the laws file's conflicts procedure:

```text
When two workflows disagree about the same region:
├─ Security boundary (WF-WEB-05/09) vs anything
│    └─ Security decides; convenience yields (LAW-WEB-15 is not negotiable)
├─ Rendering plan (WF-WEB-01) vs widget architecture (WF-WEB-02)
│    └─ Rendering decides the boundary; the widget fits inside it
├─ URL contract (WF-WEB-04) vs widget-internal state (WF-WEB-02)
│    └─ View-meaningful state goes to the URL; mechanics stay local
├─ Budget (WF-WEB-07/01) vs feature richness
│    └─ Budget decides scope; richness negotiates with product, not with CI
└─ Timing (deadline) vs any of the above
     └─ Scope shrinks along workflow steps, never along verification
```

**Verify.** A combination PR names both workflows in its description and
records which tree won each disagreement. Unrecorded conflicts re-litigate
themselves at every review.

### Sequencing and PR structure

- One workflow per PR is the default; combinations split into stacked PRs
  (contract first, surface second) so each review holds one mental model.
- Shared modules (schemas, key factories, tokens) land before the workflows
  that consume them; a PR that introduces a dependency and its consumer is two
  reviews pretending to be one.
- Feature flags gate new surfaces, not workflows: a flag around a half-run
  workflow ships dead code; a workflow runs to exit criteria behind the flag
  or does not merge.

## 12. Workflow failure taxonomy

Workflow failures are not random; they fall into six classes. Naming the class
in the retro turns "the feature took three weeks" into a fixable pattern.

### Class 1 - Unmet precondition carried forward

The workflow started with a false precondition ("e2e coverage exists", "the
session mechanism works") and every later step inherited the lie.

- **Symptom.** Steps pass their verifications locally; integration fails at
  the edges where the precondition mattered (auth, data shape).
- **Redirect.** Stop the workflow; satisfy the precondition as its own task;
  re-run from the first step that touched it. The precondition list is not
  ceremony — it is the workflow's contract with reality.

### Class 2 - Verification skipped under pressure

A **Verify** line was waved through ("it works, I checked by hand fast") and
the step's characteristic failure shipped inside the PR.

- **Symptom.** The failure taxonomy of the *bug* matches a step's documented
  failure point almost verbatim — the file predicted it and was ignored.
- **Redirect.** The verification runs now, on the merged code, in front of the
  retro. Repeated offenders lose workflow latitude: their PRs get the full
  checklist review.

### Class 3 - Decision point executed without recording

A tree was walked, a branch taken, nothing written down. Review re-litigates;
six months later nobody knows why the widget is a client boundary at the page
root.

- **Symptom.** Review threads argue architecture instead of reading evidence;
  "why did we do it this way?" answers start with "I think...".
- **Redirect.** The chosen branch goes into the PR before review; the rule is
  enforced socially until a template enforces it mechanically.

### Class 4 - Boundary drift during implementation

The rendering plan or the state machine existed, and implementation eroded it:
one more `'use client'` here, one boolean read there.

- **Symptom.** Budget verifications start failing late (steps 6-7) after
  passing early; the machine checklist finds boolean reads in components.
- **Redirect.** The drift grep recipes (WF-WEB-02, WF-WEB-04) run in CI, not
  in memory. Drift found late is reverted, not accommodated.

### Class 5 - Scope creep through the verification cracks

Steps gained sub-features ("while we're here, real-time updates") that never
walked any tree.

- **Symptom.** PR size doubles mid-review; exit criteria multiply invisibly;
  the verification lines no longer cover what the diff contains.
- **Redirect.** New scope is a new workflow run with its own preconditions.
  Splitting the PR is cheaper than reviewing a hybrid.

### Class 6 - Exit criteria declared by optimism

"Done" was announced when the demo worked, not when the criteria were green.

- **Symptom.** The follow-up bug reports map to unwritten criteria (the
  keyboard walk, the failure path, the cold-cache deep link).
- **Redirect.** Exit criteria are checked as a list with links to evidence;
  an unchecked criterion is an open task, visible to everyone, not a
  private worry.

### Class-to-redirect table

| Class | Earliest detection point | Cheapest redirect |
| --- | --- | --- |
| 1 - Precondition | Workflow start | Precondition gate: false means stop |
| 2 - Skipped verify | Each step end | Verify lines run in front of a witness |
| 3 - Unrecorded decision | PR description | Branch + reason in the template |
| 4 - Boundary drift | Steps 3-4, before review | CI greps for drift patterns |
| 5 - Scope creep | Mid-implementation | One workflow per PR; split |
| 6 - Optimistic exit | End of workflow | Criteria checklist with evidence links |

The table's right column is the fix list for the retro; the middle column is
where the next instance is cheapest to catch.


## 13. Maintenance and versioning of the workflow set

### Ownership and cadence

- The workflow file is owned by the frontend chapter lead; structural changes
  (adding a workflow, renumbering, changing exit criteria) need one reviewer
  from outside the authoring team, same rule as the laws file.
- Quarterly, thirty minutes: walk the traceability matrix (section 14) and
  confirm each cited rule and law still exists and still says what the step
  assumes. Drifted citations are fixed in a single mechanical PR.
- After every incident whose retrospective names a workflow step (section 12
  classes), the affected workflow gains the missing failure point or sharpens
  a verification line. Workflows learn from incidents; that is their main
  update channel and the reason failure points read like case histories.

### What changes, what does not

- **Steps and verification lines change often.** They encode current
  framework mechanics (caching defaults, image pipeline behavior) and follow
  the framework. A Next.js caching change re-opens WF-WEB-01 step 2 and
  WF-WEB-08 step 5 within a quarter.
- **Decision trees change rarely.** They encode priorities (security over
  convenience, URL over local state) that outlive API churn. A tree changes
  only with a laws-file amendment behind it.
- **Exit criteria change hardest.** They are the contract the team reviews
  against; loosening one requires the same two-reviewer rule as a catalog
  severity change, with the reason written in the PR.
- **Workflow numbers are permanent.** WF-WEB-09 exists even if WF-WEB-04 is
  someday split; retired workflows are marked superseded, never deleted, so
  old PR descriptions stay resolvable.

### Provenance

The nine workflows were distilled from repeated feature shapes across
Collestro projects and from public engineering doctrine (App Router migration
guides, APG patterns, RAIL-based feedback budgets), re-derived to fit the
rules and laws of this knowledge base rather than quoted. The worked example
traces (per-workflow addenda and appendix A) are composites of real runs,
anonymized and compressed; every failure point traces to at least one
observed incident.

### Consistency rules with sibling files

1. Steps cite rules (R-WEB-xx), laws (LAW-WEB-xx), and gates; they never
   restate the rule text — the catalog is the single definition.
2. This file never defines severity or waiver policy; that is the catalog's
   section 11 and it is linked, not copied.
3. Production controls (checklists file) own the operational layer (CDN,
   caching headers at the edge, monitoring); a workflow step that smells
   operational links there instead of growing a step 9.
4. The FAQ owns "how do I fix it now"; workflows own "how do I build it
   right". When both want the same paragraph, the workflow keeps the step and
   the FAQ links to it.

## 14. Traceability: workflows to laws, rules, and gates

Each workflow's steps lean on a small set of artifacts. This matrix is the
quarterly drift-check's map: walk it row by row and confirm each cell still
holds.

| Workflow | Laws leaned on | Key rules exercised | Gate sections touched |
| --- | --- | --- | --- |
| WF-WEB-01 | 03, 04, 07, 10, 12 | 07, 09, 16, 25, 27, 31, 42, 48 | component, state/data, performance, SEO |
| WF-WEB-02 | 03, 05, 11, 12, 13, 14 | 12, 24, 29, 30, 42, 46, 47, 49, 52, 54, 59 | component, state/data, a11y |
| WF-WEB-03 | 11, 14, 15 | 31, 35, 36, 37, 38, 39, 40, 55, 59 | form, state/data, a11y |
| WF-WEB-04 | 02, 07, 12 | 16, 17, 20, 21, 25, 31, 58 | state/data, performance |
| WF-WEB-05 | 01, 02, 07, 15 | 13, 20, 22, 37, 40, 56 | auth, state/data, security |
| WF-WEB-06 | 08, 09, 10 | 08, 49, 53 | a11y, performance |
| WF-WEB-07 | 04, 10, 11 | 41, 44, 45, 47, 48 | performance, SEO |
| WF-WEB-08 | 01, 03, 04, 07, 15 | 07, 09, 12, 16, 27, 41, 58 | all of the above, per route |
| WF-WEB-09 | 02, 14, 15 | 28, 30, 31, 32, 37, 40, 55, 58 | security, state/data, API |

Reading the matrix: a workflow is a sequencing of artifacts, not a replacement
for them. When a step and the catalog disagree, the catalog wins (the workflow
step is amended); when a step and a law disagree, the law wins and the step is
re-derived from it.

## 15. Summary card

The nine workflows in one line each, for the PR template and the wall:

| ID | Name | The one sentence |
| --- | --- | --- |
| WF-WEB-01 | New page | Plan regions, own data paths, ship four states and a deep link. |
| WF-WEB-02 | Interactive widget | Machine first, boundary at the leaf, load on intent, keyboard complete. |
| WF-WEB-03 | Form | One schema both sides, server verifies everything, feedback is honest. |
| WF-WEB-04 | Data table | URL is the contract; parser owns it; degenerate params render sanely. |
| WF-WEB-05 | Auth | Cookie first, server decides, refresh once, logout leaves nothing. |
| WF-WEB-06 | Design tokens | Role-based names, themes flip variables, contrast is CI, not taste. |
| WF-WEB-07 | Images and fonts | Right bytes at the right size, reserved space, budgets locked. |
| WF-WEB-08 | SPA migration | Strangle with parity, globals early, delete the legacy stack. |
| WF-WEB-09 | API route | Contract first, authn-authz-parse in order, leak nothing, log enough. |

Print rule: the summary card cites nothing; the workflows, and through them
the rules and laws, carry the citations. A card that argues is a card nobody
glances at.

## 16. Change log

Seeded at composition; amended by the same PR that changes a workflow.
Entries are one line each; the PR link carries the detail. New entries append below the seeded rows, one row per change, in the same PR as the workflow text it describes.

| Date | Workflow(s) | Change | Trigger |
| --- | --- | --- | --- |
| at composition | all | Nine workflows composed; appendices A-I added | Knowledge-base consolidation |
| at composition | WF-WEB-09 | Added as the ninth shape; API-route work stopped improvising | Repeated endpoint PRs with divergent error shapes |
| at composition | WF-WEB-01..06 | Decision-tree addenda attached; verification recipes added | Retro finding: trees and recipes were the most-reopened sections |

Maintenance reminders that keep this log honest:

1. Every workflow-affecting incident lands here in the same PR as the fix to
   the workflow text; an incident without a workflow line is a retro that
   stopped early.
2. Framework-driven updates (caching defaults, image pipeline, router
   behavior) cite the changelog of the dependency, not just "it changed".
3. The quarterly walk (section 13) appends a "(quarterly walk: no changes)"
   line when nothing moved; silence is distinguishable from neglect.

## Appendix A - Worked combination traces

Two end-to-end composites showing the combination patterns of section 11 in
practice. These are compressed records of real runs; each names the workflows
involved and where control transferred between them.

### A.1 Page + widget + table: the usage dashboard

**Ticket.** "Usage dashboard: stats cards, an interactive quota planner, and a
billing events table with filters."

**Sequence.** WF-WEB-01 (the route) -> WF-WEB-02 (the planner) -> WF-WEB-04
(the table). One epic, three PRs.

1. **Route (WF-WEB-01).** The region inventory took one pass: stats cards and
   the table are server components; the planner is a client island; the page
   header is static. The data-path tree put usage aggregates in the client
   cache (the planner mutates them) and billing events in a route-owned fetch
   (only the table reads them). Deep-link contract: the table's filters and
   the planner's month selector both live in search params, so a shared link
   reconstructs the whole view.
2. **Widget (WF-WEB-02).** The planner's machine: `viewing -> dragging ->
   previewing -> saving -> saved | error`. The completeness checklist caught
   the interrupt case (navigate away mid-save) on paper. Chunk loaded on
   scroll-into-view; skeleton reserved its 420 px height; no shift at swap.
   Optimistic triad on quota moves, rollback restored the machine to
   `viewing` and the cache to the pre-drag snapshot.
3. **Table (WF-WEB-04).** The URL contract table (params `q`, `type`, `page`)
   was written first; the parser module is the only searchParams reader; the
   server route re-uses it, so cold links render filtered. One e2e covers
   filter -> page 2 -> fresh-context parity.
4. **The join.** The planner's save invalidates the aggregates key family AND
   the table's key (quota changes can emit billing events) — one line in the
   invalidation map, added in the widget PR, tested by the table's e2e.

**Verify at the joins.** Planner save with the table open: the table updates
without a reload; the URL did not change (no params were touched); the network
panel shows one refetch of each affected family, not a cascade.

### A.2 Form + API route + auth: the workspace settings page

**Ticket.** "Workspace settings: rename workspace, manage member roles, page
requires owner login."

**Sequence.** WF-WEB-05 (session decision pre-exists) -> WF-WEB-09 (two route
handlers) -> WF-WEB-03 (the forms) -> WF-WEB-01 (the page that hosts them).

1. **Auth frame (WF-WEB-05).** Sliding cookie session; middleware gates the
   `/settings/*` prefix coarsely; every handler re-checks ownership —
   middleware never authorizes. The decision lines are in the epic's doc.
2. **Contracts first (WF-WEB-09 step 1).** Two result unions in one contract
   module: `RenameResult` (`VALIDATION | UNAUTHORIZED | FORBIDDEN | INTERNAL`)
   and `RoleChangeResult` (adds `CONFLICT` for the last-owner demotion).
   Schemas live beside them; the handlers import the module, and so will the
   forms.
3. **Handlers (WF-WEB-09 steps 2-8).** Both handlers follow the fixed order —
   authn, authz, parse, act — with the leak-proof error mapping and
   `Cache-Control: no-store`. The adversarial suite (anonymous, wrong-org,
   oversized, malformed) runs in CI; the last-owner demotion returns
   `CONFLICT` and the log line names the actor and target.
4. **Forms (WF-WEB-03).** Rename: single field, submit-first timing, honest
   pending state (staged, not optimistic — renaming is user-visible and the
   team chose honesty per the feedback tree). Roles: row-level select with
   optimistic triad — reversible, reconciled by `onSettled`; the `CONFLICT`
   result renders the row error "cannot demote the last owner" next to the
   select, announced by the persistent live region.
5. **Page (WF-WEB-01).** The route is a server component that loads current
   workspace data server-side and hands only ids and names to the client
   forms; `loading.tsx` matches the two-column layout; metadata title follows
   the workspace name.
6. **The join.** The role-change mutation invalidates the members key family;
   the members list on the same page (server-rendered section) re-renders on
   next navigation, and the client-side list updates through the cache — one
   owner per key, both surfaces served.

**Verify at the joins.** Demoting the last owner from the form: row error, no
state change anywhere (cache untouched by the failed optimistic write's
rollback), log line present. Renaming then deep-linking the settings URL in a
fresh profile: the new name is in the title and the header — server-owned
truth, not a client patch.


## Appendix B - Condensed exit checklists (printable)

One block per workflow; the full criteria live in the workflow bodies. Print
or paste these into the PR template's checklist section; every box needs a
link to evidence, not a mental checkmark.

### WF-WEB-01 - New page

- [ ] Region inventory recorded; every `'use client'` maps to a tree branch.
- [ ] `next build` mode matches the intended rendering per region.
- [ ] Loading/error/empty observed in a throttled browser; skeleton shape matches.
- [ ] Deep-link parity walk passed (fresh profile, cold cache).
- [ ] Metadata verified by curl; canonical handles param noise.
- [ ] Hydration console clean; TBT within the route-class budget.
- [ ] Four-state tests and the critical-path e2e are green in CI.

### WF-WEB-02 - Interactive widget

- [ ] State diagram in README survives the completeness checklist.
- [ ] Widget chunk isolated; page first-load JS unchanged.
- [ ] Load-on-intent verified in the network panel; zero shift at swap.
- [ ] Failure-path test proves rollback and the machine's error state.
- [ ] Keyboard walk completes a full user story; announcements assertable.
- [ ] Worst-interaction profile attached; frame budget held.

### WF-WEB-03 - Form

- [ ] One schema, both sides; drift grep clean.
- [ ] Validation timing recorded per field; no pre-submit onChange policing.
- [ ] Server action: authn, authz, parse in order before any write.
- [ ] Typed result union drives all feedback; no thrown-string errors.
- [ ] Pending/error/success observed with a screen reader and by keyboard.
- [ ] Double-submit guarded; dirty-navigate prompt verified.

### WF-WEB-04 - Data table

- [ ] URL contract table in the PR; parser is the only searchParams reader.
- [ ] Round-trip `parse(serialize(v)) === v` holds for every param.
- [ ] Degenerate params (out-of-range page, unknown enum) render sanely.
- [ ] Reset coherence: changing any param resets page to 1.
- [ ] One request per interaction; cache keys stable across URL spellings.
- [ ] Fresh-context parity e2e green.

### WF-WEB-05 - Auth

- [ ] Storage/enforcement/refresh decisions recorded and matched by code.
- [ ] Protected data URL without a session returns 401/redirect, never data.
- [ ] Single-flight refresh proven under parallel-401 conditions.
- [ ] Logout leaves no cache, no back-button data, no orphan timers.
- [ ] Login form meets WF-WEB-03 in full; password managers work.
- [ ] `next`-param redirect restores the pre-login route.

### WF-WEB-06 - Design tokens

- [ ] Token census and candidacy tree recorded; role-based names only.
- [ ] Themes flip with zero specificity changes and zero paint shift.
- [ ] Contrast CI green for every semantic pair in every theme.
- [ ] Hardcoded-value count trended down; escapes ledgered with owners.
- [ ] Consumption lint rule merged; primitive consumption blocked.

### WF-WEB-07 - Images and fonts

- [ ] Census and baseline trace attached; decisions per image recorded.
- [ ] LCP image: right size per breakpoint, priority set, not lazy.
- [ ] Media-driven CLS measured at zero on the scoped routes.
- [ ] Font swap metric-safe; at most two preloaded font files.
- [ ] Preload/preconnect audit clean; no unused preloads.
- [ ] CI budgets updated; before/after numbers in the PR.

### WF-WEB-08 - SPA migration

- [ ] Inventory, shape decision, and URL contract committed.
- [ ] Globals migrated and verified before the first real route.
- [ ] Per-route: e2e, deep-link parity, first-load JS recorded.
- [ ] One authoritative owner per bridged key family, named in the doc.
- [ ] Auth adversarial checks pass on both stacks during transition.
- [ ] Legacy stack deleted in the closure PR; budgets re-baselined.

### WF-WEB-09 - API route

- [ ] Contract union and codes exported from the shared module.
- [ ] Schema parse at the boundary; oversized input rejected pre-parse.
- [ ] Authn -> authz -> parse order visible and test-proven.
- [ ] Error mapping leaks nothing (denylist sweep green).
- [ ] Status/headers documented; wire matches doc byte-for-byte.
- [ ] Client switch exhaustive; matrix tests green with structured logs.

## Appendix C - Deviations and conflict resolution in practice

A workflow step and local reality will eventually disagree. The laws file's
conflicts procedure (its section 17) governs; this appendix shows what a
*recorded* deviation looks like, because the record is the difference between
a judgment call and a silent hole in the process.

### The recording format

One paragraph per deviation, in the PR description, answering four questions:

1. **Which step and which constraint collided.** Name both precisely.
2. **Which law sits behind each side.** The collision is real only if both
   sides trace to laws; two conveniences colliding is not a deviation, it is
   a bug in the plan.
3. **The chosen heuristic and what it preserves.** What is kept, what is
   consciously risked.
4. **The expiry.** When the deviation must be revisited (a milestone, a
   framework change, the next quarterly walk). A deviation without an expiry
   is a decision to keep it forever, made quietly.

### Mini-cases

- **WF-WEB-02 on a deadline.** The widget's keyboard contract was deferred one
  sprint. Recorded: collision with LAW-WEB-09 (accessibility floor is
  unconditional) and sprint capacity; heuristic: ship behind a feature flag,
  keyboard work as the next PR, flag stays on internally only; expiry: one
  sprint. What makes it legitimate: the floor was *deferred and gated*, not
  silently dropped, and the expiry was enforced.
- **WF-WEB-04 on an unbounded dataset.** Client-side pagination was requested
  for an audit log that turned out to grow unbounded. The tree said
  server-side; the deviation request was rejected — no law was in tension,
  only preference. Rejected deviations are the common case; the format exists
  so that accepting one means something.
- **WF-WEB-07 against a third-party widget.** An embed's fonts could not be
  self-hosted this quarter. Recorded: LAW-WEB-04 (bytes are paid) vs vendor
  contract; heuristic: preconnect + accepted cost, measured and logged;
  expiry: contract renewal. The budget line for the embed's bytes was added
  to CI so the accepted cost cannot grow unnoticed.
- **WF-WEB-01 against a legacy CMS.** The route's data source could not parse
  at request time within budget. Heuristic: build-time generation with a
  documented revalidate path, accepted staleness stated in the PR; expiry:
  the CMS migration. LAW-WEB-02's requirement (a defined stale path) was met;
  freshness was the negotiated term.

### What is never a deviation

- Server-side authorization (WF-WEB-05/09): no deadline buys it down.
- Accessibility floor items (keyboard, names, contrast): gated deferral is the
  only mechanism, and gates open.
- Unverified steps: verification may be *witnessed later*, never waived.
- Exit criteria: the criteria list is the workflow; a "done" without them is
  not a deviation, it is an unfinished workflow.

## Appendix D - Scoping and estimation heuristics

Workflows exist partly to make estimation boring. The heuristics below come
from the runs behind the worked traces; treat them as priors, not promises,
and let the workflow's own verification lines be the progress meter.

### Prior table

| Workflow | Typical PRs | Calendar risk concentrates in | First-PR slice |
| --- | --- | --- | --- |
| WF-WEB-01 | 1 | data-source surprises (step 2) | Route + states, no metadata polish |
| WF-WEB-02 | 1-2 | the machine's interrupt cases | Machine + README before components |
| WF-WEB-03 | 1 | server-side validation edge cases | Contract + schema, shared first |
| WF-WEB-04 | 1-2 | degenerate param behavior | URL contract + parser, tests included |
| WF-WEB-05 | 2-3 | refresh/expiration UX | Session decision doc, then middleware |
| WF-WEB-06 | many small | contrast failures late in CI | Token files + lint rule, then families |
| WF-WEB-07 | 1-2 | field data contradicting lab wins | Census + baseline, then LCP image |
| WF-WEB-08 | many | globals and auth (steps 3, 7) | Hybrid skeleton, deployed and boring |
| WF-WEB-09 | 1-2 | contract negotiation with callers | Union + codes before handler logic |

### Reading the priors

- The first-PR slice column is the answer to "what do we merge this week":
  every workflow has a first slice that is useful, small, and verifiable on
  its own. A workflow whose first slice cannot merge alone was planned wrong.
- Calendar risk is where the heuristic uncertainty lives, not where the work
  is largest. WF-WEB-06 is many small PRs but low risk per PR; WF-WEB-05 is
  few PRs and high risk — estimate by risk shape, not by file count.
- If a run exceeds the prior by more than 2x, the taxonomy of section 12
  usually names the class. Check for preconditions, skipped verifications,
  and scope creep before adding people.

### The estimation conversation

Estimate the workflow, not the ticket: "settings page" is a page until the
preconditions reveal session work (WF-WEB-05), a settings API (WF-WEB-09), and
a role table (WF-WEB-04). The preconditions exist precisely to surface the
real shape before the estimate is given, which is why "check preconditions
first" is step zero of every run.

## Appendix E - Adoption ladder for a team new to the workflows

Teams do not adopt nine workflows at once. The ladder below sequences them by
payoff-per-effort observed on real teams; skip a rung only when its artifact
already exists in the team's practice.

1. **WF-WEB-01 alone.** The region inventory and the four-state discipline pay
   off in the first sprint and teach the verification habit with the lowest
   stakes. Nothing else should run until this one is boring.
2. **WF-WEB-03.** Forms are where unrecorded decisions hurt users most; the
   schema-first contract also introduces the shared-module habit that WF-WEB-09
   and WF-WEB-04 will reuse.
3. **WF-WEB-04.** URL-state discipline builds on 01's deep-link walks; teams
   usually find their analytics improve as a side effect.
4. **WF-WEB-02.** Widgets are the most fun and the most dangerous; waiting
   until the machine-completeness habit exists (from 03's contract discipline)
   keeps the state drift out.
5. **WF-WEB-09.** With 03's schema habit in place, the API workflow is mostly
   the security order and the leak mapping — quick to adopt, high payoff.
6. **WF-WEB-05.** Auth adopts last-but-one because it consumes 03 and 09
   fluently; teams that adopted it early usually re-ran it after learning the
   others.
7. **WF-WEB-06 and WF-WEB-07.** These are retrofit passes; schedule them
   against real budget breaches, not as up-front ceremonies.
8. **WF-WEB-08.** Last, and only when there is an actual migration — but its
   route-inventory habit is worth borrowing for any large refactor.

Adoption is measured by the verification lines running, not by the workflows
being cited: a team that runs the checks without naming the workflow is ahead
of one that names the workflow and waves at the checks.




## Appendix F - Environment and tooling prerequisites

Each workflow leans on specific environment capabilities. This appendix lists
them per workflow so a team can build the rails once; a missing rail discovered
mid-run is a class-1 failure (unmet precondition) waiting to happen.

| Workflow | Needs a preview deploy | Needs seeded/fixed data | Needs special CI stages |
| --- | --- | --- | --- |
| WF-WEB-01 | yes (mode + metadata truth) | per-route fixtures | budget job, link checker |
| WF-WEB-02 | yes (network-panel checks) | dataset of realistic size | chunk-graph grep, profiler run |
| WF-WEB-03 | yes | form-fixture org | schema-drift grep, a11y run |
| WF-WEB-04 | yes | pagination fixtures (page 2+) | parser round-trip tests |
| WF-WEB-05 | yes (staging with real TLS) | test users, roles, short TTLs | authz-negative matrix |
| WF-WEB-06 | yes (both themes) | token census report | contrast CI, screenshot diff |
| WF-WEB-07 | yes (dev media lies) | real-sized media set | budget job with font entries |
| WF-WEB-08 | yes (hybrid host) | full-flow e2e accounts | dual-stack e2e, parity crawl |
| WF-WEB-09 | yes (curl-able) | contract fixtures | leak denylist sweep, matrix tests |

Notes on the rails that matter most:

1. **Preview deployments with production-like caching.** Three workflows
   (01, 07, 08) make claims that are false on dev servers: caching modes,
   compression, and image optimization all differ locally. The rail is a
   preview environment with the production caching configuration; without it,
   several Verify lines test nothing.
2. **Seeded datasets sized to reality.** WF-WEB-02's ceiling check and
   WF-WEB-04's pagination edge cases are meaningless against five-row dev
   data. Seeds live in the repo, versioned with the fixtures they serve.
3. **The short-TTL test environment for auth.** WF-WEB-05's expiry trace
   requires forcing expiration; a config flag that shortens session TTL in
   staging is the cheapest version and pays for itself the first sprint.
4. **Budget jobs as CI stages, not local scripts.** Every "budget" mention in
   this file means a CI stage with numbers; the local variant is for
   development, the stage is for merge decisions (R-WEB-41).

## Appendix G - When not to run a workflow

Workflows are for feature shapes. Forcing one onto the wrong work creates
ceremony without safety. Check this list before picking up a workflow; the
left column is the trap, the right column is what the work actually needs.

| The work looks like | It is actually | What to do instead |
| --- | --- | --- |
| A workflow run, but it's a bug fix | A defect with a repro | Fix, add the regression test, update the failure point that missed it |
| "Just a small page change" touching data | WF-WEB-01 | Run it; smallness is scope, not shape |
| A config-only change (redirects, headers) | Infrastructure work | Production controls file; change review only |
| Copy/text edits, no state or markup change | Content work | Content review; no workflow |
| A new backend endpoint consumed by non-web clients | API work beyond this skill | Backend skill's API workflow; keep the contract discipline |
| A one-off script or internal tool page | Low-stakes surface | WF-WEB-01 lite: states + a11y floor, skip budgets |
| Refactor with zero behavior change | Structural work | Component gate; tests prove behavior unchanged |
| "Make it fast" without a profile | Measurement task | Profile first (R-WEB-46), then route to a workflow |

The decision test in one sentence: if the work adds or changes a user-facing
surface with state, data, or input, a workflow applies; if it changes none of
those, the rules and gates apply directly.

Two boundary notes:

1. **Bug fixes that reveal shape errors** (a missing error state, an
   unreachable deep link) finish with the smallest applicable workflow run:
   the fix plus the state or parity work that was skipped the first time.
   The failure point that missed the bug gains a line in the same PR.
2. **Incidents are not workflow runs.** The retro consumes the workflow
   (which step, which failure class) but the incident process is separate;
   mixing them produces retro documents nobody reads and workflow updates
   nobody made.

## Appendix H - Evidence and telemetry each run leaves behind

A workflow run should leave two kinds of residue: **evidence** (PR artifacts
proving the run happened correctly) and **telemetry** (durable signals the
production system emits forever after). Conflating them is the classic miss —
a PR screenshot proves launch-day health and nothing else. This appendix
separates the two per workflow so the next person auditing the feature finds
signals, not archaeology.

| Workflow | PR evidence (one-run) | Durable telemetry (forever) |
| --- | --- | --- |
| WF-WEB-01 | Region inventory, mode check, deep-link walk | Per-route LCP/CLS/TBT, error-boundary hit rate |
| WF-WEB-02 | Machine checklist, chunk grep, failure-path test | Widget interaction latency, rollback rate |
| WF-WEB-03 | Schema drift grep, matrix results, a11y walk | Submission success rate by error code, recovery rate |
| WF-WEB-04 | URL contract, round-trip tests, parity e2e | Param error rate (parser rejections), per-filter query cost |
| WF-WEB-05 | Decision lines, adversarial matrix, single-flight test | Refresh success rate, forced-logout count, login funnel |
| WF-WEB-06 | Census table, contrast job, shift recording | Theme distribution, contrast-regression count |
| WF-WEB-07 | Census, before/after traces, budget diff | Asset weight percentiles, font swap shift events |
| WF-WEB-08 | Inventory checklist, per-route parity links | Dual-stack age (days), legacy route 404s |
| WF-WEB-09 | Matrix results, leak sweep, wire/doc diff | Outcome code distribution, denial rate by actor class |

Reading the table:

1. **Evidence decays; telemetry compounds.** The PR evidence justifies the
   merge; the telemetry justifies — or indicts — the feature over its life.
   A workflow whose telemetry columns were never wired left the team blind
   exactly where the failure points said the risks live.
2. **Every telemetry row maps to failure points.** WF-WEB-05's refresh
   success rate exists because "session dies mid-mutation" was a named
   failure point; when the rate dips, the failure point is live, and the
   workflow's verification recipe says where to look first.
3. **Telemetry names are dashboards, not vibes.** Each row should resolve to
   a query the on-call can run: metric name, dimensions, and the alert
   threshold live in the route's doc line (WF-WEB-09 step 8's runbook link).

### Wiring the telemetry

- Emit outcome codes, not prose: WF-WEB-09's union codes are the telemetry
  vocabulary; a dashboard that counts "errors" where the code distinguishes
  `FORBIDDEN` from `VALIDATION` hides the two very different investigations.
- Client-side outcomes ride the same discipline: WF-WEB-03's submission
  success rate counts the union branches the client rendered, keyed by form
  id — enough to see "the invite form fails 8% on mobile Safari" without a
  support ticket.
- Add the telemetry step to the workflow that owns the surface, not to a
  global "instrumentation pass": observability that waits for a later sprint
  never ships, and the workflow's failure points are the checklist of what
  to instrument while the feature is fresh.


## Appendix I - The workflow habit in one page

For the engineer who asks "what do I actually do differently on Monday":

1. **Before accepting a ticket, name its shape.** One of the nine, a
   combination, or not-a-workflow (appendix G). If the shape is unclear, the
   preconditions interview (appendix D's estimation conversation) reveals it
   in ten minutes.
2. **Before writing code, walk the tree.** The workflow's decision tree, on
   paper, with the branch choices written down. The write-down is the whole
   discipline; everything else is implementation detail.
3. **After each step, run its Verify line.** Out loud, in front of the
   evidence, not from memory. The thirty seconds here replaces the
   multi-hour debugging session the failure point describes.
4. **Before opening the PR, check the exit criteria as a list.** Links to
   evidence, not checkmarks. An unchecked criterion is a task; a mental
   checkmark is a future incident report.
5. **After the retro, update the file.** The failure point that missed, the
   tree branch that was ambiguous, the verification line that decayed — one
   line each, in the same PR as the incident fix.

The habit is deliberately small: name the shape, walk the tree, verify each
step, exit honestly, feed the learnings back. Teams that keep these five
moving find the workflows invisible in daily work and unmistakable in the
absence — the release that ships states nobody designed, the deep link that
never worked, the form that ate the user's essay.

*End of web-feature-workflows.md.*
