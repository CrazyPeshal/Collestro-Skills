# Incident and Postmortem Library

Ten fully worked incident case studies for the `collestro-ship` skill. Each case follows the
same arc: what happened, how it was detected, how it was mitigated, what actually caused it,
the blameless postmortem exactly as the team wrote it, and what earlier monitoring would have
changed. The cases are teaching material. Read one before you chair an incident review, or
work through one as a model when you write your own postmortem.

This file deliberately does not re-teach rules or mechanics. It shows them being used under
pressure:

- Normative rules R-SHP-01..60 and their verification methods: [rules/release-rule-catalog.md](../rules/release-rule-catalog.md)
- Step-by-step incident response and postmortem workflows: [workflows/deployment-workflows.md](../workflows/deployment-workflows.md) (sections 8 and 9)
- Rollback decision tree, feature flags, expand/contract mechanics, one-page postmortem template: [references/release.md](../references/release.md)
- The long pre-launch sweep that prevents most of what follows: [checklists/103-production-readiness-checklist.md](../checklists/103-production-readiness-checklist.md)
- Control library cited per case (dead letter queues, kill switches, structured logs, IaC): [references/production-readiness-controls-part-01.md](../references/production-readiness-controls-part-01.md) through part-08
- Source research on the tools these runbooks lean on: [sources/devops-repos.md](../sources/devops-repos.md)
- Quick answers to shipping questions: [faq/ship-faq.md](../faq/ship-faq.md)

All companies, systems, people, dates, and numbers in this library are fictional composites
built for teaching. Times are local to the fictional company. Money is USD. Every postmortem
is blameless by construction: it names systems, decisions, and gaps, never people to blame.

## Table of contents

