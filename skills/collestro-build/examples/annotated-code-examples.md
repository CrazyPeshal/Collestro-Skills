# Annotated Code Examples

Part of `collestro-build`. This file holds twelve worked examples, each pairing a BAD
implementation with a GOOD one and annotating both inline. The rules that make each GOOD
version correct are cited by number from [rules/build-rule-catalog.md](../rules/build-rule-catalog.md);
the procedures for building these things live in
[workflows/implementation-workflows.md](../workflows/implementation-workflows.md); the test
shapes that verify them live in [references/testing.md](../references/testing.md). This file
is where the rules meet real code: it shows each failure as it actually appears, not as a
one-line rule summary implies it.

Use it two ways. Before writing code, open the topic that matches the change in front of
you and treat the GOOD block as the target shape. During review, match every `PROBLEM`
marker against the diff; a marker that also appears in the change is a named defect, and
the correction is already written in the GOOD block beside it.

## Table of contents

- [How to read the annotations](#how-to-read-the-annotations)
- [1. Input validation at an API boundary (TypeScript and Python)](#1-input-validation-at-an-api-boundary-typescript-and-python)
- [2. Error handling and typed errors](#2-error-handling-and-typed-errors)
- [3. Idempotency keys for payments](#3-idempotency-keys-for-payments)
- [4. Pagination correctness: offset versus cursor](#4-pagination-correctness-offset-versus-cursor)
- [5. Fixing the N+1 query](#5-fixing-the-n1-query)
- [6. A caching layer with invalidation](#6-a-caching-layer-with-invalidation)
- [7. A background job with retries and a dead-letter queue](#7-a-background-job-with-retries-and-a-dead-letter-queue)
- [8. A concurrency-safe counter and the race behind it](#8-a-concurrency-safe-counter-and-the-race-behind-it)
- [9. Secrets handling in configuration](#9-secrets-handling-in-configuration)
- [10. Logging that helps debugging without leaking](#10-logging-that-helps-debugging-without-leaking)
- [11. Feature-flagged rollout of a risky change](#11-feature-flagged-rollout-of-a-risky-change)
- [12. Test doubles done right: mock boundaries, not internals](#12-test-doubles-done-right-mock-boundaries-not-internals)
- [Cross-example themes](#cross-example-themes)
- [How these examples connect to the rest of collestro-build](#how-these-examples-connect-to-the-rest-of-collestro-build)
- [Quick index by situation](#quick-index-by-situation)
- [Keeping this file maintained](#keeping-this-file-maintained)
- [Appendix A: Annotated micro-fixes](#appendix-a-annotated-micro-fixes)
- [Appendix B: Reviewer prompts for this file](#appendix-b-reviewer-prompts-for-this-file)
- [Appendix C: A worked pass over one change](#appendix-c-a-worked-pass-over-one-change)

## How to read the annotations

Every topic has the same five parts:

1. **Context.** The situation, the stack, and the rules that govern it.
2. **BAD.** Plausible code that passes the happy path and a quick review, and fails in
   production. Inline comments carry the exhibit: each `PROBLEM-n` marker names a concrete
   defect and its consequence, not a style preference.
3. **GOOD.** The corrected shape. Each `RATIONALE-n` marker explains why the line is
   written that way; where a rationale answers a specific problem it repeats the number.
4. **Why it matters.** The cost of the BAD version in operational terms: wrong data,
   incidents, pages, lost hours.
5. **Edge cases.** Inputs and situations the GOOD version handles or deliberately leaves
   open, so no one mistakes an example for a complete specification.

Marker rules:

- `PROBLEM-n` and `RATIONALE-n` are numbered per topic. "See PROBLEM-3" always means the
  topic you are reading, never another one.
- The comments are the load-bearing text. The code is minimal but realistic; copy the
  shape, not the lines.
- BAD blocks are deliberately plausible. That is the point: a defect that only appears in
  obviously broken code teaches nothing, and most real defects ship inside code that
  looked fine in review.
- Language coverage: TypeScript and Python carry most topics; SQL, Go, YAML, and shell
  appear where they are the natural home. Per-language gate items for JavaScript and
  TypeScript, Python, Go, and Kotlin live in
  [checklists/implementation-gates.md](../checklists/implementation-gates.md).
- Nothing here overrides the rule catalog. If a GOOD block and a rule disagree, the rule
  wins and the example is wrong; see the maintenance section at the end of this file.

---

## 1. Input validation at an API boundary (TypeScript and Python)

**Context.** A `POST /orders` endpoint takes a cart of items and an optional coupon code.
Two stacks do the same job: an Express handler in TypeScript and a FastAPI handler in
Python. The boundary rule is the same in both: the handler trusts nothing about the request
body, validates it once against an explicit schema, rejects what does not fit, and hands
the rest of the code values it never has to re-check. Governed by R-BLD-23 (validate at
the boundary) and R-BLD-24 (map failures to the error contract); tested with Pattern B in
[references/testing.md](../references/testing.md).

### BAD

```ts
// BAD: the handler is an open door. Everything below is one file,
// but the same mistakes appear in every language.
import { Request, Response } from "express";

export async function createOrder(req: Request, res: Response) {
  // PROBLEM-1: req.body is typed `any` and never checked. A client
  // that sends {"items": "3 widgets"} reaches this line and the
  // failure appears later as "items.length is not a function" -- a
  // bug report about a symptom, not the cause.
  const { items, coupon } = req.body;

  // PROBLEM-2: fields are repaired instead of validated. Negative or
  // zero quantities are silently floored to 1, so the client never
  // learns its payload was wrong and the order is placed anyway.
  const normalized = items.map((item: any) => ({
    // PROBLEM-3: String(undefined) produces the string "undefined",
    // which passes as a legal-looking sku and fails three layers
    // away in the warehouse system, hours later.
    sku: String(item.sku),
    quantity: Math.max(1, Number(item.quantity) || 1),
  }));

  // PROBLEM-4: no cap on array size. A client may send 100,000 items
  // and the handler loops over all of them before anything rejects.
  try {
    const order = await placeOrder(normalized, coupon);
    res.json(order);
  } catch (err: any) {
    // PROBLEM-5: every failure becomes 500 with internals leaked. A
    // validation-shaped bug in placeOrder surfaces in the response as
    // "Error: duplicate sku at Query.validate (db.ts:88)".
    res.status(500).json({ error: String(err && err.stack ? err.stack : err) });
  }
}
```

```python
# BAD: the same open door in FastAPI. `dict` as the body type
# switches off the framework's schema validation entirely.
from fastapi import FastAPI

app = FastAPI()

@app.post("/orders")
async def create_order(body: dict):
    # PROBLEM-1: no schema. Anything that parses as JSON arrives here.
    items = body["items"]
    # PROBLEM-2: a missing key raises KeyError, which becomes HTTP 500
    # for what is a client mistake. It should have been a 422.
    quantity = int(body.get("quantity", 1))
    # PROBLEM-3: int() accepts "3", 3.0, and True. True becomes 1, and
    # the order proceeds with a boolean that was never a quantity.
    coupon = body.get("coupon")
    order = await place_order(items, quantity, coupon)
    return {"id": order.id}
```

### GOOD (TypeScript)

```ts
// GOOD: validate once at the boundary with a schema; below the
// boundary, types are trusted.
import { z } from "zod";
import { Request, Response } from "express";

const OrderItem = z.object({
  // RATIONALE-1: the shape of every field is stated, not implied.
  // Constraints the business cares about live in the schema, where
  // exactly one place owns them.
  sku: z.string().min(1).max(64).regex(/^[A-Z0-9-]+$/),
  quantity: z.number().int().min(1).max(999),
});

const CreateOrder = z.object({
  // RATIONALE-2: size caps are part of the contract (answers
  // PROBLEM-4). 100 items is a product decision; enforcing it here
  // means the 100,001st item is a 422, never a slow loop.
  items: z.array(OrderItem).min(1).max(100),
  coupon: z.string().max(32).optional(),
});

export async function createOrder(req: Request, res: Response) {
  const parsed = CreateOrder.safeParse(req.body);
  if (!parsed.success) {
    // RATIONALE-3: reject, do not repair (answers PROBLEM-2 and
    // PROBLEM-3). The response names the failing fields so the client
    // can fix its payload; nothing is written and nothing is guessed.
    return res.status(422).json({
      error: "validation_failed",
      fields: parsed.error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      })),
    });
  }
  // RATIONALE-4: parsed.data carries static types. Downstream code
  // calls placeOrder without a single additional guard, because the
  // boundary already did the work (answers PROBLEM-1).
  const order = await placeOrder(parsed.data.items, parsed.data.coupon);
  return res.status(201).json({ id: order.id, status: order.status });
  // RATIONALE-5: unexpected errors are not handled here. They bubble
  // to one error middleware that maps AppError values to statuses and
  // logs the rest; that mapping is topic 2.
}
```

### GOOD (Python pair)

```python
# GOOD: the schema is a pydantic model, so FastAPI rejects bad
# payloads before the handler body runs at all.
from pydantic import BaseModel, Field, field_validator

class OrderItem(BaseModel):
    sku: str = Field(min_length=1, max_length=64, pattern=r"^[A-Z0-9-]+$")
    quantity: int = Field(ge=1, le=999)

class CreateOrder(BaseModel):
    items: list[OrderItem] = Field(min_length=1, max_length=100)
    coupon: str | None = Field(default=None, max_length=32)

    # RATIONALE-6: cross-field rules belong with the schema. One
    # place, one error shape, no ad-hoc checks in the handler.
    @field_validator("items")
    @classmethod
    def skus_unique(cls, items: list[OrderItem]) -> list[OrderItem]:
        skus = [item.sku for item in items]
        if len(set(skus)) != len(skus):
            raise ValueError("duplicate sku in items")
        return items

@app.post("/orders", status_code=201)
async def create_order(body: CreateOrder) -> dict:
    # RATIONALE-7: the handler receives a typed object and reads
    # body.items with no defensive code, because a value that could
    # not parse never got here (answers the Python PROBLEM-1 to 3).
    order = await place_order(body.items, body.coupon)
    return {"id": order.id}
```

### Why it matters

- Repaired input produces corrupted records that no test catches, because the corruption
  happened in code that "worked". The floored quantity and the "undefined" sku are both
  writes the business did not ask for.
- The typed boundary pays for itself immediately: every function below it deletes its
  null checks, string coercions, and "should never happen" branches, because the types
  are now true.
- Validation failures are client errors. Sending 422 with field paths turns vague
  integration bugs into actionable error messages, and keeps 500 alerts reserved for
  genuine server faults, so paging stays meaningful.
- One schema per boundary is also documentation that cannot drift: it states exactly
  what the endpoint accepts, in the language the server runs.

### Edge cases

- Numbers arriving as strings (`"3"`) or floats (`3.0`): decide once, in the schema,
  whether they are accepted; do not let each handler improvise.
- Extra unknown fields: state a policy (`strip` or `reject`) in the schema options;
  silently ignoring them hides client typos like `quantty`.
- Unicode and whitespace: trim deliberately or not at all; a sku regex is the single
  place where the alphabet of a sku is defined.
- Duplicate items in the cart: reject at the schema level (RATIONALE-6) or merge
  explicitly in the handler; never let the database unique constraint be the first line
  to notice.
- Extremely large payloads: schema caps bound the array, and the web server's body-size
  limit bounds the request before parsing; both are needed.
- Probe the boundary with the contract matrix in Pattern B: one test per invalid field
  class, asserting 422 and no writes.

---

## 2. Error handling and typed errors

**Context.** The checkout flow calls a payment gateway. Its failures divide into three
kinds the code must separate: mistakes the client can fix (bad amount), situations that
resolve on retry (gateway timeout), and bugs (impossible states). The HTTP edge must map
each kind to a different response, and the caller must never guess which kind it caught.
Governed by R-BLD-24 (map internal failures to the error contract; never leak internals);
the endpoint workflow's contract matrix tests the mapping.

### BAD

```ts
// BAD: one error type for everything, so every caller guesses wrong sometimes.
export async function charge(amountCents: number): Promise<Receipt> {
  if (amountCents <= 0) {
    // PROBLEM-1: throwing a bare string. It has no stack, no code,
    // and no fields; `err instanceof Error` is false and `err.code`
    // is undefined, so structured handling downstream is impossible.
    throw "amount must be positive";
  }
  const result = await gateway.charge(amountCents);
  if (result.status === "declined") {
    // PROBLEM-2: a declined card and a gateway outage both become
    // `new Error(...)`. The only distinguishing signal is message
    // text, and matching on text breaks the first time a copywriter
    // edits the message.
    throw new Error("payment failed: " + result.status);
  }
  if (result.status === "timeout") {
    // PROBLEM-3: swallowed. The function returns undefined as far as
    // the caller can tell; the charge may or may not have gone
    // through, and nothing records that ambiguity.
    return undefined as unknown as Receipt;
  }
  return result.receipt;
}

export async function checkout(cart: Cart) {
  try {
    return await charge(cart.totalCents);
  } catch (err) {
    // PROBLEM-4: the catch-all converts every failure into 500. A
    // client typo becomes a server error, the retryable timeout
    // becomes a server error, and the on-call page fires for all
    // three with equal urgency.
    logger.error("checkout failed", err);
    throw new Error("checkout failed");
  }
}
```

### GOOD

```ts
// GOOD: failures are typed values; only the edge maps them to responses.
export type ErrorCode =
  | "validation_failed"
  | "payment_declined"
  | "gateway_unavailable"
  | "internal";

export class AppError extends Error {
  constructor(
    // RATIONALE-1: a stable code, not prose. Clients and tests branch
    // on code; the message stays free to change.
    readonly code: ErrorCode,
    message: string,
    // RATIONALE-2: retryability is data on the error, so callers ask
    // err.retryable instead of parsing text.
    readonly retryable: boolean,
    options?: { cause?: unknown },
  ) {
    super(message, options);
    this.name = "AppError";
  }
}

export class PaymentDeclinedError extends AppError {
  constructor(readonly declineCode: string) {
    // RATIONALE-3: the user-safe message is chosen here, once, next
    // to the only code that knows what "declined" means.
    super("payment_declined", "The card was declined.", false);
  }
}

export class GatewayUnavailableError extends AppError {
  constructor(cause: unknown) {
    // RATIONALE-4: cause keeps the original failure for logs; the
    // response body never sees it (answers PROBLEM-5-style leaks).
    super("gateway_unavailable", "Payment is temporarily unavailable.", true, { cause });
  }
}

export async function charge(amountCents: number): Promise<Receipt> {
  if (amountCents <= 0) {
    // RATIONALE-5: a client mistake is typed as a client error. The
    // caller cannot confuse it with an outage.
    throw new AppError("validation_failed", "amount must be positive", false);
  }
  let result: GatewayResult;
  try {
    result = await gateway.charge(amountCents);
  } catch (err) {
    throw new GatewayUnavailableError(err);
  }
  if (result.status === "declined") throw new PaymentDeclinedError(result.declineCode);
  if (result.status === "timeout") {
    // RATIONALE-6: ambiguity is stated, not swallowed (answers
    // PROBLEM-3). The charge state is unknown, so the error says so;
    // topic 3 shows how the idempotency key resolves it on retry.
    throw new GatewayUnavailableError("charge state unknown after timeout");
  }
  return result.receipt;
}

// RATIONALE-7: one mapping at the edge, used by every route (answers
// PROBLEM-4). Handlers never invent status codes; they convert
// AppError through this function and stop.
export function toResponse(err: unknown): { status: number; body: Record<string, unknown> } {
  if (err instanceof AppError) {
    const status =
      err.code === "validation_failed" ? 422 :
      err.code === "payment_declined" ? 402 :
      err.code === "gateway_unavailable" ? 503 : 500;
    return { status, body: { error: err.code, message: err.message, retryable: err.retryable } };
  }
  logger.error("unhandled error in checkout", err);
  return { status: 500, body: { error: "internal", message: "unexpected error" } };
}
```

### Why it matters

- Stringly errors force message matching, which breaks silently when wording changes;
  typed codes survive copy edits and locale changes untouched.
- A catch-all that maps everything to 500 trains the pager to be ignored. When client
  mistakes arrive as 4xx and outages as 5xx, alert routing becomes trivial and honest.
- Swallowed errors produce undefined values that crash three screens away from the
  cause. Stating the ambiguity ("charge state unknown") makes the retry strategy
  decidable instead of hopeful.
- The single edge mapping is also the single place to add correlation ids, metrics, and
  log lines, so no handler reimplements error policy in its own dialect.

### Edge cases

- `instanceof` can fail across duplicated module copies (bundling, dual CJS/ESM builds);
  if that is real in your repo, compare `err.name` or a brand field instead, and note it
  where AppError is defined.
- Wrapping must preserve `cause` chains, or the original stack is lost exactly when the
  diagnosis needs it.
- Never retry non-retryable errors: `retryable: false` exists so loops can be written
  mechanically and stay honest.
- Test the mapping table with Pattern B's failure-injection quadrant: one test per code,
  asserting status and the absence of internals in the body.
- Do not put PII in messages; message text is shown to clients and kept in logs forever.

## 3. Idempotency keys for payments

**Context.** A client calls `POST /payments` to charge a cart. Networks retry, mobile
clients time out, users double-click. The server cannot stop retries, so it must make
them harmless: the same request, replayed with the same idempotency key, produces the
same charge exactly once. Governed by R-BLD-37 (verify write paths by round-trip) and
PR-008 in [checklists/data-and-database-readiness-part-01.md](../checklists/data-and-database-readiness-part-01.md)
(transaction boundaries).

### BAD

```sql
-- BAD: nothing in the schema can stop a double charge.
CREATE TABLE charges (
  id           BIGSERIAL PRIMARY KEY,
  order_ref    TEXT        NOT NULL,
  amount_cents INTEGER     NOT NULL,
  status       TEXT        NOT NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- PROBLEM-1: no unique constraint on anything the client controls or
-- derives. Two rows with the same order_ref and amount are both valid
-- inserts, and both will charge the customer.
```

```ts
// BAD: the key arrives but is recorded after the money moves.
app.post("/payments", async (req, res) => {
  const key = req.header("idempotency-key") ?? crypto.randomUUID();
  // PROBLEM-2: a server-generated fallback key turns every retry into
  // a brand new request. The client that retries without a header
  // wanted the same charge; it gets a second one.

  // PROBLEM-3: charge first, remember later. The window between the
  // gateway call and the INSERT is exactly where crashes, deploys,
  // and killed processes live; a retry that lands inside it charges
  // twice, and nothing in the code can detect that.
  const charge = await gateway.charge(req.body.amountCents);
  await db.insert("charges", {
    order_ref: req.body.orderRef,
    amount_cents: req.body.amountCents,
    status: "succeeded",
    gateway_id: charge.id,
  });
  await db.insert("idempotency_keys", { key, charge_id: charge.id }); // too late
  res.status(201).json(charge);
});
```

### GOOD

```sql
-- GOOD: the key is the primary key; the claim is the insert.
CREATE TABLE payment_intents (
  idempotency_key TEXT        PRIMARY KEY,
  request_hash    TEXT        NOT NULL,
  status          TEXT        NOT NULL CHECK (status IN ('processing','succeeded','failed')),
  charge_id       TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- RATIONALE-1: one row per key, enforced by the database, not by
-- application discipline. The race between two concurrent replays is
-- decided by the unique index, which no application code can lose.
```

```ts
// GOOD: claim, then charge, then settle -- in that order, always.
function requestHash(body: unknown): string {
  // RATIONALE-2: hash a canonical form, not the raw bytes. The same
  // logical request sent with different field order or extra
  // whitespace must still match, or honest replays get rejected.
  return crypto.createHash("sha256").update(canonicalJson(body)).digest("hex");
}

app.post("/payments", async (req, res) => {
  const key = req.header("idempotency-key");
  if (!key || key.length > 128) {
    // RATIONALE-3: the key is required and bounded. The server does
    // not invent one, because an invented key can never deduplicate
    // anything (answers PROBLEM-2).
    return res.status(400).json({ error: "idempotency_key_required" });
  }
  const hash = requestHash(req.body);

  const claimed = await db.query(
    `INSERT INTO payment_intents (idempotency_key, request_hash, status)
     VALUES ($1, $2, 'processing')
     ON CONFLICT (idempotency_key) DO NOTHING
     RETURNING idempotency_key`,
    [key, hash],
  );

  if (claimed.rowCount === 0) {
    const existing = await db.one(
      `SELECT request_hash, status, charge_id FROM payment_intents
       WHERE idempotency_key = $1`, [key]);
    if (existing.request_hash !== hash) {
      // RATIONALE-4: key reuse with a different body is a client bug,
      // not a replay. Say so instead of returning the old charge.
      return res.status(422).json({ error: "idempotency_key_reused" });
    }
    if (existing.status === "succeeded") {
      // RATIONALE-5: the main replay scenario: the client sent the
      // request, the response was lost, the client retried. Return
      // the original result with 200 and a replayed marker; no
      // second charge exists anywhere (answers PROBLEM-3).
      return res.status(200).json({ chargeId: existing.charge_id, replayed: true });
    }
    if (existing.status === "processing") {
      // RATIONALE-6: a concurrent duplicate is still running. Tell
      // the client to wait rather than starting a competing charge.
      return res.status(409).json({ error: "payment_in_progress", retryable: true });
    }
    // status is 'failed': clear the claim and fall through to a fresh
    // one, so a retry after a real failure gets a real second attempt.
    await db.query(`DELETE FROM payment_intents WHERE idempotency_key = $1`, [key]);
  }

  let chargeId: string;
  try {
    chargeId = (await gateway.charge(req.body.amountCents)).id;
    await db.query(
      `UPDATE payment_intents SET status = 'succeeded', charge_id = $1
       WHERE idempotency_key = $2`, [chargeId, key]);
  } catch (err) {
    // RATIONALE-7: settle the claim on failure too. A claim left in
    // 'processing' forever would block all honest retries of this key.
    await db.query(
      `UPDATE payment_intents SET status = 'failed' WHERE idempotency_key = $1`, [key]);
    throw err;
  }
  return res.status(201).json({ chargeId });
});
```

### Why it matters

- A double charge is the most expensive kind of bug a payment path can ship: refunds,
  chargebacks, support hours, and trust. The cost of the claim table is minutes; the
  cost of missing it is measured in customers.
- The crash window is invisible in tests. Unit tests run the handler once; only
  production contains a process killed between the gateway call and the INSERT, which
  is precisely when the retry arrives.
- "The database enforces it" is the whole trick. Application-level "check if key exists
  first" logic still races; the unique index does not.
- Returning the original result on replay (not a generic "already done") is what makes
  clients correct: they get the charge id they never received the first time.

### Edge cases

- Gateway timeout with unknown outcome: the claim stays 'processing'; a reconciliation
  job (or the gateway's own idempotency key) resolves it, and the 409 keeps clients from
  charging twice while it does.
- Replay after a genuine failure: the failed claim is cleared, so the honest retry
  recharges once. Keep the old row (or audit it) for the support trail.
- Key retention: store claims long enough to cover client retry budgets (24-72h is
  common); a claim purged too early reopens the double-charge window.
- Canonical hashing of nested bodies: define the canonical form once (sorted keys,
  normalized numbers) and reuse it for every idempotent endpoint.
- Two concurrent replays of a failed key: both may try to insert after the DELETE; the
  primary key again decides, and the loser goes down the replay path.
- The same pattern applies to any retried write: webhook receivers, email senders, and
  inventory decrements all want a claim table, not optimism.

---

## 4. Pagination correctness: offset versus cursor

**Context.** `GET /orders` returns a customer's order history. It grows without bound and
rows are inserted constantly, so pagination is correctness, not comfort: every scroll must
show each order exactly once. Governed by R-BLD-34 (exercise boundaries: many, maximum)
and R-BLD-39 (verify performance-sensitive changes on production-shaped data), with
PR-001 (indexes) from the data readiness checklists.

### BAD

```ts
// BAD: offset pagination on a live table sorted by a non-unique column.
app.get("/orders", async (req, res) => {
  const page = Number(req.query.page ?? 1);
  // PROBLEM-1: page is never bounded. page=999999 computes a huge
  // OFFSET and a long scan; page=-3 computes a negative OFFSET and
  // errors deep in the driver with a 500.
  const size = Number(req.query.size ?? 20);
  // PROBLEM-2: size is unbounded. size=10000000 asks the database for
  // ten million rows and serializes them to the client.
  const offset = (page - 1) * size;
  const rows = await db.query(
    `SELECT * FROM orders WHERE customer_id = $1
     ORDER BY created_at DESC
     LIMIT $2 OFFSET $3`,
    // PROBLEM-3: created_at alone is not unique. Two orders inside the
    // same timestamp resolution swap places between pages, so one
    // order is skipped and another is shown twice.
    [req.customer.id, size, offset],
  );
  // PROBLEM-4: OFFSET is O(skipped rows). Page 5000 walks and throws
  // away 99,980 rows on every request; latency grows with depth and
  // the index alone cannot save it.
  // PROBLEM-5: any insert between page requests shifts every later
  // page. The client sees order 7 twice and never sees order 3, and
  // no test catches it because tests do not insert concurrently.
  res.json({ page, orders: rows });
});
```

### GOOD

```ts
// GOOD: keyset pagination on a stable, unique sort key.
const LIMIT_DEFAULT = 20;
const LIMIT_MAX = 100;

function encodeCursor(row: { createdAt: string; id: string }): string {
  return Buffer.from(JSON.stringify({ c: row.createdAt, i: row.id }), "utf8")
    .toString("base64");
}

function decodeCursor(raw: unknown): { c: string; i: string } | null {
  if (typeof raw !== "string" || raw.length > 512) return null;
  try {
    const parsed = JSON.parse(Buffer.from(raw, "base64").toString("utf8"));
    // RATIONALE-1: validate the decoded cursor like any other input.
    // A forged or corrupt cursor is a client error (400), never 500.
    return typeof parsed.c === "string" && typeof parsed.i === "string"
      ? parsed : null;
  } catch {
    return null;
  }
}

app.get("/orders", async (req, res) => {
  const limit = Math.min(
    LIMIT_MAX,
    Math.max(1, Number(req.query.limit ?? LIMIT_DEFAULT) || LIMIT_DEFAULT),
  );
  // RATIONALE-2: the limit is clamped into a product-decided range
  // (answers PROBLEM-1 and PROBLEM-2); nothing a client sends changes
  // the query shape.
  const cursor = decodeCursor(req.query.cursor);

  const rows = cursor
    ? await db.query(
        `SELECT id, created_at, total_cents FROM orders
         WHERE customer_id = $1 AND (created_at, id) < ($2, $3)
         ORDER BY created_at DESC, id DESC
         LIMIT $4`,
        [req.customer.id, cursor.c, cursor.i, limit + 1],
      )
    : await db.query(
        `SELECT id, created_at, total_cents FROM orders
         WHERE customer_id = $1
         ORDER BY created_at DESC, id DESC
         LIMIT $2`,
        [req.customer.id, limit + 1],
      );
  // RATIONALE-3: the sort is (created_at, id) and the comparison is
  // row-wise. The id tie-breaker makes the sort total (answers
  // PROBLEM-3), and every page is anchored to a row's values rather
  // than to a count, so inserts never shift a cursor (answers
  // PROBLEM-5). Depth costs a seek, not a scan (answers PROBLEM-4).

  const hasMore = rows.length > limit;
  const page = hasMore ? rows.slice(0, limit) : rows;
  res.json({
    orders: page,
    // RATIONALE-4: fetching limit+1 rows makes hasMore exact without
    // a COUNT(*) over the whole table.
    nextCursor: hasMore ? encodeCursor(page[page.length - 1]) : null,
  });
});
```

The query wants the composite index `(customer_id, created_at DESC, id DESC)`; without
it, keyset pagination is correct but not fast (PR-001).

### Why it matters

- Offset pagination fails silently: skipped and duplicated rows look like user error and
  are reported as "my order disappeared", which is the worst kind of report to debug.
- The cost curve matters more than the average. Offset stays fast on page 1 and decays
  exactly where real users are: deep in a long history, months later, on the biggest
  accounts.
- Bounded inputs are also a stability contract: unbounded `size` is a denial-of-service
  primitive, and negative offsets are a 500 generator.
- Cursors are opaque by design; the client cannot construct page arithmetic, which
  removes an entire class of caching and consistency bugs.

### Edge cases

- When offset is genuinely fine: small, static, admin-only tables where correctness of
  deep pages does not matter. Say so in the code comment; do not pretend offset scales.
- Timestamp resolution: if created_at has second precision, ties are common; the id
  tie-breaker absorbs them, but the tie-breaker must be in both ORDER BY and the
  comparison, or it is decorative.
- Deleted anchor rows are harmless: the comparison uses the values stored in the
  cursor, not a join against the row, so pages stay valid even if the anchor is gone.
- Cursor expiry: cursors are values, not leases; decide whether old cursors stay valid
  (usually yes) and keep them small and tamper-evident if they encode more than keys.
- Alternate sort keys (by total, by status) must keep the same rule: unique tie-breaker
  appended, comparison row-wise, index matching the tuple.
- Test with Pattern B plus two concurrent inserts during a scroll (R-BLD-34: many,
  maximum); assert no duplicates and no gaps across a full walk.

---

## 5. Fixing the N+1 query

**Context.** The orders list renders 50 orders, each with its item count. The first
version queries per order inside a loop. Governed by R-BLD-39 (verify performance on
production-shaped data) and PR-001 (indexes); the verification trick is to assert the
query count, not just the output.

### BAD

```ts
// BAD: one query for the list, then one per row.
app.get("/orders", async (req, res) => {
  const orders = await db.query(
    `SELECT id, total_cents FROM orders
     WHERE customer_id = $1 LIMIT 50`, [req.customer.id]);

  const withCounts = [];
  for (const order of orders.rows) {
    // PROBLEM-1: a query inside a loop over query results. 50 orders
    // means 51 round trips; p95 latency is 50x a single query, and
    // the database sees a storm of identical plans.
    const items = await db.query(
      `SELECT count(*) FROM order_items WHERE order_id = $1`, [order.id]);
    withCounts.push({ ...order, itemCount: Number(items.rows[0].count) });
  }
  // PROBLEM-2: invisible in review and in single-user tests. It shows
  // up as latency that scales with page size, then as connection-pool
  // exhaustion under load -- a production incident with a green CI.
  res.json({ orders: withCounts });
});
```

The same N+1 hides behind ORM dot-access: `order.items.length` in a template lazily
loads each association one query at a time. The shape, not the syntax, is the defect.

### GOOD

```ts
// GOOD: one round trip for the list, one for the batch, assembled in memory.
app.get("/orders", async (req, res) => {
  const orders = await db.query(
    `SELECT id, total_cents FROM orders
     WHERE customer_id = $1 LIMIT 50`, [req.customer.id]);
  const ids = orders.rows.map((o) => o.id);

  let counts = new Map<string, number>();
  if (ids.length > 0) {
    // RATIONALE-1: the empty-list guard skips the second query when
    // the list is empty and documents that the IN-list is never
    // degenerate. Cheap, and it makes the batch shape explicit.
    // RATIONALE-2: one query for all ids, backed by the index on
    // order_items(order_id). 51 round trips become 2 (answers
    // PROBLEM-1).
    const rows = await db.query(
      `SELECT order_id, count(*) AS n FROM order_items
       WHERE order_id = ANY($1) GROUP BY order_id`, [ids]);
    counts = new Map(rows.rows.map((r) => [r.order_id, Number(r.n)]));
  }
  const withCounts = orders.rows.map((o) => ({
    ...o,
    itemCount: counts.get(o.id) ?? 0,
  }));
  res.json({ orders: withCounts });
});
```

When the list is bounded anyway, a single join can do it in one round trip:

```sql
-- GOOD (alternative): the join aggregates in the same round trip.
SELECT o.id, o.total_cents, count(i.id) AS item_count
FROM orders o
LEFT JOIN order_items i ON i.order_id = o.id
WHERE o.customer_id = $1
GROUP BY o.id, o.total_cents
ORDER BY o.created_at DESC
LIMIT 50;
```

Choose the two-query batch when the list query is shared, paginated, or complex (it
stays untouched); choose the join when one round trip matters and the shape stays simple.

### Why it matters

- Latency scaling is the tell: a page that takes 40ms with 10 rows and 400ms with 100
  rows is an N+1 with a graph attached. Fixing it is the difference between linear and
  constant scaling with page size.
- Under load the N+1 stops being slow and starts being fatal: 50 concurrent requests
  times 51 queries each saturates the pool, and unrelated endpoints time out first.
- The fix is also the cheapest one available: batching does not change schema, does not
  add caching semantics, and does not change responses. It is a two-line review.
- Asserting the query count in a test (one for the list, one for the batch) keeps the
  fix from regressing the first time someone adds a column badge to the row renderer.

### Edge cases

- Large IN-lists: chunk the id list (a common cap is 1000 for Postgres) and merge the
  results in memory; the chunk size is a named constant, not a magic number.
- Empty input list: the guard above handles it; the degenerate `IN ()` query is a
  syntax error in some dialects and a full scan in others.
- Ordering: batches return grouped rows; restore the display order from the original
  list, never from the batch result.
- Nested N+1 (orders to items to products): batch one level at a time, top down; do
  not try to fetch the whole object graph in a single heroic query.
- Aggregate in SQL when the aggregation is simple; aggregate in memory when the rows
  are needed anyway. Both are fine; the per-row query is not.
- Verify on production-shaped data (R-BLD-39): the N+1 is invisible with 5 test rows
  and obvious with 5,000, so the verification dataset must be honest.

## 6. A caching layer with invalidation

**Context.** Tenant settings are read on most requests and change rarely; a cache-aside
layer sits in front of the database. The failure modes are stale values, cross-tenant
leaks through careless keys, and cache code that turns a healthy database into an outage.
Governed by R-BLD-23 (treat everything crossing the boundary as untrusted) and the
caching controls in
[checklists/data-and-database-readiness-part-02.md](../checklists/data-and-database-readiness-part-02.md).

### BAD

```ts
// BAD: a cache that leaks across tenants, goes stale by design, and
// grows forever.
const cache = new Map<string, { value: TenantSettings; expiresAt: number }>();

export async function getTenantSettings(tenantId: string, key: string) {
  const cacheKey = `settings:${key}`;
  // PROBLEM-1: the tenant is not in the key. Tenant A's settings are
  // served to tenant B whenever B is the first reader after expiry.
  // This is a data leak that looks like a flaky bug, and it only
  // shows up with two tenants -- which is also why the single-tenant
  // test suite passes.
  const hit = cache.get(cacheKey);
  if (hit && hit.expiresAt > Date.now()) return hit.value;

  const value = await loadSettings(tenantId, key);
  // PROBLEM-2: TTL-only freshness. setTenantSettings writes the
  // database and never touches this cache, so every writer and every
  // other instance serves the old value for up to an hour. Support
  // tickets will call it "changes are not saving".
  cache.set(cacheKey, { value, expiresAt: Date.now() + 3_600_000 });
  // PROBLEM-3: the object is stored and handed out by reference. One
  // caller mutating settings.limits changes the cached copy for every
  // future reader, silently and non-reproducibly.
  return value;
}

export async function setTenantSettings(tenantId: string, key: string, value: TenantSettings) {
  await saveSettings(tenantId, key, value);
  // PROBLEM-4: no invalidation here, and nothing else invalidates
  // either. The write path and the cache are strangers.
}
// PROBLEM-5: the Map is unbounded. Distinct keys (and there are many,
// because keys are free) accumulate forever; memory pressure appears
// days later with no code change to blame.
// PROBLEM-6: if loadSettings throws, the request 500s even when a
// slightly stale value is sitting right there.
```

### GOOD

```ts
// GOOD: namespaced keys, invalidation on the write path, bounded
// memory, and a fail-open read path.
import { TTLCache } from "./ttl-cache";

const cache = new TTLCache<string, TenantSettings>({
  maxEntries: 10_000,
  ttlMs: 60_000,
});

function settingsKey(tenantId: string, key: string): string {
  // RATIONALE-1: the key names the tenant and a schema version.
  // Another tenant cannot reach this value (answers PROBLEM-1), and
  // a shape change bumps the version prefix instead of fighting
  // stale shapes after a deploy.
  return `v2:settings:${tenantId}:${key}`;
}

export async function getTenantSettings(tenantId: string, key: string): Promise<TenantSettings> {
  const cacheKey = settingsKey(tenantId, key);
  const hit = cache.get(cacheKey);
  if (hit) return hit;

  try {
    const value = await loadSettings(tenantId, key);
    // RATIONALE-2: store a frozen copy so a caller mutating its
    // result cannot corrupt the cached value for everyone else
    // (answers PROBLEM-3).
    cache.set(cacheKey, deepFreeze(value));
    return value;
  } catch (err) {
    const stale = cache.getStale(cacheKey);
    if (stale) {
      // RATIONALE-3: fail open to a stale value when the database
      // blips (answers PROBLEM-6). A slightly old setting beats a 500
      // on a read path; the metric keeps this visible, not invisible.
      metrics.increment("cache.stale_served", { key: "tenant_settings" });
      return stale;
    }
    throw err;
  }
}

export async function setTenantSettings(tenantId: string, key: string, value: TenantSettings) {
  await withTransaction(async (tx) => {
    await saveSettings(tx, tenantId, key, value);
    // RATIONALE-4: the write commits here. Invalidation happens only
    // after the commit, below, so the cache is never emptied for a
    // write that then rolls back.
  });
  // RATIONALE-5: invalidate on the write path (answers PROBLEM-4).
  // The TTL stays as a backstop for multi-instance deployments where
  // this process cannot reach the other instances' caches; shorten
  // the TTL rather than trusting the backstop alone, and add a
  // pub/sub invalidation broadcast when the consistency window needs
  // to be shorter than the TTL.
  cache.delete(settingsKey(tenantId, key));
}
```

The `TTLCache` above is the small, boring primitive the BAD version lacked: an
entry cap that evicts least-recently-used (answers PROBLEM-5), a TTL, and a
`getStale` that returns expired-but-present values for the fail-open path.

### Why it matters

- A cross-tenant cache leak is a security incident wearing a performance feature's
  clothes. The key namespace is not a detail; it is the access-control boundary of the
  cache.
- Stale-by-design caches convert every write bug report into an argument ("it works
  here"), which is more expensive than the invalidation code ever was.
- Unbounded caches are memory leaks with a good reputation. The entry cap is the part
  that makes the layer safe to leave running for a year.
- Fail-open reads change the outage shape: a database blip degrades freshness instead
  of dropping requests, and the metric tells you it happened.

### Edge cases

- Cache stampede on expiry: many concurrent readers for one cold key re-fetch together.
  Collapse them with a single-flight map (one promise per key) or accept it at this
  scale; decide deliberately and write the decision down.
- Negative caching: settings that do not exist are also worth caching (short TTL), or
  every miss hammers the database for a key that was deleted a month ago.
- Multi-instance invalidation: in-process deletes only heal the local instance; use
  pub/sub or a shared cache (Redis) when the staleness window must be shorter than the
  TTL, and test that path with two instances.
- Serialization: values crossing a network cache must survive round-trip; frozen
  in-process objects and JSON-serialized objects have different mutation semantics.
- Never cache authorization decisions without the tenant key and an invalidation story;
  a stale permission is a privilege escalation with a TTL.
- Verify with R-BLD-36: stop the database with a warm cache and observe stale-served
  behavior; start it again and observe recovery.

---

## 7. A background job with retries and a dead-letter queue

**Context.** Orders are emailed a receipt by a queue consumer. The broker redelivers
(at-least-once), the email provider fails transiently, and some messages are poison.
Governed by R-BLD-36 (exercise the failure path of every dependency) and R-BLD-37
(round-trip writes); the queue is at-least-once, so the consumer owns idempotency.

### BAD

```python
# BAD: a consumer that retries forever, hammers in waves, and has no
# dead-letter path at all.
def handle_message(msg):
    order = json.loads(msg.body)
    while True:
        # PROBLEM-1: unbounded retry inside the handler. A provider
        # outage pins this worker for the duration; every other
        # message starves while this loop spins.
        try:
            send_receipt(order["email"], order["id"])
            broker.ack(msg)
            return
        except Exception:
            time.sleep(1)
            # PROBLEM-2: fixed one-second backoff, no jitter. Every
            # failing worker retries in lockstep and the provider sees
            # tidal waves instead of a smooth retry curve.
            continue
            # PROBLEM-3: no attempt counter and no exit. A message with
            # a malformed body (no "email" key) fails forever, holding
            # a worker for days. Nobody is told.

# PROBLEM-4: crash-then-redeliver sends the email twice, because the
# send itself is not idempotent and the ack happens only on success.
# The customer gets two receipts and the provider rate-limits you.
# PROBLEM-5: no dead-letter destination. Poison messages are invisible:
# no counter, no alert, no way to inspect what failed or why.
```

### GOOD

```python
# GOOD: bounded attempts owned by the broker, an idempotent effect, and
# a dead-letter path with tooling.
MAX_ATTEMPTS = 5

def handle_message(msg):
    order = json.loads(msg.body)
    receipt_id = f"receipt:{order['id']}"

    # RATIONALE-1: the unit of work is idempotent. The provider is
    # called with a deterministic receipt id, so at-least-once
    # redelivery sends one email, not two (answers PROBLEM-4).
    if already_sent(receipt_id):
        broker.ack(msg)
        return

    attempt = msg.delivery_count
    # RATIONALE-2: the broker counts deliveries; the handler does not
    # keep its own counter, which would reset on process restart and
    # silently turn MAX_ATTEMPTS into infinity.
    if attempt > MAX_ATTEMPTS:
        dead_letter(msg, reason=f"max_attempts_exceeded (attempt {attempt})")
        broker.ack(msg)
        return

    try:
        send_receipt(order["email"], order["id"], receipt_id=receipt_id)
        mark_sent(receipt_id, order_id=order["id"])
        # RATIONALE-3: ack only after the work and its bookkeeping both
        # succeeded. A crash before this line redelivers, and the
        # idempotency above makes that safe instead of expensive.
        broker.ack(msg)
    except TransientProviderError:
        # RATIONALE-4: transient failures are re-raised for broker
        # redelivery. The delay policy (exponential backoff with
        # jitter) is configured on the queue, where it is uniform and
        # testable, not hand-rolled inside each handler (answers
        # PROBLEM-1 and PROBLEM-2).
        raise
    except PermanentError as err:
        # RATIONALE-5: failures no retry can fix go straight to the
        # dead letter with the cause attached. Retrying a malformed
        # address five times teaches nothing.
        dead_letter(msg, reason=str(err))
        broker.ack(msg)
```

```sql
-- GOOD: the dead letter is data with tooling, not a log line.
CREATE TABLE dead_letters (
  id          BIGSERIAL PRIMARY KEY,
  queue       TEXT        NOT NULL,
  payload     JSONB       NOT NULL,
  reason      TEXT        NOT NULL,
  attempts    INTEGER     NOT NULL,
  died_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  replayed_at TIMESTAMPTZ
);
-- RATIONALE-6: payload, reason, and attempt count are stored together,
-- so the on-call can decide "fix and replay" without archaeology
-- (answers PROBLEM-5). An alert fires on insert; a replay command
-- re-enqueues after the fix and stamps replayed_at.
```

### Why it matters

- Unbounded in-handler retries convert a provider outage into a worker outage: the
  loop does not fail, so nothing scales, alerts, or recovers until the provider does.
  Bounded attempts with broker redelivery keep workers serving and failures visible.
- Idempotent effects are not optional under at-least-once delivery; every crash is a
  potential duplicate unless the work carries a deterministic key.
- The dead letter is the difference between "we think some sends failed" and "here are
  the 14 messages that failed, why, and a button to replay them". Incidents are closed
  by the second sentence, not the first.
- Backoff shape is a provider contract: polite retries with jitter get better service
  than lockstep waves, especially during the exact outage you are retrying through.

### Edge cases

- Replay after a schema change: the payload may no longer parse; the replay path must
  revalidate and be able to fail again into the dead letter.
- Dead-letter volume is itself an alert threshold: a hundred dead letters in an hour is
  a systemic failure, not fourteen personal ones.
- Visibility timeout shorter than the work: redelivery fires mid-send; the idempotent
  receipt id absorbs it, but long tasks should also heartbeat or chunk.
- Graceful shutdown: on SIGTERM, finish the current message and stop; killed mid-ack
  redelivers, which is safe because of RATIONALE-1, not because of hope.
- Suppression-store growth: `already_sent` needs its own retention policy, keyed by
  receipt id with a TTL longer than the broker's redelivery horizon.
- Verify with R-BLD-36: stop the provider, watch attempts climb, then watch the dead
  letter arrive with the right reason; fix the cause, replay, and confirm the send.

---

## 8. A concurrency-safe counter and the race behind it

**Context.** Users earn loyalty points; the balance is a column on the users row.
Requests concurrently add points, and the balance must never lose an increment.
Governed by R-BLD-37 (round-trip writes) and PR-008 in the data readiness checklists
(transaction boundaries). The language is Go; the lesson is not.

### BAD

```go
// BAD: read, add in the application, write back. Loses updates.
func AddPoints(ctx context.Context, db *sql.DB, userID string, delta int) error {
        var current int
        // PROBLEM-1: the read and the write are two statements with no
        // lock between them. Two concurrent calls both read 10, both
        // write 11, and one point vanishes. Every test passes, because
        // tests run one request at a time.
        if err := db.QueryRowContext(ctx,
                `SELECT points FROM users WHERE id = $1`, userID).Scan(&current); err != nil {
                return err
        }
        _, err := db.ExecContext(ctx,
                `UPDATE users SET points = $1 WHERE id = $2`, current+delta, userID)
        return err
}
```

```go
// BAD (variant): "we fixed it with a mutex."
var mu sync.Mutex

func AddPointsLocked(ctx context.Context, db *sql.DB, userID string, delta int) error {
        mu.Lock()
        defer mu.Unlock()
        // PROBLEM-2: a mutex makes this safe in one process only. Two pods
        // behind a load balancer each hold their own mutex, and the race
        // is back with a load balancer's blessing. Locks protect memory;
        // the database owns the row.
        return addPointsNaive(ctx, db, userID, delta)
}
```

### GOOD

```go
// GOOD: the read-modify-write is one atomic statement.
func AddPoints(ctx context.Context, db *sql.DB, userID string, delta int) error {
        // RATIONALE-1: the increment happens inside the database, which
        // serializes row updates. There is no window between read and
        // write for another transaction to slip into (answers PROBLEM-1
        // and PROBLEM-2, which the database solves for every process).
        res, err := db.ExecContext(ctx,
                `UPDATE users SET points = points + $1 WHERE id = $2`, delta, userID)
        if err != nil {
                return err
        }
        // RATIONALE-2: the caller learns whether the user existed. A
        // silent zero-rows update would look like success forever.
        if n, _ := res.RowsAffected(); n == 0 {
                return ErrUserNotFound
        }
        return nil
}

func BalanceAfterAdd(ctx context.Context, db *sql.DB, userID string, delta int) (int, error) {
        var balance int
        // RATIONALE-3: when the new balance is needed (response, audit),
        // take it from the same statement with RETURNING. Re-reading after
        // the update reopens the race this function just closed.
        err := db.QueryRowContext(ctx,
                `UPDATE users SET points = points + $1 WHERE id = $2 RETURNING points`,
                delta, userID).Scan(&balance)
        return balance, err
}
```

```go
// GOOD (multi-step): lock the row, do the work, commit -- one transaction.
func RedeemReward(ctx context.Context, db *sql.DB, userID string, cost int) error {
        tx, err := db.BeginTx(ctx, nil)
        if err != nil {
                return err
        }
        defer tx.Rollback() // no-op after Commit

        // RATIONALE-4: FOR UPDATE takes the row lock up front. Concurrent
        // redeemers queue here instead of racing between statements.
        var balance int
        if err := tx.QueryRowContext(ctx,
                `SELECT points FROM users WHERE id = $1 FOR UPDATE`, userID).Scan(&balance); err != nil {
                return err
        }
        if balance < cost {
                return ErrInsufficientPoints // rollback releases the lock
        }
        if _, err := tx.ExecContext(ctx,
                `UPDATE users SET points = points - $1 WHERE id = $2`, cost, userID); err != nil {
                return err
        }
        if _, err := tx.ExecContext(ctx,
                `INSERT INTO redemptions (user_id, cost) VALUES ($1, $2)`, userID, cost); err != nil {
                return err
        }
        return tx.Commit()
}
```

### Why it matters

- Lost updates are silent money. Points, inventory counts, and rate-limit buckets all
  lose increments to the same two-statement race, and none of them announce it.
- The defect survives every conventional test: unit tests are single-threaded, and a
  load test that does not check the final total against the sum of increments also
  passes. Only the assertion "final balance equals initial plus all deltas" catches it.
- The atomic fix is smaller than the buggy code: `points + $1` is shorter than the
  read, the add, and the write. Concurrency safety usually simplifies.
- In-process locks scale exactly to one pod. Every multi-instance service needs the
  store, not the memory, to be the serialization point.

### Edge cases

- Serialization and deadlock failures (SQLSTATE 40001, 40P01) can be retried with
  backoff by the caller; keep the retry narrow and the backoff jittered.
- Deadlocks come from inconsistent lock order: two transactions touching rows in
  different orders. Sort the ids, lock in that order, or let the retry absorb it.
- Client retries double-apply the delta: the endpoint should carry an idempotency key
  (topic 3) so a retryed request does not earn the points twice.
- Counter overflow: an unbounded INTEGER eventually bites; use BIGINT and a ceiling
  rule if the product has one.
- ORMs can hide the race: a model's `balance = balance + delta` is safe, but
  `balance = loaded_value + delta` re-creates PROBLEM-1 with prettier syntax.
- Verify with two concurrent workers and the invariant check (R-BLD-37): N increments
  must yield exactly initial + N, not "usually".

## 9. Secrets handling in configuration

**Context.** The service needs a database URL, a payment gateway key, and a cookie
signing secret. Configuration is environment-specific; secrets must exist only in the
runtime environment, injected at boot. Governed by R-BLD-29 (keep secrets and
environment-specific values out of code) and the Security Gate in `collestro-secure`.

### BAD

```python
# BAD: config.py, committed, convenient, leaking.
import os

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgres://app:appdev123@localhost:5432/app",
)
# PROBLEM-1: the default contains a real-looking password. Defaults
# migrate: someone runs without the env var in staging, the fallback
# "works", and a credential that exists in git now exists in a second
# environment. Rotation now means rewriting history and every clone.

GATEWAY_KEY = os.getenv("GATEWAY_KEY", "sk_test_51HxYzExample")
# PROBLEM-2: a test key as the default looks harmless and trains the
# habit. The day someone pastes the live key "just for a local test"
# it lands in this same line of this same file.

COOKIE_SECRET = os.getenv("COOKIE_SECRET", "dev-secret")
# PROBLEM-3: a guessable fallback signing secret means anyone can
# forge session cookies in any environment where the variable was
# forgotten. Absent config must stop the service, not weaken it.

DEBUG = os.getenv("DEBUG", "true").lower() == "true"
# PROBLEM-4: absent means true. The safe default for a risk-bearing
# flag is the restrictive one; DEBUG absent must mean false.

def describe_config():
    # PROBLEM-5: a dump that includes secrets. It exists "for
    # debugging" and will be pasted into a log aggregator, a ticket,
    # or a chat window, where the secret outlives the incident.
    return {
        "database": DATABASE_URL,
        "gateway_key": GATEWAY_KEY,
        "cookie_secret": COOKIE_SECRET,
    }
```

### GOOD

```python
# GOOD: secrets are required, injected, and never printed.
import os
import sys

def _require(name: str) -> str:
    value = os.getenv(name)
    # RATIONALE-1: fail fast at boot, naming what is missing and never
    # echoing the value. A service that starts without its secrets is
    # worse than one that does not start (answers PROBLEM-1 to 3:
    # there are no defaults to forget about).
    if not value:
        print(f"config error: required environment variable {name} is not set",
              file=sys.stderr)
        raise SystemExit(2)
    return value

DATABASE_URL  = _require("DATABASE_URL")   # may embed credentials; never logged
GATEWAY_KEY   = _require("GATEWAY_KEY")
COOKIE_SECRET = _require("COOKIE_SECRET")

if len(COOKIE_SECRET) < 32:
    # RATIONALE-2: validity checks are config too. A present-but-weak
    # secret is the same forgeable cookie as a default one.
    print("config error: COOKIE_SECRET must be at least 32 bytes", file=sys.stderr)
    raise SystemExit(2)

DEBUG = os.getenv("DEBUG", "false").lower() == "true"
# RATIONALE-3: absent means false. Restrictive defaults for
# risk-bearing flags (answers PROBLEM-4).

_SAFE_KEYS = {"debug", "log_level", "port", "database_host"}

def describe_config() -> dict:
    # RATIONALE-4: an allowlist, not a blocklist (answers PROBLEM-5).
    # New secret-bearing keys are safe by default because they are not
    # on the list; a blocklist needs an update to stay safe.
    return {
        "debug": DEBUG,
        "log_level": os.getenv("LOG_LEVEL", "info"),
        "port": os.getenv("PORT", "8080"),
        "database_host": os.getenv("DATABASE_HOST", "localhost"),
    }

def redact(value: str) -> str:
    # RATIONALE-5: anything that must appear in diagnostics for shape
    # shows shape, not content. Cheap to call, impossible to misuse.
    return f"<redacted len={len(value)}>"
```

```bash
# .gitignore -- the env file never enters the repository.
.env
.env.*

# Committed instead: .env.example, names only, no values.
#   DATABASE_URL=postgres://user:password@host:5432/db
#   GATEWAY_KEY=
#   COOKIE_SECRET=
# RATIONALE-6: the example file documents what must be provided
# without documenting anything that works anywhere.
```

### Why it matters

- A secret in git is a secret forever: history rewrites, fork clones, and CI caches all
  keep copies. The only reliable defense is that it never entered.
- Defaults are how a dev convenience becomes a prod posture. Every fallback in config
  is a decision made once by the author and lived with silently by everyone else.
- Fail-fast boot converts "weird intermittent behavior in staging" into "the service
  told us at deploy time exactly which variable was missing", which is the difference
  between a five-minute fix and an afternoon.
- Redaction by allowlist means the logging of a new secret-bearing field is safe by
  default; redaction by blocklist means the first leak discovers the gap.

### Edge cases

- Special characters in env values: quotes, newlines, and `$` are mangled by shell
  interpolation; document the expected encoding and prefer secret-manager injection.
- Connection strings: the URL is itself a secret; log hosts and databases, never the
  URL, and apply `redact` to every error path that might embed it.
- Error objects: exception reprs can include config-bearing objects; scrub at the
  logger (topic 10), not at every raise site.
- Rotation: reference secrets by name or version, not value, so rotation is a provider
  operation plus a restart, not a deploy plus a commit.
- CI and build logs: dump the environment in a pipeline step and the secrets are in the
  artifact store; denylist debug dumps from pipelines as a rule.
- Tests use fake secrets with a marker prefix (for example `test-...`), and a test
  asserts the real network is never touched when only test-marked secrets are present.

---

## 10. Logging that helps debugging without leaking

**Context.** An endpoint fails intermittently in production. The difference between a
two-hour diagnosis and a two-minute one is whether the logs answer: who, what, with
which request id, failing how. The difference between a clean audit and a breach
notification is whether those logs contain tokens, cookies, or PII. Governed by R-BLD-33
(inspect logs, console, and network) and R-BLD-26 (leave no debug logging); redaction
extends R-BLD-24's never-leak rule to the log store.

### BAD

```ts
app.post("/sessions", async (req, res) => {
  // PROBLEM-1: full request bodies at info level. password, email,
  // and any token in the body are now permanent text in the log
  // store, which has different retention, access, and compliance
  // rules than the database. You cannot delete a log line a year
  // after you wrote it.
  logger.info(`login attempt: ${JSON.stringify(req.body)}`);

  try {
    const session = await signIn(req.body.email, req.body.password);
    res.json({ token: session.token });
  } catch (err: any) {
    // PROBLEM-2: message-only error logging: no stack, no cause, no
    // request id. "Invalid credentials" and "database unreachable"
    // are indistinguishable in the logs, so both pages on-call.
    logger.error("signIn failed: " + err.message);
    // PROBLEM-3: string interpolation is not searchable by field;
    // every log line has a different shape and none of them filter.
  }
});

// PROBLEM-4: per-item logs inside a hot loop, at the same level as
// real events. A 1,000-item import writes 3,000 lines and the two
// interesting lines drown in the 2,998 that were fine.
items.forEach((item) => logger.info(`processed item ${item.id}`));
```

### GOOD

```ts
import { randomUUID } from "crypto";

const REDACTED = "[redacted]";
const SECRET_FIELDS = new Set([
  "password", "token", "authorization", "cookie", "set-cookie", "card_number",
]);

function redact(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(redact);
  if (value && typeof value === "object") {
    // RATIONALE-1: recursive redaction lives in the logging module,
    // where it is tested, not at each call site. Secret fields are
    // removed by name; everything else passes but is length-capped.
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([k, v]) =>
        [k, SECRET_FIELDS.has(k.toLowerCase()) ? REDACTED : redact(v)]),
    );
  }
  if (typeof value === "string" && value.length > 2000) {
    return value.slice(0, 2000) + "...[truncated]";
  }
  return value;
}

app.post("/sessions", async (req, res) => {
  const requestId = req.header("x-request-id") ?? randomUUID();
  // RATIONALE-2: one structured event per meaningful occurrence, with
  // stable field names and a correlation id taken from the request.
  // Filters in the log tool become trivial; interpolated prose does
  // not (answers PROBLEM-3).
  logger.info("session.attempt", {
    request_id: requestId,
    email_domain: domainOf(req.body.email),
    // RATIONALE-3: PII minimization is a field decision: the domain
    // is diagnostic, the address is not.
  });
  try {
    const session = await signIn(req.body.email, req.body.password);
    logger.info("session.created", { request_id: requestId });
    res.json({ token: session.token });
  } catch (err: any) {
    // RATIONALE-4: the error is classified before logging, and the
    // stack is attached as a field, exactly once, at the edge
    // (answers PROBLEM-2).
    logger.error("session.signin_failed", {
      request_id: requestId,
      error_name: err.name,
      stack: err.stack,
    });
    res.status(500).json({ error: "internal" });
  }
});

// RATIONALE-5: loops log one summary at the end, with failures as
// data (answers PROBLEM-4). Three thousand lines become one line
// that answers every question about the run.
const failed: string[] = [];
for (const item of items) {
  try {
    await processItem(item);
  } catch {
    failed.push(item.id);
  }
}
if (failed.length > 0) {
  logger.warn("import.partial_failure", { failed_ids: failed, total: items.length });
}
```

### Why it matters

- Logs are the only witness when the customer hangs up. Structured fields with a
  correlation id turn "sometimes 500 on /sessions" into a query, a timeframe, and a
  cause in minutes.
- Leaked secrets in logs are unrecoverable: rotation of every credential in the body,
  plus an incident write-up, plus a compliance conversation. Redaction at the sink is
  the cheapest insurance in the codebase.
- Level discipline keeps pages honest: warn means degraded but serving, error means a
  human should look now, and per-item info noise is what makes the real warnings
  invisible.
- Field-shaped logs are also testable: an assertion that the signin-failure event
  contains no `password` field is a real test, and it fails loudly when someone adds
  one.

### Edge cases

- Huge payloads: truncate before redaction; a 5 MB base64 blob in a log line is its own
  outage of the log pipeline.
- Log injection: user input with newlines can forge log lines in plaintext sinks; JSON
  encoding at the sink neutralizes it, which is another argument for structured logs.
- Multitenancy: `tenant_id` belongs on every event; logs without it cannot be scoped in
  an incident, and scoping by grep is how tenants get mixed up.
- High-volume successes: sample or aggregate them; keep 100% of failures and warnings.
- Never log secrets "temporarily to debug" -- that is the exact sentence that appears in
  the incident report afterwards.
- Verify with R-BLD-33: exercise the change, then read the actual log lines produced and
  confirm the fields, the ids, and the absence of anything redactable.

---

## 11. Feature-flagged rollout of a risky change

**Context.** The pricing engine is being replaced; the new one is 3% faster in staging
and unproven with real traffic. It ships dark, then by percentage, with a kill switch.
Governed by workflow 7 (feature behind a flag) in
[workflows/implementation-workflows.md](../workflows/implementation-workflows.md) and
R-BLD-54 (rehearse the rollback); R-BLD-45 warns what a flag must not become.

### BAD

```ts
// BAD: the flag is an afterthought wired into the code it guards.
export function computeTotal(cart: Cart): Total {
  const useNewPricing = flags.isEnabled("pricing-v2");
  // PROBLEM-1: resolved at call time from a remote service with a
  // 50ms timeout -- inside a hot function called six times per
  // request. Latency and availability now depend on a control plane.
  if (useNewPricing) return newPricing(cart);
  return oldPricing(cart);
}

// PROBLEM-2: no default when the flag service is down. isEnabled
// throws, computeTotal throws, and checkout dies because an
// experiment's control plane caught a cold. The flag's failure is
// on the critical path.

// PROBLEM-3: percentage by coin flip.
const enabled = Math.random() < 0.1;
// A user gets v2 on the cart page and v1 on the confirmation page:
// the two totals disagree, and support tickets follow. Non-sticky
// bucketing also makes the rollout uninterpretable: exposure is
// random per request, so cohorts do not exist.

// PROBLEM-4: cleanup never happens. pricing-v2 ships, stabilizes, and
// the branch stays for two years; the next reader must learn both
// engines to touch this file. R-BLD-45's warning in full: a flag
// that unifies two paths becomes a permanent second codebase.
```

### GOOD

```ts
// GOOD: resolved once per request, defaulted safe, bucketed sticky,
// dead on a date.
type PricingEngine = "v1" | "v2";

export function resolvePricingEngine(req: Request): PricingEngine {
  // RATIONALE-1: one resolution per request, from a cached snapshot
  // refreshed by a background task. No remote call inside a hot
  // function (answers PROBLEM-1).
  const config = flagCache.get("pricing-v2");
  // RATIONALE-2: failure defaults to the old path. The risky change
  // is opt-in even when the flag system itself is down (answers
  // PROBLEM-2): the flag's failure mode is the safe mode.
  if (!config) return "v1";

  const userId = req.user?.id ?? req.ip ?? "anonymous";
  // RATIONALE-3: an allowlist for staff canaries before any
  // percentage rollout, so the first real traffic is people who can
  // file a good bug report.
  if (config.allowlist.includes(userId)) return "v2";

  // RATIONALE-4: deterministic sticky bucketing. A stable hash of the
  // user id means the same user always sees the same engine, on every
  // page and every retry, and the rollout percentage is exact
  // (answers PROBLEM-3).
  const bucket = hashStable(userId) % 100;
  return bucket < config.rolloutPercent ? "v2" : "v1";
}

export function computeTotal(cart: Cart, engine: PricingEngine): Total {
  // RATIONALE-5: the decision is made once at the boundary and passed
  // in. The guarded code stays pure, and tests set the engine
  // directly without touching the flag system.
  return engine === "v2" ? newPricing(cart) : oldPricing(cart);
}

// RATIONALE-6: exposure is logged with the decision, so a "totals
// look wrong" ticket is answered with the user's bucket, not with
// guesswork; the same log powers the metric that compares error
// rates per engine.
logger.info("pricing.engine_selected", { user_id: userId, engine: engine });

// RATIONALE-7: the removal plan lives with the flag: pricing-v2 is
// removed by 2025-09-01, owner @pricing-team, ticket TICKET-4311. A
// flag without a removal date is a permanent second codebase
// (answers PROBLEM-4; see R-BLD-45).
```

```yaml
# flags.yaml -- declarative, reviewable, diffable in git (R-BLD-52).
pricing-v2:
  description: "New pricing engine"
  owner: pricing-team
  rollout_percent: 5
  allowlist: ["staff-42", "staff-7"]
  default_on_unavailable: false   # fail to v1 when the flag store is down
```

### Why it matters

- The flag exists to make "stop" cheaper than "explain". If its failure mode is
  dangerous, or its resolution is slow, or its buckets shuffle, the risky change has
  traded a correctness risk for an availability one, which is not progress.
- Sticky bucketing is what makes a rollout measurable: without stable cohorts, error
  rates per engine are noise, and every rollout decision is a coin toss wearing a
  dashboard.
- Safe defaults invert the question from "is the flag service healthy" to "is the new
  code proven", which is the question the rollout was actually about.
- The removal date is the part that keeps the codebase honest; unremoved flags accrete
  until every function reads like both versions at once (R-BLD-45).

### Edge cases

- Sticky across sessions for checkout flows: persist the decision at session start, so
  a mid-checkout flag flip cannot change the price under the user's cursor.
- Per-tenant flags: bucket within the tenant, and keep tenant overrides in the same
  config file so the diff shows the whole rollout state.
- Both paths must be tested: CI runs the flag on and the flag off (and the CI-level
  default should be "off", matching production's safe default).
- Flags in hot loops: hoist to the request boundary; a flag read per iteration is
  PROBLEM-1 in miniature.
- Cache keys must include the engine, or the two paths share cached totals and the
  rollout measures nothing.
- Kill procedure: rehearse it (R-BLD-54). Flip to v1 with one config change and confirm
  the traffic actually moved, before the day you need it.

## 12. Test doubles done right: mock boundaries, not internals

**Context.** Checkout charges through a payment gateway and writes receipts. The tests
must survive refactors, run without network, and still catch real failures. Governed by
R-BLD-15 (prefer fakes at boundaries over mocking everything), R-BLD-11 (assert
observable behavior), and Pattern B/D in [references/testing.md](../references/testing.md).

### BAD

```ts
// BAD: the tests mock the implementation instead of the boundary.
import { vi, test, expect } from "vitest";
import { Checkout } from "../src/checkout.js";

vi.mock("../src/money.js", () => ({ formatCents: vi.fn(() => "1.00 EUR") }));

test("checkout shows the total", () => {
  render(<Checkout cart={cart} />);
  // PROBLEM-1: the assertion passes only because an internal helper
  // was replaced. Rename formatCents to formattedCents -- a refactor
  // with zero behavior change -- and this test fails while the app
  // still works. The test has pinned the implementation, not the
  // behavior. (And the real formatting logic is now tested by
  // nothing.)
  expect(screen.getByText("1.00 EUR")).toBeTruthy();
});

test("checkout calls the pricing pipeline in order", () => {
  // PROBLEM-2: asserting the private call order. Swapping two pure
  // helper calls -- no observable change -- breaks the test. Every
  // harmless refactor now costs a test edit, so people start skipping
  // refactors, which is how code rots.
  expect(pricingSpy.mock.calls).toEqual([
    [cart], ["applyDiscount"], ["applyTax"],
  ]);
});

test("charge sends the right request", () => {
  // PROBLEM-3: the network boundary is asserted by URL string, and
  // the response is a bare object with no relation to the real
  // gateway. The test proves the code builds a string; it proves
  // nothing about the conversation with the gateway.
  fetchMock.mockResolvedValue({ json: async () => ({ ok: true }) });
  await checkout.place(cart);
  expect(fetchMock).toHaveBeenCalledWith(
    "https://gw.example.com/v1/charge", expect.anything(),
  );
});
```

### GOOD

```ts
// GOOD: the seam is the payment gateway (a real boundary), not a
// private helper.
export interface PaymentGateway {
  charge(amountCents: number): Promise<{ receiptId: string }>;
}

export class FakeGateway implements PaymentGateway {
  readonly chargedAmounts: number[] = [];
  constructor(private readonly outcome: "ok" | "declined" = "ok") {}
  async charge(amountCents: number): Promise<{ receiptId: string }> {
    if (this.outcome === "declined") {
      // RATIONALE-1: the fake implements the contract's failure mode,
      // typed like the real thing. Failure injection is a property
      // of the fake, which is what makes the failure-path tests
      // cheap (R-BLD-15).
      throw new PaymentDeclinedError("insufficient_funds");
    }
    this.chargedAmounts.push(amountCents);
    return { receiptId: "rcpt-test-1" };
  }
}

function makeCheckout(gateway: PaymentGateway): Checkout {
  // RATIONALE-2: injection through the constructor, not module
  // patching. The production wiring passes the real gateway; tests
  // pass the fake. No global mocks, no module loader magic.
  return new Checkout(gateway);
}

test("a declined card keeps the cart and returns a non-retryable error", () => {
  const gateway = new FakeGateway("declined");
  const outcome = makeCheckout(gateway).place(cart);
  // RATIONALE-3: assertions are on observable outcomes: the cart is
  // intact and the error is typed. No internal call order, no
  // snapshot of internals (answers PROBLEM-1 and PROBLEM-2).
  expect(outcome.cart).toEqual(cart);
  expect(outcome.error).toBeInstanceOf(PaymentDeclinedError);
  expect(outcome.error.retryable).toBe(false);
});

test("checkout charges exactly the cart total", () => {
  // RATIONALE-4: the fake records what crossed the boundary, so the
  // *contract* can be asserted -- the amount that left the system --
  // without mocking internals (answers PROBLEM-3's intent correctly).
  const gateway = new FakeGateway();
  makeCheckout(gateway).place(cart);
  expect(gateway.chargedAmounts).toEqual([cart.totalCents]);
});
```

```python
# GOOD (Python contrast): patch at the boundary, not inside the module.
def test_charge_retries_on_transient_error(httpx_mock):
    # Patch the HTTP transport the gateway client uses -- the real
    # boundary -- and the test exercises every layer below it.
    httpx_mock.add_response(status_code=503)                # first attempt
    httpx_mock.add_response(json={"receipt_id": "rcpt-1"})  # retry
    receipt = gateway_client.charge(1200)
    assert receipt.id == "rcpt-1"
    # RATIONALE-5: the retry logic, the request building, and the
    # response parsing are all real code under test. Only the network
    # itself is fake.
```

### Why it matters

- Tests that mock internals break on every refactor and catch no regressions, which
  teaches the team that tests are overhead -- and that lesson costs more than any bug.
- The boundary fake is reusable across every test that needs the dependency, keeps its
  behavior in one place, and makes failure injection declarative instead of per-test
  ceremony.
- Asserting the contract (what crossed the boundary, what the user observes) is exactly
  what survives refactors, because refactors change internals and not contracts.
- Module-level patching hides wiring problems: production can be misconfigured forever
  while every test passes, because the tests never used the real wiring path.

### Edge cases

- Fake drift: the fake can diverge from the real gateway. Keep it honest with a
  contract test that runs the fake and the real client against the same fixture set
  (or against a stub server) and asserts identical observable outcomes.
- Stateful boundaries: prefer a real implementation where it is cheap (in-memory
  SQLite for a repository, a local container for Postgres) and reserve fakes for the
  genuinely slow or flaky (network, email).
- Time and randomness: inject a clock and a seed instead of mocking global time;
  mocking `Date.now` is internal-mocking wearing a disguise.
- When a mock is right: for events with no other observable trace ("an audit record was
  submitted"), a boundary-level verify on the port is the honest assertion.
- Snapshot testing a whole response object is internal-mocking again: assert the fields
  a client relies on, per Pattern B.
- Keep one test per boundary failure mode: declined, timeout, malformed response; the
  fake makes each a one-line constructor argument.

---

## Cross-example themes

The twelve topics repeat the same small set of moves. Naming them makes the moves
transferable to cases this file does not cover:

1. **Validate at the boundary; trust below it** (topics 1, 4, 9). One explicit schema
   per boundary, rejection over repair, and everything inside the boundary typed.
2. **Failures are values with codes** (topics 2, 7, 10). Typed, retryable-flagged,
   mapped to responses in exactly one place, never matched by message text.
3. **Make retried work harmless** (topics 3, 7, 8). Claim-then-act ordering, database
   enforced uniqueness, idempotent effects under at-least-once delivery.
4. **Atomicity belongs to the store** (topics 3, 6, 8). The unique index, the
   transaction, and the single atomic statement beat application discipline and
   in-process locks every time.
5. **Safe defaults everywhere** (topics 9, 11). Missing config fails fast; missing flag
   config means the old path; absent means restrictive, never permissive.
6. **Observability is designed, not sprinkled** (topics 7, 10). Structured fields,
   correlation ids, summaries over loops, redaction at the sink.
7. **Seams at boundaries, not inside** (topics 5, 12, 11). Inject the gateway, the
   clock, the engine; fake the boundary; assert the contract.

When a new situation does not match any topic, find which theme it belongs to and
apply that move; the themes, unlike the stacks, do not expire.

## How these examples connect to the rest of collestro-build

Each topic implements named rules and is verified by named patterns; this table is the
citation map, so an example never needs to restate what the rules already say:

| Topic | Governing rules | Workflow | Test pattern |
| --- | --- | --- | --- |
| 1. Boundary validation | R-BLD-23, R-BLD-24 | 1. Backend endpoint | Pattern B |
| 2. Typed errors | R-BLD-24, R-BLD-26 | 1. Backend endpoint | Pattern B (failure injection) |
| 3. Idempotency keys | R-BLD-37, PR-008 | 1. Backend endpoint | Pattern C (idempotence) |
| 4. Pagination | R-BLD-34, R-BLD-39, PR-001 | 1. Backend endpoint | Pattern B + boundary walk |
| 5. N+1 fix | R-BLD-39, PR-001 | 1. Backend endpoint | Query-count assertion |
| 6. Cache invalidation | R-BLD-23 | 1. Backend endpoint | R-BLD-36 failure exercise |
| 7. Retries and DLQ | R-BLD-36, R-BLD-37 | 1. Backend endpoint | R-BLD-36 failure exercise |
| 8. Race fix | R-BLD-37, PR-008 | 3. Bug fix with regression test | Concurrency invariant test |
| 9. Secrets | R-BLD-29 | 5. Configuration change | Boot fail-fast test |
| 10. Logging | R-BLD-26, R-BLD-33 | 1. Backend endpoint | Log-field assertion |
| 11. Flagged rollout | R-BLD-45, R-BLD-54 | 7. Feature behind a flag | Flag on/off matrix |
| 12. Test doubles | R-BLD-11, R-BLD-15 | 2. UI feature slice | Pattern A/B with fakes |

Per-language gate items that keep these habits honest at review time live in
[checklists/implementation-gates.md](../checklists/implementation-gates.md); the
underlying principles are the laws in
[laws/engineering-laws.md](../laws/engineering-laws.md) (Demeter for boundaries, Hyrum
for contracts, Goodhart for coverage games).

## Quick index by situation

- About to accept user input in a handler: topic 1, then Pattern B tests.
- Writing a `catch` or inventing an error message: topic 2 first.
- Building a charge, a webhook receiver, or any retried write: topic 3.
- Adding `LIMIT ... OFFSET` or a `page` query parameter: topic 4.
- A query inside a loop, or dot-accessing associations in a template: topic 5.
- Adding `cache.get` anywhere: topic 6, especially the key namespace.
- Writing `while True` around a send: topic 7.
- Reading a value to add to it and writing it back: topic 8.
- Writing `os.getenv("X", "some-default")` for anything sensitive: topic 9.
- Logging a request body, an error message, or a loop item: topic 10.
- Shipping anything unproven to real users: topic 11.
- About to write `vi.mock` or `patch` for an internal function: topic 12.

## Keeping this file maintained

- A new topic has the same five parts, numbers its PROBLEM/RATIONALE markers locally,
  cites the rules it implements, and lands between 140 and 180 lines so the file stays
  scannable; add the entry to the table of contents and the quick index.
- Language choices follow the codebase the examples serve, not the author's preference;
  a new stack in the codebase deserves an example in that stack.
- If a GOOD block contradicts a rule or a newer pattern replaces an example, fix or
  replace the example; do not fork advice into another document.
- Keep every character ASCII: arrows are `->`, dashes are `--`, quotes are straight.
- When a review comment names a defect this file's markers cover, cite the topic
  number in the review; when it names one the file lacks, that is the next topic.

---

## Appendix A: Annotated micro-fixes

The topics above cover whole mechanisms. This appendix collects the small defects that
show up in review one line at a time: each entry is a BAD line, the corrected line, and
one sentence of why. Use them as review ammunition; cite them by appendix letter.

### A.1 The empty catch

```ts
// BAD: the failure exists, is recorded nowhere, and pretends success.
try { await auditLog.write(event); } catch (e) {}

// GOOD: failures are either handled or propagated; never both absent.
try { await auditLog.write(event); }
catch (err) { logger.warn("audit_write_failed", { err: String(err) }); }
// Why: an audit write that silently vanishes is a compliance incident
// discovered a year later, with no breadcrumb anywhere.
```

### A.2 The coerced number

```ts
// BAD: Number() accepts "12px" as NaN and "" as 0, and 0 then flows on.
const limit = Number(req.query.limit) || 20;

// GOOD: parse explicitly, validate the type, then default.
const parsed = Number(req.query.limit);
const limit = Number.isInteger(parsed) && parsed > 0 ? parsed : 20;
// Why: the implicit path turns malformed input into a legal-looking
// value, which is topic 1's PROBLEM-3 in one line.
```

### A.3 The unawaited forEach

```ts
// BAD: forEach does not await. The function returns before any write
// finishes, and errors surface as unhandled rejections later.
rows.forEach(async (row) => { await save(row); });

// GOOD: await the sequence, or await all with a deliberate error policy.
for (const row of rows) { await save(row); }
// or: await Promise.all(rows.map((row) => save(row)));
// Why: the BUG is a return-early-plus-crash-later; choose sequential
// when order matters, parallel when throughput does, never forEach.
```

### A.4 The JSON.parse at the boundary

```ts
// BAD: a malformed body becomes an unhandled throw with a 500.
const payload = JSON.parse(raw);

// GOOD: parse where the trust boundary is, and answer 400, not 500.
let payload: unknown;
try { payload = JSON.parse(raw); } catch { return res.status(400).json({ error: "bad_json" }); }
// Why: malformed input is a client error; only schema validation
// after a successful parse is allowed to say validation_failed (422).
```

### A.5 The env var cast

```ts
// BAD: the cast makes the type checker stop asking; the value can
// still be undefined in every real environment.
const queueUrl = process.env.QUEUE_URL as string;

// GOOD: read through a require() helper that fails at boot (topic 9).
const queueUrl = requireEnv("QUEUE_URL");
// Why: `as string` is a promise to the compiler, not to production.
```

### A.6 The prefix-less LIKE

```sql
-- BAD: a leading wildcard cannot use the btree index; this scans and
-- slows exactly as the table grows.
SELECT * FROM users WHERE email LIKE '%@example.com';

-- GOOD: anchor the prefix, or use a dedicated trigram index.
SELECT * FROM users WHERE email LIKE '%@example.com';
-- Why: if the product truly needs suffix search, say so with a
-- pg_trgm index and a comment, not with a query that scans on busy
-- Fridays (PR-001).
```

### A.7 The unanchored regex

```ts
// BAD: without anchors this matches an email hidden anywhere in the
// string, so "evil.com?x=user@a.com" passes.
const isEmail = /.+@.+\..+/.test(input);

// GOOD: anchor both ends and keep the pattern simple.
const isEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(input);
// Why: validation regexes are full-string contracts; a partial match
// is a yes that means no.
```

### A.8 The deep clone by JSON

```ts
// BAD: dates become strings, undefined vanishes, and Maps become {}.
const copy = JSON.parse(JSON.stringify(state));

// GOOD: structuredClone, or an explicit copy that names what it keeps.
const copy = structuredClone(state);
// Why: silent field loss in a "copy" is a data bug that only shows on
// the fields nobody tested; a named copy function at least owns it.
```

### A.9 The missing LIMIT

```sql
-- BAD: fine today, a full-table dump on the day the table matters.
SELECT * FROM audit_events WHERE tenant_id = $1;

-- GOOD: bounded, with the cap chosen by the product, not the client.
SELECT * FROM audit_events WHERE tenant_id = $1 ORDER BY created_at DESC LIMIT 200;
-- Why: every read path is bounded (R-BLD-34's "many" and "maximum"),
-- and the day this query runs against the big tenant is the day the
-- missing LIMIT becomes an outage.
```

### A.10 The floating setTimeout retry

```ts
// BAD: a retry ladder implemented by hand, with no cap and no jitter,
// invisible to the queue metrics that topic 7 owns.
const retry = (fn, n = 0) => fn().catch(() => setTimeout(() => retry(fn, n + 1), 1000));

// GOOD: hand the retry policy to the queue or use a named helper with
// MAX_ATTEMPTS, backoff with jitter, and a dead-letter path.
await queue.enqueue(job, { maxAttempts: 5, backoff: "exponential-jitter" });
// Why: every hand-rolled retry loop is topic 7's BAD block in
// miniature; the policy belongs where attempts are counted once.
```

### A.11 The interpolated query

```ts
// BAD: string-built SQL, one user input away from an injection and a
// breach postmortem.
const rows = await db.query(`SELECT * FROM users WHERE name = '${name}'`);

// GOOD: parameterized, always, even for "trusted" inputs.
const rows = await db.query(`SELECT * FROM users WHERE name = $1`, [name]);
// Why: the parameterized version is also faster to read; there is no
// trade here, only the rule.
```

### A.12 The promise forgotten

```ts
// BAD: a floating promise. The write may fail; nobody will know, and
// the response says success regardless.
void sendWelcomeEmail(user);

// GOOD: either await it, or route it through the job queue where
// failures are retried and dead-lettered (topic 7).
await jobs.enqueue("send_welcome_email", { userId: user.id });
// Why: "void" is a decision that errors do not matter; if that is
// true, the job queue is the honest place to say it.
```

## Appendix B: Reviewer prompts for this file

When reviewing a change, match its diff against the topics and ask the marker question
for each: which PROBLEM markers appear here? The prompts below convert the topics into
one-line review questions, in the order a reviewer reads the diff:

1. Boundary: is every input field validated once, against a named schema (topic 1)?
2. Errors: does every failure carry a code and a retryability, mapped at one edge
   (topic 2)?
3. Writes: can this write be retried safely, with a claim recorded before the effect
   (topic 3)?
4. Reads: are list queries bounded, sorted by a unique key, and paginated by cursor
   where the table is live (topic 4)?
5. Loops: is there any query or HTTP call inside a loop over results (topic 5)?
6. Caches: do cache keys include tenant and version, and does the write path
   invalidate (topic 6)?
7. Queues: are attempts bounded by the broker, effects idempotent, and poison isolated
   (topic 7)?
8. Shared state: is every read-modify-write atomic in the store (topic 8)?
9. Config: are secrets required at boot, defaulted never, and dumped never (topic 9)?
10. Logs: are events structured, correlated, redacted, and level-disciplined
    (topic 10)?
11. Flags: is the risky path defaulted off, bucketed sticky, and dated for removal
    (topic 11)?
12. Tests: do the doubles sit on boundaries, and do assertions survive a refactor
    (topic 12)?

A reviewer who finds a marker should cite it as "examples topic N, PROBLEM-M" plus one
sentence on the consequence; the fix is already in the GOOD block beside the marker.

## Appendix C: A worked pass over one change

To show the file in use end to end, here is a real-shaped change read through the
topics: "add an export endpoint that emails a tenant's orders as CSV".

1. Topic 1 applies at the boundary: the endpoint takes `from`, `to`, and an optional
   status filter. Each is bounded and typed in one schema; an unbounded date range is
   rejected rather than clamped, because a clamp would silently export ten years.
2. Topic 2 applies to the send: the mail provider failing transiently is typed
   retryable; a malformed tenant id is typed as a client error; nothing in the response
   contains the provider's raw error.
3. Topic 3 applies to the send itself: the export carries a deterministic id
   (`export:{tenant}:{range-hash}`), so a client retry cannot email the report twice.
4. Topic 5 applies to the query: the CSV is built from one batched read per page of the
   cursor-paginated orders (topic 4 governs the pages), never one query per order.
5. Topic 7 applies to the job: the export runs on the queue with bounded attempts and
   jittered backoff; a poison message (corrupt tenant data) lands in the dead letter
   with the reason, not in an infinite loop.
6. Topic 9 and topic 10 apply to the config and logs: the mail provider key is required
   at boot; the logs carry `tenant_id` and `export_id`, the recipient domain, and no
   addresses or tokens.
7. Topic 11 applies to the rollout: the endpoint ships behind `orders-export`, defaulted
   off, allowlisted to two staff tenants first, with a removal date for the flag.
8. Topic 12 applies to the tests: a FakeMailer at the mail boundary asserts "one email,
   right attachment name, right tenant", and the boundary tests assert the four-quadrant
   contract from Pattern B.

The change is then verified per R-BLD-32 to R-BLD-36: run it, export a real tenant,
stop the mailer and watch the retry, replay the dead letter after the fix. That single
paragraph is most of an implementation plan; the topics, read in order, are the plan.
