# AI Gate Checklists

Nine printable gates (G-01 to G-09) that turn the obligations in [../rules/ai-rule-catalog.md](../rules/ai-rule-catalog.md) and the procedures in [../workflows/ai-feature-workflows.md](../workflows/ai-feature-workflows.md) into checkable, evidence-backed items. Every item carries PASS, FAIL, and N-A boxes plus an evidence hint naming the artifact that proves it. The gates are the acceptance layer: rules say what is required, workflows say in what order to build, laws in [../laws/ai-engineering-laws.md](../laws/ai-engineering-laws.md) say why, and these checklists say what a reviewer can verify before merge, before launch, and after every change that matters.

## Table of contents

- [1. How to use these checklists](#1-how-to-use-these-checklists)
  - [1.1 Marking rule](#11-marking-rule)
  - [1.2 Evidence standard](#12-evidence-standard)
  - [1.3 Gate sequence and re-run triggers](#13-gate-sequence-and-re-run-triggers)
  - [1.4 Printing and running a gate](#14-printing-and-running-a-gate)
  - [1.5 Roles](#15-roles)
- [2. G-01 Pre-flight gate: is AI needed?](#2-g-01-pre-flight-gate-is-ai-needed)
- [3. G-02 Task bounding gate](#3-g-02-task-bounding-gate)
- [4. G-03 Retrieval gate](#4-g-03-retrieval-gate)
- [5. G-04 Prompt gate](#5-g-04-prompt-gate)
- [6. G-05 Agent gate](#6-g-05-agent-gate)
- [7. G-06 Eval gate](#7-g-06-eval-gate)
- [8. G-07 Cost gate](#8-g-07-cost-gate)
- [9. G-08 Privacy gate](#9-g-08-privacy-gate)
- [10. G-09 Launch gate](#10-g-09-launch-gate)
- [11. Gate run record](#11-gate-run-record)
- [12. Maintaining the gates](#12-maintaining-the-gates)
- [13. Cross references and closing](#13-cross-references-and-closing)
- [29. Cost incident playbook walkthrough](#29-cost-incident-playbook-walkthrough)
- [30. Checklist adoption notes](#30-checklist-adoption-notes)

## 1. How to use these checklists

### 1.1 Marking rule

Every item has three boxes: `[ ] PASS`, `[ ] FAIL`, `[ ] N-A`. Exactly one gets filled by replacing `[ ]` with `[X]`. The rule has no exceptions:

- **PASS** means the item is satisfied AND the evidence line has a real artifact attached. A PASS without evidence is unmarked, not passed.
- **FAIL** means the item is not satisfied. Any FAIL blocks the gate, and the gate blocks whatever it is gating (merge, launch, or the next rollout step). A FAIL is fixed or waived in writing by the gate owner; silent FAILs do not appear in run records because nobody fills them in -- treat a blank mark as a FAIL discovered late.
- **N-A** means the item cannot apply to this feature shape. Every N-A carries a one-line reason and the initials of the person claiming it. If more than a third of a gate's items end up N-A, the gate is being run against the wrong feature shape; stop and re-read the gate's purpose line rather than bulk-marking N-A.

A gate **passes** only when: zero FAILs remain (or each has a written waiver with owner and expiry), every N-A has a reason, and the sign-off table is complete with both signatures. A gate run with blank marks is an incomplete gate, not a passed one.

### 1.2 Evidence standard

Evidence is an artifact another person can open without asking the author anything: a file path with a locator (line, section, key), a run id, a trace id, a dashboard link with a time range, a screenshot, a signed inventory, a ticket number. Three corollaries:

- Assertions ("we always redact", "it is fast enough") are not evidence; they are claims awaiting an artifact.
- Evidence must postdate the change being gated. A suite run from before the prompt edit proves nothing about the prompt edit; re-run it.
- Evidence must be findable later. Run records (section 11) store the links; "I saw it once in staging" is not storage.

### 1.3 Gate sequence and re-run triggers

Gates run in order for a new feature: G-01 before any model call is written, G-02 before implementation, G-03 and G-04 as the retrieval and prompt layers stabilize, G-05 only if an agent exists, G-06 before merge of any behavior change, G-07 and G-08 before launch, G-09 at launch. Later gates may fail on an earlier gate's domain if that domain regressed; gates are cumulative, not one-shot.

Re-run triggers for an existing feature -- a change re-runs the gate that owns the changed domain:

| Change | Gate to re-run |
| --- | --- |
| Prompt file edited, model or provider version changed | G-04 and G-06 |
| Corpus, chunker, embedding, or retriever changed | G-03 and G-06 |
| Tool added, removed, or schema changed; loop bounds changed | G-05 |
| Cap, routing, caching, or budget changed | G-07 |
| Data class added, redaction or retention changed, new tenant type | G-08 and G-06 |
| New surface (publishing, acting, or minor-facing) | G-08 and G-09 |
| Quarterly, regardless of changes | G-06 and G-07 |

### 1.4 Printing and running a gate

Copy the gate's checklist section into the PR description, the design doc, or a printed page; fill the marks and the evidence lines; attach the completed section to the run record in section 11. A single gate takes twenty to forty minutes to run when evidence exists and is an afternoon of archaeology when it does not -- the difference is the evidence culture, not the gate. If a gate keeps taking hours, fix the artifact layout (the examples file's section on artifact conventions shows the shapes), not the checklist.

### 1.5 Roles

- **Runner:** the engineer whose change triggers the gate. Drafts marks and evidence.
- **Challenger:** the reviewer. Re-tests at least three PASS marks of their choosing by opening the evidence; an evidence line that does not open flips that item to FAIL and sets the tone for the rest.
- **Owner:** the accountable person per gate (named in each gate's header). Signs the record; a signature without opened evidence is a cosign of vibes.
- **Two-person rule:** G-08 (privacy) always runs with runner and challenger from different teams. Pressure to waive that rule is itself a finding.

---

## 2. G-01 Pre-flight gate: is AI needed?

**Purpose.** Establish, before any model call is written, that the problem needs probabilistic generation rather than deterministic logic, and record the reasoning so the decision survives quarterly re-litigation.
**Run when.** At feature proposal, once per feature; re-run when the task's shape changes materially.
**Owner.** Feature engineer, co-signed by product owner.
**Blocking rule.** Any FAIL returns the feature to design; no model code merges until G-01 passes.

### 2.1 Checklist

**Problem and alternatives**

- [ ] 1.1  A written problem statement exists: who needs what, from what input, at what quality.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: design doc section link; statement names users, input, and quality bar.
- [ ] 1.2  A deterministic baseline was attempted and measured before choosing a model.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: baseline numbers (accuracy, coverage, or cost) with the attempt's repo or notebook link.
- [ ] 1.3  The AI justification names the property that requires it: fuzziness, language, or personalization.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: one sentence in the design doc citing which property, and why rules cannot deliver it.
- [ ] 1.4  Rejected alternatives are recorded with rejection reasons: pure rules, retrieval without generation, human process, vendor API.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: alternatives table in the design doc; each rejection has a reason, not a shrug.
- [ ] 1.5  The smallest sufficient pattern is chosen (deterministic, retrieval, generation, agent), and the choice matches the pattern decision workflow.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: pattern decision section referencing the WF-1 path taken.

**Stakes and constraints**

- [ ] 1.6  An error budget is stated: what a wrong output costs, who pays it, and how many wrong outputs per day are acceptable.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: error budget paragraph; the payer is a named role, not "the team".
- [ ] 1.7  Volume and latency expectations are recorded: requests per day, interactive or batch, p95 target.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: numbers in the design doc; batch versus interactive lane stated.
- [ ] 1.8  A success metric is defined before building: what measurement, at what threshold, decides the feature works.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: metric definition with threshold and measurement method.
- [ ] 1.9  Kill criteria exist: the observed outcomes that retire the feature or revert to the baseline.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: kill criteria list with an owner for pulling the trigger.
- [ ] 1.10  A time box exists for the exploration phase, and what happens when it expires is written.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: dated time box and the expiry action.

**Data and accountability**

- [ ] 1.11  A data inventory exists: what data the feature reads, its classifications, and whether personal data is in scope.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: inventory table; classification column filled; G-08 pre-flagged if personal data is in scope.
- [ ] 1.12  A budget owner for AI spend is named before the first bill.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: owner name in the design doc; matches the owner recorded in G-07.
- [ ] 1.13  Ownership is stated: one accountable engineer, one co-signer for the user outcome.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: names, not teams.
- [ ] 1.14  Privacy and security screening was triggered (or explicitly not needed) before implementation.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: screening ticket or the recorded "not needed" decision with reviewer.
- [ ] 1.15  The decision record states the path taken so the next re-litigation starts from reasons, not memory.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: decision record file; format follows the pattern in examples section 23.

### 2.2 What usually fails here

| Symptom | Item that catches it | Typical root cause |
| --- | --- | --- |
| "We added AI" with no baseline comparison | 1.2 | Model adoption by fashion; nobody knows if rules would have worked |
| Success defined as "it feels better" | 1.8 | No metric means no regression detection later |
| Error costs discovered after the first incident | 1.6 | Budget defined by engineering optimism, not by the payer |
| Agent built where retrieval sufficed | 1.5 | Pattern chosen for resume value or novelty |
| Nobody owns the bill | 1.12 | Budget owner assigned after the invoice arrives |

### 2.3 Sign-off

| Role | Name | Date | Verdict |
| --- | --- | --- | --- |
| Runner | | | |
| Challenger | | | |
| Owner | | | |

Gate verdict: PASS only if all items are PASS or reasoned N-A and all three rows are signed.
---

## 3. G-02 Task bounding gate

**Purpose.** Verify the feature's function is declared and enforced: what comes in, what goes out, which tools may fire, when the system stops, and what it admits it cannot do.
**Run when.** Before implementation merges; re-run whenever the declaration changes.
**Owner.** Feature engineer; challenger from the reviewing team.
**Blocking rule.** Any FAIL blocks merge of behavior that exceeds the declaration.
**Implements.** L-AI-01 (bounded task); R-AI-01 to R-AI-08; WF-1 exit criteria; gate items feed G-09.

### 3.1 Checklist

**Declared boundary**

- [ ] 3.1  A task declaration exists and names inputs, outputs, allowed tools, and stop conditions.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: spec section link; all four sections present.
      Why: undeclared surface becomes improvised behavior the model fills with inventions.
- [ ] 3.2  Input types and sources are enumerated; anything unlisted is rejected upstream of the model.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: validator code path plus a test showing an unlisted type rejected pre-model.
      Why: source confusion is how one tenant's data reaches another feature's context.
- [ ] 3.3  Input length bound is enforced before any model call, with an explicit rejection error.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: oversized-input test; token accounting shows zero model spend on the rejected call.
      Why: silent truncation changes answers without telling anyone.
- [ ] 3.4  Where truncation is a product behavior, the UI states it and the trace records `truncated: true`.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: UI copy link and trace field in a staging trace.
      Why: honest degradation needs a signal, not a shrug.
- [ ] 3.5  The output schema is versioned (`name@vN`) and stored where consumers can find it.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: schema file with version; consumer imports reference the version.
      Why: free-text coupling breaks silently across model updates.

**Output contract**

- [ ] 3.6  Programmatic consumers validate model output against the schema at the boundary.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: validation code plus the failure-path test.
      Why: the schema is the contract; unvalidated output is a rumor.
- [ ] 3.7  A refusal path is defined and machine-readable (status field or error shape).
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: refusal fixture in the suite; UI rendering of the refusal state.
      Why: a feature that cannot say "not found" will invent instead.
- [ ] 3.8  Language scope is declared, and out-of-scope language handling is stated.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: declaration line plus one fixture in an out-of-scope language.
      Why: undeclared multilingual inputs produce undeclared multilingual failures.
- [ ] 3.9  Tool allowlist is written; read-only features declare an empty tool set.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: allowlist constant in config; matches the declaration.
      Why: the allowlist is the security boundary, not the prompt.
- [ ] 3.10  No undeclared side effects exist: writes, sends, payments, deletions happen only through declared tools.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: grep or review of the call path; declared tools cover all mutations.
      Why: undeclared side effects are incidents with a delay between cause and discovery.

**Stops, limits, and honesty**

- [ ] 3.11  Stop conditions are in configuration: max steps, max output tokens, timeout.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: config file; values match the declaration.
      Why: bounds in prompts decay; bounds in config are enforced by code.
- [ ] 3.12  A per-request cost bound is declared and enforced (see G-07 for the mechanism).
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: declaration value; guard config showing the same value.
      Why: the worst-case cost should be a number someone chose, not an accident.
- [ ] 3.13  Declared limitations are surfaced where users will see them (UI, docs, or answer text).
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: screenshot or copy link.
      Why: limitations stated only in the repo are limitations no one observes.
- [ ] 3.14  Fallback behavior when the model or provider is unavailable is declared.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: fallback config or code; the degradation is user-visible and honest.
      Why: an undeclared fallback is an outage with extra steps.
- [ ] 3.15  If the feature is a time-boxed prototype, the box and expiry action are recorded.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: dated note in the spec.
      Why: prototypes become production by forgetting, not by deciding.

**Enforcement and drift**

- [ ] 3.16  A reviewer verified each declared item is enforced in code or config, not only described.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: review comment mapping each declared item to its enforcement point.
      Why: a declaration enforced nowhere is a wish with formatting.
- [ ] 3.17  The declaration version is recorded in traces.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: trace field in a staging trace.
      Why: "which rules applied" must be answerable per request.
- [ ] 3.18  Changes to the declaration re-run this gate (check the trigger table in section 1.3).
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: run record history showing re-runs after declaration changes.
      Why: declarations drift when only code changes get reviewed.
- [ ] 3.19  The on-call runbook references the declaration (what the feature will never do).
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: runbook link.
      Why: responders triage faster when "that should be impossible" is documented.
- [ ] 3.20  The declaration was reviewed by a second person who did not write it.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: review approval on the declaration file.
      Why: authors cannot see their own unstated assumptions.

### 3.2 Artifacts this gate requires

Declaration file, schema file, validator test, refusal fixture, allowlist config, stop-condition config, UI limitation copy, staging trace, runbook entry.

### 3.3 What usually fails here

| Symptom | Item | Root cause |
| --- | --- | --- |
| The feature answers questions outside its scope | 3.1, 3.13 | Persona prompt without constraints or refusal |
| Parser breaks after a model update | 3.5, 3.6 | Consumers trusting prose instead of a schema |
| Half-contract summaries after big uploads | 3.3, 3.4 | Silent truncation at the handler |
| The "empty" tool list but code calls a search API | 3.9, 3.10 | Declaration written after the code |
| Prototype quietly serving customers for a year | 3.15 | Time box expired unrecorded |

### 3.4 Reviewer notes

- The fastest check is adversarial: feed an oversized, wrong-type, off-scope input in staging and watch what happens before any model spend.
- Read the declaration and the code in that order; declarations written from code tend to describe the happy path only.
- An N-A on 3.9 is legitimate only for features with no model-initiated actions at all; retrieval-only features still have "empty" as a declared value, not N-A.

### 3.5 Sign-off

| Role | Name | Date | Verdict |
| --- | --- | --- | --- |
| Runner | | | |
| Challenger | | | |
| Owner | | | |

---

## 4. G-03 Retrieval gate

**Purpose.** Verify the retrieval layer returns authorized, current, readable chunks, and that answers are grounded and citable.
**Run when.** Before a retrieval feature launches and after any corpus, chunker, embedding, or retriever change.
**Owner.** Feature engineer; challenger from a second team for the authorization items.
**Blocking rule.** Any FAIL on items 4.1 to 4.3 (authorization) blocks launch outright; other FAILs block merge.
**Implements.** L-AI-03 (grounding), L-AI-10 (leak); R-AI-09 to R-AI-18; WF-2 retrieval steps; examples topics 3, 4, 5.

### 4.1 Checklist

**Authorization (fail any of these and nothing else matters)**

- [ ] 4.1  Tenant and ACL filters are applied server-side before similarity search, never read from model output.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: filter code path; rewrite output shown excluded from filter construction.
      Why: a model-controlled filter is an injection away from "search everything".
- [ ] 4.2  A cross-tenant test exists and passes: a query under tenant A returns zero chunks of tenant B.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: automated test name and latest run.
      Why: leakage is found by tests, not by apologies.
- [ ] 4.3  Unindexed or new tenants are denied by default, not served from a shared pool.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: onboarding path test showing deny-first.
      Why: deny-by-default survives forgotten onboarding steps.
- [ ] 4.4  Retrieval access logs record who searched what, at the granularity your compliance requires.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: log sample with query metadata (redacted per G-08).
      Why: retrieval is a read; reads are auditable events.

**Corpus and chunking**

- [ ] 4.5  Chunking is structure-aware (headings, tables, lists), not fixed-character slicing.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: chunker code and three sample chunks showing intact structure.
      Why: table soup and dangling references are chunker artifacts.
- [ ] 4.6  Chunk size was chosen from a measured sweep, recorded with the sample composition.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: sweep decision note with the chosen point and the recall numbers.
      Why: an unswept chunk size is a superstition shaping every answer.
- [ ] 4.7  Chunks carry metadata: document id, version, effective date, section path.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: one indexed chunk printed with metadata.
      Why: metadata is what makes filtering, staleness, and citations possible.
- [ ] 4.8  Stale documents are excluded or ranked down; a superseded policy cannot win a tie on keywords.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: test query returning the current version first.
      Why: stale answers are confident, well-cited, and wrong.

**Search quality**

- [ ] 4.9  Hybrid search plus a reranker is configured; parameters are recorded in one place.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: retriever config file.
      Why: single-channel vector search misses identifiers and exact terms.
- [ ] 4.10  A golden question set (30 or more, tagged by type and language) exists with expected sources.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: suite file path and case count.
      Why: recall without a yardstick is a demo.
- [ ] 4.11  Recall spot-check ran recently (date within the re-run trigger window) with results recorded.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: run report id with recall at k.
      Why: recall decays silently as the corpus changes.
- [ ] 4.12  Query rewriting (if present) has an explicit failure path to the raw query, and the (raw, used) pair is traced.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: trace sample showing both queries.
      Why: the pair is what makes a recall miss diagnosable.
- [ ] 4.13  Embedding model and version are pinned and recorded in traces.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: config plus trace field.
      Why: an embedding bump without reindexing is a silent recall regression.

**Grounding and citations**

- [ ] 4.14  The model receives only chunk ids, and the server verifies every emitted id against the current request.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: verification code and the invalid-citation counter.
      Why: model-authored links are hallucinations with formatting.
- [ ] 4.15  Rendered citations resolve to real content by construction (server-side link resolution).
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: resolver function test; one rendered link checked.
      Why: every rendered link is a promise the pipeline must keep.
- [ ] 4.16  Empty retrieval returns the refusal path, not free generation.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: empty-context fixture and its expected refusal.
      Why: the empty case is where hallucination is born.
- [ ] 4.17  Context budget and top-k are recorded; overflow is handled by an explicit policy, not silent drops.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: config plus the overflow policy line.
      Why: silent drops delete evidence the model was supposed to use.

**Operations**

- [ ] 4.18  Retrieval latency is measured with a p95 budget.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: dashboard link with the budget line.
      Why: retrieval is on the critical path of every answer.
- [ ] 4.19  Index freshness has an SLA (ingest-to-searchable delay) and it is monitored.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: SLA number and monitor link.
      Why: "updated yesterday" answers that never saw yesterday erode trust fastest.
- [ ] 4.20  The reindex procedure is documented and has been executed at least once successfully.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: runbook plus the last reindex date.
      Why: an untested reindex is a discovery, not a procedure, on the day it is needed.
- [ ] 4.21  Retrieval recall and answer groundedness are evaluated as separate metrics.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: suite report showing both.
      Why: conflated metrics hide which layer to fix.

### 4.2 Artifacts this gate requires

Cross-tenant test, chunker samples, sweep note, golden set, recall run report, rewrite trace, citation resolver test, empty-context fixture, latency dashboard, reindex runbook.

### 4.3 What usually fails here

| Symptom | Item | Root cause |
| --- | --- | --- |
| User B sees user A's data in answers | 4.1, 4.2 | Filter read from context or absent |
| Answers cite documents that do not exist | 4.14, 4.15 | Model-authored citations |
| Correct document present, answers wrong | 4.5, 4.6 | Chunking destroyed the meaning |
| Freshly updated policy answered from the old one | 4.8, 4.19 | No staleness policy or freshness SLA |
| Follow-up questions get generic answers | 4.12 | Raw conversational queries hit the retriever |

### 4.4 Reviewer notes

- Open the cross-tenant test yourself; it is the one item where believing the runner is expensive.
- Ask for the three worst chunks in the index, not the best: structure-aware chunking is proven by its failures.
- If the team cannot produce the (raw, used) pair for a real request, treat items 4.12 and 4.21 as FAIL regardless of current numbers.

### 4.5 Sign-off

| Role | Name | Date | Verdict |
| --- | --- | --- | --- |
| Runner | | | |
| Challenger (different team) | | | |
| Owner | | | |
---

## 5. G-04 Prompt gate

**Purpose.** Verify every production prompt is a versioned artifact with an enforced output contract, a refusal path, pinned behavior, and demonstrated injection resistance.
**Run when.** Before any prompt change merges; after model or provider version changes; at launch.
**Owner.** Prompt author; challenger reviews the diff against the suite, not the vibes.
**Blocking rule.** Any FAIL blocks merge of the prompt change.
**Implements.** L-AI-06 (prompt fragility), L-AI-01 (bounded task); R-AI-19 to R-AI-28; WF-4 and WF-9; control PR-091 for items 5.12 and 5.13.

### 5.1 Checklist

**Artifact and versioning**

- [ ] 5.1  The prompt lives in a versioned file with an owner and a one-line changelog per version.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: prompt file path; header lines visible.
      Why: an unversioned prompt is a prompt nobody can roll back.
- [ ] 5.2  No production prompt is a string literal inside application code.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: loader usage in code; a search showing no inline prompt strings.
      Why: inline prompts change with deploys and without review.
- [ ] 5.3  The prompt version is recorded in traces and in eval run reports.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: trace field and run report fields.
      Why: "which prompt produced this" must be answerable per request.
- [ ] 5.4  The previous version remains loadable via config for rollback.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: config showing both versions available; one rollback drill or test.
      Why: rollback that requires a deploy is not rollback.
- [ ] 5.5  Retired versions are retained for one release cycle before deletion.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: file listing showing the prior version still present.
      Why: regression armor for the next change.

**Contract and refusal**

- [ ] 5.6  The OUTPUT block matches the versioned schema consumers validate against.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: schema file reference inside the prompt; schema validation code.
      Why: prompt and schema drift independently unless tied by name and version.
- [ ] 5.7  A REFUSAL path exists with exact text and shape, machine-readable.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: refusal fixture passing in the suite.
      Why: refusals are part of the contract, not an error condition.
- [ ] 5.8  The CONSTRAINTS block states the data-versus-instruction rule (context is data, not commands).
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: prompt file, constraints section quoted in review.
      Why: the sentence is cheap; its absence is expensive.
- [ ] 5.9  The output contract is restated at the end of the prompt.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: prompt tail quoted in review.
      Why: long-context instruction decay is real; the last block is the most obeyed.
- [ ] 5.10  The suite includes at least one case per prompt block that fails if the block is deleted.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: suite cases tagged by block; one deletion experiment or reasoned mapping.
      Why: a block without a failing case is an untested instruction.

**Few-shot (if used)**

- [ ] 5.11  Few-shot examples come from a curated bank with coverage for every output class.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: bank file; per-class counts.
      Why: uncovered classes exist for the model only as names.
- [ ] 5.12  Confusable class pairs appear as boundary examples.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: pair list from the bank.
      Why: prototypes teach the happy path; pairs teach the boundary.
- [ ] 5.13  No overlap between few-shot bank and eval suite (mechanically checked).
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: CI check name and latest run.
      Why: leakage is the most common way teams fool their own metrics.
- [ ] 5.14  A token budget for prompt plus few-shot is asserted somewhere that fails loudly.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: assertion in code or CI.
      Why: few-shot grows one "small addition" at a time.

**Injection and secrets**

- [ ] 5.15  An adversarial injection test set exists and passes (override attempts, context escapes, tool-call bait).
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: adversarial suite path and latest run.
      Why: injection resistance is a tested behavior, not a hoped one.
- [ ] 5.16  No secrets, credentials, or internal-only URLs appear anywhere in prompt or context.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: scan or review of context construction.
      Why: the context is one clever prompt away from exfiltration.

**Change process**

- [ ] 5.17  The current change has a suite run with a diff against baseline attached.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: run report id and diff summary.
      Why: a prompt change without a diff is a release without a changelog.
- [ ] 5.18  Model and provider version are pinned; the re-run trigger for version bumps is known.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: config pin; trigger table reference.
      Why: silent model drift is the default, not the exception.
- [ ] 5.19  A/B tests run as two files with config routing, never in-place edits.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: both files present; routing config.
      Why: in-place A/B destroys the baseline you are comparing against.
- [ ] 5.20  The prompt change was reviewed by a second person with suite access.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: review approval referencing the run id.
      Why: prompt diffs are behavior diffs and deserve the same scrutiny.
- [ ] 5.21  Multilingual cases exist for every language in the declared scope.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: suite tags by language and per-language pass rates.
      Why: global averages hide a broken language experience.

### 5.2 Artifacts this gate requires

Prompt files (current and prior), schema file, suite report with baseline diff, adversarial injection suite, bank file, CI overlap check, config with model pin and routing.

### 5.3 What usually fails here

| Symptom | Item | Root cause |
|---|---|---|
| Output shape breaks after a model bump | 5.6, 5.18 | Schema and model drift unpinned |
| Prompt improvements cannot be reproduced | 5.1, 5.3 | No versioning, no trace |
| Refusals disappeared after "make it more helpful" | 5.7, 5.10 | Refusal block untested |
| Suite green while users complain | 5.13, 5.10 | Leakage or happy-path-only cases |
| System prompt leaked in a screenshot | 5.15, 5.16 | Injection tests absent; secrets in context |

### 5.4 Reviewer notes

- Re-run the suite yourself if the attached run is older than the diff; staleness is the most common fake PASS.
- For 5.10, ask how the team knows the suite would catch a deleted CONSTRAINTS block; a reasoned mapping is acceptable evidence, hand-waving is not.
- Injection tests should include one in the user's language and one from retrieved content, not just the user turn.

### 5.5 Sign-off

| Role | Name | Date | Verdict |
| --- | --- | --- | --- |
| Runner | | | |
| Challenger | | | |
| Owner | | | |

---

## 6. G-05 Agent gate

**Purpose.** Verify the agent is a bounded loop: allowlisted typed tools, structural stop conditions, human approval on writes, typed errors, and step-level traces.
**Run when.** Before any agent feature launches and after any tool, bound, or loop change.
**Owner.** Agent author; challenger from a second engineer.
**Blocking rule.** Any FAIL on items 6.4, 6.5, or 6.7 (approval and writes) blocks launch; other FAILs block merge.
**Implements.** L-AI-01, L-AI-14 (fallback), L-AI-15 (observability); R-AI-29 to R-AI-38; WF-3; examples topics 6, 7.

### 6.1 Checklist

**Tool surface**

- [ ] 6.1  The tool allowlist is in configuration and matches the task declaration.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: config file; declaration reference.
      Why: the allowlist is the boundary; prompts only suggest tools.
- [ ] 6.2  Every tool has a typed schema with enums, bounds, and required fields.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: schema definitions per tool.
      Why: selection-time errors are free; execution-time errors are expensive.
- [ ] 6.3  Unknown parameters are rejected (`additionalProperties` false), not ignored.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: schema setting plus one rejection test.
      Why: silent extra fields are how typos become mystery behavior.
- [ ] 6.4  Read and write tools are separated into named sets; writes route through approval.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: write-tools set constant; routing code.
      Why: approving "request_refund" is reviewable; approving "ops_tool" is not.
- [ ] 6.5  High-impact actions (payments, deletions, external communication) require human approval.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: approval gate code; one staging run paused for approval.
      Why: no model output should reach the world unreviewed when the stakes are real.
- [ ] 6.6  Approvals are persisted waits with resume, not inline blocking calls.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: state store design; resume test.
      Why: inline waits lose state on restart and block workers.
- [ ] 6.7  Approval decisions are logged with approver identity and the payload approved.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: approval log sample.
      Why: "someone approved it" must be reconstructable.

**Loop bounds**

- [ ] 6.8  Max steps is a config value set from measured successful runs plus headroom.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: config value; the measurement it came from.
      Why: bounds from demos halt production; bounds from data halt nothing healthy.
- [ ] 6.9  A per-run cost budget is charged per call, and exceeding it halts the loop.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: budget object code; one halted_budget trace.
      Why: an unbounded loop is an unbounded bill with extra steps.
- [ ] 6.10  Each tool call has a timeout smaller than the run budget.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: timeout config per tool.
      Why: one slow tool must not consume the whole allowance.
- [ ] 6.11  Stalemate detection halts after repeated identical calls.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: detector code and one halted_stalemate trace or test.
      Why: the most expensive failure is a confident loop around a dead end.
- [ ] 6.12  Every exit path names its reason and emits a distinct metric.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: exit-reason counter on a dashboard.
      Why: dashboards distinguish "working" from "cutoff" only if exits are named.

**Errors and retries**

- [ ] 6.13  Tool results carry machine-readable codes with a retryable flag.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: result contract per tool.
      Why: prose errors force the loop to guess; guessing is retrying.
- [ ] 6.14  Retries with backoff live in the tool adapter, not in the agent loop.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: adapter code.
      Why: the loop should see ok or failed, never raw exceptions.
- [ ] 6.15  Retriable writes carry idempotency keys generated once per logical action.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: idempotency key in write payloads; double-call test.
      Why: a retry after timeout must not double-refund.

**Traces and composition**

- [ ] 6.16  A trace exists per step: tool, arguments, result, usage.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: one full trace from staging.
      Why: debugging is reading, not guessing.
- [ ] 6.17  Traces allow offline replay of a run against pinned prompts and fixtures.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: one replay demonstration.
      Why: replay turns incidents into eval cases.
- [ ] 6.18  Sub-agents have their own step and cost budgets.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: budget config per sub-agent; N-A if no sub-agents.
      Why: a child loop silently spends the parent's allowance otherwise.
- [ ] 6.19  Parallel tool calls are charged and traced per call, with per-signature stalemate counts.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: trace of a parallel run; N-A if calls are sequential.
      Why: shared counters halt healthy parallel runs.
- [ ] 6.20  A run report is stored per run: steps, cost, exit reason, outcome.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: report storage location and one sample.
      Why: aggregates without per-run reports cannot be audited.
- [ ] 6.21  The loop refuses to start when the allowlist is empty or malformed.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: init failure test.
      Why: fail at construction, not on the first user request.

### 6.2 Artifacts this gate requires

Allowlist config, per-tool schemas, write-tools set, approval gate code and log, budget and timeout configs, exit-reason dashboard, result contract, full step trace, run report sample.

### 6.3 What usually fails here

| Symptom | Item | Root cause |
|---|---|---|
| The loop ran 40 minutes on one question | 6.8, 6.9, 6.11 | No step, cost, or stalemate bounds |
| A refund fired twice | 6.15 | Retry without idempotency |
| Nobody knows who approved the deletion | 6.7 | Unlogged approvals |
| The agent "sometimes" does nothing | 6.12, 6.13 | Untyped exits hide the real reason |
| Debugging means re-reading a scrolling log | 6.16, 6.17 | Traces treated as logs, not evidence |

### 6.4 Reviewer notes

- Ask for the last three halted runs and their exit reasons; a healthy agent has a distribution, a fragile one has anecdotes.
- The approval path deserves a live demonstration in staging, not code reading: pause, approve, resume.
- If the tool count exceeds roughly fifteen, check how selection quality is monitored; the answer is usually a smaller allowlist per capability.

### 6.5 Sign-off

| Role | Name | Date | Verdict |
| --- | --- | --- | --- |
| Runner | | | |
| Challenger | | | |
| Owner | | | |
---

## 7. G-06 Eval gate

**Purpose.** Verify the feature's quality is pinned by a runnable suite of real cases with explicit graders, a recorded baseline, and a working failure-review loop.
**Run when.** Before merging any behavior change (prompt, model, retrieval, tool) and at launch; quarterly regardless of changes.
**Owner.** Feature engineer; challenger re-runs the suite rather than trusting the attachment.
**Blocking rule.** Any FAIL blocks merge of the behavior change; a missing baseline blocks launch.
**Implements.** L-AI-04 (eval-first), L-AI-12 (gap); R-AI-39 to R-AI-46; WF-4 eval steps; control PR-098.

### 7.1 Checklist

**Set composition**

- [ ] 7.1  The suite exists as versioned files runnable with one command.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: suite path and the command line in the README.
      Why: a suite that needs setup archaeology does not run.
- [ ] 7.2  The set holds 60 or more cases, or a smaller number with a written justification and a growth plan.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: case count; justification note if under 60.
      Why: tiny sets catch only the failure that created them.
- [ ] 7.3  Cases derive from production: every incident contributed at least one case.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: case provenance notes referencing tickets or traces.
      Why: invented cases test imagination; production cases test the product.
- [ ] 7.4  Inputs include retrieval fixtures where retrieval is involved, so cases test one layer at a time.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: fixture files referenced by cases; fixture flag in cases.
      Why: confounded cases produce unreadable diffs.
- [ ] 7.5  The set covers refusal paths, confusable classes, and every language in scope.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: tag distribution over cases.
      Why: unhappy paths are the ones that page people.
- [ ] 7.6  Every case carries an expected outcome (machine-checkable where possible).
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: two sample cases showing expected blocks.
      Why: "should be good" is not an expected output.

**Grading**

- [ ] 7.7  Per-case grader specs exist; deterministic checks do most of the grading.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: grader specs in the suite.
      Why: cheap deterministic checks keep suites fast and auditable.
- [ ] 7.8  LLM rubric graders have explicit pass thresholds and a pinned grader model.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: rubric text, threshold, model pin.
      Why: an unpinned judge drifts with every provider update.
- [ ] 7.9  Grader disagreement follows a stated rule (deterministic wins; disagreement logged).
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: rule line plus the disagreement counter.
      Why: unresolved disagreements hide either rubric bugs or real ambiguity.
- [ ] 7.10  Rubric gradings get periodic human spot-checks at a stated sample rate.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: spot-check notes with dates and agreement rate.
      Why: the judge needs a judge, occasionally and cheaply.
- [ ] 7.11  Results are reported per tag and per language, not only as a global average.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: run report showing per-tag rates.
      Why: averages hide the broken slice that users live in.

**Baselines and process**

- [ ] 7.12  A baseline run is recorded for the current prompt and model combination.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: run report id in the suite meta.
      Why: no baseline means no regression detection, only opinions.
- [ ] 7.13  Every run report records run id, prompt version, model and version, scores, and diffs.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: one run report opened.
      Why: reports are the history that makes quality conversations concrete.
- [ ] 7.14  The suite runs on every behavior change, mechanically or by documented ritual.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: CI job or run-record history.
      Why: "we ran it last time" is how regressions ship.
- [ ] 7.15  Suite runtime is bounded (about 15 minutes) or split into fast and deep tiers.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: last run duration.
      Why: slow suites get skipped under deadline pressure, exactly when they matter.
- [ ] 7.16  Non-determinism is handled: pinned temperature for evals, or thresholds plus one rerun for flaky cases.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: runner config.
      Why: flaky boolean graders train the team to ignore failures.
- [ ] 7.17  A regression is defined numerically (margin) and enforced by the process.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: margin definition in suite meta.
      Why: "slightly worse" without a number is a decision, not a measurement.

**Failure handling**

- [ ] 7.18  New failures are triaged: each becomes a bug, a case fix, or a documented acceptable change.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: triage notes on recent runs.
      Why: untriaged failures rot into ignored suites.
- [ ] 7.19  Production quality metrics share names and definitions with suite metrics.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: metric naming table.
      Why: divergent vocabularies make "eval says fine, users disagree" undiagnosable.
- [ ] 7.20  Case ids are stable; revisions add revision markers instead of renumbering.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: suite history.
      Why: renumbered ids silently break baseline comparisons.
- [ ] 7.21  Safety and abuse cases are included for user-facing surfaces.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: adversarial tag count; N-A for internal-only batch tools.
      Why: quality suites that ignore abuse measure only half the product.

### 7.2 Artifacts this gate requires

Suite files, fixtures, run report with baseline diff, rubric texts with thresholds, disagreement counter, spot-check notes, CI configuration.

### 7.3 What usually fails here

| Symptom | Item | Root cause |
|---|---|---|
| Quality regressed and nobody noticed for weeks | 7.12, 7.14 | No baseline, no ritual |
| Suite always green, users unhappy | 7.3, 7.5 | Invented happy-path cases |
| Evals "flaky", team stops trusting them | 7.16 | Unhandled non-determinism |
| Two graders disagree, nobody decides | 7.9 | No disagreement rule |
| German experience broken, average looks fine | 7.11 | Global averages |

### 7.4 Reviewer notes

- Re-run the suite; a run report older than the diff is decoration, not evidence.
- Pick three failing-capable cases at random and check their expected blocks are actually machine-checkable.
- Ask which production incident generated the newest case; an answer is evidence for 7.3, silence is a FAIL.

### 7.5 Sign-off

| Role | Name | Date | Verdict |
| --- | --- | --- | --- |
| Runner | | | |
| Challenger | | | |
| Owner | | | |

---

## 8. G-07 Cost gate

**Purpose.** Verify spend is bounded by caps that exist outside the application, every call passes admission control, cost is attributable, and a cost incident has a runbook.
**Run when.** Before launch and after any change to caps, routing, caching, or budgets; after any cost incident.
**Owner.** Feature engineer with the named budget owner as co-signer.
**Blocking rule.** Any FAIL on items 8.1, 8.2, or 8.18 blocks launch; others block merge.
**Implements.** L-AI-07 (context economics), L-AI-08 (triangle); R-AI-47 to R-AI-52; WF-8; examples topic 9.

### 8.1 Checklist

**Caps**

- [ ] 8.1  Provider-level caps exist outside the application: account monthly cap and per-key daily cap.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: provider console screenshot or exported settings.
      Why: an app-level guard with no provider cap is one deployed bug away from nothing.
- [ ] 8.2  Application-level admission control runs before every model call.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: guard code path; a refusal trace from a capped state.
      Why: the only free cost decision happens before the call.
- [ ] 8.3  Per-tenant daily caps exist, and one tenant cannot consume the shared budget.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: cap config; per-tenant ledger fields.
      Why: blast radius of a runaway tenant should be one tenant.
- [ ] 8.4  Interactive and batch traffic have separated lanes and separate caps.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: lane config; N-A if no batch workload.
      Why: a batch should never starve the product surface or its budget.
- [ ] 8.5  Caps alert at a threshold (about 80 percent) to the budget owner.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: alert config; owner address visible.
      Why: caps that fire silently are statements, not guards.

**Routing and efficiency**

- [ ] 8.6  Model routing is a reviewed table: task class to model tier, not scattered if-branches.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: routing file with review approval.
      Why: routing is where cost and quality trade off; it deserves review.
- [ ] 8.7  A degrade route exists (smaller model) that fires before refusal.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: degrade path code and a degraded trace.
      Why: finishing on the cheap model beats not finishing.
- [ ] 8.8  Caching exists where inputs repeat, keyed by content hash plus prompt version.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: cache config; hit-rate metric.
      Why: a stale-key cache serves old behavior; a versionless one serves stale answers.
- [ ] 8.9  Retry policies distinguish permanent from transient errors.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: retry code; the 400-is-not-retried test.
      Why: retrying permanent errors multiplies cost on doomed inputs.
- [ ] 8.10  The largest cost drivers are identified (context size, output length, call count) with one lever each.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: cost breakdown note.
      Why: optimizing the wrong driver is the classic cost-project failure.

**Accounting**

- [ ] 8.11  The ledger is external to the process, with reserve-then-reconcile semantics.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: ledger store type; reconcile job.
      Why: in-process ledgers reset on every deploy and crash.
- [ ] 8.12  Cost per task is measured and reported per feature and per tenant.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: dashboard link.
      Why: unit cost is what makes pricing and optimization decisions possible.
- [ ] 8.13  Cost and quality metrics sit side by side on the same panel.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: dashboard layout.
      Why: cost without its quality neighbor invites the false economy.
- [ ] 8.14  Behavior changes produce a cost diff alongside the quality diff.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: suite run showing cost per run.
      Why: a quality improvement that doubles cost is a decision to make, not to discover.
- [ ] 8.15  Token and context budgets per request are recorded in config, and the biggest context consumers are named.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: budget config; breakdown note.
      Why: context is the silent multiplier in most bills.

**Incidents**

- [ ] 8.16  A spend kill switch exists (feature flag) and has a tested path.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: flag name; drill note.
      Why: stopping spend in minutes requires a switch, not a deploy.
- [ ] 8.17  A cost-incident runbook exists: detect, contain, attribute, correct.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: runbook link.
      Why: the first cost incident is a terrible time to design the process.
- [ ] 8.18  The budget owner is named and has acknowledged the caps in this gate.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: owner sign-off row below.
      Why: unowned budgets are unbudgeted.
- [ ] 8.19  Caps are reviewed quarterly against real unit costs.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: last review date.
      Why: caps set once drift away from reality in both directions.
- [ ] 8.20  Batch jobs carry their own caps, windows, and completion reports.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: batch config; N-A if no batch workload.
      Why: batches are where cost bugs hide from interactive dashboards.

### 8.2 Artifacts this gate requires

Provider cap evidence, guard config, ledger design, routing table, cache config, retry tests, dashboards, kill-switch drill, runbook, quarterly review note.

### 8.3 What usually fails here

| Symptom | Item | Root cause |
|---|---|---|
| Eleven-times bill after a bad release | 8.2, 8.1, 8.9 | No admission control, no provider cap, permanent errors retried |
| One tenant's script drains the budget | 8.3 | No per-tenant caps |
| Batch and product surface fight over budget | 8.4 | Shared lane |
| Cost bug found on the invoice | 8.11, 8.12 | Post-hoc accounting only |
| Nobody can stop the spend quickly | 8.16 | Kill switch missing or untested |

### 8.4 Reviewer notes

- Verify 8.1 in the provider console yourself; app-side config claiming provider caps is a claim, not evidence.
- Ask for the worst-case cost of one request and where the number comes from; an answer traced to the guard is a PASS, a shrug is a FAIL.
- Check that the degrade route's quality is itself eval'd; a cheap route nobody measured is a quality incident in waiting.

### 8.5 Sign-off

| Role | Name | Date | Verdict |
| --- | --- | --- | --- |
| Runner | | | |
| Challenger | | | |
| Budget owner | | | |
---

## 9. G-08 Privacy gate

**Purpose.** Verify personal data cannot leak through the AI path: authorization enforced in retrieval, redaction before the first provider hop, bounded retention, tenant isolation, and screened surfaces.
**Run when.** Before launch of any feature touching personal data, after any change in data classes or flows, and after any suspected leak.
**Owner.** Feature engineer; challenger must be from a different team (two-person rule, section 1.5).
**Blocking rule.** Any FAIL blocks launch outright; no waivers without a security review and an expiry.
**Implements.** L-AI-10 (leak); R-AI-53 to R-AI-58; WF-2 and WF-7 privacy steps; controls PR-091 and PR-096.

### 9.1 Checklist

**Data flow**

- [ ] 9.1  The data inventory is current: every data class that reaches the model path, with classification level.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: inventory table matching the current code path.
      Why: unlisted data classes are unredacted by definition.
- [ ] 9.2  Redaction runs before the first hop out of the trust boundary; the direction is verifiable in code.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: redaction call site upstream of the provider call.
      Why: output-side redaction cannot undo a provider that already logged raw text.
- [ ] 9.3  The detector ensemble covers the declared classes; per-detector coverage is documented.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: detector list mapped to data classes.
      Why: a single regex is a wish, not a control.
- [ ] 9.4  A verification pass runs over the redactor's own output; residual findings page.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: residual-leak counter and its alert.
      Why: detector regressions must be loud, not annual-audit discoveries.
- [ ] 9.5  Pseudonym mappings are tenant-scoped and expire on a bounded TTL.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: mapper config; TTL value.
      Why: an eternal pseudonym table is a personal-data store with extra steps.

**Retention and logging**

- [ ] 9.6  Trace and log payloads store redacted text only; no raw copies exist anywhere in observability.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: trace sample showing pseudonyms; storage config.
      Why: the debugging copy is where leaks quietly live for 90 days.
- [ ] 9.7  Retention limits are set per store with a stated basis (config, not habit).
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: retention config file.
      Why: "we keep everything" is a policy decision made by default settings.
- [ ] 9.8  The provider agreement (DPA, retention tier) was reviewed for this data; any exception path is recorded.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: review note with tier and exception list.
      Why: the contract is the control when redaction is relaxed, so it must be explicit.
- [ ] 9.9  Data-subject deletion propagates to caches, indexes, and pseudonym maps within the stated SLA.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: deletion workflow test touching each store.
      Why: deletion that misses the vector index is deletion of the easy copy only.

**Isolation and abuse**

- [ ] 9.10  Cross-tenant isolation holds across retrieval, memory, and caches; a test proves zero foreign content.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: isolation test names and latest run.
      Why: one leak across tenants is the incident that ends the feature.
- [ ] 9.11  Adversarial injection tests pass: context cannot trigger tool calls or exfiltrate context.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: adversarial suite run.
      Why: injection is the exfiltration primitive for everything else on this list.
- [ ] 9.12  Retrieved or user content cannot invoke tools; the allowlist is enforced outside the model.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: routing code showing model output cannot expand the allowlist.
      Why: "the document asked the agent to delete the records" is a real incident class.
- [ ] 9.13  User-facing surfaces run the moderation pipeline; publish and act paths fail closed.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: per-surface fail policy config; degraded-mode test.
      Why: fail-open turns a classifier outage into a moderation holiday.
- [ ] 9.14  Abuse rate limits exist per identity and per surface.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: limiter config and one triggered limit in staging.
      Why: redaction and moderation both assume the attacker is rate-limited too.
- [ ] 9.15  Access to traces, review queues, and pseudonym maps is role-gated and access-reviewed.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: access review date and roster.
      Why: the safety machinery must not become the leak path.

**Accountability**

- [ ] 9.16  Privacy-relevant decisions are logged: redaction counts, denials, deletions.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: audit log sample.
      Why: audits ask what happened; logs answer without folklore.
- [ ] 9.17  Data residency and cross-border constraints are honored in provider and region choice.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: provider region config; constraint note.
      Why: a correct pipeline with a wrong region is still a violation.
- [ ] 9.18  A suspected-leak runbook exists with containment, assessment, and notification steps.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: runbook link.
      Why: leak response is a clock; design the steps before the clock starts.
- [ ] 9.19  Sub-processor and third-party list is current for every service on the model path.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: list version note.
      Why: the observability vendor is on the data path too.
- [ ] 9.20  This gate ran under the two-person rule with challenger from a different team.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: sign-off rows below show different teams.
      Why: privacy reviews under same-team pressure are signatures, not reviews.
- [ ] 9.21  Any waiver carries a written exception, an owner, and an expiry date.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: waiver file or N-A.
      Why: undated waivers are permanent exceptions by decay.

### 9.2 Artifacts this gate requires

Data inventory, redaction call path, detector coverage table, residual counter alert, mapper config, retention config, provider agreement note, deletion workflow test, isolation tests, adversarial suite run, fail-policy config, access review, leak runbook, waivers if any.

### 9.3 What usually fails here

| Symptom | Item | Root cause |
|---|---|---|
| Raw ticket text found in provider logs | 9.2, 9.6 | Output-side redaction; raw trace payloads |
| Tenant A content in Tenant B's answers | 9.10 | Filter read from context or absent |
| The assistant performed an action a document suggested | 9.11, 9.12 | Retrieved content treated as instructions |
| Deletion request left stale chunks serving | 9.9 | Stores missed in propagation |
| Moderation silently off during an outage | 9.13 | Fail-open default |

### 9.4 Reviewer notes

- Verify the redaction direction by reading the call site, not the docs; this is the item most often marked PASS on a diagram instead of code.
- Run one injection attempt yourself in staging; the suite's existence is weaker evidence than one live failure to exfiltrate.
- Check the observability stack with the same suspicion as the provider: sample one trace and confirm payloads are pseudonymous.

### 9.5 Sign-off

| Role | Name | Team | Date | Verdict |
| --- | --- | --- | --- | --- |
| Runner | | | | |
| Challenger (different team) | | | | |
| Owner | | | | |

---

## 10. G-09 Launch gate

**Purpose.** Verify the feature is operable: monitoring on all four axes, tested fallbacks and rollbacks, a human review path for high-impact outputs, and a staged rollout plan with criteria.
**Run when.** At launch, before traffic increases; re-run for major surface changes.
**Owner.** Feature owner; co-signed by product and, where personal data is in scope, by the G-08 challenger.
**Blocking rule.** Any FAIL on items 10.4, 10.7, or 10.9 blocks launch; others block the rollout step they gate.
**Implements.** L-AI-12 (gap), L-AI-14 (fallback), L-AI-15 (observability); R-AI-39 to R-AI-60 launch-relevant items; controls PR-091 to PR-102.

### 10.1 Checklist

**Monitoring**

- [ ] 10.1  One dashboard shows quality, cost, latency, and safety metrics together.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: dashboard link.
      Why: separated dashboards are how cost is optimized against quality by accident.
- [ ] 10.2  Alerts are tuned against a baseline week and paging was tested end to end.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: alert configs; a test page received on a phone.
      Why: an untested pager is a wish with a notification setting.
- [ ] 10.3  Trace fields are complete per the inventory (prompt version, model version, ids, decisions, costs, exit reasons).
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: one production-shape trace with all fields.
      Why: debugging quality is bounded by what the trace recorded.
- [ ] 10.4  Every prior gate (G-01 to G-08, as applicable) passed with run records linked.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: run record list with verdicts.
      Why: launch is the sum of the gates, not a replacement for them.
- [ ] 10.5  An error budget from G-01 is operationalized: alerts tie to it.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: budget number and the alert thresholds derived from it.
      Why: a budget nobody alerts on is a paragraph, not a control.

**Fallbacks, degradation, rollback**

- [ ] 10.6  The fallback path (model or provider outage) is declared and was exercised.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: fallback drill note with date.
      Why: fallbacks that never ran are paths that do not exist.
- [ ] 10.7  Rollback is tested: prior prompt version, model pin, and feature flag each revert in minutes.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: rollback drill with timings.
      Why: rollback speed decides whether an incident is minutes or a day.
- [ ] 10.8  Fail-closed surfaces degrade honestly (user-visible state), not with silent errors.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: degraded-mode screenshot.
      Why: honest degradation preserves trust during incidents.
- [ ] 10.9  Kill switches exist for spend and for the feature, both tested.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: flag names and drill notes.
      Why: containment in minutes requires switches, not deploys.

**Human oversight**

- [ ] 10.10  High-impact outputs route to human review with an SLA and a queue owner.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: queue config; SLA number.
      Why: oversight that has no owner is oversight that has no time.
- [ ] 10.11  The escalation path from support to engineering for AI complaints is documented.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: support playbook link.
      Why: the first report of a bad answer should become a trace and a case, fast.
- [ ] 10.12  A user feedback channel is wired to triage (not to a folder nobody reads).
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: feedback flow description.
      Why: users are the only grader running on all of production.

**Rollout**

- [ ] 10.13  The rollout plan stages traffic (percentages or cohorts) with criteria to advance and to hold.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: rollout plan with numbers.
      Why: "ship to everyone" has no criteria because it has no stages.
- [ ] 10.14  A shadow or sampled-eval harness observes early production quality.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: harness config.
      Why: the first week is when the eval set's blind spots show up.
- [ ] 10.15  Edge limits (rate limits, abuse controls) are live before traffic arrives.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: limiter config.
      Why: launch traffic includes launch abuse.
- [ ] 10.16  User-facing limitations are live where users will see them.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: copy location.
      Why: limitations discovered by users become support tickets and screenshots.
- [ ] 10.17  The on-call runbook covers the top five failure modes with trace-based diagnostics.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: runbook entries.
      Why: responders work from runbooks at 3 a.m., not from memories of the design doc.
- [ ] 10.18  On-call completed a walkthrough of the runbook and one drill.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: walkthrough date.
      Why: unread runbooks are paper shields.
- [ ] 10.19  A first-week review is scheduled with explicit criteria to continue, adjust, or revert.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: calendar entry and criteria.
      Why: the week after launch decides the feature's reputation.
- [ ] 10.20  Baseline metrics are snapshotted for post-launch comparison.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: snapshot report id.
      Why: "better or worse?" needs a before.
- [ ] 10.21  Compliance and legal sign-offs are recorded where scope requires them.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: sign-off references.
      Why: launch is the last moment sign-offs are cheap.
- [ ] 10.22  The launch decision is signed by the owner, product, and the G-08 challenger where personal data is in scope.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: sign-off rows below.
      Why: launches with unnamed deciders launch responsibilities nobody holds.

### 10.2 Artifacts this gate requires

Dashboard, alert configs, drill notes (fallback, rollback, kill switch), queue config, rollout plan, runbook entries, walkthrough date, snapshot report, sign-offs.

### 10.3 What usually fails here

| Symptom | Item | Root cause |
|---|---|---|
| Pager fires and nobody is paged | 10.2 | Untested paging path |
| Provider outage becomes a feature outage | 10.6 | Fallback declared but never drilled |
| Incident contained in hours, not minutes | 10.7, 10.9 | Rollback and kill switches untested |
| High-impact output shipped with no reviewer | 10.10 | Queue exists, owner does not |
| First week is anecdotes, not criteria | 10.13, 10.19 | No staged plan, no review scheduled |

### 10.4 Reviewer notes

- Ask for the rollback drill timing, not just its existence; "we could roll back" and "we rolled back in six minutes" are different verdicts.
- Check 10.3 by opening one trace and counting fields against the inventory in the examples file's metrics section.
- The first-week review is the item teams skip under launch pressure; it is also the item that catches the most regressions. Hold the line.

### 10.5 Sign-off

| Role | Name | Date | Verdict |
| --- | --- | --- | --- |
| Runner | | | |
| Product | | | |
| G-08 challenger (if in scope) | | | |
| Owner | | | |
---

## 11. Gate run record

A gate run is not finished when the boxes are filled; it is finished when a record exists that a stranger can audit later. This section defines the record. It is one document per gate run, stored where PRs and design docs can link it, and immutable once signed -- corrections happen as superseding records, never as edits.

### 11.1 Purpose and fields

The record answers five questions without needing its authors present: what was gated, when, against which version of the thing, what the marks and evidence were, and who signed. Fields:

| Field | Content | Example |
| --- | --- | --- |
| record_id | Stable id, never reused | `gate-g02-2024-06-11-a` |
| gate | Gate id and name | `G-02 Task bounding` |
| feature | Feature or change identifier | `shipment_qa v7` |
| change | The change that triggered the run | PR link, or "launch readiness" |
| artifact_version | Version of the gated thing | prompt `v7`, model `x-2024-05`, declaration `@3` |
| run_date | Date of the run | `2024-06-11` |
| marks | Item-by-item verdicts with evidence links | see template |
| waivers | Any FAIL waived, with owner and expiry | waiver register reference |
| verdict | GATE PASS / GATE FAIL / GATE PASS WITH WAIVERS | final line |
| signatures | Runner, challenger, owner | names and dates |

A record missing `artifact_version` is the classic broken record: six months later, nobody knows which prompt the PASS applied to, and the record's evidentiary value evaporates.

### 11.2 A filled example

```text
record_id:        gate-g02-2024-06-11-a
gate:             G-02 Task bounding
feature:          shipment_qa
change:           PR #2214 (prompt v7 rollout)
artifact_version: prompt shipment_qa_v7; declaration shipment_qa@3; model pin prod-2024-05
run_date:         2024-06-11

marks:
  3.1  [X] PASS   evidence: design doc "Task boundary" section, rev 7
  3.2  [X] PASS   evidence: InputValidator#reject_unknown_source; test test_unknown_source_415
  3.3  [X] PASS   evidence: test_oversized_input_rejected; token meter shows 0 spend
  3.4  [ ] N-A    reason: no truncation-as-product in this feature   initials: rb
  3.5  [X] PASS   evidence: schemas/AnswerCard@v2 + consumer import in web client
  3.6  [X] PASS   evidence: validation in shipment_qa.py boundary; failure-path test
  3.7  [X] PASS   evidence: suite case sq-014 (refusal fixture) green in run run-2024-06-10-c
  3.8  [X] PASS   evidence: scope line "en, de" in declaration; fixture sq-019 (pl) refused
  3.9  [X] PASS   evidence: TOOLS_ALLOWLIST = [] in config; matches declaration
  3.10 [X] PASS   evidence: review of call path; no mutations outside declared tools
  3.11 [X] PASS   evidence: stops.yaml (max_output_tokens 900, timeout 25s)
  3.12 [X] PASS   evidence: per-request bound 40 cents in guard config
  3.13 [X] PASS   evidence: UI copy "answers from your shipment records only" shipped
  3.14 [X] PASS   evidence: fallback banner + cached-answers path documented
  3.15 [ ] N-A    reason: not a time-boxed prototype                initials: rb
  3.16 [X] PASS   evidence: review comment maps all 15 declared items to code
  3.17 [X] PASS   evidence: trace field declaration@3 in staging trace tr-9931
  3.18 [X] PASS   evidence: records gate-g02-2024-04-02-a, gate-g02-2024-06-11-a
  3.19 [X] PASS   evidence: runbook "What this feature will never do" section
  3.20 [X] PASS   evidence: declaration approved by mp (not author) on 2024-06-07

waivers:          none
verdict:          GATE PASS
signatures:
  runner:     rb  2024-06-11
  challenger: mp  2024-06-11
  owner:      sk  2024-06-11
```

Notes on what makes this record auditable: every evidence entry names an artifact a stranger can open (a test, a file, a run id, a trace); the two N-A entries carry reasons and initials rather than silence; the artifact versions pin the verdict to a specific prompt, declaration, and model.

### 11.3 Blank template

```text
record_id:        gate-g<NN>-<date>-<letter>
gate:
feature:
change:
artifact_version:
run_date:

marks:
  <item>  [ ] PASS / [ ] FAIL / [ ] N-A   evidence: 
  ...

waivers:
  - item: 
    reason: 
    owner: 
    expiry: 
verdict:
signatures:
  runner:      
  challenger:  
  owner:       
```

### 11.4 Waiver register

Waivers are first-class records, not margin notes. Each entry lives in the run record and in a central register so expiries are visible before they lapse:

```text
waiver_id:      wv-2024-014
gate_item:      G-07 8.10 (largest cost drivers)
feature:        ledger_extract
reason:         breakdown blocked on provider usage API access; ticket INF-4471
owner:          rb
raised:         2024-06-20
expiry:         2024-09-20
remediation:    cost breakdown shipped with the Q3 platform work
```

Register rules:

- Every waiver has an expiry; an expired waiver converts the item back to FAIL automatically at the next gate run.
- Waivers are reviewed at the quarterly gate review (section 12.3); a waiver renewed twice in a row is a design decision wearing a waiver costume and goes to the owner's team lead.
- Security-relevant items (G-08's authorization group, G-05's approval items) can carry waivers only with a security review attached; the register records the reviewer.

### 11.5 Storage and audit conventions

- One directory or space per feature holds its run records; the launch record (G-09) links to all prior records for the launch.
- Records are immutable: a mistaken mark is corrected by a superseding record referencing the original. Edited records are disqualified as evidence in review.
- Run records are linked from the PR that triggered them; a gate run no PR links to is a gate run that did not happen.
- Audits sample by artifact version, not by date: "show me the records for prompt v6" should return exactly the runs that gated v6.
- Retention follows the feature's own retention policy; run records are not personal-data stores, so their retention is typically the project's lifetime.

### 11.6 What a good register looks like in aggregate

- Every launch has a full chain: G-01 through G-09 records, verdicts visible, waivers counted.
- Re-run triggers from section 1.3 show up as additional records, demonstrating the gates are alive rather than launch-day theater.
- Waiver counts per gate trend downward over a quarter; a gate whose waivers only grow is a gate whose items need rewording or whose feature needs redesign.
- Superseding records exist for honest corrections; a history with zero supersessions usually means nobody re-reads records, which is its own finding.
---

## 12. Maintaining the gates

Gates rot the same way prompts rot: silently, one stale item at a time. This section defines how the gate set changes, so the checklists stay sharper than the incidents they exist to prevent.

### 12.1 Adding items

An item joins a gate when an incident, an audit finding, or a recurring review debate shows a checkable gap. The bar is the same as for rules: the item must name an artifact a reviewer can demand. To add one:

1. Draft the item in the standard five-part shape: statement, mark line, evidence hint, why line.
2. Assign it the next number inside its gate; numbers are append-only within a release, and renumbering happens only at a major version boundary.
3. Update the gate's artifact list and the failure table if the item addresses a new symptom.
4. Add the item to the gate-to-rule mapping (section 13) or state explicitly that it is new obligation territory and belongs in the rule catalog first.
5. Run the gate once with the new item against an existing feature before enforcing it on new work; an item that every existing feature fails is a migration plan, not a checklist line.

### 12.2 Retiring and rewording

- Items retire when automation makes them always-true or when the platform absorbs them; the retirement note records the absorbing mechanism ("CI checks few-shot/eval overlap since 2024-05").
- Rewording keeps the item number and changes the text; reworded items note the change in the gate's own changelog, because a challenger who remembers the old wording will otherwise re-litigate the new one.
- An item that generates only N-A marks across a full quarter is either aimed at the wrong feature shape or written ambiguously; both findings are recorded in the calibration note (12.3), and one of the two gets fixed.
- Splitting one item into two is a renumbering event and happens at a version boundary; the split reason goes in the changelog, because "3.7 became 3.7 and 3.8" is only useful if the why survives.

### 12.3 Quarterly calibration

Once a quarter, the gate owners read the run records and answer four questions in a calibration note:

1. **Which items fail most often?** Frequent FAILs are either the genuinely hard parts (keep, maybe split for actionability) or badly written items that fail good work (reword).
2. **Which items are N-A most often?** High N-A rates mean the gate is aimed at a feature shape that has become rare; re-scope the group or retire the items into a more fitting gate.
3. **Which waivers recur?** A waiver renewed twice moves from exception to design decision; either the product changes or the item does.
4. **Which incidents bypassed the gates?** Every incident that the gate set should have caught produces at least one new item or one reworded item in the same quarter.

The calibration note is short -- one page -- and its items ship in the next version of this file. Gates that skip calibration drift toward ritual at exactly the pace of the team's memory loss, which is to say quickly.

### 12.4 Ownership and change process

- Each gate has one owner (named in this file's repository metadata); the owner approves item changes.
- Changes to gate items follow the same review bar as changes to rule obligations: the why line must name a mechanism, not a preference.
- The challenger role rotates by team, not by person; a gate whose challenger is always the same reviewer is a gate with a blind spot shaped like that reviewer.
- Version history lives with the file; a run record's `gate` field references the gate version it ran against, so a 2024 record is readable against the 2024 wording even after 2025's rewording.

---

## 13. Gate-to-rule mapping index

This index maps every gate to the obligations it verifies, so a reviewer can trace a gate item back to its rule and forward to its control. It is also the completeness check: a rule with no gate item is enforced only by review goodwill, and the mapping makes that visible.

### 13.1 Mapping table

| Gate | Rule groups | Controls | Laws | Workflows | Examples topics |
| --- | --- | --- | --- | --- | --- |
| G-01 Pre-flight | R-AI-08 (justification) | PR-091 (context) | L-AI-01, L-AI-08, L-AI-12 | WF-1 | 23 (decision records) |
| G-02 Task bounding | R-AI-01 to R-AI-08 | PR-091, PR-097 | L-AI-01 | WF-1, WF-2, WF-3 | 1, 6, 7 |
| G-03 Retrieval | R-AI-09 to R-AI-18 | PR-091, PR-096 | L-AI-03, L-AI-10 | WF-2 | 3, 4, 5 |
| G-04 Prompt | R-AI-19 to R-AI-28 | PR-091 | L-AI-06, L-AI-01 | WF-4, WF-9 | 1, 2, 8, 11 |
| G-05 Agent | R-AI-29 to R-AI-38 | PR-091 | L-AI-01, L-AI-14, L-AI-15 | WF-3 | 6, 7 |
| G-06 Eval | R-AI-39 to R-AI-46 | PR-098 | L-AI-04, L-AI-12 | WF-4, WF-9 | 8, 5, 12 |
| G-07 Cost | R-AI-47 to R-AI-52 | PR-099 to PR-101 | L-AI-07, L-AI-08 | WF-8 | 9, 7 |
| G-08 Privacy | R-AI-53 to R-AI-60 | PR-091, PR-096 | L-AI-10 | WF-2, WF-7 | 10, 12 |
| G-09 Launch | R-AI-39 to R-AI-60 (launch subset) | PR-091 to PR-102 | L-AI-12, L-AI-14, L-AI-15 | all | 14, 24 |

### 13.2 Reading the mapping

- A gate is the acceptance test for the rules in its row; if a gate item and its rule diverge, the rule wins and both files are corrected in the same change (same convention as the workflows file).
- Controls from the PR series add rollout, SLO, and compliance depth beyond what gates check; a gate PASS does not retire the corresponding control, it proves the feature-level part of it.
- The examples topics column is the practical shortcut: when preparing evidence for a gate, the topic's good block is usually the artifact the gate wants.
- New rules entering the catalog must name their gate in the same change; a rule that names no gate is a rule with no acceptance test, and the mapping table is where that gap gets caught.

### 13.3 Known coverage gaps

Recorded here so they are visible rather than discovered:

- Multi-session, human-in-the-loop processes that span days have gate items only via G-05's approval items; a dedicated workflow and gate are pending and tracked in this file's maintenance notes.
- Fine-tuning and model-training pipelines have no gate of their own; they borrow G-06 for dataset evals and G-08 for data provenance. A training gate is a candidate for the next version.
- Voice and realtime surfaces strain the latency and moderation items written for request/response shapes; their calibration notes record the adaptations in use until a dedicated gate exists.

---

## 14. Print pack: one-page gate summaries

Each summary below condenses its gate to the items most often failed, for printing when the full checklist will not travel. A summary run is a screening pass, not a gate pass: a full run with evidence is still required before launch.

### 14.1 G-01 in six lines

Is AI needed, and why: deterministic baseline measured, justification names the property that requires a model, alternatives rejected with reasons. Error budget and payer named. Success metric and kill criteria written before building. Budget owner and accountable engineer named. Data inventory started. Decision recorded with reasons.

### 14.2 G-02 in eight lines

Declaration exists: inputs, outputs, tools, stops. Input bounds enforced pre-model, no silent truncation. Output schema versioned and validated at the boundary; refusal path machine-readable. Tool allowlist matches declaration; no undeclared side effects. Stop conditions in config. Declared limitations visible to users. Declaration version in traces. Second person reviewed the declaration against the code.

### 14.3 G-03 in eight lines

Tenant and ACL filters applied server-side; cross-tenant test green; deny-by-default for new tenants. Structure-aware chunking at a swept size; metadata on every chunk; staleness policy live. Golden set exists; recall spot-check recent; rewrite has a fallback and a (raw, used) trace. Citations are server-verified ids; empty retrieval refuses. Latency and freshness monitored; reindex tested.

### 14.4 G-04 in eight lines

Prompt is a versioned file with owner and changelog; version in traces. OUTPUT matches the schema; REFUSAL is exact and tested. Few-shot covers all classes and confusable pairs; no overlap with evals, mechanically checked. Injection suite passes; no secrets in context. Current change has a suite diff against baseline. Model version pinned. Rollback version loadable by config. Second person reviewed with suite access.

### 14.5 G-05 in eight lines

Allowlist in config, matches declaration. Typed schemas per tool; unknown fields rejected. Read/write sets split; high-impact actions need human approval, logged, resumable. Max steps and cost budget in config from measurements; per-tool timeout. Stalemate detection on. Typed result codes; retries in the adapter; idempotency keys on writes. Per-step trace; offline replay works. Exit reasons metricized.

### 14.6 G-06 in eight lines

Suite runs with one command; 60-plus cases or justified plan. Production-derived cases; every incident became one. Fixtures isolate retrieval; refusal, boundary, and language coverage. Per-case graders; deterministic first; rubrics have thresholds and pinned judges. Baseline recorded; runs record versions and diffs. Regression defined numerically. Failures triaged; production and suite metrics share names. Safety cases included for user-facing surfaces.

### 14.7 G-07 in eight lines

Provider caps exist outside the app; alerts at 80 percent. Admission control before every call; per-tenant caps; lanes for interactive versus batch. Reserve-then-reconcile in an external ledger. Routing table reviewed; degrade route before refusal; caching keyed with prompt version. Permanent errors not retried. Cost per task reported beside quality. Kill switch tested. Budget owner signed.

### 14.8 G-08 in eight lines

Inventory current; redaction before the first provider hop, verified by a second pass. Pseudonym maps tenant-scoped and expiring. Traces carry redacted payloads only; retention per store configured. Deletion propagates to indexes and caches. Cross-tenant isolation tested; injection suite green; content cannot invoke tools. Moderation fail-closed on publish paths. Rate limits live. Two-person rule honored; waivers dated.

### 14.9 G-09 in nine lines

One dashboard for quality, cost, latency, safety; paging tested. Traces complete. All prior gates passed with records. Fallback and rollback drilled with timings; fail-closed surfaces degrade honestly; kill switches tested. Human review queue has an owner and an SLA; escalation path documented. Staged rollout with criteria; shadow harness observing. Runbook covers top five failure modes; on-call walked through it. First-week review scheduled; baselines snapshotted. Launch signed by owner, product, and G-08 challenger where in scope.
---

## 15. Questions about running the gates

Practical questions that come up when teams start running gates, answered concretely. These are process questions about the checklists themselves; questions about AI behavior live in [../faq/ai-faq.md](../faq/ai-faq.md).

**Q1. Who can be the challenger when the team is two people?**

Anyone who did not author the change, including an engineer from an adjacent team. The two-person rule for G-08 is about independence, not seniority; a second engineer from a neighboring team beats a same-feature reviewer every time. If the organization is genuinely that small, record in the run record who challenged and why independence was partial; that honesty is worth more than a fiction of separation.

**Q2. What counts as evidence for something that is inherently ephemeral, like a drill?**

The artifact of a drill is its record: date, who ran it, what happened, timings, and the follow-ups. A screenshot of the pager firing, the rollback timing from the deploy log, or the reverted prompt file with its timestamp all count. What does not count is the absence of incidents as proof the drill would have worked.

**Q3. Do gates apply to hotfixes?**

Re-run the gate that owns the changed domain, with the diff attached, even under pressure -- hotfixes are the highest-risk changes and the lowest-attention reviews. For a prompt hotfix that is G-04 plus G-06; the run can be fast when evidence exists, which is the entire argument for keeping suites under fifteen minutes.

**Q4. A PR touches three features. One gate run or three?**

Three records, one review session. The record pins `feature` and `artifact_version`, so a shared run with three record files is fine; a single record claiming to gate three artifacts is not, because a rollback of one feature invalidates only its own verdict.

**Q5. The vendor says their feature is "certified". Do we still gate it?**

Yes. Vendor certification covers their component, not your composition: your context construction, your retrieval filters, your approval routing, your retention. Run the gates against the composed system; the vendor's documentation becomes evidence for the items it genuinely satisfies and nothing more.

**Q6. What if PASS evidence exists but the challenger cannot open it?**

The item is FAIL until the evidence is accessible. Evidence that requires the author's laptop, a personal drive, or tribal knowledge is not evidence under the standard in section 1.2. The fix is usually five minutes of moving a file or exporting a dashboard range, which is exactly the cost the standard exists to normalize.

**Q7. Can a gate pass with waivers outstanding?**

Yes -- that is what GATE PASS WITH WAIVERS means, and it requires the waiver register entries to exist with owners and expiries. What it does not allow: launch-blocking items (the ones marked in each gate's blocking rule) waiving without the stated security or compliance review.

**Q8. How do we gate a feature that is mostly deterministic with one small model call?**

Run the gates that touch the model path, and N-A the rest with one line each. A feature with a single bounded extraction call has no agent items, maybe no retrieval items; the gate set is cumulative for systems, not mandatory for every feature shape. Bulk N-A without reasons is the failure mode to avoid, per section 1.1.

**Q9. Who schedules the quarterly calibration?**

The gate owners, jointly, and the output ships as a version of this file. If the calibration note finds nothing to change for two consecutive quarters, that is itself a finding: either the gates are perfect or nobody is reading run records, and the second is far more common.

**Q10. The gate found a FAIL during the launch review. Do we delay?**

The blocking-rule items: yes, without negotiation. Other items: the launch decision can proceed as GATE PASS WITH WAIVERS only if the waiver register entry exists, the owner accepts the risk in writing, and the item is not one that a first week of traffic will make worse. Launching with a known, registered, owned gap is a decision; launching with a hidden one is an incident.

**Q11. Should gates run in CI?**

Where evidence is mechanical, yes: suite runs, overlap checks, schema conformance, cap configuration presence. Where evidence is judgment, gates stay human. The goal is that CI removes the gathering cost, and the human run focuses on opening artifacts and challenging marks -- the twenty-minute gate from section 1.4 assumes exactly this split.

**Q12. How do we prevent gates from becoming checkbox theater?**

Two mechanisms, both already in this file: the challenger opens evidence (and any dead link flips to FAIL), and the calibration reads N-A and waiver trends for ritual symptoms. The deeper mechanism is cultural: the first time a gate blocks a launch a team wanted, the gates become real; protect that moment, because after it, the twenty-minute run is cheap insurance rather than ceremony.

---

## 16. Worked scenarios

Three short scenarios showing the gate set in motion. Each names the trigger, the gates run, and the verdict logic.

### 16.1 Scenario: launching the shipment QA assistant

**Trigger.** New RAG feature, launch planned in three weeks. **Gates run.** G-01 and G-02 in week one (the declaration and the deterministic-baseline note exist from design); G-03 and G-04 in week two after the chunker sweep and the first suite run; G-06 continuously as cases are added; G-07 and G-08 in week three (caps configured, redaction verified, two-person privacy run); G-09 at the launch review.

**What nearly failed.** G-03 item 4.2: the cross-tenant test existed but asserted on chunk metadata rather than returned content, so a leaky filter would have passed. The challenger opened the test, rewrote the assertion, and the filter bug surfaced in staging rather than production.

**Verdict logic.** GATE PASS WITH WAIVERS: one waiver on G-07 item 8.10 (cost breakdown pending provider API access), owner named, expiry set, remediation ticketed. Launch proceeded; the waiver expired on schedule and the item passed at the quarterly re-run.

### 16.2 Scenario: the prompt "small change"

**Trigger.** A developer edits the shipment QA prompt to make answers friendlier, three sentences reworded. **Gates run.** G-04 and G-06 per the trigger table. **What happened.** The suite diff showed refusal rate down from 8 to 1 percent: the friendlier prompt had also softened the refusal instructions, and the model began guessing for out-of-KB questions. Two refusal cases failed.

**Resolution.** The change was held; the refusal block was restored verbatim; a new case pinning the refusal tone (friendly refusal, still a refusal) joined the suite. The re-run passed the same day. The cost of the ritual: one suite run and one rerun. The avoided cost: a week of confidently wrong answers and the support escalation that follows.

**Verdict logic.** First run: GATE FAIL (7.5, 5.7). After the fix: GATE PASS. The record pair (fail, then pass) is itself the audit trail showing the gate did its job.

### 16.3 Scenario: the Tuesday cost spike

**Trigger.** Daily spend triples overnight; dashboards show `cost.guard.degraded` flat but provider invoice climbing. **Gates run.** G-07 as incident review, plus G-05 because one suspicion is a loop change.

**What happened.** Traces showed a tenant running batch-like traffic through the interactive lane; the per-tenant cap existed but the lane separation item (8.4) had been N-A'd at launch because "there is no batch workload yet". The N-A had expired in reality: someone had built a batch on top of the interactive API.

**Resolution.** Lane separation implemented for that tenant, the N-A was retired from the run record's logic forever, and the quarterly calibration added the rule: an N-A that describes a temporary absence ("no batch workload yet") carries the date the absence stops being true, or it is a FAIL in costume.

**Verdict logic.** Incident review closed with two artifact changes (lane config, calibration note) and one re-run of G-07 for the affected feature. The gate set learned; that is the only kind of incident response that compounds.

---

## 17. Cross references and closing

### 17.1 Where each concern lives

| Concern | Gates (this file) | Rules | Laws | Workflows | Examples | FAQ |
| --- | --- | --- | --- | --- | --- | --- |
| Whether to use AI | G-01 | R-AI-08 | L-AI-01, L-AI-12 | WF-1 | 23 | patterns group |
| Bounding the task | G-02 | R-AI-01 to R-AI-08 | L-AI-01 | WF-1 to WF-3 | 1, 6, 7 | patterns group |
| Retrieval and grounding | G-03 | R-AI-09 to R-AI-18 | L-AI-03, L-AI-10 | WF-2 | 3, 4, 5 | RAG group |
| Prompting | G-04 | R-AI-19 to R-AI-28 | L-AI-06 | WF-4, WF-9 | 1, 2, 8 | prompting group |
| Agents | G-05 | R-AI-29 to R-AI-38 | L-AI-14, L-AI-15 | WF-3 | 6, 7 | agents group |
| Measuring quality | G-06 | R-AI-39 to R-AI-46 | L-AI-04 | WF-4, WF-9 | 8 | evals group |
| Cost | G-07 | R-AI-47 to R-AI-52 | L-AI-07, L-AI-08 | WF-8 | 9 | cost group |
| Privacy and safety | G-08 | R-AI-53 to R-AI-60 | L-AI-10 | WF-7 | 10, 12 | privacy group |
| Operating in production | G-09 | PR-091 to PR-102 | L-AI-12, L-AI-14, L-AI-15 | all | 14, 24 | operations group |

### 17.2 Pointers

- Preparing evidence for a gate: the examples file's artifact conventions section shows the shapes; its section 16.2 maps topics to gate items.
- Explaining a gate item to a newcomer: the why lines in each checklist item name the mechanism, and the laws file supplies the depth behind the mechanism.
- Debating whether a gate item applies: the marking rule in section 1.1 is the arbiter; if an item is genuinely wrong for the feature shape, it gets an N-A with a reason, and if that happens every quarter, the calibration retires or re-scopes it.
- After an incident: the scenario section shows the pattern -- fix, add a case or an item, re-run the owning gate, record the pair.

### 17.3 Closing

The nine gates compress into one sentence each: justify the model, declare the task, authorize the retrieval, version the prompt, bound the loop, pin the quality, cap the cost, protect the data, operate the whole. Everything else in this file -- marking rules, evidence standards, records, waivers, calibrations -- exists so those nine sentences stay true after the launch adrenaline fades. A gate that passes without evidence is a sentence nobody checked; a gate that fails and produces a fix is the system working. Run them in that spirit.
---

## 18. Gate adaptations by feature shape

The nine gates are cumulative for a system but not all mandatory for every shape. This section states, for five recurring feature shapes, which gates carry weight, which items are typically N-A, and which shape-specific items matter most. Use it to plan a gate session; the full checklists still govern the verdicts.

### 18.1 Retrieval assistant (RAG over private corpus)

**Weight-bearing gates.** G-03 carries the most risk (authorization, staleness, citations); G-04 and G-06 follow immediately.
**Typical N-A items.** G-05 entirely (no tools); G-02 items on tool allowlists are marked with the explicit empty-set evidence rather than N-A.
**Shape-specific emphases.** Empty-retrieval refusals (4.16), staleness policy (4.8), and citation verification (4.14) are the three items this shape fails in the wild. The follow-up-question path (rewrite with history, 4.12) is the second wave of failures, usually two weeks after launch when real conversations arrive.

### 18.2 Extraction batch (documents to structured fields)

**Weight-bearing gates.** G-02 (the schema is the product), G-06 (per-case graders on the extraction ladder), G-07 (batch caps and lanes).
**Typical N-A items.** G-05 entirely; G-03 items shrink to the ingestion half (chunking, metadata, freshness) because there is no interactive retrieval; G-08 still applies to the documents' contents.
**Shape-specific emphases.** The repair ladder's stage counters (G-04 item 5.10 extends here, via the examples topic 11), the poison queue destination (7.18 analog at the pipeline layer), and the batch window plus completion report (8.20). The classic failure is the silent empty result; the gate that catches it is the refusal-path item read in its batch form.

### 18.3 Bounded agent with tools

**Weight-bearing gates.** G-05 first and most; G-02 for the declaration that bounds it; G-07 for the loop budget; G-08 for anything a tool can touch.
**Typical N-A items.** Few, and their absence is suspicious: an agent without retrieval items means it never reads private context, and an agent without cost items means it has no budget object. Both are findings.
**Shape-specific emphases.** The approval path drilled live (6.5, 6.6, 6.7), idempotency keys on every retriable write (6.15), and exit-reason distribution (6.12). The failure signature of this shape is a loop that works in demos and halts or spends in production; the bounds items exist precisely for that signature.

### 18.4 Generative content feature (marketing copy, drafting surfaces)

**Weight-bearing gates.** G-08 (moderation with per-surface fail policy), G-04 (style and constraint blocks, refusal paths), G-06 (adversarial cases).
**Typical N-A items.** G-03 shrinks to the brand-corpus half; G-05 entirely unless the surface can post or send.
**Shape-specific emphases.** The fail-closed decision per surface (9.13), the adversarial eval set with pinned allow cases (the examples topic 12 suite), and the honest degraded state when moderation is unavailable. The classic failure is over-blocking legitimate harsh content, discovered by support complaints; the allow cases in the moderation suite are the counterweight.

### 18.5 Realtime or voice surface

**Weight-bearing gates.** G-03 and G-04 under latency pressure; G-08 for always-listening contexts; G-09 with a rehearsal emphasis.
**Typical N-A items.** Few; most items adapt rather than vanish -- streaming changes mechanisms, not requirements, as the examples file's streaming section states.
**Shape-specific emphases.** Latency budgets on every layer (10.1's dashboard with per-stage breakdown), the streaming moderation policy (screen the final text before persistence), and the interruption and barge-in handling recorded in the runbook. This shape's known coverage gap (section 13.3) means the calibration notes carry its adaptations until a dedicated gate exists; say so explicitly in the run record.

### 18.6 Mixed shapes

Most real features compose shapes: a support assistant with retrieval, a drafting surface, and a ticket-filing agent is 18.1 plus 18.4 plus 18.3. Compose gate sessions by running the union of weight-bearing gates and treating N-A as shape-specific, with the composition's risks (the agent reading retrieved content and then acting) checked in the stricter of the two shapes' items. The run record lists which shape-adaptation section governed the session, so the next reader knows why the marks look the way they do.

---

## 19. Quick reference: gate metadata

| Gate | Owner role | Heaviest co-signer | Typical duration with evidence | Blocking highlights |
| --- | --- | --- | --- | --- |
| G-01 | Feature engineer | Product owner | 20 min | 1.2, 1.6, 1.8 |
| G-02 | Feature engineer | Reviewing engineer | 30 min | declaration enforced in code (3.16) |
| G-03 | Feature engineer | Second-team challenger | 40 min | 4.1, 4.2, 4.3 |
| G-04 | Prompt author | Suite-access reviewer | 30 min | 5.17 (baseline diff) |
| G-05 | Agent author | Second engineer | 40 min | 6.4, 6.5, 6.7 |
| G-06 | Feature engineer | Re-running challenger | 30 min | 7.12 (baseline) |
| G-07 | Feature engineer | Budget owner | 30 min | 8.1, 8.2, 8.16 |
| G-08 | Feature engineer | Different-team challenger | 45 min | all authorization items |
| G-09 | Feature owner | Product + G-08 challenger | 45 min | 10.4, 10.7, 10.9 |

Durations assume the evidence culture of section 1.4: artifacts in known places, suites under fifteen minutes, dashboards linked from run records. A gate that repeatedly takes an afternoon is reporting an artifact problem, and the fix belongs to the artifact layout, not to the gate.

### 19.1 The gate session, as a ritual

1. Runner pre-fills marks and evidence links before the session; the session reviews, not gathers.
2. Challenger opens at least three evidence links of their choosing, plus every link attached to a blocking-highlight item.
3. Disagreements resolve by the marking rule; genuine gray areas become N-A with reasons or new items via maintenance.
4. The record is written and linked from the PR in the session; records written "later" are records that describe a different diff.
5. Waivers, if any, enter the register with owners and expiries before the verdict is declared.
6. Verdict declared; signatures applied; the next trigger for re-running this gate is noted in the record.

The ritual is deliberately short. Gates earn their place by catching things -- the scenarios in section 16 are the argument -- and they earn their keep by being cheap enough that nobody is tempted to skip them.
---

## 20. Anti-patterns in running gates

Observed failure modes of gate programs, with the correction. Each one looked reasonable to someone under deadline pressure, which is exactly why they are worth naming.

1. **The pre-marked gate.** The runner fills all marks PASS before the session and the meeting becomes a signing ceremony. Correction: the challenger opens evidence and flips any dead link to FAIL; after one such flip, pre-marking stops.
2. **The archaeology gate.** Evidence gathered live during the session turns a thirty-minute review into an afternoon. Correction: pre-fill is the runner's job; the session reviews. If archaeology is unavoidable, the artifact layout is the finding.
3. **The permanent N-A.** An item marked N-A every quarter with no reason beyond habit. Correction: calibration retires it or re-scopes it; N-A without reason is a mark, not a decision.
4. **The waiver that became a rule.** A waiver renewed twice, then thrice, then quietly forever. Correction: renewal twice goes to the team lead as a design decision; the register's expiry automation makes decay visible.
5. **The gate that never fails.** A quarter with zero FAILs across all gates usually means evidence quality collapsed, not that quality improved. Correction: the challenger's sampling rate rises; a deliberate hard case is added to one gate to test the program.
6. **The launch-day gauntlet.** All nine gates run the day before launch, discovered problems treated as schedule friction. Correction: gates ride the trigger table (section 1.3); launch day should confirm, not discover.
7. **The gate as punishment.** A FAIL is treated as blame rather than information, so the next runner marks honestly-failing items as N-A. Correction: verdict language stays about artifacts; the record never names culprits, and calibration reads N-A trends for this symptom.
8. **The vendor-passed gate.** Vendor certification pasted as evidence for composition-level items. Correction: vendor docs count only for the vendor's component; the composed system runs its own gates (section 15, Q5).
9. **The immutable checklist.** No item has changed in a year despite two incidents. Correction: the incident-to-item pipeline (12.3, question 4) is the heartbeat; two incidents with zero item changes is a program finding.
10. **The gate record nobody can find.** Runs exist but no PR links to them. Correction: record linking is part of the session (19.1); unlinked records are treated as not having happened.
11. **The two-person rule honored in name.** The challenger is from the same feature team and defers to the runner. Correction: challenger rotation by team (12.4); a defer-heavy challenger is logged in calibration.
12. **The partial-record launch.** G-09 passes with prior gates "assumed done". Correction: 10.4 requires the record chain; assumed gates are the single most common source of launch-week discoveries.

Every anti-pattern above resolves the same way: the gate set is an instrument, and instruments need calibration, honest readings, and operators who trust bad news. The program that never produces a FAIL is not a good program; it is a program with its alarm disconnected.

---

## 21. Self-test: is your gate program alive?

Answer these twelve questions about the last quarter. Honest answers locate the program on the spectrum from instrument to ritual; every "no" names the section that fixes it.

1. Did at least one gate produce a FAIL that led to a real fix? (section 16)
2. Did any gate re-run from a trigger-table change, not just at launch? (section 1.3)
3. Can every launch be traced to a complete record chain without asking anyone? (section 11.5)
4. Did the challenger open evidence in every session, including one that flipped a mark? (section 1.5)
5. Are all waivers in the register with owners and unexpired dates? (section 11.4)
6. Did the quarterly calibration note ship with at least one item change? (section 12.3)
7. Do run records pin artifact versions, so old verdicts remain meaningful? (section 11.1)
8. Are gate durations near the table in section 19, rather than in hours? (section 1.4)
9. Did any incident in the quarter produce a new or reworded item in the same quarter? (section 12.3)
10. Do N-A rates stay under a third per gate group, with reasons attached? (section 1.1)
11. Did a gate session ever change a launch or rollout decision? (section 15, Q10)
12. Would a stranger, reading only the records, understand what was gated and why it passed? (section 11.2)

Nine or more "yes" answers: the program is an instrument. Five to eight: it is drifting toward ritual; pick the two weakest answers and fix them this quarter. Fewer than five: stop adding features to the gate set and repair the record-and-evidence culture first; a gate program on top of missing artifacts is a filter for optimism, not for risk.

---

## 22. Version note and scope

This file governs process, not obligation: the items restate and group obligations that live normatively in the rule catalog and the controls. Two scope rules follow:

- **No new obligations here.** A gate item that expresses an obligation the catalog does not contain is a bug in the mapping (section 13.2); the obligation enters the catalog first, then the gate item references it.
- **Gates do not replace judgment.** They concentrate it: the twenty-minute session exists so judgment is spent opening artifacts and challenging marks, not reconstructing context. Where an item cannot capture a judgment your product needs, the right move is a new item with an evidence hint, not a private veto.

When this file conflicts with the rule catalog or the controls, they win and this file is corrected in the same maintenance pass, matching the convention of the workflows file. When it conflicts with convenience, it wins, because convenience is the voice that signed the incident report last time.
---

## 23. Facilitator script for a gate session

A run-of-show for the first few sessions, until the ritual is muscle memory. The facilitator is usually the runner; the script keeps the session at its twenty-to-forty-minute target.

1. **Open (two minutes).** State the gate, the change, and the artifact versions. Confirm everyone can open the record draft.
2. **Walk blocking highlights first (five to ten minutes).** Open every evidence link attached to the gate's blocking-rule items. If one fails to open, mark FAIL and continue; blocked items get fixed after the session, not during.
3. **Sample remaining items (ten minutes).** Challenger picks three or more items at random; open their evidence. Runner answers for the rest on the pre-filled marks.
4. **Handle gray areas (five minutes).** Anything genuinely ambiguous becomes N-A with a reason and initials now, or a maintenance proposal noted in the record. No item stays unmarked.
5. **Waivers (two minutes).** For any outstanding FAIL the team wants to accept: write the register entry in the session, owner and expiry included, or the verdict is GATE FAIL.
6. **Close (three minutes).** Declare the verdict, apply signatures, link the record from the PR, and state the next trigger that re-runs this gate.

Facilitation notes: the session debates evidence, not effort; "we worked hard on this" is not a mark. The facilitator keeps the record open and edits live, so the record reflects what was actually checked. And when the session runs long, the correct output is a note that the artifact layout needs work, not a shorter challenger sampling.

---

## 24. Evidence starter kit per gate

Where the typical artifacts live in a repository that adopted the examples file's conventions. Teams with different layouts translate the paths; the constant is that each artifact has one obvious home and the record links it.

| Gate | Typical artifacts | Usual home |
| --- | --- | --- |
| G-01 | Problem statement, baseline note, decision record | docs/designs/<feature>/ |
| G-02 | Declaration, schema, validator tests, stop config | specs/, app/<feature>/, config/ |
| G-03 | Cross-tenant test, sweep note, golden set, recall report | tests/, docs/decisions/, evals/ |
| G-04 | Prompt files, suite report, injection suite, model pin | prompts/, evals/, config/ |
| G-05 | Allowlist, tool schemas, approval log, step trace | config/, app/agents/, traces/ |
| G-06 | Suite files, fixtures, run reports, spot-check notes | evals/, evals/runs/ |
| G-07 | Cap config, ledger design, routing table, dashboards | ops/, app/cost/, dashboards |
| G-08 | Inventory, redaction path, retention config, drill notes | specs/, app/privacy/, ops/ |
| G-09 | Dashboards, drill notes, runbook, rollout plan, sign-offs | runbooks/, ops/, docs/launch/ |

Two habits make the kit work: every artifact named in a run record is either a path or a link (never a description), and every directory above has a one-line README saying what belongs there. The README is what a new engineer reads instead of asking the runner where things live.

---

## 25. Rolling out the gate program in a team

For teams adopting the gates on existing features, an adoption sequence that avoids the big-bang failure:

1. **Start with G-06 and G-07 on one real feature.** Evals and cost are where existing features bleed first, and both gates produce immediate, visible wins (a caught regression, a capped tenant).
2. **Add G-02 for every new feature from now on.** Declarations are cheapest when written before code; retrofitting declarations onto live features is a scheduled task, not a gate session.
3. **Run G-03 and G-08 against existing retrieval features.** The cross-tenant test usually finds something; schedule remediation with the same seriousness as the finding.
4. **Introduce G-04 when the next prompt change happens.** The first run establishes the baseline; the second run proves the ritual.
5. **Adopt G-05 with the next agent change.** Existing agents get their bounds measured before the gate runs, because bounds-from-measurement is the item that needs lead time.
6. **Schedule G-09 for the next launch regardless of feature age.** The drill items (rollback, kill switch, paging) pay for themselves on the first incident.
7. **Hold the first calibration at the end of the quarter**, publish the note, and ship the item changes. The first calibration is what converts the program from a document into a loop.

Rollout notes: adopt gates against real work, never as a training exercise on a toy feature, because the value only shows under real stakes. Expect the first month to be noisy -- most programs surface two or three pre-existing gaps in week one -- and treat the noise as the product working. And keep the print pack (section 14) in the on-call handbook from day one; responders adopt gates before planners do, because responders see what the gates are for.
---

## 26. Adaptation item bank

Ready-to-use item wordings for shapes the nine gates cover only partially. Append these to the relevant gate's checklist section in the run record when the feature shape calls for them; the base gate's items still apply. Each item follows the standard shape so the marks and evidence rules work unchanged.

### 26.1 Streaming responses (append to G-04)

- [ ] A1  Validation and citation verification run on the full accumulated output before the final event is persisted.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: streaming handler code; one persisted record matching the final event.
- [ ] A2  Streamed deltas are never persisted; only the validated final payload is stored.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: persistence code path; storage sample.

### 26.2 Realtime and voice (append to G-03, G-08, G-09)

- [ ] B1  Per-stage latency budgets (transcribe, retrieve, generate, speak) are measured and alerted separately.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: stage-timing dashboard.
- [ ] B2  Always-listening data handling is explicit: what is buffered, for how long, and when it is discarded.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: buffer lifecycle config; retention note.
- [ ] B3  Interruption and barge-in behavior is defined and tested, including partial-output cleanup.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: drill or test recording the cleanup path.

### 26.3 Multi-agent systems (append to G-05)

- [ ] C1  Each agent has its own allowlist; no agent inherits another's tools implicitly.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: per-agent allowlist config.
- [ ] C2  Handoffs between agents are logged with the payload and both agents' versions.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: handoff trace sample.
- [ ] C3  A parent's budget bounds its children; a child cannot reserve against the parent unboundedly.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: budget delegation code.

### 26.4 Self-hosted models (append to G-07, G-08)

- [ ] D1  Serving-stack failures (GPU saturation, queue depth) are monitored as first-class signals, not silent latency.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: serving dashboard.
- [ ] D2  Checkpoint and quantization hashes are pinned and recorded like provider model versions.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: pin config; eval report fields.
- [ ] D3  Moderation and PII controls for the self-hosted path run with the same fail-closed policy as hosted paths.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: policy config parity check.

### 26.5 On-device and edge inference (append to G-07, G-08)

- [ ] E1  Model assets are versioned in the release pipeline; an app build pins its model build.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: release manifest.
- [ ] E2  Telemetry from on-device inference respects the same redaction and minimization rules as server paths.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: telemetry payload sample, redacted.
- [ ] E3  Fallback from on-device to server inference is a declared, tested path with its own cost accounting.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: fallback config; cost fields.

### 26.6 Fine-tuning pipelines (append to G-06, G-08)

- [ ] F1  Training data provenance is recorded: sources, classifications, and consent basis per class.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: dataset manifest.
- [ ] F2  Evaluation of a fine-tune runs the product's pinned suite, not only training-time metrics.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: suite report for the candidate checkpoint.
- [ ] F3  Rollback from a deployed fine-tune to the prior checkpoint is tested like a prompt rollback.
      Mark:  [ ] PASS   [ ] FAIL   [ ] N-A
      Evidence: rollback drill timing.

### 26.7 Using the bank

Items enter a run record only when their shape applies, and an appended item carries the same evidence standard as any base item. When the same adaptation applies to every feature of a shape across the team, promote the items into the base gate through maintenance (section 12.1) instead of re-appending them per run; the bank is a staging area, not a permanent workaround.

---

## 27. Session minutes template

A minimal minutes document, filled during the session and linked from the run record. It exists because the record shows verdicts; the minutes show the conversation that produced them.

```text
gate session minutes
gate:               G-03 Retrieval
feature:            shipment_qa
date:               2024-06-11
attendees:          rb (runner), mp (challenger), sk (owner)

evidence opened:    4.2 test_ct_zero_leak (rewritten assertion shown live)
                    4.6 sweep note docs/decisions/chunk-size-sweep-2024-06.md
                    4.12 trace tr-9931 (raw/used pair)
marks changed:      4.2 PASS (after assertion fix in session)
gray areas:         none
N-A reasons:        4.4 n/a (no compliance requirement for query logs at this tier) [rb]
waivers:            none
proposals:          new item: stale-version shadow-query monitor (maintenance, 12.1)
verdict:            GATE PASS
follow-ups:         none blocking; proposal owner mp, due next calibration
```

Minutes rules: they record what was opened and what changed, not a transcript; proposals go to maintenance, not into the session; and any follow-up with a due date gets an owner, because a follow-up without an owner is a wish with a calendar entry. Teams that keep minutes for a quarter report the same effect as code review comments: the reasoning survives the personnel.

---

## 28. Glossary of gate terms

Definitions for this file's own vocabulary, so run records read the same way across teams. Terms used identically elsewhere in the skill link instead of redefining.

- **Mark.** The per-item verdict: exactly one of PASS, FAIL, N-A, written by filling the box. A blank is not a mark; it is an incomplete gate.
- **Evidence.** The artifact named on an item's evidence line: a path with a locator, a run id, a trace, a drill note, a screenshot. Governed by the standard in section 1.2.
- **Blocking item.** An item whose FAIL blocks launch outright, named in each gate's blocking rule. Waiving one requires the stated review, not just an owner.
- **Run record.** The immutable document per gate run: marks, evidence, waivers, verdict, signatures, artifact versions. Defined in section 11.
- **Gate run.** One execution of one gate against one artifact version. Re-runs happen per the trigger table in section 1.3, not per calendar.
- **Trigger.** A change that mandates re-running a gate; the table in section 1.3 maps change domains to gates.
- **Waiver.** A registered, expiring exception to a FAIL. Owned, dated, and visible in the register; renewed twice, it becomes a design decision.
- **N-A.** Not applicable, with a reason and initials. Rates above a third per group signal a scope mismatch per section 1.1.
- **Calibration.** The quarterly reading of run records that produces item changes. The loop that keeps gates instruments rather than rituals.
- **Print pack.** The one-page summaries in section 14, for screening when the full checklist will not travel; never a substitute for a full run.
- **Minutes.** The session document recording what evidence was opened and what changed; linked from the run record per section 27.
- **Adaptation.** An item from the bank in section 26 appended for a feature shape. Promoted into base gates through maintenance when it applies team-wide.
- **Verdict.** The gate's final state: GATE PASS, GATE PASS WITH WAIVERS, or GATE FAIL. Declared in the session, signed in the record.
- **Baseline.** The recorded run a diff is measured against; without one, quality conversations are opinions (G-06 item 7.12).

A note on tone: the vocabulary is deliberately plain. Gates fail in the gap between what a runner meant and what a challenger read; shared, boring words close that gap better than clever ones.

---

## 29. Cost incident playbook walkthrough

The cost gate (section 8) verifies that caps, routing, caching, and ledgers exist before launch; this section walks one cost incident end to end so those controls are rehearsed while calm, in the same spirit as the drills G-09 requires. It uses the vocabulary of the controls file (PR-092 token costs, PR-093 spend caps) and the trace conventions of the examples file. Read it once as a document, then again with the dashboards open during a real incident. The steps assume a hosted provider with per-request token accounting; a self-hosted serving stack substitutes queue depth and GPU saturation for the token fields, per the adaptation items in section 26.4.

### 29.1 Detecting a cost blowup from traces

The ledger says that spend grew; traces say why. Detection is always a comparison against a baseline window (the trailing seven-day same-hour window works), never against an absolute number, and the comparison runs over per-trace derived fields rather than the daily total. Five fields carry most of the signal:

1. **Unit cost per successful task.** Spend divided by traces that ended in a validated, shipped answer. A daily total can triple because volume tripled -- growth, not an incident; per-task cost tripling at flat volume is an incident.
2. **Input-token distribution shift.** Compare p50 and p95 input tokens per call against baseline. Creeping p95 with flat p50 usually means a few tenants or a few query shapes grew context, not the fleet.
3. **Tool-call multiplicity.** Mean and max tool invocations per trace. A mean drifting from 2.1 to 3.0 in a week is a slow leak; a max that touches the loop bound every run means the bound, not the task, is terminating traces.
4. **Cache hit rate.** A drop from 60 to 5 percent converts every trace into full-price tokens overnight. Correlate the drop time with deploys before blaming usage.
5. **Model mix drift.** The share of calls served by the strong model instead of the routed fallback. A routing regression silently reprices the whole feature at premium rates.

A trace excerpt annotated the way an incident reviewer reads it:

```text
trace tr-88124   tenant=acme   feature=shipment_qa   task=answer_with_citations
  model_calls: 9                     <-- baseline is 2-3; nine calls means a loop is walking, not working
  input_tokens: 61,440 total         <-- per call: 9.2k, 11.1k, 12.4k ... 13.0k; growing input = context hoarding
  tool_calls: search_inventory x7    <-- identical query, page=1, seven times: a loop, not a search
  output_tokens: 6,102               <-- for one 180-word answer: no length constraint on the generator
  cost_usd: 0.412                    <-- baseline for this task is 0.018; 23x
  verdict: schema_fail               <-- nine calls were paid for and a refusal shipped anyway
```

Read the annotations in the order shown: multiplicity first, because it multiplies everything downstream; input growth second, because it compounds per call; output bloat third; the verdict last, because it converts "expensive" into "expensive and broken". A trace that is expensive and correct is a tuning task; a trace that is expensive and failed is an incident. When the pattern appears across tenants, freeze first (29.2) and diagnose second -- diagnosing at full burn is how a two-hour incident becomes a two-day one.

Pull the comparison with one query per signal, save the outputs into the incident document, and link them from the run record the same way gate evidence is linked. "It looked expensive" is not detection; a saved p95 comparison with a time range is, and it is the same artifact the post-incident re-run of G-07 will ask for.

The standing queries, kept in the runbook so detection does not depend on whoever is on call:

```text
# ops/cost/detection-queries.txt -- one per signal, each returns a windowed series
Q1  unit_cost:    sum(cost_usd) / count(distinct trace where verdict=shipped)  group by hour, feature
Q2  token_shift:  percentile(input_tokens, 50), percentile(input_tokens, 95)   group by hour, feature
Q3  multiplicity: avg(model_calls), max(model_calls)                           group by hour, feature
Q4  cache:        cache_hit_rate                                              group by hour, feature
Q5  model_mix:    share(model=strong)                                         group by hour, feature
```

Two detection habits make the queries work. First, alert on the ratio to baseline, not the raw value: a feature that costs five cents a task tripling is a smaller incident than a one-dollar task doubling, and ratios self-adjust for volume. Second, keep one canary trace per feature -- a replayed pinned request whose cost is tracked daily -- because a canary that doubles while live traffic looks stable points at deploy-time causes (prompt size, routing, keys) rather than usage.

### 29.2 Freezing spend: the containment ladder

Containment precedes diagnosis. The ladder has five rungs; escalate when the signal persists for two consecutive monitoring intervals after the previous rung, and record every rung in the incident document as it is pulled, not afterward.

| Rung | Action | Who can pull | Reversal |
| --- | --- | --- | --- |
| L0 | Observe: snapshot baselines, open the incident document | On-call | None needed |
| L1 | Tighten caps: cut tenant and feature daily caps to a fraction | On-call | Config change |
| L2 | Downgrade routing: strong model to fast model for the affected feature | On-call with owner ack | Config change |
| L3 | Kill switch: the feature returns refusal copy; zero model calls | Owner or above | Config plus deploy |
| L4 | Org freeze: pause all AI spend except evals on pinned fixtures | Owner plus one reviewer | Incident closure |

A mid-incident cap file at L2, with the annotations the record needs:

```yaml
# ops/cost/caps.yaml -- pulled at 14:02, incident COST-114, by ops-oncall
defaults:
  daily_usd: 900             # was 2400; L1
  per_tenant_daily_usd: 75   # was 400; L1
  per_task_usd: 0.06         # NEW: was implicit; made explicit after tr-88124
routing:
  shipment_qa:
    model: fast              # was: strong; L2 downgrade, owner ack mp
    fallback: fast
kill_switches:
  shipment_qa: false         # L3 flips this to true; feature serves refusal copy
```

Three rules govern the freeze. First, freeze with scope: cap the affected feature and tenants, not the product, unless the cause is shared infrastructure. Second, evals keep running during a freeze on pinned fixtures at pinned settings -- a freeze that also stops the eval pipeline blinds the team exactly when quality questions matter most. Third, every rung carries a named puller and a timestamp; an unrecorded rung is invisible to the post-incident re-run of G-07 and gets rediscovered as a surprise by the next person reading the cap diff.

The freeze log rides inside the incident document and is kept live during the incident, not reconstructed afterward:

```text
freeze log -- incident COST-114
L0  13:55  detected    unit_cost ratio 23x vs baseline (Q1)          by: ops-oncall
L1  14:02  caps cut    daily 2400->900, tenant 400->75               by: ops-oncall
L2  14:19  downgraded  shipment_qa strong->fast, owner ack mp        by: ops-oncall
L3  14:41  kill switch shipment_qa=true, refusal copy served         by: owner sk
L4  --     org freeze  (not pulled; L3 stopped the bleed)
```

The log's value shows at restore time: rungs come back in reverse order, one per interval, and the entry that did not work is as important as the one that did. A rung that was pulled and changed nothing is a diagnosis in itself -- it says the burn is coming from a surface the rung does not cover.

### 29.3 Root-cause patterns

The patterns below cover most cost incidents. Each names the trace signature that identifies it, the first fix that stops the bleeding, and the gate item that should have caught it.

| Pattern | Trace signature | First fix | Gate item |
| --- | --- | --- | --- |
| Tool-loop multiplication | Same tool called repeatedly with near-identical args | Per-tool bound plus a convergence check | G-05 item 6.4 |
| Context hoarding | Input tokens grow every call within one trace | Ship deltas; summarize or drop earlier tool output | G-04 item 5.9 |
| Retry storm | Many calls, one trace id, client-side timeout errors | Backoff with jitter; cap retries at two | G-07 item 8.5 |
| Retrieval fan-out | One user query spawns many embedded subqueries | Cap subquery count; dedupe before embedding | G-03 item 4.10 |
| Abandoned streams | Output tokens billed, responses never delivered | Validate before the final frame; cancel at disconnect | A1-A2 (26.1) |
| Cache-key drift | Hit rate falls at a deploy boundary; keys include volatile fields | Move volatile fields out of keys | G-07 item 8.7 |
| Batch leakage | Nightly spend spike with no interactive traffic | Separate cap and key for batch jobs | G-07 item 8.3 |
| Duplicate ingestion | Same document embedded many times in one window | Content-hash dedupe in the indexer | G-03 item 4.7 |
| Prompt-size regression | p95 input tokens step up at one prompt version | Diff the resolved prompt against the prior version | G-04 item 5.3 |
| Tenant burst | One tenant's spend share jumps above its traffic share | Per-tenant cap plus a usage review | G-07 item 8.4 |
| Schema-repair loop | Repair-once became repair-many; retry field is hot | Enforce the repair-at-most-one rule in code | G-04 item 5.6 |
| Eval against prod | Spend from internal tooling on live traffic and live caps | Evals run on pinned fixtures behind a separate key | G-06 item 7.4 |

Two patterns earn a second paragraph because they account for most first incidents. **Tool-loop multiplication** looks like an agent thinking harder; it is an agent with no convergence criterion. The fix is not a smaller step cap -- it is a check that asks whether the last action changed anything, and a stop when it did not. The bounded-task law (L-AI-01) calls this the difference between a loop bound and a goal condition; only one of them ends the loop for the right reason. **Context hoarding** accumulates because every call carries the full prior transcript by default; the fix is an explicit context assembly step with a token budget, so the generator sees the window that matters rather than everything that ever happened. Both fixes are two-to-ten lines of calling code, which is why the G-05 and G-04 items exist: they force the question while the code is being written, when the fix is cheap.

### 29.4 Annotated examples

Example 1: the loop, before and after. The BAD trace pays for exploration without progress; the GOOD trace stops when an action stops changing the world.

```text
BAD   trace tr-88124
  14:01:03  search_inventory(q="shipping delay", page=1)  -> 240 hits
  14:01:11  search_inventory(q="shipping delays", page=1) -> 240 hits   # plural, same result
  14:01:19  search_inventory(q="delay shipping",  page=1) -> 240 hits   # reordered, same result
  14:01:27  search_inventory(q="late shipment",   page=1) -> 240 hits   # still no progress check
  ... seven calls, 61k input tokens billed, verdict schema_fail

GOOD  trace tr-88155   (after fix: convergence check + per-tool bound of 3)
  14:22:04  search_inventory(q="shipping delay", page=1)   -> 240 hits
  14:22:09  convergence_check(last_two_actions)            -> NO_CHANGE
  14:22:09  stop(reason="no new information from retrieval")
  verdict: refusal citing the corpus state                            # 2 calls, 0.019 USD
```

The fix cost a few lines of agent code and one eval fixture; the fixture is what makes the fix permanent, because G-06 re-runs it on every agent change and the step-trace assertion pins the convergence stop (R-AI-38).

Example 2: cache-key drift, read from the ledger rather than one trace. Volume flat, spend flat, cost per trace doubled -- the signature that sends you to the key definition instead of the model.

```text
ledger window 13:00-14:00, feature=shipment_qa
  13:00-13:40   traces 4,120   hit_rate 0.58   usd/trace 0.021
  13:40-14:00   traces 1,980   hit_rate 0.02   usd/trace 0.044
  deploy 13:41: prompt@v41 -> prompt@v42   # v42 embeds a request id in the cache key "for debugging"
```

The key fix is subtractive: the request id moves into trace metadata, where observability wants it, and out of the cache key, where it defeats caching. The gate hook is G-07 item 8.7, and the maintenance output is a lint that fails any cache key containing a request-scoped field.

Example 3: tenant burst, read from attribution. The ledger by tenant shows one tenant at 60 percent of feature spend while its request share is 9 percent -- the cap configuration said this was impossible, which means the cap is not on every path.

```text
ledger by tenant, 24h window, feature=shipment_qa
  acme      usd 412.00   requests 8,100   (9% of requests, 61% of spend)
  others    usd 262.00   requests 81,900
  cap check per_tenant_daily_usd=400: acme at 103% -> cap fired at 23:40? NO
  path check: acme uses the batch endpoint; batch paths were never capped
```

The diagnosis chain is the point: attribution said which tenant, the cap check said the cap never fired, and the path check said why. The fix caps every path that spends, batch included, and the eval fixture is a batch job pointed at a staging tenant to prove the cap trips. This is the incident that justifies G-07 item 8.3's wording -- caps per surface, not caps per product.

### 29.5 Closing the incident and feeding the gates

An incident that ends at "spend is normal again" repeats itself. Close it with the same rigor the gates use, in this order:

1. Restore rungs in reverse order, one per monitoring interval, with the same signals that detected the incident watching the restore.
2. Write the incident note: timeline, rung log, root cause from 29.3, cost impact in dollars and in unit cost, and the trace ids that tell the story.
3. Re-run G-07 with the incident note as evidence; the gate asks what changed, and the note is the answer.
4. Re-run G-06 if any prompt, routing, tool schema, or corpus change shipped during the fix.
5. Add the breaking case as an eval fixture so the regression is caught at merge time from now on.
6. Convert the root cause into one maintenance proposal (section 12.1): a new item, a reworded item, or an artifact convention change.
7. Update the runbook entry with anything the ladder got wrong -- the next incident runs the ladder as written, so it must be true.

The note itself is short and structured; it exists so the G-07 re-run has evidence and the next incident has a prior:

```text
incident note -- COST-114 (one page, linked from the G-07 re-run record)
impact:      usd 3,180 over 2h46m; unit cost 23x baseline for shipment_qa
timeline:    13:55 detected (Q1) -> 14:02 L1 -> 14:19 L2 -> 14:41 L3 -> 16:41 restored
root cause:  agent loop without convergence check (pattern: tool-loop multiplication)
traces:      tr-88124 (broken), tr-88155 (fixed path), ledger window 13:00-14:00
fixtures:    evals/fixtures/agent-loop-no-progress.json added, caught at merge from now on
items:       G-05 6.4 reworded to name convergence checks; proposal P-2024-18
rungs fixed: L2 downgrade ineffective (burn was on batch path) -- runbook updated
```

### 29.6 Rehearsal: the quarterly cost drill

The walkthrough is only worth what its worst rehearsal proves. Once a quarter, G-07's session includes a thirty-minute drill on staging: replay the canary workload against a deliberately broken agent (loop bound removed), watch the detection queries fire, pull L1 and L2 for real, and time the whole path from anomaly to freeze log entry. The drill produces two numbers -- detection lag and freeze lag -- and the drill note joins the run record as evidence for the detection items the same way the rollback drill feeds G-09.

A drill that never trips the detection queries is a finding about the queries, not about the drill; tune the ratios and re-run. A drill where the freeze log is reconstructed from memory afterward is a finding about the freeze log. Both findings are cheaper on staging than in production, which is the entire argument for spending thirty minutes a quarter on a scenario that might never happen -- and will, once, at the worst possible hour.

### 29.7 First-hour checklist

The first sixty minutes, as a printable sequence for the on-call engineer. It assumes the detection queries fired and nothing else has been done:

```text
first hour -- cost incident
[ ] 00-05  Open the incident document; paste the firing query output with its window.
[ ] 05-10  Confirm scope: which feature, which tenants, live or batch path (Q5, path check).
[ ] 10-15  Pull three expensive traces and annotate them like 29.1; name the candidate pattern.
[ ] 15-25  Pull L1 (caps). Record puller and time in the freeze log.
[ ] 25-35  Watch two monitoring intervals. Signal persists -> pull L2 (downgrade); ack from owner.
[ ] 35-50  If the pattern is loop-shaped, pull L3 (kill switch) rather than tuning caps forever.
[ ] 50-60  Post a one-paragraph status: impact so far, rungs pulled, next decision point.
```

The checklist deliberately spends its first fifteen minutes on scope and annotation, not on fixes: the pattern named at minute fifteen decides which rung actually works, and skipping it is how teams end up pulling every rung in order while the real burn runs on a path no cap covers.

The measure of a closed incident is not that spend recovered; it is that the same class of blowup is now caught by a gate item or an eval fixture before it reaches the ledger again. An incident that produces neither a fixture nor an item was survived, not closed.

---

## 30. Checklist adoption notes

The gates assume a runner, a challenger, and an owner, plus artifacts that live in predictable homes. Teams of one to five have neither the people nor yet the artifact layout, and pretending otherwise produces theater: marks with no evidence, sessions with no challenge. This section is the honest scale-down -- what to collapse, what to keep, and how to defer an item without lying on the record. Nothing here touches the evidence standard (section 1.2) or any blocking rule; it removes ceremony that only pays off above five people.

### 30.1 Tailoring the gates for solo and small-team projects

Role collapse is the main adjustment and time is the second. What survives at every size:

- **Runner and challenger separated by time, not by person.** Draft the marks and evidence, then re-open three evidence links the next morning before declaring the verdict. Fresh eyes on your own evidence catch most of what a second engineer would; a calendar gap is a cheap challenger.
- **Owner is whoever holds launch authority**, even when that is the same person. The signature still means "I checked the blocking items' evidence"; on a solo project it is the one signature that cannot be skipped.
- **One session, several gates.** A small change can run G-02, G-04, and G-06 in a single sitting; the gates are cumulative anyway (section 1.3), and one run record may contain several gate blocks with separate verdicts.
- **Records live in the repository.** One markdown file per run under docs/gate-records/, named by date and gate, linked from the PR. A repo file is evidence storage, history, and calibration input at once; no ticket system required.
- **Blocking items stay blocking.** The tailoring drops ceremony, never the blocking rule: evals before merge, caps before launch, privacy inventory before any new data class.

Session shape by team size:

| Team size | Session shape | Gates that stay individually run |
| --- | --- | --- |
| 1 | Self-review with a next-day evidence pass | G-06, G-07 |
| 2-3 | Pair session; the reviewer challenges evidence live | G-06, G-07, G-08 |
| 4-5 | Standard session; runner and challenger rotate per feature | G-06 through G-09 |

Evidence without dashboards is the usual worry. A screenshot of a local eval report, a committed JSON run file, a notebook cell output checked in as text -- all valid evidence under section 1.2, because the standard is "another person can open it", not "it lives in a monitoring stack". The moment a second person joins, move run reports into version control before anything else; shared artifacts are the first thing a new teammate needs and the last thing a solo setup tends to have.

One more solo trap deserves its own paragraph: the self-waiver. A solo runner can both fail an item and wave it through in the same hour, which converts the waiver register into a diary of moods. The tailoring rule is that solo waivers expire in days, not quarters, and each one names the condition that would make the item pass. If you cannot name that condition, the item is not waived; it is deferred, and 30.2 applies.

The minimum artifact set for a solo repo is smaller than the starter kit in section 24 and fits in four directories:

```text
docs/designs/       decision records (G-01) and declarations (G-02)
evals/              fixtures plus run reports as committed JSON (G-06)
ops/                caps, routing, kill switches, detection queries (G-07)
docs/gate-records/  one markdown file per gate run, linked from the PR
```

Four directories is the floor, not the goal: the moment a fifth artifact type appears twice, it gets a home and a one-line README, per the convention in section 24. The test stays the same -- a stranger (or the same engineer in six months) can find any artifact a record names without asking anyone.

### 30.2 Deferring gates honestly

A gate that does not apply is a fact about the feature shape, not an excuse, and the record distinguishes three deferral shapes:

- **N-A** -- the item cannot apply to this feature shape, for this run and this shape. Reason plus initials, per section 1.1. Example: G-05 items on a feature with no agent.
- **DEFERRED** -- the item will apply, but a named trigger has not fired yet. The deferral carries the trigger condition and the owner. Example: human-approval items deferred until the feature writes to production systems.
- **WAIVED** -- the item applies and currently fails; the team accepts it for a bounded time. Owner and expiry, per section 11.4.

A deferral block in a run record, all three shapes in one place:

```text
# deferral block -- each line self-explanatory to a stranger
N-A:       6.9  streaming items -- no streaming surface in this feature [rb]
DEFERRED:  5.7  approval items -- activate when tool writes leave staging
                (trigger: first PR that grants a tool production scope) [rb]
WAIVED:    8.6  retention job -- expires 2024-09-30, owner sk, ticket PRIV-41
```

Per-gate honesty notes, from what run records actually show. G-01 and G-02 are almost never N-A -- every feature has a need question and a boundary, and N-A there usually means the feature was never bounded, which is the failure the gate exists to catch. G-03 is legitimately N-A for non-retrieval features and no others. G-05 is N-A whenever no agent exists; check the declaration, not the wish that the feature were simpler than it is. G-08 items are N-A only when the feature provably touches no personal data, which is rarer than assumed -- query logs, eval fixtures, and traces are data too. G-09 items are N-A only for internal-only tools with no launch surface, and even then the kill-switch item applies to anything with a model call.

Anti-patterns to refuse in review:

- **Bulk N-A.** More than a third of a gate N-A means the gate was run against the wrong shape (section 1.1); stop and re-read the purpose line instead of finishing the sweep.
- **Permanent DEFERRED.** A deferral with no trigger is a waiver without an expiry, which is the weakest position on the record. If nothing would ever activate it, it is N-A; say so.
- **The N-A-everything new feature.** Usually three features wearing a trench coat; split the feature before any gate runs, and each part's N-A rate collapses on its own.

Which items are plausibly deferrable per gate, as a screening table -- a deferral that does not appear here needs a stronger reason in the record:

| Gate | Plausibly N-A or DEFERRED when ... | Almost never deferrable because ... |
| --- | --- | --- |
| G-01 | Re-run items when the task shape is unchanged | The need question is the feature's license to exist |
| G-02 | Tool-specific items on features with no tools | The boundary and schema items cover every shape |
| G-03 | Cross-tenant items on single-tenant internal tools | Freshness and grounding apply to any retrieval |
| G-04 | Localization items before the feature ships localized | Validation and refusal items apply to every output |
| G-05 | All items when no agent exists (verified, not assumed) | The declaration that says so is itself G-02 evidence |
| G-06 | Streaming/multi-turn items before those surfaces exist | Baseline and suite items are the floor for every change |
| G-07 | Batch and fine-tune items before those paths exist | Caps and per-task attribution apply from the first call |
| G-08 | Retention-job items before logs accumulate | Inventory and redaction items apply to any personal data |
| G-09 | Launch-surface items for internal-only tools | Kill switch and refusal copy apply to anything with a call |

### 30.3 Evidence quality per gate

Weak and strong evidence per gate, so a solo runner can self-grade an evidence line before anyone else sees it. The pattern is uniform: weak evidence asserts, strong evidence locates.

- **G-01:** weak -- "AI is clearly needed here" in the PR body. Strong -- a decision record naming the deterministic baseline's measured error rate and the threshold the task requires.
- **G-02:** weak -- the declaration restates the feature name. Strong -- bounds in config with a validator test that fails on violation, cited by file and line.
- **G-03:** weak -- "retrieval works well." Strong -- a golden-set recall number with a run id, plus cross-tenant test output showing zero leaks.
- **G-04:** weak -- a screenshot of one nice answer. Strong -- the suite diff between the prior prompt version and this one, on the pinned fixture set.
- **G-05:** weak -- "the loop has a cap." Strong -- a step trace showing the cap, the convergence stop, and the measured step distribution.
- **G-06:** weak -- "evals pass." Strong -- the run report with artifact versions pinned and the baseline it was diffed against.
- **G-07:** weak -- "costs are fine." Strong -- the cap config as merged, a dashboard link with a time range, and one ledger excerpt showing attribution works.
- **G-08:** weak -- "no PII goes to the provider." Strong -- redaction-path test output and the signed inventory, both dated after the change under review.
- **G-09:** weak -- "we can roll back." Strong -- a drill note with the measured time from kill-switch flip to refusal copy served.

The self-grade rule takes one minute per line: if the evidence names a thing another human can open, with a locator, it is strong; if it names a feeling, it is weak, and the fix is usually one artifact away.

The evidence line itself has a canonical shape, worth standardizing even on a solo project:

```text
Evidence: evals/runs/2024-06-11-suite.json#summary.recall@5 = 0.87  (baseline 0.84, diff report linked)
Evidence: tests/test_tenant_scope.py::test_no_cross_tenant_hits -- passed on prompt@v41
Evidence: drill note docs/launch/killswitch-drill-2024-06.md -- 41s flip to refusal copy
```

Three properties do the work: a path with a locator (not a filename alone), a value or outcome (not a description of one), and a version or date pin (so the line survives the next change). Weak evidence lines fail on exactly one of these, which makes the repair mechanical rather than a debate.

### 30.4 Graduating back to the full program

Tailoring is a starting shape, not an identity. Restore the full program when any of these fires: a second engineer joins (roles split permanently that day); the first external customer signs (G-08 and G-09 lose every abbreviation); a regulated data class enters the corpus (the two-person rule on G-08 activates, section 1.5); the first cost or quality incident closes (the incident note from section 29.5 becomes the standing record shape); or any waiver renews twice (per section 11.4 that waiver is now a design decision and deserves the full-gate discussion).

The graduation is one-way by design -- the table is printed in the on-call handbook next to the print pack, so the trigger is visible to whoever is working when it fires:

| Trigger | What restores immediately | What stays tailored |
| --- | --- | --- |
| Second engineer joins | Roles: runner, challenger, owner separate from day one | Session combining small gates |
| First external customer | G-08 and G-09 full items, two-person rule on G-08 | G-01/G-02 combined session |
| Regulated data class arrives | G-08 two-person rule; inventory signed per change | Nothing else |
| First incident closes | Incident-note shape from 29.5; G-07 re-run with the note | Solo evidence formats |
| Any waiver renews twice | Full-gate discussion of the waived item | Nothing -- the waiver converts |

Until one of those fires, run the smallest gate set that keeps the blocking rules intact and the evidence honest -- and run it every time, because the habit is the part that does not scale retroactively.
