# AI Framework and Agent Repos: Reference Sources for the Collestro AI Skill

This file is a research source for authors and maintainers of the Collestro AI skill. It
surveys nine widely used open-source repositories that define how modern LLM frameworks,
agent orchestration layers, and coding agents are built. For each repository it records what
the project is, what conventions and guardrails it publishes, which patterns are worth
copying, and how its design maps onto the laws a disciplined agent skill must embody:
bounded agent loops, tool allowlists, human approval for high-impact actions, traces for
debugging, and eval sets used as regression tests.

This is a reference for skill authoring, not a replacement for each project's documentation.
Read a section to decide what to borrow, then verify against the primary sources listed in
the status table (section 13).

Two labels keep the evidence honest throughout this file:

- [repo] marks a statement taken directly from the repository README that was fetched for
  this file on 2026-12-07. These are the only statements attributed to a project itself.
- [pub] marks standard public knowledge about the tool or the field: documented in the
  project's wider documentation, papers, or long-standing community practice, but not
  asserted by the fetched README, so it is never phrased as "the repo says".

Star counts, download counts, and other popularity metrics are deliberately omitted. They go
stale quickly and say nothing about whether a design idea is worth copying.

## Table of contents

- [1. How to read this file](#1-how-to-read-this-file)
- [2. langchain-ai/langchain](#2-langchain-ai-langchain)
- [3. run-llama/llama_index](#3-run-llamallama_index)
- [4. deepset-ai/haystack](#4-deepset-aihaystack)
- [5. crewAIInc/crewAI](#5-crewaiinccrewai)
- [6. microsoft/autogen](#6-microsoftautogen)
- [7. All-Hands-AI/OpenHands](#7-all-hands-aiopenhands)
- [8. SWE-agent/SWE-agent](#8-swe-agentswe-agent)
- [9. continuedev/continue](#9-continuedevcontinue)
- [10. Aider-AI/aider](#10-aider-aiaider)
- [11. Cross-framework comparison: choosing an orchestration layer vs plain provider SDKs](#11-cross-framework-comparison-choosing-an-orchestration-layer-vs-plain-provider-sdks)
- [12. Coding-agent architectures observed: OpenHands, SWE-agent, Aider, Continue](#12-coding-agent-architectures-observed-openhands-swe-agent-aider-continue)
- [13. Status table](#13-status-table)
- [14. What was not verified](#14-what-was-not-verified)

## 1. How to read this file

### 1.1 Status legend

Each repository section opens with a status line describing exactly what was fetched.

- OK-README: the README at the repository default branch (main, or master for the one
  repository that still uses it) was fetched successfully on 2026-12-07.
- OK-README (archived notice): the README was fetched and carries an explicit archived
  notice. The project itself says it is not maintained for new work.
- OK-README (read-only notice): the README was fetched and states the repository is no
  longer actively maintained and is read-only.
- OK-README (superseded): the README was fetched and points to a successor project or a
  replacement tool as the recommended path forward.
- unavailable: neither the main nor the master branch README could be fetched. An unavailable
  repository gets a status line only, and nothing else in this file would be repo-derived
  for it.

All nine repositories assigned to this file were fetched successfully. Three of them carry
qualifiers: microsoft/autogen is archived, continuedev/continue is read-only, and
SWE-agent/SWE-agent recommends a successor tool, so the legend matters when quoting them.

### 1.2 Method

- Each repository was fetched as raw README text from raw.githubusercontent.com at the
  default branch (main; langchain still uses master), following the assignment's fallback
  order.
- Notes were taken per repository on: what it is and does, purpose and philosophy,
  conventions and rules it publishes, key features, architecture, and how practitioners are
  told to use it.
- No repository source code, changelogs, issue threads, or wiki pages were audited for this
  file. Statements are therefore README-derived or public-knowledge-derived, never derived
  from reading the code.
- No benchmark was re-run. Published benchmark claims are recorded as claims, with the
  source named.

### 1.3 Labeling convention

- [repo] means the statement paraphrases or quotes the fetched README of that repository.
- [pub] means the statement is standard public knowledge: found in the project's wider
  documentation, its research papers, or established community practice. It is never
  attributed to "the repo says".
- In mixed paragraphs each claim carries its own label. Unlabeled prose is connective tissue
  (transitions and summaries) and carries no factual claim about any repository.

### 1.4 How each repository section is organized

Sections 2 through 10 use a fixed six-part template:

- N.1 What it is (repo-derived) - identity, purpose, and philosophy drawn from the README.
- N.2 What it enforces - the abstractions, conventions, and guardrails the framework
  publishes for its users.
- N.3 Patterns worth copying - annotated good and bad usage patterns drawn from standard
  public knowledge, never from the README.
- N.4 Laws and principles it embodies - a mapping to five Collestro AI laws: bounded agent
  loops, tool allowlists, human approval for high-impact actions, traces for debugging, and
  eval sets as regression tests.
- N.5 How to apply it in a Collestro AI task - when to reach for the framework and when
  not to.
- N.6 Verification and common mistakes - what to check before trusting a claim, and the
  mistakes practitioners most often make.

### 1.5 Date and drift

All fetches are dated 2026-12-07. README files drift, and two of the nine say so explicitly:
the LlamaIndex README states that it is not updated as frequently as the documentation, and
the Continue README states that the repository is read-only. Treat every [repo] statement as
a snapshot, not a live contract, and re-fetch before quoting a project in shipped material.

## 2. langchain-ai/langchain

URL: https://github.com/langchain-ai/langchain
Status: OK-README (branch master, fetched 2026-12-07)

### 2.1 What it is (repo-derived)

LangChain's README leads with the tagline "The agent engineering platform" and defines the
project as a framework for building agents and LLM-powered applications [repo]. Its stated
purpose is to chain together interoperable components and third-party integrations to
simplify AI application development, "all while future-proofing decisions as the underlying
technology evolves" [repo]. Future-proofing is not a footnote here; it is the first
justification the README gives for the framework's existence.

The README frames LangChain as the center of an ecosystem rather than a single library [repo]:

- Deep Agents: a higher-level package built on LangChain for agents with built-in
  capabilities for common usage patterns such as planning, subagents, and file system use.
- LangGraph: a separate low-level framework for controllable agent workflows, which the
  README recommends for "more advanced customization or agent orchestration".
- Integrations: chat and embedding models, tools and toolkits, and more.
- LangSmith: agent evals, observability, and debugging for LLM apps.
- LangSmith Deployment: deploy and scale agents on a purpose-built platform for
  long-running, stateful workflows.

The "Why use LangChain?" section lists six value propositions [repo]: real-time data
augmentation (connecting LLMs to data sources and internal systems through a large
integration library), model interoperability (swap models as the frontier evolves), rapid
prototyping (a modular, component-based architecture), production-ready features (monitoring,
evaluation, and debugging through integrations such as LangSmith), a vibrant community and
ecosystem, and flexible abstraction layers ("from high-level chains for quick starts to
low-level components for fine-grained control").

The quickstart is deliberately minimal: install the package, then call `init_chat_model`
with a provider-prefixed model string and `invoke` it [repo]:

```python
from langchain.chat_models import init_chat_model

# provider-prefixed string; change the prefix to change the vendor
model = init_chat_model("openai:<model>")
result = model.invoke("Hello, world!")
```

A JS/TS sibling library exists, and the README points newcomers at Deep Agents before it
points them at the framework itself [repo]. That ordering is itself a philosophy statement:
the project now leads with opinionated defaults and sells composability second.

### 2.2 What it enforces

LangChain is a framework, so most of what it "enforces" is a set of interfaces you opt into
and then find hard to leave [repo for the interfaces, pub for the inertia]:

- A standard interface for models, embeddings, vector stores, retrievers, and tools, so a
  component's origin matters less than its contract [repo].
- Provider-prefixed model identifiers through `init_chat_model`, which turn the model into a
  configuration value instead of a code change [repo].
- Component-based architecture: applications are compositions of small pieces rather than
  monolithic scripts [repo].
- A uniform runnable contract beneath composition, so every component answers invoke, batch,
  and stream the same way [pub].
- Abstraction layering the README endorses explicitly: high-level chains for quick starts,
  low-level components for control, and LangGraph for stateful orchestration [repo].
- An observability contract: the README positions LangSmith as the way to develop, debug,
  and deploy, which nudges practitioners toward traced, evaluated agents by default [repo].

Conventions the wider ecosystem publishes [pub]: keep provider-specific code inside
integration packages; treat prompt templates as versioned artifacts; prefer declarative
composition over imperative model-call sprinkling; keep streaming, batching, and async
behavior uniform across components.

What the framework does not enforce [pub]: it will not stop you from building an unbounded
agent loop, from handing an agent every tool you own, or from shipping without evals. Those
guardrails exist as products and patterns (graph interrupts, eval platforms), not as runtime
walls inside the library.

### 2.3 Patterns worth copying

Good patterns [pub]:

1. Model-as-configuration. One `init_chat_model("provider:model")` call site, swapped by
   configuration. This keeps vendor churn out of business logic and makes cost and quality
   experiments cheap.

```python
# good: the model is a setting, not a hardcoded dependency
model = init_chat_model(settings.model_spec)
```

2. Pipelines as compositions of small runnable stages. Prompt, model, and parser each stay
   testable in isolation, and the composed pipeline inherits uniform streaming and batching.

```python
# good: each stage is independently runnable and streamable
chain = prompt | model | parser
answer = chain.invoke({"question": question})
```

3. Retries and fallbacks expressed as composition steps instead of hand-written nested
   exception handling [pub].
4. Reserve stateful agent loops for graph-style orchestration where nodes, edges, and a
   terminal state are declared up front; the README itself routes advanced orchestration to
   LangGraph [repo for the routing, pub for the practice].

Anti-patterns to avoid [pub]:

```python
# bad: provider SDK calls scattered across the app; a vendor swap becomes a repo-wide diff
from openai import OpenAI
client = OpenAI()
reply = client.chat.completions.create(...)  # duplicated in a dozen modules
```

- Building one mega-pipeline that hides prompts, parsing, and branching in a single
  expression; debugging turns into archaeology.
- Reaching for the full framework when the task is one model call; the abstraction tax buys
  nothing there.
- Keeping business logic inside pipeline bodies instead of behind typed tools and plain
  functions that can be unit-tested without the framework.

### 2.4 Laws and principles it embodies

Mapping LangChain's published design onto the five Collestro AI laws:

- Bounded agent loops: plain chains have no loops at all; stateful agents belong in
  graph-style orchestration where nodes, edges, and a terminal state are explicit [pub].
  Collestro AI lesson: make the loop shape a first-class, reviewable artifact rather than an
  emergent property of repeated model calls.
- Tool allowlists: agents are constructed with an explicit tool list, and each tool is a
  typed, named artifact [pub]. Lesson: an agent's capability surface should be readable from
  its configuration, not discoverable only at runtime.
- Human approval for high-impact actions: graph interrupts pause execution and hand control
  back to a human before the loop resumes [pub]. Lesson: approval is a graph state, not a
  hope that the model will ask nicely.
- Traces for debugging: the README binds development and debugging to LangSmith observability
  [repo], and callback hooks make trace emission an interface feature rather than an
  afterthought [pub]. Lesson: design trace emission into the execution contract.
- Eval sets as regression tests: the README presents LangSmith as providing "agent evals"
  [repo]. Lesson: prompts, tools, and model versions all regress, so a fixed eval set must be
  re-scored on every change.

A broader principle the project embodies [pub]: standardize the boring parts (interfaces,
message types, streaming) so the interesting parts (agent policy, evaluation) get the
engineering attention.

### 2.5 How to apply it in a Collestro AI task

Reach for LangChain-derived patterns when:

- The task must swap models or providers repeatedly, or run the same skill against several
  vendors.
- The skill is a pipeline of typed steps (retrieve, transform, generate, parse) that
  benefits from uniform streaming and batching.
- The task needs a stateful agent with an explicit graph and an interrupt-and-resume
  approval story.

Do not reach for it when:

- The task is a single completion or a single tool call; a plain provider SDK is thinner and
  easier to audit.
- The environment forbids heavy dependency trees.
- The deliverable must be maintained by a team that cannot yet read the framework's
  abstractions; an explicit hand-rolled loop may be more honest.

For the Collestro AI skill specifically: borrow the provider-prefix configuration habit and
the "graph with a terminal state" idea. Do not import an entire dependency stack to obtain
two ideas that fit in twenty lines of your own code.

### 2.6 Verification and common mistakes

Verification checklist:

- Confirm which package you are actually using [pub]: the ecosystem splits into core, main,
  community, and partner packages, and older tutorials mix them freely.
- Confirm where orchestration lives; LangGraph is a separate package with its own release
  cadence [repo links it as a separate framework, pub for the packaging detail].
- Re-read README claims before citing them; the README names ecosystem products (Deep
  Agents, LangSmith, LangSmith Deployment) that evolve on schedules independent of the
  framework [repo].

Common mistakes [pub]:

- Mixing v0-era and current APIs in one codebase, then blaming the framework for breakage.
- Assuming that installing the main package brings the orchestration engine with it.
- Building loops inside chain bodies instead of inside a graph, producing loops nobody can
  bound or review.
- Treating tracing as optional garnish; without traces, agent debugging is guesswork.

## 3. run-llama/llama_index

URL: https://github.com/run-llama/llama_index
Status: OK-README (branch main, fetched 2026-12-07)

### 3.1 What it is (repo-derived)

The README titles the project "LlamaIndex Framework" and defines it as an open-source
framework to build agentic applications [repo]. The overview keeps the founding framing: it
is a "data framework" for LLM apps, and the question it exists to answer is "How do we best
augment LLMs with our own private data?" [repo].

The README is unusually candid about strategic drift [repo]: the current focus is to build
"the best AI-powered engine for document parsing and extraction", with LlamaParse as the
enterprise platform for agentic OCR, parsing, extraction, and indexing; LiteParse as a free,
fast, cheap text parser; and ParseBench and ExtractBench as open benchmarks for parsing and
extraction. It states plainly that the company's primary focus has shifted toward those
products while the OSS framework remains "available as an open toolkit". The stated
philosophy is that "agents are the new consumers of documents" and that they need tools to
unlock context from the world's hardest documents accurately and cheaply at scale [repo].

What the framework itself provides [repo]:

- Data connectors to ingest existing sources and formats (APIs, PDFs, docs, SQL).
- Ways to structure data (indices, graphs) so LLMs can use it.
- An advanced retrieval and query interface: any prompt in, retrieved context and
  knowledge-augmented output out.
- Easy integration with outer application frameworks ("with LangChain, Flask, Docker,
  ChatGPT, or anything else").

Two install modes are documented [repo]: a starter package bundling core plus selected
integrations, or llama-index-core plus exactly the integration packages you choose from a
catalog of over 300. The namespacing convention is explicit: imports containing "core" come
from the core package; everything else comes from an integration package [repo]:

```python
# typical pattern [repo]
from llama_index.core.xxx import ClassABC     # core submodule xxx
from llama_index.xxx.yyy import SubclassABC   # integration yyy for submodule xxx
```

The canonical minimal flow is three steps [repo]: load documents, build an index, ask
questions. The README notes that default storage is in-memory and shows the persist and
reload calls for disk-backed use [repo]:

```python
documents = SimpleDirectoryReader("YOUR_DATA_DIRECTORY").load_data()
index = VectorStoreIndex.from_documents(documents)
query_engine = index.as_query_engine()
query_engine.query("YOUR_QUESTION")
```

### 3.2 What it enforces

- The document and node model: ingestion produces documents and nodes, and everything
  downstream (indexes, retrievers, response synthesis) consumes them [pub].
- The core-versus-integration package split, which forces dependency discipline: you install
  only the connectors you actually use [repo].
- Import-path honesty: whether a class is core or an integration is visible in the import
  statement itself [repo].
- A Settings object as the single global place to declare the LLM, embedding model, and
  tokenizer; the README's Ollama example sets Settings.llm, Settings.tokenizer, and
  Settings.embed_model together and explains why the tokenizer must match the LLM [repo].
- The index as the unit of structuring: from_documents and as_query_engine are the canonical
  verbs [repo].
- A contributor rule with teeth: "New integrations should meaningfully integrate with
  existing LlamaIndex framework components. At the discretion of LlamaIndex maintainers,
  some integrations may be declined." [repo]
- Supply-chain hygiene for shipped assets: the README documents build-provenance
  attestation for static assets bundled inside the core package and includes a verification
  script that checks installed files against the repository [repo].

Conventions published by the wider ecosystem [pub]: chunking parameters belong in ingestion
pipelines rather than scattered ad hoc calls; retrieval quality is tuned at the retriever
and postprocessing layers; query engines are composed from a retriever plus a response
synthesizer instead of being hand-rolled per application.

### 3.3 Patterns worth copying

Good patterns [pub unless noted]:

1. The five-stage RAG decomposition: loading, indexing, storing, querying, and evaluation
   as separate, individually tunable stages.
2. Load, index, and query in the fewest lines for a prototype, then graduate to explicit
   modules as requirements harden.

```python
# minimal loop straight from the README [repo]
documents = SimpleDirectoryReader("YOUR_DATA_DIRECTORY").load_data()
index = VectorStoreIndex.from_documents(documents)
print(index.as_query_engine().query("YOUR_QUESTION"))
```

3. Declare models globally and once, with the tokenizer matched to the LLM [repo shows the
   pattern in its local-model example]:

```python
from llama_index.core import Settings
Settings.llm = Ollama(model="llama-3.1:latest", request_timeout=360.0)
Settings.embed_model = HuggingFaceEmbedding(model_name="BAAI/bge-small-en-v1.5")
```

4. Persist indexes for anything beyond a demo; the README explicitly says default storage is
   in-memory and shows the persist and reload pair [repo].

Anti-patterns [pub]:

- Re-embedding an entire corpus on every start because persistence was skipped.
- One giant query engine for every question type instead of routing between retrievers.
- Treating the index as the retrieval strategy. The index is storage; recall quality lives
  in the retriever and its postprocessors.
- Shipping parsing-heavy workflows without benchmarking them, when the project itself ships
  public benchmarks for exactly this purpose (ParseBench and ExtractBench) [repo].

### 3.4 Laws and principles it embodies

- Bounded agent loops: agentic behavior decomposes into workers and steps with explicit
  inputs and outputs rather than free-form chat [pub]. The README's agentic emphasis is
  tooling for documents, not open-ended conversation [repo].
- Tool allowlists: query engines and data tools are wrapped and handed to agents as named,
  typed artifacts (for example, query-engine tools) [pub]. Lesson: a data tool should
  advertise what kinds of questions it can answer.
- Human approval for high-impact actions: not prominent in the README [repo]; the wider
  ecosystem treats workflow nodes as natural gates where an approval step can be inserted
  [pub]. Lesson: if the framework gives you no gate, add approval as an explicit node.
- Traces for debugging: the framework grew callback and observability integrations that
  stream events to tracing backends [pub]. Lesson: retrieval pipelines fail silently, and
  traces make the silent parts audible.
- Eval sets as regression tests: the README names ParseBench and ExtractBench as the
  project's commitment to open benchmarking [repo], and the wider framework ships an
  evaluation layer for faithfulness, relevancy, and correctness [pub]. Lesson: evaluate a
  pipeline at stage boundaries, not only end to end.

The deep principle [pub]: for RAG, data quality dominates model choice. The project's whole
trajectory (connectors, then parsing, then extraction, then public benchmarks) is an
argument that the bottleneck is context, not cleverness.

### 3.5 How to apply it in a Collestro AI task

Reach for LlamaIndex-derived patterns when:

- The task is document-heavy: ingest, parse, chunk, index, retrieve.
- Hard-document parsing or structured extraction is the actual bottleneck.
- A local-model RAG setup with explicit tokenizer handling is required.

Do not reach for it when:

- The task is general multi-agent orchestration; the README itself says the company's
  primary focus has shifted to parsing and extraction products [repo].
- There is no data layer at all; a data framework without data is ceremony.
- You need a productized multi-agent runtime; other frameworks in this file fit better.

For the Collestro AI skill: adopt the stage-by-stage pipeline mental model and the habit of
evaluating at stage boundaries. Treat the framework as one implementation of that model, not
as the model itself.

### 3.6 Verification and common mistakes

Verification checklist:

- Distinguish the starter package from the core-plus-integrations install; their upgrade
  paths differ [repo, pub].
- Account for the README's own drift note ("This README is not updated as frequently as the
  documentation") when quoting current focus [repo].
- For offline or restricted environments, know that the core package bundles static assets
  and ships an attestation-based verification script for them [repo].

Common mistakes [pub]:

- Keeping in-memory storage in production because the quickstart did.
- Mismatched tokenizer settings relative to the chosen LLM, silently skewing chunk budgets.
- Confusing the starter package (pulls in integrations) with core (lean by default).
- Quoting strategy statements about the project without checking the date; the README
  documents a strategic pivot in place.

## 4. deepset-ai/haystack

URL: https://github.com/deepset-ai/haystack
Status: OK-README (branch main, fetched 2026-12-07)

### 4.1 What it is (repo-derived)

Haystack's README defines it as "an open-source AI orchestration framework for building
production-ready LLM applications in Python" [repo]. The one-sentence pitch that follows is
a philosophy statement: "Design modular pipelines and agent workflows with explicit control
over retrieval, routing, memory, and generation," supporting scalable RAG systems,
multimodal applications, semantic search, question answering, and autonomous agents, "all in
a transparent architecture that lets you experiment, customize deeply, and deploy with
confidence" [repo]. The words doing the heavy lifting are explicit and transparent.

The README's feature list is worth reading as a set of commitments [repo]:

- Agents built for production: extend agent behavior with lifecycle hooks (`before_llm`,
  `before_tool`, `on_exit`) for guardrails and custom logic, and track `step_count`,
  `token_usage`, and tool calls out of the box for monitoring and cost control. Ready-made
  agents ship in an Agent Pack (for example a deep research agent or an advanced RAG agent),
  and `SkillToolset` gives agents progressive skill discovery so skill descriptions only
  enter context when needed.
- Built for context engineering: explicit control over how information is retrieved, ranked,
  filtered, combined, structured, and routed before it reaches the model, with retrieval,
  memory, tools, and generation kept "transparent and traceable".
- Native async support: one pipeline runs synchronously or asynchronously and streams token
  by token; an agent can run concurrent tool calls.
- Modular and customizable: built-in components for retrieval, indexing, tool calling,
  memory, and evaluation, plus the ability to add loops, branches, and conditional logic.
- Model- and vendor-agnostic: OpenAI, Mistral, Anthropic, Cohere, Hugging Face, Google,
  Azure OpenAI, AWS Bedrock, local models, and others, swappable without rewriting the
  system.
- An extensible ecosystem: custom components built and shared through a consistent interface.

The README also documents the deployment story and the data story [repo]: Hayhooks wraps
pipelines and agents as REST APIs or MCP servers (with OpenAI-compatible chat endpoints), an
enterprise starter and platform add observability, governance, and access controls, and
anonymous telemetry collects component-initialization events only, with an opt-out documented
in the docs.

### 4.2 What it enforces

Haystack's central discipline is the pipeline as an explicit, typed graph [repo for
"modular pipelines", pub for the typed-connection detail]:

- A component contract: components declare typed inputs and outputs and expose a run method;
  the pipeline validates connections between declared types [pub].
- YAML serialization of pipelines, so a pipeline can be reviewed, diffed, and shipped as
  configuration rather than code [pub].
- Lifecycle hooks as the sanctioned guardrail surface: `before_llm`, `before_tool`, and
  `on_exit` are the places where policy belongs [repo].
- Cost and progress accounting as framework features: `step_count` and `token_usage` are
  tracked out of the box [repo].
- Loops and branches as explicit pipeline constructs rather than hidden recursion [repo].
- Telemetry transparency: the README says exactly what is collected (component
  initialization events) and points to the opt-out [repo].

Conventions the wider ecosystem publishes [pub]: keep components small and single-purpose;
prefer connecting existing components over writing monolithic ones; validate retrieval
quality before tuning prompts; version pipeline YAML alongside application code; and treat
the pipeline graph as the reviewable unit of work.

What Haystack does not do for you [pub]: it will not design your retrieval strategy, choose
your chunking, or decide which actions are high-impact. The framework gives you the graph
and the hooks; the policy is yours.

### 4.3 Patterns worth copying

Good patterns [pub unless noted]:

1. RAG as a five-component pipeline: fetch, convert, embed or retrieve, prompt-build,
   generate. Each component is testable and replaceable in isolation.

```python
# good: the graph is the reviewable artifact [pub]
pipeline = Pipeline()
pipeline.add_component("retriever", retriever)
pipeline.add_component("prompt_builder", prompt_builder)
pipeline.add_component("generator", generator)
pipeline.connect("retriever", "prompt_builder")
pipeline.connect("prompt_builder", "generator")
```

2. Guardrails as agent lifecycle hooks rather than prompt begging [repo describes the hook
   surface; pub for the practice]:

```python
# good: policy lives at named control points [pub]
def before_tool(self, tool_call):
    if tool_call.name not in ALLOWED_TOOLS:
        raise PolicyViolation(tool_call.name)
```

3. Wrap the finished pipeline as a REST API or MCP server with Hayhooks instead of building
   ad hoc HTTP glue [repo].
4. Use the same pipeline definition for sync and async runs; the framework's uniform run
   model makes load testing a configuration change, not a rewrite [repo, pub].

Anti-patterns [pub]:

- One god-component that retrieves, ranks, prompts, and generates internally; it defeats
  the typed-connection validation that makes the graph auditable.
- Mutable state smuggled between components through globals; state belongs on connections
  and in stores.
- Ignoring connection-time type errors by loosening types until the graph connects; the
  error was the design review.
- Storing secrets inside pipeline YAML; YAML is diffed and shared, secrets are not.

### 4.4 Laws and principles it embodies

- Bounded agent loops: loops exist only where you add them, and the agent exposes
  `step_count` so a run's length is measurable, not mysterious [repo]. Collestro AI lesson:
  an agent run should report how many steps it took as a first-class value.
- Tool allowlists: the `before_tool` hook is the natural enforcement point for an
  allowlist, and the README explicitly names hooks as the place "for guardrails and custom
  logic" [repo].
- Human approval for high-impact actions: the explicit graph makes approval an insertable
  node or an `on_exit`-gated pause; the README's transparency commitment is what makes this
  practical [repo, pub]. Lesson: approval belongs in the graph, not in a chat sidebar.
- Traces for debugging: the README promises a "transparent architecture" where retrieval,
  memory, tools, and generation are "traceable" [repo], and the ecosystem wires pipelines
  into standard tracing backends [pub]. Lesson: traceability is a design property, not a
  bolt-on.
- Eval sets as regression tests: evaluation is listed among the built-in component families
  [repo], and the ecosystem treats pipeline YAML as a versioned artifact that can be
  re-scored against a fixed set [pub]. Lesson: if the pipeline is configuration, the eval
  set is the test suite for that configuration.

A further principle [pub]: production readiness is mostly explicitness. Haystack's pitch is
that if every edge is declared, every hook named, and every cost counted, the system can be
operated by people who did not write it.

### 4.5 How to apply it in a Collestro AI task

Reach for Haystack-derived patterns when:

- The task is a production RAG or search system where the pipeline graph must be reviewed,
  serialized, and operated.
- Guardrails must attach to named control points (before each model call, before each tool
  call, at exit) rather than living in prose prompts.
- Cost control matters: step counts and token usage should be visible per run.

Do not reach for it when:

- The task is exploratory agent research with rapidly changing loop shapes; the graph
  discipline slows that down.
- The deliverable is a coding agent; specialized coding agents in this file fit better.
- A one-shot script would do; the component contract is overhead with no payoff.

For the Collestro AI skill: steal three ideas directly. Guardrail hooks with fixed names,
step and token counters on every run, and the pipeline-as-reviewable-artifact posture.

### 4.6 Verification and common mistakes

Verification checklist:

- Confirm you are reading current-generation documentation [pub]: the 1.x to 2.x rewrite was
  a clean break, and old node names (Pipelines with snake_case nodes, FARM-based readers)
  do not map onto the current component model.
- The install package name is `haystack-ai` [repo]; importing a package literally named
  `haystack` is the legacy error.
- Telemetry is on by default at the component level and anonymous [repo]; verify the opt-out
  before deploying in sensitive environments.

Common mistakes [pub]:

- Connecting components with mismatched types by loosening the contract instead of fixing
  the design.
- Building retrieval without any evaluation component, then tuning prompts to compensate.
- Putting business policy in prompts instead of in hooks, where it is testable.
- Forgetting that pipelines are serialized: anything non-serializable smuggled into a
  component breaks round-tripping.

## 5. crewAIInc/crewAI

URL: https://github.com/crewAIInc/crewAI
Status: OK-README (branch main, fetched 2026-12-07)

### 5.1 What it is (repo-derived)

CrewAI's README describes it as "an open-source Python framework with high-level
abstractions and low-level APIs for building production-ready multi-agent workflows" that
gives developers "autonomous agent collaboration through Crews and precise, event-driven
control through Flows" [repo]. The two primitives are the whole philosophy:

- Crews optimize for "autonomy and collaborative intelligence with role-based AI agents":
  agents with roles, goals, and backstories that delegate and collaborate dynamically [repo].
- Flows are "event-driven workflows that deliver precise control over complex automations",
  with fine-grained execution control, consistent state management, and clean integration
  of AI agents with production Python code [repo].

The README's stated sweet spot is the combination: Python code for deterministic steps,
Crews for the steps that need agency, decorators for sequencing and routing [repo]. Its
"When to Use CrewAI" section says to reach for it "when you need more than a single prompt
or chatbot: multi-step work, specialized agents, tool use, structured outputs, human review,
or workflows that combine autonomous reasoning with explicit business logic" [repo].

Concrete mechanics the README documents [repo]:

- A JSON-first project scaffold: `crewai create crew` produces `crew.jsonc`, `agents/*.jsonc`,
  plus `tools/`, `knowledge/`, and `skills/` folders; a `--classic` flag preserves the older
  Python and YAML scaffold.
- Agents defined by role, goal, backstory, LLM, and tools; tasks defined by description,
  `expected_output`, agent, `context`, and optional `output_file`.
- `{placeholder}` inputs with defaults in `crew.jsonc`, prompted at `crewai run` time when
  missing.
- Two processes: sequential, and hierarchical with an automatically assigned manager that
  coordinates planning and execution "through delegation and validation of results".
- Flows built from `@start`, `@listen`, and `@router` decorators, with `or_` and `and_`
  combinators for trigger conditions, and structured state via typed state classes.
- Structured task outputs (`output_pydantic`, `output_json`), human input on execution,
  checkpointing, async execution, and MCP/A2A support listed among agent-ready capabilities.
- A commercial control plane (CrewAI AMP Suite) adding tracing and observability, governance,
  security, and on-premise or cloud deployment [repo].
- Anonymous telemetry with an explicit list of what is collected, an opt-out environment
  variable, and an opt-in `share_crew` mode for detailed data [repo].

### 5.2 What it enforces

- The role-goal-backstory triad as the agent definition format; a CrewAI agent is not
  configured without one [repo].
- Tasks with declared `expected_output`; the README's own examples always include one, and
  its coding-agent skills teach writing task descriptions with dependencies, structured
  output, and human review [repo].
- Per-agent tool binding: tools are listed on the agent in the project's JSON definition,
  not injected globally [repo].
- Process choice as an explicit setting: sequential or hierarchical, with the hierarchical
  manager taking over planning and validation [repo].
- Flows for determinism: when control flow matters, the README steers you to event-driven
  Flows with typed state rather than to cleverer prompts [repo].
- Project layout conventions: agents, tasks, tools, knowledge, and skills each have a home,
  and custom tools are referenced by a stable naming scheme [repo].

Conventions the wider ecosystem publishes [pub]: keep crews small (three to five agents);
make each agent's goal testable; write `expected_output` as something a checker could
verify; prefer Flows whenever a business rule decides branching; and treat verbose agent
output as a debugging aid, not a deliverable.

What CrewAI does not enforce [pub]: it will not prevent loosely scoped roles, tool sprawl,
or hierarchical crews that delegate in circles. The guardrails are conventions and control
plane features, not runtime caps you cannot switch off.

### 5.3 Patterns worth copying

Good patterns [pub unless noted]:

1. Declare tasks the way the scaffold does, with explicit context wiring and a checkable
   expected output [repo shows the shape; pub for the discipline]:

```jsonc
{
  "name": "reporting_task",
  "description": "Review the research and expand each topic into a full section.",
  "expected_output": "A markdown report with one full section per topic.",
  "agent": "reporting_analyst",
  "context": ["research_task"]
}
```

2. Wrap crews in deterministic Flows: branch on structured state, keep business rules in
   Python, and reserve the LLM for the steps that need judgment [repo's Flow example is the
   canonical shape].

```python
class MarketState(BaseModel):
    confidence: float = 0.0

@router(analyze_with_crew)
def determine_next_steps(self):
    if self.state.confidence > 0.8:
        return "high_confidence"
    return "low_confidence"
```

3. Use structured outputs (`output_pydantic`, `output_json`) whenever a task result feeds
   another program step, so crews hand each other data, not prose [repo].
4. Parameterize crews with `{placeholder}` inputs so the same crew is reusable across topics
   and environments [repo].

Anti-patterns [pub]:

- Vague goals like "be helpful" or missing `expected_output` fields; quality collapses and
  delegation becomes arbitrary.
- Giving every agent the full tool list; the role-goal-tools triad loses meaning and the
  blast radius of a confused agent grows.
- Deeply nested hierarchical crews without step or cost caps; the manager will keep
  delegating until something external stops it.
- Shipping crew output straight to users without the human-review step the framework
  explicitly supports.

### 5.4 Laws and principles it embodies

- Bounded agent loops: the hierarchical process bounds delegation through a manager, and
  the framework's task graph terminates when declared tasks finish [repo]; the ecosystem
  also documents iteration and request-rate caps [pub]. Collestro AI lesson: bound the loop
  structurally (finite task graph, manager with a budget), not by hoping the model stops.
- Tool allowlists: tools bind per agent in the JSON definition, so each agent's capability
  surface is visible in version control [repo]. Lesson: the allowlist should be a reviewable
  artifact, exactly this shape.
- Human approval for high-impact actions: human input on execution is a documented pattern,
  and the README's own coding-agent skills mention human review on tasks [repo]. Lesson:
  make approval a task-level property, not an afterthought.
- Traces for debugging: verbose agent output is the local trace story, and the commercial
  control plane sells "tracing and observability" with metrics, logs, and traces [repo].
  Lesson: traces should follow the task graph so a run can be replayed step by step.
- Eval sets as regression tests: the OSS README itself does not ship an eval harness
  [repo], and the ecosystem leans on structured outputs plus external scoring [pub].
  Lesson: if the framework does not hand you evals, the structured `expected_output` field
  is the hook to hang them on.

A further principle [repo, stated in its key features]: autonomy where it helps, explicit
control where it matters. That is the same trade the Collestro AI skill must strike between
agent judgment and deterministic policy.

### 5.5 How to apply it in a Collestro AI task

Reach for CrewAI-derived patterns when:

- The task decomposes into distinct roles (research, write, review) with different tools.
- A deterministic business process wraps the AI steps, and branching must be auditable.
- Human review belongs inside the workflow at named tasks.

Do not reach for it when:

- The task is a single call; crews add orchestration overhead for no gain.
- Control flow must be formally verified or is latency critical.
- The work is code editing in a repository; coding agents in this file are purpose-built
  for that and crews are not.

For the Collestro AI skill: adopt the role-goal-backstory discipline for any multi-agent
step, require an `expected_output` on every task, and keep branching in deterministic code.

### 5.6 Verification and common mistakes

Verification checklist:

- Confirm which scaffold you are reading: the JSON-first layout is the current default and
  the Python/YAML layout survives behind a flag [repo]; older tutorials only show the
  latter.
- Check versions against the supported Python range before installing [repo states the
  range; pub for where to find it].
- Review the telemetry section and the opt-out variable before deployment [repo].

Common mistakes [pub]:

- Confusing Crews and Flows, then forcing deterministic logic into agent chatter.
- Letting hierarchical managers delegate without budgets or stop conditions.
- Treating verbose logs as traces; they are not queryable or replayable.
- Writing goals that no checker could grade, which silently disables any future eval.

## 6. microsoft/autogen

URL: https://github.com/microsoft/autogen
Status: OK-README (branch main, fetched 2026-12-07; archived notice present)

### 6.1 What it is (repo-derived)

AutoGen's README opens with a hard status banner: the project is archived and no longer
maintained by Microsoft, which is "not providing bug fixes, security fixes, new features, or
support"; the repository remains "for historical/reference purposes" [repo]. The README
advises caution about security risks in archived dependencies, says AutoGen "was developed
for research and experimentation" and that it continues "to advise against production use",
and routes new users to Microsoft Agent Framework with a migration guide [repo]. This file
keeps the section because the framework's design ideas still teach, but every application
decision must start from the archived banner [repo].

Under the banner, AutoGen is defined as "a framework for creating multi-agent AI
applications that can act autonomously or work alongside humans" [repo]. Its architecture is
layered by design, "layers have clearly divided responsibilities and build on top of layers
below" [repo]:

- Core API: message passing, event-driven agents, and local and distributed runtimes, with
  cross-language support for .NET and Python.
- AgentChat API: a "simpler but opinionated API for rapid prototyping" supporting common
  multi-agent patterns such as two-agent chat and group chats.
- Extensions API: first- and third-party extensions, including LLM clients and code
  execution.

Two developer tools sit beside the framework [repo]: AutoGen Studio, a no-code GUI for
prototyping multi-agent workflows, which the README explicitly warns is "not meant to be a
production-ready app"; and AutoGen Bench, "a benchmarking suite for evaluating agent
performance". The README also cites Magentic-One, a multi-agent team built on the APIs that
handles web browsing, code execution, and file handling [repo].

The quickstart shows the current shape [repo]: an `AssistantAgent` constructed with a model
client and run with a task; an MCP workbench example connecting to a Playwright MCP server
with an explicit warning that "only trusted MCP servers" should be connected because they
may execute commands locally; and multi-agent orchestration where agents are wrapped as
tools for a coordinator agent, with `max_tool_iterations` set explicitly.

### 6.2 What it enforces

- Layer discipline: high-level convenience builds on an event-driven core, and the README
  keeps the responsibilities separated [repo].
- Message-passing as the agent interaction model; agents talk by sending and receiving,
  not by sharing memory [repo, pub].
- Explicit model clients and explicit tool/workbench binding per agent [repo].
- Iteration caps as constructor arguments: `max_tool_iterations` appears in the README's own
  examples [repo].
- A trust boundary around MCP: connecting a server is treated as running code from that
  server [repo].
- Honest tooling labels: Studio is a prototyping GUI, not a production app; Bench exists
  because agents need benchmarking [repo].
- A maintenance-mode contribution policy: limited to bug fixes, security patches, and docs
  [repo].

Conventions the ecosystem developed over the project's life [pub]: terminate conversations
with explicit termination conditions rather than maximum silence; run model-generated code
only inside sandboxed executors; keep group chats small and give each participant a narrow
role; and treat conversation transcripts as the primary debugging artifact.

### 6.3 Patterns worth copying

Good patterns [pub unless noted]:

1. Cap every loop at construction time; the README's own examples pass
   `max_tool_iterations=10` [repo].

```python
agent = AssistantAgent(
    "assistant",
    model_client=model_client,
    tools=[math_agent_tool, chemistry_agent_tool],
    max_tool_iterations=10,   # bounded by construction, not by luck
)
```

2. Agent-as-tool orchestration: wrap a specialist agent behind a tool with a description,
   so a coordinator composes specialists without an open-ended group chat [repo shows the
   pattern with AgentTool].
3. Sandbox all code execution through an executor component rather than running generated
   code on the host [pub].
4. Use a benchmarking suite to score agent teams before trusting them; the project shipped
   one for exactly this reason [repo names AutoGen Bench].

Anti-patterns [pub]:

- Open-ended group chats with no termination condition; conversations drift until tokens
  run out.
- Trusting an MCP server because its name sounds official; the README's own warning is that
  servers may execute commands in your environment [repo].
- Building production systems on an archived framework; the README advises against it
  directly [repo].
- Treating Studio's no-code canvas as an architecture; it is a prototyping surface [repo].

### 6.4 Laws and principles it embodies

- Bounded agent loops: iteration caps on agents, termination conditions on conversations,
  and benchmarking to verify that the bounds are right [repo for the cap, pub for
  termination conditions]. Collestro AI lesson: a loop bound is a constructor argument, set
  once, visible in code review.
- Tool allowlists: tools and workbenches bind explicitly per agent; an agent sees only what
  its constructor gave it [repo]. Lesson: default-deny tooling, with each addition reviewed.
- Human approval for high-impact actions: the framework's long-running research line
  includes human-in-the-loop participation, with agents designed to work "alongside humans"
  [repo for the framing; pub for the specific proxy-agent patterns]. Lesson: a human can be
  a participant with veto power, not just a spectator.
- Traces for debugging: the event-driven core makes every interaction a message on a
  runtime, which the ecosystem turns into replayable logs [repo for event-driven design;
  pub for tracing practice]. Lesson: message-passing architectures trace almost for free.
- Eval sets as regression tests: AutoGen Bench exists to evaluate agent performance
  [repo]. Lesson: agent teams need benchmarks the same way models do, and the benchmark
  must run in CI, not on a whiteboard.

The meta-lesson is not in any law [repo]: even a widely adopted framework gets archived.
Skills built on frameworks need an exit path, and the migration guide Microsoft published
for AutoGen is the model for writing one.

### 6.5 How to apply it in a Collestro AI task

Reach for AutoGen-derived patterns when:

- Studying multi-agent conversation design, group-chat dynamics, or agent-as-tool
  composition; the literature and examples remain rich.
- You inherit an AutoGen codebase and must plan a migration; use the published migration
  path [repo].

Do not reach for it when:

- Starting anything new that must be maintained; the README itself redirects new projects
  to the successor framework [repo].
- Security review is required; archived dependencies accumulate unpatched vulnerabilities,
  which the README warns about explicitly [repo].

For the Collestro AI skill: adopt the "bound at construction, sandbox execution, benchmark
the team" trio, and adopt the archived-project posture: document a successor and a
migration guide for every component you depend on.

### 6.6 Verification and common mistakes

Verification checklist:

- Verify the installed package namespace [pub]: the v0.2 era installed a package literally
  named `autogen`, while the current generation ships `autogen-agentchat`, `autogen-core`,
  and `autogen-ext`; mixing tutorials across generations is the single most common error.
- Verify the archived banner is still the current state before citing the project as a
  going concern [repo].
- Verify any version-specific behavior against the docs for the exact minor version; the
  layered APIs evolved quickly before the archive decision [pub].

Common mistakes [pub]:

- Installing the legacy package and importing the modern API, or the reverse.
- Running group chats without termination conditions and interpreting the token bill as a
  measure of productivity.
- Executing model-generated code outside a sandbox.
- Quoting AutoGen as an actively maintained option in new design documents.

## 7. All-Hands-AI/OpenHands

URL: https://github.com/All-Hands-AI/OpenHands (README's own links point at the OpenHands
organization; the project's current README brands the product "Agent Canvas")
Status: OK-README (branch main, fetched 2026-12-07)

### 7.1 What it is (repo-derived)

The fetched README no longer describes a single agent; it describes a control center. The
project's banner reads "Agent Canvas: the self-hosted developer control center for coding
agents and automations," and its pitch is to "turn your coding agents into a self-hosted,
always-on engineering team" for starting conversations and automating everyday tasks, with
the examples of "generating reports that publish to Slack or automatically decomposing
GitHub issues into tasks" [repo].

Agent Canvas runs the open source OpenHands agent out of the box and can also drive
third-party agents, naming Claude Code, Codex, Gemini CLI, Pi, and OpenCode, or "any agent
with Agent-Client Protocol (ACP)" [repo]. Backend selection is a first-class concept [repo]:
agents run locally, in Docker containers, on VMs, inside company infrastructure, or on the
project's commercial cloud and enterprise infrastructure, and the frontend can switch
between backends "without losing focus".

The README documents four install modes, and their warnings are the most instructive part
[repo]:

- Option 1, without a sandbox, carries a bold warning: "This runs the agent-server directly
  on the machine you're installing on - the agent will have full access to your filesystem!"
- Option 2, with a Docker sandbox, mounts a project directory and a named state volume.
- Option 3, with multiple Docker sandboxes, runs each new conversation in its own container
  with its own agent server and tools.
- Option 4, from source, repeats the full-filesystem-access warning.

Security mechanics are documented in unusual depth for a quickstart [repo]: local listeners
bind to loopback only; the auto-injected session key is withheld when listening on all
interfaces; loopback listeners answer only to loopback Host and Origin names as DNS-rebinding
protection; foreign hostnames must be allowlisted explicitly; and internet-facing installs
are pointed at a self-hosting guide "especially with respect to security hardening".

Architecture and boundaries [repo]: the control center is powered by an agent server, "a
REST API for running multiple agents on a single machine", paired with an automation server
that decides when work runs (schedules and webhooks) while the agent server decides what
runs. The README maintains a table of repository boundaries: the frontend repo, the Python
SDK and agent server repo, a TypeScript client, and an automation repo, and it states that
changes should go to the repository that owns the behavior. A contributor-level
`AGENTS.md` with a required custom code-review guide is referenced [repo].

### 7.2 What it enforces

- Sandbox-first defaults: unsandboxed modes exist but are shouted at with warnings [repo].
- Per-conversation isolation: one container, one agent server, one mounted workspace per
  conversation, with persisted state volumes so history survives container replacement
  [repo].
- Least-exposure networking: loopback binding by default, session-key injection only on
  loopback, explicit host allowlists, and a strong-API-key path for exposed installs [repo].
- Fail-fast operations: the entrypoint stops the container when the agent server stops
  answering its health check, so a hang fails visibly instead of serving errors forever,
  and restarts are delegated to an explicit restart policy [repo].
- Ownership boundaries: a documented table of which repository owns which behavior, plus a
  contributor review guide [repo].
- Separation of when and what: automation dispatch (schedules, webhooks) is a different
  service from agent execution [repo].

Conventions the platform's wider documentation publishes [pub]: keep workspace directories
separate from state directories; use separate directories or git worktrees when multiple
agents share a repository; and treat self-hosting guides as security documents, not just
install guides.

### 7.3 Patterns worth copying

Good patterns [pub unless noted]:

1. One sandbox per conversation, with state in a named volume and only the project
   directory mounted [repo shows the shape]:

```sh
docker run -it --rm \
  -p 127.0.0.1:8000:8000 \
  -v openhands-state:/home/openhands/.openhands \
  -v "${PROJECTS_PATH}:/projects" \
  ghcr.io/openhands/agent-canvas:<pinned-tag>
```

2. Keep credentials and agent state out of the workspace tree; the README explicitly warns
   against making state directories world-writable and against mixing state with
   workspaces [repo].
3. Isolate concurrent agents with separate worktrees rather than letting two conversations
   edit one checkout [repo notes that conversations sharing a workspace share files and
   that separate directories or worktrees avoid conflicting edits].
4. Automate chores (issue triage, dependency updates, report generation) behind explicit
   schedule or webhook triggers instead of keeping a terminal session alive by hand [repo].
5. Pin versions and read the health-check and restart policy notes before running anything
   long-lived [repo].

Anti-patterns [pub, with one repo anchor]:

- Running Option 1 "just to try it" on a machine with credentials at home; the README's own
  warning says the agent gets full filesystem access [repo].
- Granting blanket world-writable permissions to make permission errors disappear; the
  README warns that world-writable state directories let other local users tamper with
  session keys [repo].
- Publishing the port on all interfaces while relying on the injected session key; the
  README documents exactly why that combination is unsafe [repo].
- Sharing one workspace across concurrent agent conversations and hoping edits sort
  themselves out.

### 7.4 Laws and principles it embodies

- Bounded agent loops: the platform's conversations are discrete, stateful sessions whose
  history is persisted and resumable, and the wider platform documentation has long
  described per-agent iteration limits and context management as run parameters [repo for
  persisted conversation state; pub for iteration limits and history condensing].
  Collestro AI lesson: treat a conversation as a bounded, restartable unit, not as an
  immortal process.
- Tool allowlists: the agent surface is defined by the backend and sandbox it runs in, and
  third-party agents join only through a declared protocol [repo]. Lesson: capability comes
  from a declared environment, so review the environment, not just the prompt.
- Human approval for high-impact actions: the platform documentation has historically
  included confirmation modes where the agent pauses for user approval before acting
  [pub]; the current README's contribution is the isolation and security posture that make
  such gates meaningful [repo]. Lesson: approval gates only matter if the blast radius is
  contained first.
- Traces for debugging: conversations persist as state volumes that survive container
  replacement, and the event-stream style architecture the project is known for makes every
  action and observation a recordable event [repo for persisted state; pub for the event
  stream lineage]. Lesson: persistence of traces is an operational decision, not a logging
  afterthought.
- Eval sets as regression tests: the platform historically shipped evaluation harnesses for
  benchmark suites in the coding-agent space [pub]. Lesson: a control center should be able
  to replay a fixed set of tasks against a new agent version before rollout.

The strongest principle here is containment before capability [repo]: the README spends
more lines on isolation, keys, and health checks than on model features, which is exactly
the order a production skill should follow.

### 7.5 How to apply it in a Collestro AI task

Reach for OpenHands-derived patterns when:

- Standing up a self-hosted place where coding agents run as a service, with backends,
  automations, and persisted conversations.
- Multiple agents or agent brands must coexist behind one control surface.
- The task involves untrusted third-party agents; ACP-style protocol boundaries are the
  containment story.

Do not reach for it when:

- The job is a one-shot script; a control center is overhead.
- Docker or equivalent isolation is unavailable; then the honest answer is "do not run
  autonomous agents on this host" rather than "run unsandboxed".
- The need is editor-adjacent assistance; IDE-native tools in this file fit better.

For the Collestro AI skill: adopt sandbox-first defaults, fail-fast health checks, explicit
backend boundaries, and the discipline of warning loudly when a convenience mode removes
isolation.

### 7.6 Verification and common mistakes

Verification checklist:

- Confirm which product generation you are reading about [repo]: the README now brands
  Agent Canvas and delegates agent execution to the SDK's agent server; older material
  describes a different single-app layout.
- Confirm the organization path in any link you cite; the fetched URL and the README's own
  links resolve to the OpenHands organization [repo].
- Verify container tags are pinned before reproducing the Docker examples [repo uses a
  release marker in its example tag].

Common mistakes [pub]:

- Treating the unsandboxed install mode as a supported production posture.
- Copying permission-workaround commands from forums instead of following the README's
  uid-and-ACL guidance [repo documents the uid 10001 requirement for Linux bind mounts].
- Exposing the UI on a LAN and assuming the session key still protects it; the README says
  explicitly when key injection is withheld [repo].
- Letting multiple conversations share a checkout and misreading the resulting conflicts
  as agent bugs.

## 8. SWE-agent/SWE-agent

URL: https://github.com/SWE-agent/SWE-agent
Status: OK-README (branch main, fetched 2026-12-07; superseded notice present)

### 8.1 What it is (repo-derived)

SWE-agent's README defines it as a tool that "enables your language model of choice (e.g.
GPT-4o or Claude Sonnet 4) to autonomously use tools to fix issues in real GitHub
repositories, find cybersecurity vulnerabilities, or perform any custom task" [repo]. It is
built and maintained by researchers from Princeton University and Stanford University
[repo], and its design philosophy is compressed into four checkmarks [repo]:

- State of the art on SWE-bench among open-source projects.
- "Free-flowing and generalizable": leaves maximal agency to the language model.
- Configurable and fully documented: "governed by a single yaml file".
- "Made for research: simple and hackable by design."

The README carries a prominent warning that most current development effort has moved to
mini-SWE-agent, which "has superseded SWE-agent," matches its performance "while being much
simpler," and is the general recommendation going forward [repo]. The news section records
mini-SWE-agent reaching 65 percent on SWE-bench verified "in 100 lines of python" [repo].
That single sentence is the project's most transferable lesson: a minimal harness can match
a heavy one.

The project sits in a family of sibling tools the README links [repo]: SWE-ReX (remote
execution), the SWE-bench benchmark itself, SWE-smith (training data for coding models),
and sb-cli. A dedicated mode, EnIGMA, targets offensive cybersecurity capture-the-flag
challenges, achieves state-of-the-art results on multiple cybersecurity benchmarks per the
README, and is maintained against an older release line while the main tool moves on [repo].
The linked paper title states the thesis in one line: agent-computer interfaces enable
automated software engineering [repo, from the citation block].

### 8.2 What it enforces

- Interface-first thinking: the project's founding claim is that the agent-computer
  interface, not raw model ability, decides performance [repo for the thesis; pub for the
  details: tools should be feedback-rich, output-bounded, and hard to misuse].
- Configuration over code: agents are governed by a single YAML file rather than forks of
  the harness [repo].
- Benchmark-first development: the tool is evaluated against SWE-bench and its variants,
  and improvements are reported as benchmark deltas [repo].
- Minimalism as a value: the successor's selling point is that it is much simpler and fits
  in about a hundred lines [repo].
- Explicit trust surfaces for execution: the ecosystem's remote execution component exists
  precisely to run agent commands somewhere controlled [repo names SWE-ReX; pub for the
  container-based isolation details].

Conventions the wider ecosystem and docs publish [pub]: keep tool output short and
structured so it fits in a bounded context window; validate edits (for example with
linting) inside the tool rather than trusting the model's confidence; expose search tools
that return constrained views; and record every trajectory for later analysis.

### 8.3 Patterns worth copying

Good patterns [pub unless noted]:

1. The minimal-harness mindset: start from a loop of model, tool call, observation, and
   stop condition; add structure only when benchmarks demand it [repo for the 100-line
   claim, pub for the loop shape].

```python
# sketch of the minimal loop the successor popularizes [pub]
while steps < MAX_STEPS:
    action = model.next_action(history)
    if action is DONE:
        break
    observation = environment.execute(action)   # feedback-rich, bounded
    history.append((action, observation))
```

2. Feedback-rich tools: an edit command that runs a linter and returns the error teaches
   the model to fix itself; an edit command that returns "ok" hides failure [pub].
3. Configuration-driven agents: define tools, prompts, and budgets in YAML so variants are
   diffable and reproducible [repo for single-yaml governance, pub for the practice].
4. Benchmark-as-regression: run the fixed task set on every harness change and compare
   against the previous run [pub; repo supplies the benchmark lineage].

Anti-patterns [pub]:

- Swiss-army tool dumps: dozens of overlapping commands the model must choose between with
  no feedback to learn from.
- Tools that truncate errors into uselessness; the model cannot recover from information
  the interface threw away.
- Freestyle shell access with no guardrails, praised as "agency" but unmaintainable.
- Interpreting a benchmark percentage as a general capability score; the README's own
  claims are scoped to specific suites [repo].

### 8.4 Laws and principles it embodies

- Bounded agent loops: configurations bound the run with step and cost budgets, and the
  benchmark harness depends on those bounds being explicit [pub]. Collestro AI lesson: a
  run budget is part of the agent's definition, not an operator's afterthought.
- Tool allowlists: the YAML defines the tool set the agent may use, so the allowlist is a
  versioned artifact [repo for yaml governance; pub for the allowlist reading]. Lesson:
  allowlists belong in configuration management, not in runtime improvisation.
- Human approval for high-impact actions: the standard output is a proposed patch for a
  real repository, reviewed by a human through the normal pull-request path [pub]. Lesson:
  for code changes, the review workflow is the approval gate; the agent should stop at the
  diff, not at the merge.
- Traces for debugging: the tooling records trajectories of actions and observations for
  offline analysis [pub]. Lesson: trajectories are the debugger; a run without one is
  unreproducible.
- Eval sets as regression tests: SWE-bench is the archetype of an eval set used as a
  regression gate for an agent, and the project's headline claims are benchmark deltas
  [repo]. Lesson: define the fixed task set before tuning the agent, and never tune on the
  eval set.

The founding principle deserves its own line [repo]: interface design is agent design. The
paper title the README cites makes the claim, and the successor's minimalism proves it.

### 8.5 How to apply it in a Collestro AI task

Reach for SWE-agent-derived patterns when:

- Building issue-to-fix automation where the deliverable is a reviewed patch.
- Designing a tool surface for a coding skill; the ACI checklist (feedback-rich, bounded,
  hard to misuse) is the best available rubric.
- Setting up benchmark regression for an agent that edits code.

Do not reach for it when:

- The interaction is conversational pairing; interactive tools in this file are built for
  that.
- The task is orchestration of non-coding work; there is no data or business layer here.
- You need a maintained product without reading its status: the README says the successor
  is the recommended tool [repo].

For the Collestro AI skill: adopt the ACI rubric for every tool, the trajectory-as-artifact
habit, and the benchmark-first posture. Keep the harness as small as the evals allow.

### 8.6 Verification and common mistakes

Verification checklist:

- Verify which generation any tutorial targets [pub]: configuration schemas changed
  substantially across the 0.5, 0.6, 0.7, and 1.0 lines, and material written for one does
  not run on another.
- Verify the superseded notice before recommending the main tool over the successor [repo].
- Verify benchmark claims against the linked suites and dates; the README's news items are
  time-stamped claims, not permanent truths [repo].

Common mistakes [pub]:

- Designing tools around what the model could do, instead of around what feedback it can
  receive and act on.
- Reusing old-configuration examples and blaming the harness for the resulting errors.
- Comparing benchmark numbers across different model versions as if the harness were the
  only variable.
- Skipping trajectory capture in custom forks, then being unable to diagnose failures.

## 9. continuedev/continue

URL: https://github.com/continuedev/continue
Status: OK-README (branch main, fetched 2026-12-07; read-only notice present)

### 9.1 What it is (repo-derived)

Continue's README describes it as a "pioneering open-source coding agent", available as a
CLI, a VS Code extension, and a JetBrains plugin [repo]. The README is short by design at
this stage: the repository "is no longer actively maintained and is read-only for all
users" [repo], and the team shipped a final 2.0.0 release of the VS Code extension, CLI,
and JetBrains plugin that "included removing anonymous telemetry, pulling out
authentication, squashing bugs, and more" [repo]. The JetBrains note recommends the CLI
over the plugin [repo].

The closing note is the most interesting sentence in the file: "What we built together
pushed the boundaries of what AI developer tooling could be. We hope this codebase
continues to serve as a foundation for others" [repo]. That is a repositioning statement:
the artifact's future value is explicitly as a foundation to fork and learn from, not as a
product to subscribe to.

Documentation lives at the project's docs site, which remains the source for configuration
and customization details [repo]. The license is Apache 2.0 [repo].

Because the README is thin, most operational detail about this tool in this file is labeled
[pub] and describes the tool as it was documented in its wider docs before the archive
decision.

### 9.2 What it enforces

What the README itself enforces is a posture rather than a feature set [repo]:

- End-state hygiene: the final release removed anonymous telemetry and pulled out
  authentication, shrinking the data surface of the shipped artifact.
- Read-only source of truth: the repository is frozen, so any fork owns its own drift.

What the tool was documented to enforce in its wider documentation [pub]:

- A declarative configuration file where models are assigned to roles (chat, autocomplete,
  edit, embed, rerank), so each job gets an appropriate model instead of one model for
  everything.
- Rules as configuration: project conventions written as reusable rule blocks that are
  injected into relevant chats rather than repeated by hand.
- Context providers: explicit, named sources (specific files, codebase search, docs,
  terminals) that can be attached to a conversation with references, instead of implicit
  whole-repo dumps.
- Hub-style reuse: shared blocks for rules, prompts, docs, and model configs so teams
  distribute assistant configuration like code.
- Diff-based editing: proposed changes arrive as reviewable diffs the developer accepts or
  rejects, rather than silent file writes.
- Local-model support: the configuration could point at local inference, which made the
  privacy posture credible for restricted environments.

### 9.3 Patterns worth copying

Good patterns [pub]:

1. Model roles: bind a fast cheap model to autocomplete and a stronger model to chat and
   edit, declared in one configuration file.

```yaml
# pub: the role-based shape of the declarative config
models:
  - name: fast-completions
    role: autocomplete
    provider: local
  - name: strong-chat
    role: chat
    provider: api
rules:
  - path: rules/team-conventions.md
```

2. Rules as files: conventions live in version control, are reviewed like code, and are
   applied consistently to every session instead of living in someone's memory.
3. Scoped context: attach the two files and the docs page that matter, rather than the
   repository; smaller context means cheaper, faster, more accurate answers.
4. Collect less by default: the final release's removal of telemetry and authentication is
   a pattern worth copying for any tool that must run inside restricted environments
   [repo].

Anti-patterns [pub]:

- One strong model for all roles: autocomplete latency and cost suffer for no quality gain.
- Whole-repository context on every request: slow, expensive, and dilutes attention.
- Disabling the diff review step to "move faster", which converts a reviewable proposal
  into an unreviewable write.
- Treating a frozen repository as if it were still receiving security updates [repo says
  otherwise].

### 9.4 Laws and principles it embodies

- Bounded agent loops: agent-style interactions in the tool were bounded by explicit stop
  conditions and user-visible steps in its wider documentation [pub]. Collestro AI lesson:
  even IDE-scale agents need declared stop conditions, not just a stop button.
- Tool allowlists: tools and context providers were declared in configuration, so the
  surface was inspectable [pub]. Lesson: if you can print the allowlist, you can review it.
- Human approval for high-impact actions: the diff-accept-or-reject flow is the purest
  expression of approval as a user gesture rather than a prompt politeness [pub]. Lesson:
  approval should be a UI contract with a clear audit trail, which a diff provides.
- Traces for debugging: the tool kept local development-data logs that made sessions
  replayable offline [pub]; the final release's telemetry removal reinforces that traces
  belong to the user, not the vendor [repo]. Lesson: local-first trace storage is both a
  privacy win and a debugging win.
- Eval sets as regression tests: the project historically maintained evaluation tooling for
  model and prompt changes, particularly for completion quality [pub]. Lesson: assistants
  with model roles need per-role evals; a change that helps chat can hurt completions.

The meta-lesson from the README itself [repo]: projects end. A skill that depends on any
project in this file should record what a graceful end looks like: a final release, a
shrunk data surface, a frozen source of truth, and an invitation to fork.

### 9.5 How to apply it in a Collestro AI task

Reach for Continue-derived patterns when:

- Designing an assistant that must work with any model, including local ones, behind a
  single declarative configuration.
- Building rule systems that inject team conventions into every relevant session.
- Working in environments where local-first telemetry and data ownership are requirements.

Do not reach for it when:

- You need a maintained, evolving product; the repository states it is read-only [repo].
- The task is autonomous repository-wide or CI-scale work; this is an interactive assistant
  lineage, not a batch agent.
- Your platform team needs vendor support or a roadmap; there is none to point at.

For the Collestro AI skill: adopt rules-as-versioned-files, model-role binding, scoped
context, and local-first trace storage as defaults, regardless of which maintained tool
implements them.

### 9.6 Verification and common mistakes

Verification checklist:

- Confirm the read-only status and the final-release notes before citing the project as an
  active option [repo].
- Confirm configuration format against the docs for the version in hand [pub]: older
  material uses a JSON configuration, later generations use YAML; mixing them is the most
  common integration failure.
- Confirm that any hub or cloud feature you reference still exists and where it lives
  [pub]: the repository freeze does not guarantee the fate of companion services.

Common mistakes [pub]:

- Following pre-migration configuration tutorials against post-migration tooling.
- Assuming the absence of telemetry means the absence of logs; local logs remain and are
  themselves sensitive.
- Forking the frozen codebase without immediately renaming packages and cutting a tagged
  baseline, which makes upstream comparisons impossible.
- Reading the "pioneering" framing as a claim of continued leadership rather than as a
  historical note.

## 10. Aider-AI/aider

URL: https://github.com/Aider-AI/aider
Status: OK-README (branch main, fetched 2026-12-07)

### 10.1 What it is (repo-derived)

Aider's README titles it "AI Pair Programming in Your Terminal" and defines the activity
plainly: "Aider lets you pair program with LLMs to start a new project or build on your
existing codebase" [repo]. The feature list is a philosophy of small, composable trust
mechanisms rather than a feature race [repo]:

- Cloud and local LLMs: it "works best" with a named set of frontier models but "can connect
  to almost any LLM, including local models."
- Maps your codebase: "Aider makes a map of your entire codebase, which helps it work well
  in larger projects."
- 100+ code languages.
- Git integration: "Aider automatically commits changes with sensible commit messages. Use
  familiar git tools to easily diff, manage and undo AI changes."
- Use in your IDE: a watch mode where you "ask for changes by adding comments to your code
  and aider will get to work."
- Images and web pages can be added to the chat for visual and reference context.
- Voice-to-code.
- Linting and testing: "Automatically lint and test your code every time aider makes
  changes. Aider can fix problems detected by your linters and test suites."
- Copy/paste mode for working with any LLM through a web chat.

The README carries one badge that doubles as a thesis: a "Singularity" percentage defined as
"the percentage of the new code in Aider's last release written by Aider itself" [repo].
Whatever the exact number, the claim is that the tool maintains itself with its own
workflow, which is the strongest available advertisement for that workflow. The README also
links community leaderboards for model performance [repo].

### 10.2 What it enforces

- Git as the safety net: every AI edit lands as a commit with a sensible message, so undo,
  diff, and revert are the user's existing skills, not new tooling [repo].
- Explicit file scope: the practitioner chooses which files are in the chat [pub for the
  add/drop commands; repo for the general posture of working on "your existing codebase"].
- Edit formats as a contract: the model must express changes in a structured edit format the
  harness can parse and apply; the format is chosen per model family [pub].
- A repository map bounded by a token budget: broad context comes from a ranked outline
  rather than from dumping files [repo for the map; pub for the budget mechanics].
- A verify-after-edit loop: linting and tests run after changes, and detected problems are
  fed back for fixing [repo].
- A conventions file: the wider docs describe pointing aider at a conventions file so
  house style is honored across sessions [pub].
- Watch-mode etiquette: comments in code are the request channel when working from an IDE
  [repo].

Conventions the ecosystem publishes [pub]: start a fresh session per task; add only the
files the task needs; let the repo map carry the broad context; prefer several small
requests over one giant refactor; and keep a clean git tree before starting so every AI
change is isolated.

### 10.3 Patterns worth copying

Good patterns [pub unless noted]:

1. Small, verified steps: request one coherent change, let the lint/test loop run, review
   the commit, then continue [repo for the loop's existence, pub for the rhythm].

```text
$ aider --model sonnet
> /add src/auth/login.py
> add rate limiting to the login endpoint and cover it with tests
  (aider edits, lints, tests, commits; you inspect the commit)
> /undo            # only if the change is wrong
```

2. Git-native undo: revert AI work with the same commands used for human work, which makes
   the agent's mistakes cheap [repo].
3. Architect-style split when supported: a stronger model plans, a cheaper model edits
   [pub].
4. Repo-map-first context: trust the map for navigation questions instead of stuffing
   files into the chat [repo, pub].
5. Conventions in a file, referenced from configuration, so style requests stop repeating
   [pub].

Anti-patterns [pub]:

- Adding the entire repository to the chat "for context"; the map exists so you do not do
  this.
- Running with auto-approval flags on a production repository; the guardrails are there to
  be read.
- Disabling the git integration, which removes both the audit trail and the undo path.
- Asking for sprawling multi-module refactors in a single prompt; the edit format and the
  verify loop both degrade.

### 10.4 Laws and principles it embodies

- Bounded agent loops: work happens in bounded rounds of propose, edit, lint, test, commit;
  the retry loop after failed edits is bounded by configuration rather than by patience
  [repo for the loop's stages; pub for retry bounds]. Collestro AI lesson: a step ends at a
  commit, which is a natural, inspectable loop boundary.
- Tool allowlists: the edit format is the allowlist. The model can only express changes the
  harness knows how to parse and apply [pub]. Lesson: constrain the grammar of action and
  you constrain the action space.
- Human approval for high-impact actions: changes arrive as commits to review; destructive
  operations sit behind confirmations unless explicitly overridden [pub; repo for the
  commit-and-review posture]. Lesson: the approval artifact should be the same artifact
  humans already review, which for code is a diff or commit.
- Traces for debugging: chat history is stored locally in dot files alongside the commits
  that record what changed [pub for the history files; repo for git as the change record].
  Lesson: pair a conversational trace with a state-level trace so both intent and effect
  are reconstructable.
- Eval sets as regression tests: the project links leaderboards for coding model
  performance [repo], and the wider community uses its published benchmark suites to score
  models on code-editing tasks [pub]. Lesson: score the model-and-format pairing, not the
  model alone; an edit format that a model cannot produce reliably is a broken tool.

The deeper principle [repo]: trust is compositional. Aider does not ask to be trusted; it
assembles trust from git, linters, tests, and small steps, each of which the user already
understands.

### 10.5 How to apply it in a Collestro AI task

Reach for aider-derived patterns when:

- The skill edits code in a repository and needs an undo path the user already knows.
- The user is terminal-native and wants the agent inside the existing workflow rather than
  in a separate UI.
- Verification is cheap and local (linters, unit tests) and can gate every edit.

Do not reach for it when:

- The target directory is not a git repository; the primary safety net disappears [pub].
- The task needs server-side orchestration, schedulers, or multi-user state.
- The deliverable is prose or data work rather than code; the edit formats and the map are
  code-shaped.

For the Collestro AI skill: adopt the commit-per-step rhythm, the parseable edit-format
contract, and the local verify-after-edit loop. These three survive any framework choice.

### 10.6 Verification and common mistakes

Verification checklist:

- Verify the model's settings and suggested edit format against the project's model pages
  before standardizing on a pairing [pub].
- Verify you are inside a git repository with a clean tree before starting real work [pub].
- Verify lint and test hooks are configured for the project's actual toolchain, not the
  defaults [repo names the capability; pub for the configuration].

Common mistakes [pub]:

- Assuming the repo map replaces reading key files; the map is navigation, not
  comprehension.
- Keeping a stale conventions file that contradicts current style, so the agent faithfully
  follows obsolete rules.
- Interpreting auto-committed messages as human-reviewed approvals; the commit records the
  change, not the review.
- Switching edit formats mid-session and confusing the model's learned output pattern.

## 11. Cross-framework comparison: choosing an orchestration layer vs plain provider SDKs

This section condenses sections 2 through 10 into a decision aid. It is opinionated on
purpose, but every recommendation is traceable to a property documented in the repository
sections above, and untraceable judgments are marked [pub].

### 11.1 The decision in one paragraph

A plain provider SDK is the right default: it has the smallest surface, the clearest
failure modes, and the shortest upgrade path. An orchestration layer earns its cost when
one of five conditions holds: the skill must swap providers or run against several; the
skill needs stateful, bounded agent loops with reviewable structure; the skill needs a
pipeline graph that operators can serialize and audit; the team needs a shared
observability and evaluation story; or the task is document pipelines at scale. Coding
agents are a separate category: they are products with an architecture, not libraries you
compose, and you adopt their patterns even when you do not adopt their code.

### 11.2 Decision table

| Option | Best for | Core abstraction | Bounded loops | Observability and evals | Avoid when |
|---|---|---|---|---|---|
| Plain provider SDK | single calls, few steps | the HTTP API | you write the loop | you wire tracing | you need provider portability or graphs |
| LangChain | portable components, many integrations | standard interfaces, runnables | via graph layer | platform-grade via LangSmith [repo] | one-vendor script, tight deps |
| LangGraph-style graphs | stateful agents, approval gates | graph of nodes | explicit terminal state | traces integrated [pub] | pure pipelines with no state |
| LlamaIndex patterns | document RAG, parsing, extraction | documents, nodes, indexes | worker-style agents [pub] | eval modules, public parse benchmarks [repo] | no data layer |
| Haystack | production RAG, governed pipelines | typed component graph | loops and branches explicit; step and token counts [repo] | eval components, YAML review [repo, pub] | exploratory agent research |
| crewAI | role-based collaboration wrapped in flows | crews plus flows | task graph plus manager [repo] | verbose logs; control-plane tracing [repo] | single calls, verified control flow |
| AutoGen lineage | studying conversation patterns | message-passing agents | iteration caps in constructors [repo] | benchmark suite [repo] | any new production work [repo: archived] |
| OpenHands Agent Canvas | self-hosted agent operations | sandboxed agent server | conversation-level bounds [pub] | persisted conversations [repo] | one-shot scripts, no Docker |
| SWE-agent and mini | issue-to-patch automation | agent-computer interface | step and cost budgets [pub] | trajectories plus SWE-bench [repo, pub] | interactive pairing |
| Continue patterns | BYO-model IDE assistance | declarative roles and rules | declared stop conditions [pub] | local-first logs [pub] | needing a maintained product [repo: read-only] |
| Aider | terminal pair programming | edit formats plus git | commit-per-step rhythm | git history plus local logs [repo, pub] | non-git targets, non-code tasks |

### 11.3 Scenarios

1. A single-provider chat completion with one tool call, latency-sensitive. Plain SDK. A
   framework adds import weight and indirection for zero benefit [pub].
2. The same skill must run against three vendors this quarter. Standard-interface patterns
   (section 2) or a thin in-house adapter. The provider-prefix habit is portable even
   without the dependency [pub].
3. RAG over a pile of messy PDFs with hard tables. LlamaIndex-style stage pipeline, with
   parsing quality benchmarked before prompt tuning (section 3) [pub].
4. A RAG system that operations must review, serialize, and govern. Haystack-style typed
   graph with YAML artifacts and hook-based guardrails (section 4) [pub].
5. A weekly report assembled by researcher and writer roles with a human review step.
   crewAI-style crew inside a deterministic flow, with expected outputs on every task
   (section 5) [pub].
6. Research on multi-agent conversation dynamics. Study the AutoGen lineage; write new code
   against its successor or another maintained framework (section 6) [repo, pub].
7. A stateful agent that must pause for human approval before destructive actions.
   Graph-style orchestration with interrupts (section 2, section 11.2 row 3) [pub].
8. Turn labeled issues into reviewed patches on a schedule. SWE-agent/mini patterns:
   minimal harness, feedback-rich tools, trajectories, fixed benchmark (section 8) [pub].
9. A team control center where several agent brands run automations against repos. The
   OpenHands Agent Canvas shape: sandboxed backends, persisted conversations, explicit
   boundaries (section 7) [repo, pub].
10. An IDE assistant bound to team rules and local models. Continue patterns in a
    maintained shell: rules as files, model roles, scoped context (section 9) [pub].
11. Multi-file bug fixes in an existing repository from the terminal. Aider-style flow:
    scoped files, repo map, edit format, lint/test loop, git undo (section 10) [pub].
12. A regulated deployment where every dependency must be patchable. Plain SDK or a
    maintained framework; the archived and read-only entries in this file are the cautionary
    rows (section 6, section 9) [pub].

### 11.4 Heuristics: plain SDK or framework

Choose the plain SDK when [pub]:

- The flow is fewer than roughly three model calls with no shared state.
- One vendor serves the roadmap, or the swap risk is cheaper than the abstraction.
- Latency and cold-start budgets are strict.
- The dependency budget is small, or audits require reading everything you ship.
- The team can write and own a hundred-line loop comfortably; the SWE-agent successor made
  that loop's viability famous (section 8) [repo].

Choose an orchestration layer when [pub]:

- Provider portability is a requirement, not a preference.
- The agent loop must be reviewable structure: nodes, edges, terminal states, interrupts.
- Operators who do not write Python must inspect or deploy the pipeline.
- Observability and evaluation need to be platform features with names and dashboards.
- The task is document-pipeline engineering at scale, where stage-wise tuning and evals
  pay rent.

The middle path, and the one this file recommends for the Collestro AI skill [pub]: build a
thin harness that implements the five laws directly (bounded loop, allowlist, approval,
traces, eval set), and borrow each framework's patterns without importing its dependency
tree. Every framework in sections 2 through 10 is proof that the patterns transfer; several
are also proof that the dependencies eventually need an exit plan.

### 11.5 Lock-in, exit paths, and the archived-row lesson

- Wrap framework types at your boundary so your domain code speaks your types [pub].
- Keep prompt, tool, and eval artifacts in plain files that any harness can load [pub].
- Pin versions and read the status banner before each upgrade, not after [pub].
- Write the migration guide while you still remember why the choices were made; AutoGen's
  archived banner ships with a successor migration guide, and Continue's frozen README
  points at its docs as the durable artifact (section 6, section 9) [repo].
- Re-run the eval set on every migration; a harness swap that changes scores silently is a
  regression even if the tests pass [pub].

## 12. Coding-agent architectures observed: OpenHands, SWE-agent, Aider, Continue

Sections 7 through 10 describe four coding agents at different points in their life cycles:
an actively developed control center, a research tool pointing at its own minimalist
successor, a terminal-native pair programmer that ships most of its own releases, and a
frozen-but-readable foundation. Their designs converge on a shared skeleton and diverge on
guardrail style. This section extracts what their convergence teaches for tool design,
sandboxes, and edit formats.

### 12.1 The convergent loop

All four implement the same loop: gather context, plan, express an edit or action, observe
the result, verify, and repeat within bounds [pub, synthesized from the four sections]. The
differences are where the loop's authority sits:

- Aider keeps the human in the chat loop and ends each step at a git commit [repo].
- SWE-agent and mini hand the loop to a configured harness and end at a trajectory plus a
  proposed patch [repo, pub].
- OpenHands runs the loop inside a sandboxed conversation service with persisted state
  [repo].
- Continue embeds the loop in an IDE where each edit ends at an accepted or rejected diff
  [pub].

Design lesson: the loop is universal; the checkpoint at which humans re-enter is the actual
product decision.

### 12.2 Tool design: the interface is the agent

SWE-agent's thesis is that agent-computer interfaces enable automated software engineering
[section 8, repo for the thesis]. The other three agree in practice [pub]:

- Tools must return feedback the model can act on. An edit that lints and returns the
  error teaches self-correction; a silent success invites drift.
- Tool output must be bounded. Truncated-at-useful beats dumped-at-huge.
- Tools should be few and semantically distinct. Every near-duplicate tool is a
  coin-flip the model must win.
- The tool surface is an allowlist by construction: what is not offered cannot be called,
  which is the strongest form of the allowlist law.
- Dangerous verbs (delete, force-push, deploy) should be separate tools with separate
  confirmations, never optional flags on a general tool [pub].

### 12.3 Edit formats: the grammar of change

Each agent bet on a format, and each bet has known failure modes [pub]:

- Whole-file rewrite: trivially parseable, token-hungry, and risky on large files where the
  model may silently drop code.
- Search-and-replace blocks: precise and cheap; fails on ambiguity, which is detectable and
  therefore fixable with feedback.

```text
<<<<<<< SEARCH
def total(items):
    return sum(items)
=======
def total(items):
    return sum(items) if items else 0
>>>>>>> REPLACE
```

- Unified diff: compact and familiar; brittle when the model miscounts context lines, which
  is why validators matter.

```diff
--- a/src/auth/login.py
+++ b/src/auth/login.py
@@ -12,6 +12,9 @@
 def login(user):
+    if is_rate_limited(user):
+        raise RateLimitError()
     return authenticate(user)
```

- Harness-specific fenced formats tuned per model family, as aider's per-model edit formats
  show [repo, pub]: the format is part of the model pairing, not a universal standard.

Design lesson: pick the format that fails loudly, pair it with validation, and allow
exactly one structured retry after a failed parse; beyond that, return the failure to the
planner.

### 12.4 Sandboxes and isolation

- OpenHands makes isolation the default and shouts when it is absent: unsandboxed modes
  warn that the agent has full filesystem access, and per-conversation containers keep
  state out of the workspace [repo].
- SWE-agent's ecosystem runs agent commands in remote execution environments rather than
  on the harness host [repo names SWE-ReX; pub for the isolation reading].
- Aider runs where you run, and buys safety with git: commits, diffs, and undo replace
  isolation on a developer's own machine [repo].
- Framework-level executors (section 6's extensions lineage) push generated code through
  executor components rather than the host shell [pub].

Design lesson: choose the containment model deliberately; whether it is a container, a
remote executor, or a version-control net, it must be explicit in documentation and
enforced by defaults.

### 12.5 Context and state management

- Repository maps: aider derives a bounded, ranked outline of the codebase so broad
  questions do not require whole-file context [repo].
- Scoped context: Continue's context providers attach named, explicit sources to a
  conversation [pub].
- Condensation: long coding sessions summarize or drop stale history to stay inside the
  window [pub, associated with the platform lineage in section 7].
- Trajectories: SWE-agent-style harnesses persist the action-observation record as the
  primary debugging artifact [pub, repo for the lineage].

Design lesson: context is a budget. Spend it on maps and named providers first; treat
whole-file dumps as the failure path, not the default.

### 12.6 Human control points

- Diff acceptance: the reviewable proposal is the approval gate [pub for Continue's flow;
  section 9].
- Commit review: aider turns each step into a commit the human already knows how to audit
  [repo].
- Stop at the patch: SWE-agent-style tools end where human review begins, at a proposed
  change to a real repository [pub].
- Confirmation modes and gates: platform histories include pauses for user approval before
  consequential actions [pub], and automation surfaces (section 7) make explicit triggers
  the contract for unattended runs [repo].

Design lesson: the approval artifact should be the smallest thing a human can judge
quickly: a diff, a commit, a patch. Anything larger gets rubber-stamped; anything smaller
gets lost.

### 12.7 Verification and evaluation

- Verify after every edit: aider's lint-and-test-after-change loop is the cheapest
  regression net available and is documented as a headline feature [repo].
- Benchmark before rollout: SWE-bench and the leaderboards show fixed task sets used to
  score model-and-harness pairings [repo].
- Replay traces: trajectories and persisted conversations make failures reproducible
  [pub, repo].
- Eval sets as CI: the Collestro AI skill should treat a fixed task set as a gate for any
  change to prompts, tools, formats, or models, which is the pattern all four agents
  converge on [pub].

### 12.8 Adoption checklist for the Collestro AI skill

1. End every step at a checkpoint a human can audit: commit, diff, or patch [pub].
2. Keep the tool surface small, feedback-rich, and output-bounded [pub].
3. Pick an edit format that fails loudly; validate it; allow one structured retry [pub].
4. Contain execution by default and label every unsandboxed mode with its blast radius
   [repo-pattern, sections 7 and 8].
5. Spend the context budget on maps and named providers, not whole-file dumps [pub].
6. Run linters and tests after every edit and feed failures back [repo-pattern, section 10].
7. Persist traces locally and completely; telemetry is optional, traces are not [pub,
   section 9 posture].
8. Define the fixed eval set before tuning anything, and gate changes on it [pub].
9. Bound every loop in configuration, visible in review [repo-pattern, sections 6 and 8].
10. Write the exit path while writing the adoption path; every dependency in this file has
    a life cycle [pub].

## 13. Status table

All fetches were made on 2026-12-07 as raw README text from raw.githubusercontent.com at
the default branch.

| Repository | URL | Status | Branch |
|---|---|---|---|
| langchain-ai/langchain | https://github.com/langchain-ai/langchain | OK-README | master |
| run-llama/llama_index | https://github.com/run-llama/llama_index | OK-README | main |
| deepset-ai/haystack | https://github.com/deepset-ai/haystack | OK-README | main |
| crewAIInc/crewAI | https://github.com/crewAIInc/crewAI | OK-README | main |
| microsoft/autogen | https://github.com/microsoft/autogen | OK-README (archived notice present) | main |
| All-Hands-AI/OpenHands | https://github.com/All-Hands-AI/OpenHands | OK-README (Agent Canvas branding) | main |
| SWE-agent/SWE-agent | https://github.com/SWE-agent/SWE-agent | OK-README (superseded notice present) | main |
| continuedev/continue | https://github.com/continuedev/continue | OK-README (read-only notice present) | main |
| Aider-AI/aider | https://github.com/Aider-AI/aider | OK-README | main |

No repository in the assigned list was unavailable, so no section in this file is a
status-line-only stub.

## 14. What was not verified

- No source code was audited. Claims about internals (for example, how a component
  registry validates connections, or how a repo map is ranked) are labeled [pub] and
  reflect wider documentation and community practice, not code inspection.
- No changelogs, release notes, issue threads, or discussions were read. Version-specific
  behavior is reported only where the fetched README states it.
- No documentation sites were fetched. Where a README delegates detail to docs (Continue's
  configuration model, SWE-agent's configuration schema, Aider's edit-format catalog), this
  file records the delegation and labels the detail as public knowledge.
- No benchmark was re-run. Published numbers, including the SWE-bench percentages quoted in
  the SWE-agent section, are recorded as published claims with their dates [repo].
- No star counts, download counts, or contributor counts were recorded, by design. The
  fetched READMEs contain such badges for several projects; they were deliberately excluded
  from every section.
- The LangChain README is short and routes detail to documentation and ecosystem products;
  features attributed to it are limited to what the README itself states.
- The OpenHands README describes a product generation ("Agent Canvas") that differs from
  most older public material about the project; where this file needed platform history
  (iteration limits, confirmation modes, evaluation harnesses), the statements are labeled
  [pub] rather than [repo] for exactly that reason.
- Life-cycle states move: archived projects un-archive or delete, read-only repositories
  fork, superseded tools regain maintenance. Every status in section 13 is a snapshot of
  2026-12-07 and should be re-verified before being quoted in shipped material.

### 14.1 Sources and materials not consulted

- Repository source trees. Nothing in this file was learned by reading code, tests, or
  configuration schemas inside any of the nine repositories.
- Documentation sites. Every repository here delegates operational detail to its docs; this
  file records the delegation rather than following it.
- Changelogs and release notes. Version-specific behavior is reported only where the
  fetched README states it explicitly.
- Research papers, beyond the citation blocks the READMEs themselves contain (notably the
  SWE-agent paper referenced in section 8). Paper claims were not read at the source.
- Community surfaces: issue trackers, discussions, forums, Discord and Slack archives. No
  sentiment, roadmap hints, or maintainer statements from those surfaces were used.
- Sibling repositories that the fetched READMEs link, including the LangGraph repository,
  the mini-SWE-agent repository, the CrewAI examples and skills repositories, the OpenHands
  SDK and automation repositories, and the SWE-bench family. Statements about them are
  strictly limited to what the parent READMEs say [repo] and inherit that label.
- Any companion cloud or enterprise product beyond what the READMEs describe, and no
  pricing, quota, or terms information of any kind.

### 14.2 Published claims accepted as published claims

The following appear in the repository sections and were accepted as claims made by the
projects, not as facts re-established here:

- SWE-bench positioning: the claim of state-of-the-art status among open-source projects
  and the successor's 65 percent figure on SWE-bench verified (section 8) [repo]. Both are
  time-stamped marketing-research claims tied to specific model generations and suite
  versions.
- The Aider "Singularity" badge, defined in the README as the percentage of new code in the
  last release written by Aider itself (section 10) [repo]. It is a self-reported figure
  with a self-reported definition.
- CrewAI's community scale statements, such as the certified-developer figure in its
  introduction (section 5) [repo]. Self-reported, unaudited, and excluded from any
  recommendation above.
- LangChain's "production-ready features" and "battle-tested patterns" phrasing (section 2)
  [repo]. Read as positioning language, not as a guarantee.
- Haystack's list of organizations said to use it (section 4) [repo]. It is an
  attribution-of-use claim; no deployment details were checked.
- LlamaParse's format-count and benchmark positioning (section 3) [repo]. Product claims
  for a commercial service, not measurements of the OSS framework.

None of these claims influenced the pattern recommendations. They are recorded because a
reader quoting this file should know they exist and that they were not verified.

### 14.3 Popularity metrics excluded by design

- Several fetched READMEs embed star, fork, download, install-count, and follower badges.
  None were transcribed. Sections 2 through 10 contain no popularity numbers.
- Where a badge's definition mattered to understanding the project's self-image (the Aider
  "Singularity" percentage), the definition was recorded in section 14.2 because it is a
  claim about how the project works, not a popularity metric.
- Trend rankings, award badges, and sponsorship links present in the READMEs were likewise
  ignored. They carry no design information.

### 14.4 Product-generation mismatches encountered during research

These are the points where older public material about a project will contradict the
fetched README. Anyone maintaining the Collestro AI skill should expect questions on each:

- LangChain's README now leads with platform language and routes orchestration to a
  separate graph framework (section 2); most older tutorials present it as a chains-and-
  agents library with everything in one package.
- LlamaIndex's README documents a strategic pivot toward document parsing and extraction
  products while keeping the OSS framework available (section 3); most older tutorials
  present it purely as the RAG data framework.
- OpenHands' README describes a control-center product generation with an agent-server
  architecture (section 7); most older public material describes a single-application
  coding agent.
- AutoGen's README carries an archived banner with a named successor (section 6); most
  older tutorials present it as the default multi-agent framework.
- SWE-agent's README recommends a much simpler successor (section 8); most older tutorials
  target configuration schemas that have since changed.
- Continue's README declares the repository read-only after a final release (section 9);
  most older tutorials assume active maintenance and an evolving configuration format.
- CrewAI's README defaults to a JSON-first project scaffold with the Python/YAML scaffold
  behind a flag (section 5); most older tutorials only show the YAML path.

### 14.5 Where to re-verify before quoting (per repository)

This subsection is a re-fetch map, not a repeat of the practitioner checklists in the N.6
subsections: it lists the authoritative artifacts to re-pull, and which statements in this
file depend on them.

langchain-ai/langchain:

- Re-fetch the README on the master branch and the docs it links; the README is short by
  design and routes detail to documentation [repo].
- Re-check the ecosystem product list (Deep Agents, LangGraph, LangSmith, LangSmith
  Deployment), because the README names products that evolve independently [repo].
- Re-verify the current package layout and the location of the model-init helper in the
  published reference; statements 2.1 through 2.6 depend on the README snapshot.

run-llama/llama_index:

- Re-fetch the README on main and read the strategy note in full; it is dated and says the
  README lags the documentation [repo].
- Re-verify the starter-versus-core packaging split and the integration-catalog count
  against the integrations page [repo].
- Re-run the attestation verification script only if the bundled static assets actually
  matter to your deployment [repo].

deepset-ai/haystack:

- Re-fetch the README on main and the current docs; verify the lifecycle hook names
  (`before_llm`, `before_tool`, `on_exit`) and the tracked run metrics before writing skill
  text that depends on them [repo].
- Re-verify the install package name and the telemetry opt-out path [repo].
- Re-check the Agent Pack and SkillToolset references; they point at integration
  repositories not fetched for this file [repo].

crewAIInc/crewAI:

- Re-fetch the README on main; verify which scaffold is default (JSON-first versus
  `--classic`) at the current release [repo].
- Re-verify the supported Python range and the telemetry opt-out variable [repo].
- Re-check the flows decorators and combinators against the API reference before teaching
  them [repo for the names, pub for the usage details].

microsoft/autogen:

- Re-fetch the README on main and confirm whether the archived banner still stands and the
  successor pointer is unchanged [repo].
- Re-verify the package triplet names before writing any install instructions [repo, pub].
- Re-read the migration guide only from the successor's own site, not from mirrors [repo].

All-Hands-AI/OpenHands:

- Re-fetch the README on main; this project moves fast and the product name in the banner
  may change again [repo].
- Re-verify the install-option warnings, the loopback and session-key behavior, and the
  host-allowlist variable names before writing any deployment guidance [repo].
- Re-check the repository-boundary table and the SDK links, since the README states
  changes should land in the owning repository [repo].

SWE-agent/SWE-agent:

- Re-fetch the README on main and confirm the superseded notice still recommends the
  mini-agent [repo].
- Re-verify the SWE-bench figures against the linked suites and their dates [repo].
- Re-check which release line the EnIGMA mode targets before referencing it [repo].

continuedev/continue:

- Re-fetch the README on main and confirm the read-only notice and the final-release notes
  are unchanged [repo].
- Re-verify the configuration format against the docs for the version in hand, since the
  format changed across generations [pub].
- Re-check whether companion services referenced by older material still exist [pub].

Aider-AI/aider:

- Re-fetch the README on main; the badge block is generated and values change with
  releases [repo].
- Re-verify the model recommendations and install command against the docs pages linked
  from the README [repo].
- Re-check the repository-map and lint-test documentation for current configuration keys
  [pub].

### 14.6 Maintaining this file

- Re-fetch all nine READMEs before each release of the Collestro AI skill, and re-run the
  status table; three rows currently carry life-cycle qualifiers that can change without
  notice [repo].
- Preserve the label discipline on every update: a statement may move from [pub] to [repo]
  only after a fetch that supports it, and never the other way around; dropping a [repo]
  label silently is preferable to keeping one the current README no longer supports.
- Keep the no-popularity-metrics rule when updating; it is what allows the file to age on
  design merit rather than on fame.
- Keep the six-part template fixed for new repositories; the comparison in section 11 and
  the architecture lessons in section 12 depend on the sections being structurally
  parallel.
- Record the new fetch date at every refresh, and move superseded statements into section
  14 with an explicit note rather than editing them out; the drift history is itself
  evidence about how these projects communicate.
