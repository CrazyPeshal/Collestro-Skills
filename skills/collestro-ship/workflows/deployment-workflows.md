# Deployment Workflows

Operational, step-by-step workflows for the `collestro-ship` skill. Each workflow is a complete
run for one shipping task: what must be true before you start, a decision tree for the branching
points, numbered steps with a per-step verification, the deliverables to produce, the points where
it usually fails, and the exit criteria that say "this is done".

These workflows apply the normative rules in `rules/release-rule-catalog.md` (R-SHP-01..60) and
reference mechanics from `references/release.md` where deeper explanation lives. Skill-card views
of the same ground are in `workflows/devops-and-reliability-skills.md`.

## Table of contents

- [1. First CI pipeline setup](#1-first-ci-pipeline-setup-lint-test-build-artifact)
- [2. Adding a deployment stage](#2-adding-a-deployment-stage-staging-mirror-same-artifact-rule)
- [3. Blue-green deployment](#3-blue-green-deployment)
- [4. Canary rollout with automated rollback criteria](#4-canary-rollout-with-automated-rollback-criteria)
- [5. Rolling deployment with readiness checks](#5-rolling-deployment-with-readiness-checks)
- [6. Database-backed release](#6-database-backed-release-expand-contract-coordination)
- [7. Release with feature flags](#7-release-with-feature-flags-flag-plan-kill-switches)
- [8. Incident response first hour](#8-incident-response-first-hour)
- [9. Writing a blameless postmortem](#9-writing-a-blameless-postmortem)
- [Appendix A. Choosing the right workflow](#appendix-a-choosing-the-right-workflow)

## 1. First CI pipeline setup (lint, test, build, artifact)

**Purpose.** Take a repository from "tests run sometimes on laptops" to a pipeline that runs lint,
tests, and build on every pull request and produces one versioned, immutable artifact. This is the
foundation every later deployment strategy stands on; do it once, do it honestly.

**Preconditions.**

- The repository builds locally with documented commands (if not, fix that first - CI cannot
  automate what does not work by hand).
- A runner platform is available (hosted CI, self-hosted runner, or a dedicated build machine).
- Dependency manifests exist (lockfile committed; if versions float, pin before automating).
- The team agrees on a time budget for the PR pipeline (R-SHP-13; 10-15 minutes is typical).
- A registry or artifact store exists for the output (even a versioned build directory counts).

**Decision tree.**

```
What kind of repository is this?
|
+-- Application service (runs in prod)
|   |
|   +-- Has Dockerfile/container target?
|   |     YES -> build image, tag with digest + version (step 6-7)
|   |     NO  -> build versioned package/bundle, checksum it (step 6-7)
|   |
|   +-- Test suite > 15 min?
|         YES -> shard tests across runners now (step 5) or mark
|                fast suite required + slow suite on merge queue (exception note)
|         NO  -> single test job
|
+-- Library (consumed, not deployed)
|     -> build + package + publish check; artifact = package with checksum;
|        deployment workflows 2-5 do not apply until it ships inside a service
|
+-- Monorepo
      -> per-project pipelines triggered by path filters;
         shared lint job at root, project jobs scoped to changed paths
```

**Steps.**

1. **Inventory the stack and write down the canonical commands.**
   One line per stage: `lint`, `test`, `build`, plus the runtime version (from `.nvmrc`, runtime
   manifest, or container base).
   Verify: each command runs clean from a fresh clone on a second machine or container.

2. **Create the pipeline file with the three stages in fail-fast order.**
   Lint first (seconds), tests second, build last (most expensive). Each stage gates the next.
   Verify: pipeline file exists; a pushed commit triggers it automatically on the PR.

3. **Wire dependency installation with the lockfile enforced.**
   Use the frozen/locked install mode so CI cannot "helpfully" upgrade anything mid-build, and
   attach a dependency cache keyed on the lockfile hash (R-SHP-17).
   Verify: intentionally editing a locked version makes the pipeline fail, not silently update.

4. **Make the lint stage genuinely blocking.**
   Include format check and static analysis. No warnings-as-OK: warnings are either errors now or
   tracked tickets, never decoration.
   Verify: introduce one deliberate lint error; the stage goes red and blocks at lint (before tests).

5. **Make the test stage meaningful and time-boxed.**
   Run the full unit + integration suite. If it exceeds the budget, shard across runners or split
   into required-fast and merge-queue-slow with the exception recorded (R-SHP-13 edge case).
   Verify: one deliberately failing test turns the pipeline red and blocks merge (R-SHP-11).

6. **Add the build stage producing a versioned, checksummed artifact.**
   Build from the same checkout; tag with version + commit SHA (and content digest for images);
   never produce `latest` as the only tag (R-SHP-03).
   Verify: two builds of the same commit produce identical checksums (or a documented reason why
   not, e.g. timestamped metadata, with it minimized).

7. **Publish the artifact to the registry and record its identity.**
   The pipeline logs the digest and the run link; this becomes the artifact ID quoted in release
   records and deploy logs (R-SHP-20).
   Verify: pull the artifact by digest on a different machine and run its smoke command.

8. **Mark all three checks as required and close the bypass routes.**
   Branch protection: required checks, no direct pushes to main, admins enforced (R-SHP-12).
   Verify: attempt an admin merge of a red PR - it must fail (or emit a logged bypass event).

9. **Add a pipeline duration measurement.**
   Report wall-clock per stage per run; compare against the agreed budget weekly, not just once.
   Verify: a badge or comment on each PR shows duration; first measurement is recorded as baseline.

10. **Add the failure-path drill.**
    One planned exercise: push a broken lint, a failing test, and a broken build (three commits or
    three branches), confirm each is caught at the right stage with a clear error message.
    Verify: drill log exists with the three outcomes; messages were understandable without guessing.

11. **Document the pipeline for the next person.**
    Where it lives, what each stage does, what "red on main" means operationally (R-SHP-19: fix or
    revert same day), and how to run the same stages locally.
    Verify: a teammate follows the doc and triggers a passing run without asking questions.

12. **Record the baseline and set the review trigger.**
    Save: duration baseline, stage list, artifact naming scheme. Review when durations drift above
    budget or a stage starts being routinely restarted.
    Verify: baseline note exists in the repo (PIPELINE.md or equivalent), linked from the README.

**Deliverables.**

- Pipeline definition file with lint, test, build stages, all required.
- Immutable artifact publishing with digest in the run log.
- Branch protection with required checks and closed bypass routes.
- Failure-path drill log and duration baseline note.
- Short pipeline documentation including local reproduction commands.

**Failure points.**

| Failure | Symptom | Correction |
|---|---|---|
| Frozen-install forgotten | CI upgrades deps silently, builds drift | Enforce lockfile install (step 3) |
| Cache keyed wrong | Poisoned cache, "works in CI only" bugs | Key on lockfile hash (R-SHP-17) |
| Checks optional "temporarily" | Red merges become normal | Required checks day one (step 8) |
| Slow suite tolerated | Skip labels appear within weeks | Shard or split now (step 5) |
| `latest`-only tagging | Rollback target undefined | Digest + version tags (step 6) |

**Exit criteria.**

- Every PR runs all three stages; none can merge red, by anyone (R-SHP-11, R-SHP-12).
- One artifact per commit, identified by digest, retrievable by digest (R-SHP-03).
- Pipeline wall clock within budget; measurement in place (R-SHP-13).
- Failure drill completed and logged (verification is evidence, not intent).
- A teammate reproduced a full run from documentation alone.

### Worked example: the minimal viable pipeline

```yaml
# .github/workflows/ci.yml - the smallest honest version, annotated
name: ci
on: [pull_request]
jobs:
  lint:                       # cheapest stage first: seconds, not minutes
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version-file: .nvmrc, cache: npm }
      - run: npm ci --frozen-lockfile     # determinism (R-SHP-17)
      - run: npm run lint
  test:                       # real gate: correctness of behavior
    needs: lint
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version-file: .nvmrc, cache: npm }
      - run: npm ci --frozen-lockfile
      - run: npm test
  build:                      # proves releasability, produces the artifact
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version-file: .nvmrc, cache: npm }
      - run: npm ci --frozen-lockfile
      - run: npm run build
      - name: record artifact identity
        run: |
          DIGEST="sha256:$(sha256sum dist/app.tar.gz | cut -d' ' -f1)"
          echo "digest=$DIGEST" >> "$GITHUB_OUTPUT"   # consumed by deploy (Workflow 2)
```

Notes on the example: each job repeats the locked install because jobs are isolated machines
(the repetition is the cost of provenance); the digest is recorded, not guessed; nothing in the
file contains a secret (R-SHP-15); nothing here deploys anywhere yet - deployment belongs to
Workflow 2, and keeping them separate is what makes the artifact the contract between them.

### Why this order: lint, then test, then build

- **Lint first** because it is the cheapest signal and catches 30-40% of first-time mistakes in
  seconds; paying for minutes of tests before knowing the code does not parse wastes the budget.
- **Test second** because it is the expensive-but-decisive stage; everything before it exists to
  avoid spending test time on obviously broken candidates.
- **Build last** because a build proves compilability, not correctness - it must never be the
  primary gate, only the producer of the artifact that later stages and environments consume.

### Growing the pipeline without breaking it

| Phase | Team shape | Additions that fit | Additions that do NOT fit yet |
|---|---|---|---|
| 1 (this workflow) | any | lint, test, build, required checks | deployment approval chains |
| 2 | 2-5 devs | artifact registry, staging stage (Workflow 2), duration metrics | multi-region deploys |
| 3 | 5+ devs or multiple services | merge queues, canary hooks (Workflow 4), preview envs | org-wide compliance gates |
| 4 | regulated / many teams | audit exports (R-SHP-20), SBOM, signed artifacts | ad-hoc laptop builds forever |

The growth rule: add a stage when its absence causes a real failure, not for completeness. Every
stage is a tax on every future change; every omitted stage is a risk on every future change. The
failure-point table in the first half of this workflow is the honest checklist of what skips cost.

### Local parity: one command per stage

Give developers exactly the commands CI runs, as local targets. Local lint drift from CI lint is
the classic morale leak ("green locally, red in CI for style reasons").

```make
# Makefile - same entry points the pipeline calls
lint:        ; npm run lint
test:        ; npm test
build:       ; npm run build
ci-parity:   ; npm ci --frozen-lockfile && $(MAKE) lint test build
```

Verify once per quarter that `make ci-parity` on a fresh clone passes inside the same budget CI
reports; divergence here is found in minutes locally instead of discovered by a red PR.

### What NOT to add to the first pipeline

The first pipeline earns trust by being boring and reliable. Resist the additions that sound
mature and cost control of the pipeline:

- **Deployment in the PR pipeline.** PRs prove the build; they do not deploy. Deploys belong to
  the post-merge path (Workflow 2) with environment-scoped credentials (R-SHP-16) - a PR pipeline
  that can reach production is an attack surface and an accident, in that order.
- **Coverage percentages as gates.** A coverage gate without meaningful tests is a performance
  incentive for useless tests. Ship real tests first; add thresholds only when the suite means
  something.
- **Six quality scanners at once.** One linter with real rules beats five tools nobody reads.
  Add scanners one at a time, each with a disposition for its findings (fix now, ticket, or
  disable), never as background noise.
- **Release-approval theater.** Multiple human sign-off stages on top of green checks add hours
  and no information in the first month. The required checks ARE the approval; add human gates
  when a specific failure shows the machine gate is insufficient (R-SHP-01's owner, not a queue).

Every addition returns in the growth table later in this workflow, with the team size that
justifies it. Until then, the fastest route to a trusted pipeline is a pipeline that is always
right and always quick.

## 2. Adding a deployment stage (staging mirror, same-artifact rule)

**Purpose.** Add a deployment stage (staging, or a first non-local environment) that runs the exact
artifact produced by CI under production-shaped configuration. This workflow is where the
same-artifact rule (R-SHP-14) becomes operational: environments differ by configuration only,
never by rebuild.

**Preconditions.**

- Workflow 1 is done: a pipeline exists that produces a digest-identified artifact.
- The target platform is chosen (container host, serverless, VMs, platform-as-a-service).
- A decision exists on data policy for the stage (synthetic seed vs masked production subset).
- Environment-scoped credentials are obtainable (staging must not hold production secrets,
  R-SHP-15, R-SHP-16).

**Decision tree.**

```
Why does this stage exist?
|
+-- Pre-release verification (staging mirror)
|     Parity: HIGH - same artifact, prod-shaped config, representative data
|     Data:   masked prod subset (privacy-safe) or seeded synthetic
|
+-- Fast iteration / preview per PR
|     Parity: MEDIUM - same artifact, lighter config, ephemeral
|     Data:   synthetic seed; lifespan = PR lifetime
|
+-- Demo / showcase
      Parity: LOW - artifact only, cosmetic data
      Note:   demo stages must never be cited as release verification
              (evidence lives in the mirror stage)
```

**Steps.**

1. **Define the stage's purpose and parity level in writing.**
   One paragraph: what this stage proves, what it does not. The parity statement is what stops
   "it passed on staging" from meaning three different things.
   Verify: the purpose note lives next to the stage definition, referenced by the deploy pipeline.

2. **Clone the production configuration shape, minus secrets.**
   Same structure of env vars, feature flag defaults, and integration endpoints (test/vendor
   sandboxes); secrets come from a staging-scoped secret store.
   Verify: `diff` of config key lists (names, not values) between staging and production is empty
   or has documented exceptions.

3. **Apply the data policy.**
   Either a masked subset of production (privacy-reviewed, no live emails/SMS/webhooks pointed at
   real users) or a seed script that builds representative volumes, not 5 rows.
   Verify: staging send paths point to vendor test modes; a real user address is absent from the
   dataset (spot-check).

4. **Provision environment-scoped credentials.**
   Staging deploy credentials cannot read or write production resources (R-SHP-16). Test this
   explicitly rather than assuming scoping.
   Verify: attempt a production action with staging credentials - it must fail.

5. **Create the deploy job that consumes the CI artifact by digest.**
   The job pulls the digest from the CI run; there is no build step in the deploy path (R-SHP-14).
   Verify: deploy log states the digest, and it equals the digest of the PR's build.

6. **Inject configuration at runtime, never at build time.**
   No environment-specific `--build-arg` for logic-affecting values; config files or platform env
   only (R-SHP-14 edge case for client bundles: wrap at deploy, do not recompile logic).
   Verify: rebuilding the artifact from the same commit with different target env is impossible by
   construction - the deploy job has no build inputs.

7. **Attach the staging smoke suite.**
   Post-deploy smoke (R-SHP-18): health, one real journey (login + core read, plus checkout-class
   write path with a throwaway account), failing the pipeline when it fails.
   Verify: force a smoke failure (wrong URL or broken route) and watch the deploy job go red.

8. **Make production promotion consume the SAME digest with a gate.**
   The production deploy job runs after staging smoke passes, reusing the digest, gated on review
   or on the protected-environment approval (never on a rebuild).
   Verify: promotion log shows the same digest string as staging; the gate requires an explicit
   approval action.

9. **Add access control and cost guards.**
   Who may deploy to staging (the team), who may promote (named approvers); auto-teardown for
   preview stages; alert on stuck environments.
   Verify: a non-approver attempting promotion is rejected; preview env of a merged PR is gone.

10. **Set up drift detection between stage and production config.**
    A scheduled diff of config keys and versions; drift is a finding, not a surprise to discover
    during an incident.
    Verify: deliberately adding a stray config key to staging makes the next drift check report it.

11. **Rehearse the full path end to end.**
    One change travels: PR -> pipeline -> staging deploy -> smoke -> promotion gate -> (dry-run)
    production. Measure and record total elapsed time.
    Verify: rehearsal log with timings exists; every gate fired in the correct order.

12. **Document the stage and its evidence rules.**
    What staging proves, how to read its smoke output, and the rule that release verification
    cites staging-mirror (or better) runs, never demo environments.
    Verify: the doc is linked from the release checklist used in Workflow 7 and the go/no-go record.

**Deliverables.**

- Staging (or preview) environment with production-shaped config and a written parity statement.
- Deploy job consuming CI artifacts by digest; no build steps in the deploy path.
- Environment-scoped credentials with a negative test recorded.
- Staging smoke suite wired as a pipeline gate.
- Promotion path with a human or policy gate reusing the same digest.
- Drift check on a schedule and the stage documentation.

**Failure points.**

| Failure | Symptom | Correction |
|---|---|---|
| Staging rebuilds the artifact | "Works in staging" lies at prod | Digest-only promotion (step 5) |
| Secrets shared across envs | Staging leak = prod leak | Scoped stores + negative test (step 4) |
| Real users emailed by staging | Urgent apology emails | Vendor test modes + data policy (step 3) |
| Smoke tests the wrong thing | Deploy green, app broken | Real journey smoke (step 7, R-SHP-18) |
| Config drift accumulates | Prod-only keys discovered in incidents | Scheduled diff (step 10) |

**Exit criteria.**

- Staging runs the exact digest CI produced; promotion reuses it without rebuilding (R-SHP-14).
- Staging credentials provably cannot touch production (R-SHP-16).
- Smoke suite gates the stage and demonstrably fails a broken deploy (R-SHP-18).
- One full path rehearsal is logged with timings.
- The stage's evidence role is documented and cited by the release checklist.
- Staging runs the exact digest CI produced; promotion reuses it without rebuilding (R-SHP-14).
- Staging credentials provably cannot touch production (R-SHP-16).
- Smoke suite gates the stage and demonstrably fails a broken deploy (R-SHP-18).
- One full path rehearsal is logged with timings.
- The stage's evidence role is documented and cited by the release checklist.

### Worked example: the digest promotion job

```yaml
# deploy.yml - two jobs, one digest, zero build steps
env:
  DIGEST: ${{ needs.build.outputs.digest }}    # exported by the CI build job
jobs:
  staging:
    if: github.ref == 'refs/heads/main'
    environment: staging                       # secrets scoped to this env only
    steps:
      - run: echo "promoting $DIGEST to staging"
      - run: ./deploy.sh --digest "$DIGEST" --env staging
      - run: ./scripts/smoke.sh "$STAGING_URL" # journey smoke gate (R-SHP-18)
  production:
    needs: staging
    if: github.ref == 'refs/heads/main'
    environment: production                    # protected: named approver required
    steps:
      - run: echo "promoting $DIGEST to production"
      - run: ./deploy.sh --digest "$DIGEST" --env production
      - run: ./scripts/smoke.sh "$PROD_URL"    # post-deploy gate (R-SHP-18)
```

The two jobs differ in three places: environment (credential scope), gate (who may approve), and
target URL. They share everything else - the digest, the deploy script, the smoke suite. That
shape IS the same-artifact rule made executable; any build step appearing in either job is a
regression against R-SHP-14 and should fail review.

### Data policy in detail

- **Masked production subset:** copy real data through a privacy review; mask or hash every field
  that identifies a person; point every notification channel (email, SMS, push, webhooks) at test
  modes BEFORE the copy lands. The one unforgivable staging bug is a customer receiving a test
  invoice.
- **Synthetic seed:** generate volumes that exercise the interesting paths (pagination, slow
  queries, edge-case records), not 5 tidy rows. Seed scripts are versioned code: when the schema
  changes (Workflow 6), the seed updates in the same release.
- **Forbidden connections:** staging never points at production queues, production caches, or
  production webhooks. Each connection is named in the stage doc with its test-mode counterpart.
- **Freshness:** define a refresh cadence and a drift alarm (step 10). A staging dataset two
  quarters old verifies nothing except nostalgia.

### Parity checklist for a staging mirror

| Dimension | Question to answer | Pass looks like |
|---|---|---|
| Artifact | Same bytes as CI produced? | Digest equality in deploy logs |
| Config shape | Same env var names/structure? | Key-list diff empty or documented |
| Secrets | Same secret sources, different values? | Scoped store; no prod secrets present |
| Data | Representative volumes, privacy-safe? | Seed/mask review on record |
| Integrations | Vendors in test mode? | All send paths checked, listed |
| Scale | At least indicative of prod load? | Load note or explicit caveat |
| Observability | Logs/metrics visible somewhere? | Smoke traces queryable |
| Access | Who may deploy and promote? | Named roles enforced by platform |

Any "no" that stays a "no" is written into the parity statement (step 1) as a known gap with an
owner - honesty about gaps is what makes the parity claim usable at go/no-go time (R-SHP-02).

### When to split into more stages

Add a second pre-production stage only when staging stops answering a question it is being asked:

- **Security/staging-hardened:** a stage with production-like secrets handling and network policy,
  used to verify the security gate (R-SHP-09) under real constraints.
- **Perf stage:** capacity-shaped data and scale, where R-SHP-07 measurements run; kept separate
  because perf runs are disruptive and want their own schedule.
- **Preview per PR:** ephemeral stages for reviewers; they add speed of feedback, not release
  evidence - the mirror stage remains the gate.

Each added stage inherits the same rules: same digest, scoped credentials, its own smoke, its own
parity statement. A stage without a question to answer is a server bill, not a workflow.
## 3. Blue-green deployment

**Purpose.** Run the new version (green) alongside the current one (blue) on identical
infrastructure, verify green without user traffic, then move all traffic with a single reversible
gate. The payoff is the fastest rollback of any strategy: flipping back to blue is one operation,
measured in seconds, with no rebuild and no redeploy.

**Preconditions.**

- Infrastructure can host two full stacks at once (cost accepted and budgeted for the overlap window).
- The candidate and current versions share schema compatibility: both run against the CURRENT
  schema (expand-phase migrations only, R-SHP-30; Workflow 6 handles data-backed changes first).
- Load balancer or gateway supports a reversible traffic gate (weight switch, target group swap,
  DNS with low TTL as last resort).
- Rollback rehearsal from last cycle (R-SHP-04) is green; the reversal path was exercised.
- Monitoring covers both stacks separately (per-stack dashboards) plus journey metrics (R-SHP-37).

**Decision tree.**

```
Is the release blue-green eligible?
|
+-- Does the candidate need schema the current version cannot run on?
|     YES -> expand-first release (Workflow 6), then blue-green next cycle
|     NO  -> continue
|
+-- Can both stacks talk to the shared data layer safely?
|     YES -> continue
|     NO  (green needs exclusive data) -> not blue-green; consider canary
|
+-- Is state held in-memory on the hosts (sessions, local cache)?
|     YES -> externalize sessions or add drain plan (step 6) or reconsider
|     NO  -> continue
|
+-- Is the cost of a doubled stack acceptable for the overlap window?
      YES -> proceed with this workflow
      NO  -> rolling deployment with readiness checks (Workflow 5)
```

**Steps.**

1. **Confirm eligibility against the decision tree and record the choice.**
   Write one line into the release record: strategy blue-green, schema state, reversal target.
   Verify: release record updated; the reversal target names blue's exact artifact digest.

2. **Provision green as a clone of blue, infrastructure-as-code.**
   Same instance sizes, autoscaling policy, config shape; only the artifact digest differs.
   Verify: diff of the two stack definitions shows exactly one difference (the digest).

3. **Deploy the candidate artifact to green only.**
   Pull by digest from CI output (R-SHP-14). Blue keeps serving 100% of real traffic during this
   step and the next two.
   Verify: green's deploy log shows the release digest; blue untouched in the audit log (R-SHP-20).

4. **Run the full smoke and journey suite against green, without user traffic.**
   Direct synthetic requests at green's private endpoint: health, login, core read, checkout-class
   write with a throwaway account (R-SHP-18, R-SHP-27).
   Verify: smoke report attached to the release record; any failure stops here - green is rebuilt
   or discarded, blue users never noticed.

5. **Warm green's cold paths.**
   Prime caches with representative keys, pre-open DB pools, run one realistic load burst so the
   first real users do not hit cold-start latency (see PR-019 cold starts for the mechanics).
   Verify: synthetic latency on green approaches blue's p95; cold-path spikes eliminated.

6. **Settle shared-state and connection questions.**
   Externalized sessions work for both stacks; websocket or sticky-session users get a drain plan
   (connection TTL, client retry behavior); queue consumers agree on message format (R-SHP-36).
   Verify: a synthetic session created on blue is valid on green (or explicitly invalidated by
   design, with the user-visible consequence stated).

7. **Take the rollback anchor.**
   Record: blue digest, config snapshot, flag states; export recent logs for evidence (R-SHP-34).
   Verify: anchor entry exists in the incident-doc template used by this release.

8. **Flip the traffic gate to green.**
   One operation (weight 0->100 or target swap), executed by a named operator, timestamped.
   Verify: audit log records switch time and actor; journey metrics begin flowing from green.

9. **Hold the first-observation window with the abort criteria armed.**
   Ten to thirty minutes watching journey success, error rate, and p95 against the pre-committed
   abort thresholds (R-SHP-29). Blue stays warm and switchable.
   Verify: dashboards show green-only traffic; abort criteria from the release record are visible
   on the same screen the operator watches.

10. **Drill the reversal once per cycle: flip back to blue, verify, flip forward again.**
    Measure time-to-healthy in each direction. This is the only proof the strategy's promise holds.
    Verify: drill log shows both reversals under the stated time objective (R-SHP-04, R-SHP-22).

11. **Keep blue warm for the observation window, then retire it.**
    Typically 24-48 hours; blue serves nothing but stays deployable. Retire deliberately: resize,
    archive config, mark in the inventory.
    Verify: retirement checklist completed after the window; cost report shows one stack again.

12. **Close the record.**
    Switch time, observation summary, drill times, blue retirement date, and the decision trail
    (who flipped, who approved) into the deploy audit (R-SHP-20) and the release record.
    Verify: release review (R-SHP-10) includes the blue-green summary as an input.

**Deliverables.**

- Green stack deployed by digest with smoke and journey suites passing before any traffic moved.
- Reversible gate flip recorded with actor and timestamp; reversal drill times logged.
- Rollback anchor (blue digest, config, flag states, evidence export).
- Blue retirement plan executed after the observation window.
- Updated release record and deploy audit entries.

**Failure points.**

| Failure | Symptom | Correction |
|---|---|---|
| Green ran a forward migration | Blue cannot serve after switch | Expand-first only (step 1, R-SHP-30) |
| Cold green saturates on switch | Latency spike at 100% | Warm-up step 5; gradual weight ramp |
| Sessions pinned to blue | Random logouts for a subset | Externalize sessions or drain plan (step 6) |
| Blue retired too early | Rollback path gone at hour 20 | Warm window by policy (step 11) |
| "Switch" is a redeploy | Reversal takes 20 minutes | Gate must be one operation (step 8) |
| Smoke ran only through blue | Green never truly tested | Direct-to-green endpoint (step 4) |

**Exit criteria.**

- Green verified by journey smoke before receiving any user traffic (R-SHP-18, R-SHP-27).
- Traffic switched by a single recorded gate operation; reversal proven by drill this cycle.
- Abort criteria pre-committed and armed during the observation window (R-SHP-29).
- Both stacks ran the same compatible schema; no migration blocked reversal (R-SHP-30).
- Blue retired on schedule with the audit trail complete (R-SHP-20).


### Worked example: the switch and its reversal, as an audit record

```text
# deploy-log entries for a blue-green release (R-SHP-20 format)
17:03Z prod app@sha256:9f1c... -> GREEN stack (blue=8c02... still serving 100%)
17:09Z green smoke 5/5, journey dry-run pass, warm-up burst p95 218ms (blue 212ms)
17:31Z SWITCH: weight blue 100->0, green 0->100   actor: sam   approver: ana
17:31Z reversal anchor: blue 8c02..., config snap s-771, flags: tax_v2=off
17:41Z observation: journey 99.6% (baseline 99.7), p95 224ms, no abort criteria met
18:02Z DRILL: weight green 100->0 blue 0->100 ... 22s to healthy ... flip forward 31s
18:02Z blue retirement: keep warm 48h, retire 2025-11-06 17:00Z (owner: sam)
```

Read this as the reviewer would: every claim in the workflow's exit criteria has a line here -
verified green, one gate operation, armed criteria, drilled reversal, scheduled retirement. If any
of those five lines is missing, the blue-green run is not finished, whatever the deploy said.

### Choosing what NOT to blue-green

Blue-green's cost model punishes some releases: stateful components where "two stacks" means two
truths (singleton schedulers, leaders, hot caches), changes whose risk is in the data layer rather
than the code (those go through Workflow 6 first), and small config-only changes where the doubled
stack buys nothing over a rolling update. Write the "why not" line when rejecting it - the record
is what stops blue-green from becoming a reflex for releases it cannot protect.

A useful screening question: if green is wrong, does flipping back to blue restore EVERYTHING, or
does some state live only on green? Anything except "everything" means blue-green is providing the
illusion of reversibility, and either the state must be externalized first or a different strategy
must be chosen.

### The overlap window and its costs

- Double-stack time is a rented safety net: keep it as short as the observation window requires,
  not as long as forgetting allows. The retirement step (11) has an owner and a date the moment
  the switch happens.
- Autoscaling must know about BOTH stacks; a scale-down policy written for one stack can starve
  the other during the overlap. Review scaling rules before the switch, not after the pager.
- Batch jobs and scheduled tasks run against one stack or the other - pin them during the window
  and re-pin at retirement, or the nightly job will happily write through the stack you are
  about to retire.

### Regional and multi-pool blue-green

Fleets that span regions or load-balancer pools apply the same workflow per pool, with two
amendments:

- **Switch per pool, abort per pool.** The gate flips one region at a time; each region holds its
  own observation window and its own abort criteria. A regional rollback flips that region back
  while others continue - the strategy's reversibility survives even when only one pool misbehaves.
- **Config parity across pools is part of the clone step.** The green stack in region B that
  points at region A's database is not a clone; cross-region state placement is verified in step 2
  or the switch waits.
- **DNS-based switching is the last resort, not the design.** Resolver caching and client TTL
  honoring make the "one operation" property approximate; where DNS is the only gate, measure
  actual convergence time in the drill (step 10) and record it as the honest reversal number.

### The blue-green checklist, compressed

For a team that has run this workflow before, this is the whole thing on one screen - each line
expands to its numbered step above:

```text
[ ] eligibility: schema shared, state externalized, cost accepted      (steps 1-2)
[ ] green deployed BY DIGEST; blue untouched                           (step 3)
[ ] smoke + journey suite passed against green, no traffic             (step 4)
[ ] caches warm; cold-path latency ~= blue                             (step 5)
[ ] sessions work across stacks; drain plan set                        (step 6)
[ ] rollback anchor recorded (digest, config, flags, evidence)         (step 7)
[ ] gate flipped: one operation, actor + timestamp logged              (step 8)
[ ] observation window: abort criteria armed and watched               (step 9)
[ ] reversal drilled this cycle; both times under objective            (step 10)
[ ] blue kept warm until window end; retirement scheduled              (step 11)
[ ] audit + release record closed; review agenda updated               (step 12)
```

A checklist is the workflow's shadow, not its replacement: when any box cannot be checked with a
verifiable artifact, the step above is where the gap lives, and the step is completed (or the
gap reported N/A per R-SHP-NA) before the switch proceeds.

## 4. Canary rollout with automated rollback criteria

**Purpose.** Expose the new version to a small, deterministic slice of real traffic, compare it
against a control group with pre-committed thresholds, and step up gradually. The distinguishing
feature of this workflow: the rollback is wired to happen automatically when criteria are met -
the machine aborts, the human is notified, and nobody has to be watching a dashboard at 02:00 for
the system to protect its users.

**Preconditions.**

- Traffic can be split by percentage at the gateway, proxy, or mesh, OR the application can
  bucket users on a stable identifier (R-SHP-23).
- A stable per-user identifier exists (user ID, account ID); session-only bucketing is a known
  anti-pattern (users would flip between versions mid-journey).
- Journey metrics with enough resolution exist for the canary slice (R-SHP-37); a 1% slice must
  still produce counts the comparison queries can use.
- The baseline period is measured: normal error rate and p95 for the same hours of day.
- Alert wiring can execute actions (webhook to the deploy API) or a human pager exists as the
  fallback with the same criteria.

**Decision tree.**

```
Can traffic be split deterministically?
|
+-- Gateway-level split available (weight by header/cookie/pool)?
|     YES -> canary pool serves N% by weight; sticky by user ID
|     NO  -> app-level bucketing: hash(user_id) mod 100 < step
|
+-- Is there enough traffic for signal at 1%?
|     YES -> standard steps 1 -> 5 -> 25 -> 100
|     NO  -> time-based canary (candidate stack + synthetic load) or
|            blue-green (Workflow 3); percentage rollout lies at low volume
|
+-- Can the abort criteria trigger an action automatically?
      YES -> wire alert -> rollback job; drill it (step 4)
      NO  -> page the on-call with the same criteria; record the slower
             response as a stated risk in the release record (R-SHP-29)
```

**Steps.**

1. **Classify the change and confirm canary is the right strategy.**
   Blast radius reasoning in the release record (R-SHP-21): billing-adjacent and user-facing
   changes are the classic canary cases; config-only changes may not need one.
   Verify: release record names strategy, blast radius, and rejected alternatives.

2. **Measure and freeze the baseline.**
   Capture 1-2 weeks of error rate and latency by hour for the affected journeys; this is the
   control comparison, not a guess.
   Verify: baseline numbers are committed with the rollout config and cited in threshold comments
   (R-SHP-44).

3. **Commit the abort criteria before the first step.**
   Thresholds as deltas against control, per step, with window lengths - in config, reviewed, not
   in someone's memory:

   ```yaml
   # canary-policy.yml - committed with the release
   steps: [1, 5, 25, 100]
   window: 10m
   compare_to: control            # users NOT in the canary bucket, same window
   abort_if:
     error_rate_delta_pp: 2.0     # percentage points above control
     p95_latency_delta_pct: 25    # relative to control
     journey_success_below: 0.97  # absolute floor regardless of control
   on_abort: auto_rollback
   ```

   Verify: thresholds cite the baseline window; on_abort action exists as code, not intention.

4. **Drill the automatic rollback before any user sees the candidate.**
   In staging (or a shadow pool), fire the abort condition synthetically and watch the pipeline
   roll back: gate closes, traffic returns to baseline, notification fires.
   Verify: drill log with elapsed time from trigger to restored traffic; a failed drill blocks
   rollout (this is a rehearsal, R-SHP-04, wearing a canary costume).

5. **Implement and verify deterministic bucketing.**
   Bucket on the stable user ID; the SAME users must see the candidate at every step, and control
   users must never see it. Include flag-state in request logs (R-SHP-40) so incidents correlate.
   Verify: two sampled users in the canary bucket stay in it across restarts; a control user
   sampled repeatedly never hits candidate code.

6. **Deploy the candidate behind the canary gate.**
   Same artifact digest as staged (R-SHP-14); candidate runs on dedicated slots or within the
   shared fleet with per-request routing.
   Verify: deploy audit shows canary digest; no production users are served by it yet.

7. **Open at 1% and verify the machinery, not just the metrics.**
   During the first window, confirm: bucket assignment works, canary metrics arrive separately,
   control comparison computes, the abort alert would page the right target.
   Verify: one full window (10m) of canary-vs-control data exists; the comparison query runs
   without manual fixes.

8. **Step up 5 -> 25 -> 50 (or 25) with a gate at every step.**
   Each step: hold the window, compare against control, require zero abort criteria met, then
   proceed. A step-up without the window is traffic doubling, not a canary.
   Verify: per-step log entries with metric values and the explicit "no criteria met" decision.

9. **Execute aborts mechanically when criteria trip.**
   The alert fires, the action closes the gate, users return to baseline; the operator documents
   after, not instead. Evidence is preserved (R-SHP-34) before cleanup touches state.
   Verify: (on a real abort) timeline shows trigger time, action time, restored time, and the
   preserved evidence bundle; the human decision was post-hoc, per R-SHP-23.

10. **Promote to 100% deliberately.**
    After the final window passes, promote the digest as the fleet default (gate removed or set to
    100), record the promotion decision and time (R-SHP-01, R-SHP-20).
    Verify: fleet-wide deploy audit shows the canary digest as the served version; canary routing
    config removed or archived.

11. **Watch the full-traffic window.**
    100% traffic has different tail behavior (cache patterns, data volumes); hold the same journey
    and golden-signal watch for the first hours, with the baseline as reference.
    Verify: post-release note captures the full-traffic window observations (feeds R-SHP-10).

12. **Clean up the canary machinery and review.**
    Remove canary-specific config, keep the policy file as the template for next time, and bring
    the whole run to the release review: steps, timings, any abort, comparisons.
    Verify: release review agenda includes the canary summary; leftover routing config is gone.

**Deliverables.**

- Committed canary policy (steps, windows, thresholds, on_abort) citing measured baselines.
- Drilled automatic rollback path with recorded trigger-to-restore time.
- Per-step rollout log: traffic share, window, metric comparison, explicit gate decisions.
- (If aborted) evidence bundle and incident record feeding Workflow 8/9.
- Promotion record at 100% and the post-release review summary.

**Failure points.**

| Failure | Symptom | Correction |
|---|---|---|
| Session-based bucketing | Users see both versions mid-journey | Stable ID bucketing (step 5) |
| Canary at 50% "to save time" | Blast radius is half the fleet | Steps stay small (R-SHP-23) |
| Thresholds invented on the fly | "Looks fine" becomes the gate | Commit criteria first (step 3) |
| No drill of auto-rollback | Abort path fails during a real event | Step 4 is blocking |
| Low-traffic canary | No signal, false confidence | Time-based canary or blue-green |
| Comparison includes canary itself | Control contaminated by bucketing bug | Query discipline (step 7) |

**Exit criteria.**

- Deterministic bucketing proven (same users, stable assignment) before exposure (R-SHP-23).
- Abort criteria committed before step one; automatic path drilled this cycle (R-SHP-29).
- Every step-up passed a full observation window with recorded comparisons.
- 100% promotion recorded with decision owner and time (R-SHP-01, R-SHP-20).
- Canary machinery cleaned up; run reviewed at the release review (R-SHP-10).

### Worked example: deterministic bucketing at the application layer

```text
// canary.ts - stable, dependency-free bucketing (R-SHP-23)
const CANARY_STEP = Number(config.canary_step ?? 0);   // 1, 5, 25, 100 - from policy file
export function inCanary(userId: string): boolean {
  if (CANARY_STEP === 0) return false;                 // kill switch position: off
  if (CANARY_STEP === 100) return true;
  const h = hash32(userId);                            // stable hash, e.g. FNV-1a
  return (h % 100) < CANARY_STEP;                      // same user -> same bucket, always
}
// log once per request: {req_id, user_id, canary: inCanary(userId), step: CANARY_STEP}
```

Properties the drill (step 5) verifies: assignment is a pure function of user ID (restarts and
multi-instance deployments agree); the step is read from config, so aborting is a config change
not a deploy; and the log line ties canary membership to the request ID used by R-SHP-40's
correlation story. What this snippet does NOT do: bucket by session, by IP, or by "random() < p" -
each of those moves users between versions mid-journey and invalidates the comparison.

### Reading canary comparisons correctly

- Compare deltas, not absolutes: the control group absorbs hour-of-day effects; a 2% error rate at
  lunch peak may be fine, while 0.5% at 03:00 may be an incident.
- Compare the same users, not the same code paths: if the canary bucket happens to be all power
  users (IDs that hash low were created early), every comparison is skewed. Sample the bucket
  composition once per rollout and note it.
- Watch counts, not just rates: at 1% traffic, one failed checkout changes the rate by points;
  report both the rate and the absolute count so small numbers are not over-read.
- Treat "no criteria met" as a decision, not a default: the gate log line (step 8) says which
  metrics were checked and their values. Silence is not a gate result.

### When the canary aborts anyway

The abort story is the workflow's best product: the criteria trip, the gate closes, users return
to baseline, and the responder's job becomes documentation, not heroics. Preserve evidence first
(R-SHP-34), announce second (R-SHP-50), diagnose third (R-SHP-46). If the same release aborts on
two consecutive canary attempts, stop canarying it: the change goes back to development, and the
second abort's diagnosis merges into the postmortem of the first - two canary cycles of the same
candidate is one incident wearing a costume.
### Canary for internal service-to-service calls

When the change is a service consumed by other services (not directly by users), the canary
mechanism moves inside the mesh or service registry:

- **Weight routing between versions:** the registry sends a fixed share of calls (1, 5, 25) to
  the candidate version; the control group is the fleet still on the baseline. The same committed
  thresholds and windows apply, measured per-caller.
- **Every caller is a traffic source to verify.** A candidate that works for service A's request
  pattern may fail for service B's batch calls; the verification step samples all callers, not
  the loudest one.
- **Contract compatibility is the skew test.** Both versions must serve the declared contract
  for one release (the internal twin of R-SHP-30); if the contract changes, the expand-contract
  pattern (Workflow 6) moves to API versioning, and consumers migrate before the contract phase.

## 5. Rolling deployment with readiness checks

**Purpose.** Replace instances of the running service one batch at a time, letting honest
readiness checks and capacity budgets decide the pace. Rolling is the default strategy for most
stateless services: no doubled stack (unlike blue-green), no special routing (unlike canary), and
a rollback that is simply "roll the previous version forward". The workflow's core discipline is
making the checks that pace the rollout actually mean something.

**Preconditions.**

- The service is stateless per instance (or state is externalized); any instance can die at any
  moment without user-visible loss.
- Candidate and current versions share schema compatibility (R-SHP-30); data-backed changes run
  Workflow 6 first.
- A meaningful readiness endpoint exists or can be built (it checks ability to serve, not just
  process existence).
- Capacity headroom exists for the surge budget; the fleet can absorb maxSurge extra instances.
- Monitoring can show per-version error and latency during the rollout (R-SHP-37, R-SHP-42 with
  deploy markers).

**Decision tree.**

```
Can the fleet afford maxUnavailable: 0 (surge-first)?
|
+-- YES (stateless, spare capacity)
|     -> surge first, retire after: capacity never dips below normal
|
+-- NO (at capacity, cost-bound)
      -> choose the pair deliberately:
         maxUnavailable 10-25% / maxSurge 0   (brief capacity dip, no extra cost)
      -> and verify the surviving fleet can carry peak load with the dip
         (compute: fleet_size - maxUnavailable >= peak_rps / per_instance_rps)
|
Is one instance all there is (no replicas)?
   -> rolling is undefined; run a temporary second instance or accept a
      declared blip in a maintenance note (R-SHP-24 edge case)
|
Do old and new versions have to talk to each other (gossip, peer lists)?
   -> verify version-skew tolerance before rolling, or use blue-green
      (Workflow 3) which never mixes versions in the fleet
```

**Steps.**

1. **Write the readiness endpoint that reflects serving ability.**
   Check the dependency path the instance needs (DB ping or schema-version query, warm caches,
   config loaded) - but keep it fast, deterministic, and resilient: readiness that flaps on a
   flaky downstream causes thundering restarts.
   Verify: start an instance with the DB down; it must report not-ready within the probe interval;
   restore the DB and watch it go ready without restart.

2. **Keep liveness and readiness distinct.**
   Liveness answers "is this process wedged" (restart on fail); readiness answers "should traffic
   come here" (remove from pools). Never couple readiness to liveness behavior, and never make
   readiness depend on an optional, non-critical dependency - or one slow cache marks every pod
   unready at once.
   Verify: config review shows two separate probes with different failure semantics; a comment
   documents what each is allowed to check.

3. **Set the rollout budgets from arithmetic, not defaults.**
   Compute maxSurge/maxUnavailable from peak load vs per-instance capacity (the decision tree
   formula), then round DOWN on unavailability, UP on surge.
   Verify: the numbers in the manifest trace to a written calculation, not to a copied example.

4. **Add the preStop hook and connection draining.**
   Before an instance dies it should stop accepting NEW connections, finish (or bound) in-flight
   ones, and deregister from load balancing - otherwise every rollout sheds a small percentage of
   requests as pods vanish.
   Verify: during a drill rollout, zero 502/connection-refused entries appear in gateway logs
   attributable to termination.

5. **Pin the version-skew window in tests.**
   While rolling, old and new versions serve SIMULTANEOUSLY. Prove in staging that a request
   started on the old version completes when its follow-ups hit the new version (and vice versa).
   Verify: an explicit test runs mixed-version request chains; this is what makes the rollout
   safe rather than hopeful (R-SHP-36's application-level case).

6. **Confirm the rollback target is deployable by digest.**
   Rolling rollback = rolling forward the previous version. The previous digest must exist and be
   deployable (R-SHP-03); verify by deploying it to staging during this cycle's rehearsal.
   Verify: rehearsal log shows the previous version rolled forward and healthy.

7. **Start the rollout inside a staffed window.**
   Kick off the update (kubectl rollout, ASG swap, or platform equivalent), with on-call staffed
   for the first observation window (R-SHP-25).
   Verify: audit entry records trigger time, actor, digest, and budget values used.

8. **Watch per-version metrics during the rollout, not just pod state.**
   Error rate and p95 split by version (deploy markers on, R-SHP-42). Pod Running is
   informational; the gate is user-journey behavior (R-SHP-27).
   Verify: dashboards show two version cohorts during the rollout window; the review looks at
   their delta, not the average.

9. **Respect the pacing gates at every batch.**
   The platform waits for readiness between batches - do not override with higher concurrency
   "to go faster". If the rollout is too slow, fix the readiness interval or batch size in the
   manifest for NEXT time; speeding the current one by force is how a rolling deploy becomes a
   rolling outage.
   Verify: rollout timeline shows batch -> readiness-settled -> batch pacing; no manual skips.

10. **Meet the abort criteria? Roll forward the previous version.**
    If journey errors or latency breach the pre-committed thresholds (R-SHP-29), trigger rollback:
    deploy the previous digest as another rollout. Record it, preserve evidence (R-SHP-34), and
    only then diagnose (R-SHP-46).
    Verify: (on a real or drilled abort) rollback executed via the same pipeline path; timeline
    has the trigger, action, and restored timestamps.

11. **Complete and confirm the fleet converged.**
    Verify all instances run the new digest, config counts match the manifest, and no instance
    was skipped by the controller's retry logic.
    Verify: fleet inventory query shows one version everywhere; the deploy audit closes the event
    (R-SHP-20).

12. **Record, review, and tune.**
    Save rollout duration, batch count, abort drills, and any readiness flap events; bring them
    to the release review and adjust budgets or probes for the next release.
    Verify: rollout summary in the release record; probe/budget changes tracked as actions.

**Worked example: budgets that come from arithmetic**

```text
peak demand:     4000 rps sustained
per instance:    100 rps comfortable (measured, not hoped)
fleet:           50 instances -> need 40 able at all times
maxUnavailable:  25%  (50 -> down at most 12.5 -> floor 37 >= 40? NO, 37 < 40)
maxUnavailable:  10%  (floor 45 >= 40: PASS)   maxSurge: 10%
# write this calculation in the manifest comment; review it when load grows
```

**Deliverables.**

- Readiness and liveness probes with distinct semantics and a documented check list.
- Surge/unavailable budgets traced to a written capacity calculation.
- preStop hook with zero-connection-loss drill evidence.
- Version-skew mixed-request test passing in staging.
- Rollout audit (trigger, digest, budgets, batches, outcome) and a rollback-drill log.

**Failure points.**

| Failure | Symptom | Correction |
|---|---|---|
| TCP-only readiness | 502s via "ready" pods | Dependency-aware probe (step 1) |
| Readiness flaps on flaky dep | Rolling restart storms | Harden or ignore non-critical deps (step 2) |
| Default budgets | Capacity dip at peak | Arithmetic budgets (step 3) |
| No preStop draining | Request loss at every batch | Hook + drill (step 4) |
| Speeding up mid-rollout | Overridden gates, mass failure | Fix pacing next time, never this time (step 9) |
| Averaged metrics | New version's errors hidden by old | Per-version dashboards (step 8) |

**Exit criteria.**

- Readiness checks reflect serving ability and are the pacing gate (R-SHP-24, R-SHP-27).
- Budgets computed from capacity, documented next to the manifest (R-SHP-24).
- Version skew tolerated by explicit mixed-version tests (R-SHP-36).
- Rollback target proven deployable this cycle; abort path exercised (R-SHP-04, R-SHP-29).
- Fleet converged to one digest with the audit record complete (R-SHP-20).

### Worked example: a readiness endpoint that earns its name

```text
GET /ready -> 200 when ALL of these hold (checked cheaply, cached 2s):
  db_schema_version == expected(N or N-1)   # survive mid-rolling skew (step 5)
  migrations_applied                        # instance refuses traffic pre-schema
  config_secrets_loaded                     # not running on defaults
  cache_warmed OR warmup_grace_expired      # first requests can actually serve

GET /live -> 200 when the process answers; checks NOTHING else.
  (a wedged worker loop sets this to 503 -> platform restarts the instance;
   a missing optional dependency NEVER lives here)
```

The distinction is load-bearing: readiness removes the instance from traffic pools so users
never see a half-warm pod; liveness exists so a truly hung process gets restarted. When one
endpoint silently serves both roles, every blip either restarts pods (too aggressive) or sends
traffic to pods that cannot serve (too lax). This file is reviewed at every release that changes
startup or dependency behavior (R-SHP-43).

### Pacing and batch sizing

- Batch size answers "how many instances may be replaced concurrently"; readiness settles it.
  Large batches with slow readiness converge quickly and dangerously; small batches with fast
  readiness crawl. Measure settle time in staging and size batches so one batch's failure is
  visible before the next starts.
- The timeout on "waiting for readiness" is a decision: too short and every slightly-slow boot
  marks instances unready forever (rollout stalls); too long and a genuinely wedged version
  extends the skew window. Set it, drill it, and treat a timeout as an abort signal - not as
  "retry until it passes".
- Parallel rollouts on the same service (two releases racing) are forbidden: one rollout at a
  time, enforced by the deploy tooling, not by politeness.

### Rolling rollback is a rollout - drill it as one

Rolling's rollback is "roll the previous version forward", which means the rollback inherits
EVERY requirement of the original rollout: readiness gating, budgets, skew tolerance, pacing.
A rollback that is not drilled is a second, scarier rollout performed during an incident:

- **Drill both directions in the cycle rehearsal:** new-onto-old and old-onto-new, both timed
  from decision to healthy fleet. The larger of the two numbers is the honest RTO contribution.
- **Check the abort asymmetry.** If rolling back takes twice as long as fixing forward would,
  say so in the release record before the window (R-SHP-29); the abort decision deserves that
  arithmetic rather than an assumption.
- **A rollback mid-rollout (new version half-deployed) is the skew test with stakes.** The drill
  includes aborting a half-finished rollout and converging the fleet back to one version.

## 6. Database-backed release (expand-contract coordination)

**Purpose.** Ship a release that changes the schema without ever making rollback impossible or
requiring downtime. The coordination discipline: application deploys and schema changes move on
different clocks, connected by compatibility windows. This workflow choreographs three releases
(N, N+1, N+2) for one change, so that every moment, at least one safe rollback exists.

**Preconditions.**

- The change is analyzed into expand / backfill / contract phases (mechanics in
  `references/release.md` section 3 - this workflow adds the operational choreography).
- Staging can hold production-shape data volumes for the backfill rehearsal (Workflow 2's data
  policy).
- The database supports non-blocking operations available (concurrent index creation, lock
  timeouts) or the maintenance window is planned and communicated.
- A compatibility test exists: the PREVIOUS application version must run against the new schema.

**Decision tree.**

```
What does the change do to data shape?
|
+-- Add nullable column / new table
|     -> release N: expand only. Old app ignores it, new app writes it.
|
+-- Change meaning of existing column / add NOT NULL
|     -> release N: expand (new column), N+1: backfill + flip reads,
|        N+2: contract (drop old) - never in one release
|
+-- Delete/drop anything
|     -> N+2 only, after N+1's read-flip is verified stable in prod
|
+-- Constraint changes (unique, FK)
      -> verify existing data first (find violations BEFORE adding the
         constraint), else the constraint deployment IS the outage
```

**Steps.**

1. **Write the three-release plan before writing the migration.**
   One table per change: release N expand DDL, N+1 backfill + flip, N+2 contract DDL, with the
   rollback story for each phase. If the change does not fit the pattern, it is a different
   workflow (forward-fix with maintenance window), and that is stated explicitly.
   Verify: plan reviewed and linked from all three release records.

2. **Release N - ship the expand migration with the feature dark.**
   Deploy DDL that adds structures without breaking old code (nullable columns, new tables,
   duplicate-index-by-new-name). The application change ships behind a flag defaulting OFF
   (Workflow 7), so N's deploy exercises nothing risky.
   Verify: old version runs green against the new schema in staging (the compatibility test);
   migration ships with its "this is safe to keep forever" statement.

3. **Release N - verify locks and duration on production-shape data.**
   Rehearse the DDL against a copy of production scale: measure duration and lock behavior; use
   concurrent/online options where supported; set lock_timeout so a blocked migration fails fast
   instead of freezing the site.
   Verify: rehearsal log with timings; any statement needing exclusive locks on hot tables is
   rewritten or scheduled into a communicated window.

4. **Release N+1 - backfill in batches, resumable, throttled.**
   A job copies old data into the new shape in bounded batches (e.g. 10k rows), sleeping between
   batches, checkpointing progress so it can resume after a crash. Estimate total time from a
   measured batch, not from row-count optimism.
   Verify: backfill job resumable (kill mid-run, restart, no duplicates); batch duration measured
   and total projected within the window.

5. **Release N+1 - verify completeness, then flip reads to the new shape.**
   Count checks (rows backfilled vs expected, NULL rate on the new column), then move reads to
   the new column/structure in application code. Dual-write continues so the old path stays
   consistent during the window.
   Verify: completeness query matches source counts exactly; read-flip ships behind a flag and is
   exercised on a canary slice (Workflow 4) before fleet-wide.

6. **Release N+1 - only then tighten the constraint.**
   Adding NOT NULL or unique constraints happens after backfill verification, in its own deploy,
   with the violation-check query run first in production.
   Verify: constraint deploy is a separate audit entry; zero pre-violations found by the check.

7. **Monitor the dual-write window for divergence.**
   While both shapes are written, run a periodic diff (sampled or full): old column vs new column
   must agree. Divergence is a finding that stops the contract phase until explained.
   Verify: divergence report runs on a schedule; N+1's release record carries its results.

8. **Release N+2 - contract: stop writing the old shape, wait, drop it.**
   First deploy: remove old-shape writes in code. Observe one release cycle. Second deploy: drop
   the old column/index/table. The order matters - dropping before the write-stop is verified is
   the classic data-loss mistake.
   Verify: write-stop verified by log/config inspection before the DROP is approved.

9. **Retire the rollback story formally at each phase boundary.**
   N's rollback story dies when N+1's flip is stable; N+1's dies when N+2 drops the old shape.
   Each retirement is a recorded decision, not a realization during an incident.
   Verify: release records note which rollback paths are live at which point (R-SHP-29 needs
   this to pick the right abort action).

10. **Drill the mid-window rollback.**
    Rehearse: N+1 code rolling back onto N's schema (it must, that is the point of expand), and
    the backfill job being safely stopped/restarted. The mid-window rollback is the least
    practiced and most needed.
    Verify: drill log; any incompatibility found blocks the next phase.

11. **Communicate the windows to everyone who touches the DB.**
    Analytics queries, reports, external consumers, and dashboards that SELECT the old column
    break at N+2. Publish the drop date and the migration path for each consumer.
    Verify: consumer list with owners; each notified and confirmed before the DROP.

12. **Close the plan.**
    At N+2: archive the plan table with actual dates, divergence findings, drill results; file
    the systemic notes (what the pattern missed this time) for the postmortem/index review
    (R-SHP-57).
    Verify: closed plan doc linked from the final release record and the release review.

**Worked example: one change, three releases, three rollback stories**

```text
Change: orders.tax_amount computed server-side (was client-only)

N     expand:  ADD COLUMN tax_amount NUMERIC NULL
               rollback story: none needed (old app unaffected)
N+1   flip:    backfill 4.2M rows in 10k batches (~35m measured);
               dual-write both shapes; flag tax_server_read=ON via canary
               rollback story: flag OFF -> reads revert to old shape (live until N+2)
N+2   contract: write-stop old shape verified -> DROP COLUMN tax (old name)
               consumer list: 2 reports migrated, 1 analytics query rewritten
               rollback story: none - forward-fix from here (recorded)
```

**Deliverables.**

- Three-release plan table with per-phase DDL and rollback stories.
- Lock/duration rehearsal log for every migration statement.
- Resumable, throttled backfill job with completeness verification queries.
- Dual-write divergence monitoring with results on record.
- Consumer notification list and the closed plan document.

**Failure points.**

| Failure | Symptom | Correction |
|---|---|---|
| Expand and contract in one release | Rollback impossible (R-SHP-31) | Three-release plan (step 1) |
| Unrehearsed DDL on prod scale | Table locked for hours | Lock rehearsal (step 3) |
| Backfill estimated by hope | Window blown, job killed mid-run | Measured batches + resumability (step 4) |
| Constraint before violation check | Deploy IS the outage | Check first (step 6) |
| Old shape dropped with writers alive | Data loss | Write-stop verification (step 8) |
| Forgotten report readers | Broken dashboards after N+2 | Consumer list (step 11) |

**Exit criteria.**

- At every point in the plan, at least one recorded, drilled rollback path exists (R-SHP-29,
  R-SHP-30).
- No migration breaks the previous application version (compatibility test green each release).
- Backfill verified complete before any constraint tightened (step 6).
- Contract phases executed only after write-stop verification (R-SHP-31).
- The closed plan document feeds the release review with systemic notes (R-SHP-56).
- The closed plan document feeds the release review with systemic notes (R-SHP-56).

### Quick reference: phase gates

| Phase | Ship in | Gate to pass | Rollback story live? |
|---|---|---|---|
| Expand (N) | DDL + dark code | Old app runs on new schema | No rollback needed |
| Backfill (N+1) | Batch job | Completeness counts match | Job restartable |
| Read flip (N+1) | Flag + canary | Divergence report clean | Flag OFF reverts reads |
| Constraint (N+1) | Separate deploy | Violation check = zero | Constraint drop script |
| Write-stop (N+2) | Code deploy | Log/config proof of no writers | Forward-fix begins |
| Drop (N+2) | DDL | Consumer list confirmed | None - forward-fix |

### When expand-contract does not fit

Some changes cannot ride the three-release pattern, and pretending otherwise is worse than
saying so at the start:

- **Incompatible hot fixes** (repairing corrupted values, fixing a mis-keyed constraint): plan a
  forward-fix with a maintenance window, stop writes first (R-SHP-49), snapshot before repair
  (R-SHP-34), and record that normal rollback does not exist for this change. The release record
  says so in plain words.
- **Global uniqueness added to uncontrolled data**: if duplicate values exist, the constraint
  deployment fails or, worse, the deduplication deletes business data by surprise. Dedup needs
  its own reviewed plan (who decides which duplicate survives), not a backfill setting.
- **Engines without online DDL** (small managed databases, older versions): expand migrations
  may still lock hot tables. Either schedule communicated windows (R-SHP-26) for every phase, or
  move the risky parts to a side table with the same expand-contract logic at smaller scale.
- **Pure renames in APIs**: handled as additive alias (expand), deprecation window (dual-write
  of old and new names), then removal (contract) - the same pattern wearing API clothes.

The honest closing line for any of these: "this change has no continuous rollback path; here is
the window, the stop-writes plan, and the owner" - recorded in the release record and said out
loud at go/no-go (R-SHP-02). What is forbidden is discovering mid-incident that the plan had no
path back; the workflow above exists so that sentence never needs to be said.
### Backfill job skeleton (resumable by construction)

```python
# backfill.py - batched, checkpointed, throttleable (Workflow 6, step 4)
BATCH = 10_000          # size from a measured batch duration, not hope
PAUSE  = 0.2            # seconds between batches; tune against replica lag

def run():
    cursor = load_checkpoint()          # last processed id; None = start
    while True:
        if stop_flag_is_set():          # kill switch for the backfill itself
            save_checkpoint(cursor); return
        rows = fetch_batch(after=cursor, limit=BATCH)
        if not rows:
            mark_complete(); return
        apply_rows(rows)                # idempotent upserts, not blind inserts
        save_checkpoint(rows[-1].id)    # checkpoint BEFORE returning control
        sleep(PAUSE)
# kill mid-run -> restart -> continues from checkpoint, no duplicates, no gaps
```

Three properties matter more than the language: idempotent row application (re-running a batch
is safe), a checkpoint written before control returns (crash = resume, not restart), and a stop
flag wired to the same operations channel as every other kill switch (R-SHP-49's spirit, applied
to data movement). The completeness query (step 5) is this job's smoke test.

## 7. Release with feature flags (flag plan, kill switches)

**Purpose.** Ship code to production before exposing behavior, then expose it deliberately:
cohorts first, then percentages, with every risky path reversible by a flag flip instead of a
rollback. The flag plan is written before the release; the kill switch is drilled before it is
needed; the cleanup ticket exists from the day the flag is born (R-SHP-33).

**Preconditions.**

- A flag store the application reads once per request (config service, database-backed flags, or
  platform config) with measured flip latency and a proven propagation path.
- Stable user identifier for bucketing (Workflow 4's bucketing example applies unchanged).
- Every flag has a registry entry: name, owner, default, creation date, removal ticket (R-SHP-33).
- Flag state is logged with requests (R-SHP-40) so an incident can be correlated to flag values.
- The old code path still exists and is tested - a flag whose OFF path is dead is not a flag, it
  is a forward-only deploy with extra steps.

**Decision tree.**

```
What kind of change is this?
|
+-- Performance/infra change (cache, query, provider)
|     -> dark launch: flag OFF ships first; ON exercised via canary
|        metrics (Workflow 4); kill switch = flag flip
|
+-- Behavior change (checkout, pricing, permissions)
|     -> cohort plan: internal -> beta list -> percentage; old path
|        default ON for everyone until each gate passes
|
+-- Emergency-disable-only change (third-party dependency)
|     -> kill switch only: no exposure plan, one flag per dependency,
|        drilled (step 6), documented in the runbook
|
+-- Whole-new feature (no old path)
      -> flag gates a REAL fallback: maintenance page or a graceful
         "not yet available" state - never an exception page
```

**Steps.**

1. **Write the flag plan before writing the release code.**
   One table per release: flag name, what it controls, default state, exposure stages (who/when),
   kill-switch owner, removal ticket. Flag plans drafted after the code exist are how permanent
   flags are born.
   Verify: plan reviewed; every row has an owner and a removal ticket reference (R-SHP-33).

2. **Create the flag with the OLD path as default.**
   Default OFF means production receives the new code and serves the old behavior; nothing changes
   for users until exposure begins (this is the dark launch, R-SHP-58's edge case).
   Verify: production deploy with flag OFF shows zero behavior delta in journey metrics.

3. **Read flags once per request and log their state.**
   One evaluation point at request start, value carried through the request context (R-SHP-40).
   Scattered checks are how flag state becomes inconsistent within a single user journey.
   Verify: one request's logs show a single consistent flag value across all services it touches.

4. **Wire the kill switch as a one-operation flip with measured effectiveness.**
   The switch is a config change, not a deploy; measure time from flip to all instances serving
   the old path (cache TTLs and client caching included in the measurement).
   Verify: drill log records flip-to-effective time in production-like conditions (R-SHP-33).

5. **Expose to internal cohort first.**
   Staff/beta cohort flag ON for a working week: real usage, real data, fallback available. Log
   the cohort's flag state everywhere user state is logged (support can reproduce).
   Verify: cohort week summary (issues found, metrics) written before percentage exposure begins.

6. **Drill the kill switch with the cohort active, not in a vacuum.**
   Flip OFF mid-week, confirm the cohort experiences the old path correctly and instantly (the
   drill tests both the mechanism and the fallback code path).
   Verify: drill in the flag plan record; any "old path no longer works" finding blocks exposure.

7. **Roll out by percentage using the canary workflow's gates.**
   1 -> 5 -> 25 -> 100 with the observation windows and committed abort criteria of Workflow 4;
   the flag IS the canary gate here.
   Verify: per-step comparison logs exist; step-ups are decisions with values attached.

8. **Define what each flag state means for support before each stage.**
   A support brief per stage: what changed, what a user in the ON bucket sees, what the OFF bucket
   sees, and the macro for "I see different screens than my colleague" (bucketing, R-SHP-06).
   Verify: brief sent before each exposure stage; macros present in the support tooling.

9. **Record flag state in the incident workflow.**
   When something misbehaves during exposure, the first mitigation candidate is the flag flip
   (R-SHP-46): preserve evidence, flip, announce. The release record and incident doc both carry
   flag states at declare time.
   Verify: incident template includes flag-state capture as a first-minute item (Workflow 8).

10. **At 100%, convert the flag from gate to dead code on a schedule.**
    Remove the flag checks in the NEXT release (code now unconditional), close the removal ticket,
    update the registry. A flag at 100% for a quarter is an incident waiting to be triggered by
    accident.
    Verify: removal ticket status; registry updated; next release's diff shows the checks gone.

11. **Audit the flag inventory each quarter.**
    List every flag, its age, owner, and state; flags older than their planned life get removal
    tickets re-dated or risk-accepted explicitly (R-SHP-41's discipline applied to flags).
    Verify: audit note with per-flag dispositions; the count did not only grow.

12. **Close the release record with the exposure timeline.**
    Dates for dark launch, cohort, each percentage step, 100%, and flag removal - the whole story
    in one place for the release review.
    Verify: timeline present; release review includes flag lessons (e.g. flip latency, gaps found).

**Worked example: a flag plan row set**

```text
# release 2.5.0 flag plan (written before the code, reviewed 2025-11-10)
flag: checkout.tax_v2        owner: ana    removal: SHP-2287 (due 2026-01-15)
controls: tax computation path (server-side v2)
default: OFF (v1 client-side logic serves; tested unchanged)
stages: dark (11-14) -> staff cohort (11-17) -> 5% (11-21) -> 25% (11-24) -> 100% (11-26)
kill switch: flag flip, drilled 11-12, effective in 9s (incl. 60s config TTL)
support brief: sent 11-13, 11-20 (per stage, macros: "my total changed", "tax looks wrong")
rollback story: flip OFF restores v1 reads (schema expanded in 2.4.x, see Workflow 6)
```

**Deliverables.**

- Flag plan reviewed before code freeze; registry entries with owners and removal tickets.
- Dark-launch deploy with zero user-visible delta, verified by journey metrics.
- Drilled kill switch with measured flip-to-effective time.
- Exposure timeline with per-stage support briefs and comparison logs.
- Quarter flag audit and the completed removal ticket.

**Failure points.**

| Failure | Symptom | Correction |
|---|---|---|
| Flag default ON at ship | "Dark launch" is live exposure | Default OFF (step 2) |
| Scattered flag reads | One journey mixes both versions | Read once per request (step 3) |
| Untested OFF path | Kill switch flips to broken code | Drill with cohort active (step 6) |
| Flags at 100% forever | Accidental trigger = incident | Scheduled removal (step 10) |
| No support brief per stage | Users know before support does | Stage briefs (step 8) |
| Bucketing by session | Users see both versions | Stable ID (Workflow 4, step 5) |

**Exit criteria.**

- Every flag has owner, default (old path), removal ticket before release (R-SHP-33).
- Kill switch drilled and measured, not documented (R-SHP-33 verification).
- Exposure followed committed stages with recorded gates (R-SHP-02, R-SHP-29).
- Flag state is request-correlated and incident-capturable (R-SHP-40).
- Removal executed and audited; inventory did not only grow (R-SHP-41).

### The flag lifecycle in one picture

```
create ---- registry entry, owner, removal ticket (day 0)
   |
ship ----- default OFF, dark launch, zero user delta
   |
drill ---- kill-switch drill with cohort active, flip time measured
   |
expose --- staff cohort -> 5% -> 25% -> 100% (Workflow 4 gates at each step)
   |
convert -- 100% stable -> remove checks next release, close ticket
   |
retire --- registry updated, audit confirms the flag count did not only grow
   X ---- any stage can abort backward: flip OFF is always available until convert
```

The backward arrow is the whole point: from ship through expose, the OFF position is a complete,
tested alternative path. The moment the flag converts (checks removed), the flag stops being a
safety mechanism and becomes code - which is why conversion is a release task with a ticket, not
an afterthought.

### Flag anti-patterns worth naming

- **The launch flag as a "temporary" branch:** a flag defaulting ON at first deploy is a deploy
  without a rollback path wearing a flag costume. Default OFF, always, until the plan says
  otherwise (R-SHP-33).
- **The flag graph:** flags that combine (A and B, or A unless B) produce state spaces nobody
  tests. If two flags interact, the plan names the combinations that are supported and the drill
  covers them; otherwise one waits for the other.
- **The archaeology flag:** "nobody dares remove it, someone might depend on it". The audit
  (step 11) exists to force these to a decision: remove with a canary-step exposure of the
  removal, or risk-accept the permanent flag with a named owner.
- **The flag as configuration:** product settings (default language, theme) are not kill
  switches; mixing them into the flag store makes the safety inventory noisy and the settings
  brittle. Separate stores, separate disciplines.

### Config TTL and flip latency: the kill-switch budget

A flag flip is only a mitigation if it lands faster than the harm compounds; the budget comes
from the incident math, not the config vendor's marketing:

- **State the budget per flag.** For a checkout-affecting flag, the escalation threshold in
  Workflow 8 is ~20 minutes; the flip must be effective in tens of seconds, not tens of minutes.
  Write the number into the flag plan (step 1) next to the drill result.
- **TTL is the lever.** Config caches reconcile on TTL; a 60-second TTL bounds worst-case flip
  time at TTL + propagation. Per-flag TTL overrides exist for precisely the flags that are also
  kill switches; long-TTL "settings" flags and short-TTL safety flags live in different tiers.
- **Client-cached flags are a special case.** Mobile clients reconcile when the app refreshes
  config, which may be hours away; the server-side kill switch stops the harm server-side, and
  the client plan (force-refresh on next launch, degraded mode) is part of the runbook, written
  before exposure.
- **Measure the whole chain in the drill.** Flip -> config store -> all instances -> (worst
  case) clients. The drill number (step 4) is the only flip latency the release record accepts.

### Exposure stage communication, ready to send

Flag and canary stages change what users see, and support absorbs the questions; two short
templates keep that absorption deliberate (R-SHP-06, R-SHP-58):

```text
# support brief - stage start (send BEFORE the step)
STAGE: checkout.tax_v2 opening to 5% of users at 14:00Z.
SEE: new totals layout for the 5% bucket; others unchanged.
REPORT: "totals look wrong" -> tag tax-v2, attach order id + user id
        (bucket check: flag state is logged per request).
ESCALATE: any double-charge wording -> SEV2 channel immediately.
MACRO: "prices are the same; the layout is new for some accounts - is
        the amount itself wrong? if so, reply with the order id."
```

```text
# user-facing note - only when a stage visibly changes behavior
What: some accounts see a redesigned totals step (same prices, same math).
When: starting Nov 21, gradually through Nov 26.
If something looks wrong: check the order details page; report via support
with your order id - we can see exactly which version you saw.
Known issue: none at publish time; updates at the status page.
```

Both templates name the bucket (who sees what), the reporting path with the identifiers that
make diagnosis possible, and the escalation trigger. The support brief goes out before the step
opens - not after the first confused ticket arrives - and its field values come from the flag
plan (step 1), so the two documents never disagree.

## 8. Incident response first hour

**Purpose.** Take an incident from first detection to a stable mitigated state with roles
assigned, a timeline running, stakeholders informed, and evidence preserved. The first hour
decides most of the outcome: mitigation before diagnosis (R-SHP-46), stop-writes on data risk
(R-SHP-49), fixed-cadence communication (R-SHP-50), and no unplanned changes (R-SHP-51). Later
hours are usually just continuation; the first hour is the craft.

**Preconditions.**

- A severity table exists with response expectations per level (R-SHP-48) and everyone on-call
  has read it.
- Roles are staffed: on-call operations lead reachable, one person able to take commander, one
  able to take comms (they may be the same two people for SEV2).
- Templates ready: incident doc (with role fields and timeline), status update format, support
  macro skeleton.
- The mitigation menu exists per service: rollback (Workflow 5 path), flag flips (Workflow 7),
  scale-out, dependency failover, maintenance mode, stop-writes (R-SHP-49) - each with its
  runbook link (R-SHP-39).
- Escalation paths tested: who calls whom, including vendor support lines and their SLAs.

**Decision tree at declaration.**

```
Something is wrong. Who noticed and how?
|
+-- Alert fired (journey/SLO symptom)  -> declare SEV per table, open doc
+-- Support flood                      -> confirm with metrics, then declare
+-- Engineer intuition                 -> verify (5 min max), then declare;
|                                         false declares are cheap, late ones are not
|
Is user data possibly being written wrongly?
   YES -> stop writes FIRST (R-SHP-49), then declare SEV1
   NO  -> continue
|
Is a deploy/config/flag change in the last 24h on the failing path?
   YES -> that change is the first mitigation candidate: roll it back (R-SHP-46)
   NO  -> check config/secrets/infrastructure/vendor in the same window
|
Mitigation candidate clear?
   YES -> execute it, watch recovery metrics
   NO  -> commander assigns parallel probes: infra, deps, recent changes
```

**Roles at declaration (one line each, written into the doc).**

| Role | Person | Does | Does NOT |
|---|---|---|---|
| Incident commander | named | coordinates, owns decisions, timeline, close-out | hands-on-keyboard |
| Operations lead | named | executes mitigation, preserves evidence | talks to stakeholders |
| Communications lead | named | cadence updates, support brief, status page | changes systems |

**Steps.**

1. **Declare: severity, doc, channel.**
   Create the incident doc from the template; name severity per the table; pin the channel.
   Declaring is cheap and reversible - the cost curve of NOT declaring is steep.
   Verify: doc exists within minutes, severity and declared-time stamped (R-SHP-47).

2. **Assign the three roles out loud.**
   Named people, written into the doc, confirmed by each. If staffing is short, commander is
   still separate from mitigation (R-SHP-45); comms may be the commander's second hat ONLY for
   SEV3.
   Verify: doc role table filled; commander confirms they are not holding a terminal.

3. **Start the timeline and keep it running.**
   Every action, observation, and decision appended with UTC time and actor, in one shared doc -
   chat is noise, the doc is the record (R-SHP-47).
   Verify: first entries exist (detection, declare, roles); comms lead owns the 5-minute
   backfill duty from chat.

4. **Mitigate before diagnosing.**
   Follow the decision tree: data risk -> stop writes; recent change -> roll it back; clear
   candidate -> execute. Every mitigation is announced in-channel before execution (R-SHP-51).
   Verify: timeline shows mitigation attempts ordered by reversibility and speed; the first
   diagnosis entry comes AFTER the first mitigation entry.

5. **Preserve evidence before state-changing recovery.**
   Before rollback, failover, or cleanup: export logs, snapshot affected data, record digests,
   config and flag states (R-SHP-34). At SEV0-level active harm, containment outranks evidence.
   Verify: evidence bundle keyed by incident ID exists before the first destructive action.

6. **Publish the first status update inside the cadence.**
   Within 15-30 minutes for SEV1: impact in facts, what is being done, what is unknown, next
   update time (R-SHP-50). The comms lead owns it; the commander approves facts.
   Verify: update timestamped and structured fact/unknown/next; support receives their brief
   version simultaneously.

7. **Escalate on timer, not on hope.**
   If mitigation has not restored service within the severity's escalation threshold (e.g. 20
   minutes SEV1), the commander escalates: more responders, vendor support tickets with
   affected-account language, leadership notification per the severity table.
   Verify: escalation trigger times recorded; vendor ticket numbers in the doc.

8. **Hold the no-unplanned-change line.**
   Autoscaling and self-healing may act; humans do not deploy unrelated fixes, restart unrelated
   services, or "just try" changes without announcement and timeline entry (R-SHP-51).
   Verify: every change in the window has an announce-then-execute pair in the timeline.

9. **Confirm recovery with journey metrics, not vibes.**
   Before any talk of closing: journey success back to baseline range, error rate normal, queue
   depths draining, support ticket inflow falling (R-SHP-27).
   Verify: recovery numbers cited in the doc with timestamps; not "it seems fine now".

10. **Run the handoff ritual if the hour crosses a shift.**
    Outgoing operations lead walks the incoming one through the doc: current state, what was
    tried, what is pending. The doc is the handoff; the walkthrough is the checksum.
    Verify: handoff entry in the timeline naming both parties and their agreement.

11. **Close explicitly when the criteria hold (R-SHP-52).**
    Commander declares closure: impact summary, follow-up list (refunds, corrections, affected
    users), postmortem scheduled, closure announced to every audience that got updates.
    Verify: closure entry with the three elements; follow-up items have owners and dates.

12. **Book the postmortem before the adrenaline fades.**
    Schedule within five business days (R-SHP-53), name the author (often the commander), link
    the timeline as source material. The postmortem workflow (Workflow 9) starts here.
    Verify: postmortem meeting on the calendar with attendees; author named in the closure entry.

**Worked example: the first 45 minutes, as the timeline should look**

```text
14:02Z sam    alert: CheckoutJourneyFailure (success 91%, threshold 97%)
14:04Z ana    DECLARE SEV2 (two services degraded, workaround: none)
14:04Z roles  commander ana / ops sam / comms poi
14:06Z sam    evidence: logs 14:00-14:06 exported; digest 9f1c..., flags: tax_v2=ON
14:08Z sam    MITIGATE: tax_v2 flag -> OFF (deployed 90 min ago, on failing path)
14:11Z sam    flag effective; journey 96.8% and climbing; evidence preserved
14:15Z poi    UPDATE#1: impact (checkout degraded 13:50-14:11Z), mitigation applied,
              unknown: root cause + data impact, next update 14:45Z
14:26Z sam    journey 99.6% (baseline range), queue drained, no new tickets 10m
14:31Z ana    timeline backfill from chat complete; diagnosis may begin (R-SHP-46)
14:45Z poi    UPDATE#2: stable, diagnosis ongoing, next update 15:15Z
14:52Z ana    follow-ups: 31 affected orders flagged; postmortem booked 11-07
```

**Deliverables.**

- Incident doc with severity, roles, and a running UTC timeline.
- Evidence bundle (logs, snapshots, state records) preserved before recovery actions.
- Status updates at cadence with the fact/unknown/next structure; support briefed in parallel.
- Mitigation entries ordered mitigation-before-diagnosis; no-unplanned-change line held.
- Explicit closure with follow-up list and a scheduled postmortem.

**Failure points.**

| Failure | Symptom | Correction |
|---|---|---|
| Commanders who mitigate | Nobody is coordinating | Role separation (step 2) |
| Diagnose-first reflex | Long outages with perfect theories | Mitigate first (step 4) |
| Evidence skipped | Postmortem has no facts | Step 5 before destructive actions |
| "We'll update when we know" | Rumor fills the silence | Cadence with next-update time (step 6) |
| Quiet mid-incident changes | Cause attribution destroyed | Announce-then-execute (step 8) |
| Closure by silence | Follow-ups evaporate | Explicit close (step 11, R-SHP-52) |

**Exit criteria.**

- Roles assigned within minutes and honored through the hour (R-SHP-45).
- Timeline complete from declare; handoffs recorded (R-SHP-47).
- Mitigation preceded diagnosis; data-risk cases stopped writes first (R-SHP-46, R-SHP-49).
- Updates at cadence with unknowns stated (R-SHP-50); comms blameless (R-SHP-59).
- Closure explicit, follow-ups owned, postmortem booked (R-SHP-52, R-SHP-53).
- Closure explicit, follow-ups owned, postmortem booked (R-SHP-52, R-SHP-53).

### Working the timeline under pressure

The timeline is the first casualty of stress - responders write in chat, not in the doc, and the
record decays exactly when it matters most. Three habits keep it alive:

- **The comms lead backfills on a five-minute timer.** Every five minutes, decisions and actions
  from chat move into the doc with UTC timestamps. The chat scrolls; the doc persists.
- **Short entries beat perfect entries.** "14:08 sam: flag tax_v2 -> OFF" is a complete entry;
  the prose can wait for the postmortem. A beautiful paragraph written at minute 40 that skips
  minutes 5-35 is worth less than ten ugly one-liners.
- **Decisions get their own entries.** "ana: declaring SEV2 (two journeys degraded)" - decision,
  actor, reason. When the postmortem asks "why did we choose X", the answer should be a timestamp,
  not a memory.

### When the first hour ends without mitigation

Some incidents do not yield in sixty minutes, and the honest first hour ends in one of three
declared states - each written into the doc, each with a next action:

- **Mitigated but not resolved:** service is serving within thresholds, cause unknown. Status
  updates continue at cadence; diagnosis proceeds with the evidence bundle; the incident stays
  open until the cause is understood or risk-accepted by the owner (R-SHP-52's criteria, applied
  deliberately).
- **Contained but degraded:** partial service (writes stopped, feature off, maintenance mode).
  The comms message says exactly what users can and cannot do; the repair plan gets a deadline;
  leadership owns the trade-off conversation.
- **Unmitigated with escalation exhausted:** all candidates tried. The commander states what was
  ruled out (with evidence), requests the next tier (architects, vendor escalation with SLA
  language, incident bridge), and the cadence holds. The worst version of this state is quiet
  improvisation - the timeline and cadence exist precisely for the hour when nothing works.

All three states preserve the same invariants: roles held, timeline running, cadence honored,
no unplanned changes. The first hour is not a promise that everything will be fixed; it is a
promise that everything that happens will be ordered, communicated, and recorded.
### The declare-or-not checklist

Declaring is reversible and cheap; not declaring is neither. Run this check before spending more
than five minutes verifying a suspicion:

- A journey metric is outside its baseline band for more than one window, OR
- support ticket inflow is spiking on one theme, OR
- any anomaly touches data writes (defaults to declare AND stop-writes, R-SHP-49), OR
- two people independently said "something is off" in the last ten minutes.

If none hold and intuition says declare anyway: declare at one severity below, verify for a
bounded five minutes, then confirm or close. Teams that punish false declares teach on-call to
wait for certainty, and certainty at 03:00 arrives only after users have paid for it. The
postmortem reviews declare-time as a metric - late declarations are findings, false ones are not.

## 9. Writing a blameless postmortem

**Purpose.** Convert an incident's raw material (timeline, evidence, memories) into a document
that changes the system: quantified impact, contributing conditions stated as system properties,
and actions with owners and dates that actually complete (R-SHP-53..57). The workflow covers the
whole arc: scheduling, drafting, the review meeting, publication, and the tracking loop that
keeps actions from quietly dying.

**Preconditions.**

- The incident is closed (R-SHP-52): timeline complete, evidence bundle preserved, follow-up
  list started.
- A postmortem meeting is booked within five business days, with responders attending (R-SHP-53).
- The author is named (often the commander; never someone who "was not involved" by convenience).
- The severity table and incident doc are at hand; the action tracker exists (even a simple board).
- The team has agreed on blameless language rules BEFORE the meeting - negotiating them mid-meeting
  fails predictably.

**Decision tree.**

```
How deep does this postmortem go?
|
+-- SEV1 / data loss / customer-visible revenue impact
|     -> full workflow below, review meeting, published document,
|        action register tracked to closure (all steps)
|
+-- SEV2 / partial degradation with workaround
|     -> full document, review meeting, actions; publication scope may be
|        internal-only (announcement still happens if users were affected)
|
+-- SEV3 minor, novel mechanism or recurring tag
|     -> light document: impact numbers, one contributing condition, one action;
|        no meeting unless it is a repeat (cluster rule, R-SHP-53 edge case)
|
+-- SEV4 / no user impact
      -> no postmortem; capture the learning as a checklist or runbook line
```

**Steps.**

1. **Schedule within five business days and name the author.**
   The meeting exists before the document; the author drafts against a real deadline, not
   aspiration. Attendees: responders plus one person who was NOT involved (outside eyes).
   Verify: calendar entry with attendees; author named in the closure record.

2. **Assemble the raw material before writing.**
   Timeline (verified against chat and logs), evidence bundle, deploy audit for the window, flag
   and config states, support ticket sample, customer reports. The draft cites sources; memory
   fills gaps only where marked as memory.
   Verify: a source list heads the document; every factual claim traces to one.

3. **Draft the impact section in numbers with sources.**
   Users affected, duration, error counts, revenue or order impact, ticket volume - each with its
   measurement source (R-SHP-54). Adjectives are replaced by numbers or deleted.
   Verify: no impact sentence survives review without a number or a link.

4. **Write the narrative in two paragraphs: trigger, then contributing conditions.**
   Paragraph one: the mechanical trigger (what failed, where). Paragraph two: the conditions that
   let it matter (missing breaker, stale runbook, threshold above the failure floor). No person
   is the subject of either paragraph (R-SHP-54).
   Verify: a language pass shows zero person-directed causation; "the deploy lacked a gate" not
   "Dana deployed".

5. **Fill the detection gap section honestly.**
   Which alert, test, or review SHOULD have caught this, and why it did not (threshold, coverage,
   timing). This section is where detection actions (R-SHP-55's types) are born.
   Verify: the gap names a specific mechanism, not "monitoring was insufficient".

6. **Write the what-went-well section.**
   Blameless includes crediting: the drill that made the rollback fast, the flag that bounded
   blast radius, the comms cadence that held. What went well is also a system property worth
   keeping (R-SHP-54's spirit, applied positively).
   Verify: at least one strength named with its evidence; reviews challenge its absence.

7. **Build the action register with owner, due date, and type.**
   Each action typed prevent / detect / mitigate / repair (R-SHP-55); each with ONE owner and a
   date. An action that needs a committee gets a first increment with a date instead.
   Verify: no row says "team", "later", or "soon"; types are honest (a monitoring action is
   "detect", not "prevent").

8. **Hold the review meeting blamelessly.**
   Author walks the document; the outside reader asks the naive questions; the language screen
   runs live (person-directed phrasing gets reworded on the spot). The meeting edits the doc, it
   does not re-litigate the incident.
   Verify: meeting notes appended; reworded phrases visible in the doc history.

9. **Publish to the index and tag contributing conditions.**
   Add to the searchable index (R-SHP-57): date, severity, systems, condition tags. Publication
   scope per the decision tree; where users were promised a retrospective, the public version
   links from the status page (R-SHP-60).
   Verify: index entry with tags exists; promised public versions are linked, not pending.

10. **Import actions into the tracker the same day.**
    Every register row becomes a tracked item with its owner, date, and type. Import is the
    author's job and part of this workflow, not a hand-waving "we'll add them".
    Verify: tracker IDs referenced in the register; zero rows without a tracker ID.

11. **Verify action completion at the next release review.**
    The standing agenda item (R-SHP-56): status per action, re-owning and re-dating overdue ones,
    explicit risk acceptance otherwise. Closure of an action means its verification ran (the
    drill executed, the alert tested), not that the ticket was closed.
    Verify: last two release review notes show the item; closed actions cite their verification.

12. **Close the document as final.**
    Status flips draft -> final when actions are imported and the review meeting happened; the
    doc joins the aggregation pool for the quarterly pattern review (R-SHP-57).
    Verify: status line updated; the quarter's aggregation includes this document.

**The template (fuller working version).**

```markdown
# Postmortem: <short, mechanical title>
Date: YYYY-MM-DD  Severity: SEV<n>  Author: <name>  Status: draft|final
Sources: timeline doc, evidence bundle ID, deploy audit window, ticket sample

## Impact (numbers, sources in parentheses)
Users affected: N (journey metrics)   Duration: H:MM (declare -> recovered)
Orders/requests lost or delayed: N (DB gap analysis)   Tickets: N (tagged sample)

## Timeline (UTC, from the incident doc)
HH:MM  trigger observed / alert fired
HH:MM  declared, roles assigned
HH:MM  mitigation applied (what)
HH:MM  recovery confirmed (metric)

## What happened (two paragraphs)
Trigger: ... (mechanical, no persons)
Contributing conditions: ... (system properties: missing gate, stale runbook,
threshold, skew tolerance)

## Detection gap
The <alert/test/review> that should have caught this: <why it did not>

## What went well
<system property that limited the blast radius, with evidence>

## Action register
| Action | Type | Owner | Due | Tracker |
|---|---|---|---|---|
| ... | prevent | ... | date | ID |
| ... | detect  | ... | date | ID |
| ... | mitigate| ... | date | ID |

## Review meeting
Date: ... Attendees: ... (incl. one not-involved reader) Notes: appended below
```

**Worked example (filled, condensed) - the checkout flag incident.**

```markdown
# Postmortem: tax_v2 flag exposure degraded checkout
Date: 2025-11-07  Severity: SEV2  Author: ana  Status: final
Sources: incident-2025-11-04 doc, evidence bundle EB-118, deploy audit 13:00-15:00Z

## Impact
1,912 checkout attempts failed 13:50-14:11Z (journey metrics); 31 orders delayed,
0 lost (DB gap analysis); 41 tickets (tagged sample); no revenue loss beyond delay.

## Timeline (condensed)
13:36  tax_v2 flag opened to 25% (planned step, Workflow 4 gate passed)
13:50  journey success fell to 91% (alert fired 14:02)
14:04  declared SEV2; roles: ana/sam/poi
14:08  mitigation: flag OFF (old path), effective 14:11
14:26  recovery confirmed (99.6%)
14:52  follow-ups listed; postmortem booked

## What happened
Trigger: the tax provider's v2 endpoint returned timeouts above its published SLA
under the 25% cohort's load, and the checkout path had no circuit breaker, so
requests piled up until the journey metric collapsed.
Contributing conditions: the canary gate compared error RATE but the 25% step
tripled absolute provider call volume; the provider timeout (8s) exceeded the
checkout budget (400ms p95); no stop-writes/runbook line existed for flag-driven
exposure of third-party paths.

## Detection gap
The journey alert caught it in 12 minutes, but the provider-saturation signal
(queue depth on tax calls) existed and had no alert. The 25% step's window also
passed before provider-side latency showed in our p95.

## What went well
Flag kill switch worked exactly as drilled: 9s to effective, zero code rollback.
Evidence preserved before the flip. Comms cadence held (3 updates in the hour).

## Action register
| Action | Type | Owner | Due | Tracker |
|---|---|---|---|---|
| Circuit breaker on provider calls (all v2 paths) | prevent | sam | 11-21 | SHP-2301 |
| Alert on tax-call queue depth (saturation signal) | detect | poi | 11-14 | SHP-2302 |
| Add "flagged third-party path" line to canary policy + runbook | mitigate | ana | 11-28 | SHP-2303 |

## Review meeting
2025-11-07, attendees: ana, sam, poi, ravi (not involved), notes appended.
Language screen: 2 phrases reworded (no person-directed causation remains).
```

**Deliverables.**

- Final postmortem document with sourced impact numbers and two-paragraph narrative.
- Detection gap and what-went-well sections filled with evidence.
- Action register with types, owners, dates, tracker IDs - imported the same day.
- Review meeting record with blameless language screen applied.
- Index entry with condition tags; public retrospective where promised.

**Failure points.**

| Failure | Symptom | Correction |
|---|---|---|
| Written from memory weeks later | Confident inaccuracies | Sources list (step 2) |
| "Dana broke it" phrasing survives | Blame, silence next time | Language screen live (step 8) |
| Actions without owners | Same incident twice | Register discipline (step 7, R-SHP-55) |
| Actions closed but not verified | Paper completion | Verification-at-closure (step 11) |
| No detection-gap section | Missing the learning that pays | Step 5 is mandatory |
| Doc published, nothing tracked | Beautiful, useless | Same-day import (step 10) |

**Exit criteria.**

- Final document within five business days, reviewed in a meeting with an outside reader
  (R-SHP-53).
- Impact quantified with sources; causation entirely systemic (R-SHP-54).
- Every action owned, dated, typed, tracked; completion verified at release review (R-SHP-55,
  R-SHP-56).
- Indexed and tagged for quarterly aggregation (R-SHP-57).
- Any promised public retrospective delivered and announced (R-SHP-60).

## Appendix A. Choosing the right workflow

The nine workflows are tools, not a curriculum; most shipping weeks use one or two. This appendix
maps situations to workflows and states the rules for combining them.

**Situation to workflow map.**

| You are about to... | Workflow | Pair with rules section |
|---|---|---|
| Set up CI for the first time | 1 | 2 (CI/CD) |
| Add staging or another pre-prod stage | 2 | 2, 3 |
| Ship a high-risk change needing instant reversal | 3 (blue-green) | 3, 4 |
| Ship a user-facing change gradually | 4 (canary) or 7 (flags) | 3, 5 |
| Replace instances of a stateless service | 5 (rolling) | 3 |
| Change the schema while releasing | 6 (expand-contract) | 4 |
| Gate exposure with flags and kill switches | 7 | 4, 5 |
| Respond to an active incident | 8 (first hour) | 6 |
| Learn from a closed incident | 9 (postmortem) | 7, 8 |

**Combination rules.**

- **Data-backed releases precede their exposure workflow.** Workflow 6's expand phase ships
  before a canary (4) or flag plan (7) exercises the new code path; running exposure on an
  unrehearsed schema couples two clocks that must stay separate (R-SHP-30).
- **Flags wrap strategies; strategies do not wrap flags.** The flag plan (7) defines exposure;
  the canary machinery (4) provides its measurement. A flag rollout without Workflow 4's gates
  is a percentage rollout with no abort criteria - the combination rule forbids it.
- **One mitigation workflow per incident.** Workflow 8 consumes the mitigation menu (rollback
  from 5, flag flip from 7); it never runs two strategies simultaneously (R-SHP-51).
- **Postmortems close what incidents open.** Every Workflow 8 run that closed as SEV1/SEV2 feeds
  Workflow 9; every Workflow 9 output lands in the release review that Workflow 1-7 runs report
  to (R-SHP-10, R-SHP-56).

**Depth control.** A first-time CI setup uses Workflow 1's steps fully; a routine rolling deploy
may compress Workflow 5 to the steps whose preconditions changed since last time - compression is
allowed when the skipped step's verification ran in the previous cycle and its precondition is
unchanged, and it is stated in the release record. Skipping verification is not compression; it
is the overclaim that section 9 of the rule catalog (R-SHP-NA) exists to stop.

### When no workflow fits

Some shipping tasks are not any of the nine: an infrastructure migration (new registry, new
platform), a vendor forced a protocol change, an org-level tooling rollout. The pattern for
those: write a one-page plan using the workflow skeleton as the shape - purpose, preconditions,
decision points, numbered steps each with a verification, deliverables, failure points, exit
criteria - and pull the governing rules from the catalog sections the plan touches (strategy
choice from section 3, rollback from section 4, communication from section 8).

The minimum viable plan states, in this order: the rollback story (or the honest absence of one,
R-SHP-30's edge case), the evidence each step will produce, the owner of the go/no-go, and the
review slot. If the plan cannot fill those four items, it is not ready to execute; if it fills
them, it is effectively a tenth workflow - and teams are encouraged to graduate their best plans
into named workflows alongside these nine.

### A worked week: the workflows in sequence

One realistic cycle, so the seams between workflows are visible:

```text
Mon  Workflow 1 (maintenance): PR pipeline at 14m (budget 15m) - shard tests
     verification: duration report attached to the release review agenda
Tue  Workflow 6 step 1-3 (release N): expand migration rehearsed on prod-shape
     copy; old version runs green on new schema (compatibility test logged)
Wed  Workflow 7 steps 1-3: flag plan reviewed; dark deploy of 2.5.0 (flag OFF);
     journey metrics show zero delta - recorded in the release record
Thu  Workflow 4 + 7 (exposure): staff cohort ON; kill-switch drill 9s effective;
     5% step passes its window with comparisons logged
Fri  Workflow 5 (unrelated service): routine rolling update, budgets from the
     arithmetic note; fleet converged in 11m; audit entry closed
Sat  Workflow 8: 5% cohort reports "totals look wrong" -> declare SEV2, roles,
     flag OFF (evidence first), cadence updates, closed in 50 minutes
Mon  Workflow 9: postmortem drafted from timeline, reviewed with outside reader,
     3 actions (prevent/detect/mitigate) imported to tracker same day
Wed  Release review (R-SHP-10): canary comparisons, drill times, action status -
     next cycle's changes come from this meeting, not from memory
```

The lesson in the seams: each workflow ends by producing evidence the NEXT workflow or meeting
consumes. Nothing is re-derived, nothing is remembered. When a week like this produces no
arguments and no archaeology, the workflows are doing their job.

### Evidence glossary

| Artifact | Produced by | Feeds |
|---|---|---|
| Drill log (rollback, restore, kill-switch) | Workflows 3-7 rehearsals | R-SHP-04, R-SHP-32, R-SHP-35 |
| Deploy audit entry (digest, actor, outcome) | Every workflow's deploy steps | R-SHP-20 |
| Per-step comparison log | Workflow 4 / flag stages | R-SHP-23, R-SHP-29 |
| Capacity arithmetic note | Workflow 5 budgets | R-SHP-24 |
| Completeness + divergence reports | Workflow 6 backfill | R-SHP-31 |
| Incident timeline + evidence bundle | Workflow 8 | R-SHP-34, R-SHP-47 |
| Action register with tracker IDs | Workflow 9 | R-SHP-55, R-SHP-56 |

When any workflow's step verification cannot name which of these artifacts it produces, the
verification is decorative - rewrite it until it names the artifact, or report the step as N/A
with the handoff owner (R-SHP-NA). Evidence glossary entries are the shared currency that makes
the release review a review of facts.

### Minimal versions for small teams

Small teams run the same workflows with fewer hands; the table below is the compression that
does NOT drop verification. Anything not in the minimal version is still required once per
cycle (rehearsals, drills) - the table compresses the per-release ceremony, never the evidence.

| Workflow | Minimal per-release version | Still required per cycle |
|---|---|---|
| 1 CI setup | The three stages + required checks (one-time setup) | Duration review; failure drill quarterly |
| 2 Stage setup | Same-digest deploy + smoke (one-time setup) | Parity checklist review; drift check |
| 3 Blue-green | Clone, smoke green, flip, watch, keep blue warm | Reversal drill every release cycle |
| 4 Canary | 1 -> 25 -> 100 with windows and committed aborts | Auto-rollback drill; baseline refresh |
| 5 Rolling | Budgets from arithmetic; readiness gate; audit | Skew test on deploys touching contracts |
| 6 DB release | Expand now, contract two releases later | Lock rehearsal; backfill completeness |
| 7 Flags | Default OFF; one cohort; drilled kill switch | Flag audit; removal tickets re-dated |
| 8 First hour | Roles, timeline, mitigate, cadence, close | Severity table review; template check |
| 9 Postmortem | Numbers, two paragraphs, register, import | Quarterly aggregation; release-review item |

The minimal version is written into the team's copy of the workflow, dated, and revisited at the
quarterly aggregation (R-SHP-57). Growth adds steps back; it does not add them silently.

## Workflow discipline

Three habits make these workflows worth their length, and their absence makes any of them
theater:

1. **Verification lines are commands, not promises.** Every step's Verify line names an artifact
   that exists after the step: a log entry, a drill time, a test output, a diff. If the artifact
   cannot be produced, the step did not happen - report it as N/A with a reason and a handoff
   (R-SHP-NA), or go run it.
2. **Decision trees are decided before pressure.** The branching points (which strategy, declare
   or not, how deep a postmortem) are resolved by the tree, calmly, before the window opens.
   Deciding live under pressure is how teams end up with a 50% "canary" and a rollback that is
   actually a rebuild.
3. **The workflow ends at the review, not at the deploy.** Each workflow's last steps feed the
   release review (R-SHP-10): the rollout summary, the drill times, the canary comparisons, the
   postmortem actions. The review is where the next release inherits what this one learned; a
   workflow that stops at "deployed" has taught the organization nothing on purpose.

Adapt length to team size, never safety: a two-person team runs the same decision trees with
fewer hands (Workflow 8's solo on-call edge case is the model), the same verification lines, and
shorter documents. What does not shrink is evidence - the honest record of what was checked, what
was found, and what was handed to whom.
