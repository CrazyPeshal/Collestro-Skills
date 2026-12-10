# Delegation and parallelism workflows

This file turns the lead's half of the meta-skill into eight runnable workflows: how one agent decomposes work, hands units to other agents or sessions, keeps the units from colliding, reviews what comes back, and integrates it into a coherent whole. The entry file ([collestro-skills.md](../../collestro-skills/SKILL.md)) says that a lead plans and delegates; this file says what to do, in what order, with what verification, and where each workflow usually fails.

Delegation is not a speed hack. It is a structure for buying attention: the lead spends its context on the map - goals, contracts, interfaces, risk - and subagents spend theirs on the territory of a single unit. Done well, eight units progress at once and each is reviewed with evidence. Done badly, it produces eight half-compatible changes, a merge that takes longer than the work, and a lead whose context is full of stale intermediate detail. The difference is method, and the method is in this file.

The companion files own the rest of the picture. The task-level failure modes a delegated unit can produce live in the [anti-pattern gallery](../references/anti-pattern-gallery.md); the evidence vocabulary a lead demands from a subagent lives in [evidence-and-verification-methods.md](../references/evidence-and-verification-methods.md); the handoff and context mechanics live in the [context workflows](context-and-session-management.md); and the source note on [obra/superpowers](../sources/superpowers.md) records the parallel-dispatch pattern this file adapts. Nothing here restates those files; every cross-reference is a relative link.

<a id="table-of-contents"></a>

## Table of contents

