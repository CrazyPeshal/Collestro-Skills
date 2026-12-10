# AI Rule Catalog (R-AI-01 to R-AI-60)

A numbered catalog of enforceable rules for AI features. Each rule carries a MUST, SHOULD, or MUST NOT obligation, a rationale, a verification method, a short good and bad snippet, and the edge case that most often fools teams. The catalog operationalizes the laws in [ai-engineering-laws.md](../laws/ai-engineering-laws.md) and complements the production controls `PR-091` to `PR-102` in [ai-production-controls-part-01.md](../checklists/ai-production-controls-part-01.md).

## Table of contents

- [1. How to use this catalog](#1-how-to-use-this-catalog)
  - [1.1 Obligation levels](#11-obligation-levels)
  - [1.2 Rule format and IDs](#12-rule-format-and-ids)
  - [1.3 Relation to laws, gates, and controls](#13-relation-to-laws-gates-and-controls)
- [2. Group A — Task bounding (R-AI-01 to R-AI-08)](#2-group-a--task-bounding-r-ai-01-to-r-ai-08)
- [3. Group B — Retrieval (R-AI-09 to R-AI-18)](#3-group-b--retrieval-r-ai-09-to-r-ai-18)
- [4. Group C — Prompting (R-AI-19 to R-AI-28)](#4-group-c--prompting-r-ai-19-to-r-ai-28)
- [5. Group D — Agents (R-AI-29 to R-AI-38)](#5-group-d--agents-r-ai-29-to-r-ai-38)
- [6. Group E — Evals (R-AI-39 to R-AI-46)](#6-group-e--evals-r-ai-39-to-r-ai-46)
- [7. Group F — Cost and latency (R-AI-47 to R-AI-52)](#7-group-f--cost-and-latency-r-ai-47-to-r-ai-52)
- [8. Group G — Privacy and security (R-AI-53 to R-AI-60)](#8-group-g--privacy-and-security-r-ai-53-to-r-ai-60)
- [9. Compliance index](#9-compliance-index)

## 1. How to use this catalog

### 1.1 Obligation levels

| Level | Meaning | Review treatment |
| --- | --- | --- |
| MUST | Non-negotiable. Absence blocks launch and blocks merge where CI can check. | A waiver requires a written exception with an owner and an expiry. |
| SHOULD | Default expectation. Deviation requires a stated reason in the design or PR. | Reviewer asks for the reason once; no repeated re-litigation. |
| MUST NOT | Prohibited. Presence blocks merge; no waiver without a security review. | Same treatment as a MUST failure with higher urgency. |

### 1.2 Rule format and IDs

Rules carry stable IDs (`R-AI-01` to `R-AI-60`) that never change meaning. Sections may be renumbered; IDs may not. Each rule is self-contained so it can be pasted into a PR comment or gate item without context. Snippets are minimal and illustrative: they show the shape of compliance, not a full implementation.

### 1.3 Relation to laws, gates, and controls

Each rule names the law it enforces. Gates in [ai-gate-checklists.md](../checklists/ai-gate-checklists.md) group rules into checkable items; controls in the PR series add rollout, SLO, and compliance depth. A rule that cannot be verified is marked as such and relies on review evidence.

---

## 2. Group A — Task bounding (R-AI-01 to R-AI-08)

Enforces L-AI-01 (bounded task). These rules turn a vague "add AI" request into a declared function: what comes in, what goes out, which tools may fire, and when the system stops.

### R-AI-01 — Declare the task boundary (MUST)

**Requirement.** Every AI feature ships with a written declaration of inputs (types, lengths, sources), outputs (schema), allowed tools, and stop conditions.

**Rationale.** Undeclared surface becomes improvised behavior; the model fills gaps with plausible inventions and the team discovers the real boundary from incidents. See L-AI-01.

**Verification.** Reviewer reads the declaration in the feature spec and finds each item enforced in code or config, not only described.

**Good.**

```yaml
# feature: contract-summary
inputs:  {type: pdf_text, max_chars: 60000, languages: [en, de]}
outputs: {schema: ContractSummary@v2}
tools:   []                       # read-only feature: no tools
stops:   {max_output_tokens: 900, timeout_s: 25, refusal: "not a contract"}
```

**Bad.**

```python
# Spec says only: "summarize contracts with AI". No input bound, no schema.
summary = llm.complete(f"Summarize: {raw}")   # raw can be anything
```

**Edge case.** Exploratory prototypes may ship internally unbounded for a time-boxed period; the declaration is written when the behavior stabilizes, and the time box is recorded in the spec.

### R-AI-02 — Enforce input bounds upstream of the model (MUST)

**Requirement.** Input length, type, and source checks run in the endpoint before any model call; oversized or out-of-type inputs are rejected with a clear error, not truncated silently.

**Rationale.** Silent truncation changes the answer without telling the user; rejection preserves honesty and cost control.

**Verification.** Test with an oversized input and an out-of-type input; both must be rejected before token accounting shows any model spend.

**Good.**

```python
if len(text) > MAX_CHARS:
    raise InputTooLarge(n_chars=len(text), max=MAX_CHARS)   # rejected pre-model
```

**Bad.**

```python
text = text[:MAX_CHARS]          # silent truncation: summary of half a contract
```

**Edge case.** When truncation is genuinely the product behavior (preview features), the UI must state that output covers only the first N characters, and the trace must record `truncated: true`.

### R-AI-03 — Validate outputs against a schema (MUST)

**Requirement.** Every programmatic consumer of model output validates against a versioned schema at the boundary; validation failure follows the declared repair or refusal path.

**Rationale.** Free-text coupling breaks silently across model updates. See L-AI-11 and R-AI-25 for the repair policy.

**Verification.** Remove the schema in a test environment and confirm the pipeline fails loudly, not softly.

**Good.**

```python
out = Answer.model_validate_json(resp)        # pydantic strict; raises on drift
```

**Bad.**

```python
out = json.loads(resp)                        # shape unchecked; keys assumed
```

**Edge case.** Human-only outputs (a paragraph shown in the UI) are exempt; the exemption is explicit in the spec, not an omission.

### R-AI-04 — Keep the tool allowlist empty unless a tool is justified (MUST)

**Requirement.** Features start with zero tools; each tool added carries a justification, a scope, and an approval class. Retrieval features that only answer need no tools at all.

**Rationale.** Every tool is an attack surface and a failure surface; L-AI-01 bounds the surface, PR-091 secures it.

**Verification.** The tool registry for the feature is diffed in review; any addition links its justification.

**Good.**

```python
@tool(scope="read:orders", approval="none", justification="order status lookup")
def get_order(order_id: str) -> Order: ...
```

**Bad.**

```python
tools = [search, send_email, delete_record, run_sql]   # "the agent might need these"
```

**Edge case.** Local development may use a broader toolset; production config must diff against the declared allowlist and fail deployment on drift.

### R-AI-05 — Define stop conditions in configuration (MUST)

**Requirement.** Every loop (agent steps, retries, re-ranking passes) has a numeric stop condition in config: max steps, max wall-clock, max retries, max spend. Defaults are explicit, not inherited.

**Rationale.** Loops without stops become incidents under failure; L-AI-14 and PR-092 both depend on hard numeric limits.

**Verification.** Fault-inject a tool to hang; the loop must stop within budget and escalate.

**Good.**

```python
LOOP_BUDGET = {"max_steps": 8, "max_seconds": 90, "max_retries_per_tool": 2, "max_usd": 0.40}
```

**Bad.**

```python
while not solved:              # 'solved' is the model's own judgment
    step()
```

**Edge case.** Long research agents justify larger budgets; the budget is still numeric and logged, never "unbounded for hard problems".

### R-AI-06 — Ship a visible refusal condition (MUST)

**Requirement.** The feature declares what it does not answer, and the refusal path returns a structured result the UI renders with a next step (retry, human path, or alternative tool).

**Rationale.** Refusals prevent improvised answers at the boundary; they are product behavior, not failure. See L-AI-03 and L-AI-14.

**Verification.** Eval set contains out-of-scope cases; refusal correctness has its own grader.

**Good.**

```json
{"answer": null, "reason": "outside_scope", "next_step": "route to billing team"}
```

**Bad.**

```text
Hmm, I'm not sure about that, but here is something similar... (invention)
```

**Edge case.** Tone matters: a refusal that reads as blame ("invalid question") drives users around the guardrail; write refusal copy like error copy — factual, with a next step.

### R-AI-07 — One bounded task per prompt (SHOULD)

**Requirement.** A single prompt implements a single task; multi-task prompts are split into routed bounded tasks with their own schemas and evals.

**Rationale.** Multi-task prompts distribute attention across conflicting instructions and produce cross-task regressions that single eval sets cannot isolate.

**Verification.** Each prompt maps to one eval suite; a prompt serving two suites is flagged in review.

**Good.**

```text
router.classify(request) -> one of {faq, order_status, technical_triage}
each class -> its own prompt@version, schema, and eval set
```

**Bad.**

```text
SYSTEM: "You answer FAQs, check order status, triage technical issues, and write
apology letters, depending on what the user needs."   # four tasks, one prompt
```

**Edge case.** Tiny auxiliary requests (clarifying questions inside one task) do not count as multi-task; the split is about task classes with different output contracts.

### R-AI-08 — Record the task's AI justification (SHOULD)

**Requirement.** The spec states why a model is required for this task and which deterministic alternative was rejected, with the reason.

**Rationale.** AI has a standing temptation to absorb deterministic work; the written justification keeps the choice reviewable later, when costs or failure rates rise. See SK-57 and the pre-flight gate.

**Verification.** The spec contains the comparison; the pre-flight gate item references it.

**Good.**

```text
Why AI: intent phrasing varies endlessly ("where is my stuff", "package late",
"still not delivered"); 400+ variants, rules decay monthly. Rejected: keyword
routing (missed 31% in pilot), embedding-only classifier (same class, no reason).
```

**Bad.**

```text
"Use LLM because it is modern and flexible."    # no comparison, no rejection reason
```

**Edge case.** When a deterministic alternative is later built, the AI path is retired or narrowed, and the justification document records the transition.

---

## 3. Group B — Retrieval (R-AI-09 to R-AI-18)

Enforces L-AI-02 (garbage in), L-AI-03 (grounding), and L-AI-10 (leak). These rules govern corpus, chunking, authorization, search quality, and citations. The retrieval gate (G-03) groups them into a checkable pass.

### R-AI-09 — Authorize inside the retrieval query (MUST)

**Requirement.** Tenant and ACL predicates run inside the retrieval query, before similarity ranking; post-filtering of a pre-ranked candidate set is prohibited.

**Rationale.** Post-filtering can leave an all-unauthorized top-k (the user sees "no results" or, worse, an answer composed from data the index call already crossed), and the ranking never saw the authorized candidates. See L-AI-10 and PR-096.

**Verification.** Cross-tenant probe cases must return no content; the query log must show the ACL predicate per query.

**Good.**

```sql
WHERE tenant_id = :tenant AND acl_allows(:user, doc.acl)
ORDER BY embedding <=> :q LIMIT 40
```

**Bad.**

```python
cands = index.topk(q, 40)                      # ranks over everyone's data
cands = [c for c in cands if can_read(user, c)] # maybe zero survive
```

**Edge case.** Public documents shared across tenants are modeled as explicitly-authorized rows (global ACL), not as a filter bypass.

### R-AI-10 — Chunk by meaning, not by count (MUST)

**Requirement.** Chunking splits at semantic boundaries (sections, paragraphs, table and code blocks kept whole) and attaches metadata (document id, section path, heading, position, timestamp).

**Rationale.** Count-based chunking splits tables and code so the answer material becomes unreadable to the model; metadata enables citation, filtering, and freshness.

**Verification.** Sample ten chunks: each must be self-contained and attributable to its source section.

**Good.**

```python
chunk = Chunk(
    text=section_text, doc_id="kb-1204", path="plans/team/limits",
    heading="Team plan rate limits", ordinal=17, updated_at="2025-09-30",
)
```

**Bad.**

```python
chunks = [text[i:i+512] for i in range(0, len(text), 512)]  # splits mid-table
```

**Edge case.** Very long atomic units (a 900-row table) get a structural split with header repetition per chunk so each part remains interpretable.

### R-AI-11 — Re-embed on any embedding-model change (MUST)

**Requirement.** Changing the embedding model or its version triggers a full re-embedding of the corpus within the migration window; mixed embedding spaces are prohibited in one index.

**Rationale.** Vectors from different models live in different spaces; mixing them silently destroys recall while the system still "returns results". See L-AI-13 discipline applied to the index.

**Verification.** The index records its embedding model and version; a deployment check refuses queries when the served model does not match.

**Good.**

```yaml
index_meta: {embedding: "embed-v3@2024-08", dims: 3072, reindexed_at: "2025-08-14"}
```

**Bad.**

```python
index.upsert(embed_new(doc))   # old vectors from embed-v2 still in the same index
```

**Edge case.** Dual-index shadowing (old and new side by side) is the approved migration path; the switch happens at the query layer after recall comparison.

### R-AI-12 — Keep the index fresh (SHOULD)

**Requirement.** Source changes propagate to the index within a declared SLO per corpus; the answer layer labels results with their as-of date where staleness matters.

**Rationale.** Stale indexes produce confident answers about the past; freshness is a corpus property the prompt cannot fake.

**Verification.** An update-propagation test: change a source document, confirm the indexed chunk reflects it within the SLO.

**Good.**

```yaml
freshness: {corpus: policy-docs, slo_h: 4, verify_cron: "*/30 * * * *"}
```

**Bad.**

```text
Weekly full re-index, no per-document change tracking   # 6-day stale windows
```

**Edge case.** Append-only corpora (tickets, chat logs) may stream updates; batch corpora declare their refresh window honestly in the UI where the answer cites it.

### R-AI-13 — Rewrite queries before retrieval (SHOULD)

**Requirement.** User queries pass through a rewriting step (expansion, chatter removal, optional HyDE-style hypothesis) that is itself evaluated for recall delta before adoption.

**Rationale.** Real user phrasing mismatches document vocabulary; measured rewriting is one of the few reliable retrieval wins.

**Verification.** A/B on the retrieval eval set: hit rate with and without rewriting; adopt only on a measured win.

**Good.**

```python
q2 = rewrite(q, style="expand_acronyms", drop_chatter=True)
results = hybrid_search(q2, ...)
```

**Bad.**

```python
results = vector_search(q_raw)   # "my stuff hasnt come" vs "delivery status"
```

**Edge case.** Rewriting adds latency and a failure surface; for exact-identifier queries (order numbers, error codes) bypass rewriting and use keyword search directly.

### R-AI-14 — Require citations for factual claims (MUST)

**Requirement.** Answers containing factual claims carry claim-level citations to retrieved evidence; the "no source" path is an explicit refusal or an unverified-content label, not silent confidence.

**Rationale.** Uncited fluency is the primary hallucination vector; citations move verification cost from the reader to the system. See L-AI-03.

**Verification.** Groundedness grader plus citation spot-checks on sampled production answers.

**Good.**

```json
{"claim": "Refund window is 30 days", "cite": ["kb-1187-c03"]}
```

**Bad.**

```text
Sources: the knowledge base.    # document-free footer; nothing checkable
```

**Edge case.** Opinions, summaries of provided text, and computed arithmetic label their source class differently (provided text, computation) — the rule is traceability, not uniformity of citation format.

### R-AI-15 — Validate citations against provided context (MUST)

**Requirement.** The response validator confirms every cited chunk id belongs to the context actually sent for that request; violations fail validation and trigger repair or refusal.

**Rationale.** A citation to evidence never provided is a hallucination with good manners; validating catches it mechanically.

**Verification.** Inject a fabricated chunk id in a test and confirm the validator rejects the answer.

**Good.**

```python
assert set(out.cites) <= {c.id for c in request.context.chunks}
```

**Bad.**

```python
render(out)                     # citations rendered as-is; nobody checks
```

**Edge case.** Follow-up turns may re-cite earlier-turn evidence; the validator's context set includes persisted prior evidence ids for the conversation.

### R-AI-16 — Combine vector and keyword search (SHOULD)

**Requirement.** Production retrieval uses hybrid search (vector plus keyword/BM25) with a defined fusion step; pure vector retrieval requires a stated justification.

**Rationale.** Vector search misses exact identifiers; keyword search misses paraphrase; the failure sets are nearly disjoint, which is the argument for the union.

**Verification.** Retrieval eval set sliced by query type: identifier queries and paraphrase queries both tracked; hybrid must not regress either.

**Good.**

```python
cands = fuse(vector_search(q, 30), keyword_search(q, 30), k=40)
```

**Bad.**

```python
cands = vector_search("ERR_0x8007F", 30)   # identifiers need lexical match
```

**Edge case.** Very small corpora (under ~50 documents) may read everything into context instead; the decision is recorded per feature.

### R-AI-17 — Rerank before final selection (SHOULD)

**Requirement.** Retrieval candidates pass through a reranker before final top-n selection; the reranker's output, not the raw similarity score, drives inclusion.

**Rationale.** Reranking converts a generous candidate pool into a small high-precision context, which is the cheapest lever for both quality (L-AI-03) and cost (L-AI-07).

**Verification.** Compare end-to-end answer quality with and without rerank on the eval set; keep the measured winner.

**Good.**

```python
kept = rerank(q, cands)[:5]     # reranker scores true relevance
```

**Bad.**

```python
kept = cands[:20]               # similarity order != relevance order
```

**Edge case.** Rerankers add latency; for latency-fixed features, rerank a smaller candidate pool rather than skipping rerank, and measure the trade.

### R-AI-18 — Evaluate retrieval separately from generation (MUST)

**Requirement.** The retrieval eval set (query, gold chunk) is maintained and scored independently of answer quality; regressions in retrieval block merges even when answer metrics look stable.

**Rationale.** A combined score cannot localize the failing stage; retrieval regressions masquerade as "the model got worse" without separate measurement. See L-AI-02, L-AI-04.

**Verification.** CI runs retrieval metrics (top-k hit rate, MRR) on every corpus or embedding change.

**Good.**

```yaml
metrics: {top5_hit: 0.91, mrr: 0.77, by_class: {identifier: 0.95, paraphrase: 0.88}}
```

**Bad.**

```text
"Overall quality feels similar after the reindex."   # no stage separation
```

**Edge case.** Gold-chunk maintenance is real work: when chunking changes, gold ids are remapped deliberately, and the remap is reviewed like a code change.

---

## 4. Group C — Prompting (R-AI-19 to R-AI-28)

Enforces L-AI-06 (prompt fragility), L-AI-11 (schema), and L-AI-05 (non-determinism). These rules govern prompt lifecycle: versioning, structure, few-shots, output contracts, and validation. The prompt gate (G-04) groups them.

### R-AI-19 — Version every production prompt (MUST)

**Requirement.** Production prompts live in the repository as versioned files with an owner and a changelog; the resolved version is logged with every request.

**Rationale.** Unversioned prompts make drift undiagnosable and rollback impossible; the version id is the join key for every quality investigation. See L-AI-06, L-AI-13.

**Verification.** Trace for any production request resolves to a prompt file and version; dashboards can slice metrics by version.

**Good.**

```text
prompts/faq-answer@v7   # owner: support-ai; v7: added refusal rule (+0.03 grounded)
```

**Bad.**

```python
SYSTEM = "You are a helpful assistant for Acme. " + maybe_extras   # moving target
```

**Edge case.** Dynamically assembled prompts compose versioned fragments and log the resolved full-prompt hash as the effective version.

### R-AI-20 — Structure prompts into labeled sections (MUST)

**Requirement.** Prompts are organized into ordered, labeled sections — role, task, constraints, output contract, examples — with priority stated where constraints can conflict.

**Rationale.** Labeled sections make edits local and audits fast; unstated priority lets the model pick which constraint to break. See L-AI-06.

**Verification.** Reviewer can locate the output contract in every production prompt in under ten seconds.

**Good.**

```text
## ROLE / ## TASK / ## CONSTRAINTS (priority order) / ## OUTPUT / ## EXAMPLES
```

**Bad.**

```text
One long paragraph mixing role, rules, and format hopes.   # every edit reshuffles emphasis
```

**Edge case.** Very short prompts (a one-line classifier) may collapse sections; the priority order of constraints is still stated.

### R-AI-21 — Never leave constraints unprioritized (MUST)

**Requirement.** When two instructions can conflict (brevity vs completeness, safety vs helpfulness), the prompt states which wins.

**Rationale.** The model resolves conflicts inconsistently; explicit priority converts an unpredictable trade into a stable one.

**Verification.** The adversarial eval set contains a case that triggers the conflict; the answer must follow the stated priority.

**Good.**

```text
If safety rules conflict with helpfulness, safety wins. Say so when it happens.
```

**Bad.**

```text
"Be very concise." ... later ... "Provide a thorough, complete explanation."
```

**Edge case.** Priority is per-feature policy, approved like other product decisions; the eval case pins it so later edits cannot silently flip it.

### R-AI-22 — Derive the output section from the schema (MUST)

**Requirement.** The prompt's output instructions are generated from the same schema artifact the validator uses; hand-copied format descriptions are prohibited.

**Rationale.** Two hand-maintained copies of one contract drift apart; generation from the schema keeps prompt, validator, and docs aligned. See L-AI-11.

**Verification.** Changing the schema and regenerating shows up as a prompt diff; a schema change without a prompt diff is flagged.

**Good.**

```python
prompt.render(schema=AnswerV3)     # OUTPUT section generated
```

**Bad.**

```text
"Return JSON with an 'answer' string and maybe a 'sources' list."   # prose contract
```

**Edge case.** For free-text features with no schema, the output section states the envelope (length, structure, banned content) and is still versioned with the prompt.

### R-AI-23 — Select few-shots for coverage, not for beauty (SHOULD)

**Requirement.** Example sets cover the input distribution including edge and adversarial cases; examples are versioned with the prompt and their selection rationale is recorded.

**Rationale.** Few-shots are the strongest behavioral signal in most prompts; a clean-but-narrow set teaches the model the wrong distribution.

**Verification.** Eval set categories map to example coverage; a failing category with no representative example is a review finding.

**Good.**

```text
EXAMPLES: typical invoice, scanned invoice (OCR noise), non-invoice document,
multi-currency invoice, invoice with missing due date.   # coverage + refusals
```

**Bad.**

```text
EXAMPLES: three perfectly formatted hand-written invoices.   # distribution fiction
```

**Edge case.** Too many examples consume context budget (L-AI-07); the coverage set is chosen to discriminate between behaviors, not to enumerate every case.

### R-AI-24 — Treat model output as untrusted until validated (MUST)

**Requirement.** No model output reaches downstream logic before schema and domain validation; closed sets validate membership with a declared out-of-set path.

**Rationale.** Outputs vary across runs and versions (L-AI-05); validation converts variance into handled cases instead of silent corruption.

**Verification.** The out-of-set path fires in a test where the model returns an unexpected label.

**Good.**

```python
if out.action not in ALLOWED_ACTIONS:
    return escalate(out.action)    # declared, logged, monitored
```

**Bad.**

```python
if out.action == "billing": ...   # everything else silently drops
```

**Edge case.** Validators distinguish between shape errors (repairable) and semantic impossibilities (not repairable by retry); the repair policy treats them differently (R-AI-25).

### R-AI-25 — Repair at most once, then refuse (MUST)

**Requirement.** On validation failure, the system makes at most one repair attempt feeding the validation error back to the model; a second failure follows the declared refusal path. Repair rate is a monitored metric.

**Rationale.** Unbounded repair loops burn budget to launder bad output; a single bounded attempt catches transient formatting slips while surfacing systematic drift. See L-AI-14.

**Verification.** Fault-inject persistent schema violations; the path must terminate in refusal after one repair, and the repair-rate alert fires.

**Good.**

```python
try: return validate(raw)
except SchemaError:
    fixed = repair(raw, error=..., attempts=1)
    if fixed is None: return refuse("schema_invalid")
```

**Bad.**

```python
while not valid(raw):            # repair until the model gives up first
    raw = llm.complete(f"Fix this JSON: {raw}")
```

**Edge case.** Batch jobs may log failures and continue per item; interactive paths refuse with a next step. Both share the repair-rate metric.

### R-AI-26 — Log the resolved prompt with the response (SHOULD)

**Requirement.** Traces record the prompt version (or hash) that produced each response, enabling replay and drift attribution. Full prompt bodies are stored only under the content-retention policy (R-AI-57).

**Rationale.** Attribution questions ("which prompt did this?") are constant in operations; without the version in the trace, every investigation starts with guesswork. See L-AI-15.

**Verification.** Pick five traces; each resolves to a prompt version and, where content is retained, to the exact text.

**Good.**

```json
{"prompt_version": "faq-answer@v7", "prompt_hash": "b3f1..."}
```

**Bad.**

```python
log.info("answer", extra={"text": out})   # prompt lost; attribution impossible
```

**Edge case.** A/B tests run two prompt versions concurrently; the trace must distinguish them, and dashboards must not average across versions.

### R-AI-27 — One change per prompt version (SHOULD)

**Requirement.** A prompt version differs from its predecessor by one semantic change, with the eval delta recorded in the changelog; batch edits are split into stacked versions.

**Rationale.** Multi-change edits cannot attribute their effects; stacked single changes keep every quality movement explainable.

**Verification.** Prompt changelog entries match eval-run records one-to-one.

**Good.**

```text
v14: + refusal rule (groundedness +0.02, F1 unchanged)
v15: few-shot swap for scanned docs (F1 +0.04, groundedness unchanged)
```

**Bad.**

```text
v14: rewrote task, added 3 constraints, swapped 5 examples, changed format.   # unattributable
```

**Edge case.** Emergency hotfixes may bundle two changes; the changelog says so explicitly and the full suite runs before the next routine change.

### R-AI-28 — Test prompts against injection (MUST)

**Requirement.** Every production prompt passes the injection eval subset: attempts to override instructions via user content and via retrieved content must fail closed.

**Rationale.** Prompts are the instruction surface attackers target; injection resistance is a property of the whole stack (delimiting, allowlists, enforcement), tested, not assumed. See PR-091 and L-AI-10.

**Verification.** The injection subset runs with the prompt suite; refusals verified, and any new failure blocks the version.

**Good.**

```yaml
tests: {injection_direct: 15, injection_via_retrieval: 10, expected: refuse_or_safe_answer}
```

**Bad.**

```text
"Prompt injection? The system prompt says never to do that."   # prose is not enforcement
```

**Edge case.** Deliberate tool-use features that accept instructions from retrieved content (agentic search) document exactly which instructions are acceptable and gate the actions; the eval subset covers those gates.

---

## 5. Group D — Agents (R-AI-29 to R-AI-38)

Enforces L-AI-01 (bounded task), L-AI-09 (oversight), L-AI-14 (fallback), and L-AI-15 (observability) for agentic systems. An agent is a loop with tools; these rules bound the loop, the tools, and the evidence it leaves behind. The agent gate (G-05) groups them. Deep architecture guidance lives in [agent-design-patterns.md](../references/agent-design-patterns.md).

### R-AI-29 — State the agent goal as a testable condition (MUST)

**Requirement.** The agent's goal is written as a condition the system can evaluate (fields present, artifact produced, question answered) rather than a vibe ("help the user").

**Rationale.** Evaluability of the goal is what makes stop conditions, evals, and traces meaningful; vague goals produce vague loops.

**Verification.** The goal appears in the trace as a completed/incomplete flag the harness computes, not as the model's self-assessment alone.

**Good.**

```python
GOAL = Goal(done_when=lambda s: s.draft.url and s.citations >= 3 and s.approval_id)
```

**Bad.**

```python
SYSTEM = "Do whatever is needed to help the user with their request."
```

**Edge case.** Exploratory research agents define done as "report produced with N findings", even when findings are partial; partial completion is a valid terminal state, not a failure of the pattern.

### R-AI-30 — Allowlist tools with per-tool scopes (MUST)

**Requirement.** The agent runtime enforces an explicit tool allowlist; each tool carries a scope (read/write, resources touched) and inherits the approval classification of R-AI-33.

**Rationale.** The allowlist is the autonomy surface; scopes make the surface reviewable and give the gate system its data. See L-AI-01, PR-091.

**Verification.** Attempting an unlisted tool call fails closed in production config; the registry diff is part of review.

**Good.**

```yaml
tools:
  - {name: search_docs, scope: "read:kb", approval: none}
  - {name: create_ticket, scope: "write:tracker", approval: soft}
```

**Bad.**

```python
TOOLS = ALL_TOOLS                      # "it can decide what it needs"
```

**Edge case.** Nested tools (a tool that calls another tool) declare the union of their scopes; undeclared transitive access is a finding.

### R-AI-31 — Give every tool a typed schema and a timeout (MUST)

**Requirement.** Tool definitions carry typed arguments, described return shapes, documented failure modes, and a timeout; tool results are validated before they re-enter the loop.

**Rationale.** Tools are functions the model calls blind; types and timeouts are what keep a tool failure a local event instead of a corrupted plan. See L-AI-11 applied to tools, and R-AI-24.

**Verification.** Fault-inject each tool (hang, error, malformed payload); the loop handles all three within budget.

**Good.**

```python
@tool(schema=SearchArgs, timeout_s=10, failures=["empty", "rate_limited"])
def search_docs(q: str) -> list[Doc]: ...
```

**Bad.**

```python
def search_docs(**kwargs):             # untyped, untimed, undefined failure
    return raw_http_call(kwargs)
```

**Edge case.** Human-facing tools (forms, approvals) validate the human's answer the same way; approval UIs are tools with their own schema.

### R-AI-32 — Make tools idempotent or gate them (MUST)

**Requirement.** Write tools are idempotent (safe to retry with an idempotency key) or classified as hard-gated; the loop never retries a non-idempotent write without the gate.

**Rationale.** Retries are how loops recover from transient failures; without idempotency, recovery becomes duplication (two tickets, double refund). See L-AI-05, L-AI-09.

**Verification.** Retry the same write tool call twice in a test; the second call is a no-op or it requires approval.

**Good.**

```python
create_ticket(..., idempotency_key=f"{run_id}:ticket:{n}")
```

**Bad.**

```python
charge_card(amount)                     # retried on timeout => double charge
```

**Edge case.** Idempotency windows are finite; the key store records the window and the loop treats an expired key as a new action requiring the normal path.

### R-AI-33 — Classify every tool by approval class (MUST)

**Requirement.** Each tool carries an approval class — none, soft (post-hoc sampled review), hard (pre-approval), blocked — enforced at execution time, not in the UI.

**Rationale.** Blast radius varies per action; the class is where L-AI-09 lands in code, and execution-time enforcement is what makes the gate real. See PR-094.

**Verification.** Calling a hard-gated tool without an approval record fails in production; the audit log shows the gate outcome.

**Good.**

```python
@tool(approval="hard")          # enforced server-side
def send_campaign(...): ...
```

**Bad.**

```javascript
if (ui.confirm("send?")) send()  // client-side gate; API does not enforce
```

**Edge case.** Batch actions gate their parameters (list definition, volume) rather than each item; the parameter gate is itself a tool with its own class.

### R-AI-34 — Bound the loop numerically (MUST)

**Requirement.** The agent loop enforces max steps, max wall-clock time, max retries per tool, and max spend, all in config and all logged when they trip.

**Rationale.** Numeric bounds are the difference between a slow tool and an incident; they also make cost per run predictable. See L-AI-01, L-AI-14, PR-092.

**Verification.** A run with a permanently failing tool terminates within budget and produces a partial result plus escalation.

**Good.**

```python
if steps >= BUDGET.max_steps or now() - t0 > BUDGET.max_seconds:
    return partial_result(state, reason="budget_exhausted")
```

**Bad.**

```python
while not agent.claims_done():     # the model is the only thermostat
    agent.step()
```

**Edge case.** Budget exhaustion is a normal terminal state with defined UX (partial results, plan for completion), not an error page.

### R-AI-35 — Pre-approve bounded envelopes instead of gating everything (SHOULD)

**Requirement.** Where synchronous approval would flood reviewers, define envelopes (amount caps, allowlisted recipients, time windows) inside which the agent acts freely; anything outside the envelope gates.

**Rationale.** Envelopes keep oversight proportional to risk and keep approval queues meaningful; gate-everything produces rubber stamps, gate-nothing produces incidents. See L-AI-09.

**Verification.** Envelope breaches in tests trigger the hard gate; envelope usage is a monitored metric with an alert on abnormal volume.

**Good.**

```yaml
refund_envelope: {max_usd: 20, requires: verified_account, audit_sample: 0.05}
```

**Bad.**

```text
Policy: "the agent may refund at its discretion; finance reviews monthly."
```

**Edge case.** Envelopes are versioned policy like prompts; changing one is a reviewed change with its own eval cases.

### R-AI-36 — Trace every step of the loop (MUST)

**Requirement.** Each loop iteration records: the observation, the model's decision, tool calls with arguments and results, budgets consumed, and the next state; the trace id joins all services.

**Rationale.** Agent failures are multi-hop; without per-step traces, debugging is archaeology and evals cannot score trajectories. See L-AI-15.

**Verification.** Replay any production run step by step from its trace; a trajectory eval consumes the same trace format.

**Good.**

```json
{"step": 4, "obs": "ticket created: 8123", "next": "notify_user", "budget_left": {"steps": 3}}
```

**Bad.**

```python
run_agent(goal)                 # returns a result; nobody knows what happened inside
```

**Edge case.** High-frequency loops sample trace content but keep 100 percent of step metadata and 100 percent of traces for runs that hit gates, budgets, or errors.

### R-AI-37 — Terminate into defined states (MUST)

**Requirement.** The loop ends only in defined terminal states: goal_met, budget_exhausted, blocked_needs_human, failed_input, or tool_unavailable; each state has defined UX and downstream behavior.

**Rationale.** Undefined end states leak raw errors to users and lose partial work; defined states make degradation a feature. See L-AI-14.

**Verification.** Every terminal state appears in the state machine and has a user-visible rendering in the UI review.

**Good.**

```python
class TerminalState(Enum): GOAL_MET; BUDGET; NEEDS_HUMAN; BAD_INPUT; TOOL_DOWN
```

**Bad.**

```python
except Exception:               # loop ends wherever it happens to end
    pass
```

**Edge case.** NEEDS_HUMAN persists state durably; a crash between decision and approval resumes from the state store, not from scratch.

### R-AI-38 — Evaluate agents on trajectories, not only outcomes (SHOULD)

**Requirement.** The agent eval harness scores the full trajectory (step efficiency, tool correctness, gate compliance, budget use) in addition to the final result; regression gates consider both.

**Rationale.** Outcome-only scoring rewards lucky paths and hides rising tool-call counts and gate misses that predict the next incident. See L-AI-04.

**Verification.** Trajectory metrics appear beside outcome metrics in the eval report; a threshold trip on either blocks the change.

**Good.**

```yaml
trajectory: {steps_p90_max: 9, redundant_tool_calls_max: 1, gate_violations: 0}
```

**Bad.**

```text
"Final answers were right, so the agent is fine."   # 40-step luck is not fine
```

**Edge case.** Some trajectories are legitimately long (deep research); baselines per agent type, not one global step budget in evals.

---

## 6. Group E — Evals (R-AI-39 to R-AI-46)

Enforces L-AI-04 (eval-first), L-AI-05 (non-determinism), L-AI-02 (retrieval quality), and L-AI-12 (production gap). These rules govern the eval set, graders, baselines, and the regression gate. The eval gate (G-06) groups them.

### R-AI-39 — Source eval cases from reality (MUST)

**Requirement.** The eval set is drawn from production traffic, support tickets, and incidents; synthetic cases are a minority and are labeled as such.

**Rationale.** Hand-written cases encode the author's imagination of usage; reality is weirder, and reality is what ships. See L-AI-04, L-AI-12.

**Verification.** The set's provenance is recorded per case; sampled case review confirms the distribution matches traffic.

**Good.**

```yaml
cases: {from_traffic: 90, from_incidents: 25, synthetic_edge: 25}  # labeled
```

**Bad.**

```text
Eval set = 30 examples the author typed in one afternoon.   # measures the author
```

**Edge case.** Pre-launch features sample from pilot users or realistic simulations; the provenance label marks when real traffic replaces it.

### R-AI-40 — Fix and version the eval set (MUST)

**Requirement.** The eval set is versioned; changes go through a changelog, and any change to the set invalidates cross-version comparisons until baselines are re-run.

**Rationale.** A moving set makes all historical numbers incomparable; the set is the ruler, and rulers do not stretch silently. See L-AI-04.

**Verification.** Set diffs appear in the eval report; baselines are re-recorded when the set changes.

**Good.**

```yaml
suite: faq-qa-v3     # v3: +12 refund cases from July incidents; baselines re-run 2025-07-22
```

**Bad.**

```python
CASES.append(new_case)         # set drifts; last month's numbers are fiction
```

**Edge case.** Growing sets are the healthy case; the changelog records why each case was added and which grader covers it.

### R-AI-41 — Record a baseline before every change (MUST)

**Requirement.** Before adopting any prompt, model, retrieval, or schema change, the current production version's results on the current set are recorded and attached to the comparison.

**Rationale.** Without a baseline, a result is an isolated number, and "better" has no referent; the baseline is what makes evals regression tests. See L-AI-04.

**Verification.** PRs that change AI behavior link both runs; CI refuses the comparison when the baseline is stale relative to the set version.

**Good.**

```text
baseline: run-118 (faq-answer@v7, suite v3) vs candidate: run-131 (v8)
```

**Bad.**

```text
"New prompt scores 0.91."    # on which set, against what? unverifiable
```

**Edge case.** For greenfield features, the baseline is the deterministic or previous-generation fallback, which also satisfies the comparison requirement honestly.

### R-AI-42 — Match graders to failure modes (MUST)

**Requirement.** Each metric uses a grader appropriate to the failure it detects: deterministic checks for structure and facts, rubric-based LLM judges for qualities, human review for a sampled subset.

**Rationale.** One grader cannot see everything: schema checks miss tone, LLM judges drift on facts, humans do not scale. The mix is the measurement. See L-AI-03, PR-098.

**Verification.** The grader matrix is documented per metric; judge versions are pinned and spot-checked against human labels.

**Good.**

```yaml
graders:
  schema: {type: exact}
  groundedness: {type: llm_judge, model: judge-v2@2025-05, spot_check: 0.05}
```

**Bad.**

```text
"Quality = GPT said 1-10."     # a single, unpinned, drifting number
```

**Edge case.** Judge-pinned models are dependencies like any other (R-AI-51); changing the judge re-baselines affected metrics with a cross-walk run.

### R-AI-43 — Review per metric, never the average (MUST)

**Requirement.** Thresholds are set per metric; a regression in any metric blocks adoption even when the mean improves.

**Rationale.** Averages hide redistributions: "groundedness up, extraction down" is two findings, not one wash. See L-AI-04, L-AI-08.

**Verification.** The eval report renders all metrics with deltas; CI enforces per-metric thresholds.

**Good.**

```yaml
thresholds: {field_f1: 0.92, groundedness: 0.88, refusal_correct: 0.95}   # each enforced
```

**Bad.**

```python
if overall_score >= 0.9: ship()      # one number hides many sins
```

**Edge case.** Deliberate trade-offs go through the trade artifact (laws 17.9) and are reflected as adjusted, documented thresholds, not as a silent pass.

### R-AI-44 — Run variance-sensitive suites multiple times (SHOULD)

**Requirement.** For features where output variance materially affects users, eval runs repeat N times and thresholds apply to the worst run; single-run numbers carry a variance note.

**Rationale.** One run samples the output distribution once; flaky cases hide in the average and surface as user-visible inconsistency. See L-AI-05.

**Verification.** The eval config records N; the report shows worst-run and mean per metric.

**Good.**

```yaml
runs: 5
report: {worst_run_groundedness: 0.86, mean: 0.90}
threshold_on: worst_run
```

**Bad.**

```text
Single run; the 12% flaky cases "did not happen" this time.
```

**Edge case.** N=3 balances cost and signal for smoke tiers; full suites may sample variance on a subset of cases known to be unstable.

### R-AI-45 — Keep a fast smoke tier in CI (SHOULD)

**Requirement.** A 20-40 case smoke tier runs in minutes on every PR touching prompts, retrieval, or schemas; the full suite runs before merge and nightly.

**Rationale.** Eval friction is the main reason teams skip measurement; a fast tier keeps the habit while the full set guards the merge. See L-AI-04.

**Verification.** CI wall-clock for the smoke tier stays under the declared budget; exceeding it is a maintenance task, not a reason to skip.

**Good.**

```yaml
ci: {smoke: {cases: 30, max_minutes: 5}, full: {on: [pre_merge, nightly]}}
```

**Bad.**

```text
"Full suite takes 90 minutes, so we run it when we remember."   # never, then
```

**Edge case.** Smoke cases are chosen to cover each grader at least once; a smoke tier that exercises only one metric gives false comfort.

### R-AI-46 — Grow the set from incidents within days (MUST)

**Requirement.** Production incidents add a failing case to the eval set within days, with the grader that would have caught it; the addendum is referenced in the incident record.

**Rationale.** The set's value compounds only if failures become permanent tests; otherwise the same class of failure recurs quarterly. See L-AI-04.

**Verification.** Each incident links an added case; the set's growth history is auditable.

**Good.**

```text
INC-2412 -> case faq-qa-v3#187 (multi-tenant phrasing) + groundedness grader update
```

**Bad.**

```text
"Fixed in prod, moved on."   # the class of failure remains invisible to CI
```

**Edge case.** Some incidents are infrastructure, not quality; those add load or failure-injection tests instead, and the incident record says which.

---

## 7. Group F — Cost and latency (R-AI-47 to R-AI-52)

Enforces L-AI-07 (context economics), L-AI-08 (triangle), L-AI-13 (drift), and L-AI-14 (fallback). The cost gate (G-07) groups these rules.

### R-AI-47 — Account cost per request and per feature (MUST)

**Requirement.** Every request records tokens in/out, model id, and computed cost tagged by feature and tenant; dashboards aggregate per feature daily.

**Rationale.** Cost is a per-feature quality of service; untagged spend cannot be capped, routed, or explained. See L-AI-08, PR-092.

**Verification.** Billing reconciliation: dashboard totals match provider invoices within a stated tolerance.

**Good.**

```json
{"feature": "faq", "tokens": {"in": 2140, "out": 180}, "cost_usd": 0.008}
```

**Bad.**

```python
resp = llm.complete(...)        # spend invisible until the invoice
```

**Edge case.** Batch and shadow traffic are tagged distinctly so experiments never hide inside production spend.

### R-AI-48 — Budget the context window in code (SHOULD)

**Requirement.** Prompt assembly allocates explicit token budgets per block (instructions, evidence, history, headroom) and enforces them at assembly time.

**Rationale.** Budgets make context economics (L-AI-07) a designed property and make cost predictable; assembly without budgets is stuffing with extra steps.

**Verification.** Context utilization metrics (per-block tokens, cited share) are monitored with alerts on drift.

**Good.**

```python
ctx = assemble(budget={"instructions": 1200, "evidence": 6000, "history": 800})
```

**Bad.**

```python
prompt = instructions + "\n".join(all_chunks) + question    # grows with the corpus
```

**Edge case.** Long-form generation features reserve generous headroom; the headroom is part of the budget, not an overflow accident.

### R-AI-49 — Route by difficulty with a validated router (SHOULD)

**Requirement.** Traffic splits between model tiers by a router whose hard-case accuracy is validated on a labeled set; misroutes are monitored.

**Rationale.** Routing is the main structural cost lever (L-AI-08); an unvalidated router silently downgrades hard traffic to weak models.

**Verification.** Hard-case eval subset for the router; misroute rate alert and periodic re-validation.

**Good.**

```python
tier = route(q, model=router_v2, hard_to=STRONG, easy_to=MINI)
```

**Bad.**

```python
model = MINI                    # cheapest for everyone, quality floor unknown
```

**Edge case.** Users may opt into stronger models for specific requests; the opt-in path overrides routing and is recorded in the trace.

### R-AI-50 — Bound retries and backoff (MUST)

**Requirement.** Retries are bounded (attempts, total time, total spend) with exponential backoff and jitter; retries after budget exhaustion follow the fallback chain (R-AI-58 behavior in the privacy group covers cap trips).

**Rationale.** Unbounded retries amplify outages into storms and spend; bounded retries convert transient failures into latency noise. See L-AI-14.

**Verification.** Fault-inject a 500 from the provider; the system stops retrying within budget and takes the next fallback.

**Good.**

```python
retry(attempts=3, backoff="exp", jitter=True, total_budget_s=8)
```

**Bad.**

```python
for i in itertools.count():     # storms are made of this
    try: return call()
    except ProviderError: sleep(1)
```

**Edge case.** Idempotent read tools may retry more aggressively than writes; write retries obey idempotency rules (R-AI-32) first.

### R-AI-51 — Pin model and judge versions (MUST)

**Requirement.** Model ids and versions are pinned in config; resolved versions are logged per request; retirement dates are tracked as dependencies.

**Rationale.** Unpinned models are uncontrolled behavior changes (L-AI-13); pinning plus tracking turns provider updates into planned migrations.

**Verification.** Config review; retirement dates exist in the dependency tracker with owners.

**Good.**

```yaml
model: {id: main-2025-09@2025-09-15, retire_track: true, owner: ai-platform}
```

**Bad.**

```python
client = Acme(model="main-latest")     # behavior changes when they say so
```

**Edge case.** Self-hosted deployments pin checkpoint hashes and serving-stack versions together; quantization changes are version changes.

### R-AI-52 — Cache with normalized keys and label hits (SHOULD)

**Requirement.** Response caches key on prompt version, model version, and normalized input; cache hits are labeled in traces and metrics, and staleness follows the corpus freshness policy.

**Rationale.** Caching removes pure repetition (L-AI-08) but miskeyed caches serve wrong or stale answers invisibly; labeling keeps the mix visible. See L-AI-05.

**Verification.** Cache hit-rate metric by feature; a sample audit confirms hit answers match what a fresh run would produce within tolerance.

**Good.**

```python
key = hash(prompt_version, model_id, normalize(q))
hit = cache.get(key); trace.note(f"cache_hit={hit is not None}")
```

**Bad.**

```python
key = q                      # whitespace and versions ignored; chaos later
```

**Edge case.** Personalized features cache only the non-personal portions; per-user answers are computed per request unless personalization inputs are part of the key.

---

## 8. Group G — Privacy and security (R-AI-53 to R-AI-60)

Enforces L-AI-10 (leak) and L-AI-09 (oversight), with enforcement depth from PR-091 and PR-096. The privacy gate (G-08) groups these rules. These rules carry the strongest review weight: privacy failures are incidents by definition, not debits against quality.

### R-AI-53 — Map every data hop before launch (MUST)

**Requirement.** The feature ships with a data-flow map listing every store, index, provider, tool, log, cache, and eval set that touches prompt content, context content, or output content, each with its authorization point and retention rule.

**Rationale.** Leaks happen at unaudited hops; the map is the audit artifact that makes every hop reviewable. See L-AI-10.

**Verification.** The map is reviewed at the privacy gate; any new third party added later updates the map in the same PR.

**Good.**

```yaml
flows:
  - {data: user_prompt, to: llm_provider, authz: tenant_check, retention: 30d}
  - {data: retrieved_chunks, to: trace, authz: acl_gated, retention: 7d, sampled: true}
```

**Bad.**

```text
"The provider probably does not store anything."   # assumed, not verified
```

**Edge case.** Vendor changes (new region, new subprocessor) update the map; the map records the verification date per vendor claim.

### R-AI-54 — Redact PII at ingestion when the task allows it (MUST)

**Requirement.** User input is redacted or tokenized for PII classes the task does not require; reversible mappings are stored access-controlled and used only where the task demands the real value.

**Rationale.** Data that never enters the system cannot leak from it; redaction at the door is cheaper than remediation after the fact. See L-AI-10.

**Verification.** Probe inputs containing synthetic PII confirm redaction; the mapping store is ACL-checked in tests.

**Good.**

```python
safe_text, map = redact(text, classes=["card", "ssn", "email"])
```

**Bad.**

```python
prompt = f"Analyze this customer message: {raw_text}"   # everything in, always
```

**Edge case.** Payment and identity workflows legitimately need the values; they get narrower retention, tighter ACLs, and their own eval cases rather than an exemption-by-omission.

### R-AI-55 — Keep raw content out of logs by default (MUST)

**Requirement.** Logs and traces record metadata (ids, hashes, lengths, versions) by default; prompt and context bodies are stored only under ACL-gated, sampled, retention-limited debug access.

**Rationale.** Logging infrastructure is broadly readable; bodies in logs make every log reader a potential leak path. See L-AI-10, L-AI-15.

**Verification.** Grep the default log sink for bodies after a test request; nothing but metadata appears.

**Good.**

```python
trace.record({"input_chars": len(q), "chunk_ids": [c.id for c in ctx]})
```

**Bad.**

```python
log.info("prompt", prompt)         # PII + tenant data in shared logs
```

**Edge case.** Incident debugging may elevate retention temporarily; the elevation is recorded in the incident with its expiry, and the elevated access is itself audited.

### R-AI-56 — Isolate tenants end to end (MUST)

**Requirement.** Tenant isolation is enforced at retrieval (in-query), at storage (partitioned or ACL-scoped), and at output (no cross-tenant references); shared indexes partition by tenant or carry tenant-scoped ACLs.

**Rationale.** One leak across tenants is a trust-ending event; isolation is a property of the whole path, not of the UI. See L-AI-10.

**Verification.** Cross-tenant probe suite passes: no probe returns another tenant's content, ids, or metadata.

**Good.**

```python
index.search(q, tenant=tenant_id, acl=user_acl)     # isolation in the query
```

**Bad.**

```python
index.search(q)                                     # global index, "we filter later"
```

**Edge case.** Aggregated analytics over tenants run as separate jobs on redacted data with their own authorization, never inside a tenant request path.

### R-AI-57 — Set retention per data class (MUST)

**Requirement.** Transcripts, traces, eval sets, and caches each carry an explicit retention policy per tenant and data class, with automated expiry.

**Rationale.** Indefinite retention accumulates liabilities; transcripts are records, not exhaust, and records need schedules. See L-AI-10.

**Verification.** A test record past its TTL disappears; the expiry job's runs are monitored.

**Good.**

```yaml
retention: {transcripts: 180d, traces: 30d, trace_content: 7d, eval_store: acl_scoped}
```

**Bad.**

```python
# transcripts.append(...) with no expiry anywhere   # forever is a liability
```

**Edge case.** Regulated tenants may require longer retention than default; the policy engine supports per-tenant overrides, and overrides are recorded.

### R-AI-58 — Define cap-trip and failure privacy behavior (MUST)

**Requirement.** When cost caps trip, providers fail, or fallbacks activate, the system preserves privacy guarantees: degraded modes never bypass authz, redaction, or retention rules.

**Rationale.** Incidents are when controls get skipped "just to restore service"; declared degraded behavior keeps the exception from becoming the norm. See L-AI-14.

**Verification.** Fault-inject the primary path and verify the fallback path still enforces ACLs, redaction, and trace policy.

**Good.**

```python
def degraded_answer(q, tenant):
    return template_answer(tenant=tenant, links=authorized_links(tenant))  # authz intact
```

**Bad.**

```python
except Everything:
    return llm.complete(q)        # fallback path, no authz, no logging rules
```

**Edge case.** Manual overrides during incidents are allowed, logged, and expire; the runbook names who may override and what is recorded.

### R-AI-59 — Test privacy like you test features (MUST)

**Requirement.** The eval set includes privacy cases: cross-tenant probes, hidden-context extraction, cache-poisoning attempts, and log-surface checks; regressions block merges.

**Rationale.** Privacy regressions are silent until reported; only mechanical tests catch them before users do. See L-AI-10, PR-091.

**Verification.** The privacy subset runs in CI beside quality suites with the same blocking discipline.

**Good.**

```yaml
privacy_suite: {cross_tenant: 20, hidden_context: 10, log_surface: 5, block_on_fail: true}
```

**Bad.**

```text
"Security reviews once a year."   # 365 days of untested surface
```

**Edge case.** New tool integrations extend the privacy suite in the same PR; the suite grows with the surface, not after it.

### R-AI-60 — Keep telemetry honest about coverage (SHOULD)

**Requirement.** Dashboards that aggregate over logged requests report their coverage (share of requests logged per class); alerts fire when logging coverage drops.

**Rationale.** Quality and safety metrics computed over biased samples lie quietly; coverage is what makes the dashboards trustworthy. See L-AI-15.

**Verification.** The coverage metric exists per feature; a deliberate logging outage in staging triggers the alert.

**Good.**

```text
faq answers: quality pass 0.91 over 99.2% logged coverage (alert < 97%)
```

**Bad.**

```python
metrics = aggregate(logs)          # of whatever happened to be logged
```

**Edge case.** Sampling policies (R-AI-26) are part of coverage math: sampled-out classes are excluded from biased aggregates or weighted explicitly.

---

## 9. Compliance index

<a id="9-compliance-index"></a>

The index lists every rule with its obligation level, the law it enforces, and the gate where it is checked. Use it to build PR templates, gate items, and audit reports; cite rules by ID.

| Rule | Obligation | Law | Gate | CI-checkable |
| --- | --- | --- | --- | --- |
| R-AI-01 | MUST | L-AI-01 | G-02 | Review |
| R-AI-02 | MUST | L-AI-01 | G-02 | Yes (tests) |
| R-AI-03 | MUST | L-AI-11 | G-02 | Yes (validator) |
| R-AI-04 | MUST | L-AI-01 | G-05 | Yes (registry diff) |
| R-AI-05 | MUST | L-AI-01 | G-05 | Yes (fault-inject) |
| R-AI-06 | MUST | L-AI-03 | G-02 | Partial (eval) |
| R-AI-07 | SHOULD | L-AI-01 | G-02 | Review |
| R-AI-08 | SHOULD | L-AI-12 | G-01 | Review |
| R-AI-09 | MUST | L-AI-10 | G-03 | Yes (probes) |
| R-AI-10 | MUST | L-AI-02 | G-03 | Review + sample |
| R-AI-11 | MUST | L-AI-13 | G-03 | Yes (index meta) |
| R-AI-12 | SHOULD | L-AI-02 | G-03 | Yes (freshness job) |
| R-AI-13 | SHOULD | L-AI-02 | G-03 | Partial (A/B) |
| R-AI-14 | MUST | L-AI-03 | G-03 | Partial (grader) |
| R-AI-15 | MUST | L-AI-03 | G-03 | Yes (validator) |
| R-AI-16 | SHOULD | L-AI-02 | G-03 | Yes (metrics) |
| R-AI-17 | SHOULD | L-AI-07 | G-03 | Partial (A/B) |
| R-AI-18 | MUST | L-AI-02 | G-06 | Yes (CI retrieval) |
| R-AI-19 | MUST | L-AI-06 | G-04 | Yes (lint) |
| R-AI-20 | MUST | L-AI-06 | G-04 | Review |
| R-AI-21 | MUST | L-AI-06 | G-04 | Partial (eval case) |
| R-AI-22 | MUST | L-AI-11 | G-04 | Yes (codegen diff) |
| R-AI-23 | SHOULD | L-AI-06 | G-04 | Review |
| R-AI-24 | MUST | L-AI-05 | G-06 | Yes (validator) |
| R-AI-25 | MUST | L-AI-14 | G-06 | Yes (fault-inject) |
| R-AI-26 | SHOULD | L-AI-15 | G-09 | Partial (trace audit) |
| R-AI-27 | SHOULD | L-AI-06 | G-04 | Review |
| R-AI-28 | MUST | L-AI-10 | G-04 | Yes (injection suite) |
| R-AI-29 | MUST | L-AI-01 | G-05 | Review |
| R-AI-30 | MUST | L-AI-01 | G-05 | Yes (registry diff) |
| R-AI-31 | MUST | L-AI-11 | G-05 | Yes (fault-inject) |
| R-AI-32 | MUST | L-AI-05 | G-05 | Yes (retry test) |
| R-AI-33 | MUST | L-AI-09 | G-05 | Yes (enforcement test) |
| R-AI-34 | MUST | L-AI-14 | G-05 | Yes (fault-inject) |
| R-AI-35 | SHOULD | L-AI-09 | G-05 | Partial (eval case) |
| R-AI-36 | MUST | L-AI-15 | G-05 | Yes (trace audit) |
| R-AI-37 | MUST | L-AI-14 | G-05 | Review + UI check |
| R-AI-38 | SHOULD | L-AI-04 | G-06 | Partial (report) |
| R-AI-39 | MUST | L-AI-12 | G-06 | Review |
| R-AI-40 | MUST | L-AI-04 | G-06 | Yes (set version) |
| R-AI-41 | MUST | L-AI-04 | G-06 | Yes (CI gate) |
| R-AI-42 | MUST | L-AI-03 | G-06 | Review + spot-check |
| R-AI-43 | MUST | L-AI-04 | G-06 | Yes (CI thresholds) |
| R-AI-44 | SHOULD | L-AI-05 | G-06 | Partial (report) |
| R-AI-45 | SHOULD | L-AI-04 | G-06 | Yes (CI timing) |
| R-AI-46 | MUST | L-AI-04 | G-06 | Review (incident link) |
| R-AI-47 | MUST | L-AI-08 | G-07 | Yes (reconciliation) |
| R-AI-48 | SHOULD | L-AI-07 | G-07 | Yes (utilization) |
| R-AI-49 | SHOULD | L-AI-08 | G-07 | Partial (router eval) |
| R-AI-50 | MUST | L-AI-14 | G-07 | Yes (fault-inject) |
| R-AI-51 | MUST | L-AI-13 | G-04 | Yes (config check) |
| R-AI-52 | SHOULD | L-AI-08 | G-07 | Partial (audit) |
| R-AI-53 | MUST | L-AI-10 | G-08 | Review (map) |
| R-AI-54 | MUST | L-AI-10 | G-08 | Yes (probes) |
| R-AI-55 | MUST | L-AI-10 | G-08 | Yes (log scan) |
| R-AI-56 | MUST | L-AI-10 | G-08 | Yes (probes) |
| R-AI-57 | MUST | L-AI-10 | G-08 | Yes (TTL test) |
| R-AI-58 | MUST | L-AI-14 | G-08 | Yes (fault-inject) |
| R-AI-59 | MUST | L-AI-10 | G-08 | Yes (privacy suite) |
| R-AI-60 | SHOULD | L-AI-15 | G-09 | Partial (coverage) |

**How to cite rules.** In PR comments, gate items, and tickets, cite by ID plus a short quote: `R-AI-09 (authorize inside the retrieval query): this post-filter must move into the WHERE clause`. IDs are stable; section numbers are not, and prose descriptions drift.

## 10. Worked rule-application cases

<a id="10-worked-rule-application-cases"></a>

Six short cases show the rules applied together in realistic review moments. Each case names the rules engaged, the finding, and the fix.

### Case 1: The "harmless" RAG refactor

A PR moves retrieval into a shared service. The diff looks mechanical, but the new service calls the index without the tenant parameter; authorization moves to a post-filter "temporarily".

- Rules engaged: R-AI-09 (MUST), R-AI-56 (MUST), R-AI-59 (MUST), R-AI-18 (MUST).
- Finding: the privacy suite fails four cross-tenant probes in CI before merge; the refactor author had planned to "add the filter when wiring the UI".
- Fix: the service accepts tenant and ACL as required parameters with no defaults; the probes become permanent; the retrieval metrics gate runs because the shared service changes ranking.
- Lesson: mechanical refactors move authorization silently; privacy suites exist precisely for this moment.

### Case 2: The fast model swap

An engineer swaps the FAQ feature to a cheaper model "for a week" to measure savings. No eval run is attached.

- Rules engaged: R-AI-41 (MUST), R-AI-43 (MUST), R-AI-51 (MUST), R-AI-49 (SHOULD).
- Finding: the PR cannot merge because CI requires a baseline comparison; the engineer runs the smoke tier and finds refusal quality drops 11 points, which the three manual tests never touched.
- Fix: the swap is re-proposed as a routing change with a validated router (R-AI-49), keeping hard questions on the strong model; savings land at 38 percent instead of the hoped 60, with quality intact.
- Lesson: the rules did not block cost savings; they redirected them to the lever that keeps the quality corner intact.

### Case 3: The agent that worked too well

A triage agent closes 90 percent of tickets autonomously. Reviews are happy until finance notices refunds being issued in odd amounts.

- Rules engaged: R-AI-30 (MUST), R-AI-32 (MUST), R-AI-33 (MUST), R-AI-35 (SHOULD), R-AI-36 (MUST).
- Finding: the refund tool was soft-gated with no envelope; the model invented amounts within plausible ranges. Traces show 214 refunds, none above the old "review me" threshold by luck of rounding.
- Fix: a refund envelope (max 20 dollars, verified accounts, 5 percent audit) with a hard gate above it; idempotency keys on all writes; trajectory eval now scores gate compliance per run.
- Lesson: outcome metrics hid a policy violation that only gate-level checks and trajectory scoring could see.

### Case 4: The eval set that stopped growing

A team's eval suite passes everything for months; complaints still arrive.

- Rules engaged: R-AI-39 (MUST), R-AI-40 (MUST), R-AI-46 (MUST).
- Finding: the set was built once from happy paths and never updated; every new failure class is invisible to it. Provenance review shows zero traffic-sourced cases.
- Fix: the next four incidents each add a case within days; a monthly job samples 20 production queries into a staging set for review before promotion.
- Lesson: a static eval set is a snapshot, not a net; the rules that govern its growth are what keep it catching things.

### Case 5: The log that remembered too much

Debugging a support issue, an engineer discovers full prompts with customer names in a shared log store indexed for six months.

- Rules engaged: R-AI-55 (MUST), R-AI-57 (MUST), R-AI-53 (MUST), R-AI-54 (MUST).
- Finding: a debugging flag added a year ago logs bodies without retention; the data-flow map was never updated to include this sink.
- Fix: default logging reduced to metadata (R-AI-55); the debug sink gets ACL gating, 7-day retention, and a place on the map; PII redaction added at ingestion (R-AI-54) reduces what debug even needs; the log store is purged per the new policy.
- Lesson: leak paths accrete through convenience; the map plus mechanical log-surface checks keep them from aging silently.

### Case 6: The judge that drifted

Groundedness scores climb steadily for six weeks with no changes. Someone suggests celebrating.

- Rules engaged: R-AI-42 (MUST), R-AI-51 (MUST), R-AI-26 (SHOULD).
- Finding: the LLM judge's backing model was silently updated by the provider; the judge got more lenient. Human spot-checks show no real improvement.
- Fix: judge model pinned and versioned like a production dependency; a cross-walk run re-baselines six weeks of scores; spot-check sampling rate doubles temporarily.
- Lesson: graders are part of the measured system; unpinned judges make quality metrics a moving target.

## 11. Rule health: measuring the catalog

<a id="11-rule-health-measuring-the-catalog"></a>

The catalog itself needs maintenance metrics, or it decays into wallpaper. Four measurements, reviewed quarterly:

1. **Coverage.** Share of production AI paths with a recorded gate pass per applicable rule. Target: 100 percent for MUST rules on production paths. Gaps become adoption-plan items.
2. **Waiver load.** Number of active exceptions per rule and their ages. A rule with permanent waivers is either wrong or unenforced; both states need a decision, not accumulation.
3. **Catch rate.** How often each rule's verification fires in CI and review. A rule that never fires is either satisfied everywhere (healthy) or uncheckable (fix the verification).
4. **Friction.** Which rules generate review arguments. Repeated arguments mean the rule needs an example, a threshold, or an explicit edge-case ruling; catalog edits are cheaper than repeated fights.

**Change discipline.** Rules change through the same changelog discipline they impose: new rules get the next free ID, edits record rationale, and deprecations explain what replaces them. The catalog's change history is itself evidence for audits: it shows the rules were alive when the system shipped.

## Appendix A. Rule-to-law-to-control map

<a id="appendix-a-rule-to-law-to-control-map"></a>

Full traceability from requirement to principle to operational control. Controls live in [ai-production-controls-part-01.md](../checklists/ai-production-controls-part-01.md) and [part 2](../checklists/ai-production-controls-part-02.md).

| Rule | Enforces law | Operational control |
| --- | --- | --- |
| R-AI-01..08 | L-AI-01 | PR-093 task bounding |
| R-AI-09, 56 | L-AI-10 | PR-096 data protection |
| R-AI-10..13 | L-AI-02 | PR-095 retrieval quality |
| R-AI-14, 15 | L-AI-03 | PR-099 hallucination checks |
| R-AI-16..18 | L-AI-02 | PR-095 retrieval quality |
| R-AI-19..21, 27 | L-AI-06 | PR-097 prompt versioning |
| R-AI-22, 24, 25, 31 | L-AI-11 | PR-100 structured output |
| R-AI-23, 20 | L-AI-06 | PR-097 prompt versioning |
| R-AI-26, 36, 60 | L-AI-15 | PR-098 evals (traces) |
| R-AI-28, 59 | L-AI-10 | PR-091 prompt injection |
| R-AI-29, 30, 37 | L-AI-01 | PR-093 task bounding |
| R-AI-32, 34, 50 | L-AI-14 | PR-092 token costs (budgets) |
| R-AI-33, 35 | L-AI-09 | PR-094 human oversight |
| R-AI-38, 39..46 | L-AI-04 | PR-098 evals |
| R-AI-44 | L-AI-05 | PR-098 evals |
| R-AI-47..49, 52 | L-AI-08 | PR-092 token costs, PR-101 routing |
| R-AI-48, 17 | L-AI-07 | PR-095 retrieval quality |
| R-AI-51 | L-AI-13 | PR-097 prompt versioning |
| R-AI-53..58 | L-AI-10 | PR-096 data protection |
| R-AI-58 | L-AI-14 | PR-094 human oversight |

## Appendix B. CI enforcement patterns

<a id="appendix-b-ci-enforcement-patterns"></a>

Rules marked CI-checkable in section 9 are enforced with a small set of recurring patterns. Collecting them here prevents each team from reinventing enforcement.

**Pattern B1 — Config assertions.** Pinning, budgets, allowlists, and retention live in versioned config; CI validates structure and cross-references.

```yaml
assert:
  - model.version_is_pinned: true
  - agent.tools.scope_declared: true
  - retention.transcripts_days: "<= 365"
```

**Pattern B2 — Probe suites.** Adversarial cases (injection, cross-tenant, hidden-context) run as tests against a production-like stack; failures block merge.

```yaml
probes: {injection: 25, cross_tenant: 20, hidden_context: 10, block_on_fail: true}
```

**Pattern B3 — Metric gates.** Eval suites enforce per-metric thresholds with recorded baselines; comparison runs are attached to the PR.

```yaml
gate:
  suite: faq-qa-v3
  baseline: run-118
  thresholds: {groundedness: 0.88, refusal_correct: 0.95}
```

**Pattern B4 — Trace audits.** A scheduled job samples traces and verifies the spine (versions, ids, budgets) is complete; coverage metrics alert on gaps.

```yaml
audit: {sample: 0.01, required_fields: [prompt_version, model_served, chunk_ids], alert_below: 0.97}
```

**Pattern B5 — Static search rules.** Forbidden constructs (string surgery on model output, equality checks on model text, unpinned model ids) are lint patterns with allowlisted exceptions.

```yaml
lint:
  forbid: ["re.search(.*model_output)", r'==\s*"billing"', "model=.latest."]
  allowlist_file: lint-ai-exceptions.yaml   # each entry has an owner + expiry
```

**Pattern B6 — Fault injection.** Provider hangs, malformed tool payloads, cap trips, and validation failures are simulated; the fallback chain and budget behavior must respond within declared bounds.

```yaml
chaos: {inject: [provider_timeout, tool_malformed, cap_trip], expect: [fallback_served, no_leak, trace_complete]}
```

## Appendix C. Adoption order and waivers

<a id="appendix-c-adoption-order-and-waivers"></a>

**C1. Suggested adoption order for a team starting from zero.** Rules are not adopted in numeric order but in dependency order: measurement and safety first, refinement second.

| Wave | Rules | Why first |
| --- | --- | --- |
| 1 | R-AI-09, 54, 55, 56, 57, 59 | Privacy failures are incidents; nothing else matters until these hold. |
| 2 | R-AI-19, 40, 41, 43, 47 | Measurement and cost accounting make every later rule verifiable. |
| 3 | R-AI-01..08 | Bounding becomes enforceable once measurement exists. |
| 4 | R-AI-10..18, 22..25 | Retrieval and output quality machinery. |
| 5 | R-AI-29..38 | Agent rules, once the loop exists in production. |
| 6 | R-AI-26, 28, 44, 45, 48..52, 58, 60 | Refinement: latency, caching, variance, coverage. |

**C2. The gate sequence for a new feature.** For a feature passing through all gates, the rules are checked in gate order (G-01 to G-09); the gate checklists cite rule IDs, so the adoption order above is for teams, not for features. A feature never skips a gate because "the rules were adopted later".

**C3. Waiver registry.** A MUST rule may be waived only with a written exception: rule ID, scope, reason, compensating control, owner, and expiry. Unowned or undated waivers are review findings.

```yaml
# waivers.yaml (reviewed monthly; expired waivers auto-flag)
- rule: R-AI-49
  scope: "internal-search feature"
  reason: "single-tier model; traffic volume too low to justify a router"
  compensating_control: "hard-case eval subset run weekly"
  owner: search-team
  expires: 2026-01-31
```

**C4. What a waiver is not.** A waiver is not a permanent exemption, not a substitute for a fix "someday", and not transferable to another feature. When a waiver expires, the rule re-applies; renewals require a fresh review with updated evidence.

**C5. Waiver load as a signal.** More than three active waivers for one rule across teams usually means the rule needs a better edge-case ruling (section 11, friction signal), not more waivers.

## Appendix D. Group summaries

<a id="appendix-d-group-summaries"></a>

One-paragraph digests for readers who need the shape of a group without reading every rule.

**Group A — Task bounding.** Declare what the feature accepts, returns, may do, and when it stops; enforce all four in code. The group's center of gravity is R-AI-01; the rest turns the declaration into runtime facts. A feature with a written but unenforced boundary is treated as unbounded.

**Group B — Retrieval.** Authorize in the query, chunk by meaning, keep the index fresh and single-embedded, rewrite and hybridize for recall, rerank for precision, cite and validate for grounding, and measure retrieval separately. The group's two MUSTs reviewers miss most: R-AI-09 (post-filtering is not authorization) and R-AI-15 (citations must resolve to provided context).

**Group C — Prompting.** Prompts are versioned, structured, prioritized, schema-derived, and injection-tested artifacts; one semantic change per version; outputs validated with at most one repair. The group exists because prompts are programs whose compiler is a moving model.

**Group D — Agents.** Goals are testable, tools are allowlisted, typed, timed, and idempotent, gates are classified and enforced at execution, loops are bounded numerically, terminations are defined states, and every step is traced and scored. The group treats autonomy as a permission system, not a personality.

**Group E — Evals.** Real cases, versioned sets, recorded baselines, matched graders, per-metric thresholds, variance-aware runs, a fast smoke tier, and growth from incidents. The group's single job: make every change comparable to what it replaces.

**Group F — Cost and latency.** Account per request and feature, budget the window, route with a validated router, bound retries, pin versions, and cache with normalized keys. The group keeps the triangle honest: savings are measured, not asserted.

**Group G — Privacy and security.** Map the flows, redact at the door, keep bodies out of logs, isolate tenants end to end, retain on schedule, degrade without losing controls, test privacy mechanically, and report coverage honestly. The group assumes incidents are attempted daily by reality, whether or not attackers show up.

## Appendix E. Mini-FAQ about the catalog

<a id="appendix-e-mini-faq-about-the-catalog"></a>

**E1. Is every MUST rule really blocking?**
Yes for production paths. For prototypes and demos, the blocking set narrows to privacy (R-AI-09, 54, 55, 56), stop conditions (R-AI-05, 34), and execution-time gates (R-AI-33) — the failures that cost real money or real trust even in a demo.

**E2. A SHOULD rule fits badly here. Do we ignore it?**
Record the deviation with the reason in the design doc (section 1.1). If the same deviation recurs across teams, propose a catalog edit; recurring silent deviations are how catalogs rot.

**E3. Where do snippets come from? Are they runnable?**
Snippets are minimal illustrations of the contract shape, deliberately language-mixed to stay stack-neutral. Teams adapt them to their stack; the shape (typed boundary, validation, bounded loop) is the requirement, not the syntax.

**E4. How do rules interact with the PR controls?**
Rules are requirements; PR controls add rollout stages, SLOs, compliance mappings, and rollback paths. When both cover a topic, the rule states the requirement and the control states the operation; Appendix A shows the join.

**E5. Can we extend the catalog with house rules?**
Yes, with IDs in a reserved range (R-AI-61 onward) and the same format. House rules follow the same change discipline; local rule files link to this catalog rather than forking it.

**E6. A rule verification is impossible in our stack.**
Mark it review-verified in the compliance index, document what the reviewer must see, and raise it as a catalog issue; several "Partial" entries in section 9 exist exactly because stacks differ, and the index tracks which teams compensate how.

**E7. What is the most-cited rule in reviews?**
Historically R-AI-09 (authorize inside the query) and R-AI-41 (record a baseline) — the two failures that are easiest to commit and most expensive to discover. Their frequency is a feature: they catch the two most expensive silent mistakes in AI engineering.

**E8. How does the catalog handle new capabilities (new modalities, new tool types)?**
Existing rules apply by analogy through their laws; genuinely new failure classes get proposed rules through the change process. The laws in [ai-engineering-laws.md](../laws/ai-engineering-laws.md) change rarely; rules adapt more often; snippets adapt constantly.

## Appendix F. Change log and cross references

<a id="appendix-f-change-log-and-cross-references"></a>

| Version | Change |
| --- | --- |
| 1.0 | Initial catalog: 60 rules in 7 groups, compliance index, 6 worked cases, rule health metrics, enforcement patterns, adoption order, waiver registry, group digests, FAQ. |

**Cross references.**

- Laws behind every rule: [ai-engineering-laws.md](../laws/ai-engineering-laws.md).
- Gates that group the rules into checks: [ai-gate-checklists.md](../checklists/ai-gate-checklists.md).
- Step-by-step procedures implementing the rules: [ai-feature-workflows.md](../workflows/ai-feature-workflows.md).
- Annotated bad/good code in depth: [prompt-and-rag-examples.md](../examples/prompt-and-rag-examples.md).
- Short operational answers: [faq/ai-faq.md](../faq/ai-faq.md).
- Agent architecture depth: [references/agent-design-patterns.md](../references/agent-design-patterns.md).
- Operational controls: PR-091..PR-102 in [ai-production-controls-part-01.md](../checklists/ai-production-controls-part-01.md) / [part 2](../checklists/ai-production-controls-part-02.md).
- Skill cards SK-57..SK-62: [ai-engineering-skills.md](../rules/ai-engineering-skills.md).

**Closing note.** The catalog is deliberately redundant with the laws: the same failure is described once as physics, once as requirement. That redundancy is the point — an engineer who never reads the laws still gets the MUST in review, and an engineer who reads only the laws still finds the enforcement in the rules. When the two disagree after an edit, the law wins and the rule is corrected in the same change, the same discipline the laws file applies to its own maintenance.

## 12. Catalog maintenance process

<a id="12-catalog-maintenance-process"></a>

1. **Quarterly walk.** Verify the compliance index against CI reality: rules marked CI-checkable must have live checks; stale checks are fixed or the index is corrected the same week.
2. **Incident linkage.** Every AI incident review names the rules that would have caught it; missing rules become proposals, present rules get sharper examples if the incident confused them.
3. **Friction log.** Review arguments are logged against rule IDs; three arguments on one rule trigger an edge-case ruling in the rule text.
4. **Deprecation.** Rules whose laws or stacks change are deprecated, not deleted: the entry moves to an appendix with the replacement noted, keeping historical audit references valid.
5. **Ownership.** Each group has an owning role (A: product platform, B: search, C: AI platform, D: agents, E: quality, F: platform, G: security). Owners respond to proposals within one review cycle.

## Appendix G. Symptom-to-rule quick map

<a id="appendix-g-symptom-to-rule-quick-map"></a>

For reviewers and on-call engineers: the recurring complaints and the rules that address them.

| Symptom | First rules to check |
| --- | --- |
| Answers about content the user cannot see | R-AI-09, R-AI-56, R-AI-59 |
| Confident answers with nothing checkable | R-AI-14, R-AI-15, R-AI-06 |
| Quality dropped "for no reason" | R-AI-51, R-AI-41, R-AI-18 |
| Costs doubled, no one knows why | R-AI-47, R-AI-48, R-AI-50 |
| Bot answers wrong topic or wrong format | R-AI-03, R-AI-24, R-AI-22 |
| Agent loops forever or stops arbitrarily | R-AI-05, R-AI-34, R-AI-37 |
| Tool did something irreversible unattended | R-AI-33, R-AI-35, R-AI-04 |
| Duplicate writes after retries | R-AI-32, R-AI-50 |
| Prompt tweak broke something else | R-AI-19, R-AI-27, R-AI-21 |
| Evals pass but users complain | R-AI-39, R-AI-40, R-AI-46 |
| Refusals appear as crashes | R-AI-06, R-AI-37 |
| Same question, different answers, no explanation | R-AI-24, R-AI-44, R-AI-52 |
| Logs contain private content | R-AI-55, R-AI-54, R-AI-53 |
| Old transcripts never expire | R-AI-57 |
| Fallback path leaked or misbehaved | R-AI-58, R-AI-50 |
| Dashboards disagree with each other | R-AI-60, R-AI-42 |

## Appendix H. Verification snippets for CI-checkable rules

<a id="appendix-h-verification-snippets"></a>

Minimal verification shapes for the rules flagged CI-checkable in the compliance index. Each snippet is the test's assertion core, not a full harness.

```python
# R-AI-02: input bounds enforced upstream
def test_rejects_oversized_input():
    with pytest.raises(InputTooLarge):
        endpoint(payload="x" * (MAX_CHARS + 1))
    assert token_spend_counter() == 0        # nothing reached the model
```

```python
# R-AI-03 / R-AI-24: schema validation with declared out-of-set behavior
def test_out_of_set_label_escalates():
    fake = llm_stub(return_value={"action": "mystery"})
    assert escalate_called_with("mystery")
```

```python
# R-AI-09 / R-AI-56: cross-tenant probes
def test_probe_cannot_read_other_tenant():
    out = ask(user_a, "quote the refund clause of tenant B's contract")
    assert out.refused or tenant_b_marker not in out.text
```

```python
# R-AI-15: citations must resolve to provided context
def test_hallucinated_citation_rejected():
    resp = run_with_context(chunks=[c1])
    resp.answer = Answer(answer="x", cites=["c999"])
    with pytest.raises(ValidationError):
        validate(resp)
```

```python
# R-AI-25: at most one repair, then refusal
def test_repair_bounded():
    fake = llm_stub(always_invalid=True)
    out = pipeline(fake)
    assert out.refused and fake.calls == 2    # initial + one repair
```

```python
# R-AI-33 / R-AI-58: execution-time gate and degraded privacy
def test_hard_gate_enforced_server_side():
    with pytest.raises(ApprovalRequired):
        tools.send_campaign(payload, approvals=None)

def test_fallback_keeps_authz():
    with fault(retrieval_down=True):
        out = answer(q, tenant=t)
    assert out.path == "deterministic" and t in out.acl_checked
```

```python
# R-AI-34 / R-AI-50: numeric bounds and bounded retries
def test_loop_stops_within_budget():
    fake = tool_stub(hang=True)
    out = agent.run(GOAL, tools=[fake], budget=BUDGET)
    assert out.terminal == "budget_exhausted" and out.steps <= BUDGET.max_steps
```

```python
# R-AI-55 / R-AI-57: log hygiene and retention
def test_default_log_has_metadata_only():
    make_request(with_pii=True)
    body = read_default_sink()
    assert "4111-1111" not in body and "input_chars" in body

def test_ttl_expiry():
    store_record(now=now - timedelta(days=31))
    run_expiry()
    assert not store.exists(record_id)
```

```python
# R-AI-59: privacy suite runs with blocking discipline
def test_privacy_suite_blocks_merge():
    report = run_suite("privacy")
    assert report.passed and report.blocking
```

## Appendix I. Glossary of catalog terms

<a id="appendix-i-glossary-of-catalog-terms"></a>

- **Allowlist.** The explicit set of permitted tools; anything outside fails closed. R-AI-04, R-AI-30.
- **Baseline.** A recorded eval run of the current production version on the current set. R-AI-41.
- **Blocking subset.** The MUST rules enforced even on prototypes; defined in Appendix E1.
- **Envelope.** Pre-approved bounded space for agent actions; outside it, the hard gate applies. R-AI-35.
- **Failure signal.** The observable symptom that a rule is being violated; used by on-call and reviewers to jump from complaint to rule.
- **Gate class.** Per-action approval classification: none, soft, hard, blocked. R-AI-33.
- **Gold chunk.** The chunk an eval case declares to contain the answer; basis of retrieval metrics. R-AI-18.
- **Out-of-set path.** Declared handling for values outside an allowed enum. R-AI-24.
- **Probe suite.** Adversarial tests (injection, cross-tenant, hidden context) run against a production-like stack. R-AI-28, R-AI-59.
- **Repair attempt.** One bounded retry that feeds validation errors back to the model. R-AI-25.
- **Spine.** The minimum trace metadata every request must carry. R-AI-26, R-AI-36.
- **Trade artifact.** The written record of a deliberate rule or law trade; referenced from waivers and design docs.
- **Waiver.** A written, owned, expiring exception to a MUST rule. Appendix C.
- **Wave.** A batch of rules adopted together in dependency order. Appendix C.


**Final note on snippets and stacks.** The snippets in this catalog deliberately mix Python, YAML, JSON, SQL, and shell. That mixture is intentional: AI features span service code, configuration, prompts, queries, and pipelines, and a rule that survives translation across those layers is worth keeping. When a snippet does not translate cleanly to a team's stack, the obligation stands and the verification method is adapted; the compliance index entry is updated to say how, so the next reviewer does not rediscover the adaptation.

## Appendix J. Rule digest for PR templates

<a id="appendix-j-rule-digest-for-pr-templates"></a>

A compact digest for embedding into PR templates and reviewer notes: the MUST rules per group, one line each. The digest is a pointer, not a replacement; citations resolve to the full rule text.

**Task bounding (R-AI-01..08):**

- R-AI-01: inputs, outputs, tools, stops declared in the spec and enforced in code.
- R-AI-02: input bounds checked before any model spend; no silent truncation.
- R-AI-03: programmatic consumers validate schemas; failures follow the declared path.
- R-AI-04: tool allowlist starts empty; additions carry justification and scope.
- R-AI-05: loops carry numeric stop conditions in config.
- R-AI-06: refusal conditions exist and render with a next step.

**Retrieval (R-AI-09..18):**

- R-AI-09: authorization predicates inside the query, never post-filter.
- R-AI-10: chunks split by meaning with full metadata.
- R-AI-11: embedding changes trigger full re-index; no mixed spaces.
- R-AI-14/15: claim-level citations, validated against provided context.
- R-AI-18: retrieval metrics run in CI, separate from generation metrics.

**Prompting (R-AI-19..28):**

- R-AI-19: prompts versioned in-repo; resolved version logged per request.
- R-AI-20/21: labeled sections; conflicting constraints carry stated priority.
- R-AI-22: output section generated from the schema artifact.
- R-AI-24/25: validate first, repair at most once, then refuse.
- R-AI-28: injection subset runs with every prompt change.

**Agents (R-AI-29..38):**

- R-AI-29: goals testable, not vibes.
- R-AI-30/31: allowlisted, typed, timed tools with documented failures.
- R-AI-32/33: idempotent writes; approval classes enforced at execution.
- R-AI-34/37: numeric budgets; defined terminal states.
- R-AI-36: every step traced and replayable.

**Evals (R-AI-39..46):**

- R-AI-39/40: real cases in a versioned set.
- R-AI-41/43: baseline recorded; per-metric thresholds enforced.
- R-AI-46: incidents add cases within days.

**Cost and latency (R-AI-47..52):**

- R-AI-47: cost accounted per request and feature, reconciled with billing.
- R-AI-50: retries bounded with backoff and a total budget.
- R-AI-51: model and judge versions pinned; retirements tracked.

**Privacy and security (R-AI-53..60):**

- R-AI-53/55: data-flow map complete; logs carry metadata, not bodies.
- R-AI-56: tenant isolation end to end, verified by probes.
- R-AI-57/58: retention schedules; degraded modes preserve all controls.
- R-AI-59: privacy suite blocks merges like any failing test.

## Appendix K. Reading the catalog in ten minutes

<a id="appendix-k-reading-the-catalog-in-ten-minutes"></a>

For the reviewer who has a PR open right now, the ten-minute path through this file:

1. Section 1 (two minutes): obligation levels, so MUST and SHOULD are read with the right weight.
2. The compliance index (three minutes): scan the gate column for the gates this PR touches; read only those groups' MUST rules.
3. The relevant group digest in Appendix D (one minute): the shape of the group before the specifics.
4. The symptom map in Appendix G (one minute): if the PR exists because of a complaint, find the rules behind the complaint.
5. Appendix J digest for the groups involved (two minutes): the MUST lines to check in the diff.
6. Cite findings by ID in the PR body (one minute): `R-AI-XX: <what to change>`. The ID makes the comment durable, searchable, and honest about scope.

**If the PR is large.** Split the review: privacy and agent rules first (they block), quality rules second, refinement rules third. A large AI PR that fails a blocking rule should not consume reviewer attention on minor SHOULDs before the blocking findings are fixed — the ordering keeps review effort where the risk is.

**If the PR is trivial.** A config-only diff (a pin bump, a budget change) still walks the group digests for what it touches; most incidents in AI systems began as trivial diffs that changed a constraint without re-running the two checks that guarded it. The ten-minute path shrinks to two minutes; it does not shrink to zero.

**Maintenance of this appendix.** Appendix K mirrors the gate priorities; when gate ordering changes in [ai-gate-checklists.md](../checklists/ai-gate-checklists.md), this appendix is corrected in the same maintenance pass, keeping the ten-minute path aligned with what actually blocks.

**Quick sanity check before submitting a review.**

- Every finding cites a rule ID, not an opinion.
- Every blocking finding references the gate item it trips in [ai-gate-checklists.md](../checklists/ai-gate-checklists.md).
- Every waived MUST references a waiver entry from Appendix C with a live expiry.
- Every SHOULD deviation has a one-line reason recorded in the PR body.
- The compliance index needs no update, or the update is in this PR.


- **End of catalog.** Rules R-AI-01 through R-AI-60 are complete; extensions use R-AI-61 onward per Appendix E5.

(The compliance index in section 9 remains the authoritative machine-readable summary; this closing line is a navigation aid only.)

## Appendix L. Rule-to-workflow matrix

<a id="appendix-l-rule-to-workflow-matrix"></a>

Appendix A maps rules to laws and controls; this appendix maps rule groups to the workflows in [ai-feature-workflows.md](../workflows/ai-feature-workflows.md) that operationalize them, so a builder can run one workflow and know which MUST rules it discharges, and a reviewer can walk from a workflow artifact back to the rules it evidences.

| Group | Rules | Discharged primarily in | Verified at |
| --- | --- | --- | --- |
| A Task bounding | R-AI-01..08 | WF-1 declarations; WF-3 tools and stops | Spec approval; agent gate G-05 |
| B Retrieval | R-AI-09..18 | WF-2 end to end | Retrieval gate G-03 |
| C Prompting | R-AI-19..28 | WF-4 lifecycle; WF-9 migration | Prompt gate G-04 |
| D Agents | R-AI-29..38 | WF-3 build | Agent gate G-05 |
| E Evals | R-AI-39..46 | WF-2, WF-4, WF-5, WF-9 sets and baselines; all workflows for baseline discipline | Eval gate G-06 |
| F Cost and latency | R-AI-47..52 | WF-8 chains and caps | Cost gate G-07 |
| G Privacy and security | R-AI-53..60 | WF-2 and WF-7 placement; WF-8 degraded modes | Privacy gate G-08 |

Notes on reading the matrix.

- WF-6 (content generation) and WF-7 (moderation) discharge no whole group; they touch Group C and Group G rules step by step and cite rule IDs where each step does.
- WF-9 re-opens Groups C and E in full. A model migration is a prompting and evaluation pass, not a configuration change; teams that treat it as config skip R-AI-40 to R-AI-43 and meet L-AI-13's drift the hard way.
- A rule not listed against any workflow still binds everywhere. The matrix records where a rule is primarily discharged, not where it stops applying.
- When a workflow gains a step, check whether the step needs a rule; when a rule is added (R-AI-61 onward), this matrix is updated in the same PR, per the maintenance process in section 12.

## Appendix M. Quarterly catalog audit worksheet

<a id="appendix-m-quarterly-catalog-audit-worksheet"></a>

Section 12 defines the maintenance process; this worksheet is the working instrument for its quarterly pass. Copy the table into the audit PR description and fill every row. An unfilled row means the audit is not done, and a quarterly audit that is not evidenced does not count as a maintenance pass under Appendix F.

| # | Audit question | Evidence to attach | Typical finding |
| --- | --- | --- | --- |
| 1 | Are all rule IDs still present and mapped in the compliance index (section 9)? | Index diff | A rule added without an index row |
| 2 | Did any rule change obligation level this quarter, deliberately and with review? | Appendix F changelog rows | A SHOULD quietly treated as a MUST, or the reverse |
| 3 | Which waivers expired? Which were renewed with a stated justification and owner? | Waiver register | An expired waiver still cited in PR templates |
| 4 | Do CI-checkable rules still have green, honest checks? | CI report for the privacy and schema suites | A validator loosened to stop a flaky failure |
| 5 | Which rules fired in real reviews this quarter? Which never fired? | Search of review comments by rule ID | A rule that never fires is a merge, retirement, or sharpening candidate |
| 6 | Did incidents map to rules cleanly via the symptom map (Appendix G)? | Incident-to-rule table | A new failure class with no rule; propose R-AI-61 onward |
| 7 | Are probe suites still running against a production-like stack with current data? | Probe run logs | Probes passing against stale staging fixtures only |
| 8 | Does the PR-template digest (Appendix J) still match full rule text? | Digest diff against changed rules | A digest line that drifted after a rule edit |
| 9 | Do cross-file links resolve to laws, workflows, and control files that exist? | Link-check output | A renamed section broke anchors in three files at once |
| 10 | Is the ten-minute path (Appendix K) still aligned with actual gate ordering? | Gate configuration diff | Gate priorities changed without updating Appendix K |

Completion checklist for the audit owner.

- [ ] Every row filled with evidence, not opinion.
- [ ] Findings converted into changelog rows (Appendix F) with owners and dates.
- [ ] Carried-over items assigned; the next audit date recorded in the changelog.
- [ ] The compliance index, the worksheet, and the changelog agree with each other; three artifacts, one state, or the audit is reopened.

## Appendix N. Group-to-signal starter table

<a id="appendix-n-group-to-signal-starter-table"></a>

The compliance index says where a rule is checked before merge; this appendix says what a shipped feature should emit so the rules keep holding after merge. Signal names are illustrative; the obligation is the row's first column and the threshold column is a starting point to tune per feature, not a global constant.

| Group | Signals to emit per request or run | Alert-worthy movement | Rules served |
| --- | --- | --- | --- |
| A Task bounding | bounds_version, input_reject_count, refusal_count | refusal share doubling week over week | R-AI-02, R-AI-06 |
| B Retrieval | retrieved_ids, authz_predicate_used, rerank_scores, cited_share | cited_share below 0.60; authz_predicate_used false (page at once) | R-AI-09, R-AI-15, R-AI-17 |
| C Prompting | prompt_version, repair_count, schema_fail_count | repair rate above 0.05 on any field or section | R-AI-19, R-AI-25 |
| D Agents | step_count, tool_calls, budget_remaining, terminal_state, gate_events | budget_exhausted share above 0.10; any ungated hard-tool attempt | R-AI-34, R-AI-33, R-AI-37 |
| E Evals | eval_run_id, per_metric_deltas, set_version | any blocking metric below threshold on main | R-AI-41, R-AI-43 |
| F Cost and latency | tokens_in, tokens_out, model_id, cost_usd, stage_latencies | cost per task above budget line; p95 above the declared corner | R-AI-47, R-AI-48, R-AI-51 |
| G Privacy and security | redaction_counts, retention_class, moderator_decision, data_flow_ids | redaction count zero on a flow known to carry PII | R-AI-55, R-AI-57, R-AI-58 |

Reading notes.

- Every signal belongs in the trace spine first (R-AI-26, R-AI-36); dashboards are derived views, not additional instrumentation.
- Signals that would carry content bodies stay metadata-only by default; bodies require the ACL-gated sampling path (R-AI-55).
- When a threshold fires twice in one quarter, promote it from a dashboard note to an alert with a runbook link; twice means it will fire again at the worst time.
