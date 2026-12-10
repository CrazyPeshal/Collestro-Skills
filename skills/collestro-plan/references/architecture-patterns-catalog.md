# Architecture Patterns Catalog

<a id="architecture-patterns-catalog"></a>

This volume is the pattern catalog for planning decisions in the Collestro planning skill. It exists because the rules demand structure decisions be argued, not asserted: R-PLAN-17 requires two viable options including the smallest, R-PLAN-18 requires the quality attributes ranked before options are compared, and R-PLAN-19 requires the trade-offs named for each option. The workflows in `../workflows/planning-workflows.md` schedule those obligations (WF-P-07 for an architecture decision), and the gate checklists verify them (`../checklists/planning-gate-checklists.md`, Checklist AD). What none of those volumes supply is the material to argue with: a named set of candidate structures, each with its forcing functions, its costs, its failure modes, and its exit route. This file supplies that material for thirteen pattern families.

The catalog is deliberately opinionated in one direction only: toward the smallest sufficient structure. LAW-P-15 in `../laws/planning-laws.md` makes that the planning default, and every section here is written so that a team can follow it honestly - each pattern names the conditions under which it is the smallest sufficient structure, and the conditions under which choosing it is spending structure the problem did not ask for. When this file and a rule disagree, the rule wins and the deviation is recorded. When this file and a law disagree, the law wins, because a pattern applied against a descriptive force will lose eventually - no pattern outranks Conway's Law (LAW-P-01), and a microservices proposal that assumes an organization the org chart does not contain is priced wrong no matter how clean the diagram looks.

Each pattern section has the same eight subsections, in the same order: what it is, when it fits, when it does not, a trade-offs table, failure modes, the migration path in and out, an annotated sketch, and a decision checklist. The fixed shape is not decoration. It lets a planner compare two candidate patterns subsection by subsection - fits against fits, failure modes against failure modes - which is exactly the comparison a decision matrix (`../templates/adr-and-plan-templates.md`, TPL-07) needs as input. Every pattern is written to be exited as well as entered; a structure with no recorded exit route is a one-way door wearing a two-way costume, and R-PLAN-25 requires that classification before the choice is made.

Companion files:

- `../collestro-plan.md` - the skill this volume belongs to.
- `../laws/planning-laws.md` - the forces every pattern here must be priced against.
- `../rules/planning-rule-catalog.md` - Group C rules the sketches and checklists feed.
- `../workflows/planning-workflows.md` - WF-P-07 turns a section of this file into a decision.
- `../templates/adr-and-plan-templates.md` - TPL-07 and TPL-01 consume the comparison.
- `../examples/planning-case-library.md` - Cases 10, 11, 12, and 14 apply these patterns in context.

## Table of contents

<a id="toc"></a>

