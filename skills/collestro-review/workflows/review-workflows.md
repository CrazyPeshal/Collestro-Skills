# Review Workflows

## Table of contents

- [1. How the workflows relate to the catalog](#1-how-the-workflows-relate-to-the-catalog)
- [2. Workflow 1: Standard feature PR review](#2-workflow-1-standard-feature-pr-review)
- [3. Workflow 2: Hotfix-under-pressure review](#3-workflow-2-hotfix-under-pressure-review)
- [4. Workflow 3: Dependency-bump review](#4-workflow-3-dependency-bump-review)
- [5. Workflow 4: Security-sensitive change review](#5-workflow-4-security-sensitive-change-review)
- [6. Workflow 5: Performance-impacting change review](#6-workflow-5-performance-impacting-change-review)
- [7. Workflow 6: UI change review with the accessibility pass](#7-workflow-6-ui-change-review-with-the-accessibility-pass)
- [8. Workflow 7: AI-generated code review](#8-workflow-7-ai-generated-code-review)
- [9. Workflow 8: Docs-only and config-only change review](#9-workflow-8-docs-only-and-config-only-change-review)
- [10. Workflow 9: Post-incident regression review](#10-workflow-9-post-incident-regression-review)
- [11. Review-session timeboxing and delegation](#11-review-session-timeboxing-and-delegation)
- [12. Timeboxing and delegation](#12-timeboxing-and-delegation)
- [13. Review interlocks and delegation](#13-review-interlocks-and-delegation)

## 1. How the workflows relate to the catalog

A workflow is a named route through one review. It fixes the order of the passes, the depth of each pass, the points where the reviewer stops and asks instead of guesses, and the shape of the record the review leaves behind. This file defines nine of them -- one for each kind of change a team actually receives, from the ordinary feature pull request to the post-incident regression fix that has to prove the incident cannot repeat silently.

A workflow is not a substitute for the rules and not a source of new ones. The checks live in `rules/review-rule-catalog.md` as R-REV-01 through R-REV-60; the laws behind the checks live in `laws/review-laws.md`. The workflow's job is narrower and more operational: it sequences the checks, sizes them, routes between them, and says what "done" means for this kind of change. When a workflow and the catalog appear to disagree, the catalog wins on substance and the workflow wins on order; when either seems wrong, the laws decide.

Every finding every workflow produces is written in the finding output contract defined in section 12 of the catalog: the six fields -- ID, severity, rule reference, Where, Why, Fix -- in the four-line shape, with the machine-readable first line. The workflows never alter the contract. What they alter is where in the review each kind of finding is likely to surface, and what evidence the step that surfaces it must collect before writing it. A security finding written during the standard workflow uses the same shape as one written during the security workflow; only the path that found it differs.

Severities are equally fixed. BLOCK, WARN, and NOTE are assigned by the three tests in section 2 of the catalog -- merge test, signature test, action test, in that order. No workflow introduces a local scale, a fourth label, or a rule for softening a BLOCK because the change is urgent or the reviewer is tired. The hotfix workflow changes how fast the thread moves, not what the words on it mean.

**Choosing a workflow.** Route each change exactly once, by the first matching row in the table, and record the route in the review thread (R-REV-06). When two rows match -- a dependency bump that touches an authentication surface, a UI change born from an incident -- the more specific row wins, and the chosen workflow says which pass to borrow from the runner-up.

| Route when | Workflow | Section |
| --- | --- | --- |
| An active incident is open and the diff claims to fix or contain it | 2. Hotfix-under-pressure | 3 |
| The diff touches only docs, comments, or configuration | 8. Docs-only and config-only | 9 |
| The diff is a dependency version bump | 3. Dependency-bump | 4 |
| The diff touches auth, sessions, secrets, or external input | 4. Security-sensitive | 5 |
| The diff sits on a hot path or adds measurable load | 5. Performance-impacting | 6 |
| The diff changes what users see or interact with | 6. UI change with a11y pass | 7 |
| The diff was authored wholly or partly by an AI agent | 7. AI-generated code | 8 |
| The diff closes a post-incident action item | 9. Post-incident regression | 10 |
| None of the above | 1. Standard feature PR | 2 |

```text
Change arrives for review
  |
  +-- Active incident, diff claims to fix it ............ Workflow 2 (section 3)
  |
  +-- Docs, comments, or config only .................... Workflow 8 (section 9)
  |
  +-- Dependency version bump ........................... Workflow 3 (section 4)
  |
  +-- Security surface touched .......................... Workflow 4 (section 5)
  |
  +-- Hot path or added load ............................ Workflow 5 (section 6)
  |
  +-- Visible or interactive surface touched ............ Workflow 6 (section 7)
  |
  +-- AI-authored, wholly or partly ..................... Workflow 7 (section 8)
  |
  +-- Post-incident action item ......................... Workflow 9 (section 10)
  |
  +-- Everything else ................................... Workflow 1 (section 2)
```

**The common skeleton.** Every workflow in this file has the same seven parts, in the same order. Reading one workflow teaches the shape of all nine:

- **Purpose** -- one paragraph on what kind of change the workflow covers and what question the review is really answering.
- **When to route here** -- the trigger, and the near-misses that look like it but route elsewhere.
- **Preconditions** -- what must be true before the first step, and what to do when it is not.
- **Decision tree** -- a fenced ASCII tree of the forks the review hits, with the branch each fork takes.
- **Steps** -- numbered passes, each carrying four fixed lines: Do, Verify, Record, If it fails.
- **Failure points** -- where reviews of this kind historically break, and the countermeasure for each.
- **Exit criteria** -- the conditions under which the review ends with a verdict, and what the verdict commits the team to.

**The shared step shape.** A step is one pass over the diff with one question in mind. Its four lines are load-bearing:

- **Do** -- the action, concrete enough to start without further interpretation.
- **Verify** -- how the reviewer knows the action happened and that what it found is true: an open, a run, a measurement, a check the author can reproduce. A step whose verification is "looks fine" has no verification.
- **Record** -- the finding-recording format for anything the step surfaces: where the finding anchors, which rule it cites, and what evidence the Why field must carry. Every step writes findings in the catalog's six-field contract; the Record line says what this step contributes to it.
- **If it fails** -- the branch to take when verification fails: stop and ask (R-REV-51), shrink the reviewed scope and say so, or route to a different workflow.

A typical Record line, expanded, looks like the contract's four-line shape. This one is what a security step writes:

```text
[F-###] BLOCK (R-REV-24)
Where: <path>:<line> - <symbol that owns the access>
Why:   the object is fetched by attacker-controlled reference
       with no ownership check; evidence is the query and the
       missing predicate, both visible at the anchor.
Fix:   scope the fetch, or fetch-then-check; name the cost.
```

**What a workflow may and may not change.** A workflow may reorder the catalog's groups, shrink a pass to its highest-value checks, add a stopping point, or route to a specialist. It may not delete a rule group from the review without saying so, invent severities, reword the finding contract, or approve with an open BLOCK (R-REV-57). Skipped groups are stated in the thread in one line: "Ran preparation, correctness, tests; skipped accessibility (no UI change), performance (cold path), security (no trust boundary crossed)."

**Runs and coverage.** At exit, the reviewer records what was reviewed and what was skipped -- the R-REV-06 coverage statement -- plus the workflow used, the revision reviewed, and the findings ledger (R-REV-60). This takes four lines and is the part every later reader inherits: the next reviewer who re-verifies instead of re-deriving, the auditor, and the postmortem that starts from this thread three months from now.

**Timeboxing.** Every workflow assumes a bounded session, not an infinite one. Section 11 defines the default boxes, what happens when the box expires mid-review, and how a review is split, delegated, and re-queued without losing the record. Workflows name their own box sizes where the default does not fit.

## 2. Workflow 1: Standard feature PR review

**Purpose.** The default review for a change that adds or alters product behavior and matches no specialist route. The question the review answers is threefold: does the change do what it claims, does it fail the way it should when the world is hostile, and does the record let a stranger re-verify the verdict without re-deriving it? Most reviews run this workflow; the specialist workflows are this one with passes re-ordered, deepened, and cut.

**When to route here.** The diff changes product source, no incident is open, and none of the specialist triggers in section 1 applies. Near-misses: a feature that adds a new dependency routes the dependency itself through Workflow 3, then returns here for the rest; a feature behind a config flag routes here, and the flag's shipped default belongs to Workflow 8 if it lands in the same diff.

**Preconditions.** All of these hold before step 1; if one does not, fix the precondition or end the session with a stated blocker:

- The head revision has a CI run, and its status is known (R-REV-03).
- The description names the requirement or intent, or the thread records that it does not.
- The diff is one purpose. A diff that does two things is two reviews; ask for a split (Law 2) before spending attention.
- The reviewer has the access the change needs: the review tool, the environments, the dashboards the change touches.
- The diff is under roughly 400 changed lines. Larger diffs are reviewed staged: reviewer and author agree on a pass order before step 1.

**Decision tree.**

```text
Start: feature PR assigned; diff open in the review tool
  |
  v
[P1] CI green on head and requirement stated?
  |-- no  --> request the run or the intent; end session as WAIT
  |-- yes
        v
[P2] Diff is one purpose, reviewable in one session?
  |-- no  --> negotiate split or staged order (Law 2); END-SPLIT
  |-- yes
        v
[P3] Walkthrough needed? (reconstruction cost exceeds review
  |  cost, R-REV-05)
  |-- yes --> request walkthrough; resume at S1 after it
  |-- no
        v
[S1] Prepare --> [S2] Blast radius --> [S3] Design pass
      |
      v
[S4] Correctness pass --> [S5] Security triage
      |
      v
[S6] Performance triage --> [S7] Tests pass
      |
      v
[S8] Feedback and verdict
  |
  v
Any open BLOCK?  -- yes --> END-CHANGES (re-review follows the
  |                            delta, R-REV-59)
  |-- no
        v
Open WARNs all disposed? -- no --> collect dispositions (R-REV-58)
  |-- yes
        v
END-APPROVE or END-COMMENT, per the verdict rules in S8
```

**Step 1 -- Prepare.**

- Do: read the requirement before the diff (R-REV-01); open the diff in the review tool with full context, not the email view (R-REV-02); confirm CI status on the exact head revision (R-REV-03); skim the whole diff once for shape before writing any comment.
- Verify: you can state, in one sentence without re-reading, what the change claims to do and for whom; CI status on the head revision is visible in the thread; your skim left no file in the diff whose purpose you cannot explain.
- Record: findings from this step are usually context and intent questions. They anchor at the description or the file that disagrees, cite R-REV-01 or R-REV-51, and carry the observed mismatch as evidence, not the suspicion:

```text
[F-001] WARN (R-REV-01)
Where: PR description + src/billing/prorate.py:41 - apply_prorate()
Why:   description says proration is disabled for annual plans;
       the guard at line 41 keys on plan.interval == "year", but
       two of the three fixture plans use the legacy alias
       "annual", which the guard does not match.
Fix:   confirm the intended key with the author; either broaden
       the guard or correct the description. One answer unblocks
       the correctness pass.
```

- If it fails: no requirement anywhere and the author is unresponsive -- end the session as WAIT with the question in the thread (R-REV-51); do not guess a requirement and review against the guess.

**Step 2 -- Map the blast radius.**

- Do: list the surfaces the change can reach -- callers of changed functions, tables and endpoints touched, config read, jobs triggered, clients of any changed contract (R-REV-04).
- Verify: each named surface has one concrete artifact behind it -- a caller found by search, a schema reference, a dashboard panel. A radius asserted from memory alone fails this check.
- Record: cross-cutting findings anchor at the smallest code location that carries the claim, with the affected surfaces listed in the Why. Radius notes with no defect attached are context in the thread header, not findings.
- If it fails: the radius is bigger than the session can cover -- say so, review only the part you covered, record the uncovered part in the R-REV-06 coverage line, and either extend the box (section 11) or hand the uncovered part to a second reviewer (Law 15).

**Step 3 -- Design pass.**

- Do: before line details, review boundaries, contracts, and data flow (R-REV-07); check the change is the smallest sufficient structure (R-REV-08); verify validation and authorization ownership sits server-side (R-REV-09); review migrations for compatibility and rollback (R-REV-10); check contract and API changes are additive or versioned (R-REV-11); require justification for new dependencies (R-REV-13); verify failure modes are designed at boundaries, not discovered at exceptions (R-REV-14).
- Verify: for each boundary the change creates or crosses, you can name who validates, who authorizes, what happens on reject, and where the test for that lives. Migration diffs show a rollback path. Every new dependency carries a justification line in the thread.
- Record: design findings anchor at the boundary; severity follows the rule keyword -- a MUST violation is BLOCK, a SHOULD is WARN. The Why states the consequence at the boundary, never the aesthetic preference:

```text
[F-004] BLOCK (R-REV-11)
Where: src/api/client_schema.v2.json:17 - fields
Why:   the response contract drops "legacy_id" with no version
       bump; three callers in the mobile repo read it today
       (call sites listed in this thread). The removal is a
       breaking change shipped as if additive.
Fix:   keep the field one version with a deprecation note, or
       version the endpoint and remove there. Cost: one release
       of dual support.
```

- If it fails: the shape is wrong in a way lines cannot fix -- stop the line-level passes, state the open design question, and move the thread to a design discussion (Law 3). Reviewing lines on a wrong shape spends the session's attention on the wrong layer.

**Step 4 -- Correctness pass.**

- Do: verify the change satisfies the requirement, not a nearby goal (R-REV-15); follow every new failure path to its end -- no path may end in silent loss or a swallowed error (R-REV-16); test each new input against absent, empty, malformed, oversized (R-REV-17); check shared state for races, idempotency, ordering assumptions (R-REV-18); verify resources release on failing paths too (R-REV-19); check time and numeric arithmetic for stated assumptions (R-REV-20, R-REV-21); enumerate behavior changes visible to existing callers (R-REV-22).
- Verify: every new failure path you traced has its end state stated in one sentence in the thread. The input grid (absent, empty, malformed, oversized) is either covered by tests or explicitly scoped out with a reason. The caller list from step 2 is reconciled against the R-REV-22 enumeration.
- Record: correctness findings anchor at the line where the path breaks; the Why carries trigger and consequence in one breath:

```text
[F-007] BLOCK (R-REV-16)
Where: src/jobs/nightly_reconcile.py:112 - reconcile_batch()
Why:   on an empty batch the function returns None and the caller
       at line 48 writes it as a zero-sum row, so the report
       shows a false-balanced day. Path traced end to end; the
       failure is silent, no log, no metric.
Fix:   skip the write for empty batches, or write an explicit
       "no activity" marker; add the empty-batch case to the
       tests (R-REV-45). Either keeps the report honest.
```

- If it fails: intent is unclear on a suspicious path -- ask before asserting (R-REV-51). The question goes in the thread with the evidence that raised it, and the pass continues on other paths rather than blocking on the answer.

**Step 5 -- Security triage.**

- Do: classify every input the change reads by trust boundary and follow it to its sink (R-REV-23); spot-check object-level authorization on any new access path (R-REV-24); scan the diff for secrets and for error surfaces that could leak them (R-REV-25, R-REV-29). This is a triage, not the workflow: if the diff touches auth, sessions, crypto, or opens a new trust boundary, stop and route to Workflow 4.
- Verify: every input has a boundary label in your notes or the thread; each fetch-by-reference the change added shows an ownership predicate or an access-control decision; no credential-shaped string sits in the diff's literals, log lines, or error messages.
- Record: any positive here is a finding at full severity. Security findings outrank style findings (Law 14), and a triage hit is not softened for being a triage:

```text
[F-009] WARN (R-REV-23)
Where: src/webhooks/stripe_hook.py:30 - handle_event()
Why:   the raw event body is logged at info level on parse
       failure; the body carries customer email and payment
       intent IDs, and this log ships to the shared vendor
       dashboard.
Fix:   log the event type and ID only; keep the body in the
       dead-letter store with restricted access.
```

- If it fails: the triage finds anything beyond a cosmetic leak risk -- route to Workflow 4 and record in the thread that the standard review is suspended pending the security pass.

**Step 6 -- Performance triage.**

- Do: match new or changed queries to their indexes and rough row estimates (R-REV-31); bound every list, loop, and accumulation the change creates (R-REV-32); check caches for correctness before benefit (R-REV-34); keep blocking operations out of request and async threads (R-REV-35). Triage only: if the diff sits on a measured hot path, route to Workflow 5.
- Verify: each new query names its index; each new loop names its bound and where the bound comes from; no new lock, sleep, or synchronous network call sits inside a request thread.
- Record: performance findings carry the estimate or measurement in the Why, not the adjective. "Slow" is not evidence; "about 900 queries per export at median volume, staging run dated in the thread" is:

```text
[F-011] WARN (R-REV-32)
Where: src/api/search.py:77 - search_documents()
Why:   the result list accumulates with no page cap; the largest
       tenant holds 240k documents, so one request can build a
       240k-element list before serialization.
Fix:   cap at the page size and paginate; cost is a second query
       for the total count. Ticketable if search is already
       capped at fifty rows upstream -- say which in the
       disposition (R-REV-58).
```

- If it fails: a bound cannot be named -- that is the finding. Route to Workflow 5 when the path is hot; record the unbounded accumulation otherwise.

**Step 7 -- Tests pass.**

- Do: bug fixes ship with a failing-then-passing regression test (R-REV-43); tests assert the requirement's claims, not the implementation's shape (R-REV-44); failure paths get tests, not only the sunny day (R-REV-45); new tests are deterministic, isolated, order-independent (R-REV-46); names and assertions agree, one behavior per test (R-REV-47); test code is reviewed as code, and every deleted or weakened test is justified (R-REV-48).
- Verify: each behavior claim in the diff maps to a test that would fail without the new code; the new tests ran -- locally or confirmed in CI exactly on this revision; deleted tests each carry a justification line.
- Record: missing-test findings anchor at the untested behavior, cite R-REV-43 or R-REV-45, and name the case the missing test must hold:

```text
[F-013] BLOCK (R-REV-43)
Where: tests/test_prorate.py -- missing case
Why:   the fix changes annual-plan proration but no test covers
       the annual path; the existing suite passes on both the
       parent and this revision, so the fix is unproven.
Fix:   add the case that fails on the parent revision and passes
       here; two asserts -- prorated amount and the "annual"
       alias handling -- cover the path raised in F-001.
```

- If it fails: the author argues the case is unreachable -- ask what makes it unreachable and record the answer (R-REV-51). An answer that holds moves the finding to NOTE; one that does not leaves it at BLOCK.

**Step 8 -- Feedback and verdict.**

- Do: write findings per the writing rules -- anchored, consequences not tastes, questions before assertions, code not author (R-REV-49 through R-REV-53); collect a disposition for every open WARN (R-REV-58); state the verdict -- approve, comment, or request changes (R-REV-57); write the coverage line and the findings ledger (R-REV-06, R-REV-60).
- Verify: every finding parses against the contract's extraction pattern; no open BLOCK coexists with an approve; every WARN shows fixed, accepted, or ticketed with an owner; the coverage line names the groups skipped.
- Record: the verdict block is the last thing written, in this shape:

```text
Verdict: approve with 2 WARNs accepted (F-009 owner sign-off in
thread; F-011 ticketed OPS-347). Coverage: ran preparation,
design, correctness, security triage, performance triage, tests,
feedback; skipped a11y (no UI change), full security pass (triage
clean, no new trust boundary), benchmark review (cold path).
Reviewed revision 7a9b02.
```

- If it fails: the verdict cannot be stated because the box expired mid-pass -- do not approve. End as PARTIAL per section 11 with the passes run and not run listed, and re-queue or hand off.

**Failure points.** Where this workflow breaks in practice, and the countermeasure for each:

1. **The skim becomes the review.** The reviewer comments from the first read and never runs the deep passes. Countermeasure: the verdict block must name the passes run; an approve backed only by "read the diff" is a red flag the session record should catch.
2. **The design pass is skipped because the diff looks small.** Small diffs carry contract breaks too (R-REV-11). Countermeasure: step 3 runs on every feature PR; its cost is minutes and its findings are the expensive ones.
3. **Nit inflation.** Unlabeled style comments drown the WARNs (Law 11, R-REV-55). Countermeasure: machines own style (Law 7); the reviewer's nits are labeled "Nit:" or omitted.
4. **The triage hits gold and is ignored.** Step 5 or step 6 finds something real and the reviewer files it as a note inside the feature review. Countermeasure: a positive triage routes to the specialist workflow, and the record shows the route.
5. **Approval under open questions.** Unanswered R-REV-51 questions at verdict time. Countermeasure: approve means verified (R-REV-57); open questions mean the verdict waits or each question resolves into a disposition.
6. **Re-review by delta denied.** A force-push replaces the diff mid-thread and the reviewer restarts from zero. Countermeasure: re-review follows the delta (R-REV-59); the thread's finding IDs survive the push.

**Exit criteria.** The workflow ends in exactly one of these states:

- **END-APPROVE** -- no open BLOCK, every WARN disposed, coverage and ledger written. Approval commits the team to the change as reviewed (Law 10).
- **END-CHANGES** -- open BLOCKs exist, each with evidence and a Fix direction; the author revises and the re-review follows the delta.
- **END-COMMENT** -- no BLOCKs, WARNs pending disposition or questions pending; the thread stays open until they resolve.
- **END-WAIT, END-SPLIT, END-PARTIAL** -- preconditions missing, diff needs splitting, or the box expired mid-pass; each ends with the state and reason in the thread, never with a silent stop.

In every state the thread carries four items: the workflow used, the revision reviewed, the coverage statement, the findings ledger. A review that ends without those four did not end -- it stopped.

## 3. Workflow 2: Hotfix-under-pressure review

**Purpose.** The review of a fix for an open production incident, run under time pressure. The question is doubled: is this fix safe to ship now, and does the record show honestly what was verified fast and what was deferred? Latency is part of correctness here (Law 12) -- a slow, perfect review of a burning incident is its own failure -- but urgency changes the pace of the thread, never the meaning of the findings on it. A BLOCK found during a hotfix is still a BLOCK.

**When to route here.** An incident is active, an incident commander or equivalent decision-maker is named, and the diff claims to fix or contain the incident. Near-misses: urgency without an open incident routes to Workflow 1 with the deadline noted in the thread; the post-incident hardening that lands after the fire is out routes to Workflow 9; a hotfix that turns out to need a schema migration routes to Workflow 1, because it is no longer hotfix-sized.

**Preconditions.** All of these hold before step 1:

- The incident channel and the commander are named in the thread; the reviewer knows who owns the ship decision.
- The incident's severity class is stated, because the box size and the sign-off depth follow it (section 11).
- The incident's symptom and suspected mechanism are stated in a paragraph someone can find -- the incident doc, the channel topic, or the thread itself.
- The diff is under roughly 100 changed lines and touches one mechanism. Bigger diffs are not hotfixes; they are features wearing an incident badge, and they route to Workflow 1.
- One reviewer with authority to approve is on the thread, and the rollback path for the change is known or discoverable in minutes.

**Decision tree.**

```text
Start: fix proposed for an open incident
  |
  v
[H1] Commander confirms urgency, diff is hotfix-sized?
  |-- no  --> Workflow 1 (standard review), note the deadline
  |-- yes
        v
[H2] Reviewer can state the incident mechanism in one sentence?
  |-- no  --> 5-minute author walkthrough; re-ask; if still no,
  |          the fix is reviewable only as a guess --> escalate
  |-- yes
        v
[H3] Diff addresses that mechanism (fix or accepted containment)?
  |-- no  --> say so with evidence; propose the mechanism fix;
  |          END-REJECT if contested
  |-- yes
        v
[H4] Compressed passes: mechanism, radius, neighbors, rollback,
  |  hostile inputs -- 10-minute budget total
  |
  v
[H5] Incident case covered by at least one test?
  |-- no  --> BLOCK raised; ship decision becomes conditional:
  |          approve only with a ticketed test obligation
  |-- yes
        v
[H6] Verdict: approve / approve-with-follow-ups / reject
  |
  v
[H7] Deferred full review scheduled (Workflow 1) as a ticket
  |
  v
[H8] Diff touches auth or user data? --> second reviewer signs
     the record before ship, even under pressure (Law 15)
```

**Step 1 -- Confirm the urgency and the claim.**

- Do: confirm with the commander that the urgency is real, not habitual; read the symptom paragraph; restate the fix's claim in one sentence ("this clears the stuck queue locks by adding a lease timeout").
- Verify: the commander's confirmation and your restatement are both in the thread. A hotfix review whose urgency nobody will own is a Workflow 1 review, and the thread says so.
- Record: process findings here are recorded as thread context rather than findings unless a rule applies; the load-bearing record is the restated claim, which the later steps test.
- If it fails: the claim cannot be restated because the mechanism is unknown -- go to step 2 before any line review; reviewing lines against an unstated mechanism reviews a guess.

**Step 2 -- Understand the mechanism before the diff.**

- Do: spend up to five minutes with the author on how the incident happens: the trigger, the propagation, the surface users saw. Read the diff only after the mechanism is stated.
- Verify: you can trace the stated mechanism to the code the diff touches -- the mechanism's site and the diff's site overlap, or the diff explicitly explains the distance between them.
- Record: a mismatch between mechanism and diff is this workflow's central finding, written as a BLOCK when the fix would not stop the incident:

```text
[F-001] BLOCK (R-REV-15)
Where: src/queue/worker.py:77 - lease_renewal()
Why:   the incident is lease expiry under GC pause; the diff adds
       a retry around renewal, which re-enters the same expired
       lease. The stated mechanism -- expiry, not transient
       failure -- is unaddressed; shipping this risks a second
       page tonight.
Fix:   renew before expiry (pre-emptive at half TTL), or accept
       expiry and re-acquire; either maps to the mechanism. Ten
       minutes of work either way.
```

- If it fails: author and reviewer disagree on the mechanism -- the disagreement is settled by evidence in the thread (logs, traces), not by seniority; if it cannot be settled in ten minutes, the commander decides whether to ship the contested fix with that fact on the record.

**Step 3 -- Blast radius, compressed.**

- Do: list what the fix touches that the incident did not: callers of the changed function, shared config, other tenants of the same queue or table (R-REV-04 compressed to a ten-minute box).
- Verify: each listed surface has one artifact behind it -- a caller found by search, a config key shown. Depth is capped by the box; breadth is not optional.
- Record: radius findings keep full severity. A fix that trades this incident for a neighbor incident is a BLOCK:

```text
[F-002] BLOCK (R-REV-22)
Where: src/queue/worker.py:80 - lease_renewal()
Why:   the pre-emptive renewal runs for every worker type sharing
       this lease table, including the batch consumers that
       deliberately hold long leases (config key
       lease.long_ttl_ms). The fix would renew those too and
       silently extend batch jobs past their deadline.
Fix:   gate the early renewal on the worker class, or add a
       long-lease exclusion; one conditional line.
```

- If it fails: the radius cannot be enumerated inside the box -- record what was checked and what was not (R-REV-06); an unenumerated radius ships only if the commander accepts the unknown in the thread.

**Step 4 -- Hostile-neighbor check.**

- Do: enumerate the visible behavior changes for callers and users other than the incident's victims (R-REV-22 compressed): what does a healthy request see differently after this fix?
- Verify: the enumeration carries at least three answers -- unchanged traffic, incident-shaped traffic, and the largest legitimate consumer of the touched mechanism.
- Record: behavior changes that are fine are context, not findings; ones nobody can explain are WARNs citing R-REV-22, with the unexplained delta as the evidence.
- If it fails: the largest consumer cannot be identified inside the box -- that unknown is recorded by name and becomes the first item of the deferred full review.

**Step 5 -- Rollback and containment.**

- Do: name the rollback for the fix itself -- the revert commit, the flag to flip, or the config value to restore -- and check that the rollback does not re-trigger the incident (rolling back a lease fix may resurrect the stuck state).
- Verify: the rollback command or value is written in the thread, and one sentence explains why rolling back does not re-cause the original incident -- or the commander signs off accepting that it does.
- Record: a missing rollback path is a WARN whose Fix names the cheap direction: "record the revert commit and the flag default in the incident thread." Cheap, and the difference between a contained bad deploy and an extended one.
- If it fails: no rollback exists because the fix is a data migration -- stop; migrations are not hotfixes (Workflow 1 preconditions); the commander needs to know this is a one-way door before it runs.

**Step 6 -- Minimal test.**

- Do: secure at least one failing-then-passing test for the incident's case (R-REV-43 compressed): the exact input shape that paged, or the closest reproducible stand-in.
- Verify: the test fails on the pre-fix revision -- checked by checkout or revert, not by trust -- and passes on the head; both runs are recorded in the thread.
- Record: a missing or unproven test is a BLOCK by the catalog's own rule; under this workflow its disposition may be a conditional approval:

```text
[F-003] BLOCK (R-REV-43)
Where: tests/test_lease_renewal.py -- missing case
Why:   no test reproduces the GC-pause expiry; the fix ships
       unproven against the mechanism it claims to fix.
Fix:   test obligation recorded as OPS-402, owner @ana, due
       within 72h; approval is conditional on that ticket.
```

- If it fails: the case cannot be reproduced inside the box -- say what would reproduce it (the fixture, the trace replay) and make that sentence the ticket; an untestable fix ships with its untestability on the record, not assumed away.

**Step 7 -- Verdict and the deferred record.**

- Do: state the verdict -- approve, approve-with-follow-ups, or reject; write the findings ledger with every deferred check listed as a ticket with an owner and a date (R-REV-60); schedule the deferred full review through Workflow 1 within seventy-two hours.
- Verify: every deferred item has a ticket ID, an owner, and a due date in the ledger; the thread names the revision shipped; the scheduled full review exists as a ticket, not as an intention.
- Record: the verdict block for a hotfix names the incident, the revision, and the conditional items:

```text
Verdict: approve-with-follow-ups for INC-204. Shipped revision
9c41de. Deferred with tickets: test obligation OPS-402 (@ana,
Mar 14); full Workflow 1 review of the lease module (OPS-403,
@reviewer-2, Mar 15). Coverage: mechanism, compressed radius,
neighbors, rollback, minimal test; skipped: performance pass,
a11y (no UI), full security pass (no new trust boundary; triage
clean).
```

- If it fails: the commander wants to skip the deferred record -- the record is not optional; it is what separates a hotfix from an unreviewed deploy. If the record is refused, the reviewer escalates per the team's escalation path, and the refusal is itself recorded.

**The compressed-pass budget.** Steps 3 through 6 run inside one ten-minute box, and the budget is enforced, not aspirational:

```text
Radius .......... 3 min   (callers, config, co-tenants)
Neighbors ....... 2 min   (visible behavior changes, 3 answers)
Rollback ........ 2 min   (command or value + safety sentence)
Hostile inputs .. 2 min   (the incident input's evil twins)
Reserve ......... 1 min   (anything that surprised the reviewer)
```

A pass that needs more than its line owns a finding or a deferral -- never silence. The budget exists so that "under pressure" has a number: without one, pressure quietly deletes the passes one by one, and the record cannot say which.

**Failure points.**

1. **Urgency theater.** Everything is labeled urgent, and the box compresses for changes that are not incidents. Countermeasure: the commander's confirmation in step 1 is the gate; habitually urgent teams route through Workflow 1 by default.
2. **Symptom shipped as fixed.** The diff quiets the alarm without touching the mechanism; the incident recurs next week with the fix still on the record as "reviewed". Countermeasure: step 2 maps diff to mechanism; a mismatch is a BLOCK, and the recurrence will read the thread that approved it.
3. **Deferred items that never get their full review.** The 72-hour schedule decays into never. Countermeasure: the deferred review is a ticket with an owner and a date, tracked like any other obligation (R-REV-60); the findings ledger lists it, so the gap stays visible.
4. **Rollback skipped because "revert works".** Reverting the fix re-triggering the incident is the exact case step 5 checks. Countermeasure: the one-sentence why-rollback-is-safe is mandatory in the thread.
5. **The second incident.** The fix causes one -- the hostile-neighbor check exists for exactly this. Countermeasure: step 4's three-answer enumeration; the largest legitimate consumer is never assumed unaffected.
6. **Severity softening under pressure.** "It's urgent, so let's call it a WARN." Countermeasure: severities are fixed by the catalog's assignment tests; urgency changes pace, not meaning. A BLOCK under pressure ships only through a recorded conditional approval, never through a relabel.
7. **The skipped security look.** Auth or user data in the diff, and nobody outside the fire watches it. Countermeasure: [H8] -- a second reviewer signs the record before ship; their sign-off is one line and it is the difference between a hotfix and a breach report.

**Exit criteria.** The workflow ends in one of three states:

- **END-SHIP** -- approved plain or conditional, deployed, ledger written, deferred tickets raised, full review scheduled. The record shows what was verified fast and what was deferred, with owners.
- **END-REJECT** -- the diff does not address the stated mechanism, or the rollback story fails the one-way-door check; the thread carries the evidence and the proposed alternative.
- **END-HOLD** -- preconditions missing (no commander, no mechanism statement, diff not hotfix-sized); the thread records what is missing and routes to Workflow 1.

In every state, the deferred record is the workflow's signature output: what was verified in the ten-minute box, what was deferred to tickets, and who owns each deferral. A deploy that bypasses this workflow is not an exit from it -- it is its failure mode, and the postmortem for the next incident will read the thread that should have existed.
## 4. Workflow 3: Dependency-bump review

**Purpose.** The review of a change whose diff is dominated by version numbers: a dependency upgrade, a lockfile refresh, a transitive resolution. The question is threefold: what changed upstream, what does it change for us, and what does the record show we checked? The diff is small and the risk is not in the diff; the risk lives in the range between the old version and the new one, and in the transitive closure the resolver rewrote underneath it. Most of this review happens with the diff closed and the changelog open.

**When to route here.** Lockfile or manifest changes dominate the diff. Near-misses: a bump that requires code changes routes here for the bump and through Workflow 1 for the code, as cross-referenced threads; adding a brand-new dependency for a feature routes to Workflow 1 step 3 (R-REV-13) with this workflow for the dependency itself; pinning a version to dodge an advisory routes here with the advisory as the subject.

**Preconditions.** All of these hold before step 1:

- Old and new versions are stated in the thread, not implied by the lockfile.
- Release notes or a changelog for the full range are reachable; if the project publishes none, that fact is recorded and the deep path is forced.
- CI ran on the bump alone, with no unrelated changes in the same push.
- The advisory database or scan tooling is reachable (R-REV-27), and the license check for the new version can be run or looked up.
- The reviewer knows which environments the dependency is load-bearing in: where it serializes, authenticates, or stores.

**Decision tree.**

```text
Start: dependency bump PR
  |
  v
[D1] Bump classification (semver label vs actual content)?
  |-- patch   --> fast path: steps 1-4, 5, 7
  |-- minor   --> standard path: steps 1-5, 7
  |-- major   --> deep path: steps 1-6, 7, plus API sweep
  |-- unclear --> treat as major until the changelog proves less
  |
  v
[D2] Advisories anywhere in the resolved tree (R-REV-27)?
  |-- yes --> each advisory gets a disposition: fixed by this
  |          bump / not affected with reason / unresolved
  |          unresolved --> END-CHANGES
  |-- no  --> record the scan as run and clean
  |
  v
[D3] Code changes needed to compile or behave?
  |-- yes --> route code through Workflow 1 passes; the bump
  |          merges only with its code (END-SPLIT)
  |-- no
        v
[D4] CI green on the bump alone: tests, build, integration?
  |-- no  --> the failure is the review's subject; diagnose
  |          before any approve
  |-- yes
        v
[D5] License and maintenance posture unchanged or acceptable?
  |-- no  --> the change of license or of maintenance status is
  |          its own finding; decide policy before merging
  |-- yes
        v
Exit per path; step 7 writes the record
```

**Step 1 -- Read the upstream range.**

- Do: read the release notes and changelog for every version between the old pin and the new one, inclusive -- not just the headline release. List the changes that touch APIs we call, defaults we rely on, or behavior we can observe.
- Verify: you can name the range's headline changes in the thread without reopening the notes; the list of changes relevant to our usage is in the thread.
- Record: upstream changes that affect us anchor at our call site, cite R-REV-27 or R-REV-22, and quote the upstream note as the evidence.
- If it fails: notes are unreachable or empty -- record the gap and force the deep path; an unexplained range is reviewed as if every change were breaking.

**Step 2 -- Classify the bump honestly.**

- Do: compare the semver label against what the changelog actually describes. Patches with new flags, minors with removed behaviors, and 0.x releases where the contract is unstable all exist.
- Verify: the classification in the thread matches both the label and the content; a surprise -- a patch with behavior change -- upgrades the path, not just the note.
- Record: mislabeled bumps are NOTE context unless the mislabel hides a breaking change; the hidden break is then the finding, anchored where the break lands.
- If it fails: label and content disagree and the changelog cannot settle which is true -- treat as major; skepticism is cheaper than a rollback.

**Step 3 -- Advisory scan.**

- Do: run the advisory scan for the whole resolved tree -- the direct dependency and every transitive the resolver moved (R-REV-27). Direct-only scans miss the advisories that ride in on the closure.
- Verify: scan output is attached to the thread; each advisory found maps to one of three dispositions: fixed by this bump, not affected with the reason (version range, unused feature, build-time only), or unresolved.
- Record: unresolved advisories are BLOCKs; accepted-risk advisories are WARNs with the acceptance and a re-check date recorded:

```text
[F-001] WARN (R-REV-27)
Where: package-lock.json (transitive: jsonwebtoken 8.5.1)
Why:   GHSA-8cf7-32gw-wr33 (algorithm confusion) remains open in
       the resolved tree; we only sign, never verify with this
       library, so exposure is indirect -- but the tree carries
       the advisory for every future audit.
Fix:   force the transitive to 9.x with an override, or record
       the acceptance with a re-check date. Owner decision,
       recorded either way (R-REV-58).
```

- If it fails: no scan ran because "the tool is slow" -- the bump waits; the scan is this workflow's one non-negotiable and it costs minutes.

**Step 4 -- Lockfile integrity.**

- Do: review what the resolver actually changed using the tool's summary view -- npm diff, cargo tree, go mod graph -- not an eyeball pass over thousands of lines; confirm manifest and lockfile agree; chase any package move the changelog cannot explain.
- Verify: the counts of packages added, removed, and changed are in the thread; every move maps to the bumped dependency's own graph or is explained in the thread.
- Record: unexplained package moves are WARNs anchored at the lockfile entry; a lockfile change that also alters resolver behavior (registry, proxy, constraint) is its own finding.
- If it fails: the lockfile diff is unreadable at this size -- regenerate it in a separate commit so the resolver's decisions are attributable; lockfile churn mixed with a code diff is a split (Law 2).

**Transitive depth.** The closure is where bump reviews are won or lost: a patch to the direct dependency can pull a major of a transitive, and the resolver's resolution is what ships, not the manifest's intention. The move count from step 4 is the honesty metric -- a "small bump" whose resolver moved forty packages is a different review, and the thread says so.

**Step 5 -- Behavioral verification.**

- Do: run the test suite, the build, and the integration suite on the bump alone; for runtime-critical dependencies, run the staging smoke that exercises the dependency's surface we actually use.
- Verify: CI evidence for the head revision is in the thread; the smoke covers the paths where the dependency is load-bearing -- serialization, auth, storage drivers -- not just import success.
- Record: test gaps against the dependency's surface are WARNs citing R-REV-45: the sunny day is tested, the dependency's failure mode is not:

```text
[F-002] WARN (R-REV-45)
Where: tests/integration/ -- no case for redis client 5.x failover
Why:   the bump moves the redis client 4.x -> 5.x; the integration
       suite covers connect-and-read, but reconnect-on-failover --
       the behavior that paged us in January -- has no test on
       either side of the bump.
Fix:   add the failover case to the staging smoke before merge,
       or record the gap as a ticket with an owner; client majors
       have changed reconnect semantics silently before.
```

- If it fails: the suite passes but exercises none of the dependency's surface -- say so in the coverage line; green CI on an unexercised dependency is evidence of nothing.

**Step 6 -- Breaking-change sweep and license posture (deep path).**

- Do: enumerate the APIs of the dependency we call -- from the import list, not from memory -- and check each against the new version's docs or types; note deprecations we rely on and defaults that moved. Check the new version's license and maintenance posture while the docs are open.
- Verify: the used-API list is checked line by line, or a codemod or type-check ran and its output is attached; every removed API we call has its replacement named in the thread, or the code changes route to Workflow 1. License is unchanged or the change is a policy decision, not an accident.
- Record: each break is a finding anchored at our call site, and the Fix names the replacement and its cost:

```text
[F-003] BLOCK (R-REV-22)
Where: src/export/pdf_writer.py:44 - render()
Why:   the PDF wrapper removes the constructor's margin arguments
       in 4.x (upstream removal, changelog entry quoted in
       thread); our margins silently revert to defaults and the
       invoice layout breaks on first production render.
Fix:   port to the new options object (wrapper docs, section
       "page setup") and add a layout snapshot test; one
       afternoon.
```

License and maintenance findings are quieter but real; they anchor at the manifest and carry the policy question:

```text
[F-004] NOTE (R-REV-13)
Where: package.json -- left-pad-pattern dependency, last release
       4 years ago
Why:   the maintained fork has moved; upstream is one maintainer
       with no releases since 2021 and an open advisory fixed
       only in the fork. No behavior claim -- this is posture.
Fix:   migrate to the fork in a separate bump, or record the
       acceptance; the posture belongs in the record so the next
       bump starts from truth.
```

- If it fails: the dependency ships no types and thin docs -- write the smallest calling program against the new version and run it; evidence over assumption.

**Step 7 -- Record and exit.**

- Do: write the record: versions (old, new, resolved-tree delta counts), classification, scan result, test evidence, license posture, coverage line, findings ledger.
- Verify: the record answers, for a stranger and without re-running anything, the three questions of the purpose: what changed upstream, what does it change for us, what did we check.
- Record: the verdict block for a bump takes this shape:

```text
Verdict: approve. Bump request/utils 2.31 -> 2.32 (patch; content
matches label). Advisory scan: run, clean, output attached.
Lockfile: 3 transitive moves, all explained. License: unchanged.
CI green on the bump alone; smoke exercised the serialization
path. Coverage: steps 1-5 run; step 6 not run (patch path,
stated). Reviewed revision 41ba02.
```

- If it fails: any record field cannot be filled -- that field names the next action; a bump approved with an unfilled scan field is an unapproved bump wearing an approve.

**Failure points.**

1. **Trusting the semver label.** Patches with behavior changes and 0.x releases with unstable contracts break the label's promise. Countermeasure: step 2 compares label to content, and disagreement upgrades the path.
2. **Eyeballing the lockfile diff.** Four thousand resolved lines hide the one mistaken or malicious move. Countermeasure: summary views and move counts; every move explained or challenged.
3. **Scanning only the direct dependency.** Advisories live in the transitive closure the resolver rewrote. Countermeasure: step 3 scans the whole tree and attaches the output.
4. **Green CI as the whole review.** Suites that never exercise the dependency pass every version of it. Countermeasure: step 5 names the load-bearing surface and verifies the smoke covers it.
5. **Bumps smuggled with code.** The "bump" PR carries a refactor that changes behavior; when CI fails, nobody knows which half did it. Countermeasure: preconditions require the bump alone; mixed diffs split (Law 2).
6. **The record skipped because "it's just a bump".** Six months later nobody knows which bumps were scanned, or against which advisories. Countermeasure: step 7's record is the exit; without it the review did not end.
7. **License drift unnoticed.** A major bump that switches to a non-permissive license merges for the feature and surfaces as a legal question a year later. Countermeasure: step 6 checks posture while the docs are open; the finding is cheap before the merge and expensive after.

**Exit criteria.**

- **END-APPROVE** -- classification, scan, and verification recorded; the deep path also shows the API sweep and the license posture; ledger written.
- **END-CHANGES** -- an advisory is unresolved, or a breaking API is in use without its replacement; the thread names exactly what must change.
- **END-SPLIT** -- the bump needs code changes or shares a diff with them; two threads, cross-referenced, each with its own record.
- **END-WAIT** -- release notes unreachable or the scan could not run; the bump is not approved blind, because an unexplained range is reviewed as if every change were breaking, which usually means waiting.

A bump whose record survives should let the next person answer "why are we on this version" in ten seconds. That question arrives more often than any other about dependencies, and only the record answers it.

## 5. Workflow 4: Security-sensitive change review

**Purpose.** The review of a change that touches authentication, authorization, sessions, secrets, cryptography, or any boundary between trust domains. The question is attacker-shaped: what can an attacker do with this change that they could not do before it? Depth replaces speed here -- this is the long look (Law 9), security findings outrank style findings (Law 14), and the passes below are probes with evidence, not checkmarks on a list.

**When to route here.** The diff touches login, tokens, session lifecycle, permission checks, secret handling, or cryptography; introduces an input from outside the trust boundary; or adds an access path to user data. Near-misses: a feature with one new endpoint routes here for that endpoint's surface and through Workflow 1 for the rest; AI-generated code that handles input routes to Workflow 7 with this workflow's passes embedded; a config value that changes auth timeouts routes here for the value and Workflow 8 for the file.

**Preconditions.** All of these hold before step 1:

- A second reviewer is assigned from the start (Law 15: the second reviewer changes the outcome; for this workflow it is not optional).
- The trust-boundary map for the touched area exists, or the review begins by building it: the actors, what they control, where their inputs cross.
- The security-relevant test suites are identified: authz tests, injection cases, session tests.
- The reviewer has a production-identity equivalent -- a staging tenant, a test principal -- able to run denial tests.
- The incident-response contact is known, in case the review surfaces an actively exploitable defect in already-shipped code.

**Decision tree.**

```text
Start: security-routed change
  |
  v
[Q1] Which surfaces does the diff touch?
  |    (authn | authz | session | secrets | crypto | new input
  |     | new exposure)
  |
  v
[Q2] Active exploitation of related shipped code suspected?
  |-- yes --> pause the review; escalate to incident response;
  |          resume after the live question is owned
  |-- no
        v
[Q3] New trust boundary crossed, or new crossing built?
  |-- yes --> full pass: steps 1-8; second reviewer mandatory
  |-- no  --> focused pass on the touched surface only; the
  |          coverage line names the surfaces skipped
  |
  v
[Q4] Any step surfaces a design-level flaw (wrong owner, wrong
  |  boundary, trust placed client-side)?
  |-- yes --> stop line review; design discussion first (Law 3)
  |-- no
        v
Steps 1-8 in order -> attack-case tests -> verdict
  |
  v
[Q5] BLOCKs found?
  |-- yes --> END-CHANGES; re-review includes both reviewers
  |-- no  --> END-APPROVE with both reviewers on the record
```

**Step 1 -- Inventory surfaces and actors.**

- Do: list what the diff touches and who can reach it: anonymous users, authenticated users of any tenant, service accounts, admins, internal callers. For each input the change reads, name the boundary it crosses (R-REV-23).
- Verify: the actor-input table is in the thread; every input carries a boundary label; no input is marked trusted because the frontend validates it.
- Record: the table itself is context. An input without a boundary label is a finding waiting for its sink -- record it as a question (R-REV-51) if the sink is unclear, or carry it into step 2.
- If it fails: the actors cannot be enumerated because the deployment topology is unclear -- record the unknown; unenumerated surfaces are reviewed as attacker-controlled until proven otherwise.

**Step 2 -- Follow every input to its sink.**

- Do: for each input, trace the path from entry to use: validation points, transformations, and the sink where it lands -- query, command, template, redirect, log. Verify validation is owned server-side (R-REV-09).
- Verify: each sink's encoding or parameterization is named; each validation point's owner is server code; the trace is written down -- an untraced input is an unreviewed input.
- Record: sink findings cite R-REV-23 with the sink as the anchor and the traced path as the evidence:

```text
[F-001] BLOCK (R-REV-23)
Where: src/reports/export.py:52 - build_query()
Why:   "sort" arrives from the query string, passes a whitelist
       at the controller, then lands in a string-built ORDER BY
       clause. The whitelist covers column names, but the value
       is concatenated, so a comma in the sort field escapes
       into clause injection (tested: sort=name,(select 1)
       parsed as two terms).
Fix:   map sort keys to server-chosen clauses, or quote the
       value as an identifier; add the escape case to the
       injection tests.
```

- If it fails: the sink is third-party -- a library call, a subprocess -- read that boundary's handling in its source or docs; "the library sanitizes" is a claim to verify, not to assume.

**Step 3 -- Object-level authorization.**

- Do: check every new access path for the object-level predicate: not "can this user access documents" but "can this user access this document" (R-REV-24).
- Verify: for each fetch-by-reference the change adds, an ownership or tenant predicate exists at the fetch or immediately after it; a denial test with a foreign reference ran, and its output is in the thread.
- Record: missing object-level checks are BLOCKs; the anchor is the fetch, the evidence is the query and the missing predicate, and the attack is stated plainly:

```text
[F-002] BLOCK (R-REV-24)
Where: src/api/attachments.py:38 - get_attachment()
Why:   the handler fetches by attachment_id with no owner
       predicate; attachments are globally addressable. Verified:
       a foreign team's attachment served against a session from
       another tenant (curl transcript in thread).
Fix:   scope the fetch to the session tenant, or fetch-then-check
       ownership; add foreign_id_denied to the authz tests.
```

- If it fails: the author says middleware handles it -- find the middleware check and name what it covers; route-level authentication is not object-level authorization, and the difference is this step's whole point.

**Step 4 -- Secrets.**

- Do: scan the diff for credential-shaped values: tokens, keys, passwords, connection strings with credentials, high-entropy literals; check the logs and error surfaces for what they would emit on failure (R-REV-25, R-REV-29).
- Verify: no secret-shaped literal sits in the diff; secrets come from the secret store or environment; error paths log identifiers, not payloads; the log destinations the change writes to are named, and their audiences known.
- Record: a secret in the diff is a BLOCK whose Fix begins with rotation, not deletion -- the value is already in history:

```text
[F-003] BLOCK (R-REV-25)
Where: config/staging.env:12 - SMTP_PASSWORD
Why:   a live SMTP credential committed as a literal; the value
       matches the staging secret-store entry. Presence in git
       history means removal from the tip is not remediation.
Fix:   rotate the credential, replace the literal with a
       placeholder the deploy pipeline fills, and record the
       rotation date in the thread.
```

- If it fails: a value looks like a secret but the author says it is a fixture -- verify the claim against the environment that will run the code; fixture values shaped like production credentials ship to production-shaped mistakes.

**Step 5 -- Output encoding and injection.**

- Do: for each sink found in step 2, check the encoding matches the rendering context -- HTML body, attribute, JS, URL, SQL, shell; check query construction is parameterized and command construction avoids shell interpolation (R-REV-26).
- Verify: each sink's encoding is named in the thread with its mechanism -- template auto-escape, parameterized driver, identifier quoting; unparameterized queries and shell-true calls are findings, not questions.
- Record: injection findings follow the step 2 shape, anchored at the sink; the Why shows the crafted input that demonstrates the escape.
- If it fails: encoding is claimed by a framework default -- confirm the default applies to this sink; raw-HTML blocks, attribute contexts, and dynamically assembled SQL sit outside the defaults constantly.

**Step 6 -- Authentication and session.**

- Do: treat any authn or session change as security-critical by default (R-REV-28): enumerate what changes about token issuance, validation, lifetime, revocation, and session fixation posture; check every new anonymous path for a rate limit and a replay story (R-REV-30).
- Verify: the lifecycle enumeration is in the thread; the behavior of tokens issued before the change is stated -- accepted, invalidated, or graced; new endpoints show limiter configuration; replay-sensitive operations are idempotent or nonce-bound.
- Record: session findings cite R-REV-28; exposure findings cite R-REV-30 with the amplification math in the Why:

```text
[F-004] WARN (R-REV-30)
Where: src/api/password_reset.py:71 - request_reset()
Why:   the reset endpoint is unauthenticated with no rate limit;
       each request costs one email send, so one client can
       amplify into a mail bomb against arbitrary addresses, and
       the response differs for known vs unknown accounts, which
       is an enumeration signal.
Fix:   rate limit per source and per target, uniform response
       body, and a delay floor; cost is a limiter config and one
       branch.
```

Lifetime and audience changes get their own record even when they look routine:

```text
[F-005] BLOCK (R-REV-28)
Where: src/auth/session.py:64 - SESSION_TTL
Why:   the session TTL moves from 24h to 30d "for mobile UX";
       revocation still lives in the old TTL -- the purge job
       scans by expiry, so sessions revoked server-side stay
       valid up to 30 days. The change widens the window an
       attacker holds a stolen session.
Fix:   pair the TTL with server-side revocation that does not
       depend on it (denylist or version check), or keep 24h and
       add refresh tokens; the record needs the revocation story
       either way.
```

- If it fails: the change shortens a lifetime or widens an audience "temporarily" -- temporary security postures become permanent; the record demands the revert condition in writing.

**Step 7 -- Failure behavior and exposure.**

- Do: check failures are informative inside and quiet outside (R-REV-29): stack traces, SQL fragments, and internal hostnames must not cross the boundary; check new exposure surfaces -- debug endpoints, verbose modes, new ports -- for their own gates.
- Verify: the error paths the change adds or touches were followed to what the client actually sees; any debug capability ships behind an explicit flag whose default is recorded.
- Record: leak findings anchor at the error construction site; the Why names the internal detail and the audience that would receive it:

```text
[F-006] WARN (R-REV-29)
Where: src/api/orders.py:120 - exception handler
Why:   the new handler returns str(e) to the client on 500; for
       database errors this includes the table name, constraint
       name, and occasionally the failing values. Internal shape
       becomes external enumeration help.
Fix:   log the full error server-side with a request ID, return
       the ID and a generic message; cost is four lines.
```

- If it fails: the leak sits in an existing handler the change merely touches -- still a finding; a change owns the lines it edits, and edited lines get the full check.

**Step 8 -- Attack-case tests and verdict.**

- Do: turn the review's attack cases into tests -- denial cases from step 3, escape cases from steps 2 and 5, abuse cases from step 6 (R-REV-45); write the verdict with both reviewers named; write the ledger and the coverage line.
- Verify: each attack case from steps 2-7 has a test proving the denial, or a recorded reason it cannot exist yet with a ticket and an owner; both reviewers' approval is on the record; the coverage line names the surfaces reviewed and skipped.
- Record: the verdict block names the threat model considered, not just the passes run:

```text
Verdict: approve. Threat model: authenticated cross-tenant user,
anonymous bot, malicious tenant admin. Attack-case tests added:
foreign_id_denied, sort_injection_blocked, reset_flood_limited.
Coverage: full pass, all surfaces; skipped none. Reviewers:
@reviewer-1, @reviewer-2. Reviewed revision 5cc81e.
```

- If it fails: an attack case has no test and no ticket -- the verdict does not close; approve means verified (R-REV-57), and an unproven denial is unverified.

**Failure points.**

1. **The checkmark review.** Every step run, nothing probed; the review certifies the checklist, not the attacker. Countermeasure: each step's Verify demands an artifact -- a transcript, a denial output, a trace; a step without an artifact did not run.
2. **Client-side trust.** Validation and authorization assumed from the frontend or a gateway. Countermeasure: R-REV-09 makes the server the owner; step 2 names the server-side check behind every claim.
3. **Route-level confused with object-level.** Authentication at the route read as authorization at the object. Countermeasure: step 3's denial test with a foreign reference is the proof; middleware claims must name their scope.
4. **The secret that entered history.** Deleted from the tip, alive in the log. Countermeasure: step 4's Fix begins with rotation; deletion is cleanup, not remediation.
5. **Single-reviewer approval.** Speed pressure drops the second reviewer. Countermeasure: Law 15 is a precondition here, not a suggestion; an approve with one reviewer on a security change is a process BLOCK on its own record.
6. **"We'll add rate limits later."** A WARN with no owner, no ticket, no date. Countermeasure: R-REV-58 forces the disposition; later is a date or it is nothing.
7. **The routine-looking session change.** A TTL or audience tweak reviewed as config when it quietly moves the revocation story. Countermeasure: step 6's lifecycle enumeration runs on every session change, however small; the F-005 shape is the record it produces.

**Exit criteria.**

- **END-APPROVE** -- all steps verified with artifacts, attack-case tests present or ticketed with owners, both reviewers on the record, coverage and ledger written.
- **END-CHANGES** -- any BLOCK; the re-review runs on the delta with both reviewers again.
- **END-ESCALATE** -- a design-level flaw -- trust placed client-side, wrong boundary owner, a missing boundary -- line review stops, the thread moves to design, and the record shows why the line-level passes did not run.
- **END-WAIT** -- the actor or topology inventory cannot be built; unknowns are recorded and reviewed as attacker-controlled until proven otherwise. Waiting is the honest state; assuming is the failure.
## 6. Workflow 5: Performance-impacting change review

**Purpose.** The review of a change that sits on a hot path or adds measurable load: query paths, caches, serialization, per-request work, batch jobs, concurrency. The question is numeric: what does this cost at production scale, and what evidence says so? The hot path deserves the long look (Law 9), adjectives are not evidence (R-REV-33), and correctness is never traded silently for speed. Every verdict in this workflow ends in a number or in a named waiting state that demands one.

**When to route here.** The diff touches code a dashboard attributes load to, adds a query to a per-request path, changes a cache, adds an accumulation, or claims an improvement. Near-misses: bounded work on a cold path routes to Workflow 1 step 6 as a triage; a performance fix born from an incident routes to Workflow 9 with this workflow's measurement steps embedded; a benchmark-only PR -- no product code, all harness -- routes here too, because the methodology is the diff.

**Preconditions.** All of these hold before step 1:

- A baseline measurement exists for the parent revision, or can be taken before the change lands.
- Production-shaped data or a documented fixture; the CI fixture's row counts are stated and honest.
- The benchmark methodology is recorded and reusable (R-REV-36): workload, data shape, hardware, repetitions.
- Profiling access: a staging environment, or the production-safe profiling path.
- The team's regression threshold is stated: the number a WARN becomes a BLOCK past, so the verdict has a ruler.

**Decision tree.**

```text
Start: perf-routed change
  |
  v
[P1] Path classification?
  |-- hot (per-request / high-frequency) --> steps 1-8;
  |      measurement mandatory at steps 2 and 7
  |-- warm / batch --> steps 1-8 with sampling; bounds still
  |      mandatory
  |-- cold --> return to Workflow 1 with the triage result
  |
  v
[P2] Baseline and after measurements available?
  |-- no  --> request or take them; hold the verdict (R-REV-33)
  |-- yes
        v
Steps: 1 load claim -> 2 query audit -> 3 bounds -> 4 caches
  -> 5 concurrency -> 6 allocation -> 7 benchmark review
  -> 8 verdict with numbers
  |
  v
Regression past the stated threshold without a disposition?
  |-- yes --> END-CHANGES
  |-- no
        v
END-APPROVE, or END-MEASURE while numbers are pending
```

**Step 1 -- State the load claim.**

- Do: write down what the change claims to improve or what it risks costing, in one sentence with a number or a named metric: "cuts export p95 from 11s to under 3s" or "adds two queries per request on the feed path".
- Verify: the claim is falsifiable -- it names the metric, the workload, and the direction. A claim that cannot fail cannot be verified either.
- Record: the claim is thread context, not a finding; the verdict will compare it against step 7's measurements.
- If it fails: no claim exists because "it's just a refactor" -- refactors on hot paths are load changes; ask for the claim (R-REV-51) and classify the path before proceeding.

**Step 2 -- Query audit.**

- Do: match every new or changed query to its index and a row estimate; chase the N+1 shapes -- one query per item in a loop, lazy loads inside serializers, per-row existence checks (R-REV-31).
- Verify: each query's plan or index listing is attached or summarized; the estimate names its source (EXPLAIN, table stats, the fixture); loops containing queries are counted, not hand-waved.
- Record: query findings anchor at the loop or the query; the Why carries the counts and the data shape that produces them:

```text
[F-001] BLOCK (R-REV-31)
Where: src/services/feed.py:201 - build_feed()
Why:   one query per follow inside the page loop (N+1); profile
       shows 180 queries per request at the median account. The
       index on (follower_id, created_at) is unused because the
       query orders by a computed column.
Fix:   rewrite to one join, or batch follows per page; either
       way attach the EXPLAIN for the new plan. Cost: a day
       including the production-shaped fixture test.
```

- If it fails: no index matches the query's shape -- that is the finding even if the query is fast today; state the row count at which it stops being fast.

**Step 3 -- Bounds.**

- Do: bound every list, loop, and accumulation the change creates: page sizes, loop trip counts, buffer caps, queue depths (R-REV-32). Name the source of each bound -- config, upstream contract, physical limit.
- Verify: every unbounded collection is either bounded upstream with the bound named, or it is a finding; accumulations that grow with tenant size carry the largest-tenant number in the thread.
- Record: bound findings anchor at the accumulation; the Why carries the growth source and the largest observed input:

```text
[F-002] WARN (R-REV-32)
Where: src/api/search.py:77 - search_documents()
Why:   the result list accumulates with no page cap; the largest
       tenant holds 240k documents, so one request can build a
       240k-element list before serialization.
Fix:   cap at the page size and paginate; cost is a second query
       for the total count. Ticketable if search is capped
       upstream at fifty rows -- say which in the disposition.
```

- If it fails: no bound can be named -- that is the finding; an unbounded accumulation on a hot path routes the diff to END-CHANGES, not to a note.

**Step 4 -- Caches.**

- Do: review caches for correctness first, benefit second (R-REV-34): invalidation on write, TTL backstop, stampede behavior on cold start, and the staleness window each cached value implies.
- Verify: the invalidation path exists and a test exercises write-through or invalidation on the affected keys; the staleness window is stated in seconds or events, not described as "short".
- Record: cache findings cite R-REV-34; correctness failures (stale reads after writes, negative caching of transient errors) are BLOCKs; benefit questions are measurement items for step 7:

```text
[F-003] BLOCK (R-REV-34)
Where: src/services/pricing.py:88 - get_price()
Why:   the new cache keys on product_id only, but price varies
       by region; a write in region B does not invalidate
       region A's entry, so cross-region orders can see the old
       price until TTL (15 min). Stale money is worse than slow
       money.
Fix:   key on (product_id, region), or invalidate on write for
       all region keys; the TTL backstop stays as the second
       line of defense.
```

- If it fails: the benefit is claimed but no measurement exists -- the cache review suspends on benefit until step 7 supplies numbers; correctness findings do not wait for measurements.

**Step 5 -- Concurrency and blocking.**

- Do: keep blocking operations out of asynchronous and request threads (R-REV-35): synchronous IO on an event loop, unbounded locks, sleeps inside request handling; size and order the locks the change takes.
- Verify: each new lock names its scope and expected hold time; no new synchronous call sits inside the event loop or the request path without a stated mitigation; shared state touched concurrently has an idempotency or ordering story (R-REV-18 applies here too).
- Record: blocking findings anchor at the call site; the Why names the thread or loop that blocks and what it blocks:

```text
[F-004] BLOCK (R-REV-35)
Where: src/web/ingest.py:120 - handle_event()
Why:   the handler calls the S3 client synchronously inside the
       asyncio request path; each upload blocks the loop for
       200-800ms, and the loop serves every other tenant's
       requests meanwhile.
Fix:   move the upload to the task queue, or wrap in
       run_in_executor with a timeout; either keeps the loop
       responsive. Cost: one indirection and a retry policy.
```

- If it fails: the hold time cannot be bounded -- that unboundedness is the finding; locks without bounds are deadlocks on a timer.

**Step 6 -- Allocation and memory.**

- Do: check allocations the change creates per request or per item: large buffers, copies of large collections, string building in loops, accumulate-then-serialize where streaming would do.
- Verify: each large allocation names its size and its lifetime; anything that grows with input size was bounded in step 3; peak-memory behavior for batch jobs is stated against the worker's limit.
- Record: allocation findings carry the multiplier (per item, per request, per tenant) and the largest input, so the reviewer of the next change can re-verify without re-measuring.

```text
[F-005] WARN (R-REV-32)
Where: src/jobs/report_build.py:66 - assemble()
Why:   the report body is accumulated as one string across a
       loop over up to 90k rows; peak RSS reaches the worker's
       2 GB limit at the largest tenant and the job is OOM-
       killed at 87% completion, losing the whole run.
Fix:   stream sections to the output file as they are built, or
       chunk the accumulation at 10k rows; cost is a writer
       abstraction and a test at production shape.
```

- If it fails: the multiplier is unknown -- measure once, write the number down; a multiplier recorded in the thread outlives the session that took it.

**Step 7 -- Benchmark review.**

- Do: review the benchmark the way code is reviewed (R-REV-36): workload realism, data shape versus production, repetitions and variance, warm-up handling, and what the numbers compare -- baseline on the same harness, same data, same hardware.
- Verify: baseline and after numbers are attached with the methodology; the comparison isolates the change (no parallel deploys, no different fixture); improvements reproduce -- a stranger following the methodology gets the same sign, if not the same digit.
- Record: methodology flaws are findings like any other, anchored at the harness:

```text
[F-006] WARN (R-REV-36)
Where: bench/export_bench.py:31 - run_suite()
Why:   the harness seeds 500 rows; production median is 12k. The
       reported 4x speedup does not extrapolate -- the win is in
       a batch path that only engages past 1k rows, so the bench
       never exercises the claimed improvement.
Fix:   seed the bench from the production shape file and re-run
       both sides; attach the two tables. Cost: an hour.
```

- If it fails: no benchmark exists and the path is hot -- the verdict holds at END-MEASURE; R-REV-33 demands measurement before accepting or rejecting the tradeoff, and the reviewer's intuition is not a measurement.

**Step 8 -- Verdict with numbers.**

- Do: state the verdict with the numbers attached: measured improvement or cost, fixtures used, variance, and the threshold the team set for regressions; collect dispositions for every WARN (R-REV-58); write coverage and ledger.
- Verify: the record's numbers match the attachments; every regression past threshold has a disposition -- accepted with an owner, ticketed with a date, or the diff changes; the coverage line names the passes run.
- Record: the verdict block leads with the numbers, because the next reviewer will argue with them:

```text
Verdict: approve. Export p95: 11.2s -> 2.9s at production shape
(bench tables attached; run twice, variance 4%). Feed path:
+0 queries (join replaces the N+1). Open WARN F-005 fixed in
revision 8de12f (streaming writer landed). Coverage: full pass,
hot path; skipped none. Reviewed revision 8de12f.
```

- If it fails: the numbers and the claim disagree and the author wants to ship on the claim -- the claim loses; R-REV-33 puts measurement between opinion and merge, both directions.

**Failure points.**

1. **Micro-benchmark theater.** A harness measures the wrong thing convincingly. Countermeasure: step 7 reviews methodology as evidence, and the fixture's shape is compared to production before the numbers are read.
2. **Debates without measurement.** Two reviewers argue "fast enough" from intuition. Countermeasure: R-REV-33 ends the argument; the verdict holds until a number exists.
3. **Correctness traded silently for speed.** A cache or a denormalization ships for the win and nobody prices the staleness. Countermeasure: step 4 prices correctness first; the tradeoff, if accepted, is accepted in writing.
4. **CI fixtures too small to catch N+1s.** Twelve-row fixtures make every query plan look fine. Countermeasure: production-shaped fixtures in the perf suite; the fixture's row counts are a precondition of this workflow.
5. **Numbers that live in Slack.** Measurements taken, improvements claimed, evidence gone. Countermeasure: step 8 attaches the numbers to the thread; the record is where measurements live or nowhere.
6. **The regression accepted with no disposition.** A measured regression noted, then forgotten. Countermeasure: R-REV-58 -- every open WARN ends the thread with an explicit disposition, and a past-threshold regression is never a NOTE.
7. **The threshold that was never set.** "Is 8% slower acceptable?" asked after the measurement, answered by whoever argues last. Countermeasure: the preconditions require the threshold up front; the ruler exists before the measurement, or the measurement decides nothing.

**Exit criteria.**

- **END-APPROVE** -- claims verified by measurement, bounds and cache correctness verified, benchmark methodology reviewed, dispositions collected, coverage and ledger written.
- **END-CHANGES** -- a past-threshold regression without a disposition, an unbounded accumulation on a hot path, or blocking IO in the request thread without mitigation.
- **END-MEASURE** -- the verdict held pending baseline or after measurements; the thread names the measurement request, the owner, and the date. This is a named waiting state, not a stall: no approve leaves it without numbers.

The workflow's signature is in its verdicts: every one ends in a number, and every number has a methodology attached. A performance review whose thread has no numbers in it did not happen.

## 7. Workflow 6: UI change review with the accessibility pass

**Purpose.** The review of a change that alters what users see or interact with: templates, components, styles, interaction handlers, design tokens. The question is human: does it work for everyone who will use it, in every state of the screen? The accessibility pass is this workflow's core, not an appendix -- the users it protects are the ones least able to route around a defect, and the six a11y rules below are run as probes with evidence, not as a score.

**When to route here.** The diff touches anything rendered: components, pages, styles, interaction logic, iconography, motion. Near-misses: API changes that only move data route to Workflow 1; copy-only changes route to Workflow 8 unless they change interaction; a UI change born from an incident routes to Workflow 9 with this workflow's a11y passes embedded; design-token-only changes route here because tokens are where contrast defects hide.

**Preconditions.** All of these hold before step 1:

- The state grid is enumerable: default, loading, empty, error, overflow, and the narrow or dense layouts the component must survive.
- A keyboard and a screen reader are available to the reviewer -- real, or the team's documented automated equivalents (tab-order dumps, focus-trap tests).
- Contrast tooling is at hand, and the themes the change must hold in are listed.
- The interaction spec exists, or the author's intent statement does: what this is supposed to do, for whom.
- The review environment can render the change: storybook, staging, or a local run -- screenshots supplied by the author are inputs, not the environment.

**Decision tree.**

```text
Start: UI change
  |
  v
[U1] All states designed? (default, loading, empty, error,
  |  overflow, narrow)
  |-- no  --> the missing states are findings (R-REV-45 applied
  |          to UI); request designs before line review
  |-- yes
        v
[A1 keyboard + focus] --> [A2 semantics] --> [A3 contrast]
        |
        v
[A4 dynamic + focus management] --> [A5 non-text content]
        |
        v
[A6 motion, timing, reflow]
        |
        v
[U8] Responsive + i18n smoke --> verdict
  |
  v
Any BLOCK?  -- yes --> END-CHANGES (a11y BLOCKs are not WARNs)
  |-- no
        v
END-APPROVE, a11y coverage stated per pass
```

**Step 1 -- Intent and states.**

- Do: read the intent, then enumerate the states: what renders, what is focusable, what announces in each of them; note which states the diff adds versus restyles.
- Verify: the state grid in the thread has a row per state and a column per question -- renders, focusables, announces; no state is "not designed yet" once review starts.
- Record: missing states are findings citing R-REV-45, anchored at the component; the Fix names the state and its minimum viable behavior, not a full redesign.
- If it fails: the states cannot be enumerated because the behavior is genuinely undecided -- stop before line review; undecided interaction is design work (Law 3), and reviewing lines against an undecided behavior reviews a guess.

**Step 2 -- A1: keyboard and focus.**

- Do: put the mouse away and tab through the changed surface, end to end: every interactive control reachable, order sensible, focus visible at every stop, no trap without an escape (R-REV-37).
- Verify: the tab transcript is in the thread or the dump is attached; each stop names the focused control; the focus indicator was seen, not assumed from CSS presence.
- Record: keyboard findings cite R-REV-37 and anchor at the control that breaks the loop:

```text
[F-001] BLOCK (R-REV-37)
Where: src/components/InviteDialog.tsx:44 - InviteDialog
Why:   the confirm button is keyboard-reachable, but focus stays
       on the trigger after the dialog opens; Enter then
       re-submits the hidden form. Keyboard-only pass: two tabs
       after open land on page body, not the dialog.
Fix:   move focus into the dialog on open and restore it on
       close (pairs with A4, R-REV-40); test both directions.
```

- If it fails: the control is unreachable by keyboard entirely -- that is a BLOCK on the first finding, not a WARN; a control some users cannot operate is a control half the team did not review.

**Step 3 -- A2: semantic structure.**

- Do: check labels, roles, headings, and landmarks (R-REV-38): every input labeled and the label linked; roles honest -- a clickable div is not a button; heading order sane; the page's landmark structure survives the change.
- Verify: the screen reader's navigation dump (or the DOM audit) is attached; each changed control reads back its name, role, and state -- the three things a screen reader user gets first.
- Record: semantics findings cite R-REV-38; the anchor is the element, the Why is what a screen reader user hears instead of the intended meaning:

```text
[F-002] WARN (R-REV-38)
Where: src/components/UsageChart.tsx:81 - legend
Why:   the legend items are spans with color chips; a screen
       reader announces "text, text, text" with no association
       to the series they label. Sighted users pair color to
       series; screen reader users get five unattached strings.
Fix:   use a definition list with aria-describedby to the series
       summaries, or role="list" with listitem labels; either
       keeps the visual design.
```

- If it fails: the fix would require a component rewrite -- check the smallest sufficient structure first (R-REV-08); most role fixes are attribute changes, and rewrites are the exception.

**Step 4 -- A3: contrast.**

- Do: measure contrast on text and meaningful graphics in every theme the change ships in (R-REV-39): body text, muted text, placeholder text, focus indicators, chart edges, icon-on-background.
- Verify: computed ratios are attached -- a checker's output or the token math -- for each pairing; nothing is judged by eye; the de-emphasized elements are measured too, because they are where the failures live.
- Record: contrast findings cite R-REV-39 with the measured ratio as the evidence; the threshold (4.5:1 normal text, 3:1 large text and UI edges) is named against the measurement:

```text
[F-003] WARN (R-REV-39)
Where: src/styles/tokens.css:29 -- --text-muted in dark theme
Why:   muted text measures 3.9:1 in dark theme against its new
       background (checker output attached); passes in light
       theme at 5.1:1. Muted is used for helper text under
       inputs -- exactly the text users must read when a form
       rejects them.
Fix:   darken the token one step to reach 4.5:1 in dark theme,
       or scope the darker value to the dark theme block; the
       light theme stays.
```

- If it fails: the ratio is close (within 0.3) and the element is decorative -- check decorative honestly; "decorative" means hidden from assistive tech, not merely unimportant to sighted users.

**Step 5 -- A4: dynamic changes and focus management.**

- Do: exercise the live behavior: async updates that arrive after render, view transitions, dialogs opening and closing, toasts, inline errors (R-REV-40).
- Verify: async changes announce (live region or equivalent, tested with the screen reader or its dump); route or view changes move focus deliberately; dialogs trap focus on open and restore it on close; inline errors receive focus or announce.
- Record: dynamic findings cite R-REV-40; the anchor is the transition point -- the open handler, the render-on-response, the toast fire:

```text
[F-004] BLOCK (R-REV-40)
Where: src/pages/Settings.tsx:120 - onSave()
Why:   save failures render an inline error banner at the top of
       the form with no announcement and no focus move; a screen
       reader user on the submit button hears silence and
       cannot know the save failed. Verified: live region absent,
       focus unchanged on error.
Fix:   announce the error via a polite live region and move
       focus to the first invalid field; test the failure path
       (R-REV-45), not only success.
```

- If it fails: the announcement works in one screen reader only -- record which were tested; announcement behavior varies, and the coverage line names what was verified on which stack.

**Step 6 -- A5: non-text content.**

- Do: check alternatives for non-text content and meaningful sensory cues (R-REV-41): images have alternatives at the right weight -- none for decorative, short for simple, described for complex; icons have accessible names; meaning never rides on color alone.
- Verify: each meaningful image and icon's alternative is in the dump; every chart and status that uses color also carries a second cue -- pattern, label, text; the decorative images are actually hidden from assistive tech.
- Record: alternatives findings cite R-REV-41; the Why states what the user gets instead of the meaning, and the Fix names the right weight of alternative rather than "add alt text" to everything.

```text
[F-005] WARN (R-REV-41)
Where: src/components/StatusPill.tsx:23 - render()
Why:   job state is conveyed by pill color alone: green means
       passing, amber degraded. Color-blind users and users of
       grayscale e-readers see six identical pills; the state
       word inside the pill is present but styled as decorative.
Fix:   keep the color, add the state word as real content (it
       already exists -- stop hiding it), and pair with an icon
       shape; cost is one style line.
```

- If it fails: the author proposes alt="image" everywhere -- alternative of the wrong weight is the same defect with better optics; the Fix names the content role first, the attribute second.

**Step 7 -- A6: motion, timing, reflow.**

- Do: check motion, timing, and reflow limits (R-REV-42): animations respect reduced-motion preference; no time limit without an extension mechanism; reflow at 320px width without horizontal scroll; content survives 200 percent zoom.
- Verify: the reduced-motion behavior was observed with the setting on; the time-limited interactions name their extension; the narrow-viewport and zoom screenshots or dumps are attached.
- Record: motion findings cite R-REV-42; the anchor is the animation or timer definition; the Why names the user the limit excludes -- vestibular triggers, motor-limited readers, magnification users:

```text
[F-006] WARN (R-REV-42)
Where: src/components/Tour.tsx:51 - step timing
Why:   the onboarding tour auto-advances every 6 seconds with no
       pause control; slow readers and screen-reader users lose
       steps, and the reduced-motion path removes the animation
       but not the timer.
Fix:   advance on user action, or add a pause button and honor
       prefers-reduced-motion by disabling auto-advance; cost is
       one state flag.
```

- If it fails: motion is "subtle enough to skip" -- subtle is a measurement, and the reduced-motion path is a few lines either way; the pass runs because the check is cheap, not because the risk is large.

**Step 8 -- Responsive and i18n smoke, then verdict.**

- Do: run the smoke that survives every UI review: the longest localized string in each constrained slot, the overflow state, the empty and error states with real content shapes; then write the verdict.
- Verify: layout survives the longest string without clipping or collision (the German compound noun test, or the measured longest string); the states from step 1 all render with their real content; the verdict names the a11y passes run and the environments tested.
- Record: the verdict block lists the six a11y passes explicitly, because an unstated skip reads as a completed pass:

```text
Verdict: approve. A11y: A1 keyboard pass run (tab transcript
attached); A2 semantics run (navigation dump attached); A3
contrast run (ratios attached, both themes); A4 dynamic run
(screen reader NVDA + VoiceOver); A5 alternatives run; A6 motion
run (reduced-motion verified). States: all six rendered. i18n:
longest string (de-DE) fits at 320px. Coverage: full a11y pass;
performance and security triages clean. Reviewed revision
b7742a.
```

- If it fails: a pass cannot be run -- the tool is missing, the stack unavailable -- the verdict states the gap and the workflow ends PARTIAL, not APPROVE; an unrun a11y pass is not a passed one.

**The severity ladder for a11y defects.** The catalog's assignment tests apply unchanged, and this workflow applies them like so:

```text
A control some users cannot operate ......... BLOCK (R-REV-37)
A state change users cannot perceive ........ BLOCK (R-REV-40)
Meaning carried by color alone .............. WARN, BLOCK if
                                              the color IS the
                                              state (R-REV-41)
Contrast below threshold, meaningful text ... WARN below 4.0:1,
                                              BLOCK at the core
                                              reading surfaces
Missing alternatives, wrong weight .......... WARN (R-REV-41)
Motion without an off switch ................ WARN (R-REV-42)
```

The ladder is a memory aid, not a new scale: any doubt resolves by running the three assignment tests on the concrete finding, and a BLOCK disguised as a WARN here is the same expensive mislabel it is everywhere else.

**Failure points.**

1. **Screenshots mistaken for review.** The change looks right in the image and is unusable by keyboard. Countermeasure: A1's tab transcript and A4's live-region test are keyboard-and-reader artifacts; a screenshot is neither.
2. **The a11y pass run only on the happy state.** Empty, error, and loading states are where roles, focus, and announcements break. Countermeasure: step 1's state grid is the checklist; every pass runs on every state the diff touches.
3. **Contrast checked on the design file, not the rendered theme.** Composited backgrounds, opacity, and theme overrides move the ratio. Countermeasure: A3 measures the rendered pairing, both themes, with attached output.
4. **The automated a11y score treated as proof.** Linters catch roughly a third of the defects -- labels and contrast basics. Countermeasure: the manual passes exist for the rest; the verdict names what each pass found, and a clean score is one line of context, not the verdict.
5. **i18n skipped because the strings are English for now.** Layout built to English widths fails the first localized release. Countermeasure: step 8's longest-string smoke runs regardless of shipped languages; the test string is a fixture, not a feature.
6. **Severity softening on a11y.** Keyboard traps and unreachable controls filed as WARNs. Countermeasure: in this workflow, a control some users cannot operate is a BLOCK (R-REV-37); the ladder above is a memory aid and the assignment tests are the law.

**Exit criteria.**

- **END-APPROVE** -- all six a11y passes run with their artifacts attached, the state grid rendered for real, the smoke run, the verdict naming environments and stacks tested, coverage and ledger written.
- **END-CHANGES** -- any a11y BLOCK: unreachable controls, lost focus management, wrong-role structure, threshold-breaking contrast on meaningful text. The re-review re-runs the passes that failed, on the delta.
- **END-WAIT** -- states undesigned or behavior undecided; the missing states are requested with their minimum viable behaviors, and line review waits for the design it would otherwise guess against.
- **END-PARTIAL** -- a pass could not run (missing tool, unavailable stack); the verdict states the gap, and the record shows which passes did and did not run.
## 8. Workflow 7: AI-generated code review

**Purpose.** The review of code authored wholly or partly by an AI agent. The question is doubled: not only "is the code right" but "what did the generator assume, and where does its confidence outrun its knowledge?" AI-authored code fails in patterns -- plausible APIs that do not exist, tests that assert the bug's own behavior, fluent handling of the one case the generator never saw, license-ambiguous snippets, and requirement drift that sounds like delivery. This workflow's passes target those patterns; every other pass runs as the standard review would, because the finding contract and the severities do not change with authorship (Law 4: the author is not the code).

**When to route here.** Authorship is disclosed in the description, appears in commit markers or generated-file headers, or the author says so when asked. Near-misses: an AI-suggested one-liner that a human verified against the pinned docs routes to Workflow 1 like any other line; wholly generated vendored artifacts route through the reduced protocols in R-REV-02 and R-REV-06 -- review the generator, the version, and the boundary; an agent that edits its own harness or scripts routes here, plus Workflow 1 for the harness the product depends on.

**Preconditions.** All of these hold before step 1:

- Provenance is declared: which parts of the diff, which agent and version, against which task.
- The generation context is available or its absence is recorded: the task or prompt, the agent's transcript or summary, and the repository state the agent saw.
- A human author is named and accountable for every line the agent produced.
- The requirement's documents exist somewhere checkable -- spec, issue, interface docs -- because this workflow verifies claims against references, not against plausibility.

**Decision tree.**

```text
Start: AI-authored or AI-assisted diff
  |
  v
[G1] Provenance declared?
  |-- no  --> ask; undisclosed AI authorship is recorded as a
  |          process finding, then this workflow runs anyway
  |-- yes
        v
[G2] Generation context available (task, transcript, repo state)?
  |-- no  --> review in high-suspicion mode: every external
  |          reference verified against the installed artifacts,
  |          mutation spot-checks deepened; say which mode ran
  |-- yes
        v
[G3] Agent's claims match the requirement?
  |-- drifted --> re-scope with the author before line review
  |-- aligned
        v
[G4] Diff includes agent-authored tests?
  |-- yes --> step 4 runs at full depth (mutation checks are
  |          mandatory, not spot)
  |-- no  --> step 4 is the ordinary tests pass
  |
  v
Steps: 1 task-vs-diff -> 2 existence check -> 3 conformance
  -> 4 test integrity -> 5 security -> 6 license/provenance
  -> 7 accountability -> verdict
  |
  v
END-APPROVE / END-CHANGES / END-HOLD
```

**Step 1 -- Read the task, then the diff.**

- Do: read what the agent was asked -- the task, the prompt, the issue -- before the diff; then read the agent's own summary of what it did, if one exists; then read the diff.
- Verify: you can state in two sentences what the agent was asked and what it claims to have done; the gap between those two sentences, if any, is named.
- Record: drift between task and diff is the workflow's first finding class, cited at R-REV-15 -- the code satisfies a nearby goal fluently:

```text
[F-001] WARN (R-REV-15)
Where: PR description vs src/sync/importers.py (whole file)
Why:   the task asked for CSV import of the orders export; the
       agent delivered a generic importer framework with CSV as
       one of four backends, none complete. Fluently built, but
       the nearest goal to the requirement, not the requirement.
Fix:   pick one: scope the diff down to the CSV path the task
       names, or re-open the task with the generalized scope as
       an explicit decision by the owner, not the agent.
```

- If it fails: no task artifact exists -- the diff is reviewed against the requirement statement alone, in high-suspicion mode; an agent run with no stated task is an incident-in-waiting, and the record says so.

**Step 2 -- Existence check on every external reference.**

- Do: verify that every API, method, config key, flag, and endpoint the diff references exists in the pinned versions -- checked against the installed package, the types, or the docs, not against the agent's phrasing.
- Verify: each external reference has a one-line check in the thread ("DataFrame.replace(regex=True, mapping=) -- confirmed in pandas 1.5.3 API docs") or a finding; hallucinated references are BLOCKs, because the code cannot run as written.
- Record: nonexistent-reference findings anchor at the call site; the Why names what was checked and what was found:

```text
[F-002] BLOCK (R-REV-15)
Where: src/sync/imports.py:92 - normalize_rows()
Why:   the code calls DataFrame.replace(regex=True) with a dict
       mapping argument; that combination raises in the pinned
       pandas 1.5.3 (verified against the installed package and
       its changelog). The agent described behavior available
       only in 2.x.
Fix:   rewrite with explicit str.replace on the target columns,
       or bump the pin through Workflow 3 with the compatibility
       sweep. Cost: an afternoon, or a release cycle.
```

- If it fails: the reference exists but with different semantics than the code assumes -- same finding class, lower severity if the mismatch is caught by tests, higher if it is silent; semantic mismatches that tests cannot see are BLOCKs.

High-suspicion mode exists because the agent's context is the review's evidence: with no task, no transcript, and no repo state, the reviewer cannot tell a deliberate choice from a confident guess, and the passes below run against the installed artifacts only -- never against the diff's own story about itself.

**Step 3 -- Requirement conformance, not plausibility.**

- Do: trace each requirement claim to code and to a test that would fail without the new code (R-REV-15, R-REV-44 squared). AI code reads plausibly by construction; plausibility is the baseline, not the evidence.
- Verify: the claim-to-test map is in the thread; every claim's test was run and would fail on the parent revision -- checked, not assumed; claims with no test are recorded as such, not assumed covered.
- Record: unproven claims are findings citing R-REV-43 or R-REV-44, with the missing case named; fluent but untested code is the single most common AI-review miss:

```text
[F-003] BLOCK (R-REV-43)
Where: src/sync/imports.py:120 - dedupe_rows() -- unproven claim
Why:   the summary claims "duplicate rows are now rejected with
       a structured error"; no test exercises dedupe_rows with a
       duplicated fixture row, and the function's guard is
       `if row.id in seen` on a list that is rebuilt per chunk --
       duplicates spanning chunk boundaries would pass. The
       claim is plausible and unproven, which is the pattern.
Fix:   add the cross-chunk duplicate case to the tests and make
       it fail first; or narrow the summary to what is proven.
```

- If it fails: the author says the agent "verified it" -- the agent's self-report is not verification; what the agent ran, when, and against which revision goes in the thread, or the claim stays unproven.

**Step 4 -- Test integrity.**

- Do: review the agent's tests harder than the agent's code: assertions that mirror the implementation's shape (R-REV-44), one test asserting three behaviors (R-REV-47), mocks that empty the world so the test passes vacuously, and tautological asserts -- comparing a value to itself through the function under test.
- Verify: spot-check by mutation: break the implementation deliberately -- flip a comparison, return early -- and watch the new tests fail; a test that survives its own mutation tests nothing; the mutation runs are recorded.
- Record: test-integrity findings cite R-REV-44, R-REV-46, or R-REV-47; the anchor is the test, the Why names the vacuity:

```text
[F-004] BLOCK (R-REV-44)
Where: tests/test_importers.py:60 - test_csv_import
Why:   the test mocks the CSV parser and asserts the mock's
       return value round-trips through the import function; the
       parser -- the actual behavior the task asked for -- is
       never executed. Mutation check: breaking the CSV parser
       leaves this test green.
Fix:   test against a real fixture file and assert the imported
       rows; keep the mock for the transport, not the parser.
       Add the malformed-row case (R-REV-45).
```

- If it fails: mutation checks are impractical for the whole suite -- apply them to the tests covering the diff's core claims; that is where vacuous tests cost the most. Under G4's full depth, every new test gets a mutation run or a recorded reason it cannot.

**Step 5 -- Security pass, mandatory.**

- Do: run Workflow 4's compressed passes on any input the diff reads, any access path it adds, any secret it touches: trust boundaries (R-REV-23), object-level authorization (R-REV-24), secrets (R-REV-25), encoding at sinks (R-REV-26). AI code handles input by pattern-matching training examples, not by boundary analysis; "just a CRUD endpoint" is where the missing tenant predicate lives.
- Verify: every input's boundary is labeled and its sink traced; every fetch-by-reference shows its ownership predicate; no credential-shaped literal or hard-coded default credential sits in the diff.
- Record: findings use Workflow 4's shapes at full severity; a security pass run inside this workflow cites the same rules and writes the same four lines.
- If it fails: the diff opens a new trust boundary entirely -- route the security review to the full Workflow 4 and record that this workflow suspended on security.

**Step 6 -- License and provenance hygiene.**

- Do: check the diff for verbatim blocks of unknown origin -- fluent comments and docstrings that read like documentation, function bodies whose style diverges from the codebase -- and apply the team's license and attribution policy to anything that might be training-data regurgitation.
- Verify: generated-file markers are present where the repository requires them; attribution policy followed for anything flagged; no block above the team's length threshold lacks a human who can explain it.
- Record: provenance findings are recorded as WARNs with the policy cited; the remediation is attribution, rewrite, or removal -- decided by the policy, not by how good the code looks:

```text
[F-005] WARN (team policy: attribution)
Where: src/sync/imports.py:14-38 - module docstring
Why:   the docstring reads as upstream documentation of a similar
       library (style and terminology diverge from the
       codebase); no source is cited, and the team policy
       requires provenance for borrowed prose above ten lines.
Fix:   rewrite in the codebase's voice, or attribute the source
       per policy; one or the other, decided by the policy owner.
```

- If it fails: the author cannot identify a block's origin -- rewrite it; an unattributable block that cannot be explained is unownable, and unownable code does not ship.

**Step 7 -- Human accountability and verdict.**

- Do: confirm the human author can explain every line in the R-REV-05 sense -- not recite it, explain it: what it does, why it is there, what breaks without it; then write the verdict with provenance, mode, and checks on the record.
- Verify: the walkthrough happened or the author demonstrably owns the diff; the record states provenance (agent, version, task), the review mode (normal or high-suspicion), and the checks run; the findings ledger and coverage line are written.
- Record: the verdict block names the authorship, because every future reader of this thread needs it:

```text
Verdict: approve. Provenance: CSV path authored by @dana with
agent assist (task OPS-388, transcript linked); framework
scaffolding by agent, rewritten by @dana in revision 2. Review
mode: normal (context available). Checks: existence checks run
on 9 external references; mutation spot-checks run on 4 tests
(all failed under mutation, as they should); Workflow 4
compressed security pass clean. Coverage: full pass; skipped
none. Reviewed revision 51ee09.
```

- If it fails: the author cannot yet explain the diff -- the verdict holds at END-HOLD; a walkthrough is scheduled (R-REV-05), and approval follows ownership, not fluency.

**Prompts are inputs too.** When the team's tooling generates whole commits from prompts stored in the repo, those prompts are reviewed as code: a prompt that says "make the tests pass" generates tests that assert whatever the code already does, and a prompt that hard-codes an environment value generates the leak before the reviewer ever sees a diff. The workflow's passes apply to the generator's instructions with the same skepticism as to its output.

**Failure points.**

1. **Vibe approval.** The diff is well-structured, well-commented, and nobody traced a claim. Countermeasure: step 3's claim-to-test map; structure is not evidence, and fluent code is the cheapest code to over-trust.
2. **Trusting AI-written tests to test the right thing.** They frequently assert the bug's behavior or mock the substance out. Countermeasure: step 4 reviews tests harder than code, and mutation spot-checks make vacuity visible.
3. **The agent's confidence setting the severity.** A self-assured summary invites a lighter review. Countermeasure: severities come from the catalog's assignment tests; the agent's tone is not a severity input, and the reviewer writes the findings, not the agent.
4. **Skipping the existence check because the API "sounds right".** Sounding right is how the reference got into the diff. Countermeasure: step 2 verifies against installed artifacts; the check is one line per reference and catches the most expensive failure class here.
5. **Accountability diffusion.** "The AI wrote it" offered as a defense in the thread. Countermeasure: Law 4 -- the author is not the code; the human on the diff owns every line, and END-HOLD exists for the diff whose human does not yet.
6. **Context quietly missing.** No task, no transcript, and the review proceeds as if none were needed. Countermeasure: the mode declaration in G2 is mandatory; a review that ran in high-suspicion mode says so, so the next reader knows why the depth was what it was.
7. **The agent-reviewed-by-agent shortcut.** An agent loop "reviews" its own output and the human stamps it. Countermeasure: this workflow assumes a human reviewer with the four preconditions met; an agent's self-review is a generator artifact, not a review, and the record never counts it as coverage.

**Exit criteria.**

- **END-APPROVE** -- provenance recorded, existence checks done, claims mapped to tests that were mutation-checked or explicitly justified, security pass run, human accountability confirmed, ledger and coverage written.
- **END-CHANGES** -- hallucinated references, unproven core claims, vacuous tests, or security findings; the re-review follows the delta like any other workflow.
- **END-HOLD** -- the human author cannot yet explain the diff; the walkthrough is scheduled, and the thread records who owns it and by when. Fluency never substitutes for ownership in the record.

## 9. Workflow 8: Docs-only and config-only change review

**Purpose.** The review of a change with no product source diff: documentation, comments, and configuration. The workflow has two halves with different questions. Docs: is it true, is it findable, does it run? Config: config is code that executes at load time -- does the behavior it selects hold in every environment it will load in, and can it be rolled back? The halves share one rule: a diff with no product source is not a diff with no behavior.

**When to route here.** The diff touches only docs directories, comments, README files, or configuration: infrastructure config, feature flags, environment templates, CI configuration, schema files consumed at load time. Near-misses: docs that change what examples do route to Workflow 1, because examples are load-bearing; config shipped in the same diff as the code that reads it splits, config half here and code half through Workflow 1; a docs change born from an incident routes to Workflow 9 if it closes an action item.

**Preconditions.** All of these hold before step 1:

- The half is identified honestly: a "docs" PR that edits config values is a config PR, and the routing table in section 1 applies to what the diff does, not what it claims.
- For config: the environment list it will load in, the schema or validation tool for its format, and the resolved values in each environment are reachable.
- For docs: the code the docs describe is at hand, and examples can be run in a clean environment.
- The diff contains no product source; if it does, split first (Law 2), then review each half by its own workflow.

**Decision tree.**

```text
Start: docs/config-only diff
  |
  v
[T1] Which half (or both)?
  |-- docs only  --> steps D1-D4, then record and exit
  |-- config only -> steps C1-C4, then record and exit
  |-- mixed ------> split into two threads; config cannot hide
  |                inside a docs PR (Law 2)
  |
  v
[T2] Config touches CI or deploy pipeline definitions?
  |-- yes --> C-passes run, plus: the pipeline's own failure
  |          modes are reviewed like product failure paths
  |-- no  --> ordinary C-passes
  |
  v
Docs half:                     Config half:
  D1 accuracy vs code           C1 schema validation
  D2 examples run               C2 environment parity
  D3 links + findability        C3 rollout + rollback
  D4 record                     C4 secrets + blast radius
  |                              |
  v                              v
  record + exit (C5)            record + exit (C5)
```

**Step D1 -- Accuracy against the code.**

- Do: check every claim against the current code, not the code as remembered: parameter names, defaults, return shapes, limits, deprecations; run every command the docs tell the reader to run.
- Verify: each factual claim has been checked at its source -- the function signature, the config default, the CLI flag -- and the checked claims are listed; anything unchecked is listed too, because an unchecked claim is an unverified one (Law 5).
- Record: inaccuracies that would cause a wrong action are WARNs at minimum, BLOCK if the wrong action loses data or breaks a deployment; they anchor at the sentence, cite R-REV-50's substance rule, and name the code truth:

```text
[F-001] WARN (R-REV-50)
Where: docs/api/export.md:44 - "Rate limits" section
Why:   the doc says export allows 100 requests per hour; the
       limiter config sets 20 per hour per tenant
       (src/api/limits.py:12, checked). A reader who trusts the
       doc builds against a limit three times higher than real,
       and discovers it in production 429s.
Fix:   correct the number and link the config that owns it; cost
       is one sentence. Docs that state limits must move when
       the limit moves -- note the config path in the doc.
```

- If it fails: the claim is true of a version but not this one -- the docs need versioning statements ("since 3.2"), not just correction; a doc that is true only of the past is a defect with a delay on it.

**Step D2 -- Examples run.**

- Do: run every example as written, in a clean environment, by copy-paste: code blocks, shell commands, config snippets.
- Verify: each example ran without silent edits -- the copy-paste is the test; where the environment differed (env vars, secrets), the difference is recorded, and the example still names what the reader must supply.
- Record: examples that fail as written are BLOCKs when they are the reader's first step, WARNs otherwise; the anchor is the block, the Why is the observed failure output:

```text
[F-002] WARN (R-REV-50)
Where: docs/quickstart.md:71 - install command block
Why:   the command pins `cli>=2.0` but the installer it calls
       rejects prerelease tags, failing on a fresh machine with
       "no matching distribution". Run in a clean container:
       reproducible on the first step a new user takes.
Fix:   pin to the release channel the installer supports, and
       add the one-line expected output so the reader can tell
       success from silence.
```

- If it fails: the example depends on state the reader will not have -- make the example self-contained or state its prerequisites at the top; an example that needs a sentence of context it does not contain fails the reader it was written for.

**Step D3 -- Links and findability.**

- Do: resolve every internal link and anchor; check the page is reachable from the entry point a stranger actually starts from -- the README, the docs index, the product's help menu; check for duplicated pages that will drift.
- Verify: the link check ran (tool or manual, recorded); the navigation path from the entry point to this page is stated; near-duplicate pages are named so the older one can be retired or redirected.
- Record: broken links are NOTEs when trivial and WARNs when they cut the reader off mid-procedure; findability failures -- correct page, unreachable from the index -- are WARNs, because true-but-unfindable is a defect in docs.
- If it fails: the docs site's index is stale relative to the file tree -- that is its own small finding, filed against the index, not against this diff.

**Step D4 -- Docs record.**

- Do: write the record: claims checked, examples run, links resolved, coverage line, ledger. Docs reviews are NOTE-heavy and that is fine -- labeled nits and context (Law 11) -- but the record still states what was verified.
- Verify: the coverage line names the sections checked and skipped; every finding parses per the contract; no unlabeled style comment is left in the thread (R-REV-55).
- Record: the verdict block is short and specific:

```text
Verdict: approve. Claims checked: all 14 factual claims in the
diff (list in thread). Examples run: 5 of 5, clean environment.
Links: resolved, 2 anchors renamed. Coverage: whole diff;
skipped none. Reviewed revision 90ab33.
```

- If it fails: the section has claims nobody could check against anything -- flag them as such in the doc itself or in the thread; a claim with no verifiable source is a liability, and labeling it is cheaper than litigating it later.

**Step C1 -- Schema validation.**

- Do: validate the config against its schema or validator in CI and locally: syntax, types, required keys, and unknown keys -- unknown keys must be rejected, not silently ignored (R-REV-17's malformed-input test, pointed at the config system itself).
- Verify: the validation output is attached for every environment the file targets; a typo'd key fails loudly -- proven once in the thread by deliberately misspelling a key and watching the rejection.
- Record: silent-ignore behavior is a BLOCK against the config loader, not a nit against the file; the anchor is the loader, the evidence is the accepted typo:

```text
[F-003] BLOCK (R-REV-17)
Where: src/config/loader.py:31 - load()
Why:   unknown keys are ignored with no warning; a misspelled
       "worker_max" ("worker_maxx") loads a default of 4 instead
       of the intended 32, in every environment, with no error
       anywhere. Demonstrated: typo'd file loads clean.
Fix:   reject unknown keys (strict mode) or log a warning that
       alerts; cost is one schema check on load.
```

- If it fails: no schema exists for the format -- write the minimal one for the keys this file uses, or record the validation debt as a ticketed WARN; unvalidated config is reviewed value-by-value forever otherwise.

**Step C2 -- Environment parity.**

- Do: diff the resolved values across every environment the file loads in -- development, staging, production -- and check each difference is intentional and explained; a value identical everywhere is as suspicious as one that differs silently.
- Verify: the parity table (environment by key) is in the thread; each difference has its reason; each similarity that should differ -- connection strings, replicas, timeouts -- is questioned.
- Record: unexplained differences are WARNs citing R-REV-22; the Why names the two environments and the behavior each value selects:

```text
[F-004] WARN (R-REV-22)
Where: config/production.yaml:18 - workers.max
Why:   bumped from 8 to 32 with no matching change to the
       connection pool (stays at 20 in all environments); at
       full occupancy workers starve on pool wait, which is the
       latency-spike shape of INC-188.
Fix:   raise the pool to 40 in the same environments, or stage
       the worker bump behind the flag; rollback value (8)
       recorded below.
```

- If it fails: resolved values are not comparable because environments resolve differently at runtime -- compare the sources, and record the resolution path; "it resolves correctly in prod" is a claim, and claims get evidence.

**Step C3 -- Rollout and rollback.**

- Do: state the rollout: when the file deploys relative to the code that reads it, whether the effect is observable after deploy, and the rollback value for every changed key -- the old value, written down, restorable in one action.
- Verify: every changed key has its rollback value in the thread; the deploy ordering (config before code, or code tolerant of both values) is stated; a flag default matches the rollout plan rather than contradicting it.
- Record: missing rollback values are WARNs whose Fix is one line each -- cheap, and the difference between a contained bad config and an incident; deploy-order mismatches are BLOCKs when the intermediate state breaks:

```text
[F-005] BLOCK (R-REV-22)
Where: config/production.yaml:31 - auth.provider
Why:   switches the auth provider to oidc while the code reading
       it lands in the next release; deploys that ship config
       first leave production loading a provider the current
       code cannot authenticate against. Intermediate state is
       a full auth outage.
Fix:   ship the config with or after the code (same release
       train), or keep the old provider active until both land;
       rollback value recorded either way.
```

- If it fails: the change is a one-way door -- data migrations, certificate authorities, provider cutover -- stop and say so; one-way doors get a named runbook and a rehearsed rollback, not a confident review.

**Step C4 -- Secrets and blast radius.**

- Do: scan the config diff for secret-shaped values (R-REV-25): passwords, tokens, keys, connection strings with credentials; placeholders must be placeholders. Then state the blast radius: what breaks, and how visibly, if each changed value is wrong.
- Verify: no real secret sits in the diff, and each placeholder resolves from the secret store at deploy time; the blast radius table (key by failure mode by visibility) is in the thread.
- Record: secret findings follow Workflow 4's step 4 shape -- BLOCK, rotate-first Fix; blast-radius entries that name "silent failure" get a detection ask: the metric or alert that would notice.
- If it fails: a value is secret-shaped and the author insists it is public -- verify against the environment it deploys to; the cost of a wrong guess here is rotation, and rotation is cheaper than the incident.

**Step C5 -- Record and exit.**

- Do: write the record: the half reviewed, validation outputs, parity table, rollout and rollback values, blast radius, coverage line, ledger.
- Verify: a stranger can answer, from the record alone: what behavior changed, in which environments, how it rolls back, and what was validated; the coverage line names what was checked and what was trusted.
- Record: the verdict block for config:

```text
Verdict: approve. Config half only (docs half in PR #1201).
Schema validation: clean in all 3 environments (outputs
attached). Parity: 2 intentional diffs, reasons in thread.
Rollback values recorded for all 6 changed keys. Secrets: scan
clean, placeholders resolve at deploy. Blast radius: table in
thread; no silent-failure keys. Coverage: full config pass;
skipped none. Reviewed revision 44d02c.
```

- If it fails: any record field cannot be filled -- the field names the next action; a config change approved without rollback values is a change the team cannot undo on purpose, which is the definition of an incident you scheduled.

**Failure points.**

1. **"Just docs" skipping the accuracy check.** Wrong docs are defects users hit at the worst moment -- when they are trying to do something. Countermeasure: D1 checks every factual claim at its source, and unchecked claims are listed as unchecked.
2. **Config treated as text.** Reviewed for formatting, shipped as behavior. Countermeasure: C1 validates, C2 compares environments, C3 records rollback -- the three checks that treat config as what it is.
3. **Placeholders that contain real values.** "It's a template" is the most common secret-leak story. Countermeasure: C4 verifies resolution at deploy time; secret-shaped values are checked, not admired.
4. **No rollback value recorded.** The config change that must be reverted at 3am, with nobody sure what the old value was. Countermeasure: C3 makes the rollback value a per-key requirement; one line each.
5. **The mixed PR.** Config changes smuggled inside a docs PR, behavior changed under a low-suspicion review. Countermeasure: T1 splits mixed diffs before review; the routing table applies to what the diff does.
6. **Docs skipped in incident follow-ups.** The runbook that was wrong during the incident stays wrong. Countermeasure: Workflow 9's step 6 owns runbook updates; this workflow's D1 verifies them when they arrive.
7. **CI config reviewed as text too.** A pipeline definition change reviewed for YAML style while it changes what runs, what gates, and what can skip gates. Countermeasure: T2 routes pipeline definitions through the C-passes plus a failure-path review of the pipeline itself.

**Exit criteria.**

- **END-APPROVE** -- per-half steps verified with artifacts (validation outputs, run examples, parity table, rollback values), coverage and ledger written.
- **END-CHANGES** -- an inaccuracy that would cause a wrong action, a config mismatch across environments, a missing rollback on a visible-behavior key, or any deploy-order break.
- **END-SPLIT** -- the diff mixes halves; two threads, cross-referenced, each reviewed by its own half's steps.
- **END-WAIT** -- the schema, the environment list, or the code the docs describe is unreachable; an unverifiable doc claim or an unvalidatable config file is not approved on confidence.
## 10. Workflow 9: Post-incident regression review

**Purpose.** The review of the changes born from an incident: the real fix, the regression tests, the hardening. The question is the postmortem's, restated as a review bar: does this change make the incident's class of failure impossible to repeat silently, and would the team know if it recurred anyway? The incident taught the team something; the diff has to prove the lesson landed. This workflow is the strictest in the file on one point -- proof over assertion -- because the cost of a failed regression review is measured in recurrences.

**When to route here.** The diff closes an action item from a completed postmortem; the incident is over, its record written. Near-misses: the emergency fix that shipped during the incident routes to Workflow 2 while the incident is open; broader refactors inspired by, but not required by, the postmortem route to Workflow 1; monitoring-only changes route here when the postmortem's acceptance criteria name detection.

**Preconditions.** All of these hold before step 1:

- The incident record is accessible: timeline, root cause, blast radius, action items with owners.
- The original failing behavior is reproducible -- by test, fixture, or trace replay -- or its reproducer is documented somewhere the reviewer can reach.
- The action item's acceptance criteria are stated: what, concretely, closes it.
- The revision the incident occurred on is identifiable, because proof of the regression test requires running against it.

**Decision tree.**

```text
Start: post-incident change
  |
  v
[R1] Action item identified, acceptance criteria stated?
  |-- no  --> get them first; an unstated pass condition
  |          cannot pass (R-REV-51 question to the owner)
  |-- yes
        v
[R2] Fix addresses the root cause, or the stated containment
  |  the postmortem accepted?
  |-- symptom-only --> BLOCK, unless the postmortem explicitly
  |                    accepted containment (evidence: link)
  |-- yes
        v
[R3] Regression test proven: red on the incident revision,
  |  green here?
  |-- no  --> BLOCK (R-REV-43); proof is a checkout, not trust
  |-- yes
        v
[R4] Pattern sweep for same-class defects elsewhere?
  |-- hits --> findings at normal severity; fix or ticket each
  |-- clean --> sweep recorded as run, with the search shown
        v
[R5] Detection: would a recurrence alarm?
  |-- no  --> WARN minimum, with an owner for the alert work
  |-- yes
        v
Steps 1-6 -> verdict -> action item closes with evidence links
```

**Step 1 -- Read the incident record first.**

- Do: read the postmortem before the diff: the timeline, the root cause as the postmortem states it, the blast radius, and the action items; find the item this diff claims to close.
- Verify: you can state root cause, blast radius, and the acceptance criteria in three sentences; the diff maps to that item and not to a nearby goal (R-REV-15, and this workflow's version of it: the fix satisfies the postmortem's claim, not a plausible-sounding cousin).
- Record: mismatches between the action item and the diff are the first finding class -- the thread cites the item, quotes the acceptance criteria, and names the gap:

```text
[F-001] WARN (R-REV-15)
Where: PR description vs INC-188 action item 3
Why:   action item 3 reads "bound the retry loop so a poisoned
       message cannot pin a worker"; the diff adds retry logging
       and a metric, but the loop is still unbounded (the break
       condition remains attempts > INFINITY). The metric will
       show the pinning beautifully; nothing stops it.
Fix:   add the bound the item names, or take the gap back to the
       postmortem owner and re-scope the item; the record needs
       the two to agree before the passes continue.
```

- If it fails: the postmortem's root cause is contested -- stop; review against a contested cause reviews nothing (see END-ESCALATE).

**Step 2 -- Root cause versus symptom.**

- Do: check the diff changes the mechanism the postmortem names, not just the surface that showed it; containment-only fixes are acceptable only when the postmortem explicitly accepted containment as the item's scope.
- Verify: the mechanism-to-diff mapping is stated in one sentence and traceable, exactly as Workflow 2's step 2 demands -- because the hotfix that shipped under pressure and this fix are often the same code reviewed at two depths.
- Record: a symptom patch closing a root-cause item is a BLOCK; the anchor is the mechanism site, the evidence is the postmortem quote against the diff:

```text
[F-002] BLOCK (R-REV-15)
Where: src/queue/consumer.py:133 - process_message()
Why:   INC-188's root cause is an unbounded retry loop pinning
       workers on poisoned messages (postmortem, "Root cause",
       paragraph 2). The diff adds a dead-letter queue -- the
       poisoned message now skips the loop -- but the loop
       itself is unchanged, and the next uncaught poison shape
       (the one the DLQ's parser also rejects) pins workers
       again. The item asks for the bound.
Fix:   bound attempts per message at the loop, then DLQ; the
       DLQ addition stays and becomes the containment layer.
```

- If it fails: the author argues the containment is the fix and the postmortem owner agrees -- that agreement goes in the thread with a link to the postmortem line, and the review proceeds against containment as the stated scope; agreement in the record, not in memory.

**Step 3 -- The regression test, proven.**

- Do: require the failing-then-passing proof at full strength (R-REV-43, hardened): a test that reproduces the incident's user-visible failure, run against the incident revision, then against this one.
- Verify: the red-then-green run is recorded -- checkout or revert of the pre-fix revision, test run, output in the thread; the test asserts the user-visible failure, not the implementation's shape (R-REV-44); the test is deterministic and isolated (R-REV-46).
- Record: an unproven regression test is a BLOCK whose Fix is the proof itself:

```text
[F-003] BLOCK (R-REV-43)
Where: tests/test_queue_backpressure.py:31 - test_backpressure
Why:   the regression test passes on the pre-fix revision
       (checked out and run: parent 91fe44, test green). It
       asserts the mock's call count, not the backpressure
       behavior, so it cannot fail for the incident's cause --
       it proves the mock, not the fix.
Fix:   assert the queue rejects at the configured depth and the
       producer retries; verify red on parent, green on head,
       and put both outputs in the thread.
```

- If it fails: the failure cannot be reproduced in a test -- the reproducer shape (trace replay, fixture, environment) is written down and ticketed; "reproduces only in prod" is a fact the record holds, not a reason the test disappears.

**The proof protocol.** This workflow's central ritual, worth spelling out because it is where post-incident reviews succeed or fail:

```text
1. Identify the incident revision (the parent of the fix, or
   the sha the postmortem names).
2. Check it out (or revert the fix on a branch).
3. Run the regression test. Expect RED, capture output.
4. Check out the fix revision. Run again. Expect GREEN,
   capture output.
5. Put both outputs in the thread, shas attached.
```

No step in the protocol trusts anyone's memory, including the reviewer's own. A test that was never seen red is a test whose green means nothing; the checkout takes two minutes and buys the whole point of the exercise.

**Step 4 -- Pattern sweep.**

- Do: search the codebase for the defect's shape, not the defect: the same unbounded loop, the same missing predicate, the same swallow-and-continue, everywhere the pattern could live; the postmortem's root cause usually generalizes.
- Verify: the search terms and their scope are recorded; every hit is dispositioned -- fixed here, ticketed with an owner, or argued not-applicable with a reason; a sweep recorded as clean with no search shown is a sweep that did not run.
- Record: sweep hits are findings at normal severity, anchored where they live; the sweep itself is recorded in the coverage line:

```text
[F-004] WARN (R-REV-16)
Where: src/jobs/reindexer.py:210 - process_batch()
Why:   same-class defect found by the sweep: the reindexer's
       retry loop is unbounded like the consumer's was, one
       poisoned document pins the reindex worker; same failure
       shape, one module over (search: "while.*retry" across
       src/jobs, 3 hits, 2 clean, 1 this).
Fix:   bound it now (one line, same shape as the fix) or ticket
       it with an owner and a date; the sweep's purpose is that
       this is a decision, not a surprise.
```

- If it fails: the sweep finds nothing and the search cannot be shown -- run it again with the terms recorded; an evidence-free clean sweep is the post-incident review's most common fiction.

**Step 5 -- Detection and monitoring.**

- Do: check the recurrence story: the failure mode now has an alert, a dashboard panel, a synthetic probe, or a documented reason it cannot be detected; the postmortem's detection criteria, if it wrote any, are the checklist.
- Verify: the alert exists in the monitoring system (linked) or the ticket for it exists with an owner and a date; the alert's threshold was chosen against the incident's actual signature, not against a round number.
- Record: missing detection is a WARN minimum, with the alert work named:

```text
[F-005] WARN (R-REV-60)
Where: monitoring/ -- no alert for retry-pin signature
Why:   the fix bounds the loop, but nothing watches the shape it
       prevents: workers at max attempts is the metric that
       would have paged us 40 minutes earlier during INC-188,
       and it has no alert. The postmortem's item 5 asked for
       detection; the diff closes the fix and not the watching.
Fix:   alert on workers_at_max_attempts > 0 for 10m, page at 30m
       sustained; owner @ravi, ticket OPS-410, due with this
       change's release.
```

- If it fails: the fix "makes it impossible" so no alert is needed -- impossible has a habit of recurring one assumption away; the record wants the detection anyway or the reason it is truly undetectable, in writing.

**Step 6 -- Hardening, runbook, and closing the loop.**

- Do: check the supporting artifacts the postmortem implies: the runbook updated with the new failure mode and its fix, the postmortem's action item marked closed with evidence links, the docs that were wrong during the incident corrected (Workflow 8's D1 verifies them when they arrive).
- Verify: the action item's closure links to this thread, the proof protocol outputs, the sweep record, and the alert; the runbook's incident page references the regression test by name; every promise in the diff's description maps to a ticket with an owner (R-REV-60).
- Record: the verdict block reads like a closure report, because that is what it is:

```text
Verdict: approve. Closes INC-188 item 3 (bound the retry loop).
Proof: test red on 91fe44, green on 8de12f (outputs in thread).
Sweep: 3 hits in src/jobs, 1 fixed here, 1 ticketed OPS-409,
1 argued N/A (reason in thread). Detection: OPS-410 (@ravi) for
the alert. Runbook updated with the failure mode. Coverage: full
pass + sweep; skipped a11y (no UI), benchmark (no load change).
Reviewed revision 8de12f.
```

- If it fails: the action item cannot close because a piece is missing -- the item stays open with the gap named; closing a postmortem item is the team's memory of the incident, and a half-closed item is a half-remembered one.

**Failure points.**

1. **The test that passes both ways.** The regression test asserts the mock or the happy path, never the incident's cause. Countermeasure: the proof protocol -- red on the incident revision is the entry fee, and its output lives in the thread.
2. **Closing the item with the symptom patch.** The DLQ, the metric, the logging shipped as "the fix". Countermeasure: step 2 maps the diff to the postmortem's root cause; containment ships only with the postmortem's explicit acceptance on the record.
3. **The sweep that never ran but got recorded as clean.** Countermeasure: step 4 records the search terms; no search shown, no clean claimed.
4. **Detection skipped because the fix makes it impossible.** Countermeasure: step 5 wants the alert or the written reason it cannot exist; the next occurrence of the class usually arrives one assumption over.
5. **The contested root cause.** Reviewing a fix against a cause the team does not agree on. Countermeasure: END-ESCALATE -- the postmortem discussion reopens, and the review waits for an agreed cause to prove against.
6. **Item drift.** The diff answers last month's understanding of the item, the postmortem was updated since. Countermeasure: step 1 reads the record fresh, and the thread quotes the acceptance criteria verbatim so the target is fixed in writing.

**Exit criteria.**

- **END-CLOSE** -- the action item closes with evidence links: proof-protocol outputs, sweep record, detection state, runbook update, ledger and coverage written. The closure is the record; the record is the memory.
- **END-CHANGES** -- an unproven test, a symptom-only fix without accepted containment, or sweep hits without dispositions; the re-review follows the delta like every other workflow.
- **END-ESCALATE** -- the root cause is contested or the acceptance criteria are unclear; the postmortem discussion reopens, and the thread records why review paused.
- **END-WAIT** -- the incident revision is unidentifiable or the reproducer is lost; the record says what is missing and who is asked. Proof against an unknown baseline is not proof, and this workflow does not pretend otherwise.

## 11. Review-session timeboxing and delegation

**Why boxes.** Attention is the reviewer's scarcest resource (Law 13), and a review without a box spends it until it runs out mid-pass, which is how "reviewed" comes to mean "glanced at". A box is not a deadline for the whole thread -- threads live until their findings resolve -- it is a bound on one sitting: the unit of attention the workflow's passes are sized for. Every workflow in this file names its passes in box-sized units; this section defines the boxes, what happens when one expires, and how work moves between people without losing the record.

**The default boxes.** Team-local, but these are the defaults the workflows assume; a team that changes them writes the change down once:

| Session | Box | Notes |
| --- | --- | --- |
| Routing + preconditions (any workflow) | 10 min | Ends in a route or a WAIT, never in a maybe |
| Workflow 1, standard feature review | 60-90 min | Two boxes are fine; one pass per box |
| Workflow 2, hotfix session | 30 min total | Includes the 10-minute compressed passes |
| Workflow 3, dependency bump | 20 min fast, 45 min deep | Plus scan tool time, which runs while you read |
| Workflow 4, security full pass | 90 min | Two boxes if the surface is wide; split by step |
| Workflow 5, performance review | 60 min | Measurement runs outside the box, in parallel |
| Workflow 6, UI + full a11y pass | 75 min | The six a11y passes cost ~30 of it |
| Workflow 7, AI-generated review | 60 min, +20 in high-suspicion mode | Existence checks dominate the extra time |
| Workflow 8, docs/config | 30 min | Config half takes the larger share |
| Workflow 9, post-incident regression | 60 min | The proof protocol takes ~15 of it |

A box is spent on passes, not on typing: writing findings happens during the pass that found them, and the verdict block is the last five minutes of the last box, not a separate meeting.

**When the box expires mid-pass.** The rule is one sentence: never approve from a half-run pass, never stop silently. The reviewer ends the session as PARTIAL and writes four lines -- the passes completed, the pass that was cut, where in it the box caught them, and the next action (re-queue or handoff). One extension is allowed: a second box may finish the pass that was cut, because context-switching out of a half-run pass wastes what it already found. Beyond that, the remainder splits (below). A PARTIAL session re-queues with its four lines attached, so the next session starts from the record instead of from scratch:

```text
Session record -- PR #1188 -- PARTIAL
Completed: S1 prepare, S2 radius, S3 design (2 findings:
F-003 BLOCK, F-004 WARN).
Cut mid-pass: S4 correctness -- traced 5 of 8 failure paths;
the batch-path trace is incomplete.
Next: re-queue @reviewer-2 with the thread as handoff; S4
resumes at the batch path, then S5-S8 fresh.
```

**Splitting reviews.** A review splits by boundary, not by file count: the design pass and the correctness pass are different boxes with different questions, and they hand over through the thread, not through a hallway conversation. Split rules, in order of preference:

1. **Split by pass.** One reviewer takes design and correctness; the specialist passes go to the specialists. The thread stays one thread; the coverage line names who ran what.
2. **Split by surface.** The diff touches two modules; each reviewer takes one, and the shared boundary -- the contract between them -- gets reviewed twice, once by each, because that is where the defects hide.
3. **Split by depth.** A wide but shallow review runs in one box, and the one hot, unsafe, or load-bearing corner gets a second box from whoever is best at it.

Whatever the split, the finding IDs stay unique in the one thread (Law 15's second reviewer reads the first reviewer's findings before adding their own), and the ledger at exit merges every reviewer's findings into one list.

**Delegation: what moves, what never does.** A review delegates easily and wrongly; the line is drawn at judgment. These move freely:

- Verification runs -- the test executions, the denial-test curls, the scan outputs, the benchmark runs -- to whoever or whatever can produce the artifact.
- Specialist passes -- the a11y linters, the dependency scans, the performance profile capture -- to their owners, with the artifacts returned into the thread.
- The proof protocol's mechanical steps -- checkouts, runs, output capture -- to the author, who then attaches evidence for the reviewer to check rather than produce.

These never move, because moving them moves the accountability the record depends on:

- The verdict. Approval is the reviewer's contract (Law 10); no delegated approval exists.
- Severity assignment. The catalog's assignment tests are applied by whoever writes the finding.
- Dispositions of BLOCKs and WARNs (R-REV-58) -- accepted-risk calls belong to the named owner, and "the team" is not an owner.
- The coverage statement. Whoever ran the passes signs what ran; a signature cannot be delegated in advance.

**Delegating to machines.** Law 7 puts style with the machines, and the workflows extend the principle: every check a machine can run before a human opens the diff should have run -- lint, formatting, static analysis, dependency advisories, a11y lints, secret scans, the CI suite. Machine output is input to the review, never the review: a clean lint is one line of context, a finding from a scanner is a finding with an author (the reviewer who confirmed it and wrote it into the contract's shape). What machines cannot do is every judgment in this file -- whether the boundary is right, whether the evidence holds, whether the risk is owned -- and a team that lets scanner output substitute for passes has replaced review with a score it cannot argue with.

**The second reviewer.** Law 15 -- the second reviewer changes the outcome -- is mandatory in Workflow 4 and on any hotfix touching auth or user data ([H8] in Workflow 2). The handover to a second reviewer is the record itself: they read the thread, re-verify rather than re-derive (the Where field makes each claim checkable in one open), and write their findings into the same thread with the same ID space. The handover template is the thread plus one line from the first reviewer:

```text
Handoff to @reviewer-2: security full pass, steps 1-4 run with
artifacts (actor table, sink traces, authz denial tests, secret
scan -- all in thread). No BLOCKs so far. Your focus: steps 5-8
(encoding, session, exposure, attack-case tests). Findings
F-001..F-004 are mine; continue the ID space from F-005.
```

A second reviewer who starts from zero has not been handed the review; they have been handed the diff, and the first reviewer's box was spent for nothing.

**Session records and the re-queue.** Every session -- full, partial, handed off, or waiting -- ends with the same four items: workflow and mode, revision reviewed, coverage statement, findings-so-far. The re-queue is a named act: who picks it up, from which step, by when. Nothing in this file requires heroics, and nothing survives an unowned review; if nobody picks up the re-queue by the stated date, the author may route the change to another reviewer, and the original reviewer's partial record is the new reviewer's starting point. Latency rules ride along here: acknowledge fast even when the long look needs time (R-REV-56) -- an author waiting on silence is an author guessing at the verdict; a reviewer who needs two days says so in one line, with the date.

**Anti-patterns.**

1. **The infinite box.** No stated box, session ends whenever attention does, record says "reviewed". Countermeasure: the verdict block names passes and boxes; a record without them is a glance wearing a signature.
2. **The splintered thread.** Reviews split across chat, docs, and the review tool, findings scattered. Countermeasure: one thread per change, everywhere, always; the ledger has one home.
3. **Delegation creep.** The verdict "approved by the team", the disposition "we agreed offline". Countermeasure: named owners on every verdict and disposition; "we" is not on the record and neither is "offline".
4. **The re-queue that decays.** PARTIAL sessions pile up unowned. Countermeasure: every re-queue carries a name and a date; the author's re-route right after silence keeps reviews from composting.
5. **The handoff that isn't.** A second reviewer starts from the diff. Countermeasure: the handover template above -- thread plus one line; starting from zero means the first box was theater.

**Where this leaves the reader.** The workflows fix the route, the boxes fix the attention, the delegation rules fix the accountability, and the record -- four lines and a ledger -- fixes what every later reader inherits. None of it works without the laws' posture underneath: questions before verdicts, evidence before severity, the author as ally, and the review's product as the thread itself. A team that runs these routes for a quarter will find most of its arguments were about order and depth all along; this file is where those arguments come to rest.

## 12. Timeboxing and delegation

Section 11 fixed the rules of timeboxing and delegation: the boxes, the behavior at expiry, the three split rules, and the line between what moves and what never does. This section supplies the numbers and the words those rules need in order to run: budgets sized to the diff rather than the workflow, the concrete triggers that summon a second reviewer, the named patterns the split rules compose into, and the phrases that escalate without heat. Nothing here changes a section 11 rule; everything here is one of its rules with the defaults filled in.

**Time budget per PR size.** The section 11 boxes are sized by workflow; this table sizes them by diff, because the first question on assignment is not "which workflow" but "how long can this take before it must divide". The two tables compose: the workflow box says how one sitting divides into passes, and the band below says how much diff one sitting may be asked to carry. Where they disagree, the band wins on sitting length and the workflow wins on pass order.

| Changed lines (excluding generated) | First-pass budget | Total thread budget | If the band is exceeded |
| --- | --- | --- | --- |
| 1-50 | 20 min | About 1 hour, including author turnaround | None; run the routed workflow whole |
| 51-200 | 40 min | 2-3 hours | None; one box usually covers the first pass |
| 201-400 | 60-90 min | 1-2 working days | Agree the pass order before step 1 |
| 401-800 | 90 min per sitting | 2-5 working days | Staged review; the pass-to-sitting assignment is written into the thread |
| over 800 | Not reviewed whole | Open until the split lands | Mandatory split before any pass runs (Law 2); the split plan is the thread's first entry |

Four readings of the table:

- Generated files, vendored code, and lockfiles read at zero: their size spends no budget, but the diff still gets the one question any bulk deserves -- what did the generator actually change.
- AI-authored diffs spend the budget differently: line count understates them, because verification dominates reading. Workflow 7's high-suspicion mode sets the box; the size band sets only the floor.
- The budget is a ceiling, not a quota. Finishing early with a full coverage statement is the intended outcome; unused minutes are returned, not refilled with re-reading.
- Author turnaround sits inside the thread budget but outside the reviewer's box. The re-review is sized by the fix diff, not by the original -- a two-line fix after a 400-line review is a 20-minute session, and the record should say so.

**Adjustments to the band.** Three states resize the band, and each resize is stated in the thread when the session starts:

| State | Adjustment | Why |
| --- | --- | --- |
| Hotfix routing (Workflow 2) | Band shrinks to the workflow's 30-minute box; the split threshold drops to roughly 200 lines | Pressure is the point of the route; a hotfix too big to verify fast is not a hotfix |
| Mechanical bulk (renames, formatting, generated moves) | Reading budget shrinks hard; the verification lines still run | The risk is in what the tooling missed, not in what the lines say |
| Post-incident routing (Workflow 9) | The proof protocol adds a fixed ~15 minutes on top of the band | The proof is non-negotiable; the band never buys it out |

Band and box, composed, for a concrete case:

```text
Band x box -- PR #2308 -- Workflow 4 -- 610 changed lines
Band 401-800: staged sittings; pass order agreed before step 1.
Box 90 min per sitting; Workflow 4's eight steps divide across them.
Sitting 1: steps 1-4 (surface, sinks, authz map, denial tests).
Sitting 2: steps 5-8 (encoding, session, exposure, attack cases).
The coverage statement names the staging; no sitting approves alone.
```

**When to request a second reviewer.** Section 11 carries the mandatory cases -- Law 15's second reviewer on the Workflow 4 full pass and on any hotfix touching auth or user data ([H8]) -- and the handover template they use. This is the operational trigger list: the observable states that summon a second reviewer instead of heroics. Any one row is enough:

| Trigger | Why one reviewer is not enough | The split that follows |
| --- | --- | --- |
| Two or more BLOCKs in one thread | Severity concentration signals a surface one person is reading alone | First reviewer keeps the routine passes; second takes the BLOCK surfaces |
| The diff crosses two or more trust boundaries | Boundary defects hide between boundaries; one reviewer traces one path at a time | One boundary each; the shared boundary is reviewed twice |
| Two findings carry "I think" or "I believe" | A hedged finding is an unfounded finding waiting for a second pair of eyes | Second reviewer takes exactly the hedged claims and grounds or kills them |
| The box expired twice and the pass is still incomplete | The diff is beyond any one person's sitting budget | Relay split, resumed from the session record |
| The reviewer owns the module under review | Author and reviewer of one surface is one person holding two contracts | Anyone else reviews; the owner supplies context and artifacts only |
| The verdict is contested in the thread | A contested verdict is data, not noise | Mirror split, reconciled in the thread |
| A fix for the reviewer's own finding needs review | The finding's author reading its fix is the same eyes twice | Reviewer takes the fix; second takes the surface around it |
| The surface needs domain the reviewer lacks (crypto, billing, the a11y stack) | Depth cannot be improvised inside one box | Specialist pass first; second reviewer if the fix itself needs review |

Requesting is one written line with a name, a scope, and a date; a request without a name is a wish, and the phrases at the end of this section carry it. One anti-trigger: volume alone never summons a second reviewer -- a wide, shallow diff is a split, not an opinion; the second reviewer exists for judgment risk, not for page count.

**Who qualifies.** The nearest specialist beats the nearest senior; a second reviewer is chosen for the surface, not for rank, and never the author's manager -- the verdict must stay reviewable upward, not absorbed into it. The ask names the scope, so the second reviewer can size their own box before accepting.

**Split-review patterns.** Section 11's three split rules say where a review may divide; the patterns below say how two or more reviewers actually run the pieces. Each pattern names the rule it composes and what its handoff costs:

| Pattern | Composes | Choose when | Handoff cost |
| --- | --- | --- | --- |
| Relay | Rule 1 (by pass) | A long workflow must finish soon and its steps hand off cleanly | One handoff line; the lowest |
| Guard | Rule 3 (by depth) | Routine passes are clear but one corner is hot, unsafe, or load-bearing | Second reviewer reads the thread first; low |
| Zones | Rule 2 (by surface) | The diff touches two modules that meet in one contract | The boundary is reviewed twice; medium |
| Mirror | Law 15, run independently | The verdict is contested, or the surface is a single point of failure | Two full passes plus a reconcile; the highest |

```text
Second reviewer requested; which pattern?
  |
  +-- Verdict contested, or the surface is a single point
  |   of failure ................................................ Mirror
  |
  +-- One hot corner; the routine passes are clear ............. Guard
  |
  +-- Two modules that meet in one contract .................... Zones
  |
  +-- Same workflow, too long for one sitting .................. Relay
  |
  +-- None of these ........................................... rule 1
      (by pass), and one line on why no pattern fit
```

- **Relay.** Reviewer A runs steps 1 through k and stops at a step boundary -- never mid-pass -- and the handoff line names the step B resumes at. Relay fits the long routes: Workflow 4's security steps, Workflow 9's proof protocol. The ID space continues across the handover: A's findings stay A's, B numbers from the next free ID.
- **Guard.** The first reviewer runs the routine passes to completion while the second takes only the hot corner, in its own box. The guard reports into the same thread, and the verdict block waits: no approval lands before the guard's findings do.
- **Zones.** Each reviewer owns one module's passes end to end. The contract between the modules appears once in the thread as a boundary statement with both names on it, and both reviewers trace it.
- **Mirror.** Two reviewers run the same passes independently and reconcile before anything posts into the shared ID space. Mirror is the most expensive pattern and is reserved for the contested-verdict case; the reconcile entry is a thread entry like any other, in the contract's shape.

Three artifacts the patterns produce:

```text
Mirror reconcile -- PR #2044 -- steps 2-5 -- reviewers A, B
Both found: F-001 BLOCK -- missing ownership check on the delete path.
A only:     F-002 WARN -- stale session check; B re-traced, confirmed.
Neither:    nothing one found that the other independently missed.
Coverage:   steps 2-5 run in full by both reviewers; no group skipped.
Verdict:    BLOCK stands on F-001; F-002 is WARN, disposition @author-1.
```

```text
Relay handoff -- PR #2091 -- Workflow 4 -- A to B
A ran steps 1-4 with artifacts in thread; findings F-001, F-002.
B resumes at step 5 (encoding pass) and runs 5-8 fresh.
Stop at the next step boundary again, or finish: your box, your call.
ID space continues from F-003.
```

```text
Boundary statement -- PR #2117 -- Zones split -- A: billing, B: invoicing
Crosses: Invoice.finalize() calls Ledger.post(amount, currency).
A checks: amount derivation, rounding, refund paths on the billing side.
B checks: posting order, idempotency key, failure handling on the ledger side.
Both trace: the call itself -- argument contract, error contract, retry semantics.
Shared ID space from F-004; the boundary carries both names.
```

**Escalation phrases.** An escalation is one written line in the thread that carries four parts: the fact, the act needed, the owner, and the date. No adjectives about people, no sarcasm, no "as previously stated". The phrases below are defaults; a team rewrites them once and keeps them:

| Situation | Phrase, written verbatim | What it enforces |
| --- | --- | --- |
| Box expired mid-pass | "Box expired during S4; stopping here as PARTIAL. Re-queue to a named reviewer by Thursday, or I split at the S4 boundary." | The expiry rule in section 11 |
| Requesting a second reviewer | "Requesting second reviewer: two trust boundaries crossed. I take the payment surface; who takes the session surface, by when?" | The trigger table above |
| The diff is two reviews | "Two purposes in one diff. Split the flag flip from the migration; I start on the smaller half today." | Law 2 |
| Author evidence overdue | "Waiting on the denial-test output since Monday. In the thread by Friday, or the session ends PARTIAL and re-queues." | R-REV-56 |
| A BLOCK disposition stalls | "F-002 (BLOCK) has no named owner after three days. @team-lead: assign a disposition before merge." | R-REV-58 |
| Reviewer silence | "No thread response in two business days. Re-routing to @reviewer-3 with the thread as handoff." | The re-queue rule in section 11 |
| Urgency pressed against a BLOCK | "The BLOCK stands regardless of the window. The disposition is @owner's call, and it needs a name in the thread before merge." | R-REV-57 and R-REV-58 |
| Verdict contested | "Verdict contested. Invoking a mirror split on steps 2-5; reconcile in this thread tomorrow, both reviewers." | The mirror pattern above |
| Coverage papered over | "The coverage statement must name what was skipped and why. 'Reviewed' alone does not exit this workflow." | R-REV-06 |
| A pass skipped under pressure | "Skipping S6 is a decision with a name, not a mood; the coverage line records it and @owner signs the risk." | The coverage statement, R-REV-06 |
| No second reviewer found | "No second reviewer by Friday: the review does not approve; it re-queues with the thread and the shortfall named." | Law 15 |

**What makes it an escalation.** The four parts are load-bearing: a line missing the owner is a complaint, a line missing the date is a wish, and a line missing the fact is a mood. Escalation is not conflict; it is the thread asking for a decision it cannot make alone, addressed to the one person who can make it, with a date after which the asker acts.

**The cadence.** One escalation, one stated wait, then the asker acts. A second escalation before the stated date is noise; silence past the date is the answer, and the action the phrase promised is the one taken. Escalation that never acts is complaint with better grammar.

**Delegation when the box shrinks.** A shrunken box is a delegation instruction. The movable list in section 11 -- verification runs, specialist passes, mechanical proof steps -- goes out first, in writing, with the artifact's return into the thread named as part of the ask. What stays with the reviewer is the judgment the box exists to spend. Two inversions to refuse: delegating the judgment and keeping the typing, and keeping everything while asking for a second box on work another person could have run in parallel overnight.

**Where the numbers end.** Every number and phrase in this section is a default; overriding one is a one-line edit to the team's copy of this file, made once and applied to every workflow. What is not local is the shape: budgets stated before the session starts, second-reviewer requests with names and dates, splits that hand over through the thread, escalations with the four parts. A review that runs over budget silently is worse than one that stops loudly; the record survives the second and not the first.

## 13. Review interlocks and delegation

A review does not end at a verdict; a verdict is an input. Three skills sit downstream of every thread and consume what the review produces: collestro-secure turns security surfaces and findings into gate runs, collestro-build turns regression debt into tests that must go green, and collestro-ship turns the verdict block into a release decision. This closing section defines the three interlocks -- what crosses each boundary, in which direction, what must return, and what closes the loop. It is last because it is where every other section points: the workflows' exit criteria produce a ledger and a verdict block, and this section names who receives them.

**The map.** One thread, three downstream consumers, every arrow returning to where it started:

```text
Review thread (this file)
  |
  +-- surfaces, security findings, denial tests ------> collestro-secure
  |        gate runs; returns gate verdict + raw artifacts
  |
  +-- dispositions, regression debt, proof items -----> collestro-build
  |        regression work; returns task IDs + green runs
  |
  +-- verdict block, findings ledger, coverage -------> collestro-ship
  |        release decision; returns the decision
  |
  +-- every return lands in the thread; the thread is the contract
```

**The thread is the only interface.** Work crosses an interlock in exactly one form: as thread content. A finding handed to collestro-build is the six-field contract plus a disposition; a surface handed to collestro-secure is the list of trust boundaries the review traced, with source and sink anchors; a verdict handed to collestro-ship is the verdict block -- verdict, findings ledger, coverage statement, dispositions -- nothing more, nothing less. A downstream skill that works from an off-thread summary produces work the review cannot cite; the exchange did not happen.

**What never crosses.** Four things stay home:

- The reviewer's private notes -- if they mattered, they are in the thread already.
- Unconfirmed scanner output, from any tool; it becomes thread content only after a reviewer confirms it in the contract's shape.
- A severity without its evidence -- the Why field travels with the finding or the finding does not travel.
- Any summary of the thread that is not the thread, in either direction.

**Interlock 1: collestro-secure gate runs.** The heavy security machinery -- scanners, fuzz passes, policy checks -- belongs to the secure skill, and a review borrows it at defined moments rather than improvising it. The five lines echo the shared step shape, because a handoff is a step that crosses a boundary and verifies the same way:

- **Trigger.** The change routed through Workflow 4; or a security-group finding needs tool confirmation the reviewer cannot produce locally; or the author's fix for a security finding needs independent verification.
- **Hands over.** The surface list (every trust boundary traced, with anchors), the denial tests the review wrote or expects, and the findings that motivate the run.
- **Returns.** A gate verdict and the raw artifacts, posted into the thread as artifacts.
- **If it fails.** The gate run cannot reproduce the surface list -- anchors moved, symbols renamed: the run is a WAIT; the reviewer re-anchors from the current revision and rewrites the handoff line, because a gate run against a stale revision proves nothing.
- **Stays open until.** The return lands. The review thread stays open while the run is in flight; an approval does not precede the gate result it depends on.

On return, the reviewer's obligation is the one section 11 sets for all machine output: a gate finding becomes a thread finding only after a reviewer confirms it, opens the anchor, and writes it in the contract's shape; a green gate is one line of context, never an approval. The verdict block may cite the gate run as evidence -- not as the verdict.

**Interlock 2: collestro-build regression work.** Regression debt is the review's second export, and the handoff is a task, not a finding dump:

- **Trigger.** A WARN or NOTE whose disposition is "fix with a test"; the proof protocol's list from Workflow 9; a suite the review found flaky, missing, or wrong.
- **Hands over.** One line per task: the finding's anchor (path and line), the rule it cites, the failure mode in one sentence, and the condition that must go green.
- **Returns.** Task IDs and run results, posted into the thread.
- **If it fails.** The task cannot state its green condition in one sentence: the finding is under-specified; it returns to the reviewer to sharpen the Why before a test is written.
- **Closes with.** The returned run attached to the finding. A disposition that says "fixed" without the run in the thread is an unverified claim, and the finding stays open.

The direction runs both ways. A regression test that fails on head reveals a live defect the review missed: it comes back as a new finding in the same thread if the change is still under review, or as a new thread citing the old one if the change already merged. Build never edits the review's ledger; it sends evidence, and a reviewer writes the finding.

**Interlock 3: collestro-ship release decisions.** The verdict block is ship's input, and ship is the one consumer that reads it whole rather than in parts:

- **Trigger.** The review reaches a verdict on a change headed for a release train.
- **Hands over.** The verdict block: verdict, findings ledger (R-REV-60) with dispositions, coverage statement, revision reviewed.
- **Returns.** A release decision, recorded as the thread's last entry.
- **If it fails.** The verdict block is missing a disposition, or carries an open BLOCK under an approve: ship returns it whole; the reviewer completes or corrects the ledger, and the resubmission is a new handoff line -- partial verdict blocks do not ship.
- **Rejects.** An approved-with-open-BLOCK verdict outright (R-REV-57); a WARN without a named disposition goes back to its owner (R-REV-58), not to the reviewer for a verdict change.

When the release window pressures an open WARN, the escalation is a disposition request to the named owner: the reviewer's verdict stands, the owner's disposition moves, and ship decides with the record, not against it. The coverage statement is ship's reality check -- it says what the review never looked at, so the release decision is made on what was checked, not on an implied everything.

**Timing.** The three handoffs happen at three different moments, and none is optional at its moment: the secure handoff before the verdict block is written (gate evidence is verdict input); the build handoff at disposition time (a disposition names the task it spawns); the ship handoff after the ledger is final (ship consumes outcomes, not intentions). A handoff attempted out of order returns to the thread as a WAIT with one line naming the order step that was missed.

**Costs.** The interlocks are not free, and they are not boxed like sittings: a gate run happens outside the reviewer's box and in parallel -- the same rule section 11 sets for measurement in Workflow 5; build tasks spend author time, counted against the thread budget and not the box; a ship read takes minutes and belongs to the last five minutes of the last session, not to a meeting.

**Who may do what with what they receive.** The receiver's rights are as bounded as the reviewer's:

| Receiver | May, with what it receives | May never |
| --- | --- | --- |
| collestro-secure | Run anything on the reviewed revision; attach raw output; flag anomalies back into the thread | Post findings as confirmed; assign severity; approve or un-approve |
| collestro-build | Write and run regression tests; fail a suite; send new evidence back to be written up | Close a finding by writing a test; reassign severity; edit the ledger |
| collestro-ship | Decline a release; time it; cite the coverage statement in the decision | Overturn a verdict; disposition a finding; approve with an open BLOCK |

**The chaining table.** One row per review outcome; each names the receiver, what crosses, what must return, and what closes the loop in the thread:

| Review outcome | Hands to | Carries across | Must return into the thread | Loop closes when |
| --- | --- | --- | --- | --- |
| Approve, clean | collestro-ship | Verdict block, coverage statement | Release decision | Decision recorded as the thread's last entry |
| Approve, WARNs open | collestro-ship; collestro-build for the test debt | Dispositions per WARN, task anchors | Task IDs, green runs, release decision | Every WARN dispositioned with evidence attached |
| BLOCK, fix in flight | collestro-secure if security; collestro-build if regression | The finding, surface list, denial tests | Gate verdict or green run | Re-review verdict on the fix revision |
| BLOCK, accepted risk | collestro-ship | Disposition with a named owner | Release decision citing the risk | Decision recorded; the risk register carries it forward |
| Security route (Workflow 4) | collestro-secure | Surface list, denial tests, security findings | Gate verdict, confirmed findings | Gate evidence in the thread before the verdict block |
| Performance route (Workflow 5) | collestro-build | Benchmark deltas, hot-path anchors | Before and after runs | A measured delta attached to each performance finding |
| Post-incident route (Workflow 9) | collestro-build | Proof protocol results, regression list | A green regression suite | Suite run attached; the proof recorded in the thread |
| AI-generated route (Workflow 7) | collestro-secure on suspicion | Existence-check results, provenance notes | Gate verdict on the flagged surfaces | Suspicion confirmed or retired, in the thread |
| PARTIAL or re-queued | None -- stays internal | Session record, handoff line | The resumed session record | A full coverage statement at exit |

**Reading the table.** "Hands to" names the receiver and nothing else -- a row with two receivers hands to each in the same form, not as one merged summary. "Must return" is the reviewer's claim to check, not the receiver's promise. "Loop closes when" is an exit criterion the thread carries for the exchange, and it fails the verdict block if it stays open.

**Loop closure.** Every arrow points back into the same thread. The interlocks are not a pipeline the review exits; they are a hub the review stays at until the returns land. The test for any exchange is one question: can a stranger reading the thread alone reconstruct what was handed off, what came back, and who decided? If the answer needs chat logs or a meeting, the exchange did not close, and the exit criteria are not met.

**When a downstream result contradicts the review.** Three cases recur: a gate run finds what the review cleared; a regression test fails on head; ship declines because of what the coverage statement admits. All three route back the same way. The contradiction enters the thread as a finding in the contract's shape, severity assigned by the catalog's tests, and the verdict block is amended by the reviewer who wrote it. A downstream skill never edits the verdict; it sends the evidence, and the reviewer owns the amendment -- the same accountability section 11 fixes for findings between people.

**Verifying the return.** The reviewer who handed off checks what came back -- re-verify, not re-derive: the handoff line states what was asked, so the return is checked against the ask, one open at a time. A return that answers a different question is sent back with the original ask quoted; a return that answers it fully becomes evidence, cited in the thread wherever it is used.

**Handoff lines.** Each handoff is one thread line, quotable and checkable, with five fields: the arrow and receiver, the anchor (what the handoff is about), the ask, the expected return, and the signer. Three shapes:

```text
-> secure: Workflow 4 route, PR #2210. Surface list and 6 denial tests
   are in thread; findings F-001, F-003. Asking for a gate run on head
   r7. Return: gate verdict plus raw artifacts into this thread.
   -- @rev-1
```

```text
-> build: F-004 disposition is "fix with a test". Anchor: pricing hook
   at checkout.py:212. Failure mode: discount applies after tax; the
   test pins order of operations. Green run returns here before F-004
   closes. -- @rev-2
```

```text
-> ship: verdict block for Tue's train cut. Approve; F-002 WARN accepted
   by @owner-1, risk logged; ledger and coverage statement in thread,
   two groups skipped and named. Decision returns here as the last
   entry. -- @rev-3
```

**Interlocks under hotfix pressure.** The hotfix route (Workflow 2) compresses all three without deleting any: the gate run scopes to the fix revision and its touched surfaces only; the regression test may become a named follow-up task with a date, recorded in the thread before merge; the ship decision cites the hotfix record -- compressed passes, the [H8] sign-off where auth or user data was touched, the deferred record included. Compression changes the size of each exchange, never the shape; a hotfix that skips the return path has skipped being a review.

**Direction two: work that comes upstream.** The arrows point both ways. A gate run that finds a defect on a merged change originates a new thread, citing the old one; a build suite that turns flaky on an unrelated path routes a review of it; a ship decision that questions what the coverage statement admits sends the thread back for a stated pass. Upstream work arrives as a request in the origin thread and becomes a review exactly like any other -- routed, boxed, and recorded. The interlocks do not create a second class of review; they create the demand for one.

**Anti-patterns.**

1. **The vanishing handoff.** Work sent downstream, returns never posted. Countermeasure: the chaining table's "Must return" column -- an exchange without a return line is an open loop, and open loops fail the exit criteria.
2. **The gate run that outranks the thread.** A green gate used to wave away an open BLOCK, or a red gate pasted into the thread as findings without confirmation. Countermeasure: gate output is evidence; the reviewer confirms it, the contract shapes it, the catalog assigns its severity.
3. **The ship read-through.** A release decision made by reading the diff instead of the verdict block. Countermeasure: ship consumes the verdict block; a decision citing anything else is not a decision on the record.
4. **The sideways summary.** Findings crossing to a downstream skill as a chat summary. Countermeasure: the thread is the only interface; what is not in the thread was not handed over.
5. **The merged-and-forgotten loop.** The change merges, the build task lands nowhere, the proof never goes green. Countermeasure: the chaining table's close conditions; a follow-up without a name and a date is the vanishing handoff wearing a later timestamp.

**The interlock invariant.** Sections 2 through 10 fixed the routes, section 11 fixed the attention, section 12 fixed the numbers and the words, and this section fixed the reach: the review's record is not an end product but a load-bearing input to secure's gates, build's regressions, and ship's decisions. The invariant across all three is the one this file opened with -- the thread is the product -- extended one hop: the thread is also the contract. A team that keeps these loops closed will find its release arguments shrink to what the record supports, which is the quiet purpose of every line in this file.
