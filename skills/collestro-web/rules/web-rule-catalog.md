# Web Rule Catalog (R-WEB-01 .. R-WEB-60)

This catalog is the review-enforceable layer of `collestro-web`: sixty atomic rules, each stating one thing that can be checked in a diff. Laws explain why rules exist (`laws/web-architecture-laws.md`); gates batch them into checklists (`checklists/web-gate-checklists.md`); workflows sequence them (`workflows/web-feature-workflows.md`).

## Table of contents

- [1. How to read this catalog](#1-how-to-read-this-catalog)
- [2. Components (R-WEB-01 .. R-WEB-10)](#2-components-r-web-01--r-web-10)
- [3. State (R-WEB-11 .. R-WEB-18)](#3-state-r-web-11--r-web-18)
- [4. Data fetching (R-WEB-19 .. R-WEB-26)](#4-data-fetching-r-web-19--r-web-26)
- [5. TypeScript (R-WEB-27 .. R-WEB-34)](#5-typescript-r-web-27--r-web-34)
- [6. Forms (R-WEB-35 .. R-WEB-40)](#6-forms-r-web-35--r-web-40)
- [7. Performance (R-WEB-41 .. R-WEB-48)](#7-performance-r-web-41--r-web-48)
- [8. Accessibility (R-WEB-49 .. R-WEB-54)](#8-accessibility-r-web-49--r-web-54)
- [9. Testing (R-WEB-55 .. R-WEB-60)](#9-testing-r-web-55--r-web-60)
- [10. Index by enforcement point](#10-index-by-enforcement-point)
- [11. Severity calibration and waiver policy](#11-severity-calibration-and-waiver-policy)
- [12. Situational quick index](#12-situational-quick-index)
- [13. Phased adoption for legacy codebases](#13-phased-adoption-for-legacy-codebases)
- [14. Catalog maintenance](#14-catalog-maintenance)
- [15. Rule-to-example cross-reference](#15-rule-to-example-cross-reference)
- [16. Terminology used by the rules](#16-terminology-used-by-the-rules)
- [17. Worked review examples](#17-worked-review-examples)
- [18. Quick-reference card](#18-quick-reference-card)
- [19. Rule proposal and amendment template](#19-rule-proposal-and-amendment-template)
- [20. Catalog health metrics](#20-catalog-health-metrics)
- [21. Workflow pointers](#21-workflow-pointers)

## 1. How to read this catalog

Every rule follows the same six fields:

- **Severity** — `MUST` (violations block merge), `SHOULD` (violations need a written justification in the PR), `MUST NOT` (the pattern is prohibited outright).
- **Statement** — one checkable sentence.
- **Rationale** — the mechanism and the law behind it, two sentences maximum; depth lives in the law file.
- **Verification** — how a reviewer or a tool confirms compliance. Tools win over eyeballs; a rule verified only by humans is flagged as such.
- **Good / Bad** — the shortest code that shows the difference. Snippets are minimal, not production-complete.
- **Edge case** — the documented corner where the rule bends, and what applies there.

Severities are calibrated: roughly 80% of rules are `MUST` because they protect invariants; `SHOULD` is for rules whose cost-benefit depends on context. A `SHOULD` violation without a written justification is treated as a `MUST` violation in gate review.

Rules cite their enforcing law as **Enforces**. When a rule and your context conflict, the resolution procedure is in the law file, section 17 (conflicts): name the laws in tension, pick a heuristic, write it down. The catalog is deliberately opinion-free about *how* to structure a feature and strict about the invariants that keep features composable.

## 2. Components (R-WEB-01 .. R-WEB-10)

### R-WEB-01 - One component, one responsibility

**Severity:** MUST | **Enforces:** LAW-WEB-12, SK-29

**Statement.** A component does one job: present data, own one interaction, or fetch one resource — never more than one of these per component.

**Rationale.** Mixed responsibilities make every change touch a component that also does unrelated work; re-render scope and test surface both grow with the coupling.

**Verification.** Read the component body in review; more than one of (fetching, stateful interaction logic, large JSX composition) in one file is a finding. File length over roughly 200 lines is a smell prompting the question, not a violation by itself.

**Good.**

```tsx
function OrderRow({ order, onSelect }: { order: Order; onSelect: (id: string) => void }) {
  return <tr onClick={() => onSelect(order.id)}>{/* cells */}</tr>;
}
```

**Bad.**

```tsx
function OrdersPage() {
  const [orders, setOrders] = useState([]);
  useEffect(() => { fetch('/api/orders').then(r => r.json()).then(setOrders); }, []); // fetching
  const [selectedId, setSelectedId] = useState<string | null>(null);                 // interaction
  return <table>{/* 300 lines of composition */}</table>;                            // composition
}
```

**Edge case.** Tiny leaf components that format one value and render it are one responsibility by definition, even with a derived computation inside.

### R-WEB-02 - One primary export per component file

**Severity:** SHOULD | **Enforces:** SK-29

**Statement.** A component file exports one primary component; helpers used only by it stay unexported in the same file; shared pieces get their own file.

**Rationale.** Single-export files make imports, code-splitting boundaries, and "who uses this" searches unambiguous.

**Verification.** Scan exports per file: more than one component export requires a justification comment naming the coupling.

**Good.**

```tsx
// order-row.tsx — one export, one private helper.
function CellValue({ value }: { value: string }) { return <td>{value}</td>; }
export function OrderRow({ order }: { order: Order }) { return <tr><CellValue value={order.id} /></tr>; }
```

**Bad.**

```tsx
export function OrderRow({}: Props) {}
export function OrderTable({}: Props) {}  // unrelated second export in the same file
export function useOrderRows() {}         // hook exported from a component file
```

**Edge case.** `index.ts` barrel files re-exporting a family are exempt; they define a module boundary, not a component.

### R-WEB-03 - Props carry the narrowest data a component needs

**Severity:** MUST | **Enforces:** LAW-WEB-12, LAW-WEB-13

**Statement.** A component receives the fields it uses, not a whole domain object "just in case", and not a store subscription to everything.

**Rationale.** Narrow props make data flow visible, keep memoization effective, and document the component's real dependencies at the type level.

**Verification.** In review, check that each prop name is referenced in the component body; a prop never read is removed. Store subscriptions inside presentational components are a finding.

**Good.**

```tsx
function Avatar({ src, size, alt }: { src: string; size: 24 | 48; alt: string }) {}
```

**Bad.**

```tsx
function Avatar({ user }: { user: UserWithOrdersAndPrefs }) {} // uses user.avatarUrl only
```

**Edge case.** A genuinely broad object (a table row) passed to a row renderer is fine — the row *is* the narrow data for that renderer; do not destructure twenty fields into props.

### R-WEB-04 - Variants are unions, not boolean prop soup

**Severity:** MUST | **Enforces:** LAW-WEB-14

**Statement.** Component appearance and behavior variants are expressed as a single union prop (`variant: 'primary' | 'ghost'`), never as parallel booleans (`isPrimary, isGhost, isDanger`).

**Rationale.** Booleans overlap; `{isPrimary: true, isDanger: true}` is an unrepresentable state made representable, and every consumer guesses resolution order.

**Verification.** Component prop types are scanned for more than one boolean describing the same axis; a union replaces it.

**Good.**

```tsx
type ButtonProps = { variant?: 'primary' | 'ghost' | 'danger'; size?: 'sm' | 'md' };
```

**Bad.**

```tsx
type ButtonProps = { isPrimary?: boolean; isGhost?: boolean; isDanger?: boolean; isSmall?: boolean };
// 16 combinations, 8 meaningful; the component's internal priority order is undocumented.
```

**Edge case.** Two booleans on genuinely independent axes (e.g. `disabled` and `loading`) are fine — the rule targets one axis expressed as many flags.

### R-WEB-05 - Composition via children and render props over config props

**Severity:** SHOULD | **Enforces:** SK-29

**Statement.** When a component must render caller-defined content, prefer `children` or a render prop over a `mode`/`type` string that switches internal templates.

**Rationale.** Composition keeps the component's API open for extension without editing it, and avoids template-switch functions that grow one branch per use case.

**Verification.** Prop types containing `mode` or `template` strings whose values select different JSX are reviewed for replacement by children.

**Good.**

```tsx
function Card({ header, children }: { header?: React.ReactNode; children: React.ReactNode }) {}
```

**Bad.**

```tsx
function Card({ type }: { type: 'user' | 'order' | 'invoice' }) {} // internal switch grows per feature
```

**Edge case.** Design-system components with a fixed, closed set of variants legitimately use `variant` unions (R-WEB-04) — the rule targets *content* variation, not *style* variation.

### R-WEB-06 - Presentational components contain no data access

**Severity:** MUST | **Enforces:** LAW-WEB-01

**Statement.** A component that renders from props must not call APIs, read stores, or subscribe to queries; data access lives in the route component, a container, or a hook passed down.

**Rationale.** Data access inside leaf components duplicates requests, breaks server-rendering purity, and makes the component untestable without the network.

**Verification.** Leaf components are scanned for `useQuery`/`fetch`/`useStore`; hits are either justified as container components or moved up.

**Good.**

```tsx
function OrderSummary({ order }: { order: Order }) { return <dl>{/* pairs */}</dl>; }
// page.tsx (server) fetches and passes the order.
```

**Bad.**

```tsx
function OrderSummary({ orderId }: { orderId: string }) {
  const { data } = useQuery({ queryKey: ['order', orderId], queryFn: () => api.getOrder(orderId) });
  return <dl>{/* ... */}</dl>; // leaf that fetches: untestable, uncacheable placement
}
```

**Edge case.** Small self-contained widgets that own their data lifecycle end to end (an autonomous badge) may fetch; they must be marked as containers in their doc comment.

### R-WEB-07 - Client boundary at the leaf

**Severity:** MUST | **Enforces:** LAW-WEB-03

**Statement.** In App Router, `"use client"` sits on the smallest component holding state, effects, or handlers; page and layout files stay server components.

**Rationale.** A boundary at page level hydrates the whole subtree; a leaf boundary hydrates only the interactive part and keeps everything else free.

**Verification.** Every `'use client'` file is reviewed: does it contain `useState`, `useEffect`, handlers, or browser APIs? If not, the directive is removed. Page and layout files carrying the directive need a written reason.

**Good.**

```tsx
// like-button.tsx
'use client';
export function LikeButton({ postId }: { postId: string }) {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{n}</button>;
}
// page.tsx (no directive) renders <LikeButton postId={post.id} /> inside server content.
```

**Bad.**

```tsx
// page.tsx
'use client';
export default function PostPage() { /* whole page hydrates for one button */ }
```

**Edge case.** A page whose entire content is one interactive widget (an editor) is legitimately client from the top; the justification comment is required.

### R-WEB-08 - Single-class styling, no descendant-chain overrides

**Severity:** MUST | **Enforces:** LAW-WEB-08

**Statement.** Component styles target one class; overriding happens by adding classes, layers, or variables — never by descendant selector chains or `!important` escalation.

**Rationale.** Specificity ratchets: every chain forces the next override to be heavier, ending in an uneditable stylesheet.

**Verification.** Stylelint rule flags selectors with two or more compound selectors targeting component classes; `!important` outside sanctioned utility layers is flagged.

**Good.**

```css
@layer components { .card-title { font-weight: var(--card-title-weight, 600); } }
/* override = set --card-title-weight in .card--compact, not a deeper selector */
```

**Bad.**

```css
.card .card-body .card-title { font-weight: 600; }
.sidebar .card .card-body .card-title { font-weight: 700; }
```

**Edge case.** Global `base`-layer rules targeting bare elements (`h1 { ... }`) are allowed; component overrides of them happen in the later `components` layer at equal-or-lower specificity.

### R-WEB-09 - Components render deterministically

**Severity:** MUST | **Enforces:** LAW-WEB-03

**Statement.** Render output depends only on props, state, and context — no `Date.now()`, `Math.random()`, `crypto.randomUUID()`, `localStorage`, or viewport reads during render.

**Rationale.** Nondeterministic renders break SSR hydration (server and client disagree) and make tests flaky.

**Verification.** Scan component bodies for the nondeterministic APIs; hits move into effects or event handlers.

**Good.**

```tsx
function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return <time>{now?.toISOString() ?? '--'}</time>; // stable first render, live after mount
}
```

**Bad.**

```tsx
function Clock() { return <time>{new Date().toISOString()}</time>; } // hydration mismatch guaranteed
```

**Edge case.** Server-only components may read time or randomness (their output never re-executes on the client); the file must not carry `'use client'`.

### R-WEB-10 - List keys are stable identities

**Severity:** MUST | **Enforces:** SK-29, LAW-WEB-13

**Statement.** Keys in mapped lists come from the data (id, slug); index keys only for static, never-reordered, stateless rows.

**Rationale.** Index keys corrupt reconciliation on insert, remove, or reorder: state leaks across rows and animations break.

**Verification.** Review every `.map(` for `key={i}` or `key={index}`; require a justification comment proving the list is static, or a stable key.

**Good.**

```tsx
{orders.map((o) => <OrderRow key={o.id} order={o} />)}
```

**Bad.**

```tsx
{orders.map((o, i) => <OrderRow key={i} order={o} />)} // reorder mutates identities under React
```

**Edge case.** Append-only logs rendered once per page load with no per-row state may use indices; the justification comment is required in review.

## 3. State (R-WEB-11 .. R-WEB-18)

### R-WEB-11 - State placement is derived, then justified

**Severity:** MUST | **Enforces:** LAW-WEB-12

**Statement.** For each piece of state introduced in a PR, the description names who reads it and who writes it, and placement follows the derivation (lowest ancestor, then URL, then cache, then store).

**Rationale.** Placement by habit produces giant stores and orphan state; the derivation is one sentence and prevents a class of later refactors.

**Verification.** PR template field "State placement"; gate reviewers check the reader/writer set matches the chosen home.

**Good.**

```md
State: selectedRowId — readers: Table, PreviewPane; writer: Table row click.
Derivation: lowest common ancestor is QueueLayout, so useState lives there.
```

**Bad.**

```tsx
// selectedRowId goes into the global app store "because it is important".
```

**Edge case.** Cross-page state (multi-step flows) derives to URL or a keyed draft cache; component state cannot span navigation.

### R-WEB-12 - Local before context before store

**Severity:** MUST | **Enforces:** LAW-WEB-12, LAW-WEB-13

**Statement.** `useState` first; context only when ancestor-lift breaks encapsulation; external store only for cross-cutting state with many scattered consumers.

**Rationale.** Each rung up costs re-render scope and indirection; most state never needs to leave its subtree.

**Verification.** New `createContext` or `create(...)` calls in a PR must name their consumers; fewer than three scattered consumers pushes the state down.

**Good.**

```tsx
const [isOpen, setIsOpen] = useState(false); // used by trigger + panel: local
```

**Bad.**

```tsx
const open = useUiStore((s) => s.dialogOpen); // one dialog's open flag in the global store
```

**Edge case.** State consumed by one component but *set* by a deep child of another tree justifies context or store despite few readers.

### R-WEB-13 - No server data in client stores

**Severity:** MUST | **Enforces:** LAW-WEB-01

**Statement.** Zustand, Redux, and Jotai stores never hold API response bodies; server data is read from the data layer's cache.

**Rationale.** Copied server data decays silently, duplicates requests, and forks truth; the cache already deduplicates and revalidates.

**Verification.** Store shapes are reviewed for API-shaped fields (`users: User[]`); hits are replaced by query hooks.

**Good.**

```tsx
const { data: users } = useQuery({
  queryKey: ['users', tenantId],
  queryFn: () => api.users.list(tenantId),
});
```

**Bad.**

```tsx
const useUserStore = create<Store>(() => ({ users: [] })); // filled somewhere, refetched never
```

**Edge case.** Offline-first replicas and draft copies are allowed with a doc comment declaring sync policy and the source-of-truth key.

### R-WEB-14 - Contexts split by change frequency

**Severity:** SHOULD | **Enforces:** LAW-WEB-13

**Statement.** A context whose value changes on hot interactions (typing, dragging) is separated from contexts that change rarely (theme, session identity).

**Rationale.** Every consumer re-renders on any provider change; hot and rare values in one context couple unrelated subtrees to keystrokes.

**Verification.** Review provider values: object literals containing both hot and rare fields are split; memoized provider values are checked for stability.

**Good.**

```tsx
const ThemeContext = createContext<Theme>('light');                  // rare
const ComposerDraftContext = createContext<DraftState | null>(null); // hot, isolated
```

**Bad.**

```tsx
const AppContext = createContext({ theme, draft, user, paletteOpen }); // keystrokes re-render the app
```

**Edge case.** Very small trees (a widget) may keep one context; the justification is the tree size, stated in the provider file.

### R-WEB-15 - Draft and committed values are distinct states

**Severity:** SHOULD | **Enforces:** LAW-WEB-12, LAW-WEB-13

**Statement.** Hot inputs keep a local draft; the committed value (URL, store, cache) updates on submit, blur, or debounce — the two are never conflated into one subscription.

**Rationale.** Committing per keystroke widens re-renders and floods history; drafting in the committed location desynchronizes input from truth.

**Verification.** Search-param writers called on every keystroke without replace or debounce are findings; store fields named `draft*` are reviewed for commit points.

**Good.**

```tsx
const [draft, setDraft] = useState(query);
useEffect(() => {
  const t = setTimeout(() => router.replace(`/search?q=${encodeURIComponent(draft)}`), 200);
  return () => clearTimeout(t);
}, [draft, router]);
```

**Bad.**

```tsx
<input onChange={(e) => { setQuery(e.target.value); router.push(`/search?q=${e.target.value}`); }} />
// history floods; back is unusable; every keystroke re-renders the page tree.
```

**Edge case.** Live-filtering small local lists (up to 50 items) may commit per keystroke with `replace` and no history churn — justified by measurement, not habit.

### R-WEB-16 - View configuration lives in the URL

**Severity:** MUST | **Enforces:** LAW-WEB-07

**Statement.** Filters, sort, page, tab, and selected-entity state are URL search params; the view derives from them on mount and writes them on change.

**Rationale.** Refresh, sharing, back and forward, and support reproduction all read the URL; memory state dies with the tab.

**Verification.** Fresh-browser test: apply a filter, copy the URL, open it in a new tab — identical view. Gate item; also checked via the state placement note.

**Good.**

```tsx
const params = useSearchParams();
const page = parseAsInteger.parse(params.get('page')) ?? 1;
```

**Bad.**

```tsx
const [page, setPage] = useState(1); // reload resets; links share nothing
```

**Edge case.** High-cardinality state (selected cell in a huge grid) stays local with an explicit "copy link" affordance serializing on demand.

### R-WEB-17 - Replace for continuous input, push for discrete navigation

**Severity:** SHOULD | **Enforces:** LAW-WEB-07

**Statement.** Search params updated by typing or debouncing use `router.replace`; params updated by discrete user actions (page change, tab switch, filter apply) use `router.push`.

**Rationale.** Push-per-keystroke floods history; replace-on-page-change erases undo the user expects.

**Verification.** Review router calls: a `push` inside a keydown or onChange handler is a finding; a `replace` on pagination controls is a finding.

**Good.**

```tsx
onSubmit={() => router.push(`/orders?${params}`)}  // apply button: history entry wanted
```

**Bad.**

```tsx
onKeyDown={() => router.push(`/orders?q=${draft}`)} // one history entry per character
```

**Edge case.** Live "search as you type" that navigates to results may use `replace` while typing and `push` once on Enter — the hybrid is documented in the component.

### R-WEB-18 - Derived state is computed, never stored

**Severity:** MUST | **Enforces:** LAW-WEB-12, LAW-WEB-14

**Statement.** Values computable from existing state (filtered lists, totals, display strings) are computed at render or in `useMemo` — never written into another state or store field.

**Rationale.** Stored derivations desynchronize from their inputs and double the invalidation burden.

**Verification.** Review `useEffect` blocks whose only job is `setDerived(f(input))` — replace with direct computation.

**Good.**

```tsx
const visible = useMemo(() => orders.filter(matches(filters)), [orders, filters]);
```

**Bad.**

```tsx
useEffect(() => { setVisibleOrders(orders.filter(matches(filters))); }, [orders, filters]); // a second source of truth
```

**Edge case.** Expensive derivations (sorting 100k rows) may be precomputed in a worker and *cached* — the cache carries an input fingerprint and staleness is explicit.

## 4. Data fetching (R-WEB-19 .. R-WEB-26)

### R-WEB-19 - Fetch through the data layer, not useEffect

**Severity:** MUST NOT (`useEffect` + `useState` fetch) | **Enforces:** LAW-WEB-01

**Statement.** Client-side server-state reads go through TanStack Query, SWR, RTK Query, or RSC; hand-rolled `useEffect(() => { fetch(...) })` patterns are prohibited.

**Rationale.** The hand-rolled pattern lacks caching, dedup, retry, race protection, and lifecycle modeling; reimplementing them per component is the bug farm the law bans.

**Verification.** Lint rule flags `useEffect` blocks containing fetch or axios calls; exceptions require a comment naming why the data layer does not apply.

**Good.**

```tsx
const { data: order, isPending, error, refetch } = useQuery({
  queryKey: orderKeys.detail(id),
  queryFn: () => api.getOrder(id),
});
```

**Bad.**

```tsx
useEffect(() => {
  let ok = true;
  fetch(`/api/orders/${id}`).then(r => r.json()).then(d => ok && setOrder(d));
  return () => { ok = false; };
}, [id]); // no cache, no retry, no dedup, race-guarded by hand — per component
```

**Edge case.** One-shot non-cacheable effects (telemetry pings) are effects, not queries; they hold no state and are exempt.

### R-WEB-20 - Query keys include every dependency

**Severity:** MUST | **Enforces:** LAW-WEB-02

**Statement.** A query key contains all inputs that change the response: resource id, filters, pagination, and scope (tenant, user, locale).

**Rationale.** Missing key parts make different data collide under one entry — the cross-tenant leak and the stale-filter bug share this root.

**Verification.** Review key arrays: any variable referenced by `queryFn` but absent from the key is a blocking finding; tenant and user scope required where APIs are scoped.

**Good.**

```tsx
queryKey: ['orders', tenantId, userId, filters, page]
```

**Bad.**

```tsx
queryKey: ['orders'] // queryFn uses filters, tenantId, page — collisions and leaks guaranteed
```

**Edge case.** Scope constants that provably never vary per session (locale from a build constant) may stay out of the key with a comment saying why.

### R-WEB-21 - Key factories define all key shapes

**Severity:** SHOULD | **Enforces:** LAW-WEB-02

**Statement.** Query keys are built by factory objects (`orderKeys.list(filters)`) in one module; ad-hoc arrays in components are not allowed for shared resources.

**Rationale.** Factory sites are where invalidation maps live; scattered literals make invalidation un-greppable and drift-prone.

**Verification.** Search for inline `queryKey: ['` in components — hits for entities with an existing factory are findings; factories are reviewed for completeness (list, detail, aggregates).

**Good.**

```ts
export const orderKeys = {
  all: ['orders'] as const,
  lists: () => [...orderKeys.all, 'list'] as const,
  list: (f: Filters) => [...orderKeys.lists(), f] as const,
  detail: (id: string) => [...orderKeys.all, 'detail', id] as const,
};
```

**Bad.**

```tsx
useQuery({ queryKey: ['orders', 'list', JSON.stringify(filters)] }) // literal duplicated in 3 files, drifts
```

**Edge case.** Truly local one-off reads (a singleton config blob) may inline the key once; if it is ever read twice, the factory is mandatory.

### R-WEB-22 - Mutations end in a cache write or invalidation

**Severity:** MUST | **Enforces:** LAW-WEB-02

**Statement.** Every mutation's success path either writes the authoritative response into affected keys (`setQueryData`) or invalidates them (`invalidateQueries`); mutation-function-only mutations are prohibited.

**Rationale.** A mutation that invalidates nothing leaves ghost data: the change exists on the server and nowhere in the UI until a coincidental remount.

**Verification.** Review every `useMutation`: the `onSuccess` or `onSettled` block must name affected key families; the testing gate requires a cache assertion test.

**Good.**

```ts
onSuccess: (created) => {
  qc.setQueryData(orderKeys.detail(created.id), created);
  qc.invalidateQueries({ queryKey: orderKeys.lists() });
},
```

**Bad.**

```ts
const { mutate } = useMutation({ mutationFn: api.createOrder }); // cache untouched; back-navigation lies
```

**Edge case.** Mutations on non-cached resources (logout, telemetry) may skip cache work; the PR description names the exemption.

### R-WEB-23 - Stale time is set per key family by volatility

**Severity:** SHOULD | **Enforces:** LAW-WEB-02, LAW-WEB-11

**Statement.** Freshness windows are chosen per resource (currency list: one hour; notification badge: zero; order detail: thirty seconds) instead of global defaults; `staleTime: Infinity` requires justification.

**Rationale.** Default-zero staleness turns every focus into a refetch storm; blanket-long staleness turns every mutation into ghosts. Volatility is a property of the data, not of the app.

**Verification.** Key factory modules carry `staleTime` per family with a one-line volatility note; focus-triggered refetch storms in DevTools are findings.

**Good.**

```ts
{ queryKey: orderKeys.detail(id), staleTime: 30_000 } // churns on user action only
{ queryKey: ['notifications'], staleTime: 0 }         // must revalidate on focus
```

**Bad.**

```ts
new QueryClient({ defaultOptions: { queries: { staleTime: Infinity } } }) // set once, ghosts everywhere
```

**Edge case.** Session-scoped immutable data (feature flags fetched at boot) legitimately uses `Infinity` plus an explicit refetch on a window focus event.

### R-WEB-24 - Every optimistic update ships rollback and reconciliation

**Severity:** MUST (when optimistic) | **Enforces:** LAW-WEB-02, LAW-WEB-11

**Statement.** Optimistic mutations implement all three: context snapshot in `onMutate`, cache restore plus visible feedback in `onError`, and `invalidateQueries` in `onSettled`.

**Rationale.** Optimism without rollback ships lies; without reconciliation it ships drift. The pattern is atomic — one third missing fails the rule.

**Verification.** Testing gate: a test forces the API failure and asserts (a) cache restored and (b) user-visible error. Review: any `onMutate` without both siblings is blocking.

**Good.**

```ts
onMutate: async (v) => {
  await qc.cancelQueries({ queryKey: k });
  const prev = qc.getQueryData(k);
  qc.setQueryData(k, apply(v));
  return { prev };
},
onError: (_e, _v, ctx) => { qc.setQueryData(k, ctx?.prev); toast.error('Rename failed'); },
onSettled: () => qc.invalidateQueries({ queryKey: k }),
```

**Bad.**

```ts
onMutate: (v) => qc.setQueryData(k, apply(v)), // no snapshot, no rollback: the rename that silently reverts
```

**Edge case.** Fire-and-forget telemetry mutations may skip cache work entirely — they hold no optimistic state.

### R-WEB-25 - Loading, error, empty, and success are all rendered states

**Severity:** MUST | **Enforces:** LAW-WEB-11, LAW-WEB-14

**Statement.** Every view consuming async data renders four designed states: pending (skeleton matching final layout), error (with retry), empty (distinct from error), and success.

**Rationale.** Undesigned states render as blanks or spinners; empty-versus-error conflation sends users hunting for data that does not exist and generates support tickets that write themselves.

**Verification.** Component review: each query consumer has a branch per state; an empty state exists even when data "should always exist". Gate: state matrix in the component gate.

**Good.**

```tsx
if (isPending) return <TableSkeleton rows={5} />;
if (error) return <ErrorState error={error} onRetry={refetch} />;
if (!data.length) return <EmptyState title="No orders yet" action={<CreateOrderButton />} />;
return <OrderTable orders={data} />;
```

**Bad.**

```tsx
return data?.map(/* ... */) ?? null; // blank while loading, on error, and when empty — three bugs, one line
```

**Edge case.** Detail views where empty *is* an error (deep link to a deleted resource) may render a 404 state — the distinction is written in the branch.

### R-WEB-26 - Dependent queries are gated by enabled, never chained in effects

**Severity:** SHOULD | **Enforces:** LAW-WEB-01

**Statement.** Queries depending on other queries use the `enabled` option with stable keys; chaining fetches in `useEffect` after a query resolves is prohibited.

**Rationale.** `enabled` keeps the dependency declarative, race-safe, and cache-visible; effect-chaining hides a waterfall the profiler would have flagged.

**Verification.** Review: `useEffect(() => { if (user) refetchOrders(); })` patterns replaced by `enabled: !!user`.

**Good.**

```tsx
const user = useQuery({ queryKey: ['me'], queryFn: getMe });
const orders = useQuery({
  queryKey: ['orders', user.data?.id],
  queryFn: () => getOrders(user.data!.id), // safe: enabled guarantees presence
  enabled: !!user.data,
});
```

**Bad.**

```tsx
useEffect(() => { if (user.data) fetchOrders(user.data.id).then(setOrders); }, [user.data]); // private cache again
```

**Edge case.** Dependencies that are *user actions* (fetch on button click) are mutations with `onSuccess` cache writes, not gated queries.

## 5. TypeScript (R-WEB-27 .. R-WEB-34)

### R-WEB-27 - Strict compiler flags on, always

**Severity:** MUST | **Enforces:** SK-31, LAW-WEB-14

**Statement.** `strict: true`, `noUncheckedIndexedAccess: true`, and `noImplicitOverride: true` are enabled; committed code never carries `@ts-nocheck` or unexplained `@ts-ignore`.

**Rationale.** Each flag converts a runtime crash class into a compile error; disabling them re-opens classes the law closed.

**Verification.** CI runs `tsc --noEmit` on the exact tsconfig; suppression grep passes with zero hits or linked issues.

**Good.**

```json
{ "compilerOptions": { "strict": true, "noUncheckedIndexedAccess": true, "noImplicitOverride": true } }
```

**Bad.**

```ts
// @ts-ignore — type error unknown, "works on my machine"
const total = rows[0].amount; // noUncheckedIndexedAccess would have flagged rows[0] as possibly undefined
```

**Edge case.** Migration branches may carry suppressions with a tracking issue and expiry comment; the gate counts them and trends downward.

### R-WEB-28 - Unknown at boundaries, never any

**Severity:** MUST | **Enforces:** LAW-WEB-15, LAW-WEB-14

**Statement.** External input (API responses, URL params, storage, postMessage, form data) is typed `unknown` and narrowed by a schema before use; `any` is prohibited in committed code.

**Rationale.** `any` disables the type system exactly where the data is least trustworthy; `unknown` plus a parse keeps the boundary honest.

**Verification.** ESLint `no-explicit-any` at error level; `as any` is zero-tolerance; boundary functions are reviewed for schema usage.

**Good.**

```ts
const raw: unknown = await res.json();
const order = orderSchema.parse(raw); // typed or thrown
```

**Bad.**

```ts
const order: any = await res.json(); // every downstream access is a guess
```

**Edge case.** Vendored untyped modules may need one localized `any` at the adapter; it is quarantined in a single adapter file with a comment.

### R-WEB-29 - Lifecycles are unions, not flag sets

**Severity:** MUST | **Enforces:** LAW-WEB-14

**Statement.** Multi-phase state (request lifecycle, entity lifecycle, wizard steps) is a discriminated union; parallel booleans describing one lifecycle are prohibited.

**Rationale.** Boolean soups compile impossible combinations; unions make them unrepresentable and force exhaustive handling.

**Verification.** Review state shapes: `isLoading` + `isError` + `data?` in one object is a blocking finding; unions checked for tag-field naming consistency.

**Good.**

```ts
type SyncState =
  | { kind: 'idle' }
  | { kind: 'syncing'; startedAt: number }
  | { kind: 'failed'; error: Error }
  | { kind: 'done'; syncedAt: number };
```

**Bad.**

```ts
type SyncState = { isSyncing: boolean; hasFailed: boolean; lastSync?: Date }; // 4 combos, 3 meaningful
```

**Edge case.** Library-provided lifecycle fields (TanStack `status`) are adopted directly; do not double-wrap them (see laws file section 17.6).

### R-WEB-30 - Exhaustiveness is enforced with never

**Severity:** MUST | **Enforces:** LAW-WEB-14

**Statement.** Every switch over a discriminated union ends in a default arm assigning to `never`; every union consumer either handles all cases or fails to compile.

**Rationale.** Unions grow; the `never` check turns "someone added a case" from a silent runtime hole into a compile error at every consumer.

**Verification.** Review switch statements over unions; lint for missing default arms; the `assertNever` helper exists in shared utils.

**Good.**

```ts
switch (state.kind) {
  case 'idle': return null;
  case 'syncing': return <Spinner />;
  case 'failed': return <Retry error={state.error} />;
  case 'done': return <LastSync at={state.syncedAt} />;
  default: { const _x: never = state; return _x; }
}
```

**Bad.**

```ts
if (state.kind === 'syncing') return <Spinner />;
return <LastSync at={state.lastSync} />; // 'failed' falls through to a lie
```

**Edge case.** Exhaustive ternaries over two-case unions are acceptable; the `never` check is required from three cases up or wherever a case was added historically.

### R-WEB-31 - External input is schema-parsed at the edge

**Severity:** MUST | **Enforces:** LAW-WEB-15, LAW-WEB-14

**Statement.** Every entry point of untyped data (API route, server action, URL param, localStorage, webhook) validates with a schema whose inferred type the app then uses; types are never asserted onto raw input.

**Rationale.** Runtime data lies; a parse is a proof, an `as` is a wish. The security and type-model laws share this gate.

**Verification.** Review boundary files (`route.ts`, `actions.ts`, storage utils): each entry calls `.parse` or `.safeParse`; `as Type` on raw input is blocking.

**Good.**

```ts
export async function POST(req: Request) {
  const input = createOrderSchema.parse(await req.json());
}
```

**Bad.**

```ts
const input = (await req.json()) as CreateOrderInput; // trust by annotation
```

**Edge case.** Already-parsed framework values (route params as strings) still need shape narrowing (uuid pattern, integer) before domain use.

### R-WEB-32 - No non-null assertions, no unexplained casts

**Severity:** MUST NOT (bare `!` and blind `as`) | **Enforces:** SK-31

**Statement.** `value!` and `as X` require an adjacent comment naming the invariant that makes them safe; both are audited quarterly and trend to zero.

**Rationale.** Assertions are the type system's off switch; each one is an unchecked runtime assumption with production blast radius.

**Verification.** Grep for postfix `!` and `as [A-Z]` casts: each hit needs a comment; hits without comments are findings.

**Good.**

```ts
const el = form.querySelector<HTMLInputElement>('#email'); // narrow via generic
if (!el) throw new Error('email input missing');           // explicit failure path
```

**Bad.**

```ts
const id = params.get('id')!;   // "always there" until the support ticket
const order = data as Order;    // the API changed; this is now a different type
```

**Edge case.** JSX event targets (`e.target as HTMLInputElement`) are the sanctioned narrow use; a generic narrowing is still preferred.

### R-WEB-33 - Cross-domain ids are branded

**Severity:** SHOULD | **Enforces:** LAW-WEB-14

**Statement.** When two id domains meet (orderId versus userId, internal versus external id), each is a branded string type; a bare `string` parameter accepting both is a finding.

**Rationale.** Swapped ids type-check identically and fail at runtime with wrong-data bugs; brands make the swap unrepresentable.

**Verification.** Function signatures mixing two id-like strings are reviewed for brands; the brand utility module is referenced.

**Good.**

```ts
type OrderId = string & { __brand: 'OrderId' };
function getOrder(id: OrderId) {}
getOrder(userId); // compile error — the bug that used to ship
```

**Bad.**

```ts
function getOrder(id: string) {} // getOrder(someUserId) compiles and 404s in production
```

**Edge case.** Branding pays where domains genuinely meet; a single-domain CRUD app may skip it — the decision is recorded in the domain module header.

### R-WEB-34 - Domain types have one definition site

**Severity:** SHOULD | **Enforces:** SK-31

**Statement.** Each domain entity's type is defined once (next to its schema) and imported everywhere; hand-rolled duplicates of the same shape are findings.

**Rationale.** Duplicates drift: the API adds a field, three local copies miss it, and the compiler confidently checks against a fiction.

**Verification.** Search for type names defined more than once across the repo (excluding tests); schema-first modules use `z.infer` as the single origin.

**Good.**

```ts
export const orderSchema = z.object({ id: z.string(), totalCents: z.number() });
export type Order = z.infer<typeof orderSchema>; // one origin
```

**Bad.**

```ts
// types/order.ts
type Order = { id: string; totalCents: number };
// features/cart/types.ts
type Order = { id: string; total: number }; // "total"? drift shipped
```

**Edge case.** View-model types derived from domain types (a display row) are legitimately separate — they must reference the domain type in their definition, not restate its fields.

## 6. Forms (R-WEB-35 .. R-WEB-40)

### R-WEB-35 - Forms are forms

**Severity:** MUST | **Enforces:** LAW-WEB-06, LAW-WEB-09

**Statement.** Input groups use a `<form>` element with a submit button; fields have `<label>` elements linked via `htmlFor`; submission works through form semantics (client handler or server action).

**Rationale.** The form element provides Enter-to-submit, autofill, password managers, screen reader grouping, and the no-JS fallback; divs with click handlers provide none of it.

**Verification.** Review: `onClick={submit}` on a non-submit button or div is blocking; missing `htmlFor`/`id` pairing is blocking; the axe form rule set passes.

**Good.**

```tsx
<form action={saveProfile}>
  <label htmlFor="displayName">Display name</label>
  <input id="displayName" name="displayName" required />
  <button type="submit">Save</button>
</form>
```

**Bad.**

```tsx
<div>
  <input id="displayName" /> {/* no label, no form, no Enter key, no fallback */}
  <div onClick={save}>Save</div>
</div>
```

**Edge case.** Single-toggle controls (a checkbox acting as a switch) may live outside a form; they still need real input elements and labels.

### R-WEB-36 - Validation timing: submit first, field-after-touch

**Severity:** SHOULD | **Enforces:** LAW-WEB-11

**Statement.** Schema validation runs on submit; after first submission or field blur, per-field validation runs on change. Errors never appear before the user has expressed intent.

**Rationale.** Keystroke-zero errors tell users they are wrong before they have finished; submit-only validation buries feedback until the end. The hybrid matches expectations measured across form UX studies.

**Verification.** Manual walk: focus a pristine form and type one character — no errors shown; submit empty — all relevant errors shown; correct one field — only that field revalidates live.

**Good.**

```tsx
const form = useForm({ schema, mode: 'onSubmit', reValidateMode: 'onChange' });
```

**Bad.**

```tsx
const form = useForm({ schema, mode: 'onChange' }); // "Name is required" while typing the name
```

**Edge case.** Inline format hints (password strength meters) are affordances, not errors; they may update live with neutral styling.

### R-WEB-37 - One schema, both sides

**Severity:** MUST | **Enforces:** LAW-WEB-15, R-WEB-31

**Statement.** Form validation and server-side validation share one schema module; the client schema and the server schema for the same payload are the same object, not twins.

**Rationale.** Twin schemas drift: the client allows a field the server rejects and the user's work is lost with an opaque error; shared schemas also satisfy the security boundary for free.

**Verification.** Review: the client submit handler and the server action import the same schema symbol; duplicated inline object schemas are findings.

**Good.**

```ts
// lib/schemas/profile.ts — imported by the form AND the server action.
export const profileSchema = z.object({ displayName: z.string().min(1).max(80) });
```

**Bad.**

```ts
// client: { displayName: z.string().min(1) }
// server: { displayName: z.string().min(2).max(40) }  // silent data loss for 41-char names
```

**Edge case.** Server-only fields (captcha tokens, honeypots) extend the shared schema server-side via `.extend()`, never by forking it.

### R-WEB-38 - Error messages are specific, adjacent, and announced

**Severity:** MUST | **Enforces:** LAW-WEB-09

**Statement.** Field errors state what is wrong and how to fix it, render adjacent to the field, and are linked via `aria-describedby`; a generic "Invalid input" banner is prohibited.

**Rationale.** Adjacent, specific errors are the difference between recovery and abandonment; `aria-describedby` is what makes them reach screen readers.

**Verification.** Manual pass: submit an invalid form; every error names the fix. DOM check: each error container id is referenced by its field's `aria-describedby`; axe passes.

**Good.**

```tsx
<input id="email" aria-describedby="email-error" aria-invalid={!!errors.email} />
<p id="email-error">{errors.email?.message ?? 'Enter an address like name@company.com'}</p>
```

**Bad.**

```tsx
<p style={{ color: 'red' }}>{submitError}</p> // one generic banner, no field mapping, no SR association
```

**Edge case.** Cross-field errors (a date range) render once above the group with `role="alert"` and reference both fields in their text.

### R-WEB-39 - Submit controls model all submit states

**Severity:** MUST | **Enforces:** LAW-WEB-11, LAW-WEB-14

**Statement.** The submit control renders pending (disabled with visible reason and label change), error (re-enabled, focus returned to the first invalid field or error summary), and success states; double-submit is structurally prevented.

**Rationale.** Uncontrolled submits double-charge payments and duplicate rows; disabled-without-reason buttons strand users who cannot tell why nothing happens.

**Verification.** Manual: double-click submit rapidly — exactly one request in the network tab; pending state visible; after failure the button is re-enabled and focus lands on the error summary.

**Good.**

```tsx
<button type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
  {isSubmitting ? 'Saving…' : 'Save'}
</button>
```

**Bad.**

```tsx
<button type="submit" onClick={submit}>Save</button> // n clicks, n requests, no state anywhere
```

**Edge case.** Payment-grade submits keep the disabled state through navigation away (`beforeunload`) to prevent re-entry during redirect.

### R-WEB-40 - Server handlers re-verify identity, permission, and payload

**Severity:** MUST | **Enforces:** LAW-WEB-15

**Statement.** Server actions and route handlers called by forms (a) authenticate the session, (b) authorize against stored permissions, (c) re-validate the payload with the shared schema — order fixed, all three present.

**Rationale.** The form is a UI suggestion; the handler is the capability. Client validation, hidden fields, and disabled buttons are not security.

**Verification.** Security review: every `actions.ts` entry has the three steps in order; a direct request to the action with a valid session but no permission must return 403.

**Good.**

```ts
'use server';
export async function deleteProject(fd: FormData) {
  const session = await requireUser();                                     // (a)
  await assertCan(session.userId, 'project:delete', fd.get('projectId')); // (b)
  const input = deleteProjectSchema.parse({ id: fd.get('projectId') });   // (c)
}
```

**Bad.**

```ts
'use server';
export async function deleteProject(fd: FormData) {
  await db.projects.delete(String(fd.get('id'))); // any session deletes anything
}
```

**Edge case.** Public forms (contact, newsletter) still validate and rate-limit; steps (a) and (b) collapse to "no auth required" as an explicit, commented decision.

## 7. Performance (R-WEB-41 .. R-WEB-48)

### R-WEB-41 - Bundle budgets are numbers in CI

**Severity:** MUST | **Enforces:** LAW-WEB-04

**Statement.** A budget file sets hard per-route first-load JS numbers; CI fails on regression; a diff adding more than 15 KB compressed requires written justification.

**Rationale.** Bundle growth is invisible in diffs and visible in conversion; the sum only exists in CI, so enforcement must live there.

**Verification.** CI log shows the budget check running; a synthetic +20 KB dependency PR demonstrably fails the build once during gate setup.

**Good.**

```json
// budgets.json
{ "routes": { "/": 90, "/dashboard": 150, "/editor": 260 }, "unit": "KB", "compressed": "gzip" }
```

**Bad.**

```md
<!-- README: "we aim to keep the bundle small" — no numbers, no CI, no enforcement -->
```

**Edge case.** Admin-only routes may carry higher budgets; the numbers live in the same file with an audience note, never as an implicit exception.

### R-WEB-42 - Heavy regions load on intent

**Severity:** MUST | **Enforces:** LAW-WEB-04, LAW-WEB-03

**Statement.** Feature regions above roughly 40 KB compressed (chart editors, rich text, maps, export dialogs) are dynamically imported behind user intent (navigation, click, scroll into view) with a reserved-size skeleton.

**Rationale.** Most users never open most heavy regions; paying their bytes up front taxes everyone for a minority interaction.

**Verification.** Route treemap reviewed per release: heavy libraries appear only in lazy chunks; the skeleton reserves the region's final size.

**Good.**

```ts
const ChartEditor = dynamic(() => import('./chart-editor'), {
  loading: () => <EditorSkeleton />, // reserved size, no shift
  ssr: false,
});
```

**Bad.**

```ts
import { ChartEditor } from './chart-editor'; // 140 KB in the entry chunk for an optional tool
```

**Edge case.** Regions needed for first paint (nav, search) are not deferred; "intent" excludes above-the-fold essentials by definition.

### R-WEB-43 - Import discipline: no barrels of everything

**Severity:** SHOULD | **Enforces:** LAW-WEB-04

**Statement.** Icon sets, utility libraries, and component libraries are imported per-symbol or via verified tree-shakable entries; `import * as` on large packages is prohibited.

**Rationale.** Barrel imports defeat tree-shaking in practice (side-effect heuristics, CommonJS interop) and quietly double entry size.

**Verification.** Bundle analyzer runs in CI on main: a treemap artifact is attached to release PRs; icon barrels are grepped and replaced.

**Good.**

```ts
import debounce from 'lodash/debounce';          // or lodash-es per-function
import { FiTrash } from 'react-icons/fi';        // single icon, named import
```

**Bad.**

```ts
import * as Icons from 'react-icons/fi'; // ~300 icons bundled, 3 used
import { debounce } from 'lodash';       // full CommonJS build in the chunk
```

**Edge case.** Packages shipping true ESM with `sideEffects: false` may allow namespace imports; verification is the analyzer output, not the package's promise.

### R-WEB-44 - Platform APIs before polyfill bundles

**Severity:** SHOULD | **Enforces:** LAW-WEB-04

**Statement.** Capabilities covered by baseline platform APIs (Intl formatting, ResizeObserver, AbortController, structuredClone, URL/URLSearchParams) use the platform; polyfills only for the documented support floor.

**Rationale.** Every polyfill is bytes paid by visitors whose browsers already have the feature; the support floor is a product decision, not a bundle default.

**Verification.** Browser-support matrix documented; dependency scan for `core-js`/`polyfill-*` entries justifying each against the matrix.

**Good.**

```ts
const price = new Intl.NumberFormat(locale, { style: 'currency', currency }).format(cents / 100);
```

**Bad.**

```ts
import formatMoney from 'legacy-money-lib'; // 30 KB for what Intl does natively
```

**Edge case.** Legacy-Safari targets may need selective polyfills via targeted `browserslist` config rather than blanket `core-js` imports.

### R-WEB-45 - Effects never fetch and never read layout in render

**Severity:** MUST | **Enforces:** LAW-WEB-01, LAW-WEB-05

**Statement.** `useEffect` bodies neither initiate server-state fetches (R-WEB-19) nor read layout (`offsetWidth`, `getBoundingClientRect`) whose result feeds state during the same commit.

**Rationale.** Fetch-in-effect recreates the private cache; read-then-setState-in-effect forces layout flushes inside every commit and often loops.

**Verification.** Review effects: `fetch` calls blocked by R-WEB-19 lint; `getBoundingClientRect` results feeding `setState` require a measurement-then-store pattern with a resize observer.

**Good.**

```tsx
const ref = useRef<HTMLDivElement>(null);
const [width, setWidth] = useState(0);
useEffect(() => {
  const ro = new ResizeObserver((entries) => setWidth(entries[0].contentRect.width));
  if (ref.current) ro.observe(ref.current);
  return () => ro.disconnect();
}, []);
```

**Bad.**

```tsx
useEffect(() => { setWidth(ref.current?.offsetWidth ?? 0); }); // flush per commit; misses resizes
```

**Edge case.** One-time measure-on-mount before a canvas draw is legitimate: measure in `useLayoutEffect`, store once, and document why resize does not apply.

### R-WEB-46 - Re-render fixes follow profiling, not vibes

**Severity:** SHOULD | **Enforces:** LAW-WEB-13

**Statement.** `memo`, `useMemo`, and `useCallback` are added only after a Profiler trace shows the re-render cost; each carries a comment naming the measured path.

**Rationale.** Blind memoization adds comparison cost, obscures data flow, and fixes nothing when prop identities are unstable — the actual cause.

**Verification.** Performance gate: the trace for a representative interaction is attached to optimization PRs; memo without a trace note is reverted or justified.

**Good.**

```tsx
// Profiled 2024-11: typing re-rendered 400 rows (38 ms); Row memo + stable props cut to 2.
const Row = memo(function Row({ id, title }: RowProps) { return <li data-id={id}>{title}</li>; });
```

**Bad.**

```tsx
const Everything = memo(Everything); // memo on 60 components "for safety", no profile, no effect
```

**Edge case.** Memoizing expensive-by-construction leaves (charts, syntax-highlighted code) is legitimate without a trace — the cost is self-evident and stated.

### R-WEB-47 - Animation and scroll effects use compositor-safe properties

**Severity:** MUST | **Enforces:** LAW-WEB-05

**Statement.** Animations change `transform` and `opacity`; scroll-linked effects avoid per-frame layout reads; enter/exit and progress animations never animate layout properties (`width`, `top`, `margin`).

**Rationale.** Layout properties force style, layout, and paint per frame; compositor properties skip all three and stay smooth on low-end devices.

**Verification.** Grep animation CSS for `width:`/`top:`/`height:` transitions on interactive elements; scroll handlers reviewed for measurement-per-frame.

**Good.**

```css
.drawer { transform: translateX(100%); transition: transform 240ms ease; }
.drawer[data-open='true'] { transform: translateX(0); }
```

**Bad.**

```css
.drawer { left: 100%; transition: left 240ms; } /* layout + paint every frame */
```

**Edge case.** Height animations for accordions may use grid-template-rows (`0fr` to `1fr`) or measured max-height with `will-change` removed after settle; justification comment required.

### R-WEB-48 - Async assets reserve their space before loading

**Severity:** MUST | **Enforces:** LAW-WEB-10

**Statement.** Every image carries intrinsic dimensions (or a sized container), fonts use metric-compatible fallbacks, ads and embeds occupy fixed slots, and late-mounting UI overlays without pushing content.

**Rationale.** Layout shift is deterministic in code: each shift traces to a file; reservation is zero-runtime and removes the entire class.

**Verification.** Performance gate: CLS lab check at or under 0.1 with attribution screenshots; `next/image` usage audit; font fallback metrics verified via DevTools font loading trace.

**Good.**

```tsx
<Image src={post.cover} alt="" width={1200} height={630} sizes="(min-width: 1024px) 720px, 100vw" />
<div className="ad-slot" style={{ aspectRatio: '728 / 90' }} />
```

**Bad.**

```tsx
<img src="/hero.jpg" />            <!-- shifts by its own height -->
<div className="ad" />             <!-- sizes itself on mount, pushes the article -->
<aside className="cookie-bar" />   <!-- in flow: pushes everything on mount -->
```

**Edge case.** Unknown-content embeds reserve a max-size box and center-crop (`object-fit: cover`); the shift is chosen away, not optimized.

## 8. Accessibility (R-WEB-49 .. R-WEB-54)

### R-WEB-49 - Native elements before ARIA

**Severity:** MUST | **Enforces:** LAW-WEB-09, LAW-WEB-06

**Statement.** Interactive UI uses native elements (`button`, `a`, `input`, `select`, `details`, `dialog`) by default; ARIA attributes appear only to repair semantics or implement composite patterns from the WAI-ARIA Authoring Practices.

**Rationale.** Native elements ship keyboard behavior, roles, states, and platform integration for free; a `div` with a role reimplements (and usually forgets) what the platform already does.

**Verification.** Review: every `role=` or `tabIndex=` in a diff is justified against a native alternative; axe-core "landmark/role" rules pass on changed pages.

**Good.**

```tsx
<dialog ref={ref} aria-labelledby="confirm-title"> {/* native modal: trap, Esc, backdrop */}
  <h2 id="confirm-title">Delete project?</h2>
</dialog>
```

**Bad.**

```tsx
<div role="dialog" className="modal">{/* hand-rolled trap that loses focus on Tab order change */}</div>
```

**Edge case.** Composite widgets (combobox, tree, grid) legitimately use full ARIA patterns; the pattern name from APG is referenced in a comment and the keyboard contract is tested in gate 7.

### R-WEB-50 - Every control has an accessible name

**Severity:** MUST | **Enforces:** LAW-WEB-09

**Statement.** Every interactive control exposes an accessible name: a visible label, `aria-label`, or `aria-labelledby`; icon-only buttons and inputs without labels are blocking findings.

**Rationale.** Assistive technology announces nothing useful for unnamed controls ("button, button, button"); voice-control users cannot target them; the failure is invisible to sighted mouse users, which is exactly why it survives.

**Verification.** axe-core button-name and label rules on changed components; manual spot check with a screen reader on new flows.

**Good.**

```tsx
<button aria-label="Remove item 3" onClick={remove}><TrashIcon /></button>
<label htmlFor="qty">Quantity</label>
<input id="qty" type="number" />
```

**Bad.**

```tsx
<button onClick={remove}><TrashIcon /></button> {/* announced as "button" */}
<input type="text" placeholder="Quantity" />    {/* placeholder is not a label */}
```

**Edge case.** Visible text inside a button is its name; `aria-label` is only added when it *improves* on the visible text (e.g. including the item name), and it must start with the visible text per convention.

### R-WEB-51 - Focus is managed on route and overlay changes

**Severity:** MUST | **Enforces:** LAW-WEB-09

**Statement.** Route changes move focus to the new view's heading (or the router's skip link target); opening a modal traps and moves focus in; closing restores focus to the trigger; focus outlines are never removed without replacement.

**Rationale.** Keyboard users are otherwise teleported to `body` after navigation (disoriented, repeating Tab from the top) or trapped outside/inside overlays; invisible focus makes the keyboard unusable even when the order is right.

**Verification.** Keyboard walk: navigate, open modal, Tab through, Esc close — focus lands back on the trigger; `:focus-visible` styles exist on every interactive element; gate 7 checklist items.

**Good.**

```tsx
function DeleteDialog({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const triggerRef = useFocusReturn(); // restores focus on unmount
  return <dialog ref={ref} onClose={onClose}>{/* native trap + restore */}</dialog>;
}
```

**Bad.**

```css
*:focus { outline: none; } /* keyboard users lost their only pointer */
```

**Edge case.** In-app focus changes that are *predictable continuations* (submitting a wizard moves focus to the next step's first field) are correct; the rule forbids losing focus, not moving it deliberately.

### R-WEB-52 - Async updates are announced via live regions

**Severity:** MUST | **Enforces:** LAW-WEB-09, LAW-WEB-11

**Statement.** Async feedback (toasts, inline status, validation summaries, loading completions) is announced with `role="status"` / `aria-live="polite"` for results and `role="alert"` for failures; the announcement region exists before the content does.

**Rationale.** Screen readers do not re-read the page when it changes; without a live region, the outcome of a user action (saved, failed, 3 results found) is invisible to non-sighted users.

**Verification.** Screen reader spot check: trigger a save and a failure; both are announced. DOM check: live regions are mounted once (not per-toast), since region insertion is itself unreliable for announcement.

**Good.**

```tsx
<div aria-live="polite" role="status" className="sr-only">{announcement}</div>
{/* announcement strings set from state; region persists across updates */}
```

**Bad.**

```tsx
{toast && <div className="toast">{toast}</div>} {/* sighted-only feedback; region mounts too late anyway */}
```

**Edge case.** Regions that update more often than once per second (progress percentages) should announce coarse milestones (25/50/75/100) rather than every tick.

### R-WEB-53 - Contrast is computed, not eyeballed

**Severity:** MUST | **Enforces:** LAW-WEB-09

**Statement.** Text meets 4.5:1 against its background (3:1 for text 18.66px bold or 24px+, and for UI borders/icons); values are computed with the WCAG relative-luminance formula or a verified tool; disabled-state exceptions are documented.

**Rationale.** Contrast failures are the most common WebAIM Million finding and the cheapest to fix; they also correlate with real low-vision exclusion, not just audit checkboxes.

**Verification.** Contrast computation on every new color pair (tokens computed once in the theme module); axe color-contrast rules on changed pages; gate 7 documents the computation procedure.

**Good.**

```ts
// theme.ts — computed once, fails the build if a pair is sub-AA.
assertContrast(theme.text.body, theme.bg.page, 4.5);
assertContrast(theme.text.muted, theme.bg.page, 4.5);
```

**Bad.**

```tsx
<span style={{ color: '#767676' }}>Need help?</span> {/* 3.9:1 on white — ships because it "looks fine" */}
```

**Edge case.** Text over images uses a computed gradient scrim with the text color pair still verified; "the image is usually light" is not a computation.

### R-WEB-54 - The keyboard path is complete for primary flows

**Severity:** MUST | **Enforces:** LAW-WEB-09

**Statement.** Every primary flow (signup, core CRUD, checkout, search) is completable with keyboard only: Tab order logical, all controls reachable, no traps outside intentional modals, shortcuts documented.

**Rationale.** The keyboard path is the accessibility floor's executable test: if the flow cannot be completed without a mouse, every other a11y property is moot for the users affected.

**Verification.** Gate 7 keyboard walk per flow with recorded evidence (screenshots or session notes); the walk script lists each keystroke, which doubles as the shortcut documentation.

**Good.**

```md
Keyboard walk — checkout: Tab reaches Cart (1), Quantity inputs (2..n), Remove buttons, then Proceed.
Enter on Proceed focuses first invalid field on error; on success, focus moves to confirmation heading.
Evidence: recording at /walkthroughs/checkout-kbd-2024-11.webm
```

**Bad.**

```tsx
<div onClick={checkout}>Proceed</div> {/* unreachable: the walk ends here for keyboard users */}
```

**Edge case.** Drag-and-drop boards must offer keyboard moves (arrow/Enter or move-up/down buttons); the alternative is part of the widget, not a follow-up ticket.

## 9. Testing (R-WEB-55 .. R-WEB-60)

### R-WEB-55 - Tests assert behavior, not implementation

**Severity:** MUST | **Enforces:** SK-29 anti-pattern list

**Statement.** Tests interact with the component the way a user does (render, click, type, observe output) and assert on observable results; internal calls (state setters, store methods, fetch mocks' internals) are not asserted directly.

**Rationale.** Implementation tests break on every refactor (teaching teams to distrust tests) and pass while the product is broken; behavior tests survive refactors and catch real regressions.

**Verification.** Review: tests reaching into `instance.state`, asserting `toHaveBeenCalledWith` on internal helpers, or snapshotting internals are rewritten; test names read as user-visible behaviors.

**Good.**

```tsx
it('adds the item to the cart and shows the count', async () => {
  render(<ProductCard product={product} />);
  await userEvent.click(screen.getByRole('button', { name: /add to cart/i }));
  expect(await screen.findByText('Cart (1)')).toBeVisible();
});
```

**Bad.**

```tsx
it('calls setCart', () => {
  const setCart = vi.fn();
  render(<ProductCard product={product} setCart={setCart} />);
  fireEvent.click(screen.getByText('Add'));
  expect(setCart).toHaveBeenCalledWith([product]); // couples the test to one of many valid designs
});
```

**Edge case.** Unit tests of pure logic (formatters, reducers, schemas) assert on inputs and outputs directly — that *is* their observable behavior.

### R-WEB-56 - Queries are user-centric

**Severity:** MUST | **Enforces:** R-WEB-55

**Statement.** Testing Library queries use `getByRole` first, then labels/text; test ids are the last resort for cases with no semantic equivalent; `data-testid` probing of styling structures is prohibited.

**Rationale.** Role-first queries double as accessibility checks — a component that cannot be found by role usually cannot be found by a screen reader either; the test suite becomes a de facto a11y net.

**Verification.** ESLint Testing Library rules (`prefer-screen-queries`, no `getByTestId` without a comment); a11y audit findings cross-checked against test queries.

**Good.**

```tsx
screen.getByRole('button', { name: 'Remove item 3' });
screen.getByLabelText('Quantity');
```

**Bad.**

```tsx
screen.getByTestId('btn-remove-3');   // would break silently if the accessible name disappeared
container.querySelector('.btn--remove'); // CSS-coupled, breaks on styling refactor
```

**Edge case.** Canvas/WebGL content has no roles; test ids plus an `aria-label` on the canvas are the sanctioned bridge.

### R-WEB-57 - Integration over snapshots

**Severity:** SHOULD | **Enforces:** R-WEB-55

**Statement.** Test suites favor integration tests (component + data layer + router) over snapshot suites; snapshot tests exist only for stable, reviewer-readable surfaces (serialized error output) and never for whole component trees.

**Rationale.** Snapshot suites get updated reflexively (`-u`) and stop encoding intent; integration tests encode the interaction contract that survives design changes.

**Verification.** Suite composition reviewed per release: snapshot count trend, integration coverage of primary flows; any `__snapshots__` over ~50 lines per file is questioned.

**Good.**

```tsx
it('renders the empty state with a create action', async () => {
  render(<OrdersPage />, { queryState: emptyState });
  expect(screen.getByRole('heading', { name: 'No orders yet' })).toBeVisible();
  expect(screen.getByRole('button', { name: 'Create order' })).toBeEnabled();
});
```

**Bad.**

```tsx
expect(container.firstChild).toMatchSnapshot(); // 400-line blob; reviewed with -u; intent: none
```

**Edge case.** Storybook-style visual regression snapshots (pixel diffs of design-system components) are a different tool with different rules; they are allowed under the design system's own governance.

### R-WEB-58 - Critical paths have CI e2e coverage

**Severity:** MUST | **Enforces:** SK-29, SK-38

**Statement.** The critical user paths (signup/login, core CRUD, checkout, search) each have at least one end-to-end test running in CI against a production-like build, including one assertion per designed state (success, failure, empty).

**Rationale.** Integration tests cannot see routing, streaming, hydration, and cache behavior across pages — exactly the layers where the laws fail in production; e2e on the real build catches what dev-mode masking hides.

**Verification.** CI pipeline shows the e2e stage running on PRs touching app code; the path inventory lists each critical path with its test file link.

**Good.**

```ts
test('checkout completes and shows confirmation', async ({ page }) => {
  await page.goto('/products/1');
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'Checkout' }).click();
  await page.getByLabel('Card number').fill('4242424242424242');
  await page.getByRole('button', { name: 'Pay' }).click();
  await expect(page.getByRole('heading', { name: 'Order confirmed' })).toBeVisible();
});
```

**Bad.**

```ts
test('page loads', async ({ page }) => { await page.goto('/'); await expect(page).toHaveTitle(/App/); }); // coverage theater
```

**Edge case.** Flaky e2e is a defect, not a cost of doing business: flaky tests are quarantined within one sprint with a tracked fix, never accumulated in a skip list.

### R-WEB-59 - Optimistic mutations have failure-path tests

**Severity:** MUST | **Enforces:** LAW-WEB-02, R-WEB-24

**Statement.** Every optimistic mutation has a test forcing the API failure that asserts cache rollback and user-visible error feedback, plus a success-path test asserting reconciliation.

**Rationale.** The rollback path only executes on failure, which manual testing almost never reaches; the rename-that-silently-reverts class of bug ships precisely because success paths are the only tested ones.

**Verification.** Test inventory: each `onMutate` in the codebase maps to a failing-API test; gate review samples one per release.

**Good.**

```tsx
it('rolls back the optimistic name and shows an error when the API fails', async () => {
  server.use(rest.patch('/api/items/1', () => HttpResponse.json(null, { status: 500 })));
  render(<RenameField item={item} />);
  await userEvent.type(screen.getByRole('textbox'), 'New name');
  await userEvent.keyboard('{Enter}');
  await screen.findByText('Rename failed');
  expect(screen.getByRole('textbox')).toHaveValue('Old name'); // cache rolled back
});
```

**Bad.**

```tsx
// optimistic path with no failure test: the rollback branch has 0% coverage and everyone assumes it works
```

**Edge case.** Mutations with server-computed responses (totals) additionally assert that the invalidation refetch produces the authoritative value, not the optimistic guess.

### R-WEB-60 - The no-JS floor and keyboard walks run before release

**Severity:** SHOULD | **Enforces:** LAW-WEB-06, LAW-WEB-09

**Statement.** Before each release, the pre-flight walk runs once: primary read path and primary form with JavaScript disabled, keyboard walk of the primary flow, and the fresh-browser deep-link test; results are recorded as gate evidence.

**Rationale.** These three walks are the executable form of three laws (06, 09, 07); they take fifteen minutes, and every class they catch is invisible to unit and integration suites.

**Verification.** Release checklist links the dated walk evidence; skipped walks require a release-blocker-level reason.

**Good.**

```md
Release 2024-11-08 evidence:
- no-JS walk: read path OK; search falls back to GET form; export dialog requires JS (documented).
- keyboard walk: checkout completable; focus returns to trigger after address modal.
- deep links: /orders?status=refunded&page=2 reproduces in fresh profile; /orders/42 404s correctly.
```

**Bad.**

```md
// release went out; the form turned out to be a div with onClick; nobody had walked the floor that cycle
```

**Edge case.** Hotfix releases may defer the walk by one cycle with an explicit note; two consecutive deferrals is a process failure, not a scheduling success.

## 10. Index by enforcement point

| Enforcement point | Rules | Tooling |
| --- | --- | --- |
| PR template / review | R-WEB-01, 03, 04, 07, 11, 20, 22, 24, 29, 32, 37, 40, 46, 49, 50 | Reviewer checklist |
| Lint / compiler | R-WEB-19, 27, 28, 30, 32, 43, 45 | ESLint custom rules, tsc |
| CI build gates | R-WEB-41, 42, 58 | Budgets, build analysis, e2e stage |
| Visual / cascade | R-WEB-08, 47, 48 | Stylelint, CLS lab check |
| Runtime profiling | R-WEB-46, 47 | React DevTools Profiler trace |
| Automated a11y | R-WEB-49, 50, 53 | axe-core in Playwright |
| Manual gate walks | R-WEB-51, 52, 54, 60 | Gate 7 and release checklist |
| Test suites | R-WEB-55, 56, 57, 59 | Testing Library rules, test inventory |
| Security review | R-WEB-31, 37, 40 | Action authz checklist, schema grep |
| Production controls | PR-031..PR-090 mapping in laws file section 19 | Monitoring and SLOs |

Rules cite laws; gates batch rules; workflows sequence gates. When two rules appear to conflict in a specific feature, resolve via the law file's conflicts section (17.x) and record the decision — the catalog does not carry feature-specific exceptions.

## 11. Severity calibration and waiver policy

### What each severity means operationally

| Severity | Merge behavior | Waiver authority | Typical population |
| --- | --- | --- | --- |
| MUST | Blocks merge until fixed | Gate owner, documented in PR | ~60% of catalog |
| MUST NOT | Blocks merge; pattern removed | Gate owner, documented in PR | ~15% of catalog |
| SHOULD | Mergeable with written justification in PR description | Any senior reviewer | ~25% of catalog |

### Waiver rules

1. A waiver is written, not verbal: the PR description names the rule, the reason, and the expiry (a milestone or date). Expired waivers convert back into findings automatically at the next gate run.
2. Waivers do not stack: if the same rule needs a third waiver in a quarter, the rule or the architecture is wrong — the discussion moves to the laws file's conflicts section instead.
3. Waivers never apply to R-WEB-40 (server re-verification) or R-WEB-31 (schema parsing). These two are the security floor; there is no context that makes client trust acceptable.

### Adding rules to the catalog

A rule earns a place when all five hold: it is checkable in a diff; it has a law behind it; it has a verification method that does not depend on one person's taste; the good/bad snippets are unambiguous; a project has actually violated it (the origin story goes in the rationale). Rules number continuously from R-WEB-60; groups stay in their existing ranges and new groups get new ranges, so the index stays stable.

## 12. Situational quick index

Use this section as the "I am about to..." lookup during review.

### I am about to...

**...fetch data in a component.** Read R-WEB-19 (data layer), R-WEB-20 (key contents), R-WEB-25 (four states). If the fetch depends on another query: R-WEB-26. If it is a mutation: R-WEB-22.

**...add a `useState` for something the API returned.** Stop: R-WEB-13. Server data belongs to the cache. If you need it for a local computation, derive at render time from the query result.

**...add `"use client"` to a page file.** Read R-WEB-07 first. Can the stateful part be a leaf? If the page is genuinely one widget, write the justification comment.

**...add a new prop with `is*` naming.** Check R-WEB-04. One axis, one union.

**...pass `onClick` to a div.** It is either a button (R-WEB-49) or a link (R-WEB-35's sibling rule: anchors carry `href`). Both are blocking findings.

**...store filters in component state.** R-WEB-16: they are URL state. R-WEB-17 decides replace versus push; R-WEB-15 keeps the draft local.

**...write `!` after an expression.** R-WEB-32: comment naming the invariant, or narrow properly. `noUncheckedIndexedAccess` will fight you — correctly.

**...reach for `any` to unblock.** R-WEB-28: `unknown` plus a parse at the edge. If the shape is genuinely unknown, that is the type's information, not noise.

**...optimistically update the cache.** R-WEB-24 in full: snapshot, rollback, reconcile. Then R-WEB-59: the failure-path test. Skipping either ships the silent-revert bug.

**...show a spinner while a mutation runs.** Check the action class first (laws file 17.2). Reversible: optimistic echo beats the spinner. Irreversible: staged progress, honest labels.

**...animate `left`/`width`/`height`.** R-WEB-47: transform and opacity; grid-rows for accordions; measured max-height only with a settle cleanup.

**...load an image without width/height.** R-WEB-48. Dimensions or a sized container; the CLS attribution will name your file otherwise.

**...remove the focus outline.** R-WEB-51: replacement focus style first; `:focus-visible` is the default choice.

**...ship a custom dropdown.** R-WEB-49 and the APG contract; the combobox example in the examples file is the reference implementation. Budget cannot cover it? Native select ships.

**...assert on component internals in a test.** R-WEB-55 and R-WEB-56: user-centric queries, observable outcomes. The test you are writing will break on the next refactor.

**...add a snapshot test.** R-WEB-57: integration over snapshots; snapshots for stable serialized surfaces only.

**...mark a flaky e2e as skip.** R-WEB-58: quarantine with a tracked fix within one sprint. A growing skip list is coverage theater.

**...ship a server action without checks.** R-WEB-40: authenticate, authorize, validate — in that order. This rule has no waivers.

**...add a third-party stylesheet override.** R-WEB-08: vendor layer below components; theme via variables. Do not out-specificity the vendor.

**...copy a domain type into a feature folder.** R-WEB-34: one definition site; import the original or derive with `z.infer`.

## 13. Phased adoption for legacy codebases

Greenfield projects adopt the catalog wholesale. Legacy projects adopt in phases, each phase gated by measurement, so the catalog becomes load-bearing instead of aspirational.

### Phase 1 (weeks 1-2): the two non-negotiables

Enable R-WEB-40 and R-WEB-31 as review findings (no lint yet — grep scripts are fine). These protect correctness and security independent of the codebase's age. Expect findings to be numerous; fix the server-facing ones first because their blast radius is largest.

Verification: every `actions.ts` and `route.ts` file audited; a tracking table maps each handler to its three checks.

### Phase 2 (weeks 3-6): compiler and lint floor

R-WEB-27, R-WEB-28, R-WEB-30, R-WEB-19 as lint errors with a suppression budget (R-WEB-27's edge case): total suppressions counted, trend reported per week, budget shrinking. New code is clean; old code carries its suppressions openly.

Verification: `tsc --noEmit` green in CI; ESLint report attached to PRs; suppression count declining.

### Phase 3 (weeks 7-10): data layer and state shape

R-WEB-13, R-WEB-20, R-WEB-22, R-WEB-25, R-WEB-29 as review findings with a migration cadence: each feature touching a file migrates its fetches and state shapes in the same PR (the "boy scout with a budget" rule — at most one migration pattern per PR, no drive-by rewrites).

Verification: query-key factory module exists; effect-fetch count trending to zero; state shapes audited per touched feature.

### Phase 4 (weeks 11-14): performance and a11y instrumentation

Budgets (R-WEB-41) set from *current* measurements plus 10%, not aspirational numbers; axe-core wired into e2e for changed pages; the CLS and INP lab checks added to gate 6; the keyboard walk script written for the primary flow.

Verification: CI budget check active with a baseline; first axe findings triaged; walk evidence recorded once.

### Phase 5 (ongoing): the walks and the catalog as living tooling

R-WEB-60's walks run per release. The situational index (section 12) is updated whenever a review discussion repeats a rule citation twice. Rules that no longer produce findings for two quarters are either fully absorbed (success — mark them "graduated" in the index) or misaimed (retire with a note).

## 14. Catalog maintenance

- **Ownership.** The catalog is owned by the same owners as the laws file; edits follow the same two-reviewer rule. Severity changes are breaking changes and are announced in the chapter meeting.
- **Cross-file joins.** The index (section 10) and the law mapping (laws file section 19) must be updated in the same PR that adds or changes a rule. Orphan rules (cited nowhere) are retired rather than left dangling.
- **Snippet policy.** Snippets are minimal and self-contained; they show the *difference* between good and bad, not the full production context. If a rule needs more than the snippet, the examples file (`examples/annotated-react-examples.md`) carries the long form and the rule links to it.
- **No duplication with siblings.** Where this file and the FAQ overlap in topic, the FAQ answers "how do I fix it now" and links here for the rule; this file never restates FAQ troubleshooting steps.
- **Drift check.** Quarterly: every rule's verification method is actually executable today (lint rule exists, gate item exists, CI stage exists). Verification methods that decayed are repaired or the rule is downgraded to SHOULD with a note.


## 15. Rule-to-example cross-reference

Rules give the check; the examples file gives the full reasoning with long-form BAD/GOOD code. Use this table when a diff needs more than a snippet in the review comment.

| Rule | Example topic | What the long form adds |
| --- | --- | --- |
| R-WEB-03, 04, 05 | Topic 1: component props API design | Full props API evolution, discriminated prop sets, when breadth is correct |
| R-WEB-29, 30 | Topic 2: useState vs useReducer for form state | Reducer state as union, transition table, why useState forks drift |
| R-WEB-45 | Topic 3: useEffect dependency correctness | Effect lifecycle diagram, race-guard patterns, measure-in-layout-effect |
| R-WEB-06, 12 | Topic 4: custom hook extraction | Extraction decision tree, hook naming contracts, test seam placement |
| R-WEB-14, 12 | Topic 5: Context splitting vs prop drilling | Render-cost math, split-by-frequency pattern, migration steps |
| R-WEB-20, 21, 22, 23 | Topic 6: TanStack Query keys and invalidation | Key factory walkthrough, invalidation map design, prefix semantics |
| R-WEB-24 | Topic 7: optimistic update with rollback | Complete mutation with snapshot, rollback, reconciliation, toast |
| R-WEB-25, 07 | Topic 8: error boundary placement | Boundary hierarchy, fallback design, reset-key semantics |
| R-WEB-49, 51 | Topic 9: accessible modal/dialog | Native dialog vs ARIA pattern, focus lifecycle, scroll locking |
| R-WEB-49, 54 | Topic 10: accessible combobox | Full APG contract implementation, keyboard map, announcement timing |
| R-WEB-07, 09 | Topic 11: Next.js server/client boundary decisions | Boundary decision tree, serialization rules, common leak patterns |
| R-WEB-25, 42 | Topic 12: Suspense streaming pattern | Boundary carving, loading design, hydration interaction |

When writing a review comment, cite the rule first ("R-WEB-24"), then link the example topic if the author needs the full pattern ("see examples topic 7").

## 16. Terminology used by the rules

Consistent terms keep review comments short. Definitions here match the laws file glossary (section 23); where both define a term, the laws file is canonical.

**Blocking finding.** A rule violation that must be resolved before merge; produced by MUST and MUST NOT rules or by SHOULD violations without written justification.

**Client boundary.** The `'use client'` file-level line in App Router; see R-WEB-07. Everything above it in the import graph stays server-rendered.

**Committed value.** The value the rest of the system sees (URL, store, cache) once a draft is accepted. R-WEB-15's draft/commit split rests on the distinction.

**Container component.** A component explicitly owning data access for its subtree; the sanctioned exception to R-WEB-06, marked by a doc comment.

**Draft.** The in-progress value inside an input, local to its component until committed.

**Exhaustiveness check.** The `never`-assigned default arm forcing all union cases to be handled; R-WEB-30.

**Four states.** Pending, error, empty, success — the designed rendering states of any async view; R-WEB-25.

**Gate.** A batched checklist in `checklists/web-gate-checklists.md` that groups rules by review moment (component, state/data, TypeScript, form, performance, a11y, testing, SEO, production).

**Invalidation map.** The documented mutation-to-key-family mapping that R-WEB-22 requires; lives next to the key factory.

**Key family.** A query-key prefix treated as one invalidation unit; defined by the key factory, R-WEB-21.

**Optimistic triad.** Snapshot, rollback, reconcile — the three parts R-WEB-24 requires; missing any one fails the rule.

**Placement derivation.** The reader/writer set plus the resulting home (lowest ancestor, URL, cache, store); R-WEB-11.

**Suppression budget.** The counted, declining list of allowed lint/type suppressions during phased adoption; R-WEB-27's migration mechanism.

**Vendor layer.** The cascade layer reserved for third-party styles so overrides never escalate specificity; R-WEB-08.

**Walk.** A manual, scripted verification pass: no-JS walk (LAW-WEB-06), keyboard walk (LAW-WEB-09), deep-link walk (LAW-WEB-07); R-WEB-60 collects them per release.

### Comment conventions for rules in code

When code needs to reference a rule (justifying a waiver, marking an exception), use this format so comments stay greppable:

```ts
// R-WEB-19 exception: one-shot telemetry ping, no state, no cache semantics.
// R-WEB-24 partial: fire-and-forget mutation, no optimistic state to roll back.
// R-WEB-32 invariant: params.id is validated by the matching route schema one line above.
```

The convention has three effects: review searches find every exception site (`rg "R-WEB-\d+ exception"`); quarterly audits measure exception counts per rule; and expired exceptions surface naturally when the surrounding code changes.

### Rule citations in PR descriptions

The PR template's "Rules touched" field lists rule ids the diff adds exceptions to or satisfies deliberately. Reviewers verify citations rather than re-deriving the catalog, which keeps review fast and makes the catalog the single vocabulary for frontend review across teams.

## 17. Worked review examples

Five condensed review conversations showing how rules are cited, negotiated, and recorded. Each example is the distilled form of a recurring real thread.

### 17.1 The optimistic cart badge

**Author:** "I added the item to the cart store so the header badge updates instantly."

**Reviewer:** "R-WEB-13 — that's server data (the cart) in a client store. The badge is a read of `['cart', userId]`; update the cache in the mutation's `onSuccess` with the server response and the badge updates instantly too. R-WEB-22 covers the write; R-WEB-24 if you want it optimistic before the response."

**Outcome:** mutation writes `setQueryData(cartKeys.detail(userId), serverCart)`; badge reads the query; the store field is deleted. The PR description records: "R-WEB-13/22 satisfied; no waiver needed — same instant feedback, one source of truth."

### 17.2 The page-level `"use client"`

**Author:** "Added `'use client'` to the settings page — it has a theme toggle."

**Reviewer:** "R-WEB-07: the toggle is a leaf. Page stays server; `ThemeToggle.tsx` gets the directive. Otherwise every settings section hydrates for a 2 KB widget."

**Author:** "The toggle and the delete-account section share the modal state, so I lifted it to the page."

**Reviewer:** "That's R-WEB-12 territory: if two leaves share one piece of state, the state goes to their lowest common ancestor — but a *client* ancestor wrapping only those two sections, not the page. `<SettingsInteractive>` shell with the directive, sections inside it, headings and static text stay server-side."

**Outcome:** one intermediate client shell, justified in the PR; hydration footprint measured before/after in the gate evidence.

### 17.3 The boolean soup reducer

**Author:** "New feature state: `{ isLoading, isSaving, isSaved, error?, data? }`."

**Reviewer:** "R-WEB-29 — four booleans compiling nine impossible states. Model the lifecycle as a union: `idle | loading | saving | saved | failed(error)`. R-WEB-30 then forces every consumer to handle `failed` explicitly, which is where the silent-blank bug comes from otherwise."

**Author:** "The union is more code."

**Reviewer:** "It's the same code, moved to the definition site. The consumers get *shorter* — no `if (isLoading && !error && data)` guards. See examples topic 2 for the reducer form; laws file 15.x for the mechanism."

**Outcome:** union adopted; the PR records the migration as Phase 3 adoption work (section 13).

### 17.4 The deep-link modal

**Author:** "The edit-address modal opens on row click; state is `useState` in the table."

**Reviewer:** "R-WEB-16: 'edit address for order 42' is a view other people need — support, handover, refresh. Put it in history: `/orders?edit=42` with a router-aware modal. R-WEB-17: `push` (a discrete action, back should close it)."

**Author:** "Won't back-closing feel weird?"

**Reviewer:** "It's the web's native 'close overlay' gesture — Esc and back both close, focus restores to the row (R-WEB-51). The laws file's 17.4 has the positions-not-pixels heuristic."

**Outcome:** modal is history-driven; deep-link walk evidence added to the release checklist.

### 17.5 The budget waiver that wasn't

**Author:** "The dashboard wants `@heavy/charts`. First-load goes +180 KB. Waiver?"

**Reviewer:** "R-WEB-41 waivers expire and this one is permanent by design — that's not a waiver, that's a budget change, and R-WEB-42 already gives us the right shape: the chart region loads on intent. The dashboard tab that *always* shows a chart can keep it, but then the budget line for `/dashboard` moves with justification in `budgets.json` — audience note included."

**Outcome:** charts behind dynamic import with reserved skeleton; `/dashboard` budget moved 150 → 165 KB with the justification; the waiver request closed as "resolved by R-WEB-42, no policy exception".

### 17.6 What these conversations share

1. The rule id is the *first* token in the finding — it makes the thread searchable and the outcome recordable.
2. The negotiation never argues taste; it cites the mechanism (law) or the enforcement point (gate, CI).
3. The PR description ends with the outcome: which rules are satisfied, which carry a documented waiver, and what evidence exists. That record is what the gate audits later.

## 18. Quick-reference card

All sixty rules in one table for printing or review-panel use. Severity letters: M = MUST, X = MUST NOT, S = SHOULD.

| ID | Sev | One-line statement |
| --- | --- | --- |
| R-WEB-01 | M | One component, one responsibility |
| R-WEB-02 | S | One primary export per component file |
| R-WEB-03 | M | Props carry the narrowest data needed |
| R-WEB-04 | M | Variants are unions, not boolean soup |
| R-WEB-05 | S | Composition via children over config props |
| R-WEB-06 | M | Presentational components do no data access |
| R-WEB-07 | M | Client boundary at the leaf |
| R-WEB-08 | M | Single-class styling, no descendant-chain overrides |
| R-WEB-09 | M | Deterministic render output |
| R-WEB-10 | M | List keys are stable identities |
| R-WEB-11 | M | State placement is derived, then justified |
| R-WEB-12 | M | Local before context before store |
| R-WEB-13 | M | No server data in client stores |
| R-WEB-14 | S | Contexts split by change frequency |
| R-WEB-15 | S | Draft and committed values are distinct |
| R-WEB-16 | M | View configuration lives in the URL |
| R-WEB-17 | S | Replace for continuous input, push for discrete |
| R-WEB-18 | M | Derived state is computed, never stored |
| R-WEB-19 | X | No useEffect fetching; data layer only |
| R-WEB-20 | M | Query keys include every dependency |
| R-WEB-21 | S | Key factories define all key shapes |
| R-WEB-22 | M | Mutations end in cache write or invalidation |
| R-WEB-23 | S | Stale time per key family by volatility |
| R-WEB-24 | M | Optimistic updates ship rollback and reconciliation |
| R-WEB-25 | M | Loading, error, empty, success all rendered |
| R-WEB-26 | S | Dependent queries gated by enabled |
| R-WEB-27 | M | Strict compiler flags on, suppressions budgeted |
| R-WEB-28 | M | Unknown at boundaries, never any |
| R-WEB-29 | M | Lifecycles are unions, not flag sets |
| R-WEB-30 | M | Exhaustiveness enforced with never |
| R-WEB-31 | M | External input schema-parsed at the edge |
| R-WEB-32 | X | No bare non-null assertions or blind casts |
| R-WEB-33 | S | Cross-domain ids are branded |
| R-WEB-34 | S | Domain types have one definition site |
| R-WEB-35 | M | Forms are forms |
| R-WEB-36 | S | Submit-first validation timing |
| R-WEB-37 | M | One schema, both sides |
| R-WEB-38 | M | Error messages specific, adjacent, announced |
| R-WEB-39 | M | Submit controls model all submit states |
| R-WEB-40 | M | Server handlers re-verify identity, permission, payload |
| R-WEB-41 | M | Bundle budgets are numbers in CI |
| R-WEB-42 | M | Heavy regions load on intent |
| R-WEB-43 | S | No barrels of everything |
| R-WEB-44 | S | Platform APIs before polyfill bundles |
| R-WEB-45 | M | Effects never fetch, never read layout in render |
| R-WEB-46 | S | Re-render fixes follow profiling |
| R-WEB-47 | M | Compositor-safe animation properties |
| R-WEB-48 | M | Async assets reserve space before loading |
| R-WEB-49 | M | Native elements before ARIA |
| R-WEB-50 | M | Every control has an accessible name |
| R-WEB-51 | M | Focus managed on route and overlay changes |
| R-WEB-52 | M | Async updates announced via live regions |
| R-WEB-53 | M | Contrast computed, not eyeballed |
| R-WEB-54 | M | Keyboard path complete for primary flows |
| R-WEB-55 | M | Tests assert behavior, not implementation |
| R-WEB-56 | M | Queries are user-centric |
| R-WEB-57 | S | Integration over snapshots |
| R-WEB-58 | M | Critical paths have CI e2e coverage |
| R-WEB-59 | M | Optimistic mutations have failure-path tests |
| R-WEB-60 | S | No-JS floor and keyboard walks run per release |

### Card usage notes

1. Print this card for gate reviews; the full rule text (with rationale, verification, and snippets) remains the source of truth during discussion.
2. The severity letters summarize merge behavior (section 11); never re-litigate a severity in the room — change it through catalog maintenance (section 14) with its two-reviewer rule.
3. When a review needs the "why", cite the law via the rule's **Enforces** field rather than re-arguing from scratch; the mapping tables in the laws file (section 19) complete the chain from rule to gate to control.


## 19. Rule proposal and amendment template

Proposals and amendments to this catalog use the template below, in a PR that
touches only this file plus the join points its checklist names. The template
is deliberately heavier than the diff: a rule that cannot survive the template
cannot survive three years of reviews.

```text
Rule proposal - R-WEB-<next number> (or amendment to R-WEB-xx)

Statement (one checkable sentence):
<the sentence a reviewer can evaluate true/false on a diff>

Proposed severity: MUST | SHOULD | MUST NOT
Severity reasoning: <one line; calibration is section 11's, not the author's>

Law behind it: LAW-WEB-xx — <one line on the mechanism>
(If no law fits, this is a style preference, not a rule; stop here.)

Verification: <lint rule | CI stage | named gate item | "human-only: <how>">
Executable today? <yes, artifact name | no, this blocks the proposal>

Good/Bad snippets: <attached; minimal, self-contained, per section 14 policy>
Edge case: <the corner where the rule bends and what applies there>

Join points updated in this PR:
- [ ] Index (section 10) row added/changed
- [ ] Laws file section 19 mapping touched (or confirmed intact)
- [ ] Situational quick index (section 12), if the rule is situational
- [ ] Workflows citing it, if any exist
- [ ] Rule-to-example cross-reference (section 15), if an example exists
```

Process notes:

1. **Two reviewers, one outside the authoring team** — same rule as the laws
   file. Severity changes additionally announce in the chapter meeting.
2. **A rule without executable verification is not merged**; it is parked in
   section 20's backlog with the missing artifact named. "A reviewer will
   notice" is not a verification method, it is a hope.
3. **Amendments carry the same template** with the change log line filled;
   the amendment record lives in section 20's metrics history, not in a
   separate file.

## 20. Catalog health metrics

Quarterly, the maintenance walk (section 14) computes these numbers and
records them here. Metrics exist to make decay visible before it becomes
argument.

| Metric | Healthy level | How the walk computes it |
| --- | --- | --- | --- |
| Rules with executable verification | 100% | Flag every rule whose Verification field says human-only |
| Orphan rules (cited nowhere) | 0 | Grep the knowledge base for each rule ID; zero hits means orphan |
| SHOULD rules with recorded waivers | trend down | Count waiver notes in merged PRs per rule; a recurring waiver is a rule to re-draft |
| Snippets that still compile against current deps | 100% | Run the snippet-freshness script in the repo tools |
| Rules exercised by at least one workflow run | over 90% | Cross-check rule IDs against the workflows file matrix (section 14 there) |
| Confirmed false positives in review | trend down | Collect review threads marked false-positive per rule; a repeat points at the edge case |

Reading the metrics:

1. **Executable-verification ratio is the load-bearing one.** When it drops,
   the drift check (section 14) is behind; the fix is mechanical — repair the
   artifacts or downgrade honestly with a note.
2. **Waiver trends predict rule quality.** Three teams waiving the same
   SHOULD rule in the same situation is not indiscipline; it is the edge
   case growing. Amend the rule instead of re-litigating the waiver.
3. **The table is appended, not edited** — each quarterly walk appends a dated
   block under this section recording the six numbers; the history is the
   catalog's health record, so prior quarters stay untouched.

## 21. Workflow pointers

Which rule groups the workflows exercise most. The full matrix, with
per-workflow citations, is the workflows file's section 14; this table is the
catalog-side pointer for someone holding a rule and asking "where do I see
this in motion?"

| Rule group | Primary workflow | The run that shows the group working |
| --- | --- | --- |
| Components (01-10) | WF-WEB-01, WF-WEB-02 | Region inventory and the widget boundary |
| State (11-18) | WF-WEB-02, WF-WEB-04 | Machine design and the URL contract |
| Data fetching (19-26) | WF-WEB-04, WF-WEB-09 | Key factories and the mutation-to-invalidation loop |
| TypeScript (27-34) | WF-WEB-09, WF-WEB-03 | Contract unions and the exhaustive client switch |
| Forms (35-40) | WF-WEB-03 | The invite form's schema-through-feedback path |
| Performance (41-48) | WF-WEB-07, WF-WEB-02 | Budget wiring and the ceiling check |
| Accessibility (49-54) | WF-WEB-02, WF-WEB-03 | Keyboard walks and the announcement timing |
| Testing (55-60) | WF-WEB-01, WF-WEB-08 | Four-state tests and the migration's parity net |

A rule group with no workflow pointer is either cross-cutting (TypeScript's
discipline shows up everywhere) or unpracticed; the quarterly walk
distinguishes the two by checking whether recent PRs cite the group's rules
in review comments.

*End of web-rule-catalog.md.*
