# Risk Register Cases

<a id="risk-register-cases"></a>

This volume contains fourteen filled risk registers, one per recurring project type, each filled to the last cell with concrete fictional content: likelihood and impact scores on anchored scales, observable leading indicators, the cheapest experiment that could retire each risk, a named owner, and a decision date. It exists because the skill's other volumes state the obligations but stop short of the artifact. R-PLAN-45 in `../rules/planning-rule-catalog.md` says every risk needs a named owner; R-PLAN-46 says every material risk pairs with the cheapest experiment; R-PLAN-47 says uncertainty resolution is timeboxed; R-PLAN-51 says replan triggers are defined before delivery. The blank form for all of this is TPL-06 in `../templates/adr-and-plan-templates.md`, and the pre-mortem that seeds it is TPL-08. What no volume shows is a register that has actually been filled well, for the project type you are standing in front of, on a day when the meeting is tomorrow.

The division of labor with the neighboring case volume is worth stating precisely, because both files contain fictional projects and the overlap is deliberate but bounded. `planning-case-library.md` walks the full planning path - request, problem statement, constraints, options, slices, verification - for fourteen situations, and its registers appear as one section inside a larger walk. This file goes the other direction: it takes the register itself, the artifact most often filled badly under pressure, and fills it completely for the same fourteen-ish project shapes, adding seven project types the case library does not cover (the AI feature, the mobile launch, the security feature, the team scaling event, the compliance change, the multi-region rollout, the open-source release). If your situation matches a case-library case and you want the full method, go there. If what you need is the register - because delivery has started and the plan must show its risks, because an audit wants the artifact, or because a pre-mortem meeting just ended and something has to be written down tonight - this file is the reference.

Every register here is fictional but written to be realistic: the companies have runway pressures, the owners have calendars, the dates are real calendar dates, and several risks are deliberately left in "accepted" states with the acceptance recorded, because a register in which everything is mitigated is a register nobody believes. Read one case end to end before filling your own; the cases share a discipline, not answers, and copying another project's risks produces the generic register that TPL-06's anti-template section already warns about. Section 17 indexes the cases by situation for one-step lookup.

Companion files:

- `../collestro-plan.md` - the skill this volume belongs to.
- `../templates/adr-and-plan-templates.md` - TPL-06 is the blank form; TPL-08 and TPL-10 seed it.
- `../rules/planning-rule-catalog.md` - Group F rules this file operationalizes.
- `../laws/planning-laws.md` - LAW-P-12 prices every experiment; LAW-P-11 shapes the decision dates.
- `../workflows/planning-workflows.md` - WF-P-09 schedules the riskiest slices first.
- `../references/estimation-and-uncertainty.md` - the uncertainty register pairs with this one.
- `../references/architecture-patterns-catalog.md` - the structural risks cite its pattern sections.

## Table of contents

<a id="toc"></a>

