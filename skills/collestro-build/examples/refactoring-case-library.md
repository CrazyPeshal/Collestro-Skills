# Refactoring Case Library

Part of `collestro-build`. Twelve worked refactoring case studies, each one a structural
change taken in small steps with green tests between the steps, exactly as
[R-BLD-41](../rules/build-rule-catalog.md) and R-BLD-42 require. Each case shows the
starting smell as real code, why it hurts in operational terms, the plan, an intermediate
state mid-refactor, the final state, the tests that protected the work, what was
deliberately left undone, and the regression risks that outlive the change.

This file is about **changing structure without changing behavior**. Its companions:

- [rules/build-rule-catalog.md](../rules/build-rule-catalog.md), section 5, holds the
  refactoring rules themselves (R-BLD-41 to R-BLD-48); cases cite them by number and never
  restate them.
- [examples/annotated-code-examples.md](../examples/annotated-code-examples.md) holds
  BAD/GOOD pairs for code-level defects (validation, errors, idempotency, pagination, N+1,
  caching shape, flags). Where a case here finishes in a shape that file already annotates,
  the case links to the topic instead of re-annotating it.
- [workflows/implementation-workflows.md](../workflows/implementation-workflows.md) holds
  the procedures for behavior changes; a refactor is not a behavior change, and when the
  two must both happen, the refactor lands first as its own change (R-BLD-41).
- [references/testing.md](../references/testing.md) holds the test shapes (Patterns A-D);
  every case here names which pattern protected it.
- [laws/engineering-laws.md](../laws/engineering-laws.md) supplies the vocabulary for why
  a smell hurts (Hyrum, DRY, YAGNI, SOLID); cases cite the law once.
- For API contract changes, the refactoring rules do not apply the same way; work from
  [references/api-and-contract-design.md](../references/api-and-contract-design.md)
  sections 10 and 11 instead, because a wire contract's compatibility rules differ from
  code-internal ones.
## Table of contents

