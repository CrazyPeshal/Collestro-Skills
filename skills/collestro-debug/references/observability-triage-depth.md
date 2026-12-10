# Observability Triage Depth - Debugging From Telemetry

This file is the telemetry layer of the collestor-debug skill. It answers one
question: when an incident starts and all you have is logs, metrics, traces,
and alerts, what do you read first, what do you query second, and how do you
avoid the specific ways each signal lies? Triage is not diagnosis. Triage
produces three decisions fast: the blast radius (who and what is affected),
the shape of the failure (which signal moves and which does not), and the
handoff (which playbook, reproduction recipe, or deep case applies now).

The rest of the skill supplies the surrounding machinery. The laws in
[debugging-laws.md](../laws/debugging-laws.md) explain why evidence beats
intuition (law 2) and why the log-first reflex exists (law 14). The rules in
[debug-rule-catalog.md](../rules/debug-rule-catalog.md) turn evidence
collection into numbered, verifiable steps (band 4, R-DBG-11 to R-DBG-20).
The environment map in
[environment-debugging-workflows.md](../workflows/environment-debugging-workflows.md)
says which instrument exists in which environment. The triage worksheet in
[debug-checklists.md](../checklists/debug-checklists.md) is the printable
version of section 1 here. When triage narrows to a named suspect, the
playbooks in [playbooks.md](playbooks.md) give the reproduction recipes, the
deep cases in [rca-case-studies.md](../examples/rca-case-studies.md) show
whole investigations end to end, and the rapid cases in
[rca-minis.md](../examples/rca-minis.md) give twenty-four telemetry-first
mini investigations to pattern-match against.

Everything in this file is signal-skeptic: each section ends with the ways
the signal lies, because a triage built on a lying signal sends the whole
investigation in the wrong direction and burns the incident's most expensive
minutes.

## Table of contents

