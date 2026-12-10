# Planning Workflows (WF-P-01 to WF-P-09)

<a id="planning-workflows"></a>

A workflow is an ordered procedure that applies the rules in `rules/planning-rule-catalog.md` to a recurring planning situation, with a verification at every step so that the procedure can fail visibly instead of silently. The nine workflows here cover the situations that produce most planning failures: a vague request, a new project, a refactor, a data migration, a third-party integration, an API design, an architecture decision, a large feature that needs slicing, and work planned under heavy uncertainty.

Each workflow is self-contained: it names its trigger, its preconditions, its steps with per-step verification, the deliverables it produces with copyable templates, its known failure points, and its exit criteria. The steps cite rules by ID, so a step that feels wrong can be traced to its law through the catalog, and a step that fails can be argued about with evidence rather than preference. Workflows are defaults, not laws; deviating is legitimate when the deviation is recorded, in the same way SHOULD-level rules allow recorded exceptions.

## Table of contents

<a id="toc"></a>

- [1. How to use these workflows](#how-to-use-these-workflows)
- [2. WF-P-01 - Vague idea to defined problem](#wf-p-01)
- [3. WF-P-02 - Greenfield project plan](#wf-p-02)
- [4. WF-P-03 - Refactor plan with characterization tests and seams](#wf-p-03)
- [5. WF-P-04 - Data migration plan](#wf-p-04)
- [6. WF-P-05 - Third-party integration plan](#wf-p-05)
- [7. WF-P-06 - API design plan](#wf-p-06)
- [8. WF-P-07 - Architecture decision with options and ADR](#wf-p-07)
- [9. WF-P-08 - Slicing a large feature into vertical slices](#wf-p-08)
- [10. WF-P-09 - Planning under uncertainty](#wf-p-09)
- [11. Choosing and combining workflows](#choosing-and-combining)

## 1. How to use these workflows

<a id="how-to-use-these-workflows"></a>

Pick by trigger, not by preference. The table below is the selection row: find the sentence that describes your situation and follow its row. When two rows both apply, run them in the order they appear here, because the earlier workflow usually produces the artifact the later one consumes.

| Workflow | Trigger sentence | Typical effort |
| --- | --- | --- |
| WF-P-01 | "We should really do something about..." with no user or outcome named | Half a day to two days |
| WF-P-02 | "We are starting a new service, tool, or system" | Two to five days |
| WF-P-03 | "This code is hard to change and we must change it" | One to three days |
| WF-P-04 | "This data has to move, merge, or change shape" | One to four days |
| WF-P-05 | "We are depending on something another company runs" | One to three days |
| WF-P-06 | "Other programs will consume our interface" | One to three days |
| WF-P-07 | "Two designs are on the table and the meeting keeps reopening" | Half a day to two days |
| WF-P-08 | "This feature is one ticket and the ticket is lying" | Half a day to one day |
| WF-P-09 | "We cannot plan this because we do not know the answer" | Half a day to one day |

Three conventions hold across all nine workflows. Steps are numbered and each carries a verification line beginning "Verify:", which names the check that proves the step was done; a step whose verification cannot run is a step that was not done, whatever the calendar says. Templates in the deliverables sections are copyable skeletons with instruction fields in parentheses, meant to be pasted and filled, not admired. And every workflow ends with exit criteria as a checklist, because an exit that cannot be checked is an exit that gets argued about at the deadline.

Deviations are recorded, not improvised silently. When a workflow's step does not fit the situation, the plan writes one line: which step was skipped or altered, why, and what compensating check replaces it. This is the same discipline as a rule waiver, and it exists for the same reason: a recorded deviation can be reviewed, a silent one can only be rediscovered. Teams that deviate constantly from a workflow should change the workflow locally through the catalog's change-control process instead of drifting.

The workflows connect to the other layers of the skill as follows: each step cites the rules it applies from `rules/planning-rule-catalog.md`, and each rule cites the law it enforces from `laws/planning-laws.md`. The traceability matrix in the laws volume, Appendix A, is the complete map in the reverse direction. If a workflow step ever seems arbitrary, follow its citations until the force behind it is visible; if no force is visible, the step is a defect, and the change-control process is the fix.

## 2. WF-P-01 - Vague idea to defined problem

<a id="wf-p-01"></a>

| Field | Value |
| --- | --- |
| ID | WF-P-01 |
| Trigger | A request that names a feature, a tool, or a feeling, but no user, barrier, or outcome |
| Effort | Half a day to two days |
| Rules applied | R-PLAN-01 to R-PLAN-08, R-PLAN-16 |
| Laws respected | LAW-P-06, LAW-P-12, LAW-P-14 |

### 2.1 Purpose

This workflow converts a request that cannot yet be planned into one that can, or proves that it should not be planned at all. Its output is a problem brief with a four-part statement, a measurable outcome signal, listed assumptions, and explicit non-goals, which is the artifact every other workflow consumes as input. Running it is also the cheapest error trap in the skill: most wrong projects die here for the cost of a day, while the same projects die later for the cost of a quarter.

The workflow is deliberately short on agreement and long on evidence. Verbal agreement about a vague request feels like progress and is not; written paraphrase, observed behavior, and a captured baseline are progress. The workflow's steps are ordered so that the cheapest checks run first, and the expensive conversations only happen once the artifacts exist to make them concrete.

### 2.2 Preconditions

The workflow needs access to the requester or their written record, because classification and the four-part statement both require evidence about intent and context. It needs read access to the affected system, even if only logs or screenshots, because the inspection step must consult something beyond the request text. It needs no dedicated tooling; the artifacts are documents.

Two situations disqualify the workflow and reroute it. If the request is a precise one-line fix with no design trade-offs, the skill should not activate at all. If the request is a defect with a known reproduction, the defect process handles it, and WF-P-01 returns only if the defect turns out to be a symptom of a gap worth planning.

### 2.3 Decision tree

```text
                        +--------------------------+
                        | Request arrives          |
                        +------------+-------------+
                                     |
              +----------------------+----------------------+
              | Names user, barrier, and observable outcome?  |
              +-------+-----------------------------+--------+
                     | no                           | yes
                     v                              v
        +------------------------+      +------------------------+
        | Restate, list unknowns |      | Existing behavior      |
        | (R-PLAN-01)            |      | already covers it?     |
        +------------+-----------+      +-----+------------+-----+
                     |                        | yes        | no
                     v                        v            v
        +------------------------+   +-----------+  +----------------+
        | Inspect logs and code  |   | Point to  |  | Classify       |
        | before asking anything |   | the way   |  | (R-PLAN-07)    |
        +------------+-----------+   +-----------+  +-------+--------+
                     |                                     |
                     v                                     v
        +------------------------+            +----------------------+
        | Interview past behavior|            | Defect -> reproduce  |
        | (two conversations)    +----------->| Gap -> continue down |
        +------------+-----------+            +----------+-----------+
                     |                                   |
                     v                                   v
        +------------------------+            +----------------------+
        | Four parts (R-PLAN-02) |            | Outcome signal +     |
        | Solution-free check    |            | baseline (R-PLAN-05) |
        | (R-PLAN-04)            |            +----------+-----------+
        +------------+-----------+                       |
                     |                                   v
                     v                        +----------------------+
        +------------------------+            | Assumptions + tests  |
        | Scope and non-goals    |            | (R-PLAN-06)          |
        | (R-PLAN-03)            |            +----------+-----------+
        +------------+-----------+                       |
                     |                                   v
                     +--------------->+----------------------+
                                      | Brief review         |
                                      | proceed / replan     |
                                      +----------------------+
```

### 2.4 Steps

1. **Restate the request in your own words, in writing.** Write a paraphrase that visibly differs from the request text, then list what is still unknown with an owner per unknown. Do not ask clarifying questions yet; write first, because writing is what exposes the interpretation you were about to carry silently.
   **Verify:** the paraphrase is not a copy of the request, and at least three unknowns are listed, each with a person's name (R-PLAN-01).

2. **Inspect what exists before asking anyone anything.** Read the affected code paths, pull the relevant logs, and screenshot the current behavior. Most vague requests dissolve partially here: the behavior exists behind a flag, a config, or an endpoint nobody remembered.
   **Verify:** the inspection notes cite file paths, log excerpts, or screenshots with capture dates (R-PLAN-09, R-PLAN-16).

3. **Ask about past behavior, not preferences.** Two conversations, twenty minutes each, asking what happened last time, what the person did instead, and what the workaround cost. Past behavior is evidence; preferences are proposals.
   **Verify:** the interview notes contain at least three concrete past episodes with dates, not opinions about the future (R-PLAN-16).

4. **Classify the request.** Write one line: defect, workaround request, new capability, refactor, or research question, with the evidence that supports the classification. Misclassification is the most expensive quiet error in planning because it summons the wrong workflow downstream.
   **Verify:** a classification line exists with a citation, such as a log line for a defect or a workaround observation (R-PLAN-07).

5. **Write the four-part problem statement.** Name the user, the situation, the barrier, and the outcome. Keep it under five lines; length here is where solution language smuggles itself in.
   **Verify:** a reviewer can point at each of the four parts without help (R-PLAN-02).

6. **Strip solution language from the statement.** Scan for component names, feature names, vendor names, and implementation verbs. If the statement says how, it has stopped saying what, and the option space has silently closed.
   **Verify:** a scan for solution nouns returns nothing; any hit is rewritten into barrier language (R-PLAN-04).

7. **Name the outcome signal and capture its baseline.** Choose the observable that will show the outcome was reached, and record its current value with the method and date. A signal with no baseline cannot show improvement, only claim it.
   **Verify:** the signal is observable by someone other than the author, and the baseline value, method, and date are recorded (R-PLAN-05, R-PLAN-40).

8. **List assumptions with the cheapest validation for each.** Every load-bearing belief the plan rests on, each with the query, conversation, or probe that would settle it and its price in minutes or hours.
   **Verify:** at least three assumptions are listed, each with a concrete method, and none is validated by the plan's own output (R-PLAN-06).

9. **Draft scope and non-goals.** List what the work will change and, just as carefully, what it will not, with a one-line reason per non-goal. The non-goals are where the next six weeks of scope arguments get settled in advance.
   **Verify:** the non-goals section names at least two concrete extensions with reasons (R-PLAN-03).

10. **Review the brief and decide.** Walk the brief with the requester in fifteen minutes, run the validations for the assumptions that can be settled in the meeting, and end with a verdict: proceed to the next workflow, replan, or stop. Attach the refuting evidence: the observation that would prove the brief wrong.
    **Verify:** the verdict is one sentence, and the refuting evidence names its source and its watcher (R-PLAN-08, R-PLAN-44).

### 2.5 Deliverables and templates

The workflow produces one artifact: the problem brief. The template below is the skeleton; the annotated example in the rule catalog's section 16 shows the same skeleton filled and audited.

```text
PROBLEM BRIEF - (title)
Author: (name)     Date: (date)     Status: (draft / reviewed)

Restatement
  (Paraphrase of the request in your own words, two to four lines.)
  Unknowns:
  1. (unknown)  (owner)
  2. (unknown)  (owner)
  3. (unknown)  (owner)

Problem statement
  (user) during (situation) cannot (barrier), so (cost today);
  they should be able to (outcome), observed as (signal).

Outcome signal
  (metric or observable), currently (baseline value), measured by
  (method); owner of the measurement: (person).

Classification
  (defect / workaround / new capability / refactor / research),
  evidence: (citation).

Assumptions
  1. (belief)  Validate: (cheapest method, priced).
  2. (belief)  Validate: (cheapest method, priced).

Scope
  In: (what changes).
  Out: (extension) (reason); (extension) (reason).

Evidence for current behavior
  (paths, log excerpts, screenshots, each with capture date.)

Refuting evidence
  (observation that would prove this brief wrong), seen at (source),
  watched by (person).

Verdict
  (proceed to which workflow / replan / stop) - (one sentence why).
```

### 2.6 Failure points

The workflow's failures are predictable and worth naming so the review can catch them by shape.

- The restatement paraphrases the words but not the intent; the unknowns list then probes the wrong gaps. The check is asking the requester to correct the paraphrase, not to approve it.
- Inspection is skipped because "the code is too messy to read", which is exactly when it matters most; the plan then designs against a memory of the system.
- Interviews ask about preferences, and the brief inherits the interviewee's pet solution with a problem attached.
- The four-part statement names a department as the user, which hides the situation where the barrier actually operates.
- The outcome signal is defined but never baselined, so the project will later claim victory against a number nobody captured.
- Assumptions are listed without validation methods, which makes the list a confession rather than a test plan.
- Non-goals are omitted "to keep the brief positive", and scope grows silently through every later conversation.
- The review meeting becomes a design workshop; the brief's job is to open the option space, and a design chosen here was chosen without options.
- Classification is skipped, and a workaround request enters the feature pipeline, where it builds the wrong thing durably.
- The verdict is approval by mood; no refuting evidence, no watcher, and the first sign of failure arrives as an escalation.

### 2.7 Exit criteria

- [ ] The brief exists, with every section of the template filled or explicitly marked not applicable with a reason.
- [ ] The restatement passed the requester's correction test, not just their nod.
- [ ] The problem statement has all four parts and survives the solution-noun scan.
- [ ] The outcome signal has a captured baseline with method and date.
- [ ] Every assumption names a validation method cheaper than building.
- [ ] Scope and at least two non-goals with reasons are recorded.
- [ ] Classification is written with evidence.
- [ ] Refuting evidence is named with a source and a watcher.
- [ ] The verdict sentence names the next workflow or ends the effort.
- [ ] A reader who was not in the interviews can restate the problem, the user, and the outcome without help.
## 3. WF-P-02 - Greenfield project plan

<a id="wf-p-02"></a>

| Field | Value |
| --- | --- |
| ID | WF-P-02 |
| Trigger | A new service, tool, or system is starting, and nothing yet constrains its shape |
| Effort | Two to five days |
| Rules applied | R-PLAN-09, R-PLAN-17 to R-PLAN-26, R-PLAN-31, R-PLAN-37, R-PLAN-45, R-PLAN-53 |
| Laws respected | LAW-P-01, LAW-P-02, LAW-P-09, LAW-P-11, LAW-P-13, LAW-P-15 |

### 3.1 Purpose

Greenfield planning is where ambition does its most expensive damage, because nothing yet exists to argue back. The workflow exists to install the arguments: ranked quality attributes, at least two viable options including the smallest, owned boundaries, designed failure modes, a walking skeleton, and a slice plan ordered by risk. Its output is a project plan that a newcomer could execute, and its hidden output is the set of decision records that will stop the design from being relitigated every time the team changes shape.

The workflow takes days, not weeks, and its length is mostly in the option comparison and the failure-mode design, which are exactly the parts teams skip when they skip planning. A greenfield plan that takes one day has usually skipped those parts; a plan that takes three weeks has usually slipped into designing features instead of structure, which is a different failure and a signal to stop.

### 3.2 Preconditions

The problem brief from WF-P-01 must exist, or the request must already be precise enough that its four-part statement can be written in minutes. The team or person who will build the system must be identified at least in size, because the communication map and the smallest-sufficient choice both depend on how many hands will hold the design. Access to the platform the system will run on is needed, since deployment mechanics constrain the option space more than most early designs expect.

Two warnings apply. First, a greenfield plan written before the problem brief exists is a solution looking for a problem, and the workflow refuses it. Second, a team that has already bought infrastructure for the new system has made architecture decisions by procurement, and the workflow records those as adopted decisions rather than pretending the option space is still open.

### 3.3 Decision tree

```text
                     +------------------------------+
                     | Problem brief exists?        |
                     +------+----------------+------+
                       yes  |                |  no
                            v                v
                  +------------------+   +----------------+
                  | Rank quality     |   | Run WF-P-01    |
                  | attributes       |   | first          |
                  | (R-PLAN-18)      |   +----------------+
                  +--------+---------+
                           |
                           v
                  +------------------+
                  | Map the team and |
                  | conversations    |
                  | (R-PLAN-24)      |
                  +--------+---------+
                           |
                           v
                  +------------------+      +------------------+
                  | Draw options:    | no   | Draw the smallest |
                  | 2+ viable, one   |----->| sufficient one    |
                  | smallest (17)    |      | and compare       |
                  +--------+---------+      +--------+---------+
                           |                          |
                           v                          |
                  +------------------+                |
                  | Boundaries,      |                |
                  | contracts, owners|                |
                  | (R-PLAN-22/23)   |                |
                  +--------+---------+                |
                           |                          |
                           v                          |
                  +------------------+                |
                  | Failure modes    |                |
                  | (R-PLAN-21)      |                |
                  +--------+---------+                |
                           |                          |
                           v                          v
                  +---------------------------------------------+
                  | Choose smallest sufficient (R-PLAN-20)      |
                  | grade reversibility (R-PLAN-25)             |
                  +----------------------+----------------------+
                                         |
                                         v
                  +------------------+   +------------------+
                  | Walking skeleton |-->| Vertical slices, |
                  | slice (R-PLAN-31)|   | risk-first order |
                  +------------------+   | (R-PLAN-27/30)   |
                                         +--------+---------+
                                                  |
                                                  v
                                         +------------------+
                                         | Verifications,   |
                                         | risks, ADRs      |
                                         +------------------+
```

### 3.4 Steps

1. **Confirm the problem brief and restate it inside the plan.** The greenfield plan opens with the four-part statement restated, so the design cannot drift from the problem it serves.
   **Verify:** the brief's outcome signal appears in the plan verbatim, and every option in the plan names which part of the barrier it removes (R-PLAN-02).

2. **Rank the quality attributes.** List performance, security, maintainability, operability, cost, and accessibility as they apply, and rank them. The ranking is the option comparison's scoreboard, and everything later in this workflow defers to it.
   **Verify:** the ranking exists with a one-line justification per ordering choice, and constraints imposed externally are marked as such (R-PLAN-18).

3. **Map the team and its conversations.** Draw who will build and own what, and where the standing conversations will be. This is Conway's law made deliberate: the architecture must be expressible by the people holding it.
   **Verify:** the map exists on one page, and every component in the target design has a named owner or a hiring plan (R-PLAN-24, R-PLAN-23).

4. **Draw at least two viable options, one of them the smallest.** Sketch each to the level of boundaries and data flow, not classes. The smallest option is drawn with the same seriousness as the ambitious one; straw men are prohibited.
   **Verify:** two option sketches exist, the smallest is genuinely viable against the ranked attributes, and neither is a placeholder (R-PLAN-17).

5. **Compare the options against the ranking and name the trade-offs.** Each option states what it gives up, who pays, and the condition under which the trade becomes unacceptable. The comparison is written, because the debate is the deliverable.
   **Verify:** every option carries at least one trade-off with payer and unacceptable-condition clause (R-PLAN-19).

6. **Choose and grade reversibility.** Pick the smallest structure that satisfies the ranked attributes, grade the choice one-way or two-way, and record what future change would justify growing to the larger option.
   **Verify:** the choice names the smaller option or justifies the deviation with an attribute the smaller cannot satisfy; the growth trigger is written (R-PLAN-20, R-PLAN-25, R-PLAN-26).

7. **Define boundaries and the data that crosses them.** For each component boundary: producer, consumer, payload, format, and versioning expectation. Boundaries without contracts are proposals, and the plan does not ship proposals.
   **Verify:** each boundary has all five contract fields filled (R-PLAN-22).

8. **Design the failure modes.** Dependency down, malformed input, volume spike, operator error: for each, the system's behavior, the user-visible result, and the recovery path. This step is where operability is won or lost.
   **Verify:** the failure section covers all four classes and each mode names behavior, result, and recovery (R-PLAN-21).

9. **Cut the walking skeleton as slice one.** One request traversing every real seam, real storage, real configuration, real deployment. The skeleton proves the seams while moving them is cheap.
   **Verify:** slice one traverses every named seam in the chosen design and deploys to a real environment (R-PLAN-31).

10. **Slice the rest vertically and order by risk.** Each slice crosses the stack and demonstrates an outcome, sized one to two days, ordered so the riskiest seams integrate first.
    **Verify:** the slice table shows per-slice outcomes, sizes, and an order justified against the risk register (R-PLAN-27, R-PLAN-28, R-PLAN-30, R-PLAN-48).

11. **State the verification per slice before anything starts.** Verification method, environment, and rerunnable commands, written into the slice rows.
    **Verify:** every slice row carries a verification with a copyable command (R-PLAN-37, R-PLAN-43).

12. **Open the risk register and write the ADRs.** Every material risk gets an owner and a cheapest experiment; every consequential decision gets a record with options, consequences, owner, and review date.
    **Verify:** the risk register names persons, and each ADR has two options and a review date (R-PLAN-45, R-PLAN-46, R-PLAN-53, R-PLAN-57).

### 3.5 Deliverables and templates

The workflow produces the project plan and the ADR set. The plan template below fits one page plus the slice table.

```text
PROJECT PLAN - (system name)
Author: (name)     Date: (date)     Owner: (team or person)

Problem
  (four-part statement, restated from the brief)

Ranked attributes
  1. (attribute) - (why ranked here)
  2. (attribute) - (why ranked here)
  3. (attribute) - (why ranked here)

Team map
  (who builds and owns what; standing conversations per boundary)

Options
  A. (smallest sufficient option): boundaries, data flow, trade-offs,
     unacceptable-when clause
  B. (larger option): boundaries, data flow, trade-offs,
     unacceptable-when clause

Decision
  Chosen: (option), because (attribute-based reason).
  Growth trigger: (future change that justifies the larger option).
  Reversibility: (one-way / two-way) - (why).

Boundaries
  (boundary): producer (x), consumer (y), payload (z), format (v),
  versioning (rule), owners (both sides)

Failure modes
  (mode): behavior (x), user sees (y), recovery (z)

Slice table
  | # | Slice outcome | Size | Verification + command | Risk order reason |

Risks
  (risk): owner (person), cheapest experiment (x), trigger (y)

Review date
  (date when the plan and its ADRs are re-examined)
```

### 3.6 Failure points

- The attribute ranking is skipped and the option debate becomes a contest of emphasis that ends in seniority.
- The smallest option is drawn as a joke to make the ambitious one look considered; auditors check for a straw man by asking what the smallest would cost to build.
- The team map is omitted because "we will figure out ownership later"; the architecture then drifts toward whoever shouts, which is Conway's law without the deliberation.
- Failure modes are written as "we will handle errors properly", and the first dependency outage designs the system in production instead.
- The walking skeleton is postponed to "after the real work", and the seams are first exercised when they are most expensive to move.
- Slices are cut by layer because it matches the hiring plan, and integration arrives as a big bang at the end.
- The growth trigger for the larger option is "eventually", which is how the queue, the admin UI, and the second database arrive before the first user.
- ADRs are skipped because the decision was obvious; the relitigation begins the day the deciding engineer changes teams.

### 3.7 Exit criteria

- [ ] The plan opens with the brief's four-part statement, unchanged in meaning.
- [ ] Ranked attributes exist with justifications and the options are scored against them.
- [ ] Two viable options including the smallest were compared in writing.
- [ ] The chosen option is the smallest sufficient one, or the deviation names the attribute that forced it.
- [ ] Every boundary has a five-field contract and owners on both sides.
- [ ] All four failure-mode classes are designed with behavior and recovery.
- [ ] Slice one is a walking skeleton over real seams in a real environment.
- [ ] Every slice has an outcome, a size, and a rerunnable verification.
- [ ] The risk register names persons and cheapest experiments.
- [ ] Every consequential decision has an ADR with options, consequences, and a review date.
- [ ] A newcomer could start slice two using only the plan documents.

## 4. WF-P-03 - Refactor plan with characterization tests and seams

<a id="wf-p-03"></a>

| Field | Value |
| --- | --- |
| ID | WF-P-03 |
| Trigger | Code that is hard to change must change, and its current behavior must survive |
| Effort | One to three days |
| Rules applied | R-PLAN-09, R-PLAN-10, R-PLAN-13, R-PLAN-14, R-PLAN-27, R-PLAN-28, R-PLAN-30, R-PLAN-36, R-PLAN-37 |
| Laws respected | LAW-P-08, LAW-P-13, LAW-P-04, LAW-P-05 |

### 4.1 Purpose

Refactoring fails in two characteristic ways: behavior changes silently because nothing pinned it, or the refactor stalls because the code was never made testable. This workflow installs the two missing instruments before any structural work starts: characterization tests that pin current behavior as observed, and seams that let behavior be varied without editing the code in place. The output is a slice plan in which every slice is small, behavior-preserving unless stated, and verifiable by tests that existed before the slice.

The workflow's discipline is Chesterton's fence made procedural: odd code is inventoried with its reason before it is removed, and the inventory is what separates a refactor from an act of vandalism with good intentions. The workflow also protects the business: refactors that cannot show green tests per slice do not merge, so the mainline stays releasable throughout.

### 4.2 Preconditions

The refactoring target must be identified precisely: modules, entry points, and the behavior that must not change. A defect baseline is needed (R-PLAN-10): the test suite's current state, recorded. The team needs the ability to run the system's tests locally and in the named environment, because characterization tests are written and run before any structural change. If no tests exist at all, the workflow's first slice is the characterization slice, and the plan says so.

Two disqualifiers reroute the workflow. If the behavior itself should change, this is a feature or a redesign, and WF-P-02 or WF-P-08 fits better; refactoring plans that smuggle behavior changes mix two risk profiles into one slice plan. If the pain is actually ownership or knowledge, not structure, the honest fix is documentation or pairing, and a refactor would be expensive theater.

### 4.3 Decision tree

```text
                      +---------------------------+
                      | Pain and target named     |
                      +-------------+-------------+
                                    |
                 +------------------+------------------+
                 | Should behavior change too?         |
                 +-----+------------------------+------+
                 yes   |                        |  no
                       v                        v
             +----------------+    +---------------------------+
             | WF-P-02 /      |    | Record test baseline      |
             | WF-P-08 first  |    | (R-PLAN-10)               |
             +----------------+    +-------------+-------------+
                                                 |
                                                 v
                                   +---------------------------+
                                   | Inventory odd code        |
                                   | with reasons (fence items)|
                                   +-------------+-------------+
                                                 |
                                                 v
                                   +---------------------------+
                                   | Characterization tests    |
                                   | pin current behavior      |
                                   +------+-------------+------+
                                          |             |
                              seams exist |             | no seams
                                          v             v
                              +----------------+  +----------------+
                              | Cut slices:    |  | Create seams   |
                              | extract, move, |  | first (extract |
                              | rename, delete |  | module, adapter)|
                              +-------+--------+  +-------+--------+
                                      |                   |
                                      v                   v
                              +------------------------------------+
                              | Order slices: highest churn first  |
                              | Each slice: tests green or nothing |
                              +-------------------+----------------+
                                                  |
                                                  v
                                       +---------------------+
                                       | Old path deletion + |
                                       | ADR + docs          |
                                       +---------------------+
```

### 4.4 Steps

1. **Name the pain and the invariant.** Write what is hard to change and what must not change: the behaviors, the contracts, the data consumers. The invariant is the refactor's contract with the business.
   **Verify:** the plan states the invariant as observable behavior, and every later slice cites it (R-PLAN-02 adapted, R-PLAN-38).

2. **Record the test baseline.** Run the suite, record command, counts, failures, runtime, environment. Known failures are ticketed, not absorbed.
   **Verify:** the baseline has command, counts, date, and environment, and known failures have tickets (R-PLAN-10).

3. **Inventory the odd code with reasons.** List every strange construct the refactor will touch, and for each, trace who depends on it and why it exists. Some oddities are load-bearing; the inventory is where they are found while they are still cheap to respect.
   **Verify:** every odd construct in the target area appears in the inventory with a dependency note or a reason it is safe (R-PLAN-09, R-PLAN-13, R-PLAN-14).

4. **Write characterization tests over current behavior.** Tests that assert what the system does now, including the oddities the inventory kept. They pass before any change and stay passing through every slice.
   **Verify:** characterization tests run green on the untouched baseline, and they cover each behavior named in the invariant (R-PLAN-37, R-PLAN-42).

5. **Find or cut the seams.** Identify where behavior can be varied without editing code in place: injected dependencies, configuration boundaries, interfaces behind which two implementations fit. Where no seam exists, the first structural slice creates one.
   **Verify:** each planned change names the seam it uses, and at least one seam exists before the first structural slice (R-PLAN-37).

6. **Choose the strategy per seam.** Extract module, introduce adapter, strangler-fig replacement, or rename-and-move. The strategy list is short on purpose; exotic strategies carry coordination costs the plan must name if used.
   **Verify:** each slice names its strategy and the seam it operates through (R-PLAN-27).

7. **Cut behavior-preserving slices.** Each slice is one to two days, changes structure only, and ends with the characterization tests green. Behavior changes are separate slices, explicitly marked, with their own verification.
   **Verify:** every slice's done-clause says "characterization tests green plus (new structural property)" (R-PLAN-27, R-PLAN-28, R-PLAN-34).

8. **Order slices by churn and risk.** The code touched most often goes first, because paydown there compounds; risky seams are exercised early per the integration-first rule.
   **Verify:** the order cites churn data or named risks, not convenience (R-PLAN-30, R-PLAN-48).

9. **Verify each slice against the invariant, not just the suite.** Beyond green tests: no new behavior in production logs, no contract drift in the diff, no consumer changes needed.
   **Verify:** each merged slice's review references the invariant check, and any behavior diff is explained or reverted (R-PLAN-36, R-PLAN-42).

10. **Finish by deleting the old path and recording the decision.** The strangler's last slice removes the replaced code; the ADR records what changed structurally and why, linked from the module.
    **Verify:** the old path is deleted in a named slice, and the ADR exists with a link from the code (R-PLAN-53, R-PLAN-55).

### 4.5 Deliverables and templates

The workflow produces the refactor plan and the characterization test list. Templates:

```text
REFACTOR PLAN - (target)
Author: (name)     Date: (date)     Baseline: (date + counts)

Pain
  (what is hard to change, in one sentence)
Invariant
  (behaviors that must not change, as observable claims)

Fence inventory
  (odd construct): depends on (who), reason it exists (x),
  disposition: (preserve / remove in slice N / document)

Seams
  (seam): where (file/entry), type (injection/config/interface),
  created by (slice or already exists)

Slice table
  | # | Structural change | Strategy | Characterization check | Size |

Order rationale
  (churn or risk citation per ordering choice)

Exit
  Old path deleted in slice (N); ADR (ID) linked from (module).
```

```text
CHARACTERIZATION TEST ENTRY
Behavior pinned: (observable behavior, including oddities)
Test: (file and test name)
Runs: (command)
Notes: (what looks wrong but is depended upon)
```

### 4.6 Failure points

- Characterization tests are skipped because "the suite covers it"; the suite covers what should happen, not what does, and the gap is where silent behavior change lives.
- The fence inventory is skipped, and a "weird" cache invalidation hack that three jobs depend on is cleaned up with enthusiasm.
- Seams are never cut, so every slice edits in place and every merge is a coin toss.
- Slices leak behavior changes: a rename that also fixes a bug mixes risk profiles and makes the invariant check ambiguous.
- The refactor grows a second agenda, usually performance; performance work has different baselines and belongs in its own plan (R-PLAN-40).
- The old path is never deleted, and the codebase now carries both implementations with nobody sure which is real.
- Ordering follows convenience instead of churn, and the payoff lands in code that was about to be deleted anyway.

### 4.7 Exit criteria

- [ ] Baseline recorded with command, counts, date, environment.
- [ ] Fence inventory covers every odd construct in the target, each with a disposition.
- [ ] Characterization tests exist, run green before slice one, and cover the invariant.
- [ ] Every slice is one to two days, behavior-preserving unless marked, and merges only with green tests.
- [ ] Every structural change operates through a named seam.
- [ ] Slice order cites churn or risk data.
- [ ] The old path is deleted in a named slice, not left as a monument.
- [ ] The ADR exists and is linked from the refactored module.
- [ ] The invariant behaviors are verified in the named environment after the final slice.
## 5. WF-P-04 - Data migration plan

<a id="wf-p-04"></a>

| Field | Value |
| --- | --- |
| ID | WF-P-04 |
| Trigger | Data must move, merge, or change shape while the system keeps running |
| Effort | One to four days of planning |
| Rules applied | R-PLAN-12, R-PLAN-21, R-PLAN-25, R-PLAN-27, R-PLAN-33, R-PLAN-37, R-PLAN-40, R-PLAN-43, R-PLAN-49 |
| Laws respected | LAW-P-11, LAW-P-04, LAW-P-14, LAW-P-08 |

### 5.1 Purpose

Data migration is the planning category with the least forgiveness: a botched deploy is reverted, a botched migration is permanent. The workflow exists to make the migration reversible by construction, through the expand-contract shape, rehearsals on production-sized data, gates with timed rollbacks, and verification queries that prove equivalence rather than assume it. Its output is a migration plan where every irreversible step is gated, rehearsed, and rollback-tested before the production window is booked.

The workflow also protects the consumers of the old shape, which are the migrants' forgotten stakeholders: readers, reports, integrations, and the analytics job nobody remembered until it broke. The inventory of consumers is where most migration surprises live, and it is step one here, not step five.

### 5.2 Preconditions

Both schemas must be inspectable: source and target, with their constraints, indexes, and sizes. The consumers of the old shape must be enumerable, which usually means a dependency search plus a report and dashboard inventory. The environment must provide a production-sized snapshot for rehearsal; a migration planned without one is a migration rehearsed on fiction. The team needs a maintenance window or an online-migration tool, and the plan names which.

One disqualifier: if the data volume is small enough that the whole migration runs in a single transaction inside one deploy, the plan shrinks to a change list and the workflow applies proportionally, per the catalog's scale-down rule.

### 5.3 Decision tree

```text
                    +------------------------------+
                    | Consumers of old shape named |
                    +------+---------------+-------+
                         yes|               |no -> find them first
                           v
              +------------------------+
              | Can reads and writes   |
              | run on both shapes     |
              | during transition?     |
              +----+--------------+----+
                yes|              |no
                   v              v
        +----------------+   +---------------------------+
        | Expand-contract|   | Stop-and-copy with window |
        | (default)      |   | (named cost, approval)    |
        +-------+--------+   +-------------+-------------+
                |                          |
                v                          v
        +----------------------------------------+
        | Volume and downtime budget             |
        | backfill in batches / all at once      |
        +-------------------+--------------------+
                            |
                            v
        +----------------------------------------+
        | Rehearse on production-sized snapshot  |
        | measure: duration, lock impact, drift  |
        +-------------------+--------------------+
                            |
                reversible? |----------------+
                yes         |                | no
                            v                v
                +---------------+   +---------------------------+
                | Cutover with  |   | Gates: timed rollback,    |
                | runbook       |   | approval, dry-run output  |
                +-------+-------+   +-------------+-------------+
                        |                         |
                        v                         v
        +--------------------------------------------+
        | Verify equivalence: counts, checksums, spot|
        | queries; then contract removal in a later  |
        | slice; ADR records the mapping decisions   |
        +--------------------------------------------+
```

### 5.4 Steps

1. **Inventory the consumers of the old shape.** Every reader, writer, report, dashboard, export, and external integration that touches the old fields or tables, found by search and by asking the analytics and support teams.
   **Verify:** the consumer list names each consumer with its access path, and the search commands used are recorded (R-PLAN-12).

2. **Write the mapping contract.** For every field moved: old location, new location, transformation, null and default handling, and the failures of the transformation. Ambiguity here is where silent data loss is born.
   **Verify:** every migrated field has a mapping row with null handling stated, and no row says "same data" without a type and constraint check (R-PLAN-22).

3. **Grade the migration's reversibility and choose the shape.** Expand-contract if reads and writes can run on both shapes; stop-and-copy with an approved window otherwise. The grade decides the gate depth later.
   **Verify:** the shape choice is recorded with the reason, and the one-way doors in it are listed (R-PLAN-25, R-PLAN-26).

4. **Design the expansion phase.** New columns or tables added, dual writes enabled behind a flag or in the write path, reads still on the old shape. No reads move yet; the expansion is invisible to consumers.
   **Verify:** the expansion slice's verification shows dual writes producing equivalent rows, with a comparison query (R-PLAN-33, R-PLAN-37).

5. **Plan the backfill in batches.** Batch size, order, throughput target, and the observable that shows progress. The backfill is the longest phase and the one that teaches the real rate limits.
   **Verify:** batch parameters are named, and a dry-run on a snapshot measured the real batch rate (R-PLAN-43).

6. **Rehearse on a production-sized snapshot.** Run the whole migration path against the snapshot: expansion, backfill, cutover, rollback. Measure duration, lock impact, and drift between dual writes.
   **Verify:** the rehearsal report exists with the four measurements, and every deviation from plan is either fixed or gated (R-PLAN-49).

7. **Build the runbook and time the rollback.** Step-by-step cutover with checkpoints, and a rollback procedure rehearsed to a measured duration. A rollback that has never run is a story, not a plan.
   **Verify:** the runbook has checkpoints and the rollback rehearsal's duration is written next to the window plan (R-PLAN-49).

8. **Cut over behind checks.** Move reads to the new shape when equivalence is proven, with the verification queries running in the window and a checkpoint at each consumer group.
   **Verify:** the cutover slice lists the equivalence queries and their thresholds, and the checkpoint order follows the consumer list (R-PLAN-37, R-PLAN-38).

9. **Verify equivalence after the cut.** Row counts by segment, checksums on sample ranges, spot queries on records chosen by the consumers, and a monitoring period with named watchers.
   **Verify:** counts, checksums, and spot queries all recorded with results, and the monitoring period has an owner (R-PLAN-40, R-PLAN-44).

10. **Contract removal in a later slice.** Stop dual writes, drop old columns or tables, remove the flag. This happens only after the monitoring period closes, and it is its own slice with its own gate.
    **Verify:** the removal slice is scheduled after the monitoring period, and its gate lists the proof required (R-PLAN-49, R-PLAN-33).

11. **Record the decisions.** The mapping choices, the shape choice, and the removal conditions go into an ADR linked from both schema definitions.
    **Verify:** the ADR exists with the mapping table referenced (R-PLAN-53, R-PLAN-55).

### 5.5 Deliverables and templates

The workflow produces the migration plan, the runbook, and the verification pack. Templates:

```text
MIGRATION PLAN - (source to target)
Author: (name)     Date: (date)     Reversibility: (grade + why)

Consumer inventory
  (consumer): access path (x), owner (y), cutover checkpoint (N)

Mapping contract
  | Old field | New field | Transform | Null/default | Failure behavior |

Shape and phases
  Shape: (expand-contract / stop-and-copy), reason: (x)
  Phase 1 expansion: (what, behind what flag)
  Phase 2 backfill: (batch size, order, target rate)
  Phase 3 cutover: (read move order per consumer)
  Phase 4 contract removal: (conditions)

Rehearsal results
  Duration: (x)  Lock impact: (x)  Drift: (x)  Rollback duration: (x)

Runbook
  Step (n): action, expected observable, checkpoint, abort condition
```

```text
EQUIVALENCE QUERY ENTRY
Segment: (table or filter)
Count check: (query)  Threshold: (delta allowed)
Checksum: (query over sample range)
Spot checks: (n records chosen by (consumer), query attached)
```

### 5.6 Failure points

- The consumer inventory misses the analytics job that reads the old column directly, and it starts producing zeros three weeks after the cut.
- The mapping contract handles happy-path rows only; nulls, legacy formats, and constraint violations surface mid-backfill and stall the batch.
- Dual-write drift is assumed zero because "both paths write the same thing"; the rehearsal measures it and finds the retry path double-writes.
- The backfill rate is guessed, the window is booked, and the batch is a quarter done at window close.
- Rollback is written but never rehearsed; its real duration is four times the estimate, discovered during the incident.
- Equivalence is checked by counts alone, which cannot see transposed values inside equal sums.
- Contract removal happens "while we are in there", and the old column the quarterly report still reads disappears with it.
- The monitoring period is skipped, and the migration's real failures arrive as ticket mysteries rather than alerts.

### 5.7 Exit criteria

- [ ] Every consumer of the old shape is named with access path and owner.
- [ ] The mapping contract covers every field with null and failure handling.
- [ ] Reversibility is graded and the shape choice recorded with reasons.
- [ ] A production-sized rehearsal ran, with duration, locks, drift, and rollback measured.
- [ ] The runbook has checkpoints, abort conditions, and a timed rollback.
- [ ] Equivalence verification includes counts, checksums, and consumer-chosen spot checks.
- [ ] Contract removal is a separate, gated, later slice.
- [ ] The ADR records the mapping and shape decisions and is linked from both schemas.
- [ ] The monitoring period has a named watcher and an end date.

## 6. WF-P-05 - Third-party integration plan

<a id="wf-p-05"></a>

| Field | Value |
| --- | --- |
| ID | WF-P-05 |
| Trigger | The system must depend on a service another company runs and controls |
| Effort | One to three days of planning |
| Rules applied | R-PLAN-12, R-PLAN-17, R-PLAN-21, R-PLAN-25, R-PLAN-37, R-PLAN-42, R-PLAN-45, R-PLAN-46, R-PLAN-48 |
| Laws respected | LAW-P-04, LAW-P-11, LAW-P-12, LAW-P-14 |

### 6.1 Purpose

A third-party dependency changes the system's failure profile: outages, rate limits, contract changes, and billing surprises now arrive from outside the team's control. The workflow exists to buy knowledge before dependence: probe the vendor's real behavior with a sandbox spike, design an anti-corruption layer so the vendor's shapes do not leak into the codebase, design failure modes as first-class behavior, and rehearse the vendor incident before it happens in production. Its output is an integration plan whose assumptions are measured and whose failure behavior is designed.

The workflow's honest center is Hyrum's law applied to vendors: documented behavior is the optimistic subset of real behavior, and the difference is discoverable only by observation. Planning that trusts documentation alone is planning the vendor the marketing site describes, not the vendor production traffic meets.

### 6.2 Preconditions

The job the vendor does must be stated in outcome terms from the problem brief. Sandbox or trial credentials must exist, because the spike needs real responses; a spike against mocked responses measures the mock. The failure budget must be known: how much latency or unavailability the system tolerates while the vendor is degraded. Access to the vendor's status page, changelog, and support channel is needed for the risk register.

One reroute: if the vendor is actually an internal team's service, WF-P-05 still applies, but the communication-map rules from R-PLAN-24 tighten, because the vendor is a team you can actually talk to, and the contract can be negotiated rather than accepted.

### 6.3 Decision tree

```text
                     +---------------------------+
                     | Job the vendor does,      |
                     | stated as an outcome      |
                     +-------------+-------------+
                                   |
                                   v
                     +---------------------------+
                     | Sandbox spike with real   |
                     | credentials (timeboxed)   |
                     +------+-------------+------+
                            |             |
             meets needs    |             | does not
                            v             v
              +-----------------+   +------------------------+
              | List failure    |   | Evaluate alternatives  |
              | modes: limits,  |   | (second vendor, in-    |
              | outage, auth,   |   | house, partial build)  |
              | billing, shape  |   +------------------------+
              +--------+--------+
                       |
                       v
              +-----------------+     +------------------------+
              | Anti-corruption |     | Failure behavior:      |
              | layer designed  +-----> timeouts, retries,     |
              | (vendor shapes  |     | circuit breaker, queue |
              | stop here)      |     +-----------+------------+
              +--------+--------+                 |
                       |                          v
                       v              +------------------------+
              +-----------------+     | Contract tests against |
              | Secrets, auth,  |     | recorded responses +   |
              | key rotation    |     | incident drill         |
              +--------+--------+     +-----------+------------+
                       |                          |
                       v                          v
              +--------------------------------------------+
              | Integration first in slice order; risk     |
              | register carries vendor unknowns; ADR      |
              | records vendor choice and exit cost        |
              +--------------------------------------------+
```

### 6.4 Steps

1. **State the job the vendor does and the failure budget.** One paragraph: what the integration achieves for users, and how much degradation the system tolerates while the vendor is slow or down.
   **Verify:** the failure budget is a number or a stated behavior, agreed with whoever owns the user experience (R-PLAN-02).

2. **Run a sandbox spike with real credentials, timeboxed.** Probe the real endpoints: latency at target volume, rate limit behavior when approached, error formats, pagination quirks, and webhooks if any.
   **Verify:** the spike has a timebox and kill criteria, and its note records measured numbers, not impressions (R-PLAN-46, R-PLAN-47).

3. **List the failure modes the vendor introduces.** Rate limits, outages, auth expiry, latency spikes, contract changes, billing ceilings, deprecations. Each with how the system would detect it.
   **Verify:** the list covers all seven classes and each has a detection signal (R-PLAN-21, R-PLAN-42).

4. **Design the anti-corruption layer.** The adapter that translates vendor shapes into the codebase's own concepts, so vendor vocabularies, ID formats, and errors stop at one module.
   **Verify:** the design shows vendor types appearing only inside the adapter module, and the codebase-side interface is stated (R-PLAN-22).

5. **Design failure behavior per mode.** Timeouts, retry with backoff and jitter, circuit breaker thresholds, queued fallbacks, and the user-visible result in each mode. This is the step that turns the failure budget into behavior.
   **Verify:** each failure mode has designed behavior matching the failure budget, and the user-visible result is named (R-PLAN-21).

6. **Design secrets and key handling.** Where credentials live, how rotation happens, what an expired key looks like in logs, and who is paged.
   **Verify:** rotation is a rehearsed procedure, not a paragraph (R-PLAN-49).

7. **Plan contract tests against recorded responses.** Capture real sandbox responses as fixtures, test the adapter against them, and add a nightly probe against the sandbox to catch drift.
   **Verify:** the fixture set covers the failure modes' response shapes, not only successes (R-PLAN-37, R-PLAN-42).

8. **Integrate the vendor first in the slice order.** The vendor integration, or a skeleton of it, is slice one or two, because it is the plan's largest unknown.
   **Verify:** the slice table shows the vendor seam integrated in the first third (R-PLAN-48).

9. **Rehearse the vendor incident.** A drill: revoke credentials or point the adapter at a failure fixture, and walk the designed behavior end to end in staging, observing alerts and user-visible results.
   **Verify:** the drill report matches the designed behavior or produces fixes (R-PLAN-42, R-PLAN-49).

10. **Fill the risk register with vendor unknowns.** Volume ceilings, contract stability, support responsiveness, and exit cost, each with an owner and a cheapest experiment.
    **Verify:** each unknown has an owner and an experiment, and the exit cost is stated (R-PLAN-45, R-PLAN-46).

11. **Record the vendor decision.** The ADR states the vendor choice, the alternatives including building it, the anti-corruption boundary, and the review date tied to contract renewal.
    **Verify:** the ADR names the alternatives and the exit cost, and links from the adapter module (R-PLAN-53, R-PLAN-55).

### 6.5 Deliverables and templates

The workflow produces the integration plan and the drill report. Templates:

```text
INTEGRATION PLAN - (vendor and job)
Author: (name)     Date: (date)     Failure budget: (x)

Spike results
  Latency at volume: (x)   Rate limit observed: (x)
  Error format: (x)        Pagination quirk: (x)
  Docs vs reality deltas: (list)

Failure modes
  (mode): detection signal (x), designed behavior (y),
  user sees (z), matches budget: (yes/no + note)

Anti-corruption layer
  Adapter module: (path)   Codebase-side interface: (signature)
  Vendor types allowed inside: (scope)

Contract tests
  Fixtures: (paths)   Nightly probe: (job)   Drift alert: (where)

Slice order
  Vendor seam at slice (N), because (risk order reason)

Risk register
  (unknown): owner (person), experiment (x), exit cost (y)

ADR
  Alternatives considered: (vendor B, in-house), review date (renewal)
```

### 6.6 Failure points

- Documentation is trusted where the spike would have found the real rate limit, and the discovery arrives as a production 429 storm.
- Vendor shapes leak past the adapter into domain code, and the vendor's next version change becomes a codebase-wide refactor.
- Retry logic is written without jitter or a ceiling, and the integration turns the vendor's outage into the system's outage at scale.
- Contract tests cover only success responses, so error-shape drift passes the suite and breaks error handling silently.
- Secrets rotation is undocumented, and the first expiry is an incident with no runbook.
- The failure budget is never agreed, so every failure-behavior choice is re-argued in review.
- The vendor incident drill is skipped as theater, and the real incident walks the untested path at 3 am.
- Exit cost is never stated, and the renewal negotiation happens with the vendor holding the leverage the team created.

### 6.7 Exit criteria

- [ ] The job and the failure budget are stated and agreed.
- [ ] A timeboxed spike measured latency, limits, and error formats with recorded numbers.
- [ ] All seven failure-mode classes are listed with detection signals.
- [ ] The anti-corruption layer is designed and vendor types are confined to it.
- [ ] Every failure mode has designed behavior matching the budget.
- [ ] Credential rotation is rehearsed with a runbook.
- [ ] Contract tests cover failure responses and a nightly probe guards drift.
- [ ] The vendor seam is integrated in the first third of the slices.
- [ ] The incident drill ran in staging and its report is recorded.
- [ ] The ADR records the choice, alternatives, exit cost, and review date.
## 7. WF-P-06 - API design plan

<a id="wf-p-06"></a>

| Field | Value |
| --- | --- |
| ID | WF-P-06 |
| Trigger | Other programs will consume the team's interface, and the contract will outlive the code |
| Effort | One to three days of planning |
| Rules applied | R-PLAN-18, R-PLAN-22, R-PLAN-25, R-PLAN-33, R-PLAN-37, R-PLAN-38, R-PLAN-42, R-PLAN-53 |
| Laws respected | LAW-P-04, LAW-P-11, LAW-P-14, LAW-P-15 |

### 7.1 Purpose

A public interface is a promise written in a format the code cannot renegotiate alone: consumers depend on observable behavior, per Hyrum's law, and every observable quirk becomes a compatibility obligation the day it ships. The workflow exists so the promise is written deliberately: versioning policy, pagination, error contract, idempotency, auth, and examples, decided as a set before the first consumer forms a habit around a quirk. Its output is an API design plan plus the ADR that records the contract decisions, and its deeper output is the deprecation machinery that keeps the API changeable in five years.

The workflow treats the error contract and idempotency as first-class design objects rather than afterthoughts, because those are the two areas where client behavior is most fragile and where retroactive fixes break consumers most loudly.

### 7.2 Preconditions

The consumers and their jobs must be named, at least in segment form, because pagination and versioning choices depend on access patterns. If the API wraps an existing capability, the capability's real behavior must be inspectable, since the API inherits its failure modes. The team needs an example consumer or a mock consumer to run the draft against; an API designed with no consumer in the room is designed for its author.

One reroute: if the interface is internal to one deployable with no external consumers, the workflow shrinks to the error contract and idempotency steps, and the versioning policy reduces to a note, recorded per the scale-down rule.

### 7.3 Decision tree

```text
                    +-----------------------------+
                    | Consumers and jobs named    |
                    +------+---------------+------+
                         yes|               |no -> WF-P-01 first
                           v
              +------------------------+
              | Access pattern: does   |
              | the client need random |
              | page access or scans?  |
              +----+--------------+----+
                yes|              |no
                   v              v
        +----------------+   +----------------+
        | Offset + total |   | Cursor, opaque |
        | (ordering use) |   | page tokens    |
        +-------+--------+   +-------+--------+
                |                    |
                v                    v
        +----------------------------------------+
        | Versioning: URL major versions, additive|
        | minors, deprecation window policy       |
        +-------------------+--------------------+
                            |
                            v
        +----------------------------------------+
        | Error contract: stable codes, machine- |
        | readable type, retry semantics per code|
        +-------------------+--------------------+
                            |
                            v
        +----------------------------------------+
        | Unsafe methods idempotent: key header, |
        | replay window, response dedup          |
        +-------------------+--------------------+
                            |
                            v
        +--------------------------------------------+
        | Auth, rate limits, examples for every      |
        | response incl. errors; draft consumer run; |
        | ADR records contract and review date       |
        +--------------------------------------------+
```

### 7.4 Steps

1. **Name the consumers and their jobs.** Each consumer segment with what it does with the data: page order, scan patterns, retry behavior, and tolerance for eventual consistency.
   **Verify:** each consumer segment names a job and an access pattern, and the patterns are cited by the pagination decision (R-PLAN-02, R-PLAN-18).

2. **Choose the pagination and filtering contract.** Offset plus totals when clients need random page access and the dataset bounds drift; opaque cursors when scans and deep pagination dominate. Filtering is a named list with explicit unknown-value behavior.
   **Verify:** the choice cites the access patterns, and the rejected option's loss reason is written (R-PLAN-25, R-PLAN-58).

3. **Set the versioning policy.** Major versions in the path, additive changes within a major, and a deprecation window with named notice channels. The policy is what keeps version two from being a negotiation.
   **Verify:** the policy states what counts as breaking, the window length, and the notice mechanism (R-PLAN-25, R-PLAN-33).

4. **Write the error contract.** Stable machine-readable error types, human messages as a separate field, and retry semantics per type: which errors are safe to retry, which are permanent, which need backoff.
   **Verify:** every error type has retry semantics, and the contract covers auth, validation, not-found, conflict, rate-limit, and server failure (R-PLAN-38, R-PLAN-42).

5. **Make unsafe methods idempotent.** Idempotency key headers on POST and PATCH, a replay window, and the response behavior for repeated keys. Retries are inevitable, so the contract must make them safe.
   **Verify:** the idempotency mechanism, window, and duplicate-response behavior are specified (R-PLAN-38).

6. **Design auth and rate limiting.** Credential types, scopes, the rate limit headers clients will see, and the 429 body's contract. Rate limits are observable behavior; clients will build against them.
   **Verify:** limits and headers are specified and match the error contract's rate-limit type (R-PLAN-22).

7. **Write examples for every endpoint and every error.** Request and response pairs, including error cases, in copyable form. Examples are the contract's executable form and the documentation that cannot rot silently.
   **Verify:** each endpoint has success and error examples, and the examples run against a draft or a fixture (R-PLAN-43).

8. **Run a draft consumer against the design.** A script or a colleague builds a minimal client from the examples alone, without asking questions; every question is a documentation defect.
   **Verify:** the draft client runs against a stub with only the examples as input, and its questions are recorded and fixed (R-PLAN-37).

9. **Plan the compatibility check.** The consumer-driven test set that will run against every change, and the CI gate that fails on breaking diffs. The check is what makes the versioning policy enforceable.
   **Verify:** the compatibility suite exists in the plan with its CI gate named (R-PLAN-33, R-PLAN-37).

10. **Record the contract decisions.** Pagination, versioning, error contract, and idempotency each get their reasoning into the ADR, with the rejected alternatives and the review date.
    **Verify:** the ADR covers the four decisions with loss reasons and links from the API description (R-PLAN-53, R-PLAN-55).

### 7.5 Deliverables and templates

The workflow produces the API design plan and the contract ADR. Templates:

```text
API DESIGN PLAN - (API name, major version)
Author: (name)     Date: (date)     Consumers: (segments)

Access patterns
  (segment): job (x), pagination need (y), retry behavior (z)

Pagination decision
  Chosen: (offset / cursor), because (pattern citation)
  Loss reason for the alternative: (x)
  Filtering: (named filters), unknown value behavior: (x)

Versioning policy
  Breaking change: (definition)
  Deprecation window: (length), notice channels: (list)

Error contract
  | Type | HTTP | Retry semantics | Client action |

Idempotency
  Header: (name)   Window: (x)   Duplicate behavior: (x)

Auth and limits
  Credentials: (type)   Scopes: (list)
  Rate limit headers: (names)   429 contract: (type ref)

Examples
  (endpoint): success example (path), error examples (paths)

Compatibility gate
  Consumer test set: (path)   CI job: (name)   Fails on: (breaking diff)
```

### 7.6 Failure points

- Pagination is chosen by taste, and the scan-heavy client discovers that cursor page-N does not exist after shipping its UI.
- The error contract is "HTTP status codes", and clients reverse-engineer retry rules from strings in the message body.
- POST is left non-idempotent, and the mobile client's retry on a tunnel timeout creates duplicate orders, quietly, weekly.
- Examples are written for the happy path only; every client learns the error shapes by production accident.
- The versioning policy exists but has no compatibility gate, so the first "small" rename breaks three consumers and the policy with it.
- Rate limit headers are undocumented, and clients poll at their own guessed cadence, making the limit self-inflicted.
- The deprecation window is promised but never enforced by tooling, and version one lives forever at the cost of every fix.

### 7.7 Exit criteria

- [ ] Consumer segments with jobs and access patterns are named.
- [ ] Pagination is chosen against cited access patterns, with the loss reason recorded.
- [ ] The versioning policy defines breaking, window, and notice channels.
- [ ] The error contract covers all required types with retry semantics.
- [ ] Unsafe methods have idempotency specified with window and duplicate behavior.
- [ ] Auth, scopes, and rate-limit headers are specified.
- [ ] Every endpoint has success and error examples that run against a fixture.
- [ ] A draft consumer was built from the examples alone; its questions are fixed.
- [ ] The compatibility suite and CI gate are named in the plan.
- [ ] The ADR records the four contract decisions with review date.

### 7.8 Worked micro-example

A catalog API for two consumers: the storefront (scans pages sequentially, needs fast first page) and a partner tool (random page access for reconciliation). The pagination decision records offset plus totals for the partner tool's random access and documents the deep-page cost as a rate-limited operation; the storefront's sequential scans work on either contract. The error contract defines six types with retry semantics; the partner tool's nightly sync is written entirely against them. The draft-consumer step, run with a colleague building from examples alone, surfaced two defects: the 429 body lacked the reset header the error contract referenced, and filtering on `updated_after` did not document its clock source. Both fixed before any consumer code existed. The ADR records the offset choice with its loss reason for cursors, and the review date coincides with the partner contract renewal.

## 8. WF-P-07 - Architecture decision with options and ADR

<a id="wf-p-07"></a>

| Field | Value |
| --- | --- |
| ID | WF-P-07 |
| Trigger | Two or more designs are on the table, or a decision keeps being reopened in meetings |
| Effort | Half a day to two days |
| Rules applied | R-PLAN-17 to R-PLAN-26, R-PLAN-49, R-PLAN-53 to R-PLAN-59 |
| Laws respected | LAW-P-01, LAW-P-09, LAW-P-11, LAW-P-15 |

### 8.1 Purpose

This workflow takes one contested decision and produces a settled record: the forces at work, the options compared against ranked attributes, the choice with its trade-offs, the reversibility grade, and the ADR that ends the relitigation until new evidence arrives. It exists because architecture decisions that are not recorded are not decisions; they are moods that get re-felt every quarter, and each re-feeling costs the team a meeting and sometimes a rewrite.

The workflow is deliberately narrow: one decision per run. Bundled decisions produce bundled ADRs that nobody can act on, and half the disputes that look architectural are actually scoping disputes in disguise, which the framing step is designed to surface.

### 8.2 Preconditions

The decision must be identifiable as one sentence with a question mark, and the people affected must be enumerable, because they are the reviewers of the record. The ranked attributes must exist or be produced in step two; a decision without attributes is a decision without criteria. If the decision was already made informally, the workflow still runs, and its job becomes converting the hallway choice into a record that can be inspected, superseded, or defended.

One reroute: if the "decision" is actually a preference dispute with no measurable consequences, the workflow ends early at framing, and the plan records the preference choice as a two-way default note rather than an ADR, per R-PLAN-53's consequential test.

### 8.3 Decision tree

```text
                  +-------------------------------+
                  | Decision in one sentence?     |
                  +------+-----------------+------+
                    yes  |                 | no -> split it
                         v
              +--------------------+
              | Rank the forces:   |
              | attributes first,  |
              | constraints marked |
              +---------+----------+
                        |
                        v
              +--------------------+    +---------------------+
              | Generate options:  |    | Include do-nothing  |
              | 3+ incl. smallest  |--->| and the smallest    |
              +---------+----------+    | sufficient option   |
                        |               +---------------------+
                        v
              +--------------------+
              | Score against      |
              | attributes; grade  |
              | reversibility each |
              +---------+----------+
                        |
                        v
              +--------------------+
              | Pre-mortem: it is  |
              | 18 months later and|
              | this choice failed |
              +---------+----------+
                        |
                        v
              +--------------------+     +---------------------+
              | Decide, write ADR: |     | One-way door? Add   |
              | context, options,  +----->| gate + rehearsal;   |
              | decision, conse-   |     | two-way: review date|
              | quences, owner     |     +---------------------+
              +---------+----------+
                        |
                        v
              +--------------------+
              | Link from code,    |
              | announce, archive  |
              | the debate         |
              +--------------------+
```

### 8.4 Steps

1. **Frame the decision in one sentence.** "Should X be A or B, given C?" The sentence names the forces and the constraint that makes the decision real. Bundled questions are split into separate runs.
   **Verify:** the sentence fits in one line and every stakeholder restates it the same way (R-PLAN-01).

2. **Rank the attributes the decision touches.** Pull from the project's ranked attribute list, or produce one for this decision: what will make the choice right is the ranking, and it is written before options are compared so the comparison cannot be gamed.
   **Verify:** the ranking exists with one-line justifications, and constraints imposed from outside are marked (R-PLAN-18).

3. **Generate the options, including do-nothing and the smallest.** Three or more, drawn to the depth where their differences are visible: boundaries, data flow, and operational surface. Do-nothing is a real option, and the smallest sufficient option is drawn seriously.
   **Verify:** each option sketch shows boundaries and data flow, and no option is a straw man (R-PLAN-17).

4. **Score the options and grade reversibility.** Each option against the ranked attributes, honestly, including where it loses; and each graded one-way or two-way with the reason.
   **Verify:** the scoring table shows every attribute row for every option, and reversibility grades have reasons (R-PLAN-19, R-PLAN-25).

5. **Run the pre-mortem.** Write, for each serious option, how it failed eighteen months from now: the incident, the migration that never happened, the cost that grew. The pre-mortem is where the second-system effect and the operational costs surface while they are still arguments.
   **Verify:** each serious option has a written failure story tied to a named attribute or cost (R-PLAN-21, R-PLAN-09).

6. **Decide and write the ADR.** Context, options with loss reasons, the decision, consequences including the trade-offs chosen, the owner, and the review date. The record is one page, newcomer-readable.
   **Verify:** the ADR has all six fields and a reviewer can restate the decision and why in one sentence (R-PLAN-53, R-PLAN-54, R-PLAN-58, R-PLAN-60).

7. **Gate or schedule per reversibility.** One-way doors get their gate: rehearsal, approval, rollback test, before the decision is executed. Two-way doors get a review date and the evidence that would change the verdict.
   **Verify:** one-way doors have gate rows; two-way doors have review dates with conditions (R-PLAN-49, R-PLAN-57).

8. **Link and announce.** The record is linked from the code and documents it governs, the affected people are told where it lives, and the debate is archived: the ADR is now the single place the decision is argued.
   **Verify:** the link is navigable from the governed artifact in under a minute, and the announcement names the review date (R-PLAN-55, R-PLAN-59).

### 8.5 Deliverables and templates

The workflow produces one ADR. Template:

```text
ADR - (number and title)
Status: (proposed / accepted / superseded by (ref))
Date: (date)     Owner: (person)     Review: (date or condition)

Context
  (forces at work, the constraint that makes this real, two lines)

Ranked attributes
  1. (attribute) - (why)
  2. (attribute) - (why)

Options
  A. (name): boundaries and cost, scored, reversibility (grade + why)
  B. (name): same
  C. (do-nothing / smallest): same
  Loss reasons for rejected options, tied to attributes.

Decision
  (chosen option) because (attribute-based reason in two lines).

Consequences
  (what we now must do, monitor, or accept; the trade-offs chosen)

Failure story (pre-mortem)
  (how this choice most plausibly fails, and the early signal)

Review condition
  (what evidence or event reopens this record)
```

### 8.6 Failure points

- The decision is framed as "which technology" when the real question is "which team owns the seam", and the ADR settles the wrong argument.
- Attributes are ranked after the options are compared, and the ranking is reverse-engineered to crown the preferred option.
- Do-nothing is mocked instead of scored, and the decision inherits costs nobody priced.
- The pre-mortem is skipped as pessimism, and the failure modes arrive with no early signal defined.
- The ADR is written but never linked from code, so the next refactor redisputes the decision in ignorance.
- Reversibility is graded by optimism, and the "two-way" choice turns out to be one-way the first time it is exercised.
- The review condition is "we'll look at it again sometime", which means never, which means the record slowly becomes false.

### 8.7 Exit criteria

- [ ] The decision fits one sentence and stakeholders restate it consistently.
- [ ] Attributes are ranked before options were compared, with justifications.
- [ ] At least three options including do-nothing and the smallest were scored.
- [ ] Reversibility is graded per option with reasons.
- [ ] A pre-mortem failure story exists per serious option.
- [ ] The ADR has context, options with loss reasons, decision, consequences, owner, and review condition.
- [ ] One-way doors carry gates; two-way doors carry review dates.
- [ ] The record is linked from the governed code and the affected people were told.

### 8.8 Worked micro-example

A team must decide how a shipment-tracking UI learns about status changes: poll the API or receive webhooks. Framed: "Should tracking status updates arrive by polling or webhooks, given that two consumers exist and one is a mobile client?" Ranked attributes: battery and data cost on mobile, delivery latency, and operability. Three options scored: poll on interval, webhooks, and hybrid (poll with webhook wake). The pre-mortem for webhooks: the vendor endpoint rots, delivery silently stops, and the mobile client shows stale status with no error anywhere; the early signal is delivery-failure metrics, which option C's design makes first-class. Decision: hybrid, with polling as the floor and webhooks as the accelerator, graded two-way since each consumer can switch independently. The ADR's review condition: if webhook delivery failures exceed one percent for a week, the webhooks are removed and polling intervals shortened. Total effort: one afternoon, and the argument never reopened.

## 9. WF-P-08 - Slicing a large feature into vertical slices

<a id="wf-p-08"></a>

| Field | Value |
| --- | --- |
| ID | WF-P-08 |
| Trigger | A feature-sized ticket whose size hides the seams, the unknowns, and the order of work |
| Effort | Half a day to one day |
| Rules applied | R-PLAN-03, R-PLAN-09, R-PLAN-13, R-PLAN-15, R-PLAN-16, R-PLAN-20, R-PLAN-26 to R-PLAN-38, R-PLAN-43, R-PLAN-44, R-PLAN-48, R-PLAN-50 |
| Laws respected | LAW-P-03, LAW-P-10, LAW-P-13 |

### 9.1 Purpose

This workflow takes one feature-sized ticket and produces the slice table the ticket was hiding: the scenario list the outcome implies, the walking skeleton that proves the seams, the one-to-two-day vertical slices, the dependencies between them, and an order that retires the largest unknown first. The ticket is lying in a specific sense, and the sense is testable: its size is a claim that the work is known, and slicing is the test. Tickets that survive slicing intact were almost never feature-sized to begin with; tickets that do not survive produce, in an afternoon, the plan everyone expected to cost a sprint of arguing.

The workflow is a planning act, not a backlog chore. The attempt to cut a thin vertical path is where hidden dependencies, decisions nobody owns, and requirements nobody can verify surface, in the hour when they are cheap, and the resulting table is what makes progress countable in demonstrated scenarios instead of completed layers. WF-P-02 runs the same instruments over a whole new system; WF-P-08 runs them on one feature inside a system that already exists, which changes the emphasis: most of the seams are already built, the skeleton is thinner, and the risk usually concentrates in one or two named seams rather than in all of them.

The workflow also carries the honesty about size that the estimation rules demand. Slices sized at one to two days are the team's dial on the estimation cone: each completed slice produces an actual, each actual narrows the range, and a table of such slices produces real velocity data within two weeks. A plan of layer phases produces none of this, which is why the layer-shaped plan feels safer and delivers later.

### 9.2 Preconditions

The feature's outcome must be stated observably, from a WF-P-01 problem brief or an equivalent artifact: a slice table cut for an unstated outcome is a task list with better formatting. The affected system must be inspectable, because slices traverse real seams and a seam that exists only in the architecture diagram produces a skeleton that proves the diagram. Whoever will steer the work must be named, because the demo cadence is part of the deliverable, and a table whose demonstrations have no audience will drift back into layer work within two cycles.

Three reroutes keep the workflow honest about what it is for. If the ticket is really a refactor, WF-P-03 takes it, and feature slices follow after the structure work lands. If the ticket is a whole system, WF-P-02 takes it, and this workflow is then applied per feature inside the plan it produces. If the ticket genuinely fits inside a day, the workflow scales down to a single slice row with its verification, recorded per the catalog's scale-down rule; half a day of slicing for half a day of work is ceremony, and ceremony is one of this workflow's failure modes like any other.

### 9.3 Decision tree

```text
                      +-------------------------------+
                      | Feature ticket on the table   |
                      +------+-----------------+------+
                             |                 |
             outcome stated? |                 | no
                             v                 v
                  +------------------+    +------------------+
                  | Search partial   |    | Run WF-P-01      |
                  | work and existing|    | first; return    |
                  | concepts (15)    |    | with the brief   |
                  +--------+---------+    +------------------+
                           |
                           v
                  +------------------+
                  | Inspect the real |
                  | seams (R-PLAN-09)|
                  +--------+---------+
                           |
                           v
                  +------------------+     +----------------------+
                  | List the         |     | Thinnest scenario    |
                  | scenarios the    |---->| becomes slice one:   |
                  | outcome implies  |     | walking skeleton     |
                  +--------+---------+     | (R-PLAN-31)          |
                           |               +----------------------+
                           v
                  +------------------+
                  | Cut remaining    |
                  | scenarios into   |
                  | 1-2 day vertical |
                  | slices (27, 28)  |
                  +--------+---------+
                           |
                           v
                  +------------------+   no   +------------------+
                  | Each slice has   |------->| Re-cut or merge  |
                  | its own check?   |        | the pair (29)    |
                  +--------+---------+        +------------------+
                           |
                           v
                  +------------------+
                  | Name cross-slice |
                  | dependencies;    |
                  | mark splices (32)|
                  +--------+---------+
                           |
                           v
                  +------------------+
                  | Order by risk    |
                  | first, value     |
                  | early (30, 48)   |
                  +--------+---------+
                           |
                           v
                  +------------------+
                  | Done clauses,    |
                  | demo cadence,    |
                  | merge gate       |
                  | (34, 35, 36)     |
                  +--------+---------+
                           |
                           v
                  +------------------+
                  | Review table:    |
                  | scope, refuting  |
                  | evidence, approve|
                  +------------------+
```

### 9.4 Steps

1. **State the outcome and list the scenarios it implies.** One observable outcome sentence, then the scenarios that demonstrate it: the smallest walkthrough, the common variations, and at least one failure case that must behave well. The scenario list is the raw material of the cut; slicing without it produces ticket fragments, not slices.
   **Verify:** the outcome is observable by someone other than the author, and the scenario list holds at least three entries including one failure case (R-PLAN-02, R-PLAN-38).

2. **Search for partial work and existing concepts.** The half-built endpoint, the feature flag already in the config, the library already in use for a neighboring job. Slices build on what is there or replace it deliberately; both are legitimate, silence about either is not.
   **Verify:** the search commands are recorded, and every hit carries a disposition: build on it, replace it with a reason, or ignore it with a reason (R-PLAN-15, R-PLAN-13).

3. **Inspect the real seams the scenarios traverse.** Walk each scenario through the actual code paths and name every seam it crosses: the module boundary, the queue, the table, the third-party call, the permission check. This is where the ticket's hidden work is found, usually in the form of a seam the ticket treated as an arrow.
   **Verify:** each scenario lists its seams with file or endpoint evidence, and every surprise found, a missing API, a hidden coupling, an unowned component, is written down with its source (R-PLAN-09, R-PLAN-16).

4. **Cut the walking skeleton as slice one.** The thinnest scenario, end to end through the real seams: real storage, real configuration, a deploy or run step in the real environment. Trivial is fine; mocked is not, because mocked seams prove only the mocks.
   **Verify:** slice one traverses every seam the scenario list named and ends in something demonstrable in the real environment (R-PLAN-31).

5. **Slice the remaining scenarios vertically.** Each slice makes one scenario true across the stack it touches, and is named by that scenario rather than by its components. Work that cannot ride a scenario, a backfill, a dependency upgrade, a pipeline change, is cut as a named splice with its own verification, and the count of splices stays small.
   **Verify:** every slice is named by the outcome it makes true, every single-layer row is marked as a splice with a reason, and splices are a minority of the table (R-PLAN-27).

6. **Size every slice, and split what overshoots.** One to two person-days each, written as ranges with confidence and anchored to similar past work. The oversized slice splits along scenarios, or along verification where the scenarios refuse to split; undersized slivers batch with a neighbor.
   **Verify:** estimates are ranges with confidence and cite an anchor, and no more than one slice in five sits outside the size bound (R-PLAN-28, R-PLAN-50).

7. **Give each slice its own verification.** A command, a test, or an observation that passes when this slice alone lands, in a named environment. The attempt to write it is what exposes slices that are secretly halves of one bigger slice; the exposed halves are re-cut or merged on the spot.
   **Verify:** every verification runs standalone, is rerunnable as written, and names its environment (R-PLAN-29, R-PLAN-37, R-PLAN-43).

8. **Write the done-clause before any slice starts.** What passes, what demos, what lands: the check that goes green, the scenario a reviewer watches, the artifact that merges, including the doc line or flag default the slice leaves behind. Done written after the work is a diary, not a definition.
   **Verify:** no done-clause says "complete" or "finished" without naming its observable, and each names what the demo will show (R-PLAN-34).

9. **Name the dependencies between slices.** Which slice consumes which slice's contract, what blocks what, and which slices can run in parallel lanes. The list doubles as the onboarding map: newcomers enter through it instead of through interruptions, which is what makes adding hands survivable.
   **Verify:** every consumed contract appears in the list, and at least one parallel lane is marked, or the plan states explicitly that it is linear and why (R-PLAN-32).

10. **Order the slices by risk and value, not by convenience.** The biggest unknown or the earliest outcome leads, risky seams integrate inside the first third, and every departure from the obvious order carries a one-line reason. When two orders are equally defensible, pick the one that demos better and say so.
    **Verify:** slice one targets a named unknown or the earliest outcome, every risky seam integrates before the final third, and each ordering departure has its reason line (R-PLAN-30, R-PLAN-48).

11. **Schedule the demo cadence and the merge gate.** A demonstration once per review cycle, showing a slice running rather than describing it; and the rule that a slice does not merge past a failed or skipped verification, with renegotiation of the done-clause in writing when reality shows the clause was wrong.
    **Verify:** the calendar shows a demo slot per cycle, and the merge rule is written into the plan rather than assumed (R-PLAN-35, R-PLAN-36).

12. **Review the table against scope and refuting evidence.** The non-goals are still excluded, the first demo date is visible, and the observation that would prove the slicing wrong is named with a watcher. The approved table then replaces the original ticket as the plan of record.
    **Verify:** the review records at least two scope exclusions with reasons and one refuting observation with its source and watcher, and the ticket links to the table (R-PLAN-03, R-PLAN-44).

### 9.5 Deliverables and templates

The workflow produces the slice table and its two companions, the dependency map and the splice entries. The table is the plan of record; the ticket it replaced links to it.

```text
SLICE TABLE - (feature)
Author: (name)     Date: (date)     Outcome: (observable outcome)
Scenario list: (smallest walkthrough, variations, failure case)

| # | Slice: scenario made true | Size (range, confidence) |
    Verification (command, environment) | Done clause | Order reason

Slice one, walking skeleton check
  Seams traversed: (list from inspection, each with evidence)
  Real environment: (where it runs)   Demo: (what the reviewer sees)

Estimate anchor
  (n) similar slices took (range) last time: (ticket or table cited)
```

```text
DEPENDENCY MAP - (feature)
(slice n) consumes (slice m)'s contract: (what is consumed), owner: (person)
Parallel lanes: (lane A: slices x, y) (lane B: slices z)
Linear plan: (yes / no); if yes, the reason: (x)
Hidden dependency added mid-flight: (what, found in slice n, date)
```

```text
SPLICE ENTRY - (backfill / upgrade / pipeline change)
Why it cannot ride a scenario: (reason)
Verification, standalone: (command or observation, environment)
Size: (range, confidence)   Gate: (rehearsal or approval, if one-way)
```

```text
SLICE REVIEW NOTE
Scope exclusions: (extension) because (reason); (extension) because (reason)
First demo date: (date)   Demo slot cadence: (per cycle, when)
Refuting evidence: (observation that proves the cut wrong), source (x),
  watcher (person)
Merge gate: no merge past failed verification; renegotiations dated in (log)
Verdict: (approve / re-cut) - (one sentence)
```

### 9.6 Failure points

- The ticket survives slicing because the estimate was already given; the estimate is an input to this workflow, never a reason to skip it.
- Slices are cut by layer because the team table is organized by layer, and integration arrives as the big bang the slicing existed to prevent.
- Slice one is postponed until the storage layer is "ready", and the seams get their first test when moving one costs a replan rather than a morning.
- Slice one is fat: skeleton plus auth plus permissions plus pagination, a phase wearing a slice costume, proving nothing because everything arrived at once.
- Slices are small but all feed one integration at the end; twelve rows that meet for the first time in week six were a phase that never got cut.
- A slice's verification cannot pass until a later slice lands; the pair is re-cut or merged, or the plan now hides a two-week slice behind two one-day labels.
- Done-clauses are written after the work, and "done" decays into whatever the reviewer is willing to accept that day.
- Dependencies stay in people's heads; two engineers pick overlapping slices, and the second discovers the first's rework in review.
- Ordering follows the org chart or the easy parts, and the scary seam surfaces in week five with three layers of work built on its assumed behavior.
- The demo is skipped in favor of a status deck, and nobody notices the slices have drifted into layers until the review that fails.
- A hidden dependency surfaces mid-flight and the map is not updated; from that day the plan and the work diverge quietly.
- Slicing is skipped because "we already know how to build this"; the workflow's cheapest discovery, that nobody agrees what done means, is forfeited to the calendar.

### 9.7 Exit criteria

- [ ] The outcome is stated observably and the scenario list exists, with a failure case.
- [ ] Partial work and existing concepts are dispositioned in writing, with search commands recorded.
- [ ] Slice one is a walking skeleton over real seams in the real environment.
- [ ] Every slice is named by the scenario it makes true and crosses the stack it touches.
- [ ] Splices are named as splices, each with standalone verification, and are a minority.
- [ ] Estimates are ranges with confidence, anchored, and the size bound holds within one in five.
- [ ] Every slice's verification runs standalone with a rerunnable command and a named environment.
- [ ] Done-clauses were written before start and name observables, not moods.
- [ ] The dependency map covers every consumed contract and marks parallel lanes or states linearity.
- [ ] The order cites risk or value, and departures carry reasons.
- [ ] Demo cadence is scheduled and the merge gate is written into the plan.
- [ ] Scope exclusions, first demo date, and refuting evidence with a watcher are recorded.
- [ ] A newcomer could take slice two using the table, the map, and the done-clauses alone.

### 9.8 Worked micro-example

One ticket reads "comments with @mentions, two weeks." The slice table it becomes: slice one posts and renders one flat comment end to end behind a flag, on staging, in one and a half days; slice two adds threading, one day; slice three adds the mentions picker against the real user search service, one to two days; slice four adds mention notifications through the existing mail path, one day; slice five adds permission-filtered comment visibility, one day. Slice three was cut third on purpose: user search is the table's one risky seam, and it surfaced immediately that search exposed no bulk lookup, a one-day detour taken in week one instead of a redesign taken in week three. The dependency map marks slices one and two as the only serial pair; the rest run in two lanes. The demo lands each Thursday. The ticket now links to the table, and the two-week claim turned into a range of eight to eleven working days with the anchor cited.

### 9.9 Where the table goes next

The slice table is a handoff artifact, and its consumers are the other workflows. WF-P-02 embeds a table of this same shape at whole-system scale and treats each feature inside it as a run of this workflow. WF-P-03 borrows the table for refactor slices whose verification is the characterization suite. WF-P-04 and WF-P-05 produce splices, migration phases and vendor integration slices, that slot into a feature table under this workflow's rules, with their gates intact. When a slice cannot be cut because the answer it depends on is unknown, the row moves to WF-P-09 as an uncertainty to be settled before the cut is attempted. The traceability matrix in the laws volume, Appendix A, holds the wiring in both directions.

### 9.10 Cut patterns that recur

Most features cut along one of a small number of shapes, and naming the shape speeds the cut because each shape carries a known first slice and a known risky seam. The patterns below are starting points, not substitutions for the inspection steps; a pattern applied without reading the real seams is a template wearing a plan.

```text
PATTERN                     THE CUT THAT WORKS
--------------------------  -------------------------------------------------
CRUD feature                Skeleton creates and reads the entity end to end;
                            one slice per field group that changes behavior
Approval / workflow         Skeleton submits and shows state; one slice per
                            transition, hardest-to-undo transition first
Search / filter             Skeleton returns unfiltered results; one slice per
                            filter axis, pagination proven early
Permission-scoped feature   Skeleton for the least-privileged user; one slice
                            per role boundary, the risky boundary early
Migration-riding feature    Feature slices ride the new shape; migration steps
                            enter as splices with their own gates (WF-P-04)
Vendor-riding feature       Skeleton calls the vendor through the adapter;
                            feature slices never touch vendor shapes (WF-P-05)
Notification / event fan    Skeleton emits one event consumed once; one slice
                            per consumer, ordered by detection difficulty
Bulk / batch feature        Skeleton handles one item; slices widen the batch
                            with the volume spike proven at each widening
```

A feature that matches no pattern is not a problem; it is information that the cut needs the full inspection steps rather than the shortcut, and the review should say so out loud.

### 9.11 Re-cutting in flight

Slices get re-cut when reality disagrees with the table, and the workflow treats that as normal operation rather than plan failure. A slice that will not stay thin is carrying information: usually a dependency nobody mapped or a decision nobody owns. Name it in the dependency map, re-cut around it, and let the map carry the discovery rather than the forcing. Any dependency discovered mid-flight joins the map with its discovery date, renegotiated done-clauses are dated in writing per the merge-gate rule, and the table stays the plan of record so the divergence never becomes silent.

### 9.12 What the table must never become

Two corruptions are common enough to name. The table must not become a ticket factory, where each row is fragmented into layer-shaped sub-tasks and the vertical traversal exists only in the table's imagination; the row is the unit of work, and its done-clause is checkable only if the traversal really happens. And the table must not become a schedule with dates attached before the first two slices have produced actuals; the ranges carry the uncertainty until reality narrows them, per the estimation rules the slices exist to feed.

## 10. WF-P-09 - Planning under uncertainty

<a id="wf-p-09"></a>

| Field | Value |
| --- | --- |
| ID | WF-P-09 |
| Trigger | The plan cannot be written yet because the answer to a load-bearing question is unknown |
| Effort | Half a day to one day of planning, plus the timeboxes it schedules |
| Rules applied | R-PLAN-01, R-PLAN-05 to R-PLAN-08, R-PLAN-15, R-PLAN-25, R-PLAN-26, R-PLAN-40, R-PLAN-41, R-PLAN-43, R-PLAN-44, R-PLAN-45 to R-PLAN-52, R-PLAN-57 |
| Laws respected | LAW-P-02, LAW-P-06, LAW-P-07, LAW-P-11, LAW-P-12, LAW-P-14 |

### 10.1 Purpose

This workflow plans the learning when the build cannot be planned yet. Its input is one or more load-bearing unknowns; its output is not a feature plan but an uncertainty plan: each unknown stated as an answerable question, each paired with the cheapest instrument that could answer it, each instrument carrying a timebox and kill criteria written before it runs, and the whole set arranged on a calendar that says when the estimate's cone will actually narrow. The workflow exists because the two dishonest alternatives are everywhere: planning the build as if the unknown were already answered, or postponing planning until the unknown resolves itself, which it does, badly, in the middle of delivery.

This is the workflow where Hofstadter's law is exercised in this skill, and its answer is structural, never arithmetic: no padding, no multipliers, no "add thirty percent", but timeboxes, kill criteria, pre-ranked scope cuts, and scheduled replan triggers. Its most unfamiliar deliverable is the commitment policy: what is promised now, which is a window with a confidence level and the scope cuts that protect it, and what is promised only after named narrowing events. Publishing that policy converts the recurring estimation argument into a schedule both sides can hold, which is the settlement the laws volume prescribes for the cone-versus-commitments collision.

Uncertainty has kinds, and the instruments differ by kind. Technical unknowns, whether the architecture holds the load, whether the vendor actually paginates the way the docs claim, yield to log queries, sandbox spikes, and staged probes. User unknowns, whether anyone wants scheduled imports, yield to the research methods in `workflows/research-methods.md`, which this workflow cites rather than repeats. Preference dressed as unknown has no instrument at all, and naming that early is one of the cheapest saves the workflow makes.

### 10.2 Preconditions

Each unknown must be stateable as one sentence that a measurement could answer, and there must be a sponsor who will receive ranges. A sponsor who requires a point date at the cone's mouth will get one, dishonestly, and the workflow's first job is to surface that collision in the commitment conversation instead of absorbing it into a fake number. The cheapest instruments must be reachable: logs, a sandbox account with real credentials, five customers, a fake door, or the real environment behind a staged probe; an instrument the team cannot actually operate is a wish, and the plan says so rather than scheduling it.

Two reroutes keep the workflow from doing someone else's job. If the request is a feature title with no stated unknown, WF-P-01 runs first, because "we cannot plan this" is sometimes a request that has not been restated. And if an unknown turns out to be already answered, an incident report, a prior spike note, a log query nobody ran, the workflow shrinks to the citation, recorded per the catalog's scale-down rule, because re-deriving a known answer is ceremony with a timebox.

### 10.3 Decision tree

```text
                        +--------------------------------+
                        | "We cannot plan this" arrives  |
                        +------+-----------------+-------+
                               |                 |
               one sentence    |                 | vague -> WF-P-01
               per unknown?    |                 | runs first
                               v                 v
                    +---------------------+   +----------------+
                    | Measurable: could   |   | Preference,    |
                    | any instrument      |   | not unknown:   |
                    | answer it?          |   | record, stop   |
                    +---+-------------+---+   +----------------+
                      yes|             |no
                         v             v
             +----------------+   +----------------------------+
             | Answered       |   | Rank unknowns by leverage: |
             | already?       |   | which answer unblocks the  |
             +---+--------+---+   | most, which costs the most |
               yes|       |no      | if wrong                   |
                  v       v        +---------------+------------+
        +------------+  +---------------------+                    |
        | Cite the   |  | Cheapest instrument |                    |
        | source;    |  | per unknown (46):   |                    |
        | scale-down |  | log, probe, fake    |                    |
        +------------+  | door, sandbox spike |                    |
                        +----+-----------+----+                    |
                             |           |                         |
               cheaper than  |           | only reality            |
               build exists  |           | answers it              |
                             v           v                         |
                 +----------------+   +----------------------+    |
                 | Timebox + kill |   | Walking skeleton as  |    |
                 | criteria first |   | probe; slice law     |    |
                 | (R-PLAN-47)    |   | governs shape (17.8) |    |
                 +-------+--------+   +----------+-----------+    |
                         |                        |                |
                         v                        v                |
                 +----------------------------------------+       |
                 | Grade the decisions answers will feed: |       |
                 | one-way doors get gates (25, 49);      |       |
                 | two-way doors get review dates (57)    |       |
                 +-------------------+--------------------+       |
                                     |                            |
                                     v                            |
                 +----------------------------------------+       |
                 | Cone calendar: ranges with confidence  |       |
                 | now; narrowing events scheduled (50)   |       |
                 +-------------------+--------------------+       |
                                     |                            |
                                     v                            |
                 +----------------------------------------+       |
                 | Commitment policy with the sponsor:    |       |
                 | window + pre-ranked cuts (17.9)        |       |
                 +-------------------+--------------------+       |
                                     |                            |
                                     v                            |
                 +----------------------------------------+       |
                 | Replan triggers + scheduled checks     |       |
                 | (R-PLAN-51); visible register (45, 52) |       |
                 +-------------------+--------------------+       |
                                     |                            |
                      answers land   |                            |
                                     v                            |
                 +----------------------------------------+       |
                 | Re-baseline from actuals; route:       |       |
                 | build planning (WF-P-02 / WF-P-08),    |       |
                 | another recorded box, or kill with     |       |
                 | the artifacts kept                     |       |
                 +----------------------------------------+       |
```

### 10.4 Steps

1. **State each unknown as one answerable sentence.** "Will the importer survive format C's encoding at our volume" is an unknown; "the importer is risky" is a mood. Each sentence names the measurement that would settle it, or the absence of one, which is itself a finding.
   **Verify:** every unknown is one sentence, names an owner, and a measurement or instrument could in principle answer it (R-PLAN-01).

2. **Separate the measurable from the preferred and the answered.** Preference dressed as unknown gets named as preference; already-answered questions get their citation, from incident reports, prior spike notes, or a log query run now; what remains is the real uncertainty inventory.
   **Verify:** the inventory splits into three labeled lists, and every answered entry cites its source with a date (R-PLAN-07, R-PLAN-08, R-PLAN-15).

3. **Rank the unknowns by decision leverage.** Which answer unblocks the most, and which wrong answer costs the most. Leverage, not interest, sets the order; a fascinating unknown that unblocks nothing is a hobby, and the plan says so or drops it.
   **Verify:** the ranking is written, and each unknown names the decision it unblocks and the cost of acting wrong without it (R-PLAN-06).

4. **Pick the cheapest instrument per unknown.** Logs before probes, probes before sandboxes, sandboxes before skeletons; the feature itself is rejected as an experiment wherever a cheaper instrument would answer the question. Only where reality is the last instrument left does the walking skeleton become the probe.
   **Verify:** each unknown names its instrument and price, and any "build it and see" shows why no cheaper instrument exists (R-PLAN-46).

5. **Timebox every box and write the kill criteria before it opens.** The box length, the criteria that end it early, and the artifact it must produce are written before work starts, because a spike without kill criteria drifts into building, and a spike without an answer artifact ends in an opinion.
   **Verify:** every box has length, kill criteria, and a named answer artifact, all written before the box starts (R-PLAN-47).

6. **Grade the decisions the answers will feed.** Each answer feeds a decision, and the decision has a door: one-way doors get their gates planned now, rehearsal or approval or rollback test; two-way doors get review dates and the evidence that would change them.
   **Verify:** every fed decision is graded, one-way doors carry planned gates, and two-way doors carry review conditions (R-PLAN-25, R-PLAN-26, R-PLAN-49, R-PLAN-57).

7. **Publish the ranges and the cone calendar.** Current ranges with confidence, anchored to an outside view; and the dated narrowing events, the boxes, the contract freeze, the first slice, that will shrink them. The calendar is what turns stakeholder patience into a scheduled event with an owner.
   **Verify:** each range carries confidence and an anchor, and every narrowing event has a date and an owner (R-PLAN-50, R-PLAN-41).

8. **Agree the commitment policy with the sponsor.** What is promised now, the window with its confidence and the pre-ranked scope cuts that protect it, and what is promised only after named narrowing events. The conversation is part of the workflow, not a courtesy; its outcome is recorded or the plan does not proceed.
   **Verify:** the policy is recorded with the sponsor named, and the scope cuts are ranked before any date pressure exists (R-PLAN-44).

9. **Write the replan triggers and schedule their checks.** Specific observations that move the team from execution back to planning, a threshold crossed, an experiment failed, a velocity miss of a stated size, each with a scheduled check-in, even if the check-in is the demo meeting.
   **Verify:** at least two triggers are concrete and measurable, and their check-in is on the calendar (R-PLAN-51).

10. **Stand up the visible risk register.** The uncertainty inventory becomes the register's first rows, each with a person's name, its instrument, and its price, living where the team works rather than in an appendix.
    **Verify:** every row carries a person, not a team alias, and the register's location and review cadence are stated (R-PLAN-45, R-PLAN-52).

11. **Run the boxes in leverage order and write the answers.** One box at a time where they share instruments, in parallel where they do not; each ends in its answer artifact with measured numbers, not impressions, and rerunnable commands so the answer can be re-derived.
    **Verify:** each closed box has an answer artifact with measurements and commands, dated (R-PLAN-43, R-PLAN-47).

12. **Honor the kill criteria; extend only with a recorded second box.** A box whose criteria fire ends, and the dead end is closed with its artifacts kept. A second box is a decision, recorded with its reason, never a default continuation.
    **Verify:** killed boxes are closed with artifacts linked, and every extension has a dated reason (R-PLAN-47).

13. **Re-baseline the ranges from actuals.** Each landed box and each completed slice replaces a hypothesis with an actual; the ranges move accordingly and the movement is recorded, so the cone narrows on the calendar as promised.
    **Verify:** a re-baseline entry exists per narrowing event, with the range before, the range after, and the actuals cited (R-PLAN-40, R-PLAN-50).

14. **Route the result.** Answers in hand, the workflow ends in a verdict: build planning proceeds into WF-P-02 or WF-P-08, another recorded box is granted, or the effort is killed with the artifacts kept, because the knowledge bought is a deliverable even when the feature is not.
    **Verify:** the verdict names the destination workflow or the kill, and the refuting evidence section is updated with what the boxes found (R-PLAN-44).

15. **Review the plan against the triggers with the sponsor.** The triggers, the cone calendar, and the commitment policy are walked once with the sponsor before build planning starts, so the first trigger that fires is a shared observation rather than a dispute.
    **Verify:** the sponsor has walked the triggers and the policy, and the walk is dated in the plan (R-PLAN-51).

### 10.5 Deliverables and templates

The workflow produces the uncertainty plan, the spike notes it accumulates, the re-baseline entries, and the instrument menu it drew from. The uncertainty plan is the plan of record until build planning takes over.

```text
UNCERTAINTY PLAN - (title)
Author: (name)     Date: (date)     Sponsor: (person)
Verdict so far: (learning continues / build planning starts / killed)

Unknowns, ranked by leverage
  1. (question in one sentence)
     Instrument: (log query / probe / fake door / sandbox spike /
     staged load probe / walking skeleton)      Price: (hours)
     Timebox: (length)   Kill criteria: (written before the box)
     Owner: (person)   Unblocks: (decision)   Cost if wrong: (y)
  2. (same shape)
  3. (same shape)

Instrument menu applied
  (unknown): why this instrument and not a cheaper one: (x)

Cone calendar
  Range now: (low to high at (n) percent), cone position: (phase)
  Narrowing events: (event) on (date), owner (person)
  Re-baseline points: (dates, taken from actuals)

Commitment policy
  Promised now: (window + confidence + the scope that protects it)
  Promised after narrowing: (what, and after which event)
  Pre-ranked scope cuts: 1. (cut)   2. (cut)   3. (cut)

Replan triggers
  1. (measurement crossing a threshold)   checked: (when)
  2. (velocity miss of a stated size)     checked: (when)
  Check-in: (where on the calendar)

Kill record
  (what stops the effort entirely, and who decides)
```

```text
SPIKE NOTE - (question in one sentence)
Box: (length, started (date))   Owner: (person)
Kill criteria: (as written before the box opened)
Method: (what was probed; commands or scripts, rerunnable)
Answer: (measured numbers, not impressions)
Settles: (decision)   Route: (build planning / another box / kill)
Artifact: (link to note, fixture, or branch)
Second box: (none / granted (date) because (recorded reason))
```

```text
RE-BASELINE ENTRY - (date)
Range before: (low to high, confidence)
Events completed: (boxes, decisions, slices since last entry)
Range after: (low to high, confidence)   Anchor: (actuals cited)
Why it moved: (one line)   Communicated to: (sponsor, date)
```

```text
INSTRUMENT MENU - cheapest first
+----------------------+-----------------------------------+----------------+
| Instrument           | Answers questions like            | Typical price  |
+----------------------+-----------------------------------+----------------+
| Log query            | Does the traffic exist; what      | Minutes        |
|                      | volume, what shape, what errors   |                |
| Config / flag probe  | Is the behavior already shipped   | Minutes        |
|                      | behind a flag or a setting        |                |
| Prior-art search     | Has this been tried here before;  | Minutes        |
|                      | incident reports, old spikes      |                |
| Five-user test       | Do users find it; can they do the | Half a day     |
|                      | job; where do they stop           |                |
| Fake door            | Will anyone choose it when it     | Hours          |
|                      | costs them a click                |                |
| Sandbox spike        | Does the vendor or platform       | One day, boxed |
|                      | behave as the docs claim          |                |
| Staged load probe    | Does the architecture hold        | One to two     |
|                      | production-shaped load            | days, gated    |
| Walking skeleton     | Only when reality is the last     | One to two     |
|                      | instrument left (laws 17.8)       | days           |
+----------------------+-----------------------------------+----------------+
```

### 10.6 Failure points

- The spike has no kill criteria, and the box ends when curiosity or the calendar does; sunk cost is what keeps the dead end on the register.
- The instrument is "ship and watch", which recruits a production outage as an instrument and the customers as its sample.
- The sponsor accepts the range in the meeting and records the left edge as the date; the commitment policy was agreed in spirit and betrayed in the ticket system.
- Narrowing events are scheduled and then skipped; the calendar passes, the cone stays wide, and nobody notices because nothing was measured against it.
- Unknowns are ranked by interest instead of leverage, and the fascinating dead end consumes the box that the blocking question needed.
- Answers are written as impressions, "it seems fast enough", and the re-baseline inherits the impression instead of a measurement.
- Second boxes are granted silently, one meeting at a time, and the spike becomes the feature's unpaid intern.
- Triggers are defined but never checked, and the badness that arrives is discovered in an escalation meeting instead of a scheduled check.
- The register is frozen at birth and reviewed never, while the real risks evolve unwatched behind rows nobody rereads.
- The dead end is kept because of the effort spent in it, which is the sunk cost wearing a planning hat.
- The answer arrives and the decision is still made by seniority; the box was bought and its product was not used.
- Learning never stops: box after box is granted while the verdict step is skipped, and uncertainty work becomes a permanent department.
- The kill is treated as failure and punished, so next time nobody writes honest kill criteria.
- Ranges are re-baselined in private and announced only when favorable, which teaches the sponsor to distrust all future ranges.

### 10.7 Exit criteria

- [ ] Every unknown is one sentence, owned, and classified as measurable, preference, or answered.
- [ ] Answered unknowns cite their sources with dates.
- [ ] The ranking cites decision leverage, and every unknown names what it unblocks.
- [ ] Every material unknown has its cheapest instrument, priced, with the "build it and see" rejections justified.
- [ ] Every box has a timebox, kill criteria written before it opened, and a named answer artifact.
- [ ] Every fed decision is graded; one-way doors carry gates, two-way doors carry review conditions.
- [ ] Ranges carry confidence and outside-view anchors, and the cone calendar is published with dated events.
- [ ] The commitment policy is recorded with the sponsor, including the pre-ranked scope cuts.
- [ ] At least two replan triggers are measurable, and their check-in is scheduled.
- [ ] The risk register is visible, owned by persons, and has a stated review cadence.
- [ ] Every closed box produced a measured answer with rerunnable commands.
- [ ] Re-baseline entries exist per narrowing event, citing actuals.
- [ ] The verdict routes to a named destination, another recorded box, or a kill with artifacts kept.
- [ ] The sponsor walked the triggers and the policy before build planning started.

### 10.8 Worked micro-example

The request: bulk import from three legacy customer formats, and the team cannot plan it. The unknowns: whether format C's encoding survives round-trip, what volume the imports actually run at, and whether customers want scheduling at all. Instruments: one log query for volume, priced at minutes, which answers "peak day is forty files, none over ten thousand rows"; a one-day sandbox spike for the encoding, kill criteria written first, which answers "round-trip corrupts four percent of accented fields"; five customer interviews for scheduling, which answers "nobody asked, one would accept it". The commitment policy: a window of four to six weeks at eighty percent, narrowing after the spike, with per-tenant scheduling as the pre-ranked first cut. The encoding answer feeds a one-way door, gated on a conversion-loss report customers review. Scheduling dies as an unknown, the plan routes into WF-P-08 with five slices, and the spike notes are kept because the next format argument will want them.

### 10.9 Where the answers go next

The uncertainty plan is a feeder, and its consumers are the rest of the skill. Answers that unblock build planning route into WF-P-02 for new systems or WF-P-08 for features inside existing ones, and the spike answers become the anchors the slice estimates cite. Vendor unknowns discovered here are handed to WF-P-05, whose sandbox spike discipline this workflow shares, and the failure budget conversation belongs to that workflow once the vendor choice firms. User-facing unknowns belong to the research methods volume, whose interview and funnel techniques are the instruments this workflow cites for demand questions. The traceability matrix in the laws volume, Appendix A, lists the laws this workflow exercises, and Hofstadter's law is exercised here and nowhere else, which is the matrix's own reading note on the subject.

### 10.10 The commitment conversation

The conversation with the sponsor is a step, not a meeting that happens to occur. Its agenda is short: show the cone calendar, agree the window and its confidence, rank the scope cuts, and record what is promised only after narrowing. The sponsor's counteroffers are legitimate planning input; a sponsor who trades a tighter window for more scope cuts has made the plan better, and a sponsor who refuses ranges has surfaced a conflict the plan must record rather than absorb. What the conversation must not produce is a point date at the cone's mouth, because that number will be defended in every status update and rediscovered in the delivery, and the team's estimation credibility pays the tax.

## 11. Choosing and combining workflows

<a id="choosing-and-combining"></a>

Section 1's table selects a workflow by trigger sentence, and for a clean situation that is all the selection needed. Real situations arrive messier: the request shows three symptoms, the plan is already mid-flight, or the sponsor is demanding an artifact the cone cannot yet support. This closing section is the selection aid for those situations. It holds the decision table that maps an observation to a diagnosis and a first workflow, the interaction map that shows how the nine hand work to each other, the recurring chains, and the failure modes of selection itself. It does not replace the workflows' own preconditions; it gets you to the right door, and the door still checks your papers.

### 11.1 Two questions before any run

Two questions settle most selection confusion before the table is consulted. First: which artifact does the next real step consume? A workflow is justified by the artifact it produces and by who reads it next; a run whose artifact has no named consumer is ceremony, whatever the table suggests. Second: what observation would prove this run wrong? Every workflow here ends in a checkable verdict, and if no refuting observation can be named, the situation is probably preference rather than planning, and no workflow applies.

### 11.2 The decision table

The table reads from the left: find the observation that matches what you are actually looking at, take the diagnosis, run the workflow named, and hand its artifact to the destination named. The last column is the trap, the common wrong turn at that row.

| Observation | Usually means | Run | Then | The trap |
| --- | --- | --- | --- | --- |
| "We should do something about X", no user named | Unclassified request | WF-P-01 | Verdict routes onward or stops | Designing inside the kick-off meeting |
| A new service, tool, or system starts | Whole-system plan needed | WF-P-02 | Feature runs of WF-P-08 inside it | Designing features before structure |
| One feature ticket, too big to be true | Seams and unknowns hidden | WF-P-08 | Demo cadence; slices land | Slicing by layer to match the team chart |
| Code must change, behavior must not | Refactor | WF-P-03 | Deletion slice and ADR at the end | Smuggling a behavior change into a slice |
| Feature and refactor in one effort | Two risk profiles | WF-P-03, then WF-P-08 | Separate tables, separate gates | One slice mixing structure and behavior |
| Data must move while the system runs | Migration | WF-P-04 | Phases enter WF-P-08 tables as splices | An unrehearsed rollback |
| Dependence on something another company runs | Integration | WF-P-05 | Slices via WF-P-08 after the spike | Trusting the documentation over the sandbox |
| Other programs will consume the interface | Contract design | WF-P-06 | Compatibility gate runs in CI | Happy-path-only examples |
| A decision keeps reopening in meetings | No record, or a stale one | WF-P-07 | ADR linked from the governed code | Bundling three decisions into one run |
| "We cannot plan this" | Load-bearing unknown | WF-P-09 | Route to WF-P-02 or WF-P-08, or kill | Shipping as the experiment |
| Approved plan keeps slipping | Ranges and triggers missing | WF-P-09 on the slipping rows | Re-baseline, then updated slices | Re-estimating by negotiation |
| The ticket genuinely fits in a day | No workflow needed | None; one slice row | Verification recorded | Ceremony for a half-day fix |
| Defect with a known reproduction | Defect process | None, or WF-P-01 if it signals a gap | Return only with evidence | A defect entering the feature pipeline |
| Stakeholder names the solution in the request | Solution smuggled into problem | WF-P-01 | Solution-noun scan enforced | Planning the pet solution's rollout |
| A seam surprises the team mid-flight | Hidden dependency | Update the map (R-PLAN-32) | WF-P-07 if the choice is consequential | Silent scope drift from that day |
| A date is demanded at the cone's mouth | Commitments versus uncertainty | WF-P-09's commitment step | Window plus pre-ranked cuts | A point estimate to end the meeting |
| The vendor was chosen before planning | Decision made by procurement | WF-P-05 records it as adopted | Exit cost priced anyway | Pretending the option space is open |
| No CI exists in the environment | Verification harder, not optional | Catalog 18.4 applies | Manual verifications named, automation planned | "We cannot verify, so we will not state" |
| One slice keeps slipping | Done-clause wrong or hidden work | Renegotiate in writing (R-PLAN-36) | Re-size the remainder | Absorbing the slip into the next slice |
| Two MUST rules collide on one artifact | Precedence needed | Catalog section 13 | Laws section 17 settlement | Arguing wording instead of tracing laws |
| A decision was made upstream, above the team | Real decision, no record | WF-P-07 as an adopted record | Linked from the governed code | A hallway choice governing real code |
| A research question, not a build | Uncertainty plan only | WF-P-09 plus research methods | Artifact is the answer note | Building to learn what an interview yields |
| Legacy code with no tests at all | Baseline missing | WF-P-03, characterization first | Slice one is the characterization slice | Refactoring against memory |
| The plan spans multiple quarters | Cone outlives the plan | WF-P-09 policy; WF-P-08 tables per quarter | Triggers checked between quarters | One giant table nobody maintains |
| A feature crosses a team boundary | Conway forces at the seam | WF-P-07 on the seam | WF-P-08 within each team, contract owned | A slice silently crossing the boundary |
| An audit or review is due on a plan | Rules need sampling | Catalog section 11 | Findings into the risk register | Auditing artifacts that do not exist yet |

### 11.3 How the workflows connect

The nine workflows are not a pipeline; they are a mesh with one entry point and one recurring delivery shape. WF-P-01 is the door everything enters through, WF-P-08 is where delivery work is shaped, and WF-P-07 attaches to any plan at any moment a contested choice surfaces. The map below shows the standing routes; the chains in 11.4 name the walks teams actually take.

```text
                       every request
                             |
                             v
                      +-----------+        classify, restate,
                      |  WF-P-01  |        baseline, verdict
                      +-----+-----+
                            |
      verdict routes to:    |
   +--------+-------+-------+--------+-------+--------+--------+
   v        v       v       v        v       v        v        v
+--------+ +------+ +------+ +------+ +------+ +------+ +---------------+
| WF-P-02| |WF-P-03| |WF-P-04| |WF-P-05| |WF-P-06| |WF-P-09| | none needed: |
| system | |refact.| | data  | |vendor| | API  | | learn | | one-row fix  |
+---+----+ +--+---+ +--+---+ +--+---+ +--+---+ +--+---+ +-------+-------+
    |         |        |        |        |        |             |
    v         v        v        v        v        |             |
+----------------------------------------------------+             |
| WF-P-08: slice tables carry the delivery work;                |  |
| splices arrive from 03, 04, 05, 06; walking                   |  |
| skeleton first, risky seams inside the first third            |  |
+-------------------------------+-------------------------------+  |
                                |                                 |
                                | answers land, triggers fire     |
                                |                                 |
                                +----------------->+              |
                                                   v              |
                                            +-----------+         |
                                            |  WF-P-09  |<--------+
                                            +-----+-----+
                                                  | contested choice,
                                                  | any plan, any time
                                                  v
                                            +-----------+
                                            |  WF-P-07  |
                                            +-----------+
```

### 11.4 The recurring chains

Chains are the multi-workflow walks that most efforts take, named so a plan can state which chain it is on and where it currently stands.

1. **The vague-to-build chain.** WF-P-01 produces the brief; WF-P-02 produces the system plan; WF-P-08 produces the feature tables inside it. Most greenfield work walks this chain in order, and skipping a link means the next workflow invents its own input.
2. **The learning loop.** WF-P-01 classifies a request as unplannable; WF-P-09 plans the learning; the verdict routes into WF-P-02 or WF-P-08, or kills the effort. Triggers that fire during delivery return the team to WF-P-09 by design, not as failure.
3. **The migration chain.** WF-P-01 names the barrier; WF-P-04 produces the phases and the gates; the phases enter WF-P-08 tables as splices with their verifications intact. The contract-removal slice is scheduled by WF-P-04 and never pulled early.
4. **The vendor chain.** WF-P-01 states the job; WF-P-05 spikes, designs failure behavior, and drills the incident; WF-P-08 carries the integration slices, vendor seam first. The ADR's review date rides the contract renewal.
5. **The contract chain.** WF-P-01 names the consumers; WF-P-06 fixes pagination, versioning, errors, and idempotency; WF-P-08 carries the endpoint slices, and the compatibility gate becomes the verification every later slice inherits.
6. **The refactor pair.** WF-P-03 lands structure while behavior stays pinned; WF-P-08 then carries the feature slices the refactor unblocked. The pair is ordered, never merged; a slice that mixes both fails both reviews.
7. **The decision loop.** WF-P-07 runs mid-plan whenever a contested choice surfaces, in any workflow's territory. Delivery under WF-P-08 continues under the record, and R-PLAN-59 keeps the argument from reopening without new evidence.
8. **The kill path.** WF-P-09's kill criteria fire, and the effort stops with its artifacts kept: spike notes, measured answers, the register. The kill is recorded like any consequential decision, so the next proposal starts from the evidence instead of from zero.
9. **The recovery loop.** A plan that slips goes through WF-P-09's re-baselining on the slipping rows, not through a renegotiation meeting; the updated ranges and triggers feed an updated WF-P-08 table, and the sponsor sees the same calendar everyone else does.

### 11.5 What travels between workflows

Handoffs fail when the receiver must guess what the sender concluded. Four things must travel between any two workflows, and the handoff note in 11.6 records them: the verdict, stated so the receiver can act without reading the sender's whole document; the ranked attributes, because a downstream comparison against a different ranking is a different decision; the open unknowns, each with its owner, so nothing silently becomes an assumption; and the refuting evidence with its watcher, so the next workflow inherits a live alarm rather than a closed file.

### 11.6 The handoff note

```text
HANDOFF NOTE - (from workflow) to (to workflow)
Date: (date)     Handed by: (person)     Received by: (person)
Artifact: (brief / plan / table / ADR / spike note, with link)
Verdict in one sentence: (what the sender concluded)
Attributes that still rank: (list, unchanged or noted)
Open unknowns: (unknown), owner (person), instrument (x)
Refuting evidence live: (observation), watcher (person), checked (when)
```

The note is small on purpose: if it grows past one screen, the workflows are exchanging documents instead of conclusions, and the receiver is doing the sender's review.

### 11.7 The artifact map

Section 1's table listed triggers and effort. This one lists what each workflow produces and who consumes it, so a run whose artifact has no reader can be caught at selection time.

| Workflow | Primary artifact | Consumed by |
| --- | --- | --- |
| WF-P-01 | Problem brief | Every workflow's preconditions |
| WF-P-02 | Project plan and ADR set | WF-P-08 tables; plan reviews |
| WF-P-03 | Refactor plan and characterization list | WF-P-08 as splices; the merge gate |
| WF-P-04 | Migration plan, runbook, verification pack | WF-P-08 as splices; the cutover window |
| WF-P-05 | Integration plan and drill report | WF-P-08 slices; WF-P-07's vendor ADR |
| WF-P-06 | API design plan and contract ADR | Consumer tests; WF-P-08 endpoint slices |
| WF-P-07 | Architecture decision record | The governed code; every later review |
| WF-P-08 | Slice table and dependency map | Delivery, demos, WF-P-09's triggers |
| WF-P-09 | Uncertainty plan, spike notes, re-baselines | WF-P-02 and WF-P-08 routing; the sponsor |

### 11.8 Choosing by phase

The same effort meets different workflows at different phases, and mistaking the phase is a common mis-selection: planning precision tools applied at the cone's mouth, or learning boxes granted after the cone has narrowed.

| Phase | Usually running | What adds value here |
| --- | --- | --- |
| Initiation | WF-P-01, then WF-P-02 or WF-P-09 | Classification, ranges, the commitment policy |
| Early planning | WF-P-02 with WF-P-08 tables | Attributes ranked, skeleton planned, splices named |
| Delivery | WF-P-08, demos per cycle | Re-baselining, trigger checks, the merge gate |
| Steady operation | None; the register and review dates | WF-P-07 when a choice reopens with new evidence |
| Slipping | WF-P-09 on the slipping rows | Ranges restored, cuts ranked, sponsor walked |

### 11.9 Selection failure modes

- Every workflow is run for a one-day fix, and the ceremony costs more than the work; the scale-down rule exists precisely for this row.
- WF-P-01 is skipped because the request "seems clear", and the expensive quiet error, misclassification, does its work unnoticed.
- The chains are read as a waterfall, and a team waits for WF-P-02 to "finish" before slicing, when the two interleave from the first week.
- WF-P-02 is run for what is a feature, and the team spends days building system-level structure around one endpoint.
- WF-P-09 is chosen because learning is pleasant, when the answer was already known and the real need was WF-P-08's table.
- WF-P-07 is re-run to relitigate a recorded decision, which R-PLAN-59 forbids without new evidence, and the record's protection is dismantled by the process meant to honor it.
- Two workflows run simultaneously with no handoff notes, and the plan inherits two half-artifacts that disagree about the ranking.
- Deviations from a workflow's steps are made silently; the recorded deviation is reviewable, the silent one is only rediscoverable.
- A three-person team runs the multi-team adaptations, and the coordination artifacts consume the delivery budget; catalog section 15.2 exists for this row.
- Artifacts accumulate with no consumer: the brief nobody read, the register nobody opened, the ADR nobody linked.
- The demo cadence is dropped while the slice table is kept, which is slicing with the honesty removed.
- WF-P-09 becomes a hiding place from commitment: box after box, verdict step skipped, learning as a permanent department.
- The decision table is followed row by row instead of read diagnostically; the table is a map, and the territory still needs looking at.
- A plan is sent to audit before its artifacts exist, and the audit becomes fiction review.
- The workflow with the best template wins, and selection by document aesthetics replaces selection by situation.

### 11.10 Proportionality

Every workflow here scales down before it scales up. A one-day feature takes one slice row and its verification; a migration that fits in one transaction takes a change list; an internal API takes the error contract and a versioning note; an uncertainty already answered takes a citation. The proportions are stated in each workflow's preconditions, and the honest small run is recorded, because a small run that leaves no trace teaches the next reader nothing, while a small run with one row and one command teaches the whole method.

### 11.11 A team's first two weeks

A team adopting the skill walks one chain in miniature before scaling anything. Week one: run WF-P-01 on the top real request, run WF-P-08 on its verdict if the verdict is a feature, and stand up the register and the demo slot. Week two: land the walking skeleton, run the first demo, and hold the first trigger check. If those two weeks produce a brief, a table, one demonstrated slice, and one dated re-baseline, the team has used the method; a team that instead reads all nine workflows and runs none has collected, not adopted.

### 11.12 What this section cannot decide

The table routes observations, but it cannot rank the attributes, price the experiments, or own the risks; those are the workflows' work, done with the people affected. When no row fits, the situation is genuinely new, and the honest response is the change-control process, not an improvised procedure: a recurring situation without a workflow is a defect in the skill, and it is fixed by adding a workflow the way these nine were added, from named failure, with verifications.

### 11.13 Closing note

The workflows are defaults with recorded deviations, the rules are checkable claims with laws behind them, and the laws are forces that were never chosen. A plan built through these nine procedures can be wrong, and will be sometimes; what it cannot be is silently wrong, because every step carries its verification, every artifact names its consumer, and every verdict names what would refute it. That is the standard the rest of the skill enforces in review, and it is the standard this volume has tried to make ordinary: argue from the forces, decide by the rules, record through the procedures, and let the next reader trace every choice to something that was true before the choice was made.

### 11.14 Working with the neighboring volumes

The workflows cite the neighboring volumes rather than restating them, and the division of labor is worth stating once. `workflows/research-methods.md` holds the user-facing instruments, interviews, funnels, usability tests, that WF-P-09 schedules as boxes for demand and usability unknowns; the workflow plans when the instrument runs, the volume says how it runs. `workflows/product-process.md` carries the delivery process the slice tables feed, and its decomposition chapter is the general practice of which the rules in Group D are the planning-grade enforcement. `rules/planning-and-architecture-skills.md` collects the individual craft skills, discovery, estimation, records, that the workflow steps apply as named techniques. `references/domain-playbooks.md` holds per-category specifics that can override these defaults where a domain demands it, and the override is recorded like any other deviation. When two volumes disagree, the law each cites decides, per the catalog's precedence tiers.

### 11.15 Recording a deviation from the selection

Section 1's deviation discipline applies to selection as much as to steps. When a workflow's precondition reroutes, when a table row is deliberately not followed, or when a chain is entered at its middle link, the plan writes one line: which row or precondition, why, and what compensating check replaces it. A silent reroute is how the wrong-workflow failures in 11.9 happen despite everyone knowing better; the recorded one is reviewable, correctable, and occasionally the evidence that the table needs a new row.

### 11.16 How each chain breaks

Each chain has a characteristic break, worth knowing because the break arrives disguised as efficiency.

- The vague-to-build chain breaks at its middle link: the system plan is skipped because the skeleton "will reveal everything", and the attributes are never ranked, so the option comparison that WF-P-08's slices inherit was never made.
- The learning loop breaks when the verdict step is skipped; boxes keep getting granted and the loop becomes a residence instead of a passage.
- The migration chain breaks when the contract-removal slice is pulled early "while the context is fresh", and the consumer nobody inventoried loses its column.
- The vendor chain breaks when the incident drill is dropped once the slices land, because the integration "obviously works"; the first real outage walks the untested path.
- The contract chain breaks when the compatibility gate is written into the plan and never wired into CI; version one then lives on promises instead of checks.
- The refactor pair breaks when the pair is merged into one effort, and the mixed slices fail both reviews while passing neither's intent.
- The decision loop breaks when the record is written but never linked from the code it governs, and the next refactor redisputes it in ignorance.
- The kill path breaks when the kill is recorded as failure; teams then hide dead ends instead of closing them, and the register fills with zombie rows.
- The recovery loop breaks when re-baselining happens in private and only the favorable movements are announced; the sponsor learns to discount every range after that.

### 11.17 Objections heard at selection

- "The table is bureaucracy for something I can feel in my gut." The table is a check on the gut, not a replacement; the misdiagnoses it catches, feature for refactor, learning for building, are precisely the ones that feel obvious at selection time and cost quarters later.
- "We already know what to build." Then WF-P-01's restatement takes minutes and the classification is one line; the workflow that takes long is the one whose situation was misread. Knowing is cheap to demonstrate; say how you know and the process disappears.
- "Chains are waterfall in disguise." The chains are handoffs of artifacts, not gates on time; WF-P-08's table can be cut in week one and revised every week, which is more iterative than the layer plans the chains replace.
- "Proportionality is an escape hatch." It is recorded like any deviation, with the compensating check named; an escape hatch that leaves a paper trail is a designed exit, and the audit can follow it.
- "Handoff notes are paperwork." They are the four conclusions the next workflow cannot do without; a note that grows past a screen means the workflows are exchanging documents, which is the failure the note exists to catch.
- "None of the rows fit, so the skill does not apply here." No row fitting is data about the table, not permission to skip verification; record the situation, run the nearest workflow with its deviations written, and file the row for change control.

### 11.18 A worked selection

A request arrives: "add single sign-on so enterprise customers stop churning, and while we are in there the auth code needs sorting." Two observations, two rows. WF-P-01 restates the outcome, baselines the churn signal, and classifies the effort as new capability with a refactor riding along; the solution-noun scan pushes "SSO" into barrier language. WF-P-03 takes the auth refactor first, characterization tests before anything moves, because the feature slices will traverse exactly the seams the refactor must stabilize. WF-P-08 then cuts the SSO feature: skeleton proves the identity provider seam in week one, role mapping, session handling, and the migration of existing accounts follow, and the provider's rate limits are the one live unknown, which the vendor-chain spike settles in a day or becomes WF-P-09's first box. Mid-plan, the session-storage question, cookie versus token, is contested twice in meetings; WF-P-07 runs once, the ADR links from the auth module, and the argument stops. Handoff notes carried the churn baseline, the ranked attributes, and the rate-limit unknown at each link. Total selection effort: the fifteen minutes the table deserves.

### 11.19 The summary card

```text
SELECTION CARD - planning-workflows
------------------------------------
Two questions before any run:
  1. Which artifact does the next real step consume?
  2. What observation would prove this run wrong?

Entry point: WF-P-01, unless the request is a precise one-line fix
  or a defect with a known reproduction.
Delivery shape: WF-P-08 slice tables carry features; splices carry
  migrations, upgrades, vendor seams, and refactor landings.
Contested choice, any plan, any moment: WF-P-07, one decision per run.
Cannot plan it: WF-P-09; boxes with kill criteria; the verdict routes
  to WF-P-02 or WF-P-08, another recorded box, or a kill.

The chains: vague-to-build; learning loop; migration; vendor;
  contract; refactor pair; decision loop; kill path; recovery loop.

Four things travel on every handoff: the verdict in one sentence,
  the ranked attributes, the open unknowns with owners, and the
  refuting evidence with its watcher.

Small work: one slice row, one verification, recorded.
No row fits: change control, not improvisation.
```

### 11.20 Maintaining this section

This section decays like the rest of the skill, and its decay is visible in one symptom: a team repeatedly choosing the right workflow despite the table, which means the table is missing a row, or choosing the wrong one despite the table, which means a trap is mislabeled. Both are change-control material, the same process that adds workflows adds rows, and the traceability matrix is checked for collateral either way. A row that has never matched a real selection in two cycles of use is a candidate for deletion, because a decision table that lists everything decides nothing.

### 11.21 The reviewer's checks on selection

Five checks, each answerable in one sentence, cover selection in review. One: was WF-P-01 run, or is its absence justified in writing? Two: does the artifact this run produced have a named consumer? Three: is the chain this effort is on named, and is the effort's current position in it true? Four: are the deviations from rows and preconditions recorded with compensating checks? Five: did the run end in a verdict rather than in an artifact drift? A plan that passes all five was selected deliberately, which is the whole standard this section can enforce; selection by deliberation is the difference between a method and a habit with templates.

### 11.22 Selection when the team is new to the skill

A team adopting the skill should not begin with a chain; it begins with one workflow run end to end, almost always WF-P-01 followed by WF-P-08, because those two produce the artifacts every other workflow consumes and they teach the verification discipline on work that is already scheduled. WF-P-09 and WF-P-07 are best learned when a real situation summons them, a real unknown, a real contested choice, because their value is hardest to see in a demonstration and easiest to see in a rescue. The full set is table stakes within a quarter; the first two weeks are not the place to rehearse it.

### 11.23 Reviewing selection health on a cadence

Selection errors are visible in aggregate before they are visible in any single plan, and a monthly glance at four signals catches them while they are still cheap. Repeated re-cuts of the same slices point at mis-sized or layer-shaped decomposition. Demos that show slides point at a table whose rows stopped being vertical. Boxes that never produce verdicts point at WF-P-09 being used as a hiding place. Decision records without links point at WF-P-07 being run as a filing exercise. Each signal names its workflow, and the fix is running that workflow correctly rather than adding process around it.

### 11.24 The three clocks

Every effort here runs on three clocks, and most selection confusion is one clock's tool applied to another's moment. The planning clock moves on decisions: its workflows are WF-P-01, WF-P-02, WF-P-06, and WF-P-07, and its unit is the settled question. The delivery clock moves on slices: WF-P-08 and the splices from WF-P-03 and WF-P-04, with the demo as its heartbeat. The learning clock moves on boxes: WF-P-09 and the vendor spike inside WF-P-05, with the re-baseline as its heartbeat. The clocks sync at named moments, the trigger check where learning meets delivery, the handoff note where learning meets planning, and a plan that cannot say which clock a meeting belongs to is usually holding the meeting on all three at once.

### 11.25 Where efforts enter chains mid-link

Real work rarely starts at a chain's first link, and the chains tolerate mid-link entry as long as the entry is recorded. A feature that arrives with a finished brief enters the vague-to-build chain at WF-P-08, citing the brief. A vendor spike that predates the effort enters the vendor chain at WF-P-05's step eight, citing the spike note. A decision that arrived from upstairs enters the decision loop as an adopted record. The recording is one line, the same discipline as any deviation, and its purpose is the same: the next reader can see which links were actually run and which were inherited, and audit only the ones that were run.

### 11.26 Shorthand this volume uses

- **Box:** a timeboxed uncertainty resolution, a spike or probe, with kill criteria written before it opens.
- **Chain:** a named, recurring walk across several workflows, with artifacts as the handoffs.
- **Done-clause:** the written definition of a slice's completion: what passes, what demos, what lands.
- **Gate:** the check that runs before a one-way door, rehearsal, approval, or timed rollback.
- **Handoff note:** the one-screen transfer of verdict, attributes, unknowns, and refuting evidence.
- **Splice:** a single-layer row in a slice table, named as such because it cannot ride a scenario, with its own verification.
- **Table:** the slice table, the plan of record for feature work, with its dependency map.
- **Verdict:** the sentence that ends a run: proceed to a named destination, replan, or stop.

### 11.27 Closing the volume

The nine workflows exist because the same planning situations fail the same way, and a procedure with a verification at every step is the cheapest known response to that pattern. Use them as written until the situation argues otherwise, write the deviation when it does, and send the recurring exception to change control so the set improves from evidence. The laws explain why the steps exist, the rules make the steps checkable, and this volume makes the rules ordinary: that is the whole arrangement, and it works as long as every run is allowed to end in a verdict, including the verdict that the work should stop.

### 11.28 When the verdict routes two ways

Some briefs end with a verdict that could route either of two directions, a request that is honestly both a feature and an uncertainty, or a refactor and a migration. The rule is price, not preference: route into the workflow whose preconditions are cheapest to satisfy first, and let its artifact settle the other route. The uncertainty that unblocks the cut routes to WF-P-09 before WF-P-08, because a box is cheaper than a table built on a guess; the refactor that unblocks the feature routes to WF-P-03 first, because characterization tests are cheaper than feature slices written against unstable seams. The routing choice is one line in the plan, and the unchosen route is named with its trigger, so the second workflow starts the day its precondition becomes true rather than the day someone remembers it.

### 11.29 Selection anti-pattern pairings

Four pairings account for most wrong selections, and each has a tell.

- **WF-P-09 run instead of WF-P-08.** Tell: the "unknown" has never been stated as a sentence a measurement could answer. If the scenario list can be written, the work is slicing, not learning, and the boxes are a delay with a methodology.
- **WF-P-02 run instead of WF-P-01.** Tell: the plan opens with components instead of a four-part statement. A system plan written before classification is a solution looking for its problem, and the option comparison inside it will be decoration.
- **WF-P-07 run instead of WF-P-09.** Tell: the "decision" has no options because the facts are missing. Deciding early produces a record that new evidence immediately supersedes; grade the doors first, decide when the boxes close.
- **WF-P-04 run instead of WF-P-03.** Tell: the "migration" is one table with no consumers and no dual-write phase. If the change fits one transaction in one deploy, it is a refactor with a data-shaped slice, and the migration machinery is ceremony.

### 11.30 A second worked selection

A request arrives: "move the billing tables to the new schema, the old one is a mess." The ticket reads like a feature, and the table routes it twice. First pass: WF-P-01 classifies it as a migration with a business driver, the driver being a billing model change, and the brief's restatement names the consumers of the old shape. Second pass: WF-P-04 produces the phases, expand, backfill, cutover, contract removal, and the rehearsal measurements. The delivery work enters WF-P-08 as splices riding the billing feature slices the new schema unblocks. One unknown, whether historical invoices can be transformed losslessly, routes to WF-P-09 and comes back in a box: sampled round-trip on ten thousand rows, one day, kill criteria on a corruption rate. The trap this selection avoided: treating the migration as feature slices directly, which would have put dual writes, backfill batching, and equivalence checking inside rows sized for outcomes, where gates do not fit and rollbacks do not rehearse.

### 11.31 Handoff note failure modes

- The verdict line is missing, and the receiver reads the whole sender artifact to infer it; the note has become a pointer, not a conclusion.
- The attributes arrive restated differently than they ranked upstream, and the receiver's comparison silently re-decides the earlier choice.
- Unknowns travel without owners, and each downstream workflow assumes another is watching; the risk the sender retired re-enters as an assumption.
- The refuting evidence travels closed, with the watcher column empty, and the alarm the sender built rings in nobody's hands.
- The note links a document instead of a conclusion, and the chain's speed decays to the speed of document archaeology.
