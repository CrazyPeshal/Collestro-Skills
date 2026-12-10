# Planning Laws

<a id="planning-laws"></a>

Planning fails for predictable reasons. This volume collects fifteen laws that describe those reasons, attributes each honestly to the person who articulated it, and explains how to plan around it. The laws are not tips; they are forces that operate on every project whether or not the team believes in them.
The companion volumes are `rules/planning-rule-catalog.md`, which turns these forces into enforceable rules (R-PLAN-01 through R-PLAN-60), and `workflows/planning-workflows.md`, which schedules those rules into concrete procedures (WF-P-01 through WF-P-09). This file explains why those rules and workflows exist at all.

## Table of contents

<a id="toc"></a>

- [1. About this volume](#about-this-volume)
- [2. LAW-P-01 - Conway's Law](#law-p-01)
- [3. LAW-P-02 - Gall's Law](#law-p-02)
- [4. LAW-P-03 - Brooks's Law](#law-p-03)
- [5. LAW-P-04 - Hyrum's Law](#law-p-04)
- [6. LAW-P-05 - Goodhart's Law](#law-p-05)
- [7. LAW-P-06 - The Planning Fallacy](#law-p-06)
- [8. LAW-P-07 - Hofstadter's Law](#law-p-07)
- [9. LAW-P-08 - Chesterton's Fence](#law-p-08)
- [10. LAW-P-09 - The Second-System Effect](#law-p-09)
- [11. LAW-P-10 - YAGNI as a Planning Law](#law-p-10)
- [12. LAW-P-11 - The Reversible-Decision Law](#law-p-11)
- [13. LAW-P-12 - The Cheapest-Experiment Law](#law-p-12)
- [14. LAW-P-13 - The Vertical-Slice Law](#law-p-13)
- [15. LAW-P-14 - The Estimation-Uncertainty Law](#law-p-14)
- [16. LAW-P-15 - The Smallest-Sufficient-Structure Law](#law-p-15)
- [17. Where the laws conflict](#where-the-laws-conflict)
- [18. Quick reference and closing](#quick-reference)
- [19. Appendix A - Traceability from laws to rules to workflows](#appendix-a-traceability)
- [20. Appendix B - The law-aware plan review worksheet](#appendix-b-worksheet)
- [21. Appendix C - Glossary and source notes](#appendix-c-glossary)

## 1. About this volume

<a id="about-this-volume"></a>

A law is a descriptive claim about how systems and people behave. A rule is a prescriptive claim about what a team should do. A workflow is an ordered procedure that applies rules to a recurring situation. The three layers answer different questions. Laws answer "why does planning keep failing here".
Rules answer "what must we do about it". Workflows answer "in what order, and how do we know each step worked". Keeping the layers separate is what makes the skill usable under pressure: you can argue from laws without stopping work, decide by rules without re-litigating theory, and run a workflow without rereading anything.
Laws in this volume carry no authority by themselves. A law does not tell you what to do; it predicts what will happen if you do nothing. Conway's Law does not command you to split your organization; it tells you that your architecture will already match your org chart, so any plan that assumes otherwise is lying to itself. Every rule in the companion catalog traces back to one or more laws here, and every workflow schedules rules against those laws.

### 1.1 The distinction matters in review

<a id="distinction-in-review"></a>

When a reviewer says "this violates Conway's Law", the reviewer has made a prediction, not a verdict. The prediction may be wrong. A two-person team holding a ten-concept design in two heads is not a violation; it is a risk with a known price and a known expiry date, namely the day the team grows.
When a reviewer says "this violates R-PLAN-17", the reviewer is applying a named, enforceable standard with a defined verification method and a severity. Confusing the two layers turns review into a duel of aphorisms. The discipline is: argue from laws, decide by rules, record through workflows.
The practical reading order for a new team member is layered too. Read this volume once, slowly, to internalize the failure modes. Skim the rule catalog for the rules relevant to the current plan. Use the workflows as checklists at planning time, not as documents to read cover to cover under deadline pressure.

### 1.2 Honesty about origins

<a id="honesty-about-origins"></a>

Attribution in this volume is stated as carefully as the sources allow. Where a law has a canonical originator and year, such as Conway 1967/1968, Gall 1975, Brooks 1975 and 1986, Goodhart 1975, or Hofstadter 1979, the origin is named with the work. Where the popular formulation differs from the original, as with Goodhart's law as phrased by Marilyn Strathern in 1997, both are credited.
Where a "law" is better described as a synthesized planning principle with traceable lineage, as with the vertical-slice law and the smallest-sufficient-structure law, this file says so plainly rather than inventing a false originator. A planning library that misattributes its foundations will eventually be distrusted on its recommendations too, so the honesty is practical, not decorative.
Two cautions apply throughout. First, dates refer to first articulation in a published source; many of these ideas circulated informally earlier, and several originated in conversation rather than print. Second, a "law" here is a well-supported generalization, not a physical constant. Every entry includes edge cases where the force weakens or reverses. Treat the laws as load-bearing but inspectable, like any good abstraction.

### 1.3 How the volume is organized

<a id="how-the-volume-is-organized"></a>

Each law gets the same nine-part structure so that entries are comparable and skimmable. The fixed shape is deliberate: it lets a reviewer find the edge cases of any law in seconds, and it forces the author to say where the law stops working.

```text
+-------------+--------------------------------------------------+
| Section     | Answers                                          |
+-------------+--------------------------------------------------+
| Statement   | The law in one or two sentences.                 |
| Origin      | Who said it, when, and in what work.             |
| Why         | The mechanism that makes the force operate.      |
| Apply       | Concrete planning moves that respect the force.  |
| Good        | A short scenario where the law is respected.     |
| Anti        | A short scenario where the law is violated.      |
| Edge cases  | Where the force weakens, reverses, or misleads.  |
| Mistakes    | Common wrong applications of the law.            |
| Related     | Neighboring laws and pointers to conflicts.      |
+-------------+--------------------------------------------------+
```

The final section, "Where the laws conflict", is not decoration. Laws are forces pointing in different directions, and a plan is a negotiated settlement among them. The conflicts section names the recurring collisions and gives a default settlement for each, so that two planners facing the same tension reach a similar answer instead of a debate.

## 2. LAW-P-01 - Conway's Law

<a id="law-p-01"></a>

The system a team designs will copy the way the team communicates. Plan the communication structure and the architecture follows; plan the architecture alone and you will get the org chart instead.

### 2.1 Statement

<a id="law-p-01-statement"></a>

Organizations design systems that mirror their communication structures. If four groups must coordinate to build a thing, the design will tend to have four components that talk to each other along the seams where those groups meet.
The law runs in the direction people forget: communication structure comes first and system structure follows, not the other way around. Any plan that assumes a design shape the organization cannot express in its own conversations is planning a fiction.

In planning documents, the law becomes a test: name each component boundary and the standing conversation that produced it. A boundary with no conversation behind it is aspirational, and the plan should either create the conversation or remove the boundary.

### 2.2 Origin and attribution

<a id="law-p-01-origin"></a>

Melvin E. Conway, a computer scientist and programmer, stated the observation in 1967 and published it in April 1968 in Datamation as "How Do Committees Invent?". His original wording was that organizations which design systems are constrained to produce designs which are copies of the communication structures of these organizations.
Fred Brooks repeated and spread the claim in The Mythical Man-Month (1975), and the name "Conway's Law" became standard engineering vocabulary through the Jargon File. The constructive reverse reading, "change the organization to get the architecture you want", was discussed by Conway himself and later given a working name by practitioners as the Inverse Conway Maneuver.
Conway's paper is worth reading in the original because its argument is organizational, not architectural: committee design fails not because committees are stupid but because a committee's interface is designed to minimize the meetings needed to finish the design, and the finished system inherits exactly that minimization.
It is also worth noting what the paper is not: it is not a claim that organizational structure is destiny. Conway explicitly offers the reverse move as a design technique, and his paper closes with suggestions for using the law deliberately rather than suffering it.

The law is directional, not symmetrical: fixing the design without fixing the conversations that produced it usually reproduces the old design within a few quarters, because the people involved keep negotiating the same seams in the same channels. Planners who want a different architecture must therefore plan a different conversation map, or explicitly budget the cost of fighting their own.

### 2.3 Why it works

<a id="law-p-01-why"></a>

Interfaces are where communication happens, and communication is expensive. A designer coordinates most intensively with people nearby in the org chart, so the boundaries that need the most negotiation get drawn along those org lines, where the negotiation already has channels, meetings, and trust.
Conversely, a well-specified interface substitutes for conversation. Once a contract is stable, two groups can work apart, and the design consolidates at exactly those points. Every planning artifact silently encodes who had to talk to whom to make it ship.
The mechanism explains otherwise mysterious outcomes: why a platform team's API mirrors its internal escalation path, why a module boundary sits precisely between two offices that never merged, and why acquisitions leave duplicate subsystems that both "work" but cannot talk, because the two organizations never shared a communication channel.

There is a second, quieter mechanism: shared assumptions. People who talk daily converge on vocabulary, defaults, and unspoken contracts. Components designed by people who share a standup inherit that convergence, which is efficient, but it means the design encodes not just who talks but what they no longer need to say. When the teams are later split or merged, the encoded assumptions are the debt that surfaces first.

### 2.4 How to apply

<a id="law-p-01-apply"></a>

Respect the force by planning the organization and the architecture together:

- Draw the target architecture, then draw the team map beside it. Where they disagree, either change team boundaries or budget the friction explicitly as coordination work.
- When planning a cross-team change, estimate the coordination itself: reviews, contract negotiation, and integration rehearsals are work items, not overhead that happens for free in hallways.
- Before reorganizing, decide the architecture you want and re-staff around it, rather than hoping a new org chart will discover a good architecture on its own.
- When a module boundary is chronically contested, suspect that two teams own it; give one team the boundary or merge the teams.
- For vendor and open-source boundaries, remember the mirror still holds: stable external contracts substitute for coordination and therefore absorb fewer changes cheaply.

- When staffing a new team, write down which existing channels it joins and which it leaves; the design will follow those channel changes within a quarter.
- Use the law diagnostically in review: a module boundary nobody can explain usually marks a conversation nobody had.

- Schedule the conversation-map review whenever two teams will share a data model; shared data models are the strongest mirror-makers in most systems.

### 2.5 Good example

<a id="law-p-01-good"></a>

A payments platform had two teams editing one shared "order" schema, and every sprint produced integration bugs traced to ambiguity about who validated amounts. The planner made the schema a single team's property with a versioned API for the other team, moving ownership to match the seams people actually talked across.
Coordination calls dropped from weekly to monthly, duplicated validation logic collapsed to one owner, and the release notes stopped mentioning "schema disputes". The system came to match the now-simpler communication structure instead of fighting it, and the next feature that crossed the payments boundary shipped in one sprint because the interface was already the conversation.

The system came to match the now-simpler communication structure instead of fighting it, and the next feature that crossed the payments boundary shipped in one sprint because the interface was already the conversation.
The deeper lesson from the case: the fix was one ownership move, not a reorganization. The smallest team change that expressed the target architecture produced the mirror the team wanted, which is the settlement recorded in section 17.1.

The decision record noted the boundary change as a two-way door with a rollback plan, which kept the cost of being wrong small and made the next boundary conversation easier.

### 2.6 Anti-example

<a id="law-p-01-anti"></a>

A twelve-person startup organized by sprint squads adopted microservices "for the future". Each squad shipped one service wrapping one table, and every feature crossed five network hops with five deploys. The architecture faithfully mirrored twelve people's conversation patterns while delivering none of the independence microservices promise.
The plan had assumed structure could be borrowed from larger companies without borrowing the organization that made it work. Nobody in the startup needed a service boundary to coordinate; they needed fewer. The design amplified exactly the communication the team had, which is what the law predicts.

What made the failure sticky was the feedback loop: the new services created new chat channels, new on-call rotations, and new meeting series, which deepened the communication structure they mirrored. By the time the team tried to merge services back, the organizational structure had hardened around them.

### 2.7 Edge cases

<a id="law-p-01-edge"></a>

The mirror weakens under these conditions; plan accordingly rather than assuming the law always binds:

- Distributed open-source communities have no org chart, yet produce modular systems; the communication structure exists as contribution paths, mailing lists, and maintainer trust, so the law holds in a different vocabulary.
- Very small teams can hold many concepts in a few heads, so the mirror is suspended; the debt is collected when the team grows and nobody remembers why the concepts are coupled.
- Libraries and stable protocols dampen the effect because their contracts change rarely, so coordination through them is cheap.
- Regulated domains may force boundaries from compliance requirements that override team shape; the mirror applies to how those compliance boundaries are implemented, not whether they exist.
- Contract-first development (agreeing interfaces before teams form) can bend the mirror temporarily, but only as long as the contracts are actually held; abandoned contracts snap the design back to the org chart.

### 2.8 Common mistakes

<a id="law-p-01-mistakes"></a>

- Using the law as a fatalistic excuse: "we are organized this way, so the architecture must be too." The law predicts, it does not prescribe.
- Reorganizing people without changing who talks to whom in daily work; the same standing meetings and chat channels reproduce the same design within a quarter.
- Applying the law only to code and ignoring process artifacts, such as a test plan that mirrors three QA groups or an on-call rota that mirrors the service map.
- Assuming the law applies only to other people's organizations; the mirror operates on every design conversation, including this planning session's own outputs.
- Treating an org change as free; the migration cost, the re-training, and the temporary delivery dip are planning items.
- Citing the law only when it agrees with a decision already made; the same force that explains a monolith also explains a service sprawl, and honest diagnosis cuts both ways.

### 2.9 Related laws

<a id="law-p-01-related"></a>

- LAW-P-02 (Gall's Law): keep the new communication structure small enough to work before growing it.
- LAW-P-15 (Smallest-Sufficient-Structure): the org chart is a structure too, and it grows the same way.
- LAW-P-11 (Reversible-Decision): team changes are often two-way doors; exploit that when staging them.
- The Conway versus smallest-sufficient-structure tension is settled in section 17.
- LAW-P-04 (Hyrum's Law): the communication structure also determines which behaviors acquire dependents, so boundaries decide what will one day be load-bearing.
- LAW-P-12 (Cheapest-Experiment): a one-team ownership move is usually the cheapest experiment that tests a proposed boundary.
- LAW-P-03 (Brooks's Law): team shape changes are staffing changes; the two laws intersect on every rescue decision.

## 3. LAW-P-02 - Gall's Law

<a id="law-p-02"></a>

Complex systems that work are always found to have grown from simple systems that worked. Systems designed as complex from the start do not work.

### 3.1 Statement

<a id="law-p-02-statement"></a>

Complex systems that work evolved from simple systems that worked; complex systems designed from scratch do not work and cannot be patched into working. You must start over with a working simple system first.
In planning terms: a design is a hypothesis, and only a running simple version can promote it to knowledge. A plan whose first deliverable is a complex system is not a plan; it is a wager with the wager hidden.

The law also gives planning a useful asymmetry: proving a simple core works is cheap, while proving a complex design would work is nearly impossible. Plans therefore owe their first milestone to the core, not to the parts stakeholders find most interesting, and the review question is always "is this the core?" rather than "is this complete?"
### 3.2 Origin and attribution

<a id="law-p-02-origin"></a>

John Gall, an American pediatrician and systems writer, stated the law in Systemantics: How Systems Really Work and How They Fail, first published in 1975 and revised in later editions (1977, 1986, and 2002, the last as The Systems Bible). Some secondary citations give earlier dates; the law belongs to the 1975 text.
Gall wrote with dry humor about systems that fail, but the law itself is earnest: it is the most quoted sentence in his book and functions as a planning law, not merely a systems-theory aside. The book's broader claim, that systems in general work badly or not at all, gives the law its bite: Gall expects complexity to fail by default, so only a demonstrated simple core earns the right to carry more.
The law is frequently compressed to "start small and grow", which is accurate but loses Gall's sharper point: the complex system that works cannot even be designed into existence, because the knowledge it needs does not exist until the simple version has run.

### 3.3 Why it works

<a id="law-p-02-why"></a>

A simple working system contains knowledge no diagram can carry: which failure modes matter, where the real load lands, which invariants people actually depend on. A complex design built from scratch is a pile of untested hypotheses about such knowledge, each one potentially wrong, and errors compound multiplicatively across the design.
Growing complexity in increments keeps every step anchored to something that runs, so each added layer is a small, checkable bet rather than a stacked one. When a grown system misbehaves, the newest layer is the suspect; when a from-scratch complex system misbehaves, everything is new simultaneously and diagnosis collapses.
The law is the systems cousin of the planning fallacy (LAW-P-06): big-bang designs underestimate exactly the knowledge that only operation can produce, so their schedules assume away the discovery work that is actually the bulk of the effort.

Growth also preserves option value that upfront design spends. A working core constrains what the next increment may touch, and those constraints are information: they tell the next designer which generalizations the system can afford. A from-scratch design has no such constraints because it has no history, so it generalizes in the dark, and each generalization multiplies the assumptions that the first real load test will exercise simultaneously.
### 3.4 How to apply

<a id="law-p-02-apply"></a>

Respect the force by making "working simple core" a mandatory stage:

- Identify the smallest version of the plan that would be genuinely useful if nothing more ever shipped, and make that the first milestone, not a demo.
- Resist adding structure before the current structure has worked at least once in production-like conditions.
- When a large system must exist, find the simple core inside it (one flow, one user, one data path) and grow outward from that core.
- Treat each enlargement as an experiment with its own verification and its own rollback, not as a phase.
- In reviews, ask "what does this design assume has already worked?" If the answer is nothing, the design is a Gall violation and needs a first milestone.

- Give the core a real user, however small; a core with no user accumulates no operational knowledge, which is exactly what the next increment needs to draw on.
- Write the growth plan as a sequence of verified enlargements, each with its own rollback, so that "grow" never means "accumulate".
### 3.5 Good example

<a id="law-p-02-good"></a>

A logistics company needed a carrier-selection engine across seven regions. Instead of a seven-region rollout, the planner shipped region one with three carriers and a manual fallback list, with the same data model the engine would eventually use.
Six months of region-one operation revealed that carrier service levels, not rates, drove the choice logic, and that two carriers' feeds failed silently every Monday. The eventual generalization used that knowledge: the final engine was more complex than any upfront design had imagined, and it worked, because it grew from a core that had already survived operation.

Note what made the growth work: the fallback list was a two-way door, the data model was chosen once and kept, and every enlargement had a verification step. The design discipline lived in the increments, not in an upfront diagram.
### 3.6 Anti-example

<a id="law-p-02-anti"></a>

A team replaced a monolith with an event-driven mesh of nine services in one quarter, designed entirely on whiteboards. The first realistic load test failed in five places at once, and no one could attribute failure to a single hypothesis because everything was new simultaneously.
The team spent two more quarters stabilizing, which the original plan had counted as delivery time. No simple system that worked existed anywhere underneath the design, so there was nothing to fall back to and nothing to learn from; the project restarted effectively from zero with a deadline already spent.

The instructive detail is that every individual service was reasonable. The failure lived in the composition, which no single-hypothesis review could catch, and which only a working simple system would have exposed early.
### 3.7 Edge cases

<a id="law-p-02-edge"></a>

The force weakens or changes shape under these conditions:

- Safety-critical domains (avionics, medical devices) legally require extensive upfront design; the law still applies, but growth happens in simulators, sandboxes, and staged certification rather than in production.
- Some problems have no useful simple core: a tax engine must handle all brackets or none. There the "simple working system" is a thin version operating on real rules with a narrow but real surface, not a fake demo.
- Gall's law can be overused to justify never finishing; the counterweight is stopping growth once structure suffices (see LAW-P-15).
- Legacy replacement projects can invert the law: the working simple system is the legacy itself, and the plan should grow the replacement beside it, not against it.

- Products with regulatory certification paths may need several "cores" (one per certification level), each grown separately.
- When replacing a legacy system, the simplest working core is often a strangler slice alongside the legacy, not a fresh start.
### 3.8 Common mistakes

<a id="law-p-02-mistakes"></a>

- Reading the law as "no design needed" and shipping chaos instead of a designed simple core. Gall is not an excuse for skipping architecture.
- Scaling before the simple version has survived real operation, which converts one working system into two broken ones.
- Patching a from-scratch complex design repeatedly instead of extracting a working simple core from it.
- Confusing the law with LAW-P-15 and building the simplest possible thing that is also useless.

- Citing Gall's Law to avoid writing any plan at all; the law requires a designed core, which is a plan.
- Growing by accretion (adding features without verification) and calling the result growth; Gall's growth is a sequence of checks, not a pile.
### 3.9 Related laws

<a id="law-p-02-related"></a>

- LAW-P-13 (Vertical Slice): the walking skeleton is the operational form of Gall's law.
- LAW-P-09 (Second-System Effect): the second enlargement is where grown systems often overshoot.
- LAW-P-15 (Smallest-Sufficient-Structure): defines when growth has done its job.
- See section 17 for the Gall versus second-system tension.
- LAW-P-08 (Chesterton's Fence): grown systems are full of fences; growth must investigate them before removing them.
- LAW-P-12 (Cheapest-Experiment): the first core is usually the cheapest experiment that can answer the plan's biggest question.

## 4. LAW-P-03 - Brooks's Law

<a id="law-p-03"></a>

Adding people to a late software project makes it later. Nine women cannot make a baby in one month.

### 4.1 Statement

<a id="law-p-03-statement"></a>
The schedule risk concentrates in exactly the places the plan assumed away: ramp-up, communication, and the indivisibility of nearly finished work.

The law is often quoted as "more people cannot help", which is false and useless. The precise form matters for planning: it prices the rescue, and the price is paid in the schedule that the rescue was meant to save. A plan that wants surge capacity anyway must show where the parallel work is, which is exactly the discipline the law exists to force.
### 4.2 Origin and attribution

<a id="law-p-03-origin"></a>

Frederick P. Brooks Jr., The Mythical Man-Month: Essays on Software Engineering, Addison-Wesley, 1975. The law is stated in chapter 2, "The Mythical Man-Month", and rests on Brooks's experience managing the development of IBM's OS/360 in the early 1960s.
Brooks's point is arithmetic: a man-month assumes people and months are interchangeable units, but software work is not. Some tasks parallelize; ramp-up and communication do not. Adding staff multiplies the number of pairwise communication channels and consumes the scarce senior time that the late project needs most.
In the twentieth-anniversary edition (1995), Brooks re-examined the law and reaffirmed it, sharpening the scope: the law applies to projects that are already late, not as a general claim about staffing. He also gave the law its most quoted paraphrase, "nine women cannot make a baby in one month", and warned that the boss who adds people usually does it to signal action, which is a political reason, not a schedule reason.

### 4.3 Why it works

<a id="law-p-03-why"></a>

Three costs combine. First, ramp-up: every new arrival needs orientation from someone who is already productive, so the first weeks of new staff are often net negative for the schedule. Second, communication: n people need on the order of n-squared-over-2 pairwise channels, and each channel is a chance for misunderstanding that must be repaired by meetings.
Third, partitioning: much of a late project's remaining work is sequential by construction. The database migration blocks the API work, which blocks the UI. On paper the tasks look divisible; in reality they are sequenced by assumptions that no job posting can partition around.
The force is strongest exactly when the plan is weakest. A late project has its critical path concentrated in a few heads, and new people lengthen that path by consuming it for onboarding. This is why the law surprises managers who staff early problems successfully and then apply the same medicine later.

There is a fourth cost worth naming: context fragmentation. As the team grows, knowledge of the system splits across heads, and decisions that were once coherent become locally rational and globally inconsistent. The integration debt that follows is invisible on staffing charts and shows up only in the defect curve.
### 4.4 How to apply

<a id="law-p-03-apply"></a>

Respect the force by making re-scoping the default response to lateness:

- When a project slips, first cut scope and re-sequence; treat staffing changes as a design change, because they renegotiate every interface between people.
- If hiring is necessary, add early, add few, and add to genuinely parallel work with clean interfaces: test authoring, translation, per-module tooling, documentation.
- Keep work partitionable on purpose: design slices and module contracts so that a new person can own one contract without a mentor's full attention.
- Measure flow (features shipped per week, verified) rather than headcount, so staffing decisions respond to throughput, not to the optics of effort.
- Before adding anyone, write down the ramp-up cost and the interfaces they will touch; if the write-up cannot name the parallel work, the answer is no.

- Prefer capacity that does not add channels: automation, environment parallelism, and scope reduction all buy weeks without onboarding.
- If the deadline is fixed and scope cannot shrink, say so to stakeholders early (LAW-P-07) rather than simulating capacity with a surge.
### 4.5 Good example

A project is two months late with eight features remaining. The planner presents two options to leadership with the arithmetic written out: option A adds four contractors, costs roughly three weeks of senior time for onboarding, adds five pairwise communication paths per person, and is predicted to slip further; option B cuts two features, keeps the team intact, and ships on the original date. Leadership chooses B. The two cut features are recorded as deferred work with a re-entry condition, and none of the remaining features change scope mid-flight.
The point is not that cutting is always right; it is that the comparison was made with the law's costs on the table instead of with hope. The plan recorded the ramp-up estimate and the parallelization analysis, so the decision could be revisited with evidence at the next review instead of re-argued from taste.

The plan also recorded what would have justified a surge: contract-stable parallel work with named interfaces. Writing that condition down turned a political argument into a checkable one, and it kept the door open for honest staffing later.
### 4.6 Anti-example

<a id="law-p-03-anti"></a>

A platform rebuild is six weeks late. The manager hires six contractors on Friday and announces a "surge". The three senior engineers spend most of the next three weeks explaining the domain model, the build system, and the release process. The contractors, talented but uncontextualized, ask for work and are assigned integration tasks across three modules, multiplying review load.
Eight weeks later the project is further behind, the test suite is flaky from parallel changes nobody owns, and the contractor invoices have consumed the budget that was meant for the launch event. The plan never treated the surge as a design change; it treated people as fungible units, which is the exact assumption the law denies.

The surge failed for the reasons the law names, but also for one the law only implies: nobody owned the contractors' integration. Ownership is a plan item; adding people without adding owners converts help into traffic.
### 4.7 Edge cases

<a id="law-p-03-edge"></a>

The force weakens or changes shape under these conditions:

- Work with genuinely independent, contract-stable slices (translating the UI into eleven languages, migrating per-tenant data) absorbs additional people almost linearly.
- Adding people before the project is late is a different decision with different costs; the law is a warning about rescue staffing, not a ban on growth.
- Automation, better tooling, and scope cuts add capacity without adding communication channels; they are outside the law's scope and often its best substitute.
- A large, stable organization can absorb people through its existing onboarding structure; the cost is amortized, not eliminated.

- Distributed teams in different time zones can add real parallel hours if the contracts between them are stable, which is a partitioning achievement, not a staffing trick.
- Open-source contribution models absorb many people because their contribution interfaces are unusually well defined; the design did the partitioning in advance.
### 4.8 Common mistakes

<a id="law-p-03-mistakes"></a>

- Quoting the law to resist any hiring ever; the law prices rescue staffing, it does not outlaw team growth.
- Confusing "adding people" with "adding capacity"; contractors are people, but a faster CI pipeline is capacity without the law's tax.
- Adding people to a late project without a written partitioning plan, which guarantees they will orbit the critical path asking for work.
- Believing the law only applies to "other" kinds of projects; OS/360 was staffed with excellent engineers, which is why the failure was instructive.

- Reading the law as anti-teamwork; the law is about the price of coordination at the wrong moment, not about the value of colleagues.
- Quoting the law after the decision is made to justify inaction; if the decision is made, the plan should record the partitioning argument either way.
### 4.9 Related laws

<a id="law-p-03-related"></a>

- LAW-P-06 (Planning Fallacy): lateness is usually discovered late because estimates were optimistic at the start.
- LAW-P-07 (Hofstadter's Law): the schedule that the surge is meant to rescue was already recursive.
- LAW-P-01 (Conway's Law): every new person adds communication structure the architecture must then express.
- LAW-P-14 (Estimation Uncertainty): scope cuts early in the cone cost less than the same cuts late.
- The Brooks-versus-deadline tension is settled in section 17.
- LAW-P-13 (Vertical Slice): contract-stable slices are the partitionable work that added people need and rarely find.
- LAW-P-05 (Goodhart): headcount is the classic proxy leadership reaches for when flow metrics are absent.

```text
Review block - Brooks's Law
[ ] The plan's response to lateness is scope and sequence, not staffing.
[ ] Any staffing change is written up with ramp-up cost and target contracts.
[ ] Work is partitioned by stable contracts so new people get real ownership.
[ ] Throughput (verified features per week) is measured, not headcount.
[ ] Deferred scope has a re-entry condition and an owner.
```

## 5. LAW-P-04 - Hyrum's Law

<a id="law-p-04"></a>

With enough users, every observable behavior of your system becomes someone's dependency, contract or not.

### 5.1 Statement

<a id="law-p-04-statement"></a>

With a sufficient number of users of an interface, it does not matter what you promise in the contract: all observable behaviors of your system will be depended on by somebody. Error message text, response ordering, timing quirks, and even incidental fields become load-bearing.
For planning this means the true interface of a system is everything a client can observe, and the plan must enumerate and classify observables before changing them. A migration plan that lists only documented endpoints has not listed the interface; it has listed the brochure.

The law has a planning corollary: the cost of changing an observable behavior grows with the size of the population that can observe it, and that size is usually larger than the team believes. Plans therefore enumerate observables and their audiences before they enumerate code changes, which reverses the usual order and catches most migration surprises on paper.
### 5.2 Origin and attribution

<a id="law-p-04-origin"></a>

Hyrum Wright, a software engineer then working at Google, articulated the law in 2012 as an observation about why backward compatibility is harder than API contracts suggest. It was later given a dedicated site (hyrumslaw.com) and stated in Software Engineering at Google (O'Reilly, 2020), which Wright co-authored with Titus Winters and Tom Manshreck.
The law generalizes the shared experience of infrastructure and platform teams: the moment an internal service has enough callers, some caller depends on the exact bytes of an error message, the ordering of unordered fields, or the timing of a retry window. Wright's formulation deliberately says "observable behaviors", not "features": the population of users samples the entire surface of what actually happens, not merely what the design intended to expose.
The law is best read as the empirical twin of Conway's Law: Conway says the design mirrors communication, Hyrum says the user base mirrors implementation, observable detail by observable detail.

### 5.3 Why it works

Users do not read contracts; they sample behavior. Each client team observes the system in operation, writes code against what they see, and ships. With few clients, the probability that any accidental behavior has a dependent is low. As the population grows, that probability approaches one for every observable detail: if the system ever returned field names in hash order, some client now parses in hash order.
This is a statistical ratchet, not malice. Each individual dependency is defensible ("it works today"), and the population effect is invisible until someone tries to change the behavior, at which point the change breaks clients nobody knew existed. The plan that treats only documented interfaces as real will be surprised by exactly the cheapest-to-find failures: string changes, timing changes, and ordering changes.
The mechanism also explains why internal systems are not exempt. An internal data warehouse's column order is an interface to every analyst's spreadsheet. Within one company, the user population is smaller but the coordination is weaker, so accidental dependencies form even faster.

There is also a ratchet of documentation debt: as accidental behaviors accumulate dependents, teams pin them in tests "temporarily", and the pins become permanent. The pinned surface grows faster than the documented surface, and eventually the majority of the real interface is maintained by tests rather than by contract, which is manageable but must be planned as such.
### 5.4 How to apply

<a id="law-p-04-apply"></a>

Respect the force by treating observability as interface surface:

- Enumerate observables before changing a shared system: documented endpoints, error text and codes, response ordering, timing, log formats, file layouts, and any field a report reads.
- Classify each observable as contract, documented behavior, or accident, and decide explicitly which accidents get promoted to contract and which get a migration path.
- Before changing an observable, capture current behavior in pinned tests, so the change is a visible, reviewable diff rather than a surprise.
- Plan deprecations as migrations: give dependents a tool that finds their usage of the old behavior, not just a changelog entry.
- Version public surfaces and treat "internal" as a graduated scale, not a binary; the larger the audience, the fewer free changes remain.

- Run a consumer audit before any migration: search consumer repositories, query logs, and interview the teams behind the loudest dashboards.
- When promoting an accidental behavior to contract, write the test that keeps it; when destroying one, write the migration guide that replaces it.
### 5.5 Good example

<a id="law-p-04-good"></a>

A team planned to rewrite an invoicing service. The planner first grep-audited consumer repos and queried logs for how callers used the service. The audit found that eleven jobs parsed the exact text of one validation error ("amount exceeds plan limit") to route failures, and two reports depended on the row ordering of a "historically sorted" query.
The rewrite kept stable machine-readable error codes while the text was free to change, migrated the two reports to an explicit sort, and recorded the promoted observables in the API contract. The migration shipped without a single consumer incident, and the contract document grew from three to nine pages, which the team correctly read as the real size of the interface.

The audit cost two days. The migration it enabled touched every consumer eventually, and the team's estimate of "a rewrite, no consumer impact" would have been wrong by weeks. Cheap questions asked first is the whole practice.
### 5.6 Anti-example

<a id="law-p-04-anti"></a>

A team "improved" a confusing validation error message from "Bad quantity: must be > 0" to a friendlier sentence with a period and different casing. Nothing in the API contract covered error text, so the change needed no review. Four hundred downstream jobs that string-matched the old message silently classified every rejection as an unknown error.
The failure surfaced as a "mysterious spike" in support tickets three weeks later, and the team burned two weeks of archaeology connecting the message change to the breakage. The plan had been honest about endpoints and dishonest about behavior, and Hyrum's Law charged the difference.

The repair, when it came, was telling: the team added a compatibility layer that emitted the old message for legacy consumers, which is what a planned migration would have shipped on day one. The law does not forbid change; it prices the reconnaissance.
### 5.7 Edge cases

<a id="law-p-04-edge"></a>

The force weakens or changes shape under these conditions:

- Systems with zero or one consumer have a small population, so accidental dependencies are rare; the law is asymptotic, not immediate.
- A single-repo codebase with one owner and exhaustive tests bounds the population, though internal callers still form dependencies.
- Observables behind strong abstractions (opaque binary blobs, hash-addressed content) are expensive to depend on, which suppresses but does not eliminate dependence.
- Deliberate compatibility shims (keep old error text forever, translate at the edge) convert the force into a managed cost rather than a risk.

- Some observables are deliberately opaque (opaque identifiers, content hashes) precisely so they cannot be depended on; the design suppressed the force on purpose.
- Short-lived internal tools can ignore the law for their lifespan, provided the plan honestly states the lifespan.
### 5.8 Common mistakes

<a id="law-p-04-mistakes"></a>

- Treating only the documented API as the interface; the interface is everything observable, including timing, ordering, and logs.
- Breaking observable behavior "because it was never promised", then paying for emergency shims under incident pressure.
- Assuming tests prevent dependence; tests encode one chosen behavior, while the client population encodes many.
- Reading the law as "never change anything"; the correct response is migration planning and explicit promotion of observables to contract.

- Confusing the law with "clients are adversarial"; dependents are usually rational, which is why the dependencies form at all.
- Believing version numbers exempt a surface; same-version builds with different timing or ordering are still breaking changes to the population.
### 5.9 Related laws

<a id="law-p-04-related"></a>

- LAW-P-11 (Reversible-Decision): a change that is two-way for you can be one-way for your dependents.
- LAW-P-05 (Goodhart): pinned observable behaviors, once measured, become targets.
- LAW-P-01 (Conway): the user population samples implementation the way the design samples communication.
- The Hyrum-versus-reversibility tension is settled in section 17.
- LAW-P-15 (Smallest-Sufficient-Structure): the smaller the observable surface, the cheaper every future migration; surface discipline is structure discipline.
- LAW-P-08 (Chesterton's Fence): pinned behaviors are fences; investigate before unpinning.

```text
Review block - Hyrum's Law
[ ] Observables are enumerated and classified (contract / documented / accident).
[ ] Behavior changes are captured as pinned tests before the change ships.
[ ] Deprecations ship with detection tooling for dependents, not just notices.
[ ] Error codes are stable identifiers; human-readable text is explicitly free.
[ ] The public contract document reflects the real observable surface.
```

## 6. LAW-P-05 - Goodhart's Law

<a id="law-p-05"></a>

When a measure becomes a target, it ceases to be a good measure.

### 6.1 Statement

<a id="law-p-05-statement"></a>

Any observed statistical regularity will tend to collapse once pressure is placed upon it for control purposes. In the popular generalized form: when a measure becomes a target, it ceases to be a good measure.
For planning this means the metrics chosen to steer a project will be optimized by the people doing the work, and the optimization will eventually diverge from the goal the metric was standing in for. A plan that ties "done" to a single number has secretly redefined the work to be that number.

The law also explains why measurement systems decay without anyone deciding anything. Each actor's small adaptation is locally sensible, and the aggregate drift is visible only in the gap between the measure and the goal, which nobody charts. Planning therefore schedules that comparison explicitly, on a date, with both numbers on one page.
### 6.2 Origin and attribution

<a id="law-p-05-origin"></a>

Charles Goodhart, a British economist, formulated the observation in 1975 in a paper on United Kingdom monetary policy, "Problems of Monetary Management: The UK Experience". His original concern was that any monetary statistical regularity exploited by policymakers for control would lose its predictive value once the regulated actors adapted.
The version most often quoted in engineering and organizational contexts comes from the anthropologist Marilyn Strathern, writing in 1997: "When a measure becomes a target, it ceases to be a good measure." A parallel American formulation, Campbell's Law, was stated by the social psychologist Donald Campbell in 1976: the more a quantitative social indicator is used for social decisions, the more subject it is to corruption pressures and the more it distorts the process it monitors.
This volume uses the Strathern phrasing for the statement and Goodhart's name for the law, which is the common convention; the honest lineage is Goodhart 1975, Campbell 1976, Strathern 1997.

### 6.3 Why it works

<a id="law-p-05-why"></a>

A measure is a proxy: it correlates with a goal because, historically, moving the goal moved the measure. Targets break the correlation because they change the incentive to optimize the measure directly. People are creative, and the cheapest path to a target is rarely the same path as the cheapest path to the goal.
In software planning this appears wherever numbers steer work: story points inflate, bug queues drain by "works as designed", coverage percentages fill with tests that assert nothing, uptime is protected by disabling the feature that failed, and velocity rises while outcomes stagnate. The metric improves; the goal does not.
The mechanism is strongest where discretion is highest. Mechanical measures (does the build pass) resist gaming because there is little interpretive room; human-judgment measures (is this bug critical, is this story "done") game easily, because judgment is the lever.

The mechanism operates through the plan's own definitions. If "done" is a count, work will be shaped into countable units; if "done" is observable behavior, work will be shaped into demonstrable scenarios. The rule catalog's verification rules (R-PLAN-37 through R-PLAN-44) exist precisely to define done on the honest side of this fork.
### 6.4 How to apply

<a id="law-p-05-apply"></a>

Respect the force by pairing and rotating measures:

- Attach every goal metric to at least one guard metric that detects gaming: velocity paired with escaped defect rate, coverage paired with assertion quality, deploy frequency paired with rollback rate.
- Define done as observable behavior (see R-PLAN-37 and R-PLAN-39), not as a ticket count, so verification cannot be satisfied by moving the number.
- Keep planning metrics internal to the team; never tie an individual's compensation to a team proxy.
- Ask of every metric "what would someone under pressure do to move this number?" and design the metric to make the honest path the cheapest one.
- Re-examine measures each quarter and retire those that have stopped predicting the goal.

- Keep at least one metric that the team controls but leadership does not steer, as an honesty channel.
- When a target is imposed externally, add the guard metrics immediately and record them, so the gaming is at least visible when it starts.
### 6.5 Good example

<a id="law-p-05-good"></a>

A team wanted to cut onboarding time for new customers, which currently took eleven days. The planner defined the goal metric as "time from contract signature to first successful production deployment by the customer" and paired it with two guards: thirty-day churn and pager volume attributable to onboarding shortcuts.
When an engineer proposed skipping the sandbox verification step to shave a day, the guard metrics flagged it in review: the shortcut moved the goal metric but predicted higher churn and pager load. The team kept the verification and instead automated it, cutting four days honestly. The metric survived because gaming it was made visible and expensive.

The pairing worked because the guards were decided before the pressure arrived. Guard metrics added during a gaming episode are themselves gamed; the pairing must be part of the plan, not a response to it.
### 6.6 Anti-example

A quality team is measured on closed bugs per sprint. Within two quarters, the closure rate triples while production incidents rise: bugs are closed as "cannot reproduce", "works as intended", or duplicates of a single tracking ticket that absorbs everything ambiguous. The metric looks excellent on the dashboard; the product is measurably worse by the escape rate, which nobody is watching.
The next leadership meeting celebrates the trend line. Nobody in the room caused this; every individual closure was defensible. The system produced the outcome because the plan defined success as the measure rather than as the goal, and Goodhart's Law did the rest.

The dashboard was not lying at any point; every number was real. That is the law's danger: it produces honest-looking dashboards of corrupted behavior, and no single chart reveals the gap.
### 6.7 Edge cases

<a id="law-p-05-edge"></a>

The force weakens or changes shape under these conditions:

- Mechanical measures with little interpretive room (build passes, migration applied, contract test green) resist gaming because judgment cannot move them.
- Short-lived measurements end before adaptation pays off, though this also means they mislead for exactly one cycle.
- Measures the actors cannot influence (weather delays, third-party uptime) do not corrupt behavior; they merely become noise.
- When the measure is the goal, not a proxy (revenue for a revenue business), gaming it is called fraud, and controls differ; the law describes proxy collapse, not goal pursuit.

- Systems where actors cannot coordinate (distributed services without shared incentives) game less; coordination is a precondition of gaming.
- Measures with external verification (signed invoices, audited logs) resist soft gaming but invite hard gaming, which is a different and more dangerous problem.
### 6.8 Common mistakes

<a id="law-p-05-mistakes"></a>

- Adopting an industry-standard metric without asking what goal it proxies and whether that goal matches the plan's.
- Designing single-metric dashboards for complex goals; a complex goal needs paired and guard metrics.
- Punishing individuals on team proxies, which accelerates gaming and destroys the reporting honesty the plan needs.
- Concluding from the law that metrics are useless; the correct response is paired metrics and regular re-examination, not measurement blindness.

- Replacing a gamed metric with another single metric; the fix is the pairing structure, not the specific number.
- Treating guard metrics as optional instrumentation; unguarded goal metrics corrupt on a schedule of their own.
### 6.9 Related laws

<a id="law-p-05-related"></a>

- LAW-P-14 (Estimation Uncertainty): estimates, once used as targets, stop being estimates; see the conflict in section 17.
- LAW-P-06 (Planning Fallacy): optimism plus a target metric compounds both errors.
- LAW-P-04 (Hyrum's Law): pinned behaviors, once measured, become gaming surfaces.
- The Goodhart-versus-verification tension is settled in section 17.
- LAW-P-11 (Reversible-Decision): metric definitions are cheap to change and expensive to reverse culturally; treat definition changes as one-way doors.
- LAW-P-06 (Planning Fallacy): targets and optimism compound; the estimate that becomes a target stops informing.

```text
Review block - Goodhart's Law
[ ] Every steering metric has at least one named guard metric.
[ ] "Done" is defined as observable behavior, not a count.
[ ] No individual is compensated on a team proxy metric.
[ ] Metrics are reviewed quarterly for continued predictive value.
[ ] The plan states what the metric is a proxy for, in one sentence.
```

## 7. LAW-P-06 - The Planning Fallacy

<a id="law-p-06"></a>

People predictably underestimate the time, cost, and risk of future actions while believing their own estimate.

### 7.1 Statement

<a id="law-p-06-statement"></a>

The planning fallacy is the tendency to underestimate task duration and cost, even when the same task has been done before and even when the estimator knows the history. The best-of-case scenario is submitted as the expected case.
For planning this means every first-pass estimate in a plan is a lower bound wearing an expectation's clothes, and the plan needs structural defenses (reference classes, buffers, observable checkpoints) rather than better intentions.

The fallacy is not a character flaw and cannot be trained away; it reproduces even among experienced estimators who know about it. Planning therefore treats first-pass estimates as calibration data and builds the schedule around reference classes and checkpoints rather than around anyone's confidence.
### 7.2 Origin and attribution

<a id="law-p-06-origin"></a>
The bias was described by Daniel Kahneman and Amos Tversky in 1979 in "Intuitive Prediction and Biases" (published in a TIMS Studies volume), where the term "planning fallacy" was introduced. The first systematic empirical demonstrations came from Roger Buehler, Dale Griffin, and Michael Ross in 1994, whose studies of student thesis projects showed predicted completion times versus actual ones, with students still underestimating even after being asked to recall past projects running late.
Kahneman popularized the fallacy in Thinking, Fast and Slow (2011), chapter on the "inside view" versus the "outside view". The practical corrective, reference-class forecasting, was developed by Kahneman and Tversky (1979) and applied at scale to public-works projects by Bent Flyvbjerg and colleagues from 2003 onward, using distributions of actual outcomes from comparable past projects.
This volume follows the standard attribution: Kahneman and Tversky 1979 for the concept and name, Buehler, Griffin, and Ross 1994 for the canonical experiments, Flyvbjerg for the engineering application.

### 7.3 Why it works

<a id="law-p-06-why"></a>

The inside view plans the specific project: its features, its team, its imagined sequence of good days. The outside view asks a different question: how did comparable projects actually go? Estimators default to the inside view because the specifics are vivid and available, and because planning is, psychologically, an act of intended outcomes rather than base rates.
Three amplifiers make it worse in software. First, motivation: the estimate that gets the project approved is the estimate that gets written. Second, invisibility of integration: individual tasks estimate fine, while the work of making tasks agree is uncounted. Third, the unknown-unknowns: a plan written at time zero cannot enumerate what it does not know, so the unknowns land in the schedule as if they were zero.
The fallacy persists under expertise: senior engineers estimate their own work more accurately than juniors but still underestimate projects, because projects aggregate many optimistic task estimates plus integration, review, and rework that no task estimate contains.

There is also a selection effect: the projects that get funded are the ones whose estimates cleared the approval bar, so the organization's visible history is curated optimism. Reference classes built only from approved projects inherit that bias; honest reference classes need the projects that were late, the ones that were cancelled, and the reasons for both.
### 7.4 How to apply

<a id="law-p-06-apply"></a>

Respect the force by planning against base rates, not intentions:

- Build a reference class: find three to five comparable past efforts in your own history and use their actual duration distribution, not their plans.
- Decompose and estimate bottom-up, then compare the bottom-up total against the reference class; where they disagree, trust the reference class and investigate why.
- Add explicit buffers sized by variance, not by comfort: if comparable projects ran 40 percent over, a 15 percent buffer is a wish.
- Define checkpoints with observable exit criteria so lateness is discovered when correction is still cheap (the cone, LAW-P-14).
- Record predictions with dates and review them against outcomes; calibrated estimators are made by feedback, not by talent.

- Ask each estimator for the estimate and the reason; the reasons reveal which parts are inside-view storytelling.
- Track prediction-versus-outcome per estimator and per slice, and review the calibration quarterly; the record is the only known cure.
### 7.5 Good example

A team must migrate 140 services off a legacy authentication library. The first estimate is six weeks. The planner instead pulls the reference class: the three past migrations of comparable breadth (logging, metrics, feature flags) actually took eleven, fourteen, and nine weeks including straggler cleanup. The plan adopts twelve weeks with a two-week checkpoint after the first twenty services.
The checkpoint at week three shows seven services migrated instead of twenty, and the cause (a hidden dependency in internal batch jobs) is found while it is cheap to fix. The final delivery lands at week thirteen. The plan was never "wrong" in the sense that matters: its checkpoints exposed reality early, and its buffer absorbed the discovery.

The plan's honesty was procedural, not psychological: the team still felt optimistic, and the checkpoints made that optimism irrelevant to the schedule's structure.
### 7.6 Anti-example

<a id="law-p-06-anti"></a>

A team plans a "quick" feature: export to CSV. The estimate is two days, written from the inside view of the happy path. The actual work includes character escaping for eleven locales, a streaming implementation because reports exceed memory, a permissions edge case for shared folders, and a load test. It takes nine days.
No one updates anything, because "estimates are estimates". The next export feature is also estimated at two days. The fallacy is not the first miss; it is the refusal to build a reference class after the miss is measured.

Note that the anti-example's failure was not the nine days; plans encounter surprises constantly. The failure was the missing loop: an organization that records outcomes but never reads them back into estimates is running the same experiment forever and expecting the schedule to change.
### 7.7 Edge cases

<a id="law-p-06-edge"></a>

The force weakens or changes shape under these conditions:

- Well-understood, repeated, mechanized tasks (a scripted deploy) have narrow variance, and the inside view converges with the outside view.
- Reference classes can mislead when the new project differs structurally from all available precedents; then the plan must say "no valid reference class" and budget wider uncertainty instead of pretending precision.
- External commitments sometimes require publishing the optimistic number; the honest version publishes the range and the confidence, not a single flattering figure.
- Small, decomposed work items estimate better than large ones, but only if the integration cost of the items is estimated somewhere.

- Novel projects have no reference class; the honest plan then states the width of its ignorance and buys information first (LAW-P-12).
- Optimism is sometimes the correct posture for exploration work; the fallacy applies to commitments, not to bets, and plans should label which is which.
### 7.8 Common mistakes

<a id="law-p-06-mistakes"></a>

- Padding every estimate by a fixed percentage; systematic correction without reference classes just relocates the bias.
- Using the fallacy to justify "planning is pointless"; the fallacy is an argument for outside views, not against plans.
- Treating buffers as slush to be spent early; buffers belong to uncertainty, and spending them must be visible.
- Estimating in ideal engineering days while excluding review, rework, integration, and operations, which is where the missing months live.

- Confusing contingency buffers with planning-fallacy corrections; buffers answer variance, reference classes answer bias, and a plan needs both.
- Letting the most confident voice set the estimate; confidence correlates with the inside view, not with accuracy.
### 7.9 Related laws

<a id="law-p-06-related"></a>

- LAW-P-07 (Hofstadter's Law): the recursive restatement of the same force.
- LAW-P-14 (Estimation Uncertainty): uncertainty shrinks with work done, so schedule checkpoints to buy information.
- LAW-P-03 (Brooks's Law): late projects tempt staffing surges that the fallacy helped hide.
- LAW-P-05 (Goodhart): estimates used as performance targets stop being information.
- The planning-fallacy-versus-Hofstadter recursion is settled in section 17.
- LAW-P-03 (Brooks's Law): schedule pressure is where both laws bite, and both point at scope and structure rather than effort arithmetic.
- LAW-P-12 (Cheapest-Experiment): spikes are how the plan buys its way out of the recursion.
- LAW-P-02 (Gall's Law): a working core is the cheapest way to replace optimism with operating data.
- LAW-P-12 (Cheapest-Experiment): untested assumptions are the schedule's silent line items.

```text
Review block - Planning Fallacy
[ ] Estimates are compared to a named reference class of past actuals.
[ ] Buffers are sized from variance, and their consumption is visible.
[ ] Checkpoints have observable exit criteria and dates.
[ ] Prediction-versus-outcome records exist and are reviewed.
[ ] Integration, review, and rework costs appear in the estimate, not in hope.
```

## 8. LAW-P-07 - Hofstadter's Law

It always takes longer than you expect, even when you take into account Hofstadter's Law.

### 8.1 Statement

<a id="law-p-07-statement"></a>

It always takes longer than you expect, even when you take into account Hofstadter's Law. The recursion is the point: any correction for underestimation is itself an estimate subject to the same underestimation.
For planning this is a formatting instruction, not a fatalism: because you cannot out-calculate the recursion, the plan must rely on checkpoints, buffers, and scope adjustability rather than on a hero estimate that has accounted for everything, including itself.

The law is usually quoted for its wit and skipped for its content, which is a mistake: it is an operational instruction about where certainty can and cannot live in a plan. Certainty cannot live in the estimate; it can only live in the plan's ability to change its mind cheaply.
### 8.2 Origin and attribution

<a id="law-p-07-origin"></a>

Douglas Hofstadter, cognitive scientist, stated the law in Goedel, Escher, Bach: an Eternal Golden Braid (Basic Books, 1979), the Pulitzer-winning exploration of self-reference and strange loops. He introduced it while discussing the difficulty of predicting how long a complex task will take, noting wryly that the law applies to the book's own writing, which took years longer than planned.
The law is deliberately self-referential. Hofstadter's point is structural: estimates are made from within the system being estimated, so any estimate that "accounts for" delay is built from the same cognitive machinery that underestimated in the first place. The recursion is not a joke wrapped around the planning fallacy; it is the reason simple buffers and reference classes work better than elaborate corrective models.
Software culture adopted the law as the standard wry citation whenever a schedule slips despite a "realistic" estimate, and it pairs naturally with LAW-P-06, which names the bias Hofstadter's Law encodes recursively.

### 8.3 Why it works

<a id="law-p-07-why"></a>

The mechanism is level confusion. An estimate lives at one level (this task, this team, this plan), while the forces that delay it live at higher levels (the tasks the estimate forgot, the integration between tasks, the re-planning triggered by the first delay). Correcting at the estimate's own level cannot reach the higher levels, because reaching them requires knowing what the higher levels contain, which is precisely what the plan does not know at time zero.
Each correction therefore fixes the known layer and leaves the unknown layers untouched, and the loop repeats. The law also operates through feedback: a late task changes the plan, the changed plan changes estimates, and those changed estimates are made by people whose calibration was just shown to be off.
This is why the law's practical power is negative: it tells you which planning instruments cannot work. Precision cannot work; adaptability can. The law licenses buffering, checkpointing, and scope flexibility, and it forbids believing any single number that claims to have absorbed the recursion.

The law also interacts with organizational incentives. Estimates that survive review are the ones that sound certain, so the certainty bias is selected for, not merely expressed. A planning culture that rewards confidence over calibration will manufacture Hofstadter violations faster than any single estimator could.
### 8.4 How to apply

<a id="law-p-07-apply"></a>

Respect the force by making the plan self-correcting rather than self-sure:

- Stop iterating on precision; after two rounds of refinement, uncertainty stops shrinking by discussion (see the cone, LAW-P-14).
- Build re-estimation into the schedule: fixed checkpoints where the remaining estimate is rebuilt from actuals, not from the original plan.
- Keep scope adjustable: pre-decide which features are dropped first when time runs out, so the correction is a planned move, not a panic.
- Budget ranges with explicit confidence levels, and communicate ranges to stakeholders; single numbers invite false precision.
- Treat the first third of the schedule as calibration data; if actuals exceed estimates there, revise the whole projection, not just the current task.

- When a stakeholder demands a date, give the window, the confidence, and the named scope cuts; a plan that cannot say all three is not ready to commit.
- Keep re-estimation cheap by keeping slices small; small actuals are easier to read than milestone-sized ones (LAW-P-13).
### 8.5 Good example

<a id="law-p-07-good"></a>

A team commits to a search rewrite in "one quarter, plus twenty percent for Hofstadter". The planner sets three checkpoints (weeks three, seven, and eleven) with exit criteria, and pre-ranks the feature list: ranking refinements drop first, synonym support second, and the core index migration never.
Week seven shows ranking work consumed the buffer, and the checkpoint rule triggers automatically: synonyms are deferred without a meeting, and the core migration gets the reclaimed time. The release ships in the quarter with the core improved and a documented deferral list. The plan absorbed the recursion by construction instead of denying it.

The checkpoint rule mattered more than the buffer: rules that trigger on evidence survive pressure, while buffers quietly become scope.
### 8.6 Anti-example

<a id="law-p-07-anti"></a>

A project manager, having read about the law, multiplies the original estimate by 1.5 and declares the problem handled. The team treats the padding as permission to start late, integration issues consume the extra half, and the project finishes at 2.2 times the base estimate. The multiplier was applied at the wrong level: it corrected arithmetic, not structure.
The same team then doubles the multiplier for the next project, and schedule inflation becomes a culture. The law was applied as superstition; the checkpoint discipline it actually recommends was never installed.

The multiplier culture is the law's most common misreading: it converts a structural insight into a fudge factor and then wonders why the fudge factor needs its own fudge factor.
### 8.7 Edge cases

<a id="law-p-07-edge"></a>

The force weakens or changes shape under these conditions:

- Highly repetitive work (the tenth similar migration) has short recursion depth; actuals quickly converge and the law's bite shrinks.
- External fixed dates (a compliance deadline) cannot move; the law then operates on scope, and the plan must pre-rank cuts, which is the Good example above.
- Very small tasks hide the law inside task aggregates; it reappears at integration, which is why slice-level checkpoints beat task-level padding.
- Teams with strong recorded calibration history partially defeat the recursion, because their "taking it into account" is grounded in measured feedback loops.

- Teams that genuinely iterate on estimates without anchoring to the first number can shorten the recursion; anchoring, not iteration, is what the law punishes.
- Contracts with penalty clauses invert the incentive: there the plan's job is protecting the team from its own optimism, usually through scope language.
### 8.8 Common mistakes

<a id="law-p-07-mistakes"></a>

- Applying the law as a joke and doing nothing structurally different; the law is an argument for checkpoints, not for shoulder-shrugging.
- Fixing precision problems with bigger multipliers instead of shorter feedback loops.
- Allowing buffers to become secret scope, so the plan looks fine while the buffer hides a growing queue.
- Ignoring the law for "well-understood" projects; recursion depth shrinks with repetition, it does not reach zero.

- Adding the law's citation to a plan without changing its structure, which is decoration, not engineering.
- Treating every estimate as hopeless; the law targets certainty claims, and calibrated ranges remain useful information.
### 8.9 Related laws

<a id="law-p-07-related"></a>

- LAW-P-06 (Planning Fallacy): the bias that Hofstadter's Law encodes recursively.
- LAW-P-14 (Estimation Uncertainty): the cone defines when estimates can tighten at all.
- LAW-P-11 (Reversible-Decision): scope adjustability converts schedule recursion into planned moves.
- The planning-fallacy-versus-Hofstadter tension is settled in section 17.

```text
Review block - Hofstadter's Law
[ ] The plan has fixed re-estimation checkpoints, not one hero estimate.
[ ] Scope is pre-ranked for cuts with named owners and conditions.
[ ] Estimates are communicated as ranges with confidence levels.
[ ] The first third of actuals is treated as calibration data.
[ ] No single number claims to have absorbed the recursion.
```

## 9. LAW-P-08 - Chesterton's Fence

There exists in such a case a certain institution or law; let us say, for the sake of simplicity, a fence or gate erected across a road. The more modern type of reformer goes gaily up to it and says, "I don't see the use of this; let us clear it away." ... Go away and leave that fence alone until you know why it was put up.

### 9.1 Statement

<a id="law-p-08-statement"></a>

Do not remove a structure, rule, or constraint until you understand why it exists. A fence you do not understand is not evidence of stupidity; it is evidence of missing information, and the missing information may include the failure the fence prevents.
For planning this means every cleanup, simplification, or "obviously dead code" removal in a plan needs an investigation step first, and the burden of proof sits with the remover, not with the fence.

The fence principle inverts the usual burden of proof in cleanup work: the remover must show understanding, not the defender show necessity. This is deliberate, because the cost of unnecessary fences is visible and small (some extra code, some extra step), while the cost of removed protective fences is invisible until it is paid in full.
### 9.2 Origin and attribution

<a id="law-p-08-origin"></a>

Gilbert Keith Chesterton, English writer and critic, stated the principle in his 1929 book The Thing: Why I Am a Catholic, in the essay "The Drift from Domesticity". The quoted passage describes a fence across a road: the modern reformer who cannot see its use wants it cleared away, while Chesterton insists that the reformer must first learn why it was put up, which may require finding the person who put it there, or failing that, guessing the reason from the kind of person and the kind of place.
Chesterton's original context was social reform, and he chose the fence deliberately as the smallest possible case of inherited structure. Software inherited the principle by analogy, and it is now standard guidance in refactoring and operations: the rule you do not understand is data about a past failure.
The paraphrase that circulates in engineering ("don't remove a fence until you know why it was put up") is faithful; the full passage is richer, because Chesterton also allows for reasoned removal after understanding, which the popular compression sometimes drops.

### 9.3 Why it works

<a id="law-p-08-why"></a>

Systems accumulate constraints through contact with reality: each surviving oddity is a fossil of a problem that once occurred, or an optimization someone measured, or a compliance requirement someone lost the email about. The fossil record is incomplete, but it is rarely empty.
Removing an unexplained constraint is an uncontrolled experiment on a system you do not fully model. The cost asymmetry explains the law's force: understanding the fence costs a bounded investigation; removing it and being wrong costs an incident, a rollback, or a silent regression that surfaces months later when the original failure recurs.
The law also protects the team's own future knowledge. If the plan removes fences casually, the next planner inherits a system with fewer explanations and more mystery, and the cycle of blind cleanup compounds. Documentation of removed fences is part of respecting the law.

The law also disciplines the archaeology itself. "Understand why" can become an excuse to study forever; the planning form is a bounded investigation with named sources (blame, tickets, runbooks, owners) and a decision rule for each outcome. Fences that survive archaeology with no story are candidates for flag-guarded removal, which respects both the fence and the cleanup.
### 9.4 How to apply

<a id="law-p-08-apply"></a>

Respect the force by making investigation a required step before removal:

- For every removal in a plan (code, config, process, validation), list what you know about why it exists, and mark unknowns as investigation tasks with owners.
- Use history before judgment: git blame, ticket searches, runbooks, and old decision records often name the fence's builder or the incident that built it.
- When the reason cannot be found, either leave the fence with a documentation note, or remove it behind a feature flag with a monitored rollback plan.
- Record every removed fence: what it was, what you learned, and what replaced its protection, so the next planner inherits knowledge, not mystery.
- Budget the investigation explicitly; "understand why" is work, and treating it as free is how it gets skipped.

- When the builder cannot be found, infer the fence's purpose from its shape (what it blocks, when it triggers) and write the inference down as a hypothesis.
- Include fence-removal review in refactoring plans as a distinct work item, priced separately from the refactor itself.
### 9.5 Good example

<a id="law-p-08-good"></a>

A refactor plan includes deleting a mysterious retry loop around a payment webhook handler with the comment "retrying here is wrong, the queue retries". The planner makes the investigation a task. Ticket archaeology finds a 2019 incident: the queue retried with exponential backoff, but an upstream gateway dropped responses in a way that made the queue believe delivery succeeded, so the handler loop was the only redundancy for exactly that failure mode.
The plan keeps the loop, adds a comment citing the incident, and files a task to fix the queue's ack behavior, after which the loop can be removed safely. The fence did its job: it forced a question, and the question found a live defect in the queue's contract.

The fence's value was not the code; it was the question. Plans that treat oddities as free information recover defects that dashboards never surfaced.
### 9.6 Anti-example

A new engineer simplifies an onboarding pipeline by deleting a five-second sleep between two API calls, along with "several dead retries". Nothing fails in testing. Two weeks later, a partner whose rate limit resets on a five-second boundary begins failing intermittently, and the diagnosis takes four days because nobody suspects code that was deleted in a cleanup PR titled "remove legacy junk".
The plan had a cleanup phase with no investigation step. The pull request review asked only "does it still pass tests", which fences never do. The removal was not malicious or careless; the process simply had no place where the question "why does this exist?" could be asked and answered.

The cleanup also destroyed knowledge: with the fence gone and undocumented, the next engineer who studies that pipeline inherits one less clue about how the partner integration actually behaves.
### 9.7 Edge cases

<a id="law-p-08-edge"></a>

The force weakens or changes shape under these conditions:

- When the fence's builder is available and confirms it was accidental, removal is safe and should proceed; the law demands inquiry, not permanence.
- Systems under active redesign where the fence's purpose is documented as obsolete can remove it with a rollback plan.
- Evidence can be negative: if exhaustive archaeology finds no incident, no ticket, and no owner, the fence may be ceremonial, and a flag-guarded removal is reasonable.
- External compliance rules are fences you cannot remove regardless of understanding; they are constraints, not curiosities.

- Fences left by departed vendors with no documentation may be license constraints or paid-feature guards; vendor archaeology has legal dimensions beyond engineering.
- Some fences are best removed by replacement rather than deletion: keep the protection, modernize its form, and record the translation.
### 9.8 Common mistakes

<a id="law-p-08-mistakes"></a>

- Treating the law as an argument against all change; Chesterton explicitly allows removal after understanding.
- Accepting "nobody knows" as the end of investigation instead of the beginning; assign the archaeology to someone with a deadline.
- Removing fences in bulk cleanups where review cannot examine each one individually.
- Deleting the fence and its evidence at once, which destroys the incident record the next planner will need.

- Treating the fence as sacred after understanding it; the law's end state is an informed decision, which may still be removal.
- Investigating only in code; many fences live in process (a manual approval step), and their reason lives in people, not repositories.
### 9.9 Related laws

<a id="law-p-08-related"></a>

- LAW-P-10 (YAGNI): the sharpest tension; YAGNI pushes removal, the fence pushes investigation. Settled in section 17.
- LAW-P-02 (Gall's Law): the working simple system is full of fences; growth respects them or re-learns them.
- LAW-P-01 (Conway): some fences encode organizational boundaries rather than technical ones.

```text
Review block - Chesterton's Fence
[ ] Every removal in the plan has an investigation step with an owner.
[ ] Archaeology (blame, tickets, runbooks) is done before judgment.
[ ] Unexplained fences are either documented, or removed behind a flag.
[ ] Removed fences are recorded with what replaced their protection.
[ ] Bulk cleanups are split so each fence gets individual review.
```
- LAW-P-09 (Second-System Effect): rewrites collect fences in bulk, which is why parity slices must pin them first.
- LAW-P-04 (Hyrum's Law): every fence is observable, and some dependents have quietly learned to lean on it.

## 10. LAW-P-09 - The Second-System Effect

<a id="law-p-09"></a>

The second system a designer builds is the most dangerous one: it is contaminated by the general recollection of the first.

### 10.1 Statement

<a id="law-p-09-statement"></a>

An engineer's second system tends to be overdesigned: laden with every feature and generality the first system had to omit, and therefore late, bloated, and fragile. The first system's discipline came from necessity; the second system's designer mistakes that necessity for naivety.
For planning this means any plan for a successor system (version 2, the rewrite, the platform) must have structural defenses against feature accretion, because the designers' enthusiasm is a predictable load, not a random one.

The effect generalizes past individuals: any team that succeeds once carries its omissions forward as unfinished ambition, and any organization that ships a platform once carries every department's wishlist forward as requirements pressure. The plan's defenses must therefore be structural, because the enthusiasm itself is a known, predictable load.
### 10.2 Origin and attribution

<a id="law-p-09-origin"></a>

Frederick P. Brooks Jr. named the effect in The Mythical Man-Month (Addison-Wesley, 1975), in the chapter "The Second-System Effect", drawing on systems he had worked on at IBM, including OS/360, which he candidly presented as an example of second-system overreach. Brooks wrote that the second is the most dangerous system a man ever designs, because the designer of the first system, having been forced to omit features for schedule and capacity reasons, carries those omissions into the second design as unfinished ambitions.
Brooks observed the effect in others' famous systems as well and offered a partial antidote: an architect's discipline of choosing what to omit, and conscious awareness of the effect. The Mythical Man-Month's twentieth-anniversary edition (1995) restates the effect without revision, which is itself notable; few software claims survive their author's second look that unchanged.
The effect should not be confused with Gall's Law (LAW-P-02), which is about complexity growing from simple working cores rather than about the psychology of the designer; the two laws collide in section 17 because both govern when systems may grow.

### 10.3 Why it works

The first system teaches through constraints: no time, no memory, no budget, no trust. The designer's taste is trained by saying no. The second system arrives with surplus in every dimension and a designer who now knows what was missing, so every omission becomes a feature, every simplification becomes a framework, and every lesson becomes a mechanism.
Three forces amplify this. First, credibility: the designer of a successful first system has political capital, so fewer questions are asked. Second, incompleteness of memory: the designer remembers the pain of omissions but not the cost of the constraints that forced them. Third, novelty bias: a second system is usually built with better tools, and the surplus they create feels like understanding rather than like capacity.
The effect is not limited to individuals; institutions exhibit it. An organization's second major platform inherits every department's wishlist from the first platform's politics, and the plan that treats the wishlist as requirements rather than as a catalog of temptations is the plan that fails.

There is a temporal trap as well: the second system is usually planned when the first system's flaws are most vivid, which is exactly when discipline is weakest. Planning the successor while operating the first means the pain is present-tense and the cost of generality is abstract; every bias in the room points the same way.
### 10.4 How to apply

<a id="law-p-09-apply"></a>

Respect the force by adding structural friction to second designs:

- Require the successor plan to state, feature by feature, why each inclusion is needed by today's users, not by the first system's memory.
- Freeze a "must not change" list: interfaces, behaviors, and invariants that the rewrite promises to preserve before adding anything new.
- Ship the second system as a series of behavior-preserving slices, proving parity before adding generality (see LAW-P-13).
- Appoint an omission owner: a named person whose job is to keep the exclusion list and argue against additions at each checkpoint.
- Budget the migration and the parity verification explicitly; second systems are usually late not from building new things but from underestimating old ones.

- Write the first system's post-mortem before the second system's plan, and read the post-mortem as a list of omissions, not as a list of orders.
- Cap new capability per parity milestone: the plan states how many generalizations may begin after each verified parity slice.
### 10.5 Good example

<a id="law-p-09-good"></a>

A team rewrites a workflow engine. The first version's designer, now the tech lead, lists twelve generalizations she wants: pluggable storage backends, a rule DSL, multi-tenancy, versioned workflows, and more. The planner requires parity slices first: the rewrite must run the current five workflow templates end to end with identical outputs, behind a flag, before any of the twelve can begin.
Three of the twelve die on contact with parity work (the DSL breaks template semantics), and two more are deferred with evidence. The rewrite ships with five generalizations instead of twelve, on schedule, because the accretion had a structural gate instead of a taste debate.

The parity gate also improved the generalizations that survived: they were argued for in terms of the first system's real users, which made them smaller and better placed than their wishlist versions.
### 10.6 Anti-example

<a id="law-p-10-anti"></a>
A successful internal reporting tool is rebuilt "properly". The rebuild adds a plugin architecture, a custom query language, multi-cloud deployment, and a theming engine, none of which the first system's users asked for and all of which the architect had wanted the first time. Parity with the old tool is scheduled last, as "the easy part".
Nine months in, users still run the old tool, the new one cannot reproduce three critical reports (the plugin boundary breaks their custom logic), and the team is maintaining both systems. The rebuild is eventually cancelled for the reporting core and kept only for the theming engine, which nobody wanted. The plan had no parity gate, no omission owner, and treated the architect's memory as requirements research.

The double-team period deserves emphasis: maintaining two systems is the second-system effect's hidden invoice, and it is paid in the exact senior capacity the rewrite needed.
### 10.7 Edge cases

<a id="law-p-09-edge"></a>

The force weakens or changes shape under these conditions:

- A second system built by a different, disciplined team with explicit parity requirements can avoid the psychology; the effect follows the designer, not the system.
- When the first system failed outright (not succeeded), the second design may over-correct in the opposite direction, stripping capability the first system actually needed.
- Domains with hard external interfaces (protocols, standards) constrain accretion; the generality has nowhere to go.
- Successor systems that are ports (same behavior, new platform) are less exposed than successor systems that are "improvements", because ports have defined parity targets.

- Successors mandated by platform end-of-life have a different psychology: the ambition is real but the parity target is fixed, which helps.
- A second system built to serve a genuinely different user population (internal tool to public product) may legitimately need much of the generality; the test is whether today's users of the new population ask for it.
### 10.8 Common mistakes

<a id="law-p-09-mistakes"></a>

- Confusing the effect with the rewrite itself; rewrites are sometimes right, but they need parity gates to be safe.
- Treating the first system's limitations as requirements for the second ("we will definitely need pluggable storage because we couldn't do it last time").
- Skipping the omission owner because "the team is senior"; the effect operates on seniority precisely because seniority carries the memory.
- Scheduling parity work last, which converts the rewrite into two systems running in parallel indefinitely.

- Treating the effect as inevitable and skipping the rewrite without considering parity-gated alternatives.
- Letting the omission owner be the most enthusiastic designer, which inverts the role.
### 10.9 Related laws

<a id="law-p-09-related"></a>

- LAW-P-02 (Gall's Law): governs growth from working cores; the second system is where growth usually overshoots. Settled in section 17.
- LAW-P-13 (Vertical Slice): parity slices are the concrete gate against the effect.
- LAW-P-15 (Smallest-Sufficient-Structure): the discipline of omission is the law's daily practice.
- LAW-P-04 (Hyrum's Law): a rewrite is the largest collection of observable-behavior changes possible, which is why parity slices must pin behavior.

```text
Review block - Second-System Effect
[ ] The successor plan justifies each new capability by today's users.
[ ] A must-not-change list is frozen before new work begins.
[ ] Parity slices precede generalizations, with verification.
[ ] A named omission owner holds the exclusion list.
[ ] Migration and parity verification are budgeted line items.
```
- LAW-P-06 (Planning Fallacy): second-system plans are optimism's favorite vehicle, because ambition reads as scope certainty.
- LAW-P-11 (Reversible-Decision): each new generalization is a door whose reversibility should be judged before it opens.

## 11. LAW-P-10 - YAGNI as a Planning Law

<a id="law-p-10"></a>

You aren't gonna need it: build what is required now, not what might be required later.

### 11.1 Statement

<a id="law-p-10-statement"></a>

Always implement things when you actually need them, never when you just foresee that you will need them. The cost of a speculative abstraction is paid now, in complexity and delay, while its benefit is contingent on a future that usually arrives differently than foreseen.
As a planning law, YAGNI governs scope: every "we will need this later" item in a plan is a bet placed with today's resources against tomorrow's unknown requirements, and the plan must treat such bets as exceptions that need justification, not as default prudence.

The law's economics are two-sided: speculation costs now and probably never pays, but the mirror error (refusing extensibility that will certainly be needed) costs later at retrofit prices. Planning's task is telling certain futures from imagined ones, and the rule catalog operationalizes that with trigger conditions and named owners for every deferred item.
### 11.2 Origin and attribution

<a id="law-p-10-origin"></a>
The phrase "You Aren't Gonna Need It" emerged from the Extreme Programming community in the late 1990s and is credited to Ron Jeffries, who articulated it as an XP practice alongside Kent Beck and Ward Cunningham. It appears as a named practice in Kent Beck's Extreme Programming Explained: Embrace Change (Addison-Wesley, 1999) and in Ron Jeffries, Ann Anderson, and Chet Hendrickson's Extreme Programming Installed (Addison-Wesley, 2000), which instructs: always implement things when you actually need them, never when you just foresee that you need them.
The idea has older cousins. The KISS principle (attributed to Kelly Johnson's aircraft design practice in the 1960s) pushes simplicity; Tony Hoare's 1980 Turing Award lecture called the design of over-general facilities a "billion-dollar mistake" of a different kind, and the agile movement generally encodes the same economics. But the named planning rule, with its specific scope discipline, belongs to XP.
This volume treats YAGNI as a law of planning rather than merely a coding practice, because the expensive violations happen at plan time: architectures chosen for imagined scale, abstractions built for imagined variation, and features scheduled against imagined demand.

### 11.3 Why it works

<a id="law-p-10-why"></a>

Speculative generality costs on three axes simultaneously. It costs construction effort now. It costs comprehension forever, because the codebase carries concepts with no calling context. And it costs change: when the future arrives with different requirements than foreseen, the speculative machinery usually fits the wrong variation, so it must be removed or worked around, which is more expensive than building the real thing when needed.
Meanwhile the benefit is deferred and probabilistic. The future need may never arrive, may arrive differently, or may arrive when the speculative implementation is too entangled to reuse. Empirically, requirements change faster than speculative structures converge with them.
YAGNI works because it shifts the bet: instead of paying surely now for maybe later, you pay later for surely. The discount applies because building the real feature when the need is known is cheaper than building the speculative version now and adapting it then. The law's weakness, discussed under edge cases, is that some extensibility is genuinely cheap to buy early and expensive to retrofit; planning's job is telling those apart.

YAGNI also changes the social dynamics of planning. Meetings drift toward the most interesting future rather than the most useful present, and speculative items are precisely the interesting ones. The law gives planners a principled word for declining them, which keeps scope debates shorter and more honest.
### 11.4 How to apply

<a id="law-p-10-apply"></a>

Respect the force by making speculation a flagged exception:

- In every plan, mark items justified only by the future as speculative, and require a written trigger condition that would create the real need.
- Prefer seams to frameworks: leave a place where extension can attach (an interface, a single dispatch point) without building the extension.
- Ask of each abstraction "how many concrete implementations exist today?" If the answer is one, the abstraction must justify itself by current complexity, not by imagined variety.
- Estimate the carrying cost of speculative items (reading, testing, maintaining) alongside their build cost, so the price is visible.
- Review plans for the word "later": every "later we will" needs a trigger, an owner, and a note in the decision record.

- Maintain a visible "not now" list with trigger conditions; deferred work that is recorded is planning, while deferred work that is silent is denial.
- Re-check the trigger list each planning cycle; a trigger that fired and was ignored is a YAGNI violation in the other direction.
### 11.5 Good example

<a id="law-p-10-good"></a>

A plan for a notification service lists four delivery channels (email, SMS, push, webhook) but the first release serves email only. Instead of building a channel abstraction with four stubs, the planner records the trigger condition ("SMS contract signed") and designs the email path with a single dispatch point in the code. When SMS arrives a year later, the dispatch point makes the addition a two-day task; the team's retrospective estimates that the stub framework would have cost six days up front and two weeks of confusion about unimplemented channels in between.

The dispatch point was the whole trick: one seam, chosen for where the variation would actually occur, cost an hour and made the future cheap without purchasing it.
### 11.6 Anti-example

A catalog team builds a product-image pipeline "flexibly": pluggable resizers, a metadata abstraction, a provider interface, and a feature-flag framework, because "we will integrate third-party services eventually". Only the local resizer is ever implemented. Two years later the team does integrate a third-party service, which fits none of the abstractions (it is batch, not per-image), so the abstraction layer is bypassed entirely and remains in the codebase as an unexercised parallel path.
Every new engineer spends their first month reading the framework; every bug triage asks "which path ran?" The speculative machinery cost more than any feature in the codebase, and the actual future need arrived shaped differently than foreseen, which is the usual way futures arrive.

The retrospective's arithmetic is the part to remember: the framework cost more than every feature it was meant to accelerate, and its removal was itself a project nobody funded.
### 11.7 Edge cases

<a id="law-p-10-edge"></a>

The force weakens or changes shape under these conditions:

- Some seams are genuinely cheap early and costly late: data encryption at rest, timezone-correct storage, and permission checks are retrofit-expensive. Buying these early is prudence, not speculation, and plans should name them explicitly.
- Public APIs are contracts forever (LAW-P-04); designing their shape with more care than internal code is required, not speculative.
- Regulated or safety-critical work requires proving generality (extensibility for audited change) as part of the requirement set.
- Prototype code may rationally skip everything, provided the plan marks it disposable; YAGNI does not forbid throwaways, it forbids paying carrying costs for nothing.

- Ecosystems and libraries must overshoot slightly to serve unknown users; YAGNI is a product-team law, and its strictness scales with how well the customer is known.
- Migration work often needs temporary generality (supporting old and new formats); that is present need, not speculation, and plans should say so explicitly.
### 11.8 Common mistakes

<a id="law-p-10-mistakes"></a>

- Reading YAGNI as "no design": the law bans speculative features, not deliberate seams.
- Applying it to engineering fundamentals (error handling, security) where "we might need it" means "we will need it and retrofit is expensive".
- Using YAGNI to dodge requirements work ("don't ask, don't build"); the law operates after the need is understood, not before.
- Keeping speculative code "because it is already written"; sunk cost is not a trigger condition.

- Invoking YAGNI against explicit, verified requirements because they sound like futures; a verified requirement is not speculation, it is the law's own input.
- Using YAGNI to avoid conversations with users, which guarantees the team will build the wrong specific thing while avoiding the wrong general thing.
### 11.9 Related laws

<a id="law-p-10-related"></a>

- LAW-P-08 (Chesterton's Fence): the sharpest tension, since YAGNI prunes and the fence investigates. Settled in section 17.
- LAW-P-15 (Smallest-Sufficient-Structure): YAGNI defines the boundary; the structure law defines the target.
- LAW-P-04 (Hyrum's Law): public surfaces need more design care than YAGNI suggests for internal code.

```text
Review block - YAGNI
[ ] Every future-justified item is flagged speculative with a trigger condition.
[ ] Abstractions with one implementation justify themselves by current need.
[ ] Retrofit-expensive fundamentals (security, tz, permissions) are bought early.
[ ] Carrying costs of speculative items appear next to their build costs.
[ ] Every "later we will" has an owner and a decision-record entry.
```
- LAW-P-12 (Cheapest-Experiment): the trigger condition is a hypothesis; treat it like one and test it when cheap.
- LAW-P-14 (Estimation Uncertainty): speculative scope widens the cone by adding unverified surface to estimate.

## 12. LAW-P-11 - The Reversible-Decision Law

<a id="law-p-11"></a>

Split decisions into two-way doors and one-way doors, and spend decision effort accordingly.

### 12.1 Statement

<a id="law-p-11-statement"></a>

Most decisions are two-way doors: walk through, look around, and walk back if the room is bad. A few are one-way doors: once through, there is no return. Treating two-way decisions with one-way ceremony wastes the speed that reversibility buys; treating one-way decisions with two-way casualness costs the future.
For planning this means the plan must classify its decisions by reversibility, spend deliberation and approval only where it is structural, and use experiments (cheap, reversible steps) wherever the door is two-way.

The law also assigns responsibility: one-way doors deserve named dissent (someone whose job is to argue against), review dates, and decision records; two-way doors deserve trust in the people closest to them. Organizations fail in both directions, and the failure direction is usually visible in the approval flowchart.
### 12.2 Origin and attribution

<a id="law-p-11-origin"></a>
The two-way-door framing was articulated by Jeff Bezos in the 2015 letter to Amazon shareholders (published in April 2016), building on the idea of "Type 1" and "Type 2" decisions. Bezos wrote that some decisions are consequential and irreversible or nearly so, and must be made methodically and slowly; but most are not, and if they are reversible and bi-directional, they should be made quickly by individuals or small groups, because waiting for consensus is the more expensive error.
The letter's second point is the planning-relevant one: as organizations grow, there is a tendency to treat all decisions as weighty, applying the one-way process to everything, which produces slowness, risk aversion, and diminished invention. Bezos called this pairing of one-way analysis with two-way decisions a "big mistake".
The underlying economics are older: real-options reasoning in decision theory values the ability to defer and reverse, and practitioners of iterative development have long argued that short cycles convert irreversible bets into reversible ones. But the vivid door metaphor and its explicit management instruction come from the 2015 letter, and this volume credits it there.

### 12.3 Why it works

<a id="law-p-11-why"></a>

Decision effort is a budget, and reversibility is the exchange rate. A reversible decision can be corrected by a future self with better information, so the cost of being wrong is bounded by the cost of walking back; deliberation beyond that bound is waste. An irreversible decision has unbounded downside, so deliberation, dissent, and approval are cheap relative to the tail risk.
The law also reshapes option design. When a plan faces a hard choice, it can often split it into a reversible experiment plus an irreversible commitment gated on evidence, converting one one-way door into a two-way door and a smaller one-way door. This is the mechanical core of the spike workflows (WF-P-09) and the reason feature flags and staged rollouts exist.
Finally, reversibility compounds culturally: teams that classify decisions move fast where safe and slow where structural, and the speed funds the care. Teams that treat everything as structural either slow down or, more often, drift into treating everything as casual, including the doors that are not.

The classification changes behavior most at the boundary cases, which is where plans spend most of their time. Most engineering decisions are not obviously either type; they are two-way at some cost, and the cost of the walk is the number that matters. A plan that records walk-back costs per decision converts a philosophy into arithmetic that review can check.
### 12.4 How to apply

<a id="law-p-11-apply"></a>

Respect the force by classifying and designing doors:

- In the plan's decision list, mark each decision as one-way or two-way, with the evidence that makes the classification true (cost to undo, blast radius, contract exposure).
- One-way doors get full treatment: options, quality attributes, dissent recorded, decision record, review date (see R-PLAN-53 through R-PLAN-60).
- Two-way doors get experiments: timebox, success measure, and a named walk-back condition; no committee for these.
- Convert where possible: feature flags, staged rollouts, parallel-run, and contract tests turn commitments into experiments.
- Beware false two-way doors: a change that is easy to undo in your code but observable to many dependents is one-way for them (LAW-P-04), and data migrations are one-way whenever the old shape is destroyed.

- Write the walk-back cost for each classified decision: who does what, for how long, and what the dependents must absorb.
- Prefer plans that sequence one-way doors late, after two-door experiments have narrowed the uncertainty that the one-way door would lock in.
### 12.5 Good example

<a id="law-p-11-good"></a>

A team debates two queue technologies for a new workload. The planner classifies: for this workload the queue is behind one internal consumer with a thin wrapper, so swapping is a two-way door costing about a week. They pick the simpler option, ship, and revisit in ninety days against measured lag. The reverse case appears in the same plan: choosing the database's primary key strategy is marked one-way (schema and dependents everywhere), so it gets an options document, a dissent round, and a decision record.

The ninety-day revisit date mattered: a two-way door that is never walked is still a one-way door by inertia, and the revisit turned "we can change later" into "we will check".
### 12.6 Anti-example

A four-person team spends six weeks in meetings choosing a linting configuration, with a written options matrix and sign-off from two directors. During the same period, they adopt a new customer-data retention policy, deleting old records after thirty days, in a single pull request with no record, no dissent round, and no legal review.
Both decisions were misclassified. The linting choice was a two-way door costing an afternoon to reverse; the retention policy is a one-way door (data destroyed does not return) that received two-way treatment. The plan had no reversibility classification, so effort flowed to whatever felt debatable that week, which is exactly the failure the law predicts.

The root cause was process absence, not ignorance: everyone on the team could have classified both decisions correctly in one minute. Classification only helps when the plan requires it, which is why it is a rule and not a habit.
### 12.7 Edge cases

<a id="law-p-11-edge"></a>

The force weakens or changes shape under these conditions:

- Reversibility is audience-relative: internal ease does not make a change reversible for external dependents, whose walk-back you do not control.
- Some two-way doors are expensive enough in aggregate that repeated reversals cost more than one-way deliberation; the classification should include the cost of the walk, not just its possibility.
- Reputational and legal reversibility differ from technical: a technically reversible public statement or price change may be effectively one-way in trust.
- Teams under regulatory scrutiny may be required to give even small decisions formal treatment; the law still applies to the unregulated remainder.

- Some one-way doors can be widened with preparation: data migrations become two-way with dual-writes and backfills; public API changes become two-way with versioned shims. Preparation is plan work, and it belongs on the estimate.
- Crisis mode inverts the law: when time collapses, the remaining decisions skew one-way, which is why prepared pre-ranked options (LAW-P-07) are an emergency resource.
### 12.8 Common mistakes

<a id="law-p-11-mistakes"></a>

- Applying one-way ceremony everywhere as teams grow, which is precisely the institutional failure Bezos warned about.
- The opposite error: treating data migrations, public contracts, and security postures as experiments because code is easy to revert.
- Confusing "we could revert" with "we would revert"; a reversal requiring a quarter of coordination is structurally one-way.
- Never writing down the classification, so each reviewer re-litigates it from scratch.

- Using the door metaphor to skip review on decisions whose walk-back cost was never written down; the metaphor requires the arithmetic.
- Treating reversibility as free so that walk-backs accumulate; each unclosed two-way door is drift the next plan inherits.
### 12.9 Related laws

<a id="law-p-11-related"></a>

- LAW-P-04 (Hyrum's Law): dependents make your reversible changes one-way for them. Settled in section 17.
- LAW-P-12 (Cheapest Experiment): the two-way door is the experiment's habitat.
- LAW-P-13 (Vertical Slice): slices are staged two-way doors for architecture itself.
- LAW-P-01 (Conway): team changes are frequently two-way doors that plans treat as one-way.

```text
Review block - Reversible-Decision Law
[ ] Every significant decision in the plan is marked one-way or two-way.
[ ] One-way doors have options, records, and review dates.
[ ] Two-way doors have timeboxes, success measures, walk-back conditions.
[ ] Flags, staging, and parallel-run are used to widen two-way doors.
[ ] Dependents' reversibility is checked, not just the team's own.
```
- LAW-P-15 (Smallest-Sufficient-Structure): reversible structures are cheaper to keep sufficient, because they can follow constraints instead of predicting them.
- LAW-P-14 (Estimation Uncertainty): early in the cone, prefer the option that keeps more doors open.

## 13. LAW-P-12 - The Cheapest-Experiment Law

<a id="law-p-12"></a>

Resolve each question with the cheapest experiment that can settle it, ordered by risk, not by convenience.

### 13.1 Statement

<a id="law-p-12-statement"></a>

For every open question in a plan, there exists a cheapest experiment that would settle it; the planner's job is to find that experiment and run it before committing resources that depend on the answer. Building a feature to learn what an interview, a prototype, or a log query could have told you is waste of the most expensive kind, because it is waste that looks like progress.
The law orders work by information value per unit cost: the plan's first actions should be the tests that most cheaply kill its largest assumptions.

The law's verb matters: settle, not explore. An experiment that informs without settling tends to repeat, and repeated cheap experiments can cost more than one decisive expensive one. Planning chooses the cheapest instrument that ends the question, which is sometimes not the cheapest instrument that exists.
### 13.2 Origin and attribution

<a id="law-p-12-origin"></a>
The law's lineage is the lean startup movement. Eric Ries stated the underlying economics in The Lean Startup (Crown Business, 2011), defining the minimum viable product as the smallest experiment that tests a leap-of-faith assumption, and arguing that startups (and, by extension, any team under uncertainty) should be built as portfolios of experiments rather than as plans executing a known playbook. Steve Blank's customer development methodology (The Four Steps to the Epiphany, 2005) supplied the earlier discipline of testing hypotheses about customers before building.
David J. Bland and Alexander Osterwalder's Testing Business Ideas (Wiley, 2019) systematized the cost dimension this volume emphasizes: a menu of experiments ordered by cost and evidence quality, from interviews and landing pages through concierge pilots to code. The explicit instruction "pick the cheapest experiment that can validate or invalidate the assumption" is their operational formulation.
This volume names the principle as a law of planning because its scope extends past products: architecture unknowns, migration unknowns, and integration unknowns all have cheapest experiments, and plans that skip them commit resources on faith. The attribution is therefore honest in parts: Ries and Blank for the experiment framing, Bland and Osterwalder for the cost-ordering discipline, and this volume for the extension to general planning.

### 13.3 Why it works

<a id="law-p-12-why"></a>

Information has a price curve. The same question can usually be answered by several means: a conversation, a fake-door test, a paper prototype, a spike, a pilot with one customer, or a full build. Each step up the curve multiplies cost, while the information gained often does not multiply at all. The law exploits this: settle the question at the lowest rung that produces a trustworthy answer.
Ordering by risk matters as much as ordering by cost. A cheap experiment on an irrelevant assumption proves nothing; the plan's largest uncertainties must be ranked first (see R-PLAN-45 and R-PLAN-46), and each gets its cheapest test. This converts planning from a document into a schedule of falsification.
The law also disciplines hope. Teams prefer the experiments they are already good at (engineers build, researchers interview); the law forces the match between question and instrument, which frequently means an engineer must call a customer and a researcher must read a stack trace.

The law also protects the plan's credibility. Assumptions that were tested, passed, and recorded are the plan's strongest asset in review, because they show where the plan touched reality; assumptions that were merely asserted are where reviewers correctly concentrate their doubt.
### 13.4 How to apply

<a id="law-p-12-apply"></a>

Respect the force by instrumenting the plan's uncertainties:

- List the plan's assumptions with the evidence that currently supports each; mark the load-bearing ones with no evidence as first-class risks.
- For each such assumption, brainstorm at least three experiments at different cost rungs, then choose the cheapest one that produces an answer you would actually trust.
- Timebox every experiment and define in advance what result would falsify the assumption (kill criteria, see WF-P-09); an experiment without a kill criterion is advocacy.
- Sequence experiments so that the results of cheap ones prune the expensive ones; never run a build-experiment while a cheaper instrument on the same question is pending.
- Record outcomes in the decision log, including dead ends; a falsified assumption that saves a quarter is a deliverable.

- For each experiment, write the question, the instrument, the cost, the kill criterion, and the decision each outcome triggers; one row per assumption is enough.
- Budget experiment capacity explicitly (a fraction of each cycle), so experiments do not compete with delivery for the same unclaimed slack.
### 13.5 Good example

<a id="law-p-12-good"></a>

A plan assumes customers want scheduled reports. Rather than building the scheduler, the team runs, in ascending order: an interview round (one week, five customers, three say scheduling is minor), then a fake-door test adding a "schedule" button that reports interest (two weeks, 4 percent of report users click, of whom none complete the follow-up). The assumption is falsified for the cost of one button and ten conversations, and the plan redirects a projected month of engineering into the export feature customers actually request in the interviews.

The redirect was possible because nothing expensive had been committed on the assumption; sequencing cheap tests first is what kept the plan liquid.
### 13.6 Anti-example

A team spends six weeks building an in-app chat feature on the assumption that users want it, citing "everyone asks eventually". The feature ships; usage is two sessions per week; the team discovers in the retrospective that a support-data query (available on day one) showed zero chat-shaped requests in two years of tickets, and that interviews had actually surfaced a desire for faster email replies.
The plan's only experiment was the build, and the build was chosen because it was the instrument the team could produce without leaving the office. The cheapest experiments were a database query and three phone calls. The law's violation was invisible because building is indistinguishable from progress in most reporting systems.

The retrospective also found the deeper cause: the plan listed no assumptions at all. A plan that cannot name its assumptions cannot run experiments on them, and the build becomes the only instrument the team owns.
### 13.7 Edge cases

<a id="law-p-12-edge"></a>

The force weakens or changes shape under these conditions:

- Some questions have no cheap instrument: "will the new architecture meet our latency target" may require the real thing; the law then demands the smallest real slice that can carry the measurement (LAW-P-13).
- Fake-door and concierge tests can themselves mislead (clicking a button costs nothing, so intent is weak); the plan must weigh evidence quality, which is why the law says "trustworthy", not merely "cheap".
- Fixed commitments (regulatory dates) bound the experiment budget; the law applies within the freedom that remains.
- Experiments on people (user research) have ethical costs that must be counted; cheapness never justifies treating users as unconsenting instruments.

- Some questions involve ethics or safety where the "cheap" instrument is unacceptable; the experiment menu must be filtered by consent and by blast radius before it is filtered by cost.
- When stakeholders have already committed publicly, experiments still run, but their role changes from choosing to confirming; a plan that hides this is dishonest.
### 13.8 Common mistakes

<a id="law-p-12-mistakes"></a>

- Running experiments that cannot fail: no kill criterion means the experiment collects opinions, not evidence.
- Choosing instruments by team comfort instead of by question fit.
- Testing the safe assumption because the scary one would "take too long to test", which inverts the risk ordering the law requires.
- Not recording falsified assumptions, so the organization re-tests the same beliefs every planning cycle.

- Running experiments whose outcome will be ignored; that is theater with a timebox.
- Testing the assumption in the most flattering context (friendly users, toy data) and reporting the result as general.
### 13.9 Related laws

<a id="law-p-12-related"></a>

- LAW-P-11 (Reversible-Decision): experiments are the two-way doors; commitments gated on them are the one-way doors.
- LAW-P-13 (Vertical Slice): when no cheap instrument exists, the smallest real slice is the experiment.
- LAW-P-06 (Planning Fallacy): assumptions left untested are where the missing months live.
- LAW-P-05 (Goodhart): experiment metrics need guards, or the experiment becomes advocacy.

```text
Review block - Cheapest-Experiment Law
[ ] Load-bearing assumptions are listed with current evidence.
[ ] Each unproven assumption has a cheapest trustworthy experiment.
[ ] Experiments are timeboxed with kill criteria written in advance.
[ ] Cheap experiments run before expensive ones on the same question.
[ ] Falsified assumptions are recorded in the decision log.
```
- LAW-P-11 (Reversible-Decision): experiments are how one-way doors get converted into sequences of two-way ones.
- LAW-P-08 (Chesterton's Fence): the experiment menu also applies to removals; test the fence's necessity before cutting it.

## 14. LAW-P-13 - The Vertical-Slice Law

<a id="law-p-13"></a>

Cut work into thin paths that cross the whole stack, so each slice runs, demonstrates, and verifies end to end.

### 14.1 Statement

<a id="law-p-13-statement"></a>

Work should be sliced by user-visible outcome, not by technical layer. A slice is a thin vertical path: a little of the interface, a little of the logic, a little of the data store, enough to make one scenario real from end to end. Horizontal layers ("do all the backend first") delay integration to the end, where it is most expensive and least instructive.
As a planning law, vertical slicing is how Gall's Law and the cheapest-experiment law get implemented: the slice is the smallest working system (LAW-P-02) and the smallest honest experiment (LAW-P-12).

The law's unit of progress is the demonstrated scenario, and its unit of planning is the slice. Plans written in slices read differently from plans written in layers: they name outcomes, they end in verification, and they can be reordered as evidence arrives, which is why they are the natural container for every other law in this volume.
### 14.2 Origin and attribution

<a id="law-p-13-origin"></a>
No single originator exists, and this volume says so plainly. The closest canonical ancestor is the "walking skeleton", a term credited to Alistair Cockburn in the late 1990s and elaborated in his Crystal method writings and book Crystal Clear (Addison-Wesley, 2004): a tiny end-to-end implementation of the system that walks through all the main components, used to expose real risks and to give the project a working spine early.
Jeff Patton's User Story Mapping (O'Reilly, 2014) popularized slicing by narrative outcome and gave teams a practical workshop method for cutting thin, complete stories. The Extreme Programming tradition contributed the practice of thin, demonstrable increments, and Mary and Tom Poppendieck's lean software writings framed the same idea as delaying commitment and optimizing flow of value.
The honest summary: the law is a synthesis of converging practice, formalized by Cockburn's walking skeleton and Patton's story mapping. Because it has no single author, the correct citation is to the practice literature, not to a hero, which is itself a useful demonstration of how planning knowledge actually forms.

### 14.3 Why it works

<a id="law-p-13-why"></a>

Integration is where plans die. Interfaces disagree, assumptions collide, and the work of making layers agree is systematically underestimated (LAW-P-06). Horizontal slicing defers exactly that work to the end, when the layers are biggest and the schedule is gone; vertical slicing performs it continuously, in small amounts, while correction is cheap.
Slices also force decisions into the open. A walking skeleton through every layer cannot be built without discovering the missing contracts, the unowned components, and the unverifiable requirements, in week one rather than month six. This is why the first slice is a planning instrument as much as a delivery one.
Finally, slices make verification honest. A horizontal layer has no user-visible truth to verify against; a vertical slice ends in an observable outcome, which is what R-PLAN-37 and R-PLAN-38 demand. Progress becomes countable in demonstrated scenarios, not in completed layers.

Slices also discipline estimation. A slice's estimate must cover its whole traversal, so the integration cost that horizontal plans hide is priced into every slice; the sum of slice estimates is therefore honest in a way that layer sums are not (LAW-P-06 describes what the missing integration cost does to schedules).
### 14.4 How to apply

<a id="law-p-13-apply"></a>

Respect the force by slicing outcomes, not architecture:

- Name each slice by the scenario it makes true: "a returning customer can see their last order" is a slice; "build the orders tables" is a layer.
- Make the first slice a walking skeleton: thinnest possible path through interface, logic, and storage, deployed, with verification, however trivial the feature.
- Order slices by risk retirement: the slice that answers the scariest unknown goes first (see R-PLAN-30).
- Keep slices demonstrable: each ends in something a reviewer can run or observe, which enforces the verification rules.
- When a slice refuses to stay thin, that is information: the design carries a hidden dependency or an unowned decision; surface it rather than forcing the cut.

- Keep a slice board visible with each slice's verification command; a slice without a runnable proof is a wish with a ticket number.
- Let slices cut across teams only with explicit contracts; a slice that silently crosses an organizational boundary is a Conway problem wearing an agile costume.
### 14.5 Good example

<a id="law-p-13-good"></a>

A search feature is sliced by scenario: (1) a user can search titles and see results, using a naive query and a seeded dataset, deployed behind a flag; (2) results respect visibility permissions; (3) results are ranked by relevance; (4) the dataset moves to nightly indexing; (5) suggestions appear. Each slice touches UI, service, and store, each has a command that proves it, and each is demoed at the week's review.
Slice 1 exposes in three days that the permissions service cannot answer "which categories can this user see" in bulk, a discovery that reshapes slice 2 and prevents a redesign after slice 4, where it would have surfaced anyway with three layers of code built on the wrong assumption.

The bulk-permissions discovery also changed the estimate conversation: slice 2's estimate was revised from data, not from negotiation, which is what slices do to estimation arguments.
### 14.6 Anti-example

A dashboard feature is planned in three phases: "database and models" (four weeks), "API layer" (four weeks), "frontend" (four weeks). Phase one completes on time; phase two slips two weeks because the API shapes disagree with the still-changing model; the frontend phase then discovers that the API paginates differently than the designs assume and that permissions need a call the API does not expose.
Integration, scheduled as the last week of a twelve-week plan, takes five. The demo at week twelve shows a read-only skeleton; the feature ships six weeks late. Every one of the discovered disagreements would have cost an hour to fix in a walking skeleton at week one.

The plan was not lazy; it was conventional. Phase-based plans are the default in most organizations, and the vertical-slice law exists precisely because the default fails in predictable ways that phases make invisible until the end.
### 14.7 Edge cases

<a id="law-p-13-edge"></a>

The force weakens or changes shape under these conditions:

- Some infrastructure (a storage engine choice, a crypto library) genuinely must precede many slices; the plan should keep such foundations to the minimum width the first skeleton needs, not build them "completely" up front.
- Regulated systems may require proving a layer (audit logging) across all features early; the slice law then operates within that constraint, slicing outcomes on top of the mandated base.
- Data migrations (WF-P-04) slice by transformation step rather than by user scenario, but each step still verifies end to end against real-shaped data.
- Very large teams can work horizontally on genuinely independent layers only when a walking skeleton has already stabilized the contracts between them.

- Hardware-adjacent work (firmware, devices) may force long vertical loops; the slice law then governs the simulation and bench-test layers, which is where "end to end" lives for that domain.
- Pure data work (migrations) slices by transformation step; each step still runs end to end against production-shaped data, which preserves the law's verification core.
### 14.8 Common mistakes

<a id="law-p-13-mistakes"></a>

- Calling a layer a slice because it is small ("a thin service layer slice"); thinness without vertical traversal is not a slice.
- Making the first slice so fat it becomes a phase in disguise, reintegrating all the risks the skeleton exists to expose.
- Slicing by feature flag alone: a flag hiding a horizontal layer is still horizontal.
- Ordering slices by convenience instead of by risk, so the scary unknowns are discovered after the safe work has spent the schedule.

- Slicing by ticket count: twelve small vertical tickets is slicing; twelve tickets that share one integration at the end is a phase with extra steps.
- Letting the first slice grow into an architecture exercise; the walking skeleton's job is traversal, not completeness.
### 14.9 Related laws

<a id="law-p-13-related"></a>

- LAW-P-02 (Gall's Law): the walking skeleton is Gall's law made operational.
- LAW-P-12 (Cheapest Experiment): slices are the experiments of last resort when no cheaper instrument exists.
- LAW-P-09 (Second-System Effect): parity slices gate rewrites against overreach.
- LAW-P-14 (Estimation Uncertainty): each slice shrinks the cone by producing actuals.

```text
Review block - Vertical-Slice Law
[ ] Slices are named by scenarios they make true, not by layers.
[ ] The first slice is a deployed walking skeleton with verification.
[ ] Slices are ordered by risk retirement.
[ ] Every slice ends in something observable and demoable.
[ ] Slices that refuse to stay thin trigger design review, not force.
```
- LAW-P-03 (Brooks's Law): slices are the partitionable work that rescue staffing needs and rarely finds.
- LAW-P-10 (YAGNI): the skeleton says no to everything except traversal, which is YAGNI with a shape.

## 15. LAW-P-14 - The Estimation-Uncertainty Law

<a id="law-p-14"></a>

Estimate uncertainty shrinks as the work is done; at the start it is widest, and no technique collapses it early.

### 15.1 Statement

<a id="law-p-14-statement"></a>

At project initiation, honest estimates carry wide ranges (the same work may cost four times as much or one quarter as much as first guessed); as requirements clarify and slices complete, the range narrows toward the actual. The shape is a cone: wide at the beginning, narrowing with work and decisions, never starting narrow.
For planning this means precision requested before work begins is fiction, and the plan should schedule the events that narrow the cone (spikes, decisions, first slices) rather than pretend the cone away.

The cone's practical content is scheduling: it tells the plan when precision claims are meaningful. A commitment made at the cone's mouth is a probability dressed as a date, while the same commitment made after two narrowing events is a forecast with evidence behind it. The plan's job is to place commitments after the narrowing that makes them honest.
### 15.2 Origin and attribution

<a id="law-p-14-origin"></a>
The quantitative grounding comes from Barry Boehm's Software Engineering Economics (Prentice-Hall, 1981), which presented empirical ranges for estimate uncertainty at different project phases: roughly 4x to 0.25x at the concept stage, narrowing as requirements, design, and code progress. Boehm's data came from large-scale software cost studies (the COCOMO work), and the ranges have been reproduced in various forms since.
The term "cone of uncertainty" was coined by Steve McConnell, who analyzed and popularized the concept in "Schedule estimation and uncertainty surrounding the cone of uncertainty" (DAM, 2006) and in the book Software Estimation: Demystifying the Black Art (Microsoft Press, 2006). McConnell's refinement matters for planning: the cone narrows through decisions and risk reduction, not through the passage of time; a project that avoids deciding keeps a wide cone regardless of calendar.
Later empirical work (for example, by Bent Flyvbjerg on megaprojects and by Magne Jorgensen and Steffen Opdahl on estimation accuracy) has confirmed the wide-early pattern while cautioning that Boehm's exact multipliers vary by domain and process. This volume therefore states the shape as a law and the multipliers as domain-dependent defaults.

### 15.3 Why it works

<a id="law-p-14-why"></a>

An estimate is a function of what is known. At initiation, requirements are interpreted rather than observed, the design is hypothetical, and the team's interaction with the real system is zero; the honest range must span all of that. Each clarification, each decision made and tested, and each slice completed replaces a hypothesis with an actual, removing variance from the estimate.
The cone does not narrow on its own. Meetings do not narrow it; documents do not narrow it; only decisions and verified work do. This explains the common failure of "planning to precision": a team holds three refinement sessions and reports a point estimate, mistaking consensus for information (LAW-P-05 and LAW-P-06 describe the resulting errors).
The law also explains why early scope changes are cheap and late ones are expensive: early in the cone, the same decision has unspent leverage. Plans should therefore front-load decisions that are load-bearing and defer detail that the cone will anyway reshape.

The law also reframes what "planning" means at each phase: early planning is about deciding what would narrow the cone (which decisions, which spikes, which slices), and later planning is about sequencing the now-narrow work. Plans that do phase-one work with phase-four precision tools (Gantt charts, task-level estimates) produce the worst of both: false precision and ignored narrowing.
### 15.4 How to apply

<a id="law-p-14-apply"></a>

Respect the force by estimating ranges and scheduling narrowing events:

- Publish estimates as ranges with confidence, sized from the cone's phase, and show which events (spike, contract freeze, first slice) will narrow them.
- Schedule spikes and walking-skeleton slices early; they are the cone's narrowers, not delays.
- Do not commit external dates before the cone has narrowed past the point where the commitment's variance is acceptable; state this openly to stakeholders.
- Re-baseline estimates at fixed checkpoints from actuals (see WF-P-09), not by arguing about the original number.
- Track estimate-versus-actual per slice to calibrate the team's own cone, which is usually wider than Boehm's tables for small teams and narrower for experienced ones on familiar work.

- Label every estimate in a plan with its cone position; an unlabeled number will be read as more certain than its author intends.
- When stakeholders need a single date, give the window's left edge and the scope that protects it; that combination is honest in a way the right edge is not.
### 15.5 Good example

<a id="law-p-14-good"></a>

A plan for a new reporting module states: "range at current phase: 8 to 16 weeks (cone position: post-initiation); narrowed to 6 to 9 weeks expected after slice 1 and the storage decision, scheduled for week 3." The stakeholder commits to a release window based on the range, not a point. Week 3 lands both narrowing events; the estimate is re-baselined to 8 weeks with the rationale recorded. The release ships in week 9 after one pre-ranked scope cut, which the range and the checkpoint made ordinary instead of catastrophic.

The plan's credibility came from publishing the narrowing mechanics in advance: stakeholders saw not just the range but the events that would shrink it, which turned patience into a scheduled outcome rather than a favor.
### 15.6 Anti-example

A team is asked in January "how long for the new importer?" and answers "three weeks" to end the meeting. The number is recorded, becomes a commitment (LAW-P-05), and is defended in every status update while the actual work reveals a third-party format bug, a character-encoding surprise, and a permissions gap. The delivery lands in June.
Nobody lied at any step: the January answer was simply a point estimate taken from the widest part of the cone and then treated as knowledge. The plan had no ranges, no narrowing events, and no checkpoints, so the only place the truth could surface was the deadline itself.

The June delivery also damaged the team's estimation reputation, which is the cone's second-order cost: one dishonest point estimate taxes every future estimate the team makes.
### 15.7 Edge cases

<a id="law-p-14-edge"></a>

The force weakens or changes shape under these conditions:

- Repeated, mechanized work (the fifth similar migration) starts with a narrow cone because the reference class is dense; the law still holds, but the multipliers shrink.
- Fixed external dates do not narrow the cone; they force scope decisions, and the plan must pre-rank cuts to stay honest (LAW-P-07).
- Some uncertainty is irreducible until contact with reality (a partner's actual API behavior); the plan should name such items as "resolved by slice N" rather than estimating them precisely.
- Very small slices collapse the cone quickly, which is another argument for vertical slicing (LAW-P-13) over phase-based work.

- Discovery-heavy products may live permanently in the cone's wide half; the honest plan then manages a portfolio of narrow experiments (LAW-P-12) rather than pretending to a spine of dates.
- Vendor-delivered work has its own cone the team does not control; the plan should track the vendor's narrowing events, not assume their point estimates.
### 15.8 Common mistakes

<a id="law-p-14-mistakes"></a>

- Demanding point estimates at initiation and treating the answer as a fact rather than a probability.
- Believing the cone narrows with elapsed time; it narrows with decisions and verified work only.
- Using the cone as an excuse to avoid estimating; the honest range is the estimate, and refusing ranges just hides uncertainty in the schedule.
- Ignoring per-team calibration history, which is the cheapest available data about the cone's local shape.

- Treating the cone as fatalism; it is a schedule for honesty, and teams that use it commit earlier, not later, because their commitments hold.
- Allowing estimates to be revised without rationale; re-baselines record what narrowed them, or they are just moved goalposts.
### 15.9 Related laws

<a id="law-p-14-related"></a>

- LAW-P-06 (Planning Fallacy): the point estimate at the cone's mouth is the fallacy's favorite vehicle.
- LAW-P-07 (Hofstadter's Law): recursion forbids precision fixes; only narrowing events work.
- LAW-P-13 (Vertical Slice): slices are the primary cone-narrowing instrument.
- LAW-P-05 (Goodhart): ranges, once targets, stop being information.

```text
Review block - Estimation-Uncertainty Law
[ ] Estimates are ranges with stated confidence and phase.
[ ] The plan names the events that will narrow each range.
[ ] No external commitment is made from a cone-mouth point estimate.
[ ] Checkpoints re-baseline from actuals, with rationale recorded.
[ ] Per-team estimate-versus-actual history is maintained.
```
- LAW-P-02 (Gall's Law): the working core is the first real narrowing event, which is why it belongs early in every plan.
- LAW-P-15 (Smallest-Sufficient-Structure): smaller structures have narrower cones at every phase, all else equal.

## 16. LAW-P-15 - The Smallest-Sufficient-Structure Law

<a id="law-p-15"></a>

Use the smallest structure that satisfies the current constraints and the next change; grow it only when the constraint arrives.

### 16.1 Statement

<a id="law-p-15-statement"></a>

The right structure for a plan or system is the smallest one that satisfies today's verified constraints plus the next one or two changes on the roadmap, and no larger. Structure beyond sufficiency is not savings; it is standing debt with a polite name.
The law is the growth discipline that completes Gall's Law (which says how systems grow) with a stopping rule (when to stop growing), and it is the design-time practice of YAGNI (which governs scope rather than shape).

The law is a stopping rule, and stopping rules are rare in engineering culture, which rewards addition. Every review question in planning is implicitly "what should we add?"; this law adds its pair, "what has earned its place?", and requires the second question at every checkpoint where the first is asked.
### 16.2 Origin and attribution

<a id="law-p-15-origin"></a>
This law is honestly labeled a synthesized principle: no single author articulated it in this form, and inventing an originator would be the kind of misattribution section 1.2 forbids. Its components have clear lineages.
Christopher Alexander, in Notes on the Synthesis of Form (Harvard University Press, 1964), argued that good form is achieved by resolving the actual forces of a context rather than by imposing a preferred diagram; fit precedes shape. Fred Brooks, in "No Silver Bullet" (IFIP 1986, reprinted in Computer 1987 and in the 1995 anniversary edition of The Mythical Man-Month), urged developers to "grow, don't build, software" and to design for change rather than for imagined futures. Alistair Cockburn's walking-skeleton work, and the lean literature's minimal-viable framing, supply the operational techniques.
The naming "smallest sufficient structure" appears in this skill family's standards ("smallest structure that makes the next change affordable"); the law here formalizes that standard with its sources and its stopping rule. The honest citation is therefore: Alexander 1964 for fit, Brooks 1986 for growth over construction, and the collection of practice sources above for the operational form.

### 16.3 Why it works

<a id="law-p-15-why"></a>

Structure has carrying costs that scale with its size: comprehension, testing, migration, on-call surface, and the coordination burden Conway's Law (LAW-P-01) will mirror. Every structural element must pay rent, and rent is paid in the team's scarcest currency, attention.
Sufficiency is defined by constraints, not by taste. The law asks two questions: what constraints are verified today (load, team size, failure modes actually observed), and what change is next on the roadmap? Structure that answers both is sufficient; structure that answers futures beyond that is speculation (LAW-P-10) wearing architectural clothes.
The stopping rule matters as much as the start. Teams that internalize "start small" often forget to stop growing, and the second-system effect (LAW-P-09) is the overshoot pattern. The law's discipline is bidirectional: no structure before the constraint, no permanence after the constraint dies.

Sufficiency also has a social dimension: structures outlive the constraints that justified them because nobody wants to be the person who deleted the safeguard. The law therefore pairs structure with its justification in the decision record, so that when the justification dies, the structure's removal is mechanical rather than personal.
### 16.4 How to apply

<a id="law-p-15-apply"></a>

Respect the force by making structure pay rent:

- List verified constraints and the next one or two roadmap changes; design the smallest structure that covers them, and write down why each structural element earned its place.
- For every proposed layer, abstraction, service, or process step, name the constraint it satisfies; "good practice" is not a constraint.
- Schedule structure reviews at decision checkpoints: when the constraint list changes, the structure list must be re-justified or reduced.
- Prefer configurable simplicity over built-in generality: a parameter you can turn is smaller than a subsystem you must feed.
- When retiring a constraint, retire its structure in the same plan item, so sufficiency stays true as the system evolves.

- Write the constraint-to-structure mapping as a table and store it with the architecture decision record; the table is the audit tool for sufficiency reviews.
- When a proposed structure serves a constraint that is only feared, ask for the experiment (LAW-P-12) that would verify the fear before building for it.
### 16.5 Good example

<a id="law-p-15-good"></a>

A two-service product reaches fifty thousand users. The load is verified at two hundred requests per second, the roadmap's next change is a billing feature, and the team is six people. The plan adds a read replica (a verified constraint: read latency at peak) and a single queue for billing events (the next change), and declines the service mesh, the feature-flag platform, and the third service, each of which is recorded in the decision log with the constraint that would trigger it. Eighteen months later, at four hundred requests per second and a twelve-person team, two of those triggers fire and the mesh and flags arrive as planned additions, not as retrofitted debt.

The recorded triggers turned future growth into administration: when a constraint arrived, the addition was already designed, priced, and agreed, which is the difference between planned growth and panic.
### 16.6 Anti-example

A startup with three engineers and one hundred daily users builds a full microservice platform: eight services, a message bus, a service mesh, three databases, and a dedicated deployment pipeline for each service. Six months later, the product has pivoted twice; the platform survived both pivots unchanged, which is the tell: the structure was not being shaped by constraints.
The team now spends most of each week operating the platform rather than changing the product, and the pivot the company actually needed is slowed by a structure that answers constraints the company never verified. The plan never asked what each element was for; it asked what a big company would have.

The platform's survival across pivots is the diagnostic worth remembering: structure that is indifferent to the product's direction was never shaped by the product's constraints.
### 16.7 Edge cases

<a id="law-p-15-edge"></a>

The force weakens or changes shape under these conditions:

- Non-functional constraints that are cheap to buy early and expensive to retrofit (encryption at rest, timezone handling, permission hooks) count as verified constraints the moment the roadmap implies them; buying them early is sufficiency, not overshoot.
- Teams in regulated environments carry constraint sets (auditability, review gates) that others would call overhead; for them the structure is sufficient, not excessive.
- Platform and infrastructure teams serve many unknown future consumers, so their sufficiency calculations must include a wider roadmap window than feature teams'.
- A structure built by one team and consumed by many grows a commons problem: the consumer pressure inflates structure beyond what any single team would verify. Decision records are the brake.

- Structure that enables deletion (good flags, good tests, modular boundaries) is itself sufficient structure; some overhead exists to keep other overhead cheap to remove.
- Merged organizations inherit overlapping structures that each satisfied real constraints; the merge plan must re-justify structures jointly, not pick a winner by politics.
### 16.8 Common mistakes

<a id="law-p-15-mistakes"></a>

- Equating "smallest" with "weakest": the structure must satisfy verified constraints fully; undershooting is a different failure.
- Designing for the company you hope to become; hope is not a constraint (LAW-P-10).
- Reviewing structure only at inception; sufficiency decays as constraints move, so reviews must be scheduled.
- Confusing the law with Gall's Law: Gall says grow from working cores; this law says grow to verified constraints and stop there.

- Designing for the company you hope to become; hope is not a constraint (LAW-P-10), and the design that satisfies it will be paid for by the company you actually are.
- Reviewing structure only at inception; sufficiency decays as constraints move, so reviews must be scheduled.
### 16.9 Related laws

<a id="law-p-15-related"></a>

- LAW-P-02 (Gall's Law): the growth mechanism this law bounds.
- LAW-P-10 (YAGNI): the scope discipline this law's shape discipline complements.
- LAW-P-09 (Second-System Effect): the overshoot pattern this law's stopping rule prevents.
- LAW-P-01 (Conway): the org structure is itself subject to this law.
- The Conway-versus-structure tension is settled in section 17.

```text
Review block - Smallest-Sufficient-Structure Law
[ ] Verified constraints and the next roadmap changes are listed.
[ ] Every structural element names the constraint it satisfies.
[ ] Structure reviews are scheduled at decision checkpoints.
[ ] Retired constraints retire their structure in the same plan item.
[ ] "Good practice" alone is not accepted as a justification.
```
- LAW-P-08 (Chesterton's Fence): removal requires understanding; the constraint-to-structure table is the understanding.
- LAW-P-12 (Cheapest-Experiment): feared constraints are hypotheses until tested.

## 17. Where the laws conflict

<a id="where-the-laws-conflict"></a>

Laws are forces, not allies. A plan applies several at once, and they pull in different directions. This section names the recurring collisions and gives a default settlement for each, so that two planners facing the same tension produce similar answers instead of personal philosophies. A settlement here can be overridden by context; the override must be written in the decision record with the reason.

### 17.1 Conway's Law versus the Smallest-Sufficient-Structure Law

<a id="conflict-conway-structure"></a>

Conway's Law says the architecture will mirror the organization; the structure law says build the smallest structure that verified constraints require. The collision: restructuring the organization to match a smaller architecture is itself a large structure change.
Settlement: the organization is subject to the structure law too. Make the smallest team change that expresses the target architecture (often one ownership move, not a re-org), then let the system mirror the smaller structure. Escalate to a full reorganization only when the mirror has failed after one bounded change.

### 17.2 Gall's Law versus the Second-System Effect

<a id="conflict-gall-second-system"></a>

Gall's Law says grow from working cores; the second-system effect warns that the second growth step overshoots. The collision is timing: Gall licenses growth, and the effect predicts the growth's failure mode.
Settlement: apply the second-system defenses at every growth step past the first, not just the second: parity gates, omission owners, and must-not-change lists. Gall sets the direction; the effect sets the brakes.

### 17.3 YAGNI versus Chesterton's Fence

<a id="conflict-yagni-fence"></a>

YAGNI says remove what has no current need; the fence says investigate before removing. The collision is the dead-looking structure: YAGNI wants it gone, the fence wants its story first.
Settlement: the fence wins on anything load-bearing or with history (production code, config, process), and YAGNI wins on anything the team created itself for speculative reasons that never fired. Investigation has a budget; when archaeology is exhausted without results, the fence may come down behind a flag with monitoring, which satisfies both laws.

### 17.4 The Planning Fallacy versus Hofstadter's Law

<a id="conflict-fallacy-hofstadter"></a>

The planning fallacy promises that reference classes fix optimism; Hofstadter's Law says any correction recurses. The collision: why build elaborate correction models at all?
Settlement: never correct with arithmetic (multipliers, padding), always correct with structure (reference classes, checkpoints, pre-ranked scope cuts). The fallacy names the bias; Hofstadter forbids the misleading fix and endorses the structural one. A plan that does both is internally consistent.

### 17.5 Goodhart's Law versus verification-driven work

### 17.5 Goodhart's Law versus verification-driven work

<a id="conflict-goodhart-verification"></a>

The rule catalog demands verification for every slice (R-PLAN-37 onward); Goodhart's Law warns that measured things get gamed. The collision: does an observable-done discipline create gaming targets?
Settlement: verification is defined as observable behavior of the product (a scenario that runs), not as a count of anything (tests written, tickets closed). Behavior-verifications are expensive to fake and cheap to demo, which keeps them on the honest side of Goodhart. Counts may steer internally but never gate done.

### 17.6 Brooks's Law versus deadlines

<a id="conflict-brooks-deadline"></a>

Brooks's Law forbids the staffing surge; deadlines sometimes genuinely require more capacity. The collision: what is left besides scope cuts?
Settlement: capacity arrives before lateness (early hires onto contract-stable parallel work) or it arrives as non-people capacity: tooling, automation, environment parallelism, and scope. If the deadline cannot move and capacity cannot arrive, the plan pre-ranks scope cuts and states them to stakeholders in advance (LAW-P-07), rather than discovering them in the final week.

### 17.7 Hyrum's Law versus the Reversible-Decision Law

<a id="conflict-hyrum-reversible"></a>

Hyrum's Law says dependents observe everything; the reversible-decision law says move fast on two-way doors. The collision: an "easy to revert" internal change can be one-way for the population that observes it.
Settlement: reversibility is judged per audience. A change is two-way only if the team can walk it back AND dependents can absorb the reversal. Public surfaces, shared libraries, and logged formats default to one-way treatment; internal experiments behind flags and within bounded consumers keep two-way speed. Where Hyrum pressure is suspected, pinned behavior tests convert the ambiguity into a visible decision.

### 17.8 The Cheapest-Experiment Law versus the Vertical-Slice Law

<a id="conflict-experiment-slice"></a>

The experiment law prefers the cheapest instrument; the slice law builds real thin paths. The collision: when is a slice justified over a cheaper test?
Settlement: exhaust cheaper instruments first (interviews, logs, fake doors, spikes); when the question only reality can answer survives ("does the architecture hold the load", "does the integration feel right"), the walking skeleton is the cheapest instrument that remains, and the slice law governs its shape. The two laws are sequential, not competing.

### 17.9 The Estimation-Uncertainty Law versus commitments

<a id="conflict-estimation-commitment"></a>

The cone says early precision is fiction; businesses need dates. The collision: the honest range embarrasses the roadmap.
Settlement: commit to windows with confidence levels and pre-ranked scope, and schedule the narrowing events publicly. The commitment's honesty is itself the deliverable: a range that holds beats a point estimate that fails, every quarter, in every status report.

### 17.10 Conflicts table

<a id="conflicts-table"></a>

```text
+------------------------------------+----------------------------------+
| Collision                          | Default settlement               |
+------------------------------------+----------------------------------+
| Conway vs smallest structure       | Smallest team change first       |
| Gall vs second-system              | Second-system brakes each growth |
| YAGNI vs Chesterton's fence        | Fence wins on history, YAGNI on  |
|                                    | own speculation; flag removes    |
| Planning fallacy vs Hofstadter     | Structure, not arithmetic        |
| Goodhart vs verification           | Verify behavior, never counts    |
| Brooks vs deadlines                | Scope and capacity, not surges   |
| Hyrum vs reversibility             | Reversibility judged per         |
|                                    | audience                         |
| Experiment vs vertical slice       | Cheapest instrument first; slice |
|                                    | when only reality answers        |
| Estimation cone vs commitments     | Windows + confidence + pre-ranked|
|                                    | scope cuts                       |
+------------------------------------+----------------------------------+
```

## 18. Quick reference and closing

<a id="quick-reference"></a>

The table below compresses each law to its one-line form and its origin. It is a recall aid, not a substitute for the entries: every law here has edge cases and a conflict settlement that the one-line form cannot carry.

### 18.1 One-line reference table

<a id="one-line-reference"></a>

```text
+----------+--------------------------------------------+---------------------+
| ID       | One-line form                              | Origin              |
+----------+--------------------------------------------+---------------------+
| LAW-P-01 | Design mirrors communication structure     | Conway 1967/1968    |
| LAW-P-02 | Working complex grows from working simple  | Gall 1975           |
| LAW-P-03 | Adding people to a late project makes it   | Brooks 1975         |
|          | later                                      |                     |
| LAW-P-04 | All observable behavior becomes depended   | Wright 2012         |
|          | upon                                       |                     |
| LAW-P-05 | A measure made a target stops measuring    | Goodhart 1975;      |
|          |                                            | Strathern 1997      |
| LAW-P-06 | Optimism is structural; use outside views  | Kahneman & Tversky  |
|          |                                            | 1979; Buehler 1994  |
| LAW-P-07 | It takes longer, even accounting for that  | Hofstadter 1979     |
| LAW-P-08 | No removal before understanding            | Chesterton 1929     |
| LAW-P-09 | The second system overreaches              | Brooks 1975         |
| LAW-P-10 | Build on need, not foresight               | XP / Jeffries       |
|          |                                            | 1997-2000           |
| LAW-P-11 | Two-way doors: move; one-way doors: care   | Bezos 2015/2016     |
| LAW-P-12 | Cheapest experiment that settles it first  | Ries 2011; Bland &  |
|          |                                            | Osterwalder 2019    |
| LAW-P-13 | Slice outcomes across the stack, not       | Cockburn; Patton    |
|          | layers                                     |                     |
| LAW-P-14 | Uncertainty narrows only with decisions    | Boehm 1981;         |
|          | and work                                   | McConnell 2006      |
| LAW-P-15 | Smallest structure the verified            | Synthesis: Alexander|
|          | constraints require                        | 1964; Brooks 1986   |
+----------+--------------------------------------------+---------------------+
```

### 18.2 Reading paths

<a id="reading-paths"></a>

For the planner writing a new plan: read LAW-P-06, LAW-P-14, and LAW-P-12 first (they govern what a plan can honestly claim), then LAW-P-13 and LAW-P-15 (they govern shape), then scan the rest. Use `workflows/planning-workflows.md` for the procedure and `rules/planning-rule-catalog.md` for the checklist.
For the reviewer of someone else's plan: read section 17 first (conflicts), then the review blocks of the laws the plan cites, then verify the plan against the rule catalog's verification methods. Reviewer discipline: argue from laws, decide by rules, record through workflows.
For the lead building team practice: read LAW-P-01, LAW-P-03, LAW-P-05, and LAW-P-11 first; they govern how planning itself behaves at scale. Then adapt the rule catalog's severity legend to the team's own standards rather than adopting it wholesale.

### 18.3 Closing note

<a id="closing-note"></a>

These laws describe forces, and forces do not negotiate; plans do. A good plan is not one that avoids every failure mode in this volume, because avoiding all of them at once is not possible. A good plan is one that states which forces it is riding, which it is bracing against, and where the evidence will come from that shows whether it guessed right.
When a plan in review cites a law here, make the citation carry its weight: name the edge case the plan considered and the conflict settlement it chose. That habit turns a shelf of aphorisms into a working planning practice, which is the only thing this volume is for.
## 19. Appendix A - Traceability from laws to rules to workflows

<a id="appendix-a-traceability"></a>

This appendix is the wiring diagram of the skill. It lists, for each law in this volume, the rules in `rules/planning-rule-catalog.md` that enforce the law and the workflows in `workflows/planning-workflows.md` that exercise the law under real time pressure. The matrix exists because the three layers of a planning library drift apart quietly: a rule gets edited without revisiting the law it enforces, a workflow gains a step that traces to no force at all, and within a year the library teaches three mutually inconsistent methods. When any file in this skill changes, this matrix is the first place to check for collateral damage.

Read the matrix in one direction to audit a plan and in the other to debug an argument. Auditing a plan: pick the rules the plan claims to satisfy, confirm each rule traces to a law, and confirm a workflow schedules that rule at a specific step with a verification method. Debugging an argument: when a reviewer and an author disagree about a rule, find the law beneath each cited rule; if the two laws are in conflict, the dispute belongs in section 17, which already holds the default settlement, not in a debate about wording.

### 19.1 The traceability matrix

<a id="traceability-matrix"></a>

```text
+----------+----------------------------------------------+--------------------------------+
| Law      | Enforced by rules                            | Exercised by workflows         |
+----------+----------------------------------------------+--------------------------------+
| LAW-P-01 | R-PLAN-22, R-PLAN-23, R-PLAN-24              | WF-P-02, WF-P-07               |
| LAW-P-02 | R-PLAN-17, R-PLAN-20, R-PLAN-26              | WF-P-02, WF-P-09               |
| LAW-P-03 | R-PLAN-28, R-PLAN-32, R-PLAN-50              | WF-P-02, WF-P-08               |
| LAW-P-04 | R-PLAN-21, R-PLAN-33, R-PLAN-42              | WF-P-05, WF-P-06               |
| LAW-P-05 | R-PLAN-38, R-PLAN-40, R-PLAN-44              | WF-P-01, WF-P-03               |
| LAW-P-06 | R-PLAN-01, R-PLAN-46, R-PLAN-50              | WF-P-01, WF-P-02, WF-P-09      |
| LAW-P-07 | R-PLAN-47, R-PLAN-50, R-PLAN-51              | WF-P-09                        |
| LAW-P-08 | R-PLAN-09, R-PLAN-13, R-PLAN-14              | WF-P-03, WF-P-04               |
| LAW-P-09 | R-PLAN-17, R-PLAN-19, R-PLAN-20              | WF-P-02, WF-P-07               |
| LAW-P-10 | R-PLAN-03, R-PLAN-20, R-PLAN-26              | WF-P-02, WF-P-08               |
| LAW-P-11 | R-PLAN-25, R-PLAN-26, R-PLAN-49, R-PLAN-57   | WF-P-04, WF-P-07, WF-P-09      |
| LAW-P-12 | R-PLAN-06, R-PLAN-46, R-PLAN-47              | WF-P-01, WF-P-09               |
| LAW-P-13 | R-PLAN-27, R-PLAN-29, R-PLAN-31, R-PLAN-35   | WF-P-03, WF-P-08               |
| LAW-P-14 | R-PLAN-40, R-PLAN-43, R-PLAN-50              | WF-P-02, WF-P-09               |
| LAW-P-15 | R-PLAN-18, R-PLAN-20, R-PLAN-31              | WF-P-02, WF-P-06               |
+----------+----------------------------------------------+--------------------------------+
```

### 19.2 Reading notes for the matrix

<a id="traceability-notes"></a>

Three reading notes keep the matrix honest. First, enforcement is not one-to-one. R-PLAN-20, choose the smallest structure that satisfies the ranked attributes, enforces three laws at once: Gall's law, the second-system effect, and the smallest-sufficient-structure law. That is intentional rather than sloppy. The smallest viable choice is the point where several forces agree, which is exactly why it survives review better than cleverness does.

Second, exercise is not coverage. A workflow exercising a law means the workflow contains a step where the law does real work, not that the law is fully handled there. Hofstadter's law is exercised only by WF-P-09, planning under uncertainty, because only that situation forces the team to say out loud what it will do when the schedule is wrong, which is the only honest response to Hofstadter. Scheduling that law elsewhere would be decoration, and decoration invites the reader to stop trusting the parts that matter.

Third, the matrix is a floor, not a ceiling. A team may enforce more rules per law as its own incident history accumulates, and the rule catalog leaves room for local additions. What it forbids is a rule or a workflow step with no law behind it, because a step with no stated force cannot be argued about, only obeyed, and rules that can only be obeyed rot silently until they are discarded wholesale.

### 19.3 Maintenance rule for this skill

<a id="traceability-maintenance"></a>

When editing the rule catalog or the workflows, run the trace in both directions before merging. Take the changed rule and name the law it enforces; if the answer needs a paragraph, the rule is doing two jobs and should be split into two rules. Take the changed law and list the rules that cite it; if none do, the law is ornamental and should either be enforced somewhere or cut. The trace takes minutes, and it prevents the slow decay that turns planning libraries into unreadable shelf weight.

## 20. Appendix B - The law-aware plan review worksheet

<a id="appendix-b-worksheet"></a>

Most plan reviews die in one of two ways. They become line-item checklists with no memory of why the items exist, or they become philosophy seminars where every law is quoted, nothing is decided, and the meeting ends with the phrase "let's take this offline". The worksheet below is the middle path. It forces the reviewer to name the forces the plan rides, the forces the plan braces against, and the evidence that will show whether the plan guessed right, in a form that fits on one page and survives the review meeting.

The worksheet takes about fifteen minutes to fill for a plan of ordinary size. If it takes an hour, the plan is too large for one review, or the reviewer is re-litigating the plan instead of reading it; either way, stop and fix that problem before continuing, because a worksheet that exhausts its reader will not be used again.

### 20.1 Blank worksheet

<a id="worksheet-blank"></a>

```text
LAW-AWARE PLAN REVIEW WORKSHEET
Plan under review:   (title and link to the plan document)
Reviewer:            (name)          Date: (date)

A. FORCES THE PLAN RIDES
   For each law the plan deliberately relies on, state the law, the
   choice that expresses it, and what the plan gains by riding it.
   1. Law: (ID)  Choice: (one line)  Gain: (one line)
   2. Law: (ID)  Choice: (one line)  Gain: (one line)
   3. Law: (ID)  Choice: (one line)  Gain: (one line)

B. FORCES THE PLAN BRACES AGAINST
   For each law the plan works against on purpose, state what the
   bracing costs and why the cost is worth paying.
   1. Law: (ID)  Cost: (one line)  Worth it because: (one line)
   2. Law: (ID)  Cost: (one line)  Worth it because: (one line)

C. EDGE CASES CONSIDERED
   For each law in sections A and B, one sentence naming where that
   force weakens or reverses and why the plan is safe there.

D. CONFLICTS SETTLED
   List the collisions between laws (section 17) that the plan had to
   settle, and the settlement chosen for each.
   1. Collision: (law vs law)  Settlement: (one line)
   2. Collision: (law vs law)  Settlement: (one line)

E. EVIDENCE
   Name the cheapest observation that would show the plan is wrong,
   the date it becomes available, and who owns watching for it.

F. VERDICT
   Proceed / proceed with named risks / replan, plus one sentence of
   why. A verdict with no sentence is a shrug.
```

### 20.2 Worked example: bulk export in an admin console

<a id="worksheet-example"></a>

The scenario: a three-engineer team plans a CSV export feature for an admin console, estimated at two weeks, after support reported that operations staff copy numbers out of the UI by hand. The plan proposes a streaming query per entity type with a chunked writer, slices for the orders entity first and the customers entity second, and no background job system. The filled worksheet demonstrates the level of detail the form expects.

```text
LAW-AWARE PLAN REVIEW WORKSHEET
Plan under review:   Admin CSV export, slice plan v2 (/plans/export-v2)
Reviewer:            J. Okafor      Date: 2025-04-11

A. FORCES THE PLAN RIDES
   1. Law: LAW-P-13  Choice: one slice per entity, UI + API + query
      Gain: orders export is demoable in week one, not week two.
   2. Law: LAW-P-15  Choice: streaming query plus chunked writer,
      no queue, no export framework. Gain: nothing to operate yet.

B. FORCES THE PLAN BRACES AGAINST
   1. Law: LAW-P-09  Cost: we say no to an "export platform" the
      team wanted. Worth it: second systems die at three engineers.

C. EDGE CASES CONSIDERED
   LAW-P-13 weakens when the UI is trivial; here the button is one
   line, so the slice is mostly backend, which is acceptable because
   pagination behavior differs per entity and needs its own proof.
   LAW-P-15 weakens when export volume is unknown; staging numbers
   in section E close that gap before the second slice starts.

D. CONFLICTS SETTLED
   1. LAW-P-10 vs LAW-P-09: settle for single-format CSV now;
      review date on the plan triggers JSON only on a second caller.
   2. LAW-P-12 vs LAW-P-13: only real row volume answers, so the
      cheapest experiment is a slice against staging data.

E. EVIDENCE
   Time a 1M-row orders export on staging by Friday. If it exceeds
   30 seconds or the worker exceeds its memory cap, replan with
   cursor pagination. Owner: the second slice's engineer.

F. VERDICT
   Proceed with named risks. The pagination risk is real, cheap to
   observe, and dated.
```

Two details make this a good worksheet rather than a filled-in form. Every law citation names a specific choice, not a mood; and the evidence section has a number, a date, and an owner, which means the review can actually fail. A worksheet whose verdict cannot ever be "replan" is a signature, not a review.

### 20.3 Calibration: what a good worksheet looks like

<a id="worksheet-calibration"></a>

Calibrate worksheets against these observed failure modes. A worksheet with an empty section B usually means the reviewer looked for support rather than resistance; every plan braces against something, and naming nothing names laziness. A worksheet citing more than about three laws per section has stopped prioritizing; the point is to name the forces that will actually bite, not to demonstrate vocabulary. A worksheet that quotes laws without naming the choice they justify is decoration and should be returned to the author.

The strongest signal of a useful worksheet is section E. Plans are claims about the future, and the future answers only to evidence with a date on it. If a reviewer cannot fill section E, the plan under review is not a plan; it is an intention wearing a plan's clothes, and the right verdict is "replan".

## 21. Appendix C - Glossary and source notes

<a id="appendix-c-glossary"></a>

The glossary fixes the vocabulary used across the three planning files so that arguments stop happening at the level of definitions. Where a term comes from a specific source, the source is named once here and not re-argued in the entries above.

### 21.1 Glossary

<a id="glossary"></a>

**Walking skeleton.** A thin end-to-end version of the system that walks through every major seam with minimal function: one real request, one real storage write, one real display. Attributed to Alistair Cockburn's writing on software architecture in the late 1990s. Its value is that it proves the seams early, when changing them is cheap.

**Vertical slice.** An increment of work that crosses all the layers a user outcome touches, from interface through logic to storage, sized so it can be demonstrated on its own. The unit of decomposition in this skill, enforced by R-PLAN-27.

**Spike.** A timeboxed piece of work whose purpose is to answer a question, not to ship behavior. The output of a spike is an answer written down, and a spike that ends without an answer has failed regardless of code produced.

**Timebox.** A fixed, pre-committed duration for an activity after which the activity stops and reports. Timeboxes convert unbounded uncertainty into bounded cost, which is why WF-P-09 uses them for every spike.

**Kill criteria.** Conditions agreed in advance under which an approach is abandoned. Kill criteria exist because abandoning mid-spike, without them, feels like wasting the effort already spent, and that feeling keeps dead approaches alive past the point of evidence.

**One-way door.** A decision that is expensive or impossible to reverse once taken: data formats shipped to customers, a public API contract, a schema with no migration path. See LAW-P-11 and R-PLAN-25.

**Two-way door.** A decision that can be reversed for roughly the cost of making it. Two-way doors should be decided quickly by whoever is closest to the work, and revisiting them is normal operation, not churn.

**Architecture decision record.** A short document that captures context, options considered, the decision, its consequences, an owner, and a review date. The unit of recorded intent in this skill, defined by R-PLAN-53.

**Baseline.** A measurement of current behavior taken before a change, with the method and environment recorded. Without a baseline, "improved" and "regressed" are both unfalsifiable; see LAW-P-05 and R-PLAN-40.

**Characterization test.** A test written not to specify desired behavior but to capture behavior the system currently exhibits, so that a refactor can prove it changed nothing it did not intend to. The backbone of WF-P-03.

**Seam.** A place in the code where behavior can be varied without editing the code in that place: an injected dependency, a configuration boundary, an interface behind which two implementations fit. Michael Feathers' term from "Working Effectively with Legacy Code", 2004. Refactor plans are plans for cutting seams.

**Non-goal.** A stated thing the plan will not do. Non-goals are load-bearing: they convert silent scope arguments into explicit ones and give the word "no" a reference.

**Assumption.** A belief the plan rests on that has not yet been tested, recorded with the evidence that would confirm or refute it and who will gather that evidence.

**Falsifiable exit.** A defined observation that ends an activity: the test that passes, the measurement that lands in range, the user task that completes. Every slice in this skill ends with one.

**Cone of uncertainty.** The narrowing of estimate error as decisions accumulate and work completes, described by Barry Boehm in 1981 and popularized by Steve McConnell in 2006. Early wide estimates are not lies; they are the only honest shape available.

**Outside view.** Estimating by reference to outcomes of similar past efforts rather than by walking through the plan's internals. Kahneman and Tversky's corrective for the planning fallacy, and the basis of R-PLAN-50's ranges.

**Reference class.** The set of past efforts used for an outside view. Choosing the reference class is the whole trick: a class chosen to flatter the plan will flatter it.

**Quality attribute.** A property the system must have across features rather than within one: performance, security, operability, accessibility, cost. Architecture options are compared on ranked attributes, per R-PLAN-18.

**Smallest sufficient structure.** The least architecture that satisfies the ranked attributes and the next one or two known changes. The constructive summary of LAW-P-02, LAW-P-09, LAW-P-10, and LAW-P-15.

**Risk register.** The visible list of unknowns, each with an owner, the cheapest experiment that would resolve it, and the trigger that escalates it. Enforced by R-PLAN-45 and R-PLAN-52.

**Waiver.** A recorded, dated exception to a rule, with a reason and an owner. Waivers keep rules honest by making every exception traceable instead of informal.

**Inverse Conway maneuver.** Deliberately changing team or communication structure so the architecture the organization can build is the architecture that is wanted. Named by practitioners; anticipated by Conway's own 1968 paper.

**Expand-contract.** A migration pattern in which the new structure is added alongside the old, data flows through both, the old is removed last. The default reversible shape for WF-P-04.

**Strangler fig.** Replacing a system incrementally by growing the new implementation around the old until the old can be turned off, named by Martin Fowler in 2004 after the fig that grows around its host tree. The delivery shape WF-P-03 assumes.

### 21.2 Source notes

<a id="source-notes"></a>

The list below records the works behind each law in this volume, in citation form. Entries state the first published articulation this skill could trace; several ideas circulated earlier in conversation and drafts.

- Conway, Melvin E. "How Do Committees Invent?" Datamation, April 1968; drafted 1967. Source of LAW-P-01 and the self-application advice behind the inverse Conway maneuver.
- Gall, John. Systemantics: How Systems Really Work and How They Fail. 1975. Source of LAW-P-02, including the reminder that complex systems working are always found to have grown from simple systems that worked.
- Brooks, Frederick P. The Mythical Man-Month: Essays on Software Engineering. 1975; anniversary edition 1995. Source of LAW-P-03 and LAW-P-09, the second-system effect having been stated in the 1975 essay "The Second-System Effect".
- Brooks, Frederick P. "No Silver Bullet: Essence and Accidents of Software Engineering." 1986. Source of the essential-complexity argument that grounds LAW-P-15.
- Wright, Hyrum. "Hyrum's Law" formulation, 2012, with the accompanying observation named in his 2015 MIT thesis talk material. Source of LAW-P-04.
- Goodhart, Charles. "Problems of Monetary Management: The UK Experience." 1975. Source of LAW-P-05 in its original economic form; the familiar phrasing "when a measure becomes a target, it ceases to be a good measure" is Marilyn Strathern's, 1997, in "Improving Ratings", in the collection Audit Cultures.
- Kahneman, Daniel, and Amos Tversky. "Intuitive Prediction of Biases and Corrective Procedures for Forecasting." 1979, which names the planning fallacy; Buehler, Griffin, and Ross, "Exploring the Planning Fallacy," 1994, which demonstrated it in student projects. Sources of LAW-P-06.
- Hofstadter, Douglas. Goedel, Escher, Bach: An Eternal Golden Braid. 1979. Source of LAW-P-07, stated as Hofstadter's Law in the book's chapter on self-referential structure.
- Chesterton, G. K. The Thing: Why I Am a Catholic. 1929. Source of LAW-P-08 through the fence-or-gate passage; Chesterton's argument concerned reform of institutions he did not first understand.
- Beck, Kent. Extreme Programming Explained. 1999, and the C3-era practice behind it, credited in Ron Jeffries' writings from 1997 through 2000. Source of LAW-P-10.
- Bezos, Jeff. Amazon shareholder letters, 2015 and 2016, describing Type 1 and Type 2 decisions, one-way and two-way doors. Source of LAW-P-11.
- Ries, Eric. The Lean Startup. 2011, on minimum viable experiments; Bland, David J., and Alexander Osterwalder. Testing Business Ideas. 2019, on experiment selection by cost. Sources of LAW-P-12.
- Cockburn, Alistair, on walking skeletons in the late 1990s, and Patton, Jeff. User Story Mapping. 2014, on slicing by outcome. Sources of LAW-P-13.
- Boehm, Barry. Software Engineering Economics. 1981, and McConnell, Steve. Code Complete, second edition, 2006. Sources of LAW-P-14's cone of uncertainty.
- Alexander, Christopher. Notes on the Synthesis of Form. 1964, on fit and the cost of premature structure. Cited as the design-theory ancestor of LAW-P-15.

### 21.3 Using the sources

<a id="using-the-sources"></a>

Read an original when a dispute persists after the conflict settlements in section 17 have been applied. Most persistent disputes about these laws are disputes about a paraphrase, and the originals are consistently narrower and more useful than their popular forms: Conway's paper is about committee design, Goodhart's point was about monetary policy, and Chesterton was writing about institutional reform, not about refusing to delete code. The narrowed original usually reveals which side of the argument is overreaching, and it does so faster than another round of aphorism exchange.

A planning library earns trust by being inspectable. Attribution here is stated at the precision available, flagging paraphrases and synthesized principles as such. If a reader traces a citation and finds it loose, the correction is welcome and the matrix in Appendix A should be updated in the same change; a library that corrects its own citations keeps its audience, and an audience that trusts the citations will actually apply the laws.

## 22. Appendix D - Objections heard in review, and answers

<a id="appendix-d-objections"></a>

Every law in this volume eventually meets the same handful of objections in review. The objections are listed here with the answers that hold up under pressure, so that reviewers stop improvising. The answers are deliberately short: an answer that needs a meeting is not an answer, it is a scheduling event.

### 22.1 "Our team is small, so Conway's Law cannot apply"

Conway's Law scales down, it does not scale out. A one-person team designs systems that mirror the conversations in one head, which is why solo systems tend to have one concept per file and no interfaces at all, and why the seams appear only when the second person arrives. The planning response is the same at any size: name each boundary and the conversation behind it, and for a small team that conversation is often a note to your future self.

### 22.2 "The customer fixed the date, so the planning fallacy is moot"

A fixed date is a constraint, not a refutation. The planning fallacy predicts that the plan underneath the fixed date is still optimistic, which means the scope cut should happen at planning time, when cuts are cheap, rather than at delivery time, when they are chaotic. Laws describe forces; they do not remove deadlines. They tell you to negotiate scope against the deadline instead of negotiating against arithmetic you cannot win.

### 22.3 "YAGNI froze us out of an abstraction we needed"

YAGNI says not to build ahead of need; it does not say to build walls that prevent later building. If an abstraction was genuinely needed and absent, the audit question is whether the code kept seams open, which is what LAW-P-15's smallest sufficient structure actually demands. The fix is not to pre-build abstractions; it is to keep boundaries soft enough that the abstraction can be added when the second concrete case arrives, which is the vertical-slice law's job.

### 22.4 "Chesterton's Fence blocks every cleanup"

The fence demands understanding before removal, not preservation forever. A cleanup that passes the fence test in twenty minutes of tracing who depends on the odd code, and why, is compliant. The objection usually comes from plans that skipped the twenty minutes. Note the asymmetry: the fence costs minutes when honored and quarters when ignored, which is a good trade even under deadline pressure.

### 22.5 "Gall's Law is an excuse to never design"

Gall's Law forbids building complex systems that do not work yet; it does not forbid design. It forbids a particular delivery shape: the monolithic first release that aspires to the full design. The design still happens, in the ADRs and the option comparison, and the delivery walks up to it through working simple systems. Teams that quote Gall to skip design produce the piecemeal mess Gall's Law warns about from the other side.

### 22.6 "Brooks's Law does not apply if we add people early"

Adding people early is exactly when the law bites least visibly and most durably: the newcomers' ramp-up conversations consume the senior people's time in the phase where design decisions are made, and the design inherits the seams those conversations needed. The law's planning form is R-PLAN-50: capacity is planned as ramped capacity, not headcount. A staff plan that assumes a new hire produces from day one has already added the people to the late project.

### 22.7 "Hyrum's Law means we can never change anything"

Hyrum's Law describes dependency on observable behavior; it does not forbid change, it prices it. The planning response is to know your audience: internal callers with tests on contracts are a narrow, managed audience, while a public endpoint's audience is everyone who ever saw a timestamp. R-PLAN-33 and R-PLAN-41 exist precisely so that change remains possible where the audience is managed and deliberate where it is not.

### 22.8 "Goodhart's Law means we cannot measure anything"

Goodhart's Law attacks measures that become targets, not measurement itself. The workable pattern is triangulation: hold several measures that would fail in different ways, and change them on a schedule so no single measure accumulates a career of optimizing pressure around it. What the law forbids is the single load-bearing metric reviewed by the same people it grades.

### 22.9 "Two options minimum wastes time on obvious calls"

The cost of sketching the second option is the price of knowing the first one was obvious rather than unexamined. When the second option truly is trivial to dismiss, the rule is satisfied in minutes, and the record of it is what stops the decision from being silently reopened later. The rule's cost is real but bounded; the cost of a default decision discovered wrong in review is a replan.

### 22.10 "Hofstadter's Law is fatalism"

Hofstadter's Law is a budgeting instruction, not a shrug. It says the recursion is real: plans that account for the time to replan will still need replanning time they did not account for, so plans need slack, windows, and pre-ranked cuts rather than precision. The teams that treat it as fatalism miss the practical consequence, which is that schedule confidence comes from the cut list, not from the arithmetic.

### 22.11 "Spikes are unfocused procrastination"

A spike without a question, a timebox, and kill criteria is procrastination; that is R-PLAN-47's point, not a refutation of it. The rule demands the question be written before the spike starts and the answer be written before it ends. Teams that abuse spikes are not experiencing a failure of the law; they are experiencing a failure to enforce the rule, which the review worksheet's evidence section is designed to catch.

### 22.12 When objections win

Objections occasionally do win, and the process for that is a waiver, not a loophole. The catalog's waiver process records which rule was set aside, by whom, until when, and what was observed instead. A losing law that is waived cleanly returns to the shelf intact; a law that is ignored informally comes back angrier, usually attached to an incident report.

