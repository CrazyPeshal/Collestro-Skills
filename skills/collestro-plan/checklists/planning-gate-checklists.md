# Planning Gate Checklists (Gate 1 - Definition, Gate 2 - Design)

<a id="planning-gate-checklists"></a>

This file converts the planning skill into two printable gates. A gate is a decision point with evidence: the plan crosses it, crosses it with named and owned risks, or goes back for repair. Gate 1 (Definition) closes when the problem is stated, bounded, and grounded in a real inspection of the existing project. Gate 2 (Design) closes when the approach is chosen and justified, sliced into verifiable units, risk-listed, recorded, and reviewed by someone who did not write the plan.

The checklists are deliberately mechanical. Each item names the rule it verifies from the rule catalog, and every rule traces back through that catalog to a law in the laws volume. A checklist item that feels like bureaucracy is either a defect in this file or a reminder that the underlying rule was paid for once already; the rule and law links exist so you can tell which, in about a minute of reading.

Printing and filling are the intended use. Print the file, or copy the relevant checklist into the plan document, and mark items with P, F, or NA beside the item ID. Marking takes minutes when the plan is real and hours when it is not; that asymmetry is the point. A checklist is a sieve, not a form to admire.

Read sections 1 and 2 before using any checklist: they define the marks, the honest NA, and gate theater, which is the most common way checklists rot. Sections 3 and 4 define what each gate covers and what closes it. Sections 5 through 14 are the ten checklists. Sections 15 through 19 hold the scorecards, a worked example, and the mapping back to the workflows and laws volumes. Appendices A through D provide compact marking sheets, an item index by rule ID, a gate-day run sheet, and a severity and waiver quick reference.

## Table of contents

<a id="toc"></a>

