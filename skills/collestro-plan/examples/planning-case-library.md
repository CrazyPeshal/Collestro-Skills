# Planning Case Library

<a id="planning-case-library"></a>

This volume contains fourteen worked planning cases. Each case starts from a request exactly as a requester wrote it, including the vague ones, and walks the full path defined in `../collestro-plan.md`: restate the request, inspect the project, define the problem, map the constraints, generate options, choose and justify, decompose into vertical slices, define verification, and record risks. The cases exist because the middle layers of this skill, the rules in `../rules/planning-rule-catalog.md` and the procedures in `../workflows/planning-workflows.md`, describe the shape of good planning but not its texture. Texture is what a planner needs at four in the afternoon, when the request is one sentence long and the meeting is tomorrow.

Every case is fictional but written to be realistic. The teams have the constraints real teams have, the codebases have history, the data has edge cases, and the first estimate is wrong in the way first estimates are wrong. The companies, products, people, and numbers are invented; the situations are the ordinary ones that produce most planning failures. Where a case cites a rule or a law, the citation is load-bearing: if a case's move seems arbitrary, follow the citation until the force behind it is visible, and if no force is visible, treat the case as a defect in this volume and fix it through the same change control the catalog uses.

Read one case end to end before your own planning session, not all fourteen. This is a reference, not a curriculum. Section 17 indexes the cases by situation so that a planner holding a raw request can find the closest case in one step, then adapt the moves rather than the words.

Companion files:

- `../collestro-plan.md` - the skill that defines the workflow every case follows.
- `../laws/planning-laws.md` - the forces the cases work around (LAW-P-01 to LAW-P-15).
- `../rules/planning-rule-catalog.md` - the rules the cases apply (R-PLAN-01 to R-PLAN-60).
- `../workflows/planning-workflows.md` - the procedures the cases instantiate (WF-P-01 to WF-P-09).
- `../templates/adr-and-plan-templates.md` - the blank forms the artifacts in these cases were filled from.

## Table of contents

<a id="toc"></a>

