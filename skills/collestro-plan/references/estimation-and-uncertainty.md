# Estimation and Uncertainty — Depth Reference

<a id="estimation-and-uncertainty"></a>

This volume is the depth reference for estimation and uncertainty in the Collestro planning skill. It exists because the companions state the forces and the obligations but deliberately stop short of the craft. `laws/planning-laws.md` explains why estimates fail (LAW-P-06 the planning fallacy, LAW-P-07 Hofstadter's law, LAW-P-14 the estimation-uncertainty law). `rules/planning-rule-catalog.md` says what a plan must contain (R-PLAN-28 slice sizing, R-PLAN-50 ranges with confidence, and their neighbors in Groups D and beyond). `workflows/planning-workflows.md` schedules those rules into procedures (WF-P-08 for slicing a large feature, WF-P-09 for planning under heavy uncertainty). None of those volumes shows someone how to produce the numbers. This one does, with worked scenarios, filled tables, spoken phrasings, and checklists a reviewer can run in minutes.

The division of labor is strict, and it is worth stating as a rule of reading. When this file and a rule disagree, the rule wins and the deviation is recorded in the plan, exactly as the catalog's exception discipline requires. When this file and a law disagree, the law wins, because a technique that fights a descriptive force will lose eventually. When this file and a workflow disagree, check the phase first, because most apparent disagreements are two answers to different phases of the same uncertainty cone.

Everything here is written to be used at planning time, not admired beforehand. Sections carry worked scenarios with real numbers, tables that can be copied into a plan, sentences that can be spoken in a meeting without losing the room, and failure galleries that name the mechanism so a detection is not just a feeling. Section 11 extends the whole apparatus to agent sessions, because a coding agent that plans session-sized work needs the same defenses against its own optimism that a team needs against its own.

| If you need to ... | Read first | Then apply |
| --- | --- | --- |
| Defend a schedule you do not fully believe | 1, 9 | The commitment policy phrasings in 9.5 |
| Answer "how long will this take" today | 3, 4 | A reference-class range in the plan per R-PLAN-50 |
| Cut a large ticket into estimable pieces | 5, 2 | Slice rows sized by the squinty test in 5.2 |
| Plan work you cannot yet plan | 6, 7 | An uncertainty register with decision dates |
| Know when to stop and re-plan | 8 | Triggers armed before delivery starts |
| Configure a coding agent's planning behavior | 11 | Session plans and boxes with kill criteria |
| Grade an estimate or a plan review | 10, 12 | The gallery as a detection key |

## Table of contents

<a id="toc"></a>

- [1. Why estimates fail](#why-estimates-fail)
  - [1.1 What failure means for an estimate](#what-failure-means)
  - [1.2 The planning fallacy, operationalized](#planning-fallacy-operationalized)
  - [1.3 Optimism cascades](#optimism-cascades)
  - [1.4 Anchoring](#anchoring)
  - [1.5 Three worked scenarios](#three-worked-scenarios)
  - [1.6 Defenses ranked by cost](#defenses-ranked-by-cost)
- [2. Estimation units that work](#estimation-units)
  - [2.1 What a unit must do](#what-a-unit-must-do)
  - [2.2 Vertical slices as the house unit](#slices-as-house-unit)
  - [2.3 T-shirt sizes: strong form, weak form](#t-shirt-sizes)
  - [2.4 Story points: the honest comparison](#story-points)
  - [2.5 Ideal days and elapsed days](#ideal-days)
  - [2.6 The unit comparison table](#unit-comparison)
  - [2.7 Choosing a unit and converting between units](#choosing-a-unit)
  - [2.8 One backlog, three units](#one-backlog-three-units)
- [3. Reference-class forecasting](#reference-class-forecasting)
  - [3.1 The outside view in one page](#outside-view)
  - [3.2 What counts as a valid class](#valid-class)
  - [3.3 Building a class, step by step](#building-a-class)
  - [3.4 The filled example: data exports](#filled-class-example)
  - [3.5 Ratios versus absolute outcomes](#ratios-versus-absolute)
  - [3.6 Small classes and missing history](#small-classes)
  - [3.7 Keeping the class alive](#keeping-class-alive)
- [4. Range estimation](#range-estimation)
  - [4.1 Why the range is the honest shape](#range-honest-shape)
  - [4.2 Best, likely, worst: the elicitation order](#elicitation-order)
  - [4.3 From three numbers to one stated range](#three-numbers-to-range)
  - [4.4 Confidence in plain language](#confidence-plain-language)
  - [4.5 Combining slice ranges into a project range](#combining-ranges)
  - [4.6 How ranges distort under pressure](#ranges-under-pressure)
- [5. Decomposition accuracy](#decomposition-accuracy)
  - [5.1 What decomposition improves and what it hides](#decomposition-improves)
  - [5.2 The squinty test for slice size](#squinty-test)
  - [5.3 The per-slice estimate row](#per-slice-estimate-row)
  - [5.4 Worked decomposition: the reporting engine](#worked-decomposition)
  - [5.5 Estimation theater by fragmentation](#estimation-theater)
  - [5.6 The one-in-five bound as a dial](#one-in-five-dial)
- [6. Uncertainty registers](#uncertainty-registers)
  - [6.1 What belongs in the register](#what-belongs-in-register)
  - [6.2 The register schema](#register-schema)
  - [6.3 Turning unknowns into answerable questions](#answerable-questions)
  - [6.4 Choosing the cheapest experiment](#cheapest-experiment)
  - [6.5 Decision dates and expiry](#decision-dates)
  - [6.6 The filled example](#filled-register-example)
  - [6.7 Register hygiene](#register-hygiene)
- [7. The cone of uncertainty in practice](#cone-of-uncertainty)
  - [7.1 The cone, stated honestly](#cone-stated-honestly)
  - [7.2 The phase table](#cone-phase-table)
  - [7.3 The cone does not narrow by itself](#cone-narrowing)
  - [7.4 Four moves that work the cone](#cone-moves)
  - [7.5 One estimate at four cone positions](#cone-worked-example)
  - [7.6 When the cone widens mid-flight](#cone-widening)
- [8. Re-planning triggers and cadence](#replanning-triggers)
  - [8.1 Triggers versus calendars](#triggers-versus-calendars)
  - [8.2 The trigger table](#trigger-table)
  - [8.3 Cadence by plan type](#cadence-by-plan-type)
  - [8.4 What a re-plan touches](#what-replan-touches)
  - [8.5 Re-planning versus renegotiation](#replan-versus-renegotiation)
  - [8.6 A worked re-plan moment](#worked-replan)
- [9. Communicating uncertainty to stakeholders](#communicating-uncertainty)
  - [9.1 The dialect problem](#dialect-problem)
  - [9.2 Phrasings that work](#phrasings-that-work)
  - [9.3 Anti-phrasings and their replacements](#anti-phrasings)
  - [9.4 Two dialogues: the same meeting done twice](#two-dialogues)
  - [9.5 The commitment policy](#commitment-policy)
  - [9.6 Status lines that carry uncertainty](#status-lines)
- [10. The estimation anti-pattern gallery](#anti-pattern-gallery)
- [11. Agent-session estimation](#agent-session-estimation)
  - [11.1 Why sessions need their own estimation](#why-sessions)
  - [11.2 The session as the slice's atom](#session-as-atom)
  - [11.3 The session plan](#session-plan)
  - [11.4 Timeboxing with kill criteria](#timeboxing-kill-criteria)
  - [11.5 Worked agent session](#worked-agent-session)
  - [11.6 Scope guards during the session](#scope-guards)
  - [11.7 The session report as estimation data](#session-report)
  - [11.8 Agent-specific anti-patterns](#agent-anti-patterns)
- [12. Quick reference and closing](#quick-reference)
- [13. Appendix A - The end-to-end dossier](#appendix-dossier)
- [14. Appendix B - Glossary of estimation terms](#appendix-glossary)

## 1. Why estimates fail

<a id="why-estimates-fail"></a>

The companions already own the theory. LAW-P-06 states the planning fallacy, LAW-P-07 states the recursion of correction, and LAW-P-14 states that estimates used as targets stop being estimates. This section does not re-derive them; it turns them into mechanics you can watch happening in a room and arithmetic you can run on a whiteboard. The working claim of the section is narrow: estimate failures are not accidents, they have four reproducible mechanisms, and each mechanism leaves a fingerprint that a plan reviewer can detect before delivery pays for it.

### 1.1 What failure means for an estimate

<a id="what-failure-means"></a>

An estimate fails in exactly one of three ways, and the three are not interchangeable. Telling them apart is the first skill, because the corrective action differs for each.

| Failure mode | Definition | Corrective action | If misdiagnosed |
| --- | --- | --- | --- |
| Noise | The outcome varied beyond what any local knowledge could have predicted | Widen ranges; collect the outcome as class data | You add process that cannot help |
| Bias | The outcome fell outside the range in a predictable direction | Apply an outside view; fix the elicitation | You retrain people who were never the problem |
| Misuse | The estimate was fine; it was consumed as a promise or a target | Fix the commitment conversation, not the number | You chase calibration forever and keep the misuse |

Noise is the price of doing work whose ground shifts underneath it; bias is the planning fallacy operating as designed; misuse is the Goodhart force operating on whatever number you publish (LAW-P-05). A team that records outcomes but never splits failures across these three columns will draw the wrong lesson most of the time: it will try to make people better estimators when the real problem was a sponsor who needed a promise, or it will add a ceremony when the real problem was an anchor in the first meeting.

The split also explains a common frustration. Calibration training helps bias only. Ranges help misuse only somewhat, because a range can still be heard as a promise. What helps misuse is the commitment policy of section 9.5: the explicit statement of what is promised now, at what confidence, protected by which pre-ranked scope cuts, and what is promised only after named narrowing events. Estimate quality and commitment quality are different skills, and organizations usually need the second one more.

### 1.2 The planning fallacy, operationalized

<a id="planning-fallacy-operationalized"></a>

LAW-P-06 gives the statement: people predictably underestimate duration and cost even when they know the history, and knowing about the bias does not remove it. The operational version for plan authors is shorter: every first-pass estimate is a lower bound wearing an expectation's clothes. The question is never "is my number optimistic"; it is "which of the four amplifiers is my number currently exposed to".

| Amplifier | Mechanism | Fingerprint in a plan review |
| --- | --- | --- |
| Motivated reasoning | The estimate that gets the project approved is the estimate that gets written | The estimate tightens after management review without new information |
| Integration invisibility | Individual tasks estimate fine; making them agree is uncounted | No row for reviews, merges, rehearsals, or cross-team waits |
| Unknown unknowns | A plan written at time zero cannot enumerate what it does not know | The risk list is empty or every risk has a mitigation and no owner |
| Selection effect | Only approved projects enter the visible history | The reference class contains no late, cancelled, or de-scoped work |

Two consequences follow. First, expertise does not remove the fallacy; seniors are better calibrated on their own tasks and still optimistic on projects, because projects aggregate many optimistic task estimates plus the integration work no task contains. Second, the fallacy reproduces under awareness, so the defense must be structural. Reference classes, ranges, buffers, and observable checkpoints are structural; intention, experience, and Friday-afternoon promises are not.

The fingerprint column is the part worth memorizing, because plan review is where the fallacy is cheapest to catch. An estimate that tightened during review, a plan whose slices sum perfectly with no reserve, a risk table with no owner: each is the fallacy visible in an artifact rather than in a person, and artifacts can be challenged without accusing anyone of lying.

### 1.3 Optimism cascades

<a id="optimism-cascades"></a>

A cascade is optimism applied multiplicatively through a chain of estimators. Each estimator does something locally defensible: rounds down to the clean number, drops the coordination they assume happens elsewhere, presents their piece without its uncertainty. The sum of locally defensible moves is a globally indefensible schedule, and no individual can be blamed, which is why cascades survive honest people.

```text
Reported chain          Each step's private reality
--------------          -------------------------------------------
"3 days, clear"         3 days if the interface does not move
"3-4 days"              +0.5 waiting on the interface above
"3-4 days"              +0.5 review and test data nobody owns
"2.5-3 days"            rounds down to sound competitive
"2-3 days"              drops the uncertainty entirely
--------------          -------------------------------------------
Sum reported: 17.5      Sum of private realities: 21.5, before
                        integration, which nobody counted at all
```

The cascade has a second, quieter form in written plans: the summary chain. An engineer writes "3 to 5 days"; the tech lead's plan says "4 days"; the program rollup says "4 days"; the roadmap says "week of the 14th". At each hop the range loses an edge, and by the time the date is visible to a sponsor, an 80 percent range has become a promise. The defense against the summary chain is not asking people to be careful; it is publishing ranges with confidence at the level where they are consumed (R-PLAN-50) and refusing to restate a range as a point, which is the specific move section 9.3 calls the point-collapse.

Three counters work against cascades, in rising order of cost. Silent independent writes, where every estimator writes a number before anyone speaks, break the social anchoring that cascades feed on. Composition disclosure, where each estimate must name what it excludes, makes the dropped coordination visible at the moment it is dropped. And an integration reserve held at the plan level, sized from the reference class rather than from vibes, pays for the work that the chain assumed happened in hallways.

### 1.4 Anchoring

<a id="anchoring"></a>

Anchoring is the first number in the room moving every number after it, even when the anchor is arbitrary and even when everyone present knows it is arbitrary. The classic demonstrations are dramatic, but software planning does not need drama because it has its own anchor formats, each of which feels like information.

| Anchor format | What gets said | Why it grips | Counter |
| --- | --- | --- | --- |
| The question form | "Is this a two-day thing?" | The size is offered inside the question | Ask for ranges before any number is spoken |
| The deadline form | "Can it land by the 15th?" | Converts estimation into feasibility checking | Refuse to answer feasibility from an unestimated plan |
| The precedent form | "The last export took two days" | Supplies a reference class with n = 1 | Pull the actual class; one case is an anecdote |
| The expert form | The senior voice sizes first | Status does the anchoring | Silent writes; senior speaks last |
| The ticket form | The estimate is already written on the ticket | The number predates inspection | Treat ticket numbers as unexamined inputs (WF-P-08) |
| The budget form | "We have three weeks left in the quarter" | Capacity wears the costume of an estimate | Estimate first, then compare capacity honestly |

The uncomfortable finding is that "ignore the anchor" is not a counter; the adjustment is never sufficient, and people who believe they are immune adjust just as much and report more confidence. What works is structure that prevents the anchor from entering the room before the independent estimates exist: write before speaking, estimate ranges rather than points so the anchor has no single number to grip, and when an anchor has already landed, run an explicit differences list between the anchored case and the work at hand before letting anyone adjust.

The deadline form deserves a special warning because it is the most common and the least recognized. When a sponsor asks "can it land by the 15th", the honest answer is a sequence, not a number: estimate the work, compare the range to the date, and report which confidence levels fit. Answering "yes" from feel is not optimism; it is a promise made before estimation, which the commitment policy of section 9.5 exists to prevent.

### 1.5 Three worked scenarios

<a id="three-worked-scenarios"></a>

The three scenarios below are composites written to be realistic rather than flattering. Each one isolates a mechanism from the sections above, runs the arithmetic, and ends with a four-line postmortem. Read them for the fingerprints, because your own plans will contain the same fingerprints in different clothes.

#### Scenario A: the six-week migration that took nine

A team must migrate sixty client repositories off a deprecated API version before a sunset date. The estimate, produced in one meeting, is six weeks. The plan has no reserve, because the work is "mostly mechanical".

| Work item | Estimated | Actual | Where the miss lived |
| --- | --- | --- | --- |
| Discovery of undocumented consumers | 2 days | 9 days | Anchor: "mostly mechanical" assumed the inventory was known |
| Mechanical changes per repository | 12 days | 17 days | Motivated rounding to keep the six-week shape |
| Contract questions to the owning team | 3 days | 8 days | Integration invisibility: waits were nobody's row |
| Integration rehearsal and fixups | 0 days | 5 days | Declared free; hallways do not do rehearsals |
| Straggler cleanup and exceptions | 2 days | 6 days | Unknown unknowns: three repos needed version pinning |
| Reported total | 26 days | 45 days | Six weeks promised, nine delivered |

```text
Postmortem:
1. The estimate was produced from the shape the plan needed, not from a class.
2. Every dropped row (waits, rehearsals) was integration invisibility.
3. No range was published, so the six weeks was consumed as a promise.
4. The class (three past migrations) existed and was never consulted.
```

#### Scenario B: the anchor that cost four weeks

A product manager opens sizing with "the last export took two days; this one is similar, right?" Seven cards are raised in sequence; all land between two and three days. The work is a scheduled-report export with locale-dependent escaping, permission edge cases on shared folders, and a streaming implementation because some reports exceed memory. The team's own export class, built two quarters earlier from five completed exports, has a median of six days and a worst case of nine. No one pulls it, because the room already agrees.

```text
The arithmetic of the room:
  Median card raised:            2.5 days
  Team export class median:      6.0 days
  Implied bias from one anchor:  3.5 days on a single feature
  Features per quarter like it:  8
  Quarterly schedule damage:     about 4 weeks of work priced at half
```

```text
Postmortem:
1. The anchor was the precedent form: n = 1 presented as a class.
2. Silent writes were skipped because "we all agree anyway".
3. The differences list (locales, permissions, streaming) was never run.
4. Detection: card dispersion of 2 to 3 days is suspiciously tight for
   a feature with three known hard edges.
```

#### Scenario C: the honest plan that looked worse

Two candidate plans reach the quarterly review for the same objective. Plan A is a point estimate: eight weeks. Plan B carries a range of ten to fourteen weeks at eighty percent confidence, a named two-week integration reserve, four pre-ranked scope cuts, and a commitment policy promising the core in week ten and the cuts back by week fourteen if nothing slips. Leadership picks A, and B's planner is told to "be more confident". A lands at fifteen weeks with two de-scoped late surprises; B, had it been chosen, would have re-baselined at week three on first actuals and delivered inside its window.

```text
Postmortem:
1. The room read the range as weakness and the point as competence,
   which is the selection effect wearing meeting clothes.
2. The planner packaged honesty without a commitment policy, so the
   range answered a question it cannot answer: "what do you promise?"
3. After the miss, no one updated the room's prior; the next quarter
   repeated the same contest with different names.
4. The fix is packaging, not precision: range plus policy plus cuts
   is a stronger offer than a point, and it survives contact.
```

### 1.6 Defenses ranked by cost

<a id="defenses-ranked-by-cost"></a>

The mechanisms above are not symmetrical in their remedies. Anchoring is cheap to counter with process; unknown unknowns are impossible to counter directly and must be bought down with experiments. The table ranks the standard defenses by the cost to apply them, so a team under time pressure can still pick the two or three it can afford today.

| Defense | Attacks | Cost to apply | Enforced by |
| --- | --- | --- | --- |
| Silent independent writes | Anchoring, cascades | Minutes per sizing | Team habit |
| Composition disclosure ("this excludes ...") | Integration invisibility | One line per estimate | R-PLAN-50 in spirit |
| Reference class consultation | Planning fallacy | One to two hours per plan | Section 3; LAW-P-06 |
| Ranges with stated confidence | Point-collapse, misuse | One line per slice | R-PLAN-50 |
| Named project-level reserve | Integration invisibility | One row and one rule | Section 4.5 |
| Uncertainty register with decision dates | Unknown unknowns | Half a day, then upkeep | WF-P-09; section 6 |
| Pre-ranked scope cuts | Misuse; forced heroics | One table per quarter | Section 9.5 |
| Prediction-versus-outcome review | Bias persistence | One hour per month | Section 12 checklist |

The checklist below is the plan-review form of this section. It can be run in about ten minutes against any plan that contains estimates, and every item traces to a fingerprint in the tables above.

- [ ] No estimate tightened during review without a new fact entering the record.
- [ ] At least one estimate cites past work: a ticket, a slice history, or a written team memory.
- [ ] Every estimate states a range and a confidence, not a bare point.
- [ ] Integration work (reviews, merges, rehearsals, waits) appears as rows, not as assumptions.
- [ ] A reserve exists at the project level, is named, and has a spend rule.
- [ ] Unknowns that block decisions have owners, experiments, and dates.
- [ ] The visible history includes late and cancelled work, not only the approved.
- [ ] What is promised is a window with confidence and cuts, not a point at the cone's mouth.

## 2. Estimation units that work

<a id="estimation-units"></a>

A unit is not a formality. The unit a team estimates in decides what gets counted, what gets averaged, what gets compared across teams, and what gets gamed. The catalog's rule R-PLAN-50 already requires ranges with confidence anchored to an outside view; this section answers the question that rule leaves open: ranges of what? The honest answer is that three units survive contact with real work, and each earns its keep under different conditions. This section compares them without marketing.

### 2.1 What a unit must do

<a id="what-a-unit-must-do"></a>

Before comparing units, state the job. An estimation unit earns its place in a plan only if it passes all five tests below; a unit that fails one can still be used socially, but it must not be the unit the schedule is built on.

- Countable: you can sum a set of items without averaging away the uncertainty.
- Comparable: two estimators sizing the same work with the unit tend to land near each other.
- Observable: completion of one item produces a datum (an actual) the unit can learn from.
- Honest under pressure: gaming the unit degrades something visible rather than something invisible.
- Translatable: stakeholders who speak another dialect (dates, money) can be given a fair conversion, with its error bars named.

The last test is the one teams forget. A unit can be excellent for planning and terrible for promises; that is acceptable, but the plan must then say which unit feeds the commitment conversation and how, or the sponsor will do the conversion silently and badly, which is the point-collapse of section 1.3.

### 2.2 Vertical slices as the house unit

<a id="slices-as-house-unit"></a>

The house unit of this skill is the vertical slice: the smallest unit of work that produces an observable outcome by cutting through the stack (LAW-P-13, R-PLAN-27), sized at roughly one to two person-days (R-PLAN-28), independently verifiable (R-PLAN-29), with done defined before work starts (R-PLAN-34). Slices are not primarily an estimation unit; they are a delivery unit that happens to estimate well. That distinction matters, and it is the reason slices beat every pure estimation scheme in this section.

Slices estimate well for a mechanical reason: they are small enough that estimation error per item is bounded, frequent enough that actuals arrive weekly, and demonstrable enough that "done" is checkable rather than negotiable. A plan of ten slices produces ten completion observations inside two weeks, and ten observations narrow a range faster than any elicitation technique. A plan of five layer phases produces zero observations until the phases converge at the end, which is exactly where the surprises are waiting.

What slices do not do is answer the sponsor's question directly. "How many slices?" is not "when will it ship?" until someone applies velocity, and velocity needs the first two or three actuals before it is more than a guess. The honest sequence is therefore: count slices, estimate each slice as a range (section 5.3), sum the ranges, hold an integration reserve, publish a window, and then replace the window with a date the moment real velocity exists. Plans that skip the last step keep promising windows forever; plans that skip the middle steps promise dates from imagination.

```text
The slice estimate row (copyable):
| Slice | Range + confidence | Anchor | Done clause | Verification |
| --- | --- | --- | --- | --- |
| S1 | 1-2 days at 85% | 3 past similar slices | Demo X on env Y | Command Z |
```

### 2.3 T-shirt sizes: strong form, weak form

<a id="t-shirt-sizes"></a>

T-shirt sizes (S, M, L, XL, occasionally XXL) are the triage unit. Their genuine strength is speed under low information: when a backlog of forty vague requests must be ranked before anyone inspects code, a size assigned in thirty seconds is the correct precision for the question "what deserves inspection first". Sizes also survive disagreement gracefully; two people who disagree whether something is M or L have discovered something useful, while two people who disagree between 5 and 8 points have discovered an argument.

The weak form, and the common one, is using sizes as if they were numbers. Three failures recur. First, arithmetic: sizes do not sum, so a plan of sizes cannot produce a total without an unstated conversion, and the unstated conversion is where optimism hides. Second, drift: S this quarter means what M meant last quarter, and no one can detect the drift because sizes have no anchor to reality. Third, boundary stuffing: an item too big for L becomes XL, and when XL stops being scary, XXL is invented; the size scale silently re-inflates, which is Goodhart's law operating on words instead of points.

The repair, when sizes must feed a schedule, is a published, dated conversion with error bars, reviewed when the team's work changes shape. The conversion below is an example shape, not a universal truth; the numbers must come from the team's own class history, and the wider the sizes, the wider the bands.

| Size | Slice-equivalent band (example) | Honest error bar | Use |
| --- | --- | --- | --- |
| S | 0.5 to 1 slice, under 1 day | 2x | Triage only |
| M | 1 to 2 slices, 1 to 3 days | 2x | Triage; early backlog ranking |
| L | 2 to 5 slices, 3 to 8 days | 2 to 3x | Requires slicing before commitment |
| XL | 5 to 12 slices, 1 to 3 weeks | 3x | Never commit at this size; slice first |
| XXL | Not estimable honestly | Undefined | Refuse; treat as a program, not a ticket |

### 2.4 Story points: the honest comparison

<a id="story-points"></a>

Story points are the industry's default and the most misunderstood unit, so this section takes them seriously rather than dismissively. What points actually do, when they work, is two things at once: they provide relative sizing (comparing items against a calibrated reference item) and they produce velocity (a rolling count of points completed per interval, which is a team-specific conversion rate from points to calendar). Both mechanisms are real. A team with two quarters of stable membership, a stable codebase, and stable scope can forecast from velocity with respectable accuracy, and a fresh team cannot forecast from anything else as well as it will forecast from velocity once it accumulates.

The conditions for points to work are therefore worth stating explicitly, because most point failures are condition failures, not technique failures.

| Condition | What it means | What breaks when it fails |
| --- | --- | --- |
| Stable membership | Velocity is a property of a specific team | Points from team A are meaningless for team B |
| Stable work shape | Items resemble each other in kind | Mixed maintenance and features make velocity noisy |
| Points are not targets | Management never grades the number | Points inflate; velocity becomes fiction (LAW-P-05) |
| Reference item maintained | The calibration item is re-examined | Point drift; 5 this year is 8 last year |
| No cross-team totals | Sum of points across teams is never reported | Aggregation manufactures false precision |

The honest verdict has three clauses. Points are the best available unit for steady-state team forecasting, and teams in that state should use them without apology. Points are the worst unit for one-off planning, cross-team reporting, and contract commitments, because every mechanism they rely on (local calibration, velocity) fails, and the failure is silent. And points are dangerous in exactly one organizational configuration: anywhere the number is visible to someone who can reward or punish it, because LAW-P-14 guarantees the number will be managed, and managed points stop measuring anything. Teams that cannot keep points away from performance conversations should use slices and days instead; it is better to have an honest crude unit than a gamed refined one.

Two side notes for completeness. Points are often defended as "we estimate effort, not time", which is true and also does not rescue cross-team totals, because effort per point is still team-specific. And planning poker, the standard elicitation ritual for points, is valuable mostly for its silent-write step, which counters anchoring (section 1.4); the ritual's benefit survives translation to slices and days.

### 2.5 Ideal days and elapsed days

<a id="ideal-days"></a>

An ideal day is a day of focused, uninterrupted, dependency-free work. Nobody has them. Teams still estimate in ideal days because they are easier to think in, and the distortion is predictable: the ratio of ideal to elapsed time is the fraction of attention the environment actually permits, and it varies by team, by phase, and by how much of the work is coordination.

```text
The conversion nobody writes down:
  elapsed days = ideal days / attention fraction
  attention fraction for a typical product engineer: 0.5 to 0.7
  during a multi-team integration phase:             0.3 to 0.4
```

Elapsed days are the only unit stakeholders can spend, so commitments must eventually be made in them. The discipline is to estimate in the unit your team can calibrate, convert once, in writing, at the commitment boundary, and never convert twice, because a chain of conversions (points to ideal days to elapsed days to quarters) multiplies the optimism at each hop. If the team estimates in slices and days, the conversion is one step and honest; if the team estimates in points and the sponsor speaks quarters, the plan must own the whole chain explicitly or the sponsor will own it silently.

### 2.6 The unit comparison table

<a id="unit-comparison"></a>

The table below is the section's summary and the practical answer to "which unit should we use". It is written for plan authors, not for methodologists, and the last column is the operative one.

| Unit | Best question it answers | Arithmetic | Drift risk | Goodhart risk | Use it when |
| --- | --- | --- | --- | --- | --- |
| Vertical slices | What will we finish next, and what did we learn? | Counts and sums | Low (anchored by actuals) | Low (done is checkable) | Always, for the plan of record |
| Story points | What can this stable team finish next sprint? | Sums via velocity | Medium (reference item) | High if visible to managers | Steady-state teams with stable scope |
| T-shirt sizes | Which of these vague requests deserves inspection first? | None without conversion | High | Medium (scale inflation) | Triage and ranking under low information |
| Ideal days | How much focused work is this? | Sums, then converts | Medium | Low | Never as the published unit |
| Elapsed days with confidence | When does this land, at what confidence? | Sums with reserve | Low (anchored by actuals) | Medium (dates get graded) | Commitment conversations |
| Uncertainty boxes | What do we not know, and how do we buy it down? | Timeboxes and dates | Low | Low (kill criteria) | Unknowns that block decisions |

### 2.7 Choosing a unit and converting between units

<a id="choosing-a-unit"></a>

Four decision rules cover the common situations.

- One plan, one unit of record: the plan's slices, estimates, and actuals live in a single unit; anything else is a translation, and translations are labeled as such.
- Convert once, at the boundary where the consumer actually needs it, in writing, with the error bar named.
- Never average across units or across teams; an average of two incommensurable estimates is a new, quieter guess.
- When a unit starts being graded, stop using it for anything except conversation, and switch the plan of record to slices and days.

The conversion table is the one most teams need, stated with its honest error bars. It assumes a team of three to six engineers with one to two quarters of slice history; teams outside that shape should derive their own from their actuals rather than copying these.

| From | To | Conversion | Error bar | Rule |
| --- | --- | --- | --- | --- |
| Slice count | Elapsed days | count x 1.5 + integration reserve | 1.5x until actuals exist | Reserve from the class, not from hope |
| Story points | Elapsed days | points x team's measured days-per-point | 1.5x within the team; undefined across teams | Never publish cross-team sums |
| T-shirt size | Slices | band from 2.3 | 2x to 3x | Triage only; reslice before commitment |
| Ideal days | Elapsed days | divide by attention fraction | 1.5x | Name the fraction you used |

### 2.8 One backlog, three units

<a id="one-backlog-three-units"></a>

The worked example below runs the same five-item backlog through the three surviving units so the differences are visible rather than asserted. The backlog is a reporting feature: list reports, filter by tenant, export to CSV, schedule by email, and permission-aware sharing.

| Item | T-shirt (triage) | Slices (plan of record) | Points (sprint) |
| --- | --- | --- | --- |
| List reports | M | 2 slices, 2-3 days | 3 |
| Filter by tenant | M | 2 slices, 2-4 days | 3 |
| Export to CSV | L | 4 slices, 4-7 days | 8 |
| Schedule by email | XL | 6-9 slices, 8-14 days | 13, flagged for slicing |
| Permission-aware sharing | L | 4 slices, 4-8 days | 8 |

What each unit reveals and hides, in one line each. The t-shirts ranked the backlog in twenty minutes and hid every risk; that was their job. The slices exposed that scheduling-by-email is really a small program (jobs, retries, templates, bounce handling) and produced the sum the sponsor needs: 18 to 31 slice-days plus reserve. The points produced a sprint forecast the team can hold and a number (13) that quietly reproduces the XL's dishonesty if it is ever summed across teams. None of the three is wrong; the error is using one where another's question was asked.

## 3. Reference-class forecasting

<a id="reference-class-forecasting"></a>

The outside view is the only estimation correction with consistent evidence behind it: what similar work actually took beats what this work is imagined to take (LAW-P-06). Reference-class forecasting is the discipline of making that correction systematic instead of anecdotal. This section is the how-to: what counts as a valid class, how to build one from nothing, a fully filled example, and the failure modes that turn a class into decoration.

### 3.1 The outside view in one page

<a id="outside-view"></a>

Every estimate has two possible anchors. The inside view is the plan itself: this task, these steps, this team, this week. The outside view is the distribution of outcomes for a class of similar past efforts: how long exports took, how long migrations took, how often migrations of this breadth slipped. Kahneman's term for the first is the inside view and for the correction toward the second is reference-class forecasting; the planning skill states the same force as LAW-P-06 with Buehler, Griffin, and Ross's thesis study as the canonical demonstration.

The outside view feels wrong to estimators, and the feeling is worth naming so it can be dismissed. It feels wrong because it ignores the specifics that make this effort special, and some of those specifics genuinely matter. The resolution is sequence, not choice: produce the class-based range first, then adjust for the two or three specifics that are evidenced, and record the adjustment. Estimators who start inside and try to correct outward almost never leave the inside, because the specifics are vivid and the class is a table of numbers. Start where the evidence is, move toward the story, and keep both steps on the record.

### 3.2 What counts as a valid class

<a id="valid-class"></a>

A class is a set of past efforts that match the current work on the attributes that drive its duration. Getting the attributes right is the whole craft; a class of "features" is useless because features vary by orders of magnitude, and a class of "CSV exports" may be exactly right if export shape dominates duration.

| Attribute axis | Examples of values | Why it drives duration |
| --- | --- | --- |
| Work type | export, migration, integration, UI surface, data model change | Different work has different surprise profiles |
| Integration surface | consumers touched, teams involved, third parties | Waits and coordination dominate the tail |
| Codebase conditions | test coverage, deploy friction, data volume | Mechanical work is only mechanical in clean ground |
| Team conditions | same team? familiarity with area? | Velocity is team-specific (section 2.4) |
| Definition state | sliced vs unsliced, verified vs unverified | Unsliced work carries hidden decomposition inside |

Membership rules keep the class honest.

- Include the failures: late, cancelled, and de-scoped efforts carry the tail information; a class without them is curated optimism (the champions' class of section 10.8).
- Minimum viable size is five cases with recorded outcomes; below that, widen the class or widen the range (section 3.6), never invent cases.
- One case is an anecdote, two is a coincidence, three is a pattern worth a wide band, five is a class.
- Recency beats similarity only within limits: three-year-old cases from the same codebase beat last quarter's cases from a different one; when in doubt, prefer matching attributes to matching dates.
- Record the composition of each case (what the duration was made of), because composition is what lets you adjust for differences without pretending precision.

### 3.3 Building a class, step by step

<a id="building-a-class"></a>

The procedure below takes two to three hours the first time and under an hour to maintain. Steps 2 and 6 are where most attempts fail, so they carry the extra caution.

1. Name the class by work type, not by feature: "data exports", not "the reporting epic".
2. Define three to five attribute axes you will match on, and write them down before collecting cases, so you do not retrofit the class to a preferred answer.
3. Collect every past case that matches the axes, including cancelled and de-scoped ones; sources are tickets, slice histories, decision records, and calendars.
4. For each case, record: estimated duration, actual duration, and a one-line composition of the actual (what the time was made of).
5. Compute the distribution: minimum, median (P50), and the 80th to 85th percentile, not just the mean; the mean is where the tail hides.
6. Write the adjustment policy: which attributes of the current work trigger an adjustment, in which direction, and by how much at most; cap total adjustment at plus or minus thirty percent unless a specific evidenced fact justifies more.
7. Publish the class where the plan will cite it: a table in the plan's estimation section, updated when cases land.

```text
The class record (copyable skeleton):
Class name:      data exports
Attributes:      same service, same export runtime, involves permissions
Cases (n):       5 completed, 1 cancelled
P50:             6 days      P85: 9 days     Max: 11 days
Composition:     escaping and locales dominate; streaming appears
                 in cases over 50k rows
Adjustment policy: +50% if streaming required; +1 day per extra
                 locale family beyond the first two; cap +30% total
Last updated:    (date, by whom, source link)
```

### 3.4 The filled example: data exports

<a id="filled-class-example"></a>

The example below is the filled version of the skeleton above, written as it would appear in a plan. The team is asked to estimate "export audit logs to CSV", and the request arrives, as these do, with an anchor already attached ("the last export took two days").

| Case | Request as stated | Estimate given | Actual duration | Composition note |
| --- | --- | --- | --- | --- |
| C1 | Export orders to CSV | 2 days | 4 days | Escaping for 3 locales; no permissions |
| C2 | Export customers to CSV | 3 days | 6 days | Permissions on shared folders doubled the work |
| C3 | Export invoices to CSV | 2 days | 3 days | Clean case; small data |
| C4 | Export usage events to CSV | 4 days | 11 days | Streaming required; data exceeded memory |
| C5 | Export subscriptions to CSV | 3 days | 7 days | Escaping plus permissions plus a load test |
| C6 | Export marketing events (cancelled) | 2 days | 2 days spent | Cancelled at decision gate; effort was real |

```text
Distribution across completed cases (C1-C5):
  Minimum:  3 days
  Median:   6 days   (C2)
  P85:      9.5 days (interpolating between C4 and C5)
  Maximum:  11 days
Estimate given vs actual across the class:
  ratio actual/estimate: 2.0, 2.0, 1.5, 2.75, 2.3
  median ratio:          2.0
The new request: export audit logs to CSV
  Attributes matched: same service, same runtime, permissions likely
    (audit logs are tenant-scoped), escaping likely (log lines carry
    free text), streaming unknown until data volume is checked
Class-based range before adjustment: 6 to 9.5 days at 85%
Adjustments, each with its evidence:
  + streaming likely: data volume unbounded, so assume streaming: +2 days
  + locale count for audit logs: one locale family, so no addition
  Net range: 8 to 11.5 days at 85%, P50 at 8
What gets published (R-PLAN-50 shape):
  "Export audit logs to CSV: 8 to 11.5 days at 85 percent, anchored
   to the team's five-completed-exports class; two adjustments
   recorded (streaming assumed, permissions included). The class's
   median actual-to-estimate ratio is 2.0, which is why the anchor
   of two days was not used."
```

The example's last line is the part worth rehearsing. The two-day anchor did not lose the argument because the planner was confident; it lost because the class contains a measured ratio, and the ratio says first-pass estimates on this work type double. A class is not a weapon against the sponsor; it is a weapon against the estimator's own optimism, and it is aimed inward first.

### 3.5 Ratios versus absolute outcomes

<a id="ratios-versus-absolute"></a>

Two ways exist to use a class: predict from absolute outcomes (past exports took 3 to 11 days) or predict from ratios (past estimates were low by a factor of 1.5 to 2.75, so scale your estimate up). The ratio method is seductive because it seems to respect the current estimate's information, but it inherits the estimate's bias: if the current estimate was produced under an anchor, multiplying the anchor by a median ratio multiplies the anchor's damage. The ratio method also fails when the current estimate is missing entire rows (no integration, no rehearsals), because scaling a wrong composition yields a wrong total with the right-looking shape.

| Method | When it works | When it lies |
| --- | --- | --- |
| Absolute outcomes | Class matches well; composition comparable | When a major attribute differs (streaming, permissions) |
| Ratio on a well-composed estimate | Estimate was produced by slicing, rows complete | Estimate is anchored, or rows are missing |
| Distribution plus adjustments | Almost always, with the policy of 3.3 step 6 | When adjustments are uncapped and become vibes |

Default to the third method: take the class distribution, adjust for evidenced differences, cap the adjustments, and publish. Use ratios only as a sanity check on a composition you trust, and record that you did.

### 3.6 Small classes and missing history

<a id="small-classes"></a>

Most teams, asked to build their first class, discover they have two cases and a memory. That is a start, not a failure, but the response must be honest widening rather than invention.

| Class size | What you can do | What you must not do |
| --- | --- | --- |
| 0 cases | Estimate by decomposition and state that no class exists; record outcomes starting now | Quote a number as if anchored |
| 1 case | Use it as the median with a 2x band in both directions | Treat it as a target |
| 2-4 cases | Report the min, max, and a band around the median; say the class is thin | Compute percentiles and imply precision |
| 5-9 cases | Full distribution with P50 and P85 | Hide cancelled cases |
| 10+ cases | Split the class on a new attribute axis if dispersion is wide | Keep classes wider than they need to be |

Two substitutes exist when history is missing, and both are weaker than a class but stronger than nothing. The first is a borrowed class from a neighboring team with matched attributes, labeled as borrowed, with the adjustment policy applied to the differences. The second is industry folklore used as a prior only, explicitly named as such ("teams report migrations of this breadth take two to four times the first estimate"), never as a measured fact about this codebase.

### 3.7 Keeping the class alive

<a id="keeping-class-alive"></a>

A class that stops receiving outcomes is a rumor. The upkeep is three rules, all cheap.

- Every completed slice or feature with a recorded estimate lands its actual within a week of completion, as one table row, not a memo.
- The distribution and the last-updated stamp are recomputed monthly by whoever owns the estimation checklist; ten minutes is the honest budget.
- A class is retired when its attributes stop matching current work (the runtime changed, the team changed); retire it visibly, with a last line noting why, rather than letting it go stale.

Where the records live matters less than that they live somewhere the plan can cite. This skill's native locations are the slice table's actuals column and the decision records (the catalog's R-PLAN-55 discipline keeps those links valid); a spreadsheet is acceptable at small scale, and the failure to avoid is the private notebook, which is a class of one person and dies with their reassignment.

## 4. Range estimation

<a id="range-estimation"></a>

R-PLAN-50 requires ranges with stated confidence anchored to an outside view. This section is the mechanics of producing such ranges by hand: the elicitation order that defeats the worst distortions, the translation from three numbers to one publishable sentence, what confidence actually means when spoken to a stakeholder, and the arithmetic for combining many small ranges into one project range without pretending precision you do not have.

### 4.1 Why the range is the honest shape

<a id="range-honest-shape"></a>

A point estimate answers a question nobody asked with a precision nobody has. What a sponsor needs to know is when the work lands with what confidence and at what cost in scope; that answer is intrinsically an interval plus a probability, because the work's duration is a random variable whose distribution the team can sample but not control. The point estimate is the interval with its edges amputated, and the amputation is not neutral: the planning fallacy guarantees that what survives the amputation is the optimistic edge.

The range is also the only shape that can improve. A point that misses is just wrong; a range that misses tells you which side it missed on, and a sequence of ranges with recorded actuals becomes a calibration record, which is the raw material of every technique in sections 3 and 12. Estimating in ranges is therefore not a stylistic preference; it is the difference between an organization that can learn from its estimates and one that can only argue about them.

One honesty note before the mechanics: a range is only as honest as its widest use. If the plan publishes "three to five days at eighty percent" and the team privately believes six is likely, the range is a decoration. Eliciting the range is a truth-finding procedure, not a formatting one, and the next section is written as a procedure for exactly that reason.

### 4.2 Best, likely, worst: the elicitation order

<a id="elicitation-order"></a>

The classic three-point technique asks for best, likely, and worst cases. The order of asking changes the answers, because the first number spoken becomes the anchor (section 1.4) and the likely case is where optimism lives. The order below is the one that survives contact with real rooms.

| Order | Ask | Why this position | What it surfaces |
| --- | --- | --- | --- |
| First | Worst case | Optimism has not organized its defense yet; the brain reaches for risks first | The risk list, in the estimator's own words |
| Second | Best case | Now it is a boundary question, not a wish | The floor, which is nearly useless alone but cheap |
| Third | Likely | Between two anchors, not in the open | A middle that the estimator must defend against both edges |
| Last | The confidence claim | "When you say likely, how often are you right?" | Calibration, which is the number that makes the range mean anything |

Two rules make the elicitation robust. First, the worst case must be a scenario, not a number: "what happens if the streaming case turns out to be required?" produces a number the estimator can defend, while "what is your worst case?" produces a number the estimator trimmed for appearance. Second, the three points must be elicited independently when more than one estimator is present, because the moment one person's worst case is heard, everyone else's collapses toward it; silent writes first, then reveal, then reconcile by discussing scenarios rather than numbers.

The best case deserves its own warning. It is nearly useless as a forecast and must never be the published number, but it is not useless as a diagnostic: a best case that equals the likely case means the estimator cannot name a single thing that could go better than their mental default, which is a sign the task has been thought through; a best case far below the likely case with no reason attached is a sign the estimator has a private hope they have not voiced, and the facilitator should ask what it is.

### 4.3 From three numbers to one stated range

<a id="three-numbers-to-range"></a>

The published form required by R-PLAN-50 is "range at confidence", for example "three to five days at eighty percent". The three elicited points are raw material; the published range is derived from them by the rules below, which are deliberately conservative because the planning fallacy is already inside the raw material.

- The published low is the best case, unless the best case came with an unvoiced hope attached, in which case it is the likely case.
- The published high is the worst case, but only if the worst case was a scenario with named causes; a worst case with no scenario behind it is a wish, and the published high becomes the likely case plus the cost of the top risk.
- The confidence claim belongs to the interval as a whole: "eighty percent" means that if the team did this kind of work repeatedly under the same conditions, four times in five the outcome would fall inside the stated bounds.
- If no confidence claim is offered, the range is assumed to be fifty percent, and the plan says so; a confidence-free range is allowed, but its meaning must not be inflated by silence.

```text
Worked derivation:
  Elicited: best 2 days (scenario: data fits memory, one locale),
            worst 9 days (scenario: streaming required, two locale
            families, permissions edge case found late),
            likely 4 days, claimed confidence 60%.
  Rule 1:   low = 2 (best case had named reasons, not hope).
  Rule 2:   worst 9 came with scenarios, so high = 9.
  Rule 3:   claimed confidence 60%, but the interval best-to-worst
            that survived scenario pressure is usually wider than the
            claim; the elicitor checks with the calibration question:
            "of your last ten 60% claims, how many landed inside?"
  Published: "2 to 9 days at 60 to 80 percent, P50 at 4; the high
            side is driven by the streaming scenario, which is
            testable for one day of work (see uncertainty register
            row U-2)."
```

The derivation's last line is the part that changes meetings: when the widest uncertainty is driven by one named, testable scenario, the range can be bought down. Publishing which scenario owns the high edge turns the estimate from a mood into a menu, and the menu is the uncertainty register of section 6.

### 4.4 Confidence in plain language

<a id="confidence-plain-language"></a>

Confidence statements die in translation, so this section fixes the dialect. "Eighty percent" spoken to a stakeholder must be paraphrased or it will be heard as "basically certain". The paraphrases below are tested in reviews and status meetings; they are long because they have to survive being heard once, by someone distracted, without a follow-up question.

| Claim | Plain paraphrase to say out loud | What it does not mean |
| --- | --- | --- |
| 50% | "Coin flip: one chance in two the work runs past the high end" | Not a weak estimate; it is the honest state before narrowing |
| 80% | "If we did five efforts like this, four would land inside the window" | Not "we are eighty percent done" and not "most of it is sure" |
| 85% with a named high driver | "The window holds unless the streaming scenario turns out real; one day of work buys that answer" | Not a guarantee with a hedge |
| P50 | "The middle of our history: half of similar work finished sooner, half later" | Not the most likely single day, and not the promise |
| P85 | "The date we would not expect to miss more than one time in five" | Not a safe promise; it is the edge of what history supports |

Calibration is what makes these claims meaningful, and calibration is made by feedback, not by talent. The loop is small: record the claim with the range, record the actual, and once a month review the hit rate by confidence bucket. A team that discovers its "eighty percent" claims hit sixty percent of the time now owns a correction it can apply mechanically, and that discovery, uncomfortable as it is, is the single most valuable datum an estimation practice can produce. Section 12's closing checklist includes the monthly review; the only rule to add here is that the review is blameless by policy, because the first team meeting where missing a range carries a penalty is the last meeting where anyone publishes a wide range honestly.

### 4.5 Combining slice ranges into a project range

<a id="combining-ranges"></a>

The naive move is to sum every slice's worst case and announce the total. It is dishonest in the safe direction but dishonest: not every slice's worst case occurs, and the sum of worsts produces a number the team itself does not believe, which then gets quietly discounted by everyone who sees it. The move that works is to sum the P50s, sum the widths, and add an integration reserve sized from the reference class, as the worked table below shows.

| Slice | P50 (days) | Range (days) | Anchor |
| --- | --- | --- | --- |
| S1 walking skeleton | 1.5 | 1 to 2.5 | Past skeleton, same service |
| S2 list endpoint + test | 1.0 | 0.5 to 2 | 3 similar endpoints |
| S3 tenant filter | 1.5 | 1 to 3 | Permissions work took double |
| S4 CSV stream small data | 2.0 | 1.5 to 3 | C3 of the export class |
| S5 CSV stream full data | 3.0 | 2 to 6 | C4: streaming cases doubled |
| S6 escaping and locales | 2.0 | 1.5 to 3.5 | C1, C5 |
| S7 schedule job skeleton | 2.0 | 1.5 to 3 | New area: no anchor, wide band |
| S8 delivery and bounce handling | 2.5 | 1.5 to 4.5 | New area: wide band |
| S9 permission-aware sharing | 2.5 | 1.5 to 4 | C2, C5 |
| S10 docs, load test, rollout | 1.5 | 1 to 2.5 | Standard tail row |
| Sum | 19.5 | 12.5 to 34 | |

```text
Combination rules:
  P50 of the project:  19.5 slice-days + reserve
  Reserve:             20% of P50 from the class's ratio spread
                       (class ratio spread 1.5x to 2.75x on the
                       relevant work type), so 4 days, named
  Project range:       16 to 26 days at 80 percent
  Rule of honesty:     never publish a range narrower than the sum
                       of the P50s; the reserve exists because the
                       slices' integration is not anyone's slice
```

Three placement rules for reserves, all learned expensively somewhere by someone. The reserve lives at the project level, never distributed into slices, because distributed reserve is invisible reserve and gets spent by the first optimistic slice. The reserve is named and has a spend rule: it is consumed by decision at a review, recorded against a cause, never by silence. And the reserve is not a pad for scope growth; scope growth goes through the change conversation, because a reserve spent on silently added scope teaches the organization that estimates are negotiable in one direction only.

### 4.6 How ranges distort under pressure

<a id="ranges-under-pressure"></a>

Ranges are honest in calm rooms and deform in squeezed ones, and the deformations are consistent enough to name and counter in advance.

| Distortion | What happens | Detection | Counter |
| --- | --- | --- | --- |
| Range collapse | "Three to five" becomes "three" in the status report | Compare the report line to the plan line | Publish ranges in the status verbatim (R-PLAN-50) |
| Deadline inversion | The high edge is trimmed until the range fits the available time | The range's width shrank while scope grew | Re-anchor to the class; re-run 4.5 |
| Confidence creep | The same range is quoted at rising confidence without new evidence | Confidence claim moves, range does not | Require a narrowing event for each claim change |
| Edge drilling | Only the low edge is discussed, until it feels like the estimate | Meeting minutes cite one number | Read the range aloud in every review |
| Reserve stigma | The reserve is renamed, then spent, then missed | Reserve spend has no cause records | Spend rule from 4.5, enforced at review |

The general principle behind all five counters is the same: the range is an artifact with a record, not a mood in a meeting. Wherever the range is restated, the restatement is checked against the plan, and wherever the range changes, the change is accompanied by the evidence that produced it. A team that holds this line will be accused of rigidity exactly once, and then trusted in a way that teams who bend the range in every review never are.

## 5. Decomposition accuracy

<a id="decomposition-accuracy"></a>

Decomposition is the planning skill with the largest effect on estimation accuracy, and the largest capacity to lie. Sliced work estimates better, verifies better, and narrows the cone faster (sections 2.2, 4.5, and R-PLAN-28's rationale); but slicing done for the estimate's sake fragments work into pieces whose sum reproduces the original optimism with better formatting. This section gives the craft: what decomposition genuinely improves, the squinty test that keeps slices honest, the per-slice estimate row, a worked decomposition with numbers, and the two ways the practice fails.

### 5.1 What decomposition improves and what it hides

<a id="decomposition-improves"></a>

Decomposition improves estimation for a statistical reason: the error of a sum of small items grows more slowly, relative to the total, than the error of one large guess, because small items expose their surprises early and individually. A nine-day estimate is one bet; nine one-day slices are nine bets, each of which returns an actual within days. The cone narrows on data, and decomposition is how a plan manufactures data.

What decomposition hides is the integration between the pieces. This is the oldest observation in the field, and it is mechanical: slicing adds seams, seams add coordination, and coordination was invisible in the monolithic estimate. The accounting rule that keeps decomposition honest is therefore fixed: the estimate of the decomposed work is the sum of the slices' ranges plus an integration reserve that was not present before slicing. A decomposition whose total equals the original estimate exactly has not revealed hidden work; it has rebranded it.

| Decomposition effect | Sign it is working | Sign it is hiding something |
| --- | --- | --- |
| Error exposure | First two slices land outside their ranges and the ranges move | All slices land "on estimate"; nothing is learned |
| Cone narrowing | The project range tightens after each slice actual | The range was narrow at the start and stays narrow by denial |
| Hidden work surfacing | Slicing adds rows (config, migration, docs) nobody estimated before | Slice count grew but the total did not |
| Verification cost | Each slice names its verification; fixtures get built early | Slices verify only against doubles, or not at all |
| Integration | Reserve exists and gets spent against named causes | Seams discovered late, each one a replan |

### 5.2 The squinty test for slice size

<a id="squinty-test"></a>

R-PLAN-28 sets the bound: one to two person-days, split anything beyond, batch anything under an hour. The bound is arithmetic; the test below is judgment, and it exists because arithmetic arrives after the slice is already described, when the real question is whether the description names a unit of work a person can finish and demonstrate. The test is called squinty because it is run on the slice description the way a designer squints at a layout: blur the details, look at the shape.

The test has three questions, asked in order, each with a decisive answer.

1. Can you see the demo? Squint at the slice description and imagine the moment it is shown working. If no specific demo appears (a screen that lists something, a command that outputs something, a job that delivers something), the slice is too big or too horizontal; it is a layer wearing a slice's clothes. Vertical slices demo; layers describe.
2. Can you be wrong about it in a way that matters? A slice worth estimating carries a real uncertainty: an interface might move, a fixture might not exist, an edge case might dominate. If nothing could go wrong except "it takes longer than thought", the slice is either trivially small (batch it with a neighbor) or the estimator has not looked. If too much could go wrong (more than one demo's worth of unknowns), it is too big.
3. Can you say the description aloud in one breath? The breath test is crude and effective: a slice description that needs two breaths usually contains two slices, and the second one is the one hiding the risk.

The table below runs descriptions through the test so the judgment is visible.

| Slice description | Squinty verdict | Reason | Repair |
| --- | --- | --- | --- |
| "Build the reporting engine" | Fail 1 and 3 | No demo; two breaths of architecture | Slice into the worked example of 5.4 |
| "Add CSV export button to reports list" | Fail 2 | Demo visible but no named uncertainty; probably batchable | Pair with the escaping slice or split by data size |
| "Stream exports over 50k rows without loading the file in memory" | Pass | One demo (large export completes), one named uncertainty (streaming works at scale) | Estimate wide; this is the high-edge owner |
| "Refactor the report query layer for reuse" | Fail 1 | No observable outcome; horizontal layer work | Re-cut as: "reports list reads via shared query helper, demo on list endpoint" |
| "Make exports tenant-safe" | Pass, barely | Demo: export as tenant B omits tenant A rows; uncertainty: permission model edge cases | Keep; name the edge cases in done clause |
| "Handle escaping for locale families" | Pass | Demo: export with quotes, commas, and CJK strings round-trips | Keep, unless locale count makes it two breaths |

The test's quiet benefit is that it produces estimation information for free. A slice that passes question 2 names its uncertainty, and the named uncertainty is either estimable (put it in the range) or testable (put it in the uncertainty register, section 6). Slices that cannot name an uncertainty and cannot demo are the ones that later become the schedule's silent tax.

### 5.3 The per-slice estimate row

<a id="per-slice-estimate-row"></a>

The slice row is where the whole apparatus meets the page. R-PLAN-50's range-plus-confidence, R-PLAN-34's done clause, and R-PLAN-37's verification method are three columns of the same row, and the row is only complete when all three exist, because each one checks the other two.

| Column | Field | What it forces | Failure it prevents |
| --- | --- | --- | --- |
| Estimate | Range + confidence + anchor | Outside view per R-PLAN-50 | Planning fallacy; point-collapse |
| Done | Done clause naming the demo | Completion is decidable | Ninety-percent-done ledgers (10.6) |
| Verify | Verification method or command | The claim is checkable | Estimates that cannot produce actuals |
| Learn | Which uncertainty the slice narrows | Each slice buys information | Work that only consumes the calendar |

```text
The completed row (copyable):
| Slice | Estimate | Done clause | Verification | Narrows |
| --- | --- | --- | --- | --- |
| S5 stream full-data exports | 2-6 d at 80%, anchor C4 | 120k-row export under memory cap on staging | fixtures/load_export.sh, assert peak RSS | Streaming scenario; re-baselines S7, S8 |
```

The "Narrows" column is the row's least conventional field and the one that most improves plans. Slicing for risk reduction is R-PLAN-30's ordering rule, and the column is where that rule becomes checkable: a slice that narrows nothing and demos nothing is a row whose place in the order needs a reason. It also connects the slice table to the uncertainty register, because a slice that narrows a register row is how the register's experiments get paid for in delivery rather than in a separate research phase.

### 5.4 Worked decomposition: the reporting engine

<a id="worked-decomposition"></a>

The before state: one ticket, "build the reporting engine", estimated at nine days by the team lead, unsplit, with everyone quietly assuming someone else will slice it later (the exact bad example the catalog's R-PLAN-28 cites). The decomposition below is what the ticket becomes after the squinty test and the walking-skeleton rule (R-PLAN-31) are applied. Numbers are slice-days; the export class from section 3.4 supplies the anchors.

| Slice | Demo | Estimate | Anchor | Narrows |
| --- | --- | --- | --- | --- |
| D1 Walking skeleton: one hard-coded report renders from staging data | Report page renders one row set | 1-2 d at 85% | Past skeleton, same service | Whether the render path works at all |
| D2 Report list and detail from real query layer | List shows three reports, detail renders | 1-2.5 d at 80% | 3 similar endpoints | Query layer reuse assumption |
| D3 Tenant filter with permission checks | Tenant B sees only its rows | 1-3 d at 75% | C2, C5 of export class | Permission edge cases |
| D4 CSV export, small data | 500-row export downloads | 1.5-3 d at 80% | C1, C3 | Export runtime choice |
| D5 CSV export, large data, streaming | 120k-row export under memory cap | 2-6 d at 75% | C4 (streaming doubled) | The dominant uncertainty |
| D6 Escaping across locale families | CJK, quotes, commas round-trip | 1.5-3.5 d at 80% | C1, C5 | Locale coverage assumption |
| D7 Scheduled email delivery skeleton | Job sends one report on schedule | 1.5-3 d at 70% | No anchor; new area | Whether the job infra holds |
| D8 Bounce and failure handling | Failed delivery lands in retry and alert | 1.5-4.5 d at 70% | No anchor; wide band | Failure-path cost |
| D9 Docs, load test, rollout toggle | Runbook page + flag flip rehearsal | 1-2.5 d at 85% | Standard tail row | Nothing; it pays debts |

```text
Totals and comparison:
  Original ticket:        9 days, one point, no reserve
  Decomposed P50 sum:     15.5 days
  Integration reserve:    3 days (slicing added eight seams)
  Project range:          14 to 27 days at 80%
  The honest statement:   the ticket was not a 9-day ticket; it was
                          a 15-to-27-day feature wearing a 9-day
                          costume, and slicing is how the costume
                          came off.
```

The comparison's lesson is not "slicing makes everything bigger"; it is that slicing moves the estimate toward the truth before the calendar moves it there instead. The same nine-day ticket sliced after commitment would have produced the same total as a sequence of missed dates. Decomposition is estimation accuracy purchased with planning hours, and it is the cheapest accuracy on the market.

### 5.5 Estimation theater by fragmentation

<a id="estimation-theater"></a>

The failure mode of decomposition done for show has a signature: the slice count went up, the total did not, and the slices are horizontal. The three tells, each checkable in a five-minute review, are listed with their corrections.

- The sum that did not move: nine slices now sum to the original nine days. If slicing revealed nothing, it was not slicing; it was relabeling. Correct by re-running the squinty test; the hidden rows (config, migration, fixtures, docs, rollout) are usually missing.
- The layer parade: slices named "frontend", "backend", "data layer", "tests". These are phases, not slices; they demo nothing individually (R-PLAN-27). Correct by cutting through the stack so each slice produces an observable outcome.
- The verification vacuum: slices with no command, no fixture, no assertion. Unverifiable slices cannot produce actuals, so the cone never narrows no matter how many slices exist. Correct by requiring the Verify column before the slice enters the plan (R-PLAN-37).

Fragmentation has a cousin worth naming: the tick-box slice, sized under an hour, created so the board shows motion. R-PLAN-28 says batch these, and the reason is informational, not aesthetic; an hour of work produces no estimation signal and clutters the record that calibration depends on.

### 5.6 The one-in-five bound as a dial

<a id="one-in-five-dial"></a>

R-PLAN-28's verification sets a review threshold: more than one slice in five outside the size bound fails the plan's review. The threshold is worth reading as a dial rather than a gate, because what it actually measures is the plan's estimation maturity.

| Reading | What it means | Appropriate response |
| --- | --- | --- |
| Zero out of bound | Either disciplined slicing or slices too coarse to be honest | Spot-check the largest three slices with the squinty test |
| One to two in ten out of bound | Normal plan under time pressure | Require the out-of-bound slices to carry named splitting plans |
| One in five out of bound | The threshold: review fails until fixed | Split or re-scope before approval; record the deviation if kept |
| One in three out of bound | Sizing is aspirational; the plan is a wish list | Return to decomposition; do not pass review |

The dial also works in delivery. When completed slices repeatedly land at three to four days, the slices were not one-to-two-day slices; they were mis-sized, and the correct move is to re-baseline the plan's remaining ranges against the observed size rather than to keep pretending the bound held. That re-baseline is section 8's trigger T-1, and it is the most common trigger in practice.

## 6. Uncertainty registers

<a id="uncertainty-registers"></a>

An uncertainty register is the artifact that turns "we do not know yet" from a mood into a managed inventory. WF-P-09 schedules the register into the planning-under-uncertainty workflow; LAW-P-12 supplies the force behind its most important column, the cheapest experiment. This section goes deeper than either: what belongs in the register and what does not, the schema with each column's discipline, the craft of restating vague unknowns as answerable questions, the menu of instruments ordered by price, the decision-date discipline that keeps unknowns from expiring into accidents, and a fully filled example.

### 6.1 What belongs in the register

<a id="what-belongs-in-register"></a>

Three kinds of items get proposed for registers, and only one of them belongs. An unknown is something the world has not told you yet, and a measurement could answer it. A risk is something you know could go wrong, with a probability and a cost; risks belong in the risk register, which this volume does not duplicate. A preference is something the team or the requester wants; preferences belong in the problem brief or the decision record, and dressing a preference as an unknown is the most common register pollution, because it launders advocacy into epistemics.

| Item type | Test | Belongs in | Example |
| --- | --- | --- | --- |
| Unknown | A measurement could answer it; two honest people could get different answers | Uncertainty register | "Does export volume exceed memory limits at current data sizes?" |
| Risk | It could go wrong; you can name the harm and assign a probability band | Risk register | "Vendor rate limits could throttle the sync; band: 10-30%" |
| Preference | It is wanted, not discovered | Problem brief, decision record | "The sponsor prefers scheduled delivery over pull" |
| Already answered | A citation exists | Not the register; cite it | "Auth uses the platform library (ADR-14)" |

The test for register membership is the answerable-question test, and it is applied at admission, not later. "Multi-tenancy might be hard" is not an unknown; it is a feeling. "Does the shared query helper leak tenant context under the reporting permission model?" is an unknown: specific, measurable, and blocking a named decision. The restatement craft is section 6.3.

### 6.2 The register schema

<a id="register-schema"></a>

The register is a table with ten columns. The columns are few enough to maintain and each one carries a discipline; a register with fewer columns stops being an instrument, and one with more stops being maintained.

| Column | Content | Discipline |
| --- | --- | --- |
| ID | Stable identifier (U-1, U-2, ...) | Never reused; superseded rows keep their ID and a successor pointer |
| Question | The unknown as one answerable sentence | Passes the answerable test; no compound questions |
| Blocks | The decision that cannot be made until the answer exists | A named decision, not "the plan" |
| Instrument | The cheapest experiment that could answer it | Chosen from the menu in 6.4; reachable, not wished for |
| Cost | Instrument price in hours or days, stated as a range | Honest to the same standard as slice estimates |
| Owner | One person's name | A name, never a team; the team is the fallback, not the owner |
| Decision date | When the blocked decision must be made | Set by the decision's calendar, not by the experiment's |
| Kill criteria | What result ends the instrument early | Written before the instrument runs (WF-P-09 discipline) |
| Status | Open, running, answered, expired, superseded | Changes are dated; answered rows keep their answer and evidence |
| Evidence | Where the answer lives | A link to the spike note, log query, or interview summary |

Three column rules prevent the quiet failures. The Blocks column is what makes the register load-bearing: an unknown that blocks nothing is trivia, and trivia can wait or die. The Owner column exists because unowned unknowns are the ones that expire into accidents; "the team will find out" is how a register becomes a wishlist. And the Kill criteria column is written before the instrument opens, because criteria written after results start arriving are justifications, not criteria.

### 6.3 Turning unknowns into answerable questions

<a id="answerable-questions"></a>

Most proposed unknowns arrive as feelings wearing question costumes. The restatement moves are few and learnable: name the measurement, name the condition that makes the answer true or false, and split compounds. The pairs below show the moves on realistic inputs.

| As proposed | Restated | Move |
| --- | --- | --- |
| "Multi-tenancy might be hard" | "Does the shared query helper leak tenant context under the reporting permission model? Test: run the tenant-isolation suite against the reporting schema." | Name the mechanism and the measurement |
| "The vendor API might be slow" | "What is the p95 latency of the vendor's report endpoint under our production-shaped load? Instrument: staged probe with synthetic load, one day." | Name the metric, the load shape, the instrument |
| "Users might not want scheduled reports" | "Of eight design-partner accounts, how many configure a schedule when offered in-app during a two-week window?" | Name the population, the offer, the window, the count |
| "Migration might lose data" | "Does the migration replay produce identical row counts and checksums for the ten largest tables on the production snapshot?" | Name the acceptance comparison |
| "The rate limit might bite" | "Does our observed call pattern (last 30 days of logs) exceed the vendor's documented burst limit at peak?" | Name the data source and the comparison |
| "Testing this will be a pain" | "Can the export job run against the recording fixture with deterministic output? Test: one spike box, kill if fixtures exceed two days of work." | Name the artifact that makes testing cheap |

Three restatement rules keep the register clean. One question per row; a compound question ("is it fast enough and reliable enough") produces answers that satisfy whichever half was easier, and both halves deserve their own instrument. The answer's form is stated in the question (a count, a latency figure, a checksum match), because an answer form that cannot be named cannot be checked. And the question must be falsifiable in the register's lifetime: an unknown whose answer arrives after the decision date is not an unknown anymore; it is a bet, and the plan should record it as one.

### 6.4 Choosing the cheapest experiment

<a id="cheapest-experiment"></a>

LAW-P-12 says the cheap question is asked first. The register operationalizes it with a menu, ordered by price, because the common failure is jumping to the expensive instrument (a spike, a prototype) when a log query would have answered the question in an afternoon. The menu below is the standard ladder; the rule is to take the lowest rung that could plausibly answer the question, and to say why a lower rung was skipped.

| Rung | Instrument | Typical cost | Answers questions of the form |
| --- | --- | --- | --- |
| 1 | Log or metric query on existing data | Minutes to hours | "What is actually happening today?" |
| 2 | Citation check (docs, ADRs, incident reports) | Minutes | "What did we already learn before?" |
| 3 | Sandbox or staging probe with real credentials | Hours | "Does it behave as documented?" |
| 4 | Five customer conversations or usage reviews | Half a day to two days | "Do users do or want this?" |
| 5 | Fake door or thin slice behind a flag | One to three days | "Will anyone use it if we build it?" |
| 6 | Spike box: throwaway code answering one question | One to three days, timeboxed | "Can it be built the way we imagine?" |
| 7 | Production experiment behind a feature flag | Days plus review discipline | "Does it behave in production conditions?" |
| 8 | Full prototype | Never the first instrument | (Almost nothing that rungs 1-6 could not answer cheaper) |

Two selection rules live alongside the menu. Reachability: an instrument the team cannot actually operate is a wish, and the register says so rather than scheduling it; WF-P-09's precondition about reachable instruments is the rule. Kill criteria: every instrument above rung 2 gets criteria written before it opens, because the spike that "just needs one more day" is the permanent spike of section 10.9 in embryo. The ladder also interacts with the decision date: when the date is close, the reachable rung is chosen even if a better rung exists, and the register records that compromise instead of hiding it.

### 6.5 Decision dates and expiry

<a id="decision-dates"></a>

The Decision date column is the register's clock, and its discipline is what separates a register from a list of worries. Every unknown blocks a decision, and every decision has a latest responsible date: the point after which making it, or not making it, starts costing real money, usually because downstream work must assume an answer. The register's rule is that the decision date is set from the decision's calendar, not from the experiment's convenience, and when the two conflict, the register records the conflict instead of quietly moving the date.

An expired unknown is an open row whose decision date has passed without an answer. Expiry is not a shame state; it is a state with a defined consequence: the blocked decision gets made on the evidence available, the row is marked expired, and the plan records what was assumed. Teams that let expired rows sit open are not managing uncertainty; they are accumulating it. The weekly register review (section 8.3) checks the dates before anything else, because dates are the only column that moves on its own.

```text
The expiry rule, stated once:
  If the decision date passes and the answer is absent, the decision
  is made with what exists, the assumption is recorded in the plan,
  and the register row links to that assumption. The unknown does
  not silently roll forward, because a rolled-forward unknown is an
  assumption that has learned to hide.
```

### 6.6 The filled example

<a id="filled-register-example"></a>

The example below is a register as it would appear mid-plan for the scheduled-reports feature whose slices appeared in sections 4.5 and 5.4. Three of its rows have already resolved, and the narrative after the table shows what the resolutions did to the estimate.

| ID | Question | Blocks | Instrument | Cost | Owner | Decision date | Kill criteria | Status | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| U-1 | Does export volume exceed memory limits at current data sizes? | D5 slice design; runtime choice | Rung 1: query on row counts for top 20 accounts | 2 hours | R. Vance | day 3 | N/A (rung 1-2 need none) | Answered: yes, top accounts exceed | Spike note SN-3 |
| U-2 | Does streaming via cursor keep peak RSS under the cap at 120k rows? | D5 estimate width; D7 design | Rung 6: spike box, throwaway cursor script | 1-2 days | R. Vance | day 10 | Kill if two days pass without RSS improvement; then budget a batch approach | Answered: streaming holds at 120k | SN-4 |
| U-3 | Do design partners want scheduled delivery? | Scope cut ranking; D7-D8 priority | Rung 4: five partner conversations | 1 day | M. Okafor | day 6 | Kill if three conversations give the same clear signal either way | Answered: 4 of 5 want schedules | Interview note IN-2 |
| U-4 | Does the vendor mail API accept our bounce webhook format? | D8 bounce handling | Rung 3: staging probe with sandbox keys | Half a day | J. Lis | day 12 | Kill after one day; fall back to polling bounces | Open | - |
| U-5 | Does the reporting permission model leak tenant context via the shared query helper? | D3 estimate; D9 rollout | Rung 6: tenant-isolation suite against reporting schema | 1 day | S. Braun | day 8 | Kill if suite needs schema changes beyond one day | Open | - |
| U-6 | Is the quarterly reporting spike (jobs infra) stable under backfill load? | D7-D8 scheduling design | Rung 3: staging probe replaying last quarter's job volume | Half a day | J. Lis | day 15 | Kill if replay reveals infra work beyond one day; escalate to platform | Open | - |
| U-7 | Do exports need locale-aware number formatting for EU partners? | D6 scope | Rung 2: contract review of partner requirements | 1 hour | M. Okafor | day 4 | N/A | Superseded by U-7b: yes for two partners | Decision note DN-1 |

```text
What the resolutions did to the estimate:
  U-1 answered:     the streaming scenario became real; D5's high
                    edge stopped being hypothetical, and D5 was
                    scheduled early (R-PLAN-30: risk first).
  U-2 answered:     streaming holds; D5 re-baselined from 2-6 days
                    at 75% to 3-5 days at 85%. Project range moved
                    from 16-26 to 17-24 at 80%.
  U-3 answered:     schedules are wanted; the pre-ranked scope cut
                    "drop scheduled delivery" dropped to last place,
                    and D7-D8 stayed in scope.
  U-7 resolved:     EU formatting is required for two partners;
                    D6 grew by one day, and the growth was recorded
                    against a cause, which is the reserve's spend
                    rule from 4.5 doing its job.
Narrative in one line: the register is not paperwork next to the
  plan; it is the plan's sensory system, and its answers are the
  only legitimate reason an estimate moves.
```

### 6.7 Register hygiene

<a id="register-hygiene"></a>

Registers fail in recognizable ways, and the review checklist below catches them in minutes.

| Failure | Signature | Correction |
| --- | --- | --- |
| The wish instrument | An instrument the team has no credentials, access, or skill to run | Mark unreachable; choose a reachable rung; say the compromise |
| The permanent unknown | A row open across two decision dates, rolled forward each time | Force the expiry rule of 6.5; record the assumption |
| The compound question | One row, two instruments, one answer that satisfies half | Split the row; supersede the original with a pointer |
| The laundered preference | A "unknown" whose answer is fixed by the requester | Move to the brief; the register is for discoverable facts |
| The dead register | Last status change older than the last two slice actuals | Weekly review from 8.3; register without review is decoration |
| The owned-by-everyone row | Owner column says a team name | Name a person; the team is the fallback |

One closing rule ties the register to the rest of this volume: every answered row that touches a slice estimate must end as an anchor citation or a re-baseline entry, because an answer that changes nothing was either not load-bearing or was ignored, and the plan should say which. This is the mechanism by which the uncertainty plan of WF-P-09 hands over to the build plan without losing information.

## 7. The cone of uncertainty in practice

<a id="cone-of-uncertainty"></a>

The cone of uncertainty is the observation that estimates made early in a project are wide, and estimates made late are narrow, with the range tightening as decisions accumulate. LAW-P-14 states the force. The popular version of the chart is misleading in one crucial way, and fixing that misreading is this section's first job, because teams who believe the cone narrows by itself wait for narrowing and are still waiting at the deadline.

### 7.1 The cone, stated honestly

<a id="cone-stated-honestly"></a>

Early estimates are wide for a reason that has nothing to do with estimator skill: early in the work, the work itself is still being defined. The requirements are moving, the inspection of the codebase has not happened, the third party has not been probed, and nobody knows whether the feature is four slices or fourteen. An honest estimate at that phase is wide because the object being estimated does not yet have a fixed shape. The cone is not a failure of the estimate; it is the estimate describing reality correctly.

The misleading part of the popular chart is its implied causality: time passes, so uncertainty shrinks. Time narrows nothing. Narrowing is done by specific events: the problem statement hardens, the inspection lands, the slices are cut, the first actuals arrive, the spike answers its question. A project that consumes weeks without those events has a wide cone and a shrinking schedule, which is the worst combination a plan can occupy, and it is common enough to have earned its own anti-pattern (10.5, the cone-denial date).

```text
The two honest sentences about the cone:
  1. The estimate is wide early because the work is undefined early.
  2. The estimate narrows when defining events occur, and only then.
Everything else in the popular chart is decoration.
```

### 7.2 The phase table

<a id="cone-phase-table"></a>

The table below maps phases to typical range widths and, more importantly, to the events that actually do the narrowing. The widths are stated as multiples of the P50 and are drawn from common industry experience; a team with its own class history (section 3) should replace them with its own ratios, which will usually be tighter on familiar work types and wider on novel ones.

| Phase | Work's state | Typical range | Event that narrows it | Artifact produced |
| --- | --- | --- | --- | --- |
| Conception | A title, a feeling, or a mandate | 0.25x to 4x of nothing; refuse to estimate | Problem statement hardens (WF-P-01) | Four-part problem brief |
| After problem definition | Users, barriers, outcome named | 0.5x to 2x of P50 | Codebase inspection (R-PLAN-09 to R-PLAN-16) | Inspection notes with evidence |
| After architecture choice | Options compared, one chosen | 0.7x to 1.5x of P50 | Two-option decision record (R-PLAN-17, R-PLAN-25) | ADR with reversibility class |
| After slicing | Slices cut, sized, ordered | 0.8x to 1.25x of P50 | Squinty test and estimates per slice (section 5) | Slice table with ranges |
| First actuals | Two to three slices landed | 0.85x to 1.2x of P50 | Velocity observed, ranges re-baselined | Actuals column populated |
| Mid-delivery | Half the slices landed | 0.9x to 1.1x of P50 | Register answers land (section 6.6) | Re-baseline entries |
| Late delivery | Tail work and hardening | 0.95x to 1.05x of P50 | Nothing narrows; only the calendar | Demo history |

Two readings of the table are worth making explicit. First, the widths shrink dramatically between conception and slicing, and almost all of that narrowing is bought by planning artifacts, not by elapsed time; this is the quantitative argument for running WF-P-01 and WF-P-08 instead of estimating from titles (R-PLAN-08). Second, the cone never fully closes, and the residual width at late delivery is the irreducible cost of doing new work; plans that promise a point at that phase are promising the middle of a distribution they cannot control.

### 7.3 The cone does not narrow by itself

<a id="cone-narrowing"></a>

The operational consequence of 7.1 deserves its own subsection because it changes scheduling. Narrowing events are scheduled like work, with dates and owners, exactly as WF-P-09's cone calendar prescribes. The calendar is a small table, and its discipline is the same as the register's decision dates: the event happens on its date, or its absence is visible and discussed.

| Narrowing event | Typical date discipline | Owner | Narrows |
| --- | --- | --- | --- |
| Problem statement signed off | Before any estimate is published | Requester | Conception width |
| Inspection notes complete | Within the first planning week | Planner | Requirements and codebase unknowns |
| Walking skeleton lands | First delivery week, not last (R-PLAN-31) | First slice owner | Seam assumptions |
| First two slice actuals | End of delivery week two | Slice owners | Velocity for the window |
| Register rows with near decision dates | Weekly review (section 8.3) | Row owners | The specific high-edge drivers |
| Scope cut decision | At the mid-point review, not at the deadline | Sponsor | The promise's scope |

A cone calendar that passes an event date without the event is a trigger, not a shrug: trigger T-4 in section 8.2 exists precisely for this, because a missed narrowing event is the earliest reliable signal that the plan is drifting toward the deadline with a wide cone.

### 7.4 Four moves that work the cone

<a id="cone-moves"></a>

Four practices let a team work with the cone instead of being embarrassed by it. Each is small; together they change what estimation conversations feel like.

- Quote the cone position with every estimate. "This is a post-inspection estimate; the class says the width at this phase is plus or minus forty percent" converts an apparently evasive range into a documented position on a known curve.
- Schedule narrowing events, publish them, and treat their dates as commitments in their own right. The cone calendar is a promise about information, and information promises are cheaper to keep than date promises.
- Promise from the cone's edge with a confidence, not from the cone's middle with a hope. The commitment policy of section 9.5 is the mechanical form of this move.
- Re-baseline on actuals, in writing, with the movement recorded. A range that moved because an actual arrived is a range that can be defended; a range that moved because someone complained cannot.

The fourth move is the one teams skip, and skipping it is expensive, because the re-baseline is what converts delivery from a sequence of surprises into a calibration record. The format is small: date, what landed, old range, new range, cause. Six entries of that shape teach more about a team's estimation than any training course.

### 7.5 One estimate at four cone positions

<a id="cone-worked-example"></a>

The worked example below tracks one feature, the scheduled-reports feature of the running example, across four cone positions, so the narrowing is visible as arithmetic rather than assertion.

| Position | Known | Unknown | Published estimate |
| --- | --- | --- | --- |
| At request ("add scheduled reports") | A title and a sponsor | Users, volume, permissions, job infra, delivery failures | Refused, per R-PLAN-08; "too early to estimate honestly; the problem brief is the next step" |
| After problem brief and inspection | Users named, volumes bounded, permission model inspected | Streaming behavior, vendor bounce handling, job stability, demand | 12 to 30 days at 70%, anchored to the export class and the wide open questions |
| After slicing (D1-D9) | Nine slices, each with range and anchor | U-2, U-4, U-5, U-6 of the register | 16 to 26 days at 80% (section 4.5's sum plus reserve) |
| After first actuals and U-1, U-2 | Streaming holds; skeleton and list endpoint landed on estimate | U-4, U-5, U-6 still open | 17 to 24 days at 80%, re-baselined; promise window set at 22 days |

```text
The narrowing ledger (what caused each movement):
  Request to post-inspection:   problem brief + inspection notes;
    the estimate went from refused to 12-30, which is progress,
    because an honest wide range beats a dishonest narrow one.
  Post-inspection to post-slicing: decomposition; nine named
    uncertainties replaced the general fog.
  Post-slicing to first actuals: two actuals on estimate plus two
    register answers; the high edge fell by two days because the
    streaming scenario resolved favorably.
Total movement: 12-30 at 70%  became  17-24 at 80%.
The point moved toward truth, and the width shrank by half,
because events occurred, not because time passed.
```

### 7.6 When the cone widens mid-flight

<a id="cone-widening"></a>

Sometimes an estimate should get wider during delivery: an inspection of a new surface reveals a second codebase, a register answer comes back hostile, a dependency's contract changes. Widening is legitimate, and the teams that refuse to widen are the teams whose ranges stop meaning anything. The discipline is in the presentation.

- Name the event that widened the cone, with evidence: "the vendor's sandbox contradicted two assumptions; here is the probe log".
- State the new range and what it costs, and present the menu of responses: absorb, cut scope, move the date, or buy the answer down with a register row.
- Widen once, with a cause, not gradually, with a mood. A range that creeps wider across five status updates reads as evasion; a range that steps wider at one recorded event reads as honesty.

Widening also has a political economy worth naming plainly: the team that widened honestly at one recorded event is trusted at the next crisis, and the team that held its range until the deadline is not. The cone rewards early truth the way it rewards early integration, and both rewards are paid in the same currency, which is options.

## 8. Re-planning triggers and cadence

<a id="replanning-triggers"></a>

Plans are instruments, and instruments need calibration schedules. The re-planning discipline has two halves: triggers, which are conditions defined in advance that force a replan when observed, and cadence, which is the fixed rhythm of reviews that catches what triggers miss. WF-P-09 arms its own triggers for uncertainty-heavy plans; this section is the general version, usable on any plan with slices and ranges.

### 8.1 Triggers versus calendars

<a id="triggers-versus-calendars"></a>

A calendar replan ("we replan every sprint") catches drift eventually, and its cost is constant even when nothing is wrong. A trigger replan ("we replan when X is observed") catches drift early, but only if the X list is honest and the observation is instrumented. The two are complements, not alternatives: triggers carry most of the load, and a light calendar catches what the trigger list failed to anticipate, which is exactly what an unknown-unknowns world guarantees will happen.

| Mechanism | Strength | Weakness | Rule |
| --- | --- | --- | --- |
| Triggers | Early, cheap, specific | Blind to the unanticipated | Define at plan approval; instrument the observation |
| Calendar cadence | Catches everything eventually | Late and constant-cost | Keep it light; weekly for slices, monthly for calibration |
| Event-driven (per slice) | Actuals arrive continuously | Local view only | Fold actuals into the weekly review |

The design rule for trigger lists: every trigger must name its detection signal, meaning the artifact or measurement where the condition would be visible. A trigger without a detection signal is a wish, and it will not fire, because nobody is watching the thing it watches.

### 8.2 The trigger table

<a id="trigger-table"></a>

The table below is the standard trigger set, written to be copied into a plan's monitoring section and edited to the team's context. The first response column is deliberately a specific move from this volume, because a trigger that fires into vagueness produces a meeting, not a decision.

| ID | Trigger | Detection signal | First response |
| --- | --- | --- | --- |
| T-1 | Two consecutive slices land outside their ranges on the same side | Actuals column vs plan column | Re-baseline remaining ranges against observed size (5.6); re-run the 4.5 combination |
| T-2 | A slice fails verification and the fix exceeds its range's high edge | Verification record (R-PLAN-36) | Stop the line on that slice; register row for the underlying cause; replan the slice |
| T-3 | A register row passes its decision date without an answer | Weekly register review | Expiry rule of 6.5: decide on existing evidence, record the assumption |
| T-4 | A cone calendar event is missed | Cone calendar dates | Diagnose why before proceeding; the miss is the signal, not the event's content |
| T-5 | Scope grows by more than one slice without a recorded decision | Slice table row count | Invoke the change conversation; reserve is not for scope (4.5) |
| T-6 | Observed velocity differs from the planning assumption by more than thirty percent | Actuals per week vs assumption | Recompute the project window from observed velocity; publish the movement |
| T-7 | Reserve spend reaches half the reserve before half the slices land | Reserve ledger | Force the scope-cut ranking now, while cuts are still cheap; reforecast |
| T-8 | A key person becomes unavailable for a week or more | Capacity note at weekly review | Re-estimate the affected slices with the reduced attention fraction (2.5); surface the window change |
| T-9 | The sponsor changes the date or the scope verbally | Status meeting minutes | Re-run the commitment conversation (9.5) in writing; verbal plans are not plans |
| T-10 | An integration seam fails late (a handoff nobody priced) | Demo or rehearsal failure | Replanning is mandatory, not optional; add the seam class to the reference class |

The table's hidden column is habit: triggers fire only if someone reads the signals weekly, which is why the cadence below exists. A plan that arms ten triggers and reviews nothing has armed nothing.

### 8.3 Cadence by plan type

<a id="cadence-by-plan-type"></a>

The rhythm scales with the plan's surface area, and the table gives defaults. The principle underneath is that review frequency should track how fast the plan's inputs change, not how often meetings are comfortable.

| Plan type | Weekly | Monthly | Per milestone |
| --- | --- | --- | --- |
| Single-team feature (5-12 slices) | Actuals review, register dates, trigger scan | Calibration review (4.4) | Re-baseline and re-publish the window |
| Multi-team program | Per-team actuals rolled up; integration seams checked | Cross-team velocity and reserve ledger | Commitment policy re-confirmation |
| Uncertainty-heavy plan (WF-P-09 active) | Register review first, then triggers | Class updates; cone calendar audit | Box verdicts and re-baseline |
| Maintenance stream | Trigger scan only | Calibration review | Quarterly scope reset |

The weekly review's agenda is short enough to hold in one line per item: actuals versus ranges, register dates, trigger scan, cone calendar, reserve ledger. Fifteen minutes is the honest budget for a single-team plan, and the review's output is either "no movement" or a dated entry in the re-baseline ledger. A weekly review that produces no artifacts is a status meeting wearing a costume, and the plan should drop it rather than let it train the team that review is theater.

### 8.4 What a re-plan touches

<a id="what-replan-touches"></a>

A re-plan is a bounded operation, and its boundary is what keeps it from becoming a re-litigation. The re-plan updates estimates and their supports; it does not reopen decisions that evidence has not touched.

| Touches | Does not touch unless |
| --- | --- |
| Slice ranges and their anchors | The anchors' source class changed shape (then update the class first) |
| The project window and its confidence | The commitment policy's confidence level; that needs the sponsor conversation |
| The reserve ledger and its spend records | The reserve size itself, without a cause record |
| The cone calendar's remaining events | Past events; they are history, not schedule |
| The register's open rows and dates | Answered rows; they are evidence |
| The pre-ranked scope cuts' order | The problem statement and outcome signal |

The boundary rule has one exception, and it is worth stating: evidence that invalidates the problem statement itself (the outcome signal is unreachable, the user population is wrong) is not a re-plan but a stop, and the honest plan treats it as one. Re-planning a plan whose reason for existing has failed is the sunk-cost theater that fills second halves of doomed quarters.

### 8.5 Re-planning versus renegotiation

<a id="replan-versus-renegotiation"></a>

Renegotiation is what re-planning degenerates into when the estimates are treated as opening bids. The two are distinguishable by observable signs, and the signs belong in a plan review because the degeneration is gradual.

| Re-planning | Renegotiation |
| --- | --- |
| Movement cites actuals, register answers, or class data | Movement cites discomfort, hope, or a date someone promised elsewhere |
| The range moves in the direction the evidence points, including inward | The range only ever moves outward, by exactly the amount needed |
| The reserve ledger records causes | The reserve is spent silently or renamed |
| Scope cuts are invoked from the pre-ranked list | Scope is cut ad hoc, usually the parts someone finds boring |
| The commitment policy is reconfirmed in writing | The promise changes verbally and is rediscovered later |

The correction is structural, not moral. Renegotiation thrives where estimates live in conversation; it starves where they live in artifacts with ledgers. The weekly review's one-line entries are the anti-renegotiation mechanism, and they cost less per month than the meetings renegotiation consumes per week.

### 8.6 A worked re-plan moment

<a id="worked-replan"></a>

The scenario: week three of the scheduled-reports feature. Slices D1, D2, D3 have landed; D3 took 3.5 days against a 1-3 day range because the tenant-isolation suite (register row U-5) needed a schema fix nobody had priced. Actuals: 1.5, 2, 3.5 days against P50s of 1.5, 1.5, 2.

```text
Trigger T-1 fires: two of three actuals outside their ranges, all
on the high side, and one with a named cause.
Weekly review, fifteen minutes:
  1. Cause recorded for D3: schema fix for U-5; reserve charged
     1.5 days against cause "tenant isolation suite repair".
  2. Re-baseline: remaining slices D4-D9 re-anchored to observed
     ratios; window moves from 17-24 to 18-26 days at 80%.
  3. Cone calendar: next event is U-4's decision date, day 12,
     owned by J. Lis; no trigger there yet.
  4. Commitment policy re-confirmed in writing with the sponsor:
     window now 26 days; scope cuts unchanged, rank order intact.
  5. Ledger entries written: two lines in the re-baseline ledger,
     one line in the reserve ledger, one line to the sponsor.
Total cost of the re-plan: the weekly fifteen minutes, plus one
written confirmation. Total cost of not re-planning: the window
silently misses at week six, and the reserve is discovered to
have been spent on nothing in particular.
```

The worked moment's lesson is the size of the move. Re-planning done weekly at trigger granularity is cheap and boring; re-planning done at deadline granularity is expensive and dramatic, and the difference is not talent but cadence.

## 9. Communicating uncertainty to stakeholders

<a id="communicating-uncertainty"></a>

Estimation technique is worthless if the number dies in translation on its way to the people who fund the work. Stakeholders do not speak ranges, confidence, and cones; they speak dates, money, and promises, and they are right to, because those are the units their own commitments are denominated in. This section is the translator: the dialect problem, the sentences that carry uncertainty without losing the room, the sentences that quietly destroy it, two scripted dialogues, the commitment policy that converts ranges into promisable form, and the status lines that keep the translation honest week after week.

### 9.1 The dialect problem

<a id="dialect-problem"></a>

The engineer says "three to five days at eighty percent". The stakeholder hears "five days", because the high number is the one that answers their question, or hears "three days", because the low number is the one they were hoping for. Both hearings are reasonable; neither is what was said. The failure is not in the stakeholder's hearing and not in the engineer's sentence; it is in the absence of an agreed translation layer, which is what the commitment policy provides.

Three dialects meet in every delivery conversation, and each has a legitimate question it is asking.

| Dialect | Their question | What they need to hear | What they cannot use |
| --- | --- | --- | --- |
| Executive | "What can I promise upward, and what happens if it slips?" | A window with a confidence, the pre-ranked cuts, and the named conditions | A distribution curve |
| Finance | "What will this cost, and what is the contingency for?" | A cost range, the reserve, and the spend rule | Confidence talk without numbers |
| Customer-facing | "When can I tell customers?" | A promise date with its scope, and what would move it | Internal ranges and jargon |

The translation rule is symmetrical: the team must speak stakeholder dialect at the commitment boundary, and the stakeholder must accept the confidence attached to what they are given. A stakeholder who strips the confidence from "eighty percent" has not received an estimate; they have manufactured a promise, and the plan must record that the manufacture happened, because it will matter when the window's high edge arrives.

### 9.2 Phrasings that work

<a id="phrasings-that-work"></a>

The sentences below are written to be spoken. They carry uncertainty in stakeholder dialect, they survive being heard once by a distracted listener, and they avoid the trap of sounding evasive, which is the most common reason honest phrasings get abandoned.

| Situation | Sentence | Why it works |
| --- | --- | --- |
| Opening an estimate | "We estimate ten to fourteen days at eighty percent confidence. Eighty percent means four of five efforts like this land inside the window. The high side is driven by one testable unknown, which we can resolve for a day of work." | Range, meaning, driver, and a menu in four sentences |
| Offering the promise | "What I can commit to today is the core in ten days, and I will commit to the full scope at fourteen once the streaming question answers." | Separates the promise from the estimate honestly |
| Mid-flight, on track | "Two of three slices landed inside their ranges; the window holds at ten to fourteen. Next checkpoint is the tenant isolation answer on Thursday." | Actuals, movement, and a dated narrowing event |
| Mid-flight, slipping | "One slice landed past its range because of a schema fix we had not priced. The window moves from ten-fourteen to twelve-fifteen, the reserve covered it, and here is the cause." | Cause, movement, absorption, evidence |
| Bad news, early | "The vendor probe contradicted two assumptions. The honest range is now wider: twelve to eighteen. The menu is absorb, cut scope, move the date, or spend two days buying the answer down." | Widen once, with cause, with menu |
| Refusing to estimate | "Too early to estimate honestly; the problem brief is the next step, and I can have it in two days." | Refusal with a path, not a shrug |
| Answering a date-first question | "I can tell you which confidence fits the 15th after we estimate; I cannot answer feasibility from feel." | Declines the anchor without declining the question |
| Closing a delivery | "We landed at thirteen against a ten-fourteen window, inside eighty percent. The ledger shows where the two extra days went." | Closes the loop; builds the calibration record |

Two properties are shared by all eight sentences and are worth extracting so teams can generate their own: each names a number with its confidence, and each names the next event that will move the number. Those two properties are the minimum viable honesty in stakeholder communication, and they compose: number plus confidence plus next event is a sentence shape that can be reused forever.

### 9.3 Anti-phrasings and their replacements

<a id="anti-phrasings"></a>

The sentences below are the ones that quietly destroy estimation credibility. None of them is a lie; that is what makes them dangerous. Each is followed by what it is actually heard as, and by its replacement.

| Anti-phrasing | What the listener actually hears | Replacement |
| --- | --- | --- |
| "It should be about two weeks" | "Two weeks, promised, with a hedge word attached for the speaker's comfort" | "Ten to fourteen days at eighty percent; the high side is driven by the streaming question" |
| "Ninety percent done" | "One day left", for eleven consecutive days | "The last slice is demo-able on staging; what remains is the verification pass, and here is what could still surface" |
| "I'll know more later" | "There is no plan to know more" | "The streaming question answers Thursday; I will send the updated window Friday morning" |
| "We're on track" | "Nothing to worry about", until suddenly there is | "On track against the ten-fourteen window; two of three slices inside range" |
| "It's just configuration" | "Small, safe, no estimation needed", the most expensive sentence in operations | "Sized as one slice; the risk is the tenant permission matrix, which we are testing first" |
| "We'll see when we get there" | "No estimate will ever exist for this" | "That part is blocked on U-6; the decision date is the 15th, and the fallback is recorded" |
| "Estimates are just estimates" | "The number carries no information and no accountability" | "The range is our best evidence-based statement; when actuals move it, you will hear the cause" |
| "We were ninety percent sure" | After a miss: "the estimate process is vibes" | "Our eighty percent claims have hit seventy percent historically; we widen accordingly" |

The anti-phrasing table's common mechanism is the quiet conversion of uncertainty into comfort. Every replacement works by reattaching the number to its evidence and its next event. The habit to train is noticing the hedge words in your own sentences ("should", "just", "basically", "roughly ninety") and asking what number they are standing in front of.

### 9.4 Two dialogues: the same meeting done twice

<a id="two-dialogues"></a>

The two dialogues below script the same meeting, a sponsor asking for a delivery date on the scheduled-reports feature, done first dishonestly and then honestly. They are written to be read aloud in a team that is learning the phrasings.

```text
Dialogue 1: the meeting that manufactures a promise
  SPONSOR:  When can we tell customers scheduled reports ship?
  ENGINEER: About three weeks, should be.
  SPONSOR:  Three weeks. And if it slips?
  ENGINEER: It shouldn't.
  SPONSOR:  Fine. Three weeks it is. I am announcing it Monday.
  What was manufactured: a point promise from a mood, no scope
    boundary, no confidence, no cuts, no next event. When week
    four arrives, the engineer's credibility is the casualty,
    and the sponsor learns to add margin to everything this
    engineer says, which is the tax that follows both of them.
```

```text
Dialogue 2: the meeting that sets a policy
  SPONSOR:  When can we tell customers scheduled reports ship?
  ENGINEER: Today I can commit to the core, scheduled delivery
            with the standard templates, in twenty-two days at
            eighty percent. The full scope, including EU number
            formatting, I commit to at twenty-six, once two
            unknowns answer; their dates are the 12th and the 15th.
  SPONSOR:  What protects the twenty-two?
  ENGINEER: Pre-ranked cuts. First, custom templates drop to the
            next release. Second, bounce polling replaces the
            webhook. Both are agreed and on one page with you.
  SPONSOR:  And if the unknowns go badly?
  ENGINEER: The window widens once, with the cause, and you get
            the menu: absorb, cut, move, or buy the answer down.
            You will hear it the day the evidence lands, not at
            the deadline.
  SPONSOR:  Announce the core on the 22nd-plus-window, full scope
            later. Put the page in writing.
  What was set: a commitment policy, cuts with an owner and an
    order, narrowing events with dates, and a widening protocol.
    Nothing here was softer than dialogue 1; it was firmer,
    because every sentence can be held to account later.
```

The comparison's lesson is that honest phrasing is not softer negotiation; it is harder. The engineer in dialogue 2 committed to more, not less: a scoped promise, protected by cuts, with scheduled updates. Stakeholders accept this trade when it is offered competently, and the ones who do not accept it have surfaced a conflict the plan must record rather than absorb, exactly as WF-P-09's commitment step prescribes.

### 9.5 The commitment policy

<a id="commitment-policy"></a>

The commitment policy is the translator layer as an artifact: one page, four fields, signed by the sponsor, revisited at every milestone. Its shape is below, filled with the running example.

| Field | Content |
| --- | --- |
| Promised now | Core scope (slices D1-D8 minus custom templates): 22 days at 80% |
| Promised after narrowing | Full scope including EU formatting: committed at 26 days when U-4 and U-6 answer (dates: 12th, 15th) |
| Protecting cuts, in order | 1. Custom templates to next release. 2. Bounce polling replaces webhook. 3. Locale formatting to fast-follow. |
| Update protocol | Weekly written status with range, actuals, next event; widening only with cause and menu |

Three rules make the policy load-bearing. It is written, because verbal policies renegotiate themselves silently. Its cuts are pre-ranked, because inventing cuts at the crisis produces cuts that cost the product rather than the schedule. And its confidence is stated, because an unmarked promise is a point estimate wearing a suit, and LAW-P-14 guarantees what happens to it.

### 9.6 Status lines that carry uncertainty

<a id="status-lines"></a>

The weekly status is where the translation either holds or collapses, so the format is fixed and short. Three lines, always the same three lines, copyable below with the running example filled in.

```text
Status, week 3 (feature: scheduled reports)
  Window:  18-26 days at 80% (moved from 17-24; cause: tenant
           isolation suite repair, reserve charged 1.5 days).
  Actuals: D1 1.5/1.5, D2 2/1.5, D3 3.5/2; velocity on plan.
  Next event: U-4 vendor bounce probe answers the 12th (owner:
           J. Lis); reserve remaining: 1.5 of 3 days.
```

The three lines correspond to the three questions every stakeholder has weekly: where is the window, what actually happened, and what will move the number next. Status lines that answer only the first are the "we're on track" anti-phrasing in layout form; status lines that answer all three are the weekly instrument of the whole estimation practice, and their archive is the calibration record that sections 4.4 and 12 depend on.

## 10. The estimation anti-pattern gallery

<a id="anti-pattern-gallery"></a>

The gallery collects ten estimation failures that recur across teams, tools, and decades, each annotated with its mechanism, its detection signal, and its correction. The gallery is a detection key for plan reviews: read a plan, walk the gallery, and mark the patterns present. It is also a mirror, because every pattern below has been committed by the author of this volume at least once, which is how the details got this specific.

The patterns are ordered roughly by where they strike: first the estimate's production, then its consumption, then its lifecycle.

### 10.1 The anchoring handshake

<a id="ap-anchoring-handshake"></a>

What it looks like: the sizing meeting opens with a number already in the air, usually from the most senior or most impatient voice: "the last one took two days; this is similar, right?" Cards, estimates, and the plan all cluster within a narrow band of the anchor, and the cluster feels like agreement.

Mechanism: anchoring (section 1.4). The adjustment from the anchor is systematically insufficient, and awareness of the bias does not reduce it; the anchor sets the neighborhood and every estimate is a house on that street.

Detection: suspiciously tight estimate dispersion on work with known variety; estimates that cluster around a number spoken before any inspection artifact existed; the phrase "similar to" doing load-bearing work in the meeting minutes.

Correction: silent independent writes before any number is spoken; ranges instead of points so the anchor has no single number to grip; when an anchor has landed, an explicit differences list between the anchored case and this work, with the differences priced before any adjustment.

A note: the handshake is often invisible because it is friendly. Nobody experiences being anchored; they experience agreeing. The review-level tell is the cluster, and clusters deserve the same suspicion as unanimity in any evidence-based field.

### 10.2 The buffer shell game

<a id="ap-buffer-shell-game"></a>

What it looks like: every estimator privately pads their number by twenty to fifty percent. The lead, knowing this, strips the padding to "get real numbers". The sponsor, knowing organizations, adds a contingency on top. The number that survives is nobody's honest belief, and the reserve it funds is spent by whoever needs it least.

Mechanism: a distributed negotiation with no ledger. Padding exists because estimators do not trust the system to absorb honesty; stripping exists because leads do not trust the padding to be honest. Both suspicions are correct, which is why the game is stable and the schedule is fiction.

Detection: estimates that tighten suspiciously under review without new facts; a project buffer whose size no one can justify against a class; slices that come in suspiciously exactly on estimate while the project misses.

Correction: strip the private padding by making public reserve respectable (section 4.5): one named project-level reserve with a spend rule, and slice estimates stated as honest ranges anchored to a class. People stop padding when honesty is structurally safe, and they stop stripping when the reserve is visible.

A note: the shell game is the most common reason "we added buffer and still missed" happens. The buffer was real; it was never spent on risk, because it had been distributed into numbers that were then re-negotiated downward one meeting at a time.

### 10.3 Point-estimate theater

<a id="ap-point-estimate-theater"></a>

What it looks like: the plan contains beautifully formatted point estimates with no ranges, no confidence, and no anchors, reviewed in meetings where the numbers are discussed as if they were facts. The precision of the presentation substitutes for the precision of the knowledge.

Mechanism: the planning fallacy plus presentation pressure. A point is the optimistic scenario wearing a number (LAW-P-06), and point formats reward the estimator for decisiveness rather than calibration; ranges look like doubt, and doubt looks bad in rooms where confidence is read as competence.

Detection: any plan whose estimates lack ranges or confidence (R-PLAN-50 violation, severity per the catalog); estimates that carry two significant figures on work whose class data would predict a two-fold spread; the word "estimate" applied to numbers no one would bet on.

Correction: ranges with confidence and anchors per R-PLAN-50, and the review discipline of reading the range aloud in every meeting (the edge-drilling counter of 4.6). Teams that find ranges awkward to present should rehearse the 9.2 phrasings; the awkwardness is a presentation skill problem, not an estimation one.

A note: theater has a stage voice. If the plan's estimation section reads like marketing, it is marketing, and the reviewer's job is to ask for the anchor behind each number, once, in a neutral tone. Plans that cannot produce anchors learn to produce them quickly.

### 10.4 Velocity as a weapon

<a id="ap-velocity-weapon"></a>

What it looks like: management discovers velocity charts and starts comparing teams, ranking sprints, and asking why velocity dipped. Within two quarters, story points inflate until the charts rise again, and the numbers stop meaning anything about work.

Mechanism: LAW-P-05 and LAW-P-14 operating exactly as stated. A measure used as a target stops measuring; points were always one policy decision away from inflation, and comparison across teams removes the last restraint, because points are team-local calibrations with no absolute meaning.

Detection: point values creeping upward across quarters with no change in actual duration; teams whose velocity is flat for a year (nobody's work is that uniform); estimates discussed as "how many points is this worth" rather than "how long is this".

Correction: keep points away from cross-team reporting and performance conversations; if the organization cannot make that commitment, use slices and elapsed days with confidence, which are harder to inflate because actuals and demos check them. Publish throughput of demos delivered rather than points burned.

A note: the weapon is usually adopted with good intentions, which is why the correction must be structural. A team cannot defend its calibration from above; it can only move to a unit whose gaming leaves visible traces, and slices with verification are that unit.

### 10.5 The cone-denial date

<a id="ap-cone-denial-date"></a>

What it looks like: a date is published at the cone's mouth, weeks before the problem statement hardens, because a roadmap needed a number and the team was asked to "be confident". The date is defended in every status update while the work's definition keeps moving, and the delivery rediscovers reality at the deadline.

Mechanism: misuse (section 1.1, third failure mode) combined with the popular misreading of the cone (section 7.3). The date is treated as if time narrows uncertainty; only narrowing events narrow it, and none were scheduled.

Detection: a date whose provenance is a meeting rather than an estimate; a cone calendar that does not exist or whose events are passing unmet; status updates that defend the date with adjectives while the slice table shows movement in the other direction.

Correction: the commitment policy of 9.5 with its narrowing events and pre-ranked cuts, and the refusal phrasing of 9.2 for date-first questions. Where the date is immovable, the honest move is scope: fix the date, rank the cuts, and let scope be the variable, because a date promise with adjustable scope can be kept.

A note: cone denial is the pattern most likely to be institutionalized, because roadmaps, OKRs, and announcement plans all request point dates early. The correction is therefore organizational: teach the requesters the menu (window plus cuts, or date plus cuts, or date plus reserve), because people choose honestly from menus and dishonestly from pressure.

### 10.6 The ninety-percent ledger

<a id="ap-ninety-percent-ledger"></a>

What it looks like: every item on the board is "ninety percent done" for weeks. The sum of the ninety percents predicts a delivery that never arrives, because the last ten percent of each item is where the unpriced work lives: verification, edge cases, deployment, the permission matrix nobody read.

Mechanism: completion measured against the happy path instead of the done clause. The ninety percent is real; it is ninety percent of the wrong denominator. The missing ten percent contains exactly the work the planning fallacy hid (integration, verification, stragglers).

Detection: items whose percent-done is quoted more than once without a demo; percent-done language at all, which R-PLAN-34's done clauses exist to make unnecessary; board movement without corresponding verification records.

Correction: replace percent-done with demo-done and verify-done. The status line reports which slices landed their verification and which have not, and "ninety percent done" becomes "demo-able on staging, verification pass remains, here is what could still surface" (the 9.3 replacement).

A note: the ledger is often sincere. Estimators genuinely believe ninety percent because they have priced the work they can see. The correction is not to shame the belief but to change the denominator: done is a clause written before work starts, and clauses are checkable where percentages are negotiable.

### 10.7 Slicing for the estimate

<a id="ap-slicing-for-estimate"></a>

What it looks like: a nine-day ticket becomes nine one-day slices whose total is exactly nine days, five of which are named "backend", "frontend", "data layer", "tests", and "integration". The board is a mosaic; the demo happens once, at the end.

Mechanism: the form of decomposition without its content. Slicing was applied to the estimate instead of to the work, so it produced fragmentation (horizontal phases), which defers integration to the end and produces no actuals, no demos, and no narrowing (section 5.5).

Detection: slice names that are layers; slices that cannot demo individually; a slice count that grew while the total did not; verification columns that are empty or verify only against doubles.

Correction: re-run the squinty test (5.2) and re-cut through the stack so each slice produces an observable outcome; require the Verify and Narrows columns before re-approval; add the integration reserve that honest slicing prices (5.4), because the total moving up is the proof the slicing was real.

A note: fragmentation is usually well-intentioned pressure from a process that wants smaller tickets. The correction is upstream: smaller is a property of vertical slices, and process rules that reward row counts without checking verticality manufacture this pattern by design.

### 10.8 The champions' reference class

<a id="ap-champions-class"></a>

What it looks like: the team consults "how long these usually take" and quotes the successes: the three exports that went smoothly, the migration everyone remembers as clean. The class has no late projects, no cancellations, no de-scopes, because those were someone else's embarrassment and are not in the tracker.

Mechanism: the selection effect named in LAW-P-06's apply section. The visible history is curated, and the curation is rarely malicious; it is the ordinary operation of memory plus tooling, because trackers record what finished and embarrassment is not a ticket type.

Detection: a reference class whose actuals never exceed its estimates; classes with no cancelled or de-scoped rows; ratios clustered near 1.0 in a field where 1.5 to 2.0 is typical; class maintenance that stopped when the team missed its last big date.

Correction: collect the failures explicitly (section 3.2's membership rules): the late, the cancelled, the de-scoped, and the reasons for each; record composition, not just duration; when the failures cannot be found, widen the published ranges until the class is honest enough to be wrong about.

A note: a class without failures is worse than no class, because it launders optimism into data. The reviewer's question that breaks it open is not "where are your failures" but "what did this class's worst case look like, and where is it recorded"; a class with a recorded worst case can be trusted a little, and a class without one cannot be trusted at all.

### 10.9 The permanent spike

<a id="ap-permanent-spike"></a>

What it looks like: a spike is opened to answer one question, and two weeks later the spike has its own board, its own retro, and no verdict. Learning has become a department. The build plan is waiting; the spike is exploring; the cone is motionless.

Mechanism: missing kill criteria and a missing verdict step. WF-P-09 requires criteria written before the box opens and a verdict at its close; a spike without those is exploration without a customer, and exploration expands to fill every available hour.

Detection: any box whose kill criteria cannot be produced from memory by its owner; spike notes with no verdict line; register rows whose instruments have run past their cost estimate; the phrase "one more day" applied to a spike more than once.

Correction: kill criteria before opening (section 6.2), a verdict step that writes a sentence into the register row, and the escalation path defined in advance: if the criteria fire, the row states the fallback and the decision it forces. Spikes that answer their question in an hour are successes; the box was cheap, not the question small.

A note: the permanent spike is the learning-age version of scope creep, and it is defended with the vocabulary of rigor. The defense that works is the calendar: learning is scheduled in boxes with dates and criteria like any other work, because the cone does not narrow while the box is open, and the deadline does not wait.

### 10.10 Re-estimate until it fits

<a id="ap-reestimate-until-it-fits"></a>

What it looks like: the estimate is produced, it exceeds the available time, and instead of a scope conversation the estimate is re-run, with pressure, until it fits. The second estimate is lower than the first by coincidence; the third, by pressure; the number that fits is published as if it were the first.

Mechanism: the estimate is being negotiated rather than measured. Each re-estimate under pressure samples the same optimism with more motivation, and the planning fallacy compounds: the motivated estimate is approved, the work takes what it takes, and the gap is discovered late because the discovery was never priced.

Detection: estimates produced in more than one round with the direction always downward; estimation sessions minuted as "we went through it again"; the phrase "can you take another look" applied to numbers rather than to scope; no recorded cause for the change.

Correction: one estimation pass per plan revision, and every movement justified by evidence (actuals, class data, register answers) or rejected; when the estimate exceeds the window, the response is the menu, not the number: absorb, cut scope, move the date, or buy the answer down (7.6). The re-plan boundary of 8.4 is the structural fix.

A note: this pattern is the terminal one. A team that re-estimates until it fits has converted estimation into theater with extra steps, and every downstream artifact inherits the fiction. The correction is expensive in meetings and cheap in mathematics: the estimate is a measurement, and measurements do not move under pressure.

### 10.11 Reading the gallery as a review key

<a id="ap-review-key"></a>

The gallery compresses into a review key that can be walked against any plan in ten minutes. Each row names the pattern, the artifact-level tell, and the first question the reviewer asks; the questions are neutral by design, because the reviewer's job is to surface mechanisms, not to accuse anyone of anything.

| Pattern | Tell in the artifact | Reviewer's question |
| --- | --- | --- |
| Anchoring handshake | Tight estimate cluster; "similar to" in minutes | "What did each of you write before anyone spoke?" |
| Buffer shell game | Unjustifiable project buffer; estimates that tighten in review | "What is the reserve's size anchored to, and who spends it?" |
| Point-estimate theater | Points without ranges or anchors | "What past work is this number standing on?" |
| Velocity as weapon | Rising points, flat durations; cross-team totals | "Who consumes this number, and what do they do with it?" |
| Cone-denial date | Date with meeting provenance; no cone calendar | "What narrowing events does this date assume?" |
| Ninety-percent ledger | Percent-done language; demos absent | "What does done mean for this row, verbatim?" |
| Slicing for estimate | Layer names; total unchanged after slicing | "Which slice demos first, and what does it prove?" |
| Champions' class | Class with no failures; ratios near 1.0 | "Where is the worst case recorded?" |
| Permanent spike | Boxes without criteria or verdicts | "What result kills this box, and who wrote it down?" |
| Re-estimate until it fits | Downward-only movement across rounds | "What evidence moved this number between rounds?" |

The key's discipline is the same as the gallery's: name the mechanism, ask the question, record the answer in the plan. A review that produces two or three answered questions has already improved the estimate; a review that produces defensiveness has skipped the neutral-tone rule, and the neutral tone is not politeness but method, because mechanisms are in the artifacts, not in the people.

## 11. Agent-session estimation

<a id="agent-session-estimation"></a>

A coding agent planning its own work needs every technique in this volume, and needs them translated into units it can actually observe: files touched, tests written, commands run, iterations spent. The human failure modes of section 1 reappear in agent form with new mechanics, and the agent has one advantage no human estimator has: it can instrument itself completely, because every session can end with a report of predicted versus actual. This section is the translation: why sessions need their own estimation, how a session relates to a slice, the session plan, timeboxing with kill criteria, a fully worked session, scope guards, the session report as estimation data, and the anti-patterns specific to agents.

### 11.1 Why sessions need their own estimation

<a id="why-sessions"></a>

An agent session fails differently from a human task, and the differences change which defenses matter. The table below maps the agent failure modes to the human biases they descend from, because the mapping determines the defense: each row's defense is the section of this volume that handles it, translated to agent scale.

| Agent failure mode | Human ancestor | What it looks like in a session | Defense |
| --- | --- | --- | --- |
| Drift | Planning fallacy (LAW-P-06) | The session's third file change no longer serves the stated goal | Session plan with a goal sentence and a stop condition (11.3) |
| Loop capture | Hofstadter's recursion (LAW-P-07) | The same failing command runs five times with rising confidence and no new evidence | Iteration budget and kill criteria (11.4) |
| Hidden scope | Integration invisibility (1.3) | "Fix the export" quietly includes refactoring three helpers | Scope guards and a discovered-work rule (11.6) |
| False completion | Ninety-percent ledger (10.6) | The agent declares success while the test suite was never run against the new path | Verification-first session plan and a report that shows it (11.7) |
| Confident exploration | Anchoring on its own first plan (1.4) | The agent's first approach becomes a sunk cost it keeps adjusting | The box: exploration is budgeted and answerable (11.4) |
| Silent padding | Buffer shell game (10.2) | Time estimates are absent, so the schedule is whatever the session takes | Predicted command and iteration counts, checked against actuals (11.7) |

The agent's structural advantage deserves stating before the mechanics: a session can be made to produce a complete record of its own estimation performance at zero marginal cost. A human team needs a review ritual to compare predictions with outcomes; an agent needs a report format. Teams that run agents without that report are paying for the world's most instrumented estimator and reading none of its gauges.

### 11.2 The session as the slice's atom

<a id="session-as-atom"></a>

The unit hierarchy of this volume is: feature, slice (one to two days, R-PLAN-28), session. A session is one bounded working episode of an agent, sized so that its goal, its budget, and its stop condition fit in the plan that precedes it. The relationship rules keep the hierarchy honest.

- One session serves one slice or one named sub-step of a slice; a session that spreads across two slices is a trigger, not a style.
- A slice typically decomposes into two to five sessions: implement, verify, fix, harden. If a slice needs ten sessions, the slice is too big or the environment is fighting the agent, and either way the plan should know.
- The session is the smallest unit that produces an estimation actual: predicted versus actual command counts, iteration counts, and scope changes. Slices produce calendar actuals; sessions produce effort actuals.
- A session that ends inside its budget with its goal met is the normal case; a session that ends at its kill criteria is also a success, because the criteria did their job. Only a session that exceeds its budget without criteria having fired is a failure of the session discipline.

The session's calendar position matters too. Sessions are planned before they run, in the same artifact as the slice table, because a session whose plan is written by the agent at runtime, from its own optimism, is the anchoring handshake of 10.1 performed by the estimator on itself with no facilitator in the room.

### 11.3 The session plan

<a id="session-plan"></a>

The session plan is short by design: one screen, five fields, written before the first command runs. Its job is to make the session falsifiable: a reader should be able to compare what was planned with what happened without interviewing anyone.

| Field | Content | Discipline |
| --- | --- | --- |
| Goal | One sentence: what will be demonstrably true when this session ends | Observable, not aspirational; "export endpoint streams 120k rows on staging" not "work on exports" |
| Slice | The slice or sub-step this session serves | One row of the slice table, cited by ID |
| Targets | Files to touch, tests to write or extend, fixtures needed | Named paths, not areas; the squinty test applies to file lists too |
| Budget | Predicted commands and iterations, stated as ranges | The agent's honest range; this is the estimate the report checks |
| Stop condition | The observation that ends the session | Written before starting; "tests green on new path, or kill criteria of box B-2 fire" |

```text
The session plan (copyable skeleton):
Goal:       (one sentence, observable)
Slice:      (S5 of the scheduled-reports table)
Targets:    (files: ...; tests: ...; fixtures: ...)
Budget:     (12-20 commands; 3-6 iterations; 1 box available)
Stop:       (goal observable, or kill criteria fire)
Constraints: (do not touch the query helper; flag-only changes)
```

Two fields deserve their commentary. The Targets field is where the squinty test of 5.2 does its quiet work: a file list the agent cannot name is a goal the agent cannot reach, and forcing the list at planning time surfaces the hidden scope before it is silently absorbed. The Budget field is the session's estimate, and it must be a range, because the same LAW-P-06 forces operate on an agent's self-prediction as on a human's; an agent that always predicts five commands and always spends twenty is running the uncalibrated-optimism experiment on hardware.

### 11.4 Timeboxing with kill criteria

<a id="timeboxing-kill-criteria"></a>

A box is a timeboxed piece of work with criteria, written before the box opens, that end it early. Boxes are how a session buys information instead of burning budget: exploration, debugging an opaque failure, and validation of an assumption are all boxed work. WF-P-09's box discipline is the human-scale version; the agent version is smaller and stricter.

| Field | Content | Why it exists |
| --- | --- | --- |
| Question | What the box will answer, in one sentence | Boxes answer questions; they do not "explore" |
| Budget | Iterations or commands, or minutes | The wall the box hits; budget without a wall is decoration |
| Kill criteria | The observations that end the box early | Written before opening; after results arrive they are justifications |
| Success form | What the answer looks like when written down | Forces the answer to be recordable in the register |
| Fallback | What happens when the box is killed | The next move is planned before disappointment arrives |

The kill criteria for agent boxes are concrete because the agent's observations are concrete. The examples below are the standard library, translated to session scale.

| Box question | Budget | Kill criteria (written before opening) | Fallback |
| --- | --- | --- | --- |
| Why does the streaming export fail above 100k rows? | 6 iterations | Kill if the failing stack trace is not reproduced within 2 iterations, or if two candidate causes are ruled out without locating the fault | Open a register row; hand the reproduction to a human with the trace |
| Can the tenant isolation be verified with the existing fixture? | 4 iterations | Kill if the fixture requires schema changes not already in the slice's targets | Record the gap; the schema fix becomes its own session |
| Does the vendor sandbox accept the webhook format? | 5 commands | Kill on the second authentication failure | Fall back to polling; note the probe log as evidence |
| Is the flaky test flaky in isolation? | 8 runs | Kill after 8 clean isolated runs against 3 failing suite runs | File as an ordering bug; do not fix inside this session |

The box rules are three, and they are strict because the alternative is loop capture. First, one box per session by default; two boxes means the session's goal was compound, which is a planning defect. Second, the budget is spent only inside the box; the session's main line of work is not taxed to fund exploration, or exploration becomes the session. Third, a killed box produces a register row or a plan note, never silence; a box that ends quietly is a question the plan still owes an answer to.

### 11.5 Worked agent session

<a id="worked-agent-session"></a>

The worked example below is a full session on slice D5 of the running example, written as the artifacts would actually appear: the plan, the box, the predicted-versus-actual ledger, and the session report.

```text
SESSION PLAN
  Goal:        export endpoint streams 120k rows on staging with
               peak RSS under the 256 MB cap
  Slice:       D5 (CSV export, large data, streaming)
  Targets:     files: services/export/stream.py,
               services/export/query_cursor.py
               tests: tests/export/test_stream_large.py (new),
               fixtures: fixtures/large_dataset.sql (exists)
  Budget:      10-18 commands; 2-4 iterations; 1 box available
  Stop:        streaming test green on staging dataset, or box
               B-1 kill criteria fire
  Constraints: no changes to the shared query helper (U-5 scope)

BOX B-1 (opened after first run fails at 100k rows)
  Question:    why does the export fail above 100k rows?
  Budget:      6 iterations
  Kill:        trace not reproduced in 2 iterations, or 2 causes
               ruled out without locating the fault
  Success:     one named cause, written as a sentence
  Fallback:    register row U-8; hand trace to human

LEDGER (predicted vs actual)
  Commands:    predicted 10-18, actual 21 (box consumed 7)
  Iterations:  predicted 2-4, actual 4 (box consumed 3)
  Files:       planned 2, touched 3 (one discovered: the fixture
               loader needed a streaming mode; recorded as
               discovered work, not absorbed silently)
  Scope:       goal unchanged; one constraint touched and
               reverted within the same iteration

BOX VERDICT: cause located in 3 iterations; the cursor was
  re-materializing rows it had already emitted. Fix is one line.
SESSION REPORT: see 11.7 format; slice actual moved.
```

The session's story is the discipline working. The failure was boxed before it consumed the session; the box's kill criteria were armed but the cause arrived first; the discovered file was recorded rather than absorbed; and the budget overrun (21 against 10-18) is data, not failure, because the next session's predictions start from it. A session that produced the same result with no plan, no box, and no ledger would have taken longer, taught nothing, and left the slice estimate exactly as optimistic as before.

### 11.6 Scope guards during the session

<a id="scope-guards"></a>

Scope guards are the agent-side rules that keep a session from quietly becoming three sessions. They are few, and they are absolute.

- The goal sentence is the scope. Work that does not serve the goal is either refused or recorded as discovered work; it is never absorbed silently, because absorbed scope is the hidden-scope failure mode of 11.1 and it is invisible until the budget is gone.
- Discovered work gets a row, not a detour. When the session reveals a needed fix outside its targets (the fixture loader above), the finding is recorded with a one-line description and a suggested size; the decision to do it is the plan's, not the session's.
- Constraints are checked before the first command. A constraint the plan cannot satisfy (a file that must be touched to reach the goal) is a planning defect to surface immediately, not a constraint to quietly violate at iteration nine.
- One checkpoint, at the stop condition. The session reports once, at its end, against the plan; mid-session self-reports train the drift they claim to prevent.

The guards' common mechanism is the same as the human one in 8.5: scope lives in artifacts with records, not in conversations with moods. An agent that records discovered work as rows is a team member; an agent that absorbs it silently is a schedule leak with good manners.

### 11.7 The session report as estimation data

<a id="session-report"></a>

The session report is the session's last act and the estimation system's raw feed. Its format is fixed and short; its discipline is that every field is a prediction checked against an observation, which is what makes it calibration data rather than a diary.

```text
SESSION REPORT (copyable skeleton)
  Session:    (ID, date, slice)
  Goal met:   yes / no / killed (box ID)
  Ledger:     commands predicted 10-18, actual 21
              iterations predicted 2-4, actual 4
              files planned 2, touched 3
              box budget 6, used 3
  Discovered: fixture loader needs streaming mode; suggests
              one session; recorded as row, decision pending
  Actuals:    slice D5 progress now 0.8 of its 2-6 day range;
              its range narrows to 2-4.5 at 85% on this actual
  Notes:      one line of cause for every miss
```

The report feeds three consumers, and naming them is the point of the section. The slice table consumes the actuals, which is how the cone narrows (7.5). The reference class consumes the ratios, because predicted-versus-actual command counts are the agent's version of the estimate-to-actual ratios that section 3.4 priced; a class of agent sessions on a codebase is a legitimate class under 3.2's rules, with attributes like work type and surface area. And the plan review consumes the misses: a session type that systematically overruns its budget by three times is not an agent quirk; it is a slice-sizing or environment problem, and trigger T-1's logic applies at session granularity.

### 11.8 Agent-specific anti-patterns

<a id="agent-anti-patterns"></a>

Three anti-patterns are specific to agent sessions, and each is the gallery's patterns wearing a machine's clothes. They close the section by connecting it back to section 10.

- The confident first attempt: the agent's opening plan becomes a sunk cost, and every iteration adjusts it instead of replacing it, because replacing feels like failure. This is the anchoring handshake with the agent anchored to itself. Counter: the box, whose question and criteria make replacement the expected move rather than the shameful one.
- The test that always passes: the agent writes a test that its own implementation satisfies on the first run, and reports the green light as verification. This is point-estimate theater in test form: the claim and its evidence were produced by the same hands with no independent check. Counter: verification-first session plans, where the test's expected outputs are written against the fixture before the implementation exists, and the report shows the fixture's provenance.
- The exploration without a box: the agent investigates an opaque failure for an entire session with no budget, no criteria, and no verdict, and produces a diary instead of an answer. This is the permanent spike of 10.9 at session speed. Counter: opaque failures get boxes by default; "investigate" is not a goal sentence, and a session plan whose goal is a verb without an observable outcome is rejected at planning time.

The agent-specific list ends where the volume began: every estimator, human or mechanical, is optimistic by construction, and every defense in this volume is a structural way of being wrong early, visibly, and cheaply instead of late, invisibly, and expensively. The agent is not exempt and does not need to be; it is the easiest estimator in the organization to instrument, and the report format above is the whole difference between an agent that estimates and an agent that merely proceeds.

## 12. Quick reference and closing

<a id="quick-reference"></a>

This closing section is the volume's working surface: the estimation checklist as one page, the plan-review worksheet for estimate-bearing plans, the condensed phrase bank, the tables index, the reading paths for the three common roles, the volume's relationship to its companions, and the rules for adapting it. Everything here condenses a section above and cites it, so the checklist is a key and not a substitute.

### 12.1 The one-page estimation checklist

<a id="estimation-checklist"></a>

The checklist is the whole practice in fifteen lines, ordered as a plan is written. Each line names its section, because a line that fails should be repaired where the technique lives.

- [ ] The problem statement hardened before any estimate was published (7.2; WF-P-01; R-PLAN-08).
- [ ] The codebase was inspected before the design was proposed (R-PLAN-09 to R-PLAN-16).
- [ ] Estimates are ranges with stated confidence, anchored to an outside view (4.3; R-PLAN-50).
- [ ] A reference class exists for the dominant work type, and it includes failures (3.2 to 3.4).
- [ ] First-pass estimates were elicited worst-first, independently, before anyone spoke a number (1.4, 4.2).
- [ ] Work is sliced vertically; every slice passes the squinty test (5.2; R-PLAN-27, R-PLAN-28).
- [ ] Every slice row has estimate, done clause, verification, and what it narrows (5.3; R-PLAN-34, R-PLAN-37).
- [ ] The project range is the sum of P50s plus a named reserve with a spend rule (4.5).
- [ ] Load-bearing unknowns live in a register with instruments, owners, and decision dates (6.2).
- [ ] Narrowing events are on a calendar with dates and owners (7.3; WF-P-09).
- [ ] Triggers are armed with detection signals, and a weekly review reads them (8.2, 8.3).
- [ ] What is promised is a commitment policy: scope, window, confidence, cuts (9.5).
- [ ] Status lines carry the window, the actuals, and the next event (9.6).
- [ ] Re-baselines and reserve spends are ledgered with causes (7.4, 8.6).
- [ ] Predictions are reviewed against outcomes monthly, blamelessly (4.4).

### 12.2 The plan-review worksheet for estimates

<a id="review-worksheet"></a>

The worksheet is a reviewer's form for any plan that contains estimates. It runs in fifteen minutes and produces findings that cite mechanisms rather than opinions, which is what makes the findings actionable.

| # | Review question | Evidence to look for | Fails when | Section |
| --- | --- | --- | --- | --- |
| 1 | Are all estimates ranges with confidence? | Range and percent on every slice row | Any bare point on unknown work | 4.3 |
| 2 | Does each estimate cite an anchor? | A ticket, slice history, or class row | Anchors absent or anecdotal (n = 1) | 3.2 |
| 3 | Was the class consulted, not just the story? | Class table with cases and ratios | Class missing, or champions-only | 10.8 |
| 4 | Is the estimate dispersion plausible? | Range widths vs class ratios | Widths under half the class's | 4.6 |
| 5 | Do slices pass the squinty test? | Vertical demos per slice | Layer names; no per-slice demo | 5.2 |
| 6 | Is more than one slice in five outside the size bound? | Slice estimates vs 1-2 days | Over the bound unsplit | 5.6 |
| 7 | Does integration have rows and a reserve? | Reserve row with spend rule | Reserve absent or distributed | 4.5 |
| 8 | Do unknowns have instruments, owners, dates? | Register rows | "We will find out" anywhere | 6.2 |
| 9 | Are narrowing events scheduled? | Cone calendar with dates | Calendar absent or unmet silently | 7.3 |
| 10 | Is the promise a policy, not a point? | Commitment policy page | Point date at the cone's mouth | 9.5 |
| 11 | Are triggers armed with signals? | Trigger table with detections | Triggers without observations | 8.1 |
| 12 | Does history include late and cancelled work? | Class and ledger records | Curated optimism | 3.2 |

The worksheet's grading is deliberately mechanical: each row passes, fails, or is waived with a recorded reason, in the same discipline the catalog applies to rule waivers. A plan that fails rows 1, 2, and 7 has one root cause (no outside view) expressed three ways, and the reviewer should say so, because findings that share a cause get fixed once instead of three times.

### 12.3 The phrase bank, condensed

<a id="phrase-bank"></a>

The sentences most often needed, one line each, ready to be spoken. The full versions with their reasoning are in section 9.

| Moment | Sentence |
| --- | --- |
| Estimate offered | "Ten to fourteen days at eighty percent; the high side is one testable unknown." |
| Promise offered | "Core in twenty-two days at eighty percent; full scope committed when the two unknowns answer." |
| Asked for a date too early | "Too early to estimate honestly; the problem brief is two days of work." |
| Asked for feasibility from feel | "I can tell you which confidence fits that date after we estimate." |
| Slippage reported | "One slice landed past range for a named cause; the window moves by two days; the reserve covered it." |
| Widening reported | "The vendor probe contradicted two assumptions; the range widens once, with the cause, and here is the menu." |
| Trigger fired | "Trigger T-1 fired on two actuals outside range; the re-baseline is done and written." |
| Unknown expired | "The decision date passed; we decided on existing evidence, and the assumption is recorded." |
| Kill criteria fired | "The box hit its criteria in three iterations; the fallback is the register row and the batch approach." |
| Closing the loop | "We landed at thirteen against a ten-fourteen window; the ledger shows where the two days went." |

### 12.4 The tables index

<a id="tables-index"></a>

The volume's tables, listed as a navigation aid for planning sessions that need one specific instrument.

| Table | What it gives you | Section |
| --- | --- | --- |
| Failure modes of estimates | Noise, bias, misuse and their fixes | 1.1 |
| Amplifier fingerprints | Detecting the planning fallacy in artifacts | 1.2 |
| Anchor formats and counters | Six anchors and what beats each | 1.4 |
| Defenses ranked by cost | The cheapest two defenses under pressure | 1.6 |
| Unit comparison | Which unit answers which question | 2.6 |
| Size-to-slice conversion | T-shirt bands with honest error bars | 2.3 |
| Class membership rules | What counts as valid class data | 3.2 |
| Class record skeleton | The copyable class table | 3.3 |
| Export class, filled | A complete worked reference class | 3.4 |
| Confidence paraphrases | Plain language for percent claims | 4.4 |
| Combination rules | Slices to project range with reserve | 4.5 |
| Squinty test runs | Pass and fail verdicts on real descriptions | 5.2 |
| Slice estimate row | The four-column copyable row | 5.3 |
| Decomposition worked example | Nine-day ticket to nine slices with math | 5.4 |
| Register schema | Ten columns with disciplines | 6.2 |
| Instrument menu | Eight rungs from log query to prototype | 6.4 |
| Register, filled | Seven rows with resolutions and effects | 6.6 |
| Cone phase table | Widths and narrowing events per phase | 7.2 |
| Trigger table | Ten triggers with detections and responses | 8.2 |
| Cadence table | Weekly, monthly, per-milestone rhythms | 8.3 |
| Phrasings that work | Eight situations, eight sentences | 9.2 |
| Anti-phrasings | Eight sentences that destroy trust, fixed | 9.3 |
| Commitment policy | The one-page promise artifact | 9.5 |
| Anti-pattern gallery key | Ten patterns, tells, and questions | 10.11 |
| Session plan and box fields | The agent's copyable planning forms | 11.3, 11.4 |
| Session report | Predicted versus actual, copyable | 11.7 |

### 12.5 Reading paths

<a id="reading-paths"></a>

Three roles arrive at this volume with different needs, and each has a shortest useful path.

- The planner writing an estimate today: sections 3 and 4 for the numbers, 5.2 for the slicing, 9.2 for the sentences; budget ninety minutes, and produce the class table and the slice rows as you read.
- The reviewer grading a plan: section 12.2's worksheet plus the gallery key of 10.11; budget fifteen minutes per plan, and record findings with their mechanism citations.
- The agent operator configuring sessions: sections 11.3 and 11.4 for the forms, 11.7 for the report format, 6.4 for the instrument ladder the boxes draw from; budget one hour, and ship the report format before the first session runs.
- The sponsor who was handed a range: sections 9.1 and 9.5 to understand what the confidence means and what the cuts protect; budget fifteen minutes, and then hold the team to its update protocol, which is the part that makes the range trustworthy.

### 12.6 Relationship to the companion volumes

<a id="companions"></a>

The division of labor stated in the introduction is worth restating at the close, with the specific anchors, because the volumes are designed to be cited against each other rather than in place of each other.

| Companion | What it owns | What this volume adds |
| --- | --- | --- |
| `laws/planning-laws.md` | The forces: LAW-P-06 the planning fallacy, LAW-P-07 Hofstadter's recursion, LAW-P-14 estimates-as-targets, LAW-P-12 cheapest experiment | The mechanics and arithmetic of each force, with worked scenarios |
| `rules/planning-rule-catalog.md` | The obligations: R-PLAN-28 slice sizing, R-PLAN-50 ranges with confidence, and the Groups D and G neighbors | The craft that satisfies the obligations, and the detection tells a reviewer uses |
| `workflows/planning-workflows.md` | The procedures: WF-P-08 slicing, WF-P-09 uncertainty planning with boxes and the cone calendar | Filled examples behind the workflow's templates, and the phrase-level translation for stakeholders |
| `references/domain-playbooks.md` | Per-category specifics that override defaults | Nothing directly; overrides are recorded per the catalog's deviation discipline |

When two volumes disagree, the precedence is the one the catalog states: the law each cites decides, the rules enforce, and the workflows schedule. This volume sits under all three, which is why every technique here ends in a citation rather than an opinion.

### 12.7 Adapting the volume

<a id="adapting"></a>

The defaults here are calibrated for small teams planning features, migrations, and integrations, and they bend in documented directions rather than silently.

- Numbers before shapes: the widths in 7.2, the conversion bands in 2.3 and 2.7, and the reserve fraction in 4.5 are examples to be replaced by a team's own class data the moment that data exists; the shapes (ranges, reserves, ledgers) are the load-bearing part.
- Scale down honestly: a one-day feature takes one slice row and one anchor, and the register, cone calendar, and commitment policy compress to three lines; the honest small run is recorded, because an undocumented small run teaches nothing.
- Scale up carefully: programs add layers, and layers re-run the cascade risks of 1.3; the program-level additions are a rolled-up ledger and a cross-team class, not a new estimation religion.
- Deviations are recorded like any other: which default was changed, why, and what compensating check replaces it, one line in the plan, the same discipline the catalog and the workflows apply to their own exceptions.

The closing thought belongs to the volume's opening claim: every estimator is optimistic by construction, and no amount of awareness changes that. What changes outcomes is structure, and the structure is small enough to hold in one page. Write the class, write the ranges, cut the slices, arm the triggers, promise the policy, and review the predictions against the outcomes. The teams that do these six things are not better forecasters than the teams that do not; they are simply wrong earlier, visibly, and cheaply, which in planning, as in engineering, is the only reliable form of being right.

## 13. Appendix A - The end-to-end dossier

<a id="appendix-dossier"></a>

Sections 3 to 9 each showed a piece of the apparatus against the same running example. This appendix assembles a complete estimation dossier for a different feature, a vendor analytics integration, so the artifacts can be read in sequence as they would exist in a real plan: the problem brief extract, the reference class, the uncertainty register, the slice table, the commitment policy, the trigger instance, and the delivery ledger with its closing calibration entry. Every number here is consistent with every other number, because internal consistency is what makes a dossier checkable instead of decorative.

### 13.1 The scenario

<a id="dossier-scenario"></a>

The feature: embed product-usage analytics from a third-party vendor into the team's own dashboard. The team is three engineers. The vendor exposes an API for event ingestion and a query API for aggregates. The request arrived as one sentence: "add the vendor analytics to our dashboard". The dossier below is the estimation layer of the plan produced by running WF-P-01, WF-P-05, and WF-P-08 in sequence; this appendix shows only the estimation artifacts those workflows produce, not the workflows' own verification steps.

The dossier's artifact list, in the order they were produced.

| Order | Artifact | Produced by | Feeds |
| --- | --- | --- | --- |
| 1 | Problem brief extract | WF-P-01 | Everything; fixes the estimate's object |
| 2 | Vendor integration class | Section 3 procedure | Slice anchors |
| 3 | Uncertainty register | WF-P-09; section 6 | Slice estimates and the cone calendar |
| 4 | Slice table with ranges | WF-P-08; sections 5.2 to 5.4 | The project range |
| 5 | Commitment policy | Section 9.5 | The sponsor conversation |
| 6 | Trigger instance | Section 8.2 | The weekly review |
| 7 | Delivery ledger | Sections 7.4 and 8.6 | The next class update |

### 13.2 The problem brief extract

<a id="dossier-brief"></a>

Only the estimation-relevant lines of the brief are quoted, because the brief's full form belongs to WF-P-01. What matters here is that each line removes a cone's worth of width from the estimate.

| Brief line | Estimation effect |
| --- | --- |
| Outcome signal: product managers open the vendor dashboard from our page at least weekly, measured by referral count | Makes demand instrumentation a slice, not an afterthought |
| Users: eight internal product managers; no customer exposure in v1 | Caps load modeling; removes tenant-permission unknowns |
| Barrier: usage questions currently require a data analyst round trip | Names the alternative, which sets the demand bar |
| Non-goals: no custom report builder; no data export from the vendor | Removes two scope areas the title implied |
| Constraint: vendor contract allows only dashboard embedding, not raw data storage in our systems | Removes an entire architecture branch before slicing |

```text
Estimate at brief time (cone position 2 of 7.2):
  "5 to 12 days at 70 percent, anchored to the team's one prior
   integration and the vendor-integration folklore prior named in
   3.6; the width is honest because the vendor's sandbox behavior
   is unprobed and the class is thin."
```

### 13.3 The vendor integration class

<a id="dossier-class"></a>

The team's class, built per section 3.3 from their own history plus two neighboring teams' recorded cases, labeled as borrowed where they are. The class is thin (n = 6), so the published ranges stay wide per 3.6.

| Case | Work | Team | Estimate | Actual | Composition note |
| --- | --- | --- | --- | --- | --- |
| I1 | Payments webhook integration | This team | 3 d | 6 d | Auth flow doubled; retries unpriced |
| I2 | Metrics vendor SDK embed | This team | 2 d | 3 d | Clean; sandbox matched docs |
| I3 | SSO provider integration | Neighboring team | 5 d | 11 d | Contract negotiation dominated |
| I4 | Search vendor integration | Neighboring team | 4 d | 7 d | Rate limits forced a queue |
| I5 | Email vendor integration | This team | 3 d | 5 d | Bounce handling was the surprise |
| I6 | Feature-flag vendor (cancelled) | This team | 2 d | 1 d spent | Cancelled at gate; effort real |

```text
Distribution across completed cases (I1-I5):
  Minimum: 3 days   Median: 5 days   Maximum: 7 days
  Ratio actual/estimate: 2.0, 1.5, 2.2, 1.75, 1.67; median 1.75
Adjustment policy for the new work:
  +1 day if the vendor sandbox contradicts its docs (probe pending,
   register row V-1)
  +1 day if contract questions route outside the team (legal review
   flagged in the brief)
  cap: +30 percent total unless a probe result justifies more
Class-based range before adjustment: 5 to 7 days at 85 percent
```

### 13.4 The uncertainty register

<a id="dossier-register"></a>

The register as it stood at slicing time, four rows, each with its instrument rung from 6.4.

| ID | Question | Blocks | Instrument | Cost | Owner | Decision date | Kill criteria | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| V-1 | Does the vendor sandbox behave as its docs claim for the aggregate query API? | Slice design; class adjustment | Rung 3: staging probe with sandbox keys | Half a day | J. Lis | day 4 | Kill after one day of auth friction; fall back to recorded-API review | Open |
| V-2 | Does the vendor's rate limit bind at our event volume? | Slice design; queue decision | Rung 1: count events in last 30 days from logs, compare to documented limit | 1 hour | R. Vance | day 3 | N/A (rung 1) | Open |
| V-3 | Is dashboard embedding permitted by the vendor plan we bought? | Whether the feature is buildable at all | Rung 2: contract citation | 30 minutes | M. Okafor | day 2 | N/A | Answered: yes, per plan tier note |
| V-4 | Will eight PMs use the embedded dashboard weekly? | Whether to rank cuts against demand slices | Rung 4: five PM conversations | Half a day | M. Okafor | day 10 | Kill when three conversations agree clearly | Open |

V-3's answer is why the register exists at all: a two-contract citation closed the one unknown that could have killed the feature, for thirty minutes, before any slice was cut. That is LAW-P-12's cheap question doing exactly what it is for.

### 13.5 The slice table

<a id="dossier-slices"></a>

The slices after WF-P-08 and the squinty test, with anchors drawn from the class and the register. The estimates are ranges with confidence per R-PLAN-50; the Narrows column is per 5.3.

| Slice | Demo | Estimate | Anchor | Narrows |
| --- | --- | --- | --- | --- |
| W1 Walking skeleton: vendor SDK boots on staging page | Dashboard frame renders with SDK active | 1-2 d at 85% | I2, same vendor-embed shape | Sandbox reality (V-1) |
| W2 Event ingestion through our beacon wrapper | Test event visible in vendor console | 1-2.5 d at 80% | I1 composition (auth, retries) | Rate limit binding (V-2) |
| W3 Aggregate query service with caching | Our endpoint returns a cached aggregate | 1.5-3 d at 75% | I4 (rate limits forced a queue) | Cache correctness assumption |
| W4 Dashboard embed with filtered view | PM sees their product's numbers | 1.5-2.5 d at 80% | I2, I5 | Filter-mapping assumption |
| W5 Error, quota, and fallback states | Sandbox outage renders fallback panel | 1-2 d at 75% | I5 (failure handling dominated) | Failure-path cost |
| W6 Referral tracking for the outcome signal | Referral count appears in analytics | 0.5-1 d at 85% | Standard tail row | Nothing; pays the outcome signal |
| W7 Runbook, contract notes, rollout toggle | Runbook page; flag rehearsal done | 1-1.5 d at 85% | Standard tail row | Nothing; pays debts |

```text
Combination per 4.5:
  Sum of P50s:            10.0 slice-days
  Reserve:                2.5 days, named, spend rule attached
                          (thin class, wide ratio spread 1.5-2.2)
  Project range:          9.5 to 14.5 days at 80 percent
  Cone position:          post-slicing, per 7.2 (0.8x to 1.25x)
```

### 13.6 The commitment policy

<a id="dossier-policy"></a>

The one-page policy as it was signed, per 9.5.

| Field | Content |
| --- | --- |
| Promised now | Core scope W1-W6, minus fallback polish: 11 days at 80 percent |
| Promised after narrowing | Full scope including W5 polish: committed at 14 days when V-1 and V-2 answer (dates: day 3, day 4) |
| Protecting cuts, in order | 1. W6 referral tracking moves to fast-follow. 2. W5 fallback panel simplifies to a banner. 3. Caching drops to per-session. |
| Update protocol | Weekly written status per 9.6; widening only with cause and menu per 7.6 |

### 13.7 The trigger instance

<a id="dossier-trigger"></a>

The plan armed five triggers from the 8.2 table, edited to context; the edited rows are shown because the editing is the part teams ask about.

| ID | Trigger as armed | Detection signal | First response as edited |
| --- | --- | --- | --- |
| T-1 | Two slices outside their ranges, same side | Slice actuals column | Re-baseline remaining slices against observed ratios; re-run the 4.5 combination |
| T-2 | A slice fails verification beyond its high edge | Verification records | Stop the line; register row for the cause |
| T-3 | A register row passes its decision date | Weekly register review | Expiry rule of 6.5 |
| T-4 | A narrowing event is missed | Cone calendar dates | Diagnose before proceeding |
| T-V | Vendor sandbox or docs change mid-delivery | Vendor changelog subscription | Re-probe (V-1 rerun); widen once with cause if the probe contradicts |

T-V is the trigger a vendor integration adds and a pure internal feature does not: the outside party can move the ground. Its detection signal is a subscription, which costs nothing and has saved more schedules than any estimation technique in this volume.

### 13.8 The delivery ledger and the closing entry

<a id="dossier-ledger"></a>

The ledger as delivery actually ran, four entries, then the closing calibration entry that feeds the next plan.

```text
Delivery ledger:
  Week 1  W1 landed 1.5 d (range 1-2). V-1 answered: sandbox
          matches docs; class adjustment not taken. V-2 answered:
          rate limit binds at peak; W3 gains a queue row note.
  Week 2  W2 landed 2.0 d (range 1-2.5). W3 landed 3.5 d against
          1.5-3: queue retry semantics were the surprise. Trigger
          T-1 not fired (one miss, not two). Reserve charged 0.5 d
          against cause "retry semantics".
  Week 3  W4 landed 2.0 d (range 1.5-2.5). Window re-baselined:
          10.5 to 14 at 80 percent, promise holds at 11 for core.
  Week 4  W5 1.5 d, W6 0.5 d, W7 1 d; all inside range. Reserve
          unspent remainder 2.0 d returned and recorded.
Closing calibration entry:
  Estimate as signed:      9.5-14.5 at 80 percent
  Actual:                  12.5 days
  Inside the window:       yes
  What the window missed:  nothing; the reserve absorbed 0.5 d
  Ratio actual/estimate:   12.5 / 9.5 (P50) = 1.32
  Class updated:           I7 appended (this work), ratio 1.32,
                           composition note "queue retries priced
                           at half; auth clean"
```

### 13.9 What the dossier proves

<a id="dossier-proof"></a>

The dossier's lesson is the quietness of the whole exercise. The feature had an honest range on day one, a policy that survived contact, one trigger-worthy surprise absorbed by a ledgered reserve, and a class row appended at the end that makes the next integration estimate better. No drama, no renegotiation, no ninety-percent ledger, because the structure caught the surprises while they were still cheap.

The comparison worth making explicit is with the same feature estimated from the title. "Add the vendor analytics to our dashboard" would have produced a number near I2's clean three days, because the clean case is the one titles describe. The dossier's answer was 9.5 to 14.5, and the actual was 12.5. The distance between those two facts is the entire value of this volume, measured once, in days.

## 14. Appendix B - Glossary of estimation terms

<a id="appendix-glossary"></a>

The terms this volume uses with local meanings, gathered so that a reviewer and a planner argue about substance rather than vocabulary. Where a term originates elsewhere, the companion volume's glossary holds the fuller attribution; entries here are the working definitions.

| Term | Working definition in this volume |
| --- | --- |
| Anchor | Any number present in the room before independent estimates exist; it shifts subsequent estimates regardless of its truth |
| Actual | The recorded duration or effort of completed work, with its cause notes; the raw material of calibration |
| Attention fraction | The share of a working day the environment actually permits as focused work; converts ideal days to elapsed days |
| Box | A timeboxed piece of work with question, budget, kill criteria, and fallback, written before it opens |
| Champions' class | A reference class containing only successes; worse than no class, because it launders optimism into data |
| Commitment policy | The one-page promise artifact: scope, window, confidence, pre-ranked cuts, update protocol |
| Cone calendar | The dated schedule of narrowing events; the instrument that makes the cone narrow on purpose |
| Cone of uncertainty | The widening of honest estimate ranges early in work because the work's definition is still moving |
| Decision date | The date by which a blocked decision must be made; set by the decision's calendar, not the experiment's |
| Done clause | The written statement of what demonstrates a slice is finished; makes completion decidable (R-PLAN-34) |
| Drift | Agent-session failure where work stops serving the stated goal; the planning fallacy at session scale |
| Integration reserve | Named reserve at project level, sized from the class, spendable only by recorded decision |
| Inside view | Estimating from the specific plan in hand; vivid, and systematically optimistic |
| Kill criteria | Observations, written in advance, that end a box or session early |
| Narrowing event | A decision or observation that legitimately shrinks an estimate's range; time alone is never one |
| Ninety-percent ledger | The habit of quoting percent-done that measures the happy path instead of the done clause |
| Outside view | Estimating from the distribution of similar past efforts; the only correction with consistent evidence |
| P50 | The median of the distribution of outcomes for similar work; half land sooner, half later |
| P85 | The value below which eighty-five percent of similar outcomes fall; the edge of what history supports |
| Planning fallacy | The predictable underestimation of duration and cost even with known history (LAW-P-06) |
| Point-collapse | The conversion of a range into a point as it passes through summaries or conversations |
| Range collapse | The trimming of a published range's edges under pressure until it fits a date |
| Reference class | The set of past efforts matching the current work on duration-driving attributes, failures included |
| Re-baseline | The written movement of ranges based on actuals or register answers, with cause recorded |
| Renegotiation | Movement of estimates toward a preferred number without new evidence; distinguishable from re-planning by its ledger |
| Scope cut | Pre-ranked reduction of scope that protects a promise; chosen from a list, not improvised |
| Selection effect | The curation of visible history toward approved projects, biasing any class built from it |
| Session | One bounded working episode of a coding agent, planned before it runs and reported after |
| Slice | Vertical unit of work producing an observable outcome, sized one to two days (R-PLAN-27, R-PLAN-28) |
| Squinty test | The three-question judgment on slice descriptions: demo visible, named uncertainty, one breath |
| Trigger | A condition with a detection signal, defined in advance, whose observation forces a response |
| Uncertainty register | The managed inventory of unknowns as answerable questions with instruments, owners, and dates |
| Velocity | A team's rolling rate of completed work in its own unit; team-local, and corruptible when graded |

The glossary closes the volume the way the volume opened: estimation is not a talent contest but a set of artifacts with records. Every term above names an artifact or a force acting on one, and every defense in the volume is a way of letting the artifacts, not the moods, carry the uncertainty.