- [1. Scope, vocabulary, and the lead's job](#1-scope-vocabulary-and-the-leads-job)
- [2. Workflow inventory](#2-workflow-inventory)
- [3. Workflow DP-01: The parallelize-or-serialize decision](#3-workflow-dp-01-the-parallelize-or-serialize-decision)
- [4. Workflow DP-02: Writing the task brief](#4-workflow-dp-02-writing-the-task-brief)
- [5. Workflow DP-03: Spec-by-contract for subtasks](#5-workflow-dp-03-spec-by-contract-for-subtasks)
- [6. Workflow DP-04: Integration checkpoints and the shared-file policy](#6-workflow-dp-04-integration-checkpoints-and-the-shared-file-policy)
- [7. Workflow DP-05: Trust-but-verify review of delegated output](#7-workflow-dp-05-trust-but-verify-review-of-delegated-output)
- [8. Workflow DP-06: Failure handling: retry, rollback, escalation](#8-workflow-dp-06-failure-handling-retry-rollback-escalation)
- [9. Workflow DP-07: Context passing: briefs versus reference files](#9-workflow-dp-07-context-passing-briefs-versus-reference-files)
- [10. Workflow DP-08: Session-based long tasks: checkpoint and restore](#10-workflow-dp-08-session-based-long-tasks-checkpoint-and-restore)
- [11. Cross-workflow quick reference](#11-cross-workflow-quick-reference)
- [12. Delegation-specific anti-patterns](#12-delegation-specific-anti-patterns)
- [13. Closing: the delegation ledger](#13-closing-the-delegation-ledger)
- [14. One-page cards](#14-one-page-cards)

<a id="1-scope-vocabulary-and-the-leads-job"></a>

## 1. Scope, vocabulary, and the lead's job

### 1.1 What this file covers

The eight workflows cover one delegation lifecycle, end to end: deciding whether work can run in parallel at all (DP-01), writing the brief that starts it (DP-02), fixing the contract the unit must satisfy (DP-03), scheduling integration so units do not collide (DP-04), reviewing returned work with evidence (DP-05), handling failure without thrash (DP-06), passing context without overflowing it (DP-07), and keeping a long task alive across session boundaries (DP-08).

Not covered here, on purpose: how a single subagent should run its own task (that is the entry file's loop plus the domain skills), the gates themselves (see [quality-gates.md](../quality-gates.md)), the rule-level audit language (see the [non-negotiables catalog](../rules/agent-non-negotiables-catalog.md)), and routing of which skill to activate (see [routing.md](../routing.md)). Those files decide what must be true of the work; this file decides how a lead splits the work, hands it out, and takes it back.

### 1.2 Vocabulary

| Term | Definition in this file |
| --- | --- |
| Lead | The agent that decomposes the task, writes briefs, reviews, and integrates. |
| Unit | One independently startable, verifiable piece of work with a named output. |
| Subagent | The agent (fresh session or worker) that executes exactly one unit. |
| Brief | The document DP-02 produces: everything the subagent needs, nothing more. |
| Contract | The DP-03 spec: interface, invariants, forbidden actions, acceptance evidence. |
| Integration point | A scheduled moment when finished units meet the lead's tree (DP-04). |
| Evidence | An artifact - command output, diff, quoted finding - behind a claim (DP-05). |
| Ledger | The lead's running table of units, states, and verdicts (section 13). |
| Parallel degree | The number of units the lead keeps in flight at once. |

### 1.3 The lead's five non-negotiables

Every workflow below assumes the same five commitments. They are the delegation-side reading of the [non-negotiables catalog](../rules/agent-non-negotiables-catalog.md#1-how-to-use-this-catalog); the catalog remains the audit authority.

1. **Decompose against a map, not a guess.** The lead reads enough of the repository to name real files and real interfaces before writing any brief. A brief written from priors produces the generic-output failure ([AP-14](../references/anti-pattern-gallery.md#ap-14-generic-output)) in the subagent.
2. **One unit, one owner, one contract.** Every unit in flight has a brief, a contract, and exactly one responsible agent. "Two agents sharing one open work item" is not a unit; it is a future conflict (DP-04).
3. **Trust is a protocol, not a feeling.** Returned work is accepted on evidence, never on a fluent summary. The review protocol is DP-05, and its evidence vocabulary is the [honest reporting format](../references/evidence-and-verification-methods.md#4-the-honest-reporting-format).
4. **The lead's context stays lean.** Subagent transcripts, large diffs, and dead threads are summarized to the ledger, not hoarded. The context mechanics are DP-07 and the [context workflows](context-and-session-management.md#11-cross-workflow-quick-reference).
5. **Failure is scheduled, not improvised.** Retry, rollback, and escalation rules exist before the first unit ships (DP-06), so a failing unit costs minutes, not sessions.

<a id="2-workflow-inventory"></a>

## 2. Workflow inventory

| ID | Workflow | Trigger | Primary output | Usual failure if skipped |
| --- | --- | --- | --- | --- |
| DP-01 | Parallelize-or-serialize decision | A task arrives at the lead | A decomposition with a parallel degree | Collisions and integration drag |
| DP-02 | Task brief | A unit is assigned | The brief document | Generic output; missing context |
| DP-03 | Spec-by-contract | A unit touches shared interfaces | The contract block | Integration surprises; rework |
| DP-04 | Integration checkpoints | Two or more units in flight | A checkpoint schedule and file policy | Merge conflicts; broken builds |
| DP-05 | Trust-but-verify review | A unit returns | Accept, return, or reject with evidence | False verification; hidden defects |
| DP-06 | Failure handling | A unit fails or stalls | Retry, rollback, or escalation record | Thrash; silent divergence |
| DP-07 | Context passing | A brief needs project context | Brief vs reference-file decision | Overloaded windows; lost units |
| DP-08 | Checkpoint and restore | A task outlives one session | Checkpoint artifacts | Restarting from zero |

The workflows are ordered by the life of a delegation, not by importance. A lead running its first parallel task uses all eight; a lead delegating one small unit uses DP-01, DP-02, DP-05, and the ledger. Skipping DP-03 on interface-touching work and skipping DP-04 on multi-unit work are the two most expensive omissions the inventory tracks.

<a id="3-workflow-dp-01-the-parallelize-or-serialize-decision"></a>

## 3. Workflow DP-01: The parallelize-or-serialize decision

### 3.1 What this workflow is for

Every delegation starts here, and the decision is reversible in only one direction: work that ran in parallel and collided costs a merge; work that ran serialized and could have been parallel costs only time. This workflow decides, for a given task, whether it splits into independent units, how many can safely run at once, and which parts must stay on the lead's desk.

The independence test is the whole workflow. Two units are independent when a change to one cannot force a change to the other - different files, or a frozen interface between them. Everything else in this file (contracts, checkpoints, file policy) exists to widen the set of units that pass that test, not to excuse skipping it.

### 3.2 Inputs and preconditions

- The task in the user's words, plus the definition block from [Gate 1](../quality-gates.md#gate-1-definition) if it exists.
- A map of the affected surfaces: files, modules, and interfaces the task plausibly touches (see the [reading-order workflow](context-and-session-management.md#3-workflow-cw-01-reading-order-for-an-unfamiliar-repository)).
- The lead's available attention: how many units can be briefed, tracked, and reviewed in parallel without the lead's own context degrading (DP-07 has the budget rule).
- Known constraints: deadlines, frozen interfaces, existing branches, and the project's conventions.

### 3.3 The independence decision tree

```text
START: task T at the lead
 |
 +-- Q1. Can T be stated as units with separate file sets?
 |      |
 |      +-- NO --> SERIALIZE. One session executes T in dependency
 |      |           order (use DP-07 to keep context lean; DP-08 if
 |      |           T will outlive the session).
 |      |
 |      +-- YES --> for each candidate unit U, ask Q2..Q4.
 |
 +-- Q2. Do two units share an interface (one defines, others use)?
 |      |
 |      +-- YES --> CONTRACT FIRST. Write the interface contract
 |      |           (DP-03), freeze it, then run the units in
 |      |           parallel against the frozen contract.
 |      |
 |      +-- NO --> continue to Q3.
 |
 +-- Q3. Do two units edit the same file?
 |      |
 |      +-- YES --> PARTITION or SEQUENCE. Partition the file by
 |      |           section with explicit boundaries (DP-04's file
 |      |           policy), or sequence the units across an
 |      |           integration checkpoint.
 |      |
 |      +-- NO --> continue to Q4.
 |
 +-- Q4. Is a unit smaller than coordination? (brief + review +
 |      integrate costs more than doing it inline)
 |      |
 |      +-- YES --> INLINE. The lead does it directly; do not
 |      |           delegate what takes one edit and one test.
 |      |
 |      +-- NO --> PARALLEL. Assign a subagent, write the brief
 |                  (DP-02), and add the unit to the ledger.
 |
FINISH: set parallel degree = number of PARALLEL units the lead can
        brief, track, and review without degrading its own context.
```

### 3.4 The steps

1. **Map the task onto candidate units.** From the surface map, write one line per unit: what it changes, which files it owns, and what proves it done. A unit that cannot name its proof-of-done is not a unit yet - it is a wish, and it goes back through the definition gate.
   - Verify: every unit names files it owns and files it must not touch; the union of the owned sets is exactly the task's affected surface, with no gaps and no overlaps.

2. **Run the independence test per pair.** Walk each pair of units through Q2 and Q3 of the tree. Pairs that share an interface get a contract before any brief is written; pairs that share a file get a partition line or a sequence slot.
   - Verify: the ledger records, for each pair, one of: independent, contract-frozen, partitioned, or sequenced. No pair is left undecided.

3. **Size-check each unit against coordination cost.** Estimate the brief, the review, and the integration for each unit against doing it inline. One-edit units stay with the lead; the parallel set is the rest.
   - Verify: every unit marked PARALLEL has an estimated review cost the lead can actually pay within the session; units whose review would exceed the lead's remaining budget are sequenced, not parallelized.

4. **Set the parallel degree deliberately.** Degree is not "how many workers exist"; it is how many units the lead can track while keeping its own context lean (DP-07). Two to four in-flight units is the honest range for most sessions; more is a commitment to a tighter review cadence per unit.
   - Verify: the ledger's in-flight count matches the stated degree, and the lead has reserved review time per unit before dispatching any of them.

5. **Decide the dependency order for the non-parallel parts.** Some units are prerequisites (a schema, a client library). Order them first, mark them as blocking, and note which downstream units wait on which upstream outputs.
   - Verify: the ledger's dependency column has no cycles, and every downstream unit's brief can name the artifact it waits for.

6. **Write the integration plan sketch.** For the parallel set, one line per unit: where it lands (branch, worktree, or directory), which checkpoint it joins (DP-04), and what the lead will run at that checkpoint.
   - Verify: no two units land on the same files without a partition or sequence decision recorded in step 2.

7. **Record the decision.** The ledger's first block states: the decomposition, the parallel degree, the serialize decisions and why, and the integration plan sketch. This is the artifact the rest of the workflows edit.
   - Verify: a fresh reader could reconstruct the lead's decomposition from the ledger alone - which is also the first checkpoint of DP-08.

### 3.5 Failure points and repairs

| Failure | Signal | Repair |
| --- | --- | --- |
| Units share hidden state (a config, a fixture, a helper) | Two briefs name the same shared file in their "must not touch" lists | Promote the shared piece to a contract (DP-03) or sequence the pair |
| Parallel degree exceeds the lead's attention | Reviews queue; the lead skims evidence (DP-05 degraded) | Drop the degree; park units in the ledger as READY, not IN-FLIGHT |
| Decomposition invented to justify parallelism | Units that each look thin and need the others to work | Recombine; serialize; parallelism is a tool, not a goal |
| The map was assumed, not read | Briefs cite files that do not exist or misnamed symbols | Stop dispatch; redo the reading order workflow; rewrite briefs |
| A blocking prerequisite slipped its slot | Downstream units idle; lead dispatches them anyway against guesses | Sequence strictly; use the wait slot to brief and to review |

### 3.6 Exit criteria and artifacts

DP-01 is done when the ledger holds the decomposition: units with owned files, pair decisions, the parallel degree, and the integration sketch. Nothing has been dispatched yet; a lead that dispatches during DP-01 is skipping its own steps. The artifacts are the ledger block and, where contracts were needed, the frozen interface specs from DP-03 that the briefs will cite.

### 3.7 Related

[DP-02](#4-workflow-dp-02-writing-the-task-brief) consumes this workflow's output; [DP-04](#6-workflow-dp-04-integration-checkpoints-and-the-shared-file-policy) executes the integration sketch. The [smallest-sufficient-change rules](../rules/agent-non-negotiables-catalog.md#5-group-c-smallest-sufficient-change) govern unit size; the [superpowers source note](../sources/superpowers.md) records the upstream pattern of dispatching parallel agents with per-task review.
<a id="4-workflow-dp-02-writing-the-task-brief"></a>

## 4. Workflow DP-02: Writing the task brief

### 4.1 What this workflow is for

The brief is the subagent's entire world. Whatever the brief contains, the subagent has; whatever it omits, the subagent invents, and invention without grounding is where delegated work goes wrong ([AP-02](../references/anti-pattern-gallery.md#ap-02-summary-hallucination) in miniature, one unit at a time). This workflow turns a ledger entry from DP-01 into a document a fresh agent can execute from a cold start without asking the lead a single question - and, just as important, without writing a single thing the lead did not ask for.

The brief is a design document, not a message. It has a fixed skeleton (context, goal, proof of done, ownership, contract, style, verification, return format, stop rules, budgets) because a fixed shape lets the lead notice quickly which section is thin, and lets two briefs be diffed against each other to catch copy-paste contamination before it becomes a merge conflict. Free-form briefs hide their own gaps; skeleton briefs expose them.

The economics are asymmetric. An under-briefed unit costs a round trip: the subagent stalls, reports confusion, and the lead pays the dispatch plus the idle time. An over-briefed unit costs lead context: every unnecessary paragraph competes with the ledger, the review queue, and the next brief for the resource that is actually scarce. DP-07 owns the budget arithmetic across the whole session; this workflow owns the per-brief decision of what earns a line.

One discipline separates a brief from a wish: everything in it is checkable. Paths resolve, commands run, and the return format has a shape the lead can grade mechanically. A brief the lead cannot grade is a brief the lead will end up reviewing by vibes, which is exactly how [false verification](../references/anti-pattern-gallery.md#ap-03-verification-claimed-without-running) enters a delegation pipeline.

### 4.2 Inputs and preconditions

- The unit's ledger entry from DP-01: owned files, forbidden files, pair decisions, integration slot.
- The frozen contract from DP-03, if the unit touches a shared interface. Briefs are written against contracts, never against hopes of what the other unit will build.
- Verification commands the lead has actually run on the pre-unit tree, with the baseline output captured.
- Style and convention pointers that resolve: a file and a section, not a memory of how the repo usually does things.
- The return format, decided before dispatch, so the subagent knows the shape of the final report the lead will grade.
- The escalation policy from DP-06: which observations obligate the subagent to stop and report rather than push through.
- The base commit or branch the unit starts from, stated explicitly, because "current" rots between the lead's read and the subagent's start.

A brief written before these inputs exist is a draft of guesses. The most common brief defect - citing files or symbols that do not exist - is a precondition failure, not a writing failure, and it is repaired by redoing the map block from the tree, not by editing prose.

### 4.3 The brief content decision tree

Every candidate piece of context faces one question: does the subagent need it inline to produce or verify the contract output? The tree sorts everything the lead knows into three bins, and the bins have different costs.

```text
START: unit U is PARALLEL per DP-01; brief B in draft
 |
 +-- Q1. Would a fresh agent, holding only B, know where to start?
 |      |
 |      +-- NO  --> add the map block: the area of the repository,
 |      |           the entry points, the current state of each owned
 |      |           file, and the base commit.
 |      +-- YES --> continue.
 |
 +-- Q2. Is the candidate context needed to produce or verify output?
 |      |
 |      +-- NEEDED   --> INLINE it: verbatim commands, signatures,
 |      |              schema, exact paths, expected outputs.
 |      +-- USEFUL   --> REFERENCE it: a path plus one line on why it
 |      |              matters; the subagent reads it on demand.
 |      +-- NEITHER  --> OMIT it. Every line in B competes for the
 |                     subagent's attention; omit without regret.
 |
 +-- Q3. Does B say what U must NOT do?
 |      |
 |      +-- NO  --> add forbidden files (everything another in-flight
 |      |          unit owns, plus protected files), forbidden edit
 |      |          classes (no refactors beyond the task), and stop
 |      |          rules (when to halt and report instead of guess).
 |      +-- YES --> continue.
 |
 +-- Q4. Can the lead grade the return using only B and the return
 |       message, without asking U follow-up questions?
 |      |
 |      +-- NO  --> tighten the verification commands and the return
 |      |          format until the answer is YES (steps 5 and 6).
 |      +-- YES --> B is ready for the adversarial pass (step 9).
 |
FINISH: Q1 through Q4 pass; freeze and stamp B; queue for dispatch.
```

The tree also draws the boundary with DP-07: the REFERENCE branch is where bulk context goes when it is useful but not needed at the first line of work. A brief that needs more than a handful of REFERENCE entries is either a unit that is too big or a lead outsourcing its own reading; both are DP-01 problems wearing a DP-02 costume.

Q4 is the question leads skip most often, and skipping it is expensive twice: once when the return arrives ungradeable, and again when the lead asks the subagent a question the brief should have answered. If grading requires a conversation, the conversation belongs in the brief.

### 4.4 The brief skeleton

The sections are fixed; the content is per-unit. Order matters because the subagent reads top to bottom: orientation before obligation, constraints before budgets.

```text
BRIEF UNIT-03   base: commit 4f19e2a   date: 2025-04-11   lead: lead-session
 1. CONTEXT      map block: area, entry points, state of owned files
 2. GOAL         one paragraph: what exists when UNIT-03 is done
 3. PROOF        the command or check whose output demonstrates the goal
 4. OWNERSHIP    files UNIT-03 owns (exhaustive); files it must not touch
 5. CONTRACT     the frozen DP-03 block, inline if short, cited if long
 6. STYLE        pointers to conventions; at most three rules inline
 7. VERIFY       commands UNIT-03 runs before returning, with baselines
 8. RETURN       the exact shape of the final report
 9. STOP RULES   observable triggers that obligate a halt and a report
10. BUDGETS      reading budget, expected diff ceiling, iteration budget,
                 the DP-04 checkpoint slot UNIT-03 delivers into
```

Sections 1 through 5 describe the world the subagent works in; 6 through 10 describe how to work in it without colliding with anyone. A brief missing section 9 produces the subagent that guesses through ambiguity; a brief missing section 8 produces a narrative essay where evidence was expected.

### 4.5 The steps

1. **Write the map block from the tree, not from memory.** Name the area of the repository, the entry points the unit touches, and the current state of each owned file, all at the stated base commit.
   - Verify: every path and symbol named in the block exists on the lead's checkout at that commit; run the searches rather than trusting recall.

2. **State the goal as an end state and the proof of done as a command.** The goal paragraph describes what exists when the unit is finished; the proof is the command or check whose output demonstrates it, per [R-META-08](../rules/agent-non-negotiables-catalog.md#r-meta-08).
   - Verify: the goal contains no implementation steps (implementation hints go in a separate optional section); the proof is runnable by the lead without reading the diff.

3. **List ownership exhaustively.** The owned set is the complete list of files the unit may create or edit; the forbidden list names every file another in-flight unit owns, plus protected files such as lockfiles, generated code, and shared configuration.
   - Verify: the owned set equals the DP-01 ledger entry exactly, and the forbidden list covers the union of every other unit's owned set plus the protected list.

4. **Merge the DP-03 contract into section 5.** If the contract is short - one signature, one schema, one format - inline it; if it is long, cite its file and the exact heading. The subagent treats the contract as immutable for the life of the unit.
   - Verify: the contract reference resolves, and the brief's goal cannot be satisfied while violating the contract; if it can, the brief and the contract disagree, and that is resolved before dispatch, not after.

5. **Write the verification commands with baselines.** List every command the subagent must run before returning, and what each must show. The lead ran these commands before dispatch, so the expected baseline output lives in the brief, not in folklore.
   - Verify: each command appears verbatim, runs from the stated working directory, and its baseline output is quoted or summarized in the brief.

6. **Specify the return format.** The return message must contain: files changed with a one-line purpose for each; evidence per claim in the [honest reporting format](../references/evidence-and-verification-methods.md#4-the-honest-reporting-format) - command plus output, or diff plus location; deviations from the brief, each with a reason; open questions the lead must answer.
   - Verify: the format has a fixed, checkable shape; the lead can grade a return against it in one pass, and DP-05's verdict rules consume it without translation.

7. **Add stop rules that are observable.** Each trigger must be something the subagent can see without guessing intent: the same command failing twice, a named prerequisite missing, two readings of the brief that would produce different diffs, an edit that would touch a forbidden file.
   - Verify: every trigger is phrased as an observable condition, every trigger names the channel to report on, and at least one trigger covers ambiguity and not only breakage.

8. **Set budgets and the checkpoint slot.** Reading budget (how much the subagent may open), expected diff ceiling (an upper bound whose breach is itself a stop trigger), iteration budget, and which DP-04 checkpoint the unit delivers into.
   - Verify: the numbers are consistent with DP-04's schedule and with the lead's remaining review capacity, and the diff ceiling appears in section 9 as a trigger.

9. **Run the adversarial pass, then freeze.** Read B as a stranger with no session history, no memory of the lead's conversations, and no tolerance for implication. Every question the stranger asks is a missing line; every answer that depends on "the lead obviously meant" is a defect.
   - Verify: one full read produces zero questions the brief cannot answer from its own text; stamp the brief with unit id, base commit, and freeze time. Amendments after freeze are recorded revisions, never verbal dispatches.

10. **Queue the brief against the integration schedule.** A finished brief waits for its DP-04 slot; dispatching early against a slot that has not opened is how two units end up editing the same file "temporarily".
   - Verify: the ledger shows the unit as DISPATCHABLE with a named checkpoint slot, and dispatch happens when that slot opens, not before.

### 4.6 A contrast example

The same unit, briefed two ways. The unit: add a rate-limit middleware to an API service while another unit reworks the response envelope.

```text
UNDER-BRIEFED (what the lead typed from memory)
  "Add rate limiting to the API. Keep it clean, follow our patterns.
   Watch out for the response changes another agent is making."

  Failure surface:
  - "our patterns" is not a pointer; the subagent copies patterns from
    whichever file it opens first
  - "watch out" is not a boundary; the subagent edits the shared
    response helper and collides with the envelope unit
  - no proof of done, so the subagent decides for itself when it is done
  - no return format, so the report is a story instead of evidence

BRIEFED PER THIS WORKFLOW (excerpt)
  CONTEXT  service/api/middleware/ holds the existing middleware chain
  GOAL     requests beyond 120/min on /v1/* receive HTTP 429 with the
           standard error body; limits are configurable per route
  PROOF    go test ./service/api/... -run RateLimit; new test file
           middleware/ratelimit_test.go covers limit, reset, and bypass
  OWNED    service/api/middleware/ratelimit.go plus its test file
  FORBID   service/api/response/envelope.go (owned by UNIT-02);
           go.mod (protected); middleware/auth.go (read only)
  VERIFY   go build ./... ; go test ./service/api/... ; go vet ./...
  RETURN   files changed; evidence lines per claim; deviations; questions
  STOP     if envelope.go's signature mismatches the DP-03 contract
           block, halt and report; do not adapt it locally
```

The under-briefed version is shorter, which is its appeal and its cost: it moves every decision the lead should have made into the subagent's session, where the subagent makes them without the lead's map. The briefed version is longer exactly where grading happens - ownership, proof, return - and silent elsewhere.

### 4.7 Failure points and repairs

| Failure | Signal | Repair |
| --- | --- | --- |
| Map block written from memory | Subagent reports missing files or symbols | Regenerate the block from the tree at the base commit; re-verify every path before re-dispatch |
| Goal paragraph smuggles in the how | Subagent executes the sketch shallowly and stops | Rewrite the goal as end state plus proof; move steps into an optional hints section |
| Forbidden list missing or stale | A unit edits a file another unit owns | Triage per DP-04 immediately; fix the list; re-dispatch only after the collision is resolved |
| Style by vibes, not pointers | Subagent invents conventions that fail review | Replace with resolving pointers; keep at most three load-bearing rules inline |
| Untested verification commands | Subagent stalls on a command that never worked on the base commit | Lead runs the battery first; fix or remove each command; re-dispatch with captured baselines |
| No return format | The return is a narrative essay with no evidence | Return the work citing section 8 of the brief; log the round trip in the ledger |
| Briefs copy-pasted across units | A brief mentions another unit's files or goals | Write each brief from its own ledger entry; diff briefs pairwise to catch contamination |
| Budgets absent | Subagent wanders the repository or gold-plates | Add budgets; if already dispatched, park the unit at the next checkpoint and re-dispatch with limits |
| Adversarial pass skipped | Ambiguity surfaces mid-flight as a question storm | Pause the unit, amend the brief, record the miss class in the ledger so the next brief checks for it |
| Base commit omitted | Subagent builds on drift the lead cannot reproduce | Rebase the unit onto the stated commit; add the commit line; note the lost time in the ledger |
| Proof of done is an adjective | Return claims "clean" and "solid" with no command | Reject at review per DP-05; rewrite section 3 as a runnable check |
| Stop rules absent | Subagent guesses through a broken prerequisite and compounds the damage | Add observable triggers; roll back the guessed work per DP-06 before re-dispatch |

### 4.8 Exit criteria and artifacts

DP-02 is done per unit when the brief passes all four questions of the tree, the adversarial pass produces zero questions, and the ledger shows the unit as DISPATCHABLE with a named checkpoint slot. Dispatching early - before the slot opens or before the pass - is the failure this workflow exists to prevent, because a brief is cheap to fix now and expensive to fix through a returning subagent.

The artifacts are the stamped brief; the captured baselines for the verification commands; and the return format that DP-05 will grade against. The brief is also DP-06's first suspect when a unit fails: in most stalls the brief was the bug, and the repair is a recorded revision rather than a harder push on the same text.

### 4.9 Related

[DP-03](#5-workflow-dp-03-spec-by-contract-for-subtasks) supplies section 5 of the skeleton; [DP-07](#9-workflow-dp-07-context-passing-briefs-versus-reference-files) governs the INLINE, REFERENCE, and OMIT economics and the lead's own budget; [DP-05](#7-workflow-dp-05-trust-but-verify-review-of-delegated-output) consumes section 8 as its grading rubric; [DP-06](#8-workflow-dp-06-failure-handling-retry-rollback-escalation) consumes section 9 as its tripwire. The [honest reporting format](../references/evidence-and-verification-methods.md#4-the-honest-reporting-format) remains the authority on what an evidence line looks like; this file only demands one.
<a id="5-workflow-dp-03-spec-by-contract-for-subtasks"></a>

## 5. Workflow DP-03: Spec-by-contract for subtasks

### 5.1 What this workflow is for

Two units can run in parallel against the same interface only if the interface is written down, frozen, and treated as immutable while they run. That written, frozen thing is the contract, and this workflow produces it. Spec-by-contract means the units agree on behavior through a document both sides cite, not through assumptions one side makes about the other's intentions; the assumptions are where parallel work quietly rots.

The contract is what makes DP-01's Q2 branch honest. Without it, "they share an interface, they will be fine" is a hope, and hopes do not survive contact with two agents working from different priors. With it, the pair decision in the ledger becomes contract-frozen, which is a checkable state: the document exists, it has a version, and every affected brief cites it.

The contract governs the shared surface and nothing else. Signatures, schemas, formats, error behavior, ordering rules, invariants - yes. Internal structure, private helpers, file layout inside a unit's owned set - no. A contract that reaches inside a unit's implementation is not a contract; it is a second lead, and it converts the subagent back into a typist ([AP-10](../references/anti-pattern-gallery.md#ap-10-over-engineering) in the lead's clothing).

Contracts have a lifecycle, not just a content. They are drafted before the briefs that cite them, frozen with a version stamp at dispatch, held immutable during flight, and changed only through the change-control step at the end of this workflow. Most contract failures in delegation are lifecycle failures - drafted late, silently extended, or informally amended in a chat message - rather than content failures.

### 5.2 Inputs and preconditions

- The pair decisions from DP-01: which units share which surfaces, and what each side expects from the other.
- Both sides' needs, gathered from the map blocks: the caller's usage sketch and the implementer's ownership sketch.
- Real usage examples from the existing tree, where the surface replaces or extends something that already exists.
- The project's error-handling and naming conventions, by pointer, so the contract inherits them instead of inventing its own.
- A location for the contract document that all affected briefs can cite (a file in the tree, a section of the working note, or an inline block repeated verbatim in each brief).
- The change-control rule, decided before freeze: who may propose a change, how the proposal is recorded, and which units must re-brief when a change lands.

A contract drafted after the briefs are sent is a post-hoc description of whatever the first unit happened to build, and the second unit inherits those accidents. The workflow order is deliberate: contract, then freeze, then briefs, then dispatch.

### 5.3 The contract depth decision tree

Not every shared surface needs the same weight of contract. The tree decides how much paper a given surface earns, and where the edges of behavior belong.

```text
START: DP-01 marked a pair (or set) as CONTRACT FIRST; surface S identified
 |
 +-- Q1. What is S, concretely?
 |      |
 |      +-- one function or method signature, called from one place
 |      |        --> NARROW contract: signature, semantics paragraph,
 |      |            one worked example, one error line.
 |      +-- a schema, wire format, CLI surface, or anything with more
 |      |  than one consumer
 |      |        --> FULL contract: anatomy block (section 5.4) with
 |      |            version stamp and acceptance evidence.
 |      +-- a whole module or directory boundary
 |      |        --> reconsider the decomposition (DP-01); module-wide
 |      |            contracts usually mean the units are not really
 |      |            independent.
 |
 +-- Q2. Does S have behavioral edges - ordering, idempotency, rate
 |       limits, retry semantics, partial-failure behavior?
 |      |
 |      +-- YES --> each edge becomes an explicit clause. "It will
 |      |           probably be fine" is not a clause; unstated edges
 |      |           are the classic source of integration surprises.
 |      +-- NO  --> continue.
 |
 +-- Q3. Can each clause be settled by a command or a check?
 |      |
 |      +-- YES --> attach the acceptance evidence to the clause
 |      |           (command plus expected output, or test name plus
 |      |           assertion).
 |      +-- NO  --> rewrite the clause until it is checkable, or move
 |                  it to the invariants section with a named test
 |                  that pins it.
 |
FINISH: freeze with a version stamp; cite in every affected brief;
        record the contract pointer in the ledger.
```

The depth question trades paper against integration risk. A narrow contract on a one-caller function costs ten lines and prevents one class of surprise; a full contract on a wire format costs a page and prevents the class of surprise that costs a merge war. The error to avoid in both directions is the same: writing the contract's length first and the content second.

### 5.4 The contract block anatomy

A full contract has fixed fields, in a fixed order, so that two readers - the caller's brief and the implementer's brief - mean the same thing by the same line.

```text
CONTRACT: response-envelope-v2        version: 2 (frozen 2025-04-11)
 1. SURFACE     what this governs: JSON body of every /v1/* response
 2. SIGNATURE   the exact shape: field names, types, nesting, encoding
 3. SEMANTICS   what each field means, in the caller's terms
 4. INVARIANTS  what is true for every response, always (ordering,
                casing, null policy, character encoding)
 5. ERRORS      the error body for each failure class, with status codes
 6. EDGES       behavioral edges: retry safety, size limits, truncation
 7. FORBIDDEN   what neither side may do: new fields without a version
                bump, renamed fields, silent empty-vs-null switches
 8. ACCEPTANCE  per clause: the command or test that settles it
 9. EXAMPLES    one worked example per side: a caller's expected parse,
                an implementer's sample output
10. CHANGE     how the contract changes: proposal, version bump, which
               units re-brief, who re-runs the cross-unit battery
```

Fields 1 through 6 describe behavior; 7 through 10 describe discipline. The two fields most often skimped are 5 and 10, and they fail symmetrically: without error bodies, every unit invents its own failure shape and the integrator reconciles them by hand; without change control, the first mid-flight "small addition" desynchronizes every brief that cites the frozen version.

### 5.5 The steps

1. **Inventory the shared surface from both sides.** List every name, type, file, and format the pair decision says the units share, gathered from the two map blocks and the existing tree, not from either unit's plans.
   - Verify: the inventory names each item's current location in the tree (or states that it is new), and both sides' briefs-to-be can point at the same list.

2. **Draft the signature or schema exactly.** Names, types, nesting, encoding - written once, in the contract, not paraphrased per brief.
   - Verify: a mechanical copy of the block into a checker (compile, schema validator, or test fixture) succeeds; paraphrase is the enemy, verbatim is the contract.

3. **Write the semantics in the caller's terms.** Each field or parameter gets one sentence saying what it means to the code that consumes it, not how it is produced.
   - Verify: a caller reading only fields 2 and 3 can write correct usage without opening the implementer's files.

4. **List invariants as always-true statements.** Ordering, casing, null policy, encoding, stability of identifiers - every statement the caller may rely on unconditionally.
   - Verify: each invariant is falsifiable (a test could violate it on purpose), and each maps to a named test or check in the acceptance field.

5. **Specify error behavior per failure class.** Which errors exist, what shape they take, what the caller should do about each. Errors are part of the interface, not an afterthought ([R-META-38](../rules/agent-non-negotiables-catalog.md#r-meta-38)).
   - Verify: every error class the caller can encounter appears with its shape and status; "unexpected errors" are covered by a catch-all clause, not by silence.

6. **Write the edges.** Ordering, idempotency, retry safety, limits, truncation, partial failure - the behaviors that only bite under stress.
   - Verify: each edge clause says what happens, not that something "should" happen; each is covered by the acceptance evidence of step 8.

7. **List forbidden actions for both sides.** Neither side extends the surface, renames a field, or adjusts a semantic without a version bump; neither side adapts the other's output locally to dodge a mismatch.
   - Verify: the forbidden list includes the two classic evasions - silent local adaptation and undocumented extension - with the version bump named as the only legal path.

8. **Attach acceptance evidence per clause.** Each clause gets the command or test that settles it, with expected output where the output is deterministic.
   - Verify: running the acceptance set on a stub implementation fails visibly; the evidence is capable of catching a violation, which is what makes it evidence ([R-META-22](../rules/agent-non-negotiables-catalog.md#r-meta-22)).

9. **Freeze, stamp, and publish.** Assign the version, record the freeze date and owner, place the contract at its cited location, and cite it - verbatim for narrow contracts, by pointer for full ones - in every affected brief.
   - Verify: every affected brief carries the same version string, and the ledger records the contract pointer alongside the pair decision.

10. **Run change control when reality disagrees.** If a unit discovers the contract is wrong or insufficient, the discovery goes through the change field: proposal, decision by the lead, version bump, re-brief of every affected unit, re-run of the cross-unit acceptance set.
   - Verify: mid-flight diffs that touch the contract surface trace to a version bump; any contract-surface change without a bump is treated as a defect in the unit that made it, not a freedom.

### 5.6 A worked contract, condensed

Three units share a pagination format: UNIT-01 builds the API, UNIT-02 builds the web client, UNIT-03 writes the SDK. The contract, in short form:

```text
CONTRACT: pagination-v1 (frozen 2025-04-11, owner: lead-session)
SURFACE    list endpoints under /v1/*; query params and response shape
SIGNATURE  request: ?cursor=<opaque token from previous response>&limit=N
           response: { "items": [...], "next_cursor": string|null }
SEMANTICS  next_cursor null means "no further pages"; clients must not
           treat an empty items array as end-of-pages by itself
INVARIANTS cursors are opaque; clients never parse or persist them;
           field names are exactly as written; encoding is UTF-8 JSON
ERRORS     invalid cursor: 400 with standard error body, code "bad_cursor"
EDGES      limit is clamped server-side to [1,100]; a page may be empty
           while next_cursor is non-null; cursors expire after 24h and
           then behave exactly like invalid cursors
FORBIDDEN  no offset parameter; no page-number parameter; clients do not
           decode cursors; server does not reuse cursor tokens
ACCEPTANCE curl check per clause in the cross-unit battery; SDK parser
           test pins the response shape; client test pins end-detection
EXAMPLES   first page call, mid-pagination call, expired-cursor call
CHANGE     proposal to lead-session; version bump; UNIT-01/02/03 re-brief;
           cross-unit battery re-run before any new dispatch
```

UNIT-02 and UNIT-03 never read UNIT-01's code; they read this block. That is the point: the contract is the interface, the code is one legal implementation of it, and the acceptance lines are what the DP-04 battery runs to catch drift on either side.

### 5.7 Failure points and repairs

| Failure | Signal | Repair |
| --- | --- | --- |
| Contract drafted after dispatch | Units disagree about a shared shape mid-flight | Halt both units; draft and freeze now; re-brief; pay the round trip as tuition |
| Briefs paraphrase the contract | Two briefs describe the same field differently | Replace paraphrase with verbatim block or exact pointer; diff briefs against the contract |
| Contract reaches into internals | Subagent asks permission to rename a private helper | Cut the clause; internals are not contract; keep the surface only |
| Examples contradict prose | Caller's example fails against the stated semantics | Fix the example; examples are read more than prose and must be exact |
| Error shapes left unstated | Integrator reconciles three different error bodies by hand | Add the errors field; treat the reconciliation work as the bill for skipping it |
| No version stamp | Nobody can say which contract a unit was briefed against | Stamp and re-cite; from then on, unstamped contracts cannot be cited in briefs |
| Silent mid-flight extension | A unit adds a field "while it was in there" | Roll back the extension per DP-06; route the need through change control |
| Acceptance not mechanical | A clause says "reasonable" or "as appropriate" | Rewrite the clause as a command or a named test; unverifiable clauses are wishes |
| Contract not in the ledger | Review finds a pair decision with no contract pointer | Record it; audit every pair decision for its pointer before the next dispatch |
| Change control skipped for speed | One unit rebases on a new shape, others do not | Freeze everything at the last checkpoint; re-brief all affected units; re-run the cross-unit battery |

### 5.8 Exit criteria and artifacts

DP-03 is done when every pair the ledger marks CONTRACT FIRST has a frozen, stamped contract at a citable location, every affected brief cites the same version, and the acceptance set runs green on a compliant implementation and red on a stub. The artifacts are the contract document itself, the acceptance commands, and the ledger pointers that connect pair decisions to contract versions.

The exit test that matters most is negative: no unit in flight is making a decision the contract should have made. If a subagent is guessing at a shared shape, the contract is late or thin, and the fix is a version-bumped revision, not a clarifying chat message that no brief will ever cite.

### 5.9 Related

[DP-02](#4-workflow-dp-02-writing-the-task-brief) carries the contract into each brief's section 5; [DP-04](#6-workflow-dp-04-integration-checkpoints-and-the-shared-file-policy) runs the cross-unit acceptance set at checkpoints; [DP-05](#7-workflow-dp-05-trust-but-verify-review-of-delegated-output) checks returns against the contract rather than against the summary; [DP-06](#8-workflow-dp-06-failure-handling-retry-rollback-escalation) treats silent contract drift as a rollback-class failure. The [non-negotiables catalog](../rules/agent-non-negotiables-catalog.md#r-meta-04) holds the underlying rule about honoring contracts; this workflow is its delegation-side mechanism.
<a id="6-workflow-dp-04-integration-checkpoints-and-the-shared-file-policy"></a>

## 6. Workflow DP-04: Integration checkpoints and the shared-file policy

### 6.1 What this workflow is for

Parallel work integrates or it diverges; there is no third state. DP-04 schedules the moments when finished units meet the lead's tree, defines the tests that run at those moments, and enforces the file policy that keeps in-flight units from editing the same bytes. Its premise is small and strict: integration is an event on the calendar, not a phase someone hopes happens later.

The alternative to scheduling integration is the merge-at-the-end cliff, and the cliff is not a metaphor for difficulty but a description of information loss. When eight units land at once, every cross-unit surprise arrives simultaneously, every attribution question ("which unit broke the build?") is a puzzle, and the fix for one unit invalidates another's assumptions in ways nobody notices until the next run. Checkpoints exist to keep the number of variables per integration event near one.

The shared-file policy is the other half. Files are the only truly contested resource in a codebase, and the policy says, per file, who may write it, when, and under what rule: exclusive ownership, partitioned sections with explicit boundaries, sequenced access across checkpoints, or contract-mediated writes through a frozen interface. A policy that lives in the lead's head is not a policy; it is a memory that fails under load.

This workflow runs continuously while units are in flight. It is not a phase that starts when the first unit returns; it starts when the first brief is dispatched, because the landing strategy, the registry, and the checkpoint battery must all exist before anything is moving. Most of its daily work is bookkeeping; the value shows up exactly twice, when a checkpoint catches a defect early and when a conflict that would have happened never does.

### 6.2 Inputs and preconditions

- The decomposition and pair decisions from DP-01, including the integration sketch (where each unit lands, which checkpoint it joins).
- The frozen contracts from DP-03, whose acceptance sets become part of the checkpoint battery.
- A version-controlled base: the commit every unit starts from, and a way to take unit-scoped snapshots (branches, worktrees, or patch files).
- The checkpoint battery: the commands that constitute "the tree is healthy", run once by the lead on the base so the baseline is known.
- The shared-file registry, initialized from the briefs' owned and forbidden lists (section 6.4).
- The lead's review capacity: how many returns can be reviewed per checkpoint without skimming (DP-05 degrades quietly when this is exceeded).

Nothing here requires exotic tooling. Branches, worktrees, and patch files all work; what matters is that each unit's output can be isolated, tested, and merged one unit at a time. If the only integration mode is "everyone commits to the same working tree", DP-04 cannot run, and the parallel degree should drop to one.

### 6.3 The collision and cadence decision tree

Two questions drive the workflow: what happens when units want the same file, and how often do units meet the tree. The tree answers both, per pair and per moment.

```text
START: two or more units in flight; registry initialized from briefs
 |
 +-- Q1. Do any two in-flight units claim the same file?
 |      |
 |      +-- NO  --> cadence only: per-return checkpoints plus the
 |      |           global battery before review (step 5).
 |      +-- YES --> choose a policy for that file, in this order:
 |                 |
 |                 +-- Can the file be split by explicit section
 |                 |   boundaries both briefs can state?
 |                 |        --> PARTITION: each unit owns sections,
 |                 |            boundary lines written into both
 |                 |            briefs, registry records the split.
 |                 |
 |                 +-- Is one unit's need a strict predecessor of
 |                 |   the other's?
 |                 |        --> SEQUENCE: later unit parks at READY
 |                 |            until the earlier unit's checkpoint
 |                 |            lands; brief says what it waits for.
 |                 |
 |                 +-- Do both units need to write the same logical
 |                 |   thing (schema, format, shared helper)?
 |                 |        --> CONTRACT: freeze the surface (DP-03),
 |                 |            each unit writes its own side; the
 |                 |            cross-unit acceptance set polices it.
 |                 |
 |                 +-- Is the file small and the contention total?
 |                          --> INLINE: one unit keeps the file; the
 |                              other unit's need is folded into the
 |                              first unit's brief or dropped.
 |
 +-- Q2. A checkpoint battery just failed. Whose defect is it?
 |      |
 |      +-- a unit's owned tests fail
 |      |        --> the owning unit; back through DP-06 with the
 |      |           failing output attached to the unit's ledger line.
 |      +-- a cross-unit contract test fails
 |      |        --> contract drift or a contract bug; DP-03 change
 |      |           control decides, then affected units re-brief.
 |      +-- the environment fails (toolchain, deps, flaky infra)
 |      |        --> fix the environment; re-run; no unit is blamed
 |      |           for a red it did not cause.
 |      +-- nobody can attribute it in five minutes
 |               --> bisect by unit: revert the newest merge, re-run,
 |                   and let the binary search do the attribution.
 |
FINISH: every file is under exactly one policy; every failure at a
        checkpoint lands in exactly one bucket with a named owner.
```

The policy order is deliberate: partition before sequence, sequence before contract, contract before inline. Partition preserves parallelism at the cost of precision; inline sacrifices parallelism to end contention. Choosing inline first because it is easiest quietly shrinks the decomposition until the whole task might as well be serialized.

### 6.4 The shared-file registry

The registry is a table the lead keeps beside the ledger: one row per contested file, naming the policy and the units bound by it.

```text
FILE                                  POLICY      BOUND UNITS   RULE
service/api/response/envelope.go      CONTRACT    U01, U02, U03 pagination-v1
service/api/middleware/auth.go        EXCLUSIVE   U02           read-only for others
web/src/routes/list.tsx               PARTITION   U04, U05      U04: render block,
                                                                U05: data hooks block
migrations/0007_add_cursors.sql       SEQUENCE    U06 -> U07    U07 waits for U06's
                                                                checkpoint to land
go.mod                                PROTECTED   (lead only)   no unit edits; lead
                                                                applies dep changes
```

Four policy values cover every case the tree produces: EXCLUSIVE (one writer, others read-only), PARTITION (sectioned writers with stated boundaries), SEQUENCE (a queue with a named predecessor), CONTRACT (parallel writers through a frozen surface), plus PROTECTED for files no unit may touch. A file that appears in two units' owned lists without a registry row is an open conflict; the registry is how the lead sees that before it happens rather than after.

The registry and the briefs must agree. When a brief is amended (new file, dropped file, changed boundary), the registry row is updated in the same edit, because a registry that lags the briefs is a document of a plan that no longer exists.

### 6.5 Checkpoints and the battery

A checkpoint is a scheduled meeting between the tree and the finished work. Three kinds cover the lifecycle:

| Checkpoint | When it runs | What runs there |
| --- | --- | --- |
| Unit return | A unit reports done, before its work touches the lead's tree | The unit's own verify set from its brief, plus the lead's spot checks (DP-05) |
| Rolling integration | After each unit's work is merged into the lead's tree, one unit at a time | The full battery: build, unit tests, cross-unit contract tests, vet or lint, smoke |
| Pre-review global | All units landed, before the final DP-05 pass and delivery | The full battery plus the acceptance sets of every contract, plus the end-to-end proof for the whole task |

The battery is fixed in advance and boring on purpose: fast, deterministic, and identical at every checkpoint, so a red means "something changed" rather than "the test changed". A battery that grows or shrinks per checkpoint cannot be compared across checkpoints, and comparison across checkpoints is where early-warning value lives.

The rolling checkpoint is the one teams skip under time pressure, and it is the one that pays for itself. Merging one unit at a time with the full battery after each merge turns "the build broke, who did it" into "the build broke on UNIT-04's merge", which DP-06 can act on immediately.

### 6.6 The steps

1. **Choose the landing strategy per unit.** Isolated worktree per unit, per-unit branch off the base commit, or strict in-place sequencing when tooling is limited. Record the choice in the ledger's integration sketch.
   - Verify: no two units share a writable tree, and the strategy for each unit is written down where a fresh session could find it.

2. **Initialize the registry from the briefs.** One row per contested file: policy, bound units, rule. Uncontested files need no row.
   - Verify: for every pair of units, the intersection of their owned lists is either empty or has a registry row; the forbidden lists in the briefs match the registry.

3. **Fix the battery and capture the baseline.** The exact commands, the order, and the known-good output on the base commit. Contracts contribute their acceptance sets.
   - Verify: the battery runs green on the pristine base; each command's runtime is known so the checkpoint cost is priced before units are in flight.

4. **Schedule the checkpoints.** Per-return for each unit; rolling after each merge; pre-review global at the end. Put them in the ledger where the slots are named.
   - Verify: every unit's brief names the checkpoint it delivers into, and no checkpoint has more returns queued than the lead can review without skimming.

5. **Enforce the merge order rules at each rolling checkpoint.** Blocking prerequisites first; one unit at a time; smallest-risk first among independents; never batch two unreviewed units into one merge.
   - Verify: each merge at a checkpoint is attributable to exactly one unit, and the battery ran green after each before the next began.

6. **Run the battery at every checkpoint; record the result per unit.** The ledger's integration column notes merge commit, battery result, and any anomalies.
   - Verify: no unit's work reaches the lead's tree without a green battery entry beside it in the ledger.

7. **Triage failures by the tree in Q2, and record the bucket.** Owner, contract, or environment - each failure lands in exactly one bucket with a named next action.
   - Verify: no failure sits unattributed for more than one checkpoint; the bisect-by-revert rule is used the moment attribution stalls.

8. **Update the registry on every brief amendment.** New files, dropped files, changed partition lines - registry and briefs move together, and the amendment is a recorded revision.
   - Verify: a diff between the registry and the union of briefs shows no divergence at any moment in flight.

9. **Re-partition or re-queue when a conflict appears anyway.** A conflict that slips through the registry is a decomposition defect: run the Q1 branch again for the offending pair, and note the miss class in the ledger.
   - Verify: after resolution, no two in-flight units claim the same file under contradictory policies, and the pair decision in the ledger matches what actually happened.

10. **Run the pre-review global checkpoint before DP-05's final pass.** All landed work, full battery, every contract's acceptance set, plus the task's end-to-end proof.
   - Verify: the global checkpoint is green before review begins; review does not start on a red tree, because review on a red tree grades explanations instead of work.

11. **Close each checkpoint in the ledger.** State, timestamp, battery result, merges, failures, and bucket decisions - a few lines per checkpoint, kept forever as the integration history.
   - Verify: a fresh reader could reconstruct the integration timeline from ledger entries alone, which is also what DP-08's checkpoint block will cite.

### 6.7 A rolling checkpoint, narrated

Three units in flight: UNIT-01 (pagination API), UNIT-02 (web client against pagination-v1), UNIT-03 (SDK against pagination-v1). UNIT-01 returns first.

```text
CHECKPOINT R-3  (rolling, after UNIT-01 merge)
  merged:  UNIT-01  commit 9c41d7e  (worktree wt-01 -> branch dp/01)
  battery: build OK 6s; unit tests 214 pass 0 fail; contract tests
           pagination-v1 acceptance set 11/11 green; vet clean; smoke
           list-endpoint paginates 3 pages then null cursor
  verdict: UNIT-01 ACCEPTED (evidence: battery log r3.txt; spot re-run)
  registry: unchanged; U02, U03 now unblocked by SEQUENCE? no - both
           were contract-bound, not sequence-bound; they continue
  ledger:  U01 IN-FLIGHT -> RETURNED -> MERGED -> ACCEPTED
```

When UNIT-03 later lands and the pagination acceptance set goes red, Q2's second branch fires: a contract test failing after a merge is drift or a contract bug, so DP-03 change control decides rather than either unit "fixing it locally". The checkpoint did its job: it caught the disagreement while only one variable (UNIT-03's merge) was new.

### 6.8 Failure points and repairs

| Failure | Signal | Repair |
| --- | --- | --- |
| Integration deferred to the end | "We will merge everything when units finish" | Impose rolling checkpoints immediately; merge landed units one at a time with the battery |
| Units share a writable tree | Simultaneous edits, mystery modifications | Move to branches or worktrees; until then, serialize the units |
| Registry absent or stale | A collision that the briefs should have prevented | Rebuild the registry from the briefs; re-audit pair decisions; log the miss |
| Battery too weak | Green checkpoints, red integration later | Add the contracts' acceptance sets and an end-to-end smoke; re-baseline |
| Batch merges | Several units land together; attribution lost | Untangle by reverting to the last green checkpoint; re-merge one at a time |
| Subagent runs the integration | Units merge their own work and report it done | Integration is the lead's act only; return the unit; merge under DP-04 |
| Checkpoint skipped under pressure | "Small" merges land unbatteried | Revert or re-run the battery now; the pressure never justifies the blind merge |
| Lead edits a unit's file directly | A quick fix that no ledger entry explains | Stop; either hand it back to the owning unit or record the lead edit explicitly |
| Conflict resolved by a third party | Two units' work reconciled by the lead in a silent pass | Record the reconciliation as a revision to both briefs; the policy row updates too |
| Environment blamed on a unit | Flaky infra sends a good unit through DP-06 | Q2 bucket check first; environment reds get environment fixes, not unit retries |
| Policy chosen for convenience | Inline chosen first, parallelism quietly gone | Re-run the Q1 order: partition, sequence, contract, inline, in that order |
| Pre-review checkpoint skipped | Review begins on an unverified tree | Run the global battery before DP-05; review grades a green tree or nothing |

### 6.9 Exit criteria and artifacts

DP-04 is running correctly when every file in flight is under exactly one registry policy, every landed unit has a green battery entry attributed to exactly one merge, and every checkpoint failure has been triaged into a named bucket with a named owner. The workflow ends, per task, at the pre-review global checkpoint: full battery green, every contract's acceptance set green, ledger integration history complete.

The artifacts are the registry, the fixed battery with its baseline, the checkpoint schedule with its named slots, and the ledger's integration column. Together they are what a fresh session reads first when it must restore a parallel program mid-flight (DP-08), because the registry and the integration history are the difference between resuming and re-deriving.

### 6.10 Related

[DP-01](#3-workflow-dp-01-the-parallelize-or-serialize-decision) produces the pair decisions this workflow turns into policy; [DP-03](#5-workflow-dp-03-spec-by-contract-for-subtasks) supplies the contract tests in the battery; [DP-06](#8-workflow-dp-06-failure-handling-retry-rollback-escalation) consumes the triage buckets; [DP-08](#10-workflow-dp-08-session-based-long-tasks-checkpoint-and-restore) consumes the integration history. The [smallest-sufficient-change rules](../rules/agent-non-negotiables-catalog.md#5-group-c-smallest-sufficient-change) explain why the registry prefers explicit boundaries over broad permissions.
<a id="7-workflow-dp-05-trust-but-verify-review-of-delegated-output"></a>

## 7. Workflow DP-05: Trust-but-verify review of delegated output

### 7.1 What this workflow is for

A unit has returned. The report is fluent, the tone is confident, the claims are tidy. None of that is evidence. DP-05 is the protocol that turns a return into a verdict - accept, return with annotations, or reject - and the verdict, not the report, is what the ledger records. "Trust but verify" is not a slogan here; it is a division of labor. The lead trusts the subagent's effort and local judgment inside the brief's boundaries, and verifies every claim that crosses those boundaries.

The reason is not distrust of subagents as a class. It is structural: the subagent's incentives and information differ from the lead's. A subagent that has worked hard on a unit genuinely believes the work is done; belief is exactly what review exists to test. The [honest reporting format](../references/evidence-and-verification-methods.md#4-the-honest-reporting-format) gives the subagent a way to report what it actually ran; DP-05 gives the lead a way to check that what it ran actually settles the claim ([AP-03](../references/anti-pattern-gallery.md#ap-03-verification-claimed-without-running) is the failure this workflow exists to keep out of the lead's tree).

Review is also where delegation either pays or does not. Eight units that each get a five-minute evidence-based review beat eight units that get a nod; the nod converts the lead's saved attention into latent defects that surface at integration, where they are most expensive. The lead reserved review time per unit back in DP-01 step 4; this workflow is what that reservation buys.

The workflow's output is deliberately small: a verdict, the evidence pointers behind it, and the annotations that make a return actionable. Everything else - transcripts, full diffs of accepted work, the subagent's intermediate state - is compressed or dropped per DP-07. Review produces a decision, not an archive.

### 7.2 Inputs and preconditions

- The return message in DP-02's section 8 format: files changed, evidence per claim, deviations, open questions.
- The brief for the unit, frozen, so review grades the work against what was asked rather than against a memory of what was asked.
- The verification baselines captured before dispatch (DP-02 step 5), so "tests pass" can be compared against a known-good prior.
- The battery and contract acceptance sets from DP-04, runnable by the lead on demand.
- Reserved review time per unit, and the evidence-quality ranking from the [evidence reference](../references/evidence-and-verification-methods.md#3-the-evidence-quality-ranking).
- The ledger, ready to record the verdict and its pointers.

Review cannot start from a red tree. If the pre-review global checkpoint (DP-04 step 10) has not run green, review is deferred until it has, because a reviewer debugging the tree is not reviewing the unit.

### 7.3 The three evidence classes

Every claim in a return falls into one of three classes, and the class decides how much weight the claim can carry:

| Class | Meaning | Weight in review |
| --- | --- | --- |
| A | The lead re-ran the command or check and saw the output personally | Settles the claim; acceptable as sole support |
| B | The subagent ran it and showed command plus output in the return | Supports peripheral claims; core claims are upgraded to A |
| C | The subagent asserts it; no command, no output, no location | Supports nothing; the claim is downgraded to a question |

Class B is the workhorse of an honest return and still the weakest thing a core claim may rest on, because the lead cannot see the environment the command ran in. The upgrade path is cheap: the lead re-runs the same command from the return and the claim moves to A. The downgrade path is the dangerous one: a class C claim that gets accepted because the report was fluent is [assertion without evidence](../references/anti-pattern-gallery.md#ap-04-assertion-without-evidence) wearing a delegation badge.

### 7.4 The verdict decision tree

The tree walks one return to one verdict. It is ordered so the cheapest checks fail first and the expensive checks run only on returns worth the cost.

```text
START: unit U returns; report parsed against the brief's section 8
 |
 +-- Q1. Is the report complete per format?
 |      |
 |      +-- NO  --> RETURN with the format section quoted. No technical
 |      |           review yet; the missing shape is the finding.
 |      +-- YES --> continue.
 |
 +-- Q2. Do the claims map to evidence lines, class by class?
 |      |
 |      +-- core claims at class C
 |      |        --> RETURN with the claim list; core claims must come
 |      |           back as B with command plus output.
 |      +-- all claims B or better --> continue.
 |
 +-- Q3. Does the lead's re-run reproduce the core claims?
 |      |
 |      +-- NO, same command, different output
 |      |        --> REJECT for environment mismatch or misreporting;
 |      |           the divergence itself is the finding, recorded
 |      |           verbatim in the ledger.
 |      +-- YES --> continue.
 |
 +-- Q4. Does the diff honor the boundaries?
 |      |
 |      +-- touches forbidden files, violates the contract, or
 |      |   refactors beyond the task
 |      |        --> REJECT with the specific lines cited, or RETURN
 |      |           with a revert-those-lines instruction if the rest
 |      |           is sound.
 |      +-- boundaries honored --> continue.
 |
 +-- Q5. Do the sampled edges hold?
 |      |
 |      +-- error paths, boundaries, and empty cases fail or were
 |      |   never tested
 |      |        --> RETURN with the sampling list; the unit comes
 |      |           back with those cases covered ([R-META-20]).
 |      +-- samples hold --> ACCEPT.
 |
FINISH: verdict plus evidence pointers recorded in the ledger;
        annotations travel with the verdict, not in a side channel.
```

Two properties make this tree work. First, it never grades the prose: every branch consumes commands, outputs, diffs, and locations. Second, every branch ends in a verdict that the ledger can record, so no review ends in "seems fine" - a phrase that is a verdict-shaped hole where evidence should be.

### 7.5 The three verdicts and what each obligates

| Verdict | Ledger state | Obligation on the lead | Obligation recorded |
| --- | --- | --- | --- |
| ACCEPT | RETURNED to ACCEPTED | Merge per DP-04; compress the return to ledger lines per DP-07 | Evidence pointers for the core claims; spot-check commands the lead ran |
| RETURN | RETURNED, pending | Annotated list of what to fix or re-evidence; the unit re-enters flight | Each annotation traceable to a brief section or contract clause |
| REJECT | RETURNED to REJECTED | Decision: re-brief, roll back, or park (DP-06) | The finding verbatim: command, expected, observed |

A RETURN is not a punishment and a REJECT is not a failure of delegation; both are the protocol working. The only bad outcome is the missing verdict: work that is neither accepted nor returned, hovering in the lead's attention, occupying a slot a parked unit could use.

### 7.6 The steps

1. **Parse the return against the brief's section 8.** Check completeness before content: files changed, evidence per claim, deviations, open questions, each present and in shape.
   - Verify: every format field is present; a return missing fields is RETURNed on format alone, and no technical review is spent on it.

2. **Inventory claims and classify the evidence.** List every claim the return makes; mark each A, B, or C per section 7.3.
   - Verify: the claim list is complete enough that the proof of done from the brief appears on it; unlisted core claims are themselves a format defect.

3. **Re-run the core commands yourself.** The proof of done, the unit's verify set, and the contract clauses the unit's side implements. This is the upgrade step: B becomes A or the divergence becomes the finding.
   - Verify: each re-run's output matches the claim's stated output; divergences are recorded verbatim, not paraphrased, because paraphrase is where misreporting hides.

4. **Read the diff against the contract and the boundaries, not against the summary.** The summary says what changed; the diff shows what changed. Boundaries: owned files only, contract surface untouched or bump-mediated, no refactor beyond the task ([R-META-14](../rules/agent-non-negotiables-catalog.md#r-meta-14)).
   - Verify: every changed file is in the owned set or covered by a registry policy; every contract-surface change carries a version bump through change control.

5. **Sample the edges.** Pick two or three paths the happy path never visits: an error case, a boundary value, an empty input. Run them, or confirm the unit's own edge tests exist and pin them ([R-META-20](../rules/agent-non-negotiables-catalog.md#r-meta-20)).
   - Verify: sampled paths have observed outputs recorded in the review; "the tests cover it" is accepted only when the lead can name the test.

6. **Cross-check the unit's assumptions about neighbors.** If the unit consumes a contract, confirm it consumes the frozen version, not a local copy or a hoped-for shape; if it produces for a consumer, confirm the consumer's acceptance set still runs green against the merged tree.
   - Verify: no local adaptation of another unit's surface exists in the diff; the cross-unit battery from the last rolling checkpoint is green with this unit's merge included.

7. **Check deviations and open questions for silent scope changes.** A deviation with no brief-section anchor is scope creep ([AP-08](../references/anti-pattern-gallery.md#ap-08-scope-creep-mid-task)); an open question the brief should have answered is a brief defect, not a subagent defect.
   - Verify: each deviation cites the brief section that changed and when it changed; each open question either gets an answer that amends the brief or is parked in the ledger.

8. **Issue the verdict per the tree.** One of ACCEPT, RETURN, REJECT, with annotations that cite brief sections, contract clauses, or observed outputs.
   - Verify: the verdict is one of the three; annotations exist for every RETURN and REJECT; an ACCEPT carries its evidence pointers.

9. **Record and compress.** Ledger line updated with verdict, pointers, and (for ACCEPT) the merge reference; the return message, the transcript, and the intermediate state are compressed to those lines or archived out of context per DP-07.
   - Verify: the lead's context holds the verdict and pointers, not the full return; the ledger alone reconstructs the unit's final state.

10. **Feed the review's findings back into the process.** If the return needed a format correction, the next brief's section 8 gets sharper; if a class C claim appeared, the next brief forbids it by name; if the unit guessed where it should have stopped, the next brief's stop rules gain the trigger.
   - Verify: each systematic finding appears as a concrete amendment in the next brief, and the ledger's miss-class notes grow by one line, not by a paragraph.

11. **Close the unit or route it back.** ACCEPT closes it into the merge history; RETURN or REJECT routes through DP-06 with the annotations as the payload.
   - Verify: no unit sits in RETURNED-pending without a named next action and a slot decision (re-fly, park, or roll back).

### 7.7 An annotated review, condensed

UNIT-02 (web client) returns. The review, compressed to its record:

```text
RETURN REVIEW  UNIT-02  report parsed against brief section 8
  format      complete (files, evidence, deviations, questions)
  claims
    "pagination list renders and pages through 3 pages"
       -> class B; re-ran e2e test web/list.spec.ts locally: PASS (A)
    "handles expired cursor with error state"
       -> class C; RETURN: need command plus output (brief s7, rule 2)
    "bundle size unchanged"
       -> class C, peripheral; acceptable as a question, not a claim
  diff        4 files, all owned; envelope.go untouched; contract v1
              consumed verbatim, no local adaptation
  edges       sampled: empty page mid-pagination (observed render OK),
              401 during page 2 (handled state shown); expired cursor
              path: untested -> sampling list
  deviations  one: added a spinner lib (brief s6 forbids new deps
              without note) -> RETURN: revert or justify per change
              control
  verdict     RETURN (2 annotations: cursor evidence; dep deviation)
  ledger      U02 RETURNED, annotations attached, slot: re-fly after fix
```

The record is eleven lines and it reconstructs the whole review. That is the shape DP-07 will later demand for every verdict: small enough to keep, precise enough to act on, anchored enough to audit.

### 7.8 Failure points and repairs

| Failure | Signal | Repair |
| --- | --- | --- |
| Fluent summary accepted | Verdict recorded with no evidence pointer | Re-open the verdict; re-run the core commands; record class A evidence or overturn |
| Happy-path-only review | Every sampled edge is a surprise | Make edge sampling a fixed step; extend the brief's verify set for the re-fly |
| Review after merge | Defects found in the tree, not in the return | Enforce DP-04 ordering: review before merge; revert until reviewed |
| The self-grading unit | "All checks pass" accepted from the subagent's own run alone | Upgrade core claims to A by re-running; make the re-run non-optional in the next brief |
| Evidence without provenance | Output quoted with no command attached | Downgrade to class C; RETURN with the provenance requirement cited |
| Scope creep accepted as bonus | Diff grows beyond the brief and nobody objects | Cite [R-META-14]; revert the excess or route through a recorded scope change |
| Verdict never recorded | Work hovers, slot occupied, nobody re-flies | Record one of the three verdicts now; the ledger is the only place a verdict exists |
| Review skipped for small units | "It was only a two-file change" | Size is not an exemption; the re-run costs minutes and the class C claim still settles nothing |
| Annotations without anchors | "Make it better" style feedback returns | Anchor every annotation to a brief section, contract clause, or observed output |
| Divergence paraphrased | "Output differed slightly" instead of verbatim record | Record the exact expected versus observed pair; paraphrase is where the trail dies |
| Open questions ignored | Unit's questions sit unanswered, unit re-flies and guesses | Answer or park before re-dispatch; an unanswered question is a stop-rule trigger next time |
| Reviewer fatigue at high degree | Verdicts get faster and thinner as the queue grows | Drop the parallel degree (DP-01 step 4); a skimmed review is an unreviewed unit |

### 7.9 Exit criteria and artifacts

DP-05 is done per unit when the verdict is recorded in the ledger with evidence pointers, and every core claim in the accepted or returned work is class A or was downgraded deliberately with a named re-evidence path. Done for the task when every unit's ledger line ends in ACCEPTED with pointers, or in a terminal state routed through DP-06.

The artifacts are the verdict records and the annotations. What the lead does not keep is the raw return: transcripts, full logs, and intermediate diffs are compressed to the record or archived by path. The review's durable output is the decision and its anchors; everything else was fuel, and fuel belongs outside the tank once burned.

### 7.10 Related

[DP-02](#4-workflow-dp-02-writing-the-task-brief) supplies the return format this workflow grades against; [DP-04](#6-workflow-dp-04-integration-checkpoints-and-the-shared-file-policy) supplies the battery and the ordering (review before merge); [DP-06](#8-workflow-dp-06-failure-handling-retry-rollback-escalation) consumes RETURN and REJECT verdicts; [DP-07](#9-workflow-dp-07-context-passing-briefs-versus-reference-files) owns the compression this workflow performs at step 9. The [review protocol](../references/evidence-and-verification-methods.md#12-making-verification-stick) and the [anti-evidence patterns](../references/evidence-and-verification-methods.md#7-anti-evidence-patterns) are the standing authority on what counts as evidence; DP-05 is where that authority gets applied to other agents' work.
<a id="8-workflow-dp-06-failure-handling-retry-rollback-escalation"></a>

## 8. Workflow DP-06: Failure handling: retry, rollback, escalation

### 8.1 What this workflow is for

Units fail. The brief was thin, the subagent stalled, the contract turned out wrong, the environment broke, the integration surprised everyone. DP-06 exists so that the lead's response to any of these is a decision from a table rather than an improvisation under frustration, because improvised failure handling is how a ten-minute defect becomes a lost session: the same brief re-dispatched three times, the tree accumulating half-reverted edits, the lead's context filling with dead threads about a unit that was doomed at dispatch.

The workflow's premise is that failure has classes, and each class has exactly one first move. A brief defect is repaired by amending the brief, not by re-running the unit against the same text. A stall is repaired by changing one variable, not by pushing harder. A contaminated tree is repaired by rolling back to a known commit, not by patching forward. Putting the failure in the right class is most of the work; the rest is discipline about retries and honesty about escalation.

Retry, rollback, and escalation are ordered by cost, and the workflow walks them in that order. A retry costs a dispatch; a rollback costs a dispatch plus the lost unit time; an escalation costs the user's attention. The rules below make each step hard enough to earn its cost: retries must change something, rollbacks must be clean, escalations must carry the record. None of the three is a failure of the lead; the only failure is skipping past them with effort instead ([AP-34](../references/anti-pattern-gallery.md#ap-34-tool-loop-thrash) is the shape of that skipping).

Everything here assumes the tripwires from DP-02's stop rules are live: a unit that halts and reports is following this workflow, not failing it. The unit that never halts is the dangerous one, because it converts a stop-rule event into silent divergence the lead discovers at a checkpoint, with the damage already compounded.

### 8.2 Inputs and preconditions

- The stop rules from the unit's brief (DP-02 section 9), which define what counts as "halted and reported" versus "silently diverged".
- The ledger, showing the unit's state, its slot, and its prior failure history if any.
- The unit's base commit and landing strategy (DP-04), so a rollback has a target to roll back to.
- The battery baseline, so a post-rollback tree can be verified green.
- The escalation channel and format, decided before dispatch: who receives it, what it must contain, and what decisions the lead may make alone.
- A failure budget per unit: how many retries and how much wall-clock the unit may consume before the response class changes.

The preconditions are cheap and they are the difference between recovery and archaeology. A lead that cannot name the unit's base commit cannot roll back cleanly; a lead that never decided the escalation channel will discover the decision at the worst possible moment.

### 8.3 The failure taxonomy

Classify first; act second. The classes below cover the failures a delegated unit produces, and each names its first move:

| Class | Signature | First move |
| --- | --- | --- |
| Brief defect | Unit reports ambiguity, missing context, or a contradiction in the brief | Amend the brief (DP-02 revision); re-dispatch against the revision |
| Contract defect | A shared surface is wrong, insufficient, or ambiguous | DP-03 change control; version bump; re-brief affected units |
| Subagent stall | No progress, repeated identical errors, or stop rule fired | One-variable retry, or re-brief after two; see section 8.5 |
| Local defect | Work returns but its own verify set fails | RETURN verdict (DP-05) with annotations; unit re-flies |
| Integration defect | The battery fails after this unit's merge, attributed | Revert the merge; repair inside the unit; re-merge at a checkpoint |
| Environment failure | Commands fail identically on the pristine base | Fix the environment; re-run; no unit blame, no retry charged |
| Tree contamination | Half-applied edits, mixed owners, unknown state | Rollback (section 8.6); rebuild the unit's state from its base commit |
| Silent divergence | Unit kept working past a stop-rule event without reporting | Treat as REJECT (DP-05); roll back the divergence; re-brief with the trigger made explicit |

The taxonomy's most important line is the environment one, because misattributing environment failure to a unit produces exactly the retry thrash this workflow forbids: the unit retries against a broken baseline, fails identically, and burns its budget on a red it never caused. The pristine-base check is five minutes of work that prevents that entire loop.

### 8.4 The response decision tree

```text
START: a unit reports a halt, a failure, or a defect is observed
 |
 +-- Q1. Classify per section 8.3 (pristine-base check first if the
 |       cause is unclear).
 |      |
 |      +-- brief or contract defect --> fix the document first. Amend
 |      |      the brief or run change control, then re-dispatch. A
 |      |      retry against an unrepaired document is not a retry;
 |      |      it is a repeat.
 |      +-- environment failure --> fix the environment; re-run the
 |      |      battery; charge nothing to the unit's budget.
 |      +-- local or integration defect --> DP-05 verdict plus DP-04
 |      |      triage, then continue at Q2.
 |      +-- stall, contamination, or divergence --> continue at Q2.
 |
 +-- Q2. Is a retry eligible?
 |      |
 |      +-- first failure AND cause understood AND one observable
 |      |   variable can change
 |      |        --> RETRY with exactly one changed variable (section
 |      |           8.5). Record the variable in the ledger.
 |      +-- second identical failure
 |      |        --> the unit is no longer the problem. Re-brief with
 |      |           the annotations as amendments, or roll back.
 |      +-- cause not understood
 |      |        --> do not retry blind; gather the evidence first,
 |      |           or escalate at Q4.
 |
 +-- Q3. Is the tree contaminated or the budget exhausted?
 |      |
 |      +-- YES --> ROLLBACK to the unit's base commit (section 8.6);
 |      |           park the unit as PARKED; ledger records what was
 |      |           lost and why.
 |      +-- NO  --> continue at Q4.
 |
 +-- Q4. Is the lead still blocked - by knowledge, authority, or
 |       budget - after the class-appropriate move?
 |      |
 |      +-- YES --> ESCALATE with the record (section 8.7): what
 |      |           happened, the evidence, the options, the lead's
 |      |           recommendation. Escalation is a request for a
 |      |           decision, never a transfer of the confusion.
 |      +-- NO  --> resume the loop: re-dispatch or continue, with the
 |                  failure recorded and the next tripwire named.
 |
FINISH: every failure ends in exactly one terminal state - RESUMED,
        PARKED, ROLLED-BACK, or ESCALATED - recorded in the ledger.
```

The tree's discipline lives in Q2. A retry is not "run it again"; it is a controlled experiment with one changed variable, and its purpose is to produce information as much as output. The second-identical-failure branch is the anti-thrash rule: two identical failures mean the failure is in the document, the decomposition, or the environment, and more unit effort cannot fix any of the three.

### 8.5 The retry rules

1. One variable per retry: the amended brief line, the changed command, the new base commit, or the adjusted parameter - never several at once, because a multi-variable retry cannot attribute its own outcome.
2. Maximum two retries per failure class per unit. After the second identical failure, the response class changes (re-brief, rollback, or escalate); the budget exists so the third attempt never happens by momentum.
3. Every retry carries the prior failure's evidence in its brief: the failing command, the observed output, and the line that changed. A unit that cannot see what its predecessor saw is set up to repeat it.
4. A retry with an unamended brief is not a retry; it is a repeat, and it is charged to the lead's discipline, not the unit's luck.
5. Retries are charged against the unit's failure budget from DP-02 step 8; a unit that exhausts its budget parks, and parking is a decision, not a disgrace.

The rules read as harsh and they are merely arithmetic: a unit with two retries costs at most three dispatches, and the table above says which of the three is forbidden to be identical to the first.

### 8.6 The rollback procedure

1. Freeze the unit: no further dispatch, no further edits accepted from it; its slot is held by the ledger as PARKED.
2. Identify the clean target: the unit's base commit, or the last green battery entry from the rolling checkpoint history.
3. Revert the unit's work: its owned files restored to the target state, its merge (if any) reverted as a single revert commit, never as a hand-edit forward.
4. Run the battery on the reverted tree; green is what makes the rollback clean, and a red after rollback means the contamination was wider than the unit - widen the target, do not patch.
5. Record in the ledger: what was rolled back, the target commit, the battery result, and what evidence survives (brief, annotations, outputs) for the re-brief.
6. Decide the unit's future in the same sitting: re-brief with the failure evidence attached, re-decompose if the unit was wrong rather than its execution, or drop it and fold its goal elsewhere (DP-01 revision).

Rollback is the workflow's least-used and most-feared move, and the fear is misplaced: a clean rollback costs the unit's time and nothing else, while patching forward from a contaminated state costs the lead's certainty, which is worth more. The rollback that feels expensive is the one that was late.

### 8.7 The steps

1. **Catch the failure at a named moment.** A stop-rule report from the unit, a red battery at a checkpoint, a DP-05 verdict of RETURN or REJECT, or the lead's own observation mid-flight. Failures caught by tripwires are cheap; failures caught by accident are not.
   - Verify: the failure's first appearance is a dated ledger entry with the source named (unit report, checkpoint, review, or lead observation).

2. **Run the pristine-base check when the cause is unclear.** Apply the failing command to the untouched base (a scratch clone or worktree). Green on base means the unit or the environment diverged; red on base means the failure predates the unit.
   - Verify: the check's outcome is recorded before any retry or repair decision is made.

3. **Classify per section 8.3 and take the class's first move.** Document defects get document fixes; environment failures get environment fixes; local and integration defects route through their verdicts and triage.
   - Verify: the ledger entry names the class, and the first move taken matches the class table rather than the lead's reflex.

4. **Repair the document before re-dispatching anything.** Brief amendments are recorded revisions with a reason line; contract changes go through change control with a version bump and the affected-units list.
   - Verify: the re-dispatched brief differs from the failed one in exactly the amended lines, and the revision is traceable in the ledger.

5. **Retry only under the section 8.5 rules.** One variable, evidence attached, budget charged, outcome attributed to the variable that changed.
   - Verify: the ledger's retry entry states the variable, the prior evidence reference, and the outcome; no third identical attempt exists anywhere in the history.

6. **Roll back when the tree is contaminated or the budget is spent,** per section 8.6, without negotiating with the sunk cost.
   - Verify: post-rollback battery is green; the revert is a single revert commit or a clean file restore; the ledger records target, result, and survivors.

7. **Escalate when blocked after the class-appropriate move,** with the four-field record: what happened, the evidence pointers, the options with costs, the lead's recommendation. Escalation asks for a decision; it does not outsource the thinking.
   - Verify: the escalation message contains all four fields and every evidence pointer resolves; a reader with no session history can act on it.

8. **Detect thrash before it becomes a pattern.** Two identical failures, three extensions of the same deadline, a unit parked and re-flown twice without a document change - these are process failures wearing unit costumes.
   - Verify: the ledger's failure history per unit is one line per event, so the pattern is visible in a single glance rather than buried in prose.

9. **Repair the system after each failure, not just the unit.** Each resolved failure amends exactly one thing upstream: a brief section, a contract clause, a registry row, a battery command, a stop rule, or a failure budget. The repair is recorded with the failure.
   - Verify: closing the ledger entry records the upstream amendment by section or rule name; a failure closed with no amendment is a failure the system will repeat.

10. **Restore the slot discipline.** PARKED and ROLLED-BACK units release their parallel-degree slots immediately; the lead decides whether to re-fill the slot from the READY queue or to hold the degree down.
    - Verify: the in-flight count matches the stated degree after every terminal state, and parked units are visible in the ledger as available capacity decisions, not as loose ends.

11. **Write the post-mortem line, not the post-mortem essay.** One line per resolved failure: class, cause, first move, outcome, upstream amendment. The line goes into the ledger; the essay goes nowhere.
    - Verify: every terminal state has its one-line post-mortem; future briefs cite the class, never the drama.

### 8.8 An escalation record, condensed

UNIT-04 stalled twice on a schema mismatch the brief did not cover. The escalation, compressed to its durable form:

```text
ESCALATION  UNIT-04  2025-04-12  ledger: U04 PARKED after 2 retries
WHAT      The events table in migrations/0006 lacks the cursor column
          that pagination-v1 assumes; UNIT-04's brief says "migrate the
          events table for cursor pagination", which cannot be satisfied
          because the column's backfill rule is undefined.
EVIDENCE  retry 1: command migrate.sh output (ledger r1, missing column
          error verbatim); pristine base: same failure; contract v1
          EDGES clause says cursors expire, silent on backfill
OPTIONS   (a) define backfill as null-for-legacy-rows: small migration,
          UNIT-04 resumes unchanged        (lead's recommendation)
          (b) define backfill as derived-on-read: no migration, but
          UNIT-01's API unit must change; re-brief U01
          (c) drop cursor pagination for legacy rows: smallest change,
          weakest result; contract EDGES needs a new clause either way
DECISION  needed from task owner by 2025-04-13; U04 slot held open;
          U02, U03 unaffected (contract-bound, not sequence-bound)
```

The record is self-sufficient: a reader with no session history can decide between the options in one sitting, and whichever they pick routes back through the workflow as a contract change with named affected units. That is what escalation is for: buying a decision with a complete record, not buying sympathy with a partial one.

### 8.9 Failure points and repairs

| Failure | Signal | Repair |
| --- | --- | --- |
| Retry thrash | The same failure three times with the same brief | Stop; classify; amend the document or roll back; the third identical attempt is forbidden |
| Blind retry without evidence | New dispatch carries no prior failure output | Attach the evidence to the brief before re-dispatch; charge the miss to the lead |
| Environment blamed on the unit | Retries continue on a failing pristine base | Pristine-base check first; environment reds are charged to the environment |
| Rollback skipped for momentum | Half-reverted edits accumulate in the tree | Execute section 8.6 now; battery green or widen the target; never patch forward |
| Partial rollback | Some unit files restored, others left | Re-run the rollback from the clean target; verify by owned-file diff, not by memory |
| Escalation as last resort | Session burned before the user hears anything | Escalate at Q4 with the record; the record exists so escalation is early and cheap |
| Escalation without options | "It is broken, what do I do?" | Rebuild the four-field record; an escalation with no options is a question, not an escalation |
| Failure without amendment | Same class recurs in the next unit | Enforce step 9: every closed failure names its upstream amendment |
| Stop rules never fired | Unit diverged silently past a trigger | Treat as REJECT; roll back the divergence; sharpen the trigger's observability in the next brief |
| Budget absent | Units retry indefinitely on soft failures | Add failure budgets to the briefs; enforce the parking decision |
| Blame framing | The record says who erred instead of what happened | Rewrite in evidence form: command, expected, observed; persons are not evidence |
| Slot hoarding | PARKED units keep their degree slots | Release slots at the terminal state; re-fill deliberately from the READY queue |

### 8.10 Exit criteria and artifacts

DP-06 is done per failure when the ledger records the class, the first move, the outcome, the upstream amendment, and the terminal state - and nothing is left hovering: no retry pending a variable, no rollback pending a battery run, no escalation pending a record. Done for the task when every failure in the history has its one-line post-mortem and the failure budget arithmetic reconciles with the dispatch count.

The artifacts are the ledger's failure history, the amended documents it produced, and the escalation records. The history is deliberately terse; its value is in the patterns it makes visible across units, which is also what the closing section of this file reads when it names the delegation anti-patterns.

### 8.11 Related

[DP-02](#4-workflow-dp-02-writing-the-task-brief) supplies the stop rules and budgets this workflow trips and charges; [DP-03](#5-workflow-dp-03-spec-by-contract-for-subtasks) owns the change control a contract defect routes through; [DP-04](#6-workflow-dp-04-integration-checkpoints-and-the-shared-file-policy) supplies the triage buckets and the rollback targets; [DP-05](#7-workflow-dp-05-trust-but-verify-review-of-delegated-output) supplies the verdicts that enter here. The [never-swallow rule](../rules/agent-non-negotiables-catalog.md#r-meta-39) and the [handoff-without-working-note anti-pattern](../references/anti-pattern-gallery.md#ap-33-handoff-without-working-note) are the standing authorities behind steps 7 and 8.
<a id="9-workflow-dp-07-context-passing-briefs-versus-reference-files"></a>

## 9. Workflow DP-07: Context passing: briefs versus reference files

### 9.1 What this workflow is for

Context is the resource delegation spends. The lead's window fills with maps, briefs, returns, verdicts, and dead threads; each subagent's window fills with one brief and whatever it reads. DP-07 is the budget discipline for both sides of that exchange: what travels inline in a brief, what waits in a reference file, what is omitted entirely, and what the lead keeps versus compresses after each event. It answers the question every overloaded lead is actually asking: which of these bytes will ever matter again?

The core distinction is between context needed to act and context useful to consult. Action context - exact paths, verbatim commands, the frozen contract, the return format - belongs in the brief, where it is read at the moment of use. Consultation context - background docs, long specs, prior discussions - belongs in reference files, stamped with their freshness, read on demand. Omission is the third option and the default: most context a lead holds is context about its own decision process, and no subagent needs it.

The lead's own window is the scarcer resource, because the lead is the only agent that must hold all units at once. The rule that keeps it lean is simple and hard: the ledger is the memory, not the transcripts. A returned unit's transcript is fuel; the verdict and its evidence pointers are the residue that persists ([AP-35](../references/anti-pattern-gallery.md#ap-35-context-overload) is the failure mode, and the [context workflows](context-and-session-management.md#5-workflow-cw-03-summarizing-before-context-loss) supply the compaction mechanics this workflow applies at delegation speed).

DP-07 is not a one-time sorting. It runs at every event: when a brief is drafted (DP-02 calls its tree), when a return arrives (DP-05 step 9 compresses it), when a checkpoint closes (DP-04 step 11 records it), and when a session boundary nears (DP-08 will freeze it). This section owns the standing rules those events apply.

### 9.2 Inputs and preconditions

- The default budgets from the [context workflows](context-and-session-management.md#1-3-default-budgets), adapted to the session: how much the lead may hold, how much a brief may weigh, how much a return may carry.
- The brief skeleton (DP-02 section 4.4), whose sections are the bins' destinations.
- A reference-file convention: where stamped context files live, how they are named, and who may edit them.
- The return format (DP-02 section 8), which is also the return envelope's ceiling.
- The ledger format (section 13), which is where compressed knowledge lands.
- The staleness taxonomy from [CW-07](context-and-session-management.md#9-workflow-cw-07-re-read-versus-trust-the-working-note), which decides when a stamped reference must be regenerated rather than trusted.

Without a reference-file convention, "REFERENCE it" has no destination and the bin collapses back into the brief. The convention can be a directory of markdown files, a section of the working note, or even numbered attachments in the dispatch message; what it cannot be is a shrug.

### 9.3 The three bins, priced

| Bin | Carries | Cost when right | Cost when wrong |
| --- | --- | --- | --- |
| INLINE | Exact text needed at the moment of use: commands, signatures, formats, boundaries | Brief grows a few lines the subagent uses immediately | Bloat: brief becomes a repo digest the subagent skims and misses the load-bearing lines |
| REFERENCE | Bulk context consulted on demand, stamped with commit and purpose | Brief stays lean; the subagent reads deeply only where needed | Staleness: unstamped references rot silently and the subagent trusts a ghost |
| OMIT | Everything else, including most of the lead's own reasoning | Both windows stay lean; the ledger holds the residue | A missing load-bearing fact resurfaces as a question, a stall, or a wrong guess |

The pricing explains why omission is the default and inline is the exception: a line's cost is paid by every read of the brief, while its benefit is paid once, at the moment of use. Reference files sit between, and their cost is paid at read time only if the stamp is honest.

### 9.4 The routing decision tree

Run this tree per item of context, per consumer. The same item may route differently for different units.

```text
START: context item X; consumer C (a subagent now, the lead later)
 |
 +-- Q1. Will C need X at the moment it starts working?
 |      |
 |      +-- YES, to act --> INLINE in the brief section that uses it.
 |      |      Verbatim, exact, load-bearing. If it is long, it is
 |      |      probably several items; split them and route each.
 |      +-- NO  --> continue.
 |
 +-- Q2. Will C plausibly need X at some point, on demand?
 |      |
 |      +-- YES, to consult --> REFERENCE file: one purpose line,
 |      |      stamped with the commit it is true at, named so the
 |      |      brief can cite it in one line.
 |      +-- NO  --> continue.
 |
 +-- Q3. Is X about C's task at all, or only about the lead's
 |       decision history?
 |      |
 |      +-- lead's own history --> OMIT from the brief entirely; if
 |      |      it matters later, it belongs in the ledger as a line,
 |      |      not in the subagent's window as paragraphs.
 |      +-- neither --> drop it; deletion is a form of compression.
 |
 +-- Q4. Will X still be true when C reads it?
 |      |
 |      +-- YES or verified --> stamp it with the commit and date.
 |      +-- NO or doubtful --> regenerate on read: the reference says
 |             "re-derive from the tree at read time", or the item
 |             becomes a command in the brief whose output IS the
 |             current truth.
 |
FINISH: every item is in exactly one bin with a consumer and a
        freshness decision; nothing waits in a mental buffer.
```

Q4 is the tree's quiet workhorse. A reference that was true at draft time and false at read time is worse than no reference, because it does not merely omit guidance; it injects a confident falsehood into a fresh session. When in doubt, the item becomes a command: a subagent that runs a command sees the current truth, and the command's output doubles as evidence.

### 9.5 Reference file conventions

A reference file has four properties, and they fit in its header:

```text
REF-04: pagination consumers and their acceptance sets
true at: commit 9c41d7e (branch dp/01, 2025-04-11)
purpose: what UNIT-02 and UNIT-03 each expect from pagination-v1,
         with their per-clause test names
regenerate: if the contract version changes or a consumer re-briefs
```

- One purpose line that says why a reader would open it; a reference without a purpose line is an archive, and archives do not get read, they get hoarded.
- A freshness stamp naming the commit and date the content is true at, plus the condition under which it must be regenerated. The [staleness taxonomy](context-and-session-management.md#9-2-staleness-taxonomy) governs how hard to lean on the stamp.
- A stable name the brief can cite in one line: the citation is "REF-04", not a paragraph describing what is somewhere in some file.
- One owner. The lead writes and revises reference files; subagents may cite them and propose revisions, but subagent edits create forks, and forks are how two units end up consulting two different truths.

The convention's scale is deliberately small: a handful of files per task, each a screen or two. When reference files start multiplying past that, the real problem is usually a decomposition that spreads one topic across several units, and the fix is DP-01, not more paper.

### 9.6 The lead's own budget

The lead's window holds, at steady state, exactly four things: the ledger, the in-flight briefs' key lines, the current checkpoint's battery status, and the next decision to make. Everything else has a bin: transcripts compress to verdict lines, reference detail lives in stamped files, the user's original task restates itself in the ledger's goal line, and the lead's own reasoning survives only as recorded decisions with their rationale ([R-META-41](../rules/agent-non-negotiables-catalog.md#r-meta-41)).

The compression discipline is event-driven, so it does not depend on memory:

| Event | What compresses | Into what |
| --- | --- | --- |
| A unit returns | The full return message and its transcript | One ledger line: verdict, evidence pointers, annotations |
| A checkpoint closes | The battery run and its logs | One line: checkpoint id, result, merges, anomalies |
| A brief is amended | The revision history | One line: revision number, reason, affected sections |
| A failure resolves | The failure's narrative | One line: class, cause, first move, amendment |
| A reference is superseded | The old file's content | A superseded-by note on the old file; content archived by path |

If the lead cannot compress at the event, it compresses at the next checkpoint, and it never lets a raw transcript cross a session boundary. What crosses boundaries is DP-08's checkpoint block, which is built from ledger lines precisely so that it fits.

### 9.7 The return envelope

The return format from DP-02 has a ceiling, and the ceiling is part of the format: a return that cannot be graded in one pass is too large, and the right response is a targeted re-run or a decomposition fix, not a longer review. The working numbers: a return names at most the files it owns, carries one evidence line per claim in the [honest reporting format](../references/evidence-and-verification-methods.md#4-the-honest-reporting-format), and fits on one screen. Evidence lines are the payload; narration is omitted ([AP-02](../references/anti-pattern-gallery.md#ap-02-summary-hallucination) is what narration turns into under pressure).

Subagents enforce the ceiling from their side by the same rule the lead uses: everything the return needs is either produced by a command or located in a file, and both of those are one line each. If a subagent finds itself writing paragraphs to explain a result, the result is probably a deviation, and deviations belong in the deviations field, not in prose.

### 9.8 The steps

1. **Inventory the context per unit before drafting its brief.** List what the unit needs to start, to verify, and to return; list what the lead merely knows. Two lists, kept visibly different.
   - Verify: every item on the subagent list has a consumer moment (start, verify, return) written beside it; items without a moment are OMIT candidates.

2. **Route every item through the section 9.4 tree.** The same item may inline for one unit and reference for another; route per consumer, not globally.
   - Verify: the drafted brief contains no item that fails Q1, and every Q2 item cites a stamped reference by stable name.

3. **Write the reference files before citing them.** A citation to a file that does not exist yet is a hope with a filename.
   - Verify: every REF citation resolves to a file with a purpose line, a stamp, and an owner at the moment the brief is frozen.

4. **Stamp every reference and choose its regeneration rule.** Commit and date at minimum; a regenerate-on condition whenever the content could rot mid-flight.
   - Verify: each stamp names what would falsify it (a contract version, a branch, a migration), which is what makes the stamp checkable rather than decorative.

5. **Set the brief ceiling and count against it.** A brief that will not fit its ceiling is a unit that is too big or a lead that is outsourcing its reading; the fix is decomposition, not compression tricks.
   - Verify: the frozen brief fits the ceiling with its load-bearing lines intact; if compression would remove a verify command or a forbidden file, the brief is wrong, not long.

6. **Compress at the event, not at the crisis.** Apply the section 9.6 table the moment a return lands, a checkpoint closes, or a revision is recorded.
   - Verify: after each event, the lead's window holds ledger lines and pointers, and no raw transcript survives the event uncompressed.

7. **Keep the ledger as the single memory.** Anything the lead might need later is a ledger line before it is anything else; the ledger is what the checkpoint block (DP-08) will be built from.
   - Verify: reconstructing any past decision - a merge, a verdict, an amendment - takes one ledger lookup, not a transcript search.

8. **Enforce the return envelope on arrival.** A return over its ceiling gets a targeted response: name the field that ballooned, request the evidence lines, omit the prose.
   - Verify: accepted returns fit one screen and every claim carries its evidence line; oversized returns are returned with the field named, per DP-05 Q1.

9. **Prune dead threads at each checkpoint.** Dead threads are units parked, questions answered, options rejected: each is a ledger line or nothing.
   - Verify: no parked unit, resolved question, or rejected option still holds a paragraph anywhere in the lead's active window.

10. **Archive by path, never by copy.** When raw material must survive, archive it outside the window and record the path; the path is one token, the content is many.
    - Verify: every archived artifact is reachable from a ledger line by path, and no archive content was duplicated into the window to "keep it handy".

11. **Re-derive rather than re-read when freshness is doubtful.** Where a reference's stamp is stale, the brief's command replaces the reference: run it, see the truth, move on.
    - Verify: any reference consulted mid-flight whose condition fired has been regenerated or replaced by its command before its content was trusted.

12. **Close the loop with the next brief.** Every compression that lost something the subagent needed becomes a line in the next brief; every oversized return sharpens the next envelope; every stale stamp tightens the next regeneration rule.
    - Verify: the ledger's miss-class notes gain one line per event, and the next brief's relevant section cites the note rather than rediscovering it.

### 9.9 A routed brief, condensed

The pagination task's UNIT-02 brief, showing the bins after routing:

```text
INLINE (in the brief itself)
  s1 CONTEXT   web/src/routes/list.tsx current state at 9c41d7e
  s3 PROOF     npm run e2e -- list.spec.ts; 3-page walkthrough green
  s4 OWNED     web/src/routes/list.tsx; web/src/api/pagination.ts
  s4 FORBID    envelope.go (U01), migrations (U06), go.mod (protected)
  s5 CONTRACT  pagination-v1 verbatim (12 lines)
  s7 VERIFY    npm run build; npm run test; npm run e2e -- list.spec.ts
  s8 RETURN    files; evidence per claim; deviations; questions
  s9 STOP      any envelope field mismatch vs contract v1 -> halt

REFERENCE (cited, stamped)
  REF-04 pagination consumers + acceptance sets (true at 9c41d7e)
  REF-02 style: web conventions extract (true at 9c41d7e)

OMIT (lead's own history, held in the ledger instead)
  why the SDK unit exists; the deferred offline-mode debate; the
  rejected offset-based design; U01's dispatch reasoning
```

The three bins cost eleven inline lines, two citation lines, and zero omitted lines in the brief. The omitted items are not lost: they are ledger lines the lead can consult, and they were never the subagent's business. That asymmetry - the subagent gets the map it walks, the lead keeps the map of maps - is the workflow's whole point.

### 9.10 Failure points and repairs

| Failure | Signal | Repair |
| --- | --- | --- |
| Transcript hoarding | The lead re-reads subagent logs to answer its own questions | Compress at the event; ledger lines become the only memory; archive logs by path |
| Stamped reference goes stale | Subagent trusts content a contract bump invalidated | Regenerate on read; move the item to a command in the brief; tighten the stamp's condition |
| Reference without a stamp | Nobody can say when the content was true | Stamp or delete; unstamped references cannot be cited in frozen briefs |
| Brief exceeds its ceiling | Load-bearing lines get skimmed past | Re-decompose the unit; move bulk to references; never drop verify or forbidden lines |
| Lead re-derives instead of trusting the ledger | The same map is rebuilt twice in one session | Trust the ledger line, or amend it once and cite the amendment ([CW-07](context-and-session-management.md#9-workflow-cw-07-re-read-versus-trust-the-working-note)) |
| Return envelope ignored | Reviews take longer than the work they grade | Enforce the ceiling on arrival; request evidence lines, omit prose |
| Omitted load-bearing fact | A stall or wrong guess traces to a missing brief line | Add the line to the next brief; note the miss class; do not re-litigate the omission |
| Reference forks | Two units consult different versions of the same truth | One owner per reference; subagent proposals go through the lead; forks are defects |
| Archive by copy | The same content lives in the window and in an archive | Path only; the copy is deleted; the ledger line cites the path |
| Compression at the crisis | A session boundary arrives with raw transcripts in the window | Compress at events; if already late, freeze per DP-08 and compress there |
| Ledger drift | The ledger says one thing, the tree says another | Reconcile at the next checkpoint; the tree wins, the ledger is amended, the drift is logged |
| Brief as repo digest | Everything inline "to be safe" | Re-run the routing tree per item; inline only what Q1 marks; the safety feeling is the cost |

### 9.11 Exit criteria and artifacts

DP-07 is done, per event, when every routed item sits in exactly one bin with its consumer and freshness decision recorded, and the lead's window holds only the ledger, the in-flight key lines, the battery status, and the next decision. Done for the task when a reader holding only the ledger and the stamped references can reconstruct every decision the lead made - which is precisely the property DP-08's checkpoint block inherits.

The artifacts are the stamped reference files, the compressed ledger, and the archived paths. What does not survive is deliberate: raw transcripts, oversized returns, and the lead's unrecorded reasoning are fuel that has burned, and the discipline of DP-07 is refusing to carry smoke in the tank.

### 9.12 Related

[DP-02](#4-workflow-dp-02-writing-the-task-brief) applies the routing tree at brief time; [DP-05](#7-workflow-dp-05-trust-but-verify-review-of-delegated-output) applies the envelope at return time; [DP-08](#10-workflow-dp-08-session-based-long-tasks-checkpoint-and-restore) applies the freeze at boundary time. The [context workflows](context-and-session-management.md#11-cross-workflow-quick-reference) own the general mechanics - compaction, staleness, budgets, and handoff - and this workflow is their specialization to the lead's side of a parallel program; where the two files overlap, the budget numbers here defer to the budgets there.
<a id="10-workflow-dp-08-session-based-long-tasks-checkpoint-and-restore"></a>

## 10. Workflow DP-08: Session-based long tasks: checkpoint and restore

### 10.1 What this workflow is for

Some delegations outlive the session that started them: the parallel degree is high, the wall-clock is long, the lead's window is finite, or the operator simply closes the laptop. DP-08 is the discipline for stopping a parallel program cleanly and starting it again without re-deriving anything. Its product is the checkpoint block: a small, self-sufficient artifact from which a fresh session - possibly a different lead instance with no shared memory - can resume the program.

The failure DP-08 prevents is the restart-from-zero: a new session that re-reads the repository, re-interviews the briefs, and re-guesses what the parked units were doing, burning a session on reconstruction and getting the reconstruction subtly wrong. The cure is the same principle DP-07 applied inside a session, applied at its edge: the ledger is the memory, the checkpoint block is the memory's snapshot, and nothing important lives only in a window that is about to be discarded.

DP-08 is the delegation-side twin of [CW-04's handoff](context-and-session-management.md#6-workflow-cw-04-multi-session-task-handoff), and the boundary between them is ownership of state. CW-04 hands off one agent's task with a working note; DP-08 freezes a whole program of units with a checkpoint block plus the ledger. Where a lead is delegating, CW-04's note format feeds DP-08's block; where a single agent works alone, CW-04 is enough and DP-08 is idle.

The workflow has two halves. The freeze half runs when a boundary approaches: it stops dispatch, parks or finishes in-flight units at safe states, writes the block, and proves the block restorable with a cold-read test. The restore half runs in the next session: it reads in a fixed order, verifies the environment before trusting any state, resumes conservatively, and closes the loop by recording that a restore happened. Both halves are short; the discipline is doing them at the boundary instead of after it.

### 10.2 Inputs and preconditions

- The ledger, current at the moment of freezing: every unit's state, verdict history, slot assignments, and pair decisions.
- The briefs, all stamped and frozen (DP-02), reachable by path from the ledger.
- The registry and integration history from DP-04: policies, battery baseline, merge commits, checkpoint ids.
- The reference files with their freshness stamps (DP-07), since the next session will lean on them.
- Environment facts the next session cannot infer quickly: branch names, worktree paths, base commits, running services, ports, and anything pinned by hand.
- The escalation and contact context: what was escalated, to whom, and what decision is pending (DP-06), because a pending decision is a restore-time blocker.
- A storage location for the checkpoint block that survives the session: a file in the repository, the working note, or an operator-visible artifact.

The preconditions are mostly DP-07's outputs wearing a boundary costume. A lead that compressed at every event has almost nothing left to do at the boundary; a lead that hoarded has an afternoon of compression ahead and a strong temptation to skip it, which is how restart-from-zero happens anyway.

### 10.3 The boundary decision tree

```text
START: a boundary is possible - window pressure, session limit, wall
       clock, operator availability, or a natural task pause
 |
 +-- Q1. Is the boundary real now, or anticipated within the session?
 |      |
 |      +-- ANTICIPATED --> keep dispatching until the freeze point,
 |      |      but stop dispatching anything that cannot reach a safe
 |      |      state before the boundary (see Q3). Brief new units
 |      |      only if their full flight fits the remaining budget.
 |      +-- REAL NOW (window or session is ending) --> freeze
 |      |      immediately; skip to Q2.
 |
 +-- Q2. Are any units mid-merge or mid-review?
 |      |
 |      +-- YES --> they do not pause: finish the merge with the
 |      |      battery, or finish the verdict. A half-merged unit is
 |      |      the one state DP-08 cannot checkpoint; it is finished
 |      |      or reverted, never suspended (section 10.4).
 |      +-- NO  --> continue.
 |
 +-- Q3. For each in-flight unit, where is its nearest safe state?
 |      |
 |      +-- it can finish before the boundary
 |      |        --> let it finish; review and merge it; its result
 |      |           enters the block as ACCEPTED history.
 |      +-- it cannot finish, but its next checkpoint is close
 |      |        --> park it at the checkpoint: work saved on its
 |      |           branch, brief and annotations intact, state
 |      |           PARKED-AT-CHECKPOINT with the resume pointer.
 |      +-- it is deep in flight with nothing storable
 |      |        --> decide: extend the boundary briefly if the unit
 |      |           is close, or accept the loss and roll back (DP-06
 |      |           section 8.6). Never freeze around unknown state.
 |
 +-- Q4. What must the block hold so a stranger can resume?
 |      |
 |      +-- ledger snapshot; per-unit states with resume pointers;
 |      |      brief and reference paths; registry and battery
 |      |      status; environment map; pending decisions and
 |      |      open questions; the next action per unit.
 |
 +-- Q5. Does the block pass the cold-read test (section 10.6)?
 |      |
 |      +-- YES --> release the session; the block plus the ledger
 |      |           are the program's state on disk.
 |      +-- NO  --> repair the block and re-test; a session is not
 |                  released on an untestable checkpoint.
 |
FINISH: session ends with a tested block; the next session restores
        in the fixed order (section 10.7) and records the restore.
```

Q3 is where most checkpoint damage happens, because units are tempted to run until the window dies mid-edit. The tree's rule is blunt: a unit either reaches a storable state, or its lead decides - consciously, in the ledger - to spend or discard its work. What is forbidden is the silent middle, where the window closes on a unit whose state exists only in a transcript about to be garbage-collected.

Q4 and Q5 are the difference between a checkpoint and a diary. A diary says what happened; a checkpoint says what a stranger must know to continue, and proves it before trusting it.

### 10.4 Safe stopping points and forbidden suspensions

| Unit state | Safe to freeze here? | What the block records |
| --- | --- | --- |
| READY, brief frozen, slot assigned | Yes | Resume pointer: dispatch when its slot opens |
| IN-FLIGHT, near its checkpoint | Yes, after parking at the checkpoint | Branch or worktree path, saved-state note, resume pointer |
| IN-FLIGHT, deep and unstorable | Only by decision | Either "extend boundary" with a time box, or "roll back" with the DP-06 record |
| RETURNED, review complete, verdict recorded | Yes | The verdict and pointers; nothing to resume |
| RETURNED, review not complete | Yes, with care | Resume pointer: review restarts at DP-05 step 1 with the annotations draft |
| MID-MERGE, battery running | No - finish or revert | Not representable; the merge completes before the freeze or is reverted to the last green checkpoint |
| PARKED or ROLLED-BACK | Yes | The terminal record; resume only by a new decision |
| ESCALATED, decision pending | Yes | The escalation record and who owes the decision |

Two rows carry the workflow's warnings. MID-MERGE is forbidden because a suspended merge has no clean "resume": the tree is neither green nor untouched, and the next session inherits an ambiguity it cannot cheaply resolve. The RETURNED-but-unreviewed row is allowed because review is re-enterable - but only if the block says where review stopped, so the next session does not re-review from scratch or, worse, skip it.

### 10.5 The checkpoint block anatomy

The block is short by construction, because it is built from ledger lines and stamped references rather than prose. A block longer than a screen is usually prose where a pointer should be.

```text
CHECKPOINT BLOCK  task: cursor-pagination  id: CP-3
written: 2025-04-12 21:40  by: lead-session (window ending)
goal line: what the whole task delivers, one sentence, verbatim from
           the ledger's goal entry
UNITS
  U01 ACCEPTED  merged 9c41d7e  battery green at R-3  (nothing to resume)
  U02 IN-FLIGHT PARKED-AT-CHECKPOINT  branch dp/02, saved after cursor
      UI pass; resume: re-fly with annotation A-3 (expired-cursor state)
  U03 IN-FLIGHT PARKED-AT-CHECKPOINT  worktree wt-03; resume: SDK parser
      tests for expired-cursor; brief unchanged
  U04 ESCALATED decision pending with task owner (see ESCALATIONS)
  U05 READY brief frozen  resume: dispatch after U06's merge
  U06 IN-FLIGHT PARKED-AT-CHECKPOINT  branch dp/06, migration drafted;
      resume: run migrate.sh against scratch DB, then battery
REGISTRY: pagination-v1 contract frozen; envelope.go under CONTRACT;
          go.mod PROTECTED; no partitions active
BATTERY: baseline green at 9c41d7e; last global run green at CP-2;
         commands and expected outputs in REF-06
ENVIRONMENT: worktrees wt-03 (path), branches dp/02, dp/06; scratch DB
         events_scratch on port 5433; no services left running
REFERENCES: REF-02, REF-04, REF-06 (all stamped at 9c41d7e; REF-04 must
         be regenerated if the contract version changes)
ESCALATIONS: U04 backfill decision owed by 2025-04-13 (record EP-1)
OPEN QUESTIONS: none pending that block a resume
NEXT ACTIONS: one line per unit, in dispatch order, with slot rules
RESTORE ORDER: section 10.7 of workflows/delegation-and-parallelism.md
```

Three fields are the ones leads omit and restores miss. The environment map, because branch names and scratch databases are invisible to a fresh session and expensive to rediscover. The escalations field, because a pending decision is a resume blocker that looks like nothing from inside the tree. And the restore-order pointer, because the next session should follow a fixed order, not improvise its reading.

### 10.6 The cold-read test

The cold-read test is the block's proof of restorability, run before the session is released. It simulates the next session's start with the materials at hand:

1. Put the current window out of reach: a fresh context, a printout, or simply an honest refusal to use memory beyond the block and the ledger.
2. Answer four questions using only the block, the ledger, and the paths it cites: What is this task and its goal? What state is every unit in? What is the next action per unit? What would block a resume?
3. For each question the block cannot answer, the block is repaired - usually by moving a fact from the lead's head into a field, or by adding the path where the fact lives.
4. Time-box the test: if it takes more than a few minutes, the block is too thin or the ledger too stale, and both get fixed before release.

The test is cheap because DP-07 did the compression at the events; it is expensive exactly when that discipline was skipped, which is a useful signal rather than a nuisance. A lead that dreads the cold-read test is being shown the bill for hoarding.

### 10.7 The restore order

The next session reads in a fixed order, and the order matters because each step validates the assumptions of the next:

1. Read the checkpoint block; it names everything else.
2. Read the ledger snapshot it points to; reconcile any state the block summarized.
3. Verify the environment before trusting any state: branches and worktrees exist, the scratch database is up, the base commits are reachable. A missing branch is a finding, not a footnote.
4. Re-run the battery baseline on the tree as it stands; green means the recorded history matches the tree, red means the freeze was late or something moved - reconcile before dispatch.
5. Read the stamped references the block cites, checking each stamp against what changed since the freeze.
6. Review pending escalations and decisions; a resume that ignores a owed decision will rediscover it mid-flight as a stall.
7. Resume conservatively: first one unit whose state is fully described, verify its flight matches the block's expectations, then open the remaining slots per the block's dispatch order.
8. Record the restore in the ledger: checkpoint id restored, environment verified, first unit re-flown. The restore is an event, and events compress to lines.
9. Retire the block: after the restore, the ledger is live again and the block becomes history; a stale block left beside a live ledger is a fork waiting to be consulted.

The order's point is verification before trust. The block was true when written; the tree may have moved since, and step 4 is the handshake that finds out before the first dispatch, not after the first surprise.

### 10.8 The steps

1. **Detect the boundary early enough to choose, not react.** Window pressure, session limits, wall-clock budgets, and operator availability are anticipated where possible; a boundary chosen is a freeze, a boundary suffered is a loss.
   - Verify: the ledger carries the boundary decision (freeze point and time) before any parking begins.

2. **Stop dispatch at the freeze point.** No new unit starts unless its full flight fits the remaining budget; briefing is allowed, dispatching is gated.
   - Verify: the in-flight set at freeze time matches the units the tree in section 10.3 marked finishable or parkable.

3. **Walk each in-flight unit to its nearest safe state.** Finish, park at checkpoint, or consciously spend or discard per Q3; record the choice per unit.
   - Verify: no unit is suspended in an unstorable state; the MID-MERGE row of section 10.4 is empty at freeze.

4. **Complete or revert anything mid-merge or mid-review.** Merges finish with the battery or revert to the last green checkpoint; reviews either complete with a verdict or park with a stated resume point.
   - Verify: every unit at freeze has a ledger state from the table in section 10.4, with nothing hovering.

5. **Write the checkpoint block from the ledger, not from memory.** Every field is a pointer or a line: units, registry, battery, environment, references, escalations, questions, next actions.
   - Verify: the block cites paths for everything bulky; no field contains content that lives elsewhere in full.

6. **Run the cold-read test and repair what it finds.** The test's four questions are answered from the block alone; misses become block repairs, not footnote promises.
   - Verify: the test is passed immediately before release, and its repairs are visible in the block's final text.

7. **Release the session.** The block plus the ledger are the state on disk; nothing else is owed to the next session.
   - Verify: the release note (one ledger line) records the checkpoint id and the freeze time.

8. **Restore in the fixed order, verifying before trusting.** Block, ledger, environment, battery baseline, references, escalations - then dispatch.
   - Verify: each restore step's check is recorded; the battery baseline is green before the first re-dispatch.

9. **Resume conservatively.** One unit first, chosen because its state is fully described; verify its flight matches the block; then open the rest.
   - Verify: the first re-flown unit's early behavior matches its resume pointer; a mismatch is a reconcile-before-continue event.

10. **Record the restore and retire the block.** The restore is a ledger event; the block moves to history the moment the ledger is live again.
    - Verify: the ledger carries the restore line, and no subsequent decision cites the stale block as if it were current.

11. **Close the loop back into the process.** Whatever the cold-read test caught, the restore order had to reconcile, or the conservative resume surfaced - each becomes a standing improvement: a field added to the block anatomy, a step added to the restore order, or a parking discipline tightened.
    - Verify: the ledger's miss-class notes gain one line per boundary, and the next block's anatomy differs accordingly.

12. **At task end, write the final block as the handoff artifact.** The last checkpoint is not for resuming but for the record: final states, accepted merges, failure history, and where every artifact lives.
    - Verify: the final block passes the same cold-read test with a fifth question: what did this task deliver, and where does each deliverable live?

### 10.9 A restore, narrated

The next morning. The lead's session is fresh and holds nothing but the task pointer.

```text
RESTORE  CP-3  task: cursor-pagination
 1. block read            units, registry, battery, env, next actions
 2. ledger reconciled     states match; no divergence found
 3. environment verified  dp/02 and dp/06 exist; wt-03 present;
                          events_scratch up on 5433
 4. battery baseline      green on current tree (HEAD 9c41d7e) - history
                          and tree agree; safe to trust the block
 5. references            REF-02, REF-04, REF-06 stamps all at 9c41d7e;
                          contract version unchanged; stamps hold
 6. escalations           EP-1 still owed (deadline today); U04 stays
                          parked; dispatch order skips U04
 7. conservative resume   U06 first (fully described): migrate.sh against
                          scratch DB -> passes; battery green; U06 flight
                          matches resume pointer; slots open for U02,
                          U03, U05 per dispatch order
 8. record                ledger line: CP-3 restored, env verified,
                          U06 re-flown at 09:12
 9. block retired         CP-3 -> history; ledger live
```

Eleven minutes, no re-derivation, one decision (U06 first) made deliberately rather than inherited. The alternative - reading the repository to reconstruct what the block already knew - would have cost the morning and gotten the registry subtly wrong.

### 10.10 Failure points and repairs

| Failure | Signal | Repair |
| --- | --- | --- |
| Checkpoint theater | A block exists but fails the cold-read test | Repair the block before release; the test is the release gate, not a formality |
| Freeze around a mid-merge | The next session inherits a half-merged tree | Finish or revert now; reconcile with the last green checkpoint; never resume across it |
| Units die mid-edit | Work existed only in a window that closed | Roll back per DP-06; tighten Q3 parking; the loss is the tuition for the discipline |
| Environment map omitted | Fresh session cannot find branches or the scratch DB | Add the field; rediscover once, record forever after |
| Restore trusts the block blindly | Battery baseline red on the current tree | Reconcile before dispatch: the tree moved or the freeze was late; find out which |
| Stale block consulted after restore | Decisions cite CP-n after the ledger is live | Retire the block at restore; it is history from that moment |
| Conservative resume skipped | Five units re-flown at once; surprises multiply | Re-fly one fully described unit first; verify, then open slots |
| Pending escalation ignored | Resume stalls mid-flight on the owed decision | Escalations are read at step 6; a owed decision blocks the units that need it |
| Block written from memory | Fields contradict the ledger | Rebuild from the ledger; the block is a pointer document, not a retelling |
| Cold-read test skipped | The next session discovers the gaps | Run it before release, always; a skipped test is discovered as a lost morning |
| Ledger and block diverge | Two documents disagree about a unit's state | The ledger wins; amend or supersede the block; log the divergence |
| Boundary suffered, not chosen | Window ends during dispatch with no freeze | Salvage per the tree (finish, park, or discard per unit), then rebuild the block; note the trigger that was missed |

### 10.11 Exit criteria and artifacts

DP-08 is done per boundary when the block is written from the ledger, passes the cold-read test immediately before release, and the session's last ledger line records the freeze. Done per restore when the environment and battery are verified before dispatch, the conservative resume matched the block's expectations, and the restore is a recorded event with the block retired.

The artifacts are the checkpoint block, the restore record, and the improved anatomy that each boundary feeds back into the next block. Across a long task the sequence of blocks is the program's biography: each one short, each one testable, none of them asked to remember what the ledger already remembers.

### 10.12 Related

[DP-07](#9-workflow-dp-07-context-passing-briefs-versus-reference-files) supplies the compression that makes blocks small; [DP-04](#6-workflow-dp-04-integration-checkpoints-and-the-shared-file-policy) supplies the registry and battery status the block points to; [DP-06](#8-workflow-dp-06-failure-handling-retry-rollback-escalation) supplies the rollback and escalation records the block cites; [DP-01](#3-workflow-dp-01-the-parallelize-or-serialize-decision) step 7 wrote the first artifact this workflow freezes. The [handoff workflow](context-and-session-management.md#6-workflow-cw-04-multi-session-task-handoff) and the [handoff-without-working-note anti-pattern](../references/anti-pattern-gallery.md#ap-33-handoff-without-working-note) are the single-agent twin and its failure mode; DP-08 is the same discipline for a program of units.
<a id="11-cross-workflow-quick-reference"></a>

## 11. Cross-workflow quick reference

This section compresses the eight workflows into tables a lead can consult mid-flight, when there is no time to reread a section and the decision is needed now. Each line is a pointer, not a substitute: the table says which workflow owns the moment and what its decisive rule is, and the workflow says the rest.

### 11.1 The one-line rule per workflow

| Workflow | It decides | The one-line rule |
| --- | --- | --- |
| DP-01 | whether work splits at all | Split only pairs that pass the independence test; everything else sequences, inlines, or stays whole |
| DP-02 | what the subagent knows | Inline what is needed to act, reference what is useful to consult, omit the rest - then adversarially reread |
| DP-03 | what shared surfaces mean | Freeze the surface before flight; the only legal change is a version bump with re-briefs |
| DP-04 | when units meet the tree | One merge at a time behind a green battery, and every contested file under exactly one policy |
| DP-05 | whether work is accepted | Accept on re-run evidence, return on annotations, reject on findings - never on prose |
| DP-06 | what failure costs | Classify first, one variable per retry, roll back clean, escalate with the record |
| DP-07 | where context lives | The ledger is the memory; briefs carry action context; references carry bulk, stamped |
| DP-08 | how the program pauses | Freeze at safe states only, prove the block restorable, restore with verification before trust |

### 11.2 Situation-to-workflow routing

| Situation | Route | First move |
| --- | --- | --- |
| A task arrives and looks splittable | DP-01 | Map candidate units and run the pair tests before writing any brief |
| Two units would share an interface | DP-03 | Draft, freeze, stamp, and cite the contract before either brief ships |
| Two units would share a file | DP-04 Q1 | Partition, sequence, contract, or inline - in that order, recorded in the registry |
| A unit is ready to dispatch | DP-02 | The brief passes the four questions and the adversarial pass, then waits for its slot |
| The brief will not fit its ceiling | DP-07, then DP-01 | Route bulk to stamped references; if it still bloats, re-decompose the unit |
| A unit returns | DP-05 | Parse against the return format, classify the evidence, re-run the core commands |
| The battery goes red after a merge | DP-04 Q2 | Attribute to unit, contract, or environment within one checkpoint |
| A unit stalls or fails twice identically | DP-06 | Change the document or roll back; a third identical attempt is forbidden |
| A unit halts on a stop rule | DP-06 | Treat the halt as the protocol working; classify and route, never punish the tripwire |
| A return is oversized or prose-heavy | DP-05, DP-07 | Return it citing the envelope; accept evidence lines, omit narration |
| The lead's window is filling | DP-07 | Compress at the event; the ledger line replaces the transcript |
| A session boundary is near | DP-08 | Stop dispatch, park units at safe states, write and test the checkpoint block |
| A fresh session inherits a live program | DP-08 restore | Block, ledger, environment, battery - verify each before trusting, then dispatch |
| Someone asks to delegate one tiny edit | DP-01 Q4 | Inline it; coordination that exceeds the work is not delegation, it is overhead |

### 11.3 The two minimal paths

The single-unit path - most delegations are this one, and the full eight-workflow ceremony is not required:

1. DP-01: run the independence test; a single unit against the lead's own work needs no pair table.
2. DP-02: write the brief against the skeleton; add a DP-03 block only if a shared surface exists.
3. Dispatch when the brief is frozen and the lead's review time is reserved.
4. DP-05: grade the return - format, evidence classes, re-run, diff, verdict.
5. DP-04: merge behind the battery, one unit, one merge commit.
6. Close the ledger line with the verdict and its pointers; compress per DP-07.

The multi-unit path - the full program, in dispatch order:

1. Read enough of the tree to name real files (CW-01); decomposition from priors is a defect factory.
2. DP-01: decompose, run every pair test, set the parallel degree, sketch the integration plan.
3. DP-03: freeze every contract the pair tests demand; stamp and cite them.
4. DP-02: write briefs against the skeleton, queue them DISPATCHABLE, and cap the in-flight count at the degree.
5. Dispatch per DP-04's slot schedule; briefs wait for slots, never the reverse.
6. DP-04: run the rolling checkpoints - one merge at a time behind the green battery, registry kept current.
7. DP-05: grade every return on evidence; verdicts land in the ledger with pointers.
8. DP-06: classify every failure; repair the document before retrying the unit.
9. DP-07: compress at every event; the lead's window holds the ledger and the next decision.
10. DP-08: at each boundary, freeze at safe states, test the block, restore with verification.
11. Close with the pre-review global checkpoint, the final DP-05 pass, and the final block as the task's record.

### 11.4 Ledger states and the workflows that move them

| State | Entered by | Left by |
| --- | --- | --- |
| READY | DP-01 decomposition; brief drafted | DP-02 completion |
| DISPATCHABLE | DP-02 step 10 (frozen brief, named slot) | Dispatch when the slot opens |
| IN-FLIGHT | Dispatch | The unit's return, or a DP-06 park |
| RETURNED | Arrival of the report | DP-05 verdict |
| ACCEPTED | DP-05 verdict | DP-04 merge |
| MERGED | DP-04 rolling checkpoint | The pre-review global checkpoint |
| REJECTED | DP-05 verdict | DP-06 routing (re-brief, rollback, or park) |
| PARKED | DP-06 budget or DP-08 freeze | A deliberate re-fly decision |
| ROLLED-BACK | DP-06 rollback | A re-brief or a decomposition revision |
| ESCALATED | DP-06 escalation | The owed decision arriving |

The state list is also the audit trail's grammar: every workflow's exit criteria are phrased as states reached, and a ledger where a unit's state cannot be read at a glance is a ledger that has stopped doing its job. A state that lingers without a left-by transition is an orphan, and orphans are section 12's eleventh entry.

### 11.5 Where the rest lives

The rule-level authorities live elsewhere and are cited, not restated, throughout: the [non-negotiables catalog](../rules/agent-non-negotiables-catalog.md#1-how-to-use-this-catalog) for what must be true of any agent's work, the [quality gates](../quality-gates.md) for the definition-to-release sequence a delegated task still passes through, the [anti-pattern gallery](../references/anti-pattern-gallery.md) for the failure taxonomy, the [evidence reference](../references/evidence-and-verification-methods.md#1-purpose-scope-and-the-life-of-a-claim) for what settles a claim, and the [context workflows](context-and-session-management.md#1-scope-vocabulary-and-budgets) for the budget arithmetic this file borrows. When this file and an authority disagree, the authority wins and this file's line should be read as the delegation-side adaptation of it.

<a id="12-delegation-specific-anti-patterns"></a>

## 12. Delegation-specific anti-patterns

The [gallery](../references/anti-pattern-gallery.md) owns the general failure modes of agent work; this section owns the ones that belong to the lead's half of the pattern. Each entry names the symptom, the reason it keeps happening, its cost, and the repair that already exists somewhere in the workflows above - because none of these is exotic, and every one of them is a workflow's failure point wearing a confident expression.

### 12.1 Decomposition theater

- Symptom: units that look thin, cite each other constantly, and only work when recombined; the parallel degree is high and the integration load is higher.
- Why it happens: parallelism reads as competence, and splitting is easier than sequencing.
- Cost: the merge phase costs more than the work saved, and every pair test that was skipped returns as a conflict.
- Repair: DP-01 Q4 and the recombine rule - parallelism is a tool; a decomposition that needs its own parts to work is one unit.

### 12.2 The brief that assumes the lead's brain

- Symptom: briefs full of "our usual approach" and "the obvious place"; the subagent guesses, stalls, or invents.
- Why it happens: the lead wrote the brief after a day in the tree and forgot what a cold start feels like.
- Cost: a round trip per ambiguity, and invention where the lead wanted obedience.
- Repair: DP-02's adversarial pass - a stranger's questions are the defect list; the [generic-output](../references/anti-pattern-gallery.md#ap-14-generic-output) failure is the downstream signature.

### 12.3 Contract after code

- Symptom: the interface is described as whatever the first unit built; the second unit inherits the accidents.
- Why it happens: freezing feels slow, and the first unit was dispatchable right now.
- Cost: rework on the second unit and a silent API the third unit discovers by crashing.
- Repair: DP-03's ordering - contract, freeze, briefs, dispatch; late contracts are post-hoc descriptions, not agreements.

### 12.4 The merge-at-the-end cliff

- Symptom: "we will integrate when everything lands", followed by a week of attribution puzzles.
- Why it happens: checkpoints feel like interruptions; the cliff feels like a single event.
- Cost: simultaneous cross-unit surprises, unattributable reds, and a fix for one unit that invalidates another.
- Repair: DP-04's rolling checkpoint - one merge at a time behind a green battery, which turns puzzles into entries.

### 12.5 The fluent summary accepted

- Symptom: verdicts recorded on tone; "all checks pass" with no command attached.
- Why it happens: the report is well-written and the lead is at the end of its window.
- Cost: [false verification](../references/anti-pattern-gallery.md#ap-03-verification-claimed-without-running) enters the tree with a delegation badge on it.
- Repair: DP-05's evidence classes - class C settles nothing, and the re-run is non-optional for core claims.

### 12.6 The self-grading subagent

- Symptom: the unit ran its own acceptance set and reports it green; the lead never re-runs anything.
- Why it happens: re-running feels redundant when the log looks complete.
- Cost: environment mismatch and misreporting are invisible until integration finds them.
- Repair: DP-05 step 3 - the upgrade path from B to A is one command, and its absence is the finding.

### 12.7 Shared-file optimism

- Symptom: two units own adjacent code and the registry row is missing because "they probably will not touch the same lines".
- Why it happens: the collision is probabilistic in the lead's head and deterministic in the tree.
- Cost: a mid-flight conflict that costs a park, a rollback, or a silent overwrite.
- Repair: DP-04's registry - the intersection of owned sets is either empty or under a policy; optimism is not a policy.

### 12.8 Degree inflation

- Symptom: eight units in flight, reviews skimmed, verdicts arriving in single words.
- Why it happens: the degree was set by how many workers exist, not by how much the lead can review.
- Cost: DP-05 degrades quietly, and each skimmed review is an unreviewed unit with extra steps.
- Repair: DP-01 step 4 - the degree is the lead's review capacity; excess units wait as READY, not IN-FLIGHT.

### 12.9 Retry thrash

- Symptom: the same dispatch, the same failure, three times; the brief never changed.
- Why it happens: effort feels like progress, and classification feels like delay.
- Cost: three round trips to re-learn one fact, and a unit budget spent on a document defect.
- Repair: DP-06's rules - one variable per retry, two maximum, then the document or the decomposition changes.

### 12.10 Context hoarding

- Symptom: the lead re-reads transcripts to answer its own questions; the window fills with smoke instead of signal.
- Why it happens: compression feels like loss, and the transcript is right there.
- Cost: [context overload](../references/anti-pattern-gallery.md#ap-35-context-overload), degraded decisions, and a checkpoint block nobody can write from memory.
- Repair: DP-07's event-driven compression - the ledger is the memory; transcripts are fuel.

### 12.11 Orphan units

- Symptom: a unit was dispatched and nothing in the ledger says what happened to it; its slot is occupied by memory instead of a state.
- Why it happens: the return never arrived, or arrived and was never graded, and no state machine caught it.
- Cost: a slot leaked, a verdict missing, and work possibly merged that no one accepted.
- Repair: section 11.4's states - every unit is in exactly one state with a left-by transition; orphans are found by reading the ledger, not remembered.

### 12.12 Silent contract drift

- Symptom: a shared surface changed mid-flight without a version bump; one unit rebased on the new shape, others did not.
- Why it happens: the change was small, local, and urgent, which is the exact profile of every contract break.
- Cost: a cross-unit battery failure at best; at worst, two units shipping against two different truths.
- Repair: DP-03's change control and DP-06's rollback class - contract-surface changes trace to bumps or they are defects.

### 12.13 Escalation avoidance

- Symptom: the lead burns a session pushing a unit past a blocker that a one-line question would have settled.
- Why it happens: escalation reads as failure, and the record feels like paperwork.
- Cost: the operator learns about the problem at the deadline instead of at the decision point.
- Repair: DP-06's Q4 and the four-field record - escalation is buying a decision with a complete record, and it is cheap exactly when it is early.

### 12.14 Checkpoint theater

- Symptom: a checkpoint block exists, looks formal, and fails the cold-read test the moment a fresh session opens it.
- Why it happens: the block was written as a diary of the session rather than a resume pointer for a stranger.
- Cost: restart-from-zero with extra steps, and confidence that was never load-bearing.
- Repair: DP-08's test-before-release - the block is not done when written; it is done when a stranger can act on it.

### 12.15 The skipped adversarial pass

- Symptom: briefs ship as drafts; ambiguity surfaces mid-flight as a question storm; amendments arrive as chat messages.
- Why it happens: the brief read fine to its author, and authors are the last audience who can judge a brief.
- Cost: one round trip per miss, and a revision trail nobody records.
- Repair: DP-02 step 9 - the stranger's zero-questions standard, plus recorded revisions after freeze; the pass is the cheapest review in the whole file.

None of these fifteen requires a novel tool or a new rule; each is a workflow's step skipped at the moment skipping felt free. That is the pattern worth internalizing: delegation failures are rarely exotic, they are the same few omissions wearing different tasks, and the workflows above are the checklist that catches them while they are still cheap.
<a id="13-closing-the-delegation-ledger"></a>

## 13. Closing: the delegation ledger

### 13.1 The ledger is the program's memory

Everything in this file converges on one artifact. DP-01 writes the decomposition into it, DP-02 flips units to DISPATCHABLE against it, DP-04 records merges and battery results in it, DP-05 writes verdicts into it, DP-06 records failures and terminal states in it, DP-07 compresses every event into it, and DP-08 freezes it, restores from it, and retires blocks against it. The ledger is not bookkeeping around the workflows; it is the state of the program, and the workflows are the only legal transitions between its states.

This closing section defines the ledger precisely, because "a running table" is not precise enough to survive a busy session. The definition covers the columns, the states, the update discipline, and the habits that keep it honest. A lead that follows this section can hand the ledger to a fresh session - which is the whole test, and the same test DP-08 applies to checkpoint blocks.

The ledger earns its keep by being boring. It has no narrative, no rationale essays, no history of what the lead considered and rejected; those live in decision records and in the compressed residue of DP-07. What it has is one line per unit per event, in a fixed shape, readable at a glance, and sufficient to reconstruct the program without reading anything else. When the lead feels the itch to explain something in the ledger, the explanation belongs in a decision record ([R-META-41](../rules/agent-non-negotiables-catalog.md#r-meta-41)) and the ledger gets the pointer.

The final discipline is the update reflex: an event happens, the ledger line changes, then the lead thinks. Not after the next dispatch, not at the end of the day, not when the window fills. The ledger that lags is a diary, and diaries are what DP-08's cold-read test exists to catch.

### 13.2 The columns

A ledger line is one unit's current truth. The columns are fixed so that any line, from any task, reads the same way:

| Column | Content | Written by |
| --- | --- | --- |
| UNIT | The unit id, stable for the life of the task | DP-01 |
| GOAL | One sentence: what exists when the unit is done | DP-01, restated verbatim in the brief |
| OWNED | The exhaustive file set the unit may write | DP-01, mirrored in the brief |
| PAIR | The pair decisions that involve this unit: independent, contract-frozen, partitioned, sequenced | DP-01, amended by DP-03 and DP-04 |
| CONTRACT | The version of every contract the unit cites | DP-03 |
| BRIEF | Path to the frozen brief, plus revision number | DP-02 |
| BASE | The commit the unit started from | DP-02 |
| STATE | The unit's current state (section 13.3) | All workflows, by transition |
| SLOT | Which checkpoint the unit delivers into, and its dispatch order | DP-04 |
| MERGE | The merge commit and the battery result that admitted it | DP-04 |
| VERDICT | The DP-05 verdict with its evidence pointers | DP-05 |
| HISTORY | One line per event: revision, failure, retry, park, restore | DP-06, DP-07, DP-08 |

Three columns do the heavy lifting and are the ones that rot first. PAIR is where decomposition decisions live, and a stale PAIR column means the registry and the briefs have drifted from the plan. HISTORY is where failures and amendments accumulate, and it is the column the post-mortem read and the thrash detector both consume. VERDICT is where review lands, and a verdict without pointers is an opinion with a job title.

The columns are also the ledger's defense against its main failure mode, which is becoming prose. If a line cannot be filled from the columns, the missing fact belongs in a referenced document, not in a paragraph inside the cell.

### 13.3 What each state's line must show

Section 11.4 lists the states and their transitions. This table says what a reviewer of the ledger must be able to check in each state, so that the state is a claim with content rather than a label:

| State | The line must show | The check |
| --- | --- | --- |
| READY | Goal, owned set, pair decisions | Owned set covers its share of the surface; no pair undecided |
| DISPATCHABLE | Brief path, revision, base commit, slot | Brief frozen, adversarial pass recorded, slot open |
| IN-FLIGHT | Slot, dispatch time, stop rules live | In-flight count within the stated degree |
| RETURNED | Arrival time, return format complete | Format fields present; verdict pending, not implied |
| ACCEPTED | Evidence pointers for core claims | Every core claim class A or deliberately downgraded |
| MERGED | Merge commit, battery result, checkpoint id | One merge per unit; battery green at that merge |
| REJECTED | The finding verbatim, route taken | Finding cites command, expected, observed |
| PARKED | Park reason, budget state, resume condition | A named re-fly or drop decision exists |
| ROLLED-BACK | Target commit, post-rollback battery, survivors | Battery green at target; survivors reachable by path |
| ESCALATED | The four-field record, who owes the decision, by when | Record complete; the blockage is a decision, not effort |

The table's discipline is the difference between a ledger and a status page. A status page says a unit is ACCEPTED; a ledger shows the commands whose output made that word true, and shows them to anyone who reads the line.

### 13.4 The update discipline

1. One event, one line, immediately: dispatch, return, verdict, merge, failure, amendment, freeze, restore - each is a line written when it happens.
2. Lines are append-only in HISTORY and current in STATE; history is never edited, because edited history is how thrash hides.
3. Every pointer must resolve at read time: brief paths, contract versions, merge commits, escalation records. A dead pointer is a defect logged like any other.
4. Evidence pointers name command and output, per the [honest reporting format](../references/evidence-and-verification-methods.md#4-the-honest-reporting-format); "passed" is not a pointer.
5. Revisions are numbered and reasoned in one line; a brief amended without a revision line is a brief that was never frozen.
6. Failures carry their class (section 8.3) and their upstream amendment; a closed failure with no amendment is a repeated failure.
7. Slots are shown, not implied: which checkpoint, which order, and whether the degree permits the dispatch.
8. The in-flight count is arithmetic, not aspiration: it equals the number of IN-FLIGHT lines, and the degree is a ceiling the lead set in DP-01.
9. Compression happens into the ledger, from DP-07's event table; raw transcripts cross no event uncompressed.
10. The ledger is the checkpoint block's source (DP-08); a block that contradicts the ledger is rebuilt from the ledger, and the divergence is logged.
11. Orphans are found by reading: a unit whose state has not moved across two checkpoints without a recorded reason is a finding, not a background fact.
12. At task end, the last line of every unit is terminal - ACCEPTED with its merge, or a terminal DP-06 state - and the final block summarizes the columns, not the story.

The discipline's cost is a minute per event; its benefit is that every question a lead, a reviewer, or a next session asks about the program is a lookup instead of an investigation. The discipline's failure mode is equally arithmetic: skip the reflex three times and the ledger is a stale diary, and every downstream workflow that trusts it inherits the staleness.

### 13.5 A full ledger snapshot

One screen of a real program, mid-flight, exactly as the columns above produce it:

```text
LEDGER  task: cursor-pagination  base: 9c41d7e  degree: 3  date: 2025-04-12
UNIT  STATE        SLOT   BRIEF        CONTRACT      VERDICT / NOTES
U01   MERGED       R-3    b/u01.md@2   pag-v1        ACCEPTED; ev: r3 battery,
                                                    spot re-run pag-3-pages
      merge 9c41d7e | battery green 11/11 contract tests | hist: 1 rev
U02   IN-FLIGHT    R-4    b/u02.md@3   pag-v1        -  (flight 2 of 3)
      hist: rev 3 (added expired-cursor stop rule after CP-2 finding)
U03   IN-FLIGHT    R-4    b/u03.md@1   pag-v1        -  (flight 1 of 3)
      hist: none
U04   ESCALATED    held   b/u04.md@2   pag-v1        -  (EP-1 pending)
      hist: 2 retries (one variable each) | class: contract defect |
      amendment owed: backfill rule for cursor column | decision by 04-13
U05   READY        R-5    b/u05.md@1   -             -
      waits: dispatch after U06 merges | pair: sequenced behind U06
U06   IN-FLIGHT    R-5    b/u06.md@1   -             -  (flight 3 of 3)
      hist: 1 failure (scratch DB missing) | class: environment |
      no unit charge | re-flown 09:12
U07   READY        -      (brief drafting)  -         -
U08   ROLLED-BACK  -      b/u08.md@1   -             REJECTED; finding:
      wrong-base drift | target 9c41d7e | battery green at target |
      survivors: brief + evidence by path | route: re-brief, READY next

REGISTRY: envelope.go CONTRACT (pag-v1) | go.mod PROTECTED |
          migrations/0007 SEQUENCE (U06 -> U05) | no partitions active
BATTERY: baseline green 9c41d7e | last global green CP-2 |
         last rolling green R-3 | commands in REF-06
IN-FLIGHT: 3 (U02, U03, U06) within degree 3 | next dispatch: none
           until R-4 slot opens (U03 first by order)
```

The snapshot answers, in one read: what is running, what is waiting, what failed and what it cost, what is owed to whom, and what may be dispatched next. It contains no prose except where a finding had to be quoted verbatim, and every pointer it names - briefs, contracts, battery logs, the escalation record - resolves to a document a fresh session can open.

### 13.6 The five non-negotiables, as ledger habits

Section 1.3 states the lead's commitments; here they are as observable ledger behavior, because a commitment that never reaches the ledger is a mood:

1. **Decompose against a map, not a guess** appears as PAIR and OWNED columns filled from the tree, with the reading-order workflow's output cited before DISPATCHABLE exists anywhere in the ledger.
2. **One unit, one owner, one contract** appears as exactly one owner per owned set, one brief path per unit, and a CONTRACT column that names a version wherever a PAIR decision says contract-frozen.
3. **Trust is a protocol** appears as VERDICT cells holding pointers, never impressions, and every ACCEPTED line surviving the check column of section 13.3.
4. **The lead's context stays lean** appears as HISTORY lines that compress instead of narrate, and an in-flight count that the degree actually caps.
5. **Failure is scheduled** appears as failure lines with classes, budgets, and upstream amendments, and a HISTORY column in which thrash would be visible the moment it began.

A reviewer who can read those five habits out of the ledger is looking at delegation that works; a reviewer who cannot is looking at the section 12 catalog in progress.

### 13.7 The integration and failure history

Two ledgers-within-the-ledger deserve their own habit lines, because they are the ones read after the fact:

| Record | One line contains | Read for |
| --- | --- | --- |
| Rolling checkpoint | id, merges, battery result, anomalies, buckets | When integration history must answer for a defect |
| Failure | class, cause, first move, outcome, amendment | When the same class recurs and the pattern must be named |

The integration history reconstructs the program's merges in order, which is what a bisect, an audit, or a restore needs; the failure history reconstructs its repairs, which is what a post-mortem and the next brief need. Both are append-only, both compress to lines, and both are what makes the ledger worth keeping even after every unit is terminal.

### 13.8 What the ledger is not

The ledger is not a plan document: plans live in the decomposition and the briefs, and the ledger records what happened to them. It is not a decision record: rationale lives with [R-META-41](../rules/agent-non-negotiables-catalog.md#r-meta-41), and the ledger carries the pointer. It is not a transcript: DP-07 exists precisely so that the ledger never becomes one. And it is not optional: a delegation run without a ledger is a delegation that cannot be reviewed, restored, or improved, because none of those verbs has a surface to act on.

The ledger's size is its own check. For a task with eight units and a dozen events, the whole thing is one screen; when it grows past two, either the task has grown past its decomposition or the compression discipline has slipped, and both are findings.

### 13.9 Reading order for a lead inheriting a live program

1. The checkpoint block, if one exists; it names everything else.
2. The ledger's header: task, base commit, degree, date.
3. Every unit's STATE cell; the in-flight count and the degree are the first reconciliations.
4. The REGISTRY and BATTERY blocks; policies and the last green line are what the tree is currently promised to honor.
5. ESCALATIONS and pending decisions; these block before anything else can proceed.
6. The HISTORY column of any unit whose state will change next; the recent events decide the next move.
7. The briefs and contracts that the next dispatch will cite; stamped, versioned, and current.
8. The reference files the briefs cite, stamps checked against what changed since the freeze.
9. Then, and only then, dispatch - following the slot order, not the arrival order of questions.

The order is DP-08's restore order restated for an inherited program, because inheriting a live program and restoring a frozen one are the same problem with the freeze in the past instead of the present.

### 13.10 The file in one screen

Eight workflows, one direction of travel: DP-01 decides what splits and how much runs at once; DP-02 writes the brief that makes a unit executable by a stranger; DP-03 freezes the surfaces units share; DP-04 schedules the meetings between units and the tree and polices the files; DP-05 converts returns into evidence-backed verdicts; DP-06 makes failure a classified, budgeted, repaired event; DP-07 keeps the lead's window holding the map while the territory lives in files; DP-08 makes the whole program stoppable and resumable without loss. The ledger runs underneath all eight, and the anti-patterns in section 12 are the same eight workflows skipped at the moment skipping felt free.

Delegation, done by this file, is not the art of having other agents do the work. It is the discipline of making the work decomposable, stating it precisely enough that a fresh context can execute it, policing the boundaries so parallel effort does not collide, grading what returns on evidence rather than fluency, and keeping the one table that remembers all of it. The lead who follows the workflows ends with something more durable than the task's completion: a program whose every state was recorded, whose every claim was re-runnable, and whose history can be handed to a stranger with a single pointer.
### 13.11 The post-task audit: reading the ledger against the workflows

When the task ends, the ledger is also the audit surface. The point is not ceremony; it is that every workflow in this file leaves a checkable trace in the ledger, so one read of the final table tells a reviewer which workflows were actually run and which were skipped under pressure. The audit takes one sitting and produces the next task's improvements.

| Workflow | The ledger question | The signature of its being skipped |
| --- | --- | --- |
| DP-01 | Does every unit line have pair decisions and an owned set that tiles the surface? | Lines with empty PAIR cells; two lines whose owned sets intersect with no policy anywhere |
| DP-02 | Does every DISPATCHABLE line cite a frozen brief with a revision number? | Brief paths that appear first in HISTORY as amendments; returns graded against no recorded format |
| DP-03 | Does every contract-citing line name the same version as the contract document? | Two units citing different versions; cross-unit battery failures with no change-control line |
| DP-04 | Does every MERGED line carry one merge commit and a green battery result? | Merge commits without battery entries; batches where two merges share one checkpoint entry |
| DP-05 | Does every ACCEPTED line carry evidence pointers a reviewer can re-run? | Verdicts recorded as one words - "good", "done" - with nothing re-runnable beside them |
| DP-06 | Does every failure line carry a class, a budget charge, and an upstream amendment? | Failure lines without classes; the same class recurring across units with no amendment |
| DP-07 | Is HISTORY compression-shaped rather than narrative? | HISTORY cells with paragraphs; archive paths missing where transcripts once lived |
| DP-08 | Does every boundary have a block id, a cold-read pass, and a restore record? | Blocks written after the fact; restores with no environment verification recorded |

The audit's output is one line per gap, each routed to the workflow that owns it: a brief revision pattern for DP-02, a battery command for DP-04, a stop rule for DP-06. Those lines are the raw material for the next task's briefs, which is how the file's discipline compounds instead of resetting.

A second reader makes the audit better than the lead alone. The [reviewer's scan card](../references/anti-pattern-gallery.md#10-the-reviewers-scan-card) and the [verification session protocol](../references/evidence-and-verification-methods.md#13-the-verification-session-hour-by-hour) both work on a ledger the way they work on any claim surface: the ledger is a stack of claims about work, and the audit is their spot-check.

### 13.12 Drills for the lead's half

The [context workflows](context-and-session-management.md#13-drills-training-exercises-per-workflow) train the single-agent half with drills; the lead's half trains the same way, on the same repos, with the lead's chair added. Four drills cover the eight workflows, and each takes under an hour:

- **D-DP-1: decompose and defend (DP-01).** Take a mid-size task and produce the decomposition, the pair table, and the degree. A second lead - or the operator - attacks it: find the pair that was never tested, the file two units both need, the unit smaller than its coordination. Pass when every attack lands on a decision the ledger already recorded.
- **D-DP-2: the cold-start brief (DP-02, DP-07).** Write the brief for a unit, then hand it to a peer (or a fresh session) that has not read this file's sections and ask them to start. Every question they ask in the first ten minutes is a brief defect. Pass at zero questions, with the brief still under its ceiling.
- **D-DP-3: the verdict court (DP-05, DP-06).** Exchange returns from D-DP-2's units. Each lead reviews the other's return with the evidence classes: classify every claim, re-run one core command, issue one of the three verdicts with annotations. Pass when the annotating lead finds at least one class C claim and the verdict cites it.
- **D-DP-4: freeze and restore (DP-08, DP-04).** Mid-way through D-DP-3, freeze the program for real: park the units, write the block, run the cold-read test, close the session, and restore the next day in the fixed order. Pass when the restored session dispatches correctly with no re-derivation and the battery baseline verifies green.

The drills deliberately overlap the [smallest-sufficient-change rules](../rules/agent-non-negotiables-catalog.md#5-group-c-smallest-sufficient-change) and the gallery's group F failures, because the lead's half is where [gate theater](../references/anti-pattern-gallery.md#ap-32-gate-theater) and [tool-loop thrash](../references/anti-pattern-gallery.md#ap-34-tool-loop-thrash) do their damage: drills are where those instincts get corrected on toy losses instead of real ones.

### 13.13 Operational questions

Questions that come up in the first real run of these workflows, with the file's answers in one line each and the workflow that owns the decision in parentheses:

- **Must every task use all eight workflows?** No; DP-01 decides, and the inventory (section 2) names the minimum set per shape - one small unit needs DP-01, DP-02, DP-05, and the ledger, nothing more.
- **Can subagents delegate further?** Not by default: the lead's brief defines one unit and one owner, and nested delegation duplicates the coordination the lead is being paid to hold (DP-01's degree logic applies again at the top if the work truly needs it).
- **What if there are no worker sessions - only serial turns?** The workflows run unchanged at parallel degree one: the same briefs, the same contracts, the same checkpoints, with DP-08 carrying state across turns; the file's value is mostly the evidence discipline at that degree.
- **Do these apply to non-code units - documents, research, skill files?** Yes, with the battery translated: the proof of done becomes the document's own verification recipe from the [evidence reference](../references/evidence-and-verification-methods.md#10-verification-recipes-by-task-type), and the registry tracks files just the same.
- **How does a lead review work in a domain it cannot run locally?** The re-run moves to whatever the environment offers - CI artifacts, a device farm, the user's report - and the evidence classes still hold; a claim the lead cannot upgrade to A stays peripheral, per DP-05.
- **What changes when the user is watching live?** The escalation bar drops - DP-06's Q4 fires earlier because the decision loop is shorter - but the record requirement does not; live escalation still carries the four fields.
- **What if two units finish simultaneously?** They still merge one at a time behind the battery (DP-04's merge order); simultaneity is a queue, not an exception.
- **When is it right to abandon the decomposition?** When DP-06's thrash detector or DP-04's repeated conflicts show the units were not independent: re-decompose, re-brief, and write the miss class down - the abandoned attempt is tuition the ledger should record.

### 13.14 Field notes: the small-scale adaptations

The workflows assume a lead with workers, but three small-scale situations change the arithmetic, not the discipline:

**The serial lead.** With degree one, the file collapses to its evidence spine: brief, contract, return format, verdict, ledger. The checkpoints still run - one unit's merge behind the battery - and DP-08 still runs whenever the work crosses turns. What disappears is degree management and conflict policy; what must not disappear is the brief's adversarial pass and the verdict's re-run, because serial delegation fails in exactly the same places parallel delegation fails, only more quietly.

**The two-unit task.** The most common real delegation: one unit against the lead's own work, or two units against each other. The pair table is one row, the registry is one row if any, and the whole program fits one screen. The temptation at this scale is skipping the contract when two units share a surface; the file's answer is that the two-unit case is where contracts pay most per line of paper, because there is exactly one collision possible and it is fully preventable.

**The mixed task.** Most tasks are partly delegable and partly not: the lead's own editing interleaves with dispatched units. The rule is that the lead's own work is just another unit in the ledger - it has an owned set, a slot, a verdict discipline, and a merge behind the battery - with the simplification that its brief is its goal line and its review is the lead's own re-run. The ledger does not distinguish; that is the point, because the tree cannot tell who held the keyboard.

Across all three, the constant is the ledger and the verdict discipline. Scale changes how many rows the table has; it does not change what a row must show, and the file's audit (section 13.11) works identically at degree one and degree six.

### 13.15 Where this file ends and the next file starts

The entry file ([collestro-skills.md](../../collestro-skills/SKILL.md)) describes the full loop an agent runs - observe, orient, decide, act, verify, reflect - and assigns the lead's half to this file. The other workflow files carry the rest of the system: the [quality gates](../quality-gates.md) are what a delegated task still passes through before release, the [routing](../routing.md) table decides which skill activates for the task underneath the delegation, and the [context workflows](context-and-session-management.md#6-workflow-cw-04-multi-session-task-handoff) own the single-agent handoff DP-08 freezes into blocks.

A lead who has run one real task through these workflows has the pattern; the reading order after that is back through the authorities this file cites rather than forward into new material: the [non-negotiables catalog](../rules/agent-non-negotiables-catalog.md#4-group-b-define-done) for the definition discipline the briefs encode, the [anti-pattern gallery's group F](../references/anti-pattern-gallery.md#8-group-f-process-and-coordination) for the coordination failures this file repairs, and the [source note on obra/superpowers](../sources/superpowers.md) for the upstream pattern of parallel dispatch with per-task review that the eight workflows formalize.

The last word belongs to the ledger, because it is the artifact that outlives the task: a table where every unit has an owner, every claim has a pointer, every failure has a class, and every boundary has a tested block. That table is what turns eight agents working at once from a coincidence of activity into a program - and it is the only part of this file a future session will ever need to open first.
<a id="14-one-page-cards"></a>

## 14. One-page cards

The workflows above explain; these cards execute. Each card is the checklist for one recurring moment in a delegation, condensed from its owning workflow into imperatives a lead can hold on one screen. The cards are deliberately redundant with the workflows - redundancy between a reference and a field checklist is a feature, not a duplication - but the workflow remains the authority whenever a card and a judgment call disagree.

### 14.1 The card for the moment a task arrives

```text
[ ] affected surface mapped from the tree, not from memory
[ ] candidate units each name: what changes, owned files, proof of done
[ ] every pair run through the independence test; every pair decided
[ ] shared interfaces have contracts drafted before any brief exists
[ ] shared files have a policy: partition, sequence, contract, or inline
[ ] degree set by review capacity, not by worker count
[ ] integration sketch written: where each unit lands, which checkpoint
[ ] anything smaller than its own coordination cost stays inline
[ ] ledger opened: units, pairs, degree, sketch - nothing dispatched
```

The last line is the card's teeth: the arrival moment produces decisions, not dispatches, and a lead that dispatches here has skipped the workflows that make dispatch safe.

### 14.2 The card for the moment a unit is about to be dispatched

```text
[ ] map block verified against the stated base commit
[ ] goal is an end state; proof of done is a runnable command
[ ] owned and forbidden lists complete and current against the registry
[ ] contract merged verbatim, or cited by version and location
[ ] verify commands pre-run by the lead; baselines captured in the brief
[ ] return format fixed and checkable in one pass
[ ] stop rules observable, each with a reporting channel
[ ] budgets set: reading, diff ceiling, iterations, checkpoint slot
[ ] adversarial pass done: zero questions remain from a cold read
[ ] slot open: dispatch happens when the slot opens, not before
```

A brief that fails any line goes back to drafting, not out to a subagent; every line on this card is cheaper here than it will ever be again.

### 14.3 The card for the moment a unit returns

```text
[ ] return parsed against the format; missing fields -> RETURN on format
[ ] every claim classified: A, B, or C
[ ] core claims re-run by the lead; divergences recorded verbatim
[ ] diff read against the contract and the boundaries, not the summary
[ ] two or three edges sampled; observed outputs recorded
[ ] deviations checked for scope creep; open questions answered or parked
[ ] verdict issued: ACCEPT, RETURN, or REJECT - with anchors
[ ] ledger updated; transcript compressed; slot released or re-filled
```

The card ends where DP-07 begins: the verdict is the only part of the return that survives, and the slot arithmetic is the only part of the lead's attention that survives.

### 14.4 The card for the moment a checkpoint runs

```text
[ ] one merge at a time; each attributable to exactly one unit
[ ] battery run in full: build, unit tests, contract acceptance, vet, smoke
[ ] result recorded per merge in the ledger's integration history
[ ] red triaged within the checkpoint: unit, contract, or environment
[ ] attribution stalled past five minutes -> bisect by revert
[ ] registry diffed against the briefs; amendments recorded together
[ ] any conflict that appeared is re-policy'd; the miss class is noted
```

The rolling checkpoint is the card most often skipped under time pressure and the one that pays for itself first; the battery is fixed, boring, and identical every time, which is what makes its reds informative.

### 14.5 The card for the moment something fails

```text
[ ] pristine-base check first if the cause is unclear
[ ] class named: brief, contract, stall, local, integration, environment,
    contamination, or divergence
[ ] document defect -> amend the document before any re-dispatch
[ ] retry eligible -> one variable changed, evidence attached, budget charged
[ ] second identical failure -> re-brief, roll back, or escalate
[ ] tree contaminated -> rollback to the base commit; battery green or widen
[ ] still blocked -> escalation with what, evidence, options, recommendation
[ ] upstream amendment recorded with the failure, in one line
```

The card's hidden rule is that effort is not a response class. No line on it says "try harder", and the second-identical-failure line exists precisely to close the gap between trying and changing.

### 14.6 The card for the moment the window is ending

```text
[ ] dispatch stopped; nothing new starts mid-boundary
[ ] every in-flight unit walked to a safe state: finish, park, or
    consciously spend or discard
[ ] nothing left mid-merge or mid-review; merges finish or revert
[ ] checkpoint block written from the ledger: units, registry, battery,
    environment, references, escalations, next actions
[ ] cold-read test passed: the four questions answered from the block alone
[ ] release line written in the ledger with the checkpoint id
```

### 14.7 The card for the moment a fresh session starts

```text
[ ] checkpoint block read first; ledger reconciled second
[ ] environment verified: branches, worktrees, scratch resources exist
[ ] battery baseline re-run; green before any dispatch
[ ] reference stamps checked against what changed since the freeze
[ ] escalations read; owed decisions block whatever needs them
[ ] conservative resume: one fully described unit first, verify, then open
[ ] restore recorded; the block retired to history
```

The two boundary cards are one discipline in two directions, and they inherit their worth from DP-07: a lead that compressed at the events finds both cards take minutes, and a lead that did not finds out why the compression was never optional.

### 14.8 A delegation morning, hour by hour

One real morning on the pagination program, told through the cards:

```text
09:00  restore card (session start): ledger live, battery green, no
       block needed - the program never froze; degree 3, slot R-4 opens
09:10  verdict card (U03 returned overnight): format complete; claims
       B; core re-run green; edges sampled - expired-cursor path red
       -> RETURN with the sampling list; ledger updated; slot refilled
09:40  brief card (U05): brief frozen yesterday, slot open, dispatch
10:05  stop rule fires (U02): envelope field mismatches pagination-v1;
       U02 halts and reports instead of adapting locally
10:15  response card: class = contract defect; change control runs;
       version bump to pagination-v1.1; U02 and U05 re-briefed
10:30  U02 re-flown against v1.1; U05 re-briefed and re-queued READY
11:00  integration card (R-4): U03 re-flies after its annotation fixes;
       merges behind the green battery; ledger records the checkpoint
11:15  degree check: U02 + U05 in flight, one slot open; U07's brief
       drafting from ledger lines and stamped references
12:00  freeze card (boundary anticipated 18:00): units scheduled to
       finish or park by 17:00; nothing dispatching after 16:30
```

Four cards, four events, no improvisation - and the morning's one contract defect cost thirty minutes because a stop rule turned a silent adaptation into a classified, budgeted repair.

### 14.9 Five sentences that prevent most failures

Said early, written in the ledger, and citable from memory, these are the file in five lines:

1. "Nothing is dispatched until the pair tests are decided." (DP-01)
2. "The brief must survive a cold read with zero questions." (DP-02)
3. "If two units share it, it is frozen or it is a conflict." (DP-03, DP-04)
4. "No claim is accepted that the lead has not re-run or deliberately downgraded." (DP-05)
5. "The second identical failure changes the document, not the effort." (DP-06)

The sentences are not a substitute for the workflows; they are the habits that make the workflows' absence noticeable. A lead who can hear themselves skipping one of them mid-flight has caught the failure while it was still a decision, which is the earliest and cheapest moment the file knows how to buy.
