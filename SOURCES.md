# Sources Log

Every repository from the brief, mapped to the skill it informs, with its **actual** ingestion status.

Status values:

- **fetched** - the repository page was retrieved and read (github.com page, with fallbacks to raw README on `main`/`master` and, where useful, the repo tree); per-repo sections derived from it live in the named `sources/` files. Fetch date: 2026-12-07 (`obra/superpowers`: earlier pass, 2026-12-05).
- **unavailable** - attempted and failed after trying the github.com page and raw README on multiple branches. No content is written for these repositories anywhere in the pack; nothing was invented.

The brief contained 139 links (the previous log counted 138 because it omitted `VoltAgent/awesome-design`). Result: **136 fetched, 3 unavailable**. Nothing was invented for the unavailable repositories; each is covered by a status line only, in the file named for its group.

| Group | Repos | Fetched | Unavailable |
|---|---:|---:|---:|
| collestro-skills | 13 | 13 | 0 |
| collestro-design | 25 | 23 | 2 |
| collestro-android | 14 | 14 | 0 |
| collestro-web | 25 | 25 | 0 |
| collestro-build / collestro-review | 21 | 20 | 1 |
| collestro-secure | 10 | 10 | 0 |
| collestro-ai | 22 | 22 | 0 |
| collestro-ship | 9 | 9 | 0 |
| Total | 139 | 136 | 3 |

## Where the source notes live

| Skill | Source-note files |
|---|---|
| collestro-skills | `sources/agent-and-learning-repos.md` (12 repos), `sources/superpowers.md` (obra/superpowers, prior pass), `sources/repository-research-notes.md` (earlier overview) |
| collestro-design | `sources/design-skill-repos.md` (8 skill repos), `sources/component-library-repos.md` (8 component libraries), `sources/motion-and-diagramming-repos.md` (7 motion/icon/diagramming tools) |
| collestro-android | `sources/android-platform-repos.md` (7 repos), `sources/android-library-repos.md` (7 libraries) |
| collestro-web | `sources/frontend-framework-repos.md` (12 repos), `sources/backend-framework-repos.md` (13 repos) |
| collestro-build | `collestro-build/sources/testing-and-linting-repos.md` (12 repos), `collestro-build/sources/data-and-docs-repos.md` (9 repos) |
| collestro-secure | `sources/security-tooling-repos.md` (10 repos) |
| collestro-ai | `sources/ai-models-inference-and-vector-repos.md` (13 repos), `sources/ai-frameworks-and-agent-repos.md` (9 repos) |
| collestro-ship | `sources/devops-repos.md` (9 repos) |

## collestro-skills (meta / agent methodology)

| Repository | Status |
|---|---|
| https://github.com/obra/superpowers | fetched |
| https://github.com/anthropics/skills | fetched |
| https://github.com/VoltAgent/awesome-agent-skills | fetched |
| https://github.com/whatif-dev/skills-awesome-agent-skills | fetched |
| https://github.com/gptnius/skills-library | fetched |
| https://github.com/github/awesome-copilot | fetched |
| https://github.com/wshobson/agents | fetched |
| https://github.com/google/eng-practices | fetched |
| https://github.com/google/styleguide | fetched |
| https://github.com/sindresorhus/awesome | fetched |
| https://github.com/codecrafters-io/build-your-own-x | fetched |
| https://github.com/public-apis/public-apis | fetched |
| https://github.com/freeCodeCamp/freeCodeCamp | fetched |

## collestro-design (UI/UX, motion, components)

| Repository | Status |
|---|---|
| https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | fetched |
| https://github.com/Leonxlnx/taste-skill | fetched |
| https://github.com/heydamir/unslop | fetched |
| https://github.com/pbakaus/impeccable | fetched |
| https://github.com/emilkowalski/skills | fetched |
| https://github.com/ibelick/ui-skills | fetched |
| https://github.com/jakubkrehel/skills | fetched |
| https://github.com/nutlope/hallmark | fetched |
| https://github.com/shadcn-ui/ui | fetched |
| https://github.com/radix-ui/primitives | fetched |
| https://github.com/mui/material-ui | fetched |
| https://github.com/chakra-ui/chakra-ui | fetched |
| https://github.com/tailwindlabs/headlessui | fetched |
| https://github.com/motiondivision/motion | fetched |
| https://github.com/greensock/GSAP | fetched |
| https://github.com/airbnb/lottie-web | fetched |
| https://github.com/lucide-icons/lucide | fetched |
| https://github.com/mermaid-js/mermaid | fetched |
| https://github.com/ant-design/ant-design | fetched |
| https://github.com/eBay/nice-modal-react | fetched |
| https://github.com/formkit/auto-animate | fetched |
| https://github.com/storybookjs/storybook | fetched |
| https://github.com/openpencil/openpencil | unavailable |
| https://github.com/microsoft/fluentui | fetched |
| https://github.com/VoltAgent/awesome-design | unavailable |

## collestro-android

| Repository | Status |
|---|---|
| https://github.com/android/nowinandroid | fetched |
| https://github.com/android/compose-samples | fetched |
| https://github.com/android/architecture-samples | fetched |
| https://github.com/android/sunflower | fetched |
| https://github.com/JetBrains/compose-multiplatform | fetched |
| https://github.com/Kotlin/kotlinx.coroutines | fetched |
| https://github.com/square/okhttp | fetched |
| https://github.com/square/retrofit | fetched |
| https://github.com/coil-kt/coil | fetched |
| https://github.com/InsertKoinIO/koin | fetched |
| https://github.com/google/dagger | fetched |
| https://github.com/mobile-dev-inc/maestro | fetched |
| https://github.com/cashapp/paparazzi | fetched |
| https://github.com/robolectric/robolectric | fetched |

