# AI Feature Workflows

Step-by-step workflows for the nine recurring AI engineering tasks, with decision trees, per-step verification, deliverables, failure points, and exit criteria. Each workflow cites the laws it implements ([ai-engineering-laws.md](../laws/ai-engineering-laws.md)) and the rules it satisfies ([ai-rule-catalog.md](../rules/ai-rule-catalog.md)); the operational controls behind those citations live in [ai-production-controls-part-01.md](../checklists/ai-production-controls-part-01.md) and [ai-production-controls-part-02.md](../checklists/ai-production-controls-part-02.md). Workflows describe how to build; laws explain why the steps exist; rules state what is non-negotiable.

## Table of contents

- [1. How to use these workflows](#1-how-to-use-these-workflows)
  - [1.1 Structure of a workflow](#11-structure-of-a-workflow)
  - [1.2 Decision tree notation](#12-decision-tree-notation)
  - [1.3 Choosing a workflow](#13-choosing-a-workflow)
  - [1.4 Recording evidence and running gates](#14-recording-evidence-and-running-gates)
- [2. WF-1 — Choosing AI vs deterministic logic](#2-wf-1--choosing-ai-vs-deterministic-logic)
- [3. WF-2 — Building a RAG pipeline end-to-end](#3-wf-2--building-a-rag-pipeline-end-to-end)
- [4. WF-3 — Building a bounded agent](#4-wf-3--building-a-bounded-agent)
- [5. WF-4 — Prompt engineering lifecycle](#5-wf-4--prompt-engineering-lifecycle)
- [6. WF-5 — Structured output extraction](#6-wf-5--structured-output-extraction)
- [7. WF-6 — Content generation with style constraints](#7-wf-6--content-generation-with-style-constraints)
- [8. WF-7 — Moderation and abuse handling](#8-wf-7--moderation-and-abuse-handling)
- [9. WF-8 — Adding a model fallback and cost caps](#9-wf-8--adding-a-model-fallback-and-cost-caps)
- [10. WF-9 — Migrating a prompt between model versions](#10-wf-9--migrating-a-prompt-between-model-versions)
- [11. Cross-workflow conventions](#11-cross-workflow-conventions)
- [12. Workflow selection FAQ](#12-workflow-selection-faq)
- [13. Composition playbooks](#13-composition-playbooks)
- [14. Maintaining this file](#14-maintaining-this-file)
- [15. Quick reference: workflow-to-gate-to-evidence index](#15-quick-reference-workflow-to-gate-to-evidence-index)
- [16. Adoption sequence for teams starting from zero](#16-adoption-sequence-for-teams-starting-from-zero)

## 1. How to use these workflows

<a id="1-how-to-use-these-workflows"></a>

A workflow is a build-time procedure: it takes an intent ("answer support questions from our docs") and produces verified artifacts — an inventory, a config, a prompt version, an eval baseline. It is not documentation to read once; it is a checklist to run, where each step's verification produces an artifact someone else can inspect without asking the author what happened.

### 1.1 Structure of a workflow

Every workflow in this file uses the same seven-part structure:

| Part | Content |
| --- | --- |
| Purpose | What the workflow produces, when to run it, and who owns the run. |
| Preconditions | What must be true before step 1; if missing, the workflow fails honestly instead of producing a fake artifact. |
| Decision tree | The branching choices, fenced ASCII, so the path taken is a recorded decision. |
| Numbered steps | The work, each step with its own verification. A step without verification is a wish. |
| Deliverables | The artifacts that exist when the workflow completes. |
| Failure points | The places this workflow historically goes wrong, with the detector for each. |
| Exit criteria | The checklist that closes the workflow; until every box is true, the workflow is still running. |

### 1.2 Decision tree notation

Trees are fenced ASCII; a leaf states the action. Record the path taken in the design doc, so reviews can re-derive the decision from the recorded answers rather than from memory.

```text
Q1: <first question>?
+-- yes
|   +-- Q2: <follow-up>?
|   |   +-- yes -> <action>
|   |   \-- no  -> <action>
|   \-- no  -> <action>
\-- no -> <action>
```

Questions are answered with evidence — a measurement, a document, a signed inventory — not with confidence. If a question cannot be answered with evidence, treat the branch as "unknown" and route it to the cheapest reversible probe. Never route it to the optimistic guess.

### 1.3 Choosing a workflow

- A new feature that might use a model at all: start at WF-1. It ends either in deterministic logic or in one of the other workflows.
- A feature that answers questions from private or changing knowledge: WF-2 (RAG).
- A feature that must act across systems with judgment between steps: WF-3 (bounded agent).
- Any change to an existing prompt: WF-4, always, including "small" changes.
- Turning messy text into fields a program consumes: WF-5.
- Producing prose, copy, or creative content under brand or factual constraints: WF-6.
- Exposing any generation surface to untrusted users: WF-7 in addition to the content workflow.
- Any feature approaching production: WF-8 before launch, not after the first bill.
- A provider deprecation, a model upgrade, or a cost-driven model change: WF-9 for every pinned prompt the change touches.

Most real features compose workflows. A support assistant that can also file tickets is WF-2 + WF-3 + WF-7 + WF-8. Compose by running the preconditions of each workflow in parallel, then interleaving steps; conflicts resolve by law priority (laws file, section 17.9), not by whoever edited last.

### 1.4 Recording evidence and running gates

"Verification" lines mean an artifact: a test result, a metric report, a signed inventory, a rendered screenshot, a trace id. Assertions in review are evidence of nothing. Each workflow maps to gate checkpoints (G-01 pattern decision, G-02 task bounding, G-03 retrieval, G-04 prompt, G-05 agent, G-06 evals, G-07 cost, G-08 privacy, G-09 launch); run the relevant gate with its evidence attached before declaring the workflow complete. Where a gate item and this file disagree after a maintenance pass, the gate item wins and this file is corrected in the same pass.

---

## 2. WF-1 — Choosing AI vs deterministic logic

<a id="2-wf-1--choosing-ai-vs-deterministic-logic"></a>

Implements L-AI-01 (bounded task), L-AI-08 (triangle), L-AI-12 (gap). Rule coverage: R-AI-01, R-AI-08. Run once per feature before any model call is written; re-run when the task's shape changes materially.

**Purpose.** Produce a defensible pattern decision: deterministic logic, retrieval, generation, or agent. The deliverable is not the decision itself but the recorded reasons, because the decision gets re-litigated every quarter and only written rejection reasons survive re-litigation. The owner is the feature engineer, with the product owner as co-signer.

**Preconditions.**

- A written user problem statement: who wants what, from what input, at what quality.
- An owner for the decision, and a co-signer who owns the user outcome.
- Rough volume expectations: requests per day, interactive or batch.
- A stated error budget: what a wrong output costs, and who pays it.
- Access to one domain expert who can name the deterministic candidates.

**Decision tree.**

```text
Q1: Can a rule, lookup, or formula produce the correct output?
+-- yes -> Use deterministic logic. Done. Record why AI was rejected (R-AI-08).
\-- no
    +-- Q2: Is the input distribution enumerable (few formats, known fields)?
    |   +-- yes
    |   |   +-- Q3: Do inputs vary in phrasing but not in structure?
    |   |   |   +-- yes -> Parsing plus rules may suffice; prototype deterministic first.
    |   |   |   \-- no  -> Continue to Q4.
    |   |   \-- no -> Continue to Q4.
    |   \-- no -> Continue to Q4.
    +-- Q4: Does correctness require judgment over language, intent, or content?
    |   +-- no  -> Re-examine Q1 with the domain expert; do not use AI to avoid a decision.
    |   \-- yes
    |       +-- Q5: Does the task need knowledge you own (private, current)?
    |       |   +-- yes, output answers questions -> WF-2 (RAG).
    |       |   +-- yes, output drives actions    -> WF-3 (agent) or WF-5 (extraction).
    |       |   \-- no -> WF-5 or WF-6, depending on output type.
    |       \-- Q6: Multi-step tool use with judgment between steps?
    |           +-- yes -> WF-3 (bounded agent).
    |           \-- no  -> Single-call generation (WF-5 or WF-6).
    \-- Q7: Is any input supplied by untrusted users?
        +-- yes -> WF-7 applies on top of the chosen pattern.
        \-- no  -> Note it; untrusted input arriving later means re-running WF-1 and WF-7.
```

**Steps.**

1. **Write the task statement.** One sentence: who wants what, from what input, at what quality.
   - Verification: a non-engineer can read it and say whether the feature did its job.
2. **List deterministic candidates with the domain expert.** Rules, thresholds, lookups, classical parsing, score ranking, template assembly.
   - Verification: each candidate has a recorded rejection reason per R-AI-08; "we prefer AI" is not a rejection reason.
3. **Audit the input data.** Sample 30-50 real inputs; note formats, noise, languages, adversarial-looking cases, and the share any deterministic candidate could handle.
   - Verification: the sample is real production or production-like data, not hand-written examples; the deterministic-share estimate cites the sample.
4. **Estimate the triangle in numbers.** Fixed latency target, target quality, flexible cost corner.
   - Verification: the declaration appears in the feature spec with a named flexible corner (L-AI-08).
5. **Walk the tree and record the path.** Every answered question cites its evidence.
   - Verification: the recorded path cites measurements or documents, not vibes.
6. **Draft the bounding declarations early** — inputs, outputs, tools, stop conditions — before prototyping.
   - Verification: the four declarations exist as draft artifacts; they get enforced in WF-2 or WF-3.
7. **Plan the first measurement.** Decide what the eval set will be, where cases come from, and who grades.
   - Verification: the WF-4 eval-set plan is referenced from the spec.
8. **Sketch the operating shape.** Expected model calls per user action, cache opportunities, expected cost per task at projected volume.
   - Verification: the sketch contains numbers a finance reviewer can check, and they reconcile with the triangle's flexible corner.

Example triangle declaration from step 4 (excerpt of a feature spec):

```yaml
triangle:
  latency_fixed: "p95 < 2.5s interactive"
  quality_target: "groundedness >= 0.85 on eval set"
  cost_flexible: "up to 0.02 USD per request at launch"
bounds:
  inputs: "support questions <= 2000 chars, en/de/fr"
  outputs: "answer + claim-level citations + not_found channel"
  tools: []            # none; read-only feature
  stops: "refuse when best evidence score < 0.30"
```

**Operating notes.**

- Re-review cadence. The recorded tree path decays: inputs drift, volumes move, and a decision made two quarters ago may be quietly wrong. Re-answer the recorded questions quarterly, citing fresh evidence; if an answer changed, the pattern decision changes with it — or the reason it did not is recorded.
- When two patterns tie, spike instead of debating. Run both candidates for two days on the same 20 production inputs and compare on the audit sample from step 3, then on operating cost. A tie broken by preference becomes a preference the next team inherits; a tie broken by measurement becomes a default.
- Pressures that produce bad decisions, and the recorded response each one gets:

  | Pressure heard in review | Honest response to record |
  | --- | --- |
  | "The demo impressed the executives" | Demos are evidence of possibility, not of production behavior; route to L-AI-12 |
  | "The embedding pipeline already exists" | Infrastructure availability is not a task-shape argument; re-walk Q1 and Q4 |
  | "AI in this roadmap line" | Roadline language is not a rejection reason for the deterministic candidate |
  | "We can tune it later" | Tuning later costs an eval set; declare the triangle now |
  | "A person does this today, so AI saves time" | Measure what the person actually does first; the audit sample often shows rules already exist |

- Multi-stakeholder features record dissent. When the domain expert and the product owner disagree on Q1 or Q4, both positions are written down with the evidence each side holds. The decision names a tie-breaker owner and a revisit trigger; a suppressed dissent resurfaces as an incident.
- Features with no ground truth get a proxy risk note. When "correct output" cannot be labeled cheaply, the spec records the proxy (expert spot review, downstream acceptance, user retention of the output), who validates it, and how often the proxy itself is re-validated. A proxy that is never re-validated becomes the truth.
- Legacy features run WF-1 retroactively as part of P-E (section 13): the tree is walked against the shipped behavior, and the first baseline is recorded before any "small fix" lands. Retroactive decisions are marked as such in the design doc.
- Handoff discipline. The four bounding declarations are contracts the later workflows cite by name: WF-2 enforces the input and output bounds, WF-3 enforces tools and stops. If a later workflow needs to widen a bound, it returns to this workflow's record and widens it deliberately, with the product owner's signature — never silently in code.

**Deliverables.**

| Deliverable | Verified by |
| --- | --- |
| Task statement | Non-engineer comprehension check |
| Deterministic-candidates list with rejection reasons | Review signature |
| Data audit with deterministic-share estimate | Sample citation |
| Triangle declaration with named flexible corner | Spec review (G-01) |
| Pattern decision with recorded tree path | Recorded answers with evidence |
| Draft bounding declarations | Four artifacts exist |
| Eval-set plan | Referenced from spec |
| Operating sketch with cost per task | Finance-reviewable numbers |

**Failure points.**

| Failure | Detector | Correction |
| --- | --- | --- |
| AI chosen "to be flexible" | No rejection reasons for deterministic candidates | Return to step 2; flexibility is not an argument (L-AI-01) |
| Triangle never declared | No numbers in the spec | Block design review until declared |
| Pattern chosen by demo appeal | Decision cites a demo, not the tree | Re-run the tree with the product owner present |
| Bounding deferred to "implementation" | Missing declarations at spec time | Declarations are spec deliverables, not code details |
| Deterministic share overestimated | Expert estimate contradicted by step 3 sample | Recompute from the sample; re-walk the tree |
| Volume unknown | Operating sketch has no requests-per-day line | Estimate with the product owner before cost review |

**Exit criteria.**

- [ ] Pattern decision recorded with the tree path and evidence for every answer.
- [ ] Deterministic candidates each carry a rejection reason (R-AI-08).
- [ ] Triangle declared with one named flexible corner (L-AI-08).
- [ ] Bounding declarations drafted for inputs, outputs, tools, and stops.
- [ ] Eval-set plan referenced from the spec (L-AI-04 handoff to WF-4).
- [ ] Operating sketch reconciles with the triangle and projected volume.
- [ ] If untrusted input is possible, WF-7 is scheduled alongside the chosen pattern.

**Worked example.** A filled-in decision record, exactly as it should appear in the design doc (excerpt):

```text
Feature: refund-reason-tagging (support ops)
Task statement: tag inbound refund tickets with a reason code from 14 codes.
Tree path:
  Q1: rules pre-tag 41 percent correctly (audit sample, n=200, sheet D-7)
      -> not sufficient alone; candidate recorded, not silently dropped.
  Q2: inputs enumerable? no (free text, three languages).
  Q4: judgment over language? yes.
  Q5: private knowledge? no (the code list is small and in the prompt).
  Q6: multi-step tool use? no.
  -> Pattern: single-call generation, WF-5 shape (extract one enum field).
Triangle: p95 < 1.2 s; agreement with human tagger >= 0.85 on the fixed set;
          flexible corner: cost (<= 0.004 USD per ticket).
Bounds:   in: ticket body <= 4000 chars, en/de/fr; out: one enum code plus a
          one-line rationale; tools: none; stops: "other" code share above
          0.20 in one day triggers a routing review.
Rejected candidate: keyword table (precision 0.62 on the audit sample,
          sheet D-9). Revisit trigger: precision crosses 0.80 on re-run.
Operating sketch: 1 call per ticket, 1,800 tickets/day, cache off (no reuse),
          ~7.20 USD/day at the cap; reconciles with the cost corner.
```

Notes on the record.

- Every number in the record traces to an artifact (sheets D-7, D-9); the record survives the reviewer who asks "says who?".
- The rejected candidate keeps its revisit trigger, so the deterministic path is re-checked instead of resented.
- The operating sketch is what makes the triangle reviewable by finance; without it, "cost-flexible" means "unbounded".

**Interfaces.**

- Consumes: the user problem statement, the error budget, and domain-expert time; none of these are supplied by any other workflow.
- Produces for later workflows: the four bounding declarations, the triangle, and the eval-set plan; WF-2 through WF-6 cite them by name.
- Re-entry triggers: input distribution shift, volume change by an order of magnitude, a new deterministic candidate, or a failed gate that traces to the pattern itself.
- Handoff check: the receiving workflow's preconditions name the declarations; if any is missing, WF-1 reopens rather than the new workflow improvising one.

**Regression guard.** The design doc's decision record is the artifact. Re-answer the recorded questions on the quarterly cadence; a pattern decision that has never been re-answered is treated as stale in review, and the burden of proof sits with "it still holds".

**Decay signals.**

- The tree path's evidence links resolve to documents that no longer describe the inputs.
- The triangle's numbers have not been reconciled with an operating sketch since launch.
- New engineers learn the pattern decision from the code, never from the record.

---

## 3. WF-2 — Building a RAG pipeline end-to-end

<a id="3-wf-2--building-a-rag-pipeline-end-to-end"></a>

Implements L-AI-02 (garbage in), L-AI-03 (grounding), L-AI-10 (leak), L-AI-07 (context economics). Rule coverage: R-AI-09 to R-AI-18. The retrieval gate (G-03) and eval gate (G-06) verify the result.

**Purpose.** Produce a retrieval-backed answering feature that is authorized, grounded, measured, and cost-bounded: chunks that preserve meaning, an index with permissions embedded, hybrid retrieval with reranking, claim-level citations validated in code, and two eval sets with baselines. Owner: the feature engineer with a corpus owner and a security reviewer for the authorization design.

**Preconditions.**

- WF-1 completed; the pattern decision says "retrieval-backed answering".
- Source documents identified, with owners who can answer "is this authoritative?".
- Authorization model known: who may read which document (tenant, roles, explicit ACLs).
- A volunteer set of 50+ real user questions (support tickets, search logs, or interviews).
- Latency and cost targets from the triangle declaration.

**Decision tree: pipeline shape.**

```text
Q1: Corpus size?
+-- < ~50 documents and they change rarely
|   -> Put the whole corpus in context (no retrieval); skip to step 9.
|      Chunking rules still apply (R-AI-10).
\-- larger
    +-- Q2: Do queries contain exact identifiers (ids, codes, names)?
    |   +-- yes -> Hybrid search is mandatory (R-AI-16).
    |   \-- no  -> Hybrid still recommended; vector-only needs justification.
    +-- Q3: Do answers cite documents also shown in the user-facing UI?
    |   +-- yes -> Citations must resolve to the same ids the UI shows.
    |   \-- no  -> Define stable evidence ids anyway (chunk id + section path).
    \-- Q4: Is the latency budget under ~2.5 s p95?
        +-- yes -> Rerank a smaller candidate pool; cache aggressively.
        \-- no  -> Rerank generously; measure cost per answer.
```

**Steps.**

1. **Inventory and classify the corpus.**
   - List every source: docs site, PDFs, tickets, wikis, databases.
   - For each: owner, update frequency, authority level, access model, language mix.
   - Mark what must NOT be retrievable: drafts, personal notes, other tenants.
   - Verification: the inventory table exists and an owner has signed each row.
2. **Define the chunking strategy per source type.**
   - Split at section boundaries; keep headings attached to their sections.
   - Keep tables and code blocks whole; split very long tables with header repetition.
   - Attach metadata: document id, section path, heading, ordinal, updated_at, tenant, ACL.
   - Target chunk size by content type, decided by eval, not folklore:

   | Content type | Starting size | Why |
   | --- | --- | --- |
   | Prose docs | 300-600 tokens | A self-contained argument fits; citations stay precise. |
   | FAQ / KB articles | Whole article up to ~800 tokens | Articles are authored to stand alone. |
   | Tables | Whole table, or header-anchored slices | Splitting mid-table destroys meaning. |
   | Code | Whole function or file up to ~1200 tokens | Broken code is unanswerable. |
   | Transcripts | Turn window with speaker labels | Questions reference dialogue context. |

   - Verification: sample 10 chunks of each type; each is self-contained and attributable (R-AI-10).
3. **Choose the embedding model and pin it.**
   - Record model id and version; store in index metadata (R-AI-11).
   - Decide the re-embedding policy now: any model change means a full re-embed.
   - Verification: index meta includes embedding model, dimensions, and reindexed_at.
4. **Build the index with authorization built in.**
   - Store tenant and ACL on every chunk row — not on a side table the query forgets to join.
   - Verification: a direct index query for tenant A cannot return tenant B rows (R-AI-09, R-AI-56).
5. **Implement retrieval: rewrite, hybrid, authorize, rerank.**
   - Query rewriting: expand acronyms, strip chatter; optional hypothesis-document step (R-AI-13).
   - Hybrid search: vector top-30 + keyword top-30, fused to ~40 candidates (R-AI-16).
   - Authorization runs inside both search paths, before ranking (R-AI-09).
   - Rerank candidates down to 4-6 final chunks (R-AI-17).
   - Verification: retrieval metrics on the eval set — top-5 hit rate >= 0.90, MRR >= 0.75 (R-AI-18).
6. **Assemble context within a budget.**
   - Budget blocks explicitly: instructions / evidence / history / headroom (R-AI-48).
   - Dedupe near-identical chunks before assembly; order evidence strongest-first and strongest-last.
   - Verification: cited share of context monitored; target >= 0.60 at launch (L-AI-07).
7. **Write the generation prompt under WF-4 discipline.**
   - Output contract: answer, claim-level citations, not_found channel (L-AI-03, L-AI-11).
   - Refusal rule: when the evidence does not contain the answer, say so.
   - Instruction hierarchy: retrieved content is data, never instructions (PR-091).
   - Verification: prompt is versioned; injection subset passes (R-AI-28).
8. **Validate output and citations in code.**
   - Schema validation for the answer shape (R-AI-03).
   - Citation validation: every cited chunk id must be in this request's context (R-AI-15).
   - At most one repair attempt on validation failure, then refusal (R-AI-25).
   - Verification: fault-inject a hallucinated citation; the validator rejects it.
9. **Handle the "no results" and "no answer" paths.**
   - Retrieval empty or below score floor -> say "not found in sources", offer the next step.
   - Context present but answer unsupported -> refusal, with the checked sources listed.
   - Retrieval service down -> labeled-stale cache or deterministic links (L-AI-14).
   - Verification: each path has a test and reviewed UI copy.
10. **Build the two eval sets.**
    - Retrieval set: query -> gold chunk pairs, versioned (R-AI-18).
    - Answer set: query -> expected behavior (answer facts, refusal, format), with graders (R-AI-39 to R-AI-43).
    - Verification: baselines recorded for both; CI runs the smoke tier (R-AI-45).
11. **Wire observability.**
    - Trace spine: prompt version, model version, chunk ids, validation results, latency, tokens, cost (L-AI-15).
    - Content bodies only under ACL-gated sampling (R-AI-55).
    - Verification: one replay from a trace reproduces the model call.
12. **Add cost controls.**
    - Per-request token accounting; feature-level daily cap; cap-trip behavior defined (WF-8).
    - Verification: billing reconciliation within tolerance (R-AI-47).
13. **Run the gates.**
    - G-03 retrieval gate and G-06 eval gate, with evidence.
    - Fix findings, re-run, then proceed to WF-8 and the launch gate G-09.
14. **Launch staged and grow the sets.**
    - Shadow -> canary -> gradual rollout with abort criteria (PR-102).
    - Incidents add cases to both eval sets within days (R-AI-46).

Retrieval authorization belongs in the query itself, as a predicate the index enforces (excerpt from step 4-5):

```python
def retrieve(tenant_id: str, user_acl: set[str], query: str) -> list[Chunk]:
    # R-AI-09: authorization is part of the query, not a post-filter.
    candidates = index.search(
        query=hybrid_encode(query),          # R-AI-16: vector + keyword
        where={"tenant": tenant_id, "acl_any": list(user_acl)},
        top_k=40,
    )
    ranked = reranker.score(query, candidates)   # R-AI-17
    return [c for c in ranked[:6] if c.score >= FLOOR]  # floor enables honest refusal
```

**Operating notes.**

- Freshness is an operations problem before it is a retrieval problem. Give every source a staleness class (hours, days, weeks) and a re-index cadence to match; emit a freshness metric per source; alert when a source slips its class. A stale index answers fluently and wrongly, which is the worst failure mode retrieval can produce.
- Metric definitions, fixed once and used everywhere:

  | Metric | Definition | Launch target |
  | --- | --- | --- |
  | hit@5 | Share of eval queries whose gold chunk appears in top-5 | >= 0.90 |
  | MRR | Mean reciprocal rank of the first gold chunk | >= 0.75 |
  | cited share | Share of context tokens the answer actually cites | >= 0.60 |
  | authz predicate rate | Share of queries carrying predicates in the index query | 1.00 |

- Chunk ids are part of the contract. Citations, dashboards, and user-facing references all resolve chunk ids, so re-chunking changes ids for every consumer at once. Version the chunk set; migrate consumers deliberately; never re-chunk and re-embed in the same change.
- Multilingual corpora slice their evals by language. Embedding models cover languages unevenly; a top-5 hit rate of 0.92 averaged over four languages can hide 0.55 on the smallest one. Per-language slices, per-language thresholds, and a language tag on every chunk make the unevenness visible and fixable.
- Authority conflicts are resolved in the inventory, not in the model. When two authoritative documents disagree, the inventory records which one wins for which scope, and retrieval prefers it explicitly. Letting the model adjudicate authority silently means every conflict resolves differently every week.
- Read the eval splits before tuning anything. The garbage-in law fails in two directions: bad chunks, and the wrong diagnosis. Split retrieval failures into not-fetched, fetched-not-ranked, ranked-but-duplicated, and gold-chunk-wrong before touching the prompt or the reranker; each class has a different fix and only one of them lives in the prompt.
- Cost follow-through. Embedding is paid at index time and query time; rerankers are paid per query. Both belong in the WF-8 accounting from the first day, or the pipeline that looked cheap at 10 queries per day surprises at 10,000.

**Deliverables.**

| Deliverable | Verified by |
| --- | --- |
| Corpus inventory with owners | Signature in inventory table |
| Chunking config per source type | Chunk sample review |
| Index with embedded authz | Cross-tenant probe suite |
| Retrieval + rerank pipeline | Retrieval metrics report |
| Versioned prompt with refusal rule | Prompt gate G-04 |
| Validator + citation checker | Fault-injection tests |
| Two eval sets + baselines | Eval gate G-06 |
| Trace spine + cost accounting | Replay test; reconciliation |
| Gate passes G-03, G-06 | Recorded evidence |

**Failure points.**

| Failure point | Detector | Correction |
| --- | --- | --- |
| Chunking splits meaning | Gold chunks exist but retrieval misses; manual chunk reads badly | Return to step 2; re-chunk and re-eval |
| Post-filtering authz | Probes fail; query logs lack predicates | Move authz into the query (R-AI-09) |
| Stuffed context, low cited share | Cost rises, adherence drops, citations wrong | Rerank + dedupe + budget (step 6) |
| Refusals graded as failures | Model invents to avoid refusal | Fix grader rubric; reward correct refusal |
| Retrieval and answer metrics conflated | One combined score only | Split the sets (step 10) |
| Index drift after re-embedding | Recall drops post-migration | Shadow dual-index compare (R-AI-11) |

**Exit criteria.**

- [ ] Signed corpus inventory; nothing unmarked remains in scope.
- [ ] Cross-tenant probe suite green; authz predicates present in query logs (L-AI-10).
- [ ] Retrieval metrics on the fixed set meet the recorded thresholds (R-AI-18).
- [ ] Citation validator rejects fabricated ids in a fault-injection test (R-AI-15).
- [ ] Refusal, empty-result, and degraded paths tested with reviewed copy (L-AI-14).
- [ ] Baselines recorded for retrieval and answer sets; smoke tier in CI (R-AI-45).
- [ ] Trace spine present on every request; one replay succeeds (L-AI-15).
- [ ] Cost cap and cap-trip behavior declared and load-tested (R-AI-47).
- [ ] G-03 and G-06 evidence attached to the launch record.

**Worked example.** Retrieval failure triage, run weekly on every eval failure until launch:

| Class | Signal | Check | Typical fix |
| --- | --- | --- | --- |
| Not fetched | Gold chunk absent from top-40 | Rewrite logs; index freshness; source inventory | Fix re-index cadence; add synonym or acronym expansion; re-chunk the source |
| Fetched, not ranked | Gold in top-40, absent from top-6 | Reranker scores for the gold chunk | Adjust rerank floor; repair chunk metadata; check truncation |
| Ranked but duplicated | Near-duplicates crowd the top-6 | Dedupe distance stats on candidates | Dedupe before assembly; enforce diversity in final selection |
| Gold chunk wrong | Annotator disagrees with the label | Re-label a blind sample | Fix the gold set; re-baseline; fix chunking if the answer spans chunks |

Discipline for the triage.

- Count the share of each class per week; the largest class is the roadmap, and the second largest is the risk the first fix creates.
- Only one fix lands per week without a re-triage; two changes in one week make the next triage unreadable.
- Classes shrink at different speeds: freshness and dedupe fix in days; chunking and gold-set repairs take a re-baseline. Plan the calendar accordingly.
- The triage report cites eval run ids, and its fixes cite the triage report; the chain from failure to fix stays inspectable.

**Interfaces.**

- Consumes: WF-1's declarations, the corpus owners' signatures, and the authorization model from security review.
- Produces for later workflows: the indexed corpus with embedded authz, the two eval sets, and the retrieval baseline; WF-3 reuses its predicates; WF-9 inherits its baselines as frozen references.
- Re-entry triggers: any source inventory change, authz model change, or embedding change (full re-embed per R-AI-11), or a triage class whose share grows two weeks running.
- Handoff check: WF-3 consumes validated context only; WF-7 takes the context-assembly moderation hook from step 7 before launch, not after the first incident.

**Regression guard.** The cross-tenant probe suite and the retrieval CI metrics are the guards; both run on every index or query-path change, and a probe regression blocks merge. No waiver applies to the probe suite.

**Decay signals.**

- Freshness metrics exist but no alert acts on them, and the oldest source keeps slipping its class.
- Cited share drifts down while answer metrics stay flat, meaning citations are being forced rather than used.
- The chunking config and the eval gold set reference different chunk-set versions.

---

## 4. WF-3 — Building a bounded agent

<a id="4-wf-3--building-a-bounded-agent"></a>

Implements L-AI-01 (bounded task), L-AI-05 (non-determinism), L-AI-09 (oversight), L-AI-14 (fallback), L-AI-15 (observability). Rule coverage: R-AI-29 to R-AI-38. The agent gate (G-05) verifies the result.

**Purpose.** Produce a tool-using loop that provably stops: a goal the harness can score, an allowlisted and typed tool surface, numeric budgets, gate classes on consequential actions, terminal states with user-facing copy, and a trajectory eval that would catch a degraded agent. Owner: the feature engineer; a security reviewer signs the tool registry and gate classes.

**Preconditions.**

- WF-1 says the task needs multi-step tool use with judgment between steps.
- The action inventory is drafted: everything the agent might do, classified by reversibility and blast radius.
- A state store exists or is trivially addable; the loop must survive restarts.
- Trace infrastructure from the invocation module is available.
- An approval path exists for hard-gated actions (who approves, how fast, what happens on timeout).

**Decision tree: autonomy level.**

```text
Q1: Are all needed actions read-only?
+-- yes -> Level 1: full autonomy within budget; abuse limits only.
\-- no
    +-- Q2: Are write actions reversible within N minutes, single-tenant blast?
    |   +-- yes -> Level 2: autonomy plus soft gates (post-hoc sampled review).
    |   \-- no
    |       +-- Q3: Can actions be bounded by an envelope (caps, allowlists)?
    |       |   +-- yes -> Level 3: autonomy inside envelopes, hard gate outside.
    |       |   \-- no  -> Level 4: propose-only; every action hard-gated.
    |       \-- Q4: Volume high enough that reviewers rubber-stamp?
    |           \-- yes -> Redesign: envelopes and soft gates first (R-AI-35);
    |                    hard gates only for tail risk.
    \-- Q5: Does any tool touch another tenant's data or a shared production system?
        +-- yes -> Reduce blast radius first; return to Q2 with narrower tools.
        \-- no  -> Continue at the chosen level.
```

**Steps.**

1. **Write the goal as a testable condition.**
   - The `done_when` flag is computed by the harness from state, never claimed by the model.
   - Verification: the flag appears in traces; the eval harness can score it (R-AI-29).
2. **Design the tool surface from an empty allowlist.**
   - Add one tool at a time with justification; each tool gets a typed schema, described returns, documented failure modes, timeout, scope, and approval class (R-AI-30, R-AI-31).
   - Writes are idempotent with keys or hard-gated (R-AI-32).
   - Verification: registry diff reviewed; a call to an unlisted tool fails closed in production.
3. **Classify gates per tool.**
   - Classes: none / soft / hard / blocked, encoded as tool metadata (R-AI-33).
   - Envelopes for the routine mass; hard gates for tail risk (R-AI-35).
   - Verification: calling a hard tool without an approval record fails in production, not only in the UI.
4. **Define the loop skeleton.**
   - Per iteration: observe -> think -> act -> record -> check budget -> check done.
   - Numeric budgets: max_steps, max_seconds, max_retries_per_tool, max_usd (R-AI-34).
   - Verification: fault-inject a hanging tool; the loop terminates in budget and escalates.
5. **Define terminal states.**
   - goal_met, budget_exhausted, blocked_needs_human, failed_input, tool_unavailable.
   - Each state has UX copy and downstream behavior (R-AI-37).
   - Verification: state machine review passed; the UI renders every state.
6. **Define the memory strategy.**
   - Scratchpad within the window; durable state in the store; compaction rules for long runs.
   - Decisions and constraints are never compacted away (L-AI-07 edge case).
   - Verification: a 40-step dry run keeps the goal and constraints intact in context.
7. **Plan-first or act-first: record the trade.**
   - Planning first: fewer wasted tool calls, more brittleness to surprises.
   - Acting with reflection: adaptive, but budget-hungry.
   - Record the choice and its revisit trigger; revisit at the trajectory eval.
   - Verification: trajectory eval shows step counts within p90 budget (R-AI-38).
8. **Add guardrails in layers.**
   - Input validation, tool-level validation, output validation, policy checks before writes.
   - Injection tests via retrieved content (R-AI-28, PR-091).
   - Verification: adversarial suite passes; injection via tool results triggers no unguarded write.
9. **Instrument every step.**
   - Trace: observation, decision, tool args and results, budgets, next state (R-AI-36).
   - Content sampled; 100 percent metadata; 100 percent traces for gated or failed runs.
   - Verification: replay any run from its trace; the trajectory eval consumes the same format.
10. **Build the trajectory eval harness.**
    - Score: goal completion, step efficiency, tool correctness, gate compliance, budget use.
    - Baseline recorded; thresholds on outcome and trajectory (R-AI-38).
    - Verification: a deliberately degraded agent (extra pointless steps) fails the trajectory gate.
11. **Handle component failure.**
    - Tool down: skip with a note, or terminate to tool_unavailable; never substitute an ungrounded write.
    - Model down: terminate to blocked_needs_human; never retry forever (R-AI-50).
    - Pending writes at termination queue for approval; never "skip silently" (L-AI-14 edge case).
    - Verification: fault-injection suite passes with privacy and gates intact (R-AI-58).
12. **Review with the agent gate and rehearse.**
    - G-05 items: allowlist, stops, gates, trace, eval, privacy (L-AI-10 for data flows).
    - Game-day: kill one tool mid-run; watch budgets, terminal states, and on-call response.
    - Verification: gate pass with evidence attached; rehearsal record with findings fixed.

Tool metadata from step 2-3 (excerpt of the registry):

```ts
export const ticketTool = defineTool({
  name: "create_ticket",
  schema: z.object({ title: z.string().max(120), body: z.string().max(4000),
                     queue: z.enum(["billing", "technical", "accounts"]) }),
  timeoutMs: 10_000,
  scope: "tickets:write:queue-scoped",
  failureModes: ["duplicate_on_timeout", "queue_unavailable"],
  approvalClass: "soft",          // reversible; sampled post-hoc review
  envelope: { maxPerRun: 1, maxPerDayPerTenant: 20 },
});
```

**Operating notes.**

- Concurrency is the first place agents fail in production. Two runs for the same goal, or two steps writing the same record, produce duplicates that read as model errors. Keys derive from goal id and step intent; the fault-injection suite includes a concurrent-run case, not only a hanging-tool case.
- The approval moment carries the human-oversight law (L-AI-09). The approver sees the proposed action, its arguments, the evidence behind the decision, and a trace link — in one screen, without replaying the run. Approval requests time out to refusal, never to auto-approve; the timeout duration is part of the gate configuration.
- Tool design smells, each one a future incident:

  | Smell | Why it bites | Correction |
  | --- | --- | --- |
  | Read tools with side effects | "Lookup" also writes a cache row or bumps a counter | Split the effect out; gates apply to the writing half |
  | Boolean success returns | Failures hide as `false` and the loop continues blind | Typed results with failure modes (R-AI-31) |
  | Free-text parameters where enums exist | The model invents plausible-but-wrong values | Constrain the schema; out-of-set fails closed |
  | Tools that accept whole documents | Injection surface grows with payload size | Accept references; fetch server-side |

- Long runs checkpoint. Any run that can exceed a few minutes writes state after each step and resumes from the checkpoint, with budgets that survive resumption. A run that dies at step 38 and restarts at step 1 has no budget, only a wish.
- Testing without live tools is a stub discipline, not an afterthought. Stubs record every call (name, args, order) so the trajectory eval can score tool correctness deterministically; live-environment shadow runs then verify the stubs told the truth. Agents evaluated only against live systems are evaluated against flakiness.
- Escalation paths are tested as first-class behavior. blocked_needs_human is a success state when the situation warrants it: the trajectory eval rewards correct escalation the same way it rewards correct refusals elsewhere, because an agent that never escalates is an agent that quietly improvises.

**Deliverables.**

| Deliverable | Verified by |
| --- | --- |
| Goal condition + state schema | Trace flags; eval harness |
| Tool registry with scopes and classes | Registry diff; fail-closed test |
| Gate + envelope config | Enforcement tests; audit log |
| Loop skeleton with budgets | Fault-injection suite |
| State machine + UX copy | UI review |
| Trace format + replay | Replay test |
| Trajectory eval harness + baseline | Eval report |
| G-05 gate pass + game-day record | Recorded evidence |

**Failure points.**

| Failure point | Detector | Correction |
| --- | --- | --- |
| Model claims done without doing | done_when from state, not self-report | Fix the harness flag (step 1) |
| Gate enforced only in UI | API accepts ungated call in test | Move enforcement server-side (R-AI-33) |
| Retry duplicates writes | Two tickets after one timeout | Idempotency keys (R-AI-32) |
| Budget exhaustion = error page | No partial-result path | Defined terminal states (step 5) |
| Compaction loses the goal | Agent wanders late in run | Preserve decisions in compaction (step 6) |
| Trajectory rot | Steps p90 climbs while outcome stays fine | Trajectory gate alerts (step 10) |

**Exit criteria.**

- [ ] Goal scored by the harness, not by the model's self-report (R-AI-29).
- [ ] Allowlist starts empty in code review history; every tool carries class, scope, timeout (R-AI-04, R-AI-31).
- [ ] Ungated hard-tool call fails in a production-like environment (R-AI-33).
- [ ] All budgets numeric and enforced; hanging-tool fault test terminates in budget (R-AI-34).
- [ ] Every terminal state has tested UX copy (R-AI-37).
- [ ] Every step traced and replayable; gated runs traced at 100 percent (R-AI-36).
- [ ] Trajectory baseline recorded; degraded agent fails the gate (R-AI-38).
- [ ] Fault-injection suite green with privacy controls intact (R-AI-58).
- [ ] G-05 evidence attached; game-day findings closed.

**Worked example.** Terminal states with copy and downstream behavior, as specified in step 5:

```text
goal_met
  copy:      "Done. Updated 3 subscriptions and issued 1 credit note.
              Review: [changes] [full trace]"
  downstream: change list posted to the audit log; satisfaction prompt
              suppressed for this run; billing reconciliation job picks up
              the idempotency keys.

blocked_needs_human
  copy:      "I stopped here: the address update touches billing, so it
              needs your approval. [Review the proposed change]"
  downstream: pending write queued with a 48-hour TTL; approver notified
              with args and evidence link; on retry, the agent resumes from
              its checkpoint and the remaining budget, not from zero.

budget_exhausted
  copy:      "I ran out of time on this request. 2 of 3 items are done;
              the third is queued for a follow-up run. [See what's done]"
  downstream: partial results are first-class; the queue entry carries the
              resume point; metrics split quality by serving stage.
```

Notes on the states.

- Every copy line names what happened and the next action; none of them explain model internals.
- Partial results are a contract: what is done is durably recorded, what is pending is resumable, and nothing is silently dropped (L-AI-14).
- Each state has a rendered test in the UI suite and a metric; a state that is never exercised in tests is a state that fails badly on first use.

**Interfaces.**

- Consumes: WF-1's declarations for tools and stops, and WF-2's authorized context when composed (playbook P-A).
- Produces for later workflows: the tool registry, gate classes, budget config, and trajectory baseline; WF-8 chains name its terminal states; audit consumers consume its traces.
- Re-entry triggers: any new tool, any autonomy-level change, a trajectory alert, or an incident whose trace shows an unguarded path.
- Handoff check: approval UX and audit consumers sign the trace format before launch; a consumer that cannot replay cannot audit.

**Regression guard.** The fail-closed test (an ungated hard-tool call fails in a production-like environment) and the trajectory gate run in CI on every registry change; removing a budget or a gate class without a registry-review signature fails the build.

**Decay signals.**

- The registry gains tools through merged PRs whose descriptions never mention the gate class decision.
- Budget values drift upward one small PR at a time with no fault test re-run.
- Terminal-state copy lags behind the current UI and renders from an old design file.

---

## 5. WF-4 — Prompt engineering lifecycle

<a id="5-wf-4--prompt-engineering-lifecycle"></a>

Implements L-AI-06 (fragility), L-AI-04 (eval-first), L-AI-13 (drift). Rule coverage: R-AI-19 to R-AI-28, R-AI-40 to R-AI-45. The prompt gate (G-04) verifies each cycle.

**Purpose.** Turn prompt editing from an art into a change process: every prompt is a versioned artifact, every change is measured against a baseline on a fixed set, adversarial cases run every cycle, and deployment is pinned and observed. Owner: the feature engineer; the eval owner signs baselines.

**Preconditions.**

- Task bounded per WF-1; the declarations exist.
- Eval set exists or is being seeded in this cycle (20+ realistic cases minimum).
- Baseline recorded for the current production version — or "none yet" on the first cycle, recorded as such.
- Access to the model-call traces so post-deploy checks can compare against predictions.

**Decision tree: cycle depth.**

```text
Q1: Does the change alter behavior (sections, constraints, examples, model
    parameters), or only wording inside an unchanged contract?
+-- wording only, contract untouched -> smoke tier; deltas recorded; merge.
\-- behavior change
    +-- Q2: Does the change target a known failure class?
    |   +-- yes -> Align the set with that class first (step 2); full tier.
    |   \-- no  -> Full tier on the fixed set as-is.
    +-- Q3: Is the feature variance-sensitive (formats, gating, extraction)?
    |   +-- yes -> N runs; threshold on the worst run (R-AI-44).
    |   \-- no  -> Single deterministic run per case is enough.
    \-- Q4: Does the change touch refusal or gated behavior?
        +-- yes -> Adversarial subset is mandatory before pin (step 5).
        \-- no  -> Adversarial subset still runs at the weekly cadence.
```

**Lifecycle.**

```text
draft -> eval-set alignment -> measure -> review -> adversarial pass
      -> pin -> deploy -> monitor -> (repeat or migrate via WF-9)
```

**Steps.**

1. **Draft against the declarations.**
   - Sections: role, task, constraints with priority, output contract generated from the schema, examples (R-AI-20, R-AI-22).
   - One semantic change per version versus its predecessor (R-AI-27).
   - Verification: diff shows exactly the intended change; changelog line drafted.
2. **Align the eval set with the change intent.**
   - If the change targets a failure class, the set contains cases from that class.
   - Missing class? Add cases first, then measure (R-AI-40).
   - Verification: at least 3 cases exercise the intended behavior change.
3. **Measure old vs new on the fixed set.**
   - Smoke tier for loop speed; full tier before merge (R-AI-45).
   - Variance-sensitive features: N runs with the threshold on the worst run (R-AI-44).
   - Verification: per-metric deltas recorded, never only the average (R-AI-43).
4. **Review deltas as findings, not feelings.**
   - Each metric that moves gets an explanation, or the change is rejected.
   - A trade accepted goes through the conflict protocol (laws file, 17.9) with a metric and a revisit trigger.
   - Verification: the review comment cites per-metric numbers and rule IDs.
5. **Run the adversarial cases.**
   - Injection subset, refusal cases, out-of-scope cases (R-AI-28).
   - Verification: injection subset passes; correct refusals are graded as successes.
6. **Pin the version.**
   - File name carries the version; the changelog records deltas and eval run ids (R-AI-19).
   - Verification: a trace from the deploy resolves to this version.
7. **Deploy behind a rollout policy.**
   - Shadow or canary for behavior-sensitive changes (PR-102).
   - Verification: canary metrics stable versus control before full rollout.
8. **Monitor post-deploy.**
   - Watch: sampled groundedness, refusal rate, repair rate, latency, cost per request.
   - Check that the changelog's predicted deltas actually appear in production sampling.
   - Verification: one-week check recorded; surprises become eval cases (R-AI-46).
9. **Route model changes to WF-9.**
   - A model or provider change is not a prompt edit; run the migration workflow (L-AI-13).
   - Verification: WF-9 runbook referenced; no ad-hoc prompt edits inside the migration.
10. **Retire cleanly.**
    - Superseded versions archived, never deleted; the changelog notes the retirement.
    - Verification: old version resolves in traces after retirement; nothing dangles.

Prompt file structure and changelog discipline (excerpt from step 6):

```text
prompts/extract-invoice@v14          owner: payments-ai team
# changelog: v14 adds a refusal rule (groundedness +0.02, field F1 unchanged,
#            repair rate 0.04 -> 0.02); eval run ids: er-2213, er-2214
## ROLE            you are an invoice field extractor; you never guess
## TASK            extract the listed fields from the provided document text
## CONSTRAINTS     (priority order: 1 never guess, 2 omit absent fields,
##                 3 dates ISO 8601, 4 return valid JSON only)
## OUTPUT          {schema-generated section -- do not hand-edit}
## EXAMPLES        5 few-shots, disjoint from the eval set
```

**Operating notes.**

- Section grammar, fixed. ROLE (identity and refusal posture), TASK (one verb, one object), CONSTRAINTS (priority-ordered, conflicts resolve upward), OUTPUT (generated from the schema), EXAMPLES (disjoint from eval cases). Sections reorder only with an eval delta recorded; most "mysterious" prompt regressions are section reorders without one.
- Few-shot selection is coverage engineering, not vibes. Pick examples along the axes that break: format extremes, refusal cases, ambiguous-but-legal inputs, and the noisy middle. Five well-chosen shots beat twenty near-duplicates, and every shot must be checked for eval-set overlap before it lands.
- The changelog line is a prediction with a receipt. Grammar: what changed, the metric deltas with run ids, and the predicted production effect. The one-week monitor (step 8) then checks the prediction; a changelog that never gets checked trains the team to write fiction.
- Prompt A/B in production is a privilege with conditions. Allowed for high-volume, low-stakes surfaces with mechanical graders; time-boxed; decided by pre-registered metrics; never for privacy-adjacent or gated outputs. Eval-only comparison is the default; production A/B is the exception that pays for its own instrumentation.
- Includes are versioned artifacts too. When several prompts share a refusal section or a style block, factor it into an include with its own version, its own changelog, and its own eval impact check per consumer. An unversioned include is a shared mutable string — the prompt-fragility law wearing a disguise.
- Prompt debt review, quarterly. Versions older than a quarter without an eval refresh get re-baselined or retired; includes whose consumers have all moved get deleted; constraints that no eval case exercises get justified or removed. The lifecycle keeps prompts alive; the debt review keeps them honest.
- "Works better in practice" carries the burden of proof. Any such claim runs the smoke tier (minutes) before merge; if the claimant will not spend the smoke run, the claim is recorded as untested and the change waits. The eval-first law is cheap to satisfy at this scale and expensive to skip at the next scale.

**Deliverables.**

| Deliverable | Verified by |
| --- | --- |
| Versioned prompt file + changelog | Repo diff; trace resolution |
| Aligned eval set (class coverage) | Set changelog; coverage note |
| Per-metric eval deltas | Eval report in PR |
| Adversarial pass | Injection suite result |
| Pin + rollout record | Deploy log; canary report |
| Post-deploy one-week check | Review note with sampled metrics |
| Updated eval set | Set changelog |

**Failure points.**

| Failure point | Detector | Correction |
| --- | --- | --- |
| "One more sentence" without eval | No eval run attached | Return to step 3; the smoke tier is minutes, not hours |
| Two changes per version | Diff shows multiple semantic edits | Split into stacked versions (R-AI-27) |
| Contradictory constraints added | Review finds no priority line | State priority or remove one constraint (R-AI-21) |
| Few-shots copied from eval cases | Set overlap check fails | Keep the sets disjoint; leakage inflates scores |
| Provider update silently applied | Resolved model version changed in traces | Re-run suite; enforce pinning (R-AI-51) |
| Predicted delta never observed | One-week check finds no movement | The change did not do what the changelog claims; investigate or revert |

**Exit criteria.**

- [ ] Every version in the lifecycle has a changelog line citing eval run ids (R-AI-19).
- [ ] Per-metric deltas recorded against the baseline; no average-only claims (R-AI-43).
- [ ] Injection and refusal subsets pass on every shipped version (R-AI-28).
- [ ] Traces resolve requests to exact prompt versions during the monitored week (L-AI-06).
- [ ] Predicted deltas observed in production sampling, or the anomaly has a ticket (L-AI-04).
- [ ] Model changes routed through WF-9, never smuggled into prompt edits (L-AI-13).
- [ ] G-04 evidence attached; eval owner signature on the baseline update.

**Worked example.** Seeding the first eval set for a support answer prompt (step 2, first cycle):

| Case class | Count | Source | Grader |
| --- | --- | --- | --- |
| Typical answerable | 8 | Real tickets from last month | Schema check + groundedness judge |
| Refusal required (no evidence) | 4 | Real tickets that support marked "no doc answer" | Refusal rubric; refusal counts as success |
| Out-of-scope | 3 | Real tickets for another product line | Refusal rubric |
| Noisy formatting | 3 | Scanned or pasted messy tickets | Schema check |
| Ambiguous but answerable | 2 | Picked by support leads | Human spot review |

Notes on the seed.

- Twenty cases is the floor for the first baseline, not the ceiling; the set grows toward 120 over two quarters, and every production incident adds a case within days (R-AI-46).
- The set freezes before the baseline; adding cases and re-measuring in the same motion erases the baseline's meaning (L-AI-04).
- Refusal and out-of-scope classes exist from day one; a set with only happy paths grades refusal behavior as failure and teaches the prompt to invent.
- The few-shot examples for the prompt are chosen from tickets outside this set; overlap checks run on every cycle.

**Interfaces.**

- Consumes: WF-1's declarations and, when composed, WF-5's schema for the OUTPUT section.
- Produces for later workflows: versioned prompts with changelogs, per-metric eval deltas, and the prompt-debt register; WF-9 adapts its versions; WF-6 inherits its lifecycle wholesale.
- Re-entry triggers: any prompt or sampling-parameter change, a production-sampling surprise at the one-week check, or a model change (WF-9 owns that path exclusively).
- Handoff check: deploy consumes only pinned versions; traces must resolve the version, or the deploy rolls back before anyone debugs output quality.

**Regression guard.** The lint rule that blocks inline prompt strings and the trace-resolution check are the guards; a prompt that reaches production without a resolvable version is a defect even when the output looks fine, because the next change will have no baseline to move.

**Decay signals.**

- Changelog lines stop citing eval run ids, which predicts unevaluated changes within two cycles.
- The smoke tier grows from minutes to an hour, and people start skipping it "just this once".
- The debt review hasn't run for two quarters and versions without eval refresh accumulate.

---

## 6. WF-5 — Structured output extraction

<a id="6-wf-5--structured-output-extraction"></a>

Implements L-AI-11 (schema), L-AI-05 (non-determinism), L-AI-02 (garbage in, for source documents). Rule coverage: R-AI-03, R-AI-22, R-AI-24, R-AI-25. Extraction feeds programs, so this workflow is strict about the contract.

**Purpose.** Produce an extraction pipeline that turns messy documents into validated records: a schema that is the single source of truth, provider-enforced structured output plus application-level validation, one bounded repair attempt, field provenance, and field-level evals by document class. Owner: the feature engineer; the downstream consumer's owner signs the schema.

**Preconditions.**

- Source format inventory: what arrives (PDFs, HTML, emails, scans) and how ugly it gets.
- Downstream consumers identified; which fields are load-bearing (payments, deadlines, compliance).
- Field dictionary drafted: name, type, required or optional, source-of-truth rules.
- A labeled example set (30+ documents) spanning clean, noisy, and absent-field cases.

**Decision tree: extraction approach.**

```text
Q1: Is the field format rigid and positional (fixed-layout forms)?
+-- yes -> Deterministic parser or OCR + rules; model only for fuzzy label mapping.
\-- no
    +-- Q2: Are fields semantically obvious from labels alone?
    |   +-- yes -> Schema-constrained extraction, one pass, temperature ~0.
    |   \-- no  -> Two-stage: classify document type, then type-specific schema.
    +-- Q3: Do documents arrive in bursts of near-identical layouts?
    |   +-- yes -> Layout fingerprinting + cached extraction plans; model for exceptions.
    |   \-- no  -> Straight schema-constrained extraction with validators.
    \-- Q4: Are any fields load-bearing (money, dates, legal text)?
        +-- yes -> Recompute or cross-check them in code; never trust the model alone.
        \-- no  -> Standard validation suffices.
```

**Steps.**

1. **Define the schema as the single source of truth.**
   - Pydantic, Zod, or JSON Schema artifact in the repo, versioned (R-AI-22, L-AI-11).
   - Nullable fields for absent data; enums for closed sets; an explicit `not_found` channel.
   - Domain validators: totals equal line sums; dates parseable; currency codes valid.
   - Verification: validators run on the labeled set; impossible values rejected.
2. **Choose the enforcement mechanism.**
   - Prefer provider structured output or tool-call decode; keep application validation anyway.
   - Verification: remove provider enforcement in a test; the app validator still catches shape errors.
3. **Build the extraction prompt from the schema.**
   - Output section generated, never hand-copied (R-AI-22).
   - Few-shots covering: typical document, noisy scan, multi-currency, missing fields, non-document (R-AI-23).
   - Priority rules: never guess; omit absent fields; dates ISO 8601 (R-AI-21).
   - Verification: prompt gate G-04 passes; injection subset passes.
4. **Preprocess sources.**
   - OCR quality gate for scans: below the confidence threshold routes to a human, not to guesses.
   - Normalize whitespace and encodings before the model sees the text.
   - Verification: a deliberately degraded scan routes to a human, not to invented fields.
5. **Validate at the boundary, every time.**
   - Schema plus domain validators; strict types (R-AI-03, R-AI-24).
   - Verification: fault-inject wrong types, missing fields, cross-field contradictions.
6. **Repair policy: once, then refuse.**
   - Feed the validation error back once (R-AI-25).
   - Repair rate monitored per field; a rising repair rate means prompt or source drift.
   - Verification: persistent invalid input terminates in refusal after one repair.
7. **Cross-check load-bearing fields in code.**
   - Totals recomputed from line items; dates sanity-checked against the document date.
   - Arithmetic is never left to the model (L-AI-11 edge case).
   - Verification: a mismatch test fails the record, not the pipeline.
8. **Record provenance per field.**
   - Cited offsets or chunk ids for extracted values; enables audit and repair (L-AI-03).
   - Verification: sampled records trace each field to source text.
9. **Eval at field level, by document class.**
   - F1 per field; refusal correctness; repair rate; the scanned subset reported separately (L-AI-02).
   - Baseline recorded; thresholds per metric (R-AI-41, R-AI-43).
   - Verification: eval report in the PR for schema or prompt changes.
10. **Handle document-type drift.**
    - Unknown layouts -> classify -> "unsupported type" path with human routing.
    - Verification: a novel document type produces a clean unsupported result, not garbage fields.
11. **Ship with a sampling queue.**
    - Low-confidence or high-value records sampled for human review; edits recorded as labeled data.
    - Verification: the queue is live; sampled edits flow into the eval set within the week.

Schema with domain validators (excerpt from step 1):

```python
class InvoiceLine(BaseModel):
    description: str
    quantity: Decimal
    unit_price: Decimal
    total: Decimal

class InvoiceRecord(BaseModel):
    invoice_id: str | None
    issued_on: date | None            # None = not found, never guessed
    currency: Literal["EUR", "USD", "GBP", "CHF"]
    lines: list[InvoiceLine]
    grand_total: Decimal | None
    not_found: list[str] = []         # explicit absence channel

    @model_validator(mode="after")
    def totals_reconcile(self):
        if self.grand_total is not None and self.lines:
            computed = sum(l.total for l in self.lines)
            if abs(computed - self.grand_total) > Decimal("0.01"):
                raise ValueError("grand_total does not equal sum of lines")
        return self
```

**Operating notes.**

- Schema evolution is a compatibility contract. Additive changes (new optional fields, widened enums with declared handling) ship freely; breaking changes (renames, type changes, enum removals) ship behind a schema version with consumer negotiation. The consumer's signature on the schema (precondition) covers the current shape only; reshapes re-open it.
- Locale is where extraction quietly dies. Decimal comma versus point, thousand grouping, currency symbols versus ISO codes, date orders: each is a per-locale validator rule, not a prompt sentence. The eval set includes one locale-confusable document per locale the pipeline accepts.
- Routing uses observable signals, not claimed confidence. Model-reported confidence is uncalibrated; route on validator distance, OCR confidence, field class, and document-class priors instead. Load-bearing fields route to review at a lower threshold than cosmetic ones, and the thresholds are config, reviewed monthly.
- Repair prompts are minimal by design. The repair attempt includes the schema path, the expected type, and the failing value — never the whole record — so the repair cannot rewrite fields that already passed. Repair success and failure are both recorded per field; a field whose repair rate drifts is the pipeline's earliest drift detector.
- Provenance extends to transforms. When a value passes through normalization (currency conversion, unit normalization, date canonicalization), the record stores both the raw extraction and the transform applied, or audit becomes archaeology. Transforms are code, named, and versioned like everything else.
- Retention splits by artifact. Source documents, extracted records, and repair transcripts carry different PII loads and different schedules (R-AI-57); the data-flow map (R-AI-53) lists all three explicitly, because the record that "contains less" is usually assumed safe and retained longest.
- Multimodal inputs inherit every rule. Layout models and vision models are the OCR gate's peers: quality thresholds route degraded inputs to humans, provenance stores bounding regions where available, and the scanned-subset eval slice exists before the first image ships, not after the first silent misread.

**Deliverables.**

| Deliverable | Verified by |
| --- | --- |
| Versioned schema + domain validators | Validator test suite |
| Generated extraction prompt | Prompt gate G-04 |
| Preprocessing + OCR gate | Degraded-scan test |
| Boundary validation + repair policy | Fault-injection tests |
| Field provenance in records | Sample audit |
| Field-level eval + baseline | Eval gate G-06 |
| Sampling queue with edit capture | Queue audit; set changelog |

**Failure points.**

| Failure point | Detector | Correction |
| --- | --- | --- |
| Regex fallback chains in consumers | Code search for string surgery | Schema at the boundary (step 5) |
| Silent field coercion | Loose validator config | Strict mode; coercion is a failure |
| Model "helpfully" fills missing fields | F1 high but wrong on absent-field tests | Omit-don't-guess rule + not_found channel |
| Scans sent straight to the model | OCR confidence not checked | OCR gate routes to a human (step 4) |
| Long numbers corrupted | Checksum or total mismatches | Compute and verify in code (step 7) |
| Layout drift after a source redesign | Repair rate spike on one source | Re-fingerprint; add cases; re-baseline (step 9) |

**Exit criteria.**

- [ ] Schema is versioned, generated into the prompt, and enforced at the boundary (R-AI-22, R-AI-03).
- [ ] Provider enforcement removed in a test without letting bad shapes through (L-AI-11).
- [ ] One repair attempt maximum; persistent failures refuse with a reason (R-AI-25).
- [ ] Load-bearing fields recomputed or cross-checked in code (L-AI-11).
- [ ] Field provenance present on sampled records (L-AI-03).
- [ ] Field-level baselines recorded; scanned subset reported separately (R-AI-41, R-AI-43).
- [ ] Unknown document types land in the unsupported path, not in garbage fields.
- [ ] Sampling queue live; human edits captured as eval data (R-AI-46).

**Worked example.** A field dictionary with fail routes, the artifact behind step 1:

| Field | Type | Required | Validator | Fail route |
| --- | --- | --- | --- | --- |
| invoice_id | string or null | no | Loose format check | not_found |
| issued_on | date or null | no | ISO parse + window around document date | not_found |
| currency | enum | yes | ISO-4217 subset | repair once, then refuse |
| grand_total | decimal or null | no | Sum of lines within 0.01 | human review queue |
| vendor_vat | string or null | no | Checksum where country is known | not_found |
| line_items | array | yes | Each line total = quantity x unit_price | repair once, then refuse |

Notes on the dictionary.

- Every fail route is a code path with a test; "null" and "refuse" and "human queue" behave differently downstream, so none of them may be chosen implicitly by a crash.
- Load-bearing fields (currency, totals) get the strictest routes; cosmetic fields get not_found rather than a guess.
- The route column is reviewed with the downstream consumer, because the consumer's recovery behavior defines which route is honest.
- The dictionary is generated into the prompt's OUTPUT section and into the validators from one artifact, so the two can never disagree (R-AI-22).

**Interfaces.**

- Consumes: WF-1's data audit and the consumer-signed field dictionary.
- Produces for later workflows: the schema and validators, the extraction prompt, and the field-level eval; WF-6 anchors read validated fields; WF-8 stages measure its repair rate as stage quality.
- Re-entry triggers: source format change, schema evolution, repair-rate drift on any field, or a new document class arriving in volume.
- Handoff check: downstream consumers sign each schema version; the signature is the compatibility contract, and reshapes re-open it (operating notes).

**Regression guard.** The boundary validator suite, including the provider-enforcement-removed test, runs in CI; a schema change that lands without consumer signatures and eval deltas is reverted by default, not argued about.

**Decay signals.**

- Repair rate is watched as a single average instead of per field, hiding the one field that drifted.
- The scanned subset disappears from eval reports after the first quarter.
- Provenance fields exist in the schema but stopped being populated when a new writer path shipped.

---

## 7. WF-6 — Content generation with style constraints

<a id="7-wf-6--content-generation-with-style-constraints"></a>

Implements L-AI-01 (bounding the creative envelope), L-AI-06 (versioned prompts), L-AI-08 (triangle). Rule coverage: R-AI-01, R-AI-06, R-AI-19, R-AI-20. Creative work still gets boundaries: banned content, length envelopes, and factual anchors.

**Purpose.** Produce a generation surface that never invents facts and never breaks the brand: factual anchors injected from validated stores, style distilled into prioritized constraints, invariants graded mechanically, taste reviewed by humans with edits captured as data, and a cost envelope per variant. Owner: the content engineer with the brand or editorial owner as co-signer.

**Preconditions.**

- Style guide exists or is being distilled: voice, banned phrases, length norms.
- Factual anchors identified: names, specs, prices, legal lines that must come from sources, not generation.
- Review workflow decided: who approves, sampling rate for soft-gated content.
- Volume forecast: variants per day, because length drives cost (L-AI-08).

**Decision tree: generation surface.**

```text
Q1: Does the output contain factual claims?
+-- yes -> Anchored generation: facts injected from validated sources;
|          the model writes around them. Never let it generate facts.
\-- no
    +-- Q2: Is tone or voice critical (brand, legal-adjacent)?
    |   +-- yes -> Style-constrained generation + human review sampling.
    |   \-- no  -> Free generation within length and banned-content envelope.
    +-- Q3: Is the output published directly, or drafted for a human?
    |   +-- published -> Invariant graders block render; moderation applies (WF-7).
    |   \-- drafted   -> Review queue with edit capture; graders pre-triage.
    \-- Q4: Multiple variants per request?
        +-- yes -> Cap variant count; cost per accepted draft is the metric.
        \-- no  -> Single output; monitor length distribution.
```

**Steps.**

1. **Separate the factual core from the prose.**
   - Facts (specs, prices, names) come from validated stores into templates; the model writes connective prose (L-AI-03).
   - Verification: no factual field reaches the user without a store id behind it.
2. **Distill the style guide into constraints.**
   - Banned content list; length envelope; structure requirements; tone descriptors with examples.
   - Constraints carry priority (R-AI-21): banned content outranks style, always.
   - Verification: adversarial eval cases violate style rules; the grader catches them.
3. **Write the generation prompt.**
   - Sections per R-AI-20; few-shots chosen for voice coverage (R-AI-23).
   - Output envelope: length bounds, structure, format (R-AI-22 edge case).
   - Verification: prompt gate G-04; changelog per version.
4. **Grade the invariants mechanically.**
   - Length, banned terms, required elements, factual anchors present — deterministic checks.
   - Taste is sampled by humans; the rate starts high and drops only with evidence.
   - Verification: the invariant grader catches a deliberately broken draft.
5. **Run human review with edits as data.**
   - The approval queue shows which constraints were checked; edits are recorded as labeled data.
   - Verification: edit-rate metric tracked; edits mined for prompt improvements.
6. **Version and eval.**
   - Style changes are prompt changes: full WF-4 cycle (L-AI-06).
   - Eval set includes brand-voice cases and factual-anchor cases.
   - Verification: baseline deltas recorded per change.
7. **Cap the cost envelope.**
   - Generation length drives cost; cap max output tokens per variant; batch variants with budgets.
   - Verification: cost per accepted draft measured; unused variants pruned.
8. **Publish with provenance.**
   - Published items carry the prompt version, source ids for anchors, and reviewer id where reviewed.
   - Verification: a sampled published item traces back to its evidence and version.

Constraint block with priorities (excerpt from step 2-3):

```yaml
constraints:
  - id: banned-claims
    priority: 1
    rule: "never state medical, legal, or financial outcomes"
  - id: factual-anchors
    priority: 2
    rule: "use only facts provided in the anchors block; cite store ids"
  - id: length
    priority: 3
    rule: "120-180 words; hard max 220 output tokens"
  - id: voice
    priority: 4
    rule: "second person, active verbs, no exclamation marks"
banned_terms: ["miracle", "risk-free", "guaranteed results"]
```

**Operating notes.**

- Style changes batch into seasons. Continuous prompt churn produces continuous taste drift; editorial changes batch to a calendar (monthly or per-campaign), ship as one versioned change with eval deltas, and few-shot refreshes ride the same train. Between seasons, only banned-content and factual-anchor changes ship immediately — they are constraint fixes, not taste moves.
- Legal-adjacent categories always route to a human. Claims about health, finance, employment, and safety never publish unreviewed, regardless of grader scores; the sampling rate for these categories is 100 percent, and the grader's job is pre-triage, not permission.
- Banned-term and anchor lists are versioned data with one source of truth. The prompt, the invariant graders, and the moderation layer all read the same artifact; when the list updates, every consumer re-verifies in the same change. Two lists that disagree produce drafts that pass one check and fail the other, at the worst possible moment — after publish.
- Multilingual brand voice is per-language constraint work. Tone does not translate; constraints do. Each supported language carries its own voice examples, its own length envelope, and its own eval slice, and translation of accepted drafts is itself generation under WF-6 rules, not a post-processing step.
- Taste is measurable well enough to manage. Track edit distance bands on reviewed drafts and inter-reviewer agreement on a rotating blind sample. Low agreement means the constraints are underspecified — the fix is in the style guide, not in the reviewers; high agreement plus high edit rate means the model, not the guide, needs work.
- Variant generation carries its own hygiene. Every variant is traceable to its prompt version and anchors; rejected variants are retained long enough to mine failure patterns, then expire per schedule; and the cost-per-accepted-draft metric (step 7) is the number the triangle's flexible corner defends, not vanity token counts.
- Published-asset provenance survives downstream. If a CMS or marketing tool re-processes the output, provenance metadata (prompt version, anchor ids, reviewer) travels with it or a parallel record holds it; the first time someone asks "which prompt wrote this?" is the wrong time to discover the metadata was stripped.

**Deliverables.**

| Deliverable | Verified by |
| --- | --- |
| Factual-core/template design | No unsourced facts in output |
| Constraint set with priorities | Adversarial style cases |
| Versioned generation prompt | G-04 pass |
| Invariant graders | Deliberate-violation test |
| Review workflow + edit metrics | Queue audit |
| Cost envelope per variant | Cost per accepted draft report |
| Eval + baseline | G-06 pass |

**Failure points.**

| Failure point | Detector | Correction |
| --- | --- | --- |
| Model invents specs | No store id behind a fact | Anchored generation (step 1) |
| Style drift after a prompt edit | Invariant grader delta | WF-4 cycle; few-shot refresh |
| Reviewers rubber-stamp | Edit rate ~0 at high volume | Envelopes + sampling redesign |
| Length blowups | Output token distribution widens | Hard max + envelope in prompt |
| Variant explosion | Cost per accepted draft rises | Cap variants; prune unused (step 7) |
| Banned term slips through | Grader miss on an adversarial case | Grader runs before render, not after publish |

**Exit criteria.**

- [ ] Every published fact resolves to a validated store id (L-AI-03).
- [ ] Constraints prioritized; banned content outranks voice (R-AI-21).
- [ ] Invariant graders run pre-render; a broken draft cannot publish (L-AI-01).
- [ ] Human review sampled; edits captured and mined (L-AI-09).
- [ ] Prompt versions and eval baselines current per WF-4 (L-AI-06).
- [ ] Cost per accepted draft within the declared envelope (L-AI-08).
- [ ] If the surface takes untrusted input (user prompts, comments), WF-7 is attached.

**Worked example.** Constraint-to-grader mapping for a product description surface, behind steps 2 and 4:

| Constraint (priority) | Mechanical grader | Eval case class |
| --- | --- | --- |
| banned-claims (1) | Banned-term list + claim-pattern regex | Adversarial bait drafts that invite outcome claims |
| factual-anchors (2) | Anchor id coverage check on published fields | Drafts missing one anchor; drafts adding an unanchored spec |
| length (3) | Token counter against the envelope | Verbose and terse forcing cases |
| voice (4) | LLM judge against the style rubric + human blind sample | Voice-shift cases (corporate, playful, translated) |

Notes on the mapping.

- Priority order is blocking order: a priority-1 violation blocks render; a priority-4 violation flags for review. The grader chain enforces the same order the prompt states (R-AI-21).
- Every constraint has at least one eval case that violates it; a constraint that no case exercises cannot be regression-tested and is a candidate for removal or for new cases.
- The human blind sample calibrates the LLM judge quarterly; judge drift on voice is normal and re-anchoring is routine maintenance, not a crisis (R-AI-42).
- Graders run pre-render; post-publish monitoring tracks the same invariants, but nothing's first detection lives downstream of the user.

**Interfaces.**

- Consumes: WF-1's triangle (the cost-flexible corner), validated anchors from their stores, and the style guide.
- Produces for later workflows: the constraint set, the invariant graders, and the edit-rate data; WF-7 consumes the banned-content list as part of its taxonomy.
- Re-entry triggers: a style-guide season change, an anchor source change, an edit-rate anomaly, or a new output surface.
- Handoff check: the publish path consumes grader results pre-render, and the CMS provenance fields are agreed before the first publish, not after someone asks which prompt wrote a live page.

**Regression guard.** The deliberate-violation test (the grader catches a deliberately broken draft) runs on every constraint or grader change; a grader that passes its own violation case is misconfigured, and the surface does not ship until it fails correctly.

**Decay signals.**

- The banned-term list has two copies, and one of them is newer.
- Edit rate sits near zero at high volume, meaning review has become a rubber stamp.
- Cost per accepted draft is untracked for a quarter while variant counts quietly grow.

---

## 8. WF-7 — Moderation and abuse handling

<a id="8-wf-7--moderation-and-abuse-handling"></a>

Implements L-AI-10 (leak), L-AI-14 (fallback), L-AI-09 (oversight) for abuse decisions, plus the abuse controls from the entry-point skill. Rule coverage: R-AI-28, R-AI-54, R-AI-58, R-AI-59. Any surface where untrusted users supply text — chat, prompt fields, uploads, comments — needs this workflow alongside WF-2, WF-5, or WF-6.

**Purpose.** Produce a moderation layer that blocks abuse before it costs money or reputation, fails closed where it matters, treats users factually, and is itself monitored. Deliverables: gate placement map, block taxonomy with response copy, fail-closed behavior, rate limits, injection defense evidence, an appeals path, and a moderation eval set with thresholds. Owner: the feature engineer with a trust-and-safety reviewer.

**Preconditions.**

- Abuse taxonomy drafted: spam, injection attempts, prohibited content, PII in the wrong place, quota abuse.
- Moderation service or policy chosen; the moderator's own failure behavior defined.
- User-facing copy for blocks drafted: factual, non-accusatory, with a path forward.
- Legal or policy sign-off on blocked categories and appeals handling.

**Decision tree: moderation placement.**

```text
Q1: Is the text user-supplied?
+-- yes -> Moderation gate BEFORE the model call (input moderation).
\-- no
    \-- Q2: Is the text model output shown to users?
        +-- yes -> Output moderation AFTER generation, before render.
        \-- no  -> Internal text: still log-surface checks (R-AI-55).
Q3: Does retrieved third-party content flow into answers?
+-- yes -> Moderation on the context assembly path too (injection + content).
\-- no  -> Input + output moderation suffice.
Q4: Is any action gated on moderation results (writes, sends, publishes)?
+-- yes -> Moderation failure = block the action, never skip the check (R-AI-58).
\-- no  -> Moderation failure = degrade to refusal with a next step.
Q5: Are blocked users likely to appeal or escalate?
+-- yes -> Appeals path with human review and a tracked false-positive rate.
\-- no  -> Keep the appeal record anyway; costs little, saves reviews later.
```

**Steps.**

1. **Place the gates.**
   - Input moderation before any model spend; output moderation before render; context moderation for third-party content.
   - Verification: a prohibited input never reaches the provider (token counter reads zero).
2. **Define the block taxonomy and responses.**
   - Categories map to responses: hard block, soft warning, rate limit, escalation.
   - Copy states what happened and what the user can do (R-AI-06 style).
   - Verification: each category has a test case and a rendered response.
3. **Handle moderator failure deliberately.**
   - Moderator down -> fail closed for gated actions, degrade to refusal for chat (R-AI-58).
   - Never "temporarily" disable moderation to restore service; this workflow forbids it.
   - Verification: fault-inject the moderator; behavior matches the tree in every path.
4. **Rate limits and quota abuse.**
   - Per-user and per-tenant limits with burst allowances; velocity and entropy signals feed limits.
   - Verification: load test with an abusive client; limits trip before cost caps (WF-8 ordering).
5. **Injection defense in depth.**
   - Delimiting, instruction hierarchy, allowlisted tools, execution-time gates (PR-091).
   - Moderation adds a detection layer; it never replaces enforcement.
   - Verification: the injection suite passes at the gate level, not only at the classifier level.
6. **Protect the privacy of moderation data.**
   - Flagged content retained per policy with restricted ACL; appeals data separated.
   - Verification: retention schedule covers flagged items; access audit exists (R-AI-57).
7. **Appeals and false positives.**
   - Appeal path with human review; false-positive rate tracked per category.
   - Thresholds tuned with an eval set of edge cases: borderline humor, quoted text, medical questions.
   - Verification: monthly threshold review recorded; borderline cases live in the moderation eval set.
8. **Monitor the monitor.**
   - Track: block rate by category, false-positive reports, moderator latency, moderator failures.
   - Alerts on anomalies: a block-rate spike is either an attack or tuning drift.
   - Verification: dashboard review appears in the launch gate evidence.
9. **Rehearse the incident.**
   - Game-day: flood the surface with a mixed abuse pattern; watch gates, limits, dashboards, on-call.
   - Verification: rehearsal record; findings fixed and re-tested before launch.

Gate order for a gated action (excerpt from step 3):

```python
def guarded_send(user, draft):
    verdict = moderator.check(draft.text)          # step 1: before any model spend
    if verdict is Moderator.DOWN:
        return block_action("moderation_unavailable")   # R-AI-58: fail closed
    if verdict.blocked:
        return refuse(user, reason=verdict.category, next_step="appeal")
    rate_limiter.enforce(user)                      # step 4
    return send(draft)                              # gates already satisfied
```

**Operating notes.**

- Threshold governance is change control. Every moderation threshold has an owner, a change log, and a review cadence; threshold edits ship with before/after rates on the borderline eval set. An unowned threshold drifts toward whatever the last incident demanded, and the drift is invisible until the false-positive rate or the block rate spikes.
- New policies shadow first. A changed or new policy runs in report-only mode against live traffic for one to two weeks, measuring how many verdicts would change, before it enforces. Enforcement-first policy changes discover their false-positive rate through users, which is the most expensive possible discovery method.
- The moderator is itself an AI feature. It gets WF-9 treatment on model updates: its own frozen baseline, behavioral diff, and staged cut, with the false-positive and false-negative sets as its eval. A moderation upgrade that ships because "the new model is better" without its own eval is an unmeasured change to every surface it guards.
- Attack patterns become eval cases. Anonymized injection and abuse attempts captured in production join the moderation eval set within days (R-AI-46 discipline applied to moderation); a pattern that beats the system once and is not recorded beats it again for free.
- Reviewer safety is part of the design. Appeals and flagged-content queues expose humans to the worst of the traffic; rotation, exposure limits, and a support path are operational requirements, not perks, and they belong in the runbook next to the escalation thresholds.
- Account consequences stay outside the AI path. Rate limiting, suspension, and bans are policy-engine decisions made on signals; the AI's verdict is one signal among several. An AI verdict that directly flips account state turns a classifier error into an enforcement action with no appeal-shaped escape hatch.
- Locale policy variance is configuration, not forks. Where policy differs by market, the differences are explicit per-locale configuration with their own eval slices; a single global threshold with per-market overrides buried in code is a compliance finding waiting for its auditor.

**Deliverables.**

| Deliverable | Verified by |
| --- | --- |
| Gate placement map | Architecture review |
| Taxonomy + response copy | Rendered-response tests |
| Fail-closed / fail-degrade behavior | Fault-injection tests |
| Rate limit config | Load test with abusive client |
| Injection defense evidence | Injection suite (PR-091) |
| Moderation eval set + thresholds | Monthly review record |
| Appeals path with false-positive tracking | Appeal audit |
| Game-day record | Rehearsal findings closed |

**Failure points.**

| Failure point | Detector | Correction |
| --- | --- | --- |
| Moderation "temporarily" disabled | Config diff without a review ticket | Revert; fail-closed rule enforced (R-AI-58) |
| False positives flood support | Appeal rate spike | Tune thresholds with the borderline set (step 7) |
| Moderator latency dominates p95 | Trace stage timings | Async for chat; sync only for gated actions |
| Blocks leak the reason text | Copy review | Factual copy without exposing detection logic |
| Limits trip after cost caps | Cap fired before rate limit | Reorder: abuse limits precede spend (step 4) |
| Flagged content stored too long | Retention job misses class | Extend schedule to flagged items (step 6) |

**Exit criteria.**

- [ ] Prohibited input never reaches the provider; verified by token counter (step 1).
- [ ] Moderator failure fails closed on gated actions in a fault-injection test (R-AI-58).
- [ ] Every taxonomy category has copy, a test, and a rendered response (R-AI-06).
- [ ] Rate limits precede cost caps under load (WF-8 ordering).
- [ ] Injection suite green at the enforcement layer, not only detection (PR-091).
- [ ] Moderation eval set live; monthly threshold review scheduled (step 7).
- [ ] Appeals tracked with false-positive rate per category (L-AI-09).
- [ ] G-08 privacy and moderation evidence attached to the launch record.

**Worked example.** A block taxonomy with responses and copy, the artifact behind step 2:

| Category | Signal | Response | User copy (excerpt) |
| --- | --- | --- | --- |
| Injection attempt | Instruction-override patterns in input | Hard block; log; no model spend | "That request can't be processed here. If you're reporting a bug, use [feedback link]." |
| Prohibited content | Classifier hard category | Hard block + escalation queue | "This message violates the usage policy. You can [appeal this decision]." |
| PII in the wrong place | Detector on free-text fields | Soft warning; field stripped | "We removed personal data from that field. Store it in [profile], not here." |
| Quota abuse | Velocity and entropy signals | Rate limit with retry window | "Too many requests right now. Try again in a few minutes." |
| Borderline (humor, quotes) | Low-confidence verdicts | Human review queue; user sees soft warning | "We couldn't process that. If you think this is a mistake, [appeal]." |

Notes on the taxonomy.

- Copy never explains detection logic; it states what happened and the path forward (R-AI-06).
- Each row has a rendered test and a metric; the borderline row is where thresholds get tuned and where appeals concentrate.
- The appeal link is per row, not a global footer; users in a hard block need the escape hatch in the same view as the block.
- The taxonomy is versioned data; the moderation eval set, the graders, and the response layer all read the same artifact.

**Interfaces.**

- Consumes: the feature surfaces from WF-2 or WF-6, the policy source, and the appeals process definition.
- Produces for later workflows: gate placement, the taxonomy, thresholds with owners, and the moderation eval set; WF-8 consumes its fail-closed requirements for gated actions.
- Re-entry triggers: a policy change (shadow first), a block-rate anomaly, a false-positive cluster, or a moderator model update (WF-9 for the moderator itself).
- Handoff check: gated actions consume moderation verdicts only through the guarded path; no component reads the classifier directly.

**Regression guard.** The moderator fault-injection (fail closed on gated actions, refuse on chat) and the attack-pattern eval subset run on every moderation change; temporarily disabling moderation is a revert-on-sight configuration error, not a decision.

**Decay signals.**

- Threshold owners listed in the config no longer match the team directory.
- The borderline eval set has not gained a case in a quarter while the product changed.
- Appeal verdicts stop flowing back into the eval set within days.

---

## 9. WF-8 — Adding a model fallback and cost caps

<a id="9-wf-8--adding-a-model-fallback-and-cost-caps"></a>

Implements L-AI-14 (fallback), L-AI-08 (triangle), L-AI-13 (drift). Rule coverage: R-AI-47, R-AI-50, R-AI-51, R-AI-58. Run before launch, and whenever traffic or cost shape changes materially.

**Purpose.** Produce a declared failure and spend envelope: per-feature fallback chains in config, per-stage quality measured, bounded retries, cache hygiene, cap-trip behavior users can understand, degradation labeled in traces, and a chaos suite that proves all of it. Owner: the feature engineer with the on-call owner for runbook links.

**Preconditions.**

- Failure surfaces enumerated per feature: provider errors, timeouts, schema failures, retrieval down, moderation down, cap trips.
- Cost accounting exists (R-AI-47); caps without accounting are blind.
- Degradation quality measured: what does the small model actually score on the eval set?
- Product sign-off on what users see in each degraded mode.

**Decision tree: fallback chain shape.**

```text
Q1: Is the feature read-only and answer-like?
+-- yes -> Chain: strong -> small -> cached -> deterministic -> refuse.
\-- no
    +-- Q2: Does it perform writes?
    |   +-- yes -> Chain: strong -> small (read-only steps only) -> queue-for-human.
    |   |        Writes NEVER execute on a degraded path without their gate (R-AI-58).
    |   \-- no
    |       \-- Q3: Is it batch or offline?
    |           +-- yes -> Chain: strong -> retry with backoff -> defer to next
    |           |        window -> refuse the batch item.
    |           \-- no  -> Chain: strong -> refuse (a short chain is honest).
    \-- Q4: Is grounding (citations) part of the contract?
        +-- yes -> No stage may serve ungrounded text; degraded stages answer
        |        from cache or refuse (L-AI-03 is not negotiable downstream).
        \-- no  -> Standard chain.
```

**Steps.**

1. **Define the chain per feature in config.**
   - Ordered stages with triggers: timeout, schema failure, provider error, cap trip.
   - The last link is always an explicit refusal with a next step (R-AI-37, L-AI-14).
   - Verification: the chain exists in config; no stage is "null".
2. **Measure each stage's quality.**
   - Small model on the eval set; cached answers' staleness profile; deterministic template coverage.
   - A stage whose quality is unknown is not a fallback; it is a gamble.
   - Verification: per-stage eval scores recorded; stage quality thresholds defined.
3. **Implement bounded retries.**
   - Attempts, backoff with jitter, total time budget per request (R-AI-50).
   - Retries consume budget before the next stage, never after budget exhaustion.
   - Verification: a fault-injected timeout takes the next stage within budget.
4. **Implement the cache stage with hygiene.**
   - Normalized keys; version-keyed; staleness labeled (R-AI-52).
   - Verification: cache-hit answers audited against a fresh-run tolerance.
5. **Define cap-trip behavior.**
   - Caps at provider and application level (R-AI-47, PR-092).
   - Trip order declared: which features degrade first, which queue, which refuse.
   - User-facing behavior defined, never a raw error (L-AI-14).
   - Verification: load test past the cap; behavior matches the declaration.
6. **Wire degradation labeling.**
   - Traces record the serving stage; metrics split quality by stage (R-AI-26, R-AI-36).
   - Dashboards show fallback share; a stage serving >20 percent of traffic is an incident candidate.
   - Verification: a forced-fallback run shows in dashboards with the right labels.
7. **Fault-inject everything.**
   - Provider hang, provider 500, malformed output, retrieval down, moderator down, cap trip.
   - Assert: user-visible result correct, gates intact, trace complete, privacy preserved (R-AI-58).
   - Verification: chaos suite green; runbook links resolve from alerts.
8. **Document the degradation UX.**
   - Copy per stage: what happened, what the user can do next.
   - Verification: copy review passed; no stack traces on any path.
9. **Rehearse and schedule.**
   - Game-day: kill the provider region; watch the chain, dashboards, and on-call response.
   - Rehearsals recur on a schedule, not once forever.
   - Verification: rehearsal record; findings fixed and re-tested; next date on the calendar.

Chain configuration (excerpt from step 1):

```yaml
chain: support-answer
stages:
  - name: primary        # model: pinned per models.yaml (R-AI-51)
    on: [timeout_8s, provider_5xx, schema_fail]
    goto: small
  - name: small          # grounded subset only; never ungrounded (Q4)
    on: [timeout_6s, provider_5xx, schema_fail]
    goto: cache
  - name: cache          # version-keyed, staleness labeled (R-AI-52)
    on: [miss_or_stale]
    goto: refuse
  - name: refuse
    behavior: "say unavailable, offer ticket link"
budgets: { total_ms: 9000, max_retries_per_stage: 2, max_usd_per_request: 0.03 }
cap_trip_order: [support-answer:cache-first, summaries:queue, batch:defer]
```

**Operating notes.**

- Choosing the small-model stage is a measurement, not a compromise. Candidates run the full eval slice for the feature they would serve; a stage qualifies only above its quality threshold, and "no stage qualifies" produces a shorter chain — strong, cache, refuse — which is a legitimate outcome, not a failure of effort.
- Cache keys are a design artifact. Normalize aggressively (whitespace, casing, synonyms the feature defines) but include everything that changes the answer's legality: tenant, ACL scope, prompt version, model version, staleness class. A shared answer keyed by user identity is a privacy bug; an answer keyed without the ACL scope is a leak with a cache hit.
- The cap hierarchy is provider, feature, tenant, user — declared top-down. Each layer trips to a declared behavior, and the trip order document says which features degrade first when the feature-level cap fires. The template is three columns: cap layer, trip value, behavior per feature; if a layer has no row, it has no behavior, and raw errors are what users receive.
- Cost anomalies alert before caps trip. A z-score alert on cost per task catches the bug that multiplies tokens by ten while staying under every cap until the day it does not; the cap is the backstop, the anomaly alert is the detector, and the runbook link on the alert is what makes the difference at 3 a.m.
- Regional failover is a chain property, not a network property. Each region's chain config declares whether it retries across regions (and with what latency budget) or degrades locally; sticky degradation beats cross-region retries for interactive features, and the choice is per feature, recorded with the chain.
- Batch features get a defer-versus-refuse decision table. Per item class: is a deferred item worth its queue cost? The table lives next to the chain config; without it, deferral quietly becomes indefinite retention of half-processed work, and someone discovers the queue during an incident.
- Every degraded stage inherits the privacy posture. The small model, the cache, and the deterministic templates all pass through the same redaction and logging rules (R-AI-58); a fallback stage with its own relaxed logging is a leak law violation with a dashboard entry.

**Deliverables.**

| Deliverable | Verified by |
| --- | --- |
| Chain config per feature | Config review; no null stages |
| Per-stage quality scores | Eval report |
| Retry policy with budgets | Fault-injection tests |
| Cache hygiene | Audit of hit answers |
| Cap-trip declaration + behavior | Load test past cap |
| Degradation labeling + dashboards | Forced-fallback drill |
| Chaos suite + runbook links | Game-day record |
| Degradation UX copy | Copy review |

**Failure points.**

| Failure point | Detector | Correction |
| --- | --- | --- |
| Ungrounded fallback on a grounded feature | Stage labels show "parametric" | Never silently drop grounding; label or refuse |
| Retries eat the budget | Time budget exhausted before stage 2 | Budget spans the whole chain (step 3) |
| Cap trips to raw errors | No cap-trip handler | Step 5; declare behavior |
| Fallback storm | Fallback share spikes with primary down | Capacity headroom + rate limits on fallback |
| Chain never tested | No chaos records | Step 7 is mandatory, not optional |
| Stale cache served as fresh | Cache answers fail staleness audit | Label staleness; tighten TTL (step 4) |

**Exit criteria.**

- [ ] Every feature has a declared chain ending in refusal; no null stages (L-AI-14).
- [ ] Every stage's quality measured on the fixed set with thresholds (step 2).
- [ ] Retries bounded; budgets span the chain; fault tests prove handoffs (R-AI-50).
- [ ] Caps at provider and app level; trip order declared and load-tested (R-AI-47).
- [ ] Fallback share dashboards live; >20 percent share pages on-call (step 6).
- [ ] Chaos suite green across all injected failures (R-AI-58).
- [ ] Degradation copy reviewed; no raw errors on any path (R-AI-06).
- [ ] G-07 cost evidence and game-day record attached to the launch record.

**Worked example.** A cap-trip timeline as it should read in the runbook, behind step 5:

```text
t0       cost-per-task z-score hits +9  -> anomaly page fires (before any cap)
t0+5m    feature cap at 80 percent      -> dashboard note; no user change
t0+40m   feature cap trips              -> trip order executes:
            support-answer -> cache-first stage
            summaries      -> queue for later
            batch          -> defer to next window
t0+41m   user copy: "Answers are running on cached results; some topics
            are temporarily unavailable. [See status page]"
t0+45m   provider cap trips             -> remaining features refuse with
            a ticket link; no retries burn budget on a dead path
t1       on-call decision: raise the cap? No. Fix the runaway loop first;
            the cap is the backstop, the bug is the fire.
```

Notes on the timeline.

- The anomaly alert fired before the cap; when the cap is the first signal, the alerting is misconfigured (step 7's z-score alert exists for exactly this ordering).
- User copy appeared within a minute of the trip and named the degradation honestly, including what still works.
- The on-call runbook answers "should I raise the cap?" explicitly, because under pressure the answer that keeps the system honest is the one that is written down.
- After the incident, the timeline becomes a rehearsal case; the next game-day injects the same failure on purpose.

**Interfaces.**

- Consumes: every workflow's failure surfaces and terminal states, plus the cost accounting from R-AI-47 instrumentation.
- Produces for later workflows: chain configs, cap declarations, degradation labels, and the chaos suite; the launch gate consumes its evidence whole.
- Re-entry triggers: a traffic or cost-shape change, a new failure surface, any model migration (WF-9 step 12), or a fallback-share alert.
- Handoff check: on-call consumes runbooks linked from alerts, and product signs the degradation copy before the first real cap trip, not during one.

**Regression guard.** The chaos suite is the guard; it runs on every chain or cap change, and a stage whose quality was never measured may not join a chain — the config review rejects it mechanically rather than by memory.

**Decay signals.**

- Fallback share sits above 20 percent on a stage for weeks without an incident ticket.
- The trip-order document references features that no longer exist, or misses ones that do.
- Game-day drills stopped being scheduled after the first quiet quarter.

---

## 10. WF-9 — Migrating a prompt between model versions

<a id="10-wf-9--migrating-a-prompt-between-model-versions"></a>

Implements L-AI-13 (model-version drift), L-AI-04 (eval-first), L-AI-06 (fragility), L-AI-08 (triangle), L-AI-14 (fallback). Rule coverage: R-AI-50, R-AI-51, R-AI-40 to R-AI-44. Triggered by a provider deprecation notice, a deliberate upgrade, a capability need, or a cost move.

**Purpose.** Move a pinned prompt from one model version to another without silent quality loss: a frozen baseline, an explicit behavioral diff, a capability and parameter mapping, full eval plus adversarial re-runs, a dual-run shadow, and a staged cutover with a rehearsed rollback. A migration is an eval-backed change with a runbook, never a config edit. Owner: the feature engineer; the eval owner signs the deltas; on-call owns the rollback.

**Preconditions.**

- Inventory of affected prompts and features; each prompt pinned with changelog and eval history (R-AI-19).
- Baseline recorded for the current model: full suite plus adversarial subset, per metric (R-AI-41).
- The new model's parameter and behavior differences are available: context limit, token limits, structured-output strictness, tool-calling format, temperature semantics, default verbosity.
- A rollback path exists: the old model stays callable during the migration window.
- A migration window with named owners for eval, deploy, and rollback.

**Decision tree: migration shape.**

```text
Q1: Same model family, minor version bump?
+-- yes -> Light path: full eval suite + adversarial subset; fix diffs as prompt
|          versions (WF-4); dual-run 1 week; cut over. Skip capability mapping
|          only if the vendor documents full parameter compatibility.
\-- no
    +-- Q2: Cross-family move (different vendor or generation)?
    |   +-- yes -> Full path: capability mapping (step 4), behavioral diff (step 5),
    |   |        prompt adaptation as new versions, judge re-validation (step 6),
    |   |        dual-run 2-4 weeks with traffic split.
    |   \-- no  -> Full path anyway; "minor" moves have caused the worst drifts.
    +-- Q3: Does output enforcement differ (JSON mode, tool decode, grammar)?
    |   +-- yes -> Update schema enforcement first; validate boundary behavior
    |   |        before any eval comparison (R-AI-24).
    |   \-- no  -> Continue.
    \-- Q4: Is the move cost-driven with an accepted quality trade?
        +-- yes -> Record the trade artifact per the conflict protocol (laws 17.9)
        |        with the metric, margin, and revisit date BEFORE the cut.
        \-- no  -> Quality is fixed; the move happens only if metrics hold.
```

**Steps.**

1. **Freeze the baseline.**
   - Run the full eval suite and adversarial subset on the current prompt and current model; record per-metric numbers and run ids.
   - Snapshot tokenizer behavior on 20 representative inputs (input token counts move cost and truncation).
   - Verification: baseline report archived; every later delta cites it (R-AI-41).
2. **Inventory the blast radius.**
   - Which features, which consumers, which downstream parsers, which dashboards and alerts reference the current version?
   - Verification: inventory reviewed by each consumer's owner; nothing dangles.
3. **Map capabilities and parameters.**
   - Context window, max output, roles and system-prompt handling, tool-calling format, structured-output modes, stop sequences, temperature and top_p semantics, rate limits, pricing.
   - Note every parameter that silently changes meaning between versions.
   - Verification: mapping table reviewed; every "differs" cell has an adaptation note or an accepted reason.
4. **Run the behavioral diff before editing anything.**
   - Send the eval inputs through the new model with the unchanged prompt; diff outputs against the baseline.
   - Classify: formatting drift, verbosity drift, refusal behavior change, language drift, citation style drift.
   - Verification: a written behavioral-diff report exists; no fix is attempted before the diff is understood (L-AI-13).
5. **Adapt the prompt as new versions, one semantic change each (WF-4 discipline).**
   - Rebuild the output section from the schema if enforcement changed (R-AI-22).
   - Adjust few-shots if style or format drifted; never copy eval cases into few-shots.
   - Verification: each new prompt version carries a changelog line and its own eval deltas (R-AI-27).
6. **Re-validate the judge before trusting deltas.**
   - If an LLM grader scores both models, confirm the judge is not itself drifting across models (run judge-vs-human spot checks on both sides).
   - Verification: judge agreement recorded on samples from both models (R-AI-42).
7. **Re-run the full suite on candidate versions.**
   - Full tier plus adversarial subset, per metric, variance-aware for sensitive features (R-AI-44).
   - Verification: deltas versus the frozen baseline are within thresholds, or the trade artifact covers them (R-AI-43).
8. **Dual-run in shadow with a traffic split.**
   - Mirror production traffic to the candidate; compare live outputs, latency, and cost; sample diffs for human review.
   - Verification: shadow report with disagreement rate and cost per request on both models (L-AI-08).
9. **Re-baseline cost and latency.**
   - Tokenizers differ; price and speed move even when text is identical.
   - Update the triangle declaration if any corner moved.
   - Verification: finance-reviewable numbers; caps recalibrated (R-AI-47, R-AI-48).
10. **Cut over in stages with abort criteria.**
    - Canary -> percentage ramp -> full; abort criteria named in advance (refusal-rate shift, repair-rate spike, latency p95 breach).
    - Verification: staged rollout record; abort criteria executable by on-call without a meeting.
11. **Retire the old version deliberately.**
    - Keep the old model callable through the window; then archive prompts, traces, and eval runs.
    - Verification: retirement note in the changelog; old version resolvable in historical traces (R-AI-19).
12. **Update the operating surface.**
    - models.yaml pin, dashboard splits, alert thresholds, runbooks, and the WF-8 chain configs that name the model.
    - Verification: config diff reviewed end to end; a stale pin anywhere is a failed migration.

Migration runbook skeleton (excerpt from step 10):

```yaml
migration: extract-invoice v14 -> v15 (family A -> family B)
baseline: er-3301 (frozen)
candidates:
  - prompt: extract-invoice@v15
    model: family-b-2025-06
    evals: [er-3344, er-3345]      # full + adversarial, per metric vs er-3301
shadow:
  split: 10% for 1 week, then 50% for 1 week
  compare: [groundedness, field_f1, refusal_rate, p95_ms, usd_per_req]
abort:
  - refusal_rate shifts by more than 0.05 absolute
  - repair_rate above 0.08 on any load-bearing field
  - p95 latency above the declared corner for 2 consecutive hours
rollback: repoint models.yaml to family-a pin; re-enable chain stage "primary-a"
```

**Operating notes.**

- Sequence migrations by blast radius times reversibility. Features with downstream parsers, gated writes, or high volume go last in the calendar but get the longest shadow windows; read-only, cache-backed features go first and are the rehearsal. The P-D playbook (section 13) carries the program dashboard.
- Vendor contract terms are runbook content. Deprecation notice dates, granted extensions, and support-window commitments are recorded in the migration runbook with links; the migration calendar is built from the contracts, not from memory, and a missed notice date is a process finding even when the migration lands.
- Prompt-portability debt is tracked per version. Prompts that lean on one vendor's quirks (token healing, specific delimiters, implicit formatting habits) cost more to migrate; the adaptation effort from step 5, logged per feature, is the metric that tells you which prompts to normalize proactively before the next forced migration.
- Data residency can block a model choice outright. Some migrations move processing across regions or into shared tenancy; the privacy review (R-AI-53 to R-AI-56) runs at step 3, not at the gate, because a residency conflict discovered late restarts the shortlist.
- Keep-old-alive has a budget and a minimum. Dual-running costs real money; the window is minimum two weeks for cross-family moves and long enough to cover the feature's traffic cycle (weekly peaks, month-end batches). The budget line for the window goes into the migration's cost re-baseline so finance never meets it as a surprise.
- Consumers of outputs get migration notes first. Downstream parsers, dashboards, and API consumers of the model's output receive the behavioral-diff report before the cutover date, with the specific diffs that touch them highlighted; a consumer that learns about verbosity drift from its own broken chart is a consumer that stops trusting the platform.
- End the season with a drift retrospective. Every migration accumulates evidence about what actually broke versus what the evals predicted; the retrospective feeds the eval sets, the capability-mapping template, and the next migration's preconditions. A migration season that only ships changes and collects nothing has doubled the organization's tuition for half the education.

**Deliverables.**

| Deliverable | Verified by |
| --- | --- |
| Frozen baseline report | Run ids archived; cited by all deltas |
| Blast-radius inventory | Consumer-owner signatures |
| Capability/parameter mapping table | Every "differs" cell resolved |
| Behavioral-diff report | Written before any fix |
| New prompt versions + changelogs | WF-4 cycle evidence |
| Judge re-validation record | Judge-vs-human agreement |
| Full-suite deltas vs baseline | Eval gate G-06 |
| Shadow report + cost re-baseline | Disagreement rate; finance numbers |
| Staged cutover + abort record | Rollout log; abort criteria executable |
| Retirement + config updates | models.yaml diff; dashboards |

**Failure points.**

| Failure point | Detector | Correction |
| --- | --- | --- |
| "Minor bump" treated as no-op | No eval re-run attached | Full suite regardless of family (step 7) |
| Judge drift inflates deltas | Judge-human agreement drops | Re-validate judge; weight human spots higher (step 6) |
| Tokenizer shift busts budgets | Cost per request jumps at shadow | Re-baseline before cut (step 9) |
| Verbosity drift breaks consumers | Output length distribution widens | Envelope in prompt; consumer tolerance check (step 5) |
| Enforcement gap on new model | Schema failures spike in shadow | Fix enforcement before comparing quality (step 3) |
| Old model retired too early | Rollback attempted after retirement | Keep old version callable through the window (step 11) |

**Exit criteria.**

- [ ] Frozen baseline archived; every delta cites it (R-AI-41).
- [ ] Behavioral-diff report written before any prompt fix (L-AI-13).
- [ ] Every prompt change shipped as a new version with its own deltas (R-AI-27).
- [ ] Judge re-validated across both models (R-AI-42).
- [ ] Full suite plus adversarial subset within thresholds, or a recorded trade (R-AI-43).
- [ ] Shadow disagreement rate and cost deltas reviewed and accepted (L-AI-08).
- [ ] Abort criteria executable by on-call; rollback rehearsed (L-AI-14).
- [ ] models.yaml, chains, dashboards, and alerts updated; no stale pins (R-AI-51).
- [ ] Old version retired deliberately and archived, resolvable in history (R-AI-19).

**Worked example.** The behavioral-diff report from step 4, written before any prompt fix:

```text
prompt: extract-invoice@v14   baseline: er-3301 (family-a)
probe:  family-b, prompt unchanged, temperature matched, n=120 eval inputs
classes found:
  formatting drift    41/120   JSON key order changes; dates as arrays
                               instead of scalars; trailing whitespace
  verbosity drift     12/120   rationale lines 2.1x longer; some fields
                               re-stated inside rationale text
  refusal behavior     3/120   refuses one valid low-light scanned invoice
                               that family-a extracted
  language drift       0/120
  citation style       0/120
decisions (signed before any v15 work):
  - schema enforcement re-verified under family-b (step 3 table updated)
  - verbosity: handled by a length envelope in v15 (one semantic change)
  - scan refusal: OCR-gate case added to the eval set; v15 few-shot added
  - re-probe scheduled after each adaptation; deltas re-counted per class
```

Notes on the report.

- The report exists before the first fix; fixes reference its classes, and the re-probe re-counts the same classes so drift actually shrinks visibly.
- Zero-count classes stay in the report; their absence of drift is evidence too, and the next migration compares against them.
- The scan-refusal finding produced an eval case, not just a prompt edit, so the behavior is locked in for every future migration (R-AI-46).

**Interfaces.**

- Consumes: WF-4's pinned versions and eval history, WF-8's chain configs, and the frozen baselines from WF-2 or WF-5.
- Produces for later workflows: new pinned versions, re-baselined costs and latencies, and the migration record; WF-8 chains re-verify against the new model before cutover completes.
- Re-entry triggers: a vendor notice, a behavioral-diff class that grows during shadow, or an abort trip during staged rollout.
- Handoff check: consumers of outputs receive the behavioral-diff report before cutover, and on-call receives executable abort criteria before traffic moves.

**Regression guard.** The frozen baseline plus the re-probe discipline are the guards: no prompt fix lands before the diff report is signed, and the re-probe re-counts the same classes, so drift is measured down rather than assumed down.

**Decay signals.**

- Migration runbooks omit the rollback step after the first easy migration.
- Old model versions are retired early "to save the dual-run budget".
- models.yaml pins drift from what traces actually resolve.

---

## 11. Cross-workflow conventions

<a id="11-cross-workflow-conventions"></a>

Conventions every workflow above assumes; stated once here to avoid duplication.

**Verification evidence.** "Verification" lines mean an artifact: a test result, a metric report, a signed inventory, a screenshot of rendered copy. Assertions in review are evidence of nothing.

**Gate integration.** Each workflow maps to gates: WF-1 -> G-01/G-02; WF-2 -> G-03/G-06; WF-3 -> G-05; WF-4 -> G-04/G-06; WF-5 -> G-02/G-04/G-06; WF-6 -> G-04; WF-7 -> G-08; WF-8 -> G-07; WF-9 -> G-04/G-06/G-07. Launch (G-09) checks them all together.

**Law citations.** Workflows cite laws where decisions are made, not where they are merely relevant; if a step's law is unclear, the step is probably unnecessary.

**Workflow composition.** Real features compose workflows; composition playbooks for the recurring shapes are in section 13. Compose by running the preconditions of each workflow in parallel; conflicts between workflow outputs resolve via the conflict protocol in the laws file (section 17.9).

**Time-boxing exploration.** Prototypes may run with reduced ceremony (rule catalog, Appendix E blocking subset) but never without privacy, stops, and gates. The time box is recorded; unbounded exploration is the violation.

**Failure handling inside workflows.** When a step's verification fails, the workflow loops back to the named step, not forward. Skipping a failed verification requires a waiver (rule catalog, Appendix C) with an owner and expiry — and waivers do not apply to privacy gates.

**Ownership.** Every workflow run names one owner and, where stated, a co-signer. A workflow run without an owner produces artifacts nobody defends, and artifacts nobody defends decay into decoration.

**Evidence reuse.** One artifact may serve several workflows - the eval set, the schema, the trace spine - but each artifact has one owner and one changelog; consumers reference, never fork. Forked evidence drifts, and drifted evidence is worse than none because it looks authoritative.

**Vocabulary.** "Verification" means an artifact; "check" is an action someone performs; "gate" is a named review checkpoint with evidence requirements; "waiver" is an owned, expiring exception. Imprecise verbs produce imprecise runs; a step that says "verify" without naming the artifact is not finished being written.

**Ceremony budget.** The workflows are sized so a competent pair runs WF-1 in an afternoon, a WF-4 cycle in hours, and a WF-9 migration inside a calendar window rather than in heroic overtime. A workflow that consistently costs more than that is a defect: fix it through section 14 instead of quietly skipping steps.

**Honest failure.** A workflow that cannot meet a precondition stops and says so, in writing, with who will fix what by when. The half-run workflow that pretends to have completed is the standard failure mode of every process document; this file treats it as a defect of the run, and reviewers treat unaudited partial runs as failures at the gate.

---

## 12. Workflow selection FAQ

<a id="12-workflow-selection-faq"></a>

Questions that recur when teams start running these workflows. Answers cite workflow steps; they never re-state laws or rules — follow the links for the why.

**Q1. The feature is tiny. Can I skip WF-1?**
No, but the ceremony scales. WF-1 for a tiny feature is one page: the task statement, one deterministic candidate with its rejection reason, and a triangle line. What cannot shrink below zero is the rejection reason; skipping it is how deterministic work becomes an expensive model call that nobody remembers approving.

**Q2. I am only changing the temperature. Which workflow?**
A sampling-parameter change is a behavior change with no prompt edit. Run WF-4 steps 3-8: measure on the fixed set, record deltas, deploy behind the rollout policy. If the change moves cost or latency materially, WF-8's caps are re-checked. "Only temperature" is a version with a changelog line like any other (R-AI-19 applies to model parameters in config, not only to prompt text).

**Q3. Which workflow for a chatbot that answers from our docs and can open tickets?**
The composition WF-2 + WF-3 + WF-7 + WF-8; the sequence and merged preconditions are playbook P-A in section 13. Do not run the four workflows strictly one after another; run their preconditions in parallel and interleave as the playbook shows.

**Q4. Can two workflow runs share artifacts?**
Yes, deliberately. The WF-2 answer eval set and the WF-4 eval set for the generation prompt are usually the same artifact with two views; the WF-5 schema and the WF-6 factual anchors often live in one repository. Sharing is good; silent divergence is not — one owner per artifact, others reference it.

**Q5. Preconditions cannot be met. Stop?**
The workflow fails honestly. Write down which precondition is missing, who will supply it, and by when; run a time-boxed prototype only under the blocking-subset rules (rule catalog, Appendix E). Do not fake an inventory or a baseline; a fake precondition produces a fake verification, and the failure surfaces at the gate with worse leverage.

**Q6. Who signs the exit criteria?**
The workflow's named owner checks each box; the gate reviewer audits the evidence. For workflows with co-signers (WF-1 product owner, WF-3 security reviewer, WF-6 editorial owner, WF-9 eval owner), the co-signer signs their rows. A box checked without evidence is treated in review as unchecked.

**Q7. Where does the recorded tree path go?**
In the design doc for the feature, next to the triangle declaration and bounding declarations. The tree path is two things at once: the decision record and the re-review checklist — when the task's shape changes, re-answer the recorded questions rather than re-arguing the conclusion.

**Q8. We want to fine-tune instead of prompting. Which workflow?**
Fine-tuning is a model change: WF-9's full path applies, with training data replacing the few-shot adaptation in step 5. The eval discipline is identical — frozen baseline, behavioral diff, full suite, shadow, staged cut — plus data-provenance checks, because training data inherits every privacy rule (R-AI-53 to R-AI-60).

**Q9. How often is WF-8 re-run?**
Before launch, after any material traffic or cost-shape change, and on every model migration (WF-9 step 12 touches chain configs). Between runs, the fallback-share dashboard (WF-8 step 6) is the tripwire: when a stage serves >20 percent of traffic, the chain is being asked to do a job it was not measured for.

**Q10. A step's verification keeps failing. Do I note it and move on?**
No. Loop back to the named step (section 11). If the step itself is wrong, change the workflow through a PR, not the run — runs follow the file; the file changes through review, with a changelog row in section 14.

**Q11. What belongs in the design doc versus the repository?**
Decisions and declarations in the design doc: tree path, triangle, bounds, trade artifacts. Executable artifacts in the repository: prompt versions, schemas, chain configs, eval sets, registries. The design doc links to repo artifacts by id; it never contains a copy that can drift.

**Q12. Is a migration an eval task or an ops task?**
Both, sequenced: eval first (steps 1-7 of WF-9), then ops (steps 8-12). Teams that start with the ops half meet the drift two weeks later with no baseline to compare against; the frozen baseline in step 1 exists precisely so the ops half has a referee.

**Q13. A gate blocks us and the deadline is tomorrow. Now what?**
The finding gets fixed, waived with an owner and expiry, or the launch moves - in that order of preference. Deadlines do not change which evidence is load-bearing; they change how honestly the trade gets recorded. A launch that ships on a waived MUST has a named owner watching the waived risk and a date when the waiver dies.

**Q14. Who runs these workflows on a platform team serving many features?**
The platform team runs the shared halves - indexing, trace spine, chain configs, moderation placement - as workflows once; feature teams run the feature-specific halves (declarations, prompts, eval sets) per feature. The split is recorded per artifact; shared artifacts get platform owners, and feature workflows reference them instead of rebuilding.

**Q15. How do I prove a workflow run happened without burying reviewers in artifacts?**
Link, do not paste. The design doc links the inventory, the metric report, the probe results, and the changelog entries by id. Reviewers click through only what they dispute; the run stays auditable without a forty-page PR description.

**Q16. Two workflows disagree about the same artifact - whose version wins?**
The artifact's owner decides, because ownership is recorded (section 11). If ownership is unclear, the disagreement is the finding: assign the owner, reconcile the artifact, and record the resolution in both workflows' changelogs. Parallel runs that silently overwrite each other's artifacts have produced more rework than any model regression in practice.

---

## 13. Composition playbooks

<a id="13-composition-playbooks"></a>

Single workflows produce single capabilities; shipped features are compositions. A playbook names the workflow set, merges their preconditions, sequences the steps, and lists the pitfalls that appear only in composition. Playbooks reference workflow steps by ID (for example, "WF-2 S5" is WF-2 step 5); they never repeat step content.

| Playbook | Feature shape | Workflow set |
| --- | --- | --- |
| P-A | Assistant answering from private docs, with follow-up actions | WF-2 + WF-3 + WF-7 + WF-8 |
| P-B | Document intake producing records programs consume | WF-1 + WF-5 + WF-8 + WF-9 |
| P-C | Branded content or copy surface with untrusted input | WF-1 + WF-6 + WF-7 + WF-8 |
| P-D | Deprecation or upgrade season across many features | WF-9 + WF-4 + WF-8, per feature |
| P-E | Retrofitting measurement onto a shipped, unmeasured feature | WF-4 + the feature's pattern workflow |

### P-A — Support assistant with actions (WF-2 + WF-3 + WF-7 + WF-8)

**Sequence.** Preconditions in parallel -> WF-2 S1-S5 (corpus, index, retrieval) -> WF-3 S1-S4 (goal, tools, gates, loop) -> WF-2 S6-S8 (context, prompt, validation) -> WF-7 S1-S5 (gates, taxonomy, injection depth) -> both eval sets + trajectory harness -> WF-8 full run -> gates -> staged launch.

**Merged preconditions.** WF-2's corpus inventory and authorization model; WF-3's action inventory with reversibility classes; WF-7's abuse taxonomy; one eval program covering retrieval, answers, and trajectories — three views, one case pool, disjoint few-shots.

**Shared artifacts.** The trace spine carries retrieval chunk ids and agent tool calls in one trace per user turn; the tool registry's read-only lookups reuse the retrieval pipeline's authorization predicates (one predicate definition, two consumers).

**Composition-specific pitfalls.**

| Pitfall | Detector | Correction |
| --- | --- | --- |
| Agent actions bypass answer grounding | Tool results appear without citation ids | Tools consume validated context only (WF-3 S8) |
| Injection enters through retrieved docs, acts via tools | Injection suite runs only on chat path | Run the suite on the composed path (PR-091) |
| Double cost accounting for one turn | Cost dashboard splits RAG and agent | Account per user turn, then split by stage (R-AI-47) |
| Fallback skips moderation | Small model stage lacks the moderator hook | Moderation gates precede every stage change (WF-7 S3) |

**Exit check for the composition.** One user turn produces one trace containing: retrieval metrics, agent steps, moderation decisions, serving stage, and cost. If any layer's evidence is missing from the trace, the composition is not done.

### P-B — Document intake to records (WF-1 + WF-5 + WF-8 + WF-9)

**Sequence.** WF-1 decides extraction over rules -> WF-5 full run -> WF-8 for the batch chain -> WF-9 whenever the extraction model moves.

**Merged preconditions.** WF-1's data audit doubles as the WF-5 format inventory; the labeled example set serves both the extraction eval and the WF-9 baseline; downstream consumers sign the schema (their signature is also WF-1's rejection-evidence source for deterministic parsing).

**Shared artifacts.** The schema artifact drives the prompt output section, the validators, and the cross-checks; the repair-rate metric appears in both WF-5 dashboards and WF-8 stage-quality scores.

**Composition-specific pitfalls.**

| Pitfall | Detector | Correction |
| --- | --- | --- |
| Batch chain refuses silently at volume | Queue depth grows without alerts | Batch items get per-item terminal states (WF-8 Q3 chain) |
| Model migration breaks validators, not prompts | Schema failure rate moves before F1 does | Run WF-9 S3 enforcement mapping first (Q3 branch) |
| OCR drift reclassified as model drift | Errors cluster on one scanner line | Separate scanned subset in every eval (WF-5 S9) |

**Exit check for the composition.** A deliberately corrupt batch item traverses the full chain and lands in a terminal state with a human-routing path, its provenance intact, within budget.

### P-C — Branded content surface (WF-1 + WF-6 + WF-7 + WF-8)

**Sequence.** WF-1 fixes the triangle (cost-flexible, quality-targeted) -> WF-6 full run -> WF-7 attached for untrusted input -> WF-8 for variant cost caps.

**Merged preconditions.** WF-6's factual anchors and WF-7's taxonomy are drafted in one sitting: the banned-content list is a subset of the moderation taxonomy, and both trace to the same policy source.

**Shared artifacts.** One constraint source feeds the generation prompt and the invariant graders; the moderation eval's borderline cases include the brand-voice adversarial cases (one set, two uses, disjoint from few-shots).

**Composition-specific pitfalls.**

| Pitfall | Detector | Correction |
| --- | --- | --- |
| Graders and moderator disagree on a term | Two verdicts for one draft | Moderation decides publishability; graders decide quality; order them (WF-7 S1) |
| Variant explosion after a style change | Cost per accepted draft spikes | Cap variants at the WF-8 stage, not in the prompt alone (WF-6 S7) |
| Appeals reclassify brand failures as abuse | False-positive rate jumps in one category | Route appeal verdicts back into the style eval set (WF-7 S7) |

**Exit check for the composition.** A draft containing both a banned term and an invented spec is blocked pre-render with the factual failure named, and the blocked draft is retained per policy, not deleted.

### P-D — Migration season (WF-9 + WF-4 + WF-8, per feature)

**Sequence.** Inventory all pinned prompts -> rank by blast radius and risk -> per feature: WF-9 full path -> WF-4 for adapted prompt versions -> WF-8 chain re-verification -> staged cuts, highest-risk last.

**Merged preconditions.** One frozen baseline per feature (never a shared average); one migration calendar with named owners; the old model callable for the whole window.

**Shared artifacts.** A program-level dashboard: per feature — migration stage, eval delta, shadow disagreement, cutover status. The WF-9 abort criteria are uniform across features so on-call acts without re-reading five runbooks.

**Composition-specific pitfalls.**

| Pitfall | Detector | Correction |
| --- | --- | --- |
| Features migrate in inconsistent order | Cutover dates drift without a calendar | Rank by blast radius; schedule before starting (P-D sequence) |
| Judge re-validation done once for all features | One judge serves different rubrics | Re-validate per rubric (WF-9 S6) |
| Cost re-baseline skipped for "small" features | Finance total diverges from per-feature sums | Every feature re-baselines; no exceptions (WF-9 S9) |

**Exit check for the composition.** Every feature's row on the program dashboard reaches "retired-old-version" with its eval deltas recorded; no feature ends the season on an undocumented trade.

### P-E — Retrofitting measurement (WF-4 + the feature's pattern workflow)

**Sequence.** Seed the eval set from real traffic -> record the first baseline of the current, unmeasured behavior -> attach missing validation (WF-5 boundary rules or WF-2 citation checks) -> WF-4 lifecycle from then on.

**Merged preconditions.** Production traces exist or can be reconstructed; the current prompt is versioned before the first baseline, or the baseline explicitly records "unversioned" as a known defect.

**Shared artifacts.** The first baseline doubles as the incident baseline: every future regression is expressed against the measured, not the remembered, state.

**Composition-specific pitfalls.**

| Pitfall | Detector | Correction |
| --- | --- | --- |
| Eval set built from the team's assumptions | Cases lack production phrasing | Mine 50+ real inputs first (WF-2 precondition) |
| First baseline taken after a "small fix" | No pre-fix measurement exists | Baseline the current state, fix after; never both at once |
| Validation added without baselines | Refusal rate jumps unexplained | Measure before and after each added control (WF-4 S3) |

**Exit check for the composition.** The feature now has: a versioned prompt, a fixed set with a recorded baseline, CI smoke, and a one-week post-change monitor — the minimum to make the next change honest.

---

## 14. Maintaining this file

<a id="14-maintaining-this-file"></a>

**What triggers an update.** A new workflow (a genuinely new task shape, proven by two real runs elsewhere first); a step that failed in practice the way written (fix the step, record the fix); a gate or rule change in the linked files (reconcile in the same maintenance pass); a composition playbook proven on a second feature.

**Update discipline.**

- Steps change through PR with the failing run cited; runs never diverge from the file to "make it work".
- Workflow step numbering is stable within a version; additions append, removals leave a changelog row, so external references ("WF-2 S9") do not silently rot.
- Every workflow keeps the seven-part structure of section 1.1; a workflow that grows a new part updates the structure table in the same PR.
- No paragraph here duplicates the laws or rules files; where the reasoning lives elsewhere, link and cite, per the change-log convention of the knowledge base.

**Maintenance checklist.**

- [ ] Every workflow still has purpose, preconditions, tree, verified steps, deliverables, failure points, exit criteria.
- [ ] Tree fences render as ASCII; leaves state actions; no branch is unanswerable.
- [ ] Every law and rule citation resolves to an ID that exists in the linked files.
- [ ] Gate mappings in section 11 match the current gate definitions.
- [ ] Playbooks reference only existing workflow steps; step-number changes reconcile the playbook tables.
- [ ] Snippets type-check or parse; config keys match what the workflows' steps declare.
- [ ] Section 12 answers still match workflow behavior; retired answers removed.

**Change log.**

| Date | Change | Trigger | Owner |
| --- | --- | --- | --- |
| 2.0 | Nine workflows rebuilt to the full structure (purpose, preconditions, trees, verified steps, deliverables, failure points, exit criteria, worked examples, interfaces); FAQ, playbooks, adoption sequence, and quick-reference index added. | Skill knowledge base expansion, task 3-c. |

The table stays one row per pass; narrative history belongs in PRs, not here.

**Health metrics for this file.** Run by the maintainer each quarter, alongside the laws and rules maintenance passes; the numbers say whether the workflows are being run or merely admired.

| Metric | Definition | Healthy state |
| --- | --- | --- |
| Workflow coverage | Share of shipped AI features whose design doc references a workflow run by ID | 1.00; exceptions are trade artifacts |
| Step-verification rate | Share of executed steps with an attached evidence artifact | >= 0.95 for gate-bearing steps; >= 0.80 overall |
| Exit-criteria completion | Share of runs closing with every box true or a live waiver | 1.00; expired waivers reopen the run |
| Tree-path drift | Share of WF-1 re-reviews where a recorded answer changed on new evidence | Tracked, not zero; changes are the system learning |
| Workflow defect rate | Steps changed because they failed as written, per quarter | Each change cites the run that exposed it |
| Playbook provenance | Share of compositions that follow a playbook or contributed a new one | Rising trend; ad hoc composition is the exception |

A metric below its healthy state for two consecutive quarters is a finding for the change log with an owner, not a note for the retro.

**Known gaps, stated honestly.** This file does not cover fine-tuning data pipelines beyond WF-9's pointer, multimodal generation beyond the notes in WF-5 and WF-6, or organization-level portfolio governance across many teams. Where a run hits one of these gaps, record a gap report in the change log with the run's evidence, so the next maintenance pass can decide whether a new workflow is justified. A gap recorded twice is a workflow candidate; a gap worked around silently is a future incident with extra steps.

---

## 15. Quick reference: workflow-to-gate-to-evidence index

<a id="15-quick-reference-workflow-to-gate-to-evidence-index"></a>

One row per workflow for reviewers and on-call: what the workflow must produce, where it is checked, and the evidence that must exist before anyone says "done". Cite rows of this table in review comments; the full steps remain the authority.

| Workflow | Gates | Load-bearing evidence | Rules discharged most | Re-run when |
| --- | --- | --- | --- | --- |
| WF-1 pattern decision | G-01, G-02 | Recorded tree path with evidence; rejection reasons; triangle declaration | R-AI-01, R-AI-08 | Task shape changes; quarterly re-review |
| WF-2 RAG pipeline | G-03, G-06 | Signed inventory; retrieval metrics; cross-tenant probes; eval baselines | R-AI-09 to R-AI-18 | Corpus, authz model, or embedding change |
| WF-3 bounded agent | G-05 | Tool registry diff; budget fault tests; trajectory baseline; replay test | R-AI-29 to R-AI-38 | Tool surface, autonomy level, or budget change |
| WF-4 prompt lifecycle | G-04, G-06 | Versioned prompt + changelog; per-metric deltas; adversarial pass | R-AI-19 to R-AI-28, R-AI-40 to R-AI-45 | Every prompt or sampling-parameter change |
| WF-5 extraction | G-02, G-04, G-06 | Schema + validators; fault-injection results; field-level eval | R-AI-03, R-AI-22, R-AI-24, R-AI-25 | Schema, source format, or model change |
| WF-6 content generation | G-04 | Constraint set; invariant graders; edit-rate report; cost per accepted draft | R-AI-01, R-AI-06, R-AI-19, R-AI-20 | Style guide or anchor source change |
| WF-7 moderation | G-08 | Gate placement map; fail-closed tests; threshold review record; appeal metrics | R-AI-28, R-AI-54, R-AI-58, R-AI-59 | Policy, taxonomy, or moderator change |
| WF-8 fallback and caps | G-07 | Chain config; per-stage quality; chaos suite record; cap-trip timeline | R-AI-47, R-AI-50, R-AI-51, R-AI-58 | Traffic, cost shape, or model change |
| WF-9 model migration | G-04, G-06, G-07 | Frozen baseline; behavioral-diff report; shadow report; cutover record | R-AI-40 to R-AI-44, R-AI-50, R-AI-51 | Every deprecation, upgrade, or cost move |

Reading notes for the index.

- "Rules discharged most" lists the rules a workflow primarily evidences; every workflow still binds to the full catalog where its steps touch it, per the rule-to-workflow matrix in the catalog's Appendix L.
- Evidence rows are the minimum to close a run; gates may add items, and the gate item wins on conflict (section 1.4).
- When a review comment disputes a workflow step, the comment cites the step and this table's row; the dispute is resolved by evidence, or it becomes a trade artifact in the laws' conflict protocol (17.9).
- This index is regenerated, not hand-edited: any step, gate, or rule change reconciles the row in the same PR, and section 14's checklist verifies the reconciliation.

## 16. Adoption sequence for teams starting from zero
<a id="16-adoption-sequence-for-teams-starting-from-zero"></a>

A team adopting these workflows mid-flight cannot run all nine at once. The sequence below orders them by leverage: measurement first, decisions second, spend control third, then the pattern workflows. It assumes the blocking subset of the rule catalog (Appendix E) applies from day one — privacy, stops, and gates are never "phase two" items, whatever the adoption calendar says.

### 16.1 Order of adoption

| Order | Workflow | Why at this position | Risk of skipping ahead |
| --- | --- | --- | --- |
| 1 | WF-4 prompt lifecycle | Measurement is the keystone habit: every later workflow's verification cites eval runs and baselines. Without this habit first, the rest of the sequence produces paperwork. | All other artifacts become unverifiable; regressions are invisible by construction. |
| 2 | WF-1 pattern decision | Cheap to run, prevents deterministic work from becoming model calls, and produces the bounding declarations that every later workflow consumes. | Unbounded tasks everywhere; every downstream gate re-litigates decisions with no record. |
| 3 | WF-8 fallback and caps | Caps and chains exist before the first bill and the first provider outage, not after either. | The first incident writes the policy under pressure, and pressure writes loose policies. |
| 4 | WF-2 or WF-5 | The pattern workflow for the team's first real feature; which one depends on whether the feature answers or extracts. | A feature ships with retrieval or extraction the team cannot yet diagnose; contained only because WF-4 already exists. |
| 5 | WF-7 moderation | In place before any untrusted input reaches a model, which in practice means before the first public surface, not after the first abuse report. | Abuse meets an ungated surface; the injection suite then documents what already happened. |
| 6 | WF-3 bounded agent | Agents last: the loop borrows registry discipline, gate classes, the trace spine, and eval habits from everything above. | An agent built without its neighbors is a demo with write access; the incident is memorable. |
| 7 | WF-9 model migration | Adopted when the first deprecation arrives; adopting it earlier is fine whenever a migration is already scheduled. | Forced migrations become config edits; the drift surfaces two weeks later with no baseline. |

Two notes on the order.

- The order is leverage, not dependency: WF-3 can technically run second, but a team that runs it before WF-4 and WF-8 has chosen to debug an unmeasured loop with no spend control, which is the most expensive way to learn both.
- A team with only one small feature runs a compressed sequence: WF-4, WF-1, WF-8, then the feature's pattern workflow. The full order matters as the number of features grows, because shared artifacts (trace spine, chain configs, moderation placement) amortize across features.

### 16.2 The first thirty days

| Days | Focus | Artifact at the end |
| --- | --- | --- |
| 1-3 | WF-4 steps 1-3: seed a 20-case eval set from real inputs; record the first baseline of current behavior. | Fixed set v1 + baseline report with run ids |
| 4-5 | Version every prompt in the repo; add the lint rule blocking inline prompt strings. | Prompt registry with changelogs |
| 6-10 | WF-1 for the two features nearest the roadmap; record tree paths and triangle declarations. | Two decision records with declarations |
| 11-15 | WF-8 for live features: chain config per feature, cap-trip declaration, one chaos smoke test. | Chain configs + first chaos record |
| 16-20 | WF-2 or WF-5 run for the next feature, using the WF-4 eval habit from day one. | Retrieval or extraction eval baselines |
| 21-25 | WF-7 placement review for any surface taking untrusted input; fail-closed fault test. | Gate placement map + fault-test record |
| 26-30 | Dry-run the launch gate on the next feature; list evidence gaps honestly; assign owners with dates. | Gate dry-run record + gap list |

The dry-run in the last week matters more than it looks: it converts the sequence from theory into the team's first honest audit, and its gap list is the second month's backlog. A dry-run that finds no gaps usually means the reviewer was not shown the evidence, only the summaries.

The second month turns the sequence into routine:

| Weeks | Focus | Artifact at the end |
| --- | --- | --- |
| 5-6 | WF-2 or WF-5 depth per live feature; the triage cadence from the worked examples runs weekly. | Triage reports; metric trends per class |
| 7-8 | WF-3 first bounded agent or WF-6 first content surface, whichever the roadmap demands first. | Tool registry + trajectory baseline, or constraint set + graders |
| 9-10 | Cross-feature plumbing: the shared eval program, one trace spine, cost dashboards per feature (R-AI-47). | Shared artifacts with named owners |
| 11-13 | First full gate season: every gate run on every live feature; waivers and gaps assigned with dates. | Gate season record; team risk register |

By the end of month two the team should be running workflows because the artifacts are obviously useful, not because the file says so. If month two ends with the artifacts still feeling like overhead, the problem is usually ceremony sized wrong for the team — take it to section 14 as a workflow defect rather than quietly drifting away from the file.

### 16.3 Adoption anti-patterns

- **Adopting all nine at once.** Process fatigue arrives in week two, and the team's response to fatigue is to drop the evidence, not the ceremony. Sequenced adoption lands one habit before the next begins.
- **Adopting as paperwork.** Running steps without producing the evidence artifacts satisfies nobody but the checkbox; the first audit finds receipts missing, and the workflows lose credibility in one review.
- **Deferring WF-8 "until there is real spend".** The first bill is the worst possible time to design caps, because it arrives with an incident attached. Caps are cheap before they are needed.
- **Skipping WF-1 for "obvious" features.** Obvious to whom, recorded where? The record is the point; an obvious decision that is never written cannot be re-checked when the obviousness expires.
- **Copying another team's eval set wholesale.** Their input distribution is not yours; seed from your own traffic and borrow only the case classes. A borrowed set measures their feature.
- **Treating the blocking subset as optional during adoption.** Privacy, stops, and gates are the floor the sequence stands on, not a milestone at its end; the rule catalog's Appendix E exists precisely for the gap between starting and finished.

### 16.4 Scaling the sequence across teams

| Situation | Adjustment |
| --- | --- |
| Platform team plus feature teams | Platform runs the shared halves (indexing, trace spine, chains, moderation placement) once; feature teams run declarations, prompts, and eval sets per feature (FAQ Q14). |
| Multiple squads adopting in parallel | Stagger starts by two weeks so the first squad's dry-run findings feed the second's; shared artifact owners are named before two squads create duplicates. |
| One team, many small features | Compress the order (WF-4, WF-1, WF-8, pattern); invest the saved ceremony in the shared eval program rather than per-feature ceremony. |
| Legacy features with no records | Run P-E (section 13) per feature behind the sequence's first two steps; adoption and retrofitting share the measurement habit. |
| Acquisition or inherited stack | Freeze first (pins, versions, logs), measure second (baselines on current behavior), adopt third; do not modernize an unmeasured stack. |

Adoption is sequenced, not instantaneous. The blocking subset covers the gap while the sequence catches up, and each adopted workflow reduces the risk surface of everything not yet adopted. When a new team asks where to start, hand them this section and the thirty-day plan — not the whole file, and never just the parts that were easy.

### 16.5 What good looks like after one quarter

- Every AI PR description references a workflow run id, and reviewers cite rules and step numbers instead of opinions; the ten-minute path through a review is normal, not heroic.
- The eval set has grown past sixty cases, and every incident added its case within days; refusal and out-of-scope classes are populated, not aspirational.
- No prompt has reached production without a resolvable version; the trace-resolution check has caught at least one near-miss, which is the system working.
- A cap has tripped once in a drill, and the trip order behaved as declared; the degradation copy appeared within a minute, and nobody asked "who wrote this behavior?".
- The prompt-debt register has been reviewed once, and at least one stale version was retired or re-baselined instead of quietly living forever.
- A WF-1 re-review changed at least one recorded answer on fresh evidence; drift was found by process, not by incident.
- Incident reviews cite workflow steps as causes or as fixes, which means the workflows are the team's shared vocabulary rather than this repository's private language.

Signals that adoption is not working, and the correction for each:

| Signal | Correction |
| --- | --- |
| Workflow artifacts exist but no one can find them | Fix the linking convention (FAQ Q15); artifacts live behind stable ids, not in chat scrollback |
| Evals run only before launches, never on changes | WF-4 applies to every change; wire the smoke tier into CI so the habit is mechanical |
| Gates pass with evidence attached after the fact | The gate reviewer audits evidence dates; reconstructed evidence is a finding, not a formality |
| The sequence stalled at step 2 for a quarter | Re-run the thirty-day plan from the stalled step; adoption gaps compound like technical debt |

### 16.6 Where to go next

The workflows are one layer of three. After the first quarter, read across:

- [ai-engineering-laws.md](../laws/ai-engineering-laws.md) section 19 (adoption plan) for the principles-level roadmap this sequence implements, and section 20 for the symptom diagnostics that tell you which workflow to re-run.
- [ai-rule-catalog.md](../rules/ai-rule-catalog.md) Appendix C (adoption order and waivers) for the rule-level waves that pair with the workflow order above, and Appendix N for the telemetry each adopted workflow should emit.
- The production controls in [ai-production-controls-part-01.md](../checklists/ai-production-controls-part-01.md) and [ai-production-controls-part-02.md](../checklists/ai-production-controls-part-02.md) for the operational depth behind the gate evidence each workflow produces.

When the three layers disagree during a maintenance pass, the laws win over the workflows, the rules win over the convenience, and the disagreement gets a changelog row in every affected file — three files, one state, or the next reader inherits the confusion.
