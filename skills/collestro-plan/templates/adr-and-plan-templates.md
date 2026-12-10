# ADR and Plan Templates

<a id="adr-and-plan-templates"></a>

This volume is the template library for the planning phase: the forms a team fills when running the workflows in `../workflows/planning-workflows.md` and applying the rules in `../rules/planning-rule-catalog.md`. Each template is presented the same way: when to use it, the blank form in a fenced block ready to copy, at least one filled example with concrete fictional content, an anti-template showing what over-filling looks like, and the verification a reviewer applies to the finished artifact. The blank forms are skeletons, not philosophy; the filled examples are where the judgment lives.

Two conventions hold throughout. First, every filled example uses fictional companies, people, and numbers, drawn from the same worlds as the worked cases in `../examples/planning-case-library.md`, so that a reader can cross between a case and the artifact it produced; nothing here is a placeholder waiting for real content. Second, every template ends in something checkable: a review date, a rerunnable command, a named owner, or a numeric gate. A template that produced only prose would be a diary entry, and this skill does not collect diaries.

The templates deliberately overlap. A one-page plan contains a compressed decision record; a migration plan contains slice specifications and gates; a pre-mortem feeds the risk register. Section 12 maps the overlaps so that a team filling two templates does not write the same paragraph twice. When the templates conflict with the rules, the rules win; when a template's section feels unnecessary for a small decision, delete it and record that you did (the same discipline as a workflow deviation).

Author: this volume follows the standards of `../collestro-plan.md` and inherits its attribution and change control.

## Table of contents

<a id="toc"></a>

