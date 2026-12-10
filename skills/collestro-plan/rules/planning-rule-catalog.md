# Planning Rule Catalog (R-PLAN-01 to R-PLAN-60)

<a id="planning-rule-catalog"></a>

This catalog converts the forces described in `laws/planning-laws.md` into sixty enforceable rules for the planning phase: the work that happens before code, when a wrong decision is cheapest to correct. Each rule states what a team must or should do, why the rule exists, how a reviewer verifies compliance, and where the rule bends. The catalog is the middle layer of the skill. Laws explain why planning fails, rules decide what to do about it, and the procedures in `workflows/planning-workflows.md` schedule the rules in order, with per-step verification.

The rules are written in RFC 2119 style. The keywords MUST, MUST NOT, SHOULD, and MAY carry the meanings that document defines: MUST and MUST NOT are absolute requirements and prohibitions, SHOULD allows documented exceptions when the team records a reason, and MAY is a genuine option left to the team. Every rule also carries a severity that tells a reviewer how to grade a violation, and an Enforces row naming the law or laws the rule operationalizes, so a team adapting the catalog to local standards knows which forces it leaves unguarded when it cuts a rule.

Scope matters. This catalog governs planning artifacts only: problem briefs, inspection notes, architecture options, slice plans, verification plans, risk registers, and decision records. Implementation-time rules belong to the build and review skills; runtime behavior belongs to the secure and ship skills. When a dispute crosses those boundaries, the boundary question is decided first, because a rule applied to the wrong artifact is noise, and noise erodes the authority of the whole catalog.

## Table of contents

<a id="toc"></a>

