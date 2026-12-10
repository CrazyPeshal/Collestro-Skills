# AI Models, Inference and Vector Store Repos: Reference Sources for the Collestro AI Skill

This file is a research source for the Collestro AI skill. It reviews 13 public GitHub
repositories that cover the main building blocks of applied AI engineering:

- model definition and training libraries: huggingface/transformers, pytorch/pytorch
- educational model implementations: karpathy/nanoGPT, karpathy/micrograd, karpathy/llm.c
- local and hosted inference engines: ggml-org/llama.cpp, ollama/ollama, vllm-project/vllm,
  mlc-ai/mlc-llm
- vector stores: qdrant/qdrant, chroma-core/chroma, milvus-io/milvus, pgvector/pgvector

Two kinds of statements appear in this file, and the distinction matters:

- Statements marked "(repo-derived)" were read from the repository's README during the
  fetch documented in section 1. They are dated to that fetch and can drift as the repos
  change. They are the only claims allowed to be pinned to a specific repository.
- Statements without that marker are standard public engineering knowledge: general
  practice, well-known trade-offs, and typical failure modes. They are never phrased as
  "the repo says" or attributed to a repository.

This file reports no star counts, no popularity rankings, and no benchmark numbers except
where a number was read from a fetched README and is labeled as repo-derived. The intent
is a durable reference: what each tool is for, what conventions it imposes, and how to
choose between them for a Collestro AI task.

## Table of contents

