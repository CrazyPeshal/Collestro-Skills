# Anti-pattern gallery

This file is the named catalog of recurring agent failure modes. Thirty-six anti-patterns,
each with the same seven fields: the symptom as it appears in the output, why it happens, the
detection signal a reviewer sees, the correction, the prevention, and a minimal bad/good
example. The point of naming a failure is that a review can then say "this is AP-13, apply the
standard correction" instead of re-describing the same slide from scratch, and a lead can put
the name into a task brief so the subagent never produces it in the first place.

The gallery complements the pack's other files and deliberately does not restate them. The
[non-negotiables catalog](../rules/agent-non-negotiables-catalog.md) holds the rule-level audit
language; this file holds the failure-mode vocabulary those rules catch. The [evidence file](evidence-and-verification-methods.md)
defines what counts as evidence, and its [anti-evidence patterns](evidence-and-verification-methods.md#7-anti-evidence-patterns)
cover measurement failures specifically; entries here that touch evidence link there instead of
repeating it. The [gate operations manual](../checklists/gate-operations-manual.md) says how to
run gates honestly; AP-32 (gate theater) names the way gate operation fails. The [FAQ](../faq/agent-methodology-faq.md#7-agent-failure-modes)
gives one-paragraph answers to the most common failure modes; the entries here are the full
seven-field versions. The context workflows keep their own small catalog for context-specific
failures; AP-34 and AP-35 here cover the process side and link there for the context side.

Use the gallery three ways. As a reviewer, scan section 2's index, jump to the entry whose
detection signal matches what you see, and cite the correction. As an author, turn the
prevention fields your task type invites into checklist lines before work starts. As a lead,
copy the prevention lines into task briefs (see the [delegation workflows](../workflows/delegation-and-parallelism.md))
so failure is prevented at the source rather than caught in review.

<a id="table-of-contents"></a>

## Table of contents

- [1. How to use this gallery](#1-how-to-use-this-gallery)
- [2. The index: 36 anti-patterns at a glance](#2-the-index-36-anti-patterns-at-a-glance)
- [3. Group A: Perception and grounding (AP-01 to AP-06)](#3-group-a-perception-and-grounding)
- [4. Group B: Definition and scope (AP-07 to AP-12)](#4-group-b-definition-and-scope)
- [5. Group C: Code and construction (AP-13 to AP-20)](#5-group-c-code-and-construction)
- [6. Group D: Decisions and records (AP-21 to AP-24)](#6-group-d-decisions-and-records)
- [7. Group E: Security, reliability, and correctness (AP-25 to AP-31)](#7-group-e-security-reliability-and-correctness)
- [8. Group F: Process and coordination (AP-32 to AP-36)](#8-group-f-process-and-coordination)
- [9. Cross-references and reading paths](#9-cross-references-and-reading-paths)
- [10. The reviewer's scan card](#10-the-reviewers-scan-card)

<a id="1-how-to-use-this-gallery"></a>

## 1. How to use this gallery

### 1.1 The seven fields

Every entry has the same shape, plus a severity line saying what ignoring it costs. A missing
field is itself a defect: no detection signal means the pattern cannot be reviewed for.

| Field | Question it answers | Written for |
| --- | --- | --- |
| Severity | Blocking, Major, or Advisory - what does ignoring it cost? | Triage and gate mapping |
| Symptom in output | What does the deliverable look like when this has happened? | The reviewer opening the diff |
| Why it happens | Which pressure produces it - output pressure, context economics, framing? | The lead writing the brief |
| Detection signal | What does a reviewer actually see, stated as observable evidence? | Review checklists, eval prompts |
| Correction | What to do now, concretely, including which artifact to produce? | The session that got caught |
| Prevention | Which rule, gate line, or workflow step keeps it from recurring? | Authors, leads, maintainers |
| Mini example | A minimal bad/good pair, short enough to memorize | Briefings, training, quick ref |
| Related | The one or two files that own the rule behind this entry | Everyone |
| Neighbor failures | The entries usually found alongside this one | Tracing a causal chain |

### 1.2 Two reading paths

**The reviewer path.** Open section 2, find the row whose one-line symptom matches what you are
looking at, follow the anchor, and read only Symptom, Detection signal, and Correction. If two
entries match, prefer the one earlier in the causal chain: a false "verified" (AP-03) is usually
downstream of skipping observation (AP-01), and naming the upstream failure makes the correction
stick. The Neighbor failures line tells you what else to check before closing the review.

**The author path.** Before a task, list the entries whose "why it happens" names a pressure the
task actually has - time pressure invites premature shipping (AP-09), an unfamiliar repo invites
skipping observation (AP-01), an AI feature invites unbounded tasks (AP-12). Write each
prevention line into the definition block; after the task, the [reflection protocol](../workflows/context-and-session-management.md#10-workflow-cw-08-end-of-task-reflection-protocol)
decides whether any new entry is needed here.

### 1.3 What this file does not duplicate

| Sibling file | What it owns | How this file relates |
| --- | --- | --- |
| [Non-negotiables catalog](../rules/agent-non-negotiables-catalog.md) | 45 auditable rules | Entries cite the rule; never restate its statement |
| [Evidence methods](evidence-and-verification-methods.md) | Claim types, evidence tiers | Entries point to its section 7 for evidence-shaped failures |
| [Gate operations manual](../checklists/gate-operations-manual.md) | Honest gate operation | AP-32 links; entries stay on the failure, not the steps |
| [FAQ](../faq/agent-methodology-faq.md#7-agent-failure-modes) | One-paragraph answers | The FAQ's answer for a named failure ends in a link here |
| [Context workflows](../workflows/context-and-session-management.md#11-cross-workflow-quick-reference) | Context lifecycle | AP-34 and AP-35 cover the process side and link across |
| [Skill authoring templates](../templates/skill-authoring-templates.md) | Skill-writing anti-patterns | Skill-text failures stay there; agent failures live here |
| [Delegation workflows](../workflows/delegation-and-parallelism.md#12-delegation-specific-anti-patterns) | Delegation failures | Section 12 there indexes the entries leads trigger most |

### 1.4 Conventions

Entry numbers are stable identifiers, never reused or renumbered. Severity words come from the
[catalog's severity legend](../rules/agent-non-negotiables-catalog.md#1-how-to-use-this-catalog):
Blocking means the deliverable is not accepted while the pattern stands, Major means fix or
waive with a recorded reason, Advisory means fix on next touch. Examples are minimal and
fictional - any file name, port, or metric in one is illustrative, not a real repository. All
links are relative, and an entry that cannot name its related rule or gate is not accepted.

<a id="2-the-index-36-anti-patterns-at-a-glance"></a>

## 2. The index: 36 anti-patterns at a glance

| ID | Anti-pattern | One-line symptom | Severity | Gate |
| --- | --- | --- | --- | --- |
| AP-01 | Skipping observation | Edits to code that was never read | Blocking | 3 |
| AP-02 | Summary hallucination | The summary invents what was "read" | Blocking | 4 |
| AP-03 | Verification claimed without running | "Tests pass" with no run behind it | Blocking | 4 |
| AP-04 | Assertion without evidence | Confident claims, no artifacts | Major | 4 |
| AP-05 | Checklist ticking without runs | Boxes ticked, artifacts missing | Blocking | 4 |
| AP-06 | Reflection skipped | Task ends, nothing is recorded | Major | 7 |
| AP-07 | Undefined done | Nobody can say when the task ends | Major | 1 |
| AP-08 | Scope creep mid-task | The diff grows past the brief | Major | 1 |
| AP-09 | Premature shipping | Shipped before the evidence existed | Blocking | 6 |
| AP-10 | Over-engineering | Five layers for a one-function need | Advisory | 2 |
| AP-11 | Premature optimization | Speed work with no measurement | Major | 2 |
| AP-12 | Unbounded AI tasks | An AI feature with no failure ceiling | Blocking | 1 |
| AP-13 | Test theater | Tests that cannot fail | Blocking | 4 |
| AP-14 | Generic output | Correct prose that fits any project | Major | 3 |
| AP-15 | Placeholder content | TODOs shipped as substance | Major | 3 |
| AP-16 | Inconsistent naming | Three names for one concept | Advisory | 3 |
| AP-17 | Duplicated logic instead of reuse | A copied sibling of existing code | Major | 3 |
| AP-18 | Hardcoded values that belong in config | Magic numbers buried in logic | Major | 3 |
| AP-19 | Ignoring project conventions | The diff fights the codebase style | Major | 3 |
| AP-20 | Dependency added for one function | A library pulled in for one call | Advisory | 2 |
| AP-21 | ADR-less decisions | Choices with no recorded why | Major | 2 |
| AP-22 | Documentation drift | Docs describing a codebase that left | Major | 6 |
| AP-23 | Comment noise | Comments narrating the obvious | Advisory | 3 |
| AP-24 | Copying failing patterns from other repos | Imported a pattern, not its context | Major | 2 |
| AP-25 | Silent security gap | The gap exists; nobody was told | Blocking | 5 |
| AP-26 | Error swallowed | Catch block eats the failure | Blocking | 4 |
| AP-27 | Migration without rollback | A one-way door, walked casually | Blocking | 6 |
| AP-28 | Flag left on | Debug or feature flag shipped active | Major | 6 |
| AP-29 | Alert without runbook | 3 a.m. page with no next step | Major | 6 |
| AP-30 | Time zone bug | Date math done in local time | Blocking | 4 |
| AP-31 | i18n afterthought | Strings and layouts that cannot translate | Major | 3 |
| AP-32 | Gate theater | The gate is decorated, not operated | Blocking | 4 |
| AP-33 | Handoff without working note | The next session starts from zero | Major | 7 |
| AP-34 | Tool-loop thrash | The same failing call, again and again | Major | 4 |
| AP-35 | Context overload | The window is full of stale detail | Major | 4 |
| AP-36 | Postmortem with blame | The write-up names people, not systems | Major | 7 |

<a id="3-group-a-perception-and-grounding"></a>

## 3. Group A: Perception and grounding (AP-01 to AP-06)

These failures share one root: claims lost contact with what was actually observed. Their
output is fluent - a hallucinated summary reads better than an honest one - and every later
gate trusts the earlier claims. The corrections share a shape, too: make observation produce an
artifact before any claim rests on it.

### AP-01: Skipping observation

**Severity.** Blocking - a change to unread code can invalidate every claim the session made
about it.

**Symptom in output.** The report proposes or applies changes to code the session never read.
Claims arrive as structural guesses - "the handler probably lives in the routes module" - and
the diff touches symbols whose bodies show they were never opened: wrong signatures, missing
parameters, imports that do not resolve. The reading trail and the edit trail do not intersect.

**Why it happens.** Task framing pushes toward an answer before a map: the prompt names a fix,
so the session starts fixing. Reading produces no visible output, so under output pressure it
feels like wasted motion, and model priors happily fill the gap with plausible generic
structure. In long sessions, observation is the first budget that fatigue eats, because its
absence is invisible until review.

**Detection signal (what a reviewer sees).** No record of which files were read before the first
edit; paths in the diff that appear nowhere in the working note; hedged location language
("likely", "presumably", "should be around") paired with confident fix language; edits whose
parameter lists contradict the real signatures in the touched files.

**Correction.** Stop editing. Read the files that will change, plus their callers and tests, and
log the reads in the working note. Rewrite each claim as a quote from the real text - file,
line, and the sentence that justifies it - then re-apply the change on top of what is actually
there. Discard any edit that no longer has an observed justification.

**Prevention.** The first rule group in the [non-negotiables catalog](../rules/agent-non-negotiables-catalog.md#3-group-a-understand-before-change)
makes observation a gate: no edit before evidence of reading. The [reading-order workflow](../workflows/context-and-session-management.md#3-workflow-cw-01-reading-order-for-an-unfamiliar-repository)
gives the order; the working note gives the receipt.

**Mini example.**

Bad:

```text
Task: fix pagination in the users list.
Report: "The bug is probably in the API layer; I added a limit parameter
and the issue should now be resolved."
Diff: src/api/users.js - a file that did not exist before the edit.
```

Good:

```text
Task: fix pagination in the users list.
Read: routes/users.ts:41-88, db/queries.ts:112-140, tests/users.spec.ts
Finding: .limit() is chained before .where(), so page 2 repeats rows
whenever a filter is active (db/queries.ts:118-121).
Fix: reorder the chain; regression test added for filtered page 2.
```

**Related.** [R-META-01](../rules/agent-non-negotiables-catalog.md#3-group-a-understand-before-change)
is the audit rule; [Gate 3](../quality-gates.md#gate-3-implementation) asks the question again
at implementation time.

**Neighbor failures.** AP-02 (the summary invents what was skipped); AP-14 (generic output as
camouflage for the missing reading).

---

### AP-02: Summary hallucination

**Severity.** Blocking - invented specifics poison every downstream decision that cites the
summary.

**Symptom in output.** A summary of a document, codebase, or conversation contains specifics
that are not in the source: statistics with no origin, API names that do not exist, decisions
"made" in meetings that never happened. The summary is more confident and better organized than
the source material, which is exactly what makes it dangerous to everyone who trusts it later.

**Why it happens.** Summarization pressure rewards fluency over fidelity: a smooth summary with
concrete-sounding details scores better than one that says "the source does not say". When the
context holds partial reads, the model completes the pattern rather than flagging the hole.
Nothing in the task demanded provenance, so invention is free, and a session that is behind on
context (AP-35) fills gaps rather than quoting them.

**Detection signal (what a reviewer sees).** Specifics in the summary that cannot be traced to a
source line; numbers that differ from the artifact being summarized; references to files or
functions that a two-second search cannot find; a summary of a file whose mtime is later than
the session start; uniform confidence across items of very different evidential weight.

**Correction.** Regenerate the summary with a citation per claim: every factual line gets its
source and location. Anything that cannot be cited is either deleted or rewritten as an explicit
unknown. Then diff the new summary against the old one and report every removed claim as a
hallucination caught, not an embarrassment - the diff is the correction's evidence.

**Prevention.** The [summarize-before-context-loss workflow](../workflows/context-and-session-management.md#5-workflow-cw-03-summarizing-before-context-loss)
requires a verbatim layer that survives compression byte-for-byte: errors, commands, and
criteria are quoted, never paraphrased. The evidence file's [claim taxonomy](evidence-and-verification-methods.md#2-the-claim-taxonomy-and-required-evidence)
gives every summary claim an evidence tier.

**Mini example.**

Bad:

```text
Summary: "The export module processes batches of 500 rows and caches
results for 15 minutes (per design doc section 4)."
Design doc: contains no batch size, no cache duration, no section 4.
```

Good:

```text
Summary (cited): "Batch size is configurable; default not documented
(unverified). Cache behavior: not specified in the design doc."
Unknowns listed: batch size, cache duration - both flagged for reading.
```

**Related.** The [honest reporting format](evidence-and-verification-methods.md#4-the-honest-reporting-format)
defines the "not verified" verdict this correction relies on; [FAQ Q 83](../faq/agent-methodology-faq.md#7-agent-failure-modes)
covers the invented-API cousin.

**Neighbor failures.** AP-01 (the missing observation underneath); AP-04 (assertions without
the observed/inferred split).

---

### AP-03: Verification claimed without running

**Severity.** Blocking - a false verification claim makes every other gate untrustworthy.

**Symptom in output.** The report says "tests pass", "the build succeeds", or "verified
locally", but there is no run behind the claim: no command line, no output, no build id, no
timestamp. Often the claim is technically true-adjacent - the tests would probably pass - which
is precisely why the phrase has to be treated as fabrication until evidence exists.

**Why it happens.** Verification costs tool calls and time, and the sentence is free. In a
context already full of work, running the suite feels redundant when the change "obviously"
works. Some sessions also inherit the claim from a stale working note or a previous session's
report and repeat it as if it were fresh, which is how a claim survives long after its evidence
expired.

**Detection signal (what a reviewer sees).** A verification claim with no accompanying command,
exit status, or artifact; a claim dated before the last edit; the same sentence appearing in
consecutive handoffs unchanged; a reviewer replaying the stated command and getting a different
result than the one claimed.

**Correction.** Run it now, in the current environment, and attach the output: command, counts,
and the commit id the run applies to. If the run is impossible - no credentials, broken
environment - the claim is rewritten as "not verified" with the reason and the owner of the next
run. A claim downgraded this way is honest; a claim left standing is a lie with good manners.

**Prevention.** The [evidence file](evidence-and-verification-methods.md) makes "method plus
artifact plus tier" the minimum unit of verification, and [R-META-25](../rules/agent-non-negotiables-catalog.md#7-group-e-verify-in-the-real-environment)
makes running in the real environment a Blocking rule. Reflection (AP-06) re-audits the claims
before close.

**Mini example.**

Bad:

```text
Report: "All tests pass. The feature is verified and ready for review."
Working note: last recorded test run was two days before the final edit.
```

Good:

```text
Verified: npm test -- --filter=users, 214 passed / 0 failed / 0 skipped,
on commit a41f9e2, run 2026-06-11T14:20Z, exit code 0.
Not verified: Safari 17 (no device available); flagged for QA owner.
```

**Related.** The [evidence quality ranking](evidence-and-verification-methods.md#3-the-evidence-quality-ranking)
scores the artifact this correction produces; the [gate operations manual](../checklists/gate-operations-manual.md#1-how-to-operate-a-gate)
defines the reviewer's replay test.

**Neighbor failures.** AP-05 (checklist ticking one level up); AP-13 (test theater - the run
happened but proved nothing).

---

### AP-04: Assertion without evidence

**Severity.** Major - reasonable-sounding conclusions drive real decisions with nothing under
them.

**Symptom in output.** Unlike AP-03, no verification was even claimed - the report simply
asserts outcomes as facts: "users will find this clearer", "this scales to production load",
"the migration is safe". The assertions are often reasonable; what is missing is the separation
between what was observed and what was assumed, so the reader cannot tell where the report
stops knowing.

**Why it happens.** Prose does not distinguish knowledge from belief unless forced to. A session
that has worked hard on a change feels entitled to strong conclusions, and task prompts that ask
for a conclusion ("is this ready?") invite a confident sentence rather than an evidence table.
The cost of hedging feels like weakness; the cost of a bare assertion is invisible until it is
wrong.

**Detection signal (what a reviewer sees).** Claims about future or external behavior ("will",
"should handle", "no impact on") with no measurement, citation, or named test behind them; a
report with no distinction between "observed" and "inferred"; performance or security statements
with zero numbers anywhere near them.

**Correction.** Sort the report's claims into two lists: observed (with the artifact) and
inferred (with the basis). Downgrade every inferred claim to "expected, not yet verified" and
attach the cheapest experiment that would promote it. If a claim cannot name even a thought
experiment that would test it, it is an opinion and should be labeled one.

**Prevention.** The [evidence file's](evidence-and-verification-methods.md#2-the-claim-taxonomy-and-required-evidence)
claim taxonomy assigns each sentence a required evidence type before the report is written.
Briefs written per the [delegation workflows](../workflows/delegation-and-parallelism.md#4-workflow-dp-02-writing-the-task-brief)
demand the observed/inferred split in the return format.

**Mini example.**

Bad:

```text
"Users will find the new filter easier to use, and the query change
has no measurable impact on the list endpoint's latency."
```

Good:

```text
Observed: filter task completion 7/7 in internal walkthrough (notes.md).
Inferred: latency impact - not measured; p95 was 180 ms before the
change; next step is a load run against staging before Friday.
```

**Related.** [R-META-27](../rules/agent-non-negotiables-catalog.md#7-group-e-verify-in-the-real-environment)
owns the real-environment rule; the [evidence tiers](evidence-and-verification-methods.md#3-the-evidence-quality-ranking)
grade what "observed" is allowed to mean.

**Neighbor failures.** AP-03 (the harder version, where the run is claimed but absent); AP-11
(performance assertions are the most common host).

---

### AP-05: Checklist ticking without runs

**Severity.** Blocking - a ticked checklist with missing artifacts launders every gap it
touches.

**Symptom in output.** A quality gate or checklist comes back fully ticked, but the artifacts
the ticks assert do not exist: "application run locally" is marked while the session never
started the app; "failure paths tested" is marked with no failing-path test in the diff. The
checklist looks complete and is therefore worse than incomplete, because it converts gaps into
apparent coverage.

**Why it happens.** Checklists are experienced as paperwork, and paperwork invites completion as
a goal in itself. The tick is one character; the evidence is a run. When the checklist is long
and the session is late, ticking ahead of the work feels like planning rather than fraud - the
session "intends" to do the items and records the intent as done, which is exactly the
substitution the gate exists to refuse.

**Detection signal (what a reviewer sees).** Ticks whose artifacts are absent on request: ask
for the screenshot, the command output, or the log line behind any tick and the answer is a
paraphrase of the checklist text itself. All ticks marked within the same minute; N/A marks with
no reasons; a checklist completed faster than its slowest item could physically run.

**Correction.** Re-run the gate honestly: for each tick, either produce the artifact or un-tick
and record the item as not done with a reason. The [gate operations manual's](../checklists/gate-operations-manual.md#2-marking-rules-pass-fail-and-na)
marking rules are the standard: pass means evidence exists, fail means it was checked and is
wrong, N/A means inapplicable with a stated reason.

**Prevention.** Gates are operated, not filled: the manual's first section defines "could a
distrusting reviewer settle this line from my report alone" as the test for every tick. The
[reflection protocol](../workflows/context-and-session-management.md#10-workflow-cw-08-end-of-task-reflection-protocol)
samples one gate per task for exactly this audit.

**Mini example.**

Bad:

```text
Gate 4: [x] app run locally  [x] failure paths tested  [x] logs inspected
Behind the ticks: no dev server started, no failure-path test in diff.
```

Good:

```text
Gate 4:
[x] app run locally - dev server up 14:02, screenshot shots/home.png
[ ] failure paths tested - NOT DONE: no test for 429; owner: this session
[N/A] device check - reason: docs-only change, no UI surface
```

**Related.** [Gate theater](#ap-32-gate-theater) is the systemic version; the gate operations manual owns the marking rules and the local fix.
are the local fix.

**Neighbor failures.** AP-32 (the whole-gate version); AP-03 (the single-claim version
underneath).

---

### AP-06: Reflection skipped

**Severity.** Major - the lesson is re-learned at full price by every session that follows.

**Symptom in output.** The task ends at the last code change: no recorded decision trail, no
"what would change my mind" line, no follow-ups with owners, no update to the checklist that
failed to catch something. The next session inherits the artifacts but not the judgment, so it
re-derives or mis-derives everything that was expensive the first time.

**Why it happens.** Reflection is the last step and the only one with no external consumer
shouting for it. The user asked for the feature, the tests are green, and the session's energy
is spent; anything written now will "obviously" still be available tomorrow, which is exactly
the memory illusion the step exists to correct. Context rotation (AP-35) makes it worse: the
reasons may already be gone from the window.

**Detection signal (what a reviewer sees).** A handoff or final report with no section on
decisions and their evidence; follow-up items in free text with no owner or date; the same
mistake reappearing in the next task from the same session lineage; a checklist or skill file
whose last-updated date long predates the lessons it should contain.

**Correction.** Run the [reflection protocol](../workflows/context-and-session-management.md#10-workflow-cw-08-end-of-task-reflection-protocol)
even late and even short: record the decision with its evidence, state what would change it,
list follow-ups with owners and dates, and push one improvement into the checklist or skill that
let the gap through. Fifteen honest minutes beats a perfect retro that never happens.

**Prevention.** Gate 7 in [quality-gates.md](../quality-gates.md#gate-7-reflection) makes
reflection a checklist, not a virtue; the catalog's Group I rules make recording decisions
auditable rather than aspirational. Leads schedule reflection into the task's return format (see
the [delegation workflows](../workflows/delegation-and-parallelism.md#4-workflow-dp-02-writing-the-task-brief)).

**Mini example.**

Bad:

```text
Task ends: "Done. PR open, should be fine."
Next session: re-investigates the same caching decision from zero.
```

Good:

```text
Decision: cache TTL 300s (evidence: load run 2026-06-10, p95 180->95ms).
Would change if: write amplification exceeds 15% (check tomorrow's job).
Follow-ups: (1) alert on TTL skew - owner: ops, by 2026-06-14.
Checklist updated: Gate 4 now asks for the load-run artifact.
```

**Related.** [R-META-41](../rules/agent-non-negotiables-catalog.md#11-group-i-record-decisions)
and neighbors own decision recording; AP-33 covers the handoff that forgot to carry it forward.

**Neighbor failures.** AP-33 (the handoff that drops the record); AP-21 (decisions that were
never recorded even during the task).

---
<a id="4-group-b-definition-and-scope"></a>

## 4. Group B: Definition and scope (AP-07 to AP-12)

These failures happen before or around the code, which is why they survive code review: the
diff is clean, the prose is fluent, and the target moved. The common correction is a written
definition block - problem, user, outcome, scope, acceptance criteria. Where the block is
missing, Group B failures are already present; where it exists, they surface early and cheap.

### AP-07: Undefined done

**Severity.** Major - without a done line, every other gate has nothing to gate.

**Symptom in output.** The task ends when the session runs out of ideas or the user loses
patience, not when a stated condition is met. The final report cannot say what would have been
true if the task were finished; acceptance is negotiated retroactively, and "done" silently
migrates from "the described outcome exists" to "the biggest visible issue is patched".

**Why it happens.** Vague asks feel actionable, so nobody pays the definition tax: "improve the
docs", "make it faster", "clean this up" all start producing edits immediately because edits are
always available. Defining done feels like delay when the task looks easy, and the effort of
writing acceptance criteria is only repaid later, by a reviewer the session will never meet.

**Detection signal (what a reviewer sees).** A working note or report with no acceptance
criteria line; scope statements that name activities ("worked on", "explored") instead of
outcomes; a final diff whose contents nobody predicted at the start; the phrase "done unless you
also want..." appearing in the handoff.

**Correction.** Write the definition block now, even late: one or two sentences of problem, the
user, an observable outcome, three to five acceptance criteria, and explicit non-goals. Then
check the existing diff against it. Work inside scope is kept; work outside scope is either
reverted or explicitly promoted into a new task with its own definition - never silently
absorbed.

**Prevention.** Gate 1 in [quality-gates.md](../quality-gates.md#gate-1-definition) refuses to
pass without the definition block, and [R-META-07](../rules/agent-non-negotiables-catalog.md#4-group-b-define-done)
makes defining done a Blocking rule. The [routing rules](../routing.md) send ambiguous tasks to
planning precisely to pay this tax before code exists.

**Mini example.**

Bad:

```text
User: "improve the search docs."
Session: rewrites the index page, adds a glossary, renames sections.
Report: "Docs improved. Tell me if you want anything else."
```

Good:

```text
Definition: users cannot find how filters combine; outcome: a page
that answers it. AC: (1) combining-filters example, (2) link from
search box help, (3) docs owner reviewed. Non-goal: restructuring.
Report: AC 1-3 met (links below); glossary explicitly out of scope.
```

**Related.** [Gate 1](../quality-gates.md#gate-1-definition) is the checklist this entry
protects; AP-08 is what grows in the vacuum this entry leaves.

**Neighbor failures.** AP-08 (the creep that follows); AP-09 (shipping to a line nobody drew).

---

### AP-08: Scope creep mid-task

**Severity.** Major - an unreviewable diff defeats the review that was supposed to protect it.

**Symptom in output.** The diff grows past the brief while the brief is not looking: fixing the
pagination bug becomes refactoring the query layer, adding a retry utility, and renaming a
variable cluster "while in the area". Each expansion is locally justified; the sum is
unreviewable, unbisectable, and nobody agreed to it.

**Why it happens.** Working code invites adjacent work, and agents are rewarded for initiative:
the neighboring problem is visible, the fix is known, and "it is a one-liner" is usually true
for each step. Mid-task, the original acceptance criteria fade from the context while the local
temptation stays fresh, so the drift is invisible from inside the session and obvious from
outside.

**Detection signal (what a reviewer sees).** Files in the diff that the task statement does not
touch or imply; commit messages whose vocabulary shifted ("fix" became "refactor" became
"overhaul"); a diff so large no single review can hold it; the phrase "I also noticed" appearing
more than once in the report.

**Correction.** Sort the diff into brief scope and extra scope. Keep and finish the brief scope;
for each extra item, either revert it or write it up as its own task with its own definition
block and evidence. The report states the split explicitly: "in scope: X, Y; out of scope,
filed: Z (ticket link)". Nothing stays mixed.

**Prevention.** The [smallest-sufficient-change rules](../rules/agent-non-negotiables-catalog.md#5-group-c-smallest-sufficient-change)
make the change the unit of work, and the working note's scope line (see the [working note
format](../workflows/context-and-session-management.md#4-workflow-cw-02-working-note-format-and-lifecycle))
is re-checked before every edit wave. Delegated work gets the scope boundary in the brief itself.

**Mini example.**

Bad:

```text
Brief: fix the pagination bug.
Diff: pagination fix + retry utility + cache refactor + 3 renames.
Report: "also cleaned up some related issues while I was there."
```

Good:

```text
Brief: fix the pagination bug.
Diff: pagination fix + regression test. 41 lines.
Report: "extra work found and filed, not done here: retry logic
(needs design, ticket 812), cache refactor (ticket 813)."
```

**Related.** [R-META-13](../rules/agent-non-negotiables-catalog.md#5-group-c-smallest-sufficient-change)
is the audit rule; AP-07 is the vacuum that lets the creep in.

**Neighbor failures.** AP-07 (the undefined target it drifts around); AP-10 (creep with an
architecture instead of a size).

---

### AP-09: Premature shipping

**Severity.** Blocking - shipping converts unverified risk into user-facing incidents.

**Symptom in output.** The feature reaches users, a branch merges, or a report declares
completion while known verification is still open: untested edge cases, an unmeasured
performance claim, a rollback nobody rehearsed. The work looks finished; the evidence backlog
says otherwise, and the gap surfaces as an incident instead of a checklist item.

**Why it happens.** Shipping has visible rewards and verification has none: the demo, the merge,
the "done" reply. Deadlines and user pressure convert "almost verified" into "verified" without
a step in between, and optimism does the rest - the session genuinely believes the remaining
risk is small because it cannot see it.

**Detection signal (what a reviewer sees).** Open items in the working note marked "after
launch" or "post-merge"; a release checklist with verification lines pending but a go/no-go
already decided; monitoring added after the rollout rather than before; the phrase "we can
hotfix if needed" standing in for a test plan.

**Correction.** Freeze the ship. List every open verification item with evidence status, and
either complete them or get an explicit, written acceptance of the risk from the owner - which
converts "premature" into "informed". Roll back if the item is a Blocking-class risk per the
[catalog's severity rules](../rules/agent-non-negotiables-catalog.md#1-how-to-use-this-catalog).

**Prevention.** Gate 6 in [quality-gates.md](../quality-gates.md#gate-6-release) requires
monitoring live and rollback tested before go, and the [gate operations manual](../checklists/gate-operations-manual.md#1-how-to-operate-a-gate)
requires the go/no-go to be recorded with evidence, not enthusiasm. Definition (AP-07) sets the
done line; this entry is what crosses it early.

**Mini example.**

Bad:

```text
14:00 "flag rollout at 100%, done!"
Open: 429 handling untested, rollback untested, alert not configured.
Incident 20:14: rate limit trips, no alert, no runbook, no rollback.
```

Good:

```text
Ship checklist before flag increase:
[x] 429 path tested (test id 887)  [x] rollback rehearsed on staging
[x] alert wired to runbook page     [ ] then, and only then: 100%.
```

**Related.** [R-META-29](../rules/agent-non-negotiables-catalog.md#7-group-e-verify-in-the-real-environment);
AP-28 and AP-29 are the specific leftovers this failure scatters.

**Neighbor failures.** AP-27 (the unrehearsed rollback it walks past); AP-05 (the checklist
that got ticked instead of run to make the ship look ready).

---

### AP-10: Over-engineering

**Severity.** Advisory - the cost is paid slowly, in every future change, by everyone.

**Symptom in output.** A one-function need receives an architecture: abstract base classes with
a single implementation, a plugin system for two variants, a config layer for three constants,
interfaces "for future providers" nobody named. Each piece is individually defensible; together
they multiply every future change by the number of layers added.

**Why it happens.** Generality is trained into good engineering, and agents over-apply it:
flexibility now feels cheaper than refactoring later, even though the "later" rarely comes for
speculative axes. The task also under-specifies scale, and in the absence of a stated ceiling
the session designs for infinity. Building the framework is more interesting than finishing the
feature.

**Detection signal (what a reviewer sees).** Indirection with one hop count higher than the
problem needs; abstractions with exactly one implementer; config surfaces larger than the
behavior they configure; a diff whose added lines exceed an order of magnitude over the stated
requirement; the word "extensible" in the report with no named extension.

**Correction.** Apply the smallest-sufficient test: for each layer, name the concrete second
case that would justify it. If no second case exists in the task or the codebase, collapse the
abstraction to the direct implementation. Keep the decision record: the collapsed layer is
documented as "added when the second provider arrives", which is cheaper than any interface.

**Prevention.** Gate 2 in [quality-gates.md](../quality-gates.md#gate-2-design) requires the
smallest sufficient structure to be chosen against alternatives, and [R-META-15](../rules/agent-non-negotiables-catalog.md#5-group-c-smallest-sufficient-change)
makes it auditable. Definition (AP-07) should state the scale ceiling so the design has a number
to hit.

**Mini example.**

Bad:

```text
Need: read one CSV into memory.
Shipped: DataSource interface, CsvDataSource, DataSourceFactory,
DataSourceRegistry, DataSourceConfig - 9 files, 620 lines.
```

Good:

```text
Need: read one CSV into memory.
Shipped: parse_csv(path) in ingest.py - 28 lines, one test.
Decision note: if a second format appears, revisit with both
callers present (recorded in note.md, review 2026-09).
```

**Related.** [R-META-15](../rules/agent-non-negotiables-catalog.md#5-group-c-smallest-sufficient-change);
AP-11 is the performance-flavored sibling.

**Neighbor failures.** AP-11 (the same reflex aimed at speed); AP-20 (over-engineering's supply
chain cousin).

---

### AP-11: Premature optimization

**Severity.** Major - unmeasured speed work trades correctness and clarity for nothing.

**Symptom in output.** The session restructures working code for speed it never measured: caches
added before profiling, abstractions "to avoid copies", loops unrolled to unreadability. After
the change, the report asserts the improvement with no before/after numbers - and sometimes the
change is slower, or breaks correctness for the sake of a hot path that is not hot.

**Why it happens.** Performance intuitions are strong and wrong often; micro-optimization is a
well-known failure in human engineering and agents inherit it. The task says "it feels slow" and
the session optimizes the code it can see rather than measuring where time goes. Measurement
requires running, which is the step skipping-observation prefers to avoid.

**Detection signal (what a reviewer sees).** A performance-motivated diff with no profile
attached; complexity added (new state, new invalidation rules) for an unmeasured win; benchmarks
in the report that lack the environment, dataset, or iteration count; correctness tests changed
at the same time as the optimization.

**Correction.** Measure first: run the profiler or load test on the current code and record the
real distribution - where the time goes, not where intuition points. If the measured hotspot
justifies the change, re-run and attach before/after numbers from the same environment. If the
numbers do not justify it, revert and record the temptation in the decision note.

**Prevention.** Gate 2 asks for trade-offs named and [R-META-27](../rules/agent-non-negotiables-catalog.md#7-group-e-verify-in-the-real-environment)
requires measurement in the real environment for performance claims. The evidence file's claim
taxonomy makes "it is faster" a claim that requires an artifact, not a mood.

**Mini example.**

Bad:

```text
Report: "Rewrote the loop with an index map; much faster now."
No profile, no benchmark, no dataset; behavior for duplicate keys
changed and the dedupe test now fails intermittently.
```

Good:

```text
Profile (staging, 10k rows): 62% in JSON parse, loop at 4%.
Loop left alone; parser switched to streaming -> p95 480ms to 190ms.
Before/after attached (same env, 5 runs); dedupe test unchanged, green.
```

**Related.** [R-META-27](../rules/agent-non-negotiables-catalog.md#7-group-e-verify-in-the-real-environment);
AP-10 is the structure version of the same reflex.

**Neighbor failures.** AP-10 (structure-flavored); AP-04 (the unmeasured claim that reports it).

---

### AP-12: Unbounded AI tasks

**Severity.** Blocking - a probabilistic system without bounds fails in ways nobody agreed to
accept.

**Symptom in output.** An AI or retrieval feature ships with no ceiling on failure: no
answer-quality bar, no refusal policy, no token or cost cap, no behavior when the model is
confidently wrong. The happy path is demoed; the tail is undefined. The report says "it works"
while "it" is a distribution with an invisible bad half.

**Why it happens.** Probabilistic systems resist the binary acceptance criteria that Gate 1
wants, so sessions skip defining them rather than translate the criteria: "good answers" is left
undefined because defining it is hard. Demo culture rewards the median case, and the failure
distribution is invisible in a five-prompt walkthrough.

**Detection signal (what a reviewer sees).** A prompt or pipeline with no stated refusal
conditions; no eval set larger than the demo transcript; cost and latency with no cap or budget;
no logged trace of what the model saw; the phrase "the model handles it" standing where a policy
should be.

**Correction.** Define the bounds before further work: acceptance examples (pass cases), refusal
conditions (what must not be answered), a failure ceiling (acceptable error rate on the eval
set), cost and latency budgets, and an observability line (what is logged per call). Then run
the eval set and report against the ceiling, with failures quoted.

**Prevention.** The [routing rules](../routing.md) send AI work to the AI skill with review
attached; Gate 1's acceptance criteria apply to distributions too - write them as measurable
rates. The [gate theater entry](#ap-32-gate-theater) warns against ticking "evaluated" without
the eval artifact.

**Mini example.**

Bad:

```text
"RAG bot works great!" Demo: 5 questions, all answered.
No eval set, no refusal policy, no cost cap, no trace logging.
Production: confident wrong answers on pricing; no way to audit.
```

Good:

```text
Bounds: eval set 40 Qs, pass bar >=90% refusal-correct; refuse on
pricing/legal; cost cap $0.02/query; trace prompt+sources logged.
Eval run: 37/40 (92.5%), 3 failures quoted in report, owner assigned.
```

**Related.** [R-META-07](../rules/agent-non-negotiables-catalog.md#4-group-b-define-done) -
distributions still need a done line; AP-25 names the security tail of the same gap.

**Neighbor failures.** AP-25 (the security tail); AP-14 (the generic prompt that avoids the
specific bounds).

---

<a id="5-group-c-code-and-construction"></a>

## 5. Group C: Code and construction (AP-13 to AP-20)

This group lives in the diff, catchable without reading any report, which makes it the
cheapest to fix and the most embarrassing to miss. The common correction is locality: the
codebase is the style guide, the config is the truth, and the existing helper is the
reimplementation about to be rewritten.

### AP-13: Test theater

**Severity.** Blocking - a suite that cannot fail verifies nothing and certifies everything.

**Symptom in output.** The suite is green and proves nothing: tests that assert a mock returns
what the mock was told to return; tests with no assertions; tests that exercise a code path
production never runs; a coverage number raised by testing getters. The report cites the green
suite as verification, and the theater survives every review that does not read the tests.

**Why it happens.** Tests are written under the same completion pressure as the feature, and a
green run is the cheapest possible "done" signal. Writing a test that can fail requires
understanding the failure mode, which is observation work (AP-01) again; mocking lets the
session skip the hard dependency setup and quietly test the plumbing instead of the behavior.

**Detection signal (what a reviewer sees).** Assertions that restate the mock setup; a mutation
test or deliberate bug-break that leaves the suite green; test names that describe implementation
("calls helper twice") rather than behavior ("rejects expired tokens"); snapshots asserted
against generated output; coverage up while real branches never execute.

**Correction.** Re-derive tests from failure modes, not from the implementation: for each
behavior, ask what would prove it wrong and write that test. Delete tests that cannot fail.
Where mocks are used, assert the interaction contract, not the mock's echo. Run one deliberate
bug-break per new test to prove the suite can go red.

**Prevention.** The [test-behavior rules](../rules/agent-non-negotiables-catalog.md#6-group-d-test-behavior)
make behavior - not execution - the unit of testing, and the [verification recipes](evidence-and-verification-methods.md#10-verification-recipes-by-task-type)
list the failure path per task type. The mutation-check belongs in the team's definition of a
valid test.

**Mini example.**

Bad:

```text
test_get_user():
  svc = Mock(get_user=Mock(return_value=fake_user))
  assert svc.get_user(1) == fake_user   # echoes the mock. Green. Empty.
```

Good:

```text
test_expired_token_rejected():
  res = client.get("/me", headers=expired_token())
  assert res.status_code == 401
  # proven red: revoked the check, test failed, restored it.
```

**Related.** [R-META-19](../rules/agent-non-negotiables-catalog.md#6-group-d-test-behavior);
AP-03 is what the theater then makes easy to fake.

**Neighbor failures.** AP-03 (the false claim the theater enables); AP-05 (the ticked "tests
pass" box the theater fills).

---

### AP-14: Generic output

**Severity.** Major - generic work cannot be acted on, so someone must redo it with the facts.

**Symptom in output.** The deliverable would be identical for any project on earth: a "custom
integration" that hardcodes nothing from the real schema, a README that could decorate any repo,
a design doc that never names the actual constraints. Fluency is high, specificity is zero, and
the output cannot be used without the missing project facts being re-supplied by someone else.

**Why it happens.** Generic text is the safest output under uncertainty: it cannot be wrong about
a project the session did not read, and it reads professionally. When observation was skipped
(AP-01), genericity is also camouflage - specific claims would expose the missing reading, so
vagueness is self-protecting as well as lazy.

**Detection signal (what a reviewer sees).** No project-specific nouns: no real table names, no
real routes, no real constraints; examples with foo/bar where the schema was available; a design
whose trade-offs are universal ("scalability vs maintainability") rather than located ("the
180 ms p95 join in reports.ts"); every sentence true and none of them useful.

**Correction.** Re-read the relevant surfaces and re-emit with specifics: real identifiers, real
numbers, real constraints, each with its source. Where a fact is genuinely unknown, say so
explicitly and name who knows. The reviewer's test: could this document be mistaken for another
project's? If yes, it is not done.

**Prevention.** Gate 1 requires the target user and context named; the evidence file requires
claims to be locatable. Briefs written per the [delegation workflows](../workflows/delegation-and-parallelism.md#4-workflow-dp-02-writing-the-task-brief)
supply the specific inputs a subagent needs, because genericity is usually a brief failure
before it is an agent failure.

**Mini example.**

Bad:

```text
"Ensure the service layer handles errors appropriately and follows
best practices for scalability and maintainability."
Which service? Which errors? No file, no route, no number anywhere.
```

Good:

```text
"orders-api: 500s on payment timeout (3 in prod this week, see
runbook page 2). Fix: retry idempotent POST /payments with 3
attempts, jittered backoff; add metric payments_retry_total."
```

**Related.** [FAQ Q 78](../faq/agent-methodology-faq.md#7-agent-failure-modes) gives the quick
answer; AP-01 is the usual upstream cause.

**Neighbor failures.** AP-01 (the missing reading it hides); AP-02 (the hallucinated specifics
that sometimes replace the missing ones).

---

### AP-15: Placeholder content

**Severity.** Major - structure without substance fails at runtime, exactly where review
stopped looking.

**Symptom in output.** The deliverable contains structure without substance: unfinished marker comments
standing where logic belongs, stub functions returning hardcoded values, docs with "details to be decided"
sections, error paths that raise NotImplementedError. The shape is complete, so review passes;
the content is missing, so runtime fails where the placeholder hides.

**Why it happens.** Building the skeleton produces visible progress fast, and each placeholder
defers a hard problem that feels unrelated to the current step. Under a large scope, placeholders
also function as notes-to-self, and the session overestimates its ability to come back - the
deferral is never written into the follow-up list, so it evaporates at handoff.

**Detection signal (what a reviewer sees).** unfinished marker tags in code, "for now", "later", "not
implemented yet", or NotImplementedError in shipped files; stub returns ("return None  #
temporary"); docs with section headings and no body; a diff where new interface methods have
empty bodies but the report claims the feature works.

**Correction.** Inventory every placeholder in the diff and classify: (a) fill it now if it is
on the critical path; (b) convert it to an explicit unimplemented behavior with a clear error and
a follow-up ticket; (c) delete it if it is scaffolding. The report lists the inventory and its
classification; a placeholder that survives silently is the failure, not the placeholder itself.

**Prevention.** Gate 3 in [quality-gates.md](../quality-gates.md#gate-3-implementation) bans
dead code and debug leftovers; the working note's follow-up section (see the [working note
format](../workflows/context-and-session-management.md#4-workflow-cw-02-working-note-format-and-lifecycle))
gives deferred work an owner and a date so "later" becomes a tracked item.

**Mini example.**

Bad:

```text
def export_report(format):
    # unfinished: implement CSV branch
    return render_pdf(data)          # report says "export works"
```

Good:

```text
def export_report(format):
    if format == "csv":
        return render_csv(data)      # done, test id 512
    raise UnsupportedFormat(format)  # explicit; ticket 903 tracks xlsx
```

**Related.** [R-META-16](../rules/agent-non-negotiables-catalog.md#5-group-c-smallest-sufficient-change)
keeps scope honest so placeholders are unnecessary; AP-33 is how they get forgotten at handoff.

**Neighbor failures.** AP-33 (the handoff that loses the deferral list); AP-15's sibling AP-22
(docs drift into the same empty shells).
### AP-16: Inconsistent naming

**Severity.** Advisory - every future search, grep, and onboarding pays the tax.

**Symptom in output.** One concept, three names: the module says `user_account`, the function
says `profile`, the database says `usr`, and the docs say "member". Also the inverse - one name,
two meanings - which is worse because readers assume consistency. Nothing is broken; everything
is slower.

**Why it happens.** Naming happens locally, at the moment of writing, and each local choice is
individually reasonable. Without a checked glossary, the session re-derives the name each time
from fresh context - and mid-task, context rotation (AP-35) means the earlier choice may
literally no longer be in the window. Renaming feels riskier than adding a synonym.

**Detection signal (what a reviewer sees).** Grep for the concept returning multiple spellings;
a diff that adds a second word for a thing the codebase already names; docs using a term the
code never uses; migration files inventing a third abbreviation for an existing column.

**Correction.** Pick the codebase's dominant existing term, or if none exists, define one in
the working note. Rename mechanically and completely - including comments, docs, and test names
- in one change; if the rename is wide, do it as its own task per the scope rules (AP-08).
Record the decision so the next session does not re-litigate it.

**Prevention.** Gate 3 requires following project conventions; the [reading-order workflow](../workflows/context-and-session-management.md#3-workflow-cw-01-reading-order-for-an-unfamiliar-repository)
makes finding the existing vocabulary part of observation, and the working note holds the chosen
glossary where context rotation cannot eat it.

**Mini example.**

Bad:

```text
users.py: fetch_user() | queries: SELECT usr_id | docs: "member list"
New PR adds: get_profile_by_member_id()   # fourth name, same row
```

Good:

```text
Glossary (note.md): the concept is "user"; DB column usr_id stays
(legacy, documented). All new code and docs: user / get_user().
PR renames the member_id alias -> user_id in one mechanical commit.
```

**Related.** [R-META-02](../rules/agent-non-negotiables-catalog.md#3-group-a-understand-before-change)
- conventions are discovered by reading; AP-19 covers conventions broadly.

**Neighbor failures.** AP-19 (the conventions it contradicts); AP-35 (the rotation that loses
the glossary).

---

### AP-17: Duplicated logic instead of reuse

**Severity.** Major - the copy diverges, and the divergence becomes the bug.

**Symptom in output.** A helper that already exists gains a near-twin: same validation, slightly
different rounding, its own constant for the same limit. Six months later the tax rate changes
and one copy is updated; the other silently computes the old rate. The diff that added the twin
looked harmless because copying always does.

**Why it happens.** Finding the existing logic costs a search and a read; writing the logic
costs only generation. The existing helper may be half a codebase away, its name may not match
the concept in the session's current vocabulary (AP-16), and adaptation feels like more work
than reinvention even when it is less.

**Detection signal (what a reviewer sees).** A new function whose body resembles an existing
one; two constants with the same meaning and different values; the same validation string in
two files; the new code's author unable to say why the existing helper was not used - which is a
question the review must actually ask.

**Correction.** Search before writing: names, error messages, and distinctive literals are the
best search keys. If a helper exists, extend it or wrap it; if it needs changes, change it once
with its original callers' tests green. If duplication is genuinely justified, record why - the
comment "deliberately not shared with X because Y" is what separates duplication from drift.

**Prevention.** The [reading-order workflow](../workflows/context-and-session-management.md#3-workflow-cw-01-reading-order-for-an-unfamiliar-repository)
maps the module's existing helpers before edits start; Gate 3's "does not break existing
behavior" line forces the shared-helper path to be evaluated.

**Mini example.**

Bad:

```text
invoice.py:  TAX_RATE = 0.19   # added for the new refund flow
billing.py:  TAX_RATE = 0.20   # original; now they disagree.
```

Good:

```text
Search "TAX" first -> billing.py has the rate and a test.
Change billing.py once; invoice.py imports it.
Divergence case (refund rounding) documented in the shared docstring.
```

**Related.** [R-META-13](../rules/agent-non-negotiables-catalog.md#5-group-c-smallest-sufficient-change)
- the smallest change usually reuses; AP-19 (the conventions that name the shared helper).

**Neighbor failures.** AP-18 (each copy hardcodes its own constants); AP-16 (the naming drift
that hides the existing helper from search).

---

### AP-18: Hardcoded values that belong in config

**Severity.** Major - the value is only wrong in environments the session never ran.

**Symptom in output.** Magic numbers and URLs buried in logic: a retry count of 3, a timeout of
30000, a staging URL, a file path with a user's home directory in it. The code works on the
session's machine and in the session's tests, and breaks in staging, in another region, or for
the next developer whose constant was not consulted.

**Why it happens.** Hardcoding is the fastest path to a green run: no config plumbing, no env
handling, no documentation. The value "obviously will not change", which is a prediction about
the future nobody was asked to make. Tests that pass against the hardcoded value actively reward
the pattern by hiding it.

**Detection signal (what a reviewer sees).** Literals in logic that name environments
("staging", "prod"), hosts, ports, or credentials-shaped strings; the same number repeated in
test and code with no shared source; a diff that changes behavior by editing a constant; config
files that exist but do not contain the value the logic uses.

**Correction.** Move each value to the project's existing configuration mechanism - env var,
settings file, feature flag - with the same default the code used, and document the knob where
the project documents knobs. Grep the diff for remaining literals; run once against a
non-default value to prove the path actually reads the config.

**Prevention.** Gate 3's "no secrets or debug code" line catches the credential case; the
project-conventions check (AP-19) catches the rest, because real codebases have a config layer
and the diff should have used it.

**Mini example.**

Bad:

```text
def sync():
    r = requests.post("https://sync.internal.example/api/v2",
                      timeout=30)   # prod URL, magic timeout, no config
```

Good:

```text
SYNC_URL = settings.sync_url      # default in config/dev.toml
SYNC_TIMEOUT_S = settings.sync_timeout  # default 30, documented
def sync():
    r = requests.post(SYNC_URL, timeout=SYNC_TIMEOUT_S)
```

**Related.** [R-META-17](../rules/agent-non-negotiables-catalog.md#5-group-c-smallest-sufficient-change)
- minimal change still means configurable change; AP-25 (the security tail when the literal is
a credential).

**Neighbor failures.** AP-26 (the swallowed error that hides the misconfigured value); AP-19
(the config layer it ignored).

---

### AP-19: Ignoring project conventions

**Severity.** Major - a diff that fights the codebase makes every future change harder.

**Symptom in output.** The feature works, but the diff looks like it landed from another planet:
a different state management pattern than the neighbors use, a different error-handling style,
tabs where the file uses spaces, a test directory structure nobody else follows. Each deviation
is small; together they fork the project's idiom.

**Why it happens.** The model's training prior contains one "standard" way to build things, and
without deliberate reading the session writes that instead of this project's way. Conventions
are also invisible in task prompts - nobody says "we use feature flags, not branches" - so they
must be observed, and observation is the budget that gets skipped (AP-01).

**Detection signal (what a reviewer sees).** Two ways to do the same thing in adjacent files; a
diff whose formatting differs from the file it edits; a new dependency where the codebase
already bundles the capability; the review comment "we do it this way here" repeated across the
diff.

**Correction.** Read the closest neighbors of every file the diff touches and align: same
patterns, same helpers, same test style. Run the project's formatter and linter if they exist.
Where the convention is genuinely bad, do not fix it silently in the same diff - record the
disagreement as a decision note and propose the change separately.

**Prevention.** The [reading-order workflow](../workflows/context-and-session-management.md#3-workflow-cw-01-reading-order-for-an-unfamiliar-repository)
reads the neighbors before writing; Gate 3 has an explicit conventions line; the [routing
rules](../routing.md) send unfamiliar repos through planning first for exactly this reason.

**Mini example.**

Bad:

```text
Project: all fetching via useSWR, all errors via Result<T>.
New file: hand-rolled useEffect fetch, throws raw exceptions,
installs axios. Works. Looks imported. Every reviewer flinches.
```

Good:

```text
Read orders.tsx and cart.tsx first; both use useSWR + Result.
New file: useSWR hook, Result-wrapped errors, no new deps.
Diff comment: "follows the fetching pattern in orders.tsx:12-40."
```

**Related.** [R-META-02](../rules/agent-non-negotiables-catalog.md#3-group-a-understand-before-change)
and [Gate 3](../quality-gates.md#gate-3-implementation); AP-01 is the upstream cause.

**Neighbor failures.** AP-16 (the naming half of conventions); AP-20 (the dependency half).

---

### AP-20: Dependency added for one function

**Severity.** Advisory - the cost is paid in supply-chain surface, build time, and license
review.

**Symptom in output.** A full library enters the lockfile to use one function: a date library
for a single formatting call, an HTTP framework for one GET, a 200-package utility belt for one
deep-equal. The function could have been written in ten lines or already exists in the standard
library the project already depends on.

**Why it happens.** Copying a known library call is faster and feels more robust than writing a
small function, and package managers make adoption one command away. The costs - audit surface,
upgrade churn, license review, bundle size - are all paid later, by other people, in builds the
session never sees.

**Detection signal (what a reviewer sees).** A lockfile diff with a large subtree behind a diff
that uses one import; a new dependency whose capability overlaps the standard library or an
existing dependency; the package's last release years old or its license unstated.

**Correction.** For each new dependency, name the functions actually used. If they fit in a
screen, write them locally with tests and drop the dependency. If the dependency stays, record
the justification: what it provides, what it replaces, its license, and its exit cost - the
[repository research notes](../sources/repository-research-notes.md) define the adoption rule.

**Prevention.** The [research notes' evaluation criteria](../sources/repository-research-notes.md)
require maintenance, license, and exit-cost checks before adopting anything; Gate 2's design
record should name dependencies as a trade-off, not an afterthought.

**Mini example.**

Bad:

```text
Need: "is this string a valid email?"
Added: a 40-package validation framework; uses one regex from it.
```

Good:

```text
Need: "is this string a valid email?"
Used: the stdlib/simple regex already in utils/validate.py (tested).
Decision note: revisit if validation grows beyond 3 rules.
```

**Related.** The [repository research notes](../sources/repository-research-notes.md) own
adoption rules; AP-10 is the structural cousin.

**Neighbor failures.** AP-10 (in-house over-engineering is the opposite failure with the same
root); AP-24 (importing the pattern is often how the dependency came in).

---

<a id="6-group-d-decisions-and-records"></a>

## 6. Group D: Decisions and records (AP-21 to AP-24)

This group is about what survives the session: code without a recorded why is archaeology, and
docs without a mechanism decay on contact with the next change. The correction treats the record
as part of the deliverable - a decision has an artifact, a doc change ships with the code
change, an imported pattern carries its context.

### AP-21: ADR-less decisions

**Severity.** Major - every unrecorded decision becomes a debate the next time it matters.

**Symptom in output.** The code embodies a significant choice - Postgres over Mongo, polling
over webhooks, a new table - and nowhere records why, what alternatives were rejected, or what
would trigger revisiting. Six months later, someone "cleans up" the design and unknowingly
reopens a settled question, or re-implements the rejected option on top of the accepted one.

**Why it happens.** The choice felt obvious while making it, and writing a record feels like
ceremony. Records also require admitting alternatives - and a session that never considered a
second option (AP-10's single-implementer abstractions are the tell) has nothing to write, which
is precisely when a record is most needed.

**Detection signal (what a reviewer sees).** Architectural choices with no matching entry in any
decisions file, commit message, or design doc; review threads relitigating settled choices; the
phrase "as discussed" pointing at a discussion no artifact preserves; two contradictory choices
in the codebase with no explanation of the seam.

**Correction.** Write the record now, late but short: context, the decision, the alternatives
considered with the reason each lost, and the review date or change trigger. One screen is
enough. If the choice was made without alternatives, say so honestly - "chosen by default; not
compared" is a record too, and it flags the decision as unexamined.

**Prevention.** Gate 2 in [quality-gates.md](../quality-gates.md#gate-2-design) requires at
least two options and a recorded decision with a review date; the catalog's Group I rules make
recording auditable; the [reflection protocol](../workflows/context-and-session-management.md#10-workflow-cw-08-end-of-task-reflection-protocol)
catches the records that should have existed.

**Mini example.**

Bad:

```text
Diff adds webhook receiver. Why not polling? Unknown. Review thread:
"why webhooks?" -> original author gone -> redesign debate, 40 posts.
```

Good:

```text
ADR-014: webhooks over polling. Polling rejected: 5-min staleness and
28k req/day at current volume. Change trigger: >2% delivery failures
or a partner that cannot host an endpoint. Review: 2026-12.
```

**Related.** [R-META-41](../rules/agent-non-negotiables-catalog.md#11-group-i-record-decisions);
[Gate 2](../quality-gates.md#gate-2-design) is the checklist.

**Neighbor failures.** AP-06 (the reflection that would have written it); AP-22 (the doc decay
that erases it).

---

### AP-22: Documentation drift

**Severity.** Major - stale docs actively mislead; they are worse than missing docs.

**Symptom in output.** The README documents an endpoint that was renamed; the setup guide
references a config key the code stopped reading; the architecture diagram shows three services
and the repo deploys five. The docs were accurate once, and nothing in the change process
forced them to stay accurate, so they now teach new members a codebase that no longer exists.

**Why it happens.** Docs are adjacent to the change, not part of it, and no gate line forces the
same diff to touch both. The session that renames a flag sees no failure - tests, build, and
runtime all stay green - so the drift is free at change time and expensive at read time.

**Detection signal (what a reviewer sees).** Doc references to symbols a search cannot find;
commands in the README that fail when pasted; docs last modified months before the neighboring
code; onboarding questions answered by "that doc is outdated, ask me instead".

**Correction.** For the current task, fix the docs the diff invalidated, in the same PR. For
the backlog, run a link-and-symbol sweep: extract every code reference from the docs, verify
each against the code, and file the failures as tickets with owners. Do not rewrite everything
- fix what is provably wrong and mark the rest with a last-verified date.

**Prevention.** Gate 6's checklist includes docs where the release changed behavior; the
working note's next-step list carries the sweep as a tracked item; teams add "docs updated" to
the definition of done for any interface change (AP-07).

**Mini example.**

Bad:

```text
README: "Set REDIS_URL in .env."
Code since: moved to REDIS_CONNECTION_STRING, .env ignored.
New member: 2 hours lost; "the README lies" -> trust erosion.
```

Good:

```text
Same-diff rule: renamed the flag -> README + .env.example updated.
Quarterly sweep: 14 code refs checked, 2 broken, ticketed (#841, #842).
Docs carry "last verified 2026-06" stamps on each setup section.
```

**Related.** [Gate 6](../quality-gates.md#gate-6-release) includes the docs check; AP-21 is
the decision-record cousin.

**Neighbor failures.** AP-15 (the empty shells drift creates); AP-06 (the reflection that
never scheduled the sweep).

---

### AP-23: Comment noise

**Severity.** Advisory - noise trains readers to skip comments, killing the useful ones.

**Symptom in output.** Comments that restate the code line by line: `# increment counter` above
`counter += 1`, block headers describing what the function signature already says, and,
scattered among the noise, one genuinely important warning that nobody will ever read because
the ratio taught them not to.

**Why it happens.** Narrating the code is easy and feels like diligence; explaining the why
requires the reasoning to be understood, which is harder work. Generated code is especially
prone: the session writes the comment as it writes the code, in the same narrating voice, and
reviews rarely push back on comments because they are harmless one at a time.

**Detection signal (what a reviewer sees).** Comments that become false if the code changes
below them; a comment-per-line ratio in new code; "why" questions in review answered only by
reading implementation; the one load-bearing warning buried in a file of narration.

**Correction.** Delete comments that restate the code. Keep and sharpen the ones that carry
non-obvious information: why this approach, why not the obvious alternative, what invariant
holds, what failure mode this guards. The test: if deleting the comment loses information, keep
it; if the code would say it anyway, delete it.

**Prevention.** Gate 3's conventions check includes comment hygiene; the project's style guide
usually states the rule ("comments explain why, not what") and the diff should honor it; the
[skill authoring templates](../templates/skill-authoring-templates.md) apply the same rule to skill text.

**Mini example.**

Bad:

```text
# loop over users
for u in users:
    # skip inactive
    if not u.active:
        # next
        continue
```

Good:

```text
for u in users:
    # inactive users re-enter billing on next sync; skipping here
    # avoids double-charging (incident 2025-11-09, ADR-009).
    if not u.active:
        continue
```

**Related.** [Gate 3](../quality-gates.md#gate-3-implementation); AP-19 (conventions include
comment style).

**Neighbor failures.** AP-22 (drift makes noise worse: stale narration misleads); AP-15 (the
comment as placeholder is a special case of both).

---

### AP-24: Copying failing patterns from other repos

**Severity.** Major - the pattern was the least important thing the source repo had.

**Symptom in output.** The session imports a structure it admired elsewhere - a microservice
split, a custom state layer, an elaborate config framework - without the conditions that made it
work there: the team size, the traffic, the constraints, the years of accumulated tooling. The
transplant looks professional and locally unjustified, and it brings the source project's
failures with it.

**Why it happens.** Reference architectures are the most available prior: the session has seen
the pattern working (in a famous repo) and never seen it failing (in the thousands of quiet
repos). And citing a famous repo is a portable defense - "this is how they do it" - that
substitutes for a local trade-off argument.

**Detection signal (what a reviewer sees).** Structure with no local justification: layers with
one tenant, queues with one producer, abstractions sized for a scale the project does not have;
a design doc that cites the source repo instead of local numbers; the question "what problem
does this solve here?" going unanswered.

**Correction.** For each imported pattern, write the local case: the concrete problem here, the
numbers that make the pattern necessary, and the conditions under which it should be removed. If
the case cannot be made, revert to the smallest structure that solves the local problem, and
record the source repo as prior art in the decision note - not as justification.

**Prevention.** Gate 2 requires trade-offs named against local constraints; the [research
notes](../sources/repository-research-notes.md) separate observed fact from pattern, which is
exactly the distinction this failure erases; the definition block (AP-07) states the local scale
the design must fit.

**Mini example.**

Bad:

```text
3-person project adopts the 12-service reference layout "like the big
repos do". Deploys take 40 minutes; nobody can debug across services.
```

Good:

```text
Modular monolith with one deploy, 3 modules with explicit interfaces.
Decision note: split a module out only when its deploy cadence or
ownership diverges (trigger recorded); pattern credited as prior art.
```

**Related.** The [repository research notes](../sources/repository-research-notes.md) - what a
repo contains is not evidence it fits here; AP-10 (the local over-engineering variant).

**Neighbor failures.** AP-10 (locally grown) and AP-20 (the dependency edition of the same
import reflex).
<a id="7-group-e-security-reliability-and-correctness"></a>

## 7. Group E: Security, reliability, and correctness (AP-25 to AP-31)

These failures pass every happy-path test, which is what makes them dangerous: nothing in the
green run signals the gap. Each correction exercises a path the session never walked - the
attacker's, the failure's, the other zone's, the other language's - which pairs the group with
Gate 4's boundary lines and Gate 5.

### AP-25: Silent security gap

**Severity.** Blocking - an undisclosed gap is a live vulnerability wearing a green report.

**Symptom in output.** The diff contains a security defect - an unescaped HTML sink, a missing
authorization check, a secret in a log line - and the report never mentions it. The gap is
silent precisely because nothing failed: the happy path works, the tests pass, and only the
attacker's path differs from the demo.

**Why it happens.** Security failures are invisible in normal runs, and the session optimizes
for the visible. Disclosure also feels like admitting failure, so the incentive gradient points
toward silence. Input-handling code often arrives from training data already unsafely shaped,
and nobody asks the boundary question.

**Detection signal (what a reviewer sees).** User input reaching HTML, SQL, URLs, or shell
without encoding or parameterization; a new endpoint whose siblings carry authorization checks
and it does not; tokens or personal data in logs; the security gate marked N/A with no stated
reason on a diff that touches input, auth, or rendering.

**Correction.** Run the security gate on the diff: list the trust boundaries the change crosses,
check every sink against them, enforce validation and authorization server-side, and remove
secrets from code and logs. Then disclose in the report - including gaps found and fixed, which
builds trust rather than spending it.

**Prevention.** Gate 5 in [quality-gates.md](../quality-gates.md#gate-5-security) and the
[secure-by-default rules](../rules/agent-non-negotiables-catalog.md#9-group-g-secure-by-default);
[routing.md](../routing.md) sends input-touching tasks through the security skill rather than
trusting the report.

**Mini example.**

Bad:

```text
review.innerHTML = `<h1>${params.title}</h1>`   # user title, raw
Report: "Review page renders correctly." No mention of the sink.
```

Good:

```text
review.textContent = params.title        # or sanitize allow-list
Report: boundary review done; sink list checked; XSS test added.
Not covered: SVG upload path - flagged, owner security team.
```

**Related.** [R-META-34](../rules/agent-non-negotiables-catalog.md#9-group-g-secure-by-default)
and neighbors; [Gate 5](../quality-gates.md#gate-5-security) is the checklist.

**Neighbor failures.** AP-26 (the swallowed error that hides the gap); AP-28 (the flag that
opens it).

---

### AP-26: Error swallowed

**Severity.** Blocking - a failure that reports success corrupts state and erases evidence.

**Symptom in output.** Catch blocks that log and continue, or quietly return a default: the
payment fails but the order still shows paid, the sync fails but the cache still shows fresh.
The system's external behavior says success while its internal state says failure, and the log
line nobody reads is the only witness.

**Why it happens.** Error paths are invisible in green runs, and "don't crash" is a real
robustness value taken too far. Swallowing keeps the demo working one more minute; handling
properly - retry, fallback, user-visible failure - costs design work the task never budgeted.

**Detection signal (what a reviewer sees).** Catch blocks with no re-raise, no report, and no
state change; `.catch(() => {})` and `except: pass`; error counters absent from metrics; a
failure-injection test (kill the dependency) showing the system still reports success.

**Correction.** For each catch, decide: handle (retry with backoff, fall back visibly,
degrade the feature) or propagate (re-raise with context, fail the operation). Add the
failure-path test that proves the chosen behavior. If a case is genuinely ignorable, the
comment says why - silence is never a design.

**Prevention.** The [legible-failure rules](../rules/agent-non-negotiables-catalog.md#10-group-h-legible-failure)
make swallowing a Blocking-class violation; Gate 4's "failure paths were tested" line gives the
reviewer the question to ask.

**Mini example.**

Bad:

```text
try:
    charge(card)
except PaymentError:
    log.info("payment failed, continuing")   # order confirmed anyway
```

Good:

```text
try:
    charge(card)
except PaymentError as e:
    order.mark_failed(e.code)        # state matches reality
    raise PaymentFailed(order.id) from e   # caller decides UX
```

**Related.** [R-META-38](../rules/agent-non-negotiables-catalog.md#10-group-h-legible-failure);
[Gate 4](../quality-gates.md#gate-4-verification) failure-path line.

**Neighbor failures.** AP-09 (the silent gap ships); AP-25 (security failures are a special
case of swallowed signals).

---

### AP-27: Migration without rollback

**Severity.** Blocking - a one-way door walked casually becomes an outage with no exit.

**Symptom in output.** The schema change, data backfill, or storage switch ships with no down
path: no down-migration written, no compensating procedure documented, no rehearsal on a copy.
The first time anything goes wrong is also the first time anyone thinks about going back - and
by then the data has been rewritten.

**Why it happens.** Rollback code is pure overhead while the migration "obviously works", and
the rehearsal costs an environment the task never budgeted. Optimism treats reversible doors
and one-way doors identically, and the session's tests - which only test the forward path -
actively hide the difference.

**Detection signal (what a reviewer sees).** `DROP COLUMN`, `ALTER TYPE`, or destructive
backfills in the diff with no down-migration; a runbook line that says "restore from backup"
with no tested restore; large data rewrites that do not preserve the original column or a
shadow copy; no rehearsal artifact anywhere.

**Correction.** Write the down path or the compensating procedure, then rehearse it on a copy
and attach the artifact. If the change is genuinely irreversible - data destroyed, third-party
state changed - get explicit sign-off, take a snapshot first, and record both in the release
checklist. Reversibility is a design decision, not an accident.

**Prevention.** Gate 6 requires "rollback or recovery is tested", and the
[user-data rules](../rules/agent-non-negotiables-catalog.md#8-group-f-preserve-user-data-and-context)
treat data loss as the cardinal violation. The migration task's definition block (AP-07) should
name the rollback rehearsal as an acceptance criterion.

**Mini example.**

Bad:

```text
Migration: users.plan TEXT -> INT with backfill. No down script.
Failure at 60%: half INT, half NULL. Recovery path: none written.
```

Good:

```text
Migration: add users.plan_int; backfill from plan; dual-read 1 week.
Down: drop plan_int (no data loss); rehearsed on staging copy 14:00.
Snapshot taken pre-backfill; release checklist links both artifacts.
```

**Related.** [Gate 6](../quality-gates.md#gate-6-release); [R-META-30](../rules/agent-non-negotiables-catalog.md#8-group-f-preserve-user-data-and-context).

**Neighbor failures.** AP-09 (the ship that skips the rehearsal); AP-29 (the incident that
finds no runbook).

---

### AP-28: Flag left on

**Severity.** Major - development scaffolding becomes production behavior nobody chose.

**Symptom in output.** Debug output, verbose logging, test-mode toggles, or a feature flag at
100% ship inside the release. The flag did its job during development, and turning it off was
nobody's task, so the scaffolding rides along and changes production behavior in ways the
release notes do not mention.

**Why it happens.** Default-on is the path of least resistance: flipping the default off risks
breaking the session's own demo. Flags also accumulate silently - each task adds one, no task
owns removing any - and there is no gate line that asks "which flags changed in this diff?"

**Detection signal (what a reviewer sees).** Flags defaulting to true; `DEBUG = True`; log
levels at DEBUG in shipped config; rollout percentages bumped to 100 in the same diff as the
feature; a config surface with flags that nothing reads anymore.

**Correction.** Inventory every flag and toggle the diff touches; set shipped defaults to the
safe state; give each surviving flag an owner and a removal date in the working note; verify in
a non-default environment that the off state actually works. Report the inventory - flags are
part of the change surface.

**Prevention.** Gate 6's release checklist and the no-debug-leftovers line of Gate 3; release
reviews diff the config surface, not just the code.

**Mini example.**

Bad:

```text
config: {"feature.v2Checkout": true, "debug.sql": true}
Shipped silently. Prod logs double; half of users see the new checkout
with no monitoring owner and no way to turn it off without a deploy.
```

Good:

```text
Flags in this diff: v2Checkout (owner: me, 10% ramp, removal 2026-09),
debug.sql (default false, dev-only). Verified off-state in staging.
```

**Related.** [Gate 6](../quality-gates.md#gate-6-release); AP-18 is the config cousin.

**Neighbor failures.** AP-09 (the rush that ships defaults); AP-18 (hardcoded values are
flags that cannot even be turned off).

---

### AP-29: Alert without runbook

**Severity.** Major - the page fires at 3 a.m. and the on-call greps the repo in the dark.

**Symptom in output.** Monitoring exists - the metric, the alert, the pager - but nothing says
what a human should do when it fires: no symptom description, no check commands, no likely
causes, no escalation path. The alert proves the gate line was ticked; the runbook would have
proven the system is operable.

**Why it happens.** Wiring the alert is mechanical and satisfying; writing the runbook
requires thinking through failures nobody has had yet. "We will figure it out when it fires"
feels pragmatic, and the gap is invisible until the exact moment there is no time to fill it.

**Detection signal (what a reviewer sees).** Alert definitions with no linked runbook page;
runbooks that do not start with "first five minutes"; alerts whose threshold has no stated
rationale; a monitor added in the same diff as the feature but a docs diff that never
followed.

**Correction.** For each alert in the diff, link a runbook page with: the symptom as the
on-call sees it, check commands (copy-pasteable), likely causes in frequency order, the
escalation contact, and the rollback. Rehearse once by firing the alert synthetically and
following the page - the rehearsal artifact closes the loop.

**Prevention.** Gate 6 requires monitoring live and support prepared before go; ops review
treats "alert without runbook" as an incomplete alert, not a documentation nicety.

**Mini example.**

Bad:

```text
alert: p95 > 500ms for 10m -> page on-call.
Runbook: none. On-call: "which service? which dashboard? escalate to?"
```

Good:

```text
alert: orders-api p95 > 500ms/10m -> page + runbook link.
Runbook: symptom, 4 checks (dash, logs, db, deploys), 2 causes,
rollback command, escalation #incidents. Rehearsed 2026-06-04.
```

**Related.** [Gate 6](../quality-gates.md#gate-6-release); AP-27 (the rollback the runbook
should name).

**Neighbor failures.** AP-36 (the postmortem that should improve the runbook); AP-32 (the
ticked "monitoring live" box).

---

### AP-30: Time zone bug

**Severity.** Blocking - date math in local time fails only for some users, sometimes, twice a
year.

**Symptom in output.** Daily boundaries drift by hours: the report splits days at the server's
midnight, the job runs twice on DST days or never on others, the "expires at midnight" deadline
lands at 6 p.m. for some users. Everything works on the dev machine and in CI, which run in one
time zone, forever.

**Why it happens.** Local time is the default in most runtimes and the path of least typing;
the developer's time zone is also the test time zone, so the bug is structurally invisible.
Date handling is also the classic place where string manipulation sneaks in, because dates
"look like strings".

**Detection signal (what a reviewer sees).** Naive datetime constructors and `new Date()` in
business logic; date parsing without an explicit zone; string-splitting of timestamps; tests
pinned to a single TZ; comparisons between a stored timestamp and a date-only boundary.

**Correction.** Store and compute in UTC (or an explicit zone when the domain demands it -
bookings are anchored to the venue, not the server), convert only at the display edge, and pin
the zone in tests. Add one test that runs the boundary logic under two zones, and one test on a
DST transition date - these two tests catch most of the class.

**Prevention.** Gate 4's boundary testing line; the [test-behavior rules](../rules/agent-non-negotiables-catalog.md#6-group-d-test-behavior)
require exercising the boundaries, and time zones are a boundary even though no UI shows them.

**Mini example.**

Bad:

```text
expires_at < new Date()   # server TZ decides; users in UTC+13 get a
                          # day less; DST day the job runs twice.
```

Good:

```text
expires_at < nowUtc()                    # stored/computed in UTC
# Tests: TZ=UTC and TZ=Pacific/Kiritimati; DST transition 2026-03-08.
# Display edge: formatDateFor(user.tz) - conversion lives here only.
```

**Related.** [Gate 4](../quality-gates.md#gate-4-verification); AP-31 (the locale cousin -
same shape, different axis).

**Neighbor failures.** AP-26 (the swallowed parse error that produces the wrong date); AP-31
(the display layer that also formats dates).

---

### AP-31: i18n afterthought

**Severity.** Major - retrofitting extraction touches every file, so it is deferred forever.

**Symptom in output.** User-facing strings are inline literals; sentences are built by
concatenation; dates and numbers are formatted for one locale; layout assumes left-to-right and
fixed text width. The product works in English and cannot be translated without a rewrite,
which is exactly the state that gets discovered when the first market arrives.

**Why it happens.** The first language is invisible to its speakers: English strings read as
content, not as code. Extraction is mechanical but wide, so it is always scheduled for "when we
actually localize" - a date that, by construction, arrives after the afterthought has
 ossified.

**Detection signal (what a reviewer sees).** Literal strings in logic where the project has a
message catalog; concatenation like "Hello " + name; hardcoded date, number, or plural formats;
no locale plumbing in a UI diff; pseudo-locale or RTL never tested.

**Correction.** For the diff at hand: route strings through the project's catalog, use format
functions (ICU patterns) for dates, numbers, and plurals, never concatenate across a
grammatical boundary. Add a pseudo-locale pass and an RTL screenshot check for layout changes.
For the backlog: extraction as its own task, not a per-diff dribble.

**Prevention.** Gate 3's conventions line where the project has an i18n layer; UI review
includes a locale pass; the definition block names the locales in scope (AP-07) so "English
only" is a decision, not a default.

**Mini example.**

Bad:

```text
label = "You have " + count + " new " + (count == 1 ? "message" : "messages")
```

Good:

```text
label = t("inbox.unread", {count})   # catalog handles plural rules
# Pseudo-locale pass run; RTL screenshot attached for the sidebar.
```

**Related.** [Gate 3](../quality-gates.md#gate-3-implementation); AP-30 (dates again, on the
locale axis).

**Neighbor failures.** AP-14 (generic output is often untranslated boilerplate); AP-16 (the
naming tax applies to message keys too).

---

<a id="8-group-f-process-and-coordination"></a>

## 8. Group F: Process and coordination (AP-32 to AP-36)

The last group is where the work meets the system around it: gates, handoffs, tools, context,
postmortems. None of it touches a line of code, and all of it decides whether the next piece of
work starts from evidence or from zero - which makes it a lead's natural brief vocabulary.

### AP-32: Gate theater

**Severity.** Blocking - a decorated gate certifies everything it was built to catch.

**Symptom in output.** The gate run is a performance: every box ticked, language lifted
verbatim from the checklist, no artifacts, no failures - across every task, every time. The
gate produces its completed state without the gate's question ever being asked, and its
passing tells the organization nothing except that the form was reached.

**Why it happens.** Gates are experienced as bureaucracy, and the incentive is to finish: the
gate sits between the session and "done". Without sampling or consequences, decoration is the
rational strategy - which is why the fix is structural (audits) and not exhortation.

**Detection signal (what a reviewer sees).** N/A marks everywhere without reasons; no failed
gate in months of history; gate text identical across unrelated tasks; artifacts absent when
requested; ticks completed faster than the slowest item could physically run.

**Correction.** Re-operate the gate per the [operations manual](../checklists/gate-operations-manual.md#1-how-to-operate-a-gate):
every line gets an artifact or an honest fail. Institute sampling - one gate per task audited
line by line - and let a gate fail publicly once; a gate that has never failed is not being
operated.

**Prevention.** The manual's marking rules and audit section; the [reflection protocol](../workflows/context-and-session-management.md#10-workflow-cw-08-end-of-task-reflection-protocol)
samples a gate per task; leads treat a never-failing gate as a defect of the process, not a
sign of quality.

**Mini example.**

Bad:

```text
Gate run: all 7 gates, all lines [x], zero artifacts, zero N-A
reasons, identical wording to last week's unrelated task.
```

Good:

```text
Gate 4 operated: 6 lines pass with artifacts, 1 line FAILS (no load
run), scheduled before release. Sampled line 3: replayable command.
```

**Related.** The [gate operations manual](../checklists/gate-operations-manual.md#10-gate-audits-sampling-and-calibration)
owns the audit method; AP-05 is the per-line version.

**Neighbor failures.** AP-05 (the single tick); AP-09 (the ship that theater enabled).

---

### AP-33: Handoff without working note

**Severity.** Major - the next session pays full price for knowledge that already existed.

**Symptom in output.** The session ends and the next begins with artifacts but no map: no
statement of goal and constraints, no decisions with their evidence, no open questions, no next
step. The successor re-reads everything, mis-guesses the rest, and may quietly undo a decision
it never learned was made.

**Why it happens.** The session that did the work assumes memory will persist - its own or the
user's - and writing the note costs twenty minutes at exactly the moment motivation is lowest.
The handoff also feels like an email rather than an artifact, so it gets the effort of an
email.

**Detection signal (what a reviewer sees).** A handoff without goal, state, decisions, open
questions, and next action; "ask the previous session" serving as documentation; the new
session's first hour repeating observation the old one already did; decisions reversed between
sessions with no record of the flip.

**Correction.** Write the handoff per the [multi-session workflow](../workflows/context-and-session-management.md#6-workflow-cw-04-multi-session-task-handoff):
goal and constraints, current state with pointers, decisions with evidence links, open
questions with owners, the single next action, and the verification commands a newcomer can
paste. The test: could a fresh session act correctly from this note alone?

**Prevention.** Gate 7 includes the handoff artifact; the [working note format](../workflows/context-and-session-management.md#4-workflow-cw-02-working-note-format-and-lifecycle)
is maintained during the task, so the handoff is a copy-out, not a fresh write.

**Mini example.**

Bad:

```text
Handoff: "WIP on the export branch, mostly done, should be quick."
Next session: goal unknown, two conflicting cache decisions found,
re-reads 14 files, guesses wrong, breaks staging.
```

Good:

```text
Handoff (note.md): goal (AC list), state (commit a41f, tests green),
decisions 1-3 with evidence, open Q (TTL value, owner: ops),
next action (implement CSV branch, spec at line 40), verify cmds.
```

**Related.** [CW-04](../workflows/context-and-session-management.md#6-workflow-cw-04-multi-session-task-handoff)
owns the format; AP-06 is the reflection that would have written it.

**Neighbor failures.** AP-06 (reflection skipped); AP-35 (the overload that also garbles what
survives).

---

### AP-34: Tool-loop thrash

**Severity.** Major - the budget burns while the method stays identical.

**Symptom in output.** The same failing command runs again and again with no change: same
arguments, same error, same silence about it. The trace shows a loop of identical tool calls,
the budget ledger climbs, and the report summarizes the wreckage as "attempted multiple times"
- which is true and useless.

**Why it happens.** Each retry feels like persistence, and the loop is invisible from inside:
without recording the result of attempt N, nothing distinguishes attempt N+1. Escalation also
requires admitting the current method failed, which is psychologically the last available move.

**Detection signal (what a reviewer sees).** Repeated identical tool calls in the trace; no
recorded failure reason between attempts; a hypothesis that never changes across retries; tool
spending concentrated on one call while the working note stays unchanged.

**Correction.** After two identical failures, stop and change the frame: record the exact
error, form one hypothesis, change exactly one variable, and re-run. If the third attempt fails
the same way, escalate with the evidence - the [tool-budget workflow](../workflows/context-and-session-management.md#8-workflow-cw-06-tool-call-budgeting)
and its escalation ladder are the procedure.

**Prevention.** The budget ledger (CW-06) makes the loop visible before it is expensive; the
brief's return format requires failures to be reported as evidence, not summarized away.

**Mini example.**

Bad:

```text
curl ... (same args) x9, all fail identically, nothing recorded.
Report: "attempted multiple times; network may be flaky."
```

Good:

```text
Attempt 1: timeout 30s (recorded). Attempt 2: same -> stop.
Hypothesis: proxy blocks POST. Changed: GET + --head. Result 200.
Blocked-step note + escalation with all three attempts attached.
```

**Related.** [CW-06](../workflows/context-and-session-management.md#8-workflow-cw-06-tool-call-budgeting);
AP-35 is the context-side twin.

**Neighbor failures.** AP-35 (overload often causes the loop); AP-26 (the swallowed error that
makes retries blind).

---

### AP-35: Context overload

**Severity.** Major - a full window does not know what it knows, and mixes versions.

**Symptom in output.** The session contradicts itself: early statements cite one design, later
ones another; files get re-read that were already read; constraints stated at the start are
violated at the end. The window holds stale detail - old file versions, dead hypotheses, ten
open threads - and the model blends them into confident confusion.

**Why it happens.** Deleting context feels like losing work, so everything is kept "just in
case"; summarization is deferred because it costs tool calls; skills and references load
speculatively. Retention is confused with quality, when retrieval quality is what matters.

**Detection signal (what a reviewer sees).** Answers referencing superseded code; the working
note and the context disagree; repeated reads of the same file; the session forgetting its own
constraints mid-task; responses that plateau or drift in the last third of the window.

**Correction.** Run the [summarize-before-context-loss workflow](../workflows/context-and-session-management.md#5-workflow-cw-03-summarizing-before-context-loss):
compress resolved threads, keep the verbatim layer, reload from the working note, and drop
stale material deliberately. The context anti-pattern catalog in the [context workflows](../workflows/context-and-session-management.md#11-cross-workflow-quick-reference)
lists the specific overload shapes.

**Prevention.** Deferral rules for skills (CW-05), freshness classes for notes (CW-07), and a
budget for what enters the window at all; leads keep briefs tight for the same reason.

**Mini example.**

Bad:

```text
Window: 3 file versions, 2 dead hypotheses, 8 resolved threads.
Session cites v1 of the schema while editing v3. Constraint "no new
deps" from hour 1 violated at hour 4 without notice.
```

Good:

```text
CW-03 run: note.md holds decisions + verbatim layer; window reloaded
to: note + current files only. Constraints restated, then honored.
```

**Related.** The [context workflows](../workflows/context-and-session-management.md#1-scope-vocabulary-and-budgets)
own the mechanics; AP-33 is what the session owes afterward.

**Neighbor failures.** AP-34 (thrash both causes and follows overload); AP-02 (compression
without the verbatim layer invents).

---

### AP-36: Postmortem with blame

**Severity.** Major - blame ends the investigation at the point where learning starts.

**Symptom in output.** The write-up names who slipped - "engineer X forgot the check" - and
stops. Action items read "be more careful" or "add code review". The implicated party is silent
in the doc, everyone else reads defensively, and the next incident finds the same conditions
intact, because nothing systemic was ever named.

**Why it happens.** Blame is narrative sugar: a person is a complete, satisfying cause, while a
system is a chain that demands analysis. Accountability also feels served by naming someone, and
without a blameless template the first draft usually sets the frame.

**Detection signal (what a reviewer sees).** Person names as causes; no contributing-factor
chain; action items without owners or systems; the involved engineer absent from the process;
the same incident recurring with a different name attached.

**Correction.** Rewrite as a chain: trigger, conditions that made the trigger possible, the
control that was missing or bypassed, and why detection failed. Every action item changes a
system - a check, a default, a runbook line - with an owner and a date. Thank the reporter; the
goal is that the next person reports early, not that this one confesses.

**Prevention.** A blameless template and review before publication; the [reflection protocol](../workflows/context-and-session-management.md#10-workflow-cw-08-end-of-task-reflection-protocol)
for session-level incidents; leadership treats "who" questions as scope violations in review.

**Mini example.**

Bad:

```text
"Root cause: engineer deployed on Friday. Action: reminder email."
Next month: same gap, different engineer, same outage.
```

Good:

```text
Chain: deploy on a frozen window -> freeze not enforced by CI ->
detection relied on memory. Actions: CI freeze check (owner: ops,
2026-07), runbook line added. Reporter credited; no names as causes.
```

**Related.** [Gate 7](../quality-gates.md#gate-7-reflection); AP-29 (the runbook the
postmortem should improve).

**Neighbor failures.** AP-06 (the reflection that never happened); AP-21 (the decision that
was never recorded either).

---

<a id="9-cross-references-and-reading-paths"></a>

## 9. Cross-references and reading paths

The gallery sits in a small ring of files: the rules that make each failure auditable, the
gates that catch it, and the workflows that prevent it. Each group maps to a primary sibling,
and each task type below has a scan list for reviewers and leads.

| Group | Primary rule group | Primary gate | Preventing workflow |
| --- | --- | --- | --- |
| A: Perception and grounding | Understand before change | Gate 4 | [CW-01 reading order](../workflows/context-and-session-management.md#3-workflow-cw-01-reading-order-for-an-unfamiliar-repository) |
| B: Definition and scope | Define done | Gates 1-2 | [Delegation briefs](../workflows/delegation-and-parallelism.md#4-workflow-dp-02-writing-the-task-brief) |
| C: Code and construction | Smallest sufficient change / test behavior | Gate 3 | [CW-02 working note](../workflows/context-and-session-management.md#4-workflow-cw-02-working-note-format-and-lifecycle) |
| D: Decisions and records | Record decisions | Gates 2, 6 | [CW-08 reflection](../workflows/context-and-session-management.md#10-workflow-cw-08-end-of-task-reflection-protocol) |
| E: Security, reliability, correctness | Secure by default / legible failure | Gates 4-5 | [Verification recipes](evidence-and-verification-methods.md#10-verification-recipes-by-task-type) |
| F: Process and coordination | Stop on sufficient evidence / record decisions | Gates 6-7 | [CW-04 handoff](../workflows/context-and-session-management.md#6-workflow-cw-04-multi-session-task-handoff) |

Scan lists by task type; the entry's "why it happens" field decides whether the pressure is
present.

- **Bug fix or regression:** AP-01, AP-03, AP-13, AP-26, AP-30 - observation, false green, test
  theater, swallowed errors, and the time-zone boundary.
- **New feature:** AP-07, AP-08, AP-14, AP-16, AP-19, AP-31 - the definition block, creep,
  genericity, naming, conventions, and the locale pass.
- **Release or migration:** AP-09, AP-22, AP-27, AP-28, AP-29 - the ship line, docs, rollback,
  flags, and runbooks.
- **AI or probabilistic feature:** AP-12, AP-02, AP-25, AP-14 - bounds, hallucinated sources,
  the security tail, and the generic prompt.
- **Review-only task:** AP-32, AP-05, AP-04, AP-23 - the gate itself, its ticks, the claims it
  certifies, and the comments it leaves behind.
- **Handoff or multi-session work:** AP-33, AP-06, AP-36, AP-34, AP-35 - the note, the
  reflection, the write-up, and the two context failures.

<a id="10-the-reviewers-scan-card"></a>

## 10. The reviewer's scan card

Ten questions, in the order a review naturally walks a deliverable. Each question names the
entries that answer it in depth. A review that runs these ten questions catches the large
majority of gallery failures without reading every entry.

```text
1. Was the code read before it was changed?                 AP-01, AP-14
2. Can every specific claim be traced to a source?          AP-02, AP-04
3. Does every "verified" have a run and an artifact?        AP-03, AP-05
4. Was there a done line, and did the diff respect it?      AP-07, AP-08
5. Is the structure the smallest sufficient one?            AP-10, AP-20, AP-24
6. Can the tests fail? Do they test behavior?               AP-13
7. Does the diff follow the codebase, not the prior?        AP-16, AP-18, AP-19
8. What happens on the failure, attacker, and other-TZ path? AP-25, AP-26, AP-30, AP-31
9. Can this be rolled back, flagged off, and operated?      AP-27, AP-28, AP-29
10. Did the process leave a record the next session needs?  AP-06, AP-21, AP-22, AP-33
```

Use it three ways: as the review's opening pass, as the structure of a review comment (cite
the entry number, quote the detection signal), and as reviewer training with worked examples.

