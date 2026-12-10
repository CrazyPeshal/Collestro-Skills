# Review FAQ

Eighty-four answers to the questions reviewers and authors actually ask, grouped by review phase and closed out with a troubleshooting section for the situations that break normal process. Every answer is concrete: phrasings you can paste, fragments you can adapt, decisions with their reasoning shown.

## Table of contents

- [1. Preparation before the review](#1-preparation-before-the-review)
- [2. Design review](#2-design-review)
- [3. Correctness review](#3-correctness-review)
- [4. Security review](#4-security-review)
- [5. Performance review](#5-performance-review)
- [6. Accessibility review](#6-accessibility-review)
- [7. Tests review](#7-tests-review)
- [8. Feedback craft](#8-feedback-craft)
- [9. Process and follow-up](#9-process-and-follow-up)
- [10. Troubleshooting](#10-troubleshooting)

Preparation: [Q-01](#q-01-what-do-i-read-before-opening-the-diff) | [Q-02](#q-02-how-do-i-review-a-pr-whose-domain-i-do-not-know) | [Q-03](#q-03-the-pr-description-is-one-line-what-do-i-do) | [Q-04](#q-04-how-do-i-budget-my-time-across-a-large-diff) | [Q-05](#q-05-should-i-run-the-code-before-commenting) | [Q-06](#q-06-how-do-i-review-a-change-in-a-system-i-own-but-know-less-deeply-than-the-author) | [Q-07](#q-07-what-belongs-in-my-first-comment-on-a-review) | [Q-08](#q-08-how-do-i-review-a-revert-or-rollback-pr)

Design: [Q-09](#q-09-how-do-i-review-design-in-a-diff-that-only-shows-code) | [Q-10](#q-10-when-is-a-new-abstraction-justified) | [Q-11](#q-11-how-do-i-push-back-on-an-endpoint-that-should-not-exist) | [Q-12](#q-12-where-is-the-line-between-a-design-comment-and-a-rewrite-demand) | [Q-13](#q-13-how-do-i-spot-a-missing-contract) | [Q-14](#q-14-the-author-says-we-can-refactor-later-how-do-i-answer) | [Q-15](#q-15-how-do-i-review-a-schema-change) | [Q-16](#q-16-when-should-a-change-be-split-and-how-do-i-ask) | [Q-17](#q-17-how-do-i-review-infrastructure-and-configuration-changes) | [Q-18](#q-18-which-questions-reveal-a-design-fastest)

Correctness: [Q-19](#q-19-how-do-i-trace-failure-paths-without-running-the-code) | [Q-20](#q-20-which-null-checks-actually-matter) | [Q-21](#q-21-how-do-i-review-concurrency-changes-cheaply) | [Q-22](#q-22-how-do-i-review-boundary-and-off-by-one-logic) | [Q-23](#q-23-when-is-an-empty-catch-acceptable) | [Q-24](#q-24-how-do-i-review-a-bug-fix) | [Q-25](#q-25-what-do-types-buy-and-what-still-slips-through) | [Q-26](#q-26-how-do-i-review-error-and-state-messages)

Security: [Q-27](#q-27-what-is-the-minimum-security-pass-for-every-pr) | [Q-28](#q-28-how-do-i-review-authorization-beyond-is-the-user-logged-in) | [Q-29](#q-29-how-do-i-review-input-validation-without-becoming-the-validation-police) | [Q-30](#q-30-where-do-secrets-hide-in-a-normal-diff) | [Q-31](#q-31-how-do-i-review-a-change-that-handles-file-uploads) | [Q-32](#q-32-what-makes-an-error-message-a-leak) | [Q-33](#q-33-how-do-i-review-dependencies-in-five-minutes) | [Q-34](#q-34-when-do-i-escalate-a-security-finding-outside-the-thread)

Performance: [Q-35](#q-35-how-do-i-tell-if-a-change-is-on-the-hot-path) | [Q-36](#q-36-what-is-the-cheapest-way-to-estimate-query-count-in-review) | [Q-37](#q-37-when-is-an-n-1-acceptable) | [Q-38](#q-38-how-do-i-ask-for-a-measurement-without-being-pedantic) | [Q-39](#q-39-how-do-i-review-caching-changes) | [Q-40](#q-40-what-does-pagination-review-catch) | [Q-41](#q-41-how-do-i-review-async-and-background-work) | [Q-42](#q-42-when-does-performance-belong-in-a-ticket-instead-of-the-thread)

Accessibility: [Q-43](#q-43-what-is-the-five-minute-accessibility-pass) | [Q-44](#q-44-how-do-i-catch-a-missing-label-in-a-diff) | [Q-45](#q-45-when-is-a-div-with-a-click-handler-acceptable) | [Q-46](#q-46-how-do-i-review-focus-management-in-modals-and-drawers) | [Q-47](#q-47-what-do-i-check-in-color-only-changes) | [Q-48](#q-48-how-do-i-give-accessibility-feedback-as-a-non-specialist)

Tests: [Q-49](#q-49-what-makes-a-test-review-substantive) | [Q-50](#q-50-how-do-i-tell-a-real-test-from-a-tautology) | [Q-51](#q-51-how-do-i-review-tests-for-failure-paths) | [Q-52](#q-52-when-do-sleep-based-tests-get-flagged) | [Q-53](#q-53-what-do-i-check-in-fixture-changes) | [Q-54](#q-54-how-do-i-review-snapshot-and-golden-tests) | [Q-55](#q-55-when-is-a-missing-test-a-block-and-when-a-warn) | [Q-56](#q-56-how-do-i-review-flaky-test-fixes-without-encouraging-skipping)

Feedback: [Q-57](#q-57-what-is-the-shape-of-a-good-review-comment) | [Q-58](#q-58-how-do-i-phrase-a-block-so-it-is-heard) | [Q-59](#q-59-how-do-i-label-nits-without-burying-signal) | [Q-60](#q-60-how-many-comments-is-too-many) | [Q-61](#q-61-how-do-i-ask-a-question-without-sounding-like-an-accusation) | [Q-62](#q-62-how-do-i-praise-in-a-review) | [Q-63](#q-63-how-do-i-disagree-with-the-authors-earlier-decision-respectfully) | [Q-64](#q-64-when-should-feedback-move-to-a-call) | [Q-65](#q-65-how-do-i-write-a-finding-the-next-reviewer-can-verify) | [Q-66](#q-66-how-do-i-check-my-own-tone-before-sending)

Process: [Q-67](#q-67-what-does-an-approval-actually-commit-me-to) | [Q-68](#q-68-when-do-i-approve-with-comments-versus-request-changes) | [Q-69](#q-69-how-do-i-handle-warn-dispositions-at-merge) | [Q-70](#q-70-what-belongs-in-the-merge-record) | [Q-71](#q-71-how-do-i-review-force-pushed-revisions) | [Q-72](#q-72-how-do-i-keep-review-latency-under-a-day) | [Q-73](#q-73-what-do-i-do-when-a-thread-stalls-for-a-week) | [Q-74](#q-74-how-do-i-hand-over-an-unfinished-review)

Troubleshooting: [Q-75](#q-75-the-author-disagrees-with-my-block-now-what) | [Q-76](#q-76-a-huge-pr-arrived-anyway-how-do-i-review-it) | [Q-77](#q-77-how-do-i-review-ai-generated-code) | [Q-78](#q-78-how-do-i-review-an-urgent-hotfix-without-rubber-stamping) | [Q-79](#q-79-how-do-i-review-my-own-pr-before-requesting-review) | [Q-80](#q-80-i-feel-review-fatigue-what-do-i-change) | [Q-81](#q-81-two-reviewers-disagree-about-severity-who-wins) | [Q-82](#q-82-the-author-force-pushed-and-my-comments-are-stale) | [Q-83](#q-83-i-approved-and-it-still-broke-what-now) | [Q-84](#q-84-review-requests-land-outside-my-expertise-how-do-i-decline-well)

Closing sections: [11. Index by situation](#11-using-this-faq-fast-index-by-situation) | [12. Answer patterns](#12-answer-patterns-worth-memorizing) | [13. Cross-references](#13-cross-references-to-the-rest-of-the-skill) | [14. Maintenance notes](#14-maintenance-notes) | [15. Failure modes](#15-the-faqs-own-failure-modes) | [16. Phrasing bank](#16-phrasing-bank-openings-blockers-closers) | [17. Weak versus strong pairs](#17-small-diffs-of-language-weak-versus-strong-pairs) | [18. The one-paragraph review](#18-the-one-paragraph-review-end-to-end) | [19. Question intake](#19-question-intake-template) | [20. Glossary](#20-glossary) | [21. Before your first review](#21-reading-this-faq-before-your-first-review) | [22. Audit your last review](#22-fifteen-questions-to-audit-your-last-review) | [23. Appendix: severity decision card](#23-appendix-the-severity-decision-card) | [24. Where this FAQ ends](#24-where-this-faq-ends)

## 1. Preparation before the review

### Q-01 What do I read before opening the diff?

The requirement or issue, the change description, and then the diff's shape -- files touched and line counts -- in that order. The diff answers "what changed"; the requirement answers "what should change", and without the second answer reviews produce confident comments about the wrong question.

A five-minute preparation pass:

```text
1. Requirement: what outcome, for whom, and what is explicitly
   out of scope?
2. Description: does it name the contracts the change touches
   (who may call it, how much it returns, what marks it done)?
3. Shape: which files, how big, what got deleted?
4. Risk pick: which two or three checks matter most for THIS
   change? Name them before reading a single hunk.
```

If the requirement contradicts the description, stop and ask before reading code -- that misalignment is cheaper to fix now than after anyone has reviewed the wrong change.

### Q-02 How do I review a PR whose domain I do not know?

Review the contracts, not the domain. You cannot judge whether the pricing formula is right, but you can judge whether inputs are validated, failures are handled, the new code's boundaries are named, and the tests pin something meaningful.

The transferable questions work in any domain:

- What are the inputs, and who controls them?
- What are the outputs, and who consumes them?
- What is the failure mode, and what state does the system claim afterwards?
- What would make this code wrong without any test going red?

Say what you reviewed and what you could not: "I reviewed the boundary and error handling as a non-specialist; I could not verify the rate-calculation logic against the actuarial spec, flagging @domain-owner for that pass." That sentence is honest coverage, and it routes the gap instead of hiding it.

### Q-03 The PR description is one line. What do I do?

Ask for the description first, as a preparation step, not as a punishment. A review without intent is a guess about the change's purpose, and guessing wastes both parties' time.

```text
Before I review in depth: could you add to the description --
(1) the requirement or user story this serves, (2) how you
tested it, (3) any known gaps or follow-ups? Two or three
lines each is plenty. I will start the read-only pass now and
hold detailed comments until it lands.
```

The phrasing matters: you start work immediately (goodwill, momentum) and name the exact three things you need, not "a better description". If one-line descriptions are the norm on the team, that is a process problem to raise at the team level, once, with the cost shown -- re-reviews, stale comments, findings about the wrong change.

### Q-04 How do I budget my time across a large diff?

Spend attention by risk, not by line. Give the preparation a quarter of the budget, the design and failure paths half, and the remaining quarter to security, performance, accessibility, and tests in proportion to what the diff touches.

```text
For a 2,000-line PR:
- 15 min: requirement, description, diff shape, module map.
- 40 min: the 2-3 riskiest files, read fully; boundary and
  failure-path tracing out loud.
- 15 min: everything else, scanning for the known defect
  classes (unbounded returns, swallowed errors, missing
  labels, unpinned deps).
- 10 min: write findings in contract format, severity-ordered.
```

State the allocation in the first comment: "read fully: X, Y, Z; scanned the rest for classes A through D." A stated allocation makes partial coverage honest; unstated partial coverage reads as a full pass and steals the next reviewer's calibration.

### Q-05 Should I run the code before commenting?

Run it for changes where running is cheap and the claim is behavioral: UI flows, migrations on a copy, report outputs, bug-fix repros. Do not block the whole review on it; run it on the two claims a read cannot settle.

```text
"I pulled the branch and ran the migration against a copy of
staging: the backfill takes 4 min and the two duplicate names
resolve as the PR describes. One difference from the
description: the audit log shows three orgs affected, not
two -- can you check whether the third is expected?"
```

What running adds that reading cannot: real data shapes, real timings, real output formatting, and the repro that turns "I think this is wrong" into evidence. What it does not add: coverage of paths you did not exercise -- say that too, because a demoed happy path is not a reviewed failure path.

For pure logic changes with strong tests, reading plus the tests is fine; running adds ceremony, not evidence.

### Q-06 How do I review a change in a system I own but know less deeply than the author?

Own the boundaries, not the internals. As the system's owner your irreplaceable review contribution is the questions the author cannot ask themselves: how does this interact with the three things that already touch this path, what does the runbook say, who gets paged.

```text
"I trust your handling of the pool internals -- you wrote it.
What I need as owner: (1) does this change what the runbook's
'pool exhausted' runbook step should say? (2) what happens to
in-flight requests during the resize? (3) which metric tells
on-call this change is misbehaving? If (3) is none, that is a
finding, not a question."
```

The third item is the recurring one: a behavior change without an observable is a change the owner cannot supervise. Convert it to a finding with a suggested metric, and let the author choose the implementation.

### Q-07 What belongs in my first comment on a review?

The coverage statement: what you read, in what depth, what you ran, and what you are skipping -- before any finding. It frames every comment that follows and prevents the biggest misunderstanding in review: assuming silence means a full pass.

```text
Coverage: read the requirement (#1182), the description, and
the full diff. Read closely: the auth middleware, the two
changed handlers, the migration. Scanned: the frontend
components and the test fixtures (for the defect classes in
the findings library). Ran: the migration on a staging copy.
Not reviewed: the vendored dependency bump beyond the
changelog. Findings follow, severity-ordered.
```

Four sentences, and the author now knows which of their files were actually looked at. This also disciplines the reviewer: writing the statement first makes skipping visible to yourself before you skip.

### Q-08 How do I review a revert or rollback PR?

Reverts look trivial and fail in two specific ways: the revert drifts from the original commit (things fixed after the original PR get reverted too), and the reason for the revert is unstated, so nobody knows what must happen before the original can land again.

```text
Revert review checklist:
1. Diff of the diff: is this exactly the inverse of 9c41f2e?
   Any drift is a finding.
2. Why now: link the incident, the ticket, or the report.
3. Forward plan: what must be true before the original lands
   again -- a ticket, a fix, a flag?
4. Data: did the original write data the revert leaves behind
   (rows, cache entries, sent notifications)? A code revert
   does not undo side effects.
```

Item 4 is the one that bites: reverting the code that wrote `delivered_at` leaves the rows marked delivered. Ask what happens to the orphaned state, even when the answer is "nothing, acceptable" -- because that answer should be in writing.

## 2. Design review

### Q-09 How do I review design in a diff that only shows code?

Read the code for the design decisions it encodes: where the boundaries landed, what the contracts are, what the failure flow assumes. You do not need an architecture diagram; you need to reconstruct the author's model and check it.

```text
Reconstructing the design from a diff, quickly:
- New module/file? That is a boundary -- ask what it separates.
- New parameter or field? That is a contract -- ask who owns
  it and what breaks when it changes.
- New state or flag? That is behavior -- ask when it flips.
- New dependency between modules? That is coupling -- ask
  what happens when either side changes.
```

Then ask the design question that matters for this change: "is this the smallest sufficient structure?" A three-line diff that adds the fourth special case to a growing `if` chain is a design finding -- the chain is now a table waiting to happen, and saying so in the thread with the evidence (four cases, similar shape) is design review, not taste.

### Q-10 When is a new abstraction justified?

When it removes duplication that has already shown its variation, or when it names a boundary that multiple callers already respect in practice. Abstractions added for single future uses carry their cost now and pay off never.

The working test, applied to the diff:

- Does the abstraction have two or more real callers today? If one, prefer the concrete code and a comment saying what wants extracting.
- Does it remove actual duplication, or merely apparent similarity? Similar-looking code that varies on different axes should stay separate.
- Does it name something the team says out loud? An abstraction named from the domain ("RetryPolicy") earns its keep; one named from the pattern ("AbstractHandlerFactory") usually does not.

Phrase the pushback as the cost, not the taste:

```text
"This interface has one implementation and one caller. The
cost is now and the payoff is hypothetical -- could we inline
it, leave a comment naming the second use case, and extract
when it arrives? If the second consumer is next sprint, say
so and I withdraw the comment."
```

### Q-11 How do I push back on an endpoint that should not exist?

First ask what job the endpoint does; sometimes the objection dissolves and sometimes it sharpens into evidence. Endpoints that should not exist usually fail one of three ways: they duplicate an existing capability, they expose internal structure, or they move a decision to the client that belongs on the server.

```text
"What is this endpoint for that GET /api/v2/reports with
?format=csv does not already do? If the answer is 'the client
needs raw rows for filtering', I would rather we keep the
contract server-side -- see also the pagination finding; a
second unbounded endpoint doubles that problem."
```

If the author answers with a real requirement, the endpoint becomes a design question with evidence ("then let us scope it: cursor pagination, org-scoped, capped") instead of an existence question. If there is no answer, the finding is "remove; the capability exists at X" -- a BLOCK only if shipping it creates a live risk (usually the unbounded-data or authorization kind), otherwise a WARN with the duplication named.

### Q-12 Where is the line between a design comment and a rewrite demand?

The line is the diff's own size versus the fix's size. A design comment asks for a change proportional to the risk; a rewrite demand asks the author to redo work the review just discovered late -- which usually means the review arrived late or the design conversation happened nowhere.

```text
Design comment (proportional): "This error type is swallowed
at the boundary. Converting it before the return -- five
lines -- keeps the new caller's contract honest."

Rewrite demand (disproportionate): "The auth model should be
policy objects, restructure the module" -- when the diff adds
one endpoint. That is a team-level design conversation, and
it belongs in an issue with a proposal, not in a PR thread.
```

The practical rule: if the fix is small relative to the diff, comment in the thread. If the fix would dwarf the diff, the review's job is to prevent the risk from growing -- gate what is dangerous now (a finding), and open the design conversation as a tracked item with a proposal.

### Q-13 How do I spot a missing contract?

Look for the questions the code answers implicitly and the description does not answer at all. Contracts hide in four places, and a diff usually touches at least one.

- **The error contract:** what does the caller see on failure -- status codes, error shapes, retry semantics? If the happy path is typed and the failure path is `any`, the contract is missing exactly where it matters.
- **The volume contract:** how much may this return, accept, or process? Unbounded is a decision someone made silently (cursor? cap? streaming? -- pick one and write it down).
- **The idempotency contract:** what happens when this runs twice? Retries, webhooks, cron jobs, and user double-clicks all eventually run everything twice.
- **The ownership contract:** which field is authoritative when two systems hold the same fact?

```text
"Two contracts this diff creates but doesn't state: (1) does
POST /subscribe retry safely -- can I make it idempotent by
keying on request_id? (2) on partial failure, is the
subscription created or not -- what does the caller check?
Answering these in the description is enough; the code may
already be right, the contract just isn't written."
```

### Q-14 The author says "we can refactor later". How do I answer?

"Later" is legitimate when it becomes a ticket with an owner and a date, and illegitimate when it means "never, but politely". The answer is not to argue -- it is to convert the promise into state.

```text
"Agreed on deferring. Ticket it now so 'later' has a date:
OPS-331, owner you or me, milestone next sprint? I will mark
the finding fixed-pending-ticket and we both stop carrying it
in our heads."
```

If the deferred thing is a risk that grows (an N+1 on a growing table, a swallowed error class), "later" costs more every week -- put the growth curve in the ticket so prioritization is honest. If the deferred thing is stable (a naming convention, an extraction), a ticket is enough and the thread should say so and move on.

What you should not do: approve with the promise in the thread and nothing in the tracker. Promises spoken in reviews have a half-life of one sprint; tickets are how they survive.

### Q-15 How do I review a schema change?

Schema changes carry three risks in one diff: the data risk (what happens to existing rows), the deploy risk (old code against the new schema and vice versa), and the rollback risk (what the runbook can actually do). Review all three, in that order.

```text
Schema review checklist:
1. Existing rows: what does the migration do to them --
   backfill, constraint, drop? Where can it fail midway?
2. Deploy order: does old code still run against the new
   schema (additive first)? Does new code run against the old
   schema (default values, nullable)?
3. Rollback: is the downgrade real and rehearsed, or a no-op
   that reports success?
4. Locks: how long does the migration hold locks on hot
   tables? Batched? Concurrent index?
5. Access: does the change grant, restrict, or expose data at
   the storage layer?
```

If the answer to 3 is "we fix forward", make that a written runbook decision, not an empty downgrade. If the answer to 1 involves user data, find the failure midpoint before approving: a migration that fails at row 40,000 of 80,000 is a different incident than one that fails atomically.

### Q-16 When should a change be split, and how do I ask?

Split when one PR contains two decisions that reviewers would approve or reject independently. The common splits: mechanism from enablement (the feature vs. the flag flip), infrastructure from feature (the client library upgrade vs. the code using it), refactoring from behavior (the move vs. the change).

The ask works because it is costed, not moralizing:

```text
"This is two PRs wearing one coat: the storage-client upgrade
(700 lines, mechanical, low risk) and the new upload flow
(300 lines, real risk). Reviewing them together means the
upgrade's noise hides the flow's substance. Could the upgrade
land first? The flow PR rebases cleanly and I will review it
same-day -- the split saves us both a round trip."
```

Offer the same-day review promise and, when true, the clean rebase. The refusal to split is worth one escalation to a process norm, not a standoff in a thread.

### Q-17 How do I review infrastructure and configuration changes?

Read config as code that runs with production privileges: the review question is not "is it formatted" but "what does this change when it lands, who notices, and how do we undo it".

```text
Config review checklist:
1. Diff the effective state: what setting changes in which
   environment? Write it out -- YAML indirection hides it.
2. Blast radius: does this affect all traffic or a fraction?
   Feature-scoped or global?
3. Observability: which signal shows the change working or
   broken within an hour?
4. Rollback: revert the commit, or is state elsewhere (API,
   console) involved?
5. Secrets: any new values that came from somewhere? Where,
   and who has the audit trail?
```

The recurring trap is item 1: a change described as "tweak the timeout" that also moves a retry policy because two keys share a block. Ask for the effective diff the platform will apply, not just the textual diff.

### Q-18 Which questions reveal a design fastest?

Five questions, asked in this order, surface the design of almost any change before the details hide it. Use them in the first pass or in a kickoff comment.

```text
1. What does this replace, and what happens to what it
   replaces?
2. What is the trust boundary here -- what arrives from
   outside, and what does the code assume about it?
3. When this fails, what does the user see and what does the
   log say?
4. What grows without bound if this succeeds -- data, fans,
   flags, jobs?
5. If we revert this next week, what breaks that did not
   exist before it landed?
```

Question 1 catches the silent obsolescence that accumulates as dead paths; question 4 catches the growth nobody priced; question 5 catches the reverse dependencies the description never mentions. The answers are also exactly what the description should have said -- so when they are missing from the description, asking them in the thread doubles as the description-review feedback.

## 3. Correctness review

### Q-19 How do I trace failure paths without running the code?

Walk each new or changed branch and ask, at every exit: what state does the system claim now, and is that claim true? The trace is mechanical and catches most failure-path defects before tests would.

```text
For each early return / throw / catch:
1. What resources are already open (locks, transactions,
   streams, timers)? Who releases them?
2. What state was already written? Does it get corrected,
   or does the system now claim something false?
3. Who observes this failure -- caller, queue, user, or
   nobody? "Nobody" is the finding.
4. Does the caller retry? If yes, is the operation safe to
   run twice?
```

The classic catch: the failure path that returns cleanly (no exception, a 200 with a soft message) and leaves the completion marker unwritten -- or the reverse, the catch that swallows and lets the marker be written (the F-04 shape in the findings library). Trace the markers, not just the exceptions: what does the rest of the system read to conclude "this succeeded"?

### Q-20 Which null checks actually matter?

The ones guarding boundaries where a null is a possible truth, not a possible bug. Inside a module, a null usually indicates a broken invariant, and checking it just moves the crash; at boundaries -- request payloads, optional columns, third-party responses, cache misses -- a null is data and must be handled.

```text
Null triage in a diff:
- From the network/DB/3rd-party: handle it, test it. (data)
- From your own return-value chain: do not wrap it; fix the
  invariant or document it as non-null. (bug)
- From config defaults: give it a default, not a check.
- Optional fields with product meaning ("nickname"): handle
  as a state, not as an error.
```

The dangerous middle is the silent default: `value ?? 0` where zero means "free" or "none" in a billing context. That is not a null check; it is a business decision made in a library call. Findings there ask which the product means, then test the chosen answer.

### Q-21 How do I review concurrency changes cheaply?

You cannot prove concurrent code correct by reading it, so review for the cheap invariants instead: shared mutable state and its owners, the lock's reach, and what happens when anything in the critical section fails.

```text
Concurrency review checklist:
1. What is shared: which state do two tasks touch? Name it.
2. Who owns it: one lock/queue/actor, or is ownership
   implicit? Implicit is a finding.
3. Lock reach: does the lock cover the whole invariant or
   half of it? Check-then-act outside the lock is the
   classic gap.
4. Failure inside the critical section: is the lock
   released, the transaction rolled back, the worker freed?
5. Idempotency: when the same message runs twice, what
   breaks?
```

Ask for the evidence you cannot produce by reading: the load test, the race reproducer, or at minimum the argument for why the interleaving cannot happen, written down. "It cannot happen because the scheduler is single-threaded" is an architectural fact worth recording in the PR; "it probably won't happen" is not.

### Q-22 How do I review boundary and off-by-one logic?

Rewrite the boundary as a table before judging the code. Most boundary bugs survive because the reader holds a fuzzy mental model; a three-row table makes the model explicit and the mismatch obvious.

```text
For `if (count > limit)` ask: what happens at count == limit,
count == limit + 1, count == 0, count == limit - 1? Write the
four answers down; then read the code against the table.

Same for dates: first day, last day, midnight in both
timezones, DST transition, leap day.
Same for pagination: page 0, page 1, last page, past the
last page, empty result.
```

The review move is to paste the table as the question: "what should happen at limit exactly? The code says one thing, the ticket implies another -- which is the contract?" That converts a guess into a decision the author makes consciously, and the test they add pins whichever they choose.

### Q-23 When is an empty catch acceptable?

Almost never, and the two legitimate cases both require the surrounding code to say so. The test: does the catch implement a named contract, or does it merely hide a failure?

```text
Acceptable shapes:
1. Best-effort by contract, documented at the call site:
   // telemetry sink: loss is acceptable (PRODUCT-12)
   try { sink.send(event); } catch { /* counted below */ }
   metrics.counter("telemetry.dropped").increment();
2. A cleanup path where the primary error is already
   propagating and the cleanup failure must not mask it:
   try { stream.close(); } catch { logger.debug(...) }
   // original exception continues unwinding

Unacceptable shapes: everything else -- especially the catch
that wraps a state write, an authorization decision, or an
external call whose result the system records.
```

When you find an unacceptable one, the finding names what the swallow erases (usually a marker, a metric, or an exception the caller needed), not the style. "Add logging" alone is rarely the fix; "stop claiming success" is.

### Q-24 How do I review a bug fix?

Three passes: does the fix address the cause or a symptom; does the regression test fail before the fix and pass after; and what else could the same cause have broken?

```text
Bug fix review:
1. Repro in the test: can you mentally delete the fix commit
   and watch the new test go red? If the test passes either
   way, it is not a regression test (Law 8).
2. Cause vs symptom: the ticket says "order total wrong" --
   did we fix the rounding, or the place the rounding
   surfaced? If symptom, where else does the cause live?
3. Blast radius: what other call sites share the broken
   assumption? The fix commit touching one line usually
   means two were needed.
4. Data already written under the bug: does anything need a
   one-time correction?
```

Item 1 is the gate: a bug fix without a test that fails without it is a BLOCK in most teams, because nothing prevents the bug's return. Item 4 is the one authors forget -- code fixes do not retroactively fix rows.

### Q-25 What do types buy and what still slips through?

Types buy: shape correctness (this is a string), reachability (this branch cannot run), and refactor safety across the codebase. Types do not buy: value correctness (this string is a valid tenant id for the caller), cross-module invariants (sum of splits equals total), time, and the outside world.

```text
What to still review in a typed codebase:
- Range and domain: types say string; validation says it is
  a tenant id the caller owns. (trust boundary)
- Cross-field invariants: start < end, total == sum(parts),
  count matches items.length. Types cannot see these.
- Environment: clock, locale, timezone, encoding.
- The escape hatches: casts, `as`, `!`, `any`, `unknown ->
  T` -- each one is a hole the author dug on purpose; each
  deserves a sentence of justification.
```

A practical finding for unreviewed casts: ask for the invariant that makes the cast safe, and ask for it where the cast is. If the answer exists, it becomes a comment; if not, the cast was a hope.

### Q-26 How do I review error and state messages?

Messages are part of the contract, so review them like code: does each one tell the truth, help the right audience act, and leak nothing? Three audiences, three standards.

```text
User-facing: actionable and safe.
  "Payment declined by your bank -- try another card or
   contact them with code PMT-4402."
  (No gateway internals. A code they can quote.)

Logs: evidence-rich, correlated.
  logger.error("payment declined", { code: "PMT-4402",
  gateway_status: resp.status, request_id, attempt })

Monitoring: one stable cause label, high-cardinality fields
  as data, never inside the message string.
```

Review findings in this area are usually about audience mixing: gateway stack traces to users (leak), "something went wrong" to logs (useless), or free-form gateway text into monitoring labels (cardinality explosion). The fix is to route each fact to its audience, and the test is to force one failure and read all three channels.

## 4. Security review

### Q-27 What is the minimum security pass for every PR?

Five questions, five minutes, on every diff that touches behavior -- not just the ones labeled "security". The pass catches the classes that cause most incidents.

```text
1. Trust boundaries: what enters from users, other services,
   or files, and is each input validated where it enters?
2. Authorization: for each new/changed read or write, who is
   allowed -- and is that enforced server-side, per object?
3. Secrets: does the diff add, move, or print anything
   secret? (keys, tokens, connection strings, PII in logs)
4. Output: does any user-controlled string reach HTML, SQL,
   a shell, a path, or a redirect without encoding or
   parameterization?
5. Dependencies: new package? Pinned, scanned, license
   known?
```

A "no" to any question is either a finding or a documented control. The pass's value is its uniformity: it runs even on boring diffs, because the boring diff adding "just one endpoint" is where object-level authorization goes missing (F-01 in the findings library).

### Q-28 How do I review authorization beyond "is the user logged in"?

Authentication answers "who are you"; authorization answers "may you touch this specific object". Most real-world gaps are at the object level, so review every fetch and mutation for the scoping predicate.

```text
The three questions per endpoint:
1. Identify: what in the request names the object (id, slug,
   foreign key)?
2. Scope: does the query/lookup include the caller's
   allowed set (org, user, role)? A WHERE clause or a
   fetch-then-check -- either, visibly.
3. Deny: what does an out-of-scope request get -- 404 or
   403 -- and is that choice consistent and testable?

Then: is the same scoping present on every sibling endpoint
for the same resource? Sweep the family; the gap is usually
in the sibling, not the diff.
```

And review the deny side too: consistency between 403 and 404 leaks existence information. Pick one convention per resource family and pin it with the foreign-ID test from the findings library's Recipe 1.

### Q-29 How do I review input validation without becoming the validation police?

Validate where trust changes, and let the rest be normal code. Every input crossing a boundary -- HTTP, queue, file, CLI, third-party callback -- gets checked for type, range, and authorization relevance. Inside the codebase, arguments are the author's invariant to keep, and the reviewer's job is not to re-litigate them.

```text
The proportionate questions at a boundary:
- Type/shape: is it the format the handler assumes?
- Range: what values are meaningful, and what happens at
  the edges (empty, huge, negative, unicode, arrays-of-
  arrays)?
- Authority: does this input choose an object, a tenant, a
  role, or a price? If yes, validation alone is not enough
  -- authorization must agree.
- Storage: what is persisted verbatim, and who renders it
  back later?
```

The "police" failure mode is asking for validation on internal plumbing where the type system already constrains the inputs. If you cannot name the hostile actor for an input, it probably does not need a lecture -- move on.

### Q-30 Where do secrets hide in a normal diff?

In five places that never say "secret" in the filename: log lines, error bodies, test fixtures, config defaults, and URLs.

```text
Grep the diff for the usual suspects:
- logs: print/log of payloads, headers, user objects
- error bodies: str(e) or exception details returned to
  clients (also a disclosure finding -- see F-12)
- fixtures: test configs with real-looking credentials
  ("unfinished: replace"), recorded HTTP cassettes with live
  tokens
- defaults: connection strings or API keys as fallback
  values in code
- URLs: tokens in query strings, which end up in logs and
  referrers
```

Also review what the diff does to secret *rotation*: a new hardcoded value that works today is also one nobody can rotate without a deploy. The fix is a setting with a documented owner, and the finding is one line long.

### Q-31 How do I review a change that handles file uploads?

Uploads combine every hostile-input problem with a disk and a URL. Review the six decisions every upload handler makes, explicitly.

```text
1. Type: is the content type validated from the bytes, not
   the filename? (magic-number check, allowlist)
2. Size: is there a hard cap enforced before buffering the
   whole body?
3. Name: is the storage key generated server-side, and is
   any user-supplied name sanitized (path traversal,
   unicode tricks, extensions)?
4. Serving: what content-type and headers does the download
   send -- can a user-uploaded "html" execute in someone's
   browser? (Content-Disposition, sandbox origins)
5. Access: who can read the object afterward -- signed URLs
   with expiry, or public? Who decided?
6. Processing: do thumbnails/AV/parsing run on untrusted
   input in a constrained environment?
```

The most-missed item is 4: a private-by-authentication upload that is served inline from the main domain is stored XSS with a file picker. The finding writes itself once you check the serving headers.

### Q-32 What makes an error message a leak?

Any detail that reduces the attacker's uncertainty about the system: stack frames (framework, versions, file layout), driver and query text (schema, table names), identifiers of internal services, and data fragments quoted by exception messages. The audience test: if the body is optimized for the support engineer, it is optimized for the attacker too -- both read the same body unless the detail is behind authentication.

```text
The repair pattern (one pattern, all cases):
  body: { error: "internal_error", request_id: "..." }
  logs: full detail, correlated by request_id
  support: looks up request_id in the log store (RBAC'd)

Test that pins it:
  forced 500 -> assert body has no "detail"/"stack"/"query"
  keys and carries request_id.
```

Calibration: unauthenticated public surfaces with compliance exposure are BLOCK territory; staff-only surfaces are WARN with the same one-line fix. The findings library's F-12 entry carries the full worked example and the drills show where it moves.

### Q-33 How do I review dependencies in five minutes?

Five checks, in order, and a script that does four of them for you.

```text
1. Is the new package pinned and locked (lockfile diff
   present)? Unpinned is a reproducibility finding.
2. Is it the real package? Typos and lookalikes are the
   supply-chain front door -- check the exact name and the
   source registry.
3. Known advisories: run the project's audit/scanner on the
   lock; read the output for the new lines.
4. License: compatible with shipping? The scan usually
   reports this too.
5. Proportionality: does the use match the weight? A 300-
   line utility pulled in with 40 transitive dependencies
   deserves the "why" question.
```

The review conversation is rarely about the library itself and usually about the process: pinning convention, upgrade mechanism (automated bumps with review), and who owns the response when the scanner goes red next month.

### Q-34 When do I escalate a security finding outside the thread?

When disclosure in the thread would itself create risk, or when the thread cannot carry the required coordination. Three concrete triggers:

- **Live vulnerability with exposure:** if the code is already deployed (main or release) and the diff fixes it, coordinate the fix and the deploy through the security process rather than describing the exploit in a public-thread PR.
- **Cross-team exposure:** the flaw affects services or teams beyond the PR (a shared library, a gateway default). The owning team must be in the room; a thread they never read is not a notification.
- **Incident-grade findings:** anything you would page about if you found it in production. The severity process exists so this judgment is not made ad hoc under review pressure.

```text
In-thread version (safe to post):
"[F-05x] BLOCK (R-REV-24) -- details in SEC-233, do not
 reproduce steps in this thread. Summary: object-level authz
 gap on the new endpoint; fix direction: scope by session
 org. Security process owns disclosure timing."

SEC-233: full evidence, exploitability notes, affected
surfaces, coordinated fix/deploy plan, disclosure record.
```

The thread keeps a BLOCK with a direction and a ticket pointer; the ticket carries the evidence; the process carries the timing. Nothing about the fix slows down, and nothing about the disclosure speeds up.

## 5. Performance review

### Q-35 How do I tell if a change is on the hot path?

Four signals, in order of reliability: request volume on the endpoints touched, position in a per-request loop, fan-out to other services, and who is waiting on the result. A change on a path that runs per-request, per-row, or per-event gets the long look; a change behind an admin flag on a cron gets proportionally less.

```text
Hot-path triage:
1. Which routes/handlers does the diff touch? Look up their
   p99 volume -- 1 rps and 500 rps are different reviews.
2. Is the touched code inside a loop whose size is data
   (rows, items, events)? Multiplication lives here.
3. Does the change add a network call inside that loop?
   That is the most expensive line a small diff can add.
4. Is the caller a human waiting (latency budget) or a
   system (throughput budget)? Budgets differ by 100x.
```

If you cannot answer 1 from memory, the finding asks for the number: "what is this endpoint's current volume? It changes which of the two fix shapes is worth doing." Asking for the number is also how hot-path thinking becomes part of the author's self-review.

### Q-36 What is the cheapest way to estimate query count in review?

Read the code paths with a counter in your head: one query per repository call, one per lazy relation access, times the loop's data size. You are estimating, not measuring -- the measurement request comes only when the estimate matters.

```text
Mental counter, worked example:

  rows = Project.objects.filter(org=org)[:20]   # query 1
  for p in rows:
      p.owner.name                               # +1 each -> +20
      for m in p.members.all():                  # +1 each -> +20..N
          m.user.email                           # +N each

Estimate at production shapes: 20 projects, 5 members ->
1 + 20 + 100 = 121 queries. At 2 ms each: ~240 ms added.
```

Then the finding either cites the estimate or asks for the measured version (staging with a production-shaped fixture), and proposes the shape fix (eager load, IN query, aggregate). The guard that makes it stick is the query-count assertion in the test -- cheap to add, permanent, and it converts your estimate into CI.

### Q-37 When is an N+1 acceptable?

When it is bounded, measured, and accepted in writing. The three conditions matter together: bounded by a cap the code enforces, measured against real data sizes, and recorded as a disposition -- fixed, accepted, or ticketed with an owner and date.

```text
Acceptable, with the disposition:
  "N+1 on the settings page (5 rows max): accepted -- @ana,
   product confirms page renders < 50 ms p95; revisit if
   rows grow. Recorded in PR #712."

Not acceptable, without any of the three:
  - unbounded (list grows with data)
  - inside a hot path's loop (multiplies with traffic)
  - silently inherited ("it was like this before" -- the
    diff touched the loop; the diff owns the shape)
```

The inherited-shape rule is the one that prevents drift: a diff that touches a loop takes responsibility for the loop's query shape, even if the N+1 predates it. That rule, stated once in a team norm, ends most of the argument.

### Q-38 How do I ask for a measurement without being pedantic?

Attach your estimate and name the decision the measurement settles. A bare "can you benchmark this?" is friction; "this number decides which of two fixes we need" is a question the author wants answered too.

```text
Not pedantic:
"Your staging fixture is 12 rows and production runs 3-8k.
My read of the loop says ~900 queries per export at the
median -- if staging shows the same order of magnitude, the
join is worth doing now; if it shows 50, ticketing it is
fine. One EXPLAIN ANALYZE or a timing log settles it --
which is easier on your side?"
```

The move has three parts: show your own estimate first (it is falsifiable, which makes it collaborative), name the branch the number selects (the measurement has a purpose), and offer the cheapest sufficient instrument (a timing log beats a benchmark harness here). If the author's measurement contradicts your estimate, you update in public -- that is the culture the phrasing builds.

### Q-39 How do I review caching changes?

Caching changes have four review surfaces, and correctness dominates all of them: the key's identity (what must be unique), the value's validity (when it must expire or invalidate), the failure behavior (cache down, cold, stampede), and the tenant boundary (who shares an entry).

```text
Cache review checklist:
1. Key identity: tenant, user/scope, locale, version --
   everything the payload varies by must be in the key.
   Params flowing into keys must be validated/canonicalized.
2. Invalidation: what writes to this data, and does each
   write invalidate? TTL-only is a decision to make
   explicitly (staleness window, named and accepted).
3. Failure: cache unavailable -> fall through, or fail?
   Cold key -> stampede protection needed for expensive
   computes?
4. Serialization: version in the key (v3 in the findings
   library's example) so shape changes do not deserialize
   stale payloads?
```

The two-tenant contract test is the guard for item 1, and the findings library's F-14 is the worked example of what item 1's omission costs. Item 3 is the one teams skip and regret: the first cache outage is when everyone learns whether the fall-through path was ever exercised.

### Q-40 What does pagination review catch?

The contract between client and server about volume -- and the three ways diffs break it silently: server returns everything, client asks for everything, or the cap exists but is raised in the same diff that adds the load.

```text
Pagination review questions:
1. Does the endpoint enforce a limit server-side? (A
   client-side page size is a UI choice, not a contract.)
2. Cursor or offset? Cursor survives inserts; offset breaks
   and drifts. Deep-offset cost grows with page number --
   check the index supports the ordering.
3. Is the cap's violation visible (truncated flag) or
   silent? Silent truncation is a correctness bug wearing a
   performance hat.
4. What does the client do with a full page -- render all
   rows into the DOM? The DOM is often the real ceiling.
5. Counts: COUNT(*) per page on big tables costs more than
   the page; estimated or cached counts?
```

The findings library's F-03 entry is the worked example: an endpoint built "just this once" without a cap. The guard is a contract test seeding far past the cap and asserting the cap, the flag, and the cursor.

### Q-41 How do I review async and background work?

Background work trades immediacy for a new set of failure modes, and the review question shifts from "does it run" to "does it run exactly once, recover from anything, and tell someone when it cannot".

```text
Background work checklist:
1. Trigger: what starts it -- queue, cron, spawn-at-request?
   Who owns retries for each (queue vs. your code)?
2. Idempotency: same message twice -- what breaks? Name the
   idempotency key if there is one.
3. Completion markers: what records success? (The markers
   are what the rest of the system trusts -- see F-04.)
4. Failure visibility: where does a permanently failing job
   surface -- metric, dead-letter, dashboard? "It retries
   forever silently" is a finding.
5. Backpressure: what happens at 10x volume -- queue depth,
   worker pool, downstream rate limits?
6. Timeouts: every external call in the job has one? A
   hung call without a timeout is a stuck worker forever.
```

The description of an async PR should answer 1-3 before review; when it does not, those are the first comments, because everything else in the diff depends on them.

### Q-42 When does performance belong in a ticket instead of the thread?

When the fix is a project rather than a change: the query shape needs an index migration with a rollout, the endpoint needs a redesign, or the "fix" trades latency for correctness and the product must choose. The thread's job is to make the risk and its growth curve legible; the ticket's job is to carry the work.

```text
The conversion move:
  finding -> WARN with measurement -> ticket with:
    - the number and its growth projection
    - the chosen fix direction (and the rejected one, and
      why)
    - owner and date
    - the tripwire that re-opens the conversation if data
      crosses it sooner
```

Ticket-instead-of-thread is not a demotion -- it is how performance work gets scheduled honestly instead of being squeezed into whatever PR noticed it. The failure mode to avoid is the orphaned WARN: a ticket with no owner and no date is a thread argument wearing a costume. R-REV-58's disposition rules apply.

## 6. Accessibility review

### Q-43 What is the five-minute accessibility pass?

Five checks that catch the majority of accessibility regressions in a typical UI diff: names, keyboard, focus, contrast, and motion. None requires assistive technology expertise; all require about a minute each.

```text
1. Names: does every input, button, icon-button, and link
   have an accessible name (label, aria-label, or text)?
   Placeholders are not names.
2. Keyboard: can every new interactive element be reached
   and operated with Tab/Enter/Space? Track the tab order
   through the changed markup.
3. Focus: when something opens/closes/loads, where does
   focus go, and is it visible? Disappearing focus is a
   finding.
4. Contrast: text and controls pass ratio requirements --
   especially the "subtle" gray on white that redesigns
   introduce.
5. Motion/feedback: is state communicated by more than
   color or animation (success, error, loading)?
```

Run the checks while reading the diff -- the markup shows names and roles; the run-in-browser step (tab through the flow) catches the order and the focus. Findings here cite the element and the missing name; the fix is usually a line.

### Q-44 How do I catch a missing label in a diff?

Grep the diff for the input-creating patterns and check each one's name chain. The label is the first casualty of every redesign that "simplifies" a form, and the diff makes it visible.

```text
Patterns to check per added/changed input:
- <input>/<select>/<textarea> with a sibling <label
  htmlFor=...> pointing at its id?
- No visible label: is there aria-label or aria-labelledby
  (visually-hidden label preferred)?
- Placeholder-only fields: finding -- placeholders vanish
  on input and are not the accessible name.
- Icon-only buttons: aria-label present? "The icon is
  obvious" is not a name.
- Inputs generated from a map/config: where does the name
  come from at runtime -- is it ever empty?
```

The findings library's F-13 is the worked example: a redesign replacing a label with a placeholder, flagged BLOCK. The guard that makes it stick is an axe rule in the component tests -- it catches the next redesign automatically.

### Q-45 When is a div with a click handler acceptable?

Essentially never as an interactive control, and the rare exceptions are legacy-bridging cases with an explicit escape. If it looks clickable and acts clickable, it must be a button or carry the full role: `role="button"`, `tabIndex={0}`, Enter and Space handlers, and visible focus -- and even then only when the real element is impossible.

```text
The finding, if it must be phrased gently:
"This div behaves as a button (onClick, cursor: pointer) but
is invisible to keyboard and screen-reader users: no role,
not focusable, no Enter/Space handling. Native <button>
gets all of it for free and needs one style reset -- is
there a styling constraint I am missing? If so, the div
needs role='button', tabIndex, key handlers, and focus
styles, and I would want a test pinning all four."
```

Note the question at the end: styling constraints are the usual reason, and they are solvable. The four-property fallback is the acceptance path, in writing, with the test -- because the properties regress one at a time, and only the test notices.

### Q-46 How do I review focus management in modals and drawers?

Focus management is a state machine, and the review walks its transitions: on open, while open, and on close.

```text
Modal focus checklist:
1. On open: focus moves into the dialog (first control or
   the title), and it is visible.
2. While open: Tab cycles within the dialog (focus trap);
   background content is inert to keyboard and to screen
   readers (aria-hidden or inert on the page behind).
3. Escape closes, and focus returns to the element that
   opened the dialog -- not to the top of the page.
4. On close: the return target still exists (it may have
   been removed by the action inside the dialog).
5. Async open: the dialog that mounts after data loads
   still moves focus -- timing does not eat the step.
```

The most-missed transitions are 3 and 4: Escape that kills the dialog but strands focus, and the close-after-delete case where the trigger button no longer exists. Both are one-line finds in review and multi-day bug reports in production.

### Q-47 What do I check in color-only changes?

Color changes look like styling and behave like information design. The checks: contrast, redundancy, and state communication.

```text
1. Contrast: text against its background (4.5:1 normal,
   3:1 large/de-emphasized per WCAG), and UI components
   against adjacent colors (3:1). The redesign's "subtle
   gray" is the usual offender.
2. Redundancy: is any meaning carried only by color --
   error state, chart series, required-field marking?
   Color-plus-icon/text passes; color-only does not.
3. States: do hover/focus/disabled/selected all remain
   distinguishable in the new palette, including under
   forced-colors mode?
4. Charts and data: does the new scheme survive grayscale
   printing and color-vision simulation? (The screenshot
   in grayscale is a 30-second check.)
```

The finding phrasing that lands: attach the measured ratio and the failing pair ("#999 on #fff is 2.85:1; the de-emphasized caption needs 3:1") -- the number turns a taste argument into a fact, and the fix is usually one token away.

### Q-48 How do I give accessibility feedback as a non-specialist?

Review for the checks you can verify (names, keyboard, visible focus, color-only meaning), and route the specialist judgment rather than faking it. Non-specialist review catches most regressions precisely because they are structural, not subtle.

```text
The honest framing:
"I am not the a11y reviewer, but two things here fail the
basic checks: the new inputs have no labels (placeholders
are not names), and the drawer's focus is not trapped --
Tab escapes into the page behind. Details and fix
directions in the findings below. @a11y-copilot: worth a
full pass on the drawer's announcement behavior when it
opens? That part I cannot evaluate."
```

Three habits make this work: cite the check that failed (so the feedback is verifiable without expertise), give the fix direction (you know the standard fix even without a specialist), and name what you cannot judge (so coverage is honest). Teams that normalize this catch accessibility issues at diff time -- where fixes are lines -- instead of at audit time, where they are projects.

## 7. Tests review

### Q-49 What makes a test review substantive?

Read the tests as claims and check that each claim would fail if the behavior broke. A test suite review is not a coverage percentage; it is three questions per test: what behavior does this pin, would it go red under the regression, and would it go green under a wrong implementation?

```text
Substantive test review, per test:
1. Claim: name it in one sentence. "Revoke failure restores
   the row and toasts." If you cannot, the test has no
   claim.
2. Red test: mentally delete the fix/code -- does this
   test fail? If it still passes, it pins nothing.
3. Green-test trap: would it pass with the buggy shortcut
   (e.g., always returning success)? Tests that only
   exercise the happy path approve the bug too.
4. Failure modes: does the suite cover the diff's new
   failure paths, or only the happy one?
```

The review comment that raises suite quality fastest is question 3 asked about a specific test: "this passes if revoke() returns false always -- what is it actually asserting?" That question, asked once per PR, teaches more than a checklist.

### Q-50 How do I tell a real test from a tautology?

A real test encodes the expected behavior from the outside; a tautology re-encodes the implementation and asserts it against itself. The tell is whether the expected values could have been derived without knowing the implementation.

```text
Tautology signals:
- Expected value is produced by calling the same code
  (or a copy of it) the test is verifying.
- Mocks return what the implementation returns, then the
  assertion compares the two.
- The test was written after the bug and asserts the bug's
  exact output, bugs included, "to keep it stable".
- Renaming a variable in production requires renaming in
  the test for it to pass.

Real-test signals:
- Expected values are literals derived from the spec
  ("3 retries, 500 ms apart") not from the code.
- The test survives refactoring the implementation.
- The test fails when the behavior is wrong, even if the
  wrong code is tidy.
```

The findings-library F-09 reply shows the fix for the boundary case: the backoff schedule is asserted against the contract's numbers (500 ms, three attempts), not against whatever the loop happened to do.

### Q-51 How do I review tests for failure paths?

For each failure path the diff introduces or touches, look for the test that forces that failure and checks the consequences -- not just that no exception escaped.

```text
Per failure path, the test should:
1. Force the specific failure (mocked 503, full disk, bad
   token) -- not a generic "error" if the paths differ.
2. Assert the state afterwards: completion markers unset,
   rollback done, user-visible state truthful.
3. Assert the signal: metric incremented, retry scheduled,
   dead-letter written, alert condition reachable.
4. Distinguish partial from total failure when both are
   possible (2 of 3 hooks delivered).
```

The most common gap is 2: tests assert "no crash" where the system's real contract is the marker's truth. The findings library's F-04 reply is the model -- `deliveredAt` stays null and the failure is recorded per hook. If the diff's failure path has no test at all, that is the BLOCK/WARN boundary question (Q-55).

### Q-52 When do sleep-based tests get flagged?

Whenever a sleep stands in for an observable: `await sleep(500)` before asserting means the test's correctness depends on scheduler timing. Flag it as WARN for the flakiness and the meaning problem, and BLOCK it only when it is the sole coverage of a regression the PR claims to fix (Law 8) or when the suite's flakiness is already eroding trust.

```text
The flag, phrased as the two-sided failure:
"This test sleeps 500 ms to let the retry loop run. That
fails two ways: slow runner -> handler swapped too early ->
test passes without proving a retry; loaded CI -> assert
races the loop -> intermittent red. Both directions are
bad, and it costs 1 s every run. Fix: waitFor on the
observable (attempts == 2) or fake timers advancing the
backoff -- see F-09's reply in the findings library for
the converted test."
```

The conversion preserves the author's goal (cover retries) at 100x the speed and 0x the flakiness, which is why this finding almost always closes in one round.

### Q-53 What do I check in fixture changes?

Fixtures are the hidden contract of every test the PR touches, and they fail review in three ways: they encode production incorrectly, they change silently to make tests pass, and they are too small to express the risk.

```text
Fixture review questions:
1. Fidelity: does the fixture's shape match production
   (row counts, tenants, timezones, locales)? A one-tenant
   fixture cannot test tenant isolation (F-14's lesson).
2. Integrity: did the diff edit a shared fixture to make a
   specific test pass? Trace who else uses it -- the edit
   may have weakened a sibling test silently.
3. Factories vs literals: are new fields defaulted
   sensibly (factories) or copy-pasted (literals that
   drift)?
4. Sensitive data: real-looking PII or credentials in the
   fixture is a leak waiting for a snapshot export.
```

Question 2 is the quiet one: a fixture edit is a behavior change for every test sharing it. Ask for the list of affected tests or make the fixture local; "tests went green" is not evidence when the green is manufactured.

### Q-54 How do I review snapshot and golden tests?

Snapshot tests are only as good as the review they receive at creation time -- afterwards they are just "the file did not change". So review the initial snapshot as the primary artifact: is it small enough to read, does it contain data that should not be there, and is the diff-review workflow set up so future changes are legible?

```text
Snapshot review:
1. Read the stored snapshot now: junk (hashes, timestamps,
   tokens, whole DOM trees) means every future diff is
   unreadable noise -- serialize selectively.
2. Sensitive data: fixtures and captured responses often
   carry tokens or user data; redact before it lands in
   the repo.
3. Update workflow: is there a "review the changed
   snapshot" step in the team's process, or does
   --update-all run silently?
4. Obsolescence: does a snapshot that no longer
   corresponds to any live surface get deleted, or does
   the suite grow a graveyard?
```

The one-sentence rule for authors: a snapshot test is a claim that the captured output is correct -- so the moment of capture is the moment of review, and the reviewer's job is to read the capture like code.

### Q-55 When is a missing test a BLOCK and when a WARN?

The line is the change's claim versus the suite's ability to enforce it. A bug fix without a regression test is BLOCK (the claim "this is fixed" is unpinned, and Law 8 makes tests part of the change). New behavior on a critical path with no failure-path test is BLOCK-adjacent -- typically BLOCK when the failure mode is data loss, security, or user-visible breakage; WARN when the path is cold or the failure is cosmetic.

```text
Quick calibration:
- Bug fix, no regression test: BLOCK. Always.
- New auth/a11y/data-integrity path, untested: BLOCK.
- New cold-path endpoint, happy path tested, error path
  not: WARN with the named gap and a ticketed test.
- Refactor, behavior unchanged, suite green: no finding
  beyond "which existing tests would go red if this
  reverted? Name them" -- that question often produces
  the missing test in the same PR.
```

The disposition matters as much as the label: an accepted "test comes next sprint" needs the ticket with owner and date, or the gap is untracked and the next reviewer inherits the argument.

### Q-56 How do I review flaky test fixes without encouraging skipping?

Approve the honest fixes, refuse the dishonest ones, and say the distinction explicitly so the team's habits are visible. The honest fixes isolate causes (fake timers, awaited observables, hermetic fixtures, retry-with-diagnostic); the dishonest ones delete or skip or add retries that mask real signals.

```text
Green-light:
- Replaced sleeps with waitFor / fake timers.
- Isolated state leakage (fresh fixture per test).
- Found the real race and fixed the product code -- the
  best outcome; the test was right all along.
- Quarantine with a diagnostic ticket: retries N times,
  logs the failure shape, files the report, expires in a
  month. Time-boxed and instrumented.

Refuse:
- skip/skipIf(FLAKY) with no ticket.
- Retry-until-pass without a diagnostic -- it hides real
  regressions at exactly the moments CI matters most.
- "Fixed" by weakening the assertion to nothing.
```

The review sentence that sets the norm: "This fix is honest because it removes the timing guess rather than the signal. The next flaky fix that deletes a test instead of its flakiness will be a finding -- that habit is how suites stop protecting us."

## 8. Feedback craft

### Q-57 What is the shape of a good review comment?

Lead with the category so the author knows how to read it, then the location, the consequence with evidence, and the direction with its cost. That is the contract from the rule catalog, and it exists because each field answers a different question the author has: must I act, where, why does it matter, and what would you do?

```text
[BLOCK] (object-level authorization)
src/api/invoices.py:48 - invoice_detail()

The handler fetches by ID alone; any logged-in user can read
another tenant's invoice (the list endpoint scopes by session
org -- this one should match). Evidence path: GET /api/v2/
invoices/<foreign-id> as tenant A.

Fix direction: bind org_id from the session in the query (or
fetch-then-check), and add the foreign-ID 404 test. One line
plus one test.
```

What the shape prevents: verdicts without locations ("this is insecure"), locations without consequences ("rename this"), and consequences without directions ("think about error handling"). If a comment cannot fill the four fields, it is probably a question -- which is fine, phrased as one.

### Q-58 How do I phrase a BLOCK so it is heard?

Separate the severity from the person, lead with the evidence, and name the decision it forces -- without theatrics. BLOCKs fail in two ways: hedged until they read as optional, or sharp enough that the author spends the thread defending instead of fixing.

```text
Hedged (reads as optional):
"I feel like maybe the auth here could be an issue? Not
sure, just a thought."

Theatrical (invites defense):
"This is a serious security hole and honestly it should
never have gotten this far."

Evidence-led (heard and fixed):
"[F-01] BLOCK -- the detail endpoint returns any tenant's
invoice to any logged-in user; I reproduced it locally with
two test orgs. This has to change before merge: scope the
query by session org. Happy to pair on the test."
```

The last version has three ingredients worth copying: the reproduction (evidence ends arguments), the requirement ("has to change before merge" -- the severity stated in words, not mood), and the offer of help (the thread's energy moves to the fix). One sentence of why it matters is enough; two becomes a lecture, and lectures get defended rather than fixed.

### Q-59 How do I label nits without burying signal?

Label every optional comment as a nit, keep them out of the required-changes list, and cap the count. Unlabeled optional comments are the main way real blockers get buried -- the author triages by prominence, and an unlabeled nit at the top of the thread costs as much attention as a finding.

```text
The labeled form:
Nit: src/utils/date.ts:22 - could use the shared
     formatDate helper instead of a local one. Consistency
     only; either way works.

The capped batch form (when there are several):
"Nits (all optional, none blocking):
 1. date.ts:22 - shared helper exists for this.
 2. Report.tsx:41 - key could be stable id, not index.
 3. naming: fetchRows vs getRows in the same file.
None need to change before merge."
```

Two house rules make labels work: a nit never carries must-language ("should absolutely" is not a nit), and if you find yourself writing more nits than findings, that is a signal about either the diff (fine) or your attention (worth recalibrating against Law 7 -- style belongs to machines).

### Q-60 How many comments is too many?

The working ceiling is around ten to fifteen substantive comments on a normal PR; past that, triage collapses and the author addresses the easiest ten instead of the most important three. When the real count is higher, the review is trying to do two jobs at once -- fix this PR and redesign the module -- and only the first belongs in the thread.

```text
When the count exceeds the ceiling, structure it:
"Top 3 to resolve before merge (blocking):
  F-01 authz scope, F-02 swallowed failure, F-03 the
  missing rollback test.
The rest (12 notes, non-blocking, grouped):
  - query shapes: 4 notes, one fix covers all
  - naming/consistency: 5 nits, take or leave
  - future-proofing: 3 notes that belong in tickets --
    say the word and I will file them with owners."
```

The grouped form changes outcomes: the author resolves the three, batch-fixes the four, and the future-proofing gets tracked instead of half-remembered. The ceiling is a service to the author, not a limit on rigor -- rigor lives in the findings, not the count.

### Q-61 How do I ask a question without sounding like an accusation?

Describe the observation, name what you checked, and ask about the gap -- so the question reads as shared debugging rather than an audit. Accusation-shaped questions share a signature: they assert a motive ("why didn't you...") or imply negligence ("did you even consider...").

```text
Accusation-shaped:
"Why is there no rollback here? Did you consider what
happens when the deploy fails?"

Observation-shaped:
"On deploy failure, I traced the flow to here and could
not find a rollback -- the downgrade is a no-op. Am I
missing something that handles it? If not, I think this
needs one (or a written fix-forward call); the F-10 entry
in the findings library shows the shape I mean."
```

The second version does three things the first does not: shows the work (you traced, you are not guessing), leaves room for an answer you did not foresee (maybe something does handle it), and arrives with the fix attached so the answer can be "yes, do that" instead of a debate. Questions asked this way get faster, less defensive answers -- which is the point.

### Q-62 How do I praise in a review?

Specifically, with the reason, and only when true. Generic praise ("nice work!") costs nothing and teaches nothing; specific praise transfers the pattern ("this is what good looks like here") and makes the reviewer's standards legible, which makes every other comment easier to read.

```text
Specific praise:
"The assertNumQueries(2) addition is the best part of this
PR -- it turns the eager-load fix into a permanent guard,
so the next refactor that drops it fails CI instead of
passing silently. Copying that pattern into the other list
endpoints would be worth a ticket."

Why-it-works praise:
"Splitting the flag flip into its own commit with the
runbook note made the review trivial -- I could verify
enablement separately from implementation. Doing that
consistently would speed up every flagged change."
```

Praise also has a calibration function: it tells the author (and readers) what this reviewer treats as above-the-line, which makes the critical comments read as considered rather than arbitrary. A thread with reasoned praise and evidence-led findings is the review you want quoted in onboarding.

### Q-63 How do I disagree with the author's earlier decision respectfully?

Disagree with the decision's consequences, acknowledge what the decision got right at the time, and give the author an exit that is not a defeat. Most "earlier decisions" were made with less information than the diff has now -- that asymmetry is the respectful way in.

```text
Respectful disagreement:
"When this was a single-tenant tool, the shared cache key
was a reasonable simplification -- it was true then. Now
that the report is org-scoped, the key is a cross-tenant
read (F-14 in the findings library). The fix is two lines
and keeps the original simplification's spirit -- caching
-- while restoring the boundary it outgrew."
```

What to avoid: retracing the old argument to win it ("I said this in March"), and framing the change as vindication. The author's exit is built into the phrasing: the decision was sound for its context, the context changed, the fix is cheap. That is a decision update, not a reversal -- and people accept updates much faster than verdicts.

### Q-64 When should feedback move to a call?

When the thread's round-trip cost exceeds the conversation's length, or when the disagreement is about goals rather than evidence. Three reliable triggers: the same comment has gone three rounds without converging; the topic spans multiple files or multiple people's ownership; the thread has started negotiating tone instead of content.

```text
The handoff, so nothing is lost:
"Thread's going in circles on the flag semantics -- let's
take it to 15 minutes tomorrow, @author @team-lead. Agenda
so we don't re-derive: (1) gate vs kill-switch default,
(2) who owns the flip, (3) what we record in the runbook.
I will post the decision and any resulting findings here
afterwards, so the thread stays the record."
```

The two disciplines that make calls work: an agenda derived from the thread (no re-derivation), and a write-back (the decision lands in the thread, because the thread is the artifact the next reviewer reads). A call without write-back is a decision that did not happen.

### Q-65 How do I write a finding the next reviewer can verify?

Make every field checkable by someone who was not in the conversation: the location opens to the line, the why contains the evidence not just the conclusion, and the fix names its cost. The test for each field is "can a stranger verify this in one open?"

```text
Verified-in-one-open, line by line:
[F-02] WARN (R-REV-31)
Where: src/support/serializers.py:21 - ticket_list()
Why:   select_related("requester") was dropped while
       t.requester.name was added in the loop -> 51 queries
       per request (50-row page). Staging measurement: p95
       38 ms -> 210 ms. Fixture (6 rows) hides it; query
       count assertion would not.
Fix:   Restore the eager load or one IN query; either keeps
       the loop. Add assertNumQueries(2) so CI enforces it.

Next reviewer's pass: open line 21 (Where: check), count
the relation accesses in the loop (Why: check), read the
query count test (Fix: check). No re-derivation needed --
and the finding survives the conversation's forgetting.
```

The pattern the fields follow is the catalog's contract (section 12); the habit to build is writing the Where first, because a finding you cannot locate is an opinion.

### Q-66 How do I check my own tone before sending?

Re-read the thread as its recipient, under two filters: would I be defensive reading this at the end of my day, and is every sentence about the code rather than the coder. Two quick passes catch most of it.

```text
Tone pass 1 -- the defensiveness filter:
  Underline every "you": "you didn't", "you should have",
  "you always". Rewrite as code-first: "the handler does
  X" not "you did X". Same content, different target.

Tone pass 2 -- the mood filter:
  Delete or rewrite mood words: "honestly", "still",
  "again", "as I said", "simply", "obviously". None carry
  evidence; all carry temperature.

Keep: hedges that are true ("I may be missing context --
here is what I checked"), offers ("happy to pair"),
questions with work shown.
```

One extra check for BLOCKs: read your finding aloud and ask whether the severity is doing the arguing or the evidence is. If the words are doing it ("this is honestly a disaster"), the evidence is missing -- go collect it before sending, and the tone fixes itself.

## 9. Process and follow-up

### Q-67 What does an approval actually commit me to?

Your name against the revision you read: the BLOCKs are resolved, the WARNs have dispositions, and the coverage you stated in the first comment is real. Approval does not commit you to having found every defect; it commits you to the claims you made and the record you left.

```text
What approval means, operationally:
  - I read what I said I read (coverage statement holds).
  - I would defend the dispositions list in a postmortem
    ("accepted: stale-read window <= 60 s, owner @ana").
  - I verified the fixes for every finding I raised
    (delta pass, stated).
  - The follow-ups I promised are tickets with owners.

What approval does not mean:
  - A guarantee of zero defects. Reviews reduce them;
    tests, staging, and monitoring carry the rest.
  - Coverage you did not state. Silence is not a pass;
    that is why the coverage statement exists.
```

This is why force-pushes void approvals (R-REV-59): the signature attaches to a revision, and a rewritten revision is a different signature. Re-approval after a major revision is a fresh verdict, not an inherited one.

### Q-68 When do I approve with comments versus request changes?

Request changes when an unresolved BLOCK exists; approve with comments when only WARNs with dispositions and labeled nits remain. The middle ground -- approving while a BLOCK is open "because it is a small fix" -- is the most common discipline leak in review, because it teaches everyone that BLOCKs are negotiable.

```text
Decision rule:
  Any open BLOCK            -> Request changes, list the
                               BLOCKs as the reason.
  WARNs without dispositions-> Either wait for the
                               author's dispositions or
                               request changes; approving
                               with untriaged WARNs is
                               the leak.
  WARNs all dispositioned   -> Approve with comments,
                               restating the list in the
                               approval note.
  Nits only                 -> Approve with comments (or
                               silence), per Law 11.
```

The approval note is part of the rule: it names the dispositions it signs ("approving: F-02 fixed, F-02b ticketed API-294, F-05 accepted by @ana"). An approval that cannot name its accepted risks is a rubber stamp with extra steps.

### Q-69 How do I handle WARN dispositions at merge?

Require one of the three dispositions per WARN -- fixed, accepted in writing, or ticketed with owner and date -- and make the author's closing comment state them. Silence is not a disposition, and "will look at it" is silence wearing ambition.

```text
The merge-time roll-up (author posts, reviewer confirms):
"WARN dispositions at merge:
  F-05: fixed (4be02d1) -- rollback plus toast.
  F-08: accepted -- @ana owns risk of unpinned range
        until OPS-331 lands, Mar 20.
  F-09: ticketed -- OPS-342, @ravi, fake-timer conversion
        by Mar 12."

Reviewer's confirm line:
"Dispositions match the thread; merging is consistent with
the review. Approval stands."
```

If a WARN lacks its disposition at merge time, the reviewer holds the merge (or requests-changes state stands) until the author supplies it. The cost is minutes; the alternative is a risk register nobody wrote, discovered by the next audit -- or the next incident.

### Q-70 What belongs in the merge record?

The record is what the postmortem, the audit, and the next reviewer read instead of reconstructing the thread: findings with dispositions, follow-up tickets with owners and dates, and every recorded exception with its rule, reason, risk, and owner.

```text
Merge record skeleton (fits in one comment):
  PR: #712 -- ticket list requester names
  Findings: F-01 fixed (9c41f2e); F-02 fixed (77b0d1e);
            F-02b ticketed (API-294)
  Exceptions: none
  Follow-ups: API-294 (renaming, @ana, Apr), OPS-331
              (agent endpoint N+1, @ravi, Mar 20)
  Coverage: full read + staging measurement; a11y pass
            skipped -- no UI change in final revision
  Delta: re-reviewed 2 fix commits + 2 new tests.
```

The two fields teams forget are the exception log and the skipped-coverage note. Exceptions unrecorded become standards violations nobody chose; skipped coverage unstated becomes "the reviewer approved it" -- both are memory jobs that the record was supposed to retire. R-REV-60's rule is the enforcement: no "someone should" survives without a ticket ID.

### Q-71 How do I review force-pushed revisions?

Treat every force-push as a new review surface: diff the revision against the one you reviewed, re-read every hunk you commented on, and re-approve only with the delta stated. Force-pushes are legitimate (rebases, fix-ups) and dangerous (silent rewrites under a kept approval badge) -- the delta statement is what keeps them legitimate.

```text
Delta review, stated in the thread:
"Delta pass on 4f2c1e..7a9b02: two new commits (fix + test)
plus a rebase that moved the middleware file. Re-read: the
fix commit, the new test, the moved middleware in full,
and all six hunks I commented on. Findings: F-01/F-02
resolved; F-03's cursor contract unchanged. New findings:
none. Re-approval covers this delta."
```

If the force-push touched files outside your coverage or rewrote hunks you never read, the honest output is a fresh pass, not an inherited badge -- say which pass it was ("fresh full pass over the affected files") because both delta and fresh are honest and silence is not.

### Q-72 How do I keep review latency under a day?

Budget review like any scheduled work, not like an interruption: fixed slots, first-response-always, and fast paths for the easy half. Latency kills momentum (Law 12) -- stale reviews get re-read, conflict with newer commits, and teach authors to batch changes into bigger PRs.

```text
The latency system, in three habits:
1. Two fixed slots per day (morning, mid-afternoon), 45
   minutes each. Reviews scheduled, not squeezed.
2. First-response within hours, always: the coverage
   statement or "reviewing tomorrow morning" -- a stated
   ETA beats a silent two days, every time.
3. Fast paths: auto-skip review for generated/locked
   files; one-look approvals for trivial diffs
   (dependency bumps with green CI and lockfile diffs)
   still get a look, not a rubber stamp.
```

The failure mode to avoid is speed theater: first-response in an hour, verdict in three days. The promise the system makes is a full review inside the day for normal PRs and an honest ETA for the rest.

### Q-73 What do I do when a thread stalls for a week?

Diagnose the stall type first, because each has a different unblock: missing decision (needs the owner), missing evidence (needs the measurement), or missing interest (needs a deadline). Then use the smallest escalation that produces movement.

```text
Stall playbook:
1. Missing decision: "@team-lead, this needs your call on
   the flag default -- options and my recommendation in
   F-11's thread. Decision by Friday keeps the release."
2. Missing evidence: "This is blocked on the staging
   number (one EXPLAIN, ~10 min). I can run it on my copy
   if that is faster -- say the word."
3. Missing interest: restate once with the cost of
   delay; if still nothing, convert open WARNs to
   ticketed dispositions and close the review honestly
   ("review withdrawn, risks ticketed") rather than
   leaving a zombie thread.
```

The one thing never to do is merge around a stalled BLOCK. A stalled BLOCK escalates or the change waits; those are the only two honest endings, and both are recorded in the thread.

### Q-74 How do I hand over an unfinished review?

Hand over state, not vibes: the next reviewer inherits your coverage statement, your findings with their IDs, and what remains. A handover done right takes ten minutes and saves the replacement an hour -- plus it keeps finding IDs stable, which tools and threads depend on.

```text
Handover comment:
"Handing this to @priya -- out tomorrow. State:
 Coverage: full read done; staging measurement pending
 (the one open question for F-02's severity).
 Findings: F-01 (BLOCK, authz) and F-03 (WARN, cursor
 contract) posted with evidence; author replied to F-01,
 fix pending re-review.
 Not yet reviewed: the i18n strings and the migration --
 neither affects my posted findings.
 Priya: delta pass on the fix commit when it lands, then
 verdict. Ping me for context on anything."
```

The fields are exactly the ones a first comment carries -- coverage, findings, remaining work -- plus the deltas since. The handover is also the moment to convert anything that was only in your head ("I half-suspect the webhook is not idempotent") into a written question, because heads do not hand over well.

## 10. Troubleshooting

### Q-75 The author disagrees with my BLOCK. Now what?

Treat the disagreement as a claim about evidence, not about authority, and resolve it the way findings are resolved: with the merge test made explicit. Three outcomes are possible -- the author's evidence downgrades the label, your evidence stands, or the risk is accepted in writing by someone entitled to accept it. All three are wins; a stalemate is not.

```text
The resolution move:
You: "Help me understand the BLOCK's premise. My claim:
      any logged-in user can read any org's invoices
      because the query scopes by ID alone. Which part
      is wrong -- the claim, or the consequence?"

Author: "Gateway rejects cross-org requests on the
         internal ingress too -- mesh rule 7.2. Here is
         the config."

You: "That changes the merge test -- the exposure needs
      the mesh rule to lapse. Downgrading to WARN with
      the control recorded: 'authorization enforced at
      mesh on both ingresses (config v2.3); handler
      still unscoped -- defense-in-depth ticket OPS-341.'
      If the rule ever lapses, this re-opens."
```

What to avoid: reasserting the label louder (severity follows evidence, and volume is not evidence), and silently downgrading to avoid conflict (an unearned downgrade teaches the thread that labels move under pressure). If the author's evidence is real, downgrade and record it -- that is calibration working. If there is no evidence either way, the default in the findings library's decision table applies: BLOCK, with the burden on the change, not the reviewer.

And if the disagreement persists with evidence on both sides: second reviewer (Law 15), or the security process for security findings (Q-34). Both are escalations of method, not of feeling.

### Q-76 A huge PR arrived anyway. How do I review it?

Review it in risk order and make the partial coverage loud. The failure mode is the opposite -- a skim that looks like a pass, approving 3,000 lines nobody read. The recovery is structure: coverage statement, findings in severity order, and an explicit list of what a full pass would still owe.

```text
The structured huge-PR review:
1. Coverage statement first: "3,000 lines. Full read of
   the 3 riskiest files (auth, migration, billing loop);
   class-based scan of the rest. Depth pass to follow if
   needed -- saying so now, not later."
2. Design pass before details: for a change this size,
   one finding about the shape ("this is three changes:
   upgrade, migration, feature -- reviewable separately?")
   is worth more than thirty local ones.
3. Findings severity-ordered with locations, so the
   author can start on the top three while the thread
   grows.
4. The offer: "Happy to take the split (Q-16) -- the
   upgrade PR rebases cleanly and I will review it
   same-day."
```

If the PR must merge as one unit (an emergency migration, a vendored sync), the review record says what was verified how -- tests run, samples checked, classes scanned -- because "approved" on a huge diff without a coverage statement is a claim nobody can defend later (Law 2 and Law 10 between them).

### Q-77 How do I review AI-generated code?

Review it with the same standards and a different prior: generated code is fluent, plausible, and systematically confident about things it cannot know -- your contracts, your secrets, your edge cases. The fluency is the trap; the review must weigh substance, not style.

```text
AI-specific review priorities:
1. Contracts first: does it invent fields, endpoints, or
   error shapes that do not exist elsewhere in the repo?
   Generated code confabulates plausible contracts.
2. The failure paths: generated code handles happy paths
   beautifully and failure paths generically -- trace
   every catch, every early return, every marker write.
3. Security defaults: authz scoping, input validation,
   secret handling -- verify against the repo's real
   helpers, not the generated approximation.
4. Tests: are the tests real (would fail on regression)
   or tautological echoes of the implementation (Q-50)?
5. Dead code and drift: duplicated helpers, unused
   branches, copied patterns from a different codebase's
   conventions.
```

The workflow matters as much as the checks: ask the author what was generated and what they verified themselves. An author who reviewed the generation and rewrote the failure paths presents a normal PR; an author who pasted the output presents a high-risk one, and the review depth should match. The skill's main page says it directly -- checking an AI-generated implementation before merge is one of this skill's activation cases, and the findings library's fixture-blind-spot entry (F-02/F-14) is where generated code hides its worst surprises: behind tests whose fixtures cannot express the real failure.

### Q-78 How do I review an urgent hotfix without rubber-stamping?

Shrink the review, never the standards: a hotfix gets a fast, narrow, deep review of the changed lines and their immediate blast radius, plus the explicit debt record for everything deferred. Rubber-stamping and full-process-when-there-is-no-time are both failure modes; the honest middle is a scoped review with a dated follow-up.

```text
The hotfix protocol:
1. Scope in one sentence: what is broken, what is the
   minimal change that stops it? (If the fix is not
   minimal, say so -- hotfixes grow.)
2. Deep-read exactly the changed hunks plus their direct
   callers; run the fix's own repro if one exists.
3. The two hotfix-specific checks: does the fix make the
   incident worse in any state (partial deploy, rollback
   of the fix), and does it touch state that outlives it?
4. Post findings; a BLOCK on the hotfix itself is a
   conversation about the fix being wrong, not about
   urgency.
5. Record the debt: "tests for the fix, the missing
   a11y label on the banner, and the log-noise fix --
   ticketed OPS-344, owner @ravi, this week."
```

The phrase to avoid is "LGTM, ship it" -- it is the one review comment that means nothing and costs everything. The phrase to prefer: "Reviewed the changed lines and their callers; no findings; debt ticketed at OPS-344. Approved for hotfix."

### Q-79 How do I review my own PR before requesting review?

Run the reviewer's first pass yourself, against the same contract, because most findings are predictable from the author's side. The self-review is fifteen minutes that typically removes half the thread before it exists.

```text
Self-review pass, in order:
1. Read the requirement, then your own description: does
   the description state the contracts (who, how much,
   what marks done)? If not, write them in.
2. Read your diff as a stranger: what would you flag?
   The findings library's hiding-places table (its
   section 20) is the fastest stranger's checklist.
3. Run the ten-line scan from that library's section 34.
4. Check your tests as a skeptic: which would go red if
   the fix reverted? If none, add the guard now.
5. Sweep your siblings: grep for the pattern you just
   changed -- the credit-notes-next-door finding is
   yours to catch first.
6. Split the PR if it carries two decisions (Q-16).
```

The self-review's output is a better PR, not a perfect one: name the gaps you found in the description ("known gap: export path uncapped, ticketed"). A named gap reads as diligence; an unnamed one reads as a finding.

### Q-80 I feel review fatigue. What do I change?

Fatigue is a workload and a meaning problem, and the fixes are structural. The workload side: incoming volume, PR sizes, and the share of trivial reviews. The meaning side: reviews that change nothing, threads that argue instead of fix, and approvals that feel like formality.

```text
Structural fixes, ordered by effect:
1. Kill volume at the source: PR templates that state
   contracts, self-review norms (Q-79), and split rules
   cut the biggest PRs and the worst descriptions.
2. Fast-path the trivial: dep bumps and generated files
   get one-look reviews with stated criteria -- the
   forty reviews a month that take four minutes stop
   costing forty real ones.
3. Rotate depth: alternate reviewers on critical paths
   so no one is always the deep reviewer; pair reviews
   for the heaviest changes (Law 15).
4. Reconnect to meaning: read one post-incident record
   per month and trace which finding class would have
   caught it. Fatigue is often the feeling that review
   changes nothing -- the trace shows it does.
5. Enforce latency norms: stale threads you re-read cost
   double; the Q-72 system protects the reviewer too.
```

And the personal symptom check: if skimming feels normal, that is the signal to take a day of no reviews, not to skim faster. Review quality is attention (Law 1), and attention is a budget you have to actually refill.

### Q-81 Two reviewers disagree about severity. Who wins?

Neither -- evidence does. The resolution is the same as Q-75's, with a second reviewer instead of the author: make each side's assignment-test reasoning explicit, find the factual disagreement underneath (there almost always is one), and resolve it with the decision table's default or a third reader.

```text
The disagreement decomposition:
Reviewer A: BLOCK -- "unbounded endpoint, 18 MB responses."
Reviewer B: WARN -- "admin-only page, low volume."

Underneath: a factual disagreement (who calls it, how
often) and a judgment difference (signature test weight).
Resolve in order:
1. Facts: pull the volume/audience numbers. One of you
   is wrong about them.
2. Judgment: if facts stay ambiguous, the findings
   library's decision table row for unbounded contracts
   says: WARN with the growth projection ticketed --
   unless the audience is public, then BLOCK.
3. Record: the thread states the resolution and why, so
   the next identical case does not re-litigate.
```

What never works: severity by seniority ("staff said WARN, so WARN") without evidence -- it teaches the team that labels are political. The decision table and the drills exist precisely so this conversation has a shared instrument instead of a hierarchy.

### Q-82 The author force-pushed and my comments are stale. What do I do?

Re-anchor, do not re-argue. Platform tools usually gray out stale comments; the finding IDs are what survive, so re-locate each finding in the new revision and re-verify it -- resolved, still open (with the new location), or moot.

```text
The re-anchoring comment:
"Re-anchoring after the force-push (my comments went
 stale):
  F-01 (authz): still open, now at src/api/invoices.py:52
   -- same shape, same fix.
  F-02 (query count): moot -- the loop moved into
   build_rows(); re-raised as F-04 there, same fix.
  F-03 (cursor): resolved in 7a9b02, verified.
 Delta note: the push also rewrote the middleware, which
 I had reviewed -- re-reading that file in full now;
 verdict for it follows separately."
```

The last paragraph is the part teams skip and should not: a force-push that rewrote reviewed-but-uncommented code has expanded the review surface, and the honest response is to say so and cover it (R-REV-59). Stale anchors are mechanical; silently rewritten files are the real risk, and the delta statement is what catches them.

### Q-83 I approved and it still broke. What now?

Two separate jobs, in order: contribute honestly to the incident response, then extract the review lesson without turning the postmortem into blame. The second job is where review quality actually improves -- and it only works if the first was done without defensiveness.

```text
Post-incident review retro, in four questions:
1. What did my coverage statement say? Was the defect in
   the covered set? (If yes: why did the check miss it --
   fixture blind spot, missing class, rushed pass?)
2. Would any of my findings have caught it, if resolved?
   (If a WARN I let through: the disposition said what?
   That is a process leak, not a reviewer error.)
3. Was the defect class in the team's scan list? (If no:
   that is the new entry for the findings library --
   write it while the evidence is fresh.)
4. What guard would have caught it in CI instead of in
   review? (The best review lesson is usually "make it a
   test" -- reviews sample, guards persist.)
```

Then update the system: the new entry, the new guard, the norm that leaked. What not to do: quietly re-approve future diffs of the same shape out of caution, or loudly defend the approval out of embarrassment. The record -- approval note, dispositions, coverage statement -- exists exactly so this conversation starts from facts instead of memory.

### Q-84 Review requests land outside my expertise. How do I decline well?

Decline the review, not the reviewer: route to the right owner fast, say what you can still do, and never decline by silence. The expensive failure mode is accepting out of politeness and producing coverage you cannot stand behind -- that hurts the author twice.

```text
The clean decline:
"I am not the right reviewer for the actuarial logic --
 @martin owns that module and has context I lack.
 Routing to him with a note. What I can do meanwhile:
 verify the API contract matches the spec (doing that
 now, comments by noon) and review the tests' shape.
 Full verdict is Martin's."
```

Three habits make declines cheap and safe: a routing instinct (who owns this, checked before accepting), a partial contribution (the boundary checks you can do while the specialist is pulled in), and visibility (the decline happens in the request thread or with the author, not in private). Teams that make declining easy get better reviews overall -- the alternative is a review pool that says yes to everything and verifies nothing.

## 11. Using this FAQ fast: index by situation

When a live thread needs an answer now, the fastest route is the situation you are standing in. The table maps situations to answers; each answer stands alone and links the pattern it uses.

| Situation | Go to | The pattern |
| --- | --- | --- |
| "Where do I even start on this PR?" | Q-01, Q-04 | Read requirement, description, shape; budget by risk. |
| "The description tells me nothing." | Q-03 | Ask for three specific things; start the read-only pass. |
| "I don't understand this domain." | Q-02, Q-84 | Review contracts; route the specialist pass honestly. |
| "The diff is enormous." | Q-04, Q-76 | Risk-ordered structure; loud partial coverage; offer the split. |
| "Something feels wrong but I can't name it." | Q-18, Q-61 | The five design questions; the observation-shaped question. |
| "I found a security hole." | Q-27, Q-34 | Minimum pass first; escalate outside the thread when disclosure is a risk. |
| "It's slow but I can't prove it." | Q-36, Q-38 | Estimate first, attach it, ask for the one measurement that selects the fix. |
| "The author wants to defer my finding." | Q-14, Q-42, Q-69 | Convert to ticketed disposition; WARNs need owners and dates. |
| "My comment got a defensive reply." | Q-61, Q-64 | Observation shape; offer the call with an agenda and a write-back. |
| "The test looks fake." | Q-50, Q-52 | Tautology tells; sleep-based tests fail both directions. |
| "I'm asked to approve a hotfix now." | Q-78 | Scoped deep review plus dated debt record; never "LGTM". |
| "Two of us disagree on severity." | Q-81 | Decompose to the factual disagreement; decide by evidence or default. |
| "Everything was force-pushed." | Q-82, Q-71 | Re-anchor by finding ID; state the delta you re-read. |
| "I approved and it broke." | Q-83 | Incident first, then the four-question retro; guards over memories. |
| "I'm drowning in review requests." | Q-72, Q-80 | Slots, first-response-always, fast paths; refill attention. |
| "The author disputes my BLOCK." | Q-75, Q-81 | Evidence resolution; downgrade with the control recorded, never louder. |
| "It's all AI-generated." | Q-77 | Same standards, different prior: contracts, failure paths, invented shapes. |
| "My own PR is about to go out." | Q-79 | The author's pre-flight; name the gaps you find. |
| "A nit avalanche is forming." | Q-59, Q-60 | Label and cap; batch nits; keep blockers on top. |
| "The thread has stalled." | Q-73 | Diagnose the stall type; smallest escalation that moves it. |

Two habits make the index work under pressure. First, answer with the pattern, not just the link -- a pasted phrasing from the entry resolves the moment; a bare "see Q-42" starts another round trip. Second, when the live situation matches no row, that gap is a candidate question: write it as it happened, with the phrasing that worked, and it becomes the next entry (section 14 explains the process).

## 12. Answer patterns worth memorizing

Ten sentence patterns do most of the work in this FAQ. Memorize the shape; adapt the content. Each is written to be spoken to a colleague, not filed against a stranger.

1. **Coverage first.** "I read X fully, scanned Y for Z, and did not look at W" -- every review starts here, because unstated partial coverage reads as a full pass.
2. **Evidence before verdict.** "I reproduced it locally with two test orgs" ends more arguments than any adjective ever has.
3. **Severity in words.** "This has to change before merge" and "this is ticketable if the export stays cold" say BLOCK and WARN without a label's coldness.
4. **Direction with cost.** "Either shape works -- the join is simpler, the batch keeps the loop; which fits your side better?"
5. **The named decision.** "This needs one decision: accept the stale-read window, or invalidate on write -- pick one and I will record it."
6. **The converted promise.** "Agreed on deferring -- ticket it now with an owner and a date so 'later' has a date."
7. **The honest hedge.** "I may be missing context -- here is what I checked: mesh config, both ingresses, the route table."
8. **The offered hand.** "Happy to pair on the test" and "I can run the EXPLAIN on my copy if that is faster."
9. **The reasoned praise.** "The assertNumQueries guard is the best part of this PR -- it makes the next refactor fail CI instead of passing silently."
10. **The recorded ending.** "Dispositions at merge: F-02 fixed, F-02b ticketed API-294, F-05 accepted by @ana -- approval stands."

The patterns share one grammar: observation, evidence, direction, and a decision or an offer at the end. None of them needs a mood word, and every one of them survives being copy-pasted into a different thread -- which is the test of a pattern rather than an anecdote.

A note on adapting: patterns carry tone, and tone is cultural. If the house style is blunter or warmer, keep the grammar and change the register -- the parts that must survive adaptation are the coverage statement, the evidence, and the recorded ending, because those three are what make reviews checkable after the conversation has moved on.

## 13. Cross-references to the rest of the skill

This FAQ is the process layer of the collestro-review skill; everything it references lives one directory over, and the layering is deliberate.

- `../../collestro-review.md` -- the workflow and standards this FAQ executes; start there for the review sequence and the quality checks.
- `../rules/review-rule-catalog.md` -- the sixty rules this FAQ's findings cite, the severity legend's assignment tests, and section 12's finding output contract that every example block in this file follows.
- `../laws/review-laws.md` -- the fifteen principles underneath the rules; Law 1 (attention), Law 2 (small diffs), Law 8 (tests are part of the change), Law 11 (nits labeled), and Law 12 (latency) carry most of this file's answers.
- `../examples/review-findings-library.md` -- the fourteen worked findings this FAQ routes to repeatedly; each entry there has the diff, the contract-format finding, the severity reasoning, and the guard recipe.
- `../examples/design-review-scenarios-part-01..03.md` -- the UI-state side of review; this FAQ's accessibility section (Q-43 to Q-48) is the process counterpart to those scenario volumes.
- `../templates/critique-prompt-library.md` -- question banks keyed to UX laws, for design critiques and self-review; the FAQ's design section (Q-09 to Q-18) is the code-side complement.
- `../rules/review-and-performance-skills.md` -- the SK-08 workflow entry with activation rules and quality checks; the FAQ answers the situations that workflow hands to you mid-review.

Reading order for a new reviewer: the main skill page, the rule catalog's section 2 (severity legend), the findings library's first two entries, then this FAQ's sections 8 and 10. That is about ninety minutes and covers the contract, the calibration, and the craft -- everything else in the knowledge base deepens those three.

## 14. Maintenance notes

- The eighty-four answers are numbered and grouped; adding a question appends to its group with the next number in the Q-series, and the TOC plus the group index get updated in the same change. Numbers are stable for citation from threads and other files -- renumbering breaks citations exactly like the findings library's rule (IDs are stable once assigned).
- Answers are scoped to be paste-able: the fenced phrasings are meant to be copied into threads and adapted, so they stay ASCII-safe and free of team-specific tool names. When the team adopts a norm that changes an answer (a different severity default, a different merge-record shape), edit the answer and note the norm in it rather than forking a private version.
- The troubleshooting section (Q-75 to Q-84) grows from live incidents, not from speculation: a situation that actually recurred twice earns an entry, written with the phrasing that worked. The situation index in section 11 is the intake list -- a gap in the table is a candidate question.
- Cross-references use relative paths from this file's directory (`faq/`); moves of any referenced file sweep these sections. The rule references (R-REV-XX) are checked against the catalog whenever the catalog changes, in the same change.
- Nothing in this file restates the catalog's rule texts or the laws' arguments; answers link to them instead. If an answer ever needs a rule's exact wording to make its point, quote the smallest piece and cite -- authority stays with the catalog.

## 15. The FAQ's own failure modes

A FAQ fails in specific, predictable ways; the maintenance section guards most of them, and this closing section names the rest so reviewers who maintain the file know what to watch for.

- **The answer that is really an opinion.** Every answer here stands on a rule, a law, or a named tradeoff. If an answer cannot cite its basis -- the severity legend, a finding entry, an explicit disposition norm -- it is a preference, and preferences do not belong in a reference file. The fix is to either ground it or cut it.
- **The phrasing that stopped being honest.** Sample phrasings age: "happy to pair" is honest only while pairing is actually on offer. An answer whose sample assumes goodwill the team does not have reads as satire. Re-read the samples when the team's process changes -- they are the first thing that rots.
- **The index that lies.** Section 11's table is the file's front door under pressure; a row that routes to an answer that no longer matches the situation described wastes the reader's worst moments. The table gets checked whenever an answer changes.
- **The scope creep into the catalog.** If an answer starts defining new severities, new rules, or new required fields, it has left its lane -- that authority belongs to the rule catalog, and the answer should be rewritten to apply it instead of extend it.
- **Growth by accumulation.** Eighty-four answers is large enough to skim badly. New entries must earn their place by being situations that recur (the twice rule in section 14), and the situation index is kept honest by pruning rows whose answers have merged.

The meta-rule behind all five: this file is downstream of the standards, upstream of the thread. It borrows authority from the catalog and laws, lends vocabulary to live conversations, and loses both when it starts minting its own.

## 16. Phrasing bank: openings, blockers, closers

The answers in sections 1 through 10 are long-form; live threads usually need one or two sentences. This bank collects the sentence-level furniture of a good thread: how to open a review, how to post each severity, and how to close one. Everything here is adapted from the answers above and keeps ASCII-safe, paste-able phrasing.

**Openings (the coverage statement, compressed):**

```text
"Read the requirement and the full diff; read closely:
auth, migration, billing loop. Scanned the rest for the
usual defect classes. Ran the migration on a staging
copy. Findings follow, severity-ordered."

"Read everything except the vendored bump (changelog only
there). One design question up front, then findings."

"Starting read now -- full verdict by 15:00 today. If the
flag-flip commit lands separately I can approve that
piece early."
```

**BLOCK postings (evidence-led, decision-named):**

```text
"[F-01] BLOCK -- the detail endpoint returns any org's
invoice to any logged-in user; reproduced locally. Must
change before merge: scope by session org, add the
foreign-ID 404 test. One line plus one test."

"[F-04] BLOCK -- on hook failure the shipment still gets
marked delivered; partners silently stop receiving
events. Either let it propagate to the retry, or record
per-hook status and only mark delivered on full success.
Test to add: 503 leaves deliveredAt null."

"[F-11] BLOCK -- flag defaults on, so merge starts the
nightly purge tonight, before legal sign-off. Default it
off, own the flip, dry-run first. The runbook note goes
in this PR."
```

**WARN postings (risk named, disposition invited):**

```text
"[F-02] WARN -- dropped eager load plus the new relation
access = 51 queries per request at the 50-row page;
staging p95 38 -> 210 ms. Fix is one line (restore the
join) or one IN query. If you defer: ticket it with the
number attached."

"[F-12] WARN -- 500 bodies now carry stack and SQL.
Request id in the body, detail stays in logs: same
support win, no disclosure. If the surface were public-
unauthenticated this would be BLOCK; here it is WARN
with the fix being one handler."
```

**NOTE postings (Nit framing, batched):**

```text
"Nits (optional, none blocking): date.ts:22 shared
helper exists; Report.tsx:41 stable key over index;
getRows/fetchRows naming. Take or leave."

"NOTE, not a nit: the retry metric you added makes the
Q-41 failure-visibility finding answerable in prod --
worth a sentence in the runbook."
```

**Closers (dispositions and approval):**

```text
"Dispositions at merge: F-01 fixed (9c41f2e), F-02
ticketed OPS-331 @ravi Mar 20, F-02b nit left. Approval
stands -- record matches thread."

"Approving with comments: all BLOCKs resolved, WARNs
dispositioned above, nits labeled. Coverage statement
from my first comment unchanged -- no force-push since."

"Withdrawn with thanks: your staging measurement
contradicts my estimate, and the cap makes the shape
fine. Marking F-02 resolved-by-evidence."
```

The bank's organizing idea: openings buy trust with coverage honesty, BLOCKs spend it on evidence, WARNs convert it into decisions, and closers bank it into the record. A thread that runs all four stages leaves the team smarter about the code -- and about the review itself.

## 17. Small diffs of language: weak versus strong pairs

Most phrasing guidance reduces to a handful of contrasts. Each pair below says the weak version and the strong version, with the reason the strong one works. These are the same moves as sections 8 and 16, compressed to their hinge.

**Pair 1: mood versus measurement.**
Weak: "This seems pretty slow."
Strong: "This loop is ~121 queries at the 20-project page; staging shows p95 210 ms."
Why: mood invites a mood in reply; a number invites a number, and the thread moves to facts.

**Pair 2: person versus code.**
Weak: "You forgot to scope this query."
Strong: "The detail query fetches by ID alone; the list endpoint scopes by session org."
Why: the code is the subject; the author never has to spend attention on not being defensive, and can spend it on the fix.

**Pair 3: verdict versus decision.**
Weak: "This is bad practice."
Strong: "This needs a decision: accept the stale-read window in writing, or invalidate on write."
Why: verdicts end conversations; named decisions give the author something to do, which is how conversations end productively.

**Pair 4: hedged blocker versus owned blocker.**
Weak: "Maybe consider whether this is secure enough?"
Strong: "[F-01] BLOCK -- cross-tenant read, reproduced; must change before merge."
Why: hedges on real risks are how blockers become footnotes; ownership of the label is what the severity system is for.

**Pair 5: demand versus direction.**
Weak: "Rewrite this as a state machine."
Strong: "Extracting the three flag transitions into one helper keeps the CRON path honest -- five lines, and it stops this growing a fourth branch."
Why: direction with cost is actionable; demands are negotiations.

**Pair 6: silence versus reasoned praise.**
Weak: (nothing, or "LGTM")
Strong: "The query-count assertion is the best change here -- it enforces the fix after we forget this thread."
Why: praise with a reason sets the bar visibly, which makes the critical comments read as calibration rather than taste.

**Pair 7: blanket refusal versus scoped alternative.**
Weak: "We can't merge this as-is."
Strong: "The feature part is ready; the migration needs a rehearsed downgrade -- split those and the feature lands today."
Why: scoped alternatives preserve the work; blanket refusals preserve only the reviewer's position.

**Pair 8: escalation by volume versus escalation by process.**
Weak: "As I already said twice, this is a blocker."
Strong: "Three rounds without convergence -- 15 minutes tomorrow, agenda attached; I will post the outcome here."
Why: the process move changes the venue and the record; volume just raises the temperature.

The pairs share a hinge: the strong versions all move the thread toward something checkable -- a number, a line, a decision, a record -- and away from something felt. That is the whole craft of review language in one sentence: convert feelings into facts fast enough that the author can act while the context is still warm.

## 18. The one-paragraph review, end to end

For the smallest PRs -- the one-file, twenty-line change -- the full apparatus compresses into a single paragraph that still carries every stage: coverage, findings, dispositions, approval. It is worth seeing once, because it shows that the format scales down without losing its bones.

```text
Coverage: read the requirement (#1182), your description,
and the full diff; ran the new test locally (green, and it
fails if I revert the fix -- checked). Findings: one WARN
-- [F-01] the new limit is a magic number; settings key
with the default inline keeps ops able to tune it without
a deploy; not blocking. Dispositions: F-01 ticketed
(OPS-318, you, next sprint) or fixed now, your call --
either is mergeable. Approving; record above stands.
```

Notice what survives the compression: the coverage statement (two clauses), the severity with its evidence (the revert check), the disposition request (a named decision with both options mergeable), and the approval with its basis. Nothing in the paragraph is decoration; the same paragraph with the WARN unresolved and no disposition request would be the rubber stamp the anti-patterns table warns about.

The paragraph also demonstrates the skill's tone in miniature: specific, kind, and focused on the change's risk. It does not say anything about the author at all -- and that absence, sustained over a whole thread, is what "comment on the code, not the person" looks like in practice.

## 19. Question intake template

New questions come from live threads, and they arrive half-formed. This template turns a thread moment into an answer candidate that the maintainers can accept or merge into an existing entry without archaeology.

```text
Proposed FAQ entry intake:

Situation (one sentence): What was happening when the
  question came up -- the PR type, the thread state.
  ("Author disputed a BLOCK on authz; evidence existed
  on both sides.")

The question, verbatim: What someone actually asked, not
  a paraphrase. Verbatim keeps the entry findable by the
  next person with the same words in their head.

The answer that worked: The phrasing that resolved it,
  pasted from the thread, minus names and links.

Why it worked (two or three lines): The mechanism --
  evidence moved, decision named, venue changed. If the
  mechanism is already covered by an existing entry,
  this becomes a sentence added there, not a new Q.

Group: Which section it belongs to, or "troubleshooting"
  if it only happens when process breaks.

Related entries: Q-numbers and finding IDs it touches.
```

The two acceptance tests for an intake: it recurred (happened twice, or is the kind of moment that visibly will), and it changed an outcome (the thread moved because of the answer, not around it). Intakes that pass become entries; intakes that fail become a sentence inside the entry they almost duplicated -- which is the more common and more useful destination.

## 20. Glossary

Terms this FAQ uses with their working meanings, as borrowed from the rest of the skill.

- **Assignment tests.** The three ordered tests that assign severity -- merge, signature, action -- defined in the rule catalog's section 2 and applied in most troubleshooting answers.
- **Coverage statement.** The first comment that says what was read, in what depth, and what was skipped. Answers Q-07, Q-76, and Q-83 all lean on it.
- **Delta pass.** Re-reviewing what changed since the last pass -- new commits, rebase artifacts, every commented hunk (R-REV-59). Answers Q-71 and Q-82 are its procedure.
- **Disposition.** The recorded outcome of a WARN: fixed, accepted in writing, or ticketed with owner and date (R-REV-58). Silence is not a disposition; answers Q-69 and Q-70 enforce it.
- **Finding ID.** The stable `[F-###]` identifier of a review finding, unique per thread, never renumbered. Cross-file citations (findings library entries, FAQ answers) depend on the stability.
- **Guard test.** The test added with a fix that makes the defect class fail CI if it returns. The findings library's recipes are the source; Q-79 and Q-83 depend on the habit.
- **Hot path.** Code whose cost multiplies with traffic or data volume; the long looks in review go there (Law 9). Answers Q-35 through Q-42 define its triage.
- **Merge record.** The merge-time summary of findings, dispositions, exceptions, and follow-ups (R-REV-60). Q-70 carries its skeleton.
- **Nit.** An optional, labeled, non-blocking comment (Law 11). Q-59 and Q-60 carry the labeling discipline.
- **Object-level authorization.** Per-object permission checks enforced server-side -- the gap behind F-01 and half of the security answers.
- **Warn disposition.** See disposition; the phrase used at merge time.

Definitions are deliberately one line; the authoritative versions live in the catalog and the laws. Where a term in this FAQ and a rule text seem to differ, the rule wins and the FAQ gets corrected -- the same subordination rule the findings library states in its maintenance notes.

## 21. Reading this FAQ before your first review

For a reviewer with a live queue and no time for the whole file: this closing walkthrough is the twenty-minute path through the FAQ that produces a real review. It assumes the main skill page is already read; if it is not, that is step zero and takes ten minutes.

1. **Before opening the diff (Q-01, Q-07).** Read the two answers and adopt the two artifacts: the five-minute preparation pass and the coverage statement. Everything else in review sits on those two.
2. **While reading (Q-57, Q-65).** Adopt the four-field comment shape and the verified-in-one-open test. Write your first finding in the contract format even if you are unsure of the severity -- the format clarifies the severity by itself.
3. **Before posting (Q-66, Q-59).** Run the two tone filters and label the optional comments. This is where most first reviews go wrong; it takes two minutes.
4. **The severity question (catalog section 2, then Q-75).** You will mislabel something; everyone does. The assignment tests plus the dispute resolution are the recovery, and knowing the recovery exists is what makes posting a confident label safe.
5. **At close (Q-68, Q-69, Q-70).** The decision rule for approve-versus-request-changes, the disposition roll-up, and the record. Review is a correspondence, not a monologue -- the closing artifacts are what the correspondence leaves behind.
6. **When it goes sideways (section 10).** Skim the troubleshooting index. You will not remember the answers; remember that they exist and that the situation index in section 11 routes to them.

The walkthrough's premise is the skill's premise in miniature: reviews are made of a few load-bearing artifacts -- coverage, findings, dispositions, records -- and a tone that keeps them alive. The FAQ's eighty-four answers all decorate those artifacts; the walkthrough builds them once, and the rest of the file is there for the second review and every one after it.

## 22. Fifteen questions to audit your last review

Use this section as a five-minute retrospective on any review you just finished. Each question maps back to the answer that carries its fix, so a "no" comes with its remedy attached. Teams that run this audit on one review per week converge on the format faster than any training session would get them there.

```text
Preparation:
 1. Could you state the change's outcome in one sentence
    before reading the diff?                        (Q-01)
 2. Did your coverage statement come first, before any
    finding?                                        (Q-07)
 3. Did you name the risk checks you would run before
    reading a hunk?                                 (Q-04)

Findings:
 4. Does every finding open to its line from the Where
    field alone?                                    (Q-65)
 5. Does every BLOCK and WARN carry evidence in the Why,
    not just a conclusion?                          (Q-57)
 6. Does every Fix name a direction and its cost, and
    could the author choose between two directions? (Q-57)
 7. Are optional comments labeled as nits, batched, and
    capped?                                         (Q-59, Q-60)
 8. Did any severity travel on mood words rather than
    the assignment tests?                           (Q-58, Q-66)

The other side:
 9. Did you ask questions with work shown where you
    genuinely lacked context?                       (Q-61)
10. Did the thread produce any reasoned praise with a
    transferable reason?                            (Q-62)
11. If a disagreement happened, did it end in evidence,
    a decision, or an escalation of method -- not in
    volume?                                         (Q-75, Q-81)

The close:
12. Does every WARN have one of the three dispositions,
    with names attached?                            (Q-69)
13. Are all promises in the thread tickets with owners
    and dates?                                      (Q-14, Q-70)
14. Did the approval note restate what it signs?      (Q-68)
15. Did you state the delta you re-reviewed on every
    revision after the first?                       (Q-71, Q-82)
```

Scoring guidance: fifteen yes answers is the format fully landed, and is rare in a first month. The diagnostic pattern matters more than the count -- three or more "no" answers in the same block (preparation, findings, the other side, the close) point at one habit to fix next week, which is the fastest way review quality actually improves: one block at a time, with the audit as the feedback loop and this FAQ as the remedy reference.

Two audit habits worth stealing. First, audit someone else's review occasionally (with their consent) -- the questions read differently against a thread you were not inside, and the calibration disagreements that surface are the drills in disguise. Second, when a "no" repeats across three audits, stop auditing and change the system: that repetition is a process norm, not a personal habit, and the fix belongs in the team's PR template or the review checklist, not in your memory.

## 23. Appendix: the severity decision card

One page for the desk: the assignment tests, the label meanings, and the default calls, in the order a reviewer reaches for them mid-thread. The authoritative text is the catalog's section 2; this card is the carry-around version.

**The three tests, in order:**

```text
1. Merge test:  merged unresolved, is the defect live in
                production or in the codebase's contracts?
                YES -> BLOCK.
2. Signature test: would you accept the risk in writing,
                your name on it, in the postmortem?
                NO  -> BLOCK or WARN (never NOTE).
3. Action test: does the author need to do anything?
                NO  -> NOTE (and it needs the Nit
                framing or informational intent).
```

**What each label commits:**

```text
BLOCK  -> merge stops until resolved. Names the rule or
          standard violated, shows evidence, never expresses
          displeasure. Approving with an open BLOCK is the
          discipline leak (Q-68).
WARN   -> real risk; merge may proceed ONLY with a recorded
          disposition: fixed, accepted in writing by the
          risk owner, or ticketed with owner and date
          (R-REV-58). Silence is not a disposition.
NOTE   -> no action required: nits (labeled, batched),
          references, context, praise with a reason. A BLOCK
          disguised as a NOTE is the most expensive mislabel
          in review.
```

**Default calls when evidence is thin** (full table in the findings library's section 39):

```text
Security/isolation gaps ............ BLOCK (soften only with
                                     a produced, owned control)
Data loss or lying state markers ... BLOCK
Injection/encoding bypasses ....... BLOCK (never soften)
Missing accessible names ........... BLOCK (never soften)
Destructive defaults-on at merge ... BLOCK
Bounded perf regression, measured .. WARN + disposition
Unbounded contracts, growing data .. WARN + ticket; BLOCK
                                     if public or rendered whole
Missing regression test on a fix ... BLOCK
Missing test, cold error path ...... WARN + ticketed test
Error bodies leaking internals ..... WARN (BLOCK unauth + public)
Style a machine can fix ............ NOTE or silence
```

**The tie-breakers:**

```text
- Evidence beats seniority; the second reviewer (Law 15)
  beats the loudest voice.
- When both readings survive the tests, pick the one whose
  mistake is cheaper: a downgrade is cheaper than an
  incident, and an unnecessary BLOCK is cheaper than a
  missed one -- except in reputation, which the evidence
  field repairs.
- Write the deciding sentence into the thread. The verdict
  is for this PR; the sentence is for the next reviewer.
```

The card's last line is the finding contract's last line too: severities are labels attached to locations and evidence, never to moods. When the card and a live thread disagree, re-run the tests slowly; when the card and the catalog disagree, the catalog wins -- and the card gets fixed in the same change.

## 24. Where this FAQ ends

Eighty-four answers, ten patterns, one audit. The file's job is the one the main skill page describes from the other side: reviews that are specific, kind, and focused on risk, with blocking issues separated from suggestions and approvals that reflect code health. Every answer here is one of those sentences made operational for a situation that actually happens -- including the ones that break the normal process, which is what the troubleshooting section is for.

The boundaries hold one last time. The workflow belongs to the main page; the rules and the finding contract belong to the catalog; the principles belong to the laws; the worked defects belong to the findings library; the user-side states belong to the scenario volumes; the critique questions belong to the prompt library. This FAQ owns the situations: what to do when the author disagrees, when the PR is huge, when the code is AI-generated, when the hotfix is urgent, when the reviewer is you. If you arrived here from one of those moments, the answer you needed is above; if you are reading the file straight through, the layering note in section 13 gives you the map, and the walkthrough in section 21 gives you the start.
