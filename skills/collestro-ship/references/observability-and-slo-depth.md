# Observability and SLO Depth

Deep reference for the `collestro-ship` skill: what observability signals exist, what question
each one answers, how to write logs that can actually be queried, how to design service level
objectives and the error budget policy around them, how to write alerts that page only for real
problems, how to build dashboards that pass the three-second test, how to debug from a trace,
how to write a runbook an on-call engineer can follow at 3 a.m., and how to keep the whole
observability bill from quietly doubling every year.

This file is the depth layer. It does not restate the normative rules or the step-by-step
workflows; it explains the reasoning behind them and shows filled examples:

- Monitoring and alerting rules R-SHP-37 to R-SHP-44 (normative obligations): [rules/release-rule-catalog.md](../rules/release-rule-catalog.md), section 5
- Structured logs as a control card (PR-035): [production-readiness-controls-part-03.md](production-readiness-controls-part-03.md)
- Canary rollout with automated rollback criteria (workflow 4) and incident response first hour (workflow 8): [../workflows/deployment-workflows.md](../workflows/deployment-workflows.md)
- Short incident runbooks (error spike, database saturation, payment provider outage): [reference-appendices-part-05.md](reference-appendices-part-05.md), Appendix J
- Ten worked incident postmortems, many of them detection failures: [../examples/incident-postmortem-library.md](../examples/incident-postmortem-library.md)
- Metric formulas this file builds on (Apdex F-16, availability F-17, alert precision F-20, p95 F-24, error budget F-25): [reference-appendices-part-01.md](reference-appendices-part-01.md), Appendix A
- Tool-level source research (Prometheus, Grafana, Sentry, OpenTelemetry Collector): [../sources/devops-repos.md](../sources/devops-repos.md)
- Quick answers, including go/no-go checklist content (Q01) and monitoring Q&A (section 5): [../faq/ship-faq.md](../faq/ship-faq.md)

All systems, services, numbers, and names in the examples are fictional teaching composites.
Query syntax is shown in a generic PromQL-like style; translate to your own backend.

## Table of contents

