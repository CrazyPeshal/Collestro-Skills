# AI & Agent Ecosystem Repository Notes

### obra/superpowers

<a id="obra-superpowers"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/obra/superpowers |
| Status | Inspected |
| What it is | A composable skills framework and software development methodology for coding agents, with skills such as brainstorming, systematic debugging, test-driven development, writing plans, and verification before completion. |
| What to adopt | The skill composition model and the discipline of planning, testing, debugging, and verifying before completion. |
| Caution | Verify the current version, license, and platform plugin before installing; do not copy the methodology wholesale without adapting it to your workflow. |

### huggingface/transformers

<a id="huggingface-transformers"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/huggingface/transformers |
| Status | Referenced |
| What it is | A library of pretrained transformer models and tooling. |
| What to adopt | Model access and fine-tuning. |
| Caution | Evaluate model licenses and compute requirements. |

### ggml-org/llama.cpp

<a id="ggml-org-llama-cpp"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/ggml-org/llama.cpp |
| Status | Referenced |
| What it is | A C/C++ implementation for running large language models on local hardware. |
| What to adopt | Local inference and quantization. |
| Caution | Evaluate hardware and model compatibility. |

### ollama/ollama

<a id="ollama-ollama"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/ollama/ollama |
| Status | Referenced |
| What it is | A tool for running and managing large language models locally. |
| What to adopt | Local model development. |
| Caution | Evaluate security and network exposure. |

### pytorch/pytorch

<a id="pytorch-pytorch"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/pytorch/pytorch |
| Status | Referenced |
| What it is | A deep learning framework. |
| What to adopt | Model training and research. |
| Caution | Require explicit device and memory management. |

### vllm-project/vllm

<a id="vllm-project-vllm"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/vllm-project/vllm |
| Status | Inspected |
| What it is | A high-throughput and memory-efficient inference and serving engine for LLMs, associated with PagedAttention and continuous batching. |
| What to adopt | Production inference serving and throughput optimization. |
| Caution | Benchmark on your own hardware and workload; do not assume published throughput. |

### mlc-ai/mlc-llm

<a id="mlc-ai-mlc-llm"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/mlc-ai/mlc-llm |
| Status | Referenced |
| What it is | A machine learning compiler and runtime for LLM deployment. |
| What to adopt | Cross-platform LLM deployment. |
| Caution | Evaluate platform support and maturity. |

### karpathy/nanoGPT

<a id="karpathy-nanogpt"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/karpathy/nanoGPT |
| Status | Referenced |
| What it is | A minimal implementation of GPT training. |
| What to adopt | Learning and experimentation. |
| Caution | Not a production serving solution. |

### karpathy/micrograd

<a id="karpathy-micrograd"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/karpathy/micrograd |
| Status | Referenced |
| What it is | A tiny autograd engine for learning. |
| What to adopt | Understanding backpropagation. |
| Caution | Educational; not for production. |

### karpathy/llm.c

<a id="karpathy-llm-c"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/karpathy/llm.c |
| Status | Referenced |
| What it is | A C implementation for training LLMs. |
| What to adopt | Performance-oriented training experiments. |
| Caution | Requires expertise and hardware. |

### langchain-ai/langchain

<a id="langchain-ai-langchain"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/langchain-ai/langchain |
| Status | Referenced |
| What it is | A framework for building LLM applications with integrations and abstractions. |
| What to adopt | Orchestration and integrations. |
| Caution | Abstractions can obscure behavior; instrument and test carefully. |

### run-llama/llama_index

<a id="run-llama-llama-index"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/run-llama/llama_index |
| Status | Referenced |
| What it is | A framework for data-connected LLM applications, including retrieval. |
| What to adopt | RAG and indexing. |
| Caution | Evaluate retrieval quality separately from generation. |

### deepset-ai/haystack

<a id="deepset-ai-haystack"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/deepset-ai/haystack |
| Status | Referenced |
| What it is | A framework for building LLM pipelines. |
| What to adopt | Retrieval and pipeline composition. |
| Caution | Test end-to-end quality, not only components. |

### crewAIInc/crewAI

<a id="crewaiinc-crewai"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/crewAIInc/crewAI |
| Status | Referenced |
| What it is | A framework for multi-agent orchestration. |
| What to adopt | Agent role composition. |
| Caution | Bound tools and add human oversight. |

### microsoft/autogen

<a id="microsoft-autogen"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/microsoft/autogen |
| Status | Referenced |
| What it is | A framework for multi-agent applications. |
| What to adopt | Agent conversation and tool use. |
| Caution | Evaluate safety and observability. |

### All-Hands-AI/OpenHands

<a id="all-hands-ai-openhands"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/All-Hands-AI/OpenHands |
| Status | Referenced |
| What it is | An open-source agent platform for software engineering tasks. |
| What to adopt | Agent task automation. |
| Caution | Run in isolated environments with review. |

### SWE-agent/SWE-agent

<a id="swe-agent-swe-agent"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/SWE-agent/SWE-agent |
| Status | Referenced |
| What it is | A research agent for software engineering tasks. |
| What to adopt | Agentic issue resolution. |
| Caution | Evaluate on real tasks and sandbox execution. |

### continuedev/continue

<a id="continuedev-continue"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/continuedev/continue |
| Status | Referenced |
| What it is | An open-source AI code assistant. |
| What to adopt | IDE integration and code assistance. |
| Caution | Review code suggestions before merging. |

### Aider-AI/aider

<a id="aider-ai-aider"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/Aider-AI/Aider |
| Status | Referenced |
| What it is | A terminal-based AI pair programmer. |
| What to adopt | Git-aware code editing. |
| Caution | Review diffs and tests before committing. |

## Chapter 11: Databases and storage

<a id="chapter-11-databases-and-storage"></a>
