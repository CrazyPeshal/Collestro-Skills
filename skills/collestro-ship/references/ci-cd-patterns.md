# CI/CD Patterns — Depth Reference

Deep reference for the `collestro-ship` skill: what a healthy pipeline is made of and why each
stage exists, how to keep it fast enough that nobody routes around it, why an artifact is built
exactly once and promoted by digest, how secrets reach a pipeline without becoming an incident,
how the branching model shapes release mechanics, how version tags stay traceable to artifacts,
how environments stay identical in shape while differing only in values, how the four standard
deployment patterns compare, how each pattern rolls back, and which pipeline mistakes keep
coming back in code review and postmortems.

This file is the depth layer for CI/CD mechanics. It complements, and does not restate:

- CI/CD pipeline rules R-SHP-11 to R-SHP-20 and deployment rules R-SHP-21 to R-SHP-28, the
  normative layer this file explains: [rules/release-rule-catalog.md](../rules/release-rule-catalog.md)
- Step-by-step operational runs (first pipeline, adding a deploy stage, blue-green, canary,
  rolling): [workflows/deployment-workflows.md](../workflows/deployment-workflows.md)
- Rollback decision tree, feature-flag patterns, and expand/contract migration safety:
  [references/release.md](release.md)
- Canary metrics, SLOs, alert burn rates, and runbooks used to judge a rollout in progress:
  [references/observability-and-slo-depth.md](observability-and-slo-depth.md)
- Tool-level source research (Actions runner, Compose, Kubernetes, Terraform, Prometheus):
  [../sources/devops-repos.md](../sources/devops-repos.md)

All services, registries, digests, versions, and names in the examples are fictional teaching
composites. Workflow snippets are written for GitHub Actions because its YAML is the most widely
read; the stage structure, gate placement, caching shapes, and security properties translate to
other CI systems even where the syntax differs.

## Table of contents