- [1. How to use this catalog](#how-to-use)
- [2. Patterns serve quality attributes, not fashion](#quality-attributes-not-fashion)
- [3. Pattern 01 - Layered architecture and the modular monolith](#pattern-01)
- [4. Pattern 02 - Microservices](#pattern-02)
- [5. Pattern 03 - Event-driven architecture](#pattern-03)
- [6. Pattern 04 - CQRS](#pattern-04)
- [7. Pattern 05 - Serverless](#pattern-05)
- [8. Pattern 06 - Hexagonal architecture (ports and adapters)](#pattern-06)
- [9. Pattern 07 - Pipeline architecture](#pattern-07)
- [10. Pattern 08 - Plugin architecture](#pattern-08)
- [11. Pattern 09 - Multi-tenant silo](#pattern-09)
- [12. Pattern 10 - Multi-tenant pool](#pattern-10)
- [13. Pattern 11 - Multi-tenant hybrid](#pattern-11)
- [14. Pattern 12 - Offline-first](#pattern-12)
- [15. Pattern 13 - Read replicas and caching layers](#pattern-13)
- [16. Cross-pattern comparison matrix](#comparison-matrix)
  - [16.1 Attributes matrix](#attributes-matrix)
  - [16.2 Forcing-function router](#forcing-function-router)
- [17. The selection decision tree](#selection-decision-tree)
  - [17.1 The tree](#the-tree)
  - [17.2 Worked walkthrough A: three engineers, B2B SaaS, first product](#walkthrough-a)
  - [17.3 Worked walkthrough B: nine teams, platform under extraction pressure](#walkthrough-b)
  - [17.4 Reading rules for the tree](#tree-reading-rules)
- [18. Closing: recording the choice](#recording-the-choice)
- [19. Appendix A - One-page pattern briefs](#appendix-pattern-briefs)
- [20. Appendix B - Pattern interaction map](#appendix-interaction-map)
  - [20.1 Pairings that reinforce](#pairings-reinforce)
  - [20.2 Tensions that need a ruling](#tensions-ruling)
  - [20.3 Sequencing adoptions](#sequencing-adoptions)
  - [20.4 The accretion warning](#accretion-warning)
- [21. Appendix C - The evidence table and reviewer quick answers](#appendix-evidence-table)
  - [21.1 The blank evidence table](#blank-evidence-table)
  - [21.2 The filled example (walkthrough A's table)](#filled-evidence-table)
  - [21.3 Reviewer quick answers](#reviewer-quick-answers)
- [22. Appendix D - Glossary](#appendix-glossary)
- [23. Appendix E - Mapping to the skill's rules and laws](#appendix-mapping)
- [24. Appendix F - Adopting the catalog in a team](#appendix-adoption)
- [25. Appendix G - Three rapid decision walkthroughs](#appendix-walkthroughs)
  - [25.1 The data platform decision: pipeline, event-driven, or CQRS](#walkthrough-c)
  - [25.2 The field-ops decision: offline stages and where sync runs](#walkthrough-d)
  - [25.3 The SaaS decision: pool, silo, or hybrid](#walkthrough-e)
- [26. Appendix H - Quick answers about this catalog](#appendix-quick-answers)
- [27. Appendix I - The one-meeting structure review](#appendix-structure-review)
- [28. Appendix J - Weighting the attributes by context](#appendix-weighting)
  - [28.1 Base weights by context](#base-weights)
  - [28.2 Worked weighting: the regulated B2B SaaS](#weighted-example)
  - [28.3 Weighting anti-patterns](#weighting-anti-patterns)
  - [28.4 From weights to the walk](#weights-to-walk)

## 1. How to use this catalog

<a id="how-to-use"></a>

Start from your ranked quality attributes, not from a pattern name. The most common misuse of a catalog like this one is backwards: someone arrives with a pattern in mind ("we should be event-driven") and reads sections hunting for justification. The correct order is the one the rules impose: rank the attributes (R-PLAN-18), generate at least two viable candidates including the smallest (R-PLAN-17, R-PLAN-20), and only then read the candidate sections to price each one honestly. Section 2 explains the ranking; section 17 walks the selection; the pattern sections in between are the priced menu.

| If you are ... | Read first | Then apply |
| --- | --- | --- |
| Planning a greenfield system with a small team | 2, 3, 17 | Run the decision tree; expect Pattern 01 to win |
| Under pressure to "go microservices" or "go serverless" | 2, 4 or 7, 17 | Apply the three fashion tests in section 2 before anything else |
| Choosing how tenants are isolated in a SaaS plan | 11, 12, 13 | Compare silo, pool, and hybrid as one decision, not three |
| Adding caching or replicas to fix a read-heavy load | 15, 17 | Read the failure modes twice before the sketch once |
| Planning a system that must survive lost connectivity | 14 | Check the conflict-resolution obligations against your domain |
| Filling the options section of a decision record | 16, 17, and candidate sections | Lift trade-off rows and failure modes into TPL-07 and TPL-01 |
| Reviewing someone else's architecture choice | 2, 16, 17 | Check the decision record against the matrix and the tree |

Three reading rules hold across the whole catalog. First, the decision checklist at the end of each pattern section is written to be answered out of order from the rest: a planner in a hurry can read the checklists of three candidate patterns in ten minutes and know which full section is worth reading. Second, the sketches are annotated with numbers, and each number corresponds to a sentence in the section text; a sketch that cannot be defended line by line is a picture, not a design. Third, every migration subsection is binding, not informative: if the section's exit route does not exist for your situation - no seam to strangle through, no boundary to enforce - that is a finding against the pattern, and it belongs in the decision record (R-PLAN-58 records rejected options with the reason they lost).

This file is not a tutorial and it is not an approval. It assumes the reader knows what a queue, a replica, and a transaction boundary are, because the alternative is a thousand-line glossary nobody reads under deadline pressure. And no section here approves a plan; approval happens at Gate 2 through Checklist AD (`../checklists/planning-gate-checklists.md#checklist-ad`), where the pattern choice is graded against the same rules this catalog serves. A pattern section that wins the argument in the document but loses the checklist at the gate was chosen for the wrong reasons, and the gate exists to catch exactly that.

## 2. Patterns serve quality attributes, not fashion

<a id="quality-attributes-not-fashion"></a>

A pattern is a pre-priced bundle of trade-offs. Layered, microservices, event-driven, silo, pool - each one buys a predictable set of quality attributes and pays for them with another predictable set. Choosing an architecture is not finding the best pattern, because no bundle wins on every attribute; it is matching the bundle you buy to the attributes your problem actually ranks first. That is why R-PLAN-18 puts the ranking before the comparison: without a ranking, every argument about patterns is a taste dispute, and taste disputes are settled by seniority rather than evidence.

The attributes this catalog prices every pattern against, with the question each answers:

| Attribute | The question it answers | Typical observable measure |
| --- | --- | --- |
| Correctness | Does the system do what it claims, including on failure paths? | Verification results per R-PLAN-42; reconciliation deltas |
| Availability | Does it respond when a user arrives? | Error budget burn; measured uptime against the stated SLO |
| Latency | Does a single interaction feel immediate? | Tail latency (p95/p99) on the named critical path |
| Scalability | Does adding load degrade it gracefully? | Load headroom, cost per unit of load |
| Modifiability | Can the next change land without breaking the last one? | Change lead time; defect rate in changed areas |
| Isolation and security | Does one tenant's or one component's failure stay contained? | Cross-tenant test results; blast radius of a simulated fault |
| Operability | Can the on-call person see and fix what is wrong? | Time to detect, time to diagnose in incidents |
| Cost | What does the structure charge per unit of work? | Monthly run cost against the load curve |
| Time to first value | How long until the first real user gets real value? | Days from plan approval to first verifiable slice in production |
| Team fit | Does the structure match the team that must live in it? | Number of teams versus number of independently owned parts |

Two paragraphs of discipline follow from the table, and both are rules, not preferences. First, every attribute a plan ranks first must be paired with an observable measure, because an unmeasured attribute cannot lose an argument later - it just gets re-asserted (R-PLAN-05 applies the same discipline to outcome signals). Second, at most three attributes may be ranked "must optimize"; a ranking where everything matters is a ranking where nothing was risked, and it predicts a design that optimizes for not having decided.

The three fashion tests, applied before any pattern section is read as endorsement:

1. The recency test. If the pattern had been unfashionable this year - if it had been the thing conference talks mocked - would the plan still choose it on the ranked attributes alone? A choice that survives the recency test is an argument; a choice that does not is a trend adoption wearing an argument's clothes, and LAW-P-09 (the second-system effect) predicts what it costs.
2. The constituency test. Who is advocating the pattern, and who pays its operating cost? An advocate who will not carry the pager, the platform work, or the eventual-consistency bugs is advocating a cost they have assigned to someone else. The plan should price the cost where it lands, per R-PLAN-23, and the advocate's enthusiasm is not evidence.
3. The cost test. Can the advocate name, in one sentence each, the two attributes the pattern buys and the two it spends? Every pattern in this catalog spends something; a proposal with no named cost is an unpriced proposal, and unpriced structure is how over-engineering happens without anyone choosing it (LAW-P-10, YAGNI).

The laws shape the default direction of travel. LAW-P-15 makes the smallest sufficient structure the starting default, which in this catalog means Pattern 01 or Pattern 06 wins more often than their reputations suggest. LAW-P-02 (Gall's Law) says viable complex structures evolve from viable simple ones, which is why most migration subsections here describe growth out of a simpler structure rather than a leap to a complex one. LAW-P-11 prices reversibility into the choice: between two bundles that both serve the ranking, prefer the one with the cheaper exit, and put the review date on the decision (R-PLAN-57). LAW-P-01 (Conway's Law) is the quiet constraint behind every section: a structure that assumes more teams than exist, or fewer communication paths than the org chart has, is priced against an organization that is not the one that will build it.

What the ranking is not: a substitute for the decision. The catalog can tell a planner that a pool tenancy model spends isolation and buys cost efficiency, but only the plan can say whether this product's tenants would sue over a leak - which is a requirements question, answered in the problem statement, not a pattern question. The pattern sections assume the ranking exists; where the ranking is missing, the correct next step is back to WF-P-01, not forward into any section here.

## 3. Pattern 01 - Layered architecture and the modular monolith

<a id="pattern-01"></a>

### 3.1 What it is

<a id="p01-what-it-is"></a>

Layered architecture organizes a codebase into horizontal strata with a one-way call rule: outer layers may call inner layers, never the reverse. The smallest honest version has three layers - presentation (parse input, format output), domain (the business rules), persistence (save and load) - and the whole rule set fits in one sentence. The pattern's value is not the boxes; it is the refusal it enables: when a controller wants to talk to a repository directly, the structure says no, and the reason is that bypassing the domain layer scatters the business rules across the least testable stratum of the code.

The modular monolith is layered architecture plus two commitments: one deployable unit (one process, one pipeline, one database), and internally divided modules whose boundaries are enforced by tooling rather than goodwill. The two ideas answer different questions that planning discussions keep conflating. Layering disciplines call direction within a feature; modularity disciplines coupling between features. A codebase can have either without the other, which is how teams end up with clean layers and no modules (every feature reaches into every other feature's internals) or clean modules and no layers (each module is a tangle).

Enforcement is the load-bearing difference. A modular monolith that relies on convention erodes within two quarters; one that fails the build on a boundary violation does not. The enforcement is cheap and mechanical: an import linter or architecture test (ArchUnit, import-linter, eslint boundaries) that declares which modules may depend on which, run in CI like any other test. The pattern is the default candidate under LAW-P-15: it is the structure a team should have to argue its way out of, not into.

### 3.2 When it fits: the forcing functions

<a id="p01-when-it-fits"></a>

1. Time to first value ranks first. One deployable, one transaction boundary, one stack trace from browser to database row. The first verifiable slice can ship in days, not weeks, because there is no service mesh to stand up before anything works. When the plan's dominant attribute is proving the product rather than scaling it, this is the structure that spends the least on structure itself.
2. The team is one to five engineers sharing a codebase. Conway's Law (LAW-P-01) says the structure will mirror the communication paths that exist; a five-person team has exactly one communication path, and one deployable matches it. Splitting their system into services adds coordination the org chart cannot support, and R-PLAN-24 makes that mismatch checkable at Gate 2.
3. The domain model is still moving. Greenfield products rework their core model five or more times in the first year. Inside one codebase, rework is a refactor; across service boundaries, rework is contract negotiation plus deployment choreography plus versioning. Moving fast and moving in one process are the same decision while the model is unstable.
4. Atomic multi-step writes matter to correctness. Checkout deducts stock and creates an order in one transaction. Distributed structures make that either a two-phase commit or a saga with compensation logic; the monolith makes it a database transaction. When correctness on failure paths outranks everything else (R-PLAN-42), keeping the ACID boundary in one place is a forcing function.
5. Operational maturity is low or the on-call rotation is the founding team. One process, one log stream, one database, one dashboard. The operability attribute is bought cheaply here, and the catalog prices it honestly in the trade-offs table below.
6. The organization has no seams yet. Teams that will own parts separately do not exist, so the boundaries the structure draws would be invented ones. Gall's Law (LAW-P-02) favors starting viable and simple, then splitting when a real seam - a real team, a real scaling divergence - appears.

### 3.3 When it does NOT fit

<a id="p01-when-it-does-not-fit"></a>

- Components need divergent scaling. If search needs forty replicas while checkout needs two, a single deployable scales them together, and the cost curve pays for the mismatch. This is the classic forcing function for extraction, and it is observable before the extraction: per-endpoint load data.
- Independent release cadences are required. When two features must ship on different schedules for regulatory or contractual reasons, one deploy pipeline couples their calendars. Note the honest counterargument: most "must ship independently" claims fail the recency test in section 2 - teams want independence, few products need it. The plan must show the calendar conflict concretely.
- The team count exceeds what one codebase coordinates. Past roughly four sub-teams committing to one repo with one release train, merge queues and coordination overhead dominate. The structure is fine; the social contract around it is not, and LAW-P-01 predicts the mismatch.
- Isolation must be structural, not conventional. Regulated tenant data, licensing boundaries, or a security boundary that cannot depend on developer discipline (see Pattern 09) require walls, not linters.
- A component has a fundamentally different runtime profile: long-running jobs versus request/response, or GPU workloads versus CRUD. A single process forces the lowest common denominator on both, and the trade is usually bad for one of them.

### 3.4 Trade-offs table

<a id="p01-trade-offs"></a>

| Attribute | Effect | Why |
| --- | --- | --- |
| Time to first value | ++ | Nothing to build before the first slice works |
| Correctness (multi-step writes) | ++ | One ACID boundary; failure paths testable in-process |
| Operability (small scale) | ++ | One log stream, one dashboard, one deployment to understand |
| Modifiability (early, enforced) | ++ | Boundaries hold while the model churns |
| Modifiability (late, unenforced) | - | Without tooling, modules erode into a tangle (failure mode 3) |
| Scalability | - | Whole unit scales together; hot component drags the rest |
| Isolation | - | No structural wall between tenants or components |
| Team autonomy | - | One release train; ownership is by convention |
| Cost (small load) | ++ | One small deployment; no platform to fund |
| Cost (large load) | - | Scaling the whole to serve the hot part |

### 3.5 Failure modes

<a id="p01-failure-modes"></a>

- The lazy layer. Presentation code calls repositories directly because "it is just a lookup this once." Mechanism: the one-way rule is stated but not enforced, so each exception is cheaper than the correct route. Detection: grep for repository imports outside the service layer; more than a handful is a trend, not a typo.
- The god service. Layers exist, but the domain layer is anemic - data classes only - and all rules collect in one service class per feature that nothing can inherit or compose cleanly. Mechanism: the layer rule was adopted as ceremony without the domain ownership it exists to protect. Detection: one service file over a thousand lines; domain tests that mostly test orchestration.
- Module erosion. Modules exist as folders; imports cross them freely; eighteen months later the "monolith" is a big ball of mud wearing a layered costume. Mechanism: no boundary enforcement in CI, so violation cost is zero. Detection: run the import linter that does not exist yet and count the violations; the count is the erosion measure.
- Shared kernel drift. A `common` or `util` package accumulates half of every module because it is the only place everyone may import from. Mechanism: the dependency graph degenerated into a star with the kernel at the center. Detection: the kernel's churn rate exceeds every module's; dependencies point inward from everywhere.
- The horizontal-slicing tax. Every feature touches every layer, so every ticket is a cross-cutting change, merge conflicts scale with team size, and slices stop being vertical (R-PLAN-27). Mechanism: modules were cut along technical lines, not capability lines. Detection: diff statistics showing most PRs touch three or more module boundaries.

### 3.6 Migration path in and out

<a id="p01-migration"></a>

In: from scripts or a framework-default tangle, introduce the layer rule along the first vertical slice, not as a big-bang reorganization - the walking skeleton (R-PLAN-31) is the right vehicle, because the skeleton lands with the rule already holding. Adding modular boundaries to an existing layered codebase starts with the enforcement tool, not the refactoring: declare the current dependency graph as the baseline, fail the build on new violations, and shrink the baseline module by module. The tool-first order costs a day and makes every later step verifiable; the refactor-first order costs a quarter and makes every step an argument.

Out, toward services: extract along a seam the codebase already has - a module with low inward coupling and a stable contract - using the strangler approach in `../examples/planning-case-library.md` (Case 10 is a worked extraction). The prerequisite checklist: enforced module boundary, contract tests on the seam, and a data ownership line that does not require shared tables. Out, toward plugin architecture: when third parties or product lines need to extend the core, the module system graduates into the plugin pattern (Pattern 08). And the exit can be re-entered: teams that split into services and found the coordination cost exceeded the autonomy benefit merge back deliberately - the reverse migration is a legitimate move, not a failure, and Gall's Law predicts it will happen more often than retrospectives admit.

### 3.7 Annotated sketch

<a id="p01-sketch"></a>

```
+---------------------------------------------------------------+
|  Deployable unit: one process, one pipeline, one database     |
|                                                               |
|   +----------------+      +-----------------------------+     |
|   | Presentation   | ---> | Controllers [module: sales] |     |
|   | (HTTP, CLI)    |  (1) | thin: parse, delegate, reply|     |
|   +----------------+      +--------------+--------------+     |
|                                          |  (2) one-way calls |
|                           +--------------v--------------+     |
|                           | Domain layer                |     |
|                           |  [sales]  [stock]  [billing]|     |
|                           |  (3) the rules live here;   |     |
|                           |      no I/O in this layer   |     |
|                           +--------------+--------------+     |
|                                          |  (4) interfaces,   |
|                           +--------------v--------------+     |
|                           | Persistence [shared infra]  |     |
|                           |  (5) one repository per     |     |
|                           |      module, not one shared |     |
|                           +-----------------------------+     |
+-------------------------------+-------------------------------+
                                | (6) the single ACID boundary
                        +-------v-------+
                        |   PostgreSQL  |
                        +---------------+
(7) CI fails the build when [sales] imports [stock] internals
```

(1) Controllers stay thin because business rules in the outermost layer are the least testable and the most duplicated. (2) The one-way rule is the whole of layering; it is checked by the same CI job as (7). (3) The domain layer is where modifiability is actually bought, which is why failure mode 2 is the pattern's most expensive one. (4) Dependencies point at interfaces the domain owns, which keeps persistence replaceable. (5) Repository-per-module keeps the data ownership line visible before any service extraction. (6) The single transaction boundary is the correctness argument for the whole pattern; preserve it until a forcing function names the feature that must leave it. (7) Enforcement is what makes this a modular monolith rather than a hopeful folder layout.

### 3.8 Decision checklist

<a id="p01-checklist"></a>

- [ ] The three ranked attributes include at least one this pattern buys (time to value, correctness of multi-step writes, operability at small scale), per R-PLAN-18.
- [ ] The team is small enough that one release train does not couple calendars that must be independent.
- [ ] No component has a divergent scaling profile that the cost model already shows.
- [ ] Boundary enforcement is in the plan as a slice with its own verification, not as a convention.
- [ ] Modules are cut along capability lines, and the horizontal-slicing tax was checked against the slice plan.
- [ ] The exit route (which module leaves first, and what proves the seam is ready) is written in the decision record, per R-PLAN-25.
- [ ] The choice passed the three fashion tests in section 2 - specifically, it was not chosen because it is unfashionable.
- [ ] A review date exists for the decision (R-PLAN-57), aligned with the first plausible extraction trigger.

## 4. Pattern 02 - Microservices

<a id="pattern-02"></a>

### 4.1 What it is

<a id="p02-what-it-is"></a>

Microservices structure a system as independently deployable services, each owning a business capability, its own data, and its own release cadence, communicating over network contracts. The defining property is independent deployability, not size: a twenty-line service that can never be deployed on its own is not a microservice, it is a module with network overhead. The data rule is the second defining property: each service owns its storage, and no other service reads its tables. Everything expensive about the pattern traces to one of those two rules, which is why a plan that keeps the deployment split and drops the data ownership split has adopted the costs of microservices while rejecting the benefit that pays for them.

The pattern buys autonomy and isolation by spending consistency and operability. Requests that were function calls become network calls that fail in new ways; transactions that were ACID become sagas with compensation; one dashboard becomes one per service plus a way to correlate them. None of that is a reason to refuse the pattern - at sufficient team scale it is the only structure that works - but it is the price list, and R-PLAN-19 requires the plan to state it rather than discover it in production.

### 4.2 When it fits: the forcing functions

<a id="p02-when-it-fits"></a>

1. Independent release cadences are demonstrated, not desired. Two or more parts of the system ship on conflicting schedules today, and the conflict costs measurable delay. The forcing function is a calendar, not an aesthetic.
2. Team count genuinely supports it. The working heuristic is one team per service plus one platform team before the first service exists. Conway's Law (LAW-P-01) is not advisory here: services without owning teams converge into a distributed monolith with extra steps.
3. Components scale divergently, and the divergence costs money or availability today. Search versus checkout, ingestion versus reporting - the load data names the boundary better than the domain model does.
4. Isolation must be structural. A tenant or capability whose failure must not propagate (Pattern 09's silo motivation) or whose compliance boundary cannot depend on discipline.
5. Different runtime profiles genuinely need different runtimes: streaming ingestion, GPU inference, and CRUD do not belong in one process, and pretending otherwise taxes all three.
6. The platform exists or is funded in the same plan. Observability, deploy pipelines, service discovery, and incident tooling are not optional infrastructure for this pattern; a microservices plan without a platform slice is a plan to discover the operability cost by paging through it (R-PLAN-48 puts the risky parts first, and the platform is the risky part).

### 4.3 When it does NOT fit

<a id="p02-when-it-does-not-fit"></a>

- The team is under roughly eight engineers. The pattern's coordination cost scales with the number of independent parts, and a small team pays it from the same budget that was supposed to fund product. LAW-P-15 calls the smallest sufficient structure the default, and for a small team it is Pattern 01.
- The domain model is unstable. Splitting an immature model bakes wrong boundaries into network contracts, and contract changes across services cost an order of magnitude more than refactors. Gall's Law applies: grow the model inside one process first.
- Strict consistency across the split boundary is a correctness requirement. If the business rules require the order and the payment to change atomically, the plan must either keep them in one service or accept saga complexity in exchange - both are honest options, and the second one must be priced.
- The org wants the pattern as an org-chart statement ("we will look like Netflix"). The recency and constituency tests in section 2 exist for exactly this proposal.
- No one can name the first seam. "We will decompose it as we go" is not a migration path; the pattern without a named first extraction is the second-system effect (LAW-P-09) in architecture clothing.

### 4.4 Trade-offs table

<a id="p02-trade-offs"></a>

| Attribute | Effect | Why |
| --- | --- | --- |
| Team autonomy | ++ | Own service, own queue, own cadence |
| Scalability | ++ | Scale the hot service, not the system |
| Isolation (structural) | ++ | A service crash takes its capability, not the platform |
| Correctness (cross-service writes) | -- | Sagas and eventual consistency replace ACID |
| Latency | - | Network hops on every composed flow |
| Operability | -- | Needs the platform: tracing, correlation, per-service dashboards |
| Time to first value | -- | Platform work precedes the first working slice |
| Cost (small load) | -- | N deployments, N databases, N pipelines, one platform |
| Modifiability (within a service) | ++ | Small surface, fast rebuilds |
| Modifiability (across services) | - | Contract versioning and compatibility discipline |

### 4.5 Failure modes

<a id="p02-failure-modes"></a>

- The distributed monolith. Services exist but must deploy together because their contracts were never actually versioned. Mechanism: decomposition by technical convenience rather than by ownership seam. Detection: the deploy calendar - if releases are batched, the pattern is costing everything and buying nothing.
- The integration database. Services have separate schemas but read each other's tables, so the database coupling the pattern was supposed to remove returns through the back door. Mechanism: the data rule was adopted as aspiration, not enforcement. Detection: cross-schema foreign keys, or report queries joining three services' tables.
- The chatty call graph. One user request fans out into a dozen synchronous calls, and p99 latency becomes the product of a dozen tail latencies while a single slow dependency cascades. Mechanism: composition was designed request/response first because that is how the monolith did it. Detection: the tracing screenshot with twelve spans and one critical path; the incident review that says "cascading timeout."
- Saga sprawl. Every cross-service flow acquires compensating actions, retries, and state machines, and eventually a bug class appears that the team calls "eventual consistency glitches" and users call "the app lied to me." Mechanism: consistency requirements were discovered after the split instead of being priced before it. Detection: compensation handlers in the codebase outnumber the sagas they serve.
- Platform underinvestment. Tracing is partially rolled out, deploy pipelines differ per service, and the on-call person cannot answer "which service is wrong" in under ten minutes. Mechanism: the platform was funded as a phase-one promise and quietly deferred. Detection: median time to diagnose rising quarter over quarter; incident reviews that cite missing traces.

### 4.6 Migration path in and out

<a id="p02-migration"></a>

In: strangler extraction, one seam at a time, from a modular monolith that already has enforced boundaries. The first service is chosen by the forcing functions - divergent scaling, conflicting cadence, or isolation - not by the most interesting code. Each extraction carries three artifacts: contract tests on the new network boundary, a data ownership cutover (the monolith stops reading that table), and an operability slice (dashboard, alert, deploy pipeline) that lands with the service, not after it. `../examples/planning-case-library.md` Case 10 is the worked example, and `../templates/adr-and-plan-templates.md` TPL-11 is the consumer-cutover variant for the data migration inside each extraction.

Out: toward fewer, larger services or back to a modular monolith when the autonomy benefit fails to materialize. The merge decision uses the same forcing functions in reverse: services that always deploy together are one service that deploys twice. The exit is cheap precisely when the entry was disciplined - services with real contracts and owned data merge along contract seams; services with shared tables merge painfully, which is the same finding stated twice.

### 4.7 Annotated sketch

<a id="p02-sketch"></a>

```
                +--------------+
   clients ---> | API gateway  |  (1) one door: auth, routing, limits
                +--+---+---+--+
                   |   |   |       (2) sync calls: only for reads
        +----------+   |   +-----+     that cannot wait; keep them few
        v              v         v
  +-----------+  +-----------+  +-----------+
  | orders    |  | payments  |  | search    |  (3) one owning team
  | service   |  | service   |  | service   |      per box (LAW-P-01)
  +-----+-----+  +-----+-----+  +-----+-----+
        |              |             |      (4) private data; no
        v              v             v          shared tables, ever
  +-----------+  +-----------+  +-----------+
  | orders DB |  | payments  |  | index     |
  |           |  | DB        |  | store     |
  +-----------+  +-----------+  +-----------+
        |              |             |
        +--------------+-------------+
                       |  (5) events carry state changes;
                +------v------+       consistency is eventual
                | event bus   |       and the UX must say so
                +-------------+
                       |  (6) DLQ + replay for every consumer;
                +------v------+       poison messages are normal
                | ops: traces |       weather, not exceptions
                +-------------+
```

(1) The gateway is the only place cross-cutting request concerns live. (2) Synchronous composition is the pattern's most taxed resource; the sketch keeps it to reads. (3) Ownership per box is what separates microservices from a deployment diagram. (4) The data rule is the price of admission; the integration database failure mode is what breaking it buys. (5) The bus is where the pattern's correctness budget is spent - see Pattern 03 for the discipline it requires. (6) Operability is not drawn as an afterthought because that is where plans forget it.

### 4.8 Decision checklist

<a id="p02-checklist"></a>

- [ ] At least two forcing functions are demonstrated with data (release-calendar conflict, divergent load, isolation requirement), not asserted.
- [ ] The team count supports one team per service plus the platform team, per LAW-P-01.
- [ ] The platform slice (tracing, deploy, dashboards, DLQ tooling) is in this plan, not a later one (R-PLAN-48).
- [ ] Every planned cross-service write is priced: saga or boundary move, with the consistency statement written (R-PLAN-21).
- [ ] The first seam is named, with the contract tests and data cutover defined.
- [ ] Cross-service reads that would join tables are listed and each has an owner-approved alternative (API, event, replica).
- [ ] The exit route is written: which services merge first if autonomy does not materialize (R-PLAN-25).
- [ ] The proposal passed the constituency test: the advocates carry the operating cost in the plan.

## 5. Pattern 03 - Event-driven architecture

<a id="pattern-03"></a>

### 5.1 What it is

<a id="p03-what-it-is"></a>

Event-driven architecture makes components communicate by publishing immutable facts - events - to a broker, rather than by calling each other. A producer states that something happened ("order 4471 was placed"); zero or more consumers react independently. The producer does not know who consumes, when they consume, or whether they exist yet, and that ignorance is the pattern's entire value proposition: temporal coupling is removed, so a consumer added next year integrates by subscribing, not by changing the producer.

Two style decisions shape everything downstream. Notification versus event-carried state transfer: a notification event carries only the fact and identifiers, forcing consumers to call back for detail; state-transfer events carry the full payload, letting consumers act offline but coupling them to the producer's schema evolution. Choreography versus orchestration: choreographed flows emerge from consumers reacting to each other's events, which scales poorly past three or four steps; orchestrated flows give one component the workflow's state machine, which concentrates the logic where a debugger can reach it. Plans that leave both decisions implicit buy whichever one the first developer happened to write, and the failure modes below are mostly that default expressing itself.

### 5.2 When it fits: the forcing functions

<a id="p03-when-it-fits"></a>

1. Fan-out is real: one business fact triggers many reactions (search indexing, email, analytics, fraud checks), and the reaction set grows. With direct calls, every new reaction edits the producer; with events, it subscribes. The forcing function is growth in the consumer set, observable in change frequency.
2. Spike tolerance matters: ingestion, uploads, or webhooks arrive in bursts that a synchronous chain would translate into either overprovisioning or throttled users. The broker is a shock absorber, and the load data (burst factor versus steady state) prices it.
3. Temporal decoupling is a requirement: consumers must survive each other's downtime (the producer's availability cannot depend on the email service's uptime). Availability ranking drives this, not fashion.
4. Audit as a first-class product: an append-only stream of facts is simultaneously the integration mechanism and the audit log, which for regulated domains buys an attribute almost for free.
5. Integration across ownership boundaries: another team's system reacts to ours. An event contract is a much cheaper boundary than a synchronous API when the consumer's schedule is not ours.
6. Replay is a product capability: rebuilding a projection, a search index, or a downstream store from history turns certain disaster-recovery and backfill stories from week-long projects into re-runs.

### 5.3 When it does NOT fit

<a id="p03-when-it-does-not-fit"></a>

- The user needs the answer now. Anything where the request/response cycle is the product (checkout confirmation pages, interactive reads) is the wrong shape for async-first design; use events for the side effects, not the interaction.
- Exactly-one semantics are required without building them. Brokers provide at-least-once or at-most-once; exactly-once is a consumer-side construction (idempotency keys, deduplication) and the plan must budget for it, because the mechanism is where the cost lives.
- One producer, one consumer, stable flow. A queue between two components with a fixed contract is plumbing, and wrapping it in event vocabulary adds schema-evolution overhead without buying decoupling (LAW-P-10).
- The team has no broker operations story. An unmonitored broker with unbounded consumer lag is a silent failure factory; if no one will own lag metrics and DLQ hygiene, the pattern's failure modes will all fire in the first quarter.
- Flow logic would scatter. A five-step business process written as choreography has no single place that describes it. If the domain needs a readable workflow, orchestrate it or keep it in-process (Pattern 01) - do not let it emerge across consumers.

### 5.4 Trade-offs table

<a id="p03-trade-offs"></a>

| Attribute | Effect | Why |
| --- | --- | --- |
| Temporal decoupling | ++ | Producer and consumers fail independently |
| Fan-out modifiability | ++ | New consumers subscribe; producers unchanged |
| Burst absorption | ++ | Broker queues spikes; consumers process at their pace |
| Auditability | ++ | The stream of facts is the audit log |
| Immediate consistency | -- | Consumers lag; readers see the gap |
| Flow legibility | - | Choreographed flows have no single description |
| Operability | - | Broker health, lag, DLQs, schemas become new ops surfaces |
| Latency (side-effect paths) | + | Off the request path entirely |
| Latency (request path) | 0 | Must stay synchronous regardless of pattern |
| Debuggability | -- | One request's effect is scattered across consumer logs |

### 5.5 Failure modes

<a id="p03-failure-modes"></a>

- Events that are commands. "SendEmailRequested" is not a fact, it is a work order, and it reintroduces the coupling the pattern removed while hiding it in event clothing. Mechanism: producers modeled their RPCs as events. Detection: event names containing verbs addressed at a specific consumer; a publisher that fails when one consumer fails.
- Schema evolution breakage. A producer renames a field and three consumers die silently or misparse. Mechanism: no compatibility contract on the topic. Detection: consumer-side deserialization error counts; the absence of a schema registry in the plan is the leading indicator.
- Poison messages. One malformed event crashes a consumer, which redelivers forever, blocking the partition behind it. Mechanism: no DLQ and no poison-pill handling in the consumer contract. Detection: redelivery count per message id; consumer lag that never drains.
- The invisible workflow. A business flow spans five choreographed consumers, and nobody - including the original authors - can answer "where does an order spend its time." Mechanism: choreography chosen by default. Detection: onboarding time for engineers on the flow; incident diagnosis that requires reading five repos.
- The dual-write hole. The producer commits the database transaction and publishes the event as two separate steps; a crash between them loses or fabricates a fact. Mechanism: publishing was added alongside persistence instead of through it. Detection: reconciliation jobs finding drift; the code review finding two commit points where one belongs. The fix is the transactional outbox in the sketch below.
- Consumer lag as silent failure. Lag grows for weeks, no alert exists, and the business discovers the gap when finance reconciles. Mechanism: lag was not defined as an SLO. Detection: the absence of a lag alert is itself the finding (R-PLAN-51 arms the trigger before delivery).

### 5.6 Migration path in and out

<a id="p03-migration"></a>

In: the cheapest honest entry is the transactional outbox on an existing monolith - write the event into an outbox table inside the same transaction as the state change, and a relay publishes it. This buys the dual-write fix and the event vocabulary before any broker decision, and it is reversible with one table. The second step moves the relay to a real broker when fan-out or spike data justifies it. Consumers integrate one at a time; the first consumer proves the schema contract, the second proves the decoupling.

Out: collapse the pattern by converting event flows back to direct calls for the flows that need immediacy, keeping the stream for audit where the audit value was real. The exit cost is proportional to how much flow logic emerged in choreography: orchestrated flows with a state machine exit through their orchestrator; scattered choreography exits by archaeology. This asymmetry is a planning input, not a footnote - it belongs in the decision record's consequences section (R-PLAN-53).

### 5.7 Annotated sketch

<a id="p03-sketch"></a>

```
 +----------+    +---------+    +------------------+   (1) outbox:
 | Orders   |    | outbox  |    | relay publishes  |       event written
 | service  | -> | table   | -> | after commit     |       in the SAME
 | (owner)  |    | (rows)  |    |                  |       transaction
 +----------+    +---------+    +--------+---------+       as the state
      ^                                 |             (2) one topic per
      | retry from DLQ                  v                 fact type
 +----+--------+   +-------------+   +--+----------+
 | billing     |   | email       |   | search      |   (3) consumers are
 | consumer    |   | consumer    |   | consumer    |       idempotent:
 | (retries 5) |   | (retries 3) |   | (rebuilds)  |       dedupe by key
 +------+------+   +------+------+   +------+------+       (4) every
        |               |               |                 consumer has
        v               v               v                 a DLQ + alert
   [billing DB]    [email queue]   [search index]    (5) lag SLO per
                                                        consumer, armed
   (6) schema registry: producers declare, CI blocks
       breaking changes; consumers pin major versions
```

(1) The outbox is the dual-write fix; without it the pattern's correctness story has a hole at the exact point money meets messaging. (2) Topic-per-fact keeps consumer filtering trivial and schema ownership clear. (3) Idempotency is not optional because delivery is at-least-once; the dedupe key is part of the contract. (4) The DLQ is where poison messages go to be human-readable. (5) The lag SLO is the difference between an event-driven system and an eventually-surprised one. (6) The registry is the schema-evolution discipline that failure mode 2 prices.

### 5.8 Decision checklist

<a id="p03-checklist"></a>

- [ ] Fan-out, spike, or decoupling forcing functions are named with data, and the recency test in section 2 was applied to the proposal.
- [ ] No product-critical request path depends on a consumer completing (the request path stays synchronous).
- [ ] Idempotency and dedupe strategy exist per consumer, and at-least-once delivery is stated in the plan, not discovered.
- [ ] The transactional outbox (or equivalent) is in the design wherever events are written beside state changes (R-PLAN-21).
- [ ] Every consumer has a DLQ, a lag SLO, and an alert armed before its first production event (R-PLAN-51).
- [ ] Schema compatibility rules and a registry (or equivalent CI check) are committed.
- [ ] Flows longer than three steps are orchestrated, and the orchestrator's state machine is a named artifact.
- [ ] The exit route is written: which flows convert back to calls first if legibility collapses.

## 6. Pattern 04 - CQRS

<a id="pattern-04"></a>

### 6.1 What it is

<a id="p04-what-it-is"></a>

Command Query Responsibility Segregation splits the model in two: a write side that processes commands, enforces invariants, and stores state in the shape the business rules need; and a read side that serves queries from projections shaped exactly as the screens and reports consume them. The write side stays normalized and strict; the read side is denormalized on purpose, because a projection that mirrors a screen turns a four-table join at request time into a single lookup at write time. The two sides stay synchronized through change events, typically the same outbox stream Pattern 03 introduces, which is why the two patterns pair so often that plans mistake them for one pattern.

CQRS is not event sourcing. Event sourcing stores the log as the system of record; CQRS only requires that reads come from projections fed by changes. The pair is common because the event log is the natural feed for projections and makes them rebuildable, but a plan can adopt CQRS against a plain outbox stream, and adopting the pair by accident - because a talk mentioned them together - is a recurring planning failure the recency test in section 2 exists to catch. The honest summary of the pattern's price: every query benefit is paid for in projection code, projection lag, and projection rebuild discipline.

### 6.2 When it fits: the forcing functions

<a id="p04-when-it-fits"></a>

1. The read/write asymmetry is extreme and measured. A hundred reads per write, or reads that spike while writes stay flat, is the pattern's core forcing function; the load data (per-endpoint query counts, join depths) must be in the plan, because the asymmetry is what buys back the projection cost.
2. Query shapes fight the write schema. Dashboards, search results, or feeds that would need five-table joins with window functions against the normalized write model are the classic trigger; if the query is trivial, the projection is overhead.
3. Read staleness is acceptable and can be stated honestly. Feeds, leaderboards, search, and analytics tolerate seconds of lag; a bank balance usually does not. The forcing function is a domain where the freshness requirement is genuinely loose, and the plan must say how stale is allowed (R-PLAN-38 makes the acceptance criterion observable).
4. Read and write traffic scale independently. Black-Friday read storms on a steady write baseline, or ingestion bursts with flat reads: scaling one side alone is the operational payoff.
5. Audit and rebuild are requirements. When the pair includes event sourcing, the log answers "what did we know and when," and every projection becomes replayable - the disaster-recovery story upgrades with the pattern.
6. Multiple read shapes over one core. The same order data serving a web list view, a mobile detail view, and a finance export from three projections beats forcing one schema to serve all three badly.

### 6.3 When it does NOT fit

<a id="p04-when-it-does-not-fit"></a>

- Read-your-writes is a correctness requirement. If a user must see their own write immediately on the next screen, projection lag becomes either a product bug or a session-stickiness workaround; both are worse than not splitting. This is the most common disqualifier and the easiest to check: name the flows that require read-your-writes and see if they are the core flows.
- The domain is CRUD. An entity with no invariants and no asymmetry gains two models, a projector, and lag in exchange for nothing (LAW-P-10). The pattern on a CRUD domain is ceremony with a per-row tax.
- The team has no projection operations discipline. Projections are daemons with state; a broken projector must alert, halt, and replay safely. Without that story, drift is silent (failure mode 2).
- The write side is trivial but the query side is complex for one shape only. A materialized view or a replica (Pattern 13) may serve the single heavy query at a fraction of the structural cost; CQRS is the whole-system version of that move.
- The read model would be the same shape as the write model. Splitting when the shapes coincide buys duplication without divergence, which is the pattern's cost with none of its value.

### 6.4 Trade-offs table

<a id="p04-trade-offs"></a>

| Attribute | Effect | Why |
| --- | --- | --- |
| Read scalability | ++ | Projections scale independently of the write store |
| Query flexibility | ++ | Each read shape gets a purpose-built projection |
| Write throughput | + | Write model stays minimal; no read joins at write time |
| Immediate read-after-write | -- | Projection lag makes it structurally absent |
| Structural complexity | -- | Two models, a sync mechanism, and a rebuild story |
| Storage cost | - | Data lives twice or more, in projection shapes |
| Auditability (with event log) | ++ | The log is both the feed and the record |
| Correctness (projection bugs) | - | A wrong projection is silently wrong data |
| Modifiability (read side) | ++ | Add or rebuild a projection without touching the write side |
| Team fit | - | The pattern demands daemon-ops and replay discipline |

### 6.5 Failure modes

<a id="p04-failure-modes"></a>

- Staleness presented as truth. The UI shows a projection value next to a write-side value and they disagree; users file bugs, support files tickets, trust erodes. Mechanism: the product never decided its freshness contract. Detection: support tickets matching "I changed it but it still shows the old value"; the plan that cannot state "how stale is allowed" has this failure pre-installed.
- Projection drift. A bug or missed event leaves the projection permanently behind the truth, and nothing compares the two sides. Mechanism: no reconciliation, no lag alert, no replay tooling. Detection: a nightly count-and-checksum comparison between write store and projection; its absence in the plan is the leading indicator (R-PLAN-51).
- The unrebuildable projection. The projection schema changes, and history cannot be replayed because events were pruned, or the projector reads live APIs that no longer return old shapes. Mechanism: replay was assumed, never tested. Detection: the last successful full rebuild date; if none exists, the recovery story is fiction.
- Duplicated validation. Command-side invariants get re-implemented (or worse, re-invented differently) in the read side or the UI, and the two disagree over time. Mechanism: the split was read as permission to relax the write side. Detection: invariant logic appearing outside the command handlers.
- CQRS by default on CRUD. Every entity got a projection because the scaffolding generated them. Mechanism: pattern adoption as template. Detection: projections whose read shape equals the write shape, and lag alerting for data nobody queries under load.
- The hidden write bottleneck. Reads scale beautifully while the write side, now solely responsible for every invariant, becomes the single serialization point. Mechanism: the split was planned as a read-side project only. Detection: write-side latency under load test; the plan that load-tests only projections has this failure pending.

### 6.6 Migration path in and out

<a id="p04-migration"></a>

In: pick the single highest-cost read shape from the load data - the query with the worst latency or the deepest join. Feed one projection from the outbox stream (Pattern 03's entry step builds this), serve that one query from it, and label the freshness in the UI honestly. The first projection proves the synchronization mechanism; each later one amortizes it. If the plan also wants event sourcing, add it on the write side of the same boundary, not system-wide - partial event sourcing with the rest on outbox streams is a stable intermediate that Gall's Law (LAW-P-02) smiles on.

Out: retire a projection by pointing its consumers back at the write model and deleting the projector; do this one projection at a time, in reverse order of value. The cheap residue of the pattern - command and query handlers separated in code, even against one database - is worth keeping because it costs nothing and preserves the vocabulary. The expensive residue - two stores, daemons, replay tooling - is what the exit actually removes, and the decision record should say which residue the team is keeping and why (R-PLAN-53, R-PLAN-57).

### 6.7 Annotated sketch

<a id="p04-sketch"></a>

```
  commands                        queries
     |                               |
     v                               v
+-----------+   +-----------+   +-------------+
| Command   |   | event     |   | Query API   |
| handlers  |   | stream    |   | (reads only |
| invariants|   | (outbox)  |   |  projections|
+-----+-----+   +-----+-----+   +------+------+
      |               |   ^            |
      v               |   | replay     v
+-----------+         |   |      +-------------+
| Write DB  |         |   +------+ Projections |
| normalized|         |          | order-list, |
| strict    |         |          | order-feed, |
+-----------+         |          | finance-exp |
                      v          +------+------+
               +-------------+          |
               | Projector   |          v
               | (daemon,    |    +-----------+
               |  lag SLO,   |    | Read store|
               |  replayable)|    | (search)  |
               +-------------+    +-----------+
  (1) freshness label on every read: "updated within 2s"
  (2) nightly reconciliation job: counts + checksums
  (3) projection failures alert and HALT, never skip
```

(1) The freshness contract is a product decision made in the plan, not a side effect. (2) Reconciliation is what turns projection drift from silent to loud. (3) A projector that skips bad events manufactures wrong data; halting on failure is the correct behavior. (4) The replay arrow is the disaster-recovery story; a projection that cannot be rebuilt is a cache with a lie attached.

### 6.8 Decision checklist

<a id="p04-checklist"></a>

- [ ] The read/write asymmetry and the query-shape conflict are shown with load data, not asserted.
- [ ] Every read-your-writes flow is listed, and none of them is served from a projection.
- [ ] The freshness contract per read shape is written as an observable acceptance criterion (R-PLAN-38).
- [ ] Reconciliation, lag alerts, and a tested replay are in the plan as slices, not assumptions (R-PLAN-48).
- [ ] Projections exist only for read shapes that diverge from the write model; CRUD entities are excluded.
- [ ] The command side owns all invariants; the read side owns none.
- [ ] The exit order (which projection retires first) is recorded, and the cheap residue (handler separation) is named as intentional (R-PLAN-53).
- [ ] The proposal survived the recency test: it is not event sourcing by association.

## 7. Pattern 05 - Serverless

<a id="pattern-05"></a>

### 7.1 What it is

<a id="p05-what-it-is"></a>

Serverless architecture runs application code as provider-managed functions (FaaS) wired to managed backing services - queues, databases, storage, auth - so that the team owns code and configuration while the provider owns capacity, scaling, patching, and the eleven o'clock patch window. The unit of deployment shrinks to the function; the unit of scaling becomes the request; the unit of billing becomes the invocation times duration. State does not live in the function: instances are ephemeral, so every durable thing moves to a managed service, which is why the pattern is really "functions plus managed state," and plans that miss that half build functions that quietly lose data.

The pattern's honest characterization is an operations-for-coupling trade. The team stops operating servers and starts operating a dependency graph on someone else's runtime: cold starts, execution timeouts, concurrency ceilings, regional quotas, and SDK versions become the failure taxonomy. Vendor coupling is structural rather than incidental - the runtimes, the trigger model, and often the idioms are provider-specific - so the exit route (section 7.6) is a planning obligation, not a nice-to-have. Within those constraints, the pattern is the fastest route from idea to running event-driven glue that this catalog contains.

### 7.2 When it fits: the forcing functions

<a id="p05-when-it-fits"></a>

1. The workload is spiky or idle-mostly. Nightly jobs, webhook receivers, image processing, periodic reports: load that is near zero most hours and bursts occasionally. The cost model - per invocation versus a constantly-warm server - is the forcing function, and the burst factor must be in the plan's numbers.
2. The work is glue and integration. Transforming a webhook into a database row, resizing an upload, fanning a file into parsers: stateless, short-lived, event-triggered work is the pattern's home turf.
3. The team has no operations capacity and does not want to acquire it. Zero server patching, zero capacity planning, managed queues and databases. For a two-person product team, this buys operability they could not otherwise fund (LAW-P-15 makes that a legitimate smallest-sufficient choice, not a shortcut).
4. Unpredictable load with hard cost caps. Scaling to zero when idle plus per-request billing turns provisioning risk into a meter; a plan that must bound spend while load is unknown fits this naturally.
5. Composability with Pattern 03: functions are natural event consumers, so a broker-centric design gets compute that scales with the queue depth it serves.
6. Prototyping with production discipline. A function behind a flag can carry a real feature experiment with real observability at prototype cost, which aligns with LAW-P-12 (the cheapest experiment that answers the question).

### 7.3 When it does NOT fit

<a id="p05-when-it-does-not-fit"></a>

- Tail latency on the request path is a ranked attribute. Cold starts, downstream cold connections, and provider scheduling jitter put p99 beyond the team's control; interactive paths with strict latency SLOs want warm, owned capacity (Pattern 01 or containers).
- Long-running or streaming work. Execution timeouts and payload limits rule out jobs measured in tens of minutes or websocket-heavy services; the provider's limits, not the team's choices, become the architecture.
- Sustained high load with a flat cost curve. Past a utilization threshold, per-invocation pricing exceeds reserved containers or instances; the cost inversion is real and calculable before committing - put the crossover point in the plan.
- Stateful, low-latency internals: caches, sessions, leaderboards with sub-millisecond access. Ephemeral instances force every state access across a network hop to a managed store.
- Hard vendor-exit requirements or data-sovereignty constraints the provider cannot meet. The exit route exists (below) but it is a rewrite of the runtime shell; if the contract forbids the coupling at all, the pattern is disqualified rather than priced.
- The team cannot debug a distributed trace and has no managed observability budget. Serverless makes debugging strictly harder; a team without the tooling inherits failure mode 3 on day one.

### 7.4 Trade-offs table

<a id="p05-trade-offs"></a>

| Attribute | Effect | Why |
| --- | --- | --- |
| Operability burden | ++ | No servers to patch, scale, or babysit |
| Cost (spiky or idle load) | ++ | Scale-to-zero plus per-invocation billing |
| Cost (sustained load) | - | Pricing inverts past high utilization |
| Time to first value | ++ | Managed everything; the first slice runs in hours |
| Scalability | ++ | Provider scales per request within quota ceilings |
| Latency (p99, request path) | - | Cold starts and scheduling jitter are structural |
| Vendor coupling | -- | Runtimes, triggers, and idioms are provider-specific |
| Debuggability | - | Distributed traces across managed boundaries |
| Statefulness | -- | Instances are ephemeral; all state crosses the network |
| Correctness (limits) | - | Timeouts and payload caps become product constraints |

### 7.5 Failure modes

<a id="p05-failure-modes"></a>

- Cold-start p99 cliffs. Traffic patterns that idle the function produce first-request latencies in the hundreds of milliseconds to seconds; the median looks fine and the tail is the product. Mechanism: instance spin-up cost plus connection re-establishment. Detection: p99 by hour-of-day; provisioned concurrency is the mitigation and belongs in the cost model.
- The vendor-coupled core. Business logic imports provider SDK types, reads environment contract through provider idioms, and the exit becomes a rewrite. Mechanism: no adapter boundary was planned. Detection: a domain module that cannot run against a fake without the provider's SDK on the classpath; Pattern 06's port discipline is the fix.
- Observability gaps by default. Logs scatter across invocations, traces need explicit wiring, and the team discovers this during the first incident. Mechanism: managed does not mean observed. Detection: time-to-diagnose in the first on-call drill; the plan that lists no observability slice has this failure scheduled (R-PLAN-48).
- Fan-out cost amplification. One request triggers a hundred invocations of a slightly-too-slow function, and the bill or the quota absorbs the multiplication. Mechanism: per-invocation billing plus recursive or chatty event design. Detection: cost-per-request anomalies; invocation counts two orders of magnitude above request counts.
- The quota ceiling in production. Concurrency limits or regional quotas, fine in testing, become the hard wall at launch. Mechanism: limits were read as marketing numbers, not as SLO inputs. Detection: a load test against production-like quotas before the launch gate; its absence is the leading indicator.
- Configuration drift between environments. Functions accumulate provider-specific configuration that local development cannot reproduce, so staging passes and production fails, or vice versa. Mechanism: infrastructure-as-code was partial. Detection: a diff of deployed configuration versus repository state; drift findings count the exposure.

### 7.6 Migration path in and out

<a id="p05-migration"></a>

In: start with one stateless, event-triggered unit of work - the nightly export, the webhook receiver - behind the same event contracts the rest of the system uses. Keep business logic in a plain module with thin adapters (the Pattern 06 discipline), so the function is a shell, not the program. Grow the serverless surface only along the spiky/glue boundary; interactive cores stay on owned capacity until a forcing function moves them.

Out: functions become containers on a managed runtime (or plain instances) one function at a time; trigger contracts become queues the container consumes; the managed backing services usually stay, because they were the useful half. The cost of the exit is proportional to how much provider idiom leaked into business logic - the adapter discipline at entry prices the exit at entry time, which is the whole argument for keeping the hexagonal pairing in the same plan.

### 7.7 Annotated sketch

<a id="p05-sketch"></a>

```
  events/webhooks        HTTP                  schedule
      |                   |                       |
      v                   v                       v
 +-----------+      +-----------+         +-----------+
 | Function  |      | Function  |         | Function  |   (1) thin shell:
 | receive-  |      | api-slice |         | nightly-  |       logic lives in
 | webhook   |      |           |         | report    |       a plain module
 +-----+-----+      +-----+-----+         +-----+-----+       (2) no state in
       |                  |                     |             the function
       v                  v                     v
 +-----------+      +-----------+         +-----------+
 | Managed   |      | Managed   |         | Managed   |   (3) state lives in
 | queue     |      | DB        |         | storage   |       managed services
 +-----+-----+      +-----------+         +-----+-----+
       |                                        |
       v                                        v
 +-----------+      +------------------+  +-----------+
 | Function  |      | observability:   |  | DLQ +     |   (4) per-function
 | process   |      | traces wired per |  | alerts    |       quota + cold-
 | queue     |      | function         |  +-----------+       start budgets
 +-----------+      +------------------+
  (5) exit seam: each function swaps to a container
      behind the same queue contract, one at a time
```

(1) The shell discipline is what keeps the exit cheap and the tests fast. (2) Ephemeral instances are a feature only if state never trusted them. (3) The managed services carry the pattern's real value; the functions are their triggers. (4) Cold-start budgets and quota tests belong in the launch gate, not in the postmortem. (5) The queue contract is the exit route made concrete.

### 7.8 Decision checklist

<a id="p05-checklist"></a>

- [ ] The spiky-or-glue workload profile is shown with burst-factor data, and the cost model includes the sustained-load crossover.
- [ ] No ranked-attribute p99 target on the request path depends on function warmth.
- [ ] No job exceeds provider timeout or payload limits; long work is split or disqualified.
- [ ] Business logic is isolated from provider SDKs behind adapters (Pattern 06 pairing), verified by a fake-runtime test.
- [ ] An observability slice (traces, cost alerts, DLQs) ships with the first function, not after it (R-PLAN-48).
- [ ] Quota and concurrency limits are load-tested before the launch gate, and cold-start mitigation is in the cost model.
- [ ] The vendor-coupling consequences are stated in the decision record, with the exit route named per function (R-PLAN-25).
- [ ] Infrastructure-as-code covers configuration, and an environment-drift check exists in CI.

## 8. Pattern 06 - Hexagonal architecture (ports and adapters)

<a id="pattern-06"></a>

### 8.1 What it is

<a id="p06-what-it-is"></a>

Hexagonal architecture (ports and adapters) places the domain core - the business rules, and nothing else - at the center, and defines the rest of the system as adapters that plug into ports. A port is an interface the core owns and words: an outbound port (`PaymentGateway`) says what the core needs; an inbound port (`CheckoutUseCase`) says what the core offers. Adapters - HTTP controllers, database repositories, vendor SDK clients, message consumers, in-memory fakes - implement or call those ports. The dependency rule is the pattern's spine: source dependencies point inward, from adapters to core, never the reverse, so the core compiles and tests with zero infrastructure on its classpath.

The pattern's practical yield is threefold, and all three are testable claims a reviewer can check. The core tests run in milliseconds against in-memory adapters, so behavior coverage is cheap enough to actually write (R-PLAN-39's preference for automated verification becomes realistic). Vendors and delivery mechanisms become swappable without touching rules: the second payment provider, the second transport, the third-party API that got replaced - these are new adapters, not core surgery. And the core documents itself in the domain's vocabulary, because ports are written in business terms by construction. The pattern is often paired with layered structure (Pattern 01) or microservices (Pattern 02); it says nothing about deployment and everything about dependency direction, which is why plans that confuse it with a deployment decision misprice it entirely.

### 8.2 When it fits: the forcing functions

<a id="p06-when-it-fits"></a>

1. The domain rules are the asset and they must be verifiable in isolation. Pricing, eligibility, scheduling, matching, rate calculation: if a bug in the rules costs money and the rules are buried in framework code, the hexagon is the cheapest escape, because rule tests stop requiring a database to run.
2. A vendor will be replaced, or a second one added. Payment providers, identity providers, SMS gateways, tax engines: the forcing function is a known or probable vendor transition, and the port is the seam that makes the transition a cutover rather than a hunt (R-PLAN-26 prices this reversibility directly).
3. Multiple delivery mechanisms serve one core. The same rules invoked from HTTP, a CLI, a batch job, and a queue consumer: the inbound ports are the contract that keeps four thin adapters from becoming four divergent rule implementations.
4. Third-party APIs are flaky, throttled, or sandboxes-only. A port with a fake adapter lets development and CI run without the vendor, which converts "the sandbox is down" from a blocker into a non-event (`../examples/planning-case-library.md`, Case 05, is the worked integration case).
5. Framework migration is plausible within the product's lifetime. Web framework rewrites are famously expensive precisely because rules and framework interleave; the hexagon is the structural insurance, and its premium is the indirection it adds.
6. Agent and tool ecosystems: when LLM-driven agents or external integrations will invoke core capabilities programmatically, the use-case ports are already the tool definitions waiting to happen.

### 8.3 When it does NOT fit

<a id="p06-when-it-does-not-fit"></a>

- The application is CRUD over a database. There is no domain core to protect - the rules are "store it and show it" - so every port is a pass-through and the pattern is ceremony with a per-feature tax (LAW-P-10). Layered structure (Pattern 01) serves CRUD better and cheaper.
- The team has never seen the pattern and the codebase is small. The indirection cost is real: more files, more mapping, one more concept per boundary. Small teams reach the payoff at the second delivery mechanism or the second vendor; before that, it is overhead.
- Throwaway or prototype code with a known expiry. The insurance is priced for assets that will live; a two-week experiment does not need the premium.
- The framework provides the architecture and the domain is thin glue around it. Fighting the framework to fake a hexagon produces the leaky-port failure mode at double cost.
- Reporting and analytics pipelines where the transformations are the domain. Here the "core" is data flow, and Pattern 07 (pipeline) is the honest structure; a hexagon wrapped around SQL scripts is a tangle with extra steps.

### 8.4 Trade-offs table

<a id="p06-trade-offs"></a>

| Attribute | Effect | Why |
| --- | --- | --- |
| Testability of rules | ++ | In-memory adapters; no infra on the core classpath |
| Vendor replaceability | ++ | Swap adapters; contracts already exist |
| Framework independence | ++ | The core outlives the web framework |
| Onboarding clarity | + | Ports are a readable map of what the system offers and needs |
| Upfront structural cost | - | More files, more mapping, one more concept per boundary |
| Indirection for small domains | - | Pass-through ports on CRUD code are pure tax |
| Delivery speed (early) | - | The first slice pays the pattern's setup cost |
| Delivery speed (later) | ++ | Rule changes stop requiring infra scaffolding |
| Deployment | 0 | Says nothing about deployment; pairs with 01, 02, or 07 |
| Correctness | ++ | Rule coverage is cheap enough to be real, not nominal |

### 8.5 Failure modes

<a id="p06-failure-modes"></a>

- Leaky ports. Framework DTOs, ORM entities, or vendor types appear inside the core, and the dependency rule survives in name only. Mechanism: adapters were added around code that never stopped touching infrastructure. Detection: the core's imports - any framework package in the domain module is a finding a script can produce.
- The anemic hexagon. Ports exist, the "core" is pass-through orchestration, and the real rules live in the adapters the pattern was supposed to isolate. Mechanism: the pattern was adopted as folder structure without asking where the rules actually are. Detection: use-case classes that only delegate; rule logic found in controllers or repository callbacks.
- Port explosion. One port per use case with exactly one adapter and no fake, each a forwarding exercise. Mechanism: the pattern applied per-method instead of per-boundary. Detection: ports with a single implementation and zero in-memory substitutes; the ratio should be near zero.
- The inverted dependency. Infrastructure defines the interface and the core consumes it - the adapter owns the contract - so the "swap the vendor" property evaporates while the file count stays. Mechanism: dependency inversion was implemented backwards, usually by generating clients from vendor specs. Detection: who owns the interface file; if the vendor's codegen owns it, the port is theirs, not the core's.
- Testing theater. In-memory fakes exist but diverge from real adapter behavior - the fake accepts what the real gateway rejects - so green core tests coexist with integration failures. Mechanism: fakes were written once and never reconciled with reality. Detection: contract tests running the same scenarios against fake and real adapters; a divergence report is the check (R-PLAN-41).

### 8.6 Migration path in and out

<a id="p06-migration"></a>

In: do not start with the folder structure; start with the messiest single boundary - usually the vendor SDK or the persistence of the most rule-heavy feature. Write characterization tests around the current behavior (R-PLAN-10), extract the port that the rules wish existed, wrap the existing implementation as the first adapter, and add the in-memory fake as the second. One boundary converted end to end teaches the team the pattern; the rest convert at refactor pace, each one individually shippable (R-PLAN-27). The wrap, do not rewrite order keeps behavior verifiable at every step and is the difference between a two-week extraction and a quarter-long archaeology project.

Out: when the domain thins - a product area becomes CRUD, or a vendor stabilizes into plumbing - collapse the hexagon locally: inline single-adapter ports that no longer buy testability or replaceability, and keep the dependency rule only where it still protects rules. The pattern exits per-boundary, which is its quiet advantage over deployment patterns: no cutover, no big bang, and the decision record can retire one port at a time with a one-line ADR (R-PLAN-57 puts the review date on exactly this kind of reversible retreat).

### 8.7 Annotated sketch

<a id="p06-sketch"></a>

```
                    +--------------------------------+
   HTTP adapter --> |  inbound port:                 |
   (controllers)    |  CheckoutUseCase               |
                    |      |                         |
                    |      v                         |
                    |  +------------------------+    |
   CLI adapter ---> |  |   DOMAIN CORE          |    |
   (batch jobs)     |  |   pricing, eligibility,|    |
                    |  |   order rules          |    |   (1) zero infra
   Queue adapter -> |  +----+-------------+-----+    |       imports in
   (events)         |       |             |          |       the core
                    |       |             |          |
                    |  outbound ports:      |          |
                    |  PaymentGateway   OrderRepository
                    |       |             |          |
                    +-------+-------------+----------+
                            |             |
             +--------------+--+      +---+----------+
             | Stripe adapter  |      | Postgres     |   (2) adapters
             | (real vendor)   |      | adapter      |       implement
             +-----------------+      +--------------+       core-owned
             +-----------------+      +--------------+       ports
             | FakeGateway     |      | InMemory     |   (3) fakes run
             | (tests, no net) |      | repo (tests) |       in ms, no net
             +-----------------+      +--------------+
   (4) contract tests: same scenarios against fake and real
```

(1) The core's import list is the pattern's proof: nothing from any framework or vendor appears there. (2) Adapters are the only places a vendor name is spoken aloud. (3) The fake pair is what makes rule coverage cheap enough to be real. (4) Contract tests reconcile fakes with reality and are the defense against testing theater. (5) A new vendor is a new adapter plus a cutover flag - the property the pattern was chosen for.

### 8.8 Decision checklist

<a id="p06-checklist"></a>

- [ ] The domain rules are named, and at least one forcing function (rule-heavy asset, vendor transition, multiple delivery mechanisms) is demonstrated.
- [ ] The core's dependency-freedom claim is verifiable by a script (import check), and the check is in CI.
- [ ] Ports are cut per boundary, not per method; single-adapter, no-fake ports are treated as findings.
- [ ] The core owns every port interface; codegen- or vendor-owned interfaces are disallowed (R-PLAN-22).
- [ ] Contract tests reconcile fakes with real adapters (R-PLAN-41), and the first one ships with the first port.
- [ ] The entry plan converts one boundary end to end before promising the rest (R-PLAN-31).
- [ ] The exit is local and reversible: ports may be inlined as domains thin, with review dates (R-PLAN-57).
- [ ] For a CRUD-heavy product area, the honest alternative (Pattern 01 without ports) was priced and rejected in the record (R-PLAN-58).

## 9. Pattern 07 - Pipeline architecture

<a id="pattern-07"></a>

### 9.1 What it is

<a id="p07-what-it-is"></a>

Pipeline architecture organizes processing as a sequence of stages - or a directed acyclic graph of them - where data flows from stage to stage and each stage consumes an input schema and produces an output schema, owning no state between invocations. ETL jobs, media transcoding, document ingestion, build systems, and enrichment chains are the natural instances. The pattern's properties are what make it distinct from "a long function": each stage is independently runnable and testable against its contract; a failed run resumes from checkpoints rather than from zero; and per-stage metrics give observability the long function never had.

Three design commitments define the pattern in practice. The stage contract: every boundary is a declared schema, versioned, so a stage can be replaced or parallelized without guessing what the neighbors send. Idempotency and checkpointing: re-running a stage on the same input produces the same result, and progress is recorded so crashes resume instead of duplicating. Backpressure: a slow stage slows its producer rather than accumulating unbounded memory, which is the difference between a pipeline and a memory leak with stages. Where Pattern 03 (event-driven) carries facts between teams' systems, the pipeline pattern is the same idea pointed at data transformation: the stages are steps of one computation, not owners of business capabilities, and the plan should not confuse the two because their failure modes barely overlap.

### 9.2 When it fits: the forcing functions

<a id="p07-when-it-fits"></a>

1. The product is data transformation. Import/export, sync from external sources, media processing, document parsing, warehouse loading: when the domain is "bytes in, different bytes out," stages are the honest decomposition and the throughput attribute is what the plan ranks.
2. Runs must resume, not restart. A six-hour batch that dies at step five and starts over is a scheduling disaster; checkpoints and idempotent stages convert it into a five-minute resume. If the job duration is in hours, this forcing function alone justifies the structure.
3. Stages have divergent resource profiles. Parsing is CPU-bound, enrichment is I/O-bound, rendering is memory-bound; stage independence lets each scale and run on the right hardware instead of one process sizing for the worst stage.
4. Parallelism is natural. Record-level parallelism across a DAG (fan-out stages, aggregating stages) is the throughput story; the pattern gives parallelism a shape instead of threads sprinkled through one script.
5. Lineage and debugging obligations exist. Data teams must answer "which run produced this output, from which input, with which code"; per-stage artifacts and metrics are how the answer exists at all.
6. The flow grows by inserting steps. Compliance adds a redaction stage, product adds an enrichment stage: with contracts, insertion is local; in a monolithic script, insertion is surgery on the middle of the file (LAW-P-02 favors growing the structure this way).

### 9.3 When it does NOT fit

<a id="p07-when-it-does-not-fit"></a>

- The interaction is request/response and interactive. A user waiting for the answer cannot be served by a batch pipeline's resume semantics; latency-ranked interactive flows want Patterns 01 or 02, with the pipeline reserved for their side effects.
- The flow has human decisions mid-stream or per-entity state machines. Approval workflows, order lifecycles, anything where the next step depends on evolving entity state: that is orchestration (Pattern 03's orchestrator) or plain domain code, not a pipeline; forcing it into stages produces state smuggled through data files.
- The transformation is one function. A fifty-line script does not need stage contracts, checkpointing, or a runner; the pattern's setup cost swamps a small job (LAW-P-10).
- Stages would share mutable state. The pattern assumes statelessness between stages; a design that needs a shared cache mutated by multiple stages is fighting the structure and should either merge those stages or move the shared state into a store with its own stage.
- The data volume is trivial but the schedule is complex. Orchestration needs (run weekly, retry on Tuesdays) do not require pipeline structure; a cron job and a function cover it, and the pipeline vocabulary would be ceremony.

### 9.4 Trade-offs table

<a id="p07-trade-offs"></a>

| Attribute | Effect | Why |
| --- | --- | --- |
| Throughput | ++ | Parallel stages; divergent resources per stage |
| Restartability | ++ | Checkpoints resume; idempotency makes retries safe |
| Stage testability | ++ | Each stage runs against its schema contract alone |
| Observability | ++ | Per-stage metrics, per-run artifacts, lineage |
| End-to-end latency | - | Queues and checkpoints add overhead per hop |
| Schema evolution cost | - | Every boundary change is a versioned migration |
| Storage cost | - | Intermediate artifacts persist between stages |
| Statefulness | -- | Shared mutable state has no home; design must route around it |
| Team fit (data-leaning) | ++ | Matches how data engineers already think |
| Modifiability (insert steps) | ++ | New stages slot in at contract boundaries |

### 9.5 Failure modes

<a id="p07-failure-modes"></a>

- Schema drift between stages. A producer adds a field or changes a type, a downstream stage misreads it, and the failure surfaces as corrupted output hours later. Mechanism: contracts declared but not enforced at the boundary. Detection: contract tests per stage in CI; a registry of stage schemas with compatibility rules; the absence of both is the leading indicator.
- The hot stage. One stage is three times slower than its neighbors, queues grow unbounded, memory climbs, and the run dies far from the cause. Mechanism: no backpressure and no per-stage budget. Detection: queue depth per edge; stage duration distribution versus its budget.
- Silent partial failure. A stage dies halfway, a retry reprocesses records that already landed, and output contains duplicates - or, worse, a non-idempotent stage double-applies its transformation. Mechanism: idempotency assumed, never tested. Detection: row counts and checksums per run; a redrive test that runs each stage twice on the same input.
- Pipeline sprawl. Each new requirement spawns a near-copy of an existing pipeline; twenty pipelines do the same five transformations with drift between them. Mechanism: no shared stage library and no registry. Detection: duplicate stage names across pipelines with diverging code; lineage documentation that only one person can produce.
- Poison-record blockage. One malformed record fails the batch forever; the retry loop burns the schedule without progress. Mechanism: no dead-letter path for individual records. Detection: batch retries without row-progress movement; the DLQ-per-stage pattern absent from the design.
- Checkpoint loss. The runner's state (which offsets completed) lives on the same disk or the same process as the work, so a node failure loses resume information. Mechanism: checkpointing treated as local bookkeeping. Detection: a chaos test that kills the runner mid-run and measures whether resume works; the test missing is the finding.

### 9.6 Migration path in and out

<a id="p07-migration"></a>

In: from a monolithic script or job, cut along natural data shapes - where the record format changes, a stage boundary exists. The first cut is two stages with an explicit contract and a checkpoint between them; prove resume on a deliberately killed run before adding a third stage. Stage contracts start as schema files with CI contract tests (R-PLAN-41), and the shared stage library starts as the second pipeline that reuses its first stage - not as an abstraction built in advance. If the team is also adopting Pattern 03's broker for cross-system facts, keep the two vocabularies distinct in the plan: stages for one computation, events for facts between owners.

Out: collapse a pipeline whose stages shrank back into one function or one job, keeping the idempotency and the resume test if the run is still long enough to need them. Graduate a batch pipeline into a streaming one stage by stage - replacing batch boundaries with a stream processor's offsets - only when latency between input and availability becomes a ranked requirement, because the streaming variant spends the batch variant's simplicity. Both exits are per-pipeline and reversible, which the decision record should state explicitly (R-PLAN-25).

### 9.7 Annotated sketch

<a id="p07-sketch"></a>

```
 +--------+   +-----------+   +-----------+   +----------+   +--------+
 | source |-->| extract   |-->| validate  |-->| transform|-->| load   |
 | (S3)   |   | stage     |   | stage     |   | stage    |   | stage  |
 +--------+   +-----+-----+   +-----+-----+   +----+-----+   +---+----+
                    |               |     (2)       |            |
             (1) artifact   contract test     (3) fan-out    (4) DLQ:
                 + manifest in CI           to 8 workers    poison rows
                    |               |               |            |
                    v               v               v            v
              [per-run]      [schema v2]     [aggregation]  [dead-letter
               lineage       in registry     stage joins]    table + alert]
  (5) checkpoints: offsets per stage; kill-test proves resume
  (6) backpressure: slow transform throttles extract, queue caps
  (7) per-stage metrics: rows in/out, duration, error rate, lag
```

(1) The manifest ties outputs to inputs and code versions; it is what lineage obligations are paid with. (2) The contract test runs the neighbor's real scenarios against the declared schema in CI, not in production. (3) Fan-out is where throughput lives; the aggregation stage is where skew failures live - watch both. (4) Poison records go to the DLQ with an alert, never back into the retry loop. (5) The kill test is the resume story's verification; without it, checkpoints are aspiration. (6) Bounded queues are the difference between backpressure and an OOM. (7) Per-stage metrics are the observability payoff the long function never provided.

### 9.8 Decision checklist

<a id="p07-checklist"></a>

- [ ] The transformation profile (volume, duration, divergence of stage resources) is shown with data.
- [ ] Every stage contract is a versioned schema with a CI contract test (R-PLAN-41).
- [ ] Idempotency is proven per stage by a double-run test, not assumed.
- [ ] Checkpoint state is durable and separate from workers, and a kill-and-resume test is in the verification plan.
- [ ] Every stage has a dead-letter path for individual records with an alert (R-PLAN-21).
- [ ] Per-stage metrics (rows, duration, errors) are part of the first slice, not a later hardening phase (R-PLAN-48).
- [ ] Shared mutable state between stages has no home in the design; if it exists, the stages are merged or the state becomes a store.
- [ ] The exit route (collapse to a job, or graduate to streaming) is written with the trigger that would invoke it.

## 10. Pattern 08 - Plugin architecture

<a id="pattern-08"></a>

### 10.1 What it is

<a id="p08-what-it-is"></a>

Plugin architecture is a core system with declared extension points: the core defines a stable extension interface (the SPI - service provider interface), a registry that discovers plugins, a lifecycle (register, configure, enable, disable, upgrade), and usually isolation machinery - permissions, sandboxes, or process boundaries - especially when third parties ship code. Plugins add capabilities without editing the core, and the core's team does not need to know each plugin's internals. The pattern is how IDEs, content management systems, e-commerce platforms, and CI servers grow ecosystems: the extensibility is the product, not a convenience.

The pattern's price is concentrated in one place: the core API becomes a contract with strangers, and contracts with strangers are forever in the way ordinary internal interfaces are not. Every SPI signature change is a compatibility event across an ecosystem the core team cannot see; every capability exposed is attack surface; every plugin dependency is a version the core does not control. Plans adopting this pattern must therefore budget API governance (deprecation policy, compatibility testing, versioned SPI) as a first-class slice, because the failure modes below all trace to treating the SPI as an internal detail that happened to be load-bearing.

### 10.2 When it fits: the forcing functions

<a id="p08-when-it-fits"></a>

1. Extensibility is the value proposition. Customers or an ecosystem must add behaviors the core team will never write - integrations, custom steps, themes, domain packs. The forcing function is demand: a roadmap item shaped like "let others build," backed by named external parties or paying tiers, not a hypothetical ecosystem.
2. Variants diverge per deployment. Each customer or product line needs different steps in the middle of a shared flow (per-tenant pricing rules, per-market tax logic, per-site content processors). Plugins convert combinatorial forking of the codebase into configuration plus local extensions.
3. Compliance or licensing requires controlled extension. A regulated core that must be certified as shipped, plus customer-specific behavior that must not modify the certified artifact: the plugin boundary is the boundary between the certification scope and the customization.
4. Release cadences must decouple. The core ships monthly; a partner's integration ships on their calendar. A versioned SPI with compatibility guarantees makes two cadences survivable; a shared codebase does not.
5. Experimental features need cheap exits. A plugin can carry a speculative feature through its experimental period and be retired whole, which prices speculation correctly (LAW-P-11's reversibility, applied at feature granularity).
6. The team distribution matches the boundary. Plugin authors are closer to the domain they extend (marketplace sellers know their pricing) than the core team ever will be; Conway's Law (LAW-P-01) cuts toward the same structure.

### 10.3 When it does NOT fit

<a id="p08-when-it-does-not-fit"></a>

- One team, one product, no external authors. If the extension points have exactly one future user - the core team next quarter - the pattern buys ecosystem machinery nobody will use (LAW-P-10). Use ordinary interfaces and a good module boundary (Pattern 01) instead.
- The core API is still unstable. An SPI published over a moving core breaks every plugin every release, and ecosystems die by exactly that treadmill. The forcing function is a stable core; without one, the plan is premature by definition.
- Hot paths where isolation overhead is priced in microseconds. Dynamic dispatch, permission checks, and sandboxing costs are small per call but fatal when multiplied across a tight loop; extension points belong at coarse boundaries.
- The security posture cannot host untrusted code. Third-party plugins with broad API access are a privilege-escalation surface; if the team cannot commit to isolation (sandboxing, permissioning, review), the third-party variant of the pattern is disqualified, though the first-party variant (internal plugins) may still stand.
- The extension need is really configuration. If every "plugin" anyone can name is a table of values, configuration - not code - is the right mechanism, and the pattern is an expensive way to store rows.

### 10.4 Trade-offs table

<a id="p08-trade-offs"></a>

| Attribute | Effect | Why |
| --- | --- | --- |
| Extensibility | ++ | Capabilities are added without touching the core |
| Core stability required | ++ | The SPI is a contract; compatibility is a release gate |
| Ecosystem growth | ++ | Third parties build what the core team cannot |
| Security surface | -- | Every exposed capability is attack surface |
| Performance (hot paths) | - | Isolation and indirection costs multiply in tight loops |
| Upgrade coordination | -- | Core upgrades must respect plugin compatibility windows |
| API evolution cost | -- | SPI changes are deprecation events, not refactors |
| Debuggability | - | Faults cross the boundary; blame needs isolation machinery |
| Time to first value | - | SPI, registry, and lifecycle precede the first plugin |
| Correctness (third-party) | - | The core inherits other people's bugs at the boundary |

### 10.5 Failure modes

<a id="p08-failure-modes"></a>

- The breaking-change treadmill. The core evolves casually, plugins break each release, plugin authors stop updating, and the ecosystem rots into abandoned code. Mechanism: the SPI was treated as an internal interface. Detection: count of plugins failing per core release; the absence of a compatibility test suite is the leading indicator.
- Dependency hell between plugins. Two plugins require conflicting versions of a shared library, and the host cannot satisfy both. Mechanism: no isolation between plugin dependency spaces. Detection: support tickets of the form "plugin A breaks after installing plugin B"; a classloader or process-isolation gap in the design.
- The de facto core plugin. One plugin - usually the first, usually written by the core team - becomes load-bearing for basic operation, and the "extensible" system cannot run without it. Mechanism: a product decision was implemented as a plugin because the seam existed. Detection: plugin disable testing - disable each plugin in staging; a disable that breaks the product marks the boundary between extension and core.
- The over-privileged plugin. A third-party plugin uses a general-purpose API to reach data its purpose never needed, and a compromised or buggy plugin exfiltrates or corrupts. Mechanism: permissions were all-or-nothing. Detection: permission grants audited per plugin against its declared purpose; the audit's absence is the finding.
- The orphaned lifecycle. Plugins register handlers on enable and nothing releases them on disable; listeners, timers, and caches accumulate until "disable and re-enable" is a restart in disguise. Mechanism: lifecycle defined only forward. Detection: a disable-then-enable soak test leaking resources; memory growth across cycles.
- The frozen core trap. Fear of breaking the ecosystem freezes the SPI, and needed core evolution is smuggled in as plugin-only features until the core atrophies. Mechanism: no versioned evolution policy (parallel SPI versions, deprecation windows). Detection: core roadmap items blocked by SPI compatibility; the deprecation policy's absence.

### 10.6 Migration path in and out

<a id="p08-migration"></a>

In: harvest the seams the code already has - strategy interfaces, event hooks, template methods that variants already override - and promote the most-stable one to the first versioned SPI point, with the registry and lifecycle machinery scoped to that one point. Ship the SPI with two things on day one: a compatibility test suite that runs a canonical example plugin, and a deprecation policy that says how long old SPI versions live. First-party plugins (the team's own) populate the registry before third parties are invited, which proves the lifecycle under controlled conditions. The first external plugin is the gate for opening the ecosystem; treat its onboarding as the pattern's real first slice (R-PLAN-31).

Out: absorb a plugin back into the core when it becomes de facto core (failure mode 3), announcing the absorption as a deprecation with a migration window per the SPI policy. Retire the whole pattern when no external authors ever arrived: fold the plugins in, delete the loader, and keep the interfaces as ordinary module boundaries. Because plugins are enabled and disabled at runtime, the exit is unusually cheap for a pattern of this size - provided the disable path was tested, which is why failure mode 5's test belongs in the entry plan, not in the exit plan.

### 10.7 Annotated sketch

<a id="p08-sketch"></a>

```
 +-----------------------------------------------------------------+
 |  CORE (versioned releases, compatibility-gated)                 |
 |                                                                 |
 |  +----------------+   +-------------------+   +--------------+  |
 |  | SPI v1         |   | plugin registry   |   | lifecycle    |  |
 |  | (stable iface, |   | (discover, order, |   | (enable,     |  |
 |  |  deprec policy)|   |  resolve deps)    |   |  disable)    |  |
 |  +-------+--------+   +---------+---------+   +------+-------+  |
 +----------|----------------------|---------------------|--------+
            |                      |                     |
     +------v------+        +------v------+       +------v------+
     | plugin:     |        | plugin:     |       | plugin:     |
     | tax-US      |        | pricing-    |       | 3rd-party   |
     | (1st party) |        | rules-A/B   |       | connector   |
     +------+------+        +------+------+       +------+------+
            |                      |                     |
            v                      v                     v
      [core service]        [feature flags]      [sandbox: perms,
                                                  timeouts, quota]
  (1) SPI compatibility suite runs every core release
  (2) disable test: core must run with any plugin absent
  (3) third-party plugins run least-privilege, never inside trust
```

(1) The compatibility suite is the treadmill's antidote; it is cheap insurance on the pattern's largest liability. (2) The disable test is what separates extensions from accidental core. (3) The sandbox boundary is where the security surface is contained; least privilege per plugin is the design rule, enforced not promised. (4) The registry makes plugin order and conflicts explicit, which dependency hell otherwise decides at runtime.

### 10.8 Decision checklist

<a id="p08-checklist"></a>

- [ ] Named external authors or divergent-deployment variants back the extensibility claim; the hypothetical ecosystem is not evidence.
- [ ] The core API section that becomes the SPI is declared stable, with a compatibility suite in CI per release.
- [ ] A deprecation and SPI versioning policy exists before the first external plugin (R-PLAN-53).
- [ ] Plugin isolation matches threat model: first-party may use in-process interfaces; third-party gets sandboxing, permissions, and quotas.
- [ ] The disable test (core runs with any plugin absent) is in the verification plan.
- [ ] Hot-path placement is checked: extension points sit at coarse boundaries, not inner loops.
- [ ] Lifecycle covers enable, disable, and upgrade with resource release verified by a soak test.
- [ ] The exit route is written: absorption policy for de facto core plugins, and the retirement plan if no ecosystem forms (R-PLAN-57).

## 11. Pattern 09 - Multi-tenant silo

<a id="pattern-09"></a>

### 11.1 What it is

<a id="p09-what-it-is"></a>

In a multi-tenant system, the tenancy question - how completely is one customer's data and traffic separated from another's - is itself an architectural decision, and the silo is its strongest answer: each tenant gets its own deployment stack, its own database, and often its own network perimeter, with a control plane that provisions, configures, and monitors tenant stacks. The application code is shared; the runtime is not. One customer's load spike, migration, or breach is contained by construction, not by discipline.

The silo is not a variant of "how we store rows" but a deployment and operations commitment: N tenants means N databases to patch, N stacks to monitor, N upgrade paths to orchestrate, and a provisioning pipeline that can create a complete, compliant tenant environment automatically. The pattern's honest summary is that it converts isolation problems into automation problems - if the automation is real, the operations cost is a staffing line item; if the automation is aspirational, the operations cost is every engineer's week (failure modes 1, 2, and 4 below are automation debts wearing operations costumes). The pool (Pattern 10) and hybrid (Pattern 11) are the other answers, and the three should be decided together as one decision with a shared vocabulary.

### 11.2 When it fits: the forcing functions

<a id="p09-when-it-fits"></a>

1. A named tenant class demands contractual isolation. Enterprise, government, or regulated customers whose procurement requires dedicated infrastructure, named per-tenant SLAs, or contractual "your data does not share a database with other customers" language. The forcing function is a contract clause, in writing, from sales or legal.
2. Data residency or per-region compliance is per-tenant. Tenants that must live in specific jurisdictions, with tenant-specific encryption keys or audit scopes, get clean answers when their stack is theirs.
3. Tenant load diverges by orders of magnitude. One tenant's batch window or Black Friday cannot be allowed to degrade another's latency; per-tenant capacity is the structural fix where pooling would need elaborate noisy-neighbor machinery (Pattern 10's mitigation section covers the alternative).
4. Per-tenant customization extends to operations, not just code. Tenant-specific maintenance windows, upgrade rings, version pinning, or custom integrations tested in isolation before the tenant's cut-over.
5. Breach blast radius is priced per tenant. A compromise of one tenant's stack must not yield lateral movement into another's; the isolation boundary is the security argument, and threat modeling (R-PLAN-21) should name it.
6. Tenant lifecycle events are rare and high-value. Onboarding dozens of enterprise tenants per year, not thousands: the provisioning cost amortizes over few, large accounts.

### 11.3 When it does NOT fit

<a id="p09-when-it-does-not-fit"></a>

- The tenant base is long-tail. Hundreds or thousands of small tenants each paying little: N stacks costs more than the tenants pay, and the pattern's economics invert. Pool (Pattern 10) is the honest answer for the long tail.
- The product needs cross-tenant aggregation as a feature. Benchmarking, anonymized analytics, shared marketplaces: silos make "across all tenants" queries a federation problem the product must then live with.
- The team cannot commit to provisioning automation from day one. Manual tenant setup scales to maybe ten tenants, then becomes the bottleneck and the drift source; the pattern without automation is a snowflake generator.
- The team is small and the product is pre-product-market-fit. Per-tenant operations is a second product the team would be implicitly founding; LAW-P-15 points to pool or single-tenant-until-forced.
- The isolation claim is really a preference without a contract, a compliance driver, or a load-divergence measurement behind it. This is the constituency test from section 2 applied to tenancy: who wants the isolation, and who operates it?

### 11.4 Trade-offs table

<a id="p09-trade-offs"></a>

| Attribute | Effect | Why |
| --- | --- | --- |
| Isolation (data, load, blast radius) | ++ | Separate stacks and stores, by construction |
| Compliance and residency | ++ | Per-tenant keys, regions, audit scopes |
| Per-tenant SLA and customization | ++ | Rings, windows, versions per tenant |
| Cost per tenant | -- | N stacks, most underutilized at small load |
| Operations automation requirement | -- | Provisioning, patching, upgrades must be robotic |
| Cross-tenant analytics | -- | Aggregation becomes federation |
| Onboarding time | - | Full stack provisioning per tenant |
| Upgrade consistency | - | Rings drift; last ring lags (failure mode 2) |
| Scalability (per tenant) | ++ | Scale the tenant, not the fleet |
| Team fit | - | Needs an operations-minded platform capability |

### 11.5 Failure modes

<a id="p09-failure-modes"></a>

- Snowflake tenants. Each tenant stack has hand-applied differences - a config someone changed in a console during an incident - and upgrade tooling no longer applies cleanly. Mechanism: manual changes outside the provisioning pipeline. Detection: a drift audit comparing declared tenant configuration to observed; the audit's absence is the leading indicator.
- Upgrade-ring starvation. Tenants are moved through upgrade rings, the last ring never completes because someone always objects, and the fleet spans three versions with three bug sets. Mechanism: no ring policy with forced progression. Detection: version histogram across tenants; a ring stuck beyond its window is a finding (R-PLAN-51 arms the trigger).
- Orphaned tenants. Churned customers' stacks keep running and billing because offboarding was never automated. Mechanism: lifecycle defined only forward (the plugin pattern's failure mode 5 in tenancy clothing). Detection: cost-per-tenant against active-contract list; the reconciliation job missing is the finding.
- The manual provisioning cliff. Tenant number twenty takes a week of clickwork, onboarding promises slip, and sales stops selling the tier the architecture serves. Mechanism: automation deferred until "there are enough tenants to justify it." Detection: onboarding lead time trend; the plan that contains no provisioning slice has this failure scheduled (R-PLAN-48).
- Per-tenant capacity misallocation. Stacks sized at onboarding never resized as tenants grow or shrink; half the fleet is idle capacity and the other half is throttling. Mechanism: capacity is a one-time decision per tenant. Detection: utilization per stack; the resize runbook missing is the finding.
- The analytics exclusion. The product roadmap wants cross-tenant features the silos structurally forbid, and the architecture becomes the reason the roadmap slips. Mechanism: the tenancy decision was made without listing cross-tenant product requirements. Detection: a roadmap review against the tenancy decision record; the mismatch is the finding.

### 11.6 Migration path in and out

<a id="p09-migration"></a>

In: from a pool (Pattern 10), carve out the first tenant whose contract, load profile, or residency requirement names the silo. The carve is a migration project with its own register (`../examples/risk-register-cases.md`, Case 03 shape): extract the tenant's data, stand up the template stack, cut over behind a freeze window, and verify with reconciliation counts. The template stack must be built from the provisioning code, not from a hand-built "example" - the first silo is where the automation discipline gets established, and skipping it there guarantees failure mode 4 at scale.

Out: consolidate tenants back into a pool when their contracts lapse or their isolation drivers disappear; the consolidation is the carve in reverse, and it is per-tenant, reversible, and boring if the template stack and the provisioning pipeline are honest. The mixed end state is Pattern 11 (hybrid), which is less a migration and more the steady state most serious multi-tenant products reach - the plan should say explicitly whether silo is the destination or the first step toward hybrid (R-PLAN-25).

### 11.7 Annotated sketch

<a id="p09-sketch"></a>

```
                     +-------------------------------+
   tenant admins --->| CONTROL PLANE                 |
   (onboard, config) | provisioning, rings, billing, |
                     | drift audit, per-tenant SLOs  |
                     +---+----------+----------+----+
                         |          |          |    (1) all changes
              +----------v+   +-----v----+ +---v------+   flow through
              | TENANT A  |   | TENANT B | | TENANT C |   provisioning
              | stack     |   | stack    | | stack    |   (2) rings: canary
              | app v2.4  |   | app v2.4 | | app v2.3 |       -> early ->
              +-----+-----+   +-----+----+ +-----+----+       general
                    |               |            |    (3) per-tenant
              +-----v-----+   +-----v----+ +-----v----+   keys, region,
              | tenant DB |   | tenant DB| | tenant DB|       audit scope
              | (own keys)|   | (own)    | | (own)    |
              +-----------+   +----------+ +----------+
  (4) cross-tenant features require federation: plan them or drop them
  (5) offboarding is automated and reconciled with billing
  (6) utilization per stack feeds resize; idle stacks are findings
```

(1) The provisioning pipeline is the pattern's spine; every failure mode in 11.5 traces to something bypassing it. (2) The ring policy with forced progression is what keeps the fleet versionable. (3) Per-tenant keys and audit scopes are the compliance payoff the pattern is chosen for. (4) The federation line is the honest label on the pattern's biggest product cost. (5) and (6) are the lifecycle and capacity disciplines that keep the fleet's cost curve sane.

### 11.8 Decision checklist

<a id="p09-checklist"></a>

- [ ] A written contractual, compliance, or residency requirement names the tenants who need isolation - not a general enterprise preference.
- [ ] Tenant count at target scale is small enough that per-tenant cost is priced in the business model.
- [ ] Provisioning automation is a slice in this plan with its own verification (a tenant created end to end by pipeline), per R-PLAN-48.
- [ ] Drift audit, ring policy, offboarding automation, and resize runbook are named artifacts with owners (R-PLAN-45).
- [ ] Cross-tenant product requirements are listed, and each has a federation design or is explicitly dropped.
- [ ] The carve-out migration for the first silo tenant has its own risk register and reconciliation gates.
- [ ] The decision says whether silo is the end state or the first step of hybrid (Pattern 11), with a review date (R-PLAN-57).
- [ ] The constituency test from section 2 was applied: the isolation advocates are not the same people as the isolation operators.

## 12. Pattern 10 - Multi-tenant pool

<a id="pattern-10"></a>

### 12.1 What it is

<a id="p10-what-it-is"></a>

The pool is the tenancy answer opposite to the silo: every tenant shares one deployment and one database, with rows separated by a tenant identifier and enforced by row-level security or a disciplined, tested scoping layer. One upgrade upgrades every tenant; one stack serves thousands; the marginal cost of a new tenant approaches the cost of a new row. The pattern is the default shape of product-led SaaS, and its defining property is that tenancy is a data concern, not a deployment concern - which concentrates all of its risk at exactly one place: any code path that forgets the tenant predicate reads or writes across tenants.

Because the whole pattern's isolation story lives in that predicate, the plan must treat tenant scoping as a verified invariant, not a convention: row-level security at the database (every table keyed by tenant, sessions bound to a tenant context) or an enforced query wrapper, plus tests that try to cross the line (R-PLAN-42's failure-path discipline applied to the pattern's core risk). Where the silo converts isolation into automation problems, the pool converts isolation into invariant problems: automation mistakes cost money, but a missing predicate costs a breach. The trade is overwhelmingly favorable for the long tail of small tenants and becomes progressively harder as single tenants grow large, loud, or contractual - which is the sequence the hybrid pattern (Pattern 11) is designed to manage.

### 12.2 When it fits: the forcing functions

<a id="p10-when-it-fits"></a>

1. The tenant base is long-tail and growing. Hundreds to tens of thousands of tenants whose individual load is small and similar: per-tenant stack cost would exceed per-tenant revenue, and the pool's economics win by an order of magnitude. The forcing function is the unit economics table, not aesthetics.
2. Cost per tenant is a ranked attribute. Product-led growth lives on cheap onboarding and free tiers; the pool's marginal cost near zero is the structural enabler of that business model.
3. One upgrade cadence is a feature. Every tenant is on the latest version always, which collapses version-support, security patching, and feature-parity questions into one pipeline. For a team without an enterprise-support organization, this is the operability answer.
4. Load is uniform enough that noisy-neighbor risk is manageable. When the load distribution across tenants is roughly even and quotas plus query budgets can contain the outliers, pooling's fairness problem stays an engineering problem instead of an SLA crisis.
5. Cross-tenant analytics is a product feature. Anonymized benchmarks, fleet-wide search, platform-wide admin views: in the pool these are queries; in silos they are federation projects. If the roadmap has several, the pool buys them all.
6. The team is small and iterating on the product model. One deployment, one migration path, one staging environment: the pool matches a small team's operational budget (LAW-P-15), and pre-product-market-fit churn makes per-tenant customization a liability anyway.

### 12.3 When it does NOT fit

<a id="p10-when-it-does-not-fit"></a>

- A named tenant class holds contractual isolation or residency requirements. The silo's forcing functions are the pool's disqualifiers when they apply to a material share of revenue; the honest answer is hybrid, not pool plus hope.
- One or few tenants dominate load. When the top tenant is fifty times the median, their batch jobs and traffic spikes are everyone's latency; quota systems blunt but do not remove this, and the plan needs the load distribution data to argue it either way.
- Per-tenant versioning or maintenance windows are required. "We upgrade every tenant simultaneously" is only a feature when no tenant needs to lag; contracts that demand upgrade control disqualify the pure pool.
- The regulatory regime requires physical or logical separation for all tenants. Some data-processing agreements and certifications are written against shared-database architectures; if the target market's compliance cannot be met with row-level controls, the pattern is out before the cost discussion starts.
- The team cannot commit to the scoping invariant's verification (row-level security or equivalent plus cross-tenant tests in CI). The pattern without this commitment is a breach with extra steps, and the checklist below treats it as blocking.

### 12.4 Trade-offs table

<a id="p10-trade-offs"></a>

| Attribute | Effect | Why |
| --- | --- | --- |
| Cost per tenant | ++ | Marginal tenant is rows, not infrastructure |
| Upgrade simplicity | ++ | One pipeline; no rings, no parity drift |
| Cross-tenant analytics | ++ | Same store; queries, not federation |
| Onboarding speed | ++ | Self-serve signup is structurally free |
| Isolation (data) | -- | One missing predicate crosses tenants |
| Blast radius (breach or outage) | -- | One store, all tenants inside it |
| Noisy-neighbor resistance | - | Quotas blunt outliers without eliminating them |
| Compliance per tenant | - | Residency and keys are fleet-wide constraints |
| Scalability ceiling | - | Hotspot tenants and shared indexes define the wall |
| Team fit (small teams) | ++ | One topology to learn, run, and secure |

### 12.5 Failure modes

<a id="p10-failure-modes"></a>

- The forgotten predicate. A new query, report, or admin endpoint omits the tenant filter; data leaks across tenants until a customer reports seeing someone else's records. Mechanism: scoping by convention instead of by construction. Detection: row-level security at the database (fail closed), plus CI tests that attempt cross-tenant access on every endpoint; a codebase relying on developer memory alone has this failure pre-installed.
- The noisy neighbor. One tenant's export job or API loop saturates shared resources; latency spikes fleet-wide during their business hours, which is somebody else's three a.m. Mechanism: shared resources without per-tenant budgets. Detection: per-tenant resource attribution (query time, queue depth, API calls); its absence means the next incident will be unattributable too.
- The hotspot ceiling. A single huge tenant's rows dominate shared indexes; plans go sideways, locks contend, and the vertical-scaling treadmill starts. Mechanism: uniform schema for wildly non-uniform tenants. Detection: per-tenant row counts and query-time attribution against the scaling budget; the trend line is the lead time on the carve-out conversation.
- The big-bang migration. One schema migration for every tenant at once, run under load, with no per-tenant rollback. Mechanism: upgrade simplicity was read as migration simplicity. Detection: expand-and-contract migrations in the plan (add, backfill, switch, remove); direct alters are the finding (R-PLAN-49 gates the irreversible step).
- IDOR through tenant identifiers. Sequential or guessable tenant and record identifiers turn "log in as tenant A, request tenant B's record by number" into a working exploit when any endpoint skips authorization. Mechanism: identifiers trusted as authorization. Detection: an authz test suite that requests every endpoint cross-tenant with valid sessions; its absence is a blocking checklist item.
- Credential sharing. Integration accounts, API keys, or service users shared across tenants because per-tenant credentialing was deferred. Mechanism: the tenancy boundary was drawn around the database but not around identity. Detection: a credential inventory mapped against tenant boundaries; shared rows are findings.

### 12.6 Migration path in and out

<a id="p10-migration"></a>

In: from per-customer single-tenant deployments, the consolidation is additive: add the tenant identifier and row-level security to the shared schema, migrate one customer's data per run behind reconciliation counts (`../examples/risk-register-cases.md`, Case 03, is the migration register shape), and retire the per-customer stacks as their data lands. From a greenfield start, the pool is the default: the tenancy predicate and its tests are part of the walking skeleton (R-PLAN-31), because retrofitting row-level security after a year of unscoped queries is archaeology with a breach risk attached. The database-first order (enforce at the storage layer, then let application code relax) is the cheap, verifiable route; the application-first order is the expensive one that never quite finishes.

Out: carve tenants into silos as their contracts, load, or residency demand - the same carve move the silo section describes for its entry, and the composition of the two is hybrid (Pattern 11). The carve should be driven by the hotspot and noise data (failure modes 2 and 3 name the tenants worth carving first), which turns the exit from an org argument into a measurement. The reverse move - absorbing silo tenants back into the pool when contracts lapse - is the same migration backward, and the tenancy decision record should name both directions' triggers with review dates (R-PLAN-57).

### 12.7 Annotated sketch

<a id="p10-sketch"></a>

```
        +---------------------------------------------+
        |  one deployment, one pipeline, one upgrade  |
        |  +--------+  +--------+  +--------+         |
        |  | web UI |  | API    |  | workers|         |
        |  +---+----+  +---+----+  +---+----+         |
        +------|----------|----------|--------------+
               |  (1) tenant context bound at auth:
               |      session carries tenant_id, not trust
               v          v          v
        +---------------------------------------------+
        |  shared application layer: every query      |
        |  scoped by tenant predicate (2) enforced    |
        +-----------------------+---------------------+
                                |
                     +----------v-----------+
                     |  shared database     |
                     |  orders, projects,   |
                     |  users  ... all rows |
                     |  carry tenant_id     |
                     |  (3) row-level       |
                     |      security: fail  |
                     |      closed, no PK   |
                     |      (4) quotas:     |
                     |      query budget,   |
                     |      rate limits per |
                     |      tenant          |
                     +----------+-----------+
                                |
                  (5) cross-tenant admin/analytics:
                      separate service account + audit log
```

(1) Identity is where tenancy is decided; the session binds the tenant context before any query exists. (2) The predicate is enforced by construction (a scoped query layer), so forgetting it is a build failure, not a breach. (3) Row-level security is the database's backstop when application code fails; fail closed means no predicate equals no rows. (4) Quotas are the noisy-neighbor containment; per-tenant attribution makes them enforceable and diagnosable. (5) Cross-tenant access is a feature with its own credential, audit trail, and test suite - never an admin bypass of (3).

### 12.8 Decision checklist

<a id="p10-checklist"></a>

- [ ] Unit economics show per-tenant cost matters at the target tenant count and load profile.
- [ ] Load distribution across tenants is measured, and the top-tenant-to-median ratio has a quota strategy or a carve-out plan.
- [ ] Row-level security (or an equivalent fail-closed mechanism) is in the plan, with cross-tenant tests in CI for every endpoint (R-PLAN-42).
- [ ] Tenant identifiers are non-guessable, and an authorization test suite exists independent of the scoping layer.
- [ ] Migrations follow expand-and-contract with per-tenant verifiability; no big-bang alters (R-PLAN-49).
- [ ] Per-tenant resource attribution (queries, queues, API) exists from the first slice (R-PLAN-48).
- [ ] Cross-tenant features have their own credential path and audit log, not a bypass.
- [ ] The exit triggers (which tenants carve out, on what evidence) are written with review dates (R-PLAN-57), and the hybrid end state is named.

## 13. Pattern 11 - Multi-tenant hybrid

<a id="pattern-11"></a>

### 13.1 What it is

<a id="p11-what-it-is"></a>

The hybrid is the steady state most serious multi-tenant products reach: a pool serving the long tail, silos serving the tenants whose contracts, load, or residency genuinely require isolation, and - the part that makes it a pattern rather than an accident - a control plane that treats "which topology does this tenant run on" as data. Tenant onboarding binds a tenant to pool or silo; migrations between topologies are planned operations, not rewrites; and the application codebase is one codebase configured differently per topology, not two products drifting apart.

The pattern's core discipline is parity: one codebase, one feature set, two topologies, and a test matrix that proves features work in both. The moment silo deployments start receiving different code or different product decisions than the pool, the organization is maintaining two products with one brand, and every subsequent failure in this section compounds. The hybrid's honest price is that dual topology: two runbooks, two upgrade paths, two incident surfaces. Its honest yield is that each tenant class gets the economics or the isolation it actually needs, and that movement between classes is a migration runbook instead of an argument.

### 13.2 When it fits: the forcing functions

<a id="p11-when-it-fits"></a>

1. The tenant base has genuinely diverged. A long tail of self-serve tenants plus a small set of enterprise contracts with isolation clauses: this is not a choice between pool and silo anymore, it is the description of both. The forcing function is two tenant classes with written, differing requirements.
2. Tenant class transitions are real. Tenants upgrade from self-serve to enterprise (and churn back down); the hybrid makes the class change a bounded migration instead of a reimplementation. Growth-stage products hit this as soon as their first enterprise deal closes.
3. The pool needs relief valves. Hotspot tenants (Pattern 10, failure mode 3) and noisy neighbors (failure mode 2) are facts of pooled life; the hybrid names the carve-out as the measured, planned response rather than an emergency.
4. Compliance arrives for a subset, not all. A residency requirement covering twelve tenants does not justify re-architecting ten thousand; it justifies twelve silos and a policy for who else qualifies.
5. The organization can fund two topologies' operations. Two runbooks, two upgrade calendars, one on-call surface that understands both. If the platform team cannot name who owns silo operations, the pattern is premature by a staffing decision, and R-PLAN-23 prices that gap as a named coordination cost.
6. Sales needs an isolation story that is already true. The pattern lets the enterprise tier sell contractual isolation that exists, rather than a roadmap promise - which is the constituency test from section 2, passed in the direction of revenue.

### 13.3 When it does NOT fit

<a id="p11-when-it-does-not-fit"></a>

- One tenant class covers everyone. If no tenant needs isolation, run the pool; if every tenant needs isolation and pays for it, run silos with the pool as a memory. The hybrid's dual topology is pure overhead when a single answer suffices (LAW-P-15).
- "Hybrid" would mean two codebases. Two products with a shared logo is not this pattern; if the silo edition already forks features, the correct plan is a consolidation project first, and the tenancy question comes after.
- The team cannot keep feature parity testable. Without a matrix that exercises every feature in both topologies, parity drifts within quarters (failure mode 2), and the enterprise tier starts buying yesterday's product.
- The control plane would be a second product. If tenant-topology binding, provisioning, and migration tooling will not get an owner and a roadmap, the hybrid runs on heroics; name the owner or defer the pattern (R-PLAN-23).
- The silo demand is sales theater without contract language. If no procurement document requires isolation, the hybrid's second topology is being built for a meeting, and the recency test applies with extra force.

### 13.4 Trade-offs table

<a id="p11-trade-offs"></a>

| Attribute | Effect | Why |
| --- | --- | --- |
| Fit per tenant class | ++ | Pool economics for the tail, silo isolation for contracts |
| Class transitions | ++ | Upgrade or carve a tenant via runbook, not rewrite |
| Operational complexity | -- | Two topologies, two runbooks, two upgrade paths |
| Feature parity risk | -- | Drift is constant pressure; the test matrix is the dam |
| Cost optimization | ++ | Each class pays for the topology it needs |
| Onboarding flexibility | ++ | Topology chosen per tenant at signup |
| Team fit | - | Requires a platform capability owning the control plane |
| Incident surface | - | Two environments to diagnose, correlate, and drill |
| Compliance coverage | ++ | Residency applied per class, not fleet-wide |
| Strategic optionality | ++ | Migration between topologies stays cheap both ways |

### 13.5 Failure modes

<a id="p11-failure-modes"></a>

- Code divergence. The silo fork receives a hotfix or a compliance tweak the pool never gets; eighteen months later, "one codebase" is a claim the repositories disprove. Mechanism: divergence begins as a single convenient branch. Detection: a build that compiles both topologies from the same commit in CI; a topology-specific fork is a blocking finding, and branch-based topology differences are its early form.
- Parity drift. Features ship in the pool first because that is where developers test; silo tenants discover features a release later, or never. Mechanism: no parity matrix in the verification plan. Detection: the feature launch checklist requires a silo verification row (R-PLAN-37); launches without one are the finding.
- Assignment by politics. Every large deal demands a silo because silos feel premium, and the fleet economics rot while utilization falls. Mechanism: topology assignment had no policy, so it acquired one informally, written by the sales team. Detection: the published assignment policy (contract clause? measured load? residency?) versus the actual silo list; every unjustified silo is a cost line with no requirement attached.
- Migration churn. Tenants bounce pool-to-silo-to-pool because assignment is reversible without discipline; each bounce is a migration project with its risks. Mechanism: transitions lack entry criteria and minimum dwell commitments. Detection: tenant-topology history; two migrations for one tenant within a year is the finding (R-PLAN-51 arms the dwell trigger).
- The split brain on-call. Pool incidents and silo incidents route to different dashboards, different logs, and effectively different teams; the on-call person owns one topology and gets paged for the other. Mechanism: observability was built per topology instead of unified at the tenant level. Detection: an incident drill spanning both topologies; the drill's friction is the measurement.
- The control plane becomes a second product. Tenant binding, provisioning, and migration tooling accumulate features for its own sake, and the platform team's roadmap fills with control-plane work while tenant-facing parity decays. Mechanism: no scope boundary on internal tooling. Detection: roadmap share spent on the control plane; the parity matrix's staleness is the leading indicator.

### 13.6 Migration path in and out

<a id="p11-migration"></a>

In: introduce the control plane abstraction while still pool-only - a registry binding tenant to topology that currently always answers "pool" - and make the application read its topology facts (data location, feature configuration) from that registry instead of from environment assumptions. This step is invisible to users and reverses trivially. Then carve the first silo tenant (Pattern 09's entry section is the runbook), with the parity matrix created for that first carve: every feature verified in silo, in pool, and in transition. Subsequent silos are template operations; subsequent pool growth is unchanged. The order matters: registry first, carve second - the reverse order produces a silo that the control plane cannot see, which is how snowflakes start.

Out: collapse to pure pool by absorbing silo tenants as their contracts lapse (Pattern 10's re-entry section), or scale toward all-silo if the business model becomes per-contract enterprise. Both exits operate per tenant through the same migration runbook, which is the pattern's defining asset: the control plane plus parity discipline keep every future move cheap. The decision record should name the expected steady-state distribution (roughly what share of tenants lands in each topology) because that number is the cost model's anchor and the review date's subject (R-PLAN-57).

### 13.7 Annotated sketch

<a id="p11-sketch"></a>

```
                  +------------------------------------+
                  | CONTROL PLANE                      |
                  | tenant registry:                   |
                  |  tenant -> topology, region, keys, |
                  |  migration state, parity record    |
                  +----+------------------------+------+
                       |                        |   (1) binding is data,
             +---------v---------+    +---------v---------+  decided at signup,
             | POOL              |    | SILO FLEET        |  changed by runbook
             | thousands of      |    | enterprise stacks |  (2) one codebase,
             | tenants, one DB,  |    | per-tenant DB,    |      both topologies
             | RLS (Pattern 10)  |    | rings (Ptn 09)    |      built from the
             +---------+---------+    +---------+---------+      same commit
                       |                        |   (3) parity matrix:
                       +-----------+------------+       every feature
                                   |                    x {pool, silo,
                        +----------v----------+          transition}
                        | shared ops:         |    (4) unified tenant-
                        | on-call, dashboards,|        level tracing
                        | incident drill,     |        across topologies
                        | migration runbooks  |    (5) assignment policy
                        +---------------------+        published: contract,
                                                       load, residency only
```

(1) The registry makes topology a fact about the tenant, queryable by everything, instead of an environment property nobody can audit. (2) The same-commit build is the divergence dam; topology differences live in configuration, never in branches. (3) The parity matrix is the verification artifact that keeps the enterprise tier on the same product as the self-serve tier. (4) Tenant-level tracing across topologies is what keeps the on-call surface one surface. (5) The published policy is the politics dam: a silo exists when a contract, a measurement, or a residency rule says so.

### 13.8 Decision checklist

<a id="p11-checklist"></a>

- [ ] Two tenant classes with written, differing requirements exist; the pattern is not being built ahead of the second class.
- [ ] The control plane (registry, binding, migration runbooks) has a named owner and a bounded scope (R-PLAN-23).
- [ ] One codebase builds both topologies from one commit; branch-based differences are treated as divergence findings.
- [ ] The parity matrix exists and the launch checklist requires a topology row per feature (R-PLAN-37).
- [ ] The topology assignment policy is written and published: contract, measurement, or residency - nothing else qualifies.
- [ ] Transition criteria and minimum dwell commitments exist per tenant (R-PLAN-51).
- [ ] Unified tenant-level observability spans both topologies, proven by one cross-topology incident drill.
- [ ] The steady-state distribution estimate (pool share versus silo share) is recorded and given a review date (R-PLAN-57).

## 14. Pattern 12 - Offline-first

<a id="pattern-12"></a>

### 14.1 What it is

<a id="p12-what-it-is"></a>

Offline-first inverts the web's default assumption: the local device store is the primary system the user interacts with, and the network is a synchronization channel that happens in the background when available. Reads come from the device (so they are instant and always available); mutations apply locally and queue for propagation; a sync engine exchanges changes with the server, reconciling conflicts under a declared policy. The user experience property is simple to state - the app never shows a spinner because connectivity failed - and the architectural price is equally simple to state: every write is now a distributed-systems event, and conflict resolution is a product decision the team must make on purpose.

Three commitments define the pattern. The local store is a real store: schema migrations must run on devices that last checked in two years ago, which makes client migration discipline a permanent line item, not a one-time project. The sync protocol is versioned per record: push and pull track what each side has seen, so a device can resume a partial sync after a week underground. And the conflict policy is named per data type: last-writer-wins for cosmetic fields, server-wins for authoritative records, merge or CRDT for genuinely concurrent artifacts like collaborative documents. Plans that defer the conflict policy ship whichever behavior the sync library defaulted to, and users discover that policy by losing data (failure mode 1).

### 14.2 When it fits: the forcing functions

<a id="p12-when-it-fits"></a>

1. The environment's connectivity is genuinely unreliable. Field service, warehouses, hospitals, aircraft, rural logistics, underground retail: if the network drops for hours as a normal operating condition, offline capability is a requirements answer, not a luxury. The forcing function is connectivity data or a customer statement of operating conditions, not "it would be nice."
2. Interaction latency matters more than freshness. Inventory counting, form filling, inspection checklists: the work is fast and repetitive, and local reads make it fluid. Where the product's value is throughput of interactions on-device, the pattern pays for itself in UX alone.
3. Writes can tolerate asynchronous acceptance. The user's job continues correctly when the server learns about the write minutes later; capture-then-propagate fits inspections, notes, photos, counts. Where each write must be confirmed against server state before the next step (payment authorization), offline-first fits only partially and the boundary must be drawn per flow.
4. Devices are owned, provisioned, and relatively controlled. Company hardware, kiosk tablets, driver devices: the security cost of durable local data (failure mode 6) is manageable when device policy exists.
5. Regulatory continuity requires working through outages. Safety inspections, medication administration, boarding operations: the domain may mandate capability during network loss regardless of preference.

### 14.3 When it does NOT fit

<a id="p12-when-it-does-not-fit"></a>

- Server-authoritative correctness governs the core flow. Payments, stock trading, seat inventory, anything where two clients writing concurrently is a money event: conflicts are not mergeable without becoming a business problem, and online-only (or offline-read-only) is the honest structure.
- The conflict policy would be "the users will sort it out." If the team cannot name, per data type, what wins and what a lost update costs, the domain has not been understood well enough for this pattern (R-PLAN-06's assumption discipline).
- The team lacks client data-layer experience. The pattern requires competence in local databases, migration discipline, sync protocols, and background execution across platforms; a web team meeting mobile for the first time should staff or train before selecting this (R-PLAN-23 prices the capability gap).
- Connectivity is actually reliable and the real complaint is latency. If the network is fine and the app is slow, caching and optimistic UI (the pattern's outermost layer) solve it without queues, conflicts, or sync engines (LAW-P-10).
- Devices are untrusted or shared. Durable local data on locked-down shared kiosks or BYOD fleets without device policy turns the pattern's storage into an exfiltration surface (failure mode 6), and the plan must either fix device policy or reject the pattern.

### 14.4 Trade-offs table

<a id="p12-trade-offs"></a>

| Attribute | Effect | Why |
| --- | --- | --- |
| Availability (client-side) | ++ | The app works with zero connectivity, by definition |
| Interaction latency | ++ | All reads are local; no round trips in the loop |
| Correctness (concurrent writes) | -- | Conflicts are structural; policy decides losses |
| Development complexity | -- | Local store, sync engine, policies, migrations |
| Device storage cost | - | The fleet carries a data center copy |
| Security (device) | -- | Durable data sits behind whatever lock the device has |
| Release complexity | - | Client migrations across an installed base, forever |
| Server scalability | + | Sync is batchy and off the interactive path |
| Test burden | ++ (negative) | Matrix: platform x version x connectivity x conflict |
| User trust | ++ when honest | Stale data labeled honestly; wrong when silent |

### 14.5 Failure modes

<a id="p12-failure-modes"></a>

- Silent conflict losses. Two devices edit the same record offline; last-writer-wins silently discards one edit, and the user learns the policy by losing work. Mechanism: conflict policy chosen by library default, never made a product decision. Detection: conflict-rate telemetry per record type; a plan without a per-type policy table has this failure scheduled (R-PLAN-38 writes the observable contract).
- The installed-base migration wall. The client schema changes; devices on old versions sync malformed shapes or refuse to upgrade, and the sync engine must translate across every live schema version forever. Mechanism: client migrations were designed per-release, not per-installed-base. Detection: version histogram of the fleet; a migration test against the oldest supported version is the gate for every client schema change.
- The unbounded sync. First sync pulls the tenant's entire history to the device; field tablets run out of space and batteries. Mechanism: no scoping of what a device needs. Detection: sync payload sizes and device storage telemetry; the scoping rule (active work, recent window) belongs in the design, not the postmortem.
- Clock skew defeats last-writer-wins. A device with a wrong clock wins every conflict for a week, and its stale edits overwrite fresh ones. Mechanism: LWW trusting device clocks. Detection: server-observed skew telemetry; hybrid timestamps or server-arbitrated ordering for the affected types are the fixes.
- The offline security hole. Durable data, long-lived tokens, and background sync combine into a device that holds a week of tenant data and a still-valid credential after being lost in a taxi. Mechanism: security was designed for the online threat model. Detection: a threat model walk of the offline state (encryption at rest, token TTLs, remote wipe); its absence is a blocking finding.
- The sync storm. After a long outage or a mass reconnection (a stadium, a warehouse shift change), every device pushes at once and the backend melts. Mechanism: no backpressure or jitter in the sync path. Detection: a load test shaped like a reconnection wave; the queue design admitting it is in the sketch below.

### 14.6 Migration path in and out

<a id="p12-migration"></a>

In: stage the pattern. Stage one is offline reads: cache the working set on device, serve reads locally, keep writes online with optimistic UI - this alone fixes the latency complaint and reverses cleanly. Stage two introduces queued mutations for the flows whose acceptance can be asynchronous, with per-type conflict policies and the telemetry to see conflict rates. Stage three, only if forced, brings full offline operation including the flows that need it most. Each stage is shippable and retreatable, which is the pattern's saving grace under LAW-P-02: offline-first adopted wholesale on day one is one of the most expensive ways to learn that stage one was all the product needed.

Out: retreat from full offline to offline-reads by converting queued mutations back to online writes for the flows that turned out to need server confirmation; keep the local store as the performance layer it has become. Retire the pattern when the operating environment's connectivity improves permanently - field networks do improve - by making the sync engine optional per deployment. The per-stage exit route belongs in the decision record (R-PLAN-25), because the pattern's cost profile varies so much by stage that a plan promising "offline-first" without naming the stage is unpriced by definition.

### 14.7 Annotated sketch

<a id="p12-sketch"></a>

```
  DEVICE (the primary system)             SERVER
 +---------------------------+          +---------------------------+
 | UI reads/writes locally   |          | tenant store (truth at    |
 |        |                  |          | rest, per-tenant authz)   |
 |        v                  |          |        ^          |       |
 | +---------------------+   |   sync   |        |          v       |
 | | local store         |   |   engine |   +----+---+  +--------+  |
 | | (migrations per     |   |  <-----> |   | ingest |  | sync   |  |
 | |  installed base)    |   |          |   | queue  |  | API    |  |
 | +----------+----------+   |          |   +---+----+  +---+----+  |
 |            |              |          |       |           |      |
 |            v              |          |       v           v      |
 | +---------------------+   |          |   +---------------------+  |
 | | mutation outbox     |   |          |   | conflict resolution |  |
 | | (queued writes,     |   |          |   | per type: LWW with  |  |
 | |  retries, jitter)   |   |          |   | server arb, CRDT,   |  |
 | +---------------------+   |          |   | manual merge flags  |  |
 +---------------------------+          |   +---------------------+  |
  (1) freshness label on                +---------------------------+
      local reads: "synced 14:02"
  (2) sync scope: active work + 30-day window, not full history
  (3) reconnection jitter + server backpressure = no sync storm
  (4) device security: encryption at rest, token TTL, remote wipe
```

(1) The freshness label is the honesty contract; silent staleness is how offline-first products lose user trust permanently. (2) The scope rule bounds device storage and sync time; unbounded first sync is the field tablet's death. (3) Jitter and backpressure are the reconnection wave's containment; the load test shaped like a stadium is their verification. (4) The offline threat model is a named artifact, not a paragraph. (5) The conflict policy table is a product decision; the sketch names where it lives because leaving it to the sync library is failure mode 1.

### 14.8 Decision checklist

<a id="p12-checklist"></a>

- [ ] The connectivity reality is documented (customer operating conditions, outage frequency), not assumed.
- [ ] The pattern's stage is named in the plan - offline reads, queued mutations, or full offline - with its cost profile (R-PLAN-25).
- [ ] A conflict policy table exists per data type, with the cost of a lost update stated for each (R-PLAN-38).
- [ ] Client schema migration across the installed base is designed: version histogram, oldest-version test gate.
- [ ] Sync scope rules bound device storage and first-sync time; telemetry for payload size exists from slice one.
- [ ] The offline threat model is written: encryption at rest, token lifetimes, remote wipe (R-PLAN-21).
- [ ] A reconnection-wave load test is in the verification plan, with jitter and backpressure in the design.
- [ ] The exit per stage is written, and stage one was evaluated honestly as potentially sufficient (LAW-P-10).

## 15. Pattern 13 - Read replicas and caching layers

<a id="pattern-13"></a>

### 15.1 What it is

<a id="p13-what-it-is"></a>

Read replicas and caching layers are the read-path architecture: instead of serving every read from the primary datastore, reads are served from copies - replicas that mirror the primary's state with lag, and caches that hold selected results for reuse. The pattern is less a whole-system structure than a discipline applied at the read boundary, which is why plans so often adopt it casually and discover its real costs casually too. The catalog treats it as a pattern because the planning decisions it generates are architectural in size: where staleness is tolerable, who owns invalidation, and what the freshness contract per read shape is.

The mechanism set is small and worth naming precisely, because the failure modes map onto it. Replication is asynchronous copying: the primary streams changes to read-only copies, and a replica answers reads with state that is seconds to minutes behind. Cache-aside is the application pattern: check the cache, miss, read the source, populate the cache with a TTL, and accept that invalidation is the application's problem. Write-through and read-through move that logic into the cache layer at the cost of write latency and coupling. Every variant pays the same two taxes: staleness (the copy is behind the truth by some interval) and invalidation (deciding when a copy stops being true). The pattern's entire planning content is deciding which reads pay those taxes, how visibly, and with which escape hatches.

### 15.2 When it fits: the forcing functions

<a id="p13-when-it-fits"></a>

1. The read/write ratio is measured and high. Reporting dashboards hammering a transactional primary at a hundred to one, list views re-rendering the same feed per request: the ratio - with per-endpoint numbers, per R-PLAN-40 - is the forcing function, because replicas and caches are read-path medicine only.
2. Specific queries are the heat, not the whole system. The top five queries by aggregate time account for most load; a cache scoped to exactly those queries is surgical and cheap, while "let's cache everything" is a maintenance subscription bought sight unseen.
3. The primary needs protection from analytics. Reports, exports, and backfills that would lock rows or saturate I/O on the transactional store go to a replica, and the transactional SLO survives; this isolation argument alone justifies a replica in most OLTP systems that also serve reports.
4. Geographic latency is the complaint. A CDN or edge cache in front of static and semi-static content buys latency the app tier cannot; the forcing function is the distance between users and the origin, measurable in round-trip time.
5. Cost per read is on the ranked list. Scaling reads with replicas of a store is often cheaper than scaling application instances to absorb the same load against one primary; the cost model comparison belongs in the plan.
6. Hot keys concentrate load. A few rows (a celebrity's profile, a product on sale, a config value) receive disproportionate traffic; a cache with jittered TTLs turns a hotspot into a memory lookup, where replication alone would replicate the hotspot.

### 15.3 When it does NOT fit

<a id="p13-when-it-does-not-fit"></a>

- Read-your-writes is required on the affected flows. A replica that is seconds behind turns "save, reload, gone" into a support queue; either those flows read the primary, or the plan needs read-your-writes routing (session affinity or version tokens), which is its own complexity budget.
- The write path is the bottleneck. Replicas multiply read capacity and do nothing for write contention; caching a write-heavy system just moves the queue. The load data will say which side hurts, and the plan must read it before reaching for copies (LAW-P-12: the cheapest experiment is measuring, not caching).
- The query is slow because of the schema. A missing index or a bad plan cached behind a TTL is the disease wearing latency's clothes; caching hides it while data grows past the cache's usefulness. Fix the query first, then decide if a cache still pays.
- Invalidation logic would exceed the cached data's value. When any change to entity E invalidates twenty derived views across three services, the invalidation graph is a distributed system; at that scale, Pattern 04's projections are the honest structure, not more caches.
- Traffic is small or uniform. Caching adds a component, an ops surface, and a failure mode to a system whose reads were fine; the pattern's fixed cost needs real traffic to amortize (LAW-P-10).

### 15.4 Trade-offs table

<a id="p13-trade-offs"></a>

| Attribute | Effect | Why |
| --- | --- | --- |
| Read latency | ++ | Copies answer from memory or nearby replicas |
| Read scalability | ++ | Replicas and caches add read capacity roughly linearly |
| Primary protection | ++ | Analytics and reports leave the transactional path alone |
| Read correctness | - | Copies are stale by design; staleness must be labeled |
| Invalidation complexity | - | Deciding when a copy dies is the pattern's hard problem |
| Debuggability | - | "Which store answered this?" becomes a real question |
| Cost | + | Infra for copies; usually cheaper than scaling the app tier |
| Operational surface | - | Cache clusters, replica failover, lag monitoring |
| Consistency (cross-copy) | - | Two caches can disagree about the same entity |
| Time to first value | 0 | Non-invasive when done as cache-aside on existing reads |

### 15.5 Failure modes

<a id="p13-failure-modes"></a>

- The cache stampede. A popular key expires; every worker misses simultaneously and hits the primary with the same expensive query, producing the exact load spike the cache existed to prevent. Mechanism: synchronized expiry without jitter or single-flight. Detection: primary load spikes aligned with TTL boundaries; jittered TTLs and a single-flight lock per key are the fixes.
- Stale reads presented as fresh. A balance, a status, a count served from a lagging replica or an unexpired cache entry, with no label and no way to force freshness. Mechanism: the freshness contract was never stated per read shape. Detection: support tickets of the form "the number is wrong"; the plan that cannot answer "how stale may this value be" has the failure pre-installed.
- The permanent wrong cache. An invalidation bug leaves one entity's cached copy wrong indefinitely - updates land in the primary while the cache serves Tuesday. Mechanism: invalidation by event that can be lost (no outbox, no reconciliation). Detection: a cache-content audit job comparing sampled entries against source; the audit's absence is the leading indicator.
- Replica lag misattributed. Users report "the app is wrong"; the primary is healthy, but the replica serving their region is minutes behind, and the alert for replica lag does not exist. Mechanism: lag was treated as a replication detail, not an SLO. Detection: lag alerts per replica with the freshness contract as the threshold; the missing alert is the finding (R-PLAN-51).
- The hot key that defeats everything. One key is requested ten thousand times per second; the cache node holding it saturates, and replicas of the cache reproduce the hotspot. Mechanism: key-level skew was never measured. Detection: per-key access histograms; jittered reads and key splitting (salting) are the design responses.
- Cache as accidental system of record. A "temporary" cache holds computed state no store owns; a TTL eviction or a cache-cluster rebuild deletes data that existed nowhere else. Mechanism: no one wrote down what is derived and what is primary. Detection: the data ownership table - every store labeled primary or derived; an unlabeled cache is a finding.

### 15.6 Migration path in and out

<a id="p13-migration"></a>

In: measure first (R-PLAN-40): per-query aggregate load, read/write ratio, per-key skew, and the freshness requirement per read shape. Add the replica before the cache when reports are the load, because replicas need no invalidation logic and the freshness contract is simpler; add cache-aside for the top hot queries with jittered TTLs, explicit freshness labels in the UI, and a documented invalidation path per entity. Every added copy gets three artifacts in the plan: a lag or TTL budget, a monitor that alerts when the copy exceeds it, and a data-ownership line (primary or derived). The artifacts are cheap and they are what keep the pattern's failure modes armed from day one (R-PLAN-48).

Out: retire copies in reverse order of measured value - the cache that serves no measurable hit rate goes first, then the replica whose readers can be pointed back at the primary during quiet hours. The escape hatches matter at design time: a read-your-writes route to the primary, a cache-bypass flag, and an explicit freshness parameter make the exit operational rather than architectural. The decision record names which copies are permanent infrastructure and which are load-bearing optimizations with review dates, because the two age very differently (R-PLAN-57).

### 15.7 Annotated sketch

<a id="p13-sketch"></a>

```
   clients
      |
 +----v-----+   (1) freshness label on every read:
 | app tier |       "as of 14:02" or explicit refresh link
 | L1 cache |   (2) in-process cache: tiny TTL, per-instance
 +----+-----+
      |  miss
 +----v-----+   (3) shared cache (Redis): jittered TTLs,
 | L2 cache |       single-flight on hot keys, no shared
 +----+-----+       ownership of any primary data
      |  miss          |
      |          (5) audit job: sampled entries vs source
 +----v---------------------+
 |        primary store     |   (4) writes land here only;
 |        (system of record)|       invalidation via outbox
 +-----+--------------+-----+       events, not deletes-on-hope
       |  async replication
 +-----v-----+  +-----v-----+
 | replica 1 |  | replica 2 |   (6) lag SLO per replica, alert
 | reporting |  | regional  |       armed; readers route by
 | & exports |  | read path |       freshness requirement
 +-----------+  +-----------+
```

(1) The freshness label is the honesty contract between the copies and the users; without it, staleness is indistinguishable from wrongness. (2) The L1 cache is free performance for trivially stable values and the first thing to delete when it misbehaves. (3) The shared cache holds hot reads only; the data-ownership table keeps it derived, never primary. (4) The primary stays the single writer; invalidation through the outbox stream (Pattern 03's entry artifact) is what makes failure mode 3 loud instead of permanent. (5) The audit job samples copy against source on a schedule; it is the reconciliation habit from Pattern 04 applied at cache scale. (6) Per-replica lag SLOs turn "the number is wrong" tickets into alerts with a dashboard.

### 15.8 Decision checklist

<a id="p13-checklist"></a>

- [ ] Per-query load, read/write ratio, and per-key skew are measured, and the heat is in the read path (R-PLAN-40).
- [ ] Read-your-writes flows are listed and routed to the primary or given an explicit version-token mechanism.
- [ ] A freshness contract per read shape is written as an observable criterion (how stale is allowed), per R-PLAN-38.
- [ ] TTLs are jittered, hot keys have a single-flight or salting strategy, and a stampede load test exists.
- [ ] Invalidation flows through a reliable event path (outbox), and a sampled audit job compares copies to source.
- [ ] Every replica has a lag SLO and alert; every cache entry has a TTL; every store is labeled primary or derived (R-PLAN-51).
- [ ] The query plan was fixed before caching was chosen; the slow query was not hidden behind a TTL.
- [ ] Exit hatches (bypass flag, freshness parameter, retirement order) are in the decision record (R-PLAN-25).

## 16. Cross-pattern comparison matrix

<a id="comparison-matrix"></a>

The matrix compresses the thirteen pattern sections into one table for the decision record's comparison step (TPL-07 consumes exactly this). Ratings are relative and coarse: `++` strongly serves, `+` serves, `0` neutral or depends, `-` taxes, `--` strongly taxes. Every rating is a summary of the corresponding pattern's trade-offs table, not a replacement for it - a plan lifting a row into its decision record must read the full section, because the "why" column is where the honesty lives.

### 16.1 Attributes matrix

<a id="attributes-matrix"></a>

| Pattern | Time to value | Modifiability | Scalability | Isolation | Operability | Cost (small) | Correctness | Team fit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 Layered / modular monolith | ++ | ++ (enforced) | - | - | ++ | ++ | ++ | ++ (small) |
| 02 Microservices | -- | + (within) | ++ | ++ | -- | -- | - | ++ (large) |
| 03 Event-driven | 0 | ++ (fan-out) | ++ | + | - | 0 | - (async) | 0 |
| 04 CQRS | - | ++ (read side) | ++ (reads) | 0 | - | 0 | - (staleness) | - |
| 05 Serverless | ++ | + | ++ | + | ++ (no servers) | ++ (spiky) | 0 | + (tiny teams) |
| 06 Hexagonal | - (early) | ++ | 0 | 0 | + | - | ++ | 0 |
| 07 Pipeline | - | ++ (insert steps) | ++ | + | ++ (per-stage) | 0 | ++ (idempotent) | + (data teams) |
| 08 Plugin | - | ++ (extensions) | 0 | - | - | 0 | - (3rd party) | 0 |
| 09 Tenant silo | -- | + | + (per tenant) | ++ | -- (automation) | -- | ++ | - |
| 10 Tenant pool | ++ | + | - (hotspots) | -- | + | ++ | - (scoping) | ++ |
| 11 Tenant hybrid | - | + | + | ++ (per class) | - (dual) | 0 | 0 | - (platform) |
| 12 Offline-first | - | 0 | + | - (device) | - | - | - (conflicts) | - |
| 13 Replicas / caching | + | 0 | ++ (reads) | 0 | - | 0 | - (staleness) | + |

Read the matrix column-wise for the plan's ranked attributes and row-wise for a pattern's total cost signature. Two warnings belong beside every use. First, a row of all-plus does not exist, and a proposal that appears to have one is missing its cost column, not possessing it - that is the cost test from section 2 applied to this table. Second, ratings assume the pattern is used where its forcing functions hold; a pattern used outside its forcing functions rates worse than its row shows in every column, which is the quiet reason forcing-function evidence is a checklist item everywhere in this file.

### 16.2 Forcing-function router

<a id="forcing-function-router"></a>

| When the plan shows this evidence | Read these sections first |
| --- | --- |
| One small team, domain still moving, time to first value ranked | 3 (P01), 17 |
| Release calendars conflict between parts, teams own separate capabilities | 4 (P02), 3 (P01) |
| One fact triggers many reactions; bursts absorbed; consumers unknown | 5 (P03), 6 (P04) |
| Read shapes diverge from write shape; reads spike; freshness is negotiable | 6 (P04), 15 (P13) |
| Spiky or glue workload; no ops team; hard cost caps | 7 (P05), 5 (P03) |
| Rules are the asset; vendor swaps or multiple transports loom | 8 (P06), 3 (P01) |
| Hours-long transformations that must resume; lineage obligations | 9 (P07), 5 (P03) |
| External authors or per-deployment variants must extend the core | 10 (P08), 13 (P11) |
| A contract in writing demands tenant isolation | 11 (P09), 13 (P11) |
| Long-tail tenants, unit economics, self-serve growth | 12 (P10), 13 (P11) |
| Field conditions break connectivity; interaction latency ranked | 14 (P12), 15 (P13) |
| Read-heavy load with named hot queries; analytics on OLTP | 15 (P13), 6 (P04) |
| Structure pressure arrives with a reorg or an acquisition | 4 (P02), 10 (P08), and the communication-map check (R-PLAN-24) |

The router is an entry point, not a verdict: it names where to start reading, and the decision tree in section 17 does the actual walking. When two rows apply, read both; when a row's evidence is missing from the plan, the next step is producing that evidence, not choosing a pattern without it - the measurement is always cheaper than the structure it prevents or justifies (LAW-P-12).

## 17. The selection decision tree

<a id="selection-decision-tree"></a>

The tree walks from evidence to a candidate pattern using the ranked attributes as its spine. It is a default generator, not an oracle: it produces the smallest sufficient structure consistent with the plan's evidence, and the plan may depart from it by recording why (the same discipline as a rule waiver). Each node names the evidence it consumes, so a walkthrough doubles as an audit: at any node, the reviewer can ask "what is the evidence for the branch taken," and a missing answer is a finding (R-PLAN-44's refuting-evidence discipline applied to the structure decision itself).

### 17.1 The tree

<a id="the-tree"></a>

```
START: ranked attributes + evidence table in hand
  |
  Q1. Is the work primarily data transformation (hours-long,
      resumable, lineage-bound)?                        yes -> P07 (sec 9)
  |
  Q2. Does a written contract demand tenant isolation, or
      does residency apply per tenant class?            yes -> Q3
      |                                                 no  -> Q4
  Q3. Do BOTH classes exist (long tail + isolated class)? yes -> P11 (sec 13)
      |                                                 no  -> P09 or P10 (secs 11-12)
  Q4. Is connectivity unreliable in the operating
      environment (hours of outage as normal)?          yes -> P12 (sec 14)
  |
  Q5. Is the load spiky/glue-shaped with no ops team, or is
      time-to-first-value ranked above scalability?     yes -> P05 (sec 7)
  |
  Q6. Do measured forcing functions exist for splitting
      (calendar conflict, divergent load, isolation)?   yes -> P02 (sec 4)
      |                                                 no  -> Q7
  Q7. Are domain rules the asset, with vendor swaps or
      multiple transports plausible?                    yes -> P06 (sec 8)
      |                                                 no  -> Q8
  Q8. Must external authors or variants extend the core? yes -> P08 (sec 10)
      |                                                 no  -> Q9
  Q9. Do read shapes diverge from the write shape, or do
      reads dominate with hot queries?                  yes -> P04 / P13 (secs 6, 15)
      |                                                 no  -> P01 (sec 3): the default
```

Node rules: Q1 through Q4 are domain-shape questions and outrank the rest, because they describe the problem rather than the team's preference; Q5 through Q9 are organization and load questions. One evidence item per branch, minimum: "yes" without the named evidence (a contract clause, a load measurement, a customer operating statement) is not a branch, it is a wish. The default answer at Q9 is Pattern 01, deliberately: the tree is built so that every exit from the default requires evidence, which is LAW-P-15 expressed as a walk.

### 17.2 Worked walkthrough A: three engineers, B2B SaaS, first product

<a id="walkthrough-a"></a>

The plan: a scheduling product for logistics depots, three engineers, first paying customer in six months, ranked attributes: time to first value, correctness of multi-step writes (a booking must decrement capacity and create the schedule atomically), then modifiability. Evidence in hand: a design partner's operating statement that depot networks have reliable connectivity; unit economics assuming fifty to five hundred tenants within a year.

Q1: no transformation workload. Q2: no written isolation contract; the design partner's security review accepted shared-database answers. Q3: skipped, no contract. Q4: connectivity reliable, no. Q5: time to first value ranked first and the team has no ops staff - the branch says serverless, and the walkthrough pauses here deliberately: the correctness ranking (atomic multi-step writes) and the tenancy economics both pull back toward Pattern 01, and serverless functions are a poor fit for a transactional core. This is the tree's design showing: the walk names a candidate, the ranked attributes veto it, and the veto is recorded in the decision record (R-PLAN-54 wants the losing option named with its reason, which is exactly this sentence). Q6: no splitting evidence exists, and none is expected at three engineers. Q7: no vendor swaps in scope. Q8: no external authors. Q9: read shapes match write shapes today.

Verdict: Pattern 01, modular monolith, pooled tenancy from the first migration (Pattern 10's entry section runs inside it), with the layer rule enforced in CI and the domain layer owning the booking transaction. Review date: the first enterprise procurement conversation, which is the earliest event that could legitimately produce a Q2 "yes." Total walk: twenty minutes with the evidence on the table; the decision record it produces is one page (R-PLAN-60).

### 17.3 Worked walkthrough B: nine teams, platform under extraction pressure

<a id="walkthrough-b"></a>

The plan: an internal commerce platform, nine teams on one deployable, ranked attributes: team autonomy (the deploy calendar is measurably blocked - releases batch weekly behind one pipeline), scalability of a specific ingestion component (load data shows 40x divergence from the median), then operability. Evidence: three quarters of release-calendar conflicts, per-endpoint load, and a funded platform team of four.

Q1: no. Q2: no tenant contracts. Q3: skipped. Q4: no. Q5: no - load is steady and the ops team exists. Q6: yes, twice over: the calendar forcing function and the 40x load divergence, both evidenced. The branch says microservices, and the walkthrough applies the pattern's own checklist before agreeing: teams support one-per-service (nine plus platform four, yes); the platform slice is funded in the same plan (yes); cross-service writes are priced (the ingestion path is write-local; the two flows that cross ownership get sagas named in the plan, and one is redesigned to stay inside the boundary - R-PLAN-20's smallest-sufficient rule operating inside the pattern choice); the first seam is named (ingestion, because the load data chose it, not because it is interesting). Q9 additionally flags the read-heavy reporting path, which the plan serves from a replica (Pattern 13) rather than extracting another service - the router in section 16.2 exists precisely to produce that pairing.

Verdict: extract ingestion first as the seam service (Pattern 02), keep the rest monolithic until each next seam has its own evidence, add a reporting replica now. The decision record carries the two forcing functions as its evidence section, the saga pricing as consequences, and a review date per future extraction rather than one date for the whole split.

### 17.4 Reading rules for the tree

<a id="tree-reading-rules"></a>

Walk the tree with the evidence table open, and record each branch's evidence as you go - the walkthrough is the decision record's first draft, not a rehearsal for it. When two branches both claim the plan (walkthrough A's Q5/Q7 tension is the canonical example), the ranked attributes decide, and the losing branch is named in the record with its reason (R-PLAN-58). When no branch claims the plan and the walk lands on the default, that is a decision, not a shrug: the record says "Pattern 01 chosen; the exits all lacked evidence," which is the strongest sentence a greenfield structure decision can contain. Patterns combine - walkthrough B's outcome is Pattern 02 plus Pattern 13 - and the combination is legitimate whenever each member of the combination passes its own checklist; what the catalog forbids is adopting a second pattern to answer a question the first one already answers, because that is how structure accretes without anyone deciding it (LAW-P-09).

## 18. Closing: recording the choice

<a id="recording-the-choice"></a>

The catalog's output is not a pattern; it is a decision record that a reviewer can verify without interviewing its author. The mapping is short and load-bearing: the ranked attributes and their evidence come from section 2 (R-PLAN-18); the two or more options compared come from the pattern sections read as priced bundles, lifted into TPL-07's matrix (R-PLAN-17, R-PLAN-19); the chosen pattern's checklist answered item by item becomes the plan's structure obligations (R-PLAN-20, R-PLAN-21); the forcing-function evidence names whether the choice is one-way or two-way, and the reversible ones get review dates (R-PLAN-25, R-PLAN-57); the rejected options keep their reasons (R-PLAN-58); and the whole record stays to one readable page (R-PLAN-60). Checklist AD at Gate 2 (`../checklists/planning-gate-checklists.md`) grades exactly this assembly.

One closing discipline, worth more than any section above: write the exit before the entry. Every pattern section here carries a migration-out subsection, and the honest way to use the catalog is to draft that subsection for your own plan first - which module leaves first, which projection retires first, which tenants carve out, which functions become containers - because an architecture whose exit you cannot write is a one-way door, and one-way doors demand the evidence discipline the reversible ones can skip. The team that can write both directions has chosen a structure; the team that can write only one has chosen a trap, and the record should say which.

## 19. Appendix A - One-page pattern briefs

<a id="appendix-pattern-briefs"></a>

Compact briefs for plan appendices and review meetings: one line of definition, what the pattern buys, what it spends, and its default verdict under LAW-P-15. Each brief links to its section, which is where the forcing functions, failure modes, and checklists live.

**Pattern 01 - Layered architecture and the modular monolith** (section 3). Layers with one-way call direction; one deployable with enforced module boundaries. Buys: time to first value, atomic multi-step correctness, operability at small scale. Spends: divergent scaling, structural isolation, team autonomy. Default verdict: the starting default; every exit needs evidence.

**Pattern 02 - Microservices** (section 4). Independently deployable services around capabilities, each owning its data. Buys: autonomy, divergent scaling, structural isolation. Spends: consistency (sagas), operability (platform), time to value. Default verdict: only with demonstrated calendar and load forcing functions plus funded platform work.

**Pattern 03 - Event-driven architecture** (section 5). Facts published to a broker; consumers react independently. Buys: temporal decoupling, fan-out growth, burst absorption, audit. Spends: immediate consistency, flow legibility, broker ops. Default verdict: enter via the transactional outbox on an existing system.

**Pattern 04 - CQRS** (section 6). Separate write model (invariants) from read projections (query shapes). Buys: read scalability, query flexibility, rebuildability. Spends: read-your-writes, projection ops, storage. Default verdict: only for measured read/write asymmetry; per-projection adoption, never wholesale.

**Pattern 05 - Serverless** (section 7). Provider-run functions plus managed state. Buys: operability (no servers), spiky-load cost, time to value. Spends: tail latency, vendor coupling, statefulness. Default verdict: spiky and glue workloads; interactive cores stay warm and owned.

**Pattern 06 - Hexagonal architecture** (section 8). Domain core with core-owned ports; adapters plug in. Buys: rule testability, vendor replaceability, framework independence. Spends: indirection and setup cost. Default verdict: adopt per boundary where rules or vendors concentrate; CRUD areas skip it.

**Pattern 07 - Pipeline architecture** (section 9). Stages with versioned contracts, checkpoints, backpressure. Buys: throughput, restartability, lineage, per-stage observability. Spends: end-to-end latency, schema-evolution cost. Default verdict: for transformation-shaped work measured in hours, not for interactive flows.

**Pattern 08 - Plugin architecture** (section 10). Core with a versioned SPI, registry, lifecycle, and isolation. Buys: ecosystem extensibility, per-deployment variants. Spends: API governance forever, security surface, upgrade coordination. Default verdict: when named external authors exist and the core API is stable.

**Pattern 09 - Multi-tenant silo** (section 11). A stack and store per tenant behind a control plane. Buys: contractual isolation, residency, blast-radius containment. Spends: per-tenant cost, automation obligations, cross-tenant features. Default verdict: for written contracts and divergent-load tenants, never for the long tail.

**Pattern 10 - Multi-tenant pool** (section 12). One deployment and store; tenancy by enforced row scoping. Buys: near-zero marginal tenant cost, one upgrade path, cross-tenant queries. Spends: isolation, blast radius, hotspot resistance. Default verdict: the long-tail default, contingent on verified scoping invariants.

**Pattern 11 - Multi-tenant hybrid** (section 13). Pool plus silos under one control plane and one codebase. Buys: fit per tenant class, migration-runbook transitions, cost optimization. Spends: dual-topology operations, parity discipline. Default verdict: the steady state once two tenant classes with written requirements exist.

**Pattern 12 - Offline-first** (section 14). Device store as primary; network as sync. Buys: availability in unreliable environments, interaction latency. Spends: conflict correctness, device security, client-migration discipline. Default verdict: adopt by stages - offline reads first; full offline only when the environment forces it.

**Pattern 13 - Read replicas and caching layers** (section 15). Reads served from copies with declared freshness. Buys: read latency and scale, primary protection. Spends: staleness handling, invalidation logic, ops surface. Default verdict: measure first; replicas for reports, surgical caches for hot queries, freshness labels always.

## 20. Appendix B - Pattern interaction map

<a id="appendix-interaction-map"></a>

Patterns do not live alone, and most real plans combine two or three of them. This appendix records the canonical combinations, the tensions that need an explicit ruling, and the adoption sequences that keep each step reversible. It is read at review time more than at planning time: a reviewer facing a design that uses three patterns checks the combination against B.1 and B.2 before reading anything else, because most structural mistakes are not in the patterns but in the seams between them.

### 20.1 Pairings that reinforce

<a id="pairings-reinforce"></a>

| Pairing | How they combine | The seam that must be designed |
| --- | --- | --- |
| 01 + 06 | Layered deployable whose domain layer is a hexagonal core | Ports live at the layer boundary; adapters are the persistence and presentation layers |
| 01 + 13 | Monolith whose report traffic reads a replica | Freshness labels and lag SLOs arrive with the replica, not later |
| 02 + 03 | Services exchanging facts over a bus between sync calls | Outbox per service; schema registry; the sync-path rule (2) from Pattern 02's sketch |
| 02 + 13 | Service extracts carry a replica for their read-heavy reports | Data ownership line: the replica belongs to exactly one service |
| 03 + 04 | The event stream feeds the projections | The outbox is the single feed; no projector reads another projector |
| 03 + 05 | Managed functions as the broker's consumers | DLQ, lag SLO, and quota test per function; cold-start budget on the consumer path |
| 05 + 03 | Event-triggered glue functions around a managed queue | The queue contract is the exit seam to containers (Pattern 05's sketch note 5) |
| 06 + 02 | Hexagonal cores inside extracted services | The port suite becomes the service's contract test suite |
| 07 + 03 | Pipeline stages wired through the broker's topics | Stage contracts and topic schemas are one registry, not two |
| 09 + 11 | Silo fleet managed as the hybrid's enterprise class | The control plane owns silo provisioning; snowflakes are findings |
| 10 + 11 | Pool as the hybrid's long-tail class | The assignment policy decides who leaves the pool; politics does not |
| 04 + 13 | Projections for complex read shapes, caches for hot keys | The data-ownership table says which read copy is a projection and which is a cache; never both for one shape |
| 01 + 08 | Modular monolith whose modules are first-party plugins | The SPI discipline (compatibility suite, deprecation policy) applies internally first |
| 12 + 10 | Offline clients syncing against pooled tenancy | Per-tenant sync scoping; the offline threat model inherits the pool's tenancy rules |

### 20.2 Tensions that need a ruling

<a id="tensions-ruling"></a>

Some pairs fight, and a plan using both must write down which one wins where, or the seam will be decided by whichever team ships last. The recurring rulings:

- 02 versus 01. The default conflict of the whole catalog. The ruling is evidential: splitting evidence (calendar, load, isolation) extracts one seam; everything else stays. A plan that answers "both" without naming which seams split and which stay has not ruled.
- 04 versus 13. Two mechanisms for serving reads. The ruling is by read shape: a shape is either a projection (owned, rebuilt, reconciled) or a cache (TTL, hot keys, audit) - never both, and the freshness contract is written once per shape. A shape served by both will disagree with itself eventually.
- 03 versus 02. A broker inside a mostly-monolithic system is legitimate (the outbox entry path), but the bus must not become the excuse for a half-split: either the events cross team boundaries or they do not, and the ruling names which consumers are which.
- 05 versus 12. Offline clients need durable, always-warm sync endpoints; scale-to-zero functions are neither. The ruling puts the sync service on owned capacity and leaves the bursty per-device fan-out to functions.
- 09 versus 10. Isolation versus cost, the permanent tenancy argument. The ruling is Pattern 11's assignment policy: contract, measurement, or residency decides - nothing else does.
- 08 versus 02. Plugins inside a service mesh multiply boundaries. The ruling keeps the SPI internal to one deployable until the plugin ecosystem and the service split have both earned their evidence separately.
- 12 versus 04. Offline clients are the ultimate read model, and a projection conflict can surface as a device conflict. The ruling declares the device store a projection of the server's projections, with the conflict policy table the single authority for all of them.

### 20.3 Sequencing adoptions

<a id="sequencing-adoptions"></a>

Most patterns here have a cheapest honest entry path, and the entries chain into sequences where every step is shippable and retreatable (LAW-P-02). The common sequences:

1. `01 -> 02`: enforce module boundaries, then strangle one seam out. The enforcement step is what makes the extraction verifiable; reversing the order produces the distributed monolith.
2. `01 -> 03`: add the transactional outbox inside the monolith, then move the relay to a broker when fan-out evidence arrives. The vocabulary arrives before the infrastructure.
3. `10 -> 11 -> 09`: pool first, control plane abstraction second, first carve third. Each step is invisible to users and reversible.
4. `13 -> 04`: replica for reports first (no invalidation logic), projection only when a read shape outgrows what a replica can express.
5. `05 -> containers`: functions behind queue contracts graduate to containers one at a time when sustained load crosses the cost crossover. The queue contract is the sequence's invariant.
6. `12 stage one -> stage two -> stage three`: offline reads, then queued mutations, then full offline - each stage retreatable to the previous one.

The anti-sequence deserves its own line: adopting the complex member of a pair first because the simple member will "obviously" follow. Every sequence above starts cheap precisely so that the expensive step has evidence by the time it is taken. A plan whose adoption order starts expensive has skipped its own forcing functions, and the review question is always "what evidence will exist by the time this step starts."

### 20.4 The accretion warning

<a id="accretion-warning"></a>

The interaction map's quiet message is that structure accretes. Each pattern here was, at some point, the right answer to a measured problem, and most over-structured systems are the museum of those right answers - each one kept after its forcing function expired. The catalog's defense is procedural rather than clever: every pattern adoption gets a review date (R-PLAN-57), every pattern's checklist includes its exit route, and the decision record names what evidence would retire the pattern again. A structure decision without a retirement trigger is not a decision; it is an acquisition. Reviewing the pattern inventory annually - which patterns are live, which forcing functions still hold, which exits are still written - is the cheapest architecture review that exists, and it is the closing recommendation of this catalog.

## 21. Appendix C - The evidence table and reviewer quick answers

<a id="appendix-evidence-table"></a>

The decision tree in section 17 consumes evidence, and evidence that lives in meeting notes is not evidence a reviewer can verify. The evidence table is the artifact that fixes both: one row per ranked attribute or forcing function, filled before the tree is walked, attached to the decision record after it is walked. The blank form and a filled example follow; the reviewer quick answers close the appendix with the questions that come up at Gate 2.

### 21.1 The blank evidence table

<a id="blank-evidence-table"></a>

| Row | Ranked attribute or forcing function | Observable measure | Current value or status | Threshold that triggers the branch | Evidence artifact and owner |
| --- | --- | --- | --- | --- | --- |
| 1 | (attribute or forcing function) | (metric, statement, or clause) | (number, quote, or document reference) | (the value at which the tree branches) | (link + named owner, R-PLAN-45) |
| 2 |  |  |  |  |  |
| 3 |  |  |  |  |  |

Rules for filling: one row per claim; the measure must be observable (R-PLAN-38's discipline); the threshold is written before the value is known where possible, because a threshold invented after the data arrives is a threshold fitted to a conclusion; and every row carries an owner who can produce the artifact at review time. Three rows is the working minimum for a structure decision; five to eight is typical for a platform-scale choice.

### 21.2 The filled example (walkthrough A's table)

<a id="filled-evidence-table"></a>

| Row | Ranked attribute or forcing function | Observable measure | Current value or status | Threshold that triggers the branch | Evidence artifact and owner |
| --- | --- | --- | --- | --- | --- |
| 1 | Time to first value (ranked 1) | Days from approval to first paying-customer slice | Plan targets 21 days; monolith spike suggests 15 | If platform build-out pushes past 30, re-rank | Plan section 3; owner: team lead |
| 2 | Correctness of multi-step writes (ranked 2) | Booking transaction test suite results | Atomic in one ACID boundary today | Any requirement to split booking across stores | Domain test report; owner: backend |
| 3 | Tenancy economics | Unit model: cost per tenant at 500 tenants | Pool cost fits; silo cost exceeds tier pricing by 6x | First written isolation contract | Business model sheet; owner: product |
| 4 | Connectivity in operating environment | Design partner operating statement | "Depot networks are reliable; outages under 5 min" | A contract requiring offline operation | Partner letter; owner: account lead |
| 5 | Split forcing functions | Release-calendar conflicts, load divergence | One team; no calendar conflict; load uniform | 2+ teams with conflicting cadence, or 10x load divergence | Load data dashboard; owner: platform |

The table is what makes the walkthrough auditable: every branch in section 17.2 points at one of these rows, and a reviewer can disagree with a branch by attacking a row rather than the whole design. That is the point. Structure arguments become tractable exactly when they shrink to a row.

### 21.3 Reviewer quick answers

<a id="reviewer-quick-answers"></a>

- The plan says event-driven but contains no broker operations slice. Find against: Pattern 03's checklist requires DLQs, lag SLOs, and schema rules in the plan (R-PLAN-48). The pattern without its ops slice is its failure modes with the dates left blank.
- The plan adopts CQRS "because the reads will get heavy." Ask for the row: which query, what ratio, measured how (R-PLAN-40)? No row, no split - the pattern's checklist says the asymmetry is shown with data, not asserted.
- The proposal is microservices with a shared reporting database. Find against: the data rule is the price of admission (Pattern 02, failure mode 2). A replica per service is the legitimate shape; a shared schema is the integration database wearing a replica's name badge.
- The tenancy decision is "hybrid" with no assignment policy. Pattern 11's checklist requires the published policy; without it, assignment is politics with a budget, and the fleet economics will be discovered in a quarterly cost review nobody wins.
- The offline-first plan has no conflict policy table. Blocking: failure mode 1 of Pattern 12 is the users discovering the policy by losing data. The table is a product decision, and the plan cannot be approved without it (R-PLAN-21).
- The caching proposal caches everything "to be safe." Find against: cache-aside on measured hot queries only (Pattern 13's checklist); "everything" is a maintenance subscription and a staleness surface bought sight unseen (LAW-P-10).
- Two options were compared and both are the same pattern at different scales. R-PLAN-54 requires two viable options including the smallest; two sizes of one bundle is one option, and the smallest sufficient structure (usually Pattern 01 or the smallest variant of the chosen pattern) must appear as a real alternative.
- The decision record contains the pattern but not the exit. Return it: section 18's discipline - the exit written before the entry - is what separates a choice from a trap, and R-PLAN-25's classification is a Gate 2 item.
- The team cites this catalog as authority for the choice. Correct the framing gently: the catalog prices options; the ranked attributes and the evidence table decide. Authority here belongs to the recorded evidence, which is why every section ends in a checklist rather than a verdict.

## 22. Appendix D - Glossary

<a id="appendix-glossary"></a>

Terms used across the catalog, defined as this file uses them. Where a term is loaded in the industry, the definition below is the one the ratings and checklists assume.

- Adapter: code that implements a port (outbound) or calls one (inbound); the only place a framework or vendor name is spoken in a hexagonal core.
- Blast radius: the set of tenants, capabilities, or components affected when one thing fails; the attribute the silo buys and the pool taxes.
- Cache-aside: the application-managed caching pattern: check, miss, read source, populate with TTL; invalidation is the application's problem.
- Checkpoint: recorded progress in a pipeline or sync process that lets a restart resume instead of repeat; the artifact the kill test verifies.
- Contract test: a test run in CI that verifies one side of a boundary against the declared contract, so schema and interface drift fail the build rather than production.
- DLQ (dead-letter queue): the destination for messages or records that repeatedly fail processing; the artifact that turns poison messages into human-readable work.
- Expand-and-contract: the migration discipline that adds the new shape, backfills, switches readers, and removes the old shape in separate verifiable steps; the alternative to the big-bang alter.
- Freshness contract: the written, observable statement of how stale a served value may be, per read shape; the honesty layer of Patterns 04, 13, and 12.
- Forcing function: evidence that makes a pattern the (or a) right answer - a contract clause, a load measurement, an operating statement; the currency of every checklist in this file.
- Idempotency: the property that applying the same operation twice has the same effect as once; the correctness floor for event consumers, pipeline stages, and retries.
- Integration database: the failure where separately deployed components share tables, reintroducing the coupling a split was supposed to remove.
- Noisy neighbor: a tenant whose load degrades others sharing the pool; the failure the quota system blunts and the carve-out fixes.
- One-way door: a decision whose reversal costs more than redoing the work it governed; the classification R-PLAN-25 requires and section 18's exit test operationalizes.
- Outbox (transactional): writing the event into a table inside the same transaction as the state change, with a relay publishing afterward; the dual-write fix and the entry path for Pattern 03.
- Parity matrix: the verification artifact proving features work in both topologies of a hybrid tenancy; the dam against feature drift between classes.
- Port: an interface the domain core owns and words, stating what the core needs (outbound) or offers (inbound); the contract adapters plug into.
- Projection: a purpose-built read model fed from change events; owned, rebuilt, and reconciled - a cache's stricter sibling.
- Ring: an ordered sequence of tenant or deployment groups through which upgrades progress; the artifact whose starvation Pattern 09's failure mode 2 names.
- Row-level security: database-enforced tenant scoping that fails closed when a predicate is missing; the pool pattern's backstop.
- Single-flight: collapsing concurrent misses on one key into one underlying fetch; the stampede fix.
- Strangler: migrating by routing traffic to new implementations one seam at a time while the old system keeps serving; the entry mechanism for Patterns 02, 03, and 12's stages.
- Walking skeleton: the first end-to-end vertical slice with the structure's rules already holding; R-PLAN-31's vehicle for structural discipline.

## 23. Appendix E - Mapping to the skill's rules and laws

<a id="appendix-mapping"></a>

The traceability table below maps each pattern to the rules and laws its checklist primarily enforces, and to the workflow that turns the section into a decision. It exists so that a reviewer grading Checklist AD can trace any catalog-driven obligation back to its authority in one hop, in the same direction the laws volume's Appendix A traces rules to laws.

| Pattern | Primary rules | Primary laws | Workflow |
| --- | --- | --- | --- |
| 01 Layered / modular monolith | R-PLAN-17, 20, 27, 31, 33 | LAW-P-01, 02, 15 | WF-P-02, WF-P-07 |
| 02 Microservices | R-PLAN-21, 22, 23, 24, 48 | LAW-P-01, 09, 15 | WF-P-07, WF-P-03 |
| 03 Event-driven | R-PLAN-21, 42, 51, 22 | LAW-P-11, 12 | WF-P-07, WF-P-05 |
| 04 CQRS | R-PLAN-38, 40, 42, 48 | LAW-P-10, 12 | WF-P-07, WF-P-09 |
| 05 Serverless | R-PLAN-48, 21, 43 | LAW-P-12, 15 | WF-P-02, WF-P-09 |
| 06 Hexagonal | R-PLAN-22, 39, 41, 26 | LAW-P-11, 15 | WF-P-03, WF-P-07 |
| 07 Pipeline | R-PLAN-41, 42, 43, 29 | LAW-P-13, 02 | WF-P-08, WF-P-02 |
| 08 Plugin | R-PLAN-53, 57, 22 | LAW-P-11, 10 | WF-P-06, WF-P-07 |
| 09 Tenant silo | R-PLAN-45, 48, 49, 51 | LAW-P-12, 14 | WF-P-04, WF-P-07 |
| 10 Tenant pool | R-PLAN-42, 49, 51 | LAW-P-11, 15 | WF-P-07, WF-P-04 |
| 11 Tenant hybrid | R-PLAN-23, 37, 51 | LAW-P-01, 11 | WF-P-07 |
| 12 Offline-first | R-PLAN-38, 21, 44 | LAW-P-11, 12, 14 | WF-P-09 |
| 13 Replicas / caching | R-PLAN-40, 38, 51 | LAW-P-12, 10 | WF-P-09, WF-P-07 |

Reading notes. The rules column names where a pattern's checklist finds its enforcement teeth; the laws column names the forces that make the checklist non-negotiable; and the workflow column names the procedure that schedules both. A pattern's checklist citing a rule the team has waived locally is a legitimate combination, but the waiver must be recorded per the catalog's exception discipline, and the laws column is exactly what the team gives up when it waives - which is why this table exists in one place instead of being re-derived per review.

## 24. Appendix F - Adopting the catalog in a team

<a id="appendix-adoption"></a>

Adoption is behavioral, not ceremonial: the catalog is adopted when structure decisions start arriving with evidence tables and answered checklists, and it is not adopted when it becomes a document that plans reference in passing. The notes below compress what the first month of real use tends to teach.

First use should be one real decision, end to end. Pick the next structure decision that is actually open - not a re-litigation of something already shipped - and walk section 17 with the evidence table from Appendix C filled honestly. One walkthrough teaches the method better than any amount of reading; the catalog is a reference, and reading it cover to cover before doing anything is the wrong order for nearly everyone, exactly as the rule catalog says of itself.

Where the catalog plugs into the skill's loop: WF-P-07 (architecture decision with options and ADR) is the workflow that consumes this file, with the pattern sections as the option generator, the matrix in section 16 as the comparison input to TPL-07, and Checklist AD (`../checklists/planning-gate-checklists.md`) as the grading gate. Teams that already run the workflows should expect the catalog to add one artifact - the evidence table - and one habit, the exit subsection drafted before the entry.

The maintenance cadence is annual and short. Once a year, inventory the live patterns: which are running, which forcing functions still hold, which exits are still written, which review dates have passed without review. An hour of inspection catches the museum problem (section 20.4) while it is still cheap, and it produces the supersede decisions that keep the decision record honest (R-PLAN-56).

The five common misuses, named so the first month can catch them:

1. Pattern-first planning. Someone arrives wanting the pattern and reads sections hunting for justification. The catalog's order is evidence, ranking, then patterns; reversing it produces decisions that look argued and are not.
2. Borrowing ratings without reading. Lifting a `++` from the matrix in section 16 without reading the trade-offs table that priced it. The matrix is a summary; the "why" column is the content, and a plan that cites ratings without mechanisms will not survive Checklist AD.
3. Using the catalog to win arguments. The file prices options; it does not adjudicate between teams. When a walkthrough is run to confirm a decision already made, the evidence table will be fitted to the conclusion, and a reviewer can smell it by checking whether thresholds were written before the data arrived.
4. Skipping the forcing-function evidence. Every checklist requires evidence for its branches, and the most common grading failure at Gate 2 is a branch taken on assertion. The evidence table exists so that this failure is visible in the artifact rather than in the meeting.
5. Adopting combinations without rulings. Two patterns whose tension needs a ruling (section 20.2) combined silently. The ruling is one sentence in the decision record; its absence is a finding.

Adapting the catalog locally is legitimate and expected. Teams add local patterns with the same section shape (the eight subsections are a template), weight the attributes table to their context, and record local defaults - a payments team may make Pattern 06 the presumptive default, a data team may do the same for Pattern 07. Local defaults live in a short addendum file with the same traceability discipline as the skill's other local adaptations: the citation chain from pattern to rule to law stays intact, so a review can still ask "which force does this default guard against," and get an answer.

What the catalog is not: it is not a tutorial on distributed systems (definitions live in Appendix D and go no deeper), it is not approval (approval is Gate 2), and it is not a substitute for the ranked attributes (section 2's first paragraph is the load-bearing one). It is the priced menu that makes R-PLAN-17's two-viable-options obligation cheap to satisfy honestly - which is the whole reason it exists.

## 25. Appendix G - Three rapid decision walkthroughs

<a id="appendix-walkthroughs"></a>

Three more walks of the section 17 tree, compressed to the shape a planning session actually produces: context, evidence rows, the branch answers, and the verdict with its record notes. Each is fictional but written to be recognized; none is a template to copy, because the branches are only as honest as the evidence rows behind them.

### 25.1 The data platform decision: pipeline, event-driven, or CQRS

<a id="walkthrough-c"></a>

Context. A retail analytics team of six must land supplier inventory feeds from forty suppliers, normalize them, and serve them to dashboards and a replenishment model. Runs currently take four hours as one script and fail at step five, restarting from zero. Ranked attributes: throughput, restartability, then modifiability.

Evidence rows: run duration 4.2 hours with 1.8-hour mean time to restart failure (incident log); supplier feed arrival is batchy with a 9x burst factor (load data); dashboards tolerate 15-minute staleness per product sign-off (requirement doc); one team owns the whole flow (org fact).

The walk. Q1: transformation-shaped, hours-long, lineage-bound - yes, on the run-duration row, and the branch goes to Pattern 07. The pause the walk forces: dashboards and a consumer model suggest Pattern 04 might also apply, and Q9 would send reads to projections or replicas. The ruling: freshness is 15 minutes, which a replica (Pattern 13) serves with no invalidation logic; a projection system is not justified yet, and the record says so explicitly - Pattern 04 is revisited when a read shape outgrows what a replica expresses. Events (Pattern 03) appear only inside the pipeline as the broker feeding stage boundaries, per the 07+03 pairing.

Verdict. Pipeline architecture with contract-tested stage schemas, checkpointing proven by a kill test, and a reporting replica with a lag SLO. Record notes: the rejected CQRS option is recorded with the reason (freshness tolerance makes a replica sufficient; R-PLAN-58), and the review date is the first dashboard query that the replica's lag budget cannot serve.

### 25.2 The field-ops decision: offline stages and where sync runs

<a id="walkthrough-d"></a>

Context. A facilities-inspection product, eight engineers, customers running inspections in hospitals and tunnels. The current app loses work when connectivity drops mid-inspection. Ranked attributes: availability during outages, interaction latency, then correctness of inspection records.

Evidence rows: customer operating statements name 1-3 hour outages as normal (partner letters); inspection records are append-mostly with two concurrent-edit conflicts per tenant per week observed in the pilot (pilot telemetry); devices are company-provisioned tablets (device policy doc); sync volume is small but reconnection happens in waves at shift change (pilot load data).

The walk. Q4: unreliable connectivity is documented - the branch goes to Pattern 12, and the stage question is answered by the conflict data: append-mostly records with rare conflicts make queued mutations (stage two) the right scope, not full offline with CRDTs. The pause the walk forces: the sync service itself must be warm and durable, so serverless (Q5's candidate) is ruled for the bursty notification fan-out but ruled out for the sync endpoint - section 20.2's 05-versus-12 ruling, written into the record. The reconnection-wave row sends the sync design to jitter plus backpressure with a shaped load test before launch.

Verdict. Offline-first at stage two (offline reads plus queued mutations), sync service on owned capacity, functions for fan-out notifications, conflict policy table with server-arbitrated resolution for the two conflicting record types. Record notes: stage three is explicitly deferred, not rejected; the exit from stage two back to stage one is written; review date is the first customer operating statement that names continuous offline operation.

### 25.3 The SaaS decision: pool, silo, or hybrid

<a id="walkthrough-e"></a>

Context. A horizontal workflow SaaS at 3,200 self-serve tenants on pooled infrastructure, negotiating its first two enterprise contracts. Legal has drafted a "dedicated database" clause for one; the other's procurement asks for residency in one region. Ranked attributes: cost per tenant, then isolation for the contracting class, then operability.

Evidence rows: unit economics table shows pooled marginal cost per tenant near zero and a modeled silo cost at 22x tier price (business model sheet); the first contract's clause is written and legal-approved (contract draft); the second contract's residency requirement covers data storage and backups (procurement document); the team has one platform engineer (org fact).

The walk. Q2: a written contract demands isolation - yes. Q3: do both classes exist? Yes, on the evidence: 3,200 pooled tenants plus two contracting tenants with written requirements. The branch says Pattern 11, and the pattern's own checklist disciplines the walk immediately: the control plane abstraction is introduced first (pool-only, invisible), the first carve is scoped as its own migration project with reconciliation gates, and the assignment policy is written before the second silo can be requested. The pause the walk forces: 22x cost on one platform engineer is a staffing risk, and R-PLAN-23 prices it as a named coordination cost in the record rather than a hope.

Verdict. Hybrid: pool unchanged for the long tail, two silos carved per the template, control plane introduced first, assignment policy published (contract clause, residency requirement, or measured hotspot - nothing else). Record notes: steady-state distribution estimated at under 2 percent of tenants in silos, which anchors the cost model; review date is the contract-renewal cycle, when the second clause either arrives or lapses.

## 26. Appendix H - Quick answers about this catalog

<a id="appendix-quick-answers"></a>

The questions that come up in the first weeks of use, answered short enough to be used in a meeting.

- Do I have to read a whole pattern section before choosing it? No, and the sections are built for the opposite: read the decision checklists of the candidate sections first, in ten minutes, then read fully only the section that survives. The checklist-first order is stated in section 1 because it works under deadline pressure, which is when catalogs get used.
- The structure I need is not in the catalog. Write a local pattern addendum using the same eight subsections as a template, and start from the nearest section here as the base - most absent patterns are a variant of one present (a lakehouse is a pipeline and a serving layer; a service mesh is Pattern 02's platform made explicit). Local patterns get the same traceability: rule, law, workflow.
- Can a plan combine more than two patterns? Yes, with two conditions: each pattern passes its own checklist, and every pair listed in section 20.2 carries its written ruling. Combinations beyond three are rare enough that the review question becomes "which forcing function does the third pattern answer that the first two do not."
- The evidence a branch needs does not exist and cannot be produced cheaply. That is a finding, not a reason to branch on assertion. The honest response is the smallest structure consistent with what is known, plus an experiment that produces the evidence (LAW-P-12), scheduled through WF-P-09 - which is what "prefer the reversible option when evidence is thin" (R-PLAN-26) means in this file.
- Who owns the structure decision? The evidence table's owner column names a person per row, and the decision record names one accountable author, per R-PLAN-45's ownership discipline. A structure decision with no owner is a drift waiting for a quarter.
- How does this relate to decision records? Directly: the record (TPL-01 or TPL-02) consumes the ranked attributes, the evidence table, the matrix rows, and the rejected options with reasons, per R-PLAN-53, R-PLAN-54, R-PLAN-58, R-PLAN-57, and R-PLAN-60. The catalog is the argument's material; the record is the argument.
- The team disagrees with a rating in the matrix. Ratings are summaries with mechanisms; a team may re-rate locally by producing the mechanism-level argument in its own trade-offs table, recorded with the decision. What a team may not do is cite a rating while silently disagreeing with its why-column - that is borrowing the authority without the argument.
- When is the tree re-run? At the review date attached to the decision (R-PLAN-57), at any material new evidence, and at organizational change - reorgs, acquisitions, and team splits change Conway's Law inputs, which is why the tree's organization questions cite LAW-P-01. A structure decision that survives a reorg unchanged is rare and worth checking explicitly.

## 27. Appendix I - The one-meeting structure review

<a id="appendix-structure-review"></a>

A forty-five-minute agenda for reviewing a structure decision with this catalog, written to be run by a reviewer who did not author the plan. The agenda's purpose is to make the review mechanical enough to be fast and substantive enough to be real: every segment consumes a specific artifact, and a missing artifact is the finding, not a discussion prompt.

| Minutes | Segment | The reviewer checks | Artifact consumed |
| --- | --- | --- | --- |
| 0-5 | Ranking | The ranked attributes are named, at most three are "must optimize," and each has an observable measure | Section 2's discipline; the plan's attribute table |
| 5-15 | Evidence | Every evidence-table row's artifact exists, is current, and its threshold was written before the value was known | Appendix C's table attached to the record |
| 15-25 | The walk | The tree's branches replay against the evidence rows; each "yes" points at a row; defaults are explicit | Section 17; the record's walkthrough section |
| 25-33 | Checklists | The chosen pattern's checklist is answered item by item, with NA marked honestly | The pattern section's 3.8-equivalent checklist |
| 33-40 | Rulings and exit | Any tension pair from section 20.2 carries its written ruling; the exit subsection is drafted and specific | Section 20.2; the record's exit paragraph |
| 40-45 | Record | Options compared including the smallest, rejections carry reasons, review date set, one page | R-PLAN-54, R-PLAN-58, R-PLAN-57, R-PLAN-60 |

Outputs of the meeting are fixed: a verdict (approved, approved with named risks, returned for repair), the graded checklist, and - when returned - the specific rows or checklist items that failed. The agenda deliberately ends on the record rather than the diagram, because the record is what the next reviewer, next quarter, will actually have; a structure decision that cannot survive its own record was not made, it was performed.

The failure signs to watch for are the gate-theater patterns from `../checklists/planning-gate-checklists.md` applied to this agenda: evidence rows filled after the decision with fitted thresholds; a walkthrough that never pauses at a losing branch; checklists answered all-pass in a plan whose trade-offs table has no minus signs; an exit paragraph that says "we would reassess." Any one of them converts the segment into a repair item, which is the agenda working as intended - a review that finds nothing in forty-five minutes has either reviewed an unusually honest plan or looked at nothing, and the artifacts decide which.

Adoption note for teams running this meeting the first time: run it on a decision that is genuinely open, not on a done deal seeking confirmation, and let the walkthrough pause where it pauses. The catalog's value compounds through exactly these meetings - each one either produces a defensible record or produces the evidence that the next one will need, and both outcomes are the catalog working.

## 28. Appendix J - Weighting the attributes by context

<a id="appendix-weighting"></a>

Section 2's attributes are the currency every pattern in this file is priced in, but their ranking is context-dependent, and a ranking inherited from the wrong context misprices everything downstream. This appendix gives base weights per common context, a worked example of converting weights into the ranked attributes the tree consumes, and the weighting anti-patterns that show up in review. The weights are defaults to argue with, not values to trust: the evidence table (Appendix C) is where the argument lands.

### 28.1 Base weights by context

<a id="base-weights"></a>

Legend: H = typically must-optimize in this context, M = typically matters, L = typically secondary. These are starting positions; the plan's own constraints move them.

| Attribute | Greenfield startup | Enterprise internal platform | Regulated B2B SaaS | Data-heavy product | Consumer mobile |
| --- | --- | --- | --- | --- | --- |
| Time to first value | H | M | M | M | H |
| Correctness | M | H | H | M | H |
| Availability | M | H | H | M | M |
| Latency | L | M | M | M | H |
| Scalability | L | H | M | H | H |
| Modifiability | H | M | M | M | M |
| Isolation / security | L | M | H | L | M |
| Operability | M | H | H | H | M |
| Cost | H | M | M | H | M |
| Team fit | H | H | M | M | H |

Reading notes. The greenfield column prices survival: time to value, modifiability (the model will change), cost, and team fit dominate, and the structure that serves them is Pattern 01 almost by construction. The enterprise platform column prices coordination: availability, scalability, operability, and team fit dominate because the failure being avoided is organizational, which is why the tree's organization questions weigh heavier there. The regulated column prices the audit trail: correctness, isolation, and operability, with cost explicitly secondary - the context where silo patterns and hexagonal discipline earn their keep. The data-heavy and mobile columns are shaped by their physics: throughput and restartability for one, latency and availability for the other, which is why Patterns 07 and 12 appear in their futures.

### 28.2 Worked weighting: the regulated B2B SaaS

<a id="weighted-example"></a>

A compliance-driven workflow product for healthcare providers, forty engineers, selling to hospital systems. Weighting the attributes from the regulated column: correctness, isolation, and operability rank must-optimize; modifiability, availability, latency, and scalability rank matter; time to first value and cost rank secondary. Converting to the tree's inputs: Q2 asks for written tenant isolation requirements, and the context supplies them as a matter of course - hospital procurement produces them in every contract, so the branch is structurally likely before any deal is signed. Q7 asks whether domain rules are the asset with vendor transitions plausible, and in healthcare the answer is usually yes (claim engines, identity providers, e-signature vendors all rotate). The typical landing: Pattern 11 for tenancy (pool for clinics, silos for hospital systems with contracts), Pattern 06 for the rules-heavy core, and Pattern 13's replicas for the reporting load that audit requirements generate. The walkthrough that produced this landing in the wild took forty minutes with three evidence rows: the contract template's isolation clause, the vendor-rotation history, and the audit-report load profile. The point of the example is not the landing - it is that the context's weights made three of the tree's branches predictable before the meeting, which is what weighting is for.

### 28.3 Weighting anti-patterns

<a id="weighting-anti-patterns"></a>

- The everything-high ranking. Eight attributes marked must-optimize is a ranking where nothing was risked, and it predicts a design that optimizes for not having decided. The fix is forced choice: at most three Hs, and the reviewer checks the count first.
- Stakeholder inflation. Each stakeholder raises their attribute one notch, and the ranking converges to uniform. The fix is ownership: the ranked list has one author, and dissenting stakeholders get their attribute into the evidence table with a threshold instead of into the ranking.
- The unmeasured must-optimize. An attribute ranked H with no observable measure is an assertion wearing a rank; section 2's rule pairs every top rank with a measure, and the review checks the pairing before the tree runs.
- Inherited context. Weights copied from a past project because "we always do it this way" - the fastest way to misprice a decision whose context changed. The fix is one question per weight: what in this plan makes it H?
- The fashion weight. An attribute raised to justify a preferred pattern (scalability for a five-team product, isolation without a contract). The recency and constituency tests from section 2 apply to rankings too.

### 28.4 From weights to the walk

<a id="weights-to-walk"></a>

The conversion is mechanical and worth doing in the open. Take the three must-optimize attributes, write the observable measure beside each (they become evidence-table rows), and ask the tree's domain-shape questions first (Q1 through Q4), because domain shape is where contexts differ most and where the wrong context shows earliest. The context whose weights say "correctness, isolation, operability" answers Q2 yes-on-structure; the context whose weights say "time to value, modifiability, team fit" answers it no-on-structure, and the two contexts land in different sections of this catalog without anyone having to win an argument. That is the appendix's actual function: not to rank for the team, but to make the ranking's origin visible enough that the review can audit it in the first five minutes of the one-meeting structure review in Appendix I.