- [1. Case 1: bad deploy causes checkout 500s](#1-case-1-bad-deploy-causes-checkout-500s)
- [2. Case 2: migration locks the orders table](#2-case-2-migration-locks-the-orders-table)
- [3. Case 3: third-party payment API outage](#3-case-3-third-party-payment-api-outage)
- [4. Case 4: certificate expiry takes the API down](#4-case-4-certificate-expiry-takes-the-api-down)
- [5. Case 5: queue backlog from a consumer bug](#5-case-5-queue-backlog-from-a-consumer-bug)
- [6. Case 6: cache stampede after a TTL change](#6-case-6-cache-stampede-after-a-ttl-change)
- [7. Case 7: silent data loss from an unmonitored job](#7-case-7-silent-data-loss-from-an-unmonitored-job)
- [8. Case 8: cost spike from a runaway feature flag](#8-case-8-cost-spike-from-a-runaway-feature-flag)
- [9. Case 9: DNS misconfiguration after a provider migration](#9-case-9-dns-misconfiguration-after-a-provider-migration)
- [10. Case 10: security disclosure and response](#10-case-10-security-disclosure-and-response)
- [11. Cross-case patterns and how to run the review](#11-cross-case-patterns-and-how-to-run-the-review)

## 1. Case 1: bad deploy causes checkout 500s

**Service context.** Northwind Goods, a mid-size retail site. `checkout-api` handles preview,
tax, and confirm endpoints. Deploys go through a pipeline that builds one immutable artifact,
runs it in staging for an hour, then promotes. Rollback is a single command and is drilled
monthly in staging.

### 1.1 Incident summary

| Field | Value |
| --- | --- |
| Incident ID | INC-2024-0317 |
| Severity | SEV-2 (core purchase path degraded, no data loss) |
| Start | Tuesday 2024-03-19 14:02:10 local |
| Detected | 14:06:32 by the synthetic checkout probe |
| Mitigated | 14:15:47 by rollback to the previous artifact |
| Resolved | 14:41:00 after residual checks |
| Cause | Config loader shipped fail-fast behavior for a key that did not exist in prod |
| Duration of user impact | 17 minutes |

### 1.2 Timeline

```text
2024-03-19 13:58  Release v2024.118.4 passes staging soak; on-call approves promotion.
14:02:10  checkout-api v2024.118.4 finishes rolling to all 24 pods.
14:02:11  First 500 on /v2/checkout/preview. Error rate climbs to 38% within 90 seconds.
14:06:32  Synthetic probe "probe-checkout-sandbox-buy" fails 3 consecutive runs;
          PagerDuty pages the on-call SRE with the runbook link.
14:08:20  On-call joins, confirms 5xx ratio alert also firing, opens incident channel
          #inc-0317, declares SEV-2, takes incident commander role, pulls in a second engineer.
14:09:05  Timeline bot starts recording. Comms lead posts first status update.
14:11:30  Deploy annotation on the error dashboard shows the 500 spike starts exactly at
          the v2024.118.4 rollout boundary.
14:12:40  Abort criteria met (core path down, rollback path rehearsed). IC calls rollback.
14:15:47  `shipctl release rollback checkout-api --to v2024.118.3` completes; pods healthy.
14:19:10  Error rate back to baseline 0.02%; probe green; SEV-2 downgraded to monitoring.
14:41:00  Payment queue drained, no orphaned authorizations, incident closed.
```

### 1.3 Impact quantification

```text
Failed checkout attempts (preview + confirm): 3,142 over 17 minutes
Estimated delayed gross merchandise value:    $46,800 (91% recovered within 2 hours)
Support tickets opened:                       61 (macro answered, no escalations)
Affected users:                               2,896 unique sessions
Data integrity:                               No double charges. Idempotency keys held.
Confidence:                                   High for request counts (gateway logs),
                                              medium for delayed GMV (historical
                                              conversion of recovered sessions).
```

### 1.4 Detection

Detection came from the synthetic probe, not from users. The probe runs a real sandbox
purchase against prod every 60 seconds from two regions and pages on three consecutive
failures. The generic 5xx-ratio alert fired 90 seconds later and would have caught it alone,
but the probe carried the runbook link that told the on-call exactly what was broken.

What did not fire: the deploy-time smoke test covered search and product pages, not checkout.
A checkout-path smoke step would have failed the pipeline promotion at 13:58, before any user
saw a 500. That gap is action item three in the postmortem below.

### 1.5 Mitigation and recovery

The team did not diagnose during the incident. The deploy annotation correlated the failure
with the rollout, the abort criteria were pre-agreed ("checkout 5xx over 20% for 5 minutes,
rollback path rehearsed"), so the incident commander called rollback without waiting for a
root cause. Execution took one command and four minutes because the rollback drill runs
monthly in staging: the same command, the same artifact promotion path, the same verification
checklist (probe green, 5xx baseline, payment queue depth flat).

Recovery checks after rollback: payment authorization queue drained with no orphans, no
duplicate charges (idempotency keys were already in v2024.118.3), and the config key that
caused the failure was inventoried as `TAX_URL` in the prod secret store versus
`TAX_PROVIDER_URL` in the new loader's contract.

### 1.6 Root cause versus contributing factors

**Root cause.** Release v2024.118.4 replaced the config loader. The old loader logged a
warning and used a default when an environment key was missing; the new loader threw at
client-construction time. The key `TAX_PROVIDER_URL` existed in staging's env file but prod's
secret store still used the older name `TAX_URL` from a secrets migration three weeks earlier.
Every request that constructed the tax client threw, and the framework turned that into a 500.

This is a config contract change wearing a code-change costume. The fail-fast behavior is
good engineering; shipping it without verifying the prod config inventory is the failure.

**Contributing factors.**

1. Staging and prod config drift was undetected; no job compared required keys against the
   actual secret-store inventory in either environment.
2. The promotion smoke test did not exercise checkout, so the pipeline promoted a broken
   artifact that a 40-second sandbox purchase would have caught.
3. The old loader's silent default had masked the drift for three weeks. Silent fallbacks
   hide contract changes until the day someone removes the fallback.
4. No config-schema validation step existed in CI where a required-keys manifest could have
   failed the build.

### 1.7 The postmortem document

```markdown
# Postmortem INC-2024-0317: checkout 500s after config loader release

Date: 2024-03-19. Author: incident commander on duty. Reviewers: platform, backend lead.
Status: action items tracked in JIRA epic SHIP-812. Blameless by policy: this document
describes system behavior and process gaps, not individual fault.

## Summary

Release v2024.118.4 changed the config loader to fail fast on missing keys. A key the new
loader requires existed under a different name in the prod secret store, so every request
constructing the tax client returned 500 for 17 minutes. The synthetic checkout probe paged
within 5 minutes; the on-call rolled back within 10 minutes of the page because the rollback
path is drilled monthly. No data was lost and no charges were duplicated.

## Impact

3,142 failed checkout attempts, 2,896 affected sessions, an estimated $46.8k of delayed GMV
(91% recovered), 61 support tickets. Severity SEV-2. Duration 17 minutes.

## Trigger and root cause

Trigger: promotion of v2024.118.4 at 14:02.
Root cause: a fail-fast config contract change shipped without a check that the prod config
inventory satisfies the contract. Staging had the key; prod did not. The old loader's
silent default had masked the drift for three weeks.

## What went well

- The synthetic probe detected the failure before users and carried the runbook link.
- The abort criteria were pre-agreed, so rollback was a decision, not a debate.
- The monthly rollback drill made execution boring: one command, four minutes, checklist.
- Idempotency keys on the payment path prevented duplicate charges during the bad window.

## What went poorly

- No job compares required config keys against the secret-store inventory per environment.
- The promotion smoke test covers search and product pages but not checkout.
- The old loader's silent default delayed discovery of the drift by three weeks.

## Action items

| ID | Action | Owner | Due | Type |
| --- | --- | --- | --- | --- |
| SHIP-813 | CI job validates the app config manifest against a per-environment key inventory; fail the build on missing keys. | Platform | 2024-03-29 | Prevent |
| SHIP-814 | Parity check script diffing staging vs prod config key names, run weekly, report in #platform. | Backend lead | 2024-04-05 | Prevent |
| SHIP-815 | Extend promotion smoke test to a sandbox checkout purchase (preview + confirm). | QA | 2024-04-12 | Detect |
| SHIP-816 | Add deploy annotations to all tier-1 dashboards (done during incident, formalize). | SRE | 2024-03-22 | Detect |
| SHIP-817 | Keep the monthly rollback drill; add a config-change release to the drill rotation. | SRE | standing | Mitigate |

## Lessons

Fail-fast config changes are schema changes: they need inventory checks, parity tests, and a
smoke test on the path they can break. The four-minute rollback is the direct return on the
monthly drill. Detecting before users is worth more than diagnosing fast.
```

### 1.8 What monitoring would have caught it earlier

```promql
# 5xx ratio on the checkout path, paging tier (existed, fired at 14:03:40)
sum(rate(http_requests_total{service="checkout-api",code=~"5.."}[2m]))
  / sum(rate(http_requests_total{service="checkout-api"}[2m])) > 0.20

# The probe that actually paged first (existed): sandbox buy every 60s, page on 3 failures

# What was missing: alert on new 5xx signature after a deploy annotation
changes(sum(rate(http_requests_total{service="checkout-api",code=~"5.."}[5m]))[10m:]) > 0
  and changes(deploys_total{service="checkout-api"}[15m]) > 0
```

A config-key drift job comparing the loader's required-keys manifest against the secret-store
inventory would have caught the underlying problem three weeks earlier, when the secrets
migration renamed the key, not on release day.

### 1.9 Lessons

1. A monthly rollback drill converts the worst incident decision into the fastest one. The
   drill is why MTTR here was 17 minutes instead of an afternoon.
2. Treat config contract changes like schema changes: inventory, parity check, migration note.
3. Smoke tests must cover the revenue path, not just the marketing path.
4. Silent defaults are deferred incidents; fail loudly in non-prod, fail visibly in logs.
5. Deploy annotations on dashboards turn "what changed?" from a question into a lookup.

**Cross-references.** Rules R-SHP-01..10 (release readiness) and R-SHP-29..36 (rollback) in
[rules/release-rule-catalog.md](../rules/release-rule-catalog.md); rollback decision tree in
[references/release.md](../references/release.md); workflow 4 (canary with automated rollback
criteria) in [workflows/deployment-workflows.md](../workflows/deployment-workflows.md).

## 2. Case 2: migration locks the orders table

**Service context.** Northwind Goods again, one month later. The `orders` table holds 220
million rows on PostgreSQL 14. A release r-2411 ships a referral feature whose migration
rewrites a column type. Migrations run unattended from the CI `db-migrate` job at 02:10.

### 2.1 Incident summary

| Field | Value |
| --- | --- |
| Incident ID | INC-2024-0422 |
| Severity | SEV-2 (orders API writes blocked, reads timed out behind the lock queue) |
| Start | Wednesday 2024-04-24 02:10:33 (migration start) |
| Detected | 02:14:40 by the new lock-wait alert; 02:15:10 by p99 latency page |
| Mitigated | 02:24:05 by killing the blocking query and cancelling the migration |
| Resolved | 03:20:00 after a safe two-phase migration completed |
| Cause | Blocking ALTER TABLE queued behind a long reporting query; lock queue starved the API |
| Duration of user impact | 13 minutes |

### 2.2 Timeline

```text
2024-04-24 01:45:00  Nightly reporting query starts on the primary (expected runtime ~40 min).
02:10:33  CI job db-migrate runs r-2411 migration:
          ALTER TABLE orders ALTER COLUMN region_id TYPE integer USING region_id::integer;
          PostgreSQL requests ACCESS EXCLUSIVE on orders; the reporting query holds a
          conflicting lock; the ALTER waits.
02:11:20  Every new query against orders queues behind the ALTER. p95 latency climbs.
02:13:05  PgBouncer pool exhausts; orders API returns 504s; checkout degrades.
02:14:40  Alert pg_lock_wait_seconds > 30 for 2m fires (added two weeks earlier for a
          different incident; first page it has ever sent).
02:15:10  p99 latency page for orders-api. On-call DBA joins #inc-0422, declares SEV-2.
02:16:30  pg_stat_activity shows the ALTER waiting behind the reporting query; the API
          failure is collateral damage of the lock queue, not an app bug.
02:21:10  Decision: stop the bleeding first. Cancel reporting query, terminate migration
          session. No data was written; the ALTER never acquired the lock.
02:24:05  Lock queue clears; pool recovers; API back to baseline by 02:26.
02:41:00  Migration re-run safely in two phases (see 2.5) with lock_timeout and retries.
03:20:00  Backfill verified, constraint validated, incident closed.
```

### 2.3 Impact quantification

```text
Failed orders-api requests:            9,412 (504s and 500s) over 13 minutes
Blocked writes:                        ~11 minutes (lock queue, not app failure)
Checkout conversion during window:     down 34% versus the same minute-of-week baseline
Abandoned carts that recovered later:  214 traced by session replay sampling
Data integrity:                        none affected; the ALTER never acquired its lock
Confidence:                            high on request counts, medium on conversion delta
```

### 2.4 Detection

The lock-wait alert saved the night. Two weeks earlier a smaller lock stall had prompted the
team to add `pg_lock_wait_seconds > 30 for 2m` as a paging alert. Without it, the first
signal would have been the p99 page at 02:15, which names a symptom but not the mechanism;
the DBA would have spent minutes relating API latency to database locks. The alert as written
points at `pg_stat_activity` and says in its annotation: "something holds a lock and
everything else is queuing; run the lock-chain query in the runbook."

What was missing: no pre-flight check stopped a known-blocking migration from running
unattended while a nightly reporting query was scheduled on the primary.

### 2.5 Mitigation and recovery

Mitigation followed the rule: stop the damage before diagnosing the root cause. The DBA
cancelled the reporting query (`pg_cancel_backend`), terminated the migration session
(`pg_terminate_backend`), and the lock queue drained in under a minute because nothing had
been written yet. Recovery verification: pool saturation back under 40%, orders write rate
flat, checkout probe green.

The migration then ran safely as an expand/contract pair:

```sql
-- Phase 1 (fast, app-compatible with old and new code): add the new column form
ALTER TABLE orders ADD COLUMN region_id_new integer;
UPDATE orders SET region_id_new = region_id::integer
  WHERE id BETWEEN :batch_start AND :batch_end;   -- 50k-row batches, 100ms sleeps
-- repeat until backfilled, in application-peak-safe windows

-- Phase 2 (short lock, only after backfill): attach and swap
ALTER TABLE orders ADD CONSTRAINT orders_region_id_nn
  CHECK (region_id_new IS NOT NULL) NOT VALID;    -- metadata only, no scan
ALTER TABLE orders VALIDATE CONSTRAINT orders_region_id_nn;  -- SHARE UPDATE EXCLUSIVE
ALTER TABLE orders ALTER COLUMN region_id DROP NOT NULL,
                ALTER COLUMN region_id_new SET NOT NULL;
-- later release: drop region_id (contract migration)
```

The re-run also went through a migration wrapper that sets `lock_timeout = 5s` and
`statement_timeout = 60s` per statement and retries three times, so a future long query can
only cost the migration a few failed attempts, never a lock queue.

### 2.6 Root cause versus contributing factors

**Root cause.** The r-2411 migration performed a table-rewriting ALTER under an ACCESS
EXCLUSIVE lock with no lock budget, on a table serving live traffic, while a long reporting
query was scheduled to overlap the window. The API outage was the lock queue, not the code.

**Contributing factors.**

1. The expand/contract pattern was documented in `references/release.md` but not yet adopted
   as the default migration style; the author of r-2411 had not read it.
2. The migration framework had no per-statement `lock_timeout`, so "wait indefinitely" was
   the default behavior of every DDL statement.
3. The nightly reporting query ran on the primary during the exact window when migrations
   run, and nothing deconflicted the two calendars.
4. The CI job ran migrations unattended with no human checkpoint for DDL on tier-1 tables.
5. No alert existed for migration duration or migration retries, so a migration that quietly
   waited 10 minutes for a lock produced no signal of its own.

### 2.7 The postmortem document

```markdown
# Postmortem INC-2024-0422: lock queue starved the orders API during r-2411

Date: 2024-04-24. Author: DBA on duty. Reviewers: platform, data engineering.
Status: actions in epic SHIP-830. Blameless: the migration author followed the process that
existed; the process allowed a blocking migration.

## Summary

An unattended CI migration requested an ACCESS EXCLUSIVE lock on orders (220M rows) at 02:10
and queued behind a 40-minute reporting query. Every orders query queued behind the ALTER.
The pool exhausted and the orders API returned 504s for 13 minutes. The two-week-old
lock-wait alert paged the DBA, who cancelled the query and the migration; nothing had been
written, so recovery was instant. The migration then completed safely using the
expand/contract pattern with a lock budget.

## Impact

9,412 failed requests, writes blocked ~11 minutes, checkout conversion down 34% in-window,
214 carts recovered later. No data integrity issues.

## Trigger and root cause

Trigger: r-2411 DDL at 02:10:33.
Root cause: a table-rewriting ALTER with no lock budget, run unattended in a window with a
known long query on the primary.

## What went well

- The lock-wait alert paged 5 minutes in, before most users noticed, with a runbook link.
- Mitigation stopped the queue without data loss or a forward-fix attempt under pressure.
- The safe re-run finished the feature the same night with zero user impact.

## What went poorly

- Expand/contract was documented but not mandatory, so it was optional in practice.
- The migration framework defaulted to waiting forever for locks.
- Reporting and migrations shared a calendar nobody owned.
- Migrations produced no telemetry of their own (duration, retries, lock waits).

## Action items

| ID | Action | Owner | Due | Type |
| --- | --- | --- | --- | --- |
| SHIP-831 | Adopt expand/contract as the default migration style; add two worked examples to the migrations README. | DBA lead | 2024-05-10 | Prevent |
| SHIP-832 | Migration wrapper sets lock_timeout=5s, statement_timeout=60s, retries 3x, logs per-statement duration. | Platform | 2024-05-03 | Prevent |
| SHIP-833 | Move nightly reporting to a replica; forbid reporting queries on the primary after 01:00. | Data eng | 2024-05-17 | Prevent |
| SHIP-834 | CI db-migrate requires an owner ack comment for tier-1 DDL; page that owner on failure. | Eng manager | 2024-05-10 | Process |
| SHIP-835 | Emit migration metrics (duration, retries, lock waits) and alert when a migration holds a wait > 30s. | SRE | 2024-05-03 | Detect |

## Lessons

Every ALTER statement carries a lock budget; if you do not set one, the database sets it to
infinity and your users pay it. Schema changes are deploys and deserve the same observability.
Patterns only work when they are the default path through the tooling.
```

### 2.8 What monitoring would have caught it earlier

```sql
-- Alert query behind pg_lock_wait_seconds (the alert that fired)
SELECT max(now() - query_start) AS longest_wait
FROM pg_stat_activity
WHERE wait_event_type = 'Lock' AND state = 'active';
-- paging rule: longest_wait > 30s for 2m -> page DBA with runbook link
```

```yaml
# Missing then, added now: the migration job reports itself
metrics:
  - db_migration_duration_seconds{release, statement}
  - db_migration_lock_wait_seconds_total{release}
alerts:
  - alert: MigrationWaitingOnLock
    expr: db_migration_lock_wait_seconds_total increase > 30
    for: 1m
    annotations:
      runbook: runbooks/db-migration-lock-wait.md
```

A pre-flight job would also have caught it before 02:10: compare the migration's lock needs
against `pg_stat_activity` and refuse to start while queries longer than the migration's
budget are running on the primary.

### 2.9 Lessons

1. Expand/contract is not a style preference; it is the difference between a 40-second
   metadata change and a 13-minute outage.
2. Set `lock_timeout` on every DDL runner. Waiting forever for a lock is a silent outage.
3. Deconflict the migration calendar and the reporting calendar; someone must own the window.
4. A generic lock-wait alert is cheap and catches a whole family of incidents.
5. Migrations need their own metrics; an unobservable job is an unmanaged risk.

**Cross-references.** Rules R-SHP-29..36 (rollback and recovery) and R-SHP-37..44 (monitoring)
in [rules/release-rule-catalog.md](../rules/release-rule-catalog.md); expand/contract mechanics
in [references/release.md](../references/release.md); workflow 6 (database-backed release) in
[workflows/deployment-workflows.md](../workflows/deployment-workflows.md); control PR-025 (dead
letter queues) and related reliability controls in
[references/production-readiness-controls-part-02.md](../references/production-readiness-controls-part-02.md).

## 3. Case 3: third-party payment API outage

**Service context.** Vireo Books, a subscription reading service. Checkout calls the payment
service provider (PSP) synchronously with a 30-second client timeout and three automatic
retries. A circuit breaker and a secondary PSP were built last quarter; the breaker defaults
to off because "we never got around to the false-positive review." One regional PSP outage on
a Friday evening becomes the test.

### 3.1 Incident summary

| Field | Value |
| --- | --- |
| Incident ID | INC-2024-0608 |
| Severity | SEV-2 (checkout degraded 52 minutes, then fully down 9 minutes) |
| Start | Friday 2024-06-07 19:40 local (PSP regional degradation begins) |
| Detected | 19:47 by the PSP dependency probe |
| Mitigated | 20:03 (breaker on), 20:31 (traffic on secondary PSP) |
| Resolved | 20:41 after PSP recovers and breaker half-open probes confirm |
| Cause | Synchronous hard dependency without a timeout budget; retries amplified the failure |
| Duration of user impact | 61 minutes (degraded), 9 minutes of full checkout failure |

### 3.2 Timeline

```text
2024-06-07 19:40  PSP regional gateway begins throwing 503s and intermittently timing out
          (their status page updates at 19:52, no feed we consume yet).
19:41  Checkout latency p99 climbs from 420ms to 9.8s: each request waits on the PSP.
19:44  Retry logic fires up to 3 attempts per request; effective load on PSP triples.
19:47  Dependency probe "probe-psp-health" fails 5/5; page: "PSP checkout dependency failing".
19:48  On-call joins. Web server thread pools fill with PSP waits; other endpoints slow too.
19:52  PSP status page confirms regional incident. We cannot fix the PSP.
19:55  Decision: enable the circuit breaker flag `psp_breaker_enabled=true` and drop retries.
20:03  Breaker opens after error ratio crosses threshold; checkout fails fast (<80ms) with a
          clean "try another card later" UX instead of 30-second hangs. Full failure ends.
20:07  Fail-fast errors now visible; product asks: can we keep selling? Secondary PSP exists
          in code but was never load-tested. IC approves a 10% shadow test of secondary.
20:18  Secondary PSP passes shadow test for 10 minutes (auth + capture + void all green).
20:31  Traffic shifted: 100% of new charges to secondary PSP; queue-and-forward started for
          the 1,143 charges that failed during the outage window, with idempotency keys.
20:39  PSP primary recovers; breaker half-open probes green for 3 minutes.
20:41  Traffic back on primary PSP at 25/50/100% over 10 minutes. Incident closed at 21:10
          after the forward queue drains with zero duplicate charges.
```

### 3.3 Impact quantification

```text
Checkout full failure window:     19:41-20:03 (22 min degraded to near-failure, 9 min hard)
Failed payment attempts:         1,970 primary attempts; 1,143 recovered via forward queue
Recovered revenue:               $71.2k of $74.9k attempted during the window (95.1%)
Support contacts:                382 (mostly "card declined" before comms went out)
Downstream damage:               thread pools filled; catalog latency p95 +240ms during waits
Confidence:                      high on counts; revenue recovery verified per-charge in ledger
```

### 3.4 Detection

The dependency probe detected the PSP before our own latency did anything useful: it runs a
1-USD auth-and-void against the PSP every 30 seconds from prod, and its alert names the
dependency, not our symptoms. The checkout p99 alert also fired but read like a generic
slowness incident until the probe result was correlated.

The deeper detection gap was the retry storm: no alert existed on retry volume, so the
platform tripled its own load against a dying dependency for four minutes. A
`psp_retry_ratio` alert would have shown amplification immediately.

### 3.5 Mitigation and recovery

Mitigation followed the dependency playbook: fail fast first, then restore capability. The
circuit breaker flag (already built, off by default) opened within 90 seconds of being
enabled and converted 30-second hangs into 80-millisecond clean failures. That protected
thread pools and the rest of the site within one minute of opening.

Restoring sales required the secondary PSP. The team resisted shipping code during the
incident; the shift was config (a routing flag plus a queue-and-forward job that already
existed for retryable captures). The shadow test at 10% for ten minutes was the go/no-go
gate that kept the shift honest. The forward queue drained with zero duplicate charges
because every forward carries the original idempotency key.

```yaml
# The flag change that ended the hard failure (rollout tool config)
flags:
  psp_breaker_enabled: { on: true, rollout: 100 }        # was false
  psp_retry_attempts:  { on: 0 }                          # was 3
  psp_route:           { on: "secondary", rollout: 100 }  # after shadow test
breaker:
  error_ratio_threshold: 0.5     # open when 50% of last 20 calls fail
  min_calls: 20
  open_duration: 60s
  half_open_probes: 5
```

### 3.6 Root cause versus contributing factors

**Root cause.** Checkout treated the PSP as an always-available synchronous dependency with a
30-second timeout and three retries. When the PSP degraded, each user request held a thread
and tripled upstream pressure. The system had no failure mode for "payment provider down"
even though one had been built.

**Contributing factors.**

1. The breaker defaulted to off pending a false-positive review that nobody scheduled. Built
   safety equipment that is not enabled is not safety equipment.
2. Retries had no budget: no cap on concurrent retries, no jitter, no dependency-aware
   backoff, so we amplified the PSP's worst hour.
3. No timeout budget ownership: the 30-second client timeout was inherited from a vendor
   sample, never tuned against a latency SLO.
4. The secondary PSP integration had never been load-tested, which is why the team spent 13
   minutes shadow-testing instead of shifting immediately.
5. We did not consume the PSP's status feed, so our timeline relied on a human reading their
   page.

### 3.7 The postmortem document

```markdown
# Postmortem INC-2024-0608: PSP regional outage degraded checkout for 61 minutes

Date: 2024-06-07. Author: incident commander. Reviewers: payments, platform, product.
Status: actions in epic SHIP-841. Blameless: every gap below is a system or process gap.

## Summary

A regional PSP outage made synchronous payment calls hang for up to 30 seconds with three
retries each. Latency cascaded through checkout and filled thread pools. Enabling the
dormant circuit breaker ended the hard failure in minutes; a shadow-tested shift to the
secondary PSP restored sales 28 minutes later; a forward queue recovered 1,143 charges with
zero duplicates. Total user impact: 61 minutes degraded, 95.1% of attempted revenue saved.

## Impact

1,970 failed primary attempts; 1,143 recovered; $3.7k revenue not recovered (0.5s window
users who abandoned before the forward queue existed for their attempt class). 382 support
contacts. Catalog latency degraded during the thread-pool saturation window.

## Trigger and root cause

Trigger: PSP regional 503s from 19:40.
Root cause: unbounded synchronous dependency usage (30s timeout, 3 retries, no breaker
enabled) with no operational failure mode for provider outage.

## What went well

- The dependency probe paged in 7 minutes with the right name and runbook.
- The breaker flag flipped a 30-second hang into an 80ms clean failure without a deploy.
- The forward queue with idempotency keys recovered 1,143 charges with zero duplicates.
- Shadow-then-shift discipline on the secondary PSP prevented a second incident.

## What went poorly

- The breaker existed but defaulted off; enabling it required an incident to justify.
- Retries amplified the outage 3x for 4 minutes before anyone looked at retry volume.
- The 30-second timeout was never reviewed against a latency budget.
- The secondary PSP had never been load-tested, adding 13 minutes of prudent delay.
- PSP status feed not consumed; we learned their timeline by reading a web page.

## Action items

| ID | Action | Owner | Due | Type |
| --- | --- | --- | --- | --- |
| SHIP-842 | Enable `psp_breaker_enabled` by default; run the false-positive review against 30 days of replayed traffic. | Payments | 2024-06-21 | Prevent |
| SHIP-843 | Cap total in-flight retries at 5% of request rate; add jittered backoff; alert on retry ratio > 0.2. | Platform | 2024-06-28 | Prevent |
| SHIP-844 | Set PSP client timeout to 800ms p99 budget; own the number in code review checklist. | Payments | 2024-06-28 | Prevent |
| SHIP-845 | Quarterly secondary-PSP failover game day, including a load test of 2x normal traffic. | SRE | 2024-07-15 | Mitigate |
| SHIP-846 | Consume PSP status feed; auto-open a draft incident on provider degradation. | Platform | 2024-07-05 | Detect |
| SHIP-847 | Dependency map review: list every synchronous external call with its timeout, breaker, and fallback. | Platform | 2024-07-19 | Process |

## Lessons

Dependencies fail; the design question is what your system does in the first 30 seconds of
that failure. A breaker is config, not a code change, but only if it is on. Retries without
budgets are self-inflicted DDoS. A fallback path you have never load-tested is a hypothesis.
```

### 3.8 What monitoring would have caught it earlier

```promql
# Dependency probe (fired at 19:47): auth-and-void every 30s, page on 5 consecutive failures
probe_success{probe="psp-health"} == 0

# Retry amplification (missing; would have fired 19:44)
sum(rate(psp_calls_total{kind="retry"}[2m])) / sum(rate(psp_calls_total[2m])) > 0.2

# Thread pool saturation (missing; would have shown cascade scope by 19:45)
http_server_worker_utilization{service="checkout-api"} > 0.9
```

A per-dependency dashboard (success rate, latency, retry ratio, breaker state) would have
made the whole picture legible within one minute of the PSP degrading.

### 3.9 Lessons

1. Enable the breaker by default and review false positives with replayed traffic, not with
   production users.
2. Give every dependency a timeout budget that fits your latency SLO, not the vendor sample.
3. Retry policies need global budgets, jitter, and their own alert.
4. Fallbacks count only after a load test; run the failover game day quarterly.
5. Consume provider status feeds; knowing "it is them" in minute two changes every decision.

**Cross-references.** Rules R-SHP-21..28 (deployment strategies) and R-SHP-37..44 (monitoring)
in [rules/release-rule-catalog.md](../rules/release-rule-catalog.md); control PR-044 (kill
switches) in
[references/production-readiness-controls-part-04.md](../references/production-readiness-controls-part-04.md);
platform notes on Prometheus and Sentry in [sources/devops-repos.md](../sources/devops-repos.md).

## 4. Case 4: certificate expiry takes the API down

**Service context.** Lumen Ledger, a B2B fintech API. Public endpoints sit behind a load
balancer terminating TLS with an ACME-renewed certificate. Three weeks before the incident, a
DNS zone migration moved `lumenledger.example` to a new provider; the ACME DNS-01 validation
record was recreated for the apex but not for the `api.lumenledger.example` challenge name.
Renewal failed silently. Reminder email went to a distribution list that had been
decommissioned during an org change.

### 4.1 Incident summary

| Field | Value |
| --- | --- |
| Incident ID | INC-2024-0711 |
| Severity | SEV-1 (complete API outage for all public clients) |
| Start | 2024-07-11 00:00:00 UTC (certificate expires) |
| Detected | 08:14 by a customer report; a stale alert had fired at 00:01 to a dead route |
| Mitigated | 09:12 with a reissued certificate |
| Resolved | 09:41 after load balancer redeploy and client verification |
| Cause | ACME renewal silently failing after a DNS migration; alerts and email both routed nowhere |
| Duration of user impact | 9 hours 41 minutes |

### 4.2 Timeline

```text
2024-06-18  Zone migrated to new DNS provider. Import script recreates apex records and the
          www CNAME but misses the `_acme-challenge.api` CNAME used by DNS-01 validation.
2024-06-20  First renewal dry-run fails silently: the renewal job logs the failure, but the
          job has no failure alert, and its "success" metric only counts attempts.
2024-07-04  30-day expiry reminder email sent to `api-ops@` - a list decommissioned on
          2024-05-30 during a team merge. Nobody receives it.
2024-07-11 00:00  Certificate expires. TLS handshakes fail for api.lumenledger.example.
00:00:45  Blackbox TLS probe fails and pages... a PagerDuty service retired in April during
          the same team merge. The page lands in a schedule with no active rotation.
00:02     Second signal: an internal CI job that runs API contract tests nightly starts
          failing. Its failures go to a dashboard nobody watches overnight.
08:14     Customer report: "your API rejects all connections since early morning."
08:20     On-call confirms from a laptop: `openssl s_client -connect api...:443` shows an
          expired cert. Declares SEV-1 at 08:26; comms lead posts to status page at 08:34.
08:40     Root cause visible: renewal job failing since 06-20; challenge CNAME missing.
08:52     Workaround first: issue a certificate using an HTTP-01 challenge (port 80 still
          routed correctly) from a bastion; avoids waiting on DNS fix.
09:12     New certificate deployed to the load balancer via the IaC pipeline (the old cert
          was a manual upload, so the pipeline had to be extended mid-incident).
09:30     Handshake verification from 6 external vantage points all green.
09:41     SEV-1 closed; monitoring period for residual client errors (cached failures in
          some SDKs) continues until 12:00.
```

### 4.3 Impact quantification

```text
Full outage window:          00:00-09:41 UTC (9h41m); API unusable for all public clients
Failed requests observed:    ~1.2M (partner gateways retry politely, so counts understate)
Affected partners:           47 of 47 production API partners; 11 with SLA credits triggered
Est. SLA credits owed:       $21,000 across 11 partner contracts
Data integrity:              none affected; no writes reached the edge during the window
Confidence:                  high on outage window and partners; credits are contractual
```

### 4.4 Detection

Detection failed twice, and both failures are structural. First, the renewal job failed for
three weeks with no alert because its success metric counted attempts, not outcomes; a
background job that can fail silently will. Second, when the outage began at 00:00, a probe
did fire, but it paged a PagerDuty service that had been retired during a team merge, and
the 30-day reminder email went to a decommissioned list. The alerting system was right and
the routing was dead. The customer report at 08:14 was the first signal that reached a
human.

The reusable rule: every monitor needs a monthly "does the page reach a human" test, and
every org change needs an alert-routing audit.

### 4.5 Mitigation and recovery

The team reissued the certificate through the still-working HTTP-01 path rather than waiting
to repair DNS-01, cutting the theoretical mitigation time roughly in half. The load balancer
certificate was a manual artifact, so the pipeline was extended during the incident to deploy
the new cert from IaC; that was a deliberate, small, reviewed change with the IC's approval.

Recovery verification: handshake checks from six vantage points, contract test suite green,
partner Slack channel confirmation from three high-volume partners, and a two-hour watch for
SDK-side cached failures.

The DNS fix landed the same day (challenge CNAME recreated and validated with `dig` from
four regions), and the next renewal dry-run was scheduled within 24 hours rather than
waiting for the 30-day cycle.

### 4.6 Root cause versus contributing factors

**Root cause.** The ACME DNS-01 renewal for `api.lumenledger.example` began failing when the
zone migration dropped the challenge CNAME. Renewal failures produced no alert that reaches
a human, so the certificate expired.

**Contributing factors.**

1. The zone import script had no diff against a record inventory; the missing CNAME was one
   of several silent omissions, and only this one had a time bomb attached.
2. The renewal job's success metric counted attempts, masking three weeks of failures.
3. Alert routing was not audited during the team merge: a retired PagerDuty service kept
   receiving pages, and a decommissioned list kept receiving email.
4. The load balancer certificate lived outside IaC, so even a detected expiry could not be
   fixed by pipeline until the pipeline was extended mid-incident.
5. No cert inventory existed: nobody could answer "which hostnames have certs and who owns
   each renewal" in one place.

### 4.7 The postmortem document

```markdown
# Postmortem INC-2024-0711: certificate expiry took the public API down for 9h41m

Date: 2024-07-11. Author: incident commander. Reviewers: platform, partner engineering,
security. Status: actions in epic SHIP-860. Blameless: the team merge changed routing; the
process had no audit step for alert routing or notification lists.

## Summary

A DNS provider migration silently removed the ACME challenge record for the API hostname.
Certificate renewal failed for three weeks without alerting. The certificate expired at
00:00 UTC on 2024-07-11; the probe page landed on a retired PagerDuty service. A partner
reported the outage at 08:14. The team reissued the certificate via HTTP-01, deployed it
through IaC (extended mid-incident), and verified from six vantage points. Full outage:
9h41m; 11 partner SLA credits triggered.

## Impact

All 47 production partners affected from 00:00 to 09:41 UTC; ~1.2M failed requests; $21k in
SLA credits; multiple partners ran degraded batch workflows on retry windows.

## Trigger and root cause

Trigger: certificate expiry at 00:00 UTC.
Root cause: renewal automation failed silently after the 2024-06-18 zone migration removed
the DNS-01 challenge record; no alert fired on renewal failure and reminder email routed to
a decommissioned list.

## What went well

- The HTTP-01 workaround avoided waiting on the DNS repair and halved mitigation time.
- The IaC pipeline extension means certificate deploys are reviewable from now on.
- The partner comms channel turned 6 confirmation messages into fast customer trust repair.
- Nobody blamed the engineer who wrote the import script; the script lacked an inventory
  diff, and that is a system gap.

## What went poorly

- A background job could fail for three weeks with no outcome-based alert.
- Alert routing and notification lists were never audited after the team merge.
- The certificate lived outside IaC; mitigation required an unplanned pipeline change.
- No single inventory of certificates, renewals, owners, and alert routes existed.

## Action items

| ID | Action | Owner | Due | Type |
| --- | --- | --- | --- | --- |
| SHIP-861 | Export cert expiry metrics for every managed hostname; alert at 30/14/7 days with paging, not email. | Platform | 2024-07-19 | Detect |
| SHIP-862 | Renewal dry-run job weekly; alert on any failure outcome (not attempt counts). | Platform | 2024-07-19 | Detect |
| SHIP-863 | Cert inventory as code: hostname, issuer, renewal owner, alert route; drift-checked in CI. | Security | 2024-07-26 | Prevent |
| SHIP-864 | Blackbox checks generated from the inventory for every public hostname; audit all PagerDuty services after any org change. | SRE | 2024-08-02 | Detect |
| SHIP-865 | Monthly "page reaches a human" test: force one synthetic page per rotation. | SRE | 2024-08-02 | Detect |
| SHIP-866 | Zone record inventory + diff gate for any DNS provider change. | Platform | 2024-08-09 | Prevent |

## Lessons

Background jobs need outcome alerts and heartbeats; attempts are not successes. Alert
routing is part of onboarding and offboarding. Certificates are code: inventory them, deploy
them from IaC, and rehearse the renewal. A monitoring system is only as good as its last
verified delivery to a human.
```

### 4.8 What monitoring would have caught it earlier

```yaml
# Outcome-based renewal alert (added after the incident)
- alert: CertRenewalFailed
  expr: acme_renewal_result{hostname=~".+"} == 0
  for: 0m
  labels: { severity: page }

- alert: CertExpirySoon
  expr: min(ctl_cert_expiry_timestamp) - time() < 14 * 86400
  labels: { severity: page }
```

```text
Heartbeat pattern for any background job (the renewal job included):
  job pushes job_heartbeat{job="acme-renewal"} on every run, success or failure
  dead-man's-switch alert: absent(job_heartbeat{job="acme-renewal"} for 25h) -> page
  outcome alert:           job_last_run_result{job="acme-renewal"} == 0 -> page
Both must exist. Heartbeats catch "stopped running"; outcomes catch "running and failing".
```

### 4.9 Lessons

1. Background jobs fail silently by default; pair outcome alerts with heartbeat alerts.
2. Every org change needs an alert-routing and notification-list audit as a checklist item.
3. Certificates belong in IaC with inventory, metrics, and paging alerts at 30/14/7 days.
4. Keep a second validation path (HTTP-01) ready so one broken path does not stop mitigation.
5. Verify detection end to end monthly: force a page and confirm a human receives it.

**Cross-references.** Rules R-SHP-37..44 (monitoring and alerting) in
[rules/release-rule-catalog.md](../rules/release-rule-catalog.md); control PR-073 (infrastructure
as code) in
[references/production-readiness-controls-part-06.md](../references/production-readiness-controls-part-06.md);
workflow 8 (incident response first hour) in
[workflows/deployment-workflows.md](../workflows/deployment-workflows.md).

## 5. Case 5: queue backlog from a consumer bug

**Service context.** Helio Prints, a photo-printing service. Uploads enqueue image-resize
jobs; a consumer fleet processes them with a target p95 of 90 seconds from enqueue to
processed. The queue has no dead-letter queue yet (it was on the roadmap), and the backlog
alert threshold is depth-based, set at 500,000 messages.

### 5.1 Incident summary

| Field | Value |
| --- | --- |
| Incident ID | INC-2024-0830 |
| Severity | SEV-3 rising to SEV-2 (feature degraded for 6 hours, no data loss) |
| Start | 2024-08-30 09:14 (consumer v2024.35.1 deploy) |
| Detected | 09:53 by oldest-message-age alert; user reports from 10:05 |
| Mitigated | 10:40 by rollback consumer and quarantining poison messages |
| Resolved | 16:20 after backlog drain and DLQ rollout |
| Cause | Consumer deployed stricter schema validation; old-format messages NACK and requeue forever |
| Duration of user impact | ~6 hours of delayed photo processing |

### 5.2 Timeline

```text
2024-08-30 09:14  Consumer v2024.35.1 rolls out. It validates an added "colorProfile"
          field as required; producer does not send it yet.
09:15  First old-format message NACKs with a validation error and is requeued unchanged.
09:16-09:50  Requeue loop: every redelivered message fails again. Throughput collapses;
          consumer logs fill with identical validation failures. No crash, no alert:
          the service looks "healthy" on CPU and error-rate dashboards.
09:53  Alert "oldest unacked message age > 30m" fires. Depth is still only ~40k,
          far below the 500k depth threshold; the age alert is the one that worked.
10:05  First user report: "my order's photos have been 'processing' for an hour."
10:12  On-call joins, declares SEV-3. Timeline shows deploy at 09:14 precedes the stall.
10:22  Confirms requeue loop: 100% NACK rate with the same validation error per message.
10:31  Decision: rollback consumer to v2024.34.4 (accepts old format), keep new one for
          canary traffic only. No messages lost; they simply requeue.
10:40  Rollback complete. Throughput recovers but backlog is 214k and aging.
10:55  Scale consumers 4x to drain; drain rate ~1,100/min with the older code path.
12:10  Producer fix ships: colorProfile optional + envelope gains schema_version field.
13:00  Consumer v2024.36.0 deploys: accepts v1 and v2 envelopes, strict only for v2.
14:30  DLQ configured with max 5 deliveries before quarantine; replay tool ships.
16:20  Backlog drained to under 1k; oldest message age 3m; SEV-2 closed.
```

### 5.3 Impact quantification

```text
Backlog peak:                 214,000 messages (~5.5 hours of work at drained rate)
Photos delayed beyond SLO:    89,400 (p95 target 90s; worst-case delay 6h4m)
Orders touched:               12,150 (print jobs delayed, none lost)
Data integrity:               no message loss; every message processed exactly once
Support contacts:             204; two enterprise customers flagged SLA risk
Confidence:                   high on counts from queue metrics and processed-ledger diff
```

### 5.4 Detection

The oldest-message-age alert carried the incident; the depth-based alert was miscalibrated
for exactly this failure mode. A poison-message loop grows age immediately and depth slowly,
because each message is requeued rather than accumulated. The rule of thumb the team adopted:
alert on age for user-facing latency, on depth for capacity planning, on NACK rate for
consumer health. Depth alone tells you "there is work"; age tells you "users are waiting."

Consumer NACK-rate alerting did not exist: 100% NACK for 40 minutes generated no page.
Structured consumer logs had the validation error from 09:15 but nobody was tailing logs at
09:20 on a Friday.

### 5.5 Mitigation and recovery

Mitigation had three ordered moves. First, stop the bleeding: roll back the consumer so
messages stop failing; a rollback is safe here precisely because the queue preserves work
during the bad window. Second, restore capacity: scale consumers 4x to drain 214k messages
at roughly 1,100 per minute. Third, fix forward: make the producer and consumer agree on an
envelope with a `schema_version` field, deploy the tolerant consumer, and add the DLQ so a
future poison message quarantines after 5 deliveries instead of cycling forever.

```text
Drain and replay sequence used during recovery:
1. rollback consumer to v2024.34.4          -> NACK rate drops to ~0
2. kubectl scale deployment/image-consumer --replicas=48
3. watch oldest-message-age and drain rate every 5 minutes
4. producer fix + envelope version deployed (v1 tolerated, v2 strict)
5. DLQ policy: max_deliveries=5, then quarantine + metric + alert
6. replay tool dry-run on 100 quarantined messages, then full replay
7. ledger reconciliation: every enqueued job id present exactly once in processed set
```

### 5.6 Root cause versus contributing factors

**Root cause.** The consumer began requiring a field the producer does not send. Old-format
messages failed validation, were requeued unchanged, and failed again in a loop. The queue
had no dead-letter path, so there was no quarantine and no cap on suffering.

**Contributing factors.**

1. No contract tests between producer and consumer schemas; CI could not catch the mismatch.
2. No message envelope versioning, so "accept what arrives" had no explicit contract.
3. The backlog alert watched depth, which barely moved during a poison loop.
4. No NACK-rate alert existed despite NACKs being the exact symptom of the failure.
5. Rollout was 100% immediately; a 10% canary for 20 minutes would have surfaced the NACK
   storm against 10% of traffic before the whole fleet converted.

### 5.7 The postmortem document

```markdown
# Postmortem INC-2024-0830: consumer schema mismatch stalled photo processing for 6 hours

Date: 2024-08-30. Author: incident commander. Reviewers: platform, image pipeline team.
Status: actions in epic SHIP-875. Blameless: the consumer author enforced a schema nobody
had ratified; the missing piece was a contract, not diligence.

## Summary

Consumer v2024.35.1 required a `colorProfile` field that the producer never sent. Every
old-format message NACKed and requeued in a loop for 40 minutes until an oldest-message-age
alert fired. Rollback stopped the loop; a 4x scale-out drained a 214k backlog over 5.5
hours; a versioned envelope plus a dead-letter queue closed the systemic gap. No messages
were lost and no job was processed twice.

## Impact

89,400 photos delayed beyond the 90-second p95 target (worst 6h4m); 12,150 orders touched;
204 support contacts; two enterprise SLA risks flagged. No data loss.

## Trigger and root cause

Trigger: consumer deploy at 09:14 requiring an unsent field.
Root cause: producer and consumer had no shared, tested schema contract, and the queue had
no dead-letter path, so one bad schema turned into an unbounded requeue loop.

## What went well

- The age alert fired at 09:53, 39 minutes in, with the right mental model attached.
- Rollback was safe and fast because the queue preserved all work during the bad window.
- Ledger reconciliation proved zero loss and zero duplication before closure.

## What went poorly

- No DLQ: poison messages cycled forever instead of quarantining after 5 deliveries.
- The depth alert (500k) was tuned for accumulation failures, not poison loops.
- No contract tests; the producer and consumer schemas drifted silently.
- No NACK-rate alert despite NACKs being the direct symptom.
- 100% rollout with no canary window for a consumer change.

## Action items

| ID | Action | Owner | Due | Type |
| --- | --- | --- | --- | --- |
| SHIP-876 | Envelope v2 with schema_version; consumer accepts v1 with a deprecation metric. | Image team | 2024-09-06 | Prevent |
| SHIP-877 | Contract tests: producer sample fixtures run against the consumer validator in CI. | Image team | 2024-09-13 | Prevent |
| SHIP-878 | DLQ with max_deliveries=5, quarantine metrics, replay tool with dry-run mode. | Platform | 2024-09-13 | Mitigate |
| SHIP-879 | Alerts: NACK rate > 5% for 5m (page); oldest-message-age > 15m (page); depth for capacity only. | SRE | 2024-09-06 | Detect |
| SHIP-880 | Consumer deploys roll out 10% canary for 20m with NACK-rate gate before full rollout. | Image team | 2024-09-20 | Prevent |

## Lessons

Age is the user-facing queue signal; depth is a capacity signal; NACK rate is the consumer
health signal. Alert on all three or the loop shape will hide from you. A queue without a
DLQ turns any consumer bug into a requeue storm. Contract tests are cheaper than incidents.
```

### 5.8 What monitoring would have caught it earlier

```promql
# Consumer health (missing; would have fired 09:16)
sum(rate(consumer_nack_total{queue="image-resize"}[5m]))
  / sum(rate(consumer_ack_total{queue="image-resize"}[5m])) > 0.05

# User-facing latency signal (fired 09:53; retuned to 15m after this incident)
max(queue_message_age_seconds{queue="image-resize"}) > 900

# DLQ quarantine signal (added with the DLQ)
increase(queue_dead_letters_total{queue="image-resize"}[10m]) > 0
```

### 5.9 Lessons

1. Alert on message age, not only depth; poison loops age fast and grow depth slowly.
2. A dead-letter queue with a delivery cap converts an unbounded loop into a bounded,
   inspectable, replayable failure.
3. Version your message envelope; strictness without versioning is a producer outage.
4. Contract tests in CI are the cheapest possible way to prevent this class entirely.
5. Consumers deserve canary rollouts with NACK-rate gates, same as HTTP services.

**Cross-references.** Rules R-SHP-11..20 (CI/CD contract and pipeline gates) and R-SHP-37..44
in [rules/release-rule-catalog.md](../rules/release-rule-catalog.md); control PR-025 (dead
letter queues) in
[references/production-readiness-controls-part-02.md](../references/production-readiness-controls-part-02.md);
workflow 2 (deployment stage parity) in
[workflows/deployment-workflows.md](../workflows/deployment-workflows.md).

## 6. Case 6: cache stampede after a TTL change

**Service context.** Aurora Weather, a consumer weather API. Product pages are rendered from
a Redis cache in front of PostgreSQL. A nightly batch pre-warms 180,000 location keys at
02:00 with a 24-hour TTL, so expiries are staggered by natural traffic. A dashboard change
shortens the TTL to 15 minutes to reduce staleness complaints. Nobody tests the cold path.

### 6.1 Incident summary

| Field | Value |
| --- | --- |
| Incident ID | INC-2024-0909 |
| Severity | SEV-2 (API latency SLO breached 22 minutes, partial 503s) |
| Start | 2024-09-09 02:15:40 (first synchronized expiry wave after the TTL change deployed 01:30) |
| Detected | 02:17:55 by database CPU alert and miss-ratio spike |
| Mitigated | 02:33 by enabling request coalescing and re-warming with jittered TTLs |
| Resolved | 03:05 after backfill complete and latency recovered |
| Cause | Uniform TTL on batch-written keys synchronized expiry; no request coalescing on miss |
| Duration of user impact | 22 minutes (degraded), with 11 minutes of 503s on hot locations |

### 6.2 Timeline

```text
2024-09-09 01:30  Config change: page TTL 24h -> 15m (deployed as config, not code).
02:00  Nightly batch writes 180k keys, all with TTL=900s. Every key now expires in one
          window between 02:15:00 and 02:15:40 (batch write rate).
02:15:40  First wave of expiries hits while morning traffic ramps. Every miss recomputes a
          ~450ms PostgreSQL query. Miss ratio jumps 1.2% -> 84%.
02:16:10  Database CPU 94%; read replica lag 38s; connection pool saturated.
02:17:55  Alerts: db_cpu > 90% for 2m and cache_miss_ratio > 0.5 for 2m. On-call joins.
02:19:30  Query analysis shows 2,900 identical expensive queries per second: every request
          for an expired location recomputes independently. Classic thundering herd.
02:21:00  Emergency mitigation 1: coalescing flag on (single-flight per key; only one
          recomputation per key at a time, others wait for its result).
02:24:20  Coalescing reduces recomputations to ~1,900/s total distinct keys; DB still 88%.
02:26:00  Emergency mitigation 2: re-warm top 20k locations directly into Redis with
          jittered TTLs (900s +/- 120s random); set batch TTL default back to 6h with
          jitter pending a proper fix.
02:33:00  DB CPU back under 55%; miss ratio 12% and falling; 503s stop.
03:05:00  Full re-warm with jittered TTLs finished; latency baseline; incident closed.
```

### 6.3 Impact quantification

```text
SLO breach window:        02:15:40-02:33:00 (22 min); latency p99 peaked at 11.4s
Failed requests:          31,800 (503 on hot locations during pool saturation 02:16-02:27)
Requests served degraded: ~410,000 with p95 above target
Database impact:          CPU 94-97% for 12 min; replica lag 38s (read-your-writes broken)
Cost impact:              ~$340 of burst compute; negligible but noticed in anomaly report
Confidence:               high; miss ratio and query logs reconstruct the herd exactly
```

### 6.4 Detection

Two alerts fired within seconds of each other: database CPU and cache miss ratio. The miss
ratio alert is the one that named the mechanism; a change from 1.2% to 84% miss in one
minute is unambiguous. What was missing was a pre-deploy signal: no load test exercised the
cold path, and no one reasoned about the interaction between a uniform batch TTL and a
config change. The incident was detected well, but it was also fully preventable in CI.

### 6.5 Mitigation and recovery

The team enabled the coalescing flag that had been written months earlier but left off,
then restored cache warmth with jittered TTLs. Coalescing alone cut recomputations to the
number of distinct expired keys; the re-warm removed the remaining herd. Both mitigations
were config and batch operations, no deploys.

The durable fix shipped two days later:

```python
# TTL jitter applied everywhere a TTL is set (before: fixed ttl=900)
import random
def ttl_with_jitter(base_seconds: int, spread_ratio: float = 0.15) -> int:
    spread = int(base_seconds * spread_ratio)
    return base_seconds + random.randint(-spread, spread)

redis.setex(key, ttl_with_jitter(900), payload)     # 765-1035s, never synchronized

# Single-flight coalescing wrapper (now default-on via config, not opt-in)
async def get_or_compute(key: str, compute):
    hit = await redis.get(key)
    if hit is not None:
        metrics.increment("cache.hit")
        return hit
    async with inflight_locks.acquire(key):          # only one computes per key
        hit = await redis.get(key)                   # double-check after acquiring
        if hit is not None:
            return hit
        value = await compute()
        await redis.setex(key, ttl_with_jitter(900), value)
        return value
```

### 6.6 Root cause versus contributing factors

**Root cause.** The TTL change synchronized expiry: batch-written keys share a write
timestamp, so a uniform TTL makes them expire together, and the service recomputed every
key independently because request coalescing was off by default.

**Contributing factors.**

1. TTL was treated as a staleness knob, not the load-shaping knob it also is.
2. Coalescing code existed but was opt-in and off; like the breaker in Case 3, unbuilt-in
   safety is absent safety.
3. No cache miss-ratio alert existed before the config change shipped; it was added during
   this incident (and caught it live only because it was added that night).
4. The config change pipeline had no perf gate; a 30-second cold-path load test would have
   shown 84% miss and pool saturation against a staging clone.
5. The nightly batch wrote keys in one burst, concentrating every expiry into 40 seconds.

### 6.7 The postmortem document

```markdown
# Postmortem INC-2024-0909: TTL change synchronized cache expiry and stampeded the database

Date: 2024-09-09. Author: incident commander. Reviewers: platform, data engineering.
Status: actions in epic SHIP-883. Blameless: the staleness complaint was real; the TTL was
a reasonable response to it. The gap was that TTL also shapes load and nobody looked.

## Summary

A config change shortened the page cache TTL from 24h to 15m. Batch-written keys expired in
one synchronized wave at 02:15, and with coalescing off, every request recomputed its query
independently: miss ratio 84%, database CPU 94%, 22 minutes of SLO breach and 11 minutes of
503s on hot locations. Coalescing plus a jittered re-warm recovered the night; jitter,
default-on coalescing, and a cold-path perf gate make the class impossible to repeat.

## Impact

31,800 failed requests; 410k served degraded; read replica lag 38s broke read-your-writes
for 12 minutes; ~$340 burst compute. No data integrity issues.

## Trigger and root cause

Trigger: TTL 24h -> 15m deployed 01:30, first expiry wave 02:15:40.
Root cause: uniform TTL on batch-written keys synchronized expiry; no coalescing on miss.

## What went well

- The miss-ratio alert named the mechanism within 3 minutes of the first wave.
- Both mitigations were config/batch operations; no deploy happened mid-incident.
- Recovery used the same re-warm tooling the nightly batch already had.

## What went poorly

- Coalescing was opt-in and off despite being written months earlier.
- No alert on cache miss ratio existed when the change shipped.
- Config changes had no performance gate, even a 30-second one.
- The batch wrote all keys in one burst with identical TTLs.

## Action items

| ID | Action | Owner | Due | Type |
| --- | --- | --- | --- | --- |
| SHIP-884 | TTL jitter helper mandatory for all cache writes; lint rule rejects fixed TTLs on batch paths. | Platform | 2024-09-13 | Prevent |
| SHIP-885 | Request coalescing default-on; flag remains for emergency disable. | Platform | 2024-09-16 | Prevent |
| SHIP-886 | Cold-path load test in the config-change pipeline: pre-warmed and fully cold scenarios. | QA | 2024-09-20 | Prevent |
| SHIP-887 | Alerts: cache_miss_ratio > 0.3 for 2m (page); hit_ratio < 0.7 for 10m (ticket). | SRE | 2024-09-13 | Detect |
| SHIP-888 | Nightly batch spreads writes over 20 minutes with per-key jitter. | Data eng | 2024-09-20 | Prevent |

## Lessons

A TTL is simultaneously a freshness knob and a load-shaping knob; change it with a perf
test. Synchronized expiry is a stampede waiting for traffic. Coalescing turns a herd into
a single recompute per key and should be the default, not a flag someone must remember.
```

### 6.8 What monitoring would have caught it earlier

```promql
# Fired during the incident; now paging thresholds
avg(rate(cache_requests_total{result="miss"}[2m])) by (cache)
  / avg(rate(cache_requests_total[2m])) by (cache) > 0.3

# Pool saturation: early signal that misses are translating into database pressure
db_pool_utilization > 0.85

# Missing pre-incident: per-key recompute fan-out (herd detector)
sum(rate(db_queries_total{query_group="weather_page"}[1m])) by (key)
  > 3   # more than 3 identical recomputations per key per second = herd
```

A staging perf gate running a 60-second cold-start test (empty cache, production-shaped
traffic) would have caught the stampede before it shipped, which is the only "earlier" that
matters for a self-inflicted change.

### 6.9 Lessons

1. Jitter every TTL; uniform expiry on batch-written keys is a synchronized stampede.
2. Coalesce cache misses by default; the herd is the expensive part, not the miss.
3. Alert on miss ratio and pool saturation; they localize cache incidents in minutes.
4. Config changes that touch caching deserve the same perf gates as code changes.
5. Keep an emergency re-warm tool; restoring warmth is faster than surviving the herd.

**Cross-references.** Rules R-SHP-37..44 (monitoring) and R-SHP-01..10 (release readiness perf
evidence) in [rules/release-rule-catalog.md](../rules/release-rule-catalog.md); control PR-018
(load testing) in
[references/production-readiness-controls-part-01.md](../references/production-readiness-controls-part-01.md);
appendix formulas for capacity reasoning in
[references/reference-appendices-part-01.md](../references/reference-appendices-part-01.md).

## 7. Case 7: silent data loss from an unmonitored job

**Service context.** Fernhill Energy, a utility billing platform. A nightly aggregation job
rolls up 15-minute smart-meter intervals into daily usage per customer; invoices are
computed from the rollup table. The job is a Python script in cron, owned informally, with
`except Exception: pass` around its transform step and no freshness alerting. An upstream
schema change renames a column; the job has been failing quietly for nine days.

### 7.1 Incident summary

| Field | Value |
| --- | --- |
| Incident ID | INC-2024-1012 |
| Severity | SEV-2 (billing-affecting data gap, silent for 9 days) |
| Start | 2024-10-03 01:15 (upstream column rename deployed) |
| Detected | 2024-10-12 10:40 by a customer asking why the invoice preview shows 0 kWh |
| Mitigated | 2024-10-12 13:05 (job fixed, writes paused to affected partitions) |
| Resolved | 2024-10-13 21:30 after a 14-hour idempotent backfill |
| Cause | Job swallowed transform exceptions; upstream rename broke it; no freshness monitoring |
| Duration of silent impact | 9 days (nights of 10-03 through 10-11 produced no rollups) |

### 7.2 Timeline

```text
2024-10-03 01:15  Meter-intake service deploys v2024.40.0; interval column
          `consumption_wh` renamed to `consumption_watt_hours`. Data contract: none.
10-03 01:15  Nightly rollup starts. Transform raises KeyError on the renamed column.
          The handler catches it, logs one line at WARN, writes an empty batch, exits 0.
          Cron reports success. Dashboards show "job ran".
10-03..10-11  Every night: same failure, same empty batch. The rollup table simply stops
          growing. Invoice previews compute from stale rollups; most customers' usage is
          roughly flat week to week, so nothing looks obviously wrong.
10-09  A data engineer notices daily rollup row counts flat in a side dashboard. Notes it
          in a ticket; it sits in triage with no owner and no page.
10-12 10:40  Customer email: "invoice preview says I used 0 kWh this week." Support escalates.
10:55  On-call data engineer traces rollup lineage: last successful partition 10-02.
11:05  Reads the job logs: nine WARN lines, one per night. The exception is visible.
11:15  Declares SEV-2. Billing writes paused for affected accounts to prevent invoices
          computed from empty rollups.
12:20  Hotfix: consume the new column name; treat the old name as a deprecated alias for
          one release. Also removes the silent exception handler entirely.
13:05  Fixed job passes on a replay of the 10-03 partition in staging.
14:30  Backfill begins: idempotent, partition-by-partition, oldest first, with row-count
          reconciliation against raw intervals after each partition.
21:30  10-13 (next day): backfill of all 9 missing partitions complete; reconciliation
          shows 100% row match; billing writes resumed; invoices regenerated for the 3
          accounts already previewed from broken data.
```

### 7.3 Impact quantification

```text
Missing rollup partitions:      9 nightly partitions (10-03 through 10-11)
Customers affected:             0 billed incorrectly (caught before invoice run); 41,208
                                invoice previews showed wrong 0-usage values
Customer-facing contacts:       31 (1 escalated); the 0-kWh preview generated the report
Backfill cost:                  14 hours of managed compute ($310); zero manual repairs
Reputation risk:                one enterprise customer requested a data-quality review
Confidence:                     high; reconciliation compared raw intervals to rollups
```

### 7.4 Detection

Detection was a customer, nine days late. The structural gaps:

1. The job's cron status said "success" because the process exited 0; exit codes measured
   the wrapper, not the work.
2. No freshness alert existed on the rollup table. "Latest partition older than 26 hours"
   is one query and would have paged on night one.
3. No reconciliation: a nightly count of rollup rows against interval rows for the same
   window would have caught partial output even when the job "succeeded."
4. The WARN log line was the truth for nine days and was read by nobody; logs without
   alerts are diaries, not detectors.
5. A human did notice on 10-09 in a side dashboard, but the signal had no owner, no
   threshold, and no escalation path, so it became a triage ticket instead of a page.

### 7.5 Mitigation and recovery

Mitigation prioritized correctness over speed: billing writes were paused for affected
accounts before any fix was deployed, because regenerating an invoice from empty rollups
would have converted a data gap into real money errors. The fix itself was small; the bulk
of the work was the idempotent backfill with per-partition reconciliation.

```text
Backfill protocol (idempotency is the whole trick):
for partition in missing_partitions_oldest_first:
    with advisory_lock(f"rollup:{partition}"):        # one writer per partition
        DELETE FROM daily_usage WHERE usage_date = :partition;   # rebuild, not merge
        INSERT INTO daily_usage SELECT ... FROM meter_intervals
          WHERE interval_start >= :partition AND interval_start < :partition + 1 day;
    assert rowcount(daily_usage, :partition) == expected_from_raw(:partition)
    mark_partition_backfilled(:partition)             # resume is safe from here
reconcile_all_partitions_again()                      # final global check before resume
```

The job itself was fixed to fail loudly: the transform step no longer catches exceptions,
the wrapper exits non-zero on any batch failure, and the cron runner is replaced by a
scheduler that emits `job_heartbeat` and `job_result` metrics consumed by two paging alerts.

### 7.6 Root cause versus contributing factors

**Root cause.** The job's exception handling converted a hard failure into a silent empty
success, and no monitoring existed to contradict the exit code. The upstream column rename
was the trigger; the silent wrapper is why it stayed hidden for nine days.

**Contributing factors.**

1. No data contract between the intake service and the rollup job; a column rename shipped
   with no consumer impact check.
2. No freshness SLO or alert on a table that billing depends on.
3. No reconciliation checks; row-count parity between raw and rollup was never measured.
4. The job had no named owner; it sat between two teams and appeared in neither's inventory.
5. The 10-09 human observation had no path from "noticed" to "page"; observation without an
   escalation route is decoration.

### 7.7 The postmortem document

```markdown
# Postmortem INC-2024-1012: silent nine-day gap in billing rollups

Date: 2024-10-13. Author: data platform lead. Reviewers: billing, intake service team.
Status: actions in epic SHIP-890. Blameless: the exception handler was written years ago
under different norms; the gap is that nothing forced the job to prove it worked.

## Summary

An upstream column rename broke the nightly billing rollup on 2024-10-03. The job caught
the exception, wrote empty batches, and exited 0 for nine nights. A customer's 0-kWh
invoice preview surfaced the gap on 10-12. Billing writes were paused before any fix,
an idempotent partition backfill rebuilt all nine nights with 100% reconciliation, and the
job now fails loudly under freshness, heartbeat, and reconciliation alerts.

## Impact

41,208 invoice previews showed incorrect zero usage; 31 customer contacts; zero incorrect
invoices (caught before the billing run); one enterprise data-quality review requested.
Nine partitions required backfill: 14 hours of compute.

## Trigger and root cause

Trigger: intake service v2024.40.0 renamed `consumption_wh` to `consumption_watt_hours`.
Root cause: the rollup job swallowed transform exceptions and exited 0; with no freshness
or reconciliation monitoring, nothing existed to contradict a success exit code.

## What went well

- Billing writes were paused before fixes shipped, protecting invoice correctness.
- The backfill was idempotent and reconciled per partition, so it could be resumed safely.
- The final global reconciliation gave billing a written clean bill of health.

## What went poorly

- Nine nights of failure produced zero alerts; exit code and logs both lied by omission.
- No data contract made the rename invisible to CI and to the job's owner.
- The job had no owner, so its monitoring gaps had no owner either.
- A human noticed flat row counts on 10-09 and the signal died in triage.

## Action items

| ID | Action | Owner | Due | Type |
| --- | --- | --- | --- | --- |
| SHIP-891 | Remove all silent exception handling in scheduled jobs; CI grep fails the build on bare except-pass in job code. | Data platform | 2024-10-25 | Prevent |
| SHIP-892 | Freshness alert on every billing-critical table: max(partition_ts) older than 26h pages. | Data platform | 2024-10-20 | Detect |
| SHIP-893 | Nightly reconciliation job: raw interval counts vs rollup counts per partition; mismatch pages. | Data platform | 2024-10-25 | Detect |
| SHIP-894 | Data contract: intake publishes a schema package; rollup CI validates against it; renames require a migration note. | Intake team | 2024-11-08 | Prevent |
| SHIP-895 | Named owner + backup for every scheduled job; the inventory lives in the scheduler config. | Data platform | 2024-11-01 | Process |
| SHIP-896 | Any human "this looks off" observation can be raised to a page via the #data-alerts triage bot. | SRE | 2024-11-01 | Detect |

## Lessons

A job that cannot fail loudly will fail silently; exit codes measure the wrapper, not the
work. Data that billing depends on needs freshness alerts and reconciliation the same way a
service needs SLOs. Upstream renames are breaking changes and belong in contracts, not
changelogs.
```

### 7.8 What monitoring would have caught it earlier

```sql
-- Freshness alert (night one, 02:20): rollup not current
SELECT now() - max(usage_date) AS stale_for FROM daily_usage;
-- page when stale_for > interval '26 hours'

-- Reconciliation alert (night one): raw vs rollup parity
SELECT i.day, i.raw_rows, r.rollup_rows
FROM raw_counts i LEFT JOIN rollup_counts r ON r.day = i.day
WHERE r.rollup_rows IS DISTINCT FROM i.raw_rows;
-- page on any row returned
```

```yaml
- alert: RollupJobStale
  expr: time() - job_last_success_timestamp{job="meter-rollup"} > 93600   # 26h
  labels: { severity: page }
- alert: RollupJobHeartbeatMissing
  expr: absent(job_heartbeat{job="meter-rollup"} < 25h)
  labels: { severity: page }
```

### 7.9 Lessons

1. Pair every scheduled job with freshness and heartbeat alerts; absence of success is the
   signal, not presence of a process.
2. Delete silent exception handling from anything on a schedule; fail loudly or do not run.
3. Reconciliation (raw vs derived counts) catches partial output that status checks miss.
4. Upstream schema changes need data contracts; renames are breaking changes.
5. Every scheduled job has a named owner, and human observations need a route to a page.

**Cross-references.** Rules R-SHP-37..44 (monitoring) and R-SHP-53..57 (postmortem quality)
in [rules/release-rule-catalog.md](../rules/release-rule-catalog.md); structured logging and
alert quality controls in
[references/production-readiness-controls-part-03.md](../references/production-readiness-controls-part-03.md);
workflow 9 (blameless postmortem) in
[workflows/deployment-workflows.md](../workflows/deployment-workflows.md).

## 8. Case 8: cost spike from a runaway feature flag

**Service context.** Cobalt Media, a streaming recommendation site. The
`smart-recs-v2` feature flag rolled to 100% with a client polling interval read from flag
config. The config author wrote `5` intending five minutes; the client interpreted it as
five seconds. The recommendations service and its GPU inference pool absorbed a 60x traffic
increase, and the autoscaler hid the symptoms for 38 hours.

### 8.1 Incident summary

| Field | Value |
| --- | --- |
| Incident ID | INC-2024-1118 |
| Severity | SEV-3 (no user-facing outage; severe cost and capacity risk) |
| Start | 2024-11-18 09:12 (flag config rolled to 100%) |
| Detected | 2024-11-19 23:30 by the daily cost anomaly alert (spend 4.1x baseline) |
| Mitigated | 2024-11-20 00:15 (flag kill switch off; interval fixed) |
| Resolved | 2024-11-20 02:00 after fleet scaled back and caching restored |
| Cause | Unit mismatch in flag config (minutes vs seconds) with no validation on flag payloads |
| Duration | 38 hours of 60x recommendations traffic; $38,400 excess spend |

### 8.2 Timeline

```text
2024-11-18 09:12  Flag `smart-recs-v2` config updated: poll_interval: 5 (author intends
          minutes; client renders seconds). Rollout: 100% immediately (not canaried;
          "it is only a config value").
09:14  Client poll rate goes from one per page-view to one per 5 seconds per session.
          Recommendations QPS climbs from 1,900 to 61,000 over 40 minutes.
09:30  GPU inference autoscaler adds nodes: 4 -> 19 over two hours. Latency stays fine.
          No alerts fire: latency, error rate, and saturation are all nominal. The system
          is doing exactly what it was asked to do, 60x more often than intended.
11-19 12:00  FinOps weekly review is tomorrow; nobody checks daily spend until the alert.
23:30  Daily cost anomaly alert: yesterday's spend closed 4.1x baseline. On-call joins,
          declares SEV-3, opens #inc-1118. First question: what changed since 11-18?
23:45  Flag audit log shows exactly one config change in the window: poll_interval: 5.
23:52  Confirms client behavior via canary build with verbose metrics: 5-second polling.
00:15  Kill switch `smart-recs-v2.enabled=false` flipped; poll rate returns to page-view.
00:18  Autoscaler begins scale-in (cooldown 15 min); fleet 19 -> 6 nodes over 40 minutes.
00:30  Fix ships: config schema requires `poll_interval_seconds` with range 30-86400;
          the old key fails validation and cannot deploy.
01:30  Response cache (10-minute TTL) re-enabled for recommendation payloads; QPS per
          page-view drops 40% below the old baseline.
02:00  Cost projection back to baseline by 11-20 12:00. Incident closed. Retro at 11-21.
```

### 8.3 Impact quantification

```text
Excess spend:             $38,400 over 38 hours (GPU inference + serving + egress)
Fleet inflation:          GPU nodes 4 -> 19 sustained (15 nodes of unnecessary capacity)
User impact:              none measurable; latency and errors within SLO throughout
Second-order risk:        3 other tenants on the shared inference pool saw +12% queueing
Billing outcome:          reserved-capacity buffers absorbed the spike; no quota breach
Confidence:               high; cost anomaly is measured, QPS verified from gateway logs
```

### 8.4 Detection

The cost anomaly alert found it 38 hours in, which is exactly one working day later than a
per-flag traffic alert would have. Nothing else fired because autoscaling did its job: it
absorbed the load and kept every user-facing signal green. Autoscaling masking an anomaly
is a detection design problem, not an autoscaler failure.

Per-flag request metrics existed for latency but not for volume per flag cohort. A single
`sum(rate(recs_requests_total[5m])) by (flag_cohort)` panel with a 3x-baseline alert would
have paged within the first hour.

### 8.5 Mitigation and recovery

Mitigation was one flag flip, which is the point of kill switches: the fastest mitigation
available must be flipping a switch, not shipping a fix. The kill switch existed and
worked. The fleet scaled back on its own once traffic normalized; the team waited out the
scale-in cooldown rather than forcing deletion, avoiding a second incident.

Recovery added three durable changes: a validated config schema with units encoded in key
names, response caching that cut per-page-view recommendation load 40% below even the old
baseline, and per-flag volume alerting.

### 8.6 Root cause versus contributing factors

**Root cause.** The flag payload carried a bare number with an ambiguous unit, the author
and the client disagreed on the meaning, and nothing validated the value at rollout. A
config value of `5` meant 5 minutes to a human and 5 seconds to the code.

**Contributing factors.**

1. Flag payloads had no schema or range validation; any value deployed silently.
2. No per-flag traffic telemetry; the volume explosion was visible only in cost 38 hours
   later.
3. Autoscaler absorbed the anomaly, keeping every health signal green and delaying human
   discovery.
4. The rollout went to 100% with no canary window, so a 3x-traffic canary gate (which the
   canary tooling already supported for latency) never evaluated volume.
5. Cost alerting ran daily; a 60x traffic anomaly deserves hourly anomaly detection on the
   top spending services.

### 8.7 The postmortem document

```markdown
# Postmortem INC-2024-1118: unit mismatch in a flag config caused 60x recommendations load

Date: 2024-11-20. Author: incident commander. Reviewers: platform, recommendations, FinOps.
Status: actions in epic SHIP-901. Blameless: the number 5 is not a mistake a person makes
alone; it is a schema mistake the system made with them.

## Summary

The `smart-recs-v2` flag rolled to 100% with `poll_interval: 5`, intended as minutes and
interpreted as seconds. Client polling increased 60x; the GPU autoscaler absorbed the load
and kept every latency and error signal green; the daily cost anomaly alert caught the
result 38 hours later as $38.4k of excess spend. One kill-switch flip ended the anomaly;
validation, caching, and per-flag volume alerts prevent the class.

## Impact

$38,400 excess spend; 15 unnecessary GPU nodes for ~38 hours; no user-facing degradation;
+12% queueing for co-tenants during peak. Zero data integrity issues.

## Trigger and root cause

Trigger: flag config rollout at 2024-11-18 09:12.
Root cause: unvalidated flag payload with an ambiguous-unit numeric value; the client and
the author disagreed on the unit, and nothing checked.

## What went well

- The kill switch ended the anomaly in one action, in minutes, mid-meeting-free window.
- Autoscale-in cooldown was respected; no forced deletions, no follow-on incident.
- The fix shipped the same night with a schema that rejects the old key entirely.

## What went poorly

- No schema or range validation on flag payloads.
- No per-flag volume metric; the loudest possible anomaly was invisible for 38 hours.
- Autoscaler absorption turned a 60x load event into silence on all health dashboards.
- Cost alerting was daily; 60x deserves hourly detection on top spenders.
- 100% rollout skipped a volume-aware canary gate.

## Action items

| ID | Action | Owner | Due | Type |
| --- | --- | --- | --- | --- |
| SHIP-902 | Flag payload JSON schema; units in key names (`_seconds`, `_ms`, `_percent`); range validation blocks rollout on violation. | Platform | 2024-11-27 | Prevent |
| SHIP-903 | Per-flag cohort request-volume panel + alert at 3x trailing baseline for 15m. | SRE | 2024-11-27 | Detect |
| SHIP-904 | Hourly cost anomaly detection for the top 10 spend services; page at 3x daily baseline. | FinOps | 2024-12-04 | Detect |
| SHIP-905 | Canary gates include request volume, not only latency and errors. | Platform | 2024-12-04 | Prevent |
| SHIP-906 | Recommendation response cache default-on with 10-minute TTL and flag-controlled bypass. | Recommendations | 2024-12-11 | Mitigate |
| SHIP-907 | Flag audit log review becomes a standing item in the weekly ops review. | Eng manager | 2024-11-25 | Process |

## Lessons

Flags are code: they get review, schema, and validation. Autoscaling that keeps dashboards
green while spend quadruples is masking, not health. Cost is a production signal and needs
the same alerting discipline as latency. Volume belongs in canary gates.
```

### 8.8 What monitoring would have caught it earlier

```promql
# Per-flag volume anomaly (would have fired ~10:00 on 11-18)
sum(rate(recs_requests_total[5m])) by (flag_cohort)
  / avg_over_time(sum(rate(recs_requests_total[5m])) by (flag_cohort)[24h:5m]) > 3

# Client-side polling interval sanity (would have fired 09:20)
histogram_quantile(0.5,
  sum(rate(client_poll_interval_seconds_bucket[5m])) by (le)) < 30

# Cost anomaly (the alert that actually fired, daily; now hourly)
cost_daily_usd{service="recs-inference"} > 3 * avg_over_time(cost_daily_usd[7d])
```

### 8.9 Lessons

1. Encode units in configuration key names; validate ranges at rollout time.
2. Per-flag traffic telemetry turns a runaway rollout into a one-hour incident.
3. Add request volume to canary gates; latency-only gates pass cost explosions.
4. Cost anomaly detection should run at least hourly on top spenders.
5. Caching is a cost mitigation that also improves latency; keep it in the flag plan.

**Cross-references.** Rules R-SHP-21..28 (deployment strategies, flag plan) in
[rules/release-rule-catalog.md](../rules/release-rule-catalog.md); control PR-044 (kill
switches) in
[references/production-readiness-controls-part-04.md](../references/production-readiness-controls-part-04.md);
workflow 7 (release with feature flags) in
[workflows/deployment-workflows.md](../workflows/deployment-workflows.md).

## 9. Case 9: DNS misconfiguration after a provider migration

**Service context.** Terra Maps, a logistics dashboard. DNS moves from provider A to
provider B on a Thursday evening. The import script copies A, MX, TXT, and CNAME records
but provider B has no ALIAS record type at the apex; the script maps it to nothing, and
`www.terramaps.example` stops resolving for resolvers that honor the missing data. The
import also resets every TTL to 86400, so any mistake will be sticky.

### 9.1 Incident summary

| Field | Value |
| --- | --- |
| Incident ID | INC-2024-1205 |
| Severity | SEV-2 (www unreachable for a resolver-dependent third of users, 2h intermittent) |
| Start | 2024-12-05 18:30 (NS delegation switched) |
| Detected | 18:41 by multi-region DNS synthetic checks; the alert went to email, not paging |
| Mitigated | 19:38 (records re-created at provider B with correct ALIAS mapping) |
| Resolved | 20:41 as resolver caches drain below the corrected TTLs |
| Cause | Provider-specific ALIAS semantics dropped in import; no post-migration zone diff |
| Duration of user impact | ~2 hours, intermittent by resolver |

### 9.2 Timeline

```text
2024-12-05 18:30  Registrar delegation switched to provider B nameservers. Old provider
          serves stale zone until its NS TTL lapses.
18:32  Import completes. `www` CNAME exists, but apex `terramaps.example` had an ALIAS at
          provider A pointing at the CDN; provider B has no ALIAS; script skips it silently
          and logs "3 records skipped (unsupported type)" to a log nobody reads that night.
18:38  Some resolvers return NXDOMAIN/empty for `www` (dependent chain), others serve from
          cache. About a third of users intermittently fail DNS resolution.
18:41  Synthetic DNS checks from 5 regions fail for www on 2 of 5 probes. Alert rule
          routes to email distribution "dns-ops" - no page. Nobody is watching email at
          18:41 on a Thursday.
18:52  First user report via support chat: "site won't load, works on my phone though."
19:05  On-call joins, runs the diagnostic ladder (see 2.5 below), sees the inconsistency
          across resolvers; declares SEV-2; IC called; status page updated 19:14.
19:20  Confirms provider B zone is missing the apex ALIAS and that www's chain depends on
          it; also confirms all TTLs were reset to 86400 by the import.
19:38  Records re-created at provider B: apex ALIAS equivalent (provider B's "CNAME
          flattening" feature on the apex) + explicit www A-records pinned to CDN IPs as a
          belt-and-suspenders fallback; TTLs lowered to 300.
20:02  dig from 12 public resolvers all consistent; resolution healthy.
20:41  Resolver caches that had cached the broken negative answer expire; error reports
          stop; incident closed at 21:00 after 30 clean minutes on all probes.
```

### 9.3 Impact quantification

```text
Users impacted:            ~31% of sessions failed at least one DNS resolution
Failed page loads:         214,000 over the 2h window (resolver-dependent intermittency)
api.terramaps.example:     unaffected (A record existed at provider B); API partners green
Support contacts:          156; social mentions 40+; two enterprise customers called
Migration cost:            3.5 engineer-hours + provider B migration finished 2 days later
Confidence:                high; probe matrix and resolver test set reconstruct the failure
```

### 9.4 Detection

The synthetic DNS probe matrix detected the failure in 8 minutes, before users. The failure
was in routing, not sensing: the rule emailed a distribution list instead of paging. Email
is where pages go to die on a Thursday evening. The on-call SRE was paged only via the
generic "site down" synthetic HTTP check at 18:50, four minutes later and with a vaguer
message.

Second gap: no one diffed the imported zone against an expected record inventory, because
no expected inventory existed in code. The import script's "3 records skipped" log line was
the truth for 38 minutes.

### 9.5 Mitigation and recovery

The mitigation followed a DNS-specific ladder, run in order, cheapest checks first:

```bash
# 1. What do different resolvers see right now?
for r in 1.1.1.1 8.8.8.8 9.9.9.9 208.67.222.222; do
  dig +short www.terramaps.example @"$r"; echo "-- $r"; done

# 2. What does the authoritative zone say (the source of truth)?
dig +norec www.terramaps.example @ns1.provider-b.example
dig +norec terramaps.example   ANY @ns1.provider-b.example   # apex inventory

# 3. Where does the chain break? (www -> target of CNAME -> that target...)
dig +trace www.terramaps.example | tail -20

# 4. Negative caching: how long do broken answers stick?
dig www.terramaps.example | grep -E "SOA|negative"   # SOA minimum controls NXDOMAIN TTL
```

Mitigation re-created the missing apex record using provider B's apex CNAME-flattening
feature, pinned `www` A-records as a fallback, and dropped TTLs to 300 for a week (raised
back gradually after stability). Because the broken negative answers were already cached by
some resolvers, full recovery was bounded by those caches, not by the fix itself; the
86400 TTL the import had set made the broken state stickier than it needed to be.

### 9.6 Root cause versus contributing factors

**Root cause.** The zone import mapped provider-specific record types with no equivalence
table and no post-migration diff against an inventory. Provider A's apex ALIAS had no
equivalent expression in the imported zone, and the script skipped it with a log line
instead of failing loudly.

**Contributing factors.**

1. TTLs were not lowered before cutover; 86400-second TTLs made both the outage and the
   recovery slower than necessary.
2. The DNS probe alert routed to email instead of paging.
3. No record inventory existed as code, so "did everything come across?" was unverifiable.
4. The cutover happened at 18:30 on a weekday with no rollback plan (old zone still live at
   provider A and recoverable, but nobody had written down how or decided who would call it).
5. Only one person had ever done a DNS migration; no runbook, no second pair of eyes.

### 9.7 The postmortem document

```markdown
# Postmortem INC-2024-1205: DNS provider migration dropped the apex record

Date: 2024-12-05. Author: incident commander. Reviewers: platform, networking.
Status: actions in epic SHIP-915. Blameless: the import script did what scripts do with
unsupported types; the process lacked an inventory diff and a loud failure mode.

## Summary

A DNS provider migration silently dropped the apex ALIAS record because the import script
had no mapping for provider-specific record types. Roughly a third of users failed DNS
resolution intermittently for about two hours. Multi-region DNS probes detected the failure
in 8 minutes, but the alert emailed a list instead of paging. Records were re-created at
the new provider, TTLs corrected, and recovery completed as negative caches expired.

## Impact

31% of sessions hit at least one failure; 214,000 failed page loads; 156 support contacts;
API partners unaffected. Recovery time was extended by cached negative answers under the
imported 86400 TTLs.

## Trigger and root cause

Trigger: nameserver delegation switch at 18:30.
Root cause: zone import without record-type equivalence mapping or post-import diff against
an inventory; unsupported apex ALIAS skipped silently.

## What went well

- The probe matrix saw the failure in 8 minutes, ahead of users.
- The on-call's resolver-comparison ladder localized the failure to authoritative data
  within 15 minutes.
- The old provider's live zone remained a viable instant rollback and was written into the
  runbook during the incident.

## What went poorly

- Alert routing sent a SEV-2 signal to email.
- No expected record inventory existed; the "3 records skipped" log had no consumer.
- TTLs were not lowered before cutover; 86400s made everything stickier.
- No documented rollback decision for DNS; the IC improvised one under pressure.

## Action items

| ID | Action | Owner | Due | Type |
| --- | --- | --- | --- | --- |
| SHIP-916 | DNS zone as code: expected records in the repo; CI job diffs live zone vs inventory weekly and after any change. | Platform | 2024-12-19 | Prevent |
| SHIP-917 | DNS probe alerts page; per-resolver breakdown in the alert payload. | SRE | 2024-12-12 | Detect |
| SHIP-918 | Migration runbook: lower TTLs 48h ahead, keep old zone live, record-type equivalence table, explicit go/no-go and rollback owner. | Platform | 2024-12-19 | Prevent |
| SHIP-919 | Import scripts must fail loudly on unsupported record types; "skipped" requires an ack. | Platform | 2024-12-19 | Prevent |
| SHIP-920 | Quarterly DNS failover game day: break a non-prod zone on purpose and rehearse the ladder. | SRE | 2025-01-15 | Mitigate |

## Lessons

DNS is production infrastructure and migrations to it need the same readiness as deploys.
Provider-specific record types need an explicit mapping table. Lower TTLs before you move.
Alerts that email are alerts that wait. A second pair of eyes on a zone import is cheaper
than an evening of intermittent NXDOMAINs.
```

### 9.8 What monitoring would have caught it earlier

```yaml
# Multi-resolver DNS probes with paging (routing fixed post-incident)
- alert: DnsResolutionFailed
  expr: probe_success{probe="dns-www",region!~""} == 0
  for: 2m
  labels: { severity: page }
  annotations:
    summary: "www failing from {{ $labels.region }} via {{ $labels.resolver }}"

# Zone drift check (would have failed the migration itself, pre-cutover)
- name: dns-zone-diff
  schedule: "*/15 * * * *"
  check:
    expected: dns/zone-terramaps.yaml        # in repo
    live: authoritative-query
    fail_on: [missing, extra, changed_ttl]
```

### 9.9 Lessons

1. Keep the zone as code with a drift check; imports are guesses until diffed.
2. Map provider-specific record types before cutover, not after users notice.
3. Lower TTLs 24-48 hours before a migration; raise them back after stability.
4. DNS probes belong in the paging tier with per-resolver detail.
5. DNS migrations need a written rollback: who, when, and how the old zone comes back.

**Cross-references.** Rules R-SHP-29..36 (recovery) and R-SHP-37..44 (monitoring) in
[rules/release-rule-catalog.md](../rules/release-rule-catalog.md); infrastructure-as-code
control PR-073 in
[references/production-readiness-controls-part-06.md](../references/production-readiness-controls-part-06.md);
tooling notes on Terraform and Ansible in
[sources/devops-repos.md](../sources/devops-repos.md).

## 10. Case 10: security disclosure and response

**Service context.** Harbor Tiles, a marketplace API. A security researcher emails the
address published in `security.txt` with an IDOR report: `GET /v2/orders/{id}` returns any
order by sequential ID with no authorization check beyond a valid session token. The
endpoint was rewritten during a "pure refactor" five months earlier; the authorization
middleware was not re-attached. The report includes three sample order IDs and stops there.

### 10.1 Incident summary

| Field | Value |
| --- | --- |
| Incident ID | SEC-2024-0007 |
| Severity | SEV-1 security (unauthorized data access to buyer PII and order data) |
| Report received | 2024-03-04 10:12 |
| Confirmed | 2024-03-04 11:05 |
| Mitigated | 2024-03-04 16:40 (authorization enforced globally, deny-by-default) |
| Exposure quantified | 2024-03-06 (audit complete) |
| Notifications sent | 2024-03-06 (users), 2024-03-07 (regulator, within 72h where required) |
| Cause | Missing authorization check on a refactored route; no authz test coverage existed |

### 10.2 Timeline

```text
2024-03-04 10:12  Researcher email arrives via security.txt contact. Contains three sample
          order IDs, timestamps, a description, and a responsible-disclosure statement.
          No bulk scraping; good-faith report.
10:20  Security on-call triages: cannot reproduce from the report text alone; spins a
          sandbox token and confirms within 20 minutes. The check is 4 lines of middleware.
10:45  SEV-1 security declared. Incident commander appointed (security lead). Roles set:
          IC, comms lead, legal liaison, technical lead. Support briefed with a holding
          statement; no public comms until exposure is understood.
11:05  Fix branch drafted: global authorization middleware enforced on all /v2 routes,
          deny-by-default, per-route allowlist reviewed by two engineers.
11:30  Audit begins: gateway logs queried for /v2/orders/{id} access where the session
          owner does not match the order owner. Range: since the refactor deployed
          2023-10-05. Preliminary count by 14:00: 2,148 unauthorized accesses from 3 IPs.
14:20  IP attribution: one is the researcher's (78 accesses, matches report), two are
          long-running scrapers from before the refactor's introduction date... re-scoped:
          scrapers predate the endpoint change and accessed authorized-only data. Final
          exposure: 2,070 unauthorized order reads by 2 external IPs over 151 days.
15:10  Fix passes tests + security review; deployed 16:40 with a canary at 10% for 20
          minutes (error-rate and 403-ratio gates), then 100%.
16:55  Regression test added: per-endpoint authz matrix in CI; fails the build when a
          route lacks an explicit authorization policy.
17:30  Legal liaison completes exposure assessment: buyer name, shipping address, order
          contents, totals; 2,070 order reads; no payment data exposed (PSP tokenized).
03-05 10:00  Notification drafting begins with counsel; affected buyers = 1,914 distinct
          accounts; notification template reviewed; researcher thanked and bounty paid.
03-06 14:00  User notifications sent (1,914 emails, plain language, no speculation).
03-07 11:00  Regulator notification filed for the jurisdictions requiring 72-hour reporting.
03-08      Public disclosure published: what happened, what data, what we fixed, what we
          changed structurally. Postmortem reviewed by security guild on 03-12.
```

### 10.3 Impact quantification

```text
Unauthorized order reads:      2,070 by 2 external IPs over 151 days (2023-10-05 onward)
Distinct buyer accounts:       1,914; data categories: name, shipping address, order
                               contents, totals. No payment credentials (PSP tokenized).
Detections:                    zero by internal monitoring at the time; one via disclosure
Regulatory:                    72-hour filings made for 2 applicable jurisdictions
Bounty paid:                   $1,500; researcher given a 90-day disclosure window
Confidence:                    high; gateway logs are complete and queryable for the range
```

### 10.4 Detection

Detection was external, which is the honest and uncomfortable fact. Internal signals that
existed but were not wired to catch this: gateway logs contained the full access pattern
for 151 days (proving logs work, alerting does not), and the 403/200 ratio anomaly was
monitored only for rate-limit abuse, not for authorization-shape anomalies. No alert
existed on "same session reading many orders it does not own" because ownership was not
queryable at alert time (order owner was not in the access log's structured fields).

Three detection upgrades came out of this: ownership in access logs, canary order records
owned by a honeypot account that pages when accessed by anyone other than the honeypot
itself, and per-endpoint authorization coverage counted as a first-class metric.

### 10.5 Mitigation and recovery

Mitigation was deny-by-default authorization middleware enforced globally, shipped with a
canary and gates on error rate plus 403-ratio (a sudden spike of 403s is the expected,
correct behavior after the fix; the gate distinguishes "fix working" from "fix breaking").
The audit quantified exposure before any user-facing communication went out, so every
statement could state facts rather than fears.

```text
Response sequence that held up in review:
1. acknowledge the report within 2h; ask the researcher to pause testing
2. confirm in sandbox; declare SEV-1 security; assign IC + roles
3. fix drafted, reviewed, canaried, deployed the same day (denial stopped first)
4. audit the full log range; attribute each unauthorized access
5. legal assessment of data categories and jurisdictions
6. notify affected users with specific, honest, non-speculative language
7. file regulator notifications inside the 72-hour window where applicable
8. publish disclosure after notifications; pay bounty; thank the researcher publicly
9. structural fixes: authz matrix in CI, canary records, ownership in access logs
```

### 10.6 Root cause versus contributing factors

**Root cause.** The 2023-10-05 refactor replaced the orders route and did not re-attach the
authorization middleware. The route behaved as "any valid session can read any order."
Nothing in the pipeline required an explicit authorization policy per route, so absence was
invisible.

**Contributing factors.**

1. The refactor was classified as "no behavior change" and skipped security review, though
   it changed routing and middleware wiring.
2. No authorization tests existed per endpoint; CI could not notice a missing check.
3. Order IDs were sequential and guessable, making enumeration trivial once the check was
   gone (opaque IDs would have slowed, not stopped, abuse).
4. Access logs lacked resource-owner fields, so "reads of orders not owned" was not
   alertable at the time.
5. No canary records or honeypot accounts existed to detect enumeration of data that
   should never be read.

### 10.7 The postmortem document

```markdown
# Postmortem SEC-2024-0007: IDOR exposed buyer order data for 151 days

Date: 2024-03-12. Author: security lead (IC). Reviewers: engineering leadership, legal.
Status: actions in epic SEC-101. Blameless: the refactor followed a process that did not
require re-verifying authorization on moved routes; the process is the finding.

## Summary

A responsible-disclosure report on 2024-03-04 revealed that GET /v2/orders/{id} returned
any order to any authenticated session. The authorization middleware was lost in a route
refactor five months earlier. We confirmed within an hour, enforced deny-by-default
authorization globally by 16:40 the same day, audited 151 days of gateway logs to
attribute 2,070 unauthorized reads to 2 external IPs, notified 1,914 affected buyers,
filed regulator notifications within the 72-hour window, and paid the researcher's bounty.

## Impact

2,070 unauthorized order reads; 1,914 buyer accounts; name, shipping address, order
contents, and totals exposed. No payment credentials. Zero internal detections during the
exposure window; detection was via disclosure.

## Trigger and root cause

Trigger: external responsible-disclosure report.
Root cause: route refactor dropped the authorization middleware, and no per-route
authorization policy requirement existed in CI or review to catch the absence.

## What went well

- Triage to confirmed fix in under 7 hours, with canary gates that distinguished correct
  403 behavior from breakage.
- The audit produced an exact exposure inventory before any external statement.
- The researcher experience was handled with speed, thanks, and a bounty.

## What went poorly

- Nothing detected 2,070 unauthorized reads over 151 days.
- "Refactor" skipped security review while changing middleware wiring.
- No per-endpoint authorization tests; absence of a check was invisible to CI.
- Sequential IDs made enumeration trivial.
- Resource ownership was absent from access logs, blocking ownership-based alerting.

## Action items

| ID | Action | Owner | Due | Type |
| --- | --- | --- | --- | --- |
| SEC-102 | Deny-by-default middleware enforced by the framework; routes without an explicit policy fail to boot in staging. | Security eng | 2024-03-22 | Prevent |
| SEC-103 | Per-endpoint authz matrix tests in CI: every route, owner vs non-owner vs anon. | Security eng | 2024-03-29 | Prevent |
| SEC-104 | Canary order records on honeypot accounts; any non-owner access pages immediately. | Security eng | 2024-04-05 | Detect |
| SEC-105 | Access logs gain resource_owner_id; alert on one session reading > 5 non-owned resources per 10m. | Platform | 2024-04-05 | Detect |
| SEC-106 | Opaque, non-sequential public IDs for order resources. | Backend | 2024-04-19 | Prevent |
| SEC-107 | Security review required when routes or middleware change, regardless of "refactor" label. | Eng managers | 2024-03-22 | Process |
| SEC-108 | security.txt published; disclosure SLA (ack 2h, update 24h) written into the process doc. | Security lead | 2024-03-29 | Process |

## Lessons

Refactors change security properties; the label is not the risk assessment. Authorization
must be enforced by default by the framework, not attached per route by memory. External
detection is a monitoring failure wearing a compliment. Disclosure handling is a rehearsed
process: roles, audit before comms, honest notifications, regulator clocks.
```

### 10.8 What monitoring would have caught it earlier

```promql
# Ownership-aware access anomaly (needs resource_owner_id in access logs)
sum(rate(http_requests_total{route="/v2/orders/{id}", owner_match="false"}[10m]))
  by (session) > 0.5   # a session reading non-owned orders persistently

# Canary record access (honeypot account): any access by anyone else is a page
http_requests_total{route="/v2/orders/{id}", resource_owner="honeypot-7",
  session_owner!~"honeypot-7"} > 0

# Authorization coverage metric: routes without explicit policy (prevents recurrence)
authz_routes_without_policy / authz_routes_total > 0
```

### 10.9 Lessons

1. Refactors are security-relevant changes; review them as such.
2. Framework-level deny-by-default beats per-route memory; absence should fail loudly.
3. Authorization coverage belongs in CI: a matrix test per endpoint, every release.
4. Put resource ownership into access logs so "reads of things not theirs" is alertable.
5. Honeypot records convert enumeration from a silent risk into an instant page.
6. Handle disclosure like an incident: roles, evidence, honest notifications, clocks.

**Cross-references.** Rules R-SHP-45..52 (incident response) and the Security Gate handoff in
[rules/release-rule-catalog.md](../rules/release-rule-catalog.md) and
`collestro-secure.md`; workflow 8 (incident response first hour) and workflow 9 (postmortem)
in [workflows/deployment-workflows.md](../workflows/deployment-workflows.md); security
controls in
[references/production-readiness-controls-part-01.md](../references/production-readiness-controls-part-01.md)
and part-02.

## 11. Cross-case patterns and how to run the review

### 11.1 Patterns that repeat across all ten cases

| Pattern | Cases where it appears | The rule that closes it |
| --- | --- | --- |
| Safety equipment exists but is off by default (breaker, coalescing, deny-by-default) | 3, 6, 10 | R-SHP-29..36: recovery paths are tested and enabled |
| Alerts fired but routed nowhere (dead PD service, email lists) | 4, 7, 9 | R-SHP-37..44: alert quality review, page-reaches-a-human test |
| Depth/exit-code/status signals that measure the wrapper, not the work | 5, 7 | R-SHP-37..44: outcome and freshness signals, not attempts |
| Missing contract between producer and consumer (config keys, schemas, zones) | 1, 2, 5, 7, 9 | R-SHP-01..10: readiness evidence, contract checks in CI |
| Changes rolled out at 100% with no canary or gate | 5, 8, 9, 10 | R-SHP-21..28: staged rollout with volume and error gates |
| Mitigation preceded diagnosis, and worked | 1, 2, 3, 5, 6, 8, 9 | R-SHP-45..52: mitigate first, diagnose after |
| The rollback drill or rehearsed ladder paid off | 1, 2, 9 | R-SHP-29..36: rehearsed, not documented |
| A person noticed before an alert did | 4, 7, 9 | R-SHP-37..44: every human observation needs a page route |

### 11.2 A thirty-minute review meeting that works

1. Read the summary and impact aloud (3 min). Everyone shares the same facts.
2. Walk the timeline (5 min). Correct it on the spot; the timeline is the evidence.
3. Separate root cause from contributing factors (5 min). Push back on single-cause
   stories; every incident here had five.
4. Grade the postmortem against the rubric below (5 min). Blameless check: no person is
   the subject of a sentence that assigns fault.
5. Turn action items into tickets with owners and dates (8 min). An action without an
   owner and a date is a wish.
6. Close with "what would have made this a non-event" (4 min). That question produces the
   monitoring gaps in sections x.8 of each case.

### 11.3 Postmortem quality rubric

| Criterion | Weak | Strong |
| --- | --- | --- |
| Timeline | Memory-based, hours of gaps | Log-timestamped, gaps marked as unknown |
| Impact | "Some users were affected" | Counts, durations, money, confidence level |
| Root cause | A person's mistake | A system or process gap that allowed the mistake |
| Contributing factors | None listed | 3-6, each independently able to extend the incident |
| Action items | "Improve testing" | ID, owner, due date, prevent/detect/mitigate type |
| Blamelessness | "X forgot to Y" | "The process allowed Y to ship without Z" |
| Monitoring hindsight | None | A specific alert or check that would have paged earlier |

### 11.4 Where to go next

- To apply the rules each case cites: [rules/release-rule-catalog.md](../rules/release-rule-catalog.md)
- To run the response itself: workflows 8 and 9 in [workflows/deployment-workflows.md](../workflows/deployment-workflows.md)
- For the mechanics (rollback tree, flags, expand/contract): [references/release.md](../references/release.md)
- For quick answers while shipping: [faq/ship-faq.md](../faq/ship-faq.md)
- For the prevention sweep: [checklists/103-production-readiness-checklist.md](../checklists/103-production-readiness-checklist.md)