- [1. How to use this library](#how-to-use-this-library)
- [2. The common case shape](#common-case-shape)
- [3. Case 01 - The vague request: "add search"](#case-01)
- [4. Case 02 - The refactor request: "clean up the services"](#case-02)
- [5. Case 03 - The data migration: order line items out of JSON](#case-03)
- [6. Case 04 - API addition with a pagination decision](#case-04)
- [7. Case 05 - Third-party integration: identity verification](#case-05)
- [8. Case 06 - A performance problem turned into a plan](#case-06)
- [9. Case 07 - Accessibility retrofit plan](#case-07)
- [10. Case 08 - Feature flag rollout plan](#case-08)
- [11. Case 09 - Data model change: status string to state machine](#case-09)
- [12. Case 10 - Monolith-to-module extraction: the notification engine](#case-10)
- [13. Case 11 - Multi-tenant isolation plan](#case-11)
- [14. Case 12 - Offline-first addition](#case-12)
- [15. Case 13 - i18n readiness plan](#case-13)
- [16. Case 14 - Deprecation plan: public API v1 sunset](#case-14)
- [17. Index by situation](#index-by-situation)

## 1. How to use this library

<a id="how-to-use-this-library"></a>

Find the case whose trigger sentence most resembles yours, read it end to end, and then plan your own work against the nine headings in section 2 rather than against the case's content. Copying a case's solution is the failure mode; the cases share a method, not answers. Two situations that look alike can deserve opposite decisions because the constraints differ, which is why every case writes its constraints before its options.

| If your request sounds like | Read first | Workflow it instantiates | Dominant rules |
| --- | --- | --- | --- |
| "Add search" or any feature named as a noun | Case 01 | WF-P-01 | R-PLAN-01 to R-PLAN-08 |
| "Clean up the services" or "pay down the tech debt" | Case 02 | WF-P-03 | R-PLAN-09, R-PLAN-17, R-PLAN-27 |
| "Move this data" in any form | Case 03 | WF-P-04 | R-PLAN-33, R-PLAN-49, R-PLAN-42 |
| "Add an endpoint partners can use" | Case 04 | WF-P-06 | R-PLAN-22, R-PLAN-25, R-PLAN-38 |
| "Integrate with vendor X" | Case 05 | WF-P-05 | R-PLAN-21, R-PLAN-46, R-PLAN-22 |
| "It is slow, fix it" | Case 06 | WF-P-01, WF-P-09 | R-PLAN-40, R-PLAN-12, R-PLAN-38 |
| "We got an accessibility complaint" | Case 07 | WF-P-01 | R-PLAN-02, R-PLAN-29, R-PLAN-43 |
| "Ship it behind a flag" | Case 08 | WF-P-08 | R-PLAN-36, R-PLAN-51, R-PLAN-30 |
| "Change the status field" or any model change | Case 09 | WF-P-04 | R-PLAN-13, R-PLAN-42, R-PLAN-16 |
| "Extract X from the monolith" | Case 10 | WF-P-07, WF-P-03 | R-PLAN-22, R-PLAN-31, R-PLAN-33 |
| "We need real tenant isolation" | Case 11 | WF-P-07 | R-PLAN-21, R-PLAN-49, R-PLAN-44 |
| "It must work offline" | Case 12 | WF-P-09 | R-PLAN-06, R-PLAN-42, R-PLAN-47 |
| "We will need translations eventually" | Case 13 | WF-P-01 | R-PLAN-20, R-PLAN-14, R-PLAN-35 |
| "Turn off the old thing" | Case 14 | WF-P-04 | R-PLAN-51, R-PLAN-45, R-PLAN-44 |

Three usage notes. First, the cases are honest about economics: several choose the option that does the least, because the smallest sufficient structure (LAW-P-15) is a law here, not a slogan. Second, every case's "what was not planned" section matters as much as its decision; scope discipline is where plans actually die. Third, when your situation matches two cases, read both and expect the decision to differ, then write one sentence in your plan explaining which constraint produced the difference. That sentence is usually the most valuable line in the plan.

## 2. The common case shape

<a id="common-case-shape"></a>

Every case uses the same nine subsections, in the same order, so that cases are comparable and a planner can find the part they need in seconds. The shape mirrors the workflow steps in `../workflows/planning-workflows.md` and groups the catalog's rules by phase.

| Subsection | Answers | Governed by |
| --- | --- | --- |
| The request as received | What arrived, verbatim, with context about who sent it and why | R-PLAN-01 |
| Problem statement | User, situation, barrier, outcome, outcome signal, scope, non-goals | R-PLAN-02 to R-PLAN-06, R-PLAN-08 |
| Constraints | Technical, business, operational, and legal forces the plan must respect | R-PLAN-16 |
| Options considered | At least two viable approaches with named trade-offs, including the smallest | R-PLAN-17 to R-PLAN-20 |
| Decision and why | The choice, the reasons, reversibility class, where the record lives | R-PLAN-25, R-PLAN-53 to R-PLAN-58 |
| Slices and verification | Vertical slices, each with a concrete verification method | R-PLAN-27 to R-PLAN-37, R-PLAN-43 |
| Risks and cheapest experiments | Named owners, material risks, cheapest experiment, timebox | R-PLAN-45 to R-PLAN-48 |
| What was not planned, and why | Explicit non-goals and deferred items with reasons | R-PLAN-03, R-PLAN-10 (YAGNI) |
| Review date | When the decision is re-examined and what evidence triggers replan | R-PLAN-51, R-PLAN-57 |

The shape is fixed on purpose. A planner under pressure fills a known form faster and more honestly than an empty page, and a reviewer comparing plans across teams can grade structure without grading style. What varies is content: a migration case spends its budget on rollback and gates, a vague-request case spends it on problem definition, an integration case spends it on failure modes. The heading order never changes even when a heading gets two lines; a thin section is information, because it tells the reviewer the team considered the phase and found little of consequence there.

Dates in the cases are consistent within each case but fictional across cases; 2025 and 2026 appear often because concrete dates make review clauses testable. Any date in any case may be shifted to your context without breaking the case's logic.

## 3. Case 01 - The vague request: "add search"

<a id="case-01"></a>

Ledgerline sells invoicing software to small companies. The product team is six people. The request arrived as a Slack message from the head of customer success, quoted here verbatim, and the case shows the full path from that message to an approved plan in nine working days, including the week where the plan nearly died.

### 3.1 The request as received

<a id="case-01-request"></a>

> "Customers keep asking us for search. We need to add search to the app. Can we get this scoped for the next planning cycle? Leadership wants it in Q3."

Context that arrived only after asking: the requester, Dana, runs customer success and has 22 support tickets from the last quarter that mention the word "search". Leadership's interest traces to a renewal call where a customer asked "why can't I just search?" Nobody had written down what those customers were trying to find. The app has invoices, customers, payments, and a document library where customers upload contracts and purchase orders. Navigation today is paginated lists sorted by date, newest first.

The first move is the restatement rule (R-PLAN-01): write the request in your own words and list what is unknown. The restatement is: "Somebody is failing to find something in the app; we do not know who, what, or how often, and leadership has promised a category of feature to fix it." That sentence is deliberately uncomfortable, because it makes visible that the request is a solution looking for a problem (R-PLAN-08).

### 3.2 Problem statement

<a id="case-01-problem"></a>

Inspection before interviewing (R-PLAN-09): the 22 tickets were read and coded. Fourteen are about finding uploaded documents (contracts, POs). Five are about finding an invoice by number. Three are about "that invoice from March", which is time-based navigation, not text search. Support's current workaround is a macro telling customers to use the browser's find-in-page, which works only when the right page is already open.

Four-part statement after two interviews with customers who filed tickets:

| Part | Statement |
| --- | --- |
| User | The finance-operations person at a small company, the one who answers "where is that invoice" for everyone else |
| Situation | Preparing a month-end reply to an auditor or a customer who asked for a specific invoice or contract |
| Barrier | The only navigation is a paginated list ordered by date descending, and uploaded documents are visible only inside one customer's detail page |
| Outcome | They locate a specific invoice or document in under 30 seconds using whatever identifying detail they have: number, customer name, amount, or a word from the document |

Outcome signal (R-PLAN-05): median time-to-find on a five-task scripted test, against a seeded corpus. Baseline measured before any work: 3 minutes 40 seconds. Target: under 30 seconds. Secondary signal: the "cannot find document" support category, currently 22 tickets per quarter, drops to zero for two consecutive months.

Scope: invoice search by structured fields and document search by extracted text. Non-goals: cross-customer admin search, semantic or concept search, full-text search of invoice line items, and replacing the customer list filters. Each non-goal exists because a ticket category or a stakeholder asked for it and the evidence says not yet; non-goals without a reason are decoration.

### 3.3 Constraints

<a id="case-01-constraints"></a>

- Stack: Django monolith on Postgres 14, documents in S3 with metadata rows in Postgres, no search infrastructure, one part-time infrastructure engineer.
- Data: 1.9 million invoice rows, 88,000 documents, average document six pages; document text exists only inside the PDFs.
- Compliance: documents contain personal data; any index must live inside the same per-customer deployment boundary the product already uses.
- Budget: one engineer for six weeks maximum; new infrastructure requires a procurement cycle measured in weeks.
- History: an intern added a Postgres `tsvector` column on the invoice notes field two years ago. It is used by nothing, but it proves the team's database can carry full-text indexes (R-PLAN-15: search for existing partial work).

### 3.4 Options considered

<a id="case-01-options"></a>

Option A, Postgres full-text search. Extend the intern's column into a proper index across invoice fields, and add a small extraction pipeline that pulls text out of PDFs into a `document_text` table. Trade-offs: no new infrastructure and no procurement, which fits the budget exactly; relevance quality is good for structured fields and adequate for documents; the extraction pipeline is a new moving part; the scaling ceiling for indexed text is a few million rows, which is comfortable at current volume and unknown at ten times volume.

Option B, managed search service. Trade-offs: best relevance and headroom, but adds a vendor, a procurement cycle of three or more weeks, a data-residency review for personal data, a monthly cost, tenant isolation that must be designed and tested, and a second system that can fail during an outage of its own.

Option C, navigation instead of search. Add structured filters to the invoice list (customer, number prefix, amount range, date range) and a cross-customer documents tab. Trade-offs: nearly free and likely to resolve the fourteen document tickets plus most of the five invoice-number tickets, since coding showed most failures are "no way to filter", not "text match too weak"; but it does not help a word inside a document, and it does not literally deliver what leadership promised the customer, which is a political constraint, not a technical one, and political constraints are still constraints.

### 3.5 Decision and why

<a id="case-01-decision"></a>

Decision: Option A, with Option C's invoice filters folded in as the first slice, because they are half of Option A's interface work anyway and they ship value in days. The decision is recorded as ADR-014 in `../templates/adr-and-plan-templates.md` format, linked from the search endpoint's code (R-PLAN-55).

Why: the decision is two-way (R-PLAN-25). A managed service can be adopted later behind the same internal search interface if relevance proves insufficient, so choosing Postgres now does not burn the future option; it prices it. It respects the smallest sufficient structure (LAW-P-15) and the reversible-decision law (LAW-P-11): with thin evidence about relevance needs, take the reversible path. It also avoids a procurement cycle that would consume two of the six budgeted weeks before any code exists. Option B's trade-offs were named honestly in the decision record, including the strongest argument for it, which is that document search quality is the differentiator if the company ever sells against "we have search" competitors (R-PLAN-58 records why the option lost anyway).

The decision as filed, in the Nygard form defined in `../templates/adr-and-plan-templates.md`:

```text
ADR-014: Search built on Postgres full-text search, not a managed service
Date: 2025-09-19        Status: Accepted        Deciders: Marcus, Priya, Dana

Context
  22 support tickets code to missing navigation (14 documents, 5 invoice
  numbers, 3 time-based). One engineer for six weeks, no search
  infrastructure, a three-week procurement cycle for new vendors, and
  personal data inside a per-customer deployment boundary.

Options considered
  1. Postgres full-text search over invoices plus extracted document text
     (chosen)
  2. Managed search service (deferred: procurement, residency review,
     monthly cost, second failure surface)
  3. Navigation-only: structured filters and a documents tab (folded into
     option 1 as slice 1; would not find words inside documents)

Decision
  Option 1, with option 3's filters landing first. A managed service may be
  adopted later behind the internal SearchService interface if relevance
  proves insufficient; choosing Postgres now prices that option instead of
  burning it.

Consequences
  Positive: no procurement delay; filters ship value in days; reversible.
  Negative: relevance ceiling on document text; an extraction pipeline to
  operate and monitor.
  Neutral: nightly incremental reindex is acceptable at current rates.

Review: 2025-11-15, owner Marcus. Reopen if two of three signals miss
  (median time-to-find, ticket category count, zero-click query rate).
```

### 3.6 Slices and verification

<a id="case-01-slices"></a>

| Slice | Scope | Verification |
| --- | --- | --- |
| 1. Invoice filters | Structured filters on the invoice list, wired through UI, API, and query, behind no flag because they are additive | Playwright script filters a seeded fixture set and asserts the expected invoice IDs return; runs in CI (R-PLAN-39) |
| 2. Extraction spike | Half-day timeboxed experiment: run `pdftotext` over 50 randomly sampled documents, count empty text layers | Report with the empty-output percentage; decision point for whether scanned documents are in scope (they are not, if above 20 percent empty) |
| 3. Document text store | `document_text` table with a `tsvector` column, batched backfill of 88,000 documents with progress logging | Rerunnable script asserts at least 99 percent extraction on a 500-document sample and finds five known phrases verbatim |
| 4. Search endpoint | `/api/search?q=` covering invoices and documents, tenant-scoped, ranked, capped, with `pg_trgm` prefix tolerance | Contract tests, one per fixture phrase; a test asserting tenant boundary blocks cross-tenant matches |
| 5. Search UI | One search box, grouped results, keyboard navigation, empty and no-results states | Five-task usability test with two support staff on the seeded corpus; median time-to-find under 30 seconds |
| 6. Ticket retirement | Support macro rewritten, ticket category archived | Macro diff reviewed; category report shows zero new tickets after four weeks |

Ordering follows risk reduction and value (R-PLAN-30, R-PLAN-48): slice 1 lands value in days and may dissolve half the problem, which is checked before slice 3 is built. The extraction spike is deliberately before the store build, because PDF quality is the largest unknown and the cheapest experiment (LAW-P-12) is fifty files, not a pipeline. Slice interfaces stay compatible during rollout (R-PLAN-33): the endpoint ships before the UI, so support can validate results by curl before any customer sees the box.

### 3.7 Risks and cheapest experiments

<a id="case-01-risks"></a>

| Risk | Owner | Cheapest experiment | Timebox |
| --- | --- | --- | --- |
| Scanned PDFs have no text layer, so document search misses them | Priya, engineer | The slice-2 spike on 50 documents; count empty extractions | Half a day |
| Relevance complaints: wrong result ranked first | Dana, customer success | Log queries with zero result clicks for two weeks after slice 5; review the top 20 | Two weeks of logging, one hour of review |
| Backfill slows the production database | Priya | Rehearse the backfill on staging with production row counts; measure lock time and replica lag; batch at 5,000 | One day |
| Leadership expected the managed-service version of "search" | Marcus, product lead | One-paragraph decision memo shared before the plan is approved, not after | One hour |

Each experiment resolves an assumption with evidence (R-PLAN-06), and each has a named owner rather than a team (R-PLAN-45). The replan trigger (R-PLAN-51) is written into the plan: if the extraction spike shows more than 20 percent empty outputs, scanned-document handling becomes an explicit decision with its own cost estimate, and the six-week budget is renegotiated before work continues, not after it overruns.

### 3.8 What was not planned, and why

<a id="case-01-nonplanned"></a>

- OCR for scanned documents: roughly 6 percent of the corpus by the spike's sample, high cost, no ticket evidence in the coded set. Revisit only if the zero-click log shows misses on scanned files.
- Semantic search: users are failing because no search exists, not because keyword search fails their vocabulary; adding meaning-matching before keyword search exists is designing for a future complaint (LAW-P-10).
- Cross-instance admin search: touches the compliance boundary, unpriced, and appears in zero tickets.
- Full typo tolerance: `pg_trgm` prefix matching ships in slice 4; fuzzy correction is deferred because no ticket describes a typo failure.
- Real-time indexing: documents change rarely; a nightly incremental reindex via the existing cron is sufficient and the plan says so rather than leaving it as an unstated assumption.

### 3.9 Review date and retrospective notes

<a id="case-01-review"></a>

Review date: 2025-11-15, two months after the search UI ships, owned by Marcus. The review checks three numbers: median time-to-find on the scripted test, the support ticket category count, and the zero-click query rate. Any two of the three missing their targets reopens the decision record, and the first candidate change is the managed service behind the existing interface. The retrospective note recorded after delivery: the plan's most valuable act was coding 22 tickets before designing anything, because it converted a promise ("search") into a measured barrier (no filtering, documents buried), and the filters slice alone resolved eleven tickets before the index existed.

## 4. Case 02 - The refactor request: "clean up the services"

<a id="case-02"></a>

Fieldnote is a field-service management application: technicians, work orders, schedules, parts. The backend is a five-year-old Node.js monolith with a `services/` directory containing 23 service files, several over 1,500 lines, circular imports, and shared module-level mutable state. The request came from the staff engineer in a planning-doc ticket, and the case shows how a refactor request becomes a developer-experience problem with measurable outcomes instead of a sentiment.

### 4.1 The request as received

<a id="case-02-request"></a>

> "The services directory is a mess and it slows every change down. Clean up the services. Maybe we should finally split them into microservices like we tried in 2022."

Context gathered by inspection, not by asking (R-PLAN-09): the 2022 attempt was an extraction of scheduling and billing into separate services, reverted after four months; the post-mortem, found in the wiki, attributes the failure to operational load (on-call for two more deployables, cross-service debugging) and not to the domain boundaries themselves, which survived as concepts. The test suite takes 11 minutes. Import-order side effects caused two production incidents last year. The average change that crosses two domains touches four service files, measured from the last 30 merged pull requests.

The restatement: "The cost of change in the backend is dominated by finding code and by coupling, not by runtime architecture. The request names two candidate cures, cleanup and microservices, and the evidence must decide."

### 4.2 Problem statement

<a id="case-02-problem"></a>

| Part | Statement |
| --- | --- |
| User | The nine engineers on the product team, and the next engineer hired |
| Situation | Implementing any change that crosses two business domains, such as applying a coupon to a work order |
| Barrier | Business logic is smeared across service files with circular imports; changes touch four files on average; tests import service internals, pinning behavior to implementation; two incidents in a year came from import-order side effects |
| Outcome | A new engineer locates the code responsible for a business rule in under five minutes; a cross-domain change touches at most two module files plus their tests; no production code executes at import time |

Outcome signals with baselines (R-PLAN-40): median files touched per cross-domain change is 4 today, target 2 or fewer; time-to-locate measured by a find-the-rule exercise with three engineers, baseline 19 minutes, target 5; the import-cycle count from the dependency analysis, baseline 31, target 0 with a CI gate holding it at 0.

Scope: the two highest-change-frequency domains first, billing and work orders, then re-decide. Non-goals: splitting the monolith into deployables, changing the database schema, migrating to TypeScript, and renaming anything the users can see.

### 4.3 Constraints

<a id="case-02-constraints"></a>

- The team ships weekly; the refactor rides at roughly 20 percent capacity alongside feature work, not as a stop-the-world project (LAW-P-03: adding people or freezing features both cost more than the disease here).
- The 2022 failure is a fence with a readable sign (LAW-P-08): operational load, not boundaries. Any plan that repeats the extraction must explain what is different; this plan's answer is "nothing is different, so the extraction is out of scope."
- CommonJS modules; no build-step changes are budgeted.
- Two engineers, Ravi and Noor, will do the work; Sofia is the engineering manager and Tom runs QA.
- Characterization tests do not exist for billing or work orders; the suite pins implementation through direct imports of service internals.

### 4.4 Options considered

<a id="case-02-options"></a>

Option A, cosmetic reorganization. Rename and regroup directories, add a README. Trade-offs: cheap and zero risk; changes nothing about coupling, so none of the three outcome signals move; it optimizes the symptom (layout) rather than the mechanism (coupling).

Option B, in-place domain modularization. Carve six domains (billing, work orders, scheduling, customers, notifications, reporting) into self-contained modules with explicit public interfaces via each module's `index.js`, forbid deep cross-module imports, and enforce the boundary with a dependency-cruiser lint rule in CI. Trade-offs: this is the only option that moves the outcome signals; interface carving is the genuinely hard work and where schedule risk lives; at 20 percent capacity it spans roughly a quarter for two domains; there is a real risk of over-modularization, second-system flavor (LAW-P-09), which is controlled by starting with two domains and re-deciding.

Option C, strangler extraction to services. Trade-offs: strongest long-term isolation story, but it multiplies deployables, on-call surface, and cross-service debugging; the 2022 post-mortem documents this cost in this company's own handwriting; the team is smaller now than in 2022.

### 4.5 Decision and why

<a id="case-02-decision"></a>

Decision: Option B, scoped to billing and work orders as a pilot, with the remaining four domains re-decided after the pilot's four-week measurement. Recorded as ADR-019 using the Nygard template from `../templates/adr-and-plan-templates.md`, linked from the module boundary lint configuration (R-PLAN-55).

Why: B is the only option whose trade-offs are paid in the currency the problem statement prices (findability, coupling, import side effects). It is two-way (R-PLAN-25): modules can be re-merged in-process cheaply, unlike service extraction, which is one-way at this team's operational maturity. Communication structure (LAW-P-01) shaped the module cut: the current sub-teams already divide along billing versus field operations, so the module boundaries follow the standing conversations instead of fighting them. The pilot-then-re-decide structure keeps the second-system risk priced and keeps YAGNI honest (LAW-P-10): four domains may never need carving, and the plan does not pretend to know today.

The decision as filed, in the Nygard form defined in `../templates/adr-and-plan-templates.md`:

```text
ADR-019: Domain modules in place, starting with billing and work orders
Date: 2025-10-14        Status: Accepted        Deciders: Sofia, Ravi, Tom

Context
  31 import cycles, 4 files touched per cross-domain change, two incidents
  from import-order side effects, 11-minute suite. A 2022 service extraction
  failed on operational load (post-mortem on file), not on domain boundaries.
  Capacity is 20 percent of two engineers alongside feature work.

Options considered
  1. In-place domain modularization with lint-enforced boundaries (chosen)
  2. Strangler extraction to separate services (rejected: repeats the 2022
     cost the post-mortem documents)
  3. Cosmetic reorganization (rejected: moves no outcome signal)

Decision
  Carve billing and work orders as pilot modules with explicit index.js
  interfaces and a dependency-cruiser CI gate. Re-decide the remaining four
  domains after a four-week measurement of files touched per change.

Consequences
  Positive: the only option that moves findability, coupling, and import
  side effects; cheaply reversible in-process.
  Negative: interface carving is the hard part and carries the schedule
  risk; two quarters of capacity for two domains.
  Neutral: module boundaries follow the existing sub-team split.

Review: 2025-12-01, owner Sofia. Reopen if median files-touched stays above
  2 in the pilot domains or boundary violations exceed one per week.
```

### 4.6 Slices and verification

<a id="case-02-slices"></a>

| Slice | Scope | Verification |
| --- | --- | --- |
| 1. Audit and harness | Run dependency-cruiser, list the 31 cycles, add a CI check that fails on any new cycle; write characterization tests around the billing module's public behavior | CI gate turns red on a deliberately injected cycle in a scratch branch and green on main; characterization suite passes on current code |
| 2. Extract billing | Move billing files into `modules/billing`, define the public interface (three exported functions), convert 14 call sites, delete deep imports | Dependency report shows zero inbound deep imports to billing; characterization tests pass unchanged; suite green |
| 3. Extract work orders | Same shape as slice 2, including converting the work-order half of the 31 cycles | Same checks as slice 2, plus one real feature ("filter work orders by tag") implemented touching only module files and their tests |
| 4. Enforce and document | Boundary lint rule covers all six domain names in CI; "where things live" page added to the developer docs | CI fails on a synthetic violation; the find-the-rule exercise runs with two engineers at under 5 minutes |
| 5. Measure and re-decide | Collect four weeks of files-touched-per-change metrics; write the continue-or-stop recommendation | Metric report reviewed in the planning meeting; the decision for the remaining four domains is recorded as a new ADR or an explicit close-out |

The walking skeleton is slice 2 (R-PLAN-31): one domain end to end proves the method before the second begins. Slice ordering puts the riskiest carving first (R-PLAN-48), because billing has the densest coupling. Every slice is verifiable without opinions (R-PLAN-29), and slice 3's feature work is the honest test: a refactor that cannot absorb a real feature through the new boundary is not done (R-PLAN-36).

### 4.7 Risks and cheapest experiments

<a id="case-02-risks"></a>

| Risk | Owner | Cheapest experiment | Timebox |
| --- | --- | --- | --- |
| Shared mutable module state hides coupling that file moves will not fix | Ravi, staff engineer | Inventory every `module.exports` reassignment and shared `let` at module top level in the two pilot domains | Half a day |
| Characterization tests are too weak to catch behavior changes | Tom, QA lead | Mutation-test one billing function: flip a comparison, confirm a test fails | Two hours |
| The refactor stalls under feature pressure and the boundary erodes | Sofia, EM | Timebox each slice to two weeks; if a slice slips twice, shrink the domain scope, not the standard | Ongoing, checked weekly |
| Over-modularization: six domains when two would do | Ravi | The pilot itself, plus the slice-5 measurement; no module is carved without a change-frequency number above the threshold | Four weeks |

### 4.8 What was not planned, and why

<a id="case-02-nonplanned"></a>

- The other four domains: pending pilot evidence; planning them now would be the second-system effect wearing a backlog costume (LAW-P-09).
- Microservice extraction: the 2022 fence stands; the post-mortem's cause, operational load, is unchanged (LAW-P-08).
- TypeScript migration: a different decision with a different plan; mixing it into this refactor would couple two risky changes.
- Test-suite speed work: the 11-minute suite is not this plan's problem, and bundling it would hide the refactor's real cost.
- Renaming services to "domains" everywhere in prose: vocabulary churn without outcome movement.

### 4.9 Review date and retrospective notes

<a id="case-02-review"></a>

Review date: 2025-12-01, after slice 5's four-week metric window, owned by Sofia. Evidence that triggers replan rather than continuation: median files-touched does not drop to 2 or below in the pilot domains, or a cross-module boundary violation rate above one per week after the lint gate. Retrospective note: the decisive artifact was the 2022 post-mortem, found by inspection rather than memory; plans that repeat or reject past attempts without reading the past's own record are guessing with extra steps.

## 5. Case 03 - The data migration: order line items out of JSON

<a id="case-03"></a>

Cartwheel is a mid-sized e-commerce retailer. Orders live in a Rails application on Postgres 15. For nine years, the line items of an order have been stored as a JSONB array in an `items_json` column on the `orders` table, 42 million rows in total. The fulfillment team now needs per-item states (picked, packed, shipped, returned) and per-item reporting, and the JSON shape has become the bottleneck. The case demonstrates the expand-and-contract migration shape, phase gates, and why the freeze calendar changes the plan.

### 5.1 The request as received

<a id="case-03-request"></a>

> "The checkout and fulfillment teams need line-item level reporting and the JSON blob is killing us. Every new fulfillment state is another thing we bolt into the array. Please plan the migration to a proper order_items table. It needs to be zero downtime."

Context from inspection: three consumer groups read `items_json` today: the checkout flow (writes), the fulfillment UI (reads and writes item states through a partial update helper), and the nightly analytics export, which parses the JSON with a warehouse SQL function. Two external integrations receive order payloads serialized from the same JSON, including one partner that has been observed reading fields the current code no longer writes, a legacy `gift_message` key kept alive only by a support ticket from 2023 (LAW-P-04: observed behavior becomes contract).

Restatement: "Store order items relationally so that per-item state and reporting stop fighting the JSON shape, with zero downtime, while every existing reader and writer keeps working until each one is explicitly migrated."

### 5.2 Problem statement

<a id="case-03-problem"></a>

| Part | Statement |
| --- | --- |
| User | Fulfillment coordinators and the analysts who build their reports, plus checkout engineers who currently parse and rewrite JSON blobs under load |
| Situation | Every order flows from checkout through picking, packing, shipping, and returns; states must now be tracked and reported per item, per day, across the warehouse |
| Barrier | Item state is buried in a JSON array: updates rewrite the whole blob, two writers can lose each other's state in a read-modify-write race, and per-item reporting requires parsing 42 million blobs nightly |
| Outcome | Each line item is a row with an independent state that can be updated, locked, and queried without touching its siblings; checkout and fulfillment latency does not regress; no reader breaks during or after the migration |

Outcome signals (R-PLAN-05): fulfillment state update p95 under 120 ms, baseline today 340 ms on large orders; the nightly export runtime, baseline 97 minutes, target under 20 minutes; zero failed requests attributable to the migration in the first 30 days after cutover, measured by the error-budget report.

Scope: the `orders` and new `order_items` tables, all in-application readers and writers, the analytics export, and the two partner payloads. Non-goals: migrating historical analytics events, redesigning the partner payload contracts beyond what the JSON-to-rows move forces, and deleting the `items_json` column, which is scheduled as a later, separate decision.

### 5.3 Constraints

<a id="case-03-constraints"></a>

- Zero downtime is a hard requirement; there is no maintenance window the business will grant.
- Peak season freeze from 2025-11-15 to 2026-01-05: no schema changes or cutovers in that window, by policy.
- The `orders` table is hot: roughly 900 writes per second at peak, so table rebuilds and long locks are off the table.
- Postgres 15 with one streaming replica used for reporting; replica lag above 10 seconds degrades the fulfillment UI.
- The partner integration has no test environment; its behavior is verified in production with real, low-value orders (R-PLAN-42: the failure path is the only path to verify against that system).

### 5.4 Options considered

<a id="case-03-options"></a>

Option A, big-bang over a weekend with a maintenance window. Trade-offs: simplest to reason about and fastest to finish; requires downtime the business will not grant, risks 42 million rows in one irreversible step, and the freeze calendar makes the only viable weekend nine months away, which means the fulfillment pain continues for three quarters.

Option B, expand and contract. Add the new table, dual-write with JSON as source of truth, backfill history, cut reads over behind a flag in stages, then stop writing JSON and let it wither. Trade-offs: each phase is reversible and independently verifiable; dual-write logic is genuinely tricky, especially for the whole-blob update semantics of the current writer; the migration spans the freeze, so the plan must phase-gate around it; total duration is roughly ten weeks of elapsed time with modest weekly effort.

Option C, logical replication into a parallel database with the new schema. Trade-offs: avoids dual-write code entirely and isolates cutover to a DNS-style switch; but it adds a second database to operate, the application still needs application-level dual reads during the verification period, and the team has no operational experience with a second persistent database, which is exactly the 2022-style operational cost Fieldnote's post-mortem warned about in Case 02.

### 5.5 Decision and why

<a id="case-03-decision"></a>

Decision: Option B, expand and contract, in four gated phases, with the freeze as a hard phase boundary. Recorded as ADR-021; the decision is linked from the `order_items` migration README (R-PLAN-55).

Why: every phase of B is individually reversible (LAW-P-11), and the phases align with the gates rule (R-PLAN-49): the read cutover and the write cutover are the two irreversible-feeling steps, and both get explicit gates with rehearsed rollback runbooks. Option C's single-switch elegance does not survive contact with the freeze calendar: a parallel database would have to be cut over either before 2025-11-15 with insufficient verification time or after 2026-01-05, three months later than B's first read cutover. B also spreads risk across more, smaller steps, which is how the estimation-uncertainty law wants large unknowns handled (LAW-P-14): each phase re-estimates the next from measured reality, not from the original guess.

The dual-write hazard is named in the record: the current writer does read-modify-write on the whole blob, so during dual-write the row-per-item writes must be derived from the same transaction, not from a separate code path that can diverge. This is the plan's single most scrutinized detail.

The decision as filed, in the Nygard form defined in `../templates/adr-and-plan-templates.md`:

```text
ADR-021: Order items via expand-and-contract, gated around the freeze
Date: 2025-10-07        Status: Accepted        Deciders: Wren, Jonas, Petra

Context
  42 million order rows carry line items as JSONB. Zero downtime required,
  peak freeze 2025-11-15 to 2026-01-05, 900 writes per second at peak, one
  reporting replica with a 10-second lag ceiling, two partner payloads and
  a nightly SQL export read the JSON today.

Options considered
  1. Expand-and-contract: dual-write, backfill, staged read cutover, gated
     write cutover (chosen)
  2. Big-bang with a maintenance window (rejected: window unavailable;
     irreversible)
  3. Logical replication into a parallel database (rejected: second database
     to operate, same dual-read work anyway, cutover falls outside the
     calendar)

Decision
  Four gated phases. JSON remains source of truth until the write cutover,
  which opens only after one week of zero direct JSON writes plus a
  rehearsed mid-flight rollback. Column deletion is a separate later
  decision with a 90-day evidence requirement.

Consequences
  Positive: every phase reversible; phases align with the freeze calendar;
  verification is a running checker, not a hope.
  Negative: dual-write code is genuinely tricky for whole-blob update
  semantics and is the plan's most scrutinized detail.

Review: 2026-01-12 after the freeze, owner Wren, plus phase gates at each
  slice boundary before that.
```

### 5.6 Slices and verification

<a id="case-03-slices"></a>

| Slice | Scope | Verification |
| --- | --- | --- |
| 1. Expand | Create `order_items` with its indexes; add dual-write inside the same transaction as the JSON write, JSON remains source of truth; feature flag off by default | Consistency checker job compares JSON and rows for every new order on staging under 10,000 concurrent synthetic orders and reports zero mismatches across 24 hours |
| 2. Backfill | Batched, resumable backfill job, 500,000-row batches, throttled by measured replica lag, runs during business-quiet hours | Checker reaches 100 percent agreement on the production copy in rehearsal; rehearsal logs show peak replica lag under 6 seconds |
| 3. Cutover reads | Read paths flip behind the flag in order: analytics export, fulfillment UI, checkout read paths; JSON stays source of truth for writes | Per-path latency comparison for one week each, p95 within 15 percent of baseline; hourly reconciliation report shows zero drift |
| 4. Cutover writes | Writes flip to `order_items` as source of truth inside a gate; JSON becomes derived, written for compatibility | One full week of zero direct JSON writes observed via the write-audit trigger before the gate opens; rollback runbook rehearsed on staging including a mid-flight abort |
| 5. Contract (later release) | Stop writing JSON entirely; column retained but stale; deprecation notice for the two partner payloads and the analytics SQL function | Write-audit trigger reports zero JSON touches for 90 days; partner payload tests prove fields are served from rows |

Phase gates: slice 2 cannot start until slice 1's checker has run clean for five consecutive days; slice 4 is the gated, irreversible step and its gate criteria are written into the runbook, not into meeting minutes (R-PLAN-49). The freeze boundary is a slice boundary in practice: only slices 1 and 2 complete before 2025-11-15, and slice 3 waits for 2026-01-06.

### 5.7 Risks and cheapest experiments

<a id="case-03-risks"></a>

| Risk | Owner | Cheapest experiment | Timebox |
| --- | --- | --- | --- |
| Dual-write drift, especially under concurrent updates to the same order | Wren, backend lead | Run the consistency checker against staging while the checkout load test replays a recorded peak day | Two days |
| Missed writer: a code path that touches `items_json` without dual-write | Wren | Audit every write path by grepping the model, column name, and raw SQL; produce the checklist; one reviewer signs each path | One day |
| Backfill replica lag breaches the fulfillment UI threshold | Jonas, infra | Rehearse slice 2 on staging with production batch size and measure lag per batch size | One day |
| Analytics SQL function behaves differently on rows than on JSON (nulls, ordering, key absence) | Petra, analytics | Run both implementations side by side on one week of data and diff the outputs row by row | One day |
| Partner reads a JSON key nobody writes anymore | Marcus, integrations | Search production partner request logs for `gift_message` and any other legacy keys before slice 4 | Half a day |

Each experiment is cheaper than the failure it prevents, which is the cheapest-experiment law's test (LAW-P-12), and the register stays visible in the team channel through delivery (R-PLAN-52).

### 5.8 What was not planned, and why

<a id="case-03-nonplanned"></a>

- Dropping `items_json`: deliberately deferred to a separate, later decision with its own 90-day evidence requirement; bundling deletion into a migration multiplies the blast radius of both.
- Redesigning partner payloads while the storage layer moves: one risky change at a time; the payload redesign has its own API-planning workflow (WF-P-06).
- Migrating the events warehouse: different system, different owners, and the export rewrite already forces its attention.
- Fixing the fulfillment race condition in the current JSON writer: the migration makes the race disappear at the write cutover; patching the old writer would add risk to code scheduled for retirement.
- Archiving cold orders to a separate table: a real idea, priced and rejected for this plan because it changes the backfill math mid-flight; revisit after cutover.

### 5.9 Review date and retrospective notes

<a id="case-03-review"></a>

Review date: 2026-01-12, immediately after the freeze, owned by Wren, with phase-gate reviews at each slice boundary before that. Replan triggers: any consistency mismatch above zero in slice 1's checker after five clean days, replica lag above the 10-second threshold during backfill rehearsal, or the fulfillment team reporting state-loss symptoms that the checker cannot reproduce. Retrospective note: the plan's quality came from counting its consumers before choosing a shape; the nightly export and the legacy partner key were invisible in the original request and each changed the plan, one by adding a side-by-side verification slice, one by moving the write cutover later.

## 6. Case 04 - API addition with a pagination decision

<a id="case-04"></a>

Meridian Health builds a scheduling API that clinic management systems consume. Twelve partners integrate against version 3 of the API. Partners want a delta-sync endpoint: "give me every appointment that changed since my last sync". The endpoint forces a pagination decision, and the case shows how a contract decision gets made as if it were one-way, because it is.

### 6.1 The request as received

<a id="case-04-request"></a>

> "Partner P9 asked for a way to pull changes since their last sync instead of re-fetching everything nightly. Add something like GET /appointments/updated?since=... to v3. Also they complained our pagination is inconsistent between the patients and appointments endpoints, so maybe fix that too while you are in there."

Context: the existing list endpoints use offset pagination with a `page` and `per_page` parameter, except one legacy endpoint that uses `page` starting at 1 while the rest start at 0. The largest partner syncs 480,000 appointments nightly. Concurrent writes are constant: schedules change all day, so any listing is read while the underlying table is being mutated. The API has a formal versioning policy: v3 is frozen for breaking changes, additive changes ship as minor versions, and version 4 is not scheduled.

Restatement: "Partners need an efficient, correct delta feed of appointment changes; correctness under concurrent writes is the core requirement, and the pagination contract chosen here will outlive the endpoint."

### 6.2 Problem statement

<a id="case-04-problem"></a>

| Part | Statement |
| --- | --- |
| User | Integration engineers at partner clinics, working alone at night against production data with no test environment, on a sync that must finish before their morning schedule export |
| Situation | Their system re-fetches every appointment nightly, which takes 40 minutes for the largest partner and breaks when the nightly window overlaps clinic hours |
| Barrier | Without a delta endpoint they cannot limit the fetch; with offset pagination under concurrent writes, pages can skip or repeat rows; and the existing pagination inconsistencies mean every partner hand-tunes client code per endpoint |
| Outcome | A partner sync completes in under 4 minutes, delivers every appointment changed since the last successful sync exactly once, and uses one pagination contract identical to what the docs promise |

Outcome signals: largest-partner sync duration from 40 minutes to under 4 (measured in the partner beta); zero duplicate or missing appointments in a 14-day shadow comparison against the nightly full fetch; the docs-vs-behavior consistency check in CI passes for the new endpoint on every release.

Scope: one new endpoint on v3, a pagination contract for it, and documentation plus a reference client snippet. Non-goals: changing pagination on existing v3 endpoints (that is a version-4 decision, because changing an existing contract is breaking under the versioning policy), webhooks or push delivery, and GraphQL.

### 6.3 Constraints

<a id="case-04-constraints"></a>

- v3 is contract-frozen for breaking changes; the new endpoint must be additive and its contract, once shipped, is expensive to change because twelve partners will code against it within a quarter (LAW-P-04).
- The `appointments` table is write-hot; any pagination scheme must be correct while rows are inserted and updated mid-iteration.
- `updated_at` is maintained by the application, not by a database trigger; a 2023 migration window means roughly 200,000 rows have second-granularity timestamps and identical values on bulk updates.
- Partners work in varying languages; the contract must be implementable with plain HTTP, no custom client library required.
- Rate limits exist (600 requests per minute per partner) and the endpoint must respect the shared limiter.

### 6.4 Options considered

<a id="case-04-options"></a>

Option A, offset pagination like the existing endpoints, with `updated_at` filtering. Trade-offs: familiar to partners and consistent with today's docs; but under concurrent writes, offset windows skip or duplicate rows, which is a correctness failure for a delta feed, not a cosmetic one; deep offsets are also slow, and the largest partner's 480,000 rows would push late pages into multi-second scans.

Option B, keyset pagination on a stable cursor: `updated_at` plus `id` as a composite cursor, returned to the client as an opaque token, with `limit` default 100, maximum 500, and `next_cursor` plus explicit `has_more` in every response. Trade-offs: correct under concurrent inserts and updates because iteration is anchored to row identity, not position; costs one composite index on `(updated_at, id)` and a contract that is unfamiliar to partners used to `page=`; bulk-updated rows with identical timestamps are handled correctly by the `id` tiebreaker as long as the cursor carries it.

Option C, opaque page-token service: server-side continuation tokens naming the last seen row, stored server-side with an expiry. Trade-offs: friendliest for naive clients and allows server-side tuning; but it adds server-side session state to a stateless API, complicates horizontal scaling and retries, and creates an expiry behavior that partners will hit at 2 a.m. and cannot reason about from the response alone.

### 6.5 Decision and why

<a id="case-04-decision"></a>

Decision: Option B, keyset pagination with an opaque composite cursor, shipped as v3.14, with the `next_cursor` and `has_more` fields present from the first release and the contract pinned by CI-run examples. Recorded as ADR-023, linked from the OpenAPI description of the endpoint.

Why: this contract is a one-way door (R-PLAN-25). Partners will encode whatever ships, including its quirks, within weeks, and the versioning policy makes later correction a v4 event (LAW-P-04: any observable behavior becomes a dependency). Correctness under concurrent writes is the requirement the problem statement names, and only keyset delivers it; Option A's familiar contract would have shipped a delta feed that silently skips rows, which is the worst failure class for a sync. The unfamiliarity cost of keyset is paid once, in docs and a reference snippet, and the decision record requires the docs to include a copy-paste iteration loop in two languages so the cost lands on the platform, not on twelve partners separately.

The existing endpoints' inconsistency is acknowledged and deliberately deferred: fixing them is breaking and belongs to v4 planning, where this ADR becomes the precedent (R-PLAN-59: the recorded reasoning will be relitigated only with new evidence, and the evidence to bring is partner sync telemetry).

The decision as filed, in the Nygard form defined in `../templates/adr-and-plan-templates.md`:

```text
ADR-023: Keyset pagination with an opaque composite cursor for delta sync
Date: 2025-10-24        Status: Accepted        Deciders: Sam, Priya, Jonas

Context
  Partners need a delta feed. Concurrent writes are constant, so offset
  windows skip or duplicate rows. v3 is contract-frozen for breaking
  changes, and anything shipped will be encoded by twelve partners within a
  quarter, which makes this a one-way contract decision.

Options considered
  1. Keyset on (updated_at, id) with an opaque cursor (chosen)
  2. Offset pagination for consistency with existing endpoints (rejected:
     incorrect under concurrent writes; the flaw is a correctness failure,
     not a cosmetic one)
  3. Server-side continuation tokens (rejected: session state in a
     stateless API; opaque expiry behavior)

Decision
  Ship as v3.14. Cursor opaque to clients, limit default 100 maximum 500,
  next_cursor and has_more present from the first release, contract pinned
  by CI-run examples, reference iteration loop published in two languages.

Consequences
  Positive: correct under concurrent mutation; stable performance at any
  depth; the contract becomes the v4 precedent.
  Negative: one composite index to build and babysit; unfamiliarity cost
  paid once in docs and a reference client.
  Neutral: existing endpoints stay offset until v4, deliberately.

Review: 2025-12-20, owner Sam. Reopen on any partner-reported duplicate or
  missing row the determinism test cannot reproduce, or expired-cursor
  support volume above five tickets per month.
```

### 6.6 Slices and verification

<a id="case-04-slices"></a>

| Slice | Scope | Verification |
| --- | --- | --- |
| 1. Contract first | OpenAPI spec for the endpoint with examples, error cases, and the cursor contract; internal review with two partner-facing engineers | Spec review approved; contract tests generated from the spec run red against the unimplemented route |
| 2. Keyset implementation | Composite index on `(updated_at, id)` built concurrently; endpoint implemented behind an internal flag; fixture dataset of 100,000 appointments | Determinism test: iterate the full fixture set with 5,000 concurrent mutations injected and assert exactly-once delivery of every changed row; latency p95 under 200 ms per page |
| 3. Partner beta | Endpoint enabled for two partners by token allowlist, one large and one small; shadow comparison runs their new sync against their old full fetch nightly | Fourteen consecutive nights with zero duplicate or missing appointments; largest-partner sync under 4 minutes |
| 4. General availability | Remove the allowlist; publish docs with the reference client loop in Python and C#; add the endpoint to the SDK generator | Docs consistency CI check passes; the two beta partners' telemetry shows stable cursor usage; support has the runbook for the `410 cursor_expired` case |
| 5. Telemetry baseline | Emit per-partner sync metrics: pages fetched, rows delivered, expired cursors, sync duration | Dashboard live for two weeks before the review; numbers feed the v4 pagination conversation with evidence instead of anecdotes |

Slice 1 exists because the contract is the risk (R-PLAN-48): implementing before reviewing the spec would let implementation details leak into the contract, which is how pagination quirks are born. The determinism test in slice 2 is the verification that matters and is automated, rerunnable, and environment-explicit (R-PLAN-39, R-PLAN-41).

### 6.7 Risks and cheapest experiments

<a id="case-04-risks"></a>

| Risk | Owner | Cheapest experiment | Timebox |
| --- | --- | --- | --- |
| Bulk updates with identical `updated_at` values break cursor ordering | Sam, API lead | Write the determinism test with a simulated bulk update of 10,000 rows sharing one timestamp before implementing anything | Half a day |
| Partners misuse the cursor (reusing expired tokens, ignoring `has_more`) | Priya, partner engineering | Draft the reference client loop and have one partner engineer critique it before GA | Two hours |
| Composite index slows the hot write path | Sam | Build the index concurrently on staging under replayed peak load and compare write latency | One day |
| The 200,000 legacy rows with second-granularity timestamps cause skipped deltas | Jonas, backend | Seed the fixture set with the legacy timestamp pattern and include it in the determinism test | Two hours |

### 6.8 What was not planned, and why

<a id="case-04-nonplanned"></a>

- Retrofitting keyset onto existing v3 endpoints: breaking under the versioning policy; it becomes the first proposal of the v4 plan, informed by slice 5's telemetry.
- Webhooks: a different delivery model with its own reliability plan; the delta endpoint does not block it, and asking both into one plan is how neither ships.
- Cursor expiry semantics beyond a documented 7-day window: no partner need has been demonstrated for longer-lived tokens, and server-side state (Option C) was rejected.
- Rate-limit exceptions for sync partners: the shared limiter stays; if telemetry shows the 600-per-minute cap extends syncs past the nightly window, that is a priced, separate decision.

### 6.9 Review date and retrospective notes

<a id="case-04-review"></a>

Review date: 2025-12-20, eight weeks after GA, owned by Sam. Evidence that reopens the decision: any partner reporting a duplicate or missing appointment that the determinism test cannot reproduce, or expired-cursor support volume above five tickets per month. Retrospective note: the decisive move was classifying the pagination contract as one-way before choosing it; the team had initially proposed offset pagination for consistency with existing endpoints, and the one-way classification reframed "consistency with the past" as the wrong axis, because the past endpoints are the thing version 4 exists to fix.

## 7. Case 05 - Third-party integration: identity verification

<a id="case-05"></a>

Sparrowmarket is a marketplace for handmade goods expanding into categories that require seller identity verification. The case covers the integration planning pattern: a vendor the company does not control, failure modes that dominate the design, and a seam kept deliberately narrow.

### 7.1 The request as received

<a id="case-05-request"></a>

> "Legal says we need to verify seller identity for the new electronics category before we launch it on March 1. Ops evaluated Persona and likes it. Can we plan the integration? Budget exists for the vendor, we just need to not make a mess of the seller onboarding flow."

Context: seller onboarding is a 6-step wizard in the Rails monolith; today it ends with a bank account via a different vendor. The team is four engineers. Persona offers a hosted flow, a white-label SDK, and a raw API. Marketing wants the verification step to feel native. Legal requires audit trails: who was verified, when, with what result, retained for seven years.

Restatement: "Insert a verification step into onboarding before the electronics category unlocks, using an external vendor whose uptime and contract we do not control, with a compliant audit trail and a native-feeling experience."

### 7.2 Problem statement

<a id="case-05-problem"></a>

| Part | Statement |
| --- | --- |
| User | A new seller setting up a shop in an evening, mobile-first, low tolerance for friction, and unaware that verification exists as a concept |
| Situation | They reach step 5 of onboarding for the electronics category and must prove identity before the category unlocks |
| Barrier | Verification requires capturing government ID and a selfie, handing that data to a third party, waiting for an asynchronous result, and handling decline, retry, and abandonment paths the current wizard has never needed |
| Outcome | A seller completes or cleanly abandons verification with clear states at every turn; Sparrowmarket holds a seven-year audit trail; the vendor can be replaced without rewriting onboarding |

Outcome signals: verification completion rate for sellers entering step 5, baseline unknown, target above 80 percent within the first month, measured as funnel analytics; onboarding step-5 p95 duration under 90 seconds excluding vendor review time; zero audit-trail gaps in a monthly compliance spot-check.

Scope: step 5 of onboarding, the vendor integration, webhook handling, audit storage, and the decline/retry/abandon states. Non-goals: verification for existing sellers (a retroactive campaign is a separate plan), the bank-account step's vendor, and any change to steps 1 through 4 beyond routing.

### 7.3 Constraints

<a id="case-05-constraints"></a>

- Launch date 2025-03-01 is a marketing commitment with purchased placements; the plan has nine weeks.
- Legal requires the audit trail to include vendor references, timestamps, and the decision, retained seven years, and requires the vendor's data processing agreement signed before production traffic.
- The wizard is mobile-web first; any SDK must work on the current mobile browser matrix, which includes two generations of Android WebView the team cannot upgrade.
- The team has no experience with webhook reliability; the current only webhook consumer is the email vendor, which retries and has never been load-tested.
- Budget covers vendor fees but no new hires; the integration rides on two engineers alongside category work.

### 7.4 Options considered

<a id="case-05-options"></a>

Option A, deep direct integration with the vendor SDK inside the wizard. Trade-offs: most native experience and least code at first glance; but the vendor's SDK, vocabulary, and status codes spread through the onboarding code, so the replace-the-vendor option dies the day the first call site lands, and SDK updates become release events.

Option B, adapter with a narrow interface. Define an internal `VerificationService` with three operations (start, status, decision webhook) and a small internal state model; implement it first for Persona. Trade-offs: the seam costs roughly a week up front and pays for itself at vendor change or price renegotiation; the internal state model forces the team to own the workflow vocabulary (pending, needs_retry, verified, declined, expired) instead of inheriting the vendor's; the native feel is preserved because the hosted flow can be embedded in an iframe inside the adapter's start step.

Option C, deferred verification: launch the category without verification, collect it asynchronously after first sale. Trade-offs: fastest to March 1 and lowest onboarding friction; but legal has already rejected it for this category, so it is listed only to show it was considered and why it lost (R-PLAN-58).

### 7.5 Decision and why

<a id="case-05-decision"></a>

Decision: Option B, adapter with a narrow three-operation interface, Persona as the first implementation, hosted flow embedded for the capture step. Recorded as ADR-025, linked from the `VerificationService` interface file.

Why: the vendor boundary is the boundary the plan must own (R-PLAN-22): identity data crosses it, and the data that crosses it is exactly what legal regulates. The adapter keeps the vendor's vocabulary out of the domain, which is what makes a future vendor swap a two-week job instead of a rewrite (LAW-P-15: the smallest structure that makes the next change affordable; the next change is predictable, because identity vendors get renegotiated). Failure modes dominate the design because the vendor is asynchronous and occasionally wrong: the internal state model gives every terminal and non-terminal state an owner, a timeout, and a next action (R-PLAN-21). Marketing's native-feel requirement is met by the embedded hosted flow, and the trade-off is named: deeper white-labeling was priced and deferred because it couples the UI to the vendor SDK, which is exactly what the adapter exists to prevent.

The decision as filed, in the Nygard form defined in `../templates/adr-and-plan-templates.md`:

```text
ADR-025: Verification behind a narrow adapter; Persona first
Date: 2025-01-08        Status: Accepted        Deciders: Ana, Ben, Dana

Context
  Identity verification must enter seller onboarding before the March 1
  electronics launch. The vendor is external, asynchronous, and
  occasionally wrong; legal requires a seven-year audit trail; marketing
  wants a native feel; the team is four engineers in nine weeks.

Options considered
  1. Adapter with a narrow three-operation interface and an internal state
     model (chosen)
  2. Deep direct SDK integration inside the wizard (rejected: the vendor's
     vocabulary spreads through onboarding and the swap option dies)
  3. Deferred verification after first sale (rejected by legal for this
     category before planning began)

Decision
  VerificationService exposes start, status, and decision webhook; Persona
  implements it first with the hosted flow embedded for capture. The
  internal state model (pending, needs_retry, verified, declined, expired)
  gives every state an owner, a timeout, and a next action.

Consequences
  Positive: vendor replaceable in weeks; failure modes designed up front;
  audit trail owned by us, not the vendor.
  Negative: roughly one week of interface cost before any vendor code.
  Neutral: white-label capture deferred, revisit on funnel evidence.

Review: 2025-05-01, owner Ana. Reopen on completion below 70 percent,
  five-plus vendor incidents requiring manual recovery in a month, or
  legal expanding audit requirements.
```

### 7.6 Slices and verification

<a id="case-05-slices"></a>

| Slice | Scope | Verification |
| --- | --- | --- |
| 1. Interface and state model | Define `VerificationService` operations and the internal state machine with all transitions and timeouts; audit-trail schema and retention policy | State machine table reviewed against legal's requirements checklist; a state-machine test asserts every transition and every timeout has a defined next state |
| 2. Vendor adapter in sandbox | Persona implementation of the three operations in sandbox, webhook receiver with signature verification and idempotent handling | Integration tests drive start, status, and webhook against sandbox; a duplicate-webhook test asserts exactly-once processing; sandbox credentials excluded from the repo by secret scanning |
| 3. Onboarding step 5 | Wizard step 5 wired to the service with all states rendered: pending, needs_retry, verified, declined, expired; abandonment resume path | Browser tests walk all five states plus a resumed session; funnel analytics events fire at each transition and appear on the analytics dashboard |
| 4. Failure drill | Inject vendor downtime and webhook loss in staging: timeout on start, status endpoint 500, webhook never arrives | Runbook verified: the status poller recovers a verification that missed its webhook within the 30-minute SLA; the audit trail records the recovery |
| 5. Pilot cohort | Twenty real sellers from the waitlist verify through production before launch day, observed by support | Funnel completion above 80 percent in the pilot; support has the decline and retry scripts; compliance spot-check passes on the pilot's audit rows |

Ordering puts the state machine before any vendor code (R-PLAN-48: the riskiest part is the workflow, not the HTTP calls), and the failure drill precedes real traffic (R-PLAN-42). Slice 3 is the walking skeleton: one seller, end to end, through the real wizard (R-PLAN-31).

### 7.7 Risks and cheapest experiments

<a id="case-05-risks"></a>

| Risk | Owner | Cheapest experiment | Timebox |
| --- | --- | --- | --- |
| Vendor review latency makes the 90-second p95 impossible on decline-and-retry paths | Ana, engineer | Time ten full sandbox verifications including one deliberate decline, from step 5 entry to terminal state | Half a day |
| Webhook loss is common, not rare | Ana | Disable the webhook receiver in staging and confirm the status poller alone reaches the verified state within SLA | Two hours |
| Old Android WebView cannot run the hosted flow | Ben, frontend | Run the hosted flow on the two oldest matrix devices in the device lab on day one of slice 3 | Two hours |
| Legal's retention rules need fields the vendor does not provide | Dana, ops lead | Map the audit schema fields to the vendor's sandbox response objects and list the gaps | Three hours |
| Completion rate collapses due to friction, not technical failure | Dana | Watch five pilot sellers' recorded sessions (with consent) and count friction events | One day, during slice 5 |

### 7.8 What was not planned, and why

<a id="case-05-nonplanned"></a>

- White-label SDK capture flow: priced, deferred to keep the vendor behind the adapter; revisit only if funnel telemetry shows the hosted flow's branding costs completion.
- Retroactive verification for existing sellers: a campaign with its own support load and its own plan; launched separately if the electronics pilot validates the flow.
- Multi-vendor failover: one adapter, one vendor; automatic failover doubles the integration surface before a single verification has run, and the adapter makes adding a second vendor cheap later (LAW-P-10).
- Storing captured ID images in the audit trail: legal requires references and decisions, not media; retaining media creates a breach surface the plan refuses to add.

### 7.9 Review date and retrospective notes

<a id="case-05-review"></a>

Review date: 2025-05-01, two months after launch, owned by Ana. Replan triggers: completion rate below 70 percent, more than five vendor incidents requiring manual recovery in a month, or legal expanding the audit requirements. Retrospective note: the adapter cost one week and repaid it during the pilot, when the vendor's sandbox status endpoint lagged and the status poller slice absorbed the gap without touching onboarding code; the seam paid for itself before launch day.

## 8. Case 06 - A performance problem turned into a plan

<a id="case-06"></a>

Lumenboard is an analytics product whose main dashboard renders revenue, retention, and funnel panels per workspace. The dashboard has drifted from fast to slow over eighteen months, and the case shows the discipline that separates a performance plan from a performance wish: measure the baseline, define the outcome as a number, and refuse to plan optimizations that the baseline cannot justify.

### 8.1 The request as received

<a id="case-06-request"></a>

> "The dashboard is slow. Sales hears about it every week and it is hurting demos. Fix it. We can throw whatever hardware is needed at it if that is fastest."

Context: the dashboard is a Rails API plus a React front end. Panels load through one endpoint, `/api/v2/dashboards/:id/summary`, which computes every panel for the selected range in one request. The database is Postgres with two read replicas. The loudest customers are the largest workspaces. Support has a canned reply suggesting users select shorter date ranges, which is an apology, not a fix.

Restatement: "Dashboard load time has crossed the threshold where customers and prospects notice it; the request names hardware as the cure before anyone has measured what is slow."

### 8.2 Problem statement

<a id="case-06-problem"></a>

| Part | Statement |
| --- | --- |
| User | A revenue-operations analyst opening the dashboard at the start of the day, often in a demo where someone else is watching the spinner |
| Situation | They open the dashboard with the default 30-day range and wait before the first panel is interactive |
| Barrier | The summary endpoint computes all panels per request, the largest workspaces trigger per-panel queries that scan raw events without summary coverage, and the queries execute serially, so the slowest panel sets the floor for everything |
| Outcome | The default dashboard view is interactive in under 1.5 seconds at p95 for the largest workspaces, without shortening any customer's default range |

Outcome signal with baseline (R-PLAN-40): p95 time to interactive for the default 30-day view. Measured from production request logs plus frontend timing beacons over two weeks: 12.4 seconds for the top decile of workspaces by event volume, 4.1 seconds at the median. Target: 1.5 seconds p95 for the top decile, no regression at the median. Secondary signal: the support macro about date ranges is retired.

Scope: the summary endpoint, its queries, and the data structures behind the four slowest panels. Non-goals: the report builder, the CSV export path, frontend bundle size (measured at 400 ms, not the problem), and any change to event ingestion.

### 8.3 Constraints

<a id="case-06-constraints"></a>

- No schema change may lock the `events` table for more than one second; it receives 4,000 writes per second at peak.
- The two read replicas absorb all dashboard reads; adding a third replica is a procurement decision with a two-week lead time.
- The events table is 3.2 TB; wholesale reprocessing is a multi-day job and needs an explicit window.
- The frontend is a single page app with panel-level code splitting already in place.
- The team is three backend engineers and one frontend engineer; the plan has six weeks of combined capacity.

### 8.4 Options considered

<a id="case-06-options"></a>

Option A, add hardware: a third replica plus a bigger primary. Trade-offs: fastest possible change, roughly two weeks including procurement; buys an estimated 30 to 40 percent improvement by splitting read load; leaves every query shape untouched, so the curve resumes bending downward as data grows, and the money is spent every month forever.

Option B, fix the query shapes: eliminate the per-panel N+1 pattern (each panel issues one query per series, and a 12-series funnel issues 12), parallelize independent panel queries, and add covering indexes for the four slowest shapes. Trade-offs: directly addresses the mechanism the profile exposes; bounded effort; improvement size is measurable per fix but unknown in total until each lands.

Option C, precompute panel summaries: hourly incremental summary tables per workspace per panel type, read by the endpoint instead of raw events. Trade-offs: changes the latency class entirely because dashboards read precomputed rows; costs a summarizer job, freshness semantics the product must accept (up to 60 minutes stale), and backfill work for history.

Option D, HTTP cache at the edge with workspace-scoped keys. Trade-offs: trivially fast repeat views; but invalidation on event ingest is the hard part, cache hit ratios for the default view are unknown, and the demo scenario (first load of the day) is precisely a cache miss.

### 8.5 Decision and why

<a id="case-06-decision"></a>

Decision: Option B first, then Option C for the two panels that remain over target after B lands, sequenced as slices with measured gates between them. Option A is explicitly not taken now but is recorded as the fallback if the six-week window closes without reaching target; Option D is rejected for this plan. Recorded as ADR-027, linked from the summary endpoint's module README.

Why: the plan refuses to spend before measuring (LAW-P-12): the profiling work in slice 1 decides between B and C with evidence, and the profile is expected to show the N+1 pattern contributing the majority of the top-decile latency. Precomputing everything (C alone) is the second-system temptation (LAW-P-09): six summary pipelines to build and keep fresh, when two may suffice. Caching (D) is last for a reason worth stating in the record: it hides cost rather than removing it, and caching an endpoint whose p95 is 12 seconds converts every invalidation mistake into a correctness bug that customers see. The hardware fallback keeps the sales promise honest without letting it skip the queue.

The decision as filed, in the Nygard form defined in `../templates/adr-and-plan-templates.md`:

```text
ADR-027: Fix query shapes first; summarize survivors; hardware is fallback
Date: 2025-09-03        Status: Accepted        Deciders: Rhea, Ken, Yui

Context
  Default-view p95 is 12.4 s for the top decile of workspaces, 4.1 s at
  the median. Profile pending; prior fixes were guessed. Sales promises are
  live; the events table takes 4,000 writes per second; a third replica
  costs two weeks of procurement.

Options considered
  1. Fix query shapes: kill the N+1, parallelize panels, covering indexes
     (chosen first)
  2. Precompute hourly summaries for panels still over target after 1
     (chosen conditionally, gated on 1's measured result)
  3. Add a third replica now (held as fallback if the six-week window
     closes without reaching target)
  4. Edge cache (rejected for this plan: hides cost, invalidation converts
     latency bugs into correctness bugs)

Decision
  Measure, then 1, then 2 only for the panels 1 leaves above 1.5 s. If 2
  is unnecessary, the budget returns. Slice gates are numeric.

Consequences
  Positive: every improvement attributable; no recurring spend on trust.
  Negative: improvement size unknown until each fix lands.
  Neutral: staleness up to 60 minutes accepted only if summaries ship.

Review: 2025-10-20, owner Rhea. Replan if top-decile p95 is above 2.0 s
  after the query-shape slices, or summarizer lag exceeds 90 minutes.
```

### 8.6 Slices and verification

<a id="case-06-slices"></a>

| Slice | Scope | Verification |
| --- | --- | --- |
| 1. Baseline and profile | Capture production latency distribution from logs and beacons; trace the top-decile workspace path end to end with query timings; write the attribution table (which panel, which query shape, how many milliseconds) | Attribution table accounts for at least 85 percent of the p95 wall time; numbers reproducible by rerunning the trace script against production |
| 2. Kill the N+1 | Batch the per-series queries into one query per panel using aggregation; ship for the funnel and revenue panels | Panel query count per request drops from 12 to 1 in the query log assertion; p95 for the top-decile fixture workspace re-measured and compared to slice 1's number |
| 3. Parallelize and index | Issue independent panel queries concurrently; add the four covering indexes the profile names, built concurrently | Endpoint wall time for the fixture workspace re-measured; index build verified lock-free by the lock monitor during the build |
| 4. Summarize the survivors | For any panel still over its target after slice 3, build the hourly summary table with incremental refresh and a backfill | Staleness displayed in the UI ("data through 14:00"); panel p95 under target on the fixture workspace; summarizer lag alerting wired |
| 5. Retire the apology | Remove the support macro; publish the perf dashboard to customers' admin pages | Macro deleted; customer-facing latency page live; support ticket category count tracked for four weeks |

The walking skeleton is slice 1: not a feature slice, but the slice that makes every later claim checkable (R-PLAN-31, R-PLAN-40). Gates between slices are numeric: slice 4 exists only for panels slice 3 leaves above target, and if slice 3 reaches the 1.5-second target, slice 4 is cancelled and the budget returned (a plan that cannot cancel itself is a wish list).

### 8.7 Risks and cheapest experiments

<a id="case-06-risks"></a>

| Risk | Owner | Cheapest experiment | Timebox |
| --- | --- | --- | --- |
| The profile attributes latency to something slices 2 to 4 do not address | Ken, backend lead | Slice 1 itself; if attribution falls under 85 percent, the plan pauses and re-plans with the new evidence | Three days |
| Aggregation rewrite changes reported numbers subtly (nulls, timezone edges) | Ken | Diff the rewritten panels' outputs against the old implementation for one week of real data across 50 workspaces | Two days |
| Covering indexes slow event ingestion | Yui, infra | Replay one hour of peak ingest on staging with the new indexes and compare write p99 | Half a day |
| Summarizer falls behind for the largest workspaces | Yui | Run the summarizer against the largest workspace's real volume in staging and measure catch-up time after a simulated outage hour | One day |
| The 1.5-second target is felt as "still slow" by sales | Rhea, product lead | Put five demo accounts on the slice-3 build and ask sales to run their standard demo twice, before and after | One week, overlapping slice 3 |

### 8.8 What was not planned, and why

<a id="case-06-nonplanned"></a>

- A third read replica: priced, held as the fallback, not bought in parallel because buying it would blur the attribution of every later measurement.
- Edge caching: rejected for this plan with the invalidation reasoning above; reconsider only after the endpoint's p95 is under target and cache misses are cheap enough to be acceptable.
- Rewriting the frontend data layer: bundle and hydration are measured at under 400 ms combined; the complaint is server latency, and fixing the wrong layer is the classic performance-plan failure.
- Moving events to a columnar store: a platform decision with a migration cost the six-week window cannot hold; revisited if slice 4's summaries still miss target at twice the data volume.
- Per-customer query budgets: a fairness mechanism, not a latency fix, and it changes behavior for exactly the customers sales is protecting.

### 8.9 Review date and retrospective notes

<a id="case-06-review"></a>

Review date: 2025-10-20, two weeks after the final slice, owned by Rhea. Replan triggers: top-decile p95 above 2.0 seconds after slice 3, or the summarizer lagging more than 90 minutes behind for any workspace. Retrospective note: the attribution table from slice 1 settled two arguments in one meeting, because a claim about query cost that cannot point at a row in the table is an opinion, and the meeting moved on; the plan's later slices were estimated from the table's numbers rather than from instinct, and the estimates held within a day each.

## 9. Case 07 - Accessibility retrofit plan

<a id="case-07"></a>

CivicTrack is the permits portal for a mid-sized city: apply, track, pay, and schedule inspections. The city received a formal accessibility complaint, negotiated a remediation agreement with dates, and the case shows how an external deadline and a legal scope change a plan's structure: gates get dates, verification gets witnesses, and scope discipline gets contractual force.

### 9.1 The request as received

<a id="case-07-request"></a>

> "We settled the accessibility complaint. The agreement says the permit application, tracking, and payment flows must meet WCAG 2.2 AA by June 30, with an independent audit at the end. Legal wants a plan they can hand to the plaintiff's counsel. The portal is the old Rails app with the jQuery frontend. Please do not promise a rewrite."

Context: the portal has 41 templates. The application flow is nine steps; tracking is three screens; payment is four. An internal audit two years ago was never acted on; its findings list still exists and is roughly 60 percent stale because templates changed since. The team is five engineers, no accessibility specialist. Screen-reader users are currently able to complete the application flow only with difficulty, per the complaint narrative and two user interviews the city's disability commission ran last year.

Restatement: "Three legally named flows must demonstrably meet WCAG 2.2 AA by a fixed date, verified by an outside auditor; the plan must show auditable progress, not intent."

### 9.2 Problem statement

<a id="case-07-problem"></a>

| Part | Statement |
| --- | --- |
| User | A resident applying for a permit using a screen reader, keyboard only, or with low vision, on whatever device they own, against a deadline the city imposed on them (application windows close) |
| Situation | They must complete a nine-step application, understand its status, and pay a fee, entirely through assistive technology |
| Barrier | Focus order is unordered in 12 templates, form errors are conveyed by color alone, dynamic status updates are silent to screen readers, and 8 templates have no landmarks or headings, so orientation depends on vision |
| Outcome | A resident using assistive technology completes the three named flows unaided, and an independent auditor certifies WCAG 2.2 AA conformance for those flows by June 30 |

Outcome signals: the independent audit passes with zero Level A or AA failures on the named flows; five moderated screen-reader sessions with disability-commission volunteers show unaided completion of all three flows; the automated gate holds zero new violations in CI from the second month onward.

Scope: the 16 templates composing the three named flows, the shared component library they use, the CI gate, and the documentation the auditor needs. Non-goals: the remaining 25 templates (scheduled as a follow-on phase after certification), the mobile app wrapper, content readability beyond labeling, and a frontend rewrite, which legal explicitly forbade because it resets the evidence trail.

### 9.3 Constraints

<a id="case-07-constraints"></a>

- June 30 is contractual; the independent audit must be booked by May 15 because the auditor's queue is six weeks long.
- WCAG 2.2 AA is the conformance target, including the new 2.2 criteria (focus appearance, dragging alternatives, consistent help), which the stale internal audit predates.
- The jQuery frontend cannot take a framework migration inside this window; fixes must land within the existing stack.
- Real screen-reader verification requires people, not only tools: two commission volunteers are available monthly, and their sessions must be scheduled in advance.
- Releases go out Thursdays; the audit needs a stable build, so a release freeze window must be agreed with legal before the audit starts.

### 9.4 Options considered

<a id="case-07-options"></a>

Option A, fix everything by June 30: all 41 templates to AA. Trade-offs: maximal conformance; roughly double the effort of the named flows, guarantees missing the contractual date for the named flows, and the agreement does not require it.

Option B, named flows first, contractual scope only: the 16 templates, the shared components they use, the CI gate, and the audit. The remaining 25 templates follow as a funded phase two with its own dates. Trade-offs: matches the legal obligation exactly and concentrates effort where certification happens; leaves a documented gap on non-named pages that the agreement tolerates but users still experience, which the plan mitigates with the two highest-traffic non-named templates pulled forward if capacity allows.

Option C, rewrite the three flows in the modern stack with accessibility built in. Trade-offs: the cleanest long-term code and the worst possible legal posture: a rewrite restarts the evidence clock, introduces new defects during migration, and directly contradicts legal's instruction.

### 9.5 Decision and why

<a id="case-07-decision"></a>

Decision: Option B, with a pull-forward rule: if any slice finishes early, the two highest-traffic non-named templates (the permits index and the FAQ) absorb the slack. Recorded as ADR-028, linked from the remediation tracker. The decision is deliberately two-way in sequencing (templates can be re-ordered without architectural cost) and one-way in the only place it matters: the audit date is fixed, so every slice's verification is scheduled backward from May 15 (R-PLAN-49: the gate is the audit booking, not the audit itself).

Why: the legal scope is the scope, and a plan that exceeds its scope on a fixed date spends the slack that the contract will demand later. The pull-forward rule exists because pure contractual scope has a morale cost engineers can smell, and because assistive-technology users do not live inside legal scopes; the rule converts slack into real user benefit without threatening the date. Option C was recorded as rejected with legal's reason, so it does not get re-proposed every sprint (R-PLAN-59).

The decision as filed, in the Nygard form defined in `../templates/adr-and-plan-templates.md`:

```text
ADR-028: WCAG 2.2 AA for the contractually named flows first
Date: 2025-02-10        Status: Accepted        Deciders: Lena, Priya

Context
  A settlement agreement names the application, tracking, and payment
  flows for AA conformance by June 30, with an independent audit booked by
  May 15. Forty-one templates exist; sixteen are in the named flows. No
  rewrite is permitted; releases go out Thursdays.

Options considered
  1. Named flows first, contractual scope only, with a pull-forward rule
     for slack (chosen)
  2. All 41 templates by June 30 (rejected: roughly double the effort and
     guarantees missing the contractual date)
  3. Rewrite the named flows in the modern stack (rejected: restarts the
     evidence clock and contradicts legal's instruction)

Decision
  Fix the shared component library, then the 16 named templates, with an
  axe merge gate from the second month and two human screen-reader sessions
  as scheduled verification. Slack converts to the two highest-traffic
  non-named templates via the pull-forward rule.

Consequences
  Positive: effort concentrates where certification happens; the gate
  holds the line after the audit.
  Negative: a documented gap remains on 25 templates until phase two.
  Neutral: broad training deferred to phase two.

Review: 2025-05-15 at the audit-booking gate, owner Lena, then 2025-07-15
  to open phase two. Replan triggers: divergent criterion interpretation
  from the pre-audit call, or a failed volunteer session.
```

### 9.6 Slices and verification

<a id="case-07-slices"></a>

| Slice | Scope | Verification |
| --- | --- | --- |
| 1. Fresh audit of named flows | Re-audit the 16 templates against WCAG 2.2 AA with the current toolchain; merge with the stale list only where reconfirmed; produce the findings register with severity and template | Findings register reviewed against the agreement's definition of the flows; each finding has a template, criterion, severity, and owner |
| 2. Shared components | Fix the component library: focus styles, focus order utilities, error message patterns, landmark and heading scaffolds | Component test suite asserts programmatic name, role, and state for every interactive component; axe checks pass per component in storybook CI |
| 3. Application flow templates | Apply fixed components across the nine application steps; fix template-specific violations; keyboard path end to end | Automated axe scan zero critical and serious on all nine steps; two commission volunteers complete steps 1 through 9 with a screen reader unaided, recorded |
| 4. Tracking and payment templates | Same treatment for the seven remaining named templates, including the dynamic status updates with live-region announcements | Same verification as slice 3 for tracking and payment; the live-region announcement of a status change is asserted in an end-to-end test |
| 5. CI gate and documentation | axe checks in CI for the named templates as a merge-blocking gate; conformance documentation and an issue log for the auditor | Gate demonstrably blocks a seeded violation on a scratch branch; documentation package dry-run reviewed by the auditor's published checklist |
| 6. Audit window | Release freeze, audit execution, defect fixes within the window, certification | Zero Level A or AA findings on named flows in the final audit report |

Volunteer sessions are scheduled at slice 3 and slice 4 with named dates, because availability is the scarcest verification resource (R-PLAN-41: verification must be repeatable, and here repeatability requires humans with calendars).

### 9.7 Risks and cheapest experiments

<a id="case-07-risks"></a>

| Risk | Owner | Cheapest experiment | Timebox |
| --- | --- | --- | --- |
| The 2.2 criteria (focus appearance, dragging) need patterns the current component library lacks | Priya, engineer | Prototype the focus-appearance pattern on one component and run it past the two volunteers in their first session | Three days |
| Volunteer sessions find issues late that invalidate earlier fixes | Priya | Move the first volunteer session to slice 2, on the fixed components, before templates absorb them | One session |
| The auditor interprets a criterion differently than the team | Lena, delivery lead | Book a 30-minute pre-audit call with the audit firm on the two ambiguous criteria found in slice 1 | One call, by March 15 |
| Scope creep via "while we are in here" fixes on non-named templates | Lena | The pull-forward rule is the only sanctioned channel for non-named work; anything else waits for phase two | Standing rule |
| The jQuery stack cannot express a needed pattern (for example, accessible combobox in step 4) | Priya | Spike the one hardest component early; if it cannot meet AA in jQuery, escalate the decision to legal with options in week three, not week ten | One week |

### 9.8 What was not planned, and why

<a id="case-07-nonplanned"></a>

- The other 25 templates: phase two with its own funding and dates, committed in writing to the commission so the gap is a schedule, not a secret.
- A frontend framework migration: legal's instruction plus the evidence-clock argument; revisit only after certification.
- Full conformance beyond AA (AAA contrast, cognitive load simplification): outside the agreement; noted as candidate phase-two items.
- Training the whole team on assistive technology in this window: replaced by pairing the two most interested engineers on all volunteer sessions; broad training belongs to phase two, where it will stick.
- Automated screen-reader regression in CI: tooling maturity is not there for the team's stack in this window; the axe gate plus human sessions is the honest verification mix (R-PLAN-39 with a recorded exception).

### 9.9 Review date and retrospective notes

<a id="case-07-review"></a>

Review date: 2025-05-15, the audit-booking gate, owned by Lena, with a second review on 2025-07-15 after certification to open phase two. Replan triggers: the pre-audit call surfacing a divergent criterion interpretation, either volunteer session failing to complete unaided, or the CI gate generating more than five false positives per week, which would erode trust in the gate before the audit sees it. Retrospective note: the finding that changed the plan was scheduling; the first volunteer session moved from slice 3 to slice 2, and it caught a focus-order defect in the shared component that would otherwise have been fixed sixteen times, once per template, instead of once.

## 10. Case 08 - Feature flag rollout plan

<a id="case-08"></a>

Inkwell is a collaborative document editor. Inline comments, the feature, is built but not enabled. The flag infrastructure exists and is battle-tested. The case demonstrates that a rollout is a plan in its own right, with gates, kill criteria, and a cleanup deadline, and that "we will just turn it on gradually" is not a plan.

### 10.1 The request as received

<a id="case-08-request"></a>

> "Comments are done, QA signs off Monday. Turn it on gradually, you know, the usual percentage thing, and keep an eye on it. Marketing wants to announce at the customer conference on October 9, so it needs to be fully on by then."

Context: the flag is `inline_comments_v1`, read at document load, with per-workspace targeting support. The feature touches the editor surface, which is the product's core loop; a bad comment interaction can corrupt the perception of the whole editor, not just the feature. Support has no scripts for comment questions. The percentage rollout the requester imagines is a knob with no policy attached.

Restatement: "Ship inline comments to production safely, reach full availability before October 9, with defined gates, defined kill criteria, and defined cleanup so the flag does not become permanent furniture."

### 10.2 Problem statement

<a id="case-08-problem"></a>

| Part | Statement |
| --- | --- |
| User | A document author collaborating with two to five colleagues, often on a shared screen during a call, for whom commenting is the reason they stay in the document instead of exporting to email |
| Situation | They open a shared document, want to ask a question about one paragraph, and currently copy the paragraph into chat instead |
| Barrier | Comments exist in the build but not in their workspace, and when they arrive, they arrive all at once with no staged exposure, no support readiness, and no rollback story beyond a global off switch nobody has rehearsed |
| Outcome | Every workspace gets comments with performance and quality held constant, support can answer comment questions from day one, and the team can stop the rollout or reverse it in under one minute with no data loss |

Outcome signals: editor interaction p95 unchanged within 10 percent at every rollout stage, measured by the existing performance beacons; comment-related support contacts answered with first-response macros from week one; zero data-loss incidents attributable to comments through full rollout; flag removed from the codebase by the cleanup deadline.

Scope: the rollout policy, the gates and metrics per stage, the kill runbook, support enablement, and flag cleanup. Non-goals: new comment capabilities beyond what is built (threads, reactions, and resolution analytics are post-rollout work), mobile editor parity, and pricing or packaging changes tied to the feature.

### 10.3 Constraints

<a id="case-08-constraints"></a>

- The conference date, October 9, is fixed; full availability must be real before it, including support readiness, or marketing adjusts the announcement rather than the rollout compressing (agreed with marketing in writing).
- The flag is evaluated per workspace, not per user; comments are a workspace-level surface, so cohorts are workspaces.
- Editor performance beacons exist and are trustworthy; comment-specific telemetry needs new events, which must ship before the first stage, not during it.
- Rollback must not lose comments already written: the off switch hides the UI and freezes writes, it does not delete data.
- The team is mid-cycle on another epic; rollout operations get one named owner at 25 percent capacity, not a committee.

### 10.4 Options considered

<a id="case-08-options"></a>

Option A, percentage ramp: 5, 25, 50, 100 percent of workspaces by hash. Trade-offs: simple, familiar, and unbiased; but percentages scatter across segments (a 5 percent stage may include the largest workspaces), making early incidents hard to attribute and support exposure unpredictable; ramp speed is then driven by the calendar, not by evidence.

Option B, cohort by segment with explicit gates: internal workspaces, then 25 hand-picked design-partner workspaces, then small workspaces (under 10 members), then medium, then all, with metric gates between stages. Trade-offs: slower to write down, but every stage has a named population, a named duration, named metrics with thresholds, and a named decision; support load arrives in increments that match the scripts being written; the design-partner stage produces testimonials marketing can use, which is an honest secondary benefit, not the reason.

Option C, opt-in beta: a settings toggle, announce in the changelog, wait for adoption, then default on. Trade-offs: lowest risk and weakest evidence, because opt-in users are self-selected enthusiasts whose behavior says little about the median workspace, and the toggle adds a state the product must support until cleanup, often forever.

### 10.5 Decision and why

<a id="case-08-decision"></a>

Decision: Option B, five stages with numeric gates and kill criteria per stage, ending full-on by 2025-09-26, thirteen days before the conference. Recorded as ADR-030 and, more importantly, as a living rollout document that the gates update as evidence lands. The decision is reversible at every stage boundary and the reversal is rehearsed before stage 1 (R-PLAN-49).

Why: cohorts convert "keep an eye on it" into named evidence per named population (R-PLAN-35, R-PLAN-51). The schedule ends before the conference because a rollout compressed to meet a marketing date is a rollback runbook nobody has read; the thirteen-day buffer exists so that a full-on revert in the last week is still an orderly event. Option C's opt-in state was rejected because cleanup is this plan's explicit success criterion, and opt-in toggles are where cleanup goes to die (LAW-P-05: adoption rates become the target and stop measuring quality). The kill criteria are written as unambiguous thresholds, because a criterion that requires a meeting to interpret is not a criterion.

The decision as filed, in the Nygard form defined in `../templates/adr-and-plan-templates.md`:

```text
ADR-030: Inline comments rollout: cohorts with gates and a cleanup deadline
Date: 2025-08-18        Status: Accepted        Deciders: Rhea, Noor, Ivy

Context
  Comments are built and QA-signed. The flag is workspace-level. The
  editor is the product's core loop. Marketing announces October 9; full
  availability must precede it or marketing adjusts, not the rollout.
  Cleanup is an explicit success criterion, not an afterthought.

Options considered
  1. Cohort rollout by segment with numeric gates and kill criteria
     (chosen)
  2. Percentage ramp by hash (rejected: scatters segments, makes early
     incidents unattributable, speed driven by calendar not evidence)
  3. Opt-in beta toggle (rejected: self-selected users, weak evidence, and
     the toggle is where flag cleanup dies)

Decision
  Five stages: internal, 25 design partners, small workspaces, medium,
  all - ending full-on by 2025-09-26. Gates: interaction p95 within 10
  percent of baseline, comment success above 99 percent, support contact
  rate under 2 percent. The kill runbook is rehearsed before stage 1.
  Flag reads removed by 2025-10-24.

Consequences
  Positive: every stage's evidence names its population; support load
  arrives in increments matching the scripts.
  Negative: slower to write down and to run than a percentage knob.
  Neutral: stage advancement is a human decision, never automatic.

Review: 2025-10-24 at the cleanup deadline, owner Rhea, with gate reviews
  at each boundary. Two consecutive gate failures reopen the rollout
  design rather than retrying the stage.
```

### 10.6 Slices and verification

<a id="case-08-slices"></a>

| Slice | Scope | Verification |
| --- | --- | --- |
| 1. Telemetry and runbook | Ship comment events (created, resolved, deleted, thread-open p95); write the kill runbook; rehearse the kill on staging including the freeze-not-delete semantics | Kill rehearsal completes in under one minute from decision to effective off-state on staging; comment events visible on the dashboard within 5 minutes of an action |
| 2. Internal stage | Enable for the company's own 14 workspaces for one full week, with the team using comments for real work | Zero p95 interaction regressions beyond threshold; every blocker found by internal use is fixed or waived in writing before stage 3 |
| 3. Design partners | 25 hand-picked workspaces for one week; direct feedback channel; support observes | Gate: comment-creation success rate above 99 percent; zero data-loss reports; support has answered at least 10 real questions using the macros |
| 4. Small workspaces | All workspaces under 10 members, one week, roughly 18 percent of the base | Gate: p95 editor interaction within 10 percent of pre-flag baseline; support contact rate for comments under 2 percent of workspaces enabled |
| 5. Medium, then all | Medium workspaces (10 to 100) for one week, then all remaining workspaces | Same gates per step; the all stage requires the medium stage's gate plus conference-readiness confirmation from support |
| 6. Cleanup | Remove `inline_comments_v1` reads from the code; flag becomes default-on behavior; delete targeting rules | Build grep shows zero flag reads; the rollout document is archived with its gate log; cleanup lands by 2025-10-24 |

Stage gates are numbers with owners, not vibes: each gate names its metric source, threshold, and the person who decides pass or fail before the stage starts (R-PLAN-34, R-PLAN-51). A failed gate stops the rollout; it does not negotiate.

### 10.7 Risks and cheapest experiments

<a id="case-08-risks"></a>

| Risk | Owner | Cheapest experiment | Timebox |
| --- | --- | --- | --- |
| Comment rendering degrades load time for very large documents (500+ paragraphs) | Noor, engineer | Load the five largest real documents in staging with the flag on and measure load p95 | Half a day |
| Concurrent editing plus commenting produces cursor or anchor drift | Noor | Scripted two-client test: edit while commenting across 100 random anchor points, assert anchor integrity | One day |
| Support is unprepared and the first stage generates avoidable tickets | Ivy, support lead | Draft the ten likeliest questions from the design-partner channel and drill them before stage 4 | One day |
| The kill switch freezes writes but a background sync still posts comments | Tom, engineer | The staging kill rehearsal includes inspecting the sync queue for residual comment writes | Included in slice 1 |
| Marketing announces before full-on, and a late gate fails | Rhea, product lead | The written marketing agreement includes the fallback announcement copy that does not promise availability | Already done in slice 1 |

### 10.8 What was not planned, and why

<a id="case-08-nonplanned"></a>

- Per-user targeting within workspaces: the flag is workspace-level; adding a second targeting axis doubles the rollout matrix for no evidence of need.
- New comment features during rollout: the rollout's job is to carry the built feature to everyone safely; feature work during a rollout couples two risk streams and slows both.
- Mobile parity gates: mobile uses the same API and will receive the flag with the same stages; separate mobile gates would need mobile-specific telemetry that does not exist yet, which is a phase-two item with its own plan.
- Automatically advancing stages on green metrics: gates are decisions by named people; automatic advancement removes the moment where a human reads the evidence, and rollout history says that moment is where most disasters are caught.

### 10.9 Review date and retrospective notes

<a id="case-08-review"></a>

Review date: 2025-10-24, the cleanup deadline, owned by Rhea, with gate reviews at each stage boundary. Replan triggers: any gate failure stops advancement and triggers a same-day review; two consecutive gate failures reopen the rollout design rather than retrying the stage. Retrospective note: the plan's most contested line was the thirteen-day buffer before the conference, and it survived contact with reality exactly once: the medium-stage gate failed on a load regression found by the slice-7 risk experiment, cost three days of fixing, and full-on still landed six days before the announcement; the buffer was not slack, it was the rollback runbook's rehearsal time.

## 11. Case 09 - Data model change: status string to state machine

<a id="case-09"></a>

Fixlane is a support-ticket product. The `tickets.status` column is a free-text string that the API, three integrations, and four years of UI evolution have filled with 47 distinct production values, including `Open`, `open`, `OPEN `, `Waiting on Customer`, `waiting_on_customer`, and `On Hold (billing)`. The case covers the data model change pattern: audit what exists before deciding what should, because the data is the requirement.

### 11.1 The request as received

<a id="case-09-request"></a>

> "Status handling is chaos. Every integration maps the strings differently and we keep breaking SLA reports because 'Open ' with a space does not count as open. Can we do statuses properly? Maybe an enum? We need this before the reporting overhaul in Q1."

Context from inspection: the 47 distinct values come from three sources: the UI's four official statuses, two integrations that write their own values directly, and a 2022 bulk import from the predecessor system that preserved whatever strings it found. The SLA report counts rows matching a literal list of five strings, which is why the space variant and the import artifacts silently fall out of the report. The mobile app caches statuses by string and matches them case-sensitively.

Restatement: "Ticket state must become a governed, finite set with defined transitions, and everything that reads or writes status strings must keep working through the change, or be migrated deliberately."

### 11.2 Problem statement

<a id="case-09-problem"></a>

| Part | Statement |
| --- | --- |
| User | Support team leads who build and trust SLA reports, and the integration partners whose systems exchange ticket states with Fixlane |
| Situation | Leads report on resolution-time and open-volume SLAs weekly; integrations synchronize ticket state to CRMs and dashboards |
| Barrier | Status is free text with 47 production variants, no defined transitions, and consumers that match strings literally, so reports undercount and integrations mislabel state |
| Outcome | Status is a finite governed set with defined transitions; existing string inputs are accepted and mapped for one deprecation window; SLA reports count every ticket exactly once |

Outcome signals: the SLA report's open-count reconciles exactly against a direct database query, baseline gap today is 6.3 percent of tickets; zero integration breakage during the transition, measured by the integration health dashboards; the 47-value distribution collapses to 8 canonical states plus a documented `legacy` holding bucket.

Scope: the status model, the transition rules, the backfill mapping, the API compatibility layer, and the reporting queries. Non-goals: sub-states (reasons, priorities) beyond the existing priority field, per-workspace custom statuses (a priced, deferred product decision), and any change to how assignment works.

### 11.3 Constraints

<a id="case-09-constraints"></a>

- The API is publicly documented; the status strings are in the docs, so string acceptance is a compatibility promise (LAW-P-04).
- The two writing integrations are run by partners; their release cycles are measured in months and outside the team's control.
- The reporting overhaul lands in Q1; the status work must land before it, because the new reports are built on the canonical model.
- The mobile app cannot be force-updated; strings remain visible to it for at least two release cycles.
- The tickets table has 11 million rows; a full-table rewrite needs batching and a maintenance notification, though not a freeze.

### 11.4 Options considered

<a id="case-09-options"></a>

Option A, database enum type. Trade-offs: the cheapest enforcement (the database rejects unknown values) and the smallest diff; but adding or reordering enum members is a migration on an 11-million-row table, the enum lives in one database, and the API compatibility layer still has to exist because the strings keep arriving from partners and the mobile app.

Option B, lookup table plus check constraint. Trade-offs: statuses become rows, so adding a state is data, not DDL, and the table can carry metadata (SLA class, display order, color) that the UI currently hardcodes; the check constraint enforces the finite set; still requires the mapping layer and the transition rules on top.

Option C, full state machine: lookup table for states plus a `ticket_transitions` table defining allowed from-to pairs, enforced in the service layer and validated by tests. Trade-offs: the most governance (SLA reports can trust that `Resolved` was reached from an open state, not written directly) and the most machinery; the transition table is also the only option that answers "who closed this and from what state", which the SLA definition actually requires.

### 11.5 Decision and why

<a id="case-09-decision"></a>

Decision: Option C, states as rows plus enforced transitions, with Option B's check constraint on the state column as a backstop, and an explicit compatibility layer that accepts legacy strings and maps them during a two-release deprecation window. Recorded as ADR-032, linked from the state model module.

Why: the SLA report's requirement, "every ticket counted exactly once, with a trustworthy path to Resolved", is a transition requirement, not a value-set requirement, and only C answers it (R-PLAN-05 pushed the outcome back into the design). The check constraint backstop exists because enforcement in the service layer can be bypassed by scripts; defense in depth is cheap here (R-PLAN-21). The compatibility layer exists because the partners' release cycles make a hard cutover impossible, and because the mobile app's string cache is an observable behavior that will not vanish on schedule (LAW-P-04). The decision is two-way in one direction (states can gain members cheaply) and one-way in the other (removing transitions after integrations depend on them is expensive), and the record says which direction is which (R-PLAN-25).

The decision as filed, in the Nygard form defined in `../templates/adr-and-plan-templates.md`:

```text
ADR-032: Ticket status as governed states with enforced transitions
Date: 2025-11-04        Status: Accepted        Deciders: Theo, Priya, Ana

Context
  47 distinct production status values from three origins (UI, partner
  writes, a 2022 import). SLA reports undercount by 6.3 percent because
  they match literal strings. Partners control their release cycles; the
  mobile app caches status strings case-sensitively. The Q1 reporting
  overhaul depends on this landing first.

Options considered
  1. Database enum (rejected: member changes are migrations on 11 million
     rows, and the compatibility layer is needed anyway)
  2. Lookup table with a check constraint (chosen as part of 3)
  3. States as rows plus a transitions table, service-enforced, with the
     check constraint as a backstop (chosen)

Decision
  Eight canonical states plus a bounded legacy bucket; a mapping table
  covering 100 percent of observed values; an API layer that accepts
  legacy strings for two releases and echoes legacy_status; transitions
  enforced so reports can trust the path to Resolved.

Consequences
  Positive: SLA reports reconcile exactly; new states are data, not DDL.
  Negative: the transitions table is the most machinery of the three
  options and needs its own tests.
  Neutral: per-workspace custom statuses deferred with pricing noted.

Review: 2026-02-15 after the deprecation window closes, owner Theo.
  Reopen on unmapped values post-window or a legacy bucket above 0.5
  percent.
```

### 11.6 Slices and verification

<a id="case-09-slices"></a>

| Slice | Scope | Verification |
| --- | --- | --- |
| 1. Census and mapping | Query production for the full value distribution with counts; write the mapping table from every observed variant to a canonical state; review with support leads | The mapping table covers 100 percent of observed production values with a count column proving it; two support leads sign the ambiguous mappings |
| 2. State model | Create `ticket_states` and `ticket_transitions` tables; enforce transitions in the service layer; add the check-constraint backstop; dual-write nothing, statuses are single-source | Property test: no code path can set a state outside the table or make a transition absent from the table, verified by attempting 40 synthetic illegal writes and asserting all fail |
| 3. Backfill | Map all 11 million tickets in batches by the mapping table; `legacy` bucket for anything unmapped, capped and reported | Backfill report: 100 percent mapped or bucketed; row counts per canonical state reconciled against the census; zero tickets left null |
| 4. Compatibility layer | API accepts legacy strings and maps them; responses return canonical states plus a `legacy_status` echo field during the window | Contract tests hit every one of the 47 legacy strings and assert the mapped canonical state; the mobile app's case-sensitive cache verified against the echo field on a device farm run |
| 5. SLA reports rewired | Rewrite the SLA queries onto the canonical model; retire the literal-string lists | Reconciliation run: report open-count equals direct query count to the ticket; the 6.3 percent gap closes to zero |
| 6. Deprecation window close | Two releases after GA: stop accepting legacy strings, return explicit errors naming the canonical value | Integration health dashboards show both partner integrations sending canonical values for 14 consecutive days before the switch flips |

Ordering puts the census first because the mapping is the risk (R-PLAN-48): the 47-value list, not the schema, is where surprises live. Slice 4's echo field is the compatibility seam (R-PLAN-33), and slice 6 has a gate: partners' 14 clean days, checked from their own traffic (R-PLAN-49).

### 11.7 Risks and cheapest experiments

<a id="case-09-risks"></a>

| Risk | Owner | Cheapest experiment | Timebox |
| --- | --- | --- | --- |
| New unmapped variants appear between census and backfill | Theo, backend | A daily variant-diff query runs from slice 1 to slice 3; anything new lands in the mapping table before backfill | One scheduled query, reviewed weekly |
| A partner writes a value the census never saw | Theo | Slice 4's contract tests plus the mapping layer's fallback: unknown values map to `legacy` with a logged warning, never a 500 | One day of harness work |
| The transition rules break a legitimate workflow nobody documented | Priya, support lead | Replay 90 days of real status changes through the transition table in staging and list every rejected transition for review | Two days |
| The mobile app's cache shows wrong labels after canonical values ship | Ken, mobile | Device-farm run in slice 4 against the echo field; if the cache keys off the echo, labels stay stable | Half a day |
| The Q1 reporting overhaul starts before slice 5 lands | Ana, product lead | A dated dependency in both plans' registers, reviewed in the same weekly planning meeting (R-PLAN-32) | Standing |

### 11.8 What was not planned, and why

<a id="case-09-nonplanned"></a>

- Per-workspace custom statuses: a product decision with pricing and UI implications; the canonical set is deliberately small enough that custom states are not obviously needed yet (LAW-P-10).
- Sub-state reasons (why a ticket is on hold): the priority field already exists and the SLA definition does not need reasons; adding them now doubles the mapping surface.
- Migrating the mobile cache to enum IDs in this plan: the echo field solves the symptom; the app's own roadmap handles the cure.
- Rewriting the 2022 import artifacts' history: the `legacy` bucket exists precisely because some history is not worth reconstructing; the bucket is documented, bounded, and reported.
- Auditing who made each historical transition: the transitions table starts recording from GA; backfilling attribution for four years of data has no consumer.

### 11.9 Review date and retrospective notes

<a id="case-09-review"></a>

Review date: 2026-02-15, one month after the deprecation window closes, owned by Theo. Replan triggers: any integration sending unmapped values after the window, or the `legacy` bucket exceeding 0.5 percent of tickets after backfill review. Retrospective note: the census was the plan's spine; the request said "maybe an enum" and the census said "47 values, three origins", which killed the enum option in one meeting and produced the mapping table that every later slice consumed. The team now runs the variant-diff query permanently, because the census's real lesson was that free-text state regrows like weeds whenever a write path is unguarded.

## 12. Case 10 - Monolith-to-module extraction: the notification engine

<a id="case-10"></a>

Brightline Jobs is a job-board platform. Every user-facing action triggers notifications: email, push, and webhook fan-out. That logic lives in the monolith, entangled with domain models, and it is the code every team touches and no team owns. The case covers extracting a capability into a module with an explicit interface and versioning, done so that a future service extraction remains a choice rather than a rewrite.

### 12.1 The request as received

<a id="case-10-request"></a>

> "Notification code is everyone's problem and nobody's job. The mobile team broke email digests twice last quarter. Extract the notification engine into a module with a real interface, and while you are at it make it a proper library so the future services split is easy. Just do not take forever."

Context: notification sending touches 23 call sites across five domains (applications, messages, saved searches, employer accounts, billing alerts). Templates live in the code. Retry logic exists in three incompatible versions. There is no delivery telemetry beyond mail-provider logs. The mobile team's two breakages were both caused by call sites constructing notification payloads by hand instead of through the shared builder, which the builder's own tests do not cover.

Restatement: "Give notification sending one owner, one interface, and one set of behavior guarantees, packaged so that in-process today does not preclude out-of-process later."

### 12.2 Problem statement

<a id="case-10-problem"></a>

| Part | Statement |
| --- | --- |
| User | First, the five product teams that trigger notifications; second, the end user who receives them; third, the on-call engineer who debugs delivery at 2 a.m. |
| Situation | A job application, a message, or a saved-search match triggers notifications that must reach email, push, and webhooks reliably and observably |
| Barrier | Sending logic is entangled with domain models across 23 call sites; retry behavior differs by caller; payload construction bypasses the builder in places; delivery outcomes are invisible without provider-log archaeology |
| Outcome | One module owns sending; call sites use one interface with compile-time safety; delivery is observable per notification; the module's public interface is versioned so consumers cannot break it accidentally |

Outcome signals: call-site count touching provider code directly, baseline 11 outside the module, target 0; delivery success rate visible per channel, baseline unmeasurable, target reported weekly; the two mobile-team breakage classes become impossible by construction, proven by tests at the interface.

Scope: the notification engine module, its interface and versioning, the 23 call-site migrations, delivery telemetry, and the deprecation of the three retry implementations. Non-goals: extracting notifications as a separately deployed service (recorded as a future option, not a promise), a template authoring UI, and digest scheduling changes.

### 12.3 Constraints

<a id="case-10-constraints"></a>

- The monolith deploys as one unit; the module must live in the same repository and ship with it, with the package boundary enforced by tooling, not by build magic.
- The mail provider's API has a documented rate ceiling that digests already approach at peak; any change must not multiply calls.
- The module will be consumed by the monolith and, in the future, potentially by a separate worker process; the interface cannot carry in-process-only assumptions (ORM session sharing, transaction enlistment).
- Three retry implementations must converge without changing observable retry behavior for the two highest-volume notification classes, because provider-side throttling behavior is tuned around them.
- Capacity: two engineers, six weeks, alongside feature work.

### 12.4 Options considered

<a id="case-10-options"></a>

Option A, extract to a versioned in-repo package with a narrow async interface and enforce the boundary with a lint rule. Trade-offs: one repo, one deploy, real ownership boundary, and an interface that forbids ORM session sharing by taking plain data in and returning plain results out; costs interface design up front and a call-site migration campaign; the future service extraction then has a defined seam to cut along.

Option B, extract directly to a separately deployed service with a queue between. Trade-offs: maximum isolation and the operational cost the organization already knows from the 2022 episode documented in Case 02's world: two deployables, cross-service debugging, and an on-call rotation the team has not staffed for; the "not take forever" constraint dies first.

Option C, consolidation without packaging: merge the three retry implementations, fix the call sites, but keep everything as files inside the monolith's shared directory. Trade-offs: cheapest and fastest; but ownership stays ambiguous, the boundary is convention rather than enforcement, and the next entanglement is one deadline away (the lint rule in A is what makes the boundary survive contact with urgency).

### 12.5 Decision and why

<a id="case-10-decision"></a>

Decision: Option A, in-repo package with a versioned, async, data-only interface and enforced boundaries, sequenced so the highest-volume notification classes migrate first. Recorded as ADR-034, linked from the package manifest, with the future service extraction recorded as an explicitly deferred option with its preconditions (staffed on-call, queue infrastructure decision) rather than as roadmap decoration (LAW-P-10).

Why: the module boundary mirrors the communication boundary the request itself draws: "everyone's problem and nobody's job" is a Conway's Law observation (LAW-P-01), and the fix is a boundary with an owner, not a bigger shared directory. The async, data-only interface is what keeps the service option alive cheaply (R-PLAN-22: the boundary is defined by the data that crosses it, which is exactly what a queue would carry). Enforcement by lint rule rather than convention answers the second-system risk in reverse: without enforcement, the package decays back into shared code within two quarters. Option C's speed was tempting and the decision record says why it lost: consolidation without enforcement has been tried in this codebase before, in the services directory, and the 23 call sites are its result.

The decision as filed, in the Nygard form defined in `../templates/adr-and-plan-templates.md`:

```text
ADR-034: Notification engine as a versioned in-repo package
Date: 2025-10-21        Status: Accepted        Deciders: Dana, Bea, Ivan

Context
  23 call sites across five domains, three incompatible retry
  implementations, two breakages from payload construction outside the
  builder, no delivery telemetry beyond provider logs. The monolith deploys
  as one unit; a future service extraction must remain possible without a
  rewrite.

Options considered
  1. Versioned in-repo package, async data-only interface, lint-enforced
     boundary (chosen)
  2. Separate service behind a queue now (deferred with preconditions:
     staffed on-call and a queue decision)
  3. Consolidation inside the shared directory without packaging (rejected:
     convention without enforcement is how the 23 call sites happened)

Decision
  One send operation, one status query, plain-data payloads, no ORM or
  transaction types in the signature; provider access only inside the
  package; retry behavior converged with identical observable behavior for
  the two highest-volume classes; interface published as version 1 with a
  changelog.

Consequences
  Positive: one owner, compile-time safety at call sites, delivery
  observable per notification, service seam preserved cheaply.
  Negative: interface design up front and a 23-call-site campaign.
  Neutral: template authoring UI out of scope.

Review: 2026-01-30 three months after v1, owner Dana. Reopen on any
  call-site reappearing outside the package in the quarterly audit, or on
  the service-extraction preconditions being met.
```

### 12.6 Slices and verification

<a id="case-10-slices"></a>

| Slice | Scope | Verification |
| --- | --- | --- |
| 1. Interface design and characterization | Define the package interface (one send operation, one status query, plain-data payloads); write characterization tests around current digest and alert behaviors, including retry timing | Characterization suite green on current code; interface review confirms no ORM or transaction types in the signature; lint boundary config lands and goes red on a synthetic deep import |
| 2. Package the engine | Move sending, retry (converged to one implementation with identical observable behavior for the two high-volume classes), and template resolution into the package; providers behind the package's internal interface | Characterization tests green unchanged; direct provider calls outside the package: grep plus lint both report zero; rate-ceiling rehearsal on staging shows digest call counts within 5 percent of baseline |
| 3. Migrate the top call sites | Convert the eight highest-volume call sites (digests, saved-search matches, message alerts) through the interface | Integration tests per call site assert the same payloads as before, diffed from captured production samples; call-site count outside the package drops from 11 to 3 |
| 4. Delivery telemetry | Emit per-notification events (queued, sent, failed, retried, delivered) into the existing metrics pipeline; build the weekly delivery report | Dashboard shows per-channel success rates for staging traffic and then real traffic within one week; the 2 a.m. debugging runbook updated to point at the dashboard instead of provider logs |
| 5. Migrate the remainder and retire | Convert the remaining call sites; delete the two superseded retry implementations; publish the interface as version 1 with a changelog file | Call-site count zero outside the package; the deleted implementations' tests migrated or retired deliberately; changelog and version documented in the package README |
| 6. Ownership handover | Name the owning team in CODEOWNERS for the package path; on-call runbook entry for notification failures | CODEOWNERS review requests route to the owning team, demonstrated by a synthetic PR; the runbook entry passes a game-day walkthrough |

The walking skeleton is slice 2 plus one call site from slice 3 pulled forward: one real notification, end to end, through the package, before the campaign scales (R-PLAN-31). Slice 1's characterization tests are what make "identical observable retry behavior" checkable instead of asserted (R-PLAN-38).

### 12.7 Risks and cheapest experiments

<a id="case-10-risks"></a>

| Risk | Owner | Cheapest experiment | Timebox |
| --- | --- | --- | --- |
| Retry convergence changes provider-side throttling outcomes | Bea, engineer | Replay one day of real digest traffic against the converged retry in staging; compare success curves to production's | One day |
| The interface leaks ORM types at the first hard call site | Bea | Migrate the messiest call site first in slice 3, deliberately, and record what the interface had to admit | Two days |
| Hidden payload construction outside the builder | Ivan, engineer | Grep every notification-class constructor invocation in the codebase and diff against the interface's factory functions | Half a day |
| Rate ceiling breach during migration when both paths run | Ivan | The slice 2 rehearsal already measures this; extend it to dual-path running for one hour | Included |
| Nobody actually adopts the package and parallel notification code regrows | Dana, EM | The lint boundary plus a quarterly call-site audit script; the slice 5 grep is the first run of that script | Standing |

### 12.8 What was not planned, and why

<a id="case-10-nonplanned"></a>

- Separate service deployment: recorded with preconditions, not scheduled; deploying before the interface has survived six months of consumers is how services get extracted with the wrong seam (LAW-P-11).
- Template authoring UI: a product surface, not an ownership fix; it would couple this plan to design cycles.
- Webhook fan-out redesign: the fan-out contract is consumed externally; changing it belongs to the API planning workflow, not to an ownership refactor.
- Queue infrastructure decision: needed only by the service option; choosing it now is designing for a future the plan explicitly declines to promise.
- Digest scheduling changes: user-visible behavior with its own evidence needs; out of scope.

### 12.9 Review date and retrospective notes

<a id="case-10-review"></a>

Review date: 2026-01-30, three months after the package reaches version 1, owned by Dana. Replan triggers: any call site outside the package reappearing in the quarterly audit, delivery success below the weekly target for two consecutive weeks, or the service-extraction preconditions being met, which converts the deferred option into a real plan. Retrospective note: migrating the messiest call site first was the plan's best trade; it cost two days of interface discomfort and bought the certainty that the interface was real, after which the remaining twenty-two call sites were campaign work rather than design work.

## 13. Case 11 - Multi-tenant isolation plan

<a id="case-11"></a>

Statlake is an embedded-analytics product. Today each customer runs in a single-tenant deployment: their own database, their own app instance, their own container fleet. Fifteen customers, fifteen fleets. The economics and the operational toil no longer work, and one enterprise prospect requires demonstrable tenant isolation before signing. The case covers isolation planning where the isolation requirement is simultaneously technical, commercial, and security-shaped.

### 13.1 The request as received

<a id="case-11-request"></a>

> "Fifteen fleets is unsustainable, and the Acme deal has a security review that wants 'logical tenant isolation' evidence. Move us to shared infrastructure with proper tenant isolation. The security review is in six weeks, so whatever evidence they need has to exist by then. And nothing can break for existing customers."

Context: the app already carries a `tenant_id` on most tables (it was used for routing in the fleet model), but roughly nine tables lack it, including two that join across tenants for a shared feature (template gallery). Backups, restores, and data export all assume per-tenant databases. The security review questionnaire asks specifically about cross-tenant access controls, audit logging of administrative access, and noisy-neighbor protections.

Restatement: "Consolidate fifteen fleets into shared infrastructure with enforced, evidenced tenant isolation, in a sequence where every existing customer keeps working and the Acme evidence exists in six weeks."

### 13.2 Problem statement

<a id="case-11-problem"></a>

| Part | Statement |
| --- | --- |
| User | First, the enterprise security reviewer deciding whether to trust shared infrastructure; second, existing customers whose dashboards must not change behavior; third, the ops engineer carrying fifteen fleets |
| Situation | Statlake must run many customers on shared databases while guaranteeing that no request, query, job, or export can reach another tenant's data |
| Barrier | Isolation today is a deployment artifact (separate databases), not a property of the software; nine tables lack tenant scope, two features join across tenants by design, and operational tooling assumes fleet-shaped infrastructure |
| Outcome | Tenant isolation is enforced at the data layer and verified continuously; the security review passes with evidence generated by the system itself; consolidation cuts fleet cost and toil measurably |

Outcome signals: a continuously running isolation test suite proves cross-tenant access is impossible through every identified surface, and it is green in CI and in production probes; the Acme questionnaire is answered with generated artifacts (config, audit log samples, test results), not prose; fleet count reaches zero within the migration waves, with per-fleet cost tracked before and after.

Scope: the shared database model, row-level security, the nine unscooped tables, the template gallery redesign, operational tooling (backup, restore, export per tenant), and the migration waves. Non-goals: schema-per-tenant (considered and rejected below), customer-facing multi-region residency (a separate priced commitment), and rewriting the analytics query engine.

### 13.3 Constraints

<a id="case-11-constraints"></a>

- The Acme security review is roughly six weeks out; evidence must exist and be demonstrable by then, even if migration completes later.
- No downtime for customer migrations; each fleet moves in a maintenance-free cutover with a rehearsed rollback to its own database.
- Postgres 15 supports row-level security; the application connects as a non-superuser role so RLS actually binds.
- The template gallery feature joins across tenants by design; it needs an explicit isolation decision, not a workaround.
- Restore time targets exist contractually (4 hours); per-tenant restore from a shared database must meet them, which shared-database restores historically do not.

### 13.4 Options considered

<a id="case-11-options"></a>

Option A, shared database with row-level security. Trade-offs: one schema, one migration path, and RLS as a database-enforced backstop beneath application scoping; costs the nine-table scooping work, the gallery redesign, and careful tooling work for per-tenant backup and restore; noisy-neighbor control shifts to resource governance, which must be built.

Option B, schema-per-tenant in one database. Trade-offs: strong logical separation and familiar per-tenant restores; but schema migrations fan out to N schemas, connection pooling against hundreds of schemas is a known operational tax, and the gallery's cross-tenant join gets harder, not easier; the fleet problem partially reappears as a schema problem.

Option C, keep fleets, automate them harder. Trade-offs: zero isolation risk because isolation stays physical; but the economics that motivated the request remain, the Acme evidence would be about fleets rather than logical isolation, which the questionnaire's wording suggests will not satisfy, and the toil curve keeps its current slope.

### 13.5 Decision and why

<a id="case-11-decision"></a>

Decision: Option A, shared database with RLS as the enforcement backstop and application-layer tenant scoping as the first line, with the template gallery rebuilt as a curated global table rather than a cross-tenant join. Recorded as ADR-036, linked from the RLS policy definitions.

Why: RLS converts isolation from a code-review promise into a database-enforced property, which is exactly the form of evidence a security review trusts (R-PLAN-21: the failure mode, a missing WHERE clause, becomes structurally impossible for app connections). The decision is one-way in the direction of consolidation (returning to fleets after shared operation means re-fragmenting data) and the record says so, with the gates that guard the one-way steps (R-PLAN-49). Option B was rejected on operational evidence the team could verify in a day: they stood up 200 schemas in staging and ran the migration tooling, which choked; the cheapest experiment settled the argument (LAW-P-12). The gallery decision is called out because design-intent cross-tenant joins are where isolation plans usually leak: the plan refuses to carry the leak forward.

The decision as filed, in the Nygard form defined in `../templates/adr-and-plan-templates.md`:

```text
ADR-036: Shared database with row-level security; fleets retired in waves
Date: 2025-10-30        Status: Accepted        Deciders: Marcus, Priya, Dana

Context
  Fifteen single-tenant fleets are unsustainable and the Acme security
  review requires evidenced logical tenant isolation in six weeks. Nine
  tables lack tenant scope, the template gallery joins across tenants by
  design, and per-tenant restore has a 4-hour contractual window.

Options considered
  1. Shared database, RLS as the enforcement backstop beneath application
     scoping, gallery rebuilt as a curated global table (chosen)
  2. Schema-per-tenant in one database (rejected after the 200-schema
     staging experiment choked the migration tooling)
  3. Keep fleets and automate them harder (rejected: economics unchanged,
     and the questionnaire's logical-isolation wording goes unanswered)

Decision
  Consolidate in waves with probe-report gates; RLS binds because the app
  connects as non-superuser; the isolation test suite runs in CI and as
  production probes and generates the review evidence as a by-product.

Consequences
  Positive: isolation becomes a database-enforced property; review
  evidence is generated, not written; toil and cost drop per wave.
  Negative: one-way toward consolidation; per-tenant restore tooling is
  the hard operational work.
  Neutral: noisy-neighbor governance starts with existing pool timeouts.

Review: 2026-03-15 after the third wave, owner Marcus, with the Acme
  evidence checkpoint fixed at 2025-11-24 regardless of wave progress.
  Replan on any production isolation-probe failure or restore rehearsal
  exceeding the contract window twice.
```

### 13.6 Slices and verification

<a id="case-11-slices"></a>

| Slice | Scope | Verification |
| --- | --- | --- |
| 1. Isolation threat model and census | Enumerate every surface that touches tenant data (API, jobs, exports, admin tooling, support access, the gallery); mark the nine unscooped tables with owners and plans | The surface list is reviewed against the questionnaire's control list; every surface has a named test that will prove isolation on it |
| 2. Scoop the tables and redesign the gallery | Add `tenant_id` to the nine tables with backfills; rebuild the gallery as a global curated table with tenant-independent rows | Backfill reconciliation per table; the gallery's old cross-tenant query returns zero rows and its replacement is covered by tests; the isolation test suite includes both |
| 3. RLS enforcement | Enable RLS on all tenant tables for the application role; app connections run as non-superuser; policies tested for allow and deny paths | Isolation suite runs against a shared staging database with three synthetic tenants and asserts zero cross-tenant reads or writes through every enumerated surface, including a deliberate missing-WHERE attempt |
| 4. Tooling | Per-tenant backup, restore, and export working against the shared database; admin access audit-logged | Restore rehearsal for the largest tenant completes inside the 4-hour contract window, twice; export output byte-compared against the fleet version for one tenant |
| 5. Pilot wave | Migrate two consenting internal-plus-friendly tenants to shared infrastructure; run both fleets and shared for two weeks with comparison probes | Zero behavior differences in the probe report; rollback rehearsed live once (shared back to fleet); support sees no related tickets |
| 6. Waves and fleet retirement | Migrate remaining tenants in waves of three to five, gated on the probe report; retire fleets | Each wave's probe report clean for seven days before the next wave; fleet count and cost tracked weekly down to zero |

The Acme evidence is generated by slices 3 and 4 as a by-product, which is the plan's central scheduling trick: the review does not get a document written about the system, it gets the system's own proof (R-PLAN-44: the evidence that would refute the plan is exactly what the suite produces on failure).

### 13.7 Risks and cheapest experiments

<a id="case-11-risks"></a>

| Risk | Owner | Cheapest experiment | Timebox |
| --- | --- | --- | --- |
| A surface exists that the census missed (a script, a cron, a read replica consumer) | Marcus, infra | Run the isolation suite's probes against production read traffic for a week before the pilot wave; any cross-tenant row touching the probe alerts | One week |
| RLS performance regression on large tenants | Marcus | Enable RLS on the staging copy of the largest fleet's data and run the standard query benchmark before and after | Two days |
| Per-tenant restore blows the 4-hour window | Priya, ops | Restore rehearsal on slice 4 with the largest tenant's real volume; if over, test the table-partition restore variant | Two days |
| Acme's reviewer wants more than RLS (pen test, SOC evidence) | Dana, security lead | Read the questionnaire's full control list in week one and map each control to a slice or to an explicit "existing process" answer | One day, week one |
| A customer refuses migration | Dana | Pilot-wave consent process doubles as the persuasion script; the contract review happens in week two, not at wave five | One day |

### 13.8 What was not planned, and why

<a id="case-11-nonplanned"></a>

- Data residency by region: a priced compliance commitment with its own architecture (regional clusters); bundling it into consolidation doubles both risks.
- Resource-governance buildout for noisy neighbors: the first pass uses existing pool and statement timeouts plus per-tenant monitoring; a full governance layer waits for evidence that neighbors actually suffer.
- Schema-per-tenant fallback tooling: Option B was measured and rejected; building its tooling "just in case" is the fence that keeps the rejection from standing (LAW-P-10).
- Customer-facing tenancy admin UI: operators need it eventually, but no questionnaire control or migration wave requires it in this plan.
- Renaming `tenant_id` to `org_id`: vocabulary churn with zero isolation value; the security reviewer does not care.

### 13.9 Review date and retrospective notes

<a id="case-11-review"></a>

Review date: 2026-03-15, after the third wave, owned by Marcus, with the Acme evidence checkpoint fixed at 2025-11-24 regardless of wave progress. Replan triggers: any isolation suite failure in production probes, any wave's probe report showing behavior differences, or restore rehearsal exceeding the contract window twice. Retrospective note: the 200-schema staging experiment ended the schema-per-tenant debate in one afternoon and cost almost nothing; plans that carry a live architectural argument should be required to schedule its cheapest experiment before the argument is allowed into a second meeting.

## 14. Case 12 - Offline-first addition

<a id="case-12"></a>

Riglog is an inspection app for heavy equipment: cranes, lifts, and conveyors get walked and checked by inspectors who work where the network is worst, including below-grade machine pits, steel buildings, and rural sites. The app today requires connectivity for every save, and inspectors compensate by drafting reports in their phones' notes app and re-typing them at the truck. The case covers adding offline capability to an existing connected app without pretending the conflict problem is small.

### 14.1 The request as received

<a id="case-12-request"></a>

> "Inspectors keep losing work when they go underground. Make the app work offline. Also they want photos to upload later automatically. Sales says two of our largest prospects will not sign until this exists. Let's make the whole thing offline-first, I keep reading that is the right architecture."

Context: the app is a React Native client against a REST API with server-side validation. Inspections are forms with 40 to 120 fields, photo attachments, and a signature capture. Two inspectors can be assigned to the same inspection in rare cases (a trainer and a trainee). Server data the inspector needs offline includes the asset registry and the checklist templates for their assigned site, which change weekly. The request's phrase "offline-first" names an architecture before a problem is stated, which is exactly the pattern R-PLAN-08 exists to catch.

Restatement: "An inspector must be able to capture a complete inspection, including photos and signature, with no connectivity, and the captured work must reach the server safely whenever connectivity returns, including work captured concurrently by two assigned inspectors."

### 14.2 Problem statement

<a id="case-12-problem"></a>

| Part | Statement |
| --- | --- |
| User | A field inspector with a work order list for the day, moving between assets, carrying gloves and a phone, often with no bars for 20 to 90 minutes at a stretch |
| Situation | They walk an asset, fill its checklist, photograph defects, and sign; the network appears and disappears without warning during this |
| Barrier | Every save requires connectivity, so work in progress is lost on app kill or battery death, photos fail and must be retaken, and the inspector cannot even read the checklist template or asset details underground |
| Outcome | A full inspection can be captured offline and syncs automatically and idempotently when connectivity returns; conflict cases (two writers, template changed mid-flight) resolve by stated rules, not by data loss |

Outcome signals: zero lost inspections in the pilot cohort, measured by comparing captured counts against the dispatch log; sync completion within 5 minutes of connectivity return for 95 percent of inspections; support tickets for "my report disappeared" drop from 14 per month to zero over two months.

Scope: offline capture for inspections, templates, and asset details; the sync engine; photo queueing; conflict rules. Non-goals: offline operation for admin features (user management, report builder), real-time collaboration while offline, and rewriting the backend as an event-sourced system.

### 14.3 Constraints

<a id="case-12-constraints"></a>

- The client is React Native; local storage is SQLite via the existing wrapper; the team has no prior sync-engine experience, which prices honesty into the estimates (LAW-P-14).
- Photo files run 3 to 8 MB; a dead-zone morning can accumulate 60 photos, so the queue must survive app kill, background eviction, and device restart.
- The API is consumed by a web app and by partners; sync endpoints must be additive and idempotent, not a second write model.
- Checklist templates change weekly per site; an inspection captured on template version N must record that version forever.
- The two-prospects deadline is sales pressure, not a contract; the plan dates its own pilot instead of inheriting the quota.

### 14.4 Options considered

<a id="case-12-options"></a>

Option A, full offline-first rewrite with a local-first database (for example, a CRDT-backed store) as the source of truth. Trade-offs: the strongest end state for a product whose future is offline, and the largest rewrite on the board; the server's validation model inverts (client is authority), which reshapes the API, the web app, and the partners' assumptions; the team has no CRDT experience; realistic duration is two quarters of concentrated work with a hard-to-reverse midpoint.

Option B, optimistic offline capture with a durable local queue on the existing REST model. Trade-offs: the app caches the day's working set (templates, assets), captures write to local storage immediately and mark rows dirty, a sync engine drains the queue with idempotency keys, and conflicts resolve by stated per-field rules; costs a real sync engine (the hard part), leaves the server authoritative, and covers the inspectors' actual barrier without reshaping the product.

Option C, background autosave of form state plus connected-required submission. Trade-offs: nearly free and prevents lost drafts; but photos, signatures, and template reads still fail offline, the inspector underground still cannot work, and the two prospects' requirement is not met; it is a patch on the symptom the request literally names ("losing work") while leaving the named outcome untouched.

### 14.5 Decision and why

<a id="case-12-decision"></a>

Decision: Option B, optimistic capture with a durable queue and per-field conflict rules, explicitly not "offline-first architecture"; the plan records Option A as the strategic direction if field evidence shows offline becoming the majority mode, with the preconditions that would trigger that replan. Recorded as ADR-038, linked from the sync engine module.

Why: the problem statement prices the barrier in connectivity gaps of 20 to 90 minutes, and Option B closes exactly that gap without inverting the system's authority model (R-PLAN-20: smallest structure that satisfies the attributes). The word "offline-first" in the request was an architecture label, and the plan's refusal to adopt the label is recorded so it does not get relitigated as preference (R-PLAN-59: new evidence required, and the evidence is named: offline share of inspections above 40 percent for a quarter). Conflict handling is designed before the sync engine because conflicts are the risk, not the plumbing (R-PLAN-48): per-field last-write-wins for measurement fields, server authority for workflow fields (status, approval), and append-only for photos and signatures, with every conflict surfaced to the inspector rather than silently resolved.

The decision as filed, in the Nygard form defined in `../templates/adr-and-plan-templates.md`:

```text
ADR-038: Optimistic offline capture with a durable queue, not offline-first
Date: 2025-11-18        Status: Accepted        Deciders: Milo, Sam, Dana

Context
  Inspectors lose work in 20-to-90-minute connectivity gaps. The client is
  React Native; the server is authoritative today; partners and the web app
  consume the same API; photos run 3 to 8 MB and a morning can queue 60.
  The request's label "offline-first" names an architecture before the
  problem is stated.

Options considered
  1. Optimistic capture, local SQLite queue, idempotent sync, per-field
     conflict rules (chosen)
  2. Full offline-first rewrite with a CRDT-backed local-first store
     (deferred with a named trigger: offline share above 40 percent for a
     quarter)
  3. Background autosave only, submission still connected (rejected: meets
     the literal words "losing work" but not the underground outcome)

Decision
  Capture writes locally first and marks rows dirty; sync drains with
  idempotency keys; conflicts resolve by stated per-field rules with every
  conflict surfaced to the inspector; template version stamped on capture.

Consequences
  Positive: closes the measured gap without inverting the authority model;
  additive endpoints keep partners and the web app safe.
  Negative: a real sync engine must be built and its edge cases enumerated.
  Neutral: the idempotency keys are the seam a future event log would need.

Review: 2026-01-15 one month after pilot close, owner Milo. Replan on any
  lost inspection, sync completion under 90 percent at the 5-minute target,
  or the offline share crossing the named 40 percent trigger.
```

### 14.6 Slices and verification

<a id="case-12-slices"></a>

| Slice | Scope | Verification |
| --- | --- | --- |
| 1. Conflict rules and API design | Write the conflict rule table per field class; design the additive sync endpoints with idempotency keys; get partner and web-team sign-off | Rule table reviewed against 20 real captured-inspection samples replayed through it; endpoint contract tests generated and red before implementation |
| 2. Local capture | Forms write to local SQLite first, marked dirty; app kill, restart, and battery death preserve the draft | Instrumented test kills the app mid-capture on device farm across 30 random moments and asserts zero draft loss; draft list UI shows pending state |
| 3. Day working set | Cache templates and asset details for the assigned site, refreshed when online; template version stamped on each capture | Offline-first launch on a device with airplane mode from the start captures a full inspection against the cached template; version stamp asserted on capture |
| 4. Sync engine | Queue drains with idempotency keys, exponential backoff, and partial success (photos continue while forms land); network return detection | Harness replays a captured 60-photo, 3-inspection offline session and asserts exactly-once server state within the 5-minute target; duplicate submission attempts deduplicated server-side |
| 5. Conflict resolution UI | Implement the rule table's user-facing surfaces: field-level "edited by both" display, photo append, server-authority overrides | Scripted conflict scenarios (two devices, one inspection) produce the rule table's stated outcomes in an end-to-end test; the inspector can always see what happened |
| 6. Pilot | 12 inspectors across 3 sites for 3 weeks, including the two worst-coverage sites | Zero lost inspections against the dispatch log; sync completion telemetry meets the 5-minute target for 95 percent; support ticket category trending to zero |

Slice 1 exists because the conflict rules are the design (R-PLAN-48): every later slice implements them. The walking skeleton is slices 2 and 3: one full capture, offline from launch, preserved across a kill (R-PLAN-31). Photo queueing rides slice 4 because photos and forms share the idempotency machinery.

### 14.7 Risks and cheapest experiments

<a id="case-12-risks"></a>

| Risk | Owner | Cheapest experiment | Timebox |
| --- | --- | --- | --- |
| The sync engine's edge cases (partial photos, interrupted template refresh) are deeper than estimated | Milo, mobile lead | Build slice 4's harness first against a stub server and enumerate the failure taxonomy before writing production sync code | One week |
| SQLite bloat from cached templates and photo staging | Milo | Run the storage budget model on the worst-case site (largest template set, 90-minute gaps, 60 photos) on a low-end device from the device lab | Two days |
| Inspectors do not trust the pending state and re-capture work | Dana, field ops lead | Prototype the pending-state UI and watch three inspectors use it in a parking-garage dead zone for one morning | One day |
| Template changes mid-inspection create rule-table gaps | Sam, backend | Replay 10 real template-change events against the rule table's "captured on version N" guarantee | Half a day |
| Background eviction on old Android clears the photo queue | Sam | Overnight storage test on the two oldest device-lab phones with 40 queued photos and the OS at default battery settings | One night |

### 14.8 What was not planned, and why

<a id="case-12-nonplanned"></a>

- Offline admin features: admin work happens at desks by evidence from the support logs; the working set cache is scoped to the field day, deliberately.
- Real-time offline collaboration: two-writer cases are rare, asynchronous by nature, and handled by the conflict rules; CRDT collaboration is the Option A world and waits for the named evidence.
- Event-sourced backend rewrite: priced, deferred with the same trigger as Option A; the sync engine's idempotency keys are the seam a future event log would need, which is the most the present plan will spend on that future (LAW-P-10).
- Offline report generation (PDF rendering on device): reports are consumed by office staff; rendering on the server keeps the client thin.
- Wi-Fi-direct inspector-to-inspector sync: an engineering fantasy with zero observed demand; the queue plus server convergence covers the real case.

### 14.9 Review date and retrospective notes

<a id="case-12-review"></a>

Review date: 2026-01-15, one month after pilot close, owned by Milo. Replan triggers: any lost inspection in the pilot, sync completion under 90 percent at the 5-minute target, or the offline share of inspections crossing the 40 percent threshold named in the decision record, which converts Option A from deferred to planned. Retrospective note: the request's architecture label ("offline-first") was the plan's most useful obstacle; refusing the label forced the team to price the actual barrier in minutes of connectivity gap, and the priced gap chose the architecture instead of the article they had read.

## 15. Case 13 - i18n readiness plan

<a id="case-13"></a>

Tenderworks is a procurement platform used by public-sector buyers, all in English. Expansion into Quebec and Germany means French and German interfaces within nine months, driven by procurement rules that require public notices in the jurisdiction's language. The case covers readiness planning: the translation itself is someone else's project, but the codebase must be able to receive it without a rewrite hiding inside the translation budget.

### 15.1 The request as received

<a id="case-13-request"></a>

> "We are going live in Quebec and Germany next year, so we will need French and German. The translations get handled by an agency, no rush yet, but can we please stop making that harder? Every release someone concatenates strings or hardcodes a date format and the agency invoices us for the mess. Just get the app ready."

Context: the codebase has roughly 4,100 user-visible strings scattered across templates, components, and backend-generated emails. Dates render with a hardcoded `MM/DD/YYYY` in 14 places; currency is USD-formatted in 31; a bid-tabulation table sorts supplier names with a default collation that mangles accented characters; plural handling is the English two-form pattern hardcoded in 22 components; and 9 email templates build sentences by concatenation, which is untranslatable. The team has no i18n framework wired in.

Restatement: "Make the application capable of receiving translations: every string externalized and context-tagged, every locale-sensitive format routed through one formatting layer, and regressions caught automatically, so the agency translates content rather than engineering chaos."

### 15.2 Problem statement

<a id="case-13-problem"></a>

| Part | Statement |
| --- | --- |
| User | First, the translation agency's localizers, who receive whatever the codebase emits; second, the eventual French- and German-speaking buyer evaluating a tender at their desk |
| Situation | Localizers must produce complete, correct interfaces in two languages, and buyers must read dates, amounts, and sorted lists the way their locale reads them |
| Barrier | Strings are inline, sentences are concatenated, formats are hardcoded in dozens of places, pluralization is English-only, and nothing in CI catches a regression, so every release re-invoices the agency for rework |
| Outcome | A pseudo-locale build renders the entire product with zero hardcoded strings or formats escaping the formatting layer; the agency receives extraction files with context metadata and can translate without asking engineers what a fragment means |

Outcome signals: pseudo-locale CI scan reports zero unexternalized user-visible strings, baseline 4,100, target 0; the localization bug rate in agency feedback per release, baseline 31 items, target under 3; the two formatting audits (dates and currency) report zero direct-format calls outside the formatting layer.

Scope: string externalization, the formatting layer, plural handling, collation-aware sorting, email templates, and the CI gates. Non-goals: producing the actual French and German translations (agency's contract), right-to-left layout support (neither language needs it; the formatting layer will not foreclose it, but no RTL work is scheduled), translating user-generated content, and locale-specific legal copy (owned by legal with the agency).

### 15.3 Constraints

<a id="case-13-constraints"></a>

- The product ships every two weeks; externalization must ride the normal release train, because a long-lived i18n branch would collide with a year of feature work (LAW-P-03: the branch is the team multiplier that never multiplies).
- The backend generates emails and PDF documents with their own string handling; "just the frontend" is not a scope the outcome permits.
- German compound words run 30 to 40 percent longer than English; buttons, labels, and table headers must tolerate expansion without layout breakage, which is a UI constraint the readiness work must verify.
- The agency's tooling consumes JSON extraction files with context comments; the format is negotiable once, not per release.
- One engineer at 50 percent for two quarters, plus frontend capacity for the layout-tolerance fixes.

### 15.4 Options considered

<a id="case-13-options"></a>

Option A, big-bang externalization sprint: freeze features for three weeks, externalize everything, land the framework in one move. Trade-offs: cleanest end state fastest; three weeks of frozen features is a real cost the business has not approved, the merge risk of a 4,100-string diff is enormous, and the sprint's tail always slips because the last 500 strings hide in emails and PDFs.

Option B, incremental per-surface extraction with CI gates that tighten as surfaces complete: wire the framework first, then externalize surface by surface (bid flow, then evaluation, then award, then emails and PDFs), with the pseudo-locale scan reporting per-surface counts that ratchet downward, and each completed surface becoming gate-enforced. Trade-offs: rides the release train, produces progress the agency can start consuming early, and the ratchet prevents regression; total duration is longer, roughly two quarters at 50 percent capacity, and requires discipline to keep the ratchet honest.

Option C, tooling-first: buy or build a runtime extraction scanner, run it, and hand the agency its output while the codebase stays as-is. Trade-offs: fast and cheap; but the scan does not fix concatenation, plural forms, or hardcoded formats, so the agency's invoice problem survives, and the readiness outcome is not met, only measured.

### 15.5 Decision and why

<a id="case-13-decision"></a>

Decision: Option B, incremental extraction with a tightening pseudo-locale ratchet, sequenced by surface importance to the Quebec and Germany launches, with the formatting layer landed first because every surface depends on it. Recorded as ADR-040, linked from the i18n framework's configuration.

Why: the constraint that kills Option A is structural, not preferential: a frozen three weeks against a two-week release train produces the 4,100-string merge diff, and the estimation-uncertainty law says the tail of that diff is exactly the part nobody can estimate (LAW-P-14). Option B makes each surface a verifiable slice with its own gate (R-PLAN-29), which also means the agency can begin on the bid flow before the emails are done, converting the plan's duration from a blocker into a pipeline. The ratchet is the plan's enforcement teeth: a surface that reaches zero unexternalized strings becomes CI-enforced, so progress is monotonic and regressions are caught by machine, not by the agency's next invoice (R-PLAN-39). Option C is recorded as rejected with the reason that measurement without repair does not move the outcome, so the scanner idea does not return every quarter.

The decision as filed, in the Nygard form defined in `../templates/adr-and-plan-templates.md`:

```text
ADR-040: Incremental i18n readiness with a tightening pseudo-locale ratchet
Date: 2025-09-26        Status: Accepted        Deciders: Karl, Ivy, Rhea

Context
  4,100 user-visible strings, concatenated sentences in 9 email templates,
  hardcoded formats in 45 places, English-only pluralization. French and
  German go live in roughly nine months; a translation agency consumes
  JSON extraction files; the product ships every two weeks.

Options considered
  1. Incremental per-surface extraction with CI ratchet and the formatting
     layer landed first (chosen)
  2. Big-bang externalization sprint over a three-week feature freeze
     (rejected: 4,100-string merge diff with an unestimatable tail)
  3. Tooling-first scan without repair (rejected: measurement without
     repair leaves the agency's rework invoice untouched)

Decision
  Wire the framework, land one formatting module, then externalize surface
  by surface in launch-importance order. Each surface that reaches zero
  unexternalized strings becomes gate-enforced, so progress is monotonic.

Consequences
  Positive: rides the release train; the agency starts early; regressions
  caught by machine.
  Negative: total duration is longer and requires ratchet discipline.
  Neutral: RTL support not built; the formatting layer does not foreclose
  it.

Review: 2026-04-01 after the agency's dry-run surface, owner Karl.
  Replan on any surface failing its ratchet for two releases, agency
  questions above the target rate, or the Quebec date moving earlier than
  the pipeline supports.
```

### 15.6 Slices and verification

<a id="case-13-slices"></a>

| Slice | Scope | Verification |
| --- | --- | --- |
| 1. Framework and formatting layer | Wire the i18n framework; build the single date, number, currency, and plural formatting module; route the 45 known hardcoded call sites through it | Grep-based audit reports zero direct date or currency format calls outside the formatting layer, enforced by a lint rule; unit tests cover the French and German locale outputs for each format family |
| 2. Bid flow surface | Externalize every user-visible string in the bid creation and submission flow, with context metadata for localizers | Pseudo-locale scan reports zero unexternalized strings for the surface; a pseudo-locale build of the flow is walked end to end in a browser test; German-length labels verified against the longest real bid-field labels |
| 3. Evaluation and award surfaces | Same treatment for the next two surfaces | Same per-surface verification; the ratchet config now enforces three surfaces in CI |
| 4. Emails and PDFs | Externalize the 9 concatenated email templates by rebuilding them as full-sentence templates with placeholders; same for PDF labels | Rendered email snapshots in English, pseudo-locale, and German-structure test strings; a concatenation lint rule blocks new sentence assembly |
| 5. Sorting and collation | Make supplier-name sorting locale-collation-aware in the tabulation table and any list that sorts user content | Unit tests sort accented German and French names into correct locale order; the tabulation table's test asserts the previous mangling case now sorts correctly |
| 6. Agency handoff and ratchet complete | Export extraction files with context metadata; run a full-product pseudo-locale scan; hand over with a localization README | Agency dry-run: localizers complete one full surface without filing a single "what does this fragment mean" question; full-product scan at zero; all gates green |

The walking skeleton is slice 1 plus the bid flow's first screen: one real surface, externalized, scanned, and pseudo-locale-walked, before the campaign scales. Slice ordering follows launch importance (R-PLAN-30): the bid flow is what Quebec buyers touch first, so it is the first surface, not the easiest one.

### 15.7 Risks and cheapest experiments

<a id="case-13-risks"></a>

| Risk | Owner | Cheapest experiment | Timebox |
| --- | --- | --- | --- |
| German label expansion breaks layouts the team cannot see in English | Ivy, frontend | Slice 2's pseudo-locale uses a 35 percent expansion string set; walk the ten densest screens in the pseudo-locale build and list the overflow defects | Three days |
| Strings hide in places the scan does not reach (canvas labels, generated filenames, aria-labels built at runtime) | Ivy | Run the scanner with an extended detector list on one surface and diff what it finds against the standard scan | One day |
| Context metadata is too thin for localizers (IDs without meaning) | Karl, engineering | Have the agency translate ten sample strings from the metadata alone and score the questions they ask | Two hours |
| The ratchet gets waived under release pressure and silently rots | Karl | The ratchet's config lives in one file with CODEOWNERS set to the i18n engineer; any waiver is a visible PR, not a local toggle | Standing |
| The nine-month Quebec date slips and the readiness work becomes "not urgent" | Rhea, product lead | Tie each surface's completion to the agency's onboarding schedule so the dependency is dated in both plans (R-PLAN-32) | Standing |

### 15.8 What was not planned, and why

<a id="case-13-nonplanned"></a>

- Actual translations: the agency's contract; the plan's job is to make their input clean and their questions rare.
- Right-to-left layout: neither launch language needs it; the formatting layer's API will not foreclose it, but building RTL mirrors now is designing for a market with no evidence (LAW-P-10).
- User-generated-content translation: buyers' tender text stays in its original language by procurement-domain convention; machine translation is a product decision with accuracy stakes, priced and deferred.
- Locale-specific legal copy: owned by legal, translated by the agency under their review flow; the plan ships the mechanism, not the words.
- A translation management platform purchase: the JSON extraction format and the agency's tooling are adequate for two languages; revisit only if a third language or in-house localizers arrive.

### 15.9 Review date and retrospective notes

<a id="case-13-review"></a>

Review date: 2026-04-01, after the agency's dry-run surface, owned by Karl. Replan triggers: any surface failing its ratchet for two consecutive releases, agency questions per surface above the target rate, or the Quebec launch date moving earlier than the pipeline supports, which converts Option A from rejected to reconsidered with the freeze cost priced honestly. Retrospective note: the formatting layer landing first was the plan's highest-leverage sequencing choice; every later surface consumed it immediately, and the lint rule that blocks new hardcoded formats meant the 45 known call sites never regrew, which the team confirmed by checking that the number stayed at zero instead of hoping.

## 16. Case 14 - Deprecation plan: public API v1 sunset

<a id="case-14"></a>

Beaconly sells uptime monitoring. Its public API version 1, shipped in 2019, has 214 known consumer integrations, some commercial products built on it. Version 2 has shipped and carries the features v1 cannot express. The case covers turning something off on purpose: telemetry first, communication as a scheduled deliverable, and extensions granted by evidence rather than by volume of complaints.

### 16.1 The request as received

<a id="case-14-request"></a>

> "v1 is holding us back. Every new feature has to be awkwardly backported or dual-implemented. Announce a sunset date for v1 and turn it off. Legal wants twelve months notice minimum. Support is dreading this. Make it not be a disaster."

Context: v1 traffic is 8.3 percent of API calls, spread across 214 consumer keys, but the distribution is extreme: the top 4 consumers generate 71 percent of v1 calls, and 149 keys made fewer than 100 calls in the last quarter. Three of the top consumers are paying enterprise customers with contracts that name API availability generically. v2 covers v1's functionality except one endpoint whose v2 equivalent changes response shape non-trivially. Support has no list of who uses v1 or what they use it for.

Restatement: "Retire v1 on a date at least twelve months out, with every known consumer migrated or explicitly granted an evidence-based extension, and with the sunset's progress visible enough that the final cutover is an administrative act rather than a gamble."

### 16.2 Problem statement

<a id="case-14-problem"></a>

| Part | Statement |
| --- | --- |
| User | The engineers and operators behind 214 consumer integrations, from a hobby script to a commercial product with its own customers, plus Beaconly's support team who will absorb their questions |
| Situation | They must migrate from a stable, documented, decade-old API to its successor before a fixed date, with their own release cycles, priorities, and customers |
| Barrier | Nobody knows who consumes what; v1's one divergent endpoint requires real porting work; contracts constrain three enterprise consumers; and a blanket date plus silence produces a deadline-week crisis that harms the least-informed consumers hardest |
| Outcome | Every consumer is identified, segmented, contacted on a schedule, and either migrated or explicitly extended with a dated reason; v1 turns off on the announced date with residual traffic near zero and no support crisis |

Outcome signals: v1 traffic share, baseline 8.3 percent, target under 0.5 percent for 30 days before the cutover; every one of the 214 keys classified (migrated, extended, lapsed) with a named owner on Beaconly's side; support contacts per consumer during the sunset period trending down per communication wave, not spiking in the final month.

Scope: telemetry, the deprecation machinery (headers, docs banners, changelog), the communication ladder, migration tooling and guides, the extension policy, and the cutover. Non-goals: v2 feature work (the sunset must not compete with the roadmap), a v1 compatibility shim or translation proxy (considered and rejected below), and renegotiating enterprise contracts beyond the availability clause's plain reading.

### 16.3 Constraints

<a id="case-14-constraints"></a>

- Legal's twelve-month minimum notice sets the floor; the plan dates the cutover at fourteen months to hold the buffer honestly.
- The three enterprise contracts name "API availability" generically; legal's reading is that negotiated written notice satisfies them, and each needs an individually signed acknowledgment.
- The divergent endpoint's v2 response shape change affects consumers' parsing; the migration guide must include a before-and-after mapping, not a changelog line.
- Support must be able to answer "am I affected and what do I do" in one reply; that requires the per-key classification, which requires telemetry first.
- The final cutover must be reversible for a short, named window (48 hours) without un-deprecating anything: a proxy that returns a clear error pointing at the migration guide, not silent success.

### 16.4 Options considered

<a id="case-14-options"></a>

Option A, hard cutoff: announce one date, remind periodically, turn it off. Trade-offs: simplest to operate and fairest in expectation; in practice it converts the distribution's tail into the crisis, because the 149 low-volume keys include exactly the consumers least likely to read changelogs, and the three enterprise contracts make a surprise cutoff a legal event.

Option B, tiered by evidence: segment consumers by traffic and contract status, communicate on a ladder (general announcement, direct email per tier, direct outreach for enterprise and the top talkers), grant dated extensions only where a named business reason exists, and gate the cutover on measured residual traffic. Trade-offs: more moving parts and more coordination; but every stage is verifiable, support can answer per-consumer questions from day one, and the final cutover inherits evidence rather than hope.

Option C, keep v1 indefinitely behind a compatibility layer that translates to v2. Trade-offs: zero consumer pain and zero sunset; the dual-implementation cost that motivated the request becomes permanent, the translation layer accumulates its own behavior contracts (LAW-P-04), and the roadmap's backpressure never relieves.

### 16.5 Decision and why

<a id="case-14-decision"></a>

Decision: Option B, tiered by evidence, with the 48-hour reversible cutover window and the extension policy written before the first announcement. Recorded as ADR-042, linked from the API documentation's deprecation page.

Why: a sunset is a migration plan wearing a removal costume, and migration planning is consumer-by-consumer or it is fiction (R-PLAN-45: every consumer gets a named Beaconly owner, which is the deprecation equivalent of a risk owner). The tiering exists because the traffic distribution is extreme and the tiers are where the work actually concentrates; the ladder's stages are slices with verification, not calendar entries. Option C is recorded as rejected with its mechanism named (permanent dual-implementation cost plus accumulated translation contracts), so the inevitable "just keep a shim" proposal in month nine has a written answer (R-PLAN-59). The extension policy is decided before announcements because ad-hoc extensions granted under complaint volume are Goodhart's Law in procurement form (LAW-P-05): complaints become the allocation mechanism, and loudness, not evidence, wins.

The decision as filed, in the Nygard form defined in `../templates/adr-and-plan-templates.md`:

```text
ADR-042: v1 sunset tiered by evidence; no compatibility proxy
Date: 2026-03-15        Status: Accepted        Deciders: Vera, Nia

Context
  v1 serves 8.3 percent of API calls across 214 keys; the top 4 keys are
  71 percent of traffic; three enterprises have contracts naming API
  availability generically; one endpoint's v2 equivalent changes response
  shape; support has no per-consumer picture. Legal's notice floor is
  twelve months; the plan dates cutover at fourteen.

Options considered
  1. Tiered by evidence with a communication ladder, an extension policy
     written before announcements, and a gated cutover (chosen)
  2. Hard cutoff with periodic reminders (rejected: the tail surfaces in
     the deadline week and the contracts make surprise a legal event)
  3. Compatibility proxy translating v1 to v2 indefinitely (rejected: the
     dual-implementation cost becomes permanent and the shim accumulates
     its own behavior contracts)

Decision
  Telemetry first, then Sunset and Deprecation headers from day one, four
  communication waves with per-consumer numbers attached, office hours and
  a conformance checker, extensions only with named reasons and hard
  dates, and a 48-hour reversible 410 window before route removal.

Consequences
  Positive: every consumer classified and owned; the cutover is an
  administrative act backed by measured residual traffic.
  Negative: more coordination than a single announcement; the register and
  classification table must stay current.
  Neutral: v2 roadmap continues except around the divergent endpoint.

Review: quarterly (2026-08-15, 2026-11-15, 2027-02-15) and a cutover gate
  on 2027-05-01, owner Vera. Replan if traffic does not track down between
  waves, acknowledgments breach SLA, or the extension register exceeds ten
  entries.
```

### 16.6 Slices and verification

<a id="case-14-slices"></a>

| Slice | Scope | Verification |
| --- | --- | --- |
| 1. Telemetry and classification | Per-key v1 usage telemetry: call counts, endpoints used, user agents, error rates; classify all 214 keys into tiers (enterprise-contracted, high-volume, long-tail, lapsed) | The classification table covers 100 percent of active keys with counts reconciling to total v1 traffic; lapsed keys (zero calls for 90 days) listed separately with their own track |
| 2. Deprecation machinery | `Sunset` and `Deprecation` response headers on every v1 response carrying the cutover date; documentation banner; changelog post; migration guide including the divergent endpoint's before-and-after mapping | Header presence asserted by an API contract test; the guide's mapping is verified by porting one real consumer's code sample and running it against v2 in a sandbox |
| 3. Communication wave one | General announcement to all keys, direct emails to high-volume and enterprise tiers with their own usage numbers attached, signed acknowledgments requested from the three enterprises | Email delivery and open tracking logged; all three signed acknowledgments returned within 30 days or escalated to account owners by name |
| 4. Migration support | Office hours, a migration channel, per-tier guides, and a self-serve conformance checker that validates a consumer's v2 calls | The conformance checker catches the three most common porting errors in a test suite; office-hours attendance and channel questions logged weekly against the traffic trend |
| 5. Evidence-based extensions | Grant dated extensions only where a named reason exists (contract terms, procurement freeze windows), each recorded with an owner and a hard date | The extension register lists every granted extension with its reason and expiry; extensions without a named reason are rejected by policy, and the register proves it |
| 6. Cutover and window | On the announced date: v1 responses become 410 with the migration guide link and Sunset-elapsed headers for 48 hours, then the routes are removed | Traffic dashboards show residual v1 share under 0.5 percent for the 30 days prior; the 410 window's logs reviewed for any consumer that surfaced only at the end; routes removed and the removal is release-noted |

The extension register and the classification table are the plan's living artifacts (R-PLAN-52): the sunset review reads them, not memory. Slice 2's headers start the countdown mechanically, because a date in a changelog is advice and a date in a response header is a fact every consumer's monitoring will eventually surface.

### 16.7 Risks and cheapest experiments

<a id="case-14-risks"></a>

| Risk | Owner | Cheapest experiment | Timebox |
| --- | --- | --- | --- |
| Unknown consumers exist beyond the 214 keys (keys shared across teams, undocumented wrappers) | Vera, API lead | Email key owners asking "who else builds on this key" in wave one; compare the answers against the telemetry's user-agent diversity | Two weeks, inside slice 3 |
| The divergent endpoint's migration is harder for consumers than the guide assumes | Vera | Port two real consumer samples (one high-volume, one long-tail) before publishing the guide's mapping | Three days |
| Enterprise acknowledgments stall in procurement | Nia, account lead | Named escalation path with a 30-day SLA agreed by sales leadership before wave one sends | Already agreed in slice 1 planning |
| The long tail ignores everything until the final month | Vera | Wave one includes the low-volume tier with their own tiny usage numbers attached; response rates from that tier measure the ladder's reach early | Measured continuously from slice 3 |
| The 410 window surfaces consumers nobody knew about | Nia | The 48-hour window's runbook names the on-call, the per-consumer template, and the decision rule for a one-time 7-day extension on request | One runbook page, rehearsed |

### 16.8 What was not planned, and why

<a id="case-14-nonplanned"></a>

- A compatibility proxy: rejected in the decision record; every month it lives, consumers stop migrating, and its removal becomes a second sunset (LAW-P-04 applied to the shim itself).
- v2 feature work during the sunset: the roadmap pauses v2 additions for the divergent endpoint's neighborhood only, where consumer porting needs stability; everything else proceeds, because a sunset that freezes the roadmap makes v2 the thing that "isn't ready".
- Renegotiating the three enterprise contracts' availability clauses: legal's plain reading stands; if a signature stalls past 30 days, the account owner's escalation path handles it as a relationship matter, not a sunset-design matter.
- Migrating consumers' code for them: office hours, guides, and a conformance checker are the offered help; writing consumer integrations creates liability and dependency the support team cannot carry.
- Post-cutover v1 archaeology: after the 48-hour window, the routes are removed; the logs are archived per retention policy, and no resurrection path is documented, because an undocumented resurrection path is a second sunset waiting to be discovered.

### 16.9 Review date and retrospective notes

<a id="case-14-review"></a>

Review date: quarterly from announcement until cutover (2026-08-15, 2026-11-15, 2027-02-15, and the cutover gate on 2027-05-01), owned by Vera, with the final gate review deciding cutover go or one documented, policy-compliant slip. Replan triggers: v1 traffic share not tracking down between waves, acknowledgment SLA breaches, or the extension register exceeding ten entries, which would signal the tiers or the policy were drawn wrong and reopen the decision record. Retrospective note: telemetry before announcements was the plan's load-bearing sequence; the first wave's emails carried each consumer's own numbers, and support reported that replies opened with "you know exactly what we run", which converted a compliance notification into a conversation, and the conversation is where the three stalled migrations got unstuck.

## 17. Index by situation

<a id="index-by-situation"></a>

The table below is the fast path from a raw request to the closest case. Match on the shape of the request, not its words: "add search", "add filtering", and "add tags" are all Case 01 until evidence says otherwise, and "clean up the services", "tidy the modules", and "pay down tech debt" are all Case 02.

| The request sounds like | The trap it usually hides | Closest case | Workflow |
| --- | --- | --- | --- |
| "Add [feature noun]" with no user or barrier named | Building the noun instead of solving the problem | Case 01 | WF-P-01 |
| "Clean up" or "refactor" with no measurable outcome | Renaming and reshuffling without moving coupling | Case 02 | WF-P-03 |
| "Move this data" with zero downtime demanded | A big-bang step that cannot be rehearsed or rolled back | Case 03 | WF-P-04 |
| "Add an endpoint" that other systems will depend on | Choosing a contract as if it were two-way when it is one-way | Case 04 | WF-P-06 |
| "Integrate with [vendor]" on a date | Inheriting the vendor's vocabulary and failure modes into the domain | Case 05 | WF-P-05 |
| "It is slow, fix it" | Optimizing without a measured baseline or an attribution table | Case 06 | WF-P-01, WF-P-09 |
| "Meet [standard] by [date]" with an external auditor | Fixing everything and missing the contractual scope | Case 07 | WF-P-01 |
| "Ship it behind a flag" with a marketing date | A percentage knob with no gates, kill criteria, or cleanup | Case 08 | WF-P-08 |
| "Change the status field" (or any model change) | Designing the target state without census-ing the production values | Case 09 | WF-P-04 |
| "Extract X from the monolith" | Extracting with a seam that a real consumer immediately disproves | Case 10 | WF-P-07, WF-P-03 |
| "Prove tenant isolation" for a deal or a review | Isolation as a code-review promise instead of an enforced property | Case 11 | WF-P-07 |
| "Make it work offline" | Adopting an architecture label before pricing the connectivity gap | Case 12 | WF-P-09 |
| "Get ready for translations" | Measuring the mess (a scanner) without repairing it | Case 13 | WF-P-01 |
| "Turn off the old thing" | One date plus silence, with the tail surfacing in the final week | Case 14 | WF-P-04 |

Two cross-case observations for the planner in a hurry. First, in eleven of the fourteen cases, the decisive early act was inspection of something concrete: 22 tickets coded, 47 status values censused, 41 templates re-audited, 214 keys classified. The problem statement's quality tracked the inspection's concreteness almost exactly, which is R-PLAN-09 and R-PLAN-16 operating as designed. Second, in ten of the fourteen, the chosen option was the smallest one that satisfied a measured outcome, and the decision record survived because the larger option was recorded with its price and its reopening conditions rather than deleted, which is how a team keeps from relitigating the same debate every quarter (LAW-P-15, R-PLAN-58).

## 18. Patterns across the fourteen cases

<a id="patterns-across-cases"></a>

The cases repeat a small number of moves. Naming them here keeps each case shorter and gives a reviewer a checklist for any new plan written in this library's style. Each pattern names the cases that demonstrate it most clearly.

| Pattern | What it looks like in practice | clearest examples |
| --- | --- | --- |
| Count before designing | Censusing the real data (22 tickets, 47 status values, 214 keys, 41 templates) before options are drawn | 01, 09, 14, 07 |
| Price the label | When the request names an architecture ("offline-first", "microservices"), refuse the label until the priced barrier chooses it | 12, 02, 01 |
| Reversible by default | Choose the option that keeps the second-best option alive behind a seam, and record the seam | 01, 05, 10, 12 |
| Gates on one-way steps | Write the gate criteria into the runbook before the irreversible step, and rehearse the rollback | 03, 11, 08, 14 |
| Compatibility as a dated window | Accept old inputs for a stated window with an echo or mapping seam, then close the window on evidence | 09, 04, 03 |
| Enforcement over convention | A lint rule, a check constraint, a CI gate, or an RLS policy holds the line that reviews cannot | 02, 09, 11, 13 |
| Verification that generates evidence | The system produces the artifact a third party will ask for (audit report, conformance checker, isolation suite) | 11, 14, 07 |
| The cheapest experiment settles the argument | One afternoon of measurement ends a recurring architectural debate | 11, 01, 06 |
| Named owners, not teams | Every risk, gate, extension, and review names a person | all fourteen |
| A plan that can cancel itself | Slices and stages that become unnecessary on evidence return their budget rather than spending it | 06, 01, 08 |

Three of these deserve a paragraph each, because they are the ones teams skip under pressure. Count before designing is skipped because counting feels like delay; every case that counted found something the request did not mention, from a legacy JSON key still being read to a partner writing status values the official list never contained. The skip's price is always paid later, with interest, as a discovered constraint in the middle of delivery. Gates on one-way steps are skipped because gates feel like bureaucracy; in Case 03 the gate was one week of zero direct writes plus a rehearsed rollback, and rehearsing the rollback was what surfaced the sync-queue detail that would otherwise have failed silently during the real cutover. And a plan that can cancel itself is skipped because plans are written by people who want the work to happen; Case 06's slice 4 existed only for panels slice 3 left above target, and had slice 3 reached the target, the summarizer work was explicitly cancelled rather than quietly built anyway.

## 19. Adapting a case to your context

<a id="adapting-a-case"></a>

Adaptation is a method, not a copy. When a case resembles your situation, run this sequence: read the case end to end; list which of its constraints you share and which you lack; and re-derive the decision from your constraint list rather than importing theirs. If your list differs in one consequential constraint, expect the decision to differ, and write one sentence naming which constraint produced the difference. That sentence is the part of your plan a reviewer will thank you for.

The adaptation checklist, applied once per adapted case:

- [ ] The request restatement is yours, in your words, with your unknowns listed.
- [ ] The problem statement names your user, your situation, your barrier, and your outcome, in numbers where the case used numbers.
- [ ] Baselines measured where the case measured them; where you cannot measure, say so and name the proxy.
- [ ] Constraints listed honestly, including political and calendar constraints.
- [ ] At least two options with trade-offs, including the smallest sufficient one; the case's options are evidence of a method, not a menu.
- [ ] The decision classified one-way or two-way, with the record filed and linked from the code it governs.
- [ ] Slices cut vertically, sized at one to two days, each with a verification you can run or schedule this week.
- [ ] Risks carry named owners and experiments cheaper than the failures they prevent.
- [ ] Non-goals written with reasons, so deferred items cannot be re-imported silently.
- [ ] A review date with an owner and named replan triggers.

A worked micro-example of the method: suppose your request is "add search" but your product is a documentation site with 12,000 static pages rather than an invoicing app with 1.9 million dynamic rows. Case 01's problem statement shape transfers directly; its constraints do not (no per-customer boundary, no PDF extraction, but a static-site build pipeline you must index); its decision therefore likely inverts toward build-time indexing in the static generator rather than runtime Postgres indexes, because the constraint list, not the case, decides. The slices keep their vertical shape and their per-slice verification; the risks table changes (extraction risk becomes build-time cost risk); and the review date is set against your release cadence. Nothing was copied except the discipline.
