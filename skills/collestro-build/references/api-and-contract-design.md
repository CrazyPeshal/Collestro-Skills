# API and Contract Design

Deep reference for designing, exposing, and evolving HTTP APIs and their contracts. Part of
`collestro-build`; it complements the API Design skill card in
[rules/backend-and-api-skills.md](../rules/backend-and-api-skills.md) (SK-47), which holds the
activation rules, the workflow, and framework notes. That file says when to apply API design
discipline and what the standards are; this file holds the decisions themselves: how to model
resources, how to version, how to paginate, how to define errors, how to keep a contract
compatible while it changes, and how to prove the contract still holds with tests.

Relationships to the rest of the skill, stated once so nothing is restated twice:

- The rules that govern boundaries and error mapping live in
  [rules/build-rule-catalog.md](../rules/build-rule-catalog.md): R-BLD-23 (validate at the
  boundary) and R-BLD-24 (map failures to the error contract) are the MUSTs behind sections 4
  and 5 here; this file shows how to design the contract those rules assume.
- The request and response shapes for validation, typed errors, idempotency keys, and
  pagination already exist as annotated BAD/GOOD pairs in
  [examples/annotated-code-examples.md](../examples/annotated-code-examples.md) topics 1-4.
  This file does not repeat them; it goes one level wider (versioning, rate limiting, ETags,
  deprecation) and one level deeper (the full error model, the compatibility matrix).
- The test shapes that verify a contract live in
  [references/testing.md](../references/testing.md), Pattern B (API endpoint) and Pattern C
  (schema contract tests); section 9 of this file is the discipline that keeps those tests
  pointed at a written contract instead of at the code.
- The step-by-step procedure for building an endpoint is workflow 1 in
  [workflows/implementation-workflows.md](../workflows/implementation-workflows.md); read this
  file when that workflow says "define the contract" and you need the trade-offs, not just
  the steps.
- Structural changes to an API's implementation, without changing its wire contract, are
  refactoring cases in
  [examples/refactoring-case-library.md](../examples/refactoring-case-library.md); case 12
  there is a strangler-fig migration of a legacy endpoint, which is the implementation-side
  twin of section 11 here.

Conventions in every example below: base URL `https://api.example.com`, JSON bodies, opaque
string ids (`ord_9f3k2`), ISO 8601 UTC timestamps. The base URL, the auth scheme, and the
transport are project decisions, not design rules, and are out of scope.

## Table of contents