- [1. How to use this file](#how-to-use)
- [2. What every register in this file shares](#register-anatomy)
- [3. Case 01 - Greenfield startup MVP](#case-01-greenfield)
- [4. Case 02 - Enterprise integration](#case-02-enterprise-integration)
- [5. Case 03 - Data migration](#case-03-data-migration)
- [6. Case 04 - Third-party API dependency](#case-04-third-party-api)
- [7. Case 05 - AI feature](#case-05-ai-feature)
- [8. Case 06 - Mobile app launch](#case-06-mobile-launch)
- [9. Case 07 - Security-sensitive feature](#case-07-security-feature)
- [10. Case 08 - Team scaling event](#case-08-team-scaling)
- [11. Case 09 - Legacy modernization](#case-09-legacy-modernization)
- [12. Case 10 - Compliance-driven change](#case-10-compliance-change)
- [13. Case 11 - Performance-critical feature](#case-11-performance-critical)
- [14. Case 12 - Multi-region rollout](#case-12-multi-region)
- [15. Case 13 - Deprecation](#case-13-deprecation)
- [16. Case 14 - Open-source release](#case-14-open-source)
- [17. Index by situation and closing](#index-by-situation)
- [18. Register maintenance and retirement](#register-maintenance-and-retirement)
- [19. Risk register anti-patterns](#risk-register-anti-patterns)

## 1. How to use this file

<a id="how-to-use"></a>

Find the case whose project type matches yours, read its context paragraph to check the match is real rather than cosmetic, and then read the register table before anything else. The table is the artifact; the deep dives and cadence notes exist to show what a filled table's best rows look like when they are taken seriously. When your project spans two case types - a data migration inside a compliance-driven change is the common overlap - start both registers, then merge: keep the union of risks, resolve duplicated rows by keeping the row with the sharper indicator, and record which case each row came from so the provenance survives review.

| If your project is ... | Read | Then pair with |
| --- | --- | --- |
| A startup building its first product | Case 01 | WF-P-02 in `../workflows/planning-workflows.md` |
| Wiring your product into a customer's enterprise stack | Case 02 | Case 05 of `planning-case-library.md` (integration path) |
| Moving data between stores, shapes, or systems | Case 03 | TPL-09 migration plan; Case 03 of `planning-case-library.md` |
| Depending on an API another company runs | Case 04 | Pattern 06 for the port seam in `../references/architecture-patterns-catalog.md` |
| Shipping anything model- or LLM-driven | Case 05 | WF-P-09 (planning under uncertainty) |
| Launching or relaunching a mobile app | Case 06 | The store-review calendar before the plan |
| Touching auth, payments, PII, or tenancy boundaries | Case 07 | Checklist RK at Gate 2 in `../checklists/planning-gate-checklists.md` |
| Growing the team by half or more | Case 08 | LAW-P-03 (Brooks's Law) in `../laws/planning-laws.md` |
| Replacing or wrapping an aging system | Case 09 | Case 10 of `planning-case-library.md` (extraction path) |
| Building because a regulator or auditor requires it | Case 10 | R-PLAN-49 (gates on irreversible steps) |
| Shipping a feature whose value is a latency or throughput number | Case 11 | R-PLAN-40 (measure the baseline first) |
| Opening a new region for an existing product | Case 12 | Pattern 09-11 tenancy sections in the patterns catalog |
| Turning an old API or product off | Case 13 | Case 14 of `planning-case-library.md` (deprecation path) |
| Publishing an internal library or service publicly | Case 14 | TPL-01 for the licensing and support decisions |

Three reading rules hold across all fourteen cases. First, the scores are calibrated to section 2's anchored scales, not to vibes; when you copy a row's shape, re-score it against your own project, because a likelihood of 3 means "about even" and copying the number without the reasoning is how registers drift into fiction-without-fiction's-honesty. Second, every "cheapest experiment" cell answers a question, not an action: "run a load test" is not an experiment, "put 2x projected peak through staging and record whether p99 holds under 400 ms" is, because it states what would be learned and what would count as an answer. Third, the decision dates are commitments to decide, not deadlines to finish: a row whose date passes without a decision made has failed its own register, and section 2 explains what that failure means mechanically.

## 2. What every register in this file shares

<a id="register-anatomy"></a>

Every register in this file uses the same columns and the same scales, so that a reader can move between cases without relearning the format and a reviewer can grade any row against the same standard. The columns are TPL-06's, filled:

| Column | What it holds | The rule it serves |
| --- | --- | --- |
| ID | A stable row identifier (R1, R2, ...) used in deep dives and reviews | R-PLAN-52 (keep the register visible) |
| Risk | One sentence: the event and its consequence, stated plainly | R-PLAN-44 (state refuting evidence) |
| L | Likelihood, 1-5 over the project horizon | The scoring scale below |
| I | Impact, 1-5 on the anchored scale below | The scoring scale below |
| Indicator | The observable leading signal that the risk is materializing | R-PLAN-51 (replan triggers) |
| Cheapest experiment | The least costly way to learn whether the risk is real and how big | R-PLAN-46; LAW-P-12 |
| Owner | One named person, by name, who is accountable | R-PLAN-45 |
| Decision date | The date by which the owner decides: proceed, mitigate, or accept | R-PLAN-47 (timebox uncertainty) |

The two scales are anchored, because a 1-to-5 scale without anchors measures the optimism of the person scoring it. Likelihood is scored over the project's horizon (the delivery window of the plan the register belongs to): 1 means under ten percent, 2 means roughly a quarter, 3 means about even odds, 4 means roughly three in four, 5 means it happens barring deliberate intervention. Impact is scored on consequence: 1 means cosmetic or fully recoverable in minutes; 2 means minor rework inside the slice; 3 means a milestone slips or a sprint is absorbed; 4 means launch at risk, a customer contract at risk, or real harm to users; 5 means existential - the product, the company, or a legal standing is at stake. Rows score L and I independently; the register's priority order is read from I first and L second, because a cheap-to-happen catastrophe outranks a likely nuisance, and every deep dive in this file justifies its top-three pick from those two numbers plus the cost of learning more.

Three obligations make a row honest, and they are the ones reviewers check first. The indicator must be observable and leading - it must be checkable before the consequence lands, by someone other than the risk's owner, with a named place it is watched (a dashboard, a weekly number, a calendar). The experiment must be the cheapest one that could change the decision, per LAW-P-12: if a two-hour fake-adapter spike answers whether a vendor's sandbox matches production, the two-week integration spike is not "more rigorous," it is eleven and a half days of unpriced waste. And the decision date must be a date on which somebody decides - proceed, mitigate, accept - because R-PLAN-47 timeboxes uncertainty resolution and a register without dates is a collection of worries, not a management tool.

The four register anti-patterns, named because all fourteen cases below avoid them and reviewers should be able to name them too. "Monitor" is not an experiment; watching is what the indicator column already does, and an experiment that only watches changes no decision. A team or a role is not an owner; R-PLAN-45 says a person, and "the platform team" is how a risk ends up owned by a calendar. A risk restated as its mitigation ("we might fail to use retries") is a plan fragment, not a risk; the row states the event and its consequence. And a register that only grows is a diary; rows retire on their decision dates - as decided, mitigated, or accepted - and the cadence section of each case shows what retirement looks like in practice, because a stale row is a louder alarm than a missing one.

## 3. Case 01 - Greenfield startup MVP

<a id="case-01-greenfield"></a>

### 3.1 Context

<a id="c01-context"></a>

Bramblecart is a three-person founding team (Dara, CEO and product; Marcus, engineering; Yuki, engineering) building a marketplace MVP connecting small plant nurseries with local buyers. Funding: a pre-seed round with eleven months of runway at current burn. The plan promises a first paying customer within four months and twenty active sellers by month six. The technology plan is deliberately boring: a modular monolith (see `../references/architecture-patterns-catalog.md`, section 3) on a managed platform, one PostgreSQL database, payments through a hosted provider. The team's ranked attributes are time to first value, correctness of the checkout-and-payout flow, and modifiability, in that order.

The register below was filled after a two-hour pre-mortem (TPL-08) in which the founders answered one question: it is six months from now and the company has failed to reach its twenty-seller milestone - why? The eleven risks are the surviving causes, ordered by the register's priority reading (impact first, likelihood second). The context's deadline structure matters: runway converts every calendar date into a funding event, which is why several decision dates align with investor updates rather than sprint boundaries, and why the owners are founders rather than committees.

### 3.2 The register

<a id="c01-register"></a>

| ID | Risk | L | I | Indicator | Cheapest experiment | Owner | Decision date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | The marketplace solves a problem nurseries will not pay for: sellers sign up but never list inventory | 3 | 5 | Sellers with zero listings after 7 days | Interview 10 signups who stalled; watch listing-rate per signup cohort for 2 weeks | Dara | 2026-02-13 |
| R2 | The checkout-and-payout slice takes 3x the estimate, burning the 4-month runway buffer | 4 | 3 | Week 3 sprint: fewer than 60% of committed slices done | Timebox a 2-day walking-skeleton spike of checkout plus payout before committing dates | Marcus | 2026-01-16 |
| R3 | Structure creep: a week lost arguing for microservices or a custom queue before the first customer exists | 3 | 4 | Any architecture discussion longer than 30 minutes in week 1-4 | Apply the patterns catalog decision tree (section 17) in one 1-hour session; record the verdict | Yuki | 2026-01-09 |
| R4 | One founder becomes unavailable for 2+ weeks, and the two-person bus factor surfaces | 2 | 4 | Any onboarding question only one person can answer | Pair on the checkout slice for one full week; both can deploy alone by its end | Marcus | 2026-01-30 |
| R5 | Data-model churn breaks early sellers' listings and trust before the schema settles | 4 | 3 | Second schema migration in the same week touching listings | Write the listing invariant list first; run expand-and-contract migrations from slice one | Yuki | 2026-01-23 |
| R6 | A data-protection or marketplace-regulation requirement appears mid-build and forces rework | 2 | 4 | No answer within 5 days to the "what data can we store" email to counsel | One-hour call with a startup-savvy lawyer; pay for the one-page memo | Dara | 2026-01-23 |
| R7 | Hosting plus payment fees at a growth spike exceed the modeled burn and trigger a funding conversation early | 3 | 3 | Monthly infra cost above 60% of model at any point | Model cost at 10x current traffic in one spreadsheet hour; alert threshold set | Marcus | 2026-03-06 |
| R8 | A basic security omission (no backups tested, secrets in the repo, no HTTPS default) becomes an incident | 3 | 4 | The security-basics checklist has any unchecked item at launch review | One 4-hour Friday: restore a backup, rotate secrets, run the checklist end to end | Yuki | 2026-02-06 |
| R9 | The demo works and the product does not: verification is screenshots, not repeatable checks | 4 | 3 | Any slice marked done with no rerunnable verification command | Require one rerunnable command per slice from the first slice (R-PLAN-43); count violations weekly | Marcus | 2026-01-16 |
| R10 | Twenty sellers signed but activity stalls: postings happen, transactions do not | 3 | 4 | Weekly completed-transaction count flat for 2 consecutive weeks | Offer 10 sellers a concierge first-sale session; measure conversion versus control | Dara | 2026-03-13 |

Register notes. R1 and R10 are the same risk at different phases - acquisition converts to activation - and both stay because their indicators and experiments differ enough that merging them would blur both. R3's experiment is deliberately organizational rather than technical: the pattern catalog's decision tree exists precisely so that a three-person team can settle the structure question in an hour with evidence instead of a week with opinions. R9 encodes the skill's own rule (R-PLAN-43) as a risk, which is legitimate: a rule the team might skip under pressure is a risk with a name.

### 3.3 Top-three deep dives

<a id="c01-deep-dive-1"></a>

R1 - sellers will not pay. This row tops the register because it is the only one whose consequence is existential: a marketplace whose supply side never lists has no product regardless of engineering quality, and its impact of 5 reflects that. The mechanism is the classic two-sided cold start: the team can sign sellers with onboarding effort, but listing inventory costs the seller real work, and nothing in the current plan tests whether that work happens. The experiment - ten structured interviews with stalled signups plus two weeks of cohort listing-rates - costs roughly Dara's two days and zero code, and it answers the question "is this a product problem or a funnel problem" before any engineering is spent on either. The decision it buys: if fewer than one in five signups lists within a week, the onboarding flow and the value proposition get rebuilt before the checkout slice is polished; if listing rates are healthy, R1 retires as decided and R10 becomes the live edge of the same concern. The indicator - zero-listing signups at seven days - is watched on the analytics dashboard every Monday by Dara, and the kill criterion is written: two consecutive weeks under one in five triggers the rebuild, not a debate about whether to rebuild.

<a id="c01-deep-dive-2"></a>

R2 - the checkout slice triples. This row is the planning fallacy (LAW-P-06) wearing the project's most technically exposed flow. Payments and payouts involve a hosted provider's sandbox quirks, webhook timing, and the difference between "money moved" and "money moved correctly and reversibly" - and the team's four-month runway buffer absorbs exactly one such surprise, not three. The mechanism is that the slice looks like normal CRUD until the payout reconciliation appears, which is usually week three, after dates are committed. The experiment is the cheapest one that could change the dates: a two-day timeboxed walking-skeleton spike of checkout plus payout, built against the sandbox, whose only deliverable is a real range estimate for the full slice (per R-PLAN-50) rather than working code. The decision it buys: Marcus re-commits the four-month plan on the spike's range or renegotiates scope with Dara the same week, instead of discovering the overrun at the investor update. The indicator is sprint completion percentage, watched at each Friday review; two sprints under 60% triggers the replan trigger R-PLAN-51 armed for exactly this, and the decision date exists so that the spike cannot silently become the implementation.

<a id="c01-deep-dive-3"></a>

R3 - structure creep before first revenue. The reason this ranks above R8 (which has the same impact) is its likelihood in exactly this team shape: three technical founders, greenfield freedom, and a conference talk about microservices fresh in memory - the second-system effect (LAW-P-09) operates most strongly precisely where no structure is yet load-bearing. The mechanism is calendar, not architecture: every structure debate in month one competes directly with the first paying customer, and a week lost here is five percent of runway. The experiment is the patterns catalog's decision tree run in one hour against the plan's ranked attributes, with the verdict recorded as a one-page decision record (R-PLAN-53, R-PLAN-60); its cost is the hour and its answer is the smallest sufficient structure, which for this team is the modular monolith the plan already names. The decision it buys is a standing rule rather than a one-time choice: new structure proposals require a forcing function with evidence, per the catalog's fashion tests, and the decision date closes the topic unless new evidence arrives - which R-PLAN-59 then protects from relitigation. Yuki watches the indicator - any architecture discussion over thirty minutes in the first month - and treats the second occurrence as the rule failing, not as a meeting to schedule.

### 3.4 Register review cadence

<a id="c01-cadence"></a>

The register is reviewed weekly, thirty minutes at the Friday review, in a fixed order: any row whose decision date falls within ten days, any row whose indicator fired since last review, then the top three by current score. Retirement is explicit and spoken: a row leaves the active register only as decided, mitigated, or accepted, with one sentence recorded for the why; R3 is expected to retire as decided on its date, and R1 is expected to convert into R10's active form. Out-of-band review triggers are armed per R-PLAN-51: any impact-5 row firing, any row whose owner changes (founder availability), and any funding event, which re-opens the whole register because runway changes every decision date's meaning. The full register is rewritten, not patched, at each funding milestone, and the prior version is kept so the score drift is visible - a risk that has quietly moved from likelihood 2 to likelihood 4 across two versions is telling the team something the current version alone cannot.

## 4. Case 02 - Enterprise integration

<a id="case-02-enterprise-integration"></a>

### 4.1 Context

<a id="c02-context"></a>

Cartage is a twelve-person SaaS selling dispatch software to freight brokers. Its largest contract to date is with Halvorsen Freight, a 2,400-employee carrier whose signed agreement carries four integration obligations: SAML single sign-on through their identity provider, a nightly data sync with their in-house legacy transportation management system (SOAP, documented by a WSDL last edited in 2019), an on-premises sync agent running inside their network, and a clean security review by their information security team. The contract's go-live is 2026-03-31, aligned with Halvorsen's fiscal year, and the penalty clause makes that date real rather than aspirational. The delivery team is Priya (integration lead), Tomas (backend), and Nia (platform); the register was filled after a scoping call in which three of the four obligations produced at least one "we will see" from the customer's side, which is itself a finding recorded below.

Enterprise integrations fail differently from product work: the risks concentrate in the seams, the other organization's calendar dominates several of them, and the cost of being wrong is measured in contract penalties and reference customers rather than in engineering rework. This register's priority order therefore weights contract-threatening rows above efficiency rows, and two risks (R7, R8) are calendar risks that no amount of good engineering can retire - only early discovery can, which is why their experiments are cheap and their dates are early.

### 4.2 The register

<a id="c02-register"></a>

| ID | Risk | L | I | Indicator | Cheapest experiment | Owner | Decision date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | InfoSec review finds findings that force redesign within six weeks of go-live | 4 | 4 | Their review questionnaire not yet shared by week 3 | Complete their standard questionnaire ourselves from their published template; self-score before submission | Priya | 2026-01-23 |
| R2 | SAML SSO edge cases (attribute mapping, logout, clock skew) exceed the 2-week estimate | 4 | 3 | Second SSO bug class found in the same attribute (mapping, session, clock) | 2-day spike against their staging IdP with three synthetic users exercising login, logout, reauth | Tomas | 2026-01-16 |
| R3 | Legacy TMS SOAP API diverges from its WSDL in fields the sync needs | 4 | 3 | Any field in our mapper that the sandbox returns as null or differently typed | Pull 30 days of real exports from their test environment; diff against WSDL expectations in one afternoon | Nia | 2026-01-16 |
| R4 | On-prem agent cannot reach needed endpoints; firewall exceptions stall in their change process | 3 | 3 | Exception request submitted but unapproved after 10 business days | Submit the full endpoint list in week 1 with the agent's traffic capture attached, not piecemeal | Nia | 2026-01-30 |
| R5 | Two-sided edits (dispatchers in Cartage, planners in the TMS) produce sync conflicts that corrupt records | 3 | 4 | First conflict-resolution case where neither side's edit wins cleanly | Test the 6 realistic conflict pairs against a snapshot of their data in staging; record resolution behavior | Tomas | 2026-02-06 |
| R6 | The integration hardens into bespoke one-off code that the next enterprise customer cannot reuse | 3 | 4 | Any integration module written with Halvorsen's field names or IDs hardcoded | Review the integration design against a hypothetical second customer; list what would change in one session | Priya | 2026-02-13 |
| R7 | Halvorsen's change-freeze windows leave too few testing slots before the fiscal deadline | 3 | 3 | Freeze calendar for March not confirmed by 2026-02-06 | Request the freeze calendar in the first week; book the two staging windows we need in writing | Priya | 2026-02-06 |
| R8 | Go-live slips past 2026-03-31 and triggers the penalty clause | 3 | 4 | Any prerequisite (R1, R4, R7) unresolved at its own decision date | Hold a weekly 15-minute go-live risk standup scoring only R1, R4, R7, R8 against the critical path | Priya | 2026-03-06 |
| R9 | Post-go-live support load from one customer exceeds the team's capacity for other work | 3 | 3 | Integration tickets exceeding 25% of team capacity in the first month | Instrument the sync agent's failure taxonomy now; auto-classify the top three failure types | Nia | 2026-04-10 |
| R10 | The two organizations disagree on what "a shipment" means, and every mapping meeting re-opens it | 4 | 2 | Any mapping conversation re-litigating a definition settled in a prior meeting | Publish a one-page data glossary; get one owner's signature per definition on each side | Priya | 2026-01-23 |

Register notes. R8 is a derived risk - it materializes through R1, R4, and R7 - and stays in the register because its consequence (the penalty clause) is contract-level while its causes are engineering-level; the experiment column is therefore a monitoring ritual rather than a test, which is the honest shape for a risk the team cannot act on directly. R10 has the lowest impact in the register and one of the highest likelihoods, which is the classic profile of a risk that is cheap to kill and expensive to ignore: a signed glossary costs a day and saves a meeting per week.

### 4.3 Top-three deep dives

<a id="c02-deep-dive-1"></a>

R1 - the security review. This row tops the register because its impact combines redesign cost with calendar risk: information security reviews at this customer scale routinely produce findings, and a finding about data handling or tenancy discovered six weeks before go-live cannot be fixed in six weeks without heroic risk elsewhere. The mechanism is asymmetry of information: their questionnaire encodes their real concerns, and answering it blind means discovering the concerns through their findings instead. The experiment is to complete their standard questionnaire ourselves before submitting anything: Priya self-scores against their published template, marks every item the current design cannot answer cleanly, and treats each unclean item as a pre-finding to resolve while there is still calendar to resolve it in. The cost is two days of Priya's time; what it answers is "which findings would they reach, and can we reach them first"; the decision it buys is to fix the top items in January rather than in March. The indicator - their questionnaire not shared by week three - is a calendar probe rather than a technical one, and the watching rule is blunt: if it is not shared by the decision date, Priya escalates through the account channel, because an unshared questionnaire this late predicts an unstarted review.

<a id="c02-deep-dive-2"></a>

R5 - sync conflicts corrupt records. The impact of 4 rests on the trust mechanism of enterprise integrations: a customer's planners will forgive a late sync once, and will stop trusting the integration entirely the first time a record they edited comes back wrong. The mechanism is that nightly batch sync over two live systems produces conflicts deterministically - the question is not whether, but which pairs and how badly - and the current design's conflict policy is "last write wins," which is a default and not a decision. The experiment tests the six realistic conflict pairs (record created both sides, edited both sides, deleted one side, status-reversed, child-orphaned, and identifier-collision) against a snapshot of their real data in staging, recording for each pair what the current behavior produces. The cost is two days of Tomas's time and a staging refresh; what it answers is which pairs produce unacceptable outcomes under last-write-wins; the decision it buys is a per-type conflict policy - server-wins for authoritative TMS fields, Cartage-wins for dispatch comments, manual-merge flags with both values preserved for the ambiguous remainder - before any customer data can be wrong in production. The indicator is the first real conflict case whose resolution satisfies neither side; the watching rule is that it triggers an immediate policy review rather than a one-off fix, because the second such case will arrive before the first one's fix does.

<a id="c02-deep-dive-3"></a>

R6 - bespoke drift. This row's impact is strategic rather than contractual: an integration written entirely in Halvorsen's vocabulary cannot become the enterprise product capability the contract was signed to prove, and the next enterprise deal pays full price for rediscovery. The mechanism is mundane - the fastest code to write against a known customer hardcodes their names, their identifiers, and their quirks, and each one is defensible in the moment - which is why the risk is a likelihood-3 slow bleed rather than an event. The experiment is a one-session design review against a hypothetical second customer: Priya walks the integration design and lists, module by module, what would change for a customer with a REST API instead of SOAP, a different identity provider, and no on-premises agent. The cost is one afternoon; what it answers is where the seams would go if the product were real; the decision it buys is either a seam list that becomes next quarter's refactor plan or an honest acceptance that this contract is a one-off and the next one is priced accordingly. The indicator is any integration module gaining a hardcoded customer-specific name or identifier; the watching rule is that Tomas and Nia each flag one in code review before merge, and the count is reported in the weekly standup - a count of zero for three consecutive weeks retires the row as mitigated by habit, which is the only way this particular risk ever actually retires.

### 4.4 Register review cadence

<a id="c02-cadence"></a>

During the integration's build phase the register is reviewed weekly in the 15-minute go-live standup (which scores R1, R4, R7, R8 on the critical path) plus a biweekly full review of the remaining rows. The standup's scoring ritual is deliberately narrow - four rows, red-yellow-green, against the calendar - because its job is to keep the penalty-clause risk visible to people who do not read registers. After go-live the cadence drops to monthly, except that R9 and R5 move to weekly for their first month, since post-launch is when support load and conflict behavior actually declare themselves. Out-of-band triggers: any R1 finding received, any freeze-calendar change from Halvorsen, and any conflict case that satisfies neither side. Retirement rules follow section 2: rows leave as decided, mitigated, or accepted with a recorded sentence; the expected end state of this register is R1, R2, R3, R4, R7 retired by go-live, R5, R6, R10 converted into standing mitigations, and R8, R9 retired at the first calm week after cutover.

## 5. Case 03 - Data migration

<a id="case-03-data-migration"></a>

### 5.1 Context

<a id="c03-context"></a>

Ledgerline sells order management to mid-market distributors. Its orders table stores each order as a JSONB document - a choice that was fast in 2022 and has become a correctness and performance liability: the fields the product now filters, joins, and audits live inside documents that one tenant stretches past 900 kilobytes, and every new report is a full-scan story. The project: extract the twelve fields the product actually uses into normalized tables, across 42 million rows on three shards, with no maintenance window and a read-replica lag budget the finance dashboards already depend on. The team is Ravi (migration lead), Sofia (data), and Chidi (platform); the plan uses expand-and-contract with dual reads behind a flag, and the register below was filled from a pre-mortem plus an audit of the JSON documents' actual shape distribution, which is why several rows speak in measured numbers rather than worries.

### 5.2 The register

<a id="c03-register"></a>

| ID | Risk | L | I | Indicator | Cheapest experiment | Owner | Decision date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | The backfill job saturates the primary and production latency breaks its SLO mid-migration | 4 | 4 | p99 on the orders read path exceeding 250 ms during any backfill window | Run the backfill throttled at 25% for one hour on a Saturday; measure primary p99 delta | Chidi | 2026-01-30 |
| R2 | JSON documents exist in shapes the mapper does not handle, producing silently wrong rows | 4 | 4 | Mapper's shape-dispatch count: any share of rows hitting the fallback path above 0.1% | Profile the shape distribution on a 1% sample first; enumerate every shape above that share | Sofia | 2026-01-16 |
| R3 | Dual-write divergence: old and new stores drift when the flag is half-rolled | 3 | 4 | Nightly reconciliation count-and-checksum delta above zero for any shard | Stand up the reconciliation job before the first dual-write; run it from day one on real traffic | Ravi | 2026-01-23 |
| R4 | After switchover, rollback requires replaying weeks of writes that only exist in the new store | 3 | 5 | Any write reaching the new store without a mirrored entry in the outbox | Design the reverse path (new-store events replayable to old shape) and test it on a 24-hour traffic recording | Ravi | 2026-02-06 |
| R5 | Backfill takes six times the estimate and the calendar window expires mid-shard | 3 | 3 | Backfill throughput below 60% of the rate the plan was sized on after the first day | Time the first million rows and extrapolate before committing the shard schedule | Sofia | 2026-01-23 |
| R6 | Downstream consumers (exports, the finance feed) read the old shape and break at switchover | 3 | 3 | Any consumer without a recorded owner and test against the new shape | Send the shape-change notice and get a test-confirmed ack from every known consumer | Ravi | 2026-02-13 |
| R7 | The verification job has the same blind spot as the mapper, producing a false green | 2 | 4 | Verification checks only the twelve extracted fields, never the inverse (no extra rows, no lost rows) | Write the inverse checks (row counts per tenant, checksums of the full original document hash) before cutover | Sofia | 2026-02-06 |
| R8 | Historical corrections (audit fixes to old orders) arrive mid-migration and land in only one store | 3 | 2 | Any support ticket touching an order older than the migration's start date | Freeze non-urgent corrections to pre-migration orders during backfill; queue them for post-cutover | Ravi | 2026-02-20 |
| R9 | The 900KB-document tenant times out during per-tenant verification and blocks the shard's sign-off | 2 | 3 | Largest-document tenant exceeding 30 seconds in any verification query | Verify the top-ten largest tenants individually first, with queries sized for their worst documents | Sofia | 2026-02-13 |
| R10 | Team fatigue across a six-week backfill produces a shortcut (skipping reconciliation for one day) | 3 | 3 | Any day where the reconciliation report is marked "skipped" | Make reconciliation blocking: the cutover gate reads its history and refuses gaps | Chidi | 2026-03-06 |

Register notes. R2 and R7 are mirror images and both stay: the mapper's blind spots corrupt data going in, the verifier's blind spots certify data coming out, and a migration that fixes only one of the two has simply chosen which kind of wrong to be. R4 is the register's only impact-5 row and its experiment is deliberately expensive-looking - replaying a 24-hour traffic recording - because the risk it retires is the one that cannot be fixed after the fact, which makes it the cheapest experiment in the strict sense of LAW-P-12: the alternative is discovering the gap during the incident.

### 5.3 Top-three deep dives

<a id="c03-deep-dive-1"></a>

R2 - unmapped JSON shapes. This row tops the register because it is the migration's correctness substrate: every other row assumes the mapper is exhaustive, and a 42-million-row table with five years of schema drift behind it will contain shapes nobody remembers writing. The mechanism is specific: the plan's shape audit sampled one percent and found fourteen distinct document shapes, of which two are legacy forms from a 2023 feature that lasted a quarter; the risk is that the unsampled 99 percent contains more of the same, and that the mapper's fallback path - currently "copy what parses" - turns unknown shapes into quietly wrong rows rather than failures. The experiment is the profiling pass: Sofia samples one percent more (different shards, different date ranges), enumerates every shape above the 0.1 percent threshold, and extends the mapper's dispatch table until the fallback share is zero on the sample; anything below the threshold gets an explicit quarantine table rather than a guess. The cost is three days; what it answers is whether shape-handling is a bounded problem or a long tail; the decision it buys is either a mapper that is provably exhaustive on the sample plus quarantined residue, or - if the tail keeps growing - a decision to migrate by cohort instead of by table, which changes the whole schedule. The indicator is the mapper's runtime shape-dispatch counter, watched per backfill window by Sofia; the kill criterion is a fallback share above 0.1 percent in production backfill, which pauses the shard and re-opens the profiling pass rather than pushing through.

<a id="c03-deep-dive-2"></a>

R4 - the rollback that cannot roll back. This is the register's impact-5 row, and its mechanism deserves the plain language: after switchover, the old shape's data stops being written, so "roll back" silently becomes "lose every write since cutover" unless the new store's changes are captureable in the old shape. The reason it ranks above R5 (whose likelihood matches) is reversibility asymmetry: a schedule slip costs weeks, but an unrecoverable cutover on financial data costs the migration's entire purpose plus the finance team's trust. The experiment is the reverse-path test: Ravi designs the event stream that can replay new-store changes into the old shape, records 24 hours of production traffic, and proves the replay on it - not on synthetic traffic, because the whole point is the awkward real writes. The cost is four days of Ravi plus a staging replay run; what it answers is whether rollback exists in fact or only in the plan; the decision it buys is the cutover gate itself: switchover is not approved until the reverse path has passed the replay test, and the gate is written into the migration plan as a hard prerequisite per R-PLAN-49, because this is precisely the irreversible step the gates rule exists for. The indicator is the outbox mirror rate - every write to the new store producing a mirrored event - watched continuously by Chidi's dashboard; the commit criterion is seven consecutive days at 100 percent mirror rate, and any gap pauses the cutover countdown where it stands.

<a id="c03-deep-dive-3"></a>

R1 - the backfill that takes production down. The impact of 4 comes from the migration's defining constraint: there is no maintenance window, so the backfill competes with the live finance dashboards for the same primary, and a saturated primary breaks the SLO that other teams' budgets already assume. The mechanism is throughput planning done against averages: the plan sized the backfill on steady-state row rate, but document sizes vary by three orders of magnitude across tenants, and the big-document windows are where the primary feels it. The experiment is the throttled Saturday hour: Chidi runs the backfill at 25 percent of planned throughput for one hour on a quiet Saturday, measuring the p99 delta on the orders read path against the same hour the prior week. The cost is one hour of throttled backfill plus the measurement; what it answers is the real throughput-versus-latency curve rather than the planned one; the decision it buys is the production throttle setting and the shard schedule - if 25 percent already moves p99 past 250 ms, the schedule doubles in length and R5's window conversation happens in January, with the calendar still able to absorb it. The indicator is p99 during every backfill window thereafter, watched by Chidi's alert at the 250 ms line; the interaction with R5 is direct and recorded: the throttle setting and the window length are one decision made once, so that R1 cannot quietly convert into R5 three weeks later.

### 5.4 Register review cadence

<a id="c03-cadence"></a>

Migration registers are reviewed on the backfill rhythm: every shard window gets a five-minute pre-flight (the rows that gate that shard: R1's throttle, R2's dispatch counter, R5's throughput) and a five-minute post-flight (reconciliation deltas, quarantine counts), while the full register is reviewed weekly at the migration standup. The cadence's defining feature is the blocking reconciliation report: no shard signs off and the cutover countdown does not advance while any reconciliation day is missing or failed, which converts R10 from a morale risk into a structural impossibility. Out-of-band triggers: any impact-4 row firing, any new JSON shape above the quarantine threshold, and any consumer that answers the shape-change notice with questions instead of a test-confirmed acknowledgment. Retirement at this register is by shard: R1, R2, R5, R9 retire per-shard as their gates pass, R3 and R7 retire at cutover, and R4 stays alive until the reverse path's retention window expires - the register ends, as migrations should, with a decommission date for its own last row.

## 6. Case 04 - Third-party API dependency

<a id="case-04-third-party-api"></a>

### 6.1 Context

<a id="c04-context"></a>

Fieldnote builds dispatch software for utility field crews, and its core UX - crew routing, arrival-time estimates, and territory boundaries - is computed through the MapCanvas geocoding and routing API under a three-year contract whose usage tiers price by monthly call volume. MapCanvas is the cheaper of the two viable vendors; RouteHub, the alternative, quotes roughly double for comparable coverage. The dependency is structural: dispatch without routing is a map without a product, and the team knows it, which is why this register was filled at planning rather than after the first incident. The team is Elena (lead), Kwame (backend), and Iris (product); the register's four calendar-flavored rows (renewal, deprecation, coverage, licensing) exist because vendor relationships fail on calendars as often as on code, and the experiments for those rows are contract-reading rituals rather than tests.

### 6.2 The register

<a id="c04-register"></a>

| ID | Risk | L | I | Indicator | Cheapest experiment | Owner | Decision date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | Fleet growth pushes call volume into the next pricing tier or the throttle ceiling, and dispatch degrades | 4 | 4 | Monthly calls exceeding 70% of the current tier's included volume | Model call volume at 2x current fleet in one afternoon; confirm the tier math and throttle ceiling against the contract | Elena | 2026-02-06 |
| R2 | Renewal repricing puts the effective cost at 2-3x and breaks the unit economics | 3 | 4 | No renewal conversation started by 120 days before the term ends | Open the renewal conversation at 150 days with the RouteHub quote in hand as leverage | Elena | 2026-05-01 |
| R3 | A MapCanvas outage degrades core dispatch UX with no degraded mode | 3 | 4 | Any vendor status-page incident lasting over 30 minutes | Build and test the degraded mode (last-good routes cached, manual ETA entry) against a simulated outage in staging | Kwame | 2026-02-20 |
| R4 | Production data quality diverges from the sandbox (stale road data, wrong geocodes in rural areas) | 4 | 2 | Any dispatch correction rate above 2% in a county per week | Sample 100 production routes across 5 county types; diff ETA and geocode against field crew reports | Kwame | 2026-01-30 |
| R5 | The port layer (Pattern 06) never gets built, and swapping vendors becomes a rewrite | 3 | 4 | Any MapCanvas SDK type imported into business logic | Enforce the port boundary with an import check in CI from the first integration commit | Kwame | 2026-01-23 |
| R6 | The vendor deprecates the API version we are pinned to on a schedule shorter than our release cadence | 3 | 3 | Deprecation notice with an end date inside 90 days | Read the vendor's deprecation policy now; subscribe to their changelog; record the notice-to-sunset interval | Kwame | 2026-01-23 |
| R7 | Data-licensing terms forbid caching routed results, hurting UX and multiplying call volume | 3 | 3 | Contract language on caching unresolved at the renewal conversation | Ask the licensing question in writing now; get a written answer before building the cache | Elena | 2026-01-30 |
| R8 | New-market expansion hits coverage gaps (rural counties with weak geocode quality) | 3 | 3 | Any new-market pilot with correction rates above 5% | Run the 100-route sample per candidate market before sales opens there | Iris | 2026-03-13 |
| R9 | ETA accuracy regresses silently and dispatcher trust in the product erodes before anyone notices | 4 | 3 | Weekly ETA-vs-actual median error above 4 minutes | Stand up the accuracy dashboard (predicted vs actual, per county) before the feature's public launch | Iris | 2026-02-06 |
| R10 | The contract auto-renews at unfavorable terms because the notice deadline passed | 2 | 3 | No calendar entry for the notice deadline exists | Put the notice deadline in two calendars with a 30-day reminder; confirm the notice mechanism in the contract | Elena | 2026-01-16 |

Register notes. R5 is the risk that makes every other row cheaper to act on: the port boundary is what converts R2 (repricing) and R3 (outage) from architectural events into operational ones, which is why its decision date is the earliest in the register and its experiment is a CI rule rather than a test. R10 is the smallest row and stays because missed auto-renewals are the most common contract failure in exactly this vendor relationship shape, and because its experiment costs five minutes.

### 6.3 Top-three deep dives

<a id="c04-deep-dive-1"></a>

R1 - the throttle ceiling. This row tops the register because its failure shape is growth-triggered and silent until dispatch starts degrading exactly when the product is succeeding: usage-based vendor contracts fail at the moment of maximum momentum, and the tier math plus the throttle ceiling define the altitude at which that happens. The mechanism is that the plan's cost model was built on current fleet size, while the sales plan assumes doubling within the year, and nobody has checked whether the routing tier survives the sales plan. The experiment is a spreadsheet afternoon: Elena models call volume at two times fleet, confirms the per-call arithmetic against the contract's tiers, and extracts the throttle ceiling (calls per second, not just monthly volume, which is where these contracts usually hide the real limit). The cost is one afternoon; what it answers is the growth altitude at which the dependency starts hurting, and whether the hurt is priced (next tier) or structural (throttled dispatch); the decision it buys is either a budgeted tier upgrade in the cost model or a call-volume reduction design (cache routes, batch geocodes) begun before the ceiling, not after. The indicator is monthly call volume as a percentage of the current tier, watched on the vendor's usage dashboard by Elena on the first Monday of each month; the commit criterion is a tier decision made at 70 percent, with the date set so that the conversation happens two quarters before the sales plan hits the ceiling rather than one release after.

<a id="c04-deep-dive-2"></a>

R5 - the port that never gets built. The reason this row ranks in the top three despite mid-range scores is that it is the multiplier on R2, R3, and R6: without the port boundary, a price hike is a migration project, an outage is unworkable, and a deprecation is an emergency - with it, all three become configuration work. The mechanism is the well-documented one from the patterns catalog's Pattern 06: vendor types leak into business logic one convenient import at a time, and each leak is individually defensible until the vendor becomes unswappable. The experiment is structural rather than investigative: Kwame defines the RoutingPort and GeocodingPort interfaces in the first integration week, wraps MapCanvas as the first adapter, writes the fake adapter as the second, and adds the import check to CI so that any MapCanvas symbol outside the adapter module fails the build. The cost is three days, mostly in the fake adapter, which doubles as the test infrastructure the integration tests need anyway; what it answers is whether the exit is real, proven by the fake's existence; the decision it buys is the honest one either way - a true port means future swaps are priced in days, and a failed port attempt is a finding about the integration's design that gets fixed while the codebase is small. The indicator is the CI import check itself, watched by the build; the retirement rule is unusual and worth stating: this row never fully retires while the vendor dependency lives, because erosion is continuous - it converts to mitigated-with-standing-check, and its review is one line in the quarterly register review.

<a id="c04-deep-dive-3"></a>

R9 - silent accuracy erosion. This row's danger is its quietness: routing vendors drift - construction data ages, models update, rural geocodes shift - and nothing crashes when predicted arrival times drift from actual ones by a minute a month. Dispatchers adapt by double-checking, then by ignoring the ETA column, and the product's core value proposition erodes below the threshold of a bug report. The mechanism is the absence of a feedback loop: the team currently has no systematic comparison of predicted versus actual arrival, so the regression would surface as churn anecdotes rather than a number. The experiment is the accuracy dashboard: Iris joins the dispatch log (predicted ETA, per route) against the crew check-in log (actual arrival), computes the weekly median error per county, and publishes it before the feature's public launch. The cost is two days of data joining plus the dashboard; what it answers is the current baseline (R-PLAN-40's measure-first rule, applied to trust rather than latency); the decision it buys is a threshold - a median error above four minutes opens a vendor-quality conversation with the sample routes from R4 as evidence, and a sustained regression with no vendor-side explanation becomes the first real entry in the RouteHub migration plan that R5 made possible. The indicator is the dashboard itself, watched weekly by Iris; the kill criterion for the row is two quarters of stable error under threshold, after which the row retires as mitigated-by-measurement and the dashboard outlives the row.

### 6.4 Register review cadence

<a id="c04-cadence"></a>

During the integration build, the MapCanvas rows are reviewed in the same weekly vendor standup that scores the Halvorsen go-live risks: fifteen minutes, fixed order - any decision date within ten days, any indicator fired since the last review, then the top three by current score. The renewal rows (R1, R2, R10) get a monthly slot on the first Monday instead, because their indicators move at seasonal speed and weekly attention on them is theater. Out-of-band triggers are armed exactly as written: any changelog entry touching the pinned API version re-opens R6 the same day; any status-page incident over thirty minutes re-opens R3 and tests whether the degraded mode exists in fact rather than in the design doc; monthly call volume crossing 70 percent of the tier re-opens R1 regardless of the calendar.

The expected end state reads as follows: R5 and R10 retire at their January dates as decided or mitigated; R1 converts into a standing tier metric with a named threshold and a named watcher; R2, R3, R6, and R7 stay alive until integration-complete and then convert into operational monitors owned by the on-call rotation rather than retiring outright; R8 and R9 retire at the first calm month after public launch. What makes this register work is that every row's death was pre-agreed while the evidence was fresh: nobody has to argue in June about whether the port layer deserves continued attention, because the row already says it converts instead of retiring, and the argument was had in January with numbers on the table.

## 7. Case 05 - AI feature

<a id="case-05-ai-feature"></a>

### 7.1 Context

<a id="c05-context"></a>

Answerloop is a nineteen-person helpdesk SaaS whose customers are mid-market e-commerce teams. The feature under plan is Drafted Replies: when an agent opens a ticket, a language-model pipeline reads the conversation, searches the knowledge base and the customer's order history, and drafts a suggested reply the agent can accept, edit, or discard. The pipeline calls a frontier model through a hosted API, with a smaller self-hosted model held as a fallback for outages and spend ceilings. The company has never shipped a probabilistic feature before; every prior failure looked like an exception, and the team's planning habits equate a green test suite with a working feature. Five design-partner accounts are committed to a beta starting 2026-03-02, general availability is promised for 2026-06-15, and pricing is per-seat with no usage component, which makes the token bill a pure margin cost the plan must defend.

The team is Maya Okafor (ML lead), Jonas Beck (backend), and Petra Lindqvist (product); the rest of engineering reviews code but is not staffed on the core build. The register was seeded by a TPL-08 pre-mortem against one question: it is July, the beta partners are quiet or churned, and GA has slipped a quarter - why? The answers clustered into three groups the team did not expect to dominate: evaluation (nobody can say whether it works), trust (a draft said something wrong to a real customer), and drift (the system that was tested is not the system that shipped). That clustering is why this register reads differently from the deterministic cases before it: the risks are less about whether the code runs and more about whether anyone can know it runs correctly.

The horizon matters too. Model providers change behavior on their own calendars, partner contracts carry AI clauses written by other people's counsel, and the evaluation harness this register depends on does not exist yet - so several rows fund infrastructure rather than features, and two rows exist primarily to stop the team from shipping on vibes. Where the greenfield case (01) risks building the wrong product, this case risks shipping a product whose correctness nobody can state with evidence, which is a different failure with the same fiscal ending.

Two constraints shape the scoring. First, impact is scored on trust damage rather than downtime: a single hallucinated refund promise in a public thread costs more than a week of latency, so R2 carries the register's only 5. Second, likelihood is scored over the six-month window, and four rows (R1, R6, R8, R10) score high not because failure is exotic but because the failure mode is the default behavior of a fast team without an evaluation loop - the risk is that normal practice continues uncorrected, not that something unusual happens.

Ownership follows the build team exactly, per R-PLAN-45: Maya owns every row whose decision requires reading model behavior, Jonas owns the data-path and deployment rows, Petra owns the rows whose experiments are conversations with humans or contracts. Nobody outside the build team owns a row, because the register was written the same week the beta commitments were signed, and the people who can act on it are the people who wrote it.

One structural note for readers comparing this with Case 04: both registers face an external party that can change terms unilaterally, but the vendor case buys exit through a port seam, while the model case buys measurement through a harness. When a dependency cannot be exited, observability substitutes for optionality, and this register spends its experiment budget accordingly.

| Field | Value |
| --- | --- |
| Project window | 2026-01-12 through GA on 2026-06-15; beta with five partners from 2026-03-02 |
| Team | Maya Okafor (ML), Jonas Beck (backend), Petra Lindqvist (product) |
| Ranked attributes | Answer trustworthiness first, agent time saved second, margin per ticket third |
| Hard constraints | No provider training on customer data without written consent; per-seat pricing absorbs the token bill |
| Register seeded by | TPL-08 pre-mortem plus one week of dogfood on live Answerloop tickets |
| Register status | Active; reviewed Thursdays, 30 minutes |

| Speaker | The fear as stated in the pre-mortem | Became row |
| --- | --- | --- |
| Petra | We demo on our own tidy tickets, it reads beautifully, and a partner's weird tickets humiliate us in week one | R1 |
| Jonas | Someone accepts a draft that promises a refund we do not owe and sends it to a real customer | R2 |
| Maya | We change the prompt, it feels better, and three weeks later nobody can say whether anything got worse | R6 |
| Jonas | Partner ticket text with names and order numbers reaches the model provider with nothing stripped | R5 |
| Maya | The retrieval corpus is stale and we keep tuning the prompt against it | R10 |
| Petra | Auto-send arrives by accretion, one easy category at a time, and nobody ever decides the ladder | R12 |

### 7.2 The register

<a id="c05-register"></a>

| ID | Risk | L | I | Indicator | Cheapest experiment | Owner | Decision date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | Draft quality collapses on partner tickets: fluent, confident, and wrong on the long tail their traffic contains | 4 | 4 | Golden-set acceptance below 80 percent on the partner-ticket sample | Build a 200-ticket golden set from the partners' closed tickets; grade blind against the agents' own replies | Maya | 2026-02-06 |
| R2 | A hallucinated commitment (a refund, an SLA date, a policy claim) reaches a customer through an accepted draft | 3 | 5 | First sent draft containing a money, date, or policy assertion the knowledge base does not support | Red-team 50 adversarial tickets (refunds, outages, legal threats) through the draft path; count unsupported assertions | Jonas | 2026-02-13 |
| R3 | Token cost per resolved ticket eats the margin the per-seat pricing assumed | 3 | 3 | Cost per drafted reply above 40 percent of the modeled per-ticket cost in any week | Instrument token counts per call for one dogfood week; extrapolate to projected partner volume | Maya | 2026-02-20 |
| R4 | The provider changes model behavior or deprecates the pinned version mid-quarter and quality shifts underneath us | 3 | 3 | Any provider changelog entry touching the pinned model | Re-run the golden set against the pinned model weekly and record the drift delta | Maya | 2026-02-27 |
| R5 | Ticket text flows to the provider with customer PII unredacted and no data-processing agreement in force | 2 | 4 | Any identifier pattern from a partner's PII list appearing in a logged prompt payload | Audit the redaction layer against two partners' field lists; log every field that reaches the provider | Jonas | 2026-02-06 |
| R6 | No evaluation harness: prompt and retrieval changes ship on vibes and regressions are invisible | 4 | 3 | Any prompt or config change merged without a golden-set score attached | Make the golden-set run a required merge check; run it today to record the first baseline | Maya | 2026-01-30 |
| R7 | Agents ignore drafts: the feature ships, usage stays near zero, and the beta reads as a failure | 3 | 3 | Accept-without-edit rate below 20 percent for two consecutive dogfood weeks | Instrument accept, edit-then-send, and discard rates before the beta; review the funnel weekly | Petra | 2026-03-13 |
| R8 | Prompt and retrieval config churn without versioning leaves behavior unreproducible and unrollbackable | 4 | 3 | Any config applied without a version tag and a recorded golden-set score | Move prompts and retrieval config into versioned files deployed like code; drill one revert | Jonas | 2026-02-06 |
| R9 | Acceptance labels are biased by which tickets agents bother to open, quietly skewing every downstream metric | 3 | 2 | Accept-rate differing by more than 2x across ticket categories | Hand-grade 50 drafts per category and compare against the acceptance-derived labels | Petra | 2026-03-20 |
| R10 | The retrieval layer, not the model, is the quality ceiling, and tuning keeps blaming the model | 4 | 3 | Drafts citing stale or missing articles while prompt edits continue | A/B two retrieval configurations on the golden set before any further prompt tuning | Maya | 2026-02-13 |
| R11 | Provider usage policy or a partner contract forbids a planned use (auto-send, provider processing of partner data) | 2 | 3 | Any partner contract with AI language unsigned at beta start | Read the provider usage policy and three partner contracts against the roadmap in one session | Petra | 2026-02-27 |
| R12 | Autonomy creep: auto-send accumulates one easy category at a time with no recorded error budget per rung | 3 | 3 | Any category flagged for auto-send without a written error budget | Write the autonomy ladder (draft, suggest-send, auto-send) with entry criteria per rung | Petra | 2026-03-27 |

Register notes. The priority order reads: R2 first on impact, then the correctness rows R1 and R6 on likelihood, then the infrastructure rows R8 and R10, then governance. R6 is a rule dressed as a risk, in the same family as Case 01's R9: the harness is a known obligation the team might skip under pressure, so it is written where pressure cannot hide it. R4 and R10 are paired deliberately - drift (R4) is tolerable only if change is measurable (R6), and a quality ceiling (R10) is diagnosable only if experiments can isolate retrieval from generation - which is why all three share an owner and dates within three weeks of each other.

R5's date aligns with partner onboarding on purpose: the data-processing agreement and the redaction audit must conclude before the first partner ticket touches the pipeline, because retrofitting data handling after exposure is an incident, not a task. R3's date sits just before the beta pricing review so that the margin conversation, if it happens, happens with leverage rather than under GA pressure. Both are calendar placements no code change can replace, in the same spirit as Case 02's freeze-calendar row.

R9 is the register's smallest row and stays anyway, because its consequence is corruption of every other row's evidence: a biased acceptance label does not break a ticket, it breaks the truthfulness of the numbers the team reads on Thursdays. When the cheapest experiment on the board is also the one that certifies the other experiments' data, it earns its row at any score.

### 7.3 Top-three deep dives

<a id="c05-deep-dive-1"></a>

R1 - the long tail humbles the demo. This row leads the correctness rows because its mechanism is built into the feature's sales motion: demos run on Answerloop's own tickets, which are tidy, recent, and written by people who know the product, while partner traffic arrives with merged accounts, strange refund histories, and three-year-old edge policies. Distribution shift is not a possibility here; it is the default condition, and the only open questions are how large the shift is and whether anyone is measuring it.

The experiment is the golden set. Maya pulls 200 closed tickets across the five partners, stratified by ticket category and by partner, and grades pipeline drafts against the replies the human agents actually sent, blind to which system produced what. The rubric has three grades - sendable as-is, sendable after edit, not sendable - and the number that matters is the sendable-as-is share on the partner stratum. The cost is three days of Maya's time plus an afternoon per partner pulling ticket exports; what it answers is whether quality transfers or whether the pipeline is overfit to home traffic.

The decision it buys is sequencing. If partner acceptance lands below 80 percent, the retrieval configuration (R10) gets fixed before any further prompt work, because a wrong corpus poisons every downstream judgment; if acceptance clears the bar, R1 retires as decided and the weekly golden-set score becomes the feature's public number. The indicator - the golden-set score on the partner stratum - is watched on the eval dashboard every Thursday by Maya, and the kill criterion is written: two consecutive weeks below 80 percent during beta pauses partner onboarding, because onboarding more partners into a failing draft pipeline compounds exactly the trust damage R2 prices.

<a id="c05-deep-dive-2"></a>

R2 - the hallucinated commitment. This is the register's only impact-5 row, and its mechanism is an asymmetry the pre-mortem kept underweighting: fluency is the model's competence and also its camouflage. A draft that reads well carries authority the agent does not re-verify, and the sentence classes that do damage - refund amounts, SLA dates, policy interpretations, legal-adjacent concessions - are precisely the classes a language model produces most confidently when its grounding is thin.

The experiment is an adversarial corpus. Jonas writes fifty tickets engineered to tempt the pipeline into commitments - partial refunds on non-refundable orders, outages blamed on the partner, deadlines the knowledge base contradicts - and pushes them through the draft path, counting every assertion the knowledge base does not support. The corpus then becomes a permanent regression suite, which is what makes two days of red-teaming the cheapest experiment in the strict LAW-P-12 sense: it is spent once and it watches the risk for the life of the feature.

The decision it buys is the assertion gate: any sentence in a draft containing money, dates, or policy claims must cite a knowledge-base passage whose content matches, or the sentence is stripped and the agent is shown why. Auto-send, the top rung of R12's ladder, is forbidden for any ticket class containing such assertions until the unsupported-assertion rate has held under one percent for a month. The indicator is the first real sent draft containing an unsupported assertion; the watching rule is that it triggers the gate's retrofit immediately rather than a postmortem conversation, because the second occurrence costs a beta partner's trust, and that does not come back on schedule.

<a id="c05-deep-dive-3"></a>

R6 - shipping on vibes. The mechanism is cultural before it is technical. The team's review habits come from deterministic systems, where a reviewer reads the diff and reasons about correctness locally; prompts and retrieval configs break that assumption, because a two-line change can move behavior across the whole distribution and no reviewer can eyeball the consequence. Without a harness, quality is a feeling held most strongly by whoever wrote the last change.

The experiment makes the harness exist today rather than at beta. Maya runs the current pipeline against the forty tickets she has already graded by hand, records the score in the repository, and wires the run into CI as a required check with a ten-minute budget. Forty tickets is enough to catch gross regressions and cheap enough to run on every merge; the 200-ticket partner set from R1 bolts on when it exists. The cost is one day; what it answers is whether the team's iteration loop can be trusted at all.

The decision it buys is a standing rule, R-PLAN-43 applied to prompts: no prompt, retrieval, or model-version change merges without a golden-set score in the description, and a drop above five points re-opens the change automatically. The indicator is a pull request without a score, watched by the merge check itself. The row never fully retires, because the harness is infrastructure that must be maintained; the retirement map marks it mitigated-permanent at its decision date, which is the date by which the rule is either load-bearing or the register has failed at its own job.

### 7.4 Notes on the remaining rows

<a id="c05-row-notes"></a>

R3 - margin. The scores look calm because the failure is slow: nothing breaks, the token bill simply erodes the per-seat margin until finance asks why the feature exists. The experiment is a spreadsheet week, and its real output is the price floor: if projected partner volume triples the modeled cost, the pricing conversation happens in February with leverage rather than in June under deadline.

R4 - drift. Providers ship behavior changes without announcements that matter, and a pinned version is a promise with an expiry date the vendor does not publish. The weekly golden-set rerun costs fifteen minutes of a scheduled job and converts drift from anecdote into delta; the decision date exists because the honest fallback - the self-hosted model - needs a quarter of lead time to become viable, so the drift decision must be made while that quarter is still purchasable.

R5 - redaction. The audit itself is an afternoon of field-by-field comparison against the partners' own PII lists, obtained during onboarding paperwork the team is doing regardless. The row's severity comes from the asymmetry of recovery: a missed field is not a bug to patch but an exposure to disclose, and the disclosure conversation has a cast of thousands.

R7 - adoption. A draft nobody accepts is a feature that costs margin and buys nothing, and the failure is silent because instrumented absence looks like calm. The funnel instrumentation lands before the beta so that the beta produces a verdict rather than a vibe; the decision date is the beta midpoint, when Petra either sees the funnel bend or pulls the feature from the GA plan.

R8 - configuration as code. A prompt edited in a web console is a change nobody can review, revert, or attribute. Moving prompts and retrieval configs into versioned files deployed with the service, then drilling one revert, costs two days; the alternative is discovering during an incident that the previous prompt exists only in someone's chat scrollback.

R9 - label bias. Acceptance-derived labels measure which tickets agents opened, not which drafts were good; if agents consult drafts only on easy billing tickets, the metrics flatter the pipeline exactly where it is weakest. The hand-graded sample per category is a half-day of Petra's time and answers whether the funnel numbers can be cited as evidence - which matters because three other rows cite them.

R10 - the retrieval ceiling. The pre-mortem's own transcripts pointed here: under quality pressure the team's instinct is to tune the prompt, and every hour spent tuning against a stale or incomplete corpus is wasted with confidence. The one-day A/B of two retrieval configurations on the golden set settles, with numbers, whether the ceiling is in what the model reads or how the model writes.

R11 - policy and contracts. Both constraint sources sit outside the team's control and inside the launch's critical path: the provider's usage policy can forbid auto-send classes, and partner contracts can forbid provider processing altogether. The one-session read against the roadmap is cheap because it happens before signatures; the same discovery after a partner's legal team reviews the beta is a renegotiation.

R12 - the autonomy ladder. Auto-send is the feature's real value proposition - agents only save time if they stop reading - and also the surface where every other risk concentrates, so it must be climbed by criteria rather than by accretion. The one-pager fixes the rungs, the entry criteria per rung (error budgets drawn from R2's gate and R9's corrected labels), and the rule that no rung is crossed on the strength of one meeting's enthusiasm.

### 7.5 Register review cadence

<a id="c05-cadence"></a>

The register is reviewed Thursdays for thirty minutes in a fixed order: rows whose decision dates fall within ten days, rows whose indicators fired since the prior review, then the top three by current score. The golden-set score is projected on the same screen as the register, because for this project the number and the register are one artifact - a score drop is an indicator firing whether or not a row's formal trigger says so.

Merge-level review happens continuously through the harness: a required check failing is a register event, and the check's history is the drift log that R4 reads. This is the practical meaning of R-PLAN-52, keep the register visible: here the register is not a document opened on Thursdays but a dashboard the team merges against daily.

Out-of-band triggers are armed as written: any provider changelog entry touching the pinned model, any sent draft containing an unsupported assertion, any golden-set regression above five points, and any partner contract clause flagged during legal review re-opens the relevant row the day it is observed, not at the next Thursday.

The monthly ritual is the policy read: Petra re-reads the provider's usage policy and every newly signed partner contract against the autonomy ladder, because both documents change without notice and both constrain the same rungs. Ten minutes, recorded in the register's review log with a date and one sentence.

Retirement follows section 2's discipline. The expected end state is R1, R3, R7, R10 decided by the beta midpoint; R5 and R8 mitigated before the first partner ticket; R6 and R2 converted into standing infrastructure and a standing gate; R4, R9, R11, R12 accepted or converted with named watchers. A register for a probabilistic feature that ends with everything mitigated has usually stopped measuring; the honest end state keeps at least two rows alive past GA.

### 7.6 Retirement map and rejected candidates

<a id="c05-retirement"></a>

The retirement map fixes, in advance, how each row is expected to leave the register. A row whose actual exit diverges from this map gets one sentence in the review log explaining the divergence, because divergence between predicted and actual retirement is itself a finding about how the team judged its own risks.

| ID | Expected end | Expected point | Why in one line |
| --- | --- | --- | --- |
| R1 | Mitigated | 2026-02-20 | Golden set built; partner-stratum acceptance above threshold after retrieval fixes |
| R2 | Mitigated (standing gate) | 2026-02-27 | Assertion gating live; human-in-loop retained until the rate holds under one percent |
| R3 | Decided | 2026-02-20 | Cost model confirmed at partner volume or the pricing conversation opened |
| R4 | Accepted with standing watch | 2026-03-27 | Weekly drift rerun becomes routine; the row converts to a dashboard line |
| R5 | Mitigated | 2026-02-13 | Redaction audit passed; data-processing agreement signed |
| R6 | Mitigated (permanent) | 2026-01-30 | Harness is a merge check; the row becomes infrastructure rather than retiring |
| R7 | Decided | 2026-03-13 | Beta funnel read; ship, redesign, or remove from the GA plan |
| R8 | Mitigated | 2026-02-13 | Versioned config deployed; revert drill passed |
| R9 | Accepted | 2026-03-27 | Bias quantified and documented; label improvement deferred to post-GA |
| R10 | Decided | 2026-02-20 | Retrieval A/B read; retrieval plan or model plan chosen with numbers |
| R11 | Decided | 2026-03-06 | Policy and contract review complete; forbidden uses excluded from the ladder |
| R12 | Mitigated | 2026-04-03 | Ladder published with rung criteria; auto-send gated on recorded error budgets |

Three candidate risks were raised in the pre-mortem and deliberately not registered; the dispositions are recorded so the same candidates are not re-litigated every Thursday.

| Candidate | Disposition | Reason |
| --- | --- | --- |
| Draft latency annoys agents | Cut | Cosmetic below two seconds and instrumented inside R7's funnel; a standalone row would double-count |
| Provider outage takes the feature down | Cut | The fallback-model choice is an architecture decision recorded in the plan; the runbook owns the response, not the register |
| Fine-tuned model quality plateau | Merged into R6 | Untestable until the harness exists; a risk of a risk is a note, not a row |

What this case adds to the set is a register whose load-bearing row is infrastructure: the harness (R6) enables the measurements every other row's decision depends on, which is why it holds the earliest decision date despite mid-range scores. The pattern generalizes - when a project's risks are unknowable without instrumentation, the cheapest experiment is usually the one that builds the instrument, and it belongs at the top of the date order regardless of its standalone impact.

Register notes. The priority order reads: R1 and R4 first (both threaten the rating mechanism that mobile discovery runs on), then R2 and R8 (contract and rollout, the two rows that turn small mistakes into public ones), then the matrix and sync rows. Two external gates structure this register - the store review calendars and the tile license - and both share a property the team kept having to relearn: neither can be fixed late with engineering effort, only discovered early with calendar effort, which is why their experiments are letters and checklists rather than tests.

R7 is the quiet row worth flagging. Nothing in it is false, and nothing in it fails loudly: the launch forecast simply contains a featuring assumption nobody verified, and when the featuring does not arrive, the paid campaign and the server capacity both size against a spike that never comes. The experiment is two sentences in an email; the alternative is a forecast error discovered in the first week of May.

R10 stays despite a modest impact score because it is a multiplier row in the exact sense Case 04's port row is: every bug class in the offline model exists twice if the two implementations diverge, and the divergence is invisible until a sync conflict or a corruption report names it. The register prices it at likelihood 4 because two skilled platform engineers, working under one deadline, drift by default.

R3's experiment buys hardware, which looks extravagant next to spreadsheet experiments elsewhere in this file. It is not: three reference devices from the top-10 market-share list cost less than one day of launch-week incident response, and every hour of Felix's debugging on a device he cannot reproduce is more expensive than the phones.

### 8.3 Top-three deep dives

<a id="c06-deep-dive-1"></a>

R1 - the review queue is the schedule. This row leads the register because it is the only one whose consequence includes a deadline the team does not control: a rejection at the wrong moment costs two to six weeks, and the spring season does not move. The mechanism is interpretive, not technical - background location, subscription display rules, and metadata requirements are each a sentence in a guideline document, and reviewers apply the sentence as written that week, not as the team assumed it in January.

The experiment is to stop guessing what the reviewer will say: Noor runs both stores' published rejection-reason checklists against the build in week one, marks every item where the app's behavior depends on an interpretation (background location while navigation is active, restore-purchase flows, privacy-label wording), and writes the rationale into the review notes before the first submission. The risky build then goes to TestFlight and the internal testing track in February, a full cycle before the launch submission, so that a rejection happens where it costs days instead of the season.

The decision it buys is the submission calendar: the public submissions are booked for 2026-03-09, five weeks before launch, and the buffer exists precisely so that one rejection is survivable. The indicator is review-queue time on both stores' status pages, watched weekly by Noor; the kill criterion is any rejection citing background location, which triggers the fallback design (foreground-only navigation with a documented limitation) rather than an appeal, because appeals are measured in weeks the launch does not have.

<a id="c06-deep-dive-2"></a>

R4 - the battery is the rating. The impact of 4 rests on how trail users actually evaluate a navigation app: the first review after a six-hour hike is written about battery, and the app-store rating that determines discovery is the average of those reviews. The mechanism is cumulative cost - continuous GPS sampling plus tile rendering plus the offline write path each look individually acceptable in the lab, and together they drain a phone on the exact use case the app exists for.

The experiment is a field hour: Noor and a volunteer hike a four-hour route with battery logging enabled, the app in active navigation, and a control phone running the web product, then compare drain against the target of under 8 percent per hour. The cost is half a day of two people's time and one hike; what it answers is the real number, not the profiler's estimate, including the screen-on behavior no bench test reproduces.

The decision it buys is the sampling policy: if drain exceeds target, GPS sampling drops to adaptive intervals with a visible accuracy tradeoff the user controls, and the tradeoff ships as a feature rather than a regression. The indicator is the word "battery" appearing in beta-channel reviews; the watching rule is that one occurrence triggers a retest on the newest build, and two occurrences in a week freeze the sampling configuration until the next scheduled optimization, because thrashing between accuracy and drain mid-beta produces worse reviews than either setting alone.

<a id="c06-deep-dive-3"></a>

R10 - two platforms, one product. The mechanism is the oldest one in mobile: iOS and Android each get an implementation of the offline model - tile storage, track-log format, sync queue - and each implementation is written by a competent engineer who cannot see the other's code. Divergence starts as harmless idiom and becomes structural when the first sync conflict requires interpreting two slightly different notions of what a track point is.

The experiment is the shared contract: Noor writes the offline schema and sync format as one document (field names, ordering rules, conflict semantics, migration rules), Felix and Ada each review their implementation against it in one session, and the sync format gains CI parity tests that run the same fixture corpus through both platforms' serializers and diff the bytes. The cost is two days of Noor plus the fixture corpus, which pays for itself the first time a sync bug would have needed reproducing on both platforms.

The decision it buys is ownership: the sync format and offline schema are owned by Noor, and changes to them require a parity-test pass on both platforms before merge, which converts the drift risk from a hope into a build rule. The indicator is the second bug class that requires two fixes - the first is bad luck, the second is a missing contract; the kill criterion for the row is one full release cycle with zero cross-platform divergence fixes, at which point the contract is doing its work and the row retires as mitigated.

### 8.4 Notes on the remaining rows

<a id="c06-row-notes"></a>

R2 - tile licensing. The caching scheme (offline packs of tiles for downloaded regions) is the app's defining feature and the license's central question, and the answer is one written sentence from the vendor. The row's date is early because building the cache before the answer arrives is the expensive version of finding out.

R3 - the device matrix. The experiment buys the three cheapest devices in the top-10 market-share list and runs the launch test suite on them; the goal is not coverage but discovery of the two or three failure classes (low memory during tile decode, old WebView, aggressive OEM battery management) that dominate one-star reviews in this category.

R5 - launch capacity. The load test at ten times current traffic is rehearsed with the autoscaling policy actually enabled, because a scaling rule that has never fired is a rumor; Sam's date sits three weeks before launch so that a failed rehearsal still has a calendar to recover in.

R6 - sync conflicts. The collision corpus is smaller than Case 02's because the product's offline surface is narrower: edits to a recorded track from two devices, a renamed route on one side, and a deleted track on the other. The test records what each merge produces and picks a policy per pair before real users meet the ambiguity.

R7 - featuring. The two-sentence email asks the store relations contact for the criteria and the process in writing; the forecast meanwhile is rebuilt on a zero-featuring baseline, and any featuring that arrives becomes upside rather than plan. Ruth's date is early because the campaign budget conversation it enables is slow.

R8 - staged rollout. The rehearsal ships a deliberately broken build (a crash behind a flag) to the beta channel and measures how quickly the rollout can be halted and how many users saw the break; the containment time it produces becomes the number the launch plan quotes.

R9 - the ratings gate. The in-app feedback gate routes dissatisfied beta users into a survey instead of the store, and the beta cohort's numbers establish whether the gate changes the review mix without suppressing actionable complaints; the ethics line is written into the row - the gate never blocks a user who insists on reviewing.

R11 - privacy labels. The two-hour diff between the stores' privacy-label forms and the actual data-flow map is the experiment; mismatches found pre-launch are corrections, mismatches found post-launch are misrepresentations, and the two are treated very differently by everyone who might read them.

R12 - the campaign contracts. The marketing commitments are booked against 2026-04-14; the experiment checks whether those contracts carry a slip clause and, if not, renegotiates one while the agency still wants the business. A two-week slip clause is the cheapest insurance the launch calendar can buy.

### 8.5 Register review cadence

<a id="c06-cadence"></a>

The register is reviewed Mondays for thirty minutes in a fixed order: dates within ten days, indicators fired, top three by score. Through February the review also walks the store-calendar checkpoints explicitly - beta submission, RC submission, metadata review - because those dates are the register's real spine and sprint boundaries are not.

Out-of-band triggers: any rejection or metadata rejection from either store, any beta crash-free rate dipping below 99.5 percent, any reply from the tile vendor, and any change to the stores' published review-queue times. A trigger fires into the Monday review the day it is observed; nobody waits for the calendar.

The RC checkpoint gets its own ritual in the last week of March: both stores' rejection checklists re-run against the RC build, on paper, in one hour, with the January rationale notes read aloud against the current behavior. The point is to catch the drift between what was promised to the reviewer and what the build now does.

Retirement discipline: R2, R7, R10, R11 retire or convert by mid-February; R1, R3, R5, R6, R8 retire at the RC checkpoint if their gates pass; R4 and R9 convert into post-launch monitoring rows with named watchers; R12 dies with the campaign contract's signature. The register is closed one calm week after launch, and the two converted rows move into the standing operational register rather than lingering here.

### 8.6 Retirement map and rejected candidates

<a id="c08-retirement-probe"></a>

The retirement map fixes, in advance, how each row is expected to leave the register, with the same divergence rule as every case in this file: an exit that differs from the map gets a sentence in the review log explaining why.

| ID | Expected end | Expected point | Why in one line |
| --- | --- | --- | --- |
| R1 | Mitigated | 2026-03-16 | Risky build submitted early; rationale notes filed; buffer intact |
| R2 | Decided | 2026-01-30 | License answer in writing; cache scheme confirmed or redesigned |
| R3 | Mitigated | 2026-02-27 | Reference-device failures found and fixed or documented |
| R4 | Mitigated (standing monitor) | 2026-03-06 | Field test passed or adaptive sampling shipped; monitor moves to operations |
| R5 | Mitigated | 2026-03-06 | Load rehearsal passed with scaling rules enabled |
| R6 | Mitigated | 2026-02-27 | Conflict corpus tested; per-pair policies recorded |
| R7 | Decided | 2026-02-06 | Featuring criteria in writing; forecast rebuilt on zero-featuring baseline |
| R8 | Mitigated | 2026-02-13 | Rollout rehearsal done; containment time recorded |
| R9 | Mitigated (standing monitor) | 2026-03-13 | Feedback gate live with ethics line; monitoring continues post-launch |
| R10 | Mitigated | 2026-01-30 | Sync contract written; parity tests in CI on both platforms |
| R11 | Mitigated | 2026-02-06 | Privacy labels diffed against the data-flow map; corrections filed |
| R12 | Decided | 2026-02-20 | Slip clause renegotiated into the campaign contracts |

Two candidates were raised in the pre-mortem and deliberately not registered.

| Candidate | Disposition | Reason |
| --- | --- | --- |
| Web product regression while the team focuses on mobile | Cut | Real but owned by the standing operational register, which already watches web SLOs; duplicating it here would dilute ownership |
| App store account compromised or locked | Cut | Below the likelihood bar for this team's controls; the mitigation (recovery contacts, two hardware keys) is a task, not a risk row |

What this case adds to the set is the external-gate pattern: two rows (R1, R2) whose experiments are letters, checklists, and calendar bookings, and whose decision dates exist to buy insurance while insurance is still for sale. Mobile launches fail on calendars more often than on code, and this register spends its cheapest experiments on the calendars first.

## 9. Case 07 - Security-sensitive feature

<a id="case-07-security-feature"></a>

### 9.1 Context

<a id="c07-context"></a>

Vaultline sells incident-management software to mid-size enterprises, and the feature under plan is Delegated Access: tenants can grant granular, time-boxed administrative capabilities to contractors, vendors, and junior staff - "this vendor may restart ingest pipelines for sixty days, and nothing else" - with an audit trail that answers who did what while delegated. It is the most requested feature among the sixty largest customers and the most dangerous thing the company has ever built, because it changes the permission model that every existing feature sits on top of. The SOC 2 surveillance audit falls in May, three enterprise renewals cite Delegated Access in their expansion conversations, and a paid penetration test is booked for the week of 2026-03-16.

The team is Ingrid Strand (security engineering), Dembe Osei (backend), and Clara Ruiz (product), with the platform group reviewing but not staffing the build. The register was seeded by a TPL-08 pre-mortem and by a half-day threat-modeling session whose transcript supplied several rows verbatim; the pre-mortem question was the audit-shaped one: it is June, the feature has shipped, and a customer or the auditor has found a privilege path the team cannot explain - why?

What separates this register from the general run is the shape of its failure surface: most of it is not what the feature does, but what it makes possible that nobody intended. Permission models fail by interaction, not by component - each piece behaves to spec, and a chain through three of them grants something none of them grant alone. That is why the register's experiments lean on enumeration (decision tables, action inventories, chain tests) rather than on testing features one at a time, and why two rows (R7, R9) exist to protect the project from its own momentum.

| Field | Value |
| --- | --- |
| Project window | 2026-01-12 through GA on 2026-04-21; SOC 2 audit week of 2026-05-11 |
| Team | Ingrid Strand (security), Dembe Osei (backend), Clara Ruiz (product) |
| Ranked attributes | Correctness of the permission model first, audit completeness second, admin usability third |
| Hard constraints | Pen test week 2026-03-16; SOC 2 evidence due at audit; three renewals reference the feature |
| Register seeded by | TPL-08 pre-mortem plus a half-day threat-modeling session on the delegation design |
| Register status | Active; reviewed Tuesdays, 30 minutes |

| Speaker | The fear as stated in the pre-mortem | Became row |
| --- | --- | --- |
| Ingrid | A contractor's role interacts with a team role and the chain grants more than either grants alone | R1 |
| Dembe | The audit trail records the UI action but misses the API path that does the same thing | R2 |
| Ingrid | The pen test lands a critical in the launch window and we ship anyway or slip publicly | R3 |
| Dembe | Migrating existing custom roles breaks three years of accumulated tenant weirdness | R4 |
| Clara | An admin grants "manage pipelines" believing it excludes data export, and the vendor exports | R5 |

| Speaker | The fear as stated in the pre-mortem | Became row |
| --- | --- | --- |
| Ingrid | Actions taken while delegated are attributed to the wrong principal, and the trail lies | R6 |
| Clara | "Just also make SSO work for delegatees" arrives mid-build and the trust surface grows quietly | R7 |
| Ingrid | The tokens delegatees hold outlive the delegation and nobody has drilled the revocation path | R8 |
| Dembe | Once the model is migrated, rolling back means reconstructing roles nobody archived | R9 |
| Clara | A rogue delegatee runs wild at 2 a.m. and the runbook for stopping them does not exist | R10 |

### 9.2 The register

<a id="c07-register"></a>

| ID | Risk | L | I | Indicator | Cheapest experiment | Owner | Decision date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | An unintended privilege path exists: a chain through delegation plus existing roles grants capabilities neither grants alone | 3 | 5 | Any allow decision in the chain tests that the decision table does not predict | Model the permission matrix as a decision table; property-test every 3-role chain and count unpredicted allows | Ingrid | 2026-02-13 |
| R2 | The audit trail misses an action class (API path, background job, admin console), breaking the who-did-what promise | 3 | 4 | Any mutation endpoint without a corresponding audit event | Inventory every mutation endpoint against the audit event taxonomy in one afternoon; diff and fix | Dembe | 2026-01-30 |
| R3 | The pen test returns a critical finding inside the launch window | 3 | 4 | Pre-engagement scope call not held by 2026-03-02 | Hold the scope call now; run the internal top-10 attack-class rehearsal against the new surface before their visit | Ingrid | 2026-02-27 |
| R4 | Migrating existing tenants' custom roles to the new model breaks accumulated per-tenant behavior | 4 | 3 | Any migration dry-run breaking more than 1 percent of roles in a tenant | Dry-run the migration on production snapshots of the three largest tenants; count and classify breakages | Dembe | 2026-02-06 |
| R5 | Admins misread delegation scope and grant more than they believe (usability failure with security consequences) | 3 | 3 | Any moderated session where the admin's stated intent differs from the granted scope | Run five moderated sessions: admins grant a vendor the least scope they think the task needs; compare intent to grant | Clara | 2026-02-20 |
| R6 | Actions taken under delegation are attributed to the wrong principal in logs, billing, and the audit UI | 2 | 4 | Any audit record where actor and identity-token subject disagree | Write a two-actor test suite (delegatee acts; assert attribution) before UI polish; run it in CI | Ingrid | 2026-02-13 |
| R7 | Scope creep adds auth-adjacent surface mid-build ("also make SSO work for delegatees") without security review | 4 | 3 | Any auth-adjacent scope addition without a review note in the decision log | Publish the freeze list (what is in this release) and a one-page change rule; count violations weekly | Clara | 2026-02-06 |
| R8 | Delegatee tokens outlive their delegations; revocation is untested and the drill does not exist | 2 | 4 | Any delegation expiring without a verified token-invalidation event | Build the revocation drill: expire a live delegation in staging and prove every token path dies with it | Ingrid | 2026-03-06 |
| R9 | The permission migration is irreversible: rolling back would lose role changes made after migration | 3 | 4 | Any week where the rollback rehearsal has not been re-run after schema changes | Rehearse downgrade on a snapshot after every schema change; prove role data round-trips both directions | Dembe | 2026-02-20 |
| R10 | The incident runbook does not cover a rogue delegatee: nobody knows who revokes what at 2 a.m. | 2 | 3 | Any tabletop participant unable to name the revocation step unprompted | Tabletop the rogue-delegatee scenario for 45 minutes; record every gap as a runbook edit | Ingrid | 2026-03-13 |
| R11 | The new permission checks add latency to hot paths and every request pays for delegation nobody uses | 3 | 3 | p99 delta above 10 ms on read-heavy endpoints after the check lands | Benchmark the check path at 2x realistic role count on a replayed production trace | Dembe | 2026-02-27 |
| R12 | SOC 2 evidence (design docs, threat model, test results) is assembled in the audit week instead of continuously | 3 | 2 | Evidence index less than 60 percent complete at six weeks before audit | Write the evidence index against the auditor's request list now; collect items as they are produced | Clara | 2026-03-20 |

Register notes. R1 is the register's reason for existing and the only impact-5 row: permission chains fail by composition, and the composition tests are the only method in the file that can prove a negative about a combinatorial surface. R2 and R6 are the trail's two halves - coverage (every action recorded) and fidelity (each action attributed correctly) - and both stay separate because their experiments fail differently: coverage fails by omission, which an inventory catches; fidelity fails by substitution, which only two-actor tests catch.

R7 and R9 are self-defense rows. R7 protects the surface from well-meaning additions ("SSO for delegatees" is a whole identity integration wearing a feature request), and its experiment is organizational, in the family of Case 01's R3. R9 exists because security migrations tempt teams into one-way doors: the rollback rehearsal after every schema change is tedious exactly in proportion to how much it would be needed, and its date is placed before the migration window rather than after it.

R12 is the audit twin of Case 10's evidence row, and it scores lower here because Vaultline's auditor is a known quantity with a published request list; the risk is timing, not content.

### 9.3 Top-three deep dives

<a id="c07-deep-dive-1"></a>

R1 - the path nobody modeled. This row carries the register's only 5, and the mechanism deserves precision: the delegation feature does not create a vulnerability by existing - it multiplies the number of role combinations the permission engine must judge, from the set the team designed to the set tenants will construct in practice. The dangerous chains are through interactions: a delegatee granted "manage pipelines" who is also, via an old custom role, a member of a group with export rights, in a tenant where group membership implies billing visibility. Each edge is correct; the path is not.

The experiment is enumeration. Ingrid writes the current permission semantics as a decision table - subject type, grant, role, group, resource class, and the allow/deny verdict - then property-tests every chain of length three against it: for each allow the engine produces, the table must predict the same verdict, and every unpredicted allow is either a bug in the table (the common case) or a bug in the engine (the dangerous one). The cost is four days of Ingrid plus compute that is honestly trivial; what it answers is whether the model's behavior is understood by anyone besides the code that implements it.

The decision it buys is the launch gate: GA is not approved while any unpredicted allow remains unexplained, and every explained chain gets a regression test with the scenario in its name. The indicator is the property-test suite itself, which runs in CI from the week the table exists; the kill criterion is any unpredicted allow discovered in production use, which pauses the migration rollout for all tenants - not just the affected one - because a chain found in one tenant's construction exists in the model, and the model ships to everyone.

<a id="c07-deep-dive-2"></a>

R3 - the pen test is a deadline disguised as a service. The mechanism is calendar: a pen test booked for a week produces findings on that week's schedule, and a critical finding three weeks before GA is a public slip or a shameful launch. The team cannot control what the testers find, but it can control the two variables that matter - scope (what they examine, and whether the delegation surface is in it) and timing (whether the easy findings are already fixed before they arrive).

The experiment is the rehearsal: Ingrid holds the scope call with the testing firm by 2026-03-02, negotiates the delegation surface into scope explicitly, and then runs the firm's own top-ten attack-class checklist against the new surface internally - injection via delegation parameters, confused-deputy flows through the audit API, token replay across revocation boundaries. The cost is three days of Ingrid's time plus the scope call; what it answers is which findings the team can hand themselves before the professionals arrive.

The decision it buys is triage policy agreed in advance: with Clara and the CTO, Ingrid fixes the rule that a critical finding found by the pen test slips the launch, in writing, before the pen test - because the moment the finding exists, the pressure to reinterpret it as "medium, given context" becomes enormous, and a rule made under pressure is a rationalization with a letterhead. The indicator is the scope call date itself; the kill criterion is a critical finding in production use after GA, which re-opens the triage policy question in the worst possible venue.

<a id="c07-deep-dive-3"></a>

R9 - security changes are hard to undo. The migration replaces the role storage and evaluation path tenants currently run on, and the failure it guards against is the quiet one: three weeks after migration, roles have changed, the old model's data is stale or pruned, and "roll back" has become "rebuild from memory." The reason it outranks its scores is the same reversibility asymmetry as Case 03's R4 - the cost of the rehearsal is bounded and known, and the cost of the unrecoverable state is the feature's entire premise.

The experiment is the standing rehearsal: after every schema change to the permission model, Dembe re-runs the downgrade on a fresh production snapshot, verifies that roles round-trip both directions with diff reports, and records the rehearsal result in the migration log. The cost is an hour per rehearsal against a schedule of perhaps six; what it answers is whether the exit door is real on this week's schema, not last month's.

The decision it buys is the migration gate, written per R-PLAN-49: no tenant migrates until the rollback rehearsal has passed on the current schema within the preceding seven days, and the first three tenants are the staging snapshot tenants whose breakage report from R4 doubles as the rehearsal's realism check. The indicator is the rehearsal log's freshness; the kill criterion is any schema change merged without a rehearsal - which freezes the migration, not the build, because building forward while unable to return is precisely the irreversible position this row exists to prevent.

### 9.4 Notes on the remaining rows

<a id="c07-row-notes"></a>

R2 - coverage. The mutation-endpoint inventory is a grep-level afternoon that reliably turns up the forgotten classes: background jobs, the admin console's direct SQL path, and the bulk importer nobody remembers is a writer. The row's date is early because every gap found after GA is a customer conversation instead of a commit.

R4 - migration realism. The three largest tenants are chosen not for size but for weirdness: their custom roles encode years of support-driven exceptions, and if the migration survives them it survives most tenants. The 1 percent breakage threshold is a triage line, not an acceptance line - every breakage still gets classified before the count is read.

R5 - intent versus grant. The moderated sessions are the register's only usability experiment, kept because a misread grant is a security event wearing a UX explanation. The comparison is deliberately blunt: what the admin says the vendor will be able to do, versus what the granted scope actually permits, read aloud in the session.

R6 - fidelity. The two-actor suite (a delegatee acts; the audit record must name the delegatee, the delegation, and the grantor) runs in CI from before UI polish, because attribution bugs discovered late are indistinguishable from attribution bugs that were always there.

R7 - the freeze list. The one-page change rule has one clause that matters: anything touching authentication, token issuance, or identity federation in this release window requires a written security review note before design work starts, not after. The weekly count of violations is the row's whole indicator.

R8 - revocation. The drill is the proof that delegation is actually time-boxed: a live delegation is expired in staging, and every token path - API sessions, webhook credentials, cached authorization decisions - must die with it. The failure this row hunts is the delegation that expires in the database while the token lives on in a cache.

R10 - the runbook. The tabletop is forty-five minutes and produces edits, not insights: who holds the revocation permission at night, what the customer-facing message is, and how the audit trail is preserved during the response. The date sits after GA's candidate build so the runbook describes the thing that will actually be running.

R11 - latency. The benchmark replays a production trace at twice the realistic role count, because permission checks degrade with role count and tenants with four hundred roles exist. The 10 ms p99 line is the budget the feature pays for itself out of; exceeding it forces a cache-design conversation, not an acceptance.

R12 - evidence. The index is a spreadsheet with one row per artifact the auditor's request list names, a status column, and an owner; it is maintained during the build rather than reconstructed before the audit. The row retires when the index is complete, and the index outlives the row as the audit's actual deliverable.

### 9.5 Register review cadence

<a id="c07-cadence"></a>

The register is reviewed Tuesdays for thirty minutes, with the first ten minutes spent on the two standing artifacts: the property-test suite's current pass rate and the rehearsal log's freshness date. Those two numbers are this register's pulse; a review that skips them is a status meeting.

Out-of-band triggers: any unpredicted allow from the chain tests, any audit event added or removed by a diff, any scope addition touching the freeze list, any pen-test finding (including preliminary ones shared early), and any revocation failure in staging. Security rows fire loudly and often; the review's job is to keep the firing cheap.

The pen-test week itself suspends the normal cadence: the review runs daily for twenty minutes while findings arrive, with triage per the pre-agreed policy and no re-scoring debates until the week is over. Re-scoring a live finding is how severity becomes negotiable.

Retirement discipline: R2, R4, R7 retire by their February dates; R1, R3, R6, R9 retire at or before GA if their gates pass; R5, R8, R10, R11, R12 convert into standing artifacts (usability baseline, revocation drill, runbook, benchmark, evidence index) owned by named people. Security registers end with more survivors than most, because their rows describe obligations rather than questions - the honest end state here is five converted rows, and the conversion is the success.

### 9.6 Retirement map and rejected candidates

<a id="c09-retirement-probe"></a>

The retirement map fixes, in advance, how each row is expected to leave the register, under the same divergence rule as every case in this file.

| ID | Expected end | Expected point | Why in one line |
| --- | --- | --- | --- |
| R1 | Mitigated (standing gate) | 2026-02-13 | Chain tests in CI; zero unexplained allows; GA gate tied to the suite |
| R2 | Mitigated | 2026-01-30 | Mutation inventory complete; audit taxonomy covers every writer |
| R3 | Mitigated | 2026-02-27 | Scope call held; internal rehearsal run; triage policy signed |
| R4 | Mitigated | 2026-02-20 | Three tenant snapshots migrated in dry-run; breakages classified |
| R5 | Mitigated (baseline kept) | 2026-02-27 | Five sessions run; scope wording revised; baseline kept for future grants |
| R6 | Mitigated | 2026-02-13 | Two-actor suite in CI; attribution asserted everywhere |
| R7 | Decided | 2026-02-06 | Freeze list published; change rule adopted; violations at zero |
| R8 | Mitigated (drill kept) | 2026-03-06 | Revocation drill passed; drill scheduled quarterly |
| R9 | Mitigated (standing gate) | 2026-02-20 | Rollback rehearsal green on current schema; migration gate live |
| R10 | Mitigated | 2026-03-13 | Tabletop run; runbook edited; night-revocation owner named |
| R11 | Mitigated | 2026-02-27 | Benchmark under 10 ms p99 at 2x role count |
| R12 | Mitigated | 2026-03-20 | Evidence index complete and maintained; audit week is a formality |

Two candidates were raised in the threat-modeling session and deliberately not registered.

| Candidate | Disposition | Reason |
| --- | --- | --- |
| Insider threat from a Vaultline employee abusing delegation tooling | Cut | Addressed by the existing access-control and audit program; a register row without a project-scoped experiment would be a policy restatement |
| Quantum-era cryptography upgrades | Cut | No decision in this project's horizon depends on it; recording it would be the calendar version of a diary entry |

What this case adds to the set is enumeration as the cheapest experiment family: decision tables, endpoint inventories, and chain tests cost days and buy proofs about combinatorial surfaces that feature-by-feature testing cannot reach. The second addition is the pre-agreed triage rule - decisions about severity made before the finding exists are decisions; the same decisions made after are negotiations.

## 10. Case 08 - Team scaling event

<a id="case-08-team-scaling"></a>

### 10.1 Context

<a id="c08-context"></a>

Pinewheel makes appointment-scheduling software for dental practices, and it is a company of eight engineers about to become a company of fourteen in one quarter: six hires (three senior, three mid-level) start across January and February, and Grace Ito joins as the first engineering manager, the first person whose full-time job is the team rather than the roadmap. The product is a mature Rails monolith with one genuinely hard subsystem - the scheduling engine, whose conflict rules encode eleven years of dentistry-specific exceptions - and a billing integration that two people understand deeply. The plan for the quarter promises the same feature velocity as last quarter, which is the number every other plan in the company is built on.

The team is Owen Marsh (CTO), Grace Ito (manager), and senior engineers Lena Brandt and Miguel Santos; the six incoming engineers arrive as named individuals but the register treats them as a population, because at this stage their individual differences matter less than the systemic forces acting on all of them. The register was seeded by a TPL-08 pre-mortem run with the uncomfortable question: it is July, the six hires are gone or checked out, the roadmap slipped anyway, and nobody can say what the quarter actually bought - why?

Scaling-event registers differ from feature registers in a way worth naming: the risks are almost entirely about rate and ratio rather than about artifacts. Nothing new is being built; the danger is that the team's throughput, knowledge density, and decision capacity fall faster than headcount rises, which is Brooks's Law (LAW-P-03) stated as arithmetic rather than as proverb. The experiments in this register are therefore measurements and capacity plans, and the cheapest ones are spreadsheets, which is why several dates sit before the first hire's start date - the quarter's fate is largely decided by what Owen and Grace do before anyone new walks in.

| Field | Value |
| --- | --- |
| Project window | 2026-01-05 through 2026-06-30 (the scaling quarter and its settling period) |
| Team | Owen Marsh (CTO), Grace Ito (manager), Lena Brandt and Miguel Santos (senior), six incoming engineers |
| Ranked attributes | Hiring-bar integrity first, senior capacity protection second, knowledge circulation third |
| Hard constraints | Offer letters signed for all six; Grace starts 2026-01-05; Q2 roadmap committed to sales |
| Register seeded by | TPL-08 pre-mortem plus a review of the last time the team grew (two hires, 2023) |
| Register status | Active; reviewed Wednesdays, 30 minutes |

| Speaker | The fear as stated in the pre-mortem | Became row |
| --- | --- | --- |
| Owen | The quarter's plan assumed six full-time engineers and will get perhaps three effective ones | R11 |
| Grace | New hires sit idle for weeks because nobody owns their first month and the docs are fiction | R1 |
| Lena | Miguel and I spend the quarter answering questions instead of building, and the roadmap still slips | R6 |
| Owen | The billing integration lives in two heads, and both of them are now busy onboarding | R3 |
| Grace | Six new people bond with each other, form a subgroup, and learn the codebase's folklore instead of its reality | R10 |
| Miguel | Everyone brings their old company's rituals and we spend the quarter arguing about process | R4 |

| Speaker | The fear as stated in the pre-mortem | Became row |
| --- | --- | --- |
| Grace | Pull requests queue behind two reviewers and cycle time quietly doubles | R2 |
| Owen | The req is open and the pipeline is thin, so the bar bends to fill the seat | R5 |
| Lena | Three ORMs, two test styles, and a codebase that reads like it was written by three companies | R9 |
| Grace | The new timezone cluster gets decisions made over lunch they did not attend | R8 |
| Owen | One team of fourteen forms instead of two teams of seven, and coordination cost grows quadratically | R7 |
| Grace | Every decision queues behind me because I have not written down what I actually decide | R12 |

### 10.2 The register

<a id="c08-register"></a>

| ID | Risk | L | I | Indicator | Cheapest experiment | Owner | Decision date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | New hires idle or churn early because onboarding is oral tradition: no setup path, no runbook, no first-task ladder | 4 | 3 | Any new hire's time-to-first-merged-PR above five working days | Have the first hire onboard the second using written material only; time it; fix what they got stuck on | Grace | 2026-02-06 |
| R2 | Pull-request review latency doubles as volume grows, and cycle time balloons across the whole team | 4 | 3 | Median review-wait above 12 hours for two consecutive weeks | Measure review-wait percentiles today; install a rotation with a 4-working-hour budget; re-measure at four weeks | Owen | 2026-01-30 |
| R3 | Institutional knowledge dilutes: the billing integration lives in two heads that onboarding is about to occupy | 3 | 4 | Any billing question only Lena or Miguel can answer | Run a write-the-wiki sprint: one non-owner documents the billing module from a walkthrough; owner verifies | Owen | 2026-02-20 |
| R4 | Process cargo cult: rituals imported from previous employers land without need and tax the whole team | 3 | 2 | Any adopted ritual nobody can name the problem it solves | One-page process budget: each proposed ritual states the problem it addresses; two-sprint trial, then a vote | Grace | 2026-02-13 |
| R5 | The hiring bar bends under headcount pressure and one weak hire consumes senior capacity for a quarter | 3 | 4 | Any offer extended without the full scorecard completed | Write the scorecard and work-sample exercise before the next req opens; use it on the next three candidates even if it slows offers | Owen | 2026-01-23 |
| R6 | Mentoring load halves senior throughput for the quarter and the committed roadmap slips anyway | 4 | 3 | Either senior's completed-slice rate below 60 percent of last quarter's | Re-forecast the quarter counting mentoring as 30 percent of senior capacity; renegotiate one milestone now | Owen | 2026-01-23 |
| R7 | Team topology is wrong: one fourteen-person team rather than two seven-person teams, and coordination cost grows superlinearly | 3 | 3 | Cross-team meeting count above 8 per week, or any feature needing three teams | Draft two topologies; estimate weekly coordination cost of each against the actual Q2 work; decide and record | Grace | 2026-02-27 |
| R8 | The new timezone cluster becomes second-class: decisions made in the room, context arriving secondhand | 3 | 3 | Any decision recorded without a written artifact two weeks running | Run two weeks async-first (decision artifacts mandatory); measure participation and decision latency by location | Grace | 2026-03-06 |
| R9 | Engineering standards diverge as newcomers bring their conventions, and the codebase fragments | 4 | 2 | Style-violation review comments rising week over week; a second ORM appearing | Write the engineering handbook v0 (ten rules maximum) in one afternoon; lint everything that can be linted | Lena | 2026-02-06 |
| R10 | The hiring cohort bonds as a subgroup and learns folklore instead of the codebase; circulation stalls | 2 | 2 | Buddy pairs unchanged after week four; subgroup-exclusive lunch patterns in the survey | Rotate buddy assignments across the cohort at week four; run a six-question survey and read it in review | Grace | 2026-03-20 |
| R11 | The quarter's dates assume instant capacity and ignore the ramp curve; the roadmap slips and sales finds out late | 4 | 3 | Any commitment still sized at full capacity after the ramp re-forecast | Re-forecast Q2 at 50/75/100 percent ramp per hire cohort; renegotiate the one most-at-risk milestone now | Owen | 2026-01-23 |
| R12 | The new manager becomes a decision bottleneck: coordination concentrates in one inbox and queues grow | 3 | 3 | More than ten items waiting on Grace, or decision latency above two days | Write the decision-rights matrix (what Owen keeps, Grace owns, teams own); test it on the next five decisions | Owen | 2026-02-13 |

Register notes. The priority order reads: R6 and R11 first, because they are the quarter's actual arithmetic and both are decided before the hires arrive; then R5 and R3, whose consequences outlast the quarter; then the circulating risks. R6 and R11 are the same calculation read from two directions - capacity lost to mentoring, capacity not yet gained from hiring - and they stay separate because their indicators live in different places (senior throughput versus commitment sizing) and merging them produces one number nobody trusts.

R5 is the register's most asymmetric row: the cost of bending the bar is a year long, and the cost of holding it is two weeks of slower pipeline. The experiment costs an afternoon of writing; the discipline costs the part of Owen that wants the seats filled, which is why the decision date predates the pipeline pressure.

R4 and R9 look like culture rows and are scored low on impact on purpose: most convention friction is cosmetic, and the register refuses to inflate it. They stay because both are cheap to redirect in February and expensive to unwind in June - a second ORM is a two-week argument in February and a two-quarter migration in October.

### 10.3 Top-three deep dives

<a id="c08-deep-dive-1"></a>

R6 - the mentoring tax. This row leads the register because it is the load-bearing assumption failure: the quarter's plan treats six hires as capacity arriving on schedule, while the truth is that the people who make them productive are removed from the roadmap at nearly the same rate. The mechanism is concentrated on the two seniors: mentoring, pairing, and review are not overhead on top of Lena's and Miguel's work; they displace it, and the displacement is invisible in a plan that counts heads.

The experiment is the re-forecast. Owen rebuilds the Q2 plan counting each senior at 70 percent effective capacity for the quarter (the 30 percent being mentoring, pairing, and the review rotation), each mid-level hire at a 50/75/100 percent ramp across their first three months, and the three senior hires at 80 percent. The output is a plan with a number in it, not a hope with a vibe; the cost is one afternoon of arithmetic against the existing slice list.

The decision it buys is the negotiation, held while it is still a forecast rather than a miss: Owen takes the re-forecast to sales and the CEO in January and moves the one milestone the numbers cannot support, instead of explaining in May why the quarter under-delivered by a person and a half. The indicator is each senior's completed-slice rate, read at the Wednesday review against the 60 percent line; the kill criterion is a second consecutive week below the line, which triggers the pre-agreed move - scope leaves the quarter, not quality, because the whole point of the January negotiation was to make scope the release valve.

<a id="c08-deep-dive-2"></a>

R11 - capacity that has not arrived yet. This row is R6's twin on the demand side, and it ranks because its failure compounds: every commitment sized against instant capacity is a commitment that fails loudly in public, and the failure lands at the end of the quarter when there is no calendar left to recover in. The mechanism is the ramp curve nobody drew - a mid-level hire in an unfamiliar domain is roughly half an engineer for six weeks, and no plan in the company currently says so.

The experiment is the same re-forecast R6 runs, and the register says so explicitly: the two rows share one spreadsheet, one afternoon, and one conversation with sales, because running two capacity conversations with the same audience in the same month is how a team discovers its plan has two versions. The cost is therefore counted once; what it answers is whether the quarter's commitments survive contact with arithmetic.

The decision it buys is which milestone moves. Owen's rule for the negotiation is written into the row: the milestone with the most schedule slack moves first, the one with the most revenue attached moves last, and the choice is recorded in the plan with the re-forecast attached, so that June's argument is with the January document rather than with Owen. The indicator is any commitment still sized at full capacity after the re-forecast date; the kill criterion is the first commitment that misses while having been sized at full capacity - which re-opens the entire sizing method, not just the one milestone.

<a id="c08-deep-dive-3"></a>

R3 - the billing module knows things the wiki does not. This row's impact of 4 comes from what the billing integration actually is: the one subsystem where a wrong number is a legal event, whose behavior is governed by eleven years of payer quirks, refund edge cases, and two migration eras, none of which exist in writing. Lena and Miguel hold it between them, and both are about to spend the quarter with less focused time than they have ever had - the risk is not that the knowledge leaves the company, but that it becomes unavailable exactly when six newcomers generate billing questions.

The experiment is the write-the-wiki sprint, run as a specific ceremony rather than a hope: one non-owner (the first senior hire, deliberately, because the newest reader is the best test of the writing) documents the billing module from a recorded two-hour walkthrough, writes the invariant list and the edge-case catalog, and Miguel verifies every claim. The cost is three days split across two people; what it answers is whether the knowledge survives being read by someone it did not live in.

The decision it buys is the bus-factor gate: after the sprint, any billing question the document answers without an owner is resolved by the document, and questions it cannot answer are added to it the week they arise. The indicator is any billing question only Lena or Miguel can answer - counted honestly at the Wednesday review - and the kill criterion is two consecutive months with a nonzero count, which escalates the documentation from sprint to standing work, because a subsystem whose knowledge cannot survive a busy quarter is a subsystem with a standing risk, not a completed task.

### 10.4 Notes on the remaining rows

<a id="c08-row-notes"></a>

R1 - the first hire teaches the onboarding. The experiment inverts the usual order: the first hire's struggles become the written path the next five use, and time-to-first-merged-PR becomes a tracked number with a five-day bar. Grace owns it because onboarding is the manager's product.

R2 - the review rotation. The measurement today matters more than the rotation tomorrow: the team does not currently know its own review latency, and the four-hour budget is a hypothesis the four-week re-measurement tests. The row's quiet success condition is that nobody notices the rotation working.

R4 - the process budget. The one-pager's rule is directional: a ritual must name the problem it addresses, and the team votes after a two-sprint trial. This does not ban rituals; it makes their adoption cost visible, which is all a scaling team can afford.

R5 - the scorecard. The work-sample exercise is drawn from the actual codebase (a real scheduling edge case, sanitized), scored against a written rubric by two interviewers independently, and the full scorecard is completed before any offer conversation. The date is the earliest in the register for a reason.

R7 - the topology question. Two candidate topologies (one team, two teams split by product area) are estimated against the actual Q2 work rather than against abstract principles; the coordination-cost estimate counts meetings, cross-team dependencies, and shared queues. The decision is recorded with its arithmetic per R-PLAN-53.

R8 - the timezone inversion. Two weeks of async-first - decision artifacts mandatory, meetings recorded, no decision made in a room only half the team occupies - is the experiment; the measurement is participation and latency by location, and the two-week bound keeps the policy from becoming permanent before it earns it.

R9 - the handbook v0. Ten rules maximum, written in one afternoon, linted where possible: the constraint is deliberate, because a forty-page standard is a document nobody follows and a ten-rule page is a document people can be asked about in review.

R10 - the cohort rotation. Buddy reassignment at week four and a six-question survey at week six are the whole experiment; the row scores low because its worst case is slow circulation, not damage - but the survey's free-text field is read at the review, because attrition announces itself in prose before it announces itself in resignations.

R12 - the decision-rights matrix. Three columns (Owen keeps, Grace owns, teams own), five real decisions as the test set, and one honest revision after them. The row exists because the default failure of a first manager is to become the queue, and the matrix is the cheapest structural alternative to it.

### 10.5 Register review cadence

<a id="c08-cadence"></a>

The register is reviewed Wednesdays for thirty minutes, in fixed order: dates within ten days, indicators fired, top three by score. Through January the review happens weekly without exception; from March it moves to biweekly, because by then the systemic rows have either become structural or retired, and weekly attention on them turns into commentary.

Out-of-band triggers: any resignation or extended absence (a senior's unavailability re-opens R3 and R6 immediately), any offer extended without a completed scorecard, any review-latency week above the bar, and any decision made in a room that half the team was not in. The last trigger exists because R8's failure mode is invisible by design.

The half-quarter checkpoint (2026-03-11) re-runs the capacity re-forecast with actual ramp data from the first cohort, replacing estimates with measurements; the second re-forecast is where the quarter's plan stops being a forecast and becomes a record, and the Wednesday review treats it as the register's most important single input.

Retirement discipline: R5, R6, R11 retire or convert by their January-February dates; R1, R2, R3, R9, R12 retire by the half-quarter checkpoint if their numbers hold; R4, R7, R8, R10 run their experiments and leave as decided. The expected end state is a register with no survivors - the point of a scaling-event register is that it ends, and a scaling risk that persists past two quarters is no longer an event but a structure, which belongs in the standing operational register instead.

### 10.6 Retirement map and rejected candidates

<a id="c08-exit-map"></a>

The retirement map fixes, in advance, how each row is expected to leave the register, under the same divergence rule as every case in this file.

| ID | Expected end | Expected point | Why in one line |
| --- | --- | --- | --- |
| R1 | Mitigated | 2026-02-27 | First hire onboarded the second on written material; path fixed; five-day bar tracked |
| R2 | Mitigated | 2026-02-27 | Rotation installed; latency re-measured under the bar for two weeks |
| R3 | Mitigated | 2026-03-06 | Billing module documented by a non-owner; verified; bus-factor gate live |
| R4 | Decided | 2026-03-06 | Process budget trialed and adopted; ritual count stable |
| R5 | Mitigated (permanent rule) | 2026-01-23 | Scorecard and work-sample in use; the rule outlives the row |
| R6 | Decided | 2026-01-23 | Re-forecast accepted; senior capacity protected; scope release valve agreed |
| R7 | Decided | 2026-02-27 | Topology chosen with recorded arithmetic |
| R8 | Decided | 2026-03-20 | Async-first experiment read; policy adopted or rejected with numbers |
| R9 | Mitigated | 2026-02-27 | Handbook v0 shipped; lint rules enforcing the lintable half |
| R10 | Mitigated | 2026-04-03 | Buddy rotation done; survey read; circulation restored |
| R11 | Decided | 2026-01-23 | Milestone renegotiated against the ramp curve; sizing method fixed |
| R12 | Mitigated | 2026-02-27 | Decision-rights matrix tested on five real decisions and revised |

Two candidates were raised in the pre-mortem and deliberately not registered.

| Candidate | Disposition | Reason |
| --- | --- | --- |
| Office space and equipment logistics for six new desks | Cut | Operational, scheduled, and owned by the office manager; nothing about it is uncertain, so it is a task list, not a risk |
| Salary-band compression discovered during hiring | Merged into R5 | It acts on the project only through the hiring bar, which the row already owns; a second row would split one decision across two owners |

What this case adds to the set is arithmetic as the cheapest experiment: the register's two most consequential rows are resolved by one spreadsheet afternoon held before the hires arrive, and their decision dates exist to force the negotiation while it is still a forecast. Scaling events are decided in January; the rest of the quarter is documentation.

## 11. Case 09 - Legacy modernization

<a id="case-09-legacy-modernization"></a>

### 11.1 Context

<a id="c09-context"></a>

Cobbleworks sells software and services to trade printers, and its product core is Printbench, a fifteen-year-old ColdFusion monolith that runs order entry, estimating, job scheduling, and invoicing for 340 print shops. The modernization project extracts order entry - the module with the highest change pressure and the worst defect rate - into a new service, following the strangler approach and the anti-corruption-layer guidance in the patterns catalog, with the extraction path documented as Case 10 of the planning case library. The constraint that shapes everything: Printbench keeps running the whole time. There is no rewrite window, no freeze, and no second team; the three-person project team extracts order entry while the other modules keep evolving underneath them.

The team is Hana Novak (lead), Dmitri Sokolov (data and platform), and Wren Castellanos (engineer); the specification authority is not on the team at all but in the company's operations group, where Marlies Verhoeven and Bert Jansen between them hold twenty-six years of Printbench behavior in their heads and regard the project with the wary courtesy of people who have watched three modernization attempts arrive and none finish. The register was seeded by a pre-mortem and by a two-day dependency audit of the codebase, which is why the rows speak in counted facts (modules, stored procedures, consumers) rather than in unease.

The register's distinguishing pressure is that the legacy system is correct: every rule in it exists because a print shop needed it, and the project's hardest engineering problem is not writing the new service but preserving behavior that was never written down. That is why the top rows are about discovering and verifying behavior rather than about building, and why the cheapest experiments in this register are all comparison experiments - running old and new side by side and diffing what they do.

| Field | Value |
| --- | --- |
| Project window | 2026-01-12 through order-entry cutover completion 2026-06-30 |
| Team | Hana Novak (lead), Dmitri Sokolov (data/platform), Wren Castellanos (engineer) |
| Ranked attributes | Behavior fidelity first, cutover reversibility second, delivery pace third |
| Hard constraints | Printbench runs unfrozen throughout; ops group's time is the only spec source; no second team exists |
| Register seeded by | TPL-08 pre-mortem plus a two-day dependency audit of the monolith |
| Register status | Active; reviewed Thursdays, 30 minutes, per-extraction |

| Speaker | The fear as stated in the pre-mortem | Became row |
| --- | --- | --- |
| Hana | Orders process fine in demos and diverge on real jobs with the weird stock and the old estimates | R1 |
| Dmitri | Integrity lives in stored procedures nobody has inventoried, and the new service violates it on day one | R2 |
| Wren | We picked the most entangled module first and the strangler strangles us instead | R3 |
| Marlies | Nobody asked us, we find out at cutover, and the shop floor pays for it | R5 |
| Dmitri | The temporary sync becomes permanent infrastructure with a forward mailbox and no exit plan | R7 |
| Hana | Every extraction re-opens settled product questions and the migration becomes a rewrite | R10 |

### 11.2 The register

<a id="c09-register"></a>

| ID | Risk | L | I | Indicator | Cheapest experiment | Owner | Decision date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | Hidden business rules surface as production discrepancies after cutover: the new service is behaviorally wrong on real orders | 5 | 4 | Any order where new and old disagree on price, status, or priority in shadow comparison | Shadow-run the new service on 30 days of real orders; diff outputs; classify every mismatch by cause | Hana | 2026-02-20 |
| R2 | Integrity rules live only in stored procedures and triggers; the new service violates them silently | 4 | 4 | Any new-service write path lacking a corresponding procedure in the inventory | Inventory every trigger and procedure touching orders; write the invariant list; test each in the new service | Dmitri | 2026-01-30 |
| R3 | The extraction order is wrong: the first module is the most entangled, progress stalls, and the program loses sponsorship | 3 | 4 | Any module's fan-in count above 30 when extraction starts | Finish the dependency audit (fan-in/fan-out per module) and re-rank the extraction order by measured coupling | Wren | 2026-01-16 |
| R4 | The dual-run period doubles cost and confuses users who see two order-entry UIs | 3 | 2 | Support tickets mentioning "which screen" above 5 per week during dual-run | Route one internal pilot group through the new UI for a week; count their tickets and confusion points | Hana | 2026-03-06 |
| R5 | The legacy experts' knowledge is rationed by goodwill, and objections arrive late as resistance instead of early as information | 4 | 3 | Any extraction starting without a signed-off rules review from Marlies or Bert | Buy their time explicitly: four scheduled hours per week, objections converted into test cases same-day | Hana | 2026-02-06 |
| R6 | Report and export consumers (finance feeds, shop-floor printouts) break when the shape changes underneath them | 3 | 3 | Any export consumer without a confirmed test against the new path | Enumerate export consumers; run one month of real exports through the new path in staging; diff row-level | Wren | 2026-02-27 |
| R7 | The temporary sync becomes permanent: the "two-week" forward mailbox is load-bearing by spring with no exit plan | 4 | 3 | Weeks since the sync was "two weeks from removal" above six | Write the decommission plan (what is deleted, when, by whom) before the first extraction ships; get the date signed | Dmitri | 2026-03-13 |
| R8 | The new service is slower than the monolith for the same order flow, and cutover makes the whole shop feel it | 3 | 3 | Any hot-path benchmark where the new service exceeds the old by more than 20 percent | Benchmark the five hottest flows old versus new on production-shaped data before the pilot | Dmitri | 2026-02-13 |
| R9 | The team reads new code fluently and legacy code poorly; triage and diagnosis in Printbench slow down | 3 | 2 | Any legacy defect taking more than two days to diagnose during the project | Run the legacy walkthrough series: two recorded sessions with the experts; pair on the triage rota | Wren | 2026-02-06 |
| R10 | Scope balloons from extraction into rewrite: every preserved quirk becomes an argument about the future | 3 | 4 | Any behavior exception request per week during extraction | Freeze scope to behavior-identical with a written exception process; count exceptions weekly | Hana | 2026-01-30 |
| R11 | Historical order backfill into the new store introduces subtle corruption that surfaces months later | 2 | 4 | Any checksum mismatch above zero in backfill verification | Verify a 1 percent checksum sample of the backfill; quarantine mismatches rather than guessing | Dmitri | 2026-03-20 |
| R12 | The platform choice for the new service is settled by enthusiasm rather than fit, and the extraction pays for it for years | 2 | 3 | Any platform argument exceeding one meeting, or any choice without a recorded decision | Run the patterns catalog's fashion tests against the ranked attributes; record the decision per R-PLAN-53 | Wren | 2026-01-16 |

Register notes. R1 is the register's only likelihood-5 row and tops it accordingly: in a behavior-preservation project, divergence is the default outcome, and the shadow comparison exists to make it visible rather than probable. R3 and R12 are the program's two early decisions, both dated before any extraction code is written, because both are cheap to fix now and expensive to notice in March.

R5 is the register's most human row and is scored without euphemism: the operations group's goodwill is currently the only specification source, and goodwill degrades under exactly the pressure this project creates. The experiment - buying four scheduled hours a week - is the cheapest contract the project will ever sign, and its date is early because objections converted into test cases in February are the project's best asset.

R10's freeze is deliberately strict, and the register says why: a behavior-identical extraction with an exception process is a program; a rewrite with a migration schedule is a wish. The exceptions themselves are not forbidden - they are counted, because a rising count is the indicator that the program has quietly changed its mind.

### 11.3 Top-three deep dives

<a id="c09-deep-dive-1"></a>

R1 - the rules that live in code, not docs. The likelihood of 5 is not pessimism; it is the audit's finding restated: the two-day dependency pass surfaced four rules in order entry that exist nowhere but in the code, including a priority-override behavior whose comment cites a customer who changed their name in 2019. A system this old has accumulated behavior the way a shoreline accumulates debris, and the new service will reproduce the code while missing the intent unless the intent is recovered by comparison.

The experiment is the shadow run: Hana instruments the new service to receive a copy of every real order for thirty days, computes price, status, and priority alongside Printbench, and diffs the outputs nightly. Every mismatch is classified the same day - new-service bug, unrecovered rule, intentional change with a recorded exception, or benign difference - and the classification counts are the project's real progress metric, more honest than modules-extracted because it measures fidelity rather than activity. The cost is roughly a week of instrumentation plus nightly triage for a month, which is the cheapest possible price for the only evidence that matters in a behavior-preservation project.

The decision it buys is the cutover gate: order entry cuts over per-customer only when that customer's shadow diff has been at zero unexplained mismatches for two consecutive weeks, per R-PLAN-49's gate discipline on irreversible steps. The indicator is the nightly mismatch count by class; the kill criterion is any unexplained mismatch discovered in production after cutover, which pauses the rollout schedule - not to fix the one order, but because a production mismatch means the shadow comparison has a blind spot, and the blind spot is the finding.

<a id="c09-deep-dive-2"></a>

R2 - integrity enforced by accident. The mechanism is architectural archaeology: fifteen years of stored procedures and triggers have become the database's immune system, rejecting over-allocations, orphaned line items, and impossible date sequences - and none of it appears in any specification the new team can read. The new service, backed by the same database, will pass its own tests and violate an invariant the first time a code path skips the procedure layer.

The experiment is the inventory: Dmitri walks every trigger and procedure touching the orders tables, writes each one as a testable invariant sentence ("an order's total can never decrease after approval," "a job cannot be scheduled before its stock arrives"), and implements each invariant explicitly in the new service with a test that would have caught its violation. The cost is four days of Dmitri's time, and the invariant list becomes the most valuable document the project produces - it is the first written specification of what the database has been quietly enforcing since 2011.

The decision it buys is the write-path rule: no new-service write path ships until every inventory invariant it touches has an explicit implementation and a test, and the inventory itself is re-run after any schema change to the orders tables. The indicator is any write path lacking a corresponding inventory entry; the kill criterion is an integrity violation discovered in production data, which triggers a full re-inventory and an audit of backfilled rows, because a violated invariant means the immune system was bypassed somewhere the inventory did not look.

<a id="c09-deep-dive-3"></a>

R7 - the temporary that becomes load-bearing. The mechanism is the one every strangler project knows and none escapes by knowing it: the extraction needs a forward mailbox to move order events from Printbench into the new service during dual-run, the mailbox is written in a week with the honest label "temporary," and two years later it is on the critical path of every order with nobody who remembers why it looks the way it does. The risk is not building the sync - the sync is necessary - but building it without an exit plan, which converts an extraction tool into permanent infrastructure by default rather than by decision.

The experiment is the decommission plan, written before the first extraction ships: what the sync is replaced by (the new service's own event stream, once order entry owns its writes), what the cutover-completion date is, who signs the removal, and what happens to the mailbox's history. The cost is one afternoon and one signature; what it answers is whether the program has an end state or only a direction, which is the difference between a strangler and a parasite.

The decision it buys is the removal gate: the sync's decommission date is signed by Hana and the operations lead and recorded in the plan, and the register's retirement rule for this row is explicit - the row retires when the sync is deleted, not when the plan is written, because a plan without a deletion is the exact failure the row describes. The indicator is the "weeks since two weeks from removal" count, reviewed Thursdays with gallows humor and full seriousness; the kill criterion is the count crossing twelve, which escalates the removal to the program steering conversation, because a temporary that outlives a quarter of excuses has become architecture.

### 11.4 Notes on the remaining rows

<a id="c09-row-notes"></a>

R3 - the coupling map. The dependency audit's fan-in and fan-out counts are the extraction order's actual input; order entry currently reads as the correct first target, but the counts have the final word, and the register dates the decision before any extraction work so that the ordering is a measurement rather than a preference.

R4 - dual-run friction. The internal pilot group (the support team itself, who file tickets on their own confusion with professional precision) routes through the new UI for a week; the row's low impact score reflects that the friction is real but bounded, and the experiment's value is the confusion map more than the ticket count.

R5 - the knowledge contract. Four scheduled hours per week, booked in the calendar, with a standing agenda: review the extraction's current rule list, convert objections to test cases, and identify what Marlies and Bert cannot answer (which is itself a finding). The row succeeds when objections arrive in February as test cases instead of in May as resistance.

R6 - the export census. Every report and export consumer is enumerated, contacted, and tested against the new path with a month of real data in staging; the row's date sits before the first customer cutover because exports are where shape changes surface last and hurt most.

R8 - performance parity. The five hottest flows are benchmarked old against new on production-shaped data; the 20 percent line is the cutover bar, because a shop floor that feels the new service being slower will attribute every subsequent problem to the migration, deserved or not.

R9 - the walkthrough series. Two recorded sessions with Marlies and Bert, structured around the order lifecycle, give the team enough legacy literacy to triage Printbench defects during the project without pulling the experts into every investigation. The pairing rota makes the literacy stick.

R10 - the freeze. Behavior-identical means identical: same validations, same defaults, same quirks, including the ones everyone wants to fix. The exception process (one paragraph, one counter per week) keeps the program honest about what it is actually doing.

R11 - the backfill check. Historical orders are backfilled with checksums computed on a 1 percent sample and mismatches quarantined, because a corrupted historical order surfaces months later as an invoice dispute, which is the most expensive possible way to learn about a data bug.

R12 - the platform decision. The fashion tests from the patterns catalog, run against the project's ranked attributes, in one meeting, recorded per R-PLAN-53: the extraction's platform is a fifteen-year commitment made by three people in a hurry, which is exactly when R-PLAN-59's anti-relitigation rule earns its keep.

### 11.5 Register review cadence

<a id="c09-cadence"></a>

The register is reviewed Thursdays for thirty minutes, per-extraction: each review opens with the current extraction's shadow-diff count and closes with the next extraction's readiness against the coupling map. The mismatch count is the register's pulse, and a review without it is a status meeting.

Out-of-band triggers: any unexplained shadow mismatch that survives two triage days, any new stored procedure or trigger appearing in the inventory diff, any exception-count week above three in R10, and any week where the experts' four hours did not happen. The last trigger is deliberately personal: the knowledge contract failing silently is how R5's risk materializes.

The cutover per customer gets a five-minute pre-flight (that customer's shadow diff, invariant coverage, export tests) and a five-minute post-flight (mismatch count, support tickets, rollback readiness), and the register review reads those records in aggregate rather than re-litigating individual cutovers.

Retirement discipline: R3 and R12 retire by mid-January as decided; R2, R5, R9, R10 retire by the end of February as mitigated; R1, R6, R8 retire per the cutover gates; R7 retires only when the sync is deleted; R4 and R11 retire at dual-run's end. The register ends when the mailbox is gone, and that is the intended poetry: a modernization register's last row is the decommissioning of its own scaffolding.

### 11.6 Retirement map and rejected candidates

<a id="c09-exit-map"></a>

The retirement map fixes, in advance, how each row is expected to leave the register, under the same divergence rule as every case in this file.

| ID | Expected end | Expected point | Why in one line |
| --- | --- | --- | --- |
| R1 | Mitigated (standing gate) | 2026-03-20 | Shadow diff at zero unexplained mismatches per customer before their cutover |
| R2 | Mitigated | 2026-02-06 | Invariant list complete; every new write path implements and tests its invariants |
| R3 | Decided | 2026-01-16 | Extraction order re-ranked by measured coupling; recorded per R-PLAN-53 |
| R4 | Mitigated | 2026-03-13 | Pilot confusion map produced; dual-run UX decisions recorded |
| R5 | Mitigated | 2026-02-06 | Four-hour weekly contract running; objections arriving as test cases |
| R6 | Mitigated | 2026-03-06 | Export census complete; consumers tested against the new path |
| R7 | Mitigated (until deletion) | 2026-06-30 | Decommission plan signed; the row dies when the sync is deleted |
| R8 | Mitigated | 2026-02-13 | Five hot flows benchmarked; 20 percent line met or architecture fix chosen |
| R9 | Mitigated | 2026-02-06 | Walkthrough series recorded; triage rota pairing in place |
| R10 | Mitigated | 2026-01-30 | Freeze adopted with exception process; count stable at zero-to-one |
| R11 | Mitigated | 2026-03-27 | Checksum sample verified; quarantines resolved or accepted |
| R12 | Decided | 2026-01-16 | Platform chosen via fashion tests; decision record signed |

Two candidates were raised in the pre-mortem and deliberately not registered.

| Candidate | Disposition | Reason |
| --- | --- | --- |
| Printbench's unsupported runtime becomes a security liability | Cut | Real and owned by the standing operational register with its own budget line; it does not change any decision this project makes |
| Estimating module extraction as a stretch goal | Merged into R3 | It is an ordering decision, owned by the coupling map; registering it separately would let enthusiasm outrank fan-in counts |

What this case adds to the set is the comparison-experiment family: shadow diffs, invariant inventories, and old-versus-new benchmarks, all of which cost days and buy evidence about behavior nobody documented. The second addition is the row that outlives its own retirement plan on purpose - R7 dies with the deletion it describes, because in modernization work the scaffolding's removal is the deliverable.

## 12. Case 10 - Compliance-driven change

<a id="case-10-compliance-change"></a>

### 12.1 Context

<a id="c10-context"></a>

Careloom sells scheduling and session-notes software to private therapy practices, and in December it signed the contract that reorganizes its first half of 2026: Meridian Health Group, a clinic network of 220 therapists, will move its booking and clinical-notes traffic onto Careloom, and the contract's schedules require the platform to handle protected health information under the health-data regulation - business-associate agreements with every subprocessor, encryption at rest with managed keys, access logging with defined retention, data-subject export and deletion that actually works, and documented policies - before the go-live date of 2026-04-01. The contract is the largest in the company's history and its start date is fixed by the customer's fiscal calendar, not by the project's comfort.

The team is Sal Marchetti (compliance lead), Nina Petrov (backend), and Greta Lindholm (operations and product liaison), with the rest of the forty-person company as a resource the register must budget rather than assume. The register was seeded by a TPL-08 pre-mortem and by a line-by-line reading of the contract's security schedules against the platform's current state, which produced the register's most useful artifact before any risk was scored: a two-column list of what the schedules require and what exists today.

Compliance registers have a failure shape this file has not yet shown: the work is mostly certain (the controls are named, the artifacts are listed) and the risks live in the joints - applicability misreadings, vendor gaps, evidence timing, and the collision between a fixed external date and a roadmap that does not know it exists. That is why this register's experiments are audits, inventories, and rehearsals, why its most dangerous rows have mid-range scores, and why the closing section of the case reads differently from the engineering cases before it.

| Field | Value |
| --- | --- |
| Project window | 2026-01-12 through Meridian go-live 2026-04-01; audit evidence final 2026-03-25 |
| Team | Sal Marchetti (compliance), Nina Petrov (backend), Greta Lindholm (ops/product) |
| Ranked attributes | Contract-date certainty first, evidence defensibility second, roadmap preservation third |
| Hard constraints | Go-live 2026-04-01 fixed by the customer; subprocessor agreements take 4-8 weeks each |
| Register seeded by | TPL-08 pre-mortem plus a contract-schedule-to-current-state gap reading |
| Register status | Active; reviewed Mondays, 30 minutes |

| Speaker | The fear as stated in the pre-mortem | Became row |
| --- | --- | --- |
| Sal | We build controls for a requirement that does not apply, and skip one that does, because nobody re-read the scoping memo | R1 |
| Nina | Encryption at rest exists, the keys sit in the same account as the data, and the auditor asks one question about it | R2 |
| Greta | The SMS vendor and the hosting provider have no agreements in place and procurement moves at its own speed | R6 |
| Sal | The evidence binder gets assembled in the last week and is technically present and substantively empty | R5 |
| Nina | The logging pipeline doubles our storage bill and the fix is to stop logging, which is worse | R3 |
| Greta | The compliance project quietly eats the roadmap and the rest of the company resents it by March | R8 |

### 12.2 The register

<a id="c10-register"></a>

| ID | Risk | L | I | Indicator | Cheapest experiment | Owner | Decision date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | The regulation's applicability is misread in either direction: controls built for requirements that do not apply, or a real requirement skipped | 3 | 4 | Any control built without a citation to the schedule line it satisfies | One-hour session with healthcare-compliance counsel on the applicability memo; get the scoping letter in writing | Sal | 2026-01-23 |
| R2 | Key management is nominal: encryption is on, but keys live beside the data and access to them is uncontrolled | 3 | 4 | Any person or service able to read key material and the data it protects from the same role | Key-access review: list who and what can read the key store; rotate one key end-to-end as a drill | Nina | 2026-02-06 |
| R3 | Access-log volume and the 13-month retention requirement break the storage budget, and the fix tempted is silencing logs | 3 | 2 | Projected monthly log storage above twice the current estimate | Estimate log volume from one day of query logs; price 13 months of retention; adjust the design before building | Nina | 2026-01-30 |
| R4 | Data-subject export and deletion cannot honor existing data: no per-user export path, deletions that leave orphaned notes | 3 | 4 | Any export or deletion rehearsal leaving artifacts behind for a test account | Rehearse a full export and deletion for three test accounts in staging; time it; list every gap | Greta | 2026-02-13 |
| R5 | Evidence assembly slips: the binder is technically complete but assembled too late to be defended, and the contract start passes uncovered | 3 | 4 | Evidence index below 60 percent complete at six weeks before go-live | Build the evidence index against the contract's security schedules now; score completeness weekly | Sal | 2026-02-20 |
| R6 | Subprocessor agreements are missing: SMS, email, hosting, and analytics vendors lack the required contracts, and procurement moves at its own speed | 4 | 3 | Any subprocessor without a signed agreement or a dated request at six weeks before go-live | Build the processor inventory with agreement status; send every request this week; track response times weekly | Greta | 2026-01-30 |
| R7 | Checkbox compliance: controls pass their checks and fail in operation (log gaps during deploys, exports bypassing the gateway) | 3 | 3 | Any control without a test exercised during the chaos day | One chaos day: deploy, restore, rotate credentials, and break a node while logging; hunt for silent control failures | Nina | 2026-03-06 |
| R8 | The compliance project crowds out the roadmap; revenue work stalls and the organization stops cooperating by March | 4 | 3 | Engineering hours on compliance above the agreed share for two consecutive sprints | Timebox compliance slices to 30 percent of capacity; re-forecast the roadmap on that basis and publish it | Sal | 2026-01-23 |
| R9 | Data minimization conflicts with the product: controls require deleting or truncating fields the product still uses | 3 | 3 | Any control mapping to a product field that product has not accepted to change | Map every control to the product field or flow it touches; resolve conflicts with product in one session | Greta | 2026-02-06 |
| R10 | The external auditor's checklist differs from Meridian's own security review, and passing one fails the other | 2 | 3 | Any control satisfied for the auditor but unmapped for the customer's questionnaire | Request Meridian's security questionnaire now; diff it against the audit firm's checklist; close the deltas | Sal | 2026-02-27 |
| R11 | The controls need ongoing evidence (quarterly access reviews, annual rotation) that nobody owns once the project ends | 4 | 2 | Any control whose runbook lacks a named owner and a calendar entry at go-live | Write the operations runbook with owners and calendar entries before go-live, not after | Greta | 2026-03-13 |
| R12 | An incident (breach, outage, or disclosure event) lands during the audit window and meets an unrehearsed disclosure process | 2 | 4 | Any disclosure-path participant unable to name their step unprompted | Tabletop the disclosure decision tree - who calls whom, within what hours - in 90 minutes | Sal | 2026-03-20 |

Register notes. The priority order reads: R6 first, because it is the only high-likelihood row whose remedy depends on other organizations' calendars; then R5, R8, and R1, which decide whether the April date is real and whether the work is aimed correctly; then the technical rows. The register's shape is unusual for this file: its most consequential experiments are emails, inventories, and calendars, and its most technical row (R2) is dangerous precisely because it looks finished.

R1 is the row that disciplines every other row: a control built without a citation to a schedule line can be confident, thorough, and beside the point. The scoping letter is the cheapest artifact in the register and the only one that can shrink the project.

R8 is the register's honesty row. Compliance projects fail socially as often as technically - the organization stops cooperating when the roadmap dies - and the 30 percent timebox exists so that the tradeoff is published arithmetic rather than a slow-motion land grab. Its experiment is a forecast, and its date is the earliest, because a capacity decision made in January is a policy and one made in March is a surrender.

### 12.3 Top-three deep dives

<a id="c10-deep-dive-1"></a>

R5 - the evidence is the deliverable. This row ranks because of a confusion the pre-mortem caught early: the project's deliverable is not secure operations but demonstrable compliance at a fixed date, and the two are related without being identical. A platform can be well-controlled and fail the contract start if its evidence is assembled too late to be organized, cross-referenced, and defended; the binder that exists in April but cannot answer questions in April is the failure mode.

The experiment is the evidence index: Sal reads the contract's security schedules line by line, lists every artifact they demand (policy documents, access-review records, key-rotation logs, subprocessor agreements, penetration-test summaries, training records), and builds the index as a spreadsheet with a status column and an owner per artifact. Completeness is scored every Monday as a single percentage; the cost is one day to build and ten minutes a week to maintain, which is the cheapest project-management instrument in this file.

The decision it buys is early warning with teeth: if the index reads below 60 percent at six weeks out (2026-02-20), the go-live conversation happens then - options negotiated with Meridian, evidence prioritized by schedule weight - instead of in the final week, when the only moves left are heroic and badly documented. The indicator is the weekly percentage itself; the kill criterion is any artifact marked complete that cannot survive one follow-up question, because auditors do not read binders, they interrogate them.

<a id="c10-deep-dive-2"></a>

R6 - the vendors you did not know you had. The mechanism is definitional: the regulation's obligations follow the data, and data goes places the engineering team does not think of as data flows - the SMS gateway that texts appointment reminders, the email provider that sends confirmations, the crash reporter, the analytics SDK, the backup service. Each is a subprocessor; each needs an agreement naming it as such; and each procurement conversation takes four to eight weeks that the April date does not contain.

The experiment is the processor inventory: Greta lists every third-party service that touches session notes, bookings, or therapist identity, records the agreement status of each, and sends every missing request in the first week of January - not the polite version, the version with the contract's schedule quoted. The cost is two days to build the inventory and an hour a week to chase; what it answers is whether the project's critical path runs through vendors, and if so, which conversations need escalation in February rather than discovery in March.

The decision it buys is the substitution-or-suspension plan: for any vendor whose agreement will not land in time, the register pre-decides the alternative - replace the vendor, route the data away from them, or suspend that feature for Meridian's traffic at go-live. The indicator is the inventory's agreement-status column; the kill criterion is any subprocessor discovered after go-live that the inventory missed, which re-opens the inventory method, because a missed vendor is a data flow nobody mapped, and unmapped flows are the regulation's exact target.

<a id="c10-deep-dive-3"></a>

R8 - the roadmap pays the bill. The mechanism is organizational and slow: compliance work arrives as slices competing with feature work for the same engineers, and without a published budget it wins by urgency, sprint by sprint, until the roadmap has slipped six weeks and the product organization has learned to route around the compliance team. The damage is not the slip - it is the cooperation loss, because R6's vendor chasing, R9's field conflicts, and R4's rehearsal all need product and engineering goodwill that resentment consumes.

The experiment is the published timebox: Sal negotiates a standing allocation - 30 percent of engineering capacity for compliance slices - re-forecasts the roadmap on that basis, and publishes both the allocation and the re-forecast to the whole company in January. The cost is one afternoon of arithmetic and one uncomfortable announcement; what it answers is whether the company's leadership actually accepts the tradeoff they signed in the contract.

The decision it buys is the escalation rule: if compliance slices exceed the 30 percent share for two consecutive sprints, the overage goes to the CEO with a choice - extend the allocation, or move scope out of compliance - rather than being absorbed silently by engineering. The indicator is sprint-level hours by category, which the timebox makes visible for the first time; the kill criterion is any compliance slice skipped to protect the roadmap during the final month, because a skipped control in March is a gap discovered by Meridian's reviewers in April, with the contract's signature attached.

### 12.4 Notes on the remaining rows

<a id="c10-row-notes"></a>

R1 - the scoping letter. Counsel reads the contract's schedules against the platform's actual data flows and answers, in writing, which requirements bind and which do not; every control the project builds must cite a schedule line and the letter's paragraph. The letter costs an hour of billed time and is the only artifact that can make the project smaller.

R2 - keys beside data. The review lists every role and service that can read key material, and the drill rotates one key end-to-end to prove the rotation path exists; the failure it hunts is encryption that is technically present and architecturally decorative.

R3 - the log bill. One day of query logs extrapolated to thirteen months is a spreadsheet hour; the row exists so the design absorbs the retention requirement before the storage bill does, and so that nobody "optimizes" the logs into silence when the number arrives.

R4 - the rights rehearsal. Three test accounts, one full export, one full deletion, in staging, with a stopwatch and a gap list; the row's value is the gap list, which becomes February's work items instead of April's findings.

R7 - the chaos day. Controls are exercised during a deployed, degraded, recovering afternoon: log continuity through a deploy, export paths under a broken gateway, alerting during a credential rotation. The row's philosophy is that a control is real when it survives its worst Tuesday.

R9 - minimization conflicts. The control-to-field map puts product and compliance in one room with a shared list; each conflict is resolved as change, compensate, or accept, recorded per R-PLAN-53. The map is also the evidence index's technical backbone, which is why the two artifacts share an owner's attention.

R10 - the two checklists. Meridian's security questionnaire arrives with the contract; diffing it against the audit firm's checklist surfaces the delta controls - the ones the auditor will not ask about and the customer will - while there is still February to build them.

R11 - the runbook. Every control that needs ongoing evidence gets a runbook page with a named owner and a calendar entry created before go-live; the row exists because projects end and controls continue, and an unowned control decays exactly as fast as everyone assumes someone else is watching it.

R12 - the disclosure rehearsal. Ninety minutes, the real names and numbers in the decision tree, and one rule recorded: the disclosure decision is made by named people within named hours, so that a bad week in April meets a process instead of a group chat.

Cross-row observations. Three rows share one artifact deliberately: R5's evidence index, R9's control-to-field map, and R10's checklist diff all reference the same master control list, maintained by Sal, so that the project's several views of itself cannot drift apart. Two rows share a calendar: R6's vendor chases and R11's runbook deadlines both sit in Greta's weekly hour, because procurement and operations are the same bottleneck wearing two hats.

### 12.5 Register review cadence

<a id="c10-cadence"></a>

The register is reviewed Mondays for thirty minutes; the first item every week is the evidence index percentage, read aloud with the delta from the prior week. The percentage is this register's pulse, in the same way the golden-set score is Case 05's: a single number that makes drift visible before the calendar makes it fatal.

Out-of-band triggers: any subprocessor agreement signed or refused (R6), any control failing during the chaos day (R7), any week where the 30 percent timebox is breached (R8), and any request from Meridian's side - because a customer question in February is a gift, and one in April is a finding.

The March 25 evidence review is the register's summit: the index is walked line by line with Nina and Greta, every artifact is opened rather than trusted, and the remaining gaps become the last week's only work. The review is scheduled on the calendar in January, because summit reviews that are not booked do not happen.

Retirement discipline: R1, R3, R6, R8 retire or convert by their January-February dates; R2, R4, R9, R10 retire by mid-March as mitigated; R5 retires at the March 25 review if the index is complete; R7, R11, R12 convert into standing operations - the chaos day recurs, the runbook lives, the rehearsal joins the incident program. A compliance register's honest end state is that most of it becomes the company's ongoing control fabric; the rows retire and the artifacts they built do not.

### 12.6 Retirement map and rejected candidates

<a id="c10-exit-map"></a>

The retirement map fixes, in advance, how each row is expected to leave the register, under the same divergence rule as every case in this file.

| ID | Expected end | Expected point | Why in one line |
| --- | --- | --- | --- |
| R1 | Decided | 2026-01-23 | Scoping letter received; every control citable to a schedule line |
| R2 | Mitigated | 2026-02-13 | Key-access review clean; rotation drill passed |
| R3 | Decided | 2026-01-30 | Retention design priced and adopted before build |
| R4 | Mitigated | 2026-02-20 | Export and deletion rehearsed; gap list worked to zero |
| R5 | Mitigated (standing index) | 2026-03-25 | Index complete and defended line by line |
| R6 | Mitigated | 2026-03-06 | Every subprocessor signed, substituted, or suspended for Meridian traffic |
| R7 | Mitigated (recurring) | 2026-03-13 | Chaos day run; silent failures fixed; day scheduled quarterly |
| R8 | Decided | 2026-01-23 | Timebox published; escalation rule agreed with leadership |
| R9 | Mitigated | 2026-02-13 | Control-to-field map resolved; conflicts recorded as decisions |
| R10 | Mitigated | 2026-03-06 | Questionnaire diffed; delta controls built or accepted |
| R11 | Mitigated (standing runbook) | 2026-03-13 | Runbook complete with owners and calendar entries |
| R12 | Mitigated (recurring) | 2026-03-27 | Disclosure tabletop run; participants rehearsed; join the incident program |

Three candidates were raised in the pre-mortem and deliberately not registered.

| Candidate | Disposition | Reason |
| --- | --- | --- |
| Meridian's own auditors differ from the external firm | Merged into R10 | One comparison, one owner, one artifact; a second row would split a single diff across two dates |
| Therapist-client confidentiality inside practice boundaries (a product ethics question) | Cut | Real and important, but outside the contract's schedules and this project's authority; routed to the product ethics review instead |
| Penetration test for the compliance package | Cut | Already scheduled and budgeted as a task with a vendor; a task with a date is not a risk |

What this case adds to the set is the fixed-external-date discipline: the register's earliest and cheapest rows exist to buy calendar room (R6, R8) and to make the deliverable's real shape visible early (R5), because a compliance project that discovers its own size in March has already failed in a way no control can fix. The second addition is the published tradeoff - the 30 percent timebox - which is the only mechanism in this file that protects a register from the organization it lives in.

## 13. Case 11 - Performance-critical feature

<a id="case-11-performance-critical"></a>

### 13.1 Context

<a id="c11-context"></a>

Tallyhawk is a product-analytics platform whose dashboards answer questions over event streams that now exceed a billion rows per tenant cohort, and its next committed feature is the contract anchor for a marquee retail customer: interactive dashboards with a p95 query latency under 300 milliseconds, guaranteed in the contract's service schedule, over the customer's full event history. The platform today answers the same questions in 1.5 to 4 seconds with a pre-aggregation layer that was designed when the largest tenant had eighty million events. The feature is not a dashboard - dashboards exist - it is a latency number attached to a revenue commitment, which makes this a register about a number: where it comes from, who owns its budget, and what silently spends it.

The team is Yusuf Adeyemi (performance lead), Marta Kowalski (backend), and Ben Ito (infrastructure), with the platform group's standing work continuing around them. The register was seeded by a TPL-08 pre-mortem and by a baseline week: five days of instrumented measurement on production-shaped data, whose findings (the current p95, the distribution behind it, the per-panel cost breakdown) are cited by number in several rows. R-PLAN-40's measure-the-baseline-first rule is this case's spine, and the register treats an unmeasured claim about latency the way the migration case treats an unverified backfill: as a rumor wearing a schedule.

| Field | Value |
| --- | --- |
| Project window | 2026-01-12 through GA 2026-04-28; contract p95 guarantee effective at GA |
| Team | Yusuf Adeyemi (performance), Marta Kowalski (backend), Ben Ito (infrastructure) |
| Ranked attributes | Meeting the contracted p95 first, holding it under growth second, keeping the team's iteration speed third |
| Hard constraints | Contract p95 of 300 ms at GA; current measured baseline is 1,540 ms p95 on the same workload |
| Register seeded by | TPL-08 pre-mortem plus a five-day instrumented baseline week |
| Register status | Active; reviewed Wednesdays, 30 minutes |

| Speaker | The fear as stated in the pre-mortem | Became row |
| --- | --- | --- |
| Yusuf | The 300 ms number came from a sales demo on a warm cache with one tenant, and nobody has reproduced it | R1 |
| Marta | Every feature adds 10 or 20 milliseconds to the hot path, nobody owns the budget, and the p95 dies by a thousand merges | R5 |
| Yusuf | The rollups fit today's questions, and the first new query shape the customer asks misses them completely | R3 |
| Ben | Our load test environment has none of production's data skew, and the green result is fiction | R4 |
| Marta | A heavy tenant's query evicts the shared cache and every other tenant's dashboards fall over | R8 |
| Ben | We picked the instance class by habit and the write path throttles on IO credits at midnight batch time | R10 |

### 13.2 The register

<a id="c11-register"></a>

| ID | Risk | L | I | Indicator | Cheapest experiment | Owner | Decision date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | The 300 ms target is unanchored: set by a demo on a warm cache, never reproduced on production-shaped data | 3 | 4 | Any plan decision citing the target without a measured baseline reference | Reproduce the demo query on a production-shaped billion-row dataset; record the true baseline distribution | Yusuf | 2026-01-23 |
| R2 | Cache invalidation is subtly wrong: dashboards show stale or mixed-version numbers in a product whose users reconcile against ledgers | 4 | 3 | Any reconciled total disagreeing with source-of-truth totals in the nightly check | Property-test: after every ingest batch, sampled dashboard totals must equal source totals; run a week in staging | Marta | 2026-02-06 |
| R3 | The pre-aggregation design fits today's query shapes, and the first new customer shape misses the rollups and pays full scan price | 4 | 3 | Any query running unaggregated above 2 percent of volume | Enumerate the 20 likeliest new query shapes; test each against the rollup schema in one day; record coverage | Yusuf | 2026-02-13 |
| R4 | The load-test environment lacks production's data skew and region mix, and its green result is false confidence | 3 | 3 | Any load-test p95 more than 30 percent better than the same test on the production mirror | Run the identical load test against the production mirror one Saturday; diff the two p95s and explain the gap | Ben | 2026-02-20 |
| R5 | Latency budget creep: each merge adds 10-20 ms to the hot path, nobody owns the budget, and the p95 dies by a thousand merges | 4 | 3 | Hot-path budget consumed above 80 percent before feature-complete | Wire a per-change latency diff into CI on the recorded hot path; fail merges that spend unowned budget | Marta | 2026-01-30 |
| R6 | Cold-start behavior (restarts, new tenants, cache flushes) blows past the target for the first hour after any deploy | 3 | 3 | Warm-up time after a staging restart above 15 minutes | Flush-cache rehearsal in staging; measure warm-up; write the ops runbook and the customer-visible stance | Ben | 2026-02-27 |
| R7 | The target is met at current volume and breaks within a quarter as the customer's event volume grows five-fold | 3 | 3 | Any component's projected 5x behavior crossing the budget in the growth model | Extrapolate rollup sizes and query plans at 5x volume; name the first breaking component and its date | Yusuf | 2026-03-06 |
| R8 | One heavy tenant's queries evict the shared cache and degrade every other tenant's dashboards | 3 | 4 | Cross-tenant p95 variance above 20 percent during any heavy tenant's session | Run two tenants at 100x usage asymmetry in staging; measure the small tenant's p95 impact | Marta | 2026-03-13 |
| R9 | Production p95 is measured at the load balancer and hides per-tenant, per-panel truth; the number everyone quotes is the wrong one | 3 | 2 | Any decision citing LB p95 where query p95 differs by more than 15 percent | Add per-query spans for one day; compare LB p95 against query p95 and publish the difference | Ben | 2026-01-30 |
| R10 | The instance class is chosen by habit, and the write path throttles on IO credits during the midnight aggregation batch | 2 | 3 | Any throttling event in the aggregation batch's resource metrics | Benchmark two instance classes on the rollup write path for one hour each; record cost and throughput | Ben | 2026-02-13 |
| R11 | The contract number is met at the query layer and lost at the product layer: render chains and N+1 panel calls eat the remaining budget | 3 | 2 | Any dashboard load where query time is under budget and end-to-end load is not | Trace one full dashboard load end-to-end; count round trips; fix the worst offender this quarter | Marta | 2026-03-20 |
| R12 | The team optimizes the mean while the contract measures p95, and effort lands on the wrong tail | 3 | 2 | Any optimization proposal argued in averages | Publish the percentile definitions with the baseline distribution; grade one optimization PR against p95, not the mean | Yusuf | 2026-01-16 |

Register notes. The priority order reads: R1 first despite modest scores, because every other row's arithmetic is denominated in a baseline this register refuses to assume; then R5 and R3, the two rows about how the number is spent; then the realism rows. R-PLAN-40 (measure the baseline first) is not quoted in this register as a rule but executed as rows - R1 establishes it, R9 makes it truthful, R12 makes it legible.

R5 is the register's discipline row and is deliberately a CI rule rather than a meeting: latency budgets defended in reviews decay, and budgets enforced at merge time do not. Its date is the second-earliest in the register because every week without the rule is a week of unpriced spending.

R2 looks like a correctness row wearing a performance register, and it is one on purpose: the fastest possible answer to the wrong question is worse than a slow one in a product whose users reconcile against ledgers. The register's impact column prices trust, not just milliseconds, in the same way Case 05 prices a hallucinated refund.

### 13.3 Top-three deep dives

<a id="c11-deep-dive-1"></a>

R1 - the number nobody has measured. The mechanism is the industry's oldest performance story: a demo on a laptop-scale tenant with a warm cache produced a number that felt right, the number became a schedule line, and the schedule line became a contract commitment - and the platform's actual measured p95 on comparable work is 1,540 milliseconds. The gap is not the risk; the unexamined gap is. Until the baseline is reproduced on production-shaped data, the team cannot know whether the target requires a five-fold improvement, a rearchitecture, or is simply false.

The experiment is the baseline week Yusuf has already partly run: the demo query pattern, replayed against a production-shaped billion-row dataset with production's tenant skew, instrumented end to end, with the full distribution recorded - not just p95 but the shape of the tail, the per-panel cost breakdown, and the cache-cold versus cache-warm delta. The cost is five days of instrumented measurement, much of it already spent; what it answers is the size of the mountain, in a number every later row can cite.

The decision it buys is the architecture fork: if the measured gap to 300 ms is within the pre-aggregation redesign's reach, the project proceeds as planned; if the gap requires rethinking the storage layout, the conversation with the customer happens in January with a real number, per LAW-P-11's early-decision pressure, rather than in April with an apology. The indicator is every plan decision citing a baseline reference; the kill criterion is any schedule commitment still denominated in the demo number after the baseline week - which would mean the register exists and the plan did not read it.

<a id="c11-deep-dive-2"></a>

R5 - death by twenty milliseconds. The mechanism is arithmetic without an owner: the hot path has no budget line, so every merge that adds fifteen milliseconds is locally reasonable and globally fatal - thirty merges of reasonable later, the p95 has spent 450 milliseconds nobody decreed. Performance dies by accrual in exactly the way technical debt does, and accrual is invisible until the contract's number turns it into a breach.

The experiment is the budget line in CI: Marta records the hot path's canonical request set, wires a per-change latency diff that runs on the three reference datasets, and makes the merge fail when cumulative hot-path spending crosses 80 percent of the 300-millisecond allowance before feature-complete. The cost is three days to build the harness, which then runs forever; what it answers is not whether any single change is slow but whether the team can see the sum of its changes, which no review ever has.

The decision it buys is the spending policy: the remaining 20 percent of budget is unallocated on purpose and requires Yusuf's sign-off to spend, which converts performance from a shared ambient hope into a managed resource. The indicator is the CI check's ledger itself; the kill criterion is any hot-path merge that bypassed the check (emergency or not), which re-opens the bypass policy immediately - because the first legitimate bypass is the second bypass's precedent, and precedents are how budgets die.

<a id="c11-deep-dive-3"></a>

R3 - the rollups that fit yesterday's questions. The mechanism is structural: the pre-aggregation layer makes the current p95 possible by answering a fixed set of question shapes in precomputed form, and every question outside the set pays full scan price. Today's coverage is high because today's questions defined the rollups; the marquee customer's analysts will ask questions the rollup designer never saw, and the first novel dashboard will be the one the contract's guarantee covers.

The experiment is the shape enumeration: Yusuf drafts the twenty likeliest new query shapes from the customer's current reporting (their existing BI exports are the best evidence of what analysts actually ask), runs each against the rollup schema, and records covered or uncovered with the uncovered queries' estimated full-scan cost. The cost is one day plus the enumeration afternoon; what it answers is the rollup layer's real coverage, which is the difference between a p95 that is met and a p95 that is met on the queries the team happened to precompute.

The decision it buys is the coverage rule: at GA, at least 90 percent of projected query volume must be rollup-covered, and every uncovered shape ships with either a rollup added or a documented degradation path the customer's team has seen. The indicator is the unaggregated query share, watched daily on the query log; the kill criterion is any contracted dashboard panel running unaggregated in production, which triggers an emergency rollup design session, because the contract's number does not care which query missed the cache.

### 13.4 Notes on the remaining rows

<a id="c11-row-notes"></a>

R2 - freshness. The property test ties every ingest batch to sampled dashboard totals and runs for a week in staging; the row exists because a cache that is fast and occasionally wrong is worse than one that is slow and right, and the property test is the cheapest way to know which one the team has built.

R4 - the mirror test. The identical load suite, run against the production mirror on a quiet Saturday, produces two p95s whose gap is the load-test environment's lie, quantified; the 30 percent line decides whether the staging numbers may be quoted in plans at all.

R6 - cold starts. The rehearsal flushes the staging cache and times the warm-up; the runbook records both the operational answer (pre-warming policy) and the customer-visible stance (what the first hour after a deploy feels like), because the contract's number has an opinion about deploys whether or not the team does.

R7 - the growth model. The 5x extrapolation names the first breaking component and its date; the row's value is the named component, because "we will need to scale" is a mood and "the rollup writer saturates at 3.2x, projected October" is a plan.

R8 - the noisy neighbor. The asymmetry rehearsal (one tenant at 100x usage) measures what the heavy tenant's session does to the small tenant's p95; the remedy it buys - per-tenant cache partitions or fairness scheduling - is chosen with the measured number rather than the architectural instinct.

R9 - the truthful percentile. One day of per-query spans, one comparison, one published difference; the row is small and load-bearing, because every other row's indicator reads some p95, and this row decides which p95 is real.

R10 - the instance question. Two instance classes, one hour each on the rollup write path, cost and throughput recorded; the row exists because the midnight batch's IO-throttle failure mode is silent until the first night it matters, and the benchmark is cheaper than that night.

R11 - the product-layer tax. The end-to-end trace counts round trips and locates the render chain's worst offender; the row's scope is deliberately one fix this quarter, because chasing end-to-end latency comprehensively is how performance projects swallow their own deadline.

R12 - the percentile discipline. The published definitions and the graded PR are a one-afternoon intervention with a lasting effect: the team argues about the tail from then on, because the register made the tail the contract's language and taught the review to read it.

Cross-row observations. The register's indicators all read one of three instruments: the CI latency ledger (R5, R12), the query log's unaggregated share and per-query spans (R3, R9), and the staging rehearsals' recorded numbers (R4, R6, R8, R10). The three instruments are built once and read by many rows, which is the register's quiet economy: this is what it looks like when a team's measurement infrastructure and its risk register are the same project.

### 13.5 Register review cadence

<a id="c11-cadence"></a>

The register is reviewed Wednesdays for thirty minutes; the first item is the CI latency ledger's cumulative spend, read against the 80 percent line. The second item is the unaggregated query share from the production query log, which is R3's indicator and the earliest honest signal of rollup coverage.

Out-of-band triggers: any CI check bypassed, any contract-side question about latency, any staging rehearsal whose number moved more than 20 percent from its prior run, and any instance-level throttling event in production. Performance triggers are unusually objective, which is this register's luxury: the indicators are measurements, not judgments.

The baseline is re-run at three fixed points - before feature-complete, before GA, and at the first month's close after GA - and each re-run's distribution is archived next to the register, because a latency register's version history is itself evidence of drift that no single review can see.

Retirement discipline: R12 and R5 retire as standing rules by their January-February dates; R1 retires at the baseline week's close as decided; R3, R4, R6, R8, R10 retire as their rehearsals and benchmarks pass; R2, R7, R9, R11 convert into standing monitors with named watchers. The register's expected residue is the measurement infrastructure itself - the ledger, the spans, the archived baselines - which is the honest end state for a register whose subject was a number.

### 13.6 Retirement map and rejected candidates

<a id="c11-exit-map"></a>

The retirement map fixes, in advance, how each row is expected to leave the register, under the same divergence rule as every case in this file.

| ID | Expected end | Expected point | Why in one line |
| --- | --- | --- | --- |
| R1 | Decided | 2026-01-23 | Baseline reproduced on production-shaped data; architecture fork chosen with the real number |
| R2 | Mitigated (standing test) | 2026-02-13 | Property test green for a week; freshness guarantee recorded |
| R3 | Mitigated (standing rule) | 2026-03-06 | Coverage at 90 percent of projected volume; uncovered shapes documented |
| R4 | Mitigated | 2026-02-27 | Mirror test gap quantified; staging numbers qualified |
| R5 | Mitigated (permanent rule) | 2026-01-30 | CI ledger live; spending policy signed; bypass precedent refused |
| R6 | Mitigated | 2026-03-06 | Warm-up measured; runbook and customer stance recorded |
| R7 | Mitigated (named date) | 2026-03-13 | First breaking component named with its date in the growth model |
| R8 | Mitigated | 2026-03-20 | Asymmetry measured; fairness or partitioning decision recorded |
| R9 | Mitigated (standing) | 2026-01-30 | Per-query spans permanent; the quoted p95 is the truthful one |
| R10 | Decided | 2026-02-13 | Instance class chosen on measured cost and throughput |
| R11 | Mitigated | 2026-03-27 | Worst round-trip offender fixed; end-to-end budget recorded |
| R12 | Mitigated (permanent) | 2026-01-16 | Percentile definitions published; the tail is the language |

Three candidates were raised in the pre-mortem and deliberately not registered.

| Candidate | Disposition | Reason |
| --- | --- | --- |
| CDN and edge-caching strategy for dashboard assets | Cut | An optimization decision inside R11's end-to-end work, not an uncertainty; the trace decides it |
| Vendor query-engine replacement evaluated mid-project | Cut | R-PLAN-59 territory: relitigating the platform mid-commitment is the second-system temptation with a deadline attached |
| Dashboard rendering jank on low-end devices | Cut | Below the contract's scope and this register's authority; routed to the frontend backlog with its own baseline |

What this case adds to the set is a register whose subject is a single number: the rows are the number's provenance (R1), its budget (R5), its coverage (R3), and its truth (R9). The general lesson is that when a project's deliverable is a measurement, the register's cheapest experiments are all instruments - build the ruler before promising the distance.

## 14. Case 12 - Multi-region rollout

<a id="case-12-multi-region"></a>

### 14.1 Context

<a id="c12-context"></a>

Loamly sells agronomy analytics - field-trial design, yield modeling, and regulatory trial reporting - to seed companies and grower co-ops, all of them in North America, all served from one US region. The project opens an EU region in Frankfurt for two reasons that arrive together: a Danish co-operative group will not contract without EU data residency, and the EU pilot's agronomists feel the transatlantic latency every time a field-map layer loads. The region is not a mirror-with-a-flag; it is a second copy of the platform, its own database, its own backups, its own build pipeline target, and its own set of half-understood obligations about where data may and may not travel.

The team is Farid Nassar (infrastructure lead), Bianca Kovacs (backend), and Sanne de Vries (product and legal liaison), with the compliance group consulted but not staffed. The register was seeded by a TPL-08 pre-mortem and by a two-hour session with outside counsel that produced, before any risk was scored, a first-draft data-classification table - which classes of data must stay in the region, which may leave, and which nobody had thought to ask about. That table is the register's most cited artifact and the reason the top row is what it is.

Multi-region registers have a specific shape: the platform exists, so almost nothing here is greenfield engineering; the risks concentrate in duplication (two stores that must agree), interpretation (what residency means for each data class), and the operational seams a second region creates (coverage, cost, parity, and an exit nobody wants to think about). The experiments skew toward rehearsals and trace walks, and several rows are cheap only if they happen before the first EU customer is live, which is why the dates front-load into January and February.

| Field | Value |
| --- | --- |
| Project window | 2026-01-12 through EU GA 2026-05-19; Danish co-op contract start 2026-06-01 |
| Team | Farid Nassar (infra), Bianca Kovacs (backend), Sanne de Vries (product/legal) |
| Ranked attributes | Residency correctness first, EU latency second, single-codebase parity third |
| Hard constraints | Residency commitments in the Danish contract; one engineering team; no second on-call rotation exists yet |
| Register seeded by | TPL-08 pre-mortem plus a counsel-produced first-draft data-classification table |
| Register status | Active; reviewed Tuesdays, 30 minutes |

| Speaker | The fear as stated in the pre-mortem | Became row |
| --- | --- | --- |
| Sanne | We decide "analytics aggregates may leave the region" in a hallway, and two years later it becomes the finding | R1 |
| Bianca | The same co-op account is updated in both regions during a support session, and the stores drift | R2 |
| Farid | The region is up, the first EU user opens a field map, and it is slower than the US one because of chatty calls | R3 |
| Farid | Frankfurt fails and we discover the backups restore to a region we have never rehearsed recovering into | R4 |
| Sanne | A Danish agronomist submits an export request and the tooling only knows the US store | R5 |
| Bianca | EU runs an older build for three weeks, and bugs "fixed" in the US keep happening in Frankfurt | R8 |

### 14.2 The register

<a id="c12-register"></a>

| ID | Risk | L | I | Indicator | Cheapest experiment | Owner | Decision date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | The residency interpretation is wrong for a data class: must-stay data leaves the region, or may-leave data is pointlessly trapped | 3 | 5 | Any data class in the classification table still marked "unclassified" after its review date | Finish the data-classification table with counsel: every class marked must-stay, may-leave, or escalated, signed | Sanne | 2026-01-30 |
| R2 | Cross-region consistency fails: the same account edited in both regions drifts, and support reconciles by hand | 4 | 4 | Any reconciliation delta above zero for any shared account | Build the region-conflict test suite (five account-lifecycle pairs) before enabling dual-region writes | Bianca | 2026-02-13 |
| R3 | EU latency is worse than modeled because hot-path flows make cross-region calls the US architecture never noticed | 4 | 3 | Any top-5 flow making more than one cross-region round trip per user action | Trace the top-5 flows from an EU point of presence; count round trips; fix the worst before the pilot | Farid | 2026-01-23 |
| R4 | EU backups have never been restored: region loss means data loss beyond the recovery objectives the plan quotes | 2 | 5 | Any month without a completed restore rehearsal in the EU region | Rehearse a full region-loss restore for the EU store from a 24-hour-old snapshot; measure actual RTO and RPO | Farid | 2026-03-06 |
| R5 | Data-subject tooling only works on the US store: EU export and deletion requests are handled manually or wrongly | 3 | 4 | Any EU-region export or deletion rehearsal leaving artifacts or needing manual steps | Run one export and one deletion against an EU-resident test account end to end; time it; list the gaps | Sanne | 2026-02-20 |
| R6 | EU business-hours incidents have no on-call: coverage is a US rotation whose night is Frankfurt's working day | 4 | 3 | Any EU-hours page answered in more than 15 minutes during the shadow rota | Run a two-week shadow rota with EU-hours paging during the pilot; count pages and response times | Bianca | 2026-03-13 |
| R7 | The region doubles infrastructure cost: duplicated stores, egress, and idle capacity break the modeled unit economics | 3 | 3 | Actual EU monthly cost above 1.5x the model at any point | Price the region in the cloud calculator with measured growth curves from the pilot; reconcile against the model | Farid | 2026-02-06 |
| R8 | Feature parity drifts: the EU region runs an older build and customer-visible bugs persist in one region only | 4 | 2 | Version skew between regions above one release for more than three days | Drill a simultaneous deploy through one pipeline with region as config; record the skew it produces | Bianca | 2026-02-27 |
| R9 | Localization is deeper than strings: date and number formats, currency, VAT handling, and document templates break flows | 3 | 2 | Any pilot billing or report defect traced to format or tax handling | Pilot ten EU-shaped accounts through signup-to-invoice in staging; count format and tax defects | Sanne | 2026-03-20 |
| R10 | The security evidence does not translate: the SOC 2 report answers US auditor questions and EU reviewers ask different ones | 2 | 3 | Any EU reviewer request the existing evidence pack cannot answer | Map SOC 2 controls to EU expectations; list unmapped controls in one session with counsel | Sanne | 2026-03-06 |
| R11 | The EU region fails commercially and the exit strands customer data: no plan exists for winding down a region lawfully | 2 | 3 | Any EU contract signed without an exit clause the team has read | Write the one-page exit plan (data export, deletion certificates, notice periods) before the first EU contract | Farid | 2026-04-10 |
| R12 | The rollout is run as an infrastructure project and the product hooks (region selection, pricing, onboarding copy) surface late | 3 | 2 | Any signup-to-invoice journey gap found after the pilot starts | Click through the EU signup-to-invoice journey in staging in one session; list the product gaps | Bianca | 2026-02-06 |

Register notes. The priority order reads: R1 and R4 first, because they are the register's two impact-5 rows and both are cheap relative to their consequence - one is a table finished with counsel, the other is a rehearsal that has never been done. R2 and R3 follow as the engineering rows whose experiments must precede the pilot, and the rest arrange by the cost of their discovery.

R1 is the register's keystone: every architecture decision downstream - what replicates, what aggregates, what the DSR tooling must touch - inherits its correctness from the classification table. The row's experiment is a meeting with counsel and a signature, which is the cheapest 5-impact experiment in this file.

R8 and R9 score low on impact and high on embarrassment: they are the rows that make the EU region feel like a second-class product to the customers it exists to win, and their indicators (version skew, format defects) are the ones the pilot generates for free if anyone is reading.

### 14.3 Top-three deep dives

<a id="c12-deep-dive-1"></a>

R1 - the residency sentence that decides the architecture. This row carries an impact of 5 because the failure it names is not a bug but a condition: if must-stay data leaves the region - through a backup pipeline, an analytics export, a support tool, a crash report - the violation has already happened by the time anyone notices, and the remedy is disclosure rather than deployment. The mechanism is ambiguity: "EU customer data stays in the EU" is a sentence everyone agrees with and nobody has operationalized, and the operationalization is per data class, not per system.

The experiment is the classification table, finished with counsel: Sanne lists every data class the platform holds (identities, trial data, field geometries, analytics aggregates, support attachments, backups of all of the above, logs, error traces) and marks each must-stay, may-leave, or escalated, with counsel signing the judgment per class. The cost is two half-day sessions and a signature; what it answers is the legal shape of the architecture, which every other row either implements or inherits.

The decision it buys is the architecture audit: Farid walks each replication, backup, and observability path against the signed table and produces a list of paths that move must-stay data across the boundary - each of which is then redesigned, constricted, or documented as an accepted exception with counsel's name on it. The indicator is the table's unclassified count, read at the Tuesday review; the kill criterion is any unclassified class still carrying traffic at the pilot's start, which pauses EU onboarding, because onboarding customers into an unmapped data flow is how R1's impact actually happens.

<a id="c12-deep-dive-2"></a>

R2 - two stores, one truth. The mechanism is the classic dual-region trap, and this project walks into it in the innocentest possible way: support staff will update the same co-op account from both regions during a single session, because the tooling makes it possible and the business makes it necessary. The failure is not exotic; it is the first week of the pilot, and its consequence is the one thing a data-residency story cannot survive - two copies of a customer's data that disagree.

The experiment is the conflict suite: Bianca writes the five account-lifecycle pairs that actually occur (created both sides, edited both sides, deleted one side while edited on the other, plan changed both sides, and identity merged across regions), runs them against the real replication design in staging before dual-region writes are enabled, and records what each pair produces. The cost is three days including the harness, which then becomes the regression suite every replication change runs against forever; what it answers is whether the design has a consistency policy or only a consistency hope.

The decision it buys is the ownership rule: one region is authoritative per data class, conflicts resolve deterministically toward the authority, and the non-authoritative side's conflicting edits are quarantined and surfaced to support rather than silently merged. The indicator is the nightly reconciliation delta across shared accounts; the kill criterion is any manual reconciliation performed by support - the first one is training, the second is the suite having missed a pair, and the third is a customer's data nobody fully trusts.

<a id="c12-deep-dive-3"></a>

R4 - the disaster you can rehearse. This is the register's second impact-5 row, and its mechanism is the quiet one that infrastructures fail on: backups exist, monitoring says they exist, and no human being has ever restored the EU store into a standing EU region, because until the region exists there was nothing to rehearse. The plan quotes recovery objectives the platform has never demonstrated in the geography it now promises them, and region loss in Frankfurt with untested restore paths is the difference between an incident and a data-residency catastrophe - because restoring EU customer data into a US region to save it would itself be a violation.

The experiment is the rehearsal: Farid restores the EU store from a 24-hour-old snapshot into a standing EU environment, with the actual tooling and the actual credentials, and measures the real recovery time and recovery point against the plan's quoted objectives. The cost is one engineer-day plus the environment, which the pilot needs anyway; what it answers is whether the DR story is real in the region where it is now legally load-bearing.

The decision it buys is the residency-safe recovery design: if the rehearsal shows the restore path defaulting to US infrastructure - the common failure - the recovery tooling gets region pinning, and the runbook records that EU data recovers in EU, with the DR drill added to the quarterly calendar. The indicator is the rehearsal calendar itself; the kill criterion is any quarter without a completed EU restore rehearsal, because an untested recovery path decays exactly as fast as the infrastructure around it changes, and this row's whole premise is that decay is invisible until the day it is not.

### 14.4 Notes on the remaining rows

<a id="c12-row-notes"></a>

R3 - the chatty path. The trace walk from an EU point of presence counts cross-region round trips per user action in the top-5 flows; the register prices this at likelihood 4 because the US architecture was written with zero transatlantic latency in mind, and every sequential dependent call the trace finds is milliseconds the EU user pays for twice.

R5 - the rights gap. The end-to-end EU export-and-deletion rehearsal produces a timed gap list; the row exists because DSR tooling is where region assumptions hide, and a manual answer to a lawful request is both slow and, if it touches the wrong store, wrong.

R6 - the coverage gap. The shadow rota runs EU-hours paging for two weeks during the pilot; the numbers it produces (page volume, response times) are the business case for the real rotation decision, and the row's date is placed so the hiring or scheduling conversation happens before GA rather than after the first all-nighter.

R7 - the doubled bill. The calculator reconciliation uses pilot-measured growth curves rather than the sales plan's optimism; the row's honest output is the per-customer EU cost, which the Danish contract's pricing must have absorbed, and the reconciliation is where the team learns whether it did.

R8 - the skew. The simultaneous-deploy drill produces the actual skew number for one pipeline run; the remedy (region as config, not fork) is architectural, and the drill is how the team learns whether the pipeline already supports it or forks silently at the artifact level.

R9 - the formats. The ten EU-shaped staging accounts walk signup to invoice; the defect count is small and each defect is a template or a tax table, which is exactly the class of thing that is trivial before a contract and mortifying after one.

R10 - the evidence translation. The one-session mapping of SOC 2 controls against EU reviewer expectations produces the unmapped list; most of it is paperwork (processing records, sub-processor disclosures), and the row's value is knowing that before an EU reviewer asks.

R11 - the exit. The one-page exit plan - what gets exported, what gets deleted, who certifies the deletion, what the notice periods are - is written before the first EU contract because exit clauses are negotiated when both sides still like each other.

R12 - the product hooks. The signup-to-invoice walkthrough in staging lists the gaps (region selection UI, EU pricing display, onboarding copy, VAT fields); the row exists because infrastructure projects systematically discover the product layer last, and the pilot is the deadline.

Cross-row observations. Three rows consume the classification table (R1) as their input: R3's trace walk classifies every cross-region call it finds, R5's rehearsal checks the DSR paths against it, and R4's rehearsal verifies that even the disaster recovery path respects it. The table is this register's quiet hub, which is why its row holds the earliest date of the impact-5 rows and why the review reads the unclassified count before anything else.

### 14.5 Register review cadence

<a id="c12-cadence"></a>

The register is reviewed Tuesdays for thirty minutes; the first item is the classification table's unclassified count, the second is the nightly reconciliation delta, and the third is the version skew between regions. Those three numbers are the rollout's vital signs, and a review that reads them in order cannot be fooled by a status report.

Out-of-band triggers: any counsel judgment that changes a data class, any reconciliation delta above zero, any EU-hours page answered slowly during the shadow rota, and any EU customer conversation that touches residency in writing. The first trigger is the heaviest - a re-classification can re-open R3, R4, and R5 simultaneously, and the review treats it as an architecture event, not an edit.

The April 21 pre-GA review re-runs the rehearsal set (R4's restore, R5's rights walk, R8's deploy drill) against the GA build, because rehearsals age as fast as the infrastructure they test; the register treats a stale rehearsal as an unpassed one.

Retirement discipline: R3 retires at its January date as decided; R1, R7, R12 retire or convert by mid-February; R2, R5, R8, R10 retire as their suites and mappings pass; R4, R6, R11 convert into standing cadences - the quarterly restore rehearsal, the rotation decision, the exit plan attached to every EU contract. The expected residue is the EU region's operating rhythm, which is the honest end state: the register built the rhythm, and then the rhythm no longer needs the register.

### 14.6 Retirement map and rejected candidates

<a id="c12-exit-map"></a>

The retirement map fixes, in advance, how each row is expected to leave the register, under the same divergence rule as every case in this file.

| ID | Expected end | Expected point | Why in one line |
| --- | --- | --- | --- |
| R1 | Mitigated (standing table) | 2026-02-06 | Classification table signed; architecture audit clean or exceptions documented |
| R2 | Mitigated (standing suite) | 2026-02-20 | Conflict suite green; authority rules live; reconciliation delta at zero |
| R3 | Decided | 2026-01-23 | Trace walk done; worst chatty call fixed or accepted with numbers |
| R4 | Mitigated (quarterly drill) | 2026-03-06 | EU restore rehearsed; residency-safe recovery recorded; drill calendared |
| R5 | Mitigated | 2026-02-27 | EU rights walk timed and gapped; tooling extended to the EU store |
| R6 | Decided | 2026-03-27 | Shadow rota numbers produced; rotation decision made and staffed |
| R7 | Decided | 2026-02-06 | Region cost reconciled against the model; pricing confirmed |
| R8 | Mitigated | 2026-03-06 | Deploy drill run; skew recorded; region-as-config adopted |
| R9 | Mitigated | 2026-03-27 | Format and tax defects counted and fixed pre-GA |
| R10 | Mitigated | 2026-03-13 | Control mapping done; unmapped items built or accepted |
| R11 | Mitigated (standing plan) | 2026-04-10 | Exit plan written and attached to the contract template |
| R12 | Mitigated | 2026-02-13 | Journey walkthrough done; product gaps scheduled before the pilot |

Two candidates were raised in the pre-mortem and deliberately not registered.

| Candidate | Disposition | Reason |
| --- | --- | --- |
| EU-specific regulatory filing and registration obligations | Merged into R1 | They act on the project through the classification table and counsel review, which the row already owns |
| Currency and payment-processor coverage for EU billing | Merged into R9 | It is a format-and-flow defect the pilot accounts will surface; a second row would split one pilot across two owners |

What this case adds to the set is the keystone-artifact pattern: one signed table (R1) prices the register's biggest risk and then feeds three other rows' experiments, which is the register as a small system rather than a list. The second addition is the rehearsal discipline - R4's restore, R5's rights walk, R8's deploy drill - all dated before GA, because a second region's promises are only as real as the last time each of them was physically demonstrated.

## 15. Case 13 - Deprecation

<a id="case-13-deprecation"></a>

### 15.1 Context

<a id="c13-context"></a>

Parcelform sells shipping-label and rating APIs to e-commerce platforms, and API v1 - five years old, documented in a PDF era, and carrying about nine percent of current call volume across 214 known integrations - is scheduled for sunset on 2026-09-30. Version 2 has been generally available for a year, is genuinely better in every dimension the team can measure, and still v1 refuses to die for the reason it always does: the integrations that remain on it are the ones whose owners are gone, whose budgets are spent, or whose businesses are failing, and none of them will move because a changelog entry asked politely. The project is the deprecation itself: a sunset executed on schedule, with no stranded customer and no reputation tax.

The team is Leo Vance (deprecation lead), Amara Diallo (backend), and Seth Wright (developer relations and support), plus an account-management counterpart in the sales organization whose cooperation is itself one of the register's assumptions. The register was seeded by a TPL-08 pre-mortem and by a caller census that is still in progress - which is why the top rows are about who is actually out there, because every sunset plan in history has been written against the integrations the vendor knows about, and the ones it does not know about are the ones that page at midnight in October.

Deprecation registers differ from every other case in this file in one structural way: the project's deliverable is other people's completed migration, on other people's calendars, funded by other people's budgets. Almost nothing on the critical path is code the team can write; the risks are census failures, commercial reversals, and attention decay, and the experiments are letters, diffs, and dashboards. The register is also the file's clearest demonstration of a rule from section 2: rows retire on dates, and a sunset whose rows quietly slide is a sunset that will not happen.

| Field | Value |
| --- | --- |
| Project window | 2026-01-12 through sunset 2026-09-30 and the 60-day aftermath |
| Team | Leo Vance (lead), Amara Diallo (backend), Seth Wright (devrel/support) |
| Ranked attributes | Zero stranded customers first, sunset date integrity second, support load containment third |
| Hard constraints | Sunset announced for 2026-09-30; v1 carries 9 percent of volume across 214 known integrations |
| Register seeded by | TPL-08 pre-mortem plus the in-progress caller census |
| Register status | Active; reviewed Thursdays, 30 minutes |

| Speaker | The fear as stated in the pre-mortem | Became row |
| --- | --- | --- |
| Leo | A cron job owned by a company that renamed itself twice is still hitting v1, and we learn this on October 1 | R1 |
| Seth | The top consumer by volume says no, sales backs them, and the sunset quietly becomes "ongoing" | R3 |
| Amara | v1's undocumented behaviors - the retry semantics, the odd defaults - do not exist in v2 and nobody notices until migration | R4 |
| Leo | The date slips twice, the notice becomes wallpaper, and nobody believes the third one either | R2 |
| Amara | A migration stampede in September finds v2's capacity assumptions were never tested at full load | R5 |
| Seth | The deadline week arrives and migration support is one engineer answering email between sprints | R7 |

### 15.2 The register

<a id="c13-register"></a>

| ID | Risk | L | I | Indicator | Cheapest experiment | Owner | Decision date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | Unknown callers exist: scripts, cron jobs, renamed companies, and acquired products still hit v1 and never appear in any census | 4 | 4 | Any 14-day caller-log window surfacing a caller absent from the known list | Enable full caller logging (identity, user agent, endpoint) for 14 days; reconcile against the known-caller list | Leo | 2026-01-30 |
| R2 | The sunset date slips repeatedly, the notices become wallpaper, and no one believes the final deadline either | 4 | 3 | Any second request to move the date, from any account team | Pre-commit the slip policy in writing: one 30-day extension maximum, priced and signed; publish it with the notice | Seth | 2026-01-16 |
| R3 | A high-volume customer refuses to migrate and commercial pressure reverses the sunset | 3 | 5 | Any top-5 consumer without written migration intent by the pre-notice date | Call the top-5 v1 consumers before the public notice; get written intent or a written objection with reasons | Leo | 2026-01-23 |
| R4 | Migration guides map the happy path only, and v1's undocumented behaviors (retries, defaults, ordering) break integrations quietly | 4 | 3 | Any migrated integration reporting a behavior difference the guide did not cover | Diff v1 against v2 on a 100-call corpus of real production traffic; document every divergence | Amara | 2026-02-06 |
| R5 | v2's capacity is untested at fully migrated load, and the September cutover stampede degrades the platform for everyone | 2 | 4 | Any load test below 1.5x current v1 peak volume | Load-test v2 at 1.5x the current v1 peak, shaped like the busiest day's pattern | Amara | 2026-02-20 |
| R6 | Internal consumers of v1 (the mobile SDK, the bulk exporter, the docs examples) are missing from the census and migrate last | 3 | 3 | Any internal repo or artifact referencing v1 that the census lacks | Sweep the repos and build artifacts for v1 clients in one afternoon; add everything found to the census | Amara | 2026-01-23 |
| R7 | Support load spikes as the deadline nears and migration help is unstaffed, turning the last month into triage | 4 | 2 | Migration tickets per week above 20 in any week from August | Publish a self-serve migration checker and staff one weekly office hour; measure usage against ticket volume | Seth | 2026-03-06 |
| R8 | Post-sunset data obligations are unresolved: what happens to v1 logs, credentials, and archived payloads at and after sunset | 2 | 3 | Any retention decision still open at 60 days before sunset | One-hour counsel check; write the retention note into the sunset checklist with dates | Seth | 2026-03-13 |
| R9 | Enforcement tooling is absent: no per-caller kill switch or 410 path exists, making the sunset administratively impossible | 3 | 3 | Any caller in the census that enforcement cannot treat individually | Implement the per-caller flag behind config; drill returning 410 to a test caller end to end | Amara | 2026-02-27 |
| R10 | The deprecation is handled clumsily in public and becomes a reputation thread that taxes sales beyond v1's users | 2 | 3 | Any public thread about the sunset without a same-day response | Dry-run the announcement and the FAQ with two friendly customers; incorporate their objections before publishing | Leo | 2026-01-30 |
| R11 | Docs, SDK examples, and vendored code keep steering new users to v1 long after the notice | 3 | 2 | Any docs page or sample referencing v1 without a banner, found in the monthly sweep | Docs sweep: every page mentioning v1 updated or flagged in one day; repeat monthly | Seth | 2026-02-13 |
| R12 | The team's attention decays: deprecation work loses every sprint-planning contest to features, and the sunset slips silently | 3 | 3 | Any two consecutive sprints with zero completed deprecation slices | Book deprecation slices into sprint plans first, not last; count completions at the review | Leo | 2026-02-06 |

Register notes. The priority order reads: R3 first on impact, R1 second on likelihood-impact combination, and R4 third as the row that turns migrations from eventful to quiet. The three share a property this file has seen in the enterprise-integration case: their experiments are conversations, logs, and diffs, and their decision dates exist to force contact with reality while contact is still cheap.

R2 is the register's spine and the row reviewers will most want to cut as "obvious." It stays because it is the failure the team has already half-committed to: the sunset date has moved once informally already, and the slip policy's whole value is that it was agreed in January, in writing, when nobody specific was asking.

R12 is the honest row. Deprecations do not usually fail loudly; they fail by losing every sprint-planning negotiation for two quarters, and the register treats attention decay as a first-class risk with an indicator (slice completions) rather than a mood.

### 15.3 Top-three deep dives

<a id="c15-deep-dive-1"></a>

R3 - the customer who says no. This row carries the register's only 5 because its consequence is the project's negation: a top-volume consumer refusing to migrate converts the sunset from a decision into a negotiation, and negotiations with revenue attached do not end on calendars. The mechanism is asymmetry of information: the customer knows their integration's age, their team's capacity, and their leverage, and the vendor currently knows none of the three - which is why the row's experiment happens before the public notice, while the conversation is still private.

The experiment is the five calls: Leo contacts the top-5 consumers by volume, states the date plainly, and asks for written migration intent - a named owner on their side and a target quarter, or a written objection with reasons. The cost is a week of calls and emails; what it answers is which of the five are migrations (scheduled work) and which are negotiations (terms to be settled), and those are different registers wearing one name.

The decision it buys is the escalation path per consumer: migrations get self-serve support; objections get a commercial conversation with the account team, with the sunset's pricing of an extension attached - the slip policy from R2 exists precisely so that this conversation has a floor. The indicator is the written-intent count against the top-5 list, read every Thursday; the kill criterion is any top-5 consumer at 60 days before sunset without intent or signed extension, which triggers the enforcement sequence (R9's per-caller deadline notices) rather than more conversation, because the alternative to enforced sunsets is eternal ones.

<a id="c15-deep-dive-2"></a>

R1 - the callers you cannot name. The mechanism is the census's original sin: 214 integrations is the count of callers Parcelform knows about, and the ones it does not know about are structurally invisible - the cron script copied between jobs, the agency integration resold under three brands, the acquired product whose v1 key predates the acquisition. These callers appear in no dashboard until they appear in an incident, and October 1 is when they appear.

The experiment is the full caller log: Leo enables identity, user-agent, and endpoint logging for fourteen days and reconciles every observed caller against the census list. The cost is a logging change Amara estimates at two days plus Leo's reconciliation week; what it answers is the real denominator - the sunset's true population, which every downstream estimate (support load, enforcement sequencing, comms) silently assumes.

The decision it buys is the census's completeness gate: the public notice goes out only after the log window closes and the census absorbs its findings, because a notice that undercounts its audience has to be corrected publicly, and corrected deprecation notices are how R10's reputation risk cashes in. The indicator is the unknown-caller count per 14-day window; the kill criterion is any unknown caller discovered after the enforcement phase begins, which pauses that caller's deadline sequence and re-opens the reconciliation, because a surprise in October means the census method has a hole that the next surprise is already using.

<a id="c15-deep-dive-3"></a>

R4 - the undocumented contract of v1's behavior. The mechanism is archaeology inverted: over five years, v1 has accumulated behaviors nobody wrote down - the retry window that tolerates duplicate submissions, the field that silently truncates rather than rejects, the response ordering that three integrations secretly depend on - and the migration guide, written by people who read the spec, maps the spec. Every divergence between the spec and the accumulated behavior is a migration bug the customer discovers in production.

The experiment is the behavior diff: Amara replays a 100-call corpus of real production v1 traffic against v2, diffs every response field, status code, timing behavior, and side effect, and writes each divergence into the migration guide with the workaround stated. The cost is four days including corpus collection; what it answers is what v1 actually is, as distinct from what v1 was specified to be - which is the document the migration guide should have been based on in the first place.

The decision it buys is the guide's completion gate: the migration checker (R7's self-serve tool) validates against the documented divergences, and no caller's enforcement sequence starts until their integration has passed the checker, which converts the diff from documentation into enforcement. The indicator is the migrated-integration defect count attributable to undocumented behavior; the kill criterion is the second such defect per integration class, which re-opens the diff for that class, because the first defect is a miss and the second is a method failure.

### 15.4 Notes on the remaining rows

<a id="c15-row-notes"></a>

R2 - the slip policy. One 30-day extension maximum, priced (a defined fee or a defined concession), signed by the sales lead, and published with the notice; the row's value is that the extension conversation, when it comes, has a shape nobody has to invent under pressure.

R5 - the stampede. The load test shapes September's cutover pattern (every procrastinator migrating in the same fortnight) at 1.5x v1's peak; the row exists because capacity planning against a stampede is different from capacity planning against growth, and the difference is concentration, not volume.

R6 - the internal consumers. The repo and artifact sweep is an afternoon and reliably finds the SDK sample code, the bulk exporter, and the onboarding tutorial still pinned to v1; internal consumers migrate first by policy, because a vendor that runs its own dead API teaches its customers that dead APIs are fine.

R7 - the office hour. The self-serve checker plus one staffed weekly office hour is the whole support plan; the measure is checker usage against ticket volume, and the row's success is the ticket curve bending before August instead of after it.

R8 - the retention note. One counsel hour, one written note, dates in the sunset checklist; the failure it prevents is the October argument about whether v1 logs containing customer payloads may be deleted, conducted without counsel, in an incident channel.

R9 - the kill switch. The per-caller flag behind config, drilled end to end with a 410 response and a migration-focused error body, is what makes the sunset administrative rather than aspirational; its date sits before the notice so that the notice can honestly contain a deadline.

R10 - the dry run. Two friendly customers read the announcement and FAQ before publication; the row's cheap experiment exists because deprecation notices are read by strangers in their worst week, and the draft that survives two skeptical readers survives the internet.

R11 - the docs sweep. One day to update or banner every page mentioning v1, repeated monthly; the row's indicator is the sweep's own findings, because documentation drift is the only force actively recruiting new v1 users during the sunset.

R12 - the slice-first rule. Deprecation slices are booked into sprint plans before feature work, and the count of completed slices is read at the Thursday review; the row's kill criterion is two consecutive empty sprints, which escalates to the engineering director, because attention decay compounds silently and October is not forgiving.

Cross-row observations. Four rows consume the census (R1) as their input: R3's top-5 list, R6's internal additions, R7's checker's per-caller state, and R9's enforcement sequencing all read the same list, maintained by Leo, with a last-known-contact date per caller. The census is this register's hub artifact in exactly the way the classification table was in Case 12 and the golden set was in Case 05.

### 15.5 Register review cadence

<a id="c15-cadence"></a>

The register is reviewed Thursdays for thirty minutes; the first item is the census's completeness (known callers, unknown-caller count from the log windows, internal additions), the second is the top-5 intent list, and the third is the slice-completion count. The order is deliberate: population, commitments, attention - the three things a sunset loses first.

Out-of-band triggers: any unknown caller surfaced by the logs, any top-5 consumer changing their stance in either direction, any request from any account team to move the date, and any public thread mentioning the sunset. The first and third triggers are the important pair: one is the census finding what it exists to find, the other is the slip policy meeting its first test.

The monthly ritual is the docs sweep (R11) plus a one-paragraph status published internally to the sales organization, because account teams propagate the sunset's reality to customers only if they are fed it on a schedule.

Retirement discipline: R2 and R3 retire by their January dates as decided; R1, R6, R10, R12 retire by early March; R4, R5, R9, R11 retire as their gates pass; R7 and R8 stay alive until after sunset - R7 because support load peaks in the final month, R8 because retention obligations execute at and after sunset. The register closes 60 days after the sunset, and its closing entry is the v1 logs' deletion certificate, which is the file's most literal example of a register ending with its own last row.

### 15.6 Retirement map and rejected candidates

<a id="c13-exit-map"></a>

The retirement map fixes, in advance, how each row is expected to leave the register, under the same divergence rule as every case in this file.

| ID | Expected end | Expected point | Why in one line |
| --- | --- | --- | --- |
| R1 | Mitigated (census complete) | 2026-02-13 | Log windows reconciled; census absorbs unknowns; completeness gate passed |
| R2 | Decided | 2026-01-16 | Slip policy signed and published with the notice |
| R3 | Mitigated | 2026-02-27 | Top-5 intent or extensions in writing; escalation path exercised |
| R4 | Mitigated | 2026-03-06 | Behavior diff complete; guide and checker grounded in it |
| R5 | Mitigated | 2026-02-20 | v2 load-tested at 1.5x stampede shape |
| R6 | Mitigated | 2026-01-23 | Internal consumers in the census and migrated first |
| R7 | Mitigated | 2026-08-07 | Checker adopted; office hour staffed; ticket curve bent before August |
| R8 | Decided | 2026-03-13 | Retention note written with dates into the checklist |
| R9 | Mitigated | 2026-02-27 | Per-caller enforcement drilled end to end |
| R10 | Mitigated | 2026-01-30 | Announcement dry-run absorbed; FAQ revised |
| R11 | Mitigated (monthly sweep) | 2026-02-13 | Sweep complete; repeats monthly until sunset |
| R12 | Mitigated | 2026-02-06 | Slice-first rule adopted; completion count nonzero |

Three candidates were raised in the pre-mortem and deliberately not registered.

| Candidate | Disposition | Reason |
| --- | --- | --- |
| v2's own future deprecation someday | Cut | A real question for the architecture register, not this project's; recording it here would be a calendar entry cosplaying as a risk |
| Pricing changes during migration used as an incentive | Merged into R3 | It is one of the commercial levers the objection conversation holds; a second row would let pricing escape the slip policy's floor |
| Job loss or team reorganization on the customer side stranding an integration mid-migration | Merged into R1 | The census already tracks per-caller last-contact dates; re-engagement is enforcement sequencing, which R9 owns |

What this case adds to the set is the census pattern and the slip policy, which are the two mechanisms every deprecation needs and almost none write down: know the real population, and fix the date's price before anyone asks to move it. The register's other addition is its honesty about attention - R12 treats the project's own decay as a monitored risk, because sunsets are lost to sprint-planning negotiations far more often than to engineering.

## 16. Case 14 - Open-source release

<a id="case-14-open-source"></a>

### 16.1 Context

<a id="c14-context"></a>

Kelpwire is a forty-person payments-infrastructure company whose reconciliation engine matches transactions across ledgers, and its matching-rules library - Signalpost, nine thousand lines, no customer data, no company endpoints - has been asked for publicly three times this year: by recruits evaluating the engineering culture, by a conference audience after a talk, and by the two largest prospects' diligence teams. The project publishes Signalpost to GitHub under MIT with a DCO, a documentation site, and a declared release cadence, on 2026-03-03, followed by a deliberate quiet window: no launch push, no Show-HN style promotion until April, chosen so the first cohort of external users arrives at walking pace instead of stampede pace.

The team is Vera Lindgren (maintainer, who authored most of the library), Hugo Barros (engineering, who builds the public release pipeline), and Nadia Reiter (developer relations, who owns the support surface). The register was seeded by a TPL-08 pre-mortem against one question, chosen for its texture: it is October, the repository has four hundred stars, sixty open issues, no release since June, and a security thread on a developer forum's front page - why?

What separates this register from the others in this file is the audience: every prior case shipped to customers the company chose, and this one ships to strangers the company cannot vet, cannot call, and cannot un-ship to. The artifacts are commitments - a license, a support surface, a roadmap promise, a public history - and the register prices them accordingly: two of its three highest-impact rows are about exposure (what the history reveals) and rot (what an unmaintained public project communicates), because publishing is permanent and even deletion is a reputational event.

The register prices reputation asymmetrically on purpose. A private company's bug is a changelog entry; a public repository's bug is a thread, and threads are indexed. That asymmetry is why the history scan's date precedes the publish date absolutely, why the disclosure policy is rehearsed before anyone can file an issue, and why the support surface is defined before anyone can assume it.

Ownership follows the build team per R-PLAN-45: Vera owns the rows whose decisions require reading the library's behavior and scope, Hugo owns the pipeline and infrastructure rows, Nadia owns the community-facing rows. No row is owned by "the company," because open-source risks owned by companies are owned by nobody, and the register is where that default gets refused.

One structural comparison for readers of Case 04: the vendor-dependency case buys exit through a port seam, because the danger is being unable to leave; the open-source case buys limits through a support surface, because the danger is being unable to stop. Both are boundary-drawing rows, and both hold their registers' earliest dates.

| Field | Value |
| --- | --- |
| Project window | 2026-01-12 through publish 2026-03-03; active register window through 2026-06-02, then quarterly maintenance reviews |
| Team | Vera Lindgren (maintainer), Hugo Barros (engineering), Nadia Reiter (developer relations) |
| Ranked attributes | No public exposure surprises first, sustainable maintainership second, honest adoption signal third |
| Hard constraints | MIT license with DCO; quiet launch window until April; maintainer time is one senior engineer's side allocation |
| Register seeded by | TPL-08 pre-mortem plus a full-repo audit (history, content, build-from-clean) run in January |
| Register status | Active; reviewed Thursdays, 30 minutes, during the launch window |

| Speaker | The fear as stated in the pre-mortem | Became row |
| --- | --- | --- |
| Hugo | A commit message from 2022 references an internal system by name, and someone finds it in week one | R2 |
| Vera | The front-page week brings ninety issues, we answer none of them well, and the repo becomes a monument to abandonment | R1 |
| Nadia | Someone files a real vulnerability as a public issue with a working exploit in the text | R5 |
| Hugo | A stranger clones the repo, runs the build, and it fails on a step that works only on Vera's machine | R4 |
| Vera | The internal copy keeps evolving while the public one rots, and they are unrecognizable to each other by summer | R6 |
| Nadia | A large enterprise adopts it, requests a roadmap of enterprise features, and the library stops being a library | R9 |

### 16.2 The register

<a id="c14-register"></a>

| ID | Risk | L | I | Indicator | Cheapest experiment | Owner | Decision date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | Maintainership burden exceeds capacity: issue volume outruns the team's response budget and the project rots in public | 4 | 4 | Median first response to an issue above 7 days for two consecutive weeks | Define the support surface (scope statement, response-time expectation, issues vs discussions policy) and rehearse one triage week on a synthetic backlog | Vera | 2026-02-06 |
| R2 | Internal assumptions leak through the published history: company names, endpoints, credentials, customer identifiers in commits or files | 3 | 5 | Any secret-scan or identifier-grep hit in the full history or working tree | Run a secrets scan plus an identifier grep across the complete git history before publish; run it again in CI forever | Hugo | 2026-01-23 |
| R3 | License and support mismatch: users assume SLAs, paid support, or usage rights the project does not offer | 3 | 3 | Any assumption about support or warranty appearing in issues or email | Write the support disclaimer and usage policy into the README before launch; one-hour counsel read | Nadia | 2026-01-30 |
| R4 | The contribution flow is unusable: build, test, and docs instructions fail on a clean machine, and PRs stall before they start | 4 | 3 | Any external PR or issue reporting a build failure on setup | Fresh-clone drill: a person who never touched the repo builds and runs tests from written instructions on two clean machines | Hugo | 2026-01-30 |
| R5 | A vulnerability report arrives publicly (a GitHub issue with exploit text) and disclosure is handled badly | 2 | 4 | Private vulnerability reporting not enabled, or any exploit text in a public issue | Enable private vulnerability reporting; write the disclosure policy page; dry-run the process on a fictional report | Vera | 2026-02-13 |
| R6 | The internal and public copies fork silently: internal fixes never mirror outward, and the public version rots while the internal one ships | 4 | 4 | Any internal commit touching the vendored library without a mirrored PR | Adopt the single-source rule: internal builds consume the public artifact; reconcile for one sprint before publish | Hugo | 2026-02-20 |
| R7 | Adoption fails silently: downloads exist, integrations do not, and no feedback loop says why | 3 | 2 | Any month where downloads grow and integration reports stay flat | Run five outreach interviews with early integrators; record why each did or did not integrate | Nadia | 2026-03-06 |
| R8 | Contribution licensing is unresolved: DCO versus CLA undecided, and the first real external contribution stalls in legal review | 3 | 2 | Any external contribution of substance awaiting a licensing decision | Decide DCO versus CLA with counsel in one session; wire the bot; test a contribution from a friendly account | Nadia | 2026-02-06 |
| R9 | Roadmap capture: a large adopter's feature requests skew the library away from its purpose | 3 | 3 | Any single issue thread above 30 comments or 500 reactions pulling scope | Publish the scope and non-goals section; draft the polite-no template with a written rationale | Vera | 2026-03-13 |
| R10 | Release engineering is undisciplined: no semver, no changelog, and users pin to broken minors | 3 | 3 | Any release without a changelog entry, or any breaking change in a minor | Adopt semver plus changelog automation for two internal releases before publish; drill one bad-release revert | Hugo | 2026-02-27 |
| R11 | Bus factor of one: Vera is the only person who can answer "why is it built this way," and her absence freezes the project | 3 | 3 | Any design question only Vera can answer in a given week | Hugo ships one feature end to end from issue to release before publish, using the written docs only | Hugo | 2026-02-13 |
| R12 | Employer sponsorship shifts: a reorg, budget cut, or strategy change orphans the project while a community is attached to it | 2 | 4 | Any internal signal that the library's team allocation is under review | Write the one-page ownership-and-succession note (what happens if internal sponsorship ends); get a leadership signature | Vera | 2026-03-20 |

Register notes. The priority order reads: R2 first as the register's only impact-5 row and the one whose decision date must precede publish absolutely; then R1 and R6, the two rows about sustainability, which between them decide whether the project exists in a year; then the flow and governance rows. R-PLAN-46's cheapest-experiment rule works hard here: most experiments in this register are rehearsals and policy sentences, and their cheapness is the point - open-source failures are almost never expensive to prevent and almost always expensive to reverse.

R2 and R6 are the register's two permanent rows: the history scan reruns in CI forever because every future commit can leak, and the single-source rule never retires because forking is a process, not an event. This register, like Case 04's, ends with survivors by design.

R12 is the row teams skip and communities remember: a public project abandoned by its sponsor is a small reputational event for the company and a large one for the people who built on it, and the succession note costs an afternoon while everyone still agrees.

### 16.3 Top-three deep dives

<a id="c14-deep-dive-1"></a>

R2 - the history you publish. This row is the register's only impact-5, and its mechanism is totality: a repository's history is not a summary, it is the complete record - every commit message written in a hurry, every config file with a staging endpoint, every "temporary" credential removed in a later commit but present in an earlier one forever. Publishing the working tree publishes all of it, and the failure mode is not malice but the enthusiasm of a stranger's first-week clone-and-grep.

The experiment is the full-history audit: Hugo runs a secrets scanner and an identifier grep (company names, internal hostnames, customer identifiers, internal ticket numbers) across every commit in the history, not just the final tree, and reviews every hit with Vera for severity. The cost is one day of scanning plus a day of review; what it answers is whether the history can be published as-is, needs a history rewrite, or needs a fresh-start repository - three options with very different costs, which is exactly why the answer is bought before the publish date and not after.

The decision it buys is the publish form: a clean history publishes directly, a stained history is rewritten before publish (with the rewrite's own risks, broken references and lost context, accepted knowingly), and an unrecoverable history gets a fresh repository with the old one archived privately. The indicator is the scan itself, which moves into CI permanently so every future commit is checked against the same rules; the kill criterion is any hit discovered after publish, which triggers the incident process - credential rotation first, history rewrite second, disclosure third, in that order, because after publish the register's job is incident response and the pre-publish rows are what kept it out of that branch.

<a id="c14-deep-dive-2"></a>

R1 - the support surface is the product. This row ranks with R6 because together they are the project's sustainability, and the mechanism is a number nobody has written down: the response budget. A public repository generates issues at a rate the team has never experienced, and the front-page week can generate ninety of them; the project's reputation is set less by bug counts than by the median time to a first human response, and "first response" includes the response that closes an issue as out of scope - politely, quickly, with a reason.

The experiment is the support-surface definition plus the rehearsal: Vera writes the scope statement (what the library is and is not), the response-time expectation, and the issues-versus-discussions policy; then the team rehearses one triage week on a synthetic backlog of thirty issues - feature requests, misuse reports, genuine bugs, hostile messages, and the one real vulnerability - routing each within the budget and recording the time each took. The cost is two days including the synthetic backlog; what it answers is whether the declared policy survives contact with real-shaped volume, and what the team's actual hours-per-issue cost is.

The decision it buys is the staffing truth: the rehearsal's numbers either fit inside the maintainer-time allocation, or they do not, and if they do not, the surface shrinks before launch - fewer supported platforms, a slower stated cadence, discussions over issues - because a promise made in a README is a promise the register has just priced. The indicator is the median first-response time on the real repo, watched weekly by Nadia; the kill criterion is two consecutive weeks above seven days, which triggers the surface-shrink conversation rather than heroic evenings, because the register's whole position is that sustainable mediocrity beats unsustainable excellence in a public artifact.

<a id="c14-deep-dive-3"></a>

R6 - the fork that rots. The mechanism is the oldest one in open-sourcing: the company keeps building on its internal copy because shipping does not wait, the public copy receives fixes when someone remembers, and six months later the two copies share a name and nothing else. The failure is doubly bad because it is invisible until it is public - an external user files an issue against behavior the internal copy fixed in February, and the team's response options are all embarrassing.

The experiment is the single-source rule: internal builds consume the public artifact - the same package an external user would install - and the one-sprint reconciliation before publish merges the divergences that five years of internal-only development created. The cost is one sprint of Hugo's time plus the CI plumbing that makes internal consumption of the public artifact automatic; what it answers is whether the company can survive eating its own public cooking, which is the entire premise of the library's public existence.

The decision it buys is the fork-detection tripwire: the internal monorepo's CI fails on any commit touching the vendored library that does not arrive through the public artifact's version bump, and the rare legitimate exception (a security fix that must ship internally before publish) requires a mirror PR filed within one working day. The indicator is the tripwire's violation count, watched by the build itself; the kill criterion is any week where the public version lags the internal one knowingly, because a known lag is a policy decision the register has not authorized, and unknown lags are how the two copies become strangers.

### 16.4 Notes on the remaining rows

<a id="c14-row-notes"></a>

R3 - the disclaimer. The support disclaimer and usage policy are README sentences written before launch and read once by counsel; the row exists because the alternative is discovering the assumptions in an email from someone's procurement department, where they arrive as demands rather than questions.

R4 - the fresh-clone drill. The drill uses two clean machines - one CI runner, one ordinary laptop - and a volunteer who never touched the repo; every step that works only from memory or only on Vera's machine is a gap the first external contributor would have found, and the drill finds them while they are still cheap to fix.

R5 - the disclosure rehearsal. Private vulnerability reporting is enabled before launch, the policy page is written, and the dry-run walks a fictional report from intake to coordinated disclosure with the clock running; the row's date precedes publish because the first real report does not wait for the process to be finished.

R7 - the honest signal. Download counts are mood, integration reports are evidence; the five outreach interviews with early integrators produce the why-or-why-not record that no metric provides, and the row's low impact reflects that failed adoption is survivable - silent failed adoption is what wastes a year.

R8 - the licensing decision. DCO (lightweight, sign-off based) versus CLA (heavier, more control) is a one-session decision with counsel, wired into the contribution bot and tested with a friendly contribution; the row's failure mode is the first substantive external PR dying in an unowned legal queue, which is how projects acquire reputations for being closed.

R9 - the scope statement. The non-goals section is the polite-no's reference implementation: a large adopter's enterprise-feature requests are answered by pointing at the section, and the row's draft template lets the team decline with reasons rather than with silence.

R10 - the release discipline. Two internal releases run on semver plus changelog automation before publish, and the bad-release revert is drilled; the row exists because public versioning is a contract with strangers who pin to it, and the first broken minor is how that contract gets breached.

R11 - the second brain. Hugo shipping one feature end to end, from issue to release, using the written documentation only, is the experiment; the row's success is a maintainer who can take a vacation, and its indicator is the weekly count of questions only Vera can answer.

R12 - the succession note. One page: what the project is, who owns it, what happens to it if internal sponsorship ends (archival policy, handoff options, the community's notice rights), signed by a leader with authority over the library's future. The signature is the artifact; the conversation it forces is the value.

Cross-row observations. Three rows share one asset: the support surface (R1) is referenced by R3's disclaimer, R5's disclosure policy, and R9's scope statement, all of which state edges of the same boundary. The register's quiet economy mirrors Cases 05 and 12 - one central artifact, several rows consuming it - and the maintenance review keeps the four documents consistent with each other, because a boundary that four documents describe inconsistently is four different boundaries.

### 16.5 Register review cadence

<a id="c14-cadence"></a>

The register is reviewed Thursdays for thirty minutes during the launch window; the first item is the median first-response time, the second is the tripwire's violation count, and the third is the issue backlog's age distribution. Those three numbers are the project's sustainability in miniature - response health, fork health, and debt health - and the review reads them before reading any issue.

Out-of-band triggers: any security report through any channel, any scan hit in the history or working tree, any tripwire violation, and any front-page or aggregator traffic event, which re-opens R1 immediately because volume is the one input the rehearsal could only approximate.

The April 7 review is the launch window's summit: the register is re-scored against a month of real external contact, the support surface is adjusted to measured reality, and the register's active window is confirmed or extended. The monthly ritual after the window closes is the maintenance review, thirty minutes, quarterly, where the two permanent rows (R2's scan, R6's tripwire) report and everything else is assumed quiet.

Retirement discipline: R2, R4, R8, R10 retire by their January-February dates as mitigated; R3, R5, R9, R11, R12 retire as their artifacts are published and signed; R1 and R6 convert into standing mechanisms with named watchers; R7 retires at the summit with its evidence recorded either way. The register's honest end state is two permanent survivors and one honest verdict on adoption - which is, for a public artifact, the complete set of truths worth maintaining.

### 16.6 Retirement map and rejected candidates

<a id="c14-exit-map"></a>

The retirement map fixes, in advance, how each row is expected to leave the register, under the same divergence rule as every case in this file.

| ID | Expected end | Expected point | Why in one line |
| --- | --- | --- | --- |
| R1 | Mitigated (standing) | 2026-02-06 | Support surface defined and rehearsed; median response time monitored weekly |
| R2 | Mitigated (permanent scan) | 2026-01-23 | Full-history audit clean; scan permanent in CI |
| R3 | Mitigated | 2026-01-30 | Disclaimer and usage policy published; counsel read |
| R4 | Mitigated | 2026-01-30 | Fresh-clone drill green on two machines; setup gaps fixed |
| R5 | Mitigated | 2026-02-13 | Private reporting enabled; policy page live; dry-run done |
| R6 | Mitigated (standing tripwire) | 2026-02-20 | Single-source rule live; reconciliation sprint done |
| R7 | Decided | 2026-03-27 | Outreach interviews recorded; adoption verdict accepted either way |
| R8 | Decided | 2026-02-06 | DCO chosen; bot wired; friendly contribution tested |
| R9 | Mitigated | 2026-03-13 | Scope and non-goals published; polite-no template drafted |
| R10 | Mitigated | 2026-02-27 | Two internal releases on semver; revert drilled |
| R11 | Mitigated | 2026-02-27 | Hugo shipped a feature end to end on docs only |
| R12 | Mitigated | 2026-03-20 | Succession note signed by leadership |

Three candidates were raised in the pre-mortem and deliberately not registered.

| Candidate | Disposition | Reason |
| --- | --- | --- |
| Star count and trending as launch metrics | Cut | Vibes, not risks; the register measures response health and integration reality, which are the controllable inputs to whatever the stars do |
| Licensing of embedded third-party code | Merged into R2 | The audit already reads every dependency's license; a second row would split one scan across two owners |
| Documentation site infrastructure and cost | Cut | Operational, scheduled, and owned as a task with a date; nothing about it is uncertain |

What this case adds to the set is the permanence discipline: the register's earliest dates guard irreversible acts (publishing history, promising support, declaring scope), and its permanent rows guard continuous ones (leaking, forking). The general lesson closes the case series: a register is a budget of attention and evidence, and its rows exist to make the team spend both while spending is still cheap - which is the sentence every case in this file has been circling.

## 18. Register maintenance and retirement

<a id="register-maintenance-and-retirement"></a>

The fourteen cases above show registers being born well - seeded by a pre-mortem, scored on anchored scales, dated before delivery starts. This section shows them being kept well and put down well, because a register's working life is longer than its founding meeting, and most registers are ruined in the keeping rather than the filling. Nobody decides to stop maintaining one; the reviews get skipped once and then as a habit, the dates slide without entries, the rows stay past their usefulness, and by the third month the artifact that opened the project describes a project that no longer exists. Maintenance is therefore treated here as its own discipline, with three motions, an evidence bar for each, a detection sweep for rows that stop moving, and an end-of-life procedure - none of which TPL-06's columns enforce by themselves and all of which the cases practice in their cadence and retirement-map sections.

The section generalizes what the cases do locally. Case 01 rewrites its register at each funding milestone and keeps the prior version so drift stays visible; Case 03 retires by shard as reconciliation gates pass; Case 06 closes one calm week after launch and hands converted rows to the standing operational register; Case 13 closes sixty days after the sunset with a deletion certificate as its last entry; Case 14 converts to a quarterly maintenance review in which two permanent rows report and the rest are assumed quiet. Those are the right local choices for those projects. Underneath the variation runs the same machinery - a cadence every cadence obeys, an evidence bar every retirement crosses, a date discipline every decision date serves - and this section is that machinery written down once, so the fifteenth register does not have to rediscover it.

Read this section after your register has survived its first month, because maintenance is easiest to learn on a register already alive: the motions are obvious in retrospect and nearly invisible in prospect, and a reader who has not yet watched a row age will not feel the difference between a quiet indicator and a dead one.

### 18.1 The three maintenance motions

<a id="maint-motions"></a>

Every register lives or dies by three motions, and each has a distinct output:

- Review, the cadence motion: on a schedule, against a fixed agenda, the register is compared against observed reality, and the output is a review-log entry for every row touched.
- Retire, the exit motion: rows leave the active register as decided, mitigated, or accepted, with evidence recorded, and the output is a shorter register with unchanged honesty.
- Rescore, the correction motion: a row's likelihood or impact changes when the world has changed, and the output is a score defensible from the review log rather than from memory.

A register whose log shows all three motions regularly is being maintained; a register whose log shows only additions is what section 2 called a diary. The motions are deliberately cheap, and their cost is bounded by the same logic as the cheapest experiment: a review decision costs a sentence, a retirement costs one sentence of evidence, a rescore costs the old number, the new number, and the reason. When maintenance starts to feel expensive, the usual cause is a motion performed without its evidence - a retirement argued for twenty minutes because nobody can say what would have counted as mitigated, or a rescore debated because the original score was never anchored to anything. The expense is diagnostic; it locates the missing artifact.

One named person keeps the register, and that person is not automatically any row's owner. R-PLAN-45 gives every row an owner; the register itself needs a keeper who runs the cadence, enforces the evidence bar, and performs the motions when the meeting fails to. In the cases the keeper is usually whoever ran the pre-mortem, and their authority is procedural rather than substantive: they do not decide whether a risk is real, they decide whether the register is currently telling the truth. Teams that skip the role discover mid-project that the register belongs to whoever last edited it, which is how orphaned documents happen; R-PLAN-52's visibility requirement is empty without one.

The motions fail in a fixed order, and the order matters for repair. Cadence fails first - reviews get skipped while everyone still intends to resume - then retirement fails as rows stick to the register because nothing forces their exit, then rescoring fails last as scores fossilize into the register's original opinions. The repair order is the reverse: restore the cadence before trying to fix the rows, because a rescore performed without a working review is just a fresher lie.

Tooling follows the artifact, not the other way around. The register is a document with a log beside it - a spreadsheet and a meeting-notes file are enough - and ticket trackers make poor registers because they are built for work items, not for risks: their dates are due dates, their owners are assignees, and their workflow states have no "accepted with a named re-examination date." The register's columns are TPL-06's; keep the artifact's shape even when the tool insists on another.

### 18.2 Review cadence

<a id="maint-cadence"></a>

The cases review at rhythms that look different and are the same. Case 01 takes thirty minutes at the Friday review; Case 02 splits a fifteen-minute critical-path standup from a biweekly full review; Case 03 reviews on shard windows with a five-minute pre-flight and post-flight; Case 06 walks store-calendar checkpoints; Case 14 reads three numbers before reading any issue. The shared shape is a fixed agenda in a fixed order: rows whose decision dates fall inside the near window, rows whose indicators fired since the last review, then the top rows by current score. The order is the discipline - dates first because they are the register's promises, indicators second because they are the register's senses, score last because attention is finite and should land where consequence is largest.

Cadence follows the project's clock speed, not the calendar's default. Active delivery earns a weekly slot; a steady-state build earns biweekly; a quiet tail - a migration's reverse path, a deprecation's long goodbye, a post-launch watch - earns monthly or quarterly, with the transition recorded rather than implied. What is never allowed is cadence chosen by whoever is busiest this month: the register's rhythm is a property of the plan, and when the plan's clock speed changes under R-PLAN-51's replan triggers, the cadence changes with it, on the record.

The timebox is part of the mechanism, not a courtesy. Thirty minutes forces rows to arrive already maintained - indicators read before the meeting, evidence drafted by the owner, extension requests drafted by the owner - so the meeting decides rather than gathers. A row that genuinely needs more than its slot gets an out-of-band working session between reviews, and the review records only that session's outcome; the review that tries to resolve everything on the spot becomes the project's slowest recurring hour and stops being attended, which is how cadences die.

Attendance follows the agenda. Row owners attend when their rows are up, the keeper attends always, and everybody else attends when their contribution is on the agenda and may otherwise skip. A register review is not a status meeting, and the fastest way to kill it is to let it become one - status belongs to the delivery sync, and the register's half hour works only while its content is decisions, evidence, and dates.

Out-of-band triggers are part of the cadence, not an exception to it. Every case arms specific triggers - an impact-5 row firing, an owner change, a vendor's changelog entry, a rejection letter from a store or a regulator - and a trigger fires a review the day it is observed, not at the next scheduled slot. The trigger list is itself maintained: each review ends by asking whether any new trigger should be armed, because a project's failure surface moves, and last month's trigger list was tuned to last month's surface.

Skipped reviews are recorded, not absorbed. A skipped review earns a log line saying it was skipped and why, and two consecutive skips arm a trigger of their own, because a register that stops being read has stopped being true, and the skip pattern is how that failure announces itself early enough to be reversed.

The review log is the cadence's output, and it has a grammar: one line per decision, containing the row ID, the decision, the one-sentence evidence or reason, and who made it. The log lives beside the register rather than inside it, so the register stays readable while the log accumulates, and the log is what makes the register auditable by someone who was never in the room - the difference between a maintained register and a well-kept rumor.

Async variants are legitimate for distributed teams, with two adjustments: the agenda is posted in writing before the slot and each row owner responds in writing against it, and any row whose written responses do not converge is pulled into a live fifteen-minute call rather than left to simmer in a thread. The rhythm matters more than the medium; what cannot survive is the review that happens only when someone remembers it.

The register is updated in the meeting, not after it. Scores, dates, dispositions, and the log lines change while the room is still together, because the meeting's memory is the cheapest accurate source and the after-meeting edit is where drift enters: someone reconstructs the decision from their notes, quietly rounds the evidence into agreement, and the register records a decision the room did not quite make. The review's last two minutes are editing time, and the keeper guards them.

New rows are admitted through the same gate whether they arrive at review or between reviews: proposed in writing with an indicator, an experiment, an owner, and a date before they are discussed, and admitted by the review rather than by whoever argued first. The gate keeps the register from becoming a suggestion box, which is 19.8's counting pattern wearing a process hat.

### 18.3 Retires-as-mitigated criteria

<a id="maint-retire-criteria"></a>

Rows leave the active register in exactly three ways - decided, mitigated, or accepted - and each carries its own evidence bar:

- Decided: the experiment produced its answer and the plan did or did not change because of it; the evidence is the recorded verdict and the decision it bought.
- Mitigated: the risk's likelihood or impact was actually reduced, not argued away; the evidence is the working mitigation plus a quiet indicator over a stated interval.
- Accepted: the exposure was examined and consciously retained; the evidence is a sentence naming who accepted it, what is being lived with, and when it will be looked at again.

Retires-as-mitigated specifically requires three things, in this order. First, the mitigation exists and is checkable - a gate that runs, a contract that is signed, a test that executes, a rehearsal that produced a report - because task completion is not risk reduction and a closed ticket is not evidence. Second, the indicator has been quiet for a stated interval, typically two consecutive reviews or a named number of weeks, because a mitigation the indicator has never had occasion to test is a mitigation still on probation. Third, the owner records one sentence of evidence in the review log, in the register's own words, because a retirement that leaves no sentence cannot be audited and cannot be learned from.

The distinction between "we did the mitigation work" and "the risk is mitigated" is where registers lie to themselves most often. The work is a task, and tasks complete on effort; the risk is mitigated when the world has observably changed. Case 03 retires rows per shard as their reconciliation gates pass, not when the backfill scripts were written; Case 06 retires its capacity row when the load rehearsal passed with scaling rules enabled, not when the test was scheduled. The pattern is deliberate: the evidence sentence names the observation, and the observation is downstream of the work.

Some rows do not retire; they convert. A standing scan, a tripwire, a merge check, a monitor with a named watcher - these are rows whose mitigation is a permanent mechanism, and the retirement map marks them as converting rather than dying. Conversion is recorded with the same rigor as retirement: the mechanism's name, its watcher, its cadence, and where it lives next - usually the standing operational register that Cases 06 and 08 hand rows to, or the standing artifacts Case 07's security rows become. A converted row's ID keeps pointing at the mechanism so the register's history stays traceable to what replaced it.

Premature retirement has two common cheats, and the retirement map exists to catch both. The first is retiring on task completion, covered above. The second is retiring by calendar - the date arrived, so the row quietly left, as if dates resolved risks instead of forcing decisions about them. Every case states the divergence rule as the repair: an exit that differs from the map gets a sentence in the review log explaining why, and an exit nobody can explain in one sentence goes back on the active register until someone can.

Retirement is reversible, and the re-opening rule is what makes the evidence bar safe to enforce. A retired row re-opens under its old ID when its indicator fires again or its mechanism breaks - never as a new row with a new number, because a new number is how a register forgets it has seen this before. The re-opened row inherits its own history: prior scores, prior evidence, the original experiment's answer, all of which make the second pass faster and the register smarter.

Who may retire a row is settled procedure: the owner proposes the retirement with its evidence sentence, the review confirms it against the retirement map, and the keeper records it. A row does not leave the register because its owner is tired of it, because its owner left the company, or because the meeting ran long - the three commonest ways rows escape registers without evidence, and the reason the confirmation step exists.

Acceptance has its own discipline, and it is not the lazy default it resembles. An accepted row names its exposure in one sentence, names who accepted it, and sets its own re-examination date, because acceptance is a decision with a shelf life, not a discharge. Case 14's R7 and Case 05's R4 leave their registers as decided and accepted with evidence recorded either way, which is the standard: acceptance is written down with the same care as mitigation, or it is not acceptance, it is avoidance with paperwork.

### 18.4 Decision-date discipline

<a id="maint-date-discipline"></a>

The decision date is a commitment to decide - proceed, mitigate, or accept - not a deadline to finish, and maintenance is where that commitment is enforced or quietly abandoned. Section 1 states the rule; this subsection states the mechanics. On the date, exactly one of three things happens: the owner decides and the decision is recorded with its evidence; the owner extends the date once, with a written reason and a new date; or the row retires as accepted, recording that the team is living with the uncertainty. Anything else - the date passes and nothing is written - is the register's most common lie, and the review log is its witness.

The extension is a legitimate instrument with a cost and a limit. Its record is one line with four fields: the old date, the new date, the reason, and who decided. One extension is ordinary - experiments overrun, vendors answer late, calendars collide - and no honest register goes a quarter without one. Two extensions on the same row are a signal with only two causes: the experiment was wrong for the question, or the row has gone stale, and the sweep in 18.5 exists for exactly this. Either way the second extension is not granted by the same sentence that granted the first; the row comes to the review as a topic, not a formality.

A real extension record, in full: "R7 extended 2026-02-27 to 2026-03-13: vendor security questionnaire returned a week late; extension granted by Dara." Four fields, one line, and a stranger can follow it two quarters later. That is the whole standard - an extension nobody can follow later was not an extension, it was a shrug with a date.

Silent sliding is detected by a count, and the count is the review's first item whenever it is nonzero. Each review reads the register sorted by decision date and counts rows whose dates have passed without a recorded disposition; the healthy number is zero, and any nonzero count is the meeting's first topic before all other business. The cases' agenda order - dates in window first - is this discipline's forward half: the count catches promises already broken, the agenda order catches promises about to break, and between them the date field stays honest.

Dates inherit their meaning from the plan, and when the plan replans, the register's dates are re-derived rather than copied. R-PLAN-51's triggers change the plan's structure, and a register whose dates still serve the pre-replan plan is answering questions nobody is asking anymore. After every replan the keeper walks the register, re-anchors each date to the new plan's milestones, and records which rows moved and why - a fifteen-minute motion that prevents the slow desynchronization in which the register and the plan are both alive and no longer speaking to each other.

LAW-P-11's shape requirement - dates near enough to matter, spaced to match the learning rhythm - is maintained in both directions. Backward, the count catches broken promises. Forward, dates tighten as information improves: a risk whose indicator has started moving needs its decision date pulled in, not left where the original calendar put it, because the original date was set before the risk showed its hand. Date maintenance is not only enforcement; it is re-pricing.

The date field has a grammar stricter than the rest of the register: a real calendar date, no "end of Q2," no "after the audit," because a date that cannot pass cannot be enforced, and a register of unenforceable dates is a list of intentions. The cases' dates are all real dates for this reason, and the extension record's four fields exist so that even a moved date leaves a trail a stranger can follow.

Decision dates also live on the team's calendar as events carrying the owner's name, because a date that exists only in the register is a date nobody is reminded of. The calendar entry is not bureaucracy; it is the date field's alarm, and the review's dates-in-window agenda item is its second alarm. Between the two, a date has to work hard to arrive unnoticed, which is the point.

### 18.5 Stale-risk detection with a worked example

<a id="maint-stale-sweep"></a>

A row goes stale when its recorded life stops moving while the row stays on the register. Any one of four tells qualifies it: an indicator quiet for many consecutive reviews while the row's likelihood stays high, which means the row describes a fear rather than a risk; an owner who cannot state the row's latest evidence when asked at review; a decision date passed without a disposition, or extended twice without new learning; and an experiment whose stated cost has been spent without a recorded answer. Staleness is not failure - it is the signal that the row's relationship to reality needs repair, and the repair is cheap while the row is still being read.

The detection instrument is the stale sweep: once a quarter, one hour, the keeper walks every active row and asks four questions in order:

- What changed for this row since the last sweep?
- What is the latest indicator reading, and who read it?
- What would the experiment cost today, and is it still the cheapest way to the answer?
- Would we register this row today, at these scores, with this evidence?

Any no, on any question, nominates the row, and the nominated rows get dispositions before the sweep's hour ends. The sweep is easier to trust with an example. Loamworks runs a six-month slotting-optimization project (January through June 2026) for a warehouse-software company; its register opened with twelve rows seeded by a TPL-08 pre-mortem. The April 9 sweep, the second of the project, nominates four of the twelve, which is a normal yield: registers accumulate staleness at roughly this rate whenever delivery moves faster than the review log.

| ID | Row in one line | Stale signal | What the sweep found | Disposition |
| --- | --- | --- | --- | --- |
| R3 | WMS rate limits throttle the slotting sync at peak hours | Indicator quiet for 9 weeks while L stayed 4 | The vendor moved the account to a higher tier in February; the limits doubled, and the row describes a constraint that no longer exists | Rescored L 4 to 2 with the tier confirmation as evidence; row stays active |
| R6 | Infeasible plans for cold-aisle layouts discovered late | Date 2026-03-20 passed with no disposition | The simulation week was run and passed in March; the verdict was never recorded | Retires as mitigated, dated to the simulation report; evidence sentence written at the sweep |
| R8 | Reassignment of the two slotting engineers leaves the heuristic unmaintainable | Owner cannot state latest evidence | The row's owner left in a March reorg; nobody was reassigned, and the indicator dashboard has been unwatched for five weeks | Reassigned to a named owner the same day; dashboard ownership restored; rescored L 3 to 4 because watching had lapsed |
| R11 | Change board rejects the rollout window | Two extensions, no new learning | Both extensions happened because the experiment was a meeting request, not a measurement | Experiment replaced with the board's own criteria checklist run against one pilot aisle; date moved to 2026-05-01; both extensions on the record |

Attendance is part of the instrument: the keeper runs the sweep, the owners of nominated rows come for their dispositions, and one uninvolved reviewer attends to keep the room honest, because the sweep's fourth question is the one people answer generously when only colleagues are listening.

The sweep's hour produced one rescore with evidence, one retroactive retirement with a dated report, one same-day reassignment, and one experiment replacement - all three maintenance motions plus the date discipline, exercised in a single meeting, at a total cost of one hour and four log entries. The counterfactual is the argument for the hour: R6's unrecorded verdict would have surfaced in June as "we think we tested this"; R8 would have reached June with nobody watching its indicator at all; R11 would have collected a third extension. Each is a small embarrassment in April and a real one by June.

The sweep's output is three lists - rescored, retired, re-armed - plus whatever reassignments the attendance check forced, appended to the review log as the sweep's own entry. It is also where inherited assumptions die: rows carried from a template or a previous project (19.9's pattern) fail the fourth question almost immediately, because nobody in the room can say what the row is protecting, and the sweep gives them a dignified exit instead of a permanent seat. In active phases - the weeks around a launch or a cutover - the sweep runs monthly rather than quarterly, because staleness accumulates at the speed of delivery and the launch window is when a dead row costs the most.

Two cautions keep the sweep honest. Quiet indicators on long-horizon rows are legitimate - a vendor-dependency row whose indicator moves at seasonal speed is not stale, it is calm, which is why the sweep nominates rather than disposes and the review decides with the row's horizon in view. And a nomination left without a disposition is itself a stale artifact: the sweep that produces nominations and no log lines has become one more meeting, and its own entry should say so.

A clean sweep is also a result. One log line - "quarterly sweep, no nominations" - certifies the register is alive, and the certification compounds: three clean sweeps across a quarter is the difference between a maintained register and a lucky one.

### 18.6 Closing a register

<a id="maint-closing"></a>

A register ends deliberately or it ends by neglect, and the difference is visible in whether anyone can say when and how it closed. The two honest endings are project close and a stated tail after the last delivery event: Case 06 closes one calm week after launch; Case 13 closes sixty days after the sunset with a deletion certificate as its final entry; Case 14 converts to a quarterly maintenance review in which two permanent rows report. The tail exists because risks do not all resolve at the delivery event - support load, retention obligations, and adoption reality declare themselves afterward - and the tail's length is set when the register opens, not improvised at the end.

Closing is a disposition pass, not an archive command. Every remaining row leaves as retired, accepted, or converted: retired with its evidence sentence, accepted with its acceptance sentence, converted into the standing operational register with its mechanism and watcher named. Nothing transfers by silence, because a row that transfers by silence transfers to nobody, and the operational register's first review of a quietly inherited row is where that failure is discovered, expensively.

The closing checklist is short enough to run in one sitting:

- Every active row has a final disposition with its evidence sentence.
- Every converted row names its mechanism, watcher, and cadence.
- Every prior register version is archived with its dates, so drift stays reconstructable.
- The closing summary is written and attached to the next pre-mortem's inputs.

The archive is part of the artifact. Prior versions are kept (Case 01 keeps each funding-milestone rewrite so score drift stays visible), and the closing register is kept with its complete review log, because the next project's pre-mortem is the archive's real reader: TPL-08's question - why did this kind of project fail - is answered best by the register that watched one try. The closing summary names the rows that earned their keep and the rows that were noise; it costs twenty minutes and is the cheapest risk-management artifact the organization owns, because it converts one project's anxiety into the next project's calibration.

Who closes it is fixed: the keeper writes the summary and performs the disposition pass, the owner of the last active row confirms nothing was left behind, and the sponsor or leader who received the register during the project receives the closing summary too. A register closed by silence - nobody's name on the act - is the artifact equivalent of a construction site left with the lights on.

Some registers outlive their project on purpose, and the closing rules adapt rather than vanish: a product-line register or the standing operational register closes nothing - it converts rows continuously under its own cadence, and its version of this section is 18.2's steady-state rhythm plus 18.5's quarterly sweep, forever. What a standing register must never import from a project register is a finish line; its rows convert, and the register itself has no last row unless the product dies.

The closing test is one sentence: can a reader six months later reconstruct what the project feared, what it learned, and what it chose? A register that closes with dispositions, evidence, and a summary passes. A register that simply stops appearing in calendars fails, and its last state is a snapshot of fears nobody resolved - which is the theater register of 19.1, wearing a project's corpse.

## 19. Risk register anti-patterns

<a id="risk-register-anti-patterns"></a>

Section 2 names four shorthand anti-patterns because the fourteen cases avoid them; this section gives twelve patterns a full anatomy - what each one is, why serious teams produce it anyway, the observable tell a reviewer can check in minutes, and the repair. The patterns are not exotic, and that is the point of naming them: each is a register produced by conscientious people under a real constraint, and a team that can name what it is looking at can stop performing it.

The twelve share one root. In every pattern, the register is serving an audience other than the delivery team that owns the risks - an auditor who rewards completeness, a process that rewards format, a habit that rewards continuation - and the repair, in every case, is the same three motions from section 18 run on a cadence with evidence. The patterns differ only in how the register drifts away from that service, and the drift is always visible in the artifact itself, without interviewing anyone, which is what makes the tells usable mid-meeting.

The numbering is stable so reviews can cite patterns by number - "19.6, rows four and eleven" is a complete finding - and each entry ends with what the pattern looks like half-repaired, because half-repair is the version most likely to survive another quarter undetected.

### 19.1 Theater registers

<a id="ap-theater"></a>

A theater register is produced for an audience rather than a decision: it exists so that an audit, a steering committee, or a process gate finds the artifact where the process says the artifact must be. The register is complete, formatted, and dead - its rows were written to survive the reading, not to be acted on by the team.

The mechanism is a mispriced incentive. The audience rewards completeness and legibility, which are cheap; the team's actual fears are uncomfortable, ambiguous, and expensive to write honestly, so the artifact converges on what the audience can grade. Serious teams produce theater registers most easily when the register's consumer outranks its authors - the register becomes a translation layer, and translations smooth.

The tell is visible from the artifact alone:

- No accepted rows and no retired rows by the third month - a register where nothing has ever been resolved is a display, not a tool.
- Every decision date falls after the next audit or committee date, and none fall inside the delivery calendar.
- The review log is missing, or begins the week the audience was announced.
- Scores cluster in the safe middle of the scale, and no row cites an anchored definition.

The repair is to move the register's first reader back inside the team: the review log is published to the same audience that receives the register, so the two artifacts cannot diverge, and R-PLAN-52's visibility requirement cuts both ways - a register visible only upward is a report, and a report is not maintained.

One deliberately uncomfortable row accelerates the repair: a row whose honest scores would embarrass someone, written honestly, with its experiment and date intact. A register containing one such row is hard to fake, because the faking has to stop somewhere and the row marks where.

Half-repaired, the theater register keeps its audience and adds a real review: the rows stay safe while the log grows honest. The tell survives as the gap - a rich review log describing a register that never changes - and the gap is checkable in one meeting.

The pattern is 18.6's closing test wearing a project: a register that cannot say what it resolved was never resolving anything.

### 19.2 Matrix worship

<a id="ap-matrix-worship"></a>

Matrix worship is the belief that multiplying likelihood by impact produces knowledge. The register grows a derived score column, then a heat map, then a sorting ritual, and rows are managed by their position in the matrix rather than by their evidence.

The mechanism is false precision. Section 2's scales are ordinal and anchored: a likelihood 3 means "about even," an impact 3 means "a milestone slips," and nothing in those anchors licenses arithmetic. The product 3x4 equals 4x3, but the register's own priority reading - impact first, likelihood second - separates them, because a cheap-to-happen catastrophe and a likely nuisance are different animals. Multiplication erases exactly the distinction the anchors exist to preserve.

The tell appears wherever the number is asked to do the thinking:

- Rows are ordered by product, and ties are broken by decimals the anchors cannot support.
- Heat-map colors govern attention while the indicator and date columns go unread.
- A row's priority is defended by citing its score instead of its consequence and its cost of learning.
- Someone proposes refining the scale to seven points to resolve the ties.

The repair is to delete the derived column and return to the file's reading order: impact first, likelihood second, then argue cost of learning when those tie. The score is a tiebreaker at most, and a tiebreaker does not get a column.

The deeper repair is refusing precision the anchors do not have: two rows that genuinely tie get their order from which experiment is cheaper, not from a finer number. Case 05's harness row holds its register's earliest date despite mid-range scores precisely because cost of learning outranks the matrix there.

Half-repaired, the column goes but the habit stays: rows are still presented "by score" from memory, and the tell is the phrase "high-score risk" spoken without naming the consequence in the same breath.

The anchors, not the arithmetic, are the scales' entire value; a matrix is what a register grows when nobody has read section 2 aloud in a year.

### 19.3 Risks without indicators

<a id="ap-no-indicators"></a>

A risk without an indicator is a worry with good handwriting. The row states a real fear, scores it, sometimes even names an experiment - but nothing observable marks the moment the fear starts coming true, so the row can never fire, never rank, and never retire on evidence.

The mechanism is cost placement. An indicator obliges somebody to build a measurement and watch it, and the registration meeting wants rows logged, not instruments commissioned. The compromise teams reach is the indicator-free row: the fear is honored by being recorded, and the obligation is dissolved by not naming what anyone would watch. Serious teams produce these rows whenever the honest indicator would need tooling nobody has budgeted.

The tell is a ten-second test per row:

- Ask who watches what, where, and how often; if the answer takes longer than ten seconds or names no place, the row has no indicator.
- The indicator column restates the risk ("if the vendor becomes unreliable") instead of naming an observable ("a deprecation notice with an end date inside 90 days").
- The row has never appeared in a review's fired-indicator discussion, in either direction.
- The watching rule - what one occurrence means, what two mean - is written nowhere.

The repair is the cheapest observable first: a count, a date, an inbox, a weekly number somebody already reads. Case 01's R1 watches zero-listing signups on an analytics dashboard every Monday; the instrument is a dashboard the team already had, aimed at the risk.

When no cheap observable exists, the row's honest form is smaller than a register row: it becomes a sentence in the plan - we do not yet know whether X holds; the first spike will tell us - with a date, which is 19.4's repair applied early. A register is not obliged to hold every fear; it is obliged to watch what it holds.

Half-repaired, indicators get written but nobody reads them: the column fills, the watching rules stay unwritten, and the review's agenda order skips the indicator pass. The tell is an indicator that has "never fired" across a quarter in which the project visibly changed.

R-PLAN-51's replan triggers are indicators with consequences; a row whose indicator fires nothing is decoration at both ends.

### 19.4 Experiments without decision dates

<a id="ap-undated-experiments"></a>

The pattern is a row whose experiment is real but whose date is blank, aspirational, or set on the risk instead of on the learning: the study runs, consumes its budget, and nothing forces the verdict. The register records effort without ever recording an answer.

The mechanism is the asymmetry between starting and stopping. Starting an experiment is a decision somebody can own; stopping one requires admitting the cost so far bought less than planned. Without a date on the learning itself, the experiment continues by default, because experiments do not end - they are ended, and the date is the instrument that ends them. Serious teams produce this pattern whenever the experiment is interesting, since interesting experiments are the last thing anybody stops voluntarily.

The tell is in the row's arithmetic:

- The experiment has consumed more than its stated cost, and no answer is recorded.
- The decision date, if present, sits after the audit, the launch, or the quarter - the places learning goes to be forgotten.
- The review history shows the experiment "continuing" across three reviews with no intermediate findings.
- Nobody can say in one sentence what decision the experiment's answer would change.

The repair is to put the date on the experiment, not only on the risk: on the date, the finding is recorded in verdict form - we learned X, so we will Y - and the row proceeds to decided, mitigated, or a replaced experiment. LAW-P-12 prices the learning; the date is the price collector.

The verdict template matters as much as the date: an experiment that ends without a written answer has not ended, it has dissolved. Case 01's checkout spike exists to produce a real range estimate, and its date ensures the spike cannot silently become the implementation - the same force applied to the learning rather than the artifact.

Half-repaired, dates appear but extensions become routine: two extensions on one row mean the experiment was wrong for the question, per 18.4's second-extension rule, and the honest fix is a cheaper experiment, not a third extension.

R-PLAN-47 timeboxes uncertainty resolution; an experiment without a date is uncertainty resolution without the timebox - which is to say, without the resolution.

### 19.5 Ownerless risks

<a id="ap-ownerless"></a>

An ownerless risk is a row owned by a role, a team, a committee, or - after a reorg - nobody at all. Section 2 names the shorthand: "the platform team" is how a risk ends up owned by a calendar. This entry is about the lifecycle - how ownership evaporates mid-project, and why the register fails silently when it does.

The mechanism is that ownership is a person's attention, and attention reassigns constantly. Owners leave, contractors end, reorgs reshuffle, and the register does not notice, because the row still displays a name - the name of someone who stopped attending in March. The row's indicator loses its watcher at the same moment, so the row goes blind, and blind rows stay quiet, and quiet reads as fine.

The tell is the named-person test, run per row:

- The owner field holds a role, a team name, or two names joined by "and."
- The named owner has not attended a review in a month, and no handoff was recorded.
- The row's owner and the row's indicator watcher are the same person, so one departure blanks both.
- Asking who decides on this row's date produces a forwarding chain.

The repair is a same-day motion: a named owner is assigned at the review where the gap is found, the indicator's watcher is restored the same day, and the handoff sentence - what the row's evidence was when ownership moved - is written into the log. Ownership transfers with the evidence, not just the title; Case 08's entire register exists because scaling events are ownership-evaporation events by nature.

The quarterly stale sweep's named-person test (18.5) catches what reviews miss, because reviews tend to skip the rows nobody owns - the meeting skips the row whose owner is absent, which is exactly backwards.

Half-repaired, ownership is reassigned but the evidence handoff is skipped: the new owner starts from zero, rescores from vibes, and the row's history becomes dead weight. The tell is a rescore with no cited evidence in the log.

R-PLAN-45 says a person, by name; the register maintains that truth continuously or it does not maintain it at all.

### 19.6 Mitigation words without evidence

<a id="ap-mitigation-words"></a>

The pattern is mitigation language standing in for observation: the experiment cell or the review log says we will add retries, training will address it, the vendor is aware - actions named, nothing observable stated, and the row reads as handled. Its retrospective twin is "mitigated" recorded because the ticket closed.

The mechanism is comfort. Mitigation words end conversations, and reviews are full of conversations that want ending. The words convert a live uncertainty into a past-tense task without ever passing through an observation, and the register - whose entire discipline is observations before conclusions - records the conclusion because it arrived fluently. Serious teams produce this under schedule pressure, when the observation is a week away and the meeting is today.

The tell is reading the cell aloud:

- The experiment cell names an action but no observation: nothing is stated that would be seen, counted, or measured.
- The mitigation sentence has no date, so it cannot be checked late.
- A "mitigated" retirement whose evidence sentence names a completed task rather than an observed change.
- The words aware, addressed, or handled appear in a log line with no observation attached.

The repair is to split the sentence: the task goes to the plan, where tasks belong, and the row keeps the cheapest observation that would show whether the task worked. Add retries becomes "retries exist behind a flag" in the plan and "error rate on the retry path under one percent for two consecutive weeks" on the register.

Where no observation can be had, the row is honest as accepted - the team names what it is living with and when it will look again, per 18.3's acceptance bar - and dishonest as mitigated. The bar protects the register's most valuable property: that the word mitigated means the same thing everywhere it appears.

Half-repaired, tasks get observations but the observation is unfalsifiable - monitor the situation - and the tell is an evidence sentence nobody could have disagreed with, which is a sentence that was never evidence.

R-PLAN-44 asks each row to state what evidence would refute it; mitigation words are refutation-proof by construction, which is why they feel safe and are not.

### 19.7 The frozen register

<a id="ap-frozen-register"></a>

The frozen register is the snapshot that outlived its moment: filled at kickoff, correct once, never touched again. It is the mirror image of the diary - section 2's register that only grows - because nothing is added, so nothing is wrong, and the artifact reads as calm because it is unconscious.

The mechanism is phase bias. Planning artifacts are deliverables of the planning phase, and when planning stops, the register's inputs stop; nobody decides to freeze it, the freeze is what happens to any document whose producers moved on. The register then ages in place while the project moves, and by mid-delivery it is a historical document presented as a live one - worse than no register, because it lends the authority of process to stale assurance. Serious teams produce frozen registers on projects whose planning phase ended in a formal gate: the gate signed, the artifact stopped.

The tell is comparison against the recent record:

- No row, score, date, or retirement has changed in six weeks of active delivery.
- The review log's last entry predates a milestone the project has since passed.
- The decision dates all sit in the past, or all sit after delivery ends.
- Work present in the current plan appears in no row's experiment or indicator.

The repair is section 18's cadence restored, not a rewrite: restart the reviews, let the first review rescore what has visibly moved, and record the restart as a log line. A frozen register revived is better than a fresh one, because its age is data - the gap between its scores and observed reality is the team's calibration error, measured.

The revival review is honest about the freeze: rows whose windows passed are dispositioned against what actually happened, not against the frozen plan's fiction, and those dispositions teach more than any planning retrospective, because they are scored predictions checked against outcomes.

Half-repaired, the register revives for one incident and freezes again: the tell is a review log with bursts around crises and gaps everywhere else. Cadence is the cure precisely because it runs when nothing is wrong.

A register is a snapshot only at instants; as a document it is a movie, and a movie that stops mid-scene is how 19.1's audience gets served yesterday's film.

### 19.8 Counting instead of ranking

<a id="ap-counting"></a>

The pattern is a register graded by row count: forty-seven risks as a diligence exhibit, rows added faster than they are resolved, and a working set so large the top of the register is never read because the bottom is never done.

The mechanism is that counting is auditable and ranking is an argument. A reviewer can verify that a register has forty-seven rows in seconds and would need an hour to verify that its top three are the right three; under audit pressure, teams grow what is checkable. Each addition feels like rigor, and the register's real function - concentrating attention on the few rows that could sink the project - inverts into diffusing attention across everything anybody has ever worried about.

The tell is in the ratios:

- The median row age is over a quarter, and rows retire at a lower rate than they are added.
- The top three by score have no deep dives, while the tail has immaculate cells.
- Register size grows monotonically across versions; no version is shorter than the last.
- Status reporting cites totals - we now track fifty-three risks - and never verdicts.

The repair is to change the register's reported unit of progress from rows held to rows retired: reviews report verdicts and retirements first, and every addition passes the same gate as any other row - an indicator, an experiment, a date, an owner. The cases run ten to twelve rows each, not because their projects were simple but because the register's job is the short list that gets read.

The counting habit usually has a consumer: find the audience asking for totals and re-report in verdicts - three retired as mitigated this month, one accepted with a named re-examination date - and the count stops being the register's scoreboard.

Half-repaired, the register caps its size but stops admitting rows, and real new risks live in meeting notes: the tell is a register at exactly its cap for a quarter while the project's scope grew.

A register is a budget of attention - the sentence every case in this file circles - and counting is how the budget gets spent on line items nobody will ever read.

### 19.9 The inherited register

<a id="ap-inherited"></a>

The inherited register is rows copied forward - from the previous project, from a template, from the team's last crisis - and rescored never. The rows arrive pre-written and plausible, the meeting spends its hour editing them, and this project's actual fears never make it into the artifact.

The mechanism is that inheritance feels like rigor. A blank register demands that a room produce its own fears, which is the pre-mortem's hard work; an inherited register offers finished sentences that can be nudged, and nudging is easier than thinking. The project's real risks - the ones specific to this codebase, this vendor, this regulatory window - are precisely the ones no template holds, so the inherited register is guaranteed to be complete about the wrong things.

The tell is provenance, asked directly:

- Of the register's rows, how many came from this project's pre-mortem? If the answer is none, the register is inherited.
- The rows' phrasing matches the template's phrasing - generic nouns, no product names, no calendar dates from this plan.
- Every row's scores are template defaults, and no row cites this project's anchors.
- The register holds rows for risks this project structurally cannot have.

The repair is the seeding order: TPL-08's pre-mortem first, inheritance second. Inherited rows may enter, but each re-earns its likelihood, impact, and date against this project's anchors before its first review - a re-anchoring pass that usually retires most of them, which is the pass working.

Inheritance is legitimate when it is conscious: the same team running the same project type may carry forward rows whose indicators and experiments survived the last project's evidence, with the review log citing that evidence. The pattern is not copying; it is copying without re-examination.

Half-repaired, the register is re-anchored but the pre-mortem is skipped, and the rows are this team's old fears rather than this project's new ones: the tell is a register identical to the last project's except for the dates.

Section 1's rule - the cases share a discipline, not answers - is this entry at file scale.

### 19.10 The backlog in disguise

<a id="ap-backlog-disguise"></a>

The pattern is a register that has become a second task list: rows that are work items with anxiety - documentation is missing, we need to write the runbook, tests are slow - carrying no uncertainty, no decision, and no reason to live in a risk register rather than a plan.

The mechanism is tool gravity. Teams already run backlogs fluently, so the register morphs into the shape the team's hands know: rows become tickets, dates become due dates, owners become assignees. The conversion is comfortable and destructive - the register's distinctive content is the unknown, and a backlog cannot hold an unknown, so the unknowns are quietly rewritten as tasks and the artifact stops being a register without changing format.

The tell is the unknown test, per row:

- Ask what is uncertain; a row with no unknown is a task wearing a risk's clothes.
- The experiment cell describes the work itself - write the runbook - rather than what would be learned.
- The row's resolution requires only effort, and everyone in the room knows it.
- Nothing in the row could surprise anyone: no branch where the outcome changes the plan.

The repair is deportation, not deletion: the row moves to the plan as a task with an owner and a date, and the register keeps whatever uncertainty surrounded it - if the runbook might not be read, that is a risk; the runbook's absence is not. The file's rejected-candidate tables draw this line repeatedly: operational, scheduled, and owned is a task, not a row.

The deportation pass is also where the register re-finds its real content: under every deported task is usually a genuine uncertainty the task was avoiding, and the row that replaces the task is sharper than the row it replaces.

Half-repaired, tasks keep a register row as well as a plan ticket - double-tracked, doubly stale: the tell is a row and a ticket with the same title and different dates.

A register holds the questions the plan cannot; when it holds the plan's chores, it holds nothing - the calendar-entry cosplay that Case 13's rejected candidates refuse.

### 19.11 The immortal row

<a id="ap-immortal"></a>

The immortal row cannot die because its exit is undefined: no retirement-map entry, no convertible form, no acceptance language - just a standing row that survives every review by being still relevant. Security, drift, key-person, and vendor rows are its natural hosts, because permanent concerns masquerade as project risks without ever being converted into standing mechanisms.

The mechanism is a missing distinction between a project risk and a permanent exposure. A project risk ends when the project's window closes and its evidence resolves; a permanent exposure - leaking, forking, drifting - never ends, and pretending it is a project row makes the row either immortal or falsely retired. Case 14's R2 and R6 are the honest version: standing mechanisms with named watchers, marked permanent in the retirement map. The immortal row is the dishonest version: a project row nobody will let die and nobody will convert.

The tell is the exit question:

- Ask what evidence would retire the row; silence or a shrug marks it.
- The row is older than two quarters with no retirement-map entry.
- Its indicator can never be quiet by construction - a security row whose indicator is any incident, ever.
- The row has been still relevant for three consecutive sweeps without a disposition.

The repair is one of three conversions, decided at review: convert to a standing mechanism with a named watcher and a cadence, the Case 14 form; write the exit - the evidence that would retire it, and by when; or retire as accepted, naming the exposure retained and the re-examination date. Immortality is not among the options.

The conversion is not a demotion: a standing mechanism with a watcher is a row's success state, not its burial, and a register that converts its permanent exposures honestly is more believable about its temporary ones.

Half-repaired, the row is marked permanent in prose but keeps no watcher: the mechanism exists in the map and not in the world, and the tell is a permanent row whose indicator has nobody to read it.

The retirement map - each case's exit-map section - is this entry's systemic fix: rows arrive with their expected end already written, so immortality has to be chosen rather than defaulted into.

### 19.12 The retrospective register

<a id="ap-retrospective"></a>

The retrospective register is written after things break: rows appear when an incident names them, indicators are stated in the past tense, and the artifact is an incident log wearing a register's clothes. It is honest history and zero leadership - it leads nothing, because everything it holds has already landed.

The mechanism is that materialization is the one event that makes a risk undeniable, and teams that cannot register risks in advance - because registering an unfired fear means defending it in a room - register fluently afterward, when no defense is needed. The pattern's seduction is that it feels like learning; its cruelty is the price: the same row, registered earlier, cost an experiment, and registered afterward cost the incident. Serious teams drift into the pattern gradually, one incident-born row at a time.

The tell is in the row's birth certificate:

- Every row's first review-log appearance coincides with a fire.
- The indicator column reads as a description of what already happened - when the sync failed on the 14th.
- The decision dates all postdate the materializations they govern.
- The pre-mortem's seed rows, if any, were retired or deleted after an early quiet, leaving only the survivors.

The repair is forward-dating the discipline: incidents amend rows rather than create them - an incident that matches an existing row rescores it and strengthens its indicator, and an incident no row anticipated spawns a row whose indicator and experiment face forward before that row's first review closes. TPL-08's pre-mortem exists precisely so the register's first version is written before delivery, while fears are cheap.

The distinction from legitimate post-incident learning is timing and direction: learning from an incident is mandatory, and the pattern is not rows informed by incidents but rows born only from incidents. The repair keeps the learning and restores the direction: every incident-born row gets a leading indicator within one review cycle, or it is a diary line.

Half-repaired, new rows face forward but scores only ever move upward after incidents and never downward after quiet quarters: the register inflates monotonically, and the tell is that no row's likelihood has ever decreased on evidence.

Case 01's version-retention rule - prior versions kept so drift is visible - is the systemic counter, because a register that only inflates is visible as inflation the moment two versions sit side by side.

The twelve compress into a field guide. The middle column is what a reviewer checks first; the right column is the repair's first motion, not the whole repair.

| # | Pattern | The first tell | The repair's first motion |
| --- | --- | --- | --- |
| 19.1 | Theater registers | No accepted rows, no retirements, log starts at the audit | Publish the review log to the register's audience |
| 19.2 | Matrix worship | Rows ordered by a product of the scores | Delete the derived column; read impact then likelihood |
| 19.3 | Risks without indicators | "Who watches what" takes longer than ten seconds | Name the cheapest observable, or demote the row to the plan |
| 19.4 | Experiments without decision dates | Cost spent, no verdict recorded | Date the experiment; record the finding in verdict form |
| 19.5 | Ownerless risks | The owner field holds a role or two names | Same-day named reassignment with an evidence handoff |
| 19.6 | Mitigation words without evidence | An action named, an observation absent | Split the sentence: task to the plan, observation to the row |
| 19.7 | The frozen register | Nothing changed in six weeks of delivery | Restart the cadence; rescore against what visibly moved |
| 19.8 | Counting instead of ranking | Totals reported, verdicts never | Report retirements first; gate additions like any other row |
| 19.9 | The inherited register | No row came from this project's pre-mortem | Seed from TPL-08 first; re-anchor inherited rows |
| 19.10 | The backlog in disguise | No unknown anywhere in the row | Deport the task to the plan; keep the uncertainty |
| 19.11 | The immortal row | No evidence would ever retire it | Convert, write the exit, or retire as accepted |
| 19.12 | The retrospective register | Rows born only when something broke | Incidents amend rows; new rows face forward |

### 19.13 Using this section in a review

<a id="ap-field-use"></a>

The section is built for use inside the review, not beside it, and the working form is a rotation: each review samples two or three patterns against the live register rather than auditing all twelve every week. The sampling is deliberate - pattern-checking every row every week is 19.8's counting habit aimed at process instead of rows - and rotation keeps the checks cheap while covering the set within a quarter.

The five-minute audit, run quarterly by the keeper before the review, checks the five tells that read straight off the artifact: retirement and acceptance counts nonzero (19.1); no derived score column (19.2); a named watcher behind every indicator (19.3, 19.5); no row with a spent experiment and no verdict (19.4); a register no longer than its previous version (19.8). A clean audit is one log line; a dirty audit nominates the rows.

Findings are cited by number, which keeps the conversation short and impersonal: "19.6, rows four and eleven" names a repair without naming a culprit, and the table's right column gives the meeting its first motion without debate.

The patterns stack, and stacked patterns are the normal failure state of a register left alone: a theater register (19.1) drifts frozen (19.7), its dates slide (18.4), its ownerless rows go blind (19.5), and it ends retrospective (19.12) - a descent whose outermost pattern usually exposes the stack. Repairing the cadence (18.2) addresses the stack's root rather than its symptoms.

The honest caveat: every register exhibits some of these patterns some of the time, because the patterns are gradients, not walls. The standard is not a register with zero tells; it is a register whose tells are found, cited by number, and repaired on the record - which is section 18's standard, which is every case's standard in this file, and which is the only standard a register can be held to while its project is still moving.

The rotation's coverage is recorded in the review log as a pattern-audit line, so the keeper can see which patterns have not been checked lately; the log line is one field, and its absence across a quarter is itself a tell - the audit stopped the same quiet way the cadence did, and 18.2's skip rule applies to it verbatim.

One prohibition closes the section: the patterns are instruments for repairing registers, not weapons for grading teams, and a review that spends its half hour assigning pattern numbers as blame has become 19.1's audience - the register serving a performance of diligence. The patterns are named so the work can stop, not so it can be scored.

The section's last use is at seeding: a pre-mortem that reads this list before writing rows produces fewer patterns to repair later, because the team writes its fears with indicators, experiments, owners, and dates the first time. Twelve patterns, one pre-mortem hour, and the register starts its life as the artifact the cases show instead of growing into it.
