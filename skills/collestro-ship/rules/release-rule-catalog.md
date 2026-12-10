# Release Rule Catalog

Numbered, testable shipping rules for the `collestro-ship` skill. Each rule states one obligation
with an RFC-strength keyword, the reason it exists, how to verify it, a short good and bad example,
and the edge case where people most often get it wrong.

This catalog is the normative layer of the skill. It does not re-teach mechanics that live elsewhere:

- `references/release.md` - rollback decision tree, flag patterns, expand/contract mechanics, the
  one-page postmortem template.
- `references/production-readiness-controls-part-01..08.md` - the PR-0xx control library with
  failure-mode tables and rollout stages.
- `workflows/deployment-workflows.md` - step-by-step operational workflows that apply these rules.
- `workflows/devops-and-reliability-skills.md` - SK-x skill cards for activation contexts.
- `checklists/103-production-readiness-checklist.md` - the long pre-launch sweep.

When a workflow and a rule disagree, the rule wins. When a rule and user safety disagree, user
safety wins, and the deviation is written down (see How to use).

## Table of contents

- [How to use this catalog](#how-to-use-this-catalog)
- [Keyword and severity legend](#keyword-and-severity-legend)
- [1. Release readiness rules R-SHP-01 to R-SHP-10](#1-release-readiness-rules-r-shp-01-to-r-shp-10)
- [2. CI/CD pipeline rules R-SHP-11 to R-SHP-20](#2-cicd-pipeline-rules-r-shp-11-to-r-shp-20)
- [3. Deployment strategy rules R-SHP-21 to R-SHP-28](#3-deployment-strategy-rules-r-shp-21-to-r-shp-28)
- [4. Rollback and recovery rules R-SHP-29 to R-SHP-36](#4-rollback-and-recovery-rules-r-shp-29-to-r-shp-36)
- [5. Monitoring and alerting rules R-SHP-37 to R-SHP-44](#5-monitoring-and-alerting-rules-r-shp-37-to-r-shp-44)
- [6. Incident response rules R-SHP-45 to R-SHP-52](#6-incident-response-rules-r-shp-45-to-r-shp-52)
- [7. Postmortem rules R-SHP-53 to R-SHP-57](#7-postmortem-rules-r-shp-53-to-r-shp-57)
- [8. Communication rules R-SHP-58 to R-SHP-60](#8-communication-rules-r-shp-58-to-r-shp-60)
- [9. The N/A honesty rule for agent sessions](#9-the-na-honesty-rule-for-agent-sessions)

## How to use this catalog

1. **Select by task, not by volume.** Setting up CI for the first time pulls section 2 plus
   R-SHP-37..40. Preparing a release pulls section 1 plus the deployment section that matches the
   chosen strategy. Nobody applies all sixty rules in one sitting.
2. **Verification is the contract.** A rule is met only when its verification method has produced
   evidence in the current release cycle. Evidence from three releases ago is history, not proof.
3. **Precedence order when rules conflict:**
   - Data integrity and user safety rules (R-SHP-30, R-SHP-31, R-SHP-49) outrank schedule rules.
   - Detection rules (sections 5 and 6) outrank documentation rules.
   - Between two same-tier rules, the one that reduces blast radius wins.
4. **Deviating from a MUST requires a written exception:** what rule, why, compensating control,
   owner, and expiry date. An exception without an expiry is a policy change, not an exception.
5. **Deviating from a SHOULD requires a stated reason** in the release record. No paperwork beyond
   that; silence is the only unacceptable answer.
6. **Agents and assistants** follow every rule above plus the stricter section 9: they may never
   claim a rule is satisfied from memory. Unverifiable rules are recorded as N/A with a reason.
7. **Review cadence.** Re-read the sections touched by the last postmortem before the next release.
   Rules that keep producing exceptions are candidates for amendment, not for quiet ignore.

## Keyword and severity legend

| Keyword | Meaning | Deviation policy | Typical severity if violated |
|---|---|---|---|
| MUST | Absolute requirement in the stated context | Written exception with owner and expiry only | S0/S1 - release blocker |
| MUST NOT | Absolute prohibition in the stated context | Written exception with owner and expiry only | S0/S1 - release blocker |
| SHOULD | Strong default; expected in normal operations | Stated reason in the release record | S2 - follow-up before next release |
| SHOULD NOT | Strong anti-default | Stated reason in the release record | S2 - follow-up before next release |
| MAY | Genuinely optional practice | Free choice | S3 - note only |

Severity tiers used above:

- **S0** - active user harm, data loss, or security exposure. Stop the release, mitigate now.
- **S1** - release proceeds only with the written exception recorded and risk accepted by the owner.
- **S2** - release may proceed; the gap is a tracked action with an owner and due date.
- **S3** - improvement note; goes into the backlog with no gate attached.

A rule without evidence is not met. "We always do that" is a claim, not verification.

## 1. Release readiness rules R-SHP-01 to R-SHP-10

### R-SHP-01 - Every production release has a recorded go/no-go decision with a named owner

**Statement.** Every release to production MUST have a go/no-go decision recorded before the first
user-facing deploy, and the record MUST name exactly one decision owner. The owner MAY delegate the
go call to another person for a given window but MUST NOT diffuse accountability across a group.

**Rationale.** Decisions made by consensus under time pressure have no owner: when something goes
wrong at 21:40, "we all agreed" means nobody can call abort without re-running the debate. A named
owner converts the release from a mood into a decision that can be reversed by one person.

**Verification.**
- Release record exists and contains: date, version, decision, owner name, criteria result.
- The owner acknowledged the record (review approval, signed checklist, or explicit message).

**Good example.**

```text
# release-record.md (one line per release, appended)
2025-11-04 checkout-v2.3.1  GO  owner: ana  criteria: 12/12 met
  rollback: rehearsed 09:40Z  review: scheduled 2025-11-06
```

**Bad example.**

```text
# channel history is not a release record
#engineering, 21:12: "lgtm everyone, shipping"
#enginering, 21:40: "wait who can call rollback"
```

**Edge case.** Emergency fix under active incident: the incident commander is the decision owner by
default; record the decision retroactively in the incident timeline, not in a stalled review doc.

### R-SHP-02 - Go/no-go criteria are fixed before the release window opens

**Statement.** The criteria that define GO MUST be written down before the release window opens and
MUST NOT be weakened after results are known. Criteria MAY be tightened at any time.

**Rationale.** Criteria chosen after seeing the numbers stop being criteria and become narrative.
Pre-committed thresholds (test pass rate, p95 latency budget, rollback rehearsal done, security gate
passed) are what make a no-go decision defensible at 18:00 on release day.

**Verification.**
- Criteria list is dated and committed (or pinned) before the artifact build used for release.
- Diff of the criteria file between listing and release day shows no loosening.

**Good example.**

```yaml
# go-no-go.yml - committed before the release branch is cut
criteria:
  unit_and_integration_tests: pass            # MUST be green on the release commit
  p95_latency_budget_ms: 400                  # measured, not estimated
  rollback_rehearsal: done_this_cycle         # R-SHP-04
  open_sev1_bugs: 0
```

**Bad example.**

```yaml
# edited after the perf run came back slow
criteria:
  p95_latency_budget_ms: 900   # "realistic"  # was 400 before the measurement
```

**Edge case.** A new criterion discovered mid-window (for example a vendor deprecation) may be added,
but a release already in progress is judged by the criteria it opened with.

### R-SHP-03 - Release artifacts are immutable and versioned

**Statement.** Every deployable artifact MUST carry a unique, permanent version identifier (build
number plus commit SHA or content digest), and a published artifact MUST NOT be overwritten or
mutated. Rebuilding "the same version" MUST NOT produce a different artifact.

**Rationale.** Rollback means "deploy the previous artifact". That sentence is only true if the
previous artifact still exists byte-for-byte. Mutable tags like `latest` or re-pushed version tags
make rollback a rebuild with unknown differences.

**Verification.**
- Artifact registry retains every released build for at least the rollback window plus one cycle.
- Digest of the artifact deployed to production equals the digest tested in staging.

**Good example.**

```yaml
# ci: publish with content-addressed tag, never re-tag
image: "registry.example.com/app@sha256:9f1c..."   # digest pinned in the release record
tags: ["2.3.1", "git-a1b2c3d"]                     # immutable once pushed
```

**Bad example.**

```yaml
# rollback target silently rebuilt from a dirty checkout
image: "registry.example.com/app:latest"           # what is "latest" at 02:00?
```

**Edge case.** Base-image CVE patching tempts teams to rebuild old tags. Correct move: build a NEW
version that contains the patch and release it through the normal gate; old artifacts stay frozen.

### R-SHP-04 - Rollback is rehearsed, not just documented

**Statement.** For every release cycle that ships to production, the rollback path MUST be executed
once in a production-like environment, ending with a health check that proves the previous version
serves traffic. A rollback plan that has never been run is recorded as a risk, not a plan.

**Rationale.** Rollback scripts rot: credentials expire, image tags move, migrations become
irreversible. The rehearsal is the only verification that survives contact with reality, and the
rehearsal itself regularly finds gaps (missing seeds, cold cache, wrong secret) while they are cheap.

**Verification.**
- Rehearsal log exists for this cycle: artifact rolled back to, duration, post-rollback health probe.
- Time-to-restore measured in the rehearsal meets the stated rollback time objective.

**Good example.**

```text
# rollback rehearsal log - cycle 2025-11
rolled_back_to: 2.3.0 (digest 9f1c...)
duration_to_healthy: 4m12s   objective: 10m
post_checks: /healthz 200, login smoke OK, orders smoke OK
gaps_found: staging lacked the new read replica - filed SHP-2214
```

**Bad example.**

```text
docs/runbook.md: "To roll back, redeploy the previous version."
# last edited 8 months ago; tag it points to no longer exists
```

**Edge case.** Systems with true no-rollback deployments (some embedded or firmware contexts) satisfy
the spirit by rehearsing the forward-fix path and proving mitigation tooling (flags, config) works.

### R-SHP-05 - Every release ships with release notes and a changelog entry

**Statement.** Each production release MUST include user-visible release notes and a changelog entry
that lists behavior changes, known issues, and migration or config actions required from operators.

**Rationale.** Notes are how support, downstream teams, and future-you learn what changed without
reading the diff. They are also the source for the announcement (R-SHP-58) and the support briefing
(R-SHP-06); producing them at release time costs minutes and saves hours of archaeology.

**Verification.**
- Changelog diff shows an entry referencing the release version and date.
- Every entry marked "breaking" or "config required" has an action described.

**Good example.**

```markdown
## 2.3.1 - 2025-11-04
### Changed
- Checkout totals now round half-up (was half-even). No action needed.
### Config required
- Set CHECKOUT_TAX_PROVIDER=v2 before deploying; v1 API is removed.
### Known issues
- Safari <16 users may see a stale cart badge (#4312).
```

**Bad example.**

```markdown
## 2.3.1
- misc fixes and improvements
```

**Edge case.** Pure infrastructure releases with zero user-visible change still get a changelog line;
operators need to know the fleet moved even if users never notice.

### R-SHP-06 - Support is briefed before any user-visible release

**Statement.** Before a user-visible release reaches production, the support team MUST receive a
briefing covering what changes for users, known issues with workarounds, and how to escalate, and
MUST have reply macros drafted for the top three expected questions.

**Rationale.** Support is the first place users report a bad release. A support team that learns
about the change from a ticket answers wrong, escalates blindly, or invents workarounds. Briefed
support converts the first hour of a rough release from chaos into triage.

**Verification.**
- Briefing message or doc timestamped before the release window, linked from the release record.
- Macro drafts exist in the support tooling for the top expected questions.

**Good example.**

```text
# support-brief-2025-11-04.txt (sent 15:00Z, release at 17:00Z)
WHAT: checkout step 2 redesigned; same fields, new order.
KNOWN: Safari<16 stale badge - workaround: refresh; fix in 2.3.2 (#4312).
ESCALATE: any "double charge" report -> sev2 channel, attach order id.
MACROS: drafted for "where is my promo code", "cart looks wrong", "charge twice".
```

**Bad example.**

```text
# posted to #support at 17:20, twenty minutes after deploy
"fyi we shipped checkout v2 today"
```

**Edge case.** Dark releases (code deployed, flags off) change nothing for users; the briefing can be
short but the kill-switch contact list still belongs in it, so support knows whom to wake.

### R-SHP-07 - Performance is measured on the release candidate, not assumed from the last release

**Statement.** The exact artifact marked GO MUST have measured latency and throughput against the
pre-committed budget in a production-like environment. Results from an older build MAY inform but
MUST NOT substitute for measurement of the release candidate.

**Rationale.** Performance regressions ship quietly inside "just a refactor" releases. Measuring the
candidate catches the regression while it is a data point; catching it in production makes it an
incident with a rollback decision attached.

**Verification.**
- Load-test report references the release artifact digest, not just a branch name.
- Measured p95/p99 against budget recorded in the release record.

**Good example.**

```text
# perf report header (must match release record digest)
artifact: app@sha256:9f1c...   env: prod-like, seeded 5M orders
result: p95 212ms (budget 400), p99 388ms, rps at budget 1200 sustained 10m
```

**Bad example.**

```text
"perf was fine on 2.2.0 and we only changed the checkout UI"
# the UI change added a client-side sort over 10k line items
```

**Edge case.** Changes with no hot-path code (docs, cron schedules) may reuse the previous
measurement; the release record states "no hot-path delta, perf inherited from 2.3.0".

### R-SHP-08 - One risky change per release

**Statement.** A release SHOULD contain at most one high-risk change (auth, billing, permissions,
data migration, new infrastructure). Additional high-risk changes SHOULD wait for the next window.

**Rationale.** When two risky changes ship together and metrics degrade, you cannot tell which one
caused it, so you must roll back both - including the innocent one - and the postmortem loses its
main clue. Separating risky changes keeps rollback surgical and diagnosis cheap.

**Verification.**
- Release record lists changes; any release containing 2+ high-risk entries carries a stated reason.
- Rollback plan names the single change being reversed.

**Good example.**

```text
# release plan comment
2.4.0: SSO migration (high-risk) - only. Report scheduler change deferred to 2.4.1.
2.4.1: report scheduler change (isolated) - trivial rollback path.
```

**Bad example.**

```text
2.4.0: SSO migration + new payment provider + DB migration + nginx upgrade
# four rollbacks and none of them can be attributed
```

**Edge case.** Emergency security patches may bundle with an in-flight risky change when waiting
exposes users more than bundling does; the exception is recorded with the bundle justified.

### R-SHP-09 - The pre-release security gate passes with no silent exceptions

**Statement.** The release candidate MUST pass the security gate (secret scanning, dependency audit,
and the `collestro-secure` gate when active) before go/no-go. Every exception MUST be stated in the
release record with its compensating control; an unstated exception blocks the release.

**Rationale.** Security findings have a nasty habit of surfacing publicly rather than internally.
The gate is cheap to run and brutal to skip: a leaked key in a repo outlives every deadline that
justified committing it.

**Verification.**
- Gate run attached to the release commit (CI job or report link).
- Exception list in the release record matches the gate's exception output exactly.

**Good example.**

```yaml
# security-gate summary in the release record
secret_scan: clean
dependency_audit: 1 moderate (transitive, no fix available) - accepted to 2026-01-15, owner: ravi
secure_gate: pass (2 exceptions carried, both with expiry)
```

**Bad example.**

```yaml
security_gate: "ran it last sprint"      # different code, different deps
```

**Edge case.** A blocking vulnerability found inside the release window: the release freezes, the fix
ships as the only change (see R-SHP-08 edge case), and the original feature re-enters the queue.

### R-SHP-10 - The post-release review is scheduled at release time

**Statement.** Scheduling the post-release review MUST happen before the release window opens, with
a fixed slot (typically 24-72 hours after deploy) and named attendees. The review MAY be canceled
only after it has convened and confirmed "nothing to change".

**Rationale.** A review scheduled after the fact converges on "it went fine, next". A pre-committed
slot forces the team to look at the release's actual metrics against its predictions, and it is the
natural deadline for postmortem actions from the previous cycle (R-SHP-56).

**Verification.**
- Calendar or tracker entry exists before the window opens, referencing this release version.
- Review produced at minimum: metrics-vs-expectation note and carry-forward actions.

**Good example.**

```text
# from the release record, written before the window opened
review: 2025-11-06 10:00Z, owner: ana, attendees: sam(ops), poi(support), ravi(sec)
inputs: canary dashboard export, support ticket tags, error budget burn
```

**Bad example.**

```text
# found in chat three weeks later
"should we do a retro for 2.3.1?" "eh, it shipped fine, skip it"
# the canary showed a 12% error spike nobody ever looked at
```

**Edge case.** Tiny releases may share one combined review for the week; the shared entry lists every
version covered so none escapes scrutiny silently.
## 2. CI/CD pipeline rules R-SHP-11 to R-SHP-20

### R-SHP-11 - Every change passes lint, test, and build before it can reach the main branch

**Statement.** The pipeline MUST run lint, the automated test suite, and a build on every pull
request, and the release candidate MUST be built by that same pipeline. Manual builds outside the
pipeline MUST NOT be deployable.

**Rationale.** The pipeline is the only place where "it works on my machine" can be replaced by "it
works on the recorded machine". Skipping stages for small changes re-introduces the human gate that
the pipeline exists to remove, and unrecorded builds break artifact traceability (R-SHP-03).

**Verification.**
- A PR with a deliberate lint failure, a failing test, and a broken build is blocked at each stage.
- Release record artifact digest matches a pipeline run for the release commit.

**Good example.**

```yaml
# .github/workflows/ci.yml - every PR runs all three stages
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm run lint        # style + static analysis, fails fast
      - run: npm test            # unit + integration
      - run: npm run build       # proves the artifact compiles
```

**Bad example.**

```yaml
jobs:
  verify:
    if: github.event.pull_request.labels contains 'skip-ci'   # the escape hatch everyone uses
    steps:
      - run: npm test -- --bail=false || true                  # red is now a suggestion
```

**Edge case.** Documentation-only changes may run a reduced pipeline (lint + build skip), decided by
path filters in config, not by a human pressing skip.

### R-SHP-12 - Failing checks block merge on the main branch

**Statement.** Branch protection on the main branch MUST mark the pipeline checks as required, so a
red pipeline makes merge impossible for anyone, including administrators. Bypass routes (admin
merge, direct push) MUST be disabled or alarm-gated.

**Rationale.** One merge on red teaches the team that red is negotiable, and the pipeline decays
within weeks into a decoration. Required checks are what makes "main is always releasable" a fact
instead of an aspiration, which is the foundation of every deployment strategy in section 3.

**Verification.**
- Attempt to merge a red PR as admin fails (or produces a logged, reviewed bypass event).
- Repo settings show the required checks and no direct-push allowance to main.

**Good example.**

```yaml
# branch protection (encoded as config)
required_status_checks: ["lint", "test", "build"]
enforce_admins: true
allow_force_pushes: false
allow_direct_push: false
```

**Bad example.**

```text
hotfix pushed straight to main at 22:14, CI red, "will fix tomorrow"
# tomorrow the next release inherits both the bug and the habit
```

**Edge case.** A broken main from a green-but-wrong merge (flaky test that passed) is repaired by
revert PR through the same pipeline; direct pushing "to fix CI faster" is the failure, not the fix.

### R-SHP-13 - The pipeline finishes inside a time budget that developers will not route around

**Statement.** The PR pipeline SHOULD complete within the team's stated budget (commonly 10-15
minutes) and MUST stay short enough that developers do not create skip-labels, merge-and-see, or
local-only verification habits. A pipeline routinely exceeding budget MUST be split or optimized.

**Rationale.** A 50-minute pipeline is used as an excuse for "it is probably fine". Speed is not a
luxury feature of CI; it is the mechanism that keeps verification attached to every change. The
correct response to a slow pipeline is parallelization and test selection, never fewer checks.

**Verification.**
- Pipeline duration metric tracked (p50/p95 over the last 30 runs) against the budget.
- No skip-label usage spike; merge queue shows changes waiting, not bypassing.

**Good example.**

```yaml
strategy:                     # split the slow suite across runners
  matrix:
    shard: [1, 2, 3, 4]
steps:
  - run: npm test -- --shard=${{ matrix.shard }}   # 38min suite -> ~11min wall clock
```

**Bad example.**

```yaml
# budget "solved" by deleting coverage
steps:
  - run: npm test -- --exclude=e2e --exclude=integration   # pipeline 4min, confidence 0
```

**Edge case.** Legacy monorepos with hour-long suites: mark the fast suite required and the slow
suite required on merge-queue or nightly; that is a stated exception, not silent shrinkage.

### R-SHP-14 - Staging and production run the same artifact; environments differ only in configuration

**Statement.** Promotion between environments MUST reuse the same artifact (same digest, same build)
and MUST NOT rebuild from source per environment. Environment differences MUST live in configuration
injected at runtime.

**Rationale.** "Tested in staging" is only a transferable claim if staging ran the exact bytes that
production will run. Rebuilding per environment reintroduces dependency drift, config compilation,
and the classic bug that only exists in the production build.

**Verification.**
- Deploy logs show the same digest flowing dev -> staging -> production.
- Diff of environment inputs is a config list, not a build argument list.

**Good example.**

```yaml
# deploy: promote the tested digest, do not rebuild
- name: deploy staging
  image: "registry.example.com/app@sha256:9f1c..."
- name: deploy production      # identical digest, different env config
  image: "registry.example.com/app@sha256:9f1c..."
config: from secrets+env files, never baked at build time
```

**Bad example.**

```yaml
build:
  context: .
  args:
    ENV: production      # production artifact compiled from different code paths
```

**Edge case.** Frontend bundles that legitimately bake an API endpoint per environment satisfy the
rule by baking at deploy-time wrapping (config served alongside), not by recompiling app logic.

### R-SHP-15 - Secrets enter the pipeline at runtime from a secret store, never as pipeline file content

**Statement.** CI/CD MUST inject secrets at runtime from a secret manager or platform secret store.
Secrets MUST NOT be committed to pipeline definitions, MUST NOT appear in build logs, and MUST NOT
be baked into artifacts.

**Rationale.** Pipeline files are read by every contributor and copied by every template. A secret
in YAML survives in forks, logs, and cache keys forever. Runtime injection keeps the same secret
usable while leaving nothing to leak in the repository.

**Verification.**
- Secret scanning on the repo (including history) is clean.
- A deliberate echo of a masked secret variable in CI shows redaction, not the value.

**Good example.**

```yaml
env:
  DATABASE_URL: ${{ secrets.STAGING_DB_URL }}   # resolved at runtime by the platform
steps:
  - run: ./deploy.sh         # script never prints env; logs show [secure]
```

**Bad example.**

```yaml
env:
  DATABASE_URL: postgres://deploy:hunter2@db.staging.internal/app   # committed forever
```

**Edge case.** Tools that need a secret at build time (private npm tokens) get a least-privilege,
rotation-expedient read-only token scoped to that one registry - never the production secret set.

### R-SHP-16 - Deploy credentials are least-privilege and environment-scoped

**Statement.** The pipeline's deploy credentials MUST be scoped to one environment and one action
set (for example: push images to registry X, apply manifests to namespace Y). A credential that can
touch production MUST NOT be reachable from PR pipelines of untrusted forks.

**Rationale.** CI is the highest-value target in the repo: a compromised PR pipeline that holds prod
keys is a breach. Environment-scoped credentials make a stolen staging token worthless against
production and make audit logs name exactly what each run could do.

**Verification.**
- Credentials used by the PR pipeline cannot perform any action on production resources (tested).
- Production deploy job lists its credential source, and that source requires approval context.

**Good example.**

```yaml
# production deploy runs from main only, with a protected environment
environment: production        # requires reviewer approval, secrets scoped to this env
if: github.ref == 'refs/heads/main'
```

**Bad example.**

```yaml
jobs:
  deploy:
    if: github.event_name == 'pull_request'   # fork PRs can reach prod secrets
    steps:
      - run: kubectl --context prod apply -f manifests/
```

**Edge case.** Single-environment products collapse scoping to "one key, one purpose", but the PR
pipeline still must not hold the deploy key; only the post-merge pipeline does.

### R-SHP-17 - Builds are deterministic: lockfiles pinned, dependencies cached, stages parallel where independent

**Statement.** Dependency versions MUST be locked (lockfile committed and enforced), dependency
caches SHOULD be used with correct keys, and independent pipeline stages SHOULD run in parallel.
Cache keys MUST be scoped so stale or poisoned caches cannot change build output.

**Rationale.** Determinism is what makes artifact identity (R-SHP-03) meaningful and rebuilds safe.
Caching and parallelism are how the pipeline meets its budget (R-SHP-13) without dropping stages.
Unscoped caches quietly corrupt builds and produce "works in CI, fails in prod" mysteries.

**Verification.**
- CI runs with `--frozen-lockfile` (or equivalent) and fails on lockfile drift.
- Cache keys include the lockfile hash; a forced cache miss still produces a green pipeline.

**Good example.**

```yaml
- uses: actions/setup-node@v4
  with:
    node-version-file: .nvmrc
    cache: npm                      # key derived from package-lock.json hash
- run: npm ci --frozen-lockfile     # drift = red, not "npm updated things for you"
```

**Bad example.**

```yaml
- run: npm install                  # floats versions; every build is a small gamble
- run: rm -rf node_modules && npm install   # cache key: "latest" - poison with a bad publish
```

**Edge case.** Plugin ecosystems with floating peer dependencies pin the resolved set with a
checked-in lockfile per supported major, regenerated deliberately, never in the release window.

### R-SHP-18 - A post-deploy smoke test gates the "healthy" verdict

**Statement.** Every deployment pipeline MUST run a smoke test after deploy and before the release
is marked healthy. The smoke test exercises at least one real user journey (login, search, checkout,
or the product's equivalent) against the deployed environment.

**Rationale.** "Deploy finished" means pods started, not that users are served. The smoke test is
the cheapest signal that catches the silent failures: bad config, wrong secret, broken route,
incompatible cache - and it is what turns the deploy event into a verified fact in the release record.

**Verification.**
- Pipeline shows smoke step after deploy; a forced smoke failure flips the pipeline red and
  triggers the abort path, not a green "deployed" badge.

**Good example.**

```yaml
- name: smoke test
  run: |
    curl -fsS "$URL/healthz" | grep -q '"status":"ok"'
    ./scripts/smoke-login.sh "$URL"        # real journey, throwaway account
    ./scripts/smoke-checkout.sh "$URL"     # dry-run cart to the tax step
```

**Bad example.**

```yaml
- name: smoke test
  run: curl -fsS "$URL/"          # a 200 from a static welcome page proves almost nothing
```

**Edge case.** In canary and blue-green flows the smoke test runs against the isolated candidate
BEFORE traffic moves (pre-switch gate), not only after, so the switch itself can be aborted.

### R-SHP-19 - A red pipeline on main is a work-stopping event, not a queue item

**Statement.** When the pipeline fails on main, the team MUST treat restoring green as the current
task (revert or fix within the working day). Ignoring red main MUST NOT become normal; a red main
MUST NOT be used as a merge base for new work.

**Rationale.** The pipeline's value is the invariant "main is releasable". Every hour main stays red,
that invariant is unverified for everyone landing on it, and the eventual emergency release starts
from an unknown state. Reverting is not failure; it is maintenance of the invariant.

**Verification.**
- Time-to-green metric tracked; incidents of red main exceed the SLA (hours, not days) rarely.
- Postmortem or review notes exist for any red main longer than one working day.

**Good example.**

```text
10:02 main went red (flaky payment sandbox)
10:06 owner assigned in channel, revert PR opened (not "debug locally")
10:21 revert merged, main green, sandbox issue tracked with the vendor
```

**Bad example.**

```text
main red since Tuesday; team merged 14 PRs onto it
Friday release built from a commit nobody can vouch for
```

**Edge case.** Multiple simultaneous failures: revert to the last green commit wholesale, then
re-land changes one by one; rebase-by-commit archaeology on a red main wastes the outage window.

### R-SHP-20 - Every deploy event is recorded with version, environment, trigger, and outcome

**Statement.** Each deployment SHOULD produce an audit record containing artifact version (digest),
target environment, triggering change (commit, PR, person or automation), timestamp, and outcome
(success, smoke-failed, rolled back). Production deploy records MUST be retained and queryable.

**Rationale.** The first question in every incident is "what changed at 14:40?" The deploy audit is
the cheapest possible answer, and it feeds change-correlation, rollback targeting, and compliance
reviews without adding ceremony to the deploy itself.

**Verification.**
- Pick a random production deploy from last month: reconstruct version, trigger, and outcome from
  records alone, without asking anyone.

**Good example.**

```text
# deploy-log entry (append-only)
2025-11-04T17:03Z  prod  app@sha256:9f1c...  trigger: merge PR#881 (git-a1b2c3d, ana)
outcome: success (smoke 3/3)  strategy: canary 1->5->100, auto-promoted at 17:31Z
```

**Bad example.**

```text
# reconstructing last Tuesday's deploy
"i think dana ran the script from her laptop, or was it the runner?"
```

**Edge case.** Manual emergency deploys are exactly when logging is skipped - so the manual deploy
script writes the same audit record before executing, or refuses to run.

## 3. Deployment strategy rules R-SHP-21 to R-SHP-28

### R-SHP-21 - The deployment strategy is chosen by blast radius and rollback speed, and the choice is recorded

**Statement.** Each release MUST record which deployment strategy it uses and why, chosen by
answering two questions: how big is the blast radius if this change is wrong, and how fast is each
strategy's abort path. Higher blast radius MUST map to a more gradual strategy.

**Rationale.** "We always do rolling deploys" is a habit, not a decision. A config typo and a
payments refactor do not deserve the same exposure. Making the choice explicit once per release
takes two minutes and routinely reveals that the default strategy is wrong for this change.

**Verification.**
- Release record names the strategy and the blast-radius rationale.
- Mapping table (change class -> strategy) exists and was applied, with exceptions stated.

**Good example.**

```text
# strategy choice in the release record
change class: pricing logic (billing-adjacent, blast radius: revenue)
strategy: canary 1->5->25->100 with auto-abort on error-rate delta (R-SHP-23)
rejected: rolling (abort = another full rollout); blue-green (DB shared, no isolation gain)
```

**Bad example.**

```text
strategy: whatever kubectl apply does by default
```

**Edge case.** Stateless tiny services with sub-minute rollbacks may treat all strategies as equal;
the record then just says "blast radius negligible, any strategy, abort < 1 min".

### R-SHP-22 - Blue-green requires a single shared state plan and a reversible traffic switch

**Statement.** A blue-green deployment MUST NOT switch traffic until both stacks have passed smoke
against the SAME data layer, and the switch MUST be reversible to blue in under one minute without
redeployment. Both stacks MUST be compatible with the current schema (R-SHP-30).

**Rationale.** Blue-green's promise is instant reversal. That promise dies when green ran a forward
migration blue cannot serve, or when switching back requires a rebuild. The switch must be a gate
flip, not a rebuild, or it is a re-deployment with extra hardware.

**Verification.**
- Rehearsal (R-SHP-04) includes flipping green->blue->green with the measured reversal time.
- Green's smoke suite ran against production-state (or an exact mirror) before the gate moved.

**Good example.**

```text
switch: LB weight 0->100 in one call        reversal: weight back to blue, < 30s
precondition: green smoke 5/5 against prod-shaped data, schema v41 (blue also serves v41)
blue kept warm for 24h, then retired
```

**Bad example.**

```text
green deployed with migrations included (now irreversibly at v42)
traffic switched; rollback plan: "redeploy blue" = another deploy, not a switch
```

**Edge case.** Session-affinity or websocket connections: drain plans (connection TTL, client retry)
are part of the switch design, or a minority of users stays pinned to the dead stack.

### R-SHP-23 - Canary rollouts start small, bucket deterministically, and halt on pre-committed criteria

**Statement.** A canary rollout MUST start at a small fixed traffic share (typically 1-5%), MUST
bucket users deterministically on a stable identifier, and MUST have automated halt criteria (error
rate, latency, saturation deltas against the control group) committed before the first canary step.
Meeting halt criteria MUST trigger automatic rollback or an immediate human decision, not silence.

**Rationale.** The canary's entire value is that the blast radius is one bucket and the abort is a
machine, not a meeting. Non-deterministic bucketing shows users both versions (support chaos, corrupt
comparisons), and uncommitted thresholds let a slow degradation become the new normal.

**Verification.**
- Halt criteria and thresholds exist in config/code before rollout, with the metric queries attached.
- A fault-injection drill (or rehearsal) shows the halt path actually rolling back.

**Good example.**

```yaml
# canary policy committed with the release
steps: [1, 5, 25, 100]
window_per_step: 10m
abort_if:                                  # vs. control group, same window
  error_rate_delta_pp: 2.0                 # +2 percentage points
  p95_latency_delta_pct: 25                # +25% vs control
  saturation_gt_pct: 85
on_abort: auto_rollback_to_baseline        # machine acts, human is notified
```

**Bad example.**

```yaml
steps: [50]                # "canary" at half the fleet
abort_if: when_it_looks_bad
```

**Edge case.** Very low traffic products (a canary bucket = 3 users/day) cannot reach statistical
signal; use time-based canary (candidate stack serves synthetic traffic) or extend to blue-green.

### R-SHP-24 - Rolling updates respect readiness gates and capacity budgets

**Statement.** A rolling deployment MUST gate each replacement on a meaningful readiness check,
MUST keep at most a bounded fraction of instances unavailable (maxUnavailable), and MUST NOT exceed
capacity budgets (maxSurge). Readiness MUST reflect ability to serve, not merely process liveness.

**Rationale.** Rolling updates fail in two boring ways: new pods report ready before they can serve
(their dependencies are cold), or too many old pods die at once and the surviving fleet saturates.
Budgets and honest readiness checks are what make "rolling" smooth instead of a rolling outage.

**Verification.**
- Manifest shows maxUnavailable/maxSurge (or equivalents) set to reviewed values.
- Readiness endpoint exercises the dependency path (DB/query) without being flaky itself;
  observed rollout shows pod transitions gated by it.

**Good example.**

```yaml
strategy:
  rollingUpdate:
    maxUnavailable: 0        # capacity never dips: surge first, then retire
    maxSurge: 25%
readinessProbe:
  httpGet: { path: /ready, port: 8080 }   # /ready checks DB ping + warm caches
  periodSeconds: 5
```

**Bad example.**

```yaml
readinessProbe:
  tcpSocket: { port: 8080 }    # socket open != able to serve; users get 502 via "healthy" pods
```

**Edge case.** Singleton services (single instance, no surge room) cannot do maxUnavailable: 0;
accept a brief blip explicitly (maintenance note) or run a temporary second instance.

### R-SHP-25 - Production deploys avoid unattended windows unless on-call coverage is confirmed

**Statement.** Deploys to production SHOULD be scheduled so that at least the first observation
window overlaps with staffed on-call hours. A deploy into a weekend night or pre-holiday quiet
period MUST either have confirmed on-call awareness and rollback rehearsal or wait.

**Rationale.** Most bad releases show their first symptoms in the first hour. Deploying into a
window with nobody watching converts a routine rollback into a page, a scramble, and a support
flood - all at the exact moment the fewest responders exist.

**Verification.**
- Deploy log timestamps show releases in staffed windows, or carry an explicit on-call ack.
- The on-call calendar shows coverage for every unattended-window release in the audit log.

**Good example.**

```text
# in the deploy record for an off-hours release
window: Sat 09:00-10:30 local (staffed: weekend on-call confirmed, ack by sam)
rollback: rehearsed this cycle; abort owner: sam
```

**Bad example.**

```text
deploy 21:58 Friday, right before the long weekend
Monday: 41 tickets, nobody remembers who "finished the deploy"
```

**Edge case.** Follow-the-sun teams satisfy this by scheduling deploys into ANY staffed region's
hours and recording which region owns the first observation window.

### R-SHP-26 - The deployment calendar, freeze windows, and deploy slots are published

**Statement.** The team SHOULD maintain a published calendar of regular deploy slots and freeze
windows (peak season, major events, org-wide code freeze). A release inside a freeze window MUST
be security or severity driven, with the exception recorded.

**Rationale.** Freezes fail silently when they are tribal knowledge: someone ships on Wednesday of
checkout week because the freeze "wasn't announced anywhere". A visible calendar converts freeze
from an opinion into a fact that releases schedule around.

**Verification.**
- Calendar exists with slots and freezes for at least the current quarter.
- Every freeze-window deploy in the audit log (R-SHP-20) references its exception.

**Good example.**

```text
# team calendar (published)
Slots:   Tue/Thu 14:00Z, Wed 14:00Z (hotfix slot)
Freeze:  Nov 24 - Dec 02 (peak sales) - sev1 security fixes only, owner: ana
```

**Bad example.**

```text
"we don't ship during the sale" (stated in a meeting 6 weeks ago, written nowhere)
```

**Edge case.** Continuous-deployment teams with no slots still need freeze windows; the freeze is
encoded in the pipeline (deploy env gate disabled) rather than in anyone's memory.

### R-SHP-27 - Health gates judge user journeys, not just process liveness

**Statement.** Post-deploy health evaluation MUST include at least one user-journey signal (real or
synthetic: login, search, checkout, core read path) and SHOULD include golden-signal metrics.
"Pods Running" or "process up" MUST NOT by itself satisfy a health gate.

**Rationale.** Process liveness is compatible with total user-facing failure: the app that returns
500 for every request is perfectly alive. Journey checks are the bridge between "deployed" and
"working", which is the only distinction users care about.

**Verification.**
- The health gate definition (pipeline or runbook) lists its journey checks by name.
- History shows at least one event where liveness was green and the journey check caught reality.

**Good example.**

```text
health gate (post-deploy):
  1. synthetic login + core read   -> pass required
  2. error rate < 1% for 10m       -> pass required
  3. p95 < budget                  -> pass required
  4. pods ready 100%               -> informational only
```

**Bad example.**

```text
health gate: kubectl get pods | grep Running
```

**Edge case.** Synthetic accounts MUST be flagged and rate-limited so they do not pollute analytics
(R-SHP-37) or trip fraud systems - a synthetic login that locks the account is its own outage.

### R-SHP-28 - Deployments are idempotent and safe to re-run

**Statement.** The deployment path MUST be safe to re-run against an already-deployed environment
with the same artifact: re-running converges to the same state without data damage, duplicate
resources, or side effects. Deploy logic SHOULD live in idempotent operations (declarative apply,
versioned migration checks), not one-shot imperative scripts.

**Rationale.** Retries, partial failures, and manual re-runs are normal deployment weather. An
idempotent path makes those events boring; a non-idempotent script makes the third attempt the
incident (duplicate queues, re-executed seed data, doubled cron registrations).

**Verification.**
- A rehearsal re-runs the full deploy for an already-deployed version and diffs state (no drift).
- Deploy code review checklist includes "what happens if this step runs twice?"

**Good example.**

```yaml
# declarative apply: re-running converges, no duplicates
- run: kubectl apply -f manifests/ --server-side
- run: ./migrate.sh up   # no-op when schema is already at target version
```

**Bad example.**

```sh
# deploy.sh (excerpt) - second run = second queue, doubled consumers
aws sqs create-queue --queue-name orders-v2
crontab -l | echo "*/5 * * * * sync-orders" >> -   # appended again on re-run
```

**Edge case.** Non-idempotent external calls (provisioning paid resources) get a guard: check-then-
create with a stable identifier, recorded in state, so re-runs detect existence instead of billing twice.
## 4. Rollback and recovery rules R-SHP-29 to R-SHP-36

### R-SHP-29 - Abort criteria are pre-agreed and rollback is the default first response

**Statement.** Every release MUST define abort criteria (which observed conditions trigger rollback)
before deploy, and when criteria are met, rollback MUST be the default action. Continuing on a red
criterion requires the decision owner (R-SHP-01) to explicitly accept, with the reason recorded.

**Rationale.** During degradation, groups drift toward "let's watch it a bit more" because rollback
feels like admitting failure. Criteria decided calmly before the window remove the debate exactly
when the team is least qualified to have it: mid-incident, under pressure, watching charts.

**Verification.**
- Release record lists concrete abort criteria with thresholds, not vibes.
- Incident history shows rollbacks happening at criteria; accepted-risk continuations are recorded.

**Good example.**

```text
# pre-committed abort criteria
abort if ANY: error_rate > 3% for 5m | p95 > 2x budget | checkout journey fails
default action: rollback to 2.3.0, owner notified, incident opened
override: owner + written reason only
```

**Bad example.**

```text
"we'll keep an eye on it"
(error rate 6% for 40 minutes while everyone watched it)
```

**Edge case.** Partial degradation (one non-critical endpoint): a pre-committed degrade response
(feature flag off for that path) may substitute for full rollback; the substitute is named in
advance, not invented during the event.

### R-SHP-30 - Schema migrations stay backward-compatible for at least one release

**Statement.** A production release MUST NOT ship a schema change that breaks the previous
application version. Migrations follow expand (add), then backfill, then contract (remove) across
at least two releases, so rollback of the application never requires reversing the schema.

**Rationale.** Rollback of code is fast; rollback of data is not. If version N+1's app requires
N+1's schema, rollback of the app strands users on a broken old version. Backward compatibility
separates the two clocks so each can move independently - this is what makes R-SHP-29 executable.

**Verification.**
- Migration review shows old-code compatibility proven: previous version ran against the new
  schema in staging during the rehearsal.
- Contract (drop) steps appear only in releases AFTER the new code has been stable in production.

**Good example.**

```sql
-- release N (expand): old code ignores it, new code writes it
ALTER TABLE orders ADD COLUMN room_allowance NUMERIC NULL;
-- rollback story: none needed - old app runs fine on this schema
```

**Bad example.**

```sql
-- release N: rename + NOT NULL + drop old column in one migration
ALTER TABLE orders RENAME COLUMN tax TO tax_amount;
ALTER TABLE orders ALTER COLUMN tax_amount SET NOT NULL;
-- app 2.3.0 now crashes on every orders query; rollback impossible
```

**Edge case.** Fixes that require an incompatible change (data corruption corrections) get an
explicit maintenance window and a forward-fix plan, and they are excluded from normal rollback
paths by design, documented in the release record.

### R-SHP-31 - Blind rollback is not applied to destructive schema changes or data writes

**Statement.** When a release wrote data under a changed schema or executed a destructive migration,
a code rollback MUST NOT be applied until a data-compatibility check passes. When user data may be
corrupted or wrongly written, writes MUST be stopped before any rollback or fix is attempted.

**Rationale.** Rolling back code over a schema the data has already outgrown does not undo damage -
it adds a broken application to a damaged dataset. Stopping writes first preserves the boundary of
the damage; data repair is harder than downtime, and much harder after more writes.

**Verification.**
- Rollback runbook branches on a checklist question: "did this release change data shape or run
  destructive DDL?" with different paths for yes and no.
- A drill demonstrates the stop-writes action (flag, maintenance mode, queue pause) works.

**Good example.**

```text
# runbook branch, executed in order
1. stop writes (kill switch checkout-write, queue pause)     <- always first
2. snapshot affected tables (preserve evidence, R-SHP-34)
3. compatibility check: does previous version serve this data?
   yes -> roll back code    no  -> forward-fix against expanded schema
```

**Bad example.**

```text
"just redeploy 2.3.0"
(code now writes NULLs into the column 2.4.0 assumed NOT NULL; damage doubles hourly)
```

**Edge case.** Append-only or event-sourced systems: replay makes "stop writes" mean "stop
projection updates"; the runbook names the specific consumer groups to pause.

### R-SHP-32 - Backups are proven by restore drills, not by backup success alerts

**Statement.** Backup jobs MUST run on schedule, but that alone never satisfies readiness: a restore
drill MUST be executed at a stated cadence (at minimum quarterly for each data tier), producing a
verified, queryable restored dataset and a measured restore time. Untested backups are recorded as
"no backups" in risk terms.

**Rationale.** Backup success means "bytes were copied". Restore success means "the business can run
again". They differ by schema drift, credential rot, dependency ordering, and volume - the exact
things a drill finds while they are a finding rather than a catastrophe.

**Verification.**
- Restore drill log: date, tier, dataset restored, verification queries, measured duration.
- Drill restores into an isolated target (never over production).

**Good example.**

```text
# restore drill 2025-11-02, tier: orders DB
restored_to: isolated instance, point-in-time 2025-10-31T20:00Z
verify: row counts vs source +/- 0, checksum on 3 hot tables, app smoke against restore: pass
duration: 47m (objective 2h)  gaps: none this quarter
```

**Bad example.**

```text
backups: green checkmark daily for 2 years
first real restore attempt (during an incident): dump was truncated; nobody noticed
```

**Edge case.** Huge datasets that cannot fully restore in drills use sampled restores (critical
tables + referential spot checks) with the sampling plan documented; full restore rehearsal happens
on infrastructure change or at least annually.

### R-SHP-33 - Risky paths are flag-gated with the old path as default

**Statement.** Any release change to a critical path SHOULD ship behind a feature flag whose default
is the previous behavior. The flag MUST have a named owner, a removal ticket created at flag creation,
and a verified kill-switch action (flip time measured, not guessed).

**Rationale.** Flags convert rollback from an infrastructure operation into a config flip that takes
seconds and requires no redeploy - the only abort mechanism fast enough for data-adjacent risk.
The removal ticket is what stops the flag inventory from becoming archaeology.

**Verification.**
- Flag registry entry shows owner, default (old path), creation ticket, and removal ticket link.
- A drill flips the flag in production-like conditions and measures time-to-effective.

**Good example.**

```text
# flag registry entry
flag: checkout.tax_v2       owner: ana
default: OFF (v1 logic)     created: 2025-10-20
removal_ticket: SHP-2231 (due 2025-12-01)
kill_switch_drill: 2025-10-28, effective in 8s, no restart needed
```

**Bad example.**

```text
if (config.useNewCheckout) { new() }   // default ON, owner unknown, created last spring
// ...and nobody remembers which release can remove it
```

**Edge case.** Flags on schema-coupled code: flipping OFF must return to the old code path that
still works against the current (expanded) schema - verified during rehearsal, not assumed.

### R-SHP-34 - Evidence is preserved before recovery actions change system state

**Statement.** Before executing rollback, failover, or cleanup during an incident, the responder
MUST preserve evidence: relevant logs, the artifact identity, config and flag states, and (for data
issues) snapshots of affected data. Preservation MUST NOT depend on doing it later.

**Rationale.** Recovery overwrites exactly the state the postmortem needs: the rollback replaces the
failing artifact, scaling destroys the saturated instance, cache flush erases the poisoned entry.
Five minutes of preservation buys the postmortem its facts; skipping it buys a root cause of
"unknown, probably transient".

**Verification.**
- Incident runbook lists the preservation step before each destructive recovery action.
- Postmortems reference preserved artifacts (log exports, snapshot IDs), demonstrating the loop.

**Good example.**

```text
# mitigation runbook step 0 (before any recovery action)
export logs: last 3h app+lb+db -> incident bucket (auto, keyed by incident id)
snapshot: orders, payments tables (point-in-time)
record: deployed digest, flag states, recent config diffs
THEN: proceed to rollback/fix
```

**Bad example.**

```text
kubectl rollout undo && kubectl scale up && redis-cli FLUSHALL
# postmortem: "we don't know what version misbehaved or why"
```

**Edge case.** Severity-0 active harm (credential leak, active data destruction): preservation
happens in parallel or immediately after containment; containment always outranks evidence.

### R-SHP-35 - Each service tier states its recovery objectives and keeps a matching runbook

**Statement.** Every production service MUST have a stated tier with recovery objectives (RTO: time
to restore; RPO: acceptable data loss window), and each tier MUST have a recovery runbook whose
steps demonstrably meet those objectives in drills. Objectives without runbooks and drills are
recorded as untested claims.

**Rationale.** During an outage, "how long until this is back" is the question management, support,
and users all ask. The RTO/RPO statement converts the answer from hope to commitment, and the drill
(R-SHP-32, R-SHP-04) is what keeps the commitment honest.

**Verification.**
- Service catalog lists tier, RTO, RPO per service.
- The latest drill's measured times are within objectives, or an improvement action exists.

**Good example.**

```text
# service catalog excerpt
orders-api     tier 1   RTO 30m   RPO 5m    runbook: rb/orders-api-recovery (drilled 10-12)
static-site    tier 3   RTO 4h    RPO 24h   runbook: rb/static-redeploy (drilled 09-03)
```

**Bad example.**

```text
RTO/RPO: "as fast as possible" (unmeasurable, unmet, unowned)
```

**Edge case.** Multi-region systems state objectives per failure mode (region loss vs instance
loss); a region-loss drill meets different objectives than a pod-level rollback and both are drilled.

### R-SHP-36 - Rollback rehearsals include dependent systems, not only the application

**Statement.** Rollback rehearsal SHOULD cover the system's dependencies that share the release's
blast radius: caches that may hold shape-specific data, queues with incompatible message versions,
scheduled jobs whose logic changed, and clients holding old payloads. The rehearsal ends with those
dependents verified working against the rolled-back version.

**Rationale.** The application rollback succeeds, the smoke test passes - and the queue is still
rejecting old-format messages, the cache is serving the new shape, and the cron is writing rows the
old code cannot read. Dependencies turn a clean rollback into a slow-motion second incident.

**Verification.**
- Rehearsal log lists each dependent system and its post-rollback check result.
- Message-version compatibility for queues is documented (or made version-agnostic).

**Good example.**

```text
# rehearsal scope (cycle 2025-11)
app rolled back to 2.3.0          -> smoke pass
cache flushed + warmed            -> old-shape responses correct
queue: consumer accepted v1 AND v2 payloads (dual-format since 2.4.0)  -> pass
cron job pinned to 2.3.0 logic    -> dry run pass
```

**Bad example.**

```text
rehearsal: app rolled back, /healthz green. done.
(production rollback leaves the queue rejecting v1 messages for 3 hours)
```

**Edge case.** External clients the team does not control (mobile apps in the wild): rollback plans
must assume old clients keep calling; API compatibility windows are the mechanism, stated per endpoint.

## 5. Monitoring and alerting rules R-SHP-37 to R-SHP-44

### R-SHP-37 - User journeys are instrumented, not only infrastructure

**Statement.** Every product-critical journey (signup, login, core read, checkout, or the product's
equivalents) MUST be instrumented end to end - with metrics, structured logs, and at least one
synthetic or real-user check per journey. Infrastructure metrics alone MUST NOT be the production
monitoring story.

**Rationale.** Users experience journeys, not CPU. A system can be 100% "healthy" on infra metrics
while the checkout is broken for everyone (bad config, broken third-party script, wrong price).
Journey instrumentation is what lets the health gate (R-SHP-27) and the canary (R-SHP-23) see the
truth that matters.

**Verification.**
- Journey list exists and each journey has: a metric (success rate, latency), a log line format,
  and a dashboard panel.
- Killing a journey in staging (fault drill) produces a visible journey-level signal.

**Good example.**

```text
# journey instrumentation spec (checkout)
metric: checkout_success_rate{step}          # server-side, by step
logs:   log.info("checkout.step", {order_id, step, flag_state, latency_ms})
synthetic: smoke-checkout every 5m from 2 regions
dashboard: checkout by step, conversion funnel, p95 per step
```

**Bad example.**

```text
monitoring: CPU, memory, pod count
(the checkout broke at 14:10; first ticket at 15:40; infra dashboards stayed green)
```

**Edge case.** Native/mobile clients: instrument client-side with release version attached, since
server-side success says nothing about client render or crash failures.

### R-SHP-38 - Alerts page on symptoms users feel; causes stay non-paging

**Statement.** Paging alerts MUST be tied to user-impact symptoms (journey failure rate, error-budget
burn, SLO violations). Cause-level signals (disk filling, queue depth, replica lag) SHOULD alert as
tickets or low-urgency channels, and MUST NOT page unless they reliably predict the symptom.

**Rationale.** Paging on causes trains responders to ignore pages ("disk always fills on Sundays")
while users are the ones noticing the real failure. Symptom paging keeps every page plausibly
actionable, which keeps on-call responsive - the loop that makes alerting worth its cost.

**Verification.**
- Every paging alert's description names the user-facing symptom it protects.
- Alert review shows paging volume and acknowledged-action rate; cause-only pagers are demoted.

**Good example.**

```yaml
# paging alert - symptom: users cannot complete checkout
alert: CheckoutJourneyFailure
expr: journey_success_rate{journey="checkout"} < 0.97 for 5m
severity: page
runbook: rb/checkout-failure            # first 3 actions inside
```

**Bad example.**

```yaml
alert: DiskFillingOnNode17
expr: node_filesystem_avail < 20%
severity: page          # nobody has ever acted on this at 3am
```

**Edge case.** Data-loss-predicting causes (backup job failure, replication break) legitimately page:
they are symptoms of a future user impact. The description must say exactly that.

### R-SHP-39 - Every alert links a runbook whose first three actions are executable

**Statement.** Every alert MUST link a runbook, and the runbook MUST start with the first three
concrete actions a responder takes (with commands or links), written so a responder unfamiliar with
the service can execute them. Alerts without runbooks MUST NOT page.

**Rationale.** At 03:00, an unexplained page costs a person twenty minutes of exploration and the
team the MTTR difference between 15 and 90 minutes. The runbook is where the alert author's context
gets donated to the responder - one write, many reads.

**Verification.**
- Alert audit: every paging alert resolves to a runbook URL that exists.
- A new-hire drill executes one runbook's first three actions without asking questions.

**Good example.**

```text
# rb/checkout-failure (linked from the alert)
1. Check journey dashboard: which step fails? (link)
2. Last deploy? (deploy log link) - if <2h and step matches, ROLLBACK first (R-SHP-29)
3. Check tax provider status page + circuit state (links)
...escalation, evidence capture, comms template
```

**Bad example.**

```text
runbook: "Check what's wrong with checkout and fix it."
```

**Edge case.** Novel failure modes with no runbook yet: the responder writes the three actions they
took as the new runbook during the incident; the gap is an immediate postmortem action item.

### R-SHP-40 - Logs, metrics, and traces share a request identifier

**Statement.** Every request entering the system MUST carry (or be assigned) a unique request
identifier that propagates to downstream services and appears in structured logs, metric exemplars
where supported, and trace context. Log entries MUST be structured (parseable), not free text.

**Rationale.** The difference between 10 minutes and 2 hours of diagnosis is usually whether the
responder can follow one request across services. The shared ID turns three disconnected error
lines into a single story, and structure turns logs from prose into queryable data.

**Verification.**
- A trace of one synthetic request shows the same ID in each service's logs.
- A log query by request ID returns correlated entries across services in one query.

**Good example.**

```text
// one line of structured log (parseable, correlated)
{"ts":"2025-11-04T17:04:11Z","req_id":"r-8f31","svc":"checkout",
 "journey":"checkout","step":"tax","flag_state":"tax_v2=off","err":"upstream_timeout"}
```

**Bad example.**

```text
[2025-11-04 17:04:11] ERROR something went wrong (see attached screenshot)
```

**Edge case.** Batch and queue processing: the request ID travels inside the message payload or
header; a job processing 10k items logs its batch ID so one failure is queryable, not 10k lines.

### R-SHP-41 - Alert quality is reviewed and noise is removed, not endured

**Statement.** The team SHOULD review alerting monthly (or per iteration for small teams): paging
volume, false-positive rate, alerts never acted on, and alerts that fired without user impact.
Alerts that produced no action in the review window MUST be tuned, demoted, or deleted.

**Rationale.** Alerting decays like a garden: thresholds drift, services change, alerts multiply.
Each noisy alert taxes on-call attention, and the tax compounds until real pages get buried. The
review is the only mechanism that keeps paging credible (R-SHP-38's premise).

**Verification.**
- Review notes exist for the period with per-alert dispositions (kept / tuned / demoted / deleted).
- The alert count did not only grow; deletions happen and are recorded.

**Good example.**

```text
# alert review 2025-11 (30m, whole team)
kept:    CheckoutJourney, AuthFailureSpike, BackupFailed
tuned:   API5xx (0.5% -> 1% threshold; 6 false pages last month)
deleted: ReplicationLagInfo (never acted on), OldCronWarnings (fixed long ago)
net paging volume: 14 -> 6/month
```

**Bad example.**

```text
# alert review: never held; pager duty silence treated as success
# meanwhile the team routes 3 real pages per month past 40 noise pages
```

**Edge case.** Regulatory or vendor-mandated alerts that cannot page and cannot die: route them to a
durable ticket queue with a sweep, out of the paging path entirely.

### R-SHP-42 - Each service has a dashboard with golden signals and deploy markers

**Statement.** Each production service MUST have a dashboard showing its golden signals (traffic,
errors, latency, saturation) with deploy events marked on the timeline. The dashboard SHOULD be the
first screen a responder opens, reachable from the alert and the runbook.

**Rationale.** Deploy markers are the cheapest incident tool ever invented: half of all "something
is wrong" investigations end at the marker ("we deployed 20 minutes ago") without any query. Golden
signals give responders the shape of the failure before they form a hypothesis.

**Verification.**
- Dashboard URL resolves from the alert message and runbook.
- The last 10 deploys are visible as markers on the latency/error charts.

**Good example.**

```text
# dashboard layout per service
row 1: traffic (rps)   errors (%)   latency (p50/p95/p99)   saturation (pods/queues)
row 2: per-journey success rates (R-SHP-37)
row 3: deploy markers + flag-change markers + config-change markers
```

**Bad example.**

```text
dashboard: 47 panels in no order, no deploy markers
# responders build their own queries under pressure; every incident starts from zero
```

**Edge case.** Shared multi-tenant platforms: per-service dashboards still exist; the platform
dashboard aggregates, it does not replace.

### R-SHP-43 - Monitoring for a new release ships in the same change as the release

**Statement.** A release that adds or changes behavior MUST ship its monitoring updates (metrics,
journey checks, dashboard panels, alert thresholds) in the same release train, reviewed together.
Monitoring added "later" MUST be tracked as an explicit debt item with a due date.

**Rationale.** "We'll add alerts once it settles" is how new code spends its highest-risk weeks
unobserved. Bundling monitoring with the release forces the author - who knows the new failure
modes - to express them as signals while the knowledge is fresh.

**Verification.**
- The release diff includes the monitoring definition changes (or the debt item is in the record).
- Post-release review confirms new signals appear on the dashboard (R-SHP-42) on day one.

**Good example.**

```text
# release PR contents
+ src/tax/v2/...            (the feature)
+ monitoring/journeys.yml   (checkout step "tax" instrumented, synthetic added)
+ dashboards/checkout.json  (tax_v2 panel, canary comparison)
+ alerts/tax_v2.yml         (abort criteria encoded, runbook linked)
```

**Bad example.**

```text
PR: + 900 lines of new billing logic
monitoring: "ticket to follow"
```

**Edge case.** Exploratory spikes behind flags may start with log-only instrumentation, but the flag
removal ticket (R-SHP-33) then also carries the full monitoring obligation before general rollout.

### R-SHP-44 - Alert thresholds come from measured baselines and error budgets

**Statement.** Alert thresholds SHOULD be derived from measured baseline data (normal p95, normal
error rate by hour and day) and SLO error budgets, not from round numbers or intuition. Threshold
changes SHOULD reference the data that justified them.

**Rationale.** Guessy thresholds produce both false pages (too tight) and missed incidents (too
loose). Baselines anchor the threshold to reality; error budgets connect paging to the actual
promise made to users, so a page means "budget is burning faster than we can afford".

**Verification.**
- Threshold config comments or commit messages cite the baseline window used.
- After tuning, false-page rate and time-to-detect are both reviewed (both should improve or the
  threshold is wrong in the other direction).

**Good example.**

```yaml
# baseline: 30d measured - checkout success 99.4-99.8% all hours
# SLO: 99.5% monthly; burn 14x hourly budget pages
alert: CheckoutBurn
expr: (1 - journey_success_rate) > (14 * 0.005) for 10m
```

**Bad example.**

```yaml
alert: Errors
expr: rate(errors[5m]) > 0     # pages on the first error of the month, every time
```

**Edge case.** New services without baselines: start with generous journey-level thresholds, mark
them provisional with a 30-day tuning date, and let the first month's data set the real numbers.
## 6. Incident response rules R-SHP-45 to R-SHP-52

### R-SHP-45 - Incidents get named roles at declaration, not during chaos

**Statement.** When an incident is declared, three roles MUST be assigned immediately: incident
commander (coordinates, owns decisions, does not hands-on-keyboard), operations lead (mitigates),
and communications lead (updates stakeholders). One person MAY hold two roles only for small
incidents, and the commander role MUST NOT be the person actively mitigating.

**Rationale.** Ungrouped responders duplicate work, miss communication, and escalate nowhere. The
commander's separation from hands-on mitigation is the load-bearing wall: the person typing the
rollback command cannot also track impact, call the vendor, and update the status page.

**Verification.**
- Incident doc template has role fields filled within the first five minutes (checked in drills).
- Role history in past incidents shows assignment timestamps, not "we all pitched in".

**Good example.**

```text
# incident doc, 3 minutes after declare
SEV2 checkout failing          declared 17:41Z
commander:  ana (coordination only, no hands-on)
ops:        sam (mitigation, evidence)
comms:      poi (status page at 17:50Z, support brief at 17:55Z)
```

**Bad example.**

```text
# channel at 18:20, forty minutes in
"who is talking to the vendor?"  "i thought you were"  "i'm looking at pods"
```

**Edge case.** Solo on-call at 03:00 with no second responder: the single person explicitly assumes
commander first (open the doc, set a 30-minute escalation timer), then mitigates - the timer
replaces the missing second human.

### R-SHP-46 - Mitigation precedes diagnosis

**Statement.** Responders MUST prioritize restoring service (rollback, flag off, failover, scale,
disable feature) over finding the root cause. Deep diagnosis SHOULD begin only after mitigation is
applied or confidently infeasible. Preserving evidence (R-SHP-34) is part of mitigation.

**Rationale.** Root cause does not pay users back for downtime; restoration does. Reversal decisions
(rollback) do not require understanding the cause - only that criteria (R-SHP-29) are met. Diagnose-
first reflexes convert a 10-minute outage into an hour of forensic dashboard reading.

**Verification.**
- Incident timelines show mitigation timestamps before diagnosis entries.
- Postmortems credit early mitigation; reviews challenge diagnose-first sequences.

**Good example.**

```text
17:41 declare      17:47 rollback executed (criteria met, cause unknown)
17:52 service green    17:55 evidence preserved    18:00 diagnosis begins
```

**Bad example.**

```text
17:41 declare    17:41-18:40 everyone reading flame graphs while users fail
```

**Edge case.** When mitigation risks data damage (R-SHP-31), the stop-writes step IS the mitigation;
diagnosis of data state happens before further action, and that ordering is by design.

### R-SHP-47 - The incident timeline is written from the first minute, in one shared place

**Statement.** From declaration, every significant action and observation MUST be appended to a
single shared timeline (document or channel designated for the incident) with UTC timestamps: who
did what, what was observed, what changed. The timeline MUST NOT be reconstructed from memory.

**Rationale.** The timeline is simultaneously the coordination tool (prevents duplicate work), the
handoff tool (shift changes), and the postmortem's raw material. Reconstruction after the fact
produces confident inaccuracies - the worst kind of evidence for learning.

**Verification.**
- Every declared incident has a timeline doc; entries have UTC times and actor names.
- Postmortems quote the timeline rather than memory; gaps are marked as gaps, not filled.

**Good example.**

```text
# shared incident timeline (append-only)
17:41Z ana: declared SEV2, roles assigned (doc link)
17:44Z sam: journey dashboard shows tax step failing, 100% since ~17:2x
17:47Z sam: ROLLBACK executed to 2.3.0 (digest 8c02...)
17:52Z sam: journey success back to 99.6%, monitoring green
```

**Bad example.**

```text
# postmortem written 4 days later
"I think we rolled back around six? or was it seven?"
```

**Edge case.** Fast-moving chat: assign comms lead the explicit duty of appending chat decisions
into the timeline doc every five minutes; the chat is the noise, the doc is the record.

### R-SHP-48 - Severity levels are predefined with response expectations attached

**Statement.** The team MUST maintain a severity scale (SEV1..SEV4 or equivalent) where each level
pre-defines: who is paged, response time expectations, communication obligations, and who may
declare or downgrade. Declaring an incident MUST use these levels, not improvised language.

**Rationale.** Severity is the shared instruction set that makes the first five minutes fast: "declare
SEV1" tells everyone the page list, the comms cadence, and the commander expectations without any
debate. Ad-hoc severity ("this is kind of bad") leaves all of that to negotiation mid-incident.

**Verification.**
- Severity table exists, linked from the incident doc template and the on-call handbook.
- Sampled incident docs show declared levels consistent with the table's criteria.

**Good example.**

```text
SEV1: core journey down or data at risk. page all + leadership. comms every 30m. commander required.
SEV2: major feature degraded, workaround exists. page on-call + comms lead. updates hourly.
SEV3: minor, limited users. ticket during business hours.
SEV4: cosmetic/logging only. backlog.
```

**Bad example.**

```text
"we have an uh-oh situation, maybe P3, someone look when free"  (data loss involved)
```

**Edge case.** Startups with one severity: still write the two-level table (drop-everything vs
business-hours) - the point is pre-defined expectations, not the number of levels.

### R-SHP-49 - Suspected data corruption stops writes before anything else

**Statement.** When an incident involves possible wrong data (corruption, wrong prices, wrong
permissions, cross-tenant exposure), responders MUST stop writes to the affected path FIRST -
via kill switch, maintenance mode, or queue pause - before rollback, diagnosis, or repair.

**Rationale.** Every additional minute of writes expands the damaged dataset and the repair effort.
Downtime is recoverable and bounded; wrong data compounds and hides. This rule overrides uptime
instincts, which is exactly why it must be written down and drilled.

**Verification.**
- Runbooks for data-adjacent services list stop-writes as step one.
- A drill demonstrates the write-stop action and measures time-to-effective.

**Good example.**

```text
# rb/pricing-corruption (excerpt, step 1)
1. flip kill_switch pricing-writes OFF (verified 6s effective, drilled 10-28)
2. snapshot affected tables (evidence, R-SHP-34)
3. quantify damage window: first_bad_ts .. write_stop_ts
4. only now: rollback code / repair
```

**Bad example.**

```text
"roll back first, users are complaining, figure out the data after"
(write stop happened 55 minutes later; repair window tripled)
```

**Edge case.** Distributed writes across services: stopping writes means pausing the producers
(APIs, jobs) AND draining the pipeline consumers; the runbook names each producer's switch.

### R-SHP-50 - During SEV1/SEV2, stakeholders get updates at a fixed cadence with stated uncertainty

**Statement.** For SEV1 and SEV2 incidents, the communications lead MUST publish status updates at
a fixed cadence (30 minutes for SEV1, hourly for SEV2) that state: current impact, what is being
done, what is NOT yet known, and the time of the next update. "We will update when we know more"
without a next-update time MUST NOT be used.

**Rationale.** Fixed cadences with explicit unknowns are the difference between an organization that
trusts responders and one that spreads rumors in every sidebar. Naming the next update lets everyone
stop refreshing; naming unknowns stops the speculation that cadence exists to prevent.

**Verification.**
- Sampled SEV1/SEV2 timelines show updates at the cadence with the four required elements.
- Stakeholder feedback (support, leadership) confirms predictability, not perfection.

**Good example.**

```text
17:50Z UPDATE (SEV2 checkout):
Impact: checkout failing for ~all users since 17:25Z; orders unaffected.
Doing: rolled back to previous version at 17:47Z, monitoring recovery.
Not known: root cause; data impact unclear, checks running.
Next update: 18:20Z even if nothing changed.
```

**Bad example.**

```text
"still working on it"      (sent at 17:50, then silence for 90 minutes)
```

**Edge case.** Nothing-new updates are still updates ("no change; still mitigating; next at 18:20Z")
- the cadence is the product, even when the content is thin.

### R-SHP-51 - No unplanned changes during an active incident except mitigation

**Statement.** While an incident is active, responders MUST NOT deploy unrelated changes, restart
unrelated services, or modify unrelated configuration. Every change during the incident MUST be
announced in the incident channel before execution and logged in the timeline.

**Rationale.** A second change during an incident can (a) cause the symptoms you are attributing to
the first, (b) invalidate the mitigation, and (c) destroy the evidence. Frozen state is what makes
cause-and-effect readable while the team works.

**Verification.**
- Incident timelines list every change made during the incident, each with an announced purpose.
- Deploy audit log (R-SHP-20) shows no unrelated deploys during incident windows.

**Good example.**

```text
18:03Z sam: ANNOUNCE - restarting payment workers only, to clear stuck jobs (mitigation)
18:03Z ana: ack, timeline updated. nothing else moves.
```

**Bad example.**

```text
18:10Z (unannounced) nightly batch deploy goes out mid-incident
18:40Z: "why did error rates change?" (nobody can attribute anything anymore)
```

**Edge case.** Infrastructure auto-actions (autoscaling, self-healing) keep running; the commander
records them and, where possible, pins autoscaling to prevent the system "helping" unpredictably.

### R-SHP-52 - An incident is closed formally: impact confirmed, follow-ups listed, comms sent

**Statement.** An incident MUST be closed by explicit decision of the commander, only after: user
impact verified recovered (journey metrics, not just no-new-pages), evidence preserved, customer
follow-up list compiled (affected users, refunds, corrections), and the postmortem scheduled
(R-SHP-53). Closure MUST be announced to the same channels that received updates.

**Rationale.** Incidents left "sort of over" leak follow-up work (nobody refunds the 200 double
charges, nobody schedules the postmortem) and reopen as confusion two days later. Explicit closure
converts the tail of the incident into a checklist instead of a memory test.

**Verification.**
- Closed incidents have a closure entry: impact summary, follow-up list, postmortem link.
- Follow-up items from sampled closures are tracked to completion (feeds R-SHP-55).

**Good example.**

```text
19:40Z ana: CLOSING SEV2. journey 99.7% for 30m, no new tickets 20m.
follow-ups: 214 affected orders to review (list attached), 3 refunds pending,
postmortem Thu 15:00Z (owner: ana). comms sent to #support + status page.
```

**Bad example.**

```text
incident channel just goes quiet; two weeks later: "did we ever fix the checkout thing?"
```

**Edge case.** Reopened incidents (same symptoms within 48h) resume the SAME doc and timeline -
a reopened incident is not a new incident, and its history is the responder's best tool.

## 7. Postmortem rules R-SHP-53 to R-SHP-57

### R-SHP-53 - Every SEV1/SEV2 gets a blameless postmortem within five business days

**Statement.** Every SEV1 and SEV2 incident MUST receive a written blameless postmortem within five
business days of closure, reviewed in a meeting with the responders present. SEV3 incidents get a
postmortem when the same mechanism appeared before or the fix is non-obvious.

**Rationale.** Five days is the window where facts (timeline, logs, memories) are still retrievable
and the fix appetite still exists. Beyond it, postmortems decay into summaries written from
guesswork, and the action list competes with new work with no one defending it.

**Verification.**
- Sampled incident records show postmortem dates within the window (or a recorded reason).
- The postmortem doc shows meeting review traces (attendees, comments), not a solo write.

**Good example.**

```text
incident closed 2025-11-04 19:40Z
postmortem drafted 2025-11-06, reviewed in meeting 2025-11-07 (5 attendees),
final 2025-11-07 -> 3 days after closure. actions imported to tracker same day.
```

**Bad example.**

```text
postmortem: drafted alone, three weeks later, no meeting, no actions
```

**Edge case.** Clustered incidents (same root cause, three SEV3s in a month) get one joint
postmortem covering the pattern; individual docs link to it instead of repeating.

### R-SHP-54 - Postmortems state impact in numbers and causes as contributing conditions, never persons

**Statement.** Postmortems MUST quantify impact (users affected, duration, revenue or ticket volume)
and MUST describe causation through system contributing conditions (missing check, false alert
threshold, unclear runbook) rather than individual fault. Wording that attributes the failure to a
person MUST be revised in review ("X misconfigured" becomes "the config lacked validation").

**Rationale.** Blame is not just unkind, it is information-destroying: the next responder who
recognizes a near-miss stays silent about it. Numbers force honest impact assessment, and system-
level causes point at fixes that survive staff turnover.

**Verification.**
- Impact section contains numbers with sources, not adjectives ("huge outage").
- Review pass explicitly screens person-directed language; revisions are visible in doc history.

**Good example.**

```text
Impact: 1,912 checkout attempts failed (17:25-17:52Z), est. 38 orders lost,
41 support tickets. Source: journey metrics + order DB gap analysis.
Contributing: tax provider timeout had no circuit breaker; alert threshold
for journey success was above the observed failure rate.
```

**Bad example.**

```text
Impact: "a lot of users were annoyed"
Cause: "sam pushed on Friday"   (and sam will never report a near-miss again)
```

**Edge case.** Genuine policy violations (bypassed gates deliberately) are handled in a separate
accountability process, not inside the blameless doc; the postmortem still analyzes why the gate
allowed the bypass.

### R-SHP-55 - Every postmortem action has an owner, a due date, and a type, and is tracked to closure

**Statement.** Each action leaving a postmortem MUST name one owner, a due date, and a type
(prevent / detect / mitigate / repair), and MUST be tracked in the team's work system to closure.
Actions without owners MUST NOT be merged into the backlog as orphan tickets.

**Rationale.** "Add better alerting sometime" is how the same incident happens twice with the same
report. The type taxonomy keeps prevention honest (a "prevent" action that is actually more
monitoring is a detect action), and owner-plus-date is what makes the item real work.

**Verification.**
- Postmortem action table rows all have owner, date, type; a tracker query shows their status.
- No sampled action row contains "team", "someone", or an unnamed placeholder.

**Good example.**

```markdown
| Action | Owner | Due | Type |
|---|---|---|---|
| Circuit breaker on tax provider calls | sam | 2025-11-21 | prevent |
| Journey alert threshold below observed failure floor | poi | 2025-11-14 | detect |
| Add stop-writes switch to pricing runbook + drill | ana | 2025-11-28 | mitigate |
```

**Bad example.**

```markdown
| Action |
|---|
| improve monitoring (someone should look at this) |
```

**Edge case.** Big actions (re-architect a queue) get split: first increment lands with a date, the
rest links as follow-on work; one giant undated ticket is an action that will not happen.

### R-SHP-56 - Postmortem action completion is verified at the next release review

**Statement.** The post-release review (R-SHP-10) MUST include a standing item: status of open
actions from the last postmortem. Overdue actions MUST be re-owned and re-dated in that meeting, or
explicitly risk-accepted by the decision owner. Silent slippage MUST NOT be allowed.

**Rationale.** Postmortems without a closure mechanism produce beautiful documents and zero change.
Attaching action review to an already-scheduled recurring meeting (the release review) is the
cheapest reliable forcing function; it makes learning visible where shipping decisions are made.

**Verification.**
- Last two release review notes contain the action-status item with per-action dispositions.
- Overdue actions carry either a new date+owner or a recorded risk acceptance - never silence.

**Good example.**

```text
# release review 2025-11-06, standing item
circuit breaker (prevent): MERGED 11-19 - closed
journey alert (detect): shipped with 2.3.1 - closed
stop-writes drill (mitigate): overdue -> re-owned ravi, due 11-28, drilled at review
```

**Bad example.**

```text
# release review: "actions? oh, right, uh, they're on the tracker somewhere"
```

**Edge case.** Weeks with no release still need the check: the release review can be skipped, but
the action-status item moves to the next operational meeting, never to nowhere.

### R-SHP-57 - Postmortems are indexed and recurring causes are aggregated

**Statement.** Finished postmortems SHOULD be indexed (searchable list with date, severity, system,
contributing-condition tags) and the team SHOULD aggregate causes periodically (quarterly for most
teams) to find repeat offenders. Repeated contributing conditions SHOULD upgrade to systemic work.

**Rationale.** Single postmortems explain one incident; the index explains the organization. Three
"no circuit breaker" tags in a quarter is not three incidents - it is one missing engineering
standard, and it deserves a systemic fix rather than three patches.

**Verification.**
- Index exists (even a simple table) and new postmortems get tagged at review.
- The quarterly aggregation note exists with at least one systemic observation or "no pattern".

**Good example.**

```text
# quarterly aggregation, Q4
tags: no-circuit-breaker x3, alert-gap x2, migration-compat x1
systemic: missing dependency-failure standard -> proposal: default breakers on
          external calls (RFC by 12-15, owner: sam)
```

**Bad example.**

```text
postmortems: 14 docs in a wiki folder, sorted by nothing, read by no one
```

**Edge case.** Small teams with few incidents: aggregation happens opportunistically at the quarterly
review with whatever exists; an explicit "no pattern found" entry still counts as the review.

## 8. Communication rules R-SHP-58 to R-SHP-60

### R-SHP-58 - User-visible releases are announced honestly: what, when, impact, and required action

**Statement.** Releases that change user-visible behavior MUST be announced (status page, changelog,
or in-product notice as appropriate) stating what changed, when it changed, expected impact, and any
action users must take. Announcements MUST NOT oversell ("blazing fast") or hide known regressions.

**Rationale.** Announcements are the contract between the release and its users. Honest notes reduce
support volume, set expectation for the change ("the button moved"), and - when something breaks -
establish the credibility that incident comms (R-SHP-50) will need to borrow.

**Verification.**
- Announced releases link their announcement from the release record.
- Known issues listed in the changelog (R-SHP-05) appear in the announcement or its linked notes.

**Good example.**

```text
# status/blog announcement (release 2.3.1)
What: checkout step 2 redesigned; totals now round half-up.
When: Nov 4, 17:00 UTC.
Impact: none for saved carts; promo code field moved (screenshot).
Action: none. Report problems to support with your order id.
Known issue: Safari<16 stale cart badge (fix in 2.3.2).
```

**Bad example.**

```text
"We shipped some exciting improvements today!"   (users discover the checkout changed by failing)
```

**Edge case.** Silent releases (flags off, zero user delta) skip the announcement but keep the
changelog entry; the announcement happens when the flag opens, with the same honesty rules.

### R-SHP-59 - Incident communication states facts, unknowns, and next steps - never premature cause

**Statement.** Incident communications MUST distinguish observed facts, unknowns, and next actions,
and MUST NOT name a root cause before diagnosis supports it. Blame of vendors, users, or teammates
in public comms MUST NOT be used; speculation MUST be labeled speculation and SHOULD stay internal.

**Rationale.** Public premature causes become the story (vendors get blamed, later apologies get
ignored), and internal speculation leaks. "We know X, we do not yet know Y, next update at T" is
both more honest and more reassuring than a confident wrong guess - and it protects the learning
that the postmortem needs.

**Verification.**
- Sampled incident comms contain the fact/unknown/next structure.
- Public comms from past incidents contain no cause claims that later had to be retracted.

**Good example.**

```text
18:20Z UPDATE: Fact - checkout failing since 17:25Z; mitigation (rollback) applied at
17:47Z; recovery observed. Unknown - cause and data impact under review.
Next: 18:50Z. Refunds for affected orders will be automatic.
```

**Bad example.**

```text
"our payment provider is down again"   (provider was fine; the bug was ours; retraction
                                        at 21:00 received by nobody)
```

**Edge case.** Third-party-caused incidents still lead with own-system facts ("our checkout failed
because X depended on provider Y's endpoint, which...") - the audience experiences OUR outage.

### R-SHP-60 - Promised follow-ups after incidents and releases are delivered and announced

**Statement.** When an incident or release communication promises follow-up (refunds, a fix by a
date, a retro published, a vendor report), each promise MUST be tracked with an owner and due date,
delivered, and announced to the same audience that received the promise. Undelivered promises MUST
be updated, not silently dropped.

**Rationale.** Trust is built in the days after the incident, not during it. The follow-up message
("refunds completed, postmortem published, here is what changed") is cheap and closes the loop;
dropped promises convert a well-handled incident into a reputation story about the aftermath.

**Verification.**
- Promise list exists per incident/release record with owner, due date, delivery status.
- Sampled promises can be traced to their delivery announcement (link or message).

**Good example.**

```text
# follow-up log, incident 2025-11-04
promised refunds by 11-06 -> done, announced 11-06 12:00Z (214 orders)
promised postmortem "next week" -> published 11-07, linked in status + blog
promised vendor report -> sent 11-05, ack received
```

**Bad example.**

```text
"we'll publish a full retrospective"  (promised in the status update; never published;
                                       asked about twice by the same customer)
```

**Edge case.** Promises that cannot be kept (fix slipped): update the audience BEFORE the due date
passes, with the new date and reason - a re-promised date retains trust; a missed one spends it.

## 9. The N/A honesty rule for agent sessions

Agents and assistants applying this catalog inside a sandbox, a code review, or a chat session face a
structural temptation: the environment cannot run canaries, page on-call, or query a dashboard, so
the pressure is to answer every rule with "done". This section overrides that pressure.

### R-SHP-NA - An unverifiable rule is reported as N/A with reason, local equivalent, and handoff - never as met

**Statement.** When an agent session cannot produce evidence that a rule is satisfied, the agent
MUST report that rule as N/A with three elements: (1) why it cannot be verified in this session,
(2) the local equivalent that WAS checked (code, config, docs present in the environment), and
(3) the human action and owner that must verify it after handoff. An agent MUST NOT mark a rule
met, passed, or complete without session-verifiable evidence. MUST NOT applies equally to implying
compliance by omission - skipping unverified rules from the report is the same lie with fewer words.

**Rationale.** Agents fail differently from teams: not by shipping untested code, but by certifying
it. A release record annotated by an overclaiming agent is worse than no record, because humans
downstream will treat the green list as evidence. The N/A format converts the agent's blindness
into an honest work list for the humans who CAN verify.

**Verification.**
- Any agent-produced readiness report contains no unqualified "met" without an attached evidence
  pointer (command run, file diff, test output) from THIS session.
- Every N/A line names the human owner and the post-handoff action.

**What counts as evidence in an agent session.** Evidence is something produced in the session that
a reviewer can re-run or read: a command and its output, a file that was read or written, a test
that was executed, a diff that was inspected. Memory of a similar project, a summary in the prompt,
and plausible inference are not evidence.

**The standard N/A record format.**

```text
N/A - R-SHP-04 (rollback rehearsed)
  why:      no production-like environment or deploy tooling in this session
  checked:  rollback script exists (scripts/rollback.sh), references current
            artifact tag format, includes health-check step (read this session)
  handoff:  @ops-run one staging rollback before the release window
            (objective: healthy in 10m per R-SHP-35)
```

**Common N/A situations and their honest equivalents.**

| Situation | Agent cannot verify | Local equivalent to check instead | Handoff item |
|---|---|---|---|
| No monitoring stack in sandbox (R-SHP-37..44) | Dashboards, alerts, SLO burn | Alert/alert-runbook config files exist, thresholds sourced, runbook links resolve in repo | "Wire and page-test alerts" to on-call owner |
| No deploy target (R-SHP-21..28) | Any real rollout behavior | Strategy config reviewed; idempotency reasoned against manifest; smoke script present | "Execute staging deploy with smoke" |
| No rollback rehearsal possible (R-SHP-04, 32) | Rollback/restore actually works | Rollback script and migration backward-compat reviewed; restore drill log from last cycle read | "Run staging rollback + sampled restore" |
| No incident process observable (R-SHP-45..52) | Roles, timelines, drills in practice | Severity table, runbook templates, incident doc template exist and are linked | "Tabletop the first-hour workflow" |
| No support org to brief (R-SHP-06) | Briefing happened | Briefing draft written with known issues and macros | "Send brief to support lead" |
| No production traffic to measure (R-SHP-07) | Perf on release candidate | Load-test script present and runnable locally; budgets stated in config | "Run perf suite against release candidate" |

**Good example (agent readiness report excerpt).**

```text
R-SHP-11 pipeline stages:      MET - lint/test/build run on PR (read ci.yml,
                               ran `npm ci && npm test` locally, 214 passed)
R-SHP-04 rollback rehearsed:   N/A (see record above) - owner @ops
R-SHP-37 journey instrumented: N/A - monitoring stack not in this environment;
                               checked journeys.yml defines 4 journeys with
                               metrics - owner @sre to confirm dashboards live
```

**Bad example (the overclaim).**

```text
"All 60 shipping rules verified and passing."
# session ran in a sandbox with no cluster, no registry, no pager, no users
# - 51 of those rules were unverifiable, and one alert config had a syntax error
```

**Anti-patterns specific to agent sessions.**

- **The blanket green.** "Everything checked" with no per-rule evidence pointer. Every rule needs
  its own source line, even when the answer is N/A.
- **The inheritance claim.** "Rollback was tested last sprint" said by an agent that never saw last
  sprint. Prior evidence may be REPORTED as prior, never claimed as current.
- **The silent skip.** Reporting only the rules that went well and dropping the rest. An N/A list
  shorter than the rule count means rules were hidden, not passed.
- **The decorative verification.** "Verified monitoring exists" after only grepping the word
  "alert". The verification methods in this catalog define what counts; an agent performs them or
  reports N/A.
- **The expiring N/A.** An N/A with no owner and no date, left to fossilize. Every N/A converts
  into a tracked human action (R-SHP-55 discipline applies) or it is just a softer form of lying.

**Closing rule for sessions.** At handoff, the agent SHOULD produce the N/A list as a single block
(one record per unverifiable rule), totaling the session's honest state: MET with evidence, N/A
with reason and handoff, and a count of each. The block is the agent's report card; a session that
ends with more METs than evidence is finished, but not honest.