- [1. How marking works](#marking-rule)
- [2. Honest NA and the anti-pattern of gate theater](#honest-na-and-gate-theater)
  - [2.1 The honest NA](#the-honest-na)
  - [2.2 Gate theater](#gate-theater)
  - [2.3 The two-minute test](#the-two-minute-test)
- [3. Gate 1 - Definition: scope, entry, and exit](#gate-1-definition)
  - [3.1 What Gate 1 decides](#gate-1-decides)
  - [3.2 Entry and exit conditions](#gate-1-entry-exit)
  - [3.3 What Gate 1 does not decide](#gate-1-not-decides)
- [4. Gate 2 - Design: scope, entry, and exit](#gate-2-design)
  - [4.1 What Gate 2 decides](#gate-2-decides)
  - [4.2 Entry and exit conditions](#gate-2-entry-exit)
  - [4.3 What Gate 2 does not decide](#gate-2-not-decides)
- [5. Checklist PS - Problem statement (Gate 1)](#checklist-ps)
- [6. Checklist SN - Scope and non-goals (Gate 1)](#checklist-sn)
- [7. Checklist PI - Project inspection (Gate 1)](#checklist-pi)
- [8. Checklist AD - Architecture decision (Gate 2)](#checklist-ad)
- [9. Checklist SP - Slice plan (Gate 2)](#checklist-sp)
- [10. Checklist VP - Verification plan (Gate 2)](#checklist-vp)
- [11. Checklist RK - Risk and unknowns (Gate 2)](#checklist-rk)
- [12. Checklist DR - Decision record (Gate 2)](#checklist-dr)
- [13. Checklist SC - Stakeholder communication (Gate 2)](#checklist-sc)
- [14. Checklist PR - Plan review, peer review of a plan (both gates)](#checklist-pr)
- [15. Gate summary scorecards](#gate-scorecards)
- [16. Worked example: one plan through both gates](#worked-example)
- [17. Mapping to the planning workflows](#mapping-workflows)
- [18. Mapping to the planning laws](#mapping-laws)
- [19. Printing, copying, and adapting this file](#adapting-this-file)
- [Appendix A - Compact marking sheets](#appendix-a-compact-sheets)
- [Appendix B - Item index by rule ID](#appendix-b-item-index)
- [Appendix C - Gate-day run sheet](#appendix-c-gate-day-run-sheet)
- [Appendix D - Severity and waiver quick reference](#appendix-d-severity-and-waivers)

## 1. How marking works

<a id="marking-rule"></a>

Every checklist in this file is a list of items, and every item is graded with exactly one mark. The marks are intentionally coarse, because a gate decision is coarse: proceed, repair, or skip with a reason.

| Mark | Meaning | What it requires |
| --- | --- | --- |
| P | Pass | The named evidence exists, is fresh for this plan, and can be shown without asking the author to explain. |
| F | Fail | The evidence is missing, stale, vague, or contradicted by the artifact under review. |
| NA | Not applicable | The item's condition genuinely cannot arise for this plan, and a one-line reason is written beside the item. |

Five rules hold across all ten checklists, and none of them is negotiable at review time:

1. One mark per item, written beside the item ID. An item with no mark is an F, because silence is not evidence; the gate grades artifacts, not intentions, and an unmarked item is an artifact that is silent.
2. Evidence over assertion. A P requires an artifact: a file link, a command output, a dated quote, a measurement, a diff. "We discussed it in the meeting" is context, not evidence, and never converts an F into a P.
3. Freshness. Evidence must be produced for this plan. Last quarter's test baseline, an old inspection note, or a previous plan's ADR are inputs to the work, not evidence of it, unless they are re-validated and re-dated as part of this plan.
4. Verifier independence. Whoever marks an item must be able to point at the evidence on their own. If only the author can interpret the evidence, the item is an F, because a gate that depends on the author's narration is not a gate.
5. F is information, not blame. An F recorded early is the cheapest possible finding; the whole design of these checklists exists to move findings from delivery time, where they cost a replan, to gate time, where they cost a sentence.

Strength follows the rule each item cites. Items that verify a MUST-level rule are blockers: the gate does not close while any of them is F without a recorded waiver from the catalog's waiver process. Items that verify SHOULD-level rules are majors: the gate can close with a named risk, and the fix lands before the first slice starts. The severity legend that defines these grades lives in section 2 of the rule catalog: see `../rules/planning-rule-catalog.md`.

On paper, replace each empty checkbox with the mark inside the brackets: `[P]`, `[F]`, or `[NA]`. Write the date and the marker's initials in the checklist header line, and write NA reasons beside the item, not in a separate appendix, because a reason nobody reads while reading the item is a reason that does not exist. Each checklist ends with a scoring line; copy it into the gate scorecard in section 15, which is the one page a reviewer of the whole plan actually reads.

Two habits keep the marks honest. First, mark items in one sitting and in item order; cherry-picking the easy items first hides exactly the gaps the order was designed to expose. Second, when an item is borderline, mark F and write one sentence about why; a borderline P that later turns out wrong costs a replan, while a borderline F costs a paragraph and maybe an hour of work.

## 2. Honest NA and the anti-pattern of gate theater

<a id="honest-na-and-gate-theater"></a>

Two failure modes kill checklists. The first is the dishonest NA, which launders unfinished work into a clean scorecard. The second is gate theater, which turns the gate into a ritual that produces marks instead of decisions. Both are cheaper to prevent than to detect late, and both are visible if you know the signs.

### 2.1 The honest NA

<a id="the-honest-na"></a>

NA is a claim about the world, not about effort. An item is NA when its condition cannot arise for this plan; it is never NA because the work has not been done yet, because the owner was busy, or because the team decided the item is unimportant. "We have not traced a critical path yet" is an F, not an NA. "This plan touches no public API, so API-deprecation items cannot apply" is an NA, and it needs one line saying exactly that.

The working rules for NA:

- NA requires a reason line beside the item. An NA without a reason is an F, and a reviewer grades it as one.
- NA must be about the item's condition, not its cost. "Too expensive to verify on staging" is not an NA; it is a risk that belongs in the risk checklist with an experiment attached.
- NA is spot-checked. A reviewer picks any two NA items per checklist and asks the author to defend the reason in one sentence each; a reason that needs three sentences is usually a deferred F.
- NA has a budget. If more than a fifth of a checklist's items are NA, the wrong checklist is probably in use for this plan, or the plan's scope statement is lying about what it touches. Either way, stop and reconcile before marking further.
- Deferred is a word, and it is not a mark. Work that is real but postponed moves to the slice plan or the risk register with an owner and a date. It never stays in the checklist as NA.

The honest NA is what makes the other marks trustworthy. A scorecard where every item is P looks perfect and means nothing; a scorecard with a few defended NAs and two or three Fs reads like a real plan being reviewed by real people, which is exactly what a gate is for.

### 2.2 Gate theater

<a id="gate-theater"></a>

Gate theater is the practice of running the forms of a gate without its function: items get marked, the meeting ends, and no decision changed. The marks exist to be auditable, so theater is usually visible in the artifacts if anyone looks. These are the recurring symptoms, with the correction that works for each.

| Symptom of theater | What is actually happening | Correction |
| --- | --- | --- |
| All items marked P in under five minutes | Items were marked from memory, not from evidence. | Apply the two-minute test below to three random P items. |
| Checklist filled after the approval meeting | The gate ratified a decision made elsewhere. | Re-run the gate; the date on the marks must precede the approval date. |
| One person marks every checklist alone | The gate became the author grading their own exam. | A second person marks Gate 2; see checklist PR in section 14. |
| NA on every hard item, no reasons | Unfinished work is being laundered. | Convert reason-less NAs to F and re-score. |
| Evidence lines say "see discussion" | Nothing exists to audit. | Replace with a link, a command, or a quote, or mark F. |
| The same checklist re-marked weekly | The gate became a status meeting. | Gates run when the artifact is ready, not on a calendar. |
| F items vanish without a fix note | Findings are being deleted instead of resolved. | Every F that becomes P cites the artifact that changed. |

Gate theater is not malice; it is what a process degrades into when the marks cost more than the findings. The countermeasure is to keep evidence cheap: a link pasted beside an item is cheap, a screenshot is cheap, a one-line command output is cheap. The moment evidence starts requiring a slide deck, the team will start producing marks instead, and the gate will have become a calendar event with a checklist costume.

### 2.3 The two-minute test

<a id="the-two-minute-test"></a>

The two-minute test is the cheapest audit of a marked checklist, and it can be run by anyone at any time. Pick any P item and ask the marker: show me the evidence, now, without narration. If the evidence appears within two minutes and speaks for itself, the mark stands. If the marker opens a meeting notes file, starts explaining context, or says "I can get that to you", the mark is an F in disguise, and the checklist should be re-scored on the spot.

Run the test on three items per gate, chosen at random, not by the author. A gate that survives the two-minute test is real; a gate that fails it has told you the most important thing about the plan, which is that its paper and its reality have diverged, and the divergence is now visible at a cost of six minutes instead of a quarter.

## 3. Gate 1 - Definition: scope, entry, and exit

<a id="gate-1-definition"></a>

### 3.1 What Gate 1 decides

<a id="gate-1-decides"></a>

Gate 1 answers one question: is the problem defined well enough that a design can be chosen for it, and is the ground truth of the project actually known? It is the gate between "we should really do something about this" and "here is the problem, the boundary, and what the project actually looks like today". Everything after Gate 1 inherits its output, which is why the definition checklists are front-loaded with blockers: a design chosen for a misstated problem is a well-executed answer to the wrong question.

Gate 1 closes on three checklists: PS (problem statement), SN (scope and non-goals), and PI (project inspection). The problem brief that carries their evidence is usually one to two pages; if it is longer, the plan is smuggling design work into the definition phase, and the design parts should be cut and moved past the gate.

### 3.2 Entry and exit conditions

<a id="gate-1-entry-exit"></a>

Entry conditions are minimal on purpose, because Gate 1 exists to create clarity, not to demand it: a request in some written form, read access to the affected project, and access to the requester or their written record for confirmation. If none of these exist, the planning skill is being applied to an imaginary request, and the fix is outside the checklists.

The exit rule is mechanical. All three checklists are marked in one sitting. Every F on a blocker item either gets fixed, with new evidence, or gets a recorded waiver citing the rule catalog's waiver process. Every F on a major item becomes a named risk with an owner, or gets fixed. NA items carry reasons. The scorecard from section 15 is copied into the plan document with the date and the marker's initials. When those lines are true, Gate 1 is closed, and design work may begin.

Who marks Gate 1: the plan author marks first, and one other person who has read the request but not written the brief confirms the marks or disputes them item by item. The confirmation is not a ceremony; it is the cheapest available defense against an author grading their own exam, and it routinely catches one or two soft P marks per plan.

Timebox: sixty minutes for the three checklists on a plan of ordinary size. If marking takes longer, the brief is too big, the evidence is missing, or the gate is being re-litigated; all three are findings, and all three are cheaper than the replan they preempt.

### 3.3 What Gate 1 does not decide

<a id="gate-1-not-decides"></a>

Gate 1 does not choose an architecture, does not name technologies, does not size the team, and does not commit to dates. Those belong to Gate 2 and to delivery. A Gate 1 review that spends its time debating frameworks has already failed, whatever its scorecard says, because it is reviewing a design for a problem the room has not agreed on yet. If design pressure appears at Gate 1, park it in one line in the brief under "options to consider", and let the architecture checklist handle it properly at Gate 2.

## 4. Gate 2 - Design: scope, entry, and exit

<a id="gate-2-design"></a>

### 4.1 What Gate 2 decides

<a id="gate-2-decides"></a>

Gate 2 answers one question: is the chosen approach justified, sliced into verifiable units, honest about its risks, and recorded well enough that the next person will not relitigate it? It is the gate between "here is the problem" and "here is the plan we will execute and be able to prove wrong". Gate 2 closes on seven checklists: AD (architecture decision), SP (slice plan), VP (verification plan), RK (risk and unknowns), DR (decision record), SC (stakeholder communication), and PR (plan review).

The checklists are ordered on purpose. AD, SP, and VP produce the substance of the plan. RK, DR, and SC wrap it honestly. PR is last because peer review of a finished plan finds things no amount of self-checking finds, and because a plan that has not survived a second reader is not yet a plan.

### 4.2 Entry and exit conditions

<a id="gate-2-entry-exit"></a>

Entry requires a closed Gate 1 or an explicit, recorded waiver of it. A team that skips Gate 1 and enters Gate 2 directly is usually designing for a problem that has never been written down, and the peer reviewer's first two questions will be the problem statement's four parts and the non-goals; entering without Gate 1 just moves the argument to a room with less patience for it.

The exit rule mirrors Gate 1: all seven checklists marked in one sitting, Fs on blocker items fixed or waived with a recorded reason, Fs on major items converted to named risks with owners, NAs justified, and the scorecard copied into the plan. The difference is who marks: the author marks AD, SP, VP, RK, DR, and SC, but PR is marked by the peer reviewer, and the peer reviewer's F marks are not negotiable by the author; they are resolved with evidence or escalated, not argued down.

Timebox: two hours for all seven checklists on a plan of ordinary size, usually split into one hour of author marking and one hour of peer review. A Gate 2 that consumes a day is a signal that the plan is too large for one gate, and the correct response is to split the plan, not to extend the meeting.

### 4.3 What Gate 2 does not decide

<a id="gate-2-not-decides"></a>

Gate 2 does not guarantee the plan is right; it guarantees the plan is checkable. A plan can pass Gate 2 on Tuesday and be refuted by evidence on Thursday, which is why the verification checklist and the risk checklist both demand the evidence that would refute the plan, not just confirm it. Passing the gate buys the right to start the first slice, nothing more, and the replan triggers recorded in the risk checklist are the mechanism by which the plan stays honest after the meeting ends.


---

## 5. Checklist PS - Problem statement (Gate 1)

<a id="checklist-ps"></a>

### 5.1 Purpose and when to run

The problem-statement checklist verifies that the plan's first page states a problem rather than a solution, and that the statement is specific enough to be wrong in public. It corresponds to Group A of the rule catalog (R-PLAN-01 through R-PLAN-08) and to workflow WF-P-01, "Vague idea to defined problem", in `../workflows/planning-workflows.md`. Run it first, always: every later artifact inherits the problem statement, so a defect here compounds through the whole plan.

The four-part shape comes from the skill itself: the user, the situation, the barrier, the outcome. A statement that has all four can be tested; a statement that has a feature name cannot. Most failing statements fail in the same two ways, so the item blocks below include the two cheapest tests: the deletion test for solution language, and the swap test for specificity.

### 5.2 Items

Marker: ____________ Date: ____________ Plan: ____________

- [ ] **PS-01 (R-PLAN-01, MUST). The request was restated in the plan's own words before any design work began.**
  - P: a dated restatement paragraph exists in the brief and differs in wording from the request.
  - F: the brief quotes the request verbatim and calls it a problem statement.
  - NA: never; this item applies to every plan.
  - Evidence: the restatement paragraph, plus the requester's confirmation or correction.
  - If F: stop the gate, write the restatement, and restart this checklist from PS-01.

- [ ] **PS-02 (R-PLAN-02, MUST). The statement has all four parts: user, situation, barrier, outcome.**
  - P: a reader can point at the clause carrying each of the four parts.
  - F: any of the four parts is missing or is implied rather than stated.
  - NA: never.
  - Evidence: the four clauses, ideally annotated or underlined in the brief.
  - If F: rewrite the statement as four clauses before marking anything else.

- [ ] **PS-03 (R-PLAN-02, SHOULD). The user is a role or a person, not a department or "the system".**
  - P: the statement names "an operations analyst preparing a proposal", not "ops" or "the backend".
  - F: the only noun for the user is a team, a tier, or an architectural component.
  - NA: acceptable only when the plan provably has no human user; the reason must say who is affected instead.
  - Evidence: the user clause, quoted.
  - If F: re-interview or re-read with the question "who exactly is blocked, by title".

- [ ] **PS-04 (R-PLAN-04, MUST). The statement is solution-free; it survives the deletion test.**
  - P: deleting the proposed feature's name from the statement leaves it intact.
  - F: the statement contains "add", "build", "a search bar", "a new service", or equivalent solution nouns.
  - NA: never.
  - Evidence: the statement with the proposed solution words struck through and the meaning intact.
  - If F: rewrite until the statement could be true even if the proposed feature were abandoned.

- [ ] **PS-05 (R-PLAN-05, MUST). An outcome signal is named and is observable.**
  - P: the brief names what will be observed, where, and within what bound (time, rate, count, cost).
  - F: the outcome is adjectives: "better", "faster", "cleaner", "more usable".
  - NA: never.
  - Evidence: the outcome sentence, with its number and its observation point.
  - If F: replace the adjective with a measurement a person could take without asking the author.

- [ ] **PS-06 (R-PLAN-40, SHOULD). A current-state number for the outcome signal is recorded.**
  - P: the brief contains today's value of the signal, with the date and how it was obtained.
  - F: the improvement target exists but the baseline does not.
  - NA: acceptable when the signal is genuinely new behavior with no current instance; the reason must say so.
  - Evidence: the baseline number, its source (query, log, ticket count), and its date.
  - If F: spend the hour to measure; a target without a baseline is a direction, not an outcome.

- [ ] **PS-07 (R-PLAN-06, SHOULD). Assumptions are listed, each with a validation method.**
  - P: the brief lists at least the three riskiest assumptions and how each would be confirmed or refuted.
  - F: assumptions are unstated, or listed without a method.
  - NA: never; every plan has assumptions, including "the problem is real".
  - Evidence: the assumption list with one method line per assumption.
  - If F: run the assumption-mapping pass from `../workflows/product-process.md`, chapter on discovery.

- [ ] **PS-08 (LAW-P-12, SHOULD). The riskiest assumption is paired with the cheapest experiment that tests it.**
  - P: the experiment costs hours or a conversation, not a build.
  - F: the only proposed test of the riskiest assumption is building the feature.
  - NA: acceptable when all remaining assumptions are already evidenced; the reason must cite the evidence.
  - Evidence: the experiment line, with its cost and owner.
  - If F: consult the cheapest-experiment law in `../laws/planning-laws.md` and rewrite the test downward.

- [ ] **PS-09 (R-PLAN-07, MUST). The request was classified before planning started.**
  - P: the brief names the class (defect, refactor, migration, integration, new capability, and so on).
  - F: planning artifacts exist with no class recorded, so the applicable workflow was chosen by mood.
  - NA: never.
  - Evidence: the classification line in the brief, which selects the workflow.
  - If F: classify now using the trigger table in `../workflows/planning-workflows.md`, section 1.

- [ ] **PS-10 (R-PLAN-08, MUST). No planning proceeded from a feature title alone.**
  - P: the trail shows a restated, classified request with a four-part statement before options were drawn.
  - F: artifacts show options, diagrams, or estimates that predate any problem statement.
  - NA: never.
  - Evidence: document history or dates in the brief showing statement before design.
  - If F: backfill nothing; restate the problem and re-run the gates in order, discarding design artifacts that no longer fit.

- [ ] **PS-11 (R-PLAN-02, SHOULD). The statement passes the swap test for specificity.**
  - P: a second reader, given only the statement, would plan the same problem, not a different one.
  - F: two readers produce two different problems from the same sentence.
  - NA: never.
  - Evidence: a one-line note from a reader outside the planning session stating the problem as they understood it.
  - If F: sharpen the situation clause; most swap failures come from a vague situation, not a vague user.

- [ ] **PS-12 (LAW-P-05, SHOULD). The pain is evidenced by behavior or records, not only by assertion.**
  - P: tickets, logs, observed workarounds, or interview notes are cited for the barrier.
  - F: the only support for the problem is someone's opinion, however senior.
  - NA: acceptable for genuinely new capabilities with no existing behavior; the reason must name what will be watched instead.
  - Evidence: links to the tickets, queries, or notes, with counts and dates.
  - If F: gather the cheapest records first; a plan built on assertion inherits the assertion's failure modes.

- [ ] **PS-13 (LAW-P-05, SHOULD). The outcome signal resists gaming.**
  - P: the brief notes how the signal could be hit while the real problem persists, and names a guard.
  - F: the signal can be satisfied by moving work around without helping the user.
  - NA: acceptable when the signal is a direct observation of the barrier itself; the reason must say why gaming is structurally impossible.
  - Evidence: the gaming note and the guard (a second signal, a qualitative check, a manual audit).
  - If F: add a guard signal; the law-aware worksheet in `../laws/planning-laws.md`, Appendix B, has the standard wording.

- [ ] **PS-14 (R-PLAN-01, MUST). The requester confirmed the restatement in writing.**
  - P: a message, comment, or sign-off line exists where the requester accepted or corrected the restatement.
  - F: the restatement was never shown to the requester, or confirmation is verbal only.
  - NA: acceptable only when the requester is provably unavailable and the plan says who accepted the risk in their place.
  - Evidence: the confirmation, quoted with its date.
  - If F: send the restatement; a problem the requester does not recognize is a problem the acceptance criteria will not survive.

### 5.3 Scoring this checklist

| Result | Rule |
| --- | --- |
| All items P | Gate 1 may close on the problem statement. |
| Any blocker item F without waiver | Gate 1 does not close; fix and re-run from the top. |
| Blocker F with recorded waiver | Gate closes; the waiver link is written beside the item. |
| Any SHOULD item F | Gate closes with a named risk; the risk moves to checklist RK with an owner. |

Score line to copy: `PS: __ of 14 P, __ F (blockers: __), __ NA. Verdict: ____`.

### 5.4 Common failure patterns

| Pattern | Tell | Fix |
| --- | --- | --- |
| Feature restated as problem | The statement names a UI element or a service. | PS-04 deletion test, rewrite. |
| Department as user | "Support", "sales", "the platform" is the only actor. | PS-03, ask for the title of the blocked person. |
| Adjective outcome | "Faster and more reliable". | PS-05, demand number, place, and bound. |
| Missing baseline | Target exists, today's value does not. | PS-06, measure before planning further. |
| Assumption pileup | Ten unstated beliefs behind one sentence. | PS-07 and PS-08, map and test cheapest first. |
| Late discovery of the real requester | Confirmation asked after options were drawn. | PS-14, reconfirm before Gate 2. |

### 5.5 Where the rules live

Group A rules are stated with severity, verification method, and law citations in `../rules/planning-rule-catalog.md`, section 3. The law-level reasoning for solution-free statements and observable outcomes is in `../laws/planning-laws.md` under LAW-P-05 and LAW-P-06. The step-by-step procedure that produces the statement is WF-P-01 in `../workflows/planning-workflows.md`.

---

## 6. Checklist SN - Scope and non-goals (Gate 1)

<a id="checklist-sn"></a>

### 6.1 Purpose and when to run

The scope and non-goals checklist verifies that the plan says what it will do, what it will not do, and under what constraints, in sentences that a stranger could check. It verifies R-PLAN-03 and the constraint-mapping step of the skill's workflow. Scope failures are quiet: they surface as "why is this in the plan" three weeks later, or as a non-goal quietly implemented because nobody wrote it down. Run this checklist immediately after PS, because a problem statement without a boundary is an invitation to argue.

The distinctive discipline of this checklist is the non-goals list. Non-goals are not a disclaimer; they are decisions made now to prevent debates later, and each one is worth one line of reason. The items below also pin the constraints, because scope chosen without constraints is scope chosen by accident.

### 6.2 Items

Marker: ____________ Date: ____________ Plan: ____________

- [ ] **SN-01 (R-PLAN-03, MUST). Scope is stated explicitly: what is in, in observable terms.**
  - P: the scope section lists behaviors or deliverables that could each be verified.
  - F: scope is a theme ("improve onboarding") or a component list with no behavior.
  - NA: never.
  - Evidence: the scope list, each line verifiable on its own.
  - If F: rewrite scope lines as observable behavior, reusing the outcome signal's vocabulary.

- [ ] **SN-02 (R-PLAN-03, MUST). Non-goals are explicit and named.**
  - P: the brief lists at least the three most tempting expansions and says the plan will not do them.
  - F: the brief has no non-goals section, or it says only "out of scope: details later".
  - NA: never; every plan has neighbors it must refuse.
  - Evidence: the non-goals list with names, not categories.
  - If F: run the "someone will ask" pass below and write down what the team will refuse.

- [ ] **SN-03 (R-PLAN-03, SHOULD). Each non-goal carries a one-line reason.**
  - P: every non-goal says why it is out: cost, risk, another owner, another plan.
  - F: non-goals are bare names, so each one will be relitigated in review.
  - NA: never.
  - Evidence: the reason lines themselves.
  - If F: write the reasons; a non-goal without a reason is a suggestion.

- [ ] **SN-04 (R-PLAN-03, SHOULD). The scope boundary has explicit edge cases.**
  - P: the brief answers two or three "does the plan include X" questions at the edges of the boundary.
  - F: the boundary is defined only by examples at the center.
  - NA: never.
  - Evidence: the edge-case Q and A lines in the brief.
  - If F: collect the questions a reviewer would ask first and answer them in the scope section.

- [ ] **SN-05 (R-PLAN-05, SHOULD). Scope traces to the outcome signal.**
  - P: every scope line plausibly moves the named outcome; lines that do not are marked as such.
  - F: scope contains items that exist for reasons the brief never states.
  - NA: never.
  - Evidence: the trace, even if it is a one-word annotation per scope line.
  - If F: move untraceable lines to non-goals or add the reason that justifies them.

- [ ] **SN-06 (R-PLAN-03, SHOULD). Adjacent work is parked with a pointer, not silently absorbed or ignored.**
  - P: near-miss items have a line saying where they live instead (backlog, other team, later slice).
  - F: adjacent work is either silently included or silently ignored.
  - NA: never.
  - Evidence: the parking lines with their destinations.
  - If F: create the parking lines; silent absorption is how scope doubles without a decision.

- [ ] **SN-07 (skill: map the constraints, MUST). Technical, business, legal, accessibility, performance, and operational constraints are listed.**
  - P: the brief lists constraints per category, each stated as a boundary the design must respect.
  - F: constraints are scattered in prose or missing categories the plan obviously touches.
  - NA: acceptable per category only; "no legal constraints apply" needs the one-line reason.
  - Evidence: the constraint table with its per-category lines.
  - If F: run the constraint mapping step of the skill's workflow and fill the table.

- [ ] **SN-08 (R-PLAN-04, MUST). Scope does not presuppose the chosen design.**
  - P: scope could be satisfied by more than one architectural option.
  - F: scope lines name technologies or structures ("introduce a queue") that decide the design by stealth.
  - NA: never.
  - Evidence: scope lines re-read with option B in mind, still satisfiable.
  - If F: rewrite the scope lines as capability, and move the structural choice to the architecture checklist.

- [ ] **SN-09 (R-PLAN-03, SHOULD). The plan names what done looks like for the whole effort.**
  - P: one sentence says when this effort ends and what will be true.
  - F: the plan has slices but no ending condition, so the work cannot complete, only continue.
  - NA: never.
  - Evidence: the done sentence, checked against the outcome signal.
  - If F: write the sentence; a plan with no end is a subscription, not a project.

- [ ] **SN-10 (R-PLAN-03, MUST). Scope and non-goals were confirmed with the requester in the same pass as the problem statement.**
  - P: the requester's confirmation covers boundary, not just problem.
  - F: the requester saw the problem but first learned of a non-goal in review.
  - NA: acceptable only with the same substituted-owner reason as PS-14.
  - Evidence: the confirmation message or sign-off quoting the boundary.
  - If F: send the boundary; disagreement found at Gate 2 costs a redesign, found at Gate 1 it costs a message.

- [ ] **SN-11 (R-PLAN-51, SHOULD). Replan triggers for scope are stated.**
  - P: the brief names the events that would force reopening scope (new constraint, dropped dependency, missed signal).
  - F: scope is written as if nothing could change it.
  - NA: never.
  - Evidence: the trigger lines, each observable.
  - If F: write two triggers at minimum; the risk checklist will carry the rest.

- [ ] **SN-12 (R-PLAN-24, SHOULD). The scope accounts for the people it will touch.**
  - P: teams or owners adjacent to the boundary are listed, with the one line about how they are affected.
  - F: the boundary crosses another team's area and no name appears in the brief.
  - NA: acceptable for genuinely contained changes; the reason says why nothing else is touched.
  - Evidence: the touched-parties list.
  - If F: list them now; they will be found anyway, later and less politely.

### 6.3 Scoring this checklist

| Result | Rule |
| --- | --- |
| All items P | Gate 1 may close on scope. |
| Any blocker item F without waiver | Gate 1 does not close. |
| SHOULD item F | Named risk with owner, or fix before Gate 2. |

Score line to copy: `SN: __ of 12 P, __ F (blockers: __), __ NA. Verdict: ____`.

### 6.4 Common failure patterns

| Pattern | Tell | Fix |
| --- | --- | --- |
| Theme instead of scope | "Improve reliability" with no behavior listed. | SN-01 rewrite as observable lines. |
| Non-goals as afterthought | Section exists but is empty of reasons. | SN-02 and SN-03, write the refusals. |
| Stealth architecture | Scope says "introduce a service mesh". | SN-08, move the choice to AD. |
| Unbounded plan | Slices exist, ending condition does not. | SN-09, write the done sentence. |
| Surprised neighbor | Another team's area appears in the design first. | SN-12, list and talk. |

### 6.5 Where the rules live

R-PLAN-03 and R-PLAN-04 carry the severity and verification detail in `../rules/planning-rule-catalog.md`, section 3. Constraint categories and their planning use are described in the skill's standards and in `../workflows/product-process.md`, discovery chapter. The workflow that produces the scope section is WF-P-01 in `../workflows/planning-workflows.md`.


---

## 7. Checklist PI - Project inspection (Gate 1)

<a id="checklist-pi"></a>

### 7.1 Purpose and when to run

The project-inspection checklist verifies that the plan is grounded in the project that will receive it. A repository is a set of decisions, and the inspection step reads those decisions before proposing new ones. The checklist verifies Group B of the rule catalog (R-PLAN-09 through R-PLAN-16) and the "Inspect the project" step of the skill's workflow. Run it in parallel with PS and SN, but mark it last among the Gate 1 checklists: inspection often rewrites the problem statement, and marking a stale statement wastes the marking.

The order of reading matters and is encoded in the items: tests and CI first, because they encode what the team considers correct; then one critical path end to end, because it exposes the real boundaries; then the search for existing partial work, because the most expensive planning defect is proposing what already exists. Chesterton's Fence, LAW-P-08 in `../laws/planning-laws.md`, is the law standing behind most of this checklist: the plan must know why a thing is there before removing or routing around it.

### 7.2 Items

Marker: ____________ Date: ____________ Plan: ____________

- [ ] **PI-01 (R-PLAN-09, MUST). The affected code was read before any design was proposed.**
  - P: the brief names the modules and entry points read, with links, and the design references them.
  - F: the design speaks in generalities the repository cannot confirm.
  - NA: never.
  - Evidence: the file and module list in the inspection notes.
  - If F: read first; the hour spent here is the cheapest hour in the plan.

- [ ] **PI-02 (R-PLAN-10, MUST). The test baseline was recorded before planning changes.**
  - P: the plan states how the suite was run, the pass/fail count, and the date.
  - F: no baseline exists, so post-change comparisons will be assertions.
  - NA: acceptable only when the project has no runnable suite; the reason must name what will be measured instead.
  - Evidence: the command and its output, pasted or linked.
  - If F: run the suite now; LAW-P-14 makes unmeasured claims about change cost unreliable.

- [ ] **PI-03 (R-PLAN-11, MUST). CI and deployment configuration were inspected.**
  - P: the plan says what CI runs, what gates exist, and how the affected area deploys.
  - F: the plan proposes a rollout the pipeline cannot perform.
  - NA: never for a plan that changes code.
  - Evidence: the pipeline and deploy config files, linked, with the relevant lines noted.
  - If F: inspect and re-check; deployment reality regularly invalidates tidy plans.

- [ ] **PI-04 (R-PLAN-12, MUST). One critical path was traced end to end, from entry point to data store.**
  - P: the inspection notes walk one real path through the system, naming each hop.
  - F: the notes summarize the architecture from documentation without a trace.
  - NA: never.
  - Evidence: the traced path, ideally with file and function names.
  - If F: trace it; one real path teaches more than any diagram, and it feeds AD-06 directly.

- [ ] **PI-05 (R-PLAN-13, MUST). The plan does not duplicate an existing concept.**
  - P: the brief shows the search for an existing implementation of the same idea and what was found.
  - F: the plan introduces a second mechanism for something the codebase already has.
  - NA: never.
  - Evidence: search terms and results, or the link to the existing mechanism the plan will reuse.
  - If F: reuse or delete; duplication is the defect the review will find anyway.

- [ ] **PI-06 (R-PLAN-14, SHOULD). Enforced conventions are distinguished from accidental ones.**
  - P: the notes say which conventions have an enforcer (lint rule, test, review) and which merely repeat.
  - F: the plan treats an accident as a rule, or breaks a real rule as if it were an accident.
  - NA: never.
  - Evidence: the convention list with its enforcement column filled.
  - If F: classify before designing; accidental conventions are candidates for change, enforced ones are constraints.

- [ ] **PI-07 (R-PLAN-15, MUST). Existing partial work was searched: branches, tickets, spikes, abandoned attempts.**
  - P: the plan cites the search and what it found, including the graveyard.
  - F: nobody looked, and a parallel effort appears in review.
  - NA: never.
  - Evidence: search results, ticket links, or the branch list.
  - If F: search; finding a half-built version changes the plan's economics entirely.

- [ ] **PI-08 (R-PLAN-16, MUST). Inspection evidence is recorded in the plan, not in a meeting.**
  - P: the plan carries an inspection section with links, commands, and dates.
  - F: inspection knowledge lives in the author's head or in chat scrollback.
  - NA: never.
  - Evidence: the inspection section itself.
  - If F: write it down; unrecorded inspection cannot be reviewed and will be redone.

- [ ] **PI-09 (R-PLAN-12, SHOULD). Entry points and their owners are listed for the affected area.**
  - P: the notes list the services, jobs, or screens the change touches and who owns each.
  - F: ownership is discovered during delivery, usually during an incident.
  - NA: acceptable when the area is provably owned by the planning team; the reason says so.
  - Evidence: the owner column in the notes.
  - If F: fill it; the communication checklist SC depends on this list.

- [ ] **PI-10 (R-PLAN-12, SHOULD). The data touched by the area is identified: stores, shapes, migrations.**
  - P: the notes name the stores, the relevant tables or models, and their migration state.
  - F: the plan discovers a schema constraint during implementation.
  - NA: acceptable for plans that provably touch no persisted state; the reason says so.
  - Evidence: the data section of the notes.
  - If F: identify it; data shapes are the least reversible fact most systems have.

- [ ] **PI-11 (LAW-P-08, SHOULD). The intent behind nearby tests was read, not just their pass state.**
  - P: the notes state what the team treats as correct in this area, as revealed by tests.
  - F: the plan violates a documented-by-test expectation it never read.
  - NA: acceptable when no tests cover the area; the reason must note that the area is unguarded.
  - Evidence: the test files cited and the one-line reading of their intent.
  - If F: read them; a fence removed without knowing why it was built is a fence that will be rebuilt at scale.

- [ ] **PI-12 (R-PLAN-41, SHOULD). The commands to run the project locally are recorded and were executed.**
  - P: the notes contain the run commands, and they worked on the author's machine.
  - F: the plan assumes an environment nobody has reproduced.
  - NA: acceptable when verification will run only in CI; the reason says so.
  - Evidence: the command block and the date it was run.
  - If F: reproduce locally once; it is the cheapest environment check there is.

- [ ] **PI-13 (R-PLAN-59, SHOULD). Prior decisions in the area were read, including superseded ones.**
  - P: the notes cite the ADRs or decision records governing the area and say whether the plan extends or contradicts them.
  - F: the plan quietly contradicts a recorded decision, which will be relitigated at review.
  - NA: acceptable when the area has no recorded decisions; the reason notes the absence.
  - Evidence: the decision record links.
  - If F: read them; contradicting a record requires new evidence, per the rule, and the plan should say what that evidence is.

- [ ] **PI-14 (R-PLAN-06, MUST). Unknowns surfaced by inspection moved to the risk list, not into prose.**
  - P: each open question found while reading appears in the risk register with an owner.
  - F: unknowns are scattered as "we should check X" in paragraphs.
  - NA: never; inspection always surfaces unknowns.
  - Evidence: the risk register entries tracing back to inspection notes.
  - If F: move them; an unknown in prose is an unknown nobody owns.

### 7.3 Scoring this checklist

| Result | Rule |
| --- | --- |
| All items P | Gate 1 may close on inspection. |
| Any blocker item F without waiver | Gate 1 does not close; the plan is designing for an imagined project. |
| SHOULD item F | Named risk with owner, or fix before Gate 2. |

Score line to copy: `PI: __ of 14 P, __ F (blockers: __), __ NA. Verdict: ____`.

### 7.4 Common failure patterns

| Pattern | Tell | Fix |
| --- | --- | --- |
| Documentation-driven inspection | Notes restate the wiki, cite no code. | PI-01 and PI-04, trace a real path. |
| Baseline theater | "Tests pass" with no command or count. | PI-02, run and record. |
| Second implementation proposed | Plan adds what the repo already has. | PI-05, reuse or delete. |
| Convention confusion | Plan breaks a lint-enforced rule knowingly. | PI-06, classify enforcement. |
| Unknowns in prose | "We should check X" buried in paragraphs. | PI-14, move to the risk register. |

### 7.5 Where the rules live

Group B rules with severities and verification methods are in `../rules/planning-rule-catalog.md`, section 4. The inspection philosophy, including the read-before-asking standard, is in the skill's standards section, and LAW-P-08 gives the underlying force in `../laws/planning-laws.md`. Domain-specific inspection hints per product category are in `../references/domain-playbooks.md`.

---

## 8. Checklist AD - Architecture decision (Gate 2)

<a id="checklist-ad"></a>

### 8.1 Purpose and when to run

The architecture-decision checklist verifies that the design was chosen by reasoning, not by default. It verifies Group C of the rule catalog (R-PLAN-17 through R-PLAN-26) and workflow WF-P-07. The core discipline is the pair: rank quality attributes first, then compare at least two viable options, including the smallest sufficient one. A single option is a decision made by default, not by reasoning, and the checklist treats it exactly that way.

Run this checklist after Gate 1 closes and before slice planning, because the slices inherit the architecture. The items also check the two failure modes that survive most design reviews: the happy-path-only design, and the boundary nobody owns. The strengths shown beside rule IDs are this file's defaults; where the catalog's own severity table differs, the catalog wins.

### 8.2 Items

Marker: ____________ Date: ____________ Plan: ____________

- [ ] **AD-01 (R-PLAN-18, SHOULD). Quality attributes are ranked before options were compared.**
  - P: the plan names the attributes that matter (performance, security, maintainability, accessibility, cost, operability) and orders them.
  - F: options are compared with no stated ordering, so the comparison is taste.
  - NA: never.
  - Evidence: the ranked attribute list, with a one-line reason for the top two.
  - If F: rank them; an unordered comparison cannot produce a defensible winner.

- [ ] **AD-02 (R-PLAN-17, MUST). At least two viable options exist, including the smallest sufficient one.**
  - P: the plan presents two or more options, and one of them is the minimal structure that could work.
  - F: only one option is drawn, or the small option is a straw man included to lose.
  - NA: never.
  - Evidence: the options section, each option described well enough to be criticized.
  - If F: draw the smallest option honestly, even if you intend to reject it.

- [ ] **AD-03 (R-PLAN-19, MUST). Trade-offs are named for each option, not only for the winner.**
  - P: each option has a cost line written while sympathy for it was still possible.
  - F: trade-offs appear only as a defense of the chosen design.
  - NA: never.
  - Evidence: the per-option trade-off lines.
  - If F: write them; the losing option's costs are what make the decision a decision.

- [ ] **AD-04 (R-PLAN-20, MUST). The chosen structure is the smallest sufficient one for the ranked attributes.**
  - P: the plan shows why a smaller structure fails the ranked attributes, or why the larger one is needed now.
  - F: the design carries structure justified by future scenarios nobody has dated.
  - NA: never.
  - Evidence: the justification line against the top-ranked attributes.
  - If F: shrink the design and re-check; LAW-P-15 carries the force here.

- [ ] **AD-05 (R-PLAN-21, MUST). Failure modes are designed, not only the happy path.**
  - P: the plan states what happens when each dependency is slow, wrong, or absent, and how the system recovers.
  - F: the design describes only the case where everything works.
  - NA: never.
  - Evidence: the failure-mode table, one row per dependency.
  - If F: add the table; the happy path is the least informative thing a design can specify.

- [ ] **AD-06 (R-PLAN-22, MUST). Boundaries are defined, with the data that crosses each one.**
  - P: the plan names the boundaries and the payloads or contracts crossing them.
  - F: components are named but their contracts are not.
  - NA: never.
  - Evidence: the boundary list with crossing data, checked against the traced path from PI-04.
  - If F: define them; unspecified boundaries become coupling during delivery.

- [ ] **AD-07 (R-PLAN-23, SHOULD). Every boundary has an owner or a stated coordination cost.**
  - P: each boundary line says who owns each side, or says "shared, coordination cost accepted".
  - F: boundaries exist between unnamed owners.
  - NA: acceptable for single-owner systems; the reason notes the single owner.
  - Evidence: the owner column.
  - If F: name owners; Conway's Law, LAW-P-01, will otherwise name them for you at runtime.

- [ ] **AD-08 (R-PLAN-24, SHOULD). The design was checked against the communication map.**
  - P: the plan notes how the structure maps onto the teams that will build it.
  - F: the design assumes communication patterns the org does not have.
  - NA: acceptable for solo work; the reason says the map is one person.
  - Evidence: the mapping note, even if it is three lines.
  - If F: check it; a design that fights the org chart fights the org chart.

- [ ] **AD-09 (R-PLAN-25, MUST). Each consequential decision is classified one-way or two-way.**
  - P: the plan marks which choices are expensive to reverse and which are cheap.
  - F: all decisions are treated as equally reversible, or equally permanent.
  - NA: never.
  - Evidence: the classification marks beside the decision list.
  - If F: classify; the classification decides how much evidence each choice needs.

- [ ] **AD-10 (R-PLAN-26, SHOULD). When evidence is thin, the reversible option was chosen.**
  - P: thin-evidence choices went to the reversible side, or the irreversibility is justified with evidence.
  - F: the plan bets irreversibly on an assumption that has never been tested.
  - NA: acceptable when all surviving options are equally irreversible; the reason says so.
  - Evidence: the reversibility notes beside the thin-evidence choices.
  - If F: switch or test; LAW-P-11 carries the force here.

- [ ] **AD-11 (LAW-P-09, SHOULD). The design resisted second-system inflation.**
  - P: the plan can name the structure it declined to build and the trigger that would build it later.
  - F: the design includes generality with no current consumer.
  - NA: acceptable for genuinely novel capability where the minimum is unknown; the reason says what will be watched.
  - Evidence: the declined-structure line.
  - If F: cut it and record the trigger; YAGNI, LAW-P-10, is the standing law.

- [ ] **AD-12 (LAW-P-04, SHOULD). The design states what it assumes about inputs at the boundaries.**
  - P: the plan says which inputs it trusts, which it validates, and what happens at the edges of volume.
  - F: the design silently assumes well-behaved inputs and average load.
  - NA: never for designs with external inputs.
  - Evidence: the input-assumption lines.
  - If F: state them; Hyrum's Law says every observable assumption will eventually be relied upon.

- [ ] **AD-13 (R-PLAN-20, SHOULD). The design names what would make it obsolete.**
  - P: the plan lists the future change that would replace this structure.
  - F: the design presents itself as permanent.
  - NA: never.
  - Evidence: the obsolescence line, which feeds the decision record's review date.
  - If F: write it; a structure with no replacement trigger will be defended long after it should be replaced.

- [ ] **AD-14 (R-PLAN-16, MUST). The design cites the inspection, not general knowledge.**
  - P: design claims about current behavior point at PI evidence.
  - F: the design asserts facts about the codebase the inspection never established.
  - NA: never.
  - Evidence: citations from the design section into the inspection notes.
  - If F: reconcile; a design at odds with its inspection is designing for a different project.

### 8.3 Scoring this checklist

| Result | Rule |
| --- | --- |
| All items P | Gate 2 may close on architecture. |
| Any blocker item F without waiver | Gate 2 does not close; reopen the options work. |
| SHOULD item F | Named risk with owner, or fix before slice planning. |

Score line to copy: `AD: __ of 14 P, __ F (blockers: __), __ NA. Verdict: ____`.

### 8.4 Common failure patterns

| Pattern | Tell | Fix |
| --- | --- | --- |
| Single option, well defended | One diagram, one paragraph of praise. | AD-02, draw the smallest honest competitor. |
| Future-proofing | Structure justified by "someday". | AD-04 and AD-11, cut and record the trigger. |
| Happy-path design | No failure rows anywhere. | AD-05, one row per dependency. |
| Orphan boundary | A crossing with no owner on one side. | AD-07, name owners or accept the cost in writing. |
| Irreversible bet on a guess | Big-bang choice resting on an untested assumption. | AD-10, reverse or test first. |

### 8.5 Where the rules live

Group C rules are in `../rules/planning-rule-catalog.md`, section 5. The law-level forces are LAW-P-01, LAW-P-04, LAW-P-09, LAW-P-10, LAW-P-11, and LAW-P-15 in `../laws/planning-laws.md`. The full decision procedure with templates is WF-P-07 in `../workflows/planning-workflows.md`, and the skill library's architecture entries are in `../rules/planning-and-architecture-skills.md`.

---

## 9. Checklist SP - Slice plan (Gate 2)

<a id="checklist-sp"></a>

### 9.1 Purpose and when to run

The slice-plan checklist verifies that the work is cut vertically, sized honestly, ordered by what the plan most needs to learn, and verifiable slice by slice. It verifies Group D of the rule catalog (R-PLAN-27 through R-PLAN-36) and workflows WF-P-08 and WF-P-09. Slicing is where plans quietly fail: horizontal slices look organized and integrate catastrophically late, and oversized slices convert the plan back into a bet.

Run this checklist immediately after AD, because slices inherit the architecture's boundaries. The test applied throughout is the vertical-slice law, LAW-P-13: each slice cuts through the stack to a user-visible or system-visible outcome, and each one can be demonstrated without its siblings.

### 9.2 Items

Marker: ____________ Date: ____________ Plan: ____________

- [ ] **SP-01 (R-PLAN-27, MUST). Slices cut vertically through the stack.**
  - P: each slice names UI or entry point, logic, and data touched, ending in something demonstrable.
  - F: slices are layers: "backend done", "frontend next".
  - NA: never.
  - Evidence: the slice list, each line showing the vertical path.
  - If F: re-cut by outcome; horizontal slicing defers integration risk to the worst possible moment.

- [ ] **SP-02 (LAW-P-13, MUST). Slices are cut by outcome, not by layer.**
  - P: each slice's name is a capability or a demonstration, not a tier.
  - F: slice names are nouns like "API", "models", "UI pass".
  - NA: never.
  - Evidence: the slice names read aloud; a tier name is a tell.
  - If F: rename by outcome and re-check SP-01; renaming alone fixes nothing if the cut is still horizontal.

- [ ] **SP-03 (R-PLAN-28, MUST). Each slice fits one to two days.**
  - P: sizes are stated per slice, and the largest fits the bound.
  - F: slices sized in weeks, or sizes not stated at all.
  - NA: never.
  - Evidence: the size column, with the estimate method noted (LAW-P-14 says use ranges).
  - If F: split until the bound holds; a two-week slice is a plan inside the plan, unevidenced.

- [ ] **SP-04 (R-PLAN-29, MUST). Every slice is independently verifiable.**
  - P: each slice carries its own verification method, runnable without the later slices.
  - F: verification exists only for the final assembled whole.
  - NA: never.
  - Evidence: the verification column pointing at VP evidence.
  - If F: give each slice a proof; a slice that cannot be proven is a slice that cannot be merged.

- [ ] **SP-05 (R-PLAN-30, MUST). Slices are ordered by risk reduction and value, in that honest order.**
  - P: the plan states why slice one is slice one, usually because it retires the largest unknown.
  - F: the order follows convenience: easy first, risky last.
  - NA: never.
  - Evidence: the ordering rationale line.
  - If F: re-order; the risky parts first, per R-PLAN-48, or the schedule is lying.

- [ ] **SP-06 (R-PLAN-31, MUST). A walking skeleton lands first.**
  - P: slice one is the thinnest end-to-end path, deliberately ugly, proving the plumbing.
  - F: slice one is a substantial feature on unproven infrastructure.
  - NA: acceptable only when a prior slice of the same effort already proved the path; the reason cites it.
  - Evidence: slice one's description and its demonstration plan.
  - If F: thin slice one; every later slice is cheaper on a proven skeleton.

- [ ] **SP-07 (R-PLAN-32, SHOULD). Cross-slice dependencies are named explicitly.**
  - P: the plan lists which slices need which, and what each waiting slice is blocked on.
  - F: dependencies are implied by order and discovered by surprise.
  - NA: acceptable when slices are genuinely independent; the reason says the check that showed it.
  - Evidence: the dependency lines.
  - If F: name them; undeclared dependencies convert parallel work into serial work with extra steps.

- [ ] **SP-08 (R-PLAN-33, SHOULD). Slice interfaces stay compatible during rollout.**
  - P: the plan says how a half-landed system keeps working between slices.
  - F: the system is assumed broken-but-fine until the last slice lands.
  - NA: acceptable for greenfield with no users yet; the reason says when the first user arrives.
  - Evidence: the compatibility note per risky boundary.
  - If F: define the seams; LAW-P-02 says systems that must work continuously grow by increments, not swaps.

- [ ] **SP-09 (R-PLAN-34, MUST). Done is defined for each slice before it starts.**
  - P: each slice has its own observable done line, written now.
  - F: done is defined when the slice is "basically finished".
  - NA: never.
  - Evidence: the done lines, checked against the verification column.
  - If F: write them; a slice without done cannot fail, and therefore cannot be trusted.

- [ ] **SP-10 (R-PLAN-35, SHOULD). One slice can be demonstrated per review cycle.**
  - P: the cadence lets each review show a working thing rather than a status.
  - F: reviews will present slides about slices that cannot run yet.
  - NA: acceptable for plans with a single review; the reason notes the single demonstration at the end.
  - Evidence: the cadence note mapping slices to reviews.
  - If F: adjust sizes or cadence; LAW-P-05 punishes reviews that grade narration.

- [ ] **SP-11 (R-PLAN-36, MUST). The plan states that no slice merges while its verification fails.**
  - P: the rule is written into the plan's working agreement, with the blocking mechanism named.
  - F: merging pressure is assumed to be handled by heroism later.
  - NA: never.
  - Evidence: the working-agreement line and the mechanism (CI gate, review rule).
  - If F: write it; a failing slice that merges converts verification into folklore.

- [ ] **SP-12 (R-PLAN-03, SHOULD). Slices cover the scope, and only the scope.**
  - P: every scope line maps to at least one slice, and no slice covers a non-goal.
  - F: scope lines exist with no slice, or slices quietly implement parked ideas.
  - NA: never.
  - Evidence: the coverage check, even a hand-drawn table.
  - If F: reconcile; uncovered scope is a promise with no carrier, and uncovered slices are scope creep with a schedule.

- [ ] **SP-13 (skill quality check, MUST). The first slice can start without further planning.**
  - P: slice one has everything it needs: boundary, data, verification, done line, owner.
  - F: slice one waits on another meeting, another document, another decision.
  - NA: never.
  - Evidence: a dry run of slice one's first hour against the plan text.
  - If F: finish slice one's planning; a plan that cannot start is a proposal.

### 9.3 Scoring this checklist

| Result | Rule |
| --- | --- |
| All items P | Gate 2 may close on the slice plan. |
| Any blocker item F without waiver | Gate 2 does not close; re-cut the slices. |
| SHOULD item F | Named risk with owner, or fix before the first slice starts. |

Score line to copy: `SP: __ of 13 P, __ F (blockers: __), __ NA. Verdict: ____`.

### 9.4 Common failure patterns

| Pattern | Tell | Fix |
| --- | --- | --- |
| Layered slicing | "Data layer", then "API", then "UI". | SP-01 and SP-02, re-cut by outcome. |
| Hero slice | A five-day slice with three unknowns inside. | SP-03, split until provable. |
| Easy-first ordering | Risky slices scheduled after the deadline pressure starts. | SP-05, re-order by risk retired. |
| Fat skeleton | Slice one carries a feature plus new infrastructure. | SP-06, thin it to plumbing only. |
| Scope orphans | Scope lines no slice claims. | SP-12, reconcile or re-scope. |

### 9.5 Where the rules live

Group D rules are in `../rules/planning-rule-catalog.md`, section 6. The vertical-slice law and the smallest-sufficient-structure law are LAW-P-13 and LAW-P-15 in `../laws/planning-laws.md`. The slicing procedure with templates is WF-P-08 in `../workflows/planning-workflows.md`, and slicing under heavy uncertainty is WF-P-09.


---

## 10. Checklist VP - Verification plan (Gate 2)

<a id="checklist-vp"></a>

### 10.1 Purpose and when to run

The verification-plan checklist verifies that the plan can be proven correct or incorrect, slice by slice, with evidence a stranger could rerun. It verifies Group E of the rule catalog (R-PLAN-37 through R-PLAN-44) and the "Define verification" step of the skill's workflow. Observable done is a standard of the skill, not a preference: if no one can state how a slice will be verified, the slice is not ready, and the gate treats the missing statement as a failure, not as a formality to defer.

Run this checklist alongside SP, because every slice's verification column must point at something this checklist would recognize as evidence. The distinctive items here are the refutation item (VP-08), which asks what evidence would prove the plan wrong, and the baseline item (VP-04), which keeps improvement claims anchored to measurement.

### 10.2 Items

Marker: ____________ Date: ____________ Plan: ____________

- [ ] **VP-01 (R-PLAN-37, MUST). A verification method is stated for every slice before work starts.**
  - P: each slice's row carries its test, command, or observation, written before the slice begins.
  - F: verification is deferred to "when it is done".
  - NA: never.
  - Evidence: the slice table's verification column, filled.
  - If F: fill it; unverifiable slices cannot be merged, only believed.

- [ ] **VP-02 (R-PLAN-38, MUST). Acceptance criteria are written as observable behavior.**
  - P: each criterion names an action, an observation, and a bound ("result count within 300 ms").
  - F: criteria are adjectives or internal descriptions ("the code is clean").
  - NA: never.
  - Evidence: the criteria lines, each self-checkable.
  - If F: rewrite against the outcome signal's vocabulary from PS-05.

- [ ] **VP-03 (R-PLAN-39, SHOULD). Automated verification is preferred over manual checking.**
  - P: each verifiable criterion has an automated check, or a stated reason it cannot have one.
  - F: the plan leans on a human remembering to click through.
  - NA: acceptable for genuinely manual domains; the reason names what the human does and records.
  - Evidence: the automation column with reasons for the manual remainder.
  - If F: automate the top three checks; manual-only verification decays within a month.

- [ ] **VP-04 (R-PLAN-40, MUST). Baselines are measured before any improvement claim.**
  - P: the plan records the current value of every metric the slices intend to move.
  - F: the plan promises improvement over an unmeasured today.
  - NA: acceptable when the metric is new behavior with no baseline; the reason says so.
  - Evidence: the baseline numbers with dates, feeding from PS-06.
  - If F: measure first; LAW-P-14 makes unmeasured targets unreliable.

- [ ] **VP-05 (R-PLAN-41, MUST). Verification is repeatable and names its environment.**
  - P: each method says where it runs (local, CI, staging) and can run twice with the same result.
  - F: verification depends on a particular machine, session, or state of grace.
  - NA: never.
  - Evidence: the environment column.
  - If F: pin the environment; irreproducible evidence is not evidence.

- [ ] **VP-06 (R-PLAN-42, MUST). Failure paths are verified, not only the happy path.**
  - P: the plan verifies what happens when dependencies fail, inputs are bad, or load arrives.
  - F: every proof assumes the system behaves.
  - NA: never.
  - Evidence: the failure-case checks, traceable to AD-05's failure table.
  - If F: add them; the failure paths are the ones that will actually be exercised.

- [ ] **VP-07 (R-PLAN-43, MUST). Rerunnable verification commands are included in the plan.**
  - P: the plan contains copyable commands a reviewer can run today.
  - F: verification is described in prose with no command.
  - NA: acceptable for observational checks; the reason states who observes what, when.
  - Evidence: the command block.
  - If F: write the commands; prose verification cannot be rerun by a skeptic.

- [ ] **VP-08 (R-PLAN-44, MUST). The plan states the evidence that would refute it.**
  - P: one section names the observations that would prove the plan wrong, and who watches for them.
  - F: the plan is built to be confirmed only.
  - NA: never.
  - Evidence: the refutation section, feeding the scorecard's watcher line.
  - If F: write it; a plan that cannot be refuted cannot be improved, only defended.

- [ ] **VP-09 (R-PLAN-37, SHOULD). Verification cost is proportionate to what the slice risks.**
  - P: expensive verification sits on expensive slices, cheap on cheap ones.
  - F: everything is verified exhaustively, or nothing is.
  - NA: never.
  - Evidence: the cost note beside the heavyweight checks.
  - If F: rebalance; uniform verification spends the budget where the risk is not.

- [ ] **VP-10 (R-PLAN-16, SHOULD). The plan names where verification evidence is stored.**
  - P: outputs, screenshots, and logs have a home, linked from the slice table.
  - F: evidence evaporates into chat scrollback.
  - NA: never.
  - Evidence: the storage location line.
  - If F: name it; audit depends on evidence that outlives the conversation.

- [ ] **VP-11 (R-PLAN-38, SHOULD). Non-functional attributes have their own checks.**
  - P: performance, accessibility, and security each carry a stated check where the slice touches them.
  - F: they are assumed to come along with functional correctness.
  - NA: acceptable when the slice provably touches none; the reason says why.
  - Evidence: the per-attribute check lines.
  - If F: add them; non-functional claims without checks are the first casualty of schedule pressure.

- [ ] **VP-12 (R-PLAN-34, SHOULD). A named person judges each slice's pass.**
  - P: the slice table has a judge column, and it is not always the author.
  - F: pass is declared by whoever built the slice, alone.
  - NA: acceptable for solo work; the reason says the sole judge and the extra care taken.
  - Evidence: the judge column.
  - If F: name judges; self-graded slices grade on a curve.

### 10.3 Scoring this checklist

| Result | Rule |
| --- | --- |
| All items P | Gate 2 may close on verification. |
| Any blocker item F without waiver | Gate 2 does not close; the plan cannot be proven. |
| SHOULD item F | Named risk with owner, or fix before the first slice's done line is claimed. |

Score line to copy: `VP: __ of 12 P, __ F (blockers: __), __ NA. Verdict: ____`.

### 10.4 Common failure patterns

| Pattern | Tell | Fix |
| --- | --- | --- |
| Verification by prose | "We will test it thoroughly". | VP-07, paste commands. |
| Baseline amnesia | Improvement promised, today unmeasured. | VP-04, measure first. |
| Happy-path proof | Every check assumes cooperation from the world. | VP-06, verify the failure rows. |
| Refutation vacuum | The plan anticipates only confirmation. | VP-08, name the disproof. |
| Evidence decay | Screenshots of yesteryear cited as current. | VP-10, store fresh evidence per slice. |

### 10.5 Where the rules live

Group E rules are in `../rules/planning-rule-catalog.md`, section 7. LAW-P-14 (estimation uncertainty) and LAW-P-06 (planning fallacy) supply the forces behind baselines and ranges in `../laws/planning-laws.md`. The verification steps with per-step checks are scheduled in WF-P-02 through WF-P-09 in `../workflows/planning-workflows.md`.

---

## 11. Checklist RK - Risk and unknowns (Gate 2)

<a id="checklist-rk"></a>

### 11.1 Purpose and when to run

The risk checklist verifies that the plan knows what it does not know, and that each unknown has the cheapest possible path to an answer. It verifies Group F of the rule catalog (R-PLAN-45 through R-PLAN-52) and workflow WF-P-09, planning under uncertainty. The register this checklist audits is the plan's living part: unlike the problem statement, it should change weekly during delivery, and its visibility is itself a checked item.

Run this checklist after SP and VP, because risks attach to slices and to verification gaps. The distinctive law here is the cheapest-experiment law, LAW-P-12: every material risk is paired with the cheapest experiment that would resolve it, and the experiments are ordered before the builds.

### 11.2 Items

Marker: ____________ Date: ____________ Plan: ____________

- [ ] **RK-01 (R-PLAN-45, MUST). Every risk has a named owner, a person, not a team.**
  - P: the register's owner column holds names that would answer if asked today.
  - F: owners are teams, or the column is blank.
  - NA: never.
  - Evidence: the owner column.
  - If F: name people; a risk owned by everyone is owned by no one.

- [ ] **RK-02 (R-PLAN-46, MUST). Every material risk is paired with the cheapest experiment that would resolve it.**
  - P: each material risk row has an experiment that costs hours, not weeks.
  - F: the only resolution offered is "build it and see".
  - NA: acceptable for accepted risks the plan explicitly declines to resolve; the reason says why the acceptance is sound.
  - Evidence: the experiment column with costs.
  - If F: shrink the experiments; consult LAW-P-12 in `../laws/planning-laws.md`.

- [ ] **RK-03 (R-PLAN-47, MUST). Uncertainty resolution is timeboxed.**
  - P: each experiment has a deadline after which the plan falls back to a named alternative.
  - F: experiments run until morale improves.
  - NA: never.
  - Evidence: the deadline and the fallback line per experiment.
  - If F: timebox them; an open-ended experiment is a risk wearing a lab coat.

- [ ] **RK-04 (R-PLAN-48, SHOULD). The risky parts of the system are integrated first.**
  - P: the plan integrates the unproven integration points in the earliest slices.
  - F: the exotic integration is scheduled after the comfortable work.
  - NA: acceptable when no integration is riskier than the rest; the reason says so.
  - Evidence: the ordering note in the register, cross-checked with SP-05.
  - If F: re-order; discovery of integration failure on the last slice is the classic overrun.

- [ ] **RK-05 (R-PLAN-49, MUST). Irreversible steps carry gates.**
  - P: each one-way decision has a named check that must pass before it executes.
  - F: irreversible steps are scheduled like ordinary work.
  - NA: acceptable when the plan contains no irreversible steps; AD-09's classification shows it.
  - Evidence: the gate lines beside the one-way marks.
  - If F: add gates; LAW-P-11 says the cost of a one-way mistake is paid in full.

- [ ] **RK-06 (R-PLAN-50, SHOULD). Estimates are ranges with confidence, not points.**
  - P: the plan gives best case, likely, and worst case, with what would move the range.
  - F: the plan commits to single numbers it cannot know.
  - NA: never.
  - Evidence: the range columns and the confidence notes.
  - If F: widen them; LAW-P-06 and LAW-P-14 both predict the single number is wrong.

- [ ] **RK-07 (R-PLAN-51, MUST). Replan triggers are defined and observable.**
  - P: the plan names the events that reopen planning, each checkable without debate.
  - F: replanning happens by exhaustion rather than by trigger.
  - NA: never.
  - Evidence: the trigger list, each with its detection point.
  - If F: write them; triggers are the plan's self-repair mechanism.

- [ ] **RK-08 (R-PLAN-52, MUST). The risk register stays visible through delivery.**
  - P: the register's location is stated, and the update cadence is named.
  - F: the register is written for the gate and archived after it.
  - NA: never.
  - Evidence: the location link and the cadence line.
  - If F: publish it; a hidden register protects the plan, not the project.

- [ ] **RK-09 (LAW-P-12, SHOULD). Experiments are ordered cheapest-first, and before builds.**
  - P: the plan runs the hour-long experiments before the week-long builds.
  - F: experiments wait behind implementation momentum.
  - NA: never.
  - Evidence: the experiment schedule against the slice schedule.
  - If F: re-order; the information is worth more early than late.

- [ ] **RK-10 (R-PLAN-06, SHOULD). Unknowns and risks are distinguished in the register.**
  - P: unknowns (questions with answers) and risks (events with consequences) are marked as different kinds.
  - F: one blended list where questions and threats get the same treatment.
  - NA: never.
  - Evidence: the kind column.
  - If F: split the list; questions need experiments, threats need mitigations, and the treatments differ.

- [ ] **RK-11 (R-PLAN-45, SHOULD). Each risk is sized in one line: what happens if it lands.**
  - P: the register states the consequence concretely ("checkout unusable for an hour").
  - F: risks are labeled high/medium/low with no stated consequence.
  - NA: never.
  - Evidence: the consequence column.
  - If F: write consequences; unlabeled severity is severity by vibes.

- [ ] **RK-12 (LAW-P-07, SHOULD). The schedule acknowledges its own optimism explicitly.**
  - P: the plan adds the named buffer or states the confidence for the deadline it quotes.
  - F: the plan presents the best case as the case.
  - NA: acceptable when no external deadline exists; the reason says so.
  - Evidence: the buffer or confidence line.
  - If F: add it; Hofstadter's Law applies whether or not it is acknowledged.

### 11.3 Scoring this checklist

| Result | Rule |
| --- | --- |
| All items P | Gate 2 may close on risk. |
| Any blocker item F without waiver | Gate 2 does not close; the plan is betting blind. |
| SHOULD item F | Named risk with owner, or fix before the experiments schedule is fixed. |

Score line to copy: `RK: __ of 12 P, __ F (blockers: __), __ NA. Verdict: ____`.

### 11.4 Common failure patterns

| Pattern | Tell | Fix |
| --- | --- | --- |
| Team-owned risks | "The platform team" in every owner cell. | RK-01, write person names. |
| Build-and-see experiments | Resolution column says "implementation". | RK-02, shrink to the cheapest test. |
| Register abandonment | Register last touched at gate time. | RK-08, publish and cadence. |
| Point estimates | Single numbers with no ranges. | RK-06, state ranges and confidence. |
| Exhaustion-driven replanning | Replan happens when the plan fails visibly. | RK-07, write the triggers. |

### 11.5 Where the rules live

Group F rules are in `../rules/planning-rule-catalog.md`, section 8. LAW-P-12, LAW-P-06, LAW-P-07, LAW-P-11, and LAW-P-14 carry the forces in `../laws/planning-laws.md`. The uncertainty workflow with its decision tree is WF-P-09 in `../workflows/planning-workflows.md`, and the assumption-mapping method that feeds the register is in `../workflows/product-process.md`.

---

## 12. Checklist DR - Decision record (Gate 2)

<a id="checklist-dr"></a>

### 12.1 Purpose and when to run

The decision-record checklist verifies that the choices made in planning survive the planning meeting: recorded, compared, owned, dated for review, and linked where the next person will find them. It verifies Group G of the rule catalog (R-PLAN-53 through R-PLAN-60) and the "Record the decision" step of the skill's workflow. A decision without a record will be relitigated; that sentence is the checklist's entire justification.

Run this checklist after AD, RK, and VP, because the records should already exist by then and this checklist audits them, not their absence. The one-page limit is enforced seriously: a decision record nobody finishes reading is a decision nobody actually consults.

### 12.2 Items

Marker: ____________ Date: ____________ Plan: ____________

- [ ] **DR-01 (R-PLAN-53, MUST). Every consequential decision is recorded.**
  - P: the plan's decision list matches the records that exist, one record per consequential choice.
  - F: consequential decisions live in slides, chats, or memory.
  - NA: acceptable only for plans with no consequential decisions, which AD-09's classification would show; the reason says so.
  - Evidence: the decision-to-record mapping.
  - If F: write the missing records; the meeting is not the storage medium.

- [ ] **DR-02 (R-PLAN-54, MUST). Each record compares at least two options.**
  - P: each record shows the contenders, including the smallest sufficient one.
  - F: records that announce a choice with no alternative in sight.
  - NA: never.
  - Evidence: the options section in each record.
  - If F: backfill the comparison honestly; a record with one option is a memo.

- [ ] **DR-03 (R-PLAN-55, MUST). Records are linked from the code or architecture document they govern.**
  - P: the link exists where an implementer would look, not only in a decisions folder.
  - F: records exist in isolation and are found by archaeology.
  - NA: acceptable when the code does not exist yet; the reason names where the link will land first.
  - Evidence: the links themselves.
  - If F: add them; discoverability is the difference between a record and a diary.

- [ ] **DR-04 (R-PLAN-56, MUST). Records are superseded, never overwritten.**
  - P: changed decisions produce a new record marked as superseding the old, which stays.
  - F: history is edited in place, destroying the audit trail.
  - NA: never.
  - Evidence: the status lines in the records (accepted, superseded by).
  - If F: restore the trail; overwritten records teach the team that records are decorative.

- [ ] **DR-05 (R-PLAN-57, MUST). Reversible decisions carry a review date.**
  - P: each two-way decision has a date when the team asks whether it still holds.
  - F: reversible decisions are written as if final.
  - NA: acceptable for genuinely irreversible decisions; the reason notes their gate instead.
  - Evidence: the review dates.
  - If F: add dates; the review date is what converts a record into a living choice.

- [ ] **DR-06 (R-PLAN-58, SHOULD). Rejected options are recorded with the reason they lost.**
  - P: each record's losing options have their loss reason stated, not just their existence.
  - F: rejected options are listed as bare names.
  - NA: never.
  - Evidence: the rejection reasons.
  - If F: write them; the loss reasons are what prevent the debate from reopening.

- [ ] **DR-07 (R-PLAN-59, SHOULD). The plan states the no-relitigation rule.**
  - P: a line says recorded decisions change only with new evidence, and where to present it.
  - F: the plan implies decisions can be re-argued at anyone's convenience.
  - NA: never.
  - Evidence: the rule line and its venue.
  - If F: write it; relitigation is the tax the records exist to abolish.

- [ ] **DR-08 (R-PLAN-60, SHOULD). Each record fits one readable page.**
  - P: records are short enough to finish; the context is two paragraphs at most.
  - F: records that run to pages, or that compress context out of existence.
  - NA: never.
  - Evidence: the records themselves, read end to end by the marker.
  - If F: cut or expand to one page; both extremes fail the same reader.

- [ ] **DR-09 (R-PLAN-53, MUST). Consequences are stated honestly, including the negative ones.**
  - P: each record names what the decision costs, not only what it buys.
  - F: records read as advertisements for their own choice.
  - NA: never.
  - Evidence: the consequence lines with at least one cost per record.
  - If F: write the costs; honesty here is what makes the record trustworthy later.

- [ ] **DR-10 (R-PLAN-45, MUST). Each record names its owner.**
  - P: an owner is named who can speak for the decision and revisit it at the review date.
  - F: records are anonymous institutional output.
  - NA: never.
  - Evidence: the owner lines.
  - If F: name them; an unowned decision is an orphan the next reorganization will lose.

- [ ] **DR-11 (R-PLAN-56, SHOULD). A decision index exists with statuses.**
  - P: one table lists all records with status (accepted, superseded, under review) and dates.
  - F: records exist as an unordered pile.
  - NA: acceptable for a first record; the reason notes the table will start now.
  - Evidence: the index table.
  - If F: create it; the index is how a newcomer finds today's actual decisions in one minute.

- [ ] **DR-12 (LAW-P-11, SHOULD). Records state the reversibility class of their decision.**
  - P: each record marks its decision one-way or two-way, consistent with AD-09.
  - F: records leave reversibility implicit.
  - NA: never.
  - Evidence: the class marks.
  - If F: mark them; the class decides how much evidence the next change needs.

### 12.3 Scoring this checklist

| Result | Rule |
| --- | --- |
| All items P | Gate 2 may close on decision records. |
| Any blocker item F without waiver | Gate 2 does not close; the decisions are not durable. |
| SHOULD item F | Named risk with owner, or fix before the first slice links anything. |

Score line to copy: `DR: __ of 12 P, __ F (blockers: __), __ NA. Verdict: ____`.

### 12.4 Common failure patterns

| Pattern | Tell | Fix |
| --- | --- | --- |
| Memo records | One option, one paragraph of justification. | DR-02, restore the comparison. |
| Edited history | Old decisions vanish instead of being superseded. | DR-04, rebuild the trail. |
| Obituary records | No review date, no owner, never revisited. | DR-05 and DR-10, date and own them. |
| Record sprawl | Three pages of context per decision. | DR-08, cut to one page. |
| Discovery failure | Implementers cannot find the governing record. | DR-03 and DR-11, link and index. |

### 12.5 Where the rules live

Group G rules are in `../rules/planning-rule-catalog.md`, section 9. The reversibility law and its gates are LAW-P-11 in `../laws/planning-laws.md`, and the relitigation dynamic is described under R-PLAN-59's cited laws. The record template and the decision workflow are WF-P-07 in `../workflows/planning-workflows.md`.


---

## 13. Checklist SC - Stakeholder communication (Gate 2)

<a id="checklist-sc"></a>

### 13.1 Purpose and when to run

The stakeholder-communication checklist verifies that the plan has an audience, that the audience has seen it, and that the machinery for keeping them oriented exists before delivery starts. It has no single rule group behind it; it operationalizes the read-before-asking and record-the-decision standards of the skill, together with R-PLAN-16 and R-PLAN-24 where owners and touched parties are concerned. Most "stakeholder problems" during delivery are planning defects that this checklist would have caught: an unnamed requester, an unsurprised-by-nothing neighbor, a plan nobody outside the team can read.

Run this checklist after DR, because the records and the scorecard are the artifacts stakeholders will actually be pointed at. The checklist is deliberately light: five of its twelve items are SHOULD, because communication practice varies legitimately with team size, and honest NAs are expected here for solo work.

### 13.2 Items

Marker: ____________ Date: ____________ Plan: ____________

- [ ] **SC-01 (R-PLAN-01, MUST). The requester is identified by name and is reachable.**
  - P: the plan names the person whose problem this is and a way to reach them.
  - F: the requester is "management" or "the business", unreachable by construction.
  - NA: never.
  - Evidence: the name and channel, checked against PS-14's confirmation.
  - If F: name them; a plan with an unreachable requester will be reinterpreted under pressure.

- [ ] **SC-02 (R-PLAN-24, MUST). Everyone the plan touches is listed, with the touch described.**
  - P: the touched-parties list from SN-12 and PI-09 appears here with one line each.
  - F: neighbors are discovered during delivery, by them.
  - NA: acceptable for provably contained changes; the reason says why nothing else is touched.
  - Evidence: the list.
  - If F: list and contact; surprise is the expensive form of communication.

- [ ] **SC-03 (R-PLAN-16, SHOULD). A communication plan states what goes out, to whom, and when.**
  - P: the plan names the updates (kickoff, per-slice demo, gate results) and their audiences.
  - F: communication is improvised and therefore inconsistent.
  - NA: acceptable for solo work; the reason says the audience is the author's future self.
  - Evidence: the communication table.
  - If F: write the minimum table; three rows usually suffice.

- [ ] **SC-04 (R-PLAN-16, MUST). The plan exists in a form a non-author can read without a guide.**
  - P: a summary section or one-page brief carries the problem, boundary, and first slice.
  - F: the plan is legible only to its author and the people who attended every meeting.
  - NA: never.
  - Evidence: the summary, read cold by someone outside the planning session.
  - If F: write it; the cold-read test doubles as the swap test from PS-11.

- [ ] **SC-05 (R-PLAN-19, SHOULD). Disagreements about the plan are recorded with their resolution, not smoothed over.**
  - P: open objections appear in the plan with their status, even unresolved ones.
  - F: the plan presents artificial unanimity and the objection returns in week three.
  - NA: never.
  - Evidence: the objections list with owners.
  - If F: record them; an unrecorded objection is a delayed veto.

- [ ] **SC-06 (R-PLAN-51, SHOULD). The plan states what it does not promise.**
  - P: one section says what stakeholders should not expect from this effort (dates beyond ranges, non-goals, guarantees).
  - F: stakeholders hold expectations the plan never set.
  - NA: never.
  - Evidence: the expectations section, cross-linked to the non-goals.
  - If F: write it; expectation gaps are filled by imagination, which is never conservative.

- [ ] **SC-07 (R-PLAN-35, SHOULD). A demonstration cadence is agreed with the audience.**
  - P: the audience knows when they will see working slices, and what each demo will show.
  - F: demos are promised vaguely and rescheduled indefinitely.
  - NA: acceptable for plans with a single demonstration; the reason says when it happens.
  - Evidence: the cadence line.
  - If F: agree it; LAW-P-05 says reviews grade what they can see.

- [ ] **SC-08 (R-PLAN-45, SHOULD). An escalation path is named for blocked decisions.**
  - P: the plan says who decides when the team is split, and by when.
  - F: deadlocks resolve by whoever talks last.
  - NA: acceptable for solo work.
  - Evidence: the escalation line.
  - If F: name the decider; ambiguity here costs days at exactly the wrong moment.

- [ ] **SC-09 (R-PLAN-16, SHOULD). The plan's language is readable by its non-engineering audience.**
  - P: the summary avoids unexplained internal jargon; terms are defined on first use.
  - F: the stakeholder cannot engage because the text is a dialect.
  - NA: acceptable when every stakeholder is an engineer; the reason says so.
  - Evidence: the summary read by the intended audience once.
  - If F: translate; the outcome signal should be comprehensible to the person whose problem it names.

- [ ] **SC-10 (R-PLAN-34, SHOULD). Slice judges include a stakeholder where the slice is user-visible.**
  - P: user-visible slices have an audience representative in the judge column from VP-12.
  - F: user-visible slices are judged only by builders.
  - NA: acceptable when no stakeholder can attend; the reason names the substitute evidence (recording, feedback form).
  - Evidence: the judge column cross-checked.
  - If F: add them; user-visible work judged only by builders converges on builder taste.

- [ ] **SC-11 (R-PLAN-51, MUST). Plan changes are communicated to the same audience as the original.**
  - P: the plan states that scope, slice, or risk changes go to the stakeholder list, not just to the team.
  - F: stakeholders learn of changes at demo time.
  - NA: never.
  - Evidence: the change-communication line.
  - If F: write it; silent plan drift is how trust in planning erodes.

- [ ] **SC-12 (R-PLAN-03, SHOULD). The requester's confirmation covers the non-goals explicitly.**
  - P: the boundary confirmation from SN-10 is quoted here as well.
  - F: the requester agreed to the problem but never saw the refusals.
  - NA: acceptable only with the substituted-owner reason from PS-14.
  - Evidence: the confirmation text.
  - If F: confirm; non-goals unconfirmed are non-goals unenforced.

### 13.3 Scoring this checklist

| Result | Rule |
| --- | --- |
| All items P | Gate 2 may close on communication. |
| Any blocker item F without waiver | Gate 2 does not close; the plan has no accountable audience. |
| SHOULD item F | Named risk with owner, or fix before the first demo. |

Score line to copy: `SC: __ of 12 P, __ F (blockers: __), __ NA. Verdict: ____`.

### 13.4 Common failure patterns

| Pattern | Tell | Fix |
| --- | --- | --- |
| Ghost requester | Nobody in the plan owns the problem. | SC-01, name and reach them. |
| Surprise rollout | Neighbors learn of the change on deploy day. | SC-02, list and contact early. |
| Insider plan | Only attendees can parse the document. | SC-04, cold-read the summary. |
| Imagined unanimity | No objections recorded anywhere. | SC-05, surface and log them. |
| Silent drift | Plan changed, audience not told. | SC-11, commit to change communication. |

### 13.5 Where the rules live

The owner and touched-party rules are R-PLAN-16 and R-PLAN-24 in `../rules/planning-rule-catalog.md`, sections 4 and 5. The stakeholder-facing procedure, including kickoffs and demos, is scheduled inside WF-P-01 through WF-P-09 in `../workflows/planning-workflows.md`. The product-process volume's discovery and delivery chapters in `../workflows/product-process.md` cover the communication cadences in product terms.

---

## 14. Checklist PR - Plan review, peer review of a plan (both gates)

<a id="checklist-pr"></a>

### 14.1 Purpose and when to run

The plan-review checklist is the peer reviewer's own instrument: it is marked by someone who did not write the plan, after reading all of it, and its result is the last input Gate 2 takes. It verifies the review-facing behavior the rule catalog demands in its auditing sections and the law-aware review posture described in `../laws/planning-laws.md`, Appendix B. The reviewer's discipline is the point: argue from laws, decide by rules, grade by severity, and write a verdict that could be quoted.

Run PR last in Gate 2, after the author has marked everything else. A reviewer who marks before the author does not review a plan; they co-author one. The reviewer's F marks are findings to resolve, not negotiating positions: the response to a reviewer's F is evidence or escalation, never tone.

### 14.2 Items

Reviewer: ____________ Date: ____________ Plan: ____________

- [ ] **PR-01 (review integrity, MUST). The reviewer did not write the plan being reviewed.**
  - P: the reviewer is a different person from the author, and says so.
  - F: the plan was "peer reviewed" by its author under a second hat.
  - NA: acceptable for solo work only, where the reason must name the compensating checks (a second reader of the summary, a delayed self-review).
  - Evidence: the reviewer line, distinct from the author line.
  - If F: find a real reviewer; self-review is the failure PR exists to prevent.

- [ ] **PR-02 (review method, SHOULD). The reviewer read the whole plan before marking any item.**
  - P: the review notes show a full read first, findings second.
  - F: the review line-edits the first page and never reaches the risk register.
  - NA: never.
  - Evidence: the reviewer's notes order.
  - If F: reread; plans are systems, and early items change the meaning of late ones.

- [ ] **PR-03 (R-PLAN-02, MUST). The reviewer independently checks the four-part problem statement.**
  - P: the reviewer can restate user, situation, barrier, and outcome without the author's help.
  - F: the reviewer needed the author to explain what the problem is.
  - NA: never.
  - Evidence: the reviewer's one-paragraph restatement in the review notes.
  - If F: record it; a plan only its author can explain is not yet a plan.

- [ ] **PR-04 (R-PLAN-03, MUST). The reviewer checks the non-goals against the scope.**
  - P: the reviewer finds the boundary coherent and challenged at least one non-goal's reason.
  - F: the non-goals were accepted as decoration.
  - NA: never.
  - Evidence: the challenge note and the answer.
  - If F: record it; the weakest non-goal reason is where scope creep will enter.

- [ ] **PR-05 (R-PLAN-17, SHOULD). The reviewer tests whether the smallest option was honest.**
  - P: the reviewer confirms the small option was viable, not a straw man.
  - F: the small option was designed to lose, which invalidates the comparison.
  - NA: never.
  - Evidence: the reviewer's critique of the small option.
  - If F: record it; a rigged comparison is a decision made before the review.

- [ ] **PR-06 (R-PLAN-27, MUST). The reviewer spot-checks two slices for verticality and verifiability.**
  - P: the two sampled slices each cut through the stack and carry runnable verification.
  - F: the samples are horizontal or unverifiable.
  - NA: never.
  - Evidence: the two sampled slices, named in the review notes.
  - If F: record it; sample failures generalize, since sampling is how review scales.

- [ ] **PR-07 (R-PLAN-43, SHOULD). The reviewer ran at least one verification command from the plan.**
  - P: the command ran and the output matched the plan's claim.
  - F: the commands in the plan have never been executed by anyone but the author, or at all.
  - NA: acceptable when the plan has no runnable commands yet; the reason notes which observational checks were performed instead.
  - Evidence: the command and its output.
  - If F: record it; unexecuted verification instructions are fiction.

- [ ] **PR-08 (two-minute test, SHOULD). The reviewer applied the two-minute test to three random P items.**
  - P: all three sampled marks produced evidence within two minutes.
  - F: any sampled mark dissolved into narration.
  - NA: never.
  - Evidence: the sampled item IDs.
  - If F: record it; sampled failure means the whole scorecard is unreliable until re-marked.

- [ ] **PR-09 (R-PLAN-16, MUST). The reviewer spot-checks NA reasons.**
  - P: two NAs were sampled and both reasons held in one sentence each.
  - F: any sampled NA was deferred work in costume.
  - NA: acceptable when the plan contains no NAs; the reviewer notes the clean scorecard.
  - Evidence: the sampled NA IDs and the verdict on each reason.
  - If F: record it; a dishonest NA poisons the checklist it sits in.

- [ ] **PR-10 (severity discipline, MUST). Findings are graded by severity, not by taste.**
  - P: each finding cites its rule ID and inherits that rule's grade.
  - F: findings are ranked by how annoying the reviewer found them.
  - NA: never.
  - Evidence: the graded findings list.
  - If F: re-grade; taste-based grading makes review unarguable and therefore unimprovable.

- [ ] **PR-11 (verdict discipline, MUST). The reviewer writes a verdict with one sentence of why.**
  - P: the verdict is proceed, proceed with named risks, or replan, plus the sentence.
  - F: the verdict is a shrug, a mood, or a silence.
  - NA: never.
  - Evidence: the verdict block, quotable.
  - If F: write it; the sentence is what makes the review auditable in three months.

- [ ] **PR-12 (LAW-P-11, SHOULD). The reviewer states what would change their verdict.**
  - P: the review names the observation or evidence that would flip the verdict.
  - F: the verdict presents itself as final judgment rather than current best reading.
  - NA: never.
  - Evidence: the flip line.
  - If F: write it; verdicts without flip conditions get defended instead of updated.

- [ ] **PR-13 (review scope, SHOULD). The review was timeboxed and the box was respected.**
  - P: the review took its stated time and the notes say so.
  - F: the review ran for a week, or was squeezed into ten minutes.
  - NA: acceptable for very small plans; the reason notes the actual duration.
  - Evidence: the duration line.
  - If F: fix the next review's box; both extremes produce the same garbage, at different costs.

- [ ] **PR-14 (laws volume, SHOULD). The reviewer consulted the law-aware worksheet for at least the plan's central tension.**
  - P: the review notes cite the worksheet from `../laws/planning-laws.md`, Appendix B, for the plan's main force conflict.
  - F: the review argued aphorisms with no worksheet discipline.
  - NA: acceptable when no law conflict is material; the reason says the plan rides no conflicting forces.
  - Evidence: the worksheet reference and the conflict named.
  - If F: run it; the worksheet costs fifteen minutes and settles debates the checklist cannot.

### 14.3 Scoring this checklist

| Result | Rule |
| --- | --- |
| All items P | Gate 2 closes with the reviewer's verdict recorded. |
| Any blocker item F | Gate 2 does not close on this pass; findings return to the author as evidence work. |
| SHOULD item F | Findings attach to the scorecard as named risks or quick fixes. |

Score line to copy: `PR: __ of 14 P, __ F (blockers: __), __ NA. Verdict: ____`.

### 14.4 Common failure patterns

| Pattern | Tell | Fix |
| --- | --- | --- |
| Author-reviewed plan | Reviewer line matches author line. | PR-01, find a real reviewer. |
| First-page review | Findings stop before the risk register. | PR-02, full read first. |
| Narrated evidence | P marks vanish under the two-minute test. | PR-08, re-mark the checklist. |
| Taste grading | Findings cite feelings, not rule IDs. | PR-10, re-grade by severity. |
| Verdict shrug | Meeting ends without a quotable outcome. | PR-11, write the sentence. |

### 14.5 Where the rules live

The audit procedure behind this checklist is "Auditing a plan against the catalog" in `../rules/planning-rule-catalog.md`, section 11, with its findings library in section 14. The law-aware review worksheet is Appendix B of `../laws/planning-laws.md`. The reviewer quick answers for disputes are section 18 of the catalog.

---

## 15. Gate summary scorecards

<a id="gate-scorecards"></a>

The scorecard is the one page a plan's reader sees after both gates have run. It aggregates the ten checklist score lines, names the open risks that earned a pass, and records the verdicts with dates and initials. Copy it into the plan document, under the summary section the SC-04 item requires. The scorecard is also the artifact that makes gate theater visible: a scorecard of straight Ps with no risks named and no NAs justified reads as unmarked, whatever the initials say.

Strengths on the checklist items are this file's defaults; where the rule catalog's own severity table differs, the catalog wins, and the item's grade follows the catalog. This keeps the checklists honest servants of the rules rather than a competing authority.

### 15.1 Gate 1 scorecard (Definition)

```text
GATE 1 - DEFINITION                      Date: ________  Markers: ____________
Problem: (one line restating the request)
--------------------------------------------------------------------------------
Checklist          P    F(blk)  F(maj)  NA   Verdict
PS  Problem stmt   __   __      __      __   ____________
SN  Scope          __   __      __      __   ____________
PI  Inspection     __   __      __      __   ____________
--------------------------------------------------------------------------------
Open risks carried out of Gate 1 (owner, one line each):
  1. ______________________ (owner: ______)
  2. ______________________ (owner: ______)
Waivers recorded (rule ID, link): ______________________________________________
GATE 1 VERDICT:  [ ] Closed   [ ] Closed with risks   [ ] Returned for repair
Why, in one sentence: __________________________________________________________
```

### 15.2 Gate 2 scorecard (Design)

```text
GATE 2 - DESIGN                          Date: ________  Markers: ____________
Chosen approach: (one line naming the decision and its record link)
--------------------------------------------------------------------------------
Checklist          P    F(blk)  F(maj)  NA   Verdict
AD  Architecture  __   __      __      __   ____________
SP  Slices        __   __      __      __   ____________
VP  Verification  __   __      __      __   ____________
RK  Risk          __   __      __      __   ____________
DR  Records       __   __      __      __   ____________
SC  Stakeholders  __   __      __      __   ____________
PR  Peer review   __   __      __      __   ____________
--------------------------------------------------------------------------------
Open risks carried into delivery (owner, one line each):
  1. ______________________ (owner: ______)
  2. ______________________ (owner: ______)
  3. ______________________ (owner: ______)
Waivers recorded (rule ID, link): ______________________________________________
Refutation watch (from VP-08): what would prove this plan wrong, and who watches:
  ______________________________________________________________________________
GATE 2 VERDICT:  [ ] Closed   [ ] Closed with risks   [ ] Returned for repair
Reviewer verdict sentence (PR-11): ______________________________________________
```

### 15.3 Reading the scorecard under pressure

Three reading rules keep the scorecard useful when the meeting is running late. First, the verdict line is the decision; the numbers are its justification, and nobody re-derives the decision from the numbers against the recorded sentence. Second, "closed with risks" is a normal, healthy outcome, and a scorecard with two or three named risks is more credible than one with none. Third, a returned plan is not a failed plan; the repair loop is the gate working, and the cheapest possible moment for it is now.

## 16. Worked example: one plan through both gates

<a id="worked-example"></a>

The example plan: an in-app notification digest for a small operations tool. Users with many alerts asked for a single daily summary instead of per-event pings. The team is two engineers. The artifacts: a one-page problem brief, inspection notes, two options, a four-slice plan, a risk register with two entries, one decision record, and a peer review. Below is the filled Gate 1 scorecard and two item blocks exactly as they were marked, at the level of detail this file expects.

```text
GATE 1 - DEFINITION                      Date: 2025-06-03  Markers: R.V. / T.A.
Problem: Ops analysts miss critical alerts because per-event pings bury them.
--------------------------------------------------------------------------------
Checklist          P    F(blk)  F(maj)  NA   Verdict
PS  Problem stmt   12   1       1       0    Returned once, then closed
SN  Scope           9   0       3       0    Closed
PI  Inspection     11   1       2       0    Closed with risks
--------------------------------------------------------------------------------
Open risks carried out of Gate 1:
  1. Digest frequency preference untested (owner: T.A.)
  2. Alert volume baseline unmeasured (owner: R.V.)
Waivers recorded: none
GATE 1 VERDICT:  [ ] Closed   [X] Closed with risks   [ ] Returned for repair
Why, in one sentence: Statement and scope are confirmed and grounded; the two
gaps are measurement work owned for this week, not design unknowns.
```

The two marked items below show the honesty the gate expects, one F later fixed and one NA with a real reason.

- [P] **PS-06 (R-PLAN-40, SHOULD). A current-state number for the outcome signal is recorded.**
  - Marked F on 2025-06-01: target named ("missed criticals down"), no baseline.
  - Fixed 2025-06-02: ticket query for missed-critical reopenings run; 14 in the last 30 days, query stored at /analytics/missed-criticals.sql.
  - Re-marked P 2025-06-03 by T.A. (evidence shown in under a minute).

- [NA] **SN-07 (skill: map the constraints). Legal, accessibility, operational categories.**
  - NA reason (written beside the item): legal - notification content is internal ops data, no external users or regulated data; accessibility - digest renders in the existing audited web client, no new surface; operational - no new deploy target, existing job runner. Performance and technical constraints are listed as P in the brief, section 3.

The Gate 2 pass for the same plan closed with the architecture option B (scheduled batcher reusing the existing job runner, declined a stream processor as AD-11 requires), four vertical slices of one day each, a digest-send verification command, two risks with hour-scale experiments, one decision record with a review date, and a peer review whose two sampled slices both cut through the stack. The reviewer's verdict sentence: "Proceed with named risks; the digest-frequency experiment must conclude before slice three, and its fallback is recorded."


---

## 17. Mapping to the planning workflows

<a id="mapping-workflows"></a>

The workflows in `../workflows/planning-workflows.md` schedule the rules into procedures; the checklists in this file verify the artifacts those procedures produce. The mapping is bidirectional and worth keeping both ways. From workflow to checklists: a team finishing a workflow knows which checklists to mark and which items will bite. From checklists to workflow: a team failing the same item repeatedly should read the workflow that produces the failing artifact, because the failure is usually in the procedure, not the marking.

The selection table repeats the workflow trigger rows so the pairing is usable without opening the workflows file. The per-workflow entries that follow name the checklists each workflow exercises and the items that historically fail hardest.

| Workflow | Trigger sentence | Checklists it feeds |
| --- | --- | --- |
| WF-P-01 | "We should really do something about..." with no user or outcome named | PS, SN |
| WF-P-02 | "We are starting a new service, tool, or system" | PS, SN, PI, AD, SP, VP, RK, DR, SC |
| WF-P-03 | "This code is hard to change and we must change it" | PI, AD, SP, VP, RK |
| WF-P-04 | "This data has to move, merge, or change shape" | PI, AD, SP, VP, RK, DR |
| WF-P-05 | "We are depending on something another company runs" | PI, AD, VP, RK, SC |
| WF-P-06 | "Other programs will consume our interface" | AD, VP, DR, SC |
| WF-P-07 | "Two designs are on the table and the meeting keeps reopening" | AD, DR, PR |
| WF-P-08 | "This feature is one ticket and the ticket is lying" | SP, VP, SC |
| WF-P-09 | "We cannot plan this because we do not know the answer" | RK, SP, VP |

### 17.1 WF-P-01 - Vague idea to defined problem

Feeds PS and SN almost exclusively, and this is deliberate: the workflow's whole purpose is to convert a request into a problem brief worth gating. The items that fail most often here are PS-04 (solution language smuggled into the statement) and SN-02 (a non-goals section that is empty because nobody has yet thought about what the team will refuse). If WF-P-01 ends and PS-01 or PS-14 cannot be marked P, the workflow was run as a meeting, not as evidence gathering, and the cheapest fix is to redo the restatement step with the requester in the loop.

### 17.2 WF-P-02 - Greenfield project plan

Feeds all ten checklists, and it is the only workflow for which PI has a genuinely hollow center: a greenfield repository has no affected modules to read, so PI-01 through PI-04 shift their target from the code to the ecosystem, the existing repos it will join, the platform conventions it must respect, and the deployment reality it inherits. The items that fail most often are AD-11 (second-system inflation, because greenfield is where generality is cheapest to justify and most expensive to remove) and SN-09 (no done sentence, because a new system can always do one more thing).

### 17.3 WF-P-03 - Refactor plan with characterization tests and seams

Feeds PI hardest, then AD and SP. Refactor planning lives or dies on inspection honesty: PI-02 (test baseline) and PI-11 (reading the intent behind nearby tests) are the items that fail when a refactor plan was actually a rewrite plan wearing a refactor costume. SP-06 (walking skeleton first) usually reappears here as "seam first", the thinnest possible slice that proves the new structure can host old behavior before old behavior moves in.

### 17.4 WF-P-04 - Data migration plan

Feeds PI-10 (data shapes), AD-05 (failure modes), RK-05 (gates on irreversible steps), and VP-06 (failure-path verification) more than any other workflow. A migration is where one-way decisions concentrate: once rows are rewritten, the old shape is an archaeology project. The items that fail most often are RK-05 (the rollback gate named after the data has already moved) and SP-08 (compatibility between the half-migrated and whole-migrated worlds, which is the actual hard part of every migration).

### 17.5 WF-P-05 - Third-party integration plan

Feeds PI (reading the vendor's reality), AD-05 (failure modes of someone else's system), RK-02 (experiments against the real API, cheapest first), and SC-02 (the vendor is a touched party). The items that fail most often are VP-06 (the happy path was tested against a sandbox that behaves differently from production) and RK-03 (the experiment against the vendor has no deadline, so integration questions resolve at delivery time, which is the worst possible time).

### 17.6 WF-P-06 - API design plan

Feeds AD-06 (boundaries and crossing data) and AD-12 (input assumptions, because Hyrum's Law is an API design force before it is a runtime force), plus DR and SC. The items that fail most often are AD-12 (inputs assumed well-behaved because the first consumer is friendly) and DR-05 (no review date on what is really a two-way decision, so the API fossilizes without anyone choosing to fossilize it).

### 17.7 WF-P-07 - Architecture decision with options and ADR

Feeds AD and DR directly, and PR for the verdict. This workflow is the one most often run without the others, and the mapping warning is specific: a WF-P-07 run without a closed Gate 1 usually means AD-14 fails, because the design cites general knowledge rather than inspection. The items that fail most often are AD-03 (trade-offs written only for the winner) and DR-09 (records that read as advertisements).

### 17.8 WF-P-08 - Slicing a large feature into vertical slices

Feeds SP and VP, with SC-07 for the demonstration cadence. The items that fail most often are SP-03 (slices sized in weeks because splitting feels like overhead) and SP-12 (scope orphans, the scope lines no slice claims, which is where the ticket's second half hides). When SP-01 fails in this workflow, the cause is usually upstream: the problem statement was really a design brief, and the slices inherit its layers.

### 17.9 WF-P-09 - Planning under uncertainty

Feeds RK hardest, then SP and VP. This workflow exists for the case where honest planning produces questions rather than answers, and the checklists support that: RK-02 and RK-03 verify that the questions become timeboxed experiments, and SP-05 verifies that the experiments are ordered before the builds they inform. The items that fail most often are RK-07 (no replan triggers, so the plan limps past its own invalidation) and SP-06 (a walking skeleton is skipped because uncertainty feels like a reason to start with the interesting part).

### 17.10 Combining workflows

Real plans combine workflows, and the checklists tolerate that by design: mark the checklists the combination feeds, and leave the others honestly unmarked rather than performatively marked. A data migration inside a refactor is WF-P-03 and WF-P-04, and it should be gated once with both workflows' checklists rather than twice with overlapping marks. When two workflows disagree about an item, the workflow that produces the artifact wins, and the disagreement is worth one line in the plan; recurring disagreements between workflows are change-control candidates for the catalog, not private compromises.

---

## 18. Mapping to the planning laws

<a id="mapping-laws"></a>

The laws in `../laws/planning-laws.md` are the reasons the rules exist; the checklists watch for their visible symptoms. The table and entries below map each law to the items that enforce it and to the finding a gate reviewer should expect when the law is being violated. When a disputed checklist item needs a higher authority than a rule ID, this section is the route: find the law, read its edge cases, and argue the item against the law's own stated limits rather than against preference.

| Law | Predicts | Watched by |
| --- | --- | --- |
| LAW-P-01 Conway's Law | Architecture mirrors communication structure | AD-07, AD-08, SC-02 |
| LAW-P-02 Gall's Law | Complex systems grow from working simple ones | SP-06, SP-08 |
| LAW-P-03 Brooks's Law | Adding people to late work makes it later | RK-11, SC-06 |
| LAW-P-04 Hyrum's Law | Observable assumptions become dependencies | AD-12, VP-06 |
| LAW-P-05 Goodhart's Law | Metrics gamed when they become targets | PS-12, PS-13, SP-10 |
| LAW-P-06 The Planning Fallacy | Best cases presented as base cases | RK-06, RK-12, VP-04 |
| LAW-P-07 Hofstadter's Law | Everything takes longer than it takes | RK-06, RK-12 |
| LAW-P-08 Chesterton's Fence | Removed things had unstated reasons | PI-06, PI-11, PI-13 |
| LAW-P-09 The Second-System Effect | The second design carries the first's grudges | AD-04, AD-11 |
| LAW-P-10 YAGNI | Complexity arrives before the need | AD-04, AD-11, AD-13 |
| LAW-P-11 The Reversible-Decision Law | One-way mistakes are paid in full | AD-09, AD-10, RK-05, DR-12 |
| LAW-P-12 The Cheapest-Experiment Law | Questions have cheap answers first | PS-08, RK-02, RK-03, RK-09 |
| LAW-P-13 The Vertical-Slice Law | Horizontal cuts defer integration failure | SP-01, SP-02, SP-05 |
| LAW-P-14 The Estimation-Uncertainty Law | Early estimates are ranges, not points | PI-02, SP-03, VP-04, RK-06 |
| LAW-P-15 The Smallest-Sufficient-Structure Law | The next change should stay affordable | AD-02, AD-04, AD-13 |

### 18.1 The laws behind the gates themselves

Two laws justify the gate structure as a whole. LAW-P-06 is why Gate 1 exists: the planning fallacy is cheapest to interrupt when the problem is still a paragraph, so the definition gate forces the paragraph to exist, with a baseline, before hours are spent on design. LAW-P-12 is why the gates prefer evidence to debate: the cheapest experiment that would settle a dispute is nearly always cheaper than the dispute, and the checklists convert disputes into experiments wherever the rule catalog allows it.

### 18.2 Where the laws conflict, for reviewers

The laws volume's conflicts section names the recurring collisions and gives default settlements, and checklist reviewers should use those settlements instead of improvising their own. Two collisions appear constantly at these gates. The first is LAW-P-10 against LAW-P-09's prevention: a reviewer who demands a smaller design (YAGNI) can push the design into the second-system of its opposite, a structure so minimal it must be replaced immediately; the settlement is AD-13, the named obsolescence trigger, which lets a small design be small without pretending it is final. The second is LAW-P-14 against SP-03: honest uncertainty produces wide ranges, while the one-to-two-day slice bound demands narrow units; the settlement is to size slices by their verification cost rather than by their estimate, which is why SP-03 and SP-04 are adjacent items.

### 18.3 Using the laws in a gate dispute

When an author and a reviewer disagree about an item, the escalation path is fixed by the layers. The item cites a rule; the rule cites a law; the law states its own edge cases. Disagreements that survive that route are usually about the edge cases, not the law, and the laws volume's worksheet, Appendix B, is the tool for naming them precisely. A dispute that cannot name its law is a preference dispute, and gate time is the wrong place to settle preferences; park it in the plan's objections list, per SC-05, and move on.

---

## 19. Printing, copying, and adapting this file

<a id="adapting-this-file"></a>

This file is written to be printed and marked, and the conventions that make that work are worth stating once. Each checklist begins with a fill line for marker, date, and plan, and each item block is six lines: the checkbox line with the item ID, rule, and strength, then five fixed lines for P, F, NA, evidence, and the fail action. On paper, fill the brackets: `[P]`, `[F]`, `[NA]`. The horizontal rules before each checklist are page-break hints; each checklist should begin on a fresh sheet, because a checklist that continues across a page break will lose items in copying.

Copying checklists into plan documents is encouraged and safe. Copy the whole section, including the scoring table and the score line, so the plan carries its own verdict without a reader needing this file open. Copying partial checklists is how items get silently dropped; if a partial copy is genuinely needed, write one line naming the dropped items and the reason, which is the same discipline as an NA with a reason.

Adapting this file locally follows the same rules as adapting the catalog. Teams may tighten SHOULD items into MUSTs, add local items with an R-LOC-style ID prefix, and record waivers where a MUST cannot apply. Teams should not delete blocker items without recording why the law behind them is now unwatched, because a deleted item is a silence, and silence is what the marking rules above treat as failure. Keep the rule and law citations intact when rewording items; they are what make a local checklist arguable at review time and auditable at audit time.

The maintenance loop is the same as the catalog's: when the same item fails the same way across plans, the defect is usually upstream in the workflow or the template, not in the teams marking it. Feed recurring findings back through the change-control process named in `../rules/planning-rule-catalog.md`, and let the checklists follow the catalog rather than drifting from it. A checklist that has stopped finding anything is either evidence of an excellent team or evidence of a checklist that has stopped being honest; the two-minute test from section 2 distinguishes them in six minutes.

## 20. Closing: what these gates buy

The two gates convert planning from a document into a decision procedure. Gate 1 costs an afternoon and prevents the most expensive failure shape in software, a well-executed answer to the wrong question. Gate 2 costs two hours and converts intention into checkable commitments: a chosen structure with named trade-offs, slices that can each be proven, risks with owners and cheap experiments, decisions that survive the meeting, and an audience that knows what it will see and when. Neither gate guarantees correctness; both guarantee that the plan can be wrong in public, which is the precondition for it ever being right.

The checklists are intentionally disposable per plan and durable across plans. Print them, mark them honestly, let the Fs do their work, and throw the paper away; the scorecard and the plan remain. The discipline they encode is the skill's own, compressed: read before asking, problem before solution, two options minimum, smallest sufficient structure, vertical slices, observable done, record the decision. When marking a checklist becomes faster than skipping it, the pack is working as designed.


---

## Appendix A - Compact marking sheets

<a id="appendix-a-compact-sheets"></a>

These sheets are the whole file compressed onto one line per item, for marking a plan you already know well, for re-marking after a repair loop, or for carrying in a notebook. Each line carries the item ID, its checkbox, the rule it verifies, and the check in shorthand. Full marking guidance, evidence hints, and fail actions remain in sections 5 through 14; when a compact mark is contested, resolve it by reading the full item block, not by arguing over the shorthand.

```text
GATE 1 COMPACT SHEETS                              Marker: ______  Date: ______

PS - PROBLEM STATEMENT
PS-01 [ ] R-PLAN-01  request restated in plan's own words
PS-02 [ ] R-PLAN-02  four parts present: user, situation, barrier, outcome
PS-03 [ ] R-PLAN-02  user is a role or person, not a department
PS-04 [ ] R-PLAN-04  statement survives the deletion test (solution-free)
PS-05 [ ] R-PLAN-05  outcome signal named, observable, bounded
PS-06 [ ] R-PLAN-40  current-state baseline measured and dated
PS-07 [ ] R-PLAN-06  assumptions listed with validation methods
PS-08 [ ] LAW-P-12   riskiest assumption has cheapest experiment
PS-09 [ ] R-PLAN-07  request classified before planning
PS-10 [ ] R-PLAN-08  no planning from a feature title alone
PS-11 [ ] R-PLAN-02  statement passes the swap test
PS-12 [ ] LAW-P-05   pain evidenced by records or behavior
PS-13 [ ] LAW-P-05   outcome signal resists gaming, guard named
PS-14 [ ] R-PLAN-01  requester confirmed restatement in writing

SN - SCOPE AND NON-GOALS
SN-01 [ ] R-PLAN-03  scope stated as observable deliverables
SN-02 [ ] R-PLAN-03  non-goals explicit and named
SN-03 [ ] R-PLAN-03  each non-goal carries a one-line reason
SN-04 [ ] R-PLAN-03  boundary edge cases answered in writing
SN-05 [ ] R-PLAN-05  scope lines trace to the outcome signal
SN-06 [ ] R-PLAN-03  adjacent work parked with a pointer
SN-07 [ ] SKILL      constraints mapped across all six categories
SN-08 [ ] R-PLAN-04  scope does not presuppose the design
SN-09 [ ] R-PLAN-03  done-for-the-effort sentence exists
SN-10 [ ] R-PLAN-03  requester confirmed boundary, not just problem
SN-11 [ ] R-PLAN-51  scope replan triggers stated
SN-12 [ ] R-PLAN-24  touched parties listed with the touch described

PI - PROJECT INSPECTION
PI-01 [ ] R-PLAN-09  affected code read, listed with links
PI-02 [ ] R-PLAN-10  test baseline recorded with command and date
PI-03 [ ] R-PLAN-11  CI and deployment configuration inspected
PI-04 [ ] R-PLAN-12  one critical path traced end to end
PI-05 [ ] R-PLAN-13  no duplicate concept introduced
PI-06 [ ] R-PLAN-14  enforced vs accidental conventions classified
PI-07 [ ] R-PLAN-15  existing partial work searched and cited
PI-08 [ ] R-PLAN-16  inspection evidence recorded in the plan
PI-09 [ ] R-PLAN-12  entry points and owners listed
PI-10 [ ] R-PLAN-12  data stores and shapes identified
PI-11 [ ] LAW-P-08   intent behind nearby tests read
PI-12 [ ] R-PLAN-41  local run commands recorded and executed
PI-13 [ ] R-PLAN-59  prior decisions in the area read
PI-14 [ ] R-PLAN-06  unknowns moved to the risk register

GATE 2 COMPACT SHEETS                              Marker: ______  Date: ______

AD - ARCHITECTURE DECISION
AD-01 [ ] R-PLAN-18  quality attributes ranked before comparing
AD-02 [ ] R-PLAN-17  two viable options incl. smallest sufficient
AD-03 [ ] R-PLAN-19  trade-offs named for every option
AD-04 [ ] R-PLAN-20  smallest sufficient structure chosen
AD-05 [ ] R-PLAN-21  failure modes designed, not just happy path
AD-06 [ ] R-PLAN-22  boundaries and crossing data defined
AD-07 [ ] R-PLAN-23  every boundary owned or cost accepted
AD-08 [ ] R-PLAN-24  design checked against communication map
AD-09 [ ] R-PLAN-25  decisions classified one-way or two-way
AD-10 [ ] R-PLAN-26  thin evidence chose the reversible option
AD-11 [ ] LAW-P-09   declined structure named with a trigger
AD-12 [ ] LAW-P-04   input assumptions stated at boundaries
AD-13 [ ] R-PLAN-20  what would obsolesce this design is named
AD-14 [ ] R-PLAN-16  design cites inspection, not general knowledge

SP - SLICE PLAN
SP-01 [ ] R-PLAN-27  slices cut vertically through the stack
SP-02 [ ] LAW-P-13   slices named by outcome, not by layer
SP-03 [ ] R-PLAN-28  each slice fits one to two days
SP-04 [ ] R-PLAN-29  every slice independently verifiable
SP-05 [ ] R-PLAN-30  order justified by risk retired and value
SP-06 [ ] R-PLAN-31  walking skeleton lands first
SP-07 [ ] R-PLAN-32  cross-slice dependencies named
SP-08 [ ] R-PLAN-33  slice interfaces compatible during rollout
SP-09 [ ] R-PLAN-34  done defined per slice before start
SP-10 [ ] R-PLAN-35  one slice demonstrable per review cycle
SP-11 [ ] R-PLAN-36  no merge while slice verification fails
SP-12 [ ] R-PLAN-03  slices cover the scope and only the scope
SP-13 [ ] SKILL      first slice starts without further planning

VP - VERIFICATION PLAN
VP-01 [ ] R-PLAN-37  verification method per slice, stated up front
VP-02 [ ] R-PLAN-38  acceptance criteria as observable behavior
VP-03 [ ] R-PLAN-39  automated verification preferred, reasons for rest
VP-04 [ ] R-PLAN-40  baselines measured before improvement claims
VP-05 [ ] R-PLAN-41  verification repeatable and environment-explicit
VP-06 [ ] R-PLAN-42  failure paths verified, not only happy path
VP-07 [ ] R-PLAN-43  rerunnable commands included in the plan
VP-08 [ ] R-PLAN-44  evidence that would refute the plan is named
VP-09 [ ] R-PLAN-37  verification cost proportionate to slice risk
VP-10 [ ] R-PLAN-16  evidence storage location named
VP-11 [ ] R-PLAN-38  non-functional attributes have own checks
VP-12 [ ] R-PLAN-34  named judge per slice, not always the author

RK - RISK AND UNKNOWNS
RK-01 [ ] R-PLAN-45  named person owns every risk
RK-02 [ ] R-PLAN-46  cheapest experiment paired per material risk
RK-03 [ ] R-PLAN-47  uncertainty resolution timeboxed with fallback
RK-04 [ ] R-PLAN-48  risky parts integrated first
RK-05 [ ] R-PLAN-49  gates on irreversible steps
RK-06 [ ] R-PLAN-50  estimates as ranges with confidence
RK-07 [ ] R-PLAN-51  replan triggers defined and observable
RK-08 [ ] R-PLAN-52  risk register visible through delivery
RK-09 [ ] LAW-P-12   experiments ordered cheapest-first, before builds
RK-10 [ ] R-PLAN-06  unknowns and risks distinguished
RK-11 [ ] R-PLAN-45  each risk sized with a concrete consequence
RK-12 [ ] LAW-P-07   schedule acknowledges its own optimism

DR - DECISION RECORD
DR-01 [ ] R-PLAN-53  every consequential decision recorded
DR-02 [ ] R-PLAN-54  two options compared in every record
DR-03 [ ] R-PLAN-55  records linked from code or architecture doc
DR-04 [ ] R-PLAN-56  supersede, never overwrite
DR-05 [ ] R-PLAN-57  review date on reversible decisions
DR-06 [ ] R-PLAN-58  rejected options carry loss reasons
DR-07 [ ] R-PLAN-59  no relitigation without new evidence
DR-08 [ ] R-PLAN-60  each record fits one readable page
DR-09 [ ] R-PLAN-53  consequences honest, including costs
DR-10 [ ] R-PLAN-45  owner named per record
DR-11 [ ] R-PLAN-56  decision index with statuses exists
DR-12 [ ] LAW-P-11   reversibility class marked per record

SC - STAKEHOLDER COMMUNICATION
SC-01 [ ] R-PLAN-01  requester named and reachable
SC-02 [ ] R-PLAN-24  touched parties listed and contacted
SC-03 [ ] R-PLAN-16  communication plan states what, whom, when
SC-04 [ ] R-PLAN-16  plan readable by a non-author cold
SC-05 [ ] R-PLAN-19  disagreements recorded, not smoothed
SC-06 [ ] R-PLAN-51  plan states what it does not promise
SC-07 [ ] R-PLAN-35  demonstration cadence agreed
SC-08 [ ] R-PLAN-45  escalation path named for blocked decisions
SC-09 [ ] R-PLAN-16  language readable by non-engineering audience
SC-10 [ ] R-PLAN-34  stakeholder in judge column for user-visible slices
SC-11 [ ] R-PLAN-51  plan changes communicated to the same audience
SC-12 [ ] R-PLAN-03  requester confirmation covers non-goals

PR - PLAN REVIEW (peer reviewer marks)
PR-01 [ ] INTEGRITY  reviewer is not the author
PR-02 [ ] METHOD     full read before any marks
PR-03 [ ] R-PLAN-02  reviewer restates four-part problem unaided
PR-04 [ ] R-PLAN-03  non-goals challenged and held
PR-05 [ ] R-PLAN-17  smallest option tested for strawman
PR-06 [ ] R-PLAN-27  two slices sampled for verticality and proof
PR-07 [ ] R-PLAN-43  one verification command executed by reviewer
PR-08 [ ] 2-MIN      two-minute test on three random P marks
PR-09 [ ] R-PLAN-16  two NA reasons spot-checked
PR-10 [ ] SEVERITY   findings graded by rule severity, not taste
PR-11 [ ] VERDICT    verdict written with one sentence of why
PR-12 [ ] LAW-P-11   flip conditions stated for the verdict
PR-13 [ ] SCOPE      review timeboxed and box respected
PR-14 [ ] LAWS       laws worksheet consulted for central tension
```

## Appendix B - Item index by rule ID

<a id="appendix-b-item-index"></a>

The index answers the auditor's question in one place: for each rule in the catalog, which checklist item verifies it, in which gate, and with what focus. Items that verify laws directly, rather than catalog rules, sit at the end under their law IDs. The strengths shown are this file's defaults; the catalog's own severity table wins on conflict.

| Item | Rule | Gate | Focus |
| --- | --- | --- | --- |
| PS-01 | R-PLAN-01 | 1 | Restatement written and confirmed |
| PS-02 | R-PLAN-02 | 1 | Four-part statement present |
| PS-03 | R-PLAN-02 | 1 | User is a role, not a department |
| PS-04 | R-PLAN-04 | 1 | Statement solution-free |
| PS-05 | R-PLAN-05 | 1 | Outcome signal observable |
| PS-06 | R-PLAN-40 | 1 | Baseline measured |
| PS-07 | R-PLAN-06 | 1 | Assumptions with validation methods |
| PS-08 | LAW-P-12 | 1 | Cheapest experiment on riskiest assumption |
| PS-09 | R-PLAN-07 | 1 | Request classified |
| PS-10 | R-PLAN-08 | 1 | No planning from feature title |
| PS-11 | R-PLAN-02 | 1 | Swap test for specificity |
| PS-12 | LAW-P-05 | 1 | Pain evidenced by records |
| PS-13 | LAW-P-05 | 1 | Signal resists gaming |
| PS-14 | R-PLAN-01 | 1 | Written requester confirmation |
| SN-01 | R-PLAN-03 | 1 | Scope observable |
| SN-02 | R-PLAN-03 | 1 | Non-goals named |
| SN-03 | R-PLAN-03 | 1 | Non-goal reasons |
| SN-04 | R-PLAN-03 | 1 | Boundary edge cases |
| SN-05 | R-PLAN-05 | 1 | Scope traces to outcome |
| SN-06 | R-PLAN-03 | 1 | Adjacent work parked |
| SN-07 | skill | 1 | Six constraint categories |
| SN-08 | R-PLAN-04 | 1 | No stealth architecture in scope |
| SN-09 | R-PLAN-03 | 1 | Done sentence for the effort |
| SN-10 | R-PLAN-03 | 1 | Boundary confirmed with requester |
| SN-11 | R-PLAN-51 | 1 | Scope replan triggers |
| SN-12 | R-PLAN-24 | 1 | Touched parties listed |
| PI-01 | R-PLAN-09 | 1 | Code read first |
| PI-02 | R-PLAN-10 | 1 | Test baseline recorded |
| PI-03 | R-PLAN-11 | 1 | CI and deploy inspected |
| PI-04 | R-PLAN-12 | 1 | Critical path traced |
| PI-05 | R-PLAN-13 | 1 | No duplicated concept |
| PI-06 | R-PLAN-14 | 1 | Conventions classified |
| PI-07 | R-PLAN-15 | 1 | Partial work searched |
| PI-08 | R-PLAN-16 | 1 | Inspection recorded in plan |
| PI-09 | R-PLAN-12 | 1 | Entry points and owners |
| PI-10 | R-PLAN-12 | 1 | Data stores identified |
| PI-11 | LAW-P-08 | 1 | Test intent read |
| PI-12 | R-PLAN-41 | 1 | Local run reproduced |
| PI-13 | R-PLAN-59 | 1 | Prior decisions read |
| PI-14 | R-PLAN-06 | 1 | Unknowns to risk register |
| AD-01 | R-PLAN-18 | 2 | Attributes ranked first |
| AD-02 | R-PLAN-17 | 2 | Two options incl. smallest |
| AD-03 | R-PLAN-19 | 2 | Trade-offs per option |
| AD-04 | R-PLAN-20 | 2 | Smallest sufficient chosen |
| AD-05 | R-PLAN-21 | 2 | Failure modes designed |
| AD-06 | R-PLAN-22 | 2 | Boundaries and crossing data |
| AD-07 | R-PLAN-23 | 2 | Boundary owners |
| AD-08 | R-PLAN-24 | 2 | Communication map check |
| AD-09 | R-PLAN-25 | 2 | One-way or two-way marked |
| AD-10 | R-PLAN-26 | 2 | Reversible under thin evidence |
| AD-11 | LAW-P-09 | 2 | Second-system resisted |
| AD-12 | LAW-P-04 | 2 | Input assumptions stated |
| AD-13 | R-PLAN-20 | 2 | Obsolescence trigger named |
| AD-14 | R-PLAN-16 | 2 | Design cites inspection |
| SP-01 | R-PLAN-27 | 2 | Vertical slices |
| SP-02 | LAW-P-13 | 2 | Outcome-named slices |
| SP-03 | R-PLAN-28 | 2 | One to two days per slice |
| SP-04 | R-PLAN-29 | 2 | Independent verifiability |
| SP-05 | R-PLAN-30 | 2 | Risk-first ordering |
| SP-06 | R-PLAN-31 | 2 | Walking skeleton first |
| SP-07 | R-PLAN-32 | 2 | Dependencies named |
| SP-08 | R-PLAN-33 | 2 | Rollout compatibility |
| SP-09 | R-PLAN-34 | 2 | Done per slice |
| SP-10 | R-PLAN-35 | 2 | Demo cadence |
| SP-11 | R-PLAN-36 | 2 | No merge on failed verification |
| SP-12 | R-PLAN-03 | 2 | Scope coverage |
| SP-13 | skill | 2 | First slice ready |
| VP-01 | R-PLAN-37 | 2 | Method stated up front |
| VP-02 | R-PLAN-38 | 2 | Observable criteria |
| VP-03 | R-PLAN-39 | 2 | Automation preferred |
| VP-04 | R-PLAN-40 | 2 | Baselines measured |
| VP-05 | R-PLAN-41 | 2 | Repeatable, environment-explicit |
| VP-06 | R-PLAN-42 | 2 | Failure paths verified |
| VP-07 | R-PLAN-43 | 2 | Rerunnable commands |
| VP-08 | R-PLAN-44 | 2 | Refutation named |
| VP-09 | R-PLAN-37 | 2 | Proportionate cost |
| VP-10 | R-PLAN-16 | 2 | Evidence storage |
| VP-11 | R-PLAN-38 | 2 | Non-functional checks |
| VP-12 | R-PLAN-34 | 2 | Named judge |
| RK-01 | R-PLAN-45 | 2 | Named owners |
| RK-02 | R-PLAN-46 | 2 | Cheapest experiments |
| RK-03 | R-PLAN-47 | 2 | Timeboxed resolution |
| RK-04 | R-PLAN-48 | 2 | Risky parts first |
| RK-05 | R-PLAN-49 | 2 | Gates on irreversible steps |
| RK-06 | R-PLAN-50 | 2 | Ranges with confidence |
| RK-07 | R-PLAN-51 | 2 | Replan triggers |
| RK-08 | R-PLAN-52 | 2 | Register visible |
| RK-09 | LAW-P-12 | 2 | Cheapest-first ordering |
| RK-10 | R-PLAN-06 | 2 | Unknowns vs risks split |
| RK-11 | R-PLAN-45 | 2 | Concrete consequences |
| RK-12 | LAW-P-07 | 2 | Optimism acknowledged |
| DR-01 | R-PLAN-53 | 2 | Consequential decisions recorded |
| DR-02 | R-PLAN-54 | 2 | Two options per record |
| DR-03 | R-PLAN-55 | 2 | Records linked from code |
| DR-04 | R-PLAN-56 | 2 | Supersede, not overwrite |
| DR-05 | R-PLAN-57 | 2 | Review dates |
| DR-06 | R-PLAN-58 | 2 | Loss reasons recorded |
| DR-07 | R-PLAN-59 | 2 | No relitigation rule |
| DR-08 | R-PLAN-60 | 2 | One-page records |
| DR-09 | R-PLAN-53 | 2 | Honest consequences |
| DR-10 | R-PLAN-45 | 2 | Record owners |
| DR-11 | R-PLAN-56 | 2 | Decision index |
| DR-12 | LAW-P-11 | 2 | Reversibility class marked |
| SC-01 | R-PLAN-01 | 2 | Requester named |
| SC-02 | R-PLAN-24 | 2 | Touched parties contacted |
| SC-03 | R-PLAN-16 | 2 | Communication plan |
| SC-04 | R-PLAN-16 | 2 | Cold-readable plan |
| SC-05 | R-PLAN-19 | 2 | Objections recorded |
| SC-06 | R-PLAN-51 | 2 | Non-promises stated |
| SC-07 | R-PLAN-35 | 2 | Demo cadence agreed |
| SC-08 | R-PLAN-45 | 2 | Escalation path |
| SC-09 | R-PLAN-16 | 2 | Plain language |
| SC-10 | R-PLAN-34 | 2 | Stakeholder judges |
| SC-11 | R-PLAN-51 | 2 | Change communication |
| SC-12 | R-PLAN-03 | 2 | Non-goals confirmed |
| PR-03 | R-PLAN-02 | 2 | Reviewer restates problem |
| PR-04 | R-PLAN-03 | 2 | Reviewer checks boundary |
| PR-05 | R-PLAN-17 | 2 | Reviewer tests smallest option |
| PR-06 | R-PLAN-27 | 2 | Slice sampling |
| PR-07 | R-PLAN-43 | 2 | Command execution |
| PR-09 | R-PLAN-16 | 2 | NA spot-check |

Law-verified items, by law: PS-08, PS-12, PS-13, PI-11, AD-11, AD-12, SP-02, RK-09, RK-12, DR-12, PR-12, and PR-14 map to LAW-P-12, LAW-P-05, LAW-P-05, LAW-P-08, LAW-P-09, LAW-P-04, LAW-P-13, LAW-P-12, LAW-P-07, LAW-P-11, LAW-P-11, and the laws-volume worksheet respectively. Items marked "skill" (SN-07, SP-13) verify the skill's own standards, which the catalog encodes across groups rather than as single rules. Integrity and discipline items in PR (PR-01, PR-02, PR-08, PR-10, PR-11, PR-13) verify review behavior itself, which no single catalog rule owns; the auditing sections of the catalog and Appendix B of the laws volume govern them.

## Appendix C - Gate-day run sheet

<a id="appendix-c-gate-day-run-sheet"></a>

This is the timed agenda for running both gates on one artifact in one session, which is the common case for a plan of ordinary size. It assumes the artifacts exist and are linked; a gate is not the place to write the plan, only to judge it. Times are budgets, not timers, and the run sheet's rule is simple: when a budget is blown, the finding is recorded and the gate moves on, because a gate that pursues every thread becomes a design session with worse coffee.

```text
GATE 1 (60 minutes)
00-05  Author restates the problem aloud, from the brief, not from memory.
05-20  Both markers mark PS in silence, then compare item by item.
20-35  Both markers mark SN; the boundary edge cases (SN-04) are read aloud.
35-50  Both markers mark PI; the traced path (PI-04) is walked on screen.
50-55  Scorecard filled; Fs converted to fixes, risks, or waiver drafts.
55-60  Gate 1 verdict, one sentence, dated, initialed.

BREAK (15 minutes, and it is not optional; tired markers pass soft items)

GATE 2, PART A (60 minutes, author marks with peer observing)
00-15  AD: the two options and their trade-offs read aloud, smallest tested.
15-30  SP and VP: slice table walked; two slices checked vertically by the peer.
30-45  RK and DR: register and records read; every experiment has a deadline.
45-60  SC: audience list, cadence, and non-promises confirmed against the plan.

GATE 2, PART B (60 minutes, peer marks with author observing)
00-10  Full silent read of the plan by the peer, no marks yet (PR-02).
10-25  Peer marks PR-03 through PR-09; two-minute test runs here (PR-08).
25-40  Findings graded by severity and written up (PR-10).
40-55  Disputes resolved by the route: item to rule to law, or parked per SC-05.
55-60  Verdicts written (PR-11, PR-12); scorecards finalized and stored.
```

Two notes for the day. First, the peer's silent full read (PR-02) is protected time; the commonest gate-day failure is the peer being talked into the author's reading before forming their own. Second, anything the session cannot settle goes to the objections list as a parked decision with an owner and a date; a parked decision is honest, while an implicit one is a delayed veto.

## Appendix D - Severity and waiver quick reference

<a id="appendix-d-severity-and-waivers"></a>

This appendix compresses the grading rules a gate needs, from the catalog's severity legend and waiver sections. It exists so a marker never has to leave the gate to know what a mark means.

| Situation | Grade | What happens at the gate |
| --- | --- | --- |
| Blocker item is F, no waiver | Blocks | Gate does not close; fix now or record a waiver. |
| Blocker item is F, waiver recorded | Passes | Waiver link written beside the item; law marked as unwatched. |
| Major item is F | Passes with risk | Named risk with owner added to the scorecard; fix before first slice. |
| Minor item is F | Passes | Fix lands in normal flow; noted on the scorecard. |
| Item unmarked | Treated as F | Silence is not evidence; mark it or fail it. |
| NA without a reason | Treated as F | A reason line is the price of an NA. |
| SHOULD without recorded reason, deviated | Major | The recorded reason lives beside the deviation. |

The waiver discipline, in four lines: a waiver cites the rule ID, names the law left unenforced, states the compensating check that watches it instead, and carries an owner and an expiry. A waiver without an expiry is a rule deletion wearing a costume. The full waiver process, including who may grant one and how they are audited, is section 10 of `../rules/planning-rule-catalog.md`; the escalation route when a marker disputes a grade is the law behind the rule, reached through the mapping in section 18 of this file.