- [1. The triage loop: what telemetry is for](#1-the-triage-loop-what-telemetry-is-for)
- [2. Reading structured logs](#2-reading-structured-logs)
- [3. Metric triage: the RED drill](#3-metric-triage-the-red-drill)
- [4. Trace reading](#4-trace-reading)
- [5. Alert-to-action mapping](#5-alert-to-action-mapping)
- [6. Dashboard patterns for triage](#6-dashboard-patterns-for-triage)
- [7. Sampling effects on diagnosis](#7-sampling-effects-on-diagnosis)
- [8. Time synchronization pitfalls](#8-time-synchronization-pitfalls)
- [9. Log-noise reduction strategies](#9-log-noise-reduction-strategies)
- [10. Closing decision tables](#10-closing-decision-tables)
- [11. Building the triage reflex: drills](#11-building-the-triage-reflex-drills)
- [12. Cross-references and reading order](#12-cross-references-and-reading-order)
- [13. The one-page triage card](#13-the-one-page-triage-card)
- [14. Appendix A: log-format cookbook](#14-appendix-a-log-format-cookbook)
- [15. Appendix B: metric query translation notes](#15-appendix-b-metric-query-translation-notes)
- [16. Appendix C: percentile arithmetic worksheet](#16-appendix-c-percentile-arithmetic-worksheet)
- [17. Appendix D: telemetry readiness checklist](#17-appendix-d-telemetry-readiness-checklist)
- [18. Appendix E: quick-reference tables](#18-appendix-e-quick-reference-tables)
- [19. Glossary](#19-glossary)
- [20. Closing note](#20-closing-note)
- [21. Index of queries and recipes](#21-index-of-queries-and-recipes)

## 1. The triage loop: what telemetry is for

Triage is the phase between "something is wrong" and "we know what to fix."
Its deliverables are three decisions, in this order:

1. Blast radius: which users, routes, regions, and versions are affected,
   and -- just as important -- which are not. A precise blast radius is the
   fastest severity input and the fastest scoping input.
2. Shape: does the failure correlate with a deploy, a time boundary, a
   specific route, a specific instance, or nothing at all? Shape chooses the
   hypothesis family.
3. Handoff: which reproduction recipe or playbook gets the next hour. Triage
   hands off; it does not fix.

The loop that produces these decisions:

```text
        symptom (one sentence, timestamped)
                    |
                    v
      blast radius: who else, which versions, which routes
                    |
                    v
   cheapest query that discriminates between live hypotheses
          (one signal, one question, one answer)
                    |
                    v
        observed: narrow, discard, or escalate
                    |__________________
                    |                  |
                    v                  v
             repeat (max 3)      hand off to diagnosis
```

Three operating rules keep the loop honest.

Rule 1: one query, one question. A query that tries to answer "is it the
database, the network, and the cache at once" answers none of them. If you
cannot say what observed answer would discard a hypothesis, the query is
decoration, and law 2 (evidence beats intuition) says discard the query, not
the evidence.

Rule 2: the ten-minute box. Triage gets ten minutes per loop. A loop that
produces no narrowing after ten minutes is ended and recorded as "no
narrowing," which is itself evidence: it usually means the chosen signal
cannot discriminate, and the instrument must change, not the query wording.

Rule 3: write the observed value, not the interpretation. "p95 = 4.2 s, was
0.9 s an hour ago" survives review; "the database is slow" does not. The
triage worksheet in [debug-checklists.md](../checklists/debug-checklists.md)
has the fields; fill them even mid-incident, because the notes become the
timeline.

Signal priority depends on the symptom class. Start where the signal is
densest:

| Symptom class | Start with | Then | Why |
| --- | --- | --- | --- |
| Error spike on one route | Logs: first occurrence and kind | Metrics: slice by version | Logs name the mechanism; metrics name the boundary |
| Latency regression, all routes | Metrics: percentiles by route | Traces: critical path | Percentiles localize; traces explain |
| "Nothing works anywhere" | Metrics: blast radius first | Synthetic plus logs for one path | Scope before mechanism |
| Wrong data, no errors | Logs of the write path | Database state | The bug is in what was written |
| Intermittent, rare | Traces: unsampled errors | Logs by fingerprint | Rare events need capture, not aggregation |
| Job did not run | Scheduler logs | Queue and DLQ depth | The absence is the evidence |

Two anti-patterns end triage careers early. First, dashboard wandering:
opening the wall of graphs and looking for anything red. It feels like work,
answers no question, and burns the box; section 6 exists to prevent it.
Second, alert worship: treating the page as the diagnosis. The alert says a
symptom crossed a threshold; section 5 maps each canonical alert to its
first query, which is the only respectful way to treat it.

Escalation rules:

- Three loops with no narrowing: switch instrument (logs to metrics to
  traces), not query wording.
- Fifteen minutes with no blast radius: ask for a second pair of eyes; the
  cost of a wrong scope grows every minute.
- Any point at which reproduction is cheap and safe: hand off to the
  reproduction recipes in [playbooks.md](playbooks.md) immediately. Triage
  that can end early should end early.

## 2. Reading structured logs

Logs are the only signal that names mechanisms in their own words: "connect
timed out," "duplicate key," "token expired." Metrics say where; traces say
where and how long; logs say why. This section covers reading them under
pressure: levels, fields, correlation identifiers, query recipes, and the
derived signals worth computing. It ends with the ways logs lie.

### 2.1 Levels are a filter, not the truth

Level names carry intended semantics, and every codebase drifts from them.
The drift matters because triage queries that trust levels will miss real
errors logged at `warn` and drown in the noise logged at `error`.

| Level | Intended meaning | Triage use | Typical drift in practice |
| --- | --- | --- | --- |
| debug | Developer narrative | Ignore during triage; enable during reproduction | Left on in prod by one noisy library |
| info | Normal operation worth recording | Event counting: deploys, jobs, handoffs | Used for per-request logging, flooding the stream |
| warn | Degraded but continuing | Early warning; where the first real error hides | Used for "expected" errors, hiding the unexpected |
| error | Failed operation needing attention | Primary triage surface | One noisy dependency logs every 404 as error |
| fatal | Process is dying | Post-crash forensics | Almost never used correctly |

Three rules follow.

Rule A: during triage, query by time window and field first, and by level
second. `error.kind == "pool_timeout" in the last 30 min` beats `level ==
"error" in the last 30 min`, because the kind discriminates and the level
merely filters.

Rule B: a sudden change in level distribution is itself a signal. If warn
count triples while error count holds, the failure is probably being logged
as warn -- find the new warn fingerprint before believing "no new errors."

```bash
jq -r 'select(.ts >= "2026-03-14T09:00:00Z") | .level' app.log \
  | sort | uniq -c
```

Rule C: never change log levels during an incident. Raising debug to info on
one service to "see more" floods the correlation window you are using; the
fix belongs in the post-incident work, at the producer, per section 9.

### 2.2 The anatomy of a usable log line

A usable line answers, by itself: what happened, to what, for whom, how
long, with what outcome, and how do I find its siblings. The fields that
carry those answers:

| Field | Question it answers | Why triage needs it |
| --- | --- | --- |
| ts (UTC, ms precision) | When exactly | Joining across services; see section 8 |
| level | Severity as the producer saw it | Coarse filtering only |
| service, env, version | Where and which build | Blast radius by version |
| route or operation | What was running | Slicing a flood into a shape |
| status or error.kind | Outcome classification | The taxonomy that drives counting |
| duration_ms | How long this operation took | A fallback latency metric |
| request_id / trace_id / span_id | How to find its siblings | Correlation; see 2.3 |
| actor (user, tenant, or job id) | For whom | Impact statements; sampling keys |
| msg (single line, no secrets) | The mechanism in words | The thing you actually read |

A good line, annotated:

```json
{
  "ts": "2026-03-14T09:21:07.412Z",
  "level": "error",
  "service": "checkout-api",
  "env": "prod-eu",
  "version": "v2026.3.7",
  "route": "POST /v1/checkout",
  "status": 502,
  "duration_ms": 2043,
  "request_id": "req_01HTX9K2M4",
  "trace_id": "4bf92f3577b34da6a3ce929d0e0e4736",
  "span_id": "00f067aa0ba902b7",
  "actor": "u_8812",
  "error.kind": "upstream_timeout",
  "error.target": "payments-adapter",
  "attempt": 1,
  "msg": "payment authorization timed out after 2000 ms"
}
```

Why this line earns its bytes:

- `ts` is UTC with millisecond precision and an explicit `Z`: it joins
  against traces and other services without a timezone conversion
  (section 8).
- `version` is present, so the blast-radius query "errors grouped by
  version" is one filter away. Without it, every deploy correlation is a
  guess.
- `error.kind` is a small closed vocabulary, not a message string. Message
  strings change with wording; kinds survive refactors and can be counted.
- `attempt` exists, so retries are visible in the stream instead of hidden
  inside a client library. Retry storms (case 17 in
  [rca-minis.md](../examples/rca-minis.md)) are invisible without it.
- `duration_ms` duplicates a metric, deliberately: when the metric pipeline
  is degraded or sampled, logs still answer "how slow."
- `msg` is one line, states the mechanism, and contains no PII and no
  secret. Multiline anything breaks line-oriented tooling downstream.

The same event, logged badly, in three common flavors.

Bad flavor 1, the uncorrelated string:

```text
2026-03-14 09:21:07 ERROR Payment failed for customer! Retrying...
```

What is wrong: no request id, no trace id, no route, no error kind, local
time without a zone, an exclamation point where a classification should be,
and "customer" instead of an actor reference. This line cannot be joined to
anything, counted reliably, or filtered by mechanism. Six of these from six
services describe six incidents that no query can assemble into one.

Bad flavor 2, the orphaned stack trace:

```text
java.lang.NullPointerException
    at com.acme.checkout.PaymentService.authorize(PaymentService.java:212)
    at com.acme.checkout.CheckoutController.pay(CheckoutController.java:88)
    at java.base/jdk.internal.reflect.DirectMethodHandleAccessor.invoke(...)
    ...
```

What is wrong: the stack arrived with no header line -- no timestamp, no
level, no request id. The shipper may attach a timestamp, but the request
context is gone forever; you know a null dereference happened but not to
whom or in which request. If the framework prints stacks, log a one-line
header first carrying the correlation fields, let the stack follow, and
configure the shipper to treat the header line as the event.

Bad flavor 3, log-and-throw duplication:

```text
[09:21:07.401] ERROR authorize failed: connect timeout (will retry)
    at com.acme.net.HttpClient.post(HttpClient.java:141)
[09:21:07.402] ERROR authorize failed: connect timeout
    at com.acme.checkout.PaymentService.authorize(PaymentService.java:212)
[09:21:07.412] ERROR payment authorization timed out after 2000 ms
    at com.acme.checkout.PaymentService.authorize(PaymentService.java:221)
```

What is wrong: the same failure is logged three times at three layers. The
error count for this incident is three times the real rate, the "will
retry" claim is unverified, and only the last line carries the final
outcome. Pick one layer to log (usually the outermost handler, which has
the full context), and let inner layers attach context to the exception,
not to the log stream.

### 2.3 Correlation identifiers: where they work and where they break

Four identifiers do four different jobs; triage needs to know which one
joins what:

| Identifier | Scope | Joins | Breaks at |
| --- | --- | --- | --- |
| request_id | One hop | Middleware to handler logs in one service | Anything asynchronous |
| trace_id | End to end | All spans and logs of one operation | Queue hops, cron, fire-and-forget |
| span_id / parent_span_id | One operation inside one trace | Reconstructs the tree | Nothing, if the SDK is sound |
| message_id / job_id | One unit of async work | Producer log to consumer log | Duplicate deliveries (same id, many lines) |

Where correlation breaks, in order of how often each eats an hour of
triage:

- Fire-and-forget work. A detached task that logs without the parent
  context produces orphan lines that look like a second incident. Propagate
  the context explicitly; a wrapper beats a reminder.
- Queue boundaries. Producer and consumer are different processes on
  different hosts; the trace_id must travel in message headers. If the
  consumer mints a fresh trace, the two halves can only be joined by
  message_id -- so log it on both sides.
- Cron and scheduled jobs. There is no inbound request to inherit from;
  mint a trace_id and a job_id at schedule time and log both. "Which run of
  the job?" is otherwise unanswerable.
- Third-party callbacks. The provider returns to your webhook with its own
  reference; store the mapping from their id to your trace_id at request
  time, or the callback stays uncorrelatable forever.
- Fan-out aggregation. One request fans to five services and aggregates;
  if only the aggregator logs the response, the slow child is invisible.
  Log child outcomes, or rely on traces (section 4).

A five-minute propagation audit, worth running quarterly and after any
change to messaging infrastructure:

```bash
# 1. Send one canary request carrying a marked header through the entry.
curl -s -H "X-Debug-Trace: canary-2026-03-14" https://api.example.com/v1/ping

# 2. Ask every service whether it saw the marker.
for svc in checkout payments inventory notify; do
  printf '%s: ' "$svc"
  jq -c --arg m "canary-2026-03-14" \
    'select(.marker == $m) | [.service, .trace_id, .msg]' \
    "/logs/$svc.log" | tail -1
done

# 3. Any service that prints an empty trace_id or nothing is a broken hop.
```

Expected: five non-empty trace ids, all equal. Actual in most first audits:
the queue consumer and the notify service are broken hops. That finding is
an observability bug, and it will eat an hour during the next real incident
if it is not fixed now.

### 2.4 Query recipes over structured logs

The recipes are written for `jq` over JSON lines; the SQL shape appears
once to make the pattern portable to any log store. Time windows are always
half-open (`>= start`, `< end`) so adjacent windows never double count.

R1, everything for one trace, ordered:

```bash
jq -c 'select(.trace_id == "4bf92f3577b34da6a3ce929d0e0e4736")' \
  svc-a.log svc-b.log svc-c.log | sort
```

R2, error taxonomy for a window -- the single most useful triage table:

```bash
jq -r 'select(.ts >= "2026-03-14T09:00:00Z" and .ts < "2026-03-14T09:30:00Z")
       and .level == "error"
       | [.error.kind, .route, .version] | @tsv' svc-a.log \
  | sort | uniq -c | sort -rn | head -20
```

The equivalent shape in SQL, for warehouses that ingest logs:

```sql
SELECT error_kind, route, version, count(*) AS n
FROM logs_a
WHERE ts >= '2026-03-14T09:00:00Z' AND ts < '2026-03-14T09:30:00Z'
  AND level = 'error'
GROUP BY error_kind, route, version
ORDER BY n DESC
LIMIT 20;
```

R3, first occurrence -- the deploy-correlation anchor:

```bash
jq -c 'select(.error.kind == "pool_timeout")' svc-a.log | sort | head -3
```

R4, the full story of one request:

```bash
jq -c 'select(.request_id == "req_01HTX9K2M4")' svc-a.log
```

R5, before/after delta across a deploy -- same query, two windows:

```bash
for W in "2026-03-14T08:00:00Z 2026-03-14T09:00:00Z" \
         "2026-03-14T09:00:00Z 2026-03-14T10:00:00Z"; do
  set -- $W
  printf '%s .. %s\n' "$1" "$2"
  jq -r --arg s "$1" --arg e "$2" \
    'select(.ts >= $s and .ts < $e and .level == "error")
     | .error.kind' svc-a.log | sort | uniq -c
done
```

R6, durations from logs when metrics are missing or sampled:

```bash
jq -s '[.[] | select(.route == "POST /v1/checkout") | .duration_ms]
       | sort
       | {n: length, p50: .[(length/2)|floor],
          p95: .[(length*0.95)|floor], max: .[-1]}' svc-a.log
```

Recipe discipline: run R2 first in almost every error-shaped incident. The
table it produces -- kind by route by version -- is the shape of the
failure, and every later query is a drill-down into one of its rows.

### 2.5 Log-derived signals worth computing

Four derived signals turn raw lines into triage instruments. All four are
cheap to compute with R2-style pipelines, and all four answer "has anything
changed" when no alert fired.

- Fingerprint volume: count by normalized kind. A new fingerprint appearing
  is a new failure mode; a growing one is an accelerating mode. Sudden
  absence of a familiar fingerprint is also a finding: the path stopped
  running, which is the shape of the cron and queue cases in
  [rca-minis.md](../examples/rca-minis.md).
- First-seen delta: the earliest timestamp of each fingerprint, compared
  against the deploy log. A first occurrence minutes after a deploy is a
  correlation worth acting on (law 4: the most recent change is the prime
  suspect).
- Route health table: per route, requests, errors, error ratio. The route
  with a moving ratio while total volume holds is the blast radius.
- Silence detector: expected-but-absent lines. Jobs, heartbeats, and
  handoff logs that should appear every N minutes; their absence is visible
  only to someone who asks for lines that are not there, which is exactly
  why the "job did not run" case class exists.

One ordering caveat: never trust intra-second ordering of lines across
services. Shippers buffer, batch, and reorder; the ts field is the
producer's claim, not the ingest order. For ordering questions inside one
request, use the trace (section 4), not log lines.
## 3. Metric triage: the RED drill

Metrics are the triage signal for blast radius, because they are
pre-aggregated, cheap to query, and always on. They are also the signal most
often read wrong: averages instead of percentiles, ratios taken across the
wrong labels, histograms trusted beyond their bucket resolution. The drill
in this section is deliberately ordered: rate first, errors second,
duration third, slice fourth. The queries are pseudo-PromQL -- shapes that
translate to any metrics store -- and each query names the question it
answers and the answer it should trigger.

### 3.1 RED, defined and drilled

RED names the three service-level questions: how busy (Rate), how broken
(Errors), how slow (Duration). During triage they are asked in a fixed
order, because each answer chooses the next query.

Q1: Is traffic itself anomalous? A rate collapse can masquerade as an
error-rate spike in relative terms, and a traffic surge can masquerade as a
latency incident.

```promql
# Request rate per route over the last 5 minutes
sum by (route) (rate(http_requests_total[5m]))
```

Read the answer against the same query one hour ago and one week ago. A
route that dropped from 900 rps to 12 rps is a different incident than a
route whose rate held while errors climbed: the first points at ingestion,
DNS, or client behavior (see the DNS and reconnect-storm cases in
[rca-minis.md](../examples/rca-minis.md)); the second points at the service.

Q2: Where are the errors, and in what proportion?

```promql
# Error ratio per route: 5xx over all requests, last 5 minutes
sum by (route) (rate(http_requests_total{status=~"5.."}[5m]))
  / sum by (route) (rate(http_requests_total[5m]))
```

Read the numerator and denominator separately before trusting the ratio. A
ratio of 40% at 3 rps is three failed requests an hour; a ratio of 2% at
9,000 rps is an outage. Ratio alone ranks wrong.

Q3: Who is slow, at the tail?

```promql
# p95 request duration per route from a histogram
histogram_quantile(0.95,
  sum by (route, le) (rate(http_request_duration_seconds_bucket[5m])))
```

Q4: Slice the worst row from Q2 or Q3 by deployment and instance:

```promql
# Error ratio per route per version -- the deploy-correlation query
sum by (route, version) (rate(http_requests_total{status=~"5.."}[5m]))
  / sum by (route, version) (rate(http_requests_total[5m]))
```

If one `version` label carries the errors while others do not, triage is
nearly done: the most recent change is the prime suspect (law 4), and the
handoff is a rollback or the ORM-upgrade-style investigation in
[rca-case-studies.md](../examples/rca-case-studies.md) case 04.

The drill, compressed to one sentence per step: total rate to rule out
traffic anomalies; error ratio by route to find the blast radius; p95 by
route to find the slow surface; slice the worst route by version and
instance to find the boundary. Four queries, four answers, usually inside
the ten-minute box.

### 3.2 Slicing to the blast radius

The slice queries answer "which subset is affected" -- the fastest severity
input an incident commander can get.

By version (deploy correlation):

```promql
sum by (version) (rate(http_requests_total{route="/v1/checkout"}[5m]))
```

By instance (the one-bad-node pattern):

```promql
topk(5,
  sum by (instance) (rate(http_requests_total{status=~"5.."}[5m])))
```

By zone or region (the partial-outage pattern):

```promql
sum by (zone) (rate(http_requests_total{status=~"5.."}[5m]))
  / sum by (zone) (rate(http_requests_total[5m]))
```

A worked slice: overall p95 is 180 ms -- within budget -- yet support has
complaints. The instance query shows replicas A and B serving normally
while replica C shows p99 of 9.4 s on 2% of its requests. The aggregate
percentile hid a poisoned instance, which is the shape of a slow disk, a
compaction storm, or a config drift on one host. The blast radius is "users
routed to replica C," which is a completely different incident from "the
service is slow."

The reverse slice matters too: write down the rows that look healthy. If
errors are confined to `version=v2026.3.7` and `version=v2026.3.6` is clean,
the healthy rows are evidence for the rollback decision and against a
traffic-shift explanation.

### 3.3 Percentiles versus averages, with numbers

Averages are the single most common way a metrics triage goes wrong. Three
worked examples, each with real arithmetic.

Example 1: the invisible tail. Ten requests hit a route: nine complete in
100 ms, one in 10,000 ms.

- Mean: (9 x 100 + 10,000) / 10 = 10,900 / 10 = 1,090 ms.
- p90: 100 ms (nine of ten requests are at or below it).
- p95 over these ten samples lands at the top sample: 10,000 ms.

The mean says 1.1 s -- a number no actual user experienced. Nine users saw
100 ms and one waited 10 s. An alert on mean latency with a 2 s threshold
never fires; an alert on p95 with a 1 s threshold fires immediately. When a
dashboard shows mean 1.1 s and support shows "the page hangs," both are
right, and only percentiles reconcile them.

Example 2: the bimodal cache. A route serves 95% cache hits at 20 ms and 5%
misses at 800 ms.

- Mean: 0.95 x 20 + 0.05 x 800 = 19 + 40 = 59 ms.
- p50: 20 ms; p95: 800 ms.

If the cache hit ratio drops five points (hits 90%, misses 10%), the mean
moves from 59 ms to 0.9 x 20 + 0.1 x 800 = 98 ms -- a 66% jump that looks
alarming but may still be under the latency SLO -- while p95 stays at
800 ms, because the miss path was already the tail. The lesson: for bimodal
services, track the ratio (hit rate) as a first-class metric, because no
single percentile describes both modes.

Example 3: histogram bucket resolution. A histogram with buckets at 0.1,
0.25, 0.5, 1.0, 2.5, 5.0, and 10.0 s has cumulative counts over one
minute: 400, 700, 900, 970, 990, 998, 1,000 out of 1,000 requests. The
p95 rank is 950. Cumulative count crosses 950 between the 0.5 s bucket
(900) and the 1.0 s bucket (970). Linear interpolation inside the bucket:
0.5 + ((950 - 900) / 70) x 0.5 = 0.5 + 0.357 = about 0.86 s. The store
reports p95 = 0.86 s, but the only thing actually known is that p95 lies
between 0.5 s and 1.0 s. Bucket width bounds quantile resolution; when a
p95 alert flips on a 1 ms change around a boundary, that is the
interpolation artifact, not the service.

Two percentile rules finish the section.

Rule P1: never average quantiles. The mean of per-replica p95 values is not
the p95 of the fleet and can be off by an order of magnitude. Aggregate the
buckets first, then compute the quantile -- which is what
`histogram_quantile(0.95, sum by (le) (...))` does, and what the following
wrong query does not:

```promql
# WRONG: averaging per-replica quantiles
avg by (route) (p95_latency_ms)

# RIGHT: aggregate buckets, then quantile
histogram_quantile(0.95,
  sum by (route, le) (rate(http_request_duration_seconds_bucket[5m])))
```

Rule P2: percentiles without volume lie by omission. p95 of 200 ms at 10
rps and at 10,000 rps are different facts; the second is 500 requests per
minute over the line. Always read duration next to rate -- which is why the
drill asks Q1 before Q3.

### 3.4 Saturation and USE, briefly

RED measures the service; USE (Utilization, Saturation, Errors) measures
the resources underneath, and during triage the two are read together to
answer "is the service the victim or the cause." One query family per
resource, with the triage question attached:

```promql
# Connection pool: utilization and waiters (saturation)
db_pool_in_use / db_pool_max
db_pool_waiters

# Queue: depth and oldest-age (saturation and delay)
queue_depth{queue="events"}
queue_oldest_message_seconds{queue="events"}

# CPU: utilization and throttling (saturation)
rate(container_cpu_usage_seconds_total[5m]) / container_cpu_limit
rate(container_cpu_cfs_throttled_periods_total[5m])

# Memory: working set against the limit
container_memory_working_set_bytes / container_memory_limit
```

The pairing rule: a RED symptom plus a saturated resource points down (the
resource caused it); a RED symptom plus idle resources points sideways
(the cause is a dependency or a code path -- go to traces). A latency spike
with CPU at 20% is never "the servers are overloaded," no matter how
confident the first hypothesis feels.

### 3.5 Burn rates as triage signal

Error-budget burn converts error ratio into urgency, and its windows
separate "page now" from "fix this week." With an availability SLO of 99.9%
over 30 days, the budget is 0.1% of 43,200 minutes, or 43.2 minutes of
downtime-equivalent. At burn factor B (observed error ratio divided by the
budget ratio), the budget lasts 30 days / B:

- Burn 1x: budget lasts the full 30 days. Normal operation.
- Burn 14.4x (1.44% errors): budget lasts 720 / 14.4 = 50 hours. Page if it
  persists across both a 1-hour and a 5-minute window.
- Burn 43.2x (4.32% errors): budget lasts 720 / 43.2 = about 16.7 hours.
  Page immediately.

The triage value of the burn window is that it separates spikes from
states: a 5-minute 100% outage burns hard but may cost only 5 of 43.2
budget-minutes, while a smoldering 1% error rate that no one notices
exhausts the budget in 720 / 10 = 72 hours. The slow burn is the one that
needs a triage query to be noticed at all.

### 3.6 Metric traps

Five traps account for most wrong metric reads. Each is stated with its
tell.

- Counter resets. A restart sets the counter to zero; `rate()` handles
  this, but a naive `value - previous_value` shows a negative spike, and an
  `increase()` over a window containing the reset undercounts. Tell: a
  dip to zero exactly at a deploy boundary.
- Gauge averaging. Averaging memory or queue depth over a minute hides
  spikes entirely. Tell: the alert says "never above 60%" while a pod was
  OOM-killed twice. Use `max_over_time` alongside the mean.
- Bucket-resolution overconfidence. Any quantile finer than the bucket
  grid is interpolation theater (example 3 above). Tell: p99 pinned to a
  bucket boundary value like exactly 10 s.
- Missing exemplars. Metrics say what, never why. Tell: the team staring
  at a latency graph asking "but why." The bridge is exemplars -- metric
  samples carrying trace ids -- or the log recipes of section 2.
- Stale-series and absent-versus-zero. A route that stopped receiving
  traffic can vanish from queries instead of reporting zero, and
  `sum by (route)` then hides it. Tell: a row missing from today's table
  that was present yesterday. Use explicit `absent()` checks for
  must-always-exist series.

A final trap is organizational: pre-aggregated exporter metrics ("errors"
with no route label) answer nothing. If the drill queries cannot be
written because labels were dropped at ingestion, fixing that is itself
the highest-value triage-preparation work.

## 4. Trace reading

Traces are the only signal that preserves the shape of one operation: who
called whom, in what order, for how long, and with what outcome. A trace
read well can replace an hour of log archaeology; a trace read badly
 convinces the reader that the slowest span is the cause, which is true
about half the time. This section covers span anatomy, the critical path,
three annotated walkthroughs, and the ways traces lie.

### 4.1 Span tree anatomy

Every trace is a tree. The root span is the entry operation; children are
the operations it performed; grandchildren nest below. The five attributes
to check first, on any span:

| Attribute | Triage question |
| --- | --- |
| duration (with wall-clock start) | How long, and when did it start relative to siblings |
| kind (server, client, internal, producer, consumer) | Which side of a hop this span observed |
| status (ok, error, unset) with error.type | Whether the operation itself failed |
| peer / db.statement / http.url | What was actually contacted, with what statement |
| resource attributes (version, zone, instance) | Which build and boundary produced it |

A healthy-looking tree with one loud child:

```text
trace 4bf92f35  POST /v1/checkout  (root, total 1,842 ms)
+-- checkout-api:authz.check                       3 ms   ok
+-- checkout-api:db.cart.load                    118 ms   ok
+-- checkout-api:payments.authorize            1,690 ms   ok
|   +-- payments-api:POST /authorize (client)  1,688 ms   ok
+-- checkout-api:db.order.insert                  22 ms   ok
+-- checkout-api:notify.enqueue                    6 ms   ok
```

Two numbers matter per span: duration and self-time. Self-time is duration
minus the time covered by children -- the work the span did itself. In the
tree above, the root's self-time is about 3 ms (1,842 minus the sum of its
children's exclusive time), which says the handler itself is innocent and
the story is in `payments.authorize`. Sorting spans by self-time, not
duration, is the fastest way to find the span that does the work rather
than the span that waits for it.

### 4.2 The critical path

The critical path is the chain of spans that, if shortened, shortens the
total. It is not "the longest span"; it is the longest chain of dependent
spans, and parallelism changes the arithmetic:

- Sequential calls of 500 ms and 500 ms produce a total of 1,000 ms; both
  are on the critical path.
- Parallel calls of 500 ms and 500 ms produce a total of 500 ms; neither
  alone is the path, and speeding either one changes nothing until the
  slower one is optimized.

Worked reading of the checkout tree: total 1,842 ms; authz 3, cart load
118, authorize 1,690, insert 22, enqueue 6. The children of the root are
sequential (the handler awaits each), so the critical path is
authz -> cart load -> authorize -> insert -> enqueue, and 1,690 of 1,842 ms
-- 92% -- sits in one child. The triage conclusion writes itself: no amount
of handler tuning helps; the question is why `payments.authorize` took
1.7 s, which is either the payments service (go there, its server span is
the child) or the network between them (two client-server pairs disagreeing
-- see the idle-timeout case in
[rca-case-studies.md](../examples/rca-case-studies.md) case 06).

The gap check completes the reading: root duration (1,842) minus the sum
of child durations (3 + 118 + 1,690 + 22 + 6 = 1,839) leaves 3 ms. A large
unexplained gap -- say a root of 1,842 with children summing to 400 -- is
the trace's way of saying "something happened that was not instrumented,"
and the gap hunt (missing middleware, buffer time, an untraced client) is
the next triage move.

### 4.3 Walkthrough 1: the fan-out that multiplied

Symptom: order detail page p95 regressed from 210 ms to 2.9 s with no
error-rate change. Trace for GET /v1/orders/9512:

```text
order-api  GET /v1/orders/9512          (root, total 2,911 ms)
+-- db.orders.get                       12 ms
+-- db.items.by_order                2,804 ms   (self 31 ms)
|   +-- SELECT items WHERE order_id=?      9 ms   x1
|   +-- SELECT stock WHERE item_id=?      68 ms   x1
|   +-- SELECT stock WHERE item_id=?      71 ms   x2
|   +-- SELECT stock WHERE item_id=?      64 ms   x3
|   +-- ... 36 more identical spans ...        x4..x40
|   +-- SELECT stock WHERE item_id=?      75 ms   x40
+-- render.envelope                     15 ms
```

Annotations, in reading order:

1. One child (`db.items.by_order`) carries 2,804 of 2,911 ms, but its own
   self-time is 31 ms -- it is a wrapper, not the work.
2. Inside it, one shape repeats forty times: `SELECT stock WHERE item_id=?`
   at 60-80 ms each. Forty x 70 ms is 2,800 ms -- the whole regression.
3. The parent span name says the loop lives in the items loader, not in
   SQL tuning: each statement is individually fast, and no index will fix
   a round trip per item.
4. The 12 ms `orders.get` and 15 ms render bracket the problem tightly:
   everything except the fan-out is fine.

Reveal and handoff: this is the N+1 pattern -- one query for the order,
then one query per item. The discriminating check is the span count per
request against item count. The handoff is the slow-query playbook
([playbooks.md](playbooks.md) P4: capture the real SQL, batch the
round trips), and the regression guard is a query-count assertion on the
order-detail journey.

The trace says in thirty seconds what log archaeology takes an hour to
say, because the fan-out is invisible in logs -- each statement logs at
60-80 ms, individually unremarkable -- and averaged away in metrics -- the
per-query p50 barely moves.
### 4.4 Walkthrough 2: the retry storm, visible as nested spans

Symptom: the payments dependency reports 4x its normal request rate while
upstream order traffic is flat; payments p99 is 3.2 s; its own error ratio
is unchanged. Trace for one failing checkout:

```text
checkout-api  POST /v1/checkout            (root, total 7,940 ms)
+-- payments.authorize (attempt 1)       2,003 ms   error=deadline
|   +-- http POST payments/authorize     2,001 ms   error=timeout
+-- payments.authorize (attempt 2)       2,002 ms   error=deadline
|   +-- http POST payments/authorize     2,001 ms   error=timeout
+-- payments.authorize (attempt 3)       2,001 ms   error=deadline
|   +-- http POST payments/authorize     1,999 ms   error=timeout
+-- payments.authorize (attempt 4)       1,998 ms   error=timeout
+-- fallback.queue_for_review                4 ms   ok
```

Annotations, in reading order:

1. The attempt structure is the client library's retry policy made visible:
   four attempts, each cut at almost exactly 2,000 ms. The uniformity is
   the tell -- real variance produces varied durations; a policy produces
   a cliff at the timeout constant.
2. Every attempt times out, and no attempt carries a server span from the
   payments side in this view, which means the server span either was
   sampled out or the request never completed there. Cross-check with
   payments' own traces before concluding "payments never saw it" --
   sampling (section 7) makes absence ambiguous.
3. The root's total, 7,940 ms, is the sum of the attempts plus 4 ms. The
   user waited four timeouts for a fallback that cost nothing. The retry
   policy multiplied user-perceived latency by four while adding no
   information after attempt two.
4. Multiplied across traffic, this is the dependency's 4x rate: every
   checkout is now four authorizations. The dependency's saturation rises,
   its latency rises, which raises the attempt timeout rate, which
   multiplies again -- the loop that turns a slow dependency into a
   self-inflicted outage.

Reveal and handoff: the retry policy had no budget. The fix family is
capped retries with exponential backoff and jitter, a total request budget
that attempt four cannot exceed, and a circuit breaker so the sixth
failure stops asking. The one-line prevention: retries must be counted and
alerted, because a retry is a hidden request. The retry-storm mini case
(case 17 in [rca-minis.md](../examples/rca-minis.md)) shows the same shape
arriving through metrics alone when traces are sampled.

The metric-only tell, for teams without full tracing: upstream request
count divided by dependency request count. Healthy systems sit near 1.0;
a value drifting to 3 or 4 with flat traffic is a storm assembling.

### 4.5 Walkthrough 3: the trace that splits at a queue

Symptom: checkout reports all-clear (p95 fine, zero errors), but customers
say orders confirmed minutes late, and the fulfillment team reports stale
inventory. The synchronous trace ends at enqueue; the story continues in a
second trace.

```text
Trace A (request)  POST /v1/checkout      (root, total 190 ms)
+-- db.order.insert                        18 ms   ok
+-- notify.enqueue                          4 ms   ok   msg_id=m_88213
+-- (trace ends)

Trace B (consumer)  inventory.reconcile    (root, total 46,310 ms)
+-- queue.consume wait                  41,900 ms   msg_id=m_88213
+-- inventory.apply                      1,150 ms   ok
+-- db.stock.update                        310 ms   ok
```

Annotations, in reading order:

1. Trace A is genuinely healthy: the user-facing request is 190 ms and
   correctly reports success. Any triage that starts and ends at the
   request path will find nothing, because the defect is downstream of the
   only instrument the team built.
2. The join between the traces is `msg_id=m_88213`. With broken context
   propagation the consumer would have minted a fresh trace_id and the two
   halves would be joinable only by this attribute and by timestamp
   proximity -- which is why 2.3 insists message_id is logged on both
   sides.
3. The 41,900 ms wait before `consume` is the defect: not compute, not the
   database, but time in queue. Queue depth and oldest-age metrics
   (section 3.4) convert this from anecdote to shape: depth growing,
   oldest-age growing, consumer CPU idle -- a capacity or partition
   problem, not a slow worker.
4. Duration arithmetic on trace B: 46,310 total minus 1,150 minus 310
   leaves the 41,900 wait plus about 2,950 ms unaccounted. That residue,
   if it recurs across traces, marks an uninstrumented step (a
   deserialization retry, a lock wait) worth naming in the next release.

Reveal and handoff: the system's latency SLO covered the request path
only, so the queue's growth was invisible to the alerts. The fix family is
a saturation alert on queue oldest-age, a consumer scale trigger keyed to
depth, and an end-to-end duration metric that spans enqueue to apply. The
handoff for the "job did not run" or "job ran late" family is the
scheduler-and-queue triage path, with the double-execution and DLQ cases
in [rca-minis.md](../examples/rca-minis.md) as worked neighbors.

### 4.6 When traces lie

Four failure modes make traces mislead, each with a tell and a response.

- Sampling absence. A missing span can mean "never happened" or "sampled
  out"; with head sampling at 10%, absence of the payments server span
  proves nothing (section 7). Response: reason about presence, never
  absence, unless the trace was explicitly kept by a keep-rule.
- Broken context propagation. A trace full of single-span fragments --
  every service a root -- is a propagation failure, not four independent
  requests. Tell: trace_id changes at each hop and durations cannot be
  reconciled. Response: fix the boundary (queue headers, thread pools,
  async runtimes) using the audit recipe in 2.3.
- Clock skew inside one trace. A child whose start precedes its parent by
  800 ms, or negative self-times, means the two hosts disagree about time
  (section 8). The durations may still be locally accurate; the ordering
  is not. Tell: impossible overlaps in the waterfall.
- The slowest-span fallacy. The longest span is a symptom; the cause is
  whatever made it long -- a lock held elsewhere, a cold cache, a saturated
  dependency. A trace read as "span X is slow, fix X" produces the
  symptom patch that law 8 forbids. Response: always ask what the slow
  span was waiting on, and read its children and its peer's server span
  before writing the ticket.

One more lie is quieter: over-instrumentation. A trace with 400 spans per
request costs more than it reveals, and the overhead itself becomes the
regression. If span counts per request trend up release over release,
triage speed is paying the bill.

## 5. Alert-to-action mapping

An alert is a symptom claim, not a diagnosis. The mapping below is the
fastest legitimate use of a page: read the alert name, run its first
queries, and record what came back before touching anything. Every row
follows the same contract: the alert names a symptom; the first log query,
first metric query, and first trace query are chosen to discriminate
between the two or three hypothesis families that can produce that
symptom.

### 5.1 Symptom alerts versus cause alerts

Symptom alerts fire on what users experience (error ratio, latency,
freshness); cause alerts fire on what might produce symptoms (CPU, queue
depth, certificate expiry). The triage rule: symptom alerts page; cause
alerts ticket. A CPU alert pages nobody, because CPU at 90% with a healthy
error ratio is capacity planning, not an incident. The mapping table in
5.2 covers the canonical symptom alerts plus the small set of cause alerts
whose failure mode is fast and loud enough to page (certificate expiry,
DLQ growth, pool exhaustion).

The first query after any page is the same, regardless of alert:

```promql
# What else changed in the last hour? (deploy markers, config, flags)
changes(deploy_annotation[1h])
```

Correlation before mechanism: if a deploy landed eight minutes before the
alert, law 4 makes the deploy the prime suspect, and the rollback decision
can precede the diagnosis.

### 5.2 The mapping table

Each row: the alert, what it actually claims, and the first three queries
-- in the order that discriminates fastest.

| Alert | It claims | First query | Second query | Third query |
| --- | --- | --- | --- | --- |
| 5xx ratio spike | Users see failures | R2 taxonomy from 2.4 (kind by route by version) | Error ratio by version (3.1 Q4) | Trace of one failing request (4.1) |
| p95 latency breach | The tail is slow | p95 by route (3.1 Q3) | p95 by instance (3.2) | Critical path of one slow trace (4.2) |
| Error-budget burn 14.4x | The SLO is being spent fast | Burn by route (3.5) | New fingerprints since deploy (2.5) | R5 before/after delta (2.4) |
| Synthetic check failed | The entry path is broken from outside | Synthetic failure by region | DNS resolution check (rca-minis case 14) | Trace of the synthetic request |
| Pool saturation | DB connections are the bottleneck | `db_pool_waiters` (3.4) | Logs: kind=pool_timeout, first occurrence | `pg_stat_activity` state counts |
| Queue oldest-age breach | Consumers cannot keep up | `queue_depth` and oldest-age (3.4) | Consumer rate vs producer rate | Consumer trace: wait vs apply (4.5) |
| DLQ depth growing | A poison class is accumulating | Sample three DLQ messages | Consumer error logs by kind | Deploy correlation (R5) |
| Cache hit ratio drop | A mode shifted | Hit ratio by key class | Origin rate (did load move?) | Trace of a miss: why did it miss |
| Certificate expires in 7d | Handshakes will start failing | `openssl s_client` chain check (rca-minis case 15) | Handshake failures by client kind | Renewal job logs |
| Job did not run | A schedule is silently dead | Scheduler logs for the run window | Downstream silence detector (2.5) | Queue/DLQ depth for its queue |
| Log volume anomaly | Either logging or reality changed | Fingerprint delta (2.5) | Level distribution (2.1 Rule B) | Deploy correlation |
| OOM kill | A process lost memory abruptly | `max_over_time` memory (3.4) | Heap growth between deploys (playbook P2) | Snapshot diff |

Two disciplines make the table work. First, run the queries in order and
record answers before acting; a team that reads row one, jumps to a
hypothesis, and skips rows two and three is running on intuition again.
Second, if the first query's answer contradicts the alert's claim (the 5xx
spike was one route at 3 rps), downgrade the severity in the same breath
-- alerts are thresholds, not truth.

### 5.3 The first five minutes, scripted

The opening script for any page, in fixed order, with the outputs that
matter:

1. Timestamp the page and pull the deploy log. "What changed, and when" --
   law 4. Output: a deploy/config/flag list with times relative to the
   alert.
2. Blast radius query: errors and latency sliced by route, version, and
   zone. Output: three sentences of the form "affected / unaffected."
3. One failing request end to end: pick the worst trace id from the logs
   (R1 from 2.4) and read its tree. Output: the span that carries the
   symptom, with its self-time.
4. Resource pairing: RED from 3.1 against USE from 3.4. Output: victim or
   cause.
5. Write the handoff note: blast radius, shape, prime suspect, and the
   playbook that gets the next hour. Output: the incident timeline's first
   five entries.

The script fits in the ten-minute box and produces a defensible severity
call even if no root cause is found. "We do not know the cause, but we
know exactly who is affected and it correlates with the 09:07 deploy" is a
complete triage result and a legitimate trigger for rollback.

### 5.4 Alert hygiene as triage signal

Alerts themselves produce triage evidence when they fail:

- An alert that fired with no symptom behind it (false positive) still
  names an instrument worth tightening: the threshold or the query. Log
  it; do not tune it mid-incident.
- A symptom that reached users without an alert (missed detection) names a
  coverage hole; the fix belongs in the post-incident work as a new
  symptom alert, not as a scolding.
- Alerts that always fire together need one of them retired; a page storm
  is a triage tax paid on every incident, and correlated alerts are the
  most common source of the "everything is red" paralysis that section 6
  exists to cut through.
- Alert-to-symptom latency is a number: if the p95 alert fires twenty
  minutes after support's first complaint, the window is too wide, and
  widening awareness of that number is cheaper than another dashboard.

## 6. Dashboard patterns for triage

A triage dashboard is not a monitoring wall; it is a fixed set of panels
that answer the fixed set of triage questions, in the order the triage
loop asks them. The difference is visible under pressure: the wall makes
you search for a story, the pattern hands you one.

### 6.1 The four-panel triage dashboard

```text
+--------------------------------------------------------------+
|  PANEL 1: WHO IS AFFECTED        |  PANEL 2: WHAT IS BROKEN  |
|  - errors by route, version,     |  - error ratio by route   |
|    zone (5m)                     |  - p95/p99 by route       |
|  - traffic by route (5m)         |  - burn rate (3.5)        |
|  - top failing fingerprints      |  - availability vs SLO    |
|----------------------------------+---------------------------|
|  PANEL 3: WHAT IS SATURATED      |  PANEL 4: WHAT CHANGED    |
|  - pool in-use/waiters           |  - deploy markers         |
|  - queue depth/oldest-age        |  - config/flag changes    |
|  - CPU/memory/disk, throttling   |  - alert history window   |
|  - dependency saturation         |  - traffic anomaly markers|
+--------------------------------------------------------------+
```

Panel 1 answers blast radius. Panel 2 answers shape and severity. Panel 3
answers victim-or-cause. Panel 4 answers law 4. Together they are the
first five minutes of 5.3 as pixels, which is the point: the dashboard
exists so that the script's outputs are visible in one screen, not
scattered across six saved views.

### 6.2 Panel-to-question table

| Panel | Question | Widget | Refuses to answer |
| --- | --- | --- | --- |
| 1 | Who is affected, at what volume | Errors and rate by route, version, zone | Mechanism (why) |
| 2 | How broken, against which SLO | Ratio, percentiles, burn | Cause attribution |
| 3 | Is a resource the cause or the victim | Pool, queue, CPU, memory | Code-level cause |
| 4 | What changed and when | Annotations, change events | Whether the change is guilty |

The "refuses to answer" column is the discipline: a dashboard panel that
tries to answer a question from the wrong column produces the two
classic misreads -- cause attribution from percentiles ("the database is
the problem because its p95 rose") and mechanism hunting from annotations
("the deploy is the problem because it is on the graph"). Panels narrow;
they do not conclude. The concluding queries live in sections 2 through 5.

### 6.3 Dashboard anti-patterns

- The wall of graphs: forty panels, no grouping, no SLO line. Under
  pressure nobody can extract blast radius from it, so triage degrades to
  dashboard wandering (section 1's first anti-pattern).
- Per-service dashboards with private time ranges. Cross-service
  comparison requires a shared time axis; six dashboards with six
  defaults make correlation impossible exactly when it matters.
- Averages only. Every latency panel without a percentile is a place a
  tail regression will hide (3.3 example 1).
- Log-count-only health. "Errors per minute" as the sole health widget
  misses the silence class entirely: the job that never ran produces zero
  lines, which is health to a count widget (2.5 silence detector).
- Panels without annotations. A latency graph with no deploy markers
  invites coincidence-hunting in both directions: blaming the innocent
  deploy and exonerating the guilty one.
- The dashboard that only works during business hours: panels keyed to
  "last 1 hour" fail the Saturday morning page where the window needs to
  be "since the last deploy" -- which is what panel 4's markers are for.

### 6.4 Annotations and markers

Annotations are the cheapest high-value observability investment: every
deploy, config change, feature-flag change, schema migration, and
certificate renewal lands on the shared time axis, keyed by what, who,
and when.

The triage uses are concrete. Deploy markers turn "errors started around
09:00" into "errors started eight minutes after the 08:52 rollout of
v2026.3.7," which converts a correlation debate into an arithmetic check.
Config-change markers catch the class of incident that no code diff
explains -- the connection-limit change, the timeout in seconds instead
of milliseconds (case 13 in [rca-minis.md](../examples/rca-minis.md)).
Flag-change markers resolve the "behavior changed for everyone, nothing
deployed" family (case 8: the default flip).

Two rules keep annotations honest. First, they must be automatic: a
release pipeline that annotates, not an engineer who remembers. Second,
they must be reversible in time: the annotation carries enough to answer
"what exactly changed" -- version, diff link, actor -- six months later,
because the marker is only as useful as the post-incident review makes
it.
## 7. Sampling effects on diagnosis

Sampling keeps telemetry affordable and quietly breaks diagnosis. The
pipeline that looks healthy on the dashboard -- sampled spans, sampled
debug logs, five-minute aggregations -- answers capacity questions well
and incident questions badly, because incidents live precisely in the
rare, slow, and broken events that sampling drops first. This section
covers where sampling hides what triage needs, with worked numbers.

### 7.1 Head sampling and its biases

Head sampling decides at the span's start whether the trace is kept; the
decision cannot see the future, so it cannot see whether the request will
fail or be slow. With uniform 10% head sampling:

- Errors: at 0.2% error rate, 100,000 requests produce 200 failures. The
  sampler keeps about 20 of them. For a quieter route -- 5,000 requests
  per day, 10 failures -- the expected capture is 1, and the probability
  of capturing zero is 0.9 to the 10th, about 35%. A third of the days,
  that route's only failures leave no trace at all.
- Tail latency: p99 is the 1-in-100 event; at 10% sampling the kept set
  still contains it statistically, but at 1,000 requests per day the p99
  experience is 10 events, of which 1 is kept. Computing p99 from kept
  traces alone reorders a distribution built from a sample -- the numbers
  come out plausible and wrong, and the plausibility is what makes the
  mistake expensive.
- Bias toward the healthy: nothing in head sampling is biased per trace,
  but the kept population under-represents exactly the population triage
  cares about, because failures and timeouts are rare by definition.

The diagnostic consequence is a rule: with head sampling, absence of a
trace is not evidence of absence of a request. The walkthrough in 4.4
noted this at the payments span: "no server span" can mean "never
arrived" or "not sampled." Every triage conclusion drawn from a sampled
trace population must carry that caveat or it is a guess wearing a
certificate.

### 7.2 Tail sampling: rules, costs, and traps

Tail sampling decides at the trace's end, when the full shape is known.
The standard rule set serves triage well:

```text
keep if:
  status == error                          # every failure, always
  or duration > 2s                         # every slow request, always
  or route in {checkout, signup, login}    # critical paths, 100%
  or hash(user_id) % 100 < 1               # everyone else, 1%
  or (route starts_with "/v1/" and random() < 0.05)
```

Three traps live in that config.

Trap 1: rule order. Most implementations evaluate top to bottom and stop
at the first match. Put the cheap, high-signal rules first (errors,
critical routes); a catch-all percentage rule placed first silently
starves everything below it of quota.

Trap 2: threshold-induced blindness. `duration > 2s` keeps the 2.1 s
requests and drops the 1.5 s ones. A regression from 1.2 s to 1.6 s
doubling the miss population is invisible in kept traces, while the p95
metric screams. Metrics and traces must be read together, or the tail
rule becomes a blindfold with a budget.

Trap 3: quota starvation. Per-route quotas ("keep 100 slow traces per
minute") silently overflow under incident load: exactly when every trace
is interesting, the sampler keeps the first hundred and drops the rest.
Alert on sampler drop counts; a rising drop rate during an incident is
the sampler telling you which requests you are not going to see.

The cost side is real and worth stating to whoever asks why the collector
needs memory: tail sampling buffers whole traces, so a 10-second trace
with a thousand spans occupies the collector for ten seconds, and a
traffic spike multiplies the bill. Size the collector for the incident's
trace rate, not the average day's.

### 7.3 Sampling in the other signals

Logs. Sampling debug logs is fine; sampling warn and error logs destroys
the error taxonomy of 2.4 and the silence detector of 2.5. The subtler
damage is correlation: if an unsampled log line references a trace that
was sampled out, the join fails mid-investigation. Keep ids in logs even
when the trace is gone.

Metrics. Metrics are not sampled, but they are aggregated: a
one-minute window averages away the 2-second spike inside it. For
triage-critical series, keep both a mean and a max per window
(`max_over_time`), and prefer histogram aggregation over pre-averaged
gauge exports.

RUM and client telemetry. Browser and mobile telemetry is usually
sampled by session. A 1% RUM sample cannot say "no user in region X is
affected"; it can only say "none of the sampled ones are." Blast-radius
statements from RUM must be phrased with the sample size attached.

Queue consumers. Producer and consumer are sampled independently; a
kept producer trace with a dropped consumer trace is the normal case,
not a broken pipe. If the async boundary matters to triage (it did in
4.5), tail-keep both halves or keep consumer traces by message attribute
(queue name, job type), not by chance.

### 7.4 Making a sampled system diagnosable anyway

Five practices restore most of the lost diagnostic power at a fraction of
full retention:

- Keep all errors. The single highest-value rule, worth any collector
  cost: `status == error` at 100%.
- Deterministic sampling by key. Sample by hash of user_id, tenant, or
  request id instead of randomness: a marked user's whole session is then
  either fully traced or consistently not, which turns "can you reproduce
  it?" into "which bucket are you in?"
- Exemplars. Metric samples that carry trace ids convert the metrics
  question "which requests were slow" into the traces answer "here are
  five of them." If the store supports exemplars, wire them; it is the
  cheapest bridge between sections 3 and 4.
- Log the sampling decision. A span attribute saying `sampled=true/false`
  and a collector metric for drop counts make absence interpretable
  (7.1's rule becomes checkable rather than assumed).
- Keep both halves of async work. Consumer traces kept by message
  attribute, not chance; cron jobs and scheduled work always at 100%,
  because their volume is low and their silence is expensive (case 1 in
  [rca-minis.md](../examples/rca-minis.md)).

The closing arithmetic: full tracing at 1,000 rps with 40 spans per
request is 40,000 spans per second; the same system with errors-kept tail
sampling plus 1% head sampling retains perhaps 3% of that volume while
keeping every failure and every critical-path request. That trade is why
tail sampling exists, and why its three traps are worth memorizing.

## 8. Time synchronization pitfalls

Every cross-signal correlation in this file assumes producers agree about
time. They routinely do not: clocks drift, machines pause, formatters
apply local timezones, pipelines delay delivery, and formats lose
precision. Each failure has a characteristic tell, and each tell has
seduced an on-call engineer into a wrong blast radius.

### 8.1 Clock skew between producers

Skew between two hosts does not merely mislabel times; it reverses
causality. A client request that starts at 09:21:07.400 on an app server
whose clock is 400 ms slow reaches a database whose clock is correct, and
the database's log records the query at 09:21:07.900 -- apparently 500 ms
before the request began. Timeline assembled from logs: impossible; the
usual response is to discard the database evidence, which is exactly
backwards.

The auth variant is louder. Token validation with a 60-second leeway
meets a server whose clock is 90 seconds fast: every token is rejected
with "not valid before," users are logged out in waves, and the error
fingerprint looks like a broken identity provider. The clock case in
[rca-minis.md](../examples/rca-minis.md) (case 7) is this exact shape;
the discriminating check is one command:

```bash
# On every node that validates or mints tokens:
date -u +%s; curl -sI https://worldtimeapi.org/api/timezone/Etc/UTC \
  | grep -i date
# Compare the two integers; anything beyond +/-1 s is a finding.
```

The tell collection for skew, from cheapest to most decisive:

- Traces with negative gaps: a child span starting before its parent
  (section 4.6) is a two-host disagreement, quantified in milliseconds.
- Error bursts with time-of-day structure: failures clustered in waves
  matching token lifetimes (5, 15, 60 minutes) point at expiry logic
  meeting drift.
- NTP/chrony telemetry as a first-class metric: `chrony tracking`
  produces offset and stratum per node; an offset series is a five-minute
  dashboard panel that pays for itself the first time a VM pauses.
- The ratchet: drift after a suspend/resume or a hypervisor migration
  recovers only if the sync daemon runs; "the sync daemon died at
  Tuesday's maintenance and nobody noticed until Thursday's incident" is
  the modal origin story.

The standing defense: require sync on every producer, alert on offset
beyond one second, and treat inter-service time agreement as part of the
observability contract -- the propagation audit of 2.3 can carry a
timestamp check for free.

### 8.2 Timezone traps

The timezone failure family is quieter than skew: no clocks disagree,
but two producers disagree about which zone a printed time means, or a
schedule assumes a zone that the host does not use.

The logging variant: one service logs UTC (`2026-03-14T09:21:07Z`) and
its neighbor logs local time (`2026-03-14 10:21:07`, CET, no zone
suffix). A triage window set to "09:15 to 09:30" silently captures an
hour of nothing from the second service. The tell is data that never
appears in a window where an incident definitely happened. The defense is
boring and absolute: UTC everywhere in telemetry, zone handled only at
display.

The calendar variant: on DST switch days, "02:30" either never happens
or happens twice, and schedulers behave in one of four ways -- run late,
run twice, run never, or run at the wrong absolute time. A weekly report
that aggregates by local calendar date splits Sunday differently from a
report that aggregates by UTC date; the two reports disagree by exactly
one hour of events for one day in spring and autumn, every year, and
every year someone debugs the wrong one first. The worked check:

```text
Claim:   receipts between 02:00 and 03:00 local are missing on 2026-03-29
Check A: count receipts by UTC minute for 00:00-03:00 UTC that day
Check B: count receipts by local minute for 02:00-03:00 local
Result:  A is flat and normal; B has a hole. The receipts exist; the
         bucketing is local. The bug is in the report, not the payments
         flow.
```

The parsing variant: a date string without a zone (`03/04/2026`) is
March 4th to one library and April 3rd to another, and a migration that
reorders two events by a few hours in the wrong direction is invisible
until an audit asks why a refund predates its charge. Defensive parsing
accepts one canonical format, rejects the rest loudly, and stores UTC.

### 8.3 Delay and lag: when the data is late, not absent

Between the producer's clock and the analyst's query sits a pipeline:
shippers buffer, collectors batch, stores index. The result is ingest
lag -- the time between an event's ts and its queryability -- and it
manufactures two triage failures.

Failure one, the false all-clear: the error-rate widget reads the last
five minutes, but the last ninety seconds of events have not landed yet.
During a spike, the freshest data is missing exactly when it matters, and
the dashboard shows recovery that has not happened. Defense: plot ingest
lag next to every freshness-sensitive panel, and treat "the last two
minutes look clean" as unproven until lag is near zero.

Failure two, the window drop: aggregation over tumbling windows
("errors per 5-minute bucket") assigns late-arriving events to buckets
that have already been finalized, so the true count lands nowhere.
Retries of shipped batches make it worse by duplicating or reordering.
Defense: finalization delay on reports (close the bucket, wait one lag
period, then finalize), and dedup on event id at the store.

The queue flavor combines both: a consumer that falls behind emits
events whose ts is the work time but whose visibility is hours later; a
"no errors since 09:00" query at 09:30 is really "no errors that landed
by 09:30," and the backlog of unprocessed failures is invisible in both
directions. The queue oldest-age metric of section 3.4 exists precisely
to make that backlog visible before the lag makes it disappear.

### 8.4 Formats and precision

The last family is self-inflicted: producers emit times that cannot be
compared, sorted, or joined reliably.

- Units. `duration_ms: 5000` in one service and `timeout: 5` in the
  config of its dependency are the same number with different meanings;
  the seconds-versus-milliseconds mismatch is case 13 in
  [rca-minis.md](../examples/rca-minis.md) and has ended more weekend
  pages than any exotic bug. Units belong in field names.
- Epoch variants. Seconds, milliseconds, and microseconds all look like
  bare integers. `1770482467` is March 2026 in seconds and January 1970
  in milliseconds; a join between two such fields produces windows
  billions of times too wide and a "no matches" that reads as absence.
  Store one unit, state it in the field name, convert at the edge.
- Offset strings. ISO 8601 with offsets does not sort lexicographically:
  `2026-03-14T09:00:00+02:00` (which is 07:00 UTC) sorts after
  `2026-03-14T07:30:00Z` in string order but happened before it. Any
  string sort of mixed-offset timestamps produces a scrambled timeline.
  Normalize to UTC at ingest.
- Precision truncation. A producer that emits whole seconds makes
  intra-second ordering a coin toss; two events stamped 09:21:07 may have
  happened 900 ms apart, and "which came first" questions are
  unanswerable from logs alone. Sub-second precision on ts fields is not
  vanity; it is what makes timeline reconstruction possible.

The section's one-line summary: timestamps are claims, not facts. The
triage discipline is to normalize (UTC, one format, one unit), to measure
agreement (offset monitoring, negative-gap detection), to measure delay
(ingest lag as a metric), and to phrase every cross-service timeline
conclusion with the precision the data actually supports.
## 9. Log-noise reduction strategies

Noise is a triage tax paid per query: every useless line in the correlation
window costs attention, and attention is the incident's scarcest resource.
The goal is not less logging but higher signal density -- more meaning per
line -- achieved at the producer where possible and at query time only
under pressure.

### 9.1 The noise taxonomy

Seven classes account for almost all log noise. Each has a distinct fix,
and applying the wrong one (usually a query-time keyword filter) is how
real signal gets muted a month later.

| Noise class | Typical shape | Triage cost | Correct fix |
| --- | --- | --- | --- |
| Duplicates | Log-and-throw at three layers | Error counts inflated 3x | Log at one layer; attach context to the exception |
| Retry echoes | One attempt line per retry | Storms read as single failures | Log an `attempt` field; dedup on attempt > 1 |
| Health checks | INFO GET /health every 5 s | Floods the window; hides rate changes | Drop at producer or route to a side stream |
| Framework chatter | Pool stats, GC lines, scheduler ticks | Drowns application lines | Set chatty libraries to debug in prod config |
| Stack storms | Same exception, once per request | Fingerprints collapse into walls | Sample by fingerprint with a counter |
| Loop spam | Per-item success lines in a batch | The N+1 signature is buried | Log the aggregate; keep per-item at debug |
| Unanchored stacks | Multiline trace, no header line | Orphan lines, no correlation | Header-first pattern (2.2) |

The taxonomy doubles as an audit checklist: pull any ten minutes of
production logs and classify the top ten fingerprints by line count. In
most codebases, six or more of the ten are one of the classes above, and
each is a producer-side ticket, not a filter.

### 9.2 Fingerprinting and dedup

A fingerprint is a message with its variable parts normalized away:
numbers, ids, and quoted strings replaced by placeholders, so that ten
thousand stack storms collapse into one key with a count. Fingerprinting
is what makes the R2 taxonomy (2.4) robust to wording changes and volume.

```bash
# Normalize a raw stream into fingerprints with counts
jq -r '.msg
       | gsub("[0-9]+"; "N")
       | gsub("0x[0-9a-fA-F]+"; "H")
       | gsub("\"[^\"]*\""; "S")' svc-a.log \
  | sort | uniq -c | sort -rn | head -20
```

The dedup strategy that preserves everything triage needs:

- Keep, per fingerprint per minute: the first line (onset), the last line
  (currency), and the count. Three lines carry what ten thousand did.
- Keep every line for fingerprints below a volume floor; rare lines are
  exactly the ones dedup must never touch.
- Keep the count visible at query time: "pool_timeout x 1,400 in the
  window" is itself evidence, and a count that grows across windows is
  the acceleration signal of 2.5.

The fingerprint table is also the cheapest noise-reduction backlog:
whatever tops the count with no diagnostic value is the next producer
ticket. Two release cycles of that loop, ten minutes each, typically cut
incident-window noise by an order of magnitude without losing a single
useful line.

### 9.3 Producer hygiene versus query-time filtering

The producer is where noise fixes belong, for three reasons: the fix
survives tooling changes, the fix applies to every consumer of the stream
(metrics derived from logs, alerts, archives), and the fix is reviewable
in code. Producer hygiene, in order of value:

- Level hygiene: the drift table of 2.1 applied deliberately; chatty
  libraries pinned to debug per-environment; health checks to a side
  stream or dropped.
- Rate-limited repeats: identical events within a suppress window emit
  once, with `suppressed=N` attached. The count survives; the flood does
  not.
- Structure over prose: a field beats an adjective. `error.kind` with a
  closed vocabulary outperforms any keyword filter built on message text,
  because message text rots and kinds do not.
- Header-first stacks: correlation fields on the event line, stack below,
  shipper configured to keep the pair together (2.2).

Query-time filtering is the patch for when the producer cannot be changed
tonight. It is legitimate during an incident, with two rules. First,
narrow filters beat broad ones: filter on `error.kind == "x"` and
`request_id == y`, never on free text like `grep -v healthcheck`, because
free-text excludes catch innocent lines silently. Second, the rot rule:
any query-time filter that survives two incidents becomes a producer
ticket, because a filter nobody revisits is how a new real fingerprint
gets swallowed by an old exclusion and the silence detector of 2.5 stops
seeing the thing it exists to see.

### 9.4 The do-not-touch list

Some lines must never be silenced, no matter how repetitive, because each
class is a triage instrument:

- Error boundaries and their first occurrence per fingerprint. The onset
  line is the deploy-correlation anchor (R3 in 2.4); suppress the repeats,
  never the first.
- Retry and attempt markers. They are the difference between "the
  dependency failed" and "we called it four times" (4.4), and muting them
  is how retry storms stay invisible until the dependency falls over.
- Queue, DLQ, and job lifecycle lines. The silence detector of 2.5 and
  the late-job family in [rca-minis.md](../examples/rca-minis.md) live on
  these; a queue consumer that logs quietly and dies quietly is
  indistinguishable from one that never ran.
- Auth failures and permission denials. The "expected noise" judgment --
  401s from scanners, expired tokens from stale tabs -- is exactly how
  the real intrusion or the clock-skew wave (8.1) hides. Aggregate them
  by fingerprint; do not drop them.
- Anything feeding an alert or an SLO. A filter upstream of a derived
  metric silently redefines the metric; when the alert stops firing,
  nothing will point at the filter.

The incident discipline: narrow the query, not the stream. Suppression
config changes during an incident are written into the timeline and
reviewed in the post-incident work, because a stream silenced under
pressure and forgotten is a blind spot installed at the worst possible
moment.

## 10. Closing decision tables

The tables in this section compress sections 1 through 9 into first-move
decisions. They are written to be consulted mid-incident, one row at a
time; each row names the section that earns the answer. When a row's
first move produces no narrowing inside the ten-minute box, move down the
row -- the order within each table is the discrimination order, cheapest
and most decisive first.

### 10.1 Symptom to first signal

| Symptom | First move | If that narrows | If it does not |
| --- | --- | --- | --- |
| 5xx spike | R2 taxonomy (2.4): kind by route by version | Slice worst row by version (3.1 Q4); suspect the deploy | Trace one failing request (4.1) |
| Tail latency | p95 by route (3.1 Q3) | p95 by instance (3.2); one bad node is common | Critical path of one slow trace (4.2) |
| Everything down | Blast radius first: rate by route and zone (3.1 Q1) | Compare against deploy markers (6.4) | Synthetic by region; DNS and edge checks |
| Intermittent, rare | Keep-every-error tail rule check (7.2) | Fingerprint volume of the rare kind (2.5) | Deterministic sampling on a marked user (7.4) |
| Wrong data, no errors | Write-path logs for one known-bad row (2.4 R4) | Writer version and route | Database state and audit trail |
| Job or cron silent | Scheduler logs for the expected window (2.5 silence) | Queue and DLQ depth for its stream | The cron case pattern (rca-minis case 1) |
| Lagging consumers | Queue oldest-age (3.4) | Consumer rate vs producer rate | Consumer trace: wait vs apply (4.5) |
| Handshakes failing | Chain check from a non-browser client | Renewal job logs | Certificate case pattern (rca-minis case 15) |

### 10.2 The first-query card

| Triage question | Canonical query | Home section |
| --- | --- | --- |
| Who is affected? | Errors and rate grouped by route, version, zone | 3.1, 3.2 |
| What changed recently? | Deploy, config, and flag annotations against onset time | 6.4, 5.1 |
| What is the mechanism? | Error taxonomy by kind: R2 pipeline | 2.4 |
| When did it start? | First occurrence per fingerprint: R3 pipeline | 2.4, 2.5 |
| Is the tail slow? | histogram_quantile over aggregated buckets | 3.1, 3.3 |
| Is a resource the cause or victim? | RED against USE pairing | 3.4 |
| Is the backlog growing? | queue_depth and queue_oldest_message_seconds | 3.4 |
| What is missing that should exist? | Silence detector over expected lifecycle lines | 2.5 |
| How do I join two services? | trace_id in logs; message_id across async hops | 2.3, 4.5 |
| Can I trust this absence? | Sampled flag and collector drop metrics | 7.1, 7.2 |

### 10.3 Which correlation key, by transport

| Transport | Propagate | Breaks when | Five-minute check |
| --- | --- | --- | --- |
| HTTP to HTTP | trace_id in headers; request_id per hop | Proxy strips unknown headers | Canary curl (2.3) |
| gRPC | Metadata key for trace context | Interceptor order drops metadata | One call through each interceptor chain |
| Message queue | trace context plus message_id in headers | Consumer mints a fresh trace | Publish one marked message; read both logs |
| Cron or scheduled | Mint trace_id and job_id at fire time | Nothing inherited; nobody minted | Grep one run window for the job_id |
| Webhook callback | Map provider id to your trace_id at request time | Mapping never stored | Replay a sandbox callback; follow the join |
| Client or RUM | Session id and trace id on first server hop | Frontend SDK not configured | One marked session end to end |

A transport missing from this table is a boundary nobody has audited; the
propagation audit of 2.3 extends to it before the next incident, not
during.
### 10.4 When signals disagree

Signals disagree constantly, and the disagreement is data: it narrows the
hypothesis space faster than either signal alone. The table below covers
the eight disagreements that recur, the interpretation that fits each, and
the move that decides.

| Disagreement | What it usually means | The deciding move |
| --- | --- | --- |
| Metrics show errors, logs show none | Level drift (2.1) or the errors landed in a different service's stream | Level-distribution query (Rule B); widen the service list |
| Logs show errors, metrics show none | Metric lost a label at aggregation, or volume is too small to move a ratio | Read numerator and denominator separately (3.1 Q2) |
| Trace shows a slow span, peer reports fast | Clock skew between the two hosts (8.1), or client-side wait misattributed | Check for negative gaps; compare both spans' walls |
| p95 is fine, users still complain | The tail lives in a segment the aggregate hides (3.2), or the RUM sample misses it (7.3) | Slice by instance and zone; re-read the RUM sample size |
| Alert fired, dashboard is green | Ingest lag manufactured an all-clear (8.3) or the alert query drifted | Plot ingest lag; re-run the alert query by hand |
| Queue depth is zero, consumers idle | The producer stopped producing: a silence, not a drain | Silence detector over producer lifecycle lines (2.5) |
| Every panel is red, service is fine | Correlated alerts from one root cause (5.4) | Mute the dependents, keep the symptom alert; check deploy markers |
| Trace count stable, error metrics climbing | Tail-keep rule is saturating its quota (7.2 trap 3) | Read the sampler drop counter; re-weight the rules |

The meta-rule behind the table: when two signals disagree, suspect the
plumbing before the world -- sampling, lag, labels, and clocks explain
more contradictions than any exotic bug. Only after the plumbing checks
out should the disagreement be read as a genuine physical fact, such as
"metrics say the tier is fine, logs say one instance is on fire," which is
itself a finding (an aggregation boundary was hiding it).

### 10.5 The triage-to-diagnosis boundary

Triage ends when three outputs exist and are written down, not when a
root cause is known:

| Triage output | Format | Feeds into |
| --- | --- | --- |
| Blast radius | Affected and unaffected lists: routes, versions, zones, users | Severity call; rollback decision |
| Onset and shape | First-occurrence timestamps against the change log | Hypothesis ranking (law 4) |
| Mechanism fingerprint | The dominant error kind, its route, its target | The playbook or reproduction recipe |

The handoff checklist, in one breath: reproduction recipe chosen
([playbooks.md](playbooks.md) P1 through P4 or the workflow card), evidence
record frozen before anything changes (the evidence checklist in
[debug-checklists.md](../checklists/debug-checklists.md)), and the triage
notes pasted into the incident timeline. Diagnosis then proceeds under the
laws and rules; if diagnosis stalls, the FAQ's stalled-session index
([debug-faq.md](../faq/debug-faq.md), sections 1 through 5) is the
recovery manual.

## 11. Building the triage reflex: drills

Triage skill decays without rehearsal, and rehearsal needs neither an
incident nor a lab build: each drill below runs against ordinary
production telemetry in minutes. Every drill has a time box and a pass
criterion, because a drill without a pass criterion is a tour.

Drill 1, the RED read (weekly, 10 minutes). Open the triage dashboard,
read panels 1 and 2 only, and say out loud: which route is the worst, by
which measure, and did it change since last week. Pass: the statement is
specific enough that a second engineer could verify it from the same
panels without clarification.

Drill 2, the propagation audit (quarterly, 30 minutes). Run the canary
recipe of 2.3 across every transport in the system, including one queue
and one scheduled job. Pass: every hop reports the same trace_id, and the
consumer logs carry message_id on both sides. Every empty trace_id is a
ticket filed the same day.

Drill 3, the sampled day (monthly, 20 minutes). Export one day of traces
to a scratch store, delete 90% at random except all errors, and triage a
synthetic latency regression from the remainder using sections 4 and 7.
Pass: the missing spans are noticed and their absence is correctly
attributed to sampling, not to the network.

Drill 4, the noise diet (monthly, 15 minutes). Pull ten minutes of
production logs, classify the top ten fingerprints against the 9.1
taxonomy, and file one producer ticket for the worst offender. Pass: the
ticket names the fix class from the table, not a filter.

Drill 5, the skew hunt (quarterly, 20 minutes). In staging, set one
node's clock 90 seconds fast, then find it using only telemetry: the
negative gaps of 4.6, the token-rejection fingerprint of 8.1, and the
offset check of 8.1's snippet. Pass: the skewed node is named in under
twenty minutes without shelling into it first.

Drill 6, the alert replay (after every incident, 15 minutes). Take the
previous incident's page, and re-run the mapping table of 5.2 from a
cold start, recording which first query discriminated and which wasted a
step. Pass: one row of the mapping table is amended, or one row is
confirmed. A mapping table that never changes is not being used.

Drill 7, the silence drill (quarterly, 15 minutes). Disable one cron job
in staging -- without removing its logs -- and start a timer when you
would first notice from telemetry alone. Pass: the silence detector of
2.5 names the missing lifecycle line within one expected interval, and
the alerting gap, if any, becomes a ticket.

The drills share one design principle: each rehearses a reflex that
decays -- reading aggregates skeptically, distrusting absence, hunting
silence, pairing signals -- rather than a command sequence, because
commands change between stacks and the reflex does not.

## 12. Cross-references and reading order

This file is the telemetry layer; the rest of the skill carries the
investigation forward. The pointers below name what to read when, so that
triage hands off rather than duplicates.

- [debugging-laws.md](../laws/debugging-laws.md): the fifteen laws.
  During triage, law 2 (evidence beats intuition), law 4 (the most recent
  change is the prime suspect), and law 14 (log-first) are the ones that
  pay rent hourly.
- [debug-rule-catalog.md](../rules/debug-rule-catalog.md): band 4,
  R-DBG-11 to R-DBG-20, is the evidence-collection contract this file
  operationalizes; band 5 is what diagnosis inherits from triage.
- [playbooks.md](playbooks.md): when triage names one of the four
  expensive classes -- flaky test, memory leak, race condition, slow
  query -- the playbook owns the next hour.
- [debug-checklists.md](../checklists/debug-checklists.md): the triage
  worksheet (its section 2) is the printable form of this file's section
  1; the evidence worksheet is what diagnosis fills in from triage
  outputs.
- [rca-case-studies.md](../examples/rca-case-studies.md): eleven full
  investigations; read the one closest to the current shape after
  triage, in triage-pass mode, for hypotheses and experiments.
- [rca-minis.md](../examples/rca-minis.md): twenty-four rapid cases in
  the same telemetry-first format; the case index at the bottom maps
  symptom classes to case numbers.
- [failure-case-library-part-01.md](../examples/failure-case-library-part-01.md)
  through part 04: three hundred nine symptom-cause-detection-prevention
  entries; search by symptom string when the fingerprint vocabulary of
  2.4 finds no match in this file's tables.
- [environment-debugging-workflows.md](../workflows/environment-debugging-workflows.md):
  when the blast radius is one environment (a browser, a handset, a CI
  runner), the per-environment evidence map owns the instrument choice.
- [debug-faq.md](../faq/debug-faq.md): the stalled-session recovery
  manual; sections 2 and 9 answer the two most common triage stalls,
  "evidence is noise" and "no evidence found."

Reading order by time available: one minute, the one-page card in
section 13; ten minutes, section 1 plus the mapping table of 5.2; one
hour, sections 2 through 5 in full; an onboarding afternoon, this file
end to end followed by the drills of section 11 scheduled into the
calendar.

## 13. The one-page triage card

The card compresses the whole file into something printable. It is the
answer to "what do I do in the first ten minutes," and it works because
every line on it has a section behind it that says how and why.

```text
TRIAGE CARD  --  collestor-debug / observability-triage-depth

0. WRITE DOWN
   time of page, alert name, one-sentence symptom

1. WHAT CHANGED?  (law 4)
   deploys / config / flags / certs in the last 60 min
   -> onset within minutes of a change: that change is the prime suspect

2. BLAST RADIUS  (3.1, 3.2)
   errors and rate by route, version, zone
   -> say "affected: X / unaffected: Y" before anything else

3. MECHANISM  (2.4)
   error taxonomy: kind by route by version (jq R2)
   first occurrence of the top kind (jq R3) against the change log

4. PAIR RED WITH USE  (3.4)
   rate / errors / p95 against pool, queue, cpu, memory
   -> saturated resource = cause candidate; idle resources = look
      sideways at dependencies

5. ONE TRACE, END TO END  (4.1, 4.2)
   pick the worst trace id from the logs; read self-times
   -> the story is self-time, not duration; check for negative gaps
      (clock skew, 8.1) and missing spans (sampling, 7.1)

6. TRUST CHECKS  (7, 8)
   sampled? lag? units? timezones?  -- plumbing before world

7. HANDOFF  (10.5)
   blast radius + onset + fingerprint + playbook
   -> triage ends here even without a root cause

NEVER: change levels, tune alerts, or add filters mid-incident
ALWAYS: record observed values, not interpretations
```

Usage notes for the card. Step 2 comes before step 3 deliberately: a
precise blast radius bounds the damage and frequently reveals the
mechanism by itself ("only v2026.3.7 errors" is both scope and suspect).
Step 6 is on the card because plumbing failures -- sampling, lag, skew,
units -- are the most common source of contradictory evidence, and
checking them costs minutes while not checking them costs hours.

The card is also the review instrument: after an incident, walk the card
against the timeline and mark the step that was skipped. The skipped step
is the improvement backlog, and it is usually the same one across
incidents until it is drilled (section 11) into reflex.

One closing caution that belongs to every section of this file: triage
instruments narrow the world; they do not explain it. The moment the
card produces a suspect and a playbook, stop reading dashboards and start
the reproduction -- the fastest way to finish an incident is to leave
triage as soon as triage has done its job.
## 14. Appendix A: log-format cookbook

The recipes of section 2 assumed JSON lines. Real estates are messier:
logfmt, plain text, and multiline stacks all appear, often in the same
incident. This appendix converts each format into the same two shapes
triage actually needs -- the taxonomy table (R2) and the first-occurrence
query (R3) -- so the section 2 discipline survives any producer.

Format 1, logfmt (space-separated key=value pairs):

```text
ts=2026-03-14T09:21:07.412Z level=error svc=checkout-api route=POST_/v1/checkout
  err=upstream_timeout target=payments-adapter dur_ms=2043 req=req_01HTX9K2M4
```

```bash
# Taxonomy from logfmt, using awk for field extraction
awk '$0 ~ /level=error/ {
  for (i = 1; i <= NF; i++) {
    if ($i ~ /^err=/)  e = substr($i, 5)
    if ($i ~ /^route=/) r = substr($i, 7)
  }
  print e "\t" r
}' app.log | sort | uniq -c | sort -rn | head
```

Format 2, plain text with stable prefixes:

```text
2026-03-14 09:21:07.412 ERROR [checkout-api] [req_01HTX9K2M4]
  upstream_timeout payments-adapter 2043ms POST /v1/checkout
```

```bash
# Same taxonomy shape, by regex extraction
grep ' ERROR ' app.log \
  | sed -E 's/.*ERROR \[[^]]+\] \[([^]]+)\].* ([a-z_]+) [^ ]+ [0-9]+ms (P.*)/\1\t\2\t\3/' \
  | awk -F'\t' '{print $2}' | sort | uniq -c | sort -rn
```

The regex rot warning from 9.3 applies double here: a plain-text parser
is a filter with a hypothesis about the format baked in. Pin it with a
fixture log file and a test, or the next wording change silently empties
the table.

Format 3, multiline stacks. The header-first producer pattern (2.2)
makes these joinable at query time; if the producer predates the pattern,
reassemble at ship time:

```bash
# Join continuation lines (indented) onto their header line
awk '/^[0-9]{4}-/ {if (buf) print buf; buf = $0; next}
     {buf = buf " | " $0}
     END {if (buf) print buf}' app.log > app.flattened.log
```

Format 4, CSV exports from managed platforms: convert once at ingest
into the section 2.2 field set. The conversion is the moment to fix units
(`duration_ms`), zones (UTC), and level vocabularies -- three fixes that
cost an afternoon and save the next three incidents.

The appendix closes with the portability claim this file stands behind:
every triage move in sections 1 through 10 needs exactly three
capabilities from a log store -- filter by field, group and count, sort
by time. Any system that offers those three can run the whole playbook;
anything it lacks belongs on the readiness list of section 17.

## 15. Appendix B: metric query translation notes

The pseudo-PromQL of section 3 translates to any store that kept its
aggregates honest. The table maps each shape; the notes below it carry
the traps that differ per backend.

| Section 3 shape | Warehouse SQL equivalent | Watch for |
| --- | --- | --- |
| `sum by (route) (rate(x[5m]))` | count per route where ts > now() - 5 min, divided by 300 | Exclusive windows; series gaps |
| `error / total` ratio | two counts, ratio computed after grouping | Dividing before grouping hides zero-total routes |
| `histogram_quantile(0.95, ...)` | percentile over pre-bucketed counts, interpolated | Bucket resolution (3.3 example 3) |
| `max_over_time(g[5m])` | max over the window | Mean-only exports cannot be recovered |
| `changes(deploy[1h])` | change events joined on time | Annotation source must be complete |

Three backend notes. First, `increase()` versus `rate()`: rate is per
second and survives counter resets; increase over long windows
undercounts across resets and should be computed as rate times seconds.
Second, pre-averaged exports (a gauge already averaged at the agent)
cannot be re-aggregated honestly upstream: sum of means is not a mean of
sums. Third, cardinality: `sum by (route, version, zone)` explodes on
stores that precompute combinations; agree the triage label set
(route, version, zone, status class) in advance and reject exporters
that emit user-id-level series, because the fix for cardinality is at
ingest, never at query time.

## 16. Appendix C: percentile arithmetic worksheet

Three worked problems; each is the arithmetic that sections 3.3 and 10.4
assume under pressure. Work them once on paper and the dashboard
arguments afterward become short.

Problem 1: twenty requests, durations in ms: eighteen at 100, one at 900,
one at 8,000. Mean = (18 x 100 + 900 + 8,000) / 20 = (1,800 + 8,900) / 20
= 535 ms. Nearest-rank p50: rank 10.5 -> the 11th of 20 sorted values ->
100 ms. Nearest-rank p95: rank 19 -> 8,000 ms. The mean is 5.35x the
median and 1/15th of the tail; any alert threshold set between the two
numbers tells a different story depending on which statistic feeds it.

Problem 2: cumulative histogram counts out of 1,000 requests: 0.1 s ->
400, 0.25 s -> 700, 0.5 s -> 900, 1.0 s -> 970, 2.5 s -> 990, 5 s -> 998.
p90 rank = 900: exactly at the 0.5 s boundary, report 0.5 s. p99 rank =
990: exactly at the 2.5 s boundary, report 2.5 s. Note both answers are
bucket edges -- with 1,000 samples and these buckets, p90 and p99 are
only known to lie within their buckets, and the interpolated values
(0.5 s, 2.5 s) are conventions, not measurements.

Problem 3: SLO 99.5% over 30 days; budget ratio 0.5%; six hours were
served at 0.8% errors. Burn factor = 0.8 / 0.5 = 1.6x. Budget consumed =
1.6 x (6 / 720) = 1.33% of the monthly budget. Triage reading: no page
burn threshold crossed (1.6x < 14.4x), but the state is unhealthy if
sustained -- at 1.6x continuously, the budget lasts 720 / 1.6 = 450
hours, under the 720-hour month. This is the slow-burn shape of 3.5: the
number that only a scheduled review catches.

## 17. Appendix D: telemetry readiness checklist

Triage speed is set before the incident, by decisions that are invisible
until the page. Twelve checks, each binary, each with the section that
justifies it. Run the list quarterly and after any re-platforming.

| # | Check | Why it matters | Ref |
| --- | --- | --- | --- |
| 1 | Every service logs a version field | Blast radius by build | 2.2 |
| 2 | ts is UTC, ms precision, one format | Cross-service joins | 8.4 |
| 3 | trace_id propagates on every transport | The audit of 2.3 is green | 2.3 |
| 4 | message_id logged on both queue sides | Async joins survive fresh traces | 2.3, 4.5 |
| 5 | error.kind closed vocabulary in place | Taxonomies beat keywords | 2.2, 9.2 |
| 6 | Tail rule keeps all errors at 100% | Absence becomes interpretable | 7.2, 7.4 |
| 7 | Sampler drop counter is a metric | Quota starvation is visible | 7.2 |
| 8 | Ingest lag is a plotted metric | False all-clears detected | 8.3 |
| 9 | Clock offset per node is monitored | Skew waves caught in minutes | 8.1 |
| 10 | Deploys, config, flags auto-annotate | Law 4 needs evidence, not memory | 6.4 |
| 11 | Jobs and queues have silence detectors | Absence is visible as absence | 2.5 |
| 12 | The triage card is printed and drilled | The reflex exists without the file | 13, 11 |

A failed check is a ticket with the section reference attached, and the
post-incident review adds any check that failed live during the incident.
Readiness work is unglamorous and it is the whole difference between a
ten-minute triage and a two-hour one; the file's sections say how to
read signals, and this list is what guarantees the signals will be there
to read.
## 18. Appendix E: quick-reference tables

Four condensed references for the wall or the wiki. Each row carries its
home section, because a cheat sheet that cannot be checked against its
reasoning becomes folklore within a quarter.

E.1, what each signal is strongest and weakest at:

| Signal | Answers best | Answers worst | It lies via |
| --- | --- | --- | --- |
| Structured logs | Mechanism, in its own words | Aggregate shape | Duplication, level drift, missing ids |
| Metrics | Blast radius, trend, saturation | Cause, mechanism | Averages, bucket resolution, stale series |
| Traces | Order, dependency, critical path | Anything about unsampled events | Sampling, propagation breaks, skew |
| Alerts | That a threshold crossed | Everything else | Stale queries, correlated storms |
| Dashboards | The four triage questions, fast | Attribution | The wall-of-graphs effect |

E.2, field-name conventions that keep the taxonomy portable:

| Convention | Rule | Why |
| --- | --- | --- |
| duration_ms | Units live in the name, always | 8.4's unit traps |
| error.kind | Closed vocabulary, lowercase snake | Counting survives rewording |
| user_ref | Reference, never the identifier itself | PII stays out of telemetry |
| attempt | Integer, present on every retry-capable call | Storms stay visible |
| ts | UTC, milliseconds, Z suffix | Joins do not need conversion |
| version | Build identifier, not a tag alias | Rollback decisions need builds |

E.3, the alert threshold workbook. Availability SLO over 30 days, budget
ratio B; page thresholds pair a long window with a short one so that
spikes page and smolders also page:

| Burn pair | Errors observed | Meaning | Budget lifetime at that burn |
| --- | --- | --- | --- |
| 1h and 5m, both above 14.4x | 1.44% of B x 100 sustained | Page now | 720 / 14.4 = 50 h if sustained |
| 6h and 30m, both above 6x | 0.6% of B x 100 sustained | Page today | 720 / 6 = 120 h if sustained |
| 3d above 1x | Error rate equals budget rate | Ticket this week | Budget exactly consumed over the month |
| 5m above 43.2x only | Short hard spike | Page, then verify blast radius | 720 / 43.2 = about 16.7 h if it stuck |

The worked check for any new threshold: state the SLO, convert the burn
factor to an error percentage, and write down how long the budget lasts
if the threshold fires and stays. A threshold whose answer is "nobody
knows" is not a threshold yet.

E.4, sampling configuration templates, in the same pseudo-config as 7.2:

```text
# Baseline web service: errors and critical paths always kept
keep if status == error
keep if duration > p95_target * 2
keep if route in {checkout, login, signup}
keep if hash(user_id) % 100 == 0        # deterministic 1%
keep otherwise at rate 0.02

# Queue consumer: keep by message attribute, never by chance
keep if attribute("queue") in {payments, fulfillment}
keep if attempt > 1                     # redeliveries are incidents
keep if duration > 30s

# Scheduled work: everything, always -- low volume, high silence cost
keep all
```

E.5, cost triage. Telemetry has a bill, and the triage answer to "what
can we cut" is a ranking, not a shrug: cut high-volume low-signal first
(debug logs of healthy paths, per-item loop lines, duplicate-layer
logging), never cut error retention, silence detectors, or version
fields. A cost reduction that removes the evidence an incident needs has
a negative return on the first page after it.

## 19. Glossary

Terms as used in this file, one line each; where a term has a fuller
treatment elsewhere in the skill, the section carries it.

| Term | Meaning in this file |
| --- | --- |
| Blast radius | The set of routes, versions, zones, and users a failure reaches; section 1 |
| Burn factor | Observed error ratio divided by budget ratio; section 3.5 |
| Correlation id | Any identifier that joins events across services; section 2.3 |
| Critical path | The chain of dependent spans that determines total duration; section 4.2 |
| Exemplar | A metric sample carrying a trace id, linking what to why; section 7.4 |
| Fingerprint | A message normalized to its variable parts, for counting; section 9.2 |
| Head sampling | Keep/drop decided at trace start, blind to outcome; section 7.1 |
| Ingest lag | Time between event ts and queryability; section 8.3 |
| N+1 | One parent query plus one child query per item; section 4.3 |
| Onset | First occurrence timestamp of a fingerprint; sections 2.4, 2.5 |
| RED | Rate, Errors, Duration -- the service-level triage trio; section 3.1 |
| Self-time | Span duration minus time covered by its children; section 4.1 |
| Silence detector | A query for expected-but-absent lines; section 2.5 |
| Symptom alert | Pages on user-visible failure, not on suspected causes; section 5.1 |
| Tail sampling | Keep/drop decided at trace end with full knowledge; section 7.2 |
| USE | Utilization, Saturation, Errors -- the resource-level trio; section 3.4 |
| Clock skew | Disagreement between producer clocks; section 8.1 |

## 20. Closing note

The through-line of this file is that telemetry answers triage questions
only when read skeptically and in order: blast radius before mechanism,
presence before absence, self-time before duration, plumbing before
world, values before interpretations. Every technique here -- the RED
drill, the taxonomy pipeline, the critical path, the mapping table, the
sampling arithmetic, the time-sync tells -- exists to make one of those
orderings mechanical. When a section and an incident disagree, the
incident wins; write down which section and why, and the file improves
by exactly one line that the next on-call will need.
## 21. Index of queries and recipes

Every named query and recipe in this file, in one table, for the moment
mid-incident when the question is "which one was the pool query again."
Section references are anchors into the sections above.

| Name | What it answers | Where |
| --- | --- | --- |
| Level distribution | Detect level drift before trusting "no errors" | 2.1 |
| R1 trace lookup | All lines of one trace, ordered | 2.4 |
| R2 taxonomy | Kind by route by version in a window | 2.4 |
| R2 in SQL | The taxonomy shape for warehouses | 2.4 |
| R3 first occurrence | Onset per fingerprint, against deploys | 2.4 |
| R4 request story | Every line of one request id | 2.4 |
| R5 before/after delta | Error kinds across a deploy boundary | 2.4 |
| R6 durations from logs | p50, p95, max when metrics are missing | 2.4 |
| Propagation audit | Find broken correlation hops per transport | 2.3 |
| Fingerprint counter | Noise map for the dedup backlog | 9.2 |
| Q1 total rate | Is traffic itself the anomaly | 3.1 |
| Q2 error ratio | Where the errors live, numerator and denominator | 3.1 |
| Q3 p95 by route | Who is slow at the tail | 3.1 |
| Q4 version slice | The deploy-correlation query | 3.1 |
| Instance top-k | The one-bad-node hunt | 3.2 |
| Zone error ratio | The partial-outage scope check | 3.2 |
| USE family | Saturation pairing against RED | 3.4 |
| Burn-rate windows | Page versus ticket, with budget math | 3.5 |
| Bucket interpolation | What a histogram quantile really knows | 3.3 |
| Logfmt awk taxonomy | R2 for logfmt producers | 14 |
| Plain-text regex taxonomy | R2 for unparsed producers | 14 |
| Stack flattener | Join multiline stacks at ship time | 14 |
| Clock agreement check | Two-host time comparison in seconds | 8.1 |
| DST bucketing check | Local-versus-UTC report holes | 8.2 |
| Sampling keep templates | Tail-sampling rules that stay diagnosable | 18 E.4 |
| Threshold workbook | Convert any new alert into budget lifetime | 18 E.3 |