- [1. How to read this file](#1-how-to-read-this-file)
- [2. huggingface/transformers](#2-huggingfacetransformers)
- [3. ggml-org/llama.cpp](#3-ggml-orgllamacpp)
- [4. ollama/ollama](#4-ollamaollama)
- [5. pytorch/pytorch](#5-pytorchpytorch)
- [6. vllm-project/vllm](#6-vllm-projectvllm)
- [7. mlc-ai/mlc-llm](#7-mlc-aimlc-llm)
- [8. karpathy/nanoGPT](#8-karpathynanogpt)
- [9. karpathy/micrograd](#9-karpathymicrograd)
- [10. karpathy/llm.c](#10-karpathyllmc)
- [11. qdrant/qdrant](#11-qdrantqdrant)
- [12. chroma-core/chroma](#12-chroma-corechroma)
- [13. milvus-io/milvus](#13-milvus-iomilvus)
- [14. pgvector/pgvector](#14-pgvectorpgvector)
- [15. Selection guide: local inference vs hosted API](#15-selection-guide-local-inference-vs-hosted-api)
- [16. Status table](#16-status-table)
- [17. What was not verified](#17-what-was-not-verified)

## 1. How to read this file

### 1.1 Status legend

- FETCHED: the README was retrieved over the network and read in full on the fetch date.
- FETCHED-DEFAULT-BRANCH: the README was retrieved from the repository's default branch
  because the first candidate branch returned the wrong content or did not exist.
- UNAVAILABLE: neither README path could be retrieved; the section would then contain a
  status line only. No repository in this batch ended up in this state.

### 1.2 Method

The original plan called for fetching each repository through its github.com page. That
path was not available in the working environment, so the documented fallback was used:
read `raw.githubusercontent.com/<owner>/<repo>/main/README.md`, then the `master` variant.
Each fetched file was checked against its repository identity before use. Fetch date for
all thirteen repositories: 2026-12-07.

One fetch anomaly is worth recording because it is a real trap. The `main` branch of
qdrant/qdrant serves a README whose content belongs to an unrelated React starter
template, while the repository's default branch is `master` (confirmed through the git
protocol, not an API call). The Qdrant README itself states that development happens on
`dev`, not `master`. Section 11 therefore cites the `master` README and flags the `main`
branch as misleading. The general lesson: a successful HTTP 200 on a raw README URL does
not prove you read the README you intended to read. Always verify the first lines against
the repository you think you are reading.

### 1.3 Labeling rules used in sections 2 through 14

- "What it is" subsections are repo-derived: every claim there was read from the fetched
  README on 2026-12-07.
- "What it enforces" subsections mix repo-derived conventions with standard knowledge;
  repo-derived items are called out explicitly.
- "Patterns worth copying" subsections use standard public knowledge and are annotated
  good or bad; they are not presented as quotes from the repos.
- "Laws and principles", "How to apply", and "Verification" subsections are editorial
  interpretation grounded in the above, written for the Collestro AI skill.

### 1.4 Naming conventions used here

Repositories are cited as owner/name. CLI names, package names, and API endpoints are
reproduced exactly as the READMEs show them. Where a README shows a model name or an
example checkpoint, that exact string is reproduced; do not assume the same model name
will still be the README's example next month.

## 2. huggingface/transformers

Repo: https://github.com/huggingface/transformers - FETCHED, main branch, 2026-12-07.
The README carries an Apache 2.0 license header for "The HuggingFace Team".

### 2.1 What it is (repo-derived)

- The README describes Transformers as "the model-definition framework for machine
  learning models in text, computer vision, audio, video, and multimodal tasks".
- Each model is defined once, in PyTorch, and that single definition is used for both
  inference and training.
- Training frameworks, inference engines, and local runtimes build on that definition
  instead of writing their own. The README's integration table names Unsloth
  (fine-tune with less memory), vLLM (serve at scale with continuous batching and
  PagedAttention), SGLang (low-latency serving), and llama.cpp (run quantized GGUF
  models locally without Python).
- The README states that Transformers standardizes how every model is written so that
  hundreds of architectures share one structure, and that each model is one file that
  reads from top to bottom.
- It also states the library is designed to be read and modified by humans and coding
  agents alike: you can register your own attention or experts function, or load an
  optimized kernel from the Hub, and the model uses it without edits to its code.
- Install path shown in the quick start: `uv pip install "transformers[torch]"`.
- The quick-start example builds a `pipeline(task="text-generation", ...)` with a chat
  model from the Hugging Face Hub and passes it a list of chat messages.
- Serving: `transformers serve` starts a local server compatible with the OpenAI SDK;
  the README says it is for evaluation, experimentation, and moderate load, and that
  large production deployments should use an inference engine with a Transformers
  model as the backend.
- Training surfaces documented: Trainer (mixed precision, torch.compile), PEFT (train a
  small adapter instead of all weights), FSDP (shard parameters across GPUs), tensor
  parallelism, and expert parallelism for mixture-of-experts models.
- Efficiency surfaces documented: quantization (fewer bits per weight), precompiled
  kernels loaded from the Hub, and attention backends switched without changing model
  code.
- Contribution surfaces documented: Modular Transformers (inherit from existing models,
  a converter generates the standalone file), model structure rules enforced by a
  checker, and test mixins that generate more than 100 tests from a small amount of
  model-specific test code.

### 2.2 What it enforces

- One canonical definition per architecture; everything else consumes it. In practice
  this means: never reimplement a model by hand when a Transformers checkpoint exists.
- Version-aware agent behavior. The README ships a literal prompt block for coding
  agents that instructs them to: check the installed version with
  `python -c "import transformers; print(transformers.__version__)"`; read the versioned
  docs index (`llms.txt` for that version); read `MIGRATION_GUIDE_V5.md` when on 5.0 or
  later and avoid older APIs; and read the model card of every model used, because
  models may need specific arguments such as a chat template option or a minimum
  Transformers version. (repo-derived)
- A task-level API contract. The `pipeline` abstraction wraps preprocessing, the model,
  and postprocessing behind one call; callers pass task names, not model internals.
- A deployment contract. `transformers serve` is positioned for evaluation and moderate
  load; continuous batching is documented separately; production scale is delegated to
  inference engines using Transformers as the model backend.
- Contributor conventions: modeling files follow checker-enforced structure rules, new
  models are added through the modular path, and tests are generated from mixins.

### 2.3 Patterns worth copying (standard public knowledge)

Good pattern: pair the checkpoint with its task, bound the output, read the card.

```python
from transformers import pipeline

pipe = pipeline(
    task="text-generation",
    model="Qwen/Qwen3-0.6B",   # small model, read its Hub card first
    max_new_tokens=128,        # bounded generation budget
)
messages = [{"role": "user", "content": "Summarize this diff in one sentence."}]
result = pipe(messages)
```

Why it is good: the task and model are matched explicitly, the generation budget is set
instead of unbounded, and the model card is treated as part of the interface.

Bad pattern: mixing pieces from different sources and hoping they fit.

```python
tok = AutoTokenizer.from_pretrained("some/other-checkpoint")
model = AutoModelForCausalLM.from_pretrained("a/different-checkpoint")
ids = tok("hello", return_tensors="pt")   # wrong vocabulary for this model
```

Why it is bad: tokenizer and model must come from the same checkpoint; a mismatched
vocabulary produces silently wrong tokens and garbage generations that look like a model
quality problem but are an integration bug.

### 2.4 Laws and principles it embodies

- Single source of truth for model definitions: one file per model, consumed everywhere.
  Collestro AI mapping: keep one canonical prompt/config per task instead of copies that
  drift.
- Versioned documentation as a contract: the README tells agents to read the docs for
  the installed version rather than trusting memory. Collestro AI mapping: grounded
  answers come from checked sources, not recall.
- Model cards are part of the API: required arguments and minimum versions live there.
  Collestro AI mapping: before invoking any model or tool, read its declared contract.
- Bounded tasks: generation is steered with explicit decoding parameters. Collestro AI
  mapping: every generation step in a workflow has a token budget and a stop condition.
- Cost safety through precision: quantization, PEFT adapters, and small models are
  first-class. Collestro AI mapping: use the smallest model that satisfies the bounded
  task.
- Local-vs-hosted is a documented choice: `transformers serve` for experiments, engines
  for scale. Collestro AI mapping: match the serving path to the load, not to ambition.

### 2.5 How to apply it in a Collestro AI task

Reach for Transformers when:

- you need to run or fine-tune a published checkpoint inside a Python pipeline;
- you need a consistent programmatic interface across many architectures;
- you are gluing a model into a larger bounded workflow (classify, extract, summarize)
  and want preprocessing and postprocessing handled by one call.

Do not reach for it when:

- the workload is a high-QPS chat endpoint; use an inference engine (see sections 3, 6,
  7) with the checkpoint served as a backend, exactly as the README recommends;
- you only need a CLI chat; a local runtime wrapper (section 4) is simpler;
- you are exploring training from scratch for learning purposes; the educational repos
  in sections 8-10 are clearer starting points.

### 2.6 Verification and common mistakes

- Verify the installed version before writing code, and re-check after any environment
  change; major-version jumps have moved APIs (repo-derived guidance from the README's
  agent prompt).
- Verify that a checkpoint's model card documents the chat template behavior you rely
  on; assuming a template is a classic source of degraded answers.
- Mistake: treating `transformers serve` as a production server. The README scopes it to
  evaluation and moderate load.
- Mistake: quantizing before measuring. Quantization changes outputs; validate the
  bounded task's acceptance criteria on the quantized model, not just the fp original.
- Mistake: ignoring generated tests. When contributing or forking a model file, the
  structure checker and test mixins exist to catch drift; disabling them hides bugs.

## 3. ggml-org/llama.cpp

Repo: https://github.com/ggml-org/llama.cpp - FETCHED, master branch, 2026-12-07.
MIT-licensed per the README badge.

### 3.1 What it is (repo-derived)

- The README's one-line description: "LLM inference in C/C++".
- The stated main goal: enable LLM (and MLLM, multimodal LLM) inference with minimal
  setup and state-of-the-art performance on a wide range of hardware, locally and in
  the cloud.
- The project is built on top of the ggml tensor library, which is linked from the
  README.
- Install options listed: a curl installer (`curl -LsSf https://llama.app/install.sh
  | sh`), a PowerShell installer, Docker (with dedicated docker documentation),
  pre-built binaries from the releases page, and building from source via a build
  guide.
- Two headline commands appear in the quick start: `llama cli -hf ggml-org/Qwen3.5-0.8B-GGUF`
  to download and run a model directly from Hugging Face, and `llama serve -hf ...` to
  launch an OpenAI-compatible API server.
- The README screenshots show a VLM session in `llama cli` and a built-in chat app
  ("Llama Chat") talking to `llama serve`.
- Tool documentation links: cli, completion, server, text-to-speech (TTS) models, and
  GBNF grammars for constrained generation.
- Development documentation links: how to build, running on Docker, build on Android,
  multi-GPU usage, performance troubleshooting, completions, models, and the release
  process.
- Contributing model: contributors open PRs, collaborators are invited based on
  contributions, maintainers push to branches and merge into master.
- The acknowledgements section credits single-header libraries used by the server and
  the multimodal subsystem (an HTTP server, image and audio decoders, JSON, subprocess
  launching).

### 3.2 What it enforces

- Quantized GGUF files are the model interchange format. The Transformers README
  (section 2) independently describes llama.cpp as "a C/C++ inference engine that runs
  quantized models in the GGUF format", so GGUF is the contract both sides document.
- Minimal-setup deployment: run a single binary against a model file, locally or on a
  server; the README's quick start is two commands, not a cluster setup.
- OpenAI-compatible API surface via `llama serve`, so clients written against hosted
  chat APIs can be pointed at a local process.
- Constrained generation through GBNF grammars (documented in the tools list), which is
  the classic mechanism for forcing structured, schema-shaped output from a local model.
- Practical engineering discipline in the docs: performance troubleshooting and
  multi-GPU usage are first-class documentation topics, not afterthoughts.
- Standard knowledge: llama.cpp exposes quantization levels (different bit widths per
  weight) at model conversion time; the README no longer prints the old quantization
  table, so treat specific quant names as version-dependent and verify per release.

### 3.3 Patterns worth copying (standard public knowledge)

Good pattern: start local, bound the context, and constrain the output shape.

```bash
llama serve -hf ggml-org/Qwen3.5-0.8B-GGUF --ctx-size 4096 --port 8080
# then point an OpenAI-compatible client at http://localhost:8080
```

Why it is good: context length is an explicit budget (memory and latency both scale
with it), the model is pinned, and the process is a unit of deployment you can kill.

Bad pattern: shipping a 100B-class model to a laptop and tuning nothing.

```bash
llama serve -hf some-org/some-very-large-GGUF   # no ctx-size, no threads, no n-gpu-layers
```

Why it is bad: the process will page through system memory, latency becomes
unpredictable, and failures look like random stalls instead of a resource-budget
decision that was never made.

### 3.4 Laws and principles it embodies

- Inference is a systems problem: hardware, quantization, context length, and batching
  decide feasibility, not vibes. Collestro AI mapping: before promising an AI feature,
  state the hardware budget it needs.
- Local-first privacy: the model, weights, and data can all stay on your machine.
  Collestro AI mapping: prefer local inference for data that must not leave the
  boundary; escalate to hosted APIs only with permission.
- Quantization is a trade, not a win: fewer bits mean less memory and faster steps but
  also shifted outputs. Collestro AI mapping: pick the lowest bit width that still
  passes the bounded task's checks, and record that choice.
- Structured output by construction: GBNF grammars constrain decoding instead of
  parsing free text after the fact. Collestro AI mapping: for machine-consumed answers,
  constrain at generation time.
- Small surface area: one binary, one model file, one API. Collestro AI mapping: the
  simplest deployment that satisfies the bounded task is the default.

### 3.5 How to apply it in a Collestro AI task

Reach for llama.cpp when:

- the task must run offline, on-premise, or inside a container without Python;
- you need an OpenAI-compatible local endpoint for a prototype or a demo;
- you need grammar-constrained generation for deterministic-shaped output;
- hardware is modest and quantized GGUF models are the only way to fit the model.

Do not reach for it when:

- you need high-throughput multi-tenant serving with continuous batching at scale; a
  serving engine like vLLM (section 6) is the stronger fit;
- you need to fine-tune; llama.cpp is an inference engine, and training lives elsewhere;
- you need model research features that only exist in full training frameworks.

### 3.6 Verification and common mistakes

- Verify the model actually fits: model size plus KV cache for your context length must
  fit in the memory budget you declared. Under-estimating KV cache growth is the most
  common local-inference failure.
- Verify quantization choice per release; quant names and quality shift between
  versions, and the README no longer freezes a table (repo-derived: the current README
  omits it).
- Mistake: leaving `llama serve` bound to all interfaces without authentication. The
  Qdrant lesson from section 1 applies here too: a local server is only local until you
  bind or firewall it.
- Mistake: assuming tokens-per-second measured on one machine transfers to another;
  re-measure on the target hardware.
- Mistake: using a chat template that does not match the model's training; a local GGUF
  still needs the right prompt format or quality collapses.

## 4. ollama/ollama

Repo: https://github.com/ollama/ollama - FETCHED, main branch, 2026-12-07.

### 4.1 What it is (repo-derived)

- The README's positioning: "Start building with open models. Access the latest releases
  locally or in the cloud with complete privacy."
- One-line installers per platform: macOS and Linux via
  `curl -fsSL https://ollama.com/install.sh | sh`, Windows via PowerShell, plus a
  manual download path and an official Docker image (`ollama/ollama` on Docker Hub).
- Official client libraries: ollama-python and ollama-js.
- Getting started is a single command, `ollama`, which prompts you to run a model or
  connect to existing agents and applications; the README names integrations such as
  Claude Code, OpenClaw, OpenCode, Codex, and Copilot.
- Coding integration is launched with `ollama launch claude`; the README lists supported
  integrations including Claude Code, Codex, Copilot CLI, DeepSeek Harness, Droid, and
  OpenCode.
- Assistant integration: `ollama launch openclaw` turns Ollama into a personal assistant
  across WhatsApp, Telegram, Slack, and Discord, per the README.
- Chatting with a model: `ollama run gemma4` (the README's example model), with the
  full model list at ollama.com/library.
- REST API: a chat endpoint on localhost:11434 taking a JSON body with `model`,
  `messages`, and `stream` fields; the README shows a curl example with streaming
  disabled.
- Python usage is `pip install ollama` then `from ollama import chat`; JavaScript usage
  is `npm i ollama` then `import ollama from "ollama"`.
- Supported backends: the README lists the llama.cpp project, founded by Georgi
  Gerganov, as the inference backend.
- Documentation links: CLI reference, REST API reference, importing models, Modelfile
  reference, and building from source.
- A large community-integrations directory: web and desktop chat UIs, editor plugins,
  SDKs in many languages, agent frameworks, RAG and knowledge-base tools, observability
  tools, database and embedding bridges, and cloud or package-manager deployment
  targets.

### 4.2 What it enforces

- A model-name contract: `ollama run <name>` pulls and runs a model from a registry
  namespace (the README's example is `gemma4`); names are stable handles you pin in
  scripts. (repo-derived)
- A local-server contract: everything talks to one REST endpoint on localhost:11434,
  so application code does not care whether the model is local or, per the README's
  positioning, accessed in the cloud. (repo-derived)
- A Modelfile convention for importing and customizing models (documented in the README's
  reference links), which is the analog of a Dockerfile for model weights plus prompt
  configuration.
- Cross-platform parity: the same CLI surface is documented for macOS, Windows, Linux,
  and Docker; the README's install matrix enforces that parity.
- Ecosystem routing instead of feature building: chat UIs, editors, RAG engines, and
  observability are delegated to the integrations directory rather than absorbed into
  the core. (repo-derived from the README's structure)

### 4.3 Patterns worth copying (standard public knowledge)

Good pattern: treat the local model as a service with an explicit, pinned name.

```python
from ollama import chat

resp = chat(
    model="gemma4",                     # pinned name from the library
    messages=[{"role": "user", "content": "Classify: 'refund now'"}],
    stream=False,                       # one bounded answer, not a stream
)
print(resp.message.content)
```

Why it is good: the model name is data, not an ambient default; streaming is off for a
classification step that needs one complete answer.

Bad pattern: letting the model float and the prompt drift.

```python
resp = chat(messages=prompt)   # whatever model happens to be loaded locally
```

Why it is bad: an unpinned model makes behavior a function of the machine state; two
runs of the same Collestro task can silently use different weights.

### 4.4 Laws and principles it embodies

- One command from nothing to a working local endpoint; install friction is the enemy
  of local inference. Collestro AI mapping: when a bounded task can run locally, make
  the local path the cheapest path to try.
- Privacy as a default posture, with cloud as an explicit upgrade (the README's
  "locally or in the cloud" phrasing). Collestro AI mapping: default to local for
  sensitive content; require a deliberate decision to send data out.
- Pin models like dependencies. Collestro AI mapping: model names belong in config,
  versioned and reviewed, not typed ad hoc.
- Stable local API ports make hosted and local code interchangeable. Collestro AI
  mapping: write clients against the contract, then choose local or hosted per task.
- Modelfiles make model configuration reproducible. Collestro AI mapping: a task's
  model, system prompt, and parameters are one reviewable artifact.

### 4.5 How to apply it in a Collestro AI task

Reach for Ollama when:

- you want the fastest local setup for a demo, a CLI tool, or a coding-agent backend;
- the task is a bounded single-shot generation (classify, extract, summarize) and a
  small open model suffices;
- you want the same client code to work against local models now and a hosted API
  later by changing only the endpoint.

Do not reach for it when:

- you need to control quantization, context windows, or serving internals at a fine
  grain; drop to llama.cpp directly (section 3);
- you need batch throughput for many concurrent requests; serving engines (section 6)
  are built for that;
- you need a specific model that is not in the library and importing it via Modelfile
  would add more friction than using another tool.

### 4.6 Verification and common mistakes

- Verify the model name exists in the library before pinning it in config; a typo
  becomes a runtime pull failure, not a config error.
- Verify that the REST endpoint and port you assume match the deployed server's
  configuration; 11434 is the documented default (repo-derived), not a guarantee.
- Mistake: conflating "local" with "private" when an integration forwards content to a
  third-party service; audit the integration chain, not just the model host.
- Mistake: streaming everywhere. Streams are for chat UX; bounded pipeline steps are
  easier to test with complete responses.
- Mistake: upgrading the Ollama runtime and the model at the same time; change one
  variable, verify the bounded task, then change the other.

### 4.7 Cross-reference: three ways to run the same checkpoint

The first four sections describe three different ways to consume one published model,
and the READMEs themselves acknowledge the split (the Transformers README names
llama.cpp as a local runtime; the Ollama README names llama.cpp as its backend).
Standard-knowledge summary of the decision axes:

- transformers (section 2): Python in-process control, training, preprocessing; you
  write code against a library and manage the environment yourself.
- llama.cpp (section 3): a standalone binary consuming quantized GGUF files; you manage
  the process, the memory budget, and the port; minimal dependencies by design.
- Ollama (section 4): a service with a registry of pinned model names and a local REST
  endpoint; you manage configuration files (Modelfiles) instead of processes.

Rule of thumb for Collestro AI tasks: prototype interactively with transformers, deploy
an always-on local endpoint with llama.cpp or Ollama, and reserve hosted APIs for tasks
whose data is allowed to leave the machine. When in doubt, the local path first is both
the cheaper experiment and the safer default for untrusted content.

Two bookkeeping rules complete the cross-reference and are reused throughout this file:

- A model name, checkpoint string, or quantization tag is configuration, not prose.
  Wherever a Collestro AI task references one of sections 2 through 4, the exact string
  from the README example is copied and the fetch date is recorded next to it.
- The first local experiment is always the cheapest experiment. Every hosted-API
  decision should be able to cite a reason the local path (sections 3 and 4) was
  rejected for that specific bounded task: capability gap, latency requirement, or a
  data-permission rule that allows egress.

## 5. pytorch/pytorch

Repo: https://github.com/pytorch/pytorch - FETCHED, main branch, 2026-12-07.
BSD-style license per the README.

### 5.1 What it is (repo-derived)

- The README defines PyTorch as "a Python package that provides two high-level
  features": tensor computation (like NumPy) with strong GPU acceleration, and deep
  neural networks built on a tape-based autograd system.
- It notes you can reuse favorite Python packages such as NumPy, SciPy, and Cython to
  extend PyTorch when needed.
- Continuous-integration trunk health is published at hud.pytorch.org.
- The component table names: torch (a Tensor library like NumPy with strong GPU
  support), torch.autograd (tape-based automatic differentiation supporting all
  differentiable Tensor operations), torch.nn (a neural networks library deeply
  integrated with autograd), torch.multiprocessing (with memory sharing of Tensors
  across processes), and torch.utils (DataLoader and utilities).
- The README says PyTorch is usually used either as a replacement for NumPy to use the
  power of GPUs, or as a deep learning research platform providing maximum flexibility
  and speed.
- Philosophy sections in the README: Python First (not a Python binding into a
  monolithic C++ framework; deeply integrated into Python); Imperative Experiences
  (when you execute a line of code, it gets executed; stack traces point to exactly
  where your code was defined); Fast and Lean (integrates acceleration libraries such
  as Intel MKL and NVIDIA cuDNN/NCCL; custom GPU memory allocators); Extensions Without
  Pain (new layers in Python or via a C/C++ extension API).
- The autograd section contrasts the tape-based approach with static-graph frameworks
  and states that reverse-mode auto-differentiation lets you change how the network
  behaves arbitrarily with zero lag or overhead.
- Install: binaries through the pytorch.org "get started locally" matrix; from source
  the README lists Python 3.11+, a C++20-capable compiler, at least 10 GB of disk, and
  30-60 minutes for the initial build.
- Backend switches are environment variables: `USE_CUDA=0` disables CUDA, `USE_ROCM=0`
  disables ROCm (Linux only, expected under /opt/rocm), `USE_XPU=0` disables Intel GPU.
- Docker: pre-built images run with `docker run --gpus all --rm -ti --ipc=host
  pytorch/pytorch:latest`; the README warns that DataLoader workers need larger shared
  memory (`--ipc=host` or `--shm-size`).

### 5.2 What it enforces

- Eager execution as the default mental model: code runs as it is written; debugging
  happens in ordinary Python. This is a stated design goal, not an accident. (repo-derived)
- Tensor/autograd/nn as the layered contract: operations record on a tape, gradients
  flow backward, modules compose into networks. Everything else in the ecosystem
  assumes these three layers.
- Explicit device management: tensors live on CPU or GPU and moving between them is the
  programmer's job. Standard knowledge: forgetting to move a tensor or a model to the
  same device is the single most common runtime error.
- Version and backend pinning through the install matrix: CUDA, ROCm, and Intel builds
  are separate distributions; the README treats "which backend" as an installation-time
  decision. (repo-derived)
- Shared-memory awareness in containers: the README explicitly instructs raising
  shared memory for multiprocessing data loaders. (repo-derived)
- Standard knowledge: PyTorch is the substrate the other repos in this file sit on -
  transformers models are PyTorch modules, nanoGPT and llm.c's Python reference are
  PyTorch code - so its conventions (state_dict, DataLoader, device handling) leak
  into every workflow above it.

### 5.3 Patterns worth copying (standard public knowledge)

Good pattern: make device and precision explicit, keep training loops readable.

```python
device = "cuda" if torch.cuda.is_available() else "cpu"
model = TinyModel().to(device)
opt = torch.optim.AdamW(model.parameters(), lr=3e-4)
for batch in loader:
    opt.zero_grad(set_to_none=True)
    loss = model(batch.to(device)).loss
    loss.backward()
    opt.step()
```

Why it is good: the device decision is one line, the optimizer step is visible, and a
reader can audit every stage of the loop - the same transparency the README claims as a
design goal.

Bad pattern: hiding compute inside opaque wrappers with no explicit device or
precision.

```python
out = some_framework.run(model, data)   # device? precision? gradients? all implicit
```

Why it is bad: when memory errors or silent CPU slowdowns appear, nothing in the code
says where the tensors live or what precision is used; the debugging cost outweighs the
convenience.

### 5.4 Laws and principles it embodies

- Readability is a feature: eager execution exists so a stack trace points at your
  code. Collestro AI mapping: an AI workflow should be debuggable line by line; avoid
  frameworks that hide the execution path.
- Flexibility first, then speed: the README leads with flexibility and speed together,
  and the extension story is deliberate. Collestro AI mapping: prefer tools that let
  you swap components (attention backends, kernels, precision) without rewrites.
- Python is the interface; performance lives underneath. Collestro AI mapping: glue
  code belongs in Python, heavy kernels belong in libraries - including the inference
  engines covered in sections 3, 6, and 7.
- Resource declarations are explicit: device, dtype, shared memory, backend flags.
  Collestro AI mapping: every AI task should declare its compute budget the same way.
- Autograd as a universal primitive: the same tape underlies training, fine-tuning, and
  gradient-based inspection. Collestro AI mapping: one mental model reduces tooling
  sprawl across a project.

### 5.5 How to apply it in a Collestro AI task

Reach for PyTorch directly when:

- you are training or fine-tuning anything (the educational repos in sections 8-10 use
  it as substrate);
- you need a small custom model (classifier, embedding head, reranker) inside a larger
  pipeline;
- you are validating numerical behavior of a quantized or optimized model against a
  reference implementation.

Do not reach for it when:

- the goal is serving an existing model under load; use an inference engine (sections
  3, 6, 7) that already implements batching, paging, and quantized kernels;
- the goal is a quick chat endpoint; a runtime wrapper (section 4) removes the need to
  touch tensors at all;
- you would write a custom training loop for a task that a higher-level API
  (Trainer-style, as documented in section 2) already covers well.

### 5.6 Verification and common mistakes

- Verify device placement end to end: model, inputs, and any cached state on the same
  device; a mixed placement usually surfaces as a dtype/device runtime error.
- Verify shared memory in containers when using multiprocessing DataLoaders; the
  README's warning about `--ipc=host` exists because the default fails loudly mid-run.
- Mistake: assuming the installed wheel matches your CUDA driver. The install matrix is
  the contract; a mismatch appears as "GPU not available" rather than an error.
- Mistake: leaving gradients enabled for inference-only paths; wrap inference in
  no-grad contexts to cut memory and time.
- Mistake: benchmarking with `torch.backends` defaults on one machine and assuming the
  numbers transfer; precision settings and kernel selection differ across hardware.

## 6. vllm-project/vllm

Repo: https://github.com/vllm-project/vllm - FETCHED, main branch, 2026-12-07.

### 6.1 What it is (repo-derived)

- The README's tagline: "Easy, fast, and cheap LLM serving for everyone", and its
  definition: "vLLM is a fast and easy-to-use library for LLM inference and serving."
- Origin: developed in the Sky Computing Lab at UC Berkeley, since grown into a large
  community project with over 2000 contributors named in the README.
- Performance features listed: state-of-the-art serving throughput; efficient
  management of attention key/value memory with PagedAttention; continuous batching of
  incoming requests, chunked prefill, prefix caching; piecewise and full CUDA/HIP
  graphs; optimized attention kernels (FlashAttention, FlashInfer, TRTLLM-GEN,
  FlashMLA, Triton); speculative decoding including n-gram, suffix, EAGLE, and DFlash;
  automatic kernel generation and graph-level transformations using torch.compile; and
  disaggregated prefill, decode, and encode.
- Quantization formats listed: FP8, MXFP8/MXFP4, NVFP4, INT8, INT4, GPTQ/AWQ, GGUF,
  compressed-tensors, ModelOpt, and TorchAO.
- Flexibility features listed: seamless integration with Hugging Face models; parallel
  sampling and beam search; tensor, pipeline, data, expert, and context parallelism;
  streaming outputs; structured outputs using xgrammar or guidance; tool calling and
  reasoning parsers; an OpenAI-compatible API server plus Anthropic Messages API and
  gRPC support; efficient multi-LoRA support for dense and MoE layers.
- Hardware list: NVIDIA, AMD, and Intel GPUs; x86, ARM, and PowerPC CPUs; hardware
  plugins including Google TPUs, Intel Gaudi, Huawei Ascend, and Apple Silicon.
- Model coverage: the README says vLLM supports 200+ model architectures on Hugging
  Face, grouping them into decoder-only LLMs, mixture-of-experts LLMs, hybrid attention
  and state-space models, multi-modal models, embedding and retrieval models, and
  reward and classification models.
- Install shown: `uv pip install vllm` followed by `vllm download-kernels` to
  pre-download compiled kernels for faster startup.
- The README links a citation to the PagedAttention paper, "Efficient Memory
  Management for Large Language Model Serving with PagedAttention" (SOSP 2023), as the
  research basis of the project.
- Contribution and security channels: GitHub issues, a user forum, a developer Slack,
  and GitHub security advisories for disclosures.

### 6.2 What it enforces

- The OpenAI-compatible API server is the primary serving contract; Anthropic Messages
  and gRPC are additive. Standard knowledge: point existing SDK clients at a vLLM
  endpoint and most code works unchanged, which is why vLLM is a common drop-in for
  hosted-API backends.
- Memory is managed like an OS: PagedAttention treats KV cache as pageable blocks, so
  the README's throughput claims rest on eliminating fragmentation. (repo-derived)
- Structured outputs are a first-class server feature (xgrammar or guidance), not a
  client-side afterthought. (repo-derived)
- Quantization is a load-time choice across many formats, so hardware and quality
  budgets are declared at deployment, not baked into the model. (repo-derived)
- Kernel pre-fetching is part of install: `vllm download-kernels` exists because
  startup latency matters operationally. (repo-derived)
- Multi-LoRA means one base model serves many adapters, which is the deployment answer
  to "we have twenty fine-tunes". (repo-derived)

### 6.3 Patterns worth copying (standard public knowledge)

Good pattern: deploy one engine, expose it through the compatible API, enforce output
shape server-side.

```bash
uv pip install vllm
vllm serve meta-llama/Llama-3.1-8B-Instruct \
  --max-model-len 8192 \
  --enable-prefix-caching
```

Why it is good: context length is capped (bounding memory), prefix caching reuses
shared prompt prefixes (bounding cost), and every client speaks one API.

Bad pattern: spinning one server per consumer with unconstrained limits.

```bash
vllm serve big-model --max-model-len 131072   # full context, default port, per team
```

Why it is bad: max context is a memory commitment for every concurrent sequence;
unbounded per-team servers multiply GPU cost and nobody can reason about capacity.

### 6.4 Laws and principles it embodies

- Serving throughput is a memory problem first: PagedAttention, prefix caching, and
  chunked prefill all attack memory waste. Collestro AI mapping: before adding
  hardware, audit KV-cache waste in the current deployment.
- Cost safety through scheduling: continuous batching keeps GPUs busy; prefix caching
  stops paying for repeated prompts. Collestro AI mapping: shared system prompts and
  retrieved context should be structured to benefit from caching.
- Structured outputs beat output parsing: constrain generation with grammars at the
  server. Collestro AI mapping: for machine-consumed answers, request a schema at the
  API boundary rather than parsing prose.
- One engine, many models and adapters: multi-LoRA and 200+ architectures centralize
  serving. Collestro AI mapping: consolidate endpoints; per-task models can be adapters
  instead of servers.
- Compatibility as an adoption strategy: OpenAI-compatible endpoints make local and
  hosted interchangeable. Collestro AI mapping: the same client code serves a local
  prototype and a scaled deployment.

### 6.5 How to apply it in a Collestro AI task

Reach for vLLM when:

- you must serve an open model to many concurrent consumers with predictable latency;
- you want hosted-API-style contracts (OpenAI-compatible, structured outputs, tool
  calling) against self-hosted weights;
- you need quantization, multi-LoRA, or speculative decoding to hit a hardware budget.

Do not reach for it when:

- the deployment is a single-user laptop demo; llama.cpp or Ollama (sections 3-4) are
  lighter;
- the target hardware is exotic (mobile, browser); MLC LLM (section 7) targets those
  platforms natively;
- you need training, not serving; vLLM's README scopes it to inference and serving.

### 6.6 Verification and common mistakes

- Verify that the chosen quantization format is supported on your exact hardware
  generation; the README lists formats, and per-hardware support details live in the
  docs.
- Verify `--max-model-len` against real traffic; the default is generous and memory
  failures appear only under concurrency.
- Mistake: benchmarking with tiny prompts and concluding capacity; prefix caching and
  batching behavior change sharply with realistic prompt lengths.
- Mistake: enabling speculative decoding without measuring; it helps some workloads
  and hurts others, so treat it as an experiment with a rollback.
- Mistake: assuming OpenAI-compatibility covers every parameter; verify streaming,
  tool-call, and structured-output behavior per endpoint before switching clients over.

## 7. mlc-ai/mlc-llm

Repo: https://github.com/mlc-ai/mlc-llm - FETCHED, main branch, 2026-12-07.
Apache 2.0 license per the README badge.

### 7.1 What it is (repo-derived)

- The README's title line: "Universal LLM Deployment Engine with ML Compilation".
- Its definition: "MLC LLM is a machine learning compiler and high-performance
  deployment engine for large language models."
- Its stated mission: "to enable everyone to develop, optimize, and deploy AI models
  natively on everyone's platforms".
- A platform matrix documents supported backends: on Linux and Windows, AMD GPUs via
  Vulkan and ROCm, NVIDIA GPUs via Vulkan and CUDA, Intel GPUs via Vulkan; on macOS,
  Metal for Apple GPUs and AMD dGPUs; in the web browser, WebGPU and WASM; on
  iOS/iPadOS, Metal on Apple A-series GPUs; on Android, OpenCL on Adreno and Mali GPUs.
- The core runtime is MLCEngine, described as a unified high-performance LLM inference
  engine across those platforms.
- MLCEngine provides an OpenAI-compatible API "available through REST server, python,
  javascript, iOS, Android, all backed by the same engine and compiler".
- Documentation lives at llm.mlc.ai/docs with installation, quick start, and
  introduction pages linked from the README.
- The README cites the underlying techniques: TensorIR (tensorized program
  optimization), MetaSchedule (tensor program optimization with probabilistic
  programs), and TVM (automated end-to-end optimizing compiler for deep learning).

### 7.2 What it enforces

- Compilation as the deployment step: models are compiled per platform before serving;
  deployment is a build artifact, not a config change. (repo-derived)
- One API everywhere: the OpenAI-compatible surface is identical from a REST server, a
  Python process, JavaScript in a browser, or a mobile app. (repo-derived)
- Hardware reach via abstract backends: Vulkan, Metal, WebGPU, OpenCL, CUDA, and ROCm
  are named as first-class targets, which pushes backend capability questions to
  compile time. (repo-derived)
- The related WebLLM project (linked from the README) is the browser-focused sibling;
  browser deployment is expected to reuse the same engine family. (repo-derived)
- Standard knowledge: because kernels are generated by a compiler, per-platform
  performance tuning (quantization schemes, kernel schedules) happens in the compile
  pipeline, so "which model on which device" is a build decision you commit and pin.

### 7.3 Patterns worth copying (standard public knowledge)

Good pattern: compile once per target platform and pin the compiled artifact.

```bash
mlc_llm compile MODEL --device metal --quantization q4f16_1
mlc_llm serve MODEL --device metal --mode local
```

Why it is good: the build step is explicit and repeatable; the same compile command
with a different `--device` flag is the entire porting story.

Bad pattern: assuming a model compiled for one backend runs well on another.

```bash
mlc_llm serve MODEL --device webgpu   # artifact built for CUDA, not WebGPU
```

Why it is bad: cross-backend reuse of an uncompiled model either fails or silently
falls back to slow paths; the compiled artifact and the target must match.

### 7.4 Laws and principles it embodies

- Compile-time commitment beats runtime improvisation: choosing the platform and
  quantization at build time makes deployments reproducible. Collestro AI mapping:
  declare the target environment for each AI task and build for it deliberately.
- Native-first deployment: the mission line says "natively on everyone's platforms" -
  the engine goes to the device rather than the device going to a server. Collestro AI
  mapping: for on-device or offline AI requirements, the local inference path is a
  first-class option, not a fallback.
- One contract across surfaces: REST, Python, JavaScript, iOS, Android share the same
  engine. Collestro AI mapping: design task APIs once and let the transport vary.
- Hardware heterogeneity is normal: the matrix treats Vulkan, Metal, WebGPU, and OpenCL
  as equals. Collestro AI mapping: never assume a single GPU vendor in task planning.
- Research-to-runtime traceability: the README cites the compiler papers behind the
  engine. Collestro AI mapping: prefer tools whose performance claims trace to
  documented techniques.

### 7.5 How to apply it in a Collestro AI task

Reach for MLC LLM when:

- the target device is not a data-center GPU: phones, tablets, browsers, or mixed
  vendor environments;
- you need the same OpenAI-compatible API surface on multiple platforms;
- you want on-device inference with no server dependency (an explicit privacy or
  offline requirement).

Do not reach for it when:

- your deployment is standard CUDA servers at scale; vLLM (section 6) has a larger
  serving-feature set;
- you need rapid experimentation with unquantized checkpoints; the compile step adds
  friction to quick iteration;
- your team cannot own a build pipeline; a prebuilt-binary runtime (sections 3-4) is
  easier to operate.

### 7.6 Verification and common mistakes

- Verify the compiled artifact matches the device you serve on; record the compile
  flags (device, quantization) next to the artifact.
- Verify WebGPU support in the actual browser matrix you care about; the README lists
  WebGPU and WASM, and browser support still varies by browser and driver.
- Mistake: comparing performance across backends compiled with different quantization
  and concluding the backend is slow; isolate one variable per benchmark.
- Mistake: treating mobile targets as desktop-equivalent; memory ceilings on phones
  change feasible model sizes and context lengths.
- Mistake: skipping the quick-start intro docs; the compile-then-serve flow differs
  enough from pip-and-run tools that intuition from section 6 misleads here.

## 8. karpathy/nanoGPT

Repo: https://github.com/karpathy/nanoGPT - FETCHED, master branch, 2026-12-07.

### 8.1 What it is (repo-derived)

- The README opens with a dated banner: as of November 2025, nanoGPT has a newer
  sibling called nanochat, and nanoGPT itself is described as "now very old and
  deprecated" but left up for posterity. Any recommendation to use nanoGPT for new
  work must carry that caveat.
- Its self-description: "The simplest, fastest repository for training/finetuning
  medium-sized GPTs. It is a rewrite of minGPT that prioritizes teeth over education."
- Scope claim: `train.py` reproduces GPT-2 (124M) on OpenWebText, running on a single
  8xA100 40GB node in about 4 days of training.
- Code shape claim: `train.py` is a roughly 300-line training loop and `model.py` is a
  roughly 300-line GPT model definition, which can optionally load the GPT-2 weights
  from OpenAI. "That's it."
- Dependencies listed: torch, numpy, transformers (to load GPT-2 checkpoints),
  datasets (for OpenWebText preprocessing), tiktoken (OpenAI's fast BPE), wandb
  (optional logging), and tqdm.
- Quick start: a character-level GPT on Shakespeare. `prepare.py` turns the text into
  `train.bin`/`val.bin`; a provided config trains a 6-layer, 6-head model with 256
  characters of context in about 3 minutes on one A100, reaching a validation loss of
  1.4697 (repo-derived number from the README); `sample.py` then generates text.
- A dial-down recipe is provided for laptops: `--device=cpu`, `--compile=False`, fewer
  layers and heads, smaller context and batch, roughly 3 minutes for a worse-but-working
  model; on Apple Silicon, `--device=mps` uses the on-chip GPU for a 2-3X speedup.
- Reproduction path: tokenize OpenWebText to uint16 token ids, then
  `torchrun --standalone --nproc_per_node=8 train.py config/train_gpt2.py` for about 4
  days with DDP; the README documents multi-node torchrun flags and the advice to
  benchmark the interconnect (for example with iperf3), noting non-Infiniband clusters
  should disable it with `NCCL_IB_DISABLE=1`.
- Baseline table: OpenAI GPT-2 checkpoints evaluated on OpenWebText, from 124M to
  1.5B parameters, with the README noting a dataset domain gap and that fine-tuning
  the 124M checkpoint brings validation loss to about 2.85 (repo-derived numbers).
- Fine-tuning: initialize from a pretrained checkpoint with `init_from`, train with a
  smaller learning rate; a config file for Shakespeare fine-tuning is provided.
- Sampling: `sample.py --init_from=gpt2-xl --start="..." --num_samples=5
  --max_new_tokens=100`, or point `--out_dir` at a model you trained yourself.
- Efficiency notes: `bench.py` isolates the training-loop core; the README credits one
  line of `torch.compile()` with cutting iteration time from roughly 250 ms to 135 ms
  (repo-derived numbers, dated in the README itself).
- Troubleshooting: `torch.compile` may be unavailable on some platforms (the README
  names Windows); the fix is `--compile=False`, accepting slower runs.
- Context: the README points to the Zero To Hero video series for background on GPT
  and language modeling.

### 8.2 What it enforces

- Readability over framework: two files, no library, no abstraction layers; the repo
  asks you to hack the code rather than configure it. (repo-derived)
- Data preparation is a separate, explicit step: raw text becomes token ids in binary
  files before training starts. (repo-derived)
- Hyperparameters live in config files with CLI overrides, so experiments are
  reproducible command lines. (repo-derived)
- Evaluation is honest: baseline losses for pretrained checkpoints are published next
  to reproduction targets, including the domain-gap caveat. (repo-derived)
- The deprecation banner enforces a meta-convention: educational repos must say when
  they are superseded, and the README says so in its first lines. (repo-derived)
- Standard knowledge: this repo popularized the "minimal reference implementation"
  pattern - read the whole model in one sitting, then modify it - which dozens of later
  projects copied.

### 8.3 Patterns worth copying (standard public knowledge)

Good pattern: shrink the problem until it trains in minutes, then scale up.

```bash
python data/shakespeare_char/prepare.py
python train.py config/train_shakespeare_char.py --device=cpu --compile=False
python sample.py --out_dir=out-shakespeare-char --device=cpu
```

Why it is good: the loop is prepare, train, sample; every knob is a visible flag; a
full end-to-end check fits in a coffee break, which makes regressions findable.

Bad pattern: starting from the biggest configuration and a mystery dataset.

```bash
python train.py   # defaults nobody reviewed, on data nobody prepared
```

Why it is bad: failures become ambiguous (data? learning rate? capacity?), runs cost
hours instead of minutes, and nobody can say what changed between two attempts.

### 8.4 Laws and principles it embodies

- The smallest complete experiment is the most informative one. Collestro AI mapping:
  before any large AI task, build the toy version end to end; if the loop works at
  small scale, scale-up is an engineering task, not a research task.
- Bounded tasks: a training run has explicit iteration counts, context sizes, and
  budgets; nothing runs forever. Collestro AI mapping: AI jobs should have the same
  explicit budgets and produce checkpoints you can stop at.
- Grounded baselines: you do not claim progress without comparing to a published
  baseline. Collestro AI mapping: any "improved" prompt, model, or retrieval pipeline
  needs a measured before-and-after.
- Deprecation honesty: the banner redirects new users to the successor. Collestro AI
  mapping: references inside a skill must record their date and their successor.
- Cost safety by sizing: the README's laptop recipe is a reminder that model size,
  context length, and iteration count are the levers; adjust them to the hardware you
  have rather than the hardware you want.

### 8.5 How to apply it in a Collestro AI task

Reach for nanoGPT when:

- you need to teach or verify the training loop mechanics with real code, not slides;
- you want a clean substrate for a small experiment (new attention variant, data
  pipeline, tokenizer test) where framework magic would hide the diff;
- you need a reference against which to sanity-check a bigger framework's behavior.

Do not reach for it when:

- you need a current, maintained training stack: the README itself says the repo is
  deprecated and points to nanochat; follow that pointer for new work;
- you need production serving, quantization, or multimodal features; none of that is
  its purpose;
- your task is inference-only on published checkpoints; use the serving tools from
  sections 3, 6, and 7.

### 8.6 Verification and common mistakes

- Verify you read the deprecation banner first; copying nanoGPT config into a new
  project in 2026 means inheriting a stack its author has already moved past.
- Verify tokenizer consistency: the character-level path and the BPE path produce
  different `train.bin` formats, and mixing them corrupts training silently.
- Mistake: comparing your loss to the pretrained baselines without honoring the
  domain-gap note the README makes about OpenWebText versus WebText.
- Mistake: leaving `--compile` enabled on platforms where it is unsupported and
  assuming the failure is a data problem.
- Mistake: treating the 3-minute Shakespeare run as a quality target; it is a plumbing
  test, and the README's sample outputs are intentionally silly.

## 9. karpathy/micrograd

Repo: https://github.com/karpathy/micrograd - FETCHED, master branch, 2026-12-07.
MIT license per the README.

### 9.1 What it is (repo-derived)

- The README describes micrograd as "a tiny Autograd engine (with a bite!)" that
  implements backpropagation (reverse-mode autodiff) over a dynamically built DAG, plus
  a small neural-network library on top with a PyTorch-like API.
- Size claims: the engine is about 100 lines of code, the neural-net library about 50.
- The DAG operates over scalar values only: each neuron is chopped into its individual
  adds and multiplies, which is still enough to build deep neural nets doing binary
  classification, as the demo notebook shows.
- Install: `pip install micrograd`.
- Example API: build an expression out of `Value(-4.0)` objects with `+`, `*`, `**`,
  `relu`, division, and printing `.data` and `.grad` after calling `.backward()`.
- Training demo: `demo.ipynb` trains a 2-layer MLP binary classifier with a max-margin
  (SVM-style) loss and SGD, showing the learned decision boundary on the moons dataset.
- A pointer to "microgpt", a more advanced example that trains and samples a GPT-2-like
  transformer in pure dependency-free Python, building on a more efficient autograd
  engine variant; the README links an explainer post for it.
- Visualization: `trace_graph.ipynb` produces graphviz drawings of the expression DAG
  showing data and gradient per node.
- Testing: unit tests require PyTorch, which the README says the tests use as a
  reference for verifying gradient correctness; run with `python -m pytest`.

### 9.2 What it enforces

- One data type, one operation surface: everything is a `Value` node; autograd is the
  contract, and every downstream feature (nets, losses, optimizers) is built from it.
  (repo-derived)
- Correctness by cross-checking: the test suite validates gradients against PyTorch as
  the oracle, which is the discipline of differential testing. (repo-derived)
- Explicitness of computation: the graph exists because you built it node by node;
  there is no hidden tape. (repo-derived)
- Pedagogy as a constraint: features are excluded when they would obscure the
  algorithm; the README's "potentially useful for educational purposes" line sets the
  scope. (repo-derived)
- Standard knowledge: this repo is the canonical "build autograd from scratch" exercise;
  the scalar-only restriction is what makes the backward pass visible enough to teach.

### 9.3 Patterns worth copying (standard public knowledge)

Good pattern: verify an engine against an independent oracle.

```python
g.backward()                     # micrograd's answer
assert abs(a.grad - torch_answer) < 1e-9   # PyTorch as the reference
```

Why it is good: numerical code earns trust by differential testing; the README's own
test suite does exactly this against PyTorch.

Bad pattern: trusting a hand-rolled gradient without a reference check.

```python
g.backward()
use(a.grad)   # no oracle, no test, silent wrongness downstream
```

Why it is bad: a wrong derivative does not crash; it quietly trains the wrong thing,
and every result downstream inherits the error.

### 9.4 Laws and principles it embodies

- Understand the primitive before the framework: autograd is the core of every library
  in sections 2, 5, and 8. Collestro AI mapping: when an AI tool misbehaves, the
  debugging instinct should reach the primitive, not just the wrapper.
- Small verifiable units beat large unverifiable ones: 100 lines you can prove right
  against an oracle beat 10,000 lines you hope are right. Collestro AI mapping: split
  AI pipelines into stages small enough to test against references.
- The graph you build is the graph you trust: no hidden state. Collestro AI mapping:
  prefer pipelines where the dependency DAG is visible in code or config.
- Educational artifacts have maintenance contracts too: tests, notebooks, and links in
  the README are part of the deliverable. Collestro AI mapping: a skill's examples must
  be runnable, not just readable.

### 9.5 How to apply it in a Collestro AI task

Reach for micrograd when:

- you need to teach or verify what backpropagation actually is, with minimal code;
- you are writing documentation or training material that must show the mechanism;
- you want a reference implementation for differential-testing a custom autograd path.

Do not reach for it when:

- performance matters at all; scalar autograd is deliberately slow;
- you need GPU support, convolutions, or real training workloads; use PyTorch
  (section 5);
- you are building product features; it is an educational engine by its own
  description.

### 9.6 Verification and common mistakes

- Verify gradients against PyTorch (as the README's tests do) whenever you modify the
  engine; one wrong local gradient is enough to invalidate training.
- Verify the DAG actually reflects your intended expression; reusing a `Value` node in
  two places is legal but changes the gradient contributions.
- Mistake: calling `backward()` multiple times expecting accumulation semantics without
  understanding that gradients accumulate by design; zero them explicitly between steps.
- Mistake: reading the repo as a model library; it has no tokenizers, no attention, no
  checkpoints - the GPT example is an external gist the README links.
- Mistake: porting the scalar engine to production; the right port is the idea
  (explicit graphs, differential tests), not the code.

## 10. karpathy/llm.c

Repo: https://github.com/karpathy/llm.c - FETCHED, master branch, 2026-12-07.
MIT license per the README.

### 10.1 What it is (repo-derived)

- The README's opening: "LLMs in simple, pure C/CUDA with no need for 245MB of PyTorch
  or 107MB of cPython." The focus is pretraining, specifically reproducing the GPT-2
  and GPT-3 miniseries, with a parallel PyTorch reference implementation in
  `train_gpt2.py` described as a slightly tweaked nanoGPT.
- Performance claim in the README: llm.c is currently a bit faster than PyTorch
  Nightly, by about 7 percent.
- Code structure: a bleeding-edge CUDA path in `train_gpt2.cu` and a simple reference
  CPU fp32 implementation in roughly 1,000 lines of clean code in one file,
  `train_gpt2.c`.
- Scope policy: the repo only maintains C and CUDA code; ports to other languages are
  welcome but belong in separate repos, which the README links in a "notable forks"
  section (ports in C#, CUDA C++, C++, WebGPU, Go, Java, Metal, Mojo, OpenCL, Rust,
  Swift, Zig, Nim, and AMD support).
- Quick start: reproduce GPT-2 (124M) following a linked discussion; a starter-pack
  script downloads fp32 and bfloat16 GPT-2 weights, a debug state for unit testing, the
  GPT-2 tokenizer, and tokenized tinyshakespeare.
- CPU path: `make train_gpt2` then run with `OMP_NUM_THREADS=8`; the README shows the
  full console output including model dimensions (50257 vocab, 12 layers, 12 heads, 768
  channels, 124,439,808 parameters) and per-step losses, and warns that CPU training of
  LLMs does not go far.
- Data format: `dev/data/(dataset).py` scripts download, tokenize, and save tokens as
  .bin files with a 1024-byte header followed by uint16 token ids.
- Testing: `test_gpt2` loads a debug state written by the Python reference, runs a
  forward pass comparing logits and loss, then 10 Adam iterations comparing losses; the
  GPU variant tests fp32 and cuDNN mixed-precision paths and should print
  "overall okay: 1".
- Tutorial: a layernorm walkthrough in `doc/layernorm/layernorm.md` as the entry point
  to reading the layer implementations.
- Flash attention: cuDNN-based, available since May 2024, disabled by default because
  it bloats compile time from seconds to about a minute; enabled with
  `make train_gpt2cu USE_CUDNN=1`.
- Multi-GPU and multi-node: MPI plus NCCL, with three documented initialization options
  (MPI, shared filesystem, TCP sockets) and slurm notes about PMIx support.
- Sweeps: a shell example runs four learning rates on four GPUs in screen sessions and
  parses the logs with a provided notebook.
- Repo philosophy (a dedicated section): llm.c should be a place for education - the
  `dev/cuda` folder is a library of hand-written, well-documented kernels from simple
  to fast - and also practically useful, able to reproduce the GPT-2 1.6B run using the
  fastest libraries (cuBLAS, cuBLASLt, CUTLASS, cuDNN) as an expert upper bound. The
  README states a complexity constraint: a PR that improves performance by 2 percent
  but costs 500 lines of complex C code and an exotic dependency may be rejected.

### 10.2 What it enforces

- Language discipline: mainline code stays C and CUDA; forks absorb ports. (repo-derived)
- Reference-implementation discipline: every C result must agree with the PyTorch
  reference via the debug-state unit tests. (repo-derived)
- Complexity budget: root-folder code must stay simple and readable; performance
  experiments live in `dev/`. The 2-percent/500-lines example is the stated rule of
  thumb. (repo-derived)
- Explicit data contracts: .bin files with a documented header, uint16 token ids;
  Python prepares data, C consumes it. (repo-derived)
- Optional dependencies are opt-in flags: cuDNN flash attention is off by default and
  enabled at compile time. (repo-derived)
- Standard knowledge: this repo is the strongest public example of "rewriting the
  framework to understand the framework" at training scale, and its debug-state
  pattern (dump activations from a reference, assert equality) generalizes to any
  porting or optimization work.

### 10.3 Patterns worth copying (standard public knowledge)

Good pattern: port with a numeric oracle at every step.

```bash
python train_gpt2.py                       # writes gpt2_124M_debug_state.bin
make test_gpt2 && ./test_gpt2              # C must match PyTorch logits and losses
```

Why it is good: the porting claim ("same behavior") becomes a test that fails loudly
at the first diverging tensor.

Bad pattern: optimizing first, verifying later.

```bash
make train_gpt2cu USE_CUDNN=1 MY_FAST_KERNEL=1   # new path, no reference diff
```

Why it is bad: a 2-percent speedup that also changes numerics by 1e-3 per layer
compounds into a silently different model; benchmarks without an equivalence test are
meaningless for training code.

### 10.4 Laws and principles it embodies

- Every optimization carries a complexity price; pay it consciously. Collestro AI
  mapping: reject "clever" additions to an AI pipeline when the benefit is marginal
  and the maintenance cost is real.
- Oracles over opinions: correctness is agreement with a reference, measured in
  numbers. Collestro AI mapping: pipeline changes (new model, new quantization, new
  retrieval) need before/after evaluation against a fixed test set.
- Dependencies are opt-in and reversible: defaults stay simple, exotic paths are
  compile-time flags. Collestro AI mapping: keep the default path of any skill
  dependency-light; heavy features are explicit switches.
- Education and production can share a codebase when the contract is explicit: simple
  root, complex dev folder. Collestro AI mapping: separate the reference
  implementation of a skill's logic from its tuned deployment path.
- Portability is a fork boundary, not a roadmap item: the mainline stays small.
  Collestro AI mapping: do not widen a task's scope to cover every environment;
  delegate to siblings.

### 10.5 How to apply it in a Collestro AI task

Reach for llm.c when:

- you need to understand or teach how a GPT training step maps to raw compute;
- you are validating an optimized path and need a small, readable reference;
- you need a training loop with minimal runtime dependencies (edge training,
  constrained environments).

Do not reach for it when:

- you need pretraining of modern architectures beyond the GPT-2/3 miniseries; the
  README scopes current focus precisely there;
- you need serving or quantized inference; it is a training codebase;
- your team's language is Python end to end and there is no porting requirement; the
  C discipline is a feature only when you need it.

### 10.6 Verification and common mistakes

- Verify against the debug state after every build or flag change; "it compiles" is
  not "it computes".
- Verify multi-node initialization choice (MPI, filesystem, TCP) against your slurm's
  PMIx support, as the README instructs, before a long run.
- Mistake: enabling cuDNN flash attention and benchmarking without re-running the
  equivalence tests; fast and wrong is worse than slow and right.
- Mistake: treating CPU-mode numbers as training projections; the README is explicit
  that CPU training does not get far.
- Mistake: copying mainline files into forks with local complexity; the repo's own
  structure encodes where complexity is allowed to live.

## 11. qdrant/qdrant

Repo: https://github.com/qdrant/qdrant - FETCHED-DEFAULT-BRANCH: the repository's
default branch is `master`; its `main` branch currently serves a README containing
unrelated template content. The README itself says development happens on `dev`.
Apache 2.0 license per the README.

### 11.1 What it is (repo-derived)

- The README's banner: "Vector Search Engine for the next generation of AI
  applications".
- Its definition: Qdrant (read: quadrant) is a vector similarity search engine and
  vector database; it provides a production-ready service with a convenient API to
  store, search, and manage points - vectors with an additional payload.
- It is "tailored for extended filtering support", aimed at neural-network or
  semantic-based matching, faceted search, and other applications.
- Implementation note: Qdrant is written in Rust, which the README ties to being fast
  and reliable under high load; hosted Qdrant Cloud with a free tier is linked.
- Getting started paths: a ready-to-use set of agent skills (a separate qdrant/skills
  repository) that bring vector-search decisions like quantization, sharding, tenant
  isolation, hybrid search, and model migration into AI coding assistants; and a
  client-server mode started with `docker run -p 6333:6333 qdrant/qdrant`.
- The README warns that the Docker quick start is an insecure deployment without
  authentication, open to all network interfaces, and points to security
  documentation before production.
- Clients: official Go, Rust, JavaScript/TypeScript, Python, .NET/C#, and Java
  clients, plus community Kotlin and PHP clients.
- Qdrant Edge: a lightweight in-process version for edge devices and
  resource-constrained environments; data is stored and queried locally and can be
  synchronized with a server; the README shows an `EdgeShard` Python snippet with
  vector config, upsert points, and payload.
- API surface: REST with an OpenAPI 3.0 specification (client generation for any
  language) and a gRPC interface described as the faster, production-tier option.
- Feature list: dense, sparse, and multi-vector search (including late-interaction
  models like ColBERT); filtering on payload with keyword, full-text, numeric-range,
  and geo conditions combined through `should`, `must`, and `must_not` clauses;
  hybrid search with fusion strategies (RRF, DBSF); vector quantization and on-disk
  storage (README claims RAM cuts up to 97 percent with a tunable speed/precision
  trade); distributed deployment with sharding and replication and zero-downtime
  resizing.
- Highlighted features: faceting by payload values; recommendation from positive and
  negative examples; discovery constrained to a region of the vector space; relevance
  tuning (MMR, relevance feedback); multitenancy through scalable partitioning;
  observability with metrics, telemetry, and audit logging; query planning and payload
  indexes; SIMD acceleration; GPU indexing for NVIDIA and AMD; async I/O with
  io_uring; write-ahead logging.
- A Web UI ships for exploring collections, managing data, and exercising the REST
  API.

### 11.2 What it enforces

- Points plus payload as the unit of storage: vectors never ship alone; metadata is
  part of the record and the primary filtering surface. (repo-derived)
- Filtering is a query-language contract (`should`/`must`/`must_not`), not an
  application-side afterthought. (repo-derived)
- Security is opt-in and documented: the default container is unauthenticated, and the
  README forces the security guide into the quick-start path. (repo-derived)
- Branch discipline: development happens on `dev`; PRs against `master` are asked to
  retarget. (repo-derived)
- Index and memory decisions are configuration: payload indexes, quantization, and
  on-disk storage are declared per collection. (repo-derived)
- Standard knowledge: the agent-skills listing in the README is notable - the project
  treats "how to choose quantization, sharding, and tenant isolation" as assistant
  consumable knowledge, which is the same pattern this Collestro source file follows.

### 11.3 Patterns worth copying (standard public knowledge)

Good pattern: store permission metadata as payload and filter at query time.

```python
client.upsert(collection, points=[PointStruct(
    id=doc_id, vector=emb,
    payload={"tenant": "acme", "acl": ["team-a"], "source": "handbook"},
)])
hits = client.search(collection, query_vector=q, query_filter=Filter(must=[
    FieldCondition(key="tenant", match=MatchValue(value="acme")),
    FieldCondition(key="acl", match=MatchAny(any=["team-a"])),
]), limit=5)
```

Why it is good: the permission check lives in the same query as the similarity
search, so a retrieval result cannot bypass it.

Bad pattern: searching first, filtering results in application code.

```python
hits = client.search(collection, query_vector=q, limit=50)   # no filter
allowed = [h for h in hits if h.payload["tenant"] == user_tenant]   # too late
```

Why it is bad: the top-k window already excluded documents the user may be entitled
to (recall loss), and other users' documents entered the process memory at all
(privacy loss).

### 11.4 Laws and principles it embodies

- Retrieval and authorization belong in one query. Collestro AI mapping for
  permission-filtered retrieval: the vector store is the enforcement point; every RAG
  query carries the caller's permission filter, so grounded answers can only cite
  content the caller may see.
- Payloads make vectors governable: filtering, faceting, and multitenancy all hang off
  metadata. Collestro AI mapping: document metadata (source, tenant, ACL, freshness)
  is a schema decision, not an afterthought.
- Quantization is a dial with a measurable trade: the README's up-to-97-percent RAM
  claim comes with a tunable speed/precision balance. Collestro AI mapping: choose
  quantization per collection against recall targets, not defaults.
- Secure defaults are a documentation problem: the insecure quick start is acceptable
  only when the security guide is mandatory reading. Collestro AI mapping: every local
  endpoint a Collestro task spins up must carry its auth story.
- Edge and server share concepts: the Edge example reuses vectors, payloads, and
  upserts. Collestro AI mapping: design retrieval schemas once so the same task can
  run in-process or client-server.

### 11.5 How to apply it in a Collestro AI task

Reach for Qdrant when:

- retrieval must combine similarity with rich metadata filtering (tenants, ACLs,
  categories, date ranges) in one query;
- you need multitenant deployments with payload indexes and sharding;
- you need an embedded option (Edge) for on-device retrieval that can later
  synchronize to a server.

Do not reach for it when:

- your data already lives in Postgres and volumes are modest; pgvector (section 14)
  avoids operating a second system;
- you want the lightest possible prototype; Chroma (section 12) or Milvus Lite
  (section 13) start faster;
- the workload is primarily relational with a small vector side-feature; a general
  database may serve better.

### 11.6 Verification and common mistakes

- Verify that a production deployment is not the unauthenticated quick-start container;
  bind interfaces, enable auth/TLS, and re-check after upgrades.
- Verify payload indexes exist for the fields you filter on; unindexed filters are the
  usual cause of slow filtered search.
- Mistake: comparing recall before and after quantization without a fixed evaluation
  set; the README's RAM savings are real, but precision is a dial you must measure.
- Mistake: trusting the wrong branch: `main` currently shows unrelated content, and
  development happens on `dev` (repo-derived); confirm branch identity before citing.
- Mistake: designing payloads without a permission model; adding tenant/ACL fields
  after ingestion means re-embedding or re-uploading everything.

## 12. chroma-core/chroma

Repo: https://github.com/chroma-core/chroma - FETCHED, main branch, 2026-12-07.
Apache 2.0 license per the README badge.

### 12.1 What it is (repo-derived)

- The README's banner: "Chroma - the open-source data infrastructure for AI".
- Install one-liners: `pip install chromadb` for the Python client, `npm install
  chromadb` for JavaScript, and `chroma run --path /chroma_db_path` for client-server
  mode against a persisted path.
- Chroma Cloud is described as the hosted service powering "serverless vector, hybrid,
  and full-text search", pitched as fast, cost-effective, scalable, and painless, with
  a database creatable in under 30 seconds and 5 dollars of free credits.
- The API section's headline: "The core API is only 4 functions".
- The quick-start snippet shows the whole surface: create an in-memory client with
  `chromadb.Client()`, create a collection with `client.create_collection(...)`
  (with `get_collection`, `get_or_create_collection`, and `delete_collection` also
  available), add documents with `collection.add(documents=..., metadatas=..., ids=...)`,
  and search with `collection.query(query_texts=..., n_results=2, where=...,
  where_document=...)`.
- The add call's inline comments state the project's default behaviors: "we handle
  tokenization, embedding, and indexing automatically. You can skip that and add your
  own embeddings as well", and for metadata: "filter on these!".
- The query call's inline comments show the two filter axes: a metadata `where` filter
  and a document-content `where_document` filter with an `$contains` operator.
- The README says results can also be fetched by id via `.get`.
- Release cadence: new tagged versions of the pypi and npm packages are released on
  Mondays, with hotfixes at any time during the week.
- Community paths: a Discord `#contributing` channel, a published roadmap, a
  "good first issue" label, and a contributing guide.
- Standard knowledge context: Chroma is widely used as the first vector store in
  prototyping flows and notebooks because the client embeds and persists by default;
  the README's own quick start reflects that positioning.

### 12.2 What it enforces

- Four-function minimalism: create, add, query, get; the API contract is deliberately
  tiny and everything else is configuration. (repo-derived)
- Automatic embedding by default: documents go in as text and the client embeds them;
  supplying your own embeddings is the opt-out, not the default. (repo-derived)
- Metadata and content as the two filter axes: `where` for structured metadata,
  `where_document` for text containment. (repo-derived)
- Deterministic release rhythm: Monday tagged releases for pypi and npm make upgrade
  planning predictable. (repo-derived)
- Embedded-first, server when needed: the same client code targets in-memory, persisted
  local, or client-server mode by changing construction, not call sites. (repo-derived)
- Standard knowledge: because embedding happens client-side by default, changing the
  embedding function changes the vector space, so collection schemas must pin the
  embedding model explicitly in serious use.

### 12.3 Patterns worth copying (standard public knowledge)

Good pattern: pin the embedding function and keep metadata query-ready.

```python
collection = client.get_or_create_collection(
    "docs", metadata={"hnsw:space": "cosine"})
collection.add(
    documents=["handbook v2 text ..."],
    metadatas=[{"tenant": "acme", "acl": "team-a", "version": 2}],
    ids=["doc-1"])
res = collection.query(query_texts=["refund policy"], n_results=5,
                       where={"$and": [{"tenant": "acme"}, {"acl": "team-a"}]})
```

Why it is good: the collection is idempotent (`get_or_create`), the distance metric is
declared, metadata carries the permission fields, and the query filters on them.

Bad pattern: embedding drift inside one collection.

```python
collection.add(documents=t1, ids=a)           # embedded with model v1
collection.add(documents=t2, ids=b)           # embedded with model v2
res = collection.query(query_texts=q)         # one collection, two spaces
```

Why it is bad: vectors from different embedding models are not comparable; results
mix confident nonsense with real matches, and nothing crashes.

### 12.4 Laws and principles it embodies

- Minimal API surface lowers the cost of the first correct step. Collestro AI mapping:
  prototype retrieval with the smallest API that produces a grounded answer, then
  graduate to a store with stronger guarantees if needed.
- Defaults do the tedious parts (tokenization, embedding, indexing); the developer
  opts out explicitly. Collestro AI mapping: make the default path of any skill the
  one that works with zero configuration, but keep the override visible.
- Two filter axes mirror two access dimensions: who may see it (metadata) and what it
  says (content). Collestro AI mapping for permission-filtered retrieval: enforce the
  who axis at query time with `where` clauses on tenant/ACL fields; never rely on the
  content axis for authorization.
- Release cadence is part of the contract: consumers can schedule upgrades.
  Collestro AI mapping: record the versions a Collestro task was validated against.
- Prototype-to-production continuity: the same calls run in-memory, local, or
  server-backed. Collestro AI mapping: keep task code transport-agnostic.

### 12.5 How to apply it in a Collestro AI task

Reach for Chroma when:

- you are prototyping a grounded-answer pipeline and want embedding plus persistence
  with no infrastructure;
- the collection fits in one process or one small server and the query pattern is
  add/query/get;
- you need a teaching example of retrieval where every call is visible.

Do not reach for it when:

- you need hardened multitenant access control, sharding, or replication at scale;
  sections 11 and 13 fit better;
- your data already lives in Postgres; pgvector (section 14) avoids a second store;
- you must guarantee a specific embedding pipeline across services; a store with
  explicit embedding contracts is safer.

### 12.6 Verification and common mistakes

- Verify which embedding function produced each collection's vectors and pin it in
  task config; re-embed everything when it changes.
- Verify persistence mode: an in-memory `Client()` loses data on exit; pass a persist
  path or run the server for anything long-lived.
- Mistake: using content filters (`where_document`) as an authorization mechanism;
  containment matching is a search feature, not an access-control rule.
- Mistake: assuming metadata types; string "2" and integer 2 filter differently, and
  mixed-type metadata breaks range conditions.
- Mistake: upgrading past a Monday release mid-task without re-running the retrieval
  evaluation; the README's cadence makes this easy to schedule.

## 13. milvus-io/milvus

Repo: https://github.com/milvus-io/milvus - FETCHED, master branch, 2026-12-07.
Apache 2.0 license, LF AI & Data Foundation project, with Zilliz as the major
contributor (repo-derived).

### 13.1 What it is (repo-derived)

- The README defines Milvus as "a high-performance vector database built for scale"
  that powers AI applications by efficiently organizing and searching vast amounts of
  unstructured data such as text, images, and multi-modal information.
- Implementation: written in Go and C++, with hardware acceleration for CPU/GPU.
- Architecture: fully distributed and Kubernetes-native; the README claims horizontal
  scaling, handling tens of thousands of search queries on billions of vectors, and
  real-time streaming updates. Standalone mode exists for single-machine deployment,
  and Milvus Lite is a lightweight Python-installable version for quick starts.
- Managed offering: Zilliz Cloud with Serverless, Dedicated, and BYOC options.
- Quick start: `pip install -U pymilvus`, then `MilvusClient("milvus_demo.db")` for a
  local file-backed database, or `MilvusClient(uri=..., token=...)` for a self-hosted
  server or Zilliz Cloud; then `create_collection(collection_name=..., dimension=768)`,
  `insert(...)`, and `search(..., limit=2, output_fields=[...])`.
- Why-Milvus claims: a distributed architecture that separates compute and storage so
  query nodes and data nodes scale independently; replicas for fault tolerance and
  throughput; support for all major index types (HNSW, IVF, FLAT brute-force, SCANN,
  DiskANN) with quantization-based variations and mmap; metadata filtering and range
  search; GPU indexing including NVIDIA's CAGRA.
- Multi-tenancy: isolation at the database, collection, partition, or partition-key
  level, with the README claiming a single cluster can handle hundreds to millions of
  tenants while keeping access control flexible; hot/cold storage separates
  frequently-accessed data from cost-effective archival.
- Sparse and hybrid search: native full-text search with BM25, learned sparse
  embeddings such as SPLADE and BGE-M3, sparse and dense vectors in the same
  collection, and functions to rerank results across multiple search requests.
- Security: mandatory user authentication, TLS encryption, and Role-Based Access
  Control (RBAC) with fine-grained permissions.
- Ecosystem: integrations with LangChain, LlamaIndex, OpenAI, and Hugging Face; a
  `pymilvus[model]` utility for embedding and reranking; Attu (GUI administration),
  Birdwatcher (debugging), Prometheus/Grafana monitoring, Milvus CDC, VTS migration,
  and connectors for Spark, Kafka, Fivetran, and Airbyte.
- Tutorials: a table of documented builds including RAG, advanced RAG optimizations,
  full-text search, hybrid search, image search, multimodal retrieval, recommendations,
  graph RAG, and contextual retrieval.
- Build-from-source requirements: Go 1.21+, CMake 3.26.4 up to (not including) 4,
  GCC 11+, Python 3.8-3.11 on Linux.
- Research citations: a SIGMOD 2021 paper ("Milvus: A Purpose-Built Vector Data
  Management System") and a VLDB 2022 paper on the Manu cloud-native system.

### 13.2 What it enforces

- Scale is the design center: distribution, replication, and hot/cold storage are
  presented as reasons to choose it, and the API keeps collection-level controls
  (partitioning, index type) explicit. (repo-derived)
- Tenancy is a first-class schema decision with four levels (database, collection,
  partition, partition key); picking the level is part of designing the collection.
  (repo-derived)
- Security defaults are mandatory: authentication, TLS, and RBAC are listed as
  built-in requirements, not plugins. (repo-derived)
- Hybrid retrieval is native: dense and sparse vectors coexist with rerank functions,
  so keyword and semantic search combine in one collection. (repo-derived)
- Operations tooling is expected: monitoring, GUI administration, CDC, and migration
  are part of the documented ecosystem. (repo-derived)
- Standard knowledge: the partition-key mechanism is Milvus's recommended route for
  many-tenant isolation within one collection, which pairs naturally with permission
  filtering at search time.

### 13.3 Patterns worth copying (standard public knowledge)

Good pattern: partition by tenant key, filter by role at search time.

```python
client.create_collection(
    collection_name="docs",
    dimension=768,
    partition_key_field="tenant_id")
res = client.search(
    collection_name="docs",
    data=[q],
    filter='tenant_id == "acme" and contains_any(acl, ["team-a"])',
    limit=5, output_fields=["text", "source"])
```

Why it is good: the partition key confines data placement per tenant, the search-time
filter enforces the caller's permissions, and `output_fields` limits what leaves the
store.

Bad pattern: one unfiltered shared collection for everyone.

```python
res = client.search(collection_name="docs", data=[q], limit=10)   # no filter
```

Why it is bad: in a multi-tenant deployment this returns the nearest documents
regardless of who asked; the application layer then has no reliable way to undo the
leak.

### 13.4 Laws and principles it embodies

- Isolation levels are architecture, not settings: choosing database vs collection vs
  partition vs partition-key shapes cost, performance, and access control. Collestro
  AI mapping for permission-filtered retrieval: pick the isolation level that matches
  the trust boundary, then filter queries within it.
- Scale claims come with an operational story: replicas, monitoring, CDC, migration.
  Collestro AI mapping: a vector store choice is an operations choice; budget for the
  tooling the README lists.
- Hybrid search beats single-space search for grounded answers: BM25 plus dense
  similarity with reranking covers vocabulary misses. Collestro AI mapping: when
  answers must cite documents, combine keyword and semantic retrieval instead of
  trusting one embedding space.
- Storage tiering is a cost lever: hot data in memory or SSD, cold data cheaper.
  Collestro AI mapping: declare access patterns for each corpus and tier accordingly.
- Security is mandatory surface, not optional packaging: auth, TLS, RBAC ship with the
  database. Collestro AI mapping: a Collestro deployment that skips the store's RBAC
  must implement equivalent enforcement above it.

### 13.5 How to apply it in a Collestro AI task

Reach for Milvus when:

- collections are large enough that distribution, replication, and tiered storage
  matter;
- many tenants must share one deployment with strict isolation and RBAC;
- the workload needs hybrid dense-plus-sparse retrieval with reranking in one system;
- Kubernetes-native operations with independent scaling of query and data planes fit
  the team's platform.

Do not reach for it when:

- the corpus is small and the team is one developer; Milvus Lite or Chroma start
  faster;
- data already lives in Postgres with modest vector needs; use pgvector;
- the deployment must run on a single small node indefinitely; the distributed
  architecture is paying for capacity you are not using.

### 13.6 Verification and common mistakes

- Verify the tenant-isolation level matches the trust boundary before ingesting; moving
  between partition keys and per-collection tenancy later is a re-ingestion exercise.
- Verify RBAC roles and TLS are enabled in the actual deployment, not just the docs
  page; the README's security list describes capabilities, not your cluster.
- Mistake: treating `search` without a filter as a debug shortcut in shared
  environments; that exact call is the data-leak pattern.
- Mistake: assuming one index type; the README lists HNSW, IVF, FLAT, SCANN, and
  DiskANN, and the right choice depends on recall and latency targets per collection.
- Mistake: ignoring sparse/hybrid options for citation-heavy tasks; BM25 coverage of
  exact terminology is often the difference between a grounded answer and a plausible
  one.

## 14. pgvector/pgvector

Repo: https://github.com/pgvector/pgvector - FETCHED, master branch, 2026-12-07.
Version note: the install instructions in the README clone tag v0.8.7 and state the
extension supports Postgres 13+ (repo-derived).

### 14.1 What it is (repo-derived)

- The README's definition: "Open-source vector similarity search for Postgres" with
  the tagline "Store your vectors with the rest of your data."
- Supported feature list: exact and approximate nearest neighbor search;
  single-precision, half-precision, binary, and sparse vectors; L2 distance, inner
  product, cosine distance, L1 distance, Hamming distance, and Jaccard distance; any
  language with a Postgres client.
- It inherits the rest of Postgres: the README names ACID compliance, point-in-time
  recovery, JOINs, and "all of the other great features" of Postgres.
- Scaling pointer: "Have a lot of vectors? Use quantization to scale" links to the
  README's scaling section (half precision, binary, and sparse representations).
- Installation: compile and install (supports Postgres 13+), with alternatives via
  Docker, Homebrew, PGXN, APT, Yum, pkg, APK, and conda-forge; preinstalled with
  Postgres.app and many hosted Postgres providers; a GitHub Actions setup action
  exists.
- Usage contract: `CREATE EXTENSION vector;` then a table with a `vector(3)` column;
  insert vectors as string literals like `'[1,2,3]'`; nearest neighbors by
  `ORDER BY embedding <-> '[3,1,2]' LIMIT 5`.
- Operator set: `<->` L2 distance, `<#>` negative inner product (the README explains
  the negation: Postgres only supports ASC-order index scans on operators), `<=>`
  cosine distance, `<+>` L1 distance, plus Hamming and Jaccard operators for binary
  vectors.
- Storing support: add columns to existing tables, bulk load with binary `COPY`,
  upsert via `ON CONFLICT (id) DO UPDATE`, ordinary updates and deletes; aggregates
  like `AVG(embedding)` per group.
- Indexing: exact search is the default with perfect recall; approximate indexes trade
  recall for speed, and the README warns "you will see different results for queries
  after adding an approximate index".
- HNSW: created with `USING hnsw (embedding vector_l2_ops)` (with operator classes for
  other distances), tunable `m` and `ef_construction`, query-time
  `SET hnsw.ef_search = 100`; dimension limits are vector up to 2,000 dimensions,
  halfvec up to 4,000, bit up to 64,000, sparsevec up to 1,000 non-zero elements.
- IVFFlat: created with `WITH (lists = 100)` and queried with
  `SET ivfflat.probes = 10`.
- Filtering behavior: predicates like `WHERE category_id = 123` can be combined with
  the distance ordering; with approximate indexes, filtering is applied after the
  index scan, and from version 0.8.0 iterative index scans
  (`SET hnsw.iterative_scan = strict_order`) scan more of the index until enough rows
  match; partial indexes (`WHERE (category_id = 123)`) and declarative partitioning by
  `LIST (category_id)` or by customer id are documented patterns.

### 14.2 What it enforces

- The database is the interface: vectors are columns, queries are SQL, transactions
  are Postgres transactions. No sidecar service is introduced. (repo-derived)
- Exact search by default, approximate as an explicit, opt-in trade with measurable
  recall loss. (repo-derived)
- Index choice and query-time knobs are per-deployment SQL
  (`ef_search`, `probes`), not library globals. (repo-derived)
- The representation is a schema decision: `vector`, `halfvec`, `bit`, and `sparsevec`
  types with documented dimension ceilings. (repo-derived)
- Filtering semantics are documented honestly: with approximate indexes, filters run
  after the scan, so recall under selective filters needs iterative scans or partial
  indexes. (repo-derived)
- Standard knowledge: because it is an extension inside Postgres, backups, roles,
  row-level security, and audit tooling all apply unchanged - which is precisely why
  teams with an existing Postgres estate often choose it.

### 14.3 Patterns worth copying (standard public knowledge)

Good pattern: relational ownership plus iterative filtered search.

```sql
CREATE TABLE docs (
  id bigserial PRIMARY KEY,
  tenant_id text NOT NULL,
  acl text[] NOT NULL,
  embedding vector(768)
);
CREATE INDEX ON docs USING hnsw (embedding vector_cosine_ops);
SET hnsw.iterative_scan = strict_order;
SELECT id, text FROM docs
WHERE tenant_id = 'acme' AND acl && '{team-a}'
ORDER BY embedding <=> $1 LIMIT 5;
```

Why it is good: ownership columns are NOT NULL, the index is declared, iterative scans
keep filtered results complete, and everything runs in one transaction.

Bad pattern: approximate index with selective filters and default settings.

```sql
SELECT * FROM docs
WHERE tenant_id = 'acme'          -- matches 2% of rows
ORDER BY embedding <=> $1 LIMIT 5; -- filter applied AFTER index scan
```

Why it is bad: with the default `hnsw.ef_search` of 40, a 2-percent selectivity yields
about one matching row on average; the query "works" but returns far fewer results
than requested, and the app silently degrades.

### 14.4 Laws and principles it embodies

- One database, one security model: permissions, RLS, and joins live beside the
  vectors. Collestro AI mapping for permission-filtered retrieval: this is the
  strongest fit - the same WHERE clause that protects rows protects embeddings, and
  row-level security applies to retrieval exactly as to any other query.
- Honest trade-off statements: the README says approximate indexes change results.
  Collestro AI mapping: every recall-for-speed decision must be stated and evaluated.
- Default to exactness: perfect recall first, approximation when measured to be
  necessary. Collestro AI mapping: start exact, prove the scale problem, then index.
- Representations are schemas: half precision, binary, and sparse vectors are types
  with limits, chosen per workload. Collestro AI mapping: quantization in the store
  mirrors quantization in the model - both are measured trades.
- Boring infrastructure wins for bounded tasks: no new service, no new failure domain.
  Collestro AI mapping: when a task's retrieval fits Postgres, adding a dedicated
  vector database is cost without benefit.

### 14.5 How to apply it in a Collestro AI task

Reach for pgvector when:

- the source of truth already lives in Postgres and retrieval must see the same
  transactions, roles, and row-level security;
- permissions must gate retrieval in the database itself (the permission-filtered
  retrieval pattern);
- the corpus is small to mid-sized and exact search is still acceptable.

Do not reach for it when:

- billions of vectors or heavy write-and-reindex churn demand a purpose-built,
  horizontally scaled engine (sections 11 and 13);
- you need server-side hybrid sparse-plus-dense reranking in one query; dedicated
  engines implement that natively;
- the Postgres instance is already the bottleneck for other workloads; vector scans
  add memory and CPU pressure to a shared resource.

### 14.6 Verification and common mistakes

- Verify dimension ceilings against your embedding size: 2,000 for `vector`, 4,000 for
  `halfvec`, 1,000 non-zero for `sparsevec` (repo-derived); some modern embedding
  models exceed these and need a different representation.
- Verify filtered-query completeness: test a highly selective filter against the
  default index settings and confirm the row count you expect; enable iterative scans
  if it falls short.
- Mistake: forgetting that `<#>` is negative inner product; similarity rankings and
  score thresholds must account for the sign.
- Mistake: adding an approximate index to a table and assuming unchanged results; the
  README states results change, so re-run the retrieval evaluation.
- Mistake: stuffing vectors into an under-provisioned shared database without checking
  memory and autovacuum impact; index builds and scans are real load.

## 15. Selection guide: local inference vs hosted API

This section is standard public engineering knowledge synthesized from the thirteen
sections above. It is the practical decision layer for Collestro AI tasks.

### 15.1 Five questions that decide the inference path

Answer these in order; stop at the first decisive answer.

- Question 1 - Egress permission: may this task's input and output leave the machine
  or trust boundary? If no, the answer is local inference (sections 3, 4, 7, and
  section 2 for in-process use) and the discussion ends. If yes, continue.
- Question 2 - Boundedness: is the task a bounded generation step (classify, extract,
  rerank, summarize with a token budget) or an open-ended interaction? Bounded steps
  tolerate small local models; open-ended interaction usually justifies stronger
  hosted models.
- Question 3 - Scale: is this one user at a time, or many concurrent consumers? Single
  user favors llama.cpp/Ollama; many consumers favor vLLM or a hosted API.
- Question 4 - Latency budget: interactive sub-second responses on modest hardware
  point to small local models; batch jobs tolerate queueing and can run anywhere.
- Question 5 - Operations budget: who runs the server, patches it, and carries the
  pager? If nobody, hosted is the honest answer; if a platform team exists,
  self-hosting (vLLM, MLC LLM) becomes viable.

### 15.2 Local versus hosted: the trade table

| Axis | Local (sections 3, 4, 7) | Hosted API |
| --- | --- | --- |
| Data control | Weights and data stay inside the boundary | Prompts and context leave the boundary |
| Fixed cost | Hardware and power, paid regardless of use | Per-token spend that scales with traffic |
| Burst cost | Zero marginal cost for extra prompts | Linear in tokens; spikes cost money |
| Latency floor | Bounded by local hardware | Bounded by network plus provider queue |
| Model ceiling | Whatever fits in local memory at usable quantization | Frontier models, including large ones |
| Capability ceiling | No tool-call breadth beyond what the runtime supports | Provider-side tool ecosystems |
| Failure mode | OOM, thermal throttling, version drift on upgrade | Rate limits, outages, pricing changes |
| Compliance story | Easiest to prove nothing left the machine | Depends on provider contracts and regions |
| Reproducibility | Pinned binary plus pinned GGUF or compiled artifact | Provider silently updates models |

Reading the table: the rows that usually decide real tasks are data control, burst
cost, and reproducibility. A task with sensitive content, spiky traffic, and strict
reproducibility wants local; a task with public content, frontier-model needs, and no
operations team wants hosted.

### 15.3 Which inference engine for which situation

- huggingface/transformers (section 2): in-process Python pipelines, fine-tuning,
  preprocessing control; also the model-definition source every engine consumes.
- ggml-org/llama.cpp (section 3): a standalone local binary; quantized GGUF; grammar
  constrained output; an OpenAI-compatible local endpoint; Android, Docker, multi-GPU.
- ollama/ollama (section 4): the fastest local setup with a registry of pinned model
  names, a Modelfile convention, client libraries, and a huge integration directory;
  the right default for developer machines and demos.
- vllm-project/vllm (section 6): many concurrent consumers on data-center GPUs;
  continuous batching, prefix caching, structured outputs, multi-LoRA, quantization
  formats, OpenAI-compatible serving.
- mlc-ai/mlc-llm (section 7): non-data-center targets - phones, tablets, browsers -
  and mixed vendor GPU fleets; compile-once-per-platform with one API everywhere.

The common shortcut: start with Ollama on a laptop, graduate to llama.cpp when you
need fine control, to vLLM when you need throughput, and to MLC LLM when the target is
not a server. Transformers remains the layer you touch when the task needs training or
tight preprocessing control.

### 15.4 Which vector store for which workload

- pgvector (section 14): the corpus already lives in Postgres; permissions must be
  enforced in SQL (row-level security plus filtered search); exact search is still
  acceptable; no new service is wanted.
- chroma-core/chroma (section 12): a prototype or notebook needs embedding plus
  persistence in minutes; four functions; later graduation to client-server mode.
- qdrant/qdrant (section 11): rich payload filtering (must/should/must_not), multitenancy,
  quantization and on-disk storage, an embedded Edge mode that syncs to a server, and
  a gRPC path for production traffic.
- milvus-io/milvus (section 13): billion-scale collections, Kubernetes-native
  distribution, four isolation levels for tenancy, native hybrid dense-plus-sparse
  search with reranking, RBAC, and tiered hot/cold storage.

Rule of thumb: Postgres estate, pick pgvector. Prototype, pick Chroma. Rich filtering
or edge, pick Qdrant. Massive scale or hybrid search at scale, pick Milvus.

### 15.5 Permission-filtered retrieval: the shared checklist

Whatever the store, the same rules keep grounded answers safe:

- Permission metadata (tenant, ACL, sensitivity) is part of the record at ingestion,
  not appended later.
- Every similarity query carries the caller's permission filter in the same request
  as the vector search.
- Application-side post-filtering is treated as a bug, not a defense: post-filtering
  both leaks content into process memory and shrinks the result window.
- The store's own access control (RBAC, row-level security, API keys per tenant) is
  enabled even when query filters exist; the two layers cover different mistakes.
- An evaluation set with mixed permissions proves that a low-privilege query cannot
  retrieve high-privilege content, and it is re-run after every schema or index
  change.

### 15.6 Cost-safety checklist for any AI task

- Bound every generation: max tokens, max context, and a stop condition are set per
  task, not per request whim.
- Size the model to the bounded task: the smallest model passing the evaluation wins;
  upgrade only on measured failure.
- Exploit caching where prompts repeat: shared system prompts and stable retrieved
  prefixes are cacheable (vLLM prefix caching, hosted prompt caching).
- Quantize deliberately: model quantization (GGUF levels, FP8/INT8) and store
  quantization (binary, halfvec) both trade recall or quality for memory; measure the
  trade on the task's own evaluation set.
- Prefer local for high-volume low-value steps: embeddings, dedup, and classification
  on public data are cheap locally and expensive per-token remotely.
- Record the decision: a task card that names the engine, model string, quantization,
  store, and fetch/validate dates makes the cost story auditable.

### 15.7 Anti-patterns the selection guide exists to prevent

- Choosing a frontier hosted model for a bounded classification step that a 1B local
  model passes.
- Choosing an unfiltered vector search because "we filter in the app layer".
- Running production traffic through an evaluation-grade local server.
- Adding a dedicated vector database next to a Postgres instance that already holds
  the data.
- Benchmarking with toy prompts and extrapolating capacity.
- Upgrading a runtime, a model, and a store in the same change window.

## 16. Status table

Legend: FETCHED means the README was retrieved and read in full on 2026-12-07. The
branch column records the branch that actually served the content. All thirteen
repositories ended in a FETCHED state; none is UNAVAILABLE.

| # | Repository | URL | Branch fetched | Status |
| --- | --- | --- | --- | --- |
| 2 | huggingface/transformers | https://github.com/huggingface/transformers | main | FETCHED |
| 3 | ggml-org/llama.cpp | https://github.com/ggml-org/llama.cpp | master | FETCHED |
| 4 | ollama/ollama | https://github.com/ollama/ollama | main | FETCHED |
| 5 | pytorch/pytorch | https://github.com/pytorch/pytorch | main | FETCHED |
| 6 | vllm-project/vllm | https://github.com/vllm-project/vllm | main | FETCHED |
| 7 | mlc-ai/mlc-llm | https://github.com/mlc-ai/mlc-llm | main | FETCHED |
| 8 | karpathy/nanoGPT | https://github.com/karpathy/nanoGPT | master | FETCHED |
| 9 | karpathy/micrograd | https://github.com/karpathy/micrograd | master | FETCHED |
| 10 | karpathy/llm.c | https://github.com/karpathy/llm.c | master | FETCHED |
| 11 | qdrant/qdrant | https://github.com/qdrant/qdrant | master | FETCHED |
| 12 | chroma-core/chroma | https://github.com/chroma-core/chroma | main | FETCHED |
| 13 | milvus-io/milvus | https://github.com/milvus-io/milvus | master | FETCHED |
| 14 | pgvector/pgvector | https://github.com/pgvector/pgvector | master | FETCHED |

Fetch notes:

- The github.com page fetch was unavailable in the working environment; every fetch
  used the raw.githubusercontent.com fallback named in section 1.2.
- The `master` fetches are simply the repositories whose default branch is `master`;
  the `main` fetches likewise reflect their default branches. No repository required
  a non-default branch except qdrant, whose non-default `main` branch is the one to
  avoid (see below).
- The qdrant anomaly is recorded here because it changes future re-fetch behavior:
  `raw.githubusercontent.com/qdrant/qdrant/main/README.md` currently serves unrelated
  template content (HTTP 200, wrong document), the repository's default branch is
  `master` (confirmed via the git protocol), and the README states development happens
  on `dev`. A future refresh of this file must fetch the `master` README for qdrant
  and must re-verify the identity of every other file it downloads.
- nanoGPT's README carries a deprecation banner pointing to nanochat; the status above
  describes the README as fetched, not the project's current role (repo-derived).
- File sizes at fetch time, for re-fetch comparison: transformers 12,937 bytes;
  llama.cpp 6,240; ollama 19,433; pytorch 23,685; vllm 5,792; mlc-llm 5,204; nanoGPT
  13,850; micrograd 3,009; llm.c 16,471; qdrant 11,560; chroma 3,273; milvus 70,771;
  pgvector 42,303.

## 17. What was not verified

This file is a documentation-level review. The following were explicitly not done, and
any claim that depends on them should be re-checked before being repeated as fact:

- Nothing was executed. No training run, no inference call, no container launch, no
  SQL query, no vector insert or search was performed against any of the thirteen
  projects. Command examples in sections 2 through 15 reproduce or paraphrase
  documented usage; they were not run here.
- No benchmark was reproduced. Numbers quoted from READMEs (nanoGPT's 3-minute
  Shakespeare run and loss values, llm.c's 7-percent claim against PyTorch Nightly,
  vLLM's throughput claims, Qdrant's up-to-97-percent RAM-reduction claim) are
  repo-derived claims with dates, not measurements taken in this environment.
- Documentation pages beyond the READMEs were not fetched. Anything the READMEs
  delegate to docs sites (per-version API references, security guides, quantization
  tables, model support lists) is recorded here as "the README points there", not as
  verified content.
- Version drift was not audited. Each README reflects its branch at 2026-12-07; model
  names used as examples (for example the Ollama and llama.cpp quick-start models),
  release cadences, and feature lists can change without notice.
- Security claims were not tested. Qdrant's warning that the default Docker container
  is unauthenticated, Milvus's RBAC and TLS support, and pgvector's reliance on
  Postgres roles are documentation claims; none was probed.
- Community-integration lists were not audited. The Ollama and Milvus READMEs list
  dozens of third-party tools; their existence and quality were not checked.
- Licenses were confirmed only through README badges and headers; LICENSE files were
  not read for every repository.
- Branch behavior beyond qdrant was not cross-checked through the git protocol; the
  other twelve fetches were accepted because content matched the expected repository.
- The qdrant `main` branch oddity was not investigated further (who authored the
  unrelated content or why it is there); it is recorded as an observed fact and an
  operational caution, nothing more.
- No star counts, contributor counts, or popularity signals were collected; that was
  a deliberate exclusion, not an oversight.

Recommended re-verification cadence for the Collestro AI skill: re-fetch all thirteen
READMEs quarterly, re-run the identity checks from section 1.2, diff file sizes
against section 16, and re-read sections 2.2, 3.2, 6.2, and 14.2 first - those
subsection texts carry the conventions most likely to have changed.
