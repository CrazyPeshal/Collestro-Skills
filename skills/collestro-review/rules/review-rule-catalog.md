# Review Rule Catalog

## Table of contents

- [1. How to use this catalog](#1-how-to-use-this-catalog)
- [2. Severity legend and finding format](#2-severity-legend-and-finding-format)
- [3. Preparation rules R-REV-01 to R-REV-06](#3-preparation-rules-r-rev-01-to-r-rev-06)
- [4. Design review rules R-REV-07 to R-REV-14](#4-design-review-rules-r-rev-07-to-r-rev-14)
- [5. Correctness rules R-REV-15 to R-REV-22](#5-correctness-rules-r-rev-15-to-r-rev-22)
- [6. Security review rules R-REV-23 to R-REV-30](#6-security-review-rules-r-rev-23-to-r-rev-30)
- [7. Performance review rules R-REV-31 to R-REV-36](#7-performance-review-rules-r-rev-31-to-r-rev-36)
- [8. Accessibility review rules R-REV-37 to R-REV-42](#8-accessibility-review-rules-r-rev-37-to-r-rev-42)
- [9. Tests review rules R-REV-43 to R-REV-48](#9-tests-review-rules-r-rev-43-to-r-rev-48)
- [10. Feedback writing rules R-REV-49 to R-REV-56](#10-feedback-writing-rules-r-rev-49-to-r-rev-56)
- [11. Decision and follow-up rules R-REV-57 to R-REV-60](#11-decision-and-follow-up-rules-r-rev-57-to-r-rev-60)
- [12. The finding output contract](#12-the-finding-output-contract)

### Rule index

Preparation: [R-REV-01](#r-rev-01) | [R-REV-02](#r-rev-02) | [R-REV-03](#r-rev-03) | [R-REV-04](#r-rev-04) | [R-REV-05](#r-rev-05) | [R-REV-06](#r-rev-06)

Design: [R-REV-07](#r-rev-07) | [R-REV-08](#r-rev-08) | [R-REV-09](#r-rev-09) | [R-REV-10](#r-rev-10) | [R-REV-11](#r-rev-11) | [R-REV-12](#r-rev-12) | [R-REV-13](#r-rev-13) | [R-REV-14](#r-rev-14)

Correctness: [R-REV-15](#r-rev-15) | [R-REV-16](#r-rev-16) | [R-REV-17](#r-rev-17) | [R-REV-18](#r-rev-18) | [R-REV-19](#r-rev-19) | [R-REV-20](#r-rev-20) | [R-REV-21](#r-rev-21) | [R-REV-22](#r-rev-22)

Security: [R-REV-23](#r-rev-23) | [R-REV-24](#r-rev-24) | [R-REV-25](#r-rev-25) | [R-REV-26](#r-rev-26) | [R-REV-27](#r-rev-27) | [R-REV-28](#r-rev-28) | [R-REV-29](#r-rev-29) | [R-REV-30](#r-rev-30)

Performance: [R-REV-31](#r-rev-31) | [R-REV-32](#r-rev-32) | [R-REV-33](#r-rev-33) | [R-REV-34](#r-rev-34) | [R-REV-35](#r-rev-35) | [R-REV-36](#r-rev-36)

Accessibility: [R-REV-37](#r-rev-37) | [R-REV-38](#r-rev-38) | [R-REV-39](#r-rev-39) | [R-REV-40](#r-rev-40) | [R-REV-41](#r-rev-41) | [R-REV-42](#r-rev-42)

Tests: [R-REV-43](#r-rev-43) | [R-REV-44](#r-rev-44) | [R-REV-45](#r-rev-45) | [R-REV-46](#r-rev-46) | [R-REV-47](#r-rev-47) | [R-REV-48](#r-rev-48)

Feedback: [R-REV-49](#r-rev-49) | [R-REV-50](#r-rev-50) | [R-REV-51](#r-rev-51) | [R-REV-52](#r-rev-52) | [R-REV-53](#r-rev-53) | [R-REV-54](#r-rev-54) | [R-REV-55](#r-rev-55) | [R-REV-56](#r-rev-56)

Decision: [R-REV-57](#r-rev-57) | [R-REV-58](#r-rev-58) | [R-REV-59](#r-rev-59) | [R-REV-60](#r-rev-60)

## 1. How to use this catalog

This catalog turns the fifteen laws in `laws/review-laws.md` into sixty numbered, checkable rules. A rule is the checkable form of a law: one sentence of required behavior, a reason, a way to verify it, examples that show the boundary between following and violating it, and the edge case where it bends. When you need the argument behind a rule, read its law; when you need the move, read the rule.

**Rule keywords.** The keywords MUST, MUST NOT, SHOULD, SHOULD NOT, and MAY are used as defined in RFC 2119 (S. Bradner, BCP 14, 1997). The mapping to severities is fixed:

- A MUST or MUST NOT violation is a BLOCK finding.
- A SHOULD or SHOULD NOT violation is a WARN finding, unless the author records an explicit exception in the thread.
- A MAY violation is at most a NOTE, and usually a Nit.

**Group map.** The rules are grouped by review phase:

| Rules | Phase | Questions the group answers |
| --- | --- | --- |
| 01-06 | Preparation | Am I ready to review this change at all? |
| 07-14 | Design review | Is the shape right before the lines are right? |
| 15-22 | Correctness | Does it work, including when it should not? |
| 23-30 | Security review | What can an attacker do with this change? |
| 31-36 | Performance review | What does this cost at production scale? |
| 37-42 | Accessibility review | Who does this change exclude? |
| 43-48 | Tests review | Do the tests carry the change's claims? |
| 49-56 | Feedback writing | Does the thread communicate findings that survive? |
| 57-60 | Decision and follow-up | What does the approval commit the team to? |

**Review flow.** For a full review, run the groups in order: preparation, design, correctness, security, performance, accessibility, tests, feedback, decision. For a small change, preparation, correctness, and the one specialist group the change touches may be enough -- but say which groups you ran and which you skipped, because an unstated skip reads as a completed pass.

**Exceptions.** A MUST may be excepted only in writing: name the rule, the reason, the risk accepted, and the owner, in the merge record. A SHOULD may be excepted in the thread with a sentence. An unrecorded exception is a finding, not a decision.

**Scope.** These rules govern reviews of product source changes. Generated, vendored, and locked code follow the reduced protocols in R-REV-02 and R-REV-06: review the generator, the version, and the boundary, and record that protocol as the coverage. Rules R-REV-49 to R-REV-60 apply to every review regardless of change type.

**Relationship to the laws.** Each rule names the law it operationalizes where the connection matters. The catalog answers "what do I check and how"; the laws answer "why this check and what happens without it". A reviewer who can cite both is twice as hard to argue with and half as likely to need to be.

## 2. Severity legend and finding format

Every actionable finding in a review using this catalog carries one of three severity labels. The label belongs to the finding, not to the reviewer's mood, and its meaning is contractual: it tells the author what merge depends on.

**BLOCK** -- a defect or standard violation that must be resolved before merge. Examples: input crossing a trust boundary without validation, a failure path that ends in silent data loss, a bug fix without its regression test, a new control that cannot be reached by keyboard. A BLOCK names the rule or standard violated and shows evidence; it never expresses displeasure.

**WARN** -- a real risk the author should fix or accept explicitly. Examples: an N+1 on a page capped at fifty rows, an index recommendation with a growth plan attached, contrast just below threshold on a de-emphasized element. A WARN proposes a path or names the risk; the author may accept it in the thread with a sentence.

**NOTE** -- information that requires no action: nits, references, context, praise with a reason. A NOTE without nit framing or informational intent is mislabeled, and a BLOCK disguised as a NOTE is the most expensive mislabel in review.

**Assignment tests.** When the label is not obvious, apply three tests in order:

- The merge test: if the change merged with this finding unresolved, would a defect be live in production or in the codebase's contracts? If yes, BLOCK.
- The signature test: would you accept this risk in writing, with your name on it, in the postmortem? If no, BLOCK or WARN -- never NOTE.
- The action test: does the author need to do anything at all? If nothing, it is a NOTE, and it needs the Nit framing (R-REV-55).

Every finding uses the same format, so threads are skimmable and severities survive copy-paste between tools:

```text
[F-042] BLOCK (R-REV-24)
Where: src/api/orders.py:118 - create_order()
Why:   The handler reads tenant_id from the request body and
       filters by it; authorization is not enforced server-side.
Fix:   Derive tenant_id from the authenticated session, not the
       payload, and add a test that a forged tenant gets 403.
```

The six fields: an ID stable within the PR thread, the severity, the rule reference (recommended, optional), the location precise enough to open the line, the why stated as consequence rather than taste, and the suggested fix stated as a direction rather than an order. Section 12 is the full contract; the short version is on every finding in this catalog's examples.

## 3. Preparation rules R-REV-01 to R-REV-06

Preparation decides whether the review that follows can be honest. A reviewer who skips it produces confident comments about the wrong change; a reviewer who does it produces a plan the author can rely on. These rules cost minutes together, and they are the cheapest detection spend in the whole catalog.

### R-REV-01 Read the requirement before the diff

<a id="r-rev-01"></a>

**Rule (MUST).** Read the linked requirement or issue and the change description before opening the diff, and do not comment until both are understood.

**Rationale.** The diff answers "what changed"; the requirement answers "what should change". Reviewing without the second answer produces confident comments about the wrong question, and the reviewer's attention is spent reconstructing intent the author already documented (Law 1, Law 13).

**Verification.** The reviewer can state, in one sentence before reading code, what outcome the change claims to produce and for whom.

**Good.**

```text
Reviewer, first note on PR #233:

  "Requirement check: #1182 asks that exports survive a restart.
   Reading with that lens -- I will verify the job state machine
   first, then the row-level filters."
```

**Bad.**

```text
Reviewer opens the diff from a notification, skips the linked
issue, and comments:

  "Why is this a state machine? Seems heavy."

  The requirement demanded resumability; the comment relitigates
  the design the requirement forced.
```

**Edge case.** For trivial changes (typo fix, dependency bump) a one-line description may be the whole requirement; the reviewer still reads it before the diff, because even one line can name a constraint.

### R-REV-02 Review in the review tool with full context

<a id="r-rev-02"></a>

**Rule (MUST).** Open the diff in the review tool with the full file, the branch, and the description in view; do not review from notifications, email, or chat previews.

**Rationale.** The notification pane hides line numbers, scroll position, surrounding code, and the thread so far. Reviewing there produces comments that duplicate threads, cite wrong lines, and miss the context that changes verdicts (Law 1, Law 12).

**Verification.** Every comment in the thread is anchored to a file and line that exist in the reviewed revision, and no finding was drafted in chat and pasted without location.

**Good.**

```text
Opened PR #408 in the review tool.
- Read description and linked design doc.
- Read full files for the three changed modules.
- Commented inline at src/queue/worker.py:77 with thread context.
```

**Bad.**

```text
Reviewed from the notification popup on a phone, commented:

  "this looks wrong?" (no file, no line, no thread reference)

  The comment landed on an already-discussed hunk; the author
  spent an evening re-litigating a resolved question.
```

**Edge case.** Generated, vendored, or lockfile-heavy diffs follow the reduced protocol: review the generator, the version bump, and the boundary diff in the tool; do not line-review output (Law 2).

### R-REV-03 Confirm CI status before symptom-level comments

<a id="r-rev-03"></a>

**Rule (SHOULD).** Check whether CI passed and what it measured before commenting on anything a pipeline could answer: build failures, lint findings, flaky tests, or missing types.

**Rationale.** Symptom comments that the pipeline will resolve waste a review round trip and train authors to skim threads (Law 7, Law 12). The reviewer's attention belongs where the pipeline is blind.

**Verification.** The thread contains no comments that state what CI already reports, and CI conclusions the reviewer relies on are cited ("CI shows the migration runs on the 14.2 image").

**Good.**

```text
"CI is green including the migration job on Postgres 14 -- so I
 am reading the migration for lock behavior, which CI cannot see."
```

**Bad.**

```text
"Line 44 has a typo in the log message."
  (eslint reported it two hours earlier; the author had already
   fixed it in a force-push the reviewer did not see)
```

**Edge case.** When CI is red and the author is unresponsive, the reviewer may still review substance; mark symptom findings as assumed-fixed-pending-green rather than re-reporting them.

### R-REV-04 Identify the blast radius before detailed review

<a id="r-rev-04"></a>

**Rule (SHOULD).** Before line-level comments, name what the change touches that outlives it: routes, tables, public APIs, exports, scheduled jobs, and shared modules, and let that list drive the review's depth allocation.

**Rationale.** Depth follows blast radius (Law 1, Law 9). A change that adds an endpoint and a table is a different review object than a change that renames a local variable, and the reviewer who maps radius first spends the long look where multiplication happens.

**Verification.** The review plan (stated in the thread or the note) names the affected surfaces and which specialist group each pulls in.

**Good.**

```text
"Blast radius: new endpoint POST /exports, new table
 export_jobs, one shared util touched. Plan: design pass on the
 endpoint contract, deep pass on the table migration, skim the
 util with a spot-check."
```

**Bad.**

```text
Reviewed all 14 files uniformly, 2 comments each, in order.
The migration with the lock risk got the same 2 minutes as the
config rename; the deep look landed nowhere in particular.
```

**Edge case.** For changes the reviewer has mapped before (same module, same pattern), the radius list may be one line; the point is the map, not its length.

### R-REV-05 Request a walkthrough when reconstruction cost exceeds review cost

<a id="r-rev-05"></a>

**Rule (MAY).** For unfamiliar subsystems or context-poor changes, request a fifteen-minute walkthrough before starting the detailed review.

**Rationale.** Context reconstruction is the reviewer's first cost (Law 13). When it exceeds the review itself, buying the walkthrough is the highest-yield attention purchase available, and skipping it produces verdicts on guesses.

**Verification.** If a walkthrough was declined or unnecessary, the review does not contain verdicts that depend on unstated assumptions; assumptions are stated as assumptions.

**Good.**

```text
"This module predates me and the description links nothing.
 15-minute walkthrough before I comment? Otherwise my first
 comments would be questions I could get answered faster live."
```

**Bad.**

```text
Reviewer guessed the queue semantics from names alone, blocked
on a "duplicate delivery" that the framework deduplicates by
design, and cost the author a day of explaining what a call
would have covered.
```

**Edge case.** When the author is unavailable (vacation, departure), the walkthrough request converts to reconstruction from tickets and history with assumptions labeled; the rule's purpose is honesty about unknowns, not live contact.

### R-REV-06 Record what was reviewed and what was skipped

<a id="r-rev-06"></a>

**Rule (MUST).** The review's final artifact states which files, defect classes, and specialist groups were actually reviewed, and which were skipped, skimmed, or delegated.

**Rationale.** Approval is a contract (Law 10): the record is what postmortems, audits, and the next reviewer inherit. Coverage unstated is coverage invented, and the team mistakes a partial pass for a full audit.

**Verification.** The approval or summary note contains a coverage statement; findings that claim full review are supported by the note rather than contradicted by it.

**Good.**

```text
Approval note on PR #1188:
  "Read fully: webhook handler, signature verification, tests.
   Skimmed: retry config. Not reviewed: Terraform (owned by
   infra in #1190). Security pass: done. Perf pass: not run --
   change is cold-path."
```

**Bad.**

```text
"LGTM"
  (six weeks later, after the incident, no one can reconstruct
   whether the signature path was ever reviewed by anyone)
```

**Edge case.** For bot or mechanical PRs, the coverage statement is one line ("mechanical bump; verified changelog and advisory scan"); brevity is fine, absence is not.

## 4. Design review rules R-REV-07 to R-REV-14

Design rules review the shape before the surface: boundaries, contracts, ownership, and failure structure. A change that passes all of them and still has rough lines is improvable; a change that fails one and shines elsewhere is a rewrite waiting for its incident (Law 3).

### R-REV-07 Review boundaries, contracts, and data flow before line details

<a id="r-rev-07"></a>

**Rule (MUST).** Read and judge the change's structure -- boundaries, contracts, data flow, ownership -- before making any line-level comment.

**Rationale.** Surface polish on a wrong shape is sunk attention (Law 3), and the shape is where defects multiply across every future caller. The first pass is structural anyway; making it explicit turns instinct into findings.

**Verification.** The first comment in the thread addresses structure, or explicitly states the structure was checked and is sound before line notes appear.

**Good.**

```text
First comment on PR #512:
  "Structure check: the new endpoint owns validation and the
   store owns authorization; the retry wraps only the network
   call. Sound. Now reading bodies for boundary handling."
```

**Bad.**

```text
Twenty-two line comments over two days; on day three the
reviewer notices the module calls the database from the request
handler and the whole layering has to change, including eleven
of the twenty-two comments.
```

**Edge case.** For pure mechanical changes (renames, formatting) the structural pass is a scope check, not a design review; say so in one line and proceed.

### R-REV-08 Check the change is the smallest sufficient structure

<a id="r-rev-08"></a>

**Rule (SHOULD).** Ask whether the change is the minimal structure that meets the requirement -- fewer moving parts where possible, more only where the requirement forces them.

**Rationale.** Both directions cost: over-building multiplies maintenance and review surface (Law 2), and under-building forces forks that diverge (Law 3). "Smallest sufficient" is a design check, not a minimalism aesthetic.

**Verification.** The reviewer can name what each new module, table, flag, or abstraction is for, or flags the piece that has no named job.

**Good.**

```text
WARN (design): the change adds an AbstractProviderFactory for
 two implementations with identical lifecycles. What forces the
 abstraction? If the answer is "a third provider next year",
 fine -- if it is "symmetry", the factory is cost without a job.
```

**Bad.**

```text
"Love the layering! Ship it."
  (six months later the abstraction has one implementation, two
   dead hooks, and every bug fix must pass through all three)
```

**Edge case.** Platform and library code earns abstraction earlier than application code; calibrate against the module's actual audience, stated in its README or its law (Law 13).

### R-REV-09 Verify authorization and validation ownership is server-side

<a id="r-rev-09"></a>

**Rule (MUST).** For every new or changed endpoint, confirm that authorization and validation decisions are enforced on the server, per object, and not delegated to the client, the UI, or the gateway alone.

**Rationale.** Client-side checks are UX, not security (Law 14). Any decision reachable by a crafted request is enforced where the request is processed, or it is not enforced.

**Verification.** The reviewer traces one request with a forged or absent field and can state what the server does; the answer is a rejection, not an accident.

**Good.**

```python
# server-side, per object, before any data leaves the store
order = store.get(order_id)
if order.tenant_id != session.tenant_id:
    raise Forbidden()
```

**Bad.**

```javascript
// client bundle: the only place the check lives
if (user.tenantId === order.tenantId) showOrder(order);
```

**Edge case.** Gateways and API middlewares may enforce coarse checks (rate, authn) but never replace per-object authorization; a gateway claim is a lead, not a verification.

### R-REV-10 Check schema migrations for backward compatibility and rollback

<a id="r-rev-10"></a>

**Rule (MUST).** For every schema change, verify the migration is backward compatible with the currently deployed code and has a tested rollback or an explicit no-rollback justification.

**Rationale.** Migrations run against live systems where two code versions coexist (Law 3, Law 9). A column dropped before readers stop reading it is an outage with a changelog entry.

**Verification.** The reviewer can state the deploy order that works (expand, migrate, contract), and the rollback path was executed at least against a production-shaped fixture.

**Good.**

```text
"Migration #77: ADD COLUMN nullable, no default write-back --
 safe under old code. Rollback: DROP COLUMN, data loss only of
 new writes; documented and accepted. Contract step (NOT NULL)
 is deferred to PR #880 after all readers migrate."
```

**Bad.**

```sql
ALTER TABLE orders DROP COLUMN legacy_status;
-- deployed with the new code, while the previous release's
-- workers still SELECT legacy_status; every worker crashed
-- within one poll interval.
```

**Edge case.** Destructive migrations on small, backed-up tables may accept a documented no-rollback path; the acceptance is recorded with an owner, not assumed.

### R-REV-11 Check contract and API changes are additive or versioned

<a id="r-rev-11"></a>

**Rule (MUST).** Any change to a public contract -- API shape, event payload, error codes, config surface -- is additive, versioned, or carries a documented migration plan for every known caller.

**Rationale.** Contracts outlive the change that touches them (Law 3); breaking one silently converts every downstream team into a denormalized test suite that runs in production.

**Verification.** The reviewer can name each known caller and its fate under the new contract; unknown callers block the change until discovered.

**Good.**

```text
"PATCH /orders keeps returning 200 with the old fields and adds
 ` fulfillment_eta ` as additive. v1 clients unaffected; the two
 internal callers are migrated in this PR. Deprecation notice
 for the old error code is in #901, removal dated Q3."
```

**Bad.**

```diff
- return {"status": s, "total": t}
+ return {"state": s.value, "grand_total": t}
  # renamed two fields on a public endpoint; three mobile
  # releases in the field now render blanks where totals were
```

**Edge case.** Internal contracts between two teams in one repo still deserve the check; "internal" contracts break the same way, only with faster discovery and louder meetings.

### R-REV-12 Prefer composition over modifying shared core when evidence supports it

<a id="r-rev-12"></a>

**Rule (MAY).** When a requirement can be met by composing existing pieces rather than editing a shared core module, prefer composition -- unless the evidence in the change shows composition would be a shim with a shorter life than the edit.

**Rationale.** Shared cores concentrate risk (Law 3): every edit re-reviews every consumer's assumptions. Composition keeps changes local (Law 2), but dogmatic composition builds parallel universes that drift; the rule is a default, not a law.

**Verification.** The reviewer can state which consumers of the core the edit touches, or why composition was rejected.

**Good.**

```text
"Rather than editing checkout-core's pricing loop, this adds a
 PricingRule the loop already discovers. Zero core lines change;
 consumers see only new rules. I checked: no consumer depends on
 rule ordering today."
```

**Bad.**

```diff
- def calculate(cart): ...
+ def calculate(cart, is_black_friday, skip_tax, legacy_mode):
    # the shared core now carries one caller's special case;
    # the other 14 callers inherit a flag they must never see
```

**Edge case.** Performance-critical cores sometimes cannot pay composition's indirection; then the edit wins, with a benchmark attached (R-REV-36) and a comment stating the tradeoff.

### R-REV-13 Require justification for new dependencies

<a id="r-rev-13"></a>

**Rule (MUST).** Every new dependency carries a justification: what it does, why the platform cannot, its license, maintenance signals, and its advisory scan result.

**Rationale.** A dependency imports its own CVE history, upgrade cadence, and transitive tree (Law 14). The review is the last cheap moment to refuse one.

**Verification.** The PR description or thread states the four facts, and the advisory scan ran on the resolved lockfile, not on the manifest.

**Good.**

```text
"Adds ` fastxml ` (12 KB, MIT, 4 active maintainers, last release
 19 days ago). Chosen over stdlib for streaming parse of 200 MB
 exports; advisory scan clean on lockfile. Alternative considered:
 stdlib iterparse -- 4x slower on the p95 fixture, benchmark in
 the description."
```

**Bad.**

```diff
+ "left-pad": "^1.3.0"
  # no justification, no scan; six months later the advisory
  # feed flags it and nobody remembers why it exists
```

**Edge case.** Transitive dependencies are the lockfile's problem and the scan's; the reviewer checks the scan covers the resolved tree, not just the direct adds.

### R-REV-14 Verify failure modes are designed at boundaries

<a id="r-rev-14"></a>

**Rule (SHOULD).** At each new or changed boundary, verify the designed behavior for timeout, partial failure, duplicate delivery, and empty input -- designed meaning stated, not incidental.

**Rationale.** Failure modes are design properties, not runtime discoveries (Law 3). A boundary whose failure behavior is "whatever the library does" is a defect with a scheduled premiere.

**Verification.** For each boundary, the reviewer can point to code or a test that answers "what happens when X fails halfway".

**Good.**

```text
"Boundary review of the importer:
  timeout: 30 s, job marked partial, resumable cursor stored
  partial failure: per-row errors quarantined, batch continues
  duplicate delivery: idempotency key on (file_hash, row_no)
  empty input: success with empty result, no side effects
  All four have tests; the duplicate case is the one that
  failed before the fix."
```

**Bad.**

```text
The endpoint's timeout behavior was discovered by the first
production timeout: two minutes of hanging connections, a
wedged worker pool, and a design conversation in an incident
channel instead of a review thread.
```

**Edge case.** Prototypes labeled as spikes (Law 3) may defer failure design; the deferral is a labeled ticket with an owner, never an unstated assumption.

## 5. Correctness rules R-REV-15 to R-REV-22

Correctness rules ask the question every other group assumes answered: does the change do what it claims, including on the inputs it would rather not meet? They run line by line on the changed paths, with the requirement (R-REV-01) open beside the diff, because a correctness BLOCK is the canonical merge blocker and a correctness question answered in one line is the cheapest finding in the catalog.

### R-REV-15 Verify the change satisfies the requirement, not a nearby goal

<a id="r-rev-15"></a>

**Rule (MUST).** Trace each acceptance condition of the requirement through the change and confirm it is implemented in code and asserted in a test; flag any acceptance condition that has no owning line.

**Rationale.** The most expensive correctness defect is a change that works and does nothing required (Law 1, Law 13). Diffs drift from tickets silently, and the reviewer is the only role paid to catch the drift before it ships.

**Verification.** The thread states each acceptance condition and where it is implemented and tested, or names the conditions the change does not cover.

**Good.**

```text
"Requirement #1182: exports survive a restart.
 - job state persisted before processing: yes, line 88
 - resume from cursor: yes, test_resume_mid_batch
 - at-least-once delivery with dedupe: claimed in the
   description, NOT found in code -- asking before blocking."
```

**Bad.**

```text
Requirement said "exports survive a restart". The change added
a progress bar to the export dialog. Sixteen review comments
about the progress bar; nobody checked the restart. The
requirement shipped unmet, behind an approved diff.
```

**Edge case.** When the requirement is ambiguous, the reviewer asks which reading is intended before turning a reading into a verdict (Law 5); the ambiguity itself may be the finding.

### R-REV-16 Follow every new failure path to its end

<a id="r-rev-16"></a>

**Rule (MUST).** For each new or changed error path, trace what happens after the error occurs -- handled where raised, propagated to a caller that handles it, or surfaced to the user -- and flag any path that ends in silence: a swallowed exception, an ignored return code, an empty catch, a dropped future.

**Rationale.** Silent failure is the defect class users experience as data loss (Law 3, Law 14). The path that "cannot happen" is the one running during the incident, because unhandled means unplanned.

**Verification.** The reviewer lists each new error path and its terminal behavior; none terminates in an ignored condition.

**Good.**

```python
try:
    deliver(batch)
except DeliveryError:
    log.exception("batch %s failed; quarantined", batch.id)
    quarantine.put(batch)   # terminal: surfaced and recoverable
    metrics.delivery_failed.inc()
```

**Bad.**

```python
try:
    deliver(batch)
except Exception:
    pass    # terminal: silence; the batch vanishes while the
            # "delivered" counter still reports success
```

**Edge case.** Deliberate best-effort paths (metrics, cache warming) may swallow errors, but only with a comment naming the decision and a metric that would reveal systematic failure.

### R-REV-17 Test every new input against absent, empty, malformed, and oversized

<a id="r-rev-17"></a>

**Rule (MUST).** For each input the change reads -- request field, header, config key, queue message, function argument -- verify behavior for absent, empty, malformed, and oversized values, and flag any case that crashes, corrupts state, or persists garbage.

**Rationale.** Input boundaries are where correctness and security meet (Law 14): the absent field is also the injection vector, the empty list is also the division by zero. The four cases cost minutes to check and dominate incident counts.

**Verification.** Each new input has a stated answer for the four cases, in code or in tests the diff adds.

**Good.**

```text
"Input check on the new ` discount_code ` field:
 absent: treated as no discount (test covers)
 empty string: same as absent (test covers)
 malformed %%%: rejected with 400, logged with context
 5,000 chars: rejected by the length cap before parsing"
```

**Bad.**

```text
The new header parser assumed every request carried the header.
The first monitoring agent that omitted it took checkout down
for eleven minutes; the review had spent its attention on the
response formatter instead.
```

**Edge case.** Internal functions may document a caller contract instead of guarding ("caller guarantees non-null") -- the contract is then part of the review, and the caller is in the diff or named.

### R-REV-18 Check shared state for races, idempotency, and ordering assumptions

<a id="r-rev-18"></a>

**Rule (SHOULD).** For code that reads and then writes shared state -- rows, caches, files, counters, flags -- verify the read-modify-write is atomic or idempotent, and that no correctness claim depends on an execution order the system does not guarantee.

**Rationale.** Races pass every single-threaded review and every test (Law 1). The reviewer is the last reader who can see two requests interleaved on the diff before production interleaves them for real.

**Verification.** For each shared write, the reviewer can name what two concurrent operations produce, and the answer is either serialized (lock, transaction, queue) or harmless.

**Good.**

```sql
-- idempotent by construction: the unique key decides,
-- not the timing of two concurrent clicks
INSERT INTO votes (user_id, poll_id) VALUES ($1, $2)
ON CONFLICT DO NOTHING;
```

**Bad.**

```python
count = cache.get("votes") or 0
cache.set("votes", count + 1)
# two workers between get and set each lose a count; the drift
# is invisible until someone reconciles against the database
```

**Edge case.** Single-process, single-threaded runtimes (a script, a CLI) may skip the check -- state that scope in the review, because "script" is the first thing that grows a scheduler.

### R-REV-19 Verify resources are released on every path, including the failing ones

<a id="r-rev-19"></a>

**Rule (MUST).** For every resource the change acquires -- connection, file, lock, transaction, subscription, worker slot -- verify release happens on the success path and on every error path, and that acquisition order cannot deadlock with any other holder of the same resources.

**Rationale.** Leaks are cumulative defects: each individual miss is invisible and the sum is an outage at hour N (Law 3). Error paths are where releases are forgotten, because nobody reads the catch block as carefully as the try.

**Verification.** Each acquisition has a visible release in the same scope or a framework-managed lifetime, and the reviewer can name what happens when the code between them throws.

**Good.**

```python
with psycopg.connect(dsn) as conn:      # released on throw too
    with conn.transaction():
        reserve_inventory(cart)
        charge(payment)
```

**Bad.**

```python
conn = psycopg.connect(dsn)
reserve_inventory(cart)   # throws on conflict; conn leaks,
charge(payment)           # the pool exhausts by 2 a.m., and
conn.close()              # this close never ran once
```

**Edge case.** Resources with deliberate process-lifetime scope (a connection pool, a singleton cache) are released by the runtime; the review checks the scope claim, not a close call.

### R-REV-20 Check time, timezone, and duration arithmetic for stated assumptions

<a id="r-rev-20"></a>

**Rule (SHOULD).** For each timestamp the change creates, stores, or compares, verify the timezone and format assumptions are stated and consistent: UTC instants for storage, explicit zones at conversion edges, monotonic clocks for durations, and no arithmetic on wall-clock strings.

**Rationale.** Time defects reproduce twice a year and once a century, and reviews miss them because the test ran in one zone on one date (Law 1). The review is cheaper than the March daylight-saving incident.

**Verification.** Each comparison or arithmetic on time can answer "what happens at the DST boundary or on a leap day", from code or test.

**Good.**

```text
"Expiry check uses UTC instants from the DB (timestamptz) and
 converts only at the render edge with the user's zone.
 Durations use the monotonic clock. DST-boundary test included
 for the recurring-job schedule."
```

**Bad.**

```javascript
// local server time, string comparison, no zone anywhere
if (new Date().toISOString().slice(0, 10) > promo.end_date) ...
// promo.end_date was written by a host at UTC+13: the promo
// died one day early for every customer west of it
```

**Edge case.** Domain rules may mandate local time (a pharmacy's opening hours); then the zone is part of the requirement, pinned in a test, and named in the review.

### R-REV-21 Check numeric handling: units, precision, rounding, and overflow

<a id="r-rev-21"></a>

**Rule (SHOULD).** For each numeric value crossing a boundary -- money, percentage, byte size, identifier magnitude -- verify the unit is named where the value is defined, precision survives storage and serialization, and rounding happens once, at the display edge, under a stated rule.

**Rationale.** Numeric defects are silent by design: the code runs, the tests pass, and the totals are wrong in a way the author cannot see (Law 4 -- the code does what it says, not what was meant). Money in floats is the classic, and it is still written weekly.

**Verification.** The reviewer can state where rounding occurs and why the chosen type cannot lose the precision the domain needs.

**Good.**

```text
"Money is integer minor units (cents) end to end; conversion
 to decimal happens only in the invoice renderer, ROUND_HALF_UP,
 once. IDs are int64 with headroom; serialized as strings to
 keep JS clients exact."
```

**Bad.**

```python
total = 0.1 + 0.2              # 0.30000000000000004
charge_user(round(total, 2))   # rounds twice on some paths and
                               # once on others; the audit and
                               # the ledger disagree
```

**Edge case.** Approximate metrics (analytics counters, cache hit ratios) may accept floats and approximate rounding; the tolerance is stated in the thread, not assumed.

### R-REV-22 Enumerate behavior changes visible to existing callers

<a id="r-rev-22"></a>

**Rule (MUST).** For code with existing callers, list the observable behaviors the change alters -- return values, error types, status codes, ordering, defaults, timing -- and confirm each alteration is intended and tested, additive, or announced to the callers it reaches.

**Rationale.** Correctness is relative to the callers the change did not touch (Law 3): a "fix" that swaps an error type is a breaking release to whoever matched on the old one. The list is also the input to R-REV-11's versioning check.

**Verification.** The thread contains the list of observable changes and, for each, either "intended and covered by tests" or a caller-by-caller fate.

**Good.**

```text
"Observable changes for existing callers:
 - empty results return [] not None: intended, three callers
   in this diff, tests updated
 - timeout raises TimeoutError not generic IOError: additive,
   base class preserved
 - row ordering: unchanged, ordering test added"
```

**Bad.**

```diff
- raise ValueError("invalid coupon")
+ raise PermissionError("invalid coupon")
  # "same behavior, better exception" -- except the retry
  # middleware matched ValueError to mean "do not retry", and
  # now every invalid coupon retries for six hours
```

**Edge case.** Internal helpers with their only caller in the same diff are exempt from the list -- the caller is the review's witness. Helpers with unknown callers are not internal.

## 6. Security review rules R-REV-23 to R-REV-30

Security rules apply the attacker's reading to the change: where data crosses a line, what the server decides, and what the system says about itself when it fails. They run on every change that moves data or decisions, whatever the diff size. A security BLOCK outranks every style and design preference (Law 14); the severities in section 2 already encode that order.

### R-REV-23 Classify every external input by trust boundary and follow it to its sink

<a id="r-rev-23"></a>

**Rule (MUST).** For every value the change reads from outside its process -- request body, header, URL, environment, file, queue message, third-party response -- identify the sink it reaches (SQL, shell, template, log, path, redirect) and verify the defense matches the sink, not the field's name.

**Rationale.** Injection lives in the journey, not the field (Law 14). A value called ` safe_comment ` is unsafe the day someone renders it in a template; the review traces the actual path, because names are wishes.

**Verification.** For each external input, the thread names sink and defense -- parameterized query, context-aware escaping, shell array, allowlisted path join -- or states that the value never reaches an interpreting sink.

**Good.**

```python
# sink: SQL    -> defense: parameter binding
cursor.execute(
    "SELECT * FROM orders WHERE tenant = %s AND ref = %s",
    (session.tenant_id, ref),
)
# sink: shell  -> defense: argv array, no shell interpolation
subprocess.run(["convert", src, dst], check=True)
```

**Bad.**

```python
query = f"SELECT * FROM orders WHERE ref = '{ref}'"
cursor.execute(query)   # ref came from the URL; the "defense"
                        # was the field being named reference
```

**Edge case.** Values that already passed one validation layer must be reclassified when they cross a new boundary (DB row to template is a new journey); layered trust is the injection review's most common miss.

### R-REV-24 Verify object-level authorization on every access path

<a id="r-rev-24"></a>

**Rule (MUST).** For every path that reads or writes an object identified by a client-supplied identifier, verify the server checks the actor's right to that exact object on that exact path -- not merely that the actor is authenticated or belongs to some tenant.

**Rationale.** Authentication answers "who"; object authorization answers "whose" (Law 14). The two are confused exactly in the endpoints that handle identifiers, which is why broken object-level authorization leads real-world API incident lists.

**Verification.** The reviewer picks one endpoint, substitutes another tenant's or user's valid identifier, and states from the code what happens; the answer is a denial by an explicit check.

**Good.**

```python
doc = store.get_document(doc_id)
if doc is None or doc.owner_id != session.user_id:
    raise Forbidden()    # object-level, per request
```

**Bad.**

```python
@app.get("/documents/<doc_id>")
@require_login
def get_document(doc_id):
    return store.get_document(doc_id)  # login proves identity,
                                       # not ownership; the ID
                                       # is the whole check
```

**Edge case.** Admin and internal-service paths are not exempt -- they substitute a different check ("caller holds the admin role", "caller is in the service mesh"), and the check must still be per object where objects have owners.

### R-REV-25 Keep secrets out of code, logs, and error surfaces

<a id="r-rev-25"></a>

**Rule (MUST NOT).** Introduce a secret -- key, token, password, credential-bearing connection string -- into source, committed configuration, logs, error messages, or URLs, and do not weaken the redaction of any secret handling the change touches.

**Rationale.** A secret in the diff is a secret in git history forever (Law 10: the review is the last reader before the copy becomes permanent). Log and error paths print whatever is in scope, which is how redaction defeats itself.

**Verification.** The reviewer scans the diff for secret-shaped strings and credential-bearing objects, checks each new log and error statement for what it prints with real data, and confirms needed secrets flow from a managed store.

**Good.**

```python
log.info("payment captured for order %s", order.id)
raise PaymentError("capture failed; correlation id " + corr_id)
# no gateway payloads, no auth headers, no card data anywhere
```

**Bad.**

```python
log.info("captured with key %s", gateway.api_key)  # searchable
resp.raise_for_status()  # prints the full URL -- which embeds
                         # the token as a query parameter
```

**Edge case.** Test fixtures need fake credentials that look real ("sk_test_...") and stay clearly marked fake; real-looking fakes that a scan flags as live are still findings, because someone will reuse them.

### R-REV-26 Verify output is encoded for the context that renders it

<a id="r-rev-26"></a>

**Rule (MUST).** For every value the change sends toward a renderer -- HTML template, JavaScript context, CSS, URL, SQL identifier, markdown -- verify encoding or parameterization matches that rendering context, and that the framework's auto-escaping is not defeated without a matching sanitizer.

**Rationale.** Each sink speaks its own language (Law 14): ` < ` is data in SQL and syntax in HTML. Auto-escaping is the default defense, and a change that switches it off -- ` |safe `, ` dangerouslySetInnerHTML `, raw blocks -- owns the sanitizer that replaces it.

**Verification.** Every escape-defeating construct in the diff has an adjacent justification naming the sanitizer and its context; every template the change touches renders only values encoded for that template.

**Good.**

```javascript
// sink: HTML text node; React escapes by default
<span>{user.displayName}</span>
// deliberate rich text: sanitized to an allowlist first
<div dangerouslySetInnerHTML={{ __html: sanitizeBio(bio) }} />
```

**Bad.**

```html
<span>{{ comment|safe }}</span>
<!-- "safe" with no sanitizer: the first <img onerror=...>
     comment owns every viewer of the page -->
```

**Edge case.** Non-HTML output has contexts too: JSON interpolated into a script tag, formulas in CSV cells, link fields in PDFs. The rule follows the value to wherever it is interpreted, whatever the format.

### R-REV-27 Review dependency changes against the lockfile and the advisory record

<a id="r-rev-27"></a>

**Rule (MUST).** When the change adds, upgrades, downgrades, or removes a dependency, the review inspects the lockfile diff, confirms the advisory scan ran on the resolved versions, and verifies that a removal or downgrade strands no caller.

**Rationale.** The supply chain is an attack surface with a changelog (Law 14): advisories land daily against versions that were clean at authoring time, and the lockfile is the only statement of what actually ships.

**Verification.** The thread states the resolved version (from the lockfile, not the manifest), the scan result on that version, and -- for removals -- the search that found no remaining imports.

**Good.**

```text
"Lockfile diff: requests 2.31.0 -> 2.32.3 (advisory GHSA-xxxx
 forced the bump); scan clean on the resolved tree. The four
 call sites use get/post only, both unchanged in 2.32. No
 downgrades."
```

**Bad.**

```diff
- "lodash": "^4.17.20"
+ "lodash": "^4.17.21"
  # manifest-only bump; the lockfile was regenerated by hand
  # and now pins 71 packages nobody meant to move, three of
  # them with open advisories
```

**Edge case.** Pinned internal mirrors shift the check, not the duty: verify the mirror's sync lag and that the scan covers the mirror's index, not upstream's.

### R-REV-28 Treat authentication and session changes as security-critical by default

<a id="r-rev-28"></a>

**Rule (MUST).** Changes to login, token issuance or validation, session lifetime, logout, password or MFA flows, and permission grants or revocations get the full security pass: lifetimes bounded and enforced server-side, revocation effective, secret comparisons constant-time, and every state change authenticated and auditable.

**Rationale.** Auth defects do not degrade; they total (Law 14). A session that logout fails to kill, or a grant that lingers after a role change, turns every other control in the system into decoration.

**Verification.** For each touched auth surface, the reviewer can state the token lifetime and where it is enforced, what revocation invalidates and when, and which audit record the grant or revocation writes.

**Good.**

```text
"Session change review:
 - cookie: HttpOnly, Secure, SameSite=Lax, 8h absolute cap
 - logout: server-side session store delete, not just the
   client cookie drop; verified the old id is rejected after
 - grant change: audit row written in the same transaction
   as the grant itself"
```

**Bad.**

```python
sessions.pop(token, None)  # logout "done": the cookie is gone
                           # client-side, but the store still
                           # honors the token for 23 more hours
```

**Edge case.** Prototype and internal-tool auth is still auth: if the tool reaches real users or real data, the rule applies in full, and "internal" must be a network fact, not an intention.

### R-REV-29 Keep failures informative inside and quiet outside

<a id="r-rev-29"></a>

**Rule (SHOULD).** Error responses, logs, and user-facing messages the change produces reveal no internals -- stack traces, SQL, file paths, framework versions, other users' identifiers -- while still carrying enough context for the on-call to act.

**Rationale.** Error paths are the attacker's easiest probing surface (Law 14): trigger the error, read the trace, map the stack. Verbose-to-outside and silent-to-inside is the pair that fails; the fix is routing, not silence.

**Verification.** For each new error path, the reviewer states what an external caller sees (generic message plus correlation id) and what the internal log gains (exception and context, no secrets per R-REV-25).

**Good.**

```python
except ValidationError as exc:
    log.warning("order rejected: %s; keys=%s",
                exc, sorted(payload.keys()))
    return error_response(400, "invalid order", corr_id)
```

**Bad.**

```python
except Exception as exc:
    return error_response(500, str(exc))  # hands the client the
                                          # query, the table, and
                                          # the driver version
```

**Edge case.** Debug modes that expose detail must be off by default, gated by configuration the review can see, and never keyed by a client-supplied flag alone.

### R-REV-30 Check new exposure for rate limits, replay, and cost amplification

<a id="r-rev-30"></a>

**Rule (SHOULD).** For each new externally callable path, or an existing path made more expensive, verify it defends against the three abuse multipliers: high-frequency calls (rate limit), recorded-then-replayed calls (idempotency key or nonce), and expensive-per-call behavior (work bounded per request).

**Rationale.** Availability is a security property (Law 14): the unlimited endpoint is a denial of service with an API key, and the expensive one concentrates the damage into a single request.

**Verification.** The thread states, per new path: who may call it, how often, what one call costs, and what bounds that cost -- or marks the path internal-only with the network fact that enforces that.

**Good.**

```text
"POST /reports: auth required; limiter 10/min/user at the
 route; one call bounded to 50k rows server-side; idempotency
 key required so retries cannot double-render. Cost figures
 live in the perf pass notes."
```

**Bad.**

```python
@app.post("/reports")
def build_report():
    rows = load_all()   # authenticated but unbounded: one curl
    render(rows)        # with a wide date range holds a worker
                        # for 40 minutes; five curls hold five
```

**Edge case.** Internal paths skip public rate limits but not bounding: an internal job that one misconfigured loop can call ten thousand times a minute still needs a bound, just at a different layer.

## 7. Performance review rules R-REV-31 to R-REV-36

Performance rules spend the review's attention where production frequency multiplies cost (Law 9). They are mandatory-in-spirit on hot paths and optional on cold ones, and the reviewer says which this is before the pass starts. Every performance claim in a review is backed by a measurement or an explicit estimate with its assumptions, never by instinct alone.

### R-REV-31 Match every new or changed query to its index and row estimate

<a id="r-rev-31"></a>

**Rule (SHOULD).** For each new or changed database query, verify an index serves its filter and sort, estimate the rows it touches at production volume, and flag sequential scans, N+1 loops, and queries whose cost grows with unrelated table size.

**Rationale.** Queries are cheap at fixture scale and quadratic at production scale (Law 1, Law 9). The review sees both scales only if the author supplies realistic volumes, so the rule includes demanding them.

**Verification.** The thread names the plan or the reasoning when no EXPLAIN is available: which index, roughly how many rows at real volumes, and what the query costs per request.

**Good.**

```text
"Query review, orders_by_tenant: the (tenant_id, created_at)
 index serves filter + sort; ~400 rows per tenant at p99
 volume, fetching one page of 50. The loop over line items
 uses a second query with an IN batch, not one query per
 order -- the N+1 from the draft is gone."
```

**Bad.**

```python
for user in users:                    # one query per user
    user.last_login = get_last(user)  # 10k users -> 10k queries
                                      # per render; fine locally,
                                      # the pool dies at 50 conn
```

**Edge case.** Small bounded tables (country lists, feature flags) may deliberately scan; the bound and the row count are stated, so the scan is a decision, not an accident.

### R-REV-32 Bound every list, loop, and accumulation the change creates

<a id="r-rev-32"></a>

**Rule (MUST).** Every operation whose input size the change does not fully control -- list endpoints, batch jobs, loops over external data, in-memory accumulations -- carries an explicit bound: page size, row cap, timeout, or backpressure; pagination is not optional on any list endpoint reachable by users.

**Rationale.** Unbounded work is the defect that needs no attacker and no race, only a big table and time (Law 9). Memory and latency failures from unbounded accumulation are the most common "it worked in staging" incident class.

**Verification.** For each unbounded-looking construct, the reviewer states the bound in force and where it is enforced: query LIMIT, iterator, streaming, or a cap that answers with an error.

**Good.**

```python
@app.get("/orders")
def list_orders(tenant: Tenant, cursor: Cursor):
    return store.page(            # server-side LIMIT + keyset
        tenant, cursor=cursor, limit=50, max_limit=200,
    )
```

**Bad.**

```python
rows = store.all(tenant)          # 3 rows in dev, 9M in prod
return [render(r) for r in rows]  # the render list is born
                                  # dead at 4 GB, and the JSON
                                  # encoder finishes the job
```

**Edge case.** Export endpoints may legitimately stream millions of rows -- the bound is then time and memory (streaming, no full materialization), not row count; say which bound applies.

### R-REV-33 Demand measurement before accepting or rejecting performance tradeoffs

<a id="r-rev-33"></a>

**Rule (SHOULD).** A performance-based review comment -- for or against -- cites a measurement (benchmark, profile, load test) or an explicit estimate with stated assumptions; "this seems slow" and "it is fast enough" are both unearned verdicts.

**Rationale.** Instinct misranks costs at system scale (Law 1, Law 9): the O(n) loop in C beats the O(1) network call, and the cache nobody measured makes latency worse. The rule keeps performance threads honest on both sides.

**Verification.** Each performance finding names its evidence, and each acceptance of a slow-but-simple path names the same evidence.

**Good.**

```text
"Measured before objecting: p95 of the new serializer is 9 ms
 on the 10k-row fixture, 31 ms at 100k -- under the 50 ms
 budget. Method: 20 runs, warm cache, fixture committed in
 the repo. No finding."
```

**Bad.**

```text
"Please rewrite this in a faster language, the endpoint feels
sluggish."  (the sluggishness was a cold cache and a 2 s cold
 start; the rewrite cost a quarter and gained 40 ms)
```

**Edge case.** When measuring is impractical in review (new infrastructure), the thread records the estimate, its assumptions, and the ticket that will measure it in staging -- a deferred measurement is a plan, not a shrug.

### R-REV-34 Review caches for correctness first, benefit second

<a id="r-rev-34"></a>

**Rule (SHOULD).** Every new or changed cache in the diff states its invalidation story before its hit-rate story: what invalidates an entry, when, by whom, and what stale data costs -- and no cache is added where staleness is invisible or unbounded.

**Rationale.** A cache with a fuzzy invalidation story converts correctness bugs into intermittent ones, the hardest class to reproduce (Law 3, Law 9). The review is where the second hard thing gets priced, or deferred with a ticket.

**Verification.** For each cache, the reviewer can answer the key discipline (what the key includes), the TTL or explicit invalidation, the stale-read blast radius, and how a poisoned entry is cleared.

**Good.**

```text
"Cache review, plan features:
 key: (tenant_id, plan, version) -- version bumps on write
 invalidation: write-through bump, 60 s TTL as backstop
 stale blast radius: a tenant sees old limits for <= 60 s
   after an upgrade; accepted in the thread
 poisoned entry: delete by key from the admin endpoint,
   logged"
```

**Bad.**

```python
@cache.memoize(timeout=0)        # "no TTL" = never invalidates
def get_plan_features(tenant):   # except by redeploy; the new
    ...                          # feature flag rolls out to
                                 # nobody for eleven days
```

**Edge case.** Memoizing within one request's scope has a trivial invalidation story (the request's end); state that scope and the rule is satisfied cheaply.

### R-REV-35 Keep blocking operations out of asynchronous and request threads

<a id="r-rev-35"></a>

**Rule (MUST).** In asynchronous, event-loop, or request-worker contexts, no operation blocks the thread longer than the context's budget: no synchronous file or network IO on an event loop, no long-held locks in request handlers, no CPU-heavy work without a pool or a queue boundary.

**Rationale.** One blocking call freezes every request sharing its thread (Law 9): latency, timeouts, and cascading retries follow from a single line. This is the cheapest performance defect to spot in review and the most expensive to diagnose in production.

**Verification.** For each IO or heavy-compute call in an async or request context, the thread names what runs it (await, pool, worker) and the timeout on the path.

**Good.**

```python
async def handle(req):
    row = await db.fetch_one(q)             # async driver
    rendered = await pool.run(render_pdf, row)  # CPU off-loop
```

**Bad.**

```python
async def handle(req):
    data = requests.get(UPSTREAM)  # sync client on the loop:
    return data.json()             # every concurrent request
                                   # waits on one upstream RTT
```

**Edge case.** Startup, admin, and migration code may block -- they are context, not request paths; the review marks that scope so the next author does not inherit a blocking pattern as house style.

### R-REV-36 Tie performance changes to benchmarks with stated methodology

<a id="r-rev-36"></a>

**Rule (SHOULD).** A change whose purpose is performance -- faster, smaller, fewer calls -- ships with or links a benchmark whose methodology is stated (fixture, machine or class, run count, warm-up, metric), and the review verifies the claim against that methodology, not against the description's adjectives.

**Rationale.** Performance claims are the easiest to make and the hardest to remember (Law 8 extends here: benchmarks are tests). "30 percent faster" without a fixture is a mood, and moods do not survive the next refactor.

**Verification.** The thread contains the numbers, the method, and the fixture location; the reviewer can rerun, or at least name what a rerun would compare against.

**Good.**

```text
"Benchmark for the batch insert: script committed at
 bench/insert_batch.sql, 10k rows, 20 runs, warm pool.
 Before: p50 4.1 s. After: p50 0.9 s. Fixture is the
 anonymized production sample. Claim: 4.5x, matches."
```

**Bad.**

```text
Commit message: "optimize hot loop, 10x faster". No benchmark,
no fixture. The loop was cold in every profile since; the 10x
compared debug against release. Merged, reverted, forgotten.
```

**Edge case.** Tiny mechanical wins (a dict lookup replacing a linear scan) may cite reasoning instead of a benchmark -- when the complexity change is provable by inspection, say that, and keep the claim proportional to the proof.

## 8. Accessibility review rules R-REV-37 to R-REV-42

Accessibility rules ask who the change excludes: keyboard-only users, screen-reader users, low-vision users, motion-sensitive users, and users under time pressure. They apply to any change that renders or structures user-facing interfaces. The bar is WCAG 2.1/2.2 AA as the team's stated floor; a rule marked MUST below is a BLOCK when the floor is missed, not a courtesy note (Law 14: exclusion is a defect with a named population).

### R-REV-37 Verify interactive controls work by keyboard with visible focus

<a id="r-rev-37"></a>

**Rule (MUST).** Every interactive element the change adds or moves -- button, link, input, menu, dialog, custom widget -- is reachable and operable by keyboard alone, with a focus indicator that stays visible, and no keyboard trap on any path out of a component.

**Rationale.** Pointer-only interfaces exclude motor-impaired and power users by construction (Law 14). Mouse emulation in tests proves a mouse works; it never proves Tab order, Enter, Escape, or focus visibility.

**Verification.** The reviewer walks the changed UI by keyboard -- through Tab order, into the control, out of the dialog -- and confirms focus is visible at each stop; the walkthrough, or its absence, is stated in the thread.

**Good.**

```html
<button type="button" onclick="save()" class="btn">
  Save draft
</button>
<!-- native button: focusable, Enter and Space fire it, the
     browser focus ring stays intact -->
```

**Bad.**

```html
<div class="btn" onclick="save()">Save draft</div>
<!-- renders identically, tab-skipped, no role, no key handler:
     invisible to half the keyboard and every screen reader -->
```

**Edge case.** Custom widgets (combobox, tree) follow the ARIA Authoring Practices pattern for their keys; the review checks the pattern's required keys exist, not every optional one.

### R-REV-38 Check semantic structure: labels, roles, headings, landmarks

<a id="r-rev-38"></a>

**Rule (MUST).** Every control has an accessible name (label, aria-label, or text content), every region the change creates has its semantic element or role, and heading levels advance without skipping; structure is carried by semantics, not by pixel arrangement.

**Rationale.** Screen readers traverse semantics, not styles (Law 14). An unlabeled input reads as "edit text"; a section without a landmark is unreachable by navigation; pixels lie about hierarchy because they carry no hierarchy.

**Verification.** For each new component, the thread states its accessible name source and its role; for each new region, the landmark or heading that titles it.

**Good.**

```html
<label for="zip">ZIP code</label>
<input id="zip" name="zip" inputmode="numeric" required>
<section aria-labelledby="results-h">
  <h2 id="results-h">Results</h2>
```

**Bad.**

```html
<input placeholder="ZIP code">   <!-- placeholder is not a
     label: it vanishes on input and reads inconsistently -->
<div style="font-size:20px; font-weight:bold">Results</div>
```

**Edge case.** Icon-only buttons are allowed with an explicit accessible name (aria-label or visually hidden text) and a tooltip as reinforcement; an empty name on an icon button is a BLOCK, not a nit.

### R-REV-39 Enforce contrast thresholds on text and meaningful graphics

<a id="r-rev-39"></a>

**Rule (MUST).** Text and meaningful graphical elements the change colors meet WCAG AA contrast -- 4.5:1 for body text, 3:1 for large text (18pt or 14pt bold and above) and for UI boundaries and icons -- measured in final state, including hover, focus, and shipped-disabled variants, and over the images they sit on.

**Rationale.** Low contrast excludes low-vision users and everyone on a phone in sunlight (Law 14). Contrast fails silently in review because reviewers read on good screens in good rooms; the threshold is the antidote.

**Verification.** Contrast is computed for the changed combinations and stated in the thread with the ratios, or a link to the computed result; "looks fine" is not verification.

**Good.**

```text
"Color check, new badge palette:
 - text #1A3C6E on #EAF1FA: 8.2:1 (AA pass, body)
 - white on #C2502A (button): 4.9:1 (AA pass, large)
 - focus ring #0B57D0 on page background: 3.4:1 (AA pass, UI)
 Computed with the repo contrast script; results in thread."
```

**Bad.**

```css
.hint { color: #B9C4D1; }  /* 2.1:1 on white: shipped because
   it "reads as subtle"; half the support tickets that month
   were "where does it say that" */
```

**Edge case.** Logotypes and purely decorative elements are exempt from AA text contrast, but any text conveying information -- including placeholder and shipped-disabled text that carries meaning -- is not.

### R-REV-40 Announce dynamic changes and manage focus on view transitions

<a id="r-rev-40"></a>

**Rule (MUST).** Content that appears, updates, or disappears without a page load is announced to assistive technology (live region or focus move), and dialogs, routes, and step transitions place focus deliberately on entry and restore it on exit.

**Rationale.** Silent updates are invisible updates to screen-reader users (Law 14): the validation error that pops in, the count that changes, the dialog that opens with focus on the body. Focus discipline is what makes the keyboard walkthrough of R-REV-37 survivable.

**Verification.** For each dynamic change in the diff, the thread states the announcement mechanism and the focus destination; for each dialog or route change, the entry and exit focus targets.

**Good.**

```html
<div aria-live="polite" role="status">
  3 items saved
</div>
<!-- dialog open: focus moves to the first control; on close:
     focus returns to the button that opened it -->
```

**Bad.**

```javascript
toast.textContent = "Saved";
// no live region: the confirmation exists only for users who
// see it appear; screen-reader users retry and double-save
```

**Edge case.** High-frequency updates (tickers, progress polls) use polite live regions with throttled text or an aria-busy flag, so the announcement queue does not drown the user; announce the state, not every frame.

### R-REV-41 Require alternatives for non-text content and meaningful sensory cues

<a id="r-rev-41"></a>

**Rule (SHOULD).** Every image, icon, chart, or media element the change adds has a text alternative proportional to its function -- concise alt for informative images, empty alt for decoration, data tables or summaries for charts, captions or transcripts for media -- and no information is conveyed by color, shape, or sound alone.

**Rationale.** Text is the universal accessor (Law 14): it feeds screen readers, braille, translation, search, and slow connections alike. Sensory-only cues (the red field, the checkbox that turns green) gate information behind one sense.

**Verification.** Each non-text element in the diff has a stated alternative and function ("informative: alt names the chart's takeaway"; "decorative: empty alt"), and each color-coded state has a second channel (text, icon, pattern).

**Good.**

```html
<img src="churn.png"
     alt="Churn fell 2.3 points after the January release">
<i class="icon-error" aria-hidden="true"></i>
<span class="sr-only">Error:</span> Invalid card number
```

**Bad.**

```html
<img src="chart-q3.png" alt="chart">    <!-- names the file,
     not the finding; the takeaway is the information -->
<span style="color:red">*required</span>   <!-- red-only cue -->
```

**Edge case.** Charts too complex for concise alt need the two-part pattern: a short alt naming the chart plus an adjacent table or long description; the review checks the pair, not just the attribute's existence.

### R-REV-42 Respect motion, timing, and reflow limits

<a id="r-rev-42"></a>

**Rule (SHOULD).** Animation the change adds honors prefers-reduced-motion; nothing essential times out so fast that slow readers lose it, or timers are user-extendable; and layouts reflow to 320px width and 200 percent zoom without loss of content or function.

**Rationale.** Vestibular disorders, motor impairment, and screen magnification are mainstream cases (Law 14): a parallax page is a migraine trigger, and a five-second toast is a hidden message to anyone reading it twice.

**Verification.** The thread states, for each animation, the reduced-motion fallback; for each timer, its extension path; and the narrow-viewport or zoom test result.

**Good.**

```css
@media (prefers-reduced-motion: reduce) {
  .card-enter { animation: none; }
}
/* toast: 5 s default; persists until dismissed when focus
   moves into it */
```

**Bad.**

```javascript
setTimeout(() => banner.remove(), 4000);  // the error message
                                          // deletes itself before
                                          // a magnifier user
                                          // ever finds it
```

**Edge case.** Motion essential to meaning (a progress bar's movement showing liveness) may persist under reduced motion if it is paired with a text or state cue ("rendering... 64 percent"); the rule bans motion-only meaning, not motion itself.

## 9. Tests review rules R-REV-43 to R-REV-48

Tests review applies Law 8 -- tests are part of the change -- as concrete checks: what the tests claim, whether the claims are true, whether they would fail if the code broke, and whether they will still pass tomorrow. Test code gets the same correctness and clarity reading as product code; Law 7 exempts formatting debates from review, not the tests' substance from scrutiny.

### R-REV-43 Bug fixes ship with a failing-then-passing regression test

<a id="r-rev-43"></a>

**Rule (MUST).** Every change that fixes a bug includes a test that fails against the pre-fix code and passes against the new code, and the thread states which test that is.

**Rationale.** An untested fix is a claim about history nobody can verify (Law 8, Law 10): the bug's exact reproduction lives only in the author's memory, and the next refactor re-opens it silently. The failing-then-passing run is the only proof the test targets the bug.

**Verification.** The reviewer names the test and its pre-fix failure; a test that passed before the fix documents a behavior, not the bug.

**Good.**

```text
"Fix + regression: test_refund_partial_cancel fails on main
 (asserts 41.50, gets 0.00 -- the bug) and passes here. The
 test pins the exact scenario from ticket #4412, including
 the currency rounding that triggered it."
```

**Bad.**

```text
"Fixed the refund bug and added test_refund_works, which
asserts nothing about partial cancel and passed on main
before the change. Green, useless, and the bug's real
reproduction is now folklore."
```

**Edge case.** Bugs that predate all existing infrastructure (flaky dependency, environment-specific) may be covered by a characterization test plus a ticket for the reproduction rig; the thread records the substitution explicitly.

### R-REV-44 Test the requirement's claims, not the implementation's shape

<a id="r-rev-44"></a>

**Rule (MUST).** Tests the change adds assert observable behavior through public interfaces -- inputs to outputs, states to responses -- and do not couple to private internals whose change should not matter.

**Rationale.** Implementation-coupled tests break on refactors that preserve behavior (Law 3, Law 8): they train the team to update tests mechanically, and their failures stop meaning anything. A suite that fails on rename is noise, and noise gets ignored at scale.

**Verification.** For each new test, the reviewer asks what would make it fail; if the answer includes "restructuring without behavior change", the coupling is the finding.

**Good.**

```python
def test_expired_token_rejected():
    token = issue(ttl=-1)
    res = client.get("/me", headers=auth(token))
    assert res.status_code == 401   # behavior: expired -> 401
```

**Bad.**

```python
def test_expired_token_rejected():
    token = issue(ttl=-1)
    assert store._sessions == {}    # reaches into the store's
    assert handler._cache_hits == 3 # privates: fails on any
                                    # behavior-preserving refactor
```

**Edge case.** Contract tests on serialization boundaries (schemas, wire formats) may pin field names hard -- there the shape is the behavior; state that intent so the coupling is owned.

### R-REV-45 Failure paths get tests, not only the sunny day

<a id="r-rev-45"></a>

**Rule (SHOULD).** Each new behavior's tests cover its failure modes -- invalid input, downstream error, timeout, empty result -- matching the failure design the change claims at its boundaries (R-REV-14).

**Rationale.** Success-path-only suites certify the demo, not the service (Law 8): production spends most of its interesting time in failures, which are exactly the paths that have no test. The review is the moment to demand them, while the failure design is fresh.

**Verification.** The reviewer lists the change's claimed failure modes and marks each tested, untested, or explicitly deferred; untested-and-unmentioned is the finding.

**Good.**

```text
"Failure coverage vs. the boundary claims (R-REV-14):
 timeout: test_importer_timeout_marks_partial -- yes
 partial failure: test_row_quarantine -- yes
 duplicate delivery: test_dedupe_key -- yes
 empty input: covered in the parameterized empty-cases"
```

**Bad.**

```python
def test_import():
    result = importer.run(valid_csv)
    assert result.ok   # the only test: the happy path of a
                       # component whose failure design spans
                       # four documented modes
```

**Edge case.** Failure paths owned by the framework or driver (connection loss handled by the pool) may be accepted without a bespoke test, with the framework's guarantee named in the thread -- accepted reliance is different from unnoticed absence.

### R-REV-46 Tests must be deterministic, isolated, and order-independent

<a id="r-rev-46"></a>

**Rule (MUST).** Tests the change adds pass on any machine, in any order, repeatedly: no reliance on wall-clock, unseeded random, shared mutable state, external network, or execution order; anything the test cannot control is injected and fixed.

**Rationale.** Flaky tests convert the suite from evidence to noise (Law 1, Law 8): each false red costs a re-run and a shrug, and the shrug eventually covers real reds. Determinism is review-blocking because flakiness is unfixable after merge without rewriting the test.

**Verification.** The reviewer scans for the flake sources -- sleep, now(), random, module-level mutation, live endpoints -- and each one found is either injected and fixed in the diff or flagged BLOCK.

**Good.**

```python
def test_report_window(frozen_clock):        # clock injected
    frozen_clock.set("2025-03-01T00:00:00Z")
    report = build_report(now=frozen_clock.now)
    assert report.window == ("2025-02-01", "2025-03-01")
```

**Bad.**

```python
def test_daily_report():
    if datetime.now().hour == 23:   # passes 23 hours a day;
        pytest.skip("flaky late")   # the 24th is the CI run
    assert build_report().day == datetime.now().day
```

**Edge case.** Genuinely probabilistic behavior (hash distribution, sampling) tests its contract with a seed or a statistical bound stated in the test, and the bound is loose enough to survive legitimate library changes.

### R-REV-47 Test names and assertions must agree, one behavior per test

<a id="r-rev-47"></a>

**Rule (SHOULD).** Each test's name states the behavior it verifies, its assertions match that name, and it verifies one behavior; multi-behavior tests and assertion-free tests are flagged for split or deletion.

**Rationale.** The suite is documentation that runs (Law 8, Law 13): its names are how the next author learns what the code guarantees. A test named for X that asserts Y teaches the wrong contract, and a forty-assertion test fails usefully for none of them.

**Verification.** For each added test, the reviewer can predict its assertions from its name; where prediction fails, the name or the test changes.

**Good.**

```python
def test_checkout_rejects_expired_coupons():
    with coupon(expired=True):
        assert checkout(cart).error == "coupon_expired"
```

**Bad.**

```python
def test_checkout():                    # names a function,
    assert checkout(cart).ok            # not a behavior
    assert total == 4150
    assert db_row_status == "open"
    assert email_sent is True           # four behaviors: which
                                        # one failed? (yes)
```

**Edge case.** Parameterized tests satisfy the name-versus-assertion rule per case: the parameter becomes part of the effective name ("rejects expired coupons [past_date]"), so one function may honestly test many cases.

### R-REV-48 Review test code as code, and justify every deleted or weakened test

<a id="r-rev-48"></a>

**Rule (MUST).** Test helpers, fixtures, and configuration in the diff get the same review as product code, and any test that is deleted, skipped, or has assertions removed or loosened carries an explicit justification in the thread -- never "cleanup".

**Rationale.** Tests are the codebase's claims (Law 8, Law 10): a silently deleted test is a silently withdrawn guarantee, and a copy-pasted fixture is tomorrow's divergent truth. Weakened assertions are how suites rot while staying green.

**Verification.** The diff's deleted-assertion count is accounted for; every skip has a reason and, where fixable, an owner and a ticket.

**Good.**

```text
"Removed test_legacy_csv_export: the legacy exporter it pinned
 was deleted in this PR (callers migrated, see the R-REV-22
 list). Skipped test_live_gateway in favor of the recorded-
 interaction suite; ticket #9083 tracks the mock's real-
 response refresh, owner: payments team."
```

**Bad.**

```diff
- assert len(rows) == 50
+ assert len(rows) >= 1      # "fixed flakiness" by deleting
  # the guarantee; the bug that bounded rows at 50 now has a
  # green suite and an unbounded table
```

**Edge case.** Assertion loosening is sometimes correct -- timestamp-format independence, locale neutrality -- and the justification names what the looser form still pins, so the weakening is a decision on the record.

## 10. Feedback writing rules R-REV-49 to R-REV-56

Feedback rules govern the review's product: the thread. They exist because findings that are correct but unread do nothing -- Law 1's attention, spent by the author this time. The finding format itself is the contract in section 12; the rules below are how findings earn the author's reading time. Laws 4, 5, and 11 do most of the work here; the rules link them rather than relitigate them.

### R-REV-49 Every finding is anchored: file, line, and symbol

<a id="r-rev-49"></a>

**Rule (MUST).** Every non-trivial finding states its location -- file, line or line range, and enclosing symbol -- in the reviewed revision, inline in the tool or in the finding's Where field; a finding without a location is a question, and is phrased as one.

**Rationale.** Location is what makes a finding checkable and auditable (Law 10, Law 12): the author goes straight to the code, the next reviewer can re-verify, and the postmortem can cite it. "Somewhere in the checkout flow" costs the author the search the reviewer already did.

**Verification.** Every finding in the thread resolves to a line that exists in the reviewed revision; conversational exceptions are phrased as questions or scope notes, not findings.

**Good.**

```text
[F-007] WARN (R-REV-32)
Where: src/api/search.py:61 - search_orders()
Why:   The endpoint materializes all matches before slicing.
```

**Bad.**

```text
"I think there might be an issue with pagination somewhere in
the search area? Maybe."  (the author greps three files, finds
nothing, and replies "looks paginated to me?")
```

**Edge case.** Architecture-level findings span files; their location is the smallest code anchor that carries the claim ("src/orders/__init__.py:1 - module boundary") plus the list of affected surfaces.

### R-REV-50 Findings state consequences, not tastes

<a id="r-rev-50"></a>

**Rule (MUST).** Each finding's Why is a consequence -- what breaks, when, for whom -- backed by evidence in the code or the requirement; preference without consequence is not a finding, and is either dropped or explicitly framed as a Nit (R-REV-55).

**Rationale.** Consequence is what makes a finding decidable (Law 5, Law 6): the author can agree, disagree, or accept a risk only when the risk is named. Taste-framed findings force status arguments instead of code arguments (Law 4).

**Verification.** Every Why reads as "when X happens, Y breaks"; every adjective ("clean", "nice", "proper") is replaced by the mechanism it gestures at.

**Good.**

```text
Why:   The retry wraps the charge call, and the idempotency
       key is generated per attempt, not per intent -- a
       timeout after the gateway captured charges twice.
```

**Bad.**

```text
"Using a loop here is not very clean. A more proper approach
would be functional. Also the naming could be nicer."  (three
preferences, zero consequences, one defensive reply)
```

**Edge case.** Readability findings are legitimate but must name the cost: "the nested ternary hides that branch B skips validation; a reader will miss it" -- mechanism plus who misses it, not style vocabulary.

### R-REV-51 Ask before asserting when intent or constraints are unclear

<a id="r-rev-51"></a>

**Rule (MUST).** When a finding depends on intent the reviewer does not have -- why a design was chosen, what a caller guarantees, whether a constraint exists -- the comment is phrased as a question with the reviewer's current reading stated, not as a verdict.

**Rationale.** Verdicts on missing context are expensive to be wrong in public and right for the wrong reason (Law 5, Law 13). A question costs one round trip; a wrong BLOCK costs the author's trust and an afternoon of defense.

**Verification.** Every BLOCK and WARN in the thread either cites evidence sufficient for its claim or is phrased as a question; no verdict rests on an unstated assumption.

**Good.**

```text
"I read this retry as duplicating the queue's built-in
redelivery -- am I missing a path where the message is acked
before processing? If not, we double-process on slow
consumers, and that is a BLOCK."
```

**Bad.**

```text
"This retry logic is redundant and dangerous, remove it."
 (the queue does not redeliver on this broker; the retry was
  the only safety net; the author now knows the reviewer did
  not check)
```

**Edge case.** For reviewers with deep context, the question may compress to one line -- but it stays a question; seniority does not convert ignorance into verdict (Law 4, Law 5).

### R-REV-52 Keep severities honest: never bury a BLOCK, never inflate a NOTE

<a id="r-rev-52"></a>

**Rule (MUST).** Each comment's severity matches its content per section 2's assignment tests: every BLOCK is labeled BLOCK and states the merge consequence, no merge-blocking content travels under a NOTE label or casual framing, and no NOTE uses BLOCK's imperative tone.

**Rationale.** Buried BLOCKs merge (Law 11, Law 14): the author triages by label, and a "small thing, but this loses data" is triaged as small. Inflated NOTEs do the inverse damage -- they spend the author's attention on nothing and devalue real labels.

**Verification.** In the final thread, every finding with merge-blocking content carries BLOCK, and every NOTE passes the action test (nothing to do) with Nit framing where applicable.

**Good.**

```text
[F-011] BLOCK (R-REV-16)
Why:   The catch swallows refund errors; failed refunds leave
       charges live with no record. Merge depends on a
       terminal handler or an explicit acceptance.
```

**Bad.**

```text
"Tiny nit: the exception is silently swallowed here, so failed
refunds vanish :) no rush at all!"  (labeled a nit, decorated,
and merged into Friday's release; the audit found it, not the
review)
```

**Edge case.** A finding whose severity the reviewer is unsure of gets the higher label plus a one-line "may be WARN if X" -- the author can downgrade with a sentence; the reverse move needs a new round trip.

### R-REV-53 Address the code, not the author

<a id="r-rev-53"></a>

**Rule (MUST NOT).** Direct review comments at the author's person -- skill, effort, character, or history -- rather than at the code; possessives about people ("your code", "you forgot") are rewritten to referents about the artifact ("this function", "the check at line 40").

**Rationale.** The author is not the code (Law 4): person-directed comments turn defect discussions into status discussions, and status discussions lose defects. Neutral referents are also what keeps a thread readable by everyone who was not present for the argument.

**Verification.** The thread contains no "you" aimed at a person's failing, and the wording survives the swap test: would each sentence stand if a stranger had written the diff?

**Good.**

```text
"The retry at line 88 re-charges on gateway timeout. Moving
the idempotency key to the payment intent -- one key per
intent, not per attempt -- closes it."
```

**Bad.**

```text
"You always forget idempotency. This is the same bug you
shipped last quarter. Please be more careful with payments
code."
```

**Edge case.** Praise follows the same rule: praise the code's property ("the quarantine design made this fix four lines"), not the person's trait; property-praise teaches, trait-praise taxes.

### R-REV-54 Suggested fixes propose directions with tradeoffs, not orders

<a id="r-rev-54"></a>

**Rule (SHOULD).** Where the reviewer proposes a fix, it states a direction, why it fits, and what it costs, and defers the implementation to the author (Law 6); imperative fix orders without tradeoffs are reserved for standards violations where only one correct answer exists.

**Rationale.** Fix ownership is the author's (Law 6): the reviewer sees one path, the author sees the codebase's grain. Direction-plus-tradeoff findings get better fixes and keep the author's agency; orders get compliance, or resentment, or both.

**Verification.** Suggested fixes in the thread name a mechanism and a cost; where the reviewer writes exact code, it is framed as an example ("for instance") and the author's alternative is welcome in the reply.

**Good.**

```text
Fix: Move the dedupe check into the queue consumer -- single
choke point, covers the retry path too; cost is one extra
store read per message, acceptable at this volume, or batch
the reads if it shows up.
```

**Bad.**

```text
Fix: Replace this with an LRU cache keyed by tenant, sized
1024, TTL 300, and rename the module to plans_v2. Do it
exactly this way.  (ten specific decisions the author now
owns without having made any of them)
```

**Edge case.** Security and standards violations are the exception: the fix direction is closer to an order ("derive tenant from the session, not the payload"), because the destination is not negotiable even when the implementation is.

### R-REV-55 Nits are labeled "Nit:" or omitted

<a id="r-rev-55"></a>

**Rule (MUST).** Optional suggestions and micro-preferences either carry the literal "Nit:" prefix with no severity, or are omitted; a thread carries at most a handful of nits, chosen for what they teach, and a nit never mixes its framing with merge-relevant content.

**Rationale.** Labeled nits are skimmable and delegable (Law 11); unlabeled ones are mandatory-looking demands the author cannot triage without reading every comment at full depth. Nit volume is attention arithmetic (Law 1): each one taxes the reading of the rest.

**Verification.** Every nit in the thread begins with "Nit:"; no comment labeled Nit contains a should-strength claim; the thread's nit count is small enough that the label does work, not decoration.

**Good.**

```text
Nit: ` shipment_eta ` and ` shipment_et ` differ by one
letter; a rename makes the typo impossible to re-introduce.
```

**Bad.**

```text
"Small thing (not blocking, just me): please rename this
variable, also reconsider the file layout, and I would
extract these three helpers, plus the docstring style..."
 (eleven preferences wearing a "small thing" label; the
  author fixed none and skimmed past the real BLOCK above it)
```

**Edge case.** Repeated nit classes (the same naming pattern across PRs) graduate into a lint rule or a team convention -- that is the correct exit; recurring nits are the machines' job (Law 7).

### R-REV-56 Respond fast, and say what the long look needs

<a id="r-rev-56"></a>

**Rule (SHOULD).** The reviewer acknowledges the change quickly (same working day), states which review groups they will run, and -- when depth needs time -- says so with a real estimate, delivering findings in phases rather than holding the whole thread for silence.

**Rationale.** Latency is the review's tax on momentum (Law 12): an author blocked on a silent reviewer queues work, batches changes, and ships around review. The phased reply keeps honesty about attention (Law 1) without the silence tax.

**Verification.** The thread shows an initial response within the team's stated SLA, and any delay is accompanied by a stated scope ("design pass today, security pass tomorrow").

**Good.**

```text
"Acking now: I will run design + correctness this afternoon
and security tomorrow morning (payments path). Quick start:
the two BLOCKs I already see are below, so you can begin on
them while I finish the deep pass."
```

**Bad.**

```text
(Day 1: nothing. Day 3: nothing. Day 6, in a different tool:)
"Sorry, been slammed -- LGTM I think?"  (the author had already
 rebased twice, merged another feature into the same files,
 and lost the thread context entirely)
```

**Edge case.** Absences (vacation, departure) hand the review to a named second reviewer with the coverage so far stated (Law 15, Law 10) -- a silent handoff is how changes merge with zero effective review.

## 11. Decision and follow-up rules R-REV-57 to R-REV-60

Decision rules govern the review's close: what approval means, what happens to open findings, and what the record commits the team to. This is the contractual layer (Law 10) -- four rules, because a close should be short, explicit, and auditable, and because every promise made anywhere in the thread ends here or it ends nowhere.

### R-REV-57 Approve means verified: no approval with open BLOCK findings

<a id="r-rev-57"></a>

**Rule (MUST).** Approval is submitted only when every BLOCK finding is resolved or explicitly excepted in writing by its owner, and the approval states its coverage per R-REV-06; "approve with comments" means the remaining comments are WARNs and NOTEs with dispositions, and the approval names any accepted risk.

**Rationale.** Approval is a contract (Law 10): a green check with an open BLOCK is a forged signature, and postmortems are where forgeries surface. Defining the word also makes tools and humans mean the same thing by it.

**Verification.** At merge time, the thread's BLOCK count that is neither resolved nor excepted is zero, and the approval note's coverage matches the review actually performed.

**Good.**

```text
"Approving: both BLOCKs resolved (F-003 fix + regression test,
F-007 tenant check moved server-side). Coverage: full design,
correctness, security passes; perf not run, cold path -- noted
per R-REV-06. Accepted risk: 60 s stale plan cache (F-009,
WARN, accepted by @ana)."
```

**Bad.**

```text
Reviewer approves, then comments: "still worried about the
refund path, but LGTM so you can ship."  (the worry is an
unresolved BLOCK wearing approval as camouflage; when the
refund incident lands, the approval reads as clearance)
```

**Edge case.** High-risk changes (auth, money, data deletion) take two approvals with stated, different coverage each (Law 15) -- two contracts, not one signature twice.

### R-REV-58 Every open WARN ends the thread with an explicit disposition

<a id="r-rev-58"></a>

**Rule (MUST).** Before merge, each unresolved WARN carries one of three dispositions, recorded in the thread: fixed, accepted in writing by the person who owns the risk, or converted to a ticket with an owner and a date; silence is not a disposition.

**Rationale.** WARNs are real risks (section 2), and untriaged WARNs are how accepted-risk registers rot: nobody accepted, nobody rejected, everybody assumed (Law 10, Law 11). The disposition is what makes each risk legible to the next reviewer and the postmortem.

**Verification.** At merge, every WARN in the thread maps to one of the three dispositions with a name attached, and the merge record can list them in one line.

**Good.**

```text
"WARN dispositions at merge:
 F-009 stale plan cache <= 60 s: accepted -- @ana, product
   confirms the window is fine
 F-012 N+1 on admin export: ticketed -- OPS-331, @ravi, fix
   by Mar 20 (3 rows today, 3k projected)
 F-015 log key ordering: fixed in 4f2c1e"
```

**Bad.**

```text
Fourteen WARN comments; the author replies "thanks, will
look" and merges. Six months later nobody can say which of
the fourteen were known risks and which were noise; all of
them re-open as findings in the audit.
```

**Edge case.** A WARN the author disputes with evidence (a measurement, a caller list) resolves -- the dispute is the disposition, recorded; a WARN that survives only as an unargued feeling is withdrawn by the reviewer.

### R-REV-59 Re-review follows the delta, and force-pushes do not erase threads

<a id="r-rev-59"></a>

**Rule (MUST).** After each new revision, the reviewer re-reviews what changed since their last pass -- new commits, rebase artifacts, and every hunk they commented on -- and states the delta reviewed; re-approval after a major revision is a fresh verdict, not an inherited one.

**Rationale.** Approval attaches to a revision (Law 10, and Law 2's flip side): a verdict from revision 1 covers revision 3 only if nothing relevant changed, and nobody knows that without a delta pass. Force-pushes that silently rewrite reviewed code are the classic hole.

**Verification.** For each revision after the first, the thread states what the reviewer re-read, and re-approvals cite the delta ("re-reviewed two new commits and the moved handler; prior findings still resolved").

**Good.**

```text
"Delta review of 4f2c1e..7a9b02: the fix commit and the new
test only. Regression test fails on main as required; my
earlier F-003 finding stays resolved. No new findings."
```

**Bad.**

```text
Author force-pushes a "small cleanup" that rewrites the auth
middleware. The approval badge carries over, the thread's
line anchors all go stale, and the rewrite ships reviewed by
nobody -- badge included.
```

**Edge case.** Massive rebases or mid-review feature merges justify a fresh full pass over the affected files; the reviewer says which it was -- delta or fresh -- because both are honest and silence is not.

### R-REV-60 Close the loop: promises become tickets, exceptions become records

<a id="r-rev-60"></a>

**Rule (MUST).** At thread close, every promise made in comments -- "we should", "later", "needs a ticket", "document this" -- becomes a tracked item with an owner and a date, every exception to a MUST is recorded with rule, reason, risk, and owner, and the reviewer confirms the record before marking the review done.

**Rationale.** Threads are conversations; tickets and records are state (Law 10). "Should" spoken in a review has a half-life of one sprint, and the loop-closing rule is what separates reviews that prevent incidents from reviews that merely describe them in advance.

**Verification.** The merge record lists follow-up tickets (IDs, owners, dates) and recorded exceptions; no thread sentence of the form "someone should" survives without a ticket ID attached.

**Good.**

```text
"Closing the loop before merge:
 - OPS-331: batch the admin export reads -- @ravi, Mar 20
 - DOC-118: document the dedupe key contract -- @ana, Mar 12
 - Exception recorded: R-REV-19 relaxed for the singleton
   pool; reason: runtime-managed lifetime; risk: none at
   process scope; owner: @platform-lead"
```

**Bad.**

```text
"We should document the key format at some point."  (said in
March, in the thread; the format is still undocumented in
October, and the new consumer that guessed it wrong cost a
week of debugging a collision)
```

**Edge case.** Reviews with no follow-ups state that explicitly ("no open items") -- an empty record is a record; an absent one is a gap the next reviewer must fill from memory.

## 12. The finding output contract

Every review that uses this catalog emits its findings in one shape. The shape is a contract with three audiences at once: the author, who triages and fixes; the next reviewer, who re-verifies without re-deriving; and the tooling, which counts, routes, and archives. A finding that deviates from the shape loses those audiences in that order.

### The six fields

```text
[F-###] SEVERITY (R-REV-XX)
Where: path/to/file.py:LINE - enclosing_symbol()
Why:   the consequence, and the evidence that makes it true
Fix:   the direction, and what the direction costs
```

**ID.** The finding identifier, ` [F-###] `, is unique within the thread, assigned in order of discovery, and stable once assigned: findings are never renumbered or reused mid-thread, and corrections are replies that reference the old ID, not silent edits.

**Severity.** Exactly one of BLOCK, WARN, NOTE, assigned by the tests in section 2 -- merge test, signature test, action test, in that order. A finding that seems to need two labels is two findings, one for each defect; a severity without a location behind it is a mood, not a finding.

**Rule reference.** Optional but recommended: cite the R-REV-XX the finding applies whenever one exists, so the author reads the standard and not just the opinion. Findings that cite no rule still carry evidence; the reference never substitutes for the Why.

**Where.** The path from the repository root, the line or small line range in the reviewed revision, and the enclosing symbol. Cross-cutting findings anchor at the smallest code location that carries the claim, plus the list of affected surfaces.

**Why.** One to three sentences of consequence and evidence: what breaks, when, for whom, and what in the code makes that true (R-REV-50, R-REV-51). Taste vocabulary -- "clean", "proper", "modern" -- does not belong in this field; it belongs nowhere in the thread.

**Fix.** One to three sentences of direction with cost, not an order (R-REV-54). A BLOCK or WARN without a Fix names the decision it needs instead ("accept the stale-read window, or invalidate on write -- pick one"). NOTE findings may omit Fix; pure context and reasoned praise do not carry action.

### Rules the contract enforces

- One finding, one defect: unrelated issues get their own IDs even when they sit on the same line of code.
- Every BLOCK and WARN carries all four content fields -- severity, Where, Why, Fix; a NOTE carries at least the Nit framing or the informational intent (Law 11).
- Severities come from section 2's assignment tests; the reviewer invents no local scales ("semi-block", "blocker-plus") and imports none.
- IDs are stable across revisions: superseded findings get replies that reference the old ID; silent edits break tooling and trust in equal measure.
- The four-line shape is load-bearing: tools extract findings with the pattern below, so fields stay in order and the Where field stays one line.
- Text stays ASCII-safe and copy-paste stable across clients: no formatting that renders in one tool and collapses in another.

### Three filled examples

The examples show one finding per severity, filled to the contract. Read them as the minimum: evidence and direction may run longer; the shape may not.

**Example 1 -- BLOCK, security (object-level authorization).**

```text
[F-021] BLOCK (R-REV-24)
Where: src/api/invoices.py:88 - get_invoice()
Why:   invoice_id arrives in the URL and the handler fetches it
       with no owner check (the query at line 92 filters by
       invoice_id only); any authenticated user can walk IDs
       across tenants and read foreign invoices.
Fix:   Scope the fetch to the session tenant, or fetch-then-
       check ownership; add a test that a foreign ID is denied.
       Direction stands either way -- your store layer may
       already expose a scoped query.
```

**Example 2 -- WARN, performance (query shape).**

```text
[F-022] WARN (R-REV-31)
Where: src/services/exports.py:141 - build_export()
Why:   One query per order inside the loop over up to 5,000
       orders; the CI fixture holds 12 rows, so CI is blind to
       it. Staging measurement with the production-shaped
       fixture: about 900 queries and 11 s per export at the
       median volume.
Fix:   Batch (order_id = ANY(list), one query per 1,000) or
       join; the join is simpler, the batch keeps the loop.
       Ticketable if export stays cold-path -- say which in
       the disposition (R-REV-58).
```

**Example 3 -- NOTE (nit, labeled).**

```text
[F-023] NOTE
Nit:  src/services/exports.py:88 - exportRows is camelCase in
      a snake_case module (export_rows everywhere else). Pure
      consistency, no behavior claim; rename or leave.
```

### What the contract buys

The author triages by label and reads in severity order: BLOCKs first, with the location and the decision attached; then WARNs, each waiting for a disposition (R-REV-58); nits last, or never (R-REV-55).

The next reviewer re-verifies instead of re-deriving: the Where field makes the claim checkable in one open, and the rule reference names the standard the finding applies, so disagreement is about evidence, not about where to look.

Tooling counts: the first line is machine-readable, so dashboards can show open BLOCKs per change, WARN acceptance rates, and nit volume without parsing prose -- and the counts are the team's feedback loop on its own review quality (Law 1).

The record is the audit trail: findings plus dispositions (R-REV-58, R-REV-60) form the merge record's body, which is what postmortems, audits, and the next reviewer inherit (Law 10). A thread that follows the contract closes itself into that record; one that does not leaves the record to memory.

**Machine extraction.** The first line parses with a fixed pattern, and the ID space extends past three digits without a format change:

```text
^\[F-[0-9]+\] (BLOCK|WARN|NOTE)( \(R-REV-[0-9]+\))?
```

The contract is deliberately small -- six fields, one shape, three labels -- because reviews happen hundreds of times a quarter and ceremony dies by volume. Judgment lives upstream of the finding: the laws in ` laws/review-laws.md ` say why, the rules say what to check, and the finding is where judgment lands. When the format is in doubt, reread the assignment tests in section 2; when the substance is in doubt, reread the law the rule cites; when the value is in doubt, apply the action test and drop what has none.

### Amendments, supersessions, and duplicates

Findings are append-only artifacts: the thread's history is part of the record, so a finding is corrected by a reply that references its ID, never by rewriting it in place. Tooling that counts findings relies on that stability, and so does the postmortem that reads the thread six months later.

A finding a new revision makes moot -- fixed, refactored away, or overtaken by a design change -- is closed by the reviewer with a one-line reply that names the revision and the reason. The finding stays visible and marked closed, because a deleted finding teaches nobody what the review caught:

```text
[F-009] closed by reviewer in reply to 7a9b02:
"Resolved -- the invalidation bump landed in 7a9b02 and
 test_plan_cache_invalidation covers the TTL backstop.
 Keeping this thread for the record; see R-REV-59 for the
 delta review note."
```

Duplicate findings -- the same defect reported twice, often by a second reviewer (Law 15) -- are merged under the earlier ID, with the later comment folded in as evidence rather than left as a rival thread; two severities on one defect resolve to the higher one, per the signature test in section 2.

**The disposition ledger.** The contract's last artifact is written at thread close: one block, every finding, one line each, carried by the merge record (R-REV-57, R-REV-60). The ledger reuses finding IDs rather than paraphrasing them, so every entry points back to its evidence and no disposition floats free of its finding:

```text
Merge record -- PR #1188 -- findings ledger:
 F-003 BLOCK fixed    (commit 4f2c1e; regression test added)
 F-007 BLOCK fixed    (commit 7a9b02; check moved server-side)
 F-009 WARN accepted  (@ana; product sign-off in thread)
 F-012 WARN ticketed  (OPS-331, @ravi, due Mar 20)
 F-023 NOTE nits noted, no action
```

One boundary on the whole contract: it governs form, not truth. A well-formed finding with wrong evidence is still wrong, and no format rescues an unverified claim (Law 5). What the format rescues is everything downstream -- triage, re-verification, counting, and the record -- which is exactly the part of review that memory alone has never held.
