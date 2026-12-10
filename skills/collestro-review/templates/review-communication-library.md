# Review Communication Library

Sixty phrase entries for the situations reviewers actually face: the block that must land, the security finding that must convince, the pushback that must be answered without being won. Every entry carries a weak phrasing and a strong phrasing for the same moment, so the difference in outcome is visible in one read.

## Table of contents

- [1. Introduction: the tone contract](#1-introduction-the-tone-contract)
- [2. How to use this library](#2-how-to-use-this-library)
- [3. Blocking findings (P-01 to P-05)](#3-blocking-findings-p-01-to-p-05)
- [4. Security findings (P-06 to P-10)](#4-security-findings-p-06-to-p-10)
- [5. Performance findings (P-11 to P-14)](#5-performance-findings-p-11-to-p-14)
- [6. Accessibility findings (P-15 to P-18)](#6-accessibility-findings-p-15-to-p-18)
- [7. Design disagreements (P-19 to P-23)](#7-design-disagreements-p-19-to-p-23)
- [8. Nitpicks and style notes (P-24 to P-27)](#8-nitpicks-and-style-notes-p-24-to-p-27)
- [9. Praise and reinforcement (P-28 to P-31)](#9-praise-and-reinforcement-p-28-to-p-31)
- [10. Uncertain findings (P-32 to P-35)](#10-uncertain-findings-p-32-to-p-35)
- [11. Asking questions instead of asserting (P-36 to P-38)](#11-asking-questions-instead-of-asserting-p-36-to-p-38)
- [12. Disagreeing with author pushback (P-39 to P-43)](#12-disagreeing-with-author-pushback-p-39-to-p-43)
- [13. Requesting a second reviewer (P-44 to P-46)](#13-requesting-a-second-reviewer-p-44-to-p-46)
- [14. Escalation to a maintainer (P-47 to P-49)](#14-escalation-to-a-maintainer-p-47-to-p-49)
- [15. Reviewing AI-generated code (P-50 to P-53)](#15-reviewing-ai-generated-code-p-50-to-p-53)
- [16. Reviewing your own PR (P-54 to P-57)](#16-reviewing-your-own-pr-p-54-to-p-57)
- [17. Deferring to follow-up tickets (P-58 to P-60)](#17-deferring-to-follow-up-tickets-p-58-to-p-60)
- [18. The anti-pattern phrase gallery](#18-the-anti-pattern-phrase-gallery)
- [19. Cross-references to the rest of the skill](#19-cross-references-to-the-rest-of-the-skill)
- [20. Maintenance notes](#20-maintenance-notes)

Phrase index by situation:

Blocking: [P-01](#p-01-the-verdict-first-block) | [P-02](#p-02-blocking-with-a-reproduction-attached) | [P-03](#p-03-blocking-on-an-untested-failure-path) | [P-04](#p-04-blocking-outside-your-deepest-expertise) | [P-05](#p-05-blocking-late-on-a-review-already-in-motion)

Security: [P-06](#p-06-naming-an-injection-risk-precisely) | [P-07](#p-07-authorization-gap-beyond-the-login-check) | [P-08](#p-08-secret-exposure-in-the-diff) | [P-09](#p-09-security-finding-you-cannot-fully-verify) | [P-10](#p-10-defending-a-theoretical-seeming-security-block)

Performance: [P-11](#p-11-n-plus-one-finding-with-an-estimate) | [P-12](#p-12-asking-for-a-measurement-without-pedantry) | [P-13](#p-13-hot-path-change-with-no-benchmark) | [P-14](#p-14-unbounded-growth-finding)

Accessibility: [P-15](#p-15-missing-label-from-a-non-specialist) | [P-16](#p-16-focus-management-finding) | [P-17](#p-17-color-only-signal-finding) | [P-18](#p-18-when-the-fix-belongs-to-the-design-not-the-code)

Design: [P-19](#p-19-disagreeing-with-an-abstraction-choice) | [P-20](#p-20-disagreeing-with-an-api-shape) | [P-21](#p-21-pushing-back-on-scope-riding-inside-the-pr) | [P-22](#p-22-disagreeing-with-a-decision-made-before-the-pr) | [P-23](#p-23-when-the-authors-design-is-better-than-yours)

Nitpicks: [P-24](#p-24-labeling-a-nit) | [P-25](#p-25-batching-nits-into-one-comment) | [P-26](#p-26-deciding-a-nit-is-not-worth-raising) | [P-27](#p-27-a-nit-that-is-actually-an-enforced-convention)

Praise: [P-28](#p-28-praising-a-change-with-a-reason) | [P-29](#p-29-praising-a-test-that-will-outlive-the-thread) | [P-30](#p-30-praising-the-description-not-just-the-diff) | [P-31](#p-31-praising-visible-growth-without-condescension)

Uncertain: [P-32](#p-32-flagging-a-suspicion-you-could-not-confirm) | [P-33](#p-33-uncertainty-about-concurrency-code) | [P-34](#p-34-saying-you-might-be-wrong-honestly) | [P-35](#p-35-handing-your-uncertainty-to-a-better-placed-reviewer)

Questions: [P-36](#p-36-a-question-that-is-really-a-finding) | [P-37](#p-37-a-genuine-why-question-about-history) | [P-38](#p-38-asking-for-the-context-the-description-omitted)

Pushback: [P-39](#p-39-answering-the-fix-it-later-pushback) | [P-40](#p-40-answering-a-severity-dispute) | [P-41](#p-41-conceding-when-the-authors-evidence-is-better) | [P-42](#p-42-answering-the-framework-handles-it-claim) | [P-43](#p-43-breaking-a-stalled-pushback-loop)

Second reviewer: [P-44](#p-44-requesting-a-domain-second-reviewer) | [P-45](#p-45-recusing-yourself-from-a-review-you-started) | [P-46](#p-46-requesting-a-tiebreaker-after-deadlock)

Escalation: [P-47](#p-47-escalating-a-stalled-security-block) | [P-48](#p-48-escalating-merge-pressure-process-violations) | [P-49](#p-49-escalating-without-making-it-personal)

AI code: [P-50](#p-50-asking-for-an-authorship-attestation) | [P-51](#p-51-flagging-plausible-but-wrong-generated-code) | [P-52](#p-52-flagging-generated-tests-that-assert-nothing) | [P-53](#p-53-flagging-generated-code-the-author-cannot-explain)

Own PR: [P-54](#p-54-writing-the-pre-review-self-check) | [P-55](#p-55-declaring-your-known-weak-spots-to-the-reviewer) | [P-56](#p-56-receiving-a-hard-finding-on-your-own-code) | [P-57](#p-57-dispositioning-your-own-deferred-work-in-the-record)

Follow-up: [P-58](#p-58-writing-the-deferral-that-closes-a-thread) | [P-59](#p-59-refusing-a-deferral-that-strands-risk) | [P-60](#p-60-converting-a-finding-into-a-ticketed-commitment)

## 1. Introduction: the tone contract

A phrase library is not a script book. It is a set of worked openings for the moments where review language decides the outcome: whether a block lands as information or as an attack, whether a design disagreement becomes a decision or a stalemate, whether praise teaches or merely decorates. The sixty entries below cover the situations the rest of this skill assumes but does not phrase: the actual sentences.

The contract every entry follows is **specific and kind**, and the two halves are load-bearing separately:

- Specific means the comment names code, evidence, and a decision. A reader can locate the line, check the claim, and act without asking a follow-up. Specificity is respect for the author's time.
- Kind means the comment spends the author's attention on the fix rather than on defending themselves. The code is the subject; the author is a colleague solving a problem with you. Kindness is respect for the author.
- Either half alone fails in a characteristic way. Specific but unkind produces findings that are technically correct and emotionally unactionable: authors comply slowly, route around the reviewer, and hide the next mistake. Kind but vague produces warmth with no content: "maybe consider a test here somewhere?" is a nice-sounding round trip.
- The contract is enforced by structure, not by sentiment. Every strong phrasing in this file names a location, an observation, and a path forward. That structure is what makes kindness cheap.

This file does not duplicate the rest of the skill, and the seams are worth stating. The rule catalog (`../rules/review-rule-catalog.md`) defines what a finding must contain and how severities are tested; this file phrases the finding once the substance exists. Sections 16 and 17 of the FAQ (`../faq/review-faq.md`) keep a pocket bank of openings and eight weak-versus-strong pairs; those are compressed furniture, while the entries here are full situations with edge notes. The findings library (`../examples/review-findings-library.md`) shows whole findings against whole diffs; this file shows the sentences around findings, including the ones that are not findings at all -- praise, questions, recusals, deferrals.

One rule runs through every entry: severity labels are fixed by the catalog's tests (merge, signature, action), and phrasing never moves them. A nit is a nit even when it is annoying; a BLOCK is a BLOCK even when the author is senior or the deadline is real. What this library changes is the wrapper -- evidence first, decision named, exit offered -- never the label.

The weak phrasings are not straw men. Each is a lightly disguised composite of sentences that appear in real threads, kept close enough to recognizable that you can catch yourself halfway into one. That is the point: weak phrasing is not a character flaw, it is the default output of a tired brain holding a finding it has not yet templated.

## 2. How to use this library

Each entry has the same six parts: the situation that calls for it, a weak phrasing as it actually appears in threads, a strong phrasing you can adapt, the mechanism that makes the strong version work, an edge note for the boundary cases, and links into the rest of the skill. Read the edge note before posting -- most bad outcomes in threads come from correct phrases applied past their boundary.

Adaptation rules, in order of importance:

- Replace the file names, IDs, and numbers with your own. The phrases are scaffolding; the evidence is the load.
- Never paste a strong phrasing over an evidence gap. The library cannot rescue a comment whose substance is missing; score the finding against the rubric in `../references/calibration-and-consistency.md` first.
- Shorten before sending. Every entry can lose a sentence and most can lose two. The strong phrasings are written complete so you can cut safely, not so you can paste blindly.
- Keep the labels. The severity prefix, the finding ID, and the disposition words are the contract; the prose around them is negotiable.

Selection is by situation section. When two entries seem to fit -- a block that is also a design disagreement, a question that is also a pushback answer -- take the one matching the severity you will post, and borrow the other's closing line.

This file is not severity definitions (catalog section 2), not review order (the workflows file), and not a question bank for UX laws (`critique-prompt-library.md`, in this same directory). When an entry and the catalog appear to disagree about substance, the catalog wins; this file decides only how the substance is said.

## 3. Blocking findings

A BLOCK says: merging tonight ships a defect we would urgently fix after it shipped, so the fix happens before merge instead. The label is credible only when the sentence around it is complete -- verdict, evidence, cost, fix, exit. The five entries here cover the shapes that keep it credible: verdict first, reproduction attached, the missing test named, confidence stated when the domain is not yours, and the late block handled without pretending the record is clean.

### P-01 The verdict-first block

**Situation.** You found a defect that fails the merge test and want to post it so the
author can triage the verdict, the evidence, and the path forward in one read.

Weak phrasing:

```text
I don't think this can be merged like this. There are some
serious problems with the ordering here, sorry!
```

Strong phrasing:

```text
[F-03] BLOCK -- enqueueBatch() does not bound the queue: a
10k-item upload retries forever and pins the worker. Merge
test fails: merging tonight ships the outage pattern from
INC-221. Change before merge: cap retries at five with
exponential backoff, add the test at batch_retry_test.py:88.
```

**Why it works.** The verdict leads, so the author triages before reading details. The
evidence names file and test, so the claim is checkable in one minute. The cost of
inaction is anchored to a named incident, and the fix is sized so the author can plan
the hour instead of bracing for a week.

**Edge note.** If you traced the code but could not run it, say so -- "trace only, not
executed" -- rather than implying a reproduction you do not have.

Related: [catalog](../rules/review-rule-catalog.md) section 12; [Law 6](../laws/review-laws.md); [FAQ](../faq/review-faq.md) Q-58.

### P-02 Blocking with a reproduction attached

**Situation.** You reproduced the defect locally or in staging, and the reproduction is
the fastest way to end any dispute about whether the problem is real.

Weak phrasing:

```text
This fails in staging sometimes, not sure why.
Can you look into it?
```

Strong phrasing:

```text
[F-07] BLOCK -- reproduced on staging: POST /v2/refunds with
amount=0.5 returns 200 and writes a refund row; expected 422.
Steps and the curl command are in this thread; seed fixture
fixture_refund_edge. Fix guidance: validate the amount in the
serializer, not the controller, so every entry point gets it.
```

**Why it works.** A reproduction converts opinion into fact, and the exact request saves
the author the hour they would spend rebuilding your scenario. Pointing at the layer for
the fix pre-empts the "where do you want this validated" loop.

**Edge note.** If the reproduction needs more than a handful of steps, link a document
instead of pasting the whole procedure into the thread.

Related: [findings library](../examples/review-findings-library.md) F-01; [FAQ](../faq/review-faq.md) Q-05.

### P-03 Blocking on an untested failure path

**Situation.** The change adds a path that can fail -- network error, timeout, partial
write -- and the diff contains no test for any of those outcomes.

Weak phrasing:

```text
Please add more tests for this.
```

Strong phrasing:

```text
BLOCK (tests) -- the new webhook path has three outcomes (200,
retryable 5xx, permanent 4xx) and the diff tests only the first.
On the permanent-4xx path the code still marks the delivery done,
which is a wrong behavior, not just a coverage gap. Must change
before merge: one test per outcome, plus a deliveredAt assertion
on the failure case.
```

**Why it works.** It names the untested outcomes concretely instead of demanding a quota,
and ties the block to a specific wrong behavior the missing test would catch. "More
tests" is a preference; "this failure path misbehaves untested" is a defect.

**Edge note.** If the path is genuinely untestable without new infrastructure, convert
the block to a WARN with a ticket that provisions the harness, and say you did that.

Related: [Law 8](../laws/review-laws.md); [catalog](../rules/review-rule-catalog.md) R-REV-43 to R-REV-45; [FAQ](../faq/review-faq.md) Q-55.

### P-04 Blocking outside your deepest expertise

**Situation.** You believe the change is wrong, but it sits in a domain where you are
competent rather than expert, and the block needs to survive that fact.

Weak phrasing:

```text
Not my area, but this looks really bad.
I would definitely get someone else to look.
```

Strong phrasing:

```text
BLOCK (conditional) -- from the diff alone, the cursor pagination
can skip rows when inserts land mid-scan. I am confident in the
read; I am not the owner of this module. Blocking pending
@devraj's confirmation -- if the ordering guarantee already
covers this, I withdraw and the evidence stays on record.
```

**Why it works.** It states the evidence, states the confidence limit, and names the
person whose confirmation settles it. Neither hides the block behind humility nor
overclaims authority the reviewer does not have.

**Edge note.** If no domain owner responds within the review SLA, escalate rather than
silently dropping your own block; a withdrawn block with no recorded reason is drift.

Related: [Law 15](../laws/review-laws.md); [FAQ](../faq/review-faq.md) Q-81; [calibration](../references/calibration-and-consistency.md) section 8.

### P-05 Blocking late on a review already in motion

**Situation.** You approved earlier, or the review is long-running, and you have now
noticed a blocking defect. The record must change without confusion.

Weak phrasing:

```text
Wait, actually one more thing... never mind,
I'll just note it here quickly.
```

Strong phrasing:

```text
Update: withdrawing my approval. [F-09] BLOCK -- while tracing
the flake fix I found the lock is taken per-process, so the fix
holds only for single-instance deploys and we run three. The
late catch is on me: I should have checked deploy topology
before approving. Fix is one clause on the lock scope; new
verdict after the fix lands.
```

**Why it works.** The verdict change is announced first, the block arrives in the full
contract format, and owning the late catch buys credibility instead of spending it. The
last line names the path back to approval so the author can plan.

**Edge note.** If other approvals exist, ask the author whether to merge-and-follow or
hold; do not silently assume your late block overrides everyone else's.

Related: [Law 10](../laws/review-laws.md) and [Law 12](../laws/review-laws.md); [FAQ](../faq/review-faq.md) Q-83.

## 4. Security findings

Security phrasing carries a double duty: the finding must convince a reader who cannot see the attack, and it must never inflate a style preference into a threat. These entries name source, sink, and fix; delegate verification honestly; and hold the line when the author calls the risk theoretical.

### P-06 Naming an injection risk precisely

**Situation.** Input from an external surface reaches a query, template, or command
without parameterization or escaping, and you can point at both ends of the flow.

Weak phrasing:

```text
This is a security hole. Sanitize the input!!
```

Strong phrasing:

```text
[F-12] BLOCK -- the search field from the public form reaches
raw_query() at api/search.py:61 unescaped; a value of
' OR 1=1 -- returns all rows (verified on staging). Fix: pass
through the parameterized search_query() helper the admin path
already uses, and add a round-trip test with that payload.
```

**Why it works.** Source, sink, line, verified payload, and the existing safe path are
all named. The author fixes in minutes, and the thread records proof that survives the
author's next question ("which field exactly?").

**Edge note.** If you cannot verify the payload safely, say the payload is theoretical
and name what would confirm it. The block can stand on the unescaped flow alone.

Related: [catalog](../rules/review-rule-catalog.md) R-REV-23 to R-REV-26; [findings library](../examples/review-findings-library.md) F-07.

### P-07 Authorization gap beyond the login check

**Situation.** The endpoint authenticates the user but does not authorize per object, so
any logged-in account can reach another tenant's data by editing an identifier.

Weak phrasing:

```text
Shouldn't we check permissions here or something?
```

Strong phrasing:

```text
[F-01] BLOCK -- GET /invoices/:id loads by ID with no org
scope. The session carries org_id and the list endpoint already
scopes by it, so a user from tenant A can read tenant B's
invoice by changing the URL. Fix: reuse scope_to_session_org()
and add the cross-tenant 404 test the list endpoint has.
```

**Why it works.** Contrasting with the correct pattern already in the codebase makes the
fix obvious and pre-empts the "but it works for my account" reply. The attack is stated
in one sentence a non-specialist can follow.

**Edge note.** Internal-only tools reduce exposure, not the rule. Accepting an internal
risk window is a written charter exception, not an omitted check.

Related: [findings library](../examples/review-findings-library.md) F-01; [catalog](../rules/review-rule-catalog.md) R-REV-24.

### P-08 Secret exposure in the diff

**Situation.** A credential, token, or connection string appears in the diff -- in
config, fixtures, tests, or comments -- and the merge would publish it.

Weak phrasing:

```text
There's a key in this file?? Please remove ASAP.
```

Strong phrasing:

```text
BLOCK (security) -- deploy/config.yaml line 34 contains what
looks like a live AWS secret key. Before merge: move it to the
secret-manager reference the deploy script already supports,
then rotate the key -- removal from the diff does not undo the
exposure once pushed. Reply here once rotation is done so the
record shows both steps completed.
```

**Why it works.** The rotation instruction is included because deleting the line does not
unleak anything. The ask is sequenced -- remove, rotate, confirm -- so nothing is left
half-done, and the record ends up showing completion.

**Edge note.** If the key is verifiably a dummy test value, downgrade to NOTE and fix
the scanner rule so it stops crying wolf on every diff.

Related: [FAQ](../faq/review-faq.md) Q-30; [catalog](../rules/review-rule-catalog.md) R-REV-25.

### P-09 Security finding you cannot fully verify

**Situation.** You see a suspicious flow but lack the access or runtime to prove
exploitability yourself, and the finding must not wait on your own sandbox.

Weak phrasing:

```text
This might be exploitable somehow.
Better safe than sorry!
```

Strong phrasing:

```text
[F-05] BLOCK (pending verification) -- the upload path passes a
client-supplied filename into the archive extractor; the
standard failure mode is tar-slip via paths like
../../etc/cron.d/job. I cannot execute the exploit from here.
Must change before merge: normalize against the storage root and
pin the extraction directory. @security-oncall can confirm the
mechanism in ten minutes.
```

**Why it works.** The mechanism is named with its canonical failure class, verification
is delegated to a concrete owner with a time estimate, and the block does not depend on
the reviewer's own exploit succeeding.

**Edge note.** If the security owner rules the flow safe, record that ruling in the
thread and convert the block to NOTE with the ruling linked. Never let it lapse silently.

Related: [FAQ](../faq/review-faq.md) Q-34; [calibration](../references/calibration-and-consistency.md) section 7.

### P-10 Defending a theoretical-seeming security block

**Situation.** The author argues nobody would send that payload in practice, and you
must hold the line without becoming the obstacle in the story.

Weak phrasing:

```text
I'm the reviewer and I say this blocks, so change it.
```

Strong phrasing:

```text
I hear that the payload looks contrived. The block is not about
this payload: the flow accepts untrusted bytes into a trust
boundary, and this class of bug historically reappears when a
fuzzing report lands six months later (see INC-178). The fix is
one line and the test is three. What I need for approval is the
residual risk written down -- that is the decision, not obedience.
```

**Why it works.** The argument moves from the specific payload to the defect class and
its history, quantifies how cheap the fix is against the risk, and closes by naming the
actual approval condition -- a written residual risk -- instead of demanding compliance.

**Edge note.** If a written exception is legitimate under the team charter, accept it
and approve. A block that survives an accepted exception is process, not security.

Related: [Law 14](../laws/review-laws.md); [calibration](../references/calibration-and-consistency.md) section 6; [FAQ](../faq/review-faq.md) Q-75.

## 5. Performance findings

Performance phrasing fails in two directions: unquantified doom ("this will not scale") and pedantic measurement demands that turn every thread into an argument about methodology. These entries derive a number from the diff where possible, ask for exactly one measurement where not, and always name the exit that closes the thread.

### P-11 N-plus-one finding with an estimate

**Situation.** A new relation access inside a loop will fire one query per item, and
the page size is already known in the code.

Weak phrasing:

```text
This will be slow for big datasets.
You should use eager loading here.
```

Strong phrasing:

```text
WARN -- order.items is accessed per row of the rendered invoice
list; page size 50 means 51 queries per request. Staging p95 on
the old code was 38 ms, and the eager-load pattern in
Invoice#with_items exists -- it is one line here. If the per-row
access is intentional (streaming), reply with the count and I
close this as resolved-by-evidence.
```

**Why it works.** The number is derived from the diff and the existing page size, the
existing helper makes the fix cheaper than the argument, and the exit clause rewards
measurement over debate.

**Edge note.** Small internal lists on a cold path may make this a NOTE. State which
bound you applied so the author can appeal to the same bound with data.

Related: [findings library](../examples/review-findings-library.md) F-02; [FAQ](../faq/review-faq.md) Q-36 and Q-37.

### P-12 Asking for a measurement without pedantry

**Situation.** You suspect a performance regression, but the honest state of the
evidence is "we do not know yet" -- and the thread needs one number, not a methodology
seminar.

Weak phrasing:

```text
I'm not merging this until someone proves it's not slow.
```

Strong phrasing:

```text
WARN (pending measurement) -- this moves the dedup step into the
request path, which is where our last two regressions started.
One number settles it: staging p95 on the 10k-row report, before
and after. If it is within noise I mark this resolved-by-
evidence; if it moves, we decide together whether the cap or the
cache answers it.
```

**Why it works.** The suspicion's source is named (incident history), the measurement is
singular with environment and dataset, and the outcome is pre-committed in both
directions. The author knows exactly how to end the thread.

**Edge note.** If no staging benchmark exists, the ask becomes a ticket with the number
attached. A measurement that cannot be repeated is an anecdote, not a benchmark.

Related: [FAQ](../faq/review-faq.md) Q-38; [workflows](../workflows/review-workflows.md) section 6.

### P-13 Hot-path change with no benchmark

**Situation.** The diff touches a hot path and the description claims "no performance
impact" without evidence. You need the claim to become a measurement or a ticket.

Weak phrasing:

```text
Where is the benchmark? Can't approve without proof.
```

Strong phrasing:

```text
The logic itself is correct -- this comment is about the evidence
claim. "No perf impact" on a hot path needs one line of support
per workflow 5: before/after p95 for the endpoint, even a single
honest staging run. If a benchmark is genuinely impractical, say
so and we ticket a load-test task and approve with that WARN on
record.
```

**Why it works.** It separates the logic verdict from the evidence ask, and offers the
legitimate escape hatch -- a ticketed benchmark -- so honesty stays cheaper than a
fabricated or hand-waved claim.

**Edge note.** Micro-benchmarks on cold caches and toy datasets do not count. Name the
dataset size you expect in the ask so the evidence cannot dodge it.

Related: [workflows](../workflows/review-workflows.md) section 6; [Law 9](../laws/review-laws.md); [FAQ](../faq/review-faq.md) Q-35.

### P-14 Unbounded growth finding

**Situation.** New code accumulates state -- a list, a cache, a log table -- with no
bound or eviction, and the growth rate can be projected from existing telemetry.

Weak phrasing:

```text
Memory leak probably? Just add a limit somewhere.
```

Strong phrasing:

```text
WARN -- pending_events accumulates per failed dispatch and
nothing prunes it: at the current failure rate (about 1k/day per
the dashboard) the table holds 30M rows within a month, and
load_pending() reads it whole on boot. Two acceptable fixes:
prune on successful dispatch, or bound with the ring-buffer
pattern in dispatch.py:140. Which fits the delivery guarantees?
```

**Why it works.** The growth rate is projected from telemetry the team already trusts,
the blast radius is named (the boot read), and two fixes are offered with a real
trade-off question. The author decides, informed.

**Edge note.** One-off scripts and tests may legitimately accumulate. Scope the finding
to the production path and say explicitly that the script case is fine.

Related: [findings library](../examples/review-findings-library.md) F-03; [catalog](../rules/review-rule-catalog.md) R-REV-31 to R-REV-34.

## 6. Accessibility findings

Accessibility phrasing has a calibration problem: reviewers who are not specialists either stay silent and miss real barriers, or overclaim and burn credibility. These entries state the observable defect and its user-visible effect, point at the codebase's existing fix, and hand uncertain calls to the owner who owns them.

### P-15 Missing label from a non-specialist

**Situation.** You are not an accessibility specialist, but the diff ships a control
with no accessible name and the gap is visible in the markup alone.

Weak phrasing:

```text
Not sure, but screen readers might struggle
with this button?
```

Strong phrasing:

```text
WARN (a11y, non-specialist read) -- the icon-only submit button
has no accessible name: <button class="icon-save"> with no
aria-label and no text. Effect: a screen reader announces it as
"button" with no purpose. Standard fix in this codebase: the
ariaLabel() helper used at SearchBar.tsx:33.
@a11y-owner, correct me if the pattern differs here.
```

**Why it works.** The observable (no accessible name), the effect (announced as
nothing), and the codebase's existing fix are all stated. The non-specialist flag plus
the owner ping keeps confidence calibrated instead of performed.

**Edge note.** If the control is intentionally invisible but focusable, the fix is
aria-hidden plus a real label elsewhere -- a decision that belongs to the owner, not the
thread.

Related: [FAQ](../faq/review-faq.md) Q-44 and Q-48; [findings library](../examples/review-findings-library.md) F-13.

### P-16 Focus management finding

**Situation.** A modal or drawer opens without moving focus or trapping it, and closing
does not restore focus to where the keyboard user started.

Weak phrasing:

```text
The modal focus stuff is a bit off,
can you improve it?
```

Strong phrasing:

```text
WARN (a11y) -- the drawer takes no focus on open and returns none
on close: keyboard users stay on the trigger while the drawer
renders ahead of them, and after Escape, focus falls to body.
The useModalFocus() hook does all three steps (trap, initial
focus, restore) in five lines, and SettingsDrawer already uses
it. Want me to link the hook docs here?
```

**Why it works.** The failure is described as a walk-through a keyboard user would
experience, then the existing hook makes the fix cheaper than the debate. The closing
offer is help, not homework.

**Edge note.** Focus traps are wrong for non-modal overlays. Name the modality
assumption ("this is a modal, so"); if it is not a modal, the finding changes shape.

Related: [FAQ](../faq/review-faq.md) Q-46; [catalog](../rules/review-rule-catalog.md) R-REV-40 and R-REV-41.

### P-17 Color-only signal finding

**Situation.** State -- error, success, warning -- is communicated by color alone in a
new component, and the design system already ships a component that carries both.

Weak phrasing:

```text
Red-green colorblind users exist.
Add icons or something.
```

Strong phrasing:

```text
WARN (a11y) -- the new status chip encodes passed/failed by color
alone (green/red fill). The WCAG 1.4.1 rule we follow means shape
or text must carry the state too; the design system's StatusChip
variant already has icon and text slots, so the fix is to use it,
not to invent one. Separately, contrast on the new red is 2.9:1
against the card background -- below the 4.5:1 floor for text.
```

**Why it works.** It cites the specific rule the team follows, points at the existing
component, and adds a measurable contrast number. Every claim is checkable, so the
thread cannot decay into taste.

**Edge note.** Decorative color with no state meaning is exempt. Verify the claim before
posting -- a contrast complaint about decoration is how a11y reviewers lose credibility.

Related: [catalog](../rules/review-rule-catalog.md) R-REV-42; [design scenarios part-02](../examples/design-review-scenarios-part-02.md).

### P-18 When the fix belongs to the design, not the code

**Situation.** The accessibility defect is baked into the design the author received,
and blocking the author's PR would punish the wrong person.

Weak phrasing:

```text
This whole screen has accessibility problems.
Fix before merge.
```

Strong phrasing:

```text
The code implements the design correctly; the blocker lives in
the design. Two concrete items, moved to the design ticket, not
this PR: (1) the delete confirmation is color-only; (2) the
inline error replaces the field instead of annotating it, so
focus context is lost. Marking this PR WARN-with-ticket. The
author is not the address for this one.
```

**Why it works.** Moving the finding to the owner who can act is fairness in practice:
the reviewer files the ticket rather than instructing the author to fix something they
cannot change without a design decision.

**Edge note.** If the code deviates from an accessible design, this pattern does not
apply -- the code-level block stands on its own terms.

Related: [workflows](../workflows/review-workflows.md) section 7; [FAQ](../faq/review-faq.md) Q-12.

## 7. Design disagreements

Design disagreement is where review phrasing earns or loses trust, because nothing here is provable in a test run. These entries state the principle, offer the concrete alternative, price the reversal, and leave a genuine exit for the possibility that the author knows something you do not.

### P-19 Disagreeing with an abstraction choice

**Situation.** The author introduced an abstraction you believe is premature, and the
thread needs a position, not a shrug with "keep it simple".

Weak phrasing:

```text
This abstraction feels overengineered.
Keep it simple please.
```

Strong phrasing:

```text
Design question (non-blocking until we talk): the
PaymentStrategy interface has one implementation and the second
one is hypothetical. My rule of thumb from Law 3 is two real call
sites before an interface. Alternative: inline the branch with a
comment naming the second variant -- extraction is a 20-line diff
when the second provider actually lands. What does your second
implementation look like from where you sit?
```

**Why it works.** It states the principle, the concrete alternative, and the low
reversal cost, then asks a real question. The author may know the second provider is
already contracted, which would flip the verdict -- the question leaves room for that.

**Edge note.** If the author shows the second implementation is weeks away and the seam
prevents a risky refactor, withdraw. Speculative symmetry cuts both ways.

Related: [Law 3](../laws/review-laws.md); [FAQ](../faq/review-faq.md) Q-10 and Q-14.

### P-20 Disagreeing with an API shape

**Situation.** The new endpoint or payload shape will be expensive to change once
clients depend on it, and the window to fix the contract is this review.

Weak phrasing:

```text
I would have made this take a list instead.
Just my two cents.
```

Strong phrasing:

```text
BLOCK (contract) -- POST /batch accepts one ID today; the mobile
team's next milestone sends five. Changing the payload after
clients ship is the expensive direction, so the decision belongs
in this review. Proposals: (a) accept the array now and treat
length-1 as the current case, or (b) ship as-is with the v2
contract ticket linked here. I need one of the two before
approval -- silence is not one of them.
```

**Why it works.** Irreversibility is named as the reason the block exists, two concrete
options are priced, and the closure condition is explicit. The author cannot resolve
this by arguing; only by choosing.

**Edge note.** If the author proves no second client exists or the API is versioned
away, option (b) becomes cheap and the block dissolves. Ask for that proof; do not
assume it.

Related: [catalog](../rules/review-rule-catalog.md) R-REV-13; [FAQ](../faq/review-faq.md) Q-13 and Q-16.

### P-21 Pushing back on scope riding inside the PR

**Situation.** An unrelated fix or refactor rides along in the diff, and you want the
history clean without punishing the work itself.

Weak phrasing:

```text
This PR is doing too much.
Can you split it up?
```

Strong phrasing:

```text
Split request (process, not quality): the flag-flip commit is
unrelated to the pagination fix, and one of them will want a
selective revert someday -- that is the whole reason. Land the
pagination fix as-is; it is good. Move the flag flip to its own
PR tonight and I will review it in minutes. Nothing here needs
rewriting; this is about the shape of the history.
```

**Why it works.** It praises the content, isolates the process reason (revert
granularity), and makes the split cheap -- a move, not a rewrite. The reviewer's
committed fast review removes the cost objection.

**Edge note.** A two-line drive-by fix that repairs a failing test may be worth
keeping. Judge by revert risk, not by line count; splitting has its own cost.

Related: [Law 2](../laws/review-laws.md); [workflows](../workflows/review-workflows.md) section 2; [FAQ](../faq/review-faq.md) Q-16.

### P-22 Disagreeing with a decision made before the PR

**Situation.** The PR faithfully implements an earlier decision you now believe is
wrong, and the disagreement must not hijack the implementation review.

Weak phrasing:

```text
This whole approach is wrong.
Why did we decide this?
```

Strong phrasing:

```text
Context check before I review in depth: this implements the
February ADR-19 queue choice. I believe ADR-19 got the
durability trade-off backwards -- losing three seconds of
accepted writes matters more to billing than the throughput we
gained. That is an architecture conversation, not a PR comment,
so I am raising it at Thursday's design review. Meanwhile I am
reviewing this change against ADR-19 as written; if the ADR
changes, this PR probably simplifies.
```

**Why it works.** It separates the decision from its implementation, routes the
disagreement to the venue that owns decisions, and reviews the code fairly in the
meantime. The author is never asked to defend an architecture inside a diff thread.

**Edge note.** If the decision is actively harmful and the PR ships it to production
next week, this becomes an escalation (section 14), not a meeting agenda item.

Related: [FAQ](../faq/review-faq.md) Q-63; [calibration](../references/calibration-and-consistency.md) section 8.

### P-23 When the author's design is better than yours

**Situation.** You proposed an alternative in review, the author answered with evidence,
and the concession needs to be as public as the challenge was.

Weak phrasing:

```text
Fine, we can do it your way I guess.
```

Strong phrasing:

```text
Conceded, with reasons on record: your staging numbers show the
write-behind cache holds p95 under the SLO at 3x current peak,
and my invalidation concern does not apply because the tenant
key changes on every write. That is exactly the evidence I asked
for. Keeping your design, and deleting my suggestion so nobody
resurrects it from the thread later.
```

**Why it works.** Naming the evidence that changed the verdict makes the concession read
as calibration, not surrender. Removing the dead alternative cleans the record for the
next reader.

**Edge note.** If you concede on partial evidence, say which part remains open and
ticket it. Concessions that outrun the evidence create the next dispute.

Related: [FAQ](../faq/review-faq.md) Q-41; [calibration](../references/calibration-and-consistency.md) section 3.

## 8. Nitpicks and style notes

Nitpicks are the review language where most noise is manufactured: unlabeled taste reads as a demand, five scattered one-liners read as an audit, and silence about machine-owned style is missed as an option. These entries cover the label, the batch, the decision not to comment, and the nit that is secretly a rule.

### P-24 Labeling a nit

**Situation.** You have a preference-level point you want the author to see, but not to
fight about, and the label has to carry that whole message.

Weak phrasing:

```text
Also, I hate the name getRows here, we don't
use the get prefix in this codebase.
```

Strong phrasing:

```text
Nit (no action needed): getRows() versus the fetchRows() used in
the sibling module. Consistency wins if the rename is cheap,
ignore it if it is not. This is taste, not a rule -- the linter
does not care and neither do I.
```

**Why it works.** The label is explicit, the cost of ignoring is stated as zero, and the
reason (consistency with the sibling module) is named so the author can evaluate the
claim instead of merely complying with it.

**Edge note.** More than three nits stops being nits and becomes a style conversation.
Batch them (P-25) or open the style-guide issue where the pattern belongs.

Related: [Law 11](../laws/review-laws.md); [FAQ](../faq/review-faq.md) Q-59.

### P-25 Batching nits into one comment

**Situation.** Several small points are scattered across the diff, and five separate
notifications would turn a good review into an audit.

Weak phrasing:

```text
(Five separate one-line comments: rename this, extra blank
line, stale comment, magic number, docstring typo)
```

Strong phrasing:

```text
Nits, one batch, all optional: (1) report.ts:41 -- stable key
over index; (2) date.ts:22 -- the shared startOfDay() exists;
(3) the run() docstring still says v1 flow; (4) the magic 86400
wants SECONDS_PER_DAY. Take or leave; none of these block or
warn.
```

**Why it works.** One notification instead of five, numbering makes replies cheap ("nit
2 done"), and the closing line removes all ambiguity about severity. The author's inbox
stays proportional to the substance.

**Edge note.** Keep the batch single-severity. The moment one item is a WARN, it leaves
the batch and gets its own thread with its own label.

Related: [FAQ](../faq/review-faq.md) section 16; [Law 11](../laws/review-laws.md).

### P-26 Deciding a nit is not worth raising

**Situation.** You noticed something trivial and are deciding whether to comment at
all -- the decision is part of review quality, not an omission from it.

Weak phrasing:

```text
Formatting is a bit inconsistent here...
```

Strong phrasing:

```text
(Silence. The formatter owns this. The reviewer notes it once in
the style-guide issue instead, where it fixes the class rather
than the instance.)
```

**Why it works.** Every comment spends the author's attention, and spending it on
machine-owned style is the exact cost the style-belongs-to-machines law exists to
prevent. Routing the point to the style issue fixes every future instance, not this one.

**Edge note.** Raise it when the style point is load-bearing -- imports that break
specific toolchains, for instance. Then it is a WARN with the failure mode named, not a
nit.

Related: [Law 7](../laws/review-laws.md); [catalog](../rules/review-rule-catalog.md) R-REV-49 to R-REV-52.

### P-27 A nit that is actually an enforced convention

**Situation.** What looks like taste is a convention the linter or the team charter
enforces, and the label should say so instead of underselling it.

Weak phrasing:

```text
Minor: could use the conventional name here.
Not a big deal.
```

Strong phrasing:

```text
WARN (convention, not nit) -- fetchUser violates the repository
naming rule R-REV-52: data access is loadX, computations are
computeX. This is enforced by the naming rule in CI on main, so
the merge would fail there anyway -- renaming now saves the red
build.
```

**Why it works.** The finding is re-labeled with the rule ID and the enforcement
mechanism. "It fails in CI anyway" converts taste into fact, and the author gets the
choice of fixing now or breaking the build later -- with the odds stated.

**Edge note.** If the linter is not configured for this path yet, say that. Then it is
a genuine nit plus a config gap -- two different asks, two different owners.

Related: [catalog](../rules/review-rule-catalog.md) R-REV-52; [Law 7](../laws/review-laws.md).

## 9. Praise and reinforcement

Praise is review data, not decoration: it sets the bar visibly, and it is the only signal that tells authors which behaviors to repeat. These entries attach a reason to every compliment, praise artifacts that outlive the thread, and handle growth feedback without condescension.

### P-28 Praising a change with a reason

**Situation.** Something in the diff is genuinely good, and you want it repeated
elsewhere -- which takes more than approval with adjectives.

Weak phrasing:

```text
Nice work! LGTM.
```

Strong phrasing:

```text
Praise, with the reason so it generalizes: the Retry-After
parsing handles the missing-header case explicitly with a named
constant. That is exactly the defensive touch INC-205 asked for,
and it keeps the happy path readable. If every external call in
this service followed this shape, our timeout bugs would halve.
```

**Why it works.** It names the code, links the reason to a shared standard, and states
the generalization. Praise that teaches scales beyond the thread; praise that does not
is noise with good intentions.

**Edge note.** False praise is a tax on all future praise. If you cannot name a reason,
the honest form is approval without adjectives -- silence beats filler.

Related: [FAQ](../faq/review-faq.md) Q-62; [Law 4](../laws/review-laws.md).

### P-29 Praising a test that will outlive the thread

**Situation.** A test in the diff encodes the bug and its fix as a permanent property,
and the author should hear that it landed.

Weak phrasing:

```text
Good tests!
```

Strong phrasing:

```text
The regression test at order_retry_test.py:112 is the best line
in this PR: it asserts the idempotency key survives a retried
POST -- the exact property we broke in March and argued about
for a week. That test is the argument settled in code, and I am
citing it in the retry runbook as the reference pattern.
```

**Why it works.** It says which property the test pins and why that property was
expensive (the incident history), then compounds the value by citing the test elsewhere.
The author learns what kind of test work matters here.

**Edge note.** Praise the property, not the coverage quota. "More tests like this"
without a named property is noise, and noise dilutes the signal you are sending.

Related: [FAQ](../faq/review-faq.md) Q-50; [Law 8](../laws/review-laws.md).

### P-30 Praising the description, not just the diff

**Situation.** The PR description did real work -- alternatives weighed, evidence
linked -- and you want that behavior reinforced before the next PR.

Weak phrasing:

```text
(Silence on the description; dive straight into findings.)
```

Strong phrasing:

```text
Opening note: the three rejected alternatives with reasons in
the description saved me an hour and closed two questions I
would otherwise have asked. Keep doing this -- I am linking this
PR in onboarding as the description exemplar.
```

**Why it works.** Descriptions are part of the change; rewarding the writing behavior is
how teams get better writing behavior. Saying what the description saved (an hour, two
questions) makes the praise verifiable rather than polite.

**Edge note.** If the description has gaps, praise the parts that worked and file the
gap as a specific ask. Blanket "great description" on an incomplete one reads as
sarcasm.

Related: [Law 8](../laws/review-laws.md); [catalog](../rules/review-rule-catalog.md) R-REV-02.

### P-31 Praising visible growth without condescension

**Situation.** A less experienced colleague's PR shows clear improvement over their
last work, and the praise should register without grading them.

Weak phrasing:

```text
Wow, this is so much better than your last PR!
Great job!!
```

Strong phrasing:

```text
The error-path handling here is where I see the step up: every
failure mode from the export-feature review now has a named
branch and a test. Concretely useful next: the withBackoff()
helper has three call sites, so it graduates into shared/ when
you are ready -- happy to pair on that move.
```

**Why it works.** Growth is evidenced by specifics (named branches, tests, reuse), and
the offer treats the author as a colleague with a next step rather than a student with
a grade. The praise is about the work, in work language.

**Edge note.** Comparing people to their past selves in public threads can backfire.
When in doubt, put the growth observation in a private channel and keep the
code-specific praise here.

Related: [Law 4](../laws/review-laws.md); [FAQ](../faq/review-faq.md) Q-62.

## 10. Uncertain findings

Uncertainty is normal in review; performing certainty is the actual failure. These entries post suspicion without inflation, name what was checked and what was not, calibrate confidence out loud, and hand the question to a better-placed reviewer without hiding behind a rubber stamp.

### P-32 Flagging a suspicion you could not confirm

**Situation.** Something looks wrong, you checked twice, and your check did not prove
it -- the thread needs the suspicion on record without a verdict it cannot support.

Weak phrasing:

```text
Something feels off about the caching here,
can you double check everything?
```

Strong phrasing:

```text
Unconfirmed flag -- the cache key omits the locale parameter, so
two users with different locales should collide. I traced the
read path twice and could not find where locale enters the key,
but the suite has no locale case either, so maybe it cannot vary
yet. Either point me at where locale joins the key and I close
this, or add the locale test and the gap fixes itself. Labelled
WARN until one of those happens.
```

**Why it works.** The suspicion is stated, the verification attempted is named, and
there are two clean exits. The label matches the evidence -- WARN, not BLOCK -- and
nobody is asked to "double check everything", which is an instruction to worry.

**Edge note.** If a second look shows the suspicion is baseless, retire it publicly
("flag withdrawn -- locale is fixed at compile time here"). Unretired wrong suspicions
pollute the record.

Related: [FAQ](../faq/review-faq.md) Q-65; [calibration](../references/calibration-and-consistency.md) section 3.

### P-33 Uncertainty about concurrency code

**Situation.** Locking or atomicity code you cannot fully simulate in your head, where
a wrong call in either direction is expensive.

Weak phrasing:

```text
Is this thread-safe? It looks scary.
```

Strong phrasing:

```text
Concurrency question, and I will be explicit that I am not sure:
the two writers at sink.py:180 both do read-modify-write on
counter with no lock, and under the module's claim of
multi-worker deploys that is a lost-update window. Checked: the
deploy docs say three workers, and the counter feeds billing.
Not done: no interleaving was run. If the ORM's row lock covers
this, point me at it and I close -- but "the database handles
it" needs the mechanism named, not asserted.
```

**Why it works.** The claim, the checks done, the check not done, and the exact evidence
that would close it are all separated. "Scary" becomes a named race with stakes, and the
author has a precise target to aim at.

**Edge note.** Some concurrency verdicts genuinely need a stress test. If neither side
can produce one, that is a ticket with a plan -- not an approval by exhaustion.

Related: [FAQ](../faq/review-faq.md) Q-21; [catalog](../rules/review-rule-catalog.md) R-REV-19 and R-REV-20.

### P-34 Saying you might be wrong, honestly

**Situation.** You must post a finding where the confidence is genuinely mixed, and the
hedge has to carry information instead of just doubt.

Weak phrasing:

```text
I could be totally wrong here lol, but maybe
there's an issue with the timezone stuff?
```

Strong phrasing:

```text
WARN with mixed confidence, stated: the comparison at
window.py:44 mixes naive and aware datetimes; with TZ=UTC this
passes, and on a server in local time it shifts by the offset.
I am 80 percent on the mechanism, 40 percent that we ever run
this server non-UTC. The fix (pin UTC in the comparison) is two
lines and removes both uncertainties -- and it has no side
effects if I am wrong, which is why it is worth doing at low
confidence.
```

**Why it works.** Confidence in the mechanism is separated from confidence in the
impact, and the fix is evaluated for cost even when the finding is wrong. The numbers do
the hedging; no emoji, no apology theater.

**Edge note.** Do not attach confidence numbers to BLOCKs. A block asserts the merge
test, which is binary; mixed confidence lives in WARN and NOTE territory.

Related: [calibration](../references/calibration-and-consistency.md) section 3; [FAQ](../faq/review-faq.md) Q-66.

### P-35 Handing your uncertainty to a better-placed reviewer

**Situation.** The change needs a verdict you are not equipped to give, and approving
without saying so would make your approval a lie.

Weak phrasing:

```text
I don't understand this part at all,
hopefully someone else does.
```

Strong phrasing:

```text
Explicit coverage gap: I reviewed everything except the
kernel-module interaction in ringbuf.c -- I cannot distinguish a
real bug there from a style I do not know. Rather than a rubber
stamp, I have asked @systems-lead for a second pass on that file
only. My approval covers the rest and says exactly that in the
coverage statement.
```

**Why it works.** The gap is named, scoped to a file, and converted into a concrete
second-review request. The approval's coverage statement stays honest, which is what
makes future approvals trustworthy at all.

**Edge note.** Recuse entirely (P-45) when the gap is most of the diff. Partial coverage
statements are for gaps, not for general discomfort.

Related: [Law 13](../laws/review-laws.md) and [Law 15](../laws/review-laws.md); [FAQ](../faq/review-faq.md) Q-84.

## 11. Asking questions instead of asserting

Questions are the reviewer's precision tool: they surface information you lack, and they let the author close a thread with a reply instead of a rewrite. These entries cover the question that carries a finding, the genuine history question, and the ask for context the description should have contained.

### P-36 A question that is really a finding

**Situation.** You are confident the answer is "no", but a genuine exit exists if you
are wrong -- the question form is honest only when the exit is real.

Weak phrasing:

```text
Why is there no rollback for this migration? Hmm.
```

Strong phrasing:

```text
Finding, phrased as a question on purpose: what is the rollback
path for 0042_add_billing_index? If the answer is "none", this
blocks per R-REV-58 -- the migration adds a unique index that
fails half-applied on the 2M-row table. If a down-migration
exists and I missed it, one link closes this thread.
```

**Why it works.** The question is honest -- an answer can close it -- but the cost of
the missing answer is pre-stated with the rule reference. The frame is declared, so it
does not read as a trap.

**Edge note.** Use this sparingly. If you already know the rollback is missing, write
the finding (P-01). A question that pretends not to know what it knows reads as a trap.

Related: [Law 5](../laws/review-laws.md); [FAQ](../faq/review-faq.md) Q-61.

### P-37 A genuine why question about history

**Situation.** The code contradicts what you believe is true, and the history of the
codebase may explain the contradiction in a way you cannot see.

Weak phrasing:

```text
Why does this do it this way? This seems wrong.
```

Strong phrasing:

```text
Genuine question, no verdict attached: sync.py retries every 30
seconds flat, but ingest.py (same queue, 2023) backs off
exponentially and caps at 10. Was that a deliberate difference --
different SLAs, different partner limits -- or did the pattern
not propagate? If deliberate, I will document both in the retry
guide; if accidental, it is a one-line alignment and a WARN.
```

**Why it works.** The question cites the contradicting artifact, proposes the
exculpatory world first, and names what happens in each world. It cannot be read as an
accusation, and it costs the author one reply.

**Edge note.** This is the reviewer's best tool when new to a module. It surfaces
constraints you cannot see, and the answers often become documentation.

Related: [Law 5](../laws/review-laws.md); [FAQ](../faq/review-faq.md) Q-02 and Q-61.

### P-38 Asking for the context the description omitted

**Situation.** The PR description is one line and the diff raises questions it should
have answered -- and each missing fact changes the verdict you can give.

Weak phrasing:

```text
Please update the PR description with more details.
```

Strong phrasing:

```text
Before I review in depth, three facts the description is
missing, each of which changes the verdict: (1) is the flag
default-on or default-off in prod; (2) which of the two call
sites is live; (3) does the new rate limit apply per user or per
org. Answer those in the description and I start immediately --
the diff alone does not let me apply the severity tests.
```

**Why it works.** The ask is itemized, and each item is tied to why it matters. Reviewing
cannot start without them, which makes the request load-bearing rather than
bureaucratic.

**Edge note.** Answer what you can yourself from config and code before bouncing the
question back. Bounce only what is genuinely author-knowledge.

Related: [FAQ](../faq/review-faq.md) Q-03; [catalog](../rules/review-rule-catalog.md) R-REV-01 to R-REV-03.

## 12. Disagreeing with author pushback

Pushback is not a threat to the review; it is the review working, when the answers stay evidential. These entries cover the deferral ask, the severity dispute, the concession you should make when the author's evidence is better, the framework-handles-it claim, and the stall that needs a venue change instead of volume.

### P-39 Answering the fix-it-later pushback

**Situation.** The author concedes the issue but wants to defer it to a ticket, and the
deferral may or may not be legitimate -- the reply has to sort that out with a rule.

Weak phrasing:

```text
Ok whatever, just ticket it and let's merge.
```

Strong phrasing:

```text
Deferral accepted with shape, or refused with reason -- no
middle. Here it is accepted: the missing pagination cap is real
but unreachable until the bulk import ships (OPS-331 says
March); the ticket carries the trigger ("enable before import
launch"), an owner, and this PR links it, and the flag stays
default-off until then. Refused would look like: the same defect
reachable from today's traffic -- that is a fix now, not a
ticket.
```

**Why it works.** The reviewer supplies the acceptance test for deferral --
unreachability plus a ticket with trigger, owner, and link -- instead of bargaining over
vibes. Both outcomes are shown, so the decision rule is visible to everyone reading.

**Edge note.** Deferral of a security block follows the stricter charter rule: security
WARNs may defer, security BLOCKs may not without the maintainer's written exception.

Related: [calibration](../references/calibration-and-consistency.md) section 6; [FAQ](../faq/review-faq.md) Q-14; P-59 below.

### P-40 Answering a severity dispute

**Situation.** The author argues your BLOCK should be a WARN, and the answer must
re-derive the label rather than defend it.

Weak phrasing:

```text
It's a block because I said so. Rules are rules.
```

Strong phrasing:

```text
Walk the tests with me: (1) merge test -- does merging tonight
start the nightly purge before legal sign-off? Yes, the flag
defaults on. (2) That is the signature of our last severity-1
incident, so the catalog's BLOCK test is met. If you default the
flag off, the merge test stops failing and I will downgrade this
to WARN in the thread with the reason. The label follows the
diff, not the debate.
```

**Why it works.** It re-runs the severity tests out loud, names the diff change that
would legitimately change the label, and pre-commits to the downgrade. Severity becomes
a function of the diff, not of stubbornness.

**Edge note.** If the author's argument reveals a test you misapplied, downgrade
immediately and say so. Defended-wrong labels are the fastest route to losing trust.

Related: [catalog](../rules/review-rule-catalog.md) section 2; [FAQ](../faq/review-faq.md) Q-81; [calibration](../references/calibration-and-consistency.md) section 2.

### P-41 Conceding when the author's evidence is better

**Situation.** The pushback contains a fact that defeats your finding, and the
withdrawal needs to be as explicit as the finding was.

Weak phrasing:

```text
I still think it's an issue but fine, moving on.
```

Strong phrasing:

```text
You are right, and the thread should say why: my read assumed
the queue is per-process; your link to the deploy config shows a
single consumer with per-partition ordering, so the interleaving
I described cannot occur. Withdrawing F-06 as resolved-by-
evidence, and I am adding the config pointer to the concurrency
section of the review guide so the next reviewer starts where I
should have.
```

**Why it works.** The concession names the evidence, marks the disposition explicitly
(resolved-by-evidence), and converts the miss into shared knowledge. Concessions that
teach build credibility instead of spending it.

**Edge note.** Withdraw the finding, not your judgment broadly. "I guess I know nothing
about concurrency" is overcorrection that invites the next pushback.

Related: [FAQ](../faq/review-faq.md) Q-41; [calibration](../references/calibration-and-consistency.md) section 3.

### P-42 Answering the framework-handles-it claim

**Situation.** The author says the framework or library already covers the risk, and
the claim must be verified rather than accepted or rejected wholesale.

Weak phrasing:

```text
Frameworks don't make code safe.
Do it manually.
```

Strong phrasing:

```text
Show me the mechanism and this closes: the claim is that the
ORM's unit of work already scopes the query. Which mechanism --
the session-bound filter at db/session.py:60, or a default I can
read in the ORM docs? If it is the session filter, I want the
test that fails when a query bypasses it. If it is a docs
default, name the version, because defaults move between
releases. "The framework handles it" starts the verification; it
does not end it.
```

**Why it works.** The claim is decomposed into the two ways it can be true, each with a
verifiable artifact. This respects the author's knowledge while refusing to spend
approval on an assertion.

**Edge note.** When the mechanism is real, record it in the thread and in the module
README. Framework guarantees that live only in one reviewer's head die at offboarding.

Related: [FAQ](../faq/review-faq.md) Q-43; [catalog](../rules/review-rule-catalog.md) R-REV-27.

### P-43 Breaking a stalled pushback loop

**Situation.** Two rounds of the same exchange have moved nobody, and the next reply
must change the format of the conversation, not repeat its content.

Weak phrasing:

```text
As I already said twice, this is a blocker and
I'm not discussing it further.
```

Strong phrasing:

```text
Two rounds without convergence, so the format is the problem,
not anyone's stubbornness. Moving to a 15-minute call tomorrow
with one agenda item: does the retry cap go in this PR, or into
OPS-318 with a dated commitment? I will post the outcome here
either way. The block stands until one of those exists -- not
out of stubbornness, but because the merge test keeps failing
while the thread is open.
```

**Why it works.** It names the stall, changes the venue deliberately, narrows the
question to a binary, and pre-commits to recording the outcome. The block's
justification is restated as a fact -- a failing test -- not as a feeling.

**Edge note.** If the call fails to converge, the next rungs are the tiebreak reviewer
(P-46) or the maintainer (P-47). Announce that in the same comment so nobody is
ambushed by escalation.

Related: [FAQ](../faq/review-faq.md) Q-73; [calibration](../references/calibration-and-consistency.md) section 8; [Law 12](../laws/review-laws.md).

## 13. Requesting a second reviewer

A second reviewer is a precision instrument: scoped to a question, named to a person, and honest about what the first reviewer's approval does and does not cover. These entries cover the scoped request, the recusal, and the tiebreak after deadlock.

### P-44 Requesting a domain second reviewer

**Situation.** The diff crosses into a domain where a second pair of eyes is warranted,
and the request must scope the second reviewer's attention rather than duplicate it.

Weak phrasing:

```text
Adding another reviewer, more eyes are
always better lol.
```

Strong phrasing:

```text
Second-review request, scoped: @dba-oncall for the migration
file only -- specifically the lock behavior of ADD INDEX
CONCURRENTLY under our replication setup. I am not qualified to
rule on that, and my approval should not imply that I am.
Everything else stays with me; the coverage statement in my
review says exactly this split.
```

**Why it works.** The request names the person, the file, and the question. The
requesting reviewer's limits are stated rather than hidden, and the scope prevents the
second reviewer from re-litigating the whole diff.

**Edge note.** Two reviewers on everything is how review latency doubles. Request the
second reviewer for the question, not for comfort.

Related: [Law 15](../laws/review-laws.md); [workflows](../workflows/review-workflows.md) section 11; [FAQ](../faq/review-faq.md) Q-84.

### P-45 Recusing yourself from a review you started

**Situation.** You started a review and discovered a conflict or a gap too large to
bridge, and the diff must not be orphaned by your exit.

Weak phrasing:

```text
I'm gonna step out of this review,
someone else can take it.
```

Strong phrasing:

```text
Recusal with handover: my three posted findings remain valid.
The remaining 70 percent of this diff -- the payment-processor
SDK -- is outside what I can verify, and I would be approving
screenshots, not code. @melissa has the domain background; my
findings and coverage statement are below and stay on record. I
will stay subscribed for the threads I opened.
```

**Why it works.** The recusal is paired with a handover, a stated boundary (subscribed
for opened threads), and an honest record of what was reviewed. Nobody has to guess
whether the partial review still counts.

**Edge note.** Recuse early. Recusal after days of silence reads as abandonment and
burns the author's calendar as well as your credibility.

Related: [FAQ](../faq/review-faq.md) Q-74 and Q-84; [workflows](../workflows/review-workflows.md) section 11.

### P-46 Requesting a tiebreaker after deadlock

**Situation.** Reviewer and author remain in genuine disagreement after evidence and
discussion, and the ruling must be requested as a decision, not a rescue.

Weak phrasing:

```text
Let's just ask the boss to decide, clearly
we can't agree on our own.
```

Strong phrasing:

```text
Deadlock declared, tiebreak requested: we disagree on whether
the warm-up read justifies the extra index; both cases are
stated with numbers above and neither side has moved on the
evidence. @module-owner, ruling requested on one question: does
the 120 ms p95 win justify the 18 percent write amplification,
per our latency SLO? Whatever you rule, I record it as the
thread's decision and amend the index guidance if it
generalizes.
```

**Why it works.** The deadlock is declared with both sides stated fairly, the ruling
question is singular and factual, and the reviewer commits to abiding and to
generalizing the ruling. The maintainer gets a decision, not a dispute to referee.

**Edge note.** Tiebreak requests on matters of taste waste the maintainer's time.
Bring rulings that set precedent; resolve taste with a nit label instead.

Related: [calibration](../references/calibration-and-consistency.md) section 8; [FAQ](../faq/review-faq.md) Q-81.

## 14. Escalation to a maintainer

Escalation is process, not temper: it carries the finding, the clock, the owners, and the two acceptable outcomes. These entries cover the stalled security block, the merge-pressure bypass, and the hard status note that still leaves the relationship intact.

### P-47 Escalating a stalled security block

**Situation.** A security BLOCK is not moving and the release clock is burning; the
escalation must be procedural and complete.

Weak phrasing:

```text
Escalating this to everyone, this is ridiculous.
```

Strong phrasing:

```text
Escalation per the charter's security clause: F-05 (upload path
tar-slip) has been BLOCK with no fix commitment for four days.
Exposure: any authenticated user. Fix scope: known and small.
Deadline: the release train leaves Friday. @security-lead,
@module-owner -- need a fix owner and a date today, or a written
exception saying why this ships. The thread stays the record;
nothing moves to private channels unless you say so.
```

**Why it works.** The escalation carries the finding ID, the exposure, the fix scope,
the deadline, and the two acceptable outcomes. Named owners and the charter clause make
it procedural; nobody has to infer the stakes.

**Edge note.** Escalate on the clock, not on the insult. Four days of silence is a
process failure; a heated half-hour is not.

Related: [calibration](../references/calibration-and-consistency.md) section 6; [FAQ](../faq/review-faq.md) Q-34; [Law 14](../laws/review-laws.md).

### P-48 Escalating merge-pressure process violations

**Situation.** Someone is pushing to merge past an unresolved BLOCK because of deadline
pressure, and the reply must defend the process without attacking the person.

Weak phrasing:

```text
I can't believe you're trying to bypass review.
This is exactly the problem with this team.
```

Strong phrasing:

```text
Process escalation: the request to merge past F-03's block
tonight is outside the charter's hotfix clause, which allows a
severity override only with the maintainer's written exception
and a rollback plan in the same thread. I have pinged
@maintainer for a ruling and posted the rollback template below,
so the exception -- if granted -- still leaves us a record. The
hotfix path exists for exactly tonight; let us use it instead of
the bypass.
```

**Why it works.** The violation is named against the specific clause, the legal
alternative is offered, and the compliant record is prepared in advance. The tone stays
on process; the people stay out of it.

**Edge note.** If the maintainer grants the exception, record it and move. If the
bypass happens anyway, that is a charter-amendment conversation for the next
retrospective, not a thread fight.

Related: [workflows](../workflows/review-workflows.md) section 3; [calibration](../references/calibration-and-consistency.md) section 6; [FAQ](../faq/review-faq.md) Q-78.

### P-49 Escalating without making it personal

**Situation.** The escalation must land hard enough to move a decision, but the
relationship with the author must survive it.

Weak phrasing:

```text
@author is blocking the release again.
Management should look at this.
```

Strong phrasing:

```text
Status note for @maintainer, copied here for the record: the
billing migration thread has been open nine days, two review
rounds, both reviewer questions answered, one unresolved block
on the rollback path. The author has responded to every round
within a day; the missing piece is a decision -- rehearsed
downgrade versus accepted risk -- that only the module owner can
make. Request: 30 minutes with the three of us this week. The
delay is structural, not personal.
```

**Why it works.** The timeline and both parties' conduct are stated; the blocker is
named as a decision gap with an owner, not as a person's fault. The ask is specific
enough to be accepted in one read.

**Edge note.** When conduct itself is the problem -- hostility, bad-faith delay -- that
belongs in a private channel with the maintainer. Never litigate conduct in the PR
thread.

Related: [Law 4](../laws/review-laws.md); [FAQ](../faq/review-faq.md) Q-73.

## 15. Reviewing AI-generated code

Generated code changes what review must establish: not just whether the code is right, but whether a human owns it. These entries cover the attestation that starts the review, the plausible-but-wrong pattern, the tests that assert nothing, and the moment unexplained code stops the approval.

### P-50 Asking for an authorship attestation

**Situation.** The diff is largely AI-generated, and review needs the author's own
understanding on record before the findings start.

Weak phrasing:

```text
Who even wrote this? Did a bot write this?
```

Strong phrasing:

```text
Attestation request (per workflow 7, before I review): confirm
in the description that (1) you have read every line of the
generated diff, (2) you can explain the retry/backoff choice in
the ingest loop without opening the chat log, and (3) the
generated tests were run against the seeded failure fixtures,
not just the generated ones. Reply inline; this becomes part of
the review record, like a sign-off.
```

**Why it works.** The three items target the known failure modes of generated code --
unread diffs, plausible-but-unowned choices, tests that validate the generator's
assumptions. Making it a record rather than a vibe check keeps it enforceable and
identical for everyone.

**Edge note.** Partial generation is the norm now. Scale the attestation to the
generated share of the diff and say what you scaled it to.

Related: [workflows](../workflows/review-workflows.md) section 8; [FAQ](../faq/review-faq.md) Q-77.

### P-51 Flagging plausible-but-wrong generated code

**Situation.** The generated code is idiomatic in isolation but violates an invariant
that is specific to this system -- the classic generated-code failure.

Weak phrasing:

```text
AI code always has bugs.
I don't trust any of this.
```

Strong phrasing:

```text
WARN (generated code, specific defect): the generated pagination
uses offset slicing, which our multi-writer tables make
drift-prone -- the same reason ingest.py moved to cursor
pagination last year (commit 4b2e1f, issue #918). The pattern is
correct in isolation and wrong for this system. Fix: reuse the
paginateByCursor() helper and add the concurrent-insert test
from issue #918.
```

**Why it works.** The incompatibility is named against a system-specific invariant and
its history. The verdict targets the code, not the tool, and the fix points at the
helper that already encodes the lesson.

**Edge note.** When a generated choice beats the house pattern with a reason, say so
and adopt it. Tool skepticism must stay falsifiable too.

Related: [workflows](../workflows/review-workflows.md) section 8; [FAQ](../faq/review-faq.md) Q-77.

### P-52 Flagging generated tests that assert nothing

**Situation.** The generated test suite is green but tautological, and the claim needs
demonstration rather than allegation.

Weak phrasing:

```text
These tests look fake. Write real ones.
```

Strong phrasing:

```text
BLOCK (tests, generated): all four generated tests assert on the
generator's own fixtures -- expect(result).toEqual(fixture.expected),
where expected was produced by the same function under test.
Evidence: no assertion survives mutation -- I flipped the sign at
calc.py:30 and the suite stayed green. Required before merge:
assertions derived from the spec (the three worked examples in
the issue), plus one failure-path test. The mutation check takes
two minutes; happy to pair on it.
```

**Why it works.** The tautology claim is demonstrated with mutation evidence, and the
required fix is sourced from the spec rather than the reviewer's taste. The pairing
offer lowers the cost of the fix to near zero.

**Edge note.** Snapshot tests can look like this legitimately. Distinguish "golden file
the team curates" from "output of the same code" before applying the label.

Related: [FAQ](../faq/review-faq.md) Q-50 and Q-54; [Law 8](../laws/review-laws.md).

### P-53 Flagging generated code the author cannot explain

**Situation.** The attestation came back, and the author cannot explain a load-bearing
part of the generated diff. The approval must wait for ownership, not for sentiment.

Weak phrasing:

```text
If you can't explain it, you shouldn't ship it.
Delete the AI stuff.
```

Strong phrasing:

```text
This is where workflow 7 stops us: the lease-expiry ordering in
renewal.py is load-bearing -- it decides which tenants get the
grace window -- and your reply says it came from the model
without an explanation you would sign. Two paths back to
approval: (a) reconstruct the reasoning and post it; if it
holds, the code stands and the reasoning becomes the comment.
(b) Replace that block with the explicit version from
renewal_v1.py and re-run the fixtures. Either lands today;
shipping an unexplained invariant does not.
```

**Why it works.** The blocker is the missing ownership, not the tool. Two concrete
exits, both cheap, both produce an artifact -- reasoning-as-comment or explicit code.
Deadline pressure is absorbed by the paths instead of by lowering the bar.

**Edge note.** "I would sign it but I cannot reconstruct it right now" is path (b) by
another name. Partial understanding does not ride through because the demo is tomorrow.

Related: [workflows](../workflows/review-workflows.md) section 8; P-50 above; [Law 10](../laws/review-laws.md).

## 16. Reviewing your own PR

Being the author is a review role too: the pre-review pass, the declaration of weak spots, the reply to a hard finding, and the merge record are all authored text, and the same tone contract applies. These entries are for the author's side of the thread.

### P-54 Writing the pre-review self-check

**Situation.** You are the author, about to request review, doing the pass the findings
library recommends -- and posting the results so the reviewer saves the round trip.

Weak phrasing:

```text
Small refactor, should be quick. Ready for review.
```

Strong phrasing:

```text
Self-check before requesting review: (1) ran the three failure
fixtures and the new suite locally -- green; (2) two known gaps
are named below with tickets (locale in cache key: OPS-317,
cursor pagination: OPS-319); (3) the migration was rehearsed on
a staging copy, log attached; (4) 240 lines total, 180 of which
are the generated client -- the 60 by hand are where I want your
attention.
```

**Why it works.** The self-check hands the reviewer a coverage statement instead of
making them derive one, and declaring known gaps upfront converts potential findings
into pre-agreed dispositions. Attention is routed where review pays.

**Edge note.** The self-check does not replace review or preload approval. A reviewer
who approves because "the author already checked" has stopped reviewing.

Related: [findings library](../examples/review-findings-library.md) section 30; [FAQ](../faq/review-faq.md) Q-79; [Law 2](../laws/review-laws.md).

### P-55 Declaring your known weak spots to the reviewer

**Situation.** You know which parts of your own diff you are least sure about, and
saying so routes the reviewer's scarce attention where it finds defects.

Weak phrasing:

```text
(Nothing. You hope the reviewer misses the
same things you did.)
```

Strong phrasing:

```text
Where I want extra skepticism, stated plainly: the lock ordering
in rebalance() I reasoned through twice and still would not bet
the quarter on -- trace it fresh; the timezone handling in the
report window is copy-adapted from the dashboard and I have not
verified the DST boundary; and the generated error taxonomy in
errors.ts I reviewed as a reviewer, not an author. The rest I
can defend line by line.
```

**Why it works.** Reviewers have finite context, and naming your three weakest spots
spends it where defects live. It also reads as confidence, not weakness, because the
rest is claimed explicitly.

**Edge note.** Three named spots is the ceiling. A self-review that declares everything
uncertain has not been done.

Related: [Law 13](../laws/review-laws.md); [FAQ](../faq/review-faq.md) Q-79.

### P-56 Receiving a hard finding on your own code

**Situation.** Your PR took a BLOCK that stings, and your reply decides whether the
thread becomes a fix or a fight.

Weak phrasing:

```text
This is pedantic, the code obviously works,
but fine, I'll change it.
```

Strong phrasing:

```text
Taking the block; one factual note first: the happy path does
pass today because the flag defaults off in every environment
except the prod seed, which I had forgotten -- that is why my
first reply said "works". Fix incoming: default-off everywhere
plus the flag-ownership test, done by 17:00. The find was fair:
the seed divergence is exactly the drift the merge test exists
for.
```

**Why it works.** The reply separates the emotional register from the factual record,
and conceding with the mechanism named shows the author understood -- which is the real
closure a block seeks. The ETA makes the thread predictable.

**Edge note.** If the block is genuinely wrong, contest it on evidence (P-40's mirror
image). Taking wrong blocks silently trains the team to trust volume over evidence.

Related: [Law 4](../laws/review-laws.md) and [Law 6](../laws/review-laws.md); [FAQ](../faq/review-faq.md) Q-75.

### P-57 Dispositioning your own deferred work in the record

**Situation.** You are the author and several findings were deferred; the merge record
is yours to write, and writing it is what closes the threads.

Weak phrasing:

```text
(Merge with unresolved WARN threads
and no record of what happened.)
```

Strong phrasing:

```text
Merge record: F-02 fixed (a91f3d7); F-05 ticketed OPS-331,
owner @ravi, due Mar 20, trigger "before bulk-import launch";
nit batch left as-is by choice; F-09 resolved-by-evidence per
the staging numbers above. Approval conditions all met; the flag
stays default-off until OPS-331 lands. Closing threads with
dispositions so the next person reads the state, not the
archaeology.
```

**Why it works.** Each thread gets a disposition verb -- fixed, ticketed, left,
resolved-by-evidence -- with the artifact linked. The record answers "why did this ship
like this" without re-reading the argument.

**Edge note.** Dispositions at merge are the author's job. A reviewer writing the
author's merge record usually means the author has mentally left the thread.

Related: [FAQ](../faq/review-faq.md) Q-69 and Q-70; [catalog](../rules/review-rule-catalog.md) R-REV-57 to R-REV-59.

## 17. Deferring to follow-up tickets

Deferral is where review either becomes a commitment system or becomes amnesia with extra steps. These entries cover the deferral that closes a thread safely, the refusal that stays impersonal, and the conversion that carries the evidence into the ticket instead of losing it between systems.

### P-58 Writing the deferral that closes a thread

**Situation.** As the reviewer, you accept moving a WARN to a ticket, and the closing
comment has to make the deferral safe rather than hopeful.

Weak phrasing:

```text
Ok, ticket this later sometime.
```

Strong phrasing:

```text
Deferred with terms: ticket OPS-329 filed (linked), owner @sam,
due Apr 4, trigger written in the ticket ("before the October
partner cutover"), and this PR links it in the description.
Marking the thread resolved-deferred; the merge-record WARN
points at the ticket number. If the ticket slips past the
trigger date, the flag comes back here as a BLOCK -- that clause
is what makes the deferral safe.
```

**Why it works.** The five terms -- ticket, owner, date, trigger, link -- are the
difference between deferral and amnesia. The re-block clause states the consequence of
slippage so safety does not depend on anyone remembering.

**Edge note.** A deferral without a trigger date is not a deferral; it is a maybe. Ask
for the trigger or refuse the deferral (P-59).

Related: [calibration](../references/calibration-and-consistency.md) section 6; [FAQ](../faq/review-faq.md) Q-69.

### P-59 Refusing a deferral that strands risk

**Situation.** The author offers a ticket for something that must not move, and the
refusal has to cite a rule instead of a mood.

Weak phrasing:

```text
I don't think a ticket is enough here,
but ok, if you insist.
```

Strong phrasing:

```text
Refusing this deferral, with the rule that makes it impersonal:
the un-scoped query is reachable from today's public traffic
(the route is live per the routing table), so the risk does not
wait for the ticket's date. The charter's deferral clause
requires unreachability or a mitigation in place; neither holds.
Options: fix now -- one line, reuse scope_to_session_org() -- or
feature-flag the route off until the ticket lands. I approve
either within the hour.
```

**Why it works.** The refusal cites the charter's test rather than the reviewer's
feelings, and two cheap exits are offered with a committed turnaround. The impersonal
framing keeps the author's dignity intact.

**Edge note.** Refusing every deferral is its own failure mode. The refusals that stick
are the ones with a rule behind them; grant the ones that pass the test, visibly.

Related: [calibration](../references/calibration-and-consistency.md) section 6; [Law 6](../laws/review-laws.md); P-39 above.

### P-60 Converting a finding into a ticketed commitment

**Situation.** A WARN becomes a ticket, and the conversion must carry the evidence,
not just the title, or the thread's work is lost.

Weak phrasing:

```text
Filed a ticket for the perf thing.
Closing this thread.
```

Strong phrasing:

```text
Conversion checklist, done: (1) ticket OPS-334 carries the
finding's evidence -- p95 numbers and the query plan are pasted
in, not summarized; (2) the acceptance criterion is measurable
("p95 back under 150 ms on the 10k-row report"); (3) the PR
description's deferred-work section lists it with the trigger;
(4) the merge record names it. Threads close, evidence moves --
nothing is lost between the two systems.
```

**Why it works.** Findings that die in tickets usually die at step one -- the
title-only ticket. Carrying the evidence and a measurable criterion is what makes the
ticket a commitment rather than a bookmark.

**Edge note.** If the ticket tracker is not searchable by PR, paste the ticket link
back into the thread as the last comment. Bidirectional pointers are the whole
mechanism.

Related: [FAQ](../faq/review-faq.md) Q-42 and Q-70; [calibration](../references/calibration-and-consistency.md) section 6.

## 18. The anti-pattern phrase gallery

Twenty-five phrases that reliably damage threads, with rewrites. The gallery is not a shaming list: every phrase here has appeared in threads written by good reviewers on a bad day. The rewrite is not "the polite version" -- it is the version that moves the thread toward something checkable.

**A-01 "Why didn't you just use a lock?"**
Why it fails: the "just" assumes laziness and demands a defense; accusation-shaped questions get defensive answers, not information.
Rewrite: "Under two workers, the read-modify-write at sink.py:180 looks like a lost-update window. Was a lock considered and rejected?"

**A-02 "This is obviously wrong."**
Why it fails: "obviously" claims the conclusion is above discussion; it insults a reader who does not see it and invites a fight about tone instead of substance.
Rewrite: "The cache key omits tenant_id, so tenant A's rows can serve tenant B. That fails the merge test for me."

**A-03 "Please fix."**
Why it fails: a verdict with no content; the author must guess what, where, and why, and the guess becomes the next round trip.
Rewrite: "[F-04] BLOCK -- the swallowed exception at hook.py:88 leaves deliveries marked done on 5xx. Propagate it or record per-hook status."

**A-04 "LGTM" on a diff you skimmed.**
Why it fails: approval is a contract; a four-letter contract nobody signed honestly devalues every other approval on the team.
Rewrite: "Approving with coverage stated: read auth and the billing loop closely, scanned the rest, ran the migration on staging."

**A-05 "Nit: this query has no org scope."**
Why it fails: a mislabeled label; a cross-tenant read inside a nit is how a real BLOCK becomes a footnote nobody implements.
Rewrite: "[F-01] BLOCK -- the query fetches by ID alone; reuse scope_to_session_org() the way the list endpoint does."

**A-06 "Fine, I guess, but don't blame me later."**
Why it fails: grudging approval transfers ownership of the decision while pretending to make one; it is a forecast of blame, not a review.
Rewrite: "Approving with the risk named: if the stale-read window bites, the fix is invalidation on write -- I accept that trade."

**A-07 "As I already mentioned twice..."**
Why it fails: escalation by volume; repetition adds no evidence and reads as contempt for a reader who is still not convinced.
Rewrite: "Two rounds without convergence -- 15 minutes tomorrow, one agenda item; I will post the outcome here either way."

**A-08 "Anyone with production experience would know this."**
Why it fails: an appeal to status instead of evidence; it wins the moment and makes every future honest question from the author expensive.
Rewrite: "This fails under the traffic pattern from INC-221 (two writers, no lock). Here is the interleaving step by step."

**A-09 "Probably fine."**
Why it fails: it transfers your risk assessment to the author without any assessment having happened; it is the rubber stamp in words.
Rewrite: "I could not verify X, and the merge test hinges on it. Either attach the measurement or take the WARN with a ticket."

**A-10 "Can we make this cleaner?"**
Why it fails: unspecified taste; "cleaner" has no test, so the author cannot know when the loop ends.
Rewrite: "Extracting the three flag transitions into one helper keeps the CRON path honest and stops a fourth branch growing here."

**A-11 "You should always wrap network calls in retries."**
Why it fails: absolutes without context; always-rules applied blindly create retry storms exactly where they should not exist.
Rewrite: "Idempotent reads are safe to retry with backoff; this write path is not idempotent, so cap it and add a dedup key first."

**A-12 "This will not scale."**
Why it fails: an unquantified scale claim; without a number it is a mood, and moods get moods as replies.
Rewrite: "At 50 rows per page this is 51 queries per request; at the 10k-row report it is 10,001. Staging p95 measured 210 ms."

**A-13 "This should have been a ticket, not a PR."**
Why it fails: process sarcasm; it scores a point and helps nobody land the work that now exists in front of you.
Rewrite: "The refactor rides inside the bug fix; land the fix, and split the refactor into its own PR tonight -- I will review it fast."

**A-14 "Blocking: all my previous comments."**
Why it fails: a batch verdict with no per-finding severities; the author cannot tell merge-test failures from taste.
Rewrite: "BLOCKs: F-01 (authz), F-03 (no rollback). WARNs: F-02, F-05. Nits batched below. Merge needs the two BLOCKs resolved."

**A-15 "Looks good, just one tiny thing..."**
Why it fails: an approval with a buried blocker; the tiny thing is often the merge-test failure, and the approval has now confused the record.
Rewrite: "One BLOCK before approval: the flag defaults on and starts the purge tonight. Everything else is approve-ready."

**A-16 "I would have done it this way..."**
Why it fails: preference dressed as verdict; "I would have" carries no evidence and no decision, so it neither teaches nor closes.
Rewrite: "Two real call sites exist for this branch now, so the interface pays for itself -- the extraction is justified at this point."

**A-17 "Per the style guide, section 4.2.1..."**
Why it fails: rule-lawyering without the reason; rules land when their why lands, and citations without mechanism read as power, not policy.
Rewrite: "The naming rule exists so data access stays greppable as loadX -- renaming here keeps that contract for the next debugger."

**A-18 "This smells like a junior mistake."**
Why it fails: a person-directed label; it grades the author instead of the code and makes the next honest question expensive.
Rewrite: "The lock is taken per-process while the deploy runs three instances -- a subtle mismatch, easy to miss, one clause to fix."

**A-19 "Not my area, but this looks wrong."**
Why it fails: an unowned verdict; it spreads doubt without committing to evidence or accepting the correction that would retire it.
Rewrite: "BLOCK (conditional) -- confident in the read, not the domain; @devraj's confirmation settles it either way."

**A-20 "IMO this is a security issue."**
Why it fails: a severity label on vibes; security claims need source, sink, and mechanism, or they exhaust the label's credibility.
Rewrite: "The public search form reaches raw_query() unescaped; ' OR 1=1 -- returned all rows on staging. Parameterize via search_query()."

**A-21 "I'll approve once you rename these variables."**
Why it fails: approval held hostage to nits; it inflates taste to the level of the merge decision and teaches authors that compliance beats evidence.
Rewrite: "Approved; the naming points are nits in the batch below -- take or leave."

**A-22 "The tests are fine but the code is not."**
Why it fails: a contradiction with no pointer; both halves are uncheckable, and the author must guess which file and which behavior.
Rewrite: "The tests pass because the fixture sets TZ=UTC; on a local-time server the window shifts. Test to add: TZ=America/New_York."

**A-23 "Just rebase and squash, it's not that hard."**
Why it fails: contempt in process advice; the "just" costs nothing to write and makes every future question from this author more expensive.
Rewrite: "History note: the three fixup commits want squashing before merge -- happy to walk through it if the tooling fights you."

**A-24 "Escalating since you won't listen."**
Why it fails: escalation as threat; it converts a process step into a punishment and guarantees the next disagreement avoids you.
Rewrite: "Four days without a fix commitment -- escalating per the charter's security clause: need an owner and a date, or a written exception."

**A-25 "Whatever, approved."**
Why it fails: surrender approval; the record now says the reviewer agreed, which is false and unmaintainable when the risk lands later.
Rewrite: "Disagreeing on the record but not blocking: the stale-read window is acceptable only until multi-region writes ship -- ticketed."

## 19. Cross-references to the rest of the skill

- Laws (`../laws/review-laws.md`) -- the principles the strong phrasings encode; cite a law number when the reason is a rule, not a preference.
- Rule catalog (`../rules/review-rule-catalog.md`) -- the severity tests and the finding output contract that every strong phrasing wraps.
- Workflows (`../workflows/review-workflows.md`) -- where in each review route the situations in this file arise.
- FAQ (`../faq/review-faq.md`) -- long-form answers; its sections 16 and 17 are this file's pocket version.
- Findings library (`../examples/review-findings-library.md`) -- complete findings on complete diffs, with author-reply guidance per finding.
- Design scenarios (`../examples/design-review-scenarios-part-01.md` through part-03) -- UI-state context behind the a11y entries.
- Critique prompt library (`critique-prompt-library.md`, same directory) -- the question bank that pairs with section 11 here.
- Calibration file (`../references/calibration-and-consistency.md`) -- severity drift, the finding-quality rubric, charters, metrics, and the disagreement ladder.

## 20. Maintenance notes

- Entries are append-only by situation. A new situation becomes P-61 onward plus an index line; never renumber existing entries, because anchors are load-bearing.
- Weak phrasings are composites on purpose. Never replace them with verbatim quotes from real colleagues.
- When the catalog changes a severity test, audit the entries that post that severity in the same change.
