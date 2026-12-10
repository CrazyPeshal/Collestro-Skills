# State and Data Patterns — Depth Reference

This file is the depth layer for state and data in `collestro-web`. The other layers stay deliberately short: rules state what a reviewer checks in a diff (`../rules/web-rule-catalog.md`), laws explain why the check exists (`../laws/web-architecture-laws.md`), workflows sequence the checks into feature recipes (`../workflows/web-feature-workflows.md`), examples show BAD/GOOD pairs (`../examples/annotated-react-examples.md`), and gates batch the checks (`../checklists/web-gate-checklists.md`). This reference shows whole patterns: how query key factories are structured, when a global store is justified, how URL state is encoded, how optimistic updates roll back, how offline queues flush — with complete annotated snippets and the judgment calls around them.

Division of labor, so nothing is duplicated: a rule names the check, a law names the mechanism, a workflow names the order, this file names the full pattern. When this file and a rule disagree, the rule wins and the discrepancy is a bug in this file. Cross-references cite rule and law ids (R-WEB-xx, LAW-WEB-xx) so every layer stays greppable; ids resolve into the rule catalog and laws file by relative path.

Conventions:

- Snippets are TypeScript + React unless noted. Imports are omitted for space; the logic is complete.
- "Query" means TanStack Query v5, "store" means Zustand v5, "router" means the Next.js App Router or React Router v6/v7. The patterns transfer to SWR, RTK Query, and Redux Toolkit with renames.
- Every annotated snippet carries a **Why** block naming the law or rule it implements.
- Decision trees use only `| + - > v` characters; nothing else in this file depends on terminal font.
- Durations are millisecond literals with separators (`30_000`); bundle sizes are approximate gzip.

## Table of contents

