# Evidence and verification methods

Every quality gate in this skill family asks for evidence, and most verification failures are not failures of effort - they are failures of specificity. A session runs the tests, looks at a screen, glances at a dashboard, and then writes "verified" over a claim that evidence never supported. This file defines the vocabulary that makes such drift impossible to hide: seven claim types with the evidence each one requires, nine collection methods with procedures and failure points, a five-level quality ranking for evidence, an honest reporting format with three verdicts, and the anti-patterns that turn measurement into decoration.

The file is the companion named by the [non-negotiables catalog](../rules/agent-non-negotiables-catalog.md) Group E and used by the [context workflows](../workflows/context-and-session-management.md) for tier labels and honest reporting. The gates decide that evidence must exist; this file decides what counts, how to collect it, and how to report it when it is missing.

<a id="table-of-contents"></a>

## Table of contents

- [1. Purpose, scope, and the life of a claim](#1-purpose-scope-and-the-life-of-a-claim)
- [2. The claim taxonomy and required evidence](#2-the-claim-taxonomy-and-required-evidence)
- [3. The evidence quality ranking](#3-the-evidence-quality-ranking)
- [4. The honest reporting format](#4-the-honest-reporting-format)
- [5. Collection methods](#5-collection-methods)
- [6. Decision tables](#6-decision-tables)
- [7. Anti-evidence patterns](#7-anti-evidence-patterns)
- [8. Worked claim-to-evidence chains](#8-worked-claim-to-evidence-chains)
- [9. Cross-references](#9-cross-references)
- [10. Verification recipes by task type](#10-verification-recipes-by-task-type)
- [11. Frequently asked verification questions](#11-frequently-asked-verification-questions)
- [12. Making verification stick](#12-making-verification-stick)
- [13. The verification session, hour by hour](#13-the-verification-session-hour-by-hour)
- [14. Glossary](#14-glossary)
- [15. Closing](#15-closing)
- [16. Method selection: the task-to-claims flow](#16-method-selection-the-task-to-claims-flow)
- [17. Verification in the pipeline: CI as an evidence source](#17-verification-in-the-pipeline-ci-as-an-evidence-source)
- [18. Case studies: three failures and one rescue](#18-case-studies-three-failures-and-one-rescue)
- [19. Evidence line gallery: one per method](#19-evidence-line-gallery-one-per-method)
- [20. The one-minute audit before sending](#20-the-one-minute-audit-before-sending)
- [21. Quick-reference card](#21-quick-reference-card)
- [22. Frequently confused pairs](#22-frequently-confused-pairs)
- [23. Adoption checklist](#23-adoption-checklist)
- [24. A complete sample verification report](#24-a-complete-sample-verification-report)
- [25. Where to start, in reading order and in practice order](#25-where-to-start-in-reading-order-and-in-practice-order)
- [Appendix: gate items to claims and methods](#appendix-gate-item-map)

<a id="1-purpose-scope-and-the-life-of-a-claim"></a>

## 1. Purpose, scope, and the life of a claim

### 1.1 What this file is for

A claim is any sentence a task report, commit message, pull request, or handoff asserts about the state of the work: "tests pass", "the export button now handles 50k rows", "auth is enforced server-side", "the page scores 90 on accessibility". Claims are the currency of verification - gates spend them, rules audit them, reflection inventories them - and this file exists so that a claim always has three companions: the method that produced its evidence, the artifact where the evidence lives, and the tier that says how much weight the evidence can carry.

The file's scope is engineering verification of changes: builds, tests, runtime behavior, performance, security posture, accessibility, and deployability. Product research evidence - interviews, funnels, experiments - follows the measurement discipline in [foundations.md](foundations.md) Chapter 3; the two share a principle (define the question before choosing the method) but not a taxonomy.

### 1.2 The life of a claim

Every claim moves through the same six stages. Verification failures are almost always a skipped stage, so the stages double as an audit sequence: pick any claim in a report and check that each stage left a trace.

```text
1. CLAIM     the sentence, stated specifically enough to settle
             ("the export handles 50k rows" - not "export is fast")
2. CRITERION the gate or acceptance criterion the claim serves
             (AC-3, Gate 4 item, R-META-25)
3. METHOD    the collection technique chosen for the claim
             (M-RUN, M-PLAN, M-AXE ... section 5)
4. RUN       the actual execution, in a named environment,
             against a named build
5. ARTIFACT  what the run left: output line, screenshot, plan,
             profile, scan report - quotable, storable, datable
6. VERDICT   verified / not verified / server must still enforce,
             at a stated tier (section 3), with residual risk named
```

The stages are cheap when done in order and expensive when done in reverse. A session that starts from "I need a green line for the report" produces anti-evidence (section 7); a session that starts from the criterion and walks forward produces a chain (section 8) that any reviewer can replay.

### 1.3 What counts as evidence here

Evidence is an artifact produced by a method run by this task, in an environment the report names, that reduces uncertainty about the claim's criterion. Three properties separate evidence from assertion:

| Property | Test | Failure name |
| --- | --- | --- |
| Provenance | The artifact names the run that produced it (command, timestamp, build) | Orphan artifact - "we have a screenshot" from nowhere |
| Relevance | The artifact settles the claim's criterion, not a neighbor | Near-miss evidence - a unit test cited for a UX claim |
| Weight | The artifact's tier matches the weight the report puts on it | Tier inflation - borrowed numbers ranked as direct runs |

Negative evidence counts too: a boundary exercised without failure, a grep that found nothing, a profiling run that showed the hot path elsewhere. It is recorded like any other artifact, with the command that produced it, because it prevents the next session from repeating the dead end (the workflows file's CW-03 makes the same demand for notes).

### 1.4 The three verdicts, previewed

Section 4 defines the reporting format; its core is that a claim ends in exactly one of three verdicts:

1. **Verified** - the evidence exists, is at or above the tier the criterion needs, and is cited with its artifact.
2. **Not verified** - the evidence does not exist or does not reach the bar; the claim is reported as unverified, with the cheapest method that would verify it.
3. **Server must still enforce** - the client-side evidence is genuinely good, and the claim it supports (validation, authorization, data integrity) is structurally incomplete until the server-side check is confirmed; the report carries the clause rather than a silent pass.

There is no fourth verdict. "Mostly verified", "should work", and "tests passed so it works" are decorative forms of one of the three, and the anti-evidence patterns of section 7 are mostly those decorations with names.

### 1.5 Standing rules for all methods

- Name the environment: local container, staging, production-like, CI. A method's value changes with the environment, and every tier judgment in section 3 starts there.
- Name the build: commit sha, image tag, or bundle hash. Evidence attaches to builds; evidence without a build id is a rumor about the future.
- Record commands as run, not as intended. The reproduction value of evidence is the exact command line.
- Capture before interpreting. The artifact is immutable once captured; interpretation can be corrected later, artifacts cannot be re-witnessed.
- Stop at sufficient evidence (R-META-45). Each method's procedure below states its convergence condition; past it, more runs are spend without information.

<a id="2-the-claim-taxonomy-and-required-evidence"></a>

## 2. The claim taxonomy and required evidence

Seven claim types cover the great majority of task reports. Each entry below defines what the claim asserts, what it does not, the minimum and strong evidence it requires, the evidence that looks like support but is not, and the false positives that recur. The claim IDs (C1-C7) are stable labels for use in verification tables and chains.

How to read an entry: the **minimum** is the evidence without which the verdict cannot be "verified" - below it, the report must say "not verified". The **strong** set is what high-stakes handoffs (release, security review, migration) should collect. The **insufficient** lists name the specific artifacts that do not settle the claim, however green they look.

### 2.1 C1: "It compiles" (builds clean)

**The claim.** The project builds - compile, typecheck, bundle - in the stated environment, with the change applied, and the build is reproducible from a clean checkout.

**What it does not claim.** Nothing about behavior. "It compiles" is the entry ticket to every other claim, never evidence for one; the phrases are not interchangeable and a report that lets "builds clean" stand in for "works" has claimed nothing.

**Required evidence (minimum).**

- One clean build command with its output tail: exit code zero, artifact produced, from a build of the working tree that contains the change.
- The build environment named (toolchain version, lockfile state) so the next builder can reproduce it.

**Required evidence (strong).**

- Clean build from a fresh clone or CI runner, not the long-lived working tree - this catches "works with my uncommitted state".
- Typecheck and lint gates with zero new findings, run with the same flags CI uses.
- For bundles or images: artifact size and content fingerprint recorded, so an accidental dependency swell is visible.

**Insufficient evidence.**

- "It built yesterday" (stale evidence - the change may have landed after).
- An IDE showing no red squiggles (a different toolchain, different flags, no artifact).
- A CI build of a branch without the latest commits (wrong build).

**Common false positives.** Caching that skips the changed module's recompilation; a lockfile locally updated but not committed, so CI builds a different dependency graph; a build that succeeds because the failing code is behind a flag the default build excludes.

**Serves.** Gate 3 (Implementation), R-META-01 (read before edit implies build before claim), and the deployability claim C7, which inherits C1 as a prerequisite.

### 2.2 C2: "Tests pass"

**The claim.** The relevant test suite ran to completion in the stated environment, and every test that is not a recorded, pre-existing failure passed - with the change applied.

**What it does not claim.** That the feature works for a user (C3's claim), that the tests are sensitive to the change (a suite can pass on broken code), or that coverage is adequate. "Tests pass" is evidence about the tests, mediated by the tests' quality.

**Required evidence (minimum).**

- The suite invocation exactly as CI or the baseline defines it, with the summary line captured verbatim: counts, failures, skips.
- The baseline comparison: which failures pre-date the change (from R-META-02's baseline record) and which are new. New failures are not "pass with caveats" - they are the opposite verdict.
- The build id or commit the suite ran against.

**Required evidence (strong).**

- Proof the suite can fail: one test temporarily broken or mutated and caught (R-META-22) - run when the suite's sensitivity matters, e.g. the fix for a reported bug.
- The red-to-green sequence for a bug fix: failing test written first, observed red, fix, observed green (R-META-21).
- Flaky-test accounting: repeat count and stability for suites known to flake, so "passed" means "passed consistently".

**Insufficient evidence.**

- A screenshot of a green checkmark in a report, with no command or counts (orphan artifact).
- "The suite passed" without stating which suite, scope, or flags - for a 10-minute suite run with `-k billing`, the claim is about billing tests only.
- Skipped tests left uncounted. Skips are not passes; a claim that hides skips is a C2 claim with a hole.
- A subset run presented as the full suite, unless the report states the selection rule.

**Common false positives.** Test pollution (a suite green only in one ordering); environment-dependent tests green locally and red in CI; assertions on internal structure that keep passing while behavior broke (R-META-19's domain, but the C2 verdict inherits the damage).

**Serves.** Gate 4 (Verification), R-META-02 (baseline), R-META-19 through R-META-24 (the Group D testing rules), and CW-04's recovery step 3, whose cheapest re-verification is usually a C2 re-run.

### 2.3 C3: "The feature works"

**The claim.** The changed flow, exercised in the real application the way a user would exercise it, produces the intended observable outcome - including its loading, empty, error, and edge states where the change touches them.

**What it does not claim.** That tests pass (separate claim, C2), that performance is acceptable (C4), or that the flow works everywhere (C7 deployability and C6 accessibility are separate). "Works" means: on this build, in this environment, for this flow, the criteria were observed to hold.

**Required evidence (minimum).**

- A run of the application in a named environment (M-RUN), performing the changed flow in order, with the observed outcome recorded per acceptance criterion - including one boundary and one failure state per R-META-27.
- Console, log, and network accounted for during the run (M-OBS): every new error or warning explained, every 4xx/5xx during the flow explained.

**Required evidence (strong).**

- The full acceptance-criteria list exercised, each with its observation - not a spot check of the headline flow.
- Failure-path matrix executed: backend down, 401, 403, 404, 429, 5xx, timeout, offline, invalid input - each with the recovery experience observed and the state left behind checked (drafts preserved, spinners cleared).
- A scripted end-to-end run committed to the repository, so the next session can re-execute the flow; the script's steps mapped to criteria.
- Data-shape variety: the flow exercised with realistic data volumes and shapes, not the single record the happy path was written around.

**Insufficient evidence.**

- Unit or integration tests alone. The suite exercises the change; the application exercises the change in a world with configuration, databases, browsers, and latency - whole failure categories are invisible to every test.
- A demo of a neighboring flow ("the export page works, so does the import").
- Verification by reasoning: "the handler returns 200 so the UI will render it".
- A run against a stale build or cached bundle, however honest the observation.

**Common false positives.** The demo account's data hides the edge state (empty states never seen); the flow works because a feature flag defaults on locally and off in staging; the error state "works" because the error was never actually triggered during the run.

**Serves.** Gate 4, R-META-25, R-META-27, R-META-26, and the go/no-go weight in Gate 6 - C3 is the claim releases are actually made on, which is why its minimum is the strictest of the seven.

### 2.4 C4: "Performance is acceptable"

**The claim.** A named measurement, taken with a stated method under stated conditions, shows the metric within its bound - and the measurement is repeatable enough to trust.

**What it does not claim.** That performance improved everywhere, that the system scales to arbitrary load, or that the number measured is the number users experience (lab numbers and field numbers are different species - see M-LIGHT and M-PROF).

**Required evidence (minimum).**

- The metric defined with its bound before measuring (p95 latency under 300 ms, build under 2 min, query under 50 ms) - a bound stated after measurement is not a bound, it is a caption.
- The measurement command, conditions (data volume, concurrency, warm/cold), and the raw numbers - at least three repetitions for anything that will gate a decision, with the spread visible.
- The environment named, since a number without its environment is not comparable to anything.

**Required evidence (strong).**

- Before/after pairs on the same conditions, so the delta is attributable to the change rather than to weather.
- A profile or query plan showing WHERE the time goes, so the number is explained, not just observed (M-PLAN, M-PROF).
- The load model stated: what concurrency, what dataset percentile, what cache state. "p95 under load" without the load shape is a haiku about performance.
- Field correlation where available: lab number plus a real-user metric or a production sample showing the same direction.

**Insufficient evidence.**

- A single run of anything. Variance eats single measurements alive.
- "It feels faster now" - not a measurement.
- A benchmark of the wrong layer (microbenchmark cited for an end-to-end claim).
- A winner measurement: the best of twenty runs reported as the number.

**Common false positives.** Cold-cache first run compared against a warm baseline; local machines with empty databases called "production-like"; improvements measured where the change is not hot (R-META-28's exact violation).

**Serves.** Gate 4's performance item, R-META-28, and any Gate 6 go/no-go where a performance budget is an acceptance criterion.

### 2.5 C5: "It is secure enough"

**The claim.** The change's attack surface was enumerated, the named checks were executed, and no unhandled finding of blocking severity remains - with server-side enforcement confirmed where the claim depends on it.

**What it does not claim.** That the system is secure (no change verdict ever covers a system), that a penetration test happened, or that "secure enough" means the same thing for a demo and for a payments page. The claim is always scoped to the change's surface and the gate's checklist.

**Required evidence (minimum).**

- The surface list: every place the change touches input, output, auth, secrets, or third-party code - enumerated, not remembered.
- For each surface item, the check and its artifact: validated input (with the invalid payload shown rejected), output encoding (with the payload-that-should-not-execute shown inert), server-side authorization (the endpoint responding 401/403 without a valid session - tested, not assumed), secrets absent from code and logs (the scan output).
- Dependency scan of the changed dependency set, with findings triaged.

**Required evidence (strong).**

- Negative tests per boundary: the malformed payload, the forged token, the IDOR attempt against a foreign id, the oversized input - each showing the refusal and its status code.
- The fail-closed check: with the ambiguity induced (missing claim, unknown state), the system denies rather than allows (R-META-40).
- Header and framing posture for web surfaces: CSP, frame options, cookie flags observed in responses (M-CURL makes this four commands).
- The security report appended with exceptions stated at the top - the report is part of the evidence, not a summary of it.

**Insufficient evidence.**

- Client-side validation alone, for anything. The browser is a suggestion; the verdict for any input-dependent claim is incomplete without the server clause (section 4.1, verdict three).
- "Auth works because login works" - happy-path auth evidence says nothing about enforcement on the endpoints.
- A dependency audit run weeks ago (stale evidence has a short half-life in security).
- Absence of findings where nobody looked: the surface list is what makes "no findings" meaningful.

**Common false positives.** Validating in the UI and assuming the API matches; testing authorization as the owner (who can access everything) instead of as a stranger; logging that silently captures tokens at debug level.

**Serves.** Gate 5, R-META-34 through R-META-37 and R-META-40, and the disclosure duties in section 4.4.

### 2.6 C6: "It is accessible"

**The claim.** The changed interface meets the stated accessibility bar - typically: keyboard operable, screen-reader meaningful, perceivable contrast, visible focus, and no axe violations beyond accepted ones - for the states the change touched.

**What it does not claim.** WCAG conformance of the whole product, usability with assistive technology in every scenario, or cognitive accessibility. The claim is scoped to the changed surface and the bar the project declared.

**Required evidence (minimum).**

- An automated scan of the changed views in their real states (not the empty shell): axe or equivalent, with every finding either fixed or accepted with a reason (M-AXE).
- A keyboard-only pass over the changed flow: every interactive element reachable, focus visible, order sensible, no traps. Recorded as the tab sequence with surprises noted.
- A screen-reader smoke pass on the changed flow: names, roles, and states announced correctly for the new or changed elements. One reader is the minimum; two (for example VoiceOver and NVDA) where the change is structurally significant.

**Required evidence (strong).**

- Scan of every state, not just the loaded one: error, loading, empty, and populated - modals and toasts included, since they are where announcement bugs live.
- Zoom and reflow check (200% and 320 px width) on the changed layouts.
- Contrast values for the changed color pairs, measured with a tool, not estimated from memory.
- Reduced-motion and forced-colors behavior where the change ships animation or color-coded meaning.

**Insufficient evidence.**

- "We use a component library, so it is accessible" - the library's defaults help; the composition is yours.
- A Lighthouse accessibility score alone: it catches a fraction of the failures and none of the keyboard-trap class.
- An automated scan with fifty unexamined violations (a wall of findings is not a verdict; triage is).

**Common false positives.** The scan run on a page in its success state only; alt text present but meaningless ("image1.png"); a focus outline suppressed by a global reset that shipped long ago and nobody re-checked.

**Serves.** Gate 4's accessibility item, R-META-29 where platform differences matter, and Gate 2's accessibility consideration - C6 is how "we considered it" becomes "we checked it".

### 2.7 C7: "It is deployable"

**The claim.** The artifact that will ship was produced by the pipeline that will ship it, started in an environment shaped like the target, and survived startup, migration, smoke, and rollback rehearsal.

**What it does not claim.** That production is safe under real traffic, that monitoring catches everything, or that the release is a go - those are Gate 6 decisions fed by C7 plus C1-C6 evidence.

**Required evidence (minimum).**

- A build through the real pipeline (not a local stand-in), producing the tagged artifact (C1's strong form).
- Startup in a clean environment: fresh database or migrated schema, required env vars from the deployment config, health endpoint green. The environment variables are the classic silent killer; list which were set from where.
- Migrations applied in order on a scratch database, with the migration log captured - and the migration's reversibility stated.
- One smoke pass of the changed flow against that environment (C3 compressed to its headline).

**Required evidence (strong).**

- Rollback rehearsed: previous artifact started over the migrated schema, or the documented downgrade executed - the rehearsal log is the evidence (Gate 6's rollback item is not satisfied by belief).
- Config parity check: diff of staging versus target configuration, with each difference either explained or flagged.
- A canary or smoke suite executed automatically post-deploy, with its first real output attached.
- Monitoring verified end to end: trigger a synthetic error in the deploy target, watch the alert arrive. Untested alerting is decoration.

**Insufficient evidence.**

- "It worked locally" - the pipeline, the config, the data volume, and the network topology are the deployability claim.
- A staging deploy of a different artifact than the one tagged for release.
- Migrations "reviewed but not run" - reviewed SQL is a plan, applied SQL is evidence.

**Common false positives.** Staging secrets differing from production's shape (missing variable discovered on launch night); a rollback path that has never run against the current schema; a health check that passes while the app cannot reach its database.

**Serves.** Gate 6, R-META-29, R-META-31 through R-META-33 (stability, destructive ops, migrations), and the go/no-go record in R-META-44.

### 2.8 Claim-to-evidence decision table

The table compresses section 2 for planning use: for each claim type, the minimum method, the strong additions, and the verdict shortcut that most often misleads. Use it at definition time (which claims will this task need to make?) and again at verification time (which methods are owed?).

| Claim | Minimum method(s) | Strong additions | The misleading shortcut |
| --- | --- | --- | --- |
| C1 compiles | Build with output tail | Fresh-clone build, lint/typecheck, artifact fingerprint | IDE shows no errors |
| C2 tests pass | Suite run + baseline comparison | Sensitivity proof, red-to-green, flake accounting | Green checkmark screenshot |
| C3 feature works | M-RUN + M-OBS, boundary + failure state | Full AC matrix, scripted E2E, data variety | Unit tests cited as user proof |
| C4 perf acceptable | Defined metric, 3+ reps, conditions | Before/after pairs, profile, load model, field correlation | One best-of-N run |
| C5 secure enough | Surface list + per-item artifact | Negative tests, fail-closed check, headers, report | Client-side validation alone |
| C6 accessible | axe triage + keyboard pass | All-states scan, two readers, zoom, contrast | Library defaults assumed |
| C7 deployable | Pipeline build + clean env start + smoke | Rollback rehearsal, config parity, alert test | "Worked on my machine" |

<a id="3-the-evidence-quality-ranking"></a>

## 3. The evidence quality ranking

Not all evidence is equal, and reports that do not rank theirs end up arguing from the weakest artifact in the pile. The ranking has five levels, E1 to E5, grouped into four named tiers. The tiers are what verification tables and reflection inventories carry (the workflows file uses the names; the codes give them granularity).

### 3.1 The five levels

| Code | Name | Tier | Definition | Typical artifacts |
| --- | --- | --- | --- | --- |
| E5 | Direct observation | Highest | The claim's behavior observed in the target environment by this task, this build | The exercised flow's screen, the live scheduler run, the deployed health check |
| E4 | Measured, repeatable | High | A measurement with recorded method, command, and conditions, repeatable by the next person | Three wrk runs with spread, EXPLAIN output, benchmark suite, axe report |
| E3 | Inspected artifact | Medium | An artifact produced by the change or the run, inspected and quoted, but not a measurement of the claim itself | Captured query plan, migration log, diff review, scan output |
| E2 | Borrowed | Low | Evidence produced outside this task or before this change: docs, CI runs of other commits, another session's artifacts | README claims, last week's CI log, a teammate's benchmark |
| E1 | Asserted | Low | A statement with no artifact behind it. It is not evidence; it is a claim wearing evidence's clothes | "should work", "I believe the flag is set", memory of a green run |

Ordering notes. E5 outranks E4 because direct observation of the real thing beats even a fine measurement of a stand-in. E4 outranks E3 because repeatability is what lets a reviewer disagree productively - a number with a method can be re-taken; a inspected artifact can only be re-read. E2 supports context, never criteria: a borrowed number may suggest where to look, and the report must re-earn it at E4 before resting a criterion on it. E1 is the floor: it may appear in a report only inside a "not verified" row.

### 3.2 What each tier can support

| Tier | Can support | Cannot support |
| --- | --- | --- |
| Highest (E5) | "Works" claims, go/no-go, release sign-off | Nothing beyond its scope - a direct observation of one flow says nothing about another |
| High (E4) | Performance claims, regression claims, comparison claims | End-to-end "works for users" without an E5 companion |
| Medium (E3) | Structural claims (plan shape, migration applied, guard present) | Behavioral or performance verdicts alone |
| Low (E1, E2) | Context, prioritization, hypotheses, open questions | Any criterion's proof; any verdict other than "not verified" when standing alone |

The workflow file's inventory discipline (CW-08, 10.1) is this table applied at task end: every criterion gets its evidence pointer and its tier, and a criterion whose best evidence is Low is reported as not verified - not softened, not rounded up.

### 3.3 Upgrade paths

Evidence upgrades by re-collection, never by re-labeling. The four upgrades worth knowing:

```text
E1 -> E4   run the recorded method once: the assertion becomes a
           measurement with a command attached
E2 -> E4   re-run the borrowed evidence's method under this task's
           build and conditions, cite the new run
E3 -> E4   add measurement to the artifact: the captured plan gains
           the timing, the migration log gains the row counts
E4 -> E5   take the measurement into the target environment: the
           staging benchmark becomes the deployed observation
```

The cheapest upgrade usually available is E1 to E4: most "should work" sentences die within one command's cost of becoming real evidence, which is exactly why they should never be allowed to stand in a report unchallenged.

### 3.4 Downgrade triggers

Evidence loses tier over time and over change. A report leaning on evidence with any of these triggers active must re-collect or disclose:

| Trigger | Effect | Example |
| --- | --- | --- |
| Build changed | All run-derived evidence reverts to E2 for the new build | Two commits landed since the test run |
| Environment changed | E5 and E4 evidence loses comparability | Staging data reset; warehouse resized |
| Time passed | Security and dependency evidence decays fastest | Dependency scan from three weeks ago |
| Scope moved | Evidence for neighboring flows does not transfer | The fix landed in a sibling endpoint |

Downgrades are recorded as new evidence lines next to the old ones - the old artifact is history, not deleted (the workflows file's quote-immutability rule is the note-side twin of this).

### 3.5 Ranking edge cases

Three cases need explicit handling. First, scripted end-to-end evidence: a committed E2E script run in the target environment is E5 for the flows its steps cover, and its criteria-to-step mapping is what keeps the tier honest - an unmapped script drifts toward E2. Second, reviewer evidence: a reviewer's inspection of your diff is E3 (inspected artifact) for structural claims and cannot substitute for the E4/E5 the criteria need; it complements, never replaces. Third, production telemetry: dashboards and logs from the running system are E5 for "it works in production" claims and the only valid source for them - but they post-date the change, so they verify the deployed claim (C7 plus C3 at the target), not the pre-deploy one.

<a id="4-the-honest-reporting-format"></a>

## 4. The honest reporting format

Verification that is not reported honestly is indistinguishable from verification that never happened - and often it never happened. This section defines the format that makes honesty cheap: three verdicts, one line format, one table, and the wording rules that stop reports from drifting into decoration.

### 4.1 The three verdicts

Every claim in a report ends in exactly one verdict:

| Verdict | Meaning | Report obligation |
| --- | --- | --- |
| Verified | Evidence exists at or above the tier the criterion needs, cited with artifact and build | The evidence line names method, artifact, and tier |
| Not verified | Evidence absent, insufficient, or below the needed tier | The row says so plainly and names the cheapest method that would settle it |
| Server must still enforce | The client-side evidence is complete and good, but the claim is structurally incomplete without a server-side check | The row is verified for what it tested, plus the clause naming the server check still owed |

The third verdict deserves its explanation. Most input-handling claims are verified twice: once in the client (the UI refuses the bad input, the message is friendly) and once in the server (the API refuses the same input when the UI is bypassed). The first half is verifiable from a browser; the second half requires hitting the API directly, and when the task did not include server-side work, the honest report verifies the first half and states the second as owed. Writing "verified" over the pair is the single most common security-reporting lie, and the verdict exists so the truth has a place to live that is not a footnote.

### 4.2 The evidence line

Each verified claim gets one line in this shape:

```text
<claim> -> <method>: <artifact pointer> [E<n>]
export of 50k rows -> M-RUN: flow exercised on build 9d21e0f,
  staging; export completed 41s; file row count checked 50,001 [E5]
```

The pointer is the part discipline dies over. A pointer is quotable and storable: a file path plus line, a log excerpt, a command plus its output line, a screenshot path plus what it shows. "Tested and works" is not a pointer; "see above" is not a pointer; a pointer that a cold reader cannot resolve within two minutes fails the report.

### 4.3 The verification table

Reports carry their evidence in one table. It is written once and used twice: it is the report's evidence section and the reflection record's inventory (CW-08 writes it first, in exactly this shape).

```markdown
| # | Criterion | Verdict | Evidence (method, pointer) | Tier | Residual risk |
|---|-----------|---------|----------------------------|------|---------------|
| AC-1 | export 50k rows in under 60s | Verified | M-RUN: staging run on 9d21e0f, 41s, rowcount checked [E5] | none known |
| AC-2 | malformed CSV rejected with message | Server must still enforce | M-BOUND: 5 malformed payloads rejected in UI [E5]; API not tested directly | API-level rejection owed |
| AC-3 | keyboard flow complete | Verified | M-AXE: tab sequence recorded, 0 traps [E5]; axe: 2 findings accepted (issue #903) | contrast on disabled state |
| AC-4 | p95 under 300ms | Not verified | no load environment this task; cheapest: wrk script in scripts/perf | needs 3 reps on staging |
```

Rules for the table: every row has all six cells - "n/a" and "none known" are entries, blanks are not. The residual-risk cell is where honesty pays its rent: even verified claims usually carry a boundary they did not test, and naming it costs one phrase. Verdicts use the three words of 4.1 and no synonyms; creativity in verdicts is how "not verified" becomes "partially done".

### 4.4 Wording rules

- Say what ran: "ran `pytest -q -k catalog` on build 9d21e0f" - not "ran the tests".
- Say where: local container, staging, CI runner, device name. Environment is part of the claim.
- Say what was observed, verbatim where decisive: the summary line, the error line, the number.
- Separate observation from interpretation: "EXPLAIN shows Index Scan (verbatim below); I read this as the index being used".
- Never upgrade a verdict in prose. If the table says "not verified", the summary does not say "works".
- Disclose at the top, not the bottom: unverified criteria and waived Blocking rules lead the report. A disclosure buried in the appendix is a concealment with paperwork.

### 4.5 The bad report, for contrast

```text
BAD: "Feature complete. All tests pass. Verified end-to-end and
checked accessibility. Performance is much better now."
```

Every clause fails a rule: no commands, no environment, no build, no artifact, verdicts asserted not cited, "much better" without a metric. The reader can neither trust nor dispute it - which is its purpose. The honest version of the same task is the table above, and it takes about the same number of minutes to write.

### 4.6 Disclosure obligations

Three disclosures are mandatory in every report, in this order: unverified criteria with their cheapest settling methods; waived rules with their recorded reasons (the catalog's 1.4 waiver format); and exceptions accepted in scans or reviews (the accessibility finding kept, the dependency exception granted). The disclosures section is not an apology - it is the part of the report that makes the rest of it trustworthy, because a reader who sees the gaps named will believe the claims that remain.

<a id="5-collection-methods"></a>

## 5. Collection methods

Nine methods cover the collection needs of the seven claims. Each entry states the method's purpose, when it earns its place, a procedure with per-step verification, the evidence it produces with its natural tier, and its failure points. Methods compose: a serious verification usually runs three or four of them, chosen from section 6's tables, not all nine.

The procedures are written to be executed verbatim the first time; after the first run on a project, the project's own commands replace the generic ones and the working note records the substitution - methods are disciplines, not scripts.

### 5.1 M-RUN: Run the application and exercise the change

**Purpose.** Produce the E5 evidence that C3 and C7 live on: the changed flow executed as a user executes it, in an application that is actually running.

**When.** Every task that changes behavior; before every handoff whose next step is a claim; before every release decision.

**Procedure.**

1. Start the application in the named environment from the note's recorded command - not from memory. Verify: the startup output shows the expected services, and the health endpoint or home route responds.
2. Confirm the build: the running app is the changed build (commit sha in an admin route, image tag in the container list, or the boot log). Verify: the sha or tag matches the change.
3. Walk the changed flow in acceptance-criteria order, performing it as a user - with the data a user would have, at the volume a user would have. Verify: each criterion gets an observation line written as you go, not reconstructed after.
4. Exercise one boundary and one failure state during the same run (see M-BOUND). Verify: the failure was actually induced - the error state appeared - not merely considered.
5. Keep the console and network panel open throughout (M-OBS runs concurrently). Verify: zero unexplained new errors at the end.
6. Capture the artifacts: screenshots of the decisive states, the final console/log/network summary line. Verify: every criterion's observation has an artifact or a verbatim line behind it.

**Evidence produced.** E5 observations per criterion; the run summary line. This is the method that converts a claim from E1 to E5 in one sitting.

**Failure points.**

- `Demo-Elsewhere` - exercising the flow the app does well instead of the one the change touched. Fix: the AC list is the route; no detours.
- `Stale-Build` - verifying yesterday's artifact. Fix: step 2's build confirmation is not optional.
- `Happy-Path-Only` - the run stops before a boundary. Fix: step 4 is part of the run, not a follow-up.
- `Memory-Run` - reconstructing observations after the fact from what "seemed to happen". Fix: write observations during the run; the note is the lab notebook.

### 5.2 M-BOUND: Exercise the boundaries

**Purpose.** Produce the evidence that the change holds where inputs and states meet their limits: empty, huge, invalid, concurrent, offline, and after-failure. Failure paths are where data-loss and trust incidents are born; this method is their vaccine.

**When.** Every C3 claim; every input-handling change; every C5 boundary item; before release for anything user-facing.

**Procedure.**

1. List the boundaries the change owns: inputs (empty, whitespace, maximum length, maximum count, malformed, hostile), states (loading, empty, error, offline), and concurrency (double submit, two tabs, restart mid-flow). Verify: the list has at least one entry per changed input and state.
2. For each boundary, induce it for real: paste the 10,000-character string, disconnect the network, submit twice fast, kill the backend container. Verify: the induced state is observable (the UI shows the offline banner; the server log shows the 400).
3. Record the observed handling per boundary: the message shown (verbatim), the state left behind (input preserved? spinner cleared? cart intact?), and the recovery path. Verify: each record quotes, not paraphrases.
4. For failure states, verify recovery explicitly: restore the condition and confirm the flow completes. Verify: the recovery observation line exists - failure handling without recovery check is half the evidence.
5. Where a boundary cannot be safely induced (real deletion, real money), verify its neighbor - the guard, the confirmation dialog, the audit log - and record the untested core as a residual. Verify: the residual is in the report's disclosure section.

**Evidence produced.** E5 boundary observations; per-boundary verbatim messages; the failure-path matrix. Feeds C3's strong set and C5's negative tests.

**Failure points.**

- `Considered-Not-Induced` - boundaries "handled" in code, never triggered. Fix: step 2's observability check.
- `Happy-Data-Only` - boundary testing with clean strings. Fix: the list in step 1 defines the payloads; hostility is the point.
- `State-Amnesia` - checking the message but not the state left behind. Fix: step 3's state column is mandatory.
- `Boundary-Tourism` - testing thirty boundaries on an unchanged flow for comfort while the changed one gets two. Fix: the list is derived from the change surface (R-META-03), not from habit.

### 5.3 M-OBS: Logs, console, and network

**Purpose.** Read what the system actually emitted during the exercised flow: browser console, application logs, network traffic. The feature working and the system being healthy are different claims; this method is the difference between them.

**When.** Concurrent with every M-RUN; after every change that touches requests, rendering, or data; as the first tool when "it works but something feels off".

**Procedure.**

1. Open all three surfaces before the flow starts: console cleared, log tail attached, network panel recording from load. Verify: you can name each surface's state (cleared, attached to the right container, recording).
2. Run the flow; at its end, sweep the console: every error and warning either explained (source, cause, pre-existing with issue link) or captured as a finding. Verify: the sweep ends in a summary line - "0 errors, 1 warning (React #185, pre-existing, issue #902)".
3. Sweep the network: count requests, list every 4xx and 5xx with its explanation, note unexpected duplicates or retries, check response payloads for error fields the UI swallowed. Verify: the count and the anomaly list are written down.
4. Sweep the application logs for the flow's window: new entries above INFO, stack traces, slow-query or rate-limit warnings. Verify: the log line for each exercised request exists and correlates (same timestamp, same request id where present).
5. Capture the anomalies verbatim into the evidence log, even the ones that "seem harmless" - especially those. Verify: every anomaly has a line, and interpreted-away anomalies record why.

**Evidence produced.** The three summary lines plus verbatim anomaly entries; E5 for "the system stayed healthy during the flow", E3 for captured logs inspected. This is the method R-META-26 audits.

**Failure points.**

- `Worked-So-Ignore` - the flow succeeded, panels never opened. Fix: the panels open before the flow, by procedure.
- `Console-Cemetery` - hundreds of errors scrolled past unread. Fix: sweep counts and explains, do not eyeball.
- `Silent-4xx` - the UI handled the error so nothing looked wrong. Fix: step 3 reads payloads, not just status colors.
- `Warning-Normalization` - "that warning was always there" without verification. Fix: pre-existing claims need the issue link or the baseline log check.

### 5.4 M-PLAN: Query plans (EXPLAIN and friends)

**Purpose.** Produce structural evidence about what the database actually does with a query: scan types, join order, index use, estimated versus actual rows. The plan is the artifact that separates "we added an index" (E1) from "the planner uses the index" (E3-E4).

**When.** Any performance claim touching data access; before and after adding an index or rewriting a query; whenever a "slow query" report arrives and guessing starts.

**Procedure.**

1. Capture the query as the application sends it - not the version in your head: enable query logging for one request or copy it from the profiler's trace. Verify: the captured SQL is byte-identical to what the driver logs.
2. Run the plan command with analysis and actual execution where available (`EXPLAIN ANALYZE`, `EXPLAIN (ANALYZE, BUFFERS)` in Postgres, `EXPLAIN FORMAT=JSON` in MySQL, the actual plan in SQL Server). Verify: the plan ran against data shaped like the target - row counts matter more than schema.
3. Read the plan for the four facts that matter: scan type per table (Seq Scan versus Index Scan), join strategy and order, row estimates versus actuals (a 10x estimate gap is its own finding), and sort/spill behavior (in-memory or disk). Verify: each fact quoted from the plan verbatim, line numbers noted.
4. Re-capture after the change and diff the two plans. Verify: the diff is the evidence line - "Seq Scan on catalog (11:52) -> Index Scan using idx_catalog_trigram (14:02)".
5. Where the planner surprises (index ignored, estimate gap), record the finding even when the query is fast enough - surprises in plans are future incidents with the invoice already written.

**Evidence produced.** E3-E4: captured plans are inspected artifacts; with ANALYZE, timings make them repeatable measurements. The canonical artifact for the catalog's "EXPLAIN in evidence file" reference and for AC-3-style criteria ("no full-table scan in EXPLAIN").

**Failure points.**

- `Explain-By-Faith` - asserting the index is used without capturing the plan. Fix: step 2 is the method; belief is not a plan.
- `Toy-Data-Plan` - explaining against an empty or tiny local table; the planner's choices differ at scale. Fix: production-shaped volumes or the staging copy, named in the evidence.
- `Plan-Of-A-Different-Query` - explaining the hand-written SQL while the app sends something else (ORM-generated). Fix: step 1's capture rule.
- `Avg-Only` - reading the plan for one parameter set while the claim covers a range. Fix: explain the boundary parameters too (the empty result, the worst-case filter).

### 5.5 M-PROF: Profilers and traces

**Purpose.** Produce causal evidence about where time or memory goes: the hot function, the N+1 pattern, the unbounded allocation, the per-request thread pool. A profile explains a number; a number without a profile is a mystery with a decimal point.

**When.** Any C4 claim whose number is bad or surprising; any "slow under load" report; memory growth investigations; before optimizing anything.

**Procedure.**

1. Reproduce the slowness deterministically first: the request, the dataset, the concurrency that shows it. Verify: the reproduction command exists and its timing is recorded - profiling an unreproducible symptom produces noise.
2. Attach the right instrument: CPU profiler (py-spy, pprof, node --cpu-prof, async-profiler), allocation profiler, or a distributed trace spanning the request. Verify: the instrument covers the layer the suspicion lives in - a CPU profile will not find an N+1, a trace will.
3. Capture the profile under the reproduced load, for a stated duration or request count. Verify: the capture window and request count are in the artifact.
4. Read for shapes, not lines: the dominant stack (what fraction of samples), repeated identical query patterns (N+1 signature), allocation sites that grow with request count. Verify: the top entry's share is quoted ("ranker fallback: 71% of CPU samples across 200 requests").
5. Corroborate before concluding: the profile points at a suspect; a focused micro-measurement of the suspect (a loop timed, a query counted) confirms it. Verify: the corroboration artifact exists - profiles are leads, convictions need a second line of evidence.

**Evidence produced.** E4: repeatable captures with recorded conditions. The pointer to the capture file plus the quoted dominant stack is the evidence line.

**Failure points.**

- `Profile-Of-Nothing` - profiling without a reproduction, then "optimizing" cold code. Fix: step 1 gates everything.
- `Wrong-Instrument` - CPU profile for a lock-wait problem. Fix: match instrument to suspicion class; traces for I/O waits, allocators for memory.
- `Flame-Graph-Literalism` - treating the tallest flame as the whole story without checking whether it is the change or the baseline. Fix: capture before/after or against a control path.
- `Optimist-Premature` - shipping the optimization on profile intuition without the before/after measurement (M-PLAN or benchmark). Fix: the corroboration step is the gate.

### 5.6 M-LIGHT: Lighthouse and lab performance tools

**Purpose.** Produce standardized lab measurements for web surfaces: Lighthouse's performance and accessibility audits, Web Vitals in the lab (LCP, CLS, TBT, and friends), with consistent conditions across runs.

**When.** Frontend changes touching rendering, assets, or layout; accessibility screening (with M-AXE, never alone); before/after pairs for a frontend optimization.

**Procedure.**

1. Fix the conditions or the numbers are noise: same URL, same device profile, same throttling (Simulated or the same 4G profile), same cache state (cold or warm, stated). Verify: the flags or UI settings are in the artifact.
2. Run at least three times and keep the spread; Lighthouse scores jitter by several points between runs. Verify: the median is reported with the spread visible - one run is not a measurement (C4's rule).
3. Read the opportunities list as leads, ranked by estimated saving, and distinguish audit failures (binary, fixable) from metric scores (continuous, contextual). Verify: each claimed fix maps to a named audit or metric.
4. Re-run after the change under identical conditions for the before/after pair. Verify: the pair cites both reports' URLs or saved files.
5. Correlate with field data where the page has traffic: lab LCP and field LCP disagree regularly; the lab number is for comparison, the field number is for truth. Verify: any claim about "users" cites field data or says lab-only.

**Evidence produced.** E4: repeatable lab measurements with method and conditions recorded; the reports themselves are the artifacts. For accessibility, Lighthouse is a screen, not a verdict - C6's minimum is M-AXE plus keyboard, with Lighthouse as corroboration.

**Failure points.**

- `Score-Chasing` - optimizing the Lighthouse score instead of the user experience it proxies. Fix: the bound is defined on the user metric (C4), the score is instrumentation.
- `One-Run-Report` - citing a single run's score. Fix: step 2's repetitions are mandatory.
- `Conditions-Drift` - comparing a throttled run to an unthrottled one. Fix: step 1's fixed conditions, recorded in the artifact.
- `Lab-As-Field` - "our LCP improved 40%" when what improved is a lab simulation on one URL. Fix: step 5's correlation rule and honest labeling.

### 5.7 M-AXE: Accessibility inspection (axe and screen readers)

**Purpose.** Produce the evidence C6 requires: automated findings triaged, keyboard operability walked, screen-reader announcements verified for the changed elements.

**When.** Every change with a user-visible surface; every accessibility claim; after any component or dependency upgrade that renders DOM.

**Procedure.**

1. Run the automated scan (axe DevTools, axe-core in the E2E suite, or the equivalent) on the changed views in every state they own: loaded, empty, error, modal open. Verify: each state got its own scan; findings are per-state.
2. Triage every finding into fixed, accepted-with-reason, or false-positive-with-explanation. Verify: zero unexamined findings remain; accepted ones carry issue links.
3. Walk the flow keyboard-only: tab through, record the order and any trap; operate every control (Enter, Space, arrows where the pattern expects them); check visible focus at each stop. Verify: the tab sequence is recorded, surprises listed.
4. Screen-reader pass on the changed elements: with VoiceOver or NVDA, listen to the flow; verify names, roles, states, and that dynamic changes (toasts, errors, loading) are announced. Verify: what the reader announced is noted verbatim for the changed elements - "button, export CSV, dimmed" - not summarized as "it worked".
5. Check the pairs the scanner cannot judge: visible label versus accessible name mismatch, link text meaning, heading order semantics. Verify: the manual-judgment list has entries - an all-clean automated report with no manual list is evidence of a shallow pass.

**Evidence produced.** E5 for the keyboard and reader passes (direct observation), E4 for repeatable scans committed to the suite. Together with M-RUN, this is C6's minimum.

**Failure points.**

- `Scan-And-Skip` - the scan ran, findings were ignored. Fix: step 2's triage leaves nothing unexamined.
- `Success-State-Only` - scanning the happy rendering; the error state's announcement is usually worse. Fix: step 1's per-state rule.
- `Keyboard-Theater` - tabbing twice and declaring operability; traps live in the middle of composite widgets. Fix: step 3 operates every control.
- `Reader-Summarized` - "VoiceOver reads it fine" without the announcement lines. Fix: step 4's verbatim capture rule.

### 5.8 M-CURL: curl reproductions and scripted requests

**Purpose.** Talk to the system the way a hostile or impatient client would: bypass the UI, replay the exact request, vary one header at a time. This is the method that proves what the server does when the browser is not there to help.

**When.** Every C5 boundary item (the server clause of the third verdict); API changes; reproducing intermittent client-reported failures; checking headers, status codes, and payload shapes.

**Procedure.**

1. Capture the request the application actually sends: from the network panel (copy as cURL) or the server log. Verify: the captured command reproduces the response you saw in the browser.
2. Vary one thing at a time and record each variation: no auth header, expired token, foreign id in the path, oversized body, wrong content type, malformed JSON, replayed request. Verify: each variation's status code and body are captured verbatim - "401 {\"error\":\"invalid_token\"}" is evidence; "it rejected me" is not.
3. For the claim you are verifying, write the one-liner that settles it: the endpoint the UI validates client-side must return 400 without the UI; the endpoint behind the auth wall must return 401 without the header. Verify: the command and its output are in the evidence log together.
4. For intermittence, loop: run the reproduction N times (10 to 50 depending on the reported rate) and record the failure count - a one-in-eight defect that never fails in two tries is a sampling problem, not a fixed bug. Verify: N and the failure count are both recorded.
5. Script the ones worth keeping: a failing reproduction or a security boundary check becomes a test or a script in the repository, so the evidence is re-earnable. Verify: the script is committed and referenced from the evidence line.

**Evidence produced.** E4-E5: repeatable request-level observations against the named build and environment. The status-code-and-body captures are the artifacts the security gate quotes.

**Failure points.**

- `Browser-Truth` - concluding server behavior from what the UI showed. Fix: step 2 bypasses the UI entirely; that is the method's whole point.
- `One-Header-Wonder` - testing only the happy request and the naked request, missing the almost-valid ones (expired but well-formed, valid but wrong audience). Fix: the variation list includes the subtle invalids, which are the ones attackers use.
- `Local-Only-4xx` - verifying boundaries against local config where auth middleware is disabled. Verify: the environment of every M-CURL run is named and is the one the claim is about.
- `Replay-Without-Record` - looping reproductions without capturing which attempts failed. Fix: step 4's counters are the evidence; the loop without the ledger is theater.

### 5.9 M-BISECT: git bisect and history archaeology

**Purpose.** Produce evidence about which change introduced a failure: the first bad commit, found by history rather than by hypothesis. When "this worked last sprint", bisect converts the memory into a commit hash.

**When.** Regressions with a known-good point in history; intermittent failures that a colleague swears are new; performance regressions where the offending change is not obvious from the diff log.

**Procedure.**

1. Establish the pair: a known-good ref and a known-bad ref, each verified by running the reproduction command at that ref - not by trusting memory or the issue report. Verify: good is actually green, bad is actually red, today, in this environment.
2. Write the reproduction as a single command before bisecting; a bisect's term is only as good as its oracle. Flaky tests poison bisects - if the reproduction flakes, fix or disable the flake first, or use a loop that fails fast on the old behavior. Verify: the oracle command runs in seconds and decides pass/fail mechanically.
3. Run the bisect with the oracle: `git bisect start <bad> <good>` plus a run script if the oracle can be automated. Verify: the log's step count matches the expected halvings; each tested commit's result is recorded.
4. Verify the found commit before believing it: check out the first-bad commit, run the reproduction again, confirm red; check out its parent, confirm green. Verify: the pair of runs is in the evidence log.
5. Explain the mechanism, not just the hash: read the offending commit's diff and state which line or decision causes the failure - bisect finds the when; the why still needs reading, and the explanation is what turns the hash into a lesson. Verify: the mechanism line names the changed code and the failing behavior it triggers.

**Evidence produced.** E4-E5: mechanically repeatable verdicts per commit; the first-bad hash plus the two confirmation runs is the artifact. The mechanism note is E3 (inspected artifact) until a test reproduces it (then E4).

**Failure points.**

- `Memory-Bisect` - bisecting between "I think it worked in March" and HEAD. Fix: step 1 verifies both endpoints; a bad endpoint ruins every answer.
- `Flaky-Oracle` - a 2% failure rate test deciding bisect steps; the result is random. Fix: deterministic oracle or counted-loop oracle before starting.
- `Environment-Drift-Bisect` - bisecting across a dependency upgrade or a schema change that applies to HEAD only; intermediate commits fail to build, and "skip" answers pile up until the bisect lies. Fix: build failures get investigated, not skipped; if the bisect crosses an incompatible region, split it.
- `Hash-Without-Why` - reporting "commit 4be0912 broke it" with no mechanism. Fix: step 5; the hash is the start of the finding, not the finding.

### 5.10 Method quick-command blocks

The procedures above are the discipline; these are the commands most sessions reach for first, per method. Projects replace them with their own equivalents, recorded in the working note - the block is a starting point, not a standard.

```text
M-RUN (web app):
  docker compose up -d && curl -f localhost:3000/health
  # confirm build: git rev-parse --short HEAD == image tag
M-BOUND (inputs):
  # paste the boundary payload; or scripted:
  for p in "" "$(head -c 10000 /dev/zero | tr '\0' 'a')" "<script>" \
           "../../etc/passwd"; do curl -s -o /dev/null -w "%{http_code} " \
           -d "q=$p" localhost:8000/search; done
M-OBS (three surfaces):
  browser: console cleared before flow; network: "preserve log" on
  server: docker compose logs -f --since 5m api | grep -iE "error|warn"
M-PLAN:
  psql: EXPLAIN (ANALYZE, BUFFERS) <captured query>
  mysql: EXPLAIN FORMAT=JSON <captured query>
M-PROF:
  py-spy record -o profile.svg -d 30 -- <cmd>        (CPU)
  py-spy dump --pid <pid>                            (where is it stuck)
M-LIGHT:
  npx lighthouse <url> --preset=perf --throttling-method=simulated \
    --output=json --output=report.json   # run 3x, keep spread
M-AXE:
  npx axe <url> --exit                # or axe DevTools per state
  # keyboard: walk the flow with Tab/Enter/Space; reader: VO+Shift+Space
M-CURL:
  # capture real request from devtools "copy as cURL", then vary:
  curl -s -H "Authorization: Bearer <valid>" ...   # baseline 200
  curl -s ...                                       # expect 401
  curl -s -H "Authorization: Bearer <expired>" ...  # expect 401, not 500
M-BISECT:
  git bisect start <bad-sha> <good-sha>
  git bisect run ./repro.sh          # repro.sh: exit 0 good, 1 bad
```

<a id="6-decision-tables"></a>

## 6. Decision tables

Three tables do the daily work: which methods a claim owes, what to do when the ideal environment is unavailable, and how to escalate evidence when the first collection is not enough. A fourth table lists what not to collect.

### 6.1 Claim-to-method matrix

Read the row of the claim you must make; the column entries are the methods whose evidence the verdict needs. Minimum is the floor for "verified"; recommended is the release-and-handoff set.

| Claim | Minimum | Recommended | Usually irrelevant |
| --- | --- | --- | --- |
| C1 compiles | clean build output | fresh-clone build, lint/typecheck | everything else |
| C2 tests pass | suite run + baseline compare | sensitivity proof, red-to-green | M-LIGHT, M-AXE |
| C3 feature works | M-RUN, M-OBS, M-BOUND (one boundary + one failure) | full AC matrix, scripted E2E, M-CURL for API shape | M-BISECT (unless regression) |
| C4 perf acceptable | defined metric, 3+ reps | M-PLAN or M-PROF, before/after pair, field correlation | M-AXE |
| C5 secure enough | surface list + M-CURL boundary set | negative tests, fail-closed check, header posture, scan | M-LIGHT |
| C6 accessible | M-AXE (triaged) + keyboard walk | second reader, zoom/reflow, contrast measures | M-BISECT |
| C7 deployable | pipeline build, clean env start, smoke | rollback rehearsal, config parity, alert test | M-PROF |

### 6.2 Environment availability table

The ideal environment is not always reachable. The table says what the closest substitute earns and what the report must say. The constant across every row: the substitution is disclosed, never silent (R-META-25's edge case).

| Environment available | Substitute | Evidence tier for "works" claims | Report wording |
| --- | --- | --- | --- |
| Production target | none needed | E5 | verified |
| Staging, production-shaped | exercise there | E5 for behavior; E4 for perf | verified on staging |
| Local with real services | dockerized stack, realistic seed data | E4 for behavior; perf claims weak | verified locally; field behavior not verified |
| Local, mocked externals | contract tests + one real integration smoke | E3 for behavior | verified locally with mocks; integration not verified |
| CI only | run suite + pipeline smoke | E3 | verified in CI; runtime behavior not verified |
| Nothing runnable | code inspection + recorded reasons | E1 (disclosed) | not verified - analysis only |

### 6.3 Evidence escalation table

When the first collection does not settle the claim, escalate in the direction of more control or more realism - never in the direction of more volume of the same evidence. Ten identical test runs add nothing that one run with a sensitivity proof does not.

| The evidence said | The claim still open | Escalate to |
| --- | --- | --- |
| Unit tests green | does it work end-to-end? | M-RUN (E3 to E5) |
| Local run works | does it hold with real data volume? | staging M-RUN + M-PLAN |
| One measurement good | is it repeatable or luck? | 3+ reps with spread (E4) |
| Reps good in lab | do users see it? | field data, deployed observation (E5) |
| Happy path works | do boundaries hold? | M-BOUND, M-CURL variations |
| Security checks pass client-side | does the server enforce? | M-CURL against the API (verdict three) |
| Green suite | is the suite sensitive to this change? | mutation/sensitivity proof (R-META-22) |
| Perf fine for 1 user | does it hold under load? | load step-up, then M-PROF for the bottleneck |
| Works on my machine | is it the change or the environment? | fresh clone / CI run; M-BISECT if it regressed |

### 6.4 Collecting under constraints

When budget, access, or safety forbids the ideal collection, the honest pattern is the same every time: take the closest tier, record the substitution and its reason, and let the verdict reflect the gap.

- **Budget-constrained:** collect for the highest-risk criteria first (the ones whose failure is irreversible), accept E3 where E4 would double the spend, and disclose the skipped measurements by name.
- **Access-constrained:** collect everything the reachable environments support, and write the "not verified on X" clauses for the rest. A report with three verified rows and two named gaps beats a report with five asserted rows.
- **Safety-constrained:** where inducing the failure is dangerous (deletion of real data, real payments), verify the guard and the recovery, and test the core against a copy - the fixture database, the sandbox account - with the copy's fidelity stated.

### 6.5 Anti-budget: what not to collect

Collection has a cost; some of it is waste. Do not collect:

- Evidence for criteria nobody stated - the claim does not exist, so no tier of evidence makes it relevant.
- More repetitions after convergence (R-META-45): the third identical p95 is confirmation, the fifteenth is procrastination.
- Evidence for neighbors the change did not touch, beyond one cheap canary - the change surface defines the obligation (R-META-03).
- Coverage metrics without a coverage question - "92% covered" supports nothing unless the question was "are the changed branches tested".
- Screenshots of green things that a command line captures better - text is quotable, diffable, and storable; screenshots are for states, not for checks.

<a id="7-anti-evidence-patterns"></a>

## 7. Anti-evidence patterns

Anti-evidence is material that looks like verification, is often produced with real effort, and supports nothing. The patterns below are named so reports and reviews can catch them by name, the same way the catalog names rule violations. Each entry: what it looks like, why the evidence lies, and the correction. The first two are the most common by a wide margin.

**`Stale-Evidence`.** A report cites a result from a run that pre-dates the change, a different build, or an environment that no longer exists - "tests pass" from Tuesday, when the change landed Thursday. The artifact is real; its connection to the current claim is not. Every piece of run-derived evidence reverts to E2 the moment the build or environment changes (3.4), and a claim resting on it must say "not verified" until re-run. Correction: every evidence line carries its build id and timestamp; review checks the build id against the change. The workflows file's CW-03 and CW-07 are the note-side defense: quotes are dated, and new claims re-derive before resting on old runs.

**`Green-Screenshot`.** A picture of a passing check with no command, no build, and no environment - the orphan artifact. It cannot be replayed, diffed, or disputed; it can only be believed. Correction: text over pixels for anything a command produces; screenshots only for visual states, and then with the URL, build, and state named. A report that is a gallery of green screenshots is a report with no evidence line in it.

**`Assertion-Costume`.** An E1 statement dressed in evidence vocabulary: "verified the flag is set", where the verification was remembering. The costume is the tell - words like "confirmed" and "checked" whose method cannot be named. Correction: ask "which command produced which artifact?" If there is no answer, the row is "not verified" and costs one command to fix.

**`Winner-Measurement`.** Twenty runs taken, the best reported. Performance work's favorite sin, because variance rewards it. The honest number is the median with the spread visible; the winner is a boundary condition of the measurement, not the measurement. Correction: three-plus repetitions, spread reported, best-of-N reserved for capacity planning where the best case is genuinely the claim.

**`Boundless-Benchmark`.** A number with no conditions: "p95 240ms" with no concurrency, no dataset size, no cache state, no environment. The number is unfalsifiable - nothing makes it comparable to the bound it is meant to satisfy, because the bound was defined on conditions the measurement does not name. Correction: C4's minimum - the bound defined before measuring, the conditions recorded with the number.

**`Borrowed-Verdict`.** Another session's or last quarter's evidence cited as this task's: "the security scan was clean" (in May), "QA verified this flow" (for the previous design). Borrowed evidence is E2; it may direct where to look, and it never carries a criterion (3.2). Correction: re-earn it at E4 under this build, or list it as context in a "not verified" row.

**`Demo-Fits`.** The verification exercises the path that was built for the demo: the seeded account, the three-row dataset, the flow without the tricky permission. Real users bring the other 99 percent. Correction: M-RUN step 3 uses data and volumes a user would have; M-BOUND induces the states the demo skipped. If the demo data was the only data, the claim is about the demo.

**`Console-Clean-Claimed`.** "No console errors" stated without the summary line that proves anyone looked - the panels were never opened, or the sweep never happened. This is R-META-26's `Worked-So-Ignore` in report form. Correction: the three summary lines (console, network, logs) are mandatory per M-OBS step 5; "0 errors, 1 warning (pre-existing, issue #902)" is a claim, "no errors" is a mood.

**`Paraphrased-Failure`.** The decisive line got summarized: "there was a null error somewhere in the service" instead of the trace. The paraphrase destroys exactly the information the next reader needs - the frame, the line, the identifier. Correction: verbatim layer (CW-03): errors, status codes, and decisive output lines are quoted byte-for-byte; interpretation lives in its own sentence.

**`One-Shot-Wonder`.** A single run of anything presented as a verdict - one benchmark run, one reproduction attempt of an intermittent defect, one scan. Single runs cannot distinguish signal from the noise every real system has. Correction: repetition scaled to the claim's variance - three for a stable benchmark, N-trials for an intermittent repro (M-CURL step 4) - with the count recorded.

**`Small-Flock`.** The sample was real but too small to support the generality: two browsers, one dataset percentile, the boundary tested at 11 items when the limit is 10,000. The evidence is genuine for its sample and silent beyond it. Correction: state the sample in the evidence line ("p95 at 1M rows, 32 concurrent"), and either expand the sample to the claim's scope or narrow the claim to the sample.

**`Moved-Goalpost`.** The bound was defined or redefined after the measurement arrived - "48ms, and under 50 is fine". A bound set after the number is a caption, not a criterion, and nobody can tell afterward whether the threshold was engineering or embarrassment. Correction: bounds are defined at definition time (Gate 1), recorded in the working note, and changes to them are dated decisions (R-META-12).

**`Silent-Server`.** The client-side check is reported as if it were the whole claim: "input validation verified" when only the UI was tested, "auth works" when only login was exercised. This is the third verdict's failure mode - the structurally incomplete claim reported complete. Correction: verdict three exists for exactly this; every input-, auth-, or integrity-dependent claim names its server clause, verified or owed.

**`Coverage-Inflation`.** Percentages standing in for questions answered: "92% coverage, therefore tested". Coverage counts execution, not assertion quality - the covered-but-unasserted branch is tested the way a revolving door tests security. Correction: coverage is collected only against a question ("are the changed branches asserted?"), and the answer cites the assertions, not the percentage.

<a id="8-worked-claim-to-evidence-chains"></a>

## 8. Worked claim-to-evidence chains

A chain is the full life of one claim (1.2) written compactly enough to audit in a minute: claim, criterion, method, the actual commands, the observed artifacts, the tier, the verdict, and the report line. Twenty-five chains follow, spanning all seven claim types, chosen for the traps each one demonstrates. They are templates in shape and realistic in content: substitute your project's commands, keep the structure.

**Chain anatomy.**

```text
CLAIM      the sentence, specific enough to settle
SERVES     criterion / gate / rule it feeds
METHOD     which of the nine, and which steps ran
RUN        commands as executed + build/environment named
OBSERVED   the artifacts, quoted verbatim where decisive
TIER       E-level with the one-phrase justification
VERDICT    verified / not verified / server must still enforce
REPORT     the exact line that goes into the verification table
NOTE       the trap this chain demonstrates
```

### 8.1 Chains for C1 ("it compiles")

```text
CHAIN 1 - the fresh-clone check
CLAIM:      the project builds clean with the change, from a fresh clone
SERVES:     Gate 3; prerequisite for C7
METHOD:     M-RUN step 1-2 applied to the build; C1 strong set
RUN:        git clone --depth 1 -b fix/export github:acme/catalog && cd catalog
            && npm ci && npm run build        (node 20.11.1, lockfile committed)
OBSERVED:   "tsc --noEmit: 0 errors"; "vite build: built in 41s,
            dist/assets/index-9f2c.js 214.4 kB"
TIER:       E4 - repeatable command, output captured, toolchain named
VERDICT:    verified
REPORT:     builds clean from fresh clone on node 20.11.1; bundle 214.4 kB
            (+3.1 kB over main) [E4]
NOTE:       the working-tree build alone would have missed the committed
            lockfile drift this check caught (dependency patched locally)
```

```text
CHAIN 2 - the build that was not what it claimed
CLAIM:      the docker image builds (Dockerfile changed)
SERVES:     Gate 3; C7 prerequisite
METHOD:     build the image, run it, curl the health route
RUN:        docker build -t catalog:9d21e0f .
            docker run --rm -p 8000:8000 catalog:9d21e0f &
            curl -f localhost:8000/health
OBSERVED:   image builds; container boots; /health -> 200
            {"status":"ok","build":"9d21e0f"}
TIER:       E5 - the artifact the pipeline will ship, started and probed
VERDICT:    verified
REPORT:     image catalog:9d21e0f builds, boots, health 200 with build id
            echoed [E5]
NOTE:       the health endpoint echoing the build id is what makes the
            stale-build trap impossible here; propose it if absent
```

### 8.2 Chains for C2 ("tests pass")

```text
CHAIN 3 - the baseline comparison
CLAIM:      the catalog suite passes with the change; the one failure is
            pre-existing
SERVES:     Gate 4; R-META-02 baseline discipline
METHOD:     suite run + baseline comparison
RUN:        pytest -q -k catalog          (build 9d21e0f, local, py3.12)
OBSERVED:   "44 passed, 1 failed (test_catalog_unicode_sort)"
            baseline note (10:02, pre-change): "42 passed, 1 failed
            (test_catalog_unicode_sort)" - same failure, named identically
TIER:       E4 - repeatable command; the comparison is the evidence
VERDICT:    verified
REPORT:     44 passed, 1 pre-existing failure (test_catalog_unicode_sort,
            unchanged from baseline); 0 new failures [E4]
NOTE:       without the recorded baseline the one failure would be
            unattributable, and the claim would be "mostly green"
```

```text
CHAIN 4 - the sensitivity proof
CLAIM:      the regression test fails without the fix and passes with it
SERVES:     Gate 4; R-META-21, R-META-22
METHOD:     red-to-green sequence
RUN:        git stash fix; pytest -q tests/test_export_limit.py
            -> "1 failed: export over 50k rows not capped"   (RED)
            git stash pop; pytest -q tests/test_export_limit.py
            -> "1 passed"                                     (GREEN)
TIER:       E4 - both halves of the sequence captured with commands
VERDICT:    verified (test is sensitive; fix is causal)
REPORT:     red-to-green shown: test fails on parent build, passes on
            9d21e0f [E4]
NOTE:       a green test that was never red proves nothing about the fix;
            this chain is the difference between a test and a talisman
```

```text
CHAIN 5 - the suite that could not fail
CLAIM:      "tests pass" as evidence for the new validation logic
SERVES:     Gate 4; exposes R-META-22 violation
METHOD:     audit the suite's assertions before accepting C2
RUN:        read the new tests: test_validation.py asserts
            `assert result is not None` for five cases
OBSERVED:   suite green (E4), but the assertions cannot distinguish the
            fixed behavior from the broken one - mutate the validator to
            accept everything, suite stays green
TIER:       E4 for the run; E1 for the claim it was cited to support
VERDICT:    not verified (for the validation claim)
REPORT:     suite passes but assertions are insensitive to the change;
            validation claim not verified - rewrite assertions per case [E4]
NOTE:       "tests pass" is evidence about the tests; the chain that
            matters is test -> assertion -> behavior, and this one has a gap
```

### 8.3 Chains for C3 ("the feature works")

```text
CHAIN 6 - the AC-matrix run
CLAIM:      the CSV export flow meets its four acceptance criteria
SERVES:     Gate 4; R-META-25
METHOD:     M-RUN steps 1-6 (AC order), M-OBS concurrent
RUN:        staging, build 9d21e0f, docker compose up -d; flow:
            login -> catalog -> filter -> export 50k -> download
OBSERVED:   AC-1 export completes 41s, file opens, 50,001 rows counted
            AC-2 progress bar shown during run, no frozen UI
            AC-3 cancel mid-export -> job stops, no file left, UI enabled
            AC-4 second export while first runs -> queued, message shown
            console: 0 errors, 1 warning (React #185, pre-existing, #902)
            network: 23 requests, 0 4xx/5xx
TIER:       E5 - target-shaped environment, direct observation per criterion
VERDICT:    verified (all four)
REPORT:     export AC matrix 4/4 on staging, build 9d21e0f [E5]; console
            and network summaries quoted above
NOTE:       the observations were written during the run (M-RUN step 3);
            reconstructing them an hour later is the memory-run trap
```

```text
CHAIN 7 - the failure path that was never triggered
CLAIM:      "error handling verified" for the import dialog
SERVES:     Gate 4; R-META-27; exposes Sunny-Day-Ship
METHOD:     audit: what evidence exists for the error state?
RUN:        search the session log for an induced failure of the import
            endpoint: none found. Induce it now:
            docker compose stop api; submit import
OBSERVED:   banner "import service unavailable - your file is saved locally,
            retry when service returns"; input preserved; retry after start
            completes the import
TIER:       E5 (after the induction) - E1 before it
VERDICT:    verified only after the trigger; the prior claim was assertion
REPORT:     import failure path exercised via stopped container: message
            verbatim above, draft preserved, retry completes [E5]
NOTE:       the correction took one command; the claim had been riding on
            nothing since the standup where it was first stated
```

```text
CHAIN 8 - the scripted end-to-end
CLAIM:      checkout-with-saved-card works, repeatably
SERVES:     Gate 4; C3 strong set; future sessions' re-verification
METHOD:     M-RUN codified: script the flow, map steps to criteria
RUN:        scripts/e2e_checkout.sh on staging, build 9d21e0f:
            login -> cart add -> checkout with saved card -> assert
            confirmation id present -> assert charge row in sandbox ledger
OBSERVED:   5/5 runs green; run 3 exposed a 1.2s double-charge risk in logs
            -> captured, filed, guarded with an idempotency key before ship
TIER:       E5 for the flow, E4 for the repetition
VERDICT:    verified, with the found issue fixed and re-run
REPORT:     e2e checkout 5/5 green on staging; script committed; one
            double-charge risk found and fixed during verification [E5/E4]
NOTE:       verification that finds and fixes a real defect paid for the
            script; a green-only script would have missed it
```

```text
CHAIN 9 - the demo-data trap
CLAIM:      the empty-state design works for first-time users
SERVES:     Gate 4; exposes Demo-Fits
METHOD:     M-RUN with data shaped like the target population
RUN:        the demo account had 40 rows; real first-run has 0. Re-run as
            a fresh user: signup -> first login -> catalog view
OBSERVED:   empty catalog renders a blank list section, no empty-state
            message, pagination shows "page 1 of 0"
TIER:       E5 - direct observation in the target-shaped condition
VERDICT:    not verified (claim inverted: the state is broken for the
            population it was designed for)
REPORT:     first-run empty state broken (blank list, "page 1 of 0");
            demo account masked this in earlier runs [E5]
NOTE:       the earlier "verified" was evidence about the demo account,
            not about users - the population is part of the claim
```

```text
CHAIN 10 - the state left behind
CLAIM:      a failed save does not lose the user's draft (R-META-30)
SERVES:     Gate 4; Group F rules
METHOD:     M-BOUND step 2-3: induce failure mid-edit
RUN:        staging; type 200 words into the composer; docker compose
            stop db mid-session; trigger save
OBSERVED:   toast "save failed - your draft is kept"; draft text intact
            after error; after db restart, save succeeds, all 200 words
            present in the stored record
TIER:       E5 - failure induced, state inspected, recovery completed
VERDICT:    verified
REPORT:     failed-save path: draft preserved in UI and persisted fully
            after recovery; message verbatim above [E5]
NOTE:      checking the toast alone (state amnesia) would have missed
            whether the words actually survived - the persistence check
            is the claim, the toast is the interface
```

### 8.4 Chains for C4 ("performance is acceptable")

```text
CHAIN 11 - the bounded measurement
CLAIM:      catalog search p95 < 300ms at 1M rows, 32 concurrent
SERVES:     Gate 4; AC-1; R-META-28
METHOD:     defined metric, repetitions, conditions (C4 minimum)
RUN:        staging (1,048,576 rows seeded); wrk -t4 -c32 -d30s
            x3 runs against build 9d21e0f
OBSERVED:   p95: 118ms, 121ms, 117ms  (median 118ms; spread 4ms)
            p99: 203ms, 209ms, 201ms
TIER:       E4 - repeatable, method and conditions recorded
VERDICT:    verified
REPORT:     search p95 118ms (3 reps, spread 117-121) at 1M rows, 32
            concurrent, staging [E4]
NOTE:       the bound was defined at Gate 1; the three reps are what let
            this line survive a reviewer asking "is it repeatable?"
```

```text
CHAIN 12 - the before/after pair
CLAIM:      the change improved export time 3x
SERVES:     Gate 4; R-META-28 "where the change is hot"
METHOD:     before/after on identical conditions
RUN:        main@a41f2c3: export 50k rows x3 -> 128s, 131s, 127s
            fix/9d21e0f:  same command x3    -> 41s, 41s, 42s
OBSERVED:   median 128s -> 41s (3.1x); CPU profile (M-PROF) shows the
            row-by-row insert replaced by COPY, 71% -> 12% of samples
TIER:       E4 both sides, same dataset, same machine
VERDICT:    verified
REPORT:     export 50k: 128s -> 41s median (3.1x), 3 reps each; profiler
            attributes to COPY rewrite [E4]
NOTE:       without the profile the attribution would be a guess; without
            the fixed conditions the comparison would be weather
```

```text
CHAIN 13 - the plan-shaped verdict
CLAIM:      the new query does not full-scan the catalog table
SERVES:     Gate 4; AC-3 ("no Seq Scan in EXPLAIN")
METHOD:     M-PLAN steps 1-4, before/after plans
RUN:        EXPLAIN (ANALYZE, BUFFERS) <query as sent by the app,
            captured from driver logs>
OBSERVED:   before: "Seq Scan on catalog (cost=0..28412 rows=1048576)"
            after:  "Index Scan using idx_catalog_trigram
                     (cost=0.42..8.31 rows=12) (actual rows=12)"
            estimate gap 0% after change (was 1.0 in estimate only)
TIER:       E3-E4 - inspected artifact with actual timings
VERDICT:    verified
REPORT:     EXPLAIN shows Index Scan on catalog at target volume;
            verbatim plan lines in evidence log [E3/E4]
NOTE:       the plan was taken with production-shaped row counts; the
            same query on a 12-row dev table shows the same Seq-to-Index
            flip and proves nothing about the planner at scale
```

```text
CHAIN 14 - the field-correlation check
CLAIM:      users experience the faster search, not just wrk
SERVES:     Gate 6 go/no-go; C4's lab-versus-field gap
METHOD:     lab pair (chain 12) + field sample
RUN:        deployed to staging with RUM instrumentation; 24h sample,
            1,900 searches
OBSERVED:   field p75 141ms (was 390ms the week prior); lab p75 96ms
            field is slower than lab and the direction matches
TIER:       E5 for the field number (production, real users); E4 lab
VERDICT:    verified for staging traffic; production claim pending deploy
REPORT:     search speedup confirmed by field sample: p75 390->141ms on
            staging over 1,900 searches [E5]; lab pair in chain 12 [E4]
NOTE:       the lab/field gap is normal and expected; what the field
            number buys is the answer to "did users feel it" - which no
            lab number can give
```

### 8.5 Chains for C5 ("it is secure enough")

```text
CHAIN 15 - the server clause
CLAIM:      the UI rejects invalid emails on the signup form
SERVES:     Gate 5; verdict three's discipline
METHOD:     M-BOUND (UI) + M-CURL (API), the pair
RUN:        UI: submit "not-an-email" -> inline error, no request sent
            API: curl -s -X POST /signup -d 'email=not-an-email'
OBSERVED:   UI: "enter a valid email address", form stays filled
            API: HTTP 422 {"error":"invalid_email"} - server rejects too
TIER:       E5 both sides, on build 9d21e0f staging
VERDICT:    verified (both halves of the claim)
REPORT:     signup email validation verified client- and server-side:
            422 with reason from the API when UI is bypassed [E5]
NOTE:       this is verdict three resolved; had the API echoed 200, the
            report would read "server must still enforce - API accepts
            invalid email (chain 15 evidence)"
```

```text
CHAIN 16 - the foreign-id probe (IDOR)
CLAIM:      users cannot read other users' export history
SERVES:     Gate 5; R-META-35
METHOD:     M-CURL variation set: same endpoint, swapped identity
RUN:        as user A (valid token): GET /exports -> own 3 rows
            as user A with B's export id: GET /exports/8812
OBSERVED:   GET /exports/8812 -> HTTP 404 {"error":"not_found"}
            (not 403 - and not B's data; the app scopes by owner, so a
            foreign id is indistinguishable from a nonexistent one)
TIER:       E5 - real tokens, real ids, captured responses
VERDICT:    verified for the read path; write path probed identically (PATCH
            -> 404), results in evidence log
REPORT:     export endpoints enforce ownership: foreign ids return 404
            for GET and PATCH, verbatim responses logged [E5]
NOTE:       testing as the owner (who can access everything) proves
            nothing; the probe is only interesting when it fails to
```

```text
CHAIN 17 - the fail-closed check
CLAIM:      unknown role states deny access rather than grant it
SERVES:     Gate 5; R-META-40
METHOD:     M-CURL with induced ambiguity
RUN:        valid token with role field removed from the session
            (decoded JWT, role claim deleted, re-signed in the test env)
            GET /admin/settings
OBSERVED:   HTTP 403 {"error":"insufficient_role"}; log line
            "authz deny path=/admin/settings reason=missing_role"
TIER:       E5 - induced ambiguity, captured refusal and its log line
VERDICT:    verified (fails closed)
REPORT:     authorization fails closed on missing role: 403 + deny log
            verbatim [E5]
NOTE:       fail-open systems pass every positive test and fail only
            this one; the ambiguity case is the test that matters
```

```text
CHAIN 18 - the secrets sweep
CLAIM:      no secrets in code, logs, or fixtures
SERVES:     Gate 5; R-META-36
METHOD:     scan + log inspection + fixture check
RUN:        git diff main..fix/9d21e0f | grep -inE "(api[_-]?key|secret|
            token|password|bearer)\s*[:=]"; grep -r "AKIA" .env* 2>/dev/null;
            staging logs (24h) searched for "authorization: bearer"
OBSERVED:   diff: 2 hits - both test fixtures using "sk_test_fake_do_not_use"
            .env files: no matches; logs: 3 hits of "bearer eyJ..." in
            httpx debug lines -> finding: debug logging logs tokens
TIER:       E4 for the scans (repeatable commands); the log hit is E5
VERDICT:    not verified - one finding open (tokens in debug logs)
REPORT:     secrets sweep: code clean, fixtures fake-only; FINDING: httpx
            debug logs emit bearer tokens - fix: set log level, re-sweep
            [E4/E5]
NOTE:       the sweep that found nothing proves nothing; the sweep that
            found the token proves the method works - both results are
            recorded, which is what makes the clean parts believable
```

### 8.6 Chains for C6 ("it is accessible")

```text
CHAIN 19 - the triaged scan
CLAIM:      the export dialog has no unhandled accessibility violations
SERVES:     Gate 4 accessibility item
METHOD:     M-AXE steps 1-2, per state
RUN:        axe DevTools on the dialog in 4 states: closed, loading,
            error, populated
OBSERVED:   closed/populated: 0 violations; loading: 1 (progress bar not
            announced - role="status" added); error: 1 (message not tied
            to field - aria-describedby added); re-scan: 0 in all states
TIER:       E4 (repeatable scans) + E5 (the fixes verified in re-scan)
VERDICT:    verified
REPORT:     axe 0 violations across 4 dialog states after two fixes
            (role=status, aria-describedby); initial findings and fixes
            listed [E4/E5]
NOTE:       the scan-only version of this chain had 2 unexamined
            violations - triage is what turns a scan into a verdict
```

```text
CHAIN 20 - the keyboard walk
CLAIM:      the export flow is fully keyboard-operable
SERVES:     Gate 4; C6 minimum
METHOD:     M-AXE step 3
RUN:        keyboard only: Tab from address bar through the flow:
            filter input -> filter button -> export button -> dialog:
            close -> format radios -> confirm
OBSERVED:   sequence recorded; focus visible at every stop; Enter and
            Space both activate the confirm; one trap found and fixed:
            the date-picker modal captured Tab until Escape was pressed
            (focus not returned) - fix: focus trap + restore, re-walked
TIER:       E5 - direct observation, sequence recorded
VERDICT:    verified after the trap fix
REPORT:     keyboard walk of export flow: 6 stops, focus visible, no
            traps after focus-restore fix; full sequence in evidence log [E5]
NOTE:       the trap lived in a third-party component; "we use a library"
            would have shipped it
```

```text
CHAIN 21 - the reader check
CLAIM:      screen readers announce the export status correctly
SERVES:     Gate 4; C6 minimum for dynamic states
METHOD:     M-AXE step 4, VoiceOver + NVDA
RUN:        trigger export with both readers; listen to: button focus,
            progress region, completion toast, error toast
OBSERVED:   VoiceOver: "export CSV, button" / "exporting, progress bar, 40
            percent" / "export complete" ; NVDA identical on the three
            regions; error toast announced politely via role=alert
TIER:       E5 - direct observation, announcements noted verbatim
VERDICT:    verified
REPORT:     VoiceOver and NVDA announce export button, progress, and
            completion/error states; announcements quoted [E5]
NOTE:      "the reader reads it fine" without the quoted announcements
            is the reader-summarized trap; the quotes are the evidence
```

### 8.7 Chains for C7 ("it is deployable")

```text
CHAIN 22 - the clean-environment boot
CLAIM:      the release artifact starts in a clean target-shaped env
SERVES:     Gate 6; C7 minimum
METHOD:     pipeline build + fresh env + smoke
RUN:        CI builds catalog:9d21e0f (the tagged artifact); deployed to
            a clean staging namespace: fresh DB, env vars from the
            deploy config only
OBSERVED:   migration 0042 applied ("applied 0042" in log); boot complete
            8s; /health 200 with build id; one smoke: search endpoint
            returns results
TIER:       E5 - the real artifact in the target-shaped environment
VERDICT:    verified
REPORT:     catalog:9d21e0f boots clean (fresh DB, deploy-config envs),
            migration applied, health 200, smoke pass [E5]
NOTE:       env vars listed by source in the evidence line - the missing
            MIGRATION_URL class of failure is invisible until this boot
```

```text
CHAIN 23 - the rollback rehearsal
CLAIM:      the release can be rolled back
SERVES:     Gate 6 rollback item; R-META-32
METHOD:     rehearse on staging before the release window
RUN:        deploy 9d21e0f; then redeploy previous a41f2c3 over it;
            run the migration compatibility check: 0042's table unused
            by a41f2c3 code; smoke both directions
OBSERVED:   rollback completes in 40s; app green on a41f2c3; one caveat
            recorded: rolling back past 0041 would require the documented
            downgrade (not rehearsed - out of scope, disclosed)
TIER:       E5 - the rehearsal happened, its log is the artifact
VERDICT:    verified for the current pair; the older-pair path disclosed
REPORT:     rollback a41f2c3 <- 9d21e0f rehearsed on staging: 40s, green;
            downgrade past 0041 documented but not rehearsed (residual) [E5]
NOTE:       an unrehearsed rollback is a hypothesis; the rehearsal is
            what converts Gate 6's checkbox into evidence
```

```text
CHAIN 24 - the alerting test
CLAIM:      monitoring will notice the failure mode
SERVES:     Gate 6 monitoring item
METHOD:     synthetic fault in the deploy target
RUN:        staging; stop the search service for 60s while the alert
            route is armed
OBSERVED:   alert "search 5xx rate > 5%" fired at 30s; routed to the
            on-call channel; recovery alert at 75s; runbook link present
TIER:       E5 - the alert arrived in the real channel
VERDICT:    verified for this failure mode; other modes listed as
            uncovered (residual: queue depth alert not configured)
REPORT:     5xx-rate alert verified live (fired 30s, recovered 75s,
            on-call routed) [E5]; queue-depth alerting still owed
NOTE:       monitoring that has never fired is a dashboard, not a
            monitoring system - the synthetic fault is the evidence
```

```text
CHAIN 25 - the config parity check
CLAIM:      staging verified what production will run
SERVES:     Gate 6; C7's config-parity strong item
METHOD:     diff staging and production configuration surfaces
RUN:        diff of deploy manifests + env var lists (names only, values
            redacted)
OBSERVED:   2 differences: RATE_LIMIT (200/min staging vs 100/min prod -
            intentional, documented) and FEATURE_NEW_EXPORT (absent in
            prod manifest - would have disabled the feature on launch!)
            -> flag added to the deploy config, verified present
TIER:       E3 - inspected artifacts (manifests) with the finding
VERDICT:    verified after the fix; without it: not verified
REPORT:     config parity checked: one launch-blocking diff found and
            fixed (FEATURE_NEW_EXPORT missing in prod manifest) [E3]
NOTE:       this chain found the release's biggest bug with a diff -
            the cheapest method in the file, on the highest-stakes claim
```

### 8.8 Reviewing someone else's chains

Chains are written to be audited, and the audit is short. A reviewer spends one minute per chain asking five questions; a chain that answers all five is solid, and a chain that fumbles one has found its weakest link.

```text
chain audit (one minute, five questions):
1. Does the claim state something settleable?      (specific, bounded)
2. Does the method match the claim type?           (6.1's matrix)
3. Could the commands be re-run today?             (build + env named)
4. Does the tier match the weight the report uses? (3.2's table)
5. Is the verdict one of the three, verbatim?      (no synonyms)
```

The two findings the audit most often surfaces are tier inflation (a chain that ends at E3 supporting a verdict that needs E4) and the missing server clause (a C5 chain that stopped at the UI). Both are honest-fix findings: name them, and the author either upgrades the evidence or moves the verdict - both outcomes are the format working.

### 8.9 When a chain cannot be completed

Sometimes the run is impossible: credentials missing, staging down, the feature needs hardware nobody has. The chain does not disappear - it terminates early, honestly, and records what would complete it.

```text
CHAIN 6B - the truncated chain, kept honest
CLAIM:      export flow works on the production-like environment
SERVES:     Gate 4; AC-1
METHOD:     M-RUN (blocked at step 1)
RUN:        staging unreachable this task ("401 invalid_api_key" from
            the deploy check, 14:02 - verbatim)
OBSERVED:   nothing beyond the block; local run completed (chain 6,
            E5 local) but staging evidence not collectable
TIER:       E1 for the staging claim
VERDICT:    not verified (on staging; verified locally - both stated)
REPORT:     export verified locally [E5, chain 6]; staging not verified -
            blocked on credentials (U4, batched question sent); cheapest
            settling method: re-run scripts/e2e_checkout.sh on staging
NOTE:       the truncated chain is why CW-04's blocked-handoff format
            exists; "blocked" is a status, not a verdict inflation
```

<a id="9-cross-references"></a>

## 9. Cross-references

This file is one of four documents that together define verification in the skill family. The division of labor, for whoever is reading two of them at once:

| Document | Its job | What it takes from here |
| --- | --- | --- |
| [collestro-skills.md](../../collestro-skills/SKILL.md) | States the ten non-negotiables and the seven gates | Gate 4's evidence demands become claim types and methods here |
| [rules/agent-non-negotiables-catalog.md](../rules/agent-non-negotiables-catalog.md) | Forty-five auditable rules with severities | Group D and E rules audit the chains this file defines; R-META-44/45 govern stopping |
| [workflows/context-and-session-management.md](../workflows/context-and-session-management.md) | Eight context workflows with artifacts | Its tier column and honest format are sections 3 and 4 here; its CW-08 inventory uses the verification table |
| [quality-gates.md](../quality-gates.md) | Printable gate checklists | Each gate item maps to the claim types and methods of sections 2, 5, and 6 |

The mapping is bidirectional and auditable: any gate item can name its claim type, any claim type can name its methods, any method can name its artifact and tier, and any verdict can name its evidence line. If any link in that sequence cannot be produced, the gap is the finding - and the fix is always the same shape: run the cheapest method that produces the missing artifact, and let the verdict follow the evidence rather than precede it.

Foundations Chapter 3 ([foundations.md](foundations.md)) supplies the research-side vocabulary this file deliberately does not duplicate: metric validity, triangulation, and the difference between qualitative and quantitative evidence. When the task's claims are about users rather than systems - "the redesign improves task completion" - start there; when they are about builds, flows, numbers, and boundaries, this file governs.

<a id="10-verification-recipes-by-task-type"></a>

## 10. Verification recipes by task type

A recipe is the shortest honest path from a task type to a complete verification table: which claims the task owes, which methods produce them, and in which order to run them so early evidence kills late work. Recipes assume the smallest sufficient change (R-META-13); a bigger change adds claims, not steps.

### 10.1 Bug fix

Claims owed: C2 (suite green, red-to-green shown), C3 (the defect's flow works; the failure path that produced the report is exercised), C1 implicitly.

1. Reproduce with the recorded command (M-CURL or M-RUN) - the reproduction is the bug's baseline; without it, nothing later counts as fixed.
2. Write the failing test first (R-META-21); capture the red.
3. Fix; capture the green; run the affected suite and compare against the recorded baseline (chain 3).
4. Exercise the fixed flow plus the failure state that reported the bug (chain 7's correction step).
5. Sweep the three surfaces (M-OBS); the fix's logs should show the healthy path.

Recipe table sketch: defect repro [E4] -> red test [E4] -> green suite vs baseline [E4] -> flow + failure path [E5] -> surfaces clean [E5]. Residual to name: neighboring flows touched by the fix.

### 10.2 New feature

Claims owed: C1, C2, C3 (full matrix), C4 if a performance budget exists, C5 for any input, C6 for any surface, C7 before release.

1. Define the AC list first; the claims are the ACs wearing C-labels (Gate 1).
2. Build in slices; each slice gets C2 evidence at minimum.
3. On the assembled feature: M-RUN the full matrix (chain 6), M-BOUND its boundaries, M-OBS throughout.
4. Any input or auth surface: the M-CURL pair (chain 15) - client and server halves.
5. Any surface: M-AXE minimum (chains 19-20); the states are the feature's states.
6. Budgeted performance: the bound defined at Gate 1, measured per C4's minimum (chain 11).

Recipe table sketch: build [E4] -> suite vs baseline [E4] -> AC matrix [E5] -> boundaries [E5] -> server clauses [E5] -> a11y minimum [E5] -> perf bound [E4] -> deployability [E5]. Residuals: whatever the matrix skipped - named, not hidden.

### 10.3 Performance work

Claims owed: C4 (the bound), plus C2 (nothing broke) and C3 (behavior preserved) - performance fixes break correctness embarrassingly often.

1. Reproduce and profile before touching code (M-PROF steps 1-5); the profile is the diagnosis, and the fix must name the mechanism it exploits.
2. Fix; re-measure under identical conditions for the before/after pair (chain 12).
3. Re-run the affected suite and the flow's AC matrix (chains 3, 6) - correctness first, speed second.
4. For data-layer work, the plan pair (chain 13) is the mechanism evidence.
5. Where the claim is about users, the field sample (chain 14) closes the lab-field gap.

Recipe table sketch: repro [E4] -> profile [E4] -> before/after [E4] -> plan pair [E3/E4] -> suite + matrix [E4/E5] -> field sample [E5]. Residual: the load shape not tested.

### 10.4 Security review

Claims owed: C5 across the surface list, plus verdict-three clauses for every client-side check.

1. Enumerate the surface: inputs, outputs, auth boundaries, secrets, third-party code, dependencies (Gate 5's checklist is the skeleton).
2. Per surface item, the negative test (chains 16-17 style): foreign ids, expired and malformed tokens, oversized and hostile payloads, the ambiguity case.
3. The server clause for every UI-validated rule (chain 15); any missing enforcement is a finding with a severity.
4. The secrets sweep (chain 18) and the dependency scan, both with findings triaged.
5. Fail-closed probes on the auth paths; the deny log line is part of the evidence.

Recipe table sketch: surface list [E3] -> per-item negative tests [E5] -> server clauses [E5] -> secrets + deps [E4/E5] -> fail-closed [E5]. The security report is an artifact of this recipe, not a summary of it.

### 10.5 Accessibility pass

Claims owed: C6 for the changed surfaces, in all their states.

1. Scan per state (chain 19); triage everything; fix or accept with reasons.
2. Keyboard walk the flow; record the sequence; fix traps (chain 20).
3. Reader pass on changed elements and dynamic states; quote announcements (chain 21).
4. Manual-judgment list: label-name matches, link meaning, heading order, contrast pairs measured.
5. Where platform differences matter (mobile, kiosk), M-RUN on the target device (R-META-29).

Recipe table sketch: per-state scans [E4/E5] -> keyboard sequence [E5] -> reader announcements [E5] -> manual list [E3] -> device run [E5]. Residual: reader/OS combinations not covered, named.

### 10.6 Release

Claims owed: C7 (the artifact), plus the release's C3/C4/C5/C6 rows carried from the feature work - Gate 6 consumes their evidence.

1. Pipeline build of the tagged artifact; boot in the clean target-shaped env (chain 22).
2. Migration applied on scratch; reversibility stated (R-META-33).
3. Rollback rehearsed to the previous artifact (chain 23); config parity diffed (chain 25).
4. Monitoring verified by synthetic fault (chain 24); runbook linked.
5. The go/no-go record cites the verification table, residuals first (R-META-44).

Recipe table sketch: tagged build + clean boot [E5] -> migration log [E3] -> rollback rehearsal [E5] -> alert test [E5] -> parity diff [E3]. Residual: the rehearsal's uncovered path, disclosed as chain 23 does.

### 10.7 Data migration

Claims owed: C7-flavored (applied, reversible), C2 for the touched suites, plus integrity claims that C3's vocabulary covers with row-count and reconciliation criteria.

1. Apply to scratch; capture the log (the migration's E3).
2. Define the reconciliation criterion before migrating: row counts, checksums, spot queries - the bound first (C4's discipline applied to correctness).
3. Run the reconciliation on the migrated copy; the diff output is the evidence.
4. Exercise the application's flows against the migrated data (chain 6 shape); the queries the migration touches get plan pairs (chain 13).
5. Rehearse the downgrade or document its impossibility explicitly (residual, disclosed).

Recipe table sketch: scratch apply [E3] -> reconciliation [E4] -> app flows on migrated data [E5] -> plan pairs [E3/E4] -> downgrade status [disclosed]. Residual: production-only data shapes, named.

### 10.8 Debugging an intermittent failure

Claims owed: C2's flake accounting, C3 for the reproduced defect, plus the diagnosis chains (M-BISECT, M-PROF, M-CURL loops).

1. Write the reproduction as a counted loop (M-CURL step 4); N and the failure count are the baseline evidence.
2. Establish the known-good/known-bad pair; bisect with the mechanical oracle (M-BISECT steps 1-3) when history is the suspect.
3. Profile or instrument under the reproduced load; corroborate the suspect with a focused measurement (M-PROF step 5).
4. Fix; re-run the counted loop - the failure count drops to zero over the same N, and that pair of counts is the claim's evidence.
5. The regression test follows the same counted shape where the flake source allows.

Recipe table sketch: N-trial repro [E4] -> bisect verdicts [E4/E5] -> profile + corroboration [E4] -> fixed loop N-trials [E4] -> regression test red-to-green [E4]. Residual: the environments the N-trials did not cover.

### 10.9 Reading a recipe you cannot finish

Recipes end early the same way chains do: at the first environment the task cannot reach. The completion rule is 6.4's - closest tier, named substitution, disclosed gap - and the verification table is written from what exists, with the uncollected rows carrying "not verified" and their cheapest settling method. A recipe that ran to 70 percent and reported honestly is a finished recipe; one that ran to 90 percent and reported "done" is an unfinished one with paperwork.

<a id="11-frequently-asked-verification-questions"></a>

## 11. Frequently asked verification questions

The questions that come up when the taxonomy meets a real deadline. Each answer states the rule, the reason, and the exit if the rule cannot be followed. Order follows the task lifecycle: claims first, methods second, reporting last.

**Q1. The change is tiny - a one-line guard. Do I owe chains?**
You owe the claim, not the ceremony. A one-line guard owes one chain: the boundary it guards, induced for real (M-BOUND step 2), plus the suite against the baseline (chain 3). That is two commands and one report line. What tiny changes do not get is an exemption from the verdict vocabulary - "should be fine" is not smaller than a chain, it is more expensive than one.

**Q2. Tests pass and I exercised the flow - can I skip the surface sweep?**
The sweep is how "works" becomes "works and is healthy". The flow succeeding and the console being clean are different claims (M-OBS's purpose line), and the sweep costs two minutes at the end of a run you already did. Skip it and your C3 evidence covers behavior but not health, and the report should say which - but at that price, run the sweep.

**Q3. How many repetitions make a measurement honest?**
Enough to expose the variance, which depends on the variance. Three is the floor for stable systems (chain 11); counted loops of 10-50 for intermittence (M-CURL step 4); a full step-up for load claims. The honest alternative to a fixed count is reporting the spread alongside the median - a reviewer who sees "118, 121, 117" trusts the number; one who sees "118ms" asks how many runs you threw away.

**Q4. My criterion is unmeasurable - "the UX feels better". What now?**
Either find the observable underneath it or move the claim out of the verification table. "Feels better" decomposes into candidates: task time, error rate, support contacts, SUS score - pick one, define its bound, and it becomes C4-shaped. If the task cannot decompose it, the criterion belongs in Gate 1 as a hypothesis, not in Gate 4 as a claim; verification tables do not carry moods in either direction.

**Q5. Can a code review substitute for runtime verification?**
No, and the distinction is the E3/E5 line. Review inspects artifacts of intent; runtime observes artifacts of behavior. Whole failure classes - configuration, data volume, network posture, browser defaults - are invisible to the best reviewer and obvious in the first run. Review complements chains (8.8's audit is itself review-shaped); it never replaces them, and a report that lists "reviewer approved" as the evidence for a works claim has cited E3 for a C3 criterion.

**Q6. The suite is slow; can I run a subset and still claim "tests pass"?**
Yes, with the selection rule stated and the claim narrowed to the subset - "tests pass" becomes "the catalog suites pass (selection: -k catalog, rule: the change surface)". What breaks honesty is the narrowing without the label. CI exists to run the full suite; the working note records "full suite delegated to CI run #5103" and that borrowed result is E2 until the pipeline confirms it.

**Q7. Where do screenshots belong?**
States, not checks. A screenshot is the right artifact for "the empty state renders this" and the wrong one for "the export succeeds" - the latter is text, commands, and counts. When a screenshot is the evidence (visual claims, reader output where text is impossible), name the URL, build, and state in the evidence line, and keep the check-shaped evidence in text alongside it.

**Q8. What is the minimum verification for a prototype or spike?**
The claims you will act on. A spike that decides "we will build approach B" owes evidence that B does the hard part: the riskiest flow exercised (M-RUN compressed), the risky boundary probed (M-BOUND on it), and the decision recorded with the spike artifacts linked (R-META-41). What a spike does not owe is the full matrix - but "prototype" is not a verdict synonym; anything the decision rests on gets its chain.

**Q9. How do I verify without breaking the bank on third-party services?**
The service's sandbox is the target environment for its claims; the sandbox's fidelity is part of the evidence line ("Stripe test mode - production parity is the webhook signature check, documented"). Where no sandbox exists, the contract test plus one real integration smoke (6.2's row) is the honest floor, and the report names what real traffic could still change. The residual is disclosed; it is never zero by silence.

**Q10. The bug only reproduces in production. Now what?**
Downward substitution with guardrails: staging with production-shaped data volume first (6.2's row), then the production-safe probes - logs and metrics around the failure window (M-OBS server-side), feature-flagged fixes on a canary cohort, and the counted-loop discipline applied to the production-safe reproduction. What is never acceptable is "testing in production" as a substitute for the rehearsal - the flag and the rollback (chain 23) are what make production experimentation recoverable.

**Q11. Who decides the bound in C4 - the agent or the user?**
The bound is a Gate 1 artifact: proposed by whoever writes the definition, confirmed by whoever owns the outcome. An agent that invents a bound silently has invented a criterion (R-META-12's domain); a user who says "make it fast" has not given a bound until the proposal is accepted. The bound, once set, is changed only by a dated decision - Moved-Goalpost is how performance work loses its meaning.

**Q12. Can I mark "verified" based on last sprint's evidence plus my reasoning?**
That is Borrowed-Verdict plus Verify-By-Reasoning, and the answer is no twice. Borrowed evidence is E2 and supports context only (3.2); reasoning about what probably still holds is E1. The upgrade path is one command (3.3) in most cases - re-run the borrowed evidence's method against your build. If the run is genuinely impossible, the verdict is "not verified" with the reason, and the report is stronger for it, not weaker.

**Q13. What about automated E2E suites - do they make M-RUN obsolete?**
They make it repeatable, not obsolete. A mapped E2E suite is E5 for the flows its steps cover and E4 for their repetition (3.5's first case) - the mapping is what keeps it honest. What no E2E covers is the judgment layer: whether the empty state reads well, whether the error message helps, whether the flow feels sane. The suite carries the regression duty; the human run carries the quality duty; C3's minimum is the union.

**Q14. How do I handle a claim I can verify only destructively?**
The 6.4 safety pattern: verify the guard and the recovery, test the core on a copy with stated fidelity, disclose the untested core. Chains 23's disclosure style is the model - "downgrade past 0041 documented but not rehearsed (residual)". What is not acceptable is declaring the destructive path "verified" from its neighbors; the residual line exists precisely so the reader knows what was and was not exercised.

**Q15. My project has flaky tests. How do I report C2 at all?**
Flakes are a finding, not a fate: quarantine with an issue link, report the suite's verdict as "green excluding quarantined (issue #903)", and state the quarantine's size - a suite that is 30 percent quarantined is a suite with a problem, and the C2 verdict should say so rather than glide. Never normalize the flake into retries-until-green; that is Winner-Measurement applied to truth.

**Q16. Is there such a thing as too much verification?**
Yes, and R-META-45 names the stop. Past convergence, more runs are spend without information - and worse, they are often spend to avoid the report, the same way re-reading avoids the note (CW-01's step 10 made the same point about reading). The tell is the criterion not moving while the artifact count grows. Stop, write the table, send the report; the next criterion will tell you what else needs collecting.

**Q17. How do I verify changes to things I cannot execute - CI configs, IaC, policies?**
The method list is shorter but real: plan/validate modes (terraform plan, kubectl apply --dry-run, policy lint) produce E3 artifacts; a pipeline run on a branch produces E4 for the build path; the deployability chain (22-25) applies to infrastructure the same way it applies to apps. The claim vocabulary survives translation: "deployable" for an IaC change means planned, applied to a scratch environment, and smoke-tested - the same shape with different commands.

**Q18. What evidence should a commit message or PR description carry?**
The verification table's rows that the change's reviewers need: the claims, their verdicts, the evidence pointers, and the residuals. Link the full report for large changes; inline the table for small ones. The bar is the cold reviewer from 8.8: can they replay your chains from the description alone? If the answer requires a private session log, the description is not done.

**Q19. How does this file interact with the Security Gate's report format?**
The Security Gate (collestro-secure) defines the security report's structure; this file defines what its rows may claim. C5's minimum is the evidence floor for every surface item the gate lists; the third verdict is how client-side findings are reported honestly; chain 18's sweep is the secrets row's method. When the gate's checklist and this file's claims disagree, the gate decides what to check and this file decides what counts as checked.

**Q20. What single habit prevents most anti-evidence?**
Write the evidence line while the run is on the screen - method, command, observed, tier, verdict, in one sentence, now. Every pattern in section 7 is easier to commit hours later, when memory has smoothed the runs into a story; the discipline of writing the line during the run is what keeps the story honest. It is the same reflex the workflows file demands for notes (CW-02's update triggers) and quotes (CW-03's verbatim layer): capture beats recall, every time.

<a id="12-making-verification-stick"></a>

## 12. Making verification stick

Everything above defines what good verification is; this section is about the harder problem - making it happen on the next task, under deadline, without a reviewer holding the checklist. The levers are small: a table template that is cheaper to fill than to skip, a review protocol that costs minutes, and an adoption path that starts where the payoff is immediate.

### 12.1 The template that gets used

Templates work when filling them is easier than improvising. The verification table of 4.3 is the template this file bets on, and its working version is six columns wide and one row per criterion - it fits in a pull-request description, a task tracker field, or a chat message. Teams that adopt it report the same two effects: writing the row forces the method question ("which of the nine produces this?") at the moment it is cheap to answer, and the residual-risk column quietly normalizes naming gaps, which is the culture shift most verification cultures are missing.

A variant worth pre-installing: the empty table with the criterion column prefilled from the definition gate, pasted into the task description at Gate 1. The rows exist before the code does; filling verdicts becomes the natural end of the task instead of a writing chore at its end. The workflows file's CW-08 relies on the same table for its inventory - one template, written once, consumed twice.

### 12.2 The review protocol

Reviewing verification is different from reviewing code: the reviewer is auditing chains, not diffing logic. The five-question audit of 8.8 is the whole protocol, and it scales by sampling - one chain per claim type, the chains behind any go/no-go decision in full. What the reviewer is hunting are the section 7 patterns, and the hunt is cheap because the patterns have signatures:

| Pattern | Review signature | One-line probe |
| --- | --- | --- |
| Stale-Evidence | Evidence line without a build id, or a build id older than the change | "Which build did this run against?" |
| Green-Screenshot | Evidence cells holding images where commands belong | "Which command produced this?" |
| Assertion-Costume | "verified" rows with no method named | "How was this verified?" |
| Winner-Measurement | A single number where repetitions were owed | "How many runs, and what was the spread?" |
| Silent-Server | C5 rows without the server clause | "What does the API do when the UI is bypassed?" |
| Moved-Goalpost | Bounds appearing after numbers | "When was this bound defined?" |

A review that asks six one-line probes and reads the table once catches most anti-evidence; it costs less time than the rework one shipped `Silent-Server` costs. The protocol is also self-policing in the useful direction: authors who know the probes are coming pre-answer them, and the table becomes complete by anticipation rather than enforcement.

### 12.3 Adopting without a mandate

Verification practices spread by demonstrated artifacts, not by memos - the same lesson the workflows file's Q10 states for its own adoption. The sequence that works starts where payoff is immediate and unambiguous:

1. **Start with the baseline discipline** (R-META-02): one recorded test run before the first edit. Its payoff - correctly excluding pre-existing failures from blame - lands the first time a session avoids chasing a failure it did not cause.
2. **Add the verification table** to PR descriptions next: it is visible to every reviewer, and reviewers start asking for it by name, which is adoption by request rather than by policy.
3. **Introduce the three verdicts** when the first "mostly done" dispute happens; the vocabulary settles in one conversation what used to take meetings.
4. **Bring the methods in per task**, not per team: the task that needs M-PLAN gets the plan pair; the team learns methods by watching them pay.

What not to do: launch the whole apparatus at once. A team handed nine methods, five tiers, three verdicts, and twenty-five chains will adopt the vocabulary of none of them. Two artifacts that pay immediately, then the vocabulary as it becomes load-bearing - the same order the drills file uses for its rotation.

### 12.4 The maintenance loop

Verification practices decay the same way checklists do - by accretion and drift - and the decay is visible in the same place: the reflection record. The loop that keeps this file alive is the gap-capture discipline the workflows file defines (CW-08, 10.2): a verification failure that recurs becomes a check-phrased addition to the recipe (section 10) or the review signatures (12.2), with the incident dated. Captures that never fire again get retired at the quarterly review, which keeps the file a tool rather than a sediment.

Three specific maintenance hooks: new claim types (a task type this file's seven do not cover) get their entry added in section 2's format - meaning, minimum, strong, insufficient, false positives, serves; new methods earn a section 5 entry only when a recipe needs them twice; and the chains of section 8 are refreshed whenever a chain's commands stop running on a current toolchain - a stale chain teaches the wrong procedure as confidently as a missing one.

<a id="13-the-verification-session-hour-by-hour"></a>

## 13. The verification session, hour by hour

To make the abstract concrete, here is a real-shaped verification session for a mid-size feature - the export flow used throughout this file - compressed to its timeline. The point is not the feature; it is where verification work actually happens inside a task that also builds, and how little wall-clock time the discipline costs when it is interleaved instead of bolted on.

```text
09:00  Gate 1: criteria written; the empty table (12.1) pasted into
       the task; bounds set: export 50k < 60s (C4), no new a11y
       violations (C6), server-side validation stated (C5)
09:20  build + baseline: npm run build clean [E4]; pytest -q catalog
       -> "43 passed" recorded as the note's baseline line
09:40  slice 1 (export query): TDD - failing test first, red captured;
       implement; green; suite vs baseline -> 44 passed, 0 new
10:30  slice 2 (streaming response): same red-to-green rhythm;
       M-PLAN on the new query -> Index Scan quoted [E3/E4]
11:30  slice 3 (UI button + progress): build; axe scan on the three
       states -> 1 finding (progress not announced); role=status added;
       re-scan clean [E4/E5]
13:00  integration: full flow M-RUN on staging build 9d21e0f;
       observations written per AC during the run [E5]; M-OBS summary
       line: 0 errors, 23 requests, 0 4xx/5xx
13:40  boundaries (M-BOUND): cancel mid-export, double submit,
       oversized filter -> all handled, states recorded verbatim
14:10  server clause (M-CURL): POST /export without session -> 401;
       malformed payload -> 422; verbatim responses in the log [E5]
14:30  performance: wrk x3 -> p95 118/121/117 [E4]; bound met
14:45  the table is already full - verdicts were written as each
       chain closed; residual column: "relevance under 1M-row
       filter not load-tested", "NVDA untested this pass"
15:00  report sent: table + two named residuals; CW-08 inventory
       copies the table; done by 15:10
```

The shape to notice: no verification phase exists. Every chain closed within minutes of the work it verifies, and the report wrote itself from the table. The session's verification cost was roughly ninety minutes of an eight-hour task - and it caught two real defects (the unannounced progress bar, the missing server clause) that would otherwise have been found by a reviewer or, worse, by neither.

<a id="14-glossary"></a>

## 14. Glossary

One line each; the section reference carries the full definition.

| Term | Definition | Where |
| --- | --- | --- |
| Claim | A sentence asserting something about the work, specific enough to settle | 1.2 |
| Criterion | The gate item or AC the claim serves | 1.2 |
| Method | One of nine collection techniques (M-RUN to M-BISECT) | 5 |
| Run | An execution in a named environment against a named build | 1.2 |
| Artifact | What a run leaves: quotable, storable, datable | 1.2 |
| Verdict | Verified / not verified / server must still enforce | 4.1 |
| Evidence line | The one-line citation: method, artifact pointer, tier | 4.2 |
| Tier | Low / Medium / High / Highest - the weight the evidence carries | 3 |
| E1 | Asserted: no artifact behind the statement | 3.1 |
| E2 | Borrowed: produced outside this task or before this change | 3.1 |
| E3 | Inspected artifact: produced by the change, inspected and quoted | 3.1 |
| E4 | Measured, repeatable: method, command, conditions recorded | 3.1 |
| E5 | Direct observation: the claim's behavior in the target environment | 3.1 |
| Negative evidence | A boundary exercised without failure; recorded with its command | 1.3 |
| Residual | The named gap that remains after verification | 4.3 |
| Stale evidence | Run-derived evidence whose build or environment no longer holds | 3.4, 7 |
| Orphan artifact | An artifact with no run behind it | 1.3, 7 |
| Chain | The full life of a claim, written to be audited | 8 |
| Reproduction | The recorded command that makes a defect observable | 5.8, 10.8 |
| Bound | The pre-declared threshold a measurement is judged against | 2.4 |
| Reconciliation | Row-count/checksum criteria migrated data is judged by | 10.7 |
| Server clause | The owed server-side half of a client-verified claim | 4.1 |
| Triage | The fixed/accepted/false-positive accounting of scan findings | 5.7 |
| Sensitivity proof | Evidence that a test can fail (mutation or red-to-green) | R-META-22 |
| Convergence | The point past which more collection adds no information | R-META-45 |

<a id="15-closing"></a>

## 15. Closing: the file in one paragraph

A claim worth making is worth a chain: criterion, method, run, artifact, tier, verdict. The seven claim types say what can honestly be claimed; the nine methods say how to produce what backs it; the five levels say how much the backing weighs; the three verdicts say how to report it when it is there and when it is not; the anti-patterns say what the shortcuts look like so they can be named on sight. None of it requires tooling beyond a command line and the willingness to write the evidence line while the run is still on the screen - which is the habit the whole file exists to install, and the one the next session will thank this one for.

<a id="16-method-selection-the-task-to-claims-flow"></a>

## 16. Method selection: the task-to-claims flow

Section 6's tables answer "which methods does this claim need"; this section answers the upstream question in task order - which claims does this task owe, and in what sequence should their evidence be collected so early evidence kills late work? The flow is four steps, and it runs at Gate 1, before any code changes.

```text
step 1 LIST the claims the task's outcome implies
       "add a rate-limited public API endpoint" implies:
       C1 (builds), C2 (suite green), C3 (endpoint works,
       including the 429 path), C5 (public surface: auth,
       input, abuse), C4 (the limit holds under burst),
       C6 (nothing user-visible -> none), C7 (deployable)
       |
step 2 CROSS OUT what the change surface does not touch
       C6 has no surface -> no claim, record why in the note
       (a crossed-out claim with a reason is evidence of scoping;
        a forgotten one is a gap)
       |
step 3 ORDER by risk and by dependency
       C1 first (nothing else can run), C2 next (baseline),
       then the highest-blast-radius claim - here C5, because
       public surfaces fail in public - then C3, C4, C7 last
       |
step 4 NAME the method and the artifact per claim (6.1)
       C5 -> M-CURL boundary set + fail-closed probe
       C4 -> defined bound, wrk x3, the 429 path under burst
       ...
       the list is the task's verification plan; paste it
       into the empty verification table (12.1) as rows
```

The flow's value shows in what it prevents. Listing claims before code exists turns "we should check security somewhere" into a named row with a named method; ordering by blast radius means the risky evidence is collected while there is still time to change the design; crossing out with reasons keeps scope decisions auditable (R-META-09). The plan rows then fill themselves during the task - each slice closes its chains, and the report is assembled from rows that already exist.

**A worked selection, continued.** The rate-limited endpoint's plan, in final order:

| # | Claim | Method | Bound or shape | When |
| --- | --- | --- | --- | --- |
| 1 | C1 builds | build + lint | clean, 0 new findings | per slice |
| 2 | C2 suite green | pytest + baseline compare | 0 new failures | per slice |
| 3 | C5 input + auth | M-CURL variation set | 401/422 verbatim | endpoint done |
| 4 | C5 fail-closed | M-CURL ambiguity probe | deny + log line | endpoint done |
| 5 | C4 limit holds | M-CURL burst loop + wrk | 429 after N; fair shares | endpoint done |
| 6 | C3 endpoint works | M-RUN + M-OBS | AC matrix incl. 429 UX | integrated |
| 7 | C7 deployable | pipeline boot + smoke | fresh env, health 200 | release |

Row 5 is the instructive one: the rate limit is simultaneously a performance claim (the burst), a security claim (the abuse path), and a behavior claim (the 429 experience) - one method run, M-CURL's burst loop, produces the evidence for all three rows because the claims share a mechanism. Recognizing shared mechanisms is the main economy in method selection; the plan is where it gets noticed.

<a id="17-verification-in-the-pipeline"></a>

## 17. Verification in the pipeline: CI as an evidence source

A pipeline is a verification machine that runs unattended, and most teams let its evidence evaporate - the green check is consumed and forgotten. This section treats CI as a first-class evidence source: what it can prove, what it cannot, and how to wire its artifacts so chains can cite runs that no human watched.

### 17.1 What CI can and cannot prove

CI's evidence is strong for claims about the build path and weak for claims about the runtime world. Concretely:

| Claim class | CI strength | Why |
| --- | --- | --- |
| C1 compiles, from a clean clone | E5 - it is the canonical fresh environment | no local state to hide lockfile drift |
| C2 suite green | E4-E5 - repeatable, recorded, artifact-logged | the log is the artifact; the run is reproducible |
| C3 feature works | E3 at best - unless a mapped E2E suite runs against a real stack | no browser, no data volume, no user |
| C4 perf acceptable | E4 if a benchmark job exists and its conditions are pinned | runner variance is real; pin the runner class |
| C5 secure enough | E4 for scans and dependency audits; E1 for everything behavioral | the scanner proves the scan, not the posture |
| C6 accessible | E4 if axe runs in the pipeline against rendered states | states not rendered are states not scanned |
| C7 deployable | E4-E5 when the pipeline deploys to a staging target and smokes | this is the closest CI gets to the real world |

The rule that falls out: CI evidence is cited for the build-path claims it actually makes, and runtime claims keep their human-run chains. A green pipeline plus a human M-RUN is the standard pair; neither substitutes for the other, and a report that cites CI for C3 is citing E3 for an E5 claim - the tier table's job is to catch exactly that.

### 17.2 Wiring the artifacts

Evidence that evaporates at pipeline end is evidence nobody can cite. Four wiring habits make CI runs citable:

1. **Persist the artifacts**: test summary lines, axe reports, benchmark outputs, scan results - uploaded as build artifacts or written to a tracked location, not buried in scrolling logs. The evidence line then points at `run #5103 / artifact test-summary.txt`, which resolves for any reader with repo access.
2. **Echo the build identity**: the health endpoint echoing the commit sha (chain 2), the log header carrying the branch and run number - build identity inside the artifact is what separates citable evidence from folklore.
3. **Pin the conditions**: benchmark and scan jobs record their runner class, dataset version, and tool versions in their output. A number without these is E1 wearing a pipeline's uniform.
4. **Fail loudly, not softly**: flaky quarantine (Q15) and accepted findings are recorded in the pipeline output itself, so a green run's meaning is readable without archaeology - "green excluding quarantined (issue #903), 2 accepted findings (#901, #902)".

### 17.3 The CI chain

A pipeline-sourced chain looks like this, and differs from a human chain only in provenance:

```text
CLAIM:      the catalog suite is green on the release candidate
SERVES:     Gate 4; C2
METHOD:     pipeline suite job (M-RUN steps applied to CI)
RUN:        CI run #5103 (build 9d21e0f, ubuntu-22.04 runner,
            pytest -q, full suite - no selection)
OBSERVED:   "45 passed, 1 failed (test_catalog_unicode_sort)" +
            note line: failure named in baseline (pre-existing)
TIER:       E5 for the build-path claim: canonical clean
            environment, run recorded, artifact retained
VERDICT:    verified
REPORT:     suite green on run #5103 (full, unselected); 1
            pre-existing failure per baseline [E5]
NOTE:       CI cannot say the flow works for a user - that row
            keeps its M-RUN chain; the two rows coexist in the table
```

### 17.4 Retention and decay

Pipeline evidence decays with the same triggers as any run-derived evidence (3.4): a new build reverts it to E2 for the new build, a runner image change breaks comparability of benchmark numbers, a dataset refresh invalidates scan baselines. Retention has a floor, not a ceiling: keep the artifacts for the life of the change plus its review window - long enough that a dispute six weeks later can be settled by re-reading, and any claim still being made at that age is re-earned at E4 rather than defended from the archive.

<a id="18-case-studies"></a>

## 18. Case studies: three failures and one rescue

Four compact cases, each real-shaped, each decided by evidence discipline or its absence. They are teaching stories: the pattern names are the ones sections 7 and the catalog use, and each case ends with the habit that would have changed the outcome.

### 18.1 The export that was verified three times and still failed

A team shipped an export feature with three layers of green: 200 unit tests passed, the E2E suite's export scenario passed, and the demo in the release review worked. The first week of production produced forty support tickets: exports of real catalogs - 200k to 3M rows - timed out. Every green had been true; none had been evidence for the claim that mattered. The unit tests proved the row mapper; the E2E proved a 50-row fixture; the demo proved a marketing dataset. The claim that shipped was "exports work for the catalogs users actually have", and its evidence tier had been E1 all along - asserted by analogy, never measured (C4's bound had never been defined; Small-Flock and Demo-Fits together).

The habit that changes the outcome: at Gate 1, the bound "export under 60s at 3M rows" would have entered the criteria, and one wrk-style run against a production-shaped dataset would have failed loudly at Gate 4 - for the cost of one afternoon. The case is the file's argument for bound-first claims in miniature: the cheapest moment to discover the dataset was wrong was before the code existed.

### 18.2 The auth bypass that a curl would have caught in a minute

A dashboard shipped with role-gated navigation: admins saw the settings screens, users did not. Authorization was "verified" - everyone tested could see exactly what their role allowed. A competitor's security researcher visited the settings URL directly and got the settings. The evidence had covered visibility (the UI hides what you cannot do) and skipped enforcement (the API never checked) - Silent-Server, at product scale. The server clause of verdict three existed precisely for this claim, and the M-CURL pair that produces it is two commands.

The habit: every auth-surface claim gets the direct-request probe - the endpoint hit without the UI, as the wrong identity, expecting the refusal captured verbatim (chains 15-17). One minute of M-CURL against three endpoints would have moved the claim from asserted to verified, or found the gap while it cost nothing.

### 18.3 The performance fix that broke correctness

Under pressure to fix a slow report, a developer replaced the row-by-row ORM writes with a bulk COPY - the profiler's dominant flame, gone; the benchmark's p95 fell by four times; the fix shipped with a green unit suite. Two days later, finance reported the report's totals were wrong for edge rows: the COPY path skipped the model's computed columns, which the ORM path had applied. The suite had covered the ORM path; the optimization had quietly left it. The verification story had a strong C4 chain and no C3 chain - performance work's classic asymmetry, and the reason the 10.3 recipe pairs every re-measurement with a re-run of the behavior matrix.

The habit: the recipe's rule that performance fixes re-run the affected flows against the baseline (chains 3 and 6), with the computed-column case exactly the kind of difference a plan pair and a row-level reconciliation would have surfaced. Speed claims ride on correctness claims; the file orders them that way so the pairing is structural, not hopeful.

### 18.4 The rescue: bisect against a three-week-old certainty

A checkout flow began failing intermittently after a release; the team "knew" the failure predated their changes - it had to be the new gateway. The counted loop (M-CURL step 4) showed one-in-twelve failures; the reproduction was packaged as a two-minute oracle; git bisect walked three weeks of history and named a commit that touched none of the checkout code - a logging library upgrade that changed how timeouts were retried, which the gateway change had merely exposed. The mechanism line (M-BISECT step 5) took an hour; the fix was four lines; the "known" gateway cause had spent the team two days of protective changes that did nothing.

The habit: Memory-Bisect is the named trap - endpoints verified by running the reproduction, not by recalling dates. The case is also the budget argument for mechanical oracles: the entire rescue cost eleven bisect steps and one afternoon, cheaper than either of the two theories the team had been defending.

### 18.5 What the four cases share

Every failure ran through a gap the vocabulary names, and every rescue ran through a method that costs minutes. The pattern across them: the failures were not caused by missing effort - three of the four had heavy verification activity - but by evidence aimed at the wrong claim: the fixture instead of the population, the UI instead of the endpoint, the number instead of the behavior, the memory instead of the history. Aim is the whole game; the claim taxonomy is how aim gets stated, the methods are how it gets executed, and the verdicts are how misses get admitted before users find them.

<a id="19-evidence-line-gallery"></a>

## 19. Evidence line gallery: one per method

A gallery of the evidence line each method produces - a good line and the bad line it replaces, side by side. The good lines are copy-shaped: method, run, observation, tier, verdict, all present; the bad lines are real-shaped: the sentences that appear in reports when the line was written from memory after the fact.

**M-RUN**

```text
GOOD: login -> create reminder -> restart container -> reminder
      persists, build 9d21e0f, staging [E5]
BAD:  "tested the reminder feature and it works"
```

**M-BOUND**

```text
GOOD: 10,000-char filter value -> "400 Invalid filter length",
      input preserved, no crash; empty filter -> empty state shown
      [E5]
BAD:  "edge cases are handled"
```

**M-OBS**

```text
GOOD: console: 0 errors, 1 warning (React #185, pre-existing,
      issue #902); network: 23 requests, 0 4xx/5xx; log: no new
      entries above INFO during the flow [E5]
BAD:  "no console errors observed"
```

**M-PLAN**

```text
GOOD: EXPLAIN (ANALYZE) on staging (1.0M rows): Index Scan using
      idx_catalog_trigram (actual rows=12), was Seq Scan on main
      [E3/E4]
BAD:  "the index is being used now"
```

**M-PROF**

```text
GOOD: py-spy 30s capture, 200 requests: ranker fallback = 71% of
      CPU samples (was 71% on main; now 12% after COPY rewrite)
      [E4]
BAD:  "we profiled it and fixed the hot spots"
```

**M-LIGHT**

```text
GOOD: Lighthouse perf 3 runs, throttled-simulated, cold cache:
      LCP 2.1/2.0/2.2s (median 2.1, was 3.4); reports retained at
      reports/lh-9d21e0f [E4]
BAD:  "Lighthouse score improved"
```

**M-AXE**

```text
GOOD: axe on export dialog, 4 states: 0 violations after 2 fixes
      (role=status, aria-describedby); keyboard walk: 6 stops, no
      traps; VoiceOver announcements quoted [E4/E5]
BAD:  "accessibility checked, no issues found"
```

**M-CURL**

```text
GOOD: POST /signup email=not-an-email (UI bypassed) -> 422
      {"error":"invalid_email"}; GET /exports/8812 as user A ->
      404; both on build 9d21e0f staging [E5]
BAD:  "the API validates input properly"
```

**M-BISECT**

```text
GOOD: bisect 9d21e0f..a41f2c3, oracle repro.sh (1 fail in 12 on
      bad, 0/12 on good): first bad = 7c41a92 (httpx bump);
      verified red/green at both ends [E4/E5]
BAD:  "it started failing around three weeks ago"
```

The gallery's pattern is blunt: the good lines all name a run and an observation; the bad lines all gesture at an activity. Nothing in a good line is hard to write - each was produced in the minutes its method takes - which is the standing refutation for every bad line: the honest version costs less than the memory it replaces.

<a id="20-one-minute-audit-before-sending"></a>

## 20. The one-minute audit before sending

Before any report, handoff, or pull request leaves the session, sixty seconds against six checks. This is the file compressed to a pre-flight; it exists because most evidence failures are visible in the report before anyone else sees it.

```text
[ ] 1. Every claim has a verdict from the three, verbatim -
      no "mostly", no "basically", no synonyms.
[ ] 2. Every verified row has an evidence line: method,
      artifact pointer, tier, build id.
[ ] 3. Every input/auth/integrity row has its server clause -
      verified both sides, or "server must still enforce".
[ ] 4. Every residual is named in the residual column, and
      the disclosures lead the report, not trail it.
[ ] 5. Every number carries its conditions (env, dataset,
      repetitions); every scan finding is triaged, none ignored.
[ ] 6. The build id is current: nothing cited predates the
      change it is cited for (the Stale-Evidence sweep).
```

Failing a check mid-audit is cheap by design: each failure maps to one command or one sentence - re-run the stale test, quote the response, name the residual. The audit's real function is timing, not detection: it forces the sweep at the moment fixes are still minutes away, before the report ships and the gaps become someone else's tickets.

<a id="21-quick-reference-card"></a>

## 21. Quick-reference card

The file on one screen: claims, methods, tiers, verdicts, and the five questions an auditor asks.

```text
CLAIMS   C1 compiles | C2 tests pass | C3 feature works |
         C4 perf acceptable | C5 secure enough |
         C6 accessible | C7 deployable        (section 2)
METHODS  M-RUN    run the app, exercise the flow
         M-BOUND  induce the boundaries for real
         M-OBS    console + network + logs swept
         M-PLAN   EXPLAIN the queries that matter
         M-PROF   profile under reproduced load
         M-LIGHT  lab web vitals, 3 runs, conditions pinned
         M-AXE    scan per state + keyboard + reader
         M-CURL   bypass the UI, vary one thing at a time
         M-BISECT mechanical oracle, verified endpoints
                                              (section 5)
TIERS    E1 asserted < E2 borrowed < E3 inspected artifact
         < E4 measured repeatable < E5 direct observation
         Low = E1-E2 (context only) | Medium = E3 |
         High = E4 | Highest = E5               (section 3)
VERDICTS verified | not verified | server must still enforce
         - no fourth verdict; disclosure leads the report
                                              (section 4)
AUDIT    settleable claim? method matches? rerunnable?
         tier matches weight? verdict verbatim?  (8.8)
```

The card's four blocks are the file's four verbs: claim it, collect it, weigh it, verdict it. Everything else - the recipes, the case studies, the pipeline wiring, the gallery - exists to make those four verbs fast enough that the honest report and the quick report become the same report.

<a id="22-frequently-confused-pairs"></a>

## 22. Frequently confused pairs

Six pairs that get conflated in reports, with the distinguishing test for each. Most verification disputes in review are one of these pairs wearing a disagreement's clothes.

**"Tests pass" versus "the feature works".** The first is C2, evidence about a suite; the second is C3, evidence about a flow in a running world. The distinguishing test: could the claim's evidence be invalidated by a configuration change, a data volume, or a browser default? If yes, it needed C3 evidence, and a suite cannot provide it. The pair is why Gate 4 lists both items separately, and why a report merging them into "tested and works" has made neither claim.

**E4 versus E5.** Both are strong tiers, and the difference is the world they live in: E4 is a repeatable measurement, E5 is the claim's behavior observed where the claim is about. A staging benchmark of a production claim is E4; the deployed flow exercised is E5. The distinguishing test: does the evidence environment match the claim's environment word for word? If the claim says "production" and the evidence says "staging", the row is E4 supporting a disclosed gap, not E5.

**Boundary versus failure path.** A boundary is an input or state at its limit (empty, huge, malformed); a failure path is what the system does when something behind it breaks (backend down, 401, timeout). The distinguishing test: is the trigger something the user sends (boundary) or something the world does (failure)? Both are M-BOUND's territory, but they fill different matrix cells, and skipping the second because the first passed is the Sunny-Day-Ship shape in miniature.

**Residual versus open question.** A residual is a named gap in evidence for a claim being reported now ("NVDA untested this pass"); an open question is an unknown that governs future work ("does relevance hold with the trigram index?"). The distinguishing test: does it block the verdict's wording (residual) or the next decision (open question)? Residuals live in the report's table; open questions live in the working note with their retiring experiments - and a residual that survives two tasks has become an open question with an owner.

**Reproduction versus regression test.** The reproduction is the recorded command that makes the defect observable today; the regression test is the automated assertion that keeps it observable forever. The distinguishing test: does it need the session's environment and data (reproduction) or does it run in the suite's world (test)? Both matter, in this order - repro first, because a fix without one is a guess; test second, because a fix without one is a relapse waiting for scheduling.

**Verdict three versus "not verified".** "Server must still enforce" is a completed verification with a stated structural limit: the client half was proven, the server half is named as owed. "Not verified" is an absent verification: nothing was proven. The distinguishing test: did the client-side evidence actually run and pass? Confusing the two in either direction corrupts both - treating verdict three as "not verified" hides completed work, and treating it as fully "verified" reopens Silent-Server.

<a id="23-adoption-checklist"></a>

## 23. Adoption checklist

For the task, the session, or the team - the file's practices as checkboxes, smallest first. A session adopts rows 1-3 on its next task; a team adds one row per sprint, in order.

```text
SESSION (next task):
[ ] 1. Bounds and criteria named before measuring (Gate 1)
[ ] 2. Baseline test run recorded before the first edit
[ ] 3. Evidence line written while the run is on screen
[ ] 4. One boundary and one failure path per changed flow
[ ] 5. Verification table (4.3) in the report; verdicts verbatim

TEAM (per sprint, in order):
[ ] 6. Verification table expected in every PR review
[ ] 7. Server clause mandatory for input/auth claims
[ ] 8. Flaky tests quarantined with issue links, never retried
       into green
[ ] 9. Benchmark and scan jobs pin conditions and persist
       artifacts (17.2)
[ ] 10. Reflection (CW-08) audits one chain per task; findings
       feed the recipes (section 10)
```

Row 3 is the keystone: every other row is a consequence of evidence being written at the moment it exists, and every section 7 pattern is a consequence of it not being. Start there; the rest of the file is the grammar that habit grows into.

<a id="24-sample-verification-report"></a>

## 24. A complete sample verification report

Everything from section 4 assembled into one small report - the shape a reader should be able to expect. The feature is the export flow used throughout; the report is deliberately short, because completeness is about the verdicts, not the length.

```markdown
## Verification report: CSV export (build 9d21e0f, staging)

Disclosures first:
- AC-5 (pagination for exports over 500k rows) is not verified:
  staging dataset caps at 1M; the 500k+ path was exercised only at
  1.0M. Cheapest settling method: export the 3M-row archive on
  staging when the dataset refresh lands (ticket DATA-214).
- Security exception: rate limiting is verified at the staging
  threshold (100/min); production's 50/min is configured, not
  exercised. Server clause below covers the enforcement mechanism.

| # | Criterion | Verdict | Evidence (method, pointer) | Tier | Residual |
|---|-----------|---------|----------------------------|------|----------|
| AC-1 | export 50k rows < 60s | Verified | M-RUN: staging, 41s, 50,001 rows counted (note 13:05) | E5 | none known |
| AC-2 | progress feedback, no frozen UI | Verified | M-RUN: progress region announced; UI responsive during 41s run | E5 | none known |
| AC-3 | cancel mid-export is clean | Verified | M-BOUND: cancel at 12s -> job stopped, no file, UI re-enabled (note 13:44) | E5 | partial-file check on server pending (DATA-216) |
| AC-4 | second export queues | Verified | M-BOUND: double submit -> "queued behind current export" message, order kept | E5 | none known |
| AC-5 | pagination over 500k | Not verified | dataset cap; see disclosure above | - | settling method named |
| AC-6 | malformed filter rejected | Server must still enforce | M-BOUND: 5 hostile payloads rejected in UI [E5]; M-CURL: POST /export malformed -> 422 {"error":"invalid_filter"} [E5] | E5 | none - both halves proven |
| AC-7 | no new accessibility violations | Verified | M-AXE: 0 violations across 4 states after 2 fixes; keyboard walk 6 stops, no traps; VoiceOver quotes in log | E4/E5 | NVDA not run this pass |
| AC-8 | search p95 < 300ms unchanged | Verified | wrk x3: 118/121/117ms at 1M rows, 32 concurrent (note 14:30) | E4 | not exercised at 32+ concurrency |

Suite: 45 passed, 1 pre-existing failure (test_catalog_unicode_sort,
baseline 10:02) - CI run #5103, full suite [E5].
Surfaces: console 0 errors / 1 pre-existing warning (#902); network
23 requests, 0 4xx/5xx; logs clean above INFO [E5].

Waivers: none. Decision record: streaming export over synchronous
build (why: 3.1x, chain 12; changes if exports exceed 5M rows).
```

What makes the report complete is not its length but its structure: disclosures lead; every row has six cells; verdicts are the three words; the suite, surfaces, and decision records are present; and the two named gaps - the 500k pagination and the production rate threshold - are attached to settling methods rather than to hopes. A reviewer can replay any row from the pointers, which is the definition of done for this file: not that every criterion passed, but that every claim states exactly what stands behind it.

<a id="25-where-to-start"></a>

## 25. Where to start, in reading order and in practice order

For the reader with ten minutes: sections 2.8, 3.1, and 4.1 give the claim table, the tier ladder, and the verdicts - the vocabulary that makes reports auditable. For the session starting a task now: section 16's flow produces the verification plan, and section 20's audit checks it before the report leaves. For the team adopting over a quarter: section 12's sequence, one row per sprint, anchored by the sample report of section 24 as the target shape.

In practice, the order that has worked is vocabulary first, discipline second, depth third:

```text
week 1   claim types + verdicts; every report carries the table
week 2   baselines and evidence lines; the audit's six checks
week 3   the methods the current tasks actually need, from 6.1
week 4+  chains, tiers, and the case studies as calibration
```

The file does not ask to be memorized - it asks that no claim ever again appear in a report without its three companions: a method that produced evidence, an artifact that holds it, and a tier that says how much it weighs. Everything else is the machinery for keeping those three companions cheap enough to bring along every time.

<a id="appendix-gate-item-map"></a>

## Appendix: gate items to claims and methods

Every checkable item from Gates 3-6 in [quality-gates.md](../quality-gates.md), mapped to the claim type that formalizes it and the method that produces its evidence. Gate 1 and Gate 7 items are definition and reflection work respectively - they consume this file's vocabulary rather than its methods.

| Gate item | Claim | Method(s) |
| --- | --- | --- |
| G3 "no secrets, debug, or dead code" | C5 | M-OBS (log sweep), secrets scan (chain 18) |
| G3 "input validated, auth enforced" | C5 | M-BOUND (client), M-CURL (server clause) |
| G3 "error/loading/empty/edge states handled" | C3 | M-RUN (states), M-BOUND (edges) |
| G4 "tests pass" | C2 | suite + baseline compare (chain 3) |
| G4 "application was run" | C3 | M-RUN |
| G4 "boundaries exercised" | C3 | M-BOUND |
| G4 "failure paths tested" | C3 | M-BOUND (failure half) |
| G4 "console, logs, network inspected" | C3 health | M-OBS |
| G4 "accessibility checked" | C6 | M-AXE |
| G4 "performance measured where hot" | C4 | M-LIGHT / M-PROF / M-PLAN, per layer |
| G4 "verified on real device/browser" | C3/C6 | M-RUN, M-AXE on target |
| G5 "no unsafe HTML, eval, unvalidated URLs" | C5 | M-BOUND (payload set), M-CURL |
| G5 "no secrets in code or logs" | C5 | secrets sweep (chain 18) |
| G5 "forms/auth hardened, server-side stated" | C5 | M-CURL pair (chain 15) |
| G5 "third-party scripts pinned, minimal" | C5/C7 | M-OBS (network), dependency scan |
| G5 "failure states handle 401/403/404/429/5xx/offline" | C3/C5 | M-BOUND failure matrix |
| G6 "monitoring and alerting live" | C7 | synthetic fault (chain 24) |
| G6 "rollback tested" | C7 | rehearsal (chain 23) |
| G6 "go/no-go recorded" | R-META-44 | verification table as the record |

The appendix is the bridge a gate-checker walks: from a checkbox to the claim that formalizes it, to the method whose artifact settles it. When a gate item cannot name its row here, the item has no evidence plan - which is exactly the finding the checker should write, and exactly what section 16's planning flow prevents when it runs at Gate 1.

End of file. The companion documents are [collestro-skills.md](../../collestro-skills/SKILL.md) for the method, [rules/agent-non-negotiables-catalog.md](../rules/agent-non-negotiables-catalog.md) for the auditable rules, and [workflows/context-and-session-management.md](../workflows/context-and-session-management.md) for the context discipline that keeps the evidence alive across sessions.
