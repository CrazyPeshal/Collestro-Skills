# AI Engineering Skills

## SK-57 - AI Application Patterns

<a id="sk-57"></a>

| Field | Value |
| --- | --- |
| ID | SK-57 |
| Domain | AI and LLM |
| Purpose | Design AI features that are useful, bounded, and safe to operate. |
| Order in library | 11 of 76 |

> **Purpose**
>
> Design AI features that are useful, bounded, and safe to operate.

### SK-57.1 Activation rules

<a id="sk-57-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When adding an AI feature to a product. | When a deterministic algorithm solves the problem more reliably. | Relevant project context and the stated inputs. |

### SK-57.2 Workflow

<a id="sk-57-2-workflow"></a>

1. Define the user task and the value of AI.

2. Choose between deterministic logic, retrieval, and generation.

3. Define the model's inputs, outputs, and limitations.

4. Add guardrails and human oversight where needed.

5. Instrument quality, cost, and latency.

6. Evaluate before launch and after changes.

### SK-57.3 Standards and best practices

<a id="sk-57-3-standards-and-best-practices"></a>

- AI is not the default solution.
- Bound the task and the output.
- Make uncertainty legible.
- Human oversight for high-stakes actions.
- Measure quality, cost, and latency.

### SK-57.4 Implementation guidance

<a id="sk-57-4-implementation-guidance"></a>

AI is appropriate when the task is fuzzy, language-heavy, or personalization-heavy, and a deterministic rule would be brittle. It is inappropriate when the task requires exact arithmetic, deterministic guarantees, or accountability that a model cannot provide.

Bound the task with a clear system prompt, a schema, and a set of allowed tools. Make uncertainty legible through citations, confidence, or a review step. Instrument quality, cost, and latency so the feature can be operated, not only demoed.

### SK-57.5 Anti-patterns

<a id="sk-57-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Using AI for deterministic work | Unreliable and expensive. | Use a deterministic algorithm. |
| Unbounded prompts | Inconsistent outputs. | Constrain the task and schema. |
| No human oversight for high-stakes actions | Harmful errors. | Add review and approval. |
| No evaluation | Quality regresses silently. | Build an eval set. |

### SK-57.6 Quality checks

<a id="sk-57-6-quality-checks"></a>

- [ ] The task justifies AI.
- [ ] Inputs and outputs are bounded.
- [ ] Limitations are explicit.
- [ ] Oversight exists where needed.
- [ ] Quality, cost, and latency are measured.
- [ ] Evaluation exists.

### SK-57.7 Tools and references

<a id="sk-57-7-tools-and-references"></a>

- LLM API
- Structured outputs
- Evaluation set
- Tracing

### SK-57.8 Inputs and outputs

<a id="sk-57-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | User task, data, risk tolerance, cost budget. |
| Outputs | Bounded AI feature with guardrails and evaluation. |

### SK-57.9 Related skills

<a id="sk-57-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-58 | Skill | Retrieval-Augmented Generation |
| SK-59 | Skill | LLM Evaluation |
| SK-60 | Skill | Agent Design |
| SK-61 | Skill | Prompt Engineering |

### SK-57.10 Skill card

<a id="sk-57-10-skill-card"></a>

```yaml
name: AI Application Patterns
id: SK-57
domain: AI and LLM
purpose: Design AI features that are useful, bounded, and safe to operate.
activate_when: >
  When adding an AI feature to a product.
do_not_activate_when: >
  When a deterministic algorithm solves the problem more reliably.
inputs: User task, data, risk tolerance, cost budget.
outputs: Bounded AI feature with guardrails and evaluation.
related: SK-58, SK-59, SK-60, SK-61
review_cadence: quarterly
owner: agent skill system
```

### SK-57.11 Activation prompt

<a id="sk-57-11-activation-prompt"></a>

