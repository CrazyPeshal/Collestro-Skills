# Agent non-negotiables catalog

This catalog expands the ten non-negotiables stated in [collestro-skills.md](../../collestro-skills/SKILL.md) into forty-five numbered rules with stable identifiers, severities, verification methods, and gate mappings. The entry file states the principles; this file makes them auditable. Nothing here adds a new principle: every rule specializes exactly one of the ten, and each group header names which one.

Use the catalog in three ways. During planning, scan the rule index and mark the rules the task could plausibly violate. During execution, treat a Blocking rule as a gate and a Major rule as a default that needs a recorded reason to skip. During review, turn each rule's Verification line into an audit question and demand the evidence, not the assurance.

<a id="table-of-contents"></a>

## Table of contents

- [1. How to use this catalog](#1-how-to-use-this-catalog)
- [2. Rule index](#2-rule-index)
- [3. Group A: Understand before change (R-META-01 to R-META-06)](#3-group-a-understand-before-change)
- [4. Group B: Define done (R-META-07 to R-META-12)](#4-group-b-define-done)
- [5. Group C: Smallest sufficient change (R-META-13 to R-META-18)](#5-group-c-smallest-sufficient-change)
- [6. Group D: Test behavior (R-META-19 to R-META-24)](#6-group-d-test-behavior)
- [7. Group E: Verify in the real environment (R-META-25 to R-META-29)](#7-group-e-verify-in-the-real-environment)
- [8. Group F: Preserve user data and context (R-META-30 to R-META-33)](#8-group-f-preserve-user-data-and-context)
- [9. Group G: Secure by default (R-META-34 to R-META-37)](#9-group-g-secure-by-default)
- [10. Group H: Legible failure (R-META-38 to R-META-40)](#10-group-h-legible-failure)
- [11. Group I: Record decisions (R-META-41 to R-META-43)](#11-group-i-record-decisions)
- [12. Group J: Stop on sufficient evidence (R-META-44 to R-META-45)](#12-group-j-stop-on-sufficient-evidence)
- [13. Rule-to-gate mapping](#13-rule-to-gate-mapping)

<a id="1-how-to-use-this-catalog"></a>

## 1. How to use this catalog

<a id="1-1-statement-keywords"></a>

### 1.1 Statement keywords

Rule statements use RFC 2119-style keywords. The keyword is part of the rule: downgrading a MUST to a SHOULD in your head is a waiver, and waivers need a recorded reason (see 1.4).

| Keyword | Meaning in this catalog | Violation cost |
| --- | --- | --- |
| MUST / MUST NOT | Absolute requirement or prohibition. | The deliverable is not accepted while violated. |
| SHOULD / SHOULD NOT | Strong default. Follow unless the task records a reason. | Acceptable only with a written waiver in the working note. |
| MAY | Genuinely optional behavior, often a permission or a relief valve. | No violation; presence or absence is both compliant. |

<a id="1-2-severity-legend"></a>

### 1.2 Severity legend

| Severity | Definition | Consequence of a violation |
| --- | --- | --- |
| Blocking | The violation can invalidate the deliverable or cause irreversible harm (data loss, security hole, false verification). | Fix before handoff, or disclose the violation prominently in the final report. |
| Major | The violation degrades reliability, trust, or maintainability but the deliverable can still function. | Fix or waive with a recorded reason before handoff. |
| Advisory | The violation is a quality loss the team can consciously accept. | Fix when the touched code is next edited, or note it in follow-ups. |

Severity answers "what happens if this is ignored", not "how hard is the rule to follow". A cheap rule can be Blocking because its violation is expensive.

<a id="1-3-rule-anatomy"></a>

### 1.3 Rule anatomy

Every rule uses the same seven fields. Reviewers should demand all of them; a rule without a verification method is an opinion.

```text
### R-META-NN: Rule name

**Severity:** Blocking | Major | Advisory. Specializes non-negotiable K.

**Statement.**        MUST / SHOULD / MAY bullets, ordered by force.

**Rationale.**        Why the rule exists; what breaks without it.

**Named violations.** Three or four recurring failure patterns with names.

**Verification.**     The audit question and the evidence a compliant session leaves.

**Scenario (good / bad).** Two short transcripts showing the boundary.

**Edge case.**        Where the rule bends, and what stays constant.
```

<a id="1-4-exceptions-and-waivers"></a>

### 1.4 Exceptions and waivers

A waiver is a recorded decision, not a silent skip. A valid waiver names the rule, the reason, the compensating evidence, and the condition that would end the waiver. Waivers live in the working note while the task runs and in the decision record after handoff. A Blocking rule can be waived only by disclosing the violation at the top of the final report; it can never be waived by silence.

<a id="2-rule-index"></a>

## 2. Rule index

| ID | Rule | Severity | Group |
| --- | --- | --- | --- |
| R-META-01 | Read the code before editing it | Blocking | A |
| R-META-02 | Establish the test baseline before changing anything | Major | A |
| R-META-03 | Map the change surface before choosing an edit point | Major | A |
| R-META-04 | Honor the project's conventions and contracts | Major | A |
| R-META-05 | Read the failure evidence before forming a hypothesis | Blocking | A |
| R-META-06 | Ask the repository before asking the user | Advisory | A |
| R-META-07 | State the observable outcome before starting | Blocking | B |
| R-META-08 | Write acceptance criteria a command can settle | Major | B |
| R-META-09 | Name the non-goals | Major | B |
| R-META-10 | List risks and unknowns before the first edit | Major | B |
| R-META-11 | Identify the first testable slice | Advisory | B |
| R-META-12 | Restate done when scope changes | Major | B |
| R-META-13 | Choose the smallest structure that satisfies the constraints | Major | C |
| R-META-14 | Do not refactor beyond the task | Major | C |
| R-META-15 | No abstraction before the second concrete use | Major | C |
| R-META-16 | Prefer boring technology where risk is low | Advisory | C |
| R-META-17 | Make every new dependency earn its place | Major | C |
| R-META-18 | Remove what you added; leave no scaffolding | Major | C |
| R-META-19 | Assert observable behavior, not internal structure | Blocking | D |
| R-META-20 | Cover the boundary, not only the happy path | Major | D |
| R-META-21 | Write the failing test before the fix when behavior is stable | Major | D |
| R-META-22 | Prove the test can fail | Blocking | D |
| R-META-23 | Keep test data realistic | Advisory | D |
| R-META-24 | Fix the cause, not the assertion | Blocking | D |
| R-META-25 | Run the application and exercise the change | Blocking | E |
| R-META-26 | Inspect logs, console, and network traffic | Major | E |
| R-META-27 | Exercise failure paths, not only success | Blocking | E |
| R-META-28 | Measure performance where the change is hot | Major | E |
| R-META-29 | Verify on the target device, browser, or platform | Major | E |
| R-META-30 | Never destroy user input or drafts as a side effect | Blocking | F |
| R-META-31 | Keep links, routes, and filters stable | Blocking | F |
| R-META-32 | Make destructive operations reversible or confirmed | Blocking | F |
| R-META-33 | Migrate, never drop, user data in schema changes | Blocking | F |
| R-META-34 | Validate input at the trust boundary | Blocking | G |
| R-META-35 | Enforce authorization on the server | Blocking | G |
| R-META-36 | Keep secrets out of code, logs, and samples | Blocking | G |
| R-META-37 | Pin, minimize, and scan third-party code | Major | G |
| R-META-38 | Errors say what happened, why, and what to do next | Major | H |
| R-META-39 | Never swallow a failure silently | Major | H |
| R-META-40 | Fail closed on ambiguous security or data conditions | Blocking | H |
| R-META-41 | Record the decision, the options, and the rationale | Major | I |
| R-META-42 | State what would change the decision | Major | I |
| R-META-43 | Update the checklist or skill when a gap is found | Advisory | I |
| R-META-44 | Stop when the acceptance criteria are met and verified | Major | J |
| R-META-45 | Stop investigating when evidence converges | Major | J |

<a id="3-group-a-understand-before-change"></a>

## 3. Group A: Understand before change

Specializes non-negotiable 1 (Understand before changing). These rules govern what happens between receiving the task and the first edit. They exist because most silent breakage is caused not by bad code but by good code edited without knowing its contracts.

The six rules interlock in order: read the target (01), establish what currently passes (02), map what the edit will touch (03), follow the house rules (04), and when the task is a failure, read the failure itself before theorizing (05). Rule 06 keeps the burden of understanding on the agent instead of the user.

<a id="r-meta-01"></a>

### R-META-01: Read the code before editing it

**Severity:** Blocking. Specializes non-negotiable 1.

**Statement.**

- Agents MUST read every file they intend to edit, at least the relevant region plus its context, before the first edit of that file in the task.
- Agents MUST NOT change a symbol without opening at least one caller and one test of that symbol.
- Agents SHOULD check recent history of the file when the code contradicts its comments or docs.
- An agent MAY rely on a read performed earlier in the same session when the working note records the file and what was learned.

**Rationale.** Edits driven by pattern matching instead of reading break hidden contracts. Callers, invariants, and side effects live in the surrounding code, not in the diff. Reading first converts the edit from a guess into a decision with a known blast radius, and it is the cheapest verification available.

**Named violations.**

- `Blind-Patch` - editing the first line that looks related without opening callers or tests.
- `Pattern-Copy` - importing a similar-looking block from another file and adapting it by intuition.
- `Summary-Trust` - trusting a prior summary or a comment instead of the current code, which may have drifted.
- `Grep-And-Guess` - searching for a keyword and patching the first hit.

**Verification.** Ask: which callers and tests of the changed symbol did you open? A compliant session shows a Read of the target and its callers in the tool log before the first Edit, and a working note that states the change surface.

**Scenario (good).**

```text
read src/billing/invoice.ts (312 lines)
grep "invoiceTotal(" -> callers: report.ts:44, invoice.test.ts:71
read invoice.test.ts lines 55-95
note: "invoiceTotal used by report.ts and one test; adding param is safe"
edit invoice.ts:120
```

**Scenario (bad).**

```text
user: "apply the 10 percent discount"
agent edits invoice.ts:120 without opening callers or tests
report.ts still calls invoiceTotal(total) -> signature mismatch
CI fails on a file nobody "changed"
```

**Edge case.** For generated or vendored files, the caller read may be replaced by reading the generator input, but the change itself MUST go through the generator; editing the generated artifact directly is a violation even if you read it.

<a id="r-meta-02"></a>

### R-META-02: Establish the test baseline before changing anything

**Severity:** Major. Specializes non-negotiable 1.

**Statement.**

- Agents MUST run the relevant existing suite, or the fastest suite covering the affected area, before the first edit, and record the result.
- Agents MUST NOT present post-change green suites as evidence of the change unless the pre-change result was also recorded.
- Agents SHOULD record baseline duration and any pre-existing failures verbatim.
- An agent MAY skip the baseline only when the project has no test runner; then record that fact and propose one.

**Rationale.** A green suite after the change proves nothing on its own: it may have been green before. The baseline separates the signal the change created from the noise that was already there, and it is the reference point for every later claim that something still passes.

**Named violations.**

- `Green-By-Inheritance` - reporting the suite as passing as if the change caused it.
- `No-Baseline` - running tests for the first time after the fix.
- `Baseline-After-Fix` - running a "baseline" on a dirty tree to make the numbers look better.
- `Subclaim-Swapping` - comparing a full pre-change run against a partial post-change run.

**Verification.** The tool log shows a test run timestamped before the first edit; the working note quotes the baseline line ("214 passed, 1 failed (pre-existing)").

**Scenario (good).**

```bash
# before any edit
pytest -q tests/billing -> 87 passed, 2 failed (test_refund_locale, test_refund_tz)
# note records both failures as pre-existing with links
```

**Scenario (bad).**

```text
edit invoice.ts
pytest -q -> 89 passed
report: "all tests pass, change verified"
# the 2 refund failures existed before; nobody knows whether they moved
```

**Edge case.** When the full suite is too slow, run the affected subset and record the selection rule ("paths matching tests/billing/**"), so the next session can widen the net instead of guessing what was covered.

<a id="r-meta-03"></a>

### R-META-03: Map the change surface before choosing an edit point

**Severity:** Major. Specializes non-negotiable 1.

**Statement.**

- Agents MUST name the files, modules, schemas, and interfaces the change will touch before making the first edit.
- Agents MUST state the blast radius: callers, stored data, configuration, and documentation affected.
- Agents SHOULD mark the boundary between changed behavior and deliberately unchanged behavior.
- An agent MAY revise the surface map as evidence arrives, provided the working note is updated, not overwritten.

**Rationale.** Choosing the edit point before mapping the surface produces changes that grow silently. The map is the contract the rest of the team audits: a diff that matches its map is reviewable, a diff that outruns its map is either scope creep or an unexamined dependency.

**Named violations.**

- `Edit-Point-First` - picking a line to change before knowing what depends on it.
- `Surface-Sprawl` - the diff grows file by file without the map ever being revised.
- `Interface-Surprise` - changing a signature and discovering unseen callers at merge time.
- `Schema-Drive-By` - adding a column "temporarily" with no migration plan.

**Verification.** The working note contains an explicit change-surface list; the final diff is diffed against that list, and every extra file is explained or reverted.

**Scenario (good).**

```text
surface map (in working note):
  src/search/query.ts        - add fuzzy ranker
  src/search/query.test.ts   - new cases
  migrations/0042_index.sql  - trigram index
unchanged on purpose: src/search/api.ts (route stays GET /search)
```

**Scenario (bad).**

```text
fix starts in result-card.tsx
ends up touching 9 files including a rename of fetchResults()
map never written -> reviewer cannot tell intent from accident
```

**Edge case.** Exploratory edits to understand behavior are legitimate, but they belong in a scratch branch or worktree and MUST NOT reach the deliverable without being re-planned under a surface map.

<a id="r-meta-04"></a>

### R-META-04: Honor the project's conventions and contracts

**Severity:** Major. Specializes non-negotiable 1.

**Statement.**

- Agents MUST match the project's existing style, naming, error handling, and test layout in the code they touch.
- Agents MUST NOT introduce a second convention for the same concern within one change.
- Agents SHOULD run the project's formatter and linter before handoff and fix the findings they introduce.
- An agent MAY propose changing a convention as a separate, explicit task; it MUST NOT change conventions inside an unrelated change.

**Rationale.** Conventions are compressed decisions. Overriding them silently forces every future reader to re-derive the choice, and a change that reads like an outsider wrote it will be treated like one: reviewed harder, trusted less, and reverted more often.

**Named violations.**

- `Style-Island` - new code in a file uses a different formatting or naming scheme than its neighbors.
- `Two-Ways-To-Do-It` - the change introduces a parallel utility for something the project already has.
- `Lint-Off` - disabling a lint rule to make new code pass instead of conforming.
- `Config-Fork` - adding a second config file next to the established one.

**Verification.** Lint and format commands exit clean on the touched paths; the diff shows the same patterns as neighboring code (same error wrapper, same test helper, same naming style).

**Scenario (good).**

```text
project wraps errors with appErr.New(ctx, code, err)
new code: return appErr.New(ctx, ErrQuota, err)
lint: clean on touched files
```

**Scenario (bad).**

```text
project wraps errors with appErr.New
new code: fmt.Errorf("quota exceeded: %w", err)
two error styles now coexist; callers must handle both
```

**Edge case.** Generated code and third-party vendored code follow their own conventions; mark the exception with the standard generated-file header rather than "fixing" generated output by hand.

<a id="r-meta-05"></a>

### R-META-05: Read the failure evidence before forming a hypothesis

**Severity:** Blocking. Specializes non-negotiable 1.

**Statement.**

- Agents MUST collect the observable failure evidence - stack trace, log lines, HTTP status, reproduction command - before proposing a cause.
- Agents MUST NOT propose or apply a fix derived only from the text of the report.
- Agents SHOULD reproduce the failure at least once, locally or in the environment where it occurs.
- An agent MAY hold provisional hypotheses early, provided the working note labels them unverified and evidence collection continues.

**Rationale.** The report describes a symptom in the reporter's language; the evidence describes the failure in the machine's. Fixing from the report alone optimizes for ending the conversation, not for ending the failure, and the first plausible cause is rarely the true one.

**Named violations.**

- `Report-Driven-Fix` - patching whatever the report mentions first.
- `Hypothesis-Lock` - the first guess becomes the plan and later evidence is filtered to fit it.
- `Fix-By-Ritual` - applying the team's usual remedy (clear cache, restart, bump version) without diagnosis.
- `Symptom-Swap` - fixing a different, easier failure than the one reported.

**Verification.** The working note quotes the decisive evidence verbatim and contains a reproduction command whose output matches the report; the fix references that evidence.

**Scenario (good).**

```text
report: "checkout fails for EU users"
reproduce: curl with EU address -> 500 from /api/checkout
log: ValueError: currency EUR not in RATE_TABLE
evidence quoted verbatim in note -> fix adds EUR with source
```

**Scenario (bad).**

```text
report: "checkout slow"
agent: "usually the cache" -> clears cache, closes ticket
no reproduction, no log read -> recurrence next week
```

**Edge case.** When the failure cannot be reproduced on the available machine, the rule does not collapse into guessing: record the environments tried, collect environment evidence (versions, locale, timezone, data shape), and either build a reproduction or report the investigation as not verified.

<a id="r-meta-06"></a>

### R-META-06: Ask the repository before asking the user

**Severity:** Advisory. Specializes non-negotiable 1.

**Statement.**

- Agents MUST answer, from the code, logs, configuration, or history, every question the repository can answer before asking the user anything.
- Agents MUST NOT ask the user to confirm facts the repo shows directly (command names, ports, versions, file locations).
- Agents SHOULD batch the genuinely open questions into one message, each with the options and a recommendation.
- An agent MAY state an assumption and proceed when the cost of waiting exceeds the cost of a wrong assumption, recording the assumption in the working note.

**Rationale.** Every question the repository could have answered spends user attention on work the agent should have done, and it signals that the reading phase was skipped. Questions are for intent and preference - things no repository contains - not for facts the repo demonstrably holds.

**Named violations.**

- `Lazy-Question` - "which command runs the tests?" while package.json lists it.
- `Interview-Mode` - a string of single questions, each answerable by one more file read.
- `Silent-Assumption` - assuming an answer and never recording that it was assumed.
- `Reverse-Burden` - asking the user to check logs the agent can read itself.

**Verification.** Review the transcript: each user-facing question is preceded by the reads or commands that attempted to self-answer, and assumptions are labeled in the working note.

**Scenario (good).**

```text
agent: checked package.json (test script), README, CI config.
Found two test commands; cannot tell which gate the release uses.
Question: "release gate runs `test:ci` - should staging use the same?"
```

**Scenario (bad).**

```text
agent: "How do I run the tests? Where is the config? What port?"
(all three answers were in package.json, .env.example, and docker-compose.yml)
```

**Edge case.** Product intent ("should refunds be automatic or approved?") is exactly the kind of question the rule protects; implementation detail ("where does the router live?") is exactly the kind it forbids. When in doubt, ask the intent question and research the implementation one.

<a id="4-group-b-define-done"></a>

## 4. Group B: Define done

Specializes non-negotiable 2 (Define done before starting). These rules govern the definition of the outcome before and during execution. They exist because an unverified "done" invites review to become negotiation: without observable criteria, acceptance is a matter of taste and persistence.

The six rules form a loop with Group J: define done (07-12), work until it is met, then stop (44). Rule 12 keeps the definition alive when scope moves; a stale definition of done is worse than none, because it looks like rigor.

<a id="r-meta-07"></a>

### R-META-07: State the observable outcome before starting

**Severity:** Blocking. Specializes non-negotiable 2.

**Statement.**

- Agents MUST write, in one or two sentences, what will be observably true after the change, before the first edit.
- Agents MUST NOT begin work with only a topic ("improve the dashboard") in place of an outcome.
- Agents SHOULD include the user-visible behavior and the verification method in the statement.
- An agent MAY refine the outcome as understanding grows, recording the revision and what prompted it.

**Rationale.** An outcome stated as an observable state can be checked by someone who did not write it; a topic cannot. The statement is also the cheapest possible scope fence: work that does not move the outcome toward true is visible immediately, instead of at review.

**Named violations.**

- `Topic-Not-Outcome` - the goal line reads like a category, not a state ("better error handling").
- `Output-As-Outcome` - defining done as "code written" or "PR opened" instead of a behavior.
- `Moving-Done` - the outcome quietly changes whenever the current work fails to reach it.
- `Verify-Later` - the outcome has no verification method attached and never gets one.

**Verification.** The working note's Goal line is observable and falsifiable; a reviewer who did not participate can read it and say how they would check it.

**Scenario (good).**

```text
Goal: an unauthenticated GET /api/orders/42 returns 404 with
{code:"not_found"}; the response no longer leaks the order summary.
Verify: curl as anonymous user + log shows no order fields.
```

**Scenario (bad).**

```text
Goal: "work on the orders API"
(done when? verified how? nobody can tell)
```

**Edge case.** Research tasks ("find why memory grows") have outcomes too: the deliverable is a written explanation with evidence, and "done" means the explanation reproduces the observation for a reader.

<a id="r-meta-08"></a>

### R-META-08: Write acceptance criteria a command can settle

**Severity:** Major. Specializes non-negotiable 2.

**Statement.**

- Agents MUST express acceptance criteria as checks a command, a test, or a defined manual procedure can settle.
- Agents MUST NOT accept criteria such as "works well" or "looks right" without operationalizing them into a check.
- Agents SHOULD number the criteria so verification steps can reference them.
- An agent MAY use a manual checklist only where automation is impossible, and then with steps and expected observations written out.

**Rationale.** A criterion that no command can settle will be settled by whoever gets tired first. Numbered, checkable criteria turn the final conversation from a debate into a checklist reading, and they survive handoff to another session or another person.

**Named violations.**

- `Vibe-Criteria` - "make it feel fast and clean".
- `Criteria-After-Code` - the criteria are written to match whatever was built.
- `Unnumbered-Criteria` - six criteria in one paragraph; verification cannot reference them.
- `Checkless-Criterion` - a criterion nobody can connect to any command or observation.

**Verification.** Every criterion maps to at least one artifact: a test name, a command with expected output, or a written manual step with expected observation.

**Scenario (good).**

```text
AC-1: pytest tests/api/test_orders.py -k anonymous returns 5 passed
AC-2: curl -s localhost:8000/api/orders/42 | jq .code -> "not_found"
AC-3: grep -c "order_summary" access.log -> 0 new lines during AC-2
```

**Scenario (bad).**

```text
AC: "the API should be solid and the endpoint should behave properly"
(no command can settle this; review becomes taste)
```

**Edge case.** Aesthetic criteria (visual hierarchy, tone of copy) are operationalized through defined review steps: named reviewer, named artifact, agreed rubric - not through commands, and not through silence.

<a id="r-meta-09"></a>

### R-META-09: Name the non-goals

**Severity:** Major. Specializes non-negotiable 2.

**Statement.**

- Agents MUST list what the change explicitly will not do, alongside the outcome.
- Agents MUST NOT silently absorb adjacent asks that were not part of the outcome.
- Agents SHOULD give the reason each non-goal is out: cost, risk, sequencing, or ownership.
- An agent MAY promote a non-goal into scope only through a recorded scope change (see R-META-12).

**Rationale.** Non-goals are the defensive half of the definition. They convert "you also changed X" from an accusation into a documented decision, and they give the reviewer something to enforce: code in the diff that serves a non-goal is a finding.

**Named violations.**

- `Scope-Creep-By-Kindness` - fixing every neighboring bug found along the way.
- `Everything-Refactor` - the task is a bug fix; the diff is a restructure.
- `Unstated-Non-Goal` - a decision that was made silently and discovered by the reviewer.
- `Non-Goal-Never-Revisited` - the excluded work stays invisible forever instead of becoming a tracked follow-up.

**Verification.** The working note lists non-goals; the final diff contains no change that serves only a non-goal; excluded findings appear as recorded follow-ups.

**Scenario (good).**

```text
Non-goals:
- do not migrate the refund flow (owned by team B, Q3)
- do not redesign the errors UI (design review pending)
found during work: retry double-fire bug -> logged as follow-up #812, not fixed here
```

**Scenario (bad).**

```text
task: add pagination to the orders list
diff also rewrites the list state management and renames 11 functions
reviewer asks why; answer: "it was cleaner that way"
```

**Edge case.** Safety exceptions exist: if a neighboring bug is actively corrupting data or blocking verification of the criteria, fix it as a separate commit with its own note, and record why it could not wait.

<a id="r-meta-10"></a>

### R-META-10: List risks and unknowns before the first edit

**Severity:** Major. Specializes non-negotiable 2.

**Statement.**

- Agents MUST list the known risks, unknowns, and external dependencies before making the first edit.
- Agents MUST NOT discover an unknown mid-task and continue without updating the list and the plan.
- Agents SHOULD pair each unknown with the cheapest experiment that retires it.
- An agent MAY start before unknowns are resolved when the first slice is designed to retire them; the pairing makes that explicit.

**Rationale.** Risks written down before work are managed; risks discovered during work are suffered. The list also feeds the "what would change my mind" record later: most decision reversals trace back to an unknown that was knowable earlier.

**Named violations.**

- `Risk-In-Head` - the agent "knew" the risk but never wrote it, so nobody else could plan for it.
- `Surprise-Unknown` - "we didn't know the API had a rate limit" found after integration.
- `Unknown-Unowned` - the unknown is listed but has no experiment, owner, or deadline.
- `List-Freeze` - the list is written once and never updated despite new evidence.

**Verification.** The working note has a Risks/Unknowns section with at least one retirement experiment per unknown; the end-of-task reflection reconciles the list against what actually happened.

**Scenario (good).**

```text
Unknowns:
- U1 does the payment sandbox allow 3DS? test: one sandbox charge today
- U2 is the events table sharded? test: ask infra config, 10 min
Risks:
- R1 migration locks writes on orders (mitigate: batch, off-peak)
```

**Scenario (bad).**

```text
(none written)
mid-task: "oh, the sandbox doesn't support 3DS" -> replan under pressure
```

**Edge case.** In an emergency incident, the list may be three bullets written in the first five minutes; the rule is about writing, not ceremony, and the retro completes it.

<a id="r-meta-11"></a>

### R-META-11: Identify the first testable slice

**Severity:** Advisory. Specializes non-negotiable 2.

**Statement.**

- Agents MUST identify the smallest slice of the work that ends in an observable check before or while starting implementation.
- Agents SHOULD prefer slices whose end is a check rather than more code.
- An agent MAY implement a whole change at once when it is genuinely atomic (one function, one config value); then say why it is atomic.

**Rationale.** The first testable slice is the moment the definition of done stops being prose and starts being evidence. Slicing early also exposes integration risk (auth, schema, deployment) at the cheapest point, instead of at the end when everything is coupled.

**Named violations.**

- `Big-Bang-Slice` - the first checkable state is the entire feature.
- `Slice-Without-Check` - slices exist but each ends in "then continue", never in an observation.
- `Checkless-Week` - five days of work and nothing observable until the last hour.

**Verification.** The plan's first milestone names the slice and the check that ends it; the session log shows the check actually ran.

**Scenario (good).**

```text
slice 1: schema + one POST /reminders endpoint + curl round-trip
ends with: curl -> 201, row visible in psql
```

**Scenario (bad).**

```text
plan: build model, service, worker, UI, then "test everything"
first observable output arrives after the whole stack exists
```

**Edge case.** Some slices end in a negative check that is still valuable: "migration applies to a staging copy and the counts match" is a complete slice even though no user-facing behavior changed.

<a id="r-meta-12"></a>

### R-META-12: Restate done when scope changes

**Severity:** Major. Specializes non-negotiable 2.

**Statement.**

- Agents MUST rewrite the outcome and the acceptance criteria whenever scope changes mid-task, before continuing work under the new scope.
- Agents MUST NOT keep verifying against a definition of done that no longer matches the work.
- Agents SHOULD record who requested the change and why; unattributed scope changes are usually drift.
- An agent MAY split the task when the new scope doubles the change surface, rather than stretching one definition over two tasks.

**Rationale.** Verification is only meaningful relative to a definition. When scope moves and the definition does not, the task accumulates "verified" claims that were never checked against anything, and the final report inherits the error.

**Named violations.**

- `Stale-Done` - the goal line still describes the original task while the diff serves a different one.
- `Scope-Amnesia` - the mid-task additions are never admitted into the criteria, so they are never verified.
- `Creep-Verification` - criteria that quietly grew to match the code, one rewrite at a time.
- `Split-Refusal` - a task that should have been two keeps absorbing new asks.

**Verification.** The working note's history shows the outcome/criteria revision dated and attributed; the final verification cites the current revision.

**Scenario (good).**

```text
[14:02] scope change (user request): also need CSV export.
Goal revised: export endpoint + UI button; AC-4 added: export of 10k
rows completes under 30s on staging.
```

**Scenario (bad).**

```text
[14:02] "sure, I can also add export"
...at handoff, export has no criteria, no verification, no owner
```

**Edge case.** If the scope change invalidates work already verified, say so explicitly ("AC-2 verified under the old schema no longer applies") and re-verify; do not carry the old green check forward.

<a id="5-group-c-smallest-sufficient-change"></a>

## 5. Group C: Smallest sufficient change

Specializes non-negotiable 3 (Make the smallest sufficient change). These rules govern how much structure the change carries. They exist because the most expensive failures in review are not wrong answers but oversized ones: diffs nobody can audit, abstractions nobody asked for, and dependencies nobody can remove.

The six rules trade against each other deliberately: 13 and 15 push structure down, 16 and 17 push novelty and dependency count down, 14 fences scope, and 18 cleans up. "Smallest" is measured against the constraints, not against laziness - a migration that must touch three files is still the smallest sufficient change.

<a id="r-meta-13"></a>

### R-META-13: Choose the smallest structure that satisfies the constraints

**Severity:** Major. Specializes non-negotiable 3.

**Statement.**

- Agents MUST prefer the least structure - layers, interfaces, generics, configuration - that satisfies the stated constraints and criteria.
- Agents MUST NOT add a structural element without naming the constraint it serves.
- Agents SHOULD write down the simpler option that was rejected and the constraint that rejected it.
- An agent MAY choose the larger structure when two options both fit and one removes a documented future risk; the trade-off goes in the decision record.

**Rationale.** Structure is a cost paid on every future read and edit, so it must be bought by constraints, not by anticipation. Naming the constraint that rules out the simpler option is what separates an engineering decision from a stylistic preference - and it makes the structure easy to remove when the constraint disappears.

**Named violations.**

- `Framework-First` - adding a framework to solve what a function would.
- `Ceremony-Stack` - interface + factory + registry + DI wiring for one implementation.
- `YAGNI-Denial` - "we might need it later" as the only justification on record.
- `Config-Theater` - new configuration knobs with a single sensible value and no second use.

**Verification.** For each new module, interface, or abstraction in the diff, the decision record names the constraint it serves and the simpler option that was rejected.

**Scenario (good).**

```text
decision: one function formatMoney(amount, currency), no interface.
rejected abstraction "MoneyFormatterProvider" - constraint "pluggable
locales" does not exist yet; revisit if a second locale ships.
```

**Scenario (bad).**

```text
one call site -> new interface, DI registration, factory, and a config
flag selecting between exactly one implementation
```

**Edge case.** Externally fixed contracts (public API, plugin seam, spec-mandated interface) count as constraints; building to them early is compliant because the constraint already exists in writing.

<a id="r-meta-14"></a>

### R-META-14: Do not refactor beyond the task

**Severity:** Major. Specializes non-negotiable 3.

**Statement.**

- Agents MUST keep drive-by refactors out of a change that is not a refactor.
- Agents MUST NOT mix behavior changes and structure-only changes in one commit.
- Agents SHOULD record observed improvement opportunities as follow-ups instead of acting on them inline.
- An agent MAY refactor when the refactor is the task, with its own outcome, criteria, and verification.

**Rationale.** Mixed diffs make every review question ambiguous: is this line behavior or taste? Behavior diffs must be auditable line by line for risk; structure diffs must be auditable for equivalence. One diff cannot be audited for both, and bugs hide exactly at the seams where the two intents blur.

**Named violations.**

- `Drive-By-Rename` - renaming symbols inside a bug fix commit.
- `Opportunistic-Rewrite` - "while I was here" rewrites of a working module.
- `Mixed-Diff` - the commit message says fix; half the diff is formatting and moves.
- `Reformat-Bomb` - applying a formatter to untouched files, hiding the real change.

**Verification.** The diff is classifiable: every hunk either serves the outcome or is explained in the note; structure-only changes live in their own commit or their own task.

**Scenario (good).**

```text
commit 1 (fix): 3 files, guard against empty cart
commit 2 (chore, separate task): extract PricingService
follow-up file: "InvoiceView grows complex - consider split (#843)"
```

**Scenario (bad).**

```text
one commit: empty-cart fix + module split + renames + prettier pass
reviewer: "which line broke the checkout? unknown."
```

**Edge case.** When the task is "make this file maintainable", refactoring is the behavior; then the criteria are equivalence-based (same tests pass, same outputs) and R-META-14 does not apply - but R-META-19 and R-META-22 do.

<a id="r-meta-15"></a>

### R-META-15: No abstraction before the second concrete use

**Severity:** Major. Specializes non-negotiable 3.

**Statement.**

- Agents MUST have two concrete cases - existing in the code or written in the same change - before extracting an abstraction.
- Agents MUST NOT extract an abstraction from a single use "for future reuse".
- Agents SHOULD prefer honest duplication over a premature abstraction, and record that choice.
- An agent MAY extract early only when the interface is externally fixed (public contract, spec, or plugin boundary); the fixing document is cited.

**Rationale.** Abstractions extracted from one case inherit that case's assumptions invisibly. The second concrete use is the cheapest test of the abstraction's shape; skipping it usually means the third use will fight the abstraction instead of using it. Wrong abstractions are more expensive than duplication because they hide the duplication they replaced.

**Named violations.**

- `Speculative-Base-Class` - a base class with exactly one subclass.
- `Premature-SDK` - a helper package built around one internal caller.
- `Parameter-Soup` - an abstraction whose five flags exist to serve the one current call.
- `Reuse-Theater` - a "shared" module that only one project can actually import.

**Verification.** Every new abstraction in the diff names its two concrete uses (file and line); an early extraction cites the externally fixed contract.

**Scenario (good).**

```text
two exporters exist (CSV, JSON) sharing row assembly -> extract
RowAssembler now; record: "third format (Parquet) planned Q3"
```

**Scenario (bad).**

```text
one CSV exporter -> extract ExporterBase with hooks "so JSON is easy
later"; JSON arrives and every hook signature is wrong
```

**Edge case.** In test suites, shared fixtures and helpers often have a single user at first; treat helpers as duplication-tolerant and promote them to shared modules on the second use, not the first.

<a id="r-meta-16"></a>

### R-META-16: Prefer boring technology where risk is low

**Severity:** Advisory. Specializes non-negotiable 3.

**Statement.**

- Agents MUST choose proven, well-documented tools when the problem is a standard one.
- Agents MUST NOT introduce novelty into a part of the system whose failure is expensive, unless the novelty buys a constraint satisfaction the boring option cannot.
- Agents SHOULD record the boring option that was rejected and the reason.
- An agent MAY choose the novel option deliberately when the task is about learning or when constraints rule out the boring options; the decision record shows the trade-off.

**Rationale.** Boring technology has community-tested failure modes, existing answers, and hiring compatibility; novelty has unknown unknowns paid by the on-call rotation. Reserving novelty for places where it earns its risk keeps the surprise budget available for the parts that genuinely need it.

**Named violations.**

- `Shiny-Dependency` - choosing the new framework for a CRUD screen.
- `Novelty-In-The-Critical-Path` - an experimental storage engine under the payment flow.
- `Resume-Driven-Choice` - the reason on record is the technology, not the constraint.
- `Boring-Refusal` - rejecting the standard tool without naming a constraint it violates.

**Verification.** The decision record for each significant choice names the boring option considered and either why it fits or which constraint it fails.

**Scenario (good).**

```text
need: job queue. choice: Postgres + SKIP LOCKED.
rejected: new streaming platform - constraint "exactly-once across
two services" not present; revisit if fan-out grows beyond one DB.
```

**Scenario (bad).**

```text
need: nightly CSV export. choice: custom actor framework "more fun"
on-call inherits an unrehearsed failure mode for a cron job
```

**Edge case.** "Boring" is relative to the team: a well-known library the team has used five times is boring for them; a famous one nobody on the team has operated is not. Record experience level alongside the choice.

<a id="r-meta-17"></a>

### R-META-17: Make every new dependency earn its place

**Severity:** Major. Specializes non-negotiable 3.

**Statement.**

- Agents MUST justify each new dependency with the constraint it satisfies, the maintenance signal, and the exit cost.
- Agents MUST NOT add a dependency whose used surface is smaller than the code it would replace.
- Agents SHOULD check license compatibility, maintenance activity, and known vulnerabilities before adding.
- An agent MAY vendor or hand-write a small utility when the supply-chain risk outweighs the dependency's benefit; record the decision.

**Rationale.** A dependency is a permanent architectural decision: it arrives with its own upgrades, vulnerabilities, and licenses and leaves with a migration. The judgment must happen at introduction, when it is one line, rather than during an incident, when it is a year of coupling.

**Named violations.**

- `Left-Pad-Class` - a package for a ten-line function.
- `Unpinned-Dep` - floating version ranges that make builds unreproducible.
- `License-Blind` - shipping a GPL dependency inside an MIT product without notice.
- `Stacking-Deps` - each new feature adds its own date/HTTP/validation library.

**Verification.** The diff's new dependencies each carry a recorded justification (constraint, license, maintenance, exit cost) and a pinned version; a vulnerability scan ran on the updated lockfile.

**Scenario (good).**

```text
add: date-fns@3.6.0 (license MIT, active, 0 known CVEs)
constraint: timezone-correct formatting across 6 locales
exit: isolated in src/lib/dates.ts - replaceable in one module
```

**Scenario (bad).**

```text
npm i some-utils (latest)
used for: one isPlainObject check
no license check, no pin, second validation lib now in the tree
```

**Edge case.** Transitive dependencies are not chosen, but they are owned: when a vulnerability report implicates one, the response is either an upgrade path or a recorded risk acceptance with a review date, not silence.

<a id="r-meta-18"></a>

### R-META-18: Remove what you added; leave no scaffolding

**Severity:** Major. Specializes non-negotiable 3.

**Statement.**

- Agents MUST delete debug output, scratch scripts, and temporary flags once their purpose is served and verified.
- Agents MUST NOT leave commented-out code in the delivered diff.
- Agents SHOULD use a pre-handoff pass over the diff specifically hunting for scaffolding.
- An agent MAY keep diagnostic tooling when the task is an ongoing incident; the tooling is named, owned, and given a removal condition in the note.

**Rationale.** Scaffolding is evidence of the process, not part of the product, and every leftover piece taxes the next reader with an unanswerable question: is this load-bearing? Debug flags left enabled in production code have shipped credentials to logs and noise to telemetry; the cleanup rule is where those incidents are prevented.

**Named violations.**

- `Debug-Detritus` - console.log, print, dd(...) left in shipped paths.
- `Comment-Cemetery` - the old implementation preserved as comments "just in case".
- `Flag-Forever` - a temporary feature flag that outlives its rollout by a year.
- `Scratch-Script-Commit` - one-off fix_thing_v2_FINAL.py entering the repository.

**Verification.** The final diff contains no new print/log debugging lines, no commented-out code, and no files that exist only for the session; search the diff for the session's scratch names before handoff.

**Scenario (good).**

```bash
# pre-handoff hunt on the diff
git diff | grep -nE "console\.log|print\(|MARKER-mine|scratch" -> empty
```

**Scenario (bad).**

```text
shipped code:
  // console.log("DEBUG payload", payload)   <- payload includes tokens
  if (process.env.TEMP_RETRY) { retry(3) }   <- flag set only on one pod
```

**Edge case.** Intentional, structured diagnostics (log levels behind the project's logger) are not scaffolding; the difference is filterability and ownership. Raw print statements are scaffolding even when they "might be useful".

<a id="6-group-d-test-behavior"></a>

## 6. Group D: Test behavior

Specializes non-negotiable 4 (Test behavior, not implementation). These rules govern what the automated checks are allowed to claim. They exist because a green suite is the most abused artifact in engineering: it is cited as proof of outcomes it never observed.

The six rules tighten the chain from test to claim: assert observables (19), include boundaries (20), order the regression test before the fix (21), prove sensitivity (22), keep data honest (23), and never buy green by weakening the check (24). Group E then carries the claim outside the test suite entirely.

<a id="r-meta-19"></a>

### R-META-19: Assert observable behavior, not internal structure

**Severity:** Blocking. Specializes non-negotiable 4.

**Statement.**

- Agents MUST write assertions against outputs, state transitions, and side effects that a caller or user can observe.
- Agents MUST NOT assert private internals, call order without behavioral meaning, or implementation names.
- Agents SHOULD keep tests green under behavior-preserving refactors; a rename of an internal should not fail a test.
- An agent MAY assert structure only when the structure is itself the requirement (public API shape, wire format, schema), and cite that requirement.

**Rationale.** Implementation-coupled tests fail during harmless refactors and pass during harmful behavior changes - the exact inverse of what tests are for. Every such failure teaches the team to delete or weaken tests, which corrodes the whole suite's credibility.

**Named violations.**

- `Internals-Peek` - asserting on private fields or module-internal functions.
- `Mock-Theater` - the test asserts the mock was called, never that the behavior occurred.
- `Snapshot-Of-Everything` - snapshots of internal state that fail on any refactor.
- `Order-Fetish` - asserting call sequences that carry no observable meaning.

**Verification.** For each new test, name the observable it checks; run a behavior-preserving rename in the test's subject and the suite should stay green (spot check is enough).

**Scenario (good).**

```ts
// observable: rendered balance and emitted event
expect(await screen.findByText("$1,250.00")).toBeInDocument();
expect(onCheckout).toHaveBeenCalledWith({ total: 125000, currency: "USD" });
```

**Scenario (bad).**

```ts
// structural: couples to internals
expect(component.state.internalTotals.raw).toBe(125000);
expect(service.cache.keys().length).toBe(3); // breaks on any refactor
```

**Edge case.** Wire formats and public SDKs are observable surfaces by definition: asserting an exact JSON contract is behavioral, not structural, when the contract is documented and consumed externally.

<a id="r-meta-20"></a>

### R-META-20: Cover the boundary, not only the happy path

**Severity:** Major. Specializes non-negotiable 4.

**Statement.**

- Agents MUST test the edges named in the criteria: empty, zero, maximum, malformed, offline, unauthorized, expired.
- Agents MUST NOT claim a feature works from happy-path evidence alone.
- Agents SHOULD include at least one adversarial input per trust boundary crossed.
- An agent MAY defer exotic boundaries only with a recorded risk acceptance naming the deferred case and its owner.

**Rationale.** Production traffic lives at the boundaries: the empty cart, the 4000-character name, the expired session, the double click. Happy-path tests select the input the developer would write; boundary tests select the input reality writes.

**Named violations.**

- `Happy-Path-Only` - the suite exercises the demo script and nothing else.
- `Boundary-Blind` - no test for zero, empty, or max sizes anywhere in the diff's tests.
- `Off-By-One-Denial` - pagination tested with exactly one page of data, forever.
- `Unicode-Someday` - every fixture is ASCII English; the product serves RTL locales.

**Verification.** The test plan lists the boundaries per criterion and the test file contains a case per boundary; the working note maps criterion to boundary case names.

**Scenario (good).**

```text
AC-1 add-to-cart boundaries tested:
  empty cart, qty 0 (rejected), qty 999 (rejected at limit),
  duplicate sku (merged), price update mid-session (re-priced)
```

**Scenario (bad).**

```text
test_add_to_cart()  # one item, one success
"works" -> first customer with qty 0 gets a NaN total
```

**Edge case.** Some boundaries cannot be reached without fault injection (network partition, clock skew); record them as injected-test follow-ups rather than pretending the happy path implies them.

<a id="r-meta-21"></a>

### R-META-21: Write the failing test before the fix when behavior is stable

**Severity:** Major. Specializes non-negotiable 4.

**Statement.**

- For bug fixes with a stable expected behavior, agents MUST produce a failing test first and observe it fail.
- Agents MUST NOT write the fix first and backfill a test that has never been red.
- Agents SHOULD name the regression test after the defect or its report for traceability.
- An agent MAY skip test-first for purely visual tweaks verified by inspection; record the substitution in the note.

**Rationale.** A failing test first proves three things at once: the defect reproduces, the reproduction is automatable, and the fix - not luck - is what turns it green. Backfilled tests inherit the fix's assumptions and cannot tell the fix from the noise.

**Named violations.**

- `Backfilled-Green` - the regression test is written after the fix and passes immediately.
- `Unfailing-Test` - the test was never observed in a failing state.
- `Test-After-Deploy` - the guard materializes only when the incident is already closed.
- `Flaky-First` - the "failing" test fails intermittently for unrelated reasons, muddying the signal.

**Verification.** The session log shows: test written, run, failed (output captured), fix applied, same test run, passed. The capture is quoted in the note.

**Scenario (good).**

```text
1) write test_empty_cart_total_raises -> run -> FAILED (None total)
2) fix calculateTotal guard
3) rerun -> PASSED ; full suite -> 90 passed
```

**Scenario (bad).**

```text
fix applied quickly under pressure
test written next day, passes first try
"regression covered" -> nobody knows if it ever could fail
```

**Edge case.** For race conditions and timing bugs, the test-first loop may be probabilistic; then the test is run in a loop (stress mode) to show it fails reliably enough, and that method is recorded.

<a id="r-meta-22"></a>

### R-META-22: Prove the test can fail

**Severity:** Blocking. Specializes non-negotiable 4.

**Statement.**

- Agents MUST demonstrate, at least once, that each new test fails against the broken behavior - by mutation, temporary revert, or the original defect.
- Agents MUST NOT count a test toward coverage or verification if it has never been observed failing.
- Agents SHOULD check assertion sensitivity by temporarily breaking the guarded condition (mutate the boundary value, invert the flag).
- An agent MAY rely on automated mutation testing when available; otherwise the manual mutation is quoted in the note.

**Rationale.** A test that cannot fail is a tautology wearing a test's clothes. The cheapest way to know a test detects anything is to break the thing once and watch it catch the break; skipping this step is how suites fill with always-green assertions that nobody can trust.

**Named violations.**

- `Always-Green` - a test that has passed on every run of its life.
- `Tautology-Test` - asserts the constant it just constructed.
- `Weak-Assert` - no assertion at all; the test only checks that code "runs".
- `Catch-Everything` - the test wraps the call in try/except and asserts nothing on failure.

**Verification.** The note contains the mutation record: what was broken, the observed failure line, and the restored state (git status clean).

**Scenario (good).**

```bash
# sensitivity check
sed -i 's/qty >= MAX/qty > MAX/' cart.ts   # mutate boundary
pytest -k cart_limit -> 1 failed           # test detects it
git checkout cart.ts                       # restore
```

**Scenario (bad).**

```ts
it("validates the cart", () => {
  const items = buildValidItems();
  expect(validate(items).ok).toBe(true);   // green forever, proves nothing
});
```

**Edge case.** Snapshot tests still need a sensitivity check: mutate the rendered output and confirm the snapshot fails; otherwise the snapshot is decoration.

<a id="r-meta-23"></a>

### R-META-23: Keep test data realistic

**Severity:** Advisory. Specializes non-negotiable 4.

**Statement.**

- Agents MUST shape test data like the production data the behavior will meet: realistic sizes, encodings, unicode, timezones, and distributions.
- Agents MUST NOT test only with "test", "foo", or 1.
- Agents SHOULD include at least one realistic worst case: longest allowed name, emoji, RTL text, negative amounts, far-future dates.
- An agent MAY use synthetic generators when real data is sensitive; real personal data MUST NOT enter test code or fixtures at all.

**Rationale.** Test data is a model of reality; a bad model produces confident failures later. Most encoding, truncation, and timezone bugs found in production were reproducible in CI all along - with data that looked like production.

**Named violations.**

- `Foo-Forever` - every string fixture is "foo" or "test".
- `ASCII-Only` - no unicode, emoji, or combining characters anywhere in the suite.
- `Tiny-Data` - lists of length 1; the 10k-row path is never executed in CI.
- `PII-In-Fixtures` - a real customer's record copied into a fixture.

**Verification.** The fixtures in the diff include at least one long string, one non-ASCII string, one boundary numeric value, and one timezone-sensitive timestamp (where relevant to the behavior).

**Scenario (good).**

```ts
names: ["Ana", "Mx. Y|\u00f1ez-Smith", "A".repeat(255), "\ud83d\ude00 \u05de\u05e9\u05ea\u05de\u05e9"]
amounts: [0, 0.01, 999999.99, -5]
```

**Scenario (bad).**

```ts
users: [{ name: "test", email: "a@a.com", amount: 1 }]
"passes" -> production chokes on a 300-character legal name
```

**Edge case.** Regulated data (health, finance) requires synthetic shapes that preserve the statistical properties that matter (length distribution, value ranges) without preserving identities; record the generator used.

<a id="r-meta-24"></a>

### R-META-24: Fix the cause, not the assertion

**Severity:** Blocking. Specializes non-negotiable 4.

**Statement.**

- Agents MUST diagnose and fix the underlying cause of a failing check.
- Agents MUST NOT loosen, skip, or delete a failing test to make the suite green.
- Agents SHOULD record why any legitimately changed assertion is correct, with the behavior change that justifies it.
- An agent MAY mark a test xfail/skip only with a linked issue, a reason, and a removal condition.

**Rationale.** The failing test is the customer's voice inside the repo. Weakening it trades a visible defect for an invisible one, and green obtained this way is worse than red because it suppresses the alarm while the damage continues. This is the most common way agent-generated changes fake their own verification.

**Named violations.**

- `Green-By-Weakening` - the expected value is edited to match the wrong output.
- `Skip-The-Pain` - the flaky-but-real test gets skipped instead of fixed.
- `Assertion-Ratchet` - each incident loosens the assertions a little more.
- `Delete-The-Witness` - the test file is removed and the coverage count quietly drops.

**Verification.** Diff review: no test weakening without a recorded behavior-change justification; skip marks reference issues with owners; the suite's pass count did not increase by deletion.

**Scenario (good).**

```text
failure: export_csv test expects headers in locale order
diagnosis: locale catalog loaded after headers built (race)
fix: load catalog before header build; test unchanged, passes
```

**Scenario (bad).**

```text
failure: same test
"fix": assert x in output  (was: assert headers == expected_order)
suite green; the race ships
```

**Edge case.** Some assertions do outlive their correctness (a spec change legitimately alters expected output); then the change rides on the spec citation, not on convenience, and the spec link sits in the commit message.

<a id="7-group-e-verify-in-the-real-environment"></a>

## 7. Group E: Verify in the real environment

Specializes non-negotiable 5 (Verify in the real environment). These rules govern the evidence produced outside the test suite. They exist because a unit test proves a function's contract, while a user proves a product's - and the gap between those two proofs is where most launches fail.

The five rules ascend a ladder: run the real application (25), read what it emitted (26), break it on purpose (27), measure it where it is hot (28), and on the platform it will actually meet (29). The companion taxonomy of claims and methods lives in [evidence-and-verification-methods.md](../references/evidence-and-verification-methods.md).

<a id="r-meta-25"></a>

### R-META-25: Run the application and exercise the change

**Severity:** Blocking. Specializes non-negotiable 5.

**Statement.**

- Agents MUST run the real application - locally or in the target environment - and perform the changed flow as a user would, before claiming completion.
- Agents MUST NOT ship on unit-test evidence alone.
- Agents SHOULD exercise the exact acceptance criteria during the run, in order, and record observations.
- An agent MAY substitute scripted end-to-end evidence when it covers the criteria; the mapping from criteria to script steps is recorded.

**Rationale.** The unit suite exercises the change; the application exercises the change in a world with configuration, databases, browsers, and latency. Whole categories of failure (env vars missing, migrations not applied, CSP blocking a script, CORS rejecting a header) are invisible to every test and obvious in the first real run.

**Named violations.**

- `UnitTest-Ship` - "tests pass" is the entire verification story.
- `Demo-Elsewhere` - the demo exercises a different flow than the change touched.
- `Stale-Build` - the verification ran against an old build or a cached bundle.
- `Verify-By-Reasoning` - "this should work" in place of a run.

**Verification.** The note lists the run: build id or commit, command used to start the app, the flow performed, and the observed outcome per criterion.

**Scenario (good).**

```text
run: docker compose up -d (commit a41f2c3)
flow: login -> create reminder -> restart container -> reminder persists
observed: all 3 ACs pass; console clean; one 404 on favicon (pre-existing)
```

**Scenario (bad).**

```text
87 unit tests pass -> "done"
first real user: app 500s on boot - MIGRATION env var missing
```

**Edge case.** When the target environment is unreachable from the agent (hardware, licensed service), the rule is satisfied by the closest reachable tier plus a written "not verified on X" disclosure; it is violated by claiming X was verified.

<a id="r-meta-26"></a>

### R-META-26: Inspect logs, console, and network traffic

**Severity:** Major. Specializes non-negotiable 5.

**Statement.**

- Agents MUST open the browser console, application logs, and network panel during the exercised flow and account for every new error or warning.
- Agents MUST NOT ignore warnings introduced by the change.
- Agents SHOULD record suspicious entries even when the feature "worked".
- An agent MAY accept known third-party noise with a note naming the entry and its source.

**Rationale.** The feature working and the system being healthy are different claims. A silent 500 retried by the client, a failed analytics call, a React key warning, a CORS preflight miss - all leave the happy path green while shipping damage. The logs are the only place the whole story is told.

**Named violations.**

- `Worked-So-Ignore` - the flow succeeded; the red console was never opened.
- `Console-Cemetery` - a wall of errors scrolled past unread.
- `Silent-4xx` - failed requests invisible because the UI swallowed them.
- `Warning-Normalization` - "that warning was already there" without checking.

**Verification.** The note quotes the console/log state after the run (e.g., "0 errors, 1 warning (React #185, pre-existing)") and the network summary (count of 4xx/5xx during the flow, each explained).

**Scenario (good).**

```text
console: 0 errors, 1 warning (React key, pre-existing, issue #902)
network: 14 requests, 0 4xx/5xx; one OPTIONS preflight expected for /api
log: no new entries above INFO during the flow
```

**Scenario (bad).**

```text
UI showed the dashboard fine
network panel (never opened): /api/session 401 twice, retries storming
support finds it three days later via customer reports
```

**Edge case.** For backend-only changes, "console" becomes service logs plus structured request logs; the equivalent duty is correlating the exercised requests with their log lines and status codes.

<a id="r-meta-27"></a>

### R-META-27: Exercise failure paths, not only success

**Severity:** Blocking. Specializes non-negotiable 5.

**Statement.**

- Agents MUST trigger the designed failure modes during verification: backend down, 401, 403, 404, 429, 5xx, timeout, offline, invalid input.
- Agents MUST NOT declare done from success-path evidence.
- Agents SHOULD verify the recovery experience: the message shown, the retry path, and the state left behind.
- An agent MAY use fault injection (proxy, mock server, kill switch) when real faults are impractical, and record the injection method.

**Rationale.** Failure paths are the majority of user-facing code and none of the demo. A flow that handles "backend down" gracefully is a design promise; only exercised evidence converts it from hope to fact. The states left behind after failure (drafts preserved, spinners cleared, carts intact) are exactly where data-loss incidents are born.

**Named violations.**

- `Sunny-Day-Ship` - only the success flow was ever run.
- `Untested-Offline` - the offline experience is a screenshot in the design file.
- `Retry-Never-Tested` - the retry button exists and has never been clicked under failure.
- `Half-State` - after a simulated 500, the UI is stuck mid-transition and nobody looked.

**Verification.** The note lists each triggered failure with its method (throttled network, stopped container, mock 429) and the observed recovery behavior per criterion.

**Scenario (good).**

```text
injected: stop payments container during checkout
observed: banner "payment service unavailable - your cart is saved",
retry button returns flow after restart; cart contents intact
```

**Scenario (bad).**

```text
happy path verified; first real outage shows a blank modal that
discards the filled address form
```

**Edge case.** Some failure modes cannot be safely injected (real data deletion, real money); verify their neighbors (the guard, the confirmation, the audit log) and disclose the untested core explicitly.

<a id="r-meta-28"></a>

### R-META-28: Measure performance where the change is hot

**Severity:** Major. Specializes non-negotiable 5.

**Statement.**

- Agents MUST measure before and after with a repeatable method for any change on a hot path (request handling, render loop, migration, export).
- Agents MUST NOT claim "faster" or "acceptable" without numbers and the measurement conditions.
- Agents SHOULD record environment, dataset size, and variance across runs.
- An agent MAY skip measurement when the change provably leaves the hot path untouched; the reasoning is recorded.

**Rationale.** Performance claims are the easiest to fake and the easiest to check. A number without a method is an opinion; a method without conditions is unreproducible; a single run is a coin flip. The before/after pair with conditions is the minimal honest artifact.

**Named violations.**

- `Faster-By-Vibes` - "optimized" with no measurement at all.
- `Microbench-Theater` - benchmarking a path the change did not touch.
- `Single-Run-Truth` - one lucky run promoted to a claim.
- `Empty-Bench` - the benchmark dataset is 3 rows; production is 3 million.

**Verification.** The note records: method and command, environment, dataset size, per-run numbers (at least 3), and the delta. The claim cites exactly these numbers.

**Scenario (good).**

```text
bench: wrk -t4 -c64 -d30s, staging, 1M-row table
before: p95 412ms / 410 / 418 ; after: p95 118ms / 121 / 117
change: added covering index (see EXPLAIN in evidence file)
```

**Scenario (bad).**

```text
"the query is much faster now"
(no command, no counts, no dataset - unreproducible opinion)
```

**Edge case.** Cold-start and warm-cache effects differ; state which one is measured. If the claim is about user-perceived latency, measure on the target device (R-META-29), not on the build machine.

<a id="r-meta-29"></a>

### R-META-29: Verify on the target device, browser, or platform

**Severity:** Major. Specializes non-negotiable 5.

**Statement.**

- Agents MUST verify changes touching UI or platform integration on at least one real target: device, browser version, or OS.
- Agents MUST NOT generalize from the dev environment to the targets.
- Agents SHOULD include the smallest supported viewport and the oldest supported browser (or OS version) in the check.
- An agent MAY rely on device-farm evidence for wide matrices, provided at least one run is inspected directly.

**Rationale.** The dev environment is the most forgiving machine the software will ever run on: fast, large, always online, current browser. Every class of surprise - keyboard behaviors, safe areas, vendor CSS, background limits, old-JS parsing - is invisible there and ordinary on a real target.

**Named violations.**

- `Desktop-Only` - mobile is "responsive CSS" and never actually run.
- `Emulator-Trust` - the emulator's always-on network stood in for a device.
- `Version-Blind` - the syntax used needs the newest browser; the matrix says two majors back.
- `Printer-Panic` - the print stylesheet never opened in a print preview.

**Verification.** The note names the targets used (e.g., "Chrome 126, Safari iOS 17 real device, 320px viewport") and the observation per target; unsupported targets are disclosed, not implied.

**Scenario (good).**

```text
targets: iPhone SE (real, iOS 17), Chrome 126 desktop, 320px viewport
observed: sticky footer overlaps CTA on SE -> fixed and re-verified
```

**Scenario (bad).**

```text
"it works" (dev laptop, 1440px, Chrome canary, fast wifi)
first tablet user: modal scrolls under the keyboard, CTA unreachable
```

**Edge case.** When no target is reachable (no device, no farm), the deliverable carries an explicit "verified on desktop Chrome only" line; matrix verification is claimed only from matrix evidence.

<a id="8-group-f-preserve-user-data-and-context"></a>

## 8. Group F: Preserve user data and context

Specializes non-negotiable 6 (Preserve the user's data and context). These rules govern the change's side effects on the people using it. They exist because data loss is irreversible, trust is slow to build, and the failure that wipes a draft never appears in a stack trace - only in a support ticket.

The four rules cover the four places user context lives: in-progress input (30), addresses and links (31), destructive operations (32), and stored data (33). Blocking severity is uniform here: unlike style or scope rules, these cannot be fixed by a follow-up commit once the harm exists.

<a id="r-meta-30"></a>

### R-META-30: Never destroy user input or drafts as a side effect

**Severity:** Blocking. Specializes non-negotiable 6.

**Statement.**

- Agents MUST preserve user-entered text, selections, uploads, and unsaved state across navigation, validation failures, retries, and unrelated errors.
- Agents MUST NOT clear a form, draft, filter, or selection as a side effect of something the user did not ask to reset.
- Agents SHOULD persist long-lived input (autosave or local draft) when the entry session is long or the content expensive to recreate.
- An agent MAY clear state only after an explicit user action that names the consequence, with undo where feasible.

**Rationale.** The worst product sentence is "your work was lost". Every redesign, refactor, and error-path change is a chance to introduce it, and it usually survives all testing because tests do not type into forms for ten minutes and then hit a validation error.

**Named violations.**

- `Error-Wipes-Form` - validation failure re-renders the form empty.
- `Navigation-Amnesia` - going back loses the wizard's completed steps.
- `Refresh-Loss` - a reload discards the draft; the save button was never autosaving.
- `Filter-Forget` - a failed fetch resets the user's filters and pagination.

**Verification.** Manual or scripted pass: fill the form, trigger each failure mode (invalid submit, network drop, back navigation, refresh where sensible), and observe that input survives; quote observations in the note.

**Scenario (good).**

```text
submit with missing phone -> inline error, all 12 fields still filled
draft autosaved at keystroke debounce; refresh restores content
```

**Scenario (bad).**

```text
invalid submit -> form.reset() in the error handler
the applicant's 40-minute essay is gone; ticket, refund, churn
```

**Edge case.** Legal or policy resets (a session must end, a payment form must re-issue a token) can require clearing state; then the user is warned beforehand, the data is preserved where policy allows, and the constraint is cited in the note.

<a id="r-meta-31"></a>

### R-META-31: Keep links, routes, and filters stable

**Severity:** Blocking. Specializes non-negotiable 6.

**Statement.**

- Agents MUST keep existing URLs, deep links, and query parameters working, or redirect them explicitly.
- Agents MUST NOT break bookmarked states (filters, tabs, pagination, sort) silently.
- Agents SHOULD document required redirects when routes move, and implement them in the same change.
- An agent MAY retire a URL only with a plan: working redirect, user communication, and a sunset date.

**Rationale.** URLs are user-facing API. They are bookmarked, emailed, embedded in docs, indexed by search engines, and stored in tickets. A refactor that "just renames routes" breaks all of it invisibly - the product still works from the home page, so every check stays green while the links rot.

**Named violations.**

- `Link-Rot-By-Refactor` - routes renamed without redirects.
- `State-Not-In-URL` - filters live only in component state; reload resets everything.
- `Silent-Redirect-Drop` - an old redirect chain was removed and nobody noticed.
- `Param-Rebrand` - renaming query parameters without accepting the old names.

**Verification.** The note lists the route/param changes with their redirect or compatibility behavior; a curl pass over the before/after URL samples shows the old links resolving.

**Scenario (good).**

```text
old: /reports?year=2025&team=8
new router keeps the param names; /r/2025 redirects to /reports?year=2025
curl -sI old-link -> 301 -> /reports?year=2025 (200)
```

**Scenario (bad).**

```text
new SPA replaces /reports with /insights; old links now 404
support inbox fills with "my bookmark is broken"
```

**Edge case.** When a URL genuinely must die (legal removal, security), the record shows the decision, the redirect target for a transition period, and the stakeholders notified; "we renamed it" is not a plan.

<a id="r-meta-32"></a>

### R-META-32: Make destructive operations reversible or confirmed

**Severity:** Blocking. Specializes non-negotiable 6.

**Statement.**

- Agents MUST gate irreversible operations behind explicit confirmation and, where feasible, a recovery window: undo, trash, soft delete, retention period.
- Agents MUST NOT bind destructive actions to easy gestures (single click on a list row, swipe) without an undo path.
- Agents SHOULD log destructive operations with actor, scope, and timestamp for forensics.
- An agent MAY auto-confirm an operation only when reversal is provably complete (restore with full fidelity is implemented and tested).

**Rationale.** Destruction is the one product behavior users cannot experiment with safely, so its safety must be structural, not attentive. Confirmation buys a second look; reversibility buys forgiveness for everything the confirmation missed; the log buys recovery when both fail.

**Named violations.**

- `One-Click-Wipe` - "delete all" fires with no confirm and no undo.
- `No-Undo` - confirmation exists but recovery does not; the confirm is security theater.
- `Unlogged-Purge` - records vanish with no audit trail of who or what.
- `Gesture-Trap` - a destructive action sits where the daily gesture lives.

**Verification.** The note shows: the confirmation interaction exercised, the undo/recovery path exercised (or its absence disclosed), and the audit entry produced by one destructive run.

**Scenario (good).**

```text
click "Delete project" -> dialog names scope + type-to-confirm name
project moves to trash, 30-day restore; audit row {actor, scope, ts}
```

**Scenario (bad).**

```text
settings page: "Reset workspace" button, one click, no dialog
300 shared notes gone; no log; no restore; on-call improvises
```

**Edge case.** In admin and ops tooling the temptation is the inverse: bulk operations with no confirmation "because operators are professionals". The rule still holds - the operator's typo is the user's outage - but the confirmation can be batch-shaped (dry-run output, count summary) rather than modal-shaped.

<a id="r-meta-33"></a>

### R-META-33: Migrate, never drop, user data in schema changes

**Severity:** Blocking. Specializes non-negotiable 6.

**Statement.**

- Agents MUST write forward migrations that preserve data; risky shape changes use expand-then-contract (add new, backfill, then remove old).
- Agents MUST NOT ship a migration that silently nulls, truncates, casts away, or drops data-bearing columns.
- Agents SHOULD rehearse the migration on a staging copy and record row counts and checksums before and after.
- An agent MAY batch large backfills and make them resumable, with the batch size and resume key recorded.

**Rationale.** The migration is the single most irreversible artifact in a change: it runs once, against the only copy of the truth, often under time pressure. Every "temporary" data-destroying shortcut in a migration has ended someone's weekend; the expand-then-contract shape exists so the destructive step happens last, rehearsed, and optional.

**Named violations.**

- `Drop-And-Hope` - dropping a column because "nothing uses it anymore".
- `Truncate-For-Speed` - shortening a text column to "save space".
- `Cast-And-Pray` - changing a column type and letting invalid rows become NULL.
- `Unrehearsed-Backfill` - the backfill runs first time in production.

**Verification.** The migration file is reviewed for every destructive statement; the note records the rehearsal: staging dataset, counts before/after, duration, and lock impact.

**Scenario (good).**

```text
step 1: add phone_normalized (nullable)
step 2: resumable backfill, 10k rows/batch, idempotent
step 3 (next release): make NOT NULL, drop phone_raw after reads move
rehearsed on staging copy: 1,204,551 rows in = 1,204,551 rows out
```

**Scenario (bad).**

```text
ALTER TABLE users ALTER COLUMN phone TYPE varchar(10);
"it ran fine" -> all international numbers silently truncated
```

**Edge case.** Genuinely dead data can be retired, but retirement is a data decision with an owner and a legal review, not a migration convenience; the record names the decision, not just the DROP.

<a id="9-group-g-secure-by-default"></a>

## 9. Group G: Secure by default

Specializes non-negotiable 7 (Secure by default). These rules govern the change's resistance to hostile input and environments. They exist because security failures are silent by construction - the system works perfectly for the honest user while quietly serving everyone else.

The four rules follow the data: validate it where it enters (34), authorize it where it is served (35), keep its secrets (36), and control the code that processes it (37). The full gate checklist and report format live in the Security Gate (see [quality-gates.md](../quality-gates.md)); the rules below are the per-change minimum.

<a id="r-meta-34"></a>

### R-META-34: Validate input at the trust boundary

**Severity:** Blocking. Specializes non-negotiable 7.

**Statement.**

- Agents MUST validate and normalize every input that crosses a trust boundary: HTTP body, query, headers, file upload, queue message, webhook, third-party callback.
- Agents MUST NOT treat client-side validation as a security control.
- Agents SHOULD encode output for its sink: HTML, SQL, shell, URL, log - separately from input validation.
- An agent MAY accept third-party payloads only after schema validation with size and rate limits.

**Rationale.** The trust boundary is where the code stops meeting users and starts meeting adversaries. Validation at that boundary is the one control that cannot be delegated to the client, and output encoding is the one control that cannot be merged into it - each sink needs the escaping appropriate to it, not a general "sanitize" pass.

**Named violations.**

- `Client-Only-Validation` - the API trusts the form's own checks.
- `Sink-Naked` - user text interpolated into HTML, SQL, or a shell string unencoded.
- `Schema-Hopeful` - the payload "usually" matches the expected shape.
- `Header-Trusting` - identity or tenant taken from a client-set header.

**Verification.** The diff review traces each new input from its boundary to its sink, showing the validation and the encoding; a hostile-input probe (script tag in a text field, quote in a query) is exercised against the endpoint.

**Scenario (good).**

```ts
const parsed = createReminderSchema.safeParse(req.body); // zod, at route
if (!parsed.success) return res.status(422).json({ code: "invalid" });
// sink: ORM parameterized query; HTML rendering auto-escapes
```

**Scenario (bad).**

```ts
const title = req.body.title;            // unvalidated
db.query(`INSERT ... ('${title}')`);     // ' -> SQL injection
```

**Edge case.** Some inputs are intentionally rich (HTML email, markdown, formula fields); then validation means sanitization to an allowlist at the sink, with the sanitizer named and its bypass list understood - not a hand-rolled regex.

<a id="r-meta-35"></a>

### R-META-35: Enforce authorization on the server

**Severity:** Blocking. Specializes non-negotiable 7.

**Statement.**

- Agents MUST check authorization server-side for every protected resource and action introduced or touched.
- Agents MUST NOT treat hidden UI (disabled button, hidden menu) as access control.
- Agents SHOULD test IDOR explicitly: user A requesting user B's object id gets 403/404, not the object.
- An agent MAY cache authorization decisions only with a documented invalidation path.

**Rationale.** The client is in the adversary's hands; every request it sends is arbitrary by definition. Server-side authorization is the only point where the decision can be enforced, and object-level checks (does this user own this row?) are the ones most often forgotten in new endpoints, because role checks feel like enough.

**Named violations.**

- `Hidden-Button-Security` - the admin action is "protected" by being invisible.
- `IDOR-Alley` - /api/invoices/{id} has no ownership check.
- `Client-Claims-Trust` - userId taken from the request body or a client JWT claim without server verification.
- `Scope-Blur` - a token valid for read is accepted for write.

**Verification.** For each new endpoint, the note names the authorization check and shows the probe: two accounts, cross-request, expected refusal; collection endpoints show the scope filter in the query, not in the client.

**Scenario (good).**

```python
inv = get_invoice_for_org(invoice_id, org=request.org)  # scoped query
if inv is None: raise HTTPException(404)   # no cross-org leak
```

**Scenario (bad).**

```python
inv = db.get(Invoice, invoice_id)   # any authenticated user, any id
# frontend hides the URL for other orgs "so nobody finds it"
```

**Edge case.** Public-by-design resources still need the decision recorded (who is public, what fields, revocation path) - "it is public" without a record is an unreviewed authorization decision, not the absence of one.

<a id="r-meta-36"></a>

### R-META-36: Keep secrets out of code, logs, and samples

**Severity:** Blocking. Specializes non-negotiable 7.

**Statement.**

- Agents MUST load secrets from environment or a secret manager; credentials MUST NOT appear in source, fixtures, samples, or documentation.
- Agents MUST NOT log tokens, credentials, cookies, or personal data - not even at debug level.
- Agents SHOULD scan the diff and recent history with a secret scanner before handoff.
- An agent MAY log secret presence metadata (key id, length, hash prefix) instead of values.

**Rationale.** A secret in code is a secret in every clone, fork, backup, and CI log forever; rotation is expensive and incomplete. Logs are copied to aggregators, tickets, and third parties as a matter of course, so a "temporary debug log of the token" is a disclosure with extra steps.

**Named violations.**

- `Committed-Key` - the API key lives in a config file that ships.
- `Log-The-Token` - the auth header is printed on request failure.
- `Sample-With-Real-Data` - a real customer row in an example fixture.
- `Url-Key` - credential placed in a query string (ends up in access logs).

**Verification.** The scanner output is quoted in the security note; the log-review pass during verification (R-META-26) shows no token-bearing lines; example files use obvious placeholders from the project's convention.

**Scenario (good).**

```python
key = os.environ["STRIPE_KEY"]           # from env
log.info("payment created", extra={"key_id": key_id_of(key)})  # id only
```

**Scenario (bad).**

```python
STRIPE_KEY = "sk_live_9f2..."   # committed
logger.debug(f"auth header: {headers['authorization']}")  # logged
```

**Edge case.** When a secret is discovered committed, remediation is rotation first, history rewrite second, and disclosure per policy - in that order. Deleting the file from HEAD is none of these.

<a id="r-meta-37"></a>

### R-META-37: Pin, minimize, and scan third-party code

**Severity:** Major. Specializes non-negotiable 7.

**Statement.**

- Agents MUST pin third-party versions (lockfile or exact pins) and apply integrity checks to browser-loaded scripts where supported.
- Agents MUST NOT load more third-party code than the feature needs (tags, SDKs, trackers, fonts).
- Agents SHOULD run a dependency vulnerability scan on the changed dependency set and attach the result.
- An agent MAY ship with a known, unfixed vulnerability only as a recorded risk acceptance with exploitability reasoning and a tracking issue.

**Rationale.** Third-party code executes with the full privileges of the application, arrives through a supply chain the team does not control, and updates itself whenever versions float. Pinning, minimization, and scanning are the three controls that keep that exposure deliberate rather than accidental.

**Named violations.**

- `Latest-Tag-Trust` - unpinned installs; every build is a new supply-chain roll.
- `Script-Sprawl` - five analytics snippets and two font CDNs for one landing page.
- `Scan-Never-Run` - the audit command exists and is never executed.
- `Sri-Missing` - CDN script with no integrity attribute in a security-sensitive page.

**Verification.** The note quotes the scan summary for the touched lockfile; the page's third-party list matches the feature's documented needs; new browser scripts carry integrity/crossorigin attributes where supported.

**Scenario (good).**

```text
lockfile: date-fns 3.6.0 (pinned)
scan: npm audit --omit=dev -> 0 high/critical
page scripts: app.js (self), analytics.min.js (pinned + SRI)
```

**Scenario (bad).**

```html
<script src="https://cdn.example.com/widget.js"></script>  <!-- any version can change -->
npm install (no lockfile commit) -> CI builds differ weekly
```

**Edge case.** Some registries and CDNs do not support integrity attributes; the substitute controls are subresource pinning by URL version and CSP allowlisting, and their absence is a finding either way.

<a id="10-group-h-legible-failure"></a>

## 10. Group H: Legible failure

Specializes non-negotiable 8 (Make failure legible). These rules govern what the system says when things go wrong. They exist because failure messages are the product's only voice in its worst moments, and because silent swallowing of errors is how small defects grow into outages unnoticed.

The three rules split the audience: 38 governs what users read, 39 governs what the code does with caught failures, and 40 governs the direction the system leans when evidence is ambiguous. Legibility is also a debugging accelerator: every honest error message is pre-collected evidence for the next investigation.

<a id="r-meta-38"></a>

### R-META-38: Errors say what happened, why, and what to do next

**Severity:** Major. Specializes non-negotiable 8.

**Statement.**

- Agents MUST write user-facing errors with three parts: what happened, the likely cause stated in user terms, and the next action available.
- Agents MUST NOT show raw exception text, stack fragments, or bare codes alone to users.
- Agents SHOULD pair each user-facing message with a correlation id and log the technical detail behind that id.
- An agent MAY use short codes plus a maintained catalog when localization or support volume demands it; the catalog is part of the deliverable.

**Rationale.** An error that explains itself is recoverable by the user and diagnosable by support without reproduction. An error that only says "Something went wrong" manufactures a support ticket for every occurrence and hides whether the cause was the user's input, the network, or the system.

**Named violations.**

- `Error-0000x` - a bare code with no human text and no catalog entry.
- `Trace-To-User` - the exception object is stringified into the UI.
- `Next-Step-Missing` - the message describes the failure but offers no action.
- `Blame-Void` - "invalid input" with no indication which field or why.

**Verification.** For each new error path, trigger it and read the message as a user: does it answer what/why/next? The log line behind it carries the correlation id shown on screen.

**Scenario (good).**

```text
UI: "Payment declined by your bank (code PM-402). No charge was made.
     Try another card or contact your bank. Ref: pay_88f2."
log: pay_88f2 -> gateway 402 customer_declined, card ****4242
```

**Scenario (bad).**

```text
UI: "Error: TypeError: Cannot read properties of undefined (reading 'id')"
user screenshot; support has nothing to search for
```

**Edge case.** Security-sensitive failures (auth, authorization) deliberately keep the cause vague for users ("invalid credentials" for both wrong password and missing account) while logging precisely; vagueness there is a control, not a violation - the record says so.

<a id="r-meta-39"></a>

### R-META-39: Never swallow a failure silently

**Severity:** Major. Specializes non-negotiable 8.

**Statement.**

- Agents MUST handle or propagate every caught error; an empty catch requires a comment naming the ignored error and why it is safe to ignore.
- Agents MUST NOT use catch-all blocks that convert any failure into a default value or a no-op.
- Agents SHOULD surface swallowed errors to logs or metrics with context, so degradation is observable.
- An agent MAY intentionally ignore specific, named errors (for example AbortError on cancelled fetches) - the specificity is the point.

**Rationale.** A silently swallowed failure converts a loud, fixable bug into a quiet wrong answer. The system keeps running - which feels like resilience - while its state diverges from its reports. Most "mysterious" data inconsistencies begin as an empty catch someone wrote on a Friday.

**Named violations.**

- `Empty-Catch` - `catch (e) {}` with not even a comment.
- `Default-On-Error` - every exception becomes `return null` / `[]` / `false`.
- `Promise-Without-Catch` - a floating promise whose rejection nobody observes.
- `Log-And-Continue-Everywhere` - every failure logs one unread line and proceeds as if it did not happen.

**Verification.** Diff review: every catch clause either rethrows, converts to a legible error, or names its exception and reason inline; a grep for empty catch blocks over the diff returns nothing.

**Scenario (good).**

```ts
try { await saveDraft(text); }
catch (err) {
  if (err.name === "AbortError") return;   // user navigated away: expected
  metrics.count("draft_save_failed");
  toast("Draft not saved - will retry when online");
  throw err;                                // surface, do not hide
}
```

**Scenario (bad).**

```ts
try { await saveDraft(text); } catch (e) {}
// UI keeps working; every save since Tuesday has failed
```

**Edge case.** Best-effort side channels (telemetry, caches) legitimately ignore failures to protect the main path; then the ignore is narrow (specific error), measured (a counter), and documented at the site - all three, or it is swallowing.

<a id="r-meta-40"></a>

### R-META-40: Fail closed on ambiguous security or data conditions

**Severity:** Blocking. Specializes non-negotiable 8.

**Statement.**

- Agents MUST deny, reject, or halt by default when authorization, integrity, or data validity is ambiguous.
- Agents MUST NOT default to allow, skip, or proceed when security-relevant input fails to parse or verify (signature, token, schema, checksum).
- Agents SHOULD record fail-closed events with enough context to diagnose, without logging sensitive material (see R-META-36).
- An agent MAY fail open only on non-security, non-destructive convenience paths, with the rationale recorded at the branch.

**Rationale.** Ambiguity in a security decision is adversarially explorable: whatever the lenient branch accepts becomes the attacker's template. Fail-closed turns "the system was unsure" into a safe outcome plus a diagnosable event, instead of an unsafe outcome plus an incident.

**Named violations.**

- `Default-Allow` - the permission check fails open when the lookup errors.
- `Parse-Fail-Proceed` - an unparseable webhook body is processed anyway "if fields are present".
- `Silent-Open` - verification failure treated as verification success because the code path was shorter.
- `Try-Both-Paths` - on ambiguity, execute the privileged action and see.

**Verification.** For each security-relevant branch in the diff, inject the ambiguity (malformed token, missing claim, broken signature) and observe denial plus a diagnostic record; quote both in the note.

**Scenario (good).**

```python
try: payload = verify_signature(raw, secret)
except SignatureError as e:
    log.warning("webhook rejected", extra={"reason": str(e)})
    return Response(status=403)      # closed, recorded, diagnosable
```

**Scenario (bad).**

```python
try: payload = verify_signature(raw, secret)
except: payload = json.loads(raw)    # process unsigned data anyway
```

**Edge case.** Availability-critical, read-only, non-sensitive paths may justify fail-open (a broken feature flag should not take down a page). The justification lives beside the branch, names what is at risk, and gets revisited in review - fail-open is a decision, never a default.

<a id="11-group-i-record-decisions"></a>

## 11. Group I: Record decisions

Specializes non-negotiable 9 (Record decisions). These rules govern the durability of the task's reasoning. They exist because a decision without a recorded rationale will be relitigated - usually by someone with less context and more confidence.

The three rules separate what to record (41), when to expect the record to change (42), and where the record feeds back into the process (43). Records live where the code lives: the PR description, the ADR directory, or the working note archived with the task.

<a id="r-meta-41"></a>

### R-META-41: Record the decision, the options, and the rationale

**Severity:** Major. Specializes non-negotiable 9.

**Statement.**

- Agents MUST record significant decisions with the alternatives considered and the reason the chosen option won.
- Agents MUST NOT leave the rationale in chat history or in the agent's head.
- Agents SHOULD store decisions where the code lives: PR description, ADR file, or the task's archived working note.
- An agent MAY keep the record brief: one paragraph per option plus a verdict; length is not rigor.

**Rationale.** The record's audience is the future reviewer and the future re-decider. Options recorded prove the choice was a decision rather than a default; rationale recorded lets the next person test the reasoning against changed conditions instead of guessing it.

**Named violations.**

- `Chat-Only-Rationale` - the reasoning exists in a conversation nobody can search.
- `Option-Less-Record` - "we use X" with no alternatives shown.
- `Decision-In-Meeting` - the whiteboard moment never reached any artifact.
- `Rationale-Rot` - the record exists but no longer matches the code it explains.

**Verification.** For each significant choice in the task, an artifact outside the conversation names the options and the verdict; the note lists where each record lives.

**Scenario (good).**

```text
ADR-019: reminders stored as rows, not cron entries
options: rows (queryable, migration needed) / cron per user (simple,
100k users = 100k jobs) / external queue (new dependency)
verdict: rows; revisit if reminder fan-out exceeds one DB (see ADR link)
```

**Scenario (bad).**

```text
PR: "switched to rows because it is better"
(no options, no reason; six months later someone relitigates from zero)
```

**Edge case.** Trivial decisions do not need records; the threshold is consequence and reversal cost. A naming choice may pass unrecorded; a data model choice cannot. When unsure, one line in the PR description is cheaper than relitigation.

<a id="r-meta-42"></a>

### R-META-42: State what would change the decision

**Severity:** Major. Specializes non-negotiable 9.

**Statement.**

- Agents MUST record, next to each significant decision, the evidence or condition that would reverse it.
- Agents MUST NOT present decisions as permanent truths.
- Agents SHOULD set a concrete review trigger: a scale threshold, a new requirement class, an incident type, or a date.
- An agent MAY give time-bound choices an explicit expiry date and note who reviews at expiry.

**Rationale.** "What would change my mind" is the difference between a position and a principle. It converts the record from a monument into a live hypothesis, and it gives the future reviewer something testable: they check the trigger condition, not their taste against yours.

**Named violations.**

- `Eternal-Decision` - the record has no trigger; revisiting feels like betrayal.
- `No-Trigger` - "we will review if needed" with no definition of needed.
- `Review-Never` - a review date that arrives and passes unnoticed.
- `Vague-Trigger` - "if it gets slow" without a number.

**Verification.** Each decision record contains a "changes if" line with a testable condition; the reflection step (Gate 7) checks whether any trigger fired during the task.

**Scenario (good).**

```text
decision: single Postgres for reminders.
changes if: read p95 > 200ms at current write rate, or a second
team needs isolated schemas -> then evaluate read replicas first.
review: 2026-06 quarterly perf review.
```

**Scenario (bad).**

```text
decision: single Postgres. "this is fine for now" (forever).
```

**Edge case.** Reversible, low-cost decisions may carry a cheap trigger ("changes if anyone needs X"); the obligation scales with irreversibility. The one forbidden shape is a decision with no reversible path and no trigger.

<a id="r-meta-43"></a>

### R-META-43: Update the checklist or skill when a gap is found

**Severity:** Advisory. Specializes non-negotiable 9.

**Statement.**

- When a task reveals a missing check, agents MUST add it to the relevant checklist, rule, or skill file rather than relying on memory.
- Agents MUST NOT leave the lesson only in the task's summary.
- Agents SHOULD phrase additions as checks: testable, small, and consistent with the existing format.
- An agent MAY batch infrequent gaps into a periodic review; the batch item is recorded with a date.

**Rationale.** The cheapest place to prevent a recurring failure is the artifact the next session reads first. Memory-based lessons evaporate at handoff; checklists compound. A gap that recurs three times was a gap the process could have closed after the first.

**Named violations.**

- `Memory-Checklist` - "I will remember to check that next time."
- `Recurring-Surprise` - the same class of defect found again because the lesson never landed.
- `Checklist-Bloat` - every near-miss becomes a permanent gate; the checklist stops being read.
- `Orphan-Lesson` - the note is written in a file nobody opens during the task.

**Verification.** The reflection step names the gap and the artifact it entered, or the batch item that will absorb it; the addition reads as a check, not as prose.

**Scenario (good).**

```text
gap found: export breaks on timezone-less datetimes.
update: Gate 4 checklist + "timestamps carry explicit offset in
exports (see incident 2026-02-11)". One line, testable.
```

**Scenario (bad).**

```text
retro: "remember: timezones!" (no artifact changed)
same bug ships again in the next export feature
```

**Edge case.** Not every lesson belongs in a checklist: single-environment quirks belong in project notes, not global gates. The judgment is whether the next task could plausibly hit the same gap; if no, record it as project knowledge instead.

<a id="12-group-j-stop-on-sufficient-evidence"></a>

## 12. Group J: Stop on sufficient evidence

Specializes non-negotiable 10 (Stop when the evidence is sufficient). These rules govern the end of the task. They exist because both exit errors are expensive: shipping on insufficient evidence ships the failure to users, while investigating past convergence burns the budget the next task needed.

The two rules cover the two directions of stopping: 44 stops execution when the criteria are met and verified, 45 stops investigation when the evidence about a cause converges. Both convert stopping from a feeling into a condition someone else can check.

<a id="r-meta-44"></a>

### R-META-44: Stop when the acceptance criteria are met and verified

**Severity:** Major. Specializes non-negotiable 10.

**Statement.**

- Agents MUST stop the task when every acceptance criterion has evidence, and hand over: ship, report, or await instruction.
- Agents MUST NOT continue polishing past the criteria without new scope from the user.
- Agents SHOULD run the quality gates one final time instead of more edits when tempted to keep going.
- An agent MAY present follow-up opportunities as options; unrequested work is not an option, it is a violation.

**Rationale.** Past the criteria, every additional edit adds review cost and regression risk while the definition of done no longer covers what is being done. Momentum feels like diligence, but unverifiable polish is how a verified change becomes an unverified one three edits later.

**Named violations.**

- `Polish-Loop` - refactoring names and comments after all criteria are green.
- `Scope-Ghost` - "one more improvement" that was never requested or defined.
- `Done-But-Not-Shipped` - the work is finished and never reported or delivered.
- `Green-Then-Tinker` - post-verification edits that invalidate the evidence without re-running it.

**Verification.** The final report maps each criterion to its evidence and stops there; any change made after the last verification run is listed with its re-verification status.

**Scenario (good).**

```text
AC-1..AC-4 all verified. Report sent with evidence table.
options offered: pagination tuning (not started), i18n pass (needs
design input). No further edits without direction.
```

**Scenario (bad).**

```text
ACs verified -> "while I'm at it" cache rewrite -> no re-verify
-> handoff: "it all works" (the last 3 edits are untested)
```

**Edge case.** When verification itself fails late, stopping means reporting the failure honestly, not exiting silently. The rule mandates a stop at evidence sufficiency - including evidence of incompletion.

<a id="r-meta-45"></a>

### R-META-45: Stop investigating when evidence converges

**Severity:** Major. Specializes non-negotiable 10.

**Statement.**

- Agents MUST stop root-cause work when the evidence consistently supports one cause and a testable fix exists.
- Agents MUST NOT keep digging for a deeper or more elegant cause once the criteria and evidence are satisfied.
- Agents SHOULD record residual uncertainty and the monitoring that would catch a wrong call.
- An agent MAY continue investigating only when the fix fails verification or the evidence diverges; both conditions justify the extra pass.

**Rationale.** Root-cause analysis has a stopping condition: convergence. Past it, extra digging does not reduce risk - it burns budget, delays the fix, and often finds a second, unrelated "cause" that muddies the record. The confidence that justifies stopping comes from the evidence matching, not from the absence of alternatives.

**Named violations.**

- `Rabbit-Hole` - the fifth hypothesis after the first one already explained every observation.
- `Elegance-Hunt` - rejecting a working fix because a prettier cause might exist.
- `Convergence-Denial` - "but what if there are two bugs?" as a reason to delay a verified fix.
- `Fix-Verification-Loop` - the fix works but investigation continues anyway.

**Verification.** The debugging note shows the converging evidence listed (each observation mapped to the cause), the fix attempt, and - if uncertainty remains - the residual risk and its monitor.

**Scenario (good).**

```text
evidence: repro only on Safari, stack points to onPaste handler,
   minimal repro in isolation, fix passes suite.
stop: ship fix; residual: IE-specific paste paths untested ->
   monitor paste-error telemetry for a week.
```

**Scenario (bad).**

```text
fix verified, but agent rewrites the event system "to really know"
-> three days lost, review burden doubles, fix still the same
```

**Edge case.** High-blast fixes (migrations, security patches) justify an extra convergence pass: a second, independent line of evidence before acting. The trigger is blast radius, recorded in the note - not anxiety, which is unrecordable and unlimited.

<a id="13-rule-to-gate-mapping"></a>

## 13. Rule-to-gate mapping

The seven quality gates in [quality-gates.md](../quality-gates.md) are the task-level contract; the rules in this catalog are the clause-level evidence behind them. This section maps both directions: which gates each rule supports (for rule authors and auditors) and which rules a gate depends on (for gate checkers).

<a id="13-1-rule-to-gates"></a>

### 13.1 Rule to gates

| Rule | Gates | How the gate uses it |
| --- | --- | --- |
| R-META-01 | 3, 4 | Implementation reads before edits; Verification can name covered callers. |
| R-META-02 | 1, 4 | Definition risks are baseline-aware; Verification separates pre-existing from new failures. |
| R-META-03 | 2, 3 | Design blast radius is explicit; Implementation diff matches the declared surface. |
| R-META-04 | 3 | Implementation conforms to conventions; lint evidence is clean. |
| R-META-05 | 1, 4 | Definition of a bug task cites evidence; Verification reproduces it. |
| R-META-06 | 1 | Definition questions are repository-resolved first. |
| R-META-07 | 1 | Gate 1's outcome statement exists and is observable. |
| R-META-08 | 1, 4 | Definition criteria are numbered and checkable; Verification cites them. |
| R-META-09 | 1, 2, 3 | Scope and non-goals explicit; Design and Implementation stay inside them. |
| R-META-10 | 1, 7 | Definition risks listed; Reflection reconciles them with outcomes. |
| R-META-11 | 1, 4 | First testable slice named; Verification starts with its check. |
| R-META-12 | 1, 7 | Definition survives scope changes; Reflection records the revisions. |
| R-META-13 | 2 | Design chooses smallest sufficient structure with the constraint named. |
| R-META-14 | 3 | Implementation diff is single-intent. |
| R-META-15 | 2 | Design shows two concrete uses before abstraction. |
| R-META-16 | 2 | Design records the boring option considered. |
| R-META-17 | 2, 5 | Design justifies dependencies; Security scan covers them. |
| R-META-18 | 3, 4 | Implementation leaves no scaffolding; Verification diff is clean. |
| R-META-19 | 4 | Verification tests assert observables. |
| R-META-20 | 4 | Verification exercises boundaries per criterion. |
| R-META-21 | 4 | Verification shows the red-to-green sequence for fixes. |
| R-META-22 | 4 | Verification proves test sensitivity by mutation. |
| R-META-23 | 4 | Verification data is shaped like production. |
| R-META-24 | 3, 4 | Implementation fixes causes; Verification shows no weakened checks. |
| R-META-25 | 4 | Gate 4's "application was run" is satisfied with recorded runs. |
| R-META-26 | 4 | Logs/console/network inspection is quoted, not asserted. |
| R-META-27 | 2, 4 | Design names failure modes; Verification exercises them. |
| R-META-28 | 4 | Performance measured with method and conditions where hot. |
| R-META-29 | 4 | Real-target verification recorded where UI or platform changed. |
| R-META-30 | 3, 4 | Implementation preserves input on error paths; Verification proves it. |
| R-META-31 | 3, 6 | Implementation keeps routes stable; Release includes redirects. |
| R-META-32 | 3, 6 | Implementation gates destructive ops; Release tests recovery. |
| R-META-33 | 3, 6 | Implementation migrates safely; Release rehearses on staging. |
| R-META-34 | 5 | Security gate validates every boundary crossing. |
| R-META-35 | 5 | Security gate shows server-side authorization per endpoint. |
| R-META-36 | 5 | Security gate finds no secrets in code or logs. |
| R-META-37 | 5, 6 | Security pins and scans; Release ships pinned artifacts. |
| R-META-38 | 3, 4 | Implementation error states carry what/why/next; Verification reads them. |
| R-META-39 | 3 | Implementation has no silent catches. |
| R-META-40 | 5 | Security gate confirms fail-closed on ambiguity. |
| R-META-41 | 2, 7 | Design records the decision; Reflection archives it. |
| R-META-42 | 7 | Reflection states what would change the decision. |
| R-META-43 | 7 | Reflection updates the checklist or skill. |
| R-META-44 | 6, 7 | Release go/no-go uses criterion evidence; Reflection closes the task. |
| R-META-45 | 4, 7 | Verification stops at converged evidence; Reflection records residuals. |

<a id="13-2-gate-to-rules"></a>

### 13.2 Gate to primary rules

| Gate | Primary rules | Waiver authority |
| --- | --- | --- |
| 1 Definition | 05, 06, 07, 08, 09, 10, 11, 12 | Task owner records it in the working note. |
| 2 Design | 03, 09, 13, 15, 16, 17, 27, 41 | Reviewer records it next to the decision. |
| 3 Implementation | 01, 03, 04, 14, 18, 24, 30, 38, 39 | Reviewer records it in the PR description. |
| 4 Verification | 01, 02, 19, 20, 21, 22, 23, 25, 26, 27, 28, 29, 45 | None: missing verification is reported as not verified, never waived. |
| 5 Security | 17, 34, 35, 36, 37, 40 | None: violations are disclosed at the top of the report. |
| 6 Release | 31, 32, 33, 37, 44 | Release owner records it in the go/no-go note. |
| 7 Reflection | 10, 12, 41, 42, 43, 44, 45 | None: skipping reflection is itself a finding. |

<a id="13-3-reading-the-mapping"></a>

### 13.3 Reading the mapping

Three asymmetries in the table are worth noticing. First, Gate 4 (Verification) draws on the most rules because it is the gate where false claims are cheapest to make; its checklist is effectively the union of Groups D and E. Second, Gates 4, 5, and 7 accept no waivers - the mapping encodes that a claim without evidence, a security hole, and a skipped reflection are the three failures that poison everything downstream. Third, every rule feeds at least one gate, which is the catalog's guarantee that a session compliant with the rules will find no surprises at gate time: the evidence the gates ask for is produced as a byproduct of following the rules, not assembled retrospectively.
