# RCA Minis - Twenty-Four Rapid Root-Cause Cases

Twenty-four short root-cause analyses in a rapid format: symptom, evidence
excerpts, hypotheses tried, the reveal, the fix, and a one-line prevention.
Each case fits in about eighty lines and is written to be pattern-matched
during an incident, not studied in a calm week. The domains cover the
recurring failure families of scheduled work, configuration, deployment
races, caches and CDNs, resources, time, contracts between services, and
the client edge.

This file is the rapid layer of the collestor-debug skill. The deep layer is
[rca-case-studies.md](rca-case-studies.md), eleven full investigations with
reproduction paths and experiments; the catalog layer is
[failure-case-library-part-01.md](failure-case-library-part-01.md) through
[part 04](failure-case-library-part-04.md), three hundred nine one-paragraph
symptom-cause pairs. When a mini here matches your incident, borrow its
hypotheses and its first queries; when you need the full method, follow the
links into [../references/playbooks.md](../references/playbooks.md) and the
telemetry depth file
[../references/observability-triage-depth.md](../references/observability-triage-depth.md).

The cases are composites: stacks and numbers are realistic, company names
are invented, and every case includes the hypotheses that died, because an
investigation without wasted motion teaches the wrong reflex. Hypotheses are
numbered H1 onward and the winner varies, which is the honest base rate.

## Table of contents