```text
Use the AI Application Patterns skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-58 - Retrieval-Augmented Generation

<a id="sk-58"></a>

| Field | Value |
| --- | --- |
| ID | SK-58 |
| Domain | AI and LLM |
| Purpose | Ground model answers in retrieved, authorized, relevant context. |
| Order in library | 12 of 76 |

> **Purpose**
>
> Ground model answers in retrieved, authorized, relevant context.

### SK-58.1 Activation rules

<a id="sk-58-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When the model needs private, current, or domain-specific knowledge. | When the knowledge is stable and fits in the prompt. | Relevant project context and the stated inputs. |

### SK-58.2 Workflow

<a id="sk-58-2-workflow"></a>

1. Chunk documents with meaningful boundaries.

2. Embed and index with metadata.

3. Filter by tenant and permissions before retrieval.

4. Retrieve with hybrid search and rerank.

5. Cite sources in the answer.

6. Evaluate retrieval and answer quality.

### SK-58.3 Standards and best practices

<a id="sk-58-3-standards-and-best-practices"></a>

- Authorization filters before similarity.
- Chunk by meaning, not fixed size.
- Hybrid search.
- Citations for factual claims.
- Evaluate retrieval quality.

### SK-58.4 Implementation guidance

<a id="sk-58-4-implementation-guidance"></a>

RAG is only as good as retrieval. Chunk documents by meaning, preserve metadata, and filter by tenant and permissions before similarity search so users cannot retrieve another tenant's data. Combine vector and keyword search, then rerank.

Require citations for factual claims and validate structured output. Evaluate retrieval recall and answer groundedness separately, because a good answer with bad retrieval is luck, not design.

### SK-58.5 Anti-patterns

<a id="sk-58-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| No authorization filter | Private data leaks. | Filter by tenant and ACL. |
| Fixed-size chunking | Context is split mid-thought. | Chunk by meaning with overlap. |
| Vector-only search | Exact IDs and names are missed. | Use hybrid search. |
| No citations | Hallucination is invisible. | Require and verify sources. |

### SK-58.6 Quality checks

<a id="sk-58-6-quality-checks"></a>

- [ ] Chunking preserves meaning.
- [ ] Metadata is indexed.
- [ ] Authorization filters exist.
- [ ] Hybrid search is used.
- [ ] Citations are required.
- [ ] Retrieval is evaluated.

### SK-58.7 Tools and references

<a id="sk-58-7-tools-and-references"></a>

- Vector database
- Embeddings
- Hybrid search
- Reranker
- Evaluation set

### SK-58.8 Inputs and outputs

<a id="sk-58-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Documents, permissions, query patterns, model. |
| Outputs | RAG pipeline with retrieval and evaluation. |

### SK-58.9 Related skills

<a id="sk-58-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-57 | Skill | AI Application Patterns |
| SK-59 | Skill | LLM Evaluation |
| SK-65 | Skill | Authorization |

### SK-58.10 Skill card

<a id="sk-58-10-skill-card"></a>

```yaml
name: Retrieval-Augmented Generation
id: SK-58
domain: AI and LLM
purpose: Ground model answers in retrieved, authorized, relevant context.
activate_when: >
  When the model needs private, current, or domain-specific knowledge.
do_not_activate_when: >
  When the knowledge is stable and fits in the prompt.
inputs: Documents, permissions, query patterns, model.
outputs: RAG pipeline with retrieval and evaluation.
related: SK-57, SK-59, SK-65
review_cadence: quarterly
owner: agent skill system
```

### SK-58.11 Activation prompt

<a id="sk-58-11-activation-prompt"></a>

```text
Use the Retrieval-Augmented Generation skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-59 - LLM Evaluation

<a id="sk-59"></a>

| Field | Value |
| --- | --- |
| ID | SK-59 |
| Domain | AI and LLM |
| Purpose | Measure AI quality so changes do not regress silently. |
| Order in library | 13 of 76 |

> **Purpose**
>
> Measure AI quality so changes do not regress silently.

### SK-59.1 Activation rules

<a id="sk-59-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When changing a prompt, model, retrieval pipeline, or tool use. | When the feature is experimental and has no users. | Relevant project context and the stated inputs. |

### SK-59.2 Workflow

<a id="sk-59-2-workflow"></a>

1. Collect a representative evaluation set.

2. Define quality criteria and graders.

3. Run the eval on every change.

4. Compare against a baseline.

5. Review failures and improve the set.

6. Track results over time.

### SK-59.3 Standards and best practices

<a id="sk-59-3-standards-and-best-practices"></a>

- Real examples, not synthetic only.
- Multiple graders where possible.
- Baseline before change.
- Review failures.
- Track over time.