- [How to use this file](#how-to-use-this-file)
- [1. Resource modeling and URL design](#1-resource-modeling-and-url-design)
- [2. Versioning strategies](#2-versioning-strategies)
- [3. Pagination](#3-pagination)
- [4. Filtering, sorting, and search](#4-filtering-sorting-and-search)
- [5. Error contracts](#5-error-contracts)
- [6. Idempotency keys and safe retries](#6-idempotency-keys-and-safe-retries)
- [7. Rate limiting](#7-rate-limiting)
- [8. Consistency and concurrency: ETags](#8-consistency-and-concurrency-etags)
- [9. Contract testing and OpenAPI discipline](#9-contract-testing-and-openapi-discipline)
- [10. Backward compatibility rules](#10-backward-compatibility-rules)
- [11. Deprecation policy and sunset](#11-deprecation-policy-and-sunset)
- [12. Twenty-five annotated request and response examples](#12-twenty-five-annotated-request-and-response-examples)
- [Appendix A: Decision table index](#appendix-a-decision-table-index)
- [Appendix B: Compatibility quick reference](#appendix-b-compatibility-quick-reference)
- [Appendix C: API change review checklist](#appendix-c-api-change-review-checklist)
- [Appendix D: Cross-references and maintenance](#appendix-d-cross-references-and-maintenance)
- [Appendix E: A worked design end to end](#appendix-e-a-worked-design-end-to-end)
- [Appendix F: Webhook and event contracts](#appendix-f-webhook-and-event-contracts)
- [Appendix G: Glossary](#appendix-g-glossary)
- [Appendix H: A worked review pass on a contract change](#appendix-h-a-worked-review-pass-on-a-contract-change)
- [Appendix I: Frequent objections](#appendix-i-frequent-objections)
- [Appendix J: One-page summary](#appendix-j-one-page-summary)

## How to use this file

- **Designing a new endpoint or resource.** Sections 1, 3, 4, 5, and 6 are the minimum; run
  the result through the Gate C items in
  [checklists/implementation-gates.md](../checklists/implementation-gates.md).
- **About to change a published contract.** Sections 10 and 11 first, then Appendix C as the
  review checklist. If the change is breaking, it needs a version decision from section 2.
- **A client team reports a break or a confusing response.** Section 5 (error contracts) and
  section 12 (annotated examples) to compare the observed shape against the agreed one.
- **Choosing infrastructure-adjacent behavior** (pagination kind, concurrency control, rate
  limit headers): the decision tables in sections 3, 7, and 8; Appendix A indexes them.
- **Nobody should read this file end to end in one pass.** It is a reference; jump to the
  section named by the change in front of you.

---

## 1. Resource modeling and URL design

The URL is the first part of the contract a consumer learns, and the most expensive part to
change after clients exist. Two rules drive everything in this section: URLs name things the
domain owns, not screens the UI happens to need; and the URL grammar is consistent enough
that a consumer who has seen two endpoints can predict the third.

### 1.1 Model nouns from the domain, not from the UI

Work from the domain's nouns and their lifecycles, not from screens or forms. Tests for
whether something deserves to be a resource:

1. **Identity.** The thing has an identity that outlives any single request. A "checkout
   session" that must be resumed tomorrow is a resource; the act of checking out is not.
2. **Multiple operations.** You can name at least two sensible operations on it beyond read
   (update, cancel, list children). A value with exactly one reader and no lifecycle is a
   field on another resource, not a resource of its own.
3. **Someone would link to it.** If no consumer would ever bookmark, email, or reference the
   thing by identity, it probably does not need a URL.

Screens are not resources. `GET /dashboard` is a UI concern; the data behind it is usually
several existing resources (`/orders?status=open`, `/customers/{id}`), plus a composition
problem the client can own.

### 1.2 The URL grammar

The canonical shapes, in the order they should occur to you:

```
GET    /orders                        collection: list (paginated, filtered)
POST   /orders                        collection: create
GET    /orders/{id}                   instance: read one
PUT    /orders/{id}                   instance: full replace (rare; see 1.6)
PATCH  /orders/{id}                   instance: partial update
DELETE /orders/{id}                   instance: remove
GET    /orders/{id}/items             nested collection: the items of one order
GET    /orders/{id}/items/{itemId}    nested instance
POST   /orders/{id}/cancellation      action sub-resource: a state transition
GET    /orders/{id}/refunds           action-created child collection
```

Rules the grammar follows:

- Collection names are plural nouns; instance paths append an opaque id.
- Nesting is at most two levels. Deeper chains (`/customers/{id}/orders/{oid}/items/{iid}`)
  couple the parent ids into every URL and usually mean the child has its own top-level
  collection: `/orders/{oid}/items` once you know the order id.
- Ids in URLs are opaque. Consumers never parse them for meaning; if a segment carries
  meaning, it is a segment, not part of the id.

### 1.3 Naming rules

- **kebab-case for multi-word segments:** `/price-lists/{id}/entries`, never
  `/priceLists/{id}` or `/price_lists/{id}`. Pick one and enforce it in the spec linter
  (section 9).
- **No verbs**, with one exception: the action sub-resource (1.4). "Verbs" includes disguised
  ones: `/order-creation`, `/do-refund`, `/orderManager`.
- **No file extensions** (`.json`, `.do`, `.php`) and no trailing slashes; both are noise the
  linter strips.
- **Consistent id placeholders in documentation.** If the docs show `{id}` for one resource
  and `{uuid}` for another, consumers write two interpolation helpers. The placeholder is
  always `{id}`; the parameter's meaning comes from the path.

### 1.4 Actions and non-CRUD operations

Real domains have operations that are not create-read-update-delete: cancel, refund, activate,
verify, pause. Two patterns cover nearly all of them:

| Pattern | Shape | Use when | Returns |
|---|---|---|---|
| State-field update | `PATCH /orders/{id}` with `{"status": "cancelled"}` | The transition is trivial, has no side effects beyond the field, and the server validates the transition. | 200 with the updated representation |
| Action sub-resource | `POST /orders/{id}/cancellation` | The transition has its own inputs (reason code), side effects (notify warehouse), or creates something (a refund record). | 201 + `Location` when it creates a resource; 200 with a representation when it only transforms; 202 when it queues work |

Prefer the action sub-resource when any of these hold: the operation needs a body (you cannot
send one with DELETE), the operation is not idempotent by itself (a refund charges money), or
you will later need to list the results of the operation (`GET /orders/{id}/refunds`).

A poor but common third pattern is overloading a field to carry an instruction
(`{"action": "cancel"}` on PUT). It converts a type-checked field into a command channel and
makes every update handler a switch statement; do not introduce it, and migrate it out when
touched (case 2 in
[examples/refactoring-case-library.md](../examples/refactoring-case-library.md) is the same
disease inside a codebase).

### 1.5 Relationships: sub-path or top-level collection

Two defensible shapes exist for "the orders of customer 42":

| Shape | Reads as | Choose when |
|---|---|---|
| `GET /customers/{id}/orders` | composition: this customer's orders | The relationship is the primary access path (account pages). |
| `GET /orders?customer_id=cus_42` | query: orders, filtered by customer | Consumers combine filters (`status`, `created_after`) freely; one canonical listing endpoint. |

The working default is the filtered top-level collection, with the sub-path kept for the one
or two relationships consumers genuinely navigate through the parent. Offering both is fine;
offering both with different pagination or filter semantics is not. Whatever differs between
the two shapes will be reported as a bug, because consumers will use them interchangeably.

### 1.6 What is not a resource

- **Pure calculations** with rich input do not fit a query string. Make them a POST with a
  documented, non-mutating contract: `POST /orders/search` (the query is too rich for GET),
  `POST /shipping/quote` (a calculation, creates nothing). Document explicitly that POST
  here is safe and uncacheable-by-default, and never let such an endpoint mutate state
  without also being reachable as a real resource operation.
- **Batch screens** (`/getDashboardData`) are aggregations; expose the underlying resources
  and let the client compose, or design an explicit read-model endpoint with a name from the
  domain (`GET /accounts/{id}/statement`), not from the screen.
- **Sessions of work that must be resumable** are resources (`/import-batches/{id}` with a
  status field), which is what makes retry and audit possible (section 6).

### 1.7 Good and bad URL pairs

| Bad | Good | Why |
|---|---|---|
| `POST /createOrder` | `POST /orders` | The method is the verb; the URL is the noun. |
| `GET /getOrders?userId=cus_42` | `GET /orders?customer_id=cus_42` | No verbs; ids are opaque; param names are consistent. |
| `GET /orders/ord_9f3k2/items/itm_88/list` | `GET /orders/ord_9f3k2/items` | A collection is already a list; `/list` is a verb. |
| `POST /orders/ord_9f3k2/cancelOrder` | `POST /orders/ord_9f3k2/cancellation` | Action sub-resources are nouns; the result may need its own identity. |
| `GET /users/cus_42/orders/ord_9f3k2/items/itm_88` | `GET /orders/ord_9f3k2/items/itm_88` | Two levels of nesting maximum; the item is reachable through its owner. |
| `GET /orders.json` | `GET /orders` with `Accept: application/json` | Content negotiation belongs in headers. |
| `PUT /orders/ord_9f3k2?state=cancelled` | `POST /orders/ord_9f3k2/cancellation` | State transitions are not query strings on a replace. |

### 1.8 Edge cases

- **Singletons:** a resource with at most one instance per tenant has no id segment
  (`GET /settings/shipping`). Keep it rare; a singleton often hides a mis-modeled collection
  where the key is a type ("shipping" is one of several config domains).
- **Composite keys:** encode them as one opaque id issued by the server. Do not make clients
  assemble `?region=eu&sku=A-1002` into a pseudo-URL; issue `pri_eu_a1002`.
- **Multi-tenancy:** tenant identity belongs in the auth token, not the URL, unless tenants
  are first-class navigable entities (`/tenants/{id}/...` for admin tooling).
- **Trailing slashes and casing:** the linter rejects `/orders/` and `/Orders`; redirects
  cost a round trip and normalize nothing.

---

## 2. Versioning strategies

Versioning exists because a contract change can be breaking (section 10 defines which
changes those are), and a breaking change must not reach a client that did not opt in. The
version is therefore part of the contract's identity, and the strategy is mostly about where
the version lives and what a client must do to upgrade.

### 2.1 What has to version, and what does not

Version the wire contract: resource shapes, field semantics, error codes, and the meaning of
a status. Do not version:

- Bug fixes that restore documented behavior (the documentation was the contract).
- Additive changes that section 10 classifies as safe.
- Internal implementation details a client cannot observe (Hyrum's Law cuts the other way:
  if clients have learned to depend on something undocumented, it has become observable, and
  therefore contract; see [laws/engineering-laws.md](../laws/engineering-laws.md)).

### 2.2 URL path versioning: `/v1/orders`

The version is a path segment; `https://api.example.com/v1/orders` and `/v2/orders` coexist
as separate route trees.

| For | Against |
|---|---|
| Visible, copyable, loggable in every URL | Version is attached to the resource, not the representation |
| Trivially routable; two versions can run on different codebases | Tempts per-endpoint versions (`/v2/orders`, `/v1/customers`) unless linted |
| Easy browser/curl exploration, no header knowledge | Deep links and stored URLs pin a version; sunsetting means touching every client's base URL or accepting path rewrites |

Migration notes. Run the two route trees off one domain layer (case 12 in
[examples/refactoring-case-library.md](../examples/refactoring-case-library.md) shows the
structure). Mount v2 as a copy-on-write: new code for changed resources, delegation for
unchanged ones. Lint the spec so every path carries a version segment; a stray unversioned
route is a defect. Announce sunset dates per major version (section 11); a path version is
the easiest kind to sunset because the old tree can be taken down whole.

### 2.3 Custom header versioning: `X-API-Version: 2`

The URL stays stable; a header selects the version. Missing header usually means "latest" or
"v1", and that default is the first contract decision to document.

| For | Against |
|---|---|
| URLs stay clean and stable; bookmarks never pin a version | Invisible: not in the URL, so logs and bug reports must include headers |
| One base URL; per-request opt-in | Caches must vary on the header (`Vary: X-API-Version`) or will serve the wrong representation |
| | "Latest" default silently breaks clients that never send the header |

Migration notes. Treat "no header" as its own documented version, never as "whatever is
current"; otherwise every new release is a breaking change for lazy clients. Add the header
to the spec as a parameter on every operation so generated clients and contract tests carry
it. Sunset by responding to a declared-but-unsupported version with 400 and a problem
document naming the valid values (section 5), because there is no old route tree to keep
running.

### 2.4 Media-type versioning: `Accept: application/vnd.example.orders.v2+json`

The version lives in the media type, and content negotiation selects it. This is the most
HTTP-native strategy and the one few teams regret choosing and several teams regret
operating.

| For | Against |
|---|---|
| Versions the representation, which is what actually changed | Hardest to use: clients must build media types correctly; proxies must forward `Accept` |
| Negotiation is standard HTTP; `406 Not Acceptable` is defined behavior | Weak client and gateway support; debugging requires header visibility |
| Coexists with format negotiation (JSON vs CSV) in one mechanism | Vendor prefix discipline needed, or media types sprawl |

Migration notes. Publish the exact media-type strings in the spec's `content` blocks and in
the changelog; a typo'd media type must fail loudly with 406 and a problem document listing
supported types, never fall back to a default. Keep a table of media type to behavior
version in one place, generated from the spec. Sunset with `406` plus `Deprecation` and
`Sunset` headers on the old type (section 11).

### 2.5 Query-parameter versioning: `/orders?version=2`

Documented here to argue against it. The version pollutes every URL and every cache key,
filters and pagination must reserve the name, and links inside responses (which section 3
cursors produce) must remember to propagate it. It combines the cache problems of header
versioning with the URL-pinning problems of path versioning and adds none of their clarity.
If you inherit one, migrate to path or media-type versioning before the next breaking change,
not after.

### 2.6 Choosing: a decision table

| Situation | Default choice | Reason |
|---|---|---|
| Public API, many third-party clients, varied tooling | URL path (`/v1/`) | Visible, copyable, forgiving; the ecosystem expects it |
| Partner API behind agreed integration windows | Media type | Precise, negotiated, and the partners can absorb the tooling cost |
| Internal service-to-service, both ends owned by you | URL path, coarse versions | Simplicity; you control both upgrade sides |
| Mobile app backends with forced app updates | URL path plus minimum-version enforcement (section 11) | Version and app release train move together |
| Adding a second representation of the same resource (JSON and CSV) | Media type negotiation | This is content negotiation, not versioning; use the same mechanism |

One version strategy per API surface. An API that versions in the path for some resources
and headers for others doubles every downstream decision (caching, testing, sunsetting) for
no benefit.

### 2.7 Migration notes common to all strategies

1. **Freeze before you fork.** Decide the v2 shape from the compatibility rules in section
   10 first; forking an undecided contract forks the arguments too.
2. **One domain layer, two wire adapters.** The version boundary is a translation layer;
   duplicating business logic per version guarantees divergence (R-BLD-44).
3. **Contract tests per version, from one spec each.** Both versions' specs are linted and
   tested in CI (section 9); a change to shared code that alters v1 output must go red.
4. **Version clock starts at announcement, not at release.** The sunset clock for v1 starts
   when the deprecation is announced (section 11), and the window is measured in the
   audience's release cadence, not yours.
5. **Errors version too.** An error code added in v2 must not silently replace one v1
   clients match on; the error contract (section 5) is versioned with everything else.

---

## 3. Pagination

Every list endpoint is paginated from its first commit, whether the first consumer needs it
or not; retrofitting pagination changes the response shape, which is a breaking change
(section 10). The design decision is which pagination family to use, and it is decided by
the data's movement and the consumer's needs, not by preference.

### 3.1 The two families

- **Offset pagination** (`?page=2&per_page=50`): the server skips N rows and returns the
  next M. Simple, random-accessible, and wrong under concurrent writes.
- **Cursor pagination** (`?cursor=cur_9w2&limit=50`): the server continues after a
  position marker taken from the last row of the previous page. Stable under writes, but
  only traverses in the sort order the cursor encodes.

### 3.2 Offset pagination, annotated

Request:

```
GET /v1/orders?page=3&per_page=50
```

Response:

```
200 OK
{
  "data": [
    {"id": "ord_a81", "total": 4200, "created_at": "2025-04-11T09:30:00Z"},
    {"id": "ord_a82", "total": 1500, "created_at": "2025-04-11T09:32:00Z"}
  ],
  "page": 3,
  "per_page": 50,
  "total_count": 231,
  "total_pages": 5
}
```

- `per_page` has a server cap (here 100); requesting more is clamped, not honored, and the
  clamp is visible in the response's echoed `per_page`.
- `total_count` is expensive on large tables (a full count) and is a lie under concurrent
  writes; include it only when someone actually renders "page 4 of 5".
- Page numbers are addresses, which is the feature (jump to page 3) and the bug (see 3.5).

### 3.3 Cursor pagination, annotated

Request:

```
GET /v1/orders?limit=50
GET /v1/orders?limit=50&cursor=cur_ord_a82_2025-04-11T09-32-00Z
```

Response:

```
200 OK
{
  "data": [
    {"id": "ord_a81", "total": 4200, "created_at": "2025-04-11T09:30:00Z"},
    {"id": "ord_a82", "total": 1500, "created_at": "2025-04-11T09:32:00Z"}
  ],
  "next_cursor": "cur_ord_a82_2025-04-11T09-32-00Z",
  "has_more": true
}
```

- The cursor is **opaque**: consumers store and echo it, never parse or construct it. Its
  contents (sort keys of the last row) are the server's business, and changing the cursor
  format is not a breaking change in the way a field rename is - though published clients
  that persisted cursors longer than the server honors them will get 400, which is why the
  cursor TTL is documented.
- `next_cursor` is present when there is another page; absent or `null` at the end. Clients
  loop on its presence. `has_more` is a convenience; if you include both, they must agree,
  and the contract test asserts that.
- The cursor encodes the **full sort key** including the tie-breaker (3.4). A cursor over a
  non-unique sort silently skips or duplicates rows at the boundary.

### 3.4 The stable sort requirement

Cursor pagination only works over a total order. The sort must be unique as a composite:
`created_at DESC, id DESC`. Two orders created in the same second are distinguished by id,
so the keyset scan resumes exactly. The tie-breaker column should be the primary key; it is
already indexed with the rest of the query in most schemas.

If the consumer picks the sort (`?sort=-total`), the server builds the cursor from that
sort's columns plus the tie-breaker, and rejects sorts it cannot index. A cursor that
traverses an unindexed sort is a full-table scan per page.

### 3.5 Offset's failure mode, concretely

With `per_page=50` and one new order inserted per request: page 2's first row was page 1's
51st row; after one insert it is page 1's 52nd. The consumer sees row 51 **again** on page 2
- a duplicate - and loses one row off the end. Deletes shift the opposite way. Under steady
writes, offset pages both duplicate and skip, and no client-side dedup fixes the skips.
This is why the decision table below is the load-bearing part of this section.

### 3.6 Decision table

| Situation | Choose | Why |
|---|---|---|
| Admin tables, small datasets, jump-to-page needed | Offset | Random access is the requirement; drift is tolerable and totals are cheap |
| Feeds, activity streams, sync endpoints | Cursor | Writes never stop; duplicates and skips are unacceptable |
| Export or batch job over a whole table | Cursor (keyset) | Deep offset scans are quadratic; keyset is linear |
| Consumer needs "total pages" UI on a large, busy table | Offset + a documented stale-tolerance, or re-model | A precise total on a busy table is unobtainable; state the staleness or drop the total |
| Sort chosen per request by the consumer, over indexed columns | Cursor over that sort | Cursor content is derived from the sort; reject unindexed sorts |
| Offline-capable mobile sync | Cursor, updated_at-based | The cursor doubles as a delta marker |

Both kinds may coexist across endpoints; one endpoint answering both families is a defect
(its two response shapes will be reported as a bug, per 1.5's rule).

### 3.7 Pitfalls and edge cases

- **Limits are capped server-side.** `limit=100000` is clamped to the cap and the echo
  shows it. An uncapped limit is one request from a memory incident.
- **Empty second page.** Offset beyond the end returns `data: []` with 200, not 404. The
  page exists; it is empty. Same for cursor traversal past the end: `has_more: false`.
- **Cursors expire.** A consumer resuming a week-old cursor gets 400 with a code like
  `CURSOR_EXPIRED` and instructions to restart from the first page. Documented TTL, stated
  in the section 5 error envelope.
- **Deletion in the middle.** Keyset traversal skips nothing when rows are deleted (the
  cursor marks a position, not an offset); this is a cursor advantage worth stating in the
  endpoint's docs, because consumers migrating from offset will ask.
- **Counting cost.** If `total_count` is required by a stakeholder but the table is large,
  return an estimate and mark it (`"total_count_approx": true`) rather than paying for a
  exact count per request. An exact count endpoint (`GET /orders/count`) can cache.
- The GOOD/BAD code pair for offset vs cursor lives in topic 4 of
  [examples/annotated-code-examples.md](../examples/annotated-code-examples.md); this
  section is the selection logic behind it.

---

## 4. Filtering, sorting, and search

List endpoints need a small, predictable query grammar. The grammar is part of the
contract: once a client builds a query string, every parameter name and value format is
frozen.

### 4.1 Reserved parameters

Every list endpoint honors the same reserved names, and no endpoint redefines them:

| Parameter | Meaning | Example |
|---|---|---|
| `page`, `per_page` | Offset paging (section 3) | `?page=2&per_page=50` |
| `cursor`, `limit` | Cursor paging (section 3) | `?cursor=cur_a1&limit=50` |
| `sort` | Order, comma-separated, `-` prefix for descending | `?sort=-created_at,id` |
| `fields` | Sparse fieldset: which fields to return | `?fields=id,total,status` |
| `include` | Related resources to embed | `?include=customer` |
| `q` | Free-text query (only where documented) | `?q=annual report` |
| `created_after` / `created_before`, `updated_after` / `updated_before` | Standard time range filters | `?created_after=2025-04-01T00:00:00Z` |

Redefining a reserved name on one endpoint (`page` meaning "page size" on `/reports`) is a
cross-endpoint defect; the linter in section 9 flags reserved-name collisions.

### 4.2 Filter grammar

- **Exact match:** `?status=placed`. The value set is documented (it is the resource's
  enumerated fields).
- **Multiple values:** repeated parameters, not comma-joined strings:
  `?status=placed&status=held`. Comma-joining forces escaping decisions on values that
  contain commas and is ambiguous to parse.
- **Ranges:** for the standard time fields, the `*_after` / `*_before` pairs from 4.1.
  For other numeric fields, `?total_min=1000&total_max=5000`. Both bounds are inclusive;
  say so in the docs, because clients writing range checks will otherwise be off by one.
- **Negation and OR:** do not build a query mini-language (`status!=x`, `OR` keywords).
  When a filter need outgrows the grammar, add a named, documented view
  (`GET /orders?view=attention_required`) or the POST search endpoint from 1.6. A
  JSON-in-query-string filter (`?filter={"status":{"in":["placed"]}}`) is the smell that
  the endpoint needs `/orders/search`; it is unlintable, unloggable, and uncacheable.
- **Unknown filter parameters:** rejected with 400 and a problem document naming the
  unknown parameter (section 5). Silent ignoring is the contract bug that turns "add a
  filter the server ignores" into "the client believes it filtered".

### 4.3 Sorting grammar

`?sort=-created_at,id`: comma-separated field names, `-` prefix for descending, ascending by
default. Multi-word fields use the API's field names (snake_case in JSON bodies, the same
names in `sort` and `fields`), not database column names - the wire contract does not leak
schema. Sorting by an unlisted field is a 400, not a silent default sort; the valid sort
fields are documented per endpoint because each one must be indexed (3.4).

### 4.4 Free-text search

`?q=` is reserved for full-text search over documented fields, with documented ranking
("most recent first, then relevance"). Search that returns cross-resource results
("everything mentioning 'annual report'") is its own endpoint (`GET /search?q=...`) with its
own result union type, not a `q` bolted onto `/orders`. A search endpoint returns the same
pagination envelope as everything else; ranking does not excuse it from cursors.

### 4.5 Field selection and expansions

- `?fields=id,total,status` returns only the named fields; unknown names are 400. This is
  the cheap answer to "the list response is too big" and costs a filter on the serializer.
- `?include=customer` embeds the named relationship. Embedded resources use the same shape
  as their own endpoints, and `include` values are documented per endpoint (each is an N+1
  risk; see topic 5 of
  [examples/annotated-code-examples.md](../examples/annotated-code-examples.md)). Deep
  chains (`include=customer.organization`) require an explicit allow-list per level.
- `fields` and `include` compose: `?include=customer&fields=id,total,customer.name`.

### 4.6 Good and bad query pairs

| Bad | Good | Why |
|---|---|---|
| `?Status=Placed&STATUS=held` | `?status=placed&status=held` | Case-insensitive parameter soup is undocumented behavior; fix the grammar, not the clients. |
| `?sort=created_at&dir=desc` | `?sort=-created_at` | One parameter carries the whole order; two invite contradictions. |
| `?filter={"total":{"gt":100}}` | `?total_min=100` or `POST /orders/search` | JSON in a query string is unlintable and uncacheable; pick the grammar or the endpoint. |
| `?q=` silently ignored on `/customers` | 400 with `UNSUPPORTED_PARAMETER` | Ignored filters lie to clients. |
| `?limit=0` returns everything | `?limit=0` is 400; everything is an export job | "Zero means all" is how incidents start. |
| `?include=*` | `?include=customer,items` with per-endpoint allow-list | Wildcard includes are unbounded N+1 queries. |

---

## 5. Error contracts

An error contract is the part of the API clients cannot develop against by trying the happy
path; they meet it on their worst day. It therefore has to be designed, written down, and
tested like every other part of the contract. The MUSTs are R-BLD-24 in
[rules/build-rule-catalog.md](../rules/build-rule-catalog.md); this section defines the
contract itself. The annotated BAD/GOOD pair for a validation error lives in topic 1 of
[examples/annotated-code-examples.md](../examples/annotated-code-examples.md).

### 5.1 One envelope, everywhere

Every non-2xx response body has the same shape, a problem+json-style document (RFC 9457
 vocabulary with extension members):

```json
{
  "type": "https://api.example.com/errors/validation-failed",
  "title": "Request validation failed",
  "status": 400,
  "code": "VALIDATION_FAILED",
  "detail": "Two fields were rejected.",
  "instance": "/v1/orders",
  "request_id": "req_01HZX8K4",
  "errors": [
    {
      "field": "customer_id",
      "code": "NOT_FOUND",
      "message": "No customer with id cus_777 exists.",
      "rejected": "cus_777"
    },
    {
      "field": "items[2].quantity",
      "code": "OUT_OF_RANGE",
      "message": "Quantity must be between 1 and 999.",
      "rejected": 0,
      "constraint": {"min": 1, "max": 999}
    }
  ]
}
```

The envelope is registered once in the spec (section 9) as a component schema; every error
response references it. Per-endpoint error shapes are prohibited by R-BLD-24 and are the
single most common cause of unusable client error handling.

### 5.2 Envelope fields

| Field | Required | Meaning | Stability |
|---|---|---|---|
| `type` | yes | URI identifying the error kind; resolves to human documentation | Stable for the life of the code |
| `title` | yes | Short human summary; equals the HTTP reason phrase class | May be reworded; clients must not match on it |
| `status` | yes | Echoes the HTTP status code | Derived from the response, not an independent field |
| `code` | yes | Stable machine-readable code, `UPPER_SNAKE_CASE` (5.3) | Clients match on this |
| `detail` | yes | One-sentence human explanation, safe to display | Not for matching |
| `instance` | yes | The request path that failed | Diagnostic |
| `request_id` | yes | Correlation id, logged server-side (topic 10 of the annotated examples) | Diagnostic; support asks for it |
| `errors` | when field-level | Array of field errors (5.4) | Present only when the failure is per-field |
| extension members | no | Additional context per error kind (`constraint`, `rejected`) | Documented per `type`; additive only |

Rules the table implies: clients dispatch on `code` (and `errors[].code` for field-level
handling), display `title` or `detail`, and report `request_id` to support. Anything else is
an optimization clients will regret at the next reword.

### 5.3 Error code taxonomy

- **Format:** `UPPER_SNAKE_CASE`, one stable string per error kind:
  `VALIDATION_FAILED`, `ORDER_NOT_FOUND`, `ORDER_INSUFFICIENT_STOCK`,
  `RATE_LIMIT_EXCEEDED`, `CONCURRENT_MODIFICATION`.
- **Namespaced by resource, not by endpoint.** Codes name the domain condition; endpoints
  come and go. `ORDER_NOT_FOUND` works for both `/orders/{id}` and `POST /orders` with a
  bad reference; a code like `GET_ORDERS_404` binds the contract to a route.
- **Codes are never reused for a different meaning.** Renaming is allowed only with the
  deprecation policy of section 11, because clients match on codes (that is their job).
- **No per-endpoint codes.** If two endpoints share a condition, they share a code.
- **A code has one status.** `ORDER_NOT_FOUND` is 404 everywhere; a code that is sometimes
  400 and sometimes 409 is two codes with one name.

### 5.4 Field errors

Present when the failure is per-field (validation, or a domain rule bound to a field):

| Field | Meaning |
|---|---|
| `field` | JSONPath-ish pointer into the request: `items[2].quantity`, `customer_id` |
| `code` | Stable field-level code: `REQUIRED`, `OUT_OF_RANGE`, `INVALID_FORMAT`, `NOT_FOUND`, `CONFLICT` |
| `message` | Human sentence, safe to show next to the input |
| `rejected` | The rejected value, redacted for secrets (never echo a password or token field) |
| `constraint` | Optional machine-readable bounds: `{"min": 1, "max": 999}`, `{"pattern": "..."}` |

Rules: one entry per rejected field, in request order, with at most one code per field (the
most specific; `REQUIRED` beats `INVALID_FORMAT` for an empty string). Clients show the
first error per field and need no custom logic for ordering. Repeated identical rejections
(`items[*].quantity`) are collapsed with the pointer pattern in `field`, so a 10,000-item
body does not produce 10,000 entries; the collapse threshold and pattern are documented.

### 5.5 The full error model, worked end to end

The same envelope carries three failure classes; here is one endpoint showing all of them.

The endpoint: `POST /v1/orders`, body:

```json
{
  "customer_id": "cus_777",
  "items": [
    {"sku": "A-1002", "quantity": 2},
    {"sku": "B-2001", "quantity": 0}
  ]
}
```

Failure class 1: **schema validation** (malformed against the published schema, e.g.
`quantity: 0`):

```json
400 with envelope type ".../errors/validation-failed", code "VALIDATION_FAILED",
    errors: [{"field": "items[1].quantity", "code": "OUT_OF_RANGE", ...}]
```

Failure class 2: **reference/domain validation** (schema-valid, but the referenced
customer does not exist):

```json
400 with envelope type ".../errors/validation-failed", code "VALIDATION_FAILED",
    errors: [{"field": "customer_id", "code": "NOT_FOUND", ...}]
```

Failure class 3: **domain rule violation at execution time** (both fields valid, customer
exists, but stock ran out between validation and write):

```json
409 with envelope type ".../errors/insufficient-stock",
     code "ORDER_INSUFFICIENT_STOCK",
     detail "Requested 2 of SKU A-1002, only 1 remain.",
     errors: [{"field": "items[0].quantity", "code": "CONFLICT",
               "constraint": {"max": 1}}]
```

Notes that make this a model rather than an example: classes 1 and 2 share the envelope
type and code because they share the client action ("fix the request"); class 3 differs in
status, type, and code because the client action differs ("retry later, or reduce
quantity"). The mapping is by client action, which is the only classification clients can
use. Every response carries the same `request_id`, which appears in the server logs next to
the stack trace that never entered the response body (5.7); when a client reports `req_`
plus eight characters, support finds the internal log line in one query.

### 5.6 Exception-to-response mapping table

The server's internal error classes map onto the envelope once, in one place:

| Internal condition | Status | Envelope type suffix | Code |
|---|---|---|---|
| Body fails schema validation | 400 | `validation-failed` | `VALIDATION_FAILED` |
| Referenced entity missing | 400 (field error) or 404 (path id) | `validation-failed` / `not-found` | `NOT_FOUND` |
| Auth missing or invalid | 401 | `unauthenticated` | `UNAUTHENTICATED` |
| Authenticated, not permitted | 403 | `forbidden` | `FORBIDDEN` |
| Existence must not be revealed (cross-tenant) | 404 | `not-found` | `NOT_FOUND` (indistinguishable from real 404) |
| Method not supported on resource | 405 | `method-not-allowed` | `METHOD_NOT_ALLOWED` |
| Domain state transition illegal | 409 | domain-specific | domain-specific (`ORDER_ALREADY_CANCELLED`) |
| Optimistic concurrency failure | 412 or 409 (section 8) | `concurrent-modification` | `CONCURRENT_MODIFICATION` |
| Rate limit exceeded | 429 (section 7) | `rate-limit-exceeded` | `RATE_LIMIT_EXCEEDED` |
| Malformed content type | 415 | `unsupported-media-type` | `UNSUPPORTED_MEDIA_TYPE` |
| Idempotency key reused with different body | 422 (section 6) | `idempotency-conflict` | `IDEMPOTENCY_KEY_REUSED` |
| Dependency unavailable | 503 | `service-unavailable` | `SERVICE_UNAVAILABLE` |
| Unhandled exception | 500 | `internal-error` | `INTERNAL_ERROR` |

The unhandled-exception row is the R-BLD-24 gate: 500s use the envelope with a generic
code and no internal text; the stack trace goes to the logs keyed by `request_id`, not to
the client.

### 5.7 What never appears in an error body

- Stack traces, class names, file paths, SQL fragments, driver errors.
- Internal hostnames, ports, IPs, or service names beyond what the client addressable
  needs (`instance` is their path, not your topology).
- Another tenant's identifiers (cross-tenant 403 is a 404 per 5.6).
- Secrets or credentials echoed back, including in `errors[].rejected` (5.4).
- Free-form exception messages; if it cannot be shown to a customer, it is not in the body.

### 5.8 Status code selection summary

| Status | Use for | Not for |
|---|---|---|
| 400 | Malformed or invalid request | Auth problems (401/403), server faults (5xx) |
| 401 | Missing/invalid credentials | Re-prompting UI decisions (client-side concern) |
| 403 | Valid identity, insufficient permission | Hiding existence (404 per 5.6) |
| 404 | Resource does not exist, or must appear not to | Empty list results (200 with `[]`) |
| 405 | Method not allowed on an existing resource | Validation failures |
| 409 | Domain state conflict | Concurrency failures where 412 is agreed (section 8) |
| 410 | Sunset resources (section 11) | Generic "gone" errors |
| 412 | Failed `If-Match` precondition | Domain conflicts |
| 415 | Wrong `Content-Type` | Body validation |
| 422 | Idempotency key reuse conflict (section 6) | Generic validation (400 above) |
| 425 | Too early: ordering guarantees not yet met | Rate limiting (429) |
| 429 | Rate/quota exceeded (section 7) | Auth failures |
| 500 | Unhandled server fault | Any client-fixable condition |
| 503 | Dependency or capacity unavailable | Expected domain validation |

---

## 6. Idempotency keys and safe retries

Any request that charges money, creates a resource, or enqueues work will be retried by
some client, some day, at the worst possible moment. Idempotency keys convert "the client
retried" from a duplicate side effect into a replay of the recorded result.

### 6.1 Which methods need keys

| Method | Idempotent by contract? | Key needed |
|---|---|---|
| GET, HEAD, OPTIONS | Yes (read-only) | No |
| PUT (full replace of a known id) | Yes by definition | Optional, as a belt-and-braces marker |
| DELETE | Yes (deleting twice deletes once) | No |
| POST | No - this is the double-charge method | Yes, required for anything with side effects that matter |
| PATCH | Depends on the patch semantics | Yes when the patch is not naturally idempotent (increments, appends) |

The rule of thumb: if a retry of the request doing its work twice would be an incident,
the endpoint requires an `Idempotency-Key` header. The requirement is stated in the spec
per operation, not left to folklore.

### 6.2 The protocol

Request:

```
POST /v1/payments
Idempotency-Key: idem_7f3d90
Content-Type: application/json

{"order_id": "ord_a81", "amount": 4200, "currency": "EUR"}
```

Server behavior, in order:

1. **First sighting:** execute, record `(key, request fingerprint, status, response body)`
   atomically with the side effect, return the response.
2. **Replay, same fingerprint:** do not execute; return the recorded status and body.
   The replay response carries `Idempotency-Replayed: true` so the client can tell a
   replay from a fresh execution when it matters (it usually does not, which is why the
   header is optional to act on).
3. **Replay, different fingerprint** (same key, different body): 422 with envelope code
   `IDEMPOTENCY_KEY_REUSED`. This is the bug-catcher: it means the client generated keys
   wrongly (random per retry instead of per operation).
4. **In-flight duplicate** (same key, first attempt still executing): 409 with code
   `IDEMPOTENCY_IN_PROGRESS` and `Retry-After` (section 7's client rules apply). Do not
   block the second request for minutes.
5. **Expired key:** execute as new. Key retention is finite and documented (30 days is a
   common default); a retry from an ancient key is a new request.

The fingerprint is a canonical hash of the operation identity plus body (method, path,
normalized body). It exists to catch key misuse; it is not a deduplication of "same
business request from two different keys", which is a domain decision (natural keys), not
a transport one.

### 6.3 Scope, storage, and cleanup

- **Scope:** keys are scoped to (tenant, operation). Two tenants may use the same key
  without collision; two different operations never share a keyspace.
- **Storage:** the key record commits in the same transaction as the side effect, or, when
  the side effect is an external call that cannot join the transaction, in the two-phase
  shape topic 3 of [examples/annotated-code-examples.md](../examples/annotated-code-examples.md)
  works through (record intent, execute, record outcome).
- **Cleanup:** expired keys are deleted on a schedule; key storage grows with traffic, so
  the retention period is a capacity decision, documented and monitored.
- **Client guidance in the docs:** one key per operation attempt, generated once and reused
  across retries; uuids are fine; regenerating per retry is the 422 bug from 6.2 step 3.

### 6.4 Retries: the client half of the contract

| Situation | Retry? | Backoff |
|---|---|---|
| Network error, no response received | Yes, same key | Exponential with jitter: 1s, 2s, 4s... cap 30s, 3-5 attempts |
| 408, 425, 429 | Yes | Honor `Retry-After` when present (section 7), else exponential + jitter |
| 500, 502, 503, 504 | Yes, same key, limited attempts | Exponential + jitter; 503 honors `Retry-After` |
| 409 `IDEMPOTENCY_IN_PROGRESS` | Yes | Honor `Retry-After` |
| 4xx other than 408/409/429 | No | Retrying a validated-bad request produces the same response |
| 422 `IDEMPOTENCY_KEY_REUSED` | No | The client's key generation is broken; fix the client |

Non-idempotent side effects on the server (webhooks fired from the replayed path) are the
server's responsibility: the webhook emission also keys off the idempotency record, so the
replay does not re-notify. This is stated here because it is the failure that survives
otherwise-correct implementations.

---

## 7. Rate limiting

Rate limiting protects the service and gives well-behaved clients the information to stay
under the limit. A rate limit without machine-readable headers is just an intermittent 429.

### 7.1 The headers

Responses to limited endpoints carry:

| Header | Meaning | Example |
|---|---|---|
| `RateLimit-Limit` | Request quota for the window | `600` |
| `RateLimit-Remaining` | Requests left in the window | `417` |
| `RateLimit-Reset` | Seconds until the window resets | `23` |
| `RateLimit-Policy` | Quota description | `600;w=60` (600 per 60s window) |
| `Retry-After` | Seconds until the client may retry; on 429 and 503 | `23` |

(`RateLimit-*` follows the IETF draft headers; the older `X-RateLimit-*` spellings are a
backward-compatibility alias if clients already exist, never a second source of truth.)
Headers appear on success responses too, not only on 429 - the client that sees
`RateLimit-Remaining: 1` can back off before being limited, which is the point.

### 7.2 The 429 response

```
429 Too Many Requests
RateLimit-Limit: 600
RateLimit-Remaining: 0
RateLimit-Reset: 23
Retry-After: 23

{
  "type": "https://api.example.com/errors/rate-limit-exceeded",
  "title": "Rate limit exceeded",
  "status": 429,
  "code": "RATE_LIMIT_EXCEEDED",
  "detail": "Hourly quota of 600 requests exhausted; resets in 23 seconds.",
  "instance": "/v1/orders",
  "request_id": "req_01HZX8K5"
}
```

- The body is the standard envelope (section 5); rate limiting is not exempt from the
  error contract.
- `Retry-After` is present whenever the client can compute a retry time; without it,
  clients back off exponentially on their own.
- Burst versus sustained: quotas may be two-tier (burst 50/10s, sustained 600/60s). Both
  tiers are described in `RateLimit-Policy`; the 429 detail names which tier tripped.

### 7.3 Client behavior (the other half of the contract)

1. Read `RateLimit-Remaining` on every response; at or below ~10%, serialize or slow down.
2. On 429: wait exactly `Retry-After`, then resume; do not hammer the reset moment (every
   client that retries at `reset` precisely recreates the thundering herd).
3. Add jitter to any retry schedule (section 6.4).
4. Never retry 429 more than the quota allows; a client stuck in a 429 loop is a client
   bug, and the server may escalate to a temporary block (403 with a problem document).

### 7.4 Server-side notes

- Scope limits deliberately: per API key, per tenant, per endpoint class. A global limiter
  lets one noisy tenant starve the others.
- Return the headers from the limiter, not from application code, so the behavior is
  uniform across endpoints.
- 503 under overload uses the same headers when a retry time is computable; a 503 without
  `Retry-After` tells clients to use their exponential backoff (6.4).

---

## 8. Consistency and concurrency: ETags

Two clients (or two tabs, or two retries) will write the same resource at the same time.
Optimistic concurrency lets the second write fail loudly instead of silently overwriting
the first. ETags are the mechanism, and they are cheap: the cost is one header per response
and one `If-Match` per conditional write.

### 8.1 The mechanics

- Every resource representation response carries `ETag: "v3"` (a strong validator: a
  version counter or a hash of the representation; quoted per HTTP syntax).
- Conditional reads: `If-None-Match: "v3"` on GET - server returns 304 Not Modified with
  no body when unchanged, saving the payload for caching clients.
- Conditional writes: `If-Match: "v3"` on PUT/PATCH/DELETE - server applies the change
  only if the current ETag matches; otherwise 412 Precondition Failed.

The sequence:

```
Client A: GET /orders/ord_a81      -> 200, ETag: "v3", body {...}
Client B: GET /orders/ord_a81      -> 200, ETag: "v3", body {...}
Client A: PATCH with If-Match: "v3" -> 200, ETag: "v4", body updated
Client B: PATCH with If-Match: "v3" -> 412, envelope code CONCURRENT_MODIFICATION
Client B: GET /orders/ord_a81      -> 200, ETag: "v4", body {...A's change...}
Client B: re-applies intent on top of v4, PATCH with If-Match: "v4" -> 200
```

The 412 body is the standard envelope plus the current representation or its ETag, so
client B can re-merge without an extra GET:

```json
{
  "type": "https://api.example.com/errors/concurrent-modification",
  "title": "Resource changed since last read",
  "status": 412,
  "code": "CONCURRENT_MODIFICATION",
  "detail": "The order changed; current version is v4.",
  "instance": "/v1/orders/ord_a81",
  "request_id": "req_01HZX8K6",
  "current_version": "v4"
}
```

### 8.2 ETag generation rules

- The ETag changes on every state change and only on state changes. Deriving it from a
  `version` column or `updated_at` is simplest and honest; hashing the full representation
  is heavier and couples the tag to serialization details.
- Weak validators (`W/"v3"`) are for cache validation only; conditional writes need strong
  validators. Use strong from the start; retrofitting weak-to-strong is a breaking change.
- ETags are per-representation: the ETag of `GET /orders/ord_a81` differs from that of
  `GET /orders/ord_a81?include=customer`. Include-sensitive resources document this, or
  clients will cache one ETag against another representation.
- Collections: ETags on list endpoints are allowed but rarely worth it; per-resource
  concurrency is the actual need. A collection ETag that changes when any member changes
  is nearly always stale.

### 8.3 When to require If-Match

| Resource kind | Concurrency control |
|---|---|
| Single-writer resources (a user's own draft) | None; last write wins, documented |
| Multi-writer business objects (orders, invoices, subscriptions) | `If-Match` required; writes without it get 428 Precondition Required |
| Counters and aggregates | Do not expose read-modify-write; expose the operation (`POST .../increment`) so the server serializes it (topic 8 of the annotated examples) |

The middle row is the interesting one: making `If-Match` mandatory (428 for bare writes)
is a breaking change for existing clients, so it is decided at design time per resource,
written in the spec, and tested (Pattern B in
[references/testing.md](../references/testing.md), plus a test that a stale `If-Match`
yields 412).

### 8.4 412 versus 409

Both mean "conflict", and choosing wrong confuses clients:

- **412 `CONCURRENT_MODIFICATION`**: the client's precondition (its stale ETag) failed.
  The client's action is mechanical: re-read, re-merge, retry. No domain knowledge needed.
- **409** with a domain code (`ORDER_ALREADY_CANCELLED`): the domain rejected the intent
  itself. The client's action is business-shaped: the thing it wanted is no longer
  possible, and retrying after a re-read will not help.

If a client cannot tell from the code which recovery to run, the contract has failed at
the point concurrency is hardest to debug; that is the test for whether a condition got
the right status.
---

## 9. Contract testing and OpenAPI discipline

A contract that is not written down, linted, and tested from both sides is a rumor. This
section is the discipline that keeps the written contract and the running service the same
thing. The OpenAPI/gRPC skill card (SK-52 in
[rules/backend-and-api-skills.md](../rules/backend-and-api-skills.md)) holds the tooling
choices; this section holds the rules of use.

### 9.1 Schema-first versus code-first

| Aspect | Schema-first (spec is the source) | Code-first (code generates the spec) |
|---|---|---|
| Contract review | The diff reviewers see is the contract diff | Reviewers see implementation; the contract change hides inside it |
| Client enablement | Spec can be published before the server exists; mocks and client stubs come free | Clients wait for a deployed server, or mock by hand |
| Drift risk | Code must be kept honest against the spec (enforced by tests below) | Spec lags reality; generated spec describes whatever shipped |
| Speed for solo work | Slightly slower at first edit | Faster for a single author who is also the only client |
| Fit for teams, partners, versioning | The right default | Acceptable only with generated-spec contract tests in CI |

The working rule: **schema-first for any contract with a consumer you cannot re-deploy in
the same minute as the server.** Code-first is fine for an internal endpoint whose only
consumer is the frontend in the same repo, and even there the generated spec is linted and
diffed in review.

### 9.2 The spec is load-bearing

The OpenAPI document (or gRPC IDL, or GraphQL schema - the discipline is transport-neutral)
carries everything sections 1-8 decided:

- Every path carries the version segment and the operation ids are unique and stable.
- Every request and response body references a named component schema - no inline
  anonymous objects, which cannot be linted, reused, or diffed meaningfully.
- The error envelope of section 5 is one component (`Error`), referenced by every
  operation's 4xx/5xx responses; per-operation error codes are listed as examples on the
  response.
- Pagination envelopes (section 3) are two components (`OffsetPage`, `CursorPage`).
- Every parameter documents whether it is reserved-grammar (section 4) and its range caps.
- Examples live in the spec (`examples` keyword), which is what section 12's catalog
  verifies against.

### 9.3 Linting the spec

The spec linter runs in CI and fails the build on:

- Naming violations: non-kebab-case path segments, verbs in paths, snake/camel drift
  between fields, reserved-parameter collisions (section 4.1).
- Missing pieces: any response without a schema; any error response not referencing the
  `Error` component; any paginated operation missing its envelope; operations without a
  description and at least one example.
- Compatibility: a diff against the previous spec that introduces a breaking change
  (section 10) without a version bump. This is the check that makes section 10 enforceable
  rather than aspirational; the breaking-change detector is a small script over the spec
  diff, and its findings are reviewed like any test failure.

### 9.4 Contract tests in CI

Three layers, in the order they pay off:

1. **Provider tests:** the running service is exercised against the spec - for each
   operation, a request built from the spec's examples must produce a response matching
   the spec's response schema, including the error cases (Pattern B in
   [references/testing.md](../references/testing.md) is the test shape; the difference is
   that the expectations come from the spec, not from the handler).
2. **Consumer-driven contracts:** each consumer publishes the interactions it depends on
   (requests it makes, fields it reads); the provider verifies it still satisfies all
   published interactions before merge. This is what lets the provider know which fields
   are load-bearing when section 10's rules leave a judgment call.
3. **Generated client smoke tests:** the published client, generated from the spec, runs
   one call per operation against a stub server built from the same spec. This catches
   generator breakage and spec constructs the generator cannot express.

Drift detection is the CI job that fails when the running service's actual responses (from
provider tests or a recorded replay) stop matching the published spec. A drift finding is
a stop-the-line event: either the spec is wrong (fix it, it is the contract) or the code
is (fix it, it broke a client).

### 9.5 Generated code rules

- Generated server stubs and clients are never hand-edited; regeneration is the only path,
  or the next regeneration silently reverts the hand edit.
- The generator version is pinned; a generator upgrade is a dependency change (workflow 4
  in [workflows/implementation-workflows.md](../workflows/implementation-workflows.md))
  with its own evidence block, because generated diffs are large and review-hostile.
- Custom logic lives in handlers and mapper layers the generator does not touch; the
  layout that makes this possible is chosen on day one, not retrofitted.
- Where the generator cannot express something the API needs (a custom header on every
  operation, an unusual response code), that is a signal to simplify the API construct, not
  to fork the generator.

---

## 10. Backward compatibility rules

These rules decide, for each kind of change, whether it may ship inside the current version
or needs a new version (section 2) and the deprecation process (section 11). They exist
because clients depend on more than the documented happy path (Hyrum's Law,
[laws/engineering-laws.md](../laws/engineering-laws.md)), and because every "obviously safe"
change that broke a client was reviewed by someone who did not have this table.

### 10.1 The rules per construct

| Change | Class | Handling |
|---|---|---|
| Add an optional request field | Safe | Ship; document it; ignore it server-side until implemented |
| Add a response field | Safe to ship, breaking for tolerant readers | Ship; clients must ignore unknown fields (state this rule in your docs); clients that validate strictly will break, and that is their documented obligation |
| Add a request field and make it required | Breaking | New version, or ship optional first and require it after a deprecation window |
| Remove a response field | Breaking | New version; or deprecate first (11), keep it returning stale/null for the window |
| Rename a field (either direction) | Breaking | New version; a rename is a removal plus an addition |
| Change a field's type (string to number) | Breaking | New version |
| Change a field's format within a type (date string layout) | Breaking | New version; ISO 8601 everywhere makes this rare |
| Add an enum value the client may receive | Breaking for strict clients | Ship, but announce; clients must be tolerant readers for enums (this is the documented obligation paired with the safe-to-add rule) |
| Add an enum value the client may send | Safe only if server rejects unknowns gracefully | Ship if unknown server-side values get a clean 400 (section 5) |
| Make an optional request field required | Breaking | New version or deprecation window |
| Make a required request field optional | Safe | Ship; document that omission now has a default |
| Loosen validation (accept more inputs) | Safe | Ship |
| Tighten validation (reject previously accepted inputs) | Breaking | New version or deprecation window; even invalid-tolerated inputs may be load-bearing |
| Change the meaning or unit of a field (seconds to milliseconds) | Breaking | New version; meaning changes are the worst kind because nothing fails loudly |
| Change a status or error code a client can receive | Breaking | New version, or add the new code alongside and deprecate the old (11) |
| Change pagination envelope shape | Breaking | New version; adding fields to the envelope is safe |
| Change the default sort or default page size | Breaking in effect | Ship only with an explicit parameter migration; document |
| Make an idempotent endpoint non-idempotent | Breaking | Never inside a version |
| Add a new endpoint | Safe | Ship; it needs no version bump |
| Add a new optional parameter | Safe | Ship |
| Remove an endpoint | Breaking | Deprecation window, 410 after sunset (11) |
| Change auth semantics (what a token may access) | Breaking | Announce, window, then enforce |

### 10.2 The two obligations that make the safe rows safe

The table's "Safe" rows hold only if both sides honor the tolerance contract:

1. **Servers ignore unknown request fields.** A server that 400s on unknown fields turns
   every future additive change into a coordinated deployment. (Validate known fields at
   the boundary per R-BLD-23; let unknown ones pass, and log them at debug to catch
   client typos.)
2. **Clients ignore unknown response fields.** A client that fails on unknown fields turns
   every additive change into a client release. Strict-validation clients exist and are
   allowed, but they sign up for coordination: their generated models update on the same
   cadence as the spec.

State both obligations in the API's introduction docs. Teams that skip this paragraph
rediscover it as an incident.

### 10.3 Data, not just wire

The same matrix governs persisted contracts: stored JSON blobs (webhook payloads, audit
records, exported files) are read years later by code that did not write them. Applying
rule 1 in reverse - old readers must ignore fields they do not know - is not possible for
already-shipped readers, so stored documents get the stricter treatment: additive changes
only, no renames, no meaning changes, ever. When a stored payload must change shape, write
the new shape and a migration, or version the document (`"schema": 2`) and support both
readers. The database-readiness checklists
([checklists/data-and-database-readiness-part-01.md](../checklists/data-and-database-readiness-part-01.md))
carry the storage-side rules.

### 10.4 Compatibility is a test, not a memo

Every row of 10.1 that a change touches is asserted by the compatibility checker (9.3) and
by the provider tests (9.4). The memo version of this section - "we discussed that renames
are breaking" - has never once stopped a rename at 5pm on a release day. The linter has,
which is why the linter exists.

---

## 11. Deprecation policy and sunset

Deprecation is how a breaking change ships without breaking anyone who is paying
attention. The policy has four parts: notice, machine-readable marking, a window sized to
the audience, and an enforcement ladder.

### 11.1 Notice

A deprecation is announced in every channel clients actually read, at minimum: the
changelog entry (with the exact fields, endpoints, codes affected and their replacements),
the API documentation page for the affected operation, and direct notice to integrators
whose consumer contracts (9.4) show they depend on the affected surface. The announcement
names the sunset date from day one; "will be removed in a future release" is not a date.

### 11.2 Machine-readable marking

Deprecated operations and fields are marked in the spec (`deprecated: true`), which
propagates to generated clients and IDE strikethrough. At runtime, responses from
deprecated surfaces carry:

```
Deprecation: true
Sunset: Sat, 31 Jan 2026 23:59:59 GMT
Link: <https://api.example.com/docs/migrating-orders-v2>; rel="deprecation"
```

- `Deprecation` marks the surface as deprecated from now.
- `Sunset` gives the exact time the surface stops working (after which it returns 410).
- The `Link` with `rel="deprecation"` points at the migration guide.

Field-level deprecation inside a response cannot use response headers; it uses the docs and
the changelog, plus a `Deprecation` header on the operation when the field is the reason.

### 11.3 The window

| Audience | Minimum window | Reasoning |
|---|---|---|
| Internal services, same repo | None; coordinated change | You control both sides; do it in one PR |
| Internal services, separate repos | One sprint | Coordinated but not simultaneous |
| Partner integrations | 90 days | Their release trains run monthly or slower |
| Public API, consumer clients you do not know | 180 days | Someone's integration is load-bearing and unmaintained |
| Mobile app backends | One full app-release cycle plus the window for non-updating installs | Devices that never update outlive your patience |

The window is measured in the audience's cadence, not yours (section 2.7, rule 4). A
shorter window for a specific change is a decision with a name attached, not a default.

### 11.4 The enforcement ladder

1. **Marking:** headers and docs as above; behavior unchanged.
2. **Noise:** log deprecation hits with the client identity; a dashboard of who still
   calls what turns the sunset from a guess into a list.
3. **Nag:** for clients still calling near the end of the window, add a warning member to
   the response body or an email from the deprecation dashboard - the last channel that
   reaches an unmaintained integration.
4. **Sunset:** after the `Sunset` time, the surface returns 410 Gone with the standard
   envelope:

```json
{
  "type": "https://api.example.com/errors/deprecated-sunset",
  "title": "This API version has been sunset",
  "status": 410,
  "code": "API_SUNSET",
  "detail": "Orders v1 was sunset on 2026-01-31; migrate to v2. Guide: /docs/migrating-orders-v2",
  "instance": "/v1/orders",
  "request_id": "req_01HZX8K7"
}
```

5. **Removal:** the code path is deleted (no dead code per the main skill's standards), the
   spec drops the operation, and the 410 response remains for one further window so the
   404 that would otherwise greet stragglers at least names the reason.

The 410-then-remove ordering matters: a hard 404 teaches nothing, while the 410 body is a
migration guide delivered at the exact moment of impact.

### 11.5 Minimum-version enforcement for clients you control

Mobile and desktop clients you ship yourself do not need long windows: the backend may
enforce a minimum supported client version, returning the envelope with a
`CLIENT_UPGRADE_REQUIRED` code and the store URL in the body. This is the exception that
proves the rule - it works because you control the client's upgrade path, and it must be
announced in the same changelog discipline as any deprecation.

---

## 12. Twenty-five annotated request and response examples

One catalog entry per situation, numbered for citation ("compare with example 14 in
references/api-and-contract-design.md"). Each entry shows the BAD or GOOD exchange and the
annotation that matters; the longer code-level treatments of validation, errors,
idempotency, and pagination are topics 1-4 of
[examples/annotated-code-examples.md](../examples/annotated-code-examples.md). Entries 1-25
are the review vocabulary: a reviewer who spots a response matching a BAD entry cites the
number and the fix is already written.

### 12.1 The catalog

**1. Creating a resource**

BAD: `POST /createOrder {"customerId": "cus_42"}` - verb in the URL; the method already
says create.
GOOD: `POST /orders` returns `201`, body is the created resource, `Location:
/orders/ord_a81` names where it lives. The 201-plus-Location pair is what lets a client
that does not parse bodies still store the new address.

**2. Reading one instance**

BAD: `GET /orders/ord_a81` returns the order plus its items plus the customer plus the
warehouse - one URL, three queries, uncacheable.
GOOD: `GET /orders/ord_a81` returns the order; `?include=customer,items` opts into
expansions (4.5). Default responses stay small and stable.

**3. Action endpoint naming**

BAD: `POST /orders/ord_a81/cancelOrder` - verb in the path.
GOOD: `POST /orders/ord_a81/cancellation` returns `201` and a cancellation record
(receipt), because a cancellation has an identity consumers will ask about later (1.4).

**4. Versioned path**

BAD: `GET /orders-v2` - version glued to the resource name; every endpoint now has two
names.
GOOD: `GET /v2/orders` - version is a prefix (2.2); the resource name is constant across
versions.

**5. Offset page request**

BAD: `GET /orders?page=999&per_page=100000` - unbounded limit; the server must cap and
echo.
GOOD: `GET /orders?page=2&per_page=50` with server-side cap; response echoes
`per_page: 50` even if 200 was requested, so the client sees the clamp (3.2).

**6. Cursor page response**

BAD: response exposes `"cursor": {"last_id": "ord_a82", "sort": "created_at", "dir":
"desc"}` - a structural cursor invites clients to construct their own.
GOOD: `"next_cursor": "cur_ord_a82_..._Z"` opaque; clients store and echo it; the server
changes its format freely (3.3).

**7. Filtering a collection**

BAD: `GET /orders?filter={"status":"placed"}` - JSON in a query string.
GOOD: `GET /orders?status=placed&created_after=2025-04-01T00:00:00Z` - named parameters,
documented ranges (4.2), lintable and loggable.

**8. Sorting**

BAD: `GET /orders?sortBy=createdAt&order=descending&secondarySort=id` - three parameters
for one fact, two vocabularies.
GOOD: `GET /orders?sort=-created_at,id` - one parameter, `-` prefix, tie-breaker present
(4.3, 3.4).

**9. Field selection**

BAD: `GET /orders?fields=all` - "all" as a magic value; the default should already be
right.
GOOD: `GET /orders?fields=id,total,status` - explicit allow-list, unknown names get 400
(4.5).

**10. Create with a client-supplied id**

BAD: `POST /orders` twice with the same body creates two orders - the client has no way
to express "this is the same create, retried".
GOOD: `POST /orders` with `Idempotency-Key: idem_7f3d90`; the replay returns the first
response (6.2); the second execute attempt returns the same order, not a twin.

**11. Validation failure (400)**

BAD: `400 {"error": "Bad Request"}` - no field, no code; the client shows a generic error
and support asks for a screenshot.
GOOD: `400` with the section 5 envelope: `code: "VALIDATION_FAILED"`, `errors: [{"field":
"items[1].quantity", "code": "OUT_OF_RANGE", "constraint": {"min": 1, "max": 999}}]` - the
client highlights the field and shows the message.

**12. Unauthenticated versus forbidden**

BAD: expired token on a resource returns `403 {"error": "Access denied"}` - the client
cannot tell "re-authenticate" from "you may never do this", so it loops or hides the UI.
GOOD: invalid or expired credentials get `401` with code `UNAUTHENTICATED` (re-auth);
authenticated-but-disallowed gets `403` with code `FORBIDDEN` (hide the control).

**13. Cross-tenant access**

BAD: `GET /orders/ord_other_tenant` returns `403` - the response confirms the order
exists and belongs to someone else.
GOOD: the same request returns `404` with code `NOT_FOUND`, byte-identical in shape to a
genuine miss (5.6); existence across tenants is not revealed by the error channel.
**14. Conflict on illegal state transition**

BAD: `POST /orders/ord_a81/cancellation` on an already-cancelled order returns `500` with
a driver exception - a business rule surfacing as a server fault, so clients retry and
dashboards go red.
GOOD: `409` with type `.../errors/order-already-cancelled`, code
`ORDER_ALREADY_CANCELLED`, detail "This order was cancelled at 2025-04-11T10:02:00Z." -
the client stops retrying and renders the current state (5.6, 8.4).

**15. Optimistic concurrency failure**

BAD: two clients PATCH the same order; the second write silently overwrites the first -
no error, lost update, found in audit a month later.
GOOD: the second PATCH carries a stale `If-Match` and gets `412` with code
`CONCURRENT_MODIFICATION` and `current_version` in the body (8.1); the client re-reads,
re-merges, retries with the fresh ETag.

**16. Rate limited**

BAD: `429 {"message": "Slow down"}` with no headers - every client invents its own backoff,
and the aggressive ones never learn when to return.
GOOD: `429` with `RateLimit-Limit`, `RateLimit-Remaining: 0`, `RateLimit-Reset: 23`,
`Retry-After: 23` and the standard envelope body (7.2); well-behaved clients resume
exactly at the stated time with jitter.

**17. Server fault without leakage**

BAD: `500 {"stack": "at OrderService.mapRow (order_service.ts:214)..."}` - a stack trace
is a disclosure incident and a support dead end.
GOOD: `500` with type `.../errors/internal-error`, code `INTERNAL_ERROR`, detail
"Something failed on our side; quote request_id req_01HZX8K8 if it persists." - the trace
lives in the logs keyed by that request_id (5.7).

**18. Dependency unavailable**

BAD: when the payment provider times out, the endpoint returns `500 INTERNAL_ERROR` -
clients cannot tell whether the charge happened, so they do not retry and orders stall.
GOOD: `503` with code `SERVICE_UNAVAILABLE`, detail "Payment provider unreachable; the
charge was not attempted", plus `Retry-After` - and because the endpoint takes an
idempotency key (6.1), the safe retry is a plain replay.

**19. Idempotency key misuse**

BAD: client regenerates the key on every retry; the retry executes a second charge - the
key existed to prevent exactly this.
GOOD: same key across retries replays the recorded response; a same-key-different-body
request gets `422 IDEMPOTENCY_KEY_REUSED`, which surfaces the broken key generator
within one test run (6.2 step 3).

**20. PUT versus PATCH**

BAD: `PATCH /orders/ord_a81 {"status": "shipped"}` implemented as full-replace - the
client omitted `shipping_address`, the server wrote null, the address vanished.
GOOD: PATCH merges the named fields only; PUT requires the full representation and is
reserved for true replaces (1.2); a mandatory-`If-Match` resource rejects bare writes
with `428` (8.3).

**21. Bulk operation**

BAD: `POST /orders/bulk` returns `200` with no per-item results - 3 of 200 creates
failed and the client cannot see which.
GOOD: `200` with `{"results": [{"index": 0, "status": 201, "id": "ord_b01"}, {"index":
1, "status": 400, "code": "VALIDATION_FAILED", "errors": [...]}]}` - one entry per
input, in input order, each entry carrying the same envelope shapes the individual
endpoints use; HTTP 200 says "the batch was processed", the body says what happened.

**22. Asynchronous operation**

BAD: `POST /reports` blocks for four minutes, times out through three proxies, and the
client retries into a second four-minute job.
GOOD: `202 Accepted` with body `{"id": "rpt_5c2", "status": "queued", "status_url":
"/reports/rpt_5c2"}`; the client polls `status_url` (or a webhook fires on completion);
the report resource documents its state names, and GET on it is idempotent and safe to
poll aggressively.

**23. Enum extension**

BAD: response `status: "partially_shipped"` reaches a client whose switch statement has
no arm for it and falls through to "unknown error" - the additive change looked safe
because nobody documented the client obligation.
GOOD: the same value ships (10.1 allows it), with the changelog announcing the new value
and the docs repeating the tolerant-reader rule: unknown enum values are surfaced, not
failed on. The pairing is what makes enum extension survivable.

**24. Timestamps**

BAD: `"created": 1744366800000` - epoch millis with no unit or timezone; two clients
interpret it as seconds and as millis, and one of them is right twice a day.
GOOD: `"created_at": "2025-04-11T09:30:00Z"` - ISO 8601, UTC, `Z` suffix, one format
everywhere including error envelopes and webhook payloads; local timezones are a
client-side rendering concern.

**25. Empty result**

BAD: `GET /orders?status=placed` with no matches returns `404 {"error": "No orders
found"}` - clients cannot distinguish "no matches" from "wrong URL", and the 404
handling path now has two meanings.
GOOD: `200` with `{"data": [], "next_cursor": null, "has_more": false}` - the query
succeeded; the answer is "none" (3.7). 404 is reserved for the resource itself
(`GET /orders/ord_missing`), not for the collection's contents.

### 12.2 How to use the catalog

- **In review:** a response in a diff that matches a BAD entry gets the number cited in a
  comment; the GOOD entry beside it is the fix, already written.
- **In tests:** each GOOD entry is one Pattern B contract test
  ([references/testing.md](../references/testing.md)); entries 11, 14, 15, 16, 17, and 25
  are the minimum error-path set for any endpoint with side effects.
- **In docs:** the entries are the worked examples the spec's `examples` keyword
  references (9.2), so generated docs show clients the real shapes before they write
  against them.
- **In onboarding:** new engineers read the catalog before their first endpoint; it is
  twenty-five failures that were already paid for once.

---

## Appendix A: Decision table index

| Decision | Table |
|---|---|
| Which pagination family | 3.6 |
| Sub-path versus filtered top-level collection | 1.5 |
| State-field update versus action sub-resource | 1.4 |
| Versioning strategy | 2.6 |
| Idempotency key requirement per method | 6.1 |
| Retry policy per response class | 6.4 |
| Concurrency control per resource kind | 8.3 |
| 412 versus 409 | 8.4 |
| Schema-first versus code-first | 9.1 |
| Compatibility classification of a change | 10.1 |
| Deprecation window by audience | 11.3 |

## Appendix B: Compatibility quick reference

One line per ruling, for the reviewer in a hurry; the full table with handling columns is
10.1.

- Adding optional request fields, response fields, endpoints, parameters: safe.
- Removing or renaming anything, changing types, formats, meanings, units: breaking.
- Tightening validation or making optional fields required: breaking.
- Loosening validation, making required fields optional: safe.
- Adding enum values the server may return: safe to ship, announce, clients must be
  tolerant readers.
- Adding enum values the client may send: safe when unknowns get a clean 400.
- Changing default sort or page size: breaking in effect; migrate explicitly.
- Stored documents (webhooks, exports, audit blobs): additive only, never renamed; see
  10.3.

## Appendix C: API change review checklist

Run before merging any change that touches a published contract; cite the section for any
item marked FAIL.

- [ ] The change is classified per 10.1, and breaking changes have a version decision
      (section 2), not just a hope.
- [ ] The spec diff is lint-clean (9.3): naming, reserved parameters, error envelope
      references, pagination envelope.
- [ ] Every new response field is additive, documented, and covered by an example (9.2).
- [ ] Every new error path returns the section 5 envelope with a code from the taxonomy
      (5.3) and one status per code (5.6).
- [ ] Field errors carry `field`, `code`, `message`, and redacted `rejected` (5.4).
- [ ] Any endpoint with money- or state-moving side effects requires an idempotency key
      (6.1) and has the replay test.
- [ ] Rate-limited endpoints emit the section 7 headers on success and on 429.
- [ ] Multi-writer resources state their concurrency contract (8.3) and the 412 body
      carries `current_version` (8.1).
- [ ] The compatibility checker (9.3) and provider tests (9.4) pass, and any consumer
      contract that would break is listed with its owner.
- [ ] Deprecations carry spec marking, runtime headers, a sunset date, and a migration
      guide link (11.2).
- [ ] The Gate C items in
      [checklists/implementation-gates.md](../checklists/implementation-gates.md) are
      marked for the implementation side of the change.

## Appendix D: Cross-references and maintenance

- Skill card and activation rules for API design: SK-47 in
  [rules/backend-and-api-skills.md](../rules/backend-and-api-skills.md); framework notes
  for FastAPI, Django, Express/NestJS, Go, and OpenAPI/gRPC live in SK-48 through SK-52 of
  the same file.
- Boundary validation and error-mapping MUSTs: R-BLD-23 and R-BLD-24 in
  [rules/build-rule-catalog.md](../rules/build-rule-catalog.md).
- Annotated code-level BAD/GOOD pairs for validation, typed errors, idempotency keys,
  pagination, and caching: topics 1-4 and 6 of
  [examples/annotated-code-examples.md](../examples/annotated-code-examples.md).
- Contract test shapes: Pattern B and Pattern C in
  [references/testing.md](../references/testing.md).
- Endpoint implementation procedure: workflow 1 in
  [workflows/implementation-workflows.md](../workflows/implementation-workflows.md); the
  evidence block there is where a contract change records what was verified.
- The implementation-side twin of versioning and sunset: case 12 (strangler-fig migration
  of a legacy endpoint) in
  [examples/refactoring-case-library.md](../examples/refactoring-case-library.md).
- Maintenance rule: when a ruling here conflicts with a rule in
  [rules/build-rule-catalog.md](../rules/build-rule-catalog.md), the rule wins and this
  file is corrected; when a new contract construct needs a decision table, it joins the
  section that owns its concern and gets an Appendix A row. Additions follow the same
  small-slices discipline as code changes (main skill: red-green-refactor; for docs, the
  analog is draft-review-link).

## Appendix E: A worked design end to end

Everything above is per-concern; this appendix runs one resource through every decision in
order, so the sequence and the reasoning are visible in one place. The resource is the
familiar `orders` object; the stack is irrelevant to the decisions (that is the point of
having the decisions in one file).

### E.1 The assignment

Expose order history for a customer-facing dashboard and a partner integration: create an
order from a cart, list orders, read one, cancel one. Both consumers are external and
cannot be redeployed in the same minute as the server (9.1), so the contract is written
first.

### E.2 Resource decisions

| Question | Decision | Section | Alternative rejected |
|---|---|---|---|
| What are the resources? | `orders`, plus the action-created `cancellation` records | 1.1 | `createOrder`/`cancelOrder` verbs |
| Create shape | `POST /v1/orders` | 1.2 | `PUT /orders` (id is server-issued) |
| Cancel shape | `POST /v1/orders/{id}/cancellation` | 1.4 | `PATCH` with a status field: cancellation has side effects and a receipt |
| Customer's orders | `GET /v1/orders?customer_id=...` | 1.5 | Sub-path for the dashboard's "all orders" page which crosses customers |
| Nesting | `/v1/orders/{id}` only; items are a field, not a nested collection until someone needs item-level paging | 1.2 | `/orders/{id}/items` now, before a consumer needs it |
| Pagination | Cursor over `created_at DESC, id DESC` for listing; no offset variant | 3.6 | Offset: order inserts are constant; duplicates in a dashboard are bugs |
| Concurrency | `If-Match` required on PATCH/DELETE (428 otherwise); cancellation is exempt (it creates a record, it does not mutate the order in place) | 8.3 | Last-write-wins: two support agents editing the same order is the actual scenario |
| Idempotency | `Idempotency-Key` required on `POST /v1/orders` and on cancellation | 6.1 | Optimism: a retried create is a double shipment |
| Rate limits | 600/hour per tenant, burst 50/10s, headers on every response | 7.1 | Global limiter: the bulk importer would starve the dashboard |

### E.3 The spec excerpt

```yaml
paths:
  /v1/orders:
    get:
      operationId: listOrders
      parameters:
        - {$ref: "#/components/parameters/Cursor"}
        - {$ref: "#/components/parameters/Limit"}
        - {name: customer_id, in: query, schema: {type: string}, required: false}
        - {name: status, in: query, schema: {$ref: "#/components/schemas/OrderStatus"}}
        - {name: created_after, in: query, schema: {type: string, format: date-time}}
        - {name: sort, in: query, schema: {type: string, default: "-created_at,id"}}
      responses:
        "200":
          description: Cursor page of orders.
          headers:
            RateLimit-Remaining: {$ref: "#/components/headers/RateLimitRemaining"}
          content:
            application/json:
              schema: {$ref: "#/components/schemas/CursorPageOfOrders"}
              examples:
                first-page: {$ref: "#/components/examples/OrdersFirstPage"}
                empty: {$ref: "#/components/examples/OrdersEmpty"}
        "400": {$ref: "#/components/responses/ValidationError"}
        "429": {$ref: "#/components/responses/RateLimited"}
    post:
      operationId: createOrder
      parameters:
        - {name: Idempotency-Key, in: header, required: true,
           schema: {type: string, format: uuid}}
      requestBody:
        required: true
        content:
          application/json:
            schema: {$ref: "#/components/schemas/OrderCreate"}
      responses:
        "201":
          description: Created; Location names the instance.
          headers:
            Location: {description: "/v1/orders/{id}", schema: {type: string}}
          content:
            application/json:
              schema: {$ref: "#/components/schemas/Order"}
        "400": {$ref: "#/components/responses/ValidationError"}
        "409": {$ref: "#/components/responses/InsufficientStock"}
        "422": {$ref: "#/components/responses/IdempotencyKeyReused"}
        "429": {$ref: "#/components/responses/RateLimited"}
  /v1/orders/{id}:
    parameters:
      - {$ref: "#/components/parameters/OrderId"}
    get:
      operationId: getOrder
      responses:
        "200":
          description: The order.
          headers:
            ETag: {$ref: "#/components/headers/ETag"}
          content:
            application/json:
              schema: {$ref: "#/components/schemas/Order"}
        "404": {$ref: "#/components/responses/NotFound"}
    patch:
      operationId: updateOrder
      parameters:
        - {name: If-Match, in: header, required: true, schema: {type: string}}
      requestBody:
        content:
          application/json:
            schema: {$ref: "#/components/schemas/OrderUpdate"}
      responses:
        "200": {description: Updated; new ETag.}
        "412": {$ref: "#/components/responses/ConcurrentModification"}
        "428": {$ref: "#/components/responses/PreconditionRequired"}
        "404": {$ref: "#/components/responses/NotFound"}
```

Notes on what the excerpt demonstrates: operation ids are stable and unique (9.2); every
response references a named component; the error responses are four references to the one
`Error`-based component with different example codes; concurrency requirements live in the
spec (`required: true` on `If-Match`), so generated clients carry the header and the 428
has a documented trigger.

### E.4 The decision trail in review

The table in E.2 is what the pull request that adds this resource contains, verbatim,
under the heading "Design decisions" - each row cites the section of this file that ruled.
A reviewer who disagrees argues with the cited section once, for the whole API, instead of
relitigating the choice per pull request. When a decision is overridden for this resource,
the override states its reason in the same table; silent overrides are how drift starts.

### E.5 Error codes for this resource

| Code | Status | Type suffix | When |
|---|---|---|---|
| `ORDER_NOT_FOUND` | 404 | `not-found` | Path id missing or cross-tenant (5.6) |
| `VALIDATION_FAILED` | 400 | `validation-failed` | Schema or reference failures, field errors attached |
| `ORDER_INSUFFICIENT_STOCK` | 409 | `insufficient-stock` | Create raced stock below zero |
| `ORDER_ALREADY_CANCELLED` | 409 | `order-already-cancelled` | Cancel twice |
| `CONCURRENT_MODIFICATION` | 412 | `concurrent-modification` | Stale `If-Match` |
| `PRECONDITION_REQUIRED` | 428 | `precondition-required` | PATCH/DELETE without `If-Match` |
| `IDEMPOTENCY_KEY_REUSED` | 422 | `idempotency-conflict` | Key replay with a different body |
| `IDEMPOTENCY_IN_PROGRESS` | 409 | `idempotency-in-progress` | First attempt still running |
| `RATE_LIMIT_EXCEEDED` | 429 | `rate-limit-exceeded` | Quota exhausted |

Each code has one status, one type suffix, and one client action; that is the test for
whether the taxonomy rows belong in this table or in a domain table (5.3, 8.4).

### E.6 The contract test list

Pattern B ([references/testing.md](../references/testing.md)) applied to this resource;
each line is one test with its source shape named:

1. Create, happy path: spec example `OrderCreate` -> 201, `Location` present, body
   matches `Order`.
2. Create, validation: empty `items` -> 400 envelope, field error per item rule (5.4).
3. Create, domain race: stock forced low -> 409 `ORDER_INSUFFICIENT_STOCK`, no partial
   write (R-BLD-14 failure quadrant).
4. Create, replay: same key, same body -> identical response body, no second order; same
   key, different body -> 422 `IDEMPOTENCY_KEY_REUSED` (6.2).
5. List, cursor: first page -> `next_cursor`; traversal -> no duplicates, no skips, under
   concurrent inserts injected during traversal (3.5).
6. List, filters: unknown parameter -> 400 naming it (4.2); `sort=warehouse` -> 400
   (unindexed sort, 3.4).
7. Read: ETag present and stable across two GETs of an unchanged order (8.2).
8. Update: PATCH with current ETag -> 200, new ETag differs; PATCH with stale ETag -> 412
   with `current_version`; PATCH without `If-Match` -> 428 (8.3).
9. Cancel: happy -> 201 cancellation record; twice -> 409 `ORDER_ALREADY_CANCELLED`.
10. Rate limit: quota forced low -> 429 with all section 7 headers and the envelope body.
11. Error shape: every 4xx/5xx above matches the `Error` component schema exactly
    (9.4 provider tests run this for all of them, the explicit list documents intent).

### E.7 What the design deliberately deferred

Deferred is a decision with a trigger, not a gap:

- **Item-level paging** (`/v1/orders/{id}/items`): until an order can exceed the page the
  dashboard actually renders (a number the product team states), items are an embedded
  field with a documented cap.
- **Webhooks for order events:** until a second consumer needs push, the dashboard polls;
  when the webhook exists it follows Appendix F.
- **Bulk creates:** until a partner's import volume justifies it, batches are N idempotent
  calls; bulk endpoints change the error surface (entry 21) and deserve their own design.
- **Search** (`POST /orders/search`): until free-text needs exceed the filter grammar
  (4.4).

Each deferral is revisited when its trigger fires, and the revisit starts from the cited
section, not from scratch.

## Appendix F: Webhook and event contracts

Push delivery is part of the API surface, and its contract has the same shape discipline
as the request/response API. Consumers of webhooks are the least-controllable clients you
have: they may be down, slow, or unmaintained, and every rule below exists because of
that.

### F.1 Delivery semantics

- **At-least-once.** Every event may be delivered more than once; the consumer is required
  to deduplicate by event id (F.4). A webhook system that promises exactly-once is lying
  about its own retry queue.
- **No ordering guarantee across events.** Delivery order is not event order; the payload
  carries timestamps and sequence numbers so consumers can order what matters to them.
  Within one resource's event stream, sequence numbers are monotonic when the producer can
  guarantee it - state that explicitly, or omit the claim.
- **Delivery is not acknowledgment.** A 2xx from the consumer's endpoint acknowledges;
  anything else (non-2xx, timeout, TLS failure) schedules a redelivery per F.5.

### F.2 The payload envelope

```json
{
  "id": "evt_01HZX9M2",
  "type": "order.cancelled",
  "schema_version": 1,
  "created_at": "2025-04-11T10:02:00Z",
  "data": {
    "order_id": "ord_a81",
    "cancelled_at": "2025-04-11T10:02:00Z",
    "reason_code": "CUSTOMER_REQUEST"
  }
}
```

- `id` is globally unique and stable across redeliveries; it is the dedup key (F.4).
- `type` is `resource.event` in lower dot case; the set of types is documented and
  additive (adding a type is safe per 10.1; consumers must ignore unknown types, which is
  what makes subscribing by topic list safe).
- `schema_version` versions the `data` payload; per 10.3, stored/pushed documents get the
  strict treatment: additive only within a version, new shape gets a new version.
- `data` uses the same field names, formats (timestamps per entry 24), and casing as the
  corresponding REST resource; a webhook that renames `order_id` to `orderId` doubles
  every consumer's mapping code.

### F.3 Signing and verification

Every delivery carries a signature header:

```
Webhook-Id: evt_01HZX9M2
Webhook-Timestamp: 1744366520
Webhook-Signature: v1,5257a869e7...
```

- The signature covers the raw body plus the timestamp header, keyed by the endpoint's
  shared secret issued at subscription time.
- Consumers verify before parsing, reject stale timestamps (a replayed delivery from
  years ago must fail verification via freshness, not just signature), and compare with
  constant-time equality.
- Secret rotation is supported by honoring multiple accepted secrets during a rotation
  window, documented in the subscription settings.

### F.4 Consumer obligations

The subscription page states these as requirements, because a consumer that ignores them
produces the support tickets the producer cannot fix:

1. **Deduplicate by event id.** At-least-once means the same event arrives twice; the
   handler is idempotent on `id`.
2. **Ignore unknown `type` values** with a 2xx (log them; do not fail).
3. **Tolerant reading of `data`.** Unknown fields are ignored (10.2's client obligation
   applies to webhook consumers verbatim).
4. **Ack fast.** Verify the signature, persist the event, return 2xx - in seconds. All
   processing happens after the ack, from the persisted event. A handler that processes
   inline and exceeds the producer's timeout gets redelivered work it already did.
5. **Return 5xx only for "please redeliver".** A validation failure inside the consumer
   is not redeliverable; it is a bug to fix, and 2xx-plus-local-error-log is the honest
   response.

### F.5 Redelivery schedule

| Attempt | Delay after previous failure |
|---|---|
| 1-4 | 1 minute, 5 minutes, 30 minutes, 2 hours |
| 5-8 | 8 hours each |
| 9+ | daily, for the retention window (14 days default) |

After the window the event is marked failed-and-dropped in the subscription dashboard;
the dashboard is the recovery path (consumer fixes the bug, replays the window's events
from it). The schedule is exponential-with-caps for the same reason section 6.4's client
schedule is: a dead consumer must not be hammered, and a briefly-dead one must not lose
more than the first minute of events.

### F.6 Testing webhooks

- The producer exposes a **replay** control per event in the dashboard (and an API: `POST
  /webhook-events/{id}/replay`), which re-delivers the exact stored payload. Replay is
  the consumer's integration test harness and the producer's honesty check (the payload
  is the stored one, not regenerated).
- Consumer-side tests run against signed fixtures: the fixture generator signs with a
  test secret, so the consumer's verification path is exercised, not skipped.
- The producer's own contract tests include a consumer stub that fails on the first
  attempt and succeeds on the second, asserting the schedule fires and the event id is
  stable across attempts (F.1's at-least-once, made observable).
- A payload-shape contract test asserts every emitted `data` against the published
  schema version - the webhook equivalent of 9.4's provider tests.

### F.7 Good and bad payload pairs

BAD: `{"event": "OrderCancelled", "payload": "ord_a81", "ts": 1744366520000}` - verb-ish
type, opaque string payload, unitless timestamp, no event id, no version: the consumer
cannot dedup, cannot parse reliably, and cannot survive additive change.

GOOD: the F.2 envelope: stable id for dedup, `resource.event` type with documented
additive set, ISO 8601 UTC timestamps, versioned `data` shaped like the REST resource,
signature headers per F.3. The difference is not aesthetics; the BAD version makes every
consumer obligation in F.4 impossible to fulfill.

## Appendix G: Glossary

| Term | Meaning here |
|---|---|
| Action sub-resource | A POST-only path named as a noun (`/cancellation`) modeling a non-CRUD operation (1.4). |
| Breaking change | Any change in 10.1 that requires a new version or a deprecation window. |
| Cursor | Opaque continuation marker encoding the last row's full sort key (3.3). |
| Envelope | The single error document shape of section 5, referenced by every error response. |
| ETag | Strong validator enabling conditional reads (304) and writes (412) (8.1). |
| Expansion / include | Opt-in embedding of a related resource in a response (4.5). |
| Field error | Per-field rejection entry inside the envelope's `errors` array (5.4). |
| Idempotency key | Client-supplied header converting a retried POST into a replay (6.2). |
| Keyset pagination | Cursor pagination implemented as a seek over a unique composite sort (3.4). |
| Reserved parameter | Query parameter name with one meaning across all list endpoints (4.1). |
| Provider test | Service exercised against the spec's own examples and schemas (9.4). |
| Schema-first | The interface description is authored before, and governs, the code (9.1). |
| Sunset | The declared time after which a deprecated surface returns 410 (11.2, 11.4). |
| Tolerant reader | Client obligation to ignore unknown fields and enum values (10.2). |
| Version segment | The path prefix (`/v1/`) that scopes a wire contract (2.2). |
| Problem document | The RFC 9457-style error body this file's envelope extends (5.1). |
| 428 | Precondition Required: the response to a write that omitted a required `If-Match` (8.3). |
| Replay | Serving a recorded response for a repeated idempotency key (6.2). |
| Strangler fig | Incremental replacement of a legacy surface behind one entry point; implementation twin in case 12 of the refactoring library. |
| Evidence block | The delivery-note template in workflow 11 of implementation-workflows.md, where verification is recorded. |

## Appendix H: A worked review pass on a contract change

Sections 1-11 rule; this appendix shows the rules applied, as a reviewer actually works.
The change under review: a pull request titled "Invoices: list endpoint + clearer
insufficient-balance error". Below, the diff as submitted, the review pass, and the state
after the review. Every review comment cites this file by section or catalog number, which
is what makes the comment checkable instead of argumentative.

### H.1 The submitted diff

Spec diff (excerpt):

```yaml
+  /invoices:
+    get:
+      operationId: listInvoices
+      parameters:
+        - {name: customer_id, in: query, schema: {type: string}}
+        - {name: page, in: query, schema: {type: integer, default: 1}}
+        - {name: count, in: query, schema: {type: integer, default: 20}}
+        - {name: sortBy, in: query, schema: {type: string, default: "dueDate"}}
+      responses:
+        "200":
+          description: Invoice list.
+          content:
+            application/json:
+              schema: {type: object, properties: {invoices: {type: array}}}
+        "402": {$ref: "#/components/responses/PaymentRequired"}
```

Handler diff (excerpt, TypeScript):

```ts
if (invoice.balance > customer.creditLimit) {
  res.status(402).json({
    error: "Payment Required",
    message: e.stack,
    hint: "raise the limit in the admin panel"
  });
}
```

### H.2 The review pass, comment by comment

Comment 1 - pagination grammar (4.1, 3.2, entry 5): `count` and `sortBy` are not the
reserved names; the envelope must be `CursorPageOfInvoices` or `OffsetPageOfInvoices`,
never a bare `{invoices: [...]}` array. The endpoint serves a dashboard list over a
table with steady inserts: cursor, `limit`, `sort=-due_date,id`.

Comment 2 - response schema (9.2, 9.3): the inline anonymous object cannot be linted,
reused, or diffed. Reference a named `OffsetPage`-or-`CursorPage` component whose items
reference a named `Invoice`.

Comment 3 - the 402 (5.6, 5.3): 402 is not in the status selection table, and
"insufficient balance" is a domain rule, not a payment requirement at the HTTP layer.
The condition is "the operation is currently not permitted for billing reasons", which
maps to 403 with a domain code, or to 409 when it is a state conflict; here the client
action is "this customer needs a billing change first", so 403 with code
`INVOICE_CREDIT_LIMIT_EXCEEDED`, type suffix `credit-limit-exceeded`, one status, one
code (5.3).

Comment 4 - error envelope (5.1, 5.7, entry 17): `e.stack` in a response body is the
R-BLD-24 violation verbatim and an information-disclosure incident. The body is the
`Error` component; the stack goes to the logs keyed by `request_id`. The `hint` member
is fine in spirit - it becomes part of `detail`, safe to display, and it does not
reference internal tooling clients cannot reach.

Comment 5 - missing error rows (9.2): no 400 validation response, no 404-family response
for an unknown `customer_id` (5.6: that is a 400 with a field error, `NOT_FOUND`, on
`customer_id`), no 429 reference. The linter should have caught the missing error
schemas; the linter's rule list gains "every operation references the validation and
rate-limit error components" if it did not already (the review files that gap against
9.3).

Comment 6 - spec reviewability (H.3): the pull request carries no design-decision table
(E.4). For one read-only endpoint that is borderline bureaucratic; the reviewer asks for
the two rows that were actually decided (pagination family, filter set), which is thirty
seconds of writing and saves the next reviewer the archaeology.

### H.3 The state after review

Spec diff (excerpt, after):

```yaml
+  /invoices:
+    get:
+      operationId: listInvoices
+      parameters:
+        - {$ref: "#/components/parameters/Cursor"}
+        - {$ref: "#/components/parameters/Limit"}
+        - {name: customer_id, in: query, schema: {type: string}}
+        - {name: status, in: query, schema: {$ref: "#/components/schemas/InvoiceStatus"}}
+        - {name: sort, in: query, schema: {type: string, default: "-due_date,id"}}
+      responses:
+        "200":
+          description: Cursor page of invoices.
+          headers:
+            RateLimit-Remaining: {$ref: "#/components/headers/RateLimitRemaining"}
+          content:
+            application/json:
+              schema: {$ref: "#/components/schemas/CursorPageOfInvoices"}
+        "400": {$ref: "#/components/responses/ValidationError"}
+        "403": {$ref: "#/components/responses/CreditLimitExceeded"}
+        "429": {$ref: "#/components/responses/RateLimited"}
```

Handler diff (excerpt, after):

```ts
if (invoice.balance > customer.creditLimit) {
  throw new DomainError("INVOICE_CREDIT_LIMIT_EXCEEDED", {
    status: 403,
    typeSuffix: "credit-limit-exceeded",
    detail: "This invoice exceeds the customer's credit limit; a billing change is required first.",
    field: "customer_id",
  });
}
```

The throw is caught by the one mapper that renders every `DomainError` as the section 5
envelope (5.6's mapping table is that mapper's switch), so the endpoint cannot invent its
own shape - which is the point of having the envelope be someone else's job.

### H.4 The checklist, filled

From Appendix C, for this change:

- [x] Classified per 10.1: new endpoint, additive; no version decision needed.
- [x] Spec diff lint-clean after comments 1-2 and 5; reserved-name collision (`count`)
      now flagged by the linter rule added in comment 5.
- [x] Response fields additive and documented (new endpoint; examples added to the spec).
- [x] Error paths use the section 5 envelope with taxonomy codes; one status per code.
- [x] Field errors carry the four required members (no `rejected` echo needed here).
- [x] No side effects; idempotency key not required (6.1).
- [x] Rate-limit headers emitted by the platform limiter, verified in the provider test.
- [x] Read-only; no concurrency contract needed (8.3 row one).
- [x] Compatibility checker and provider tests pass; no consumer contracts affected.
- [x] No deprecations in this change.
- [x] Gate C marked in
      [checklists/implementation-gates.md](../checklists/implementation-gates.md); the
      evidence block in workflow 1 of
      [workflows/implementation-workflows.md](../workflows/implementation-workflows.md)
      records the two provider-test runs and the live curl of the cursor traversal.

Six review comments, every one a citation, and the fix in each comment is already
written. That is the difference a written contract reference makes: review stops being
taste and becomes lookup.

## Appendix I: Frequent objections

- **"We control all the clients; versioning is overhead."** You control their deploy
  cadence, not their caches, cron jobs, and persisted URLs (2.2). Internal APIs version
  too; the window is just shorter (11.3, row one).
- **"Adding a required field can't break anyone; the field is obviously needed."** Every
  existing client stops being able to make a valid request the moment the change ships
  (10.1, row three). Ship it optional, deprecate the omission, require it after the
  window.
- **"ETags add complexity; last-write-wins is fine."** Last-write-wins is fine exactly
  where 8.3's first row says it is. The agents-editing-the-same-record incident is the
  price of extending that ruling to multi-writer objects.
- **"Idempotency key storage is expensive."** So is the duplicate charge, the duplicate
  shipment, and the reconciliation meeting. Retention is a capacity decision (6.3);
  absence of storage is an incident decision.
- **"Cursor pagination cannot show totals."** Correct, and the decision table says what
  to do instead: re-model the need (3.6, row four), or serve the total from a cached
  count endpoint.
- **"The error envelope has too many required fields."** Every one of them exists
  because a support ticket asked for it: `request_id` finds the log line, `code` routes
  the client, `field` fills the form. The cost is one serializer used everywhere (5.1).
- **"Deprecation headers are overkill; we announce in the changelog."** Changelogs are
  read by humans at integration time; headers reach the running client at runtime, which
  is where unmaintained integrations actually live (11.2, ladder step 3).

## Appendix J: One-page summary

The whole file in twenty rulings, each one line, each one citable:

1. URLs name domain nouns with identity; screens and forms are not resources (1.1).
2. Collections are plural, nesting is two levels, ids are opaque (1.2).
3. Non-CRUD operations become action sub-resources with receipts (1.4).
4. Query by filtered top-level collections; navigate by sub-paths; never both with
   different semantics (1.5).
5. Version once, in one place, per surface; path by default (2.6).
6. Errors version with everything else; a code has one status everywhere (2.7, 5.3).
7. Cursor pagination for anything under steady writes; offset only where random access
   is the requirement (3.6).
8. Every cursor sort includes its tie-breaker or it silently skips rows (3.4).
9. Reserved query parameters have one meaning across all endpoints (4.1).
10. Unknown filters get 400, never silence (4.2).
11. One error envelope everywhere; clients dispatch on `code`, display `detail`, report
    `request_id` (5.1, 5.2).
12. Error classes are separated by client action, not by layer (5.5).
13. Never leak internals; the stack trace lives in the logs (5.7).
14. POSTs with side effects that matter require idempotency keys (6.1).
15. Replays return the recorded response; key reuse with a different body is 422 (6.2).
16. Retries are exponential with jitter, honoring `Retry-After` (6.4, 7.2).
17. Rate-limit headers appear on success responses, not only on 429 (7.1).
18. Multi-writer resources require `If-Match`; 412 means re-merge, 409 means stop (8.3,
    8.4).
19. The spec is the source of truth, linted, diffed, and tested from both sides (9.1,
    9.4).
20. Additive is safe, removals and meaning changes are breaking, and stored documents are
    stricter than wire (10.1, 10.3); deprecations carry dates and headers (11.2).
