# Planning FAQ (70+ answers)

<a id="planning-faq"></a>

This file answers the questions that come up while planning, in the order planning usually asks them. Each answer is short on purpose: a question that reaches this file is usually standing between a person and a decision, and the answer should move the decision, not start a seminar. Answers cite the rule catalog, the laws, and the workflows by relative path, so any answer can be traced to its authority in one click: `../rules/planning-rule-catalog.md` for what must be done, `../laws/planning-laws.md` for why it fails otherwise, and `../workflows/planning-workflows.md` for the ordered procedure that does it.

The numbered questions are grouped into nine sections that follow the skill's own workflow: define the problem, inspect the project, choose the architecture, decompose, estimate, record, guard against risk, and keep the process honest. The last section collects troubleshooting: the recurring bad days, from analysis paralysis to nobody reading the decision records.

## Table of contents

<a id="toc"></a>

- [1. How to use this FAQ](#how-to-use)
- [2. Problem definition (Q01-Q12)](#problem-definition)
- [3. Project inspection (Q13-Q22)](#project-inspection)
- [4. Architecture (Q23-Q36)](#architecture)
- [5. Decomposition and slices (Q37-Q48)](#decomposition)
- [6. Estimation (Q49-Q55)](#estimation)
- [7. Decision records (Q56-Q64)](#decision-records)
- [8. Risks and unknowns (Q65-Q73)](#risks)
- [9. Process (Q74-Q82)](#process)
- [10. Troubleshooting (Q83-Q92)](#troubleshooting)
- [11. Index by rule and closing](#index-and-closing)
- [Appendix A - Planning interview sheet](#appendix-a-interview-sheet)
- [Appendix B - Planning loop on one page](#appendix-b-planning-loop)
- [Appendix C - Symptom router](#appendix-c-symptom-router)

Section question lists:

- [Q01 - Why restate the request when everyone has read the ticket?](#q-01)
- [Q02 - How do I turn a feature request into a problem statement?](#q-02)
- [Q03 - What makes an outcome signal good?](#q-03)
- [Q04 - What if we cannot measure the baseline?](#q-04)
- [Q05 - How many assumptions should I list?](#q-05)
- [Q06 - The requester insists on the solution; how do I keep the statement solution-free?](#q-06)
- [Q07 - Who is "the user" in an internal tool?](#q-07)
- [Q08 - What is the classification step actually for?](#q-08)
- [Q09 - When is a problem statement finished?](#q-09)
- [Q10 - The requester says "just build it". What do I do?](#q-10)
- [Q11 - Two stakeholders describe the same problem differently. Which is right?](#q-11)
- [Q12 - Should the problem statement mention business value?](#q-12)
- [Q13 - How much code do I have to read before planning?](#q-13)
- [Q14 - What is a test baseline and what do I do with it?](#q-14)
- [Q15 - How do I trace a critical path in an unfamiliar repository?](#q-15)
- [Q16 - How do I tell enforced conventions from accidental ones?](#q-16)
- [Q17 - What counts as existing partial work?](#q-17)
- [Q18 - Where should inspection notes live?](#q-18)
- [Q19 - The repository has no tests. What is the baseline then?](#q-19)
- [Q20 - How do I inspect a system I cannot run locally?](#q-20)
- [Q21 - How do I know which prior decisions apply to my plan?](#q-21)
- [Q22 - When does inspection stop and design start?](#q-22)
- [Q23 - How many options are enough?](#q-23)
- [Q24 - How do I rank quality attributes without a workshop?](#q-24)
- [Q25 - What is the smallest sufficient structure in practice?](#q-25)
- [Q26 - How do I name trade-offs without writing an essay?](#q-26)
- [Q27 - What is the difference between one-way and two-way decisions?](#q-27)
- [Q28 - How do I design failure modes quickly?](#q-28)
- [Q29 - How do I define a boundary?](#q-29)
- [Q30 - The best design contradicts the org chart. What now?](#q-30)
- [Q31 - When is it worth adding a queue, a service, or an abstraction?](#q-31)
- [Q32 - How much future-proofing is acceptable?](#q-32)
- [Q33 - How do I check a design against the communication map?](#q-33)
- [Q34 - What belongs in the design sketch and what belongs in the record?](#q-34)
- [Q35 - How do I choose when evidence is thin?](#q-35)
- [Q36 - How do I recognize an over-engineered design before I build it?](#q-36)
- [Q37 - What makes a slice vertical?](#q-37)
- [Q38 - How do I slice work that has no user-visible middle?](#q-38)
- [Q39 - How big is one to two days, really?](#q-39)
- [Q40 - What goes into a walking skeleton?](#q-40)
- [Q41 - How do I order slices?](#q-41)
- [Q42 - How do I handle cross-slice dependencies?](#q-42)
- [Q43 - A slice cannot be verified on its own. What do I do?](#q-43)
- [Q44 - How do slices relate to tickets and tasks?](#q-44)
- [Q45 - When is slicing too fine?](#q-45)
- [Q46 - How do I keep interfaces compatible between slices?](#q-46)
- [Q47 - What goes in a slice done line?](#q-47)
- [Q48 - How do I slice under heavy uncertainty?](#q-48)
- [Q49 - Why estimate with ranges instead of points?](#q-49)
- [Q50 - How do I produce a range honestly?](#q-50)
- [Q51 - What confidence do I state and how?](#q-51)
- [Q52 - How do I estimate slices that depend on experiments?](#q-52)
- [Q53 - How do I give estimates to stakeholders who want dates?](#q-53)
- [Q54 - We always underestimate. What changes that?](#q-54)
- [Q55 - When does an estimate become a commitment?](#q-55)
- [Q56 - Which decisions deserve a decision record?](#q-56)
- [Q57 - What is the minimal decision record template?](#q-57)
- [Q58 - Who writes the record and when?](#q-58)
- [Q59 - What makes consequences honest?](#q-59)
- [Q60 - How do I pick a review date?](#q-60)
- [Q61 - How do I supersede a decision?](#q-61)
- [Q62 - Someone wants to relitigate a recorded decision. What now?](#q-62)
- [Q63 - Where do records live and how do I link them from code?](#q-63)
- [Q64 - How do I keep a decision index useful?](#q-64)
- [Q65 - What is the difference between a risk and an unknown?](#q-65)
- [Q66 - What is the cheapest experiment and how do I find it?](#q-66)
- [Q67 - How do I timebox an experiment?](#q-67)
- [Q68 - What belongs in a risk register row?](#q-68)
- [Q69 - Who should own a risk?](#q-69)
- [Q70 - Which replan triggers should I define?](#q-70)
- [Q71 - How do I gate an irreversible step?](#q-71)
- [Q72 - How do I keep the risk register alive after planning?](#q-72)
- [Q73 - How many risks is a healthy register?](#q-73)
- [Q74 - When is planning over-process for the task?](#q-74)
- [Q75 - How much planning is enough?](#q-75)
- [Q76 - How do I handle changing requirements mid-plan?](#q-76)
- [Q77 - Stakeholders disagree about the approach. What now?](#q-77)
- [Q78 - One big planning session or several small ones?](#q-78)
- [Q79 - Who owns the plan after the gates close?](#q-79)
- [Q80 - What is the difference between planning and refinement?](#q-80)
- [Q81 - How do I onboard a new teammate onto a plan?](#q-81)
- [Q82 - How do I record a workflow deviation honestly?](#q-82)
- [Q83 - We are stuck in analysis paralysis. How do we break out?](#q-83)
- [Q84 - The plan was approved but it is wrong. What now?](#q-84)
- [Q85 - Our slices are too big to finish. How do I split them?](#q-85)
- [Q86 - Nobody reads the decision records. What is the point?](#q-86)
- [Q87 - The requester will not confirm the problem statement.](#q-87)
- [Q88 - Management keeps rejecting our estimates.](#q-88)
- [Q89 - Two options both look fine and the team is split.](#q-89)
- [Q90 - What changes when planning happens in an agent session?](#q-90)
- [Q91 - The gate meeting became a design meeting. How do I recover?](#q-91)
- [Q92 - Every plan review finds the same failures. How do I stop the loop?](#q-92)

## 1. How to use this FAQ

<a id="how-to-use"></a>

Read the question that matches your situation and stop when you can act. Most answers end in a template, a command, or a one-line rule of thumb; taking the smallest action from an answer beats collecting five adjacent answers. If an answer cites a rule (R-PLAN-nn), the rule's full text, severity, and verification method are in the rule catalog; if it cites a law (LAW-P-nn), the law's statement, mechanism, and edge cases are in the laws volume; if it cites a workflow (WF-P-nn), the step-by-step procedure with its per-step checks is in the workflows volume.

Three cautions apply to every answer here. First, answers are defaults, not laws: deviating is legitimate when the deviation is recorded, in the same way SHOULD-level rules allow recorded exceptions. Second, templates are skeletons with fields in parentheses, meant to be pasted and filled, not admired verbatim. Third, if an answer and your situation conflict in a way that matters, record the conflict in the plan for one line and act; the skill exists to make decisions cheap and visible, not to make documents complete.

## 2. Problem definition (Q01-Q12)

<a id="problem-definition"></a>

### Q01 - Why restate the request when everyone has read the ticket?

<a id="q-01"></a>

Because reading is not understanding, and the ticket is written in the requester's vocabulary, which silently carries their assumptions. A restatement in your own words forces the translation to happen where it is cheap: now, in text, where the requester can correct it, instead of later, in a code review, where the misunderstanding has compounded through every artifact that inherited it. This is R-PLAN-01, a MUST, and its verification is exactly the artifact: a dated restatement the requester confirmed or corrected in writing.

The restatement also surfaces unknowns while they are still cheap. Write it as a paraphrase followed by an explicit list of what you still do not know; the list seeds the assumption work in Q05 and the risk register later.

```text
Restatement block (paste at the top of the problem brief):

You are asking for: (one sentence, your words)
I believe the user is: (role or person)
I believe the barrier is: (one sentence)
What I still do not know: (numbered list, one line each)
Requester confirmed: (name, date) / corrections: (quote)
```

### Q02 - How do I turn a feature request into a problem statement?

<a id="q-02"></a>

Ask four questions in order and write the answers as one sentence: who is the user, in what situation, blocked by what barrier, and wanting what outcome. "Add a search bar" becomes "an operations analyst preparing a proposal under time pressure cannot find approved content, and proposes work from stale documents instead". The feature is one possible intervention; the statement describes the situation that would remain true even if the search bar were abandoned. R-PLAN-02 requires all four parts; R-PLAN-04 requires the statement to survive deleting the feature name.

The fastest test of your draft is the deletion test: strike the proposed feature's name from the statement and check whether a real problem is still described. If the sentence collapses, you have written a solution with a problem costume, and you should interview or observe instead of rewriting.

```text
Problem statement skeleton:

(role/person) in (situation) cannot / is blocked by (barrier),
so (observable consequence). Today: (baseline number or behavior).
We will know this is solved when: (outcome signal with a bound).
```

### Q03 - What makes an outcome signal good?

<a id="q-03"></a>

An outcome signal is good when a person could measure it without asking the author what it means. It names what is observed, where, and within what bound: "the user filters by approval status and sees the result count within 300 ms", not "search is better". R-PLAN-05 makes the signal mandatory, and the checklists grade adjectives ("faster", "cleaner", "more usable") as failures because they cannot be wrong in public, which means they cannot be right in public either.

A good signal also resists gaming, per LAW-P-05: if the number can be hit while the real problem persists, pair it with a guard. Typical guards are a second signal watched at the same time, a periodic manual audit, or a qualitative check with a named reviewer. Write the guard next to the signal, not in a separate document nobody opens at review time.

```text
Outcome signal line (one line in the brief):

Signal: (metric or observation)  Place: (where measured)  Bound: (target)
Baseline: (today's value, date, source)  Guard: (second signal or audit)
Gaming note: (how this could be hit without helping the user)
```

### Q04 - What if we cannot measure the baseline?

<a id="q-04"></a>

Then the cheapest version of the measurement is your first slice, not a blocker to planning. Baselines have a habit of being available an hour after you decide they are impossible: a log query, a ticket count, a screen recording of the current workflow, a stopwatch on the manual process. R-PLAN-40 asks for the baseline before improvement claims, not before all thought; it exists to stop "we made it better" claims that have no "before" to compare against.

When the signal is genuinely new behavior with no current instance, the baseline does not exist and the honest mark is NA with a reason that says so. What replaces the baseline is a watch: the definition of what you will observe once the behavior exists, with a date and an owner. Record that in the outcome line from Q03 so the gap is visible rather than forgotten.

```text
Baseline fallback note (paste under the outcome signal):

No baseline exists because: (reason)
Cheapest observation planned: (what, where, by whom, by when)
First measurement date: (date)  Owner: (name)
```

### Q05 - How many assumptions should I list?

<a id="q-05"></a>

Enough to cover the beliefs the plan would break on, which is usually three to seven. Every plan rests on more assumptions than that, but most are either already evidenced by inspection or so cheap that discovering them wrong costs an hour. R-PLAN-06 asks for assumptions with validation methods, and the sorting rule from the cheapest-experiment law, LAW-P-12, is: rank by (certainty x damage if wrong), and list the top few with the cheapest test for each. A hundred-line assumption list is a sign the ranking step was skipped, not a sign of thoroughness.

The most commonly missing assumption is "the problem is real and painful enough to matter". Teams list technical beliefs and forget that the plan's first bet is that someone wants the outcome. Include it, and give it the cheapest test: three conversations, five support tickets read, one observed work session.

```text
Assumption row (repeat per assumption):

A(n): (assumption in one sentence)
Certainty: (high / medium / low)  Damage if wrong: (one line)
Cheapest test: (what, cost in hours)  Owner: (name)  By: (date)
```

### Q06 - The requester insists on the solution; how do I keep the statement solution-free?

<a id="q-06"></a>

Do not fight the solution; park it and work backwards from the situation it is meant to fix. Write the requester's solution at the top of the brief as "proposed intervention", then ask the four questions from Q02 about the situation that solution is meant to change. Most requesters can answer "what is happening today that this would fix" easily, and once that answer is written, the statement is solution-free and the proposal becomes one option among at least two, per R-PLAN-17. This reframing usually satisfies the requester: their idea is still on the page, now with a fair test.

If the requester cannot describe the situation without referencing their solution, that is a finding worth one line in the brief: the problem is currently known only as its solution, and discovery (see `../workflows/research-methods.md` for methods) is the next step, not design.

```text
Brief header pattern for a solution-first requester:

Proposed intervention: (their idea, verbatim, respectfully quoted)
Situation it targets: (four-part statement built from their answers)
The proposal becomes: (option A of N, evaluated at Gate 2)
```

### Q07 - Who is "the user" in an internal tool?

<a id="q-07"></a>

The person with the job, named by role, not the department and not the system. "Ops", "the platform team", and "the backend" are not users; "an operations analyst preparing a proposal" is. PS-03 grades department nouns as failures because departments cannot be observed struggling, while people can: you can watch an analyst lose ten minutes to a workaround, and that observation is the strongest evidence the barrier is real. For machine-facing work, the "user" is the next system or the engineer on call; name that role with the same precision.

Internal tools also have a second user worth one line in the brief: the person who maintains the tool after this change. Naming them early changes design pressure later, because their costs are the ones that otherwise arrive as surprises during delivery.

```text
User line for internal work:

Primary user: (role) doing (job) at (frequency)
Secondary user: (maintainer / operator / next system) affected by: (one line)
Observed evidence: (ticket IDs, session notes, log lines)
```

### Q08 - What is the classification step actually for?

<a id="q-08"></a>

It selects the workflow, and the workflow selects everything else: which steps run, in what order, with which checks. R-PLAN-07 requires the class to be recorded before planning, because the difference between a defect, a refactor, a migration, an integration, and a new capability is not vocabulary; it is a different set of failure modes. Planning a migration as if it were a feature is how teams discover rollback questions after the data has moved. The trigger table in `../workflows/planning-workflows.md`, section 1, maps sentences to classes in one read.

The class also sets the shape of Gate 1: a defect-with-known-repro does not enter the planning skill at all, a vague idea starts with WF-P-01, and an integration starts by inspecting the vendor's reality. Misclassification usually announces itself as everything after Gate 1 feeling off; when that happens, reclassify and restart, discarding artifacts that no longer fit.

```text
Classification line (one line in the brief):

Class: (defect / refactor / migration / integration / API / new capability)
Workflow selected: (WF-P-nn)  Reason: (one line)
Not applicable: (classes considered and rejected, one line)
```

### Q09 - When is a problem statement finished?

<a id="q-09"></a>

When it passes three tests: the four parts are present (Q02), the deletion test leaves a problem standing (Q06), and the swap test produces the same problem from two readers. The swap test is the finishing gun: give the statement to someone outside the planning session and ask them to state the problem back in their own words. If their version matches yours in user, situation, and barrier, the statement is done; if it drifts, the drift tells you which part is vague, and it is almost always the situation.

Finished does not mean permanent. A statement confirmed by the requester (PS-14) can still be revised when evidence contradicts it, and the revision gets a new confirmation. What finished means is that planning may proceed on it without re-arguing it in every session, which is the actual function of the artifact.

```text
Swap test note (paste under the statement):

Shown to: (name, outside the planning session)
Their restatement: (one or two lines)
Match: user yes/no, situation yes/no, barrier yes/no
Revision made: (one line, or "none")
```

### Q10 - The requester says "just build it". What do I do?

<a id="q-10"></a>

Take the shortest honest path to evidence, not the shortest path to compliance. "Just build it" is usually a signal about cost of conversation, not a claim that the problem is understood; the productive reply is to shrink the planning artifact, not to skip it. Offer the one-page version: restatement, four-part statement, outcome signal, non-goals, and the first slice, delivered in a day. That artifact answers "what exactly am I approving" faster than any debate, and requesters who reject a one-page brief are usually rejecting the problem, which is better to learn now.

If even one page is refused, build the smallest thing that could demonstrate the barrier or the value, and treat it as the experiment R-PLAN-06 was going to ask for anyway. Record the skipped planning in one line; a recorded skip is reviewable, while an unrecorded one is only rediscoverable.

```text
Minimum viable brief (fits one page, one hour):

Request restated: (one sentence)
Problem: (four parts, one sentence)
Outcome signal: (one line)  Baseline: (one line)
Non-goals: (three named refusals)
First slice: (one sentence)  Verification: (one command or observation)
```

### Q11 - Two stakeholders describe the same problem differently. Which is right?

<a id="q-11"></a>

Neither, until the descriptions are reconciled into one statement with evidence. Different descriptions are usually different situations wearing one label: the support lead describes the ticket volume, the analyst describes the workaround, the manager describes the missed deadline. Treat each as a candidate barrier, find the evidence for each, and either merge them (one statement with two named consequences) or pick one as the plan's problem and record the other as out of scope with a pointer. R-PLAN-03 and SN-12 exist exactly for this: the boundary and the touched parties make the disagreement visible instead of latent.

The failure to avoid is averaging: a statement vague enough to satisfy both stakeholders is vague enough to plan the wrong thing. Specificity wins over agreement; a specific statement one stakeholder disputes is progress, because the dispute now has a location.

```text
Reconciliation block:

Stakeholder A says: (their one-line problem)  Evidence: (link)
Stakeholder B says: (their one-line problem)  Evidence: (link)
Merged statement: (four-part sentence covering both, or the chosen one)
Park: (the unchosen consequence, where it lives instead)
```

### Q12 - Should the problem statement mention business value?

<a id="q-12"></a>

One line, placed after the barrier, and kept out of the statement itself. The statement describes the user's situation; the value line describes why the organization cares, and mixing them creates statements that argue rather than describe. A clean pattern is the statement, then a value line with the mechanism: "Analysts propose from stale documents (the problem); proposals that cite current data close faster (the value)." This gives Gate 2 and the outcome signal something to anchor to without contaminating the four parts.

Beware the value line that is a vanity metric, per LAW-P-05. "Engagement will increase" is not a mechanism; "analysts stop re-requesting approval status by email" is. If the value cannot name its mechanism, it is a hope, and hopes belong in the assumptions list from Q05 with a cheapest test attached.

```text
Value line (one line under the statement):

Value mechanism: (behavior change) -> (business consequence)
Owner of the value: (who reports it)  Checked via: (signal from Q03)
```

## 3. Project inspection (Q13-Q22)

<a id="project-inspection"></a>

### Q13 - How much code do I have to read before planning?

<a id="q-13"></a>

Enough to answer three questions with citations: where does the change land, what does the team treat as correct there, and what already exists that does part of this. In practice that means the affected modules and their entry points, the tests around them, the CI configuration, and one full walk of a critical path. R-PLAN-09 makes the read a MUST and R-PLAN-16 makes the evidence a MUST, so the answer is also "enough to fill the inspection section with links". An hour of focused reading usually covers a scoped change; a day covers a cross-cutting one.

The stopping rule is information, not page count: stop when new reading stops changing your plan. If the last hour of reading changed nothing, you have crossed from inspection into procrastination, and the next useful artifact is a draft design you can be wrong about.

```text
Inspection section skeleton (in the plan):

Read: (files, modules, entry points, with links)
Tests read: (files)  What they say the team values: (one line)
CI / deploy: (files)  Gates enforced: (list)
Critical path traced: (entry point -> ... -> store, one line per hop)
Conclusions the design may rely on: (three lines, each with a citation)
```

### Q14 - What is a test baseline and what do I do with it?

<a id="q-14"></a>

It is the recorded result of running the test suite before your plan changes anything: the command, the pass/fail counts, and the date. R-PLAN-10 requires it because every later claim of "still green" is only meaningful against a recorded before. The baseline also does quieter work: it shows whether the suite is trustworthy at all (flaky, slow, partially skipped) before your slices start depending on it, and it gives the verification plan its first rerunnable command, satisfying R-PLAN-43 for free.

Paste the command and output into the plan, not into chat. A baseline that lives in scrollback is a baseline nobody can audit, and the PI-02 checklist item will grade it as missing.

```text
Baseline block (paste into inspection notes):

Command: (exact command, including environment variables)
Date: (date)  Result: (X passed, Y failed, Z skipped)
Flakiness note: (any tests that need reruns, and how you know)
Where this is stored: (link)
```

### Q15 - How do I trace a critical path in an unfamiliar repository?

<a id="q-15"></a>

Start at a entry point you can name (a route, a CLI command, a queue consumer), pick the request most relevant to your change, and follow it to the data store, writing one line per hop with the file and function that proves it. R-PLAN-12 asks for exactly one path because one real trace beats any number of diagrams: it teaches you the actual boundaries, the actual error handling, and the actual places where the architecture doc and the code disagree. Read the tests for each hop as you go; they tell you what the hop is allowed to do.

Timebox the trace to ninety minutes. If the path cannot be traced in ninety minutes, that is itself a finding of major value: the system has grown an untraceable path, which belongs in the risk register with an experiment (add the missing seam or observability) rather than in prose.

```text
Trace note format (one line per hop):

1. (entry point: file:line) receives (what)
2. (function: file:line) does (what) and calls (next)
...
n. (store) is written/read with (shape)
Surprises: (list anything that contradicted the docs or the design)
```

### Q16 - How do I tell enforced conventions from accidental ones?

<a id="q-16"></a>

Look for the enforcer. A convention is enforced when breaking it fails something visible: a lint rule, a test, a CI check, a review policy that is actually applied. Everything else that merely repeats is accidental, and accidental conventions are candidates for change rather than constraints. R-PLAN-14 asks for the classification because plans fail in both directions: breaking a lint-enforced rule knowingly, and treating a real rule as an accident because it was unwritten.

The classification is also where Chesterton's Fence, LAW-P-08, earns its keep. Before planning to route around or remove anything consistent-but-unexplained, find out why it exists: git blame, the commit message, the PR discussion, or the person who wrote it. A fence you cannot explain is a fence whose removal will be explained to you at runtime, by production.

```text
Convention table (in inspection notes):

Convention: (one line)  Enforcer: (lint / test / CI / review / none)
Evidence: (config file or test name)
Verdict: (constraint to respect / candidate to change)
If no enforcer: (why it might still exist - one line or "unknown, asked X")
```

### Q17 - What counts as existing partial work?

<a id="q-17"></a>

Anything that already does part of the job, whatever its state: branches that never merged, tickets closed as "deferred", spikes behind feature flags, a half-built version of the same capability, or a utility in another service that covers the hard part. R-PLAN-15 makes the search a MUST because parallel work is the most expensive redundancy: discovering it at review time costs a replan, discovering it in production costs a conversation nobody enjoys.

Search where such work hides: the branch list, closed tickets with the feature's keywords, the code search for the core nouns of the problem, and the question "has anyone tried this" asked in the team channel with a deadline. The output is one line per finding, even when the finding is "nothing", because a recorded nothing is searchable evidence that the search happened.

```text
Partial-work search log:

Searched: (branch list / ticket tracker / code search terms)
Found: (link, state, and one line on what it covers)
Verdict per finding: (reuse / learn from / ignore with reason)
If nothing found: ("searched X, Y, Z on (date); nothing found")
```

### Q18 - Where should inspection notes live?

<a id="q-18"></a>

In the plan, as a section, with links. R-PLAN-16 is explicit: inspection evidence is recorded in the plan, not in a meeting and not in the author's memory. The location rule that works in practice is "the plan links to everything it asserts": a note in the plan that says "the pipeline runs these gates: (link)" can be audited in one click, while a note that says "I checked the pipeline" cannot be audited at all. Notes beside the code (a comment, a doc page) are supplements, never the primary location, because plans are reviewed as documents.

The corollary is that inspection notes are skimmable or they are dead. Structure them by the four questions from Q13 rather than chronologically by what you read first; a reader in review wants conclusions with citations, not a diary of your afternoon.

```text
Storage convention (one line in the plan):

Plan location: (path or link to the inspection section)
Linked artifacts: (files, commands, outputs - each with a link)
Skimmable by: (a reviewer who did not attend any planning session)
```

### Q19 - The repository has no tests. What is the baseline then?

<a id="q-19"></a>

The baseline is whatever observation you can repeat, and the plan should say honestly what that is. Options in order of value: the smoke test you write first (one command that proves the system still starts and serves), a log or metric you can diff before and after, a screen recording of the current behavior, or a manual script with steps and expected results. R-PLAN-10 allows the "no runnable suite" NA, but the reason must name the substitute, because a plan with no baseline and no substitute cannot distinguish its own effects from the world's drift.

Treat "no tests" as a finding, not a footnote: it goes into the risk register with an owner, and the first slice usually includes the cheapest guard (the smoke test) so that later slices inherit a baseline instead of excuses.

```text
No-suite baseline note:

Substitute baseline: (smoke test / log query / recording / manual script)
Command or steps: (paste)  Date run: (date)  Result: (observation)
Guard slice planned: (which slice adds the first automated guard)
Risk register entry: (ID, owner)
```

### Q20 - How do I inspect a system I cannot run locally?

<a id="q-20"></a>

Inspect it where it lives: read the code and configuration in the repository, read the logs and dashboards of the running system, and read the infrastructure definition, which is often more current than the code. What you lose without a runnable system is behavioral truth, so buy it in the cheapest available form: a staging environment, a production read-only observation window, or a conversation with the person on call who watched it last fail. R-PLAN-11 and PI-03 ask about CI and deployment precisely because pipeline reality substitutes for local reality when local is unavailable.

Record the limitations in the inspection section so the design is graded with them in view. A design built on a system the author never ran is allowed, but its verification plan must run where the system actually lives, and that difference belongs in VP-05's environment column from the start, not as a surprise in slice three.

```text
Remote inspection note:

Ran locally: no, because: (reason)
Sources inspected: (repo paths, dashboards, infra definitions, with links)
Behavioral evidence: (log lines, metrics, on-call notes)
Verification environment will be: (staging / production-adjacent / CI)
```

### Q21 - How do I know which prior decisions apply to my plan?

<a id="q-21"></a>

Search the decision index by the nouns of your plan's area, then read the ones that name the modules, tables, or interfaces you touch. R-PLAN-59 is the rule that makes this more than archaeology: a recorded decision binds until new evidence appears, so a plan that contradicts a record must either cite the new evidence or change the record through supersession (Q61). PI-13 grades the read, and the honest output is a verdict per record: extends it, contradicts it (with the evidence), or is unaffected by it.

Superseded records still deserve a skim, because they explain why the current shape exists and what the team already tried. A plan that unknowingly re-proposes a rejected option is the classic relitigation trigger, and it is entirely preventable with ten minutes of reading.

```text
Prior-decision check (one row per relevant record):

Record: (link)  Status: (accepted / superseded by X)
My plan: (extends / contradicts / unaffected)
If contradicts: (the new evidence, cited)  Action: (supersede via Q61)
```

### Q22 - When does inspection stop and design start?

<a id="q-22"></a>

When three questions from Q13 have cited answers and further reading has stopped changing the plan. Inspection is not a phase that completes; it is a pump that primes, and the honest signal to stop is diminishing returns: the last hour of reading produced no new constraint, no new duplicate, and no new surprise. Gate 1 forces the stop by demanding the evidence be written down; writing is what turns "I could read more" into "I have enough to be wrong in public".

Keep one inspection duty alive into design, though: AD-14 requires the design to cite the inspection rather than general knowledge, and every design session that invents a fact about the codebase should send someone back to verify it. The loop is cheap and catches the classic failure of designs that describe an imaginary, tidier version of the system.

```text
Stop rule (paste at the end of inspection notes):

Cited answers: (where-does-it-land / what-is-correct / what-exists: yes/no)
Last hour produced: (nothing new / new constraint: which)
Decision: stop inspection, start design on (date)
```

## 4. Architecture (Q23-Q36)

<a id="architecture"></a>

### Q23 - How many options are enough?

<a id="q-23"></a>

Two, and one of them must be the smallest structure that could plausibly work. R-PLAN-17 sets the floor, and the floor is deliberately modest: the point of options is not architectural tourism, it is forcing at least one real comparison so the chosen design is a decision rather than a default. Beyond three options the comparison cost grows faster than the insight, unless the options differ along a single named axis (in-process versus queued, for example), in which case a small matrix is honest and cheap.

The quality bar matters more than the count: each option must be described well enough to be criticized, including the small one. A straw-man small option included to lose is worse than one option, because it launders a default through the appearance of comparison, and AD-02's checklist item grades exactly that.

```text
Options section pattern:

Option A (smallest): (one paragraph: structure, boundaries, what it does NOT do)
Option B: (one paragraph, same depth)
Axis of difference: (the main trade, named in one line)
Chosen: (A/B)  Because: (top-ranked attribute wins, one line)
```

### Q24 - How do I rank quality attributes without a workshop?

<a id="q-24"></a>

Rank the attributes the change could plausibly affect, in the order the user and the operator would feel them, and write one line of reason for the top two. The usual suspects are performance, security, maintainability, accessibility, cost, and operability; most changes move two or three of them and leave the rest untouched, which is exactly why ranking beats treating all six as requirements. R-PLAN-18 requires the ranking before the comparison because an unordered comparison silently ranks by taste.

For a quick solo ranking, ask two questions per attribute: would the top-ranked attribute ever be traded away to improve this one, and does this change touch it at all? The first question sorts the top, the second prunes the list. Stakeholder confirmation is a message, not a meeting; SC items are satisfied by the recorded exchange.

```text
Attribute ranking (four lines is usually enough):

1. (attribute) - because (one line, tied to the problem)
2. (attribute) - because (one line)
Untouched by this change: (list, one line of why)
Confirmed with: (name, date)
```

### Q25 - What is the smallest sufficient structure in practice?

<a id="q-25"></a>

It is the design that fails exactly the requirements you do not have yet, and succeeds the ranked ones you do. Concretely: no abstraction without a second concrete consumer, no queue without a demonstrated need for decoupling or retry, no service boundary without an owner on each side, no configuration surface without a value that actually varies. R-PLAN-20 and the smallest-sufficient-structure law, LAW-P-15, carry the force; the practical test is to delete the structure in your head and check which ranked attribute breaks. If none breaks, the structure is insufficient justification wearing an architecture costume.

The smallest structure is also the one whose replacement trigger you can name (AD-13): "when a second consumer appears, introduce the queue" is small and safe, because the trigger is observable and the change is planned to be cheap when it comes.

```text
Smallest-structure test (paste under the chosen option):

Structure: (name)  Ranked attributes it serves: (list)
Delete test: removing it breaks (attribute / nothing)
Second consumer today: (yes: who / no: trigger is ...)
Obsolescence trigger (AD-13): (observable event)
```

### Q26 - How do I name trade-offs without writing an essay?

<a id="q-26"></a>

Two lines per option: what this option makes expensive, and who pays it. Trade-off naming, R-PLAN-19, is about honesty under comparison, not completeness; a trade-off that names "we give up X, and X costs Y when Z happens" is fully honest in one sentence. The discipline that matters is symmetry: every option gets its cost lines, especially the winner, because a comparison where only the loser has costs is an advertisement, and AD-03 grades it as one.

The essay trap usually comes from explaining the design twice, once as prose and once as diagrams. Keep the prose for costs and the diagrams for structure, and resist narrating the happy path; the failure modes from Q28 are where the informative costs live.

```text
Trade-off lines (two per option):

Option (A): costs (X); paid by (who) when (Z)
Option (A): also gives up (Y); that matters if (condition)
Option (B): costs ...
Winner's costs stated: yes / no - if no, stop and write them
```

### Q27 - What is the difference between one-way and two-way decisions?

<a id="q-27"></a>

A one-way decision is expensive or impossible to reverse: the schema that ships, the public contract that gains consumers, the migration that rewrites rows, the vendor locked in by a data export format. A two-way decision can be revised at ordinary cost: the module split, the caching layer's first version, the naming of an internal concept. R-PLAN-25 requires the classification because it decides how much evidence each choice needs: one-way decisions get experiments, reviews, and gates (R-PLAN-49), while two-way decisions get a record, a review date, and permission to be wrong in small ways (R-PLAN-57).

The classification also protects momentum. Teams that treat everything as one-way paralyze; teams that treat everything as two-way break contracts. The mark takes one word per decision and is the cheapest high-leverage line in the plan.

```text
Decision classification (one line each):

D1: (decision) - one-way, because (why); gate: (check before it runs)
D2: (decision) - two-way; review date: (when we ask if it still holds)
D3: ...
```

### Q28 - How do I design failure modes quickly?

<a id="q-28"></a>

One row per dependency, three columns: how it fails, what the user sees, and what the system does next. R-PLAN-21's rule is that the happy path is designed last, not first, because failure handling is where designs earn their keep and where integration actually breaks. The quick version works because most designs have three to seven real dependencies; a table with seven rows is a half hour of honest thought and prevents the classic "the vendor was down and the happy path had no opinion".

R-PLAN-42 and VP-06 extend the same discipline to verification: each failure row needs the check that proves the designed behavior, or the design is fiction with formatting.

```text
Failure-mode table:

| Dependency | How it fails | User sees | System does | Verified by |
| --- | --- | --- | --- | --- |
| (vendor API) | (slow / 500 / contract drift) | (degraded view) | (retry, then queue) | (test name) |
| (store) | (timeout) | (error page) | (fallback read) | (test name) |
```

### Q29 - How do I define a boundary?

<a id="q-29"></a>

A boundary is a place where a change on one side does not require permission from the other, and it is defined by naming two things: the seam (what interface separates the sides) and the data that crosses it (shape, volume, trust). R-PLAN-22 requires both because boundaries without crossing data are boxes on slides: the payload is where coupling actually lives, and Hyrum's Law, LAW-P-04, says every observable detail of the crossing will eventually be depended upon, so state deliberately what is allowed across.

The owner question (R-PLAN-23) completes the definition: each side of the boundary has a named owner, or the coordination cost is accepted in writing. Boundaries between unnamed owners are how org charts get decided by pull requests.

```text
Boundary definition (repeat per boundary):

Boundary: (name)  Seam: (interface / protocol / module edge)
Crosses: (data shape, volume, trust assumptions)
Owner left: (name)  Owner right: (name)
If shared: coordination cost accepted, decided how: (one line)
```

### Q30 - The best design contradicts the org chart. What now?

<a id="q-30"></a>

Conway's Law, LAW-P-01, is a prediction, not a verdict: the design that fights the org chart will be implemented, staffed, and maintained by the org that exists, and the friction is paid weekly. The honest options are three: reshape the design to the current teams (usually cheapest), reshape the teams deliberately as part of the plan (legitimate, expensive, and it needs the owners named in AD-07), or proceed knowing the friction and budgeting for it explicitly in the coordination cost line. What is not legitimate is ignoring the mismatch and hoping; the hope converts into integration bugs with team names on them.

AD-08's check is satisfied by writing the mapping down: which team builds which part, and where the design required a conversation that has not happened yet. If any such conversation exists, it is a stakeholder item (SC-02), not a surprise.

```text
Org-fit check:

Part of design -> owning team: (list)
Mismatches: (design requires X, team Y owns it, tension: one line)
Settlement: (adapt design / reorg planned with owner / friction budgeted)
Coordination cost accepted by: (name)
```

### Q31 - When is it worth adding a queue, a service, or an abstraction?

<a id="q-31"></a>

When a concrete, present trigger exists, not a future scenario. A queue earns its place when decoupling or retry is needed now (a demonstrated slow consumer, a retry storm you have actually had); a service earns its place when a second team or a distinct deployability need exists today; an abstraction earns its place when the second concrete consumer is being written this plan. YAGNI, LAW-P-10, and the second-system effect, LAW-P-09, describe what happens when the triggers are hypothetical: complexity arrives before the need, and the need, when it finally comes, arrives shaped differently than the abstraction assumed.

The productive framing is the trigger line (AD-11 and AD-13): name the observable event that would justify the structure, and leave it in the plan. Declining structure with a named trigger is a decision; declining it vaguely is a debt with no due date.

```text
Structure trigger line (paste per declined structure):

Declined: (queue / service / abstraction)
Would be justified by: (observable event)
Check owner: (who watches for the trigger)
Where recorded: (ADR link or plan section)
```

### Q32 - How much future-proofing is acceptable?

<a id="q-32"></a>

Design for the next one or two changes you can see, and no further. The skill's anti-pattern table is blunt about "designing for every future": complexity arrives before the need. The acceptable version of future-proofing is the kind that costs little and keeps options open: keeping data shapes honest, avoiding hard-coded assumptions at boundaries (AD-12), and naming the obsolescence trigger (AD-13). The unacceptable version is generality with no consumer, which is the second-system effect wearing a planning hat.

A useful budget rule: if the future-proofing would take more than a tenth of the slice's effort, it is a decision that deserves its own trigger line and its own slice later. Real future-proofing is usually cheap because it is mostly subtraction: fewer assumptions, fewer hard-coded values, fewer things that must change together.

```text
Future-proofing budget (one line in the plan):

Next two changes visible: (A, B)
Design serves them: (how, one line)
Declined for later, with triggers: (list, per Q31 format)
Cost of accepted future-proofing: (hours, within slice budget)
```

### Q33 - How do I check a design against the communication map?

<a id="q-33"></a>

List the design's parts, list the teams or people who will build and maintain them, and check that each seam in the design corresponds to a real, cheap communication path. R-PLAN-24 formalizes the Conway check from Q30; the operational version is a two-column list and a walk. Seams that require conversations nobody has scheduled are where the design will quietly mutate: each team will implement its side against different assumptions, and the integration test becomes the first real conversation, at the worst possible time.

The check is also where solo and small-team plans get their honest NA: if the map is one person, write that down, and the design's coupling decisions can be graded with that context instead of against an imaginary org.

```text
Communication map check:

Design part -> builder/maintainer: (list)
Seams: (list, from Q29)
Seam needs a conversation? (yes: with whom, scheduled? / no: same owner)
Unscheduled conversations found: (list, moved to SC-02)
```

### Q34 - What belongs in the design sketch and what belongs in the record?

<a id="q-34"></a>

The sketch holds the structure: boundaries, crossing data, failure rows, the options comparison, and enough prose to be criticized. The record (ADR) holds the decision: context, options with their loss reasons, the choice, consequences including costs, reversibility class, review date, owner (Q57). The distinction is durability of purpose: sketches change as the design evolves during Gate 2, while records are append-only history per R-PLAN-56. A design evolution that changes the decision is a supersession, not an edit.

The one-page rule (R-PLAN-60) applies to records, not sketches; a sketch that runs long is a working artifact, but a record that runs long is a record nobody finishes, and AD reviewers grade that. Link the record from the sketch and from the code (R-PLAN-55), so both audiences find it where they already look.

```text
Split guide:

Sketch: boundaries, payload shapes, failure table, options matrix, diagrams
Record: context (2 paragraphs), options with loss reasons, decision,
        consequences incl. costs, one-way/two-way, review date, owner
Link: sketch -> record, code -> record, record -> superseded records
```

### Q35 - How do I choose when evidence is thin?

<a id="q-35"></a>

Choose the reversible option, and spend the saved certainty budget on an experiment that thickens the evidence. R-PLAN-26 states the rule and LAW-P-11 gives the mechanism: reversible mistakes cost a revision, irreversible ones cost the full price, so thin evidence must never be spent on one-way choices. The classification from Q27 is what makes this rule executable; without it, "reversible" is an adjective the loudest option borrows.

The pattern in practice: mark the decisions one-way or two-way, find the ones resting on the thinnest evidence, and either flip them to the reversible side or buy evidence with the cheapest experiment (Q66). Recording the flip in the plan is what makes the choice auditable later rather than lucky.

```text
Thin-evidence pass:

Decision: (name)  Evidence behind it: (what exists - one line)
Class: one-way / two-way
If thin and one-way: flipped to (reversible alternative) OR
                     evidence bought via experiment (link, cost)
Recorded in: (plan section)
```

### Q36 - How do I recognize an over-engineered design before I build it?

<a id="q-36"></a>

Count the parts that have no current consumer and the words that have no current referent. Symptoms, in order of reliability: configuration for values that never vary, indirection layers with one implementation, queues between things that could be function calls, abstractions anticipating consumers that are not in the plan, and documents explaining generality nobody asked for. The second-system effect, LAW-P-09, predicts this pattern precisely when the team is building its second version of anything, and LAW-P-10 generalizes it.

The check that catches it early is the delete test from Q25 applied to each structure, plus the honest question "what would we do differently if this were due on Friday?" The Friday question strips aspiration from design with surprising reliability; structures that survive it are serving ranked attributes, not anxiety.

```text
Over-engineering sweep (five questions, one line each):

Structures with no current consumer: (list or "none")
Config for values that never vary: (list or "none")
Indirection with one implementation: (list or "none")
Friday test: what would change if due Friday: (one line)
Cut, with triggers recorded per Q31: (list)
```

## 5. Decomposition and slices (Q37-Q48)

<a id="decomposition"></a>

### Q37 - What makes a slice vertical?

<a id="q-37"></a>

A slice is vertical when it cuts through every layer the outcome needs and ends in something you can demonstrate: a thin path from the entry point (UI, command, API, queue) through the logic to the data, producing an observable result. R-PLAN-27 makes verticality mandatory and LAW-P-13 explains the mechanism: horizontal cuts ("do the data layer first") defer integration to the end, where the mismatch between layers surfaces at the worst possible time and price. A slice's name is the test: if the name is a tier ("API", "models", "UI pass"), the cut is horizontal; if it is a capability ("analyst can filter approved content and see a count"), the cut is vertical.

Vertical does not mean complete. A vertical slice can be deliberately ugly and thin; what it cannot be is unverifiable or dependent on a later slice for its own proof (Q43).

```text
Slice line format (one row per slice):

S(n): (capability name, outcome-shaped)
Touches: (entry point) -> (logic) -> (data)
Demonstrates: (what an observer sees)
Verify: (command or observation)  Size: (days)  Done: (one line)
```

### Q38 - How do I slice work that has no user-visible middle?

<a id="q-38"></a>

Find the nearest observable thing at each layer and make that the slice's end. Pure infrastructure work (a migration engine, a job runner, an SDK) still has observable middles: the engine migrates one table in dry-run mode, the runner executes a trivial job end to end and logs it, the SDK makes one real call from a scratch client and prints the result. The skill's walking-skeleton rule (R-PLAN-31) exists exactly for this: the first slice is the thinnest end-to-end path, deliberately trivial, proving the plumbing that every later slice rides on.

The trap to avoid is slicing by component ("build the framework, then the features") because it hides the same integration cliff. Even when the outcome is systemic, the slice ends in an observation someone can run, which is all verticality requires.

```text
Invisible-middle slice pattern:

S1 (skeleton): (trivial job / one-table dry run / one-call scratch client)
  Demonstrates: (log line / printed result / dry-run report)
  Verify: (command)  Size: (days)
S2..: each adds one capability to the proven skeleton
```

### Q39 - How big is one to two days, really?

<a id="q-39"></a>

One to two days of focused work by the person who will do it, including its tests and its demonstration, not one to two days of calendar time minus interruptions. R-PLAN-28 sets the bound because it is the largest unit that still fails small: a slice that cannot finish in two days is carrying an unknown, a dependency, or a second slice in disguise. Sizing is stated with ranges per R-PLAN-50 (Q49), and LAW-P-14 is the standing reason the range exists.

When a capability does not fit the bound, split it along its verification seams: which part could be proven on its own by Thursday? The part that can be proven is a slice; the remainder is another slice, and the dependency between them goes in the plan explicitly (Q42).

```text
Size check (per slice):

Focused-work estimate: (range, e.g., 1-2 days)
Included in the estimate: (tests, demo, review)
If over two days: split at (verification seam) into S(n) and S(n+1)
Unknowns inside the slice: (list; each moves to the risk register)
```

### Q40 - What goes into a walking skeleton?

<a id="q-40"></a>

The plumbing, the thinnest possible slice of real capability, and nothing else. Concretely: the deploy or run path for the change, one end-to-end path with real (even trivial) data, the verification command for that path, and the seam where later slices attach. It does not include error handling beyond the trivial, configuration beyond what runs, or a "real" feature; those are slices two and later. R-PLAN-31 makes the skeleton mandatory because every later slice is cheaper on a proven path, and the skeleton's failures (environment, pipeline, permissions, contracts) are exactly the failures you want in day one, not week three.

The common mistake is a fat skeleton: infrastructure plus a feature. If the skeleton takes more than two days, it is two slices, and the second one should be the first real capability, not more infrastructure.

```text
Walking skeleton definition:

S1 proves: (the path works end to end with trivial data)
Includes: (run/deploy path, one real path, its verify command, the seam)
Excludes: (error handling beyond trivial, config beyond needed, features)
Demonstration: (observable result)  Verify: (command)
```

### Q41 - How do I order slices?

<a id="q-41"></a>

By what the plan most needs to learn, then by value, and keep that order honest when convenience argues otherwise. R-PLAN-30 states the rule and R-PLAN-48 sharpens it: the risky parts integrate first, because a failed exotic integration discovered in week one is a replan, and discovered in week six it is an overrun. The order rationale is one line per the first three slices; if slice one is first because it is easy, the plan is spending its optimism where the risk is not.

Value is the tiebreaker: when two slices retire similar risk, the one that delivers observable value first keeps stakeholders (and the team) calibrated on real progress rather than slideware (SC-07, SP-10).

```text
Ordering rationale (first three slices):

S1 first because: (largest unknown it retires)
S2 next because: (next unknown / first user-visible value)
S3 next because: (...)
Convenience items deferred to: (slice n, why that is acceptable)
```

### Q42 - How do I handle cross-slice dependencies?

<a id="q-42"></a>

Name them explicitly, one line each, with what is blocked and on what. R-PLAN-32 requires the naming because undeclared dependencies convert parallel work into serial work with extra meetings: two slices that both quietly need the same seam will discover each other in integration. The naming pass is quick; walk the slice list and ask of each "what must exist before this starts, and which slice provides it". Anything answered by "another slice" is a declared dependency; anything answered by "an experiment" is a risk-register item with a deadline (Q67).

Dependencies also drive the compatibility question (Q46): a plan with many cross-slice dependencies needs its seams kept stable during rollout, while an independent slice set can afford freer evolution.

```text
Dependency lines (one per dependency):

S(n) needs: (the seam / data / decision) provided by: S(m) or (experiment X)
Blocked work if late: (slice list)
Fallback if provider slips: (one line)
```

### Q43 - A slice cannot be verified on its own. What do I do?

<a id="q-43"></a>

Re-cut the slice or invent the temporary proof; those are the only two honest moves. R-PLAN-29 and SP-04 make independent verifiability mandatory because a slice that cannot prove itself cannot merge except on faith, and faith accumulates into exactly the late-integration failure vertical slicing exists to prevent. The re-cut usually follows a hidden seam: the slice is really two capabilities glued together, and splitting at the first one's observable end restores verifiability. The invented proof is the stub or simulator that stands in for the missing dependency, with its replacement recorded as a dependency line (Q42).

Temporary proofs are legitimate planning artifacts, not hacks, provided they are recorded: which slice removes the stub, and what the permanent verification will be. An unrecorded stub is a landmine; a recorded one is scaffolding.

```text
Verification repair (paste in the slice row):

Blocker: slice cannot be proven because (dependency / missing seam)
Choice: re-cut into (S(a), S(b)) OR stub with (what the stub does)
Stub removal: scheduled in S(n), permanent verification: (command)
Recorded as dependency: (line per Q42)
```

### Q44 - How do slices relate to tickets and tasks?

<a id="q-44"></a>

A slice is a verifiable commitment; tickets are how a team consumes it. The workable mapping is one slice to one or a few tickets, where the slice's done line and verification command travel into the ticket so the proof does not get lost in tracking. What the mapping must not do is fork vocabulary: if the ticket says "API layer" and the slice says "analyst filters approved content", the tracker is now describing different work than the plan, and the drift compounds weekly. R-PLAN-34's done line and R-PLAN-43's commands belong verbatim in the ticket body.

Slices also outlive their tickets: the slice table in the plan is the durable record of what was planned and how each part is proven, while tickets are the operational view. Keep both, link them, and let the plan be the source of truth for verification.

```text
Slice-to-ticket mapping (one row per slice):

S(n) -> tickets: (IDs)  Ticket title uses: (slice's capability name)
Done line pasted: yes/no  Verify command pasted: yes/no
Judge: (name, from VP-12)
```

### Q45 - When is slicing too fine?

<a id="q-45"></a>

When the overhead of proving, merging, and reviewing slices exceeds what the slices teach or deliver. Symptoms: slices that only re-enable an existing behavior, verification commands longer than the change, merge queues dominated by one-line slices, and a slice table nobody reads because its resolution matches the diff, not the outcome. The one-to-two-day bound (R-PLAN-28) is a ceiling, not a target; a genuinely small capability can be one slice of half a day, and forcing it into three would be process theater.

The practical floor is verifiability: any slice smaller than its own proof is too fine. Merge candidates rather than split further, and spend the saved overhead on the verification of the merged slice, which is where the value actually is.

```text
Fineness check (per suspicious micro-slice):

Own verification? (yes/no - if the proof is another slice, merge)
Observable outcome? (yes/no)
Overhead of separate merge/review: (worth it? one line)
Decision: merge into (S(n)) because (one line)
```

### Q46 - How do I keep interfaces compatible between slices?

<a id="q-46"></a>

Decide at planning time which seams must stay stable while the work lands, and write the stability promise next to the seam. R-PLAN-33 requires this because the system must keep working between slices, not only after the last one: a half-landed state is a real production configuration, not a temporary inconvenience. The promises are usually cheap: version the crossing data, keep old fields readable while new ones are written, or gate the new path behind a flag with the removal scheduled.

Gall's Law, LAW-P-02, is the standing force: complex systems that work evolve from simple ones that work, and the "that work" part is the compatibility promise. The register of promises and their removal dates goes in the plan; a promise without a removal date is how compatibility layers become permanent residents.

```text
Compatibility register (one line per promise):

Seam: (name)  Promise: (old shape stays readable / flag keeps old path)
Removal: (slice n or date)  Owner: (name)
If promise breaks: (what tells us - test or metric)
```

### Q47 - What goes in a slice done line?

<a id="q-47"></a>

The observable state of the world that means the slice is finished, plus the command or observation that proves it. R-PLAN-34 requires done before the slice starts because a slice whose done is negotiable will be negotiated at the worst time, usually under deadline pressure. A good done line borrows the outcome-signal vocabulary from Q03: specific, observable, bounded. "Analyst can filter by approval status and the count renders within 300 ms; verified by (command)" is a done line; "the feature is finished and tested" is a mood.

The done line also decides disputes cheaply. When the judge (VP-12) is named in the same row, the pass conversation is evidence against the line, not opinion against enthusiasm, and SP-11's no-merge-on-failure rule has something concrete to enforce.

```text
Done line template:

Done when: (observable behavior with its bound)
Proven by: (command / observation, environment per VP-05)
Failure paths checked: (which rows of the failure table)
Judge: (name)  Merged only on pass: (per SP-11)
```

### Q48 - How do I slice under heavy uncertainty?

<a id="q-48"></a>

Slice the questions before the work, and let the first slices be experiments whose deliverable is information. WF-P-09 in `../workflows/planning-workflows.md` is built for this case: when honest planning produces questions rather than answers, the plan's first slices are the cheapest experiments from the risk register (RK-02, RK-03), ordered to retire the largest uncertainty first. The work slices then attach to whichever answer the experiments produce, with a fallback recorded per branch so the plan does not stall while the experiments run.

The discipline that keeps this honest is the experiment's deadline (Q67): an experiment without a deadline is a risk wearing a lab coat. The walking skeleton still applies: even an uncertain plan lands its thinnest end-to-end path early, because uncertainty about plumbing is rarely the interesting uncertainty.

```text
Uncertainty slice pattern:

S1 (experiment): (question it answers)  Deliverable: (a finding, in writing)
Cost: (hours)  Deadline: (date)  Fallback branch: (one line)
S2 (skeleton): (thinnest path)  attaches to: (answer of S1)
S3..: (work slices per branch, each with its own done line)
```

## 6. Estimation (Q49-Q55)

<a id="estimation"></a>

### Q49 - Why estimate with ranges instead of points?

<a id="q-49"></a>

Because a point estimate is a forecast wearing certainty it does not have, and every consumer downstream treats it as a promise. R-PLAN-50 requires ranges with confidence because LAW-P-06 (planning fallacy) and LAW-P-14 (estimation uncertainty) both predict the single number will be wrong, and in the same direction: optimistic. A range communicates what a point cannot: the shape of the uncertainty, which is what planners actually know. A plan that says "S3: 1-3 days, wide because the vendor contract is unverified" is honest in a way "S3: 2 days" never is.

Ranges also protect the estimator. A culture of point estimates converts every estimate into a commitment (Q55), and then into a negotiation; ranges with stated confidence keep the difference between a forecast and a promise visible, which is where it belongs.

```text
Estimate row format:

S(n): best (x) / likely (y) / worst (z)
Width reason: (what makes the range wide)
Confidence: (high / medium / low - per Q51)
Narrowing event: (what would tighten the range, and when)
```

### Q50 - How do I produce a range honestly?

<a id="q-50"></a>

Use the three-point method with a reference class nudge. Estimate best, likely, and worst from actual decomposition (the slices give you the pieces), then check the likely against history: how have similar slices actually gone, here, recently? The planning fallacy operates precisely by replacing reference-class memory with the current project's special story, so the nudge is the discipline. R-PLAN-50 and Q54 both lean on this; the worst case in particular should be informed by the risk register, not by optimism management.

The honesty test for the range: does the worst case include the risks you have written down? A range whose worst case assumes no risks is not a range; it is a point with padding.

```text
Three-point worksheet (per slice):

Pieces: (list from the slice definition)
Best: (everything goes right, one line of what that means)
Likely: (anchored to: last similar slice took ...)
Worst: (top risk lands: which one, one line)
Range: best-worst  Width reason: (one line)
```

### Q51 - What confidence do I state and how?

<a id="q-51"></a>

State confidence as a plain word with its reason: high (inspection evidence and a proven skeleton), medium (known area, some unknowns listed), low (new area, unresolved experiments). R-PLAN-50 asks for confidence beside the range because the same "2 days" means different things at different confidence, and consumers deserve the difference. Low confidence is not a defect; it is information that an experiment should run before the estimate is trusted, which links directly to RK-02 and Q52.

The anti-pattern is converting confidence into percentages pulled from the air ("80% confident"). The word plus the reason is auditable; the percentage is theater unless it comes from a real reference class.

```text
Confidence line (per estimate):

Confidence: (high / medium / low)
Because: (evidence state: baseline proven / experiments open / new area)
Action if low: (experiment ID from the register, deadline)
```

### Q52 - How do I estimate slices that depend on experiments?

<a id="q-52"></a>

Estimate the experiment precisely and the dependent slice as a branch, not a number. The honest form is: "experiment E1: half a day, by (date); if it returns A, S(n) is 1-2 days; if B, S(n) is 2-4 days or re-planned." R-PLAN-47's timebox and the fallback branches make this estimable at all; an unbranched estimate over an unresolved experiment is a guess dressed as arithmetic. The range across branches is wide, and that width is the true message: it tells stakeholders the uncertainty is real and scheduled to shrink on a date.

This is also where estimates improve fastest: each experiment that resolves converts a branch estimate into a narrow one, and the narrowing events (Q49) give stakeholders visibility into the estimate's motion instead of forcing a premature number.

```text
Branched estimate (per experiment-dependent slice):

Experiment: (ID, cost, deadline, from the register)
Branch A: (result) -> S(n): (range)
Branch B: (result) -> S(n): (range) or re-plan
Decision date: (when the branch collapses)
```

### Q53 - How do I give estimates to stakeholders who want dates?

<a id="q-53"></a>

Give the range, the confidence, and the narrowing date, in that order, and hold the difference between forecast and commitment (Q55). Stakeholders asking for dates are asking for predictability, which ranges plus narrowing events supply better than points do: "S1-S3 land this week; S4 is 2-4 days at medium confidence and narrows on Thursday when E1 resolves" is a schedule you can keep. SC-06's non-promises section is where the boundaries live in writing, and SC-07's demo cadence substitutes observable progress for false precision.

The one move to refuse is silently converting your range into their date. If a stakeholder hears "2-4 days" as "2 days", correct it once in writing; the correction is cheap, while the mismatch is expensive at demo time.

```text
Stakeholder estimate block (message-ready):

This week: (slices and what will be shown, per SC-07)
Next: (slice, range, confidence, narrowing event and date)
Not promised yet: (what stays open, per SC-06)
Baseline for improvement claims: (from VP-04)
```

### Q54 - We always underestimate. What changes that?

<a id="q-54"></a>

Three habits, in order of effect: use the reference class (Q50), carry an explicit buffer with a policy instead of padding secretly, and record the miss after each slice to recalibrate. The planning fallacy, LAW-P-06, and Hofstadter's Law, LAW-P-07, are structural, not personal; willpower does not beat them, but reference-class memory and recorded misses do. The buffer policy matters because invisible padding gets spent invisibly; a named buffer ("20% at plan level, spent only on recorded risks") is accountable, while sandbagged estimates are just lies with better manners.

The recalibration loop is the part teams skip: after each slice, one line comparing range to actual, and the next plan's ranges inherit the history. Two plans of data are usually enough to change an organization's estimate quality permanently.

```text
Estimate recalibration log (one line per slice):

S(n): estimated (range) / actual (days) / miss reason: (one line)
Pattern after 3 slices: (systematic optimism? which kind?)
Next plan adjustment: (buffer policy / reference class correction)
```

### Q55 - When does an estimate become a commitment?

<a id="q-55"></a>

When it is accepted by the stakeholder as the basis for a decision with consequences: a release date, a staffing decision, a contract. Until that acceptance, an estimate is a forecast, and the plan should keep the vocabulary distinct. R-PLAN-50's ranges exist precisely so the acceptance moment is conscious: the stakeholder accepts a range with confidence and a narrowing date, not a point that will quietly become a promise. SC-11's change-communication rule applies after acceptance: if the range moves materially, the same audience hears it from the plan, not from the delay.

The practical guard is one sentence in the plan's communication section: "estimates are forecasts until (role) accepts them as commitments for (decision)". Ambiguity here is how teams end up committing to their own best cases.

```text
Commitment boundary line (in the communication section):

Forecasts become commitments when: (role) accepts them for (decision)
Accepted on: (date)  Commitment basis: (range, confidence, narrowing date)
Change protocol: (per SC-11, same audience, written)
```

## 7. Decision records (Q56-Q64)

<a id="decision-records"></a>

### Q56 - Which decisions deserve a decision record?

<a id="q-56"></a>

The ones a reasonable person could relitigate: choices that constrain future work, that someone would plausibly reopen, or that a newcomer would ask "why is it like this" about. R-PLAN-53 says "every consequential decision", and the operational test is the reopen question: if this choice were reversed in six months, would anyone need to know why it was made this way? If yes, record it. The classification from Q27 feeds this directly: one-way decisions always get records, and two-way decisions get records plus review dates (R-PLAN-57), so the reversible ones are revisited rather than fossilized.

What does not deserve a record is the ordinary: implementation details with no reopening risk, choices fully determined by a rule, and preferences with no consequence beyond the diff. Over-recording dilutes the index the same way over-logging dilutes logs; the one-page rule (R-PLAN-60) and the index (DR-11) both assume the set is curated.

```text
Record-worthiness test (three questions, one line each):

Reopen test: would anyone plausibly reopen this? (yes/no)
Constraint test: does it bind future work? (yes/no)
Newcomer test: would a new teammate ask why? (yes/no)
Any yes: record it. All no: proceed without one.
```

### Q57 - What is the minimal decision record template?

<a id="q-57"></a>

Seven fields, one page, in this order: context, options with loss reasons, decision, consequences including costs, reversibility class, review date, owner. R-PLAN-54 and R-PLAN-58 require the options and their loss reasons because they are what prevent relitigation: a record that shows why the alternatives lost answers the reopened debate before it starts. The consequences field must be honest (Q59), and the class, date, and owner fields are what turn the record from a memo into a living decision (Q60).

The template is deliberately shorter than most ADR formats; the discipline is in the loss reasons and the costs, not in the length. If a record cannot fit one page, the decision is probably two decisions, and splitting it is usually the fix.

```text
Decision record (one page):

ID: (DR-nn)  Title: (decision as a sentence)
Context: (two paragraphs max: the forces, the constraints, the trigger)
Options: A (why it lost), B (why it lost), C (chosen)
Decision: (the sentence, stated affirmatively)
Consequences: (+ what it buys, - what it costs, who pays)
Class: (one-way / two-way)  Review date: (date)  Owner: (name)
Supersedes: (DR-nn, if any)  Link from: (code path / doc)
```

### Q58 - Who writes the record and when?

<a id="q-58"></a>

The person who made the decision, within a day of making it, while the loss reasons are still load-bearing in their memory. Records written later are records written by archaeology, and archaeology reconstructs conclusions, not reasoning. In a team, the writer is whoever argued for the winning option; the reviewer is whoever argued loudest for a loser, because the losing side's concerns are exactly what the consequences field must contain honestly. In solo or agent-assisted work, the writer is still the decision maker, and the review pass is a second read on another day.

Timing matters as much as authorship: a record drafted before the gate closes (DR-01 at Gate 2) captures the comparison while the options are still alive on the page. A record drafted after the code merged will inevitably describe the winner's victory lap rather than the comparison, and reviewers can tell.

```text
Record timing rule:

Written by: (decision maker)  Within: (one day of the decision)
Reviewed by: (strongest dissenter)  Before: (gate closes / merge, whichever first)
If late: note why, one line, and who reconstructed the reasoning
```

### Q59 - What makes consequences honest?

<a id="q-59"></a>

The record names what the decision costs, not only what it buys, and names who pays. An honest consequences section has at least one minus per record; a record with only pluses is an advertisement, and DR-09 grades it as one. The costs worth writing are the ones a future reader will hit: "this makes the common read slower", "this couples deploys of X and Y", "this assumes the vendor's rate limits never tighten". Vague costs ("some added complexity") fail the honesty test because they cannot be checked against experience later.

The second half of honesty is falsifiability: a consequence that could prove the decision wrong should be written with the observation that would show it. This connects the record to the plan's refutation section (VP-08) and makes the review date (Q60) a real check instead of a ritual.

```text
Honest consequences block:

+ Buys: (one line each)
- Costs: (one line each, concrete, with who pays)
- Assumes: (the assumption that could prove this wrong)
Watch: (observation that would falsify, feeding VP-08)
```

### Q60 - How do I pick a review date?

<a id="q-60"></a>

Pick the date when the decision's context is most likely to have changed, not an arbitrary quarter boundary. For reversible decisions, the honest triggers are: the next planned work that touches the area, the arrival of the second consumer (Q31), the expiry of a load assumption, or a fixed horizon after which the trade-off should be re-priced (often three to twelve months for genuinely two-way choices). R-PLAN-57 requires the date because a reversible decision without one is silently becoming permanent.

The date is only as good as the reminder: the owner (DR-10) is named in the same record, and the decision index (DR-11) lists due reviews so the date surfaces without anyone memorizing it. A review that finds the decision still sound takes one line in the record; a review that finds it stale opens a supersession (Q61).

```text
Review date line:

Review when: (trigger: next work in area / second consumer / date)
Date: (date)  Owner: (name, from DR-10)
On review: (one line verdict in the record; stale -> supersede via Q61)
```

### Q61 - How do I supersede a decision?

<a id="q-61"></a>

Write a new record that states the new decision, the new evidence, and explicitly supersedes the old ID; the old record stays untouched with a status line pointing to its successor. R-PLAN-56 is absolute here because the audit trail is the point: a team that edits records in place teaches everyone that records are decorative, and the next relitigation starts from zero. The new record's context field should cite what changed: new evidence, new constraint, or the old record's review date arriving with a finding.

The supersession line in the old record is the only edit allowed, and even that is a status change rather than a content change. This is what makes the decision index (Q64) trustworthy: its statuses are statements about files that do not move.

```text
Supersession pair (both records touched, neither rewritten):

Old record: status line -> "Superseded by DR-(nn) on (date)"
New record: Context: (what changed and why now)
           Supersedes: DR-(nn), which lost because (one line)
Links updated: (code links now point to the new record)
```

### Q62 - Someone wants to relitigate a recorded decision. What now?

<a id="q-62"></a>

Ask one question: what is the new evidence? R-PLAN-59 states the rule; a recorded decision changes when the world it was made in changes, not when the meeting's composition does. If the challenger has new evidence, that is the review mechanism working, and the outcome is a supersession (Q61) or a reaffirmation with the evidence noted. If there is no new evidence, the answer is a polite pointer to the record and an invitation to bring evidence, which usually ends the discussion in one message.

Watch for the legitimate adjacent case: the challenger is not relitigating the decision but reporting that its consequences turned out differently than recorded. That is not relitigation; that is the falsification watch (Q59) firing, and it deserves an update to the record's watch line and, if material, a supersession.

```text
Relitigation triage (one line each):

Challenger: (name)  Claim: (one line)
New evidence: (link, or "none")
None: reply with record link, note the exchange in the index
Evidence: schedule supersession review with the owner
Consequence drift: update the watch line first, decide after
```

### Q63 - Where do records live and how do I link them from code?

<a id="q-63"></a>

In the repository, in a directory the whole team passes regularly, with one file per record and an index file that lists them with statuses. R-PLAN-55 requires the link from the code or architecture document the decision governs, because discoverability is the difference between a record and a diary: an implementer looking at a module should be one click from the decision that shaped it. The link conventions that work: a comment at the module or function head, an entry in the package README, or a line in the architecture doc's section for that area, each pointing at the record's ID.

For decisions that span areas, link from every area they govern rather than inventing a single canonical location; the index disambiguates. The one place records should not live is the tool nobody opens at implementation time, whatever that tool is for your team; the rule is "linked where the next person already looks".

```text
Record placement:

Location: (repo path, one file per record: DR-nn-title.md)
Index: (list with ID, title, status, review date, owner)
Code links: (comment / README line per governed area)
Spanning decisions: (linked from each area, index is canonical)
```

### Q64 - How do I keep a decision index useful?

<a id="q-64"></a>

One table, maintained with the same discipline as the records it lists: ID, title, status, review date, owner. The index is useful when it answers three questions in under a minute: what is the current decision in this area, what has been superseded, and what reviews are due. DR-11 grades the table's existence; its usefulness is graded by whether anyone actually consults it, which is why the statuses must be honest and the review dates must surface somewhere the team looks (a recurring agenda item works better than a dashboard nobody opens).

The index is also the newcomer's fastest route into the project's reasoning, which is the quiet argument for keeping it curated: ten minutes reading the index of accepted records teaches the architecture's history more reliably than a week of questions. If the index grows past a screen, group it by area; a grouped index stays skimmable while a single tall table stops being read.

```text
Decision index row (repeat per record):

DR-nn | (title) | accepted / superseded by DR-nn / under review
Review date: (date or trigger)  Owner: (name)  Area: (one word)
Due soon: (flag if within a month)
```

## 8. Risks and unknowns (Q65-Q73)

<a id="risks"></a>

### Q65 - What is the difference between a risk and an unknown?

<a id="q-65"></a>

An unknown is a question with an answer you have not found; a risk is an event with consequences you are deciding to live with. "Does the vendor's API support pagination on this endpoint?" is an unknown: an experiment resolves it into a fact. "The vendor might change their rate limits next quarter" is a risk: no experiment resolves it, only mitigation or acceptance does. RK-10 requires the register to mark the difference because the treatments differ structurally: unknowns get experiments with deadlines (Q66, Q67), risks get mitigations, fallbacks, or explicit acceptance with a named owner (RK-01).

Conflating them produces the classic broken register: questions with mitigation plans and threats with experiments, neither of which fits. The kind column costs one word per row and fixes the treatment mismatch before it happens.

```text
Register row with kind (repeat per entry):

ID: (R-nn)  Kind: (unknown / risk)
Statement: (question with an answer / event with a consequence)
Treatment: (experiment with deadline / mitigation, fallback, or accepted)
Owner: (person)  Size: (consequence in one line, per RK-11)
```

### Q66 - What is the cheapest experiment and how do I find it?

<a id="q-66"></a>

The cheapest experiment is the smallest act that produces the information, and the search order is: read something, ask someone, run something tiny, build something tiny, in that order of cost. LAW-P-12 states the principle; the practical discipline is refusing to jump to "build a prototype" when the answer might be in a changelog, a dashboard, a ticket thread, or a fifteen-minute call with the person who has already tried it. R-PLAN-46 pairs every material risk with its experiment, and the pairing is honest only when the cheaper rungs have been checked first.

Write the experiment as an action with a deliverable: what will exist after it runs that did not exist before. "Research pagination" is not an experiment; "call the vendor support line and get a yes/no on pagination plus a link" is.

```text
Experiment ladder (walk downward from the expensive instinct):

Instinct: (build prototype / spike)
Cheaper: read (docs / changelog / code) - cost: (minutes)
Cheaper: ask (person/team/vendor channel) - cost: (one message)
Cheaper: run (one API call / one query / one script) - cost: (hour)
Chosen experiment: (action, deliverable, cost, deadline, owner)
```

### Q67 - How do I timebox an experiment?

<a id="q-67"></a>

Attach three things to it: a deadline, a deliverable, and a fallback. R-PLAN-47 requires the timebox because open-ended experiments convert planning into procrastination with notes. The deadline is a date, the deliverable is the artifact the experiment produces (a written finding, a measurement, a yes/no), and the fallback is what the plan does if the experiment returns nothing useful by the deadline: take the safest remaining option, or escalate the uncertainty one level. All three fit on one line each in the register.

The deadline also has a social function: it is the date by which the register updates, which keeps the risk section alive (Q72) instead of fossilized. An experiment past its deadline with no finding is itself a finding, and the fallback executes without ceremony.

```text
Timebox line (append to the experiment row):

Deadline: (date)  Deliverable: (finding in writing / measurement)
If no result by deadline: (fallback: safest option / escalate to whom)
Update lands: (register edited same day)
```

### Q68 - What belongs in a risk register row?

<a id="q-68"></a>

Seven fields, no more: ID, kind (Q65), statement, size (the concrete consequence, per RK-11), treatment (experiment, mitigation, fallback, or accepted), owner (a person, RK-01), and status. The statement is one sentence; the size is what happens if it lands, stated concretely enough that a reader can feel it ("checkout unusable for an hour", not "service degradation"); the treatment names its type; and the status moves through open, experimenting, mitigated, accepted, or landed. Anything more than this per row and the register stops being read; anything less and the rows cannot be acted on.

The register's quality shows in its sizes and owners: rows sized as "medium" by an unnamed team are the pattern RK-01 and RK-11 exist to kill. If a row cannot name its owner or its consequence, it is not a risk yet; it is a worry, and worries belong in the plan's objections list, not the register.

```text
Register row template:

R-nn | unknown/risk | (one-sentence statement)
Size if it lands: (concrete consequence) | Treatment: (type + action)
Owner: (person) | Status: (open / experimenting / mitigated / accepted / landed)
Due: (experiment deadline or review date)
```

### Q69 - Who should own a risk?

<a id="q-69"></a>

The person who can act on it, which is rarely the person who noticed it and never the team as an abstraction. RK-01 requires a name because ownership is what converts a register entry into behavior: the owner runs the experiment, watches the trigger, or executes the fallback. In a small team this is usually the plan author for external risks and each slice's owner for internal ones; in an agent-assisted or solo context, the owner is explicitly you, written down, because an unnamed owner in solo work becomes "nobody, but carefully".

Ownership also has an end: when the risk is mitigated, accepted, or lands, the row's status changes and the owner's duty ends. A register where rows never resolve is a register whose owners were never real.

```text
Ownership line (append per row):

Owner: (person who can act on it)
Their action: (run E-nn / watch trigger / execute fallback)
Resolution: (what status change ends their duty)
```

### Q70 - Which replan triggers should I define?

<a id="q-70"></a>

The observable events that invalidate a plan's load-bearing beliefs, and there are usually three to six of them. R-PLAN-51 requires triggers because plans fail by limping past their own invalidation: the assumption broke in week two, and everyone kept executing the plan that assumed it until the deadline made the failure undeniable. Good triggers name the observation and the threshold: "if the vendor's p95 exceeds (bound) in staging", "if slice S2's range slips beyond (bound)", "if E1 returns (the disfavored result)", "if (stakeholder) withdraws the constraint we planned around".

Each trigger needs a detection point (where someone actually looks) and a response (replan what, by whom). A trigger nobody detects is a wish; a trigger with no response is an alarm with no exits.

```text
Replan trigger line (repeat per trigger):

T-nn: if (observable event with threshold)
Detected: (where/who watches)  Response: (replan X, owner, by when)
Linked belief: (which plan assumption this invalidates)
```

### Q71 - How do I gate an irreversible step?

<a id="q-71"></a>

Name the check that must pass before the step runs, the person who may waive it, and the evidence the check produces. R-PLAN-49 requires gates on one-way decisions (Q27) because their mistakes are paid in full: the schema that ships, the contract that gains consumers, the rows that are rewritten. The gate's check is usually cheap and preventive: a dry run of the migration against a copy, a review of the contract by its first consumer, a rollback rehearsed once against staging. What makes it a gate rather than a intention is that the step visibly waits for the check's output.

The gate belongs in the slice plan at the slice where the step lives, so scheduling and gating are the same document. RK-05 and SP-11 together give the gate its enforcement: the slice does not proceed while its gate output is missing.

```text
Irreversible-step gate (one block per gated step):

Step: (the one-way action)  Lives in slice: (S-n)
Gate check: (dry run / consumer review / rehearsed rollback)
Evidence produced: (artifact, link)  Waiver only by: (person, per catalog)
Proceeds when: (evidence exists and passes)
```

### Q72 - How do I keep the risk register alive after planning?

<a id="q-72"></a>

Give it a home, a cadence, and a slot in an existing meeting. RK-08 requires visibility through delivery because the register written for the gate and archived after it is a plan that stops learning in week one. The cadence that works: the register is opened at the team's existing sync (not a new meeting), rows change status in writing during it, and experiment deadlines are checked by date, not by memory. In solo work, the equivalent is a fixed weekly slot with the register in front of you, and the same rule about writing the changes.

The register also feeds the estimate recalibration loop (Q54): each landed risk becomes a data point for the next plan's ranges. A register that never lands anything is either a register of fears or a project that never ships; both readings are useful, and the status column tells you which.

```text
Register maintenance rule:

Home: (link, visible to everyone the plan touches)
Cadence: (existing meeting, weekly slot, or per-slice review)
Update in writing: (status changes, experiment findings, same day)
Feeds: (recalibration log per Q54, next plan's ranges)
```

### Q73 - How many risks is a healthy register?

<a id="q-73"></a>

Small enough that every row is real: five to ten open rows is typical for a plan of ordinary size, and a register of thirty rows has usually stopped sorting. The sorting discipline comes from the pairing rule (R-PLAN-46): a risk without a treatment is either accepted explicitly or it is not yet a risk, and the act of writing treatments prunes naturally. LAW-P-12 keeps the treatments cheap, which is what allows the register to stay small; expensive treatments make teams stop recording risks at all, which is worse than a long register.

The health check is behavioral, not numerical: do rows move? A healthy register has statuses changing weekly; a fossilized one has the same open rows for a month. Fossilized means the cadence from Q72 is broken, not that the project is unusually safe.

```text
Register health check (three questions, monthly):

Open rows: (count)  Rows with named owners: (count)
Rows that changed status this month: (count; zero means fix Q72)
Rows without treatments: (list; accept or treat each)
```

## 9. Process (Q74-Q82)

<a id="process"></a>

### Q74 - When is planning over-process for the task?

<a id="q-74"></a>

When the request is a one-line fix with a precise specification and no design trade-offs: the skill's own activation rules say not to activate, and the honest answer is to not plan. The gray zone is wider than teams admit, though, so the operational test is three questions: does the change touch more than one module or team, is there more than one defensible approach, and would being wrong cost more than an hour? Any yes means the planning artifacts earn their keep; all no means plan in your head and ship. Q75's "how much is enough" handles the sizes in between.

Over-process has a signature: artifacts polished beyond their decisions, gates that re-mark unchanged checklists weekly, and estimation ceremonies for slices whose verification is trivial. The correction is always the same: shrink the artifact to the decision it carries, and let the rest go.

```text
Over-process triage (three questions):

Touches >1 module/team? (yes/no)
More than one defensible approach? (yes/no)
Wrongness costs >1 hour? (yes/no)
Any yes: plan with the skill. All no: proceed without artifacts.
```

### Q75 - How much planning is enough?

<a id="q-75"></a>

Enough that the first slice can start without further planning and the plan can be proven wrong: those are the skill's own two criteria, and they are size-independent. In artifact terms, the one-page minimum from Q10 is often the whole plan for small work; the full set (brief, inspection, options, slice table, register, records) earns its keep for cross-cutting work. The size driver is the cost of being wrong, not the size of the codebase: a week-long feature touching one module needs the minimum, a quarter-long migration needs everything.

The stopping signal is the same one from Q22, generalized: stop planning when additional artifacts stop changing decisions. A plan that spawns documents nobody consults is past enough, and the time belongs in the first slice.

```text
Enough-planning checklist:

First slice starts without another meeting? (yes/no)
Plan states its own disproof? (yes/no, per VP-08)
Every artifact consulted after writing? (yes/no)
All yes: stop planning, start slicing.
```

### Q76 - How do I handle changing requirements mid-plan?

<a id="q-76"></a>

Let the gates do their job: a change that invalidates a load-bearing belief is exactly what the replan triggers (Q70) exist to catch, and the response is a scoped replan, not improvisation. The triage question is which artifact the change invalidates: a changed outcome signal reopens Gate 1 (the problem), a changed constraint reopens the architecture options, a changed priority reorders the slice table, and a changed deadline moves the ranges. Changes that invalidate nothing are scope additions, and they go through the scope discipline (SN-02, SN-06) instead of silently into the slice table.

The failure mode to refuse is the silent amendment: the plan document stays untouched while the team's actual work drifts. SC-11 requires plan changes to reach the same audience as the original; the plan that everyone executes should be the plan that exists on paper.

```text
Change triage (one line per change):

Change: (what moved, in one sentence)
Invalidates: (outcome signal / constraint / ordering / deadline / nothing)
Action: (reopen which gate / re-order slices / add to scope with reason)
Communicated to: (stakeholder list, per SC-11, date)
```

### Q77 - Stakeholders disagree about the approach. What now?

<a id="q-77"></a>

Move the disagreement from adjectives to artifacts: write both approaches as options with their trade-offs (Q26), rank the quality attributes (Q24), and let the ranked comparison decide or at least locate the disagreement. Most approach disputes are attribute disputes wearing approach costumes: one stakeholder is optimizing operability, another maintainability, and neither has said so. The ranking conversation is short once the attributes are on the table, and if the disagreement survives ranking, it is a preference dispute that the escalation path (SC-08) settles rather than a technical one the team debates forever.

The record from Q57 is the closing move: whichever way it settles, the loss reasons are written down, which is what prevents the same disagreement from reopening at the next planning round (Q62).

```text
Disagreement to comparison (paste in the plan):

Stakeholder A prefers: (option)  optimizing: (attribute)
Stakeholder B prefers: (option)  optimizing: (attribute)
Ranked attributes for this change: (list, per Q24)
Settlement: (chosen option)  Loss reasons recorded: (ADR link)
Escalated to: (name, if unresolved)
```

### Q78 - One big planning session or several small ones?

<a id="q-78"></a>

Several small ones, with the artifacts doing the connecting. Planning quality drops in long sessions for a structural reason: after roughly two hours, participants are grading narration rather than evidence, which is exactly the failure mode the checklists call gate theater. The workable rhythm is a session per artifact group: one for the problem brief, one for inspection and options, one for slices and verification, one for the gates. The plan document is the shared memory between sessions, which is why R-PLAN-16 insists evidence lives in the plan rather than in the room.

The exception is the genuine workshop: the option-comparison for a contested architecture (WF-P-07) often deserves one focused block, because the comparison benefits from everyone being in the room while the trade-offs are written. Even then, the session produces a draft, and the gates run separately from the workshop.

```text
Session plan (typical cross-cutting effort):

Session 1: restatement, four-part statement, outcome signal (1-2 hours)
Session 2: inspection walk-through, options comparison (1-2 hours)
Session 3: slice table, verification columns, register (1-2 hours)
Session 4: Gate 1, then Gate 2 with peer review (timed per run sheets)
Between sessions: artifacts updated, evidence linked, not memory
```

### Q79 - Who owns the plan after the gates close?

<a id="q-79"></a>

A named plan owner, usually the author, whose duties are the living parts: the register cadence (Q72), the change triage (Q76), the recalibration log (Q54), and the communication lines (SC-11). Ownership of a plan is not authorship of everything; it is accountability for the plan matching the work. The other owners keep their own parts: risk rows (Q69), decision records (Q58), slices with their done lines. The plan owner's name goes on the scorecard next to the gate dates, which is where newcomers look first.

When the plan owner changes mid-delivery, the handover is the plan document plus a walk of the register and the record index (Q64); a handover that transfers only the code map leaves the reasoning behind, and the reasoning is what the plan was for.

```text
Plan ownership line:

Plan owner: (name, from gate date to last slice)
Duties: (register cadence / change triage / recalibration / comms)
Handover, if any: (date, successor, walk-through of register + index)
```

### Q80 - What is the difference between planning and refinement?

<a id="q-80"></a>

Planning decides what should be built and why; refinement decides how the already-decided work is presented to the team this week. The planning skill's artifacts (problem brief, options, slice table, register, records) are decisions; refinement's artifacts (sliced tickets with acceptance criteria) are presentations of those decisions. Confusing them produces the two common failures: refinement sessions that redesign (planning without artifacts or evidence), and plans so abstract that refinement cannot slice them (planning that never committed to verification).

The clean boundary is the slice table: when a slice's done line and verification command exist (Q47), refinement is transcription; when they do not, refinement is doing planning's job without planning's evidence, and the missing pieces belong back in the plan.

```text
Boundary check:

Slice has done line and verify command? (yes -> refinement transcribes)
Slice is still an idea? (no -> return to plan, not to refinement)
Refinement proposes a design change? (yes -> change triage, per Q76)
```

### Q81 - How do I onboard a new teammate onto a plan?

<a id="q-81"></a>

Hand them the plan document and one hour, in this order: the problem brief (four parts, outcome signal), the slice table with its done lines, the register, and the decision index (Q64). That order works because each artifact explains the next: the brief says why, the slices say what, the register says what could break it, and the index says why it is shaped this way. The swap test from Q09 doubles as the comprehension check: ask them to restate the problem unaided; drift tells you which artifact is failing its readers, and that is a plan defect worth fixing for the next newcomer too.

Resist the live narration alternative: a tour of the plan given verbally transfers the narrator's understanding, not the artifacts' readability, and it must be repeated for every newcomer. If the plan cannot onboard alone, SC-04's cold-read item was marked P too generously.

```text
Onboarding hour:

00-15 read: problem brief  Check: restate the four parts
15-30 read: slice table    Check: which slice is first and why
30-45 read: register + triggers   Check: name one replan trigger
45-60 read: decision index Check: one question per unclear record
Defects found: (list; fixes feed the plan document)
```

### Q82 - How do I record a workflow deviation honestly?

<a id="q-82"></a>

One line in the plan, in place: which step was skipped or altered, why, and what compensating check replaces it. The workflows in `../workflows/planning-workflows.md` are defaults, not laws, and recorded deviation is the same discipline as a SHOULD-level exception: it keeps the choice reviewable instead of improvised. What dishonest deviation looks like is silence: the workflow's step quietly missing, discovered by a reviewer who cannot tell whether it was skipped or forgotten.

Compensating checks are what make deviations safe. "We skipped the CI inspection because this change is docs-only; compensating check: the docs pipeline's config reviewed" is a deviation a reviewer can grade. "We skipped it" is a hole. If you find yourself deviating constantly from the same workflow, that is not six deviations; it is one defect in the local workflow, and it goes through the catalog's change-control process instead.

```text
Deviation line (paste where the step would have been):

Deviation: (step skipped/altered, from WF-P-nn)
Reason: (one line)
Compensating check: (what guards the same risk instead)
Recorded by: (name, date)
```

## 10. Troubleshooting (Q83-Q92)

<a id="troubleshooting"></a>

### Q83 - We are stuck in analysis paralysis. How do we break out?

<a id="q-83"></a>

Convert the debate into experiments, because paralysis is almost always the attempt to decide by discussion what can only be decided by evidence. The mechanical move: list the questions the debate actually turns on, find the cheapest experiment for each (Q66), and schedule them; the discussion resumes when the findings exist, and usually it does not need to, because two of the three questions resolve themselves and the third was never the real disagreement. LAW-P-12 is the standing law, and the timebox rule (Q67) is what prevents the experiments themselves from becoming the new paralysis.

The second move is shrinking the decision: if two options are close enough to paralyze, the choice is probably two-way (Q27), in which case picking one and scheduling its review date (Q60) is cheaper than another week of comparison. Reversible wrongness is cheap; the paralysis is the expensive part.

```text
Paralysis breakout (one block, fifteen minutes):

Debate turns on: (question 1, question 2, question 3)
Cheapest experiment per question: (action, cost, owner, deadline)
Not decidable by evidence: (mark it; decide by ranked attributes)
Two-way choice? (pick one, set review date, move on)
Resume condition: (findings exist / date)
```

### Q84 - The plan was approved but it is wrong. What now?

<a id="q-84"></a>

Invoke the refutation clause: a plan that can state its own disproof (VP-08) has a documented path for exactly this moment, and using it is the gate system working, not failing. The mechanics: record the disproof as a finding with its evidence, triage against the replan triggers (Q70), and replan the affected scope rather than the whole plan unless the problem statement itself was wrong. What is not acceptable is executing a known-wrong plan because it was approved; approval bought the right to start slices, not immunity from evidence (see section 4.3 of `../checklists/planning-gate-checklists.md`).

The post-mortem duty is one line: which artifact let the wrongness through? A wrong plan usually traces to an over-generous P mark, an unmarked item, or a missing NA reason; that finding feeds the next gate, which is how the process improves instead of just this plan.

```text
Wrong-plan response (one block):

Finding: (evidence that the plan is wrong, linked)
Invalidates: (which load-bearing belief, which artifact)
Replan scope: (slices / architecture / problem)
Who decides: (plan owner per Q79, by when)
Post-mortem line: (artifact that let it through)
```

### Q85 - Our slices are too big to finish. How do I split them?

<a id="q-85"></a>

Split at verification seams, not at comfort. The mechanical pass: for the oversized slice, ask what part could be proven on its own by tomorrow; that part is a slice, and the remainder is another, with the dependency declared (Q42). If nothing inside the slice can be proven alone, the slice is missing its skeleton: insert the thinnest end-to-end path as its own slice (Q40) and the rest usually falls apart into vertical pieces after it. R-PLAN-28's bound exists precisely so that "three days, mostly done" is recognized as two slices, one of which is lying.

The failure to avoid is splitting horizontally under pressure: cutting the slice into "the data part" and "the UI part" because those are the obvious seams. That trades an oversized vertical slice for two horizontal ones, which is the worse disease (Q37); if vertical splitting fails, the slice is probably really a mini-plan and needs the planning treatment, not the knife.

```text
Splitting worksheet (per oversized slice):

Could be proven alone by tomorrow: (part 1)
Remainder: (part 2)  Dependency of 2 on 1: (one line)
No part provable alone? Insert skeleton: (thinnest path, Q40)
Refuse horizontal splits: yes, unless (reason recorded)
New slice rows: (paste in slice-table format from Q37)
```

### Q86 - Nobody reads the decision records. What is the point?

<a id="q-86"></a>

Fix discoverability before blaming the readers; unread records are usually a findability defect wearing a culture costume. The checks, in order: are records linked from the code they govern (R-PLAN-55, Q63)? Does the index exist and answer "what is the decision here" in one minute (Q64)? Do review dates surface in a meeting people attend? Records that fail these checks are invisible, and invisibility looks exactly like apathy. The one reader you can guarantee is the future relitigator: records earn their keep at the moment someone asks "why is it like this", and that moment finds records through links, not through browsing.

The second fix is size: records that run past a page do not get finished (R-PLAN-60), and unfinished records get skimmed, quoted wrong, and distrusted. Cut records to one page before concluding the team has a reading problem.

```text
Discoverability audit (four checks):

Linked from code? (yes/no per record, Q63)
Index answers "current decision here" in one minute? (yes/no)
Review dates surface in an attended meeting? (yes/no)
Records fit one page? (yes/no)
Failures: (fix them; culture was never the problem)
```

### Q87 - The requester will not confirm the problem statement.

<a id="q-87"></a>

Treat the silence as data, not as an obstacle to route around. A requester who will not confirm either does not recognize the problem as theirs, is not the decision maker, or is delegating without authority; each has a different handling, and all three are cheaper to learn now than at slice three. The mechanical moves: send the restatement in the smallest possible form (Q10's one-page brief) with an explicit deadline and a default ("if I hear nothing by Friday, I proceed on this basis"). R-PLAN-01's confirmation requirement exists to prevent exactly this ambiguity, and PS-14's substitute-owner rule allows progress with a named risk-taker when the requester is provably unavailable.

What is not acceptable is a plan that proceeds on an unconfirmed restatement with no record. The line "requester unresponsive; proceeding on stated basis; risk accepted by (name)" is honest; the absence of any line is not.

```text
Unresponsive requester protocol:

Sent: (restatement form, date)  Deadline: (date)
Default stated: (what happens without a reply)
On silence: proceed with basis recorded, risk accepted by (named person)
If still blocked: escalate per SC-08 with the unanswered form attached
```

### Q88 - Management keeps rejecting our estimates.

<a id="q-88"></a>

Diagnose which estimate is being rejected, because the treatments differ. Ranges rejected as too wide mean the audience wants certainty you do not have; the fix is the narrowing-event framing (Q53), not narrower ranges. A single number rejected as too high is usually the planning fallacy colliding with an external target; the honest answer is the reference-class comparison (Q50) plus what the target would buy: a reduced scope that fits, per the non-goals discipline, rather than an optimistic estimate that fails later. Estimates rejected after acceptance are a commitment-management problem (Q55, SC-11), and the fix is the change-communication line, not better guessing.

The one move to refuse is absorbing the rejection into silent padding; that trains the organization to discount every future number. Ranges with confidence and narrowing dates are the currency management can actually plan against, once the vocabulary is established once.

```text
Estimate rejection triage:

Rejected: (range width / level / post-acceptance change)
Width: reframe with narrowing event (Q53), keep the range
Level: reference-class evidence + scope option that fits the target
Post-acceptance: change protocol per SC-11, in writing
Never: silent padding
```

### Q89 - Two options both look fine and the team is split.

<a id="q-89"></a>

Check whether the options differ in what the ranked attributes care about; if they do not, the split is preference, and the decision is cheaper than the debate. The sequence: rank attributes (Q24), write each option's trade-offs (Q26), classify both as one-way or two-way (Q27). A two-way split with no attribute difference is resolved by picking one, recording why (Q57), setting the review date, and moving on; the smallest sufficient one wins ties (R-PLAN-20). A one-way split with attribute differences is a real decision, and it gets the evidence it deserves: experiments for the load-bearing unknowns, then the ranked comparison.

The team-split state is itself worth one line in the record: "split at (date); settled by (mechanism)". Persistent splits that reopen every cycle are the signature of an unrecorded decision from a previous cycle (Q62), which is why the record discipline exists.

```text
Split resolution ladder:

Attributes ranked: (list)
Attribute difference between options: (yes -> evidence work / no -> tiebreak)
Class: (two-way -> pick smallest, record, review date)
       (one-way -> experiments on unknowns, then ranked comparison)
Settled by: (mechanism, date)  Record: (ADR link)
```

### Q90 - What changes when planning happens in an agent session?

<a id="q-90"></a>

The artifacts matter more, not less, because the session's memory is the plan document rather than a room's shared context. Three adjustments carry most of the weight. First, the agent's restatement and inspection must be evidence-linked like anyone's: a claim about the codebase without a file citation fails PI-08 exactly as it would for a human author. Second, the reading order (tests and CI first, one critical path traced) is even more valuable, because agents generate plausible generalities at scale, and inspection is the discipline that grounds them. Third, gates keep their meaning: the author marks, then a human peers over the artifacts; an agent session that marks its own gates is the author-grading-own-exam failure (PR-01) in its purest form.

The opportunity worth using: agents make the mechanical passes cheap, so run them more. The two-minute test (from `../checklists/planning-gate-checklists.md`, section 2.3) against an agent's P marks, the swap test on its restatements, and a verification command run against its slice plans cost minutes and catch the characteristic failure: fluent artifacts that no evidence supports.

```text
Agent-session planning rules:

Restatement and inspection: every claim carries a file citation
Reading order: tests and CI first, then one traced path (PI-01..04)
Gates: human marks or peer-marks; agent never grades its own plan
Mechanical passes cheap: run two-minute test and swap test every time
Artifacts live in the plan document, not the chat scrollback
```

### Q91 - The gate meeting became a design meeting. How do I recover?

<a id="q-91"></a>

Name it, park it, and finish the gate; the meeting's decision is about the artifacts, not the architecture. The recovery move is the parking discipline from SC-05: design pressure at a gate goes into the plan's objections or options list in one line ("option C raised in review; evaluated at the architecture checklist"), and the gate resumes marking. What kills gates is letting the design debate run inside them: the artifacts stop being marked, the session runs long, and the next gate inherits a culture of unbounded meetings. WF-P-07 is the proper home for a reopened design question, with its own workflow, options, and record.

The prevention is structural: gates take the run-sheet budgets from `../checklists/planning-gate-checklists.md`, Appendix C, and the parked items get owners and dates before the gate closes. A parked item without a date is a design meeting scheduled for later, unannounced.

```text
Gate recovery (three moves):

Name it: "this is a design question; it gets WF-P-07, not this gate"
Park it: (one line in the plan's options/objections list, owner, date)
Resume: marking continues from the interrupted item
Post-gate: parked item enters the proper workflow within (days)
```

### Q92 - Every plan review finds the same failures. How do I stop the loop?

<a id="q-92"></a>

Move the fix upstream of the review: repeated findings are template defects, not author defects. The audit: list the findings from the last three reviews, group them, and for each recurring group change the artifact that produces it - the brief template gains the missing non-goals prompt, the slice table template gains the done-line column, the register template gains the kind column. The audit-findings library in `../rules/planning-rule-catalog.md`, section 14, and the change-control process in its section 12 are the machinery for this; the checklists' maintenance note (Appendix D context in `../checklists/planning-gate-checklists.md`, section 19) says the same thing for checklists.

The loop also feeds on marking without evidence: if reviews find the same failures because the same items are marked P from memory, the two-minute test (Q90's rules apply to humans too) is the correction, applied to three random marks per gate. Fix the templates and test the marks; do not simply exhort the team to be careful.

```text
Recurring-finding audit (once per quarter):

Findings from last 3 reviews: (list, grouped)
Recurring groups: (with counts)
Template or workflow change per group: (one line each)
Mark-quality check: two-minute test on 3 random P marks per gate
Change via: (catalog change control, or local R-LOC rules)
```

## 11. Index by rule and closing

<a id="index-and-closing"></a>

This closing section does three jobs: it maps the FAQ's sections onto the rest of the pack so an answer can be escalated to its authority, it collects the one-line rules that most answers reduce to, and it indexes all ninety-two questions with their primary citation. The companion files, for escalation: the checklists in `../checklists/planning-gate-checklists.md` verify these answers as gate items; the rule catalog in `../rules/planning-rule-catalog.md` states each rule with severity and verification; the laws volume in `../laws/planning-laws.md` explains the failure each rule prevents; and the workflows in `../workflows/planning-workflows.md` schedule everything in order.

| FAQ section | Rules | Workflows | Checklists |
| --- | --- | --- | --- |
| Problem definition (Q01-Q12) | R-PLAN-01 to 08 | WF-P-01 | PS, SN |
| Project inspection (Q13-Q22) | R-PLAN-09 to 16 | WF-P-01..05 | PI |
| Architecture (Q23-Q36) | R-PLAN-17 to 26 | WF-P-02, 06, 07 | AD |
| Decomposition and slices (Q37-Q48) | R-PLAN-27 to 36 | WF-P-08, 09 | SP |
| Estimation (Q49-Q55) | R-PLAN-50, LAW-P-06/07/14 | WF-P-08, 09 | SP, VP, RK |
| Decision records (Q56-Q64) | R-PLAN-53 to 60 | WF-P-07 | DR |
| Risks and unknowns (Q65-Q73) | R-PLAN-45 to 52 | WF-P-09 | RK, VP |
| Process (Q74-Q82) | standards, SC group | all | SC, PR |
| Troubleshooting (Q83-Q92) | mixed, by question | mixed | all |

The one-line rules most answers reduce to, collected here for reuse in review comments and team norms: read before asking; problem before solution; two options minimum including the smallest; rank attributes before comparing; smallest sufficient structure; failure modes before happy path; boundaries owned or cost accepted; one-way decisions gated; slice vertically and prove each slice; done lines before starts; ranges with confidence; every risk owned by a person; cheapest experiment first, timeboxed; records supersede, never overwrite; replan by trigger, not by exhaustion; evidence in the plan, not in the room.

Question index, with the primary citation each answer leans on:

| Q | Topic | Primary citation |
| --- | --- | --- |
| Q01 | Restate the request | R-PLAN-01 |
| Q02 | Feature request to problem statement | R-PLAN-02 |
| Q03 | Good outcome signal | R-PLAN-05, LAW-P-05 |
| Q04 | No baseline exists | R-PLAN-40 |
| Q05 | How many assumptions | R-PLAN-06, LAW-P-12 |
| Q06 | Solution-first requester | R-PLAN-04, R-PLAN-17 |
| Q07 | User in an internal tool | R-PLAN-02 |
| Q08 | Classification purpose | R-PLAN-07 |
| Q09 | Statement finished | R-PLAN-02 |
| Q10 | "Just build it" | R-PLAN-01, R-PLAN-08 |
| Q11 | Conflicting problem descriptions | R-PLAN-03 |
| Q12 | Business value line | R-PLAN-05, LAW-P-05 |
| Q13 | How much code to read | R-PLAN-09 |
| Q14 | Test baseline | R-PLAN-10 |
| Q15 | Tracing a critical path | R-PLAN-12 |
| Q16 | Enforced vs accidental conventions | R-PLAN-14, LAW-P-08 |
| Q17 | Existing partial work | R-PLAN-15 |
| Q18 | Inspection notes location | R-PLAN-16 |
| Q19 | No test suite baseline | R-PLAN-10 |
| Q20 | Inspecting an unrunnable system | R-PLAN-11 |
| Q21 | Prior decisions that apply | R-PLAN-59 |
| Q22 | Inspection stopping rule | R-PLAN-09, R-PLAN-16 |
| Q23 | How many options | R-PLAN-17 |
| Q24 | Ranking attributes | R-PLAN-18 |
| Q25 | Smallest sufficient structure | R-PLAN-20, LAW-P-15 |
| Q26 | Naming trade-offs | R-PLAN-19 |
| Q27 | One-way vs two-way decisions | R-PLAN-25, LAW-P-11 |
| Q28 | Failure modes quickly | R-PLAN-21 |
| Q29 | Defining a boundary | R-PLAN-22, LAW-P-04 |
| Q30 | Design vs org chart | LAW-P-01 |
| Q31 | Adding queue/service/abstraction | LAW-P-10, LAW-P-09 |
| Q32 | Future-proofing budget | LAW-P-09, LAW-P-10 |
| Q33 | Communication map check | R-PLAN-24, LAW-P-01 |
| Q34 | Sketch vs record | R-PLAN-53, R-PLAN-60 |
| Q35 | Choosing on thin evidence | R-PLAN-26, LAW-P-11 |
| Q36 | Recognizing over-engineering | LAW-P-09, LAW-P-10 |
| Q37 | Vertical slices | R-PLAN-27, LAW-P-13 |
| Q38 | No user-visible middle | R-PLAN-31 |
| Q39 | Slice size meaning | R-PLAN-28, LAW-P-14 |
| Q40 | Walking skeleton contents | R-PLAN-31 |
| Q41 | Slice ordering | R-PLAN-30, R-PLAN-48 |
| Q42 | Cross-slice dependencies | R-PLAN-32 |
| Q43 | Unverifiable slice | R-PLAN-29 |
| Q44 | Slices vs tickets | R-PLAN-34, R-PLAN-43 |
| Q45 | Slicing too fine | R-PLAN-28 |
| Q46 | Interface compatibility | R-PLAN-33, LAW-P-02 |
| Q47 | Slice done line | R-PLAN-34 |
| Q48 | Slicing under uncertainty | WF-P-09, R-PLAN-46 |
| Q49 | Ranges not points | R-PLAN-50, LAW-P-14 |
| Q50 | Honest ranges | LAW-P-06 |
| Q51 | Stating confidence | R-PLAN-50 |
| Q52 | Estimates over experiments | R-PLAN-47 |
| Q53 | Estimates to stakeholders | R-PLAN-50, SC-06/07 |
| Q54 | Systematic underestimation | LAW-P-06, LAW-P-07 |
| Q55 | Estimate to commitment | R-PLAN-50, SC-11 |
| Q56 | Which decisions get records | R-PLAN-53 |
| Q57 | Minimal record template | R-PLAN-53 to 60 |
| Q58 | Who writes and when | R-PLAN-53 |
| Q59 | Honest consequences | R-PLAN-53, R-PLAN-44 |
| Q60 | Review date choice | R-PLAN-57 |
| Q61 | Supersession | R-PLAN-56 |
| Q62 | Relitigation | R-PLAN-59 |
| Q63 | Record placement and links | R-PLAN-55 |
| Q64 | Decision index | R-PLAN-56 |
| Q65 | Risk vs unknown | R-PLAN-06, R-PLAN-45 |
| Q66 | Cheapest experiment | LAW-P-12, R-PLAN-46 |
| Q67 | Experiment timebox | R-PLAN-47 |
| Q68 | Register row fields | R-PLAN-45, R-PLAN-46 |
| Q69 | Risk ownership | R-PLAN-45 |
| Q70 | Replan triggers | R-PLAN-51 |
| Q71 | Gating irreversible steps | R-PLAN-49 |
| Q72 | Register maintenance | R-PLAN-52 |
| Q73 | Register size | R-PLAN-46, LAW-P-12 |
| Q74 | Over-process triage | skill activation rules |
| Q75 | How much planning is enough | skill quality checks |
| Q76 | Changing requirements | R-PLAN-51, SC-11 |
| Q77 | Stakeholder disagreement | R-PLAN-17 to 19, SC-08 |
| Q78 | Session structure | R-PLAN-16 |
| Q79 | Plan ownership after gates | R-PLAN-45, R-PLAN-52 |
| Q80 | Planning vs refinement | R-PLAN-34 |
| Q81 | Onboarding to a plan | R-PLAN-16 |
| Q82 | Recording deviations | workflows, waiver discipline |
| Q83 | Analysis paralysis | LAW-P-12, LAW-P-11 |
| Q84 | Approved but wrong plan | R-PLAN-44, R-PLAN-51 |
| Q85 | Oversized slices | R-PLAN-28, R-PLAN-31 |
| Q86 | Unread records | R-PLAN-55, R-PLAN-60 |
| Q87 | Unconfirmed statement | R-PLAN-01 |
| Q88 | Rejected estimates | R-PLAN-50, SC-11 |
| Q89 | Split team on options | R-PLAN-17, R-PLAN-20, R-PLAN-25 |
| Q90 | Planning in agent sessions | R-PLAN-09, PR-01 |
| Q91 | Gate became a design meeting | WF-P-07, SC-05 |
| Q92 | Repeated review failures | catalog sections 12 and 14 |

Closing note. The ninety-two answers above share one spine: write the decision where evidence can check it, make the check cheap, and record what you chose and why. If the FAQ does its job, most questions end in an action taken within the hour: a restatement sent, a baseline measured, an experiment timeboxed, a record written, a trigger named. When a question recurs across plans and the answer above does not fit your context, adapt locally through the catalog's change-control process and record the deviation, per Q82; the pack improves the same way the plans do, by being wrong in public and getting corrected in writing.

## Appendix A - Planning interview sheet

<a id="appendix-a-interview-sheet"></a>

This appendix converts the ninety-two questions into a printable interview sheet for planning sessions, plan reviews, and self-checks. Each line is a question in compressed form with a mark box; the full answer, with its template and citations, lives at the question's anchor. Use it three ways: walk a new plan top to bottom as an interview, spot-check a mature plan by sampling, or use a single section as the agenda for the matching planning session. Marking rules match the gate checklists: a mark without an evidence pointer is not a mark.

```text
PLANNING INTERVIEW SHEET                    Plan: ________  Date: ________
Mark: P (with evidence) / F / NA (with reason)        Interviewer: ________

PROBLEM DEFINITION (Q01-Q12)
Q01 [ ] Request restated and confirmed?            (R-PLAN-01)
Q02 [ ] Four-part statement present?               (R-PLAN-02)
Q03 [ ] Outcome signal observable and bounded?     (R-PLAN-05)
Q04 [ ] Baseline measured or fallback named?       (R-PLAN-40)
Q05 [ ] Top assumptions listed with tests?         (R-PLAN-06)
Q06 [ ] Statement solution-free?                   (R-PLAN-04)
Q07 [ ] User named by role, not department?        (R-PLAN-02)
Q08 [ ] Request classified, workflow selected?     (R-PLAN-07)
Q09 [ ] Statement passes the swap test?            (R-PLAN-02)
Q10 [ ] Requester engaged or substitute named?     (R-PLAN-01)
Q11 [ ] Conflicting descriptions reconciled?       (R-PLAN-03)
Q12 [ ] Value line has a mechanism?                (R-PLAN-05)

PROJECT INSPECTION (Q13-Q22)
Q13 [ ] Affected code read with citations?         (R-PLAN-09)
Q14 [ ] Test baseline recorded?                    (R-PLAN-10)
Q15 [ ] One critical path traced?                  (R-PLAN-12)
Q16 [ ] Conventions classified by enforcer?        (R-PLAN-14)
Q17 [ ] Partial work searched and logged?          (R-PLAN-15)
Q18 [ ] Inspection evidence in the plan?           (R-PLAN-16)
Q19 [ ] No-suite baseline substitute named?        (R-PLAN-10)
Q20 [ ] Unrunnable-system limits recorded?         (R-PLAN-11)
Q21 [ ] Prior decisions checked?                   (R-PLAN-59)
Q22 [ ] Inspection stopped at diminishing returns? (R-PLAN-09)

ARCHITECTURE (Q23-Q36)
Q23 [ ] Two viable options incl. smallest?         (R-PLAN-17)
Q24 [ ] Attributes ranked before comparing?        (R-PLAN-18)
Q25 [ ] Smallest sufficient structure chosen?      (R-PLAN-20)
Q26 [ ] Trade-offs named for every option?         (R-PLAN-19)
Q27 [ ] Decisions classified one/two-way?          (R-PLAN-25)
Q28 [ ] Failure modes designed per dependency?     (R-PLAN-21)
Q29 [ ] Boundaries with crossing data defined?     (R-PLAN-22)
Q30 [ ] Org-chart fit checked?                     (LAW-P-01)
Q31 [ ] Declined structures have triggers?         (LAW-P-10)
Q32 [ ] Future-proofing budgeted?                  (LAW-P-09)
Q33 [ ] Communication map checked?                 (R-PLAN-24)
Q34 [ ] Sketch vs record split clean?              (R-PLAN-53)
Q35 [ ] Thin evidence chose reversible?            (R-PLAN-26)
Q36 [ ] Over-engineering sweep run?                (LAW-P-09)

DECOMPOSITION (Q37-Q48)
Q37 [ ] Slices vertical and outcome-named?         (R-PLAN-27)
Q38 [ ] Invisible-middle work sliced to demos?     (R-PLAN-31)
Q39 [ ] Sizes within one to two days?              (R-PLAN-28)
Q40 [ ] Walking skeleton first?                    (R-PLAN-31)
Q41 [ ] Order justified by risk retired?           (R-PLAN-30)
Q42 [ ] Dependencies declared?                     (R-PLAN-32)
Q43 [ ] Every slice independently verifiable?      (R-PLAN-29)
Q44 [ ] Slice vocabulary kept in tickets?          (R-PLAN-34)
Q45 [ ] No over-fine slicing?                      (R-PLAN-28)
Q46 [ ] Compatibility promises registered?         (R-PLAN-33)
Q47 [ ] Done lines written before starts?          (R-PLAN-34)
Q48 [ ] Uncertainty sliced as experiments?         (WF-P-09)

ESTIMATION (Q49-Q55)
Q49 [ ] Ranges with width reasons?                 (R-PLAN-50)
Q50 [ ] Reference-class anchor used?               (LAW-P-06)
Q51 [ ] Confidence stated with reason?             (R-PLAN-50)
Q52 [ ] Experiment-dependent estimates branched?   (R-PLAN-47)
Q53 [ ] Stakeholder block has narrowing dates?     (R-PLAN-50)
Q54 [ ] Recalibration log kept?                    (LAW-P-06)
Q55 [ ] Commitment boundary defined?               (SC-11)

DECISION RECORDS (Q56-Q64)
Q56 [ ] Record-worthiness test applied?            (R-PLAN-53)
Q57 [ ] Records use the minimal template?          (R-PLAN-60)
Q58 [ ] Written by decider, reviewed by dissenter? (R-PLAN-53)
Q59 [ ] Consequences honest and falsifiable?       (R-PLAN-44)
Q60 [ ] Review dates picked by trigger?            (R-PLAN-57)
Q61 [ ] Supersession, never overwrite?             (R-PLAN-56)
Q62 [ ] Relitigation routed to evidence?           (R-PLAN-59)
Q63 [ ] Records linked from code?                  (R-PLAN-55)
Q64 [ ] Index maintained with statuses?            (R-PLAN-56)

RISKS AND UNKNOWNS (Q65-Q73)
Q65 [ ] Unknowns and risks separated?              (R-PLAN-45)
Q66 [ ] Cheapest-experiment ladder walked?         (LAW-P-12)
Q67 [ ] Experiments timeboxed with fallbacks?      (R-PLAN-47)
Q68 [ ] Register rows complete?                    (R-PLAN-45)
Q69 [ ] Risks owned by persons?                    (R-PLAN-45)
Q70 [ ] Replan triggers observable?                (R-PLAN-51)
Q71 [ ] Irreversible steps gated?                  (R-PLAN-49)
Q72 [ ] Register maintained on a cadence?          (R-PLAN-52)
Q73 [ ] Register stays small and moving?           (R-PLAN-46)

PROCESS (Q74-Q82)
Q74 [ ] Over-process triage run?                   (activation rules)
Q75 [ ] Enough-planning check passed?              (quality checks)
Q76 [ ] Changes triaged, not silently absorbed?    (R-PLAN-51)
Q77 [ ] Disagreements turned into comparisons?     (R-PLAN-19)
Q78 [ ] Sessions sized, artifacts connect them?    (R-PLAN-16)
Q79 [ ] Plan owner named after gates?              (R-PLAN-52)
Q80 [ ] Planning vs refinement boundary held?      (R-PLAN-34)
Q81 [ ] Plan onboards a newcomer unaided?          (R-PLAN-16)
Q82 [ ] Deviations recorded with compensation?     (waiver discipline)

TROUBLESHOOTING CHECKS (Q83-Q92)
Q83 [ ] Paralysis converted to experiments?        (LAW-P-12)
Q84 [ ] Refutation clause usable and used?         (R-PLAN-44)
Q85 [ ] Oversized slices split at proof seams?     (R-PLAN-28)
Q86 [ ] Records discoverable from code?            (R-PLAN-55)
Q87 [ ] Unconfirmed statements handled per rules?  (R-PLAN-01)
Q88 [ ] Estimate rejections diagnosed, not padded? (R-PLAN-50)
Q89 [ ] Option splits resolved by mechanism?       (R-PLAN-25)
Q90 [ ] Agent artifacts evidence-linked?           (PI-08, PR-01)
Q91 [ ] Design pressure parked out of gates?       (WF-P-07)
Q92 [ ] Recurring findings fixed at templates?     (change control)

Verdict: proceed / proceed with named risks / replan
Why, in one sentence: ______________________________________________
```

## Appendix B - Planning loop on one page

<a id="appendix-b-planning-loop"></a>

The whole planning phase, compressed to the loop its answers describe. The diagram is the shape; the numbers are the questions that carry the detail for each stop. It is meant to be pasted into a plan document's front page or a team wiki, so that a newcomer sees the loop before reading any single answer.

```text
THE PLANNING LOOP

 request -> [1] RESTATE + CLASSIFY            (Q01, Q08, Q10)
                 |
        [2] INSPECT the project               (Q13-Q22)
             tests, CI, one critical path, partial work
                 |
        [3] DEFINE the problem                (Q02-Q07, Q11, Q12)
             four parts, outcome signal, baseline, scope, non-goals
                 |
             == GATE 1: Definition ==         (checklists PS, SN, PI)
                 |
        [4] CHOOSE the approach               (Q23-Q36)
             ranked attributes, two options incl. smallest,
             trade-offs, failure modes, boundaries, one-way marks
                 |
        [5] SLICE the work                    (Q37-Q48)
             vertical, 1-2 days, walking skeleton, order by risk
                 |
        [6] VERIFY + ESTIMATE                 (Q39, Q47, Q49-Q55)
             per-slice proof, baselines, ranges with confidence
                 |
        [7] GUARD the unknowns                (Q65-Q73)
             register, cheapest experiments, timeboxes, triggers,
             gates on one-way steps
                 |
        [8] RECORD + COMMUNICATE              (Q56-Q64, Q79, Q81, Q82)
             records with loss reasons, index, audience, deviations
                 |
             == GATE 2: Design ==             (checklists AD..PR)
                 |
        first slice starts -> register alive -> recalibrate (Q54)
                 |
        (trigger fires?) --yes--> replan affected scope (Q76, Q84)
                 |--no-->
        next slice ... until done line of the effort (SN-09)
```

## Appendix C - Symptom router

<a id="appendix-c-symptom-router"></a>

A router for the moment when someone knows only the symptom. Each row names the feeling in one line, the questions that diagnose it, and the first action to take today. The router is a triage tool, not a diagnosis; the answers behind the question numbers carry the templates and the rules.

| Symptom | Questions to read | First action |
| --- | --- | --- |
| The request keeps changing meaning between meetings | Q01, Q09, Q11 | Send the restatement form with a deadline. |
| Nobody can say what success looks like | Q03, Q04 | Write the outcome signal line with a bound. |
| The plan starts from a feature name | Q02, Q06, Q10 | Run the deletion test on the statement. |
| Nobody read the code before designing | Q13, Q15, Q22 | Trace one critical path, ninety minutes. |
| "Tests pass" but nobody knows which tests | Q14, Q19 | Record the baseline command and output. |
| The design has one option and much enthusiasm | Q23, Q25, Q36 | Draw the smallest honest competitor. |
| The trade-off debate never lands | Q24, Q26, Q77 | Rank the attributes in writing. |
| Reversible and irreversible choices look alike | Q27, Q35, Q71 | Mark each decision one-way or two-way. |
| Integration fails at the end, every time | Q37, Q38, Q46 | Re-cut the slices vertically, skeleton first. |
| Slices keep slipping past their size | Q39, Q85 | Split at verification seams today. |
| Nobody knows when a slice is done | Q47, Q44 | Write done lines with their proof commands. |
| Estimates are numbers, then arguments | Q49-Q53 | Publish ranges with confidence and narrowing dates. |
| The same decision is re-argued quarterly | Q56, Q61, Q62 | Write the record; route relitigation to evidence. |
| The risk register was written once, in the past | Q72, Q73, Q67 | Give it a cadence in an existing meeting. |
| Experiments run forever without findings | Q66, Q67 | Attach deadline, deliverable, and fallback per row. |
| Scope grows without decisions | Q76, SN items | Triage the change; park or scope it in writing. |
| Gates feel like rituals | Q91, Q92 | Run the two-minute test on three P marks. |
| The plan is fluent but nothing checks out | Q90, Q84 | Demand file citations; run one verification command. |
| New teammates need a week of oral history | Q81, Q18 | Hand over the plan and the index; fix what fails. |
| The plan was approved and is now visibly wrong | Q84, Q76 | Invoke the refutation clause; replan the affected scope. |

Two usage notes. First, a symptom that appears in three or more rows is a process smell rather than a plan defect: "slices keep slipping" plus "estimates are arguments" plus "integration fails late" usually means the vertical-slice discipline is missing entirely, and the fix is the whole decomposition section, not one question. Second, when the router and the checklists disagree about where a failure lives, the checklists win for grading and the router wins for routing; they are two views of one pack, and the difference between them is itself worth a line in the plan's objections list.


## Sources and adaptation

<a id="sources-and-adaptation"></a>

Every answer above is derived from the pack it ships with: the skill's own standards, the sixty rules in `../rules/planning-rule-catalog.md`, the fifteen laws in `../laws/planning-laws.md`, the nine workflows in `../workflows/planning-workflows.md`, and the supporting volumes on skills, process, research methods, and domain playbooks in `../rules/planning-and-architecture-skills.md`, `../workflows/product-process.md`, `../workflows/research-methods.md`, and `../references/domain-playbooks.md`. Where an answer states a default that your context contradicts, adapt deliberately: record the deviation per Q82, tighten or relax through the catalog's change control per Q92, and keep the citations intact so the next reader can still trace the authority. An FAQ that cannot be argued with cannot be improved, and this one is written to be argued with, in writing, with evidence.