### SK-59.4 Implementation guidance

<a id="sk-59-4-implementation-guidance"></a>

LLM evaluation is the regression test for AI features. A fixed set of real examples, clear criteria, and a repeatable grading process make quality visible. Without it, prompt and model changes are leaps of faith.

Use human review for a sample and model-based graders for scale. Track results over time and review failures, because the eval set itself decays as the product and users change.

### SK-59.5 Anti-patterns

<a id="sk-59-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| No eval set | Quality is unknown. | Build one. |
| Synthetic examples only | The eval does not reflect reality. | Use real examples. |
| Single grader | Bias and noise. | Use multiple graders and human spot checks. |
| No baseline | Changes cannot be compared. | Record a baseline. |

### SK-59.6 Quality checks

<a id="sk-59-6-quality-checks"></a>

- [ ] The eval set is representative.
- [ ] Criteria are explicit.
- [ ] Multiple graders are used.
- [ ] A baseline exists.
- [ ] Failures are reviewed.
- [ ] Results are tracked.

### SK-59.7 Tools and references

<a id="sk-59-7-tools-and-references"></a>

- Evaluation framework
- LLM judge
- Human review
- Tracing

### SK-59.8 Inputs and outputs

<a id="sk-59-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Feature, examples, quality criteria. |
| Outputs | Evaluation suite with baseline and trend. |

### SK-59.9 Related skills

<a id="sk-59-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-57 | Skill | AI Application Patterns |
| SK-58 | Skill | Retrieval-Augmented Generation |
| SK-61 | Skill | Prompt Engineering |

### SK-59.10 Skill card

<a id="sk-59-10-skill-card"></a>

```yaml
name: LLM Evaluation
id: SK-59
domain: AI and LLM
purpose: Measure AI quality so changes do not regress silently.
activate_when: >
  When changing a prompt, model, retrieval pipeline, or tool use.
do_not_activate_when: >
  When the feature is experimental and has no users.
inputs: Feature, examples, quality criteria.
outputs: Evaluation suite with baseline and trend.
related: SK-57, SK-58, SK-61
review_cadence: quarterly
owner: agent skill system
```

### SK-59.11 Activation prompt

<a id="sk-59-11-activation-prompt"></a>

```text
Use the LLM Evaluation skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-60 - Agent Design

<a id="sk-60"></a>

| Field | Value |
| --- | --- |
| ID | SK-60 |
| Domain | AI and LLM |
| Purpose | Design AI agents with bounded tools, clear roles, and safe failure modes. |
| Order in library | 14 of 76 |

> **Purpose**
>
> Design AI agents with bounded tools, clear roles, and safe failure modes.

### SK-60.1 Activation rules

<a id="sk-60-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When an AI feature must take multi-step actions or call tools. | When a single completion or a deterministic workflow is sufficient. | Relevant project context and the stated inputs. |

### SK-60.2 Workflow

<a id="sk-60-2-workflow"></a>

1. Define the agent's goal and stop conditions.

2. Choose a bounded tool set with allowlists.

3. Design the loop: observe, reason, act, verify.

4. Add human approval for high-impact actions.

5. Handle errors, retries, and timeouts.

6. Instrument traces and evaluate.

### SK-60.3 Standards and best practices

<a id="sk-60-3-standards-and-best-practices"></a>

- Bounded tools.
- Clear stop conditions.
- Human approval for high-impact actions.
- Observable traces.
- Evaluation before launch.

### SK-60.4 Implementation guidance

<a id="sk-60-4-implementation-guidance"></a>

An agent is a loop with tools. The design questions are what it can do, when it stops, and how it fails. Keep the tool set small and allowlisted; every tool is an attack surface and a failure mode. Define stop conditions so the agent does not loop or act beyond its mandate.

Add human approval for high-impact actions such as payments, deletions, or external communication. Handle errors, retries, and timeouts explicitly. Instrument traces so you can debug and evaluate the loop.

### SK-60.5 Anti-patterns

<a id="sk-60-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Unbounded tool access | The agent can cause harm. | Allowlist tools. |
| No stop conditions | Loops and runaway cost. | Define max steps and completion criteria. |
| No approval for high-impact actions | Irreversible harm. | Require confirmation. |
| No traces | Debugging is guesswork. | Instrument every step. |

### SK-60.6 Quality checks

<a id="sk-60-6-quality-checks"></a>

- [ ] Tools are bounded.
- [ ] Stop conditions are defined.
- [ ] Approval exists for high-impact actions.
- [ ] Errors are handled.
- [ ] Traces exist.
- [ ] The agent was evaluated.

### SK-60.7 Tools and references

<a id="sk-60-7-tools-and-references"></a>

- Tool calling
- Tracing
- Evaluation set
- Human-in-the-loop

### SK-60.8 Inputs and outputs

<a id="sk-60-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Task, tools, risk tolerance, observability. |
| Outputs | Agent design with tools, loop, and guardrails. |

### SK-60.9 Related skills

<a id="sk-60-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-57 | Skill | AI Application Patterns |
| SK-61 | Skill | Prompt Engineering |
| SK-62 | Skill | AI Cost and Safety |

### SK-60.10 Skill card

<a id="sk-60-10-skill-card"></a>

```yaml
name: Agent Design
id: SK-60
domain: AI and LLM
purpose: Design AI agents with bounded tools, clear roles, and safe failure modes.
activate_when: >
  When an AI feature must take multi-step actions or call tools.