- [1. Pipeline anatomy and quality gates](#1-pipeline-anatomy-and-quality-gates)
- [2. Caching and pipeline speed](#2-caching-and-pipeline-speed)
- [3. Artifact discipline and promotion](#3-artifact-discipline-and-promotion)
- [4. Secrets in CI](#4-secrets-in-ci)
- [5. Branching and merge strategy](#5-branching-and-merge-strategy)
- [6. Semantic versioning and tagging automation](#6-semantic-versioning-and-tagging-automation)
- [7. Environment parity](#7-environment-parity)
- [8. Deployment patterns compared](#8-deployment-patterns-compared)
- [9. Rollback mechanics per pattern](#9-rollback-mechanics-per-pattern)
- [10. Pipeline anti-pattern gallery](#10-pipeline-anti-pattern-gallery)
- [11. Verification checklist for a new pipeline](#11-verification-checklist-for-a-new-pipeline)
- [Appendix A. A third pipeline shape: monorepo with path filters](#appendix-a-a-third-pipeline-shape-monorepo-with-path-filters)
- [Appendix B. Worked numbers: pipeline budget arithmetic](#appendix-b-worked-numbers-pipeline-budget-arithmetic)
- [Appendix C. Reviewer question pack for pipeline changes](#appendix-c-reviewer-question-pack-for-pipeline-changes)
- [Appendix D. Glossary of pipeline terms](#appendix-d-glossary-of-pipeline-terms)

## 1. Pipeline anatomy and quality gates

A pipeline is not a pile of jobs; it is an argument. Every stage is a claim about the change
("it is well-formed", "it behaves as specified", "it assembles", "it serves users"), and every
gate is the enforcement that makes the claim binding. This section walks the standard anatomy,
shows where gates belong, and finishes with two complete annotated pipelines: one JavaScript
service, one Python service. The rule-level obligations behind all of it are R-SHP-11 to
R-SHP-20 in the release rule catalog; here the question is how the mechanics earn those rules.

### 1.1 The four stages and the question each answers

| Stage | Question it answers | Failure it prevents | Typical tools | Why it sits here |
|---|---|---|---|---|
| Lint | Is the code well-formed, idiomatic, and free of static mistakes a machine can catch? | Review rounds burned on formatting; whole bug classes (unused vars, unsafe patterns) | ESLint / Ruff / golangci-lint | Seconds to run, common to fail; catch it before anything expensive starts |
| Test | Does observed behavior match specified behavior? | Regressions reaching main; "works on my machine" merges | pytest / Jest / go test | Minutes; needs the environment but not the artifact |
| Build | Does the change assemble into the artifact we would actually ship? | Deploying a commit that cannot compile; dependency resolution surprises | Docker build / bundler / wheel | Slower; consumes what lint and test already validated |
| Deploy | Does that artifact run and serve traffic where users are? | "It compiled" being confused with "it works in production" | CD controller, environment job | Gated behind every earlier stage; often a separate workflow |

Three properties make the anatomy work, and they map directly to the rules:

1. **Every change runs every stage.** The pipeline runs on each pull request, and the same
   pipeline builds the release candidate on main (R-SHP-11). Two pipelines mean two definitions
   of "green", and the definition that gets skipped is always the one under time pressure.
2. **Manual builds are not deployable.** An artifact that did not come out of this pipeline has
   no provenance, no test evidence, and no place in a rollback story.
3. **Red blocks merge.** A red pipeline that can be merged past is a status page, not a gate
   (R-SHP-12). One merge on red and the team learns the pipeline negotiates.

### 1.2 Quality gates: check, policy, enforcement point

A gate is three things, and most pipelines implement only the first. The missing third element
is why "green" stops meaning anything under pressure.

| Gate | Check that runs | Policy (pass condition) | Enforcement point |
|---|---|---|---|
| Lint gate | Linter, formatter check, typecheck | Zero errors; warning budget per directory, not per mood | Required status check on the pull request |
| Test gate | Unit and integration suite, sharded | All shards green; coverage delta not negative; flaky list stable | Required status check; flaky quarantine reviewed weekly |
| Build gate | Compiles the artifact, scans it | Build succeeds; no CRITICAL or HIGH findings in the built artifact | Required status check; scanner exit code fails the job |
| Artifact gate | Digest recorded with commit | Release record contains commit, digest, checksum, run link | Release tooling refuses deploys without a record |
| Deploy gate | Environment protection rule | Named approvers acknowledged; soak window passed | Environment configuration, not a person's memory |
| Secret gate | Secret scan on diff and on logs | No new secret patterns; history clean | Pre-commit hook plus CI step plus log scanner |

The pattern to remember: **a check without an enforcement point is a dashboard, not a gate.**
If the coverage report is published but nothing fails, coverage is decoration. If the deploy
approval is a chat thumbs-up instead of an environment protection rule, it is a habit, not a
control. Where each gate's enforcement lives is the difference between a pipeline and a
suggestion box.

### 1.3 Stage ordering and fail-fast economics

Stages are ordered by cost-to-fail: cheapest and most common failures first. The arithmetic is
unforgiving. Consider a pipeline where lint takes 1 minute and fails on 30 percent of pull
requests, tests take 10 minutes and fail on 15 percent, and build takes 8 minutes:

- Wrong order (test, build, lint): a lint-only failure wastes 18 minutes of compute and keeps
  the author waiting nearly 20 minutes to learn about a typo.
- Right order (lint, test, build): a lint failure costs 1 minute, a test failure costs 11, a
  build failure costs 19.

Expected wasted compute per failing change drops by roughly two thirds in this model, before
any caching or sharding. Fail-fast ordering is free speed.

Two structural rules follow:

1. **Parallelize within a stage, never across the order.** Four test shards in parallel keep
   the critical path at the slowest shard (section 2.3); moving build before tests buys nothing
   because its input is the same commit either way.
2. **Deploy is not a pull-request-pipeline stage.** The PR pipeline proves the change; the
   deploy stage promotes the artifact that main's push produced. Mixing them means every PR
   needs a staging slot and approval queues become the release bottleneck.

### 1.4 Annotated pipeline: JavaScript service

A Node 20 payments service. Two things to notice before reading the YAML: the digest produced
by the build job is the only thing any later stage deploys, and every permission grant is
job-level, so a compromised step in `lint` holds no credentials that matter.

```yaml
# .github/workflows/ci.yml
# Node 20 payments service: lint -> test (sharded) -> build -> deploy staging.
# Every permission grant is job-level: a compromised step in lint holds nothing.

name: ci

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

permissions:
  contents: read                  # default for all jobs; elevated jobs redeclare locally

concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: ${{ github.event_name == 'pull_request' }}
  # Superseded PR runs are cancelled. Main runs are never cancelled: the main
  # run's build output is the artifact the release train consumes.

env:
  IMAGE: registry.example.internal/payments/checkout-api
  NODE_VERSION: "20"

jobs:
  lint:
    runs-on: ubuntu-latest
    timeout-minutes: 5            # a lint job that needs longer than 5 minutes is broken
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: npm              # cache keyed on package-lock.json (section 2.2)
      - run: npm ci               # npm ci, never npm install: it fails on lockfile drift
      - run: npm run lint
      - run: npm run typecheck    # static types are lint for data shapes

  test:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    strategy:
      fail-fast: false            # one red shard must not erase the other shards' results
      matrix:
        shard: [1, 2, 3, 4]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: npm
      - run: npm ci
      - run: npm test -- --shard=${{ matrix.shard }}/4
      - uses: actions/upload-artifact@v4
        if: always()              # evidence uploads even from a red shard
        with:
          name: coverage-shard-${{ matrix.shard }}
          path: coverage/
          retention-days: 3

  report:
    needs: test
    if: always()                  # assembles evidence even when a shard failed
    runs-on: ubuntu-latest
    steps:
      - uses: actions/download-artifact@v4
        with:
          pattern: coverage-shard-*
          merge-multiple: true
          path: coverage/
      - run: npx nyc merge coverage && npx nyc report --check-coverage --lines 80 --branches 70
      # The threshold fails the job, which fails the required check: coverage is
      # a gate here, not a badge.

  build:
    needs: [lint, test]
    runs-on: ubuntu-latest
    timeout-minutes: 20
    permissions:
      contents: read
      packages: write             # the only job allowed to push to the registry
    outputs:
      digest: ${{ steps.push.outputs.digest }}
    steps:
      - uses: actions/checkout@v4
      - uses: docker/setup-buildx-action@v3
      - uses: docker/login-action@v3
        with:
          registry: registry.example.internal
          username: ${{ secrets.REGISTRY_USER }}
          password: ${{ secrets.REGISTRY_TOKEN }}   # scoped push token (section 4.3)
      - id: push
        uses: docker/build-push-action@v6
        with:
          context: .
          push: ${{ github.ref == 'refs/heads/main' }}
          # PR builds compile without publishing (prove it assembles); main builds
          # publish exactly one artifact per commit, identified by digest.
          tags: ${{ env.IMAGE }}:${{ github.sha }}
          cache-from: type=gha
          cache-to: type=gha,mode=max
          provenance: true        # provenance binds commit + builder to the digest
      - run: echo "digest ${{ steps.push.outputs.digest }}" >> "$GITHUB_STEP_SUMMARY"

  deploy-staging:
    needs: build
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    runs-on: ubuntu-latest
    environment: staging          # required reviewers and soak rules live on the environment
    concurrency: staging          # one rollout at a time against staging
    steps:
      - uses: actions/checkout@v4
      - run: ./scripts/deploy.sh --image "$IMAGE@${{ needs.build.outputs.digest }}" --env staging
      # The digest is the only thing deployed: no tag re-resolution, no rebuild.
      # Staging runs bit-for-bit what the build job produced (section 3.2).
      - run: ./scripts/smoke.sh --base-url https://staging.example.internal
      # The pipeline owns "it runs and serves", not just "it compiled".
```

What the annotations do not say but the design implies:

- The required checks for merge are `lint`, `report`, and `build`. A red shard shows up in
  `report`'s assembled evidence even though `report` itself succeeds at assembling it.
- `deploy-staging` approval is configuration: the `staging` environment carries the required
  reviewer and soak rule, so the gate survives the departure of any one person.
- On main, the push event re-runs lint and test before build. That is deliberate: main must be
  proven releasable by the same gates, not trusted because a PR was green.

### 1.5 Annotated pipeline: Python service

A Python 3.12 inventory service. The security contrast with the JS pipeline is the point of
showing both: this one carries zero stored cloud credentials, because the deploy job mints a
15-minute role session through OIDC (mechanics in section 4.2).

```yaml
# .github/workflows/ci.yml
# Python 3.12 inventory service: ruff -> mypy -> pytest (time-sharded) -> build -> OIDC deploy.
# No stored cloud credentials anywhere: the deploy job mints a short-lived role session.

name: ci

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

permissions:
  contents: read

env:
  IMAGE: registry.example.internal/orders/inventory-api

jobs:
  lint:
    runs-on: ubuntu-latest
    timeout-minutes: 5
    steps:
      - uses: actions/checkout@v4
      - uses: astral-sh/setup-uv@v5
        with:
          enable-cache: true      # uv store cache keyed on pyproject + uv.lock hashes
      - run: uv sync --frozen     # --frozen: never re-resolve the lockfile inside CI
      - run: uv run ruff check .
      - run: uv run ruff format --check .
      - run: uv run mypy app/

  test:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    strategy:
      fail-fast: false
      matrix:
        shard: [1, 2, 3, 4]
    steps:
      - uses: actions/checkout@v4
      - uses: astral-sh/setup-uv@v5
        with:
          enable-cache: true
      - run: uv sync --frozen
      # pytest-split divides by observed time from .test_durations, so shards
      # finish within seconds of each other (mechanics in section 2.3).
      - run: |
          uv run pytest --splits 4 --group ${{ matrix.shard }} \
            --junitxml=junit-${{ matrix.shard }}.xml \
            --cov=app --cov-report=xml
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: test-evidence-${{ matrix.shard }}
          path: |
            junit-${{ matrix.shard }}.xml
            .test_durations       # persisted so the NEXT run shards better than this one
            coverage-${{ matrix.shard }}.xml

  build:
    needs: test
    runs-on: ubuntu-latest
    timeout-minutes: 20
    outputs:
      digest: ${{ steps.push.outputs.digest }}
    steps:
      - uses: actions/checkout@v4
      - uses: docker/setup-buildx-action@v3
      - id: push
        uses: docker/build-push-action@v6
        with:
          context: .
          push: ${{ github.ref == 'refs/heads/main' }}
          tags: ${{ env.IMAGE }}:${{ github.sha }}
          cache-from: type=gha
          cache-to: type=gha,mode=max
          provenance: true
      # The built image is scanned, not the source tree: the artifact is what
      # ships, so the artifact is what gets gated (CRITICAL/HIGH fail the job).
      - uses: aquasecurity/trivy-action@0.28.0
        with:
          image-ref: ${{ env.IMAGE }}@${{ steps.push.outputs.digest }}
          severity: CRITICAL,HIGH
          exit-code: "1"

  deploy-staging:
    needs: build
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    runs-on: ubuntu-latest
    environment: staging
    permissions:
      id-token: write            # OIDC: mint a short-lived cloud credential (section 4.2)
      contents: read
    steps:
      - uses: actions/checkout@v4
      - uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: arn:aws:iam::123456789012:role/ci-inventory-deploy-staging
          aws-region: eu-central-1
          role-duration-seconds: 900
      - run: ./scripts/deploy.py --image "$IMAGE@${{ needs.build.outputs.digest }}" --env staging
      - run: ./scripts/smoke.py --base-url https://staging.example.internal
```

Differences worth carrying over to any stack:

- `uv sync --frozen` (like `npm ci`) makes lockfile drift a loud failure instead of a silent
  upgrade; the lockfile is the reproducibility contract, and CI is where it is enforced.
- Test durations are persisted as build evidence and re-read on the next run, so sharding
  improves itself; a sharding scheme that never learns goes stale as the suite changes.
- The scanner reads the pushed digest, so the gate evaluates exactly the bytes that would ship,
  not a nearby approximation from the source tree.

### 1.6 What both pipelines deliberately omit

- No skip labels, no `continue-on-error`, no `|| true`. Escape hatches are the first door a
  deadline walks through; anti-patterns 1 and 2 in section 10 show the decay curve.
- No tag-based deploys. The deploy job consumes a digest produced in the same run; version tags
  are created by the release automation (section 6) and used for human reference.
- No secrets beyond two scoped registry tokens (JS) and zero stored cloud keys (Python, OIDC).
- No per-environment builds. The build job runs once per commit; deploy jobs consume its output,
  and environment differences live in runtime configuration (section 7).
- No manual "verify it looks right" step after deploy. The smoke test automates the minimum bar;
  product-level judgment happens at the environment gate before promotion, not after.

## 2. Caching and pipeline speed

Pipeline speed is a reliability property, not a convenience (R-SHP-13). A pipeline that takes
longer than the team's patience gets routed around: skip labels appear, "merge and see" becomes
a verb, verification detaches from change. This section treats the pipeline's time budget the
way the observability reference treats a service's latency budget: measure it, find the tail,
and fix the mechanism rather than the symptom.

### 2.1 Where the minutes go

Instrument first. Track p50 and p95 duration per job over the last 30 runs, not just total wall
clock: a 12-minute pipeline whose p95 is 40 minutes is two different pipelines (a cache-hit day
and a cache-miss day), and they have different fixes.

| Phase | Healthy budget | Symptom when exceeded | First lever |
|---|---|---|---|
| Checkout + install | under 1 minute | cold install every run | dependency cache keyed on the lockfile (2.2) |
| Lint + typecheck | 1-3 minutes | creeping over 5 | parallelize typecheck; scope the diff |
| Test suite | 5-15 minutes | 30 minutes and growing | shard by observed time (2.3) |
| Image or bundle build | 5-15 minutes | full rebuild every commit | layer order + cache backend (2.4) |
| Deploy to one environment | under 5 minutes | sequential per-region steps | parallelize independent regions |

The budgets are the team's stated pipeline budget (commonly 10-15 minutes for a PR pipeline)
broken into parts; when a phase's p95 crosses its budget for two consecutive weeks, that phase
gets a dedicated fix, the same way a burn-rate alert gets an owner.

### 2.2 Dependency caching: correct keys beat big caches

Four rules, in order of importance:

1. **Key on the lockfile hash.** The cache is valid exactly when the lockfile is unchanged.
   Any other key design lies eventually; the lockfile is the cache's definition of truth.
2. **Scope per tool and per runner OS.** Module trees contain native binaries; a Linux cache
   restored on macOS silently corrupts. Include the runner OS in the key even when the team is
   single-platform today, because the cache outlives the team's current machine inventory.
3. **Fallback keys are for toolchains, not for dependencies.** A `restore-keys` prefix match
   that hits means you build with a stale dependency tree while believing the lockfile. The
   paired discipline that makes fallbacks safe is a resolver that refuses drift: `npm ci` and
   `uv sync --frozen` fail loudly when the installed tree disagrees with the lockfile, which is
   exactly why the annotated pipelines run them every time even with a warm cache.
4. **Caches are not storage.** They vanish (LRU eviction, per-repo size ceilings on hosted
   runners), they are branch-scoped, and nothing must exist only in them.

Annotated snippets:

```yaml
# Node: setup-node's npm cache is keyed on the package-lock.json hashes.
- uses: actions/setup-node@v4
  with:
    node-version: "20"
    cache: npm
    # effective key: node-${{ runner.os }}-${{ hashFiles('**/package-lock.json') }}
    # lockfile unchanged -> install drops to seconds; lockfile changed -> full
    # install once, and the new cache replaces the old under the same key family.
- run: npm ci
  # still runs on every run: cheap with a warm cache, and it is the step that
  # FAILS loudly if the installed tree and the lockfile disagree.
```

```yaml
# Python with uv: cache the package store, never the virtualenv.
- uses: astral-sh/setup-uv@v5
  with:
    enable-cache: true
    # default key includes pyproject.toml + uv.lock hashes, scoped to runner OS
- run: uv sync --frozen
  # --frozen refuses to re-resolve: CI can never quietly upgrade a transitive
  # dependency because the lockfile went stale.
```

The trap this avoids: caching `node_modules` or the virtualenv itself between jobs. One job's
stale dependency shadows another's fresh lockfile, tests pass against the wrong tree, and the
failure shows up days later in production as a version nobody can reproduce. Cache the package
store (content-addressed, lockfile-keyed); install from it fresh (drift-checking).

### 2.3 Test sharding: balance the slowest shard, not the count

Wall clock for a sharded suite is the slowest shard. That single sentence is the whole design
brief, and the arithmetic shows why count-based splitting underperforms:

```text
Total suite: 200 tests, 24 minutes serial.
Count split by 4:      [50, 50, 50, 50] tests -> wall clock 11m
                       (one shard holds the 90-second integration test and
                       the slow import graph; the other three idle at 3m).
Time split by 4, using durations from the previous run (pytest-split):
                       [83, 41, 44, 32] tests -> wall clock ~6m 10s.
The slowest shard defines the job duration; count-balancing leaves the
matrix's wall clock hostage to one shard's shape.
```

The mechanism that makes time-splitting work is the duration loop: the suite records per-test
durations (`.test_durations` for pytest-split, JUnit timing reports for Jest), the pipeline
uploads that file as evidence (both annotated pipelines in section 1 do), and the next run
divides by observed time instead of test count. Each run shards better than the last, and the
loop self-corrects after slow tests are added or removed.

```yaml
# Jest: file-level sharding approximates time when files are uniform.
- run: npm test -- --shard=${{ matrix.shard }}/4
# one heavy file still dominates its shard: split the file or move it to the
# merge-queue suite where wall clock matters less.
```

Four caveats that decide whether sharding works at all:

1. **Independence.** Shards must not share ports, fixed database names, or temp directories;
   give each shard a namespace suffix derived from the shard index.
2. **Coverage merge.** Per-shard coverage is meaningless alone; merge it (the JS pipeline's
   `report` job) or the gate reads a fragment and lies.
3. **Flaky evidence is shard-shaped.** A flaky test fails whichever shard ran it, so the same
   flake moves between jobs; quarantine decisions need the merged JUnit view, not per-shard
   impressions.
4. **Random order.** Run tests in a randomized but recorded order (seed in the JUnit report);
   pass-only-in-one-order tests are coupling bugs that sharding would otherwise mask.

### 2.4 Docker layer caching: order, mounts, backend

Three levers, in the order they pay off:

**Layer order.** Layers that change together sit together; layers that never change sit above;
source sits last because it changes every commit.

```dockerfile
# Order is the cache: this deps stage only rebuilds when the lockfile changes,
# so every code-only commit reuses it and skips the full dependency install.
FROM node:20-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:20-slim AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:20-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/dist ./dist
COPY --from=deps /app/node_modules ./node_modules
# production tree copied, not rebuilt: the runtime image cannot drift from
# the dependency set that was actually tested.
USER node
```

**Cache mounts.** BuildKit cache mounts keep package stores across builds even when the layer
itself must rebuild (because the lockfile changed):

```dockerfile
RUN --mount=type=cache,target=/root/.npm npm ci
RUN --mount=type=cache,target=/root/.cache/uv uv sync --frozen
```

**Cache backend.** Where the CI build pulls its layers from:

| Backend | Scope | Trade-off | Use when |
|---|---|---|---|
| `type=gha` | per branch, hosted-runner cache pool | zero setup, size-limited, invisible to other CI | default for PR and main builds |
| `type=registry` | any builder that can pull | shared across branches and merge queues, needs pull credentials, storage cost | merge queues, self-hosted runners, multi-pipeline builds |
| none | fresh every time | honest but slow; use deliberately | release-tagged builds that must not inherit anything (section 3.4) |

### 2.5 What not to cache

| Candidate | Why it bites | Do instead |
|---|---|---|
| `node_modules` passed between jobs | lockfile drift, native binaries, job-local paths | warm package store + fresh `npm ci` per job |
| `COPY . .` as the first layer | every source change invalidates everything below | copy manifests first, source last |
| Test fixture snapshots | silently stale, tests assert against yesterday's data | seed programmatically per shard, per run |
| Caches shared into release-branch builds | provenance ambiguity: which inputs produced the release? | release builds use fresh or branch-scoped keys |
| Credentials in caches | caches are readable by anything that can start a workflow | secrets live in the secret store (section 4) |

### 2.6 Keeping the pipeline honest about time

- A weekly report reads the CI API and posts the ten slowest steps and the ten most-failing
  steps; the slow list gets levers from this section, the failing list gets quarantines or
  fixes, and both lists are reviewed in the same meeting so speed and stability trade off
  visibly.
- `cancel-in-progress` on pull requests stops superseded runs from queueing behind each other;
  main runs never cancel, because their artifacts are the release candidates.
- Bigger runners versus sharding: a 2x runner halves one job's time; sharding cuts the longest
  of N shards. A pipeline dominated by one shard needs sharding; a pipeline of uniform shards
  bound by CPU can go either way. Measure before buying either.
- The pipeline budget is written down and compared to p95 like an SLO, with the same mechanics
  (windows, burn, owner): the observability reference's SLO design (section 6 there) applies
  unchanged to pipeline duration.

## 3. Artifact discipline and promotion

### 3.1 Immutable, versioned, content-addressed

Three words carry precise meanings, and confusing them is the root of most "which build is
running where" incidents:

- **Version** is the human-facing label (`1.4.2`): chosen by the release process, quoted in
  changelogs and tickets. Useful for humans, useless as a deploy reference, because tags can be
  moved and names can be reused.
- **Digest** is the content identity (`sha256:...`): computed by the registry from the artifact
  bytes. Two artifacts with the same digest are bit-for-bit identical; there is no "same digest,
  different content".
- **Immutability** is the registry policy that refuses to overwrite a digest or version tag.
  Without it, rollback math is built on sand: "redeploy yesterday's tag" can deploy today's
  bytes.

The rule that falls out (R-SHP-03): deploys, rollbacks, and release records reference digests;
humans quote versions; the pipeline maintains the mapping between them. The release record row
looks like:

| Field | Example | Written by |
|---|---|---|
| commit | `9c41abf` | build job |
| digest | `sha256:3f8c9a...` (full value recorded) | build job |
| checksum | `SHA256SUMS` file next to the artifact | release packaging |
| pipeline run | link to the exact run | CI |
| version (if tagged) | `1.4.2` | release automation (section 6) |

### 3.2 One build, many deploys: promotion by digest

Promotion means the same digest appears in the next environment. Nothing is rebuilt, retagged,
or resolved:

```yaml
# .github/workflows/deploy-prod.yml
# Consumes the digest that staging soaked. Rebuilds nothing.
on:
  workflow_dispatch:
    inputs:
      digest:
        description: "digest promoted from staging, e.g. sha256:3f8c9a1d54b2e6f7a8c9d0e1f2a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5"
        required: true
      commit:
        description: "commit the artifact was built from, for the release record"
        required: true
jobs:
  promote:
    environment: production       # approvers and change-window rules live here
    steps:
      - uses: actions/checkout@v4
      - run: ./scripts/deploy.py --image "$IMAGE@${{ inputs.digest }}" --env production
      # The digest form pins content, not a moving tag: even if a tag is
      # force-pushed between staging and prod, prod deploys staging's bytes.
      - run: ./scripts/record-release.py --digest "${{ inputs.digest }}" \
             --commit "${{ inputs.commit }}" --env production
      # The release record is written by the pipeline at deploy time, not
      # reconstructed by hand afterwards from memory.
```

What promotion is not, stated precisely because each mistake is common:

- **Not a rebuild with production variables.** Rebuilding "the same code" for prod produces
  different bytes (section 3.3): untested, unmapped, unrolled-back.
- **Not retagging.** Adding `latest` or `prod` aliases after the fact is fine for readability;
  deploying by alias is not, because an alias resolves at pull time and can change between two
  pods of the same deployment.
- **Not "the same commit".** Commit identity does not imply artifact identity; only the digest
  does.

### 3.3 Rebuild per environment: the classic anti-pattern

The failure looks like diligence: a build step inside each environment's deploy job, "so prod
gets prod-tuned builds". What it actually produces:

```yaml
# BAD: each environment builds its own bytes
deploy-prod:
  steps:
    - run: |
        docker build \
          --build-arg ENV=prod \
          --build-arg API_URL=https://api.example.internal \
          -t "$IMAGE:prod" .
        docker push "$IMAGE:prod"
    # staging tested :staging, prod runs :prod. Different base image resolution,
    # different dependency resolution times, different VCS state baked in.
    # Nothing that was validated is what ships.
```

Sources of the nondeterminism, each individually enough to break the promise: floating base
image tags resolved at build time, package managers resolving "latest compatible" versions,
build timestamps and git state baked into metadata, architecture differences between the
machine that tested and the machine that built. Consequences: staging validated bytes that
prod never runs; the rollback target is ambiguous ("previous build of what, exactly?");
provenance and SBOMs attach to builds that may never be the deployed ones.

The fix is structural, not a patch: build once per commit (PR builds compile, main publishes),
every environment deploys that digest, and environment differences live in runtime
configuration injected at deploy time (section 7), never baked into the artifact.

### 3.4 The traceability bundle

The digest identifies; the bundle proves. Attached at build or promotion time:

| Piece | Answers | Consumer |
|---|---|---|
| Checksum file | is the artifact intact in transit and storage? | deploy scripts, auditors |
| SBOM | which packages and versions are inside this build? | security triage, license review |
| Provenance attestation | which commit, builder, and inputs produced this digest? | incident response, compliance |
| Test evidence link | which pipeline run validated this digest? | release approval, postmortems |

The bundle pays for itself the first time someone asks, mid-incident, "what is actually running
in prod-eu?" and the answer is a lookup instead of a guess.

### 3.5 Registry hygiene

| Practice | Setting | Why |
|---|---|---|
| Immutable tags | enforced at the registry | retagging silently breaks rollback math |
| Retention: promoted digests | keep 90 days minimum | rollback may need weeks-old digests |
| Retention: per-commit digests | prune after 14 days if never promoted | per-commit volume is noise, not history |
| Re-scan on promotion | policy gate at prod deploy | CVEs disclosed since the staging soak get caught |
| One namespace per service | naming convention | limits the blast radius of a leaked push token |

## 4. Secrets in CI

A pipeline is a program that runs with production credentials on untrusted input (pull
requests) operated by part-time adversaries (everyone under deadline pressure). This section
covers the threat model, the OIDC pattern that removes stored cloud keys, least-privilege
token design, and the annotated mistakes that cover the ways credentials actually leak.

### 4.1 What a pipeline secret is up against

Four leak paths account for nearly everything:

1. **Logs.** `echo`, verbose debug flags, stack traces that dump the environment, `set -x` in
   shell scripts. A secret that reaches a log is a secret that a retention policy now archives
   for a year.
2. **Fork pull requests.** Workflows that expose secrets to code from a fork run attacker
   input with house credentials (4.5).
3. **Third-party actions.** An action referenced by a floating tag is code you run with your
   token that someone else can replace at any time. Pin by commit SHA.
4. **Over-broad long-lived tokens.** One classic full-scope personal access token reused in
   twenty workflows turns any of them into a repo-and-org compromise.

The design rule underneath all four: **every secret is short-lived, scoped, and pinned by
construction.** Rotation is a cleanup activity, not the control; a leaked key that expires in
15 minutes is an event, a leaked key that expires next year is an incident.

### 4.2 OIDC to cloud providers: credentials with a lifetime of minutes

The pattern: the CI job mints a signed token asserting exactly where it came from, the cloud
validates it against a role trust policy, and returns temporary credentials that expire within
the job. Nothing is stored; nothing needs rotation.

```text
runner starts the deploy job
   |
   v
CI mints an OIDC token
     issuer:      the CI provider's token endpoint
     audience:    a value you chose, e.g. "sts.amazonaws.com"
     subject:     repo:your-org/your-repo:environment:staging
     (claims bind repository, ref or environment, and workflow file)
   |
   v
cloud STS validates issuer + audience + subject against the role's trust policy
   |
   v
STS returns temporary credentials (minutes to an hour; you choose the cap)
   |
   v
job uses them; they expire; nothing was stored anywhere
```

```yaml
# The annotated good case (the Python pipeline in 1.5 uses exactly this).
deploy-staging:
  environment: staging              # part of the trusted subject claim
  permissions:
    id-token: write                 # allow minting the OIDC token
    contents: read
  steps:
    - uses: aws-actions/configure-aws-credentials@v4
      with:
        role-to-assume: arn:aws:iam::123456789012:role/ci-inventory-deploy-staging
        aws-region: eu-central-1
        role-duration-seconds: 900  # 15 minutes: shorter than the job, on purpose
    - run: aws sts get-caller-identity
      # log who we are: the first line of the deploy's audit trail
```

The other half lives in the cloud, in the role's trust policy:

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": { "Federated": "arn:aws:iam::123456789012:oidc-provider/token.actions.example.com" },
    "Action": "sts:AssumeRoleWithWebIdentity",
    "Condition": {
      "StringEquals": {
        "token.actions.example.com:aud": "sts.amazonaws.com",
        "token.actions.example.com:sub": "repo:your-org/your-repo:environment:staging"
      }
    }
  }]
}
```

Rules that make OIDC safe rather than merely modern:

1. **Pin the subject claim tightly**: repository plus branch-or-environment, and where the
   platform supports it, the workflow file. A trust policy that accepts "any workflow in this
   repo" trusts every future workflow too, including the careless one added next quarter.
2. **One role per pipeline per environment.** The staging deploy role cannot read prod
   resources; the blast radius of a compromised staging run is staging.
3. **Cap the session shorter than the job.** If credentials outlive the job, the leak window
   outlives the job too.
4. **The same pattern exists everywhere**: GCP workload identity federation and Azure
   federated credentials are the same shape with different claim syntax; the source research
   in `../sources/devops-repos.md` covers the platform-level specifics.

### 4.3 Least-privilege workflow tokens

| Task | Token | Scope | Lifetime |
|---|---|---|---|
| Read the repo, run checks | `GITHUB_TOKEN` with `contents: read` | this repo, this run | the run |
| Push to the registry | registry token, `packages: write` on one namespace | one namespace | 90 days, rotated by automation |
| Deploy to cloud | OIDC role session (4.2) | one role, one environment | 15 minutes |
| Clone another private repo | fine-grained PAT or deploy key, read-only | that repo | 90 days |
| Admin operations | none. No pipeline needs admin | n/a | n/a |

Design rules:

- **Default deny, job-level allow.** Set `permissions: contents: read` at the workflow top and
  elevate only in the jobs that need it (both annotated pipelines do this). A compromised early
  step then holds a read-only token, not the keys to the repo.
- **`GITHUB_TOKEN` over PAT wherever possible.** The built-in token is scoped to the run and
  revokes itself; a personal access token is forever and shared across workflows.
- **Fine-grained PATs, when unavoidable**: single purpose, minimum repos, expiry under a year,
  secret scanning and push protection on so it cannot be accidentally committed anyway.
- **Deploy keys read-only** where pull suffices; write deploy keys only for repos that need
  pushes from CI, and count them: each one is a standing grant.

### 4.4 One workflow, five mistakes

The five highest-frequency secret mistakes, in a single annotated bad file:

```yaml
# BAD: five independent mistakes, all common, all in production somewhere
name: deploy
on: [push, pull_request_target]        # (1) pull_request_target runs with repo secrets
                                       #     reachable from attacker-controlled PRs
permissions: write-all                 # (2) the token can do everything, everywhere
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          ref: ${{ github.event.pull_request.head.sha }}   # (3) attacker's code plus secrets
      - run: echo "deploying with $AWS_ACCESS_KEY_ID"      # (4) secret into logs, forever
      - uses: some-vendor/deploy-action@master             # (5) floating tag: supply-chain
        env:                                               #     remote code execution by edit
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_KEY }}        # root cause: long-lived keys exist
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET }} # to leak in the first place
```

The fixed version removes the root cause rather than patching symptoms:

```yaml
# FIXED: no stored cloud keys, no fork surface, minimal token, pinned action
name: deploy
on:
  push:
    branches: [main]
permissions:
  contents: read
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    permissions:
      id-token: write
      contents: read
    steps:
      - uses: actions/checkout@v4
      - uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: arn:aws:iam::123456789012:role/ci-deploy-production
          aws-region: eu-central-1
          role-duration-seconds: 900
      - uses: some-vendor/deploy-action@1a2b3c4d5e6f708192a3b4c5d6e7f8091a2b3c4d  # pinned SHA
```

### 4.5 Fork pull requests: what secrets may never see

| Event | Secrets available | Checkout context | Use for |
|---|---|---|---|
| `pull_request` | none | merge preview of the PR | tests, lint, builds of untrusted code |
| `pull_request_target` | yes (repo secrets) | base repo by default; PR head only if you ask | label-gated privileged runs, maintainer-tested only |
| `workflow_run` | yes, but a separate run | decided by that run | safe escalation: PR run reports, main-repo run acts |

The rule: **untrusted code never evaluates in a context that holds secrets.** When a
privileged step must react to a PR, split it: the untrusted job computes a result, the trusted
job consumes it, and the trusted job treats that result as attacker-controlled data (never as
a command, never interpolated into a shell line without quoting and validation). `set -x` and
`-vv` flags stay off in any step that can touch secrets; masking prevents deliberate echoes
from printing plaintext in well-behaved runners, but a process argument list can still leak
through the runner's own logs, which is why "do not put the secret in the command line" is a
rule and not a suggestion.

### 4.6 Secret hygiene checklist

| # | Verify that | How |
|---|---|---|
| 1 | Workflow-level permission is read-only by default | read the top `permissions:` block of every workflow |
| 2 | No `pull_request_target` workflow checks out PR head before gating | review triggers; label-gate + maintainer review if privileged |
| 3 | Third-party actions are pinned to full commit SHAs | grep workflow files for `uses:` lines ending in a tag or branch |
| 4 | No long-lived cloud keys in repository secrets | list secrets; anything named like `AWS_*`, `*_KEY` without OIDC is a finding |
| 5 | Push protection and secret scanning are on | repo security settings |
| 6 | `set -x` / verbose debug is off in steps that touch secrets | script review; run a canary secret and search the logs |
| 7 | OIDC trust policies pin repo + environment, not just org | read the cloud-side trust policy |
| 8 | Leaked-secret drill works: revoke and rotate one test credential on schedule | do it quarterly in a game day |

## 5. Branching and merge strategy

### 5.1 Two families

The branching model decides where changes wait for release, and that single decision shapes
pipeline design, flag usage, rollback speed, and review latency. Either changes integrate early
and release mechanics absorb the risk (trunk-based), or branches hold changes until a release
moment arrives (long-lived flow). A large share of failures attributed to "CI problems" are
branching-model problems: a branch that lives three weeks runs a pipeline that proves
three-week-old code against a main that has moved, and the surprise at merge time is scheduled,
not accidental.

### 5.2 Trunk-based development, annotated

```text
main  A---B---C---D---E---F---G---H     every commit releasable; releases cut by tag
       \         \             /
        f1 (2h)   f2 (1d)      f3 (3h)  short-lived branches, one concern each

incomplete work hides behind flags: the flag ships in main with its owner and
removal ticket created the same day the flag is created (release.md, section 2).
```

The mechanics that make it hold:

- **Branch lifetime is bounded** (hours to two days). A branch older than that is two features
  arguing with each other; split it.
- **The merge queue serializes integration.** A pull request joins the queue; the queue builds
  a synthetic branch containing the PR plus current main; the full pipeline runs against that;
  green merges instantly, red ejects the PR and requeues after rebase. Without a queue,
  "main is always green" becomes "main was green when each PR started".
- **Required checks on main** (R-SHP-12) make the queue's verdict binding for everyone.
- **Releases are cut by tag from main**, which makes "deploy what main says" a mechanical
  fact; there is no release branch whose state requires explanation.

Trunk-based development without flags is trunk-based theater: the bounded branch lifetime is
what makes flags mandatory, because incomplete work has nowhere else to live.

### 5.3 Release branches, annotated: when they earn their cost

Release branches are justified where versions are shipped to environments you do not control
and must be supported in parallel: mobile app stores, on-prem appliances, customer-pinned
majors, regulated change windows.

```text
main      A---B---C---D---E---F        integration line; next minor/major grows here
                \
                 release/1.4 ---1.4.1---1.4.2    frozen except cherry-picked fixes
                        (rc1)    (tag)   (tag)

cherry-pick rule: a fix lands on main first, then is cherry-picked to the
release branch. A fix that exists only on the release branch is a divergence
bug factory: the next release/1.4.x silently regresses it.
```

The operating rules that keep a release branch from rotting:

1. **Freeze means freeze.** The release branch takes cherry-picked fixes, reviewed against the
   freeze criteria, not "small" features that felt safe.
2. **The release branch runs the same pipeline.** Its builds produce artifacts by digest like
   any other codeline; a release-branch build that bypasses gates is a manual build with a
   nicer name.
3. **Each supported release branch is a standing cost**: its own green pipeline, its own flag
   states, its own CVE backport queue. Supported-branches count belongs on a dashboard next to
   the number of open flags (section 7.3), because both grow the same way: one "just this once"
   at a time.
4. **Retire on schedule.** When the next minor ships to the same audience, the old branch is
   maintenance-only or dead; a living list of supported branches is written down with dates.

### 5.4 Comparison

| Dimension | Trunk-based | Long-lived flow with release branches |
|---|---|---|
| Integration latency | hours; conflicts surface while cheap | weeks; conflicts surface at merge time |
| Deploy cadence | any commit, continuous | pinned to release train and branch state |
| Incomplete work | hidden behind flags in main | parked on feature branches |
| Parallel versions | only via branches cut from tags | native: supported branches per version |
| Standing costs | flag inventory and hygiene | N green pipelines, merge debt, backports |
| Fails as | flag debt: unremovable flags compound | branch debt: diverged fixes and stale merges |
| Fits | service teams, continuous deployment | versioned products shipped to external install bases |

### 5.5 Merge mechanics

| Mechanism | History shape | Trade-off | Fit |
|---|---|---|---|
| Squash merge | one commit per PR | reverts cleanly as a unit; intra-PR history lost | trunk-based default; pairs with small PRs |
| Merge commit | preserves branch topology | noisy main; reverts carry side effects | integrating release branches, large audited features |
| Rebase | linear, rewritten SHAs | every pushed rebase invalidates running pipelines and shared clones | strict-linear teams with small, fast PRs |

The rollback connection (section 9): trunk-based recovery leans on reverting the squash
commit. That is only boring if PRs are small enough that a revert does not drag half a sprint
with it, which is the quiet reason "keep PRs small" is a resilience rule, not a style rule.

### 5.6 Choosing: a decision list

1. Service team deploying continuously: trunk-based, flags carry risk, merge queue protects
   main.
2. Product shipped to environments you do not control: trunk for development, release branches
   per supported version, cherry-pick discipline as above.
3. Parallel major support (API v1 and v2 live simultaneously): release branches per major;
   budget their standing cost explicitly.
4. "We need release branches to stabilize the build": diagnose before adopting. This sentence
   usually means "our pipeline takes an hour and tests are flaky". Branches do not stabilize
   code; they hide instability from the codeline that needs the fix most.

## 6. Semantic versioning and tagging automation

### 6.1 The contract

A version number is a promise to consumers about what changed. SemVer's promise, compressed:

| Bump | Promise | Consumer action implied |
|---|---|---|
| MAJOR | Breaking: existing integrations may stop working | read the changelog before upgrading; schedule work |
| MINOR | Backward-compatible new capability | upgrade freely; new things are opt-in |
| PATCH | Backward-compatible fix, no new surface | upgrade freely, immediately |
| pre-release (`1.5.0-rc.1`) | not stable; may change or vanish | test environments only |
| build metadata (`1.4.2+build.187`) | ignored in ordering; pure provenance | nothing; it labels, it does not rank |

The promise is only as good as the discipline behind it, which is why the bump is decided by
rules applied to history, not by the mood of whoever cuts the release.

### 6.2 What counts as breaking: the list people get wrong

Removing or renaming anything public is obvious. The ones that actually page people:

1. Changing a default value that consumers silently relied on.
2. Tightening input validation: input accepted yesterday, rejected today.
3. Changing response or error shapes, status codes, or units, even "additively" (strict
   consumers with schema validation break on new fields).
4. Removing or renaming config keys, CLI flags, environment variables, metric names, or log
   fields that someone downstream greps.
5. Raising minimum runtime or dependency versions (consumers pinned to old runtimes cannot
   adopt the release at all).
6. Changing the schema contract, even in ways the database accepts (strict readers break).
7. For infrastructure modules: changing resource names or identifiers, which forces recreate
   on apply even when the diff looks cosmetic.

Anything on this list is a MAJOR bump, and "it usually works" is not a compatibility policy.

### 6.3 Automating the bump: commits to tag to artifact

Version-by-rules tooling (conventional-commit scanners and changeset files are the two
families) turns the release from a ceremony into a pipeline step:

```yaml
# .github/workflows/release.yml - runs on push to main, after CI is green.
release:
  if: github.ref == 'refs/heads/main'
  runs-on: ubuntu-latest
  permissions:
    contents: write          # the only workflow allowed to create tags
  steps:
    - uses: actions/checkout@v4
      with:
        fetch-depth: 0       # tags and full history are the version's input
    - id: version
      run: |
        next=$(./scripts/next-version.sh --from-tags --commits HEAD)
        # next-version.sh classifies commits (feat/fix/breaking) into a SemVer
        # bump; the same classification later renders the changelog, so the tag
        # and the notes can never disagree about what the release contains.
        echo "version=$next" >> "$GITHUB_OUTPUT"
    - run: |
        git tag -a "v${{ steps.version.outputs.version }}" -m "release ${{ steps.version.outputs.version }}"
        git push origin "v${{ steps.version.outputs.version }}"
      # The tag points at exactly the commit CI just proved. The tag-push
      # workflow (6.4) is what builds and publishes the tagged artifact.
    - run: ./scripts/render-changelog.sh "v${{ steps.version.outputs.version }}"
```

Design notes:

- **One writer.** Exactly one workflow may create version tags (`contents: write` lives here
  and nowhere else), or two automations will eventually fight over a tag.
- **Classification lives in one place.** The commit classifier feeds both the bump decision
  and the changelog; a changelog written by hand diverges from the tag the first busy week.
- **No version numbers in code paths that CI reads.** The version is derived, not declared in
  three places that drift.

### 6.4 Tags, digests, and the release record

The tag-push workflow builds exactly the tagged commit and attaches the bundle (section 3.4):

```yaml
# .github/workflows/on-tag.yml
on:
  push:
    tags: ["v*"]
permissions:
  contents: read
  packages: write
jobs:
  build-release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          ref: ${{ github.ref }}          # the tagged commit, nothing else
      - run: ./scripts/build-release.sh "${{ github.ref_name }}"
      - run: sha256sum dist/* > dist/SHA256SUMS
      - run: |
          docker buildx build --push \
            -t "$IMAGE:${{ github.ref_name }}" -t "$IMAGE:${{ github.sha }}" \
            --provenance=true --sbom=true .
          # version tag for humans, commit tag for traceability, digest for deploys
      - run: ./scripts/record-release.py --version "${{ github.ref_name }}" \
             --commit "${{ github.sha }}" --digest "$(docker buildx imagetools inspect "$IMAGE:${{ github.ref_name }}" --format '{{json .Manifest.Digest}}')"
```

Protective rules:

- **Protected tags.** A moved tag silently invalidates every record, changelog, and rollback
  note citing it; tag creation is restricted to the release workflow, deletion is forbidden.
- **The version is answerable at runtime.** Build metadata or an env-derived version endpoint
  (`/version`) plus one log line at boot means "what version is running" is a lookup, not
  archaeology.
- **Tag and digest are both recorded** (section 3.1): humans quote the tag, machines deploy
  the digest, the release record binds them.

### 6.5 Monorepo and non-semver cases

- **Monorepos**: per-package versions with changesets (a release PR accumulates version bumps
  and notes per changed package, merged when the train leaves) beat one global version for
  anything with external consumers; services-only monorepos can stay on commit-SHA deploys
  with per-service version endpoints.
- **Calendar versioning** (`YY.MM.PP`) fits products with support windows tied to dates, and
  combines cleanly with release branches per supported calendar line.
- **Non-negotiable in every scheme**: the traceability chain commit -> digest -> version
  exists and is written down by automation. The scheme is a naming preference; the chain is a
  discipline.

## 7. Environment parity

### 7.1 Same artifact, same shape, different values

Parity is per-dimension, and dimensions differ in what "identical" means:

| Dimension | Parity means | Enforced by |
|---|---|---|
| Artifact | bit-for-bit identical digest everywhere | digest promotion (section 3.2) |
| Config shape | same keys, same types, same precedence in every environment | config templates per env, diffed in CI |
| Config values | intentionally different | secret/parameter store, never hardcoded |
| Data | never shared; seeded equivalent for tests | seed scripts, anonymized fixtures |
| Infrastructure topology | as close as budget allows | same IaC modules, different sizing |
| Runtime | same major runtime versions | base images shared by build (section 2.4) |

The twlve-factor rule behind the table: configuration lives in the environment and is injected
at deploy or run time; the artifact contains none of it. That is what makes section 3's
"build once, deploy everywhere" possible in the first place.

### 7.2 Injection layers and precedence

| Layer | Who writes it | CI/CD concern |
|---|---|---|
| Plain environment variables | deploy manifests, from config templates | diffed per env; no secrets here |
| Mounted secret files | secret/parameter store at deploy time | referenced by name, resolved by platform |
| Feature flags | flag service, changeable live | owner + expiry per flag (7.3) |
| Build-time args | nobody, ideally | an anti-pattern when used for env-specifics (3.3) |

One precedence order exists and is documented, because the classic parity bug is an env var
resolved from two layers that disagree: staging reads the file layer, prod reads the process
environment, and the same key means different things. The local environment mirrors the same
keys and shapes, even where values differ:

```yaml
# compose.yaml - local parity: the same key names the cluster injects, local values.
services:
  inventory-api:
    image: registry.example.internal/orders/inventory-api@sha256:3f8c9a1d54b2e6f7a8c9d0e1f2a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5
    environment:
      DB_HOST: db                              # same keys as the task definition
      LOG_LEVEL: debug                         # value differs; shape does not
      FEATURE_NEW_PICKING: "false"
    secrets:
      - db_password                            # file-mounted like the cluster mount
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_PASSWORD_FILE: /run/secrets/db_password
secrets:
  db_password:
    file: ./local-secrets/db_password
```

Rules that keep injection honest:

- **Keys are declared in config templates checked into the repo**, one per environment, and
  CI diffs them (7.4); values come from the platform's store at deploy time.
- **Nothing environment-specific is hardcoded in workflow YAML.** A workflow that contains
  `https://staging.example.internal` and a prod twin containing prod's URL is two pipelines
  sharing a bug.
- **Secrets never appear as plain env entries** in any template; a template that references a
  secret by name is auditable, one that inlines it is a leak with extra steps.

### 7.3 Feature flags are config with a lifespan

Flags are configuration that changes at runtime, and they inherit config's failure modes plus
a few of their own. The working rules (mechanics and patterns in `release.md`, section 2):

1. Every flag has an owner, a creation ticket, and a removal ticket created the same day.
2. Every flag has an expiry date; a scheduled query lists flags past expiry, and the answer to
   "can we remove it?" being "someone might still use it" is how flag inventories grow into
   archaeology.
3. Flag state is logged with requests, so an incident can be correlated to a flag value
   instead of a guess.
4. Percentage rollouts bucket on a stable user identifier, never on session, or users meet
   both versions mid-funnel.
5. The flag inventory count is reviewed next to the supported-branch count (5.3): both are
   standing complexity costs that grow one "just this once" at a time.

### 7.4 Drift detection: declared versus live

Drift arrives through console edits, out-of-band hotfixes, manual secret pokes, and config
applied but never declared. Detection is a scheduled comparison, and the fix is social, not
automatic (a job that silently "repairs" drift hides the second source of the drift):

```yaml
# .github/workflows/drift.yml - nightly; opens an issue on any difference.
on:
  schedule:
    - cron: "17 3 * * *"     # fixed minute, off the top-of-hour stampede
permissions:
  contents: read
  issues: write
jobs:
  diff:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        env: [staging, production]
    steps:
      - uses: actions/checkout@v4
      - run: ./scripts/render-config.py --env ${{ matrix.env }} > rendered/
      - run: ./scripts/fetch-live.py --env ${{ matrix.env }} > live/
      - run: diff -ru rendered/ live/ > drift.diff || true
      - run: |
          if [ -s drift.diff ]; then
            gh issue create --title "config drift: ${{ matrix.env }}" -F drift.diff \
              --label drift
          fi
```

Companion checks in the same family:

- **Infrastructure plan as a PR check**: `terraform plan -detailed-exitcode` (or the
  equivalent) runs on PRs touching infra; a nonzero plan delta that nobody declared is drift
  caught before it is real (platform research in `../sources/devops-repos.md`).
- **Schema drift**: a CI step applies migrations to an empty database and compares the result
  to the declared schema; expand/contract discipline lives in `release.md`, section 3.
- **Flag drift**: the flag service's live export is diffed against the declared flag inventory
  (7.3); unknown live flags are findings, not conveniences.

### 7.5 Parity checklist

| # | Verify that | How |
|---|---|---|
| 1 | Staging and prod run the same digest | release record lookup; registry inspection |
| 2 | Config templates exist per env and CI diffs them | drift workflow output; template review |
| 3 | No env-specific values hardcoded in workflows or Dockerfiles | grep for hostnames and URLs outside templates |
| 4 | One documented precedence order for config layers | read the deploy docs; trace one key end to end |
| 5 | Every live flag has owner and removal ticket | flag inventory query against the tracker |
| 6 | Local dev uses the same key names and digest-tagged images | compose file review; boot it fresh |
| 7 | Drift job runs nightly and has opened real issues | issue history; silence means it is broken, not that drift stopped |
| 8 | Seed data path exists for every environment the test suite touches | fresh staging boot from scripts only |

## 8. Deployment patterns compared

### 8.1 The four patterns at a glance

| | Recreate | Rolling | Blue-green | Canary |
|---|---|---|---|---|
| Mechanism | stop old, start new | replace instances in batches | two full environments, router switches | small traffic share on new, grows |
| Downtime | yes | no if capacity is kept | none at switch | none |
| Extra resources | none | one extra batch | roughly 2x, transient | small share, grows to 1x |
| Rollback speed | slow: full redeploy | fast per batch; full pass to revert | instant router flip back | instant: weights to zero |
| Blast radius | all users at once | batch-sized during pass | all-or-nothing after switch | smallest, grows with exposure |
| Mixed versions in traffic | never | yes, during each pass | only before/after switch moments | yes, for the whole rollout |
| Complexity | lowest | low | medium: router, warm-up, soak | high: weighted routing + metric gates |
| Best for | internal tools, batch, maintenance windows | default for stateless services | releases needing a full soak, expensive warm-up | high-traffic services with SLOs |

The operational step-by-step runs for blue-green, canary, and rolling are workflows 3-5 in
`../workflows/deployment-workflows.md`; this section is the comparison layer, and section 9 is
the rollback layer.

### 8.2 Recreate

Stop the old version, start the new one. The downtime is the feature: it is honest, it is
simple, and for tools used inside working hours or batch jobs between runs, it is the cheapest
correct answer. The failure mode is choosing it for user-facing services and then discovering
the downtime policy during an incident.

```yaml
# compose-style recreate: scale to zero, start the new digest
- run: ./scripts/deploy.py --image "$IMAGE@$DIGEST" --env staging --mode recreate
  # the script stops the old task set, then starts the new one; downtime equals
  # boot time, which is why boot time belongs in the pipeline's measurements
```

### 8.3 Rolling

Replace instances in batches, keeping capacity above threshold throughout. The two numbers
define everything:

```yaml
strategy:
  type: Rolling
  rollingUpdate:
    maxUnavailable: 0     # never dip below desired capacity: slower, user-safe
    maxSurge: 1           # create one extra pod per pass; effective batch is
                          # surge + unavailable, and min capacity is guaranteed
```

- `maxUnavailable: 0` keeps user-facing capacity whole and pays in time; a nonzero value
  trades availability for speed, which is a decision, not a default.
- Readiness probes are the correctness condition: a batch is "done" when new pods report
  ready, so a probe that lies makes the rollout lie.
- Mixed versions serve traffic throughout; schema compatibility (9.1) is mandatory, not
  advisory.

### 8.4 Blue-green

Run the new version as a full second environment, verify it, then switch the router once:

```yaml
# switch step: green was deployed, warmed, and smoked; one atomic field changes
- run: |
    kubectl patch ingress inventory-api -n orders --type merge \
      -p '{"spec":{"rules":[{"http":[{"paths":[{"backend":{"service":{"name":"inventory-green", "port":{"number":80}}}}]}]}}]}'
    # the router now points at green. Blue stays warm for one full traffic
    # cycle: it is the rollback target until green has soaked (section 9.3).
```

The caveat that shapes real systems: green was never tested with real traffic, so the switch
is a bet on soak quality. The common hardening is a hybrid: route 1-5 percent to green before
the full switch, which is blue-green with a canary step bolted on, and it converts the biggest
bet into the smallest one.

### 8.5 Canary

Route a small share to the new version, watch the numbers, grow or kill:

```yaml
# exposure grows only while the metric gate stays green; gate design (which
# metrics, which thresholds, which window) is the observability reference's
# canary section, and workflow 4 operationalizes it end to end.
- run: ./scripts/traffic-weights.py --stable 95 --canary 5
- run: ./scripts/await-gate.py --slo checkout-availability --window 10m
- run: ./scripts/traffic-weights.py --stable 75 --canary 25
- run: ./scripts/await-gate.py --slo checkout-availability --window 10m
- run: ./scripts/traffic-weights.py --stable 0  --canary 100
```

Canary's cost is the gate: without real SLOs and burn-rate alerts, "canary" degrades to
"timed exposure", which is blue-green with extra steps and no evidence. The automated rollback
criteria (R-SHP-31, workflow 4) are what make canary safer than its alternatives rather than
merely fancier.

### 8.6 Choosing

1. Internal tool, batch job, or a service with an honest maintenance window: recreate.
2. Stateless service, ordinary release, no weighted routing available: rolling.
3. Release needs a full-environment soak (expensive warm-up, cache priming, certification):
   blue-green, hardened with the small-canary step.
4. High-traffic service with working SLOs and weighted routing: canary, with automated
   rollback criteria.
5. The schema coupling rule cuts across all four: every pattern that serves old and new code
   simultaneously (rolling, canary, and blue-green around the switch moment) requires the
   schema to be backward-compatible at every instant during the rollout (expand/contract,
   `release.md` section 3). A breaking migration turns any of these patterns into a mixed-
   version outage by construction.

## 9. Rollback mechanics per pattern

Rollback is the deploy pattern run backwards, and each pattern runs backwards differently. The
decision to roll back (versus mitigate or fix forward) belongs to the decision tree in
`release.md`, section 1; the full operational exercises are workflows 3-5 in
`../workflows/deployment-workflows.md`. This section is the mechanics layer: what actually
moves when you pull the lever, what each lever assumes, and runbook snippets annotated for the
3 a.m. reader.

### 9.1 What every rollback assumes

Five preconditions; a rollback runbook that skips them is a wish with steps:

1. **The previous digest still exists.** Registry retention (3.5) is part of rollback design;
   "redeploy yesterday's version" fails silently when retention pruned it this morning.
2. **The schema still accepts the old code.** If a migration is live that the previous version
   cannot run against, code rollback is off the table until contract is restored
   (expand/contract, `release.md` section 3). This is why migrations ship expand-first.
3. **Config and flags reverse independently of code.** A rollback that also needs three config
   edits in the console is three rollbacks pretending to be one.
4. **The command is rehearsed.** One staging rollback drill per release cycle (R-SHP-29);
   the drill, not the runbook, is the verification.
5. **The trigger is pre-agreed.** Burn-rate alerts and the decision tree define "when", so the
   debate happens before the incident, not during it.

### 9.2 Rolling rollback

```bash
# 1. Confirm what is running and what came before; say it out loud to the room.
kubectl rollout history deployment/inventory-api -n orders

# 2. Undo one revision. The pipeline-built artifact is what revision N-1 points
#    at: no rebuild happens, no registry resolution, just previous bytes.
kubectl rollout undo deployment/inventory-api -n orders
#    or, to a known-good revision recorded in the release history:
kubectl rollout undo deployment/inventory-api -n orders --to-revision=3

# 3. Watch it converge; this exits 0 only when every pod reports Ready.
kubectl rollout status deployment/inventory-api -n orders --timeout=120s

# 4. Watch the burn rate return under threshold before declaring recovery;
#    the alert that fired is the same chart that proves the fix worked.
```

Mechanics and traps:

- `revisionHistoryLimit` must be at least 5, or `undo` has nothing to undo; this is a
  deploy-time setting, checked in the same review that checks probes.
- Rollback reverses code only. The schema and the flags stay where they are; if the incident
  involves either, they are separate levers (flag kill switch, migration contract) pulled
  separately.
- If the failure is config-origin (bad value rolled with the release), rolling back code
  re-introduces nothing: the config lever lives in the config store, and the drift job (7.4)
  is how it gets found later.

### 9.3 Blue-green rollback

```bash
# Flip the router back to the still-warm blue environment. Seconds; no pods move.
kubectl patch ingress inventory-api -n orders --type merge \
  -p '{"spec":{"rules":[{"http":[{"paths":[{"backend":{"service":{"name":"inventory-blue", "port":{"number":80}}}}]}]}}]}'

# Confirm green is draining and blue is serving; old connections drain per the
# LB settings, so watch request logs, not just the ingress object.
kubectl get pods -n orders -l app=inventory,slot=blue
```

Mechanics and traps:

- Blue stays warm until green has soaked one full traffic cycle (peak included). Scaling blue
  down immediately after a switch converts rollback into a cold start.
- Both slots share the database, so the schema must be compatible with blue for as long as
  blue can receive traffic; the switch moment is exactly the mixed-version moment (8.6).
- Sticky sessions and long-lived websockets drain on their own schedule; the rollback runbook
  includes the drain time, or "instant" rollback is instant for the router and nothing else.

### 9.4 Canary rollback

```bash
# Shift all weight back to stable. The canary deployment stays up for forensics.
./scripts/traffic-weights.py --stable 100 --canary 0

# Or, for a code-path canary behind a flag, the flag is the rollback:
./scripts/flags.py set new_picking_engine --rollout 0
```

Mechanics and traps:

- The automated rollback criteria (R-SHP-31; workflow 4 operationalizes them) act faster than
  a paged human by design: gate breach for the window means weights revert without waiting
  for the meeting. The runbook above is what the automation runs and what a human runs when
  the automation itself is the suspect.
- Metrics lag traffic; after reverting, wait at least one gate window before declaring the
  error rate restored, and compare like windows (traffic mix differs at 5 percent versus 100
  percent).
- Keep the canary pods up: the forensics value of a still-running bad build outweighs the
  compute, and the postmortem will want its logs and profiles.

### 9.5 Recreate rollback

No warm environment exists, so rollback is a redeploy of the previous digest with the same
downtime as the original deploy. That is not a defect of the runbook; it is the priced-in
property of the pattern (8.2). If that downtime is unacceptable during incidents, that is the
argument for not choosing recreate for that service, revisited calmly in the postmortem
rather than discovered at 3 a.m.

### 9.6 When rollback is the wrong first move

Data corruption or wrong writes outranks availability (R-SHP-30): stop writes first
(maintenance mode, feature kill switch, paused queue), then choose. Two specific traps:

1. **Rolling back code under a newer schema** can widen damage: old code writing through a
   contract that has since expanded, or reading columns a migration backfilled. If schema
   moved, restore contract before bytes.
2. **Rolling back to "fix" data** never fixes data; it only stops new damage. Repair is a
   forward task with its own migration, tested against a copy first.

The full branching logic, including the "no rollback path" branch (mitigate, fix forward, and
record the gap), is `release.md` section 1; this file does not duplicate it.

### 9.7 Post-rollback verification and the record

| Step | Evidence |
|---|---|
| Smoke suite green against the restored version | pipeline run or script output |
| Burn rate under threshold for twice the gate window | alert dashboard, not vibes |
| Config and flag state consistent with the restored code | flag export, config diff |
| Release record updated: digest rolled to, trigger, decider, time | release tooling, same record as the deploy |
| Follow-up ticket exists for the underlying defect | tracker link in the incident timeline |

The record closes the loop that section 3 opened: the same release-record row that says "what
is running" now says "what ran, what went wrong, what we rolled back to", and the postmortem
starts from evidence instead of reconstruction.

## 10. Pipeline anti-pattern gallery

Ten failures that recur across teams and stacks. Each entry names the symptom, the root cause,
a minimal bad snippet, the fix, and the prevention that keeps it dead. Most are distortions of
a rule already in the catalog; the rule reference is given so the fix is normative, not
aesthetic.

### 10.1 The escape hatch that becomes the highway

**Symptom.** Pipeline is "green" but production keeps getting surprises the pipeline was
supposed to catch.

**Root cause.** Someone added a bypass under deadline pressure; bypasses are never removed,
only inherited.

```yaml
# BAD: red is now a suggestion
steps:
  - run: npm test -- --bail=false || true     # test failures exit 0
  - run: npm run lint -- --quiet || echo "lint issues, moving on"
continue-on-error: true                       # nothing here can fail anymore
```

**Fix.**

```yaml
steps:
  - run: npm test
  - run: npm run lint
# no continue-on-error anywhere in the file; failures fail
```

**Prevention.** Grep the CI directory for `continue-on-error` and `|| true` in review; both
are release-blocker findings (R-SHP-11). A temporary bypass gets a written exception with an
owner and an expiry, exactly like a rule exception.

### 10.2 Red means retry

**Symptom.** Someone re-runs failed jobs until green and merges; the same tests fail again
next week.

**Root cause.** Flaky tests treated as noise to re-roll instead of defects to quarantine and
fix; the pipeline learns that red is temporary.

```yaml
# BAD: re-roll until the dice land right
- run: npm test || npm test || npm test   # green by exhaustion
```

**Fix.**

```yaml
- run: npm test --reporter=junit --outputFile=junit.xml
# red stays red; the flaky test goes to a quarantine list with an owner and
# a fix deadline, reviewed weekly with the slow-steps report (2.6)
```

**Prevention.** Re-run buttons exist for infrastructure faults, not test faults; the flaky
list with owners is the mechanism (R-SHP-13 verification). A suite with a standing 2 percent
flake rate produces a merge gate that is 2 percent random, which is worse than slower tests.

### 10.3 The always-latest deploy

**Symptom.** Nobody can say which build is running; rollback means "deploy whatever the tag
meant yesterday".

**Root cause.** Deploys reference a moving tag because it is one word shorter than a digest.

```yaml
# BAD: the tag is whatever the registry says today
- run: docker pull registry.example.internal/payments/checkout-api:latest
- run: kubectl set image deploy/checkout-api api=registry.example.internal/payments/checkout-api:latest
```

**Fix.**

```yaml
- run: kubectl set image deploy/checkout-api \
    api=registry.example.internal/payments/checkout-api@sha256:3f8c9a1d54b2e6f7a8c9d0e1f2a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5
# digest pins content; the release record (3.1) maps commit, digest, version
```

**Prevention.** Deploy tooling accepts only `name@sha256:...`; a tag argument is a type error
(R-SHP-03). Immutability on the registry (3.5) backs the contract up even against people with
push rights and strong opinions.

### 10.4 The pipeline everyone schedules around

**Symptom.** The pipeline takes 40 minutes; engineers batch changes, bypass on hotfixes, and
review three PRs at once while waiting.

**Root cause.** Sequential stages, count-sharded tests, no caching, no fail-fast; each was
"temporary".

```yaml
# BAD: one job, serial, no cache, everything depends on everything
jobs:
  everything:
    steps:
      - run: pip install -r requirements.txt          # cold every run
      - run: ruff check . && mypy . && pytest && docker build .
      # 40 minutes; a typo costs the author the whole walk
```

**Fix.**

```yaml
jobs:
  lint:   { steps: [- run: ruff check .] }            # fails in 40 seconds
  types:  { steps: [- run: mypy .] }
  test:   { strategy: { matrix: { shard: [1, 2, 3, 4] } },
            steps: [- run: pytest --splits 4 --group ${{ matrix.shard }}] }
  build:  { needs: [lint, types, test], steps: [- run: docker buildx build .] }
```

**Prevention.** The time budget is written down and p95 is compared to it like an SLO (2.1,
2.6, R-SHP-13); slow phases get the levers of section 2 before anyone is allowed to say
"pipeline too slow, skipping" out loud.

### 10.5 Secrets in logs

**Symptom.** Security review finds a database password in a public PR's log output.

**Root cause.** Debug verbosity or an explicit echo inside a step that handles secrets; masking
protects the variable's name, not every way a shell can print it.

```yaml
# BAD: three ways to leak one secret
- run: |
    set -x                                  # traces every command, with expansions
    echo "connecting as $DB_USER / $DB_PASS"
    ./scripts/migrate.sh --password "$DB_PASS" --verbose
    # the argument list lands in the runner's own logs too
```

**Fix.**

```yaml
- run: ./scripts/migrate.sh --password-file "$DB_PASS_FILE"
env:
  DB_PASS_FILE: /run/secrets/db_password    # file-mounted; the secret never
                                            # appears in argv or in a shell trace
```

**Prevention.** No `set -x` or `-vv` in steps that can touch secrets (4.4, 4.5); secrets move
by file reference, not by argument or interpolation; a canary secret drill (11.6) proves the
logs stay clean; leaked values are rotated immediately and the log backend is told which
retention to purge.

### 10.6 The fork-PR keyhole

**Symptom.** A drive-by pull request from a fork triggers a workflow that runs with repo
secrets, and the "test" in it exfiltrates them.

**Root cause.** `pull_request_target` combined with checking out the PR head: the event
carries secrets and the code is attacker-controlled.

```yaml
# BAD: attacker code executes in a privileged context
on: pull_request_target
jobs:
  build:
    steps:
      - uses: actions/checkout@v4
        with:
          ref: ${{ github.event.pull_request.head.sha }}   # attacker's commit
      - run: make secrets-build                            # repo secrets present
```

**Fix.**

```yaml
# untrusted code runs in the secretless event
on: pull_request
jobs:
  test:
    steps:
      - uses: actions/checkout@v4          # merge preview, no secrets reachable
      - run: make test
# privileged work happens in a separate workflow that reacts to a result the
# trusted side chose to act on, treating that result as data, never as commands
```

**Prevention.** Any `pull_request_target` in the repo requires a review justification (4.5
table); the default trigger for untrusted contributions is the secretless event; outputs from
untrusted jobs are quoted and validated before they touch a shell in a trusted job.

### 10.7 Cache roulette

**Symptom.** Tests pass in CI, fail in staging; staging built with dependencies nobody
declared.

**Root cause.** A fallback cache key restored an older dependency tree, and the build skipped
the step that would have caught the drift.

```yaml
# BAD: prefix fallback + no drift check
- uses: actions/cache@v4
  with:
    path: ~/.m2/repository
    key: maven-${{ hashFiles('**/pom.xml') }}
    restore-keys: maven-            # any maven- cache matches: last month's tree
- run: ./build.sh                   # happily builds the stale tree
```

**Fix.**

```yaml
- run: ./mvnw -B dependency:go-offline   # resolves strictly from the lockfile/poms
# or with a package-manager-native cache keyed on the manifest hashes, plus a
# resolver that refuses drift: npm ci / uv sync --frozen / cargo build --locked
```

**Prevention.** Dependency caches key on the lockfile hash exactly (2.2); fallback keys are
reserved for toolchains; the resolve step runs every time even on a warm cache, because its
job is to refuse drift, not to download.

### 10.8 Console snowflakes

**Symptom.** Staging behaves differently from prod in ways no diff explains; a recreated
environment from IaC is missing "something someone changed in the console in March".

**Root cause.** Configuration edited out-of-band; declared state and live state diverged
silently.

```bash
# BAD: the change that never made it into the repo
# (operator edits the prod config map at 18:47 to "unblock" something;
#  nothing in version control records that this ever happened)
```

**Fix.**

```yaml
# drift job (7.4) compares declared versus live nightly and opens an issue:
- run: ./scripts/render-config.py --env production > rendered/
- run: ./scripts/fetch-live.py --env production > live/
- run: diff -ru rendered/ live/ || gh issue create --title "config drift: production" -F drift.diff
```

**Prevention.** All config changes flow through review (IaC plan as a PR check, 7.4); the
drift job is trusted precisely because it never auto-repairs; console write access to prod
config is restricted to a break-glass role whose uses are logged and reviewed.

### 10.9 The tag race

**Symptom.** Version `1.4.2` in the registry contains different bytes than `1.4.2` in the
release record; one of two workflows won.

**Root cause.** Tag push triggers two builds from slightly different states (a rerun on an
older commit, or tag and main building concurrently), both pushing the same version tag.

```yaml
# BAD: two workflows can both build "v1.4.2"
on: { push: { tags: ["v*"] } }         # workflow A: build and push version tag
on: { push: { branches: ["main"] } }   # workflow B: also pushes tags on release step
```

**Fix.**

```yaml
# one writer: only on-tag builds and pushes version-tagged artifacts (6.3, 6.4)
concurrency:
  group: release-${{ github.ref_name }}
  cancel-in-progress: false
# immutable tags at the registry (3.5) make a second push fail loudly instead
# of silently winning
```

**Prevention.** Exactly one workflow may create version tags and exactly one may push
version-tagged artifacts; protected tags forbid deletion and force-push; the release record
binds version, commit, and digest at build time, so a mismatch is detectable in seconds.

### 10.10 Manual approval as the only test gate

**Symptom.** Deploys to staging require a sign-off, but the pipeline has no real gates before
it; releases are approved by a person reading a diff.

**Root cause.** The organization bought a human gate instead of building the automated ones,
usually because the automated ones were slow or flaky (see 10.4) and a meeting was easier.

```yaml
# BAD: approval replaces verification
deploy-staging:
  environment: staging          # protection rule: 1 reviewer, no checks required
  steps:
    - run: ./scripts/deploy.sh --ref "$SHA" --build-now   # builds at deploy time (10.3 family)
```

**Fix.**

```yaml
deploy-staging:
  environment: staging          # reviewers AND required checks configured
  needs: [lint, test, build]    # gates ran; the digest exists; approval promotes it
  steps:
    - run: ./scripts/deploy.sh --image "$IMAGE@${{ needs.build.outputs.digest }}"
```

**Prevention.** The deploy gate is additive: required checks first (R-SHP-11, R-SHP-12), then
the environment's approvers decide on evidence. An approval without automated gates is a
rubber stamp with a calendar entry; the fix is the pipeline, not more approvers.

## 11. Verification checklist for a new pipeline

"Done" for a new pipeline means every claim below has been demonstrated in the current
repository, with evidence linked from the pipeline's README or the release record. A claim
without evidence is recorded as not-yet-met, not assumed (the N/A honesty rule, section 9 of
the rule catalog, applies verbatim to pipelines).

### 11.1 Anatomy and gates

| # | Verify that | Evidence (how) | Rule |
|---|---|---|---|
| 1 | Every PR runs lint, test, build | open a PR touching code; observe all three run | R-SHP-11 |
| 2 | A deliberate lint failure, test failure, and build failure each block merge | three red-path PRs, three blocks observed | R-SHP-11 |
| 3 | Required checks cannot be bypassed, including by admins | branch protection config read + an admin merge attempt fails | R-SHP-12 |
| 4 | Lint and typecheck run before tests and build | workflow graph; failing-lint PR costs under 2 minutes | R-SHP-13 |
| 5 | Coverage threshold fails the job, not just reports | push a coverage-losing change; observe the gate | 1.2 |
| 6 | No `continue-on-error` or `|| true` anywhere | grep the CI directory; zero hits | 10.1 |
| 7 | Docs-only changes run a reduced path by config, not by label | open a docs-only PR; observe path filter | R-SHP-11 edge case |
| 8 | Every job has a timeout | read the workflow; each job declares `timeout-minutes` | 1.4 |

### 11.2 Speed and caching

| # | Verify that | Evidence (how) | Rule |
|---|---|---|---|
| 1 | PR pipeline p95 is within the stated budget | duration metrics for the last 30 runs | R-SHP-13 |
| 2 | Dependency cache hits when the lockfile is unchanged | second run's install step time | 2.2 |
| 3 | Lockfile change produces a loud failure, not a silent upgrade | commit a drift; observe `npm ci`/`uv sync --frozen` fail | 2.2 |
| 4 | Test shards finish within ~10 percent of each other | matrix job durations after a warm-up run | 2.3 |
| 5 | Shard durations persist across runs and improve balance | compare `.test_durations`-aware runs | 2.3 |
| 6 | Docker build reuses the dependency layer on code-only commits | build log layer cache hits | 2.4 |
| 7 | Superseded PR runs cancel; main runs never do | push twice quickly to a branch; read run list | 1.4 |

### 11.3 Artifacts and secrets

| # | Verify that | Evidence (how) | Rule |
|---|---|---|---|
| 1 | Main's build publishes exactly one digest per commit | registry listing; digest count per commit | R-SHP-03 |
| 2 | Staging deploys the digest, not a tag | deploy logs show `name@sha256:...` | 3.2 |
| 3 | PR builds compile without publishing | registry unchanged after a red and a green PR | 1.4 |
| 4 | SBOM + provenance + checksums attach to release artifacts | artifact bundle inspection | 3.4 |
| 5 | Workflow default permission is read-only; elevation is job-level | top-level and job-level `permissions:` blocks | 4.3 |
| 6 | Cloud deploys use OIDC; no long-lived cloud keys in secrets | secrets list; trust policy read | 4.2 |
| 7 | Third-party actions are pinned to full SHAs | grep `uses:` lines | 4.6 |
| 8 | A canary secret never reaches logs in any step | run the pipeline with a canary value; search logs | 4.5, 11.6 |

### 11.4 Branching, versioning, parity

| # | Verify that | Evidence (how) | Rule |
|---|---|---|---|
| 1 | Branch lifetime rule is written and followed | oldest open branch age versus the stated bound | 5.2 |
| 2 | Merge queue runs the full pipeline on the synthetic merge | queue log; one green merge, one red eject | 5.2 |
| 3 | Exactly one automation may create version tags | workflow inventory; protected tags config | 6.3 |
| 4 | A tag produces an artifact containing that commit's bytes | on-tag run log; release record row | 6.4 |
| 5 | `/version` (or boot log) answers "what is running" | curl the endpoint in staging | 6.4 |
| 6 | Config templates exist per environment and CI diffs them | drift workflow run; rendered diff | 7.4 |
| 7 | Every live flag has an owner and a removal ticket | flag inventory query | 7.3 |
| 8 | A fresh local boot uses the same keys and a digest-tagged image | compose up from clean checkout | 7.5 |

### 11.5 Deploy and rollback

| # | Verify that | Evidence (how) | Rule |
|---|---|---|---|
| 1 | Deploy gate is environment configuration with named approvers | environment settings; one approval flow exercised | 1.2 |
| 2 | Post-deploy smoke test gates the pipeline | red smoke run blocks promotion | 1.4 |
| 3 | The previous digest is retained and reachable | registry retention policy + a lookup | 9.1 |
| 4 | One rollback drill ran in staging this release cycle | drill log with durations | R-SHP-29 |
| 5 | Rollback does not move schema or flags | drill observation: only code moved | 9.2 |
| 6 | Canary rollback criteria are automated in staging | induced gate breach; weights reverted | R-SHP-31 |
| 7 | Release record updates on rollback | record shows rolled-to digest and trigger | 9.7 |

### 11.6 The first-week drills

Five drills, run deliberately in staging, each producing one piece of evidence the checklists
above cite. A new pipeline is not trusted until its failure paths have been walked, not just
its happy path.

1. **Red-path triple.** One PR with a lint failure, one with a failing test, one with a
   broken build. Each must block merge at the right stage, cheaply (1.3 economics observed
   live). Evidence: three run links.
2. **Cold run.** Temporarily disable all caches, run the full pipeline, record the wall clock,
   then re-enable. The delta is the caching investment's value, and it recalibrates the budget
   in 2.1. Evidence: two run links with durations.
3. **Secret canary.** Inject a fake credential value, run the pipeline, search every log and
   artifact for it. One hit is a finding with a fix this week (10.5). Evidence: search output.
4. **Rollback drill.** Deploy a digest to staging, then roll it back using the section 9
   runbook for the chosen pattern. Time it; record what moved and what did not. Evidence:
   drill log.
5. **Canary kill.** Push a change that trips the staging gate deliberately; verify the
   automated rollback criteria revert the weights without a human. Evidence: the gate's
   timeline and the weight-change log.

### 11.7 Where to go next

- Normative obligations and their verification contracts: `rules/release-rule-catalog.md`,
  sections 1-4.
- The operational runs that apply this file's mechanics step by step:
  `workflows/deployment-workflows.md`, workflows 1-5.
- Decision trees, flag patterns, and migration safety that bound the deployment patterns here:
  `references/release.md`.
- Judging a rollout with metrics, SLOs, and burn-rate alerts:
  `references/observability-and-slo-depth.md`.
- Platform-specific research and the pre-launch sweep: `../sources/devops-repos.md` and
  `checklists/103-production-readiness-checklist.md`.

## Appendix A. A third pipeline shape: monorepo with path filters

The two pipelines in section 1 are single-service. Monorepos need one more shape: jobs that
run only what changed, while keeping every property this file established (gates, digests,
promotion, secrets) intact per service.

### A.1 Path-scoped triggers

```yaml
# .github/workflows/ci-orders.yml - only runs when the orders tree changes
on:
  pull_request:
    paths:
      - "services/orders/**"
      - "libs/shared/**"          # shared code is a dependency: changes here
      - ".github/workflows/ci-orders.yml"   # re-prove the pipeline itself
  push:
    branches: [main]
    paths:
      - "services/orders/**"
      - "libs/shared/**"
```

The filter list is itself a dependency declaration, which is why the workflow file's own path
is in it: a change to the pipeline re-proves the service. The failure mode to design against
is the silent skip: a shared-library change that matches no service's filter reaches main
untested. A CI check that maps changed paths to the filter list and fails on orphans closes
that hole.

### A.2 Affected-package computation

Path filters scale badly (a shared lib touched by eight services needs eight filters), so the
next step is computing the affected set:

```bash
# scripts/affected.sh - prints the services affected by the current diff
changed=$(git diff --name-only origin/main...HEAD)
for svc in services/*/; do
  if ./scripts/depends-on.sh "$svc" $changed; then
    echo "${svc#services/}"
  fi
done
# depends-on.sh uses the package graph (import scan or manifest deps); the
# output drives a dynamic matrix in the workflow, so the pipeline runs exactly
# the affected services' gates, no more, no fewer.
```

Rules that keep the dynamic version honest:

- The dependency graph is committed data, regenerated by a check, never hand-curated.
- Unknown is unsafe: if `depends-on.sh` cannot classify a path, the affected set is all
  services, not none.
- Main's push runs every service's gates regardless of the diff, because main's artifacts are
  the release candidates and PR evidence does not transfer.

### A.3 What carries over unchanged

Per service, nothing from this file relaxes: each service still builds one digest per commit,
deploys by digest, promotes through environments, gates deploys on its own environment
configuration, and uses its own OIDC role per environment. What monorepos add is coordination
(the affected set) plus one shared cost to watch: a change to shared libraries now fans out
into N pipelines, which is where the budget arithmetic in Appendix B decides between "run all
N in parallel" and "run the affected set on PR, all N on main".

## Appendix B. Worked numbers: pipeline budget arithmetic

Concrete composite, so the levers of section 2 have numbers attached. A mid-size service,
current state measured over the last 30 runs:

| Phase | p50 | p95 | Lever applied | p50 after | p95 after |
|---|---|---|---|---|---|
| Checkout + install | 4:10 | 7:30 | lockfile-keyed package cache | 0:50 | 1:10 |
| Lint + typecheck (serial) | 3:00 | 4:00 | split into two parallel jobs | 1:40 | 2:10 |
| Test suite (serial) | 22:00 | 31:00 | time-sharded by 4 | 6:10 | 8:20 |
| Image build | 9:00 | 14:00 | layer order + registry cache backend | 3:30 | 4:30 |
| Deploy staging | 3:00 | 5:00 | parallel region steps | 1:30 | 2:00 |
| Total (critical path) | 41:10 | 61:30 | combined | 13:00 | 18:10 |

The reading rules for tables like this one:

- **Optimize the critical path, not the sum.** The build's 9 minutes ran in parallel with
  nothing before; after the split, lint/type/test/build still chain, so the chain is what the
  table sums. A phase that is slow but off the critical path is a different (lower) priority.
- **p95 moves less than p50.** Caching fixes the median (cache-hit day) but the tail is
  cold-cache and slow-shard days; tail work is sharding balance (2.3) and eviction policy,
  which is why the budget comparison uses p95 (2.1).
- **The developer-cost arithmetic is the business case.** At 40 merged PRs per day and 28
  minutes of median wait saved, the team recovers roughly 18 developer-hours per day of
  waiting; at 10 minutes of wait saved, developers stop context-switching away entirely, which
  is worth more than the raw hours because the context switch, not the wait, is where defects
  enter.
- **Buying runners is the last lever.** A 2x runner costs twice per minute and halves one
  job; sharding costs nothing recurring and cuts the longest shard. Only uniform CPU-bound
  shards justify bigger machines.

## Appendix C. Reviewer question pack for pipeline changes

Twelve questions for any pull request that touches CI configuration. Each maps to the section
that explains it, so "why" is one link away. A reviewer who cannot answer a question from the
diff sends the question back; that is the point of the pack.

| # | Question | Looks at | Section |
|---|---|---|---|
| 1 | Does this change add a bypass (continue-on-error, `|| true`, skip label)? | the whole diff | 10.1, R-SHP-11 |
| 2 | What fails faster now than before? | stage order | 1.3 |
| 3 | Is any new secret stored, and could OIDC replace it? | secrets, triggers | 4.2 |
| 4 | Are new third-party actions pinned by SHA? | `uses:` lines | 4.3 |
| 5 | Does any new step run in a privileged context on untrusted code? | triggers, checkouts | 4.5 |
| 6 | Do cache keys still include the lockfile hash and runner OS? | cache blocks | 2.2 |
| 7 | Does the artifact still build exactly once per commit? | build and deploy jobs | 3.3 |
| 8 | Do deploys reference a digest, not a tag? | deploy steps | 3.2 |
| 9 | Are new jobs' timeouts declared? | job definitions | 1.4 |
| 10 | Does a new job hold only job-level permissions? | `permissions:` blocks | 4.3 |
| 11 | If tests were sharded or moved, does coverage still gate on the merged result? | report job | 2.3 |
| 12 | Does the change alter the rollback story (pattern, digest retention, flags)? | runbook alignment | 9.1, 9.7 |

## Appendix D. Glossary of pipeline terms

- **Artifact**: the deployable output of a build (image, package, bundle), identified by
  digest; the thing every deploy and rollback references.
- **Digest**: content identity of an artifact (`sha256:...`); same digest means same bytes,
  always.
- **Gate**: check plus pass policy plus enforcement point; without the third element it is a
  dashboard.
- **Quality gate**: the gate whose pass condition encodes a claim about the change (lint,
  test, build, artifact, deploy, secret).
- **Promotion**: the same digest appearing in the next environment; nothing rebuilt.
- **Soak**: a period a version spends in an environment under real traffic before promotion.
- **Merge queue**: integration serializer that runs the full pipeline on a synthetic merge of
  a PR with current main before allowing the merge.
- **Trunk-based development**: branching model where changes integrate to main within hours to
  days and incomplete work hides behind flags.
- **Release branch**: long-lived branch holding a frozen version line fed only by cherry-picks.
- **Flake**: a test whose result depends on execution order, timing, or shared state rather
  than the change under test; handled by quarantine with an owner, never by retry-until-green.
- **Shard**: one of N parallel slices of the test suite, balanced by observed time.
- **Cache key / restore-keys**: the exact-match identity of a cache and the prefix-match
  fallback that may return stale data; fallbacks are for toolchains, not dependencies.
- **Layer cache**: Docker's reuse of unchanged layers, ordered by how often inputs change.
- **OIDC federation**: CI mints a signed token; the cloud exchanges it for short-lived
  credentials scoped by a trust policy; nothing is stored.
- **Least privilege**: every token and role holds the minimum scope and lifetime the job needs,
  granted at the narrowest container (job, environment) that can hold it.
- **Environment protection rule**: configuration that gates deploys to an environment
  (approvers, wait timer), replacing personal memory with a mechanism.
- **Provenance**: an attestation binding a digest to the commit, builder, and inputs that
  produced it.
- **SBOM**: software bill of materials; the package inventory of an artifact.
- **Drift**: difference between declared state (in the repo) and live state (in the
  environment); detected by scheduled comparison, repaired by review.
- **Expand/contract**: migration discipline where each release's schema changes are compatible
  with both the previous and the next code version; the precondition every mixed-version
  deployment pattern assumes.
- **Kill switch**: a flag that routes traffic back to the previous code path without a deploy;
  the fastest rollback available for code-path changes.
