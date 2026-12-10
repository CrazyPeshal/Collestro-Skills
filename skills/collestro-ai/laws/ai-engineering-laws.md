# AI Engineering Laws

Fifteen laws that describe how AI features actually behave in production. Each law states a rule that holds across products, stacks, and model vendors, explains why it holds, and shows how to apply it. The laws complement the numbered rules in [ai-rule-catalog.md](../rules/ai-rule-catalog.md) and the controls in [ai-production-controls-part-01.md](../checklists/ai-production-controls-part-01.md): laws explain the physics, rules and controls enforce it.

## Table of contents

- [1. How to read this file](#1-how-to-read-this-file)
  - [1.1 Law anatomy](#11-law-anatomy)
  - [1.2 Numbering and cross references](#12-numbering-and-cross-references)
  - [1.3 What a law is not](#13-what-a-law-is-not)
- [2. L-AI-01 — The Bounded-Task Law](#l-ai-01--the-bounded-task-law)
- [3. L-AI-02 — The Garbage-In Law](#l-ai-02--the-garbage-in-law)
- [4. L-AI-03 — The Grounding Law](#l-ai-03--the-grounding-law)
- [5. L-AI-04 — The Eval-First Law](#l-ai-04--the-eval-first-law)
- [6. L-AI-05 — The Non-Determinism Law](#l-ai-05--the-non-determinism-law)
- [7. L-AI-06 — The Prompt-Fragility Law](#l-ai-06--the-prompt-fragility-law)
- [8. L-AI-07 — Context-Window Economics](#l-ai-07--context-window-economics)
- [9. L-AI-08 — The Cost-Latency-Quality Triangle](#l-ai-08--the-cost-latency-quality-triangle)
- [10. L-AI-09 — The Human-Oversight Law](#l-ai-09--the-human-oversight-law)
- [11. L-AI-10 — The Leak Law](#l-ai-10--the-leak-law)
- [12. L-AI-11 — The Schema Law](#l-ai-11--the-schema-law)
- [13. L-AI-12 — The Demo-Production Gap Law](#l-ai-12--the-demo-production-gap-law)
- [14. L-AI-13 — The Model-Version Drift Law](#l-ai-13--the-model-version-drift-law)
- [15. L-AI-14 — The Fallback Law](#l-ai-14--the-fallback-law)
- [16. L-AI-15 — The Observability Law](#l-ai-15--the-observability-law)
- [17. Conflicts between laws](#17-conflicts-between-laws)
  - [17.1 Grounding vs context-window economics](#171-grounding-vs-context-window-economics)
  - [17.2 Eval-first vs delivery speed](#172-eval-first-vs-delivery-speed)
  - [17.3 Bounded task vs product flexibility](#173-bounded-task-vs-product-flexibility)
  - [17.4 Human oversight vs latency](#174-human-oversight-vs-latency)
  - [17.5 Schema law vs expressiveness](#175-schema-law-vs-expressiveness)
  - [17.6 Fallback law vs simplicity](#176-fallback-law-vs-simplicity)
  - [17.7 Non-determinism vs reproducibility](#177-non-determinism-vs-reproducibility)
  - [17.8 Cost triangle vs observability](#178-cost-triangle-vs-observability)
  - [17.9 The conflict resolution protocol](#179-the-conflict-resolution-protocol)
  - [17.10 Further recurring tensions](#1710-further-recurring-tensions)
- [18. Quick reference](#18-quick-reference)
  - [18.1 One-page law table](#181-one-page-law-table)
  - [18.2 Violation field guide](#182-violation-field-guide)
  - [18.3 Law-to-gate and law-to-control mapping](#183-law-to-gate-and-law-to-control-mapping)
- [19. Adoption plan](#19-adoption-plan)
- [20. Operational symptom diagnostics](#20-operational-symptom-diagnostics)
- [21. Glossary](#21-glossary)
- [22. Review recipes: laws in combination](#22-review-recipes-laws-in-combination)
- [23. Change log and maintenance](#23-change-log-and-maintenance)
- [24. Cross references and closing](#24-cross-references-and-closing)
- [25. More review recipes](#25-more-review-recipes)
- [26. Reading paths by role](#26-reading-paths-by-role)
- [Appendix A. Law-to-rule index](#appendix-a-law-to-rule-index)
- [Appendix B. Common questions about the laws](#appendix-b-common-questions-about-the-laws)
- [Appendix C. One-line law statements for checklists](#appendix-c-one-line-law-statements)
- [Appendix D. Violation catchers](#appendix-d-violation-catchers)
- [Appendix E. Implementation checklist for this file](#appendix-e-implementation-checklist-for-this-file)
- [Appendix F. PR-review quick scan](#appendix-f-pr-review-quick-scan)
- [Appendix G. Law-to-workflow index](#appendix-g-law-to-workflow-index)
- [Appendix H. Ninety-minute onboarding workshop for the laws](#appendix-h-onboarding-workshop-for-the-laws)

## 1. How to read this file

A law is not a preference and not a style choice. Each law in this file satisfies three tests:

1. **It is derived from repeated observation.** The failure it describes has been seen many times, in different teams, stacks, and vendors, not once.
2. **It survives model changes.** The law holds whether the underlying model is large, small, hosted, or self-deployed. Vendor-specific quirks are documented elsewhere and excluded here.
3. **It implies an action.** Every law maps to concrete engineering work: a config, a gate, a review step, or a metric. If a statement cannot be acted on, it belongs in an FAQ, not here.

### 1.1 Law anatomy

Every law uses the same eight-part structure so readers can skim or deep-read:

| Part | Purpose |
| --- | --- |
| Statement | The law in one or two sentences, testable and falsifiable. |
| Origin and observation | Where the law was observed and what the recurring failure looked like. |
| Why it works | The mechanism that makes the law true, not just a habit. |
| How to apply | Concrete steps that put the law into practice. |
| Good example | A realistic snippet or configuration that follows the law. |
| Anti-example | A realistic snippet that violates it, with the failure annotated. |
| Edge cases | Situations where the law seems to break and what to do there. |
| Common mistakes | Frequent misreadings of the law and their corrections. |

### 1.2 Numbering and cross references

Laws carry stable IDs (`L-AI-01` through `L-AI-15`). Other files reference the ID, never the section number, because section numbers shift as the file grows. Related material:

- Rules with MUST/SHOULD language: [ai-rule-catalog.md](../rules/ai-rule-catalog.md), IDs `R-AI-01` to `R-AI-60`.
- Step-by-step procedures: [ai-feature-workflows.md](../workflows/ai-feature-workflows.md).
- Annotated bad/good code: [prompt-and-rag-examples.md](../examples/prompt-and-rag-examples.md).
- Gate checklists that operationalize the laws: [ai-gate-checklists.md](../checklists/ai-gate-checklists.md).
- Production controls with control IDs `PR-091` to `PR-102`: [ai-production-controls-part-01.md](../checklists/ai-production-controls-part-01.md) and [part 2](../checklists/ai-production-controls-part-02.md).
- Skill cards `SK-57` to `SK-62`: [ai-engineering-skills.md](../rules/ai-engineering-skills.md).

### 1.3 What a law is not

- A law is not a guarantee that following it produces a good product. Laws prevent predictable failures; they do not create product-market fit.
- A law is not a substitute for measurement. Laws tell you what to measure; evals tell you the numbers.
- A law is not license to skip local context. When a vendor documents a stronger guarantee, the stronger guarantee wins; when the vendor documents nothing, assume the law holds.

---

## 2. L-AI-01 — The Bounded-Task Law

<a id="l-ai-01"></a>

**Statement.** An AI task must have explicitly declared inputs, outputs, allowed tools, and stop conditions. Whatever is not declared is unbounded, and unbounded AI behavior eventually produces unbounded failures.

**Origin and observation.** This law comes from reviewing production incidents across assistant, extraction, and agent features. The recurring pattern: a feature starts as "answer questions about our docs" with no declared scope, then a user asks something the pipeline cannot answer, the model improvises, the improvisation reaches a customer, and the team discovers the task boundary only through the complaint. The same pattern appears in agents that had no stop condition and burned budget in retry loops. In nearly every postmortem, someone could name the missing declaration in hindsight: a schema, an allowlist, a refusal rule, a step limit.

**Why it works.** Language models interpolate across everything they have seen. They do not refuse outside a boundary unless the boundary is stated and enforced. Declaring inputs, outputs, tools, and stop conditions converts an open-ended generative surface into a constrained function with a signature. A constrained function can be tested, evaluated, monitored, and corrected. An unconstrained one can only be watched. The boundary also gives downstream systems a contract: the caller knows what fields exist, which tools may fire, and when the loop ends.

**How to apply.**

1. Write the task as a function signature before writing any prompt: argument names, types, and the return shape. The prompt then implements the signature.
2. Declare input scope: which fields, which document types, which languages, and which input lengths are accepted. Reject the rest upstream, before the model sees it.
3. Declare output shape with a schema. Enforce the schema in code, not by asking politely in the prompt. See L-AI-11.
4. Declare the tool surface: an allowlist with per-tool scopes. A tool not on the list must not exist in the runtime, not merely be "discouraged".
5. Declare stop conditions: maximum steps, maximum retries, maximum wall-clock time, and an explicit "give up and escalate" state.
6. Declare limitations in user-visible copy: what the feature does not answer. Users probe boundaries; state them instead of letting them be discovered.
7. Re-check the boundary after every scope change. Boundaries erode through small feature additions ("just also support spreadsheets") faster than through deliberate design.

**Good example.**

```python
# A bounded extraction task, declared like a function.
from pydantic import BaseModel

class ExtractionInput(BaseModel):
    text: str           # max 8,000 chars, enforced by the endpoint before the model runs

class Invoice(BaseModel):
    vendor: str
    total: float
    currency: str       # ISO 4217, validated
    due_date: str       # ISO 8601 or null
    line_items: list[dict]

TASK_BUDGET = dict(max_output_tokens=800, timeout_s=20, temperature=0)

def extract_invoice(raw_text: str) -> Invoice | None:
    """Returns a validated Invoice, or None when the input is out of scope."""
    if len(raw_text) > 8000:
        return None                      # declared input boundary, enforced upstream
    resp = model.generate(
        system=INVOICE_PROMPT,           # versioned prompt, eval'd
        user=raw_text,
        schema=Invoice,                  # declared output boundary
        **TASK_BUDGET,                   # declared stop conditions
    )
    return resp if resp is not None else None   # structured refusal, not prose
```

**Anti-example.**

```python
# Violates the bounded-task law: no schema, no input check, no stop conditions.
async def answer_anything(question):
    reply = await llm.chat(
        "You are a helpful assistant. Answer the question.",
        question,                      # unbounded input: any length, any topic
        max_tokens=4000,               # output limit only, no output shape
        # no timeout, no schema, no scope declaration
    )
    return reply                       # caller has no contract; failures are silent prose
```

The anti-example works in a demo and fails in production: a 200k-character paste arrives, the model wanders across topics, output shape changes call to call, and the calling code cannot distinguish a real answer from confident invention.

**Edge cases.**

- **Exploratory prototypes.** During early exploration, bounds are genuinely unknown. Time-box the unbounded phase explicitly (days, not months) and write the declaration when the behavior stabilizes. Unbounded forever is the violation, not unbounded briefly.
- **Creative generation.** Open-ended writing (marketing copy, fiction) has fuzzy outputs. The law still applies to the parts that can be bounded: input length, topic scope, banned content, output format, and stop conditions. Bound the envelope even when the contents are creative.
- **Agents with emergent plans.** A planner may generate steps nobody anticipated. The plan is free; the surface is not. Steps may vary, but tools, budgets, and stop conditions stay declared.

**Common mistakes.**

| Mistake | Why it happens | Correction |
| --- | --- | --- |
| Treating the prompt as the boundary | The prompt describes intent but cannot enforce anything. | Enforce with schemas, allowlists, and budgets in code; prompt documents them. |
| Bounding only the output | Inputs and stop conditions are forgotten. | Declare all four: inputs, outputs, tools, stops. |
| Boundary statements nobody reads | Bounds exist in a design doc only. | Encode bounds in runtime config and user copy. |
| Scope creep without re-gating | New sub-features reuse the same unbounded path. | New scope goes through the task-bounding gate again. |

**Related.** Rules R-AI-01 to R-AI-08 (task bounding). Workflow "Choosing AI vs deterministic logic" in [ai-feature-workflows.md](../workflows/ai-feature-workflows.md). Control PR-091 treats one specific boundary failure (injection) in depth.

---

## 3. L-AI-02 — The Garbage-In Law

<a id="l-ai-02"></a>

**Statement.** The quality of a retrieval-based answer is capped by the quality of what you retrieved. A model cannot answer from context it does not have, and it will not reliably refuse to answer when the context is missing, stale, or irrelevant; it will improvise.

**Origin and observation.** Teams debugging "the chatbot is hallucinating" almost always find the bug upstream of the model. Typical findings, in rough order of frequency: the retrieval index was missing the documents users ask about; the chunking split tables and code so the answer material was unreadable; the embedding model changed and the index was never re-embedded; permission filters were so restrictive that the right document existed but never surfaced; the query went through no rewriting, so keyword mismatches buried the answer on page three of the results. In each case the model behaved reasonably given what it saw. The garbage was in.

**Why it works.** Generation is conditioned on the context window. Strong models weigh provided context heavily, which is what makes grounded answering possible at all; the same behavior makes wrong context dangerous, because the model renders the wrong context fluently. Retrieval quality therefore acts as a ceiling: no prompt, no reranker budget, and no bigger model can lift an answer above what retrieval supplied. This is why retrieval and generation must be evaluated separately. A combined "the answer was wrong" signal cannot tell you whether to fix the index or the prompt.

**How to apply.**

1. Build a retrieval eval set before tuning generation: pairs of real queries and the chunk that contains the answer. Score hit rate on that set; the number caps your achievable answer quality.
2. Audit corpus coverage first: list the top twenty real user questions and confirm, by hand, that an authoritative chunk exists for each. Missing chunks are corpus problems, not model problems.
3. Make chunks self-contained: split at meaning boundaries, keep headings with their section, preserve tables and code as whole units with metadata. A chunk read in isolation should be answerable.
4. Re-embed the entire corpus whenever the embedding model or its version changes. Mixing embedding spaces silently destroys recall.
5. Add query rewriting for real user phrasing: expand acronyms, strip chatter, and optionally generate a HyDE-style hypothetical answer for comparison. Measure the recall delta; keep rewriting only if it wins.
6. Combine vector and keyword search and rerank the union. Pure vector recall fails on exact identifiers; pure keyword fails on paraphrase.
7. When the model returns "not found in the sources", treat that as a retrieval result, not a model failure: log the query into the retrieval eval set and fix retrieval first.

**Good example.**

```yaml
# Retrieval quality gate, run in CI against the fixed retrieval eval set.
retrieval_gate:
  eval_set: retrieval-golden-v2        # 150 real queries -> gold chunk ids
  metrics:
    top5_hit_rate: {threshold: 0.90}   # gold chunk in top 5
    mrr: {threshold: 0.75}             # higher is better, catches rank decay
  corpus_checks:
    embedding_model: "text-embedding-3-large@2024-08"   # pinned; change => full reindex
    stale_index_max_age_h: 24          # index must reflect source changes within a day
  on_fail: block_merge                 # retrieval regressions block the PR, like unit tests
```

**Anti-example.**

```python
# Violates the garbage-in law: tuning the prompt while retrieval is the actual bottleneck.
docs = index.search(query, top_k=3)          # no rewriting, no rerank, no authz filter
prompt = f"Answer precisely. Context: {docs}\nQuestion: {q}"
for attempt in range(5):                     # budget spent retrying the same bad retrieval
    ans = llm.complete(prompt)
    if looks_good(ans):
        return ans
# The answer was wrong because the gold chunk was never fetched.
# Five retries re-ask the same contextless model and produce fluent, ungrounded text.
```

**Edge cases.**

- **Model parametric knowledge.** General questions ("what is a promissory note") need no retrieval; forcing retrieval over a weak corpus lowers quality. Declare which question classes are retrieval-backed and which are parametric-only.
- **Time-sensitive answers.** Even perfect retrieval answers the past. Attach document timestamps and let the prompt state the as-of date; freshness is a corpus property, not a prompt trick.
- **Very small corpora.** Ten documents may fit fully in context; skip the retrieval pipeline and place the corpus in the window. The law still holds, because the "retrieval" becomes reading the whole corpus carefully, and chunking rules still decide whether the model can see the answer.

**Common mistakes.**

| Mistake | Why it happens | Correction |
| --- | --- | --- |
| Blaming the model first | Generation is the visible layer. | Fix retrieval first; measure both separately. |
| One combined eval metric | Cannot locate the failing stage. | Score recall, rerank quality, and groundedness independently. |
| Changing embeddings without reindexing | The migration looks like a config change. | Treat embedding change as a corpus-wide migration with a full re-embed. |
| Testing with the docs you just wrote | Self-selection hides corpus gaps. | Use the top real user questions, including ones the bot currently fails. |

**Related.** R-AI-09 to R-AI-18 (retrieval). Workflow "Building a RAG pipeline end-to-end". Law L-AI-03 covers what to do with retrieved context once it is good.

---

## 4. L-AI-03 — The Grounding Law

<a id="l-ai-03"></a>

**Statement.** Every factual claim in AI output that a user could act on must be traceable to a checkable source. Fluency is not evidence. If the system cannot attach a source to a claim, it must either mark the claim as unverified or not make the claim.

**Origin and observation.** The most expensive AI failures are not crashes; they are confident, well-written, wrong answers that a customer acted on. Post-incident reviews of support assistants, sales-email generators, and internal policy bots found the same root cause: the output mixed three categories of content — verified fact, plausible inference, and confident invention — with no way for a reader to tell them apart. Readers, being humans, cannot tell fluency from truth. Teams that survived this shipped one specific mechanism: citations or evidence links attached to factual sentences, plus an explicit refusal path when no evidence exists.

**Why it works.** The law works because it moves verification cost from the reader to the system. Without citations, every user must either trust the output or verify everything manually; most users trust, and the minority who verify are the ones who eventually file the incident. With citations, verification becomes a click, wrong claims become detectable, and the model has a structural reason to stay inside the provided evidence. Requiring sources also changes the prompt economics: the model is rewarded for using retrieved context rather than for filling gaps from memory, which measurably reduces invention on private-domain questions where the model's memory is worthless.

**How to apply.**

1. Classify the feature's claims. Separate factual claims (numbers, dates, policy statements, product capabilities) from stylistic or generated content (summaries of provided text, rewrites, creative copy). Only the first class strictly requires citations.
2. Attach citations at the sentence or claim level, not the document level. A "sources" footer lets a wrong sentence hide behind a correct document; inline markers make each claim checkable.
3. Use stable evidence IDs (document id, chunk id, byte offset or heading path) so a citation resolves even after reindexing. Store the evidence in the trace for replay.
4. Validate citations in code: a cited chunk id must exist in the context actually sent to the model for that request. A citation to evidence never provided is a hallucinated citation and must fail validation.
5. Add an explicit "I could not find this in the sources" path, and make it acceptable in the eval rubric. If refusals are graded as failures, the model learns to fill gaps instead.
6. Spot-check citations in the eval set: for N sampled answers, confirm the cited chunk actually supports the sentence. Groundedness scoring and citation spot-checks catch different failure modes; run both.
7. Surface confidence honestly: when evidence is weak (low rerank score, conflicting sources), say so in the answer rather than presenting the same uniform confidence everywhere.

**Good example.**

```json
{
  "answer": "Acme Pro is included in the Team plan at no extra cost [doc:kb-1204#plan-comparison]. The API rate limit for Team is 600 requests per minute [doc:kb-1187#limits].",
  "unverified": [],
  "citations": [
    {"claim_id": 1, "doc": "kb-1204", "section": "plan-comparison", "chunk": "kb-1204-chunk-17"},
    {"claim_id": 2, "doc": "kb-1187", "section": "limits", "chunk": "kb-1187-chunk-03"}
  ],
  "confidence": "high",
  "not_found": []
}
```

Validation rejects answers whose `citations[].chunk` is not in the request's context set, so every rendered claim points at evidence that was actually retrieved.

**Anti-example.**

```text
Team plan includes Acme Pro, and API limits are 600 rpm. Sources: our knowledge base.
```

Annotated failure: both claims are factual and checkable, yet neither has a claim-level citation; the footer names no document and no section. A customer quoted "600 rpm" in a support dispute six months later, and no one could reproduce which page said it — the footer had been rendered against a different index version. Also violates the leak of untraceable claims: nothing in the trace pins the answer to evidence, so even debugging after the fact is guesswork.

**Edge cases.**

- **Generative content with facts embedded.** A marketing email contains a product spec. Separate the pipeline: facts come from a validated store, prose is generated around them, and the spec fields never pass through free generation.
- **Math and computation.** The source for an arithmetic result is the computation itself, not a document. Compute in code and hand the result to the model, or the model will estimate.
- **Summarizing user-provided text.** The provided text is the source; cite it by offset. This keeps summaries auditable against the original.
- **Conversational follow-ups.** Prior turns are also evidence. Re-cite the original chunk on follow-up answers rather than letting "as I said earlier" stand in for a source.

**Common mistakes.**

| Mistake | Why it happens | Correction |
| --- | --- | --- |
| Document-level footers instead of claim-level citations | Footers are easier to build. | Cite per claim with chunk ids; validate in code. |
| Refusing to allow "not found" | Refusals look like product weakness. | Refusal is a correct answer; reward it in evals. |
| Trusting the model's self-report of confidence | Models verbalize confidence, not calibration. | Derive confidence from evidence strength and rerank scores. |
| Citations not validated against the context | Validation feels redundant. | Uncited-evidence citations are hallucinations with a nice UI. |

**Related.** R-AI-14 (citation presence), R-AI-15 (citation validation). Control PR-099 (hallucination checks) covers detection heuristics in depth.

---

## 5. L-AI-04 — The Eval-First Law

<a id="l-ai-04"></a>

**Statement.** No prompt change, model change, or retrieval change ships before it is measured against a fixed, representative eval set with a recorded baseline. If you cannot measure the change, you are not improving it; you are redistributing failures to places you are not looking.

**Origin and observation.** Prompt edits are seductively fast: five minutes of wording, a manual check on the example that motivated the change, ship. The recurring damage appears weeks later as scattered complaints: extraction started dropping a field the old prompt handled, the summarizer got chattier, one customer vertical regressed. Nobody had a baseline, so nobody could even confirm the regression existed. The teams that recovered did one thing: rebuilt the eval set from real incidents, ran old versus new side by side, and made the comparison a merge requirement. The fix for "we broke it and did not notice" was never more careful editing; it was measurement.

**Why it works.** AI behavior is a high-dimensional surface; a manual spot check samples one or two points and calls the derivative positive from that. A fixed eval set samples the whole surface you care about, and because it is fixed, it turns behavior changes into numbers you can compare across time, people, and model vendors. It converts arguments ("I feel the new prompt is better") into data ("groundedness 0.91 to 0.87, extraction F1 0.93 to 0.96, latency unchanged"). It also compounds: every production failure you add to the set permanently raises the bar for every future change, which is exactly how ordinary regression testing works, applied to a stochastic component.

**How to apply.**

1. Seed the eval set from production: real queries, real documents, real incidents — including the weird ones. Synthetic "hello, summarize this" cases measure nothing.
2. Fix the set and version it. Changes to the set are themselves changes that need a changelog entry, because they move the baseline.
3. Define per-case graders matched to failure modes: exact/schema checks for structure, rubric-based LLM judges for groundedness and tone, and human review for a small sampled subset. See the eval case format example file for the canonical format.
4. Record a baseline for the current production version before any change, on the same set, same graders, same settings.
5. Run the full set on every candidate change and require a stated pass threshold per metric. Do not average away a regression: "groundedness up 0.05, extraction down 0.04" is two findings, not one wash.
6. Add failure cases from production incidents to the set within days of the incident. The set should visibly grow over the life of the feature.
7. Keep the set runnable in CI within minutes so it actually gets run; split into a fast smoke subset and a slower nightly full set.

**Good example.**

```yaml
# eval/suite.yaml — the regression test for an AI feature
suite: invoice-extract-v4
baseline_ref: "git:prompts/2025-06-01-invoice-v3@baseline-run-118"   # recorded, reproducible
cases:
  fixed: 140            # versioned set; grows only via changelog
  sources:
    - production_incidents: 35
    - sampled_traffic: 75
    - edge_injections: 30
graders:
  schema_valid: {type: schema, weight: 0.3}
  field_f1: {type: field_match, weight: 0.5}
  refusal_correct: {type: exact, weight: 0.2}
thresholds: {field_f1: 0.92, schema_valid: 1.0, refusal_correct: 0.95}
on_change: [prompt, model, retrieval]     # any of these => full suite before merge
```

**Anti-example.**

```bash
# Violates the eval-first law: judging a prompt change by three manual attempts.
$ curl -s chat.api/summarize -d '{"doc": "sample-contract.pdf"}'   # looks fine
$ curl -s chat.api/summarize -d '{"doc": "sample-2.pdf"}'          # looks fine
$ curl -s chat.api/summarize -d '{"doc": "sample-3.pdf"}'          # ship it
# Three samples out of a thousand-document distribution.
# The change that fixed the long-document case silently broke short
# tenders, and there is no baseline to prove it either way.
```

**Edge cases.**

- **No production traffic yet.** Seed from the top user questions the feature is meant to serve, written by the people who will use it, plus deliberate edge cases. Replace with real traffic as soon as it exists; synthetic-only sets go stale fast.
- **Evals too slow for iteration.** Use a two-tier set: 30-case smoke for loop speed, full set before merge. Never let eval friction push the team into shipping unmeasured changes.
- **LLM-judge noise.** Judges are stochastic too. Fix the judge model and rubric version, run multiple graders, and spot-check a sample by hand. Judge drift is eval drift.
- **Quality genuinely cannot be graded.** For open-ended creative output, grade the invariants you do care about (constraints, banned content, format) and leave taste to a sampled human review; partial measurement beats none.

**Common mistakes.**

| Mistake | Why it happens | Correction |
| --- | --- | --- |
| Eval set built from happy paths | Easy to author. | Source from incidents and tail traffic; include adversarial cases. |
| Set never changes | Set ossifies; model passes it while product fails. | Grow it from incidents; version the changes. |
| Net-metric-only review | Averages hide regressions. | Review per-metric thresholds, not the mean. |
| Baseline skipped "just this once" | Under time pressure. | The baseline is the point; without it, results are unreadable. |

**Related.** R-AI-39 to R-AI-46 (evals). Control PR-098. Law L-AI-13 depends on this law: version drift is only detectable with a fixed set and baseline.

---

## 6. L-AI-05 — The Non-Determinism Law

<a id="l-ai-05"></a>

**Statement.** The same input can produce different outputs on every call, even at temperature zero, across retries, provider versions, and load-balanced regions. Systems must be designed to tolerate output variance, not to hope for sameness.

**Origin and observation.** Three recurring surprises teach this law. First: a team set `temperature=0`, saw different answers across calls, and concluded the flag was broken — sampling is only one source of variance; provider-side batching, numerical nondeterminism in GPUs, and silent model updates also vary output. Second: a pipeline assumed the model would always answer with one of five labels and crashed in production on a sixth, a variant label nobody had enumerated. Third: an eval suite recorded exact-match scores that drifted week to week on unchanged code, and the team mistook drift for an incident. All three failures share one design error: treating a stochastic component as deterministic.

**Why it works.** A model is a function from prompts to distributions, not to values. Even with deterministic-looking settings, the serving stack, batching, and hardware numerics can flip near-tie tokens. Downstream systems that assume a value — exact string match, one-of-N enumeration, byte-identical caching — couple their correctness to variance they cannot control. Systems that assume a distribution — schemas, validators, idempotent retries, tolerance in evals — stay correct while the model varies. Designing for variance also decides the retry policy honestly: retries exist because outputs differ, and without variance-aware design every retry is a coin flip on a silent assumption.

**How to apply.**

1. Validate structure, never wording. Accept outputs through a schema and tolerate surface variation inside it. Where a closed set is needed, validate against the set and define a rejection path for out-of-set values.
2. Use temperature deliberately: near-zero for extraction and classification, higher for ideation. Document the choice per feature; a single global setting means nobody owns it.
3. Make retries variance-aware: retry on invalid structure or failed validation, not on "the answer looked different". Cap retries and log the variants seen; a wide variant spread is its own signal.
4. Design evals for distributions: run the suite N times for variance-sensitive features, score per-run, and threshold on the worst run, not the average.
5. Pin caching keys to content that actually determines the answer (prompt version, model version, normalized input) and accept that cache misses will re-sample. Do not promise byte-identical replies.
6. Prefer "checkable" over "exact" in tests: assert the invoice total parses to 149.50, not that the model emitted the same sentence twice.
7. For flows that genuinely need determinism, move the deterministic part into code: compute totals, dates, and enumeration in software and let the model handle language only.

**Good example.**

```python
SENTRY_ACTIONS = {"file_issue", "escalate", "none"}   # closed set, declared

def triage(issue_text: str) -> dict:
    out = llm.json(
        prompt=PROMPT_V7, schema=TriageDecision, temperature=0.0, seed=42
    )
    # Variance-tolerant handling: validate, do not assume.
    if out.action not in SENTRY_ACTIONS:
        metrics.inc("triage.out_of_set", tags={"seen": out.action})
        return human_review(issue_text)              # declared rejection path
    return {"action": out.action, "confidence": out.confidence}

# Retry only on structural failure, and treat variant spread as a metric.
for attempt in range(2):
    try:
        return triage(issue_text)
    except SchemaError:
        metrics.inc("triage.schema_retry")
metrics.inc("triage.variant_unstable")
return human_review(issue_text)
```

**Anti-example.**

```python
# Violates the non-determinism law: correctness coupled to output sameness.
first = llm.complete("List the 3 top risk factors.")          # free prose
second = llm.complete("List the 3 top risk factors.")
assert first == second, "model is flaky"                      # will fail on near-tie tokens
label = llm.complete(f"Classify: {text}")                     # free-text label
if label == "billing":
    route_billing(text)                                       # "Billing issue" breaks the route
```

Annotated failure: the assertion tests the wrong property (sameness instead of validity), and the routing equality check breaks the moment the model answers `"Billing issue."` with a trailing period. Both failures are variance the system could have tolerated with validation and normalization.

**Edge cases.**

- **Stable outputs that must be reproducible for audit.** Persist the exact output at decision time and reference it by id later. You reproduce the record, not the generation.
- **Batch and streaming settings.** Chunked streaming can alter formatting trivially (whitespace, bullet choice) without changing meaning. Normalize before comparing.
- **Determinism as a user promise.** "The same upload gives the same report" can be honored by storing and serving the first computed result for identical input, not by promising identical sampling.
- **Seeded sampling.** A seed improves eval comparability but is not a guarantee across provider versions; still validate.

**Common mistakes.**

| Mistake | Why it happens | Correction |
| --- | --- | --- |
| `temperature=0` treated as a determinism switch | The name suggests it. | It reduces variance; it does not remove it. Validate regardless. |
| Exact-match tests against model text | Easy to write. | Assert parseable values, not phrasing. |
| Free-text labels feeding `==` routing | The happy path works. | Closed sets + out-of-set handling. |
| Eval judged on one run | Runs are expensive. | N runs on variance-sensitive suites; threshold on the worst. |

**Related.** R-AI-24 (output validation), R-AI-44 (eval variance). Example file "structured JSON extraction with repair" shows the validator pattern end to end.

---

## 7. L-AI-06 — The Prompt-Fragility Law

<a id="l-ai-06"></a>

**Statement.** Prompts are brittle interfaces: small wording changes can swing behavior far more than the edit suggests, and behavior can change even when the prompt does not. Therefore prompts are versioned artifacts with owners, changelogs, and regression tests — never strings edited in place.

**Origin and observation.** This law was learned the way most fragility lessons are: by breaking production with a "harmless" edit. Representative cases: adding one sentence of politeness to a system prompt dropped an extraction F1 by nine points because the sentence competed with the output instructions; reordering two constraints flipped which one the model consistently violated; a typo fix ("recieve" -> "receive") changed a classifier's recall because the typo had been functioning as a stable token the few-shots anchored on. Separately, teams that never touched their prompts still saw behavior shift after a provider model update. Fragility has two faces — edit sensitivity and environment drift — and both demand the same response: treat the prompt like code.

**Why it works.** A prompt is a program written in natural language executed on an interpreter with opaque, moving semantics. Natural language has no type system: nothing prevents two instructions from partially contradicting, and the model resolves ambiguity in ways that are plausible per-token and unpredictable in aggregate. Because the prompt competes for the same attention budget as the user content, even additive edits change what the model prioritizes. Version control plus evals restore the feedback loop that ordinary programming gets from compilers and tests: the changelog says what changed, the eval set says what the change did, and the version pin makes the deployed behavior reproducible.

**How to apply.**

1. Store prompts as files in the repository, one version per semantic change, with an owner and a changelog line ("v14: added refusal rule; measured on set x; groundedness +0.02").
2. Give every production prompt a stable version identifier that is logged with each request, so any output can be traced to the exact prompt text that produced it.
3. Test the change, not the intent: before replacing the production prompt version, run the full eval suite on old and new and record the delta per metric. See L-AI-04.
4. Structure prompts into labeled, ordered sections (role, task, constraints, output schema, examples) so edits touch one section; free-form prose prompts resist targeted change because every edit redistributes emphasis everywhere.
5. Avoid contradiction-prone patterns: never state the same requirement twice in different strengths ("be concise" ... "give a thorough explanation"). When two constraints can conflict, state a priority order explicitly.
6. Keep instructions, user data, and retrieved content in clearly delimited blocks. This does not make the prompt injection-proof (that is L-AI-10 territory and PR-091) but it makes the fragile parts auditable.
7. Re-run the eval suite on provider model updates even with a pinned prompt; the interpreter changed even though the program did not.
8. Retire prompt versions explicitly: archive the file with its eval results so any past behavior can be reconstructed.

**Good example.**

```text
# prompts/extract-invoice@v14        owner: ai-platform team
# changelog: v14 adds refusal rule (eval +0.02 groundedness, field F1 unchanged)

## ROLE
You extract structured data from invoice documents.

## TASK
Given the invoice text, return JSON matching the provided schema.
If the document is not an invoice, return {"is_invoice": false}.

## CONSTRAINTS (in priority order — resolve conflicts by taking the earlier one)
1. Only use values present in the document. Never guess.
2. Dates in ISO 8601. Currency as ISO 4217.
3. If a field is absent in the document, omit the field. Do not use null.

## OUTPUT
JSON only. No prose before or after.
```

**Anti-example.**

```python
# Violates the prompt-fragility law: an inline, unversioned, evolving prompt.
system_prompt = (
    "You are a helpful assistant that extracts invoice data. "
    "Be thorough and also be brief. "            # contradictory constraints, no priority
    + ("Added today: also summarize the invoice in one sentence. "  # scope creep, unmeasured
       if flags.enable_summary else "")
    + "Return the JSON."                          # no schema reference, no refusal rule
)
# The same code path serves three behaviors behind a feature flag.
# Nobody can say which prompt version produced last week's bad output,
# because the string has no version and no eval baseline.
```

**Edge cases.**

- **Tiny prompts that never change.** Even stable prompts need a version id in logs; the id is what makes provider-side drift visible (L-AI-13).
- **Prompts assembled dynamically.** Compose from versioned fragments with fragment versions in the trace; treat the resolved full prompt hash as the effective version.
- **Emergency hotfixes.** A hotfix edit still goes through the smoke eval subset before deploy and the full suite within the day. The emergency is a reason for a fast path, not a no-path.
- **Prompt optimization tools.** Automated optimizers produce candidate prompts; each candidate is still a versioned artifact that must pass the suite. Optimizers find edits; evals decide them.

**Common mistakes.**

| Mistake | Why it happens | Correction |
| --- | --- | --- |
| Prompt lives in a config dashboard | Dashboard edits feel convenient. | Store in repo; dashboard reads versions, does not define them. |
| "Just one more sentence" edits | Additive edits feel safe. | Every sentence competes for attention; eval the additive change. |
| No priority order among constraints | Constraints read fine individually. | Conflict resolution must be explicit or the model chooses. |
| Forgetting interpreter drift | Only prompt edits seem risky. | Provider updates re-run the suite on pinned prompts. |

**Related.** R-AI-19 to R-AI-28 (prompting). Workflow "Prompt engineering lifecycle" for the full draft-eval-pin loop. Example file sections 1 and 2 show prompt structure and few-shot selection annotated.

---

## 8. L-AI-07 — Context-Window Economics

<a id="l-ai-07"></a>

**Statement.** The context window is a budget with three costs — attention quality, money, and latency — and every token in it competes for the same finite attention. Filling the window is not a strategy; selecting what earns its place is.

**Origin and observation.** The default behavior of early RAG systems was "stuff the context": fetch twenty chunks, paste them whole, and hope. Observations across such systems were consistent: answers quoted the wrong chunk when several near-duplicates were present; relevant details buried mid-context were cited less accurately than details near the start or end; cost per answer scaled linearly with stuffing and latency with it; and instruction-following degraded on long contexts, so constraint adherence (formatting, refusal rules) quietly loosened exactly when the prompt got longest. Teams that fixed these did not find a bigger window; they found smaller, better-chosen context.

**Why it works.** Attention is a finite allocation across the window: every additional token dilutes the relative weight of the tokens that matter, a real phenomenon known as lost-in-the-middle, plus positional effects near boundaries. Tokens are also priced and timed: cost is linear in input tokens for most providers, and prefill latency grows with input length. Selection — fewer, more relevant, well-placed tokens — improves all three budgets simultaneously, which is why reranking, deduplication, and compression outperform stuffing at any window size. A bigger window relaxes the constraint but does not repeal the law: dilution, cost, and latency scale with what you put in, not with what you could put in.

**How to apply.**

1. Budget the window explicitly per feature: reserve fixed shares for instructions and schema, retrieved evidence, conversation history, and headroom for the answer. Enforce shares in code, not by hope.
2. Select before stuffing: retrieve generously, rerank aggressively, keep the top few chunks that rerank actually scores well, and drop the rest. Relevance, not count, decides inclusion.
3. Place the most important evidence first and last in the context block; bury nothing critical in the middle. For multi-chunk answers, interleave claim and evidence instead of stacking evidence in one blob.
4. Compress or trim mechanically: strip boilerplate, headers repeated per chunk, and whitespace; summarize history turns that no longer carry decisions. Prefer structured extracts over raw dumps.
5. Deduplicate near-identical chunks before assembly; near-duplicates are the cheapest tokens to remove and the biggest source of mixed-up citations.
6. Measure window utilization as a health metric: average evidence tokens per request, share of context actually cited. High uncited share means you are paying for tokens the answer does not use.
7. When the corpus legitimately needs more evidence than fits, paginate: answer in a bounded first pass, then offer a targeted drill-down rather than inflating one call.

**Good example.**

```python
def assemble_context(question: str, tenant: str) -> Context:
    budget = {"instructions": 1200, "evidence": 6000, "history": 800, "headroom": 2000}
    cands = hybrid_search(rewrite(question), tenant, top_k=40)     # retrieve generously
    ranked  = rerank(question, cands)[:6]                          # keep what rerank scores high
    ranked  = dedupe(ranked, sim_threshold=0.92)                   # drop near-duplicates
    kept, used = [], 0
    for c in ranked:                                               # first-fit within budget
        if used + c.tokens <= budget["evidence"]:
            kept.append(c); used += c.tokens
    metrics.gauge("ctx.evidence_tokens", used)                     # utilization, not stuffing
    metrics.gauge("ctx.cited_share", expected_cite_share(kept))
    return Context(instructions=INSTR_V9, evidence=kept, history=trim_history(budget["history"]))
```

**Anti-example.**

```python
# Violates context-window economics: fetch-max, paste-all, pay-for-it.
docs = vector_search(q, top_k=25)                    # no rerank, no dedupe
context = "\n\n".join(d.full_text for d in docs)     # boilerplate and duplicates included
prompt = BASE_INSTRUCTIONS + "\n" + context + "\n" + q   # evidence buried mid-window
# Costs ~10x the useful case; instruction adherence drops as the blob grows;
# citations point at whichever near-duplicate the model noticed first.
```

**Edge cases.**

- **Long single documents the user explicitly asks about.** Summarize-and-navigate instead of one giant paste: produce a structured map of the document, then answer from the map plus the cited section on follow-up.
- **Whole-conversation agents.** History grows without bound; compact it by keeping decisions, tool results, and open items, and dropping fulfilled tool text. Never evict the goal statement or constraints.
- **Cheap tokens.** If a model tier prices input tokens near zero, the money argument weakens but the attention argument does not: dilution still degrades constraint adherence. Optimize for attention first, cost second.
- **Exact-match tasks over long code.** For finding a needle (a function, an identifier), retrieval with exact matching and narrow context beats reading everything.

**Common mistakes.**

| Mistake | Why it happens | Correction |
| --- | --- | --- |
| "More context is safer" | Missing evidence causes visible failures; dilution is invisible. | Measure cited share and instruction adherence; they fall silently. |
| Rerank fetched but not budgeted | Rerank feels like the fix itself. | Rerank only helps if its output actually replaces stuffing. |
| History kept verbatim forever | Easier than compaction. | Compact with decisions kept; cap by budget, not by message count. |
| No per-request token accounting | Provider bill arrives monthly. | Log input/output tokens per request with feature tags. |

**Related.** R-AI-47 to R-AI-52 (cost and latency), R-AI-16 (hybrid search), R-AI-17 (rerank). Workflow "Adding a model fallback and cost caps" operationalizes the budget side.

---

## 9. L-AI-08 — The Cost-Latency-Quality Triangle

<a id="l-ai-08"></a>

**Statement.** Cost, latency, and quality form a triangle: any two can be fixed, and the third sets the price of the change. Claims of simultaneous improvement on all three exist only in narrow windows — and they are won by removing waste, not by wishing.

**Origin and observation.** Every team eventually meets this triangle in one of its standard poses. "We need faster responses" meets "and the model must stay accurate" and the answer is a bigger bill or a faster model that fails the eval suite. "We must cut costs 60 percent" meets quality and latency floors, and the honest answer is routing: cheap model for easy traffic, strong model for hard traffic. The wins that actually happened came from waste removal — caching identical requests, trimming context (L-AI-07), deduplicating work, stopping retry storms — not from a model that was simultaneously smarter, faster, and free.

**Why it works.** Quality at fixed latency and cost is bounded by the compute and information available to a request: a stronger model costs more per token or takes longer per token; a faster pass has less compute and attention to allocate. This is a resource bound, not a vendor limitation. The escape hatches are structural, not magical: reduce the amount of work that is genuinely hard (route easy traffic away), remove repeated work (cache), reduce the tokens doing the work (context economy), or relax one corner deliberately (accept a latency increase or a narrower quality definition). Teams that refuse to name the corner they are relaxing end up relaxing quality silently, which is the worst outcome because it is discovered by users.

**How to apply.**

1. Declare the priority order per feature in writing: which corner is fixed (for example, p95 latency under 2.5 seconds), which is the target, and which is the flexible one. Name the flexible corner explicitly so regressions are visible and owned.
2. Measure the triangle as three linked metrics per request: cost in currency and tokens, latency percentiles, and quality (eval-passing share and groundedness on sampled traffic). A triangle you cannot see, you cannot trade.
3. Route by difficulty: a fast classifier or heuristics send easy traffic to a small model and hard traffic to the strong one. Validate the router with an eval set of hard cases labeled as hard; a router that misroutes hard cases to the cheap model silently sells quality.
4. Cache deterministically keyed on prompt version, model version, and normalized input; measure hit rate. Identical repeated requests are pure waste otherwise.
5. Remove retry storms: bounded retries with backoff, and no retry on outputs that failed validation in a way retries cannot fix (schema impossible from given evidence).
6. When a change improves two corners, verify the third did not move: cheaper and faster often means the eval suite was effectively easier (shorter outputs, earlier bailing). Compare on the fixed set.
7. Budget per feature, not per company: a summary feature and a legal-analysis feature have different quality floors. Cap at the feature level so one hot path cannot starve another.

**Good example.**

```yaml
# Feature triangle declaration, reviewed at design time and at launch gate.
feature: support-answers
priority: {fixed: latency_p95_s: 3.0, target: quality_eval_pass: 0.90, flexible: cost}
routing:
  classifier: fast-intent-v2            # routes to small/strong; validated on hard-case set
  small_model: {id: mini-2025-06, cases: [faq, status, lookup]}
  strong_model: {id: main-2025-09, cases: [policy, multi_source, complaint]}
cost_caps:
  daily_usd: 400                        # hard cap at provider + app level
  per_request_usd_max: 0.25             # per-call ceiling; over => smaller model or refuse
cache: {enabled: true, key: [prompt_version, model_id, normalized_input], hit_rate_target: 0.30}
alert_if: {eval_pass_below: 0.88, p95_above_s: 3.2, daily_usd_above: 360}
```

**Anti-example.**

```text
Meeting decision (annotated): "Switch the support bot to the cheap model to cut costs 70%.
Quality should be fine — it answered our three test questions correctly."
Violations: no eval suite run (L-AI-04), no routing — ALL traffic moved, including hard
policy questions; no latency or quality measurement afterwards; the flexible corner
(quality) was never named, so its regression was discovered by customers, not by metrics.
The 70% saving was real; so were the 40 additional escalations per week that cost more.
```

**Edge cases.**

- **Batch offline work.** For non-interactive jobs, latency is nearly free — trade latency for the strongest affordable quality. The triangle still binds: cost and quality trade directly.
- **Model price drops.** Price cuts shift the frontier but not the shape: at the new price there is still a trade. Re-run the triangle declaration when prices or models change.
- **Quality definitions.** Loosening what counts as "quality" (grading fewer things) is not an improvement; keep grader rubrics versioned so the quality corner stays comparable across time.
- **Spiky traffic.** Under load, latency degrades before cost does (queueing); cap concurrency per feature, not only spend, so the fixed corner is actually fixed.

**Common mistakes.**

| Mistake | Why it happens | Correction |
| --- | --- | --- |
| No named flexible corner | Trade-offs are uncomfortable to declare. | Declare in the feature spec; regressions then have an owner. |
| Optimization verified on 3 samples | Full evals feel slow. | Fixed-set comparison before and after; waste removal validated on hit rates. |
| Routing by cost only | Easy to compute. | Validate the router on hard cases; misroutes are silent quality loss. |
| Cache keyed on raw input | Normalization forgotten. | Normalize (whitespace, casing, ids) or the hit rate is fiction. |

**Related.** R-AI-47 to R-AI-52. Workflow "Adding a model fallback and cost caps". Controls PR-092 (token costs) and SK-62.

---

## 10. L-AI-09 — The Human-Oversight Law

<a id="l-ai-09"></a>

**Statement.** Actions whose failure is hard to reverse or whose blast radius extends beyond the requesting user require human approval proportionate to the blast radius. The model may propose; a human confirms before money moves, data is deleted, or external communication is sent.

**Origin and observation.** The law is usually learned from a short list of canonical incidents, each with the same shape: an agent or automated pipeline had permission to perform a consequential action, the model chose the action plausibly but wrongly (a refund of the wrong amount, an email sent to the wrong list, a delete aimed at the wrong directory), and the organization discovered there was no human in the loop because none had been designed in. The recovery cost dwarfed the approval cost. The pattern holds across autonomy levels: scheduled jobs, agents with tools, and even plain pipelines where an AI output is consumed downstream as if verified.

**Why it works.** Models optimize plausibility, and plausibility is not accountability. No amount of prompt engineering converts a probability into a permission. Approval gates insert an accountable principal into the loop at the exact point where error becomes irreversible, and they do it at the boundary where information is richest: the human sees the proposed action, its arguments, and the evidence behind it. Gates also serve the system, not only the user of the moment — approval patterns produce labeled data (approved, edited, rejected with reasons) that becomes eval material and tuning signal, which is why mature deployments treat their approval queues as a product asset rather than a cost center.

**How to apply.**

1. Inventory the actions the AI can trigger, directly or through downstream consumers. For each, classify: reversible or not; blast radius (one user, one tenant, the company, the public); and value at risk.
2. Define the gate class per action: none (read-only, reversible), soft (batch review after the fact, for high-volume low-harm actions), hard (human approval before execution), or blocked (never callable by the model). Put the classification in code as tool metadata, not in a wiki.
3. Make approvals inspectable: show the proposed arguments, the evidence the model relied on, and a diff of the intended change. An "approve" button without context is a rubber stamp factory.
4. Route the gate to a human with authority to judge the action, not merely availability. Escalation rules matter more than UI polish for rare actions.
5. Time-bound approvals and define expiry behavior: a stale approval is a rejection, and the run resumes only through the normal path.
6. For soft gates, sample and review aggressively at first; reduce sampling only when the recorded error rate justifies it, and record the sampling rate change as a decision.
7. Log every gate outcome with actor, timestamp, and any edits made — edits are the highest-signal data for improving the underlying prompts and tools.

**Good example.**

```python
@tool(approval=ApprovalClass.HARD, reversible=False, blast_radius="company")
def send_press_release(subject: str, body: str, audience: str) -> str:
    """Draft-only until approved. The model can call this tool; execution requires a human."""
    draft_id = drafts.create(subject=subject, body=body, audience=audience,
                             evidence=trace.current_evidence_ids())
    approvals.request(
        draft_id,
        reviewer_group="comms-leads",
        payload=drafts.render_for_review(draft_id),   # shows args + cited evidence
        ttl_minutes=240,                              # stale approval == rejection
    )
    return f"queued for approval: {draft_id}"         # returns before any send happens
```

**Anti-example.**

```python
# Violates the human-oversight law: consequential action, no gate, no classification.
@tool
def update_customer_record(customer_id: str, fields: dict) -> str:
    db.execute("UPDATE customers SET plan = %(plan)s, discount = %(discount)s WHERE id = %(id)s",
               {"plan": fields["plan"], "discount": fields["discount"], "id": customer_id})
    return "updated"
# The agent adjusts plans and discounts whenever retrieval suggests it.
# A misread pricing doc produced a 35% discount for 1,400 customers;
# rollback required a second AI pass — on unlogged evidence.
```

**Edge cases.**

- **Approval latency is unacceptable.** For genuinely time-critical actions (fraud blocking), pre-approve bounded envelopes: the model may act within declared limits (amount caps, allowlisted recipients) and anything outside the envelope gates. The envelope is a policy, versioned and audited like code.
- **High-volume low-harm actions.** Sending 50,000 routine notifications is low-harm per item and high-harm in aggregate. Gate the batch parameters (list definition, volume threshold) rather than each item.
- **Human-in-the-loop fatigue.** Queues that grow unboundedly produce rubber-stamp approval. If approval volume exceeds reviewer capacity, the correct fix is reducing the action surface, not reducing review.
- **Two-human rules.** Regulated actions (payments above thresholds, data deletion) may require dual approval; encode the rule at the tool, not in process memory.

**Common mistakes.**

| Mistake | Why it happens | Correction |
| --- | --- | --- |
| Approval requested but not enforced | UI gate without server enforcement. | Enforce at execution time; the API refuses ungated calls. |
| Gates without context | Reviewers get a bare "approve?". | Show arguments, evidence, and diff; design for judgment. |
| Post-hoc review of irreversible actions | Volume pressure. | Irreversible implies pre-approval; reversible enables soft gates. |
| Approval data discarded | It feels like overhead. | Store outcomes and edits; they are the best labeled data available. |

**Related.** R-AI-33 (approval gates), R-AI-34 (blast radius). Control PR-094. Workflow "Building a bounded agent" step on gates.

---

## 11. L-AI-10 — The Leak Law

<a id="l-ai-10"></a>

**Statement.** Private data flows to every system that receives it as input, every system that receives the output, and every log that records either. Authorization must therefore be enforced at the point of retrieval and redaction at the point of egress; a permission statement inside a prompt is a suggestion, not an enforcement.

**Origin and observation.** Leak incidents follow a small set of repeated mechanisms. A retrieval pipeline fetched documents by similarity without tenant or ACL filters, so answers quoted another customer's contract. A prompt template embedded user PII and the full prompt was logged, so the logging system became the leak. An agent forwarded "just the relevant part" of an internal document into an external ticketing system. A beta feature had no per-user retention policy, and transcripts accumulated indefinitely in a store with broader read access than the chat itself. None of these required the model to misbehave; the data flowed through pipes nobody had audited.

**Why it works.** Data movement in AI systems is multi-hop and opaque: input goes to the provider, context comes from indices, output goes to the UI, logs, caches, eval sets, and sometimes third-party processors. Each hop is a trust boundary, and the model itself is not an enforcer — it will faithfully include whatever it was given, including data the requesting user must not see, because nothing at generation time knows the ACL. Enforcement therefore has to happen where the system knows the identity (retrieval time, before ranking) and where the system knows the destination (egress time, before sending). The law generalizes the classic "filter at the data layer, not in the view" rule to every hop an AI feature adds.

**How to apply.**

1. Draw the data-flow map for the feature: every store, index, provider, log, cache, eval set, and third party that touches prompt content, context content, or output content. The map is the audit artifact; unlisted hops are incidents waiting to happen.
2. Enforce tenant and ACL filters inside the retrieval query, before similarity scoring and ranking — post-filtering can leak through top-k truncation and leaks embedding-level information regardless. See the retrieval gate in the gate checklists.
3. Classify PII per feature and redact or tokenize at ingestion of user input when the feature does not need the real value (support triage rarely needs a card number; a payments feature does). Keep a reversible mapping only where the task requires it, with the mapping itself access-controlled.
4. Apply log hygiene: no raw prompts or retrieved bodies in logs by default; log hashes, ids, and lengths. Where content logging is required for debugging, gate it behind the same ACL as the originating request and set a retention period.
5. Set retention per data class and per tenant; transcripts are records, not exhaust. Expire or anonymize on schedule.
6. Review third-party processing terms for every provider and tool in the path; "the vendor stores nothing" must be verified against the data-flow map, not assumed from marketing pages.
7. Test for leakage the way you test for injection: adversarial cases that ask for cross-tenant data, ask the model to repeat hidden context, and probe caches. The tests are permanent eval cases, not one-time audits.

**Good example.**

```sql
-- Retrieval happens with authorization INSIDE the query, not after ranking.
SELECT chunk_id, document_id, chunk_text, 1 - (embedding <=> :query_vec) AS score
FROM chunks
JOIN documents USING (document_id)
WHERE documents.tenant_id = :tenant_id          -- tenant boundary
  AND acl_allows(:user_id, documents.acl)       -- per-user ACL, evaluated in SQL
ORDER BY score DESC
LIMIT 40;                                       -- candidates; rerank happens on AUTHORIZED set only
```

```python
# Egress hygiene: what the logging pipeline records by default.
trace.record({
    "request_id": rid, "user_hash": hash(user_id), "prompt_version": v,
    "input_chars": len(text), "context_chunks": [c.id for c in kept],  # ids, not bodies
    "output_chars": len(answer), "redactions_applied": redaction.count,
})  # raw bodies only under an ACL-gated debug flag with 7-day retention
```

**Anti-example.**

```python
# Violates the leak law: fetch first, filter later, log everything.
docs = index.query(embedding(q), top_k=5)            # no tenant filter in the query
docs = [d for d in docs if user.can_read(d)]         # post-filter; top-5 may all be others'
prompt = f"Context:\n{[d.text for d in docs]}\nUser data: {user_raw_input}"
log.info("prompt", payload=prompt)                   # PII + other tenants' text now in logs
```

Three failures in nine lines: post-filtering after top-k (authorized chunks may never make it into the candidate set, and the model sees pre-filter text only if the code had passed it — here it does not, but the index call already crossed the boundary by scoring over unauthorized rows), unredacted user input in the prompt, and the whole prompt — context included — written to general-purpose logs.

**Edge cases.**

- **Aggregations across tenants.** Cross-tenant analytics ("what do customers ask about") is legitimate when computed on redacted, aggregated data by a job with its own authorization — not by shipping one tenant's questions to another's context.
- **Admin and support tooling.** Privileged users legitimately see more; the privilege is encoded in the ACL evaluation, not in disabling filters. Support tooling gets its own audited path.
- **Embeddings as "safe" data.** Embeddings are derived data and can be inverted far better than teams assume. Apply the same access control to vectors and to the index metadata as to the source text.
- **Test and staging environments.** Synthetic data only; the fastest way to leak production PII is copying prod into a lower-security environment for "realistic testing".

**Common mistakes.**

| Mistake | Why it happens | Correction |
| --- | --- | --- |
| Post-filtering after top-k | It looks like authorization. | Filter in the query before ranking; test with adversarial ACL cases. |
| Logs treated as private | Logging feels internal. | Logs are shared infrastructure; log ids and lengths, not content. |
| Eval sets built from raw traffic | Real data improves evals. | Redact before use; access-control the eval store itself. |
| Vendor data-retention unchecked | Terms are long. | Verify per provider; record in the data-flow map with review date. |

**Related.** R-AI-53 to R-AI-60 (privacy and security). Controls PR-091, PR-096. Law L-AI-15 governs what the trace may contain.

---

## 12. L-AI-11 — The Schema Law

<a id="l-ai-11"></a>

**Statement.** When a program consumes model output, define the contract as a schema and enforce it mechanically. Free-text parsing of model prose couples your system to the model's formatting mood; a schema plus validation converts stochastic text into a checkable interface.

**Origin and observation.** The pattern that generated this law: a feature needed three fields, so the code contained `re.search(r"Total: \\$([\\d.]+)", text)`, a fallback `text.split("Total:")[-1]`, and eventually a third fallback. Each model update or prompt edit shifted the prose, and the regexes decayed one at a time. Teams migrating to structured output — native JSON mode, function-call/tool arguments, or a schema-validated decode — reported the same two benefits: parsing code disappeared, and failures became legible (validation errors with field names instead of "the summary looked weird"). The residual failures moved to where they belong: genuinely missing or conflicting information in the source, which the validator exposes instead of the parser silently absorbing.

**Why it works.** A schema does three jobs a prose contract cannot. It is checkable: a validator rejects malformed output at the boundary, so downstream code sees only valid shapes. It is enforceable: with structured-output APIs the decoder itself constrains generation, dramatically reducing — though not eliminating — format errors. And it is communicative: field names, types, and enums tell the model the contract precisely, which measurably improves compliance compared with describing a format in prose. The schema also becomes the single artifact that tests, evals, and docs reference, so the contract stops living in three regexes and a Slack thread.

**How to apply.**

1. Define the schema in the language your validators use (Pydantic, Zod, JSON Schema) and derive the prompt's output section from it — one source of truth, generated, not hand-copied.
2. Prefer native structured-output or tool-call mechanisms when the provider offers them; they enforce at decode time. Keep the application-side validator anyway, because the enforcement is not absolute and other code paths may bypass it.
3. Design the schema to carry uncertainty explicitly: nullable fields for absent data, an enum for decisions, and a `not_found`/`is_uncertain` field where partial evidence is normal. Do not force booleans out of ambiguity.
4. Validate types, ranges, and referential rules (cited chunk exists; date parseable; total equals sum of line items when both are present). Domain checks catch extraction nonsense that type checks miss.
5. Define the repair policy before launch: one bounded repair attempt with the validation error fed back, then a structured failure. Log repair frequency; a rising rate means the prompt or schema drifted.
6. Version schemas like prompts. Adding a required field is a breaking change for consumers; additive optional fields are the default evolution path.
7. For unions of possible shapes, model them explicitly (discriminated unions) instead of "one schema that kind of covers both".

**Good example.**

```python
from pydantic import BaseModel, Field, model_validator

class LineItem(BaseModel):
    description: str
    qty: float = Field(ge=0)
    unit_price: float = Field(ge=0)

class InvoiceExtraction(BaseModel):
    is_invoice: bool
    vendor: str | None = None
    total: float | None = Field(default=None, ge=0)
    currency: str | None = Field(default=None, pattern=r"^[A-Z]{3}$")
    due_date: str | None = None          # ISO 8601; format checked in validator
    line_items: list[LineItem] = []
    not_found_fields: list[str] = []     # explicit uncertainty channel

    @model_validator(mode="after")
    def check_totals(self):
        if self.total is not None and self.line_items:
            s = round(sum(li.qty * li.unit_price for li in self.line_items), 2)
            if abs(s - self.total) > 0.02:
                raise ValueError(f"total {self.total} != sum(items) {s}")
        return self
```

**Anti-example.**

```python
# Violates the schema law: prose contract parsed with regex fallbacks.
raw = llm.complete(f"Return the vendor, total, and due date. Use plain sentences. {text}")
vendor = (re.search(r"[Vv]endor:\\s*(.+)", raw) or [None, None])[1]
total  = re.search(r"\\$\\s*([\\d,]+\\.?\\d*)", raw)
if not total:                                      # fallback 1: split on 'Total'
    total = raw.split("Total:")[-1]
if not vendor:                                     # fallback 2: first line, apparently
    vendor = raw.splitlines()[0]
# Three parsers describe three different contracts. When the model
# switches to 'The total amount due is ...', the fallbacks diverge
# silently and a 12,000 becomes 12 in downstream code.
```

**Edge cases.**

- **Creative or prose-only features.** If a human reads the output directly, no schema is needed. The law targets programmatic consumers; the moment any code or downstream automation touches the output, schema applies.
- **Streaming UIs.** Stream prose to the interface but still validate the completed structured result where one exists; the UI tolerates text, the pipeline does not.
- **Very large schemas.** Dozens of optional fields degrade compliance; split into a two-stage extraction (coarse classification, then a focused schema per class) rather than one omnibus schema.
- **Long numeric precision.** Models are unreliable at long-digit arithmetic and copying; validate checksums and totals in code, and compute in code where the value matters.

**Common mistakes.**

| Mistake | Why it happens | Correction |
| --- | --- | --- |
| Schema described in prose only | Feels sufficient. | Generate the output section from the schema artifact itself. |
| Validation skipped because "JSON mode" | Provider enforces shape, not domain. | Keep application-side domain validation regardless. |
| Silent field coercion | Validators configured loose. | Strict mode; coercion failures are the signal you want. |
| Unversioned schema changes | Fields "just get added". | Version schemas; breaking changes go through eval + consumer review. |

**Related.** R-AI-22 (schema-first outputs), R-AI-25 (repair policy). Example file sections "structured JSON extraction with repair" and "tool schema design".

---

## 13. L-AI-12 — The Demo-Production Gap Law

<a id="l-ai-12"></a>

**Statement.** A demo proves the feature can work on chosen inputs; production requires it to work on the input distribution that actually arrives, at the failure tail, under load, with real data, and with real stakes. The gap is measured in percentiles and incident counts, never in demo impressions.

**Origin and observation.** The canonical gap story: the feature was built and tuned on twenty hand-picked documents. It was flawless. On launch week, real users pasted scanned PDFs, bilingual contracts, spreadsheets with merged cells, and a 300-page tender. Accuracy fell from the demo's "100 percent" to something the team could only describe as "sometimes right". No one had a number, because no one had measured on the real distribution. Second canonical story: the demo had one user; production had 400 concurrent users and an unbounded monthly bill, and the first cost report arrived as a surprise. Third story: the demo ran on curated data with no private fields; production introduced tenants and the first cross-tenant answer arrived as a security report. Each story is the same law: the demo's input distribution, load, data sensitivity, and stakes were all narrower than production's.

**Why it works.** A demo is optimized, deliberately or not, on a tiny slice of the input space — the inputs that motivated building the feature. Model quality is distribution-dependent: performance on the slice says almost nothing about the tail, which is where scanners, edge-case formats, adversarial users, and rare-but-critical questions live. Load changes behavior too (timeouts, queueing, provider rate limits), stakes change the cost of error, and multi-tenant data changes the security surface. The law is the AI-specialized version of the oldest production lesson — test what you will run — plus the specific warning that AI features hide their tails behind fluent output, so the tail fails gracefully-looking rather than loudly.

**How to apply.**

1. Enumerate the four dimensions of the gap at design time: input distribution (formats, languages, lengths, quality), load (rps, concurrency, spikes), data sensitivity (tenants, PII classes), and stakes (what a wrong answer costs, and to whom). Each dimension gets a production-shape test before launch.
2. Replace the demo set with a distribution set: sample real traffic (or realistic simulations of it) across the dimensions, including the ugliest 10 percent. The eval set from L-AI-04 should be drawn from this, not from the demo corpus.
3. Run the tail deliberately: scanned and OCR-degraded inputs, very long and very short inputs, mixed languages, contradictory documents, and adversarial users. Failure in the tail is normal and must be handled — reject, degrade, or route — not discovered.
4. Load-test the full pipeline including retrieval and reranking, not only the model call; AI pipelines add cache lookups and vector stores that fail differently under concurrency.
5. Do a dry-run of the cost model at production volume before launch: projected requests per day times measured per-request cost, plus a 3x surprise margin. See PR-092.
6. Rehearse the failure modes with the on-call team: what does the user see when the provider times out, when grounding fails, when the cost cap trips? A rehearsed degradation (L-AI-14) is the difference between an incident and a slow hour.
7. Plan the launch as staged exposure (shadow, canary, gradual) with abort criteria per stage — the standard rollout pattern in PR-098.7 exists precisely because the gap is quantified only under real exposure.

**Good example.**

```yaml
# production-readiness matrix, filled at the launch gate (evidence required per cell)
gap_matrix:
  input_distribution:
    real_traffic_sample: {size: 800, source: "pilot traffic, 3 tenants"}
    tail_cases: {scanned_pdfs: 40, bilingual: 25, merged_cells: 15, adversarial: 30}
    measured: {eval_pass: 0.88, tail_pass: 0.74, refusal_correct: 0.96}
  load:
    test: "200 rps sustained 30m, 2x spike 5m; includes retrieval + rerank"
    measured: {p50_s: 1.4, p95_s: 2.9, timeout_rate: 0.004}
  data_sensitivity:
    tenants_in_test: 3
    cross_tenant_leak_cases_run: 60
    pii_redaction_verified: true
  stakes:
    failure_review: "support lead signs off on 30 sampled wrong-answer cases"
cost_model:
  projected_daily_usd: 310
  surprise_margin: 3x
  cap_enforced_at: 400
```

**Anti-example.**

```text
Launch announcement (annotated): "Shipped the contract-summarizer! Accuracy: 100% in testing."
Violations of the gap law:
- "testing" = 12 documents chosen by the author (distribution: no)
- no load numbers (load: no), single tenant test data (sensitivity: no)
- no statement of what a wrong summary costs, or who reviews it (stakes: no)
- no degradation plan when OCR fails (failure handling: no)
Week 1 result: 14% of real contracts were scanned; the feature returned
"Summary unavailable" with no explanation, and support opened 90 tickets.
```

**Edge cases.**

- **Internal tools with small user counts.** Volume and load dimensions shrink, but the distribution and stakes dimensions do not: an internal finance summary that is wrong is still wrong. Scale the rigor to the stakes, not to the headcount.
- **Features whose demo IS production-shaped.** If you genuinely have the real distribution from day one (say, migrating an existing manual workflow), the gap narrows but never closes: load, multi-tenancy, and adversary exposure still change at launch.
- **Demo-to-demo drift.** Long-lived demos rot as the product evolves; treat the demo environment as a test fixture and refresh it with distribution samples, or retire it in favor of the eval suite.

**Common mistakes.**

| Mistake | Why it happens | Correction |
| --- | --- | --- |
| Accuracy reported without a distribution | The demo number is the only number available. | Report eval pass on a sampled real-distribution set, with tail results separate. |
| Load test skipped because "model APIs scale" | Provider marketing. | Load-test the whole path; your pipeline is the bottleneck, not the provider. |
| Cost projection from per-token price alone | Ignores retries, routing, cache misses. | Project from measured per-request cost at expected mix, plus margin. |
| Stakeholder review treated as sign-off on quality | Approval feels like verification. | Stakes need an explicit failure review of sampled wrong answers. |

**Related.** R-AI-39, R-AI-40 (eval basis). Law L-AI-04 (measurement), L-AI-14 (degradation). Control PR-102 (AI release management) for the staged rollout mechanics.

---

## 14. L-AI-13 — The Model-Version Drift Law

<a id="l-ai-13"></a>

**Statement.** Models are moving dependencies: providers update or retire them, outputs shift without any change on your side, and behavior can drift even under an unchanged, pinned prompt. Pin the version, re-evaluate on change, and budget for migration the way you budget for any other dependency upgrade.

**Origin and observation.** Three drift classes recur. Silent improvement: a provider updates a hosted model in place; tone, format, and instruction adherence shift; a stable prompt starts returning chattier answers, and the product's downstream parsers (in violation of L-AI-11) begin failing one by one. Deprecation: a version is retired on a date, the code path breaks, and the emergency replacement was never evaluated — the team ships whatever works first. Benchmark illusion: the team validated the new model on public benchmarks and skipped their own suite, then discovered their private-domain grounding was worse on the new version despite better public scores. In all three, the root cause was treating the model id as a constant instead of a dependency version.

**Why it works.** The model is the most consequential dependency in the stack, yet it is the one most often left unpinned because the provider controls it. Every other layer of the system — your code, your prompts, your schemas — assumes particular model behavior: format habits, refusal style, arithmetic reliability, language coverage. When the provider changes the model, the contract those layers rely on changes without a diff. Treating the model id as a versioned dependency restores the usual safety net: pin, test on change, migrate deliberately. It also reframes model choice as what it economically is — a vendor negotiation with switching costs — rather than a one-time configuration.

**How to apply.**

1. Pin the model id and version explicitly in configuration, not in library defaults. Log the resolved model version with every request so behavior can be correlated with versions later.
2. Subscribe to provider change feeds and deprecation notices; put the retirement dates of in-use versions into the dependency-tracking system you already use for libraries, with owners.
3. On any version change — forced or chosen — run the full eval suite (L-AI-04) and the adversarial set; compare per metric against the recorded baseline. No suite, no migration.
4. Maintain a migration runbook per feature: the eval command, the decision thresholds, the rollback path (the old version if still available, or the pinned fallback chain otherwise), and the named owner.
5. Before adopting a new model version for cost or capability reasons, run a dual-run comparison on the fixed set plus a real-traffic shadow for a bounded period; public benchmarks inform, the private suite decides.
6. Keep an abstraction boundary: one module owns model invocation, so a swap touches one place. This does not remove behavioral drift — that needs evals — but it removes mechanical breakage.
7. Re-run red-team and injection tests on model changes; refusal behavior is model behavior, and a security property can regress silently in an "upgrade".

**Good example.**

```yaml
# models.yaml — the model as a first-class dependency
production:
  primary: {provider: acme, model: "main-2025-09@2025-09-15", pinned: true}
  fallback_chain: ["main-2025-09@2025-06-02", "main-2024-11@2024-11-30"]
  log_resolved_version: true        # every trace records what actually served the request
watch:
  change_feeds: [acme-updates, acme-deprecations]
  retirements:
    - {model: "main-2024-11", date: 2026-01-31, owner: ai-platform, runbook: runbooks/model-migrate.md}
migration_policy:
  on_version_change: run_full_eval_suite + adversarial_set
  thresholds: {eval_pass_delta_min: -0.02, groundedness_delta_min: -0.02, refusal_pass_min: 0.95}
  shadow_period_days: 7            # dual-run on real traffic before switch
```

**Anti-example.**

```python
# Violates the model-version drift law: unpinned model, no change detection.
client = AcmeClient(model="main-latest")     # follows provider default; changes under you
resp = client.complete(PROMPT)               # same prompt, different behavior week to week
# No eval re-run on provider updates; the first signal of drift was
# downstream parsers failing (schema law violated as well) and a
# support spike. Deprecation of 'main-latest' was discovered in
# production because no one tracked the retirement date.
```

**Edge cases.**

- **"latest" aliases that promise stability.** Some providers alias stable lines; the alias can still be re-pointed. Treat the alias as the dependency and the resolution date as part of the version; log both.
- **Self-hosted models.** Drift comes from your own side: base-model swaps, quantization changes, and serving-stack updates. The same pin-and-eval discipline applies, with the extra duty of recording checkpoints and serving configs in the trace.
- **Frozen regulated environments.** Where outputs must be reproducible for audit, freeze the model, the prompt version, the retrieval index version, and the sampling settings together, and reproduce from records rather than re-generation (L-AI-05 edge case).
- **Multi-model features.** Features calling several models drift independently; track per-call versions in one trace so a mixed-version state is visible.

**Common mistakes.**

| Mistake | Why it happens | Correction |
| --- | --- | --- |
| Model id hardcoded in app code | It starts as a demo. | Configuration with pinning; invocation behind one module. |
| Public benchmarks as the migration test | They are free and flattering. | Private suite on your distribution decides; benchmarks inform. |
| Retirement dates unknown | No dependency tracking for models. | Track models as dependencies with dates and owners. |
| Drift assumed to be improvement | Changelogs read positively. | Measure your metrics; instruction adherence and grounding can drop in upgrades. |

**Related.** R-AI-51 (version pinning), R-AI-44. Control PR-097. Workflow "Prompt engineering lifecycle" (pinning step).

---

## 15. L-AI-14 — The Fallback Law

<a id="l-ai-14"></a>

**Statement.** Every AI path has a defined, tested degraded mode for when the model, retrieval, or budget is unavailable or fails validation: a cheaper model, cached results, a deterministic answer, or an explicit refusal with a human path. Degrading to silence, a raw stack trace, or an unbounded retry loop is a design failure.

**Origin and observation.** Outages teach this law efficiently. The provider had a regional incident; the product's only AI path returned a 500 page for forty minutes and support took three hundred tickets. The cost cap tripped at a traffic spike (a cap working exactly as designed); the feature had no behavior defined for that state, so requests failed rather than degraded. A retrieval outage left the RAG bot answering from parametric memory — confidently, and wrongly — because the "context empty" case had never been specified. In each case the failure of a component was survivable; the undefined behavior at the failure boundary was not.

**Why it works.** Distributed systems fail partially and often; an AI feature is a distributed system (model provider, vector store, reranker, cache, moderation service) with a stochastic component on top. Availability engineering says design for partial failure; the AI-specific part is that degradation choices are quality choices — answering without grounding, degrading to a weaker model, or refusing — and those choices must be made deliberately, because each one changes what the user experiences and what the product is liable for. A specified fallback converts a random outage into a planned quality trade; an unspecified one lets the trade be made by accident, at the worst moment, in the worst direction.

**How to apply.**

1. Enumerate the failure surfaces per feature: provider error or timeout, schema-validation failure, retrieval empty or slow, moderation reject, cost cap reached, rate limit. For each, define the degraded behavior in code, not in a comment.
2. Order fallbacks by quality retention: strong model -> small model -> cached answer -> deterministic template -> explicit refusal with human path. Not every feature needs the full chain; every feature needs the last link.
3. Make refusals useful: state what failed in user-appropriate language, what the user can do next (retry, contact support, use the manual form). A refusal is a product surface; write its copy.
4. Bound retries with backoff and a total time budget; after the budget, take the fallback. Retries that consume the user's patience before consuming the fallback are misordered.
5. Serve stale-but-labeled on retrieval failure: a cached answer with an "as of" timestamp beats an ungrounded live answer; never silently fall back to parametric memory on a grounded feature.
6. Define cap-trip behavior explicitly: which features degrade first (queue, defer, switch to cheap model), and what the user sees. Caps that only alert, without a defined runtime behavior, are alerts about incidents that are already happening.
7. Test the chain like code: fault-inject each surface (PR-091's failure-injection pattern applies), assert the user-visible result, and assert the trace records which fallback served the request.

**Good example.**

```python
FALLBACK_ORDER = ["strong", "small", "cached", "deterministic", "refuse"]

def answer(question: str, tenant: str) -> Response:
    budget = TimeBudget(total_s=8.0)
    for stage in FALLBACK_ORDER:
        try:
            if stage == "strong":
                return grounded_answer(question, tenant, model=PRIMARY, budget=budget)
            if stage == "small":
                return grounded_answer(question, tenant, model=SECONDARY, budget=budget)
            if stage == "cached":
                if hit := cache.get(f"qa:{tenant}:{norm(question)}"):
                    return labeled_stale(hit, as_of=hit.ts)       # labeled, never silent
            if stage == "deterministic":
                return template_answer(question, links=docs_links(tenant))
            return refuse(question, reason="unavailable",
                          next_step="retry in a few minutes or open a ticket")
        except (ProviderTimeout, SchemaInvalid) as e:
            trace.note(f"fallback: {stage} failed: {type(e).__name__}")
    return refuse(question, reason="unavailable", next_step="contact support")  # unreachable, but explicit
```

**Anti-example.**

```python
# Violates the fallback law: one path, no degraded mode, retries unbounded.
async def answer(q):
    while True:                                   # no budget, no cap
        try:
            return await llm.complete(prompt(q))
        except ProviderError:
            await asyncio.sleep(1)                # fixed backoff, forever
# When the provider has a regional incident, this loop runs for the
# user's request timeout, then the UI shows a raw 500. When the cost
# cap trips, the loop keeps burning the remaining budget on a dead path.
```

**Edge cases.**

- **Agent loops.** The fallback for an agent is not another agent: it is stopping at a defined step limit and returning partial results with a plan for completion. Agents degrade by reducing autonomy, not by looping longer.
- **Writes and side effects.** Degraded modes must never "just skip" a pending irreversible action: queue it for human approval instead. Fallbacks preserve the oversight law (L-AI-09).
- **Degradation storms.** When the primary fails, all traffic hits the fallback; the fallback needs its own capacity headroom and rate limiting, or the degradation becomes the outage.
- **Silent quality degradation.** Switching to a smaller model changes answer quality; label degraded answers in analytics (if not in the UI) so quality metrics do not silently absorb the mix shift.

**Common mistakes.**

| Mistake | Why it happens | Correction |
| --- | --- | --- |
| Fallback chain never tested | It is "just for outages". | Fault-inject each stage; assert user-visible behavior and trace markers. |
| Ungrounded fallback on a grounded feature | It answers, which feels better than refusing. | Never silently drop grounding; label staleness or refuse. |
| Alert-only cost caps | Caps treated as dashboards. | Define runtime behavior at cap: route down, queue, or refuse. |
| Fallback chain missing its last link | Optimism. | Explicit refusal with next steps is mandatory for every AI path. |

**Related.** R-AI-50 (bounded retries), R-AI-58 (cost cap behavior). Workflow "Adding a model fallback and cost caps" walks the implementation.

---

## 16. L-AI-15 — The Observability Law

<a id="l-ai-15"></a>

**Statement.** Every AI request produces a trace sufficient to reconstruct what happened: the prompt version, the resolved model version, the retrieved context ids, tool calls with arguments and results, validation outcomes, costs, latencies, and which fallback (if any) served the response. An AI call you cannot trace is a failure you cannot debug, an incident you cannot scope, and a quality number you cannot trust.

**Origin and observation.** Debugging sessions across dozens of AI incidents converge on the same first question: "what exactly did the model see?" Teams without traces answer with guesses; teams with traces answer in minutes. Representative cases: an agent deleted the wrong records, and without a trace there was no way to determine whether retrieval, reasoning, or the tool contract failed — with the trace, it was the tool schema accepting a list where the caller sent a string. A groundedness complaint was dismissed as model flakiness until the trace showed the reranker had dropped the gold chunk two days earlier. A cost spike was attributed to traffic growth until per-request traces showed a retry storm from one malformed input class. None of these were debuggable from logs of "the final answer"; all were debuggable from the trace of the full request path.

**Why it works.** AI systems concatenate many decision points — retrieval, ranking, prompt assembly, sampling, tool execution, validation, fallback — and each can fail independently while the final output still looks plausible. End-to-end output alone cannot localize the failure, the way a stack trace localizes an exception. A trace restores the ability to bisect: replay the same prompt version against the same context, vary one stage, and observe. Traces also make the aggregate metrics honest: quality dashboards computed only over logged requests are biased by whatever was excluded; cost per feature is knowable only if requests carry feature tags; safety review needs the evidence trail, not the output text alone. Finally, traces are the raw material for eval growth: production failures enter the eval set via the trace.

**How to apply.**

1. Define the trace schema once, centrally: request id, tenant, feature, user hash, prompt version, resolved model version, input hash and length, context chunk ids (not bodies, see L-AI-10), tool calls with args and results, validation results, fallback stage, latency, tokens in/out, and cost. Emit it from the invocation module (L-AI-13's boundary) so it is complete by construction.
2. Keep content out of the default trace; keep it reachable under access control with an explicit debug flag and short retention. The trace must be complete enough to replay without being broad enough to leak.
3. Sample content retention rather than dropping traces: trace metadata at 100 percent, bodies at a configurable percentage with ACL-gated access. Quality debugging needs bodies sometimes; the pipeline must say which requests have them.
4. Correlate across services with the request id: the retrieval service, the moderation service, and the approval queue all write to the same trace id, so a multi-hop failure reads as one story.
5. Make replay a first-class tool: from a trace id, reconstruct the exact model call (pinned prompt, pinned model, stored context) and re-run it. Replay is how eval cases are born and how drift is proven (L-AI-13).
6. Instrument the four health families per feature: quality (eval pass rate, groundedness on samples), cost (tokens and currency), latency (percentiles), and safety (refusal rate, moderation hits, approval outcomes). A dashboard missing one family hides the triangle corner you are trading (L-AI-08).
7. Alert on traces that are missing or malformed; a telemetry gap is itself an incident, because it blinds every other alert.

**Good example.**

```json
{
  "request_id": "req_01H9X4",
  "feature": "support-answers", "tenant": "t_812", "user_hash": "u_9f3",
  "prompt_version": "extract-invoice@v14",
  "model": {"requested": "main-2025-09@2025-09-15", "served": "main-2025-09@2025-09-15"},
  "retrieval": {"query": "refund window team plan", "chunk_ids": ["kb-1204-c17", "kb-1187-c03"],
                "rerank_dropped": ["kb-1204-c18"], "authz_filter": "sql_pre_rank"},
  "tools": [],
  "validation": {"schema": "Answer@v3", "ok": true, "citations_checked": 2},
  "fallback": null,
  "latency_ms": 1420, "tokens": {"in": 2840, "out": 210}, "cost_usd": 0.011,
  "content_retained": true, "content_acl": "tenant:t_812"
}
```

**Anti-example.**

```python
# Violates the observability law: only the final answer is logged.
@app.post("/answer")
async def answer(q: str):
    result = await pipeline.run(q)             # internals invisible
    log.info("answer", extra={"text": result.text})   # content without context
    return result
# When groundedness drops, no one can say whether retrieval changed,
# the prompt changed, the model changed, or traffic changed.
# The debugging session starts with "can you reproduce it?" and ends
# with "we tightened the prompt, seems better now" — unmeasured.
```

**Edge cases.**

- **Streaming responses.** Trace the assembled final output plus per-stage timings; the stream chunks themselves are rarely needed and bloat storage.
- **Multi-tenant platforms.** Traces carry tenant ids and ACL-gated content references so support tooling can audit one tenant's request without exposing others; access to cross-tenant trace search is itself privileged.
- **High-volume features.** Full traces at 100k requests per day are affordable as metadata; apply adaptive sampling for content and keep 100 percent of traces for errors, refusals, and fallbacks — the interesting classes.
- **Regulated audit.** Where decisions must be auditable, persist the trace (metadata plus referenced evidence) under retention policy as the record of what the system knew and did.

**Common mistakes.**

| Mistake | Why it happens | Correction |
| --- | --- | --- |
| Logging output only | The output is what stakeholders see. | Trace the path: versions, context ids, tools, validation, fallback. |
| Full bodies in logs by default | Debugging convenience. | Metadata default; ACL-gated content with sampling and retention. |
| Trace schema per feature | Each team invents fields. | Central schema; features add namespaced extras. |
| Metrics over logged requests only | It is the easy query. | Track logging coverage itself; biased dashboards lie quietly. |

**Related.** R-AI-36 (trace logging), R-AI-60. Reference file [agent-design-patterns.md](../references/agent-design-patterns.md), section on trace and replay design.

---

## 17. Conflicts between laws

The laws constrain each other. Resolving a conflict is not about deciding which law is wrong — none are — but about naming which law is being traded, at what margin, and who owns the trade. This section walks the recurring conflicts and gives resolution heuristics that hold up in review.

Two rules govern every resolution below:

1. **Name the trade in the artifact, not in the meeting.** The design doc or feature spec carries a line: "trading X for Y at margin Z; owner A; revisit at trigger B". Unnamed trades resurface as incidents.
2. **Resolve toward measurability.** When two laws pull in opposite directions, prefer the resolution that produces a number you can watch. Numbers turn a philosophical argument into a threshold alert.

### 17.1 Grounding vs context-window economics

<a id="171-grounding-vs-context-window-economics"></a>

**Tension.** L-AI-03 wants every factual claim backed by retrieved evidence; L-AI-07 wants fewer tokens in the window. Pushing grounding to its extreme ("retrieve everything relevant") produces stuffed contexts; pushing economy to its extreme produces starved contexts and ungrounded answers.

**Resolution heuristic.** Optimize evidence per claim, not evidence per request. Select the smallest context that covers the claims the question plausibly requires: retrieve generously, rerank, then keep chunks that rerank scores high, and measure two numbers together — cited share of context (grounding) and average evidence tokens (economy). The healthy pattern is both high: a high cited share over a small evidence set is the target state, and it is reachable with rerank and dedup rather than with stuffing. If the two numbers fight — cited share falls as evidence shrinks — the corpus chunking is wrong (chunks not self-contained), which is an L-AI-02 problem wearing a disguise.

**Worked example.** A policy bot served 12 chunks per answer with a cited share of 0.35. Reducing to 5 reranked chunks dropped groundedness; the fix was not more chunks but re-chunking by section so 4 chunks covered the question classes. Final state: 5 chunks, cited share 0.82, cost down 55 percent, groundedness up.

### 17.2 Eval-first vs delivery speed

<a id="172-eval-first-vs-delivery-speed"></a>

**Tension.** L-AI-04 says measure every change; delivery pressure says ship the prompt fix now. Under deadline, the eval suite feels like the tax.

**Resolution heuristic.** Tier the measurement to the risk of the change, never to the size of the deadline. A wording change in a low-stakes summarizer needs the 30-case smoke run (minutes). A change to refusal rules, pricing extraction, or anything with an approval gate needs the full suite plus adversarial cases (hours, parallelizable). What speed may never buy is zero measurement: the floor is one smoke run plus a logged pending-eval ticket that blocks the next unrelated change. Teams that keep a fast smoke tier discover the real problem is usually eval runtime, which is an engineering task, not a law to suspend.

**Worked example.** A team under incident pressure shipped a retrieval fix with the smoke run only, with the pending full suite ticket pinned as the next merge blocker. The full suite ran the same afternoon; it found a 3-point regression on multilingual queries, fixed before the next release. Speed bought hours, not blindness.

### 17.3 Bounded task vs product flexibility

<a id="l-ai-17-3"></a>

**Tension.** L-AI-01 wants declared inputs, outputs, tools, and stops; product wants the assistant to "just handle whatever the user asks". Strict bounding reads as rigidity in roadmap conversations.

**Resolution heuristic.** Bound the surface, route the uncertainty. One bounded feature per capability, and an explicit router or triage step that classifies the request into one of the bounded tasks — or into "outside scope" with a human path. Flexibility lives in the router growing more classes over time, not in one omnibus prompt pretending to be everything. The measurable form: scope-escape rate (requests the router sends outside declared tasks) is a product signal — if it stays high, the roadmap should add a bounded task, not loosen the boundary. This is also the honest way to say "no" to an out-of-scope request without the model improvising.

**Worked example.** A support assistant began as one unbounded prompt. Re-issued as four bounded tasks (order status, returns policy, technical triage, escalation) behind a router: refusal rate for out-of-scope fell from ambiguous improvisation to explicit handoff, and each task got its own eval set. Adding "billing disputes" later was one new bounded task, not a prompt rewrite.

### 17.4 Human oversight vs latency

<a id="174-human-oversight-vs-latency"></a>

**Tension.** L-AI-09 wants approval before consequential actions; users want the action done now. Approval queues are latency by definition.

**Resolution heuristic.** Spend latency only where the stakes are, using the blast-radius classification from L-AI-09. Irreversible and wide-blast actions take synchronous approval and the latency is the price of the action; reversible, narrow-blast actions get soft gates (batch review, sampling) and ship instantly. For genuinely time-critical actions, pre-approve bounded envelopes — declared caps, allowlisted recipients — and treat envelope breaches as gated. The review artifact is a table of actions with gate class and expected approval latency; if every row says "hard gate", latency will force someone to weaken gates under pressure, so weaken them deliberately at design time instead of chaotically at incident time.

**Worked example.** A refund agent initially gated every refund synchronously; median approval wait was 40 minutes. Re-classified: refunds under 20 dollars to verified accounts became soft-gated with 5 percent audit; refunds above the envelope stayed hard-gated. Approval volume fell 85 percent, the audit caught the same class of errors, and hard-gate latency for large refunds stayed acceptable because the queue was short.

### 17.5 Schema law vs expressiveness

<a id="175-schema-law-vs-expressiveness"></a>

**Tension.** L-AI-11 wants structured, validated output; products want rich, flexible prose — narrative summaries, explanations with tone, creative variations. Teams feel forced to choose: schema everything and produce stiff output, or free prose and lose every guarantee.

**Resolution heuristic.** Split the response into the structured core and the presented surface. The machine-checked contract covers the facts and decisions (extracted fields, chosen action, citations, confidence, flags); the human-facing prose is generated from that core and is free to be as expressive as the product needs. The prose is not unconstrained — banned content, length envelopes, and tone rules are still enforced — but its phrasing is not a contract, so no parser depends on it. This resolution also fixes review workflows: reviewers approve the structured core (diffable, testable), and prose changes ride along without re-opening the contract. Where the UI genuinely needs a free-text field to be machine-processed later, that field gets its own schema (for example, a list of claim objects with evidence ids), which is how expressive output and validation coexist.

**Worked example.** A dispute-response tool first returned free prose that an approval UI parsed with brittle heuristics. Re-issued as: structured core (decision enum, reason codes, cited evidence, amount) plus a generated letter rendered from templates with model-written connective prose. Approval UI reads the core; the letter can be rewritten freely; nothing downstream parses prose.

**Signal to watch.** If any `re` or `.split` exists on model output in the codebase, the split is leaking — some consumer is still depending on prose shape. The fix is that consumer, not a stronger regex.

### 17.6 Fallback law vs simplicity

<a id="176-fallback-law-vs-simplicity"></a>

**Tension.** L-AI-14 wants a defined degraded mode for every failure surface; simplicity — and every incident retrospective ever — says the system should have as few modes as possible. Fallback chains add states, tests, and dashboards; a young team cannot operate fifteen modes.

**Resolution heuristic.** The chain has exactly as many links as the product can justify, but the last link is non-negotiable. Every AI path ends in either a correct answer, or an explicit, useful refusal — that single rule is the simplicity-compatible core of L-AI-14. Build the intermediate links (small model, cache, template) only when the eval data shows the intermediate link's quality is acceptable for the traffic that would hit it, and test each link when you add it, not retroactively. A two-link chain (strong, refuse) that is tested beats a five-link chain that is not; a five-link chain that is tested beats a two-link chain under provider outage, which is why chains grow deliberately as the feature matures. Record the chain per feature in one place, with the alert threshold per link so operations can see which link is currently serving traffic.

**Worked example.** A summarizer launched with strong-model-plus-refusal only. After a provider outage showed refusal volume of 30 percent for an hour, the team added the cached-answer link (hit rate 22 percent) and the small-model link after measuring it on the eval set. Each addition had an owner, a test, and a dashboard line before it served traffic.

**Signal to watch.** Fallback-stage counters per feature. A stage that never fires is either dead config or an untested mode — both are findings; a stage that fires often is the new primary and should be re-evaluated as one.

### 17.7 Non-determinism vs reproducibility

<a id="177-non-determinism-vs-reproducibility"></a>

**Tension.** L-AI-05 says design for variance; regulated processes, incident reviews, and customer disputes demand reproducibility: "show me exactly what the system produced, and prove you can produce it again."

**Resolution heuristic.** Reproduce the record, never the generation. At decision time, persist the full decision record — prompt version, model version, resolved context ids, sampling settings, and the exact output. Reproducibility questions are answered by retrieving and displaying that record, which is exact by construction. Re-generation is reserved for debugging, where it is allowed to differ (and its difference is informative, not a defect). Where a stakeholder insists on re-generation matching, the honest answer is that near-tie tokens flip across runs and hardware; the record is the ground truth. This heuristic also resolves audit disputes cheaply: the record exists, is access-controlled, and includes the evidence ids, so "what did the model know at the time" has a factual answer. Seeds and deterministic decode modes can narrow variance for debugging convenience, but the design still relies on the record, because provider-side changes can alter even seeded behavior.

**Worked example.** A credit-note generator faced an audit query eight months after the fact: "why did the system compute this adjustment?" The stored record — model version, prompt version, retrieved policy chunks, output — answered it in one meeting. A re-generation attempt in the audit demo produced slightly different wording, which the record correctly framed as irrelevant: the decision was the stored one.

**Signal to watch.** Share of decisions with a complete stored record. Anything below 100 percent for actions with compliance weight is a gap to fix, because the record cannot be reconstructed after the fact.

### 17.8 Cost triangle vs observability

<a id="178-cost-triangle-vs-observability"></a>

**Tension.** L-AI-08 wants aggressive optimization of cost and latency; L-AI-15 wants complete traces on every request. Full-fidelity tracing has its own bill, and at high volume the trace storage can approach the model spend, which makes teams trim observability exactly when traffic grows.

**Resolution heuristic.** Price observability per class of request, not per request. Trace metadata at full fidelity is cheap and non-negotiable — it is the spine every alert, dashboard, and audit depends on. Full content retention is the expensive part: retain it at 100 percent for errors, refusals, fallback-served responses, moderation hits, and approval flows (the classes where debugging and audits concentrate), and at a sampling rate for ordinary successes. The sampling rate is itself a monitored knob: when an investigation needs more, raise it temporarily and say so in the incident report. This keeps the triangle math honest — observability spend is a designed line item, not an accident — while preserving the guarantee that every request, regardless of class, has its metadata spine. Storage math belongs in the feature cost model (PR-092), next to model spend, so the trade is visible at design time instead of at invoice time.

**Worked example.** A high-volume classifier at 800k requests per day spent 60 percent of its AI bill on content logging. Re-tiered: metadata always; content on 2 percent of successes and 100 percent of anomalies. Bill fell to 4 percent observability share, and the following investigation (a formatting drift) proceeded without loss because the affected class — schema failures — was retained at 100 percent.

**Signal to watch.** Observability spend as a share of feature AI spend, plus trace-completeness rate per class. Both numbers belong on the cost dashboard beside token spend, so no one "optimizes" the spine away to save money.

### 17.9 The conflict resolution protocol

<a id="179-the-conflict-resolution-protocol"></a>

When two laws pull against each other in a concrete design decision, run this protocol. It exists so that law conflicts are resolved the same way code conflicts are: explicitly, in an artifact, with an owner and a revisit trigger.

1. **Name both laws in one sentence.** "We want X (L-AI-03) but that costs Y (L-AI-07)." If you cannot name the second law, the conflict is not understood yet — keep digging until both sides have a law and a mechanism.
2. **Quantify both sides in their own metric.** Grounding has cited share and groundedness; economy has tokens and cost; latency has percentiles; oversight has gate volume and approval latency. A conflict stated only in adjectives is not yet a conflict, it is a mood.
3. **Decide which corner is flexible and write it down.** The decision line goes in the feature spec: `trade: {give_up: <law/metric>, margin: <number>, keep: <law/metric>, owner: <name>, revisit_when: <trigger>}`.
4. **Check whether the conflict dissolves structurally.** Many conflicts are artifacts of one implementation: rerank dissolves grounding-vs-economy; routing dissolves quality-vs-cost; envelopes dissolve oversight-vs-latency; the record store dissolves determinism-vs-reproducibility. Spend one design iteration looking for the structural dissolution before spending quality or money.
5. **Prefer resolutions that produce a monitored number.** Every accepted trade must add or name a metric that would detect the trade going wrong. A trade with no detection path is a bet with no alarm.
6. **Set the revisit trigger in the artifact.** "Revisit when refusal rate exceeds 5 percent", "revisit at the next provider version change", "revisit when approval queue exceeds 50 items". Triggers convert a one-time decision into a maintained one.
7. **Review accepted trades at the launch gate and quarterly.** The launch gate checklist includes a "trades declared" item; quarterly review re-quantifies both sides and confirms the trigger has not fired silently.

**Artifact template.**

```yaml
# trades.yaml (per feature, reviewed at launch gate)
- id: trade-2025-07-support-answers-01
  conflict: "L-AI-09 (human oversight) vs L-AI-08 (latency)"
  context: "Routine refunds under 20 USD to verified accounts gate too slowly for UX."
  give_up: {law: L-AI-09, metric: "share of refunds with synchronous approval", from: 1.0, to: 0.06}
  keep: {law: L-AI-09, mechanism: "hard gate above 20 USD + 5% sampled audit below"}
  detection: "audit-catch-rate dashboard; approval queue depth alert at 50"
  owner: payments-ai-oncall
  revisit_when: "audit miss rate > 0.5% over 30 days, or refund fraud incident"
```

**Common protocol mistakes.**

| Mistake | What it looks like | Correction |
| --- | --- | --- |
| Conflict resolved in a meeting only | No artifact line, no owner. | The trade line goes into the spec and trades.yaml. |
| Both sides quantified in one metric | "It saves money and is still good." | Each law keeps its own metric; compare in their own units. |
| No revisit trigger | The trade silently becomes permanent. | Every trade carries a concrete, monitored trigger. |
| Structural dissolution skipped | Straight to paying the quality cost. | One design pass for routing/envelope/rerank-style dissolutions first. |

### 17.10 Further recurring tensions

<a id="1710-further-recurring-tensions"></a>

The four worked conflicts above cover the most frequent design fights. The table below lists the remaining recurring tensions with their standard resolutions, so a reviewer can look them up quickly instead of rediscovering them. Each row names both laws, the resolution pattern, and the metric that detects the trade failing.

| Tension | The pull | Standard resolution | Detection metric |
| --- | --- | --- | --- |
| Bounding vs coverage (L-AI-01, L-AI-02) | Declared scope excludes questions users really ask. | Router over bounded tasks; out-of-scope gets a human path; scope-escape rate drives new tasks. | Scope-escape rate |
| Grounding vs freshness (L-AI-03, L-AI-02) | Newest data is least verified. | Index versioning with as-of labels; staleness flagged in answer; freshness SLO on the index. | Index staleness age |
| Evals vs cost (L-AI-04, L-AI-08) | Full suites cost tokens and time on every change. | Two-tier suites; smoke in CI, full before merge; cache eval runs per unchanged prompt+model pair. | Eval spend per merge |
| Non-determinism vs caching (L-AI-05, L-AI-08) | Cache promises sameness; model could do better on retry. | Cache keyed on prompt+model+normalized input; cache-hit answers labeled; stale entries refresh on TTL. | Cache hit rate and refresh lag |
| Context economy vs completeness (L-AI-07, L-AI-02) | Trimming context may drop the deciding fact. | Rerank-scored inclusion with coverage check; answer may request a second targeted retrieval pass. | Miss rate at low-context settings |
| Oversight vs automation volume (L-AI-09, L-AI-08) | Gates at scale drown reviewers. | Envelopes and soft gates by blast radius; sampling increases on anomaly signals only. | Gate volume vs audit catch rate |
| Leak protection vs personalization (L-AI-10, L-AI-03) | Personal context improves answers but widens exposure. | Per-user retrieval with in-query ACL; personal data never in logs; retention per class. | Cross-tenant probe pass rate |
| Schema strictness vs model freedom (L-AI-11, L-AI-05) | Validators reject plausible-but-off-format answers. | One bounded repair attempt; repair rate monitored; schema evolution additive by default. | Repair and rejection rates |
| Demo speed vs production shape (L-AI-12, L-AI-04) | Fast iteration on toy data feels productive. | From day one, evals on sampled realistic data; demo environments refreshed or retired. | Tail-case pass rate |
| Model drift vs stability (L-AI-13, L-AI-05) | Chasing the newest model vs stable behavior. | Pin + shadow-run new versions on the fixed set; switch only on measured wins. | Per-version eval deltas |
| Fallback breadth vs testability (L-AI-14, L-AI-04) | More fallback modes than tests. | Chain grows only with its fault-injection test; last link (refusal) mandatory always. | Untested-mode count |
| Observability vs privacy (L-AI-15, L-AI-10) | Debugging wants bodies; privacy wants metadata. | Metadata always; content under ACL with sampling; anomaly classes retained fully. | Trace completeness per class |

**How to use the table.** When a design review hits a tension not in sections 17.1 to 17.8, find the row here, apply the resolution pattern, and record the trade with the protocol from 17.9. If the row does not exist, run the protocol and add the row — the table is meant to grow with the same discipline as the eval set.

## 18. Quick reference

### 18.1 One-page law table

<a id="181-one-page-law-table"></a>

| ID | Law | One-line statement | First action when applying |
| --- | --- | --- | --- |
| L-AI-01 | Bounded task | Declare inputs, outputs, tools, stop conditions; enforce in code. | Write the task as a function signature. |
| L-AI-02 | Garbage in | Retrieval quality caps answer quality. | Build the retrieval eval set before tuning prompts. |
| L-AI-03 | Grounding | Factual claims need checkable sources. | Add claim-level citations validated in code. |
| L-AI-04 | Eval first | No change ships unmeasured. | Record the baseline before the next change. |
| L-AI-05 | Non-determinism | Design for output variance. | Replace exact-match checks with validators. |
| L-AI-06 | Prompt fragility | Prompts are versioned code. | Move the prompt to the repo with a version id. |
| L-AI-07 | Context economics | The window is a budget. | Budget the window in code and measure cited share. |
| L-AI-08 | Cost-latency-quality | Name the flexible corner. | Declare the triangle in the feature spec. |
| L-AI-09 | Human oversight | Irreversible actions need gates. | Classify actions by blast radius. |
| L-AI-10 | Leak | Data flows to every hop it touches. | Draw the data-flow map; filter in-query. |
| L-AI-11 | Schema | Structured output beats prose parsing. | Derive the output contract from a schema artifact. |
| L-AI-12 | Demo-production gap | Percentiles, not impressions. | Fill the gap matrix with evidence. |
| L-AI-13 | Model drift | Models are moving dependencies. | Pin the version and log the resolved one. |
| L-AI-14 | Fallback | Every path has a defined degraded mode. | Write the refusal link first. |
| L-AI-15 | Observability | Untraced calls are undebuggable. | Define the central trace schema. |

### 18.2 Violation field guide

<a id="182-violation-field-guide"></a>

Each law announces its violation with recognizable symptoms. This field guide maps symptoms back to laws so an incident starts with the right hypothesis.

**L-AI-01 — Bounded task.**
- Symptom: outputs vary in shape; users receive answers about topics the team never designed for.
- Symptom: agent runs that do not stop; tool calls nobody expected.
- Confirm by: reading the feature spec for the four declarations; they will be missing or prose-only.
- First fix: the task-bounding gate in [ai-gate-checklists.md](../checklists/ai-gate-checklists.md).

**L-AI-02 — Garbage in.**
- Symptom: "hallucinations" concentrated on one document set or topic area.
- Symptom: top real user questions have no matching chunk in the index.
- Confirm by: running the retrieval eval set; hit rate will be low where complaints cluster.
- First fix: retrieval gate checklist, section on recall spot-check.

**L-AI-03 — Grounding.**
- Symptom: customer quotes a number support cannot find in any document.
- Symptom: citations exist but point at chunks that were not in the context.
- Confirm by: sampling answers and verifying citations against the stored context ids.
- First fix: enable citation validation; reward refusal in the eval rubric.

**L-AI-04 — Eval first.**
- Symptom: regressions are discovered by users; the team argues from anecdotes.
- Symptom: nobody can say whether last week's prompt change helped.
- Confirm by: looking for a baseline record for the current production version; it will not exist.
- First fix: seed 50 real cases and record the baseline today.

**L-AI-05 — Non-determinism.**
- Symptom: flaky tests that compare model text; intermittent routing failures.
- Symptom: retries that "fix" outputs that were structurally invalid, not different.
- Confirm by: grepping for exact equality checks on model output.
- First fix: validators and closed sets with an out-of-set path.

**L-AI-06 — Prompt fragility.**
- Symptom: a wording tweak changed behavior broadly; two constraints fight in output.
- Symptom: prompt strings inline in code, no version in traces.
- Confirm by: checking whether any trace can name the prompt version that produced it.
- First fix: version the prompt, run the suite on old and new.

**L-AI-07 — Context economics.**
- Symptom: instruction adherence drops on long requests; costs scale with context stuffing.
- Symptom: near-duplicate chunks confuse citations.
- Confirm by: measuring cited share of context and average evidence tokens.
- First fix: rerank plus dedupe before assembly; budget shares per block.

**L-AI-08 — Cost-latency-quality triangle.**
- Symptom: cost or latency incident with no statement of which corner was traded.
- Symptom: model swap "for speed" that no metric confirmed.
- Confirm by: looking for the triangle declaration in the feature spec.
- First fix: write the declaration; wire the three metric families.

**L-AI-09 — Human oversight.**
- Symptom: an irreversible action executed with no approval record.
- Symptom: approval UI shows a bare yes/no with no evidence.
- Confirm by: reviewing tool metadata for gate classes; they will be missing.
- First fix: classify actions; enforce gates at execution time.

**L-AI-10 — Leak.**
- Symptom: answers quote content the requesting user cannot open.
- Symptom: raw prompts in general-purpose logs or eval sets.
- Confirm by: probing with cross-tenant and hidden-context extraction cases.
- First fix: move ACL into the retrieval query; audit the data-flow map.

**L-AI-11 — Schema law.**
- Symptom: parsing code with regex fallback chains; silent wrong fields downstream.
- Symptom: failures reported as "the answer looked weird" instead of named validation errors.
- Confirm by: searching for string surgery on model output.
- First fix: schema artifact as single source of truth; strict validation at the boundary.

**L-AI-12 — Demo-production gap.**
- Symptom: launch metrics diverge from demo claims; tail formats never tested.
- Symptom: cost at production volume is a multiple of the projection.
- Confirm by: looking for the gap matrix and the staged rollout record.
- First fix: fill the four gap dimensions with evidence before next release.

**L-AI-13 — Model drift.**
- Symptom: behavior changed with no deploy; deprecation discovered in production.
- Symptom: new model adopted on public benchmarks alone.
- Confirm by: checking whether the resolved model version is pinned and logged.
- First fix: pin, track retirement dates, run the suite on change.

**L-AI-14 — Fallback law.**
- Symptom: provider outage becomes a support incident; caps trip into raw errors.
- Symptom: grounded feature answers from memory during retrieval failure.
- Confirm by: listing defined behaviors per failure surface; most will be undefined.
- First fix: define the refusal link; fault-inject the chain.

**L-AI-15 — Observability.**
- Symptom: every debugging session starts with "can you reproduce it?".
- Symptom: dashboards cannot split cost or quality per feature.
- Confirm by: pulling one production request and trying to reconstruct the model call.
- First fix: central trace schema at the invocation module.

### 18.3 Law-to-gate and law-to-control mapping

<a id="183-law-to-gate-and-law-to-control-mapping"></a>

Laws are enforced through the gate checklists and the production controls. This mapping lets a reviewer start from either side: from a failing gate item, find the law that explains why the item exists; from a law, find where it is checked and which production control covers its operational side.

**Laws to gates** (gate IDs from [ai-gate-checklists.md](../checklists/ai-gate-checklists.md)):

| Law | Primary gate | Also checked at |
| --- | --- | --- |
| L-AI-01 Bounded task | G-02 Task bounding | G-01 Pre-flight, G-05 Agent |
| L-AI-02 Garbage in | G-03 Retrieval | G-06 Eval, G-09 Launch |
| L-AI-03 Grounding | G-03 Retrieval | G-04 Prompt, G-09 Launch |
| L-AI-04 Eval first | G-06 Eval | G-01 Pre-flight, G-09 Launch |
| L-AI-05 Non-determinism | G-06 Eval | G-02 Task bounding |
| L-AI-06 Prompt fragility | G-04 Prompt | G-06 Eval |
| L-AI-07 Context economics | G-07 Cost | G-03 Retrieval |
| L-AI-08 Cost-latency-quality | G-07 Cost | G-09 Launch |
| L-AI-09 Human oversight | G-05 Agent | G-08 Privacy, G-09 Launch |
| L-AI-10 Leak | G-08 Privacy | G-03 Retrieval, G-05 Agent |
| L-AI-11 Schema | G-02 Task bounding | G-04 Prompt, G-06 Eval |
| L-AI-12 Demo-production gap | G-01 Pre-flight | G-09 Launch |
| L-AI-13 Model drift | G-04 Prompt | G-06 Eval, G-09 Launch |
| L-AI-14 Fallback | G-07 Cost | G-09 Launch |
| L-AI-15 Observability | G-09 Launch | G-05 Agent |

**Laws to production controls** (control IDs from the PR series):

| Law | Primary control | Supporting controls |
| --- | --- | --- |
| L-AI-01 Bounded task | PR-093 (task bounding) | PR-091 |
| L-AI-02 Garbage in | PR-095 (retrieval quality) | PR-098, PR-099 |
| L-AI-03 Grounding | PR-099 (hallucination checks) | PR-095 |
| L-AI-04 Eval first | PR-098 (evals) | PR-102 |
| L-AI-05 Non-determinism | PR-098 (evals) | PR-100 (structured output) |
| L-AI-06 Prompt fragility | PR-097 (prompt versioning) | PR-098 |
| L-AI-07 Context economics | PR-092 (token costs) | PR-095 |
| L-AI-08 Cost-latency-quality | PR-092 (token costs) | PR-101 (model routing) |
| L-AI-09 Human oversight | PR-094 (human oversight) | PR-091 |
| L-AI-10 Leak | PR-096 (data protection) | PR-091 |
| L-AI-11 Schema | PR-100 (structured output) | PR-098 |
| L-AI-12 Demo-production gap | PR-102 (release management) | PR-098, PR-092 |
| L-AI-13 Model drift | PR-097 (prompt versioning) | PR-098, PR-101 |
| L-AI-14 Fallback | PR-094 (human oversight) | PR-092, PR-102 |
| L-AI-15 Observability | PR-098 (evals) | PR-092, PR-096 |

**How to use the mappings.** Gate items without a law behind them are candidates for deletion (checklist bloat); laws without a gate item are unenforced (the most dangerous state — they read well and check nowhere). Quarterly, walk this table and verify both directions still hold.

## 19. Adoption plan

<a id="19-adoption-plan"></a>

A team adopting these laws mid-flight cannot implement all fifteen at once. The plan below sequences adoption so that each phase reduces the most probable damage first and produces the artifacts the next phase needs. Time boxes are guidance for a two-pizza team with one AI feature in production; scale them, not the order.

### 19.1 Phase 0 — Make the current state visible (week 1)

1. Inventory every AI path in the product: model calls, retrieval, agents, scheduled jobs. For each, record the four bounding declarations from L-AI-01, or mark them missing.
2. Check whether the resolved model version and prompt version are logged per request (L-AI-13, L-AI-15). This single check reveals most drift and debugging blind spots.
3. List where private data enters and exits each path (L-AI-10): user input, retrieved documents, logs, caches, eval sets, third-party processors.
4. Write down, per feature, what happens today when the provider fails (L-AI-14). "Nothing is defined" is the expected and useful answer at this stage.
5. Deliverable: a one-page inventory with three columns per path — bounded yes/no, traced yes/no, defined-failure-behavior yes/no. This page is the baseline the phases below improve.

### 19.2 Phase 1 — Stop the bleeding (weeks 2-3)

1. Enforce authorization inside every retrieval query (L-AI-10). Post-filters move into the query; adversarial ACL tests are added to the eval set.
2. Add cost caps at the provider and application level with a defined cap-trip behavior (L-AI-14, L-AI-08).
3. Add the refusal link to every AI path: a useful, user-appropriate degraded mode (L-AI-14).
4. Move production prompts into the repository with version ids and owners (L-AI-06).
5. Add validation at every programmatic consumption point of model output (L-AI-11).
6. Verification: re-run the Phase 0 inventory. Bounded and traced columns improve first; that is expected.

### 19.3 Phase 2 — Make quality measurable (weeks 4-6)

1. Seed the eval set from real traffic and incidents, fifty cases minimum, versioned (L-AI-04).
2. Record baselines for every production prompt and retrieval configuration (L-AI-04, L-AI-13).
3. Split quality measurement into retrieval metrics and generation metrics (L-AI-02).
4. Add the central trace schema at the invocation boundary; replay one historical request end to end as the acceptance test (L-AI-15).
5. Build the first two gate checklists fully: retrieval gate and eval gate (G-03, G-06).
6. Deliverable: an eval run attached to the last three changes the team made, including one that reveals a regression nobody knew about. That finding is what funds the rest of the program.

### 19.4 Phase 3 — Institutionalize (weeks 7-10)

1. Complete all nine gates and wire the relevant ones into the PR template and review flow (all laws).
2. Introduce the conflict resolution protocol and the trades artifact; backfill the three trades the team already made informally (section 17.9).
3. Add the model-dependency tracking: retirement dates, owners, runbooks (L-AI-13).
4. Run a fault-injection pass over fallback chains and a red-team pass over injection and leakage (L-AI-14, L-AI-10, PR-091).
5. Quarterly cadence: trades review, law-to-gate table walk, eval set growth from incidents.
6. Deliverable: the launch gate (G-09) passes for the flagship feature with evidence, not assertions.

### 19.5 Anti-patterns in adoption

| Anti-pattern | Why it fails | Correction |
| --- | --- | --- |
| Boiling the ocean | Fifteen laws at once means none land. | Follow the phases; each phase ships artifacts. |
| Laws as a review quiz | Reviewers quiz authors on law text. | Laws land as gates, configs, and metrics — not trivia. |
| Eval set built last | Everything before it is unmeasured. | Phase 2 exists because Phase 1 buys safety but not truth. |
| No owner per law | Laws drift into essays. | Each law has an owning role in the mapping tables above. |

## 20. Operational symptom diagnostics

<a id="20-operational-symptom-diagnostics"></a>

Use this section when something is wrong in production and the on-call engineer needs the shortest path from symptom to hypothesis. Each entry gives the symptom as it appears in alerts or tickets, the laws to suspect in order, and the first diagnostic action with its verification. The entries are deliberately operational; the field guide in 18.2 covers the same ground from the design-review side.

**Symptom 1 — Answers quote documents the user cannot open.**
- Suspect: L-AI-10 first, L-AI-01 second.
- First action: run the cross-tenant probe case set against the current index and the live endpoint.
- Verify: probes fail closed; retrieval logs show the ACL predicate in every query.

**Symptom 2 — Groundedness score dropped over two weeks with no deploy.**
- Suspect: L-AI-13 first, L-AI-02 second.
- First action: compare resolved model versions in traces across the drop window; diff provider change feeds.
- Verify: replay ten failed requests on the old and new model versions and record the delta.

**Symptom 3 — Cost doubled overnight.**
- Suspect: L-AI-08 first, L-AI-07 second, L-AI-05 third.
- First action: split cost by feature and by token class in traces; look for retry storms and context growth.
- Verify: one class explains the jump; the fix targets that class, not the whole budget.

**Symptom 4 — Latency p95 breached after a model upgrade.**
- Suspect: L-AI-08 first, L-AI-13 second.
- First action: compare latency percentiles per model version and per routing class.
- Verify: routing table updated; hard traffic class still on the model that meets the latency floor.

**Symptom 5 — Users report the bot "makes things up".**
- Suspect: L-AI-02 first, L-AI-03 second.
- First action: reproduce five reported cases with traces; check whether the gold chunk was retrieved at all.
- Verify: retrieval hit rate on those query classes; fix retrieval before touching the prompt.

**Symptom 6 — Citations render but point nowhere.**
- Suspect: L-AI-03 first, L-AI-15 second.
- First action: validate citations against the stored context ids for the failing requests.
- Verify: validator enabled; hallucinated-citation counter at zero after the fix.

**Symptom 7 — Agent ran for twenty minutes and stopped on its own.**
- Suspect: L-AI-01 first (missing stop conditions), L-AI-14 second.
- First action: read the trace for the loop: steps taken, tools called, budgets consumed.
- Verify: step and time limits exist in config; the escalation path fired.

**Symptom 8 — Agent performed an action nobody approved.**
- Suspect: L-AI-09 first, L-AI-01 second.
- First action: check the tool's gate class metadata and the execution-time enforcement.
- Verify: the action now fails closed without an approval record; add the case to the eval set.

**Symptom 9 — Extraction fields intermittently empty.**
- Suspect: L-AI-11 first, L-AI-02 second.
- First action: look at validation failures by field and by input class; check whether the source documents contain the data.
- Verify: field-level F1 on the eval set; repair rate trend after the schema fix.

**Symptom 10 — Parser errors rose after a "harmless" prompt edit.**
- Suspect: L-AI-06 first, L-AI-11 second.
- First action: diff the prompt versions and run the smoke eval set on both.
- Verify: new version passes; the edit is recorded in the changelog with its deltas.

**Symptom 11 — The same question gives different answers to different users.**
- Suspect: L-AI-05 first, L-AI-10 second (different retrieved context per user).
- First action: compare traces across the differing answers: context ids, prompt versions, model versions.
- Verify: differences are explainable by declared variance or declared personalization, not by accident.

**Symptom 12 — Support tickets spike with "it stopped working".**
- Suspect: L-AI-14 first.
- First action: check provider status, cap state, and fallback counters for the window.
- Verify: degraded modes served traffic; refusal copy told users what to do; no raw errors surfaced.

**Symptom 13 — Cap tripped and the feature went dark instead of degrading.**
- Suspect: L-AI-14 first, L-AI-08 second.
- First action: read the cap-trip handler; it either does not exist or only alerts.
- Verify: cap-trip behavior defined in code; load-tested once; alert links to the runbook.

**Symptom 14 — Retrieval returns mostly irrelevant chunks for some query classes.**
- Suspect: L-AI-02 first, L-AI-07 second.
- First action: run the retrieval eval set sliced by query class; inspect the worst class.
- Verify: query rewriting or hybrid search lifts that class without hurting others.

**Symptom 15 — Answers contradict each other across a conversation.**
- Suspect: L-AI-07 first (history compaction lost a decision), L-AI-03 second.
- First action: inspect the compacted history in the trace for the later turn.
- Verify: compaction preserves decisions and constraints; contradiction cases added to evals.

**Symptom 16 — Approvals queue grew until reviewers rubber-stamped.**
- Suspect: L-AI-09 first.
- First action: measure gate volume by class and the approval latency distribution.
- Verify: blast-radius classes rebalanced; envelopes cover the routine mass.

**Symptom 17 — Dashboards disagree about quality.**
- Suspect: L-AI-15 first (coverage bias), L-AI-04 second (grader drift).
- First action: check logging coverage per class; check grader versions across the disagreeing dashboards.
- Verify: one metric definition wins; the loser is removed or renamed, not left to confuse.

**Symptom 18 — New model "felt better" but complaints rose.**
- Suspect: L-AI-04 first (no fixed-set comparison), L-AI-12 second.
- First action: run the fixed eval set on old and new; sample ten real complaints and trace them.
- Verify: adoption decisions reference the private suite, not impressions.

**Symptom 19 — Traces exist but debugging still takes days.**
- Suspect: L-AI-15 first (metadata without content or replay), L-AI-13 second.
- First action: attempt a replay from one trace; note every missing field.
- Verify: replay completes; missing fields added to the central schema.

**Symptom 20 — Everything above is fine but users churn anyway.**
- Suspect: L-AI-12 first — the feature may be measured, safe, and still not valuable.
- First action: revisit the product task statement and the value metric; laws keep a feature operable, not lovable.
- Verify: the feature has a declared user outcome metric beside the engineering metrics.

## 21. Glossary

<a id="21-glossary"></a>

Terms used across the laws, defined once so the laws stay short.

- **Blast radius.** The scope of harm if an action is wrong: one user, one tenant, the company, the public. Drives gate classes under L-AI-09.
- **Cited share.** Fraction of provided evidence tokens that the answer actually cites. Health metric for context economy (L-AI-07) and grounding (L-AI-03).
- **Envelope.** A pre-approved bounded space (amount caps, allowlisted recipients) inside which an agent may act without per-action approval. L-AI-09 edge-case tool.
- **Fallback chain.** Ordered degraded modes for one AI path, ending in an explicit refusal. L-AI-14.
- **Gate class.** Per-action classification: none, soft (post-hoc review), hard (pre-approval), blocked. Encoded as tool metadata. L-AI-09.
- **Gap matrix.** Launch-gate artifact scoring the demo-production gap across input distribution, load, sensitivity, and stakes. L-AI-12.
- **Gold chunk.** The retrieved chunk an eval case declares to contain the answer. Basis of retrieval hit-rate metrics. L-AI-02.
- **Groundedness.** Degree to which answer claims are supported by provided evidence, measured by graders and citation checks. L-AI-03.
- **Hard gate.** Approval required before execution; enforced at execution time, not in the UI. L-AI-09.
- **HyDE-style rewriting.** Query rewriting via a hypothetical answer document, compared against the real query for recall gains. L-AI-02.
- **Out-of-set path.** Declared behavior when the model returns a value outside the allowed enum. The non-determinism law's escape hatch. L-AI-05.
- **Post-filtering.** Applying ACLs after top-k retrieval; leaks and misses. Forbidden in favor of in-query filtering. L-AI-10.
- **Record.** The persisted decision artifact (versions, context, output) that satisfies audit reproducibility without re-generation. L-AI-05, L-AI-15.
- **Repair attempt.** One bounded retry that feeds a validation error back to the model. Capped and monitored under L-AI-11.
- **Rerank.** A scoring model that reorders retrieved candidates by true relevance, enabling small high-quality contexts. L-AI-07.
- **Scope-escape rate.** Share of requests routed outside declared tasks. Product signal for bounding (L-AI-01) and roadmap.
- **Shadow run.** Serving real traffic to a candidate version in parallel without user exposure, for comparison. L-AI-13.
- **Soft gate.** Post-hoc sampled review for reversible, narrow-blast actions. L-AI-09.
- **Trace spine.** The metadata every request carries: versions, ids, costs, latencies, validation, fallback stage. L-AI-15.
- **Trade artifact.** The written record of a law conflict resolution: sides, margins, owner, revisit trigger. Section 17.9.

## 22. Review recipes: laws in combination

<a id="22-review-recipes-laws-in-combination"></a>

Real reviews rarely exercise one law at a time. These five recipes walk through the most common review situations and show which laws combine, in which order, and what the reviewer should demand at each step. Each recipe is short enough to run as a live checklist during a design or launch review.

### 22.1 Recipe: RAG feature launch review

1. **Pre-flight (L-AI-01, L-AI-12).** Ask for the function signature of the feature: inputs, output schema, refusal conditions. Ask which user questions it will refuse. If the answer is "everything", the review stops here.
2. **Retrieval (L-AI-02, L-AI-10).** Ask for the retrieval eval set and its hit rate by query class. Ask where the ACL predicate runs: it must be in the query, not after top-k. Demand the cross-tenant probe results.
3. **Generation (L-AI-03, L-AI-11, L-AI-06).** Ask for one sample answer with citations resolved against the stored context ids. Ask which schema validates the output and who owns its version.
4. **Economics (L-AI-07, L-AI-08).** Ask for cited share, average evidence tokens, cost per answer at projected volume, and the triangle declaration naming the flexible corner.
5. **Operations (L-AI-14, L-AI-15).** Ask what the user sees when retrieval is empty, when the provider times out, and when the cap trips. Ask to see one trace and one replay.
6. **Verdict.** The feature launches when every step produced an artifact, not an assurance. Missing artifacts become gate items with owners and dates.

### 22.2 Recipe: agent launch review

1. **Boundary (L-AI-01).** Ask for the goal statement, the tool allowlist with scopes, and the stop conditions: step limit, time limit, retry limit, and the escalation state. An agent without a written stop condition does not pass.
2. **Oversight (L-AI-09).** Walk the tool list and classify each by blast radius and reversibility. Demand the gate class in tool metadata and the execution-time enforcement proof.
3. **Error behavior (L-AI-14, L-AI-05).** Ask what happens when a tool fails mid-plan, when the model returns an invalid tool call, and when the step budget trips. The answers must name the degraded state, not "it retries".
4. **Data (L-AI-10).** Ask which private data enters the loop, where the loop logs it, and what leaves the loop toward third-party tools. Demand the data-flow map.
5. **Evidence (L-AI-15, L-AI-04).** Ask for one full trace of a real run and for the trajectory eval results: how are steps scored, what is the pass threshold, what was the baseline.
6. **Verdict.** Autonomy is granted by the allowlist and the envelopes, not by the prompt. Review the autonomy surface, then trust the loop to fill it.

### 22.3 Recipe: cost-cutting review

1. **Declare (L-AI-08).** Ask which corner is being traded. If the proposal says "no quality impact", require the fixed-set comparison that will prove it (L-AI-04).
2. **Waste first (L-AI-07, L-AI-05).** Before touching model choice, ask for cache hit rate, retry rates, near-duplicate context share, and cited share. Most real savings hide here.
3. **Route (L-AI-08).** If routing is proposed, demand the hard-case eval set for the router and the misroute metric. A router validated only on easy traffic sells quality silently.
4. **Caps (L-AI-14).** Ask what happens at the cap: which features degrade first, what users see, and who is paged.
5. **Verify (L-AI-04, L-AI-15).** Require before/after on the fixed set, per-metric, plus per-feature cost dashboards so the saving and the cost land in the same report.
6. **Verdict.** A cost cut that cannot name its flexible corner, its router validation, and its cap behavior is a quality regression with good PR.

### 22.4 Recipe: incident review for a wrong answer

1. **Reconstruct (L-AI-15, L-AI-05).** Pull the trace: prompt version, model version, context ids, validation results, fallback stage. If any is missing, the incident grows a second finding: observability.
2. **Localize (L-AI-02, L-AI-03, L-AI-06).** Check in order: was the evidence retrieved (retrieval), was the claim cited and supported (grounding), did the prompt instruct correctly (fragility).
3. **Classify the stakes (L-AI-09, L-AI-12).** Was the output consumed directly by users or by a consequential action? Was the failure class covered in the launch gap matrix?
4. **Fix at the layer found.** Retrieval miss fixes retrieval; unsupported claim fixes grounding policy or refusal rules; instruction failure fixes the prompt via the eval loop, never by hand-tuning in production.
5. **Feed the set (L-AI-04).** Add the failing case to the eval set within days, with the grader that would have caught it.
6. **Verdict.** The incident closes when the case is in the set, the layer is fixed, and the missing trace fields (if any) are in the schema.

### 22.5 Recipe: model migration review

1. **Pin and baseline (L-AI-13, L-AI-04).** Confirm the current version is pinned and the baseline run is recorded. No baseline, no migration — reschedule it.
2. **Private suite decides (L-AI-04, L-AI-12).** Run the fixed set and the adversarial set on the candidate. Public benchmarks may inform the shortlist; they never justify the switch.
3. **Security re-run (L-AI-10, PR-091).** Refusal behavior is model behavior. Re-run injection and leakage probes; a security regression blocks the migration regardless of quality wins.
4. **Shadow (L-AI-08, L-AI-13).** Run the candidate on real traffic in shadow for a bounded period; compare latency and cost percentiles alongside quality.
5. **Rollback (L-AI-14).** Confirm the old version remains available for the rollback window and the fallback chain covers the transition.
6. **Verdict.** The migration is a dependency upgrade: measured, staged, reversible, and owned.

## 23. Change log and maintenance

<a id="23-change-log-and-maintenance"></a>

| Version | Change | Trigger |
| --- | --- | --- |
| 1.0 | Initial fifteen laws with conflicts section, quick reference, adoption plan, diagnostics, glossary, recipes. | Skill knowledge base expansion, task 3-c. |

Maintenance rules:

1. A law changes only when a recurring observation across multiple teams contradicts its statement; single incidents produce edge-case notes, not law edits.
2. New laws are appended with the next free ID; existing IDs never change meaning, matching the ID discipline used by the rules catalog and the PR controls.
3. The conflict table (17.10) grows whenever a review hits a tension not yet listed; the row is added in the same change that resolves the review.
4. The mapping tables in 18.3 are verified quarterly against the gate checklists and the PR controls, both directions.
5. Symptom entries in section 20 retire when the underlying failure class stops appearing in incidents for four consecutive quarters; retired entries move to the change log, keeping the diagnostics list sharp.

## 24. Cross references and closing

<a id="24-cross-references-and-closing"></a>

Where to go next from this file:

- To turn a law into enforceable requirements, read the rule catalog: [ai-rule-catalog.md](../rules/ai-rule-catalog.md). Rules R-AI-01 to R-AI-60 carry MUST/SHOULD language, verification methods, and snippets keyed to the same topics as the laws.
- To execute a law end to end, read the workflows: [ai-feature-workflows.md](../workflows/ai-feature-workflows.md). Each workflow cites the laws it implements at each step.
- To see the laws violated and fixed in code, read the annotated examples: [prompt-and-rag-examples.md](../examples/prompt-and-rag-examples.md). Every BAD/GOOD pair names the laws at stake.
- To check a feature against the laws before launch, use the gates: [ai-gate-checklists.md](../checklists/ai-gate-checklists.md). Gate items cite laws and rules.
- For short, operational answers, use the FAQ: [faq/ai-faq.md](../faq/ai-faq.md). Its troubleshooting answers link back to the laws.
- For deep agent architecture, read the reference: [references/agent-design-patterns.md](../references/agent-design-patterns.md), which implements L-AI-01, L-AI-05, L-AI-09, L-AI-14, and L-AI-15 in detail.
- For the operational control layer (rollouts, SLOs, compliance mapping), continue into the PR series: [ai-production-controls-part-01.md](../checklists/ai-production-controls-part-01.md) and [part 2](../checklists/ai-production-controls-part-02.md).
- For skill-card summaries of the same domains, see [ai-engineering-skills.md](../rules/ai-engineering-skills.md), SK-57 through SK-62.

Closing note. The fifteen laws compress into three sentences. Bound everything the model touches, and enforce the bounds in code (L-AI-01, L-AI-10, L-AI-11). Measure before you change, and expect the parts you did not change to move anyway (L-AI-02, L-AI-04, L-AI-05, L-AI-06, L-AI-13, L-AI-15). Spend attention, money, and human judgment where they buy the most reliability, and define in advance what happens when any of them runs out (L-AI-07, L-AI-08, L-AI-09, L-AI-12, L-AI-14). Everything else in the skill is machinery for these three sentences.

## 25. More review recipes

<a id="25-more-review-recipes"></a>

### 25.1 Recipe: new AI feature from zero

1. **Interrogate the task (L-AI-01, L-AI-12).** Write the one-sentence user outcome and the function signature before any model call exists. List the three cheapest deterministic alternatives and say why each fails; "AI is faster to build" is not a reason, it is a debt.
2. **Choose the pattern (L-AI-01, L-AI-08).** Deterministic logic, retrieval, generation, or agent. The choice is a written decision with the triangle pre-declared: which corner is fixed, which is flexible.
3. **Bound before building (L-AI-01, L-AI-10, L-AI-11).** Define the schema, the tool allowlist (empty is a valid answer), the refusal conditions, and the data-flow map with its authorization points. No model call ships without these four artifacts.
4. **Instrument from the first request (L-AI-15).** The invocation module, trace schema, and cost accounting exist before the feature works, not after it breaks.
5. **Evaluate from the first week (L-AI-04, L-AI-02).** The eval set starts at twenty realistic cases and grows daily with real traffic. The retrieval eval set exists before the generation prompt is tuned.
6. **Gate the consequential parts (L-AI-09).** Any action that is irreversible or wide-blast is a hard gate on day one, including in the demo. Demos with ungated side effects are how ungated production happens.
7. **Rehearse degradation (L-AI-14, L-AI-05).** Fault-inject the provider, the retriever, and the validator before the first external user. The refusal path is written copy, reviewed like UI.
8. **Launch staged (L-AI-12).** Shadow, canary, gradual, with abort criteria written in the gap matrix. The demo environment is retired or refreshed at launch, not left to rot.

**Verification.** The feature's first launch review walks this list; each step produces an artifact. The artifacts are the review, not slides about the artifacts.

### 25.2 Recipe: audit of an inherited AI system

1. **Map before judging (L-AI-15, L-AI-10).** Reconstruct the data-flow map from code and configs: every model call, retrieval path, log sink, cache, and third party. Unlisted hops are the first findings.
2. **Find the unstated bounds (L-AI-01).** For each path, try to state its inputs, outputs, tools, and stop conditions from the code alone. Failure to state them is finding one.
3. **Probe the boundaries (L-AI-10, PR-091).** Run cross-tenant probes, hidden-context extraction, and injection cases. Findings here outrank quality findings.
4. **Measure the present (L-AI-04, L-AI-02).** Build a fifty-case eval set from logs and support tickets; record the baseline of what exists today. The number will be uncomfortable; it is the point.
5. **Check the economics (L-AI-07, L-AI-08).** Compute cost per request per feature from traces or billing; find stuffing, retry storms, and cache-less repetition.
6. **Assess the failure behavior (L-AI-14, L-AI-13).** For each path, answer: what happens when the provider fails, when the cap trips, when the provider changes the model. Missing answers are findings.
7. **Report as laws, not lectures.** The audit output is a table: law, current state, evidence, first fix, owner. Teams accept specific gaps; they resist generic advice.
8. **Sequence the fixes.** Use the adoption plan in section 19: bleeding first (authz, caps, refusal), measurement second, institutionalization third.

**Verification.** The audit closes when the inventory from Phase 0 of the adoption plan exists for the inherited system and the top three findings have owners and dates.

## 26. Reading paths by role

<a id="26-reading-paths-by-role"></a>

Different roles meet the laws at different moments. These paths keep each reading short and relevant.

**Product managers.**
- Read section 1, then L-AI-01, L-AI-08, L-AI-09, L-AI-12. These govern what you can promise and what must be declared.
- Read the recipes 22.1 and 25.1 to know what you will be asked at reviews.
- Your artifacts: the task statement, the triangle declaration, and the stakes classification. If you cannot produce them, the feature is not ready for design review.

**Engineers building the feature.**
- Read all fifteen laws once; then work from the rules catalog, which operationalizes them.
- L-AI-02, L-AI-03, L-AI-05, L-AI-06, L-AI-07, L-AI-11 are the daily companions; the workflows file shows each one as steps.
- Your artifacts: the schema, the versioned prompts, the trace schema, the eval runs.

**Reviewers.**
- Read section 17 (conflicts) and the recipes in 22 and 25; most review value comes from catching unnamed trades and missing artifacts.
- Keep the one-page law table (18.1) and the field guide (18.2) open during reviews.
- Your artifact: the review verdict naming the laws satisfied, the laws traded, and the gates still open.

**Operators and on-call.**
- Read section 20 (diagnostics) end to end; it is written for your worst hour.
- Then L-AI-14 and L-AI-15 in full, plus the fallback workflow.
- Your artifacts: the runbooks that the alerts link to, and the fault-injection evidence for every fallback stage.

**Security and privacy reviewers.**
- Read L-AI-10 first and last; then L-AI-09, L-AI-15, and the PR-091 and PR-096 controls.
- Your artifacts: the data-flow map review, the probe results, and the retention schedule.

**Leadership.**
- Read section 19 (adoption plan) and the conflict protocol (17.9). These tell you what to fund and in which order.
- The single most useful question you can ask a team: "what is your baseline, and when did you last measure against it?"

## Appendix A. Law-to-rule index

<a id="appendix-a-law-to-rule-index"></a>

Each law maps to the rules in [ai-rule-catalog.md](../rules/ai-rule-catalog.md) that enforce it. Use this index to move from principle to requirement.

| Law | Rules | Coverage note |
| --- | --- | --- |
| L-AI-01 Bounded task | R-AI-01 to R-AI-08 | Full: inputs, outputs, tools, stops, refusals. |
| L-AI-02 Garbage in | R-AI-09 to R-AI-13, R-AI-16 to R-AI-18 | Full: corpus, chunking, rewriting, hybrid, rerank. |
| L-AI-03 Grounding | R-AI-14, R-AI-15 | Full: citations presence and validation. |
| L-AI-04 Eval first | R-AI-39 to R-AI-43 | Full: set, baseline, graders, gates, growth. |
| L-AI-05 Non-determinism | R-AI-24, R-AI-44 | Partial: validation and eval variance; the rest lives in workflows. |
| L-AI-06 Prompt fragility | R-AI-19 to R-AI-23, R-AI-45 | Full: versioning, structure, priority, few-shots. |
| L-AI-07 Context economics | R-AI-16, R-AI-17, R-AI-48 | Partial with workflow support. |
| L-AI-08 Cost-latency-quality | R-AI-47 to R-AI-52 | Full: routing, caching, caps, budgets. |
| L-AI-09 Human oversight | R-AI-33 to R-AI-35 | Full: gates, blast radius, envelopes. |
| L-AI-10 Leak | R-AI-53 to R-AI-59 | Full: authz, redaction, logging, retention, isolation. |
| L-AI-11 Schema | R-AI-22, R-AI-24, R-AI-25 | Full: schema-first, validation, repair. |
| L-AI-12 Demo-production gap | R-AI-40, R-AI-41 | Partial: launch gate carries the matrix. |
| L-AI-13 Model drift | R-AI-51, R-AI-44 | Full: pinning, drift detection, migration. |
| L-AI-14 Fallback | R-AI-50, R-AI-58 | Partial with workflow support. |
| L-AI-15 Observability | R-AI-36, R-AI-60 | Full: traces and telemetry completeness. |

## Appendix B. Common questions about the laws

<a id="appendix-b-common-questions-about-the-laws"></a>

**B1. Are these laws vendor-neutral?**
Yes by construction. Each law was checked against hosted-provider, self-hosted, and local-model setups. Vendor-specific behaviors (exact sampling guarantees, structured-output enforcement levels) are treated as optional strengthenings: where a vendor offers more, use it; where not, the law's default holds.

**B2. Do the laws apply to small internal tools?**
The laws apply; the ceremony scales. A five-user internal tool still needs bounds, validation, refusal paths, and measurement — the adoption plan phases simply run faster and the evidence can be lighter. The stake dimension (L-AI-12) is what typically keeps the rigor high even at small volume.

**B3. Which law is most often skipped, and what does it cost?**
Eval-first (L-AI-04) is the most skipped and the most expensive to skip, because it is the only law that makes all other regressions visible. Skipping it converts every other violation into a delayed discovery.

**B4. Can a law be temporarily suspended?**
Laws are traded, not suspended. The conflict protocol (17.9) records what is being given up, at what margin, with which detection metric and revisit trigger. "We are skipping evals for this sprint" is a trade artifact with an owner and a date, or it is a violation.

**B5. What if two teams disagree about a trade?**
The trade artifact decides, because it names the metric and the owner. If the artifact does not exist, the disagreement is a signal that the trade was never made deliberately; run the protocol before continuing the argument.

**B6. How do the laws relate to the PR controls and SK skills?**
Laws are the physics, rules are the requirements, gates are the checks, controls (PR series) are the operational implementations, and skill cards (SK series) are the teaching summaries. The mapping tables in 18.3 connect laws to both layers.

**B7. A model release makes one law look obsolete. Do we rewrite?**
No. Laws describe failure mechanics that survive releases; the model that "solves" grounding still produces confident errors on missing evidence, just less often. Record the improved baseline, keep the law, and tighten the thresholds.

**B8. Should the laws be shown to stakeholders outside engineering?**
Sections 18.1 and 26 are written to be shareable. The full file is engineering-facing; stakeholders get the one-page table plus the specific trade artifacts that concern them.

**B9. How do I cite a law in a PR comment or ticket?**
Use the ID and the short name: "violates L-AI-10 (leak): ACL applied after top-k". The field guide (18.2) and glossary (21) resolve the rest for the reader.

**B10. Where do new laws come from?**
From repeated, cross-team observation recorded in incident reviews. A candidate law needs the three tests in section 1 (observation, model-independence, actionability) plus a review by the owners of the adjacent laws, because most candidates are edge cases of existing laws rather than new ones.

## Appendix C. One-line law statements for checklists

<a id="appendix-c-one-line-law-statements"></a>

For embedding into PR templates, gate items, and review tools:

- L-AI-01: The task is bounded and the bounds are enforced in code.
- L-AI-02: Retrieval quality caps answer quality; measure retrieval separately.
- L-AI-03: Factual claims carry checkable citations, validated mechanically.
- L-AI-04: No change ships without a fixed-set comparison against a baseline.
- L-AI-05: Output variance is designed for, not hoped away.
- L-AI-06: Prompts are versioned, structured, and eval-backed artifacts.
- L-AI-07: The context window is budgeted; selection beats stuffing.
- L-AI-08: One corner of cost, latency, and quality is declared flexible.
- L-AI-09: Irreversible or wide-blast actions gate on a human before execution.
- L-AI-10: Authorization filters run inside retrieval; data flows are mapped and audited.
- L-AI-11: Programmatic consumers validate schemas, never parse prose.
- L-AI-12: Production readiness is evidenced in percentiles, not demo impressions.
- L-AI-13: Model versions are pinned, tracked, and re-evaluated on change.
- L-AI-14: Every AI path ends in a defined degraded mode, ultimately a useful refusal.
- L-AI-15: Every request leaves a trace that supports replay and audit.

## Appendix D. Violation catchers

<a id="appendix-d-violation-catchers"></a>

For each law: the artifact whose absence is the typical first violation, and the tool or gate that catches it mechanically. Use this table when wiring laws into CI and review automation, so enforcement does not depend on memory.

| Law | Typical first violation artifact | What catches it |
| --- | --- | --- |
| L-AI-01 | Missing bounding declarations in the feature spec | Task bounding gate (G-02) item checklist |
| L-AI-02 | No retrieval eval set | Retrieval gate (G-03) recall spot-check; CI retrieval metrics |
| L-AI-03 | Citations rendered but unvalidated | Citation validator in the response path; eval groundedness grader |
| L-AI-04 | No baseline record for current version | Eval gate (G-06); merge requirement in CI |
| L-AI-05 | Exact-match checks on model output | Code search for equality on model text; eval variance runs |
| L-AI-06 | Inline prompt strings in application code | Lint rule and repo search; trace must carry prompt version |
| L-AI-07 | Top-k stuffing without rerank or budget | Context budget check in the assembly module; cost dashboard |
| L-AI-08 | No triangle declaration in the spec | Launch gate (G-09) review item |
| L-AI-09 | Tools without gate-class metadata | Agent gate (G-05); execution-time enforcement test |
| L-AI-10 | ACL applied after top-k | Retrieval gate (G-03); cross-tenant probe suite |
| L-AI-11 | Regex parsing of model output | Code search for string surgery; schema validator at boundary |
| L-AI-12 | Launch without gap matrix evidence | Launch gate (G-09) evidence requirement |
| L-AI-13 | Unpinned model id in code | Config review; resolved-version logging in traces |
| L-AI-14 | Undefined cap-trip or provider-failure behavior | Fault-injection suite; fallback stage counters |
| L-AI-15 | Requests without complete trace spine | Telemetry completeness alert; replay acceptance test |

## Appendix E. Implementation checklist for this file

<a id="appendix-e-implementation-checklist-for-this-file"></a>

For the maintainer of the laws file, to keep it alive rather than laminated:

- [ ] Every law has statement, origin, mechanism, application steps, good and anti examples, edge cases, and mistakes.
- [ ] Law IDs are stable; section numbers may move but IDs never change meaning.
- [ ] The conflict table (17.10) has been reviewed against the last quarter's design reviews and extended if needed.
- [ ] The mapping tables in 18.3 were verified in both directions against gates and PR controls.
- [ ] Symptom entries in section 20 were compared against recent incidents; stale entries retired with a change-log row.
- [ ] The recipes in 22 and 25 were used in at least one review since the last maintenance pass.
- [ ] New laws were proposed through the three tests in section 1 and reviewed by adjacent-law owners.
- [ ] Cross-file links (rules, workflows, examples, gates, FAQ, reference) resolve and the referenced IDs exist.
- [ ] No paragraph duplicates content that lives in another knowledge-base file; overlapping topics link instead of repeat.
- [ ] The change log in section 23 has a row for this maintenance pass.

## Appendix F. PR-review quick scan

<a id="appendix-f-pr-review-quick-scan"></a>

A fifteen-point scan for reviewers of AI pull requests, one point per law. Each point is phrased as a question the reviewer can answer from the diff alone; if the answer is no, the field guide (18.2) names the follow-up.

1. Does the diff declare or tighten bounds (inputs, outputs, tools, stops), or does it quietly widen them?
2. If retrieval changed, does the PR include retrieval-metric results on the fixed set?
3. Do new factual outputs carry validated citations?
4. Is there a baseline comparison for the change, per metric, not averaged?
5. Are new output consumers validator-guarded rather than string-parsed?
6. Are retry paths bounded and variance-aware?
7. Are prompt changes versioned with a changelog line and eval deltas?
8. Is the context assembly budgeted, deduped, and rerank-ordered?
9. Does the PR name the flexible corner if it moves cost, latency, or quality?
10. Do new side-effecting tools carry gate classes enforced at execution time?
11. Does any new data flow lack an authorization point or a retention rule?
12. Is the demo evidence supported by distribution-shaped evidence?
13. Is the model id pinned, and is the resolved version logged?
14. Does the degraded path exist for each new failure surface, ending in a useful refusal?
15. Do new requests emit the full trace spine, including feature and tenant tags?

**Usage note.** The scan takes about ten minutes on a focused diff. Points 10, 11, and 15 are blocking in every review; the others block only when the diff touches their domain. Reviewers record scan results in the PR description so the launch gate can reference them as evidence rather than re-deriving them.


**Compatibility note.** The scan mirrors the gate checklists but is intentionally lighter; where a scan point and a gate item disagree after a maintenance pass, the gate item wins, and this section is corrected in the same maintenance pass. Teams using automated PR templates may replace points with links to the corresponding rule IDs from Appendix A, keeping the review comment machine-checkable while the laws remain the shared vocabulary behind every check.

**Scan discipline.**

- Run the full scan on any diff that touches prompts, retrieval, tools, or data flows; run the blocking subset on everything else.
- Record results as `law-id: pass | fail | n-a` in the PR body so the launch gate can aggregate them.
- A `fail` requires either a fix in the same PR or a linked trade artifact from section 17.9; silent fails are review defects.
- Reviewers retire or sharpen scan points through the maintenance process in section 23, not ad hoc, so the scan stays aligned with the gates.

## Appendix G. Law-to-workflow index

<a id="appendix-g-law-to-workflow-index"></a>

Appendix A maps laws to rules; this appendix maps laws to the build-time workflows in [ai-feature-workflows.md](../workflows/ai-feature-workflows.md), because most law violations are committed or prevented while running a workflow, not while reading a catalog. Use it in two directions. Designing a feature: read the laws listed against every workflow you are about to run. Reviewing a failure: walk back from the failing workflow step to the law that explains why the step exists.

| Law | Workflows that enforce it | Where the law does the most work |
| --- | --- | --- |
| L-AI-01 Bounded task | WF-1, WF-3, WF-6 | Pattern decision and tool allowlist; bounds declared before code exists. |
| L-AI-02 Garbage in | WF-2, WF-5 | Corpus inventory and chunking; retrieval measured separately from generation. |
| L-AI-03 Grounding | WF-2, WF-5, WF-6 | Citation validation in code; factual anchors kept out of generation. |
| L-AI-04 Eval first | WF-4, WF-9 | The fixed-set comparison before any prompt or model change ships. |
| L-AI-05 Non-determinism | WF-3, WF-4, WF-5 | Variance-aware evals; bounded retries; validators at the boundary. |
| L-AI-06 Prompt fragility | WF-4, WF-6, WF-9 | Versioned prompts, one semantic change per version, changelog discipline. |
| L-AI-07 Context economics | WF-2 | Context budget, dedupe, and rerank ordering during assembly. |
| L-AI-08 Triangle | WF-1, WF-6, WF-8 | Declared flexible corner; cost envelopes on generation volume. |
| L-AI-09 Human oversight | WF-3, WF-6, WF-7 | Gate classes on tools; review queues on published content and appeals. |
| L-AI-10 Leak | WF-2, WF-7 | Authorization inside retrieval; moderation of what untrusted users push into context. |
| L-AI-11 Schema | WF-5 | Schema-first contracts and mechanical validation of programmatic outputs. |
| L-AI-12 Demo-production gap | WF-1, WF-8 | Readiness evidence in percentiles; degraded paths rehearsed before launch. |
| L-AI-13 Model-version drift | WF-8, WF-9 | Pinning, drift detection, and the migration runbook. |
| L-AI-14 Fallback | WF-7, WF-8 | Defined degraded modes for every failure surface, ending in refusal. |
| L-AI-15 Observability | WF-2, WF-3 | The trace spine on every request and every agent step. |

Two notes on reading the table.

- WF-9 (model migration) appears against L-AI-04, L-AI-06, and L-AI-13 because it is the workflow where those three laws are most often skipped under time pressure: the migration gets treated as an operations task instead of an eval-backed change, and the drift lands two weeks later.
- Workflows compose (a RAG feature with follow-up actions is WF-2 + WF-3 + WF-7 + WF-8). A law listed for any composed workflow applies to the composite, so a composite feature never carries fewer obligations than its parts.

## Appendix H. Ninety-minute onboarding workshop for the laws

<a id="appendix-h-onboarding-workshop-for-the-laws"></a>

The laws are taught in one working session per cohort, not by link-dropping this file. The workshop is sized to ninety minutes for five to ten engineers and produces two artifacts per participant. Run it before a team's first AI feature review, and rerun the exercise segments when a new law is adopted.

| Minutes | Segment | Activity | Artifact produced |
| --- | --- | --- | --- |
| 0-10 | Physics, not preferences | Facilitator walks the three tests in section 1 using L-AI-02 as the worked example. | None (framing) |
| 10-25 | Triangle exercise | Each team scores its last AI feature against L-AI-08: which corner was flexible, and was it declared anywhere? | Triangle declaration draft |
| 25-45 | Violation field trip | Each pair takes one entry from the field guide (18.2) and finds the closest real artifact in their own repo or last PR. | One cited near-miss per pair |
| 45-60 | Symptom drill | Read three entries from section 20; participants name the candidate law and the missing artifact before the answer is revealed. | Completed drill sheet |
| 60-75 | Trade artifact practice | Draft a trades.yaml row for a plausible conflict (17.1 to 17.8) relevant to the team's roadmap. | Draft trade artifact |
| 75-90 | PR scan rehearsal | Run the fifteen-point scan (Appendix F) against a real open PR; blocking points only. | Scan results in the PR body |

Facilitation notes.

- The session fails if it becomes a lecture. Segments 25-45 and 60-75 are load-bearing; protect their time even if the framing runs short.
- Near-misses found in the field trip are recorded, not punished; the point is that artifacts were missing, not that people were careless.
- If the team has no AI feature yet, substitute the most recent AI PR from a sibling repository; the exercise works on archaeology as well as on live code.
- Follow-up: the cohort lead reruns the symptom drill monthly for one quarter with fresh incidents, then drops it. Each drill gets one row in the change log (section 23).
- The workshop covers the laws only. Rules, gates, and controls get their own walkthroughs in their own files; merging them overruns the session and nothing lands.
