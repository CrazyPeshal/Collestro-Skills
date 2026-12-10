# Go/No-Go Decision Library

Twelve fully worked go/no-go decision records for the `collestro-ship` skill. Each record is
the written decision, made before the release window, for one realistic shipping situation:
the context, the readiness evidence with honest pass/fail/N-A markings, the criteria list,
the decision and its named owner, the communications plan, the post-release review trigger,
and what was deliberately deferred.

These records are teaching composites: the companies, products, people, dates, and numbers
are fictional, built to show what a disciplined decision record looks like when the evidence
is not uniformly green. Read one before chairing a go/no-go meeting, or copy the shape when
you write your own record.

This file deliberately does not re-teach the underlying mechanics. It links them:

- Release readiness rules R-SHP-01..10 and the N/A honesty rule R-SHP-NA: [rules/release-rule-catalog.md](../rules/release-rule-catalog.md), sections 1 and 9
- Rollback tree, flag mechanics, migration safety: [../references/release.md](../references/release.md)
- Observability and SLO depth behind every monitoring row: [../references/observability-and-slo-depth.md](../references/observability-and-slo-depth.md)
- Canary and staged rollout mechanics (workflow 4) and database-backed releases (workflow 6): [../workflows/deployment-workflows.md](../workflows/deployment-workflows.md)
- The long pre-launch sweep the evidence rows summarize: [../checklists/103-production-readiness-checklist.md](../checklists/103-production-readiness-checklist.md)
- Go/no-go checklist content in FAQ form (Q01): [../faq/ship-faq.md](../faq/ship-faq.md)
- Ten worked incident case studies - the after-pictures of decisions gone wrong: [incident-postmortem-library.md](incident-postmortem-library.md)
- Alert, dashboard, and burn-rate design referenced by the monitoring rows: [../references/observability-and-slo-depth.md](../references/observability-and-slo-depth.md), sections 6-8

## Table of contents