- [1. How to use this catalog](#how-to-use-this-catalog)
- [2. Severity legend and keywords](#severity-legend)
- [3. Group A - Problem definition (R-PLAN-01 to R-PLAN-08)](#group-a-problem-definition)
  - [R-PLAN-01 - Restate the request before planning](#r-plan-01)
  - [R-PLAN-02 - Write the four-part problem statement](#r-plan-02)
  - [R-PLAN-03 - State scope and non-goals explicitly](#r-plan-03)
  - [R-PLAN-04 - Keep the problem statement solution-free](#r-plan-04)
  - [R-PLAN-05 - Name the outcome signal](#r-plan-05)
  - [R-PLAN-06 - List assumptions with validation methods](#r-plan-06)
  - [R-PLAN-07 - Classify the request before planning](#r-plan-07)
  - [R-PLAN-08 - Refuse to plan from a feature title](#r-plan-08)
- [4. Group B - Project inspection (R-PLAN-09 to R-PLAN-16)](#group-b-project-inspection)
  - [R-PLAN-09 - Read the affected code before proposing a design](#r-plan-09)
  - [R-PLAN-10 - Record the test baseline before planning changes](#r-plan-10)
  - [R-PLAN-11 - Inspect the CI and deployment configuration](#r-plan-11)
  - [R-PLAN-12 - Trace one critical path end to end](#r-plan-12)
  - [R-PLAN-13 - Do not duplicate an existing concept](#r-plan-13)
  - [R-PLAN-14 - Distinguish enforced conventions from accidental ones](#r-plan-14)
  - [R-PLAN-15 - Search for existing partial work](#r-plan-15)
  - [R-PLAN-16 - Record inspection evidence in the plan](#r-plan-16)
- [5. Group C - Architecture choice (R-PLAN-17 to R-PLAN-26)](#group-c-architecture-choice)
  - [R-PLAN-17 - Produce two viable options including the smallest](#r-plan-17)
  - [R-PLAN-18 - Rank the quality attributes before comparing options](#r-plan-18)
  - [R-PLAN-19 - Name the trade-offs for each option](#r-plan-19)
  - [R-PLAN-20 - Choose the smallest sufficient structure](#r-plan-20)
  - [R-PLAN-21 - Design failure modes before trusting the happy path](#r-plan-21)
  - [R-PLAN-22 - Define boundaries and the data that crosses them](#r-plan-22)
  - [R-PLAN-23 - Give every boundary an owner or a stated coordination cost](#r-plan-23)
  - [R-PLAN-24 - Check the design against the communication map](#r-plan-24)
  - [R-PLAN-25 - Classify each decision as one-way or two-way](#r-plan-25)
  - [R-PLAN-26 - Prefer the reversible option when evidence is thin](#r-plan-26)
- [6. Group D - Decomposition (R-PLAN-27 to R-PLAN-36)](#group-d-decomposition)
  - [R-PLAN-27 - Slice vertically through the stack](#r-plan-27)
  - [R-PLAN-28 - Size each slice at one to two days](#r-plan-28)
  - [R-PLAN-29 - Make every slice independently verifiable](#r-plan-29)
  - [R-PLAN-30 - Order slices by risk reduction and value](#r-plan-30)
  - [R-PLAN-31 - Land a walking skeleton first](#r-plan-31)
  - [R-PLAN-32 - Name cross-slice dependencies explicitly](#r-plan-32)
  - [R-PLAN-33 - Keep slice interfaces compatible during rollout](#r-plan-33)
  - [R-PLAN-34 - Define done for each slice before starting it](#r-plan-34)
  - [R-PLAN-35 - Demonstrate one slice per review cycle](#r-plan-35)
  - [R-PLAN-36 - Never merge a slice that fails its verification](#r-plan-36)
- [7. Group E - Verification definition (R-PLAN-37 to R-PLAN-44)](#group-e-verification-definition)
  - [R-PLAN-37 - State a verification method before work starts](#r-plan-37)
  - [R-PLAN-38 - Write acceptance criteria as observable behavior](#r-plan-38)
  - [R-PLAN-39 - Prefer automated verification over manual checking](#r-plan-39)
  - [R-PLAN-40 - Measure the baseline before claiming improvement](#r-plan-40)
  - [R-PLAN-41 - Make verification repeatable and environment-explicit](#r-plan-41)
  - [R-PLAN-42 - Verify failure paths, not only the happy path](#r-plan-42)
  - [R-PLAN-43 - Include rerunnable verification commands in the plan](#r-plan-43)
  - [R-PLAN-44 - State the evidence that would refute the plan](#r-plan-44)
- [8. Group F - Risk (R-PLAN-45 to R-PLAN-52)](#group-f-risk)
  - [R-PLAN-45 - Give every risk a named owner](#r-plan-45)
  - [R-PLAN-46 - Pair every material risk with the cheapest experiment](#r-plan-46)
  - [R-PLAN-47 - Timebox uncertainty resolution](#r-plan-47)
  - [R-PLAN-48 - Integrate the risky parts first](#r-plan-48)
  - [R-PLAN-49 - Put gates on irreversible steps](#r-plan-49)
  - [R-PLAN-50 - Estimate with ranges and confidence, not points](#r-plan-50)
  - [R-PLAN-51 - Define the triggers that force a replan](#r-plan-51)
  - [R-PLAN-52 - Keep the risk register visible through delivery](#r-plan-52)
- [9. Group G - Decision records (R-PLAN-53 to R-PLAN-60)](#group-g-decision-records)
  - [R-PLAN-53 - Record every consequential decision as a decision record](#r-plan-53)
  - [R-PLAN-54 - Compare at least two options in every decision record](#r-plan-54)
  - [R-PLAN-55 - Link the decision record from the code it governs](#r-plan-55)
  - [R-PLAN-56 - Supersede decisions; never overwrite them](#r-plan-56)
  - [R-PLAN-57 - Put a review date on reversible decisions](#r-plan-57)
  - [R-PLAN-58 - Record rejected options with the reason they lost](#r-plan-58)
  - [R-PLAN-59 - Do not relitigate a recorded decision without new evidence](#r-plan-59)
  - [R-PLAN-60 - Keep each decision record to one readable page](#r-plan-60)
- [10. Waivers and exceptions](#waivers-and-exceptions)
- [11. Auditing a plan against the catalog](#auditing-a-plan)
  - [11.1 Worked audit example](#audit-example)
  - [11.2 What audits are for, and what they are not](#audit-what-for)
- [12. Change control for the catalog](#change-control)
- [13. Rule interactions and precedence](#rule-interactions)
  - [13.1 Precedence when rules collide](#rule-precedence)
  - [13.2 Clusters that reinforce each other](#rule-clusters)
  - [13.3 Escalation when rules genuinely conflict](#rule-escalation)
- [14. Audit findings library](#audit-findings)
  - [14.6 Using the library](#audit-findings)
- [15. Adapting the catalog to context](#adapting-catalog)
- [16. Annotated problem brief](#annotated-brief)
- [17. Where the catalog ends](#catalog-ends)
- [18. Reviewer quick answers](#reviewer-answers)
- [19. Adopting the catalog in a team](#adopting-catalog)
  - [19.1 Adoption checklist](#adoption-checklist)

## 1. How to use this catalog

<a id="how-to-use-this-catalog"></a>

Start from a workflow, not from rule zero. The workflows in `workflows/planning-workflows.md` are the entry points: they name the situation, order the steps, and cite the rules each step applies. Reading this catalog cover to cover before doing anything is the wrong order for nearly everyone. The correct loop is: pick the workflow, run its steps, and consult the rules a step cites when the step's verification fails or when the team disagrees about what the step demands.

Rules are verified against artifacts, not against people. Each rule's verification method names the document, command, or observation a reviewer checks. A rule whose verification requires interrogating the author's intentions is a bad rule, and none here do that; if an artifact is silent, the artifact fails verification, regardless of what was said in a meeting. This keeps reviews short and keeps the burden on the plan, which is where it belongs.

Grade violations by severity, not by annoyance. The severity legend in section 2 defines three grades and what each blocks. Reviewers grade; authors fix or waive. An author who disagrees with a grade escalates to the law the rule enforces, and the dispute moves to the conflict settlements in the laws volume, section 17, rather than to a debate about wording.

Adapt the catalog locally, deliberately. A team may tighten a SHOULD into a MUST or add rules with the prefix R-LOC- for local standards. A team may not delete a MUST without recording a waiver (section 10), because a deleted MUST leaves its law unenforced and unwatched. When adapting, keep the Enforces rows intact; they are the audit trail between local practice and the laws.

Three habits make the catalog cheap to live with. Verify early: a rule checked at plan time costs minutes, and the same rule checked at ship time costs a replan. Verify once per artifact: rules are graded when the artifact is reviewed, not re-argued every week. And keep evidence where the rule says: most verification methods here take one file link or one command, which is the difference between a review culture and a compliance theater.

## 2. Severity legend and keywords

<a id="severity-legend"></a>

The keyword tells a team how much freedom the rule leaves. The severity tells a reviewer how to grade a violation. They are separate on purpose: a MUST with a waiver is compliant; a SHOULD without a recorded reason is not, even though SHOULD violations are cheaper to fix.

| Keyword | Meaning in this catalog | Default grading |
| --- | --- | --- |
| MUST | Absolute requirement. Deviation is possible only through the waiver process in section 10. | Blocker |
| MUST NOT | Absolute prohibition. The named behavior must not appear in the artifact. | Blocker |
| SHOULD | Strong default. Deviation is allowed when the artifact records the reason next to the deviation. | Major |
| MAY | Genuine option. A reviewer may not grade an unexercised option as a violation. | Minor |

| Severity | What a violation blocks | Who fixes it | Typical fix time |
| --- | --- | --- | --- |
| Blocker | The plan is not approved; slices do not start. | Plan author, before approval. | Minutes to hours. |
| Major | The plan is approved with named risks; the fix lands before the first slice starts. | Plan author, during setup. | Hours to a day. |
| Minor | The plan proceeds; the fix lands in the normal flow of work. | Slice owner. | A day, in flow. |

Reading the legend in practice: a missing problem statement (R-PLAN-02) is a blocker because every later artifact inherits it. A plan whose verification commands are not rerunnable (R-PLAN-43) is a major, because the plan can still be executed and graded later. A decision record three pages long (R-PLAN-60) is a minor, because it works, it is just expensive to read.

Two conventions hold across all sixty rules. First, rules are phrased as actions on artifacts: write, record, name, state. If an action cannot be seen in an artifact, it is not a rule here; it is advice, and the laws volume carries the advice. Second, the Enforces row names laws, not virtues. A rule that names no law is a candidate for deletion at review time, per the traceability rules in the laws volume, Appendix A.

## 3. Group A - Problem definition (R-PLAN-01 to R-PLAN-08)

<a id="group-a-problem-definition"></a>

Problem definition converts a request into a statement a team can act on and be wrong about in public. The eight rules in this group govern that conversion. They are deliberately front-loaded with MUSTs: every later artifact in the planning phase inherits the problem statement, so defects here compound at every step downstream. A plan that passes Group B through Group G but fails here is a well-executed answer to the wrong question, which is the most expensive failure shape in software.

### R-PLAN-01 - Restate the request before planning

<a id="r-plan-01"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-01 |
| Group | A - Problem definition |
| Strength | MUST |
| Enforces | LAW-P-06 |

**Rule.** Before any planning artifact is produced, the planner MUST restate the request in their own words, in writing, and append an explicit list of what is still unknown. The restatement MUST NOT be a copy of the request text.

**Rationale.** Restatement is the cheapest interpretation test available. A request that survives a written paraphrase was understood; a request that survives a nodding meeting was not. Writing the unknowns down converts private confusion into a visible backlog of questions that can be assigned, answered, and closed, which is how the planning fallacy's optimism gets caught before it prices the work.

**Verification.** The reviewer reads the plan's opening section. It must contain a paraphrase visibly distinct from the request and a list of at least three unknowns, each with an owner. A verbatim copy fails.

**Good example.** "You are asking us to make the monthly finance report faster because it is prepared under deadline before the board meeting and currently takes 40 minutes. Unknowns: which of the six sections dominate runtime; how often ad-hoc edits force reruns; whether the 40 minutes includes verification."

**Bad example.** The plan opens by quoting the ticket, "Make report faster", and proceeds directly to a caching design.

**Edge case.** For a small request, a two-line restatement with one unknown satisfies the rule. The rule scales with the size of the work, not the size of the document.

### R-PLAN-02 - Write the four-part problem statement

<a id="r-plan-02"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-02 |
| Group | A - Problem definition |
| Strength | MUST |
| Enforces | LAW-P-05 |

**Rule.** The plan MUST contain a problem statement naming four parts: the user, the situation, the barrier, and the desired outcome. The outcome MUST be stated so that an observer could tell whether it was achieved.

**Rationale.** Four parts are the minimum that resists the two classic degenerations: an organizational complaint ("the queue is overloaded") and a solution wearing a problem's clothes ("we need a dashboard"). Naming the user and the situation makes the claim checkable; naming the barrier makes the intervention space visible; naming an observable outcome makes success decidable rather than declared.

**Verification.** The reviewer checks the statement for all four parts and tests the outcome clause by asking: could a person who did not write this tell, from observation alone, whether the outcome was reached? If not, the rule fails.

**Good example.** "Operations staff preparing weekly shipments (user) during the Monday morning window (situation) cannot export order data and copy it by hand, losing about two hours weekly (barrier); they should be able to produce a complete CSV in under a minute (outcome)."

**Bad example.** "Search is bad and needs improvement." No user, no situation, no barrier, and no outcome anyone could observe.

**Edge case.** Infrastructure work with no direct user names the operator as the user and the on-call situation as the situation; the four parts still apply.

### R-PLAN-03 - State scope and non-goals explicitly

<a id="r-plan-03"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-03 |
| Group | A - Problem definition |
| Strength | MUST |
| Enforces | LAW-P-10 |

**Rule.** The plan MUST contain a scope section listing what the work will change, and a non-goals section listing what it will not change. Every anticipated extension MUST appear in non-goals with a one-line reason.

**Rationale.** Non-goals are where YAGNI becomes enforceable. Scope without non-goals expands silently, because any idea that "would also be nice" has no documented answer waiting for it. Writing the non-goal down, with a reason, converts the next scope conversation from a negotiation into a lookup, and gives the team a standing record of what was deliberately left out and why.

**Verification.** The reviewer checks that the non-goals section names at least two concrete extensions with reasons, and that no scope item duplicates a non-goal. An empty non-goals section fails the rule.

**Good example.** Scope: CSV export for orders and customers. Non-goals: JSON and XLSX formats (one caller asks today; review on the second), scheduled exports (needs a job system, a different plan), and role changes (separate security review).

**Bad example.** Scope says "export improvements" with no boundary. The review discovers scheduled exports were assumed by three different readers in three different directions.

**Edge case.** Exploratory spikes may have moving scope, but their non-goals are the stability: what the spike will not decide.

### R-PLAN-04 - Keep the problem statement solution-free

<a id="r-plan-04"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-04 |
| Group | A - Problem definition |
| Strength | MUST (MUST NOT) |
| Enforces | LAW-P-12 |

**Rule.** The problem statement MUST NOT name a specific design, technology, or feature as part of the problem. Solution language lives in the options section, never in the problem section.

**Rationale.** A solution embedded in the problem ends option analysis before it starts, because disagreeing with the statement now looks like disagreeing with the requester. It also hides the cheapest experiments: a team handed "we need a dashboard" never asks whether a weekly email would solve the barrier at a tenth of the cost. Keeping the problem open is what keeps the experiment space open.

**Verification.** The reviewer scans the problem statement for solution nouns: component names, feature names, vendor names, or verbs of implementation such as "build", "add", "integrate". Any occurrence fails the rule.

**Good example.** "New hires wait days for tool access because approvals are tracked in a spreadsheet and require manual chasing." The solution space stays open: workflow, automation, policy, or ownership change.

**Bad example.** "We need an access-request portal with approval routing and Slack notifications." That is a design with a problem attached.

**Edge case.** When the requester is a platform that genuinely mandates the mechanism, record the mandate as a constraint, not as the problem; the problem is then the barrier the mandate causes.

### R-PLAN-05 - Name the outcome signal

<a id="r-plan-05"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-05 |
| Group | A - Problem definition |
| Strength | SHOULD |
| Enforces | LAW-P-05 |

**Rule.** The plan SHOULD name the signal that will show the outcome was reached: a metric, a count, a time, or a directly observable behavior, with its current value where one exists.

**Rationale.** An outcome without a signal cannot be argued about later; it can only be relitigated. Naming the signal early also exposes Goodhart pressure while it is cheap to handle: a team that will be graded on tickets closed will behave differently from one graded on incidents reopened, and the choice is better made deliberately at planning time than discovered at review time.

**Verification.** The reviewer checks that the signal is observable by someone other than the author, has a current baseline value or a stated plan to capture one, and is not a measure the author can move by redefining.

**Good example.** Signal: median time from request to first usable export, measured from support tickets, currently 26 hours.

**Bad example.** Signal: "user satisfaction", measured by nothing, owned by nobody, and changeable by survey timing.

**Edge case.** Early discovery work may have no baseline; the rule then requires the baseline capture as a named first slice.

### R-PLAN-06 - List assumptions with validation methods

<a id="r-plan-06"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-06 |
| Group | A - Problem definition |
| Strength | MUST |
| Enforces | LAW-P-12 |

**Rule.** The plan MUST list the assumptions it rests on. Each assumption MUST have the evidence that would confirm or refute it and the cheapest method that would produce that evidence, whether an interview, a log query, a data check, or a spike.

**Rationale.** Plans fail through untested beliefs more often than through wrong logic. Listing assumptions separates what is known from what is hoped, and pairing each with the cheapest validation method enforces the cheapest-experiment discipline: most assumptions die with a query, not with a build. The list also becomes the seed of the risk register in Group F.

**Verification.** The reviewer checks that at least three assumptions are listed, that each names a concrete method, and that no assumption is validated by an artifact the plan itself will produce.

**Good example.** Assumption: fewer than one percent of orders have more than 500 line items. Validation: one SQL query against production counts, ten minutes.

**Bad example.** Assumption: "users will like the new export". Validation: the export will be popular once released. That is a restated hope, not a test.

**Edge case.** Assumptions already covered by strong evidence, such as a measured schema invariant, may be listed with a link to the evidence instead of a new method.

### R-PLAN-07 - Classify the request before planning

<a id="r-plan-07"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-07 |
| Group | A - Problem definition |
| Strength | SHOULD |
| Enforces | LAW-P-08 |

**Rule.** The planner SHOULD classify the request before planning: defect, workaround request, new capability, refactor, or research question. The classification SHOULD be recorded with one line of evidence for it.

**Rationale.** Misclassification sends the wrong rules to work. A defect needs a reproduction, not a design; a workaround request often hides a product gap the workaround papers over; a "feature" that is actually existing behavior misread needs understanding, not building. Classification is also where Chesterton's fence does its cheapest work: it forces one look at what the system already does before anyone plans to change it.

**Verification.** The reviewer checks that a classification line exists with evidence, such as a log excerpt for a defect or a screen recording for a workaround request.

**Good example.** Classified as workaround request: support staff export by screenshotting because the report lacks row-level filters; the underlying gap is filtering, not screenshots.

**Bad example.** Planned as a new feature: "add dashboard", when the log shows the reporting job has been failing twice a month for a year and the ask is reliability.

**Edge case.** Requests that straddle classes, such as a defect fix that requires a schema change, take the stronger class: plan it as new capability with a defect as evidence.

### R-PLAN-08 - Refuse to plan from a feature title

<a id="r-plan-08"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-08 |
| Group | A - Problem definition |
| Strength | MUST (MUST NOT) |
| Enforces | LAW-P-06 |

**Rule.** A plan MUST NOT be written from a feature title alone. If the only input is a title, planning MUST stop and gather the four-part statement first. Titles may name a plan; they may not be the plan's evidence.

**Rationale.** A title is a compression, and compressed inputs are where the planning fallacy is strongest: nothing in "add bulk actions" says who is bulk-acting, over what, with what failure behavior. Plans built from titles inherit the title's optimism, and their estimates are the widest of the uncertainty cone, because there is nothing to take an outside view of. Refusing to plan is the cheapest possible intervention at this point.

**Verification.** The reviewer checks the plan's provenance: the problem statement must cite something beyond the title, such as interviews, tickets, logs, or a demonstration of the current behavior.

**Good example.** "Bulk actions" arrives; the planner spends a day with two operations staff, learns the real loop is bulk-retrying failed webhook deliveries, and plans that.

**Bad example.** A slice plan for "bulk actions" with nine slices, all invented, none traced to an observed workflow.

**Edge case.** Time-critical incidents may start from a title, but the plan then explicitly marks itself provisional and must be re-grounded within the first slice.
## 4. Group B - Project inspection (R-PLAN-09 to R-PLAN-16)

<a id="group-b-project-inspection"></a>

Project inspection is the step that separates planning from fiction. A repository is a set of decisions, most of them undocumented, and the eight rules in this group force the plan to consult the ones that matter before proposing new ones. The rules front-load reading over asking: the code, tests, CI configuration, and deployment setup answer most questions faster and more reliably than the humans who wrote them, who remember intentions while the artifacts record what actually happens.

### R-PLAN-09 - Read the affected code before proposing a design

<a id="r-plan-09"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-09 |
| Group | B - Project inspection |
| Strength | MUST |
| Enforces | LAW-P-08 |

**Rule.** Before proposing a design, the planner MUST read the modules the request touches, including their tests. The plan MUST reference what was read by path, not from memory of a tour taken weeks earlier.

**Rationale.** Odd code is a fence until proven otherwise: it encodes a fix, a contract, or a workaround that the file may or may not explain. Reading the affected modules is how plans stop breaking hidden constraints and duplicating concepts. It is also where many requests quietly dissolve, because the behavior being asked for turns out to exist behind a flag, a config, or an unused endpoint.

**Verification.** The reviewer checks that the plan's inspection section lists the read paths and that each proposed change names the existing code it modifies or extends.

**Good example.** Inspection notes cite `billing/invoice.py` and its test file, and explain that the "weird" two-phase charge is the retry path added after the payment provider incident in 2023.

**Bad example.** A design proposal for the billing module that opens with "we will restructure the charge flow", with no evidence its author read the current flow.

**Edge case.** For a greenfield repo with no affected code, the rule transfers to the closest analogues: the team's other repos and the platform conventions they follow.

### R-PLAN-10 - Record the test baseline before planning changes

<a id="r-plan-10"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-10 |
| Group | B - Project inspection |
| Strength | MUST |
| Enforces | LAW-P-05 |

**Rule.** The plan MUST record the state of the test suite before any change: run command, pass or fail count, known failures, and runtime. A plan that changes code MUST NOT claim a clean baseline it did not record.

**Rationale.** Tests are the team's written opinion of correct behavior, and a failing suite at plan time is either a bug or an unpaid debt; both change the plan. Recording the baseline is also what makes later verification meaningful: "tests pass" is only evidence if "tests failed before" or "tests passed before" is known, which is Goodhart's law in miniature, grading behavior against a measure that was actually taken.

**Verification.** The reviewer runs or reads the recorded baseline: command, counts, date, and environment. A baseline with no date or environment fails.

**Good example.** "Baseline on `main` at 2025-04-10: 412 passed, 2 failed (`test_refund_retry`, `test_invoice_pdf`), suite runtime 3m40s, both failures pre-existing and ticketed."

**Bad example.** "All tests pass." Without command, count, or date, that sentence is a mood, not a baseline.

**Edge case.** Repos with no tests record that fact as the baseline and add "first characterization test" as a required early slice.

### R-PLAN-11 - Inspect the CI and deployment configuration

<a id="r-plan-11"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-11 |
| Group | B - Project inspection |
| Strength | SHOULD |
| Enforces | LAW-P-08 |

**Rule.** The planner SHOULD read the CI configuration and the deployment setup for the affected services, and record the gates a change must pass: builds, checks, environments, approvals, and rollout mechanics.

**Rationale.** CI and deployment encode what the team enforces, as opposed to what it writes in a handbook. A plan that ignores them discovers its rollout was impossible at the worst time: during the rollout. The inspection also reveals conventions the plan must follow, such as migration tooling, feature-flag patterns, or required review gates, before the design hardens into something the pipeline cannot ship.

**Verification.** The reviewer checks that the plan names the pipeline stages the change will traverse and any deployment steps, such as migrations or flag flips, that the change implies.

**Good example.** Plan notes that migrations run automatically on deploy in staging but require a manual approval gate in production, and schedules that gate as a named step.

**Bad example.** Plan approves a schema change; first deploy day reveals production migrations are operator-run and the operator is on leave.

**Edge case.** Monorepos with per-directory pipelines: the rule applies to the pipelines that own the touched paths, and the plan says which ones those are.

### R-PLAN-12 - Trace one critical path end to end

<a id="r-plan-12"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-12 |
| Group | B - Project inspection |
| Strength | MUST |
| Enforces | LAW-P-01 |

**Rule.** For any change to a running system, the plan MUST trace at least one critical path from entry point to data store and back, naming the modules, queues, and contracts it crosses. The trace MUST be written into the inspection notes.

**Rationale.** The traced path is the real architecture, as opposed to the diagrammed one, and it is where the communication structure shows itself: who owns each hop, which contracts are versioned, and where the undocumented couplings live. One honest trace outperforms a shelf of box diagrams, because it forces the plan to touch every seam that production traffic actually uses.

**Verification.** The reviewer follows the trace's references: each hop cites a file, route, or job name that exists. A trace that cannot be walked fails.

**Good example.** Trace: `POST /orders` -> `orders/http.py` -> `orders/service.py` -> queue `order-events` -> `fulfillment/worker.py` -> `fulfillment/state.py`, with the owner of each named.

**Bad example.** "The request flows through the API to the database." Nothing traced, nothing checkable, and the plan's design is aimed at a fiction.

**Edge case.** For library-only work with no runtime path, trace the public API's callers instead: the path is then one call graph, not one request.

### R-PLAN-13 - Do not duplicate an existing concept

<a id="r-plan-13"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-13 |
| Group | B - Project inspection |
| Strength | MUST (MUST NOT) |
| Enforces | LAW-P-08 |

**Rule.** The plan MUST NOT introduce a second model for a concept the codebase already models. Before adding any new entity, table, or service, the plan MUST record the search for the existing concept and the reason it does not fit.

**Rationale.** Duplicated concepts are how systems acquire two sources of truth that drift apart, and every later plan pays rent on both. The rule operationalizes Chesterton's fence constructively: the existing model is presumed correct until the plan shows why it cannot carry the new behavior. The record requirement is what turns "we did not know it existed" into something the inspection step prevents structurally.

**Verification.** The reviewer checks that each new concept in the design cites the existing concept considered, and the concrete reason it fails: missing dimension, wrong cardinality, or different lifecycle.

**Good example.** New "audit log" plan records that `events` exists but lacks actor identity and immutability guarantees, so a new table is justified with those two reasons.

**Bad example.** A second `notifications` table lands; six weeks later the two tables disagree about who was emailed, and both are "correct".

**Edge case.** When the existing concept must be extended rather than reused, the plan names the extension and its migration cost, and the decision record carries the comparison.

### R-PLAN-14 - Distinguish enforced conventions from accidental ones

<a id="r-plan-14"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-14 |
| Group | B - Project inspection |
| Strength | SHOULD |
| Enforces | LAW-P-01 |

**Rule.** The inspection notes SHOULD classify observed conventions as enforced (a linter, a gate, a shared module) or accidental (a pattern with no enforcement). New code SHOULD follow enforced conventions and SHOULD state a reason before following accidental ones.

**Rationale.** Conventions are the local form of communication structure: enforced conventions are the conversations the team has already paid for, while accidental ones are habits that may be half-abandoned already. New code that copies accidental conventions extends the drift; new code that follows enforced conventions plugs into the structure that exists. The classification is also the honest answer to "why do we do it this way" before anyone changes the way.

**Verification.** The reviewer checks that the plan's conventions section exists and that each cited convention has its source: a config file for enforced, a "observed in N files" note for accidental.

**Good example.** Plan follows the enforced repository pattern via the base module and flags the accidental `utils/` dumping ground as something it will not extend.

**Bad example.** New service copies the `utils/` pattern "for consistency", adding a fourth thousand-line file to a directory nobody owns.

**Edge case.** When the team intends to convert an accidental convention into an enforced one, that conversion is its own slice with its own verification.

### R-PLAN-15 - Search for existing partial work

<a id="r-plan-15"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-15 |
| Group | B - Project inspection |
| Strength | MUST |
| Enforces | LAW-P-10 |

**Rule.** Before planning new work, the planner MUST search the codebase and trackers for existing partial work on the request: branches, flags, TODOs, disabled features, and closed-but-reverted efforts. Findings MUST be recorded either way.

**Rationale.** YAGNI applies to planning as much as to code: rebuilding a half-built thing is the most expensive way to ignore it. Partial work also carries intelligence about why the first attempt stopped, which is often the same constraint the new plan will meet. Recording a null search result matters too, because "we looked" is what makes a later discovery of prior art an inspection failure rather than a mystery.

**Verification.** The reviewer checks the inspection notes for the search record: where it looked, what it found, and the disposition of each finding: reuse, finish, learn-from, or ignore-with-reason.

**Good example.** Search finds a disabled `export_v2` branch behind a flag, with a commit message explaining it stalled on memory limits; the plan adopts its lesson and its tests.

**Bad example.** After the new export ships, an engineer finds a half-finished export in the codebase with a marker comment dated two years earlier, and both are maintained thereafter.

**Edge case.** In monorepos, the search bounds are stated: the repos and the trackers searched, so the null result is scoped rather than assumed.

### R-PLAN-16 - Record inspection evidence in the plan

<a id="r-plan-16"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-16 |
| Group | B - Project inspection |
| Strength | SHOULD |
| Enforces | LAW-P-06 |

**Rule.** The plan SHOULD carry its inspection evidence inline: file paths, command outputs, log excerpts, and screenshots, each dated. Claims about current behavior SHOULD link to evidence, and evidence SHOULD be cheap to re-verify.

**Rationale.** Inspection that is not recorded did not happen, as far as the next reader can tell, and plans without evidence force reviewers to redo the inspection or trust it blindly, both expensive. Dated, re-verifiable evidence also protects the plan from drift: when the code changes under a planned change, the evidence shows which plan claims have expired. This is the outside view applied to the plan's own content.

**Verification.** The reviewer samples three behavior claims from the plan and follows their evidence links. Any claim without evidence, or with evidence that contradicts it, fails.

**Good example.** Claim: "checkout retries at most three times." Evidence: link to `checkout/config.py` line 48 and a log excerpt from staging dated the same week.

**Bad example.** Claim: "the system retries a few times." No source, no date, and the review restarts the inspection to check it.

**Edge case.** For fast-moving code, evidence gets a freshness note: claims older than the last refactor of the touched module must be re-verified before the plan is approved.

## 5. Group C - Architecture choice (R-PLAN-17 to R-PLAN-26)

<a id="group-c-architecture-choice"></a>

Architecture choice is where planning earns or burns its money, because a wrong shape is expensive to notice and more expensive to leave. The ten rules in this group force the comparison to be real: ranked quality attributes, at least two viable options including the smallest, named trade-offs, failure modes designed, boundaries owned, and reversibility classified. They encode the constructive laws, Gall's law, the second-system effect, the smallest-sufficient-structure law, and the reversible-decision law, as procedure.

### R-PLAN-17 - Produce two viable options including the smallest

<a id="r-plan-17"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-17 |
| Group | C - Architecture choice |
| Strength | MUST |
| Enforces | LAW-P-09, LAW-P-15 |

**Rule.** Every consequential design decision MUST compare at least two viable options, and one of the two MUST be the smallest sufficient structure that could satisfy the ranked attributes. Straw-man options do not count as viable.

**Rationale.** A single option is a decision made by default, not by reasoning, and the second system effect thrives exactly where comparison is absent, because ambition is never asked what it costs. Requiring the smallest option to be present does double duty: it makes the simple choice visible when it wins, and it forces the larger options to justify their extra structure attribute by attribute rather than by plausibility.

**Verification.** The reviewer checks that the options section contains at least two designs, that the smallest is genuinely drawn and not a placeholder, and that the chosen option states why it beats the smallest.

**Good example.** Options: (1) streaming query plus chunked writer inside the existing service; (2) export service with a queue and a worker pool. Option 2 documents the operational cost it adds; option 1 is chosen with the queue deferred to a named trigger.

**Bad example.** Options: (1) build the export platform with queues and retries; (2) do nothing. Option 2 is a straw man, and the "comparison" legitimizes the platform.

**Edge case.** When only one structure is genuinely viable, the plan says so and shows the alternatives it rejected as non-viable, with reasons; the rule is satisfied by visible rejection, not by skipping the section.

### R-PLAN-18 - Rank the quality attributes before comparing options

<a id="r-plan-18"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-18 |
| Group | C - Architecture choice |
| Strength | MUST |
| Enforces | LAW-P-15 |

**Rule.** Before options are compared, the plan MUST list the quality attributes the design must satisfy: performance, security, maintainability, accessibility, cost, and operability among them, and MUST rank them. Options are then compared against the ranking, not against taste.

**Rationale.** Unranked attributes make every option win: each option is best at something, and the debate becomes a contest of emphasis. Ranking converts the comparison into arithmetic that can be audited, and it exposes the conflicts early, such as latency versus cost, while the resolution is still a planning choice rather than a production incident. The ranking also tells future readers why the odd option was chosen, which is the difference between a decision and a puzzle.

**Verification.** The reviewer checks that the ranking exists, that every option is scored against it, and that the decision names the attributes where the winner is weakest.

**Good example.** Ranking: operability over latency over cost for an internal batch job; the chosen option is the slower one that pages nobody at night.

**Bad example.** "Option B is more scalable." Scalable on which attribute, ranked where, against what load? The debate restarts every quarter.

**Edge case.** Attributes imposed externally, such as a compliance requirement, are ranked first and marked as constraints rather than preferences.

### R-PLAN-19 - Name the trade-offs for each option

<a id="r-plan-19"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-19 |
| Group | C - Architecture choice |
| Strength | MUST |
| Enforces | LAW-P-11 |

**Rule.** Each option in a comparison MUST state what it gives up. A trade-off statement names the attribute degraded, the party who pays, and the condition under which the trade becomes unacceptable.

**Rationale.** Trade-offs are the substance of architecture decisions, and they are also how reversibility gets priced: an option that degrades an attribute under foreseeable conditions is a one-way door to a painful place, and naming that at plan time is when the price is visible. Options presented without trade-offs are not options; they are sales, and the review is entitled to ask for the fine print.

**Verification.** The reviewer checks that every option carries at least one trade-off with the paying party and the unacceptable-condition clause, and that the chosen option's trade-offs are repeated in the decision record.

**Good example.** Option "single shared database schema": gives up isolation (platform team pays), becomes unacceptable when tenant count passes the noisy-neighbor threshold, estimated at ten tenants.

**Bad example.** "Option B has no significant downsides." Every reader past the first incident knows what that sentence costs.

**Edge case.** When a trade-off is unknowable, it is stated as an unknown with the experiment that would resolve it, and the option is graded accordingly.

### R-PLAN-20 - Choose the smallest sufficient structure

<a id="r-plan-20"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-20 |
| Group | C - Architecture choice |
| Strength | SHOULD |
| Enforces | LAW-P-02, LAW-P-09, LAW-P-15 |

**Rule.** When two options both satisfy the ranked attributes, the plan SHOULD choose the smaller one, and SHOULD record what future change would justify growing to the larger one.

**Rationale.** This is Gall's law, the second-system effect, and the smallest-sufficient-structure law converging on one default. Simple systems that work grow into complex systems that work; complex systems designed up front grow into complex systems that do not. The growth trigger is what keeps the choice honest: naming the change that would justify the larger structure turns "we were lazy" into "we were early", and it is the cheapest insurance against redesign by rumor.

**Verification.** The reviewer checks that the chosen option is the smaller of the viable ones, or that the deviation names the attribute the larger option satisfies that the smaller cannot, with evidence.

**Good example.** Chosen: in-process export with a streaming query. Growth trigger recorded: two concurrent exports saturating the web worker pool justifies the queue.

**Bad example.** Chosen: export platform with queue, workers, and an admin UI, because "we will need it eventually", with no trigger and no tenancy for the queue's first six months.

**Edge case.** Where the larger option is cheaper to operate despite more moving parts, the cost ranking decides; the rule defers to the attributes, not to lines of code.

### R-PLAN-21 - Design failure modes before trusting the happy path

<a id="r-plan-21"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-21 |
| Group | C - Architecture choice |
| Strength | MUST |
| Enforces | LAW-P-04 |

**Rule.** Every design MUST name its failure modes: what happens when the dependency is down, the input is malformed, the volume spikes, and the operator makes a mistake. Each failure mode MUST have a designed behavior, not just a hope.

**Rationale.** Observable behavior includes failure, and Hyrum's law says every observable behavior will be depended on: the error path that dumps a stack trace to users is a contract too. Designing failure modes is also where reversibility and operability get tested, because most one-way doors are opened by failures handled badly, not by happy paths handled well. A design with no failure section is a happy path with a costume on.

**Verification.** The reviewer checks for the failure section and picks two modes at random; each must state the system's behavior, the user-visible result, and the recovery path.

**Good example.** Failure: provider rate-limits. Behavior: requests queue with backoff, users see "queued" status, an alert fires at ninety percent of the cap, and the queue drains in under ten minutes.

**Bad example.** Failure handling: "we will handle errors appropriately." No modes, no behavior, no recovery; the review rejects it as unwritten.

**Edge case.** For prototypes, failure modes are still named but may be scoped: the plan says which modes are designed and which are consciously accepted for the experiment's lifetime.

### R-PLAN-22 - Define boundaries and the data that crosses them

<a id="r-plan-22"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-22 |
| Group | C - Architecture choice |
| Strength | MUST |
| Enforces | LAW-P-01 |

**Rule.** The design MUST name its component boundaries and, for each, the data that crosses it, the direction, and the contract format. A boundary without a named contract is not a boundary; it is a proposal.

**Rationale.** Boundaries are where Conway's law materializes: components are the seams where conversations end and contracts begin. Naming the crossing data is what makes a boundary reviewable, because a boundary that moves no data is decoration, and one that moves undefined data is a future incident. The exercise also surfaces accidental boundaries drawn along org lines that the design does not actually want.

**Verification.** The reviewer checks that each boundary in the design has a contract row: producer, consumer, payload, format, and versioning expectation. Rows missing any of the five fail.

**Good example.** Boundary: export service to storage; producer export writer, consumer nightly reconciler; payload: manifest JSON with row counts; format versioned with a minor-version rule.

**Bad example.** Diagram shows three boxes with arrows labeled "data". No contract, no versioning, and integration is scheduled to be "worked out later".

**Edge case.** Internal boundaries within one module may collapse contract rows to function signatures; the plan says which boundaries are internal.

### R-PLAN-23 - Give every boundary an owner or a stated coordination cost

<a id="r-plan-23"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-23 |
| Group | C - Architecture choice |
| Strength | MUST |
| Enforces | LAW-P-01 |

**Rule.** Every boundary in the design MUST have an owning team or person on each side, or MUST state the coordination cost of the boundary explicitly: the meetings, reviews, and release coupling it demands.

**Rationale.** Unowned boundaries are the most reliable predictor of integration pain, because nobody's day job includes maintaining the seam. Conway's law runs in both directions here: the boundary will either match a real conversation or it will create one, and the plan must choose knowingly. Stating the cost is what makes the choice a decision rather than an accident the org chart had anyway.

**Verification.** The reviewer checks each boundary row for owner names on both sides, or a coordination-cost note naming the standing interactions required.

**Good example.** Boundary: platform to product service; owners named on both sides; cost: one weekly API review and co-released contracts, already scheduled.

**Bad example.** Boundary between two services owned by two teams neither of which knows the other exists; the first integration meeting happens during a production incident.

**Edge case.** Single-team designs may name one owner for all boundaries; the cost note then covers the reviewer and release-cadence coupling that remain.

### R-PLAN-24 - Check the design against the communication map

<a id="r-plan-24"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-24 |
| Group | C - Architecture choice |
| Strength | SHOULD |
| Enforces | LAW-P-01 |

**Rule.** The plan SHOULD include a one-page comparison of the target design to the current team and communication structure, and SHOULD state, for each mismatch, whether the team will change, the design will change, or the friction is accepted and priced.

**Rationale.** A design the organization cannot express will be re-expressed for you, slowly and expensively, as the code decays toward the org chart. The comparison page is where the inverse Conway maneuver gets considered deliberately: sometimes moving a person is cheaper than maintaining a seam. Pricing accepted friction is what keeps the decision conscious; friction accepted silently is friction rediscovered every quarter.

**Verification.** The reviewer checks the comparison page exists, that each mismatch row has one of the three resolutions, and that accepted friction carries a cost line.

**Good example.** Design wants one owner for ingest; today two teams split it. Resolution: merge the two ingest subteams next quarter, interim cost is a joint review until then.

**Bad example.** Design assumes a dedicated platform team; none exists; nobody notices until the first on-call rotation where platform duties fall to whoever forgot to refuse.

**Edge case.** For solo projects the map is one person plus future hires; the plan states which boundaries are expected to survive the first hire.

### R-PLAN-25 - Classify each decision as one-way or two-way

<a id="r-plan-25"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-25 |
| Group | C - Architecture choice |
| Strength | MUST |
| Enforces | LAW-P-11 |

**Rule.** Every decision in the plan MUST be classified: one-way (hard to reverse once used) or two-way (reversible at roughly the cost of making it). The classification MUST appear in the decision record, with the reason for the grade.

**Rationale.** Reversibility is the variable that decides how much process a decision deserves, and it is invisible unless someone writes it down. One-way doors: public contracts, shipped data formats, storage schemas without migration paths, security defaults. Two-way doors: internal refactors, feature flags, most code. Grading wrong is expensive in both directions: process spent on two-way doors is waste, and speed on one-way doors is debt.

**Verification.** The reviewer checks the decision list for a reversibility grade on each row, and spot-checks the grades: any public contract marked two-way fails.

**Good example.** "Publish pagination as offset-based" graded one-way: external clients will depend on it; gets an ADR, a review, and a deprecation policy. "Extract validation module" graded two-way: internal, gets a one-line note.

**Bad example.** Every decision marked "reversibility still to be decided", which is how the team discovers the schema has no migration path during the first production migration.

**Edge case.** Decisions whose reversibility depends on adoption, such as an internal API later made public, are graded by the state they will reach, not the state they start in.

### R-PLAN-26 - Prefer the reversible option when evidence is thin

<a id="r-plan-26"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-26 |
| Group | C - Architecture choice |
| Strength | SHOULD |
| Enforces | LAW-P-11, LAW-P-02 |

**Rule.** When the evidence behind a design choice is thin, the plan SHOULD choose the reversible option and SHOULD record what evidence would justify committing to the irreversible one.

**Rationale.** Thin evidence means the choice is a guess, and guesses should be cheap to unmake. Choosing reversibility is not timidity; it is how Gall's law grows working simple systems and how one-way doors stay closed until the evidence for opening them is real. The recorded justification condition prevents the opposite failure: reversible choices that stay provisional forever, accumulating the operational cost of both options at once.

**Verification.** The reviewer checks that options chosen under thin evidence state their reversibility and carry the committing-evidence line.

**Good example.** Evidence is thin on read patterns, so the team ships read-through caching (removable behind a flag) and records that a month of access logs decides whether to commit.

**Bad example.** Evidence is thin, so the team rewrites the storage layer around an unproven data model; six weeks of data later, reversal costs the migration everyone dreads.

**Edge case.** When both options are irreversible, the plan escalates to experiments before the decision: WF-P-09's spikes exist for exactly this case.
## 6. Group D - Decomposition (R-PLAN-27 to R-PLAN-36)

<a id="group-d-decomposition"></a>

Decomposition turns a chosen design into work a team can finish and verify in pieces. The ten rules in this group enforce the vertical-slice discipline: slices that cut through the stack, demonstrate outcomes, fit in one to two days, and land in an order set by risk rather than by layer. They exist because horizontal decomposition, the default instinct, defers integration to the end where it is most expensive and least informative, and because unsized slices convert the estimation cone into a wall.

### R-PLAN-27 - Slice vertically through the stack

<a id="r-plan-27"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-27 |
| Group | D - Decomposition |
| Strength | MUST |
| Enforces | LAW-P-13 |

**Rule.** The plan MUST decompose work into vertical slices, each crossing every layer the outcome touches: interface, logic, storage. The plan MUST NOT decompose by layer, such as a database phase followed by an API phase followed by a UI phase.

**Rationale.** A vertical slice is the smallest unit that produces an observable outcome, which makes it the smallest unit that can be verified, demonstrated, and corrected. Layer-based phases integrate at the end, where every assumption across every pair of layers collides at once. Slicing vertically also prices the seams early: the first slice is where the walking skeleton discovers what the design underestimated.

**Verification.** The reviewer checks each slice for a user-visible or system-visible outcome and for coverage across the stack. A slice that touches only one layer fails unless it is explicitly a splice (see edge case).

**Good example.** Slice 1: one filter applied on the orders list end to end, UI control to query to result, demonstrable. Slice 2 adds date ranges; slice 3 adds bulk selection.

**Bad example.** Phase 1 builds all three filter backends, phase 2 builds all filter UIs; integration happens in week three and every assumption is wrong at once.

**Edge case.** Some slices are splices: a migration, a dependency upgrade, or a pipeline change. They are allowed when named as splices with their own verification, and they are capped by R-PLAN-28 like any other slice.

### R-PLAN-28 - Size each slice at one to two days

<a id="r-plan-28"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-28 |
| Group | D - Decomposition |
| Strength | MUST |
| Enforces | LAW-P-14 |

**Rule.** Each slice MUST be sized to roughly one to two person-days of work. A slice estimated beyond two days MUST be split; a slice under an hour SHOULD be batched with a neighbor.

**Rationale.** Slice size is the team's dial on the estimation cone: smaller slices mean more frequent real observations of velocity, which narrows the cone faster than any estimation technique. The one-to-two-day bound also caps the cost of being wrong, because a two-day slice that turns out misdirected costs two days, while a two-week slice misdirected costs the schedule. The bound is a default, not a religion, but deviations are visible and therefore discussable.

**Verification.** The reviewer checks the slice list for estimates and counts slices outside the bound; more than one in five out of bound fails the plan's review.

**Good example.** "Add status column to export manifest" is half a day and rides along with the manifest slice rather than being tracked separately.

**Bad example.** Slice 3, "build the reporting engine", estimated at nine days, sits unsplit while everyone quietly assumes someone else will slice it later.

**Edge case.** Where a slice cannot be split along outcomes, split along verification: the slice lands with one command passing, and the second half carries the next command.

### R-PLAN-29 - Make every slice independently verifiable

<a id="r-plan-29"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-29 |
| Group | D - Decomposition |
| Strength | MUST |
| Enforces | LAW-P-13 |

**Rule.** Each slice MUST have a verification that can run on its own, without other unfinished slices: a test, a command, or an observation. A slice whose verification depends on a later slice MUST be merged with it or re-cut.

**Rationale.** Independent verification is what makes slices individually landable and individually revertable, which is the property that keeps delivery ordered and recovery cheap. It also enforces honesty in decomposition: the attempt to state a standalone verification is where fake slices, those that only make sense inside a big bang, identify themselves and get fixed.

**Verification.** The reviewer reads each slice's verification line and asks whether it could pass today if that slice alone were implemented. Any slice answering no fails.

**Good example.** Slice "export returns row counts in the manifest" verifies by one curl against staging and a manifest check, with no dependency on the later reconciliation slice.

**Bad example.** Slice "wire the UI to the exporter" verifies only when the exporter lands in three weeks; it is actually half of one slice and must be re-cut.

**Edge case.** Pure refactor slices verify by characterization tests passing unchanged, which is independent verification even though no new behavior appears.

### R-PLAN-30 - Order slices by risk reduction and value

<a id="r-plan-30"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-30 |
| Group | D - Decomposition |
| Strength | MUST |
| Enforces | LAW-P-12 |

**Rule.** The slice order MUST be justified by risk reduction and value: the earliest slices must retire the largest unknowns or deliver the earliest outcomes. Cosmetic ordering, easiest first or by layer convenience, MUST be justified explicitly or fixed.

**Rationale.** Order is where the cheapest-experiment law does its work across the whole project. Unknowns retired early are cheap; unknowns retired late, after the design has hardened around them, are replans. Value early is what keeps stakeholders able to steer: a slice in week one gives feedback that a slice in week six cannot, no matter how well it is built. The rule makes the ordering argument a written one, which kills the silent scheduling politics.

**Verification.** The reviewer checks that slice one targets the biggest named unknown or the earliest outcome, and that each order change from the obvious convenience order has a one-line reason.

**Good example.** Slice 1 exports orders, the entity support hears about most weekly; the pagination unknown gets tested on the volume that matters, and value lands in week one.

**Bad example.** Slice 1 upgrades a library nobody asked about because it was on the way; the export lands in week three and the pagination unknown surfaces in week four.

**Edge case.** When two orderings are equally defensible, the plan picks the one that demos better and says so; the tie is real, and the tiebreak is allowed to be audience-driven.

### R-PLAN-31 - Land a walking skeleton first

<a id="r-plan-31"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-31 |
| Group | D - Decomposition |
| Strength | MUST |
| Enforces | LAW-P-02, LAW-P-13 |

**Rule.** Plans that create a new system, service, or pipeline MUST include a walking skeleton slice first: one request traversing every real seam, with real storage, real configuration, and a real deployment path. Mocked seams do not satisfy the rule.

**Rationale.** The skeleton proves the seams, and seams are where Gall's law and the uncertainty cone both bite: most integration surprises live in the places the design drew as arrows. A skeleton in week one surfaces them when moving a seam costs a day; the same surprise in week six costs a replan. Requiring real seams prevents the common fake skeleton that "works" against doubles and proves nothing but the doubles.

**Verification.** The reviewer checks slice one for end-to-end traversal of every named seam and for a deployment or run step that uses the real environment.

**Good example.** Slice 1: one order flows UI to API to queue to worker to table, deployed to staging with a real flag flip; the demo is watching the row appear.

**Bad example.** Slice 1 runs the pipeline against an in-memory queue and a fixture store, "to keep it simple"; the seams are first exercised in production readiness week.

**Edge case.** Internal tools with no deploy pipeline take the rule as "runs on the target machine by the target user"; the seam being proved is the environment itself.

### R-PLAN-32 - Name cross-slice dependencies explicitly

<a id="r-plan-32"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-32 |
| Group | D - Decomposition |
| Strength | MUST |
| Enforces | LAW-P-03 |

**Rule.** The plan MUST list the dependencies between slices: which slice consumes which slice's contract, and what blocks what. Parallelizable slices MUST be identifiable from the list, and any hidden dependency discovered during work MUST be added to it.

**Rationale.** Brooks's law operates through coordination, and coordination cost lives in dependency graphs that nobody wrote down. An explicit dependency list is what lets a plan answer "can two people work this week" with a fact instead of a shrug, and it is the artifact that makes adding people to a project survivable: newcomers enter through the dependency list, not through interruptions.

**Verification.** The reviewer checks the dependency list for coverage: every slice that references another slice's output appears in it, and the list marks at least one parallel lane where one exists.

**Good example.** Slices 3 and 4 both consume slice 2's manifest format; the list says so, and the manifest schema ships in slice 2 as the contract both build against.

**Bad example.** Two engineers pick two slices that both "just touch the exporter"; both modify the same manifest writer, and the second finds the first's rework in review.

**Edge case.** Linear plans with no parallelism are allowed but must say so explicitly, because "everything depends on everything" is a design smell, not a scheduling fact.

### R-PLAN-33 - Keep slice interfaces compatible during rollout

<a id="r-plan-33"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-33 |
| Group | D - Decomposition |
| Strength | SHOULD |
| Enforces | LAW-P-04 |

**Rule.** During rollout, slices SHOULD preserve the interfaces already depended on: existing callers, existing data readers, and existing integrations keep working between slices. Breaking changes SHOULD be explicit slices, planned, with migration steps and a cutoff.

**Rationale.** Hyrum's law applies mid-project as much as in production: by slice four, earlier slices, other teams, and production jobs already depend on the observable behavior slice one established. Compatibility is what keeps the mainline shippable at every slice boundary, which is the property that makes rollback and demo both possible. Explicit breaking slices keep the breaks where they can be reviewed instead of leaking them into incidental diffs.

**Verification.** The reviewer checks that each slice notes its interface impact, and that any deliberate break is its own slice with migration and cutoff steps.

**Good example.** The exporter changes response shape in slice 5: the slice ships both shapes behind a flag, migrates the two known callers, and schedules flag removal.

**Bad example.** Slice 5 renames a field "while it's in there"; a scheduled reconciliation job that read the old name fails silently the next night.

**Edge case.** Pre-1.0 systems with no external dependents may relax this to "mainline tests stay green", recorded as the compat bar in the plan.

### R-PLAN-34 - Define done for each slice before starting it

<a id="r-plan-34"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-34 |
| Group | D - Decomposition |
| Strength | MUST |
| Enforces | LAW-P-14 |

**Rule.** Before a slice starts, the plan MUST state what done means for it: the verification that passes, the demo that runs, and the artifact that lands, such as tests, a doc line, or a flag default. Done is written before work, never after.

**Rationale.** Defining done before starting is the cheapest estimate correction available: writing the done-clause is where hidden work, config, migration, tests, docs, surfaces while it is still a planning line rather than a surprise. It also narrows the estimation cone mechanically: a slice with a pass or fail definition produces a real data point on completion, and a plan of such slices produces real velocity within two weeks.

**Verification.** The reviewer checks that every slice row carries its done-clause and that no done-clause says "complete" or "finish" without naming the observable.

**Good example.** Done: orders CSV downloads from staging UI; 1M-row export completes in under 30 seconds; characterization test for column order lands in the suite.

**Bad example.** Done: "the export feature is done." Nobody can check it, so the slice ends when morale or the calendar says so, not when the work does.

**Edge case.** Research slices define done as a written answer with a recommendation, which is checkable even though no behavior ships.

### R-PLAN-35 - Demonstrate one slice per review cycle

<a id="r-plan-35"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-35 |
| Group | D - Decomposition |
| Strength | SHOULD |
| Enforces | LAW-P-13 |

**Rule.** The plan SHOULD schedule a demonstration at least once per review cycle, showing a slice running rather than describing it. A cycle ending with no demonstrable slice SHOULD trigger a decomposition review, not a longer status update.

**Rationale.** Demonstrations are the honest interface between the work and everyone steering it, and they are the practical enforcement of vertical slicing: only outcome-shaped work demos well. A cycle without a demo means slices have drifted into layers or splices, and catching that at cycle end costs a re-cut, while catching it at the end of the project costs the project.

**Verification.** The reviewer checks the plan's calendar for demo cadence and spot-checks that at least one recent slice produced an artifact a demo could show.

**Good example.** Every Thursday the team demos: week one shows one filtered export running on staging; week two shows the date-range slice; steering happens against running software.

**Bad example.** Six weeks of status decks with screenshots of diagrams; the first live demo happens at the "final" review, where the pagination assumption dies in front of the audience.

**Edge case.** Deep infrastructure phases demo differently: the demo is the drill, failover run, or migration rehearsal, planned as such in the slice's done-clause.

### R-PLAN-36 - Never merge a slice that fails its verification

<a id="r-plan-36"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-36 |
| Group | D - Decomposition |
| Strength | MUST (MUST NOT) |
| Enforces | LAW-P-05 |

**Rule.** A slice MUST NOT merge while its verification fails or has not run. Partial passes, "mostly works", and "will fix in the next slice" are all prohibited merge states. If the slice must land incomplete, its done-clause is renegotiated in writing first.

**Rationale.** The merge gate is where Goodhart's law is enforced in the team's favor: verification exists to measure behavior, and a merge that overrides it turns the verification into decoration, which then trains the team to ignore all verification. The renegotiation clause is the pressure valve: sometimes reality shows the done-clause was wrong, and rewriting it openly is legitimate. Silently shipping past it is not.

**Verification.** The reviewer checks merge history against the slice list: any merge whose verification is failing or unrecorded fails the audit, regardless of intent.

**Good example.** The 30-second export target fails at 41 seconds; the slice stays open, the team optimizes or renegotiates the target in the plan, and the renegotiation is dated.

**Bad example.** "Merging now; tests are flaky, will fix tomorrow." Flakiness becomes the suite's personality, and "red is fine" spreads from slice to slice.

**Edge case.** Emergency hotfixes may bypass the gate; the bypass is recorded the same day with the verification that will close it.

## 7. Group E - Verification definition (R-PLAN-37 to R-PLAN-44)

<a id="group-e-verification-definition"></a>

Verification definition is where plans stop being intentions and become checkable claims. The eight rules in this group require each slice to carry a verification method stated before work starts, acceptance criteria written as observable behavior, baselines measured rather than assumed, and refuting evidence named rather than ignored. The group's law is Goodhart's: verification exists to measure behavior, and every rule here exists to keep the measure honest, reproducible, and resistant to becoming a target or a decoration.

### R-PLAN-37 - State a verification method before work starts

<a id="r-plan-37"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-37 |
| Group | E - Verification definition |
| Strength | MUST |
| Enforces | LAW-P-14 |

**Rule.** Every slice MUST state its verification method before any work on it starts. The method names the test, command, or observation that will pass, and where it will run. Work started without a stated verification is unverified by definition.

**Rationale.** Stating verification first is what makes a slice's completion decidable instead of negotiable, and it is the single highest-leverage step in the whole planning workflow: the attempt to write the method surfaces hidden steps, missing fixtures, and unclear outcomes while they are still cheap. Estimation accuracy also improves mechanically, because slices with stated verification produce completion data the cone can actually use.

**Verification.** The reviewer checks that each slice row has a verification line dated before the slice's start date. Missing or retrofitted verifications fail.

**Good example.** Verification stated on Monday: "curl staging export endpoint; assert manifest row count matches DB count for a 10k-row sample; runs in CI job export-smoke nightly."

**Bad example.** Verification invented at review time: "we checked it works." Checked how, where, and against what? The slice has no completion condition, only a claim.

**Edge case.** For exploratory slices, the stated method is the question the spike answers and the artifact the answer lands in; that is the verification.

### R-PLAN-38 - Write acceptance criteria as observable behavior

<a id="r-plan-38"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-38 |
| Group | E - Verification definition |
| Strength | MUST |
| Enforces | LAW-P-05 |

**Rule.** Acceptance criteria MUST be written as observable behavior with thresholds: what an observer sees or measures, under what conditions, with what numbers. Adjectives without measurements, such as "fast", "robust", "better", are prohibited in criteria.

**Rationale.** Observable criteria are the only kind that two people can apply the same way, which is what makes them usable at review, at demo, and at regression time. Measured criteria also expose Goodhart pressure early: a threshold someone can move by redefining the measurement is a target waiting to corrupt, and it is better to notice that while writing the criterion than while defending the metric in a quarter.

**Verification.** The reviewer samples three criteria and applies them: each must name the observation, the condition, and the threshold, and at least one threshold must be a number a machine could check.

**Good example.** "A 1M-row export completes in under 30 seconds on staging, measured by the export job log, and returns a manifest whose row count equals the database count."

**Bad example.** "The export should be fast and reliable." Fast for whom, reliable how, measured where? The criterion cannot pass or fail, so it cannot steer.

**Edge case.** Subjective criteria are legitimate for aesthetic work, but they name the judge and the instrument, such as "passes the accessibility review checklist by the design owner".

### R-PLAN-39 - Prefer automated verification over manual checking

<a id="r-plan-39"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-39 |
| Group | E - Verification definition |
| Strength | SHOULD |
| Enforces | LAW-P-05 |

**Rule.** Where a verification can run automatically, the plan SHOULD specify it as an automated check: a test in the suite, a CI job, or a scheduled probe. Manual verification SHOULD be reserved for what only a human can judge, and SHOULD name the judge.

**Rationale.** Automated verification is what makes Goodhart's law survivable: it measures the same way every time, it cannot be talked past, and it keeps measuring after everyone has stopped thinking about it. Manual checks decay into ceremony precisely because they cost attention every time, so criteria that can be automated but are left manual tend to stop being run rather than being run badly. The named-judge rule keeps the manual residue honest instead of orphaned.

**Verification.** The reviewer checks that verifications capable of automation are specified as commands or tests, and that each manual verification names who judges and with what instrument.

**Good example.** Row-count equality and 30-second latency are CI assertions; the layout judgment stays manual with the design owner and the checklist named.

**Bad example.** "Verify manually after each deploy that exports look right." After the third deploy it is skipped; after the tenth it is forgotten, and regression arrives with applause.

**Edge case.** Under time pressure, a manual check may stand in for an automation gap, but the plan records the automation as a named follow-up slice.

### R-PLAN-40 - Measure the baseline before claiming improvement

<a id="r-plan-40"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-40 |
| Group | E - Verification definition |
| Strength | MUST |
| Enforces | LAW-P-05 |

**Rule.** Any plan claiming a performance, cost, or quality improvement MUST record the baseline measurement before work starts: the current number, the measurement method, the environment, and the date. Comparisons without baselines MUST NOT be claimed as improvements.

**Rationale.** A baseline is the difference between engineering and testimony. Without it, "twice as fast" is unfalsifiable, and the claim survives on confidence, which is exactly the channel Goodhart's law corrupts. Baselines also reprice the work: many performance plans die at measurement, where the bottleneck turns out to be elsewhere, and that discovery costs a query at plan time and a quarter of rework after ship time.

**Verification.** The reviewer checks that each improvement claim cites a baseline with method, environment, and date, and that the method matches the one the improvement will be judged with.

**Good example.** Baseline: median export time 84 seconds on staging, sampled over 40 runs via the job log, recorded 2025-04-10; target and post-change runs use the same sampler.

**Bad example.** "The new query is much faster than the old one." Faster in the developer's local dataset on a Tuesday, apparently.

**Edge case.** When no baseline can be captured, because the system does not exist yet, the plan states the first measurement as a named slice and marks all improvement claims provisional until it lands.

### R-PLAN-41 - Make verification repeatable and environment-explicit

<a id="r-plan-41"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-41 |
| Group | E - Verification definition |
| Strength | MUST |
| Enforces | LAW-P-06 |

**Rule.** Every verification MUST be repeatable: another person running the same command in the same named environment gets the same result. Verifications MUST name their environment, and a verification that runs only on one machine MUST NOT be cited as evidence of done.

**Rationale.** Repeatability is what lets a reviewer, a future engineer, or an incident commander re-run the truth, and environment naming is where repeatability usually dies: works-on-my-machine results are personal observations, not evidence. This rule also serves Hyrum's law on the internal scale: undocumented environment assumptions are observable behavior someone downstream will depend on, usually by copying the command into a runbook.

**Verification.** The reviewer re-runs one verification command per plan, in the named environment, and compares results. A command that cannot be re-run fails the plan review.

**Good example.** Verification: "run `make verify-export ENV=staging` after seeding via `scripts/seed_export.py`; seeded fixture is versioned in the repo."

**Bad example.** Verification: "works locally with my database dump." The dump is unversioned, the machine is unrepeatable, and the claim retires with the laptop.

**Edge case.** Verifications that require production data take the anonymized-subset path and name the approver; "production only" is the failure mode, not a method.

### R-PLAN-42 - Verify failure paths, not only the happy path

<a id="r-plan-42"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-42 |
| Group | E - Verification definition |
| Strength | SHOULD |
| Enforces | LAW-P-04 |

**Rule.** Verification plans SHOULD include the failure modes the design named: dependency down, malformed input, volume spike, and operator error. Each verified failure path states the observable result the user and the operator would see.

**Rationale.** Failure paths are where the design's promises are actually kept, and they are the paths Hyrum's law punishes hardest, because users depend on error behavior as surely as on success behavior. Verifying them also rehearses recovery, which is the difference between a designed failure mode and a written wish. A verification plan that passes only happy paths certifies the demo, not the system.

**Verification.** The reviewer maps the design's failure modes to verification rows; any mode with no verification row fails, and verified rows must state the user-visible result.

**Good example.** Verification: "kill the provider credentials in staging; UI shows queued state within 5 seconds; alert fires; queue drains after credential restore, observed twice."

**Bad example.** Verification covers the successful export; the rate-limited path is first observed in production on the busiest Monday of the quarter.

**Edge case.** For prototype work, verify the two failure modes the demo cannot survive and record the rest as accepted for the prototype's lifetime.

### R-PLAN-43 - Include rerunnable verification commands in the plan

<a id="r-plan-43"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-43 |
| Group | E - Verification definition |
| Strength | MUST |
| Enforces | LAW-P-14 |

**Rule.** The plan MUST contain the actual commands for its verifications: seed, run, and assert, written to be copied and run. Prose descriptions of what someone could command do not satisfy the rule.

**Rationale.** Commands are the executable form of the plan's claims, and their presence is what turns the plan into an instrument: reviewers re-run instead of re-debating, and new engineers reproduce instead of interviewing. The cone of uncertainty also narrows through this artifact, because writing commands forces the plan to name fixtures, seeds, and assertable outputs, which is where vague slices fail to materialize into anything runnable.

**Verification.** The reviewer copies at least one verification command from the plan and runs it in the named environment; success or a documented expected failure both count as passing the rule.

**Good example.** Plan contains: `scripts/seed_export.py --rows 1000000` then `curl -s $STAGING/export/orders | jq -e '.rows == 1000000'` then `make assert-latency LIMIT=30`.

**Bad example.** Plan says "verify the export produces a correct manifest via the standard tooling." No command exists; each reviewer invents a different one, and none matches the author's.

**Edge case.** UI-only verifications take scripted interaction, such as a browser test snippet, so that the command requirement is met even where the interface is human.

### R-PLAN-44 - State the evidence that would refute the plan

<a id="r-plan-44"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-44 |
| Group | E - Verification definition |
| Strength | MUST |
| Enforces | LAW-P-06 |

**Rule.** The plan MUST state, in one short section, the observations that would refute its central assumptions: the numbers, events, or behaviors that, if seen, mean the plan is wrong and must be revisited. Each refuting observation names where it would be seen and who watches for it.

**Rationale.** Plans that cannot be wrong cannot be right, only believed. Naming refuting evidence converts the plan from a position into a bet, and it is what makes early reversal possible: the refuting observations are the tripwires that catch a wrong plan at the cheapest moment. The named watcher matters because tripwires without owners are decoration; someone must be looking, or the evidence arrives as an incident.

**Verification.** The reviewer checks the section exists, contains at least two concrete observations, and that each names its source and its watcher. Vague refuters, "if it does not work out", fail.

**Good example.** Refuting evidence: staging 1M-row export over 30 seconds after pagination lands, or manifest row mismatches above 0.1 percent in weekly reconciliation; watched by the slice 4 owner.

**Bad example.** "If the approach does not work, we will adjust." Nothing named, nothing watched, and the first sign of failure is the escalated one.

**Edge case.** For short plans, the refuting-evidence section can be three lines; the requirement is concreteness, not length.
## 8. Group F - Risk (R-PLAN-45 to R-PLAN-52)

<a id="group-f-risk"></a>

Risk rules exist because uncertainty is the planning phase's real subject matter: a plan is a set of bets, and unlisted bets are the ones that get called at the worst moment. The eight rules in this group require every risk to have an owner, every material risk to have a cheap experiment, every experiment to have a timebox, irreversible steps to have gates, and the whole register to stay visible while the work happens. They turn the planning fallacy and Hofstadter's law from background radiation into managed inventory.

### R-PLAN-45 - Give every risk a named owner

<a id="r-plan-45"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-45 |
| Group | F - Risk |
| Strength | MUST |
| Enforces | LAW-P-06 |

**Rule.** Every risk in the plan MUST carry a named owner, a person, not a team alias. The owner is responsible for tracking the risk, running its experiment, and escalating when the trigger conditions in R-PLAN-51 fire.

**Rationale.** Owned risks get watched; unowned risks get discovered. The planning fallacy operates through diffusion: everyone mildly worried, nobody assigned, so the worry never becomes work until it becomes an incident. A named owner converts the risk into a task with a face on it, and the naming itself is cheap enough that refusing to name anyone is itself a signal the plan does not believe the risk is real.

**Verification.** The reviewer checks each risk row for a person's name. Team names, group inboxes, and unnamed placeholders all fail; shared ownership is allowed but must still name a lead.

**Good example.** Risk: provider rate limits unknown at target volume. Owner: R. Silva, who owns the integration slices and will run the staging load probe.

**Bad example.** Risk register says "the platform team should look at rate limits eventually." Nobody looks; the first rate-limit event is a production incident with an audience.

**Edge case.** When the true owner is outside the planning team, the plan records the external owner and the internal watcher, because a risk you cannot assign is a risk you must observe.

### R-PLAN-46 - Pair every material risk with the cheapest experiment

<a id="r-plan-46"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-46 |
| Group | F - Risk |
| Strength | MUST |
| Enforces | LAW-P-12 |

**Rule.** Every risk graded material MUST be paired with the cheapest experiment that would settle it: a query, an interview, a load probe, a spike. Building the feature itself MUST NOT be offered as the experiment while a cheaper instrument would answer the question.

**Rationale.** This is the cheapest-experiment law applied to the risk register. Most uncertainties yield to instruments far cheaper than delivery: logs answer volume questions, staging answers load questions, five users answer usability questions. Offering the feature as its own experiment is how projects spend the delivery budget to buy knowledge they could have had for a day, and it defers the knowledge to the moment when being wrong is most expensive.

**Verification.** The reviewer checks each material risk for its experiment and prices it; any experiment whose cheapest version is "build it and see" fails unless the plan shows why no cheaper instrument exists.

**Good example.** Risk: unknown peak-day export volume. Experiment: one SQL query over last quarter's logs for export-sized requests; ten minutes, settles the pagination decision.

**Bad experiment offered.** Risk: same. Experiment: "ship and watch." That is a production incident with a control group of one.

**Edge case.** When only the real environment can answer, the experiment is a staged probe of the real environment, still far cheaper than the feature, and the plan says why reality is the only instrument.

### R-PLAN-47 - Timebox uncertainty resolution

<a id="r-plan-47"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-47 |
| Group | F - Risk |
| Strength | SHOULD |
| Enforces | LAW-P-07 |

**Rule.** Uncertainty resolution work, spikes, probes, evaluations, SHOULD be timeboxed with kill criteria written before the box starts. A spike SHOULD end at its timebox with an answer, not with a request for more time, and a second box requires a recorded reason.

**Rationale.** Hofstadter's law applies to research as much as delivery: uncertainty work expands to fill available time, even accounting for the expansion. Timeboxes convert unbounded curiosity into bounded cost, and kill criteria are what make the box meaningful, because ending a spike without them feels like wasting the effort spent, which is exactly the feeling that keeps dead ends alive. The second-box rule keeps extension honest: extending is a decision, recorded, not a default.

**Verification.** The reviewer checks each spike row for its timebox, its kill criteria, and its written answer artifact; spikes with open-ended duration fail.

**Good example.** Spike: can the provider deliver 50 rows per second sustained? Box: one day. Kill criteria: if sustained throughput is under 30 rows per second by midday, stop and plan cursor pagination instead. Answer: written in the spike note with measured numbers.

**Bad example.** "Exploring the provider integration, two weeks-ish." Two weeks becomes four; the answer arrives as an opinion, not a measurement, and the deadline burned with it.

**Edge case.** Genuinely deep unknowns may need several boxes, but each box re-states the question, because a spike that forgets its question becomes feature work in disguise.

### R-PLAN-48 - Integrate the risky parts first

<a id="r-plan-48"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-48 |
| Group | F - Risk |
| Strength | MUST |
| Enforces | LAW-P-03 |

**Rule.** The plan MUST schedule integration of the riskiest seams first: new dependencies, new contracts, cross-team boundaries, and anything with unknown behavior at volume. Saving integration for last MUST NOT be the plan anywhere the risk list names a seam.

**Rationale.** Integration is where coordination cost concentrates, which makes it Brooks's law's favorite feeding ground: the more people and parts involved, the later the integration, the bigger the collision. Integrating the risky seams first is the cheapest possible arrangement, because it puts the surprises while the design is still soft and the calendar still has room. A plan that integrates last has, in effect, scheduled its replan for the week it can least afford one.

**Verification.** The reviewer maps each named risky seam to the slice order; any risky seam first integrated in the final third of the plan fails, unless the plan proves the seam is low-risk by evidence.

**Good example.** The provider integration, the one seam with unknown throughput, is slice 2; by week two the team knows the real rate limits and the rest of the plan is built on measured facts.

**Bad example.** Provider integration is slice 9, after the UI, the queue, and the manifest format are all fixed; the provider's actual latency profile invalidates three of the fixed decisions.

**Edge case.** When the risky seam cannot be exercised without other work, a skeleton probe of the seam, R-PLAN-31's walking skeleton narrowed, satisfies the rule.

### R-PLAN-49 - Put gates on irreversible steps

<a id="r-plan-49"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-49 |
| Group | F - Risk |
| Strength | MUST |
| Enforces | LAW-P-11 |

**Rule.** Every irreversible step in the plan, schema cutovers, public contract publishes, data deletions, vendor commitments, MUST have a gate: a defined pre-condition check, a rehearsal, an approval, or a rollback test, run before the step is taken. Ungated one-way doors MUST NOT appear in an approved plan.

**Rationale.** One-way doors are where plans die permanently rather than temporarily, so the process they deserve is concentrated at the door: prove the rollback exists before the migration runs, rehearse the cutover on a snapshot before it runs on production, get the sign-off before the contract freezes. Gates convert reversibility from a hope into a tested property, and they are cheap relative to the cost of the first time a one-way door turns out to have been mislabeled.

**Verification.** The reviewer lists the plan's one-way doors from R-PLAN-25's classifications and checks each for a gate row; a door without a gate fails the plan review.

**Good example.** Schema migration gate: the migration runs against a staging snapshot of production size, the rollback script is timed, and the rehearsal result is linked before the production window is booked.

**Bad example.** Migration runs Friday afternoon with rollback "probably fine"; the probably is discovered to be false at 6 pm, with the weekend as the recovery plan.

**Edge case.** Steps that are irreversible only above a threshold, such as deleting rows older than N days, gate on the threshold: the gate is the dry run that prints what would be deleted.

### R-PLAN-50 - Estimate with ranges and confidence, not points

<a id="r-plan-50"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-50 |
| Group | F - Risk |
| Strength | SHOULD |
| Enforces | LAW-P-06, LAW-P-14 |

**Rule.** Estimates in the plan SHOULD be ranges with stated confidence, such as "three to five days at eighty percent", anchored to an outside view: how long similar work has taken this team before. Point estimates without confidence SHOULD appear only where the work is fully known.

**Rationale.** Point estimates invite two failures at once: the planning fallacy, because the point is the optimistic scenario wearing a number, and Goodhart's law, because the point becomes the target the delivery is graded against regardless of what the work needed. Ranges with confidence communicate the cone honestly, and the outside-view anchor is the only correction with evidence behind it: what similar work actually took beats what this work is imagined to take.

**Verification.** The reviewer checks that slice estimates carry ranges and confidence, and that at least one anchor references past work: a ticket, a slice history, or a team memory written down.

**Good example.** "Export slices: two to four days each at eighty percent; anchored to the three similar exporter slices last quarter, which averaged three days."

**Bad example.** "Two days per slice." Said with confidence, believed with relief, and rediscovered as five when the provider's sandbox behaves unlike its documentation.

**Edge case.** Brand-new teams without history say so explicitly and widen ranges until real velocity data arrives, usually within the first two slices.

### R-PLAN-51 - Define the triggers that force a replan

<a id="r-plan-51"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-51 |
| Group | F - Risk |
| Strength | MUST |
| Enforces | LAW-P-07 |

**Rule.** The plan MUST define trigger conditions that force a replan: specific observations, such as a measurement crossing a threshold, an experiment failing, or a velocity miss of a stated size, that move the team from execution back to planning. Trigger checks MUST be scheduled, not left to memory.

**Rationale.** Hofstadter's law is survived by teams that replan early and cheaply, and triggers are what make early replanning mechanical instead of heroic. Without named triggers, the team sails on the original plan through accumulating contrary evidence, because changing course mid-project carries social cost that only a pre-agreed condition can justify. Triggers are also the refuting-evidence section of the plan given a schedule, which is what makes the section operational rather than philosophical.

**Verification.** The reviewer checks for the trigger section, confirms at least two triggers are concrete and measurable, and finds the scheduled check-in where they are reviewed.

**Good example.** Triggers: staging 1M-row export over 45 seconds after slice 3; weekly velocity under half of plan for two consecutive weeks; provider sandbox differing from production twice. Check: Fridays, fifteen minutes.

**Bad example.** "We will replan if things go badly." Things go badly gradually, then suddenly, and the first official badness is the escalation meeting.

**Edge case.** Short plans may fold triggers into the risk register rows; the schedule check still exists, even if it is the demo meeting.

### R-PLAN-52 - Keep the risk register visible through delivery

<a id="r-plan-52"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-52 |
| Group | F - Risk |
| Strength | SHOULD |
| Enforces | LAW-P-06 |

**Rule.** The risk register SHOULD live where the team works, not in a planning document's appendix, and SHOULD be reviewed at the scheduled cadence with rows closed only by evidence. A register that has not changed in two cycles SHOULD be treated as unwatched and re-grounded.

**Rationale.** Risks evolve as evidence arrives, and a register frozen at planning time is a museum of the plan's birth assumptions. Visibility is what makes the register functional: a risk reviewed weekly gets its experiment run, while a risk reviewed never gets its incident run. The staleness check is the honest part: an unchanged register usually means nobody is looking, not that nothing changed, and re-grounding it is cheaper than the surprise.

**Verification.** The reviewer checks the register's location and its change history across recent cycles; a register with no updates in two scheduled reviews fails the audit.

**Good example.** Register lives in the team's board as a standing column; Friday review closes "volume unknown" with the measured number and opens "pagination under measured volume" with its probe.

**Bad example.** Register last touched at plan approval; the provider outage risk, listed there, was never paired with a contact or a fallback, and arrives as a surprise two months later.

**Edge case.** Very short projects may close the register at demo time, but the closure is a reviewed decision, not a drift into silence.

## 9. Group G - Decision records (R-PLAN-53 to R-PLAN-60)

<a id="group-g-decision-records"></a>

Decision records are how a planning phase's conclusions survive contact with staff turnover, quarterly pressure, and relitigation. The eight rules in this group require consequential decisions to be recorded with context and options, linked from the code they govern, superseded rather than overwritten, and reviewable on a stated date. They exist because a decision without a record will be made again, worse, by people who were not in the room, and because Chesterton's fence is impossible to honor when nobody wrote down why the fence exists.

### R-PLAN-53 - Record every consequential decision as a decision record

<a id="r-plan-53"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-53 |
| Group | G - Decision records |
| Strength | MUST |
| Enforces | LAW-P-08, LAW-P-11 |

**Rule.** Every consequential decision, architecture choices, contract shapes, schema designs, vendor selections, security defaults, MUST be recorded in a decision record containing context, options, decision, consequences, owner, and review date. Consequential means: hard to reverse, or likely to be re-debated.

**Rationale.** The record is what turns a decision into an asset: it carries the context that made the choice sensible, which is exactly the context that evaporates first. Records also serve the reversible-decision law administratively, because a decision with a review date is by construction a door that is checked rather than forgotten. Unrecorded consequential decisions relitigate on every team change, and the relitigation is usually worse, because it happens without the original constraints in view.

**Verification.** The reviewer lists the plan's consequential decisions and checks each has a record with all six fields. Any consequential decision without a record blocks approval.

**Good example.** "Offset pagination" decision recorded: context (public API, clients script pages), options (offset, cursor), decision and reasons, consequences (deep-page cost), owner, review at ten tenants.

**Bad example.** Pagination was chosen in a hallway in March; in September a new engineer "fixes" it to cursor-based, and two client scripts break silently.

**Edge case.** Decisions made by an upstream team and inherited rather than chosen are recorded as adopted records, with the upstream link; the team still owns the consequence.

### R-PLAN-54 - Compare at least two options in every decision record

<a id="r-plan-54"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-54 |
| Group | G - Decision records |
| Strength | MUST |
| Enforces | LAW-P-09 |

**Rule.** Every decision record MUST contain at least two options that were genuinely considered, including the smallest sufficient one, with the reason the loser lost. Records with a single option are not decisions; they are announcements.

**Rationale.** The options section is what gives the record its argumentative value: it shows a future reader what the decision was up against, which is the only way to judge whether new evidence actually changes the verdict. It is also the second-system effect's structural brake, because writing the simple option down and saying why it lost forces the ambition to pay rent in text, at decision time, when the rent is still affordable.

**Verification.** The reviewer checks each record for two options with loss reasons. Options that exist only to be dismissed, the straw-man check from R-PLAN-17, do not count.

**Good example.** Record compares in-process export against queue-based export; the loser's reason ("no current concurrency need; queue adds operational surface") is exactly what the future reader needs at review time.

**Bad example.** Record says "we will use a queue" with no alternative, no reason, and no price; the review date arrives and nobody can reconstruct why the queue exists.

**Edge case.** When an option was considered and discarded before the record was written, it still belongs in the record; discarded-in-the-hallway options are the ones that come back.

### R-PLAN-55 - Link the decision record from the code it governs

<a id="r-plan-55"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-55 |
| Group | G - Decision records |
| Strength | MUST |
| Enforces | LAW-P-08 |

**Rule.** Every decision record MUST be discoverable from the artifact it governs: a comment in the module, a line in the README, a note in the schema, or a link in the public API description. Records that live only in a docs tree nobody walks are treated as unrecorded.

**Rationale.** Chesterton's fence requires the reasoning to be present where the fence is encountered. An engineer about to refactor the pagination logic needs the offset-versus-cursor reasoning in the path of the work, not three levels down a documentation site they had no reason to visit. The link is what converts the record from a document into a working part of the codebase, and it is the difference between decisions that hold and decisions that get quietly overridden.

**Verification.** The reviewer picks two records and finds, from the governed artifact alone, a navigable path to each record within a minute. Paths that require tribal knowledge fail.

**Good example.** The export module's header comment links to the streaming-versus-queue record, and the record's review date is visible there where the next refactor will start.

**Bad example.** The record lives in `/docs/adr/017-export.md`; the engineer rewriting the exporter in November never finds it, and the queue is reintroduced with great enthusiasm.

**Edge case.** When a decision governs many artifacts, the record links from the central entry point, such as the service README, and the plan says which entry point that is.

### R-PLAN-56 - Supersede decisions; never overwrite them

<a id="r-plan-56"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-56 |
| Group | G - Decision records |
| Strength | MUST |
| Enforces | LAW-P-08 |

**Rule.** When a decision changes, the old record MUST be marked superseded with a link to the new one, and the new record MUST reference what it replaces. Editing a decision record in place, erasing the prior decision, is prohibited.

**Rationale.** Decision history is institutional memory, and it is the raw material of the outside view: how often decisions reverse, why they reversed, and what that reversal cost are exactly the reference data that improve the next estimate. Overwriting erases the data and, worse, erases the evidence that reversals happen, which trains the team to treat every current decision as permanent. Supersession also keeps old links valid, which matters because R-PLAN-55's links are everywhere.

**Verification.** The reviewer checks a superseded record of their choice: the old record shows its superseded status and forward link; the new record cites what changed and why.

**Good example.** Record 17 (offset pagination) is marked "superseded by 24 (cursor pagination)" after tenancy growth; record 24 explains the deep-page costs that forced the change.

**Bad example.** Record 17 is silently rewritten to say cursor, always has; the two client scripts built on offset semantics now disagree with the documentation about who is wrong.

**Edge case.** Typo and clarity edits may be made in place; any change to context, decision, or consequences is a supersession, not an edit.

### R-PLAN-57 - Put a review date on reversible decisions

<a id="r-plan-57"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-57 |
| Group | G - Decision records |
| Strength | SHOULD |
| Enforces | LAW-P-11 |

**Rule.** Decision records for reversible choices SHOULD carry a review date, the condition that would justify revisiting, and what evidence would change the verdict. Reversible decisions without review dates SHOULD be treated as drift risks in the audit.

**Rationale.** Reversible decisions are cheap to make and, unmanaged, cheap to accumulate: a stack of provisional choices is its own architecture, made of defaults nobody chose twice. The review date is what keeps the provisional from becoming permanent by inertia, and the evidence clause is what keeps the review from being a mood check. This rule is the administrative half of the reversible-decision law: two-way doors are moved through quickly and revisited on schedule.

**Verification.** The reviewer checks reversible records for the three fields: date, revisit condition, and change evidence. Missing fields are graded as minors and batched.

**Good example.** In-process export record: review at second concurrent exporter or 2025-10-01, whichever first; the evidence that would move it to a queue is sustained worker saturation.

**Bad example.** "Temporary" in-process choice from 2023, reviewed never, now load-bearing for four callers, and unmovable in practice though reversible on paper.

**Edge case.** Irreversible decisions may also carry review dates, but their review questions differ: not "should we change" but "did the consequences we predicted arrive".

### R-PLAN-58 - Record rejected options with the reason they lost

<a id="r-plan-58"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-58 |
| Group | G - Decision records |
| Strength | MUST |
| Enforces | LAW-P-06 |

**Rule.** Every rejected option in a decision record MUST carry the specific reason it lost, tied to the ranked attributes or the constraints of the moment. "We decided against it" is not a reason, and records containing it fail this rule.

**Rationale.** Rejected options with reasons are the highest-value content a record has, because they are what stop the same debate from recurring with the same parties and no new information. They are also the reference class in miniature: reasons tied to attributes and constraints show future readers exactly what would have to change for the option to win, which is how reversals happen efficiently when they should happen at all.

**Verification.** The reviewer reads the rejected options and checks each reason names a ranked attribute, a constraint, or a measured cost. Vague rejections fail; the record goes back for one pass.

**Good example.** Cursor pagination lost: "worst fit for the named ordering use case; clients need random page access, and cursor page-N is unsupported." The future reader knows precisely what would overturn it.

**Bad example.** Cursor pagination lost: "we felt offset was simpler." The feeling is unreconstructable, so the debate returns quarterly with feeling on both sides.

**Edge case.** Options rejected for political or vendor reasons say so plainly; honesty in the record is what makes the review date meaningful when the politics change.

### R-PLAN-59 - Do not relitigate a recorded decision without new evidence

<a id="r-plan-59"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-59 |
| Group | G - Decision records |
| Strength | MUST (MUST NOT) |
| Enforces | LAW-P-08 |

**Rule.** A recorded decision MUST NOT be reopened in review or planning unless the opener presents new evidence, a changed constraint, or a failed review-date condition. Disagreement with the original decision is not grounds; the record exists precisely to arbitrate between today's taste and yesterday's reasoning.

**Rationale.** Relitigation is Goodhart's law applied to meeting time: every reopening consumes the team's scarcest resource to re-derive conclusions that a document already holds. The rule does not protect bad decisions; it routes their correction through the record, which is where the burden of proof lives. New evidence, changed constraints, and failed review conditions are legitimate openers precisely because they change the record's context, not just its verdict.

**Verification.** The reviewer checks reopened-decision discussions for their opener: the new evidence, constraint change, or review-date condition is linked. Reopenings without one are closed by pointing at this rule.

**Good example.** "Record 17's deep-page cost has arrived: tenant count hit the threshold it named. Reopen under the review-date condition." The reopening is granted and efficient.

**Bad example.** "I never liked the offset choice; can we do cursors?" The answer is the record, and the answer costs the meeting one minute instead of one afternoon.

**Edge case.** New team members may request a record walkthrough without triggering relitigation rules; teaching the record's context is different from contesting its verdict.

### R-PLAN-60 - Keep each decision record to one readable page

<a id="r-plan-60"></a>

| Field | Value |
| --- | --- |
| ID | R-PLAN-60 |
| Group | G - Decision records |
| Strength | SHOULD |
| Enforces | LAW-P-01 |

**Rule.** Each decision record SHOULD fit on one page and SHOULD be readable by a newcomer without a meeting: context, options, decision, consequences, owner, review date, in that order. Records needing appendices SHOULD link them rather than inline them.

**Rationale.** A record nobody reads is a record that does not exist, and length is the main reason records stop being read. The newcomer-readability test is Conway's law in miniature: the record is a communication artifact, and it works when it transmits context across the team boundary it will most often face, which is a new person encountering an old choice. One page also forces the options section to carry reasons, not transcripts.

**Verification.** The reviewer opens three records cold and restates, in one sentence each, what was decided and why. Any record that cannot be restated cold fails and is trimmed.

**Good example.** Record 24: half a page; a newcomer reads it and can explain why cursors won and what would move it back.

**Bad example.** Record 17 grew to eleven pages of meeting transcripts; nobody has read it since the quarter it was written, and its review date passes unnoticed twice.

**Edge case.** Genuinely complex decisions, security architectures with threat models, may link the deep material; the one-page record remains the entry point, not the dump.
## 10. Waivers and exceptions

<a id="waivers-and-exceptions"></a>

A waiver is how the catalog stays honest under pressure. Rules that cannot be waived get ignored instead, and ignored rules are worse than waived ones, because the ignore is invisible while the waiver is a record. Every waiver names the rule set aside, the reason, the compensating observation the team will use instead, an owner, and an expiry. A waiver without an expiry is not a waiver; it is a quiet deletion with paperwork.

The process is deliberately short. The plan author writes the waiver into the plan document, next to the rule it suspends. The reviewer grades it: a waiver on a SHOULD can be granted in review; a waiver on a MUST needs the person accountable for the plan to sign it. Expired waivers are re-decided, not extended by default. Two waivers on the same rule within a quarter is a signal about the rule, and it goes to the change-control process in section 12 rather than to a third waiver.

```text
WAIVER RECORD
Rule suspended:     (R-PLAN-XX)
Reason:             (why the plan cannot comply, in one or two lines)
Compensating check: (what observation replaces the rule's verification)
Owner:              (person who watches the compensating check)
Expires:            (date; re-decided after, not extended by default)
Approved by:        (plan owner for MUST waivers; reviewer for SHOULD)
```

Waivers are audited like everything else. An expired waiver still in force is a blocker at the next review, because an expired waiver is the exact moment when the suspended rule's force has returned and nobody is looking. The audit in section 11 checks waiver hygiene alongside rule compliance, and the changelog in section 12 records which rules attract waivers, since a rule that is always waived is either wrong or badly worded, and both are catalog defects rather than team defects.

## 11. Auditing a plan against the catalog

<a id="auditing-a-plan"></a>

An audit is a pass over the plan's artifacts that grades rule compliance and produces a short verdict. The procedure takes thirty to sixty minutes for an ordinary plan and produces three things: a graded list of violations, a set of waivers for legitimate exceptions, and a decision to approve, approve with named risks, or replan. The audit is performed against artifacts, per section 1, and every graded violation cites the rule ID, so the audit trail is checkable by anyone who was not in the room.

The procedure has five steps. First, locate the artifacts: problem statement, inspection notes, options comparison, slice list, verification plan, risk register, decision records. Second, run the group checks in order, A through G, sampling within each group per the checklist below. Third, grade each failure by the severity legend. Fourth, convert legitimate exceptions into waivers on the spot, with the template in section 10. Fifth, write the verdict with the fix list, where each fix names its rule ID and its owner.

```text
PLAN AUDIT CHECKLIST
Plan: (name and link)     Auditor: (name)     Date: (date)

A. Problem definition   Sample: R-PLAN-01, R-PLAN-02, R-PLAN-04, R-PLAN-06
   [ ] restatement present, not a copy; unknowns listed with owners
   [ ] four-part statement: user, situation, barrier, observable outcome
   [ ] problem section free of solution nouns
   [ ] assumptions listed with concrete validation methods
B. Project inspection   Sample: R-PLAN-09, R-PLAN-10, R-PLAN-12, R-PLAN-13
   [ ] affected paths cited by file; test baseline recorded with date
   [ ] one critical path trace walkable from the notes
   [ ] new concepts justified against existing ones
C. Architecture choice  Sample: R-PLAN-17, R-PLAN-18, R-PLAN-20, R-PLAN-25
   [ ] two viable options including the smallest; trade-offs named
   [ ] attributes ranked; options scored against the ranking
   [ ] reversibility graded per decision; one-way doors gated
D. Decomposition        Sample: R-PLAN-27, R-PLAN-28, R-PLAN-31, R-PLAN-34
   [ ] slices vertical, one to two days, independently verifiable
   [ ] walking skeleton first for new systems; done defined per slice
E. Verification         Sample: R-PLAN-37, R-PLAN-38, R-PLAN-43, R-PLAN-44
   [ ] verification stated per slice before start date
   [ ] criteria observable with thresholds; commands copy-runnable
   [ ] refuting evidence named with watchers
F. Risk                 Sample: R-PLAN-45, R-PLAN-46, R-PLAN-49, R-PLAN-51
   [ ] risks owned by persons; material risks paired with cheap tests
   [ ] one-way doors gated; replan triggers scheduled
G. Decision records     Sample: R-PLAN-53, R-PLAN-54, R-PLAN-56, R-PLAN-59
   [ ] consequential decisions recorded with options and loss reasons
   [ ] supersession, not overwrite; records linked from code

Grades: (rule ID -> blocker / major / minor) one line each
Waivers: (rule ID, expiry) one line each
Verdict: approve / approve with named risks / replan, plus one sentence.
```

### 11.1 Worked audit example

<a id="audit-example"></a>

The plan under audit is the export slice plan from the laws volume's worked worksheet: three engineers, two weeks, CSV export for two entity types. The audit samples the checklist and finds the following, which demonstrates the expected level of annotation rather than perfection.

```text
Grades:
  R-PLAN-38 -> major: latency criterion says "fast", no number;
                fix before slice 1 starts (owner: plan author)
  R-PLAN-43 -> major: no seed command for the 1M-row fixture;
                add scripts/seed_export.py to the plan
  R-PLAN-60 -> minor: record 17 is half a page over; trim transcripts
Waivers:
  R-PLAN-11 waived: pipeline is documented in the platform wiki and
                    the audit trusted the linked page; expires 2025-06-01
Verdict: approve with named risks. Criteria and fixture commands are
         one pass away, and both fixes land before slice 1 starts.
```

The example shows the audit's three properties. It grades artifacts, not people, so the tone is fixable defects rather than personal findings. It prices fixes in time, "before slice 1 starts", so the verdict converts directly into work. And it leaves the plan better than it found it: two majors fixed, one waiver recorded, and the next audit of the same team starts from a higher baseline.

### 11.2 What audits are for, and what they are not

<a id="audit-what-for"></a>

Audits exist to catch compounding defects early: a failed problem statement grades worse than a missing command because every later artifact inherits it. The sampling design reflects that: Group A gets structural checks, Groups E and F get checkable commands and gates, and Group G gets record hygiene. An audit that inspects everything inspects nothing, so the samples above are the contract; teams may add checks locally but should not expand the audit into a full re-read of the plan.

Audits do not exist to produce compliance theater. A team whose audits pass while its plans fail in delivery has a wrong checklist, not a disciplined team, and the correction is to trace which rule would have caught the failure and to move that rule into the sampled set. The change-control process below is the place that correction is recorded, because audits that never change are audits that stopped learning.

## 12. Change control for the catalog

<a id="change-control"></a>

The catalog is versioned and changed through the same discipline it imposes: proposals are recorded, options are compared, and supersession replaces editing. A rule change proposal states the rule to change, the observed failure that motivates the change, at least two alternatives including leaving the rule alone, and the traceability impact: which law the rule enforces and which workflow steps cite it. Proposals without an observed failure are speculation and wait for evidence.

Rule additions follow R-PLAN-17's own discipline: the new rule is compared against the smallest change that would address the failure, which is often rewording an existing rule or adding a verification method to it. New rules MUST carry an Enforces row naming a law from `laws/planning-laws.md`; a rule that enforces nothing is a preference, and preferences do not get rule numbers. Deprecations keep the rule ID retired rather than reused, so that old audits and waivers remain interpretable.

| Version | Change | Rules touched | Reason recorded |
| --- | --- | --- | --- |
| 1.0 | Initial catalog | R-PLAN-01 to R-PLAN-60 | First release of the planning skill. |

Two metrics govern the catalog's own health, and both come from ordinary use rather than from audits of audits. The first is the waiver distribution: a rule collecting waivers every quarter is mis-specified, and the change proposal is triggered automatically by the third waiver. The second is the audit catch rate: rules that never appear in any audit grade are either perfectly honored, which is plausible for a handful, or uncheckable, which is a defect in the rule's verification method and goes back through change control.

### 12.1 Catalog summary

<a id="catalog-summary"></a>

The table compresses the catalog to its enforcement skeleton: every rule, its group, its strength, and the law it operationalizes. It is the page to open during a review when the question is "which rule applies here", and it is the page auditors use to confirm that sampling covers every group.

```text
+------------+-------------------------------+---------+---------------------+
| Rule       | Short name                    | Strength| Enforces            |
+------------+-------------------------------+---------+---------------------+
| R-PLAN-01  | Restate the request           | MUST    | LAW-P-06            |
| R-PLAN-02  | Four-part problem statement   | MUST    | LAW-P-05            |
| R-PLAN-03  | Scope and non-goals           | MUST    | LAW-P-10            |
| R-PLAN-04  | Solution-free problem         | MUST    | LAW-P-12            |
| R-PLAN-05  | Outcome signal                | SHOULD  | LAW-P-05            |
| R-PLAN-06  | Assumptions with validation   | MUST    | LAW-P-12            |
| R-PLAN-07  | Classify the request          | SHOULD  | LAW-P-08            |
| R-PLAN-08  | No planning from a title      | MUST    | LAW-P-06            |
| R-PLAN-09  | Read the affected code        | MUST    | LAW-P-08            |
| R-PLAN-10  | Record the test baseline      | MUST    | LAW-P-05            |
| R-PLAN-11  | Inspect CI and deployment     | SHOULD  | LAW-P-08            |
| R-PLAN-12  | Trace a critical path         | MUST    | LAW-P-01            |
| R-PLAN-13  | No duplicate concepts         | MUST    | LAW-P-08            |
| R-PLAN-14  | Enforced vs accidental        | SHOULD  | LAW-P-01            |
| R-PLAN-15  | Search for partial work       | MUST    | LAW-P-10            |
| R-PLAN-16  | Record inspection evidence    | SHOULD  | LAW-P-06            |
| R-PLAN-17  | Two options, smallest present | MUST    | LAW-P-09, P-15      |
| R-PLAN-18  | Rank quality attributes       | MUST    | LAW-P-15            |
| R-PLAN-19  | Name the trade-offs           | MUST    | LAW-P-11            |
| R-PLAN-20  | Smallest sufficient structure | SHOULD  | LAW-P-02, 09, 15    |
| R-PLAN-21  | Design failure modes          | MUST    | LAW-P-04            |
| R-PLAN-22  | Boundaries and crossing data  | MUST    | LAW-P-01            |
| R-PLAN-23  | Owned boundaries or cost      | MUST    | LAW-P-01            |
| R-PLAN-24  | Design vs communication map   | SHOULD  | LAW-P-01            |
| R-PLAN-25  | One-way or two-way grade      | MUST    | LAW-P-11            |
| R-PLAN-26  | Reversible when thin evidence | SHOULD  | LAW-P-11, P-02      |
| R-PLAN-27  | Vertical slices               | MUST    | LAW-P-13            |
| R-PLAN-28  | One to two days per slice     | MUST    | LAW-P-14            |
| R-PLAN-29  | Independently verifiable      | MUST    | LAW-P-13            |
| R-PLAN-30  | Order by risk and value       | MUST    | LAW-P-12            |
| R-PLAN-31  | Walking skeleton first        | MUST    | LAW-P-02, P-13      |
| R-PLAN-32  | Named cross-slice deps        | MUST    | LAW-P-03            |
| R-PLAN-33  | Compatible slice interfaces   | SHOULD  | LAW-P-04            |
| R-PLAN-34  | Done defined before start     | MUST    | LAW-P-14            |
| R-PLAN-35  | Demo per cycle                | SHOULD  | LAW-P-13            |
| R-PLAN-36  | No merge past failed verify   | MUST    | LAW-P-05            |
| R-PLAN-37  | Verification before work      | MUST    | LAW-P-14            |
| R-PLAN-38  | Observable acceptance criteria| MUST    | LAW-P-05            |
| R-PLAN-39  | Prefer automated checks       | SHOULD  | LAW-P-05            |
| R-PLAN-40  | Baseline before improvement   | MUST    | LAW-P-05            |
| R-PLAN-41  | Repeatable, environment named | MUST    | LAW-P-06            |
| R-PLAN-42  | Verify failure paths          | SHOULD  | LAW-P-04            |
| R-PLAN-43  | Rerunnable commands in plan   | MUST    | LAW-P-14            |
| R-PLAN-44  | Refuting evidence named       | MUST    | LAW-P-06            |
| R-PLAN-45  | Risks with named owners       | MUST    | LAW-P-06            |
| R-PLAN-46  | Cheapest experiment per risk  | MUST    | LAW-P-12            |
| R-PLAN-47  | Timebox uncertainty work      | SHOULD  | LAW-P-07            |
| R-PLAN-48  | Risky integration first       | MUST    | LAW-P-03            |
| R-PLAN-49  | Gates on one-way doors        | MUST    | LAW-P-11            |
| R-PLAN-50  | Ranges with confidence        | SHOULD  | LAW-P-06, P-14      |
| R-PLAN-51  | Replan triggers defined       | MUST    | LAW-P-07            |
| R-PLAN-52  | Risk register stays visible   | SHOULD  | LAW-P-06            |
| R-PLAN-53  | Record consequential decisions| MUST    | LAW-P-08, P-11      |
| R-PLAN-54  | Two options per record        | MUST    | LAW-P-09            |
| R-PLAN-55  | Link records from code        | MUST    | LAW-P-08            |
| R-PLAN-56  | Supersede, never overwrite    | MUST    | LAW-P-08            |
| R-PLAN-57  | Review dates on reversible    | SHOULD  | LAW-P-11            |
| R-PLAN-58  | Rejected options with reasons | MUST    | LAW-P-06            |
| R-PLAN-59  | No relitigation w/o evidence  | MUST    | LAW-P-08            |
| R-PLAN-60  | One readable page per record  | SHOULD  | LAW-P-01            |
+------------+-------------------------------+---------+---------------------+
```

The catalog ends where it began: rules are not the point, decisions are. A team that uses these sixty rules to make faster, better-priced, honestly-recorded decisions has gotten everything from them there is to get, and a team that treats the rules as the deliverable has missed it. Argue from the laws, decide by the rules, record through the workflows, and keep the whole stack inspectable.
## 13. Rule interactions and precedence

<a id="rule-interactions"></a>

Sixty rules applied to one plan will eventually point in different directions, and a reviewer needs to know which rule wins when two apply. This section defines the precedence, describes the rule clusters that reinforce each other, and states the escalation path when a collision cannot be resolved locally. The section is short on purpose: precedence that needs a reference table at every review is precedence nobody will use.

### 13.1 Precedence when rules collide

<a id="rule-precedence"></a>

Precedence runs in four tiers, applied in order:

1. Irreversibility outranks cadence. Where R-PLAN-25 or R-PLAN-49 marks a step one-way and ungated, no schedule argument from R-PLAN-35 or R-PLAN-50 overrides the gate. The demo can slip; the unrecoverable migration cannot.
2. Verification truth outranks schedule claims. Where R-PLAN-36, R-PLAN-38, R-PLAN-40, or R-PLAN-41 show a claim unmeasured or a measurement unrepeatable, no estimate from R-PLAN-50 rescues the claim. A plan is a set of checkable statements, and checkability wins.
3. Problem definition outranks downstream polish. Where Group A defects surface during later-group review, the review stops and returns to Group A, because a polished slice plan for the wrong problem is the most expensive artifact in the library.
4. MUST outranks SHOULD on the same artifact. Where a SHOULD conflicts with a MUST, the SHOULD yields or becomes a waiver; the reverse never applies. Where two SHOULDs conflict, the plan records its choice and moves on, and the reviewer grades the choice only if it contradicts an Enforces law.

Two examples of the tiers at work. A team proposes to skip the migration rehearsal (R-PLAN-49) because the demo is due (R-PLAN-35): tier one decides, the demo moves. A team proposes "we will measure latency after launch to keep velocity": tier two decides, the baseline must exist before the claim, and the launch claim is downgraded to a hypothesis.

### 13.2 Clusters that reinforce each other

<a id="rule-clusters"></a>

Four clusters are worth knowing as units, because they fail as units and are enforced as units.

- The reversibility cluster: R-PLAN-25 grades, R-PLAN-26 routes, R-PLAN-49 gates, R-PLAN-57 reviews. A plan that grades but does not gate has performed theater; a plan that gates but did not grade gates the wrong doors.
- The slice cluster: R-PLAN-27 shapes, R-PLAN-28 sizes, R-PLAN-29 verifies independently, R-PLAN-31 proves the seams. Violating one usually means all four are drifting, and the audit samples all four together for that reason.
- The evidence cluster: R-PLAN-37 states, R-PLAN-38 makes observable, R-PLAN-40 baselines, R-PLAN-43 makes rerunnable, R-PLAN-44 names the refuter. The cluster's product is a plan that can be wrong in public, which is the only kind that improves.
- The memory cluster: R-PLAN-53 records, R-PLAN-55 links, R-PLAN-56 supersedes, R-PLAN-59 forbids relitigation. Memory without links is a dead archive; links without supersession produce contradictions; supersession without the relitigation rule produces churn.

### 13.3 Escalation when rules genuinely conflict

<a id="rule-escalation"></a>

When two rules conflict outside the tiers above, the dispute is traced to the laws each rule enforces, and the settlement is taken from the laws volume's conflicts section, section 17, which holds default resolutions for the recurring collisions. The trace takes minutes: name the law under each rule, look up the collision, apply the settlement, and record one line in the plan stating what was chosen and under which settlement. If the collision is not in section 17, the plan records its own settlement as a waiver and files the collision to the change-control process, where a new entry is added if the collision recurs.

## 14. Audit findings library

<a id="audit-findings"></a>

This section collects the findings that recur across plan audits, with the rules they cite, the root causes behind them, and the corrections that stuck. It exists so that auditors can grade from precedent rather than taste, and so that plan authors can pre-empt the findings before review. The table is the index; the vignettes that follow are the teaching cases.

```text
+-----------------------------------+-------------------+-------------------------------------------+
| Recurring finding                 | Usually cites     | Root cause                                |
+-----------------------------------+-------------------+-------------------------------------------+
| Problem statement names the fix   | R-PLAN-04         | Requester already picked the solution     |
| No test baseline, "tests pass"    | R-PLAN-10         | Suite state assumed, not run              |
| Design aimed at an untraced path  | R-PLAN-12         | Architecture diagram used as evidence     |
| Straw-man second option           | R-PLAN-17         | Decision pre-made, review for show        |
| Attributes unranked               | R-PLAN-18         | Every option wins on its best attribute   |
| One-way door ungated              | R-PLAN-25, 49     | Reversibility never graded                |
| Slices are layers in disguise     | R-PLAN-27         | Decomposition by team convenience         |
| "Done" undefined per slice        | R-PLAN-34         | Completion negotiable by design           |
| Verification invented at review   | R-PLAN-37         | Work started before method stated         |
| Baseline missing for a claim      | R-PLAN-40         | Improvement asserted from memory          |
| Point estimates, no confidence    | R-PLAN-50         | Planning fallacy uncorrected              |
| No replan triggers                | R-PLAN-51         | Plan treated as a promise, not a bet      |
| Decision made in a hallway        | R-PLAN-53         | Record skipped for speed                  |
| Record overwritten, not superseded| R-PLAN-56         | History seen as clutter                   |
| Relitigation every quarter        | R-PLAN-59         | No record, or record lacks loss reasons   |
| Risk register stale               | R-PLAN-52         | Register filed and forgotten              |
+-----------------------------------+-------------------+-------------------------------------------+
```

### 14.1 The platform nobody asked for

The plan proposed an export subsystem with a queue, a worker pool, and an admin UI, for a feature whose first caller was one internal report. The audit found R-PLAN-17 and R-PLAN-20 violations: the second option was "do nothing", a straw man, and no growth trigger justified the queue. The correction that stuck: the plan was re-cut to a streaming query inside the existing service, with the queue as a named future option triggered by sustained concurrent exports. Delivery dropped from six weeks to nine days. The lesson is the smallest-sufficient-structure law doing its work: the platform was a second system wearing a feature's clothes, and the audit's only job was to make someone draw the simple option and argue against it out loud.

### 14.2 The migration that had no rollback

A schema consolidation ran on production with rollback documented as "restore from backup", a plan that had never been tested and took an estimated eleven hours. The audit, run after the fact as an incident review, found R-PLAN-25 and R-PLAN-49 failures: the migration was a one-way door that had been graded two-way and gated with a sentence. The correction that stuck: every future migration plan carries a rehearsal row, a timed rollback row, and a gate reviewer, and the rehearsal runs on a production-sized snapshot. The lesson is that reversibility is a property you test, not a property you declare, and that the gate costs an afternoon while the missing gate cost the weekend.

### 14.3 The layer-cake decomposition

A reporting feature was decomposed into a database phase, an API phase, and a UI phase, three weeks of work integrating at the end. The audit found R-PLAN-27, R-PLAN-29, and R-PLAN-31 violations: slices touched single layers, none verified independently, and there was no walking skeleton, so the query contract was being guessed by both sides. The correction that stuck: re-cut into five vertical slices, first one being one filter end to end on staging. The integration surprises, pagination shape and null handling, surfaced in week one at the cost of an afternoon. The lesson is that layers are how teams organize people, and outcomes are how systems organize truth, and plans that confuse the two pay for the confusion at integration time.

### 14.4 The baseline that never was

A caching plan claimed "ninety percent latency reduction" and shipped. No baseline had been recorded; the ninety percent was measured against a remembered worst case on a developer laptop. The audit found R-PLAN-40 and R-PLAN-41 violations, and the true improvement, measured properly, was thirty-five percent, which was still good and now defensible. The correction that stuck: improvement claims without baselines became a blocker-grade finding, and the team adopted the habit of running the baseline sampler before writing the plan. The lesson is Goodhart's law from the protective side: a claim that cannot be measured will be believed exactly as long as it is convenient, and the baseline is what keeps the belief honest when the convenience ends.

### 14.5 The decision that was a hallway

Pagination had been chosen as offset-based in a corridor conversation, recorded nowhere. Two quarters later, a new engineer implemented cursor pagination "as a fix", breaking two client scripts. The audit found R-PLAN-53, R-PLAN-55, and R-PLAN-56 failures: no record, no link, and the correction itself was written as an overwrite of undocumented history. The correction that stuck: both decisions were recorded as a supersession pair, the module header links to the pair, and the team adopted the rule that hallway decisions get written down the same day by whoever made them. The lesson is that the memory cluster is cheap insurance: the whole incident cost more than every decision record the team would write that year.

### 14.6 Using the library

Auditors cite findings from this library by name when they match, which keeps grading consistent across auditors and quarters. Authors use it as a pre-review checklist: the sixteen findings cover most audit grades, and a plan that has explicitly considered them walks through review fast. When a finding recurs that the library lacks, the audit adds it through the change-control process with the same anatomy: the finding, the rule it cites, the root cause, and the vignette that teaches it.

## 15. Adapting the catalog to context

<a id="adapting-catalog"></a>

The catalog assumes a small team with a deployable system and a review cadence. Contexts differ, and this section states which rules tighten, which relax, and which stay absolute when the context changes. The adaptations here are defaults, not laws; a team records its own adaptations once, in its local addendum, rather than renegotiating them per plan.

### 15.1 Solo and two-person work

Solo work drops the coordination rules and keeps the honesty rules. R-PLAN-23 (owned boundaries) and R-PLAN-32 (cross-slice dependencies) collapse to triviality with one worker and MAY be marked as such in the local addendum. R-PLAN-35 (demo per cycle) relaxes to showing the running slice to the closest stakeholder, because the demo's function, contact with reality, survives even where the audience shrinks. What never relaxes: R-PLAN-25 and R-PLAN-49 (reversibility and gates), R-PLAN-37 and R-PLAN-43 (stated, rerunnable verification), and R-PLAN-53 for consequential decisions, because solo work has no one to catch the unrecorded decision except the record itself. Solo plans are also where the walking skeleton rule earns its keep most, since a solo build has no second pair of eyes on the seams.

### 15.2 Small teams of three to eight

Small teams run the catalog as written, and the main adaptation is depth rather than selection: pair the audit samples, so two people grade independently and reconcile, and keep the demo cadence fixed even when the calendar is tight, because small teams drift into layers fastest precisely when they are busy. SHOULD-level rules are where small teams tune: R-PLAN-39 may stay manual-heavy for a team without CI investment, and R-PLAN-52's register may live in the board the team already reads. The one rule small teams are tempted to waive, R-PLAN-17's second option, is the one that most often saves them from their own momentum, and waiving it should require the same signature as a MUST.

### 15.3 Multi-team and platform work

Multi-team contexts tighten the boundary and record rules. R-PLAN-22 through R-PLAN-24 (boundaries, ownership, communication map) become MUST-grade in the local addendum, because cross-team seams are where Conway's law does its most expensive work. R-PLAN-53 through R-PLAN-55 tighten similarly: records are linked from both sides of every boundary, not just the producing side, and the review-date field becomes mandatory rather than recommended, because cross-team reviews do not happen unless they are scheduled. R-PLAN-48 (risky integration first) also tightens: the cross-team seam integrates in the first slice or a skeleton of it does, since a late cross-team surprise costs two schedules, not one. Local additions in this context usually take the form of contract rules, versioning and deprecation policy, which belong in the local addendum as R-LOC rules with their own verification methods.

### 15.4 Regulated and contractual contexts

Where external obligations apply, compliance, accessibility law, customer contracts, the catalog's honesty rules tighten into evidence rules. R-PLAN-38's thresholds become the contract's thresholds, verbatim; R-PLAN-49's gates gain named approvers; and R-PLAN-57's review dates become audit dates, because the reversible-decision law's review machinery is exactly what a regulator means by periodic review. Waivers in these contexts need the accountable person's signature and a compensation that the external obligation recognizes, which usually means a documented alternative control. The catalog's own severity legend stays as the internal grading, and the external mapping lives in the local addendum, so that internal audits and external audits stay separate instruments that agree where they must.

### 15.5 Recording an adaptation

An adaptation is recorded once, in the team's local addendum, in the same shape as a waiver but standing: the rule adapted, the context, the substitute practice, and the law it still enforces. The Enforces row is the part that must survive adaptation; a local practice that stops enforcing its law is a deletion wearing a costume, and the traceability check from the laws volume, Appendix A, applies to local addenda exactly as it applies to this catalog.
## 16. Annotated problem brief

<a id="annotated-brief"></a>

This section walks one complete problem brief, the artifact Group A produces, and annotates which rule each part satisfies. It exists because rules read fastest on a real artifact: an author writing their next brief can pattern-match against this one, and an auditor can see what compliance looks like when the rules are applied as a document rather than as a list. The brief below is for a retail operations team; the content is invented but the level of detail is the point.

### 16.1 The brief as written

<a id="brief-artifact"></a>

```text
PROBLEM BRIEF - Monday reconciliation stalls
Author: M. Chen      Date: 2025-04-14      Status: draft for review

Restatement
  You are asking us to stop the weekly stock reconciliation from
  stalling when supplier price files arrive late or incomplete.
  Unknowns:
  1. Which of the four suppliers arrive late, and how often
     (owner: M. Chen)
  2. What the reconciliation actually consumes: prices only, or
     availability too (owner: D. Adeyemi)
  3. Whether stalls produce visible rework or silent skips
     (owner: M. Chen)

Problem statement
  Inventory controllers (user) during the Monday reconciliation window
  (situation) cannot reconcile stock against supplier price files that
  arrive late or partially, so the window overruns by up to four hours
  and two of the last six weekly reconciliations were skipped entirely
  (barrier); every weekly reconciliation should complete inside the
  Monday window, with gaps reported visibly instead of runs skipped
  (outcome).

Outcome signal
  Median Monday reconciliation duration from the job log, currently
  5h10m, with skipped runs counted at full window length (26h each).
  Measured by the existing reconciliation job log; owner of the
  measurement: D. Adeyemi.

Scope
  In: late-file detection, partial-file handling, gap reporting for
      the two worst suppliers, Monday window instrumentation.
  Out: real-time price streaming (a different plan with a different
       owner), supplier onboarding (different team), historical price
       corrections (existing ticket #2214, not ours).

Assumptions
  1. Late arrival dominates, not malformed data.
     Validate: count late vs malformed files over 12 weeks (one log
     query, 15 minutes).
  2. Two suppliers cause most of the delay.
     Validate: per-supplier arrival histogram (same query).
  3. Skipped runs cost more downstream than they save.
     Validate: interview two controllers about manual corrections
     (two 20-minute conversations).

Evidence for current behavior
  - Reconciliation job log excerpts for four Mondays, attached with
    paths and capture date 2025-04-11
  - File-arrival timestamp query and output, attached
  - Screenshot of the skip decision from the reconciliation tool,
    attached, captured 2025-04-09
```

### 16.2 The rule annotations

<a id="brief-annotations"></a>

Every section above exists because a rule demanded it, and the mapping is worth making explicit, because it is how the brief would be audited. The restatement section satisfies R-PLAN-01: it paraphrases rather than copies, and its three unknowns each carry a person. The problem statement satisfies R-PLAN-02, with all four parts present, and R-PLAN-04, since no design appears in it: nothing in the statement mentions detection services, queues, or dashboards, which keeps the option space open. The scope section satisfies R-PLAN-03, and its non-goals carry reasons, which is what turns them into references instead of refusals.

The outcome signal satisfies R-PLAN-05: it names a measure that exists today, names who owns it, and would survive Goodhart pressure because it counts skipped runs at their real cost rather than at zero. The assumptions section satisfies R-PLAN-06, and its three validation methods are all cheaper than any build, which is R-PLAN-46's discipline appearing early, as it should. The classification is implicit in the restatement, defect plus workaround evidence, and would be made explicit as R-PLAN-07's line during review. The evidence section satisfies R-PLAN-16, with dated, re-verifiable attachments, and the brief as a whole avoids R-PLAN-08's failure because everything in it traces to something beyond the original title.

What the brief does not yet contain is deliberate: no options comparison, no slices, no verification methods, no decision records. Those are Groups C, D, E, and G, and they come after inspection and architecture choice. The brief's job is to be the foundation those groups build on, and its audit stops at Group A; a brief that arrives with a design attached is reviewed under R-PLAN-04 as a defect, no matter how good the design is.

### 16.3 What review changed in this brief

<a id="brief-review"></a>

The brief above is the version after one review pass, and the pass is worth describing because it shows the rules earning their keep at small scale. The first draft's problem statement read "reconciliation is slow because supplier files are late", which embedded the cause as a fact; the review asked for the assumption to be validated, which is now assumption 1, and the validation query later showed malformed files were forty percent of stalls, which moved the plan's emphasis from scheduling to file validation. The first draft's outcome was "reconciliation is reliable", unmeasurable; the outcome signal exists because the reviewer applied R-PLAN-05 and asked what the job log already recorded.

The review also tightened scope. The first draft included "improve supplier communication" inside scope, which is a program, not a project; the reviewer moved it to non-goals with the reason that it belongs to the vendor-management team, and the plan that eventually shipped was two weeks instead of two months. None of these changes required authority or debate; each was a rule application made in a sentence. That is the intended experience of the catalog: not a compliance burden, but a set of pre-argued positions that turn review conversations from opinions into lookups.

## 17. Where the catalog ends

<a id="catalog-ends"></a>

Rules end where judgment begins, and the boundary is worth marking so that neither side colonizes the other. The catalog governs what an artifact must contain; it does not govern what a team should decide. R-PLAN-17 requires two options; it does not say which option wins, because the winning depends on ranked attributes, measured constraints, and context the rules can frame but not fill. A reviewer who uses the catalog to force a design outcome is misusing it, and the misuse is visible: it shows up as rule citations without Enforces traces, which the laws volume's Appendix A procedure catches.

The boundary in the other direction matters too: judgment without the catalog decays into seniority theater, where decisions are made by whoever speaks with the most confidence. The catalog's rules are pre-argued positions, and they exist so that the team's judgment is spent on the genuinely open questions, option choice, attribute ranking, risk pricing, rather than on re-deciding whether a problem statement needs a user in it. Spend judgment where the catalog is silent; spend rules where it is not.

The final handoff is to the workflows. This catalog's rules are ordered inside `workflows/planning-workflows.md` into nine procedures for recurring situations, and the workflows carry the per-step verification that turns rule compliance from a review event into a working habit. A plan that satisfies this catalog is ready to be executed; a team that satisfies it routinely is ready to plan anything, which is the only outcome the catalog was ever for.
## 18. Reviewer quick answers

<a id="reviewer-answers"></a>

This section holds the short answers reviewers give to the recurring "but what about" questions, so that each review does not rebuild them. Every answer cites the rules it applies, which keeps the answer checkable, and every answer is sized to be spoken in a review meeting rather than mailed afterward.

### 18.1 The request is tiny; which rules still apply

All sixty apply in proportion, none vanish. For a one-day change, the proportional set is R-PLAN-01 in two lines, R-PLAN-02 in one sentence, R-PLAN-25 graded in one word, and R-PLAN-37 as a single command. What never scales down: the reversibility grade, the stated verification, and the gate on anything irreversible. Tiny work with an ungraded one-way door is how small holes become large incidents.

### 18.2 The reviewer and the author disagree about a grade

Grades are argued from the rule's rationale, then from its law, then settled by the precedence tiers in section 13. If the dispute survives that, it becomes a recorded waiver rather than a winner, which preserves both the author's context and the reviewer's objection with a date on them. What ends the dispute: either a fix or a waiver. A standing disagreement is not a state the process admits.

### 18.3 The plan must ship next week; what can be deferred

Options comparison depth (R-PLAN-19's fine print), adaptation polish (section 15), and record length (R-PLAN-60) compress under deadline. Nothing in the reversibility cluster, the evidence cluster, or Group A compresses: a rushed plan with a real problem statement and honest verification beats a polished plan aimed at the wrong problem, and the deferred polish is a documented debt rather than a hole.

### 18.4 No CI exists; how do R-PLAN-39 and R-PLAN-43 apply

R-PLAN-39's automation preference becomes an aspiration recorded in the plan, and the manual verifications name their judges, which is the rule's manual branch. R-PLAN-43 still applies at full strength: commands are copy-runnable even where nothing runs them nightly. The honest state is written down, no automation yet, with the first automation named as a slice, and the audit grades the written state, not the missing infrastructure.

### 18.5 The stakeholder insists on a specific solution

The mandate is recorded as a constraint under R-PLAN-04's edge case, and the problem statement still describes the barrier the mandate serves. The catalog does not override authority; it prices it. The options section then compares implementations of the mandated approach against the smallest sufficient alternative, so the mandate's cost is visible in the record even where the mandate stands.

### 18.6 Only one viable design exists

R-PLAN-17 is satisfied by visible rejection: the plan lists the alternatives considered and the concrete reasons each is non-viable, which is an options section with survivors removed. What fails the rule is silence. A single-option plan with a documented graveyard of alternatives is stronger than a two-option plan with a straw man, and the reviewer grades the graveyard, not the headcount.

### 18.7 The slice estimate keeps slipping

Slippage is data, and the rules route it to the triggers: R-PLAN-50's ranges get wider anchors, R-PLAN-51's velocity trigger fires if the miss crosses its stated size, and R-PLAN-28 asks whether the slice was ever really one to two days of work. Repeated slippage on the same slice usually means the done-clause was fictional, and R-PLAN-34's fix is rewriting done before the next attempt, not absorbing the miss.

### 18.8 A risk has no cheap experiment

R-PLAN-46's edge case is the answer: when only the real environment can answer, the experiment is a staged probe of the real environment, planned and priced, and the risk carries an explicit watching owner until the probe runs. What the rule forbids is not "no instrument exists" but "build the feature and see"; the difference between those two sentences is usually a day of thought and sometimes a production incident.

### 18.9 Two MUST rules conflict

Take it to the precedence tiers in section 13.1, then to the laws behind each rule, then to the conflicts section of the laws volume. The settlement is recorded as a waiver naming the losing rule and the settlement applied. This is rare enough that doing it carefully is cheap, and the recorded settlement is what stops the same collision from being re-argued plan by plan.

### 18.10 A decision was made upstream; do we record it

Yes, as an adopted record under R-PLAN-53's edge case: the record captures what was adopted, the upstream link, and the consequences the team owns. Upstream decisions land downstream consequences, and the downstream team is the only party who will ever be asked why the system looks the way it does. The adopted record is also what lets the team escalate a change request with evidence rather than with annoyance.

### 18.11 The work is a research question, not a build

Group E's edge cases carry it: the slice's verification is the written answer, the done-clause is a recommendation with evidence, and R-PLAN-47's timebox is the whole plan. R-PLAN-02 and R-PLAN-44 still apply at full strength, because a research plan that cannot say what would refute it is not research, it is wandering with funding.

### 18.12 Legacy code with no tests

R-PLAN-10 records the absence as the baseline, and the first slice is characterization tests around the behavior being changed, per the refactor workflow. The audit grades the recorded truth, not the suite count: a plan that says "no tests exist; here is the seam plan and the first characterization slice" passes Group B, and one that says nothing about testing fails it.

### 18.13 Procurement picked the vendor before planning

The selection is an adopted record, the integration is planned like any other dependency with R-PLAN-48's early integration, and the risk register carries the vendor's unknowns with the experiments that probe them. R-PLAN-07's classification keeps the plan honest about what is chosen versus what is being discovered. The vendor choice itself is upstream; the consequences are local, and the local records are what protect the team during the renewal debate.

### 18.14 The plan was approved months ago; do the rules apply to changes now

Changes to an approved plan are mini-plans and inherit the rules proportionally, with the same scale-down as section 18.1. What a change cannot skip: the reversibility grade on whatever it touches, the verification statement for whatever it adds, and a record when it contradicts a decision, because R-PLAN-56 and R-PLAN-59 govern exactly that path. Plan drift is where most recorded decisions go to die quietly, and the change-time rules are the fence around the fence.
### 18.15 The plan spans multiple quarters

Long plans apply the same rules on a schedule rather than once. R-PLAN-51's trigger checks move to a monthly cadence, R-PLAN-57's review dates get set within each quarter rather than at plan time, and the attribute ranking from R-PLAN-18 is re-confirmed at each quarter boundary, because attributes that ranked third in January can rank first in July. The slice list stays the same shape; it just gets re-cut each quarter, and the re-cut is a planning event with its own mini-audit, not a silent drift.

### 18.16 An architect outside the team wrote the design

The design is inspected like any other artifact: R-PLAN-09 and R-PLAN-12 check it against the real code and a real path, and R-PLAN-24 checks it against the communication map of the team that will build it. Mismatches become either design changes or recorded friction with a price, and the decision record is adopted with the external author's context attached. The failure to avoid is the untouchable design: an artifact whose author is absent is exactly the artifact that needs a walkable trace the most.

### 18.17 A slice grew a hidden dependency mid-flight

The dependency goes onto the list the day it is found, per R-PLAN-32, and the slice order is re-checked against R-PLAN-30 with one line of reasoning. If the new dependency crosses a team boundary, R-PLAN-23's ownership row is written the same day, because an undocumented cross-team dependency discovered mid-flight is the highest-probability source of schedule surprises. The audit treats an unrecorded mid-flight dependency as a Group D finding, not a note.

### 18.18 Verification passed but users say it is wrong

The criteria missed a dimension of the outcome, which is a Group E finding with a Group A root cause: the outcome signal was incomplete. The correction is to add the missing observation to the criteria, re-baseline, and treat the shipped state as data for the next plan, not as a failure of the users. The deeper lesson is the laws volume's: verification measures what it names, and a criterion that passes while the outcome fails was measuring something adjacent to the goal.

### 18.19 We found prior art after planning started

Stop the affected slice and disposition the prior art per R-PLAN-15: reuse it, finish it, learn from it, or ignore it with a written reason. R-PLAN-13 then checks whether the planned concept is now a duplicate. The disposition takes an hour and prevents the two-sources-of-truth failure that costs quarters; the plan that keeps sailing after finding prior art has converted its inspection rules into decoration.

### 18.20 Can we skip the record for this one decision

Apply the consequential test from R-PLAN-53: hard to reverse, or likely to be re-debated. Truly trivial choices get a one-line note at most, and two-way internal defaults may live as comments at the point of choice. What cannot skip: anything a newcomer would ask "why is this like this" about, because that question is the sound of a missing record. The cost asymmetry is the tiebreaker: the record costs ten minutes once, and its absence costs a relitigation every quarter until someone writes it.

These answers end where the rules began: the catalog is a set of settled positions, and the reviewer's job is to apply them evenly, cite them precisely, and escalate honestly when a case falls outside them. An even-handed catalog is what makes planning reviews fast, because the team learns the positions and stops relitigating them, which returns the review's time to the questions that actually deserve judgment.
## 19. Adopting the catalog in a team

<a id="adopting-catalog"></a>

Adoption fails when it is announced and succeeds when it is scheduled, so this section gives the first three moves: the first week, the first plan, and the first audit. The moves assume the team has read neither this catalog nor the laws volume yet, which is the normal starting condition, and each move is sized so that adopting costs less than one planning cycle.

The first week, read in this order and nothing more: the laws volume's section 1 to learn the law-rule-workflow distinction, this catalog's sections 1 and 2 to learn the keywords and severities, and the workflow for the team's next situation. That is about forty minutes of reading, and it is deliberately narrower than the full library, because teams that read everything adopt nothing. The team then writes its local addendum in one sitting: which SHOULDs are promoted, which are relaxed, which context rules from section 15 apply, and who owns the addendum.

The first plan under the catalog is run with the workflow as the checklist and this catalog consulted only when a step's verification fails. The plan's author is told, explicitly, that a slow first plan is expected and that the speed comes from the second plan onward, because the rules are pre-argued positions that stop costing time once the team has internalized them. The most common first-plan failures are predictable: a problem statement with a solution inside it, and verifications invented at review time. Both are cheap to fix on the first plan and expensive on the fifth, which is why the first plan gets a full audit regardless of size.

The first audit is performed by two people who did not write the plan, using section 11's checklist, and it is graded gently: the purpose of a first audit is calibration, not enforcement. The audit's output is the fix list and the local addendum's first revision, because real plans always show where the team's context differs from the catalog's assumptions. After the first audit, the team is running the library rather than reading it, and the adoption is done; anything more ceremonial than this tends to produce a standard that lives in a wiki and dies in the plans.

### 19.1 Adoption checklist

<a id="adoption-checklist"></a>

- [ ] Laws volume section 1 read by the whole team; the law-rule-workflow distinction is shared vocabulary.
- [ ] Local addendum written: promoted SHOULDs, relaxed rules, context adaptations from section 15, addendum owner named.
- [ ] Workflow for the team's next situation chosen and its per-step verifications understood.
- [ ] First plan under the catalog completed with the workflow as checklist, rules consulted on failure.
- [ ] First audit run by two non-authors using section 11; grades calibrated gently; fix list closed.
- [ ] Local addendum revised once from the first audit's findings.
- [ ] Waiver template from section 10 available where plans are written.
- [ ] Catalog version and changelog table in section 12 initialized for the team's local copy.