do_not_activate_when: >
  When a single completion or a deterministic workflow is sufficient.
inputs: Task, tools, risk tolerance, observability.
outputs: Agent design with tools, loop, and guardrails.
related: SK-57, SK-61, SK-62
review_cadence: quarterly
owner: agent skill system
```

### SK-60.11 Activation prompt

<a id="sk-60-11-activation-prompt"></a>

```text
Use the Agent Design skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-61 - Prompt Engineering

<a id="sk-61"></a>

| Field | Value |
| --- | --- |
| ID | SK-61 |
| Domain | AI and LLM |
| Purpose | Write prompts that are clear, testable, and robust to variation. |
| Order in library | 15 of 76 |

> **Purpose**
>
> Write prompts that are clear, testable, and robust to variation.

### SK-61.1 Activation rules

<a id="sk-61-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When designing or changing a prompt for a production feature. | When the model call is a one-off experiment with no users. | Relevant project context and the stated inputs. |

### SK-61.2 Workflow

<a id="sk-61-2-workflow"></a>

1. Define the task, audience, and output format.

2. Provide minimal but sufficient context.

3. Separate instructions from data.

4. Add examples for ambiguous cases.

5. Test with adversarial and edge inputs.

6. Version the prompt and evaluate changes.

### SK-61.3 Standards and best practices

<a id="sk-61-3-standards-and-best-practices"></a>

- Instructions separate from data.
- Explicit output schema.
- Examples for ambiguity.
- Adversarial testing.
- Versioning and evaluation.

### SK-61.4 Implementation guidance

<a id="sk-61-4-implementation-guidance"></a>

Prompt engineering is interface design for a model. The prompt defines the task, the context, the output, and the boundaries. Separate instructions from data so retrieved content cannot override the task. Use a schema for structured output and examples for ambiguous cases.

Test with adversarial inputs, including prompt injection through retrieved content. Version prompts and evaluate changes against a fixed set, because a small wording change can shift behavior.

### SK-61.5 Anti-patterns

<a id="sk-61-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Mixing instructions and data | Prompt injection succeeds. | Separate and label data. |
| Vague output format | Inconsistent parsing. | Use a schema. |
| No examples | Ambiguity increases. | Add few-shot examples. |
| No versioning | Changes are untrackable. | Version and evaluate. |

### SK-61.6 Quality checks

<a id="sk-61-6-quality-checks"></a>

- [ ] Instructions and data are separate.
- [ ] The output schema is explicit.
- [ ] Examples cover ambiguity.
- [ ] Adversarial inputs were tested.
- [ ] The prompt is versioned.
- [ ] Changes are evaluated.

### SK-61.7 Tools and references

<a id="sk-61-7-tools-and-references"></a>

- Prompt version control
- Structured outputs
- Evaluation set
- Red-team prompts

### SK-61.8 Inputs and outputs

<a id="sk-61-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Task, context, output requirements, risks. |
| Outputs | Versioned prompt with examples and tests. |

### SK-61.9 Related skills

