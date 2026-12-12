# Performance capabilities

**64 entries.** Part of the [Capability Atlas](../README.md). Load at most five at a time; cite the capability ID and run its verification check.

| ID | Capability | Source | V/F | Effort | Summary |
|---|---|---|---|---:|---|
| CAP-0191 | First Runs Are Slow Database Download | [aquasecurity/trivy](https://github.com/aquasecurity/trivy) | 3/4 | M | First runs are slow (database download); pre-warm caches in CI to keep gate latency predictable. |
| CAP-0192 | Pin or Cache the DB in CI | [aquasecurity/trivy](https://github.com/aquasecurity/trivy) | 3/4 | L | Pin or cache the DB in CI (cache directories or --cache-dir), and record the DB update time in the evidence, because a week-old database silently narrows the finding set. |
| CAP-0395 | Re-render Re-check Against the Audit Report | [heydamir/unslop](https://github.com/heydamir/unslop) | 3/4 | S | Re-render, re-check against the audit, report. |
| CAP-0396 | Re-render and Re-walk the Signs List | [heydamir/unslop](https://github.com/heydamir/unslop) | 3/4 | S | After the passes, re-render and re-walk the signs list: anything still on the audit list gets fixed before the report. The audit list is the acceptance test. |
| CAP-0623 | Mount Discipline Is a Performance and Correctness | [eBay/nice-modal-react](https://github.com/eBay/nice-modal-react) | 3/4 | M | Mount discipline is a performance and correctness law. Invisible modals cost nothing; unmount happens after transitions; state persistence is an explicit choice (keepMounted), not an accident. |
| CAP-0647 | Avoid Caching Defaults and APIs Change | [vercel/next.js](https://github.com/vercel/next.js) | 3/4 | S | Avoid Caching defaults and APIs change; verify the version. |
| CAP-0648 | Avoid Follow Current React Documentation for Concurrent | [facebook/react](https://github.com/facebook/react) | 3/4 | S | Avoid Follow current React documentation for concurrent features. |
| CAP-0649 | Avoid Verify Version and Ecosystem Compatibility | [vuejs/core](https://github.com/vuejs/core) | 3/4 | S | Avoid Verify version and ecosystem compatibility. |
| CAP-0650 | Avoid Configure a Theme and Build Components | [tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss) | 3/4 | S | Avoid Configure a theme and build components. |
| CAP-0651 | Avoid Configure Query Keys and Invalidation Deliberately | [TanStack/query](https://github.com/TanStack/query) | 3/4 | S | Avoid Configure query keys and invalidation deliberately. |
| CAP-0652 | Server-state Caching and Mutation Patterns | [TanStack/query](https://github.com/TanStack/query) | 3/4 | M | Adopt Server-state caching and mutation patterns. |
| CAP-0653 | Avoid Avoid Blocking Calls in Async Handlers | [fastapi/fastapi](https://github.com/fastapi/fastapi) | 3/4 | S | Avoid Avoid blocking calls in async handlers; configure error handling explicitly. |
| CAP-0654 | Typed Request and Response Models Dependency Injection | [fastapi/fastapi](https://github.com/fastapi/fastapi) | 3/4 | S | Adopt Typed request and response models, dependency injection, and generated documentation. |
| CAP-0655 | Avoid Structure and Extensions Are the Team S | [pallets/flask](https://github.com/pallets/flask) | 3/4 | S | Avoid Structure and extensions are the team's responsibility. |
| CAP-0656 | Avoid Structure and Error Handling Are | [expressjs/express](https://github.com/expressjs/express) | 3/4 | S | Avoid Structure and error handling are the team's responsibility. |
| CAP-0657 | Avoid Evaluate the Learning Curve and Decorator | [nestjs/nest](https://github.com/nestjs/nest) | 3/4 | S | Avoid Evaluate the learning curve and decorator usage. |
| CAP-0658 | Avoid Follow Framework Conventions and Security Defaults | [laravel/laravel](https://github.com/laravel/laravel) | 3/4 | M | Avoid Follow framework conventions and security defaults. |
| CAP-0659 | Goroutine Ownership Explicit | [golang/go](https://github.com/golang/go) | 4/4 | S | Keep goroutine ownership explicit: whoever starts one must know how it stops. |
| CAP-0661 | Strict Types | [golang/go](https://github.com/golang/go) | 4/4 | S | Strict types: static typing with structural interfaces and explicit errors make failure part of every signature. |
| CAP-0663 | Do Not It When the Task | [golang/go](https://github.com/golang/go) | 3/4 | S | Do NOT reach for it when the task is CRUD-heavy with rich ORM needs or rapid prototyping where Python/Node iterate faster. |
| CAP-0664 | Error States (go) | [golang/go](https://github.com/golang/go) | 3/4 | S | Error states: error values are the law; panics are for programmer errors, not control flow; sentinels and wrapping give structured failures (general). |
| CAP-0665 | Follow the Ecosystem Etiquette in Issues | [golang/go](https://github.com/golang/go) | 3/4 | S | Follow the ecosystem etiquette in issues and PRs: reproduction steps first (the five questions), then code. |
| CAP-0666 | Frameworks Only When the Task Names Them | [golang/go](https://github.com/golang/go) | 3/4 | S | Adopt frameworks only when the task names them or routing complexity demands it. |
| CAP-0667 | Go When a Task Needs a High-throughput | [golang/go](https://github.com/golang/go) | 3/4 | S | Reach for Go when a task needs a high-throughput service, CLI, or proxy with predictable memory/CPU behavior and a single static binary. |
| CAP-0668 | Process Discipline | [golang/go](https://github.com/golang/go) | 3/4 | S | Process discipline: forum-first triage, five-question reports, proposal process (CONTRIBUTING) encode how a huge project reviews change. |
| CAP-0669 | Server/client State Split | [golang/go](https://github.com/golang/go) | 3/4 | M | Server/client state split: Go services are the server side. |
| CAP-0670 | Servers Wrap Handlers in Middleware by Function | [golang/go](https://github.com/golang/go) | 3/4 | S | Servers wrap handlers in middleware by function composition. |
| CAP-0671 | Start with the Standard Library Net/http Encoding/json | [golang/go](https://github.com/golang/go) | 3/4 | S | Start with the standard library (net/http, encoding/json). |
| CAP-0672 | The Standard Library Is the Default Stack | [golang/go](https://github.com/golang/go) | 3/4 | S | The standard library is the default stack for routing, JSON, and templates in small services. |
| CAP-0673 | Avoid Handle Errors and Goroutine Ownership Explicitly | [golang/go](https://github.com/golang/go) | 3/4 | S | Avoid Handle errors and goroutine ownership explicitly. |
| CAP-0674 | Contexts and WaitGroups | [golang/go](https://github.com/golang/go) | 3/4 | S | Contexts and WaitGroups; prefer interfaces declared at the consumer side. |
| CAP-0675 | If Err | [golang/go](https://github.com/golang/go) | 3/4 | S | If err := json.NewDecoder(resp.Body).Decode(&o); err != nil {. |
| CAP-0676 | Req Err | [golang/go](https://github.com/golang/go) | 3/4 | S | Req, err := http.NewRequestWithContext(ctx, http.MethodGet, ordersURL+"/" + id, nil). |
| CAP-0677 | Return Nil ErrNotFound Sentinel Errors | [golang/go](https://github.com/golang/go) | 3/4 | S | Return nil, ErrNotFound // sentinel errors for domains. |
| CAP-0678 | Avoid Rust S Learning Curve and Ecosystem Must | [tokio-rs/axum](https://github.com/tokio-rs/axum) | 4/4 | S | Avoid Rust's learning curve and ecosystem must fit the team. |
| CAP-0679 | Avoid for Internal Contracts Where It Fits | [grpc/grpc](https://github.com/grpc/grpc) | 3/4 | S | Avoid Use for internal contracts where it fits. |
| CAP-0680 | Error States (rust) | [rust-lang/rust](https://github.com/rust-lang/rust) | 4/4 | S | Error states: Result/Option plus exhaustive matching make unhandled failure a compile error. |
| CAP-0681 | Collestro S Strict-types Bar Is Structural in Rust | [rust-lang/rust](https://github.com/rust-lang/rust) | 3/4 | S | Collestro's strict-types bar is structural in Rust rather than enforced by linters. |
| CAP-0682 | Compiler Docs Live in the Rustc-dev-guide Standard-library | [rust-lang/rust](https://github.com/rust-lang/rust) | 3/4 | M | Compiler docs live in the rustc-dev-guide, standard-library docs in the std-dev-guide. |
| CAP-0683 | Concurrency Rules Send/Sync Encode What State May | [rust-lang/rust](https://github.com/rust-lang/rust) | 3/4 | M | Concurrency rules (Send/Sync) encode what state may cross threads (general). |
| CAP-0684 | Do Not It When Iteration Speed | [rust-lang/rust](https://github.com/rust-lang/rust) | 3/4 | S | Do NOT reach for it when iteration speed and ecosystem breadth matter more than performance, or when no Rust reviewer exists on the team - the borrow checker has an onboarding cost. |
| CAP-0685 | Error Enums with Sources Are the Ecosystem | [rust-lang/rust](https://github.com/rust-lang/rust) | 3/4 | S | Error enums with sources are the ecosystem norm (general). |
| CAP-0686 | Pin Versions and Audit Cargo-audit per Supply-chain | [rust-lang/rust](https://github.com/rust-lang/rust) | 3/4 | S | When consuming external crates, pin versions and audit (cargo-audit) per supply-chain expectations. |
| CAP-0688 | Reliability Our Rich Type System and Ownership | [rust-lang/rust](https://github.com/rust-lang/rust) | 3/4 | S | Reliability ("Our rich type system and ownership model ensure memory and thread safety, reducing bugs at compile-time"). |
| CAP-0689 | Rust When a Task Needs Predictable Latency/memory | [rust-lang/rust](https://github.com/rust-lang/rust) | 3/4 | S | Reach for Rust when a task needs predictable latency/memory, systems tooling, or a shared core called from other languages (via FFI/WASM); pair with axum for HTTP services. |
| CAP-0692 | Trademarks Are Held and Protected | [rust-lang/rust](https://github.com/rust-lang/rust) | 3/4 | S | Trademarks are held and protected by the Rust Foundation with a published trademark policy. |
| CAP-0693 | Async Fn Ship_order Pool | [rust-lang/rust](https://github.com/rust-lang/rust) | 3/4 | S | Async fn ship_order(pool: &PgPool, id: &str) -> Result<ShipReply, ApiError> {. |
| CAP-0694 | Avoid Evaluate Team Expertise and Compile Times | [rust-lang/rust](https://github.com/rust-lang/rust) | 3/4 | S | Avoid Evaluate team expertise and compile times. |
| CAP-0695 | Fn Total Prices | [rust-lang/rust](https://github.com/rust-lang/rust) | 3/4 | S | Fn total(prices: &Vec<f64>) -> f64 { // &Vec where &[f64] suffices. |
| CAP-0696 | Let Cfg Std | [rust-lang/rust](https://github.com/rust-lang/rust) | 3/4 | S | Let cfg = std::fs::read_to_string("cfg.json").unwrap(); // panic path. |
| CAP-0697 | Let Row Fetch_order Pool Id Await | [rust-lang/rust](https://github.com/rust-lang/rust) | 3/4 | S | Let row = fetch_order(pool, id).await?; // Db errors auto-convert. |
| CAP-0698 | Owned Containers in Signatures | [rust-lang/rust](https://github.com/rust-lang/rust) | 3/4 | S | Owned containers in signatures; run cargo clippy and treat its. |
| CAP-0699 | Systems Programming with Memory Safety | [rust-lang/rust](https://github.com/rust-lang/rust) | 3/4 | S | Adopt Systems programming with memory safety. |
| CAP-0700 | Avoid Enable Strict Settings and Model | [microsoft/TypeScript](https://github.com/microsoft/TypeScript) | 3/4 | S | Avoid Enable strict settings and model the domain. |
| CAP-0709 | Quantization Is a Trade Not a Win | [ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) | 3/4 | S | Quantization is a trade, not a win: fewer bits mean less memory and faster steps but also shifted outputs. Collestro AI mapping: pick the lowest bit width that still passes the bounded task's checks, and record that choice. |
| CAP-0711 | The First Local Experiment Is Always | [ollama/ollama](https://github.com/ollama/ollama) | 4/4 | S | The first local experiment is always the cheapest experiment. Every hosted-API decision should be able to cite a reason the local path (sections 3 and 4) was rejected for that specific bounded task: capability gap, latency requirement, or a data-permission rule that… |
| CAP-0714 | Resource Declarations Are Explicit | [pytorch/pytorch](https://github.com/pytorch/pytorch) | 3/4 | S | Resource declarations are explicit: device, dtype, shared memory, backend flags. Collestro AI mapping: every AI task should declare its compute budget the same way. |
| CAP-0716 | Verify Shared Memory in Containers When Using | [pytorch/pytorch](https://github.com/pytorch/pytorch) | 3/4 | S | Verify shared memory in containers when using multiprocessing DataLoaders. |
| CAP-0723 | Performance Features Listed | [vllm-project/vllm](https://github.com/vllm-project/vllm) | 3/4 | M | Performance features listed: state-of-the-art serving throughput; efficient management of attention key/value memory with PagedAttention; continuous batching of incoming requests, chunked prefill, prefix caching; piecewise and full CUDA/HIP graphs; optimized attention… |
| CAP-0724 | Serving Throughput Is a Memory Problem First | [vllm-project/vllm](https://github.com/vllm-project/vllm) | 3/4 | M | Serving throughput is a memory problem first: PagedAttention, prefix caching, and chunked prefill all attack memory waste. Collestro AI mapping: before adding hardware, audit KV-cache waste in the current deployment. |
| CAP-0727 | Falls Back to Slow Paths | [mlc-ai/mlc-llm](https://github.com/mlc-ai/mlc-llm) | 4/4 | S | Falls back to slow paths; the compiled artifact and the target must match. |
| CAP-0741 | Performance Matters at All | [karpathy/micrograd](https://github.com/karpathy/micrograd) | 3/4 | S | Performance matters at all; scalar autograd is deliberately slow. |
| CAP-0783 | Control Flow Must Be Formally Verified | [crewAIInc/crewAI](https://github.com/crewAIInc/crewAI) | 4/4 | S | Control flow must be formally verified or is latency critical. |
| CAP-0939 | Prototype-to-production Continuity | [chroma-core/chroma](https://github.com/chroma-core/chroma) | 4/4 | S | Prototype-to-production continuity: the same calls run in-memory, local, or server-backed. Collestro AI mapping: keep task code transport-agnostic. |