## collestro-web (frontend and backend frameworks)

| Repository | Status |
|---|---|
| https://github.com/vercel/next.js | fetched |
| https://github.com/vitejs/vite | fetched |
| https://github.com/facebook/react | fetched |
| https://github.com/vuejs/core | fetched |
| https://github.com/sveltejs/kit | fetched |
| https://github.com/tailwindlabs/tailwindcss | fetched |
| https://github.com/remix-run/react-router | fetched |
| https://github.com/TanStack/query | fetched |
| https://github.com/TanStack/router | fetched |
| https://github.com/pmndrs/zustand | fetched |
| https://github.com/pmndrs/react-three-fiber | fetched |
| https://github.com/fastapi/fastapi | fetched |
| https://github.com/django/django | fetched |
| https://github.com/pallets/flask | fetched |
| https://github.com/expressjs/express | fetched |
| https://github.com/nestjs/nest | fetched |
| https://github.com/honojs/hono | fetched |
| https://github.com/laravel/laravel | fetched |
| https://github.com/symfony/symfony | fetched |
| https://github.com/golang/go | fetched |
| https://github.com/tokio-rs/axum | fetched |
| https://github.com/grpc/grpc | fetched |
| https://github.com/OAI/OpenAPI-Specification | fetched |
| https://github.com/rust-lang/rust | fetched |
| https://github.com/microsoft/TypeScript | fetched |

## collestro-build / collestro-review (testing, tooling, data)

| Repository | Status |
|---|---|
| https://github.com/microsoft/playwright | fetched |
| https://github.com/vitest-dev/vitest | fetched |
| https://github.com/cypress-io/cypress | fetched |
| https://github.com/testing-library/react-testing-library | fetched |
| https://github.com/junit-team/junit5 | fetched |
| https://github.com/mockk/mockk | fetched |
| https://github.com/kotest/kotest | fetched |
| https://github.com/pytest-dev/pytest | fetched |
| https://github.com/google/googletest | fetched |
| https://github.com/prettier/prettier | fetched |
| https://github.com/eslint/eslint | fetched |
| https://github.com/biomejs/biome | fetched |
| https://github.com/postgres/postgres | fetched |
| https://github.com/sqlite/sqlite | fetched |
| https://github.com/redis/redis | fetched |
| https://github.com/mongodb/mongo | fetched |
| https://github.com/prisma/prisma | fetched |
| https://github.com/drizzle-team/drizzle-orm | fetched |
| https://github.com/donnemartin/system-design-primer | fetched |
| https://github.com/readthedocs/sphinx | unavailable |
| https://github.com/mkdocs/mkdocs | fetched |

## collestro-secure

| Repository | Status |
|---|---|
| https://github.com/OWASP/CheatSheetSeries | fetched |
| https://github.com/OWASP/ASVS | fetched |
| https://github.com/OWASP/Top10 | fetched |
| https://github.com/OWASP/NodeGoat | fetched |
| https://github.com/OWASP/juice-shop | fetched |
| https://github.com/semgrep/semgrep | fetched |
| https://github.com/google/osv-scanner | fetched |
| https://github.com/gitleaks/gitleaks | fetched |
| https://github.com/aquasecurity/trivy | fetched |
| https://github.com/trufflesecurity/trufflehog | fetched |

## collestro-ai

| Repository | Status |
|---|---|
| https://github.com/huggingface/transformers | fetched |
| https://github.com/ggml-org/llama.cpp | fetched |
| https://github.com/ollama/ollama | fetched |
| https://github.com/pytorch/pytorch | fetched |
| https://github.com/vllm-project/vllm | fetched |
| https://github.com/mlc-ai/mlc-llm | fetched |
| https://github.com/karpathy/nanoGPT | fetched |
| https://github.com/karpathy/micrograd | fetched |
| https://github.com/karpathy/llm.c | fetched |
| https://github.com/langchain-ai/langchain | fetched |
| https://github.com/run-llama/llama_index | fetched |
| https://github.com/deepset-ai/haystack | fetched |
| https://github.com/crewAIInc/crewAI | fetched |
| https://github.com/microsoft/autogen | fetched |
| https://github.com/All-Hands-AI/OpenHands | fetched |
| https://github.com/SWE-agent/SWE-agent | fetched |
| https://github.com/continuedev/continue | fetched |
| https://github.com/Aider-AI/aider | fetched |
| https://github.com/qdrant/qdrant | fetched |
| https://github.com/chroma-core/chroma | fetched |
| https://github.com/milvus-io/milvus | fetched |
| https://github.com/pgvector/pgvector | fetched |

## collestro-ship

| Repository | Status |
|---|---|
| https://github.com/docker/compose | fetched |
| https://github.com/kubernetes/kubernetes | fetched |
| https://github.com/hashicorp/terraform | fetched |
| https://github.com/ansible/ansible | fetched |
| https://github.com/prometheus/prometheus | fetched |
| https://github.com/grafana/grafana | fetched |
| https://github.com/getsentry/sentry | fetched |
| https://github.com/open-telemetry/opentelemetry-collector | fetched |
| https://github.com/actions/runner | fetched |