- [1. How to use this library](#how-to-use-this-library)
- [2. Choosing a template](#choosing-a-template)
- [3. TPL-01 - Decision record, Nygard format](#tpl-01)
- [4. TPL-02 - Decision record, MADR format](#tpl-02)
- [5. TPL-03 - One-page plan](#tpl-03)
- [6. TPL-04 - Lightweight RFC](#tpl-04)
- [7. TPL-05 - Slice specification](#tpl-05)
- [8. TPL-06 - Risk register](#tpl-06)
- [9. TPL-07 - Decision matrix](#tpl-07)
- [10. TPL-08 - Pre-mortem](#tpl-08)
- [11. TPL-09 - Migration plan](#tpl-09)
- [12. How the templates fit together](#how-templates-fit)
- [13. Adopting and maintaining this library](#adopting-the-library)
- [14. Reviewer quick answers](#reviewer-quick-answers)
- [15. Blank form index and required-sections map](#blank-form-index)
- [16. TPL-10 - Pre-mortem, written async variant](#tpl-10)
- [17. TPL-11 - Migration plan, consumer-cutover variant](#tpl-11)
- [18. Choosing the right template](#choosing-the-right-template)

## 1. How to use this library

<a id="how-to-use-this-library"></a>

Copy the blank form, fill it, and stop when it is honest. The most common template failure is not under-filling but over-filling: padding a decision record with options nobody considered, inflating a risk register until severity loses meaning, or writing a pre-mortem so generic it would fit any project. Each template's anti-template section shows the failure concretely, using the same fictional setting as the filled example, so the contrast is visible line by line.

The filled examples are written at the level of a real artifact, not an idealized one. Numbers are specific (42 million rows, 214 consumer keys), owners are people with names, dates are calendar dates, and verification steps are commands or scheduled sessions rather than the phrase "test it". When you fill a template for your own work, that is the register to hit: an artifact a reviewer can check without interviewing you.

A note on effort proportioning. The templates are sized for the decisions they serve, and the sizes differ by design: a one-page plan is one page, an ADR is one page, a migration plan is a living document with gates. Do not promote a small decision into a large template because the large template is more impressive. The smallest sufficient structure is a law here (LAW-P-15), and it applies to paperwork before it applies to software. Conversely, do not shrink a gated migration into a one-page plan because the one-page plan is quicker; the gates rule (R-PLAN-49) prices irreversible steps honestly, and the honest price is the migration plan's structure.

Finally, these templates are defaults, not law. A team may rename sections, merge two templates, or keep the risk register in its tracker instead of a file. What may not be silently dropped is what the rules make mandatory: at least two options in every decision record (R-PLAN-54), a review date on reversible decisions (R-PLAN-57), named owners on risks (R-PLAN-45), and a verification method per slice before work starts (R-PLAN-37). Where a template embodies one of those, the section is marked as required in the blank form, and deleting it needs a recorded waiver, not a quiet omission.

## 2. Choosing a template

<a id="choosing-a-template"></a>

Find your situation in the left column and take the row's template. When two rows match, use both, in the order listed; the earlier artifact usually feeds the later one.

| Situation | Template | Feeds into |
| --- | --- | --- |
| A consequential choice was just made and must survive being questioned later | TPL-01 ADR (Nygard) | Link from the code it governs (R-PLAN-55) |
| A smaller or more exploratory choice, or a team that prefers structured pros and cons | TPL-02 ADR (MADR) | Same |
| A proposal is contested and needs discussion before it becomes a decision | TPL-04 RFC | Becomes an ADR (TPL-01 or TPL-02) once decided |
| Two or three viable options and the team cannot choose | TPL-07 Decision matrix | The winner and the runners-up go into the ADR |
| Any non-trivial piece of work that needs a plan and can fit on one page | TPL-03 One-page plan | Slices elaborated with TPL-05 |
| One slice of work that must be verifiable before it starts | TPL-05 Slice specification | Verification runs in CI or as a scheduled session |
| The work has unknowns that could sink it | TPL-08 Pre-mortem | Every row feeds TPL-06 |
| Material risks need tracking through delivery | TPL-06 Risk register | Review dates and replan triggers in TPL-03 or TPL-09 |
| Data, storage, or traffic must move shape with zero downtime | TPL-09 Migration plan | Gates, rollback runbooks, slice specs |

Three sizing rules. A one-page plan is enough when the whole change fits in one to two days per slice and no step is irreversible; the moment any step is one-way, promote to a migration plan or add gates explicitly. An ADR is enough when the decision is made and needs recording; an RFC is for when the decision is contested and needs input before it is made; a decision matrix is for when options exist but the choice is genuinely close. And no template replaces the problem statement: if the four-part statement (user, situation, barrier, outcome) is missing, no template will save the plan, because every section downstream consumes it (R-PLAN-02).

## 3. TPL-01 - Decision record, Nygard format

<a id="tpl-01"></a>

### 3.1 When to use

<a id="tpl-01-when"></a>

Use the Nygard format for consequential decisions that must survive being questioned later: architecture choices, contract shapes, technology adoptions, boundary changes. The format is the shortest one that forces the four things reviewers actually check: context that would let a newcomer re-derive the decision, the options that lost, consequences stated honestly, and a review date when the decision is reversible. It enforces the catalog's decision-record rules (R-PLAN-53 to R-PLAN-60) in about one page. Use the MADR format (TPL-02) instead when the decision is smaller, more exploratory, or the team thinks in structured pros and cons.

Required sections, marked in the blank form: Context, Options, Decision, Consequences. A decision record without at least two options is a memo (R-PLAN-54). A reversible decision without a review date will be relitigated (R-PLAN-57). A superseded record is kept and linked, never overwritten (R-PLAN-56).

### 3.2 Blank form

<a id="tpl-01-blank"></a>

```text
ADR-NNN: [Title: the decision in one line, present tense]
Date: [YYYY-MM-DD]        Status: [Proposed | Accepted | Superseded by ADR-NNN | Rejected]
Deciders: [Names of the people who decided; a quorum, not a crowd]

Context
  [The forces at play: the problem, the constraints, the evidence.
  Written so a newcomer can re-derive why this decision existed at all.
  Include the numbers that mattered.]

Options considered
  1. [Option name] (chosen)
     [One or two lines: what it is, and the strongest argument for it.]
  2. [Option name] (rejected|deferred)
     [Why it lost, in one line a skeptic would accept.]
  3. [Option name] (rejected|deferred)   [optional, only if real]

Decision
  [What we will do, stated precisely enough to verify compliance later.
  Name the seam, the interface, the flag, the file.]

Consequences
  Positive: [what becomes easier or cheaper]
  Negative: [what becomes harder or costlier; say it plainly]
  Neutral: [what changes that is neither, including deferred items with
  their reopening conditions]

Review: [Date, owner. For reversible decisions only; irreversible ones
  say "final" and name the evidence that would have changed the call.]
```

### 3.3 Filled example 1: an accepted decision

<a id="tpl-01-ex1"></a>

Ledgerline's billing team must publish invoice lifecycle events to the analytics warehouse. Today the code writes to the warehouse directly inside the request path, which has caused three incidents where a warehouse outage slowed invoice creation. The team decides to adopt the transactional outbox pattern.

```text
ADR-044: Invoice events published via a transactional outbox
Date: 2026-01-20        Status: Accepted        Deciders: Wren, Priya

Context
  Invoice creation writes events to the warehouse inline. Three incidents
  in 2025 traced to warehouse latency backing up the request path (p95
  invoice creation rose from 180 ms to 2.1 s during two warehouse
  slow-downs). Event loss during retries was also observed: 0.4 percent of
  events in the December reconciliation. The warehouse is a different
  availability domain we do not control.

Options considered
  1. Transactional outbox: events written in the same transaction as the
     invoice, relayed by a background poller (chosen). Strongest argument:
     removes the cross-domain write from the request path with no new
     infrastructure beyond one table and one poller.
  2. Message broker between services (deferred). Solves the same problem
     but adds an operated component and a second delivery guarantee to
     reason about; the outbox table gives the same guarantee with tools we
     already run. Revisit when a second consumer needs low-latency delivery.
  3. Keep inline writes, add retries and timeouts (rejected). Keeps the
     coupling that caused the incidents; retries were the source of the
     duplicate-and-loss problem the reconciliation already shows.

Decision
  New table `invoice_event_outbox` written in the same transaction as the
  invoice row; a poller relays batches to the warehouse every 10 seconds
  with an idempotent upsert keyed on event ID; inline writes are removed in
  the same release. The warehouse query that deduplicates by event ID stays.

Consequences
  Positive: invoice creation latency decouples from warehouse health;
  exactly-once delivery becomes enforceable; the poller is one more
  monitored batch job.
  Negative: events are up to 10 seconds delayed; the outbox table needs
  pruning (retained 7 days).
  Neutral: the event schema is unchanged; consumers see no difference
  except latency.

Review: 2026-04-20, owner Wren. Reopen if relay lag exceeds 60 seconds
  for a sustained hour or a consumer needs sub-second latency.
```

### 3.4 Filled example 2: a rejected decision

<a id="tpl-01-ex2"></a>

A rejected record is as valuable as an accepted one: it is the answer the next proposer will otherwise reinvent. Here Ledgerline's platform group proposed an API gateway; the record rejects it with the reasons, so the proposal stays dead until its evidence changes (R-PLAN-59).

```text
ADR-046: Not introducing an API gateway now
Date: 2026-02-11        Status: Rejected        Deciders: Marcus, Wren, Dana

Context
  Three client types (web, mobile, partner) consume the API directly. A
  gateway is proposed to centralize rate limiting, request logging, and
  future auth changes. The API serves 12,000 requests per second at peak
  on a single Django deployment; rate limiting lives in the app today and
  works; auth changes have historically been additive.

Options considered
  1. Introduce a gateway now (rejected).
  2. Status quo: app-level middleware for the three concerns (chosen).
  3. Gateway scoped to partners only (rejected; see below).

Decision
  Do not add a gateway. The three concerns it centralizes are currently
  solved where the code lives, with no evidence of pain beyond a wish for
  centralization. Revisit when at least two of these are true: a second
  backend serves the same clients; partner rate limiting diverges from
  first-party needs; or a fourth client type appears.

Consequences
  Positive: one less operated component; latency and failure modes stay
  understood; the team's on-call surface does not grow.
  Negative: auth changes continue to touch the app middleware; if the
  trigger conditions arrive, the migration will be bigger for the delay.
  Neutral: this record is the standing answer; proposals to revisit must
  cite the trigger conditions, not preference.

Review: none (rejection is final until a trigger condition occurs; the
  triggers themselves are the review).
```

### 3.5 Filled example 3: a superseded decision

<a id="tpl-01-ex3"></a>

Superseding is how a decision history stays truthful: the old record is marked, linked, and preserved, because half its reasoning may still apply to other decisions (R-PLAN-56). Here Ledgerline's nightly sync decision is superseded by a change-data-capture approach.

```text
ADR-048: Warehouse sync via change data capture
Date: 2026-03-05        Status: Accepted (supersedes ADR-041)
Deciders: Wren, Petra

Context
  ADR-041 (2025-11-02) chose a nightly batch sync to the warehouse on the
  reasoning that freshness within 24 hours satisfied every known consumer.
  Two things changed: the fulfillment team now reads order state intraday
  for courier allocation (stale-by-24-hours causes double bookings), and
  the outbox from ADR-044 removed the engineering objection that CDC
  needed bespoke wiring.

Options considered
  1. Keep nightly sync, add a mid-day manual refresh (rejected: the
     double-booking bug is caused by staleness, and manual refreshes do
     not survive support shifts).
  2. CDC via the database's logical replication feed into the warehouse
     (chosen): sub-minute freshness, no application code.
  3. Second nightly sync at noon (rejected: halves the staleness without
     removing the class of bug, at double the batch-window cost).

Decision
  Logical replication from the primary into the warehouse lands in April.
  ADR-041's batch job is retained until the CDC pipeline shows 14
  consecutive days of zero reconciliation drift, then retired.

Consequences
  Positive: intraday freshness for fulfillment; reconciliation drift
  becomes measurable per table instead of per night.
  Negative: replication monitoring joins the on-call surface; warehouse
  schema changes must now survive a live feed.
  Neutral: consumers keep their queries; only freshness changes.

Review: 2026-06-05, owner Wren. ADR-041 remains on file for its retention
  reasoning, which still applies to the audit tables excluded from CDC.
```

### 3.6 Anti-template: what over-filling looks like

<a id="tpl-01-anti"></a>

The same decision, written past the point of usefulness:

```text
ADR-044 (extended edition): Towards a comprehensive eventing strategy
Date: 2026-01-20   Status: Accepted-ish   Contributors: 11 people, 6 meetings

Executive summary: [3 paragraphs restating the company mission]
Detailed background: [2 pages of infrastructure history nobody needed,
  including the 2019 migration everyone remembers]
Options considered:
  1. Outbox (chosen) ... 2. Broker ... 3. Keep inline ... 4. Webhooks to
  the warehouse ... 5. Kafka ... 6. "Hybrid phase 1/phase 2 future-proof
  architecture with an event spine" [never seriously evaluated; included
  so the record looks rigorous]
Decision: Adopt an outbox now and form a working group to evaluate the
  event spine for Q4, with a RACI matrix, a glossary, and 9 appendices.
Consequences: [600 words, all positive; the words "delayed" and "pruning"
  never appear]
Review: [absent]
```

The failures, named: options that were never real dilute the ones that were (R-PLAN-54 wants two viable options, not six headings); consequences without negatives are advertising, not engineering; a working group is a decision deferred wearing a decision's clothes; and the absent review date means the reversible choice will be relitigated exactly when everyone has forgotten why it was made (R-PLAN-57). If an ADR needs appendices, the decision is probably two decisions; split it.

### 3.7 Verification

<a id="tpl-01-verify"></a>

A reviewer checks a Nygard ADR in two minutes:

- [ ] One readable page; a newcomer can re-derive the decision from Context alone.
- [ ] At least two options, each with the reason it lost, in the skeptic's one line (R-PLAN-54, R-PLAN-58).
- [ ] Decision stated precisely enough that compliance is checkable later; a named seam, flag, or file.
- [ ] Consequences include at least one honest negative.
- [ ] Reversible decisions carry a review date and an owner; irreversible ones say final and name their evidence (R-PLAN-57).
- [ ] If superseding: the old record is linked, not edited (R-PLAN-56).
- [ ] The record is linked from the code it governs: a comment, a README line, or the interface file (R-PLAN-55).
## 4. TPL-02 - Decision record, MADR format

<a id="tpl-02"></a>

### 4.1 When to use

<a id="tpl-02-when"></a>

MADR (Markdown Architecture Decision Records) is the lighter sibling of the Nygard format: it structures the decision as explicit drivers, options with individual pros and cons, and a validation plan. Use it when the decision is smaller or more exploratory than a TPL-01 subject, when the team reasons in structured pros and cons rather than narrative trade-offs, or when you want the record to double as the comparison worksheet during the meeting. A team that argues by listing points on a whiteboard will find MADR matches how it already thinks.

The differences from TPL-01 matter less than people expect. Both formats demand at least two considered options (R-PLAN-54), honest consequences, and, for reversible decisions, a review date (R-PLAN-57). MADR adds two fields Nygard lacks: Decision Drivers, which force the criteria above the options to be named before the options are compared, and Validation, which states how the team will discover whether the decision works. Those two fields make MADR the better fit for decisions whose evidence will arrive after the decision, which is most of them.

### 4.2 Blank form

<a id="tpl-02-blank"></a>

```text
# ADR-NNN: [Title: the decision in one line]

## Deciders
- [Name, role]        ## Date: [YYYY-MM-DD]
                      ## Status: [Proposed | Accepted | Superseded by ADR-NNN]

## Technical story
[One or two lines: the ticket, incident, or conversation that triggered
this decision. Link it if it exists.]

## Context and problem statement
[What situation forces a decision now? Two to four sentences, solution-
free where possible (R-PLAN-04).]

## Decision drivers
- [Driver 1: a force the option must satisfy, e.g. "must survive a
  provider outage without user-visible errors"]
- [Driver 2]
- [Driver 3]   [Name drivers before options; if a driver arrives after
                the decision, it belongs in a new ADR, not this one]

## Considered options
- [Option 1 name]
- [Option 2 name]
- [Option 3 name]   [minimum two; each must be viable, not a strawman]

## Decision outcome
Chosen option: "[option name]", because [the one-sentence reason that
survives being repeated in six months].

Positive consequences: [what improves]
Negative consequences: [what gets worse; required, not optional]

## Validation
[How and when we will know the decision works: the metric, the command,
the drill, the review date. A decision with no validation path is a
coin flip with paperwork.]

## Pros and cons of the options
### [Option 1 name]
- Good, because [reason tied to a named driver]
- Bad, because [reason tied to a named driver]
### [Option 2 name]
- Good, because [...]
- Bad, because [...]

## Links
- [Related ADRs, incidents, tickets, specs]
```

### 4.3 Filled example

<a id="tpl-02-ex1"></a>

Inkwell (the collaborative editor from Case 08) must rate-limit its public API. Abuse from a misbehaving integration degraded latency for everyone last quarter. The decision is deliberately mid-sized: real drivers, real trade-offs, and evidence that will arrive after the choice.

```text
# ADR-033: Rate limiting keyed by workspace ID with tiered ceilings

## Deciders
- Rhea, product lead    - Noor, engineer
## Date: 2025-07-08     ## Status: Accepted

## Technical story
INC-1187: a partner integration in a retry loop consumed 40 percent of
API capacity for 50 minutes on 2025-06-27; every workspace shared the
pain because limits were global.

## Context and problem statement
The public API is rate-limited globally today. One workspace's runaway
integration degrades everyone. Limits must isolate tenants from each
other, be comprehensible to partner engineers, and not require the
billing system to change shape in the same release.

## Decision drivers
- A misbehaving workspace must not degrade other workspaces (isolation)
- A partner engineer must be able to predict their own limits from
  documentation alone (predictability)
- No billing-schema change in the same release (sequencing)
- Existing token infrastructure stays (continuity)

## Considered options
- Per-workspace limits keyed by workspace ID, tiered by plan
- Per-API-token limits, every token carrying its own ceiling
- Global limits with automated per-source burst throttling

## Decision outcome
Chosen option: "Per-workspace limits keyed by workspace ID, tiered by
plan", because it is the only option that isolates tenants by the unit
customers understand (the workspace) while leaving the token model and
billing schema untouched.

Positive consequences: runaway integrations affect one workspace;
limits are explainable ("your plan allows X requests per minute per
workspace"); the existing Redis counter gains a key component, not a
new subsystem.

Negative consequences: workspaces behind many tokens share one budget,
which surprises heavy API users until documented; a workspace's tier
must be readable at the edge, adding one cache lookup.

## Validation
The INC-1187 replay test in staging: a single workspace at 10x quota
must leave other workspaces' p95 within 10 percent of baseline. Limit
responses carry headers so the predictability driver is testable in a
contract test. Review 2025-10-08, owner Noor; reopen if support volume
about "mystery 429s" exceeds five tickets per month after the docs
ship.

## Pros and cons of the options
### Per-workspace limits, tiered by plan
- Good, because isolation matches the unit customers reason about
  (drivers: isolation, predictability)
- Good, because billing tiers already exist and map onto ceilings
  (driver: sequencing)
- Bad, because multi-token workspaces share a budget and need docs
  (driver: predictability, partially)
### Per-API-token limits
- Good, because the ceiling travels with the credential
  (driver: continuity)
- Bad, because one workspace can multiply its budget by minting tokens,
  defeating isolation (driver: isolation)
- Bad, because ceilings then depend on token hygiene, not plans
  (driver: predictability)
### Global limits with burst throttling
- Good, because no schema or key model changes (driver: sequencing)
- Bad, because the isolating mechanism is invisible to customers
  (driver: predictability)
- Bad, because burst detection is reactive; the first minute of abuse
  still lands (driver: isolation)

## Links
- INC-1187 post-mortem
- ADR-030 (comments rollout) shares the Redis counter infrastructure
- Rate limit docs PR #4412
```

### 4.4 Anti-template: what over-filling looks like

<a id="tpl-02-anti"></a>

The same decision, written past the point of usefulness:

```text
# ADR-033 (extended edition): A comprehensive rate-limiting strategy for
# the modern era
## Decision drivers: 14 drivers, including "leverage synergies",
## "future-proof", and "align with industry best practices" [drivers no
## option could fail or satisfy; they compare nothing]
## Considered options: 8 options, six of which were never implementable
## ("custom rate-limiting DSL", "blockchain-audited quotas") [strawmen
## inflate the record and bury the real runner-up]
## Decision outcome: chosen "eventually adopt the best option" [not a
## decision]; consequences all positive [the token-budget surprise, the
## real cost, is missing]
## Validation: "monitor and iterate" [nothing here can fail visibly]
## Pros and cons: every option has three Goods and one Bad [cons written
## to be survivable; the driver they violate is never named]
```

The failures, named: drivers must discriminate, or the comparison is theater (a driver every option satisfies can be deleted without losing information); strawman options are worse than none because they consume review attention (R-PLAN-54 asks for two viable options, not eight headings); "monitor and iterate" is not validation because nothing names the threshold at which the team would return; and pros and cons that never cite a driver are decoration. MADR's discipline is exactly the linking: every judgment traces to a named force.

### 4.5 Verification

<a id="tpl-02-verify"></a>

A reviewer checks a MADR record in two minutes:

- [ ] Decision drivers are named before the options and each is a force an option could actually satisfy or violate.
- [ ] At least two options, each viable, each with at least one con tied to a driver (R-PLAN-54, R-PLAN-58).
- [ ] The chosen-option sentence states a reason, not a preference.
- [ ] Negative consequences are present and specific; "none" fails.
- [ ] Validation names a checkable thing: a replay test, a contract test, a metric with a threshold, a date (R-PLAN-37 by analogy at decision level).
- [ ] Reversible decisions carry a review date and owner; links point at the incident, ticket, or ADRs they touch (R-PLAN-55, R-PLAN-56).

### 4.6 Filling notes

<a id="tpl-02-notes"></a>

Write the drivers first, in a meeting if possible, before anyone names options; drivers written after a favorite option emerges tend to be shaped to favor it, which is Goodhart's Law operating on your own worksheet (LAW-P-05). Keep the driver list to three or five; long driver lists mean the real forces have not been separated from the expressed preferences. Write the pros and cons with the driver in the same line, because a con that cannot name its driver is usually a feeling, and feelings belong in the meeting, not the record. Finally, fill Validation last: if you cannot state how the decision will be checked, the decision may be fine but the record is not done, and the honest fix is a dated review with a named owner rather than a vague promise.

## 5. TPL-03 - One-page plan

<a id="tpl-03"></a>

### 5.1 When to use

<a id="tpl-03-when"></a>

The one-page plan is the workhorse template of the skill: it carries a non-trivial change from request to review date in a single page, and it is the direct application of the workflow in `../collestro-plan.md`. Use it whenever the whole change fits in slices of one to two days, no step is irreversible, and the team can start the first slice without further planning. Use TPL-09 instead when any step is one-way (migrations, cutovers, deletions), because gates and rollback runbooks do not fit on one page no matter how small the font.

The plan is one page by rule, not by aspiration (R-PLAN-60's spirit applied to plans). The page constraint is what forces scope discipline: a plan that does not fit is two plans, or one plan hiding a second decision. The nine sections mirror the case library's shape in `../examples/planning-case-library.md`, section 2, so a reader can compare their plan against any worked case directly.

### 5.2 Blank form

<a id="tpl-03-blank"></a>

```text
# One-page plan: [Title]

## Restated request
[The request in your words, with what is still unknown listed. Quote the
original in one line if it is short.]

## Problem statement (required: all four parts)
User: [who]
Situation: [when and where]
Barrier: [what stops them]
Outcome: [what becomes possible, observable]
Outcome signal: [metric] baseline [X], target [Y]
Scope: [what is in]
Non-goals: [what is out, each with a one-line reason]

## Constraints
- [Technical]
- [Business/calendar]
- [Operational]

## Options considered (required: at least two, including the smallest)
A. [Name]: [one line]. Trade-offs: [gains vs costs].
B. [Name]: [one line]. Trade-offs: [gains vs costs].
C. [Name, optional]: [one line]. Trade-offs: [...]

## Decision and why
[The choice, the reason, reversibility class (one-way / two-way), where
the decision record lives if one exists.]

## Slices and verification (required: verification per slice)
| Slice | Scope | Verification |
| --- | --- | --- |
| 1 | [vertical: UI/API/data touched] | [command, test, or session] |
| 2 | ... | ... |

## Risks and cheapest experiments
| Risk | Owner | Cheapest experiment | Timebox |
| --- | --- | --- | --- |
| [if-then risk] | [a person] | [the cheapest check] | [duration] |

## Review date
[Date], owner [name]. Replan triggers: [the observations that reopen
this plan].
```

### 5.3 Filled example

<a id="tpl-03-ex1"></a>

Fieldnote (the field-service app from Case 02) needs the small feature used as slice 3's honesty test there: filtering work orders by tag. Small enough for one page, real enough to show every section earning its place.

```text
# One-page plan: Work order tag filtering

## Restated request
"Dispatchers keep asking for tags on work orders so they can pull, say,
all the elevator checks due this week. Add tags with filtering." Unknown:
whether tags are for organization (labels) or workflow (queues); two
interviews queued for Monday.

## Problem statement
User: dispatch coordinators triaging the day's board and planning the
week's schedule.
Situation: they view the work-order list and need to pull a subset by
category the office already maintains informally in spreadsheets.
Barrier: no way to group or filter work orders except by assignee and
date; the informal tagging lives outside the product and goes stale.
Outcome: a dispatcher filters the list to a tagged subset in one action
and the filter composes with the existing date and assignee filters.
Outcome signal: time-to-pull on a three-task scripted test, baseline
2 m 10 s (manual scrolling plus spreadsheet cross-check), target under
10 s; adoption signal: at least 60 percent of dispatchers use a tag
filter in week one.
Scope: tag CRUD on work orders, filter UI, API filter parameter.
Non-goals: saved filter views (asked once, no repeat evidence); tag
hierarchies; auto-tagging rules (a priced, separate idea); mobile parity
in this plan (mobile ships read-only tags).

## Constraints
- Work-order list already serves 60,000 rows per tenant; filters must
  stay p95 under 300 ms (measured baseline for the unfiltered load).
- The dispatch board is the highest-traffic screen; no schema change may
  lock it beyond a second.
- One engineer, five working days.
- Tags must work with the existing export; export consumers parse by
  column, so adding a column needs a compatibility note.

## Options considered
A. Tag table plus many-to-many join, filter via join query (chosen).
   Trade-offs: one normalized structure, indexes straightforward; one
   more join on the hot list query, bounded by index design.
B. Array column of tag strings on the work order. Trade-offs: cheapest
   to ship and fine at low cardinality; but counting, deduplication, and
   rename operations all become table scans; tags outgrow it within a
   quarter per the spreadsheets' 140 distinct labels.
C. No tags; teach dispatchers to use the existing status field.
   Trade-offs: free, but statuses are workflow states, not categories;
   two interviews must confirm before this is dismissed.

## Decision and why
Option A, contingent on the two interviews confirming the gap (replan
trigger below). Two-way: migrating A to B later is a batched, boring
change; the reverse is not. Decision record: none yet; file ADR-020 only
if the interview evidence contradicts the assumption.

## Slices and verification
| Slice | Scope | Verification |
| --- | --- | --- |
| 1 | Interviews (2 dispatchers), then schema + tag CRUD API behind a flag | Contract tests for CRUD; interviews recorded against the option-C question |
| 2 | Tag editor in the desktop UI; assign/remove tags on work orders | Browser test: create, assign, remove, delete tag; keyboard-only path passes |
| 3 | Filter UI + API parameter composed with existing filters; export column added | Playwright filter test on the seeded fixture set asserts expected order IDs; p95 under 300 ms in the load replay; export snapshot diff reviewed |
| 4 | Mobile read-only display of tags | Device-farm snapshot test; no filter UI shipped, noted in release notes |

## Risks and cheapest experiments
| Risk | Owner | Cheapest experiment | Timebox |
| --- | --- | --- | --- |
| Tags are actually a workflow need (queues), not labels | Rhea | The two Monday interviews; ask for the last three times they pulled a subset | One hour |
| Join query regresses the hot list | Sofia | Load replay with 140 tags seeded before slice 3 ships | Half a day |
| Tag sprawl makes filtering useless | Rhea | Cap tags per work order at 12 in the UI; watch distinct-tag count in week one | Standing |

## Review date
2025-11-28, owner Sofia. Replan triggers: interviews contradict the
label assumption; list p95 regresses over 300 ms after slice 3; or
week-one adoption under 60 percent, which reopens the problem statement
rather than the UI.
```

### 5.4 Anti-template: what over-filling looks like

<a id="tpl-03-anti"></a>

The same feature, planned past the page:

```text
# One-page plan (v7): Work order tag filtering and comprehensive tagging
# platform [the title grew; the feature did not]
## Problem statement: "Dispatchers need better tooling" [user named as
## a role, no situation, no barrier, no outcome; the four parts reduced
## to one vague sentence]
## Options: 9 options including a tag taxonomy service, an ML auto-tagger
## and a "phase 2 governance model" [options for a five-day feature]
## Slices: "Backend complete" / "Frontend complete" / "Integration
## testing" [horizontal slices; nothing is demonstrable until slice 3]
## Verification: "manual QA pass" [not repeatable, not observable]
## Risks: "delays possible" [no owner, no experiment, no timebox]
## Non-goals: [absent; scope is whatever the plan mentions]
## Review date: [absent]
```

The failures, named: a problem statement without the four parts plans a noun, not an outcome (R-PLAN-02); options sized for a platform nobody requested are the second-system effect in bullet form (LAW-P-09); horizontal slices hide integration risk until the last slice, which is where it detonates (R-PLAN-27); "manual QA pass" is not verification because nobody can rerun it and get the same signal (R-PLAN-39, R-PLAN-41); and risks without owners are wishes. The page limit is the cure: nine options and three phases do not fit on one page, which is exactly the pressure the template applies.

### 5.5 Verification

<a id="tpl-03-verify"></a>

A reviewer checks a one-page plan in three minutes:

- [ ] It fits on one page; if not, it is two plans or a hidden second decision.
- [ ] Problem statement has user, situation, barrier, outcome, and a measured outcome signal with a baseline (R-PLAN-02, R-PLAN-05, R-PLAN-40).
- [ ] Non-goals are explicit and each carries a reason (R-PLAN-03).
- [ ] At least two options with named trade-offs; the smallest sufficient one is present (R-PLAN-17, R-PLAN-19, R-PLAN-20).
- [ ] Every slice is vertical and carries a rerunnable verification (R-PLAN-27, R-PLAN-29, R-PLAN-43).
- [ ] Every material risk names a person and an experiment cheaper than the failure (R-PLAN-45, R-PLAN-46).
- [ ] A review date and replan triggers exist; the first slice can start without further planning (R-PLAN-51, R-PLAN-57).

### 5.6 Filling notes

<a id="tpl-03-notes"></a>

Write the restated request first and the problem statement second, and keep the problem statement solution-free; if you catch yourself writing "add a filter", you have written a solution and the outcome signal will inherit the bias (R-PLAN-04). Put the baseline number in before design discussions start, because a baseline measured later is a baseline measured under argument. The slices table is where most plans go wrong: if a slice's verification is "look at it", replace the slice with the command that would prove it, and if no command exists yet, the slice is not ready to start (R-PLAN-37). Scope the non-goals generously; a plan that says yes to everything has not been planned, only admired.
## 6. TPL-04 - Lightweight RFC

<a id="tpl-04"></a>

### 6.1 When to use

<a id="tpl-04-when"></a>

An RFC (request for comments) is for proposals that are contested, cross-team, or expensive enough that input must arrive before the decision rather than after it. Use it when the choice is not yet made and discussion would change it; use an ADR once the choice is made. The lightweight RFC here is deliberately short: one page of proposal plus a strict rule that every open question carries an owner and the whole document carries a decision deadline. Without the deadline, RFCs become graveyards of half-discussed ideas, which is the failure mode this template exists to prevent.

The RFC differs from the one-page plan in stance: the plan says "here is what we will do", the RFC says "here is what we propose; argue". The sections are shaped to make arguing cheap: alternatives and drawbacks are required sections, because a proposal that hides its costs collects objections as surprises. When the RFC closes, its outcome becomes a TPL-01 or TPL-02 record, and the RFC is linked from it; the discussion is preserved, the decision is separate (R-PLAN-56's spirit applied before the fact).

### 6.2 Blank form

<a id="tpl-04-blank"></a>

```text
# RFC-NNN: [Title: the proposal in one line]
Author: [Name]        Status: [Open | Accepted | Declined | Withdrawn]
Opened: [YYYY-MM-DD]  Decision deadline: [YYYY-MM-DD]  <- required
Deciders: [Who closes this and how: names, not committees]

## Summary
[Three sentences: what is proposed, for whom, and the single strongest
argument for it. If you cannot write these three sentences, the
proposal is not ready to open.]

## Background
[The situation that makes this proposal exist: incident, metric,
constraint, or strategy. Include the numbers that motivate it.]

## Problem
[What is wrong today, stated solution-free. What does it cost, in
numbers where possible?]

## Proposal
[What is being proposed, precisely: the mechanism, the interface, the
rollout shape. Precise enough that someone could draft a one-page plan
from this section alone.]

## Alternatives considered
A. [Alternative] - why not, in one line a skeptic accepts.
B. [Alternative] - why not.
[The status quo counts as an alternative. If the proposal cannot beat
"do nothing", say so and withdraw.]

## Drawbacks and risks
- [Cost, risk, or second-order effect, stated plainly. Required. A
  proposal with no drawbacks section is not open for comment; it is
  open for applause.]

## Rollout and verification
[How it would land: flags, stages, gates. How success would be
measured: metric, threshold, date.]

## Open questions (each with an owner; unowned questions close with the
## proposal, not against it)
- [Question] - owner [name] - resolve by [date]
- [Question] - owner [name] - resolve by [date]

## Discussion log
[Links to threads, meeting notes, or comments. The log preserves the
argument; the decision record will preserve the outcome.]
```

### 6.3 Filled example

<a id="tpl-04-ex1"></a>

Statlake (the analytics product from Case 11) needs a proposal for tenant-scoped API keys, because the security questionnaire from two prospects asks how a leaked key's blast radius is contained. The proposal is contested: the integrations team knows several customers share one key across teams. This RFC ran for two weeks and closed accepted with amendments.

```text
# RFC-014: Tenant-scoped API keys for the embedded analytics API
Author: Dana (security lead)
Status: Accepted (amended: grace period extended)
Opened: 2025-10-06      Decision deadline: 2025-10-20
Deciders: Marcus (product), Dana (security), Priya (platform)

## Summary
Issue API keys bound to one tenant with per-key scopes and mandatory
expiry, replacing the current unscoped long-lived keys. Strongest
argument: a leaked key stops being a fleet-wide incident and becomes a
one-tenant revocation, which is the property two enterprise security
questionnaires explicitly ask us to demonstrate.

## Background
The current keys authenticate to the whole deployment with no scope
field and no expiry. The October 2025 questionnaire from Acme asks for
"per-credential tenant scoping and rotation evidence". The September
pen test flagged the same gap. Fifteen tenants exist today, consolidating
onto shared infrastructure per ADR-036, which raises the stakes: on
shared infrastructure, an unscoped key is a cross-tenant risk, not just
a customer's own risk.

## Problem
A leaked key grants read access to every tenant's data the deployment
holds. Rotation does not exist, so credentials from 2019 are still live.
Cost: the pen test finding blocks at least two enterprise deals
pending security review.

## Proposal
- `ApiKey` gains `tenant_id` (required), `scopes` (read-only | read-write),
  and `expires_at` (maximum 365 days).
- New keys issued per tenant through the admin API; existing keys
  migrate on a schedule with a 90-day dual-acceptance window.
- Responses on old keys carry a `Deprecation` header naming their
  migration deadline.
- Revocation and rotation endpoints ship with an audit log entry per
  event.

## Alternatives considered
A. Mutual TLS per tenant - why not: certificate distribution to
   customer engineering teams exceeds every observed integration team's
   capability, per the support log; revisit for the top two enterprises
   only, outside this RFC.
B. IP allowlists per tenant - why not: customers use egress proxies
   with rotating addresses; allowlists become support tickets.
C. Status quo plus contract language - why not: the questionnaire asks
   for demonstrated mechanism, and the pen test finding stands.

## Drawbacks and risks
- Migration cost lands on customers who share one key across their
  internal teams; the 90-day window mitigates but some integration
  rework is forced.
- Key issuance becomes an operational flow support must own; a failed
  issuance path could lock a customer out.
- Scope explosion risk: "read-write" is coarse today; finer scopes will
  be requested and must not be added ad hoc.

## Rollout and verification
Ship behind a flag; dual-acceptance for 90 days; the pen test finding
re-tested as the acceptance gate. Success metric: 100 percent of
active keys tenant-scoped by 2026-02-01, and the Acme questionnaire's
rotation item answered "yes, with evidence" in the next review.

## Open questions
- Do any customers share keys across subsidiaries that legally count as
  separate tenants? - owner Priya - resolve by 2025-10-13
- What happens to scheduled exports using old keys at expiry? - owner
  Priya - resolve by 2025-10-15
- Should admin UI key creation ship in the same release as the API? -
  owner Marcus - resolve by 2025-10-18

## Discussion log
- 2025-10-07 thread: integrations team raised the shared-key problem
  (led to the grace-period amendment)
- 2025-10-12 meeting: platform agreed to the dual-acceptance window
- 2025-10-16 thread: scope-granularity concern recorded as a drawback
```

### 6.4 Anti-template: what over-filling looks like

<a id="tpl-04-anti"></a>

The same proposal, written past the point of usefulness:

```text
# RFC-014 (extended edition): Towards a holistic API security posture
Author: [committee of five]   Status: Perpetually open
Opened: [8 months ago]   Decision deadline: [absent]

## Summary: [11 paragraphs of industry context, ending in "the details
## are to be determined in subsequent discussions"]
## Proposal: [the mechanism is named nowhere; three alternative
## architectures are sketched and none chosen; "the design space is
## rich"]
## Drawbacks: [absent; the section is titled "Strategic benefits"]
## Open questions: 19 questions, none with an owner, 4 with two owners
## [which means no owner]
## Discussion log: [one link, to a 400-comment thread with no summary]
```

The failures, named: a proposal that never names its mechanism cannot be accepted or declined, only admired (an RFC that cannot be drafted into a one-page plan is not ready); the missing drawbacks section converts every objection into a surprise; unowned open questions are how RFCs stay open forever, because nobody is responsible for closing anything; and the absent decision deadline means the document's status is "open" indefinitely, which in practice means dead. The lightweight RFC's two hard rules - owners on questions, a deadline on the document - are what separate discussion from delay.

### 6.5 Verification

<a id="tpl-04-verify"></a>

A reviewer checks a lightweight RFC in three minutes:

- [ ] A decision deadline exists and has not passed silently; an expired open RFC is declined by default (R-PLAN-47's spirit at document level).
- [ ] The Summary names the mechanism, not just the aspiration.
- [ ] Alternatives include the status quo, each declined with a one-line reason.
- [ ] Drawbacks and risks are present and plain; "none identified" fails.
- [ ] Every open question has exactly one owner and a resolve-by date.
- [ ] When closed, the outcome became an ADR (TPL-01 or TPL-02) linking back to this RFC.

### 6.6 Filling notes

<a id="tpl-04-notes"></a>

Set the decision deadline at the moment you open the RFC, sized to the question (two weeks for most, four for cross-team contracts) and announced in the same message as the RFC link; a deadline set later is a deadline negotiated away. Keep open questions to five or fewer; a longer list means the proposal has not been thought through enough to be worth other people's comments yet. Assign every question a person, never a team, because a question owned by a team is owned by whoever complains next (R-PLAN-45 applied to discussion). When the deadline arrives, the deciders close the RFC in one of three states - accepted, declined, or withdrawn - and the closing message states what changed as a result of the discussion, because commenters who cannot see their effect stop commenting on the next RFC.

## 7. TPL-05 - Slice specification

<a id="tpl-05"></a>

### 7.1 When to use

<a id="tpl-05-when"></a>

A slice specification is filled for each slice of a plan (one-page plan, migration plan, or RFC rollout) immediately before that slice starts. It exists because the plan-level slice row is a sentence and work needs a page: the surfaces it touches, the verification that will run, the done criteria, and what happens if it fails. The template enforces the decomposition rules (R-PLAN-27 to R-PLAN-36) and the verification rules (R-PLAN-37 to R-PLAN-44) at the resolution where they are actually applied.

Fill it lazily, not eagerly: filling all slice specifications at plan time defeats their purpose, because later slices get specified with the ignorance of the earlier ones (LAW-P-14: uncertainty compounds, so specify the next slice from the evidence the previous slice produced). The next slice's specification is reviewed when the previous slice's verification has run.

### 7.2 Blank form

<a id="tpl-05-blank"></a>

```text
# Slice specification: [Plan name] - Slice [N]: [Name]
Plan: [link]      Owner: [one person]      Window: [start - end estimate]

## Outcome
[The user-visible or system-visible result if this slice alone ships.
If nothing observable changes, it is not a slice; re-cut it.]

## Includes / Excludes
Includes: [what this slice touches, concretely]
Excludes: [adjacent work deliberately left out, with a pointer to where
it lives]

## Surfaces touched
- UI: [screens, components, or "none"]
- API: [endpoints, contracts, or "none"]
- Data: [tables, migrations, backfills, or "none"]
- Infra/ops: [jobs, config, dashboards, or "none"]

## Dependencies
- On previous slices: [what must already be true]
- On others: [teams, vendors, calendars]

## Verification (required: rerunnable and environment-explicit)
Steps:
1. [Command, test invocation, or scheduled session]
2. [Next step]
Environment: [where this runs: CI, staging, device lab, production probe]
Fixture: [what seeded data makes the verification meaningful]
Evidence: [what artifact proves the run: CI link, report, recording]

## Done criteria (required, observable)
- [ ] [Criterion 1]
- [ ] [Criterion 2]

## Failure and compatibility
If verification fails: [the rule: fix, shrink, or stop; never merge
(R-PLAN-36)]
Compatibility notes: [flags, dual-writes, seams this slice must respect]

## Estimate
[Range with confidence, e.g. "2-3 days at 80 percent" - not points
(R-PLAN-50)]
```

### 7.3 Filled example 1: a backfill slice from a migration

<a id="tpl-05-ex1"></a>

Slice 2 of the Cartwheel order-items migration (Case 03), specified just before it starts, with slice 1's consistency-checker evidence available.

```text
# Slice specification: Order-items migration - Slice 2: Backfill
Plan: ADR-021 migration README (Case 03)   Owner: Wren
Window: 2025-10-27 to 2025-11-07 (estimate, 80 percent confidence)

## Outcome
All 42 million historical orders have their line items present as rows
in `order_items`, byte-equivalent to what dual-write produces for new
orders, with production load unaffected beyond the agreed replica-lag
budget.

## Includes / Excludes
Includes: the batched backfill job, its checkpointing, its lag throttle,
and the reconciliation report per completed batch.
Excludes: the consistency checker (slice 1, running); the read cutover
(slice 3); JSON-column cleanup (later release).

## Surfaces touched
- UI: none
- API: none
- Data: `order_items` insert-only traffic; no `orders` writes
- Infra/ops: one batch worker, lag-throttled; a reconciliation job and
  its report dashboard

## Dependencies
- On previous slices: slice 1's checker running clean for 5 consecutive
  days on staging and 2 clean days on production (gate, R-PLAN-49)
- On others: none; backfill is read-only on `orders`

## Verification
Steps:
1. `bin/backfill --dry-run --sample=50000` diffs a 50,000-order sample
   against dual-write output; zero mismatches expected.
2. `bin/backfill --resume` starts batched backfill at 500,000-row
   batches; checkpoint table records progress per batch.
3. Reconciliation job compares JSON and rows per completed batch and
   appends to the report dashboard.
Environment: staging rehearsal first with production row counts; then
production during business-quiet hours (02:00-06:00 local).
Fixture: staging holds a production snapshot from 2025-10-20.
Evidence: reconciliation report URL per batch; replica-lag graph for
the run window appended to the plan.

## Done criteria
- [ ] Reconciliation report shows 100 percent of orders reconciled,
      zero unmatched
- [ ] Peak replica lag during the run stayed under 6 seconds
- [ ] The job resumed mid-run at least once without operator
      intervention (kill the worker deliberately on day one)
- [ ] Batch size left at the value the rehearsal validated

## Failure and compatibility
If verification fails: mismatch above zero stops the backfill
immediately; the batch in flight is rolled back via its checkpoint and
the mismatch is triaged before any restart. Lag breach pauses the job
until lag recovers; three pauses in one night shrinks the batch size
for the next night. Never merge (release) with a reconciliation report
showing unmatched rows (R-PLAN-36).
Compatibility notes: JSON remains source of truth; the backfill must
not race dual-write, so batches only cover order IDs last modified
before the backfill's start timestamp; orders modified after that are
slice 1's dual-write territory.

## Estimate
4-7 elapsed days at 80 percent confidence (rehearsal determines which);
the range is honest because batch tuning is the unknown (R-PLAN-50).
```

### 7.4 Filled example 2: a failure-drill slice

<a id="tpl-05-ex2"></a>

Slice 4 of the Sparrowmarket verification integration (Case 05), the failure drill, specified before the drill runs. This slice's outcome is knowledge, and the specification shows how a slice with no user-visible feature still has observable output.

```text
# Slice specification: Verification integration - Slice 4: Failure drill
Plan: ADR-025 (Case 05)   Owner: Ana
Window: 2025-02-17 to 2025-02-18 (two days, 90 percent confidence)

## Outcome
Proof, with artifacts, that the onboarding verification flow survives
vendor timeout, vendor 500s, and webhook loss without operator
intervention, and that the audit trail records the recovery.

## Includes / Excludes
Includes: staged fault injection into the vendor adapter, the status
poller path, the audit-trail assertions, and the runbook walkthrough.
Excludes: the vendor's own status page behaviors (out of our control;
assumptions recorded instead), pilot seller traffic (slice 5).

## Surfaces touched
- UI: none (drill runs headless against staging)
- API: VerificationService adapter (fault injection via the staging
  proxy, not the vendor sandbox)
- Data: audit_trail rows written by recovery paths
- Infra/ops: staging webhook receiver disabled/re-enabled; runbook page

## Dependencies
- On previous slices: slice 2's adapter in sandbox and slice 3's five
  state surfaces, both verified
- On others: none; the drill uses the staging proxy exclusively

## Verification
Steps:
1. Inject a 30-second timeout on `start`; assert the wizard shows
   needs_retry and the audit trail logs the timeout.
2. Set the sandbox status endpoint to 500 for 20 minutes; assert the
   poller backs off per schedule and recovers to terminal state.
3. Disable the webhook receiver; complete a sandbox verification; assert
   the poller alone reaches verified within the 30-minute SLA.
4. Re-enable webhooks; assert the late webhook is processed idempotently
   (no duplicate state change).
Environment: staging only, with the fault-injection proxy config
versioned in the repo.
Fixture: five sandbox identities, one per injected scenario.
Evidence: drill log with timestamps per step, attached to the plan;
runbook page updated in the same PR.

## Done criteria
- [ ] All four scenarios pass with the SLA met
- [ ] The runbook, walked during the drill, needed no correction
- [ ] Every recovery path wrote audit rows with the injected fault named
- [ ] Assumptions about vendor behavior that the drill could not test
      are listed in the plan with their owner (R-PLAN-06)

## Failure and compatibility
If verification fails: the failing scenario blocks slice 5 (pilot
traffic) until fixed and re-drilled; two failed drills reopen the state
model (R-PLAN-51's trigger). Never merge with a drill log showing an
unmet SLA (R-PLAN-36).
Compatibility notes: fault injection lives behind the staging proxy
configuration only; production code paths are untouched by the drill.

## Estimate
1.5-2.5 days at 90 percent confidence; the drill itself is half a day
and the remainder is runbook and audit assertions.
```

### 7.5 Anti-template: what over-filling looks like

<a id="tpl-05-anti"></a>

The backfill slice, specified past the point of usefulness:

```text
# Slice specification: Slice 2 (comprehensive edition)
## Outcome: "Complete the data migration per the master plan" [nothing
## observable; a slice of the plan, not a slice of the system]
## Surfaces touched: "full stack" [the phrase that means nothing]
## Verification: "run the migration and check the results" / "manual
## verification by the team" [not rerunnable, not environment-explicit,
## no evidence named]
## Done criteria: "backfill complete" [circular: the slice is done when
## it is done]
## Failure: "we will handle issues as they arise" [the rule R-PLAN-36
## exists to replace]
## Estimate: "3" [points; three what? of what confidence?]
## Includes: 14 bullet points restating the plan's other slices
## [a slice spec that contains the plan is the plan again, worse]
```

The failures, named: an outcome with nothing observable is a layer in a costume (R-PLAN-27); verification without a rerunnable command or session produces evidence nobody can reproduce (R-PLAN-41); circular done criteria cannot fail, which means they cannot pass either, they can only lapse; "handle issues as they arise" is the exact opposite of the never-merge rule; and an estimate as a bare number hides the uncertainty the range-plus-confidence format admits (R-PLAN-50). Over-filling here is usually re-importing the whole plan into each slice; the fix is to keep the specification at what this slice touches, proves, and breaks.

### 7.6 Verification

<a id="tpl-05-verify"></a>

A reviewer checks a slice specification in two minutes:

- [ ] The outcome is observable on its own, without the other slices (R-PLAN-29).
- [ ] Surfaces are named concretely; "full stack" fails.
- [ ] Verification steps are rerunnable, environment-explicit, and name their evidence artifact (R-PLAN-41, R-PLAN-43).
- [ ] Done criteria are observable and could fail (R-PLAN-34).
- [ ] The failure rule is stated and ends in fix, shrink, or stop - never merge (R-PLAN-36).
- [ ] The estimate is a range with confidence (R-PLAN-50).
- [ ] The specification was written when the previous slice's verification ran, not at plan time for all slices at once (LAW-P-14).
## 8. TPL-06 - Risk register

<a id="tpl-06"></a>

### 8.1 When to use

<a id="tpl-06-when"></a>

The risk register holds the unknowns that could sink the work, alongside the cheapest experiment that would resolve each one. Use it for any plan with material unknowns; a one-page plan with two thin risks may keep its risk table inline, but a migration, rollout, or integration promotes to this register and keeps it visible through delivery (R-PLAN-52). The register is a living artifact: rows change status weekly, experiments close risks, and closed rows stay in the file as the record of what was feared and what was learned (LAW-P-12: the register is where the cheapest-experiment discipline is enforced).

The register's two hard rules are named owners and priced experiments. A risk without a person is a risk without an action (R-PLAN-45); an experiment more expensive than the failure it prevents is mispriced and belongs in the plan itself, not the register (R-PLAN-46).

### 8.2 Blank form

<a id="tpl-06-blank"></a>

```text
# Risk register: [Plan name]        Updated: [YYYY-MM-DD] (weekly)
# Likelihood and impact: Low / Medium / High. Severity is their product:
# Low x High = Medium. Keep the scale crude; precise-looking risk scores
# are theater.

| ID | Risk (if-then) | Likelihood | Impact | Owner | Cheapest experiment | Timebox | Status | Replan trigger |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | If [condition], then [consequence] | [L/M/H] | [L/M/H] | [person] | [the cheapest check that resolves or shrinks it] | [duration] | [Open | Testing | Resolved | Accepted] | [observation that reopens or escalates] |
| R2 | ... | ... | ... | ... | ... | ... | ... | ... |

# Row rules
- Risk statements are if-then, not nouns: "If the PDF has no text layer,
  then document search misses it" beats "PDF quality".
- Owners are people, not teams (R-PLAN-45).
- Experiments are cheaper than the failure they prevent (R-PLAN-46);
  if the cheapest check costs more than the consequence, the row moves
  to the plan as a designed mitigation or is marked Accepted.
- Status transitions are weekly and visible; "Open" for a month means
  the experiment never ran, which is a finding, not a state.
- Accepted risks say what acceptance costs and who accepted it.
```

### 8.3 Filled example

<a id="tpl-06-ex1"></a>

The risk register for the Riglog offline-capture plan (Case 12) at the end of its second week, showing one resolved row and the statuses in motion. This is the register as it actually looks during delivery, not at plan time.

```text
# Risk register: Offline inspection capture        Updated: 2025-12-05 (weekly)
# Scale: Low / Medium / High; severity is their product.

| ID | Risk (if-then) | Likelihood | Impact | Owner | Cheapest experiment | Timebox | Status | Replan trigger |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | If the sync engine's edge cases (partial photos, interrupted refresh) exceed the estimate, then the 5-minute sync target slips | High | High | Milo | Build the harness against a stub server and enumerate the failure taxonomy before writing production sync code | One week | Resolved (2025-12-02): taxonomy has 19 cases; 3 need design changes; estimate revised to 4-7 days | Any 20th case discovered during build |
| R2 | If SQLite bloat exceeds device budgets on old hardware, then captures fail silently on the worst sites | Medium | High | Milo | Storage budget model on the worst-case site (largest template set, 60 queued photos) on the oldest device-lab phone | Two days | Testing: model built; awaiting device run 2025-12-08 | Staging cache over 250 MB on the low-end device |
| R3 | If inspectors do not trust the pending state, then they re-capture work and duplicates flood the queue | Medium | Medium | Dana | Prototype pending-state UI; watch three inspectors use it in a parking-garage dead zone for one morning | One day | Open (scheduled 2025-12-11) | Any inspector re-captures during the pilot |
| R4 | If a template changes mid-inspection, then the rule table's version stamping has a gap | Medium | Medium | Sam | Replay 10 real template-change events against the version-stamp guarantee | Half a day | Resolved (2025-11-28): 1 gap found and closed by stamping the template hash, not the ID | A 20th replay event mismatches |
| R5 | If background eviction clears the photo queue on old Android, then photos are lost silently | Low | High | Sam | Overnight storage test on the two oldest device-lab phones with 40 queued photos at default battery settings | One night | Accepted (2025-11-25): eviction cleared 0 of 40 photos on both devices; cost of acceptance is a support macro; accepted by Dana | Any field report of a vanished photo |
| R6 | If the two prospects' sales deadline forces the pilot early, then verification shrinks | High | Medium | Rhea | None (this is a constraint, not an unknown); mitigation is the standing rule that the pilot needs 3 weeks and sales was told in writing | n/a | Open (standing) | Sales asks to compress the pilot below 3 weeks |

# Weekly review notes (2025-12-05)
R1's resolution changed the slice-4 estimate; the plan's review date
holds. R5's acceptance is recorded with its cost (a support macro), not
silently. R6 is the register reminding the plan of a constraint, which
is normal and healthy: not every row is an experiment.
```

### 8.4 Anti-template: what over-filling looks like

<a id="tpl-06-anti"></a>

The same project's risks, registered past the point of usefulness:

```text
# Risk register (comprehensive edition): Offline capture
| ID | Risk | Likelihood | Impact | Owner | Mitigation |
| --- | --- | --- | --- | --- | --- |
| R01 | Technical debt may accumulate | 3.2 | 4.1 | The team | Follow best practices |
| R02 | Schedule might slip | 3.5 | 3.8 | Everyone | Monitor closely |
| R03 | Users might not like the sync | 2.1 | 2.2 | Product | Improve UX |
| R04 | Vendor API might change | 1.7 | 9.9 | Nobody | Hope for the best |
| ... | [47 rows total, 12 marked critical, none with an
        experiment, none updated since planning] |
```

The failures, named: risks stated as nouns and vibes ("technical debt may accumulate") cannot be resolved because they name no condition to test (R-PLAN-46 needs an experiment against a condition); two-decimal likelihood scores are false precision, and the crude L/M/H scale exists because honest coarseness outperforms dishonest exactness; "everyone" and "nobody" as owners are the same row wearing different hats (R-PLAN-45); mitigations like "monitor closely" and "follow best practices" cost nothing and therefore do nothing; and 47 unupdated rows are noise that buries the three rows that matter (R-PLAN-52 wants visibility, which requires brevity). If the register exceeds roughly ten open rows, the excess is either a backlog or a novel, not a register.

### 8.5 Verification

<a id="tpl-06-verify"></a>

A reviewer checks a risk register in three minutes:

- [ ] Every risk is an if-then statement naming a testable condition.
- [ ] Every row names a person as owner; "the team" fails (R-PLAN-45).
- [ ] Every open material risk pairs with an experiment cheaper than the failure; rows that cannot, say Accepted and name who accepted and what it costs (R-PLAN-46).
- [ ] Statuses are current, updated at least weekly during delivery (R-PLAN-52).
- [ ] Resolved rows record what was learned, and any estimate or design change that followed.
- [ ] Timeboxes exist; an experiment without a timebox is a research program (R-PLAN-47).
- [ ] Replan triggers are observations, not feelings (R-PLAN-51).

### 8.6 Filling notes

<a id="tpl-06-notes"></a>

Write risk rows as if-then because the if clause is what the experiment tests; a row that cannot name its if clause is a fear, and fears belong in the pre-mortem (TPL-08), which is where they get turned into rows. Keep likelihood and impact crude on purpose: the register's job is to sort work, not to produce a score for a dashboard, and two-decimal scores invite Goodhart's Law to govern your risk meetings (LAW-P-05). Update statuses in the same meeting every week, in front of the plan, because a register updated in private decays into fiction within a month. When an experiment resolves a row, write what was learned in the row itself; three months later that sentence is the only part anyone reads, and it is the cheapest knowledge transfer the project produces.

## 9. TPL-07 - Decision matrix

<a id="tpl-07"></a>

### 9.1 When to use

<a id="tpl-07-when"></a>

The decision matrix is for choices that are genuinely close: two or three viable options, multiple criteria that matter, and no obvious winner. It forces the criteria to be named and weighted before the options are scored, which is the only reliable defense against scoring backwards from a favorite. Use it with the override paragraph, which is mandatory: the matrix informs the decision, it does not make it, and the recorded reason for accepting or overriding the top score is what makes the artifact honest (LAW-P-05 is why: a matrix that always decides becomes a matrix that is always rigged).

Do not use a matrix for decisions with an obvious winner (the ceremony adds nothing), and do not use it to replace an ADR: the matrix is the comparison worksheet, the ADR (TPL-01 or TPL-02) is the record, and the two link to each other (R-PLAN-53, R-PLAN-54).

### 9.2 Blank form

<a id="tpl-07-blank"></a>

```text
# Decision matrix: [The choice in one line]
Date: [YYYY-MM-DD]      Deciders: [names]
Evidence notes: scores cite evidence; a score without a note is an
opinion wearing a number.

## Criteria and weights (required: weights sum to 100; weights are set
## BEFORE scoring, in a separate pass)
| Criterion | Weight | Why it has this weight |
| --- | --- | --- |
| [Criterion 1] | [0-100] | [one line] |
| [Criterion 2] | [0-100] | [one line] |
| [Criterion 3] | [0-100] | [one line] |

## Scale definition (required, before scoring)
5 = [excellent, evidence-backed] ... 1 = [fails the criterion]

## Scoring
| Criterion | Weight | Option A | Option B | Option C |
| --- | --- | --- | --- | --- |
| [Criterion 1] | [w] | [score] - [evidence note] | [score] - [note] | [score] - [note] |
| ... | ... | ... | ... | ... |
| Weighted total | 100 | [sum] | [sum] | [sum] |

## Override paragraph (required)
The matrix favors [option]. We choose [option] because [reason], or: we
choose the matrix's winner, and the deciding criterion was [name].
[If the override contradicts a driver from the ADR, say so explicitly;
that is the sound of the criteria being wrong, not of stubbornness.]
```

### 9.3 Filled example

<a id="tpl-07-ex1"></a>

Sparrowmarket (Case 05) scores three identity-verification vendors after the adapter decision (ADR-025) narrowed the choice to "which vendor implements the interface first". The matrix is close enough to be worth scoring, and the override paragraph does real work.

```text
# Decision matrix: Identity verification vendor for the electronics launch
Date: 2025-01-06        Deciders: Ana, Dana, Ben
Evidence notes: scores cite the sandbox evaluations run 2024-12-16 to
2025-01-03 and the vendor pricing documents from December.

## Criteria and weights (weights set 2025-01-06 morning, before scoring)
| Criterion | Weight | Why it has this weight |
| --- | --- | --- |
| Completion rate in sandbox evaluation | 30 | The funnel target (80 percent) lives or dies here; measured on 20 real-ID evaluations per vendor |
| Review latency p95 excluding capture | 20 | Legal's audit SLA and the 90-second outcome signal depend on it |
| Webhook reliability and replay tooling | 20 | The adapter's status poller is a fallback, not a primary; a vendor that loses webhooks often doubles our failure surface |
| Audit trail export completeness | 15 | Legal's seven-year retention needs fields; gaps mean we own the reconstruction |
| Mobile WebView compatibility | 15 | Two generations of old Android WebView in the matrix; failure here kills the native feel requirement |

## Scale definition
5 = excellent, demonstrated in our sandbox runs; 3 = acceptable with
workarounds documented; 1 = fails the criterion as demonstrated.

## Scoring
| Criterion | Weight | Vendor P | Vendor O | In-house |
| --- | --- | --- | --- | --- |
| Sandbox completion rate | 30 | 5 - 18/20 completed, incl. 2 retries | 3 - 14/20, declines not cleanly surfaced | 1 - no flow to evaluate |
| Review latency p95 | 20 | 4 - 41 s p95 over 20 runs | 5 - 33 s p95, fastest | n/a - 1 |
| Webhook reliability | 20 | 4 - 1 loss in 200, replay console works | 5 - 0 losses in 200, signed replay | 1 - ours to build and operate |
| Audit export | 15 | 4 - all required fields present | 2 - missing decision rationale field; we would reconstruct | 2 - we own schema and export |
| Old WebView compatibility | 15 | 3 - hosted flow renders, one cosmetic defect on Android 8 | 4 - native SDK degraded gracefully | 5 - our own UI |
| Weighted total | 100 | 4.25 | 3.55 | 1.70 |

## Override paragraph
The matrix favors Vendor P. We choose Vendor P, and the deciding
criterion was sandbox completion rate: 18 of 20 against 14 of 20 is a
four-seller gap per hundred, which compounds across the launch funnel
and is the one criterion our outcome signal names. We flag for the
record: Vendor O's audit-export gap (missing decision rationale) is a
legal blocker that its latency win cannot offset at this weight, and
In-house scores 5 only on the criterion we would pay the most to avoid
(the build itself, 2 quarters of two engineers, per the options work in
the ADR). If Vendor P's completion rate degrades below 80 percent in
the pilot, the matrix is re-run with fresh numbers rather than
relitigated by memory (R-PLAN-59).
```

### 9.4 Anti-template: what over-filling looks like

<a id="tpl-07-anti"></a>

The same choice, scored past the point of usefulness:

```text
# Decision matrix (comprehensive edition): vendor selection
## Criteria: 17 criteria, weights to one decimal (7.3, 5.6, 2.9...)
## [weights that imply a rigor the scoring does not have; two criteria
## ("strategic alignment", "vendor synergy") are unfalsifiable]
## Scale: 1 to 10 [a scale nobody can define the middle of]
## Scoring: every Option A score is 8 or 9; every Option B score is 4
## to 6 [scored backwards from a favorite; the evidence notes column
## is empty]
## Weighted total: 78.4 vs 52.1 [precision past the decimal point on a
## five-person gut feeling]
## Override paragraph: [absent; the matrix is treated as the decision]
```

The failures, named: seventeen criteria dilute the five that matter, and unfalsifiable criteria ("synergy") let any option score anything; one-decimal weights imply measurement where there is judgment; a 1-to-10 scale has no defensible middle, which is why the template fixes the scale at five with written anchors; scores without evidence notes are opinions in numerical costume, and the backwards-scored matrix (all winner, all high) is the single most common matrix fraud, usually unintentional; and the missing override paragraph converts a worksheet into a decision by arithmetic, which is exactly how a rigged or merely unlucky matrix gets implemented without anyone owning the number. The override paragraph is the artifact's honesty mechanism: it is where the team says the deciding thing out loud.

### 9.5 Verification

<a id="tpl-07-verify"></a>

A reviewer checks a decision matrix in three minutes:

- [ ] Weights were set before scoring and sum to 100; the two passes are visible (two dates, two meetings, or two columns).
- [ ] The scale is defined with anchors before scores exist.
- [ ] Every score carries an evidence note naming a measurement, document, or evaluation run.
- [ ] Three to five criteria, all falsifiable; "strategic fit" without a definition fails.
- [ ] The override paragraph exists and states the deciding reason, whether it agrees with the matrix or not (R-PLAN-53's honesty requirement at worksheet level).
- [ ] The matrix links to (or becomes part of) the decision record; the matrix does not stand alone (R-PLAN-54, R-PLAN-55).
- [ ] If the matrix was overridden, the conditions for re-running it with fresh evidence are stated.
## 10. TPL-08 - Pre-mortem

<a id="tpl-08"></a>

### 10.1 When to use

<a id="tpl-08-when"></a>

A pre-mortem is a one-hour exercise run before execution starts: the team imagines the work has failed, writes down what killed it, and converts each imagined killer into an early-warning sign and a cheapest prevention. Use it for any plan with material unknowns, especially migrations, rollouts, and integrations, where the failures that occur are rarely the ones the estimates assumed. The pre-mortem is not the risk register (TPL-06); it is the machine that fills the register with rows worth owning, because a fear stated as a story ("the backfill ran long and we froze with 30 percent migrated") contains the warning sign that a risk noun ("schedule risk") hides.

The exercise works because it licenses pessimism for one hour without argument. In a normal meeting, saying "this will fail" is negativity; in a pre-mortem, it is the assignment. The output is judged by one standard: every row lands in the risk register with an owner, or the hour was wasted.

### 10.2 Blank form

<a id="tpl-08-blank"></a>

```text
# Pre-mortem: [Plan name]
Date: [YYYY-MM-DD]      Facilitator: [name]      Duration: 60 minutes
Attendees: [the people who will do the work, plus one outsider]

## Framing (read aloud to open)
It is [N months] from now. The work failed badly enough that we are
writing a post-mortem. Each person writes, independently, the two or
three sentences of that post-mortem's summary: what failed, and the
first moment we could have known.

## Failure rows
| # | What failed (the story, one or two sentences) | Earliest observable warning sign | Cheapest prevention or experiment | Owner |
| --- | --- | --- | --- | --- |
| F1 | [story] | [the sign, observable and dated] | [the check that catches it early] | [person] |
| F2 | ... | ... | ... | ... |

## Standing questions the exercise surfaced
- [An assumption nobody could confirm during the hour]
  -> goes to the plan's assumptions list (R-PLAN-06)

## Output routing (required, done before the hour ends)
- Every F row with a concrete prevention: -> risk register (TPL-06) row
- Every F row that is a design gap: -> slice or plan amendment
- Every F row that is a calendar conflict: -> the plan's constraints
- Rows not routed anywhere: -> deleted, with the facilitator saying so;
  a pre-mortem that routes nowhere is theater with a timer

## Postmortem echo (filled at review time)
Which F rows happened, which warnings were seen or missed, and what
the next pre-mortem should ask differently: [filled at the review date,
one paragraph]
```

### 10.3 Filled example

<a id="tpl-08-ex1"></a>

The pre-mortem for the Inkwell comments rollout (Case 08), run 2025-08-20, one week before stage 1. Six rows came out of the hour; five routed to the register or the plan, one was deleted on the spot as a fear without an if-clause.

```text
# Pre-mortem: Inline comments rollout
Date: 2025-08-20        Facilitator: Rhea       Duration: 60 minutes
Attendees: Noor, Tom, Ivy, Rhea, plus Jonas from platform (outsider)

## Framing
It is December 2025. The rollout failed badly enough that we are
writing a post-mortem. Each person writes what failed and the first
moment we could have known.

## Failure rows
| # | What failed | Earliest observable warning sign | Cheapest prevention or experiment | Owner |
| --- | --- | --- | --- | --- |
| F1 | Comment rendering pushed the editor over the interaction budget on huge documents; demos at the conference lagged visibly | Load p95 on the five largest documents creeps up in stage 2's beacons, before any customer sees it | The half-day load test on the five largest real documents, before stage 1 | Noor |
| F2 | The kill switch froze the UI but a background sync kept posting comments after the kill; "off" was not off | The staging kill rehearsal shows writes in the sync queue after the off state | The kill rehearsal script explicitly inspects the sync queue; fix before stage 1 | Tom |
| F3 | Support faced comment questions with no scripts; first-response time tripled during the small-workspace stage | The design-partner stage's question log shows topics the draft macros do not cover | Macro drill against the design-partner question log before stage 4 | Ivy |
| F4 | A gate failed and nobody could tell whether it was the feature or the metric's own noise; the rollout stalled for a week while opinions argued | The gate definition has no measurement window or noise margin written down | Write each gate's window and margin into the rollout doc at stage 1, not when it fails | Rhea |
| F5 | Two devices in the old-WebView cohort could not open threads at all; discovered via a support ticket, not a test | Device-farm matrix omits the two oldest devices entirely | Add the two devices to slice 3's browser test matrix before stage 3 | Noor |
| F6 | "The team lost faith in the rollout process" | [none observable] | [none] | [none] |

## Standing questions
- Does the vendor of our analytics beacons keep sub-minute latency
  under the rollout's event volume? -> assumption recorded, tested in
  stage 1 (R-PLAN-06)

## Output routing
F1, F2, F5: risk register rows R1, R2, R3, experiments already priced.
F3: routed to slice 1's support-enablement work, not the register
(because it is a task, not an unknown).
F4: routed to the rollout document as a required gate-format rule.
F6: deleted by the facilitator, out loud: it names no observable
failure and no warning sign, so it cannot be owned or prevented.

## Postmortem echo (filled 2025-10-24)
F2 happened, and the rehearsal caught it exactly as designed, one week
before stage 1; the sync-queue fix cost a day. F3's early warning
worked: two uncovered topics surfaced at the design-partner stage and
were drilled before stage 4. F1 never fired; the load test passed on
the first run, which is what passing looks like. The next pre-mortem
should ask for warning signs with numbers attached, because F4's sign
("the gate definition has no margin") was hard to state without them.
```

### 10.4 Anti-template: what over-filling looks like

<a id="tpl-08-anti"></a>

The same exercise, run past the point of usefulness:

```text
# Pre-mortem (comprehensive edition): comments rollout
## Framing: [a four-page meditation on failure culture, ending in a
## quote from a management book]
## Failure rows: 23 rows, including "we might be late", "morale could
## suffer", "the industry could shift", and "unknown unknowns"
## [no if-clause, no warning sign, no prevention, no owner; the rows
## are anxieties, not failures]
## Warning signs column: "we would notice" [notice what, where, when?]
## Prevention column: "be careful" / "communicate well" [costs nothing,
## does nothing]
## Output routing: [absent; the 23 rows die in the document]
## Duration: 3 hours [pessimism, like optimism, decays with time; the
## useful rows arrive in the first hour and the rest are repetition]
```

The failures, named: failure rows without an if-clause cannot route anywhere, so 23 rows produce zero register entries and the hour produced nothing but the feeling of diligence; warning signs that are not observable and dated ("we would notice") prevent nothing, because the whole point is to know the first moment to look; preventions that cost nothing ("be careful") are the register's "monitor closely" wearing a costume; the absent routing step is where most pre-mortems die quietly, because writing rows feels like progress and routing rows is the actual work; and three hours of pessimism produce the same rows as one hour plus repetition, with worse mood. A pre-mortem that ends with fewer than five routed rows was either a very safe plan or a very quiet hour; both findings are worth writing down.

### 10.5 Verification

<a id="tpl-08-verify"></a>

A reviewer checks a pre-mortem in two minutes:

- [ ] The exercise ran before execution, not during or after; the date precedes stage 1 (R-PLAN-48's spirit: the risky parts surface first).
- [ ] Every failure row is a story with an if-clause, not a noun or a mood.
- [ ] Every row has an observable, dated earliest warning sign; "we would notice" fails.
- [ ] Every row has an owner or was deleted out loud by the facilitator; silent rows fail (R-PLAN-45).
- [ ] The routing step exists and names where each row went: register, plan amendment, or constraint (R-PLAN-52).
- [ ] The postmortem echo is filled at review time, and the next pre-mortem's question list reflects it.

### 10.6 Filling notes

<a id="tpl-08-notes"></a>

Run the framing exactly as written and hold the room to independent writing first; the exercise's value collapses if the loudest engineer's failure becomes the room's list, which is anchoring doing to risk identification what it does to estimates (LAW-P-05 in a different costume). Push every row one step from the story to the warning sign, because the story is only useful through its earliest observable moment; a row stuck at the story stage is not ready to route. Keep the hour to sixty minutes and the rows to ten or fewer; the discipline is not completeness but routing, and a short list that all lands in the register beats a long list that lands nowhere. Facilitators delete rows out loud, by name, with the reason: an exercise that cannot delete its own theater has no authority to require anyone else's rigor.

## 11. TPL-09 - Migration plan

<a id="tpl-09"></a>

### 11.1 When to use

<a id="tpl-09-when"></a>

The migration plan carries any change where data, storage, or traffic moves shape and downtime is not an option: schema migrations, storage moves, infrastructure cutover, and deprecations that move consumers (Case 14 is a migration of consumers wearing a removal costume). It is the template that most needs gates, because migrations concentrate the plan's one-way steps: once readers or writers flip, going back is a project. The template's structure is expand, backfill, cut over, contract, with each phase carrying its own verification, gate criteria, and rehearsed rollback (WF-P-04 in `../workflows/planning-workflows.md` is the procedure this form fills).

Use the blank form's census section even when the migration feels small; the consumers census is where migrations keep their surprises, from the analytics function nobody remembered to the partner still reading a field the docs stopped promising in 2023 (LAW-P-04: observed behavior is contract, and only the census finds what is observed).

### 11.2 Blank form

<a id="tpl-09-blank"></a>

```text
# Migration plan: [What moves from what to what]
Decision record: [ADR link]      Owner: [person]
Outcome signal: [metric] baseline [X], target [Y]
Freeze calendar: [dates when no phase may run]

## Census (required: done before phases are designed)
Consumers of the current shape:
- [Reader/writer/integration] - what it reads or writes - how it will
  be verified during migration - [owner]
- [...]
Data profile: [row/file counts, sizes, hot/cold split, write rate]
Existing partial work: [what has already been tried or built (R-PLAN-15)]

## Strategy
[Expand-and-contract, dual-write, shadow-read, or other; in two
sentences, with the one-way steps named.]

## Phases (each phase: scope, verification, gate, rollback)
| Phase | Scope | Verification | Gate to next phase | Rollback |
| --- | --- | --- | --- | --- |
| 1 Expand | [what is added, nothing changed] | [rerunnable check] | [numeric criterion, observed for N days] | [how to undo] |
| 2 Backfill | [historical data moves] | [reconciliation report] | [criterion] | [how to undo] |
| 3 Cutover | [reads or writers flip, behind a flag] | [comparison probes] | [criterion] | [rehearsed, timed] |
| 4 Contract | [old shape stops being written/kept] | [audit trigger] | [criterion, observed for N days] | [usually: none needed, this is cleanup] |

## Gates on the one-way steps (required)
- [Step] opens only when: [criteria, numeric, observed for N days]
- Rollback rehearsal: [date it was rehearsed, how long it took]

## Cleanup criteria (required; separate decision)
- [What must be observed, for how long, before the old shape is deleted]
- [Who decides, and where that decision is recorded]

## Review dates
- Per-phase gate reviews: [dates]
- Final review: [date], owner [name]
```

### 11.3 Filled example

<a id="tpl-09-ex1"></a>

Fixlane (the support-ticket product from Case 09) moves 2.1 million ticket attachments, 340 GB, from local disk on the app server to object storage, because the incoming Kubernetes migration makes local disk a single point of loss. The plan runs while the status state-machine work (Case 09) is in flight, which shapes the freeze calendar.

```text
# Migration plan: Ticket attachments from local disk to object storage
Decision record: ADR-037   Owner: Theo
Outcome signal: attachment serve p95, baseline 210 ms (local disk),
target under 300 ms (object storage plus CDN cache); zero lost or
unfetchable attachments during and after migration.
Freeze calendar: 2025-12-23 to 2026-01-06 (holiday support quiet-down).

## Census
Consumers of the current shape:
- Attachment download URLs served by the app from local disk - read
  path - verified by byte-comparison probes - owner Theo
- The nightly compliance export reads files directly from disk - read
  path - verified by row-count and checksum diff - owner Dana
- The email pipeline embeds attachments by disk path - read path -
  verified by the staging email fixture run - owner Theo
- Uploads write to local disk then a background thumbnailer reads them
  - write path - verified by thumbnail presence checks - owner Priya
- A 2021 bulk-import script reads from disk if run manually (observed
  in the runbook, never in cron) - read path - flagged, will be
  redirected, noted for the runbook - owner Priya
Data profile: 2.1M files, 340 GB, median 180 KB, 12,000 new files per
day (14 GB), write rate peaks at 40 files/second.
Existing partial work: a 2023 spike wrote a copy-to-storage rake task;
retrieved from the branch graveyard, will be resurrected and finished
(R-PLAN-15), not rebuilt.

## Strategy
Write-both, backfill, flip reads, stop writing local. One-way steps:
the read flip and the stop-write; both gated.

## Phases
| Phase | Scope | Verification | Gate to next phase | Rollback |
| --- | --- | --- | --- | --- |
| 1 Expand | Write-both on upload: object storage write added inside the upload flow, local disk kept as source of truth; fetch-on-miss stub for files already moved | Upload integration test asserts both copies; checksum comparison on 1,000 staged uploads; probe reads served from storage pass | Checksum probe at 100 percent for 3 consecutive days on staging and 2 on production | Delete the storage writes; local disk untouched |
| 2 Backfill | Resurrected copy task moves the existing 2.1M files in oldest-first batches of 50K, checksum-verified, resumable | Per-batch checksum report; byte-comparison probe on a random 500 files per batch | 100 percent of files checksummed and present, report clean for 48 hours | Trivial: files are copies; local disk never modified |
| 3 Cutover reads | Behind a flag: app download URLs, email pipeline, compliance export flip to storage-backed reads; CDN caching enabled | Byte-comparison probes from production traffic for one week per consumer, each within p95 budget; compliance export row and checksum diff clean | All three consumers' probes clean for 7 days; export diff zero for 5 consecutive nights | Flag off, reads return to disk; rehearsed 2025-11-28, took 4 minutes |
| 4 Contract | Local writes stop (storage is source of truth); local disk becomes a 14-day stale cache; thumbnailer reads storage | Write-audit hook on the disk path reports zero new files for 14 days | 14 clean days observed | Not needed: this is the point of no return, which is why it is last and gated |

## Gates on the one-way steps
- Read cutover (phase 3) opens only when: probes clean for 7 days,
  export diff zero for 5 nights, rollback rehearsal under 15 minutes,
  and the holiday freeze is not within the 14 days after.
- Stop-write (phase 4) opens only when: read cutover has run 21 days
  with zero probe mismatches and the write-audit hook shows every
  upload path writing to storage.
- Rollback rehearsal for phase 3: rehearsed 2025-11-28 on staging,
  4 minutes end to end, runbook updated in the same PR.

## Cleanup criteria
- Local disk directory deleted only after: zero reads from disk for 30
  days (access-atime monitoring), zero writes for 14 days (the phase-4
  hook), and the compliance export reading from storage for one full
  monthly cycle. Decision recorded as ADR-043 by Theo, linked here.
- The 2021 import script's disk path is replaced in the runbook and the
  script is retired; it never runs against storage directly.

## Review dates
- Phase gates: 2025-11-21 (expand), 2025-12-12 (backfill), 2026-01-19
  (cutover, post-freeze), 2026-02-16 (contract)
- Final review: 2026-03-06, owner Theo. Replan triggers: any probe
  mismatch above zero after phase 3, serve p95 above 300 ms for a day,
  or the backfill checksum report showing a single unmatched file.
```

### 11.4 Anti-template: what over-filling looks like

<a id="tpl-09-anti"></a>

The same migration, planned past the point of usefulness:

```text
# Migration plan (comprehensive edition): attachments modernization
initiative
## Census: "the migration affects attachments" [the census exists to
## find the email pipeline, the compliance export, and the 2021 script;
## a census that names no consumers found nothing]
## Strategy: [3 pages on cloud maturity models, one sentence on the
## actual strategy]
## Phases: "Migrate" [one phase; the expand/backfill/cutover/contract
## structure and its gates are absent; the one-way step is unmarked and
## therefore unrehearsed]
## Gates: "team sign-off" [a feeling, not a criterion; no duration, no
## numeric observation]
## Rollback: "restore from backups" [not rehearsed; restore time
## unknown; the backup does not cover files written since the last
## backup window]
## Cleanup: "delete old files when done" [bundled into the migration,
## which multiplies the blast radius of both]
## Review dates: [absent]
```

The failures, named: a census that names no consumers is the reason migrations surprise teams in week three, not week zero; a single "migrate" phase hides the one-way step inside it, which means nobody rehearsed the rollback because nobody marked the step as one-way (R-PLAN-49); "team sign-off" as a gate cannot fail visibly, and a gate that cannot fail is a formality; "restore from backups" without a rehearsal is a hope with a noun attached, and the un-rehearsed restore is where the unstated backup window becomes a data-loss window; and bundling cleanup into the migration couples deletion risk to move risk, which is why the template makes cleanup a separate decision with its own evidence (the 30-14-day observations above). The phase table's four columns are the plan; everything else is context.

### 11.5 Verification

<a id="tpl-09-verify"></a>

A reviewer checks a migration plan in four minutes:

- [ ] The census names every consumer with an owner and a verification method; a census with no surprises found nothing (R-PLAN-12, R-PLAN-16).
- [ ] Each phase carries rerunnable verification, a numeric gate observed for a stated duration, and a rollback (R-PLAN-42, R-PLAN-43, R-PLAN-49).
- [ ] The one-way steps are marked, gated, and their rollback rehearsed with a date and duration.
- [ ] The freeze calendar is real and phases are sequenced around it.
- [ ] Cleanup is a separate decision with observed criteria, not a bundled step (R-PLAN-03's scope discipline applied to deletion).
- [ ] Review dates exist per phase and at the end, with named replan triggers (R-PLAN-51, R-PLAN-57).

### 11.6 Filling notes

<a id="tpl-09-notes"></a>

Design the phases before the census is finished and you will design them twice; the census is what tells you whether the write path is one flow or eleven, which is the difference between write-both and a campaign. Set gate criteria as numbers observed for durations ("probes clean for 7 days"), never as sign-offs, because a sign-off cannot be observed from the artifact and a gate that cannot be verified is a meeting (R-PLAN-41). Rehearse the rollback of the first one-way step before the phase that needs it, and write the rehearsal's date and duration into the plan; a rollback whose cost is unknown is not a rollback, it is a second migration with worse lighting. Finally, keep cleanup out of the plan's success criteria entirely: the migration succeeds when the new shape serves everything, and the old shape's deletion is a different decision with different evidence, which is the same discipline Case 03's plan applied to its JSON column.
## 12. How the templates fit together

<a id="how-templates-fit"></a>

The templates overlap by design, and the overlaps are where the discipline pays twice for one filling. The map below shows which artifact feeds which; arrows are data flow, not hierarchy.

```text
                request
                   |
          (problem statement, four parts)
                   |
        +----------+-----------+
        |                      |
   TPL-04 RFC              TPL-03 one-page plan
   (contested,             (fits in slices,
    needs input)            no one-way steps)
        |                      |
        v                      v
   TPL-01/02 ADR  <----  TPL-07 decision matrix
   (the decision,        (close calls only;
    recorded)             feeds the ADR)
        |                      |
        v                      v
   TPL-05 slice specs <---- TPL-09 migration plan
   (one per slice,          (gated phases for
    filled lazily)           one-way steps)
        |                      ^
        v                      |
   TPL-08 pre-mortem ----> TPL-06 risk register
   (turns fears into       (tracks rows through
    owned rows)             delivery)
```

Three flows deserve explanation. First, an RFC closes into an ADR: the discussion log stays in the RFC, the decision and its consequences live in the ADR, and each links to the other, so six months later nobody has to reconstruct which arguments were heard (R-PLAN-56's principle applied forward). Second, the pre-mortem is the risk register's supplier, not its competitor: fears become rows only when they gain an if-clause, a warning sign, and an owner, and rows that cannot gain those were deleted in the routing step. Third, the decision matrix and the ADR are a worksheet and a record; a matrix without its ADR is a number nobody owns, and an ADR for a close call without its matrix is a decision whose runner-up's case is asserted rather than shown (R-PLAN-58).

Section-level overlap is resolved by referencing, not copying. A one-page plan whose decision needs an ADR writes "Decision record: ADR-020" in its decision section and does not restate the record. A migration plan's phases reference slice specifications rather than inlining them. A risk register's rows reference the pre-mortem rows that spawned them (F2 -> R2). The convention keeps each artifact one artifact, and it is what keeps the one-page plan on one page.

| Template | Consumes | Produces | Governing rules |
| --- | --- | --- | --- |
| TPL-01 ADR (Nygard) | The decision, the options, the evidence | A linked, dated record | R-PLAN-53 to R-PLAN-60 |
| TPL-02 ADR (MADR) | Drivers, options, validation plan | Same, structured | R-PLAN-53 to R-PLAN-60 |
| TPL-03 One-page plan | The request, the inspection, the outcome signal | Slices, verification, review date | R-PLAN-01 to R-PLAN-08, R-PLAN-27 to R-PLAN-44 |
| TPL-04 RFC | A contested proposal | Discussion with owners, then an ADR | R-PLAN-45, R-PLAN-47 (applied to discussion) |
| TPL-05 Slice specification | One slice's scope from a plan | Rerunnable verification, done criteria | R-PLAN-27 to R-PLAN-44, R-PLAN-50 |
| TPL-06 Risk register | If-then risks from the plan and pre-mortem | Owned experiments, visible status | R-PLAN-45 to R-PLAN-48, R-PLAN-52 |
| TPL-07 Decision matrix | Close-call options, weighted criteria | A scored comparison plus override | R-PLAN-17 to R-PLAN-19, R-PLAN-54, R-PLAN-58 |
| TPL-08 Pre-mortem | One hour of licensed pessimism | Register rows with warning signs | R-PLAN-45, R-PLAN-46, R-PLAN-48 |
| TPL-09 Migration plan | Census, strategy, freeze calendar | Gated phases, rehearsed rollbacks | R-PLAN-33, R-PLAN-42, R-PLAN-49, R-PLAN-51 |

## 13. Adopting and maintaining this library

<a id="adopting-the-library"></a>

Adopt the library incrementally, starting with the two templates your situation already needs. Most teams start with TPL-03 (the one-page plan) because every team plans features, and TPL-01 or TPL-02 for decisions, chosen by taste: narrative teams take Nygard, structured teams take MADR. Add TPL-09 the first time a migration has a one-way step, TPL-05 the first time a slice's verification fails to be rerunnable, and TPL-06 plus TPL-08 the first time a plan's risks exceed what a table inline can hold. Teams that adopt everything at once tend to fill templates instead of planning, which is the failure this library exists to prevent.

Local adaptation follows the catalog's rules for adaptation: rename freely, merge freely, and record what you dropped. Three things survive every adaptation because the rules make them non-negotiable: at least two options in every decision record (R-PLAN-54), named owners on risks (R-PLAN-45), and a verification method per slice before the slice starts (R-PLAN-37). If your local form loses one of those, you have not adapted the library; you have removed a law's enforcement, and the law will keep operating unwatched.

Maintenance is small and scheduled. Once a quarter, review the filled examples against the cases in `../examples/planning-case-library.md`: when a case's decision record format drifts from TPL-01, one of them is wrong, and the fix goes through this library's change control rather than a quiet edit. When a template's verification checklist catches the same failure three times in a team, promote that check into the blank form itself, because a check that always fires belongs in the form, not the review. And when a template stops being filled because it is too long for the decisions it serves, split it or shrink it; a template nobody fills protects nothing.

## 14. Reviewer quick answers

<a id="reviewer-quick-answers"></a>

Short answers to the questions reviewers actually ask, with the template section that governs each.

| Question | Answer | Governs |
| --- | --- | --- |
| "The ADR has one option and it is obviously right" | Obviously-right decisions still get a second option; the point is not doubt, it is keeping the reasoning alive past the meeting. One option is a memo (TPL-01, section 3.2). | R-PLAN-54 |
| "The plan fits but the risk table is long" | The register lives separately (TPL-06); the plan keeps the three material rows. A long inline table means the plan is two artifacts. | R-PLAN-52 |
| "Can the slice verification be a manual click-through?" | Once, with a written script and a named observer, only when automation genuinely cannot reach the surface (the accessibility case's human sessions are the model). Otherwise rerunnable or it did not verify (TPL-05, section 7.2). | R-PLAN-39, R-PLAN-41 |
| "The matrix scored highest but we chose the other one" | Fine; that is what the override paragraph is for. Write the deciding reason and the conditions for re-running the matrix with fresh evidence (TPL-07, section 9.2). | R-PLAN-58, R-PLAN-59 |
| "The RFC has been open for two months" | Declined by default at its deadline; re-open with a new deadline if the question still matters. An RFC without a deadline is not open, it is lost (TPL-04, section 6.2). | R-PLAN-47 |
| "The migration gate was 'team feels confident'" | Not a gate. Gates are numbers observed for durations, written before the phase runs (TPL-09, section 11.2). | R-PLAN-49 |
| "The pre-mortem found nothing" | Record that finding; a plan whose hour produced no rows is either very safe or very quiet, and both are information. Do not run a longer hour next time; run a sharper framing (TPL-08, section 10.2). | R-PLAN-06 |
| "The review date passed without a review" | That is a finding about the decision, not just the calendar: a reversible decision nobody re-examined is either uncontroversial (say so) or neglected (reopen it). Either way, write the sentence. | R-PLAN-57 |
| "We adapted the template and dropped a section" | Record the drop and its reason in the artifact, the same discipline as a workflow deviation. Dropping a required section needs a waiver, not a habit. | Section 1 of this volume |
| "The filled example does not match our stack" | Examples teach register, not stack: the checkable specificity (numbers, owners, commands) transfers, the technologies do not. Rewrite the example in your stack once; keep the shape. | Section 1 of this volume |

## 15. Blank form index and required-sections map

<a id="blank-form-index"></a>

The blank forms, in one place, with the sections that may not be silently dropped. A dropped required section needs a recorded waiver; every other section is adaptable.

| Template | Blank form | Required sections | What the requirement enforces |
| --- | --- | --- | --- |
| TPL-01 ADR (Nygard) | Section 3.2 | Context; Options (two minimum); Decision; Consequences; Review date on reversible decisions | R-PLAN-54, R-PLAN-57, R-PLAN-58 |
| TPL-02 ADR (MADR) | Section 4.2 | Decision drivers; Considered options (two minimum); Decision outcome with negative consequences; Validation | R-PLAN-54, R-PLAN-57 |
| TPL-03 One-page plan | Section 5.2 | Four-part problem statement; outcome signal with baseline; non-goals with reasons; two options with trade-offs; per-slice verification; review date | R-PLAN-02, R-PLAN-03, R-PLAN-05, R-PLAN-17, R-PLAN-29, R-PLAN-37, R-PLAN-40 |
| TPL-04 RFC | Section 6.2 | Summary naming the mechanism; alternatives including status quo; drawbacks; owned open questions; decision deadline | R-PLAN-45, R-PLAN-47, R-PLAN-58 |
| TPL-05 Slice specification | Section 7.2 | Observable outcome; rerunnable verification with environment and evidence; done criteria; failure rule ending in fix, shrink, or stop; ranged estimate | R-PLAN-29, R-PLAN-34, R-PLAN-36, R-PLAN-37, R-PLAN-41, R-PLAN-43, R-PLAN-50 |
| TPL-06 Risk register | Section 8.2 | If-then risk statements; person owners; cheapest experiments; status with weekly updates; replan triggers | R-PLAN-45, R-PLAN-46, R-PLAN-47, R-PLAN-52 |
| TPL-07 Decision matrix | Section 9.2 | Weights set before scoring; defined scale; evidence notes per score; override paragraph | R-PLAN-17 to R-PLAN-19, R-PLAN-54, R-PLAN-58 |
| TPL-08 Pre-mortem | Section 10.2 | Framing read aloud; rows with observable warning signs; output routing done in the hour | R-PLAN-45, R-PLAN-46, R-PLAN-48 |
| TPL-09 Migration plan | Section 11.2 | Consumer census with owners; per-phase verification, gate, and rollback; rehearsed rollback on one-way steps; separate cleanup criteria; review dates | R-PLAN-12, R-PLAN-16, R-PLAN-42, R-PLAN-49, R-PLAN-51 |

A closing note on how the library is meant to be used. The blank forms are the scaffolding; the filled examples are the register of honesty to aim for; the anti-templates are the failure modes to recognize in your own drafts; and the verification checklists are how a reviewer says "done" in minutes rather than meetings. A team that fills the forms, studies one filled example per use, and runs the checklists will produce artifacts that survive being questioned, which is the only standard a planning artifact ultimately has.

## 16. TPL-10 - Pre-mortem, written async variant

<a id="tpl-10"></a>

TPL-10 and TPL-11, added after the closing sections of this volume were
written, supplement the nine core templates; sections 2, 12, and 15 predate
them, and section 18 carries the complete, current map.

TPL-08 assumes a room: one hour, everyone present, pessimism licensed out
loud. Distributed teams, no-meeting cultures, and plans whose contributors sit
in three time zones cannot always buy that hour, and a pre-mortem postponed
until everyone can attend is a pre-mortem that runs after the work it was
meant to protect. TPL-10 is the same exercise converted to writing: the
framing and the failure rows are produced asynchronously in a shared document
over a fixed window, the facilitator's job moves from timekeeping to pruning,
and the output standard is unchanged - every surviving row lands somewhere
with an owner, or the exercise was theater with a comment thread.

The variant supplements TPL-08 and does not replace it. When the team can
meet, meet: live routing is faster, deletion is kinder in person, and the echo
discussion survives better out loud. Use the written form when the hour cannot
be booked before the first phase starts, when the team's written culture is
stronger than its meeting culture, or when the exercise must span contributors
who will never overlap in a calendar. The filled example below runs against
the migration plan in section 11.3, because a migration with a freeze calendar
is exactly the case where waiting for a meeting costs a phase.

### 16.1 When to use

<a id="tpl-10-when"></a>

Run the async variant before execution starts, under the same trigger
conditions as TPL-08: material unknowns, one-way steps, integrations,
rollouts, migrations. The variant's own triggers are the scheduling ones: the
first phase gate is inside two weeks and no hour fits before it; the people
who will do the work cannot attend one session (night-shift operators, vendor
engineers, a contributor on leave); or the team has just run a live pre-mortem
that produced more rows than the hour could route, and the excess needs a
second pass with time to think.

What the written form buys and what it costs. It buys independent writing by
default: no one hears the loudest engineer's failure before writing their own,
so the anchoring problem TPL-08's filling notes warn about (LAW-P-05 in its
risk-identification costume) is structurally prevented rather than moderated.
It buys an audit trail: the document's history shows which rows existed before
the replies started. It costs speed (a window spans a day or two rather than
an hour), and it costs the reply dynamic - warnings that would surface in a
room's cross-talk surface only if the framing asks for them, which is why the
framing paragraph below is stricter than TPL-08's.

### 16.2 Blank form

<a id="tpl-10-blank"></a>

```text
# Pre-mortem, written async: [Plan name]
Window: opens [YYYY-MM-DD HH:MM tz] - closes [YYYY-MM-DD HH:MM tz]
Facilitator: [name; prunes and routes, does not collect]
Contributors: [everyone who will do the work, plus one outsider]
Document: [where the form lives; comments may question a row, never
answer it - answers are edits to the row]

## Framing (pasted at the top of the document by the facilitator)
It is [N months] from now. The work failed badly enough that we are
writing a post-mortem. Write, independently and before reading anyone
else's rows, the two or three sentences of that post-mortem's summary:
what failed, and the first moment we could have known. Then add your
rows. Every row needs an observable warning sign; a row you cannot give
a warning sign is a fear, and the framing is not asking for fears.

## Failure rows (each contributor adds rows directly; no reply threads)
| # | What failed (story, 1-2 sentences) | Author | Earliest observable warning sign | Cheapest prevention or experiment | Owner |
| --- | --- | --- | --- | --- | --- |
| F1 | [story] | [who] | [the sign, observable and dated] | [the check that catches it early] | [person] |
| F2 | ... | ... | ... | ... | ... |

## Standing questions the exercise surfaced
- [An assumption nobody could confirm inside the window]
  -> recorded on the plan's assumption list with an owner (R-PLAN-06)

## Facilitator's pass (after the window closes, before routing)
- Duplicates merged: [F-a + F-b -> F-n, with both authors' stories kept
  if they differ; the stories are the data]
- Rows without an observable warning sign: [deleted, author named and
  reason stated in the document; silent deletion is how async exercises
  rot]
- Rows that are tasks, not unknowns: [marked; they route to the plan,
  not the register]

## Output routing (required; posted in the document, owners tagged)
- [Row] -> risk register (TPL-06) row [R-n]
- [Row] -> plan or migration amendment: [section or phase]
- [Row] -> constraint or calendar: [which]
- Rows routed nowhere: [count, named]; the facilitator says so in the
  document, not in a side channel

## Outcome echo (filled at the plan's review date)
Which rows happened, which warning signs fired or were missed, and what
the next written pre-mortem should change about its window or framing:
[one paragraph]
```

### 16.3 Filled example

<a id="tpl-10-ex1"></a>

The written async pre-mortem for the Fixlane attachments migration (section
11.3), run before the first phase gate. The migration's contributors span two
sites and a vendor, and the first gate was eleven days out, so the hour TPL-08
needs did not exist. The window ran 48 hours; six rows came out of it, one was
deleted, and the routing step changed the migration plan twice.

```text
# Pre-mortem, written async: Attachments to object storage
Window: opens 2025-11-10 09:00 - closes 2025-11-12 09:00 (48 hours)
Facilitator: Theo
Contributors: Theo, Dana, Priya, plus Nadia from the partner
integrations desk (outsider)
Document: plan folder, pre-mortem-attachments.md; comments on rows
allowed, answers are row edits

## Framing
It is March 2026. The attachments migration failed badly enough that we
are writing a post-mortem. Write the summary independently, before
reading anyone else's rows: what failed, and the first moment we could
have known. Every row needs an observable warning sign.

## Failure rows
| # | What failed | Author | Earliest observable warning sign | Cheapest prevention or experiment | Owner |
| --- | --- | --- | --- | --- | --- |
| F1 | Partner portals that deep-link our attachment URLs broke silently at read cutover; three partners shipped broken embeds for a day before anyone connected it to the migration | Priya | Referrer telemetry during the expand phase shows attachment URLs requested from non-app origins | During expand, sample referrers on attachment GETs for one week; if non-app origins exist, the cutover ships a redirect from the old URL shape | Theo |
| F2 | The CDN cached a miss for an attachment whose backfill batch had not landed; users saw broken images until the negative TTL expired, and support logged them as lost attachments | Theo | In rehearsal, a read arrives for a file whose checksum row is not yet present | Set the negative-response TTL to 60 seconds and add the not-yet-migrated read to the phase 2 rehearsal script | Priya |
| F3 | The January compliance export ran on the 3rd, mid-backfill, read half-moved state, and failed its checksum; the audit report had to be regenerated by hand | Dana | The export calendar and the backfill window overlap in the plan as written | Dry-run the export against storage during backfill week 2 and compare row-for-row with the disk run | Dana |
| F4 | The rollback was rehearsed on staging only; production adds the CDN bypass and DNS behavior the rehearsal never exercised, and flag-off during a partner-visible incident took 40 minutes instead of 4 | Nadia | The rehearsal checklist has no production-path line items | The 2025-11-28 rehearsal adds the CDN-bypass step and is timed end to end | Theo |
| F5 | The 2021 bulk-import script was run by hand mid-backfill; it reads disk and writes its own copies, producing duplicates the reconciliation report then flags | Priya | The storage write-audit hook shows writes from a non-upload principal | Disable the script for the migration window, add the runbook line, re-enable only after phase 4; one-line experiment: search cron and shell history for invocations | Priya |
| F6 | "The team stops trusting the checksum report" | Dana | [none given] | [none given] | [none] |

## Standing questions
- Does the CDN honor a 60-second negative TTL under the partner profile,
  or does its edge cache pin misses longer? -> assumption recorded on
  the plan, tested by the phase 1 probes (R-PLAN-06)

## Facilitator's pass
No duplicates found; the six stories are distinct. F6 deleted: no
observable warning sign, so it cannot be owned or prevented - deleted
with the author named, per the framing. F1 and F4 are amendments, not
register rows: they change the migration plan's scope and gate rather
than track an unknown.

## Output routing
F1 -> migration plan amendment: redirect layer added to phase 3 scope
(cutover), verification added to the phase table.
F4 -> migration plan amendment: the phase 3 gate's rollback-rehearsal
criterion now names the production path explicitly.
F2 -> risk register row R7, experiment priced at half a day.
F3 -> plan constraint amendment: export dry-run added to phase 2
verification (a task, not an unknown).
F5 -> risk register row R8, experiment priced at one line of history
search.
F6 -> routed nowhere; count 1, named here.
Rows routed: 5 of 6. 

## Outcome echo (filled 2026-03-06, final review)
F1's redirect shipped with phase 3; referrer sampling found two partner
portals, both migrated before cutover. F2's probe fired twice in
rehearsal exactly as designed; the negative TTL held in production. F3's
dry-run caught one checksum mismatch - a file modified during its copy -
which re-copied cleanly, and the final report stayed clean. F4's
rehearsal ran 4 minutes end to end with the bypass included. F5's hook
saw zero non-upload writes. The next written pre-mortem should run a 48-
hour window again but close it at night: the useful rows arrived in the
first evening, and the second day produced replies instead of rows.
```

### 16.4 Anti-template: what over-filling looks like

<a id="tpl-10-anti"></a>

The same exercise, run async past the point of usefulness:

```text
# Pre-mortem (async edition): attachments migration
Window: opened 6 weeks before the work; closes [never; the document has
40 comments and no close date]
Framing: [pasted as a link to a 12-minute explainer video; nobody
watches it; the first row's shape becomes the template for all others]
Failure rows: 19 rows, 8 of them reply descendants of the first row
("same but for the email pipeline", "same but for exports") [replies
are not rows; nothing was ever merged]
Warning signs: "someone would notice" / "we would see it in support"
[async makes vagueness cheaper: nobody is in the room to push back]
Routing: [absent; the facilitator posted a paragraph summarizing the
thread and called it the outcome; no row has an owner or destination]
Echo: [the document is archived unopened; the next pre-mortem starts
from a blank page and produces the same 19 rows again]
```

The failures, named: a window without a close date is not an exercise, it is a
forum; the facilitator's pass is the async substitute for the room's pruning,
and skipping it leaves 19 rows where five would route; reply descendants are
the async form of anchoring - the first row became the shape of the exercise,
which is exactly what independent writing was meant to prevent; vague warning
signs survive async precisely because nobody is present to ask "notice what,
where, when", so the form's framing must demand observability harder than
TPL-08's does; and the missing routing step converts the only part that
matters into a summary nobody acts on. The async variant's one non-negotiable
is the same as the live one's: rows land somewhere owned, or the window
produced nothing.

### 16.5 Verification

<a id="tpl-10-verify"></a>

A reviewer checks a written async pre-mortem in three minutes:

- [ ] The window has an open and a close date, and the facilitator's pass
  happened inside it; an open document is not an exercise.
- [ ] The document's history shows rows written before replies accumulated;
  independent writing actually happened.
- [ ] Every surviving row has an observable, dated warning sign; "someone
  would notice" fails (R-PLAN-48's spirit at row level).
- [ ] Every surviving row has a person as owner; rows without one were deleted
  by name in the document, not silently (R-PLAN-45).
- [ ] The routing step exists inside the document and names each row's
  destination: register row, plan amendment, or constraint (R-PLAN-52).
- [ ] Rows routed nowhere are counted and named by the facilitator, not dropped quietly.
- [ ] The exercise closed before the first phase gate it was meant to protect
  (R-PLAN-49's spirit: the one-way steps get their pessimism first).
- [ ] The outcome echo is filled at the plan's review date and states what the
  next exercise changes about its window or framing.

## 17. TPL-11 - Migration plan, consumer-cutover variant

<a id="tpl-11"></a>

TPL-09 moves things we own: rows, files, traffic between systems under our
control. A consumer migration moves other people's code: partners, internal
teams, scheduled jobs, and apps that read an interface this team wants to
reshape or retire. The phase physics are the same - expand, migrate, cut over,
contract - but the gates change character, because you cannot checksum a
partner's integration and the migration's speed is set by other teams' release
calendars, not by a batch size. TPL-11 applies TPL-09's phase discipline to
that case; Case 14 in `../examples/planning-case-library.md` is this
template's worked case, and section 11.1 already noted that a consumer
migration is a migration wearing a removal costume.

The blank form below reuses TPL-09's phase table shape and adds the three
sections a consumer migration cannot live without: the consumer census (people
and code, not row counts), the lever ladder (what actually moves a consumer,
in increasing force), and the communication calendar (because consumers
experience the comms, not the plan).

### 17.1 When to use

<a id="tpl-11-when"></a>

Use the consumer-cutover variant whenever the movable thing is someone else's
code: API version sunsets, payload or format changes, auth scheme swaps, SDK
major versions, feed changes, and the retirement of any endpoint a census
shows is still read. Use TPL-09 when the thing moving is data this team owns;
the two combine when a data migration forces a format change on its readers,
in which case the data phases run TPL-09 and the reader migration runs TPL-11,
linked at the census.

Three signals that a consumer migration is being planned as if it were a data
migration, and will stall in month two: a census that counts requests instead
of consumers; a migration phase with no lever named for any consumer; a
cutover date with no per-consumer evidence under it. The template's sections
exist to make those three failures structurally difficult.

### 17.2 Blank form

<a id="tpl-11-blank"></a>

```text
# Consumer migration plan: [What moves from what to what]
Decision record: [ADR link]      Owner: [person]
Outcome signal: [metric] baseline [X], target [Y]; zero unannounced
breakage during the migration.
Freeze calendar: [dates when no cohort may cut over: partner close,
customer peak season, release blackouts]

## Consumer census (required: every consumer, not every request)
| # | Consumer | Kind | Traffic | Owner/contact | Migration lever | Verified how |
| --- | --- | --- | --- | --- | --- | --- |
| C1 | [name] | [partner/internal/job/app] | [calls/day] | [a person, not a team] | [which lever, from the ladder below] | [probe, telemetry, contract test] |
| C2 | ... | ... | ... | ... | ... | ... |

Migration levers, in increasing force (each consumer's lever is named
in the census; applying levers out of order wastes the strong ones):
- Documentation and sunset notice (works for maintainers who read)
- Deprecation headers carrying the consumer's own deadline (works for
  the observant)
- Direct contact with a date, acknowledged in writing (works for known
  owners)
- Dual-routing with a per-consumer default flip (works for the
  unreachable)
- Hard cutoff, announced twice in writing (last resort; name who
  approved it, and never for a consumer the census cannot reach)

## Cohorts (required: cut over in groups, never all at once)
| Cohort | Consumers | Cut-over window | Gate to cut | Rollback |
| --- | --- | --- | --- | --- |
| 1 Internal | [names] | [date] | [numeric, per consumer] | [flag flip, rehearsed] |
| 2 Friendly partners | [names] | [date] | [criterion] | [rehearsed] |
| 3 Long tail | [names] | [window] | [criterion] | [rehearsed] |

## Phases (expand, migrate, cut over per cohort, contract)
| Phase | Scope | Verification | Gate to next phase | Rollback |
| --- | --- | --- | --- | --- |
| 1 Expand | [new interface live beside old; nothing changes for anyone] | [contract tests; parity probe on recorded traffic] | [parity clean for N days] | [disable new route] |
| 2 Migrate | [cohorts move at their own pace; levers applied in ladder order] | [per-consumer telemetry against the error budget] | [cohort gate] | [per-cohort routing flip] |
| 3 Contract (write lock) | [old interface stops accepting writes; serves deprecation only] | [zero-writes audit hook] | [N days of zero non-migrated writes] | [re-enable writes; rehearsed] |
| 4 Contract (removal) | [old interface deleted] | [separate decision; see cleanup] | [its own gate, its own ADR] | [usually none: this is deletion] |

## Gates on the one-way steps (required)
- Write lock opens only when: [every census consumer shows migrated
  telemetry, or carries a named exception with an owner and a date]
- Removal opens only when: [zero traffic of the old shape for N days,
  measured at the edge, plus the removal decision recorded]
- Rollback rehearsal: [date rehearsed, duration, which cohort path]

## Communication calendar (required; a migration without comms is a
## surprise with a date)
- Sunset notice: [date, channels; who is told individually vs in bulk]
- Reminder cadence: [dates]; final notice: [date, individual, not bulk]
- Hard cutoff (if any): [announced twice, in writing, with who approved]

## Cleanup criteria (required; separate decision)
- [Old code, docs, keys deleted when: observations, duration, decision
  recorded where]
## Review dates
- Per-cohort reviews: [dates]
- Removal review: [date], owner [name]; replan triggers named
```

### 17.3 Filled example

<a id="tpl-11-ex1"></a>

Statlake (Case 11, section 6.3's RFC already shipped) moves its nine partner
integrations, three internal dashboards, one nightly scheduled export, and the
mobile app's cached report view from `/v1/reports` (XML, synchronous,
single-shot) to `/v2/queries` (JSON, cursor-paginated). Key scoping was
already migrated under RFC-014's own plan, so this migration does not touch
credentials. The plan's pressure points are the two dormant partners nobody
can reach by header and the finance export nobody remembered until the census
found it.

```text
# Consumer migration plan: /v1/reports to /v2/queries
Decision record: ADR-049      Owner: Priya
Outcome signal: partner integration error rate, baseline 0.8 percent
(XML edge-case parsing), target under 0.2 percent; zero unannounced
breakage across the migration.
Freeze calendar: first two business days of each month (billing close);
Partner M retail peak 2026-04-20 to 2026-04-30 (cohort 3 routed around
it).

## Consumer census
| # | Consumer | Kind | Traffic | Owner/contact | Migration lever | Verified how |
| --- | --- | --- | --- | --- | --- | --- |
| C1 | Internal ops dashboard | internal | 900/day | Rhea | Co-release | Parity probe |
| C2 | Internal health dashboard | internal | 300/day | Rhea | Co-release | Parity probe |
| C3 | Nightly finance export (CSV) | job | 1 run/night | Dana | Direct contact, date | Row-count and checksum diff |
| C4 | Partner P (largest) | partner | 1,900/day | Elif | Co-release with their Q2 train | Contract test replay |
| C5 | Partner N | partner | 620/day | Elif | Deprecation header + contact | Contract test replay |
| C6-C8 | Partners J, K, L | partner | 150-400/day each | Tomas | Deprecation header, reminders | Edge telemetry |
| C9 | Partner M (peak season) | partner | 480/day (spikes) | Tomas | Contact scheduled after peak | Edge telemetry |
| C10 | Partner H (dormant) | partner | 3/day | Priya | Dual-routing default flip | Edge telemetry |
| C11 | Partner G (dormant) | partner | 2/day | Priya | Dual-routing default flip | Edge telemetry |
| C12 | Mobile app cached report view | app | flag-flipped server-side | Rhea | App 4.12 ships v2; flag flips | Release-gate device test |

Levers in play, in ladder order: docs and sunset notice (2026-02-16),
deprecation headers with per-key deadlines (2026-03-02), direct contact
with dates for C3-C5 (2026-03-02), dual-routing default flip for C10 and
C11 only (both dormant, both reached by telemetry, not by email). No
hard cutoff: the removal gate replaces it.

## Cohorts
| Cohort | Consumers | Cut-over window | Gate to cut | Rollback |
| --- | --- | --- | --- | --- |
| 1 Internal | C1, C2, C3 | 2026-03-09 | Parity probe clean 7 days per consumer; C3's dry-run diff zero | Routing flip; rehearsed 2026-03-05, 90 s |
| 2 Friendly partners | C4, C5 | 2026-03-23 | Parity clean 7 days; date acknowledged in writing by each | Routing flip; rehearsed |
| 3 Long tail | C6-C8 | 2026-04-06 to 2026-04-17 | Parity clean 7 days; around Partner M freeze | Routing flip |
| 4 Dormant + app | C10, C11, C12 | 2026-05-04 | Zero-header-response evidence reviewed; device test for 4.12 | Routing flip; rehearsed |

## Phases
| Phase | Scope | Verification | Gate to next phase | Rollback |
| --- | --- | --- | --- | --- |
| 1 Expand | /v2/queries live beside v1 from 2026-02-16; nothing changes for anyone | Contract tests; parity probe replays 200 recorded v1 requests against v2 daily | Parity clean 14 consecutive days | Disable the v2 route |
| 2 Migrate | Cohorts move per the table; levers applied in ladder order | Per-consumer telemetry vs the 0.2 percent error budget; weekly census review | Each cohort's gate | Per-cohort routing flip back to v1 |
| 3 Write lock | v1's one write-shaped endpoint (report scheduling) stops accepting writes, 2026-05-18 | Zero-writes audit hook on the scheduling path | 14 days of zero non-migrated writes | Re-enable writes; rehearsed 2026-05-08, 2 min |
| 4 Removal | v1 deleted; docs archived with redirects | Separate decision: ADR-052 by Priya | 30 days of zero v1 traffic measured at the edge | None: deletion, which is why it is last and gated |

## Gates on the one-way steps
- Write lock opens only when: every census consumer shows migrated
  telemetry or carries a named exception with an owner and date, and
  both final notices have gone out individually.
- Removal opens only when: 30 days of zero v1 traffic measured at the
  edge (full counts, not sampled), and ADR-052 is recorded and linked.
- Rollback rehearsal: 2026-03-05 on the cohort 1 path, 90 seconds, no
  re-deploy (the routing table is config); cohort 4 path rehearsed
  2026-04-29 including the mobile flag.

## Communication calendar
- Sunset notice 2026-02-16: changelog, docs migration guide, individual
  email to all nine partner contacts; dashboard owners told in standup.
- Reminders 2026-03-16 and 2026-04-13 to unmigrated consumers only,
  using census telemetry, not a bulk blast.
- Final notices 2026-04-27: individually, to every consumer still on
  v1; the two dormant partners get a phone call recorded in the ticket,
  because their telemetry says they will not read a header.

## Cleanup criteria
- v1 code deleted when the removal gate passes; the decision is ADR-052
  by Priya, linked here, not this plan's success criteria.
- Docs pages archived with redirects; the support toolkit's legacy XML
  parser deleted in the same change; v1 keys untouched (RFC-014
  territory, already migrated).

## Review dates
- Cohort reviews: 2026-03-09, 2026-03-23, 2026-04-17, 2026-05-04.
- Write-lock review: 2026-05-18. Removal review: 2026-06-22, owner
  Priya. Replan triggers: any partner-reported breakage without a
  notice on file; a parity probe regression above zero for a day; a
  cohort slipping twice, which reopens the lever ladder rather than the
  calendar.
```

### 17.4 Anti-template: what over-filling looks like

<a id="tpl-11-anti"></a>

The same migration, planned past the point of usefulness:

```text
# Consumer migration plan (comprehensive edition): v1 sunset initiative
## Census: "all API consumers" [no names, no owners, no traffic; a
## census that cannot contact its consumers cannot migrate them]
## Cohorts: [absent; everyone cuts over together on the sunset date]
## Levers: "we will email everyone" [one bulk email, no dates; the
## ladder collapses to its weakest rung and the dormant partners are
## unreachable by email by definition]
## Gates: "the sunset date" [a date is not a gate; nothing is observed
## before anyone moves]
## Comms: [absent; the changelog entry is the communication plan]
## Rollback: "re-enable the old code" [the old code is deleted in the
## same release; the rollback was never rehearsed and is now a rewrite]
## Removal: [bundled into the sunset; deletion risk coupled to move
## risk, and the blast radius of both doubles]
## Review dates: [absent]
```

The failures, named: a census without owners is a demographic, not a migration
input - every stalled consumer migration traces to a consumer nobody could
reach; cutting everyone over together removes the evidence chain, because
cohort 1's clean week is what protects cohort 3's long tail; a one-email lever
ladder wastes the strong levers (contact with dates, dual-routing) on the
consumers who needed them and burns goodwill on the ones who did not; a date
cannot be observed the way a gate can, so "the sunset date" gates nothing; and
bundling removal into the cutover couples two different risks, which is the
same failure TPL-09's anti-template commits with cleanup - the cure is
identical, and it is why this template makes removal its own decision with its
own ADR.

### 17.5 Verification

<a id="tpl-11-verify"></a>

A reviewer checks a consumer-cutover migration plan in four minutes:

- [ ] The census names every consumer with a person and a verification method;
  a census of request counts instead of consumers fails (R-PLAN-12,
  R-PLAN-16).
- [ ] Cohorts exist, and no phase moves everyone at once; cohort 1's evidence
  protects the long tail.
- [ ] Each consumer's lever is named and the levers are applied in ladder
  order; "email everyone" alone fails.
- [ ] Each one-way step carries a numeric gate observed for a stated duration
  and a rehearsed rollback with a date (R-PLAN-49).
- [ ] The communication calendar exists, and final notices are individual, not
  bulk (R-PLAN-45's spirit applied to comms: a notice without an owner is
  noise).
- [ ] Removal is a separate decision with its own observed criteria and its
  own record, not a bundled step (R-PLAN-03's scope discipline applied to
  deletion).
- [ ] Review dates exist per cohort and at removal, with named replan triggers
  (R-PLAN-51, R-PLAN-57).

## 18. Choosing the right template

<a id="choosing-the-right-template"></a>

Section 2's table maps situations to the nine core templates; sections 16 and
17 added two variants after that map was written. This closing table covers
all eleven templates and names, for each row, the neighboring template people
wrongly reach for instead - the mistake the table exists to prevent. Where
this table and section 2 disagree, this one is current; the required-sections
index in section 15 extends to TPL-10 and TPL-11 by the same conventions, with
their required sections marked in 16.2 and 17.2.

| Situation (with its discriminator question) | Template | The wrong neighbor, and why it fails here | First checkable artifact |
| --- | --- | --- | --- |
| A consequential choice was just made; would a newcomer re-derive it from this page alone? | TPL-01 (or TPL-02) | TPL-04: an RFC reopens a decision that is already made | Context a newcomer can re-derive |
| A contested proposal needs input before it becomes a decision | TPL-04 | TPL-01: an ADR written before input is a decision wearing a discussion's clothes | Decision deadline plus owned open questions |
| Two or three viable options and the call is genuinely close | TPL-07 | TPL-01 alone: an ADR with a hidden runner-up asserts the comparison it should show | Weights set before scoring, on record |
| Work fits in one-to-two-day slices and nothing is one-way | TPL-03 | TPL-09: migration machinery on a fully two-way change is overhead | Per-slice verification column |
| One slice needs more than the plan row can carry | TPL-05 | An inline plan row: a sentence cannot carry environment, fixture, and evidence | Rerunnable verification steps |
| Material unknowns need tracking through delivery | TPL-06 | The plan's inline table: visibility dies past ten rows | If-then rows with person owners |
| Before execution: what could kill this? The team can meet | TPL-08 | TPL-06 alone: risk nouns without stories produce rows nobody owns | Rows with dated warning signs |
| Before execution: distributed team, no hour to book before phase 1 | TPL-10 | TPL-08 postponed: a pre-mortem after the first gate is a post-mortem draft | A window with a close date |
| Data, storage, or traffic we own must move shape with zero downtime | TPL-09 | TPL-03: gates and rehearsed rollbacks do not fit on one page | Phase table with numeric gates |
| Consumers must move off an interface we reshape or retire | TPL-11 | TPL-09: a batch plan cannot checksum someone else's code | Consumer census with named levers |
| The decision's evidence will arrive only after the choice | TPL-02 | TPL-01: the Nygard format has no validation field to carry that evidence | A validation section with a checkable metric |

Two questions sort most cases in under a minute. First: is any step one-way?
If yes, the work needs TPL-09 or TPL-11 - which one is decided by whether the
thing moving is yours or someone else's - plus TPL-08 or TPL-10 before the
first phase gate. Second: is the decision made? If not and it is contested,
TPL-04; if not and the options are close, TPL-07 feeding whichever ADR format
the team keeps; if it cannot be made yet for lack of evidence, TPL-02's
validation section is the honest container for that fact.

The pairings are stable, and the library's referencing convention applies to
all of them: the later artifact cites the earlier, and neither restates it.
Matrix plus ADR for close calls; plan plus slice specifications for anything
multi-slice; pre-mortem plus register before any gated migration, in either
the live or the written form; migration plus slice specifications when a phase
is itself a slice; RFC plus ADR when the proposal was contested.

Escalation runs in both directions, and the table is how it is decided rather
than felt. Downward: a template that outruns its decision is overhead, and the
honest move is to shrink the artifact and record that you did - a two-option
choice does not need a matrix, and a two-day change does not need a census.
Upward: the moment any step is one-way, the one-page plan has reached its
ceiling, and promoting to a migration plan is cheaper than the first
unrehearsed rollback; the same logic promotes a plan's thin risk table to the
register and a register's unexplained rows to a pre-mortem. Choosing a
template is itself a decision, and it gets the same treatment as any other:
two options, a reason, a record - then a review date on the plan, which is
where the choice gets revisited when the work proves it wrong.