- [0. Format and how to use](#0-format-and-how-to-use)
- [1. Case 01: Cron never ran](#1-case-01-cron-never-ran)
- [2. Case 02: Env var missing in prod](#2-case-02-env-var-missing-in-prod)
- [3. Case 03: Race between two deploys](#3-case-03-race-between-two-deploys)
- [4. Case 04: Cache poisoning by missing key dimension](#4-case-04-cache-poisoning-by-missing-key-dimension)
- [5. Case 05: CDN serving stale HTML](#5-case-05-cdn-serving-stale-html)
- [6. Case 06: DB connection pool exhaustion](#6-case-06-db-connection-pool-exhaustion)
- [7. Case 07: NTP drift breaking auth](#7-case-07-ntp-drift-breaking-auth)
- [8. Case 08: Feature flag default flip](#8-case-08-feature-flag-default-flip)
- [9. Case 09: Background job double execution](#9-case-09-background-job-double-execution)
- [10. Case 10: Optimistic concurrency missed](#10-case-10-optimistic-concurrency-missed)
- [11. Case 11: Soft deleted rows resurfacing](#11-case-11-soft-deleted-rows-resurfacing)
- [12. Case 12: i18n collation sort order](#12-case-12-i18n-collation-sort-order)
- [13. Case 13: Binary search of a config diff](#13-case-13-binary-search-of-a-config-diff)
- [14. Case 14: DNS TTL stale](#14-case-14-dns-ttl-stale)
- [15. Case 15: Certificate chain incomplete](#15-case-15-certificate-chain-incomplete)
- [16. Case 16: Queue DLQ full](#16-case-16-queue-dlq-full)
- [17. Case 17: Retry storm](#17-case-17-retry-storm)
- [18. Case 18: Schema drift between services](#18-case-18-schema-drift-between-services)
- [19. Case 19: Mobile API version skew](#19-case-19-mobile-api-version-skew)
- [20. Case 20: Browser cache of old bundle](#20-case-20-browser-cache-of-old-bundle)
- [21. Case 21: CORS preflight missing header](#21-case-21-cors-preflight-missing-header)
- [22. Case 22: WebSocket reconnect storm](#22-case-22-websocket-reconnect-storm)
- [23. Case 23: Image EXIF rotation](#23-case-23-image-exif-rotation)
- [24. Case 24: Float currency rounding](#24-case-24-float-currency-rounding)
- [25. Case index by symptom and by signal](#25-case-index-by-symptom-and-by-signal)

## 0. Format and how to use

Every case uses the same six-part anatomy, in the same order:

- Symptom: what a user, a dashboard, or a support ticket saw, and what it
  cost. Written as observed, not as diagnosed.
- Evidence: two to four representative excerpts -- log lines, query
  outputs, header dumps, diffs -- each with a one-line lead saying where
  it came from. The excerpts decide; the prose only frames them.
- Hypotheses tried: three or four mechanisms, each with the cheap
  experiment or observation that killed it. Dead hypotheses are the point:
  they show the discrimination, not just the destination.
- The reveal: the one fact that assembled the evidence into a cause.
- Fix: the smallest change against the mechanism, with the verification
  that it held.
- Prevention: exactly one line, naming an enforcement mechanism -- an
  alert, a CI check, a review rule, a config validation. Prevention
  without enforcement is a wish.

Two reading rules. First, pattern-match to hypotheses, never to fixes: a
case that resembles yours is a source of candidate causes to discriminate
between, and copying a patch from a neighboring case is how symptom fixes
ship. Second, when an evidence excerpt here would not exist in your stack,
check the telemetry file's readiness checklist
([../references/observability-triage-depth.md](../references/observability-triage-depth.md),
section 17) before concluding the signal is absent -- most missing signals
are missing instrumentation, not missing failures.

## 1. Case 01: Cron never ran

| Field | Value |
| --- | --- |
| Domain | Scheduled batch work |
| Failure class | Silent scheduler misconfiguration |
| Time to diagnose | 35 minutes |
| The signal that decided | syslog CMD lines truncated at the percent sign |
| Related | [observability-triage-depth.md](../references/observability-triage-depth.md#25-log-derived-signals-worth-computing), silence detectors |

### Symptom

The nightly revenue report, scheduled at 03:00, has not arrived for six
days. Nobody is paged, because the job "runs": monitoring shows the cron
entry firing and the report pipeline shows zero failures. The absence of
the artifact is the only symptom.

### Evidence

Syslog for the last firing, 03:00:01, app-1:

```text
Mar 12 03:00:01 app-1 CRON[41233]: (ops) CMD (/opt/scripts/report.sh --date=$(date +)
Mar 12 03:00:01 app-1 CRON[41233]: (ops) CMD END (/opt/scripts/report.sh --date=$(date +)
Mar 12 03:00:01 app-1 CRON[41233]: (ops) MAIL (mailed 1 byte of output but got status 0x004b)
```

The crontab as deployed, after last week's cleanup commit:

```text
# before: 0 3 * * * /opt/scripts/report.sh --date=$(date +\%F)
0 3 * * * /opt/scripts/report.sh --date=$(date +%F)
```

The report output directory, and a manual run of the script without a date:

```text
$ ls -la /srv/reports/ | tail -3
-rw-r--r-- 1 ops ops 812445 Mar  6 03:00 revenue-2026-03-06.csv
(last artifact is six days old)

$ /opt/scripts/report.sh
usage: report.sh --date=YYYY-MM-DD
exit 2
```

### Hypotheses tried

- H1: cron daemon is down or misconfigured -- killed by the syslog line
  itself: the CMD fired on schedule that morning, and three other jobs on
  the same host fired and produced artifacts.
- H2: the script broke (dependency, permissions, data) -- killed by the
  manual run: with a date argument the script completes in ninety seconds
  and writes the file.
- H3: timezone or schedule drift moved the firing -- killed by the
  timestamps: 03:00:01 local, unchanged for months, and the same line
  appears every one of the six days.
- H4: the cleanup commit changed what cron actually executes -- confirmed
  by comparing the deployed crontab with the pre-cleanup backup.

### The reveal

Cron treats an unescaped percent sign as end-of-command: everything after
the first `%` is delivered to the command's stdin instead of the shell.
The cleanup commit removed the `\%` escapes "for readability," so cron ran
`report.sh --date=$(date +` -- a truncated command -- fed `%F)` to stdin,
and the script exited with usage error 2. Its stderr went to cron mail
nobody read; the application logs were clean because nothing application
side ever failed. Six days of silence, caused by one character class.

### Fix

Move all logic out of the crontab line into the wrapper script, and
capture the failure loudly:

```text
# crontab line becomes a single command, no percent signs, no substitution:
0 3 * * * /opt/scripts/run-report.sh >> /var/log/report.log 2>&1

# run-report.sh computes the date internally and exits nonzero on failure,
# which the log now records:
$ tail -2 /var/log/report.log
report.sh: date arg required
run-report.sh: exited 2 at 2026-03-12T03:00Z
```

Verification: the next morning's artifact exists, and a staging crontab
with the same style runs clean.

### Prevention

One-command wrapper scripts in every crontab, enforced by a CI lint that
rejects `%`, `$(`, and `;` inside crontab lines.

## 2. Case 02: Env var missing in prod

| Field | Value |
| --- | --- |
| Domain | Configuration and environments |
| Failure class | Silent fallback to a default |
| Time to diagnose | 50 minutes |
| The signal that decided | boot-time warning plus manifest diff |
| Related | [environment-debugging-workflows.md](../workflows/environment-debugging-workflows.md), section 8 |

### Symptom

Image uploads fail in production only, returning 500s; staging, which
runs the same build, uploads fine. The upload endpoint was "not changed."
Support opens tickets; the errors cluster on the upload route at a flat
rate all day.

### Evidence

Boot log of one production pod, three weeks before anyone noticed:

```text
{"ts":"2026-02-25T08:01:11Z","level":"warn","svc":"media-api",
 "msg":"STORAGE_BUCKET not set; falling back to local storage"}
```

The environment of a running production pod, filtered:

```text
$ kubectl exec media-api-7d4c9 -- env | grep -E 'STORAGE|S3|BUCKET'
AWS_REGION=eu-central-1
(nothing else)
```

The Deployment manifests, staging versus production, names only:

```text
staging:   env: - name: STORAGE_BUCKET  valueFrom: secretKeyRef: media-uploads
prod:      env: (no STORAGE_* entries at all)
```

### Hypotheses tried

- H1: IAM or bucket permissions broke -- killed by a canary pod: setting
  the variable manually makes uploads succeed instantly with the same
  role.
- H2: a code regression in the upload path -- killed by the staging run:
  identical build tag uploads fine, so the binary is not the variable.
- H3: DNS or endpoint issues to object storage -- killed by the boot
  warning existing at all: the code never looked for a bucket.
- H4: production manifest lost the variable in a refactor -- confirmed by
  the manifest diff and the git history of the rename.

### The reveal

A storage refactor renamed `S3_BUCKET` to `STORAGE_BUCKET` everywhere
except the production Deployment patch, which was still injecting the old
name that the new code ignores. The application "helpfully" fell back to
local disk, the fallback logged one warn line at boot, and uploads then
failed on every request with a permissions error against a path that
exists only inside the container. The rename commit updated compose files,
staging manifests, and documentation; the prod overlay missed the train.

### Fix

```yaml
# prod overlay, restored alongside the rename:
env:
  - name: STORAGE_BUCKET
    valueFrom:
      secretKeyRef:
        name: media-uploads
        key: bucket
```

Verification: pod restarts with the variable, boot log shows the storage
backend initialized from config, upload endpoint returns 201, and the
fallback warning is gone from fresh boots.

### Prevention

Boot-time config validation that exits nonzero when a required variable
is missing, plus a CI check asserting the required-env key set matches
across environment overlays.

## 3. Case 03: Race between two deploys

| Field | Value |
| --- | --- |
| Domain | Deployment and rollout |
| Failure class | Mixed-version readers and writers |
| Time to diagnose | 70 minutes |
| The signal that decided | pod ages overlapping the error window |
| Related | [playbooks.md](../references/playbooks.md) P3, expand-contract |

### Symptom

For roughly twenty minutes after the 14:02 order-service deploy, order
loads fail intermittently with 500 "invalid payload," at a few percent of
requests. Then it stops, with no rollback and no second deploy. The next
deploy a week later repeats the pattern for the same few minutes.

### Evidence

Pod list during the window, showing the overlap:

```text
orders-7bdf9 (v1.15.0)   Ready   started 14:02:11
orders-6c2ab (v1.14.2)   Ready   started 11:47:50   terminated 14:20:03
```

One failing request's error log, from an old-version pod:

```text
{"level":"error","route":"GET /v1/orders/88412","version":"v1.14.2",
 "msg":"unknown field 'fulfillment_split' in order payload"}
```

The offending order row, written at 14:06 by a new-version pod:

```json
{"order_id": 88412, "total": 12990, "fulfillment_split": ["warm","cold"]}
```

### Hypotheses tried

- H1: the new release is broken -- killed by the timeline: errors begin
  before the new pods serve meaningfully and stop exactly when the last
  old pod terminates, and the same build later serves a clean week.
- H2: cache inconsistency between pods -- killed by the spread: failures
  hit every pod pair combination, not one node's local cache.
- H3: a schema migration half-applied -- killed by the database: the
  column exists, and reads done by the new version against the same rows
  succeed.
- H4: old-version readers choking on new-version writes -- confirmed by
  correlating writer version, reader version, and row content per failing
  request id.

### The reveal

The new version added a `fulfillment_split` field to the order payload it
writes; the old version deserializes strictly and rejects unknown fields.
Default rollout settings (`maxSurge` plus a readiness probe that passed
early) kept both versions serving for eighteen minutes: new pods wrote
orders old pods could not read. Both deploys were individually correct;
the overlap window was the bug.

### Fix

Two changes, both small: the deserializer stops rejecting unknown fields
(new code deployed that afternoon), and the rollout waits for old-version
drain before new pods go Ready:

```yaml
strategy:
  rollingUpdate:
    maxSurge: 1
    maxUnavailable: 0
  # readiness now includes a "predecessor drained" gate in the platform
```

Verification: the next deploy is rehearsed in staging with a writer and
reader pinned to N-1 and N; zero unknown-field errors during overlap.

### Prevention

Expand-contract discipline for payload changes, plus a CI compatibility
test running the current writer against the previous version's reader.

## 4. Case 04: Cache poisoning by missing key dimension

| Field | Value |
| --- | --- |
| Domain | Caching |
| Failure class | Cache key collision across tenants |
| Time to diagnose | 55 minutes |
| The signal that decided | two trace ids sharing one cache key |
| Related | [rca-case-studies.md](rca-case-studies.md) case 11, idempotency thinking |

### Symptom

Two enterprise tenants report seeing each other's dashboards -- plan names
and usage charts swap between them. It is intermittent and affects only
the dashboard endpoint; support cannot reproduce with their own accounts.
Privacy is the impact; volume is small but the trust damage is not.

### Evidence

Cache access logs for two requests three seconds apart:

```text
09:14:02 trace=4bf92f... tenant=acme     GET /v1/dashboard  cache=MISS  key=dash:GET /v1/dashboard
09:14:05 trace=88af11... tenant=globex   GET /v1/dashboard  cache=HIT   key=dash:GET /v1/dashboard
```

The second request's response body, verified against tenant A's data:

```json
{"plan": "acme-scale", "seats_used": 214, "tenant_ref": "acme"}
```

The key builder as written:

```go
func dashboardKey(r *http.Request) string {
    return "dash:" + r.Method + " " + r.URL.Path
}
```

### Hypotheses tried

- H1: authorization is returning another tenant's rows -- killed by
  direct queries: the database returns correct per-tenant data for both
  tenants, and non-cached reads are always right.
- H2: read replica lag serving stale cross-tenant rows -- killed by the
  content match: the payload is exactly tenant A's current data, not
  stale data that resembles it.
- H3: a serialization bug swapping bodies in the API layer -- killed by
  the cache log: the HIT itself carried the wrong payload; the swap
  happened before serialization.
- H4: the cache key is missing a dimension -- confirmed by reading the
  key builder.

### The reveal

The dashboard payload became tenant-scoped two months ago, but the key
kept being built from the URL path alone. The first request of any cache
TTL window caches whichever tenant arrives first; every other tenant
during that window receives the first tenant's dashboard. The bug shipped
with the caching feature and needed a second tenant on the same TTL
boundary to become visible.

### Fix

A canonical key function with the dimensions the response actually varies
on, and a targeted flush:

```go
func dashboardKey(r *http.Request, tenant, locale string) string {
    return "dash:" + tenant + ":" + locale + ":v2:" + r.URL.Path
}
// deploy then FLUSH the dash: prefix; v2 namespace makes stale entries unreachable
```

Verification: a two-tenant canary script asserts isolation across a
minute of interleaved requests; both tenants see only their own plan.

### Prevention

The key builder is unit-tested against a dimension matrix, and the review
checklist gains a rule: any new request dimension that affects a response
requires a key audit in the same PR.

## 5. Case 05: CDN serving stale HTML

| Field | Value |
| --- | --- |
| Domain | Edge and CDN |
| Failure class | One POP overriding origin cache headers |
| Time to diagnose | 65 minutes |
| The signal that decided | region-dependent Cache-Control on the same URL |
| Related | [rca-minis.md](rca-minis.md) case 20, stale bundle references |

### Symptom

After the 16:00 frontend deploy, users in one region get blank pages or
404s for static chunks; other regions are fine. The old chunk files were
deleted from origin as designed, so an old HTML that references them
produces a hard failure. Impact is regional and decays over hours.

### Evidence

The same HTML URL fetched from two regions, minutes apart:

```text
# from the affected region:
cache-control: max-age=86400
age: 42700
x-cache: HIT

# from a healthy region:
cache-control: no-store
age: 0
x-cache: MISS
```

Origin access for the affected region's requests, showing none arrive:

```text
$ grep 'GET /index.html' origin-access.log | awk '{print $1}' | sort | uniq -c
     41 203.0.113.0/24   (healthy region edge)
      0 198.51.100.0/24   (affected region edge)
```

The deploy-time asset deletion, doing its job:

```text
16:00:11 deploy: pruned 214 old chunk files, incl. app.9f3c81.js
16:04:40 affected region: GET /static/app.9f3c81.js -> 404 (edge-served)
```

### Hypotheses tried

- H1: the service worker pinned old assets -- killed by the client
  spread: devices with no service worker installed fail identically.
- H2: origin is serving stale HTML -- killed by a direct origin curl:
  origin returns `no-store` and the fresh HTML.
- H3: users with pre-deploy tabs open only -- killed by fresh sessions in
  the affected region failing too.
- H4: the affected region's edge is caching HTML against origin intent --
  confirmed by the region-dependent headers on the identical URL.

### The reveal

A CDN edge-config change rolled out that afternoon was staged by POP, and
the affected region's POP received a rule variant that applies
`max-age=86400` to HTML paths. Old HTML lived at the edge for up to a day
while the assets it referenced were deleted within minutes of deploy. The
other POPs, on the previous config, respected the origin's `no-store` and
stayed healthy. Two deploys, one code and one config, only one visible.

### Fix

Purge all POPs for HTML paths immediately, correct the edge rule to pass
through origin cache headers for HTML, and pin the contract on the
origin side:

```text
# origin response contract for HTML:
Cache-Control: no-store
# edge rule change: html paths -> honor origin, override disabled
```

Verification: the two-region header curl is scripted and green; the
affected region serves fresh HTML referencing live chunks.

### Prevention

Post-deploy header assertions run from multiple regions, and CDN config
changes require a canary POP with automated header diffing before fleet
rollout.

## 6. Case 06: DB connection pool exhaustion

| Field | Value |
| --- | --- |
| Domain | Resources and data access |
| Failure class | Connection leak on an error path |
| Time to diagnose | 3 hours across days |
| The signal that decided | monotonic pool waiters plus pg state counts |
| Related | [observability-triage-depth.md](../references/observability-triage-depth.md#34-saturation-and-use-briefly), USE pairing |

### Symptom

Every two to four days the API stops responding: requests hang until the
gateway's 30-second timeout. Restarting any pod restores service
instantly. The database itself never looks distressed. Each occurrence
ends with a restart instead of a diagnosis, until the pattern is noticed.

### Evidence

Application fingerprint ramping in the hour before a hang:

```text
jq -r '.error.kind' app.log | sort | uniq -c | sort -rn | head -2
   1,904 pool_timeout
     214 upstream_timeout
```

Postgres session states during an incident:

```text
$ psql -c "select state, count(*) from pg_stat_activity group by 1"
active               |    6
idle                 |   11
idle in transaction  |   83
```

The pool metric across two days, the shape that decided:

```text
db_pool_waiters:  sawtooth 0 -> 40 -> 0   (daily, but peaks grow)
db_pool_in_use:   climbs after each nightly billing job, never recovers
```

### Hypotheses tried

- H1: the database is overloaded -- killed by USE pairing: DB CPU is
  under 20%, no lock waits worth naming, and query p95 is flat while the
  API drowns.
- H2: the pool is simply too small -- killed by the monotonic shape: a
  small pool saturates and recovers under load dips; this one recovers
  only on restart, which is a leak signature, not a capacity signature.
- H3: a slow query holds connections -- killed by pg_stat_activity: the
  `idle in transaction` sessions run no statement; nothing is slow, they
  are abandoned.
- H4: an error path leaks connections -- confirmed by correlating pool
  growth with the nightly billing job's error rate.

### The reveal

The billing reconciliation path acquired a connection manually --
`engine.connect()` outside the usual session context -- and one rare
branch (a ledger mismatch) returned early without releasing it. The
connection stayed `idle in transaction` forever. Normal traffic masked a
two-connection-per-night leak; the third night, the pool of sixty was
gone by 09:00. The "billing" fingerprint in pg state was the giveaway
that survived three sloppy restarts.

### Fix

```python
# before: conn = engine.connect(); ... return summary   (leak on raise)
# after: with engine.connect() as conn:                  (release guaranteed)
#        return summary
```

Plus two guards: `idle_in_transaction_session_timeout = '60s'` on the
role, and a pool-saturation alert on waiters above zero for ten minutes.

Verification: a ledger-mismatch is injected in staging; the pool
recovers within the timeout, the guard fires, and no waiter ramp follows.

### Prevention

A CD rule banning raw `engine.connect()` outside the session helper, and
the saturation alert from the telemetry file's USE panel as a permanent
instrument.
## 7. Case 07: NTP drift breaking auth

| Field | Value |
| --- | --- |
| Domain | Time synchronization |
| Failure class | Token validation against a drifted clock |
| Time to diagnose | 90 minutes |
| The signal that decided | per-node clock offsets in the auth error spread |
| Related | [observability-triage-depth.md](../references/observability-triage-depth.md#81-clock-skew-between-producers), section 8.1 |

### Symptom

Waves of 401s, every few hours, from one API instance behind the load
balancer: some requests to the same endpoint fail while others succeed,
retry succeeds, nothing correlates with users. The identity provider's
health checks are green and its own error rate is flat.

### Evidence

Auth service logs from the failing node, one fingerprint:

```text
{"level":"warn","svc":"auth","node":"api-3",
 "msg":"token not yet valid (nbf +60s ahead of server time)"}
```

Clock check across the fleet, integer epoch seconds versus reference:

```text
api-1: offset +0.1s   api-2: offset +0.2s   api-3: offset +91.4s
api-4: offset +0.1s   api-5: offset -0.3s
```

The chrony story on api-3:

```text
$ chronyc tracking | grep -E 'Stratum|Last offset'
Stratum         : 0
System time     : 91.4 seconds fast of NTP time
```

### Hypotheses tried

- H1: identity provider token issuance broke -- killed by its flat error
  rate and by replaying the exact failing token against a healthy node,
  where it validates.
- H2: token clock-skew leeway was removed in a release -- killed by the
  config: leeway is still 60 seconds on every node.
- H3: load balancer affinity sending certain users to a broken node --
  killed: any user fails on api-3 and succeeds elsewhere; it follows the
  node, not the user.
- H4: one node's clock drifted past the leeway -- confirmed by the offset
  table.

### The reveal

api-3's NTP daemon died during Tuesday's maintenance window and its clock
free-ran fast, reaching 91 seconds by Wednesday. Tokens minted at time T
carry `nbf = T`; api-3's clock reads T + 91, which is past the 60-second
leeway, so every fresh token is "not yet valid" on that node -- and gets
more so as drift grows. Retries landing on healthy nodes succeed, which
is why the failure pattern looked like magic instead of arithmetic.

### Fix

```bash
# immediate: re-enable and force sync on api-3
systemctl enable --now chronyd && chronyc makestep
# verify:
chronyc tracking | grep 'System time'   # offset now under 1s
```

Verification: the 401 fingerprint vanishes from api-3 within minutes;
the offset check is added to the node boot probe and a fleet-wide clock
offset metric with a 2-second alert.

### Prevention

Clock offset as a monitored metric on every node, and sync daemons
enabled by the base image with an alert on stratum zero.

## 8. Case 08: Feature flag default flip

| Field | Value |
| --- | --- |
| Domain | Configuration and flags |
| Failure class | Offline fallback default inverted |
| Time to diagnose | 40 minutes |
| The signal that decided | flag-evaluation source distribution |
| Related | [observability-triage-depth.md](../references/observability-triage-depth.md#5-alert-to-action-mapping), first query after a page |

### Symptom

At 11:37, checkout behavior changes for effectively all users at once --
the experimental one-page flow turns on globally. No deploy, no flag
change in the audit log, no config push. Conversion metrics sag within
minutes and support starts collecting confused tickets.

### Evidence

Flag evaluation logs around the incident minute:

```text
11:36:58 eval flag=onepage_checkout variant=control source=rules   n=2,104
11:38:04 eval flag=onepage_checkout variant=treatment source=default n=2,210
11:38:04 eval flag=onepage_checkout variant=treatment source=default n=2,208
```

The flag SDK's behavior when its evaluation service is unreachable:

```text
11:37:52 warn flag SDK: evaluation endpoint timeout (5000 ms)
11:37:52 warn flag SDK: falling back to config default for 30s
```

The prod configuration, versus the SDK default:

```text
prod config:     onepage_checkout.fallback = "treatment"
SDK doc default: fallback = "control"
```

### Hypotheses tried

- H1: someone flipped the flag -- killed by the audit log: no evaluation
  rule changed in the window, and the change events show nothing.
- H2: a bad deploy changed bucketing logic -- killed by the deploy list:
  the last deploy was eleven hours earlier.
- H3: the evaluation service is partitioned and users hit a stale cache
  -- partially right but not causal: the outage explains the timing, not
  the direction.
- H4: the offline fallback default itself is wrong -- confirmed by the
  config versus SDK default and the `source=default` lines.

### The reveal

The evaluation service had a 90-second network partition. The SDK's
documented fallback contract is "serve the last known assignment," but
the prod config overrode the fallback to `treatment` months ago as a
harmless-looking tweak. During the partition, 100% of evaluations
resolved to the experimental variant: a brief availability dip silently
became a global behavior change. The flag was never flipped; its safety
net was pre-inverted.

### Fix

```yaml
# flags.prod.yaml
onepage_checkout:
  fallback: control        # must equal the safe state
  fallback_policy: last_known_assignment
```

Verification: a fault-injection test blocks the evaluation endpoint; the
SDK serves last-known assignments, logs `source=fallback`, and never
resolves to the unsafed variant.

### Prevention

A CI rule that every flag's fallback equals its documented safe state,
plus an alert on the rate of `source=default` evaluations.

## 9. Case 09: Background job double execution

| Field | Value |
| --- | --- |
| Domain | Async and queueing |
| Failure class | Visibility timeout shorter than job runtime |
| Time to diagnose | 2 hours |
| The signal that decided | job runtime p99 against visibility timeout |
| Related | [rca-case-studies.md](rca-case-studies.md) case 11, idempotency lock |

### Symptom

Order fulfillment emails arrive twice for a slice of orders. Duplicate
charges are not occurring, but a "fulfilled" order occasionally re-runs
its entire pipeline: labels re-printed, webhooks re-sent. The dupes
started about a week ago and affect roughly one order in fifty.

### Evidence

Worker logs for one order, two executions:

```text
10:04:11 job=fulfill order=55231 start   attempt=1
10:12:47 job=fulfill order=55231 start   attempt=1   (second worker!)
10:13:02 job=fulfill order=55231 done    attempt=1
10:13:19 job=fulfill order=55231 done    attempt=1
```

Queue telemetry for the same job class:

```text
visibility_timeout: 600s
fulfill runtime:    p50 8m40s   p95 10m20s   (was p95 6m two weeks ago)
approx redeliveries: 41 in last 24h, all order >= 40 items
```

The runtime regression's cause, from the items-by-order query plan:

```text
p95 items per order grew 120 -> 480 after the bundle feature
fulfill loops items one-by-one, runtime scales with item count
```

### Hypotheses tried

- H1: a cron or scheduler re-enqueues -- killed by enqueue logs: each
  order has exactly one enqueue event.
- H2: webhook retries re-trigger the pipeline -- killed by idempotency
  logs: the pipeline entrypoint is keyed and rejects replays.
- H3: two worker fleets on the same queue -- killed by worker inventory
  and the single-queue consumer group.
- H4: the broker redelivers while the job is still running -- confirmed
  by the runtime percentile versus the timeout.

### The reveal

The bundle feature quadrupled items per order, pushing fulfillment's p95
runtime past the queue's 600-second visibility timeout. The broker
assumes the worker died and redelivers; a second worker executes the
whole job concurrently with the first. No idempotency key existed
because "the queue delivers once" was an assumption, not a guarantee.
One order in fifty is exactly the fraction of orders whose item count
crosses the timeout.

### Fix

```python
# 1. idempotency at the entrypoint:
with acquire_lease(order_id, ttl=runtime_p99 * 2):
    run_fulfillment(order_id)
# 2. heartbeat extends the lease while progress is made
```

Verification: a 600-item synthetic order runs 14 minutes under fault
injection; exactly one execution completes, the lease extension logs
line up, and no duplicate artifacts are produced.

### Prevention

An alert when any job class's runtime p99 exceeds 70% of its visibility
timeout, and idempotency-or-lease required for every queue consumer in
review.

## 10. Case 10: Optimistic concurrency missed

| Field | Value |
| --- | --- |
| Domain | Data integrity |
| Failure class | Last-write-wins on concurrent edits |
| Time to diagnose | 1 day, after a report |
| The signal that decided | audit trail versus row content |
| Related | [failure-case-library-part-01.md](failure-case-library-part-01.md), concurrency cases |

### Symptom

Admins editing a shared catalog record report silent lost edits: user A
saves a description, user B saves a different one minutes later, and A's
change is gone with no conflict message and no history entry beyond both
saves. Legal asks whether an audit trail exists; it does, which is the
only reason this was provable.

### Evidence

The audit trail for one product, both edits present:

```text
14:02:11 PUT products/881  user=a.nguyen  version=null  desc="Walnut stand, 180cm"
14:07:39 PUT products/881  user=b.ortiz   version=null  desc="Walnut stand, 180 cm, oiled"
```

The table after both saves -- A's text is simply gone:

```text
$ psql -c "select description, updated_by from products where id=881"
Walnut stand, 180 cm, oiled | b.ortiz
```

The API contract, from the OpenAPI document:

```yaml
ProductUpdate:
  properties:
    version: { type: integer, description: "for optimistic locking" }
```

And the frontend's PUT body, captured once:

```json
{"description": "Walnut stand, 180cm"}
```

### Hypotheses tried

- H1: A's request failed silently -- killed by the audit trail: both PUTs
  returned 200, and both bodies reached the service.
- H2: a replica lag anomaly served B a stale page then overwrote -- not
  discriminating: it explains staleness but not the missing version.
- H3: the version field is not being sent -- confirmed by every request
  body and by the audit's `version=null`.
- H4: the backend ignores the column entirely -- confirmed in the update
  statement.

### The reveal

The `version` column exists, the OpenAPI contract documents it, and
nothing on any layer uses it: the frontend never read the field from the
GET response, and the backend's UPDATE never includes
`WHERE version = :sent`. Optimistic locking was specified, built at the
storage layer, and never wired through. Every concurrent edit since the
record type launched has been last-write-wins.

### Fix

```sql
UPDATE products
   SET description = :desc, version = version + 1
 WHERE id = :id AND version = :sent_version;
-- zero rows updated -> HTTP 409 Conflict to the client
```

Frontend reads `version` on GET, sends it on PUT, and renders the 409 as
a merge prompt. Verification: a two-tab test saving concurrently yields
exactly one 409 and no lost edit.

### Prevention

Contract tests asserting PUT without a matching version returns 409, and
a review rule that any `version`-style column ships wired end to end or
not at all.

## 11. Case 11: Soft deleted rows resurfacing

| Field | Value |
| --- | --- |
| Domain | Data integrity |
| Failure class | Upsert resurrecting soft-deleted rows |
| Time to diagnose | 4 hours |
| The signal that decided | the INSERT ON CONFLICT statement in the import path |
| Related | [observability-triage-depth.md](../references/observability-triage-depth.md#24-query-recipes-over-structured-logs), write-path recipes |

### Symptom

"Deleted" catalog items reappear in the storefront a few hours after
every nightly supplier import. Support deletes them again; they return
the next night. Counts are small -- a dozen items -- but a legal request
made deletion semantics suddenly load-bearing.

### Evidence

One resurrected row's audit history:

```text
2026-03-04 11:12 deleted_by=ops        deleted_at=2026-03-04T11:12:09Z
2026-03-05 03:41 import                deleted_at=NULL  price=24.90
```

The import job's upsert, from its source:

```sql
INSERT INTO products (id, sku, price, deleted_at)
VALUES (:id, :sku, :price, NULL)
ON CONFLICT (id) DO UPDATE
   SET price = EXCLUDED.price, deleted_at = NULL;
```

The ORM's default read scope, doing its job on normal reads:

```sql
SELECT * FROM products WHERE deleted_at IS NULL
```

### Hypotheses tried

- H1: the storefront read path ignores the soft-delete scope -- killed by
  the ORM: storefront queries all carry the `deleted_at IS NULL` filter,
  and the rows truly have `deleted_at = NULL` afterward.
- H2: a cache serving deleted items -- killed by cache purge plus a
  direct read: the row is alive in the database.
- H3: someone or something re-inserts the items -- confirmed by the audit
  trail's import actor at 03:41 each night.
- H4: the import's upsert overwrites the tombstone -- confirmed by
  reading the ON CONFLICT clause.

### The reveal

The supplier feed contains the same item ids whether or not ops deleted
them, and the nightly import's conflict arm unconditionally sets
`deleted_at = NULL`. The import resurrects every tombstoned id present
in the feed. The ORM scope was never the bug; the write path simply did
not know tombstones were semantic.

### Fix

```sql
-- partial unique index: one live row per sku
CREATE UNIQUE INDEX products_live_sku ON products (sku)
  WHERE deleted_at IS NULL;
-- upsert targets live rows only; tombstones are never touched
ON CONFLICT (sku) WHERE deleted_at IS NULL DO UPDATE
  SET price = EXCLUDED.price;
```

Verification: a staging import over a tombstoned id leaves the tombstone
intact and logs the skip; the storefront stays clean after the next
nightly run.

### Prevention

Import upserts target partial indexes and are covered by a test with a
tombstoned fixture, so resurrection is red before merge.

## 12. Case 12: i18n collation sort order

| Field | Value |
| --- | --- |
| Domain | Internationalization |
| Failure class | Two layers sorting by different collations |
| Time to diagnose | 5 hours |
| The signal that decided | the same name list sorted two ways |
| Related | [rca-case-studies.md](rca-case-studies.md) case 09, locale-shaped failures |

### Symptom

The German storefront's category list and its admin panel disagree: the
same products appear in different orders, and support calls it
"duplicates" because adjacent near-identical entries swap positions. The
list also misorders names with umlauts relative to plain letters.

### Evidence

The same ten names, as the storefront sorts them and as SQL does:

```text
storefront (JS default, code points): Bacher, Bauer, Boehm, Brandt...
database  (ICU de_DE):                Bacher, Boehm, Bauer, Brandt...
```

The SQL side of the disagreement:

```text
$ psql -c "show lc_collate" -c "select name from people order by name"
lc_collate: de_DE.UTF-8
Boehm sorts before Bauer under de_DE phonebook rules
```

The migration that started it, three weeks earlier:

```sql
ALTER TABLE people ALTER COLUMN name TYPE varchar(120)
  COLLATE "de_DE.UTF-8";
```

### Hypotheses tried

- H1: duplicated rows with invisible character differences -- killed by
  grouping: exact duplicate names across two orders, no hidden
  whitespace, ids distinct.
- H2: the storefront fetches a stale cached list -- killed by cache
  bypass: the mismatch survives a cold cache on both layers.
- H3: the JS sort is wrong for German -- partially right but not causal:
  the JS default is code-point order; the real question is which layer
  the product contract says is authoritative.
- H4: the column collation changed under the app's assumptions --
  confirmed by the migration and by sorting the same list in both
  engines.

### The reveal

A schema migration changed the column's collation to `de_DE.UTF-8`
without touching the application, whose loader had always assumed
byte-order sorting and then re-sorted client-side. Two collations,
one list, no owner: the storefront presented the database's ICU order
where the loader's array sort had not yet run, and its own order where
it had. Users saw both interleaved across pages.

### Fix

Pick one authoritative layer and make the other agree:

```js
// loader: delegate to the DB order, stop re-sorting
const names = await db.query(
  "select name from people order by name collate \"de_DE.UTF-8\""
);
```

Verification: a snapshot test renders the fixture list (including
Boehm/Bacher pairs) identically on both layers, in de_DE order.

### Prevention

A multilingual sort fixture in CI, and a review rule: sorting is owned
by exactly one layer, and any collation change ships with an
application-side audit.
## 13. Case 13: Binary search of a config diff

| Field | Value |
| --- | --- |
| Domain | Configuration method |
| Failure class | Unit ambiguity between two services |
| Time to diagnose | 3 hours, of which 40 minutes was the win |
| The signal that decided | five staged halvings converging on one knob |
| Related | [observability-triage-depth.md](../references/observability-triage-depth.md#84-formats-and-precision), units in field names |

### Symptom

After the quarterly config-bundle refresh, checkout p95 doubles from
220 ms to 480 ms. No code deploy, no traffic change, no error-rate move.
The bundle carries forty changed knobs across timeouts, pool sizes, and
cache settings, and nobody can say which.

### Evidence

The config version log, showing the refresh landing:

```text
09:00:02 config-bundle v2026.3-rc4 applied (40 changed keys)
09:00:31 metric shift: checkout p95 220ms -> 481ms (sustained)
```

The staging replay harness, built for exactly this class of question:

```text
baseline (v2026.3-rc3): replay 10k requests -> p95 224ms
candidate (v2026.3-rc4): replay 10k requests -> p95 479ms
```

The halving protocol's last step, one knob per candidate half:

```text
split 1: A-half 477ms / B-half 226ms   -> B is clean, recurse into A
split 2: 481 / 229                     -> recurse
split 3: 480 / 231                     -> recurse
split 4: 478 / 227                     -> recurse
split 5: conn_pool_idle_timeout 479 / rest 228
```

The offending knob, old versus new:

```text
old: conn_pool_idle_timeout = 30      # minutes, as the schema says
new: conn_pool_idle_timeout = 5000    # written as milliseconds by the tool
```

### Hypotheses tried

- H1: traffic composition changed -- killed by the replay harness: the
  regression reproduces on a recorded, fixed request set.
- H2: a dependent service got slower -- killed by dependency p95s: flat
  across the window.
- H3: one of the forty keys is the cause, identified by reading diffs --
  abandoned after twenty minutes of no convergence; reading is not
  bisecting.
- H4: half-splitting the bundle against the harness will converge in log
  steps -- confirmed in five iterations.

### The reveal

The config generator emitted the pool idle timeout in milliseconds while
the service schema reads seconds: a 5,000-second idle timeout kept
connection churn from ever cycling, the pool filled with stale sockets
past an intermediate proxy's 900-second idle cutoff, and every 48th
request paid a dead-socket retry. The halving found the knob in five
steps; the units mismatch explains why the magnitude was 167x, which no
reading of the diff had flagged because both sides looked plausible.

### Fix

```yaml
# schema now carries the unit in the name and validates magnitude:
conn_pool_idle_timeout_seconds: 30
# generator converts ms -> s explicitly, and a range check rejects
# any value above 3600 for this knob
```

Verification: the staged bundle with the corrected knob replays at
224 ms; the schema validation rejects the 5000 form in CI.

### Prevention

Every config key carries its unit in its name and a magnitude range
check, enforced by the config schema test in CI.

## 14. Case 14: DNS TTL stale

| Field | Value |
| --- | --- |
| Domain | Networking |
| Failure class | JVM resolver caching past an IP migration |
| Time to diagnose | 2 hours |
| The signal that decided | failures clustered on old pods only |
| Related | [observability-triage-depth.md](../references/observability-triage-depth.md#34-saturation-and-use-briefly), blast-radius slicing |

### Symptom

After the database proxy migration to a new VIP, intermittent 5-second
timeouts hit about a fifth of API requests. Restarts help the restarted
pod but the fleet degrades again over hours. Rollback of the migration
changes nothing, which rules out the obvious.

### Evidence

Timeout spread by pod age, the decisive slice:

```text
pods started before migration (11 of 24):  timeout rate 8.2%
pods started after migration  (13 of 24):  timeout rate 0.0%
```

One stale pod's connection attempts:

```text
$ ss -tnp | grep 5432
ESTAB 10.2.4.17:51822 -> 10.9.0.14:5432   (old proxy VIP, now unrouted)
SYN-SENT ... (30s hang observed in tcpdump)
```

The JVM resolver configuration on those pods:

```text
-Dsun.net.inetaddr.ttl not set
default implementation: cache forever (networkaddress.cache.ttl unset)
```

### Hypotheses tried

- H1: the new proxy is slow -- killed by fresh pods: same VIP, zero
  timeouts, from the same subnets.
- H2: security groups or routing block old-to-new paths -- killed by a
  manual connection from a stale pod to the new VIP using the explicit
  IP: it connects instantly.
- H3: connection pool holding dead sockets -- real contributor, not
  root: pools eventually recycle, but the resolver keeps re-resolving to
  the old VIP forever.
- H4: DNS cached past the migration inside the JVM -- confirmed by the
  pod-age slice and the ttl property.

### The reveal

The proxy's DNS record had a 60-second TTL, and the migration planned
around it. But the JVM's built-in resolver caches forever unless
`networkaddress.cache.ttl` is set, and these pods had resolved the old
VIP at boot. New pods resolve the new record; old pods dial a dead VIP
until restart. The "intermittent" fifth is exactly the share of traffic
load-balanced onto pre-migration pods.

### Fix

```text
# fleet-wide JVM args, applied on next rollout:
-Dsun.net.inetaddr.ttl=30
-Dnetworkaddress.cache.ttl=30
# plus: pool liveness checks evict sockets idle > 60s
```

Verification: a staged pod with the property set resolves the new VIP
within a TTL cycle; a test migration in staging shows no pod-age split.

### Prevention

The TTL property is part of the base JVM image, and IP migrations
overlap old and new VIPs for one day so stale resolvers keep working.

## 15. Case 15: Certificate chain incomplete

| Field | Value |
| --- | --- |
| Domain | Edge and TLS |
| Failure class | Leaf-only chain breaking non-browser clients |
| Time to diagnose | 45 minutes |
| The signal that decided | openssl verify code 21 versus browser success |
| Related | [observability-triage-depth.md](../references/observability-triage-depth.md#52-the-mapping-table), certificate alert row |

### Symptom

After a certificate renewal on the payment callback host, browsers work
everywhere, but JVM and Go clients fail TLS handshakes with
"unable to verify" errors. Sandbox payment providers retry in vain; the
on-call initially suspects the provider because "the site works."

### Evidence

Handshake from a non-browser client:

```text
$ openssl s_client -connect pay.example.com:443 -servername pay.example.com
depth=0 CN = pay.example.com
verify error: num=21: unable to verify the first certificate
Verify return code: 21 (unable to verify the first certificate)
```

The chain the server actually sends, one certificate deep:

```text
0 s:CN=pay.example.com
  i:CN=Acme Intermediate CA
(no intermediate certificate follows)
```

Error spread by client kind, from gateway logs:

```text
browsers:   0 handshake failures
java/go/curl clients: 4,118 failures since 04:12, all TLS alerts
```

### Hypotheses tried

- H1: the provider's client is broken -- killed by curl and openssl
  failing identically from three networks.
- H2: the new certificate is wrong or expired -- killed by dates and
  hostname match: valid, correct SAN, not expired.
- H3: client trust store missing a root -- killed by the verify code:
  the failure is at the first certificate, before any root is consulted.
- H4: the server sends an incomplete chain -- confirmed by the depth-0
  listing.

### The reveal

The renewal script wrote the leaf certificate where the fullchain file
belonged. Browsers recover by fetching missing intermediates on their
own (AIA fetching and cached intermediates), so human testing passes;
JVM and Go do not fetch, and fail immediately. The failure started at
04:12, which is exactly the renewal cron's timestamp -- law 4's most
recent change, hiding in plain sight behind "browsers work."

### Fix

```bash
# reassemble fullchain: leaf + intermediate, reload
cat pay.example.com.crt acme-intermediate.crt > pay.example.com.fullchain.crt
nginx -t && nginx -s reload
$ openssl s_client -connect pay.example.com:443 | grep "Verify return"
Verify return code: 0 (ok)
```

Verification: the JVM sandbox callback completes end to end, and the
openssl check is added to the renewal script as a hard gate.

### Prevention

Certificate renewal jobs must run a non-browser handshake verification
(`openssl s_client` with `verify return code 0`) before announcing
success.

## 16. Case 16: Queue DLQ full

| Field | Value |
| --- | --- |
| Domain | Async and queueing |
| Failure class | Poison message class accumulating after a contract change |
| Time to diagnose | 80 minutes |
| The signal that decided | three sampled DLQ messages sharing one parse error |
| Related | [observability-triage-depth.md](../references/observability-triage-depth.md#52-the-mapping-table), DLQ alert row |

### Symptom

The dead-letter queue alert fires at 2 a.m.: DLQ depth is 9,400 and
climbing 200 per minute. Orders are not lost -- they simply never
process -- and the consumer's own error rate looks normal, which is why
the alert, not a symptom, found it.

### Evidence

Consumer logs at the boundary between healthy and failing messages:

```text
02:04:00 consume msg_id=77123 ok    schema=v1
02:04:00 consume msg_id=77124 fail  Unknown field: tax_breakdown
02:04:00 consume msg_id=77125 fail  Unknown field: tax_breakdown
```

Three DLQ messages, sampled:

```text
77124: {"order_id":..,"total":..,"tax_breakdown":{"vat":..}}
77125: {"order_id":..,"total":..,"tax_breakdown":{"vat":..}}
77126: {"order_id":..,"total":..,"tax_breakdown":{"vat":..}}
```

The consumer's parser configuration:

```text
parser: orders.v1, fail_on_unknown_field = true
producer released schema v2 (adds tax_breakdown) at 02:04
```

### Hypotheses tried

- H1: consumer is down or wedged -- killed by consumer logs: it is
  actively rejecting messages at full speed; the queue drains into the
  DLQ, which is different from stalling.
- H2: a poison batch from one producer instance -- killed by the sample:
  failing messages carry the new field across many producer pods, and
  only messages with the field fail.
- H3: disk or quota pressure on the broker -- killed by broker metrics:
  healthy; the DLQ is doing exactly what it is told.
- H4: producer-contract drift: v2 payload, v1 parser -- confirmed by the
  release timeline versus the parse errors.

### The reveal

The producer shipped schema v2 with a new required-ish field at 02:04;
the consumer was pinned to the v1 parser with strict unknown-field
rejection. Every order carrying the field is rejected after the retry
budget and dead-letters. The consumer's "normal error rate" hid it
because the consumer counts these as handled rejections, not errors.
The producer-first, consumer-second deploy order turned a two-service
change into a one-way valve.

### Fix

```text
1. consumer: fail_on_unknown_field=false for tax_breakdown (tolerant reader),
   redeploy, then replay the DLQ through the reprocessing tool
2. replay: 9,400 messages in 12 minutes, zero failures
3. queue the producer's v2 contract bump for the consumer's parser
```

Verification: DLQ depth returns to zero and stays there across a fresh
v2 traffic window; the tolerant reader logs unknown fields at warn for
visibility.

### Prevention

Contract tests run producer vN against consumer N-1 in CI, and the DLQ
alert ships with a triage runbook whose first step is "sample three
messages."

## 17. Case 17: Retry storm

| Field | Value |
| --- | --- |
| Domain | Resilience and dependencies |
| Failure class | Uncapped retries amplifying a slow dependency |
| Time to diagnose | 50 minutes |
| The signal that decided | upstream count divided by dependency count |
| Related | [observability-triage-depth.md](../references/observability-triage-depth.md#44-walkthrough-2-the-retry-storm-visible-as-nested-spans), trace walkthrough |

### Symptom

The payments dependency reports four times its normal request rate while
checkout traffic is flat. Payments p99 climbs from 300 ms to 3 s and its
CPU doubles. Checkout error rate rises in proportion. Both teams are
paged; each believes the other is at fault.

### Evidence

The ratio that decided, from both sides' metrics:

```text
upstream checkout requests (5m):  3,180
payments authorize attempts:     12,714   ratio 4.0x
```

One checkout's attempt structure, from logs:

```text
09:41:02 authorize attempt=1 timeout=2000ms -> timeout
09:41:04 authorize attempt=2 timeout=2000ms -> timeout
09:41:06 authorize attempt=3 timeout=2000ms -> timeout
09:41:08 authorize attempt=4 timeout=2000ms -> timeout
```

The retry policy as configured:

```text
max_attempts: 4, backoff: none, on: [timeout, 5xx]
payment call timeout: 2s (payments p99 pre-incident: 300ms)
```

### Hypotheses tried

- H1: payments is saturated and failing -- the mirror image: true but
  secondary; its load is the product of retries, not the seed.
- H2: a bot or replay attack multiplying traffic -- killed by the
  per-order view: each user request generates the 4x pattern, no
  external source.
- H3: a client bug double-submitting checkouts -- killed by unique order
  ids: one submit per order, four authorize calls per submit.
- H4: retry amplification against a slow dependency -- confirmed by the
  ratio and the uniform 2-second attempt cliff.

### The reveal

Payments degraded first (a cache node failure doubled its latency to
~2 s), which pushed every attempt past the client's 2-second timeout.
The client retried timeouts four times with no backoff: one user request
became four authorizations, payments slowed further under the multiplied
load, timeouts bred retries, and the loop closed. The dependency's own
error rate barely moved -- the storm ran on latency, not errors, which
is why nothing obvious was red.

### Fix

```text
retry policy: max_attempts=2, backoff=exponential+jitter (100ms base),
              total budget 1500ms, retry only on connect error
client timeout: 2.5s with a circuit breaker: open at 50% failures/30s
```

Verification: a latency-injection test doubles payments' latency in
staging; the ratio holds near 1.2x, the breaker opens, and no storm
assembles.

### Prevention

An alert on request-multiplication ratio above 1.5x with flat traffic,
and a review rule that every retry policy declares a total time budget.

## 18. Case 18: Schema drift between services

| Field | Value |
| --- | --- |
| Domain | Contracts between services |
| Failure class | Enum value added without a contract bump |
| Time to diagnose | 5 hours |
| The signal that decided | the validator's allowed-values list versus a sample payload |
| Related | [failure-case-library-part-03.md](failure-case-library-part-03.md), webhook and contract cases |

### Symptom

Orders with a specific payment method get stuck in "processing"
forever; the fulfillment service rejects them silently, retries, and
gives up. The stuck fraction is small and stable -- exactly the orders
paid via the new "BNPL" method launched last week.

### Evidence

Fulfillment service rejection logs, one fingerprint:

```text
{"level":"warn","svc":"fulfill","msg":"invalid payment_status 'BNPL_PAID'",
 "allowed":["PAID","PENDING","REFUNDED","VOID"]}
```

A stuck order's payload, straight from the bus:

```json
{"order_id": 91002, "payment_status": "BNPL_PAID"}
```

The two services' release notes, one week apart:

```text
orders-api   v3.9.0: "add BNPL payment method (new payment_status values)"
fulfill-svc  v2.2.1: (no contract change; client regenerated from v3.8 spec)
```

### Hypotheses tried

- H1: BNPL provider webhooks are failing upstream -- killed by provider
  dashboards: callbacks are green and the order rows show PAID.
- H2: a queue outage -- killed by depth metrics: flat, and healthy
  orders flow through the same path.
- H3: the fulfillment DB rejects a new column -- killed by the logs: the
  rejection is a validation error before any database touch.
- H4: the enum drifted between services -- confirmed by the allowed list
  versus the payload.

### The reveal

`orders-api` extended its `payment_status` enum and deployed; the
fulfillment service's client was generated from the previous OpenAPI
spec, whose validator rejects unknown enum values at the edge. The
producer's release note was internal only -- no contract artifact was
published, so the consumer never regenerated. Strict validation did its
job and stranded exactly the new-method orders.

### Fix

```text
1. consumer: regenerate client from v3.9 spec; unknown enum values
   route to a "manual review" queue instead of a hard reject
2. replay: 1,214 stuck orders through the review path, all fulfill
```

Verification: an order with an enum value absent from the consumer's
spec lands in manual review with a warn log, not in retry hell.

### Prevention

Producer contract artifacts are published and CI fails when a consumer
builds against a stale schema, and consumers treat unknown enum values
as data to quarantine, not as protocol errors.
## 19. Case 19: Mobile API version skew

| Field | Value |
| --- | --- |
| Domain | Client edge and mobile |
| Failure class | Response shape change breaking shipped clients |
| Time to diagnose | 3 hours |
| The signal that decided | error rate grouped by app version |
| Related | [environment-debugging-workflows.md](../workflows/environment-debugging-workflows.md), section 2 |

### Symptom

Hours after the API deploy, crash-free sessions sag for one segment of
the iOS app: price rows render blank and some carts crash at checkout.
Android behaves; the web behaves. Server error rates look healthy.

### Evidence

Client-reported errors grouped by app version, from crash reporting:

```text
app 4.2.x:  crash-free 71.2%   (was 99.6%)   n = 38,400 sessions
app 4.3.x:  crash-free 99.5%   n = 51,900 sessions
```

One failing request's response, new shape:

```json
{"item_id": 8812,
 "price_breakdown": {"subtotal": 2490, "tax": 199, "total": 2689}}
```

The old client's expectation, from its decompiled parser:

```java
String price = json.getString("price");   // JSONException: No value for price
```

### Hypotheses tried

- H1: a bad asset or localized string shipped in a client update -- killed
  by the timeline: no client release occurred; the sag begins exactly at
  the API deploy minute.
- H2: a regional CDN problem -- killed by the version split: same region,
  same network, old app fails and new app succeeds.
- H3: currency formatting server-side regression -- killed by the new
  clients rendering fine: the data is present, differently shaped.
- H4: an API shape change against shipped parsers -- confirmed by the
  missing-key exception and the deploy correlation.

### The reveal

The API replaced the flat `price` string with a structured
`price_breakdown` object as part of a tax-display feature. The 4.3
clients parse the new shape; the 4.2 clients -- still in the wild and
still supported -- throw on the missing key and crash at the checkout
screen. The API team's compatibility matrix listed "oldest supported =
4.2" in a wiki the deploy checklist did not consult.

### Fix

```text
# additive restore, shipped same day behind no flag:
{"item_id": 8812,
 "price": "24.90",
 "price_breakdown": {"subtotal": 2490, "tax": 199, "total": 2689}}
```

Verification: app 4.2 crash-free rate recovers to 99.5% within two
hours; the shape-with-and-without-legacy-field is asserted by a contract
test.

### Prevention

API changes run contract tests against the oldest supported client
version matrix, and removals of legacy fields follow a deprecation
window with telemetry.

## 20. Case 20: Browser cache of old bundle

| Field | Value |
| --- | --- |
| Domain | Client edge and web |
| Failure class | Cached HTML referencing pruned hashed assets |
| Time to diagnose | 40 minutes |
| The signal that decided | 404s on old hashes with HTML cache HITs |
| Related | [rca-minis.md](rca-minis.md) case 05, CDN header drift |

### Symptom

After the 09:15 deploy, a steady trickle of users gets a blank page with
console errors for missing JavaScript chunks. Most users are fine. The
trickle decays over roughly an hour, then stops, which makes it look
like it fixed itself.

### Evidence

Access logs for one missing chunk, the sharpest slice:

```text
09:20-10:20: GET /static/app.7d41c2.js -> 404   n = 1,411
            referer varies, user agents spread across platforms
```

The HTML served to those users, from an edge cache log:

```text
GET / -> x-cache: HIT   age: 3,742   etag: W/"6c91-early"
```

The deploy's asset lifecycle:

```text
09:15:02 publish app.9a3e77.js (new hash)
09:15:03 prune app.7d41c2.js (old hash, per policy: prune immediately)
```

### Hypotheses tried

- H1: the new bundle itself is broken -- killed by fresh loads: every
  cold-cache session works, and error volume decays rather than grows.
- H2: CDN misrouting to a bad POP -- killed by region spread: failures
  span all regions proportionally to traffic.
- H3: service workers pinning stale precaches -- killed by the spread
  again: most affected sessions have no service worker.
- H4: long-lived cached HTML pointing at pruned assets -- confirmed by
  the HIT line and the prune policy.

### The reveal

The old HTML was cached (shared proxies, long-lived tabs, and one
aggressive intermediary) with a lifetime measured in hours; the deploy
pruned old chunks within one second. Any user whose browser loaded
pre-deploy HTML after 09:15:03 fetched HTML that references a deleted
file. The decay is the cache pool draining, which is why it "fixed
itself": the bug only looks transient because the poison expires.

### Fix

```text
1. re-serve the pruned chunk (rebuilt from the release tag) for 24h
2. asset policy: keep N-1 bundle for 7 days, prune on schedule
3. HTML: Cache-Control: no-cache with a short revalidate window
```

Verification: a replay of cached-HTML sessions against the origin pool
returns 200 for every referenced asset; a post-deploy synthetic crawl
with a cold and a warm cache both pass.

### Prevention

The N-1 retention policy is enforced in the publish pipeline, and the
deploy checklist includes the two-cache synthetic crawl.

## 21. Case 21: CORS preflight missing header

| Field | Value |
| --- | --- |
| Domain | Client edge and web |
| Failure class | Allow-Headers list missing a newly sent custom header |
| Time to diagnose | 25 minutes |
| The signal that decided | the browser's named missing header versus the allowlist |
| Related | [rca-case-studies.md](rca-case-studies.md) case 10, preflight at the gateway |

### Symptom

After the web client release that adds request tagging, one API fails
from browsers everywhere with CORS errors -- while the same API works
from curl, mobile, and server-side clients. Support escalates within
minutes; the backend swears "CORS is configured."

### Evidence

The preflight exchange, as the browser performs it:

```text
> OPTIONS /v1/telemetry
> Access-Control-Request-Headers: x-request-tag,content-type

< HTTP/1.1 204
< Access-Control-Allow-Origin: https://app.example.com
< Access-Control-Allow-Headers: content-type,x-request-id
```

The browser console error, naming the culprit:

```text
Access to fetch blocked: Request header field x-request-tag is not
allowed by Access-Control-Allow-Headers in preflight response.
```

The allowlist's provenance:

```text
gateway config: allow_headers = [content-type, x-request-id]
last modified: 2024-11-02  (before x-request-tag existed)
```

### Hypotheses tried

- H1: the gateway lost its CORS config in the release -- killed by the
  preflight response: origins and the existing headers are all present;
  the config is alive.
- H2: the new client code sends a wrong origin -- killed by the response:
  origin is accepted; the failure is in the header list, not the origin.
- H3: credentials mode mismatch breaking the preflight -- killed by the
  console: the error names a specific header, not credentials.
- H4: the custom header is not on the preflight allowlist -- confirmed
  by the named field and the stale config date.

### The reveal

CORS preflight is exact-match on `Access-Control-Allow-Headers`. The
client release added `x-request-tag` to every telemetry call, which made
the previously-simple request "non-simple" and forced a preflight; the
gateway's allowlist, unchanged since 2024, answered 204 but without the
new header, and the browser refused to proceed. curl and mobile have no
preflight step, which is why everyone but browsers "worked."

### Fix

```yaml
# gateway CORS config:
allow_headers: [content-type, x-request-id, x-request-tag]
# then invalidate the gateway's cached preflight responses
```

Verification: the browser flow passes in staging; a CI test asserts
preflight success for every custom header the client sends, generated
from the client's header inventory.

### Prevention

A generated preflight test in CI covering every header any client
sends, so the allowlist and the client evolve in one change set.

## 22. Case 22: WebSocket reconnect storm

| Field | Value |
| --- | --- |
| Domain | Client edge and realtime |
| Failure class | Heartbeat interval longer than idle timeout |
| Time to diagnose | 60 minutes |
| The signal that decided | the sawtooth period matching the LB timeout |
| Related | [rca-minis.md](rca-minis.md) case 17, amplification thinking |

### Symptom

Connection counts on the realtime gateway sawtooth all day: 40,000
connections climbing, then a cliff dropping to 12,000, recovering,
cliff again. Backend CPU spikes with each cliff, chat latency jitters,
and one peripheral service falls over at every peak. Users report
periodic "reconnecting..." flashes.

### Evidence

Connection count with the period that decided:

```text
conn gauge: 39,900 -> 12,400 -> 38,900 -> 12,900 -> ...
period: 60 seconds, precisely, across the whole day
```

Load balancer logs at each cliff:

```text
12:04:00 idle timeout: 3,100 conns closed (no data for 60s)
12:05:00 idle timeout: 3,050 conns closed
```

Client reconnect behavior after the drop:

```text
12:04:00.1 reconnect storm: 3,098 connects within 900ms
           jitter: none, all clients retry immediately
```

The heartbeat config, changed in last week's "reduce chatter" PR:

```text
ping interval: 75s  (was 30s)   LB idle timeout: 60s (unchanged)
```

### Hypotheses tried

- H1: a deploy restarted the fleet -- killed by the periodicity: deploys
  do not repeat every 60 seconds for a day.
- H2: an attack or scanner cycle -- killed by connection provenance: the
  cliffing connections are legitimate authenticated sessions.
- H3: a memory leak crashing the gateway on a cycle -- killed by
  process uptime and heap: stable; the drops are LB-initiated closes.
- H4: heartbeat slower than the idle timeout -- confirmed by the config
  diff and the 60-second period.

### The reveal

The chatter-reduction PR raised the client ping interval to 75 seconds,
above the load balancer's 60-second idle timeout. Every connection goes
silent at second 60 and is killed; every killed client reconnects
immediately and without jitter, so the whole population lands on the
gateway in under a second. The sawtooth is the new steady state, and
each spike is a self-inflicted thundering herd.

### Fix

```text
ping interval: 25s (idle timeout 60s, headroom factor > 2)
reconnect: jittered exponential backoff, 0-2s initial spread
```

Verification: the sawtooth flattens within one cycle; a staging LB
fault-injection closes 5% of connections and reconnects spread over
seconds instead of milliseconds.

### Prevention

A config invariant test asserting heartbeat interval is below half the
idle timeout wherever both are deployed, and jitter required in every
reconnect policy.

## 23. Case 23: Image EXIF rotation

| Field | Value |
| --- | --- |
| Domain | Media pipeline |
| Failure class | Orientation metadata lost in re-encoding |
| Time to diagnose | 70 minutes |
| The signal that decided | the same file rendering two ways across the pipeline |
| Related | [failure-case-library-part-04.md](failure-case-library-part-04.md), media cases |

### Symptom

Portrait photos taken on phones upload fine but appear rotated 90
degrees in the web gallery, while the mobile app shows them upright for
the same image. Thumbnails are rotated; the original download is
correct. Started when the resize-at-upload pipeline shipped.

### Evidence

The original file, straight from the camera:

```text
$ identify -verbose IMG_4471.jpg | grep -i -E 'orient|exif'
Orientation: RightTop
Exif Orientation: 6
```

The served thumbnail, post-pipeline:

```text
$ identify -verbose thumb_4471.jpg | grep -i orient
(nothing -- no orientation metadata at all)
$ identify thumb_4471.jpg
640x480          <- landscape dimensions, content rotated
```

The pipeline's resize step, which re-encodes:

```python
img = Image.open(source)
img = img.resize(THUMB)
img.save(dest, "JPEG", quality=82)   # strips EXIF, ignores orientation
```

### Hypotheses tried

- H1: the phone sends rotated pixels -- killed by downloading the
  original: its pixels are landscape-encoded with an orientation tag,
  which browsers and the mobile app honor.
- H2: CSS transform regressions in the gallery -- killed by A/Bing the
  markup: the raw image URL itself is rotated when opened directly.
- H3: a browser EXIF handling change -- killed by the pipeline diff: the
  re-encode is the only new step between original and display.
- H4: the resize step drops orientation and re-encodes raw pixels --
  confirmed by `identify` on both ends of the pipeline.

### The reveal

Camera sensors store pixels in one fixed orientation and express display
orientation as an EXIF tag. Viewers honor the tag; the new pipeline's
`Image.open().resize().save()` reads raw pixels, writes raw pixels, and
drops the tag -- so the thumbnail bakes in the raw orientation while
every consumer expects the tagged one. The mobile app survived because
it renders the original URL for previews.

### Fix

```python
from PIL import ImageOps
img = ImageOps.exif_transpose(Image.open(source))  # apply, bake, strip
img = img.resize(THUMB)
img.save(dest, "JPEG", quality=82)
```

Verification: a fixture set of one image per EXIF orientation (2, 3, 4,
5, 6, 7, 8) renders upright end to end; `identify` shows no orientation
tag and correct dimensions on outputs.

### Prevention

The media pipeline test suite includes the orientation fixture set, and
ingest normalizes orientation exactly once, at upload.

## 24. Case 24: Float currency rounding

| Field | Value |
| --- | --- |
| Domain | Payments and correctness |
| Failure class | Float accumulation plus mismatched rounding rules |
| Time to diagnose | 1 day |
| The signal that decided | sum-order sensitivity and the provider's per-line totals |
| Related | [rca-case-studies.md](rca-case-studies.md) case 01, the rounding flake |

### Symptom

The finance reconciliation reports a 1-cent mismatch between cart totals
and captured charges on about 0.3% of orders, always in the buyer's
favor, and always exactly one cent. Volume makes it a real leak; the
provider's dashboard agrees with the charge side, which starts the
argument about who rounds wrong.

### Evidence

A mismatched order, item by item:

```text
line 1: 4.10   line 2: 4.10   line 3: 4.10
cart total displayed:      12.30
charge captured:           12.29
```

The same lines summed in a float accumulator, order included:

```text
0.1 + 0.2 == 0.30000000000000004   (and 3 x 4.10 accumulates to 12.299999...)
round(12.299999..., 2) -> 12.29    (banker's rounding at the binary layer)
```

The two rounding contracts, side by side:

```text
our cart:  sum floats -> round(2) once at charge time
provider:  round each line half-up to 2, then sum the rounded lines
```

### Hypotheses tried

- H1: a discount calculation bug -- killed by zero-discount orders
  mismatching too: the flaw needs no discount to reproduce.
- H2: a currency or tax table sync issue -- killed by the provider
  dashboard: their per-line sums match our per-line sums; only the
  single-shot total differs.
- H3: a race between price updates -- killed by reproducibility: the
  same item set mismatches deterministically in staging.
- H4: float accumulation plus rule mismatch -- confirmed by a property
  test on random baskets.

### The reveal

Prices were stored as IEEE 754 doubles, accumulated in float, and
rounded once at charge time with the platform's default half-even
rounding. The provider rounds each line half-up and sums the rounded
values. Wherever the accumulated error lands the total just below a
half-cent boundary, the two rules disagree by exactly one cent. The
property test found the disagreement rate at 0.29% -- matching finance's
0.3% to the decimal, which closed the argument with the provider.

### Fix

```python
from decimal import Decimal, ROUND_HALF_UP
# money never touches float from here:
total = sum((line.amount for line in cart), Decimal("0")).quantize(
    Decimal("0.01"), rounding=ROUND_HALF_UP)
```

Verification: the property test on 100,000 random baskets asserts
cart total equals provider-style per-line sum for every case; the
reconciliation mismatch count goes to zero over the next week.

### Prevention

A repository-wide lint forbidding float for monetary fields, and the
property test joining cart, invoice, and provider rounding in CI.
## 25. Case index by symptom and by signal

When none of the twenty-four cases matches directly, read down these two
indexes: the symptom index for the failure's shape, the signal index for
the instrument that decided. A neighboring case is a hypothesis source;
these indexes are how you choose which hypotheses to borrow and what to
query first.

Index by symptom class:

| Case | Symptom class | The signal that decided |
| --- | --- | --- |
| 01 | Scheduled work silently absent | syslog CMD line truncated at the percent sign |
| 02 | Works in staging, fails in prod | boot-time fallback warning plus manifest diff |
| 03 | Intermittent errors during a rollout window | pod ages overlapping the error window |
| 04 | Cross-tenant data bleed | two trace ids sharing one cache key |
| 05 | Regional blank pages after deploy | per-region Cache-Control on one URL |
| 06 | Requests hang until restart | monotonic pool waiters plus idle-in-transaction states |
| 07 | Waves of 401s from one instance | per-node clock offsets |
| 08 | Global behavior change, nothing deployed | flag evaluations resolved from default |
| 09 | Duplicate job side effects | runtime p99 versus visibility timeout |
| 10 | Silent lost edits | audit trail versus row content |
| 11 | Deleted rows return nightly | the upsert's conflict arm |
| 12 | Two layers disagree on list order | the same list sorted by both engines |
| 13 | Regression after a config refresh | staged halvings converging on one knob |
| 14 | Timeouts clustered on old pods | resolver TTL property and pod-age slice |
| 15 | Non-browser clients fail TLS | openssl verify code 21 |
| 16 | Orders never processed, no consumer errors | three sampled DLQ messages, one parse error |
| 17 | Dependency load 4x with flat traffic | request multiplication ratio |
| 18 | A subset of orders stuck in processing | the validator's allowed-values list |
| 19 | Crash-free sag for one client version | error rate grouped by app version |
| 20 | Blank pages that decay over an hour | 404s on pruned hashes behind HTML cache HITs |
| 21 | CORS failures from browsers only | the preflight response's named missing header |
| 22 | Sawtooth connections and reconnect flashes | cliff period matching the idle timeout |
| 23 | Rotated media on one surface only | orientation metadata across the pipeline |
| 24 | One-cent reconciliation mismatches | sum-order sensitivity and per-line contracts |

Index by deciding signal:

- Metric slices and pairing: 06, 14, 17, 22 -- the USE and RED reads of
  [../references/observability-triage-depth.md](../references/observability-triage-depth.md)
  section 3.
- Log fingerprints and first occurrences: 01, 08, 09, 16, 18 -- the R2
  and R3 recipes, section 2.4, and the silence detectors of section 2.5.
- Config, manifests, and diffs: 02, 03, 08, 13, 22 -- law 4's most
  recent change, made checkable by annotations.
- Cross-layer evidence (headers, dumps, two engines, one artifact): 04,
  05, 11, 15, 19, 20, 21, 23 -- each decided by comparing two claims of
  the same fact.
- Arithmetic and property tests: 12, 24 -- where the bug is a rule
  mismatch, not a runtime event.

The cases are entry points, not endpoints. When a mini's reveal matches
your incident, take the hypothesis to the reproduction recipes in
[../references/playbooks.md](../references/playbooks.md), work the fix
under the laws in [../laws/debugging-laws.md](../laws/debugging-laws.md),
fill the evidence worksheet in
[../checklists/debug-checklists.md](../checklists/debug-checklists.md),
and if the session stalls, recover from the FAQ's stalled-session index
in [../faq/debug-faq.md](../faq/debug-faq.md). Every fix ships with the
regression test its prevention line names, because the one-line
preventions in this file are the compressed form of what the deep cases
in [rca-case-studies.md](rca-case-studies.md) demonstrate at full length.