<a id="sk-61-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-57 | Skill | AI Application Patterns |
| SK-59 | Skill | LLM Evaluation |
| SK-67 | Skill | Input Validation |

### SK-61.10 Skill card

<a id="sk-61-10-skill-card"></a>

```yaml
name: Prompt Engineering
id: SK-61
domain: AI and LLM
purpose: Write prompts that are clear, testable, and robust to variation.
activate_when: >
  When designing or changing a prompt for a production feature.
do_not_activate_when: >
  When the model call is a one-off experiment with no users.
inputs: Task, context, output requirements, risks.
outputs: Versioned prompt with examples and tests.
related: SK-57, SK-59, SK-67
review_cadence: quarterly
owner: agent skill system
```

### SK-61.11 Activation prompt

<a id="sk-61-11-activation-prompt"></a>

```text
Use the Prompt Engineering skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-62 - AI Cost and Safety

<a id="sk-62"></a>

| Field | Value |
| --- | --- |
| ID | SK-62 |
| Domain | AI and LLM |
| Purpose | Keep AI features economically viable and safe to operate. |
| Order in library | 16 of 76 |

> **Purpose**
>
> Keep AI features economically viable and safe to operate.

### SK-62.1 Activation rules

<a id="sk-62-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When an AI feature moves from prototype to production. | When the feature has no external model cost and no user impact. | Relevant project context and the stated inputs. |

### SK-62.2 Workflow

<a id="sk-62-2-workflow"></a>

1. Measure cost per task and per user.

2. Set budgets and hard caps.

3. Route to cheaper models where quality allows.

4. Cache repeated or similar requests.

5. Add abuse and rate limits.

6. Monitor cost, quality, and safety together.

### SK-62.3 Standards and best practices

<a id="sk-62-3-standards-and-best-practices"></a>

- Cost per task is measured.
- Hard caps exist.
- Cheaper models where quality allows.
- Abuse limits.
- Cost and quality monitored together.

### SK-62.4 Implementation guidance

<a id="sk-62-4-implementation-guidance"></a>

AI features can become uneconomical quickly. Measure cost per task, not only total spend. Set hard caps at the provider and application level so a bug cannot drain the budget. Route to cheaper models for simple tasks and cache repeated requests.

Add abuse and rate limits, because AI endpoints are attractive targets for automated misuse. Monitor cost, quality, and safety together; optimizing cost by degrading quality is a false economy.

### SK-62.5 Anti-patterns

<a id="sk-62-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| No cost measurement | The feature becomes uneconomical. | Measure cost per task. |
| No hard cap | A bug drains the budget. | Set provider and app caps. |
| Premium model for everything | Cost is unnecessary. | Route by task. |
| No abuse limits | Automated misuse. | Rate-limit and authenticate. |

### SK-62.6 Quality checks

<a id="sk-62-6-quality-checks"></a>

- [ ] Cost per task is measured.
- [ ] Hard caps exist.
- [ ] Routing is optimized.
- [ ] Caching is used.
- [ ] Abuse limits exist.
- [ ] Cost and quality are monitored.

### SK-62.7 Tools and references

<a id="sk-62-7-tools-and-references"></a>

- Provider dashboards
- Budget alerts
- Caching
- Rate limiting

### SK-62.8 Inputs and outputs

<a id="sk-62-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Feature usage, model costs, quality requirements. |
| Outputs | Cost controls with budgets and monitoring. |

### SK-62.9 Related skills

<a id="sk-62-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-57 | Skill | AI Application Patterns |
| SK-59 | Skill | LLM Evaluation |
| SK-72 | Skill | CI/CD |

### SK-62.10 Skill card

<a id="sk-62-10-skill-card"></a>

```yaml
name: AI Cost and Safety
id: SK-62
domain: AI and LLM
purpose: Keep AI features economically viable and safe to operate.
activate_when: >
  When an AI feature moves from prototype to production.
do_not_activate_when: >
  When the feature has no external model cost and no user impact.
inputs: Feature usage, model costs, quality requirements.
outputs: Cost controls with budgets and monitoring.
related: SK-57, SK-59, SK-72
review_cadence: quarterly
owner: agent skill system
```

### SK-62.11 Activation prompt

<a id="sk-62-11-activation-prompt"></a>

```text
Use the AI Cost and Safety skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```
