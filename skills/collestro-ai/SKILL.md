---
name: collestro-ai
description: Use when adding an AI feature, RAG pipeline, agent, prompt, or evaluation. Enforces bounded tasks, grounded answers, human oversight, measurable quality, and cost safety.
---

# Collestro AI

AI features fail in predictable ways: unbounded prompts, unverified output, private-data leakage, runaway cost, and quality regressions that nobody measures. This skill exists to make AI features useful, bounded, and operable.

**Author:** @CrazyPeshal

## When to activate

- Adding a model-powered feature to a product.
- Building retrieval, RAG, or an agent.
- Writing or changing a production prompt.
- Evaluating quality, cost, or safety.

Do not activate when a deterministic algorithm solves the problem more reliably.

## Workflow

1. **Define the user task and the value of AI.** State why a model is necessary.
2. **Choose the pattern.** Deterministic logic, retrieval, generation, or an agent.
3. **Bound the task.** Define inputs, outputs, tools, stop conditions, and limitations.
4. **Ground the output.** Retrieve authorized context, cite sources, and validate structure.
5. **Add guardrails.** Human oversight for high-impact actions, rate limits, and abuse controls.
6. **Instrument.** Quality, cost, latency, and failure modes.
7. **Evaluate.** Build a representative eval set and compare against a baseline.
8. **Ship with monitoring.** Watch quality, cost, and safety together.

## Standards

- **AI is not the default solution.** Use it when fuzziness, language, or personalization justifies it.
- **Bound the task.** Clear system prompt, schema, and allowed tools.
- **Ground factual claims.** Retrieval, citations, and validation.
- **Human oversight for high-impact actions.** Payments, deletions, external communication.
- **Measure quality, cost, and latency.** A demo is not a product.
- **Protect private data.** Authorization filters, redaction, and retention limits.
- **Evaluate before launch and after changes.**

## Implementation guidance

### Choosing a pattern

Use deterministic logic for exact rules, arithmetic, and guarantees. Use retrieval when the model needs private or current knowledge. Use generation when the output is language-heavy and the task is bounded. Use an agent only when multi-step tool use is necessary and the tools can be allowlisted.

### RAG

Chunk documents by meaning, preserve metadata, and filter by tenant and permissions before similarity search. Combine vector and keyword search, then rerank. Require citations for factual claims. Evaluate retrieval recall and answer groundedness separately.

### Agents

An agent is a loop with tools. Define the goal, the stop conditions, and the tool allowlist. Add human approval for high-impact actions. Handle errors, retries, and timeouts. Instrument traces so the loop can be debugged and evaluated.

### Evaluation

Collect real examples, define quality criteria, and use multiple graders where possible. Record a baseline before changing a prompt or model. Review failures. Track results over time. A fixed eval set is the regression test for AI features.

### Cost and safety

Measure cost per task. Set hard caps at the provider and application level. Route simple tasks to cheaper models. Cache repeated requests. Add abuse and rate limits. Monitor cost, quality, and safety together; optimizing cost by degrading quality is a false economy.

## Anti-patterns

| Anti-pattern | Why it fails | Correction |
|---|---|---|
| Using AI for deterministic work | Unreliable and expensive. | Use a deterministic algorithm. |
| Unbounded prompts | Inconsistent outputs. | Constrain the task and schema. |
| No human oversight | Harmful errors. | Add review for high-impact actions. |
| No evaluation | Quality regresses silently. | Build an eval set. |
| No authorization filter | Private data leaks. | Filter by tenant and ACL. |
| No cost caps | A bug drains the budget. | Set provider and app caps. |

## Quality checks

- [ ] The task justifies AI.
- [ ] Inputs, outputs, and stop conditions are bounded.
- [ ] Limitations are explicit.
- [ ] Retrieval is authorized and grounded.
- [ ] High-impact actions require approval.
- [ ] Quality, cost, and latency are measured.
- [ ] An eval set and baseline exist.
- [ ] Abuse and rate limits are in place.
- [ ] The Security Gate in `collestro-secure` passed, or exceptions are stated.

## References

- `collestro-secure.md` — Security Gate before handover.
- `collestro-plan.md` — scope and architecture.
- `collestro-review.md` — quality and safety review.
- `collestro-ship.md` — production operation.

## Knowledge base

Deep reference files merged from the Product Operating Manual and uploaded guides:

- [Ai Production Controls Part 01](checklists/ai-production-controls-part-01.md)
- [Ai Production Controls Part 02](checklists/ai-production-controls-part-02.md)
- [Ai Engineering Skills](rules/ai-engineering-skills.md)
- [Ai Ecosystem Repos](sources/ai-ecosystem-repos.md)

## Expansion library

Deep reference files added in the v2.1.0 knowledge-base expansion pass. Loaded only when the task needs them; the entry point above stays lean.

### Laws (laws/)

Laws and principles: statement, origin, application, examples, anti-examples, edge cases, conflicts.

- [Ai engineering laws](laws/ai-engineering-laws.md)

### Rules (rules/)

Numbered rule catalogs (MUST / SHOULD / MUST NOT) with rationale and verification.

- [Ai rule catalog](rules/ai-rule-catalog.md)

### Workflows (workflows/)

Step-by-step workflows with decision trees and exit criteria.

- [Ai feature workflows](workflows/ai-feature-workflows.md)

### Examples (examples/)

Annotated good/bad examples, case libraries, and worked scenarios.

- [Eval set library](examples/eval-set-library.md)
- [Prompt and rag examples](examples/prompt-and-rag-examples.md)

### Checklists (checklists/)

Printable gate checklists with pass/fail/N-A marking and evidence hints.

- [Ai gate checklists](checklists/ai-gate-checklists.md)

### References (references/)

Depth references for specific topics.

- [Agent design patterns](references/agent-design-patterns.md)

### FAQ (faq/)

Frequently asked questions and troubleshooting entries.

- [Ai faq](faq/ai-faq.md)

### Sources (sources/)

Per-repository source notes (fetched from the linked repos).

- [Ai frameworks and agent repos](sources/ai-frameworks-and-agent-repos.md)
- [Ai models inference and vector repos](sources/ai-models-inference-and-vector-repos.md)