- [1. State taxonomy and placement](#1-state-taxonomy-and-placement)
  - [1.1 Taxonomy before tooling](#11-taxonomy-before-tooling)
  - [1.2 The four homes](#12-the-four-homes)
  - [1.3 The placement decision tree](#13-the-placement-decision-tree)
  - [1.4 Server state: the default home for API data](#14-server-state-the-default-home-for-api-data)
  - [1.5 Component state: the default for everything else](#15-component-state-the-default-for-everything-else)
  - [1.6 URL state: anything a link must reproduce](#16-url-state-anything-a-link-must-reproduce)
  - [1.7 Global client store: the last resort that is sometimes right](#17-global-client-store-the-last-resort-that-is-sometimes-right)
  - [1.8 Worked example: an orders page, every piece placed](#18-worked-example-an-orders-page-every-piece-placed)
  - [1.9 Naming state pieces](#19-naming-state-pieces)
  - [1.10 Smells that reveal misplacement](#110-smells-that-reveal-misplacement)
- [2. TanStack Query patterns](#2-tanstack-query-patterns)
  - [2.1 Query key factories](#21-query-key-factories)
  - [2.2 Stable keys for object filters](#22-stable-keys-for-object-filters)
  - [2.3 Dependent queries](#23-dependent-queries)
  - [2.4 Infinite queries](#24-infinite-queries)
  - [2.5 Mutation orchestration](#25-mutation-orchestration)
  - [2.6 Cache updates vs invalidation](#26-cache-updates-vs-invalidation)
  - [2.7 Write-through with setQueryData](#27-write-through-with-setquerydata)
  - [2.8 Invalidation granularity](#28-invalidation-granularity)
  - [2.9 Cache pruning and gcTime](#29-cache-pruning-and-gctime)
  - [2.10 Transforming data with select](#210-transforming-data-with-select)
  - [2.11 Query function hygiene](#211-query-function-hygiene)
- [3. Zustand store design](#3-zustand-store-design)
  - [3.1 When a store is justified](#31-when-a-store-is-justified)
  - [3.2 Store shape: slices and colocated actions](#32-store-shape-slices-and-colocated-actions)
  - [3.3 Selectors: subscribe to fields, not stores](#33-selectors-subscribe-to-fields-not-stores)
  - [3.4 Transient updates outside the render loop](#34-transient-updates-outside-the-render-loop)
  - [3.5 Persistence caveats](#35-persistence-caveats)
  - [3.6 Client-authored drafts derived from server data](#36-client-authored-drafts-derived-from-server-data)
- [4. URL as state](#4-url-as-state)
  - [4.1 What belongs in the URL](#41-what-belongs-in-the-url)
  - [4.2 A grammar module: parse and serialize](#42-a-grammar-module-parse-and-serialize)
  - [4.3 Pagination, filters, sorting: the canonical param set](#43-pagination-filters-sorting-the-canonical-param-set)
  - [4.4 App Router integration](#44-app-router-integration)
  - [4.5 React Router integration](#45-react-router-integration)
  - [4.6 Shareable state beyond filters: tabs, dialogs, wizards](#46-shareable-state-beyond-filters-tabs-dialogs-wizards)
  - [4.7 Push, replace, and history hygiene](#47-push-replace-and-history-hygiene)
- [5. Server-state alternatives: RSC, Server Actions, SWR](#5-server-state-alternatives-rsc-server-actions-swr)
  - [5.1 React Server Components](#51-react-server-components)
  - [5.2 Server Actions](#52-server-actions)
  - [5.3 SWR](#53-swr)
  - [5.4 Trade-off table: SWR vs TanStack Query vs RSC](#54-trade-off-table-swr-vs-tanstack-query-vs-rsc)
  - [5.5 Choosing by rendering model](#55-choosing-by-rendering-model)
- [6. Form state](#6-form-state)
  - [6.1 Controlled vs uncontrolled](#61-controlled-vs-uncontrolled)
  - [6.2 Validation timing and controlled fields](#62-validation-timing-and-controlled-fields)
  - [6.3 Field arrays](#63-field-arrays)
  - [6.4 Async validation with race protection](#64-async-validation-with-race-protection)
  - [6.5 Dirty tracking and submit states](#65-dirty-tracking-and-submit-states)
- [7. Error, retry, and backoff patterns for client data](#7-error-retry-and-backoff-patterns-for-client-data)
  - [7.1 Classify before retrying](#71-classify-before-retrying)
  - [7.2 Backoff with jitter and Retry-After](#72-backoff-with-jitter-and-retry-after)
  - [7.3 Retry policy by error class](#73-retry-policy-by-error-class)
  - [7.4 Surfacing errors](#74-surfacing-errors)
- [8. Sync patterns: optimistic updates, offline queues, conflicts](#8-sync-patterns-optimistic-updates-offline-queues-conflicts)
  - [8.1 Optimistic updates with rollback and reconciliation](#81-optimistic-updates-with-rollback-and-reconciliation)
  - [8.2 Queue-when-offline: the outbox pattern](#82-queue-when-offline-the-outbox-pattern)
  - [8.3 Conflict resolution basics](#83-conflict-resolution-basics)
  - [8.4 What a full sync engine adds](#84-what-a-full-sync-engine-adds)
- [9. Decision tables](#9-decision-tables)
- [10. Anti-pattern gallery](#10-anti-pattern-gallery)
- [11. Cross-references, reading paths, snippet index](#11-cross-references-reading-paths-snippet-index)
- [12. Worked trace: a data table feature, end to end](#12-worked-trace-a-data-table-feature-end-to-end)
  - [12.1 The feature contract](#121-the-feature-contract)
  - [12.2 The state map, decided before any component](#122-the-state-map-decided-before-any-component)
  - [12.3 Build order](#123-build-order)
  - [12.4 Verification, mapped to patterns](#124-verification-mapped-to-patterns)
- [13. Testing state and data patterns](#13-testing-state-and-data-patterns)
  - [13.1 What to test and what to leave alone](#131-what-to-test-and-what-to-leave-alone)
  - [13.2 The four-state contract](#132-the-four-state-contract)
  - [13.3 The cache contract for mutations](#133-the-cache-contract-for-mutations)
  - [13.4 The optimism contract](#134-the-optimism-contract)
  - [13.5 The grammar contract](#135-the-grammar-contract)
- [14. Adopting these patterns in an existing codebase](#14-adopting-these-patterns-in-an-existing-codebase)

---

## 1. State taxonomy and placement

### 1.1 Taxonomy before tooling

Every state bug this knowledge base has seen reduces to a placement bug: a value lived in a home that does not match who reads it, who writes it, and how long it must live. Placement by habit produces the god store, orphan booleans, and the stale-filter bug; placement by derivation costs one sentence per piece of state. LAW-WEB-12 states the law, R-WEB-11 and R-WEB-12 make it reviewable, and WF-WEB-04 runs it end to end for tables. This section gives the taxonomy, the decision tree, and worked examples; the PR description itself carries the derivation ("State placement" field of the template).

Ask four questions of every new piece of state, in order:

1. Does the server own the truth? (It is read over the network and mutated through the API.)
2. Must the value survive navigation, or be shared by link?
3. Who reads it and who writes it, and do they live in one subtree?
4. How long must it live — this render, this page, this session, or this year?

The answers select one of four homes. The tree in 1.3 is the same four questions as branches, ordered by the cost of getting each wrong.

### 1.2 The four homes

| Home | Holds | Read by | Written by | Lifetime | Canonical tool |
| --- | --- | --- | --- | --- | --- |
| Server cache | Data owned by an API | Any component that needs it | Mutations, then invalidation or write-through | Survives navigation | TanStack Query, SWR, RSC |
| Component state | One subtree's interaction state | The subtree | The subtree | Mount to unmount | `useState`, `useReducer` |
| URL state | View configuration a link must reproduce | Route, deep links, analytics | User intent: filters, tabs, steps | Survives reload and sharing | Search params via helpers |
| Global client store | Cross-cutting client-authored state | Three or more scattered consumers | Actions anywhere | Page lifetime; persisted prefs: years | Zustand slice |

A fifth home exists only as a documented exception: the synced local replica (offline-first copies of server data, section 8). It requires a doc comment declaring the sync policy and the source-of-truth key, and is prohibited without one (R-WEB-13 edge case).

Two homes are frequently confused and worth separating in your head before writing code. The server cache holds *someone else's* truth, decays the moment it arrives, and must revalidate; the store holds *your* truth, is current by definition, and must not be copied from the network. Every cross-contamination anti-pattern in section 10 traces to blurring that line.

### 1.3 The placement decision tree

```text
START with ONE piece of state. Ask in order; stop at the first YES.
|
|  Q1. Is the truth owned by the server? (mutated through the API, read over the network)
|   |
|   +-- YES --> SERVER CACHE
|   |            query hook whose key contains EVERY input (R-WEB-20)
|   |            never copy the body into a store or component state (R-WEB-13)
|   |            local views of it (sort, filter, group) computed at render (R-WEB-18)
|   |
|   +-- NO
|        |
|        v
|  Q2. Must it survive navigation, or be shared by link? ("would a teammate paste
|       this URL to reproduce exactly what I see?")
|   |
|   +-- YES --> URL
|   |            search params (path segments for identity) via parse/serialize helpers
|   |            replace while typing, push on discrete commits (R-WEB-17)
|   |
|   +-- NO
|        |
|        v
|  Q3. Who reads and who writes it? (R-WEB-11)
|   |
|   +-- One component subtree
|   |        --> COMPONENT STATE (`useState` / `useReducer`)
|   |            placed at the LOWEST COMMON ANCESTOR of the reader/writer set
|   |            derived values computed at render, never stored (R-WEB-18)
|   |
|   +-- 3+ scattered consumers across routes, or writers outside React
|            --> GLOBAL CLIENT STORE (Zustand slice; section 3)
|                one slice per concern; persist only durable preferences (3.5)
|
| Tie-breaks:
| T1. State spans pages (multi-step flows): URL step param, or a keyed draft store (3.6).
| T2. Set deep in one tree, read in a sibling subtree: context or a store despite
|     few consumers -- component state cannot jump trees (R-WEB-12 edge case).
| T3. Still ambiguous: pick the home with the smaller re-render scope (LAW-WEB-13)
|     and write the derivation into the PR description (R-WEB-11).
```

The tree is ordered by the cost of getting it wrong: a server-state value parked in a component leaks duplicated requests; a component value parked in the store leaks re-renders; a view config parked in component state leaks shareability. When the tree sends a value to a different home than instinct, the tree wins unless the PR argues otherwise — and the argument is written down, not absorbed silently.

Two worked walks. "The sort column of the orders table": Q1 no (client-authored), Q2 yes (a sorted view is exactly what a teammate pastes), so URL. "The hover highlight of a row": Q1 no, Q2 no (nobody links to a hover), Q3 one row and maybe a tooltip inside it, so component state at the row — never a store, never context.

### 1.4 Server state: the default home for API data

Server state is any value whose source of truth is outside the browser. It is a cache entry, not application state (LAW-WEB-01): reads go through a cache-aware client, keys contain every input (R-WEB-20), freshness windows follow the data's volatility (R-WEB-23), and every consumer renders the four states (R-WEB-25).

**Annotated snippet 1 - the server-state read.**

```tsx
// orders-table.tsx -- reads through the cache; renders all four states (R-WEB-25).
function OrdersTable({ tenantId }: { tenantId: string }) {
  const filters = useOrderFilters(); // URL-backed; see section 4
  const { data, isPending, error, refetch } = useQuery({
    queryKey: orderKeys.list(tenantId, filters),       // every input is in the key
    queryFn: ({ signal }) => api.orders.list(tenantId, filters, { signal }),
    staleTime: STALE_TIME.orderList,                   // per-family volatility (R-WEB-23)
  });

  if (isPending) return <TableSkeleton rows={10} />;
  if (error) return <ErrorState error={error} onRetry={() => refetch()} />;
  if (data.items.length === 0) {
    return <EmptyState title="No orders yet" action={<NewOrderButton />} />;
  }
  return <OrdersTableBody items={data.items} />;
}
```

Why: the cache deduplicates concurrent reads of the same key, refetches on focus per staleness, and provides one invalidation point after mutations (section 2). Ten components reading `orderKeys.list(...)` produce one network request. The component owns nothing but rendering — no loading boolean, no error channel, no abort logic.

### 1.5 Component state: the default for everything else

Client-authored state that one subtree reads and writes stays in the subtree, at the lowest common ancestor of its readers and writers (R-WEB-11). Lift no higher than that ancestor: every level up widens the re-render blast radius (LAW-WEB-13). Values computed from other state are computed at render, not mirrored into more state (R-WEB-18).

**Annotated snippet 2 - lifted selection with a derived value.**

```tsx
// OrderExplorer owns selection for the subtree: the list and the preview pane.
function OrderExplorer({ orders }: { orders: Order[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // `selected` is derived at render; storing it would create a second truth (R-WEB-18).
  const selected = useMemo(
    () => orders.find((o) => o.id === selectedId) ?? null,
    [orders, selectedId],
  );

  return (
    <>
      <OrderList orders={orders} selectedId={selectedId} onSelect={setSelectedId} />
      <OrderPreview order={selected} />
    </>
  );
}
```

Why: `selectedId` has two readers and one writer, all inside `OrderExplorer`, so the lowest common ancestor is `OrderExplorer` itself and `useState` beats context and any store (R-WEB-12). The preview receives exactly the prop it reads (R-WEB-03). If a third pane in a different route ever needs the selection, the tree moves it to URL or a store — with the derivation sentence rewritten in the PR.

### 1.6 URL state: anything a link must reproduce

If a teammate pasting the URL should see what you see, the value belongs in the URL (LAW-WEB-07, R-WEB-16). The URL is the only home that survives refresh, back/forward, and sharing, and the only one the server can read on a cold request. Continuous input (typing) commits with `replace`; discrete navigation (tab switch, filter click, page change) commits with `push` (R-WEB-17). Section 4 owns the full encoding patterns; the orientation snippet:

**Annotated snippet 3 - URL-backed tab.**

```tsx
function StatusTabs() {
  const params = useSearchParams();                  // Next.js App Router client island
  const router = useRouter();
  const pathname = usePathname();
  const status = parseStatus(params.get('status'));  // 'all' | 'open' | 'shipped' | 'void'

  const pick = (next: StatusFilter) => {
    const p = new URLSearchParams(params);
    if (next === 'all') p.delete('status'); else p.set('status', next); // default omitted
    router.push(`${pathname}?${p}`);                 // discrete commit -> push (R-WEB-17)
  };

  return <TabBar value={status} onChange={pick} />;
}
```

Why: a fresh browser on the pasted URL renders the same tab, the server route reads the same param, and browser back works because every discrete commit is a history entry. Note what is absent: no `useState` mirror of the param. The URL is the state; the component parses it on every render, so there is nothing to drift.

### 1.7 Global client store: the last resort that is sometimes right

A store (Zustand slice, Redux Toolkit, Jotai atoms) is justified when readers are scattered across routes or live outside React (R-WEB-12): theme, a command palette opened from five routes and driven by a hotkey daemon, a session-expiry flag. Fewer than three scattered consumers means the state moves down, not up. Stores never hold API response bodies (R-WEB-13); section 3 covers store design in depth.

**Annotated snippet 4 - a justified store.**

```ts
// command-palette-store.ts -- one concern, no server data, actions colocated.
type PaletteState = {
  isOpen: boolean;
  recent: string[];
  open: () => void;
  close: () => void;
  pushRecent: (cmd: string) => void;
};

export const usePaletteStore = create<PaletteState>()((set) => ({
  isOpen: false,
  recent: [],
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  pushRecent: (cmd) =>
    set((s) => ({ recent: [cmd, ...s.recent.filter((c) => c !== cmd)].slice(0, 5) })),
}));
```

Why: the trigger lives on five routes, the hotkey daemon is not a component, and the palette itself renders in a portal — three scattered consumers, the R-WEB-12 threshold. `recent` is client-authored history, not a server response. One dialog's open flag, by contrast, fails the same rule and stays in `useState`.

### 1.8 Worked example: an orders page, every piece placed

The page: a filterable, sortable, paginated orders table with a preview pane, an editing drawer, and a toast area. Each piece of state, placed by derivation:

| Piece of state | Home | Derivation (the one sentence R-WEB-11 asks for) |
| --- | --- | --- |
| Orders page data | Server cache | owned by the API; keyed by tenant + filters; read by table and export bar |
| Current user and permissions | Server cache | `meKeys` family; identity outlives the route |
| Page, pageSize, sort, status, query | URL | a teammate must paste a filtered view (LAW-WEB-07) |
| Row selection | Component (`OrderExplorer`) | readers are the table and the preview pane under one layout |
| Filter drawer open/closed | Component | transient UI; nothing deep-links to an open drawer |
| Unsaved row edit draft | Component (form state) | dies with the drawer; persisted drafts would be section 8 |
| Theme density | Global store + persist | read by every route; a durable client preference |
| Toast queue | Global store | written from anywhere, read by one portal |

Two pieces deserve their reasoning shown. The filter drawer is component state even though it "feels important": its only reader is the table header it opens from, and no feature shares an open drawer. The draft is component state even though it is data-shaped: it is client-authored, dies with the drawer, and promoting it to the store would make every route carry editing state nobody there reads. The export bar reads orders through the same `orderKeys.list(...)` key, so table and export share one cache entry and one invalidation.

### 1.9 Naming state pieces

Names are part of placement: a name that lies about the home costs every future reader a debug session.

- Value nouns for values: `selectedId`, `draft`, `pageSize`. Never `data2`, never `temp`.
- Booleans read as predicates: `isOpen`, `hasNextPage`, `canSubmit`. Never `flag`.
- Draft and committed values are distinct states (R-WEB-15): `draftName` vs the committed `name`, or the form library owns drafts and the model keeps only committed values. One component may hold both; nothing may blend them.
- Collections are plural (`items`); maps by id are `itemsById`; a single selected item is singular.
- URL params are lowercase, short, and stable (`status`, `sort`, `dir`, `page`, `q`): renaming a param is an API break for every saved link, so params change only with a redirect.
- Store slices are named by concern (`cart`, `display`, `uploads`), never by framework (`data`, `state`).

### 1.10 Smells that reveal misplacement

- A store field shaped like an API response (`users: User[]`) — server state leaked into a client store (R-WEB-13).
- A `useState` initialized from props or query data and never re-synced — a stale copy that diverges on the first refetch (R-WEB-18).
- Hand-rolled `isLoading` plus `hasError` booleans beside raw data — the data layer is missing (R-WEB-19).
- State passed through four prop hops to reach a sibling subtree — lift, context, URL, or store, in that order.
- The same filter value stored in the URL and in a component — one copy will drift; keep the URL copy only.
- A `useEffect` that copies query data into component state "to mutate it locally" — derive at render, or edit through a draft keyed to the entity (3.6).

## 2. TanStack Query patterns

Query's mental model is an address space: every entry is named by a key, and entries move through states — fetching, fresh, stale, inactive — until garbage collection removes them. You control six things: the **key** (the address), the **queryFn** (the loader), **staleTime** (how long the address serves without refetch), **gcTime** (how long an inactive entry survives in memory), **invalidation** (eviction on change), and **setQueryData** (direct write). The rules R-WEB-19..R-WEB-26 state the checks; this section is the pattern catalogue behind them, with the ten snippets the data layer asks for most.

### 2.1 Query key factories

Keys are the cache's contract. One missed input is the stale-filter bug or the cross-tenant leak (R-WEB-20); one scattered literal is an un-greppable invalidation (R-WEB-21). Factories centralize both: the key shapes and the invalidation map live in one module per domain entity, next to the stale times that describe the family's volatility (R-WEB-23).

**Annotated snippet 5 - the key factory module.**

```ts
// query-keys.ts -- the single module that defines the order domain's cache address space.
import type { OrderFilters } from './types';

export const orderKeys = {
  all: ['orders'] as const,                         // prefix for every order-related entry
  lists: () => [...orderKeys.all, 'list'] as const, // prefix for every list entry
  list: (tenantId: string, f: OrderFilters) =>
    [...orderKeys.lists(), tenantId, f] as const,   // EVERY input is inside the key (R-WEB-20)
  details: () => [...orderKeys.all, 'detail'] as const,
  detail: (id: string) => [...orderKeys.details(), id] as const,
  timeline: (id: string) => [...orderKeys.detail(id), 'timeline'] as const,
};

export const meKeys = {
  all: ['me'] as const,
  profile: () => [...meKeys.all, 'profile'] as const,
  permissions: () => [...meKeys.all, 'permissions'] as const,
};

// Volatility lives beside the family it describes (R-WEB-23):
export const STALE_TIME = {
  orderList: 15_000,    // churns when users act on orders
  orderDetail: 30_000,  // churns less; one explicit action per change
  me: 300_000,          // identity changes rarely; focus refetch is the safety net
} as const;
```

Why: `invalidateQueries` works by prefix matching, so `orderKeys.lists()` evicts every list at once and `orderKeys.all` evicts the domain. The hierarchy is the invalidation map; a rename of the list shape changes exactly one line. Components never write literal arrays for shared resources — they call the factory, and review greps for inline `queryKey: ['` instead of reasoning about drift.

### 2.2 Stable keys for object filters

Objects in keys must be canonicalized, or `{ page: 1, size: 10 }` and `{ size: 10, page: 1 }` become two cache entries holding the same data — doubled requests, doubled memory, split invalidations. Either keep filters as flat primitives in the factory signature, or serialize with a stable stringify.

**Annotated snippet 6 - stable serialization for object keys.**

```ts
// stable-stringify.ts -- key-order-independent JSON for cache keys.
export function stringifyStable(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(stringifyStable).join(',')}]`;
  if (v && typeof v === 'object') {
    const entries = Object.entries(v)
      .filter(([, x]) => x !== undefined)                 // undefined fields are noise
      .sort(([a], [b]) => (a < b ? -1 : 1));              // key order normalized
    return `{${entries.map(([k, x]) => `${JSON.stringify(k)}:${stringifyStable(x)}`).join(',')}}`;
  }
  return JSON.stringify(v) ?? 'null';
}

// In the factory: objects become canonical strings, so structurally equal
// filters always hit the same entry.
export function orderListKey(tenantId: string, f: OrderFilters) {
  return ['orders', 'list', tenantId, stringifyStable(f)] as const;
}
```

Why: the cache compares keys structurally for primitives but object identity inside the array still ends up serialized; making the serialization explicit removes the whole class of "same filters, different entry" bugs, including the silent one where a component rebuilds the filter object each render.

### 2.3 Dependent queries

A query that needs another query's output is gated by `enabled`, with the dependency inside the key (R-WEB-26). Chaining fetches in `useEffect` after a query resolves rebuilds the hand-rolled data layer — no dedup, no races, no cache visibility.

**Annotated snippet 7 - two-step resolve, gated and narrowed.**

```tsx
function CustomerOrders({ email }: { email: string }) {
  // Step 1 -- resolve the customer. Gated on input validity, not just truthiness.
  const customer = useQuery({
    queryKey: ['customer', 'by-email', email],
    queryFn: ({ signal }) => api.customers.getByEmail(email, { signal }),
    enabled: isEmail(email),
  });

  const customerId = customer.data?.id;

  // Step 2 -- gated by `enabled`; the key contains the dependency (R-WEB-26).
  const orders = useQuery({
    queryKey: ['orders', 'by-customer', customerId],
    queryFn: ({ signal }) => {
      if (!customerId) throw new Error('unreachable: enabled guarantees customerId');
      return api.orders.listByCustomer(customerId, { signal });
    },
    enabled: customerId != null,
  });

  if (customer.isPending || orders.isPending) return <CustomerSkeleton />;
  if (orders.error) return <ErrorState error={orders.error} onRetry={() => orders.refetch()} />;
  return <OrdersMiniList orders={orders.data} />;
}
```

Why: `enabled` keeps the dependency declarative — the profiler sees it, the cache sees it, and refetch of step 1 automatically re-evaluates step 2. The guard-throw inside `queryFn` narrows the type without the `!` assertion lie; if the invariant ever breaks, it fails loudly instead of silently sending `undefined` to the API.

### 2.4 Infinite queries

Infinite queries cache one entry per page parameter under a single key. The hook owns the cursor protocol; the view owns flattening and the end-of-list trigger. Two costs to manage: pages are heavy (shorten `gcTime`), and invalidating the key refetches every loaded page.

**Annotated snippet 8 - cursor-paginated feed.**

```tsx
type FeedPage = { items: FeedItem[]; nextCursor: string | null };

function ActivityFeed() {
  const feed = useInfiniteQuery({
    queryKey: ['feed', 'activity'],
    queryFn: ({ pageParam, signal }) => api.feed.page(pageParam, { signal }),
    initialPageParam: null as string | null,        // null = first page
    getNextPageParam: (last) => last.nextCursor,    // null ends the list
    staleTime: 60_000,
    gcTime: 5 * 60_000,                             // pages are heavy; drop them sooner
    select: (d) => ({
      items: d.pages.flatMap((p) => p.items),       // one flat list for the view
      hasMore: Boolean(d.pages.at(-1)?.nextCursor),
    }),
  });

  const { data, isPending, error, fetchNextPage, hasNextPage, isFetchingNextPage } = feed;

  if (isPending) return <FeedSkeleton rows={8} />;
  if (error) return <ErrorState error={error} onRetry={() => feed.refetch()} />;
  if (data.items.length === 0) return <EmptyState title="No activity yet" />;

  return (
    <>
      <VirtualList
        items={data.items}
        onEndReached={() => {
          if (hasNextPage && !isFetchingNextPage) fetchNextPage();
        }}
      />
      {isFetchingNextPage && <InlineSpinner label="Loading more" />}
    </>
  );
}
```

Why: `getNextPageParam` is the whole cursor protocol — return `undefined` or `null` and the list ends. `select` flattens per render, keeping the cache in server-shaped pages (mutation cache writes stay page-shaped too). Three cautions: dedupe by id if the feed shifts between page fetches; cap loaded pages for long sessions (reset or trim via `setQueryData`); and prefer keyset cursors over offsets, because offset pages duplicate rows when items insert above the fold.

### 2.5 Mutation orchestration

Orchestration lives inside one `mutationFn`: sequential steps `await` each other, independent steps run under `Promise.allSettled`, and the hook exposes one `isPending`, one `onError`, one invalidation point. Chaining separate `useMutation` hooks through `onSuccess` callbacks is the anti-pattern — it hides sequencing, splits failure handling, and makes the testing gate a nightmare. Two rules of thumb on the API surface: `mutate` never throws (errors go to `onError`), `mutateAsync` throws (wrap in try/catch); and if the server offers one bulk endpoint, prefer it over N parallel calls.

**Annotated snippet 9 - sequential orchestration (ordered dependencies).**

```ts
function useProvisionWorkspace() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: ProvisionInput) => {
      const ws = await api.workspaces.create(input);                 // 1
      const seed = await api.workspaces.seed(ws.id, input.template); // 2 -- needs ws.id
      await api.workspaces.invite(ws.id, input.ownerEmail);          // 3
      return { workspace: ws, seed };
    },
    onSuccess: ({ workspace }) => {
      qc.setQueryData(workspaceKeys.detail(workspace.id), workspace);
      qc.invalidateQueries({ queryKey: workspaceKeys.lists() });
    },
    onError: (e) => toast.error(describe(e)),
  });
}
```

Why: one mutation, one pending state, one failure channel — the caller cannot double-submit through two hooks. The pattern is honest about partial failure: if step 2 dies, step 1 is already done on the server, so the error message says so ("workspace created, seeding failed") and offers a retry that skips step 1 or an undo that deletes the workspace. Faking transactionality is worse than exposing stages.

**Annotated snippet 10 - parallel orchestration with partial-failure reporting.**

```ts
class BulkPartialError extends Error {
  constructor(readonly failedIds: string[], readonly total: number) {
    super(`${failedIds.length} of ${total} failed`);
  }
}

function useBulkTag() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ ids, tag }: { ids: string[]; tag: string }) => {
      const results = await Promise.allSettled(ids.map((id) => api.orders.tag(id, tag)));
      const failedIds = ids.filter((_, i) => results[i].status === 'rejected');
      if (failedIds.length > 0) throw new BulkPartialError(failedIds, ids.length);
      return null;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: orderKeys.lists() }),
    onError: (e) => {
      if (e instanceof BulkPartialError) {
        toast.error(`${e.failedIds.length} of ${e.total} orders could not be tagged`);
      }
    },
  });
}
```

Why: the calls are independent, so `Promise.allSettled` runs them in parallel and reports partial failure — `Promise.all` would abort reporting on the first rejection. The error object carries the data the UI needs (which ids failed) instead of a string the view has to parse. One invalidation after the batch, never one per item.

### 2.6 Cache updates vs invalidation

After a mutation succeeds, the cache learns the new truth in one of two ways, and choosing wrong costs either correctness or requests:

- **Write-through** (`setQueryData`): the server returned the authoritative full body for an exact key. Fast, no refetch, but you own the shape match.
- **Invalidate** (`invalidateQueries`): the response is partial, list membership changed, aggregates exist, or you are not sure. Costs a refetch; always correct.
- **Both** — write the detail entry, invalidate the list family — is the workhorse for create and rename: the detail view is instantly right, and every list recomputes membership from the server.
- **Never** patch the cache from client-side guesses of server state — that is optimism, and optimism without rollback is R-WEB-24's favorite finding (section 8).

### 2.7 Write-through with setQueryData

**Annotated snippet 11 - write the detail, evict the lists.**

```ts
function useRenameOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, name }: { id: string; name: string }) => api.orders.rename(id, name),
    onSuccess: (updated: Order) => {
      qc.setQueryData(orderKeys.detail(updated.id), updated); // authoritative body: write
      qc.invalidateQueries({ queryKey: orderKeys.lists() });   // lists embed names: evict
    },
  });
}
```

Why: the rename response is the whole updated order, so the detail entry can be replaced exactly — no refetch flicker. Lists are sorted, filtered, and paginated server-side, so the client cannot recompute their membership; invalidation is the only correct move. R-WEB-22's gate test asserts exactly this: every mutation names the families it touches.

### 2.8 Invalidation granularity

Prefix matching makes granularity a one-line decision: narrowest that is correct, broadest that is safe.

**Annotated snippet 12 - the granularity ladder.**

```ts
onSuccess: (updated: Order) => {
  qc.invalidateQueries({ queryKey: orderKeys.detail(updated.id) }); // one entry + children
  qc.invalidateQueries({ queryKey: orderKeys.lists() });            // the list family
  // qc.invalidateQueries({ queryKey: orderKeys.all });             // whole domain (rare)
  // Exact single entry, children excluded:
  // qc.invalidateQueries({ queryKey: orderKeys.detail(updated.id), exact: true });
  // Conditional eviction -- long-idle entries only:
  // qc.invalidateQueries({
  //   predicate: (q) =>
  //     q.queryKey[0] === 'orders' && Date.now() - q.state.dataUpdatedAt > 60_000,
  // });
};
```

Why: a broad invalidation is never *wrong*, only wasteful — DevTools shows how many entries each call touches, and that is the measurement to optimize. Reach for `exact` when children hold expensive independent data (timelines, attachments); reach for `predicate` when a bulk write should only disturb stale entries. Note that invalidating an inactive entry does not refetch it — it flags it stale for the next mount.

### 2.9 Cache pruning and gcTime

`staleTime` controls freshness; `gcTime` controls memory: an entry with zero mounted observers ("inactive") is garbage-collected after `gcTime` (default five minutes). Per-family tuning is the R-WEB-23 corollary for memory: heavy data gets short tenancy, cheap identity data gets long tenancy. Two structural moves go further: removing identity-scoped families on logout (invalidate is not enough — the next user must not inherit entries), and shortening tenancy for route-heavy payloads.

**Annotated snippet 13 - tenancy tuning and identity-scoped removal.**

```ts
// 1) Per-family gcTime: heavy feeds die sooner once inactive.
//    { queryKey: ['feed', 'activity'], gcTime: 5 * 60_000 }
//    { queryKey: meKeys.profile(),     gcTime: 30 * 60_000 }  // cheap, keep around

// 2) Identity change: REMOVE, do not merely invalidate.
async function logout() {
  await api.auth.logout();
  queryClient.removeQueries({ queryKey: orderKeys.all });            // tenant-scoped family
  queryClient.removeQueries({ predicate: (q) => q.queryKey[0] === 'me' });
}
```

Why: a stale entry refetches and heals; a wrong-user entry never does, because the next user's keys do not match it — it just sits in memory holding someone else's data until `gcTime` expires, and any prefix-matching mutation could flush it into view. Removal is synchronous and total. For observability, `queryClient.getQueryCache().subscribe()` streams cache events, which is where pruning metrics come from — not from guessing.

### 2.10 Transforming data with select

`select` projects the cached entry at read time: the cache keeps the server shape, the component subscribes to the projection. Structural sharing keeps references stable when nothing changed, so memoized projections do not re-render the world.

**Annotated snippet 14 - projection without forking the cache.**

```tsx
function OverdueBadge({ tenantId }: { tenantId: string }) {
  const { data: overdueCount } = useQuery({
    queryKey: orderKeys.list(tenantId, { status: 'open' }),
    queryFn: ({ signal }) => api.orders.list(tenantId, { status: 'open' }, { signal }),
    select: (page) => page.items.filter((o) => o.overdue).length,
    // select runs on every render of this hook: keep transforms cheap.
    // Expensive transforms: build the selector with useMemo or module-level
    // memoization so its identity is stable across renders.
  });
  return overdueCount ? <Badge label="Overdue" count={overdueCount} /> : null;
}
```

Why: another component reading the same key still gets the full page — the projection belongs to the subscriber, not the cache. This is the sanctioned replacement for "copy the query data into state to reshape it": derive at read time (R-WEB-18), let structural sharing absorb the re-renders (LAW-WEB-13).

### 2.11 Query function hygiene

The queryFn is a loader with five obligations, and each obligation has a named failure when skipped:

1. **Propagate the abort signal** (`({ signal }) => ...`): without it, unmounted navigations keep transfers alive and races resolve in arrival order, not request order.
2. **Throw on non-OK responses**: a query that resolves on HTTP 500 turns every error state into a blank success. The fetch wrapper in 7.2 centralizes this.
3. **Parse at the boundary** with the shared schema (R-WEB-31): the cache must hold validated data or nothing; a malformed payload is an error, not a type cast.
4. **Stay pure with respect to key inputs**: no reads of mutable module state, no `Date.now()` staleness math inside the loader — inputs belong in the key (R-WEB-20).
5. **One resource per query**: a composed view runs two queries instead of one mega-loader, so each family gets its own staleness and invalidation. Side effects (telemetry pings) are mutations or effects, never queries.

## 3. Zustand store design

Zustand is the knowledge base's default global client store: one `create` call, no providers, selectors instead of subscriptions-per-component. Its danger is exactly its convenience — stores grow until they hold everything, including the server data they must never hold (R-WEB-13). The design constraints in this section exist to keep a store small, narrow, and honest about what it owns.

### 3.1 When a store is justified

The entry criteria are R-WEB-12's, made concrete: a store earns its file when (a) three or more consumers are scattered across routes or subtrees; (b) a writer lives outside React — sockets, media APIs, keyboard daemons, service workers; or (c) the state is a durable preference that must outlive the page. Everything else is `useState` at the lowest common ancestor, or context for subtree-wide cross-cutting values (R-WEB-14: contexts split by change frequency). A store is also the documented home for the two exceptions the rules allow: client-authored drafts derived from server data (3.6), and offline replicas (section 8) — both require sync-policy comments.

Anti-criteria, worth writing down because they show up in PRs weekly: "it feels important" (importance is not a consumer count), "it might be needed elsewhere" (prop drilling one level beats a store forever), "the type is convenient" (a store is not a type system).

### 3.2 Store shape: slices and colocated actions

One store per concern boundary, slices inside it, actions colocated with their state. Components call verbs (`addToCart`) and never set raw state from outside — verb names make the store's contract greppable and testable.

**Annotated snippet 15 - slices with colocated actions.**

```ts
// stores/cart.ts -- one store, two slices, actions inside the store.
type CartItem = { sku: string; qty: number };

type CartSlice = {
  items: CartItem[];
  add: (sku: string) => void;
  setQty: (sku: string, qty: number) => void;
  remove: (sku: string) => void;
};

type MiniCartSlice = {
  miniCartOpen: boolean;
  toggleMiniCart: () => void;
};

type CartStore = CartSlice & MiniCartSlice;

export const useCartStore = create<CartStore>()((set) => ({
  // -- cart slice --
  items: [],
  add: (sku) =>
    set((s) => ({
      items: s.items.some((i) => i.sku === sku)
        ? s.items.map((i) => (i.sku === sku ? { ...i, qty: i.qty + 1 } : i))
        : [...s.items, { sku, qty: 1 }],
    })),
  setQty: (sku, qty) =>
    set((s) => ({
      items: s.items
        .map((i) => (i.sku === sku ? { ...i, qty: Math.max(0, Math.min(qty, 99)) } : i))
        .filter((i) => i.qty > 0), // qty 0 removes -- one truth for removal
    })),
  remove: (sku) => set((s) => ({ items: s.items.filter((i) => i.sku !== sku) })),
  // -- mini cart slice --
  miniCartOpen: false,
  toggleMiniCart: () => set((s) => ({ miniCartOpen: !s.miniCartOpen })),
}));
```

Why: slices are sections of one store, not separate stores — cross-slice reads stay synchronous, devtools shows one timeline, and persistence applies per store with one `partialize`. When the file outgrows a screen, extract slice *creators* — functions `(set) => ({ ... })` typed against the combined store, spread into `create` — rather than splitting stores and inventing sync problems. Validation lives in the actions (`setQty` clamps), so no caller can smuggle in `qty: -3`.

### 3.3 Selectors: subscribe to fields, not stores

Every hook call subscribes to exactly what its render needs (LAW-WEB-13). A selector returning a fresh object or array each call defeats the equality check — pass `shallow` for composite results, or select primitives.

**Annotated snippet 16 - narrow and shallow subscriptions.**

```tsx
import { shallow } from 'zustand/shallow';

const UNIT_PRICE: Record<string, number> = { 'sku-1': 990, 'sku-2': 2490 };

function MiniCart() {
  // Primitive result: re-renders only when the number changes.
  const itemCount = useCartStore((s) => s.items.reduce((n, i) => n + i.qty, 0));

  // Composite result: fresh object per call -- shallow-compare its fields,
  // or this re-renders on EVERY store change.
  const { open, skus } = useCartStore(
    (s) => ({ open: s.miniCartOpen, skus: s.items.map((i) => i.sku) }),
    shallow,
  );

  // Derived total: same rule; heavy derivation moves to a memoized selector
  // defined outside the component.
  const total = useCartStore((s) =>
    s.items.reduce((sum, i) => sum + (UNIT_PRICE[i.sku] ?? 0) * i.qty, 0),
  );

  if (!open) return null;
  return <aside>{skus.length} lines, {itemCount} items, {formatCents(total)}</aside>;
}
```

Why: the store is one object; without selectors, every `setState` re-renders every consumer — the god-store re-render storm of LAW-WEB-13. Selectors also document intent: `MiniCart` declares it reads counts and totals, which makes the R-WEB-03 review ("does each prop field get read?") trivial for stores.

### 3.4 Transient updates outside the render loop

State that changes faster than React should render — tickers, drag positions, canvas overlays — uses the transient pattern: writes and reads outside React, DOM updates through subscription. React still renders the structure; only the hot value bypasses the render loop.

**Annotated snippet 17 - subscription-driven DOM updates.**

```tsx
// Price ticks arrive 30x/second; re-rendering per tick is a LAW-WEB-13 violation.
const usePriceStore = create<{ price: number; setPrice: (p: number) => void }>((set) => ({
  price: 0,
  setPrice: (price) => set({ price }),
}));

socket.on('tick', (p: number) => usePriceStore.getState().setPrice(p)); // no render

function PriceFlash() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    // subscribe returns the unsubscribe -- perfect effect cleanup.
    return usePriceStore.subscribe((s) => {
      if (ref.current) ref.current.textContent = s.price.toFixed(2); // DOM-direct
    });
  }, []);
  return <span ref={ref}>--</span>;
}
```

Why: `getState()` reads without subscribing (writers in event handlers never cause renders), and `subscribe` pushes to a DOM node the layout does not depend on. The boundary of the pattern: anything the layout, accessibility tree, or tests depend on goes through React state; only presentation-only hot values bypass it. If you cannot point at the DOM node you are updating, the value is not transient — it is regular state.

### 3.5 Persistence caveats

The `persist` middleware writes to Web Storage on every change. Four rules keep it safe, in decreasing order of severity:

1. **Never persist server data or tokens.** Server data in storage is R-WEB-13 plus a staleness bug; tokens in `localStorage` are readable by any injected script — sessions stay in httpOnly cookies.
2. **`partialize` is an allowlist, not a blocklist.** A store that grows a field tomorrow must not silently enter storage.
3. **Version every shape change.** `version` plus `migrate` turns storage migration into a reviewed migration path; a missing `migrate` corrupts or resets user preferences.
4. **Expect hydration to be async and possibly empty.** Reads must tolerate missing or malformed storage, and SSR renders must not disagree with the hydrated first render (R-WEB-09).

**Annotated snippet 18 - durable preferences, safely persisted.**

```ts
type DisplayState = {
  density: 'comfortable' | 'compact';
  sidebarWidth: number;
  setDensity: (d: DisplayState['density']) => void;
  setSidebarWidth: (w: number) => void;
};

export const useDisplayStore = create<DisplayState>()(
  persist(
    (set) => ({
      density: 'comfortable',
      sidebarWidth: 280,
      setDensity: (density) => set({ density }),
      setSidebarWidth: (sidebarWidth) => set({ sidebarWidth }),
    }),
    {
      name: 'display-prefs.v2',       // the storage key IS versioned too
      version: 2,
      partialize: (s) => ({ density: s.density, sidebarWidth: s.sidebarWidth }), // allowlist
      migrate: (persisted, version) => {
        const p = persisted as Partial<DisplayState> & { theme?: string };
        if (version < 2 && p.theme) {
          return { ...p, density: p.theme === 'dense' ? 'compact' : 'comfortable' };
        }
        return p as DisplayState;
      },
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
```

Why: preferences are the legitimate persistence case — client-authored, durable, and cheap. The allowlist drops the action functions (they are not serializable anyway) and any future cache field. The migration shows the v1-to-v2 shape change reviewed in a diff. Components reading persisted stores guard the first paint: render the default, let hydration update it, and never branch layout on a persisted value during SSR.

### 3.6 Client-authored drafts derived from server data

The one sanctioned overlap between stores and server data is the draft: unsaved client edits derived from a cached entity. It is allowed by R-WEB-13's edge case *only* with a sync-policy comment declaring the source-of-truth key and the lifecycle — without the comment, it is the anti-pattern of 10.1.

**Annotated snippet 19 - the draft store with its policy comment.**

```ts
// stores/doc-drafts.ts -- client-authored UNSAVED edits, keyed by doc id.
// Sync policy (required by the R-WEB-13 edge case): the source of truth is the
// query cache entry ['docs', 'detail', docId]; drafts hold keystrokes not yet
// saved; a successful save drops the draft and invalidates the doc query; a
// 409 keeps the draft and opens the merge UI with baseRev; drafts are never
// persisted to storage.
type DocDraft = { body: string; baseRev: number; dirtySince: number };

type DraftState = {
  drafts: Record<string, DocDraft>;
  startEdit: (docId: string, base: { body: string; rev: number }) => void;
  setBody: (docId: string, body: string) => void;
  drop: (docId: string) => void;
};

export const useDocDrafts = create<DraftState>()((set) => ({
  drafts: {},
  startEdit: (docId, base) =>
    set((s) => ({
      drafts: { ...s.drafts, [docId]: { body: base.body, baseRev: base.rev, dirtySince: 0 } },
    })),
  setBody: (docId, body) =>
    set((s) => {
      const d = s.drafts[docId];
      if (!d) return s;
      return { drafts: { ...s.drafts, [docId]: { ...d, body, dirtySince: d.dirtySince || Date.now() } } };
    }),
  drop: (docId) =>
    set((s) => {
      const { [docId]: removed, ...rest } = s.drafts;
      return { drafts: rest };
    }),
}));
```

Why: the store holds *client-authored* values (keystrokes), the cache holds the truth, and the save flow moves data one direction: draft -> server -> invalidate -> cache. `baseRev` is captured at edit start so conflict detection (8.3) compares the draft against the revision it was based on, not against whatever arrived meanwhile. The read path derives the editor's displayed value at render: `draft?.body ?? query.data.body` — one line, no duplicated copy of the server body.

## 4. URL as state

The URL is the only state home with an API contract: it is sent to the server, stored in history, and shareable by paste. That contract is why view configuration lives there (R-WEB-16) and why the SPA deep-link law exists (LAW-WEB-07): a route that renders different content for the same URL depending on client-only state is broken for refresh, back/forward, and sharing.

### 4.1 What belongs in the URL

Belongs: identity (`/orders/42` — path segments, never params), view configuration (page, sort, filters, tabs, selected subject, wizard step), and any value whose absence changes what a cold browser renders. Does not belong: secrets and tokens (URLs leak through history, referrers, logs); large payloads (params are strings, and length is user-visible); per-keystroke values except the search query itself (debounced, `replace`d); and anything the server must not see.

One mindset shift makes every rule below obvious: **the URL is user-writable input**. A user can edit any param, paste any value, and hit refresh — so params are parsed with clamping and defaults (like form input, R-WEB-37's parse-at-boundary), never trusted by shape.

### 4.2 A grammar module: parse and serialize

One module owns each route's param grammar: parse (URL -> typed filters, with defaults and clamps) and serialize (typed filters -> canonical URL). Components and the server route both call it; nothing else knows the param names.

**Annotated snippet 20 - the grammar module.**

```ts
// table-filters.ts -- the ONLY module that knows this table's param grammar.
export const SORT_KEYS = ['created', 'total', 'customer'] as const;
export const STATUSES = ['all', 'open', 'shipped', 'void'] as const;
export type SortKey = (typeof SORT_KEYS)[number];
export type StatusFilter = (typeof STATUSES)[number];

export type TableFilters = {
  page: number;
  pageSize: number;
  sort: SortKey;
  dir: 'asc' | 'desc';
  status: StatusFilter;
  q: string;
};

export const DEFAULT_FILTERS: TableFilters = {
  page: 1,
  pageSize: 25,
  sort: 'created',
  dir: 'desc',
  status: 'all',
  q: '',
};

const inList = <T extends string>(raw: string | null, allowed: readonly T[], fallback: T): T =>
  allowed.includes(raw as T) ? (raw as T) : fallback;

const intIn = (raw: string | null, min: number, max: number, fallback: number): number => {
  const n = Number.parseInt(raw ?? '', 10);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};

export function parseTableFilters(sp: URLSearchParams): TableFilters {
  const pageSize = intIn(sp.get('pageSize'), 10, 100, DEFAULT_FILTERS.pageSize);
  return {
    page: intIn(sp.get('page'), 1, 10_000, DEFAULT_FILTERS.page),
    pageSize: [10, 25, 50, 100].includes(pageSize) ? pageSize : DEFAULT_FILTERS.pageSize,
    sort: inList(sp.get('sort'), SORT_KEYS, DEFAULT_FILTERS.sort),
    dir: inList(sp.get('dir'), ['asc', 'desc'], DEFAULT_FILTERS.dir),
    status: inList(sp.get('status'), STATUSES, DEFAULT_FILTERS.status),
    q: (sp.get('q') ?? '').slice(0, 200),
  };
}

export function serializeTableFilters(f: TableFilters): URLSearchParams {
  const sp = new URLSearchParams();
  if (f.page !== DEFAULT_FILTERS.page) sp.set('page', String(f.page));
  if (f.pageSize !== DEFAULT_FILTERS.pageSize) sp.set('pageSize', String(f.pageSize));
  if (f.sort !== DEFAULT_FILTERS.sort) sp.set('sort', f.sort);
  if (f.dir !== DEFAULT_FILTERS.dir) sp.set('dir', f.dir);
  if (f.status !== 'all') sp.set('status', f.status);
  if (f.q !== '') sp.set('q', f.q);
  return sp;
}
```

Why: parse clamps hostile input (`?page=999999999` renders page 10000's clamped result or the default — never an unbounded fetch) and defaults unknown enum values, so a hand-edited URL degrades gracefully. Serialize omits defaults, making `/orders` and `/orders?page=1` one canonical URL — good for analytics, server cache keys, and SEO canonicals (WF-WEB-01 step 5). The grammar is shared by client controls and the server route, so a cold browser and a warm one parse identically.

### 4.3 Pagination, filters, sorting: the canonical param set

| Concern | Param(s) | Canonical form | Notes |
| --- | --- | --- | --- |
| Pagination | `page`, `pageSize` | `page` starts at 1; defaults omitted | keyset cursor (`cursor`) for feeds; offsets duplicate rows on insert |
| Sorting | `sort`, `dir` | one key + one direction | multi-sort: comma list in fixed priority order, `sort=total,created` |
| Free text | `q` | trimmed, length-capped | debounced commit with `replace` (R-WEB-17) |
| Enum facets | `status`, `segment` | one param per facet, enum values | unknown values parse to the facet's default |
| Ranges | `from`, `to` | ISO 8601 dates | explicit timezone in the API call, not the URL |

The canonical-form column is the contract with links and analytics: defaults never appear in the string, param order is stable (the grammar module's serialize is the only writer), and every change to the grammar ships with redirects for the old names.

### 4.4 App Router integration

In the App Router, the server page reads `searchParams` and the interactive controls are client islands that write params. Both sides call the same grammar module — the pattern that makes deep links work by construction (WF-WEB-04).

**Annotated snippet 21 - filter island + server page on one grammar.**

```tsx
// app/orders/page.tsx (server) -- reads the same grammar the island writes.
export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = new URLSearchParams(
    Object.entries(await searchParams).flatMap(([k, v]) => (v == null ? [] : [`${k}=${v}`])),
  );
  const filters = parseTableFilters(sp);
  const page = await getOrders(filters); // server data access, keyed identically to the URL
  return (
    <>
      <OrdersFilterBar initial={filters} />
      <OrdersTable rows={page.items} />
    </>
  );
}

// filter-bar.tsx (client island)
'use client';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';

function OrdersFilterBar({ initial }: { initial: TableFilters }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const filters = parseTableFilters(params); // re-parse: URL is the state

  const commit = (patch: Partial<TableFilters>, mode: 'push' | 'replace') => {
    const next = serializeTableFilters({ ...filters, ...patch, page: 1 }); // filters reset page
    router[mode](`${pathname}?${next}`);
  };

  return (
    <input
      defaultValue={initial.q}
      onChange={(e) => commit({ q: e.target.value }, 'replace')} // typing: replace (R-WEB-17)
    />
  );
}
```

Why: the server page parses the identical grammar, so refresh and deep link render the same table server-side; the island re-parses instead of mirroring into state, so there is no second copy to drift. Discrete commits (selects, tabs) pass `'push'`; the text input passes `'replace'` — the R-WEB-17 rule visible at the call site. `page: 1` on every filter patch encodes the UX invariant "a new filter starts a new result set" in the grammar, not in component logic.

### 4.5 React Router integration

Same grammar, different router API: `useSearchParams` returns the params and a setter, with `{ replace: true }` for continuous input.

**Annotated snippet 22 - sortable header in React Router.**

```tsx
import { useSearchParams } from 'react-router-dom';

function SortHeader({ column, label }: { column: SortKey; label: string }) {
  const [params, setParams] = useSearchParams();
  const filters = parseTableFilters(params);

  const toggleSort = () => {
    const next: TableFilters =
      filters.sort === column
        ? { ...filters, sort: column, dir: filters.dir === 'asc' ? 'desc' : 'asc', page: 1 }
        : { ...filters, sort: column, dir: 'asc', page: 1 };
    setParams(serializeTableFilters(next)); // sort toggles are discrete commits
  };

  const ariaSort =
    filters.sort === column ? (filters.dir === 'asc' ? 'ascending' : 'descending') : 'none';

  return (
    <th aria-sort={ariaSort}>
      <button onClick={toggleSort}>{label}</button>
    </th>
  );
}
```

Why: the router diff is one call — everything else (grammar, canonical form, push/replace policy) is router-agnostic because it lives in the grammar module. `aria-sort` on the header is the accessibility floor for sort controls (R-WEB-49's family); it is free here because the sort state is parsed state, not component state.

### 4.6 Shareable state beyond filters: tabs, dialogs, wizards

Anything a user might want to link to specifically — a tab, an open dialog on a specific subject, a wizard step — is view configuration and earns a param. The same three rules apply: parse with defaults, omit defaults when serializing, and validate like input because step params are user-writable.

**Annotated snippet 23 - wizard steps as validated params.**

```tsx
const STEPS = ['profile', 'team', 'billing'] as const;
type Step = (typeof STEPS)[number];

function useStepParam(): [Step, (s: Step) => void] {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const raw = params.get('step');
  const step = inList(raw, STEPS, 'profile');      // hostile or unknown -> first step

  const set = (s: Step) => {
    const p = new URLSearchParams(params);
    if (s === 'profile') p.delete('step'); else p.set('step', s); // default omitted
    router.push(`${pathname}?${p}`);               // step changes are history entries
  };

  return [step, set];
}

function OnboardingWizard({ completed }: { completed: Set<Step> }) {
  const [step, setStep] = useStepParam();
  const firstIncomplete = STEPS.find((s) => !completed.has(s)) ?? null;
  // A pasted or forward-navigated URL cannot skip unfinished steps:
  const effective =
    firstIncomplete === null || STEPS.indexOf(step) < STEPS.indexOf(firstIncomplete)
      ? step
      : firstIncomplete;

  return (
    <WizardStep
      step={effective}
      onDone={() => {
        const next = STEPS[STEPS.indexOf(effective) + 1];
        if (next) setStep(next);
      }}
    />
  );
}
```

Why: refresh lands on the same step, back walks the steps backwards, and support can paste "you are stuck on team? here" links. The guard converts a hostile deep link (`?step=billing` with nothing completed) into the furthest valid step instead of a broken form — the same clamping discipline as 4.2, applied to flow state. Dialogs follow the identical shape (`?refunds=open` with the closed state omitted from the URL); tabs too (`?section=billing`).

### 4.7 Push, replace, and history hygiene

The commit policy (R-WEB-17) in operational terms: **typing commits with `replace`** (debounced ~300ms for text; immediate for toggles that commit on release), **discrete intent commits with `push`** (filter click, tab switch, page change, step change), and **programmatic resets commit with `replace`** (a "clear filters" button should not trap back-button users in an old filter state). Three hygiene rules round it out: never navigate from render — commit from handlers, or effects keyed to user events only; never push the identical URL (no-op check keeps history clean); and verify with the deep-link walk — copy the URL after interacting, open it in a fresh profile, compare views (WF-WEB-01 step 4). If a control's state cannot pass the walk, it does not belong in the URL — or the URL is not being written correctly.

## 5. Server-state alternatives: RSC, Server Actions, SWR

TanStack Query is the default client data layer in this knowledge base, but it is not the only legitimate reader of server state. React Server Components read data where it lives — on the server — with zero client cache; Server Actions mutate from the client without hand-writing route handlers; SWR covers lighter client reads. This section states what each is for, shows the patterns, and puts the trade-offs in one table. The rule that survives every choice: **one cache per datum** (LAW-WEB-01) — the same entity must not live in both an RSC payload and a client query cache with no single source to invalidate.

### 5.1 React Server Components

An RSC page fetches at request time and ships rendered output, not a JSON API. The client tree receives serializable props; refetching that data later still needs a Server Action or route handler, because the RSC payload is not addressable like a query key.

**Annotated snippet 24 - server-fetched page with a client island.**

```tsx
// app/orders/page.tsx -- server component: fetch, filter, render. No directives.
export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = toURLSearchParams(await searchParams);
  const filters = parseTableFilters(sp);         // same grammar as section 4
  const page = await getOrders(filters);         // direct server data access

  return (
    <>
      <h1>Orders</h1>
      <OrdersFilterBar initial={filters} />       {/* client island (4.4) */}
      <OrdersTable rows={page.items} />           {/* serializable props only */}
      <PaginationBar total={page.total} />
    </>
  );
}
```

Why: the server does the fetch, so the browser pays neither the request latency nor the cache-library bundle for first paint (LAW-WEB-03, LAW-WEB-04). Props stay narrow — `rows`, not the whole response envelope (R-WEB-03). The island boundary sits at the interactive control (R-WEB-07), so the table itself ships no hydration. The cost is the refetch story: user actions that change this data go through Server Actions (5.2) or invalidate a route, not through a client cache key.

### 5.2 Server Actions

A Server Action is an RPC endpoint declared as a function: the client calls it, the server runs it with full identity and database access, and cache tags revalidate afterward. Validation happens at the boundary with the same schema the client uses (R-WEB-37), and identity, permission, and payload are re-verified server-side (R-WEB-40) — the client call is untrusted input, not a trusted invocation.

**Annotated snippet 25 - action + revalidate + client form.**

```tsx
// app/actions/rename-order.ts
'use server';
import { revalidateTag } from 'next/cache';
import { renameSchema } from '@/shared/schemas/order';

export type RenameResult = { ok: true } | { ok: false; error: string };

export async function renameOrderAction(
  _prev: RenameResult,
  formData: FormData,
): Promise<RenameResult> {
  const parsed = renameSchema.safeParse({
    orderId: formData.get('orderId'),
    name: formData.get('name'),
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? 'Invalid input' };
  }
  const user = await requireSession();                     // identity, re-checked
  try {
    await db.orders.rename(parsed.data.orderId, parsed.data.name, user.tenantId);
  } catch {
    return { ok: false, error: 'Order not found in your workspace' }; // scope + existence
  }
  revalidateTag(`orders:${user.tenantId}`);                // server cache eviction
  return { ok: true };
}

// rename-order-form.tsx -- client island wiring the action to a form.
'use client';
import { useActionState } from 'react';

function RenameOrderForm({ orderId, current }: { orderId: string; current: string }) {
  const [state, formAction, pending] = useActionState(renameOrderAction, {
    ok: true,
  } as RenameResult);

  return (
    <form action={formAction}>
      <input type="hidden" name="orderId" value={orderId} />
      <input name="name" defaultValue={current} required maxLength={120} />
      <button disabled={pending}>{pending ? 'Saving...' : 'Save'}</button>
      {!state.ok && <p role="alert">{state.error}</p>}
    </form>
  );
}
```

Why: the discriminated-union result keeps failures typed across the RPC boundary — thrown errors cross as opaque strings, returned values cross as data. `useActionState` gives the form `pending` for free (R-WEB-39's submit-state rule) and progressive enhancement: the form posts even before hydration. `revalidateTag` replaces the client-side `invalidateQueries` of 2.7 — the invalidation happens where the truth lives, and any server cache for the tag refetches on next read.

### 5.3 SWR

SWR is the minimal member of the family: keys, fetcher, stale-while-revalidate, `mutate` for local writes. It has no mutation primitive, no retries out of the box, and a smaller surface — which is the point for read-mostly UIs.

**Annotated snippet 26 - SWR with a local patch.**

```tsx
function Notifications() {
  const { data, error, isLoading, mutate } = useSWR('/api/notifications', fetchJson, {
    refreshInterval: 30_000,
    revalidateOnFocus: true,
  });

  const markRead = async (id: string) => {
    await api.notifications.markRead(id);
    mutate(
      (current) =>
        current
          ? { ...current, items: current.items.map((n) => (n.id === id ? { ...n, read: true } : n)) }
          : current,
      { revalidate: true }, // patch locally, then confirm with the server
    );
  };

  if (isLoading) return <NotificationsSkeleton rows={4} />;
  if (error) return <ErrorState error={error} onRetry={() => mutate()} />;
  if (!data.items.length) return <EmptyState title="Nothing unread" />;
  return <NotificationList items={data.items} onMarkRead={markRead} />;
}
```

Why: the four states (R-WEB-25) render identically in SWR as in Query — the law does not care which client. The `mutate(current => ..., { revalidate: true })` is the same write-then-confirm pattern as 2.7, hand-rolled; when a feature needs that pattern often, Query's mutation hooks pay for their API.

### 5.4 Trade-off table: SWR vs TanStack Query vs RSC

| Capability | SWR | TanStack Query | RSC + Server Actions |
| --- | --- | --- | --- |
| Cache model | key -> data, revalidate on focus | keyed entries with stale/gc lifecycle | server cache: fetch memo, tags, paths |
| Mutations | manual via `mutate` | `useMutation` + cache hooks | action + `revalidateTag`/`revalidatePath` |
| Optimistic updates | hand-rolled rollback | `onMutate`/`onError`/`onSettled` kit | `useOptimistic` |
| Pagination | `useSWRInfinite` | first-class `useInfiniteQuery` | URL params + server fetch per request |
| Retry / backoff | none built-in | configurable retries | server-side; n/a for client |
| Offline support | none | persisted cache, manual queue | none |
| Devtools | none first-party | mature | server traces, not client cache |
| Client bundle (approx gzip) | ~5 KB | ~13 KB | zero for data reads |
| Invalidations | manual | prefix-matched keys | tags and paths, server-side |
| Rendering-model fit | SPA | SPA and hydration islands | server-first trees, islands at leaves |
| Choose when | read-mostly SPA screens | mutation-heavy client state | content and app shells, request-time data |

The rows most decisions hang on are invalidations and mutations: heavy mutation flows with client-visible feedback favor Query; content-heavy screens with light interactivity favor RSC; a thin SPA with a few read-mostly endpoints can stay on SWR and save the bundle.

### 5.5 Choosing by rendering model

Decide per page region, not per project (WF-WEB-01's region inventory). Content, navigation, and anything personalizable server-side render as RSC; interactive leaves become client islands; islands that need server data they refetch use Query — and the same datum does not ride in both the RSC payload and a query cache (LAW-WEB-01 again). The mixed stack is the normal outcome, not a compromise: an RSC page shell, an island filter bar writing URL params, and an island table reading `orderKeys.list(...)` cover the orders page of section 1.8 with one source of truth per datum.

## 6. Form state

Forms are the densest state in any app: values, touched, errors, submit status, dirty flags. The rules (R-WEB-35..R-WEB-40) state the checks; this section gives the five patterns underneath them. The through-line: prefer the browser's own machinery — `<form>`, native submission, FormData — and reach for React-owned state only where the UI must react per keystroke.

### 6.1 Controlled vs uncontrolled

Uncontrolled: the DOM owns the value, React reads it at submit. Controlled: React state owns the value and re-renders per keystroke. Default to uncontrolled for forms that submit — fewer renders, native semantics, works before hydration (LAW-WEB-06). Go controlled when the UI reacts to input live: dependent fields, character counters, format-as-you-type, and validation-after-touch timing (R-WEB-36). A field is either one or the other — a `value` without an `onChange` is a read-only bug, and a `defaultValue` with per-keystroke logic elsewhere is drift waiting to happen.

**Annotated snippet 27 - uncontrolled form with native submission.**

```tsx
function ProfileForm({ user }: { user: Profile }) {
  // The DOM owns the values; React reads them once, at submit.
  return (
    <form action={submitProfile}>
      <label htmlFor="displayName">Display name</label>
      <input id="displayName" name="displayName" defaultValue={user.displayName} maxLength={80} />
      <label htmlFor="bio">Bio</label>
      <textarea id="bio" name="bio" defaultValue={user.bio} rows={4} />
      <SubmitButton />
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus(); // reads the enclosing form's state (R-WEB-39)
  return <button type="submit" disabled={pending}>{pending ? 'Saving...' : 'Save profile'}</button>;
}
```

Why: zero re-renders while typing, no state to initialize from `user` (so no stale-copy smell from 1.10), and the form posts server-side without JavaScript — the HTML-first law in its purest form. `defaultValue` maps the committed state into the DOM once; the server (or a Server Action) reads FormData and re-serializes the page with the new committed values. Controlled fields are opt-in per field, not per form.

### 6.2 Validation timing and controlled fields

One field goes controlled when the UI must react per keystroke; its error timing follows R-WEB-36: form-level errors on submit, field-level errors after first blur, never mid-first-typing.

**Annotated snippet 28 - controlled field with touch-timed errors.**

```tsx
function InviteEmailField() {
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const error = validateEmail(email);            // pure function, runs every render
  const show = touched && error !== null;        // errors wait for first blur

  return (
    <label htmlFor="invite-email">Email</label>
    <input
      id="invite-email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      onBlur={() => setTouched(true)}
      aria-invalid={show || undefined}
      aria-describedby={show ? 'invite-email-error' : undefined}
    />
    {show && <span id="invite-email-error" role="alert">{error}</span>}
  );
}
```

Why: `error` is derived at render (R-WEB-18) — never a stored `errors` object to keep in sync with values. `aria-invalid` and `aria-describedby` plus `role="alert"` satisfy the announcement rule (R-WEB-38) with three attributes, and the touched flag is the entire timing mechanism. The same shape scales to whole forms via a reducer: `{ values, touched, errors }` with one action per intent.

### 6.3 Field arrays

Dynamic rows need stable per-row identities or React reconciles the wrong rows (R-WEB-10). Keys come from the data — a generated row id created in event handlers, never `index`, never `randomUUID()` during render (R-WEB-09).

**Annotated snippet 29 - controlled field array with stable keys.**

```tsx
type LineItem = { key: string; sku: string; qty: number };

const newRow = (): LineItem => ({ key: crypto.randomUUID(), sku: '', qty: 1 });

function LineItems({ value, onChange }: { value: LineItem[]; onChange: (rows: LineItem[]) => void }) {
  const patch = (key: string, p: Partial<LineItem>) =>
    onChange(value.map((r) => (r.key === key ? { ...r, ...p } : r)));

  return (
    <>
      {value.map((row) => (
        <div key={row.key}>
          <input
            aria-label="SKU"
            value={row.sku}
            onChange={(e) => patch(row.key, { sku: e.target.value })}
          />
          <input
            aria-label="Quantity"
            type="number"
            min={1}
            max={99}
            value={row.qty}
            onChange={(e) => patch(row.key, { qty: Number(e.target.value) })}
          />
          <button type="button" onClick={() => onChange(value.filter((r) => r.key !== row.key))}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...value, newRow()])}>Add line</button>
    </>
  );
}
```

Why: `key={row.key}` survives remove and reorder because identity comes from the data, not position — with index keys, removing row 2 mutates rows 3+ underneath React and their state leaks across rows. `newRow()` runs in the click handler, so `crypto.randomUUID()` never executes during render and hydration stays deterministic. The parent owns the array through `value`/`onChange`, which keeps submission simple: the parent serializes rows into the submit payload.

### 6.4 Async validation with race protection

Server-checked fields (username availability) are advisory until submit — the server re-verifies anyway (R-WEB-40) — and their requests need race protection: only the latest check may land, and typing pauses are debounced.

**Annotated snippet 30 - debounced availability check with a sequence guard.**

```tsx
function UsernameField({ initial }: { initial: string }) {
  const [username, setUsername] = useState(initial);
  const [state, setState] = useState<'idle' | 'checking' | 'free' | 'taken'>('idle');
  const seq = useRef(0);

  useEffect(() => {
    if (!isUsernameCandidate(username)) {
      setState('idle');
      return;
    }
    const mySeq = ++seq.current;                 // only the latest check may land
    const timer = setTimeout(() => {
      setState('checking');
      api.usernames
        .check(username)
        .then((res) => {
          if (seq.current === mySeq) setState(res.available ? 'free' : 'taken');
        })
        .catch(() => {
          if (seq.current === mySeq) setState('idle'); // network blips are not verdicts
        });
    }, 400);
    return () => clearTimeout(timer);
  }, [username]);

  return (
    <label htmlFor="username">Username</label>
    <input id="username" value={username} onChange={(e) => setUsername(e.target.value)} />
    {state === 'checking' && <span aria-live="polite">Checking...</span>}
    {state === 'taken' && <span role="alert">That username is taken</span>}
  );
}
```

Why: the sequence guard is the race protection — a slow first request cannot overwrite a fresh verdict, and a stale "free" cannot outlive the character it was checked for. The debounce makes it one request per pause, not one per keystroke. An `AbortController` per check is the alternative; the sequence number is smaller and covers the `then` path, which abort alone does not. The field stays advisory: submit still sends the final value and the server decides.

### 6.5 Dirty tracking and submit states

Dirty is a comparison, not a flag (R-WEB-18): compare current values against pristine ones. Stored `isDirty` booleans rot on every path that mutates values without touching the flag — undo, reset, refetch.

**Annotated snippet 31 - derived dirty tracking with an unload guard.**

```tsx
function useDirty(initial: string, current: string): boolean {
  return initial !== current; // derived at render; nothing to store or sync
}

function DocEditor({ doc }: { doc: Doc }) {
  const [draft, setDraft] = useState(doc.body);
  const dirty = useDirty(doc.body, draft);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = ''; // Chromium requires returnValue for the dialog
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const save = async () => {
    setSaveState('saving');
    try {
      await api.docs.update(doc.id, { body: draft, baseRev: doc.rev });
      setSaveState('saved');
    } catch {
      setSaveState('error');
    }
  };

  return (
    <>
      <textarea value={draft} onChange={(e) => setDraft(e.target.value)} />
      <button onClick={save} disabled={!dirty || saveState === 'saving'}>
        {saveState === 'saving' ? 'Saving...' : saveState === 'error' ? 'Retry save' : 'Save'}
      </button>
      {saveState === 'error' && <span role="alert">Save failed -- your edit is kept</span>}
    </>
  );
}
```

Why: `dirty` cannot lie because it is recomputed from the two truths it compares. The unload guard is registered only while dirty, so navigation is never nagged after a save. The button's disabled + label logic models the submit states (R-WEB-39): idle, saving, retryable error — and the error path explicitly tells the user the draft survives, which is the difference between a retryable error and a panic. For large forms, hash the normalized values instead of field-walking; the derivation rule does not change.

## 7. Error, retry, and backoff patterns for client data

Client data failures are not one thing: a 429 is a schedule, a 403 is a permission, a network drop is an environment, a schema mismatch is a bug. Retrying the wrong class makes it worse (a 403 retry is a denial-of-self), and surfacing them all the same way ("Something went wrong") generates the support tickets R-WEB-25 was written to prevent.

### 7.1 Classify before retrying

Every fetch path classifies errors into four values, and the whole app speaks this vocabulary:

1. **Network** — the request never got an answer: offline, DNS, TLS, aborted. Retryable with backoff; the UI may show an offline banner instead of an error.
2. **HTTP 4xx** — the server answered "no". Never retried except `408`, `425`, and `429` (which carry their own schedule via `Retry-After`). The response body usually contains the user-facing reason.
3. **HTTP 5xx** — the server tried and failed. Retryable two or three times with backoff; retries on idempotent reads are always safe, retries on writes need idempotency keys (8.2).
4. **Contract** — answered, but unparseable or schema-invalid. Never retried; it is a bug. Log with the payload shape, render the generic error state.

The classification lives in the fetch wrapper (7.2), so every query, mutation, and action inherits it instead of re-deciding per call site.

### 7.2 Backoff with jitter and Retry-After

**Annotated snippet 32 - the fetch wrapper: classification plus backoff.**

```ts
export class ApiError extends Error {
  constructor(readonly status: number, readonly body?: unknown) {
    super(`HTTP ${status}`);
  }
}

const RETRYABLE_STATUS = new Set([408, 425, 429, 500, 502, 503, 504]);

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function fetchJson<T>(input: string, init?: RequestInit & { retries?: number }): Promise<T> {
  const maxRetries = init?.retries ?? 3;

  for (let attempt = 0; ; attempt++) {
    const res = await fetch(input, init);
    if (res.ok) {
      const body = await res.json();
      return parseSchema<T>(body); // R-WEB-31: the cache holds validated data or throws
    }

    const retryAfter = Number(res.headers.get('retry-after') ?? 0);
    const retryable = attempt < maxRetries && (RETRYABLE_STATUS.has(res.status) || retryAfter > 0);
    if (!retryable) throw new ApiError(res.status);

    const ceiling = 10_000;
    const exponential = Math.min(1000 * 2 ** attempt, ceiling); // 1s, 2s, 4s...
    const jitter = Math.random() * exponential * 0.3;           // herd guard
    await sleep(retryAfter > 0 ? retryAfter * 1000 : exponential + jitter);
  }
}
```

Why: exponential backoff with a ceiling bounds the wait; jitter (full jitter or the 30 percent band here) stops synchronized retry storms from many clients — the mechanism behind LAW-WEB-02's invalidation economics on the transport side. `Retry-After` overrides the schedule because the server, not the client, knows when capacity returns; honoring it converts a 429 from a failure into a schedule. `parseSchema` keeps the contract class honest: malformed bodies throw instead of entering the cache. TanStack Query's built-in `retry` composes with this wrapper — set the wrapper's retries to 0 and configure retry count and backoff in the QueryClient, or keep transport retries here and set Query's to false; one owner per concern.

### 7.3 Retry policy by error class

| Error class | Retry | Backoff | User surface | Telemetry |
| --- | --- | --- | --- | --- |
| Network | 3 attempts | exponential + jitter | offline banner or error state with retry | counted, sampled detail |
| 408 / 425 | 1-2 attempts | exponential | silent until exhausted, then error state | counted |
| 429 | per `Retry-After` | server schedule | silent; disable the trigger control while waiting | rate + endpoint |
| 401 | refresh session once | none | redirect to login on second failure | counted |
| 403 | never | none | permission state, not error | counted |
| 404 | never | none | empty/not-found state (expected miss) | counted |
| 409 | never | none | conflict UI (8.3) | counted |
| 4xx validation | never | none | field-adjacent message (R-WEB-38) | sampled |
| 5xx | 2-3 attempts | exponential + jitter | error state with retry (R-WEB-25) | sampled with request id |
| Contract | never | none | generic error state | alert-worthy |

The table is the review reference for "why did this error toast fire": every surface maps to a class, every class maps to one policy. Silent-until-exhausted classes (408, 429) never render an error for a retry that is still scheduled — the spinner or disabled control is the feedback.

### 7.4 Surfacing errors

Queries surface errors inline where the data was going to render — an `ErrorState` with a retry control in the region that failed (R-WEB-25); mutating a whole page over a failed badge is over-surfacing. Mutations surface errors as toasts or inline form errors at the action site, because the user's attention is on the control they just clicked. Error boundaries catch render-time explosions (a component threw while rendering cached data) and render the segment's fallback, not the app. Three rules tie it together: every surface offers an action (retry, reload, contact) — an error without a next step is a dead end; error text names the object ("Could not rename order 42") and the reason when it is safe to ("name too long"); and the telemetry pipeline receives class, endpoint, and request id — user-visible text is for users, not for the dashboard.

## 8. Sync patterns

Sync is what happens between the client's copy and the server's truth: optimistic updates borrow confidence, offline queues defer writes, and conflict resolution arbitrates when two writers disagree. The three patterns below are the ones client code can own; everything beyond them belongs to a real sync engine (8.4), not to hand-rolled cleverness.

### 8.1 Optimistic updates with rollback and reconciliation

An optimistic update writes the expected outcome into the cache immediately and ships three parts — snapshot, rollback, reconciliation (R-WEB-24). The parts are atomic: one missing means the UI lies (no rollback) or drifts (no reconciliation).

**Annotated snippet 33 - the full three-part optimistic mutation.**

```ts
function useRenameOrder(orderId: string) {
  const qc = useQueryClient();
  const key = orderKeys.detail(orderId);

  return useMutation({
    mutationFn: (name: string) => api.orders.rename(orderId, name),

    onMutate: async (name) => {
      await qc.cancelQueries({ queryKey: key });            // stop in-flight refetches
      const prev = qc.getQueryData<Order>(key);             // 1. snapshot
      if (prev) qc.setQueryData(key, { ...prev, name });    // apply the expected outcome
      return { prev };                                       // context for rollback
    },

    onError: (_e, _name, ctx) => {
      if (ctx?.prev) qc.setQueryData(key, ctx.prev);        // 2. rollback (R-WEB-24)
      toast.error('Rename failed -- showing the saved name');
    },

    onSuccess: (updated) => {
      qc.setQueryData(key, updated);                        // 3a. reconcile with truth
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: key });              // 3b. reconcile always
    },
  });
}
```

Why: `cancelQueries` stops a refetch that would overwrite the optimistic value mid-flight; the snapshot rides the mutation's context, which survives across the hooks; the toast pairs the rollback with visible feedback — the user must learn the rename did not stick, or the rollback reads as a glitch. Reconciliation happens twice: the authoritative response corrects any field the server normalized (trimming, slugifying), and `onSettled` invalidates even on success, because another writer may have changed neighbors the response does not include. List entries that embed the renamed field get their own invalidation, exactly as in 2.7.

### 8.2 Queue-when-offline: the outbox pattern

Offline writes go to a persisted outbox and flush when connectivity returns. The two invariants: every queued operation carries an **idempotency key** (replays must not double-apply — networks fail *after* the server committed), and permanent rejections (`4xx`) are dropped with telemetry, not retried forever.

**Annotated snippet 34 - a minimal outbox.**

```ts
type OutboxOp = { id: string; kind: 'order.tag' | 'order.note'; payload: unknown; queuedAt: number };

const KEY = 'outbox.v1';
const load = (): OutboxOp[] => JSON.parse(localStorage.getItem(KEY) ?? '[]');
const save = (ops: OutboxOp[]) => localStorage.setItem(KEY, JSON.stringify(ops));

export function enqueue(op: Pick<OutboxOp, 'kind' | 'payload'>) {
  save([...load(), { ...op, id: crypto.randomUUID(), queuedAt: Date.now() }]);
  flush(); // if we are actually online, flush immediately
}

export async function flush(): Promise<void> {
  if (!navigator.onLine) return;
  const remaining: OutboxOp[] = [];
  for (const op of load()) {
    try {
      await api.dispatch(op.kind, op.payload, { idempotencyKey: op.id }); // server dedupes
    } catch (err) {
      if (err instanceof ApiError && err.status >= 400 && err.status < 500) {
        reportPermanentFailure(op, err); // 4xx will never succeed by retrying
        continue;                        // drop with telemetry, never silently
      }
      remaining.push(op);                // network / 5xx: keep for the next flush
    }
  }
  save(remaining);
}

window.addEventListener('online', flush); // plus flush on app start and on an interval
```

Why: the idempotency key makes the flush loop safe to replay — if the browser dies mid-flush, the server's key store deduplicates the re-sent operations. The 4xx branch encodes 7.1's classification: permanent rejection means the queued payload is stale or unauthorized, and retrying it forever poisons the queue. UI reads the outbox contents to render pending badges ("2 changes waiting to sync"), which is the honest surface for offline edits — the user knows what has not landed. Cap the queue (oldest evicted with telemetry) so a week offline does not ship a thousand writes in one burst.

### 8.3 Conflict resolution basics

Conflicts are two writers, one truth. Client code handles three strategies, in rising order of sophistication:

- **Last-write-wins (LWW)** — fine for non-critical, field-level preferences; loses data silently, so it must never guard user content.
- **Version-guarded writes** — the request carries the revision it was based on (`baseRev`, or `If-Match: <etag>`); the server rejects with `409` when the truth moved. The client shows both versions and lets the user merge. This is the default for user content.
- **Merge engines** — CRDTs or operational transforms for concurrent character-level editing; that is a server investment, not a client pattern (8.4).

**Annotated snippet 35 - the version-guarded write with a typed conflict.**

```ts
type SaveResult =
  | { outcome: 'saved'; doc: Doc }
  | { outcome: 'conflict'; server: { rev: number; body: string; author: string } };

async function saveDoc(docId: string, body: string, baseRev: number): Promise<SaveResult> {
  const res = await fetch(`/api/docs/${docId}`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json', 'if-match': `"rev-${baseRev}"` },
    body: JSON.stringify({ body }),
  });
  if (res.status === 409) {
    return { outcome: 'conflict', server: await res.json() }; // caller opens the merge UI
  }
  if (!res.ok) throw new ApiError(res.status);
  return { outcome: 'saved', doc: await res.json() };
}
```

Why: the conflict result is typed and carries the server version, so the merge UI renders both texts with author and time instead of a generic error — the user decides, the client never overwrites silently. The draft store from 3.6 is what survives the conflict: the user's keystrokes stay in `useDocDrafts`, the query cache refetches the server version, and the merge dialog compares draft against truth. `If-Match` puts the arbitration where the truth is — the server — so two clients racing get one winner and one honest 409, not two overwrites.

### 8.4 What a full sync engine adds

The outbox plus version guards cover deferred writes and single-entity conflicts. A genuine offline-first engine adds: a persistent local database (IndexedDB) as the primary read source, an operation log with causal ordering, background rebasing of local operations against server truth, and live queries that subscribe to derived results. That is a product, not a pattern — adopt one (PowerSync- or ElectricSQL-style, or RxDB) rather than growing it inside a feature branch, and when you do, the knowledge-base rules still apply: the replica is the documented exception to R-WEB-13, with its sync policy comment upgraded to a real specification.

## 9. Decision tables

The three tables a design review reaches for. Each row is a default, and defaults are overridden in writing (R-WEB-11's derivation sentence, R-WEB-23's volatility note).

### 9.1 State placement

| Signal (first match wins) | Home | Pattern reference |
| --- | --- | --- |
| Server owns the truth | Server cache | 1.4, snippet 1 |
| Link must reproduce the view | URL | 1.6, snippet 3 |
| One subtree reads and writes | Component state at lowest common ancestor | 1.5, snippet 2 |
| 3+ scattered consumers | Global client store slice | 1.7, snippet 4 |
| Writer outside React (socket, daemon) | Global client store + transient updates | 3.4, snippet 17 |
| State spans pages (wizard, multi-step) | URL step param or keyed draft store | 4.6, 3.6 |
| Derived from other state | Computed at render — never stored | 2.10, 6.5 |
| Durable preference | Store + persisted allowlist | 3.5, snippet 18 |
| Unsaved edits derived from server data | Draft store with sync-policy comment | 3.6, snippet 19 |
| Offline replica of server data | Sync engine; documented exception | 8.4 |

### 9.2 Cache strategy

| Data family | staleTime | gcTime | Refetch triggers | Notes |
| --- | --- | --- | --- | --- |
| Session-immutable (boot flags) | `Infinity` + explicit refetch | session | on focus event listener, not per mount | justify per R-WEB-23 |
| Reference data (currencies, catalogs) | 1 hour | 1 hour | on invalidation | cheap; long tenancy fine |
| Identity (`me`, permissions) | 5 minutes | 30 minutes | focus | removed on logout (2.9) |
| User-churned lists | 15-30 seconds | 5 minutes | focus, window, invalidation | the default table family |
| Detail views | 30-60 seconds | 5 minutes | invalidation after mutations | write-through on response (2.7) |
| Notification badges | 0 | 5 minutes | focus, interval | must revalidate; cheap payload |
| Search results | 0 | 1 minute | every param change | keys carry the query (R-WEB-20) |
| Infinite feeds | 60 seconds | 5 minutes or less | invalidation refetches loaded pages | pages are heavy (2.4) |
| Uploads or blob-heavy payloads | never cached | 0 | n/a | keep blobs out of the query cache |

### 9.3 Error strategy (condensed; per-class detail in 7.3)

| Question | Default | Deviate when |
| --- | --- | --- |
| Retry this error? | only network, 5xx, 408/425/429 | never for 4xx validation, 403, 404, 409, contract |
| How many attempts? | 3 reads, 2 writes | writes need idempotency keys before any retry |
| Backoff shape? | exponential, 1s base, 10s ceiling, 30% jitter | `Retry-After` overrides the schedule |
| Where does it surface? | inline at the failed region | whole-page boundary only for render-time throws |
| What does the user get? | the next action: retry, reload, contact | silence only while a retry is still scheduled |
| What does telemetry get? | class, endpoint, request id | sampled payloads for contract errors only |

## 10. Anti-pattern gallery

Ten recurring designs that pass a quick glance and fail a production week. Each entry: the symptom that surfaces, the mechanism that fails, the bad shape, the fixed shape, and the rule a reviewer cites. The gallery is the review shortcut; the sections above are the reasoning.

### 10.1 The god store

**Symptom.** The store grows a field per feature; every screen re-renders on every change.
**Why it fails.** Server data parked in a client store decays silently, duplicates requests, and forks truth (LAW-WEB-01); store-wide subscriptions multiply the blast radius (LAW-WEB-13).

```ts
const useDataStore = create(() => ({ users: [], orders: [], uiTheme: 'light' }));
useEffect(() => { fetchUsers().then((users) => useDataStore.setState({ users })); }, []);
```

```ts
const { data: users } = useQuery({ queryKey: userKeys.list(tenantId), queryFn: fetchUsers });
const theme = useDisplayStore((s) => s.theme); // client-authored state only
```

**Reviewed as.** R-WEB-13; placement per section 1.

### 10.2 The copy-then-forget effect

**Symptom.** Data arrives once, then never again; loading and error states are blank.
**Why it fails.** `useEffect` fetch rebuilds the data layer per component: no dedup, no retry, no invalidation, race-guarded by hand (R-WEB-19).

```ts
const [order, setOrder] = useState(null);
useEffect(() => { fetch(`/api/orders/${id}`).then((r) => r.json()).then(setOrder); }, [id]);
```

```ts
const { data: order, isPending, error, refetch } = useQuery({
  queryKey: orderKeys.detail(id),
  queryFn: ({ signal }) => api.orders.get(id, { signal }),
});
```

**Reviewed as.** R-WEB-19, R-WEB-25; section 2.

### 10.3 Key amnesia

**Symptom.** Changing a filter shows the old results; two tenants briefly see each other's rows.
**Why it fails.** The key omits an input the queryFn uses, so different data collides under one entry (R-WEB-20).

```ts
useQuery({ queryKey: ['orders'], queryFn: () => api.orders.list(tenantId, filters, page) });
```

```ts
useQuery({ queryKey: orderKeys.list(tenantId, filters, page), queryFn: ({ signal }) =>
  api.orders.list(tenantId, filters, page, { signal }) });
```

**Reviewed as.** R-WEB-20; factories in 2.1.

### 10.4 The non-null lie

**Symptom.** Intermittent crash or a request with `undefined` in the URL after fast navigation.
**Why it fails.** The dependent query asserts the dependency exists instead of gating on `enabled`; the assertion is a compile-time lie, not a runtime guarantee (R-WEB-26).

```ts
const user = useQuery({ queryKey: ['me'], queryFn: getMe });
useQuery({ queryKey: ['orders', user.data!.id], queryFn: () => getOrders(user.data!.id) });
```

```ts
const orders = useQuery({
  queryKey: ['orders', user.data?.id],
  queryFn: ({ signal }) => {
    if (!user.data) throw new Error('unreachable: enabled guarantees user');
    return getOrders(user.data.id, { signal });
  },
  enabled: !!user.data,
});
```

**Reviewed as.** R-WEB-26; snippet 7.

### 10.5 The mutation ghost

**Symptom.** Rename succeeds; navigating back shows the old name until a full reload.
**Why it fails.** The mutation's success path touches no cache, so the change exists on the server and nowhere in the UI until a coincidental refetch (R-WEB-22).

```ts
const rename = useMutation({ mutationFn: ({ id, name }: RenameArgs) => api.orders.rename(id, name) });
```

```ts
onSuccess: (updated) => {
  qc.setQueryData(orderKeys.detail(updated.id), updated);
  qc.invalidateQueries({ queryKey: orderKeys.lists() });
},
```

**Reviewed as.** R-WEB-22; sections 2.6-2.8.

### 10.6 The URL ghost

**Symptom.** Refresh resets every filter; support asks for "the link to what you see" and there is none.
**Why it fails.** View configuration lives in component state, so the view is unreproducible (LAW-WEB-07, R-WEB-16).

```tsx
const [filters, setFilters] = useState({ page: 1, status: 'open' }); // dies on refresh
```

```tsx
const filters = parseTableFilters(useSearchParams()[0]);           // URL is the state
const setPage = (page: number) => commit({ page }, 'push');        // grammar module (4.2)
```

**Reviewed as.** R-WEB-16, R-WEB-17; section 4.

### 10.7 The whole-store subscription

**Symptom.** A badge component re-renders when an unrelated upload progress bar moves.
**Why it fails.** Subscribing without a selector receives the whole store, so every `setState` re-renders every consumer (LAW-WEB-13).

```tsx
const store = useCartStore(); // whole-store subscription
return <span>{store.items.length}</span>;
```

```tsx
const itemCount = useCartStore((s) => s.items.reduce((n, i) => n + i.qty, 0));
return <span>{itemCount}</span>;
```

**Reviewed as.** R-WEB-12's placement plus 3.3's selector discipline.

### 10.8 Persisting everything

**Symptom.** A user reports seeing another account's data; the bundle of a second bug is a token in `localStorage`.
**Why it fails.** Persist middleware without an allowlist writes every field — cache copies and tokens included (R-WEB-13, and the XSS reading surface of 3.5).

```ts
persist(store, { name: 'app' }) // everything: cache, tokens, volatile flags
```

```ts
persist(store, {
  name: 'display-prefs.v2',
  version: 2,
  partialize: (s) => ({ density: s.density, sidebarWidth: s.sidebarWidth }), // allowlist
  migrate: (p, version) => migrateDisplayPrefs(p, version),
})
```

**Reviewed as.** 3.5's four persistence rules.

### 10.9 The optimistic lie

**Symptom.** The UI shows the rename; five seconds later it silently reverts. No message, no retry.
**Why it fails.** `onMutate` without snapshot-and-rollback ships an assertion the server may veto; the revert reads as a glitch (R-WEB-24).

```ts
onMutate: (name) => qc.setQueryData(orderKeys.detail(id), (old) => ({ ...old, name })),
```

```ts
onMutate: async (name) => {
  await qc.cancelQueries({ queryKey: key });
  const prev = qc.getQueryData<Order>(key);
  if (prev) qc.setQueryData(key, { ...prev, name });
  return { prev };
},
onError: (_e, _v, ctx) => { qc.setQueryData(key, ctx?.prev); toast.error('Rename failed'); },
onSettled: () => qc.invalidateQueries({ queryKey: key }),
```

**Reviewed as.** R-WEB-24; snippet 33.

### 10.10 The stored boolean mirror

**Symptom.** The save button stays disabled after undo; or it enables with an untouched form.
**Why it fails.** `isDirty` is stored state mutated beside the values; every mutation path that forgets it lies (R-WEB-18).

```ts
const [values, setValues] = useState(initial);
const [isDirty, setDirty] = useState(false);
onChange: (v) => { setValues(v); setDirty(true); } // reset and undo forget to un-dirty
```

```ts
const [values, setValues] = useState(initial);
const isDirty = values !== initial; // derived at render; cannot drift
```

**Reviewed as.** R-WEB-18; snippet 31.

## 11. Cross-references, reading paths, snippet index

### 11.1 Where this file sits

| This file's section | Laws | Rules | Workflows |
| --- | --- | --- | --- |
| 1. State taxonomy | LAW-WEB-01, 12, 13 | R-WEB-11..13, 16..18 | WF-WEB-04 |
| 2. TanStack Query | LAW-WEB-01, 02, 11 | R-WEB-19..26 | WF-WEB-02, WF-WEB-04 |
| 3. Zustand stores | LAW-WEB-12, 13 | R-WEB-11..14 | WF-WEB-02 |
| 4. URL as state | LAW-WEB-07, 11 | R-WEB-16, R-WEB-17 | WF-WEB-01, WF-WEB-04 |
| 5. RSC, Actions, SWR | LAW-WEB-01, 03, 06 | R-WEB-07, R-WEB-19 | WF-WEB-01, WF-WEB-08 |
| 6. Form state | LAW-WEB-14 | R-WEB-35..R-WEB-40 | WF-WEB-03 |
| 7. Errors and retries | LAW-WEB-02, 11 | R-WEB-25 | gate 3 (component gate) |
| 8. Sync patterns | LAW-WEB-02 | R-WEB-24 | WF-WEB-03 |
| 9. Decision tables | all above | all above | review reference |
| 10. Anti-patterns | all above | all above | review reference |

Reading paths: a feature author reads 1, then the workflow for the feature shape, then the relevant pattern section. A reviewer keeps 9 and 10 open. An onboarding reader starts at `../laws/web-architecture-laws.md` sections 2, 12, and 13, then reads this file start to finish.

### 11.2 Snippet index

| # | Snippet | Section |
| --- | --- | --- |
| 1 | The server-state read (four states) | 1.4 |
| 2 | Lifted selection with a derived value | 1.5 |
| 3 | URL-backed tab | 1.6 |
| 4 | A justified store (command palette) | 1.7 |
| 5 | The query key factory module | 2.1 |
| 6 | Stable serialization for object keys | 2.2 |
| 7 | Dependent query, gated and narrowed | 2.3 |
| 8 | Cursor-paginated infinite feed | 2.4 |
| 9 | Sequential mutation orchestration | 2.5 |
| 10 | Parallel orchestration with partial failure | 2.5 |
| 11 | Write-through detail, evict lists | 2.7 |
| 12 | Invalidation granularity ladder | 2.8 |
| 13 | Tenancy tuning and logout removal | 2.9 |
| 14 | Projection with select | 2.10 |
| 15 | Slices with colocated actions | 3.2 |
| 16 | Narrow and shallow selectors | 3.3 |
| 17 | Transient DOM-direct updates | 3.4 |
| 18 | Safe persisted preferences | 3.5 |
| 19 | Draft store with sync policy | 3.6 |
| 20 | The URL grammar module | 4.2 |
| 21 | App Router filter island + server page | 4.4 |
| 22 | React Router sortable header | 4.5 |
| 23 | Wizard steps as validated params | 4.6 |
| 24 | Server-fetched page with client island | 5.1 |
| 25 | Server Action with revalidate + form | 5.2 |
| 26 | SWR with a local patch | 5.3 |
| 27 | Uncontrolled form, native submission | 6.1 |
| 28 | Controlled field, touch-timed errors | 6.2 |
| 29 | Field array with stable keys | 6.3 |
| 30 | Debounced async validation, race-guarded | 6.4 |
| 31 | Derived dirty tracking, submit states | 6.5 |
| 32 | Fetch wrapper: classification + backoff | 7.2 |
| 33 | Three-part optimistic mutation | 8.1 |
| 34 | Minimal offline outbox | 8.2 |
| 35 | Version-guarded write with typed conflict | 8.3 |
| 36 | Four-state component test | 13.2 |
| 37 | Mutation cache-assertion test | 13.3 |
| 38 | Optimistic rollback test | 13.4 |
| 39 | Grammar round-trip and clamp test | 13.5 |

Sections 9 and 10 carry tables and fixed pairs rather than new snippets; the gallery pairs (10.1-10.10) each contain a bad shape and a fixed shape. Sections 12 to 14 add snippets 36 to 39: the testing harnesses for the four contracts of section 13.

### 11.3 Change notes

This reference evolves with the layers it complements. When a rule in `../rules/web-rule-catalog.md` changes, the section above that implements it changes in the same PR; the snippet index is the checklist for finding which sections implement which rules. New sections follow the file's own conventions: numbered, anchored, every snippet annotated with the law or rule it implements, no placeholders, and decision trees in pure ASCII.

## 12. Worked trace: a data table feature, end to end

This trace walks one feature — the orders table of section 1.8 — through the sequence WF-WEB-04 defines, naming the state decision at each step and the section of this file that owns the pattern. It is the connective tissue between the workflow (the order) and this reference (the patterns).

### 12.1 The feature contract

A filterable, sortable, paginated orders table for a tenant: status facet, free-text search, five page sizes, sortable columns, row selection with a preview pane, and a bulk tag action. Exit criteria come from the workflow: deep-link parity, four rendered states per data region, cache assertions for the mutation, and a clean throttled-network pass.

### 12.2 The state map, decided before any component

Every piece of state gets its one-sentence derivation before code; the map is the PR's "State placement" field.

| Piece | Decision | Derivation | Pattern |
| --- | --- | --- | --- |
| Orders page data | Query cache | server-owned; keyed by tenant + filters | 1.4, 2.1 |
| page, pageSize, sort, dir, status, q | URL | deep-linkable view config | 4.2, 4.4 |
| Row selection | Component | table + preview under one layout | 1.5 |
| Filter drawer open | Component | transient; nothing deep-links it | 1.3 Q3 |
| Bulk-tag mutation | Query mutation | one endpoint, partial failure possible | 2.5, snippet 10 |
| Tagged-order feedback | Optimistic | instant row badge, rollback on failure | 8.1 |
| Theme density | Store + persist | cross-route preference | 3.5 |
| Toast queue | Store | global writers, one portal reader | 1.7 |

The walk through the decision tree (1.3) is short because the questions are ordered: each piece stops at its first YES and never re-litigates. Two pieces earn the tie-breaks: the wizard-less table needs none, and the drawer fails the URL question honestly ("would a teammate paste a link to an open drawer?" — no).

### 12.3 Build order

1. **Grammar module first** (4.2): `table-filters.ts` with parse/serialize; hostile-input tests before any component consumes it. The server page and the client island both import it, so cold renders agree with warm ones.
2. **Server page** (5.1): the route reads `searchParams`, parses with the grammar, fetches server-side, renders the table and the filter island. The four states exist at the server boundary too: loading skeleton via the route's `loading.tsx`, error via `error.tsx`, empty via the table's empty branch.
3. **Filter island** (4.4): writes params with the commit policy — `replace` for the debounced search box, `push` for selects and page changes. Page resets on every filter patch.
4. **Table reads through the cache** (1.4): one `useQuery` per table region keyed by `orderKeys.list(tenantId, filters)`; skeleton shapes match final layout (LAW-WEB-10).
5. **Bulk tag mutation** (2.5, snippet 10): `Promise.allSettled` with a typed partial-failure error, one list invalidation on success.
6. **Optimistic badge** (8.1, snippet 33): per-row tag badge flips immediately, rolls back from the context snapshot, reconciles in `onSettled`.
7. **Store last** (3.5): only theme and toasts reach the store; nothing server-shaped ever enters it.

### 12.4 Verification, mapped to patterns

| Check | Pattern that makes it pass |
| --- | --- |
| Fresh-profile deep link renders the same view | grammar shared by server and island (4.4) |
| Throttled network: skeleton shape matches loaded layout | four states with layout-matching skeletons (1.4) |
| Forced 500: inline error with retry, one region only | error strategy (7.3), surfacing (7.4) |
| Bulk tag with 2 of 50 failing: 48 badges, honest toast | partial-failure orchestration (2.5) |
| Tag failure rolls back visibly | three-part optimism (8.1) |
| Back navigation after rename shows the new name | write-through + invalidation (2.7) |
| Logout as user A, login as user B: no A-data visible | identity-scoped removal (2.9) |
| Store holds no API-shaped field | placement discipline (1.2, 10.1) |

The verification pass is the component and performance gates (`../checklists/web-gate-checklists.md`) run against this feature: each row above is evidence the gate reviewer can check without re-deriving the decision.

## 13. Testing state and data patterns

State bugs are placement bugs, and placement has testable contracts: the grammar round-trips, the query renders four states, the mutation ends in a cache change, the store verbs validate input. These four contracts are the testing gate's substance for data-heavy features; the snippets below are the harness each one deserves.

### 13.1 What to test and what to leave alone

Test the contracts this file documents: parse/serialize round-trips, the four rendered states (R-WEB-25), the cache effect of every mutation (R-WEB-22's gate test), optimistic rollback (R-WEB-24's forced-failure test), and store actions as the store's public API. Leave alone: selector identity (an implementation detail), the internal order of cache events, and snapshot tests of whole component trees — they pin implementation and rot on every refactor. Network is mocked at the protocol boundary (MSW), never by monkey-patching fetch inside a component.

Test files live beside the modules they contract with: grammar tests next to the grammar module, store tests next to the store, component tests in the component's folder — the gate review reads them as part of the feature diff.

### 13.2 The four-state contract

**Annotated snippet 36 - a query component renders all four states.**

```tsx
test('orders table renders the four states', async () => {
  server.use(http.get('/api/orders', () => HttpResponse.json({ items: [], total: 0 })));

  render(<OrdersTable tenantId="t1" />);
  expect(await screen.findByText('No orders yet')).toBeVisible();      // empty

  server.use(http.get('/api/orders', () => HttpResponse.json({ items: [orderFixture] })));
  rerender(<OrdersTable tenantId="t1" />);
  expect(await screen.findByRole('table')).toBeVisible();              // success

  server.use(http.get('/api/orders', () => new HttpResponse(null, { status: 503 })));
  rerender(<OrdersTable tenantId="t1" />);
  expect(await screen.findByRole('button', { name: /retry/i })).toBeEnabled(); // error
});
```

Why: the empty state is asserted as its own branch, distinct from loading — the conflation R-WEB-25 exists to kill. MSW handlers are swapped per state, so the component experiences real protocol shapes (JSON bodies, status codes) rather than mocked hooks. The pending state needs no swap: the first render before resolution is the skeleton assertion.

### 13.3 The cache contract for mutations

**Annotated snippet 37 - a mutation ends in the cache change it claims (R-WEB-22 gate).**

```ts
test('rename writes the detail entry and evicts lists', async () => {
  server.use(http.put('/api/orders/:id', () => HttpResponse.json({ ...orderFixture, name: 'New' })));
  server.use(http.get('/api/orders', () => HttpResponse.json({ items: [orderFixture] })));

  const qc = new QueryClient();
  render(<MutationsProvider qc={qc}><RenameControl id={orderFixture.id} /></MutationsProvider>);

  await userEvent.click(screen.getByRole('button', { name: 'Rename' }));

  expect(qc.getQueryData(orderKeys.detail(orderFixture.id)).name).toBe('New');   // write-through
  expect(qc.getQueryState(orderKeys.list('t1', DEFAULT_FILTERS))?.isInvalidated).toBe(true); // evict
});
```

Why: the test names the affected key families explicitly — the same families the review reads in `onSuccess`. If the mutation's cache work changes, this test fails first, which is exactly its job: R-WEB-22's verification ("the testing gate requires a cache assertion test") is this snippet.

### 13.4 The optimism contract

**Annotated snippet 38 - forced failure restores the cache and tells the user (R-WEB-24 gate).**

```ts
test('optimistic rename rolls back with visible feedback on failure', async () => {
  server.use(http.put('/api/orders/:id', () => new HttpResponse(null, { status: 403 })));
  const qc = new QueryClient();
  qc.setQueryData(orderKeys.detail(orderFixture.id), orderFixture);

  render(<RenameControl id={orderFixture.id} qc={qc} />);
  await userEvent.type(screen.getByLabelText('Name'), 'X'); // triggers optimistic write
  await userEvent.click(screen.getByRole('button', { name: 'Save' }));

  expect(qc.getQueryData(orderKeys.detail(orderFixture.id)).name).toBe(orderFixture.name);
  expect(await screen.findByRole('alert')).toHaveTextContent(/failed/i);
});
```

Why: the test forces the API failure and asserts both halves of R-WEB-24 — the cache restored to the snapshot and a user-visible error. The optimistic write is visible mid-flight by construction (the controlled input applies it immediately), so no intermediate assertion is needed; the end state is the contract.

### 13.5 The grammar contract

**Annotated snippet 39 - the URL grammar round-trips and clamps hostile input.**

```ts
test('table filters round-trip and clamp', () => {
  const f: TableFilters = { page: 3, pageSize: 50, sort: 'total', dir: 'asc', status: 'open', q: 'voyage' };
  expect(parseTableFilters(serializeTableFilters(f))).toEqual(f);       // round-trip

  expect(parseTableFilters(new URLSearchParams('page=99999999'))).toMatchObject({ page: 10_000 });
  expect(parseTableFilters(new URLSearchParams('status=DROP TABLE'))).toMatchObject({ status: 'all' });
  expect(parseTableFilters(new URLSearchParams('sort=nope'))).toMatchObject({ sort: 'created' });
  expect(serializeTableFilters(DEFAULT_FILTERS).toString()).toBe('');   // canonical: defaults omitted
});
```

Why: the round-trip property is the grammar's whole promise — anything it serializes, it parses back identically — and the hostile cases are the deep-link surface: a hand-edited URL must degrade to defaults, never crash or fetch unbounded. The canonical assertion (`defaults omitted`) pins the contract that analytics and cache keys rely on. The same shape tests the store: call the action, assert the state — no component needed, because 3.2 colocated the verbs.

## 14. Adopting these patterns in an existing codebase

A codebase with two years of `useEffect` fetches and one god store adopts this file in five moves, ordered by payoff per unit of risk. Each move is independently shippable and reversible.

1. **Route new code through the data layer.** New reads use query hooks with factories; new mutations end in cache work. Nothing is migrated yet — the floor rises under old code. Verify: no new `useEffect(fetch)` in review (R-WEB-19).
2. **Diet the store.** Delete store fields that mirror API responses, replacing each consumer with the query hook; the sync-policy comment pattern (3.6) covers what genuinely remains. Verify: `store` fields with API-shaped types trend to zero.
3. **Move view config to the URL**, one table at a time, using the grammar module (4.2). Each table's deep-link walk is its acceptance test. Verify: every filter survives a fresh-profile paste.
4. **Normalize forms** to the controlled/uncontrolled split (6.1) and touch-timed errors (6.2) as forms are touched, not big-bang. Verify: no stored `isDirty`, errors announce (R-WEB-38).
5. **Adopt sync patterns** only where the product needs them: optimistic updates where latency is felt, the outbox where offline is real. Both ship with their gate tests (13.3, 13.4).

The sequencing rule: the data layer comes first because every later move consumes it — URL grammar pairs with queries for the fetch, store diets redirect consumers to hooks, optimistic updates are mutations in disguise. Adopting in any other order breeds interim states that look like the anti-pattern gallery (section 10) and are.

Reversal is part of each move: any step can be reverted independently because it changes one layer and its consumers, never two layers at once. The end state is the one section 1 promises — every piece of state in the home its readers and writers chose for it.
