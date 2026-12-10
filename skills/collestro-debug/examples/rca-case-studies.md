# RCA Case Studies

Eleven worked root-cause analyses, each a complete investigation from first
symptom to prevention. The cases are composites: the stacks and numbers are
realistic, the company names are invented, and every case includes the
hypotheses that died, because a case study without wasted motion teaches the
wrong reflex.

This file is the worked layer of the collestor-debug skill. The laws file
explains why the method holds, the rule catalog says what to type next, the
playbooks give recipes for the four most expensive bug classes, and the
failure case library lists short symptom-cause pairs. When you need to see
the whole method survive contact with a specific mess, read here.

- Laws: [debugging-laws.md](../laws/debugging-laws.md)
- Rules: [debug-rule-catalog.md](../rules/debug-rule-catalog.md)
- Playbooks: [playbooks.md](../references/playbooks.md)
- Short cases: [failure-case-library-part-01.md](failure-case-library-part-01.md) through [part 04](failure-case-library-part-04.md)
- Process card: [debugging-and-rca-skills.md](../workflows/debugging-and-rca-skills.md)
- Companion worksheets: [debug-checklists.md](../checklists/debug-checklists.md)

## Table of contents

- [1. How to read these case studies](#1-how-to-read-these-case-studies)
- [2. Case 01: Order-dependent flake in the invoice tax suite](#2-case-01-order-dependent-flake-in-the-invoice-tax-suite)
- [3. Case 02: Slow heap leak that OOMs a Node API every nine days](#3-case-02-slow-heap-leak-that-ooms-a-node-api-every-nine-days)
- [4. Case 03: Parallel token refreshes that log users out](#4-case-03-parallel-token-refreshes-that-log-users-out)
- [5. Case 04: Checkout regression after a major ORM upgrade](#5-case-04-checkout-regression-after-a-major-orm-upgrade)
- [6. Case 05: Random 401s after secret rotation, only in production](#6-case-05-random-401s-after-secret-rotation-only-in-production)
- [7. Case 06: Rare 502s born from two disagreeing idle timeouts](#7-case-06-rare-502s-born-from-two-disagreeing-idle-timeouts)
- [8. Case 07: Weekly signups redistributed by a naive timestamp](#8-case-07-weekly-signups-redistributed-by-a-naive-timestamp)
- [9. Case 08: Native crash that follows the 64-bit ABI](#9-case-08-native-crash-that-follows-the-64-bit-abi)
- [10. Case 09: Hydration mismatch that blanks dashboards outside en-US](#10-case-09-hydration-mismatch-that-blanks-dashboards-outside-en-us)
- [11. Case 10: Preflight requests that die at the gateway in production](#11-case-10-preflight-requests-that-die-at-the-gateway-in-production)
- [12. Case 11: Twice-deducted loyalty points from an expiring idempotency lock](#12-case-11-twice-deducted-loyalty-points-from-an-expiring-idempotency-lock)

## 1. How to read these case studies

Each case is a complete investigation, written in the order the work actually
happened, including the hypotheses that never survived their experiment. The
eleven cases cover the failure classes that recur most often across the
playbooks and the failure case library, but at full depth: evidence excerpts,
ranked hypotheses, the single experiment that decided, and the guardrail that
prevents the next occurrence.

Every case uses the same anatomy, so you can jump to the part you need:

- Symptom and impact: what a user or a dashboard saw, and what it cost.
- Environment: the stack, the scale, and the factors the failure depends on.
- Reproduction path: how a deterministic trigger was built, or why none was.
- Evidence collected: the logs, traces, metrics, and state that decided.
- Hypotheses ranked: at least three mechanisms, each paired with the
  experiment that would separate it from the others.
- The experiment and what it revealed: one variable changed, one observation.
- Root cause, trigger, and contributing conditions: the three-layer answer
  the workflow card demands, kept separate on purpose.
- The fix: a diff against the mechanism, with any rejected symptom patch named.
- Regression test: something red on the old code, green on the new.
- Prevention: the guardrail, always tied to its enforcement mechanism.
- What would have made it faster: the wasted motion, named honestly.

Three reading modes:

- Triage pass: read the symptom, the hypothesis table, and the root cause
  section only. This is the on-call mode: match the shape, borrow the
  experiment, and do not copy the fix.
- Full read: for engineers building debugging skill. The evidence sections
  are the point, because they show what "collect evidence" means concretely:
  which query, which log line, which histogram, and in which order.
- Review mode: after your own incident, score your session against the
  closest case and write down which step you skipped and what the skip cost.

Index by symptom class:

| Class | Case | Recipe | First evidence move |
| --- | --- | --- | --- |
| Flaky test | Case 01 | P1 | Print the seed; run the suspect pair in isolation |
| Memory leak | Case 02 | P2 | Snapshot diff; listener and cache counts per request |
| Race condition | Case 03 | P3 | Force the interleaving; count refresh calls per session |
| Slow query | Case 04 | P4 | Capture the real SQL; count spans per request |
| Prod-only auth failure | Case 05 | workflow | Same token against each instance directly |
| Intermittent 502 | Case 06 | workflow | Histogram of failures by idle gap |
| Analytics numbers wrong | Case 07 | workflow | Pair client and server events per session |
| Crash on specific devices | Case 08 | workflow | Tombstone registers versus fault address |
| SSR hydration mismatch | Case 09 | workflow | Locale by timezone matrix |
| CORS only in production | Case 10 | workflow | Bare preflight curl in two environments |
| Data corruption | Case 11 | P3 | Duplicate rows; spread against visibility timeout |

Conventions used throughout:

- Evidence blocks are representative excerpts rather than verbatim dumps;
  the shapes, orders of magnitude, and signatures are faithful to the class.
- Hypotheses are numbered H1, H2, and onward, and the winner varies across
  cases; H1 wins about half the time, which is the honest base rate.
- Every fix is a diff against the cause. Where a tempting symptom patch was
  considered and rejected, the case says why in one line.
- Prevention always names its enforcement mechanism: an alert, a CI job, a
  review rule, or a runbook gate. Prevention without enforcement is a wish.

Do not pattern-match to the nearest case and copy its fix. The cases exist to
show a method working: reproduce, collect evidence, rank hypotheses, run
one-variable experiments, ship a regression test. A case that resembles yours
is a source of hypotheses, not a source of patches.

## 2. Case 01: Order-dependent flake in the invoice tax suite

| Field | Value |
| --- | --- |
| Failure class | Flaky test, order-dependent test pollution |
| Stack | TypeScript monorepo, Jest 29, 4,100 specs, CI on 2 vCPU containers |
| Severity at discovery | P2: the main branch went red roughly twice per week |
| Recipe | [P1: flaky test](../references/playbooks.md) |
| Laws in play | Law 3 and law 7: [debugging-laws.md](../laws/debugging-laws.md) |
| Rules in play | R-DBG-01, R-DBG-05, R-DBG-31 to R-DBG-34: [debug-rule-catalog.md](../rules/debug-rule-catalog.md) |

### 2.1 Symptom and impact

`invoice-tax-rounding.spec.ts` failed about one CI run in twelve and passed
every time on developer laptops. The assertion diff was stable: expected
`42.10`, received `42.11`. Twice the failure moved to an unrelated spec in
the same project, which is what convinced the team the suite, not the test,
was sick. Engineers had begun re-running CI without reading the log, and one
green-after-retry merge carried a real rounding defect past review.

### 2.2 Environment

| Factor | Value |
| --- | --- |
| CI image | 2 vCPU, 4 GB; `--randomize` enabled in PR #4821 |
| Local machines | 8 to 12 cores; execution order alphabetical and stable before #4821 |
| Shared-state suspect | `rates.ts` exports a module-level singleton `RateTable` |
| Fixtures | Faker-style generator with a shared seed helper used by several specs |
| Reproduction rate | CI 1-in-12; local 0-in-30 before the seed was known |

### 2.3 Reproduction path

1. Read the CI failure log before touching code: Jest prints the random
   seed on failure, and seed `8471` appeared in every red run.
2. Replay locally with the failing seed: `npx jest --randomize --seed=8471`.
   The target spec failed on the third shuffle.
3. Narrow: run only `rates.spec.ts` followed by `invoice-tax-rounding.spec.ts`
   in that order. The failure reproduced in under two seconds.
4. Invert: run the target spec alone with the same seed. It passed.
5. Freeze the variables the playbook names first: mocked clock, blocked
   network. Neither changed the outcome, so time and network were cleared.

The pair in a fixed order became the reproduction contract, recorded in the
ticket before any code change, per R-DBG-01.

### 2.4 Evidence collected

CI log excerpt from a red run:

```text
FAIL src/billing/__tests__/invoice-tax-rounding.spec.ts
  invoice tax rounding
    x keeps line totals stable across recalcs (14 ms)
  Expected: 42.10
  Received: 42.11
  at Object.<anonymous> (src/billing/__tests__/invoice-tax-rounding.spec.ts:88:31)
Test Suites: 1 failed, 912 passed
Seed:       8471   (run with --showSeed to make seeds visible in every log)
```

Local shuffle matrix, twenty runs of the pair in both orders:

```text
order A: rates.spec.ts -> invoice-tax-rounding.spec.ts
runs:    20    failed: 20    seed-independent once the order is fixed
order B: invoice-tax-rounding.spec.ts -> rates.spec.ts
runs:    20    failed: 0
```

The teardown gap the pair exposed:

```ts
beforeAll(() => {
  rateTable.configure({ region: "EU", precision: 4, round: "half-even" });
});
// no afterEach or afterAll reset anywhere in the file
```

`invoice-tax-rounding.spec.ts` assumed the default table (`precision: 2`,
`round: "half-up"`) because alphabetical order had always put it first.

### 2.5 Hypotheses ranked, with the distinguishing experiment

| # | Hypothesis | Distinguishing experiment | Cost |
| --- | --- | --- | --- |
| H1 | Test pollution: another spec mutates the shared `RateTable` | Run the suspect pair in isolation, both orders | Minutes |
| H2 | CI is slower, so a real timeout inside the spec fires | Time the spec on CI with `--runInBand`; compare durations | Minutes |
| H3 | Worker parallelism changes results | Same seed, `--maxWorkers=1` versus default | Minutes |
| H4 | Date dependence: the spec reads a boundary-crossing clock | Freeze the clock and rerun the pair | Minutes |

H1 and H3 both explain "passes alone, fails after another spec", but only
H1 predicts order sensitivity without parallelism. That split is why the
pair test was chosen first.

### 2.6 The experiment and what it revealed

The pair ran in both orders on a laptop, with one variable changed from CI:
parallelism off, seed irrelevant.

```text
order A: 20/20 failures in 1.9 s total, single worker
order B: 20/20 passes
```

Order sensitivity without parallelism eliminated H2 and H3 in one move;
H4 was cleared by the clock freeze still failing. The revealed mechanism:
`rates.spec.ts` left the singleton configured for its EU precision test,
and the invoice spec read the leftover state. `git log -S
"rateTable.configure"` showed the call had been added three months earlier
and was silent until PR #4821 shuffled the order.

### 2.7 Root cause, trigger, and contributing conditions

- **Root cause.** A mutable module-level singleton shared across specs with
  no reset in any teardown.
- **Trigger.** PR #4821 enabled `--randomize`, which finally shuffled the
  alphabetical order the suite had quietly depended on.
- **Contributing conditions.** No convention or lint rule against mutable
  module state; CI retries masked red builds; the failure message pointed
  at arithmetic, so three engineers checked the math before the order.

This is the two-failure shape of law 13: the singleton existed for months,
and only the order shuffle let it bite.

### 2.8 The fix

The singleton became a factory, and consumers stopped reading ambient state:

```diff
- export const rateTable = new RateTable(defaults);
+ export function createRateTable(overrides?: Partial<RateConfig>): RateTable {
+   return new RateTable({ ...defaults, ...overrides });
+ }
```

```diff
- const { total } = recalcInvoice(invoice, rateTable);
+ const { total } = recalcInvoice(invoice, createRateTable());
```

```diff
 beforeAll(() => {
-  rateTable.configure({ region: "EU", precision: 4, round: "half-even" });
+  euTable = createRateTable({ region: "EU", precision: 4, round: "half-even" });
 });
+afterAll(() => { euTable = undefined; });
```

Retry logic was deliberately not added anywhere: retrying a polluted test
hides the bug, and the playbook names that pattern as a kept bug.

### 2.9 Regression test

Two guards: a fresh-registry default check, and a CI flake-detector job that
pins the known bad order.

```ts
test("rate table consumers never read ambient module state", () => {
  jest.resetModules();
  const { createRateTable } = require("../rates");
  expect(createRateTable().config).toEqual(defaultConfig);
});

test("invoice totals stay stable after another suite configures EU rates", () => {
  const eu = createRateTable({ region: "EU", precision: 4, round: "half-even" });
  applyEuRates(eu);                        // simulate the polluting suite
  const { total } = recalcInvoice(fixtures.standard, createRateTable());
  expect(total).toBe("42.10");
});
```

CI runs the pair in the bad order twenty times on every PR that touches
`src/billing`; the flake detector fails the PR if any run is red.

### 2.10 Prevention

- Shared mutable module state is a review blocker in this repo; the factory
  pattern above is the sanctioned shape.
- `--randomize` stays on permanently, and `--showSeed` prints the seed in
  every log line, not only failures.
- A flake quarantine with a named owner and a seven-day deadline replaced
  silent retries; the policy text lives with the workflow card.
- Reviewers ask one question about every export that is both mutable and
  module-level: who resets it?

### 2.11 What would have made it faster

- Printing the seed on success as well as failure would have connected the
  first red run to a reproducible order in minutes instead of weeks.
- The first two sessions checked the math because the assertion reads like
  a rounding bug; a state dump in the failure message would have redirected
  them on day one.
- Staging `--randomize` on a canary subset in the PR that introduced it
  would have surfaced the pollution in that PR's own CI run.

## 3. Case 02: Slow heap leak that OOMs a Node API every nine days

| Field | Value |
| --- | --- |
| Failure class | Memory leak in a long-running service |
| Stack | Node 20, Express, Kubernetes, 3 pods at a 1 GiB limit |
| Severity at discovery | P1: pods OOMKilled on a nine-day cadence |
| Recipe | [P2: memory leak](../references/playbooks.md) |
| Laws in play | Law 2 and law 13: [debugging-laws.md](../laws/debugging-laws.md) |
| Rules in play | R-DBG-11 to R-DBG-14, R-DBG-32, R-DBG-51: [debug-rule-catalog.md](../rules/debug-rule-catalog.md) |

### 3.1 Symptom and impact

RSS on every `orders-api` pod climbed about 40 MB per day with no errors in
the application log. Around day nine the container crossed its 1 GiB limit
and the kubelet killed it; traffic briefly degraded during the restart
storm because all three pods aged out on similar schedules. GC pauses grew
from 4 ms to 60 ms over the cycle, which showed up first as tail latency on
`/orders/:id`, not as a memory alarm.

### 3.2 Environment

| Factor | Value |
| --- | --- |
| Runtime | Node 20, `--max-old-space-size=768`, 1 GiB container limit |
| Deployment | 3 pods, rolling restarts, no soak environment |
| Observability | Prometheus RSS and heapUsed at 30 s; heap snapshots disabled in prod by policy |
| Release window | Regression window: anything after 2024.09.2 |
| Known noise | A weekly batch job inflates RSS briefly on Mondays |

### 3.3 Reproduction path

1. Scripted the real user journey rather than a synthetic loop over one
   function: create order, list orders, open order events, receive webhook.
2. Ran it against a staging pod at 12 requests per second.
3. Five-minute runs showed nothing, matching local experience; the
   playbook's snapshot-diff recipe needs hours, so run length was the first
   variable raised: two hours reproduced a +310 MB slope.
4. Kept everything else fixed while raising run length only; that experiment
   is recorded in section 3.6.

### 3.4 Evidence collected

Prometheus series for one pod, sampled hourly (MiB):

```text
hour:    0    4    8    12   16   20   24   28   32
rss:     312  322  333  343  355  366  377  389  401
heap:    181  188  195  203  210  218  226  234  243
ext:     12   12   13   12   13   12   13   12   13
slope:   rss +2.8 MiB/h, heap +2.6 MiB/h, external flat
```

The log line everyone had been filtering out as noise:

```text
2024-10-14T09:22:31Z WARN events (node:7) MaxListenersExceededWarning:
11 orderEvent listeners added to [EventEmitter]. Use emitter.setMaxListeners()
to increase limit; trace: at registerWebhookMetrics (metrics.js:41:16)
```

Two-hour snapshot diff on staging, three snapshots thirty minutes apart:

```text
constructor            snap2    snap3    delta    retained by
(closure)              14,211   27,812   +13,601  Context -> middleware stack
Context                14,211   27,812   +13,601  EventEmitter._events.orderEvent
Order                  9,102    17,844   +8,742   Context.order
WebhookSpan            14,205   27,801   +13,596  Context.span
(Map) orderCache       500      500      0        bounded LRU, stable
```

Counts equal to request volume, plus a stable bounded cache, pointed at
per-request registration rather than caching.

### 3.5 Hypotheses ranked, with the distinguishing experiment

| # | Hypothesis | Distinguishing experiment | Cost |
| --- | --- | --- | --- |
| H1 | Heap fragmentation, not a leak: heapUsed and RSS diverge | Compare heapUsed versus RSS slope under load | Free |
| H2 | Unbounded in-process cache keyed by request input | Expose cache size; watch across the soak | Low |
| H3 | Per-request listener registration that is never removed | Expose `emitter.listenerCount()`; hit the endpoint N times | Low |
| H4 | Native growth: Buffers pinned by a stream bug | Watch `external` in `process.memoryUsage()` | Free |

H3 and H2 both predict request-proportional growth, but only H3 predicts
listener-count growth plus the MaxListeners warning; H2 predicts a growing
Map size. One debug endpoint separates them in a single deployment.

### 3.6 The experiment and what it revealed

One variable: a `/debug/diag` endpoint returning `listenerCount()`,
`orderCache.size`, and `process.memoryUsage()`. Ten thousand synthetic
requests, sampled every thousand:

```text
requests:      0     1k    2k    5k    10k
listeners:     2     1001  2001  5001  10001
cache.size:    0     500   500   500   500     (LRU cap)
heapUsed MB:   181   212   243   336   490
external MB:   12    13    12    13    12
```

Listener count tracked request volume one-to-one; the cache stayed capped;
external stayed flat. H1, H2, and H4 were dead; H3 was confirmed. The
retainer chain in the snapshot diff named the registration site:
`registerWebhookMetrics`, a middleware added in 2024.09.2 that attached a
closure to `orderEventEmitter` per request and never detached it.

### 3.7 Root cause, trigger, and contributing conditions

- **Root cause.** A per-request `emitter.on("orderEvent", handler)` with no
  symmetric removal; each handler's closure retained the parsed order and
  its span.
- **Trigger.** Release 2024.09.2 introduced the middleware to time webhook
  deliveries.
- **Contributing conditions.** The MaxListeners warning was filtered by a
  log-noise rule; the RSS alert threshold measured fourteen days of growth,
  longer than the nine-day OOM cycle; heap snapshots were disabled in prod,
  which delayed confirmation but not discovery.

### 3.8 The fix

```diff
 app.use((req, res, next) => {
   const span = startWebhookSpan(req);
   const onEvent = (order) => span.record(order.id, order.status);
-  orderEventEmitter.on("orderEvent", onEvent);
+  res.on("finish", () => {
+    orderEventEmitter.off("orderEvent", onEvent);
+    span.end();
+  });
+  orderEventEmitter.once("orderEvent", onEvent);
   next();
 });
```

```diff
+ if (process.env.NODE_ENV === "production") {
+   metrics.gauge("order_event_listeners", orderEventEmitter.listenerCount("orderEvent"));
+ }
```

A bare `once` was rejected: the event may never fire for a given request,
so `finish`-time removal is the symmetric hook that always runs.

### 3.9 Regression test

A soak-style unit test that fails on the old middleware in under a minute:

```ts
test("middleware leaves no listeners behind after 1,000 requests", async () => {
  const app = buildApp();
  for (let i = 0; i < 1000; i += 1) {
    await request(app).get(`/orders/${i}`).expect(200);
  }
  expect(orderEventEmitter.listenerCount("orderEvent")).toBeLessThanOrEqual(2);
});
```

```ts
test("heap growth stays bounded across a 5,000-request soak", async () => {
  await warmup(500);
  const before = process.memoryUsage().heapUsed;
  await drive(5000);
  const after = process.memoryUsage().heapUsed;
  expect(after).toBeLessThan(before * 1.25);
});
```

The first test runs on every PR; the second runs nightly because it takes
about four minutes.

### 3.10 Prevention

- Any listener added per request must have a named removal path, checked in
  review; the middleware pattern above is the sanctioned shape.
- The MaxListeners warning is promoted to an error-level signal with its
  own alert instead of being filtered as noise.
- The RSS slope alert threshold was cut to three days of sustained growth.
- A nightly staging soak replays the real user journey and diffs heap
  snapshots; growth above five percent fails the job.
- Snapshot tooling stays enabled in staging so the next leak has evidence
  on day one, per the playbook's retainer-chain discipline.

### 3.11 What would have made it faster

- Routing one copy of the MaxListeners warning to the on-call channel ends
  this class of blindness; nobody connected it to the OOM for weeks.
- The nine-day cycle was visible in restart metrics; an alert on correlated
  pod deaths within an hour would have paged before user impact.
- Heap snapshots in staging from day one, instead of a policy debate about
  prod, would have produced the retainer chain in the first session.

## 4. Case 03: Parallel token refreshes that log users out

| Field | Value |
| --- | --- |
| Failure class | Race condition in async code |
| Stack | React SPA, fetch wrapper, OAuth2 with rotating refresh tokens |
| Severity at discovery | P1: about two percent of sessions signed out per day |
| Recipe | [P3: race condition](../references/playbooks.md) |
| Laws in play | Law 3 and law 6: [debugging-laws.md](../laws/debugging-laws.md) |
| Rules in play | R-DBG-03, R-DBG-21 to R-DBG-24, R-DBG-41: [debug-rule-catalog.md](../rules/debug-rule-catalog.md) |

### 4.1 Symptom and impact

Users were signed out mid-session, concentrated in the first minute after
opening the dashboard, which fires eight API calls in parallel. The auth
server logged `invalid_grant` on `POST /oauth/token` for sessions that had
signed in successfully seconds earlier. Support volume ran two tickets per
day per thousand users, and the word "random" appeared in every one of them.

### 4.2 Environment

| Factor | Value |
| --- | --- |
| Client | React SPA; `apiFetch()` wrapper retries once after refresh |
| Token model | 15-minute access token, single-use rotating refresh token |
| Refresh endpoint | `POST /oauth/token`; reuse of a spent token returns 400 `invalid_grant` and revokes the session |
| Dashboard | Eight parallel calls on mount since the v4 refactor (two before) |
| Server logs | Structured, with session id, grant result, and refresh token id |

### 4.3 Reproduction path

1. Paired `invalid_grant` events with the preceding successful refresh for
   the same session: two token requests within a second, both launched by
   the same page load.
2. In the browser, throttled the network to Slow 3G, set the access token
   to expire, reloaded the dashboard. Signed out about one time in three.
3. Narrowed to the wrapper: a unit test with two expiring calls, each gated
   on a controllable promise, forced the interleaving deterministically.
4. The forced-interleave test is the reproduction contract: red on the old
   wrapper, green after the fix, runnable in milliseconds.

### 4.4 Evidence collected

Auth server log for one affected session:

```text
09:00:01.102 POST /oauth/token grant=refresh_token session=s_881 result=ok           rt_id=rt_41
09:00:01.210 POST /oauth/token grant=refresh_token session=s_881 result=invalid_grant rt_id=rt_41 reuse=true
09:00:01.211 client s_881: session revoked (reuse detected)
```

HAR summary from a reproducible browser session, dashboard mount:

```text
GET /api/summary      401  (at 0.00 s)
GET /api/positions    401  (at 0.01 s)
GET /api/alerts       401  (at 0.01 s)
POST /oauth/token     200  (at 0.31 s)  <- caller A
POST /oauth/token     400  (at 0.44 s)  <- caller B, same spent rt_id
GET /api/summary      200  (retry after A)
GET /api/positions    (no retry; wrapper signed the user out)
```

The wrapper code the traces pointed at:

```ts
async function apiFetch(url: string, opts?: RequestInit) {
  let res = await fetch(url, opts);
  if (res.status === 401) {
    const tokens = await refreshTokens();      // no single-flight
    res = await fetch(url, authed(opts, tokens));
  }
  return res;
}
```

### 4.5 Hypotheses ranked, with the distinguishing experiment

| # | Hypothesis | Distinguishing experiment | Cost |
| --- | --- | --- | --- |
| H1 | Concurrent refresh race: parallel 401s each refresh, second uses the spent token | Unit test with two gated 401 calls; count refresh invocations | Minutes |
| H2 | Client clock skew makes tokens look expired early | Log client drift versus server on each refresh; compare distributions | Low |
| H3 | Cookie handling breaks refresh on some browsers | Replay refresh via curl with and without credentials; browser matrix | Low |
| H4 | Server reuse detection is stricter than documented | Replay a spent token after a confirmed success; compare with spec | Low |

H1 predicts exactly two refresh calls sharing one `rt_id` a few hundred
milliseconds apart; H2 through H4 predict one refresh call failing for a
different reason. Counting refresh calls per incident session separates H1
from the rest without touching any code.

### 4.6 The experiment and what it revealed

The log pairing already counted the calls: two `POST /oauth/token` per
affected session, same `rt_id`, 108 ms apart. To satisfy one-variable
discipline, the gated unit test reproduced it deterministically:

```ts
test("two parallel 401s each trigger a refresh", async () => {
  const gate = deferred();
  refreshTokensSpy.mockImplementation(() => gate.promise);
  const a = apiFetch("/api/summary", { auth: expired() });
  const b = apiFetch("/api/positions", { auth: expired() });
  gate.resolve({ access: "tok2", refresh: "rt_42" });
  await Promise.all([a, b]);
  expect(refreshTokensSpy).toHaveBeenCalledTimes(2);   // becomes 1 after fix
});
```

The test was red before the fix and green after; the HAR confirmed the
production shape matched the forced interleaving. The skew and cookie
hypotheses were dropped without a browser matrix because the predicted
call counts did not match the observation.

### 4.7 Root cause, trigger, and contributing conditions

- **Root cause.** Check-then-act on token validity in `apiFetch` with no
  single-flight: every parallel caller refreshes independently, and the
  rotating refresh token makes the second refresh destructive.
- **Trigger.** The v4 dashboard refactor raised concurrent calls on mount
  from two to eight, pushing collision probability from negligible to about
  two percent of sessions.
- **Contributing conditions.** Reuse detection revokes the whole session,
  correct against theft and brutal for this race; the wrapper's retry
  covered only the winner; no alert existed on `invalid_grant` rate, so the
  signature sat visible for weeks before anyone looked.

### 4.8 The fix

Single-flight the refresh; every queued caller shares one result:

```diff
+ let refreshInFlight: Promise<Tokens> | null = null;
+
  async function refreshTokens(): Promise<Tokens> {
+   if (!refreshInFlight) {
+     refreshInFlight = postRefresh().finally(() => {
+       refreshInFlight = null;
+     });
+   }
+   return refreshInFlight;
  }
```

```diff
  if (res.status === 401) {
-   const tokens = await refreshTokens();
+   const tokens = await refreshTokens();          // shared promise
    res = await fetch(url, authed(opts, tokens));
  }
```

The auth server was left unchanged: reuse detection stays strict, because
the client can no longer race itself.

### 4.9 Regression test

Deterministic replay of the exact interleaving, plus a failure-path test:

```ts
test("N parallel 401s share one refresh and every retry succeeds", async () => {
  const calls = ["/api/summary", "/api/positions", "/api/alerts", "/api/notes"];
  const gate = deferred();
  refreshTokensSpy.mockImplementation(() => gate.promise);
  const results = await Promise.all(calls.map((c) => apiFetch(c, { auth: expired() })));
  gate.resolve({ access: "tok2", refresh: "rt_42" });
  expect(refreshTokensSpy).toHaveBeenCalledTimes(1);
  expect(results.every((r) => r.ok)).toBe(true);
});
```

```ts
test("a failed refresh propagates once, not per caller", async () => {
  refreshTokensSpy.mockRejectedValueOnce(new GrantError("invalid_grant"));
  const settled = await Promise.allSettled([apiFetch("/a"), apiFetch("/b")]);
  expect(settled.every((s) => s.status === "rejected")).toBe(true);
  expect(revokeSpy).toHaveBeenCalledTimes(1);
});
```

### 4.10 Prevention

- The fetch wrapper is the only place 401s are handled; a lint rule blocks
  direct `fetch` in application code.
- An alert on `invalid_grant` per minute above baseline now pages the auth
  owners, because the same signature also catches token theft early.
- Rotating-token providers are documented as "assume concurrent callers";
  the wrapper contract states that refresh must be single-flight.
- The interleave replay test is tagged and runs in CI so regressions fail
  in seconds, per the playbook's replay discipline.

### 4.11 What would have made it faster

- The auth server had an `invalid_grant` dashboard, but nobody owning the
  SPA looked at auth server metrics; a shared 401-rate panel by client
  would have connected the two teams in a day.
- The word "random" in tickets pointed away from determinism; pairing two
  log lines by session id was a ten-minute query that any hypothesis table
  would have ordered first.

## 5. Case 04: Checkout regression after a major ORM upgrade

| Field | Value |
| --- | --- |
| Failure class | Slow query regression after an ORM upgrade |
| Stack | PostgreSQL 15, ORM major upgrade 5.4 to 6.0, 120 M row orders table |
| Severity at discovery | P1: checkout summary p95 moved 240 ms to 2.9 s |
| Recipe | [P4: slow query](../references/playbooks.md) |
| Laws in play | Law 4 and law 5: [debugging-laws.md](../laws/debugging-laws.md) |
| Rules in play | R-DBG-02, R-DBG-11 to R-DBG-16, R-DBG-42: [debug-rule-catalog.md](../rules/debug-rule-catalog.md) |

### 5.1 Symptom and impact

Twelve hours after the ORM 6.0 deploy, `/checkout/summary` p95 went from
240 ms to 2.9 s and database CPU from 20 to 70 percent. Endpoints that did
not touch the order aggregate were unaffected, which ruled out a global
database problem on the first triage call. The upgrade had passed the perf
smoke suite, which runs against a 10,000-row staging copy.

### 5.2 Environment

| Factor | Value |
| --- | --- |
| Database | PostgreSQL 15; staging holds a production-shaped masked copy (120 M orders, 900 M order_items) |
| ORM | 5.4 to 6.0 major upgrade; eager loading moved behind an explicit opt-in |
| Observability | APM with per-span SQL capture; `pg_stat_statements` enabled |
| Traffic shape | Checkout summary called about 40 times per second at peak |
| Reproduction rate | 100 percent on staging at production shape; 0 percent on the 10 k row perf-smoke dataset |

### 5.3 Reproduction path

1. Captured the actual SQL from an APM trace of one checkout-summary call;
   the playbook's first rule is to take the statement that really runs.
2. Ran `EXPLAIN (ANALYZE, BUFFERS)` on the main aggregate query against the
   production-shaped staging copy, both ORM versions, same data and
   settings. The plans were byte-identical and fast.
3. Compared query counts per request: three statements on 5.4, five hundred
   three on 6.0.
4. The reproduction contract is the trace plus the count: 503 statements in
   2.9 s on 6.0, three statements in 240 ms on 5.4, same data.

### 5.4 Evidence collected

APM span list for one request on ORM 6.0, truncated to the pattern:

```text
GET /checkout/summary  total 2,912 ms
  span SELECT customers WHERE id=$1              1.2 ms
  span SELECT orders WHERE customer_id=$1 ORDER BY created_at DESC LIMIT 20  38.0 ms
  span SELECT order_items WHERE order_id=$1      5.1 ms   x 20
  span SELECT payments    WHERE order_id=$1      4.8 ms   x 20
  span SELECT shipments   WHERE order_id=$1      4.9 ms   x 20
  ... (503 SELECT spans total)
```

`pg_stat_statements`, top by calls in the twelve hours after the deploy:

```text
calls        mean_ms   rows    query
1,284,002    4.9       0-3     SELECT * FROM order_items WHERE order_id = $1
1,283,996    4.7       0-1     SELECT * FROM payments WHERE order_id = $1
642,010      36.2      20      SELECT * FROM orders WHERE customer_id = $1 ...
```

Plans for the single most expensive query, before and after the upgrade:

```text
Limit  (cost=0.57..42.10 rows=20) (actual time=0.09..34.9 rows=20)
  -> Index Scan using orders_customer_created_idx on orders
       Index Cond: (customer_id = $1)
Planning Time: 0.14 ms
Execution Time: 35.1 ms        <- identical output on 5.4 and 6.0
```

### 5.5 Hypotheses ranked, with the distinguishing experiment

| # | Hypothesis | Distinguishing experiment | Cost |
| --- | --- | --- | --- |
| H1 | Plan regression on the main aggregate query | `EXPLAIN (ANALYZE, BUFFERS)` before versus after, same data | Minutes |
| H2 | N+1: eager loading silently lost, per-relation queries fan out | Count SQL spans per request; check `pg_stat_statements` by calls | Minutes |
| H3 | Stale statistics after the upgrade's migration job | Check `last_analyze`; run `ANALYZE`; compare plans | Minutes |
| H4 | Connection pool thrash from new defaults | Compare pool wait time and acquire failures across versions | Low |

H1 and H2 both predict high endpoint latency, but they disagree on where
the time goes: H1 predicts one slow span, H2 predicts hundreds of fast
spans. The span list decides in one look, before any configuration change,
which is law 2 in practice.

### 5.6 The experiment and what it revealed

The span list was the experiment: one request on 6.0 produced 503 SELECT
spans, none over 40 ms, summing to 2.9 s; the same request on 5.4 produced
three spans. H2's signature matched exactly. H1 was cleared by identical
plans on both versions; H3 was cleared because `last_analyze` predated the
deploy and a forced `ANALYZE` changed no plan; H4 was cleared by flat
pool-wait metrics.

The mechanism: ORM 6.0 made eager loading opt-in, and the generated client
compiled without warnings while dropping the auto-includes that 5.4
performed. The changelog flagged it under "relations"; the upgrade PR had
reviewed migrations and types, not runtime query shape.

### 5.7 Root cause, trigger, and contributing conditions

- **Root cause.** The upgrade silently disabled eager loading for the order
  aggregate, turning three statements into five hundred three.
- **Trigger.** The 5.4 to 6.0 major upgrade deploy.
- **Contributing conditions.** The perf smoke dataset was 10,000 rows,
  where even 503 fast queries fit the latency budget; no query-count
  assertion existed for the checkout journey; the APM query-count panel
  existed but was not part of the upgrade runbook.

### 5.8 The fix

Explicit eager loading restored at the call sites that need it, with a
query-count guard at the boundary:

```diff
- const orders = await orm.orders.findByCustomer(customerId, { limit: 20 });
+ const orders = await orm.orders.findByCustomer(customerId, {
+   limit: 20,
+   eager: ["items", "payments", "shipments"],
+ });
```

```diff
+ const summary = await loadCheckoutSummary(customerId);
+ expect(summary.stats.queries).toBeLessThanOrEqual(4);
```

No database change was made: indexes, statistics, and pool settings were
already correct, which is why the "add an index" suggestion from the
incident channel was rejected with evidence.

### 5.9 Regression test

The query-count budget runs against the production-shaped staging copy:

```ts
test("checkout summary issues at most 4 statements at production scale", async () => {
  const tracker = new QueryTracker(pool);
  const res = await request(app).get(`/checkout/summary?customer=${fixtures.bigCustomer}`);
  expect(res.status).toBe(200);
  expect(tracker.count).toBeLessThanOrEqual(4);
});
```

```yaml
# upgrade runbook step added after this incident
- name: query-shape canary
  run: |
    smoke --env staging --journey checkout_summary \
      --assert queries_per_request<=4 --assert p95<400ms
```

### 5.10 Prevention

- Major ORM upgrades get a query-shape diff: captured SQL for the top twenty
  journeys before and after, diffed in the PR.
- Query-count budgets live in CI for the five highest-traffic journeys.
- The perf smoke must run on production-shaped data or it is forbidden from
  gating performance claims, per R-DBG-02.
- Upgrade runbooks include a one-week post-deploy review of
  `pg_stat_statements` ordered by calls, not by total time.

### 5.11 What would have made it faster

- The top-by-calls view had the answer pattern within an hour of the
  deploy; nobody looked until day two because the default dashboard sorts
  by total time, where one heavy report query hid the fan-out.
- The changelog's breaking-change entry was accurate but buried; a behavior
  matrix for the ORM (what 6.0 stops doing by default) would have made the
  PR review catch it.

## 6. Case 05: Random 401s after secret rotation, only in production

| Field | Value |
| --- | --- |
| Failure class | Production-only auth failure, configuration skew |
| Stack | JWT HS256, k8s Deployments, secrets as env vars, auth middleware caches at boot |
| Severity at discovery | P1: half of API requests failing for six hours |
| Recipe | General workflow: [debugging-and-rca-skills.md](../workflows/debugging-and-rca-skills.md) |
| Laws in play | Law 1, law 4, law 6: [debugging-laws.md](../laws/debugging-laws.md) |
| Rules in play | R-DBG-01, R-DBG-03, R-DBG-05, R-DBG-12: [debug-rule-catalog.md](../rules/debug-rule-catalog.md) |

### 6.1 Symptom and impact

Sign-in succeeded, then the next request returned 401
`token_verification_failed` about half the time, and retrying changed the
outcome. Local and staging environments with the same code and the same
rotation procedure worked perfectly. The failure began forty minutes after
the scheduled signing-secret rotation and stopped when every pod had been
restarted manually.

### 6.2 Environment

| Factor | Value |
| --- | --- |
| Tokens | HS256, no `kid` header, 15-minute lifetime |
| Secret delivery | k8s Secret exposed as env var; processes read it once at boot |
| Deployment | 6 pods across 2 zones; PodDisruptionBudget allowed one disruption |
| Rotation | Monthly schedule rotates the Secret object; pods receive it only on restart |
| Local shape | Single process, one secret, so the failure shape is impossible locally |

### 6.3 Reproduction path

1. Reproduced the skew shape rather than the incident: two local instances
   of the service, instance A with secret v1, instance B with secret v2,
   behind one round-robin proxy.
2. Minted a token with v2, as sign-in now does, and looped requests through
   the proxy: exactly the production signature, about half 401.
3. Replaced the proxy with direct-to-instance curls, one variable at a
   time, to prove the split followed the instances, not the network.
4. The two-instance loop is the reproduction contract, recorded in the
   ticket before any fix.

### 6.4 Evidence collected

Access logs during the incident, one minute grouped by pod:

```text
pod            secret_fp  reqs  401s  note
api-7c9f4-*    k3/8f21    412   0     restarted inside the rotation window
api-5b2d1-*    k2/90af    405   208   not restarted; PDB blocked eviction
api-9e7c3-*    k2/90af    398   202   not restarted
```

Rollout state at the time, exported from the incident channel:

```text
deployment/api      4/6 ready, rollout paused (PDB)
  pod api-5b2d1: running, started 9 days ago, env from secret v k2/90af
  pod api-9e7c3: running, started 9 days ago, env from secret v k2/90af
events:  Could not evict pod: disruption budget
```

A failing and a succeeding request carrying the identical bearer token:

```text
curl pod A: 200  { "sub": "u_771", "iat": 1731290400 }
curl pod B: 401  { "error": "token_verification_failed", "reason": "signature" }
same token, same second, different pod
```

### 6.5 Hypotheses ranked, with the distinguishing experiment

| # | Hypothesis | Distinguishing experiment | Cost |
| --- | --- | --- | --- |
| H1 | Clock skew makes fresh tokens look unissued on some pods | Compare `iat` plus leeway against pod time on a failure | Minutes |
| H2 | Secret skew: old pods verify with the previous secret | Same token against each pod; correlate 401 with boot-time fingerprint | Minutes |
| H3 | The load balancer strips or mangles the Authorization header | Curl pods directly, bypassing the LB; compare header echo | Minutes |
| H4 | Audience or issuer mismatch from the rotation tooling | Decode claims; diff against per-environment config | Minutes |

H2 and H3 both predict "same token, different outcome", but H2 predicts
the split follows the pod while H3 predicts it follows the connection. One
token against every pod directly separates them without touching the LB.

### 6.6 The experiment and what it revealed

One variable: the identical token sent to each pod directly, bypassing the
load balancer, with no other change.

```text
pod api-7c9f4 (secret v k3/8f21): 200
pod api-5b2d1 (secret v k2/90af): 401 signature
pod api-9e7c3 (secret v k2/90af): 401 signature
```

The outcome split exactly by each pod's boot-time secret fingerprint, and
the two stale pods were precisely the two the PDB had protected during
rotation. H1 was cleared because `iat` sat well inside the leeway window on
failing pods; H3 was cleared because LB-path and direct-path curls failed
identically on the same pods; H4 was cleared because claims matched config
on both sides.

### 6.7 Root cause, trigger, and contributing conditions

- **Root cause.** The auth middleware reads the signing secret once at
  boot, while rotation changes the secret without a synchronized restart,
  so old and new secrets coexist across the serving fleet.
- **Trigger.** The scheduled rotation minted new tokens with the new secret
  while two pods were still verifying with the old one.
- **Contributing conditions.** The PDB paused the rollout mid-rotation;
  pods logged no secret fingerprint, so the split was invisible until
  grouped manually; there was no grace window accepting two secrets.

### 6.8 The fix

Key IDs and a multi-secret verification window replaced boot-time caching:

```diff
- const secret = process.env.JWT_SECRET;            // read once at boot
+ const keys = loadKeys();                          // { kid, secret, notBefore, notAfter }
+ const activeKeys = () => keys.filter((k) => inGraceWindow(k, now()));
```

```diff
  function verify(token: string) {
-   return jwt.verify(token, secret, { algorithms: ["HS256"] });
+   const header = jwt.decode(token, { complete: true })?.header;
+   const candidate = activeKeys().find((k) => !header.kid || header.kid === k.kid);
+   if (!candidate) throw new AuthError("no_active_key");
+   return jwt.verify(token, candidate.secret, { algorithms: ["HS256"] });
  }
```

```diff
  // signer side
- const token = jwt.sign(payload, currentSecret);
+ const token = jwt.sign(payload, currentSecret, { keyid: currentKid });
```

During the grace window both secrets verify; after it only the current one
does, so residual skew self-heals as pods restart.

### 6.9 Regression test

An integration test that rebuilds the skew shape and asserts grace behavior:

```ts
test("tokens minted with the new secret verify during the grace window", () => {
  const v1 = makeVerifier(keysOld());
  const v2 = makeVerifier(keysNew());
  const tok = signWith(keysNew(), { sub: "u_1" });
  expect(v2.verify(tok).sub).toBe("u_1");
  expect(v1.verify(tok).sub).toBe("u_1");          // grace window holds
});

test("after the grace window the old secret stops verifying", () => {
  const late = makeVerifier(keysOld({ graceExpired: true }));
  expect(() => late.verify(signWith(keysNew(), { sub: "u_1" }))).toThrow(AuthError);
});
```

```yaml
# rotation runbook gates added after the incident
- assert: rollout complete
  check: kubectl rollout status deploy/api --timeout=5m
- assert: no 401 spike
  check: query 401_rate_by_secret_fp for 10m after rollout
```

### 6.10 Prevention

- Rotation is not done until the rollout completes and the 401-by-
  fingerprint panel stays flat; the runbook gates are enforced by the
  rotation job, not by memory.
- Every pod logs a non-secret key fingerprint at boot and on verification
  failure, which is what made the five-minute diagnosis possible.
- A quarterly chaos drill rotates a secret under load in staging and
  asserts zero 401s, per the incident's reproduction contract.
- A 401 rate above one percent for five minutes pages on-call with the
  fingerprint breakdown attached.

### 6.11 What would have made it faster

- The fingerprint log line is the difference between a five-minute
  diagnosis and a six-hour one; it was added by this incident, not before.
- Grouping the first hour of 401s by pod would have shown a bimodal split
  immediately; the first responder averaged across pods, which made the
  failure look like flaky middleware instead of fleet skew.
- The PDB interaction was documented nowhere; a rotation runbook that names
  the PDB would have prevented the paused rollout entirely.

## 7. Case 06: Rare 502s born from two disagreeing idle timeouts

| Field | Value |
| --- | --- |
| Failure class | Intermittent 502 behind a proxy |
| Stack | nginx ingress with upstream keepalive pool; Go API server |
| Severity at discovery | P2: 0.3 percent of API calls, steady, load-independent |
| Recipe | General workflow; timeout budgets per [playbooks.md](../references/playbooks.md) |
| Laws in play | Law 2 and law 13: [debugging-laws.md](../laws/debugging-laws.md) |
| Rules in play | R-DBG-06, R-DBG-13, R-DBG-31, R-DBG-44: [debug-rule-catalog.md](../rules/debug-rule-catalog.md) |

### 7.1 Symptom and impact

About one API call in three hundred returned 502 from the edge with the
nginx signature `upstream prematurely closed connection while reading
response header`. Backend error rates, CPU, memory, and saturation were
flat, and the backend saw no failed request at all for most 502s, because
the failure happened before the request was delivered. The rate was
independent of traffic volume, which had twice steered investigation toward
capacity planning.

### 7.2 Environment

| Factor | Value |
| --- | --- |
| Edge | nginx ingress, `keepalive 64` upstream pool, HTTP/1.1 upstream |
| Backend | Go net/http; `IdleTimeout` lowered from 75 s to 30 s in a hardening PR |
| Proxy idle budget | nginx keeps upstream connections up to 60 s (`keepalive_timeout`) |
| Observability | nginx error.log not counted as a metric; 502 rate visible only per vhost |
| Reproduction rate | About 0.3 percent in prod; controllable in staging by moving the timeouts apart |

### 7.3 Reproduction path

1. Bucketed 502s by the time since that upstream connection had last
   carried traffic; the histogram peaked just past thirty seconds idle.
2. In staging, set server `IdleTimeout` to 1 s and left nginx at 60 s: the
   error rate jumped to four percent, all with the same signature.
3. Reversed the gap (server idle 90 s, proxy 60 s): zero 502s over two
   hours at matching load.
4. The staging timeout pair is the reproduction contract: proxy idle above
   server idle reproduces; the reverse clears it.

### 7.4 Evidence collected

nginx error.log, the signature line, sampled:

```text
2025-01-22T14:03:19Z error 31241#31241: *988123 upstream prematurely
closed connection while reading response header, request: "GET /v2/cart
HTTP/1.1", upstream: "http://10.4.2.11:8080/v2/cart", client: 10.2.9.4
```

502s bucketed by seconds since the reused connection was last used:

```text
gap (s):   0-5   5-15  15-25  25-30  30-40  40-60  60+
share:     2%    3%    6%     11%    48%    27%    3%
note:      75 percent of 502s land 30-60 s after the last request,
           exactly the window where the server has closed and nginx has not
```

Staging matrix, one variable moved at a time:

```text
server idle 30s / proxy idle 60s :  4.1% 502
server idle 90s / proxy idle 60s :  0.0% 502 (2h, 180k requests)
server idle 30s / keepalive off  :  0.0% 502 (2h, 180k requests)
```

### 7.5 Hypotheses ranked, with the distinguishing experiment

| # | Hypothesis | Distinguishing experiment | Cost |
| --- | --- | --- | --- |
| H1 | Proxy reuses a connection the server already closed | Gap histogram of 502s; staging matrix over the two timeouts | Minutes |
| H2 | Backend rejects under burst (accept queue, connection limit) | Correlate 502s with RPS; check accept-queue drops | Low |
| H3 | Response headers exceed proxy buffers on some endpoints | Distribution of 502s by endpoint and payload class | Low |
| H4 | Health-check flapping removes upstreams mid-request | Upstream pool status log around failing timestamps | Low |

Four mechanisms, four different histograms: H1 clusters by idle gap, H2 by
load, H3 by endpoint, H4 by time near health-check intervals. The data for
one of the four histograms already existed, so it was computed first.

### 7.6 The experiment and what it revealed

The gap histogram needed no deploy: seventy-five percent of 502s landed in
the thirty-to-sixty-second idleness window, exactly between the server's
new 30 s idle close and the proxy's 60 s reuse horizon. The staging matrix
then confirmed the mechanism with single variables: raising the server idle
above the proxy idle cleared it, and disabling upstream keepalive cleared
it without touching timeouts. The mechanism is a race: nginx writes a
request onto a connection the server has just closed; the request is lost
before delivery, which is why the backend recorded no errors.

### 7.7 Root cause, trigger, and contributing conditions

- **Root cause.** The proxy's upstream reuse horizon exceeds the server's
  idle timeout, so a fraction of reused connections are already closed on
  the server side.
- **Trigger.** The hardening PR lowered the server `IdleTimeout` from 75 s
  to 30 s without consulting the proxy layer's budget.
- **Contributing conditions.** No retry for idempotent GETs
  (`proxy_next_upstream` unset); the error.log signature was not counted
  as a metric, so detection relied on user reports; no cross-layer timeout
  budget document existed.

### 7.8 The fix

Align the budgets so the server outlives the proxy, and retry once on the
safe class of methods:

```diff
  # server (Go)
  srv := &http.Server{
-   IdleTimeout: 30 * time.Second,
+   IdleTimeout: 90 * time.Second,   // must exceed the proxy reuse horizon
  }
```

```diff
  # nginx ingress, upstream and location context
+ upstream api_pool {
+   keepalive 64;
+   keepalive_timeout 60s;
+   keepalive_requests 1000;
+ }
+ proxy_next_upstream error timeout;
+ proxy_next_upstream_tries 1;
+ proxy_next_upstream_non_idempotent off;   # GET and HEAD retry only
```

Disabling keepalive was kept as the documented fallback and not shipped:
the aligned budgets keep the connection-reuse benefits.

### 7.9 Regression test

A staging soak that encodes the reproduction contract:

```bash
#!/usr/bin/env bash
# soak-timeout-race.sh: fails if the 502 signature returns
set -euo pipefail
for i in $(seq 1 5000); do
  curl -sf -o /dev/null "https://staging.internal/v2/cart" || {
    echo "FAIL: request $i did not return 2xx"; exit 1; }
  sleep 0.9
  if [ $((i % 40)) -eq 0 ]; then sleep 45; fi   # park connections in the danger window
done
if grep -q "prematurely closed" /var/log/nginx/error.log; then
  echo "FAIL: signature present in error.log"; exit 1
fi
echo "PASS: 5000 requests, 0 signature, 0 non-2xx"
```

The soak runs after any change that touches a timeout on either layer.

### 7.10 Prevention

- A timeout budget table (client, edge, proxy, server, database) is
  reviewed for every PR that touches any idle, read, or write timeout; the
  server idle must exceed the proxy reuse horizon.
- nginx signature lines are counted into a metric with a per-signature
  alert at ten per hour, so the next race is detected in minutes.
- Idempotent retry-once is enabled at the edge and documented as safe only
  for GET and HEAD.
- Hardening PRs must list every timeout they move and name the layer
  budgets they affect, checked in review.

### 7.11 What would have made it faster

- Counting error.log signatures as metrics would have identified the race
  class on day one instead of after two capacity investigations.
- The load-independence of the rate was in the first graph, but both prior
  sessions chased bursts; reading rate-versus-load before rate-versus-time
  was the flip that broke the case.
- The hardening PR's changelog said "idle timeout 30 s" with no cross-layer
  note; a budget table attached to the repo would have exposed the conflict
  during review.

## 8. Case 07: Weekly signups redistributed by a naive timestamp

| Field | Value |
| --- | --- |
| Failure class | Analytics correctness, timezone handling |
| Stack | Mobile and web clients, event pipeline to warehouse, SQL dashboards |
| Severity at discovery | P1 for the funnel team: signup day mix shifted silently |
| Recipe | General workflow; metrics-reading discipline per law 12 in [debugging-laws.md](../laws/debugging-laws.md) |
| Laws in play | Law 2 and law 12 |
| Rules in play | R-DBG-11, R-DBG-15, R-DBG-45: [debug-rule-catalog.md](../rules/debug-rule-catalog.md) |

### 8.1 Symptom and impact

The signup funnel showed Sunday signups down twelve percent week over week
with Monday up by the same amount, starting three weeks after a mobile
release. Weekly totals summed exactly to the previous baseline, so nobody
believed data was missing; only the day boundaries had moved. Marketing had
already cancelled a Sunday campaign on the strength of the dashboard.

### 8.2 Environment

| Factor | Value |
| --- | --- |
| Clients | Mobile SDK v3.4 (changed in the suspect release); web SDK unchanged |
| Event timestamp | Client-generated `ts` string on each event |
| Loader | Warehouse job parses `ts` as UTC on ingest |
| Dashboards | SQL views bucketing on `date_trunc('day', ts)` in UTC |
| User mix | 45 percent Americas, 30 percent Europe, 20 percent APAC |

### 8.3 Reproduction path

1. Reproduced the shift on paper first: a 21:30 local signup from a user at
   UTC-5 ingested as 21:30 UTC lands on a different day bucket than the
   user's own calendar.
2. Replayed a recorded session through the loader in a sandbox and compared
   the stored `ts` with the client clock captured in the recording: the
   stored value equals local wall time, labeled UTC.
3. Pinned the suspect surface: web sessions were unaffected, mobile v3.4
   sessions were shifted, so the reproduction contract is one recorded
   mobile session whose ingested rows differ from the recording by the
   user's offset.

### 8.4 Evidence collected

Session-internal ordering check, the cheapest query that shows impossibility:

```sql
SELECT session_id, COUNT(*) AS events,
       MIN(ts) AS first_event, MAX(ts) AS last_event,
       EXTRACT(EPOCH FROM (MAX(ts) - MIN(ts))) AS span_seconds
FROM events
WHERE ts BETWEEN '2025-03-01' AND '2025-03-08'
GROUP BY session_id
HAVING MAX(ts) < MIN(ts)
LIMIT 5;
```

```text
session_id    events  first_event          last_event
s_90012       14      2025-03-02 23:41:07  2025-03-02 23:39:58
s_90047       9       2025-03-02 23:52:11  2025-03-02 23:50:43
note:         sessions end before they start; timestamps are shifted
```

Client versus server timestamp pairing for the same sessions:

```text
per session: client 'page_load' ts versus server-side 'api_auth' ts
user region          median delta (server minus client, minutes)
UTC-8 to UTC-5       -300   (client stored five hours ahead of truth)
UTC+1 to UTC+3       -60 to -180
UTC+5:30             +330
UTC+8                +480
web sessions         0
```

Day-mix redistribution for Americas users, week over week:

```text
day:      Sun    Mon    Tue    Wed    Thu    Fri    Sat
v3.3:     14.9%  13.1%  12.8%  12.6%  12.9%  13.4%  20.3%
v3.4:     12.9%  15.2%  12.7%  12.5%  12.8%  13.3%  20.6%
note:     Sunday mass moved to Monday; weekly total invariant
```

### 8.5 Hypotheses ranked, with the distinguishing experiment

| # | Hypothesis | Distinguishing experiment | Cost |
| --- | --- | --- | --- |
| H1 | Bot traffic changed its day-of-week shape | Filter bot user agents and datacenter ASNs; recompute day mix | Minutes |
| H2 | Duplicate event delivery inflates specific days | Deduplicate by event id; compare day mix | Minutes |
| H3 | Client timestamps are local wall time parsed as UTC | Pair client and server events per session; measure delta by region | Minutes |
| H4 | Dashboard groups in a different timezone than the warehouse | Re-run with explicit AT TIME ZONE; compare with a raw scan | Minutes |

H3 and H4 both predict day-boundary shifts, but H4 shifts every region
identically while H3 shifts regions differently. The per-region delta
table separates them in one query. H1 and H2 predict changed totals, not a
changed day mix with invariant totals, so they cannot be the cause.

### 8.6 The experiment and what it revealed

The per-region pairing query ran against one day of data: web sessions
showed zero delta; mobile v3.4 sessions showed deltas equal to the user's
offset from UTC, with opposite signs east and west of the meridian. That
region-dependent, release-dependent signature confirmed H3 and cleared H4,
because a dashboard timezone bug would shift everyone the same way. H1 and
H2 were cleared by the invariant totals. `git log` on the mobile SDK showed
v3.4 replaced `toISOString()` with `moment().format('YYYY-MM-DD HH:mm:ss')`
to satisfy an ingest parser that rejected ISO offsets.

### 8.7 Root cause, trigger, and contributing conditions

- **Root cause.** The mobile SDK emits local wall-clock strings with no
  offset, and the loader parses them as UTC, shifting every event by the
  user's offset.
- **Trigger.** Mobile SDK v3.4 changed the timestamp format to satisfy the
  ingest parser.
- **Contributing conditions.** No schema validation on the `ts` format at
  ingest; dashboards compare week over week, which hid a redistribution
  with invariant totals; a spend decision was made on the shifted view
  without a second source.

### 8.8 The fix

```diff
- const ts = moment().format("YYYY-MM-DD HH:mm:ss");
+ const ts = new Date().toISOString();        // always UTC with Z
```

```diff
+ -- loader: reject naive timestamps loudly instead of guessing
+ SELECT event_id FROM staged_events
+ WHERE ts !~ '(Z|[+-][0-9]{2}:?[0-9]{2})$'
+ LIMIT 1;
+ -- any row returned fails the load; do not "fix" by casting
```

Backfill for the affected window re-anchors each session on its server
events, which carry true UTC:

```sql
WITH anchor AS (
  SELECT session_id,
         MEDIAN(EXTRACT(EPOCH FROM (server_ts - client_ts))) AS offset_seconds
  FROM paired_events
  WHERE ts BETWEEN '2025-02-17' AND '2025-03-09'
  GROUP BY session_id
)
UPDATE events e
SET ts_utc = e.ts + make_interval(secs => a.offset_seconds)
FROM anchor a WHERE e.session_id = a.session_id;
```

### 8.9 Regression test

Schema contract first, SDK unit test second:

```sql
-- runs in CI against a sample of every ingested batch
SELECT COUNT(*) FROM staged_events
WHERE ts !~ '(Z|[+-][0-9]{2}:?[0-9]{2})$';
-- must be 0; a nonzero count fails the batch
```

```ts
test("SDK timestamps carry an explicit offset", () => {
  const payload = buildEvent("page_load");
  expect(payload.ts).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/);
});
```

```ts
test("day bucketing is offset-stable for extreme users", () => {
  const user = { regionOffsetMinutes: 8 * 60 };
  expect(dayBucket(fixtures.eventAt("23:30", user), "UTC"))
    .toBe(dayBucket(fixtures.eventAt("23:30", user), user.zone));
});
```

### 8.10 Prevention

- Ingest owns a schema contract per event field; timestamps must carry an
  offset or the batch fails, per the loader snippet above.
- The pipeline stores `ts_utc` from the server clock beside client
  timestamps, and dashboards migrate to server time as source of truth.
- A weekly data-quality probe diffs the hour-of-day histogram for client
  versus server events; a nonzero median delta pages the data team.
- SDK release notes list wire-format changes explicitly, and the ingest
  parser accepts offsets so nobody repeats the change that caused this.

### 8.11 What would have made it faster

- The negative-duration session query is one line in any warehouse and
  proves corruption without a hypothesis; it was run on day three, not day
  one.
- Pairing client and server events per session required no deploy and
  decided the case; the first two days went into dashboard queries, which
  encode the corrupted values and can confirm a shift but never locate it.
- A "second source or wait" rule for spend decisions would have prevented
  the campaign cost.

## 9. Case 08: Native crash that follows the 64-bit ABI

| Field | Value |
| --- | --- |
| Failure class | Mobile crash only on a device class |
| Stack | Android app, NDK image library `imagejni.so`, Java plus C |
| Severity at discovery | P1: 3.1 percent of sessions crash on Android 12+ 64-bit devices |
| Recipe | General workflow; evidence discipline per [debugging-laws.md](../laws/debugging-laws.md) |
| Laws in play | Law 2 and law 6 |
| Rules in play | R-DBG-05, R-DBG-12, R-DBG-43: [debug-rule-catalog.md](../rules/debug-rule-catalog.md) |

### 9.1 Symptom and impact

The image gallery screen crashed hard, with no Java stack trace, on a
subset of devices: every affected session ran `arm64-v8a` on Android 12 or
newer; 32-bit devices and older Android versions never crashed. Play
vitals clustered the crashes under "native crash, lib imagejni.so". The
gallery is the first screen new users see after import, so the crash
suppressed activation for the affected cohort by eleven percent.

### 9.2 Environment

| Factor | Value |
| --- | --- |
| App | Android app shipping both ABIs; 64-bit preferred on capable devices |
| Native lib | `imagejni.so` caches a native handle in a Java field |
| Handle storage | Java field declared `int`, read through `jint` |
| OS effect | Android 12+ maps the native heap at high addresses, so handles routinely exceed 32 bits |
| Observability | Play vitals by ABI and OS; tombstones retrievable for consented devices |

### 9.3 Reproduction path

1. Pulled tombstones for three consented crashers and compared fault
   addresses: all truncated at exactly 32 bits (see 9.4).
2. Reproduced on a Pixel 6 emulator, arm64, Android 13, by importing two
   hundred photos: crash within a minute, tracking heap layout.
3. Reproduced deterministically by disabling native heap address-space
   randomization in a debug build so handles always mapped above 4 GiB.
4. The reproduction contract: any arm64 Android 12+ device importing two
   hundred photos crashes; the same build's 32-bit variant does not.

### 9.4 Evidence collected

Tombstone excerpt from a production crasher, the decisive line pair:

```text
*** *** *** ------------ --- --- --- --- --- --- ---
Build fingerprint: 'google/oriole/oriole:13/TQ3A.230901.001'
abi: 'arm64-v8a'
signal 11 (SIGSEGV), code 1 (SEGV_MAPERR), fault addr 0x00000000c1e60a20
    x0  0000007ac1e60a20    x1  0000007ac1e60a20    x2  0000000000000064
    x21 0000007ac1e60a20    lr  0000007b22114c1c  sp  0000007ff0e0a3f0
backtrace:
  #00 pc 0x0000000000014c1c libimagejni.so (ImageHandle_lock+0x1c)
```

Crash cluster shape from Play vitals, exported:

```text
by ABI:      arm64-v8a 100.0%   armeabi-v7a 0.0%
by OS:       Android 12+ 100.0%  Android 11 and below 0.0%
by device:   41 models, no single-model concentration
by RAM:      all RAM classes affected
```

The native code the backtrace pointed at:

```c
static void ImageHandle_lock(JNIEnv *env, jobject thiz) {
  jint handle = getHandleField(env, thiz);        // truncates here
  Image *img = (Image *) (uintptr_t) handle;      // pointer rebuilt from 32 bits
  pthread_mutex_lock(&img->lock);                 // SEGV on a garbage address
}
```

### 9.5 Hypotheses ranked, with the distinguishing experiment

| # | Hypothesis | Distinguishing experiment | Cost |
| --- | --- | --- | --- |
| H1 | Use-after-free in the image cache | ASAN build; replay import; check the fault address against freed regions | Hours |
| H2 | Pointer truncation: handle stored in `jint`, high bits lost on arm64 | Compare fault address with the `x0` register in tombstones | Free |
| H3 | Thread-unsafe native cache under gallery concurrency | Stress import with eight threads in a debug build | Hours |
| H4 | Low-memory pressure corrupts the bitmap pool | Matrix across RAM classes; monitor low-memory events at crash | Low |

H2 predicts a fault address equal to the register value's low 32 bits; H1
predicts the fault address matches a recently freed region that ASAN names;
H3 predicts crashes only under contention. The register-versus-fault
comparison costs nothing and decides between H1 and H2 immediately.

### 9.6 The experiment and what it revealed

The tombstone comparison was the experiment: on every collected tombstone,
`x0` held the full pointer `0x0000007ac1e60a20` while the fault address was
`0x00000000c1e60a20`, the low 32 bits of the same value. Truncation, not
corruption. The ASAN build ran clean, clearing H1; the thread-stress build
crashed with the same signature regardless of thread count, clearing H3;
the RAM matrix showed every class affected, clearing H4. The field
declaration `private int nativeHandle;` with `GetIntField` confirmed the
mechanism in review minutes later.

### 9.7 Root cause, trigger, and contributing conditions

- **Root cause.** The native handle is stored in a 32-bit Java `int` and
  rebuilt as a pointer in C, dropping the high 32 bits on 64-bit ABIs.
- **Trigger.** 64-bit-preferred delivery plus Android 12's top-down heap
  mapping put handles above 4 GiB almost always; the code had shipped
  harmlessly while devices ran the 32-bit library.
- **Contributing conditions.** Crash triage grouped by device model but not
  by ABI or OS until this incident; the NDK build emitted no warning for
  the narrowing under the project's warning flags.

### 9.8 The fix

```diff
-public class NativeImage {
-  private int nativeHandle;
+public class NativeImage {
+  private long nativeHandle;
```

```diff
-static jint getHandleField(JNIEnv *env, jobject thiz) {
-  jfieldID fid = env->GetFieldID(cls, "nativeHandle", "I");
-  return env->GetIntField(thiz, fid);
+static jlong getHandleField(JNIEnv *env, jobject thiz) {
+  jfieldID fid = env->GetFieldID(cls, "nativeHandle", "J");
+  return env->GetLongField(thiz, fid);
 }
```

```diff
-  Image *img = (Image *) (uintptr_t) handle;
+  Image *img = (Image *) (uintptr_t) handle;   /* jlong now holds the full pointer */
+  if (!img) { throwIllegalState(env, "closed handle"); return; }
```

A migration shim read the old `int` field for upgraded sessions and
released it through the legacy path before switching to the `long` field.

### 9.9 Regression test

```kotlin
@Test
fun galleryImportDoesNotCrashOnArm64HighAddresses() {
  // device profile: arm64, Android 13, heap mapped high
  val activity = ActivityScenario.launch(GalleryActivity::class.java)
  repeat(200) { galleryFixture.importRandomPhoto() }
  instrumentation.waitForIdleSync()
  activity.onActivity { it.refreshGallery() }
  instrumentation.waitForIdleSync()
  assertEquals(200, galleryFixture.visibleCount())
}
```

```gradle
// CI matrix entry added after the incident
android {
  testOptions {
    abiMatrices += listOf("arm64-v8a", "armeabi-v7a")   // must pass on both
  }
}
```

### 9.10 Prevention

- Crash triage dashboards slice every native crash by ABI, OS version, and
  pointer-width class before any by-device grouping.
- The project bans storing pointers in Java types narrower than `long`;
  the JNI header carries a comment contract and a static assertion.
- A 64-bit canary track runs five percent of internal builds arm64-only
  for a week before each release.
- Implicit-narrowing warnings were raised to errors in the NDK build, which
  now fails compilation on this class of bug.

### 9.11 What would have made it faster

- Reading the tombstone registers before writing any hypothesis was the
  entire diagnosis; two days went into Java profiling first because the
  crash "had no stack".
- The vitals ABI dimension existed, but the dashboard defaulted to device
  model; one saved panel would have shown the hundred percent arm64 split
  on day one.
- The bug predates the release that surfaced it; a one-time audit of JNI
  handle fields, grepping for `GetIntField`, would have found it during the
  64-bit migration.

## 10. Case 09: Hydration mismatch that blanks dashboards outside en-US

| Field | Value |
| --- | --- |
| Failure class | SSR hydration mismatch crash |
| Stack | Next.js 14, React 18, localized dashboard, i18n v2 rollout |
| Severity at discovery | P1: blank dashboard for about a third of sessions |
| Recipe | General workflow: [debugging-and-rca-skills.md](../workflows/debugging-and-rca-skills.md) |
| Laws in play | Law 6 and law 9: [debugging-laws.md](../laws/debugging-laws.md) |
| Rules in play | R-DBG-03, R-DBG-05, R-DBG-44, R-DBG-52: [debug-rule-catalog.md](../rules/debug-rule-catalog.md) |

### 10.1 Symptom and impact

After the i18n v2 deploy, users with browser locales other than en-US
sometimes saw a blank dashboard with console errors naming React 418 and
425, hydration mismatch, followed by an uncaught error. English-UTC users
never saw it. The rate clustered: de-DE, fr-FR, and ja-JP sessions blanked
about a third of the time, more on slow connections, because the server
HTML and the first client render disagreed and React gave up on the route
root, which had no error boundary.

### 10.2 Environment

| Factor | Value |
| --- | --- |
| Rendering | Next.js SSR, React 18 hydrateRoot, no error boundary at the route root |
| Date rendering | A new `<time>` component formats with ambient `Intl` locale and timezone |
| Server context | Node process locale en-US, timezone UTC |
| Client context | Browser locale and timezone as reported to `Intl` |
| CI | Playwright suite runs only en-US and UTC |

### 10.3 Reproduction path

1. Local matrix first, no deploy: Playwright with `Accept-Language: de-DE`
   and timezone `Europe/Berlin` against the production build served by the
   local SSR server. Blank dashboard, React 418 in console, every time.
2. Same build with en-US and UTC: pass every time.
3. Bisected by component: stripped the page until only the new `<time>`
   component remained mismatched.
4. The reproduction contract: locale or timezone differing from en-US and
   UTC reproduces the mismatch deterministically on the prod build.

### 10.4 Evidence collected

Browser console on a failing session:

```text
Uncaught Error: Minified React error #418
  Text content does not match: server "Feb 11, 2025" client "11.02.2025"
  at throwOnHydrationMismatch (react-dom-client.development.js:...)
Uncaught Error: Minified React error #425
  (route root unmounted, page blank)
```

Server HTML versus client DOM for the same node, from view-source and the
live DOM:

```html
<!-- server HTML -->
<time data-testid="next-invoice">Feb 11, 2025</time>
<!-- client DOM after the hydration attempt -->
<time data-testid="next-invoice">11.02.2025</time>
```

Error telemetry clustered by browser locale, first twenty-four hours:

```text
locale    sessions    blank rate
en-US     41,203      0.0%
en-GB     6,911       0.1%
de-DE     8,204       33.8%
fr-FR     5,551       31.9%
ja-JP     3,470       34.4%
note:     blank rate rises with distance from en-US formatting
```

### 10.5 Hypotheses ranked, with the distinguishing experiment

| # | Hypothesis | Distinguishing experiment | Cost |
| --- | --- | --- | --- |
| H1 | Locale or timezone dependent formatting: server and client disagree | Locale by timezone matrix; strip components until the mismatch isolates | Minutes |
| H2 | Invalid HTML nesting makes the browser reparse server HTML before hydration | Run server HTML through a validator; compare DOM shape | Minutes |
| H3 | Nondeterministic render: `Date.now()` or random ids in the tree | Grep the subtree; freeze clock and randomness; rerun | Minutes |
| H4 | CDN serves stale HTML from an older bundle | Hard reload with cache disabled; compare build ids | Minutes |

H1 and H3 both predict server-client divergence, but H3 diverges for every
locale including en-US, while H1 diverges only when locale or timezone
differs. The matrix separates them in one run. H2 predicts failure
independent of locale; H4 predicts a build-id mismatch instead.

### 10.6 The experiment and what it revealed

The Playwright matrix ran six locales against four timezones on the prod
build: blank exactly when either the locale or the timezone differed from
the server's en-US and UTC, pass otherwise. H3 was cleared because en-US
passed while `Date.now()` calls were present in the tree (they render after
mount, deterministically); H2 was cleared by a validator reporting no
nesting errors; H4 was cleared because build ids matched. The component
strip isolated the new `<time>` formatter using ambient `Intl`. The
slow-connection correlation came from cache variance in streamed HTML and
amplified the deterministic core.

### 10.7 Root cause, trigger, and contributing conditions

- **Root cause.** Date formatting runs during render with ambient locale
  and timezone, which differ between the Node server and the browser, so
  the first client render cannot match the server HTML.
- **Trigger.** The i18n v2 deploy introduced the localized `<time>`
  component into the dashboard route.
- **Contributing conditions.** No route-root error boundary, so a mismatch
  unmounted the whole page; the CI matrix ran only en-US and UTC; the
  minified production error hid the diff that dev mode would have printed.

### 10.8 The fix

Serialize the instant, format deterministically on the server, upgrade to
locale-aware display after mount:

```diff
- export function InvoiceDate({ iso }: { iso: string }) {
-   return <time dateTime={iso}>{new Intl.DateTimeFormat().format(new Date(iso))}</time>;
- }
+ export function InvoiceDate({ iso, tz = "UTC" }: { iso: string; tz?: string }) {
+   const [label, setLabel] = useState(() => formatUtc(iso, "en-US", tz));
+   useEffect(() => {
+     setLabel(formatUtc(
+       iso,
+       navigator.language,
+       Intl.DateTimeFormat().resolvedOptions().timeZone,
+     ));
+   }, [iso]);
+   return <time dateTime={iso}>{label}</time>;
+ }
+
+ function formatUtc(iso: string, locale: string, tz: string): string {
+   return new Intl.DateTimeFormat(locale, { timeZone: tz, dateStyle: "medium" })
+     .format(new Date(iso));
+ }
```

```diff
  <main>
+   <ErrorBoundary fallback={<DashboardSkeleton />}>
      <Dashboard iso={invoice.iso} />
+   </ErrorBoundary>
  </main>
```

The server render is now locale-independent, hydration always matches, and
the localized label swaps in after mount without a mismatch.

### 10.9 Regression test

The matrix is the test; it fails on the old component in one locale:

```ts
const locales = ["en-US", "de-DE", "fr-FR", "ja-JP"];
const timezones = ["UTC", "Europe/Berlin", "America/New_York", "Asia/Tokyo"];

for (const locale of locales) {
  for (const tz of timezones) {
    test(`dashboard hydrates cleanly: ${locale} ${tz}`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(String(e)));
      await page.addInitScript(([l, zone]) => {
        Object.defineProperty(navigator, "language", { get: () => l });
        const Real = Intl.DateTimeFormat;
        Intl.DateTimeFormat = class extends Real {
          resolvedOptions() { return { ...super.resolvedOptions(), timeZone: zone }; }
        };
      }, [locale, tz]);
      await page.goto("/dashboard");
      await expect(page.getByTestId("next-invoice")).toBeVisible();
      expect(errors.filter((e) => e.includes("#418") || e.includes("#425"))).toEqual([]);
    });
  }
}
```

### 10.10 Prevention

- First render never reads ambient locale or timezone; the sanctioned
  pattern is serialize-then-upgrade, enforced by a lint rule on
  `Intl.DateTimeFormat()` outside approved helpers.
- Every route root carries an error boundary so hydration failures degrade
  to a widget, not a blank page.
- The CI Playwright matrix runs the four-locale by four-timezone grid on
  every PR that touches shared UI.
- Hydration mismatch telemetry (React 418 and 425 counts) is a release gate
  for one day after any SSR-touching deploy.

### 10.11 What would have made it faster

- Running the failing session in dev mode prints the exact server-client
  diff, which turns a day of guessing into one look; nobody did until day
  two because production was the only environment with the localized
  bundle.
- Telemetry grouped by error before locale; locale tagging on every SSR
  error is now automatic, and it produced the decisive table within hours
  of being added.
- The i18n PR's test plan said "verify locales render", which the en-US CI
  satisfied vacuously; a definition of done naming the matrix would have
  caught it in the PR.

## 11. Case 10: Preflight requests that die at the gateway in production

| Field | Value |
| --- | --- |
| Failure class | CORS failure only in production |
| Stack | React SPA on app.example.com, API on api.example.com, gateway with auth chain |
| Severity at discovery | P1: the new reports feature unusable from release minute one |
| Recipe | General workflow; network evidence per [error-and-recovery-catalog.md](../references/error-and-recovery-catalog.md) usage notes |
| Laws in play | Law 1, law 4, law 6 |
| Rules in play | R-DBG-01, R-DBG-04, R-DBG-11, R-DBG-46: [debug-rule-catalog.md](../rules/debug-rule-catalog.md) |

### 11.1 Symptom and impact

The reports feature worked on localhost and failed for every user in
production. The browser console showed the classic preflight failure: no
`Access-Control-Allow-Origin` header present on the preflight response. The
endpoint returned clean responses to curl from a terminal. A rollback was
considered and rejected because the feature was behind a flag, and the flag
was pulled within the hour.

### 11.2 Environment

| Factor | Value |
| --- | --- |
| Origins | app.example.com and api.example.com, different registrable domains |
| Custom header | `X-Tenant-Id` sent by the new feature, which triggers preflight |
| Gateway | Route chain: tls-termination, auth-middleware, cors, rate-limit, service |
| Local dev | Vite dev-server proxies `/api`, so requests are same-origin and CORS never runs |
| Staging | Rendered chain differs: cors mounted before auth on the v2 routes |

### 11.3 Reproduction path

1. Split "production" from "cross-origin": ran the SPA on localhost against
   the production API, cross-origin. It failed on localhost too, so the
   environment difference was a red herring; the difference was origin,
   which is law 6 in action.
2. Reproduced the browser's preflight directly, no browser: `curl -X
   OPTIONS` with `Origin`, `Access-Control-Request-Method`, and
   `Access-Control-Request-Headers: x-tenant-id`.
3. Replayed the same curl against staging. The pair of responses is the
   reproduction contract recorded in the ticket.

### 11.4 Evidence collected

Browser console, production session:

```text
Access to fetch at 'https://api.example.com/v2/reports?range=7d' from origin
'https://app.example.com' has been blocked by CORS policy: Response to
preflight request doesn't pass access control check: No
'Access-Control-Allow-Origin' header is present on the requested resource.
```

The decisive pair of curls:

```text
$ curl -si -X OPTIONS https://api.example.com/v2/reports \
    -H "Origin: https://app.example.com" \
    -H "Access-Control-Request-Method: GET" \
    -H "Access-Control-Request-Headers: x-tenant-id"
HTTP/2 401
www-authenticate: Bearer
content-type: application/json
{"error":"unauthorized","detail":"missing bearer token"}
(no access-control-* headers present)

$ curl -si -X OPTIONS https://staging-api.example.com/v2/reports (same headers)
HTTP/2 204
access-control-allow-origin: https://app.example.com
access-control-allow-methods: GET,POST,PATCH,DELETE
access-control-allow-headers: authorization,content-type,x-tenant-id
```

Gateway route configuration for the affected route, rendered, secrets
redacted:

```yaml
routes:
- name: reports-v2
  match: { path: "/v2/reports" }
  chain: [tls, auth, cors, service]     # prod: auth evaluates before cors
# staging v2 routes render: chain [tls, cors, auth, service]
```

### 11.5 Hypotheses ranked, with the distinguishing experiment

| # | Hypothesis | Distinguishing experiment | Cost |
| --- | --- | --- | --- |
| H1 | Gateway strips CORS headers from upstream responses in prod | Curl the actual GET with Origin; inspect response headers | Minutes |
| H2 | `X-Tenant-Id` missing from the allowlist | Preflight with and without the custom header; diff allow-headers | Minutes |
| H3 | Auth intercepts OPTIONS and answers 401 before CORS runs | Curl the bare preflight; a 401 with no CORS headers proves chain order | Minutes |
| H4 | Credentials mode conflicts with a wildcard origin | Inspect `Access-Control-Allow-Credentials` and the origin on a passing route | Minutes |

H1 and H2 both predict missing headers on a 2xx response; H3 predicts the
preflight itself fails with 401 before any header question. The status code
of the bare preflight separates H3 from the rest in one command, which is
why it ran first despite H1 being the most popular theory in the channel.

### 11.6 The experiment and what it revealed

The bare preflight returned 401 with no access-control headers: the CORS
handler never ran, because the production chain evaluates auth first and
auth rejects unauthenticated OPTIONS like any request. The staging replay
returned 204 with the full header set, isolating the difference to chain
order rather than header stripping (H1), the allowlist (H2), or credentials
(H4). Cross-checking an older cross-origin route in production returned 204
because its route metadata declared `cors_before_auth: true`; the new
route's metadata omitted it, and the default chain put auth first.

### 11.7 Root cause, trigger, and contributing conditions

- **Root cause.** The gateway evaluates the auth middleware before the CORS
  handler on the new route, and unauthenticated preflights are rejected
  without CORS headers.
- **Trigger.** The reports route was registered without the
  `cors_before_auth` metadata the older cross-origin routes carry.
- **Contributing conditions.** The Vite proxy makes every CORS bug
  invisible on localhost, so "works locally" carried no signal; no
  synthetic preflight check existed per route; the two environments'
  rendered chains had never been diffed.

### 11.8 The fix

```diff
 routes:
 - name: reports-v2
   match: { path: "/v2/reports" }
-  chain: [tls, auth, cors, service]
+  metadata:
+    cors_before_auth: true          # preflight must not hit auth
+  chain: [tls, cors, auth, service]
```

```diff
  # gateway-wide guard added after the incident
+ if request.method == "OPTIONS" && route.cors_enabled {
+   return cors.preflight_response(request)      # 204, never auth
+ }
```

Auth remains mandatory for every non-OPTIONS request; the guard only
short-circuits the negotiation the browser requires.

### 11.9 Regression test

A deployed-environment smoke that asserts the preflight contract per
cross-origin route:

```bash
#!/usr/bin/env bash
# preflight-smoke.sh <base-url> <origin> <path> [extra-headers]
set -euo pipefail
base="$1"; origin="$2"; path="$3"; extra="${4:-x-tenant-id}"
res=$(curl -s -o /dev/null -w "%{http_code}" -X OPTIONS "$base$path" \
  -H "Origin: $origin" \
  -H "Access-Control-Request-Method: GET" \
  -H "Access-Control-Request-Headers: $extra")
acao=$(curl -s -I -X OPTIONS "$base$path" \
  -H "Origin: $origin" \
  -H "Access-Control-Request-Method: GET" | grep -i access-control-allow-origin || true)
[ "$res" = "204" ] || { echo "FAIL: preflight returned $res on $path"; exit 1; }
[ -n "$acao" ] || { echo "FAIL: no allow-origin on $path"; exit 1; }
echo "PASS: preflight 204 plus allow-origin on $path"
```

CI runs the smoke against the ephemeral environment for every route in the
cross-origin registry and fails the deploy on any mismatch.

### 11.10 Prevention

- Local development runs half the time against a real cross-origin origin,
  documented in onboarding, so "works locally" stops being a CORS alibi.
- Every cross-origin route is registered in a checked-in registry; the
  preflight smoke iterates that registry.
- The gateway renders and diffs its effective chain across environments in
  CI; chain drift fails the pipeline.
- Preflight handling is unit-tested at the gateway layer with a table of
  method, headers, and auth-state cases.

### 11.11 What would have made it faster

- The bare `curl -X OPTIONS` decides this failure class in one command; the
  first hour went into frontend header changes because the console message
  names headers, which reads like a header problem.
- Running the SPA against the production API from localhost on day one
  would have moved the investigation to the gateway immediately.
- Diffing the two environments' rendered gateway configs is one command and
  would have found the chain drift before the release; it now sits in the
  release checklist.

## 12. Case 11: Twice-deducted loyalty points from an expiring idempotency lock

| Field | Value |
| --- | --- |
| Failure class | Data corruption from an idempotency bug |
| Stack | SQS consumer on 3 worker pods, Redis idempotency guard, PostgreSQL ledger |
| Severity at discovery | P0 for finance: 0.4 percent of weekly transactions double-deducted |
| Recipe | [P3: race condition](../references/playbooks.md) with a corruption extension |
| Laws in play | Law 8, law 9, law 15: [debugging-laws.md](../laws/debugging-laws.md) |
| Rules in play | R-DBG-05, R-DBG-23, R-DBG-41, R-DBG-47: [debug-rule-catalog.md](../rules/debug-rule-catalog.md) |

### 12.1 Symptom and impact

Finance reconciliation found loyalty balances diverging from the ledger for
0.4 percent of weekly transactions, always as a double deduction: the same
order appeared twice in the ledger with the same `order_id`, minutes apart.
Support tickets ("points taken twice") had been trickling in for two weeks
and were being refunded manually. The consumer's own logs showed no errors
at all.

### 12.2 Environment

| Factor | Value |
| --- | --- |
| Queue | SQS, visibility timeout 5 minutes, no maxReceiveCount DLQ |
| Consumer | 3 worker pods; processing time p50 40 s, p99 6.5 min after a scoring-service slowdown |
| Idempotency | Redis `SETNX idem:{order_id}` with a 300-second TTL |
| Ledger | PostgreSQL, no unique constraint on `(order_id, entry_type)` |
| Effect | One order processed twice deducts points twice |

### 12.3 Reproduction path

1. Computed the collision condition from existing metrics: any attempt
   longer than the visibility timeout is redelivered; p99 6.5 min exceeds
   the 5 min TTL.
2. Reproduced in integration with localstack and a stub scoring service:
   visibility 60 s, processing forced to 90 s, two ledger rows for one
   order, second arrival 61 s after the first.
3. Verified the Redis guard expired between attempts (`TTL idem:{order}`
   returned -2 at second arrival).
4. The reproduction contract: processing time above the visibility timeout,
   plus a guard TTL inside it, produces two ledger rows deterministically.

### 12.4 Evidence collected

Ledger audit query and result:

```sql
SELECT order_id, entry_type, COUNT(*) AS rows,
       array_agg(amount ORDER BY created_at) AS amounts,
       MIN(created_at) AS first_at,
       MAX(created_at) - MIN(created_at) AS spread
FROM ledger_entries
WHERE entry_type = 'loyalty_spend'
GROUP BY order_id, entry_type
HAVING COUNT(*) > 1
ORDER BY spread;
```

```text
order_id      rows  amounts     first_at             spread
ord_88412     2     {-120,-120} 2025-02-19 14:02:11  00:05:14
ord_88577     2     {-80,-80}   2025-02-19 14:07:40  00:05:09
ord_88603     2     {-200,-200} 2025-02-19 14:11:02  00:05:21
note:         spreads cluster just past the 5-minute visibility timeout
```

Queue and Redis telemetry for the incident window:

```text
SQS ApproximateReceiveCount (p95):     2     (was 1 before the slowdown)
SQS messages with receive_count >= 2:  1,914 in 7 days
Redis evicted_keys:                    0
Redis TTL sampled on active keys:      295-300 s
consumer attempt duration p99:         6.5 min (scoring-service p99 5.8 min)
```

Consumer log pairing for one duplicated order:

```text
14:02:11 worker-1 ord_88412 attempt=1 start
14:03:33 worker-1 ord_88412 attempt=1 scoring done (142 s)
14:05:14 worker-2 ord_88412 attempt=2 start    <- redelivery, visibility expired
14:05:14 worker-2 ord_88412 guard SETNX miss (TTL expired), processing again
14:07:02 worker-2 ord_88412 attempt=2 ledger insert (-120)
```

### 12.5 Hypotheses ranked, with the distinguishing experiment

| # | Hypothesis | Distinguishing experiment | Cost |
| --- | --- | --- | --- |
| H1 | Guard TTL shorter than worst-case processing: redelivery reprocesses after expiry | Pair ledger duplicates with attempt timing; reproduce with visibility below processing | Minutes |
| H2 | Worker crash after commit before ack: message redelivered for a completed unit | Kill a worker between commit and ack in integration; compare spread distribution | Minutes |
| H3 | Producer publishes duplicates | Count messages per order id at the producer; check deduplication ids | Minutes |
| H4 | Redis eviction clears guards under pressure | Watch `evicted_keys` and maxmemory during the window | Free |

H1 and H2 both produce double rows, but H1's spreads cluster at the
visibility boundary and the first attempt completes in the log; H2's
spreads are irregular and the first attempt ends abnormally. The log
pairing distinguishes them without writing any new code.

### 12.6 The experiment and what it revealed

The log pairing showed every duplicated order's first attempt completing
normally, with the second starting almost exactly at the visibility
boundary: H1's signature, not H2's. The integration reproduction then made
it deterministic: visibility 60 s, processing 90 s, guard TTL 60 s produced
two rows every run, and the guard was verifiably absent at second arrival.
H3 was cleared by producer-side counts of one message per order; H4 was
cleared by zero evictions. The scoring-service slowdown pushed p99
processing past the TTL, which is why the corruption began two weeks before
discovery rather than at any deploy.

### 12.7 Root cause, trigger, and contributing conditions

- **Root cause.** Exactly-once intent is enforced by an expiring,
  non-durable guard instead of a durable uniqueness constraint on the
  effect itself.
- **Trigger.** The scoring-service slowdown pushed p99 processing past both
  the visibility timeout and the guard TTL, so redeliveries arrived after
  the guard expired.
- **Contributing conditions.** No unique constraint on
  `(order_id, entry_type)`; no `maxReceiveCount` DLQ, so slow messages
  redeliver indefinitely; the reconciliation report ran weekly, and manual
  refunds masked the signal.

### 12.8 The fix

The durable constraint becomes the guard; Redis is demoted to an
optimization:

```sql
ALTER TABLE ledger_entries
  ADD CONSTRAINT ledger_entries_order_type_uniq
  UNIQUE (order_id, entry_type);
```

```diff
  async function applyLoyaltySpend(order) {
-   const fresh = await redis.set(`idem:${order.id}`, "1", "NX", "EX", 300);
-   if (!fresh) return;                       // wrong layer, and it expires
-   await insertLedgerEntry(order, -order.points);
+   const result = await db.query(
+     `INSERT INTO ledger_entries (order_id, entry_type, amount, created_at)
+      VALUES ($1, 'loyalty_spend', $2, now())
+      ON CONFLICT ON CONSTRAINT ledger_entries_order_type_uniq
+      DO NOTHING RETURNING id`,
+     [order.id, -order.points],
+   );
+   if (result.rowCount === 0) return;        // already applied, safely
+   await redis.setex(`idem:${order.id}`, 3600, "1");   // fast path only
  }
```

```diff
  # queue hardening
+ redrive:
+   maxReceiveCount: 5
+   deadLetterTargetArn: arn:aws:sqs:us-east-1:000:dlq-loyalty-spend
```

The Redis fast path skips reprocessing for genuine hot redeliveries;
correctness no longer depends on it.

### 12.9 Regression test

The redelivery replay and a concurrency property test:

```ts
test("redelivery after guard expiry applies the effect once", async () => {
  const order = fixtures.order({ points: 120 });
  await consumer.process(order, { forcedDurationMs: 90_000, visibilityMs: 60_000 });
  await consumer.redeliver(order);            // simulates visibility expiry
  const rows = await ledger.entriesFor(order.id, "loyalty_spend");
  expect(rows).toHaveLength(1);
  expect(rows[0].amount).toBe(-120);
});

test("concurrent consumers on the same order insert exactly one row", async () => {
  const order = fixtures.order({ points: 80 });
  await Promise.all([consumer.process(order), consumer.process(order)]);
  expect(await ledger.entriesFor(order.id, "loyalty_spend")).toHaveLength(1);
});
```

```sql
-- CI migration check: the constraint exists in every environment
SELECT COUNT(*) FROM pg_constraint
WHERE conname = 'ledger_entries_order_type_uniq';   -- must be 1
```

### 12.10 Prevention

- Idempotency policy: durable effects are guarded by durable constraints;
  caches may accelerate, never decide, per the root-cause recursion review.
- Queue budgets: p99 processing time is compared against the visibility
  timeout in a weekly probe; a crossing fails the probe and pages.
- `maxReceiveCount` with a DLQ on every consumer; a receive count above two
  for any message alerts the owning team.
- Reconciliation runs daily with a duplicate-row check per ledger table, so
  the next divergence is measured in hours, not weeks.

### 12.11 What would have made it faster

- The duplicate-row SQL is a five-minute query over any ledger and was
  written on day one; two prior sessions attributed the tickets to a
  frontend double-submit without checking the ledger.
- The visibility arithmetic, p99 versus TTL, was computable from existing
  dashboards; nobody had the two metrics on one panel until this incident
  created it.
- The scoring-service slowdown was itself tracked as an incident; linking
  downstream latency budgets to consumer processing budgets would have
  flagged the crossing when it happened.