- [1. How this library works: decision-record discipline](#1-how-this-library-works-decision-record-discipline)
- [2. The decision records](#2-the-decision-records)
  - [D-01. Feature launch behind a flag: one-click checkout](#d-01-feature-launch-behind-a-flag-one-click-checkout)
  - [D-02. Risky schema migration release: orders table backfill](#d-02-risky-schema-migration-release-orders-table-backfill)
  - [D-03. Mobile app release with staged rollout: release 2026.11.3](#d-03-mobile-app-release-with-staged-rollout-release-2026113)
  - [D-04. First production release of a startup product](#d-04-first-production-release-of-a-startup-product)
  - [D-05. Release after a security patch: auth token rotation](#d-05-release-after-a-security-patch-auth-token-rotation)
  - [D-06. Holiday code-freeze exception: campaign checkout tweak](#d-06-holiday-code-freeze-exception-campaign-checkout-tweak)
  - [D-07. Dependency major-version upgrade: web framework 5 to 6](#d-07-dependency-major-version-upgrade-web-framework-5-to-6)
  - [D-08. Launch with known P2 bugs: planner sync](#d-08-launch-with-known-p2-bugs-planner-sync)
  - [D-09. AI feature beta with cost caps: reply summarizer](#d-09-ai-feature-beta-with-cost-caps-reply-summarizer)
  - [D-10. Infrastructure provider migration: database host move](#d-10-infrastructure-provider-migration-database-host-move)
  - [D-11. Deprecation sunset: public API v1 shutdown](#d-11-deprecation-sunset-public-api-v1-shutdown)
  - [D-12. Emergency hotfix under incident: payment double-charge](#d-12-emergency-hotfix-under-incident-payment-double-charge)
- [3. Patterns across the twelve records](#3-patterns-across-the-twelve-records)
- [4. Writing your own record: the annotated template](#4-writing-your-own-record-the-annotated-template)
- [5. Running the decision meeting](#5-running-the-decision-meeting)
- [6. Common failure modes of decision records, cataloged](#6-common-failure-modes-of-decision-records-cataloged)
- [7. The N/A honesty drill](#7-the-na-honesty-drill)
- [8. Cross-references and index](#8-cross-references-and-index)
- [9. The mandatory evidence rows, examined one by one](#9-the-mandatory-evidence-rows-examined-one-by-one)
- [10. Adapting the record to your release type](#10-adapting-the-record-to-your-release-type)
- [11. A worked re-review: D-02 retry, two weeks later](#11-a-worked-re-review-d-02-retry-two-weeks-later)
- [12. Records and error budgets: how decisions consume the budget](#12-records-and-error-budgets-how-decisions-consume-the-budget)
- [13. Process questions that come up in the first month](#13-process-questions-that-come-up-in-the-first-month)
- [14. Adopting the library in your team](#14-adopting-the-library-in-your-team)
- [15. Glossary of record terms](#15-glossary-of-record-terms)
- [16. Record quality self-check](#16-record-quality-self-check)
- [17. The rule-catalog companion: which rules each record satisfies or marks](#17-the-rule-catalog-companion-which-rules-each-record-satisfies-or-marks)
- [18. Templates at a glance](#18-templates-at-a-glance)
- [19. Remixing this library for your team](#19-remixing-this-library-for-your-team)
- [20. Quick index: find the record by your situation](#20-quick-index-find-the-record-by-your-situation)

## 1. How this library works: decision-record discipline

A go/no-go decision record is written evidence that a release decision was made deliberately,
by a named person, against pre-agreed criteria, before the pressure of the release window.
The discipline matters because the failure mode it prevents is well documented in this
skill's incident library: decisions made verbally in a meeting that ends with "I think we
agreed to ship", criteria reinterpreted after the fact, and nobody able to say later who
owned the call.

Five rules make a record worth keeping:

1. **Criteria before evidence.** The criteria list is agreed and frozen before the readiness
   evidence is collected. If the criteria are written after seeing the evidence, the record
   is a justification, not a decision.
2. **One named owner.** The decision owner is a person, not a committee. Consultation is
   normal; ownership is singular. "The team decided" is a decision nobody made.
3. **Evidence, not intentions.** Every row points at an artifact from this release cycle: a
   CI run, a test report, a drill log, a screenshot of a page-test. "We tested it" is not
   evidence; a link to the run is.
4. **The record survives being wrong.** A NO-GO record is a success of the process, not a
   failure of the team. Two records in this library (D-02, D-06) are NO-GO decisions written
   with the same care as the GO decisions, because the no is the part organizations get
   wrong most often.
5. **Deferrals are recorded, not dropped.** Everything that did not pass is either a blocker,
   a waivered item with a named waiver owner, or a deferred item with a follow-up ticket and
   a date. Nothing silently evaporates between the meeting and the release.

### The N/A honesty rule, applied to humans and agents

The rules catalog's R-SHP-NA (section 9) defines the standard this library follows: anything
that cannot be verified with evidence in this release cycle is marked N-A - never passed by
implication, never omitted. Every N-A row carries three parts: why it could not be verified,
what local equivalent was checked instead, and the named human who must verify it and by
when. The two NO-GO records and the emergency record show the rule under pressure: N-A rows
are exactly where decisions go wrong, so they are where the records are most explicit.

The status vocabulary is deliberately narrow:

| Mark | Meaning | Required in the row |
| --- | --- | --- |
| PASS | Verified with an artifact from this cycle | The artifact pointer (link, command, drill log) |
| FAIL | Verified and not met | The evidence, the impact, and whether it blocks, is waivered, or is deferred |
| N-A | Not verifiable this cycle | Why not, the local equivalent checked, the handoff owner and date |

There is no "mostly pass" and no "pass with caveats" status; caveats live in the reasoning
text and the deferral list, where they can be counted.

### The record shape

Every record below follows the same seven-part shape so they can be compared and so a team
can adopt the format without inventing structure under deadline:

```text
D-xx. <title>
  Context                 What is being released, to whom, why now, what changed.
  Readiness evidence      Table: tests, performance, accessibility, security,
                          rollback, monitoring, plus scenario-specific rows.
                          Every row PASS / FAIL / N-A with honest reasoning.
  Go/no-go criteria       The frozen list agreed before evidence collection,
                          each criterion marked met / not met / waived.
  Decision and owner      GO, NO-GO, or conditional GO; the named owner; the
                          date; the conditions attached, if any.
  Comms plan              Who is told what, when, by whom, with what artifact.
  Post-release review     The trigger conditions and the scheduled review.
  What was deferred       Each non-blocker that failed or was N-A, its ticket,
                          its owner, and why shipping anyway was reasonable.
```

Records are sized to be read in five minutes. Where a topic has more depth, the row links to
the file that owns it rather than restating it.

## 2. The decision records

### D-01. Feature launch behind a flag: one-click checkout

**Context.** Northwind Goods (mid-size e-commerce, 40 engineers) is launching one-click
checkout for returning customers with a stored payment method. The feature replaces a
five-step flow with a single confirmation step, guarded by flag `checkout_oneclick`
(cohort flag: internal staff first, then percentage rollout 5% -> 25% -> 50% -> 100% per the
flag patterns in ../references/release.md, section 2). The release train deploys the code to
100% of servers in week 1; the flag gates exposure. The release window is Tuesday
2026-11-10, 09:00-11:00 UTC; the decision meeting is Monday 16:00. Business context: the
holiday season starts in three weeks, so any rollout pause must still leave time for a full
rollout before the peak; this pressure is recorded explicitly so it cannot quietly push the
decision.

**Readiness evidence.**

| Area | Mark | Evidence and honest reasoning |
| --- | --- | --- |
| Automated tests | PASS | CI run 41,902 on commit a31f9c2: 2,318 unit tests, 214 integration, 61 e2e including 9 for the one-click path; all green. The e2e suite includes the declined-card and stored-card-expired paths. Coverage on the new module is 87%; the gap is the telemetry side-effects, checked by hand once. |
| Performance | PASS | Load test 2026-11-04 against staging with production-shaped data: one-click adds 90 ms p50, 210 ms p99 to checkout completion vs. baseline; budget agreed in planning was 250 ms p99. The added latency is the tokenization call, which is on the happy path by design. |
| Accessibility | PASS | axe scan clean; manual keyboard walkthrough of the confirm step done 2026-11-06 (report NW-A11Y-118); screen-reader pass on NVDA and VoiceOver completed with two minor label fixes folded into the release. |
| Security review | PASS | Threat model updated for the stored-credential path (NW-SEC-77); pen test of the one-click endpoint scoped and completed 2026-11-02, two low findings fixed. Card data never touches our servers (provider-side tokenization), verified in the flow diagram review. |
| Rollback | PASS | Flag off returns every user to the five-step flow within 60 seconds (flag console drill 2026-11-05, logged). No schema change in this release, so rollback is flag-only; artifact rollback rehearsed in staging on 2026-11-06 per R-SHP-04. |
| Monitoring and alerting | N-A | Dashboards and burn alerts exist and were reviewed (journey dashboard per ../references/observability-and-slo-depth.md, section 14), but the page-test has not fired a real page in this environment yet. Local equivalent: the alert rule was unit-tested and the runbook link resolves. Handoff: on-call engineer Dana K. fires the synthetic burn page-test in staging Monday 18:00; launch GO is conditional on that result. |
| Support readiness | PASS | Support briefed 2026-11-07; macros for "charge went through but no order confirmation" and "cannot use one-click" drafted; the known-issues list below is included in the brief. |
| Provider capacity | PASS | Payment provider confirmed stored-credential throughput headroom for 4x launch traffic (email on file); the tokenization endpoint is rate-limit-bucketed per tenant and we are at 11% of the bucket. |

**Go/no-go criteria.** Frozen 2026-11-03, before evidence collection:

- [x] All CI checks green on the release commit (R-SHP-11).
- [x] Rollback path tested in staging this cycle (R-SHP-04).
- [x] No new error class in 48h of canary in staging at production scale.
- [x] Accessibility verified for the full new flow (manual pass report NW-A11Y-118).
- [x] Security review closed for the credential path (Security Gate, collestro-secure).
- [ ] Alerts page-tested with the on-call who will hold the pager (R-SHP-39) - open, see above.
- [x] Support briefed with macros and known issues (R-SHP-06).
- [x] p99 latency within the agreed 250 ms budget.

**Decision and owner.** CONDITIONAL GO, decided by release manager Priya N. on 2026-11-09,
16:40 UTC. Condition: the synthetic page-test must succeed by Monday 18:00, confirmed by
Dana K.; if it fails, the GO converts to NO-GO automatically without a second meeting (the
pre-agreed conversion is the point of a conditional GO). Rollout starts at 5% Wednesday
09:00 after the page-test, with hold points at 25% (24h), 50% (48h), 100% (Friday only if
both prior holds are clean). Hold-point criteria: checkout burn rate under 1x of the 28-day
budget (see ../references/observability-and-slo-depth.md, section 6.4, SLO 1), one-click
success ratio within 0.3% of the five-step baseline.

**Comms plan.** Monday 17:00: decision posted in #releases with the record link. Tuesday
08:30: support gets the final "go" note with macros. Wednesday 09:05: flag at 5% announced
in #releases with the dashboard link. Status page: no entry at 5-25% (feature launch, not an
incident); a changelog entry publishes at 50%. If any hold point fails: flag to previous
level within 15 minutes, note in #releases and #support, and the postmortem library's
bad-deploy case is the review template.

**Post-release review trigger.** Scheduled review Friday 2026-11-13, 15:00. Early trigger
before Friday: checkout availability burn rate over 3x for one hour, one-click success
ratio 0.5% or more below baseline for 24h, or support ticket volume on the macros above 10
per hour. The review checks conversion delta against the +2% target and decides whether to
proceed to 100%.

**What was deferred and why.** Address autofill on the confirm step (not in this release
scope; ticket NW-1421, January train - the feature works without it and adding it now would
re-open the a11y pass). Localization of the confirm-step copy (current markets are
English-only; ticket NW-1422, before EU expansion). The tokenization call's 90 ms p50 is
accepted rather than optimized (within budget; ticket NW-1423 to move it off the happy path
if the budget tightens). Each deferral has an owner and a train, so none of them can
silently become "later".


### D-02. Risky schema migration release: orders table backfill

**Context.** Helio Freight (B2B logistics SaaS, 25 engineers) needs to add
`supplier_ref` (NOT NULL, indexed) to the `orders` table - 340 million rows, the busiest
table in the system, written by four services. The plan follows the expand/contract pattern
from ../references/release.md, section 3: release N adds the nullable column and dual-writes,
release N+1 backfills and sets NOT NULL, release N+2 drops the old path. This record covers
release N+1, the backfill and constraint step, scheduled Sunday 2026-10-04, 02:00-06:00 UTC
(low-traffic window). The decision meeting is Friday 14:00. Risk context: a bad backfill
here can lock writes to orders table-wide (the migration-locks case in
incident-postmortem-library.md is the exact failure shape), and the column feeds supplier
invoicing, so wrong values are expensive to unwind.

**Readiness evidence.**

| Area | Mark | Evidence and honest reasoning |
| --- | --- | --- |
| Automated tests | PASS | CI run 88,113 on commit 7c02d1e: migration tested against a 12-million-row snapshot restore; both old-code and new-code paths run against the migrated schema in the integration harness (the expand/contract invariant). |
| Performance | FAIL | The backfill batch size was estimated at 10,000 rows per batch from a dev-table run; the projected 90-minute total was never measured against production-shaped data at 340M rows. The measured batch time on the snapshot is 11 seconds, which extrapolates to 104 hours, not 90 minutes - the plan's own math contradicts its window. This is the exact failure the estimates-from-measured-batches rule in release.md section 3 exists for. |
| Accessibility | N-A | No user-facing surface changes in this release; the column is internal. Verified by diffing the API schema: zero endpoint changes. |
| Security review | N-A | No new attack surface: internal column, no new endpoint, no permission change. Reviewed and closed by security on 2026-10-01 with a one-line memo (HE-SEC-204). |
| Rollback | FAIL | The rollback for NOT NULL is "do not set NOT NULL" - fine. But the record's earlier draft also planned dropping the temporary dual-write marker column in the same release "while we are here", which is irreversible in the same window and violates the one-schema-change-per-release rule for high-risk tables. The migration script contains no guarded abort that checks dual-write completeness before constraint application. |
| Monitoring and alerting | PARTIAL->FAIL | Lock-wait and replica-lag alerts exist and were page-tested (uses ../references/observability-and-slo-depth.md section 13 rules). But there is no alert on backfill progress stalled (no heartbeat metric from the backfill job), so a stuck backfill is discovered by a human checking a dashboard at 04:00, or worse, at 09:00. |
| Support readiness | PASS | Support does not need briefing: no user-visible change. The invoice-ops team was briefed because supplier reports will show the new field; briefed 2026-10-02. |
| Data correctness pre-check | FAIL | The dual-write verification query was written but not run: nobody has confirmed that 100% of rows written since release N carry the new column. Running it takes four minutes. Without it, setting NOT NULL can fail mid-window on stray null rows. |

**Go/no-go criteria.** Frozen 2026-09-28:

- [x] Expand/contract invariant tested: old and new code both pass on migrated schema.
- [ ] Backfill time measured on production-shaped data within the 4-hour window.
- [x] Lock risk bounded: CONCURRENTLY for the index, batched writes with sleeps.
- [ ] Guarded abort check exists and is rehearsed (dual-write completeness before NOT NULL).
- [ ] Backfill progress observable (heartbeat or rows-remaining metric with an alert).
- [x] Replica lag alerting live and page-tested.
- [ ] Dual-write verification query run clean in the decision meeting.

**Decision and owner.** NO-GO, decided by staff engineer Amara O. on 2026-10-02, 14:35 UTC,
with the CTO consulted and concurring. The decision is recorded as a success of the process:
three of eight criteria failed, and every one of them is the kind of thing that turns a
4-hour window into the orders-table-lock incident in the postmortem library. Rescheduled to
Sunday 2026-10-18 with the following required before the next decision meeting: measured
backfill throughput on the production snapshot (a measured 10,000-row batch on restored
prod-shaped data, extrapolated with a 2x safety margin), the guarded abort script
(`verify_dual_write_complete` as a hard precondition inside the migration runner), a
backfill heartbeat metric with a stalled-progress alert, and the dual-write verification
query run live in the meeting. The "drop the marker column while we are here" idea is
removed from the release entirely and moved to release N+2.

**Comms plan.** Friday 15:00: decision and reasons posted in #eng with the record link; the
reschedule date goes to the release calendar. Invoice-ops is told the feature lands two
weeks later than planned, with the reason stated plainly ("we do not set a NOT NULL
constraint on the orders table without measured throughput"). No status-page action; no
customer comms; supplier-facing changelog entry moves with the reschedule. The failed
criteria are attached to the calendar entry so the next meeting starts from evidence, not
memory.

**Post-release review trigger.** For the rescheduled window: the review is scheduled for
the Monday after the retry (2026-10-19, 10:00) and checks backfill duration vs. estimate,
replica lag during the window, lock-wait alerts fired, and the correctness spot-check on
500 random rows. Early trigger during the window itself: if the backfill exceeds its
measured estimate by 2x, or any lock-wait alert fires, the on-call aborts using the guarded
script - the abort is pre-authorized by this record, so nobody has to be brave at 04:00.

**What was deferred and why.** The old-path drop (release N+2 by design; expand/contract
needs a full release cycle of old-code compatibility). The supplier-ref uniqueness
constraint (deferred to N+2; adding it now would stack a second risky operation onto a
release that just failed its performance gate). A proposed rewrite of the backfill job in a
new framework (rejected in the meeting as scope creep; ticket HE-1877 filed for the next
quarter). The record ends with the sentence the team adopted as a norm: "Estimates are
measurements we have not done yet."

### D-03. Mobile app release with staged rollout: release 2026.11.3

**Context.** Larkfield (consumer journaling app, 18 engineers, iOS and Android) is
releasing mobile build 2026.11.3: a new offline-sync engine, a redesigned editor, and a
billing SDK upgrade. Distribution is staged rollout through the stores (Android staged
1% -> 5% -> 20% -> 50% -> 100%; iOS phased release over 7 days, which the store controls).
The decision meeting is Monday 2026-11-09. Risk context: offline sync touches every user's
local journal database; a sync bug can corrupt or duplicate entries, which for a journaling
product is a trust-destroying failure class. The release pairs with the crash-free-cohort
SLO defined in ../references/observability-and-slo-depth.md, section 6.4 (SLO 4), whose
burn alert is the automated halt signal.

**Readiness evidence.**

| Area | Mark | Evidence and honest reasoning |
| --- | --- | --- |
| Automated tests | PASS | CI 56,204: 1,830 unit tests, 96 UI automation tests on both platforms, 31 dedicated sync tests including airplane-mode interruption, mid-sync kill, and clock-skew scenarios. Two flaky UI tests were quarantined with tickets, noted honestly rather than hidden. |
| Performance | PASS | Cold start 1.9s (budget 2.2s), editor input latency unchanged at 38 ms p50 measured on the low-end device farm; sync of a 2,000-entry journal completes in 11 minutes on wifi, 34 on 3G - within the product-agreed budget, documented for support. Battery: 4% per active sync hour on the farm, accepted. |
| Accessibility | PASS | New editor passes the platform accessibility scanners; TalkBack/VoiceOver manual pass completed on the editor and the sync-conflict dialog (LK-A11Y-31). The redesigned onboarding is in this build and passed too. |
| Security review | PASS | Billing SDK upgrade reviewed (LK-SEC-58): no new permissions, attestation checks intact. Sync payloads are E2E-encrypted as before; the key-rotation path was tested explicitly because the sync engine touches it. |
| Rollback | PARTIAL->PASS with note | Store rollouts can be halted at any stage (halt drill done; the halt was exercised for real during the 2026.09 release). True rollback to a prior binary is possible only via a new release (store review takes hours), so the practical rollback is: halt rollout + kill-switch the sync feature remotely (flag `sync_v2`, off = old sync path ships in the same binary). Both mitigations rehearsed 2026-11-05; the residual risk (a corrupted local DB needing a repair release) is accepted and listed as the top early-trigger. |
| Monitoring and alerting | PASS | Crash-free session cohort SLO live with the 5x burn page (alert tested by injecting a synthetic crash in a TestFlight build). Sync success ratio and conflict-rate dashboards live; the sync-conflict alert tickets rather than pages (cause-class, per section 7.1). |
| Support readiness | PASS | Briefed 2026-11-06 with macros: "duplicate entry after sync", "entries missing on new device" (each macro asks for device, app version, and the sync status screen), and escalation path to mobile on-call. |
| Store review lead time | PASS | Both binaries approved in review as of 2026-11-07, so the staged rollout can start Wednesday as planned; the iOS phased-release controls are configured in App Store Connect and screenshotted for the record. |

**Go/no-go criteria.** Frozen 2026-11-02:

- [x] Crash-free sessions 99.7%+ for the release cohort within the first 24h of 1% (SLO 4).
- [x] No sync data-loss or duplication in the 31 sync test scenarios.
- [x] Remote kill-switch for sync_v2 present and drilled.
- [x] Both stores approved; staged config verified.
- [x] p50 cold start within budget on the low-end device tier.
- [x] Support briefed with sync-specific macros.
- [x] Upgrade path tested from the two prior versions (2026.10.2, 2026.09.4).

**Decision and owner.** GO, decided by mobile lead Tomas R. on 2026-11-09, 17:20 UTC. The
"partial" rollback mark was discussed explicitly: the accepted residual risk is a potential
repair release, whose draft plan (schema-migration-free repair that re-syncs from the
server copy) exists as ticket LK-2210 and can ship within a day. Hold points: Android
1% (24h), 5% (48h), 20% (72h, includes the first weekend), 50% (48h), 100%; iOS phased over
7 days with the same cohort criteria checked daily. Halt criteria at every stage: cohort
crash-free SLO burn page (5x/1h), any confirmed data-loss or duplication report, sync
success ratio below 99.0% for the cohort, or support macro volume above 15 tickets/hour.

**Comms plan.** Monday 17:30: decision in #mobile with the record. Wednesday 09:00: 1%
rollout starts; the in-app changelog is drafted but does not publish until 50% (users at
1-20% are effectively canaries; their release notes say "early access"). Support gets the
daily cohort dashboard link and a standing 09:00 check-in during rollout. If a halt fires:
halt the rollout within 15 minutes (pre-authorized), post in #mobile and #support within
30 minutes, and if any user-visible data issue is confirmed, an honest status-page-style
post in-app ("we paused the new sync rollout; your entries are safe on the server") within
2 hours - drafted in advance, in the record, because trust copy written during an incident
reads like it.

**Post-release review trigger.** Standing review every weekday 09:30 during rollout
(15 minutes, cohort dashboard only). Final review when 100% + 7 days: crash-free cohort
vs. the 99.7% target, sync success and conflict rates vs. baseline, cold start and battery
against the farm numbers, support macro volume trend, and the go-forward decision to retire
the sync_v2 flag (flag cleanup is scheduled, per the flag-removal rule in release.md).

**What was deferred and why.** Widget redesign (deferred to 2026.12; the sync engine
release already carries the highest-risk change and bundling more surface into the same
staged rollout multiplies every halt criterion's ambiguity). Android 9 support removal
(N-A this cycle: the farm could not reproduce the upgrade crash reported by one internal
tester; ticket LK-2233, fix scheduled for 2026.12; Android 9 is 2.1% of installs and the
old sync path remains its default, which is why this did not block). End-to-end export
encryption v2 (deferred; independent of sync). The record notes that the deferred Android 9
item is a visible known issue, on the support brief, with an owner - the difference between
a deferred item and a hidden one.


### D-04. First production release of a startup product

**Context.** Cobalt Ledger (8-person startup, expense management for freelancers) is
shipping its first production release to an invited waitlist of 300 users, Thursday
2026-10-15. Everything before this was private beta with friends-and-family data. The
product: receipt capture, categorization, and monthly export. This is the record where the
honest answer to several readiness rows is "we do not have the muscle yet" - and the
discipline is to write that down rather than inflate it. The launch gate is deliberately
narrower than a scale-up's: the checklist in
../checklists/103-production-readiness-checklist.md is the long-term standard, and the
record says which subset gates today and which subset is the 30-day plan.

**Readiness evidence.**

| Area | Mark | Evidence and honest reasoning |
| --- | --- | --- |
| Automated tests | PASS | CI 1,204: 412 unit tests, 38 integration covering the receipt-upload and export paths; 12 e2e on the core journey (upload, categorize, export, download). Coverage 71% - lower than we want, honestly noted; the gap is the error paths of the third-party OCR provider, exercised manually. |
| Performance | PASS | Load test 2026-10-10: 300 users is 12 rps at peak simulation; system holds 10x that (120 rps) with p95 at 340 ms. The honest caveat: load tests before real users are fiction with graphs; the review trigger below treats the first real-traffic week as the true test. |
| Accessibility | FAIL | The core journey passes (keyboard, contrast, screen reader on upload/export). The settings screen has two keyboard traps (date picker, tag editor) found 2026-10-12. Rationale for shipping anyway: the waitlist cohort was consulted and prefers earlier access; the traps have a documented workaround (mouse/touch); the fix is scheduled before the public launch, not "someday". Recorded as a waived FAIL with founder sign-off, per the honesty rules - it stays visible in every future record until fixed. |
| Security review | PASS | Security review CL-SEC-11 completed 2026-10-09: secrets in the manager, no PII in logs (the logging schema from ../references/observability-and-slo-depth.md, section 3.1 is followed; scrubbing is in the wrapper), TLS and headers checked, dependency scan clean. Payment data does not touch our servers (provider-hosted checkout). |
| Rollback | PASS | Deploys are immutable versioned artifacts; rollback drill 2026-10-11 restored the prior version in 6 minutes (drill log CL-DR-03). Database migrations so far are additive-only; the contract that migrations stay backward-compatible one release is written in the engineering norms doc. |
| Monitoring and alerting | PASS | One journey dashboard (the week-4 spine from ../references/observability-and-slo-depth.md, section 16.2): request rate, error ratio, p95, export success, OCR failure rate. One symptom alert (error ratio burn) page-tested with a synthetic failure 2026-10-12. This is deliberately less than the full SLO apparatus - the record states the plan: SLOs land in the 30-day window after real traffic baselines exist, because a target invented before baseline is a guess wearing a number. |
| Support readiness | N-A | There is no support function; founders answer email. Local equivalent: a shared inbox with macros drafted, and the known-issues list below. Handoff: first support-hire checklist is ticket CL-88, due when the waitlist passes 1,000. Until then, response-time expectations are set in the invite email ("we answer within a day"). |
| Legal and privacy | PASS | Privacy policy and terms reviewed by counsel 2026-10-08; data map documented (receipts are personal data; retention 12 months; deletion path implemented and tested); consent flows in place. |

**Go/no-go criteria.** Frozen 2026-10-05, adapted for a first release:

- [x] Core journey works end to end in production-like staging with real receipts.
- [x] Rollback rehearsed this cycle (R-SHP-04).
- [x] One symptom alert page-tested and linked to the runbook (R-SHP-37, 39).
- [x] Security review closed; no PII in logs (Security Gate).
- [x] Legal and privacy review complete.
- [ ] Zero known a11y failures - WAIVED for waitlist launch (founder sign-off; fix before
      public launch, tracked as CL-91).
- [x] Known-issues list written and communicated in the invite.
- [ ] Formal SLOs defined - deliberately deferred to the 30-day plan (see review trigger).

**Decision and owner.** GO, narrowed scope: launch to the first 300 waitlist invitations
only (waitlist continues at 50/week while the criteria hold), decided by founder-CTO Ines
M. on 2026-10-13, 19:00 UTC. The narrowing is the decision: the alternative was waiting for
the a11y fix and the SLO baseline, and the record states why shipping narrower wins - the
waitlist cohort asked for access, every failure mode short of a11y-trap severity has a
rehearsed mitigation, and real traffic will produce better baselines than any simulation.
The waiver is signed, dated, and re-reviewed at the next record.

**Comms plan.** Wednesday: invite emails go out in two batches (150/150) with the
known-issues list embedded, the a11y limitation stated plainly ("the settings screen needs
a mouse or touch right now; full keyboard support lands this month"), and the support
expectation. Thursday 09:00: launch note in #general with the dashboard link. No status
page yet - the tooling exists but a 300-user launch with a founder-run inbox does not need
one, and the record says so. If a rollback happens: email the affected users the same day,
honestly, with what happened and when it returns - the comms bar for a startup is
candor per user, not a status-page process.

**Post-release review trigger.** Day 3 (2026-10-18) and day 10 (2026-10-25) reviews,
scheduled now. Day-3 checks: real-traffic p95 vs. the load-test claim, error ratio, OCR
failure rate, support inbox volume and themes. Day-10 checks: the a11y fix (must be closed
before the waitlist pace increases), the SLO baseline proposal from real data (targets
drafted from observed p95 and error ratios, then reviewed per
../references/observability-and-slo-depth.md, section 15.2), and the 50/week invite pace
decision. Any confirmed data-loss report is an immediate all-hands trigger before either
date.

**What was deferred and why.** Full SLO and error-budget apparatus (needs real baselines;
ticket CL-92, day-10 review). The settings a11y traps (waived, ticket CL-91, hard date).
Multi-currency support (roadmap, not a readiness gap). Automated OCR-provider failover
(single provider today; ticket CL-93 - honest note: with 300 users, a provider outage is
annoying, not a business event; revisit at 5,000 users). Native mobile apps (web-only
launch). Each deferral carries the reasoning that distinguishes "cannot yet" from "will
never" - the startup version of the N/A discipline.

### D-05. Release after a security patch: auth token rotation

**Context.** Meridian Pay (fintech, 120 engineers) patched a session-token vulnerability:
tokens issued before the patch remained valid after password change. The fix rotates the
token hash on credential change and invalidates prior tokens, shipping Tuesday
2026-11-17, 08:00 UTC, off the normal Thursday train because the exposure window matters
(the vulnerability is disclosed in a coordinated release Friday). Security patches ride
outside the standard evidence bar by design - the security-patch express criteria below are
pre-agreed, so the expedite does not mean criteria were skipped; it means a different,
frozen, shorter list applied. Decision meeting: Monday 16:00.

**Readiness evidence.**

| Area | Mark | Evidence and honest reasoning |
| --- | --- | --- |
| Automated tests | PASS | CI 77,410 on commit b84ee21: full suite green plus 14 new tests covering every rotation path (password change, email change, MFA re-enroll, admin force-logout, token-family invalidation). The attack path itself has a regression test written from the advisory reproduction. |
| Performance | PASS (focused) | Full perf suite NOT re-run - stated plainly. Focused load test on the auth path (the only path touched): token rotation adds 8 ms p99, invalidation sweep is a single indexed delete per credential change, 10x current auth QPS holds p95 at 61 ms. Reasoning recorded: the patch touches one bounded path; the focused test covers exactly that path; the full suite runs in the Thursday train as usual. |
| Accessibility | N-A | No UI change (server-side only). Verified by diffing the client contract: zero changes; the mobile apps are unaffected and need no store release. |
| Security review | PASS | The patch is the security review: advisory reproduction confirmed fixed, token-family invalidation verified against the advisory's three attack scenarios, second reviewer from the security team signed off 2026-11-16 (MP-SEC-140). Coordination doc for the Friday disclosure is agreed with the researcher. |
| Rollback | PASS | Artifact rollback rehearsed 2026-11-16 (11 minutes, drill MP-DR-77). Schema unchanged. The one subtlety is tested: rolling back the binary does NOT resurrect invalidated tokens (invalidation is data, not code), verified in staging. |
| Monitoring and alerting | PASS | Auth error-ratio and forced-logout-volume alerts live and page-tested 2026-11-16; expected post-deploy signal is a one-time spike of invalidation events (users being logged out) - the alert thresholds were tuned with that expected spike modeled, so the patch does not page on its own intended behavior. Dashboard panel added: invalidations per minute vs. baseline. |
| Support readiness | PASS | Briefed Monday 17:30: expect "why was I logged out" tickets for ~24h; macro written; the honest support line is "we fixed a security issue and logged out affected sessions" - the macro does not speculate beyond the advisory. |
| Disclosure coordination | PASS | Researcher agreed on Friday 2026-11-20 disclosure; our changelog and the CVE reference are drafted and approved; legal reviewed the wording. The deploy must land before Friday, which is the whole reason for the expedited window. |

**Go/no-go criteria.** The pre-agreed security-patch express list, frozen months earlier as
policy (this record applies it):

- [x] The vulnerability reproduction test fails before the patch and passes after it.
- [x] Focused perf test on every touched path.
- [x] Rollback rehearsed; rollback of this specific patch verified safe.
- [x] Monitoring tuned for the patch's expected signal (no self-inflicted pages).
- [x] Security team second-signoff recorded.
- [x] Support macro and comms drafted before deploy.
- [x] Disclosure timeline protected (deploy lands with days to spare, not hours).

**Decision and owner.** GO, decided by VP Engineering Marcus T. on 2026-11-16, 17:10 UTC,
with security lead Doris A. as the required co-signer on any security-patch express record.
Deploy Tuesday 08:00 with the on-call from the auth team watching the invalidation panel
for the first hour; the Thursday train carries the full perf suite as standing follow-up.

**Comms plan.** Tuesday 07:45: heads-up in #eng and #support ("auth patch lands 08:00;
expect logout spike"). Tuesday 09:00: post-deploy note with the invalidation numbers vs.
model. Friday (disclosure day): changelog entry with the CVE, credit to the researcher per
the coordination doc, and the honest scope statement. If abnormal session behavior appears
post-deploy: incident process per ../workflows/deployment-workflows.md workflow 8, with the
disclosure timeline flagged to comms so nothing is said publicly that contradicts the CVE.

**Post-release review trigger.** Wednesday 10:00 review (this is a scheduled, short
review, not optional): invalidation volume vs. model, auth error ratio, support ticket
themes, and confirmation the full perf suite ran green in the Thursday train (the record
carries the focused-only perf decision, so the review closes that loop explicitly).
Friday post-disclosure: watch for external reproduction attempts; the researcher's
coordinated-disclosure window is monitored by security for a week.

**What was deferred and why.** Full perf suite re-run (Thursday train; reasoning recorded
above). The token-lifetime reduction proposed in review (separate change with its own
migration and UX impact - bundling it would have turned an express patch into a normal
release and missed the disclosure window; ticket MP-3405, next train). Client-side token
refresh telemetry (nice-to-have; ticket MP-3406). The record's closing note: the express
list is short but not empty, and the two N-A rows are the two rows that genuinely did not
apply - the discipline is in knowing the difference.

### D-06. Holiday code-freeze exception: campaign checkout tweak

**Context.** Solaria Home (consumer e-commerce, 60 engineers) is in its annual code
freeze from 2026-12-18 to 2027-01-05 - peak season, the 40 days that carry 35% of annual
revenue. Marketing requests a checkout tweak on 2026-12-20: changing the free-shipping
threshold banner copy and logic from 50 to 40 EUR for a last-minute campaign, effective
2026-12-22 through 2027-01-03. The request arrives with executive enthusiasm ("the CEO
asked for it") and a tight window. The freeze-exception process exists exactly for this:
the exception owner is the engineering director on duty, the criteria are pre-agreed, and
the record is written even when the answer is no - this record is the no, written with the
same care as the yeses.

**Readiness evidence.**

| Area | Mark | Evidence and honest reasoning |
| --- | --- | --- |
| Automated tests | FAIL | The change touches threshold logic used by cart, checkout, and the order-confirmation email. Only 4 of the 19 tests covering threshold behavior were updated in the 36 hours available; the request arrived without a spec (is 40 EUR pre-tax or post-tax? The request does not say; the current implementation is post-tax). |
| Performance | N-A | The change is copy plus a constant; no plausible perf impact. Local equivalent: the diff is 11 lines across two files, reviewed line by line. |
| Accessibility | PASS | Copy-only change in the banner; contrast checked against the design tokens. |
| Security | PASS | No new input surface. |
| Rollback | FAIL | The threshold is a database-backed config value, not a flag: rollback means a config change through the admin panel, which has no drill this cycle and no kill switch distinct from "edit prod config by hand during peak". The feature-freeze bar for checkout-path changes requires a flag or a drilled rollback; neither exists. |
| Monitoring and alerting | FAIL | No alert distinguishes "order rate responds to threshold" from "checkout broken"; the campaign's success metric (order volume) and the failure metric (checkout burn) are the same panel at peak granularity, and the on-call team is skeleton-staffed Dec 22 - Jan 2. The monitoring bar for a peak-season checkout change is a working burn alert plus a campaign panel; neither is built. |
| Support readiness | FAIL | Support has a macro-ready expectation only if the threshold semantics are decided (pre/post-tax is a customer-visible difference - "why did I not get free shipping at 40.50?"). No spec, no macro, and support is at reduced staff. |
| Business case | PARTIAL->FAIL | The projected uplift (marketing deck: +0.8% order volume) was not validated against margin: free shipping at 40 EUR post-tax on an average order of 44 EUR means shipping subsidy on a large fraction of orders; finance was asked for a break-even analysis 12 hours before the meeting and declined to sign it that fast. The "CEO asked" framing is recorded but does not substitute for the analysis. |

**Go/no-go criteria.** The pre-agreed freeze-exception bar (frozen in November, deliberately
harder than the normal bar because peak-season risk is asymmetric):

- [ ] Spec written, semantics decided (pre/post-tax), reviewed by finance.
- [ ] Full test coverage for threshold behavior updated and green.
- [ ] Flag or drilled rollback for the changed path.
- [ ] Burn alert plus campaign panel live.
- [ ] Support macro and staffing confirmed for the campaign window.
- [ ] Margin analysis signed by finance.
- [ ] Exception owner accepts the peak-season risk in writing.

**Decision and owner.** NO-GO, decided by engineering director (freeze owner) Elena V. on
2026-12-21, 11:00 UTC, with the CEO informed the same hour and - recorded honestly -
disagreeing initially and accepting after the margin-analysis gap was shown. The decision
is not "never"; it is "not in the freeze window under these conditions". The offer
attached to the no: if marketing delivers the spec, finance signs the margin analysis, and
the flag-based implementation (threshold as a flag with drilled rollback and a campaign
panel) is built and verified by January 4, the campaign runs January 5 - with a real
measurement window instead of a peak-season experiment. Alternatively the banner copy
alone (no logic change) can ship any time, since copy is a content deploy with none of the
logic risks; marketing declines copy-only on 2026-12-22, which the record notes as
evidence the logic change, not the banner, was the actual ask.

**Comms plan.** Same-day: decision, reasons, and the January path posted in #leadership and
#releases with the record link; marketing lead briefed with the two options above; support
told to expect nothing. The comms deliberately includes what WOULD change the answer, so
the no is a process outcome rather than a veto.

**Post-release review trigger.** The January 4 decision meeting for the revised campaign
is the trigger; additionally, the freeze-exception bar itself is reviewed in the January
engineering retro (the record flags one improvement: the bar should state a required lead
time, 5 business days, so requests like this arrive with enough runway to meet it).

**What was deferred and why.** The threshold campaign (January 5 path above, pending spec
and finance sign-off). The config-as-flag refactor for the shipping threshold (ticket SH-910,
February train - the root cause of the rollback gap). The pre/post-tax semantics decision
(with marketing and finance, ticket SH-911). Peak-season freeze exceptions remain possible
under the bar; this record shows the bar working: seven criteria, five failed, no drama -
and the company's most revenue-critical window ends without an unrehearsed change in the
checkout path.


### D-07. Dependency major-version upgrade: web framework 5 to 6

**Context.** Beacon Analytics (B2B dashboards product, 70 engineers) upgrades its web
framework from major version 5 to 6 across a 240k-line frontend and the rendering service.
The upgrade is a quarter-long effort completing with release 2026.10.8, deployed via canary
per ../workflows/deployment-workflows.md workflow 4. Framework majors bundle breaking
changes: the v6 release removed three deprecated APIs we still call, changed the hydration
model, and bumped the minimum supported browser set (dropping one legacy browser that is
0.4% of our traffic). Decision meeting: Tuesday 2026-10-06. Risk framing recorded up front:
a framework bug surfaces everywhere at once, so the canary and the browser-matrix evidence
carry most of the decision weight.

**Readiness evidence.**

| Area | Mark | Evidence and honest reasoning |
| --- | --- | --- |
| Automated tests | PARTIAL->PASS with one waivered suite | CI 63,882 on commit 5e10aa7: 3,105 unit tests green on v6, 142 of 150 e2e green. One suite (dashboard-embed-in-iframe, 8 tests) fails under v6: the hydration change breaks the third-party embed SDK's event replay. Deep-dived 2026-10-04: the embed SDK is unmaintained, the fix is a documented postMessage shim (implemented and manually verified on three customer setups), but automating the shim's test harness is two days of work that did not fit before the window. Waived by the platform lead with the shim verified manually and the suite marked skip-with-ticket; the waiver and its evidence are in the record, not in a hallway conversation. |
| Performance | PASS | Bundle size 214 KB -> 198 KB (v6 tree-shaking); hydration p75 310 ms -> 240 ms; cold render p95 1.4s -> 1.1s in the synthetic run, and 4% better p95 in the staging canary against production-shaped traffic. No regression above noise on any panel. |
| Accessibility | FAIL then PASS | The v6 hydration change initially broke focus management on route change (focus stayed on body; keyboard users lost position) - caught by the a11y regression suite added during the upgrade, fixed 2026-10-03, and the a11y suite now runs on every PR as a permanent guard. Final state verified by manual screen-reader pass on the five core screens (BA-A11Y-44). The record keeps the FAIL-then-PASS history because the suite that caught it is the durable lesson. |
| Security review | PASS | Dependency scan clean; the v6 upgrade retires two transitive deps with known advisories (verified by the scanner's before/after report). The hydration change was reviewed for the prototype-pollution class it previously allowed; the CSP is unchanged and validated. |
| Rollback | PASS | Canary rollback is automated (workflow 4 criteria, pre-agreed burn thresholds from ../references/observability-and-slo-depth.md section 7.2); artifact rollback drill 2026-10-05 (9 minutes). The database is untouched by the framework, so rollback risk is frontend-scoped. |
| Monitoring and alerting | PASS | Browser-side error telemetry (the SDK from sources/devops-repos.md, section 8 class) with version-cohort breakdown live; the embed-iframe error signature has a dedicated ticketing alert so waivered-suite failures surface as signal, not silence. |
| Browser matrix | PASS with scope note | Full matrix green on the 11 browsers we support. v6 drops one legacy browser (0.4% of traffic); those users are held back via the deployment-target config and scheduled for the EOL comms below. Honest note: held-back users will accumulate drift, capped at one quarter by policy. |
| Third-party integrations | PASS | The 9 customer-facing embed/SDK integrations tested against v6 in staging; 8 clean, 1 required the shim above (same finding as the waivered suite - one root cause, tracked once). |

**Go/no-go criteria.** Frozen 2026-09-08 (upgrade kickoff):

- [x] Unit and e2e green, with any waiver written, evidenced, and owned.
- [x] No a11y regression from the hydration model (suite + manual pass).
- [x] Performance: no metric worse than baseline beyond noise; wins documented.
- [x] Security scan clean; retired-advisory list confirmed.
- [x] Canary automated-rollback thresholds agreed and tested.
- [x] Browser matrix green or explicitly held back with comms scheduled.
- [x] Every affected third-party integration verified or shimmed.

**Decision and owner.** GO, decided by platform lead Ravi P. on 2026-10-06, 16:00 UTC.
Canary schedule: 5% (24h), 25% (48h), 100% on 2026-10-09, with the automated rollback
armed at each stage. The waivered iframe suite converts to a blocking criterion at the 25%
hold if any customer-reported embed failure appears (the manual verification covered three
setups; if the 25% stage surfaces a fourth setup shape that breaks, the shim assumption is
wrong and the rollout pauses).

**Comms plan.** Tuesday: decision in #platform with the record. Customer comms for the
legacy-browser EOL goes out Wednesday with a 60-day notice (policy cap), including the
two-browser alternatives tested. Release notes publish at 100% with the "if your embedded
dashboards misbehave" support link. Support briefed Wednesday: embed-failure macro that
collects the customer's SDK version (the shim fix is version-sensitive).

**Post-release review trigger.** Hold-point reviews at 24h and 48h (15 minutes, cohort
error panels only). Final review 2026-10-16: embed-failure tickets vs. the waiver
assumption, browser-cohort error rates, perf panels vs. the claimed wins, and the waiver
ticket (BA-4471) closure. One standing follow-up lands in the same review: the a11y
regression suite graduates from upgrade-only to every-PR (already done mid-upgrade; the
review confirms it stuck).

**What was deferred and why.** The iframe test harness automation (ticket BA-4471, due
before 25% hold - a deferred item with a deadline inside the rollout, which is the honest
way to carry a waiver). Legacy-browser support removal follow-through (comms scheduled;
held-back cohort dashboard lives until the cohort is empty). The v6 codemod cleanup of
internal deprecated-API shims (tickets BA-4472..4474, next two trains - the upgrade
shipped with the compat shims in place; removing them is a separate, reviewable effort).
The record's summary line: "The major version is done when the shims are gone, not when
the build is green."

### D-08. Launch with known P2 bugs: planner sync

**Context.** Terrapin Tasks (team productivity SaaS, 45 engineers) launches the
calendar-planner sync feature to all workspaces Tuesday 2026-09-15. The feature is
complete and loved in beta, but two P2 bugs are open and will not be fixed before the
window: (1) recurring events edited as a series occasionally show a stale copy on second
edit within the same session (workaround: refresh); (2) time zones beyond UTC+12 display
the wrong weekday label in the week header (cosmetic, no data impact). The launch question
is not "is it perfect" but "do these two defects, honestly described, change the decision"
- and the record is the place where that product judgment is made in writing, by a named
owner, rather than in a Slack thread.

**Readiness evidence.**

| Area | Mark | Evidence and honest reasoning |
| --- | --- | --- |
| Automated tests | PASS | CI 45,207: 1,660 unit, 88 integration, 42 e2e on the sync journey; the two P2s have failing-if-enabled tests that document the exact repro (TT-3304, TT-3309) - the tests are skipped-with-ticket, so the defects cannot regress further without tripping CI. |
| Performance | PASS | Sync p95 1.8s for 500-calendar workspaces in staging canary; delta-sync reduces calendar API calls 60% vs. beta, which also reduces provider rate-limit risk (the beta's 429 bursts were the one real perf scare; now bounded and monitored). |
| Accessibility | PASS | The planner views pass the platform scanners and the manual screen-reader pass (TT-A11Y-27); the sync-conflict dialog received a dedicated pass because dialogs are where keyboard focus goes to die. |
| Security review | PASS | OAuth scopes reviewed and narrowed to calendar-read/write only (TT-SEC-91); tokens stored in the secret manager; no calendar content logged (verified by the log-scrub test in CI). |
| Rollback | PASS | Feature flag `planner_sync` with staged-exposure cohorts; flag-off drill 2026-09-11 returns users to the manual-add path with no data loss (planner entries are additive; nothing is deleted by the feature). Artifact rollback drilled 2026-09-12 (7 minutes). |
| Monitoring and alerting | PASS | Sync success ratio, conflict rate, and provider-429 rate on the journey dashboard; burn alert on sync success page-tested 2026-09-12; the conflict-rate alert tickets (cause-class). A dedicated panel counts occurrences of the two P2 signatures via their error/telemetry fingerprints, so the known bugs are observed, not assumed rare. |
| Support readiness | PASS | Briefed 2026-09-12 with macros for both P2s written in plain language ("refresh shows the correct schedule - we are fixing this"), plus the honest framing for time-zone customers: cosmetic, no data impact, fix in the next release. |
| P2 severity review | PASS | Both defects reviewed against the P2 definition: no data loss, no security impact, workaround exists, frequency bounded by telemetry (P2-1: 0.9% of series edits in beta; P2-2: affects UTC+13/+14 users, 0.3% of workspaces). The review is recorded because "P2" is a claim, and this row is its evidence. |

**Go/no-go criteria.** Frozen 2026-09-08:

- [x] No P0 or P1 defects open (the actual bar; P2s are judged separately, below).
- [x] Every open P2 has: repro, telemetry fingerprint, workaround, support macro, fix train.
- [x] Rollback (flag + artifact) drilled.
- [x] Sync success burn alert live and page-tested.
- [x] Beta cohorts' sync success ratio within 0.2% of the manual path.
- [x] Provider rate-limit headroom confirmed at 3x beta peak.

**Decision and owner.** GO, decided by product manager Wes K. together with engineering
lead Sofia L. (co-owners recorded, decision authority: Wes) on 2026-09-14, 15:30 UTC.
Reasoning in the record, in full sentences: both P2s are visible, honest, and small against
the feature's value; beta cohorts show the sync path as safe; the flag gives graded
exposure; and holding the launch for a cosmetic weekday label would teach the organization
that defect-hiding - not defect-fixing - is the release skill. Launch at 25% day 1, 100%
day 3 if clean, with both P2 fixes confirmed for the 2026.09.22 patch train.

**Comms plan.** Monday: launch note drafted for in-app announcement (publishes at 100%,
not before). Support briefed with both macros. Release notes at 100% include neither bug
by name - the in-app "known issues" page carries them, because release notes are marketing
and known-issues pages are operations; the record explains the split. If either P2's
fingerprint panel shows a worse frequency than beta suggested, that is a hold-point
trigger, and the in-app announcement waits.

**Post-release review trigger.** 48-hour review (2026-09-17): P2 fingerprint counts vs.
beta rates, sync success ratio, conflict rate, support macro volume. Patch-train review
2026-09-22: both P2 fixes verified with their skipped tests re-enabled and green (the
tests come out of skip-with-ticket status, or the fix is not done - CI is the honesty
mechanism).

**What was deferred and why.** P2-1 fix (train 2026.09.22 - it is a rendering-state issue
with a clean fix; deferring to a patch train beats delaying a safe launch). P2-2 fix
(same train). Recurring-event series editing v2 (roadmap; the current edit experience with
the known bug is still better than manual re-adding, which is the user-honest bar).
Provider webhook subscription for instant sync (next quarter; polling delta-sync meets the
budget today). The record's lesson, stated for reuse: known P2s are a launch-velocity
question, answerable only when each defect carries repro, telemetry, workaround, macro,
and a fix date - five artifacts, or it is a P1 wearing a lower number.

### D-09. AI feature beta with cost caps: reply summarizer

**Context.** Postbox Mail (B2B email client, 55 engineers) launches a beta of the
AI reply summarizer: a model-generated digest of long threads, offered to workspaces on
the Pro plan. It is a beta, not GA, and the release risk profile is unusual: cost is a
first-class failure mode (per-user token spend can dwarf infrastructure costs), quality is
probabilistic (the same thread can summarize differently), and privacy review is the gate
that matters most because the feature sends user content to a model provider. The beta
cohort is 2,000 workspaces, flag `ai_summarizer`, decided Thursday 2026-08-20. The cost
and quality guardrails follow the AI-readiness items of
../checklists/103-production-readiness-checklist.md and the cost-SLI pattern in
../references/observability-and-slo-depth.md section 6.1.

**Readiness evidence.**

| Area | Mark | Evidence and honest reasoning |
| --- | --- | --- |
| Automated tests | PASS | CI 39,116: 720 unit tests on the prompt-assembly, caching, and parsing layers; 40 eval-set cases run in CI with the judge rubric (quality gate: 85% acceptable, measured 91%). The nondeterminism is handled honestly: the eval set is fixed, seeds recorded, and the judge is a second model with the rubric in the repo. |
| Performance | PASS | p95 end-to-end 4.2s for 60-message threads (budget 6s); cache hit rate 34% on repeat opens; the async streaming UX hides most latency (first token at 700 ms). Load-tested to 3x projected beta peak with the provider's rate limits confirmed in writing. |
| Accessibility | PASS | The summarizer UI is a standard panel with a text alternative; screen-reader pass done (PB-A11Y-19); the "AI-generated" labeling meets the team's transparency standard and is read correctly by assistive tech. |
| Security and privacy review | PASS | PB-SEC-78: user content goes to the model provider under the zero-retention agreement (contract clause verified by legal, not assumed); no thread content is stored in our logs (the prompt-assembly logs carry hashes and lengths only, verified by the scrub test); user opt-out is per-workspace and default-off for the beta. Data-residency: provider region pinned to the customer's region where the plan requires it. |
| Rollback | PASS | Flag `ai_summarizer` off removes the feature and stops all spend within 60 seconds (drill 2026-08-18). The cost kill switch is separate and lower-latency: a hard monthly cap per workspace enforced server-side; when hit, the feature degrades to "summarizer paused, threads open normally" - the degradation UX is built and tested, not an error. |
| Monitoring and alerting | PASS | Cost telemetry: tokens per workspace per day, cost per workspace, and the aggregate burn vs. the budget line - alerts at 80% and 100% of the daily budget envelope (thresholds from the cost-drill in ../references/observability-and-slo-depth.md section 17.3). Quality telemetry: thumbs up/down and the regen rate; the provider error/timeout rate pages if over 5% for 15 minutes. |
| Support readiness | PASS | Briefed 2026-08-19: macros for "summary is wrong" (regen + report path), "cost cap hit" (what it means, when it resets), and the honest quality framing for a beta. |
| Cost model | PASS | Unit economics measured in the 30-day pilot: mean 41 cents per active workspace per day, p99 $1.85; beta envelope $1,200/day hard-capped. Finance signed the envelope (the record includes the sign-off, after the D-06 lesson about unsigned business cases). |

**Go/no-go criteria.** Frozen 2026-08-13:

- [x] Eval-set quality at or above 85% acceptable with the rubric in the repo.
- [x] Zero-retention agreement verified by legal, contract clause on file.
- [x] Per-workspace cost cap enforced server-side, tested, with a graceful degraded UX.
- [x] Cost telemetry with budget-envelope alerts live and tested at 80%/100%.
- [x] Flag-off drill under 60 seconds.
- [x] Opt-in consent per workspace; default-off.
- [x] Support macros for the three predictable failure classes.

**Decision and owner.** GO as beta to 2,000 workspaces, decided by AI product lead Naomi
F. on 2026-08-20, 14:00 UTC, with engineering lead Bertrand C. as technical co-signer.
Exposure is staged: 500 workspaces day 1 (the pilot cohort re-invited), +1,500 on day 5 if
cost per workspace is within 1.5x of pilot and the regen rate is stable. The beta label is
honest: in-app, the feature is labeled beta; the changelog says beta; the support macros
say beta.

**Comms plan.** Thursday: beta invite emails to the first 500 (opt-in confirmation
required before activation). Day-5 staging decision is communicated to the +1,500 cohort
either way. In-app transparency: "AI-generated summary - may contain errors" label with
the report button one tap away. If the cost envelope alert fires: cap enforcement is
automatic (no human needed at 2 a.m.); the note goes to #ai-beta and affected workspaces
get the in-app "paused" state with the plain-language explanation.

**Post-release review trigger.** Weekly beta review (Tuesdays, 30 minutes) through the
beta: quality (thumbs ratio, regen rate, reported-error themes), cost (per-workspace mean
and p99 vs. pilot), provider reliability, and support themes. Beta-to-GA decision gate,
pre-agreed in this record: four consecutive weekly reviews with quality at or above 88%,
cost p99 within envelope, and support-report rate below 2% of active workspaces. Any
privacy-adjacent report (content stored, content leaked across workspaces) is an immediate
flag-off trigger, pre-authorized, no meeting required.

**What was deferred and why.** Multilingual summaries (English-only in beta; the eval set
is English - extending without an eval set is how quality regressions hide; eval-set work
is ticket PB-880). Thread search integration (roadmap; independent). Fine-tuned model
experiment (the pilot's judge scores did not justify the cost delta; revisited at GA).
The GA decision itself (gated by the criteria above, not by a date - the record states
that a date-based GA would recreate the launch-with-known-defects problem in probabilistic
form).


### D-10. Infrastructure provider migration: database host move

**Context.** Ridgeline Docs (document collaboration SaaS, 85 engineers) migrates its
primary database cluster from its current managed-host provider to a new managed-host
provider over three weekends in November 2026. The migration is not a code release: the
application is unchanged, and the risk is operational - replication, cutover DNS/time
coordination, connection limits, and the performance profile of unfamiliar hardware. Wave
1 (this record) covers the staging-and-analytics cluster plus 10% of tenant read replicas;
waves 2-3 cover the remaining replicas and the primary. The plan follows the
database-backed release discipline of ../workflows/deployment-workflows.md workflow 6
adapted to a host move: dual-run, verified consistency, cut, keep the old cluster warm.
Decision meeting: Thursday 2026-11-05.

**Readiness evidence.**

| Area | Mark | Evidence and honest reasoning |
| --- | --- | --- |
| Automated tests | PASS (adapted) | The standard suite runs green against a replica served from the NEW provider (the app cannot tell the difference, which is the point). Added: the connection-limit test (the new provider's default max connections is 40% lower; the pool configs were fixed and the fix is in the release notes for the ops runbook, not just in code). |
| Performance | PASS | Benchmark on the new provider's hardware: p95 query latency 4% better, replication lag p99 12 ms vs. 31 ms on the old host. Failover drill on the new cluster: 47 seconds to promote a replica (drill RD-DR-21, video on file). The 4% gain is recorded as observed, not as a promise to customers. |
| Accessibility | N-A | No application or UI change; verified by the unchanged client bundle hash. |
| Security review | PASS | RD-SEC-133: encryption at rest verified on the new cluster, network paths pinned to private endpoints, IAM roles mirrored, secrets rotated as part of the move (rotation is scheduled with the cutover, not before, to avoid a two-secrets window). Access audit of who can reach the new cluster: 4 humans, same as before, confirmed. |
| Rollback | PASS | The old cluster stays warm for 14 days post-wave with replication running BACK from the new primary during that window (reverse replication tested in the drill); rollback is a DNS/pool-target flip rehearsed twice (11 and 9 minutes). This is the one requirement that shaped the whole plan: the record states plainly that without tested reverse replication there is no migration, only a hope. |
| Monitoring and alerting | PARTIAL->CONDITIONAL | Existing alerts (replication lag, connection saturation, error ratios) work unchanged since they query the app's metrics. What is N-A: the new provider's own telemetry panels are built but not page-tested, and the provider's support SLA contact path is untested. Local equivalent: the runbook (../references/observability-and-slo-depth.md section 10 shape) lists the new panels with their expected values; handoff: platform on-call Viktor E. fires the test page from the new provider's alert path Friday. GO is conditional on that. |
| Support readiness | N-A | No user-visible change expected. Local equivalent: the status-page template for "database maintenance window" is drafted; support is briefed to route "service unavailable" reports to the incident channel during the window rather than triaging them as bugs. |
| Data integrity verification | PASS | The consistency checker compares row counts and checksums on 12 sampled tables across clusters every 10 minutes during dual-run (running since 2026-11-01, zero mismatches); the cutover gate is three consecutive clean checks immediately before the flip, written into the runbook as a hard precondition. |

**Go/no-go criteria.** Frozen 2026-10-28:

- [x] Dual-run with automated consistency checks, running clean for 72h before the window.
- [x] Reverse replication from new to old tested (rollback = flip, not rebuild).
- [x] Connection pools and limits configured for the new provider's profile.
- [x] Failover drill on the new cluster recorded.
- [x] Consistency gate (3 clean checks) as a hard precondition in the runbook.
- [x] Old cluster warm for 14 days with a named owner and an end date.
- [ ] New provider's alert path page-tested - open; conditional GO above.
- [x] Provider support SLA confirmed in contract, contact path in the runbook.

**Decision and owner.** GO for wave 1, conditional as stated, decided by platform lead
Yusuf A. on 2026-11-05, 15:00 UTC. Wave 1 window: Saturday 2026-11-07, 22:00-02:00 UTC.
Waves 2-3 require a fresh record each (same criteria list, updated evidence), and the
record states the standing rule: a wave does not inherit the previous wave's GO - dual-run
and consistency-clean windows are per-wave evidence. The 14-day warm-old-cluster period
for wave 1 overlaps wave 2 planning deliberately: if wave 1 must roll back, the rollback
and wave-2 reschedule do not collide on the same cluster.

**Comms plan.** Friday: maintenance-window notice to admin contacts (the honest version:
"no downtime expected; brief read-only period under 60 seconds at cutover"). Saturday
22:00: window opens with the incident channel staffed (IC: Viktor E.; runner: Yusuf A.).
At cutover: one 60-second read-only hold, then verification checklist, then the all-clear
in-channel. If any gate fails: no flip, reschedule announced same evening; a no-change
window is a success, not a failure. Sunday 10:00: results note in #eng with the
consistency-check summary.

**Post-release review trigger.** Monday 2026-11-09, 10:00: consistency-check history,
actual window duration vs. plan, connection-limit headroom observed, provider panel
page-test result, and the go/no-go input for wave 2. Day-14 review: decommission plan for
the wave-1 old cluster (the end date is in this record; warm clusters that outlive their
records become shadow infrastructure with nobody's pager attached).

**What was deferred and why.** Waves 2-3 (separate records by design). The storage-engine
upgrade available on the new provider (bundling a version upgrade into a host move is the
two-changes-one-blast-radius mistake; ticket RD-3120, one month after wave 3). The
multi-region read-replica topology (roadmap). Cost optimization of the new cluster sizing
(revisit after 30 days of real load; ticket RD-3121 - right-sizing before real traffic
repeats the pre-baseline guessing this library criticizes in D-04).

### D-11. Deprecation sunset: public API v1 shutdown

**Context.** Harbor Metrics (API-first monitoring product, 95 engineers) sunsets public
API v1 on 2027-01-31, 18 months after the deprecation notice (announced 2025-07-31 per the
published policy: 18 months notice, migration guides, and a compatibility report). API v2
shipped 2025-07; v1 traffic has declined from 41% of calls to 2.8% of calls across 310
remaining v1 keys. The decision is not whether to sunset (that was made 18 months ago and
communicated) but whether to proceed on the published date, extend, or partially extend
per-key. The record treats the sunset like a release: it has readiness evidence, criteria,
an owner, and a comms plan - because a sunset is a release whose users did not choose it.
Decision meeting: 2027-01-19.

**Readiness evidence.**

| Area | Mark | Evidence and honest reasoning |
| --- | --- | --- |
| Automated tests | PASS | CI 91,552: v2 is the maintained surface (full suite); the v1 rejection path (410 Gone with the migration-guide link in the body and the `Sunset` header already present) is tested explicitly for every v1 endpoint (34 endpoints). The test asserts the response CONTRACT of the sunset, which is what integrators experience. |
| Performance | N-A | Removing v1 reduces load. Local equivalent: the 2.8% traffic share is measured (31M calls/month), and capacity planning for v2 post-sunset is in the ops note. |
| Accessibility | N-A | API surface; no UI change. |
| Security review | PASS | The sunset reduces attack surface (old auth quirks in v1 token handling are documented in HM-SEC-161); the review confirms the rejection path does not leak account metadata and the 410 response is rate-limited like other endpoints. |
| Rollback | PARTIAL->PASS with explicit window | Un-sunset is possible: the v1 handlers are removed in the 2027-02-02 train, not on the sunset date, so re-enabling for individual keys is a config change (per-key allowlist) for up to 2 weeks post-sunset with a rehearsed flip (drill HM-DR-59, 4 minutes). After 2027-02-16, v1 code is gone and an extension means a re-release. The record treats the window as the rollback and states its expiry. |
| Monitoring and alerting | PASS | v1 traffic panel by key (top-20 keys with volume and last-seen), the 410-rejection panel, and the alert on error-ratio spikes from integrations hitting 410 (per ../references/observability-and-slo-depth.md section 13.2's cause-escalation principle: high-value keys failing loudly get pages, low-volume keys get tickets). |
| Support readiness | PASS | Support briefed quarterly through the notice period; the sunset-week macro set covers "my integration broke" (migration guide + compat report link + extension-request path), and the escalation path to the partner team is staffed the week of the sunset. |
| User migration progress | PASS with three exceptions | 310 v1 keys remain; 307 have received the 90/60/30-day targeted notices with click-through tracking; 3 keys (named in the record) are enterprise contracts whose renewals cite v1 in the contract text. Legal review: two of three are covered by the published policy; one (Acme-class contract with bespoke language) is genuinely ambiguous - the honest handling is a per-key extension for that one key, not a global delay. |

**Go/no-go criteria.** Frozen 2025-08 (at the deprecation announcement, with the sunset-day
criteria added 2026-12):

- [x] 18-month notice delivered and acknowledged (policy met; acknowledgment tracked).
- [x] Migration guide and compatibility report complete and linked from every 410.
- [x] v2 covers 100% of v1 functionality (feature parity audit HM-AUD-7, closed).
- [x] Traffic below the 5% pre-agreed proceed threshold (2.8% and falling).
- [x] Rejection path tested with the correct status, headers, and body.
- [x] Per-key extension mechanism exists and is rehearsed.
- [x] Contract-review exceptions resolved or per-key extended.

**Decision and owner.** GO on the published date, decided by API platform lead Hana S. on
2027-01-19, 16:00 UTC, with one per-key extension: the contract-ambiguous enterprise key
runs to 2027-03-31 (legal's reading of the bespoke clause; the extension is documented in
the record and in the renewal notes so the ambiguity is not inherited by the next
sunset). The other two enterprise keys proceed with the policy-compliant rejection. The
2027-02-02 train removes the v1 handlers; the per-key allowlist window closes 2027-02-16;
the record states both dates as commitments, not intentions.

**Comms plan.** T-12 days (this record's date): final email to all 310 keys with the date,
the guide link, and the extension-request path. T-7: status-page and changelog entry. T-0
(18:00): 410s begin; status page updated; support escalations monitored for 72 hours with
the partner team on call. T+1 day: blog postmortem-style note - what shipped, what the
traffic looked like, what extensions were granted and why (transparency here is the trust
mechanism for the NEXT deprecation). Integration-partner comms ran separately all quarter
by the partner team; the record links their tracker rather than duplicating it.

**Post-release review trigger.** T+72 hours: 410 volume curve vs. expectations, top
remaining keys, support escalation themes, any emergency-extension requests decided
against the pre-agreed bar (a real outage caused by the sunset, not "we never got to it").
T+30 days (2027-03-02): residual v1 traffic (expect near-zero), extension-key migration
progress, and the 410 contract test removed with the handlers (the test's removal is a
tracked item - tests for dead surfaces mislead).

**What was deferred and why.** Nothing about the sunset date - that is the point. Deferred
instead: v1 handlers code removal (2027-02-02 train, two weeks of per-key window by
design). The v3 API planning (starts after v1 code is gone; sunsetting and new-surface
design in parallel is how scope creep re-enters). The contract-language cleanup with legal
(HM-3901, next quarter - the bespoke clause that forced the per-key extension is a defect
in the contracting process, and the record routes it to its owner rather than absorbing
it). The record's reusable lesson: a sunset is decided 18 months early and re-confirmed
with evidence; the sunset-day meeting should be boring, and boring is the success metric.

### D-12. Emergency hotfix under incident: payment double-charge

**Context.** Cartwright Commerce (subscription commerce, 110 engineers). At 03:12 UTC on
Saturday 2026-08-15, support flags duplicate subscription charges: a retry bug shipped in
the 2026.08.12 release charges some customers twice when the payment provider times out
after our retry already succeeded. Monitoring confirms: 4.1% of attempted charges since
Thursday 18:00 are duplicates; ~2,300 customers affected; the burn rate on the payments
correctness SLI (../references/observability-and-slo-depth.md section 13.3) is over 200x
- the reconciliation gap alert fired at 03:19 and the incident was declared 03:22. This
record is the emergency hotfix go/no-go: written DURING the incident (04:40), under
pressure, by the incident commander - with an abbreviated but non-empty evidence bar, and
with the full review obligations attached to the next business day. The incident-response
workflow is ../workflows/deployment-workflows.md workflow 8; this record is the release
decision inside it.

**Readiness evidence.**

| Area | Mark | Evidence and honest reasoning |
| --- | --- | --- |
| Automated tests | FAIL (and that is accepted) | The hotfix branch carries the fix and two new tests; it has NOT run the full suite (running it takes 22 minutes; the fix ships in 20). The pre-agreed emergency bar requires: the new tests green on the branch (run 92,311: green), the fix reviewed by one senior engineer (reviewed 04:31, one comment applied), and the suite runs in full BEFORE the fix leaves canary. The accepted risk is written down: 22 minutes of suite time buys nothing against a money-losing bug bleeding in production. |
| Performance | N-A | The fix removes a retry; no plausible perf risk. Local equivalent: the diff is 14 lines in the retry-condition logic; the canary itself is the perf check at real traffic. |
| Accessibility | N-A | No UI change. |
| Security | N-A | No new surface; the payment path is unchanged except the retry condition; security on-call reviewed the diff in the incident channel (04:28) and approved. |
| Rollback | PASS by construction | The 2026.08.12 release is the rollback target, but the better mitigation is the kill switch: the retry path has a flag (`payment_retry_v2`); flag-off reverts to the old single-attempt behavior for NEW charges while the fix ships - done at 03:31, 9 minutes after declaration. The flag-off stopped the bleeding; the hotfix restores correct retry behavior. Both are verified in the incident timeline. |
| Monitoring | PASS | The reconciliation gap alert (the symptom) fired and guided everything; the duplicate-charge fingerprint count is the incident's live scoreboard (2,300 and counting); post-fix verification is defined NOW, before the fix: fingerprint rate returns to zero for 30 minutes AND the reconciliation SLI closes its gap within one provider batch cycle. |
| Customer remediation | PASS (planned) | The refund plan is written before the hotfix decision: automatic refunds of duplicate charges with a notification email, run as a batch job against the reconciliation output (the job is the same one the SLI uses, so every duplicate found is refunded - the SLI closing is also the refund queue emptying). Estimated refund total: $41,000. Comms approved by support lead and finance on-call at 04:15. |
| Comms readiness | PASS | Status-page draft written at 03:40, approved 04:20 (honest scope: what happened, who is affected, refunds are automatic, no action needed). Incident channel: IC Elena R., comms lead, tech lead assigned per workflow 8. |

**Go/no-go criteria.** The pre-agreed emergency bar (from the incident playbook, frozen in
calm conditions; this record applies it):

- [x] Incident declared with IC, comms, and tech lead named.
- [x] Mitigation applied first (flag-off at 03:31), hotfix second - the mitigate-before-
      diagnose rule from collestro-ship.md is why duplicates stopped 69 minutes before the
      fix even existed.
- [x] New tests for the fix green on the branch; one senior review.
- [x] Full suite green before canary promotion (standing condition, not waived).
- [x] Post-fix verification criteria defined in advance (fingerprint zero for 30 min;
      reconciliation SLI closes).
- [x] Customer remediation plan written and approved (refunds, batch job, comms).
- [x] Status page published within 30 minutes of declaration.

**Decision and owner.** GO, decided by incident commander Elena R. at 04:40 UTC, with the
authority granted by the incident declaration - the record notes that this authority
exists precisely so that a 4 a.m. decision is made by the process, not by whoever is
loudest in the channel. Deploy path: canary at 5% for 30 minutes with the fingerprint
panel as the watch, then 100%. Pre-authorized abort: any new error signature in the canary
stops the rollout; the flag-off state remains the mitigation while alternatives are
assessed. The 2026.08.12 release is quarantined from the release history analysis: the
postmortem will determine whether the retry bug class needs a systemic check (the
postmortem library's bad-deploy case is the shape).

**Comms plan.** 03:40 status page (drafted, 04:20 approved, published 04:25 - within the
30-minute bar). 04:50: refund plan note to support with the FAQ. 05:30: second status
update after the fix ships (what was fixed, refunds in progress). 06:30: support brief
with the complete picture and the "no action needed from customers" line. Individual
refund emails are automatic and templated. Monday: the changelog entry with the honest
description; no spin. The comms lead owns all of it so the IC and tech lead can hold the
technical thread - the role separation from workflow 8 is why an incident at 3 a.m. still
produces coherent public statements.

**Post-release review trigger.** The blameless postmortem is mandatory and scheduled
BEFORE the fix decision (Monday 2026-08-17, 14:00, IC Elena R. facilitating): duplicate
count final, refund completion, detection timeline (support at 03:12 vs. alert at 03:19
vs. first duplicate Thursday 18:00 - the 33-hour detection gap is the postmortem's center
of gravity), retry-logic test-gap analysis, and whether the reconciliation SLI threshold
should have fired Thursday night. The review trigger is already satisfied and dated; the
record itself is evidence exhibit A.

**What was deferred and why.** The systemic retry-pattern audit across all payment-adjacent
services (postmortem action item; deferring it to the postmortem is correct sequencing,
not avoidance). The provider timeout-handling improvement (ticket CC-5540, next train -
the root cause is OUR retry racing the provider, and the provider-side fix is
independent). The batch-refund tooling upgrade (the job that exists is sufficient;
ticket CC-5541). The record's closing line, written at 04:44: "Shipped under incident
process, not around it. The emergency bar is short, but it is not empty, and every N-A
above is a choice with a name on it."


## 3. Patterns across the twelve records

The records are teaching material; this section is the classroom discussion. Each record
gets a short commentary: what the record actually teaches, where the decision most plausibly
goes wrong if copied carelessly, the counterfactual (what the wrong call looks like), and the
rules the record leans on. Read a record, then its commentary; the pairing is the lesson.

The summary table first, because the shape of the set is itself the lesson: two NO-GOs, two
conditional GOs, one launch with accepted-and-documented failures, one emergency record, and
six GOs whose conditionality lives in different places.

| Record | Decision type | The load-bearing row | The rule most leaned on |
| --- | --- | --- | --- |
| D-01 | Conditional GO | Monitoring page-test handoff | R-SHP-39 (runbook and page-test) |
| D-02 | NO-GO | Performance estimate vs. measurement | R-SHP-07 (measured, not assumed) |
| D-03 | GO with hold points | Rollback partial -> halt criteria | R-SHP-23 (canary halt criteria) |
| D-04 | GO, narrowed scope | Accessibility FAIL waived openly | R-SHP-NA (honest marking) |
| D-05 | GO, express path | Focused perf scope, stated plainly | Security express criteria |
| D-06 | NO-GO | Business case unsigned under pressure | Freeze-exception bar |
| D-07 | GO via canary | Waivered test suite with a deadline | R-SHP-04 + waiver discipline |
| D-08 | GO with known P2s | Defect severity review as evidence | R-SHP-02 (criteria fixed) + severity review |
| D-09 | GO as beta | Cost caps as first-class rollback | Cost SLI + kill-switch rules |
| D-10 | GO, wave 1 | Reverse replication = rollback | R-SHP-04 (rollback rehearsed) |
| D-11 | GO on schedule | Contract exception handled per-key | Policy and communication rules |
| D-12 | GO under incident | Mitigation-before-fix sequencing | R-SHP-45..52 (incident rules) |

### 3.1 D-01 commentary: conditionality is a mechanism, not a compromise

What it teaches: a conditional GO works only when the condition has four properties - a
specific verification (the synthetic page-test), a specific verifier (Dana K.), a deadline
(Monday 18:00), and an automatic consequence (failure converts the GO to a NO-GO without a
second meeting). The last property is the one teams skip, and skipping it turns "conditional
GO" into "we will check it later, probably". The record's conditional conversion clause is
one sentence long; write yours the same way.

Where copying it goes wrong: teams copy the flag rollout schedule (5 -> 25 -> 50 -> 100) and
the hold-point percentages but not the hold-point criteria. Percentages without criteria are
a calendar, not a control. The hold-point criteria here (burn rate under 1x, success ratio
within 0.3% of baseline) are what make each pause a decision.

The counterfactual: the same launch with "monitoring: PASS" written generously - the page-test
skipped, the first real page arriving during the 50% stage, discovered by an on-call who had
never seen the runbook. The incident library's bad-deploy case is that story told backward.

Rules leaned on: R-SHP-11 (checks before main), R-SHP-06 (support briefed with
macros), R-SHP-39 (alerts linked to runbooks and page-tested), and the flag mechanics of
../references/release.md section 2 - which is also where the flag-removal obligation lives
(the post-release review explicitly schedules flag cleanup; a flag without a removal ticket
is technical debt with a pager).

### 3.2 D-02 commentary: the NO-GO that pays for itself

What it teaches: three of eight criteria failed, and every one was cheap to fix given two
weeks - measured throughput, a guarded abort, a heartbeat metric, one four-minute query run
in the meeting. The record demonstrates the central economic claim of the whole library: a
NO-GO costs a calendar slot; the alternative costs an orders-table lock during business
hours. The postmortem library's migration-locks case is the same company shape without the
record - read them side by side and the record's ROI is obvious.

Where copying it goes wrong: the tempting edit is to soften the performance FAIL ("the
extrapolation is probably conservative"). The record resists this by quoting the arithmetic
that killed the estimate - 11-second measured batches against a 90-minute window claim - and
by keeping the sentence in the record: "Estimates are measurements we have not done yet."
If your record has a FAIL row, your record needs that sentence's equivalent somewhere in it.

The counterfactual: the meeting that says "we have the window reserved, let's start and see"
- which is how a backfill becomes a lock becomes a five-hour incident with a Monday-morning
postmortem about why the on-call could not abort. The guarded abort script the record
demands is exactly the pre-authorized abort that was missing in that incident.

Rules leaned on: R-SHP-02 (criteria fixed before the window), the one-schema-change-per-release rule
from ../references/release.md section 3, and R-SHP-NA's discipline of naming what would have
to be true for the answer to change (the record's reschedule list is that, itemized).

### 3.3 D-03 commentary: staged rollout is a decision repeated, not a decision made once

What it teaches: the GO here covers stage 1 only; every later stage is a fresh decision with
fresh evidence (cohort crash-free SLO, sync success ratio, support volume). The record makes
this explicit by giving halt criteria that are observable per stage, and by pairing the
crash-free cohort SLO (from ../references/observability-and-slo-depth.md section 6.4, SLO 4)
with the automated halt page. Mobile adds a structural constraint worth quoting: true binary
rollback goes through store review, so the practical rollback is halt-plus-kill-switch, and
the record treats the residual risk (a repair release) as a named, planned artifact rather
than a hope.

Where copying it goes wrong: treating the store's phased release as your staged rollout. The
iOS phased release controls exposure but not your halt criteria - you still need the cohort
dashboard and the daily check-in. The record runs both platforms on the same criteria
precisely so that the differing mechanics do not produce differing standards.

The counterfactual: the sync bug that corrupts entries at the 50% stage and is discovered by
app-store reviews two days later. The record's in-app trust copy, drafted in advance, exists
because post-hoc incident copy written by a stressed founder reads like it was written by a
stressed founder at 2 a.m.

Rules leaned on: R-SHP-23 (staged rollout with halt criteria), the per-cohort SLO design,
and the known-issue honesty of the deferred Android 9 item - visible, owned, dated.

### 3.4 D-04 commentary: narrow the scope, not the honesty

What it teaches: a first release with an eight-person company cannot meet a scale-up's
evidence bar, and pretending otherwise produces fake rows. The record's move is to keep the
row format identical, mark honestly (one FAIL waived with founder sign-off, one N-A with a
handoff), and narrow the blast radius instead of the record (300 invited users, 50/week
pace). The waiver stays visible in every future record until closed - which is what makes it
a waiver rather than an erasure.

Where copying it goes wrong: copying the narrowing without the day-3 and day-10 review
triggers. The record's claim "real traffic is the true perf test" is only honest if someone
is actually scheduled to compare real traffic against the load-test claim; those reviews are
the mechanism. The other common corruption is the waiver without a date - "we'll fix it
soon" - which is how a11y debt becomes permanent debt with good intentions attached.

The counterfactual: the investor-demo launch with all-green rows, followed by the first real
support tickets revealing that the settings screen is unusable from a keyboard and nobody
had said so. The record's public-facing honesty (the invite email names the limitation) is
the customer-trust version of R-SHP-NA.

Rules leaned on: R-SHP-NA (the row discipline), R-SHP-37/39 (minimum viable monitoring:
one dashboard, one page-tested alert), and the SLO-baseline deferral logic from
../references/observability-and-slo-depth.md section 16.2 - targets need baselines, and
baselines need real traffic.

### 3.5 D-05 commentary: an express lane is a different road, not the same road with no rails

What it teaches: the security-patch express path works because the express criteria were
frozen months earlier, when nobody knew what the patch would be. The record does not show
criteria being invented under pressure; it shows a policy being applied. The two N-A rows
(server-side only: no UI, no mobile release) are the test of the discipline - the honest
answer to "did you check accessibility?" for a server-side auth patch is "not applicable,
and here is the diff that proves the client contract is unchanged."

Where copying it goes wrong: letting the express lane expand. The record's scoped perf
decision (focused test only, full suite in the Thursday train) is defensible exactly once -
for a bounded, single-path change with a scheduled full-suite follow-up. If the express
path starts carrying multi-service changes, it is no longer an express lane; it is the road
with no rails, and the record's "the patch touches one bounded path" sentence is the gate
that stops that drift.

The counterfactual: the patch that ships at 08:00 Tuesday and pages all day because the
monitoring was not tuned for the patch's own expected signal - users being logged out. The
row "alert thresholds tuned with the expected spike modeled" is obscure-looking and is the
one that prevents the patch from generating its own incident.

Rules leaned on: the security express criteria policy, R-SHP-04 (rollback rehearsed, with
the subtlety that rolling back this patch does not resurrect invalidated tokens), and the
disclosure-coordination row, which is why the window exists at all.

### 3.6 D-06 commentary: the no that protects the freeze, the revenue, and the relationship

What it teaches: a freeze exception is a release with a colder audience and a shorter
runway, so the exception bar is the normal bar made harder, not easier. The record shows
the bar doing three jobs at once: protecting the revenue-critical window (no unrehearsed
checkout changes at peak), protecting the decision's legitimacy (criteria pre-agreed in
November, so December's enthusiasm meets December's rules), and protecting the relationship
with the requester (the no comes with a concrete January path and a copy-only alternative,
so it is a scheduling answer, not a veto).

Where copying it goes wrong: writing the record after saying yes to the CEO. The record's
quiet power is timing - the decision meeting happens BEFORE anything ships, with the
criteria visible on the first page. The second corruption is treating "the CEO asked" as
evidence; the record files it under context, not under the business-case row, and the
business-case row fails on its own merits (unsigned margin analysis). That separation is
what lets the CEO accept the no without humiliation: the process failed the request, not
the person.

The counterfactual: the threshold change shipped at peak, post-tax semantics wrong for
half the affected orders, support discovering the ambiguity from angry tickets, and no
drilled rollback during the week with the thinnest on-call coverage. The freeze bar's five
failed criteria each map to one line of that incident.

Rules leaned on: the freeze-exception policy (criteria harder than normal), R-SHP-58
(communication rules - the same-day, reasoned comms), and the business-case evidence
standard the D-06 finance row and the D-09 signed envelope demonstrate from opposite
sides: one unsigned and fatal, one signed and load-bearing.

### 3.7 D-07 commentary: waivers with deadlines are the only honest waivers

What it teaches: the waivered iframe suite is carried three ways at once - manually
verified today (evidence), automated within the rollout (ticket BA-4471, due before the
25% hold), and escalated to a blocking criterion if reality disagrees (any customer embed
failure pauses the rollout). A waiver is not "we decided it is fine"; it is "here is the
evidence, here is the deadline, here is the tripwire." The record also shows the upgrade's
durable byproduct: the a11y regression suite that caught the hydration bug graduates to
every-PR, which is how an upgrade pays rent after it ships.

Where copying it goes wrong: copying the waiver without the tripwire. The uncheckable
version is "we tested the embeds by hand, ship it" - which survives until the one customer
setup shape nobody owns hits production. The record's 25%-hold escalation clause converts
that scenario from a support fire into a planned pause.

The counterfactual: the framework upgrade that rolls to 100% on a green build and spends
two weeks discovering, customer by customer, which unmaintained SDKs break under the new
hydration model. The browser-matrix row (hold-back cohort, capped drift, scheduled EOL
comms) is the second half of the same lesson: every compatibility decision needs an owner
and an end date, because held-back users drift.

Rules leaned on: R-SHP-04 (rollback rehearsed), workflow 4's automated canary rollback
with the burn thresholds from ../references/observability-and-slo-depth.md section 7.2,
and the a11y verification kept honest by a regression suite rather than an opinion.

### 3.8 D-08 commentary: shipping with known defects is a measurement problem

What it teaches: "no P0 or P1" is a criterion; "no bugs" is not. The record's five-artifact
rule for each known P2 (repro, telemetry fingerprint, workaround, support macro, fix train)
converts a judgment call into a checklist - and the fingerprint panel converts the P2s from
anecdotes into observed rates, so the post-launch review compares measured reality against
beta rates rather than vibes against hope.

Where copying it goes wrong: the severity inflation check. The record's closing line - five
artifacts or it is a P1 wearing a lower number - is the guard against the organizational
failure where teams re-label blocking bugs as P2 to make a launch date. The test suite
enforces the same honesty mechanically: the P2s' tests are skipped-with-ticket, so a
regression trips CI and a "fixed" claim requires re-enabling the tests and passing them.

The counterfactual: the launch where the two P2s exist in a spreadsheet, support discovers
their real frequency exceeds beta by 10x, and nobody can say whether that is a spike or the
new normal - because no fingerprint panel was built. Monitoring the known defects is what
makes "known" a measured quantity instead of a mood.

Rules leaned on: R-SHP-02 (criteria before evidence), the severity definitions in the
team's own defect policy (the record's P2 row is that policy applied), and the flag-based
graded exposure of ../references/release.md section 2.

### 3.9 D-09 commentary: cost is a failure mode, so cost gets criteria

What it teaches: for AI features, the decision record's biggest change is not the quality
row - it is that cost and privacy get the same evidence treatment as tests and rollback.
The record's cost kill switch (per-workspace cap enforced server-side, graceful degraded
UX, tested) is the cost equivalent of a rollback drill, and the budget-envelope alerts
(80%/100%) are threshold-style cause alerts by design: spend caps are binary, so the
burn-rate machinery is unnecessary; the caps ARE the policy.

Where copying it goes wrong: the eval set. The record's quality claim rests on a fixed,
versioned eval set with a recorded rubric - "it feels good in demos" is the failure this
row prevents. The second trap is the zero-retention assumption: the record says the
contract clause was verified by legal, not assumed from the provider's marketing page. In
this library, "we read the contract" is the evidence; "the provider says zero-retention"
is a claim.

The counterfactual: the beta that costs 6x the envelope in week one because a customer
with 40,000 threads ran summaries on everything, discovered by the invoice rather than by
telemetry - and the GA decision made on a date rather than on the four-week quality-and-cost
gate. The record's GA gate (four consecutive green weekly reviews) exists so that "beta"
cannot silently become "GA" by inertia.

Rules leaned on: the AI-readiness items of ../checklists/103-production-readiness-checklist.md,
the cost-SLI pattern of ../references/observability-and-slo-depth.md section 6.1, and the
cost-drill threshold logic of section 17.3.

### 3.10 D-10 commentary: for infrastructure, rollback is the plan and everything else is the schedule

What it teaches: the record's load-bearing row is reverse replication - tested, drilled,
with the explicit sentence that without it there is no migration, only a hope. Every other
row (consistency gate, warm old cluster, connection-pool fixes, page-tested provider
panels) serves the rollback or the verification of it. The per-wave record rule (a wave
does not inherit the previous wave's GO) keeps the evidence honest as the blast radius
grows toward the primary.

Where copying it goes wrong: the dual-run without the consistency checker, or a checker
that samples nothing (row counts only, on tables where counts can match while rows differ).
The record's checker samples checksums on 12 tables every 10 minutes for 72 hours before
the window and gates the cutover on three consecutive clean checks - a precondition
written into the runbook, so the gate is executed by the process, not remembered by a
person at 23:00 on a Saturday.

The counterfactual: the cutover that goes fine, followed by the discovery on Tuesday that
the new provider's connection limit throttles the batch jobs - the row that exists because
the ops runbook lists the pool fix as a release note, not a tribal memory. The 14-day warm
window with a named owner and an end date is the third half of the lesson: migration
cleanup that has no date becomes permanent shadow infrastructure.

Rules leaned on: R-SHP-04 (rollback rehearsed) in its strongest form, workflow 6's
database-backed release discipline, and the runbook shape of
../references/observability-and-slo-depth.md section 10.

### 3.11 D-11 commentary: a sunset is a release your users did not choose

What it teaches: the record treats the sunset with release discipline because the trust
mechanics are identical - and harder, since consent is absent. Three moves stand out: the
rollback is time-boxed and rehearsed (per-key allowlist for two weeks, then the code is
gone); the contract exception is handled per-key with legal's reading documented, rather
than as a global delay that moves the goalposts for everyone; and the T+1-day public note
about what shipped and why is the trust investment for the NEXT deprecation.

Where copying it goes wrong: the date-only drift - "traffic is 2.8%, close enough" cuts
both ways; the pre-agreed 5% proceed threshold was set 18 months earlier precisely so the
sunset-day meeting could be boring. The second trap is the silent rejection path: a 410
with no migration link converts every affected integration into a support ticket; the
record tests the rejection contract (status, headers, body) because that contract is what
integrators actually experience.

The counterfactual: the sunset pushed six times for enterprise voices until the policy
means nothing, then executed abruptly for everyone at once when the platform team runs out
of patience. The per-key mechanism plus the published policy is what prevents both
extremes.

Rules leaned on: the communication rules R-SHP-58..60, the rejection-contract test
discipline (the API equivalent of R-SHP-11's pre-merge checks), and the cause-escalation principle from
../references/observability-and-slo-depth.md section 13.2 for the key-level alerting.

### 3.12 D-12 commentary: the emergency bar is short, but it is not empty

What it teaches: emergency decisions are where skipping process is most tempting and most
expensive, so the playbook freezes an abbreviated bar in calm conditions: mitigation
first, new tests green, one senior review, full suite before canary promotion, verification
criteria defined before the fix, remediation plan approved, status page in 30 minutes.
The record is written at 04:40, during the incident, and reads calm because the structure
does the calming.

Where copying it goes wrong: two places. First, the sequencing - the record's flag-off at
03:31 stopped the bleeding 69 minutes before the fix existed; the hotfix that tries to fix
and ship in one move, with no interim mitigation, is how a 2 a.m. fix becomes a 6 a.m.
second incident. Second, the postmortem trigger: the record schedules the blameless
review BEFORE deciding, so the emergency cannot quietly end with "everyone was tired, let's
move on." The 33-hour detection gap (first duplicate Thursday 18:00, support at 03:12
Saturday) is flagged in the record as the postmortem's center of gravity - the decision
record already pointing at its own follow-up.

The counterfactual: the 4 a.m. fix shipped by the engineer closest to the code, with a
full-suite skip that never gets revisited, refunds improvised from a spreadsheet, and a
status page written Friday. Every row of the emergency bar exists because some version of
that counterfactual happened to some team.

Rules leaned on: R-SHP-45..52 (incident response), the mitigate-before-diagnose standard
from collestro-ship.md, the reconciliation SLI from
../references/observability-and-slo-depth.md section 13.3 (which is what turned "support
sees duplicates" into a measured burn), and the blameless postmortem obligations of
../workflows/deployment-workflows.md workflow 9.

## 4. Writing your own record: the annotated template

This section is the blank record, annotated with the writing guidance the twelve records
imply. Copy it, delete the guidance, fill the record. The guidance lines start with the
comment marker; everything after is the template.

```text
# Go/No-Go Record: <short, specific title - "one-click checkout launch", not "release">

## Context
// What is being released, to whom, and why now - in five to eight sentences.
// Include: the scope (what is in, what is explicitly out), the release window,
// the exposure mechanism (flag, staged rollout, GA), and any pressure that exists
// (season, contract date, marketing campaign). Naming the pressure is the point:
// it cannot influence the decision if it is not on the table.
// End with the decision meeting date and the release date.

## Readiness evidence
// One row per readiness area. The mandatory six: automated tests, performance,
// accessibility, security, rollback, monitoring and alerting. Add scenario rows
// freely (support readiness, provider capacity, legal, cost model, store review).
// Every row: a mark (PASS / FAIL / N-A), the artifact pointer, and the reasoning.
// The reasoning is where honesty lives. A PASS with no artifact is a claim.
// A FAIL must say what happens next: blocker, waiver (with owner and date),
// or deferral (with ticket). An N-A must say why it cannot be verified, what was
// checked instead, and who verifies it at handoff (the R-SHP-NA three parts).

## Go/no-go criteria
// The frozen list, with the freeze date stated. Each criterion gets a checkbox
// filled AFTER the meeting: met / not met / waived. If a criterion is waived,
// the waiver owner signs it in the record. The criteria list is short: six to
// nine items, each verifiable, each traceable to a rule or a policy. If you
// cannot verify a criterion in this cycle, it is not a criterion; it is a wish.

## Decision and owner
// GO / CONDITIONAL GO / NO-GO. One named owner (a person, not a group).
// Date and time. If conditional: the condition, the verifier, the deadline,
// and the automatic consequence of the condition failing. If staged: the stage
// schedule AND the hold-point criteria (numbers, not vibes). If a NO-GO: the
// reschedule conditions as an itemized list - a no without a path to yes is
// just a stall.

## Comms plan
// Who is told what, when, by whom. Internal first (the decision itself), then
// support (macros and known issues), then users (in-app, changelog, status
// page - and the criteria for each level). Draft the failure-version comms now:
// the rollback note and the honest user-facing sentence are easier to write
// calmly, and pre-writing them is what makes the calm version possible later.

## Post-release review trigger
// The scheduled review date AND the early triggers (numbers: burn rates, error
// ratios, ticket volumes). State what the review checks and what it decides
// (proceed / hold / rollback / flag cleanup). If a waiver exists with a deadline,
// its closure is on this agenda.

## What was deferred and why
// Every non-blocker FAIL and every N-A, as a ticket with an owner and a date,
// plus one honest sentence of why shipping anyway was reasonable. The "why"
// sentences are what reviewers of the NEXT record will read; write them for
// that reader, not for this meeting.
```

Three writing rules that raise record quality more than any template detail:

1. **Numbers over adjectives.** "Fast enough" is not evidence; "p99 210 ms against a
   250 ms budget" is. Where a number exists, the record carries the number and the budget
   it is measured against.
2. **Sentences over status words.** The mark column is narrow (PASS/FAIL/N-A); the
   reasoning column is where the decision actually lives. A record of bare marks is a
   scoreboard for people who were not there; the sentences are for the person who has to
   defend the decision in three months.
3. **The counterfactual test.** For each PASS, ask: if this had not been done, what would
   have gone wrong, and when? If nothing, the row is not load-bearing - keep it anyway
   (consistency has value), but know which rows the decision actually stands on. The
   summary table in section 3 names each record's load-bearing row for exactly this reason.

## 5. Running the decision meeting

The record is written before, during, and after a meeting that should be short. This
section is the facilitation guide: the agenda, the roles, and the ways meetings of this
kind go wrong.

### 5.1 The agenda (30 minutes for most records)

```text
1. (3 min)  Owner reads the decision to be made and the frozen criteria.
            Nobody discusses evidence yet; the criteria are the frame.
2. (12 min) Evidence rows, exceptions only: rows that are PASS with surprises,
            FAIL, or N-A get the airtime. Rows that are clean PASS get read,
            not discussed. The load-bearing rows get challenged: "what makes
            this true? where is the artifact?"
3. (8 min)  The decision: owner states it, conditions and hold-point criteria
            are read aloud and written into the record, dissent is recorded
            IN the record (one sentence per dissenter, no negotiation).
4. (5 min)  Comms and review triggers confirmed; owners of every deferred
            item named and dates agreed.
5. (2 min)  Owner confirms the record will be posted (channel, time) and
            what happens automatically if a condition fails.
```

The 30-minute discipline has a hidden benefit: a meeting this short cannot re-litigate the
criteria, because the criteria were frozen before the evidence existed - and any proposal to
change a criterion mid-meeting is itself a red flag worth recording ("criteria moved in the
meeting: who moved it, and why" is a retro finding).

### 5.2 Roles

| Role | Job in the meeting |
| --- | --- |
| Decision owner | States the decision and owns it afterward; speaks last |
| Evidence presenter | Reads exception rows; answers "show me" with the artifact, not a summary |
| Dissent recorder | Writes one-sentence dissents into the record verbatim |
| Process observer | Flags criteria changes, scope creep, and pressure re-entering the room |
| Consulted experts | Answer questions when asked; they do not own the decision |

The process observer is the role small teams skip and the one that catches the D-06 class
of failure - the meeting where pressure re-enters wearing a title. If you have two people
total, the owner is also the observer, and the record's honesty becomes their job after
the meeting as well as before it.

### 5.3 How these meetings fail

| Failure mode | What it looks like | The correction |
| --- | --- | --- |
| Criteria written after evidence | The criteria conveniently match what passed | Freeze the criteria at planning; state the freeze date in the record |
| Decision by mood | "I feel good about this one" replaces an evidence row | The owner must point to rows, or defer |
| Silent N-A inflation | Rows marked PASS that nobody can produce artifacts for | Ask "show me" for every load-bearing row (5.1, step 2) |
| Waiver without a date | "We'll fix it right after launch" with no ticket | Every waiver gets owner + date + review agenda line |
| Committee ownership | "The team decided" - and nobody can say who | One named owner; consultation is not ownership |
| Pressure re-entry | The season, the contract, the executive re-enter as arguments | They were named in Context precisely so they cannot be new information now |
| The meeting that ends with "we'll decide tomorrow" | No decision recorded; the release happens by default | The record is written in the meeting; a NO-GO default is the safe fallback |
| Post-hoc rationalization | The record written after the release to justify it | The record is dated, linked from the release channel, and posted before the window opens |

The last failure mode deserves one more sentence: the value of the record decays with the
square of the delay between the decision and the writing. A record written in the meeting
is evidence; the same sentences written three weeks later are memoir.

## 6. Common failure modes of decision records, cataloged

The twelve records were built to show the process working; this section catalogs the ways
it fails, with the record-level symptom, the root cause, and the correction. It is the
anti-pattern catalog for the decision library, in the same spirit as the anti-pattern
catalogs elsewhere in the skill.

| # | Failure mode | Record symptom | Root cause | Correction |
| --- | --- | --- | --- | --- |
| 1 | The green-wall record | Every row PASS, no reasoning sentences, no artifact pointers | The record was written to be skimmed, not to be evidence | Enforce the R-SHP-NA reading: no artifact, no PASS |
| 2 | The memoir | Dated after the release; tense shifts to past; no dissent | Post-hoc rationalization | Post the record before the window opens; the channel timestamp is the proof |
| 3 | The moving criteria | Criteria list differs from the planning doc; waivers unnamed | Criteria re-frozen mid-meeting to match evidence | Freeze date stated; any change is a retro finding |
| 4 | The orphan waiver | FAIL rows with "accepted" and no owner or date | Waivers treated as closure | Owner + date + review agenda line, or it is a blocker |
| 5 | The invisible N-A | Missing rows entirely (usually a11y, sometimes security) | Teams skip rows they cannot pass | The mandatory six rows exist in every record; absence is the loudest lie |
| 6 | The criteria-free hold | Staged rollout schedule with no hold-point criteria | Schedule copied from another release | Hold points are decisions; each needs numbers |
| 7 | The conditional GO with no condition mechanism | "GO once monitoring is ready" - and it never is | Condition lacks verifier, deadline, and automatic consequence | The D-01 pattern: verification, verifier, deadline, auto-conversion |
| 8 | The scope-creep release | "While we are here" rows in the evidence table | Unrelated changes riding a release | One risk class per release; the D-02 marker-column removal is the example |
| 9 | The ownerless emergency | Hotfix shipped with no record at all | "There was no time" | The D-12 pattern: the emergency bar is short but written, and the postmortem trigger is pre-scheduled |
| 10 | The unreviewed record | Review trigger stated, review never happened | Reviews are scheduled in prose, not in calendars | The trigger section ends with the calendar invite, or it does not exist |
| 11 | The deferred-forever list | Same deferral appears in three records | Deferrals without tickets or trains | Ticket + owner + train, or strike the item honestly |
| 12 | The duplicated record | Half a copy of another team's record with stale numbers | Copy-paste as process | Copy the shape (section 4), never the content |

Failure modes 1, 5, and 9 are the ones agents and automated sessions reproduce most often,
and they are exactly what R-SHP-NA in [rules/release-rule-catalog.md](../rules/release-rule-catalog.md)
section 9 was written to stop: an overclaimed green wall is worse than no record, because
downstream humans treat it as evidence. The same standard applied to a team's own records
is what failures 1, 5, and 12 have in common - honesty is a property of the process, not of
the outcome.

## 7. The N/A honesty drill

A short exercise for a team adopting this library. It takes 45 minutes, works for two to
eight people, and produces a reusable artifact: your team's honest-N-A patterns.

1. (10 min) Each person reads D-04 (first startup release) and D-09 (AI beta) silently and
   lists every N-A row and what makes it honest or would make it dishonest.
2. (15 min) Compare lists. The honest markers that should emerge: the reason the
   verification cannot happen, the local equivalent that WAS checked, the named handoff
   owner, and the date. Anything less than all four is the dishonest version.
3. (10 min) Each person names the row their own last release would have faked or omitted.
   No blame; the point is to know your team's missing rows in advance. Common answers:
   accessibility ("we ran the scanner, which is not a pass"), rollback ("the script exists,
   which is not a drill"), monitoring ("the dashboard exists, which is not a page-test").
4. (10 min) Write the team's standard handoff sentence for each of those rows, so the next
   record starts from the honest version instead of improvising it.

The drill's output is three to five sentences and a habit. Teams that run it once tend to
produce records where the N-A rows are the most useful rows in the document - because an
honest N-A is a work list, and a fake PASS is a trap.

## 8. Cross-references and index

### 8.1 Where each topic continues elsewhere in the skill

| Topic from the records | Continues in |
| --- | --- |
| Flag patterns, kill switches, flag removal discipline | [../references/release.md](../references/release.md), section 2 |
| Expand/contract migrations and the one-change rule | [../references/release.md](../references/release.md), section 3 |
| Rollback decision tree behind every rollback row | [../references/release.md](../references/release.md), section 1 |
| Staged rollout and canary mechanics with automated rollback | [../workflows/deployment-workflows.md](../workflows/deployment-workflows.md), workflows 3-4 |
| Database-backed release coordination (host moves, dual-run) | [../workflows/deployment-workflows.md](../workflows/deployment-workflows.md), workflow 6 |
| Incident first hour and the postmortem workflow | [../workflows/deployment-workflows.md](../workflows/deployment-workflows.md), workflows 8-9 |
| Blameless postmortem template the D-12 trigger points to | [../workflows/deployment-workflows.md](../workflows/deployment-workflows.md), workflow 9 |
| Readiness rules R-SHP-01..10 (criteria, evidence, support, comms) | [../rules/release-rule-catalog.md](../rules/release-rule-catalog.md), section 1 |
| Rollback, monitoring, incident, and comms rules | [../rules/release-rule-catalog.md](../rules/release-rule-catalog.md), sections 4-8 |
| The N/A honesty standard and agent-session handoff format | [../rules/release-rule-catalog.md](../rules/release-rule-catalog.md), section 9 |
| SLO design, burn rates, and the error budget policy behind hold points | [../references/observability-and-slo-depth.md](../references/observability-and-slo-depth.md), sections 6-7 |
| Journey dashboards and the three-second test | [../references/observability-and-slo-depth.md](../references/observability-and-slo-depth.md), sections 8 and 14 |
| Runbook shape behind every monitoring handoff | [../references/observability-and-slo-depth.md](../references/observability-and-slo-depth.md), section 10 |
| Cost telemetry, caps, and the quarterly cost review | [../references/observability-and-slo-depth.md](../references/observability-and-slo-depth.md), section 11 |
| Dead letter queues and replay tooling (D-02's backfill sibling) | [../references/production-readiness-controls-part-02.md](../references/production-readiness-controls-part-02.md) (PR-025) |
| Kill switches as the emergency mitigation layer | [../references/production-readiness-controls-part-04.md](../references/production-readiness-controls-part-04.md) (PR-044) |
| Load testing that produces the perf numbers in the evidence rows | [../references/production-readiness-controls-part-01.md](../references/production-readiness-controls-part-01.md) (PR-018) |
| Structured logs and correlation IDs referenced by telemetry rows | [../references/production-readiness-controls-part-03.md](../references/production-readiness-controls-part-03.md) (PR-035) |
| The full pre-launch sweep the evidence rows summarize | [../checklists/103-production-readiness-checklist.md](../checklists/103-production-readiness-checklist.md) |
| AI-readiness checklist items behind D-09 | [../checklists/103-production-readiness-checklist.md](../checklists/103-production-readiness-checklist.md), AI section |
| Incidents that decision records are designed to prevent | [incident-postmortem-library.md](incident-postmortem-library.md) |
| Quick go/no-go checklist content (Q01) | [../faq/ship-faq.md](../faq/ship-faq.md), section 1 |

### 8.2 The records at a glance

| Record | Domain | Decision | Teachable core |
| --- | --- | --- | --- |
| D-01 | Web feature launch | Conditional GO at 5% | Condition with verifier, deadline, auto-conversion |
| D-02 | Schema migration | NO-GO, rescheduled | Measured evidence beats reserved windows |
| D-03 | Mobile staged rollout | GO with hold points | Stage = fresh decision; halt criteria per cohort |
| D-04 | Startup first release | GO, narrowed scope | Narrow the blast radius, not the honesty |
| D-05 | Security patch | GO via express bar | Frozen express criteria, applied not invented |
| D-06 | Freeze exception | NO-GO | The bar is harder at peak; a no with a path to yes |
| D-07 | Dependency major | GO via canary | Waivers with deadlines and tripwires |
| D-08 | Launch with P2s | GO | Five artifacts per known defect, or it is a P1 |
| D-09 | AI beta | GO as beta | Cost and privacy as first-class criteria |
| D-10 | Provider migration | GO, wave 1 | Reverse replication is the rollback |
| D-11 | Deprecation sunset | GO on schedule | Per-key exception; boring is the success metric |
| D-12 | Emergency hotfix | GO under incident | Short bar, written at 04:40, calm by structure |

### 8.3 Final note

Two records in this library say no, one launches with an acknowledged accessibility waiver,
one ships with two known P2 bugs, and one is written during an incident at 4:40 in the
morning. None of them is a story about a perfect release. They are stories about decisions
that can be examined afterward by someone who was not in the room - which is the only
standard a decision record has to meet. If your records look like these when they are
unflattering, the process is working; if they are only ever green, the process is
decorating. The skill's standard is in [rules/release-rule-catalog.md](../rules/release-rule-catalog.md)
section 9, and it applies to humans exactly as written: what was verified with evidence,
what could not be verified and why, and who verifies it next.

## 9. The mandatory evidence rows, examined one by one

The six mandatory rows appear in every record; this section is the cross-cutting view of
how the same row changes meaning across the twelve release types, what an honest row for
each area must contain, and the specific lies each row attracts. Read this section when
writing a row and you are not sure what "good" looks like for your release type.

### 9.1 Automated tests

The row must state: what suites ran, on which commit, with which results, and what the
coverage does not cover. The lie it attracts is "tests pass" meaning "the unit tests pass"
while the e2e or integration layer silently did not run.

| Record | What this row looks like | The nuance worth copying |
| --- | --- | --- |
| D-01 | Full pyramid green on the release commit; telemetry side-effects covered manually, gap stated | Coverage gaps are stated, not averaged away |
| D-02 | Migration tested against a restored 12M-row snapshot; old-code/new-code compatibility asserted | The invariant under test is the expand/contract property, not a function |
| D-03 | Flaky UI tests quarantined WITH tickets | Quarantine is visible in the record; hidden flakes rot silently |
| D-04 | 71% coverage admitted; OCR error paths exercised manually | A startup row can be honest about thinness |
| D-05 | Regression test written FROM the advisory reproduction | The attack path becomes a permanent test |
| D-07 | One suite failing, waived with manual verification and a deadline | Waiver and tripwire live in the same row |
| D-08 | P2 bugs have failing-if-enabled tests, skipped-with-ticket | Known defects become CI-enforceable facts |
| D-09 | Eval set with recorded rubric and judge; seeds pinned | Probabilistic behavior gets deterministic verification scaffolding |
| D-10 | Standard suite green against a replica served from the NEW provider | The suite's green-ness is the compatibility claim |
| D-11 | Rejection path (410 contract) tested per endpoint | Sunset behavior is a contract, so it gets tests |
| D-12 | New tests green on the branch; full suite before canary (standing condition) | The emergency row is explicit about what was NOT run |

### 9.2 Performance

The row must state: which measurement, against which budget, on which data volume. The lie
it attracts is a synthetic number quoted without the budget it is judged against.

| Record | What this row looks like | The nuance |
| --- | --- | --- |
| D-01 | +90 ms p50 / +210 ms p99 vs. baseline; budget 250 ms p99 | Deltas against a named budget, not absolutes alone |
| D-02 | FAIL: measured batch time contradicts the window estimate | The row that killed the release, and the best one in the library |
| D-03 | Device-farm numbers per tier (cold start, input latency, battery) | Mobile perf is a matrix, not a number |
| D-04 | 10x projected load held; claim flagged as pre-baseline fiction | Load tests before real users are hypotheses |
| D-05 | Focused test on the touched path only, full suite scheduled | Scope narrowing stated as a decision, with the follow-up dated |
| D-07 | Bundle size, hydration p75, render p95, staging canary delta | Four metrics because the upgrade touches all four |
| D-08 | Provider 429 bursts bounded after the beta scare | The perf row remembers the beta's near-miss |
| D-09 | p95 end-to-end, first-token latency, cache hit rate, 3x load | Latency budget plus rate-limit headroom |
| D-10 | New-host benchmark deltas; failover drill duration | Infra perf includes the drill clock |
| D-11 | N-A with the measured 2.8% traffic share as local equivalent | Removal-only changes can be honest N-As |
| D-12 | N-A; the canary at real traffic is the perf check | Emergency scope, stated |

### 9.3 Accessibility

The row must state: what was scanned, what was manually verified (screen readers, keyboard),
and what remains. The lie it attracts is "axe says zero violations" standing in for a manual
pass, when scanners catch perhaps a third of real a11y failures.

| Record | What this row looks like | The nuance |
| --- | --- | --- |
| D-01 | Scan + keyboard walkthrough + two SR passes; fixes folded in | The manual pass is dated and report-numbered |
| D-03 | Dialogs get a dedicated pass | Focus death traps live in dialogs |
| D-04 | FAIL: two keyboard traps; waived with workaround and fix date | The library's flagship honest FAIL |
| D-07 | FAIL-then-PASS history kept; regression suite added to CI | The suite is the durable artifact |
| D-05, D-10, D-11, D-12 | N-A with the diff or contract proof of no UI change | N-A needs the proof, not the shrug |
| D-09 | AI labeling read correctly by assistive tech | Transparency labels are an a11y concern too |

### 9.4 Security review

The row must state: which review artifact, who signed, and any open findings. The lie it
attracts is "security reviewed it" without a memo, or a finding closed by optimism.

| Record | What this row looks like | The nuance |
| --- | --- | --- |
| D-01 | Threat model updated for the credential path; two low findings fixed | Findings named with dispositions |
| D-05 | The patch IS the review; advisory scenarios verified; second signoff | Security-patch express still requires a second pair of eyes |
| D-08 | OAuth scopes narrowed; log-scrub test in CI proves no content logged | The scrub test is CI-enforced, not aspirational |
| D-09 | Zero-retention clause verified by legal; region pinning per plan | Contract verification, not vendor marketing |
| D-10 | Secrets rotated WITH the cutover (not before) | Sequencing decisions belong in the row |
| D-11 | Sunset reduces attack surface; rejection path audited for metadata leaks | Removals have security review too |

### 9.5 Rollback

The row must state: the mechanism, the drill evidence with duration, and the residual risk.
The lie it attracts is a rollback plan that has never been executed anywhere.

| Record | What this row looks like | The nuance |
| --- | --- | --- |
| D-01 | Flag-off in 60 seconds (drill logged); artifact rollback rehearsed | Two mechanisms, both drilled |
| D-02 | FAIL: irreversible companion step; no guarded abort | The row's honesty is what saved the window |
| D-03 | Halt + kill-switch as practical rollback; repair release as residual risk | Mobile's structural constraint named plainly |
| D-07 | Automated canary rollback armed; artifact drill 9 minutes | Automation plus rehearsal |
| D-10 | Reverse replication tested; flip drilled twice | The whole migration plan hangs on this row |
| D-11 | Time-boxed per-key window; code-removal date stated | Rollback with an expiry date |
| D-12 | Flag-off as mitigation (03:31), rollback target quarantined | Mitigation and rollback distinguished |

### 9.6 Monitoring and alerting

The row must state: what dashboards exist, which alerts are page-tested, and who holds the
pager. The lie it attracts is "monitoring is live" meaning a dashboard exists that nobody
has ever paged from.

| Record | What this row looks like | The nuance |
| --- | --- | --- |
| D-01 | N-A pending page-test; handoff named; GO conditional | The conditional-GO mechanism applied to a row |
| D-05 | Thresholds tuned for the patch's expected signal | Modeling the expected spike prevents self-inflicted pages |
| D-08 | Fingerprint panels for the known P2s | Known defects get observed, not assumed |
| D-09 | Cost telemetry with 80%/100% envelope alerts | Cost is monitored like reliability |
| D-10 | Partial: app-level alerts fine; provider panels untested; page-test handoff | Two monitoring stacks, honestly split |
| D-11 | Per-key traffic and 410 panels; high-value keys page | Sunset monitoring has its own shape |
| D-12 | Reconciliation SLI fired and guided everything; verification criteria defined pre-fix | The alert that makes the emergency row possible |

## 10. Adapting the record to your release type

The twelve records cover the common release types; the table below is the adaptation guide:
which mandatory rows tighten, which relax, and which become N-A-honest for each type. Use
it when a release does not match any record exactly.

| Release type | Rows that tighten | Rows that may relax (with honesty) | Typical decision shape |
| --- | --- | --- | --- |
| Feature behind flag | Monitoring (page-test), rollback (flag drill) | Performance if budgeted exposure is small | Conditional GO with staged exposure |
| Schema migration | Performance (measured batches), rollback (guarded abort) | Accessibility, security if internal-only | All-or-nothing; NO-GO is common and cheap |
| Mobile staged release | Monitoring (cohort SLO), rollback (halt + kill switch) | Performance if the farm covered it | GO with hold points |
| First production release | Monitoring minimum spine, security, legal | Formal SLOs, full coverage | GO narrowed to cohort |
| Security patch | The attack-path test, focused perf, second signoff | Accessibility (server-side), full perf suite | GO via express bar |
| Freeze exception | Business case, rollback, monitoring at peak | Nothing relaxes; the bar tightens | Usually NO-GO; copy-only alternatives |
| Dependency major | Browser/integration matrix, waivered-suite tripwires | Nothing relaxes; waivers get deadlines | GO via canary |
| Launch with known defects | Severity review, telemetry fingerprints, macros | The defect bar itself (P2s judged, P0/P1 absolute) | GO with patch train scheduled |
| AI beta | Privacy/contract verification, cost caps, eval evidence | GA criteria (deferred to the gate) | GO as beta with weekly reviews |
| Infra provider migration | Reverse replication, consistency gate, provider panels | Accessibility (no UI), support (internal) | Per-wave GO, fresh evidence each |
| Deprecation sunset | Rejection contract, per-key rollback window, comms | Performance (removal), a11y | GO on published date, exceptions per-key |
| Emergency hotfix | Mitigation-first sequencing, verification criteria, remediation | Full suite (before canary, not before ship) | GO under incident authority |

Two cross-cutting rules survive every adaptation: the mitigation-versus-fix distinction
(flag-off, kill switch, halt - all of these buy time and are not the fix), and the
review-trigger rule (every record's last two sections - the trigger and the deferrals - are
what turn a one-time decision into a process that improves).

## 11. A worked re-review: D-02 retry, two weeks later

The fastest way to teach what a healthy process does after a NO-GO is to show the follow-up
record. Two weeks after the D-02 no, the same team returned with the same change. This is
that record, abbreviated to the parts that differ - it is the mirror image of D-02, and
between the two records is the whole argument for writing decisions down.

### D-02R. Risky schema migration release, retry: orders table backfill

**Context.** Same change as D-02: `supplier_ref` (NOT NULL, indexed) backfill and constraint
on the 340M-row orders table, now scheduled Sunday 2026-10-18, 02:00-06:00 UTC, decision
meeting Friday 2026-10-16. The four reschedule conditions from D-02 are quoted verbatim at
the top of the record and each maps to an evidence row below - the retry record starts from
the previous record's demands, which is why the criteria-frozen-date discipline matters.

**Readiness evidence.**

| Area | Mark | Evidence and honest reasoning |
| --- | --- | --- |
| Automated tests | PASS | Same suite as D-02 (CI 88,113 equivalent on commit 7c02d1e) plus the new guarded-abort test: the migration runner now refuses to apply NOT NULL unless `verify_dual_write_complete` returns clean, and that refusal path has its own test (CI 92,004). |
| Performance | PASS | The D-02 demand, met: a measured 10,000-row batch on the restored production snapshot took 10.9 seconds; 34 batches per 6-minute block with 30-second sleeps between blocks gives a measured extrapolation of 3.4 hours for 340M rows, with the 2x safety margin requiring 6.8 hours - so the batch count per block was reduced and the window extended to 02:00-09:00 with the mail-team's cooperation, and the estimate now carries its arithmetic. |
| Accessibility | N-A | Unchanged from D-02: no user-facing surface; API schema diff empty. |
| Security review | N-A | Unchanged: internal column, memo HE-SEC-204 still current. |
| Rollback | PASS | The D-02 demand, met: the guarded abort script exists and was rehearsed twice (HE-DR-41, 42); the marker-column drop is out of this release entirely (moved to N+2 as demanded); the constraint application is the last step, after three consecutive clean verification queries. |
| Monitoring and alerting | PASS | The D-02 demand, met: backfill heartbeat metric (`backfill_rows_remaining`, `backfill_current_batch_ms`) emitted every 30 seconds; the stalled-progress alert (no heartbeat for 5 minutes, or batch time 3x the measured mean) pages the on-call; lock-wait and replica-lag alerts unchanged and still page-tested. |
| Support readiness | PASS | Unchanged: no user-visible change; invoice-ops briefed again with the new date. |
| Data correctness pre-check | PASS | The D-02 demand, met: the dual-write verification query was run in the meeting (4 minutes, 0 null rows outside the expected 6 legacy-partition rows, which the script repairs first and re-verifies - the repair is part of the plan now, not a surprise for the window). |

**Go/no-go criteria.** The original frozen list from D-02, with the four open items now
closed and two new criteria added by the same pre-freeze discipline (agreed 2026-10-12,
before evidence collection):

- [x] Expand/contract invariant tested (carried from D-02).
- [x] Backfill time measured on production-shaped data within the extended window (3.4h
      measured, window 7h, margin held).
- [x] Lock risk bounded (carried).
- [x] Guarded abort rehearsed twice.
- [x] Backfill heartbeat metric and stalled-progress alert live.
- [x] Replica lag alerting live and page-tested.
- [x] Dual-write verification run clean IN the meeting.
- [x] NEW: extended window confirmed with the downstream teams whose jobs overlap it.
- [x] NEW: abort pre-authorization recorded (the on-call may abort without escalation if
      any alert fires; the record IS the authorization).

**Decision and owner.** GO, decided by staff engineer Amara O. on 2026-10-16, 14:30 UTC -
the same owner as the NO-GO, which the record notes deliberately: ownership continuity means
the person who demanded the evidence is the person who accepts it. Window: Sunday
2026-10-18, 02:00-09:00 UTC. Abort criteria are numeric and pre-authorized: any lock-wait
alert, batch time exceeding 3x measured mean, replica lag over 30 seconds sustained, or
heartbeat stall. The window's on-call is briefed with the runbook updated per
[../references/observability-and-slo-depth.md](../references/observability-and-slo-depth.md)
section 10, with the abort script as mitigation M1.

**Comms plan.** Friday 15:00: GO decision and window posted in #eng with both records
linked (the NO-GO and the retry - posted together on purpose). Downstream job owners
confirmed the window by name. Sunday: window opens with the heartbeat dashboard pinned;
completion note with actuals vs. the measured estimate posted by 09:30; if aborted, the
reschedule decision follows the D-02 pattern (no meeting required; the abort triggers a
record update and a new window proposal within one business day).

**Post-release review trigger.** Monday 2026-10-19, 10:00: backfill duration vs. the 3.4
hour estimate, alert firings, the 500-row correctness spot check, and supplier-ref null
rate in production writes since the constraint (the constraint's real test is the next
week of writes, not the backfill). Release N+2 (marker-column drop) requires a fresh
record.

**What was deferred and why.** Unchanged from D-02, restated so this record is
self-contained: old-path drop (N+2 by design), uniqueness constraint (N+2), the backfill
framework rewrite (HE-1877). The record closes with the sentence the team earned: "The
first record demanded four things; this record cost four days of work and bought a boring
Sunday. That trade is available every time."

### 11.1 What the pair teaches

| Aspect | D-02 (NO-GO) | D-02R (GO) |
| --- | --- | --- |
| Cost of the no | Two calendar weeks | - |
| Cost of the yes without the no | An unmeasured 104-hour backfill in a 4-hour window, no abort, no heartbeat | - |
| Evidence delta | 3 FAIL, 2 open criteria | Every demand met with an artifact, 2 new criteria added |
| Ownership | Amara O. | Amara O. (same owner) |
| Emotional register | None in either record | None in either record |

The last row is the point: neither record contains a feeling about a person. The NO-GO
demands evidence; the retry supplies it; the organization learns that nos are cheap, quick,
and survivable - which is the only way nos stay possible when the next pressure arrives.

## 12. Records and error budgets: how decisions consume the budget

The go/no-go decision and the error budget policy (defined for each journey in
[../references/observability-and-slo-depth.md](../references/observability-and-slo-depth.md)
section 6.3) are two halves of one control system: the budget says how much failure the
journey may absorb; the record says whether this release may spend some of it. Teams that
run both without connecting them get the worst of each - SLO dashboards nobody consults
before launches, and release gates that ignore accumulated fragility.

The connection, made explicit:

1. **Before the meeting:** the record's context quotes the journey's current budget state
   (percent spent, 7-day projection). This costs two minutes and changes outcomes: a launch
   proposed at 95% budget spent is a different conversation than one at 20%, and the record
   should say so rather than discover it after.
2. **In the criteria:** launches on a journey whose budget is over 50% spent carry an extra
   criterion - the release must not touch the journey's failure path, or the burn alert
   thresholds for the launch window are tightened one level (page where you would ticket).
   The D-01 record would have shown this if Northwind's checkout budget had been hot; the
   adaptation guide in section 10 covers it generally.
3. **In the decision:** a budget freeze (100% spent, per the policy) converts most launch
   GOs into NO-GOs automatically - and the record's job becomes documenting the exception
   or the deferral, not re-arguing the freeze. The standing exceptions (security patches,
   hotfixes under incident) are pre-agreed precisely so the D-05 and D-12 shapes do not
   need a debate.
4. **In the review trigger:** the post-release review checks budget consumption attributable
   to the release (the deploy-annotated burn), which closes the loop: launches that consume
   budget faster than their hold-point criteria predicted get their criteria tightened next
   cycle - the record set becomes the tuning history for the SLO set.

The observable signature of a team doing this well: their release calendar slows down
visibly when budgets are hot, without anyone ordering it - the budget policy does the
unpopular part, and the record documents that the slowdown was a decision, not an accident.

## 13. Process questions that come up in the first month

Short answers to the questions teams ask when adopting decision records. Each answer is one
paragraph; the library's records are the long versions.

**Q1. Do small changes need a record?**
No. The record exists where the decision is genuinely uncertain or the blast radius is
large. A copy change, a dependency patch with green CI, a routine feature-flagged UI
tweak: the standard release checklist suffices. The trigger is: would two reasonable
engineers disagree about whether to ship this? If yes, write the record. The freeze
exception (D-06) and the P2-judgment launch (D-08) are the boundary cases worth records
even though each looks small from the outside.

**Q2. Who writes the record - the owner or the requester?**
Usually the requester drafts context and evidence; the owner writes the decision section
and signs. The split keeps ownership singular while distributing the typing. In emergency
records (D-12) the incident commander writes it all, during, because the decision is
happening now.

**Q3. What if the evidence is genuinely unavailable - a startup with no load-test rig?**
Mark N-A with the three parts: why not, what you checked instead, who verifies later. That
is the D-04 shape. The failure is not the missing evidence; it is a PASS written for
evidence that does not exist.

**Q4. Can a record be changed after the decision?**
The record is append-only after the decision: corrections are added as dated amendments,
never as edits to the decision section. If the decision itself changes (a condition failed,
a new fact emerged), the amendment records the new decision with the same ownership rules -
and if the release has not shipped yet, that is just a second decision meeting with two
records to read.

**Q5. How do we keep records from becoming ceremony?**
Two mechanisms. First, the record must be load-bearing: section 4's counterfactual test
tells you which rows carry the decision, and if no row does, the release did not need a
record (see Q1). Second, the post-release review must occasionally overturn a decision -
the D-02R pair exists because a record once said no and it mattered. A record system whose
every decision is GO was never deciding anything.

**Q6. Our executives want to overrule the process. Show them what?**
D-06. The freeze owner said no to a CEO request with the criteria visible, offered a path
to yes, and the revenue window ended clean. The record - not the argument - is what makes
that survivable for everyone involved.

**Q7. How many criteria is right?**
Six to nine. Fewer, and the record under-constrains the decision; more, and the meeting
spends its 30 minutes reading. The twelve records run 7-9 with 1-2 scenario-specific rows.
Criteria traceable to a rule (R-SHP-xx) or a policy stay anchored; criteria invented for
one release should say why they will not recur.

**Q8. Where do records live, and who can read them?**
Next to the code or the release tooling, linked from the release channel, readable by the
whole engineering org (and by support for the comms sections). Blameless by construction:
records name roles and systems, and people only as owners - the same standard as the
postmortems in [incident-postmortem-library.md](incident-postmortem-library.md). A record
that shames someone is the last record that person will ever write honestly.

**Q9. The decision meeting found a FAIL row too late. Do we still meet?**
Yes - and the meeting's output is the D-02 output: a NO-GO with itemized reschedule
conditions. The worst version of this meeting is the one that ships anyway because the
window is reserved. Windows are reservations, not entitlements; D-02R is what a reserved
window looks like when the evidence earns it.

**Q10. Does every record need the SLO budget state?**
When the release touches a journey with an SLO, yes (section 12) - two minutes of copying a
number that changes conversations. When the release is infrastructure-only or there are no
SLOs yet (D-04's honest startup state), the record says so instead of inventing a number.

## 14. Adopting the library in your team

Adoption is a sequence, not an event. Teams that try to adopt the full apparatus in one
release produce beautiful records for one cycle and spreadsheets the next. The order below
is chosen so each step produces value on its own:

1. **First release with a record:** use the section 4 template verbatim, all six mandatory
   rows, seven criteria minimum. Expect the meeting to overrun; the overruns are where the
   team discovers which evidence it does not actually have. The record's honesty matters
   more than its speed.
2. **First waiver:** the first FAIL row will tempt the team to relabel it. Instead, apply
   the waiver discipline (owner, date, review agenda) and watch the post-release review
   close it. One closed waiver teaches the mechanism better than any document.
3. **First NO-GO:** deliberately schedule it - pick the next borderline release and decide
   it honestly, even if the answer is no (the D-02 shape). The team that has shipped one
   NO-GO with an itemized reschedule stops fearing nos forever.
4. **First staged launch with hold points:** copy D-01 or D-03's structure and write the
   hold-point criteria as numbers. The staged launch is where records start paying rent
   visibly, because every hold is a miniature decision.
5. **Connect the budgets:** once a journey has an SLO, add the budget-state line to the
   context section (section 12). This is the step where the record system and the
   observability system become one control loop.
6. **Quarterly review of records:** read your own records against section 6's failure
   modes; the patterns your team exhibits are your process's real backlog.

The adoption's success metric is not record count. It is the first time a record's NO-GO or
hold-point criterion fires during a real release window and the team follows it without a
meeting - the moment the record replaces the debate.

## 15. Glossary of record terms

| Term | Meaning in this library |
| --- | --- |
| Decision owner | The single named person who owns the GO/NO-GO call; consultation is not ownership |
| Frozen criteria | The criteria list agreed and dated BEFORE evidence collection; changes to it are retro findings |
| Evidence artifact | A pointer to something produced this cycle: CI run, drill log, report number, screenshot, signed memo |
| PASS / FAIL / N-A | The only three marks; N-A carries why-not, local equivalent, and handoff owner (R-SHP-NA) |
| Waiver | A FAIL that ships anyway, with a named waiver owner, a date, and a review agenda line |
| Deferral | A non-blocker moved out of the release, with a ticket, an owner, and an honest why |
| Conditional GO | A GO whose condition has a verifier, a deadline, and an automatic failure consequence |
| Hold point | A stage boundary in a staged launch, with numeric criteria that decide proceed or hold |
| Kill switch | A flag or switch that removes a feature's exposure faster than any rollback can |
| Mitigation | An action that stops or shrinks harm (flag-off, halt, shed load); distinct from the fix |
| Express bar | The pre-agreed, shorter criteria set for a release class (security patches, hotfixes) |
| Budget state | The journey's current error-budget consumption, quoted in the record's context |
| Post-release review | The scheduled meeting the record's trigger section commits to, with its date |
| Re-review | A fresh record for a release that previously drew a NO-GO; starts from the prior record's demands |
| Amendment | A dated, appended correction to a record; the decision section is never edited after the decision |

## 16. Record quality self-check

Run against any record before posting it. Ten questions; a record that fails any of them is
not ready to be the org's evidence.

- [ ] Does the criteria list carry a freeze date earlier than the evidence dates?
- [ ] Does every PASS row point at an artifact a stranger could open?
- [ ] Does every FAIL row say blocker, waiver, or deferral - with owner and date for the latter two?
- [ ] Does every N-A row carry the three R-SHP-NA parts (why not, local equivalent, handoff)?
- [ ] Is there exactly one named decision owner, and is the decision section in their voice?
- [ ] If conditional: verifier, deadline, and automatic consequence all present?
- [ ] If staged: numeric hold-point criteria for every stage?
- [ ] Does the comms plan include the failure-version draft (rollback note, honest user sentence)?
- [ ] Is the post-release review a calendar entry with a date, and do the waivers appear on its agenda?
- [ ] Would you be comfortable if the thing this record waives breaks on the day after launch -
      does the record still read as a defensible decision?

The last question is the whole library in one line: records are written for the version of
reality that does not cooperate. Everything else - the marks, the artifacts, the criteria -
is scaffolding for that moment.

## 17. The rule-catalog companion: which rules each record satisfies or marks

The records implement the release readiness rules R-SHP-01..10 (see
[rules/release-rule-catalog.md](../rules/release-rule-catalog.md), section 1) plus the
incident rules where relevant. This table is the audit view: for each record, which rules it
directly satisfies with evidence, which it marks N-A with a handoff, and which it exercises
under exception. Use it to check that a record covers the rules your process requires, and
to find the record that demonstrates any given rule in practice.

| Rule | What the rule demands (one line) | Records that satisfy it | Records that mark it N-A |
| --- | --- | --- | --- |
| R-SHP-01 | Recorded go/no-go with named owner | All twelve, by construction | - |
| R-SHP-02 | Criteria fixed before the window opens | All twelve (freeze dates stated) | - |
| R-SHP-03 | Artifacts immutable and versioned | D-01, D-04, D-05, D-07, D-08, D-10, D-12 | D-02, D-03, D-06 (rollback/flag-centric evidence carried instead) |
| R-SHP-04 | Rollback rehearsed, not documented | D-01, D-04, D-05, D-07, D-08, D-10, D-12 | D-02 (rollback FAIL - the finding), D-03 (halt + kill-switch instead), D-06 (FAIL row) |
| R-SHP-05 | Release notes and changelog entry | D-01, D-03, D-05, D-07, D-08, D-11 | D-02, D-06 (no ship), D-12 (postmortem-linked changelog) |
| R-SHP-06 | Support briefed | D-01, D-03, D-04, D-05, D-08, D-09, D-11, D-12 | D-02 (no user-visible change), D-10 (internal routing), D-06 (nothing to brief) |
| R-SHP-07 | Performance measured on the release candidate | D-01, D-03, D-05 (focused), D-07, D-08, D-09, D-10 | D-04 (pre-baseline honesty), D-11 (N-A), D-12 (canary as the check) |
| R-SHP-08 | One risky change per release | D-01, D-03, D-07, D-09, D-10 | D-02 (the marker-column removal was the violation caught) |
| R-SHP-09 | Security gate with no silent exceptions | D-01, D-04, D-05, D-08, D-09, D-10, D-11 | D-12 (diff review in-channel, recorded) |
| R-SHP-10 | Post-release review scheduled at release time | All twelve (trigger sections with dates) | - |
| R-SHP-23 | Canary starts small, halts on pre-committed criteria | D-01, D-07, D-12 | D-03 (store-controlled staging, same principle) |
| R-SHP-29 | Abort criteria pre-agreed; rollback default | D-02R, D-10, D-11, D-12 | - |
| R-SHP-30 | Migrations backward-compatible one release | D-02, D-02R (expand/contract invariant) | - |
| R-SHP-33 | Risky paths flag-gated, old path default | D-01, D-03, D-08, D-09, D-12 | - |
| R-SHP-37..44 | Journey instrumentation, symptom paging, runbooks, request ID, alert quality, dashboards, same-change monitoring, baselined thresholds | D-01, D-03, D-04, D-08, D-09, D-10, D-11, D-12 | D-01 (page-test handoff), D-02 (stalled-progress alert was missing - the finding), D-10 (provider panels handoff) |
| R-SHP-45..52 | Named roles, mitigation first, timeline, severity, no unplanned changes, formal closure | D-12 (the incident-born record) | - |
| R-SHP-58..60 | Honest release comms, incident comms, delivered follow-ups | D-01, D-03, D-04, D-05, D-08, D-11, D-12 | - |
| R-SHP-NA | Unverifiable rules marked N-A with handoff | D-04, D-09, D-10 (as designed) | D-02, D-06, D-12 (the FAILs that honesty found) |

Two readings of this table are worth doing once. Read down the N-A column: the records
honor the rule set most visibly in the rows they refused to fake - D-02's rollback FAIL and
D-06's five failed criteria are the rule catalog working, not failing. Read across the
satisfied column for D-02R: the retry record satisfies everything D-02 demanded, which is
the pair's whole argument.

## 18. Templates at a glance

Copy-paste starters for the four pieces teams write most often. These are the compressed
forms; the full versions live in the records and in section 4.

### 18.1 The criteria list starter

```text
Go/no-go criteria for <release> (frozen <date>, before evidence collection)

Mandatory spine:
  [ ] All CI checks green on the release commit
  [ ] Rollback path tested this cycle (drill + duration)
  [ ] Performance measured on the release candidate against a stated budget
  [ ] Accessibility: scan + manual pass on changed surfaces
  [ ] Security review closed, no silent exceptions
  [ ] Monitoring live: dashboard + page-tested alert + runbook link
  [ ] Support briefed with macros and known issues

Scenario rows (pick what applies):
  [ ] Cost envelope signed (AI features)
  [ ] Hold-point criteria numeric (staged launches)
  [ ] Consistency gate defined (data migrations, host moves)
  [ ] Rejection contract tested (sunset, API change)
  [ ] Remediation plan approved (anything touching money)

Waiver box: any criterion shipped unmet carries owner + date + review agenda line.
```

### 18.2 The hold-point block for staged launches

```text
Stage schedule: 1% (24h) -> 5% (48h) -> 20% (72h) -> 50% (48h) -> 100%
At every hold point, ALL of:
  - <journey> burn rate under <X>x of the <window> budget
  - <feature> success ratio within <Y>% of the control path
  - No new error signature in top-N by count
  - Support macro volume under <Z> tickets/hour
Halt actions (pre-authorized, no meeting needed):
  - Flag to previous level within 15 minutes
  - Post in <channel> and <support channel> within 30 minutes
  - Open the record amendment with the numbers that triggered the halt
```

### 18.3 The comms drafts to write before the window

```text
Draft 1 - success (publish at full exposure):
  What shipped, who gets it, one link to docs, one link to feedback.

Draft 2 - hold or rollback (publish within 30 minutes of the halt):
  What we paused, that it is paused (not broken), what we are doing,
  when we will say more.

Draft 3 - incident-adjacent (publish within 30 minutes of declaration):
  What users see, what is affected, what to do, no speculation on cause
  (R-SHP-59: facts, unknowns, next steps).

Draft 4 - the honest known-issues list (publish with the feature):
  Every waived FAIL and known defect in user language, with the workaround.
```

### 18.4 The post-release review agenda

```text
<Release> post-release review - <date>, 30 minutes

1. Decision replay (3 min): what the record decided and conditioned.
2. Hold-point log (7 min): each stage, each criterion, each number observed.
3. Budget consumption (5 min): burn attributable to the release (deploy-annotated).
4. Waiver and deferral check (5 min): every waiver closed or re-dated; deferrals alive.
5. Criteria tuning (10 min): which criteria predicted well, which missed, and the
   one-line change to the next record's criteria list.
6. Close (2 min): amendments appended to the record; flag cleanup confirmed scheduled.
```

The four templates share one property: every blank is a number or a name, never an
adjective. That is the library's writing standard in miniature, and it is the difference
between a record that decides and a document that decorates.

## 19. Remixing this library for your team

The records are composites built for teaching; your records will be built from your own
incidents, releases, and criteria histories. Three remix paths work in practice:

1. **One record per release class.** Pick your four most common release types, write one
   canonical record for each with your real criteria spine, and require every release of
   that class to start from the canonical record as a pre-filled draft. Teams converge on
   their criteria spine within three cycles, and the spine becomes the process.
2. **The failure-shaped record.** Take your worst release from the last year, write the
   record it should have had, and mark honestly which rows would have been N-A at the
   time. The gap between that record and what actually happened is your process backlog -
   it is usually one page long and more actionable than any audit.
3. **The paired record.** Any time a NO-GO is issued, schedule the re-review record at the
   same time (the D-02/D-02R pairing). The pair is what teaches the organization that the
   process has a memory and that nos are temporary.

Two things not to remix: the N/A discipline (it is load-bearing everywhere, and it comes
from [rules/release-rule-catalog.md](../rules/release-rule-catalog.md) section 9), and the
one-named-owner rule (committees own nothing). Everything else - row names, criteria
spines, comms shapes, review cadences - should be bent to fit how your team actually
ships.

Colophon note: all companies, people, dates, numbers, and incident shapes in this library
are fictional teaching composites assembled for the `collestro-ship` skill. Any resemblance
to a real release is the point: the shapes are common enough that most engineering
organizations will recognize at least four of the twelve, which is why the library exists
- the decisions are hard because the situations recur.

## 20. Quick index: find the record by your situation

| Your situation right now | Read first | Read second |
| --- | --- | --- |
| Launching a feature behind a flag this week | D-01 | Section 18.2 (hold points) |
| A migration estimate feels optimistic | D-02, then D-02R | ../references/release.md section 3 |
| A mobile release with store staging | D-03 | ../references/observability-and-slo-depth.md section 6.4 (SLO 4) |
| First-ever production release, small team | D-04 | Section 9 (the mandatory rows) |
| Shipping a security fix ahead of schedule | D-05 | Section 12 (budget exceptions) |
| Someone wants a freeze-window exception | D-06 | Section 5.3 (how meetings fail) |
| A major framework or dependency upgrade | D-07 | ../workflows/deployment-workflows.md workflow 4 |
| The launch has known bugs and a date | D-08 | Section 3.8 (the measurement problem) |
| An AI feature with real unit costs | D-09 | ../references/observability-and-slo-depth.md section 11 |
| Moving to a new infrastructure provider | D-10 | ../workflows/deployment-workflows.md workflow 6 |
| Sunsetting an API or feature | D-11 | D-06 (both are no-to-scope decisions in disguise) |
| Mid-incident, deciding on a hotfix | D-12 | ../workflows/deployment-workflows.md workflow 8 |
| Writing your first record | Section 4 (the template) | Section 5 (the meeting) |
| Your last record got a NO-GO | D-02R | Section 14 (adoption path) |