- [1. Scope, audience, and how this reference connects to the skill](#1-scope-audience-and-how-this-reference-connects-to-the-skill)
- [2. The observability taxonomy: four signals and what each answers](#2-the-observability-taxonomy-four-signals-and-what-each-answers)
- [3. Structured logging conventions](#3-structured-logging-conventions)
- [4. The RED method in depth](#4-the-red-method-in-depth)
- [5. The USE method in depth](#5-the-use-method-in-depth)
- [6. SLO design: SLIs, windows, targets, and the error budget policy](#6-slo-design-slis-windows-targets-and-the-error-budget-policy)
- [7. Alert design: symptoms, causes, burn rates, and routing](#7-alert-design-symptoms-causes-burn-rates-and-routing)
- [8. Dashboard design and the three-second test](#8-dashboard-design-and-the-three-second-test)
- [9. Trace-based debugging: a full walkthrough](#9-trace-based-debugging-a-full-walkthrough)
- [10. The on-call runbook: template and filled example](#10-the-on-call-runbook-template-and-filled-example)
- [11. Observability cost control: cardinality, sampling, retention](#11-observability-cost-control-cardinality-sampling-retention)
- [12. Supplements: logging across clients, jobs, and the frontend](#12-supplements-logging-across-clients-jobs-and-the-frontend)
- [13. More alert rules and the alert review checklist](#13-more-alert-rules-and-the-alert-review-checklist)
- [14. A filled dashboard definition and a second trace walkthrough](#14-a-filled-dashboard-definition-and-a-second-trace-walkthrough)
- [15. A cost case study and the SLO review meeting agenda](#15-a-cost-case-study-and-the-slo-review-meeting-agenda)
- [16. Cross-references and adoption checklist](#16-cross-references-and-adoption-checklist)
- [17. Worked numbers: burn-rate drills and budget arithmetic](#17-worked-numbers-burn-rate-drills-and-budget-arithmetic)
- [18. Instrumentation walkthrough: wiring one service end to end](#18-instrumentation-walkthrough-wiring-one-service-end-to-end)

## 1. Scope, audience, and how this reference connects to the skill

Read this file when the skill tells you to "confirm monitoring, alerting, and dashboards" and
the tick-box answer is not enough; when you are about to design your first SLO set; when an
alert you own pages too often or too late; when a dashboard exists but nobody trusts it; or
when the observability invoice arrives and someone asks why.

Audience by section:

| Section | Primary reader | Typical moment |
| --- | --- | --- |
| 2 Taxonomy | Any engineer new to the system | "Where do I even look first?" |
| 3 Logging | Backend and frontend engineers | Writing the log line during review |
| 4 RED | Service owners | Choosing what a service must report |
| 5 USE | Platform and on-call engineers | Choosing what infrastructure must report |
| 6 SLO | Service owner plus product owner | Quarterly planning, before the release |
| 7 Alerts | Service owner plus on-call | After the SLOs exist, before the release |
| 8 Dashboards | Service owner | The release-readiness check |
| 9 Traces | Whoever holds the pager | The incident, minute two |
| 10 Runbooks | Service owner plus on-call | Before handing over the pager |
| 11 Cost | Team lead plus platform | After the first big invoice |

Connection to the rest of the skill, in one paragraph each:

- The rules catalog makes observability an obligation (R-SHP-37 journey instrumentation,
  R-SHP-40 shared request ID, R-SHP-38 symptom paging, R-SHP-39 runbook links,
  R-SHP-41 alert quality review). This file explains how to satisfy those obligations well,
  not just how to pass them.
- The workflows file shows canary rollout mechanics where rollback criteria are burn-rate
  expressions; section 6 and 7 here explain where those expressions come from.
- The postmortem library shows what happens when observability is missing: every "detected
  by a customer tweet" case in that library is a section 7 failure.

The dependency order matters and is worth stating once: logs and metrics without traces make
incidents slow; alerts without SLOs make paging arbitrary; dashboards without the three-second
test make incidents slower; all of it without cost control makes the platform eventually
unaffordable. Build in that order, one critical journey at a time.

## 2. The observability taxonomy: four signals and what each answers

The four working signals are logs, metrics, traces, and events. The mistake teams make is not
missing a fifth signal; it is using one signal to answer a question another signal answers in
seconds. The taxonomy below is the "which tool for which question" table. Print it, argue about
it once, then stop relitigating it during incidents.

### 2.1 The four signals, defined narrowly

| Signal | Definition | Shape | Best at | Worst at |
| --- | --- | --- | --- | --- |
| Metric | A pre-aggregated number over a time window (counter, gauge, histogram) | Time series | Answering "how much, how many, how fast, trending which way" cheaply at scale | Explaining why; carrying per-request detail |
| Log | A timestamped record of one discrete thing that happened, ideally structured | Discrete events | Explaining one specific failure with full local context | Cheap aggregation; trend questions at high volume |
| Trace | The end-to-end record of one request as a tree of spans across services | Tree of timed spans | Locating where time went and which hop failed in a multi-service path | System-wide trends; cheap retention at 100% |
| Event | A structured record of a business-meaningful occurrence (signup, payment captured, flag changed) | Discrete, semantic | Counting outcomes, computing product and reliability ratios | Microsecond diagnosis; anything sub-second |

The boundaries blur in practice: a structured log line with a request ID is nearly a span; a
metric can be derived from logs; events are logs with semantics. The taxonomy is still worth
keeping because storage, retention, and query tooling differ per signal, and because each
signal has a different cost profile per byte (see section 11).

### 2.2 The question-to-signal routing table

This is the core table. During an incident, go top to bottom and stop when a signal answers.

| Question | First signal | Then | Why the first signal wins |
| --- | --- | --- | --- |
| Are users affected right now, and how badly? | Metric (RED on the journey) | Dashboard | Aggregated, cheap, already on a dashboard, updates in seconds |
| Is it getting worse or better? | Metric over time | Same | Trend shape is a metric property |
| Which hop in the path is failing or slow? | Trace | Span-level metrics | The trace tree shows the failing hop directly |
| Why did that hop fail? | Log (by request ID) | Trace context | The log line carries the error message and local state |
| How many users hit this today? | Metric or event | Event detail | Pre-aggregated counters are cheap; events carry semantics |
| Did the deploy cause it? | Metric overlaid with deploy markers | Trace diff before/after | Correlation by timestamp is a metric overlay |
| What exactly did the user experience? | Trace plus logs for that request | Session replay if present | Per-request detail lives here, nowhere else |
| Is this new behavior or has it always been like this? | Metric history over weeks | Postmortem library | Long retention on metrics, not logs |
| What changed in configuration recently? | Audit event stream | Git history | Config changes are events; keep them as such |
| How bad was the money impact? | Event stream (orders, refunds) | Metric estimate | Business events carry amounts, not just counts |

### 2.3 Anti-pattern signal choices

| Anti-pattern | Why it fails | Correction |
| --- | --- | --- |
| Debugging "why slow" from logs alone | Logs lack the timing tree; you reconstruct time by hand | Pull the trace for one slow request, then confirm with logs |
| Answering "how many users affected" by counting log lines | Log-based counts miss clients that never got to log; cost explodes | Compute from request metrics or outcome events |
| Storing 100% of traces because traces are "the truth" | Cost grows with traffic, not with problems | Tail-sample errors and slow requests; keep head samples for baseline (section 11) |
| One log line per field change at INFO in a hot loop | Volume drowns signal; cost without insight | Drop to DEBUG with sampling, or aggregate into a metric |
| Treating business events as a nice-to-have | Without outcome events you cannot build a good SLI for correctness | Emit the event at the commit point of the business action |
| Keeping the pager signal and the explanation signal separate with no ID linking | Every escalation re-queries everything by hand | Propagate one request ID through all four signals (section 3.4) |

### 2.4 The minimum viable signal set for a new service

When a service ships without observability, retrofitting is expensive and biased toward
whatever broke last. Ship this minimum on day one, and instrument the critical journey before
the first release, per R-SHP-37:

1. RED metrics for every HTTP endpoint: request rate, error rate by class, duration histogram.
2. One structured log line per request completion at INFO, plus one per error with stack context.
3. Trace propagation: accept and emit trace context headers; sample at the collector.
4. Three outcome events at minimum: attempted, succeeded, failed - for the journey the service exists to serve.
5. One dashboard (section 8) and one symptom alert per journey (section 7).

A service with these five things is debuggable by a stranger at 3 a.m. A service without them
is debuggable by whoever wrote it, from memory, while it is still small.

## 3. Structured logging conventions

Structured logging means every log line is a machine-parsable record with a fixed schema, not a
sentence. The conventions here satisfy PR-035 (structured logs) and R-SHP-40 (shared request
ID) and go one level deeper: field naming, level policy, correlation, sampling, and what a
good versus bad log line actually looks like side by side.

### 3.1 The field schema

Adopt one schema per runtime and enforce it in the logging library wrapper, not by convention.
The wrapper is 40 lines of code; the alternative is 40,000 lines of inconsistent logs.

| Field | Type | Present when | Notes |
| --- | --- | --- | --- |
| ts | ISO-8601 with timezone and milliseconds | Always | Emit UTC. Local time zones in logs cost hours during incidents |
| level | One of ERROR, WARN, INFO, DEBUG | Always | See the level policy in 3.3 |
| svc | Service name | Always | Matches the deployment name; enables one-key filtering |
| env | prod, staging, dev | Always | Prevents the classic "that was staging" alert |
| ver | Build or release version | Always | Answers "which deploy emitted this" without archaeology |
| req_id | Request correlation ID | Per request | See 3.4 for propagation rules |
| trace_id, span_id | W3C trace context | When tracing enabled | Lets you jump from log line to trace in one click |
| user_ref | Pseudonymous user reference or coarse segment | When relevant | Never email, phone, or national ID. See the privacy note below |
| org_ref | Tenant or organization reference | Multi-tenant systems | The most common grouping key in B2B incidents |
| route | Templated route, never the raw path | HTTP handling | `/orders/{id}` not `/orders/99182`; cardinality (section 11) |
| status | HTTP status or job outcome | On completion | Enables error-ratio metrics derived from logs when needed |
| dur_ms | Duration in milliseconds, integer | On completion | Integer milliseconds; do not mix units across services |
| msg | Short human sentence, one line | Always | The one field allowed to be prose. Keep it under 80 characters |
| err | Error code or exception class | On error | Stable codes beat stack-trace text for grouping |
| stack | Stack trace | On ERROR only | Single field, escaped; never split across lines |
| attempt | Retry count | On retries | Distinguishes first failure from third retry failure |
| flag_state | Relevant feature flags, compact | When flags affect the path | Correlates incidents to flag values (release.md, section 2) |

Privacy notes that are cheap to enforce now and expensive later:

- Never log secrets, tokens, full payment instruments, health data, or government IDs. The
  logger wrapper scrubs a fixed deny-list of key names and a pattern list for common token
  shapes; PR-035 names this as an explicit acceptance step.
- Prefer `user_ref` (an internal pseudonymous ID) over anything contactable. If support needs
  to find a user's requests, they query by the internal ID through an admin tool, not by
  grepping production logs for an email address.
- Personal data in logs inherits the log retention (section 11.3). If a field would be a
  problem to retain for 30 days, it is a problem to log at all.

### 3.2 Emitting: the wrapper, not the call site

Good log hygiene dies at the call site. Developers under deadline type the fast thing. Move the
discipline into the wrapper:

```text
// Every call site looks like this:
log.info("order.created", { req_id, org_ref, route: "/orders/{id}",
                            dur_ms: 142, status: 201, amount_bucket: "100-500" })

// The wrapper then:
//  - injects ts, level, svc, env, ver
//  - injects req_id / trace_id from the request context automatically
//  - rejects unknown top-level fields in CI (schema drift fails the build)
//  - scrubs the key deny-list and token-shaped strings in any value
//  - enforces one line, UTF-8, no embedded newlines
```

Rules the wrapper makes unavoidable:

- Event name in `msg` uses `object.past_tense_verb` (`order.created`, `charge.failed`,
  `cache.evicted`). Past tense because the line records something that already happened.
- No string interpolation of values into `msg` when the value can be a field. Interpolated
  values are unqueryable; fields are queryable.
- Nested objects are allowed exactly one level deep. Deeper nesting defeats every log query
  UI ever written.

### 3.3 Level policy

Levels are a contract about who must look. The common failure is treating levels as severity
adjectives (WARN = "kind of bad") instead of routing decisions.

| Level | Contract | Examples | Pagination implication |
| --- | --- | --- | --- |
| ERROR | A request or job failed in a way users can observe; someone should investigate today | Unhandled exception, payment declined after retry, downstream 5xx | Alert on rate, not on lines; a spike is a symptom alert |
| WARN | Degraded but handled; the system did the fallback; worth a look in review, not a page | Retry succeeded, cache miss storm, fallback provider used, deprecated API called | Never pages; appears on the dashboard as a secondary panel |
| INFO | One business-meaningful or request-scoped thing happened | Request completed, job finished, flag changed, config applied | Default retention tier; sampled under load (3.5) |
| DEBUG | Anything you might need while reproducing a specific problem | Function entry with arguments, intermediate values, queue depths | Off in prod by default; dynamically raised per-service for 15 minutes during an incident |

Two policy decisions that prevent most level noise:

1. ERROR is for failed outcomes, not for surprising-but-handled inputs. A 400 Bad Request from
   a user is INFO with `status: 400`; a 500 is ERROR. This single rule typically removes half
   of all ERROR volume, which makes the remaining ERROR signal trustworthy.
2. No logging inside loops at INFO. Emit one summary line (or a metric) after the loop.

### 3.4 Correlation IDs: one ID to rule the signals

R-SHP-40 requires a shared request ID. The design that makes it work:

- Generated at the edge (first service, load balancer, or mobile client) as a UUID or the W3C
  `traceparent` trace ID. One ID per user-visible request, including scheduled jobs (one ID
  per job run) and message consumers (one ID per message, propagated from the producer).
- Propagated in a header (`X-Request-Id` or `traceparent`), accepted from outside only if it
  parses as a valid UUID; otherwise regenerate. Never trust a raw client-supplied ID for
  uniqueness; clients mangle and reuse them.
- Placed on every log line, every span, every error report, and every metric exemplar the
  platform supports. Exemplars - metric data points linked to a trace ID - are the bridge
  between the dashboard and the trace view; enable them where the backend supports it.
- Returned to the caller in a response header and shown in the client's error surface. When a
  user reports a problem, the support macro asks for the visible request ID first. This is the
  cheapest incident-acceleration trick in this file: a user-supplied req_id converts a support
  ticket into a one-query investigation.
- IDs are identifiers, not data: a UUID carries no personal information, so it can appear
  anywhere, including in status pages and support replies.

The ID chain across asynchronous boundaries, which is where teams usually lose it:

```text
Browser            ->  Edge svc      ->  Order svc     ->  Queue        ->  Fulfill svc
traceparent: abc       propagated      propagated       msg.header       propagated
log req_id: abc        abc             abc              abc              abc
span: server           server+client   server+client    producer+        server
```

If the queue drops the header, the chain breaks and the incident investigation restarts from
zero at each hop. Test propagation once in staging with a request that fails mid-path, and add
a CI check that asserts the header set on produced messages.

### 3.5 Sampling: full fidelity for the rare and important

Log sampling policy, applied in the emitter so costs drop before the pipeline:

| Log class | Policy | Rationale |
| --- | --- | --- |
| ERROR | 100%, never sampled | Errors are the signal you are paying for |
| WARN | 100% up to 10 per second per service, then deterministic 10% with a counter metric for the dropped volume | Warnings repeat; one example plus an exact count is equivalent information |
| INFO request completions | Deterministic 10% in prod, 100% under `DEBUG` override or for flagged cohorts | Full request logs are the largest single cost line; 10% answers nearly every query |
| INFO business events | 100% | These compute SLIs and product metrics; they are the truth layer |
| DEBUG | 0% in prod unless dynamically enabled; when enabled, 100% but auto-reverts after 15 minutes | Dynamic debug is an incident tool, not a permanent tier |

Deterministic (hash-on-request-ID) sampling beats random sampling because a request's related
lines survive or die together; a random 10% of lines from one request is often useless. Keep
the always-on counter of what was dropped so "sampled" never silently becomes "unknown".

### 3.6 Annotated log lines: the same moment, written three ways

Scenario: checkout fails for one tenant because the payment provider rejects the request; the
service retried, then gave up. Three candidate log lines:

Bad line one - prose with everything interpolated:

```json
{"ts":"2026-03-14T09:12:03.412Z","level":"error","msg":"Payment failed for order 88213
from tenant 3311 after 3 attempts, provider said card_declined, user u_9931 is going to
be upset, order amount 49.90 EUR"}
```

What is wrong with it:

- Nothing is queryable. `tenant 3311` cannot be filtered without string parsing that breaks
  the next time the sentence is reworded.
- Two events in one line (failure and its cause) means both are uncountable.
- Editorializing ("is going to be upset") is noise that survives into every export.
- The amount is embedded in prose; the sum is a compliance risk and a query dead end.

Bad line two - over-nested and level-confused:

```json
{"ts":"2026-03-14T09:12:03.412Z","level":"warn","svc":"checkout",
 "event":{"payment":{"retry":{"attempt":{"n":3,"of":3}}}},
 "ctx":{"order":{"id":88213,"tenant":{"id":3311}}},
 "msg":"giving up"}
```

What is wrong with it:

- Four levels of nesting for two facts. The query UI needs a path like
  `event.payment.retry.attempt.n` and nobody will remember it.
- Level WARN violates the contract: the request failed for the user, so this is ERROR. The
  alert on ERROR rate misses this incident.
- `msg: "giving up"` is not searchable vocabulary; `payment.failed` is.

Good line - the same moment, schema-conformant:

```json
{"ts":"2026-03-14T09:12:03.412Z","level":"error","svc":"checkout","env":"prod",
 "ver":"2026.11.3","req_id":"f47ac10b-58cc-4372-a567-0e02b2c3d479",
 "trace_id":"4bf92f3577b34da6a3ce929d0e0e4736","span_id":"00f067aa0ba902b7",
 "org_ref":"3311","user_ref":"u_9931","route":"/orders","status":502,
 "dur_ms":3141,"msg":"payment.failed","err":"provider.card_declined",
 "attempt":3,"flag_state":"checkout_v2=on",
 "provider":"acme_pay","provider_code":"card_declined","order_id":"88213"}
```

What is right with it:

- Every dimension a responder needs is a field: tenant, user ref, route, duration, provider,
  provider code, attempt count, flag state, and both correlation IDs.
- `err` is a stable code, so the next occurrence groups with this one and dashboards can show
  a top-N of `err` codes.
- `flag_state` answers "is this only happening on the new checkout path?" without a deploy.
- The money amount is absent; it belongs in the payment event, not a general log line.

Second pairing, the classic log-as-diary failure and its fix:

```json
{"ts":"2026-03-14T09:12:04.001Z","level":"info","msg":"all done!"}
```

versus the same moment in a batch job:

```json
{"ts":"2026-03-14T09:12:04.001Z","level":"info","svc":"invoice-batch","env":"prod",
 "ver":"2026.11.3","req_id":"9b2d5f6e-1c8a-4b0e-9d33-7a2b1c4e5f60",
 "msg":"invoice.batch.completed","invoices_total":5120,"invoices_failed":3,
 "dur_ms":41200,"failed_sample":["inv_40122","inv_40513","inv_40901"]}
```

The second line carries everything a responder needs: scale, failures, duration, and three
sample IDs to pull ERROR lines for. The first line carries morale.

### 3.7 Log line review checklist

Apply at pull-request review time; it takes under a minute per touched logger call:

- [ ] Is the event name in `msg` stable, lowercase, `object.verb` past tense?
- [ ] Are all values that could be filtered or grouped emitted as fields, not interpolated?
- [ ] Is the level consistent with the level contract (3.3), especially ERROR for user-visible failure?
- [ ] Does the line carry `req_id` (via wrapper) and, where relevant, `org_ref` and `user_ref`?
- [ ] Does any value contain a secret, token, or contactable personal data? (Wrapper scrubs, but new shapes slip through.)
- [ ] Would 10,000 of these lines per second be useful, or should this be DEBUG/metric instead?
- [ ] If it logs a retry, does `attempt` distinguish first from final?

## 4. The RED method in depth

RED - Rate, Errors, Duration - is the health check for request-serving systems. It works
because almost every user-visible problem in a request-serving service shows up as one of the
three numbers moving. It under-serves background jobs and stateful infrastructure, which is
what USE (section 5) covers.

### 4.1 The three metrics, precisely

| Letter | Metric | Type | Unit | The question it answers |
| --- | --- | --- | --- | --- |
| R | Request rate | Counter | requests/second, split by route and status class | Is traffic where we expect it, and is it shaped normally? |
| E | Error rate | Counter | errors/second and errors/total, split by class | Are requests failing, and is the failure ours or upstream? |
| D | Duration | Histogram | milliseconds; report p50, p90, p95, p99 | How long do users wait, and is the tail degrading? |

Precision points that matter more than they look:

- Split every RED metric by `route` (templated) and, where meaningful, by
  `status_class` (2xx/4xx/5xx) and a coarse latency bucket. Do not split by user, path, or
  query parameters; that is the cardinality trap (section 11.1).
- Count errors by class, not by total alone: 4xx that is a user input problem and 5xx that is
  your problem have different owners and different SLIs (section 6.2).
- Duration is a histogram, never an average. An average of 90 ms with a p99 of 4,000 ms is a
  system where 1 in 100 users waits four seconds; the average hides them completely. Report
  p50 (typical), p95 (the plan for), p99 (the pain), and count how many requests exceeded
  your SLO threshold (see F-24 and F-16 in reference-appendices-part-01.md).
- Client-visible duration and server-side duration differ by queueing, TLS, and network. If
  you can measure at the edge, prefer the edge view for SLIs; it is closer to what the user
  feels.

### 4.2 The derivation rules for RED on non-HTTP surfaces

RED generalizes; define the mapping once per surface so dashboards stay consistent:

| Surface | Rate | Error | Duration |
| --- | --- | --- | --- |
| HTTP API | Requests per route | Non-2xx (or 5xx + relevant 4xx) | Time to full response |
| gRPC | RPCs per method | Non-OK status codes | RPC latency histogram |
| Queue consumer | Messages processed | Messages failed to DLQ (PR-025) | Time from receive to ack |
| Scheduled job | Job runs started | Runs that ended in failure state | Total run duration |
| Database calls (per pool) | Queries executed | Query errors and timeouts | Query duration histogram |
| Frontend journey | Route navigations | Unhandled errors plus failed core API calls | Navigation to interactive time |

### 4.3 Reading RED together: the pattern table

| Pattern | Likely meaning | First check |
| --- | --- | --- |
| R up, E flat, D flat | Traffic growth or a campaign; healthy | Capacity headroom (USE), then cost dashboards |
| R flat, E up, D up together | This deploy or config change broke something | Deploy markers on the dashboard; roll back if correlated |
| E up only on one route | One feature or dependency broke | Traces for that route; recent changes touching it |
| D up, E flat | Saturation without failure yet: pool exhaustion, GC, lock contention, or a slow downstream | USE metrics for the service; downstream RED |
| R down sharply, E flat, D flat | Users cannot reach you: DNS, TLS, edge, or a client release is broken | Check external reachability before blaming the service |
| p99 up, p50 flat | Tail latency: cache misses, lock contention, GC pauses, or a few very large requests | Histogram exemplars; find the traces of the slowest requests |
| 4xx up on one route | A client release ships bad calls, or an API contract changed | Client version breakdown; the deprecation sunset record (go/no-go library D-11) |

### 4.4 RED instrumentation example

Generic Prometheus-style exposition for one service; the names follow a common convention:

```text
# Rate
http_requests_total{svc="checkout",route="/orders",status_class="2xx"}

# Errors (derivable as 1 - success ratio)
http_requests_total{svc="checkout",route="/orders",status_class="5xx"}

# Duration as a histogram with standard buckets
http_request_duration_seconds_bucket{svc="checkout",route="/orders",le="0.1"}
http_request_duration_seconds_bucket{svc="checkout",route="/orders",le="0.25"}
http_request_duration_seconds_bucket{svc="checkout",route="/orders",le="0.5"}
http_request_duration_seconds_bucket{svc="checkout",route="/orders",le="1"}
http_request_duration_seconds_bucket{svc="checkout",route="/orders",le="2.5"}

# Queries
rate(http_requests_total[5m])
sum by (status_class) (rate(http_requests_total[5m]))
histogram_quantile(0.95, sum by (le, route) (rate(http_request_duration_seconds_bucket[5m])))
```

Add exemplars (trace IDs attached to histogram samples) where supported, so the dashboard's
slow panel links straight into the trace view. The full journey instrumentation requirement is
R-SHP-37; the alerting on top of these series is section 7.

### 4.5 RED failure modes

| Failure mode | Symptom | Correction |
| --- | --- | --- |
| Splitting by unbounded labels | Metrics blow up in cardinality and cost | Route templates, status classes, fixed buckets only |
| One giant duration average per service | Tail problems invisible | Histograms with quantiles per route |
| Counting 4xx as your errors in SLI | SLI looks worse than user experience | Define the SLI to exclude client-error classes deliberately (6.2) |
| Instrumenting only the happy path | Errors during partial failure are uncounted | Instrument at the handler boundary, including early returns and timeouts |
| RED only on the service, not the journey | Every service is green while the journey fails | Define journey-level RED from edge measurements or synthesized checks (6.1) |

## 5. The USE method in depth

USE - Utilization, Saturation, Errors - is the health check for resources: the things that serve
requests rather than the requests themselves. Where RED tells you users are hurting, USE tells
you which part of the machine is running out of room. Brendan Gregg's method, applied here to
the resource list a typical web service actually has.

### 5.1 The three questions, precisely

| Letter | Question | Why it leads the diagnosis |
| --- | --- | --- |
| U - Utilization | What fraction of capacity is busy? | High utilization precedes queueing; it is the earliest warning |
| S - Saturation | How much queued work is waiting that cannot be served? | Saturation is the direct cause of latency growth and timeouts |
| E - Errors | Is the resource itself failing? | Hardware, driver, and network errors cause problems no code change explains |

Utilization without saturation can be fine (a busy but fast system). Saturation is almost
always the thing that turns into user-visible latency. Errors on resources explain the
unexplained: the incident where nothing changed and everything broke is usually a resource
error nobody was watching.

### 5.2 The USE matrix for a typical three-tier web service

Fill one row per resource. If a cell is empty, that is your next instrumentation task.

| Resource | Utilization | Saturation | Errors |
| --- | --- | --- | --- |
| CPU | CPU busy fraction per core | Run queue length; CPU wait time | Machine check events, thermal throttling |
| Memory | Used vs. total, excluding reclaimable cache | Swap in/out rate; OOM kills (the real saturation signal) | OOM killer events, ECC errors |
| Disk I/O | Busy fraction, IOPS vs. provisioned | Queue depth, await time | I/O errors, device resets |
| Network | Bandwidth vs. NIC or ENA limit | Retransmission rate, drop counters, SYN backlog | NIC errors, carrier losses |
| Connection pool | Active connections / max | Wait queue for a connection, pool wait p99 | Acquire timeouts, stale-connection resets |
| Thread pool / workers | Busy workers / max | Queue depth of pending tasks | Rejected executions |
| Database | Connection count, CPU, IOPS | Replica lag, lock wait time, statement queue | Deadlocks, serialization failures, replication errors |
| Queue (broker) | Producer/consumer throughput vs. capacity | Backlog depth and age (the operational metric), consumer lag | Delivery failures, DLQ depth growth |
| Cache | Hit ratio, memory used | Eviction rate spikes, hot key contention | Cache backend errors, stale-serve count |
| Disk space | Used fraction per volume | Inode usage (saturates before bytes do) | Write failures |
| Certificates / tokens | N-A | N-A | Days to expiry (an error-in-waiting; alert at 30/14/7 days) |

For containers and Kubernetes, map rows to pod CPU throttling (utilization/saturation), OOM
kills (errors), and PVC usage; for serverless, map to concurrency limits and throttles. The
method is identical; only the resource names change.

### 5.3 How RED and USE interleave during an incident

The combined drill, which is also the sequence runbook section 10 encodes:

```text
1. RED on the user journey:  Are users hurt? Which journey, how badly, since when?
2. Deploy/config correlation: Did we change anything in the last 24h? (release.md rollback tree)
3. USE on the suspect tier:   Which resource is saturated or erroring?
4. Trace for one bad request: Which hop is slow or failing?
5. Log by req_id:             Why does that hop fail?
6. Mitigate on the resource:  Scale the pool, shed load, roll back, or fail over.
7. Verify with RED:           Did the user-facing numbers recover?
```

The most common sequencing mistake is starting at step 3 (resource dashboards) because they
are the prettiest. Start at step 1; resources saturate for reasons that have nothing to do
with user impact, and you will chase ghost saturation while checkout is down.

### 5.4 USE alerting notes

- Alert on saturation, not high utilization: run queue, pool wait p99, backlog age, replica
  lag, retransmission rate. Utilization at 90% with zero queueing is a sizing note, not a page.
- Resource errors (OOM kills, NIC errors, certificate expiry) are cause-class alerts; route
  them to the owning team's channel during business hours rather than paging, unless the
  resource is single-instance (section 7.1 explains the distinction).
- Keep one USE dashboard per tier (edge, service, data, messaging) in the layout of 8.3 so
  on-call knows where every row lives.

### 5.5 USE failure modes

| Failure mode | Symptom | Correction |
| --- | --- | --- |
| Watching only CPU and memory | Pool/queue saturation invisible; "CPU is fine but everything is slow" | Fill the pool, queue, and connection rows first; they saturate first in web apps |
| Utilization-only alerts at 80% | Constant pages during healthy peaks; alert fatigue | Replace with saturation and error alerts; utilization goes on the dashboard |
| No error row per resource | Hardware/cert/driver failures discovered by users | Add error counters and the certificate-age gauge everywhere |
| Queue depth without queue age | A long but fast-moving backlog looks fine; a short but stuck one looks fine too | Alert on oldest-message age and consumer lag, not depth alone |
| One shared giant dashboard for all resources | Nobody can find their row at 3 a.m. | Tier dashboards, fixed layout, named panels (section 8) |

## 6. SLO design: SLIs, windows, targets, and the error budget policy

An SLO turns "reliable" from an adjective into a number with consequences. This section covers
the full design: which indicators to measure, over which window, at which target, and - the
part teams skip - the error budget policy that says what happens when the budget runs out.
The formulas this builds on are F-17 (availability), F-25 (error budget), and F-16 (Apdex) in
reference-appendices-part-01.md.

### 6.1 SLI selection: measure what the user experiences

An SLI is the ratio of good events to valid events, measured as close to the user as you can
reasonably get.

```text
SLI = good events / valid events   (over the compliance window)
```

Selection rules that keep SLOs honest:

1. Prefer journey-level SLIs over service-level SLIs. "Checkout succeeds" is what users
   experience; "checkout-service returns 200" is what one component does. If you only have
   component SLIs, journey failures fall between them.
2. Prefer server-side measurements of user-visible outcomes over synthetic probes for volume;
   prefer synthetic probes for reachability and for the empty-hours coverage (a low-traffic
   service at night may have no real users to measure; a probe keeps the SLO measurable).
3. Define "valid events" explicitly. Valid = requests that reached the point where your
   reliability matters. A request rejected by the WAF for a malformed header is not a valid
   event for the availability SLI; counting it makes the SLO measure your attackers.
4. One SLI per user-visible failure mode, not per service. Four journeys, four to six SLIs
   total. Twenty SLIs means nobody can act on any of them.

The standard SLI menu, with the failure mode each covers:

| SLI | Definition (good / valid) | Covers the failure mode |
| --- | --- | --- |
| Availability (edge) | 2xx-3xx responses (excluding defined 4xx classes) / all requests reaching the edge | Service down, routing broken, crashes |
| Availability (journey) | Completed journeys / started journeys, from outcome events | Feature-level breakage where all components return 200 |
| Latency (fast enough) | Requests under the threshold / valid requests | Slowness; define "fast enough" per journey, not globally |
| Latency (Apdex-style) | (satisfied + tolerating/2) / total, F-16 | Slowness with a graded user experience |
| Freshness (data systems) | Items updated within X minutes / items expected | Stale dashboards, delayed notifications, slow pipelines |
| Correctness (payments, ledgers) | Transactions reconciled / transactions attempted | Silent money errors that availability SLIs cannot see |
| Durability (storage) | Objects retrievable and hash-valid / objects stored | Corruption and silent data loss |
| Quality (AI features) | Responses accepted by user or judge / responses served | Wrong-but-fast answers; pairs with a cost SLI (record D-09) |

Correctness SLIs deserve emphasis: the worst incidents in the postmortem library are the ones
where the system returned 200 while doing the wrong thing. No availability or latency SLI can
catch a wrong-but-successful response. If your product moves money, sends messages, or mutates
state, you need at least one reconciliation-based correctness SLI.

### 6.2 Windows and targets: the two decisions with all the consequences

Two numbers define an SLO: the compliance window (how long the ratio is measured) and the
target (how good it must be). Both are product decisions wearing engineering clothes.

Window choice:

| Window | Effect on the error budget | Effect on the organization | Use when |
| --- | --- | --- | --- |
| 7 days | Fast reset; budget recovers quickly | Encourages quick risky changes after any good week | Small teams, early products; pair with a hard weekly review |
| 28 days (or a calendar month) | Moderate reset | The common default; aligns with monthly ops review | Default choice for most services |
| 90 days (rolling quarter) | Slow reset; one bad week lingers | Discourages risk-taking; suits money paths | Payments, ledgers, anything with contractual reliability |

Target choice - the counterintuitive arithmetic. A 99.9% target is a budget of 43.2 minutes of
badness per 30 days:

| Target | Budget per 28 days | Budget per 90 days | Honest interpretation |
| --- | --- | --- | --- |
| 99.0% | 6.7 hours | 21.6 hours | Pre-launch or internal tools; users forgive a lot; still needs the policy |
| 99.5% | 3.4 hours | 10.8 hours | Early consumer product; brownouts are survivable |
| 99.9% | 40.3 minutes | 2.2 hours | The standard for a revenue-critical journey |
| 99.95% | 20.2 minutes | 1.1 hours | Requires real redundancy; check the ops bill before choosing |
| 99.99% | 4.0 minutes | 13.0 minutes | Single-region teams: do not pick this. Multi-region plus rehearsed failover, or it is fiction |

Common targeting mistakes:

- Picking 100% or "five nines" because nobody chose a number. An unmeetable target makes the
  error budget permanently exhausted and the policy permanently active, which is the same as
  having neither.
- One target for all journeys. The landing page can be 99.5% while payments are 99.9%;
  equal targets mean unequal risk appetite has been silently ignored.
- Lowercasing the target to whatever you measured last quarter. The target encodes ambition
  plus user need; measure first, then set the target deliberately, then let the budget bite.
- Setting targets for infrastructure components instead of journeys. Nobody's users experience
  "the Redis hit ratio SLO"; keep components on USE dashboards.

### 6.3 The error budget policy: what the numbers are for

The error budget is the quantity of failure you are allowed: `budget = 1 - target` (F-25). The
policy is the pre-agreed response to spending it. Without a policy, SLO dashboards are
decorative; with one, the number arbitrates the feature-versus-reliability argument that
otherwise gets settled by whoever argues loudest.

A one-page policy template that fits most teams:

```text
Error budget policy for <journey> (target <T>%, window <W> days)

Budget spent is (1 - observed SLI) / (1 - target), expressed as a percentage.
Alert thresholds and the required responses:

  < 50% spent            Normal operation. Ship normally.
  50-100% spent          Review required: the service owner reviews upcoming risky
                         releases and defers anything not tied to reliability.
  100% spent (burning)   Freeze: only reliability fixes and required security patches
                         ship. The freeze is lifted by the service owner when the
                         7-day projection shows the budget recovering below 100%.
  Policy ignored twice   Escalate to the engineering director; the third violation
                         means the SLO or the policy does not reflect reality and
                         both get revised at the next quarterly review.

Standing exceptions: security patches, legal/compliance fixes, and true hotfixes
under incident are never blocked by this policy. Record every exception in the
release notes so the budget math stays auditable.
```

Design notes for the policy:

- The freeze trigger is a projection, not a spot value. A service at 102% of budget spent with
  a 7-day projection of 60% does not need a freeze; one at 85% with a rising projection does.
  The burn-rate alerts in section 7.2 implement the projection.
- The policy bites when it is slightly unfair: the feature team whose launch gets deferred did
  not break the SLO, the accumulated failures did. That unfairness is the mechanism - shared
  budgets create shared incentives. If the team revolt is permanent, the target or the SLI is
  wrong, not the people.
- Review the SLI, window, target, and policy quarterly. An SLO that has never once changed is
  either perfectly designed (rare) or ignored (common).

### 6.4 Four filled SLO examples

The examples below are complete enough to copy into a real service document. All journeys,
numbers, and thresholds are fictional teaching composites.

#### SLO 1: Checkout journey availability (consumer e-commerce, revenue-critical)

| Field | Value |
| --- | --- |
| Journey | Guest or logged-in checkout, from "Pay now" click to confirmation page |
| SLI definition | Successful checkout completions / checkout attempts, where attempts come from the `checkout.attempted` outcome event at the edge and completions from `checkout.completed`; server-side 5xx, payment-provider hard-declines counted as unavailable only if the provider was healthy (provider status event joins the query) |
| Valid events | Attempts that reach the payment step; bot-filtered; internal staff excluded |
| Window | 28 days rolling |
| Target | 99.9% |
| Budget | 40.3 minutes of badness per 28 days |
| Measurement source | Outcome events + edge request metrics; synthetic probe from two regions covers empty hours |
| Burn alerts | 14.4x over 1h pages; 6x over 6h tickets to the owning team (section 7.2) |
| Budget policy | Policy template in 6.3, freeze at 100%, standing exceptions as written |
| Known exclusions | Provider-side outages are excluded only while the provider status event is `degraded` AND our fallback path also fails; excluded time still produces a review note |

Why these choices: the journey-level SLI catches the "every component green, checkout broken"
class of failure (record D-02 in the go/no-go library is exactly this). The 28-day window is
the default; the 99.9% target matches revenue criticality without requiring multi-region.

#### SLO 2: Search latency (consumer product, experience-critical)

| Field | Value |
| --- | --- |
| Journey | Query submitted to results rendered |
| SLI definition | Queries completing in under 800 ms at the edge / valid queries; valid excludes empty-query submissions and crawler traffic |
| Window | 28 days rolling |
| Target | 99.0% under 800 ms (a latency-budget SLO: 1% of queries may be slow) |
| Budget | 6.7 hours of slow-query-minutes per 28 days |
| Measurement source | Edge duration histogram for `/search`; Apdex panel alongside (F-16) with satisfied under 400 ms, tolerating under 1.6 s |
| Burn alerts | 6x over 6h tickets; no page - latency degradation is rarely a five-minute emergency |
| Budget policy | Same template; the 50% review specifically checks index rebuilds and query-plan regressions |
| Known exclusions | First-hour after a new index deploy (documented warm-up) |

Why these choices: latency SLOs page less than availability SLOs; a "6x over 6h" ticket is the
right severity. The explicit 800 ms threshold turns an argument ("feels slow") into a number.

#### SLO 3: Invoice pipeline freshness (B2B SaaS, data-correctness critical)

| Field | Value |
| --- | --- |
| Journey | Invoice event emitted to invoice visible in the customer-facing ledger |
| SLI definition | Invoices visible within 15 minutes / invoices expected, computed by a reconciliation job comparing the event stream against the ledger every 10 minutes |
| Window | 7 days (fast reset, because freshness failures here are usually pipeline backlogs that resolve quickly) |
| Target | 99.5% |
| Budget | 50.4 freshness-violation minutes per 7 days |
| Measurement source | Reconciliation job emits `invoice.reconciled` and `invoice.late` events; SLI derived from these events |
| Burn alerts | 6x over 6h pages the data platform on-call (backlog age alerts back this up) |
| Budget policy | Policy template; the freeze clause applies to pipeline refactors, not to hotfix replays |
| Known exclusions | Provider webhook outages, if and only if the catch-up replay is scheduled and monitored |

Why these choices: freshness is the SLI most B2B products forget; customers experience it as
"your dashboard is lying". The reconciliation-based definition also doubles as the correctness
SLI: an invoice that never appears at all shows up as permanently late.

#### SLO 4: Mobile app critical-path crash-free sessions (iOS/Android, platform)

| Field | Value |
| --- | --- |
| Journey | Any session touching one of: login, home feed, article read, paywall |
| SLI definition | Sessions without a foreground crash or ANR in those paths / sessions started, per app release, measured by crash reporting |
| Window | 7 days per release cohort (each release gets its own budget; the SLO applies to the cohort within 14 days of its rollout start) |
| Target | 99.7% crash-free sessions |
| Budget | 0.3% of sessions may crash per 7-day window per cohort |
| Measurement source | Crash reporting SDK session events, joined with release version |
| Burn alerts | 2x over 4h tickets the mobile team; 5x over 1h pages the release manager (halt criterion for staged rollout - record D-03) |
| Budget policy | Same template; the freeze clause maps to "pause the staged rollout", which is the mobile equivalent of a deploy freeze |
| Known exclusions | Crashes in the OS webview are attributed separately and reviewed, not budgeted |

Why these choices: the per-cohort window is the mobile-specific trick - one fleet-wide number
hides a bad release behind a good fleet. The 5x/1h page is the automated halt signal for the
staged rollout; without it, the rollout continues while the dashboard screams.

### 6.5 SLO antipatterns

| Antipattern | Why it fails | Correction |
| --- | --- | --- |
| SLI = internal uptime ping of each service | Components can be green while the journey is broken | Journey SLI from outcome events or edge metrics |
| Target chosen to look good in the all-hands | Budget exhausted permanently; policy meaningless | Target = user need minus honest current state, set deliberately |
| No error budget policy | The number exists but changes no decision | Write the one-page policy in 6.3 before the first SLO review |
| SLOs for every service | Twenty dashboards, zero decisions | Four to six journey SLOs for the whole product |
| Budget never spent, target never hit, both tolerated | The SLO is fiction; the org learned to ignore it | Quarterly review: fix the SLI or the target so the number is actionable |
| SLI excludes all failures ("valid events" over-filtered) | SLO always green; measures nothing | List exclusions explicitly; any exclusion needs a named reason |

## 7. Alert design: symptoms, causes, burn rates, and routing

An alert is a promise that a human will look. Every alert you add spends pager trust; every
bad alert spends more. This section covers the classification of alerts, the burn-rate method
that connects alerts to SLOs, annotated alert-rule examples, and the routing and deduplication
mechanics that keep 3 a.m. quiet unless 3 a.m. is genuinely on fire.

### 7.1 Symptom alerts versus cause alerts

The single most useful distinction in alerting. A symptom alert says: users are hurting now.
A cause alert says: a thing that often precedes user pain is happening.

| Property | Symptom alert | Cause alert |
| --- | --- | --- |
| Answers | "Are users affected?" | "Is something likely to break soon or already broken locally?" |
| Measured on | Journey SLIs: availability, latency, correctness, freshness | Resources and components: pools, queues, lag, disk, certs, error logs |
| Pages | Yes - always a page when it fires | Rarely; route to a dashboard ticket or business-hours channel |
| Example | Checkout success ratio below target burn rate | Connection pool wait p99 over 500 ms |
| Wrong default | Burying symptoms among 40 cause alerts | Paging on every cause alert; the classic alert-fatigue generator |

Rules that follow from the distinction:

1. Every page must be a symptom alert. If on-call cannot articulate which users are affected
   and how, it should not page. Cause alerts go to channels, dashboards, or daytime tickets.
2. Every symptom alert links to a runbook (R-SHP-39) that starts with the impact statement and
   then walks the USE drill from 5.3.
3. A cause alert pages only when the resource is single-instance and its failure is a direct,
   near-immediate user symptom: the primary database, the single message broker, the edge
   itself. For those, cause and symptom coincide.
4. When a cause alert fires repeatedly without any symptom alert following it, the cause alert
   is noise or the symptom coverage is missing - both findings for the quarterly alert review
   (R-SHP-41).

### 7.2 Thresholds versus burn rates

A static threshold says "badness over X is an alert". A burn rate says "at this pace, the error
budget dies in Y hours". Burn rates are the correct tool for anything measured against an SLO,
because they encode both magnitude and urgency.

Definitions:

```text
burn rate  = (observed bad fraction) / (allowed bad fraction)
           = error ratio now / (1 - SLO target)

hours-to-exhaustion = compliance window hours / burn rate
```

Worked example for the checkout SLO (target 99.9%, 28-day window):

- Allowed bad fraction is 0.001 (0.1%).
- Burn rate 14.4 means errors arrive at 1.44% of traffic - the 28-day budget dies in
  28*24/14.4 = 46.7 hours, and a 1-hour window at that rate has already spent ~2.7% of the
  monthly budget. If it keeps up, you cannot recover: that pages.
- Burn rate 6 means errors at 0.6% - budget dies in 112 hours (4.7 days). Fast enough to
  matter today, slow enough that a ticket at 9 a.m. is fine, because it is not immediately
  unrecoverable.

The standard multi-window pairing (fast window confirms, slow window sustains):

| Severity | Long window (sustain) | Short window (confirm) | Burn rate | Budget spent if sustained | Response |
| --- | --- | --- | --- | --- | --- |
| Page | 1 hour | 5 minutes | 14.4 | ~2.7% per hour | Page now; budget dies in ~2 days at this pace |
| Page | 6 hours | 30 minutes | 6 | ~5.4% per 6h | Page; dies in ~4.7 days |
| Ticket | 24 hours | 2 hours | 3 | ~10.8% per day | Ticket to owning team; dies in ~9.3 days |
| Ticket | 72 hours | 6 hours | 1 | ~8.9% per 3d | Ticket; dies in ~28 days; investigate at next review |

Why two windows: a single fast window pages on any blip (a deploy restart, a provider hiccup);
a single slow window pages 40 minutes after a real outage started. The pair fires only when a
sustained burn exists, which is precisely the condition "this is real and it is still here".

Static thresholds remain correct for things that are binary and sudden: disk at 90%, queue
oldest-message age over 15 minutes, certificate expiring within 14 days, DLQ depth above zero
for a money-path queue. Use thresholds for causes and expiry, burn rates for symptoms.

### 7.3 Annotated alert rules

Generic rule-file syntax; translate to your alerting system. The annotations matter as much as
the conditions - they are what on-call reads first.

Alert one: the SLO page (symptom, burn-rate based):

```yaml
# The user-symptom page for checkout availability. Fires only when BOTH a 1h
# fast burn and a 5m confirmation window agree - blips cannot satisfy both.
- alert: CheckoutAvailabilityFastBurn
  expr: |
    (
      1 - (
        sum(rate(checkout_success_total[1h]))
        /
        sum(rate(checkout_attempt_total[1h]))
      )
    ) > (14.4 * 0.001)
    and
    (
      1 - (
        sum(rate(checkout_success_total[5m]))
        /
        sum(rate(checkout_attempt_total[5m]))
      )
    ) > (14.4 * 0.001)
  for: 2m                # brief hysteresis so a single loud minute does not page
  labels:
    severity: page
    journey: checkout
  annotations:
    summary: "Checkout availability burning fast (14.4x budget pace)"
    impact: "Customers cannot complete purchases right now."
    runbook_url: "https://runbooks.example.internal/checkout-availability"
    # The runbook MUST exist and resolve (R-SHP-39). The alert review checks
    # that every runbook_url returns 200; dead links fail the review.
    dashboard_url: "https://dashboards.example.internal/checkout-journey"
```

Alert two: the slow-burn ticket (same SLI, business-hours response):

```yaml
# Slow degradation. Tickets the owning team; never pages. The 6h/30m pair
# filters slow oscillation (fine) and sustained 0.6%-style burn (not fine).
- alert: CheckoutAvailabilitySlowBurn
  expr: |
    (1 - ratio_over(6h)) > (6 * 0.001)
    and (1 - ratio_over(30m)) > (6 * 0.001)
  labels:
    severity: ticket
    journey: checkout
  annotations:
    summary: "Checkout availability at 6x burn for 6h - budget dies in ~4.7 days"
    action: "Owning team triages today; check top error codes and the last deploy."
```

Alert three: a cause alert routed to a channel (does not page):

```yaml
# Connection pool saturation: the classic "D up, E flat" precursor from 4.3.
# It pages nobody; it posts to the team channel where someone sees it today.
- alert: CheckoutPoolSaturation
  expr: db_pool_wait_seconds_p99{svc="checkout"} > 0.5
  for: 10m
  labels:
    severity: channel
    team: checkout
  annotations:
    summary: "Checkout DB pool wait p99 over 500ms for 10m"
    dashboard_url: "https://dashboards.example.internal/checkout-use"
    note: "Cause alert. Pages only if single-instance DB fails entirely (see db-down)."
```

Alert four: binary threshold on a resource (expiry class):

```yaml
# Certificate expiry: sudden and total when it arrives, trivial when caught.
# A 14-day cause ticket leaves room for the change-review process.
- alert: CertExpiringSoon
  expr: tls_cert_days_to_expiry < 14
  labels:
    severity: ticket
  annotations:
    summary: "Certificate for {{ $labels.host }} expires in {{ $value }} days"
    action: "Renew via the standard rotation runbook; verify with the probe after."
```

Alert five: the mobile cohort halt signal (pairs with SLO 4 and record D-03):

```yaml
# Crash-free sessions for a release cohort. The release manager pages when a
# cohort burns its 7-day budget at 5x within an hour: halt the staged rollout.
- alert: MobileCohortCrashBurn
  expr: (1 - cohort_crash_free_ratio{release="2026.11.3"}) > (5 * 0.003)
  for: 5m
  labels:
    severity: page
    owner: release-manager
  annotations:
    summary: "Release 2026.11.3 burning crash budget at 5x - halt rollout"
    action: "Pause staged rollout via the store API; runbook mobile-cohort-halt."
```

What every rule here shares, and every rule you write should too: the condition is either a
burn rate against an SLO or a threshold on a resource with a named owner; `severity` encodes
routing, not vibes; annotations state impact in user terms, link a runbook that resolves, and
link a dashboard that shows the blast radius.

### 7.4 Deduplication and grouping

Deduplication is the difference between one incident and seventeen pages about one incident.

| Mechanism | What it does | Where it belongs |
| --- | --- | --- |
| Identity dedup | The same alert with the same labels does not re-fire while active | Alert system default; verify `for` and repeat intervals |
| Grouping | Alerts sharing labels (journey, service, region) collapse into one notification | Router config; group by journey, then by team |
| Inhibition | A root-cause alert silences dependent symptom alerts (region down inhibits 30 per-service alerts) | Router; define inhibition pairs deliberately |
| Flapping guard | `for` duration plus a repeat interval stops rapid on/off paging | Rule definition; 2m `for` on pages, 10m on tickets |
| Maintenance silences | Scheduled silences for planned work, with an owner and an expiry | Never a permanent silence; audit silences monthly |

Worked grouping example: the payment provider has a regional outage. Without grouping, on-call
receives: checkout burn page, payments burn page, webhook DLQ page, provider-timeout channel
alert, reconciliation-late ticket - five notifications, one cause. With grouping by journey and
an inhibition rule where `provider_outage` inhibits dependent downstream alerts, on-call gets
one page that says "payments provider degraded; checkout SLO burning; runbook: provider-outage",
plus the provider-outage cause alert as the second message. Same information, one eighth of the
noise. The first hour of the payment-provider-outage case in the postmortem library shows this
difference in practice.

### 7.5 Routing, escalation, and the alert review

Routing rules that keep pages honest:

- Route by `journey` or `service` label to the owning team, never by raw alert name. Alert
  names churn; ownership labels survive refactors.
- `severity: page` routes to the on-call paging tool with a 5-minute acknowledgment timeout,
  then escalates to the secondary, then to the manager. `severity: ticket` routes to the team
  queue. `severity: channel` posts to chat and pages nobody.
- Every page notification carries, in this order: impact sentence, runbook link, dashboard
  link, current value versus threshold. On-call reads exactly that before opening a laptop.
- Off-hours routing follows the same rules; the only difference is who holds the pager.

The quarterly alert review (implements R-SHP-41). Pull the alert statistics and answer four
questions per alert that fired:

| Question | Finding if the answer is bad | Action |
| --- | --- | --- |
| Precision: what fraction of firings led to real action? (F-20) | Under ~40%: noise or threshold too tight | Tune, add a confirmation window, or delete |
| Recall: what incidents were NOT caught by any alert? | Detected by users, support, or social media | Add or fix the missing symptom alert - this is the highest-value finding |
| Time-to-detect versus time-to-page | Page arrived late (slow windows too long) | Rebalance window pairs |
| Did the runbook resolve it? | Responder ignored the runbook or it was wrong | Rewrite the runbook from the actual resolution path |

Then delete something. An alert review that only adds alerts ends in a 400-rule system where
the page that matters arrives buried under the pages that do not.

## 8. Dashboard design and the three-second test

A dashboard has exactly one job during an incident: answer "is anything wrong" within three
seconds of opening it, and if yes, point at the wrong thing. Every panel that does not serve
that job is decoration that costs load time and attention.

### 8.1 The three-second test, run honestly

The test: hand the dashboard to an engineer who has never seen it and ask three questions.
Time each answer.

| Question | Pass condition | Common failure |
| --- | --- | --- |
| Is anything wrong right now? | One glance at the top row answers it | 40 panels of equal size; wrongness averages into invisibility |
| Which journey or tier is wrong? | The failing panel is labeled in user language ("Checkout", not "svc-checkout-2 pod 7") | Panels labeled by internal hostnames |
| Where do I go next? | Each failing panel links the runbook and the trace view | Dead end: the dashboard shows a red number and nothing else |

Run the test quarterly and after any dashboard edit. If a new owner needs a walkthrough to
pass, the dashboard fails, not the owner. Note that the same test doubles as the release
gate: "monitoring is live" (R-SHP-37 verification) means the three-second test passes on the
release-candidate build, not merely that a dashboard URL exists.

### 8.2 Layout rules

The layout that passes the test consistently:

```text
Row 1  JOURNEY HEALTH (the only row that can page your brain)
       One panel per user journey, wide, showing the SLO burn gauge plus the
       raw good/valid ratio. Color thresholds at budget 50% / 100%, not at
       arbitrary "looks red" values. A single "deploy markers" strip under
       the row so correlation is visible without a second dashboard.

Row 2  JOURNEY RED DETAIL
       Rate, error ratio by class, duration quantiles per journey, split by
       region and platform. Exemplar links to the trace view.

Row 3  TIER USE (one panel group per tier: edge, service, data, messaging)
       The saturation and error cells of the USE matrix (5.2). Utilization
       only where it helps interpret saturation.

Row 4  COST AND VOLUME (optional but recommended)
       Traffic volume, top error codes table, DLQ depth, and the platform
       cost panel. Errors by code as a top-N table beats 20 line charts.
```

Rules that keep the layout honest:

- Six to twelve panels per dashboard, hard limit. More than that and the three-second test
  fails by physics: nobody scans 40 panels in three seconds.
- One dashboard per journey plus one per tier. The "everything dashboard" that mixes browser
  metrics, Kafka lag, and pod CPU is where signal goes to hide.
- Time range defaults to the last 3 hours with a one-click "last 28 days" for budget review.
  The default range must match incident timescales, not quarterly-report timescales.
- Units and thresholds on the axis labels; a panel that shows "0.42" with no unit is a riddle.
- Annotations for deploys, flag changes, and migrations on the top row. Correlation is the
  first diagnostic question; make it free.

### 8.3 The per-tier USE dashboard template

| Panel | Metric | Why it earns its place |
| --- | --- | --- |
| Edge | RPS, 5xx ratio, p95/p99 latency, TLS expiry days | Reachability and the expiry time bomb |
| Service | Pod count vs. desired, restarts, CPU throttling, memory near-limit | The fleet is healthy before the code is healthy |
| Data | DB connections active/max, pool wait p99, replica lag, slow query count, disk left | The tier that saturates first in most web apps |
| Messaging | Produce/consume rates, backlog oldest-message age, consumer lag, DLQ depth | Queue age is the operational truth of async systems |
| Cache | Hit ratio, eviction rate, memory used | Sudden hit-ratio drops explain sudden latency jumps |

### 8.4 Dashboard antipatterns

| Antipattern | Why it fails | Correction |
| --- | --- | --- |
| The wall of graphs (40 panels) | Nothing is findable in an incident | 6-12 panels; archive the rest to a "deep dive" page |
| Averages everywhere | Tail pain invisible | Quantiles with explicit bucket sets |
| Internal hostname labels | On-call cannot map panel to user impact | Label in journey language; keep hostnames as a secondary axis |
| One mega-dashboard for the whole company | Cross-team noise; slow load | Per-journey and per-tier dashboards |
| Green dashboard, angry customers | Metrics measure components, not journeys | Journey SLI row on top (the "every component green" failure) |
| Panels nobody can act on | Attention drain; slower incident | Delete or move to a reference dashboard |
| No deploy annotations | Every incident starts with "did we change anything?" | Annotate deploys, flag flips, migrations automatically from CI |

## 9. Trace-based debugging: a full walkthrough

Traces answer the question logs cannot: where in a multi-service path did time go, and which
hop failed. This section walks one investigation end to end, using the same fictional system
as the log examples in section 3.

### 9.1 The setup

The system: an edge gateway, a checkout service, a payment adapter, a pricing service, and a
PostgreSQL primary. The symptom: checkout p99 latency rose from 1.1 s to 3.4 s over 20
minutes; error rate is flat; no deploy in the last 24 hours (checked via deploy annotations).

This is the "D up, E flat" pattern from 4.3: saturation somewhere without failure. RED says
users are slow but not failing. The question is where the seconds went.

### 9.2 Step 1: pick the worst requests, not a random one

Open the trace view filtered to `route=/orders`, `dur_ms > 2500`, last 30 minutes, and take
three exemplars - traces linked from the duration histogram's high buckets. Three, not one:
one trace is an anecdote; three traces that share a shape are a diagnosis.

The three traces all show this span tree (times are self-time + children):

```text
checkout.handle_order                3,412 ms total
|- auth.verify_token                   18 ms
|- pricing.quote                     2,110 ms  <-- dominant child, anomalous
|  |- pricing.db_query                 35 ms
|  |- pricing.http_call (tax svc)   2,050 ms  <-- outgoing call dominates
|  |     (upstream: 3 retries x ~680 ms each, all timeouts at 650ms)
|- payment.authorize                  990 ms   <-- longer than usual, includes
|  |                                              waiting on the same shared pool
|  |- payment.db_query                 12 ms
|- db.commit                           64 ms
```

Reading the tree: the checkout span itself is fast (the sum of small children); the pricing
service's call to the tax service is the anomaly - three timeout retries at 650 ms each.
Secondary finding: payment.authorize is slower than its own children suggest, meaning it
waited for something not shown - which will matter in step 3.

### 9.3 Step 2: confirm with the span metrics, not just anecdotes

Aggregate the same pattern over all requests: `traces_span_metrics` show
`pricing.http_call` p99 at 2.0 s for 18% of checkout requests, and retry count mean at 2.8.
Anecdote confirmed as pattern. This is why span metrics (metrics derived from trace spans)
earn their cost: they turn "the traces I happened to look at" into "the fraction of traffic
affected", which is the sentence you will put in the status update.

### 9.4 Step 3: find the second-order effect

The retry storm explains the latency, but why is payment slower too? Open a payment-authorize
trace and check its own spans: `payment.db_query` self-time is fine; the span waited 300 ms
in `pool.acquire`. The pricing service, busy retrying, holds more connections and rows hot;
the shared DB pool for the checkout service is saturated. This is the USE row for "connection
pool" firing as a second-order effect of the retry storm - cause and symptom on one page.

### 9.5 Step 4: descend into logs at the failing hop

Filter logs by the pricing service, `err` present, matching trace IDs from the exemplars:

```json
{"level":"warn","svc":"pricing","msg":"tax.quote.retry","attempt":2,
 "err":"http.timeout","provider":"tax_svc","dur_ms":650,
 "req_id":"f47ac10b-58cc-4372-a567-0e02b2c3d479"}
```

The WARN line from the level contract in 3.3 (handled degradation) plus the provider field
gives the hypothesis: the tax service is timing out. Its own RED dashboard confirms: the tax
service is at 100% CPU utilization with a deep run queue - it was scaled to 2 replicas during
a cost cut three weeks ago, and today's traffic is 1.7x the average.

### 9.6 Step 5: mitigate, then verify with RED

Mitigation in order of speed: scale the tax service replicas 2 to 6 (kills the saturation),
lower the pricing-service retry count to 1 with a 250 ms budget (kills the retry amplification
while the scale-up rolls), and confirm pool wait p99 returns under 50 ms. Verification is RED
on the checkout journey, not the tax service's CPU: the incident is over when the user-facing
p99 is back under 1.2 s, not when the resource looks calm.

Total elapsed time in this walkthrough, from dashboard to mitigation: about 12 minutes for an
engineer fluent in the drill. The same incident without traces is a 45-90 minute log-grepping
session across four services - the difference is the trace tree, which shows the 2,050 ms
child in one screen instead of four timestamp comparisons.

### 9.7 What makes traces work (and what quietly breaks them)

| Requirement | How it breaks | Symptom of breakage |
| --- | --- | --- |
| Context propagation at every hop (3.4) | Queue/async boundary drops headers | Trace ends at the producer; "no trace found" during incidents |
| Consistent span naming (`svc.operation`) | Ad-hoc names per service | Span metrics and queries miss half the spans |
| Sampling that keeps errors and slow requests (tail sampling) | Head sampling 1% keeps the boring 1% | The interesting traces are exactly the missing ones |
| Span attributes for route, provider, status class | Free-text tags | Cannot slice latency by route or dependency |
| Versioned instrumentation | Library upgrades rename spans silently | Dashboards flatline or double-count after upgrades |

If you have traces that end at queue boundaries, fix propagation before adding any other
observability feature; a partial trace is worse than none, because it teaches the team that
the trace view lies.

## 10. The on-call runbook: template and filled example

A runbook is the answer to "what do I do now" written by a calm version of the team for a
panicked version of one engineer. Appendix J in reference-appendices-part-05.md carries three
short runbooks (error spike, database saturation, payment provider outage); this section gives
the full template those follow and one filled example. Every `runbook_url` on a page alert
(R-SHP-39) should lead to a document in exactly this shape.

### 10.1 The template, field by field

```text
# Runbook: <alert name>

## What this page means            (3 lines: the symptom in user terms)
   What users are experiencing right now, and roughly how much of the
   journey is affected. If you cannot state impact after reading this,
   the runbook is broken - fix it after the incident.

## First 5 minutes                 (the drill, not the diagnosis)
   1. Open the dashboard: <link>  Confirm the panel that fired.
   2. Check deploy annotations: any deploy, flag flip, or migration in
      the last 24h? (If yes: lean rollback per the decision tree in
      references/release.md section 1.)
   3. Declare in the incident channel: "<alert> fired, impact is <X>,
      investigating" - even before you know the cause.
   4. If impact is severe (see thresholds below), page the incident
      commander. Do not wait for a full diagnosis to escalate.

## Diagnosis drill                 (ordered fastest-signal-first)
   1. Journey RED: which journey, which class of failure?
   2. Tier USE: which resource is saturated or erroring?
   3. Traces: three exemplars of slow/failed requests; which hop?
   4. Logs by req_id at that hop: what does the error say?

## Mitigations                     (ordered fastest-and-safest first)
   Each mitigation: what it does, how to do it (exact command or link),
   how to verify it worked, and when NOT to use it.
   1. Roll back the last deploy (if correlated): <command/link>
   2. Scale the saturated tier: <command/link>
   3. Disable the affected feature via kill switch: <flag name/link>
   4. Shed load / enable degraded mode: <how>

## Escalation                      (who, when, how)
   - No improvement in 15 min with a mitigation applied: page secondary.
   - Data integrity suspected: page the on-call DBA immediately.
   - Public visibility: switch comms to the incident commander.

## Verification                    (how you know it is over)
   The incident is over when <journey SLI> is back under <threshold>
   for <15 minutes>, NOT when the resource dashboard looks calm.

## Aftermath
   - Preserve evidence: <what to snapshot before it rotates>
   - Timeline: <link to the incident doc template>
   - Postmortem: <link to the template; due within 5 working days>
   - Update this runbook: what did you learn that the next responder needs?

## Metadata
   Owner: <team>   Review cadence: quarterly and after every use
   Last drill: <date and result>   Last real use: <incident link>
```

The two most-skipped fields are Verification and Aftermath - both are what separate an
incident that ends from an incident that fades out. "We scaled it" is not verification; "the
checkout SLI is back above target and the burn alert cleared" is.

### 10.2 Filled example: checkout availability fast burn

The example pairs with alert one in section 7.3.

```text
# Runbook: CheckoutAvailabilityFastBurn

## What this page means
   Customers cannot complete purchases: the checkout success ratio is
   burning the 28-day error budget at 14.4x pace (page) or 6x pace
   (would be a ticket; you are holding the page, so assume real impact).
   Expect support tickets within minutes and social posts within 20.

## First 5 minutes
   1. Open https://dashboards.example.internal/checkout-journey
      Confirm Row 1: which journey panel fired, and is burn rising?
   2. Check the deploy strip: any deploy/flag/migration in 24h?
      YES -> bias hard toward rollback (step M1) and diagnose after.
   3. Post in #inc-checkout: "CheckoutAvailabilityFastBurn, burn <X>x,
      impact <est. orders/min>, investigating."
   4. If burn > 14.4x for 10+ min or orders/min down > 50%: page the
      incident commander now.

## Diagnosis drill
   1. Journey RED row: 5xx? 4xx spike? latency? provider timeouts?
   2. Error top-N table: which err code leads? provider.* codes point
      to the payment path; db.* point to the data tier.
   3. Tier USE (data row): pool wait p99, replica lag, lock waits.
   4. Trace exemplars: which hop owns the duration? Follow 9.2-9.5.

## Mitigations (fastest-safest first)
   M1 Roll back the last deploy (if annotated correlation):
      ./scripts/rollback.sh checkout <previous-tag>   (verified in staging
      last cycle; see the N/A honesty record if this line is stale)
      Verify: burn gauge falls within 10 min of rollout completion.
   M2 Kill-switch the new checkout path (if checkout_v2 flag on):
      flip flags/checkout_v2 to off (link to flag console)
      Verify: 4xx/5xx on /orders falls; old path latency is normal.
   M3 Scale the checkout tier +1 (if USE shows saturation, no deploy):
      ./scripts/scale.sh checkout +2
      Verify: pool wait p99 < 50ms; queue depth drains.
   M4 Payment provider suspected (provider.* errors, provider status
      page degraded): enable fallback provider (runbook: provider-failover)
      Do NOT use M4 for db.* errors; failover will not help and adds risk.

## Escalation
   - No improvement 15 min after a verified mitigation: page secondary on-call.
   - Suspected data integrity (duplicate charges, lost orders): page DBA now.
   - Press/social visibility: hand comms to incident commander; status page
     update within 15 min of declaration (R-SHP-58 communication rules).

## Verification
   Incident over when: checkout success ratio back above 99.9% trailing
   1h AND CheckoutAvailabilityFastBurn cleared AND support ticket inflow
   back to baseline. Post a "recovered" note with the mitigation used.

## Aftermath
   Preserve: the top-N error table, three trace exemplars, the flag states.
   Timeline in the incident doc; postmortem due in 5 working days.
   Update this runbook with the mitigation that actually worked.

## Metadata
   Owner: checkout team   Cadence: quarterly + after every use
   Last drill: 2026-02-20 (M1 verified in 9 min)   Last use: INC-412
```

### 10.3 Runbook quality bar

| Check | Why |
| --- | --- |
| Every command was executed by a human at least once (drill or incident) | Untested commands fail under pressure in creative ways |
| Mitigations are ordered by speed-and-safety, and say when NOT to use them | The wrong mitigation at 3 a.m. is how incidents double |
| Verification is an SLI statement, not a feeling | "It looks fine" extends incidents by hours |
| Links resolve; dashboards and flag consoles are reachable from on-call networks | A runbook that 404s during an incident is worse than none |
| The runbook names its owner and was reviewed within the last quarter | Stale runbooks actively mislead |

Drill the runbook: once per quarter, pick an alert, execute its first-5-minutes and one
mitigation in staging, and record the date in the metadata block. The drill log is also the
evidence for the rollback-rehearsed criterion in the go/no-go records (D-01 and the R-SHP-NA
handoff format in the rules catalog, section 9).

## 11. Observability cost control: cardinality, sampling, retention

Observability platforms charge roughly per unique time series (metrics), per gigabyte ingested
(logs and traces), and per month retained. Costs therefore grow with traffic and with every
unconsidered label - which means unmanaged observability cost grows faster than the product.
This section gives the three levers and the guardrails that keep them pulled.

### 11.1 Cardinality: the metric cost multiplier

A time series is one unique combination of metric name plus every label value. The cost math:

```text
series = product of (values per label) over all labels

Example that went wrong:
  http_requests_total{route, status, user_id, order_id, region, pod}
  routes 40 x statuses 5 x user_id unbounded x order_id unbounded
       x regions 6 x pods 30
  -> effectively unbounded: every order and user creates new series.
     At 100k orders/day this is 100k x 5 x 6 x 30 = 90M series/day.
  Correct version: drop user_id and order_id from metrics (they belong
  in logs and traces), template the route, class the status:
  40 x 5 x 6 x 30 = 36,000 series/day - 2,500x smaller.
```

Rules that keep series bounded:

- Metrics carry fixed-cardinality labels only: route template, status class, region,
  deployment version, provider name, flag state for the few flags that matter. IDs of users,
  orders, sessions, and paths never appear in metric labels; they appear in logs and traces.
- Route templates (`/orders/{id}`) are enforced at instrumentation, not by convention; an
  untemplated 404 path (`/favicon.ico`, `/wp-admin`) is a classic silent cardinality bomb.
- Watch the "top series churn" panel weekly (most platforms expose series creation rate). A
  spike in new-series creation is a bug shipping; catch it before the invoice does.
- High-cardinality needs are usually trace-shaped or log-shaped: if you find yourself adding
  an ID to a metric, ask which query needs it and route that query to logs or traces instead.

### 11.2 Sampling: pay full price only for what you need

| Signal | Default policy | Rationale |
| --- | --- | --- |
| Metrics | No sampling (aggregation is the sampling) | The aggregation IS the cost control; keep labels fixed |
| Traces | Tail sampling: keep 100% of errors, 100% of p99-latency requests, 5% baseline of the rest; cap at a per-second rate | Errors and slow requests are the diagnostic gold; baseline samples keep comparison possible |
| Logs | Per section 3.5: errors 100%, info requests 10%, business events 100% | Business events are the SLI truth layer and are cheap relative to request logs |
| Spans within a trace | Keep whole traces, drop partial ones at the collector | A partial trace wastes bytes and misleads (9.7) |

Tail sampling requires keeping spans in memory until the trace completes; size the collector
for the longest expected trace (slow requests are, by definition, the ones that hold memory
longest). If tail sampling is not available, head-sample at 10% plus an always-on 100% error
path via the error-recording tool (the Sentry-class fallback in sources/devops-repos.md).

### 11.3 Retention: match memory span to question span

Every question has a natural time horizon; paying to store data past that horizon is waste.

| Question class | Horizon | Retention |
| --- | --- | --- |
| Is it broken now? (incident response) | Minutes to hours | Full fidelity for 7-14 days |
| What changed this week? (post-release review) | Days to weeks | Full fidelity for 30 days, then sampled or downsampled |
| Is this better than last quarter? (SLO trends, capacity) | Months | Metrics downsampled to 1-5 minute resolution for 13 months |
| Annual capacity and budget planning | A year | Aggregates only |
| Compliance and audit (who changed what) | Contract-defined | Audit events, not raw logs - keep the event stream, not the exhaust |

Downsampling (keeping coarse aggregates after the fine-grained window expires) preserves the
SLO and trend questions at a fraction of the cost. Delete on schedule, and put the schedule in
the platform config where it is reviewable - "we will clean it up later" is how teams end up
paying for 2019's DEBUG logs forever.

### 11.4 The cost review: a quarterly, 30-minute ritual

| Step | Question | Typical finding |
| --- | --- | --- |
| 1 | Which service or team is the top ingester by signal? | One service is 40% of log volume from an INFO-in-a-loop (3.3) |
| 2 | What is the series count trend per service? | A new deploy tripled series via a bad label |
| 3 | Which dashboards were opened in the last 90 days? | Half the dashboards have zero views; archive them |
| 4 | Which alerts fired and which were acted on? | Also the R-SHP-41 alert review; run both rituals together |
| 5 | Are retention windows still matched to the question table in 11.3? | Someone raised a retention for one query and never lowered it |
| 6 | What did sampling actually save versus full ingestion? | Quantify in the review note; it justifies keeping the samplers |

Ship one cost reduction per review, however small. A quarterly 10-20% reduction with zero
lost diagnostic capability is the steady-state goal; a 2x annual increase with the same
capability is failure. The honest exception is the quarter you instrument a new critical
journey - spend deliberately there, and say so in the review note.

### 11.5 Cost antipatterns

| Antipattern | Why it fails | Correction |
| --- | --- | --- |
| Storing everything because storage is cheap | Ingest and query costs are not storage costs | Apply the 11.2 and 11.3 tables |
| Logging request and response bodies at INFO | Volume explodes; personal data sneaks in | Log the completion event with fields (3.1); keep bodies in DEBUG if ever |
| Untemplated route/URL labels | Silent cardinality explosion | Template at the instrumentation layer |
| 100% trace capture | Cost scales with success, not with problems | Tail sampling (11.2) |
| Deleting logs to save money without a sampling design | Lose the error evidence exactly when needed | Sample the boring tiers, never the errors |
| One-person cost knowledge | The invoice surprises everyone | Quarterly review with the per-team top-N published |

## 12. Supplements: logging across clients, jobs, and the frontend

Sections 2 through 11 cover the server-side core. Three surfaces need their own conventions
because their constraints differ: batch and streaming jobs, browser frontends, and mobile
clients. Each subsection keeps the same schema (3.1) and level contract (3.3); only the
emission details change.

### 12.1 Batch and streaming jobs

Jobs have no request, so the correlation unit is the job run. Conventions:

- `req_id` = one UUID per run, generated by the scheduler and passed through the job context.
  Every line of the run carries it; a run is then as traceable as a request.
- Emit a run-start line (`job.started`), a per-item summary every N items or 60 seconds
  (`job.progress`, with counters, never per-item at INFO), and a run-end line
  (`job.completed` or `job.failed`) with totals, duration, and failure samples - the shape of
  the invoice-batch example in 3.6.
- Item-level failures log at ERROR with the item ID in a field (`item_id`), not in prose, and
  a failure budget: if more than X% of items fail, the run fails fast instead of burning
  through a poisoned input at full speed (pairs with the DLQ control, PR-025).
- Streaming consumers: `req_id` comes from the message header (3.4); the consumer logs the
  partition and offset on error so a replay is one query away. Backlog age, not consumer
  feelings, is the health signal (USE row for queues, 5.2).

```json
{"level":"info","svc":"invoice-batch","msg":"job.progress","req_id":"9b2d5f6e",
 "processed":3500,"failed":3,"throughput_per_sec":118,"elapsed_ms":29600}
```

One progress line per minute is a feature: it bounds volume and still shows pace and
failure rate on a chart.

### 12.2 Browser frontends

The browser is a distributed system you do not control. Conventions:

- Session correlation: generate a `session_ref` at load, persist per tab, and attach to every
  log and error event. Frontend `req_id` comes from the API response header (3.4) - log the
  backend req_id with the frontend event so a support ticket jumps from click to backend trace.
- Log at the boundaries: unhandled errors (ERROR), failed core API calls with status and
  duration (ERROR if the journey fails, WARN for retry-succeeded), route transitions on
  critical journeys (INFO), and Web Vitals (metric-like events: LCP, INP, CLS).
- Never log at DEBUG in production bundles by default; ship a build without verbose paths and
  enable a dynamic debug mode behind a flag for support sessions.
- Scrub at emission: route templates again (no IDs in `route`), no input values ever logged
  (the checkout card number appears in zero frontend log lines), and respect the consent
  framework (PR-087) before any non-essential telemetry fires.
- Volume discipline: sample non-error frontend logs at 5-10%; errors are 100%. A popular
  frontend can otherwise out-log the entire backend fleet.

```json
{"ts":"2026-03-14T09:11:58.210Z","level":"error","svc":"web-checkout",
 "env":"prod","ver":"fe-2026.11.3","session_ref":"s_7fb1c2","page":"/checkout/pay",
 "req_id":"f47ac10b-58cc-4372-a567-0e02b2c3d479","msg":"api.request_failed",
 "api":"/orders","status":502,"dur_ms":3140,"err":"network_or_server",
 "user_agent_class":"mobile_safari"}
```

The line links the click to the backend request ID that section 3.6's good line carries - one
query joins them, which is the whole point.

### 12.3 Mobile clients

Mobile adds release cohorts and OS constraints:

- Every line carries `app_ver`, `os_ver`, `device_class`, and `locale`. The release cohort is
  the primary slicing dimension for any crash or ANR discussion (SLO 4 in 6.4, record D-03).
- Crash and ANR reports are the ERROR tier: 100% capture via the crash SDK, symbolicated, with
  the breadcrumb trail (last 20 user actions and API calls) attached.
- Local log buffers ship on crash only (breadcrumbs), never as a continuous stream: battery,
  bandwidth, and privacy all forbid streaming device logs.
- Network failures are logged with the backend req_id when the response arrived, and with
  `err:"no_response"` plus the attempted host when it did not - the no-response bucket is how
  you discover carrier and DNS issues that never reach server metrics.

### 12.4 Cross-surface checklist

- [ ] One correlation ID chain: browser/mobile session_ref -> edge req_id -> services -> queue -> workers.
- [ ] Same schema fields on every surface (`ts`, `level`, `svc`, `env`, `ver`, `msg`, `err`).
- [ ] IDs of people and entities are fields on logs/events, never metric labels, never prose.
- [ ] ERROR tier is 100% captured on every surface; the sampling applies to the boring tiers only.
- [ ] Frontend and mobile respect consent rules before non-essential telemetry (PR-087).
- [ ] A support ticket can start from a user-visible request ID or session_ref and land on the
      full server trace in one query. Test this once per release cycle with a real ticket.

## 13. More alert rules and the alert review checklist

Section 7.3 showed five rules. Three more cover the SLI types the first five did not: a
latency-SLO page, a freshness alert for data pipelines, and a correctness alert for
reconciliation. Then the checklist that reviews any rule before it ships.

### 13.1 Latency-SLO page (pairs with SLO 2)

```yaml
# Search latency: the fast-burn page for the 800ms latency SLO.
# Bad fraction = share of valid queries over 800ms; allowed = 0.01.
- alert: SearchLatencyFastBurn
  expr: |
    (
      sum(rate(search_duration_seconds_count{le="0.8"}[1h]))
      / sum(rate(search_duration_seconds_count[1h])) < 0.99
      and
      sum(rate(search_duration_seconds_count{le="0.8"}[5m]))
      / sum(rate(search_duration_seconds_count[5m])) < 0.99
    ) and (burn_over(1h) > 14.4)
  for: 2m
  labels:
    severity: page
    journey: search
  annotations:
    summary: "Search latency burning fast - 1% slow-budget at 14.4x pace"
    impact: "Search results feel broken-slow for a growing share of users."
    runbook_url: "https://runbooks.example.internal/search-latency"
    dashboard_url: "https://dashboards.example.internal/search-journey"
```

Note the ratio form: for latency SLOs the burn rate compares the slow-share against the
allowed slow-share (1% here), exactly as 7.2 defines. The histogram's `le="0.8"` bucket does
the counting; the SLO threshold and the histogram bucket must match - a 0.8-second SLO on a
histogram whose top bucket is 2.5 seconds cannot compute the SLI, so pick buckets when the
SLO is chosen, not after.

### 13.2 Freshness alert for a data pipeline (pairs with SLO 3)

```yaml
# Invoice freshness: reconciliation is the measurement; backlog age is the
# cause signal. The freshness burn is the symptom; it pages data on-call.
- alert: InvoiceFreshnessBurn
  expr: (1 - invoices_visible_within_15m_ratio[1h]) > (6 * 0.005)
  for: 10m
  labels:
    severity: page
    journey: invoicing
  annotations:
    summary: "Invoice ledger freshness burning - invoices arriving late"
    impact: "Customer dashboards show stale invoice state."
    runbook_url: "https://runbooks.example.internal/invoice-freshness"
    action: "Check backlog oldest-message age; replay procedure is step M2."

# The cause companion: backlog age tickets rather than pages, unless age
# exceeds the hard threshold where the burn will certainly follow.
- alert: InvoiceBacklogAgeHard
  expr: queue_oldest_message_age_seconds{queue="invoices"} > 1800
  labels:
    severity: ticket
  annotations:
    summary: "Invoice queue oldest message over 30 minutes"
```

The pattern to copy: the symptom (freshness burn) pages; the cause (backlog age) tickets -
except when the cause value is so bad the symptom is mathematically certain, in which case the
cause alert escalates to a page so you learn about the problem before the SLI does.

### 13.3 Correctness alert for reconciliation (pairs with SLO 3's correctness SLI)

```yaml
# Reconciliation gap: attempted vs reconciled payments over the last hour.
# Correctness failures do not self-heal; even a small sustained gap pages.
- alert: PaymentReconciliationGap
  expr: |
    (payment_attempted_total[1h] - payment_reconciled_total[1h])
    / payment_attempted_total[1h] > 0.002
  for: 15m
  labels:
    severity: page
    journey: payments
  annotations:
    summary: "Payment reconciliation gap over 0.2% for 15 minutes"
    impact: "Money state may be inconsistent between systems."
    runbook_url: "https://runbooks.example.internal/recon-gap"
    action: "Freeze ledger-affecting releases (see the go/no-go library, D-02)."
```

Threshold rationale: 0.2% of payment volume in a sustained gap is a handful of real
transactions on a small product and thousands on a large one - either way it is not noise,
because successful reconciliations do not fluctuate this way. Correctness alerts are the one
family where "pages early, pages quiet" is the correct bias.

### 13.4 The pre-ship alert rule checklist

Run for every new or edited rule before it merges; the release-readiness gate for alerts:

- [ ] Is this a symptom (journey SLI burn) or a cause (resource/component threshold)? Is the
      severity consistent with 7.1 (symptoms page, causes mostly do not)?
- [ ] Does the condition have a confirmation window or `for` duration that filters blips?
- [ ] Does the annotation state user impact in one sentence a non-engineer could read?
- [ ] Does `runbook_url` resolve, and does the runbook's first-5-minutes reference this alert
      by name (10.1)?
- [ ] Is there a dashboard link that shows the blast radius, and does that dashboard pass the
      three-second test (8.1)?
- [ ] Who owns the alert, and does the ownership label route to a team, not a person?
- [ ] If the alert fired at this moment, would the on-call know within 30 seconds which users
      are affected and what to try first? If not, the rule is not ready.
- [ ] Is the metric behind the rule bounded in cardinality (11.1) so the rule cannot silently
      die from label churn?
- [ ] Was this rule tested by injecting a synthetic failure in staging (the alert-firing proof,
      R-SHP-39's page-test requirement)?

### 13.5 The on-call handover and the weekly noise report

Two small rituals keep alert health visible between quarterly reviews:

- The handover note (per shift rotation): pages that fired, actions taken, any alert the
  outgoing engineer found useless or misleading. Three lines each; feeds the quarterly review.
- The weekly noise report (automated): top firings with zero actions, alerts inhibited more
  than 20% of the week, and alerts whose runbook link failed a link check. Anything appearing
  four weeks in a row gets tuned or deleted at the next review - automatically, no debate.

## 14. A filled dashboard definition and a second trace walkthrough

### 14.1 The checkout journey dashboard, defined

The Row-1/Row-2 layout of 8.2, expressed as a concrete definition (generic JSON schema,
Grafana-like). Twelve panels, hard-capped:

```json
{
  "title": "JOURNEY - Checkout",
  "time": { "from": "now-3h", "to": "now" },
  "tags": ["journey:checkout"],
  "panels": [
    { "id": 1, "type": "gauge", "title": "SLO burn: checkout availability",
      "target": "burn_rate_28d(journey=checkout)",
      "thresholds": [ { "v": 0, "color": "green" },
                      { "v": 0.5, "color": "yellow" },
                      { "v": 1.0, "color": "red" } ],
      "links": [ { "title": "Runbook",
                   "url": "https://runbooks.example.internal/checkout-availability" } ] },
    { "id": 2, "type": "stat", "title": "Success ratio (1h)",
      "target": "success_ratio(journey=checkout, window=1h)" },
    { "id": 3, "type": "timeseries", "title": "Attempts and completions per minute",
      "targets": ["checkout_attempt_total", "checkout_completed_total"] },
    { "id": 4, "type": "timeseries", "title": "Error ratio by class",
      "targets": ["ratio(status_class=4xx)", "ratio(status_class=5xx)"] },
    { "id": 5, "type": "timeseries", "title": "Duration p50/p95/p99",
      "targets": ["quantile(0.50)", "quantile(0.95)", "quantile(0.99)"] },
    { "id": 6, "type": "timeseries", "title": "By region and platform",
      "targets": ["ratio by (region, platform)"] },
    { "id": 7, "type": "table", "title": "Top error codes (1h)",
      "target": "topn(err, 10, by=count)" },
    { "id": 8, "type": "timeseries", "title": "USE - pool wait p99 and DB connections",
      "targets": ["db_pool_wait_seconds_p99", "db_connections_active/max"] },
    { "id": 9, "type": "timeseries", "title": "USE - provider latency and timeouts",
      "targets": ["provider_duration_p99", "rate(provider_timeouts)"] },
    { "id": 10, "type": "timeseries", "title": "Volume and capacity",
      "targets": ["orders_per_minute", "checkout_replicas_ready"] },
    { "id": 11, "type": "timeseries", "title": "Cost panel",
      "targets": ["observability_bytes_ingested{svc=checkout}"] },
    { "id": 12, "type": "annotations", "title": "Deploys, flags, migrations",
      "sources": ["ci-deployments", "flag-console", "migration-log"] }
  ]
}
```

Panel-by-panel rationale: 1-2 answer "is anything wrong" in one glance with budget-anchored
colors; 3-6 answer "which slice"; 7 names the failure; 8-9 carry the two USE rows that fire
first for checkout (data tier, payment provider); 10 distinguishes traffic growth from
degradation; 11 keeps cost visible at the team level (11.4's ritual depends on it); 12 makes
correlation free. Every panel is here because a real incident needed it; the quarterly review
deletes any panel no incident needed in two consecutive quarters.

### 14.2 Second walkthrough: an async job that silently loses work

Setup: the fulfillment service consumes order events from a queue; support reports that 3
orders from yesterday have no shipment record. No alert fired: the consumer is healthy, the
queue is empty, RED on the consumer is green.

Why no signal fired: the failure was per-message, the consumer retried twice, then acknowledged
and moved on - the poison message went to the DLQ, and DLQ depth alerting was configured for
"depth > 100" (a batch threshold), so three messages never tripped it. This is a correctness
failure invisible to availability metrics; the SLO menu (6.1) calls it out, and the postmortem
library has two cases with exactly this shape.

The trace-based path, adapted to async:

1. From the order ID, query traces by `msg_header.req_id` for that order's `order.placed`
   event. The trace continues through the producer into the queue span and then...
2. ...it stops. No consumer span exists for that trace. "Trace ends at the queue" (9.7) is
   itself a diagnosis: either the consumer never received it, or received and dropped it
   before starting a span.
3. The DLQ query for that req_id finds the message: `delivery_attempts: 3`,
   `last_error: "shipment.sku_not_found"`. The consumer logs at ERROR confirm the same code.
4. Root cause: a pricing bug created a temporary SKU alias; fulfillment could not map it.
   Frequency: 0.02% of orders over the affected window - real money, tiny rate, invisible to
   every threshold alert.
5. Mitigation: replay the 214 DLQ messages after deploying the SKU-mapping fix; verify with
   the reconciliation SLI (`orders.placed` vs `orders.fulfilled`) returning to 1.0 minus its
   allowed gap.
6. Prevention, in observability terms: DLQ depth alert becomes "DLQ depth > 0 for money-path
   queues" (13.2's escalation principle) and the fulfillment journey gets a correctness SLI,
   because availability metrics structurally cannot catch a 200-with-wrong-outcome failure.

The lesson generalizes: when "no alert fired but users report a failure", check whether the
failure mode is per-item correctness rather than per-request availability, and whether any
SLI in 6.1's menu covers it. If not, that is the missing SLI.

## 15. A cost case study and the SLO review meeting agenda

### 15.1 Case study: halving the observability bill without losing anything

Fictional composite: a 40-service product ingesting 2.1 TB/day of logs, 900 GB/day of traces,
and 41M active metric series. Monthly observability invoice: $86,000 and rising 15% per month.
The team that owns the product did not change anything; the platform team ran the 11.4 ritual
over three quarters with these results:

| Lever | Action taken | Before | After | Saving |
| --- | --- | --- | --- | --- |
| Log sampling (3.5) | INFO request completions 100% -> 10% deterministic on req_id; DEBUG tier deleted from two chatty services | 2,100 GB/day | 780 GB/day | 59% of log cost |
| Log retention (11.3) | 90-day full retention -> 14 days full, then 30 days of 1%-sampled archive, 90 days downsampled aggregates | (multiplier) | (multiplier) | 31% of storage cost |
| Trace tail sampling (11.2) | Head 10% -> tail: 100% errors, 100% p99-slow, 2% baseline | 900 GB/day | 120 GB/day | 87% of trace cost |
| Cardinality (11.1) | Removed `user_id` and raw-path labels from three services' metrics; templated routes | 41M series | 12M series | 71% of metric cost |
| Dashboard hygiene (8.4) | Archived 23 of 51 dashboards; deleted 61 never-acted-on alerts | (query load) | (query load) | 20% of query cost |

Total: invoice to $41,000/month, while diagnostic capability measurably improved - error
traces went from 10% head-sampled to 100% captured, and the top-N error table replaced 14
per-error line charts nobody read. The two lessons that transfer:

1. The biggest costs were the default settings, not the product's needs. Nobody chose 100%
   INFO logging; the emitter default did.
2. Every reduction was paired with a capability check ("can we still answer 2.2's ten
   questions?") before it shipped, and two proposed cuts were rejected for that reason - the
   1%-sampled archive was kept at 10% because support queries needed a working sample, and
   baseline trace sampling was kept at 2%, not 0.5%, because capacity planning used it.

The rejected cuts are as instructive as the accepted ones: cost review is not austerity; it
is paying for signal instead of exhaust.

### 15.2 The SLO review meeting agenda (quarterly, 45 minutes)

Attendees: service owner, product owner for the journey, on-call representative, platform
representative. Output: revised SLO doc, revised policy, action items with owners.

```text
1. (10 min) Budget report: every journey's spent %, burn events in the quarter,
   and every exception taken under the policy. Confirm the math is auditable.
2. (10 min) Incident retrospective against SLOs: which incidents the burn alerts
   caught (recall), which they missed (the 7.5 table), page precision numbers.
3. (10 min) SLI validity: any "valid events" exclusions that grew? Any failure
   mode (correctness, freshness, quality) with no SLI? Any SLI nobody acts on?
4. (10 min) Targets and windows: is the target still ambition minus user need?
   Capacity or product changes that shift the target? Any target that was never
   once in danger - candidates for tightening - or never once met?
5. (5 min) Alert and dashboard debt: deletions from 13.5 and 8.4, runbook drill
   results, one cost number from 15.1.
6. (Homework) Revised SLO document circulated within 3 days; dissent recorded
   in the doc, not in hallway conversations.
```

The meeting's job is to keep the SLO set small, honest, and consequential. The fastest way to
detect SLO theater is to ask each attendee, in the meeting, "what decision did these numbers
change this quarter?" Silence means the set is decoration, and the fix is fewer, sharper
objectives - not more meetings.

## 16. Cross-references and adoption checklist

### 16.1 Where each topic continues elsewhere in the skill

| Topic in this file | Continues in |
| --- | --- |
| Rollback decision tree and flag mechanics behind mitigations M1-M4 | [release.md](release.md), sections 1-2 |
| Migration safety when the data tier is the suspect | [release.md](release.md), section 3 |
| Normative monitoring and alerting obligations (R-SHP-37..44) | [../rules/release-rule-catalog.md](../rules/release-rule-catalog.md), section 5 |
| N/A honesty when an agent cannot verify observability | [../rules/release-rule-catalog.md](../rules/release-rule-catalog.md), section 9 |
| Canary rollout where burn-rate expressions are the abort criteria | [../workflows/deployment-workflows.md](../workflows/deployment-workflows.md), workflow 4 |
| Incident first hour and the blameless postmortem | [../workflows/deployment-workflows.md](../workflows/deployment-workflows.md), workflows 8-9 |
| Worked postmortems where observability gaps were the cause | [../examples/incident-postmortem-library.md](../examples/incident-postmortem-library.md) |
| Go/no-go decisions that consumed the budgets and policies defined here | [../examples/go-no-go-decision-library.md](../examples/go-no-go-decision-library.md) |
| Structured logs as a control card with failure modes | [production-readiness-controls-part-03.md](production-readiness-controls-part-03.md) (PR-035) |
| Dead letter queues feeding the freshness and DLQ alerts | [production-readiness-controls-part-02.md](production-readiness-controls-part-02.md) (PR-025) |
| Kill switches behind mitigation M2 | [production-readiness-controls-part-04.md](production-readiness-controls-part-04.md) (PR-044) |
| Load testing that sets the latency thresholds your SLOs need | [production-readiness-controls-part-01.md](production-readiness-controls-part-01.md) (PR-018) |
| Short runbooks for three common pages | [reference-appendices-part-05.md](reference-appendices-part-05.md), Appendix J |
| Metric formulas (Apdex, availability, alert precision, p95, error budget) | [reference-appendices-part-01.md](reference-appendices-part-01.md), Appendix A |
| Tool-level practice for Prometheus, Grafana, Sentry, OpenTelemetry Collector | [../sources/devops-repos.md](../sources/devops-repos.md) |
| Quick Q&A on monitoring and go/no-go checklists | [../faq/ship-faq.md](../faq/ship-faq.md), sections 1 and 5 |
| The full pre-launch sweep this file's checks slot into | [../checklists/103-production-readiness-checklist.md](../checklists/103-production-readiness-checklist.md) |

### 16.2 The adoption checklist

Do not adopt this file's practices all at once. The order below is chosen so each step makes
the next one cheaper, and each step is independently useful:

1. Week 1: adopt the log schema (3.1) and the level contract (3.3) in the logging wrapper for
   one critical service. Nothing else. Value: the next incident in that service is one query.
2. Week 1-2: propagate the request ID through that service's path including the queue hop
   (3.4). Value: support tickets become one-query investigations.
3. Week 2: build the journey dashboard for the release-critical journey (8.2, 14.1) with
   deploy annotations. Value: "is anything wrong" gets a three-second answer.
4. Week 3: define one SLI and one SLO for that journey, with the one-page error budget policy
   (6.3). Value: the reliability-versus-features argument gets an arbitrator.
5. Week 3-4: implement the two burn-rate alerts for that SLO and page-test them (7.3, 13.4).
   Value: pages arrive when budgets are dying, not when graphs wiggle.
6. Week 4: write the runbook in the 10.1 shape for that alert and drill the first five
   minutes once in staging. Value: the next page has a calm script.
7. Month 2: add the USE rows (5.2) for the tiers behind the journey, and tail sampling for
   traces (11.2). Value: latency mysteries become hop-level answers.
8. Month 3: extend to the second journey, and run the first quarterly review (15.2) plus the
   first cost review (11.4). Value: the system starts maintaining itself.

A team that stops after week 4 already has the highest-value subset: one journey, instrumented,
measured against a budget, with a runbook. Everything else in this file deepens that spine.

### 16.3 A note on honesty

Observability has a failure mode the rules catalog names for agents and that applies to teams
too: claiming coverage that does not exist. A dashboard nobody opens, an alert that has never
been page-tested, an SLO with no policy, a runbook with untested commands - each is a green
tick hiding an N/A. The skill's standard (R-SHP-NA) is the same for teams: report what was
verified with evidence, what could not be verified and why, and who must verify it next. This
file's checklists are written to produce that kind of report; use them that way.

## 17. Worked numbers: burn-rate drills and budget arithmetic

Alert thresholds and budget math are easy to get subtly wrong, and a subtly wrong threshold is
worse than none - it pages confidently and incorrectly. This section is a set of drills with
full arithmetic. Work them once on paper; after that, the patterns hold.

### 17.1 Drill 1: from observed badness to pages

Facts: checkout SLO target 99.9%, 28-day window. Last hour: 12,000 attempts, 36 failures.

```text
Observed bad fraction (1h)  = 36 / 12,000            = 0.003  (0.3%)
Allowed bad fraction        = 1 - 0.999              = 0.001
Burn rate (1h)              = 0.003 / 0.001          = 3.0
Budget spent in that hour   = 0.003 * 60 min         = 10.8 minutes of the
                                                       40.3-minute budget (26.8%)
Hours to exhaustion at this pace = 672 / 3.0         = 224 hours (9.3 days)
```

Decision: burn 3.0 on the 1h window alone does not page under the 7.2 table (page threshold
14.4x over 1h; ticket at 3x over 24h). If the same pace holds for 24 hours, the 24h ticket
fires with 10.8% of budget spent per day. The arithmetic sanity-checks the intuition: 36
errors an hour feels alarming, but against a 40.3-minute monthly budget at 0.3% badness, it
is a ticket-class burn - unless it accelerates.

### 17.2 Drill 2: the outage that should page, computed both ways

Facts: same SLO. A partial outage starts: 40% of requests fail for 20 minutes, then recovers.

```text
Bad fraction during outage  = 0.40
Burn rate                   = 400
Budget spent                = 0.40 * 20 min          = 8 minutes (19.8% of budget)

Fast-burn rule check:
  1h window burn over the full hour (including 40 good minutes)
    = (0.40 * 20) / 60        = 0.133 bad fraction over the hour
  burn rate over 1h           = 133  -> far above 14.4
  5m window during the outage = 400   -> far above 14.4
  Both windows agree -> PAGE fires during the outage, not after it.
```

The two-window pairing matters exactly here: after recovery, the 5m window is clean again, but
the page already fired and will stay firing for its `for` duration plus the 1h window decay.
A single-1h-window rule would page ~20 minutes after recovery started; the 5m confirmation
page fires within minutes. This is the entire justification for the multi-window pattern.

### 17.3 Drill 3: choosing the page threshold from a budget reality check

A team wants "page if errors exceed 1% for 10 minutes" for a 99.5% SLO on a 7-day window.

```text
Allowed bad fraction        = 0.005
Their threshold burn        = 0.01 / 0.005          = 2.0 over 10 minutes
Budget spent per page       = 0.01 * 10 min         = 6 minutes of the
                                                       100.8-minute 7-day budget (6%)
Weekly budget in such pages = 100.8 / 6             = 16.8 pages before exhaustion
```

Reality check: if this journey has two transient blips a week, the team burns ~12% of budget
on pages for events that recover alone - the budget is spent on paging, not on failures. That
is the signal to move the page to a higher burn rate (say 6x sustained over 6h, ~5.4% per
event but only when sustained) and keep the 2x/10m version as a ticket. The rule of thumb:
page budgets should survive a bad week with roughly 3-5 real pages, not 15.

### 17.4 Drill 4: how many nines is "one bad deploy a quarter"?

Facts: a team ships weekly, and roughly one deploy in twelve causes an incident costing 25
minutes of partial degradation (30% badness) on the checkout journey before rollback.

```text
Per quarter (13 weeks): ~1.08 incidents * 25 min * 0.30 bad
                        = 8.1 minutes of badness per quarter
Quarter budget at 99.9%  = 3 * 40.3                 = 120.9 minutes
Budget consumed          = 8.1 / 120.9              = 6.7%
```

Conclusion: this team's failure profile fits comfortably inside 99.9% - the SLO will not
punish their current change failure rate, and if they want headroom for a faster release
tempo, 99.8% (budget 201.5 min/quarter) is the honest number to discuss. What the same team
cannot do is promise 99.95% (budget 60.5 min/quarter) without cutting change failure rate -
the arithmetic says one bad quarter of their normal profile eats 13% of that budget and a
second incident eats 27%, and the policy freeze would trigger in month two. This drill is how
you talk an executive out of a five-nines slide.

### 17.5 Drill 5: validating a target against user expectation

Facts: 5,000 checkout attempts per day; product asks "how bad is 99.9% really?"

```text
Failed attempts per year at 99.9%  = 5,000 * 365 * 0.001   = 1,825 attempts
Failed attempts per year at 99.5%  = 5,000 * 365 * 0.005   = 9,125 attempts
Failed attempts per year at 99.0%  = 5,000 * 365 * 0.010   = 18,250 attempts
```

One failed attempt is not one lost customer - retries, saved carts, and support recoveries
absorb some - but at roughly a $40 average order and a 30% post-failure abandonment estimate,
the difference between 99.5% and 99.9% is on the order of $87,600 in attempted-but-lost
revenue per year. That single calculation usually ends the "why not 99.5%?" debate faster
than any reliability sermon. Run it with your own traffic and average order value; the
conclusion is a product decision, and now it has numbers.

### 17.6 Common arithmetic traps

| Trap | What goes wrong | Guard |
| --- | --- | --- |
| Burn rate computed on a 5m window alone | A single loud minute pages | Always pair with the slow window |
| Budget "spent" quoted in percent of traffic instead of percent of budget | 0.3% errors reads as "30% of budget spent" with no math | Always carry both fractions (17.1) |
| Window lengths mismatched with `for` durations | A 1h-window rule with `for: 30m` delays pages ~30 min | Keep `for` small (1-2m) on page rules; windows do the smoothing |
| Comparing burn rates across different SLO targets | 3x on a 99.9% SLO is 10x more budget-relative than 3x on a 99% SLO | Quote the burn rate with its target, or quote budget minutes directly |
| Assuming the budget "resets" at the window end | Rolling windows forget gradually; calendar months reset abruptly | State the window type in the SLO doc; both are fine, mixed is not |
| Excluding provider outages from the SLI numerator and forgetting the exclusion in the budget review | Budget looks healthier than reality | Every exclusion produces a review note (SLO 1's known exclusions) |

## 18. Instrumentation walkthrough: wiring one service end to end

Everything in sections 2 through 11 shrinks to a practical question: what do I actually add
to a service? This walkthrough instruments a fictional `order-service` (HTTP API + queue
consumer + Postgres) in the order a real team should. Lines of code quoted are small; the
design decisions are the expensive part.

### 18.1 Step 1: the HTTP handler boundary

Instrument at the handler boundary - one place, before routing logic, so early returns,
panics, and timeouts are all counted:

```text
middleware(handler):
  start   = now()
  route   = templated_route(request)          // "/orders/{id}", never raw path
  trace   = start_or_join_trace(request)      // accept traceparent, else new
  req_id  = trace.trace_id or new_uuid()      // one ID everywhere (3.4)
  response = handler(request)
  emit_metric("http_requests_total", 1, {svc, route, status_class})
  emit_histogram("http_request_duration_seconds", now()-start, {svc, route},
                 exemplar: trace.trace_id)
  log.info("request.completed", { req_id, route, status, dur_ms: now()-start })
  if response is 5xx:
    log.error("request.failed", { ...same fields, err: classified_error })
```

Decisions embedded here and why:

- Route template computed once, centrally: kills the cardinality bomb at birth (11.1).
- req_id equals trace_id where tracing exists: one ID to grep across all four signals (2.2).
- INFO on completion, ERROR only for 5xx-class outcomes: level contract from 3.3.
- Exemplar on the histogram: dashboard-to-trace in one click (4.4).

### 18.2 Step 2: the downstream calls

Wrap every outbound dependency with a client span and a timeout-retry budget:

```text
call("tax-svc", request):
  span = start_span("pricing.http_call", {provider: "tax_svc"})
  set per-attempt timeout 650ms, total budget 2s, retries <= 2
  on attempt n:
    log.warn("tax.quote.retry", {attempt: n, err, dur_ms})   // 3.6's WARN contract
  on final failure:
    log.error("tax.quote.failed", {err: "provider.timeout", attempt: n})
  end_span(status, duration)   // span metrics feed 9.3's aggregation
```

The retry budget cap is not observability - but without it, the retry storm of 9.2 happens
again with perfect visibility into its own damage. Observability of retries plus a budget on
retries is the pair that prevents the amplification pattern from 4.3 row three.

### 18.3 Step 3: the queue consumer

```text
consume(message):
  trace  = join_trace(message.headers)   // if headers missing: regenerate + log.warn
  req_id = trace.trace_id
  start  = now()
  result = handler(message)
  emit_metric("queue_messages_total", 1, {svc, queue, outcome: ok|retry|dlq})
  emit_histogram("queue_processing_duration_seconds", now()-start)
  if outcome == dlq:
    log.error("message.dead_lettered", { queue, msg_id, err, attempt,
                payload_ref })                // reference, not the payload itself
  log.info("message.processed", { req_id, queue, dur_ms, outcome })
```

Two non-obvious choices: the DLQ line references the payload (`payload_ref` - a pointer to
the stored payload per PR-025) rather than embedding it, keeping logs lean and personal data
out; and outcome is a three-value label, bounded by construction, which is what makes
"messages to DLQ per minute" a clean metric and the 13.2 alert computable.

### 18.4 Step 4: the business events

Emit at the commit point of the business action, with stable names and ID fields:

```text
on order committed:
  emit_event("order.placed",  { order_id, org_ref, req_id, amount_bucket, ver })
on payment captured:
  emit_event("payment.captured", { order_id, req_id, provider, amount_bucket })
on checkout abandoned:
  emit_event("checkout.abandoned", { session_ref, step, req_id })
```

`amount_bucket` rather than raw amount: the event layer feeds SLIs and product metrics, and
bucketed amounts keep cardinality fixed while still enabling revenue-shape analysis; exact
amounts live in the payment system of record, not the telemetry pipeline (privacy and
cardinality, both).

### 18.5 Step 5: the USE rows for this service

| Resource row | What to add | Where it appears |
| --- | --- | --- |
| DB pool | Pool active/max gauge, acquire-wait histogram, acquire-timeout counter | Tier dashboard data row (14.1 panel 8) |
| Worker pool | Busy/max, queue depth, rejected-executions counter | Service row |
| Queue | Consumer lag gauge, oldest-message age gauge, DLQ depth counter | Messaging row |
| Process | Memory near-limit gauge, GC pause histogram, restart counter | Service row |

Each is one gauge-plus-one-counter in the shared client library; the value is the saturation
alerts (7.1) that these rows make possible, which is where "CPU is fine but everything is
slow" incidents die.

### 18.6 Step 6: prove it works before the release

The instrumentation itself needs a verification step, or it ships broken in quiet ways:

1. Unit: assert the middleware emits the completion line with a req_id for a 200, a 400, and
   a thrown exception (three cases - the exception case is the one that silently skips logs).
2. Integration: one test makes a downstream call fail and asserts the retry WARN, final
   ERROR, span error status, and the DLQ metric all exist and correlate on one req_id.
3. Staging soak: generate 1,000 mixed requests; assert series count for the service is under
   a stated bound (cardinality regression check) and the journey dashboard renders with data.
4. Page test: fire the burn alert by injecting 1% failures for 10 minutes in staging; confirm
   the page arrives with the runbook link resolving (R-SHP-39's verification, 13.4).

Step 6 is the difference between "we added observability" and "our observability works"; the
go/no-go records in the decision library (D-01) treat monitoring evidence in exactly this
spirit - a dashboard screenshot and a page-test log, not a statement of intent.