- [How to use the cases](#how-to-use-the-cases)
- [1. Extract a service from a god controller](#1-extract-a-service-from-a-god-controller)
- [2. Replace boolean flags with a state machine](#2-replace-boolean-flags-with-a-state-machine)
- [3. Introduce a repository seam for testing](#3-introduce-a-repository-seam-for-testing)
- [4. Break apart a shared utils dump](#4-break-apart-a-shared-utils-dump)
- [5. Untangle circular imports](#5-untangle-circular-imports)
- [6. Split a monolithic migration](#6-split-a-monolithic-migration)
- [7. Make an implicit contract explicit with types](#7-make-an-implicit-contract-explicit-with-types)
- [8. Remove a premature abstraction](#8-remove-a-premature-abstraction)
- [9. Consolidate duplicated validation](#9-consolidate-duplicated-validation)
- [10. Introduce caching behind an interface](#10-introduce-caching-behind-an-interface)
- [11. Split feature flags from business logic](#11-split-feature-flags-from-business-logic)
- [12. Strangler-fig migration of a legacy endpoint](#12-strangler-fig-migration-of-a-legacy-endpoint)
- [Choosing a case: symptom to case map](#choosing-a-case-symptom-to-case-map)
- [The case card: a reusable plan template](#the-case-card-a-reusable-plan-template)
- [Case-to-rule map](#case-to-rule-map)
- [The common thread](#the-common-thread)
- [Regression risk catalog](#regression-risk-catalog)
- [What these cases deliberately do not cover](#what-these-cases-deliberately-do-not-cover)
- [Maintenance](#maintenance)

## How to use the cases

- **Match the smell, not the domain.** The cases use orders, invoices, and payments
  because those make side effects visible; your domain's names will differ. Match on the
  shape: a 900-line handler, a flag cluster, a utils file everyone imports.
- **Read one case at a time, at the moment you face it.** Each case is self-contained and
  names its own preconditions (mostly: a green suite that covers the area, or the plan to
  build one first).
- **The plan steps are the discipline.** Every case decomposes into single structural
  steps with the suite run between them (R-BLD-42). The intermediate state shown is what
  the code looks like after step N, not a draft to skip past; most cases pass through a
  state that looks redundant (both flags and enum, both old and new path) on purpose.
- **Deliberately-not-done is part of the deliverable.** Each case stops at its stated aim
  (R-BLD-47). The list of what was left alone is what keeps the next reviewer from
  treating the change as unfinished rather than bounded.
- **Regression risks outlive the diff.** Each case ends with the risks that remain true
  after merge, so the next person touching the area knows where the tripwires are.
- **Stacks rotate deliberately.** TypeScript and Python carry most cases; Go appears for
  import cycles, SQL for the migration case, so no case's lesson is mistaken for a
  language quirk.

---

## 1. Extract a service from a god controller

**Context.** Express, TypeScript. `orders.ts` is a single route file of roughly 900 lines:
one handler per route, but each handler validates, queries with raw SQL through the pool,
charges the payment provider, sends email, writes audit rows, and renders the response.
The suite covers three routes end to end; the rest are untested. Aim stated up front
(R-BLD-47): route handlers become thin HTTP adapters over an `OrderService`, with no
behavior change.

**The starting smell.**

```ts
// orders.ts (excerpt; the file repeats this shape for POST /orders, PATCH /orders/:id,
// POST /orders/:id/cancel, GET /orders, GET /orders/:id)
router.post("/orders", async (req, res) => {
  const { customerId, items, couponCode } = req.body;
  if (!customerId || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "customerId and items are required" });
  }
  // ... 40 more lines of ad-hoc checks (item shape, coupon format, quantity caps)
  const cust = await pool.query("SELECT * FROM customers WHERE id = $1", [customerId]);
  if (cust.rows.length === 0) {
    return res.status(400).json({ error: "unknown customer" });
  }
  // pricing: discounts, tax, coupon -- 120 lines inline
  const total = computeSomehow(items, couponCode); // half of it duplicated from invoices.ts
  const pay = await chargeProvider.charge(customerId, total); // fires money
  const ins = await pool.query(
    "INSERT INTO orders (customer_id, total, status) VALUES ($1, $2, 'placed') RETURNING id",
    [customerId, total]
  );
  await pool.query("INSERT INTO audit_log (kind, payload) VALUES ('order_placed', $1)", [
    JSON.stringify({ orderId: ins.rows[0].id, total }),
  ]);
  await mailer.send(cust.rows[0].email, "order-confirmation", { orderId: ins.rows[0].id });
  res.status(201).json({ id: ins.rows[0].id, total });
});
```

**Why it hurts.** Every concern shares one function: a change to pricing retests email
sending by accident; the money charge is unreachable without HTTP and a live database;
the same validation exists in four handlers with drifting copies; the three end-to-end
tests are the only safety net and they are slow; and reviewers cannot tell structure from
behavior in a diff this wide. It is the Law of Demeter broken at file scale, and the
reason every new requirement lands in the same file
([laws/engineering-laws.md](../laws/engineering-laws.md), Single Responsibility).

**The refactoring plan.** Tests stay green between every step (R-BLD-41, R-BLD-42).

1. Run the existing suite; record it green. This is the harness, thin as it is.
2. Add contract tests for the three covered routes at the HTTP boundary (Pattern B in
   [references/testing.md](../references/testing.md)) with a fake payment provider and a
   fake mailer, so the money and email effects become observable without live services.
3. Extract pricing into a pure function `priceOrder(items, couponCode, customer)`; copy
   the inline lines, make the handler call it. Run suite.
4. Extract validation into `parseCreateOrderRequest(body)` returning either errors or a
   typed request; identical messages, identical status codes (R-BLD-46: error text is
   behavior). Run suite.
5. Create `OrderService` with constructor-injected `pool`, `chargeProvider`, `mailer`;
   move the handler's body, verbatim, into `service.createOrder(parsed)`. The handler
   becomes parse, delegate, respond. Run suite.
6. Repeat steps 3-5 for the remaining four handlers, one handler per step, suite after
   each.
7. Delete the now-dead inline code paths; grep for stragglers. Run full suite and lint.

**Intermediate state** (after step 5, before the other handlers move):

```ts
// order-service.ts -- owns domain flow; no Express types appear in this file
export class OrderService {
  constructor(
    private readonly pool: DbPool,
    private readonly chargeProvider: ChargeProvider,
    private readonly mailer: Mailer,
  ) {}

  async createOrder(parsed: CreateOrderInput): Promise<CreateOrderResult> {
    const cust = await this.pool.query("SELECT * FROM customers WHERE id = $1", [
      parsed.customerId,
    ]);
    if (cust.rows.length === 0) {
      return { ok: false, status: 400, error: "unknown customer" };
    }
    const total = priceOrder(parsed.items, parsed.couponCode, cust.rows[0]);
    const pay = await this.chargeProvider.charge(parsed.customerId, total);
    const ins = await this.pool.query(
      "INSERT INTO orders (customer_id, total, status) VALUES ($1, $2, 'placed') RETURNING id",
      [parsed.customerId, total],
    );
    await this.pool.query("INSERT INTO audit_log (kind, payload) VALUES ('order_placed', $1)", [
      JSON.stringify({ orderId: ins.rows[0].id, total }),
    ]);
    await this.mailer.send(cust.rows[0].email, "order-confirmation", {
      orderId: ins.rows[0].id,
    });
    return { ok: true, id: ins.rows[0].id, total };
  }
}

// orders.ts -- the handler after step 5: parse, delegate, respond
router.post("/orders", async (req, res) => {
  const parsed = parseCreateOrderRequest(req.body);
  if (!parsed.ok) {
    return res.status(400).json({ error: parsed.error });
  }
  const result = await service.createOrder(parsed.value);
  if (!result.ok) {
    return res.status(result.status).json({ error: result.error });
  }
  res.status(201).json({ id: result.id, total: result.total });
});
```

**Final code.** After step 6, `orders.ts` is five handlers of 8-12 lines each (parse,
delegate, respond), `order-service.ts` holds one method per operation at 40-80 lines,
`pricing.ts` holds the pure `priceOrder` that `invoices.ts` now imports too (the
duplication from the smell dies here, per the rule-of-three logic in R-BLD-44), and
`wire.ts` constructs the service once with the real pool and providers. The service
returns plain result objects; status mapping lives only in the handlers, which is what
keeps the domain free of HTTP vocabulary.

**What tests protected the work.** The Pattern B contract tests from step 2 (status
codes, response bodies, and the charge/mail effects via fakes) ran after every step; the
pure `priceOrder` gained table tests the day it was extracted (Pattern D boundaries:
empty cart, coupon, cap). The suite's runtime dropped from minutes to seconds once the
service tests replaced most end-to-end runs in the loop; the end-to-end trio stayed as
the final gate.

**What was deliberately NOT done.** No repository layer over the SQL (case 3 is that
refactor, and it needs its own green window); no change to any response field or status
code; no route renames; no restructuring of `invoices.ts` beyond importing the extracted
pricing function; no test framework migration; no parallel extraction of the audit-log
write, which still uses the pool directly and is on the list only if it changes again.

**Regression risks.** Transaction boundaries: the original had none, and this refactor
must not add or remove a transaction silently - if the insert and audit write were
atomic before, they are atomic after, and if they were not, documenting that is a
behavior note, not a refactor (R-BLD-46). Error-message drift: the parse helpers must
emit the original strings byte-for-byte or clients (and the end-to-end trio) will notice.
Hidden globals: any `process.env` read inside the moved body becomes a constructor
parameter or an explicit config object in the same step, or the service is untestable
behind its fakes. The 201/400 mapping must stay in the handler; moving it into the
service is the first step back toward the god object.

---

## 2. Replace boolean flags with a state machine

**Context.** Python, Django-ish models, domain logic in service functions. `Order` carries
four booleans (`is_paid`, `is_shipped`, `is_cancelled`, `is_refunded`) that are set
individually from six call sites; two of those call sites set them in the wrong order and
one forgot `is_shipped` entirely. Aim: one explicit status field with a transition table,
no behavior change beyond making the impossible combinations impossible (which the team
has already agreed is a bug fix, recorded as such per R-BLD-41's exception path).

**The starting smell.**

```python
# models.py
class Order(models.Model):
    is_paid = models.BooleanField(default=False)
    is_shipped = models.BooleanField(default=False)
    is_cancelled = models.BooleanField(default=False)
    is_refunded = models.BooleanField(default=False)
    # ...

# services.py -- six writers, four flags, no central rule
def pay_order(order):
    if order.is_cancelled:
        raise ValueError("cancelled")
    order.is_paid = True
    order.save()

def ship_order(order):
    if not order.is_paid or order.is_cancelled:
        raise ValueError("cannot ship")
    order.is_shipped = True
    order.save()

def cancel_order(order):
    if order.is_shipped and not order.is_refunded:
        raise ValueError("already shipped")
    order.is_cancelled = True   # keeps is_paid True: callers downstream disagree
    order.save()

def refund_order(order):
    if not order.is_paid:
        raise ValueError("not paid")
    order.is_refunded = True
    order.is_paid = False       # one writer unsets it; queries below assume it set
    order.save()

# reports.py -- queries multiply the combinations
Order.objects.filter(is_paid=True, is_refunded=False).count()
Order.objects.filter(is_paid=False, is_refunded=True)  # the refund writer made this work
Order.objects.filter(is_shipped=True, is_cancelled=False)
```

**Why it hurts.** Four booleans are sixteen states; six writers know fragments of the
transition rules; the query layer has to guess which of the sixteen are real (three are:
placed, paid, shipped, plus cancelled and refunded as terminal overlays -- and nobody can
say without reading all of it). Every new writer re-derives the rules and gets one wrong,
which is exactly how `is_paid = False` after refund entered the code. R-BLD-45's
verification question ("can you name the behavior of each flag combination?") fails out
loud. This is Hyrum's Law waiting for a new reader
([laws/engineering-laws.md](../laws/engineering-laws.md)).

**The refactoring plan.**

1. Write characterization tests over the six writers that pin current observable
   behavior, including the disputed combination (refund unsets `is_paid`); the tests
   describe today, not tomorrow. Pattern D, [references/testing.md](../references/testing.md).
2. Add an enum `OrderStatus` and a `status` column alongside the flags; a migration
   backfills it from the flags with the team-agreed mapping. Old code untouched; run
   suite.
3. Add the transition table and one `transition(order, event)` function that validates
   against it and raises on illegal moves. Do not wire it anywhere yet; unit-test the
   table (Pattern D: every legal transition, every illegal one).
4. Switch writers one at a time to call `transition` instead of setting flags; after
   each switch, the flags are still written (redundantly, by the transition helper) so
   old readers are safe; run suite.
5. Switch readers (the three report queries) to `status`; run suite.
6. Drop the flag writes from the transition helper, keep the columns read-only for one
   release with a log line if any code still reads them; run suite.
7. Remove the columns in a later migration, when the read-count log is silent.

**Intermediate state** (after step 4: both representations exist; the transition helper
is the single writer):

```python
class OrderStatus(models.TextChoices):
    PLACED = "placed"
    PAID = "paid"
    SHIPPED = "shipped"
    CANCELLED = "cancelled"
    REFUNDED = "refunded"

# Legal moves, named by the events the domain actually has.
TRANSITIONS = {
    OrderStatus.PLACED: {OrderStatus.PAID, OrderStatus.CANCELLED},
    OrderStatus.PAID: {OrderStatus.SHIPPED, OrderStatus.CANCELLED, OrderStatus.REFUNDED},
    OrderStatus.SHIPPED: {OrderStatus.REFUNDED},
    OrderStatus.CANCELLED: set(),
    OrderStatus.REFUNDED: set(),
}

def transition(order, target: OrderStatus):
    if target not in TRANSITIONS[order.status]:
        raise IllegalTransition(order.status, target)
    order.status = target
    _sync_flags(order)          # step 4 compatibility shim; removed at step 6
    order.save()

def _sync_flags(order):
    order.is_paid = order.status in (OrderStatus.PAID, OrderStatus.SHIPPED)
    order.is_shipped = order.status == OrderStatus.SHIPPED
    order.is_cancelled = order.status == OrderStatus.CANCELLED
    order.is_refunded = order.status == OrderStatus.REFUNDED
```

Note what the intermediate state makes visible: the refund case that used to unset
`is_paid` now maps to `status == REFUNDED`, and the flag sync writes `is_paid = False`
only for exactly the statuses where the old code did -- the characterization tests from
step 1 are what lets the shim be this precise.

**Final code.** The writers are one-liners (`transition(order, OrderStatus.PAID)`), the
reports query `status`, the flags are gone, and `IllegalTransition` carries both states
in its message so the log line answers "who tried to move what from where" without a
debugger. The transition table is the one place a new state or edge can be added, which
is the whole point: the six writers' drifting rule fragments became one named artifact.

**What tests protected the work.** Step 1's characterization suite pinned every writer's
observable outcome, including the two historically wrong call sites (their calls fail
today exactly as they failed before; fixing their call sites is the recorded behavior
change, done separately). Step 3's table tests enumerate every cell of the transition
matrix -- legal moves assert success, illegal ones assert `IllegalTransition` -- and
those tests are the permanent specification of the order lifecycle.

**What was deliberately NOT done.** No workflow-engine library (five states need a dict,
not a dependency; YAGNI); no event log or state-history table (a reporting need, decided
when someone reports on it); no merge of `cancelled` and `refunded` into one terminal
state (the queries distinguish them today); no renaming of `pay_order` and friends (the
public function names are load-bearing for callers); no backfill of historical rows
whose flag combinations were impossible -- their `status` backfills to `CANCELLED` by
the agreed rule and the audit note records that.

**Regression risks.** Rows with flag combinations the backfill maps badly (paid +
cancelled + shipped): the migration must state its precedence rule explicitly
(cancelled wins) and the team signs it off, because silent precedence is a data
decision wearing a refactor's clothes. Anything that queried the flags with raw SQL
outside the ORM misses the migration and keeps reading stale columns -- step 6's
read-log catches stragglers before step 7 removes the columns. External integrations
that read the flag fields through a serialization layer keep working only if that layer
was included in step 5's reader switch; grep for the field names, do not trust the ORM
to be the only reader. And the shim removal (step 6) is exactly the kind of change
Hyrum's Law warns about: someone, somewhere, reads a flag; the release log is the only
net, which is why it exists before the columns die.

---

## 3. Introduce a repository seam for testing

**Context.** Python service functions call SQLAlchemy sessions directly
(`session.query(Invoice)...` in the middle of business rules). The unit tests that exist
spin up a real database, so the "unit" suite takes minutes and fails on migration drift
instead of logic errors. Aim: a narrow `InvoiceRepository` interface with a production
implementation and an in-memory fake, so domain tests run against the fake and the
database is exercised by a smaller integration suite. This is R-BLD-43's seam-first
sequencing applied to a testing need.

**The starting smell.**

```python
# invoices.py
def mark_overdue(session, today):
    cutoff = today - timedelta(days=30)
    invoices = session.query(Invoice).filter(
        Invoice.status == "sent", Invoice.due_date < cutoff
    ).all()
    overdue = []
    for inv in invoices:
        inv.status = "overdue"
        inv.overdue_since = today
        overdue.append(inv)
    session.commit()
    return overdue

def get_open_total(session, customer_id):
    rows = session.query(Invoice).filter(
        Invoice.customer_id == customer_id, Invoice.status.in_(["sent", "overdue"])
    ).all()
    return sum(r.amount for r in rows)
```

```python
# test_invoices.py -- the suite that takes four minutes and breaks on schema drift
@pytest.fixture
def session(engine):
    Session = sessionmaker(bind=engine)
    with Session() as s:
        yield s

def test_mark_overdue(session):
    seed_customer(session, "cus_1")
    seed_invoice(session, "cus_1", amount=100, due_date=date(2025, 1, 1), status="sent")
    overdue = mark_overdue(session, today=date(2025, 3, 15))
    assert [i.id for i in overdue] == [1]
```

**Why it hurts.** Every domain test pays the database tax: setup, teardown, migrations,
transaction isolation, and the four minutes. The suite's failure modes are polluted --
"test failed" means "logic wrong" or "schema drifted" or "another test's rows leaked" --
and nobody can run one test quickly. Meanwhile the domain rules (cutoff arithmetic,
which statuses count as open) are only testable through the widest possible funnel.
Case 1's extracted service has the same disease one layer up: injection of the session
is not a seam if every test needs the real database behind it.

**The refactoring plan.**

1. Name the interface from the call sites that exist, not the ones imagined: for this
   module, `find_sent_due_before(cutoff)`, `find_open_for(customer_id)`,
   `save_all(invoices)`. YAGNI gates the list (R-BLD-47's aim is testability, not a
   generic DAO).
2. Write the fake first as a plain dict-backed class in the test helpers; it implements
   the three methods in about thirty lines. No interface inheritance ceremony needed in
   Python -- a Protocol states the shape.
3. Move each query out of the domain function into `SqlInvoiceRepository`, one method
   per step; the domain function calls the repository. Run suite after each.
4. Switch the domain functions' signatures from `session` to `repo`. Update the
   integration tests (which now construct `SqlInvoiceRepository(session)`) and write new
   fast unit tests against the fake. Run both suites.
5. Delete the old database-backed unit tests whose assertions the new unit tests cover;
   keep one integration test per repository method (Pattern C round-trip in
   [references/testing.md](../references/testing.md)) to keep SQL honest.

**Intermediate state** (after step 3: queries moved; signatures still take `session`):

```python
# repositories.py
class InvoiceRepository(Protocol):
    def find_sent_due_before(self, cutoff: date) -> list[Invoice]: ...
    def find_open_for(self, customer_id: str) -> list[Invoice]: ...
    def save_all(self, invoices: list[Invoice]) -> None: ...

class SqlInvoiceRepository:
    def __init__(self, session):
        self._session = session

    def find_sent_due_before(self, cutoff: date) -> list[Invoice]:
        return self._session.query(Invoice).filter(
            Invoice.status == "sent", Invoice.due_date < cutoff
        ).all()

    def find_open_for(self, customer_id: str) -> list[Invoice]:
        return self._session.query(Invoice).filter(
            Invoice.customer_id == customer_id,
            Invoice.status.in_(["sent", "overdue"]),
        ).all()

    def save_all(self, invoices: list[Invoice]) -> None:
        self._session.add_all(invoices)
        self._session.commit()
```

```python
# invoices.py -- domain side, unchanged signatures in this step
def mark_overdue(session, today):
    repo = SqlInvoiceRepository(session)
    invoices = repo.find_sent_due_before(today - timedelta(days=30))
    for inv in invoices:
        inv.status = "overdue"
        inv.overdue_since = today
    repo.save_all(invoices)
    return invoices
```

**Final code.** Domain functions take a repository and know nothing about sessions:

```python
def mark_overdue(repo: InvoiceRepository, today: date) -> list[Invoice]:
    invoices = repo.find_sent_due_before(today - timedelta(days=30))
    for inv in invoices:
        inv.status = "overdue"
        inv.overdue_since = today
    repo.save_all(invoices)
    return invoices

def get_open_total(repo: InvoiceRepository, customer_id: str) -> int:
    return sum(inv.amount for inv in repo.find_open_for(customer_id))
```

The fake lives in test helpers and is shared by every module's unit tests; the wiring
point (the route handler or job entry) constructs `SqlInvoiceRepository(session)` once.
The database-touching suite shrinks to per-method round-trips plus one end-to-end job
test, and runs on CI's migration-checked image rather than on every developer's laptop
loop.

**What tests protected the work.** The original slow tests ran green after each
query-move step (they were the harness while the seam was built). The new unit tests
against the fake assert the domain rules -- cutoff boundary (due date exactly at cutoff
is not overdue), open-status set, sum over mixed statuses -- in milliseconds (Pattern D
boundaries). The per-method integration tests assert the SQL's round-trip behavior with
realistic values (unicode names, null `overdue_since`), which is the piece the fake
cannot prove (Pattern C, topic C.3 in
[checklists/implementation-gates.md](../checklists/implementation-gates.md) terms).

**What was deliberately NOT done.** No generic base repository class with `get`,
`find_all`, `add` inherited everywhere (that is the premature abstraction of case 8,
recreated on purpose); no eager extraction of repositories for the other nine modules --
this case's scope is invoices, and the pattern spreads when each module's next change
touches it; no switch of the ORM (the SQL dialect knowledge moved, not disappeared);
no attempt to make the fake implement transaction semantics it does not need (the
domain functions here have none).

**Regression risks.** The fake can drift from real SQL behavior: that is the
integration round-trip tests' job to catch, and their per-method scope keeps them
fast. Queries that were accidentally N+1 get hidden, not fixed, by the seam (topic 5
of [examples/annotated-code-examples.md](../examples/annotated-code-examples.md) is
the fix; the seam just makes the call sites honest about where the query lives).
Signature changes (`session` to `repo`) touch every caller -- the type checker or the
integration suite will name each one, which is the point of doing the change in one
step per module rather than a big-bang interface swap. And the Protocol is only a
seam if tests actually use the fake; a repository whose unit tests still construct
the SQL implementation has been refactored in name only -- the review checks for
that, not for the existence of the file.

---

## 4. Break apart a shared utils dump

**Context.** TypeScript. `src/utils/index.ts` is 1,400 lines: date formatting, a currency
parser, six string helpers, two retry wrappers, a UUID generator, invoice math, deep
clone, and a Slack webhook sender -- imported by 90 files via
`import { formatDate, deepClone, retryWithBackoff } from "../utils"`. Aim: one utils dump
becomes topic-owned modules with explicit exports; no behavior change; imports update
mechanically.

**The starting smell.**

```ts
// src/utils/index.ts (the map of the territory)
export function formatDate(d: Date, locale = "en-US") { /* 40 lines, used by 30 files */ }
export function parseMoney(s: string) { /* 60 lines of currency edge cases */ }
export function slugify(s: string) { /* used by cms only */ }
export function deepClone<T>(v: T): T { /* 25 lines, subtle Map/Date handling */ }
export function retryWithBackoff(fn, opts) { /* 45 lines */ }
export function retryImmediate(fn) { /* 12 lines; half copies the other wrapper */ }
export function uuidv4() { /* crypto wrapper */ }
export function computeInvoiceTotal(lines) { /* 80 lines: rounding, tax -- business logic */ }
export function sendSlack(channel, text) { /* fetch to a hardcoded webhook URL */ }
// ... 30 more exports in the same pile
```

**Why it hurts.** The dump is a dependency hub: every file imports the one module, so the
module graph is a star and bundler tree-shaking cannot prune anything reliably; a change
to invoice math risks the date formatter's tests and vice versa; ownership is undefined
(the Slack sender hardcodes a webhook URL that three teams believe they own); tests for
the dump are one 900-line file that nobody dares reorganize; and the name `utils` means
any new code with no home lands there, which is how the pile grew
([laws/engineering-laws.md](../laws/engineering-laws.md), Single Responsibility at
module scale).

**The refactoring plan.**

1. Inventory: list every export with its consumer count (`grep -r "from \"../utils\"")`),
   and mark each export with its topic: dates, money, strings, retry, ids, invoice,
   clone, notify. The inventory is the plan; no move without a topic.
2. Set the aim (R-BLD-47): `utils/index.ts` ends up either deleted or a barrel of
   re-exports kept only for a deprecation window; every export lives in a topic module
   with its own test file.
3. Move the leaves first (lowest consumer count): `slugify` to `strings/slugify.ts`,
   `sendSlack` to `notify/slack.ts` with the URL read from config. Update consumers;
   run suite.
4. Move pure, well-tested helpers next (`formatDate`, `uuidv4`, `deepClone`) one module
   per step, each with its test file moved alongside (R-BLD-48: tests move with the
   code, names unchanged). Run suite after each.
5. The twin retries (`retryWithBackoff`, `retryImmediate`) are rule-of-three candidates:
   profile their callers, keep the two wrappers as one module (`retry/index.ts`) with
   two functions, delete the copied half of the logic only if the characterization
   tests prove equivalence (R-BLD-44's rule: same knowledge, same reason to change).
6. `computeInvoiceTotal` is business logic, not a utility: move it to
   `domain/invoice/total.ts`, and its callers import from there. This is the semantic
   half of the refactor -- the dump hid domain code among helpers, and the move puts it
   where the domain can own it.
7. Leave `utils/index.ts` as a re-export barrel for one release, with a lint rule
   (`no-restricted-imports`) that flags new `from "../utils"` imports; delete the barrel
   when the flag stays silent.

**Intermediate state** (after steps 3-4; the barrel is doing the migration's work):

```ts
// src/utils/index.ts -- now a deprecation barrel, not a home
export { formatDate } from "../dates/format";
export { deepClone } from "../object/clone";
export { retryWithBackoff, retryImmediate } from "../retry";
export { computeInvoiceTotal } from "../domain/invoice/total";
export { sendSlack } from "../notify/slack";
// every remaining export re-exported from its new topic home
```

```ts
// src/dates/format.ts -- the moved code, verbatim, with its tests moved alongside
export function formatDate(d: Date, locale = "en-US") {
  // ... the original 40 lines, unchanged (R-BLD-46)
}
```

**Final code.** No `utils` directory at all: `dates/`, `object/`, `retry/`, `strings/`,
`ids/`, `notify/`, and `domain/invoice/` each hold small modules with single-topic test
files, and the import graph shows real fan-out (thirty files import `dates/format`,
three import `notify/slack`) instead of ninety files importing one hub. The lint rule
graduates from migration tooling to standing policy, so the pile cannot regrow under a
new name (`helpers`, `common`, `lib` are the same disease; the lint rule names them
too).

**What tests protected the work.** Each move was mechanical (code plus its test file,
both via rename), so the moved test files passing unmodified in their new location is
the per-step proof (R-BLD-48). The suite ran after every step; the final full-suite run
plus the bundler's output diff (fewer duplicated chunks) is the evidence block's
payload. `computeInvoiceTotal`'s existing table tests (rounding, tax brackets) moved
with it unchanged and pinned the domain move.

**What was deliberately NOT done.** No rewriting of any helper's body (including the
deep clone's known Map/Date quirks -- behavior-neutral means quirks travel, fixes are
behavior commits); no merging the retry twins beyond colocating them; no new helpers
added while the work was in flight (the lint rule made them illegal, which is how two
attempts to land a new "just one more" export got caught mid-migration); no deletion of
the barrel before the lint flag went quiet for a full release cycle.

**Regression risks.** Circular imports appear where two moved modules import each
other's helper indirectly -- the bundler or `madge` reports them; resolve by moving the
shared leaf down a level, not by copying (case 5 is the deep version of that fix).
Deep-relative imports (`../../utils`) bypassed the barrel in some consumers and break
noisily; the grep inventory must include the dot-dot variants. The barrel's
deprecation window is load-bearing: teams on long-lived branches keep importing the
old path, and deleting it early converts a refactor into a merge conflict generator.
And `sendSlack`'s config move is the one step with a deployment-visible surface (the
URL now comes from environment config): that step is verified in the real environment
per the main skill's verification standard, not just in the suite.

---

## 5. Untangle circular imports

**Context.** Go service with three packages in a cycle: `billing` imports `accounts` for
the customer lookup, `accounts` imports `billing` for `invoice.Paid` notification calls,
and both import `shared` -- which grew until it imported `billing` too (the audit writer).
Go rejects import cycles at compile time, so the team "solved" it by merging packages
until the cycle disappeared from the compiler and into the architecture: one 60-file
package named `core`. Aim: restore `billing`, `accounts`, and a slim `events` package,
with the notification direction inverted through an interface.

**The starting smell.** Two shapes of it; this codebase has both.

```go
// Shape 1: the package merge. One package, 60 files, zero import errors --
// because nothing is separate anymore. Boundaries now exist only as file-name prefixes:
//   billing_invoice.go, accounts_customer.go, audit_writer.go
// and every function can call every other function.

// Shape 2 (in the pre-merge history, and about to regrow): the callback cycle.
package billing
import "app/accounts"

func CloseInvoice(inv *Invoice) error {
    inv.Status = StatusPaid
    return accounts.MarkSettled(inv.CustomerID)   // billing -> accounts
}
```

```go
package accounts
import "app/billing"

func SettleCustomer(c *Customer) error {
    // ...
    return billing.CloseInvoice(c.OpenInvoice())  // accounts -> billing: the cycle
}
```

**Why it hurts.** The merged package has no testable seams (every test compiles the
world), the file-name prefixes are boundaries the compiler cannot enforce, and new code
lands wherever the current author is standing. The cycle itself is the structural
signature of two packages each claiming the other's job: neither billing nor accounts
should know the other initiates work, and until that is untangled, any extraction
(attempts at microservices, module splits) inherits the knot. Conway's Law is not the
excuse here; it is the diagnosis
([laws/engineering-laws.md](../laws/engineering-laws.md)).

**The refactoring plan.** The suite must stay green at every step; in Go the compiler is
a second referee, and every step ends with both passing.

1. Characterize the interactions the cycle carries: the tests that exercise
   CloseInvoice and SettleCustomer's mutual calls (Pattern B at the service boundary,
   [references/testing.md](../references/testing.md)) pin who calls whom and with what
   effects.
2. Inside the merged `core` package, extract `billing` files into package `billing` and
   `accounts` files into package `accounts`, with the cycle still present as function
   calls; this first split compiles only if the mutual calls are temporarily routed
   through one direction. Choose the direction by the ownership rule: **billing owns
   invoices; accounts owns customers; neither owns the other's reaction.** So
   billing -> accounts stays a direct call (billing genuinely needs the customer's
   settle state), and accounts -> billing is the edge that must invert.
3. Introduce `events` package: `events.InvoicePaid` struct and a `Publisher` interface.
   `billing` publishes; nobody imports billing to do it. Compile (cycle now absent in
   code shape; accounts no longer calls `billing.CloseInvoice` directly).
4. In `accounts`, replace the direct `billing.CloseInvoice(c.OpenInvoice())` call with
   publishing `events.CustomerSettled`; a new `flows` package (the composition root)
   subscribes and calls `billing.CloseInvoice`. The sequencing (settle first, then
   close) moves into `flows`, where it is testable without either domain package.
5. Move the audit writer to subscribe to the same events; delete the `shared` import
   back-edge. Run the full suite and the compiler's cycle check (`go vet` plus build).
6. Sweep: grep for remaining cross-package calls of the old names; update docs of the
   package layout (one paragraph: who may import whom).

**Intermediate state** (after step 4; one edge inverted, the other still direct):

```go
// events/events.go
package events

type InvoicePaid struct {
    InvoiceID string
    CustomerID string
    AmountMinor int64
}

type CustomerSettled struct {
    CustomerID string
    InvoiceID string
}

type Publisher interface {
    Publish(evt any)
}
```

```go
// billing/close.go -- billing publishes; it never imports accounts for reactions
func (s *Service) CloseInvoice(inv *Invoice) error {
    inv.Status = StatusPaid
    if err := s.accounts.MarkSettled(inv.CustomerID); err != nil {  // owned edge, stays
        return err
    }
    s.publisher.Publish(events.InvoicePaid{
        InvoiceID: inv.ID, CustomerID: inv.CustomerID, AmountMinor: inv.AmountMinor,
    })
    return nil
}
```

```go
// flows/settle.go -- composition root; this is where sequencing lives now
func (f *Flows) OnCustomerSettled(evt events.CustomerSettled) error {
    inv, err := f.billing.Invoice(evt.InvoiceID)
    if err != nil {
        return err
    }
    return f.billing.CloseInvoice(inv)
}
```

**Final code.** Import graph is a DAG with a stated rule: `events` imports nothing;
`billing` and `accounts` import `events` and their own storage; `flows` imports both and
owns orchestration; nothing imports `flows`. The audit writer subscribes in `flows`'s
wiring, so audit rules change without touching either domain. The 60-file package is
gone; prefixes became packages, and the compiler enforces the boundaries the file names
only suggested.

**What tests protected the work.** Step 1's interaction tests ran against the merged
package and continued to run against the split one (they moved with their subjects,
R-BLD-48). The `flows` tests use fake `Publisher` implementations and fake domain
services to assert sequencing: settle publishes exactly one `CustomerSettled`, close
fires exactly one `InvoicePaid`, audit subscribes to both (the fake records, the test
asserts -- the boundary-mock discipline of topic 12 in
[examples/annotated-code-examples.md](../examples/annotated-code-examples.md), not
mock-everything). A build-tagged cycle detector (`go list -deps` assertion in CI)
prevents the cycle from regrowing silently.

**What was deliberately NOT done.** No message broker (the `Publisher` interface is
in-process; a broker is an infrastructure decision that needs its own change); no event
sourcing or event versioning (Appendix F of
[references/api-and-contract-design.md](../references/api-and-contract-design.md) is
that project, and it applies when events cross a process boundary); no splitting
storage schemas; no attempted untangling of `shared`'s remaining ten utilities (case 4
owns that, and it is a different change).

**Regression risks.** Inverting an edge moves a failure mode: `SettleCustomer` used to
fail loudly if `CloseInvoice` errored (direct call); through the publisher, the failure
lands in `flows`' subscriber error handling, and if that handler swallows errors, the
invoice silently stays open. The subscriber's error path is logged and retried
explicitly in this change, and the interaction tests assert it. Ordering guarantees:
the in-process publisher is synchronous here, preserving the old sequencing; if it
later becomes async, that is a behavior change with its own change entry. Go's compile
time catches import cycles but not call cycles through interfaces -- the CI cycle-check
on the `events` package's dependency list is the cheap guard against re-entanglement
through the new seam.

---

## 6. Split a monolithic migration

**Context.** Postgres. One pending migration file does seven things: creates two tables,
adds three columns to `orders`, backfills `orders.currency`, adds a unique index
concurrently, renames a column, and drops a legacy table. It runs on deploy day, takes
nine minutes in staging, and the deploy runbook says "if it fails, restore from snapshot"
-- which is 40 minutes of downtime for a plan with no middle steps. Aim: one migration
becomes a sequence of independently runnable, independently revertible migrations that
follow the expand-contract discipline (workflow 6 in
[workflows/implementation-workflows.md](../workflows/implementation-workflows.md)).

**The starting smell.**

```sql
-- 20250411_big_bang.sql  (runs in one transaction; the runbook prays)
BEGIN;

CREATE TABLE refunds (id bigserial PRIMARY KEY, order_id bigint NOT NULL, amount_minor int NOT NULL);
CREATE TABLE dispute_notes (id bigserial PRIMARY KEY, dispute_id bigint NOT NULL, body text NOT NULL);

ALTER TABLE orders ADD COLUMN currency text;
ALTER TABLE orders ADD COLUMN total_minor bigint;
ALTER TABLE orders ADD COLUMN region text;

UPDATE orders SET currency = 'USD';                      -- wrong for 12% of rows
UPDATE orders SET total_minor = (total_cents * 100);     -- overflow risk on legacy rows
UPDATE orders SET region = split_part(legacy_region, '-', 1);

CREATE UNIQUE INDEX CONCURRENTLY idx_orders_ref ON orders (customer_id, created_at);  -- illegal in txn

ALTER TABLE orders RENAME COLUMN buyer_id TO customer_id;

DROP TABLE legacy_cart_items;

COMMIT;
```

**Why it hurts.** Three different failure classes share one rollback story: a typo in
`dispute_notes` kills the whole run after the nine-minute backfills already applied; the
unique-index line fails out of hand (`CONCURRENTLY` cannot run inside a transaction, so
this migration never succeeds at all -- the defect is visible on first read, which is
the point of writing migrations as steps); the backfill `UPDATE`s lock rows for
minutes; and `DROP TABLE` is irreversible, standing next to irreversible-adjacent
renames. The checklists' data-readiness gates
([checklists/data-and-database-readiness-part-01.md](../checklists/data-and-database-readiness-part-01.md))
exist precisely because this file would fail all of them at once.

**The refactoring plan.** Each migration is a separate file, numbered, runnable and
revertible alone; the suite green between each applies to the migration test harness
(Pattern C in [references/testing.md](../references/testing.md): schema contract,
round-trip, idempotency, backward compatibility).

1. Split by concern and by expand/contract phase. The rename and the drop are contract
   steps and move to the end of the sequence; creates and additive columns are expand
   steps and come first.
2. Fix the backfills by making them chunked, bounded, and re-runnable: each
   `UPDATE ... WHERE id BETWEEN lo AND hi` loop in its own migration with a committed
   progress marker, so a failure resumes instead of restarting (the idempotency rule
   from Pattern C: run twice, no duplicates, no errors).
3. Move the currency decision out of the migration: the "wrong for 12% of rows" default
   is a data decision, stated and signed off, with the correct region-defaulted mapping
   -- or the migration stops and the decision is unmade. A migration must not sneak a
   judgment call.
4. Run each migration against a snapshot of production-shaped data in staging, timing
   each; anything over the lock budget moves to the chunked path from step 2.
5. Sequence the deploy: expand migrations ship with the current code (which ignores the
   new columns), the code switch reads/writes both representations for one release,
   contract steps (rename, drop) ship after the code depends on nothing old.
6. Write the down-migrations for every step except the drop (the drop's "down" is a
   restore-from-backup, stated in the runbook, scheduled inside the retention window).

**Intermediate state** (the file list after the split; this is the deliverable's spine):

```
20250412_01_expand_refunds.sql          CREATE TABLE refunds, dispute_notes
20250412_02_expand_orders_cols.sql      ADD COLUMN currency, total_minor, region (nullable)
20250412_03_backfill_currency.sql       chunked UPDATE, progress marker, idempotent
20250412_04_backfill_total_minor.sql    chunked UPDATE with overflow guard (WHERE total_cents < 92233720)
20250412_05_backfill_region.sql         chunked UPDATE, split_part logic verbatim
20250412_06_index_unique_ref.sql        CREATE UNIQUE INDEX CONCURRENTLY (own txn, retries on invalid)
20250412_07_code_switch.sql             (no SQL: the release that reads new, writes both)
20250412_08_contract_rename.sql         RENAME COLUMN buyer_id TO customer_id (code already tolerates both)
20250412_09_contract_drop_legacy.sql    DROP TABLE legacy_cart_items (scheduled, backed up)
```

**Final code.** The two representative steps, written the way the rest are:

```sql
-- 20250412_04_backfill_total_minor.sql: bounded, resumable, safe to re-run
DO $$
DECLARE
  batch int := 5000;
  lo bigint;
  hi bigint;
  done bool;
BEGIN
  SELECT COALESCE(MAX(id), 0) INTO lo FROM migration_progress
   WHERE name = 'backfill_total_minor';
  LOOP
    SELECT MAX(id) INTO hi FROM (SELECT id FROM orders WHERE id > lo ORDER BY id LIMIT batch) t;
    EXIT WHEN hi IS NULL;
    UPDATE orders SET total_minor = total_cents * 100
     WHERE id > lo AND id <= hi AND total_cents < 92233720;
    INSERT INTO migration_progress (name, last_id) VALUES ('backfill_total_minor', hi)
      ON CONFLICT (name) DO UPDATE SET last_id = EXCLUDED.last_id;
    lo := hi;
    COMMIT;  -- each batch commits; failure resumes at the marker
  END LOOP;
  done := true;
END $$;
```

```sql
-- 20250412_06_index_unique_ref.sql: own transaction, CONCURRENTLY legal here,
-- with the invalid-index retry the one-shot version could never have
CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS idx_orders_ref ON orders (customer_id, created_at);
-- runbook note: if pg_index.indisvalid is false, DROP the index and re-run this file;
-- do not "fix" a partially built index by adding another one beside it
```

**What tests protected the work.** The migration harness (Pattern C) runs the whole
sequence on an empty database, then on a production-shaped snapshot: schema contract
tests assert every table, column, and index exists after each numbered file; the
idempotency test re-runs 03-05 and asserts no doubled backfills; the overflow guard's
test seeds a legacy row with `total_cents` above the guard and asserts it is skipped
and logged, not corrupted. The rename step's backward-compatibility test runs the
previous release's code against the post-08 schema, which is the expand-contract rule
made executable.

**What was deliberately NOT done.** No change to the currency mapping's business
content (step 3's decision was to make it explicit and signed-off, then keep it); no
partitioning, no new indexes beyond the one already planned; no rewrite of
`split_part` region logic even though it is ugly -- behavior-neutral means the same
values land, and changing the mapping is a data decision for its own change; no
deletion of `total_cents` in this sequence (it contracts in a later change, after the
code stops reading it -- noted in the runbook, not done here).

**Regression risks.** Chunked backfills still take minutes of row locks in aggregate;
the staging timing from step 4 is the evidence, and production apply uses the same
chunk size with a lock-timeout per batch (`SET lock_timeout`) so a surprise contention
pile-up fails fast and resumes rather than queueing the site behind one migration. The
concurrent index build can still fail under long-running transactions; the runbook
step (check `indisvalid`, drop, re-run) is written down because the 3am version of
this failure improvises badly. The rename step is the one that breaks clients of the
database (not the API): any report or dashboard reading `buyer_id` directly must be
listed before 08 ships -- the read-log trick from case 2 applies here too. And the
drop step is the only non-reversible act; its backup-and-verify step is part of the
migration file's runbook block, not tribal memory.

---

## 7. Make an implicit contract explicit with types

**Context.** TypeScript service, strict mode off for historical files. `processOrder`
accepts `order: any`; four string fields carry meaning by convention (`status` values
live in a wiki table, `sku` is `"A-1002"` shaped, `amount` is a number "in cents, we
think"), and the runtime boundary (queue consumer) feeds it JSON nobody typed. Two bugs
in the last quarter: a status typo (`"shiped"`) silently matched nothing, and one caller
passed euros as the amount. Aim: the module's inputs and outputs carry explicit types the
compiler enforces, with validation only at the true boundary; no behavior change.

**The starting smell.**

```ts
// orders-core.ts
export async function processOrder(order: any, deps: any): Promise<any> {
  if (order.status === "paid") {            // the legal values live in a wiki page
    const cents = order.amount;             // cents? euros? one caller disagrees
    await deps.charge(order.customerId, cents);
  }
  if (order.status === "shiped") {          // the typo that shipped; nothing matches
    await deps.ship(order.customerId, order.items);
  }
  return { id: order.id, ok: true };
}

// queue-consumer.ts -- the real boundary
consumer.on("order.created", async (msg) => {
  await processOrder(JSON.parse(msg.body), deps);   // whatever the producer sent, we accept
});
```

**Why it hurts.** Every caller re-derives the shape from reading callers of callers;
the compiler, the one tool that could hold the contract, is told `any` and stays
silent; validation lives nowhere in particular (some callers check, most assume); and
the wiki table for `status` drifts from the code the moment someone adds a value
-- this is the documented-contract rule of
[references/api-and-contract-design.md](../references/api-and-contract-design.md)
section 10.2 applied inside a codebase: tolerant readers require the shape to be
stated, not folklore.

**The refactoring plan.**

1. Characterize: the module's tests (they exist for two branches) run green; add
   boundary tests on the queue consumer asserting what malformed messages do today
   (crash, retry, or swallow -- each is a behavior to pin before typing anything).
2. Write the types from evidence, not aspiration: grep every construction of the order
   object, read the producer's code, and name what exists today -- including the
   fields that are sometimes missing (make them optional in the type; inventing a
   required field here is a behavior change).
3. Turn on strict checking for this module (per-file `strict` via tsconfig override or
   a JSDoc-only path if the file must stay JS); fix the compiler errors by typing, not
   by asserting `as any`.
4. Give the stringly-typed fields their types: a union for `status` built from the
   values the code actually matches on; branded types for `AmountMinorCents` and `Sku`
   so the euro/cents mix-up becomes a compile error.
5. Validate at the true boundary only (the queue consumer, per R-BLD-23): a parse
   function returns either a typed order or a rejected-with-reason result; interior
   code types-only, no repeated runtime checks.
6. Migrate call sites one file per step, suite after each; delete the `any`s last.

**Intermediate state** (after steps 2-4: types exist; the boundary still trusts JSON):

```ts
// types.ts -- the contract, written down where the compiler can hold it
export type OrderStatus = "draft" | "paid" | "shipped" | "cancelled";   // from evidence, typo fixed
export type Sku = string & { readonly brand: "Sku" };
export type AmountMinorCents = number & { readonly brand: "AmountMinorCents" };

export interface Order {
  id: string;
  customerId: string;
  status: OrderStatus;
  amountMinor: AmountMinorCents;
  items: ReadonlyArray<{ sku: Sku; quantity: number }>;
  couponCode?: string;              // optional because two of five producers omit it
}

// parse.ts -- the one runtime gate (R-BLD-23)
export function parseOrder(raw: unknown): Result<Order, ParseError> {
  // schema-driven parse; unknown fields tolerated, known fields checked once
}
```

```ts
// orders-core.ts -- mid-migration: typed core, still called by untyped callers
export async function processOrder(order: Order, deps: Deps): Promise<ProcessResult> {
  if (order.status === "paid") {
    await deps.charge(order.customerId, order.amountMinor);   // cents by type, not by comment
  }
  if (order.status === "shipped") {
    await deps.ship(order.customerId, order.items);
  }
  return { id: order.id, ok: true };
}
```

Note the `shipped` branch: the typo `"shiped"` fixed itself the moment the union type
existed, because the compiler flagged the literal that matched nothing. That is a
behavior change (the branch now runs), and it is recorded as such -- the typo's branch
was dead code and its revival is the change note this case's delivery report carries,
not a silent rider on a refactor.

**Final code.** The boundary is the only place JSON meets trust:

```ts
// queue-consumer.ts
consumer.on("order.created", async (msg) => {
  const parsed = parseOrder(JSON.parse(msg.body));
  if (!parsed.ok) {
    log.warn("order.created rejected", { reason: parsed.error.code, raw: parsed.error.fieldPath });
    return msg.ack();    // poisoned messages are acknowledged, logged, and parked, per current behavior
  }
  await processOrder(parsed.value, deps);
});
```

Interior code has no runtime checks and no `any`; the wiki table for `status` is
replaced by a pointer to `types.ts`; the euro caller's mistake is now a compile error
at their desk instead of a reconciliation meeting at month end.

**What tests protected the work.** Step 1's boundary tests pinned malformed-message
handling (missing fields, wrong types, unknown status) before any type existed, so the
parse function's introduction cannot change rejection behavior silently. The two
branch tests plus the boundary tests ran after every call-site migration. The union
type gained an exhaustive-switch test (Pattern D: every status value hits its branch),
which is the test that would have caught `"shiped"` before production.

**What was deliberately NOT done.** No runtime validation in interior functions (types
plus one boundary parse is the contract; layering checks per function is the disease
case 9 untangles); no typed error taxonomy change (the parse rejection reasons are
internal logs, not a wire contract); no rewrite of the producer side beyond reading it
for evidence (its contract gains a compile-checked import of `Order`, which is the
point); no generic "entity" base types -- the shape is this module's, stated plainly.

**Regression risks.** Over-typing: a field marked required that some producer omits
turns parse rejections into dropped messages; step 2's evidence rule (optional unless
proven universal) and the rejection-log volume in the first release week are the
guard. Branded types spread by copy-paste poorly (`Sku` brand applied to strings that
are not skus); the type's doc comment names what it guards. The typo fix (`"shiped"`
to `"shipped"`) revived a dead branch: any historical message still carrying the typo
now falls through to the default path, which the boundary tests assert is the logged,
acked, parked behavior -- and the producer of those messages was checked and had
shipped only correct values since the fix window. Strict-mode enablement can surface
long-dormant `undefined` paths; those are fixed by typing the truth, not by
assertions, and each fix is a compile-level no-behavior-change confirmed by the suite.

---

## 8. Remove a premature abstraction

**Context.** Python. A `NotificationChannel` abstract base class with one concrete
implementation (`EmailChannel`) and four overrides that exist "for when SMS arrives".
Every change to notification behavior means: update the ABC, update the one subclass,
and re-read the four dead hooks to check none of them mattered. The SMS team, when it
finally arrived, threw the ABC away within a week. Aim: the abstraction collapses to the
one implementation that exists; YAGNI
([laws/engineering-laws.md](../laws/engineering-laws.md)) applied by subtraction.

**The starting smell.**

```python
# notify.py
class NotificationChannel(ABC):
    @abstractmethod
    def render(self, notification: Notification) -> str: ...

    @abstractmethod
    def deliver(self, rendered: str, recipient: Recipient) -> DeliveryReceipt: ...

    def before_deliver(self, notification: Notification) -> None:
        """Hook for subclasses to validate quota."""      # no subclass overrides this

    def on_failure(self, notification: Notification, exc: Exception) -> None:
        """Hook for channel-specific retries."""          # no subclass overrides this

class EmailChannel(NotificationChannel):
    def render(self, notification): return render_email_template(notification)
    def deliver(self, rendered, recipient): return self.smtp.send(recipient.email, rendered)
```

```python
# service.py -- the seam nobody needed, threaded through four call sites
def send_welcome(user):
    channel: NotificationChannel = EmailChannel(smtp)
    channel.before_deliver(WELCOME)
    receipt = channel.deliver(channel.render(WELCOME), recipient_for(user))
    metrics.count("notify.delivered", tags=[receipt.channel_name])
```

**Why it hurts.** The abstraction taxes every change while adding zero capability: one
implementation means the "polymorphism" is always the same call, the hooks are dead
weight readers must check, and the type annotation `channel: NotificationChannel`
promises variety the codebase cannot deliver. It is the wrong abstraction in its
harmless-looking costume -- premature, not wrong from composition (R-BLD-45's failure
mode is the flag-merged variant; this is the speculative-interface variant of the same
law). The cost is concrete: four call sites, one ABC, one subclass, two dead hooks, and
a test file that mocks the ABC's methods to test nothing.

**The refactoring plan.**

1. Prove the claim "one implementation": grep every construction of every
   `*Channel` class and every import of the ABC. The inventory names all call sites;
   if a second implementation exists, this case does not apply (that is case 10's
   shape instead).
2. Capture the seam's observable behavior in tests first: the four call sites'
   outcomes (email rendered and sent, metric counted) via a fake SMTP transport --
   these run green before, during, and after; they are the whole safety net.
3. Inline the render/deliver pair into one module-level function `send_email(...)`
   and point one call site at it. Run suite. Repeat for the other three call sites.
4. Delete the ABC, the subclass, and the dead hooks; delete the ABC-mocking tests
   and keep the transport-faking tests (mock the boundary, not the abstraction --
   topic 12 of
   [examples/annotated-code-examples.md](../examples/annotated-code-examples.md)).
5. Simplify the metric line to the literal channel name; the receipt object shrinks
   to what the callers actually read (two fields).

**Intermediate state** (after step 3, one call site migrated; old and new coexist):

```python
# notify.py
def send_email(notification: Notification, recipient: Recipient, smtp: Smtp) -> DeliveryReceipt:
    rendered = render_email_template(notification)
    return smtp.send(recipient.email, rendered)

# service.py -- one site migrated, three still on the ABC path
def send_welcome(user):
    receipt = send_email(WELCOME, recipient_for(user), smtp)
    metrics.count("notify.delivered", tags=["email"])
```

**Final code.** The whole module is two functions and a dataclass receipt:

```python
# notify.py
def send_email(notification: Notification, recipient: Recipient, smtp: Smtp) -> DeliveryReceipt:
    rendered = render_email_template(notification)
    return smtp.send(recipient.email, rendered)

def recipient_for(user: User) -> Recipient:
    return Recipient(email=user.email, locale=user.locale)
```

Call sites read `send_email(WELCOME, recipient_for(user), smtp)`; the fake SMTP in
tests is the seam (it was always the real seam -- the ABC sat in front of it). When SMS
arrives, the correct structure is a new module with `send_sms` and the call site
choosing explicitly, or case 10's interface -- decided by the second implementation's
reality, not by this module's imagination.

**What tests protected the work.** The transport-faking tests from step 2 assert the
observable outcome per call site (message rendered with the right template, sent to
the right address, metric incremented) and ran unchanged through every step. Their
stability across an abstraction deletion is the evidence that the abstraction carried
no behavior -- which is the definition of premature, and the reason this refactor is
behavior-neutral by construction.

**What was deliberately NOT done.** No "preparation" for SMS: no interface, no enum of
channel types, no strategy table (that is the same mistake leaving through the back
door); no unification of `send_welcome` and `send_password_reset` into one
parameterized notification function (they change for different reasons; R-BLD-45);
no deletion of the delivery-receipt fields nobody reads yet beyond the two the metric
uses -- receipts are wire-ish artifacts and their shape is a separate decision; no
cleanup of the metrics tag vocabulary beyond the literal string.

**Regression risks.** A hidden subclass or duck-typed caller missed by the step 1
inventory (constructing `EmailChannel` under an alias, or calling the ABC's methods
on the class rather than an instance) breaks at import or call time -- the compiler
and the suite both catch it in Python only if the import graph is exercised, so the
full-suite run at step 4, not a targeted run, is mandatory. The `before_deliver` and
`on_failure` hooks are dead today; confirm dead by the inventory, not by assumption --
a subclass in a feature branch overrides `on_failure`, and merging that branch after
step 4 fails its tests loudly, which is the correct and cheap outcome. Metric
semantics: the tag moves from `receipt.channel_name` (dynamic) to a literal; if any
dashboard grouped by that tag expecting future channels, the change note says so --
the dashboard still groups, now on a constant, which is what the code truthfully
produces.

---

## 9. Consolidate duplicated validation

**Context.** Go service. The same order-creation rules (quantity between 1 and 999, SKU
format, coupon expiry) are checked in the HTTP handler, in the gRPC handler, in the
queue consumer, and again in the domain function "just in case" -- four copies with
drifting limits (the HTTP copy says 500 max, the gRPC copy says 999, the queue copy
checks nothing). Each copy builds its own error strings. Aim: one validation function
per aggregate, called once at each boundary, with one error vocabulary; limits become
one definition.

**The starting smell.**

```go
// http.go -- copy 1
func (h *Handler) CreateOrder(w http.ResponseWriter, r *http.Request) {
    var req CreateOrderRequest
    json.NewDecoder(r.Body).Decode(&req)
    for _, it := range req.Items {
        if it.Quantity <= 0 || it.Quantity > 500 {         // limit A: 500
            http.Error(w, "invalid quantity", http.StatusBadRequest)
            return
        }
        if !skuRe.MatchString(it.SKU) {
            http.Error(w, "invalid sku", http.StatusBadRequest)
            return
        }
    }
    // ...
}

// grpc.go -- copy 2, drifted
func (s *Server) CreateOrder(ctx context.Context, req *pb.CreateOrderRequest) (*pb.Order, error) {
    for _, it := range req.Items {
        if it.Quantity <= 0 || it.Quantity > 999 {          // limit B: 999
            return nil, status.Error(codes.InvalidArgument, "bad quantity")
        }
        // no SKU check at all -- the gRPC path lets malformed SKUs through
    }
    // ...
}

// consumer.go -- copy 3, absent: trusts the producer entirely
// orders.go -- copy 4, defensive
func CreateOrder(items []Item, customer Customer) (*Order, error) {
    if len(items) == 0 { return nil, errors.New("no items") }
    for _, it := range items {
        if it.Quantity <= 0 { return nil, fmt.Errorf("quantity %d too small", it.Quantity) }
    }
    // ...
}
```

**Why it hurts.** The rule "how many of one SKU may an order contain" has three
answers depending on the door it walks through, and each answer ships its own error
vocabulary, so clients at different doors cannot share error handling and support
cannot write one macro. The unvalidated queue path is the drift made visible: rules
exist where someone remembered them, not where the design says they live. R-BLD-23
states the MUST (validate at the boundary against one schema); this case is the
cleanup of the codebase that predated it. Rule-of-three long since passed
(R-BLD-44).

**The refactoring plan.** Sequencing note: this refactor has one planned behavior
change -- the gRPC and queue doors gain the rules they were missing, and the HTTP
door's 500 limit becomes the agreed 999 -- and it is recorded as such, in a behavior
commit, separate from the structural commits (R-BLD-41's exception path; the team
signed the alignment).

1. Pin today's behavior per door: table tests asserting current limits and current
   error strings at each boundary (Pattern B). These fail the moment the alignment
   commit lands, which is exactly how the alignment should be verified -- deliberately,
   visible, per door.
2. Write `orderrules.Validate(items []Item) []FieldError` in the domain package: one
   function, one limits file, field-level codes (`OUT_OF_RANGE`, `INVALID_FORMAT`)
   using the error vocabulary of
   [references/api-and-contract-design.md](../references/api-and-contract-design.md)
   section 5.4, translated per transport at the boundary. No behavior change yet: the
   function exists beside the copies, fully tested (Pattern D).
3. Switch the HTTP handler to call it; map `FieldError`s to the same 400 body as
   before for unchanged rules. Run suite (green: rule 500 -> limit file says 500 for
   now; the alignment comes later).
4. Switch the gRPC handler; map field codes to `codes.InvalidArgument` details. Run
   suite.
5. Switch the queue consumer: rejected messages are logged with field paths and parked,
   matching the consumer's existing poison-message behavior. Run suite.
6. Delete the inline copies in the domain function (it keeps only the invariant check
   `len(items) == 0`, which is a domain rule, not a boundary rule -- the distinction is
   stated in a comment).
7. The alignment commit: limits file's quantity max becomes 999 everywhere; step 1's
   table tests for HTTP are updated in the same commit, and the change note names the
   HTTP limit change as the release's one validation-visible delta.

**Intermediate state** (after steps 2-4: one rule set, two doors migrated, limits
still at their old per-door values):

```go
// orderrules/rules.go
const MaxQuantityPerLine = 500 // single definition; the alignment commit changes this one line

var skuRe = regexp.MustCompile(`^[A-Z]-[0-9]{4}$`)

type FieldError struct {
    Field   string
    Code    string // "OUT_OF_RANGE", "INVALID_FORMAT", "REQUIRED"
    Message string
}

func Validate(items []Item) []FieldError {
    var errs []FieldError
    if len(items) == 0 {
        errs = append(errs, FieldError{Field: "items", Code: "REQUIRED",
            Message: "at least one item is required"})
    }
    for i, it := range items {
        if it.Quantity <= 0 || it.Quantity > MaxQuantityPerLine {
            errs = append(errs, FieldError{
                Field:   fmt.Sprintf("items[%d].quantity", i),
                Code:    "OUT_OF_RANGE",
                Message: fmt.Sprintf("quantity must be between 1 and %d", MaxQuantityPerLine),
            })
        }
        if !skuRe.MatchString(it.SKU) {
            errs = append(errs, FieldError{
                Field:   fmt.Sprintf("items[%d].sku", i),
                Code:    "INVALID_FORMAT",
                Message: "sku must match A-1234",
            })
        }
    }
    return errs
}
```

```go
// http.go -- the handler after step 3: one call, per-transport rendering
errs := orderrules.Validate(items)
if len(errs) > 0 {
    renderValidationErrors(w, errs)   // same 400 body shape as before the refactor
    return
}
```

**Final code.** All three doors call `orderrules.Validate`; the limits file holds the
one definition with a comment naming the sign-off; the HTTP renderer, gRPC status
mapper, and queue logger each translate the same `FieldError` list into their
transport's dialect. The domain function's remaining check is the invariant, and its
comment states the layering: boundaries validate shape and limits; the domain
validates invariants that define the aggregate's existence.

**What tests protected the work.** Step 1's per-door table tests were the harness for
the structural steps (unchanged rules, unchanged responses); the rule function's own
Pattern D tests cover the boundary values (0, 1, max, max+1, malformed SKU, empty
list) once, for all doors. Step 7's alignment commit fails exactly the HTTP table
tests that encode the old limit and passes with the updated ones -- the visible,
reviewable signature of the one intended behavior change. The queue door gains its
first-ever rejection tests in step 5, which is new coverage, noted in the evidence
block as such.

**What was deliberately NOT done.** No unified error-shape change at the HTTP door
(the section 5 envelope migration is a contract change; this case keeps byte-identical
bodies until that separate change); no validation library adoption (four rules need a
function, not a framework); no moving SKU format or coupon rules into a "validation
framework" with reflection and tags -- the explicit function is greppable, type-checked,
and boring, which is the point; no change to the gRPC handler's success-path behavior.

**Regression risks.** Consolidating validation can silently tighten a door that was
loose: the queue consumer now rejects messages it previously accepted (malformed
SKUs), and any producer relying on that looseness parks messages instead of creating
orders. The producer inventory is checked before step 5 ships, and the parked-message
dashboard is watched for the first week -- the loosening-vs-tightening asymmetry in
backward-compatibility thinking applies inside a codebase exactly as it does on the
wire. The limits constant is now load-bearing in both directions: a future PR that
changes it changes every door at once, which is the intent, and the file's comment
demands the change note say so. Transports rendering `FieldError`s must keep their
own dialects in sync with the codes the function emits; the mapping functions are
tested per transport (a new code with no mapping is a compile-time-visible gap in the
mapper's exhaustive switch, which is why the mappers use exhaustive switches).

---

## 10. Introduce caching behind an interface

**Context.** Python pricing service. `price_for(sku, region)` queries three tables per
call; the dashboard calls it per row, so a page load makes 90 identical queries. Topic 6
of [examples/annotated-code-examples.md](../examples/annotated-code-examples.md) holds
the target shape of a correct cache (TTL, invalidation, stampede guard); this case is
the refactoring path to it: how to add caching to an existing function without changing
its behavior for any current caller, and how to keep the cache swappable when the
second caller needs different eviction. Aim: one `PriceCache` seam, one memoizing
implementation, call sites unchanged in shape.

**The starting smell.**

```python
# pricing.py
def price_for(sku: str, region: str) -> Price:
    base = db.query("SELECT price FROM base_prices WHERE sku = %s AND region = %s", (sku, region))
    markup = db.query("SELECT pct FROM region_markups WHERE region = %s", (region,))
    discount = db.query("SELECT pct FROM promotions WHERE sku = %s AND active", (sku,))
    return compute(base.price, markup.pct, discount.pct)

# dashboard.py -- the hot loop
def render_rows(skus, region):
    return [{"sku": s, "price": price_for(s, region).minor} for s in skus]
```

**Why it hurts.** Every dashboard page load re-derives the same 30 prices at 3 queries
each; the fix everyone reaches for -- a module-level dict, a `@lru_cache` decorator, or
a global Redis call sprinkled into `price_for` -- hardcodes the policy into the domain
function, makes the function untestable without the cache backend, and silently changes
staleness behavior for every caller including the invoicing job that must always see
fresh numbers. The cache is a policy with owners (who tolerates staleness, for how
long, and who invalidates on price change); smearing it into the hot function is how
"just cache it" becomes a correctness bug with a latency dividend.

**The refactoring plan.**

1. Pin observable behavior: the pricing table tests (Pattern D) and the dashboard test
   that renders rows from seeded data. These must stay green through the whole change;
   the cache must be invisible to every existing assertion.
2. Decide scope with the caller: only the dashboard opts in on day one. The invoicing
   job keeps the uncached path. Opt-in at the call site is what makes the change
   behavior-neutral for everyone else.
3. Define the seam: a `PriceCache` protocol with `get(key)` and `put(key, value, ttl)`
   -- no invalidation API yet (YAGNI: the first implementation is TTL-only; topic 6 of
   the annotated examples is the shape to grow into when invalidation becomes real).
4. Implement `TTLPriceCache` over Redis with the stampede guard from the annotated
   example, and `NullPriceCache` (always miss) for tests and for the invoicing path.
5. Introduce a cached facade function beside the original; dashboard switches to it in
   one step; suite green (the facade returns identical values -- the table tests run
   against both paths in CI for one release).
6. Wire invalidation when the price-write path changes prices (that step is a behavior
   change with its own note: without it, staleness is silent; with it, the TTL and the
   write-path invalidation are both named in the facade's docstring).

**Intermediate state** (after step 5: facade in place, dashboard switched, domain
function untouched):

```python
# pricing_cache.py
class PriceCache(Protocol):
    def get(self, key: str) -> Price | None: ...
    def put(self, key: str, value: Price, ttl_seconds: int) -> None: ...

class NullPriceCache:
    def get(self, key): return None
    def put(self, key, value, ttl_seconds): pass

class TTLPriceCache:            # Redis-backed; stampede guard per annotated example 6
    def __init__(self, redis, ttl_seconds=300):
        self._redis = redis
        self._ttl = ttl_seconds

    def get(self, key):
        raw = self._redis.get(f"price:{key}")
        return Price.from_json(raw) if raw else None

    def put(self, key, value, ttl_seconds):
        self._redis.setex(f"price:{key}", ttl_seconds, value.to_json())

def cached_price_for(sku: str, region: str, cache: PriceCache) -> Price:
    key = f"{sku}:{region}"
    hit = cache.get(key)
    if hit is not None:
        return hit
    fresh = price_for(sku, region)
    cache.put(key, fresh, 300)
    return fresh
```

```python
# dashboard.py -- the one-line switch; the rest of the module is unchanged
def render_rows(skus, region):
    return [{"sku": s, "price": cached_price_for(s, region, price_cache).minor} for s in skus]
```

**Final code.** The seam is the durable artifact; the implementations are policy.
`pricing.py` remains cache-free and testable as pure logic over the database; the
facade takes the cache as a parameter (constructed once in wiring, `NullPriceCache`
in tests that want determinism); the dashboard owns its staleness tolerance by the
ttl it passes at construction. When the invoicing job ever wants a cache, it gets its
own facade instance with its own ttl -- policy per caller, mechanism shared. The
key format lives in one place; the one bug class of cache work (two writers using
different key spellings) is structurally impossible.

**What tests protected the work.** Step 1's tests stayed green throughout, including
the pricing table tests that run against `price_for` directly (uncached path, forever
true). New tests: the facade with a stub cache asserting get-put-miss ordering and
that a hit skips the database (fake `db` counts queries); `NullPriceCache` passthrough;
and a cross-path test running the dashboard render twice -- once uncached, once cached
-- asserting identical rows, which is the behavior-neutrality proof in executable form.
The Redis-backed class's integration test uses a real Redis in CI (Pattern C spirit:
the boundary is real where the behavior lives).

**What was deliberately NOT done.** No decorator on `price_for` itself (the function's
callers include the invoicing path that must never see stale numbers; the decision
belongs to callers, not the mechanism); no write-through or invalidation in the first
cut -- prices change rarely, TTL 300s was signed off as the staleness budget, and the
invalidation wiring joins when the price-write path is next touched (step 6); no
second cache backend; no cache-aside-for-everything sweep of other hot functions --
this case's aim is one function's latency problem, and the pattern generalizes by the
next case that needs it (R-BLD-47's stopping rule).

**Regression risks.** Staleness where freshness was assumed: any future caller of
`cached_price_for` inherits a 300-second window, and the facade's docstring plus the
wiring comment say so loudly -- the review question for new callers is "is staleness
in your contract?" The cache hides outages differently: a Redis failure must degrade
to the uncached path (the facade's try/except logs and falls through), not fail the
page -- that behavior is in the facade's tests, not an afterthought. Key collisions
across environments (staging cache feeding production) are prevented by prefixing the
key with the deployment namespace, which the integration test asserts. And the
cross-path equality test is the one that detects the classic slow poison: someone
edits `price_for` and forgets the cached path can serve results computed by the old
code for up to five minutes after a deploy -- the release runbook notes that cache
flush as the deploy's step, because correctness at deploy time is part of the cache's
contract, not an operations folk remedy.

---

## 11. Split feature flags from business logic

**Context.** TypeScript checkout service. Three flags (`newPricing`, `taxV2`,
`checkoutV3`) are read with `flags.isEnabled(...)` at eleven points scattered through
the pricing, tax, and shipping modules -- sometimes at the call site, sometimes three
layers deep, once inside a loop. Topic 11 of
[examples/annotated-code-examples.md](../examples/annotated-code-examples.md) shows the
rollout hygiene (flag lifecycles, canarying); workflow 7 of
[workflows/implementation-workflows.md](../workflows/implementation-workflows.md) holds
the flag procedure. This case is the code-shape refactor: flags decide at exactly one
point, and business code sees a decision, not a flag. Aim: flag reads move from the
depths to the composition edge; no behavior change for any current flag combination.

**The starting smell.**

```ts
// pricing.ts
export function priceCart(cart: Cart, flags: Flags): Price {
  let total = 0;
  for (const item of cart.items) {
    const base = flags.isEnabled("newPricing")         // read inside a loop
      ? pricingV2(item, cart.coupon)
      : pricingV1(item, cart.coupon);
    total += base;
  }
  if (flags.isEnabled("taxV2")) {                      // read mid-function
    total = taxV2(total, cart.region);
  } else {
    total = taxV1(total, cart.region, cart.customerTaxExempt);
  }
  if (flags.isEnabled("checkoutV3") && cart.items.length > 3) {  // flag + business rule fused
    total -= bulkDiscountV3(cart.items);
  }
  return { total, currency: "EUR" };
}

// shipping.ts, checkout.ts -- 7 more reads of the same three flags
```

**Why it hurts.** The business functions are untestable as business: every test must
construct flag states to reach the code under test, the matrix of flag combinations is
implicit (2^3 paths, none named), and removing a flag after rollout -- the entire point
of the flag lifecycle -- means surgery inside six modules instead of one wiring file.
The fused condition (`checkoutV3 && length > 3`) is the worst shape: nobody can say
whether the discount rule or the flag owns the threshold, so neither the flag cleanup
nor the pricing fix can proceed without the other. R-BLD-45's warning applies at module
scale: flags merged into logic multiply paths invisibly.

**The refactoring plan.**

1. Pin the behavior of every flag combination that can occur today: the flag resolver
   is deterministic in tests, so the suite constructs each combination at the entry
   point and asserts the end-to-end outcome (Pattern B). The suite now names the
   matrix; before it did not.
2. Choose the decision point per flag. The rule: **flags choose implementations;
   implementations do not see flags.** `newPricing` and `taxV2` choose whole functions
   (strategy selection); `checkoutV3` gates a feature's availability (an entry-point
   concern), and its fused threshold moves into the business function where it
   belongs.
3. Extract the variant functions' shared shape so each variant has an identical
   signature (`priceItem`, `applyTax`); the signatures already match, which the
   compiler confirms per extraction. Suite after each.
4. Move flag reads to the composition edge: one `buildPricingPipeline(flags)` in the
   wiring module selects `pricingV1`/`pricingV2` and `taxV1`/`taxV2`; the domain
   functions take the selected functions as parameters. Suite after each move.
5. Un-fuse `checkoutV3`: the entry point checks the flag once (feature available or
   not); `bulkDiscountV3` keeps its `items.length > 3` rule, tested independently of
   any flag. Suite.
6. Sweep shipping.ts and checkout.ts to the same shape; delete the `Flags` parameter
   from every business function signature; the flag object now exists only in wiring
   and tests.

**Intermediate state** (after steps 3-4: selection at the edge, domain flag-free for
two of three flags):

```ts
// wiring/pricing.ts -- the one place flags are consulted for pricing
export function buildPricingPipeline(flags: Flags): PricingPipeline {
  return {
    priceItem: flags.isEnabled("newPricing") ? pricingV2 : pricingV1,
    applyTax: flags.isEnabled("taxV2") ? taxV2 : taxV1,
  };
}

// pricing.ts -- the domain function after the move: pure logic, flag-free
export function priceCart(cart: Cart, pipe: PricingPipeline): Price {
  let total = 0;
  for (const item of cart.items) {
    total += pipe.priceItem(item, cart.coupon);
  }
  total = pipe.applyTax(total, cart.region, cart.customerTaxExempt);
  if (cart.items.length > 3) {
    total -= bulkDiscount(cart.items);    // threshold is business, not flag
  }
  return { total, currency: "EUR" };
}
```

Note the discount un-fusion in this intermediate state: `bulkDiscountV3` became
`bulkDiscount` with the threshold inside, and the entry point's remaining
`checkoutV3` check decides whether the checkout flow (including this discount) is
reached at all. The characterization suite from step 1 is what certifies that the
threshold now runs for all pipelines exactly when it ran before for the flag-on path
-- and the flag-off path's behavior is asserted unchanged too, because step 1 named
that path explicitly.

**Final code.** Business modules (`pricing.ts`, `tax.ts`, `shipping.ts`) contain no
flag reads and take no `Flags` parameter; the wiring module reads each flag exactly
once and constructs the pipeline; the entry point reads the availability flag once.
Flag removal after rollout is now a one-file change (delete the ternary, keep the
survivor) plus deleting the flag definition -- the cleanup that used to be a six-module
surgery becomes a diff a reviewer reads in a minute, which is what keeps the flag
lifecycle actually happening (workflows 7's retirement step, finally cheap enough to
be done).

**What tests protected the work.** Step 1's combination matrix ran at every step; the
per-variant unit tests (pricingV1 vs pricingV2 table tests, tax threshold tests,
bulkDiscount's threshold boundary at exactly 3 and 4 items) are the Pattern D layer
that the fused flag had made unreachable for the discount rule. The wiring module's
tests assert the mapping (flag on -> v2 function), which is now the entire flag logic
surface -- eleven reads became three tested mappings.

**What was deliberately NOT done.** No flag deletion (the flags are live; removal is
the rollout's decision, per workflow 7 and topic 11 of the annotated examples, and
this refactor only makes it cheap); no unification of the three flags into one
"checkoutV4" bundle (bundling is a rollout-semantics decision owned by the flag
dashboard's audience definitions, not a code-shape refactor); no config-service
migration; no change to default flag values; no touching the once-in-a-loop read
beyond hoisting it -- `priceItem` selection is per-request, not per-item, and the
characterization suite is what proves per-request selection preserves the loop's
behavior (the flag was never going to flip mid-loop; now it cannot).

**Regression risks.** Selection timing: reading the flag once at the edge freezes the
choice for the whole request; if any flag was designed to flip mid-request (a support
kill-switch that toggles between pricing and tax), that behavior is lost -- the
inventory step checks each flag's resolver for per-request variability, and a flag
that truly must flip mid-request keeps its read at the point of use, with a comment
naming why (this case found none, and the finding is recorded). Dead combination
paths: the matrix test names combinations nobody uses; keep them -- they are the
removal checklist for the flag lifecycle, not dead weight. And the pipeline object is
a new coupling point: a variant function whose signature drifts breaks the pipeline
type at compile time, which is the cheap failure mode, and deliberately preferred to
the runtime silence the scattered reads provided.

---

## 12. Strangler-fig migration of a legacy endpoint

**Context.** Python monolith. `GET /v1/orders` is a 2019-era Flask view: raw SQL string
assembly from nine query parameters, CSV or JSON output by a `?format=` flag, no
pagination (full table dumps), and an error surface of bare strings. The new FastAPI
service needs the same endpoint under the same URL with the same response shape for
existing clients -- but the implementation moves to the new codebase's domain layer,
with cursor pagination added behind an opt-in parameter. Aim: clients keep working
unchanged until they opt into the new pagination envelope; the legacy view dies on a
date. This is the implementation-side twin of versioning and sunset in
[references/api-and-contract-design.md](../references/api-and-contract-design.md)
sections 2, 10, and 11.

**The starting smell.**

```python
# legacy_orders.py (2019, load-bearing, feared)
@orders_bp.route("/v1/orders")
def list_orders():
    params = request.args
    sql = "SELECT * FROM orders WHERE 1=1"
    if "customer_id" in params:
        sql += " AND customer_id = '%s'" % params["customer_id"]   # injection-shaped
    if "status" in params:
        sql += " AND status = '%s'" % params["status"]
    if "from" in params:
        sql += " AND created_at >= '%s'" % params["from"]          # name collides with
    if "min_total" in params:                                      # nothing; toThisDay
        sql += " AND total_cents >= %s" % params["min_total"]
    rows = db.execute(sql).fetchall()
    if params.get("format") == "csv":
        return csv_response(rows)                                   # streams 400k rows
    return json_response([dict(r) for r in rows])                   # also 400k rows
```

**Why it hurts.** The endpoint is the worst code and the most traffic; every fix
(parameterized SQL, limits, consistent filters) is a behavior change for clients nobody
can enumerate; the full-table dumps are the database's biggest query; and the CSV
branch duplicates the response logic nobody wants to touch twice. The team's previous
rewrite attempt died the standard death: a "v2" endpoint nobody migrated to, because
migration was always somebody else's sprint. The strangler pattern exists for exactly
this knot: route traffic through a facade that can shift implementation per request,
while the observable contract stays fixed until clients opt into changes
(section 10's compatibility rules decide what "fixed" means here).

**The refactoring plan.** Deployments are the steps; the suite green between each, plus
a traffic shadow and a per-tenant kill switch (topic 11 of the annotated examples is
the flag hygiene this uses).

1. Record the legacy contract exactly: golden-response tests (Pattern B) capture
   real responses for a matrix of parameter combinations (all nine params, absent
   params, bad values, CSV branch), byte-for-byte. These are the migration's oracle;
   the legacy view is the spec.
2. Wrap the legacy view behind a routing facade: the URL serves a shim that calls the
   legacy code path. No behavior change; the shim exists so later steps can choose
   implementations per request. Deploy; suite green; traffic unchanged.
3. Implement the new path in the new service: `NewOrdersQuery` with parameterized SQL,
   cursor pagination over `created_at DESC, id DESC` (section 3 of the API reference),
   and a translation layer that emits the legacy JSON shape field-for-field
   (compatibility rules, section 10.1: the legacy shape is frozen; additive fields
   only).
4. Shadow: the facade calls both paths, serves legacy, logs response diffs of the new
   path against golden fixtures. Diff rate goes to zero on the fixture matrix before
   any client is switched.
5. Switch by tenant: the facade's flag (`orders_v2_read`, tenant list) routes listed
   tenants to the new path. Canary one internal tenant, then the smallest external
   one; the kill switch is a config revert, not a deploy. Suite runs both paths
   per tenant flag.
6. Add the opt-in pagination: a `cursor` parameter the legacy view never accepted
   routes to the new envelope (additive, per 10.1); responses document it; clients
   migrate on their own clock.
7. Sunset the legacy path: percentage routing rises to 100, the legacy code is deleted,
   the facade thins to a plain route, and the deprecation note for the `format=csv`
   branch and the unbounded dumps goes out with `Sunset` dates (section 11.2-11.4).

**Intermediate state** (after step 5: the facade mid-migration; both paths alive):

```python
# orders_route.py -- the facade: decision at the edge, both implementations behind it
@orders_bp.route("/v1/orders")
def list_orders():
    params = request.args
    if "cursor" in params or tenant_in_rollout(current_tenant(), "orders_v2_read"):
        result = new_orders_query.list(translate_legacy_params(params))
        return render_legacy_shape(result)          # frozen legacy JSON shape
    return legacy_list_orders()                      # the 2019 view, untouched until step 7
```

```python
# new_orders.py -- the new implementation; parameterized, paginated, translatable
class NewOrdersQuery:
    def list(self, q: LegacyParams) -> CursorPage[Order]:
        return self.repo.find_page(
            customer_id=q.customer_id, status=q.status,
            created_after=q.from_, total_min=q.min_total,
            sort="-created_at,id", cursor=q.cursor, limit=q.limit or DEFAULT_LEGACY_LIMIT,
        )

def render_legacy_shape(page: CursorPage[Order]) -> Response:
    rows = [legacy_row(o) for o in page.items]       # legacy field names, legacy nulls
    return json_response(rows)
```

Note what the facade does and does not decide: it chooses the implementation per
request (that is its whole job), it does not reshape responses (that is
`render_legacy_shape`'s frozen contract), and the tenant flag is read once per request
-- the same flag-at-the-edge rule as case 11, applied to routing.

**Final code.** After step 7: one route function calling `new_orders_query` through
the legacy translator; the 2019 file is deleted; the golden-response tests now run
against the surviving path and are the permanent regression suite for the legacy
shape; the `cursor` parameter and its envelope are documented (API reference, sections
3 and 10), and the CSV branch's sunset follows the section 11 ladder with its own
date. The facade's diff-rate dashboard is retired with the migration and its fixture
matrix graduates into the contract tests.

**What tests protected the work.** Step 1's golden responses are the whole migration's
safety device: the new path was certified against them in CI (step 4) and in the
shadow (logged diffs) before any tenant moved; per-tenant canary assertions ran the
golden matrix through the facade with the tenant flag set both ways. The new path's
own unit tests (cursor traversal under concurrent inserts, filter combinations) are
Pattern B/D and exist independently of the legacy shape. The CSV branch kept its
golden files until its sunset -- and its removal is a separate change with its own
note, not a rider on the JSON migration.

**What was deliberately NOT done.** No field renames or casing fixes in the legacy
shape (the 2019 snake_case with its odd nulls is frozen; the fix is a v2 envelope for
opted-in clients, which is section 10.1's row-by-row discipline); no injection-fix
announcement in the legacy path itself (the parameterization lands with the new path;
the legacy path is fenced, not repaired -- repairing it is behavior change on the way
to deletion); no bulk client migration (tenants move on their own clock; the rollout
flag is the mechanism); no deletion of the `min_total`/`from` parameter names even
though the reserved grammar would call them `total_min`/`created_after` -- the legacy
names are contract; the new names appear only in the opt-in envelope's documentation.

**Regression risks.** Parameter translation is where the two paths disagree in
subtle ways: `from` accepts three date formats in the legacy code (it is parsed by
tolerant SQL), and the new path must accept all three until the doc says otherwise
-- the golden matrix includes all three, and the first missing format showed up as a
shadow diff, which is the shadow doing its job. Order stability: the legacy path's
implicit ordering (whatever SQL returned) differed from `created_at DESC, id DESC`
for same-second rows; golden files caught it, and the translator adds the id
tie-breaker only where the legacy order was demonstrably unstable -- the note is in
the delivery record, because ordering is observable behavior (Hyrum's Law). The
tenant rollout flag must be read consistently across replicas (config-cache lag
means a tenant can straddle both paths for seconds; both paths are correct, so the
risk is only confusion in diff dashboards, noted in the runbook). And the last step
-- deleting the legacy code -- is where this pattern usually stalls: the deletion has
a date, the percentage routing reaches 100 on that date, and the code goes; leaving
"just in case" legacy paths alive is how the strangler strangles itself.

---

## Choosing a case: symptom to case map

The symptom is what you observe in review or in a diff; the case is the plan that
applies. Symptoms not listed here are not cases; they are bugs or behavior changes and
belong to the debugging or build disciplines instead.

| Symptom | Case | First check before starting |
|---|---|---|
| One route file over 500 lines; every requirement lands there | 1 | Which routes have any test at all? |
| Two or more booleans describing one lifecycle; writers scattered | 2 | Can you name every combination the DB actually contains? |
| "Unit" tests need a database; suite measured in minutes | 3 | What does the slow suite currently catch that a fast one would miss? |
| A `utils`/`helpers`/`common` module with 20+ exports and 50+ importers | 4 | Which exports are business logic in disguise? |
| Two packages (or one giant package) that must not depend on each other but do | 5 | Which direction of the dependency is essential, which is reaction? |
| One migration file with 5+ concerns, or a runbook that says "restore from snapshot" | 6 | Which steps are expand, which are contract? |
| `any` at a boundary; stringly-typed fields with wiki-documented values | 7 | What do malformed inputs do today? |
| An interface with one implementation and hooks nobody overrides | 8 | Confirm one implementation by grep, not by memory |
| The same rules checked in three places with drifting limits | 9 | Which door is loose, and who depends on the looseness? |
| Hot function re-queries per call; someone proposes "just cache it" | 10 | Which callers can tolerate staleness, which cannot? |
| Flag reads at 5+ points inside business modules | 11 | Does any flag need to flip mid-request? |
| Worst legacy code has the most traffic; a previous rewrite died | 12 | What is the exact observable contract today? |

## The case card: a reusable plan template

Every case above follows this card; when a refactor does not fit a listed case, fill the
card in and it becomes case-shaped anyway (or reveals that it is not a refactor):

1. **Aim, one sentence** (R-BLD-47): what gets simpler -- complexity, duplication, or
   risk -- measured by something checkable.
2. **Harness first:** the tests that prove behavior-neutral, written or verified green
   before step one; name the pattern from
   [references/testing.md](../references/testing.md).
3. **Steps, one structural change each** (R-BLD-42), suite green between; each step's
   diff is reviewable alone.
4. **Behavior changes are named, not smuggled:** anything observable that changes --
   error strings, statuses, revived branches, tightened validation -- is its own commit
   with its own note (R-BLD-41, R-BLD-46).
5. **Intermediate states are legitimate:** redundancy between old and new is the
   migration's scaffolding; it exists for a stated duration and has a removal step.
6. **Stop at the aim:** the deliberately-not-done list is written down, with triggers
   for what would revisit it.
7. **Evidence block:** what ran, what was verified in the real environment, what was
   not verified, per workflow 11 of
   [workflows/implementation-workflows.md](../workflows/implementation-workflows.md).
8. **Risks outlive the diff:** the residual risks are recorded where the next author
   will read them (module docstring, runbook, or the risk catalog below).

## Case-to-rule map

| Rule | Cases that exercise it most directly |
|---|---|
| R-BLD-41 (refactor only with green tests; separate behavior commits) | all; visible in 7 (revived branch) and 9 (limit alignment) |
| R-BLD-42 (one structural step, suite after each) | all; the intermediate states are the evidence |
| R-BLD-43 (create the seam before behavior that needs it) | 3 (repository), 10 (cache), 11 (pipeline), 5 (events) |
| R-BLD-44 (rule of three; do not merge different-reasons copies) | 4 (retry twins), 9 (validation), 1 (pricing) |
| R-BLD-45 (do not unify through flags) | 11 (flag extraction), 2 (flag states) |
| R-BLD-46 (behavior-neutral, provable by diff) | 1, 4, 7, 8, 10; stated explicitly in each |
| R-BLD-47 (stop when the aim is reached) | 8 (deleting a premature abstraction), 10, and every deliberately-not-done list |
| R-BLD-48 (tests move with code, names stable) | 4 (barrel migration), 5 (package split) |

## The common thread

Strip the domains and the twelve cases are one method:

- **Name the behavior before moving the code.** Every case's step one is a harness --
  golden responses, characterization tests, per-door tables, combination matrices --
  because a refactor is only as safe as the observations it preserves.
- **Put the decision at one edge.** God controllers, scattered flags, tangled imports,
  and smelly migrations all share the defect that a decision is made in many places;
  the fix is always one named place (service, transition table, composition root,
  facade, pipeline) with the rest as delegation.
- **Let redundant intermediates carry the migration.** Both flags and enum, barrel and
  topic modules, facade and legacy view: the overlap is not mess, it is the mechanism,
  and every case schedules its removal instead of leaving it to discipline.
- **Behavior changes are counted and named.** Refactors that claim neutrality while
  changing observables are the expensive lie; each case that must change behavior
  (limits aligning, typo branch reviving, a door tightening) isolates it into its own
  commit where the diff and the tests make it loud.
- **Stop on purpose.** The deliberately-not-done sections are not disclaimers; they are
  the stopping condition (R-BLD-47) written where the next reader can see the boundary
  of the change and the triggers that would extend it.

## Regression risk catalog

The risks that recur across cases, collected once; each case's own risk section names
which of these it carries plus its specific ones.

| Risk | Cases | Standing mitigation |
|---|---|---|
| Error strings, statuses, or ordering drift | 1, 4, 6, 9, 12 | Golden fixtures and byte-for-byte assertions on every message clients or alerts match (R-BLD-46; Hyrum's Law) |
| Tightening a door someone depended on being loose | 9, 12 | Producer/consumer inventory before the change; parked-message or rejection dashboards watched for a release week |
| Overlap removal too early (barrel, flags, shim deleted ahead of readers) | 2, 4, 11, 12 | Removal steps carry their own read-count log or lint flag, and are gated on silence |
| Backfill and precedence decisions smuggled into migrations | 2, 6 | Precedence rules stated and signed off; chunked, resumable, re-runnable steps; staging timing evidence |
| New seam unused by tests (refactor in name only) | 3, 10, 11 | Review checks the tests construct the fake, not the real implementation |
| Decision-at-the-edge freezing a choice that had to vary | 10, 11, 12 | Per-request variability checked in the inventory step; exceptions documented at the point of use |
| Deploy-time correctness (cache flush, index validity, flag straddle) | 6, 10, 12 | Runbook steps inside the change's delivery note, not tribal memory |
| The last step (deletion) deferred forever | 4, 5, 11, 12 | The deletion has a date, a trigger (lint silence, 100% routing), and an owner in the change note |

## What these cases deliberately do not cover

- **Performance rewrites** (algorithm changes, query-plan work): they change observable
  timing behavior by definition and belong to profiling changes with their own
  verification, not to behavior-neutral refactors. Case 10 touches latency only by
  adding an opt-in cache with signed-off staleness.
- **API contract changes**: versioning, compatibility, and sunset are contract
  decisions in
  [references/api-and-contract-design.md](../references/api-and-contract-design.md);
  case 12 migrates an implementation under a frozen contract rather than changing the
  contract.
- **Database re-platforming** (engine swaps, sharding): data movement with downtime
  budgets is its own discipline; the database-readiness checklists
  ([checklists/data-and-database-readiness-part-01.md](../checklists/data-and-database-readiness-part-01.md)
  through part 03) carry that surface.
- **Test-suite rewrites** (framework migrations, coverage drives): R-BLD-48 governs
  moving tests with code; adopting a new runner or restructuring suites wholesale is a
  dependency change (workflow 4) with its own evidence block.
- **Organizational splits** (team boundaries, service extraction beyond one endpoint):
  case 12 is one endpoint's strangler; a service-level split is a program of work that
  borrows these shapes but adds rollout, ownership, and ops decisions this library
  does not pretend to rule on.

## Maintenance

- New cases join when a refactor shape recurs in real work and the existing twelve do
  not cover it; the bar is a completed migration with its harness, intermediates, and
  residual risks documented -- a retrospective, not a proposal.
- Cases are edited only with green evidence: if practice contradicts a case's step
  sequence, the correction records what actually ran (the same discipline the rule
  catalog applies to its rules).
- The case map and rule map update with every case addition; a case that cannot be
  matched from the map is filed wrong.
- Cross-file authority is unchanged: rules win over cases
  ([rules/build-rule-catalog.md](../rules/build-rule-catalog.md)), test patterns win
  over test descriptions ([references/testing.md](../references/testing.md)), and a
  case contradicting either is corrected, not argued.

## Appendix A: The twelve cases at a glance

| # | Case | Stack | Smell in one line | Durable artifact |
|---|---|---|---|---|
| 1 | Extract a service from a god controller | TypeScript | 900-line route file owning every concern | Thin handlers over an injected `OrderService` |
| 2 | Replace boolean flags with a state machine | Python | Four booleans, six writers, sixteen unnamed states | One `status` column plus a transition table |
| 3 | Introduce a repository seam for testing | Python | Domain tests pay the database tax | `Protocol` repository with a dict-backed fake |
| 4 | Break apart a shared utils dump | TypeScript | 1,400-line dependency hub named `utils` | Topic-owned modules; barrel retired by lint flag |
| 5 | Untangle circular imports | Go | Package merge hid the cycle; reactions invert ownership | `events` + `flows` composition root; DAG enforced |
| 6 | Split a monolithic migration | SQL | Seven concerns, one transaction, one rollback story | Numbered expand/contract sequence, resumable backfills |
| 7 | Make an implicit contract explicit with types | TypeScript | `any` at the boundary; wiki-documented strings | Branded types plus one parse at the true boundary |
| 8 | Remove a premature abstraction | Python | ABC with one implementation and dead hooks | Two plain functions; the fake was always the seam |
| 9 | Consolidate duplicated validation | Go | Four drifting copies of the same rules | One `Validate` with a limits file and per-door renderers |
| 10 | Introduce caching behind an interface | Python | Cache policy smeared into the hot function | `PriceCache` seam; policy per caller, mechanism shared |
| 11 | Split feature flags from business logic | TypeScript | Eleven flag reads inside six business modules | Pipeline built at the wiring edge; domain flag-free |
| 12 | Strangler-fig migration of a legacy endpoint | Python | Worst code, most traffic, unenumerable clients | Golden-response oracle; facade; dated legacy deletion |

## Appendix B: Recording a new case

When a refactor shape recurs and none of the twelve fit, record it with this template;
the prompts are the case structure itself, so a completed migration fills it by
answering honestly:

- **Aim (one sentence).** What got simpler -- complexity, duplication, or risk -- and
  how a reader checks it (R-BLD-47).
- **Starting smell.** The real code sketch, shortened but not sanitized; plausible
  defects keep their plausibility.
- **Why it hurts.** The operational cost: incidents, review cost, test cost, blocked
  work -- not aesthetics.
- **The plan.** Numbered steps, one structural change each, with the harness named at
  step one; note where the suite ran and where it was skipped and why.
- **Behavior changes found en route.** Every observable that changed, its own entry:
  what changed, why it could not stay neutral, which test now pins it.
- **Intermediate state.** The snapshot that shows the redundancy mid-flight; the
  scaffolding and its removal step.
- **Final state.** The durable artifact and what the next change to this area looks
  like now.
- **Deliberately not done.** The stopping condition and the triggers that would revisit
  each deferred item.
- **Residual risks.** What stays true after merge; where the next author reads it.
- **Evidence block.** The workflow 11 template from
  [workflows/implementation-workflows.md](../workflows/implementation-workflows.md),
  filled: commands run, environments exercised, what was not verified.

A case that cannot fill the intermediate-state or residual-risks sections was not run
as a refactor; it is a rewrite, and it belongs in the build discipline's records
instead.

## Appendix C: Reading order for the first visit

If this file is being read because a specific smell is in front of you, use the map in
"Choosing a case" and read only that case plus the case card. If it is being read to
learn the discipline rather than to solve one instance, this order works:

1. The case card ("The case card: a reusable plan template") -- the method in eight
   steps.
2. Case 1 -- the most common shape, and the clearest demonstration of harness-first
   sequencing.
3. Case 7 -- because implicit contracts are the defect behind half the others; typing
   the boundary is often the precondition for the rest.
4. Case 12 -- the largest surgery, and the one that shows how the red-green discipline
   scales to migrations that take weeks.
5. The common thread and the risk catalog -- the summary that makes the other nine
   cases recognizable without reading each in full.

After the first visit, the file is a lookup table, and the map at the top is the only
part that needs re-reading.
