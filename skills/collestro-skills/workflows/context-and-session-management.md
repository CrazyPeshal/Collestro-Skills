# Context and session management workflows

This file turns the context discipline stated in [collestro-skills.md](../../collestro-skills/SKILL.md) into eight runnable workflows. The entry file says what context discipline is; this file says what to do, in what order, with what verification, and where each workflow usually fails. The rule-level audit language it cites lives in the [non-negotiables catalog](../rules/agent-non-negotiables-catalog.md), and the claim-and-evidence vocabulary it points to lives in [evidence-and-verification-methods.md](../references/evidence-and-verification-methods.md).

A coding agent's output quality is bounded by two things: what is in its context, and how faithfully it records what it learned before that context decays. These workflows treat both as engineering problems with artifacts and checks: reading has an order (CW-01), notes have a format (CW-02), summaries have a policy (CW-03), handoffs have a template (CW-04), skill loading has deferral rules (CW-05), tool spending has a ledger (CW-06), stale notes have freshness classes (CW-07), and task ends have a protocol (CW-08). None of the eight requires special tooling - only the willingness to write things down before they are needed.

<a id="table-of-contents"></a>

## Table of contents

- [1. Scope, vocabulary, and budgets](#1-scope-vocabulary-and-budgets)
- [2. Workflow inventory](#2-workflow-inventory)
- [3. Workflow CW-01: Reading order for an unfamiliar repository](#3-workflow-cw-01-reading-order-for-an-unfamiliar-repository)
- [4. Workflow CW-02: Working note format and lifecycle](#4-workflow-cw-02-working-note-format-and-lifecycle)
- [5. Workflow CW-03: Summarizing before context loss](#5-workflow-cw-03-summarizing-before-context-loss)
- [6. Workflow CW-04: Multi-session task handoff](#6-workflow-cw-04-multi-session-task-handoff)
- [7. Workflow CW-05: Deferring optional skills](#7-workflow-cw-05-deferring-optional-skills)
- [8. Workflow CW-06: Tool-call budgeting](#8-workflow-cw-06-tool-call-budgeting)
- [9. Workflow CW-07: Re-read versus trust the working note](#9-workflow-cw-07-re-read-versus-trust-the-working-note)
- [10. Workflow CW-08: End-of-task reflection protocol](#10-workflow-cw-08-end-of-task-reflection-protocol)
- [11. Cross-workflow quick reference](#11-cross-workflow-quick-reference)
- [12. The eight workflows on a second domain](#12-the-eight-workflows-on-a-second-domain)
- [13. Drills: training exercises per workflow](#13-drills-training-exercises-per-workflow)
- [14. Operational questions](#14-operational-questions)

<a id="1-scope-vocabulary-and-budgets"></a>

## 1. Scope, vocabulary, and budgets

<a id="1-1-what-this-file-covers"></a>

### 1.1 What this file covers

The eight workflows cover the lifecycle of a task's context: how a repository is read (CW-01), how findings are kept (CW-02), how large artifacts are compressed without losing evidentiary value (CW-03), how work crosses a context or session boundary (CW-04), how skill loading stays minimal (CW-05), how the session's own tool spending is tracked (CW-06), how notes are trusted or refreshed (CW-07), and how a task closes with its lessons captured (CW-08).

Not covered here, on purpose: the quality gates themselves (see [quality-gates.md](../quality-gates.md)), the rule-level audit definitions (see the catalog), the claim-and-evidence taxonomy (see the evidence file), and the routing decision of which domain skill to activate (see [routing.md](../routing.md)). Those files decide what must be true; this file decides how to keep enough context to make it true.

<a id="1-2-vocabulary"></a>

### 1.2 Vocabulary

| Term | Definition in this file |
| --- | --- |
| Session | One continuous agent run with a shared context window. |
| Working note | The durable, agent-maintained artifact holding goal, constraints, decisions, open questions, and next step (CW-02). |
| Verbatim layer | The part of a note that must survive byte-for-byte: errors, commands, criteria (CW-03). |
| Handoff note | A working note specialized for transfer to another session or person (CW-04). |
| Deferral | A recorded postponement of a skill activation, with a nameable trigger (CW-05). |
| Context budget | The deliberate cap on tool calls and loaded material for the task (CW-06). |
| Staleness | The gap between a note's claim and the current repository state (CW-07). |
| Reflection | The structured close of a task: evidence inventory, decisions, gaps, follow-ups (CW-08). |

<a id="1-3-default-budgets"></a>

### 1.3 Default budgets

Budgets are starting points, not laws; the task-type column maps to the routing table's primary skill. CW-06 explains how to adjust them with recorded reasons.

| Task type | Read calls | Execute calls | Write calls | Working note from |
| --- | --- | --- | --- | --- |
| One-line fix, precise spec | 3-6 | 2-4 | 1-2 | First verified step |
| Bug fix, cause unknown | 8-14 | 8-15 | 3-5 | Before the first hypothesis |
| Feature slice (one endpoint or screen) | 10-18 | 10-20 | 5-8 | Before the first edit |
| Refactor with tests | 12-20 | 12-24 | 6-10 | Before the first edit |
| Review of a PR | 8-15 | 2-5 | 2-4 | After the first pass |
| Release or incident | 10-16 | 15-30 | 5-8 | Immediately |

<a id="1-4-standing-rules"></a>

### 1.4 Standing rules

- Write before you trust your memory: every workflow here ends in an artifact, not in a feeling.
- Evidence over volume: one stack trace beats ten unrelated files; the entry file's principle, operationalized in CW-03.
- The note is the session's state; the context window is only its cache. When they disagree, the note wins (CW-07).
- Deferral is a decision with a trigger: CW-05 requires a re-evaluation point, never a vague "later".
- Boundaries are where context dies: compaction, handoff, and task end each have their own workflow, and skipping them is how detail is silently lost.

<a id="1-5-artifact-conventions"></a>

### 1.5 Artifact conventions

All artifacts in this file are plain text or markdown files inside the project (a `notes/` directory, the task tracker, or the PR description), never chat scroll. A file can be read, diffed, linked, and found by the next session; chat cannot. The location of each artifact is recorded in the handoff (CW-04) and checked during reflection (CW-08).

<a id="2-workflow-inventory"></a>

## 2. Workflow inventory

| ID | Workflow | Phase | Primary output | Key rules |
| --- | --- | --- | --- | --- |
| CW-01 | Reading order for an unfamiliar repository | Understand | Change surface in the working note | R-META-01, R-META-03 |
| CW-02 | Working note format and lifecycle | All | Living working note | R-META-07, R-META-41 |
| CW-03 | Summarizing before context loss | All | Verbatim layer + summaries | R-META-05 |
| CW-04 | Multi-session task handoff | Boundary | Handoff note + recovery | R-META-41 |
| CW-05 | Deferring optional skills | Activation | Deferral list with triggers | R-META-13 |
| CW-06 | Tool-call budgeting | All | Budget ledger | R-META-45 |
| CW-07 | Re-read versus trust the working note | All | Freshness decisions | R-META-01 |
| CW-08 | End-of-task reflection protocol | Close | Reflection record + archive | R-META-42, R-META-43 |

The workflows are ordered by when they first fire, but most run repeatedly: CW-02 and CW-06 run throughout, CW-03 and CW-07 run at every context-risk moment, CW-05 runs at every phase change, and CW-04 runs at every boundary. Only CW-01 and CW-08 are naturally once-per-task.

<a id="3-workflow-cw-01-reading-order-for-an-unfamiliar-repository"></a>

## 3. Workflow CW-01: Reading order for an unfamiliar repository

The reading order exists because reading is the most expensive activity an agent performs and the least often planned. An unfamiliar repository is not read file by file; it is read in an order that yields the maximum decision-relevant information per call: manifests for structure, CI for ground truth, tests for behavior, then the affected area. Documentation is read late and with suspicion, because it drifts.

**Trigger.** First contact with a repository, a new service inside a monorepo, or an area never opened in this session. Do not run when the task is a one-line fix with a precise spec pointing at an exact file and line - then read only that file, its callers, and its test.

**Inputs.** The task statement; repository access; the ability to run commands.

**Decision tree.**

```text
unfamiliar repo + defined task
  |
  +-- Does the task name exact files/lines?
  |     yes -> read those files + their tests; jump to step 10
  |     no
  |        v
  +-- [1] Manifest (package.json / pyproject.toml / go.mod / Cargo.toml)
  |       scripts, entry points, dependency families
  |        v
  +-- [2] CI config (.github/workflows, Jenkinsfile, .gitlab-ci)
  |       the build/test/lint commands the team actually runs
  |        v
  +-- [3] Run fastest relevant suite -> BASELINE (record in note)
  |       green? note "baseline: N passed"
  |       red?   note failures verbatim; they pre-date your work
  |        v
  +-- [4] Entry points: main/bootstrap, routes, workers
  |        v
  +-- [5] Grep the task's nouns -> affected area (2-6 files usually)
  |        v
  +-- [6] Read affected files + callers + tests  (R-META-01)
  |        v
  +-- [7] Config/env surface: .env.example, settings, flags
  |        v
  +-- [8] Docs (README/ARCHITECTURE) LAST, as claims to verify
  |        v
  +-- [9] Write change surface + open questions into working note
          v
  +-- [10] Three-question stop test (3.4) -> pass: STOP reading
```

**Procedure.**

1. Read the manifest. Note the language, the package manager, the scripts, and the dependency families (framework, ORM, test runner). Three facts matter already: how to build, how to test, how to run.
2. Read the CI configuration before any application code. CI is the team's ground truth for what "passing" means; the commands there are the ones your later verification must use, not your defaults.
3. Run the fastest relevant test suite to establish the baseline (R-META-02). Record the exact command and result line in the working note, including pre-existing failures verbatim.
4. Locate the entry points: application bootstrap, route definitions, background workers. One level deep only - you are drawing a map, not reading a novel.
5. Grep for the task's nouns: endpoint names, model names, UI labels, error strings. The hits define the affected area; expect two to six files, and be suspicious if you find none (record the miss rather than guessing).
6. Read the affected files together with their callers and tests (R-META-01). For each file, state its role in one sentence; if you cannot, you have not understood it and must not edit it.
7. Read the configuration surface: `.env.example`, settings modules, feature flags. Most "works on my machine" failures are visible here before the first run.
8. Read documentation last and treat every claim as a hypothesis to verify against code. Where docs and code disagree, the code wins and the disagreement becomes a recorded finding.
9. Write the working note's first full version (CW-02): goal, constraints, change surface, open questions, next step.
10. Apply the three-question stop test below. Passing it means further reading is only justified by a named open question - if you keep reading without one, you are spending budget to avoid writing the note.

<a id="3-1-the-three-question-stop-test"></a>

### 3.1 The three-question stop test

Reading stops when all three are answerable without re-reading. This is the workflow's exit condition; it converts "I should understand the codebase" into a checkable state.

| Question | Pass condition | If failing |
| --- | --- | --- |
| What changes? | The change surface is a written list of files/modules/schemas | Continue step 6 reading; do not edit yet |
| What proves it? | The verification method names commands from CI or the baseline run | Continue step 2/3; adopt the team's commands |
| What is still unknown? | Open questions are listed, each with its retiring experiment | Write the questions; unknowns without experiments are risks (R-META-10) |

**Worked example.** Task: "the search results list is slow on the catalog page." Repository: Next.js frontend + FastAPI backend.

```text
[1] manifest (backend/pyproject.toml):
    fastapi, sqlalchemy, pytest; scripts: make test-api
[2] CI (.github/workflows/api.yml): pytest -q --timeout=60
[3] baseline: cd backend && pytest -q -k catalog
    -> 42 passed, 1 failed (test_catalog_unicode_sort)  [pre-existing]
[4] entry points: backend/app/main.py, app/api/routes/{catalog,search}.py
[5] grep "search" -> routes/search.py, models/catalog.py,
    services/ranker.py, frontend/app/catalog/page.tsx
[6] read routes/search.py (180 lines) + caller page.tsx (95 lines)
    + test_search.py ; note: ranker loads ALL rows then sorts in Python
[7] env: SEARCH_BACKEND=pg (default) | ts (unused flag -> open question)
[8] ARCHITECTURE.md claims "search is indexed" - no index seen in
    models/catalog.py -> docs stale, finding recorded
[9] working note written: surface = 3 backend files + 1 migration
[10] stop test: what changes (yes) / what proves it (wrk + EXPLAIN,
     commands found in CI comments) / unknowns (U1 relevance, U2 flag)
stop reading: further reads need a named U-question first
```

**Verification.**

- The working note contains: baseline line, change surface, and open questions - each traceable to a tool call in the session log.
- You can answer, without re-reading: build command, test command, entry file, affected files, and one surprise the reading produced.
- Every doc claim you intend to rely on has been verified against code or is listed as an open question.

**Failure points.**

- `Read-Everything` - opening forty files "to understand the codebase"; the budget dies and the surface never gets written. Fix: the order above with the step-10 exit condition.
- `Docs-First` - trusting a stale README and building on a removed API. Fix: docs last, claims verified.
- `Skip-Baseline` - first test run happens after your edit; nothing is comparable afterward. Fix: step 3 is mandatory.
- `Map-Without-Note` - reading produced understanding that decays before the first edit. Fix: step 9 before step 10.
- `Nouns-Missing` - greps return nothing, so the agent picks the most similar-looking file. Fix: record the miss as an open question and broaden terms (plurals, domain synonyms) rather than guessing.
- `One-Level-Too-Deep` - "drawing the map" turns into reading every import chain. Fix: entry points at one level; deeper only when the change surface demands it.

<a id="3-2-variation-monorepo-or-multi-service"></a>

### 3.2 Variation: monorepo or multi-service setup

When the repository hosts several services, first decide which service the task lives in, then run CW-01 scoped to it. Route by the task's nouns: an endpoint name belongs to the service exposing it, a UI string to the frontend. Cross-service calls discovered during reading are recorded in the change surface with their direction and contract - they are where integration failures hide.

| Service type | First reads | Entry point clues | Baseline command pattern |
| --- | --- | --- | --- |
| Frontend app | package.json, next.config/vite.config | app router, main.tsx, pages/ | typecheck + unit tests |
| API service | pyproject/go.mod, OpenAPI spec | main.py, cmd/api, routes | pytest/go test on the tagged area |
| Worker/queue | Dockerfile/procfile, scheduler config | worker.py, jobs/ | unit tests + one job run in dry mode |
| Library | package manifest, public API index | src/index, lib.rs | full suite (it is the product) |
| Infrastructure | module tree, tfvars/examples | main.tf, k8s overlays | plan/validate (never apply in CW-01) |

**Failure points specific to this variation.**

- `Whole-Monorepo-Read` - reading every service "for context"; instead, read the boundary file (API client, message schema) of the other service and nothing more.
- `Wrong-Service-Start` - the fix begins in the caller when the defect is in the callee; the cross-service contract in the surface map exposes this early.
- `Shared-Code-Blindness` - a package used by both services is edited for one consumer's needs; an open question must ask who else imports it.

<a id="3-3-variation-no-runnable-baseline"></a>

### 3.3 Variation: no runnable baseline

Some repositories cannot produce a fast baseline: no test runner, an environment that needs credentials you do not have, or a suite measured in hours. The workflow does not collapse - the baseline is substituted by the cheapest observable check available, and the substitution is recorded as a limitation in the working note.

| Situation | Substitute baseline | Record in note |
| --- | --- | --- |
| No test runner exists | Lint/typecheck pass; boot the app and curl one known endpoint | "no suite; smoke: GET /health 200" |
| Suite needs external credentials | Run the offline subset (-k "not integration") | "integration tests excluded: no sandbox creds" |
| Suite is hours long | Run the affected paths only (selection rule stated) | "ran tests/billing/** only; full run is CI's job" |
| App cannot boot locally | Read the last green CI run's log for the same commands | "baseline taken from CI run #4182" |

The substitution is honest only when named. A note claiming "tests pass" from a run that never happened is the stale-evidence pattern described in the evidence file, and it poisons the handoff for every later session.

<a id="3-4-output-contract"></a>

### 3.4 Output contract

| Artifact | Required content | Consumed by |
| --- | --- | --- |
| Working note (first version) | Goal, constraints, change surface, open questions, next step | CW-02 lifecycle; every later workflow |
| Baseline record | Exact command + result line, incl. pre-existing failures | R-META-02; Gate 4; CW-04 handoff |
| Surface map | Files, modules, schemas, interfaces touched; unchanged-on-purpose list | R-META-03; reviewer; CW-08 inventory |
| Open questions | One line each, each paired with the cheapest retiring experiment | R-META-10; CW-06 reassess step |

<a id="4-workflow-cw-02-working-note-format-and-lifecycle"></a>

## 4. Workflow CW-02: Working note format and lifecycle

The working note is the session's durable state. The context window holds the details; the note holds the conclusions that must survive context loss, compaction, handoff, and time. Its discipline is deliberately small: five fields, two appendices, updates at defined triggers, compaction by fixed rules, archive at task end. The entry file's one-line sketch - goal, constraints, decisions, open questions, next step - is expanded here into a format precise enough that a different session can resume from the note alone.

**Trigger.** Create before the first edit on any task in the budget table of section 1.3, except the one-line fix, where the tiny format of 4.3 suffices. Update at the trigger table below. Compact when the note grows past roughly eighty lines or a third of it is scratch. Archive during CW-08.

**Decision tree.**

```text
event in session
  |
  +-- task starts (not a one-line fix)?
  |     yes -> CREATE note from template; Goal copied from definition work
  |
  +-- a step produced verified evidence?
  |     yes -> APPEND to evidence log; close Open questions it answers
  |
  +-- a choice was made between options?
  |     yes -> APPEND one Decisions line: choice, why, what would change it
  |
  +-- a fact contradicts the note (docs, baseline, assumption)?
  |     yes -> CORRECT the field in place; never keep two versions
  |
  +-- scope changed mid-task?
  |     yes -> REWRITE Goal + Criteria; date and attribute (R-META-12)
  |
  +-- note > ~80 lines or 1/3 scratch?
  |     yes -> COMPACT: keep verbatim layer, shrink prose (4.2, CW-03)
  |
  +-- session ending / context nearly full?
        yes -> finalize Next step + handoff block (CW-04); archive at CW-08
```

**The five fields.**

| Field | Content | Quality test |
| --- | --- | --- |
| Goal | Observable outcome + verification method (R-META-07/08) | A stranger can say how to check it |
| Constraints | Fixed conditions: stack, versions, non-goals, policies | Each line is a fence someone tried to move |
| Decisions | One line each: choice, alternatives, why, what would change it | R-META-41 and R-META-42 satisfied in one line |
| Open questions | Unknowns, each with the cheapest experiment that retires it | Every question names its experiment |
| Next step | The single next action with its command or file | Executable without re-reading anything |

Two appendices grow alongside the fields: the evidence log (timestamped observations with their commands) and the change surface (from CW-01). They are appendices because they grow without bound; the five fields stay short. The evidence log's verbatim layer is governed by CW-03.

**Template.**

```markdown
# Working note: <task id or slug>

Goal: <observable outcome>. Verify: <method>.
Constraints: <stack/versions>, <non-goals>, <policies>.
Decisions:
- <date time> <choice> over <alternative> because <reason>. Changes if <trigger>.
Open questions:
- U1 <question> -> retire by <cheapest experiment>
Next step: <exact action>

Evidence log:
- <time> <command or read> -> <observed, verbatim where evidentiary>
Change surface:
- <files/modules/schemas>; unchanged on purpose: <list>
Skills:
- active: <...>; deferred: <skill [until trigger]>; rejected: <skill (reason)>
Budget: <used>/<cap> [read | run | write]
```

<a id="4-1-field-by-field-writing-guide"></a>

### 4.1 Field-by-field writing guide

| Field | Weak entry | Strong entry | Why the strong one wins |
| --- | --- | --- | --- |
| Goal | "improve search" | "catalog search p95 < 300ms on staging (1M rows); verify with wrk + EXPLAIN" | Observable, bounded, and carries its own verification |
| Constraint | "should be fast" | "Postgres 15; no new services; results must be < 5 min stale" | Testable limits a reviewer can enforce |
| Decision | "we'll use an index" | "05-21 10:14 trigram index over cache layer; freshness req < 5 min; changes if product accepts stale-by-night" | Names the loser, the reason, and the reversal trigger |
| Open question | "check caching later" | "U1 relevance with trigram -> side-by-side top-20 diff on 20 canned queries" | Has a retirement experiment, so it can close |
| Next step | "continue the fix" | "run migrations/0042 on local DB: make migrate-up; expect 'applied 0042'; then EXPLAIN -> Index Scan" | Executable verbatim by a fresh session |

The pattern across every row: the strong entry survives the death of the context that wrote it, and the weak one does not. A note is judged at the moment someone else has to use it, not at the moment it was written.

**Filled example** (continuing the CW-01 search-slow task):

```markdown
# Working note: catalog-search-slow

Goal: catalog search list p95 < 300ms on staging (1M rows) without
losing result relevance. Verify: wrk -t4 -c32 -d30s + EXPLAIN output.
Constraints: Postgres 15; no new services; non-goal: frontend rewrite.
Decisions:
- 05-21 10:14 index approach over caching because freshness requirement
  is < 5 min; changes if product accepts stale-by-night results.
Open questions:
- U1 does relevance break with trigram index? -> side-by-side top-20
  diff on 20 canned queries (script: scripts/relevance_diff.sh)
- U2 unused SEARCH_BACKEND=ts flag: dead or planned? -> batched question
Next step: EXPLAIN ANALYZE the search query from routes/search.py:88

Evidence log:
- 05-21 10:02 pytest -q -k catalog -> 42 passed, 1 failed
  (test_catalog_unicode_sort) [pre-existing]
- 05-21 10:06 read routes/search.py -> ranker loads all rows, sorts in
  Python (ranker.py:112: `sorted(rows, key=score)` after `.all()`)
- 05-21 10:11 ARCHITECTURE.md claims "search indexed" -> no index in
  models/catalog.py; docs stale, finding recorded
- 05-21 11:52 EXPLAIN -> Seq Scan on catalog (plan captured verbatim)
Change surface:
- backend/app/services/ranker.py, models/catalog.py (+ migration),
  test_search.py; unchanged on purpose: routes/search.py API shape
Skills:
- active: build; deferred: secure [until fix verified -> Gate 5],
  review [after fix verified]; rejected: design (backend-only)
Budget: 31/50 [read 14 | run 12 | write 5]
```

**Lifecycle stages.**

1. **Create** at planning time, from the template. The Goal line is copied from the definition-gate work; if it cannot be filled, the task is not defined yet - stop and define rather than writing a placeholder.
2. **Update** at defined triggers, never from memory: verified evidence arrives (append), a decision is made (append), the note is contradicted (correct in place), scope changes (rewrite Goal per R-META-12, dated and attributed).
3. **Compact** when large: keep the verbatim layer byte-for-byte (CW-03), shrink narrative prose to pointers into the evidence log.
4. **Archive** at task end during CW-08: the note becomes the reflection record's input and the task's durable history, at a path the handoff and reflection both name.

**Update triggers.**

| Event | Field touched | Update rule |
| --- | --- | --- |
| Verified evidence produced | Evidence log | Append command + verbatim observation |
| Choice between options made | Decisions | One line: choice / why / changes-if |
| Assumption falsified | Affected field | Correct in place; add evidence line |
| Scope change | Goal, Criteria | Rewrite; date and attribute (R-META-12) |
| Question closed | Open questions | Delete line; keep the answer in the evidence log |
| Phase change | Skills block | Re-run CW-05 classification |
| Context near full | All | Compact now; finalize Next step (CW-04) |

<a id="4-2-compaction"></a>

### 4.2 Compaction rules

Compaction is lossy on purpose - but the losses are chosen. The verbatim layer (errors, commands, criteria, measured values, signatures) is immutable through every compaction; narrative prose compresses; scratch disappears. A compacted note of eighty lines should contain more decision-relevant information than the two hundred lines it replaced, because compaction is restructuring, not abbreviation.

```text
before compaction (130 lines):
  40 lines of narrative "then I tried X, then Y..."  -> 4 pointer lines
  25 lines of full file dumps                        -> 6 finding lines + pointers
  30 lines verbatim (errors, EXPLAIN, criteria)      -> unchanged
  20 lines of scratch tries                          -> deleted
  15 lines of fields                                 -> corrected, unchanged
after compaction (79 lines): nothing verbatim lost,
  every deletion reversible via its pointer
```

Compaction that deletes a verbatim block is not compaction; it is evidence destruction, and the CW-08 audit treats it as one.

<a id="4-3-tiny-task-format"></a>

### 4.3 Tiny task format

The one-line-fix row in section 1.3 uses a two-line note, because ceremony is also a failure mode:

```text
note: webhook retry bug. Goal: duplicate delivery stops after 2 tries;
verify: 3 simulated failures -> 1 delivery. Next: write failing test.
```

Everything else in this workflow still applies at scale zero: the Goal stays observable, the Next step stays executable, and any surprise bigger than two lines promotes the task to the full format.

**Verification.**

- A cold reader (another session, or you after compaction) can state goal, constraints, and next step from the note alone - test this once mid-task by reading only the note.
- Every Decisions line names its alternative and its reversal trigger; every open question names its retiring experiment.
- The note contains no narrative prose older than two triggers without compaction, and no verbatim block was altered by any compaction (audit one).
- The Skills and Budget lines are current: a stale budget line or a stale deferral list fails this workflow even when the prose is perfect.

**Failure points.**

- `Diary-Note` - the note grows into a transcript of the session; nobody reads it. Fix: compaction rules; the log holds facts, not narration.
- `Rewrite-Note` - each update rewrites history, losing the decision trail. Fix: append-only log, correct-in-place fields.
- `Stale-Next-Step` - the note says "next: write test" but three steps happened since; the handoff lies. Fix: Next step is finalized at every boundary, not only at the end.
- `Orphan-Note` - the note lives only in the chat scroll. Fix: it is a file from creation; the location is recorded in the handoff.
- `Placeholder-Goal` - "figure out later" in the Goal line. Fix: create rule - the note starts only when the goal exists; otherwise the task is not defined.
- `Appendix-Sprawl` - the evidence log swallows whole file dumps. Fix: CW-03's summarize-or-quote policy governs every log entry.

<a id="5-workflow-cw-03-summarizing-before-context-loss"></a>

## 5. Workflow CW-03: Summarizing before context loss

Summarizing is where evidence dies. A stack trace paraphrased into "there was a null error somewhere" loses the one line that names the cause; a repro command summarized into "I could reproduce it" loses the artifact everyone downstream needs. This workflow defines a two-layer policy: a verbatim layer that survives compaction byte-for-byte, and a summary layer that compresses everything else with a pointer back to its source.

**Trigger.** Run before any context reduction event: before compaction, before a handoff (CW-04), after reading a large file or long log, whenever the working note must absorb a large artifact. Do not run for small artifacts that fit in the note directly - summarizing small things is ceremony.

**The two layers.**

| Layer | Content | Rule |
| --- | --- | --- |
| Verbatim | Error messages, stack traces, command lines, decisive output lines, acceptance criteria, user constraints, signatures, versions, file paths with line numbers | Copied byte-for-byte; never paraphrased, translated, or "cleaned up" |
| Summary | File contents, long documents, exploratory output, large diffs, repetitive logs | Compressed to what was learned + the pointer (file/lines/command) that regenerates the original |

The test for the verbatim layer: would quoting it settle a disagreement later? If yes, quote. The test for the summary layer: can a reader regenerate or verify the original from the pointer? If no, the summary is not done.

**Decision tree.**

```text
large artifact enters context (log, file, diff, doc)
  |
  +-- Does any single line settle a question?
  |     yes -> QUOTE those lines verbatim into evidence log
  |            (with command/file/line pointer)
  |
  +-- Will the conclusion matter later, the process not?
  |     yes -> SUMMARIZE: 1-3 sentences + pointer
  |
  +-- Is the artifact exploratory (looked, found nothing)?
  |     yes -> one line: "checked X for Y (cmd) -> nothing"
  |            negative evidence is evidence
  |
  +-- Is it unrelated to the goal?
        yes -> DROP entirely; do not keep "just in case"
        then: update Next step if the artifact changed it
```

**Keep verbatim - the standing list.**

1. Every error message and stack trace, in full, including frame lines - they are the map for the next session.
2. The exact command that reproduced or failed to reproduce a defect, with its working directory.
3. Acceptance criteria and any user-stated constraint, word for word - paraphrase here is scope corruption.
4. The decisive output lines of a measurement: p95 numbers, EXPLAIN plan lines, scan summaries, benchmark counts.
5. Function and endpoint signatures being changed or depended on.
6. Versions that constrain the work: runtime, framework, database, browser matrix.
7. File paths with line numbers for every claim about code ("ranker.py:112 sorts in Python").
8. The decision words of the user: "must not cache results", "needs to work offline".

**Summarize - the standing list.**

1. File contents: the note records role, key findings, and pointers, never the code itself.
2. Long documents and specs: the conclusion, the section numbers, and the pointer.
3. Exploratory test runs: the count, the failures, the command.
4. Large diffs under review: the finding list, not the diff.
5. Meetings and user chats: decisions and constraints only, attributed.
6. Repetitive logs: one representative line plus the pattern count.

**Procedure.**

1. Name the event that forces summarization now (compaction, handoff, oversized artifact). If none, do not summarize yet; summarizing early loses nuance.
2. Sweep the recent context for verbatim-layer items and copy them into the evidence log first. This step precedes everything else because it is the first material to decay.
3. For each large artifact, classify it against the decision tree: quote, summarize, or drop.
4. Write summaries as "what was learned + pointer"; a pointer without a conclusion and a conclusion without a pointer are both failures.
5. Reconcile the working note fields: Goal (unchanged?), Constraints (new ones learned?), Decisions (any implicit choice to make explicit?), Open questions (closed? new?).
6. Rewrite Next step so a fresh session can execute it without the lost context: exact file, exact command, expected result.
7. Mark the note with the compaction stamp (time + trigger) so the next reader knows how much history was compressed.
8. Only now let the context be reduced. If the summarization feels unfinished, it is: return to step 2 rather than losing the detail.

**Worked example.** Before: the session read a 120-line production log and a 400-line service file while diagnosing an intermittent 502. After CW-03, the note entry:

```text
Evidence log (compacted 05-21 11:40, trigger: context 82%):

VERBATIM:
- reproduce: docker compose exec api curl -s localhost:8000/search?q=shoe
  -> intermittent 502, ~1 in 8 requests
- log line (api_1 | 2026-05-21T09:14:03Z ERROR upstream timeout after
  2000ms service=ranker op=search_fallback)
- log line (nginx | upstream prematurely closed connection while
  reading response header)
- signature: ranker.search(q: str, limit: int = 20) -> list[Row]
- constraint (user): "must not cache results; catalog changes hourly"

SUMMARY:
- services/ranker.py (400 lines): search() calls provider -> on timeout
  falls back to legacy scorer (ranker.py:88-140); fallback spawns a
  thread pool per request; suspected leak under burst [pointer: read
  ranker.py:88-140; profiler run pending]
- 120-line log read: pattern = timeout only under q with >50 results;
  full log available: logs/api.2026-05-21.gz
- exploratory: tried q=zzz (0 results) x20 -> no 502 -> boundary is
  result size, not traffic

Next step: profile fallback path under 100-result query
(see evidence file, profiler method)
```

The 120-line log is gone from context; nothing decisive is.

<a id="5-1-summarizing-documents-and-specs"></a>

### 5.1 Summarizing documents and specs

Specifications, RFCs, and long issues need a different template because their decisive content is constraints and decisions, not observations. The summary records: the binding constraints (verbatim), the open decisions (with owners), the section pointers, and what the document does not decide. A spec summary that omits the constraints is decoration; one that omits the undecided points invites silent scope invention.

```text
Summary of docs/notifications-rfc.md (v3, 2 pages):
VERBATIM constraints:
- "delivery must be idempotent per (user, event_id) pair" (p.1)
- "no retries for user-initiated sends" (p.2)
Open decisions: channel fallback order - owner: product (due Fri)
Not decided: rate limits per user -> do not invent; U3 in note
Pointers: state machine p.1 fig.2; failure matrix p.2 table 4
```

**Verification.**

- Every error quoted in the note is byte-identical to the tool log (spot-check one line).
- Every summary carries a pointer that a fresh session could use to regenerate the original.
- Acceptance criteria and user constraints in the note match the original phrasing - diff them once per task.
- The negative-evidence lines ("checked X -> nothing") survive compaction; they prevent the next session from repeating the same dead end.
- Spec summaries contain a "not decided" line; its absence is a finding.

**Failure points.**

- `Paraphrased-Error` - "there was a null reference in the service" instead of the trace; the next session re-hunts from scratch. Fix: standing list item 1 is not negotiable.
- `Lost-Repro` - the note says "reproducible" without the command. Fix: repro commands are verbatim-layer; never summarize them.
- `Anomaly-Summarized-Away` - the one weird line in a log gets compressed into "normal startup logs"; the anomaly was the cause. Fix: sweep for decisive lines before writing any summary.
- `Pointer-Rot` - the summary points to a scratch file deleted after compaction. Fix: pointers target tracked files or commands, not ephemeral state.
- `Summary-Of-A-Summary` - repeated compactions degrade quotes into prose. Fix: once material is verbatim it is immutable; summaries may compress, quotes may not.
- `Constraint-Corruption` - "must not cache" becomes "caching is discouraged". Fix: user decision words are verbatim-layer item 8.
- `All-Or-Nothing` - the agent either quotes everything (note bloat) or summarizes everything (evidence loss). Fix: the decision tree classifies per artifact, not per session.

<a id="6-workflow-cw-04-multi-session-task-handoff"></a>

## 6. Workflow CW-04: Multi-session task handoff

A handoff is a context boundary: the current session ends, another begins, and everything not written down is gone. The workflow has two sides with separate duties. The outgoing session writes a handoff note that can be executed without its context. The incoming session recovers by verifying the note's load-bearing claims cheaply before continuing on top of them - trust is extended by verification, never by politeness.

**Trigger.** Context nearing full (CW-06's 80% threshold), an explicit pause requested by the user, a natural milestone, a session about to end for any external reason. Do not run when the remaining work fits in a single verifiable step - finish it, verify, then run CW-08.

**Decision tree.**

```text
handoff trigger fired
  |
  +-- Can the task reach "done" in one verifiable step now?
  |     yes -> do that step, verify, then CW-08 (no handoff needed)
  |     no
  |        v
  +-- Is there verified evidence for every claim so far?
  |     no  -> run CW-03 first (summarize before you lose detail)
  |     yes
  |        v
  +-- Is repository state clean or explained?
  |     no  -> commit/stash, or record exactly what is dirty and why
  |     yes
  |        v
  +-- Write handoff note (template below)
  |     - status derived from evidence log, never from optimism
  |     - Next step executable by a stranger
  |        v
  +-- End session
        |
        incoming session: recovery steps below
```

**Handoff note template.**

```markdown
# Handoff: <task slug> (<date>)

Status: <done / blocked / in progress - one line, evidence-derived>
Goal: <copied verbatim from working note Goal field - do not paraphrase>
Criteria: <AC-1..AC-N, verbatim>

Verified so far:
- <criterion or claim> -> <evidence pointer: command + result line>

In flight (unverified, in progress):
- <what is half-done and where>

Next step:
1. <exact action: file + command + expected result>
2. <then>
Do-not-do (agreed non-goals and traps):
- <non-goal / known trap / decision that looks wrong but is right>
Environment state:
- branch: <name>; last commit: <sha>
- dirty: <files + why, or "clean">
- running: <containers/services + how started>
- migrations: <applied/not applied to which DB>
Gotchas discovered (each cost time; save the next session the cost):
- <one line each, with the evidence pointer>
Open questions: <copied from note, with retiring experiments>
Artifacts: working note at <path>; scratch at <path or "none">
```

**Filled example.**

```markdown
# Handoff: catalog-search-slow (05-21)

Status: in progress - root cause identified, fix designed not built
Goal: catalog search list p95 < 300ms on staging (1M rows) without
losing result relevance. Verify: wrk -t4 -c32 -d30s + EXPLAIN output.
Criteria: AC-1 p95 < 300ms | AC-2 top-20 relevance unchanged on 20
canned queries | AC-3 no full-table scan in EXPLAIN

Verified so far:
- AC-3 currently FAILS -> EXPLAIN shows Seq Scan on catalog
  (verbatim plan in working note evidence log, 11:52)
- baseline: pytest -q -k catalog -> 42 passed, 1 failed
  (test_catalog_unicode_sort) [pre-existing]

In flight (unverified):
- migration draft migrations/0042_trigram_index.sql - written, NOT run

Next step:
1. Run migration on local DB: make migrate-up
   expected: "applied 0042" ; then EXPLAIN -> Index Scan expected
2. If AC-3 passes: run relevance diff (20 canned queries, script at
   scripts/relevance_diff.sh) -> AC-2 check
Do-not-do:
- do not enable SEARCH_BACKEND=ts (dead flag, U2 open, ask team first)
- do not change routes/search.py API shape (agreed non-goal)
Environment state:
- branch: fix/catalog-search ; last commit: 9d21e0f
- dirty: migrations/0042_trigram_index.sql (new, uncommitted by design)
- running: docker compose up -d (api, db, nginx)
- migrations: through 0041 on local; 0042 NOT applied
Gotchas discovered:
- ranker.py:112 sorts in Python; index alone may not fix AC-1
  (evidence: profiler output pending, see note 12:05)
- ARCHITECTURE.md claim "search indexed" is stale - trust code
Open questions: U1 relevance w/ trigram (diff script ready), U2 dead
flag (batched question to team)
Artifacts: note at notes/catalog-search-slow.md
```

**Recovery steps - incoming session.**

1. Read the handoff note and the working note fully before touching anything. Both, in that order; the handoff is the delta, the note is the base.
2. Check repository reality against the note: `git status`, current branch, last commit. Any mismatch is the first finding, not an obstacle to skip.
3. Re-verify the cheapest load-bearing claim - usually the baseline: run the recorded test command and compare the result line. If it matches, the note is trustworthy; if not, stop and reconcile before proceeding.
4. Recreate the environment the note declares (containers up, migrations at the recorded level) using the note's commands, not memory.
5. Execute the Next step list as written; do not improvise around it. Improvisation without the prior context is how a handoff silently becomes a restart.
6. Update the working note (CW-02) with the recovery evidence: "handoff claims re-verified at <time>: baseline matched".
7. Answer open questions only as the Next step requires them; U-questions retire through their experiments, not through curiosity.
8. If any load-bearing claim failed re-verification, downgrade the note: move the affected "Verified so far" entries to "In flight" and record why. Never continue on top of a claim you disproved.

**Resume or restart - the second decision.**

| Incoming session observes | Action |
| --- | --- |
| Note checks out; baseline matches; env recreates cleanly | Resume from Next step |
| Note checks out but Next step is ambiguous | One batched clarifying question to the user, then resume |
| A load-bearing claim fails re-verification | Downgrade the note, re-plan the affected slice, resume |
| Notes absent, contradictory, or describe a different task | Restart CW-01 reading; report the handoff as broken |

<a id="6-1-three-boundary-types"></a>

### 6.1 Three boundary types

Handoffs differ by why the session ends; the differences change what the note must emphasize.

| Boundary type | Risk at the boundary | Note emphasis |
| --- | --- | --- |
| Planned pause (milestone) | Work continues elsewhere with drifted assumptions | Criteria + verified-so-far mapping, so no claim is re-litigated |
| Context exhaustion (80% threshold) | Detail decay mid-thought; half-verified evidence | CW-03 run first; verbatim layer complete; Next step executable |
| Interruption (crash, user halt) | Nothing was finalized; state is unknown | Environment state section is authoritative; recovery step 2 becomes the gate |

For the interruption boundary, the outgoing session may not exist anymore - the note was written continuously (CW-02) precisely so that an interruption degrades the handoff instead of destroying it. This is the quiet argument for the update triggers: a note updated at every trigger is always one edit away from a complete handoff.

<a id="6-2-handoff-for-blocked-tasks"></a>

### 6.2 Handoff for blocked tasks

Blocked is a status, not a failure - but an unexplained block is. The handoff for a blocked task adds three lines to the template's Status area: the blocking fact (verbatim evidence), who can unblock (person or event), and what the session did before stopping (so the next session does not repeat the attempt). A blocked handoff without those lines reads as "agent gave up", which is usually false and always unhelpful.

```text
Status: blocked - sandbox payment creds missing for AC-2 test
  blocking evidence: "401 invalid_api_key" from stripe test call (12:33)
  unblock: ask @mira for sandbox keys (U4, batched question sent)
  before stopping: verified migration path (AC-3) passes locally
```

**Verification.**

- The outgoing session's last message contains the handoff note path and the status line - the note is a file, not chat prose.
- The incoming session's first tool calls are the recovery steps, in order; the log shows git status and the baseline re-run before any edit.
- Every "Verified so far" entry in the handoff maps to evidence in the working note; nothing in that section exists only in the handoff.
- The status line is derivable from the evidence log in one step; if it takes interpretation, the note is not done.

**Failure points.**

- `Chat-Handoff` - the handoff lives in the final chat message and scrolls away. Fix: note as file, path in the message.
- `Optimistic-Status` - "in progress, nearly done" while the migration never ran. Fix: status is derived from the evidence log, not from optimism.
- `Dirty-Silence` - the incoming session finds uncommitted changes nobody mentioned. Fix: the environment state section is mandatory and specific.
- `Recovery-Skip` - the incoming session trusts the note and edits immediately; the false claim compounds. Fix: recovery step 3 is the gate; it is cheap by design.
- `Note-Forking` - the incoming session starts a fresh note, losing the evidence log. Fix: recovery step 6 appends; the note is single and continuous.
- `Handoff-As-Dump` - everything is pasted into the handoff because nothing was compacted. Fix: CW-03 precedes the handoff; the note carries the detail, the handoff the delta.

<a id="7-workflow-cw-05-deferring-optional-skills"></a>

## 7. Workflow CW-05: Deferring optional skills

Every activated skill spends context on every later turn, whether or not it is relevant to the current step. Deferral is scope control applied to instructions: the task loads what the current phase needs, records what it is postponing with a concrete re-evaluation trigger, and rejects what it will never need - instead of loading the whole library because the task feels important. Importance does not increase context capacity; the routing file says this in one line, and this workflow turns it into a ledger.

**Trigger.** At task start (initial inventory), at every phase change (debugging finished, verification beginning), and whenever a new skill becomes available mid-task. Do not run for the single domain skill that defines the task - that one is active from the start.

**Decision tree.**

```text
skill S considered for activation
  |
  +-- Is S required by the CURRENT phase's gate or output?
  |     (its absence blocks a step that must run now)
  |     yes -> ACTIVATE; record why in the Skills block
  |
  +-- Will a LATER phase require S, with a nameable trigger?
  |     yes -> DEFER: entry "S [until <trigger>]"
  |            trigger = phase/event, never "later"
  |
  +-- Does S duplicate an already-active skill's duty?
  |     yes -> REJECT with reason; overlap is context waste
  |
  +-- Do S's assumptions match this project (routing.md rule)?
  |     no  -> REJECT with mismatch named; choose another path
  |
  +-- Is S merely "possibly nice"?
        yes -> REJECT for now; the deferral list is re-checked at
               every phase change, so nothing is lost by waiting
```

**The three lists.** The working note carries them as one compact block (the Skills line of the CW-02 template):

```text
Skills:
- active: debug (systematic loop), build (tests)
- deferred: secure [until fix verified -> Gate 5], review [after fix]
- rejected: design (backend-only task), ai (deterministic path)
```

**Procedure.**

1. At task start, list the candidate skills from the routing table (entry file) plus anything the harness offers. This is one read, not one activation.
2. Classify each candidate: active (current phase needs it), deferred (a later phase needs it - name the trigger), rejected (duplicate, mismatched, or out of scope - name the reason).
3. Record the three lists in the working note. Deferral entries are `skill [until trigger]`; rejections are `skill (reason)`.
4. Activate only the active list. If a deferred skill's knowledge is genuinely needed mid-phase, that is a phase change: move it to active through the note, not silently.
5. At every phase change, re-run the classification: deferred items whose trigger fired move to active; active items whose outputs exist and are verified are retired (routing.md stopping rules).
6. At task end, the lists are part of CW-08's reflection: deferred-but-never-triggered items are evidence the classification was right; a triggered-but-never-activated mandatory gate is a finding, not a relief.

<a id="7-1-deferral-ledger"></a>

### 7.1 The deferral ledger as phase history

The Skills block doubles as a phase history when updates are appended rather than replaced: each line records when classification changed and what fired it. That history is what the reflection audit reads - it turns "I think I loaded the right things" into a checkable sequence.

```text
Skills (log):
- start 10:02: active debug | deferred build[cause found], secure[fix
  verified -> Gate 5], review[after fix] | rejected design, ship
- 11:47 phase change (cause found): build -> active; debug -> retired
- 12:40 phase change (fix verified): secure -> active; review -> active
- end: ship never triggered (user deploys) - classification correct
```

<a id="7-2-skill-pair-traps"></a>

### 7.2 Skill-pair traps

Some pairs of skills look interchangeable and are not; loading both wastes context, loading the wrong one misleads the task.

| Pair | The trap | Rule |
| --- | --- | --- |
| debug vs review | review's checklist reads like an investigation plan | The task's phase decides: failure under investigation = debug; completed change being judged = review |
| plan vs build | building "a bit" while planning is still open | plan retires when criteria exist (Gate 1); only then build activates |
| design vs web | design principles loaded for a backend tweak | If no user-visible surface changes, design stays rejected |
| secure vs review | both audit, different objects | secure audits attack surfaces and gates; review audits code quality - the task usually needs both, at different phases |
| ship vs everything | ship's gates run "to be safe" before anything is verified | ship activates only after Gate 4 evidence exists |

**Verification.**

- The note's Skills block exists from task start and changes only through phase-change re-runs; the session log shows no activation absent from the active list.
- Every deferred entry has a trigger phrased as an event ("until fix verified"), never as a time ("later") or a mood ("when needed").
- At each phase change, the log shows the classification re-run: entries moved, retired, or justified in place.
- No mandatory-gate skill ends the task still deferred with its trigger fired - that combination is a finding.
- The ledger (7.1) shows the phase history, not just the final state.

**Failure points.**

- `Load-Everything-First` - all plausible skills activated at task start "to be safe"; context is spent before the first read. Fix: the three lists; activation is per-phase.
- `Deferred-Into-Oblivion` - deferred items never re-checked; the security gate never fires. Fix: phase-change procedure step 5 is mandatory, and CW-08 audits the lists.
- `Deferred-Mandatory` - a Blocking-gate skill (secure on anything taking input) deferred without a trigger that provably fires before handover. Fix: the trigger must name the gate that enforces it.
- `Zombie-Skill` - a skill stays active after its outputs exist and are verified, adding its checklists to every turn. Fix: routing.md stopping rules; retire through the note.
- `Trigger-Vagueness` - "until the fix is in better shape" - untestable, so unfirable. Fix: triggers name verifiable events.
- `Reject-Then-Sneak` - a rejected skill's checklist still gets executed "informally". Fix: if its duty matters, move it to active through the note; silent compliance corrupts the ledger.
- `Pair-Duplication` - debug and review both active through the same phase "for coverage". Fix: 7.2's table; one primary per phase.

<a id="8-workflow-cw-06-tool-call-budgeting"></a>

## 8. Workflow CW-06: Tool-call budgeting

Tool calls are the session's currency: each one spends context, time, and - for commands that mutate state - risk. A budget turns "the session drifted for two hours" into a countable event with a countable correction. The budget's purpose is not speed theater; it is to force the question "does this call earn its place?" at defined checkpoints instead of never, and to make the end of the session a decision instead of a surprise.

**Trigger.** Set at task start (from section 1.3). Checked at every threshold crossing and at every phase change. Do not run for the one-line-fix category - its budget is small enough to hold in mind, and ceremony at that scale is its own failure.

**What counts.** One tool call is one entry, whatever it returns: a read, a search, a command, an edit. A chained command (`make test && make lint`) is one call, and both outputs belong to its ledger line. A re-run of a failing command is a new call; repeat runs are exactly the spend the ledger exists to expose. Compensating actions (fixing a broken container you started) count too - the ledger records reality, not intentions.

**Thresholds.**

| Threshold | Meaning | Mandatory action |
| --- | --- | --- |
| 60% spent | Comfortable, but drift is now visible | Reassess: restate Next step; cancel planned calls that serve no criterion |
| 80% spent | Reserves are for verification, not exploration | Run CW-03 (compact) and stage the handoff note; stop opening new lines of investigation |
| 100% spent | Budget exhausted | Stop, or write the CW-04 handoff with remaining budget named. Overrunning requires a user-visible reason |

<a id="8-1-pricing-the-task"></a>

### 8.1 Pricing the task

The budget row comes from section 1.3, then adjusts to the task's actual shape. Pricing is done once, at start, with the reason recorded - mid-task repricing is drift wearing a costume.

| Observation at task start | Adjustment | Recorded reason pattern |
| --- | --- | --- |
| Suite runs in minutes, not seconds | +6-10 execute calls | "slow suite; verification costs 3 runs" |
| Reproduction is intermittent | +4-6 execute calls | "intermittent defect; N-trial repro" |
| Repository is unfamiliar (CW-01 full run) | +4-6 read calls | "first contact; full reading order" |
| Task spans two phases (fix + review) | +8-10 total | "two phases; review pass budgeted" |
| CI is the only verifier | +3-5 execute calls | "local env incomplete; CI round-trips" |
| Environment needs repair (containers, deps) | +4-6 execute calls | "env repair before baseline; logged as such" |

A budget adjusted twice without new evidence is not a budget. The 60% reassess may narrow scope instead of raising the cap; that is usually the better trade.

**Decision tree.**

```text
about to make a tool call
  |
  +-- Does the call serve a criterion, an open question, or a gate?
  |     no  -> skip it; curiosity goes to the note as a U-question
  |     yes
  |        v
  +-- Is there a cheaper call that answers the same question?
  |     (read one decisive region vs 5 files; grep vs full read;
  |      note lookup (CW-07) vs re-derivation)
  |     yes -> make the cheaper one
  |     no
  |        v
  +-- ledger update + threshold check
        |  <60% -> proceed
        |  60%  -> reassess step (once per crossing, not per call)
        |  80%  -> compact + stage handoff (CW-03/CW-04)
        |  100% -> stop or hand off; overrun needs a recorded reason
```

**Ledger format.** One line in the working note, updated in batches:

```text
Budget: 42/50 (60% check done 11:20) [read 14 | run 21 | write 7]
Next spend: profile ranker fallback (1 run) -> then verify AC-1 (2 runs)
```

The `Next spend` clause matters as much as the count: it is the session's own forecast, and at every threshold the forecast is compared with what actually happened. A forecast that is wrong every time is telling you something about the task - usually that the scope is fuzzier than the Goal line admits.

**Procedure.**

1. At task start, pick the budget row from section 1.3, apply 8.1's adjustments, and write the header line into the note.
2. Initialize the ledger; every batch of calls ends with the counter updated. Batch updates, not per-call, or the ledger becomes its own budget sink.
3. Before each call, apply the decision tree: criterion served? cheaper option available? This is a two-second check that removes most drift.
4. At 60%, run the reassess once: restate the Next step, cancel planned-but-unjustified calls, and re-price the remaining work. If the remaining work cannot fit the budget, decide now whether to narrow scope or plan the handoff - not at 100% under pressure.
5. At 80%, switch modes: exploration is over; only verification, compaction, and handoff calls remain. Run CW-03 and stage CW-04.
6. At 100%, stop. If the task is genuinely one call from done, say so to the user and finish; otherwise hand off. The ledger line records which happened and why.
7. At CW-08, reconcile the ledger against the session log: the numbers should match, and the categories should tell an honest story about where the task spent itself.
8. Carry the lesson forward: if the task type's row was wrong twice in a row, propose the row's correction (R-META-43) instead of silently exceeding it again.

**Worked example ledger trail.**

```text
Budget set: 50 (bug fix, cause unknown)          [read 8 | run 2 | write 1]
10:40  12/50  baseline + area reads              (60% not reached)
11:05  27/50  reproduce x3, log reads            [read 14 | run 12 | write 1]
11:20  30/50  60% -> reassess: Next step narrowed to
              "profile fallback path"; cancelled
              planned frontend bundle read (3 saved)
11:52  38/50  EXPLAIN + profiler + 1 test run    (80% next)
12:01  40/50  80% -> CW-03 compaction done,
              handoff staged; only verify calls left
12:18  46/50  fix applied, suite + wrk runs      (verification only)
12:25  49/50  final evidence line; CW-08 started
```

The reassess at 60% saved three calls by killing a planned read; the 80% threshold is what made the session end verified instead of exhausted. Note also what the ledger shows about the task itself: the run category dominates, which is typical for debugging - and useful when pricing the next bug fix.

<a id="8-2-the-three-wastes"></a>

### 8.2 The three wastes

Most over-budget sessions fall into one of three patterns; the ledger's category split exposes each one.

| Waste | Ledger signature | Correction |
| --- | --- | --- |
| Exploring without a question | read calls dominate; no U-question closed per read | Reads must name the question they serve before running |
| Re-running instead of diagnosing | run calls dominate; same command appears 4+ times | Treat the third identical run as a signal: the hypothesis is wrong, not the luck |
| Writing to avoid deciding | write calls grow while criteria stand still | Writes serve verification or the note; if neither, they are procrastination |

**Verification.**

- The note's ledger matches the session log's call count at handoff - reconcile one number, not the whole log.
- Each threshold crossing appears in the log as the mandated action (reassess note, compaction, stop/handoff), timestamped.
- No call in the log lacks a criterion, open question, or gate it served; the ledger's category totals are explainable in one sentence each.
- The `Next spend` forecasts were compared against reality at each threshold, and persistent misforecasting triggered the 8.1 repricing rather than silent overruns.

**Failure points.**

- `Budget-Paralysis` - refusing a needed evidence call to "save budget", then spending more guessing. Fix: evidence calls are the budget's purpose; the tree skips only unjustified calls.
- `Ledger-Rot` - the counter is set at start and never updated; the budget exists only on paper. Fix: batch updates after every command burst; tie to note updates (CW-02).
- `Cosmetics-Spend` - budget spent reformatting the report or polishing prose while criteria wait. Fix: write calls serve verification or handoff first.
- `Threshold-Nudge` - each overrun gets a "just a few more calls" exemption; the 100% line becomes 130%. Fix: overrun requires a recorded user-visible reason - one, not several.
- `Category-Fog` - all calls logged as one lump, so the reassess has nothing to cut. Fix: the three categories are mandatory in the ledger line.
- `Pricing-Denial` - the task clearly does not fit the row, and the row is kept anyway to avoid renegotiating scope. Fix: 8.1 adjustments at start, or scope narrowing at 60% - the mismatch must surface before 80%.
- `Verification-Starved` - exploration consumed the budget; verification gets two calls and a shrug. Fix: the 80% mode switch reserves a floor (at least the baseline re-run plus one criterion check).

<a id="9-workflow-cw-07-re-read-versus-trust-the-working-note"></a>

## 9. Workflow CW-07: Re-read versus trust the working note

A working note is a cache, and caches have staleness rules. Trusting it blindly replays errors into new edits; re-reading everything burns the budget CW-06 manages and re-answers questions the note already settled. This workflow defines when the note is authoritative, when the repository outranks it, and how to spend the smallest possible check to tell the two apart.

**Trigger.** Before every edit, verification claim, or decision that depends on a fact learned earlier in the session - or learned in an earlier session via CW-04. Run as a two-second classification, not a ceremony.

**Freshness classes.** Every fact in the note belongs to one of three classes; the class decides the policy.

| Class | Examples | Default policy | Override condition |
| --- | --- | --- | --- |
| Decisions and constraints | Goal, criteria, non-goals, agreed choices | TRUST the note | Only a user statement can change them; then the note is corrected per CW-02 |
| Derived facts | "ranker sorts in Python", "flag X is dead", "suite has 43 tests" | CHEAP CHECK before relying: one grep/read or the recorded command | The check is stamped in the note with a time; repeated checks of the same fact are a smell |
| Verbatim evidence | Errors, plans, outputs, baselines | TRUST the quote for interpretation | Re-derive with the recorded command before resting a NEW claim on it, or if the environment changed underneath it |

**Decision tree.**

```text
note fact needed for the next action
  |
  +-- Is it a decision/constraint (class 1)?
  |     yes -> TRUST and act; log nothing new
  |
  +-- Is it verbatim evidence (class 3)?
  |     yes -> TRUST the quote for interpretation
  |            +-- will a NEW claim rest on it?
  |            |     yes -> re-derive with the recorded command,
  |            |            compare to the quote, note the diff
  |            |     no  -> act on the quote
  |
  +-- Derived fact (class 2)?
        yes -> has the file/area changed since the note entry?
          |    (git log/status, or a one-line grep)
          +-- unchanged -> TRUST, stamp "re-checked <time>"
          +-- changed   -> RE-READ the region; correct the note;
                          downgrade claims that rested on it
```

**Change detection - the cheap checks.** The class-2 policy needs a check that costs one call. In order of cost: `git log --oneline -3 -- <path>` (commits beat mtimes), `git status --short` (dirty files outrank everything), a one-line grep for the fact's anchor ("sorted(rows" in ranker.py), then, only if the fact spans files, a scoped read of the recorded line range. A full re-read of the file is the last resort, not the habit.

**Procedure.**

1. Before acting on a remembered fact, name its class from the table. If you cannot classify it, treat it as class 2 (derived) - the expensive default is safe, the cheap default is not.
2. For class 2, run the cheapest change detection that covers the fact's anchor. Record the check as a one-line evidence entry with its timestamp; this converts future re-checks into note lookups.
3. If the fact changed, correct the note in place (CW-02 correction rule) and scan the note for other claims resting on the same fact - one stale fact usually invalidates a paragraph.
4. For class 3 re-derivations, run the exact recorded command (not a fresher variant) and diff against the quote. Differences go into the evidence log verbatim; the interpretation may change, the quote may not.
5. Stamp trusted-after-check facts ("re-checked 12:40") so the next classification is a lookup instead of another check. A stamp older than several phase changes is due for one more check.
6. When the session crosses a handoff (CW-04), treat every class-2 fact as changed until the recovery step 3 re-verification says otherwise - a new session has no basis for trusting its predecessor's derived facts.

**Worked example.** The note says "ranker.py:112 sorts in Python" (class 2, learned at 10:06). At 12:30, before editing the scorer:

```text
$ git log --oneline -2 -- backend/app/services/ranker.py
7c41a92 hotfix: cap page size (teammate, 11:47)     <- changed since note
$ git diff 9d21e0f..7c41a92 -- ranker.py | head -20
+ rows = rows.limit(200)                            <- new gate, same sort
note correction: sort still at ~:118; new limit(200) gate above it;
claims about "full table in memory" downgraded -> re-profile required
```

One git call replaced a 400-line re-read, and the correction cascaded precisely: only the claims touching that fact were downgraded.

**Worked example 2.** The note quotes a baseline ("42 passed, 1 failed") from 10:02. At 14:00, before claiming "the suite is still green except the known failure" in the final report, class 3 policy applies - a new claim is about to rest on an old quote:

```text
$ pytest -q -k catalog            (the exact recorded command)
-> 44 passed, 1 failed (test_catalog_unicode_sort)
diff vs quote: 2 more passing tests (teammate's commits landed);
known failure unchanged. Evidence log: new line, old quote intact.
report now says "44 passed, 1 pre-existing failure" - not the stale 42.
```

The quote was not edited; a new evidence line was added. Interpretations update, quotes are append-only history.

<a id="9-1-note-hygiene-that-makes-trust-possible"></a>

### 9.1 Note hygiene that makes trust possible

CW-07 only works when the note records what trust needs: when the fact was learned, from which file, and (for derived facts) what would show it changed. Three hygiene rules, applied during CW-02 updates, make every later classification a lookup:

| Hygiene rule | Note format | What it enables in CW-07 |
| --- | --- | --- |
| Date every fact | `11:02 ranker.py:112 sorts in Python` | Staleness is computable, not guessed |
| Anchor every derived fact | name the file/line/symbol the fact depends on | The cheap check has a target |
| Separate quotes from commentary | verbatim block, then interpretation line | Re-derivation diffs against the quote, not the paraphrase |

Notes that skip the hygiene rules force CW-07 into its expensive defaults: unanchored facts cannot be cheaply checked, so they must be re-derived; undated facts cannot be stale, so they must be re-checked always. The cost shows up in CW-06's ledger within an hour.

<a id="9-2-staleness-taxonomy"></a>

### 9.2 Staleness taxonomy

Not all staleness is equal; the taxonomy tells you how much correction a stale fact needs.

| Staleness type | Signature | Correction |
| --- | --- | --- |
| Line drift | The anchor symbol moved but behaves the same | Re-grep the anchor; update line numbers only |
| Behavior drift | The anchor exists but the behavior changed | Re-read the region; downgrade dependent claims; re-profile if measured |
| Presence drift | The thing the fact is about is gone (flag removed, file renamed) | Treat the fact as false; record the finding; re-check the decision that used it |
| Environment drift | The fact holds in code but not in the running env (config changed, data grew) | Re-derive with the recorded command against the current environment; note the delta |
| Session drift | The fact came through a handoff and was never locally verified | Recovery step 3 of CW-04; until then, treat as unverified |

**Verification.**

- The session log shows a change-detection call (or a fresh stamp in the note) for every class-2 fact a consequential action relied on.
- Corrections are visible in the note as dated amendments with their git evidence - not as silent rewrites.
- No full-file re-read appears in the log where a one-line check would have answered the same question (audit one per task).
- Class-3 quotes in the note are append-only: no quote line was edited after its creation (audit one during CW-08).

**Failure points.**

- `Note-Trust-All` - editing against "flag X is dead" from three hours and two commits ago. Fix: class 2 policy has no trust-without-check.
- `Re-Read-All` - distrusting the note wholesale and re-reading the repository every session; the budget dies of fear. Fix: the class table; decisions and verbatim evidence are trustworthy by design.
- `Check-Worse-Than-Fact` - verifying a one-line fact with a 400-line read. Fix: the ordered cheap checks; full reads are last resort.
- `Cascade-Miss` - correcting the fact but leaving the paragraph that rests on it. Fix: procedure step 3's dependency scan.
- `Stamp-Inflation` - every fact gets "re-checked" stamps that never expire. Fix: stamps expire after phase changes; the stamp is a lease, not a title.
- `Quote-Drift` - re-deriving evidence with a different command and quietly "updating" the quote. Fix: procedure step 4 - quotes are immutable; interpretations are not.
- `Anchor-Rot` - the fact's anchor was a line number only; the file grew and the anchor points elsewhere. Fix: 9.1 anchors name symbols, not just line numbers.

<a id="10-workflow-cw-08-end-of-task-reflection-protocol"></a>

## 10. Workflow CW-08: End-of-task reflection protocol

Reflection is the workflow that converts a finished task into a better process. Without it, every session pays full price for the same lessons; with it, the checklists, skills, and budgets absorb what the task learned. The protocol is short and non-negotiable in shape: restate, inventory, audit, capture, schedule, archive. Its output is a reflection record that a reviewer can check line by line - not a mood of "went well".

**Trigger.** After the last criterion is verified and the final report is sent (R-META-44), before the session closes. Also after a deliberate stop: a blocked task (CW-04's blocked handoff) reflects on what was learned up to the block. Do not run for the one-line fix - its reflection is one line in the report if anything was surprising.

**Decision tree.**

```text
task ends (verified, blocked, or stopped)
  |
  +-- All criteria have evidence?
  |     no  -> the report says not verified (evidence file, honest
  |            format); reflection proceeds on what IS known
  |     yes
  |        v
  +-- Any decision made without a record?
  |     yes -> write the missing record now (R-META-41/42)
  |
  +-- Any gate run late, skipped, or weakened?
  |     yes -> finding; disclose in the report, capture the gap
  |
  +-- Any gap, surprise, or repeated stumble this task?
  |     yes -> capture into checklist/skill/budget row (R-META-43)
  |
  +-- Any follow-up without an owner or date?
  |     yes -> assign or delete; unowned follow-ups are noise
  |
  +-- Write reflection record -> archive working note -> close session
```

**Procedure.**

1. Restate the outcome and the final status in one sentence, using the note's Goal field verbatim. If the status is not derivable from the evidence log in one step, fix the note before reflecting - reflection on a broken note compounds the break.
2. Build the evidence inventory: for each criterion, the evidence pointer and its quality tier (see the evidence file's ranking). This inventory becomes the report's evidence table and the reflection record's first section - write it once, use it twice.
3. Audit the decision records: every Decisions line in the note must name options, rationale, and a reversal trigger (R-META-41/42). Missing triggers are completed now, while the reasoning is warm; missing records are written now, marked as reconstructed.
4. Audit the process artifacts: Skills ledger (CW-05) - did any triggered gate stay deferred? Budget ledger (CW-06) - did the row fit? Handoffs (CW-04) - did recovery verifications pass? Note hygiene (CW-07) - were corrections dated and cascaded? Each audit line ends in pass, finding, or waiver-with-reason.
5. Capture gaps: every surprise, repeated stumble, or checklist miss becomes an addition to a checklist, a skill, a budget row, or a rule - phrased as a check (R-META-43), not as prose. "Remember timezones" is not a capture; "exports carry explicit offsets - see incident 2026-02-11" is.
6. Reconcile follow-ups: every follow-up left behind gets an owner and a date, or is deleted. The follow-up ledger lives in the reflection record, not in the chat.
7. Check the rules catalog for violations the task committed: scan the groups the task touched; any unwaived Blocking violation is disclosed at the top of the final report - this is the last chance for honesty to be structured instead of accidental.
8. Write the reflection record from the template below; it supersedes the working note as the task's summary artifact.
9. Archive the working note at its recorded path, linked from the reflection record; the note is history now, not living state.
10. Close the session with the record's path in the final message - the same discipline as the handoff note: artifacts in files, paths in messages.

**Reflection record template.**

```markdown
# Reflection: <task slug> (<date>)

Outcome: <one sentence, Goal field verbatim> -> <done / partial / blocked>
Evidence inventory:
- AC-1 <criterion> -> <pointer> [<tier>]
- AC-2 ... 
Decision audit:
- <decision> -> record ok / trigger added now / reconstructed now
Process audit:
- skills ledger: <pass/finding>
- budget ledger: <row fit / overrun reason>
- handoff recoveries: <verified / failed once>
- note hygiene: <dated corrections yes/no>
Gaps captured:
- <gap> -> added to <artifact> as "<check phrasing>"
Follow-ups:
- <action> - owner <who> - due <when> - tracked at <link>
Violations disclosed:
- <rule id + one line> or "none"
Artifacts: note at <path>; handoff at <path>; report at <path>
```

**Filled example.**

```markdown
# Reflection: catalog-search-slow (05-21)

Outcome: catalog search p95 < 300ms on staging (1M rows), relevance
unchanged -> done (AC-1 118ms, AC-2 19/20 identical top-20, AC-3
Index Scan confirmed in EXPLAIN)
Evidence inventory:
- AC-1 -> wrk runs, 3x p95 117-121ms [E4: measured, repeatable]
- AC-2 -> relevance diff script output, 19/20 [E4: repeatable script;
  one dissent noted and accepted by product]
- AC-3 -> EXPLAIN Index Scan verbatim in note 14:02 [E3: inspected
  artifact]
Decision audit:
- index over cache -> record ok, trigger "p95 > 200ms" intact
- (reconstructed) "sort in Python stays" - no record was written when
  the fix scope narrowed; written now, marked reconstructed
Process audit:
- skills ledger: pass - secure fired at fix-verified, review after
- budget ledger: 49/50, row fit; 60% reassess saved 3 calls
- handoff recoveries: one handoff, baseline re-verified matched
- note hygiene: two dated corrections (line drift 12:30, count drift 14:00)
Gaps captured:
- relevance check missing from Gate 4 -> added to Gate 4 checklist:
  "behavioral parity check for ranking changes (canned query set)"
- docs staleness pattern -> added to CW-01 step 8 note template
Follow-ups:
- fix test_catalog_unicode_sort - owner @sam - due 05-28 - TICKET-812
- delete dead SEARCH_BACKEND flag - owner @mira - due 06-04 - TICKET-813
Violations disclosed: none
Artifacts: note at notes/catalog-search-slow.md; report in PR #331
```

<a id="10-1-evidence-inventory-tiers"></a>

### 10.1 Evidence inventory tiers

The inventory's tier column uses the evidence file's quality ranking; the mapping below keeps the reflection honest about what each tier can support.

| Tier | Meaning in the inventory | Supports |
| --- | --- | --- |
| Highest | Observed directly in the target environment by this task | "works" claims, go/no-go |
| High | Repeatable measurement with recorded method and conditions | performance claims |
| Medium | Inspected artifact produced by the change (plan, scan, diff) | structural claims |
| Low | Borrowed from docs, another session, or an earlier run | context only - never a criterion's proof |

A criterion whose only evidence is Low tier is, for reporting purposes, not verified. The inventory makes that visible before the report is sent, which is the entire point of writing it before reflecting on anything else.

<a id="10-2-the-gap-capture-discipline"></a>

### 10.2 The gap capture discipline

Gap capture (procedure step 5) is where reflection earns its keep, and where it most often fails. Three rules keep captures real:

1. **One artifact per gap.** The capture names the exact file and location it entered. A gap "captured" into the reflection record only is a gap captured into a graveyard.
2. **Check phrasing.** The addition is phrased so a future session can verify compliance: "timestamps carry explicit offsets in exports", not "be careful with timezones".
3. **Proportion.** A gap that fired once and cost minutes becomes a note line; one that fired twice or cost hours becomes a checklist item or a rule. Proportionality keeps checklists readable - the checklist-bloat failure in the catalog exists because this rule gets skipped.

The reflection record lists every capture with its artifact, so the next quarterly review can see which captures actually fired again - captures that never fire are candidates for removal, which is how checklists stay alive instead of accreting.

**Verification.**

- The reflection record exists as a file, its path is in the final message, and every section is filled - "n/a" is a valid entry; blank is not.
- Every criterion in the evidence inventory has a pointer that resolves to an artifact (log line, command output, file) - spot-check one.
- Every gap capture names an artifact outside the record; audit one capture by finding the addition in place.
- Every follow-up has an owner and a date; follow-ups without them were deleted in step 6, and the deletion is visible.
- The disclosed violations section matches the rules catalog scan; "none" is only valid if the scan happened.

**Failure points.**

- `Retro-Theater` - the reflection is paragraphs of mood ("went smoothly overall"). Fix: the template's sections are all evidence-shaped; mood is not an entry.
- `Note-Archived-Unchecked` - the note is archived with broken claims inside. Fix: procedure step 1 fixes the note before reflecting.
- `Capture-Graveyard` - gaps recorded in the reflection only. Fix: 10.2's rule 1; the artifact is the capture.
- `Follow-Up-Fog` - "we should really fix that sometime" without owner or date. Fix: step 6 - assign or delete.
- `Self-Grading-Skip` - the violations scan is skipped because "the task felt clean". Fix: the scan is a checklist pass over the groups the task touched, not a feeling.
- `Late-Reflection` - reflection happens days later, after context decay, from memory. Fix: the protocol runs at session close; the note carries enough to make it honest even then.
- `Inventory-Borrow` - borrowed evidence is listed with a High tier to make the report look stronger. Fix: 10.1's tier table; Low supports context, never criteria.

<a id="11-cross-workflow-quick-reference"></a>

## 11. Cross-workflow quick reference

This closing section compresses the file into artifacts that survive without the surrounding prose: a selection guide for the moment you are in, the dependency map between workflows, the anti-pattern catalog across all eight, an escalation ladder for a context that is nearly gone, and one-page cards - one per workflow - that carry enough of each workflow to run it from memory, with the full sections above as the reference.

<a id="11-1-choosing-the-workflow-for-the-moment"></a>

### 11.1 Choosing the workflow for the moment

```text
what is happening right now?
  |
  +-- unfamiliar repo / area, task defined?
  |     -> CW-01 (reading order)
  |
  +-- about to edit / decide / claim something?
  |     -> CW-02 (note up to date?) + CW-07 (fact fresh?)
  |
  +-- large artifact just entered context?
  |     -> CW-03 (quote or summarize it)
  |
  +-- context > 60-80% or session must end?
  |     -> CW-06 (threshold action) + CW-04 (handoff)
  |
  +-- a skill became relevant / a phase changed?
  |     -> CW-05 (reclassify: activate / defer / reject / retire)
  |
  +-- last criterion verified / task stopped?
        -> CW-08 (reflection) after the final report
```

<a id="11-2-situation-to-workflow"></a>

### 11.2 Situation-to-workflow table

| Situation | Run first | Then |
| --- | --- | --- |
| "I have never opened this service" | CW-01 | CW-02 create |
| "I am about to edit a file I read an hour ago" | CW-07 cheap check | CW-06 ledger update |
| "A 900-line log just came back" | CW-03 | CW-02 append |
| "Context feels heavy, work is half-done" | CW-06 80% action | CW-04 handoff |
| "The user asked for something adjacent mid-task" | CW-02 scope rewrite (R-META-12) | CW-05 reclassify |
| "The fix works, tests pass" | final report + CW-08 | archive note |
| "The task is blocked on someone" | CW-04 blocked handoff | CW-08 on the stop |
| "A mandatory gate's trigger fired" | CW-05 move to active | run the gate |

<a id="11-3-dependency-map"></a>

### 11.3 The dependency map

```text
            CW-01 (read)
               |  creates
               v
            CW-02 (note)  <---------------------+
             |  |  |                            |
   feeds     |  |  +--> CW-03 (summarize)        | updates at
   evidence  |  |         |  verbatim layer      | every trigger
             |  +--> CW-07 (freshness)          |
             |            |  trusts/corrects    |
             v            v                     |
   CW-05 (skills)   CW-06 (budget)               |
     |  |               |  thresholds            |
     |  +-> phase change -> both re-run           |
     v                                            |
   CW-04 (handoff) ---> incoming recovery --------+
     |
     v
   CW-08 (reflect) ---> captures -> checklists/skills/rows
```

Reading the map: everything hangs off the note (CW-02); the budget and freshness workflows are continuous guards; the handoff is the boundary serializer; reflection is the only path that writes back into the process itself.

<a id="11-4-anti-pattern-catalog"></a>

### 11.4 Context anti-pattern catalog

| # | Anti-pattern | Symptom | Correcting workflow |
| --- | --- | --- | --- |
| 1 | Read-Everything | Forty files opened, no surface written | CW-01 step 10 exit test |
| 2 | Docs-First | Building on a stale README claim | CW-01 step 8 |
| 3 | Skip-Baseline | First test run happens after the edit | CW-01 step 3 |
| 4 | Diary-Note | The note is a transcript nobody reads | CW-02 compaction rules |
| 5 | Stale-Next-Step | Handoff says "write test", three steps late | CW-02 trigger table |
| 6 | Orphan-Note | State lives in chat scroll only | CW-02 artifact conventions |
| 7 | Paraphrased-Error | Stack traces become prose | CW-03 verbatim list |
| 8 | Lost-Repro | "reproducible" with no command | CW-03 verbatim item 2 |
| 9 | Anomaly-Summarized-Away | The decisive log line got compressed | CW-03 decision tree |
| 10 | Summary-Of-A-Summary | Quotes degrade across compactions | CW-03 immutability rule |
| 11 | Chat-Handoff | The handoff is the last chat message | CW-04 template |
| 12 | Optimistic-Status | "nearly done" with no evidence | CW-04 status rule |
| 13 | Recovery-Skip | Incoming session edits without re-verification | CW-04 step 3 |
| 14 | Load-Everything-First | All skills active at task start | CW-05 three lists |
| 15 | Deferred-Into-Oblivion | Triggered gates never fire | CW-05 ledger audit |
| 16 | Ledger-Rot | Budget counted once, never again | CW-06 batch updates |
| 17 | Threshold-Nudge | 100% becomes 130% quietly | CW-06 overrun rule |
| 18 | Verification-Starved | Exploration ate the verify budget | CW-06 80% mode switch |
| 19 | Note-Trust-All | Edits on hours-old derived facts | CW-07 class 2 policy |
| 20 | Re-Read-All | Wholesale distrust, budget dies of fear | CW-07 class table |
| 21 | Quote-Drift | Quotes edited during re-derivation | CW-07 step 4 |
| 22 | Retro-Theater | Reflection is paragraphs of mood | CW-08 template |
| 23 | Capture-Graveyard | Gaps recorded nowhere actionable | CW-08 10.2 rule 1 |
| 24 | Follow-Up-Fog | "should really fix that sometime" | CW-08 step 6 |

<a id="11-5-escalation-ladder"></a>

### 11.5 Escalation ladder: the context is almost gone

When the session is close to its limit mid-task, the workflows fire in a fixed order. The ladder exists so the ending is chosen, not suffered.

```text
context pressure rising
  |
  +-- [1] STOP opening new material. No new reads; work from the note.
  |
  +-- [2] CW-03 now: sweep verbatim layer into the evidence log.
  |       Errors, commands, criteria, measured values - byte-for-byte.
  |
  +-- [3] CW-02 finalize: correct fields, rewrite Next step so it is
  |       executable by a stranger.
  |
  +-- [4] CW-04 write: handoff note with status derived from evidence.
  |
  +-- [5] Say so: one user-visible line - "context limit reached;
  |       handoff written at <path>; next session resumes at <step>".
  |
  +-- [6] End the session. Do not spend the last tokens on one more
          exploration - that spend is what the ladder exists to stop.
```

Skipping rungs is the failure mode: summarizing (rung 2) without finalizing the note (rung 3) produces a handoff full of quotes and no executable next step; writing the handoff (rung 4) without the sweep (rung 2) produces a handoff whose claims are paraphrases. The ladder is order-sensitive by design.

<a id="11-6-one-page-cards"></a>

### 11.6 One-page cards

Each card compresses its workflow to what fits on one screen: trigger, steps, checks, traps, exit. The cards are for running; the sections above are for understanding.

```text
CARD CW-01 - READING ORDER FOR AN UNFAMILIAR REPOSITORY
when:  first contact with a repo/area; task is defined
steps:
 1. manifest: build, test, run commands
 2. CI config: the team's ground truth
 3. baseline test run -> note the result line verbatim
 4. entry points, one level deep
 5. grep the task's nouns -> affected area
 6. affected files + callers + tests (R-META-01)
 7. config/env surface
 8. docs LAST, claims to verify
 9. write the note (goal/surface/questions/next)
 10. stop test: what changes / what proves it / what is unknown
check: surface written; baseline recorded; docs verified or flagged
traps: Read-Everything; Docs-First; Skip-Baseline; Nouns-Missing
exit:  all three stop-test questions answerable without re-reading
```

```text
CARD CW-02 - WORKING NOTE FORMAT AND LIFECYCLE
when:  before the first edit (except one-line fixes -> tiny format)
steps:
 1. create from template; Goal must be observable
 2. append evidence at every verified step
 3. append decisions: choice/why/changes-if, one line
 4. correct contradicted facts in place, dated
 5. rewrite Goal+criteria on scope change (R-META-12)
 6. compact at ~80 lines: verbatim layer immutable
 7. archive at CW-08
check: stranger can state goal + next step from the note alone
traps: Diary-Note; Rewrite-Note; Stale-Next-Step; Placeholder-Goal
exit:  note is current at every boundary; nothing lives in chat only
```

```text
CARD CW-03 - SUMMARIZING BEFORE CONTEXT LOSS
when:  before compaction, handoff, or absorbing a large artifact
steps:
 1. name the forcing event; no event -> no summarizing yet
 2. sweep verbatim layer FIRST (errors, commands, criteria, numbers)
 3. classify each artifact: quote / summarize / drop
 4. summaries = learned conclusion + pointer (both required)
 5. reconcile note fields (goal, constraints, decisions, questions)
 6. rewrite Next step for a stranger
 7. stamp the compaction (time + trigger)
check: quotes byte-identical; every summary has a pointer
traps: Paraphrased-Error; Lost-Repro; Anomaly-Summarized-Away;
       Summary-Of-A-Summary; Constraint-Corruption
exit:  context can shrink with no decisive detail lost
```

```text
CARD CW-04 - MULTI-SESSION TASK HANDOFF
when:  context > 80% / pause requested / milestone / session ending
steps:
 1. one step to done? do it, verify, then CW-08 (no handoff)
 2. CW-03 first: verbatim layer swept before anything else
 3. repo state clean or explained (commit, stash, or dirty list)
 4. write the handoff note from the template; status derived
    from the evidence log, never from optimism
 5. Next step executable by a stranger (file + command + expected)
 6. environment state: branch, commit, dirty files, running
    services, migration level
 7. gotchas and open questions copied; artifact paths named
check: every "Verified so far" entry maps to working-note evidence
traps: Chat-Handoff; Optimistic-Status; Dirty-Silence; Recovery-Skip
exit:  the note is a file; its path is in the last message
```

```text
CARD CW-05 - DEFERRING OPTIONAL SKILLS
when:  task start, every phase change, new skill available
steps:
 1. list candidates from routing plus what the harness offers
 2. classify: active / deferred [until event] / rejected (reason)
 3. record the three lists in the Skills block of the note
 4. activate only the active list; a mid-phase need is a phase
    change and moves the skill through the note, not silently
 5. re-run at every phase change: fired triggers promote,
    verified outputs retire (routing.md stopping rules)
 6. task end: the ledger is audited by CW-08
check: no activation in the log is absent from the active list
traps: Load-Everything-First; Deferred-Into-Oblivion; Zombie-Skill;
       Trigger-Vagueness; Pair-Duplication; Reject-Then-Sneak
exit:  every entry carries an event trigger or a named reason
```

```text
CARD CW-06 - TOOL-CALL BUDGETING
when:  set at task start; checked at thresholds and phase changes
steps:
 1. price the task: budget row + 8.1 adjustments, reason recorded
 2. ledger line in the note: used/cap [read | run | write];
    batch updates after bursts, never per call
 3. before each call: serves a criterion, question, or gate?
    a cheaper call available? then proceed or downgrade
 4. 60%: reassess once - restate Next step, cancel unjustified
    planned calls, re-price what remains
 5. 80%: mode switch - verification, compaction, handoff only;
    run CW-03 and stage CW-04
 6. 100%: stop or hand off; overrun needs one recorded,
    user-visible reason
check: ledger count matches the session log at handoff
traps: Budget-Paralysis; Ledger-Rot; Threshold-Nudge; Category-Fog;
       Verification-Starved; Cosmetics-Spend
exit:  verification floor intact (baseline re-run + one criterion)
```

```text
CARD CW-07 - RE-READ VERSUS TRUST THE WORKING NOTE
when:  before any edit, claim, or decision resting on an earlier fact
steps:
 1. classify the fact: decision/constraint, derived, or verbatim
 2. decisions and constraints: trust; only a user statement
    changes them, and the note is corrected when it does
 3. verbatim evidence: trust the quote for interpretation;
    a NEW claim on it needs re-derivation via the recorded command
 4. derived facts: cheapest change check first - git log --oneline
    -3 -- <path>, git status --short, one anchor grep
 5. changed: re-read the region, correct the note in place,
    downgrade every claim resting on the fact (cascade)
 6. unchanged: stamp "re-checked <time>"; stamps expire at
    phase changes - a stamp is a lease, not a title
check: a change-detection call or fresh stamp exists for every
       class-2 fact a consequential action relied on
traps: Note-Trust-All; Re-Read-All; Check-Worse-Than-Fact;
       Cascade-Miss; Quote-Drift; Anchor-Rot
exit:  every fact acted on is classed, checked, and stamped
```

```text
CARD CW-08 - END-OF-TASK REFLECTION PROTOCOL
when:  last criterion verified or deliberate stop, before close
steps:
 1. restate the outcome from the Goal field verbatim; fix the
    note first if the status is not evidence-derivable
 2. evidence inventory: criterion -> pointer [tier]; write once,
    use twice (report table + record section)
 3. decision audit: options, rationale, reversal trigger present;
    missing records written now, marked reconstructed
 4. process audit: skills ledger, budget ledger, handoff
    recoveries, note hygiene - pass, finding, or waiver each
 5. capture gaps into artifacts, check-phrased, proportionate
 6. follow-ups: owner and date, or delete
 7. scan the rules catalog groups the task touched; disclose
    unwaived Blocking violations at the top of the report
 8. write the reflection record, archive the note, close the
    session with the record path in the final message
check: every template section filled - "n/a" allowed, blank is not
traps: Retro-Theater; Capture-Graveyard; Follow-Up-Fog;
       Self-Grading-Skip; Late-Reflection; Inventory-Borrow
exit:  record path in the final message; note archived, not edited
```

<a id="11-7-boundary-summary"></a>

### 11.7 Boundary summary

| Boundary | Workflows that fire | Artifact that crosses |
| --- | --- | --- |
| Unfamiliar repo entered | CW-01, CW-02 create | Working note v1 + baseline record |
| Phase change (debug -> fix) | CW-05 reclassify, CW-06 reassess | Skills ledger line |
| Large artifact absorbed | CW-03 | Evidence log entries |
| Context threshold crossed | CW-06 actions | Ledger line + reassess note |
| Session ends / pauses | CW-03, CW-02 finalize, CW-04 | Handoff note |
| Task closes | Final report, CW-08 | Reflection record + archived note |

Every row is a place where context dies silently if the workflow is skipped. The table is the file in miniature: four artifacts - note, handoff, ledger, reflection - carry a task across all its boundaries.

<a id="12-the-eight-workflows-on-a-second-domain"></a>

## 12. The eight workflows on a second domain

The eight workflows were built against a backend bug fix, and the worked examples throughout this file reuse that one scenario. A fair test of the workflows is whether they survive transplanting to a different domain without changing shape. This section runs all eight against a second task: "the nightly catalog import into the analytics warehouse fails intermittently on the aggregation step." The domain changes - the unit of work is a job and a table instead of an endpoint and a page - and every artifact, check, and trap transfers with only its vocabulary adjusted.

Two things to watch while reading. First, the artifacts are the same five: note, evidence log, skills ledger, budget ledger, handoff, reflection record; only their field values differ. Second, the failure points recur under different names: the data engineer's version of `Read-Everything` is opening every dbt model, and the version of `Sunny-Day-Ship` is verifying the import only on the night it succeeded.

<a id="12-1-cw-01-reading-order-for-a-data-pipeline"></a>

### 12.1 CW-01: reading order for a data pipeline

The reading order maps cleanly. The manifest becomes the orchestrator's config; CI becomes the scheduler's last runs; the baseline becomes one manual job execution against a sample partition; the entry point is the DAG or job definition; the task's nouns are table and column names, and the grep is a search across model definitions and query logs.

```text
[1] orchestrator config (airflow dags/, dbt_project.yml)
    schedule, dependencies, warehouse target, alerting hooks
[2] scheduler history: last 10 runs of import_catalog
    -> 7 green, 3 failed, all failures 02:10-02:40 UTC [window!]
[3] baseline: run the aggregation model alone on a sample partition
    -> succeeds in 4 min; full partition not attempted (cost)
[4] entry point: dags/catalog_import.py -> task chain
    extract -> stage -> aggregate -> publish
[5] grep "agg_catalog" -> models/agg_catalog.sql,
    models/stg_catalog.sql, tests/test_agg_rowcount.sql
[6] read the two models + the rowcount test; one sentence each:
    stage flattens JSON; aggregate pivots by region and writes
[7] config surface: warehouse size env, retries=2, timeout 30m
[8] runbook (docs/etl.md) claims "aggregation is idempotent" ->
    the model has no delete/insert guard; docs stale, finding
[9] note written: surface = 2 models + 1 dag param; open questions
    U1 what differs on failure nights, U2 upstream late data
[10] stop test: changes (2 models + schedule) / proves (manual run
     + rowcount reconciliation) / unknowns (U1, U2 with experiments)
```

What transfers: the order, the one-level-deep rule, docs last as claims to verify, and the stop test. What differs: the baseline is often too expensive to run at full scale, so the note records the substitution exactly as section 3.3 requires - "sample partition only; full partition run belongs to the scheduler" - and the pre-existing-failure record comes from scheduler history instead of a test suite.

<a id="12-2-cw-02-the-working-note-for-a-job"></a>

### 12.2 CW-02: the working note for a job

The five fields hold without modification. "Goal" states the observable outcome for the job; "Constraints" carries the warehouse cost limits and the freshness requirement; "Decisions" records the diagnosis direction; "Open questions" names the experiments; "Next step" is executable by whoever opens the note at 09:00.

```markdown
# Working note: nightly-import-fails

Goal: catalog import completes nightly with rowcount reconciliation
within 0.1% and no manual reruns for 7 consecutive nights. Verify:
scheduler history + reconciliation query output.
Constraints: warehouse S-sized (cost cap); freshness by 06:00 UTC;
non-goal: re-archiving the extract layer.
Decisions:
- 05-22 09:15 suspect late upstream data over flaky infra because all
  3 failures sit in the 02:10-02:40 window; changes if a failure
  appears outside the window.
Open questions:
- U1 what differs on failure nights -> diff task logs green vs red
- U2 does upstream land late on those nights -> check source
  partition timestamps for the 3 failure dates
Next step: pull task logs for the 3 failed runs; quote the first
error line of each into the evidence log verbatim.

Evidence log:
- 05-22 09:02 scheduler history -> 7 green / 3 failed, window noted
- 05-22 09:08 read models/agg_catalog.sql -> pivot by region; no
  delete/insert guard (idempotency claim unmet)
Change surface:
- models/agg_catalog.sql, dags/catalog_import.py (retries/timeout
  only); unchanged on purpose: extract and stage models
Skills:
- active: debug; deferred: build [cause found -> regression test],
  secure [n/a - no user input; expected to reject at phase change]
Budget: 14/40 [read 6 | run 5 | write 3]
```

The one judgment call this domain adds: the budget row. A data task's runs are expensive and slow, so the 8.1 pricing table's "slow suite" adjustment applies with force - the note prices five execute calls for the whole task and leans on scheduler history instead of repeated executions.

<a id="12-3-cw-03-summarizing-scheduler-and-warehouse-output"></a>

### 12.3 CW-03: summarizing scheduler and warehouse output

Pipeline tools emit exactly the two artifact shapes CW-03 was built for: huge logs with a handful of decisive lines, and tabular output whose decisive content is the numbers. The verbatim layer takes the first error line of each failed run, the reconciliation queries, and the row counts; the summary layer takes the log narrative and the column lists.

```text
VERBATIM:
- run #2214 02:17 first error: "psycopg.errors.SerializationFailure:
  could not serialize access due to concurrent update"
- run #2231 02:33 first error: "canceling statement due to statement
  timeout (30m)" [same step: aggregate]
- run #2240 02:22 first error: SerializationFailure (again)
- reconciliation query: SELECT region, count(*) FROM agg_catalog
  WHERE load_date = '<night>' GROUP BY 1;
- row counts green night: 1,204,551 / failed night: 0 rows written
- constraint (user): "import must never block the 06:00 finance pull"

SUMMARY:
- 3 task logs (~400 lines each): failure is always the aggregate step;
  two serialization conflicts with the finance pull, one statement
  timeout [pointer: scheduler UI runs 2214/2231/2240]
- models/agg_catalog.sql (60 lines): single INSERT...SELECT pivot,
  no transaction guard, no delete of today's partition first
  [pointer: models/agg_catalog.sql:18-44]
- exploratory: checked extract/stage logs on failure nights -> clean
  through 02:05; failure isolated to aggregate window

Next step: check upstream source partition timestamps (U2), then
read how the finance pull schedules its write lock.
```

The negative evidence line ("extract/stage clean") is what stops the next session from re-investigating the whole pipeline - the same service section 5.1's verification bullet demands of every compaction.

<a id="12-4-cw-04-handoff-at-a-scheduler-boundary"></a>

### 12.4 CW-04: handoff at a scheduler boundary

Data tasks hand off more often than feature tasks because the decisive evidence arrives on the next scheduled run. The handoff note's environment state section grows two fields the feature template does not name explicitly but CW-04's template already carries: what is scheduled to run tonight, and what state tonight's run will find.

```markdown
# Handoff: nightly-import-fails (05-22)

Status: in progress - failure localized to aggregate step; fix
designed (partition-scoped delete+insert, retries raised), not built
Goal: catalog import completes nightly with rowcount reconciliation
within 0.1% and no manual reruns for 7 consecutive nights.
Criteria: AC-1 7 green nights | AC-2 reconciliation <= 0.1% drift |
AC-3 rerun of a failed night is safe (idempotent)

Verified so far:
- failures are aggregate-step only -> first-error lines quoted
  (note 09:40, runs 2214/2231/2240)
- extract and stage clean on all 3 failure nights -> note 09:52

In flight (unverified):
- patch draft: models/agg_catalog.sql delete-guard + dag retries 3,
  timeout 45m - written, NOT applied

Next step:
1. Apply patch to the dev schema; run aggregate on the 05-19
   partition (the failed one): expected 1,204,xxx rows, then
   reconciliation query -> drift 0.0% expected
2. If green: schedule a backfill of the 3 failed nights, then
   watch tonight's live run (AC-1 needs 7 nights - span sessions!)
Do-not-do:
- do not enlarge the warehouse (cost cap constraint; U1 first)
- do not "fix" serialization by disabling the finance pull's lock
  (shared table, other team owns it)
Environment state:
- branch: fix/agg-idempotency ; last commit: 4be0912
- dirty: models/agg_catalog.sql (patched, uncommitted), dag file
- running: nothing long-lived; dev schema has the patch applied?
  NO - applied only to a scratch schema dev_jh
- scheduler: tonight's live run uses main branch, NOT the patch
Gotchas discovered:
- failures cluster 02:10-02:40 = finance pull window (evidence:
  their DAG schedule, noted 10:05) - coordinate before changing
- docs/etl.md idempotency claim is stale (finding recorded)
Open questions: U1 window correlation (evidence strong, confirm
with tonight's run), U2 upstream lateness (timestamps checked,
clean - closed 10:12)
Artifacts: note at notes/nightly-import-fails.md
```

The recovery steps are unchanged, and step 3's cheap re-verification here is delightful: the incoming session re-quotes the first error line from scheduler history - two clicks - and the note is proven or disproven before any model is touched. The 7-night criterion also shows why AC-1's evidence accumulates across sessions and why the handoff must name which nights are already banked.

<a id="12-5-cw-05-skill-deferral-on-a-data-task"></a>

### 12.5 CW-05: skill deferral on a data task

The routing instinct on a data task is to reach for review or build skills modeled on application code, and the deferral ledger earns its keep by rejecting them with reasons until their triggers fire.

```text
Skills (log):
- start 09:02: active debug | deferred build[cause found -> patch +
  reconciliation test], review[patch verified], ship[n/a - scheduler
  deploys nightly; expected reject] | rejected design (no UI), web,
  ai, android
- 10:30 phase change (cause found: serialization + no idempotency
  guard): build -> active (patch + test); debug -> retired
- 11:55 phase change (patch verified on failed partition):
  review -> active (checks the SQL guard + dag param change)
- end: ship never triggered (nightly deploy is the release);
  deferred entry removed with reason - classification correct
- secure: rejected at start with reason "no user input, no auth
  surface, secrets untouched" - re-checked at review phase, holds
```

The security skill's rejection is the instructive line: CW-05 does not let a mandatory-gate skill be deferred casually, but it equally refuses to run gates whose object does not exist. The rejection names its scope test ("no user input, no auth surface") so the reflection audit can verify the claim rather than the mood - if the patch had grown an input parameter or a credential, the rejection would have to be revisited through a phase-change re-run.

<a id="12-6-cw-06-budgeting-expensive-runs"></a>

### 12.6 CW-06: budgeting expensive runs

The budget mechanics are identical; the economics differ. Reads against scheduler history are cheap, but each execution of the aggregation model costs warehouse credits and minutes, so the ledger's run category is where discipline pays. The 60% reassess is what killed the tempting "run the full import end-to-end once more" - five times the cost for evidence the reconciliation query already provides.

```text
Budget set: 40 (data bug, cause unknown; runs expensive)
09:02  6/40   scheduler history + model reads        [read 6]
09:40  14/40  3 failure logs pulled + quoted         [read 6|run 2|write 3]
10:05  20/40  finance pull DAG read; U2 checked      [read 8|run 2|write 3]
10:40  26/40  60% -> reassess: cancel planned full
              manual import (5 runs saved); Next step
              narrowed to "patch, then failed-partition run"
11:55  33/40  patch + failed-partition run + recon   [run 8|write 3]
12:20  36/40  80% -> CW-03 compaction; only verify left
12:47  39/40  review pass evidence; note finalized
```

The category totals tell the honest story at reflection: a data task spends reads on history instead of code, and its run count is small but each run is priced in minutes - which is why the "slow suite" pricing row, not the default row, was chosen at start.

<a id="12-7-cw-07-freshness-for-scheduled-things"></a>

### 12.7 CW-07: freshness for scheduled things

Scheduled systems add a staleness class the application domain does not: the environment acts on its own between sessions. Tonight's run happened; the finance team's schedule changed; a teammate backfilled a partition. The freshness classes still apply, but change detection for scheduled facts must ask "what ran since the note was written" - the scheduler history is the git log of this domain.

```text
note fact (class 2, 10:40): "patch applied only to scratch schema
dev_jh; live scheduler runs main branch"
action before editing further: check scheduler state, not memory
$ scheduler CLI: dag catalog_import next run -> uses main branch,
  image 05-22 (no patch)                  <- fact still holds
$ scheduler CLI: backfill status nights 2214/2231/2240
  -> teammate @lea backfilled 2231 last night (green)  <- NEW fact
note correction (dated 08:05): 2231 banked as green night #1 of AC-1;
claims about "3 failed nights" downgraded to "2 remaining";
handoff's night list corrected in place.
```

Class-3 evidence gets the same treatment as any quote: the reconciliation output from the failed-partition run stays verbatim, and tonight's live run produces a new evidence line rather than an edit. The drift taxonomy's "environment drift" row is the one that fires most in this domain - data volumes and schedules move underneath facts that were true at write time.

<a id="12-8-cw-08-reflection-for-a-multi-night-task"></a>

### 12.8 CW-08: reflection for a multi-night task

A task whose criterion is "7 consecutive green nights" closes across sessions, and the reflection record has to reconcile what each session banked. The evidence inventory's tier column does the reconciliation work: each banked night is an E5 observation (the live scheduler run, in the target environment), and the reconciliation drift numbers are E4 measurements from a repeatable query.

```markdown
# Reflection: nightly-import-fails (05-22..05-30)

Outcome: catalog import green 7 consecutive nights, reconciliation
max drift 0.04% -> done (nights 05-24..05-30, scheduler history)
Evidence inventory:
- AC-1 -> scheduler run history, 7 green [E5: direct, live runs]
- AC-2 -> reconciliation query output x7, drift 0.00-0.04% [E4]
- AC-3 -> failed-partition rerun test + delete-guard code path
  [E4: repeatable rerun on 05-19 partition, then E5 once live]
Decision audit:
- partition-scoped delete+insert over serialization retries alone ->
  record ok; trigger "if finance pull moves its window, revisit"
Process audit:
- skills ledger: pass; secure rejection verified at review phase
- budget ledger: 41/40 - one overrun, recorded reason "backfill
  consumed a run that pricing missed" -> pricing row updated
- handoff recoveries: two, both baseline re-verifications matched
- note hygiene: three dated corrections (backfill night, schedule
  change, line drift in model)
Gaps captured:
- "backfills count toward green-night criteria - check scheduler
  backfill status before banking a night" -> added to CW-07 checks
- pricing row "multi-night criteria: +1 run per outstanding night"
Follow-ups:
- move aggregation window 15m earlier - owner @lea - due 06-15
- fix docs/etl.md idempotency claim - owner @jh - due 06-08
Violations disclosed: none
Artifacts: note at notes/nightly-import-fails.md; report in ticket
```

The budget overrun is worth reading twice: it is disclosed, priced, and converted into a pricing-row update (R-META-43) instead of a shrug. That is the whole loop in miniature - the workflows carry the task, and the reflection carries the task's lessons back into the workflows.

<a id="13-drills-training-exercises-per-workflow"></a>

## 13. Drills: training exercises per workflow

A workflow is learned by running it against something small enough to fail safely. Each drill below produces the workflow's real artifacts on a task measured in minutes, so the cost of practice is a sandbox repository and an hour. Run them in order the first time; afterwards, run the drill that matches whatever the current task is exercising least well.

Every drill has a pass condition phrased as evidence, not as feeling: the drill is passed when the named artifact exists and a cold reader can verify the claim from it. If a drill cannot be failed - if you cannot imagine cheating on it - it is not a drill but a ritual; tighten the pass condition until cheating has a cost.

| Drill | Workflow | Sandbox setup | Time box |
| --- | --- | --- | --- |
| D-01 | CW-01 | Unfamiliar small repo, task assigned cold | 25 min |
| D-02 | CW-02 | Resume yesterday's note cold | 15 min |
| D-03 | CW-03 | A 200-line log and a 300-line file to absorb | 15 min |
| D-04 | CW-04 | Swap handoffs with a partner session | 20 min |
| D-05 | CW-05 | Route a deliberately mixed task | 10 min |
| D-06 | CW-06 | Re-price a task that changed shape | 10 min |
| D-07 | CW-07 | Trust or refresh 6 aged facts | 10 min |
| D-08 | CW-08 | Reflect on a completed drill | 10 min |

<a id="13-1-drill-d-01-cold-reading-order"></a>

### 13.1 D-01: cold reading order (CW-01)

Setup: pick any repository you have never opened (a colleague's tool, an open-source project) and write a one-sentence task for it - "the CLI's verbose flag should also log the resolved config path". Do not read the task's file first; the drill is the order, not the fix.

1. Run steps 1 through 10 of CW-01 against the time box. Record the actual call count per step; the ledger starts now, not at the edit.
2. At step 10, answer the three stop-test questions out loud, from the note only.
3. Pass condition: the note's change surface names the files the fix will touch, the baseline line is quoted verbatim, and at least one open question names its retiring experiment.
4. Cheat check: if the change surface is a guess rather than grep-derived, the drill fails even if the fix would have worked - the surface is the artifact.
5. Evidence of pass: the note plus a ledger line showing fewer than twenty calls spent before the note existed.

<a id="13-2-drill-d-02-cold-note-resume"></a>

### 13.2 D-02: cold note resume (CW-02)

Setup: take any real note from a task you paused at least a day ago. Before re-reading any code, do the cold reader test the workflow's verification demands.

1. From the note alone, state the goal, the constraints, the decisions with their reversal triggers, and the next step - write them down first.
2. Only then check the repository: does the next step still execute as written? Does `git status` match the note's environment claims?
3. Pass condition: every field you wrote from the note matches repository reality, and every decision line names what would change it. Any field that needed the code to reconstruct is a note defect - fix the note format habit it came from.
4. Cheat check: silently upgrading a vague field ("improve search") to a strong one during the drill is the failure the drill exists to catch; grade the note as it was written.
5. Evidence of pass: the cold transcription plus one dated correction line where reality and note disagreed.

<a id="13-3-drill-d-03-quote-or-summarize"></a>

### 13.3 D-03: quote or summarize (CW-03)

Setup: take a real build log or a long source file you genuinely need to absorb. Give yourself a note page budget: the evidence log entry may not exceed thirty lines.

1. Run the decision tree per artifact: quote the decisive lines byte-for-byte, summarize the rest with pointers, drop the unrelated.
2. Pass condition: a partner (or you tomorrow) can answer "what failed and where" from the entry without the original, and can regenerate the original from a pointer.
3. Cheat check: the two symmetric failures both count - quoting whole sections (note bloat) and paraphrasing the one stack frame that names the cause (evidence loss). The budget exists to force the choice.
4. Diff test: paste one quoted line against the original with a diff tool; byte-identical is the bar.
5. Evidence of pass: the entry with a compaction stamp (time + trigger), one diff proof, and at least one negative-evidence line if anything was checked and found clean.

<a id="13-4-drill-d-04-handoff-swap"></a>

### 13.4 D-04: handoff swap (CW-04)

Setup: work with a second session (or a colleague, or yourself after a real break). Half-finish a small task - a failing test left red, a patch half-applied - then write the handoff per the template. The other side recovers per the recovery steps.

1. Outgoing side: produce the handoff note as a file; the status line must be derivable from the evidence log in one step.
2. Incoming side: run recovery steps 1-6 in order, and log the cheap re-verification result before touching anything.
3. Pass condition: the incoming side executes the next step as written and their log shows git status plus the baseline re-run before any edit.
4. Cheat check: the incoming side "improving" the plan instead of executing it is `Recovery-Skip` wearing ambition; deviations go through the note, dated, or the drill fails.
5. Evidence of pass: the handoff file, the incoming session's first five tool calls, and one line recording whether the load-bearing claim survived re-verification.

<a id="13-5-drill-d-05-routing-a-mixed-task"></a>

### 13.5 D-05: routing a mixed task (CW-05)

Setup: write down a deliberately mixed task - "add a retry button to the export dialog, fix the CSV escaping it exposed, and set up its monitoring" - and produce the three lists with reasons.

1. Classify candidates: active, deferred with event triggers, rejected with scope tests. The export dialog is design's object; the CSV escaping is debug-then-build; monitoring is ship.
2. Pass condition: every deferred entry's trigger names a verifiable event, every rejection names the scope test that would reverse it, and exactly one primary skill is active.
3. Cheat check: two primaries "for coverage", or a deferral trigger reading "later", each fail the drill on sight.
4. Phase-change rehearsal: invent the midpoint ("CSV bug root-caused") and re-run the classification; the ledger must show promotions and retirements, not a rewrite.
5. Evidence of pass: the skills log with its start line, one phase-change line, and an end line that reconciles every candidate.

<a id="13-6-drill-d-06-repricing-under-drift"></a>

### 13.6 D-06: repricing under drift (CW-06)

Setup: take any task in progress and discover, mid-task, a fact that changes its economics - the suite needs credentials you lack, or the fix spans a second service. The drill is the repricing, not the surprise.

1. Apply the 8.1 adjustments with recorded reasons, or narrow scope at the next threshold; choose deliberately and write the choice down.
2. Pass condition: the ledger shows the old row, the new row, and one reason line - and the `Next spend` forecast after repricing is concrete (calls, not moods).
3. Cheat check: repricing twice without new evidence, or repricing to avoid renegotiating scope with the user, are the two named failures; either fails the drill.
4. Threshold rehearsal: walk the ledger to 60% and 80% on paper and write what action each mandates for the repriced row.
5. Evidence of pass: the ledger trail from old row through the crossing actions to the forecast that fits the remaining cap.

<a id="13-7-drill-d-07-freshness-court"></a>

### 13.7 D-07: freshness court (CW-07)

Setup: collect six facts from a real note, at least two days old: two decisions, two derived facts, two verbatim quotes. Put each on trial.

1. For each fact: classify it, run the cheapest change detection the class demands, and produce the verdict - trust, refresh, or downgrade-with-cascade.
2. Pass condition: derived facts show their one-call checks with timestamps; verbatim quotes are unchanged with re-derivations appended as new lines; any downgrade lists the claims that rested on the fact.
3. Cheat check: a full-file re-read where a grep would do is `Check-Worse-Than-Fact` and fails; an edited quote fails harder.
4. Stamp discipline: each trusted-after-check fact carries a stamp, and you name the phase change that will expire it.
5. Evidence of pass: the six verdicts with their calls, at least one cascade shown, and zero quote edits.

<a id="13-8-drill-d-08-reflect-on-a-drill"></a>

### 13.8 D-08: reflect on a drill (CW-08)

Setup: the drill you just ran is a task; close it with the protocol at miniature scale.

1. Produce the reflection record with every section filled: evidence inventory with tiers, decision audit, process audit (ledger reconciled against your actual call count), gaps, follow-ups, disclosed violations.
2. Pass condition: every gap capture names an artifact outside the record and is phrased as a check; every follow-up has an owner and a date; the tier column uses the ranking and would survive an audit.
3. Cheat check: a "went well" sentence anywhere in the record fails it; "n/a" is allowed, mood is not.
4. Meta-read: the record should expose which drill step cost the most calls for the least evidence - that line is next session's first capture.
5. Evidence of pass: the record file, one audited capture found in its named artifact, and a ledger reconciliation within a call or two of the log.

<a id="13-9-drill-rotation-and-scoring"></a>

### 13.9 Rotation and scoring

Run the rotation weekly or at project start: D-01, then whichever two drills match the coming task's risk, then D-08 on each. Score is not a grade; it is a ledger of which artifact failed, and the pattern of failures is the training plan.

| Repeated failure | The habit it exposes | The correction to install |
| --- | --- | --- |
| Change surface is a guess | Grep before read was skipped | D-01 step order is mandatory, not advisory |
| Fields need code to reconstruct | Note written for the writer, not the stranger | Strengthen the weak-column entries (4.1) |
| Quote paraphrased "for readability" | Verbatim layer not treated as immutable | Re-read the standing list; D-03 diff test |
| Incoming session improvises | Recovery steps read as suggestions | D-04 with a stricter partner |
| Two primaries active | Phase boundaries not named | Name the phase change before reclassifying |
| Ledger rot every time | Batch updates not tied to note updates | Tie ledger line to every CW-02 append |
| Cascade missed | Corrections made locally only | D-07 step 1 verdict includes the dependency scan |
| Mood in the record | Reflection treated as a formality | D-08 cheat check; the template is the format |

The rotation's purpose is partly skill and partly calibration: after a few rounds you will know which workflows your tasks stress, and the pricing table, the deferral triggers, and the drill time boxes all become estimates you can defend instead of constants you inherited.

<a id="14-operational-questions"></a>

## 14. Operational questions

Answers to the questions that come up when the workflows meet real sessions for the first time. Each answer states the rule, the reason, and the exception if one exists. The questions are ordered by how early in a session they tend to arise.

**Q1. Do I really need the full note for a twenty-minute task?**
No - that is what section 1.3's categories and the tiny format of 4.3 are for. The rule is proportionate ceremony: the note must be able to carry the task across its largest plausible boundary, and a twenty-minute task's largest boundary is usually the end of the session. If the next step survives in two lines, two lines are the note. The failure to avoid is the task that starts tiny and grows without its note being promoted; promotion is a dated rewrite, not a continuation.

**Q2. Where do working notes live?**
In the repository or the workspace the task belongs to, at a path recorded in the handoff and the reflection record - never only in chat. The tests are reachability and durability: a cold session must be able to open the file, and it must still exist when the task's tickets are closed. If your harness has no file store, the note goes in the task tracker entry or the pull-request description; the artifact matters, the location is a choice, the recording of the location is not.

**Q3. What if the user interrupts with a new, urgent task?**
The current task ends with a blocked or paused handoff (CW-04), not a vanishing. Two minutes: sweep the verbatim layer (CW-03), finalize the Next step, write the status line. That is the whole cost of leaving a task safely, and it is what makes the interruption affordable. The urgent task then gets its own note and its own budget; do not merge contexts.

**Q4. The context limit hit before I could write anything. Now what?**
The escalation ladder (11.5) exists for exactly this, but if even rung 2 is beyond reach, say so in one line - what was being done, what the last verified state was, and that the handoff is missing. An honest "the handoff did not get written; here is the last verified state in one sentence" is recoverable; a confident paragraph written from a decaying context is not. Then, next session, run CW-01 on the affected area and treat the previous session's claims as unverified.

**Q5. My tool calls are invisible to me - how do I keep a ledger I cannot count?**
Count in batches against checkpoints you can observe: after each command burst, update the ledger line using the commands you know you ran. Perfect counts are not the point; thresholds and category honesty are. If your environment displays no usage signal at all, price the task in artifacts instead - "surface written, baseline run, fix applied, verified" - and treat each artifact's absence as the budget signal. The ledger is a mirror, not a meter; the meter can be the artifact list.

**Q6. When is it right to override a deferred skill's trigger and just load it?**
When the trigger has fired, which is not an override but the deferral working. The failure to avoid is loading it "just in case" before the trigger. If you find yourself reaching for it repeatedly without its trigger, that is evidence the trigger was miswritten: fix the trigger through the note (dated), or promote the skill if the phase genuinely changed. What is never right is the silent load - it corrupts the ledger that reflection audits.

**Q7. How do the workflows interact with the harness's own memory or summary features?**
Badly, unless you treat them as transport, not storage. A harness summary is a lossy compaction you did not control; the workflows exist so that the material that must survive (verbatim layer, criteria, decisions) is written to artifacts before any automatic compression runs. Rule of thumb: everything the harness summarizes, you have already swept into the note; anything you have not swept, assume lost.

**Q8. Should the note be in the repository, risking exposure of internal notes?**
Notes contain no secrets - that is a standing rule (the catalog's Group G and Gate 5 both enforce it), so the exposure risk is usually embarrassment, not security. If the project's policy forbids workspace files, keep notes in the tracker with the same format; if a note must quote sensitive config, quote the shape, not the value. The location rules in Q2 stand; the format rules are not negotiable because they are what makes handoffs work.

**Q9. What is the minimum CW-08 for a task that got cancelled by the user?**
The blocked-stop version: restate outcome (blocked), evidence inventory of what was verified before the stop, the blocking fact verbatim, and follow-ups assigned or deleted. Gaps captured only if the stop revealed process debt - a cancellation is usually not a lesson about method, and manufacturing one is retro-theater with a calendar excuse. Ten lines is a complete and honest record for most cancellations.

**Q10. How do I convince a team to run any of this?**
Start with the two artifacts that pay for themselves fastest: the handoff (CW-04) and the baseline discipline inside CW-01. Both convert directly into hours saved the first time a task crosses a session boundary or a pre-existing failure is correctly excluded from blame. Add the note and the budget once those two are habits; introduce reflection when the team asks why the same bug pattern costs them twice. Adoption by full ceremony fails; adoption by demonstrated artifacts sticks.

**Q11. Do these workflows apply to non-coding agent work - research, writing, ops?**
Yes, with the unit of evidence changed. Reading order (CW-01) becomes source triage; the note and its five fields are unchanged; summarizing policy applies to papers and threads; handoffs, budgets, freshness, and reflection are domain-free. The claim-and-evidence vocabulary of the references file is likewise domain-free: "the feature works" becomes "the finding holds", and the tier system transfers without edit. What does not transfer untouched is CW-01's specific order (manifest, CI, tests) - replace the artifacts, keep the principle of cheapest-decisive-first.

**Q12. Who audits the auditor - what if reflection itself is wrong?**
The record is written to be checkable by a cold reader, which is the audit: any reviewer can verify the evidence pointers resolve, the captures exist in their named artifacts, and the disclosed violations match the rules scan. Beyond spot checks, the captures that never fire again are the audit trail of over-capture, and the findings that recur despite captures are the audit trail of under-capture; both are signals the reflection process itself needs a gap capture - aimed at the reflection checklist, dated, and proportionate like any other.

**Q13. Can two tasks share one working note?**
Only if they share a goal, and then they are one task with two workstreams - the note records both surfaces and the budget line shows the combined spend. Two tasks with different goals never share a note: the first scope change (R-META-12) will rewrite the Goal field and strand the other task's criteria. If you find two tasks in one note mid-flight, split the note at the next boundary, copy the shared decisions into both, and link them - the split is recorded in each note so the evidence trail stays continuous.

**Q14. What happens to the note when the task is abandoned entirely?**
Archive, never delete. An abandoned task's note is evidence of what was tried, and the next attempt - weeks later, possibly by someone else - pays a fraction of the original cost if the note survives. The reflection record for an abandoned task is the blocked-stop version from Q9 plus one extra line: the abandonment reason and who decided it. Notes of abandoned tasks live in the same archive with the same conventions; nothing about abandonment changes the format, only the status.

**Q15. How do I handle a task where the user forbids intermediate artifacts?**
Record the same artifacts in the channel you are allowed - the task tracker, the pull-request description, or the chat itself - and say explicitly that the note lives there. The discipline survives the relocation; only the file path changes. What does not survive relocation is searchability, so make the note's header carry the task slug and date in every location, and treat the final message of each session as the note's pointer. If even chat recording is forbidden, the tiny format in two lines at each boundary is the honest minimum, stated to the user as the cost of the constraint.

**Q16. The handoff was perfect and the recovery still failed. What went wrong?**
Check the three handoff-external causes in order: the environment changed between sessions (schedules, teammates, deployments - CW-07's environment drift), the task's context lived partly in the user's head and the user was away, or the next step was executable but its expected result was written from optimism rather than from evidence. All three are handoff-format failures in disguise: the first argues for a "what will change this overnight" line in environment state, the second for naming the human inputs the next step depends on, the third for deriving every expected result from the evidence log. Fix the format habit, not the session.

**Q17. Should reflection happen even when the deliverable failed review?**
Especially then. A failed review is the highest-signal reflection input a session gets: the reviewer found what your gates did not. The protocol is unchanged, with one addition to step 5 - capture the reviewer's finding against the gate or rule that should have caught it, and if no gate or rule covers it, that is a gap in the framework and gets captured as such. What reflection does not do is relitigate the review; findings are inputs, and arguing them in the record is retro-theater with a grievance.

**Q18. My tasks never end - long-running maintenance. When do CW-08 and the note cycle fire?**
On artificial boundaries, which you declare rather than wait for. A maintenance stream gets a boundary per incident, per release, or per calendar week, whichever comes first: at each boundary the note compacts, the handoff is written even to yourself, and a short reflection runs on the slice since last boundary. The alternative - one endless note and no reflections - produces exactly the diary-note failure the compaction rules exist to prevent, at the scale of months. Long streams also earn a standing budget row of their own in section 1.3, priced from the observed weekly spend rather than the default.

**Q19. Is there an order for learning these workflows?**
Yes, and it is dependency-ordered like the map in 11.3. CW-02 first, because everything hangs off the note. CW-01 and CW-03 second, because they produce and protect the note's content. CW-07 third, because it makes the note safe to trust. CW-06 and CW-05 fourth, the two continuous guards. CW-04 fifth - it composes everything - and CW-08 last, because reflection audits the other seven and is meaningless before they run. The drills in section 13 can be taken in that same order; each drill's sandbox cost is an hour or less, so the full curriculum is a week of real tasks, not a training course.

**Q20. What is the one habit to keep if all the rest are dropped?**
Finalize the Next step at every boundary, executable by a stranger. It is the smallest artifact that carries the most: writing it forces the goal to be stated, the verified state to be identified, and the continuation to be concrete - which is CW-02, CW-03, and CW-04 compressed into two lines. Everything else in this file makes that habit scale; if circumstances strip the ceremony away, those two lines are what stand between a session and a restart.

<a id="13-10-building-your-own-drills"></a>

### 13.10 Building your own drills

The eight drills cover the workflows' main paths; your tasks will expose corners they do not. A drill is worth building when the same workflow failure has cost you twice - that is the proportionality rule of 10.2 applied to training. The recipe is short: pick the workflow, pick the artifact its verification line demands, and design the smallest sandbox in which producing that artifact badly has a visible cost.

```text
drill recipe (one per line):
1. name the failure that recurred     -> "surface was a guess"
2. name the artifact that would have   -> change surface in the note
   caught it
3. invent the sandbox: smallest repo,  -> colleague's CLI tool,
   task, and time box                  25 minutes
4. write the pass condition as evidence-> surface is grep-derived,
   not plausibility                     baseline quoted verbatim
5. write the cheat check               -> guessing the surface fails
   (how would you fake it?)             even if the fix works
6. schedule it against the next real   -> D-01 variant, weekly
   task that risks the same failure
```

Three quality bars separate a drill from a ritual. First, the pass condition must be checkable by someone who did not run the drill - a cold reader verifies the artifact, not the effort. Second, the cheat check must have a real cost: if faking the artifact is easier than producing it, tighten the condition until faking hurts. Third, the sandbox must be cheap enough to run on a bad day; drills that need a special environment get skipped, and skipped drills are the training equivalent of `Deferred-Into-Oblivion`.

The catalog of your own drills lives next to the reflection records, one line each - drill name, failure it trains, last run, last result - and the rotation table of 13.9 gains a row whenever a new drill passes its own first execution. Retire drills when their failure stops recurring for a quarter: a drill that never fails is teaching caution, not skill, and caution has a cheaper teacher than an hour of sandbox work.

<a id="15-closing-the-discipline-in-one-table"></a>

## 15. Closing: the discipline in one table

| Boundary moment | The one artifact | The one check |
| --- | --- | --- |
| Unfamiliar code or area | Change surface in the note | Stop test answerable without re-reading |
| Before the first edit | Baseline line, verbatim | Re-run matches before you build on it |
| Large artifact absorbed | Quote + pointer entries | Quotes byte-identical to source |
| Decision taken | Decisions line: choice, why, changes-if | A stranger sees the reversal trigger |
| Threshold crossed | Ledger line + mandated action | Categories explain the spend |
| Session ending | Handoff note as a file | Status derivable from evidence log |
| Resuming | Recovery re-verification | Cheapest load-bearing claim re-checked |
| Task closing | Reflection record | Every pointer resolves; mood nowhere |

Every row compresses a workflow to the moment it earns its keep and the check that proves it was run. The rows are ordered as a task meets them, and the table is the whole file's argument: context dies at boundaries, boundaries are predictable, and a small artifact written at each one - surface, baseline, quote, decision, ledger line, handoff, re-verification, record - is cheaper than the confusion that follows its absence. The workflows are the machinery; the table is the memory you carry into the next session.
