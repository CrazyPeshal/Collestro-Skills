# Ship FAQ

Ninety numbered answers to the questions that come up while preparing releases, running
CI/CD, deploying, rolling back, monitoring, responding to incidents, and writing
postmortems. Each answer is self-contained and carries a config or command fragment where
one helps. The answers apply the rules in `rules/release-rule-catalog.md` (R-SHP-01..60);
deep mechanics live in `references/release.md` and the workflows, and ten fully worked
incidents live in `examples/incident-postmortem-library.md`.

## Table of contents

- [1. Release readiness](#1-release-readiness)
- [2. CI/CD](#2-cicd)
- [3. Deployment strategies](#3-deployment-strategies)
- [4. Rollback](#4-rollback)
- [5. Monitoring and alerting](#5-monitoring-and-alerting)
- [6. Incident response](#6-incident-response)
- [7. Postmortems](#7-postmortems)
- [8. Communication](#8-communication)
- [9. Troubleshooting](#9-troubleshooting)

## 1. Release readiness

### Q01. What belongs on a go/no-go checklist?

Evidence, not intentions. Each line must be verifiable in the current release cycle, with a
link to the artifact that proves it:

```text
[ ] All tests, lint, and build green on the release commit (CI run URL)
[ ] Performance evidence: p95/p99 within SLO under production-shaped load (report URL)
[ ] Security gate passed or exceptions written down (review URL)
[ ] Monitoring live: dashboards + paging alerts created for this change
[ ] Rollback tested in staging this cycle (drill log URL)
[ ] Support briefed with macros and known-issues list
[ ] Go/no-go criteria written down before the window, decision owner named
```

If a line cannot be verified, it is not a checklist item; it is a hope. Rules R-SHP-01..10
in `rules/release-rule-catalog.md` define each obligation and its verification.

### Q02. Tests pass. Is the release ready?

Tests passing is entry criteria, not readiness. Readiness adds four things tests cannot
prove: monitoring exists for the change, rollback is rehearsed for this specific change,
support can answer questions on day one, and someone owns the go/no-go decision. A release
with green tests and no alerting fails the moment users hit an edge case the tests did not
model, because you will learn about it from users instead of from a page.

### Q03. How do I write go/no-go criteria that survive pressure?

Write them before the release window, as automatic statements about observable signals, and
name the abort owner. Criteria that say "if things look bad we reconsider" are opinions;

```text
ABORT (automatic, owner: release captain):
- checkout 5xx ratio > 5% for 5 minutes after rollout
- checkout p99 latency > 1.5x baseline for 10 minutes
- any SEV-2 or higher incident attributed to this release
- canary error ratio > 2x control cohort for 10 minutes
```

Criteria written during the incident are rationalizations written under adrenaline. The
criteria survive pressure because the decision is a lookup, not a debate.

### Q04. Who should own the go/no-go decision?

One named person, present in the release window, with authority to abort without asking
permission. Consensus is how decisions die under pressure. The owner is usually the
engineer closest to the change, with an SRE as veto holder on monitoring and rollback
evidence. The decision and its evidence are recorded in the release log, because "we
decided it was fine" is not auditable six weeks later.

### Q05. How do I verify performance before release?

Rehearse the cold path and the hot path, with production-shaped traffic, against a
production-like dataset. A pass on an empty staging database proves nothing about the query
that will run on 200 million rows:

```bash
# shape: warm cache vs cold cache vs degraded dependency, all three
k6 run --vus 200 --duration 10m perf/checkout-warm.js
k6 run --vus 200 --duration 10m perf/checkout-cold.js      # empty cache
k6 run --vus 200 --duration 10m perf/checkout-degraded.js  # 800ms PSP timeout
# gate: p95 < SLO on all three scenarios, not just the friendly one
```

Cold-path and degraded-dependency scenarios catch the incidents that warm-path tests miss:
cache stampedes (Case 6 in `examples/incident-postmortem-library.md`) and dependency
cascades (Case 3).

### Q06. What does "rollback tested" actually require?

Three things, in the current cycle: the previous artifact is immutable and deployable, a
staging drill executed the rollback command end to end, and the verification checklist ran
clean afterward. An untested rollback plan is a wish. The drill log is the evidence.

```bash
shipctl release rollback checkout-api --to v2024.118.3   # one command, drilled monthly
# then verify: probe green, 5xx baseline, queue depth flat, no schema incompatibility
```

If the change added a schema migration, the drill must also prove the previous artifact
runs against the new schema (see Q40).

### Q07. How do I brief support for a release?

Twenty minutes, the day before: what is changing, what users will see, what is known
broken, what to say, and where to escalate. Deliver two macros: one for the expected new
behavior and one for "we know, we are on it." Support sees user volume before engineering
does; a briefed support team is a detection channel, not a victim of the release.

### Q08. How much staging parity is enough?

Enough that a staging pass predicts production behavior for the failure modes you care
about: same artifact, same artifact version, same config contract (names may differ, keys
must match), same dependency topology, data volume within an order of magnitude. Parity of
config keys is the classic miss; a fail-fast loader that passes staging because staging has
the key will break prod that does not (Case 1). A weekly parity check on config keys and
dependency versions catches drift before release day.

### Q09. Should I release on Fridays?

The day matters far less than the criteria. A release with automated abort criteria, a
rehearsed rollback, and paging monitors is fine on a Friday; the same release without them
is dangerous on a Tuesday. If your organization cannot staff a release window on a given
day, that is a staffing constraint, and it belongs in the readiness decision, not in a
blanket taboo. What is never fine: releasing anything on a Friday without the ability to
detect a problem before users do.

### Q10. How do I release with a schema change?

Expand, migrate, contract, and never in one release. Release N adds the new column or
table and writes both shapes; release N+1 backfills and switches reads; release N+2 drops
the old shape. Every release runs against the previous and the next schema:

```sql
-- Release N (expand): additive, fast, app-compatible both ways
ALTER TABLE orders ADD COLUMN region_id_new integer;
-- Release N+1: backfill in batches, validate constraint NOT VALID, then SET NOT NULL
-- Release N+2 (contract): drop region_id after no reader uses it for a full cycle
```

The one-release backward-compatibility rule is what makes rollback possible; see
`references/release.md` section 3 and Case 2 in the incident library for the lock story.

### Q11. What goes into release notes?

Four sections: what changed for users, what changed for operators (flags, config, runbook
links), known issues with workarounds, and the rollback procedure with the exact command.
Release notes are operational documents; marketing lives elsewhere. The rollback command
in the notes is what the on-call reads at 03:00, so it must be copy-pasteable and current.

### Q12. How do I handle a dependency upgrade release?

As its own release, never bundled with features. Read the changelog and the breaking-notes
section, run the full test suite plus a smoke test on the upgraded build, and check
deprecation warnings as regressions-to-be. Two release cycles of soak between major
upgrades and feature changes means an incident is attributable to one of them, not both.
Bundle attribution is the hidden cost of "while we are here" releases.

## 2. CI/CD

### Q13. What does a minimal honest pipeline look like?

Lint, test, build, publish one versioned artifact, deploy to staging from that exact
artifact, run a smoke test, then promote the same artifact to production. No rebuilds
between stages: a rebuild is a different artifact with the same tag, which is how staging
and prod drift apart (see Q84).

```yaml
jobs:
  lint:     { steps: [checkout, lint] }
  test:     { needs: lint, steps: [checkout, deps, test] }
  build:    { needs: test, steps: [build, push-image, sbom] }
  staging:  { needs: build, steps: [deploy-staging, smoke-staging] }
  prod:     { needs: staging, if: approved, steps: [deploy-prod, verify-prod] }
```

### Q14. How fast should the PR pipeline be?

Ten to fifteen minutes for the feedback loop developers actually wait on. Beyond twenty
minutes, developers context-switch and stop treating CI as a tool; beyond forty, they start
bypassing it with merge-anyway buttons, and the pipeline's authority is gone. Split the
suite: fast units and lint on PR, integration and cross-service tests post-merge, soak and
perf on the deploy path. Speed is a safety feature; a slow pipeline is an ignored pipeline.

### Q15. How do I keep one artifact from build to prod?

Build once, publish once, promote by reference. The artifact gets an immutable version and
a digest; every stage deploys that digest. No stage ever rebuilds from source, and tags are
never moved. `docker pull` by digest, not by tag, in deployment manifests where possible:

```bash
docker build -t registry.internal/checkout:2024.118.4 .
docker push registry.internal/checkout:2024.118.4
docker inspect --format='{{index .RepoDigests 0}}' registry.internal/checkout:2024.118.4
# deploy manifests reference the digest: registry.internal/checkout@sha256:...
```

### Q16. Where should tests split between PR, merge, and deploy?

PR: lint, units, and the contract tests that touch the changed code (minutes). Post-merge:
integration, cross-service, and database migrations against a seeded clone (tens of
minutes). Deploy: smoke tests on the real environment, canary gates on live signals,
then soak. The split exists because the questions differ: "is this change sane," "does it
integrate," and "does the environment accept it" have different cost curves.

### Q17. How do I version artifacts?

Calendar-plus-commit is unambiguous and sortable: `YYYY.MDD.patch` or the commit SHA as a
second label. Every artifact is traceable to a commit and every commit to an artifact:

```bash
VERSION="2024.$(date +%j).${GITHUB_RUN_NUMBER}"   # 2024.118.4
echo "version=$VERSION" >> "$GITHUB_OUTPUT"
docker build -t "registry.internal/checkout:${VERSION}" -t "registry.internal/checkout:${GITHUB_SHA::12}" .
```

Never use `latest` for deploys. `latest` is a rollback to an unknown state.

### Q18. How do I make deploys reproducible?

Everything the deploy needs is in the artifact or in version-controlled config: the
manifest lives in the repo, the pipeline is code, the config contract is validated in CI,
and secrets are injected at runtime from a store, never baked. Reproducible means "run the
same pipeline on the same commit and get the same deploy," which is also what makes the
rollback path trustworthy.

### Q19. What is a smoke test and which paths need one?

A smoke test exercises the deployed artifact's critical journeys in the real environment
and fails the promotion when they break. It runs against the environment, not against
mocks. Every revenue path and every path the release touches needs one; marketing pages
usually do not. Case 1 in the incident library is the canonical miss: the smoke suite
covered search but not checkout, and a 40-second sandbox purchase would have caught the
500s before promotion.

```bash
# promotion gate in staging
smoke run --suite checkout --env staging \
  && shipctl promote checkout-api --from staging --to prod
```

### Q20. How do I gate a deploy on canary metrics?

Define the gate before rollout, on user-visible signals, and let the tooling act
automatically. Manual watching turns a 5-minute canary into a 40-minute chat:

```yaml
canary:
  weight: 10
  bake: 20m
  auto_rollback:
    - metric: http_5xx_ratio
      expr: sum(rate(http_requests_total{code=~"5.."}[5m]))
            / sum(rate(http_requests_total[5m]))
      threshold: "2x control cohort"
    - metric: p99_latency
      expr: histogram_quantile(0.99, sum(rate(http_request_duration_bucket[5m])) by (le))
      threshold: "> 1.5x baseline"
    - metric: request_volume      # volume gates catch runaway flags (Case 8)
      threshold: "> 3x baseline"
```

### Q21. How do I handle secrets in CI?

Secrets come from the platform's secret store, are injected per job, are never echoed, and
are never written to logs or artifacts. The manifest requests a named secret; the runner
resolves it. Rotation is a store operation, not a repo operation. A secret that appears in
a build log or in an artifact layer is compromised, not "internal," and the response is
rotation plus log purge, in that order.

### Q22. Should CI deploy to production automatically?

Automatic to production is the end state of a mature pipeline, earned in stages: manual
promotion, then automatic with canary gates and auto-rollback, then automatic. The
preconditions are non-negotiable: immutable versioned artifacts, tested rollback, paging
monitors on the change, and automated abort criteria. Without those, automatic deploys
automate outages. With them, automatic deploys shrink the window between "broken" and
"reverted" to minutes.

### Q23. How do I quarantine flaky tests without letting the suite rot?

A flake budget with expiry. A quarantined test is moved to a quarantine suite that runs
out of the blocking path, gets a ticket with an owner, and fails the build if it is still
quarantined after two weeks. Quarantine without expiry is deletion with extra steps:

```yaml
# test-tagging policy enforced in CI
quarantine:
  max_age_days: 14
  require: { ticket: true, owner: true }
  on_expiry: fail_build    # rot is not allowed to hide here
```

### Q24. How do I cache dependencies safely?

Cache by lockfile hash, not by branch. A lockfile-keyed cache is reproducible; a
branch-keyed cache silently mixes dependency trees across changes:

```yaml
- uses: actions/cache@v4
  with:
    path: ~/.cache/pip
    key: deps-${{ runner.os }}-${{ hashFiles('requirements.lock') }}
    restore-keys: deps-${{ runner.os }}-
```

Never cache compiled artifacts between stages that deploy; that is how a stale binary
reaches production. Caching is for dependencies and toolchains, not for deployables.

### Q25. What belongs in a post-deploy verification job?

An automated checklist that runs after every deploy and reports one verdict: probe green,
5xx ratio at baseline, latency at baseline, queue depth flat, migration completed, flag
rollout at intended percentage, and deploy annotation written. It is the difference
between "deploy finished" and "deploy worked":

```bash
verify_deploy() {
  check "probe"        "probe_success{env=prod} == 1 for 3m"
  check "errors"       "5xx_ratio < baseline*1.5 for 5m"
  check "latency"      "p99 < SLO for 5m"
  check "migration"    "db_migrations_pending == 0"
  check "annotation"   "deploy_annotation_written == 1"
}
```

### Q26. How do I add contract tests between services?

Producer publishes fixtures; consumer validates its parser against them in its own CI. The
contract is the fixture set, versioned like code. Consumer-driven contracts (asking the
producer to satisfy the consumer's expectations) work when both teams are in the org;
publish-fixture works even across org boundaries:

```text
producer publishes: contracts/orders-v2/schema.json + examples/*.json
consumer CI step:   validate examples against consumer's model
                    assert new producer version does not drop fields consumer reads
gate: any example change that breaks a consumer fails the producer's build
```

Case 5 in the incident library is the incident that happens without them.

## 3. Deployment strategies

Choosing a strategy is choosing which failure you want: fast rollback (blue-green), slow
blast radius (canary), or fast iteration (rolling). The rules in R-SHP-21..28 apply to all
three; the workflows in `workflows/deployment-workflows.md` give one per strategy as a
numbered run.

### Q27. How do I choose between blue-green, canary, and rolling?

Match the strategy to the blast radius you can tolerate and the infrastructure you can run.
Rolling is the default for stateless services that scale horizontally. Canary is the
default when user-facing signals can gate a rollout and you want errors to touch 5% of
traffic instead of 100%. Blue-green earns its cost when you need instant, whole-fleet
rollback or when drain-and-switch semantics matter (long-lived connections, batch jobs):

```text
rolling:   simple, no extra capacity, but every pod cycles during the window
canary:    needs traffic splitting + metric gates; errors capped at canary share
blue-green: needs 2x capacity; rollback in seconds; no partial exposure
```

If you cannot measure the canary, you cannot run a canary; pick rolling and rely on the
post-deploy verification job (Q25).

### Q28. What makes a canary correct?

Three properties: the canary serves real production traffic (not synthetic-only), its
metrics are compared against a control cohort rather than absolute thresholds, and the
rollout advances automatically on green and aborts automatically on red. The control
cohort matters because ambient traffic varies hour to hour; "2x baseline" beats "> 2%"
error rate on a Friday evening.

### Q29. What automated criteria should abort a canary?

User-visible signals, relative to the control cohort, with the runbook linked in the alert
payload. At minimum: 5xx ratio, p99 latency, request volume (volume gates catch runaway
configs, Case 8), and one domain signal specific to the change (queue NACK rate for
consumers, migration lock waits for database releases):

```yaml
abort:
  - 5xx_ratio > 2x cohort for 5m
  - p99 > 1.5x cohort for 10m
  - volume > 3x cohort for 15m      # config/flag anomalies
  - any SEV-2 declared during bake
on_abort: rollback_to_previous_artifact
notify: [release-captain, #releases]
```

### Q30. How do feature flags and deployment strategies work together?

Deploy decouples from release. Ship the code dark (flag off) with the artifact; release is
a flag operation with its own staged exposure; cleanup is a code removal in a later
release. The deploy strategy protects against bad artifacts; the flag protects against bad
behavior of a good artifact. Both need rollback paths, and the flag's kill switch must be
operable without a deploy (that is its entire value; see PR-044).

```text
1. deploy v2024.120.0 with feature behind flag (off)   -> artifact risk only
2. flag rollout 1% -> 10% -> 50% -> 100% over days     -> behavior risk only
3. next release removes the flag branch entirely       -> no permanent flags
```

### Q31. When is blue-green worth the cost?

When rollback speed is the dominant risk: services with long-lived connections (WebSockets,
gRPC streams, job workers) that drain slowly, or releases where the previous version is
known-good and the new one is high-risk. Blue-green gives seconds-scale rollback by switching
traffic to a fleet you never degraded. The cost is double capacity during the window and a
warm-up problem: the green fleet must have caches, connection pools, and JIT states warm
before it takes traffic, or the switch itself causes the incident.

### Q32. How do readiness probes affect rolling deploys?

A wrong readiness probe turns a rolling deploy into an outage. The probe must test the
dependency the pod actually needs at serve time, not just "process is up." A pod that is
"ready" but cannot reach the database will absorb traffic and 500:

```yaml
readinessProbe:
  httpGet: { path: /healthz/ready, port: 8080 }   # includes db ping + config load
  initialDelaySeconds: 5
  periodSeconds: 5
  failureThreshold: 3
livenessProbe:                                    # restart on true deadlock only
  httpGet: { path: /healthz/live, port: 8080 }
  periodSeconds: 10
```

Keep liveness dumb (process alive) and readiness honest (can serve). A liveness probe that
checks dependencies restarts healthy pods during dependency blips and makes the deploy
worse.

### Q33. How do I deploy a schema-changing release end to end?

Coordinate three calendars: app deploy, migration, and rollback window. The sequence that
works: expand migration first (additive, fast, backward-compatible), deploy the app that
writes both shapes, backfill in batches during low traffic, then switch reads, then
contract in a later release. The migration runner gets a lock budget (Q40 in the incident
library, Case 2): `lock_timeout = 5s`, retries, and never unattended on a tier-1 table.

```text
T-24h   expand migration runs (additive; old app unaffected)
T-0     app v2024.121.0 deploys (writes new shape, reads old shape; feature flagged)
T+1d    backfill batches complete; read switch flips behind a flag (abortable)
T+7d    contract migration drops old shape after a full cycle of no usage
```

### Q34. What is a dark launch and when do I use it?

Dark launch sends real traffic through the new path and discards the result, so you prove
capacity and correctness with zero user exposure. Use it for rewrites of critical paths and
for anything whose load profile you cannot predict:

```bash
# shadow 100% of checkout calls to the new pricing engine, discard responses
proxy --to pricing-v2 --mode shadow --discard-response --sample 1.0
# compare: shadow 5xx ratio, shadow p99, and response-diff rate against v1
```

Watch shadow cost and shadow dependency load: a shadow call that fans out to an expensive
downstream can become the cost incident of Case 8 in miniature.

### Q35. How long should a canary bake?

Long enough to see the signals you gate on, plus one ambient variation cycle. Fifteen to
twenty minutes catches most artifact failures; a bake across a traffic transition (morning
ramp, batch window) catches the interaction failures. For changes that touch caching,
migrations, or billing, bake hours or a full day. The bake length is a function of what
could break, not of how confident you feel.

### Q36. How do I roll out across regions?

Stagger regions so the first region is your canary, not your blast radius. Pick the region
with the most tolerant users and the least traffic, gate on regional dashboards, and never
advance while a region is red:

```text
region-a (1% traffic): bake 30m, gate on regional signals
region-b: bake 30m, gate
region-c..n: sequential, 15m bakes, abort any = stop all
```

Global instant rollouts are for flags at 0% and for nothing else.

### Q37. How do I avoid breaking long connections during a deploy?

Drain, do not cut. Rolling deploys should terminate pods only after connections migrate:
stop accepting new connections, finish or migrate in-flight work, then exit. For
WebSockets and streams, publish a graceful-drain budget and verify it in the smoke suite:

```yaml
terminationGracePeriodSeconds: 60
preStop:
  exec: { command: ["/app/drain", "--max-wait=45s"] }
# /app/drain: deregister from LB, stop accepting, flush in-flight, exit
```

Blue-green sidesteps the drain problem for stateless connections; for stateful ones
(job workers, Q38), draining is the whole game.

### Q38. How do I deploy consumer and worker fleets?

Deploy consumers with a canary gated on NACK rate and message age, not on CPU or
restarts. Consumers fail differently from HTTP services: a bad consumer looks "healthy"
while poisoning a queue (Case 5). Sequence: canary at 10% for 20 minutes with a NACK gate,
then full rollout, then watch backlog age through the drain:

```yaml
canary:
  weight: 10
  gates:
    - consumer_nack_ratio < 0.05 for 20m
    - queue_message_age_seconds < 900
  auto_rollback: true
```

### Q39. How do I handle session state during deploys?

Externalize state before optimizing deploys: sessions in a shared store, not in process
memory. Once state is external, rolling deploys stop logging users out, blue-green becomes
possible, and rollback does not erase sessions. If you must keep sticky sessions, the
deploy strategy is rolling with drain (Q37) and blue-green is off the table, because the
green fleet cannot serve sessions it does not own.

### Q40. What is progressive delivery in one paragraph?

Every change reaches users in measured steps, each step gated on signals, every step
reversible: artifact promotion gates on smoke tests, flag rollouts gate on cohort metrics,
canary weight advances on comparison with a control, regional rollouts gate on regional
dashboards. The pipeline is the policy: humans decide the criteria once, automation applies
them every time. Teams that adopt it stop having "deploy day" and start having a conveyor.

## 4. Rollback

Rollback is a rehearsed mechanical action, not a plan document. The decision tree in
`references/release.md` section 1 is the in-the-moment guide; these answers are the
preparation guide.

### Q41. What makes rollback actually work at 03:00?

Four boring properties: the previous artifact still exists and is deployable (immutable,
versioned, retained); the command is one line from the runbook; the verification checklist
after rollback is written down; and whoever is on-call has executed it before in a drill.
Case 1 in the incident library took four minutes because the drill ran monthly. Every one
of those properties can be tested in advance, which is exactly the point: 03:00 is not the
time to discover that the artifact registry garbage-collected last week's image.

### Q42. Rollback or fix-forward: how do I choose in the moment?

Rollback by default when a deploy in the last 24 hours touched the failing path and the
rollback path is schema-compatible. Fix-forward when the failure is not deploy-related, when
rollback is blocked by an incompatible migration, or when the fix is strictly smaller than
the rollback. Data corruption changes the calculus: stop the writes first (flag, maintenance
mode, queue pause), then decide; a rolling back keeps corrupting what the deployed version
corrupted if the schema is the problem.

```text
deploy < 24h ago touched path? -> rollback (fastest mitigation)
schema changed?                -> only if backward-compatible; else fix-forward
data being written wrongly?    -> stop writes FIRST, then rollback or fix
no rollback path at all?       -> mitigate (flag off, scale, cache), fix forward,
                                  record the gap as an action item
```

### Q43. How do I roll back when the schema changed?

You roll back the application only if the previous version tolerates the new schema, which
is precisely what the expand/contract discipline buys (Q10, Q33). If the migration is
purely additive with defaults, the old app usually runs fine against the new schema; verify
with the staging drill, not with hope. If the migration rewrote or dropped anything, the
rollback is a restore-from-backup decision with real data-loss implications, and that
decision belongs to the incident commander with the DBA present, not to whoever is
fastest with a terminal.

### Q44. How often do I rehearse rollback, and how?

Monthly in staging, per service tier, rotating scenarios: plain artifact rollback, rollback
with a pending migration, rollback with a flag half-enabled, rollback under degraded
dependency load. Each drill produces a log with timings; the metric that matters is time
from decision to verified-healthy. A drill that has never been timed has never really been
drilled.

```bash
shipctl release rollback checkout-api --to previous --dry-run   # monthly, timed
# record: decision -> command executed -> probe green -> checklist done
```

### Q45. Who owns the abort decision and what are abort criteria?

The release captain named in the release log owns the abort; criteria are written before
the window as automatic statements (Q03). If the captain is unreachable, ownership passes
to the on-call SRE by default, and that fallback is written in the runbook. Ambiguity about
who may abort has extended more outages than technical failure has; the answer is a name,
written down, before anything goes wrong.

### Q46. How do I roll back a feature flag?

Flags roll back by flipping to the prior state, which is why flag changes must be
individually revertible and audited. If the flag was stepped 1% -> 10% -> 100%, decide
whether to step down to the last-known-good level or straight to off; straight-to-off is
the default when user impact is active. Keep the audit trail in the flag tool, not in chat:

```bash
flags set smart-recs-v2.enabled=false --reason "INC-1118 volume anomaly" --actor "ic"
# verification: cohort volume returns to baseline within 10 minutes
```

### Q47. How do I roll back infrastructure changes?

Terraform state makes rollback a `terraform apply` of the previous state, which is why
state files belong in versioned remote storage and applies belong in the pipeline:

```bash
git revert the-infra-commit && ci apply terraform/prod   # plan reviewed, then apply
# or targeted: terraform apply -target=module.load_balancer
```

Caveats that bite: state may have drifted (resources changed outside IaC), and some
resources do not un-delete (DNS zones, IAM bindings, data stores). The drill for infra
rollback happens on a disposable stack, and the postmortem action for any manual console
change is "make it IaC," not "remember to be careful."

### Q48. What if rollback is slower than fix-forward?

Then the rollback drill data should already tell you that, and the criteria should say so.
Rehearsal timings are the evidence: if time-to-verified-healthy for rollback is 20 minutes
and the forward fix is a 2-line config change with a 3-minute deploy, fix forward and say
why in the incident timeline. What does not work is estimating either path in the moment
from vibes; both estimates come from drills and past incidents, which is one more reason
the drills exist.

### Q49. How do I test rollback without risking prod?

Staging with production-shaped data, the same promotion path, and the same verification
checklist. Add chaos flavor gradually: kill a pod mid-rollback, run the drill while a
migration is pending, run it with the dependency degraded. A rollback that only works when
nothing else is wrong is a fair-weather plan, and incidents are not fair weather.

### Q50. What do I do with data written by the bad version?

Inventory it before you repair anything: which tables, which rows, which time window, and
what the correct values should have been. Options in order of preference: the data is
harmless (annotate and move on), it is derivable (recompute from source of truth), it is
wrong and bounded (targeted repair script with dry-run), it is wrong and unbounded
(restore the affected partitions from backup). Every repair gets a reconciliation check:

```sql
-- dry-run the repair; count what WOULD change before changing it
SELECT count(*) FROM orders
WHERE placed_at BETWEEN :bad_start AND :bad_end
  AND tax_amount <> round(tax_amount * :expected_rate, 2);
```

Case 7 in the incident library is the full worked version of a data repair done with
reconciliation at every step.

## 5. Monitoring and alerting

Monitor the user's journey, not just the machine's health. Rules R-SHP-37..44 are the
normative layer; these answers are the wiring guide. Controls PR-035 (structured logs) and
PR-018 (load testing) in `references/production-readiness-controls-part-01.md` and part-03
carry the underlying practices.

### Q51. What should I monitor first?

Four things, in order: availability of the critical journey (synthetic probe on the
revenue path), error rate and latency per endpoint (RED: rate, errors, duration), resource
saturation of the things that fail predictably (connection pools, queues, CPU), and deploy
annotations so every dashboard can answer "did the change do this." Everything else is a
refinement. A team that has only these four still detects Case 1 in five minutes; a team
with forty dashboards and no probe learns from users.

### Q52. What makes an alert worth paging?

A page must be actionable, urgent, and tied to user impact now. The test: when it fires,
will a human do something different in the next fifteen minutes because of it? Alerts that
summarize history ("error rate was elevated yesterday") belong in reports, not pagers.
Every page links a runbook with the first three commands to run; an alert without a runbook
is a riddle delivered at the worst possible moment.

### Q53. How do I write a good SLO-based alert?

Alert on the error budget burn rate, not on raw thresholds. Burn-rate alerts catch both
fast outages and slow rot while paging rarely:

```yaml
# two windows: fast burn (page) and slow burn (page, quieter)
- alert: SLOFastBurn
  expr: slo_error_ratio_5m > 14.4 * 0.001 and slo_error_ratio_1h > 14.4 * 0.001
  labels: { severity: page }        # 14.4x burn = 30-day budget in ~2 days
- alert: SLOSlowBurn
  expr: slo_error_ratio_30m > 6 * 0.001 and slo_error_ratio_6h > 6 * 0.001
  labels: { severity: page }
```

The SLO is defined on the user journey ("checkout succeeds within 2s, 99.9% of the time"),
not on a single endpoint's CPU.

### Q54. Synthetic probes or metric alerts: which and where?

Both, with different jobs. Probes answer "does the journey work right now from the
outside," and they are the only signal that survives a logging pipeline failure, a routing
error, or a config wipe (Case 4's second lesson). Metric alerts answer "at what rate is
which thing failing." Wire the probe as the journey-level page and metrics as the
diagnostic layer beneath it:

```yaml
probes:
  - name: probe-checkout-buy
    every: 60s
    from: [region-a, region-b]
    page_on: 3 consecutive failures
    payload: sandbox credentials, idempotency key per run
```

### Q55. How do I annotate deploys on dashboards?

Publish a deploy event to the metrics system at the same time the rollout starts, and
render it as a vertical line on every tier-1 dashboard. This is the single highest-leverage
operating habit: correlation of error spikes with releases becomes a glance instead of an
investigation (Case 1's timeline leans on it twice).

```bash
shipctl deploy checkout-api --annotate "release=v2024.118.4 commit=9f2c1ab"
# the annotation becomes: deploy_event{service,release,commit} at timestamp T
# every panel overlays it; every postmortem starts with the same picture
```

### Q56. What dashboards does a service need?

Three, no more: a journey dashboard (SLO, burn rate, probe status), a RED dashboard per
endpoint, and a saturation dashboard (pools, queues, CPU, memory, disk). Dashboards beyond
that rot into wallpaper. Every panel answers a question an on-call would ask at 03:00, and
every dashboard carries the deploy annotations from Q55.

### Q57. How do I structure logs so incidents are debuggable?

Structured JSON with a shared request ID, the resource owner where applicable, and the
fields you will actually query. The log line is a query target, not prose:

```json
{"ts":"2024-03-19T14:02:12Z","level":"error","service":"checkout-api",
 "request_id":"r-88123","session_owner":"u-4471","route":"/v2/checkout/confirm",
 "error":"config_key_missing","key":"TAX_PROVIDER_URL","deploy":"v2024.118.4"}
```

Two fields earn disproportionate value: `request_id` (joins frontend, service, and logs
across services into one story) and `resource_owner` (it turns "we were accessed wrongly"
into an alertable query; see Case 10).

### Q58. What are the four golden signals in practice?

Latency (per endpoint, p95/p99, not averages), traffic (requests per second, plus volume
per feature cohort), errors (rate and type, 5xx separated from 4xx-by-design), and
saturation (the constrained resource: pool depth, queue age, CPU throttling). Map them to
your system honestly: for a queue consumer, "latency" is message age; for a batch job, it
is freshness. The signals are a checklist for what to measure, not a mandate for where to
put it.

### Q59. How do I alert on queues correctly?

Age for user impact, depth for capacity, NACK rate for consumer health (Q in Case 5):

```promql
max(queue_message_age_seconds{queue="image-resize"}) > 900      # page: users waiting
queue_depth{queue="image-resize"} > 100000                      # ticket: capacity
sum(rate(consumer_nack_total[5m])) / sum(rate(consumer_ack_total[5m])) > 0.05  # page
increase(queue_dead_letters_total[10m]) > 0                     # page: poison message
```

Depth-only alerting misses the poison loop, where age grows fast and depth barely moves.

### Q60. How do I monitor background jobs?

Heartbeats plus outcomes plus freshness. A cron exit code measures the wrapper; the work
needs its own evidence (Case 7):

```yaml
alerts:
  - absent(job_heartbeat{job="meter-rollup"} < 25h)          # stopped running
  - job_last_run_result{job="meter-rollup"} == 0             # ran and failed
  - time() - job_last_success_timestamp{job="meter-rollup"} > 93600   # stale output
```

The third alert is the one that catches the silent-empty-success failure where the job
exits 0 and produces nothing.

### Q61. What is a dead-man's switch and where do I need one?

An alert that fires when a signal stops arriving, proving the monitoring chain itself is
alive. Any pipeline that could silently stop producing data needs one: metric exporters,
scheduled jobs, probe fleets, log shippers. The pattern is a push of `job_heartbeat` on
every run and an `absent()` alert on a period slightly longer than the run interval. Case 4
is what happens without one: the renewal job failed for three weeks while everything
downstream of "attempt counter" stayed green.

### Q62. How do I monitor cost?

Treat spend as a signal with the same discipline as latency: hourly granularity on the top
spenders, anomaly alerts on multiples of trailing baseline, and a per-feature attribution
tag so a runaway flag is attributable (Case 8):

```promql
cost_hourly_usd{service="recs-inference"} > 3 * avg_over_time(cost_hourly_usd[7d])
```

Autoscaling hides cost anomalies from every health dashboard; the cost series is often the
only honest witness.

### Q63. How do I make alerts searchable and owned?

Every alert has an owner label, a runbook link, and a naming convention that includes the
service and the symptom. Ungrouped, unowned alerts are how alert rot starts; the monthly
review (Q65) deletes more than it adds. If nobody can say what to do when an alert fires,
the alert is a candidate for deletion, not for tuning.

### Q64. How do I alert on dependencies without paging on their blips?

Alert on the dependency's effect on your users, not on the dependency's health directly.
The PSP probe (Case 3) pages because it blocks checkout; a flaky internal dependency with
retries masking its errors should surface as burn rate, not as a raw error spike. Keep a
dependency dashboard for diagnosis, and keep your pager for your users.

### Q65. How often should I review alert quality?

Monthly, with three numbers: pages per shift, fraction of pages that were actionable, and
fraction of alerts that fired in the last 90 days. Delete everything that fired only in
drills or never. Alert quality review is maintenance, not ceremony; alert fatigue (Q99) is
the price of skipping it. The rubric lives in the appendix of this FAQ.

## 6. Incident response

The first-hour workflow is `workflows/deployment-workflows.md` section 8; the roles and
the blameless discipline are R-SHP-45..52. These answers are the field guide.

### Q66. What are the first ten minutes of an incident?

Acknowledge the page, declare severity, assign the three roles, and start the timeline.
Nothing else happens before those four. The declaration is cheap and reversible; skipped
declarations produce headless incidents where everyone diagnoses and nobody coordinates:

```text
T+0  acknowledge page in the incident channel
T+2  declare SEV-2, IC = me, comms = dana, tech lead = pat
T+3  timeline bot starts recording; first status post drafted
T+5  mitigation triage: is user data at risk? is there a recent deploy?
T+8  first mitigation action or first diagnostic query, whichever the tree says
```

### Q67. What roles does an incident need?

Incident commander (runs the incident, owns decisions, does not touch keyboards),
technical lead (owns diagnosis and mitigation), communications lead (status page, support,
executives). Optional: scribe for the timeline if the IC is solo, and a ops liaison for
vendor issues (Case 3). The IC must not be the person knee-deep in pg_stat_activity; role
separation is what keeps the incident from becoming six parallel solo missions.

### Q68. How do I declare severity?

From user impact and trajectory, not from how the team feels. A SEV-1 is user-facing
critical with no workaround and data or money at risk; SEV-2 is user-facing degradation or
a core path down with a workaround; SEV-3 is degraded feature or delayed processing with no
revenue impact; SEV-4 is everything that gets a ticket. When in doubt between two levels,
declare the higher one; downgrading after ten minutes costs nothing, while under-declaring
costs the first twenty minutes of an incident to a lack of authority.

### Q69. Mitigate or diagnose first?

Mitigate first, always, unless mitigation itself risks data. The rollback drill exists so
that the mitigation decision does not require the diagnosis; Case 1 rolled back without
knowing the root cause and was correct to do so. Diagnosis under an active outage is a
luxury the users are not paying for. The one exception: when mitigation is destructive or
unrehearsed, the tree in `references/release.md` stops writes first, then decides.

### Q70. What belongs in the incident timeline?

Timestamped facts, each attributable to a log or a metric: signal fired, action taken,
decision made, external communication sent. The timeline is written during the incident by
the bot or the scribe, not reconstructed afterward from memory. Postmortems live or die by
the timeline; Cases 1-10 in the incident library each carry one, and each was assembled in
the moment.

### Q71. How do I keep an incident channel productive?

One channel, declared purpose in the topic, decisions and actions posted as discrete
messages, and a standing rule: diagnosis happens in threads or in the console, findings
get posted. The IC posts periodic state summaries ("status: mitigating via rollback, next
update 14:25") so late joiners do not scroll archaeology. Everything else is social media.

### Q72. How do I communicate during an incident?

Start honest and early, even when you know little: what is broken from the user's view,
what you are doing, when the next update comes. Then keep the update promise:

```text
[19:56] We are investigating elevated checkout errors. Some purchases may fail.
        Next update by 20:10.
[20:11] Cause identified with our payment provider; we have switched to a backup
        and purchases are succeeding. Some earlier attempts need retry; we will
        confirm all attempted orders shortly. Next update by 20:40.
[20:41] All systems normal. All 1,143 affected payment attempts are being
        processed; customers will receive confirmation emails tonight.
```

No speculation about causes you have not verified; "we are investigating" is a complete
sentence.

### Q73. When do I escalate?

On a timer, not on pride. If the technical lead has no mitigation hypothesis within fifteen
minutes of declaration, or the first mitigation did not change the user-facing signal, pull
in the service owner and the next expertise tier (DBA, platform, vendor). Case 4's outage
was extended by hours because escalation waited for business hours; a standing rule "if
unmitigated 30 minutes after declaration, page the service owner" removes the judgment
call from 03:00.

### Q74. How do I handle a data-integrity incident?

Stop the writes first; a paused feature is recoverable, a corrupting one is not. Then
bound the damage: which tables, which window, how many rows. Only then repair, with dry-runs
and reconciliation counts at every step (Q50, Case 7). The comms plan changes too: data
integrity often implies user-visible statements about what was and was not affected, and
legal may join the incident for anything touching customer data.

### Q75. What closes an incident?

User-facing signals back at baseline, verification checklist run (probe, error rate,
latency, queues), residual work inventoried as tickets (backfills, repairs, vendor claims),
and a postmortem scheduled with a named author. Incidents stay "mitigated, monitoring" until
the checklist is green; they close when the follow-up work has owners. The gap between
mitigated and closed is where forgotten backfills live.

### Q76. What do I do about the on-call engineer's adrenaline dump?

Debrief the human, not just the system: a fifteen-minute conversation the next day, no
blame, covering what the page felt like and what the runbook should have said. Runbooks
improve from lived incidents, and on-call engineers burn out from incidents that end in
silence. The postmortem covers the system; the debrief covers the person. Both are part of
response.

## 7. Postmortems

A postmortem is the incident converted into prevention. The one-page template is in
`references/release.md`; the fully worked versions are Cases 1-10 in
`examples/incident-postmortem-library.md`; the obligations are R-SHP-53..57.

### Q77. What makes a postmortem blameless?

Every sentence that assigns fault names a system, a process, or a gap, never a person. The
test: would the author be comfortable reading the document aloud with the person who
pressed the button in the room? Blamelessness is not leniency; it is precision. "The
engineer forgot the config check" is vague and personal; "the pipeline allowed a config
contract change to ship without an inventory check" is a finding you can fix.

### Q78. What sections must a postmortem have?

Summary, impact, trigger and root cause, what went well, what went poorly, and action items
with owners and dates. The five-section core fits on one page; attachments (timeline,
metrics, screenshots) live behind it. A postmortem longer than two pages usually means the
action items are hiding inside the prose:

```markdown
## Summary        (5 lines: what happened, detection, duration, resolution)
## Impact         (counts, money, confidence level)
## Trigger and root cause
## What went well (3-5 bullets; this section teaches what to keep)
## What went poorly (3-5 bullets; each maps to an action item)
## Action items   (table: ID, action, owner, due date, prevent/detect/mitigate)
```

### Q79. How do I quantify impact honestly?

Count from logs and metrics, state the confidence level, and include the recovery numbers
(attempts recovered, revenue saved), not only the loss numbers. "Approximately 3,100
failed checkouts, est. $46.8k delayed GMV, 91% recovered, confidence high for counts and
medium for the estimate" is honest impact. "Huge outage, lost millions" is a feeling.
Postmortems that inflate impact get ignored; postmortems with precise, sourced numbers get
their action items funded.

### Q80. What makes a good action item?

One action, one owner, one date, one type (prevent, detect, mitigate, process). "Improve
testing" is not an action item; "extend the promotion smoke suite to a sandbox checkout
purchase, QA, due 2024-04-12" is. The strongest postmortems have at least one detect item
(monitoring that would have caught it) alongside the prevent items, because prevention
fails silently and detection is what survives.

### Q81. How do I get action items actually finished?

They go into the same tracking system as feature work, with the same review cadence, and
the postmortem review includes an action-item status sweep: every open item older than its
due date gets escalated or re-dated with a reason. The failure mode is that action items
are tracked in the postmortem document itself, where nobody works; the document is not a
ticket system. Case 10's actions lived in an epic with a weekly sweep and were all closed
in six weeks.

### Q82. When do we skip a postmortem?

Never for anything that paged a human, but the depth varies. A SEV-4 or a drill gets a
three-line "mini-mortem" in the release log; a SEV-2 or anything with data impact gets the
full document and a review meeting. Skipping because "the fix was obvious" is how obvious
fixes get re-broken by the next obvious change; obviousness is a property of the fix, not
of the causes.

### Q83. How do I run the review meeting?

Thirty minutes, the author has circulated the draft 24 hours ahead, and the agenda is fixed:
read summary and impact, walk the timeline, separate root cause from contributing factors,
grade against the rubric, assign owners and dates to action items, close with "what would
have made this a non-event." The author talks for the first ten minutes; the reviewers
disagree for the next twenty; the meeting ends when every action item has a name next to it.

### Q84. How do I grade the postmortem itself?

Against the rubric: timeline reconstructed from evidence, impact quantified with confidence,
root cause is a system gap, contributing factors listed independently, action items typed
and owned, blameless language throughout, and a monitoring hindsight section. Six of seven
is a good postmortem; a missing monitoring hindsight section is the most common gap, and
the most expensive, because it is the section that produces the next alert.

### Q85. How do I handle an incident where a person clearly made the mistake?

The mistake becomes a question about the system: what allowed the mistake to reach
production, what would have caught it, and what makes the same mistake class impossible or
loud next time. People who make honest mistakes inside reasonable systems are evidence of
design debt, not of negligence. If the review cannot articulate the system gap, the review
is not finished; "be more careful" is not an action item, it is a resignation letter from
the process.

## 8. Communication

Templates live in the appendix at the end of this FAQ. Rules R-SHP-58..60 own the norms:
communicate early, honestly, and on a promised cadence.

### Q86. What do I tell users during an outage?

What they can observe, what you are doing, and when to expect the next update. Nothing
about internal names, nothing speculative about causes, no promises about compensation
until legal has spoken. The first update is the hardest and matters most; silence during an
outage generates more support volume than the outage itself:

```text
[20:04] Some customers cannot complete purchases right now. We identified the
        problem and are working on it. Next update by 20:20. (status page + email)
```

### Q87. How do I write status page updates?

Short, factual, dated, with a next-update promise kept every time. The status page is a
service with an SLO of its own: updates every 15-30 minutes during a SEV-1/2, and a
closing update that states what happened, what was affected, and what changed afterward.

### Q88. How do I brief executives?

Impact, duration, cause (once verified), customer response, and the action items, in five
sentences, in business language, with the money stated. Executives do not need the lock
queue mechanics; they need to know whether to call customers and what to promise them.
Bring the same numbers as the postmortem: a briefing that contradicts the postmortem later
destroys trust in both.

### Q89. What goes in a public post-incident disclosure?

Timeline (public view), impact (honest, quantified), cause (plain language), what was fixed,
what changed structurally, and, for security incidents, the disclosure timeline including
the researcher's role. Case 10's disclosure pattern is the model: specific, non-speculative,
and strong enough to survive a journalist reading it aloud.

### Q90. How do I prepare support before a release?

The day before: walkthrough of the change, the two macros (expected behavior, known issue),
the escalation path with names, and the incident channel to watch. During the release
window, a comms lead posts to the support channel at each milestone so the macros do not go
stale. Support is your first detection network; unbriefed, it is your first misinformation
network.

### Q91. How do I talk to a vendor during their outage?

Open a ticket immediately with timestamps, error samples, and request IDs, and ask for a
direct update cadence; meanwhile, record their status page in your timeline. Case 3's
team got 40 minutes of useful ambiguity resolved by asking "is this your regional gateway"
with request IDs attached. Vendor communication is an incident role (the comms lead or
ops liaison), not everyone's side quest.

## 9. Troubleshooting

The questions on-call actually asks. Each answer names the signal to look at first, because
troubleshooting without a first signal is just guessing with extra steps.

### Q92. Pipeline stages pass on retry. How do I fix the flake?

Classify before fixing: infrastructure flake (runner OOM, network), ordering flake
(shared state between tests), timing flake (sleep-based waits), or environment flake
(missing service). The evidence lives in the retry diff: what changed between the failed
run and the green one:

```bash
# capture the failed run's artifacts, diff against the green run
ci logs --run 8412 --job test > failed.log
ci logs --run 8412 --retry --job test > green.log
diff failed.log green.log | head -40
# sleep-based waits show up as timing differences; replace sleeps with condition waits
```

Then quarantine with expiry (Q23) only after classification, and never merge the same flake
twice without a fix ticket.

### Q93. Pipelines got slow. Where does the time go?

Instrument stage durations first; almost every "slow pipeline" is one or two stages, and
the ranking is knowable in one day:

```yaml
# emit per-stage duration metrics; alert on p95 PR-pipeline time > 15m
metrics:
  stage_duration_seconds{pipeline, stage}
```

The usual suspects in order: uncached dependency installs (Q24), a test suite with no
parallelization, integration tests on the PR path that belong post-merge (Q16), and
artifact builds without layer caching. Fix the top stage, then re-measure; do not
parallelize blindly, because fan-out multiplies flake surface.

### Q94. Staging and prod behave differently for the same artifact. What drifts?

Five places, checked in order: config (keys and values, Q08), data volume and shape,
dependency versions (including the database engine minor version), infrastructure
(region sizes, pools, replicas), and the artifact itself (verify by digest, Q15). The
parity check that catches most drift is a weekly job diffing the config contract and the
dependency manifests between environments:

```bash
shipctl diff env staging prod --what config-keys,dependency-versions
# exit 1 on any difference not present in the allowlist file
```

Case 1 in the incident library is the config-key version of this answer.

### Q95. Alerts fire constantly and nobody reads them anymore. What now?

Alert fatigue is a backlog problem, not a willpower problem. Spend one sprint doing the
monthly review (Q65) retroactively: classify every alert from the last 90 days as page /
ticket / delete by the actionable-urgent-user-impact test, then delete or demote the rest.
Target state: every page has a runbook, pages per shift under five, and a standing rule
that any new alert arrives with its runbook link or does not arrive at all.

### Q96. How do I run an on-call handoff that actually transfers context?

Fifteen minutes, asynchronous-first: a written handoff note (open incidents, flapping
alerts, pending deploys, vendor issues) plus a synchronous call for anything active. The
note is the artifact; the call is the question session:

```text
# handoff template, filled before the call
Open incidents: INC-1118 monitoring (recs volume normalized 02:00)
Flapping: psp-latency page fired 2x last night, both during PSP vendor blips
Pending deploys: checkout v2024.120.1 awaiting Friday window criteria
Watch list: queue image-resize age trending up since consumer canary
```

The incoming engineer acknowledges in writing; an unacknowledged handoff is a handoff to
nobody. Case 4's dead PagerDuty service was discoverable in minutes with a handoff note
that listed routing.

### Q97. Deploy hangs waiting for readiness. What is it waiting for?

Read the pod events, not the deploy tool's log. The three usual answers: the readiness
probe endpoint fails (check it by hand inside the pod), the dependency it probes is slow or
down, or the image pulls are backing up:

```bash
kubectl describe pod checkout-api-7d9f4 | sed -n '/Events:/,$p'
kubectl exec checkout-api-7d9f4 -- curl -s localhost:8080/healthz/ready -w '\n%{http_code}\n'
# if 503: read the response body; readiness probes should say WHY they fail
```

A readiness probe that returns a bare 503 is an anti-pattern; make it return the failing
dependency. That one change turns an hour of hangs into a five-second diagnosis.

### Q98. Dashboards are green but users report errors. Where is the blind spot?

The blind spot is between what you measure and what users experience, and it is usually one
of: a path not instrumented (only the new API is monitored, the legacy path still serves
traffic), a client-side failure (errors happen in the browser or SDK, never reaching your
gateway), a segment filter (dashboard shows region-a, users are in region-b), or a probe
that checks the wrong thing (200 on an error page). Fix the probe to assert content, not
status:

```yaml
probe:
  assert_response_contains: "Order confirmed"   # a 200 error page fails this
  assert_json_path: "$.status == 'ok'"
```

Case 4's TLS failure produced no server-side 5xx at all: the requests never arrived.
Client-side monitoring or external probes are the only coverage for that class.

### Q99. Queue backlog grows right after every deploy. Normal or a bug?

Compare drain rate against enqueue rate first; growth is only bad when drain fails to
track enqueue. Then check consumer health signals in order: NACK ratio, processing
latency per message, restart count of consumers, and the oldest message age. A deploy that
doubles per-message processing time shows up as backlog age hours before it shows up in
user complaints:

```promql
rate(queue_messages_processed[5m]) / rate(queue_messages_enqueued[5m]) < 1
# drain losing to enqueue: capacity problem or slow-path regression
consumer_message_process_seconds p50 by (version)   # compare canary vs stable version
```

A version-labeled comparison is the fastest triage: if the new version's p50 is 3x the old,
you have your answer and your rollback decision in one query.

### Q100. It fails in prod but never locally. What differs?

Everything, and the differences are checkable: data volume and shape, config and secrets
(load-bearing differences), concurrency (local is one user; prod is thousands), resource
limits (memory caps, connection pool sizes, file descriptor limits), clock and timezone
behavior, and traffic composition (legacy clients, bot traffic, retry storms). The cheapest
discriminator is a prod-shaped reproduction: run the failing request with prod's request
ID in a canary pod with verbose logging, rather than trying to recreate prod on a laptop.

### Q101. Two alerts always fire together. Is something wrong with my alerting?

Usually the alerts measure one cause at two heights: a symptom (user latency) and a
mechanism (database CPU) that chain. Collapse them into one page with the mechanism in the
payload, or explicitly suppress the downstream alert when the upstream one is firing. Alert
pairs that always co-fire are unpaginated correlation knowledge; encode it:

```yaml
inhibit_rules:
  - source: { alert: DbCpuSaturated }
    target: { alert: ApiLatencyHigh }
    equal: [service]      # the latency page carries the db context in its annotation
```

### Q102. Alerts arrive minutes after the incident starts. Is my metrics pipeline lagging?

Measure the pipeline's own lag and alert on it; a monitoring stack that cannot see its own
delay is blind to the class of problems where it matters most:

```promql
# exporter push lag and rule evaluation delay
metrics_pipeline_lag_seconds > 60          # ticket: investigate ingestion
alert_evaluation_lag_seconds > 30          # page: pages will be late, on-call should know
```

The durable fixes are evaluating rules close to the data source, using recording rules for
expensive queries, and keeping one external probe (Q54) that bypasses the pipeline
entirely, so the fastest signal never depends on the slowest component.

### Q103. Someone changed prod config outside the pipeline. How do I find and stop it?

Find it with drift detection: a scheduled job diffs live state against the declared state
and reports every difference with a timestamp. Stop it by making the pipeline the only
writable path (CI applies, humans review), which works once the drift detector makes
console edits visible within fifteen minutes:

```bash
shipctl diff live --against git/main --what config,infra
# output: resource, expected, actual, last_modified_by, last_modified_at
```

The postmortem rule from Case 9 applies: "skipped" and "manual" are states that require an
acknowledgment, not lines in a log nobody reads.

### Q104. My canary never shows a difference. Are the gates too loose?

Gates compare a 5% cohort against a 95% control; a small regression is statistically
invisible at that split. Check three things: gate sensitivity (is the threshold wider than
the effect you care about?), bake duration (five minutes of a 5% cohort may see a handful
of relevant events), and the metric itself (aggregate p99 can hide a per-segment failure;
slice by the dimension the change touches):

```promql
# per-cohort, per-segment error ratio rather than global p99
sum by (flag_cohort, client_version) (rate(http_requests_total{code=~"5.."}[10m]))
  / sum by (flag_cohort, client_version) (rate(http_requests_total[10m]))
```

If the change is genuinely invisible, that is a finding too: the canary is telling you the
release has no measurable effect, which is worth knowing before you ship it at 100%.

### Q105. Pods restart in a loop during deploys. What is flapping?

Liveness probes failing under startup load is the classic: the pod boots, liveness fires
before caches and pools are warm, kubelet restarts it, repeat. Separate the two probes
honestly (Q32) and give slow starters a startup probe with a generous budget:

```yaml
startupProbe:
  httpGet: { path: /healthz/live, port: 8080 }
  failureThreshold: 30        # 30 x 10s = 5 minutes to become alive
  periodSeconds: 10
livenessProbe:
  httpGet: { path: /healthz/live, port: 8080 }
  periodSeconds: 10
```

If pods still flap after a clean startup budget, the crash is real and the previous
container's logs are the evidence, not the deploy tool's output.

### Q106. The incident floods logs and drowns the signal I need. How do I fight it?

Sample the noise, not the signal: error logs from the failing path stay at 100%, healthy
path logs drop to 1% during incidents, and the query starts from a request ID taken from
the probe or a user report rather than from a full-text search. Durable fix: rate-limit
identical error messages per key so one repeated failure emits once per minute with a
count:

```json
{"ts":"...","level":"error","msg":"config_key_missing","key":"TAX_PROVIDER_URL",
 "dedup_count":3142,"dedup_window_s":60,"sample_request_id":"r-88123"}
```

The `dedup_count` plus one sample request ID answers "how big and where" without three
million lines of noise.

### Q107. Everything is red and nothing changed. What now?

Work the ladder in order: verify from outside (probes and a manual request) that the
problem is real; check the last-deploy annotation window anyway (deploys are not the only
change: config, secrets, certs, DNS, and infra also "deploy"); check dependency dashboards
for external changes; check certificate and DNS sanity (`openssl s_client`, `dig`); check
for a background job that stopped (heartbeats, Q61). "Nothing changed" almost always means
"nothing I monitor changed," and the monitor that would have caught it goes into the
postmortem as a detect action item.

## 10. Appendix A: copy-paste templates

The templates below are the working documents referenced by the answers above. Every field
is filled with a fictional worked example so the shape is concrete; replace the values, keep
the structure. The appendix does not replace the rules in `rules/release-rule-catalog.md`;
it is the paperwork those rules produce.

### 10.1 Release log and go/no-go record

```text
RELEASE LOG - checkout-api v2024.118.4
Release captain: Pat Rivera          Decision owner: Pat Rivera (fallback: on-call SRE)
Window: Tue 2024-03-19 13:30-15:00   Comms lead: Dana Cho
Change summary: config loader v2 (fail-fast on missing keys); referral tag on receipts
Rollback: shipctl release rollback checkout-api --to previous (drilled 2024-03-05, 4m)

GO/NO-GO CRITERIA (written 2024-03-15, before the window):
ABORT if: checkout 5xx > 5% for 5m | p99 > 1.5x baseline for 10m | any SEV-2 attributed
          to this release | canary error ratio > 2x cohort for 10m
GO requires: CI green on 9f2c1ab | perf report pass (3 scenarios) | probe-checkout-buy
          green in staging | support briefed 2024-03-18 | security gate passed (SEC-3341)

EVIDENCE: ci/run/41827 | perf/2024-03-18-checkout | drill/log/2024-03-05 | macro/REL-1184
DECISION: GO at 13:58, by Pat Rivera. Recorded in #releases and here.
POST-RELEASE REVIEW scheduled 2024-03-26 14:00.
```

### 10.2 Pre-release readiness checklist (verifiable lines only)

```text
[ ] CI green on the release commit                       evidence: ci/run/41827
[ ] Perf within SLO, warm + cold + degraded scenarios    evidence: perf/2024-03-18
[ ] Security gate passed or exceptions documented        evidence: SEC-3341
[ ] Monitoring live for the change: dashboards + paging  evidence: grafana/checkout-1184
[ ] Alerts wired to runbooks, page-reach verified        evidence: pd/shakedown/2024-03-12
[ ] Rollback drilled this cycle, timed                   evidence: drill/log/2024-03-05
[ ] Migrations expand-only this release                  evidence: r-2411 plan
[ ] Support briefed, macros published                    evidence: macro/REL-1184
[ ] Status page play ready (draft first update written)  evidence: draft/rel-1184.txt
[ ] Go/no-go criteria + decision owner recorded          evidence: this log
```

A checkbox without evidence links is a hope, not a check.

### 10.3 Incident declaration and timeline starter

```text
INCIDENT DECLARED - INC-2024-0317 - SEV-2 - 14:08:20
IC: Pat Rivera (declared)          Tech lead: Sam Ortiz
Comms: Dana Cho                    Scribe: timeline bot (auto) + Sam
Channel: #inc-0317                 Status page: updated 14:12 (draft A.4.1 used)

TIMELINE (append as facts are verified; each line needs a source)
14:02:10  deploy v2024.118.4 completes rollout              [shipctl event log]
14:02:11  first 500 on /v2/checkout/preview                 [gateway log]
14:06:32  probe-checkout-buy fails 3x, page sent            [probe history]
...
NEXT STATUS UPDATE DUE: 14:25
MITIGATION PLAN: rollback (criteria met) -> verify checklist -> residual queue check
```

The declaration block is filled before any diagnosis. It takes two minutes and it is what
makes the rest of the incident coordinated instead of crowded.

### 10.4 Status page update set (first, mid, closing)

```text
FIRST (within 10 minutes of declaration):
We are investigating errors affecting checkout. Some purchases may fail.
Our team is working on it. Next update by 20:10.

MID (every 15-30 min, promise kept):
The issue is with our payment provider's regional service. We have routed
purchases through a backup provider; most purchases now succeed. Attempts
made between 19:40 and 20:03 may need a retry, and we are confirming every
affected order automatically. Next update by 20:40.

CLOSING:
All systems are normal as of 20:41. Cause: payment provider regional
outage 19:40-20:39. Impact: 22 minutes of failed purchases; all 1,143
affected attempts are being processed and confirmed. Follow-up: we are
reviewing our dependency handling; details in our incident report this week.
```

### 10.5 Support briefing note (sent the day before release)

```text
RELEASE BRIEF - checkout-api v2024.118.4 - ships Tue 13:30-15:00
WHAT USERS SEE: referral codes appear on receipts; nothing else changes.
KNOWN ISSUES: none at publish; this note is updated if the window changes.
MACRO 1 (expected behavior): receipts show referral tags automatically; no
  action needed by customers.
MACRO 2 (known issue, if used): "We are aware of an issue with checkout and
  our engineering team is on it. Your order attempts are logged and we will
  confirm each one. No action needed."
ESCALATION: #inc-<date> (IC Pat Rivera); page path: support -> ops -> page.
RELEASE CHANNEL: #releases (watch 13:30-15:00; updates at each milestone).
```

### 10.6 One-page postmortem skeleton

```markdown
# Postmortem INC-XXXX-NNNN: <one-line what happened>
Date / Author / Reviewers / Status (epic link). Blameless by policy.

## Summary            (5 lines: what, detected by, duration, resolved how)
## Impact             (counts, money, users, confidence level)
## Trigger and root cause   (trigger = what started it; cause = system gap)
## What went well     (3-5 bullets)
## What went poorly   (3-5 bullets; each maps to an action)
## Action items       (ID | action | owner | due | prevent/detect/mitigate)
## Lessons            (3-5, written to be quoted in a year)
```

Full worked examples: Cases 1-10 in `examples/incident-postmortem-library.md`.

### 10.7 On-call handoff note

```text
HANDOFF 2024-11-21 09:00 - outgoing: Pat Rivera - incoming: Lee Adams
Open incidents: INC-1118 monitoring; recs volume normalized 2024-11-20 02:00;
  cost projection back to baseline by 2024-11-20 12:00; epic SHIP-901 open.
Flapping: psp-latency page fired 2x overnight, both during vendor blips;
  suppressed pairs to SLAFastBurn until their incident closes.
Pending deploys: checkout v2024.120.1 approved, awaiting Friday window criteria.
Watch list: image-resize oldest-message-age trending up since consumer canary
  (90m now; drain rate healthy; escalate to image team if age > 120m).
Runbook updates from this week: added "poll interval sanity" query (SHIP-903).
ACKNOWLEDGED BY: Lee Adams 09:07 (written ack required).
```

### 10.8 Action item tracker conventions

```text
ID format: SHIP-NNNN (reliability) / SEC-NNNN (security) / PR-NNNN (controls)
Required fields: action | owner (person, not team) | due date | type
Types: prevent (stop recurrence), detect (page earlier next time),
       mitigate (shorten recovery), process (decision or cadence change)
Sweep: weekly ops review; any item past due escalates or re-dates with a reason
Closure: requires evidence link (merged PR, dashboard URL, drill log), not a
         comment saying "done"
```

### 10.9 Alert creation request rubric (every new alert answers these)

```text
1. User impact:   what does a user experience when this fires?      (required)
2. Action:        what will the responder do in the next 15 minutes? (required)
3. Runbook:       link with the first three commands.                (required)
4. Threshold:     why this threshold and not 2x or half of it?       (required)
5. Test:          which drill or replay proved it fires and reaches a human?
6. Tier:          page, ticket, or dashboard-only? Justify if page.
7. Expiry:        when will we re-review it? (default: 6 months)
Alerts arriving without 1-4 are returned to the author. "Nice to know"
fails the rubric by definition; that is what dashboards are for.
```

### 10.10 Severity matrix

```text
SEV-1  Critical, user-facing, no workaround, data/money at risk.
       Page on-call + IC immediately. Status page within 10 minutes.
       Exec brief within 60 minutes. Postmortem mandatory.
SEV-2  User-facing degradation, core path impaired, workaround exists.
       Page on-call. Status page within 20 minutes. Postmortem mandatory.
SEV-3  Feature degraded or delayed processing, no revenue impact.
       Ticket + same-day review. Mini-mortem or full postmortem at IC discretion.
SEV-4  Internal-only, no user impact. Ticket. Reviewed in weekly ops.
Ambiguous between two levels: declare the higher. Downgrading costs nothing.
```

## 11. Appendix B: cheat sheets and quick index

Commands and queries an on-call actually runs, organized by the incident class where they
earn their keep. All hostnames, IDs, and numbers are fictional examples. The index at the
end maps symptoms to the Q&A that answers them.

### 11.1 Verification and diagnosis commands

```bash
# Is the service reachable, and who is serving?
curl -sS -o /dev/null -w '%{http_code} %{time_total}s\n' https://api.example.com/healthz
dig +short api.example.com                      # what resolves, from your vantage
dig +norec api.example.com @ns1.provider.example  # what the authority says

# TLS sanity (expiry, chain, hostname match)
echo | openssl s_client -connect api.example.com:443 -servername api.example.com 2>/dev/null \
  | openssl x509 -noout -dates -subject -issuer

# DNS diagnostics ladder (Case 9)
for r in 1.1.1.1 8.8.8.8 9.9.9.9 208.67.222.222; do
  echo "-- $r"; dig +short www.example.com @"$r"; done
dig +trace www.example.com | tail -20
```

```bash
# Pod-level triage (Q97, Q105)
kubectl get pods -l app=checkout-api -o wide
kubectl describe pod checkout-api-7d9f4 | sed -n '/Events:/,$p'
kubectl exec checkout-api-7d9f4 -- curl -s localhost:8080/healthz/ready -w '\n%{http_code}\n'
kubectl logs checkout-api-7d9f4 --previous | tail -50   # why the last one died
kubectl top pods -l app=checkout-api                    # throttling suspicion

# Fleet state during a rolling deploy
kubectl rollout status deploy/checkout-api --timeout=5m
kubectl get deploy checkout-api -o jsonpath='{.status.readyReplicas} of {.spec.replicas} ready'
```

```bash
# PostgreSQL lock and session triage (Case 2)
psql -At -c "SELECT pid, now()-query_start AS wait, wait_event_type, left(query,60)
  FROM pg_stat_activity WHERE state <> 'idle' ORDER BY wait DESC NULLS LAST LIMIT 10;"
psql -At -c "SELECT count(*) FROM pg_stat_activity WHERE wait_event_type='Lock';"
psql -At -c "SELECT pg_cancel_backend(<pid>);"      # stop the reader politely
psql -At -c "SELECT pg_terminate_backend(<pid>);"   # stop the lock holder
```

```bash
# Redis and cache triage (Case 6)
redis-cli --scan --pattern 'page:*' | wc -l                 # key population
redis-cli info stats | grep -E 'keyspace_hits|keyspace_misses'
redis-cli ttl page:us-nyc                                   # is the TTL uniform?
redis-cli --lru-test 100000                                 # rough evictions sanity
```

```bash
# Queue triage (Case 5, Q99)
queuectl depth image-resize                    # messages waiting
queuectl age image-resize --oldest             # seconds of the oldest unacked
queuectl nack-rate image-resize --window 5m    # consumer health signal
queuectl dead-letter list --limit 20           # poison messages quarantined
```

```bash
# Rollback and release actions (drilled, not improvised)
shipctl release list checkout-api --limit 5
shipctl release rollback checkout-api --to v2024.118.3
shipctl verify checkout-api --env prod          # post-deploy checklist (Q25)
flags set smart-recs-v2.enabled=false --reason "INC-1118" --actor "ic"
```

### 11.2 PromQL fragments for the incidents in the library

```promql
# 5xx ratio per service (Cases 1, 3)
sum by (service) (rate(http_requests_total{code=~"5.."}[2m]))
  / sum by (service) (rate(http_requests_total[2m]))

# p99 latency (the SLO input)
histogram_quantile(0.99,
  sum by (le, service) (rate(http_request_duration_seconds_bucket[5m])))

# New-error-signature-after-deploy (Case 1)
changes(sum(rate(http_requests_total{code=~"5.."}[5m]))[10m:]) > 0
  and changes(deploys_total[15m]) > 0

# Retry amplification against a dependency (Case 3)
sum(rate(psp_calls_total{kind="retry"}[2m])) / sum(rate(psp_calls_total[2m]))

# Lock wait on the primary (Case 2)
max(pg_lock_longest_wait_seconds) > 30

# Cache miss stampede detector (Case 6)
sum by (cache) (rate(cache_requests_total{result="miss"}[2m]))
  / sum by (cache) (rate(cache_requests_total[2m]))

# Per-key recompute fan-out: the herd itself
sum by (key) (rate(db_queries_total{query_group="weather_page"}[1m])) > 3

# Queue age, depth, NACK, DLQ (Case 5)
max(queue_message_age_seconds{queue="image-resize"}) > 900
queue_depth{queue="image-resize"} > 100000
sum(rate(consumer_nack_total[5m])) / sum(rate(consumer_ack_total[5m])) > 0.05
increase(queue_dead_letters_total[10m]) > 0

# Job freshness, heartbeat, outcome (Case 7)
time() - job_last_success_timestamp{job="meter-rollup"} > 93600
absent(job_heartbeat{job="meter-rollup"} < 25h)
job_last_run_result{job="meter-rollup"} == 0

# Per-flag cohort volume anomaly (Case 8)
sum by (flag_cohort) (rate(recs_requests_total[5m]))
  / avg_over_time(sum by (flag_cohort) (rate(recs_requests_total[5m]))[24h:5m]) > 3

# Ownership-aware access anomaly and canary record (Case 10)
sum by (session) (rate(http_requests_total{owner_match="false"}[10m])) > 0.5
http_requests_total{resource_owner="honeypot-7", session_owner!~"honeypot-7"} > 0

# Certificate expiry (Case 4)
min(ctl_cert_expiry_timestamp) - time() < 14 * 86400

# DNS probe matrix (Case 9)
probe_success{probe="dns-www"} == 0

# Cost anomaly (Case 8)
cost_hourly_usd{service="recs-inference"} > 3 * avg_over_time(cost_hourly_usd[7d])

# Monitoring pipeline self-monitoring (Q102)
metrics_pipeline_lag_seconds > 60
```

### 11.3 Symptom-to-answer index

| Symptom | Start here | Answer |
| --- | --- | --- |
| Pipeline passes on retry | Retry diff, classify the flake | Q92 |
| Pipeline is slow | Per-stage duration metrics | Q93 |
| Staging and prod differ | Config/dependency parity diff | Q94 |
| Nobody reads pages anymore | Retroactive alert review | Q95 |
| Shift change loses context | Written handoff note | Q96 |
| Deploy hangs on readiness | Pod events, probe body | Q97 |
| Users see errors, dashboards green | Uninstrumented path, client-side, segment | Q98 |
| Backlog grows after deploy | Drain vs enqueue, version-labeled p50 | Q99 |
| Fails in prod only | Data, config, concurrency, limits | Q100 |
| Two alerts always pair | Inhibit rules, one page with context | Q101 |
| Alerts arrive late | Pipeline lag self-monitoring | Q102 |
| Config changed outside pipeline | Drift diff, pipeline-only writes | Q103 |
| Canary shows no difference | Sensitivity, bake, segmentation | Q104 |
| Pods flap during deploy | Startup vs liveness probe split | Q105 |
| Logs drown during incidents | Dedup with count, sample request ID | Q106 |
| Everything red, nothing changed | Outside-in ladder, cert/DNS, heartbeats | Q107 |

### 11.4 Anti-pattern quick list

| Anti-pattern | Why it fails | Do instead |
| --- | --- | --- |
| Rebuilding artifacts per stage | Staging and prod silently differ | Build once, promote by digest (Q15) |
| Untested rollback plan | 03:00 discovers the truth | Monthly timed drill (Q44) |
| Depth-only queue alerts | Poison loops age fast, grow depth slowly | Age + depth + NACK (Q59) |
| Exit code as job health | Wrapper succeeded, work did not | Heartbeat + outcome + freshness (Q60) |
| Silent exception handling | Nine days of empty success | Fail loudly, alert on absence (Q100 in Case 7) |
| Flag payloads without schema | Unit mismatch ships at 100% | Units in names, range validation (Q30) |
| Alerts without runbooks | Riddles at the worst time | Rubric in Appendix A.9 |
| Liveness probing dependencies | Deploys cascade into restart storms | Dumb liveness, honest readiness (Q32) |
| 100% rollouts | Every cohort is the blast radius | Canary with volume gates (Q29) |
| Consensus decisions in incidents | Nobody aborts | Named decision owner (Q45) |
| Diagnosing before mitigating | Outage length equals curiosity length | Mitigate first, diagnose after (Q69) |
| Blame in postmortems | People hide mistakes next time | System-gap language (Q77) |

### 11.5 Where this FAQ ends and the other files begin

- Normative obligations with verification: `rules/release-rule-catalog.md` (R-SHP-01..60)
- Full incident walkthroughs with timelines and postmortem documents:
  `examples/incident-postmortem-library.md`
- Numbered operational runs (CI setup, canary, migration release, first hour, postmortem):
  `workflows/deployment-workflows.md`
- Rollback decision tree, flag patterns, expand/contract, one-page template:
  `references/release.md`
- The long pre-launch sweep: `checklists/103-production-readiness-checklist.md`
- Control library (PR-018 load testing, PR-025 dead letter queues, PR-035 structured logs,
  PR-044 kill switches, PR-066 CI/CD, PR-073 IaC): `references/production-readiness-controls-part-01.md`
  through part-08
- Tool-by-tool source research (Prometheus, Grafana, Sentry, OpenTelemetry, Terraform,
  Ansible, Compose, Kubernetes, Actions runner): `sources/devops-repos.md`
- Skill cards and activation contexts: `workflows/devops-and-reliability-skills.md`

When this FAQ and a rule disagree, the rule wins. When a rule and user safety disagree,
user safety wins, and the deviation gets written down where the next person can find it.

## 12. Appendix C: drill scripts

Every drill referenced above, as a timed run with pass criteria. Drills are rehearsals, not
ceremonies: each one produces a log with durations, and a drill without a log did not
happen. The monthly cadence and the rotation live in the SRE team calendar; the drill
commander role rotates so that the whole rotation can execute the drill, not just watch it.

### 12.1 Monthly rollback drill (staging, 20-minute timebox)

```text
GOAL: prove that rolling back the service takes minutes and verifies clean.
SCENARIO (rotate monthly): plain artifact | pending migration | flag half-enabled |
degraded dependency during rollback.

STEPS
1. Deploy the previous-but-one artifact to staging via the normal pipeline.   (5m)
2. Confirm the target version healthy: probe green, error rate baseline.      (2m)
3. Declare "drill rollback": start the clock, run
     shipctl release rollback <service> --to previous                          (1m)
4. Run the post-rollback verification checklist from the runbook:
     probe green, 5xx baseline, latency baseline, queue depth flat,
     no schema incompatibility, annotation written.                            (4m)
5. Redeploy the newer artifact to restore the staging baseline.                (3m)
6. Write the drill log: decision-to-verified duration, anything that surprised
   the operator, and one improvement to the runbook.                           (5m)

PASS CRITERIA
- decision-to-verified-healthy under 10 minutes for tier-1 services
- checklist executed from the runbook, not from memory
- every surprise becomes a runbook or pipeline ticket before the next drill
```

### 12.2 Page-reaches-a-human shakedown (monthly, 10 minutes)

```text
GOAL: prove that every paging alert path delivers to a live human.

STEPS
1. For each PagerDuty (or equivalent) service: trigger one synthetic alert
   through the real alert rule (not a test event) against a probe target
   that only exists for this drill.
2. The on-call acknowledges within 5 minutes, or the escalation chain fires.
3. Verify the payload: alert text, runbook link, and service name are all
   correct and current.
4. Audit for dead routes: services with no active rotation, schedules whose
   members left the team, and email routes to lists that no longer exist.
5. Log results in the alert-routing register.

PASS CRITERIA
- 100% of paging rules delivered and acknowledged inside 5 minutes
- zero pages to retired services or decommissioned lists
- routing changes from org moves recorded the same week they happen
```

### 12.3 Dependency failover game day (quarterly, 60-minute timebox)

```text
GOAL: prove the fallback path for each critical external dependency works
under load, and that the breaker behaves as configured.

STEPS
1. Pick one dependency (rotate: PSP, email provider, search API, maps API).
2. In staging, inject failures: 100% timeouts for 2 minutes, then 503s at
   30% for 5 minutes, then full outage for 10 minutes.
3. Verify: breaker opens at the configured ratio, fails fast (<100ms),
   thread pools stay under 80%, fallback route activates via flag.
4. Load-test the fallback path at 2x expected traffic for 10 minutes.
5. Restore; verify breaker half-open probes admit traffic gradually.
6. Log: open threshold observed vs configured, fail-fast latency, fallback
   capacity ceiling, any manual steps that should have been automatic.

PASS CRITERIA
- breaker opened within 90 seconds of threshold breach in every scenario
- zero requests held longer than the configured timeout budget
- fallback path served 2x traffic within latency SLO
- every manual step found becomes an automation ticket with an owner
```

### 12.4 Cold-path performance drill (before any caching or TTL change)

```text
GOAL: prove the service survives an empty cache with production-shaped traffic.

STEPS
1. Stand up staging with production-shaped data volume (order of magnitude).
2. Flush the cache completely; disable the warming job.
3. Run the traffic model: 200 virtual users, 10 minutes, real journey mix.
4. Record: p50/p95/p99, database CPU, pool saturation, miss ratio.
5. Repeat with the warming job on and TTLs jittered (compare the curves).
6. Repeat a third time with the primary dependency degraded 800ms.

PASS CRITERIA
- p95 within SLO in all three scenarios (warm, cold, cold + degraded)
- miss ratio peaks under 50% with coalescing on
- database CPU under 80% in every scenario
- results attached to the release log before the change ships
```

### 12.5 Alert quality review (monthly, 45-minute agenda)

```text
AGENDA
1. Pull the numbers: pages per shift, actionable fraction, fired-in-90-days
   fraction per alert.                                                    (5m)
2. Delete: alerts that never fired, or fired only in drills, or whose
   action no longer exists.                                               (10m)
3. Demote: pages that fail the actionable-urgent-user-impact test become
   tickets or dashboard panels.                                           (10m)
4. Fix: top 3 noisiest alerts get thresholds re-derived from data, and
   their runbooks updated.                                                (10m)
5. Add: new alert requests against the Appendix A.9 rubric.               (5m)
6. Confirm the alert inventory has owners and expiry dates.               (5m)

PASS CRITERIA
- pages per shift trending under 5; actionable fraction over 80%
- every alert has an owner, a runbook link, and a review date
- the deletions list is longer than the additions list most months
```

### 12.6 Quarterly incident tabletop (90 minutes, no laptops)

```text
GOAL: rehearse coordination, not commands. Use a scenario the team has
never had; rotate the cast so the IC role is practiced broadly.

SCENARIOS (rotate quarterly)
- certificate expiry on a public API (Case 4 shape)
- data-integrity bug writing wrong values for days (Case 7 shape)
- security disclosure arriving by email during peak traffic (Case 10 shape)
- regional dependency outage during a release window (Case 3 shape)

STEPS
1. Facilitator presents the scenario in stages; the team talks, nobody types.
2. Stage 1: first 10 minutes. Who declares? What severity? Who does what?
3. Stage 2: first mitigation decision. What does the tree say? What is
   blocked, and who is called?
4. Stage 3: communication. Draft the first status update and the executive
   brief out loud.
5. Stage 4: closure. What makes the incident "mitigated" versus "closed"?
   What does the postmortem skeleton look like?
6. Debrief: gaps in runbooks, roles, and decision authority; each becomes
   a ticket.

PASS CRITERIA
- every stage produced a decision with a named owner inside the timebox
- at least two runbook gaps found, ticketed, and fixed before the next drill
- people who have never been IC during a real incident practiced the role
```

### 12.7 DNS migration rehearsal (before any provider or zone change)

```text
GOAL: prove the new zone serves everything the old zone serves, before
delegation moves.

STEPS
1. Export the expected record inventory from version control.
2. Import into the new provider in a sandbox zone; run the diff job:
   missing, extra, and changed-TTL records must all be explained or fixed.
3. Check record-type equivalences explicitly (ALIAS/ANAME/CNAME flattening)
   against the new provider's documented behavior; note every mapping used.
4. Query the sandbox zone for every public hostname from 5+ public resolvers.
5. Lower TTLs on the live zone 24-48 hours before the cutover window.
6. Write the rollback card: who reverts delegation, how, and by when.

PASS CRITERIA
- zone diff is empty or every difference has a written justification
- every public hostname resolves correctly from the sandbox zone
- TTLs lowered and confirmed before the window
- rollback card names a person, a command, and a deadline
```

### 12.8 Drill log conventions

```text
Every drill produces one log line in the drill register:
date | drill | service | scenario | duration | surprises | tickets created
Metrics reviewed monthly:
- rollback decision-to-verified time (trend, per service tier)
- page-delivery success rate (target 100%)
- breaker open latency vs configured threshold
- cold-path p95 (per service)
Surprises are the product of drills: a drill with zero surprises either
went perfectly (rare) or was not observed closely enough (common).
```

## 13. Appendix D: runbook and calendar templates

### 13.1 Release-week calendar (T-7 to T+1)

```text
T-7  Scope frozen. Acceptance criteria written. Perf and security evidence
     scheduled. Flag plan drafted (rollout stages, kill switches).
T-5  Migrations reviewed: expand-only confirmed for release N; lock budgets
     set in the migration wrapper; backfill scripts dry-run in staging.
T-3  Support brief sent (Appendix A.5). Status page draft written. Macros
     published. Monitoring for the change live in staging with paging rules.
T-2  Perf evidence attached to the release log (warm, cold, degraded).
     Security gate closed or exceptions documented. Rollback drill run and
     timed for this change class.
T-1  Go/no-go checklist circulated. Decision owner confirmed and reachable.
     On-call briefed on the window and the abort criteria.
T-0  Window opens. Evidence review (10m). Decision recorded. Canary or
     staged rollout begins. Post-deploy verification job runs. Window closes.
T+1  Post-release review (30m): signals vs criteria, follow-up tickets,
     postmortem scheduled if the abort criteria fired at any point.
```

The calendar is what turns "ready by Thursday" from a hope into a schedule. Every T-line
has an owner; a calendar without owners is a countdown, not a plan.

### 13.2 Service runbook template (the page links here)

```markdown
# Runbook: checkout-api

## What this service does
Handles preview, tax, and confirm for purchases. Revenue path. SLO: 99.9%
of successful checkouts within 2 seconds. Owner: checkout team
(#checkout-oncall, lead: Pat Rivera, backup: Sam Ortiz).

## Architecture in 5 lines
API pods (24) -> PostgreSQL (primary + 2 replicas) via PgBouncer
-> Redis cache (page + session) -> PSP (primary, secondary failover by flag)
Queue: payment-forward (recoveries only). Deploys: shipctl, immutable digests.

## When a page fires
1. Confirm from outside: curl healthz, check probe status.
2. Check the deploy annotation: did a release land in the last 60 minutes?
3. If yes and abort criteria met: rollback (command below), then diagnose.
4. If no: dependency triage order: DB locks -> PSP -> Redis -> queue age.

## Commands
Rollback: shipctl release rollback checkout-api --to previous
Verify:   shipctl verify checkout-api --env prod
Flags:    flags list --service checkout-api   (kill switches: psp_route, breaker)

## Known failure modes
- Config key drift after secret-store changes (Case 1): check required-keys job.
- PSP regional outage (Case 3): breaker + secondary route; see game day report.
- Migration lock queue (Case 2): pg_stat_activity ladder; never kill the API first.

## Escalation
Unmitigated at 30m: page checkout team lead. 60m: page platform on-call.
Data integrity suspected: IC + DBA + stop writes before any repair.
```

### 13.3 Incident channel operating rules (posted at declaration)

```text
#inc-YYYYMMDD operating rules
- This channel is for decisions, actions, and status. Diagnosis happens in
  threads or consoles; findings are posted here.
- IC posts a state summary every 15 minutes: status, owner, next checkpoint.
- One mitigation action at a time, announced before it is taken.
- No root-cause debate while the signal is red; hypotheses go in the thread.
- Timeline bot records facts; humans correct it, they do not replace it.
- Comms lead owns status page and support channel; nobody else posts there.
- end-of-incident: checklist run, residuals ticketed, postmortem scheduled.
```

### 13.4 Glossary of terms used in this FAQ

```text
Abort criteria      Pre-written, automatic conditions that end a rollout.
Artifact            The immutable, versioned output of a build (digest-addressed).
Blameless           Postmortem language that names systems and gaps, not people.
Burn rate           Speed of SLO error budget consumption; basis for paging.
Canary              Small traffic cohort receiving the new version under gates.
Control cohort      Traffic slice used as the comparison baseline for canaries.
Contract test       CI check that a producer's schema satisfies its consumers.
Dead-man's switch   Alert that fires when an expected signal stops arriving.
Deny-by-default     Authorization enforced by the framework; routes opt in.
Drain               Graceful termination: stop accepting, finish in-flight work.
Expand/contract     Schema change pattern: add, backfill, switch, drop.
Flag plan           Staged exposure plan for a feature flag with kill switches.
Golden signals      Latency, traffic, errors, saturation.
Heartbeat           Periodic proof from a job that it ran; feeds absent() alerts.
Kill switch         Flag that disables a feature without a deploy (PR-044).
Lock budget         lock_timeout set on DDL so ALTERs cannot wait forever.
Mini-mortem         Three-line postmortem record for low-severity incidents.
Page-reach test     Monthly proof that a page lands on a live human.
Poison message      Message that fails repeatedly and requeues forever.
Progressive delivery Measured, gated, reversible steps from commit to users.
Reconciliation      Count/compare check between raw and derived data.
RED                 Rate, errors, duration per endpoint.
Rollback drill      Timed rehearsal of rollback in staging, monthly.
SLO                 Service level objective on a user journey, not a machine.
Smoke test          Critical-journey check against the deployed environment.
Timeline            Timestamped, sourced incident record written live.
```

### 13.5 Final note

Ninety questions, ten incidents, sixty rules, and eleven appendix artifacts all point at
the same small set of habits: decide before the window, build once, roll out in gated
steps, rehearse recovery, measure what users feel, communicate on a promised cadence, and
convert every surprise into an owned ticket. The FAQ is a shortcut; the habits are the
skill. When a situation is not covered here, `rules/release-rule-catalog.md` is the
authority, and `examples/incident-postmortem-library.md` is the worked precedent.

## 14. Appendix E: first-hour scripts for common pages

Six page classes cover most first hours. Each script assumes the declaration block
(Appendix A.3) is already filled and the timeline is running. The scripts reference the
Q&A above for the reasoning; this appendix is the order of operations.

### 14.1 Page class: error-rate spike on a revenue path

```text
1. Outside-in check: probe green? curl the endpoint yourself.
2. Deploy annotation: release in the last 60 minutes?
   -> criteria met? ROLLBACK (Q41), then verify (Q25), then diagnose.
3. No deploy? Dependency triage: DB locks (Case 2 ladder) -> PSP -> Redis
   -> queue age. The runbook names the order; do not improvise it.
4. Comms: first status update within 10 minutes of declaration (A.4.1).
5. At 15 minutes without a hypothesis: escalate on the timer (Q73).
```

### 14.2 Page class: latency regression, errors still low

```text
1. Slice p99 by endpoint and by version label (canary vs stable).
2. Version delta in one cohort? That is the deploy; gate or roll back.
3. No version delta? Check saturation signals in order: pool depth, queue
   age, CPU throttling, replica lag.
4. Check cache hit ratio before anything else if caching exists (Case 6).
5. If mitigation is not obvious: protect the SLO by shedding load from the
   least critical endpoint while diagnosis continues.
```

### 14.3 Page class: queue backlog growing

```text
1. Drain vs enqueue ratio (Q99). If drain >= enqueue, it is a capacity note,
   not an incident.
2. NACK ratio next: over 5% is a consumer bug class (Case 5).
3. Version-labeled processing latency: new consumer slow? Roll back the
   consumer; the queue preserved the work.
4. Poison messages suspected: check dead-letter list; if no DLQ exists,
   quarantine by requeue-exclusion before the loop ages everything.
5. Recovery plan in writing before scaling consumers: drain rate, ETA,
   checkpoint every 15 minutes.
```

### 14.4 Page class: database lock or saturation

```text
1. pg_stat_activity ladder (Appendix B.1): who holds, who waits, how long.
2. Migration session in the wait chain? Cancel the migration first; the
   ALTER never wrote anything if it is still waiting on its lock.
3. Long reporting query? Cancel it; it is recreatable, the outage is not.
4. Do not terminate API sessions to free the pool while the lock holder
   lives; the queue rebuilds instantly.
5. After recovery: migration metrics and lock-wait paging already exist
   (Case 2); confirm they fired, else file the detect item.
```

### 14.5 Page class: dependency outage (external vendor)

```text
1. Confirm it is them: dependency probe, their status page, one ticket with
   request IDs attached (Q91).
2. Enable the breaker; verify fail-fast latency, not just that it flipped.
3. Fallback route or queue-and-forward if it exists (Q in Case 3); shadow
   test before shifting unless it is already load-tested.
4. Record their timeline in your timeline; it becomes the postmortem's
   external evidence.
5. Recovery: half-open probes, gradual shift back, forward queue drained
   with idempotency verification before closing.
```

### 14.6 Page class: suspected security event or disclosure

```text
1. Route to the security on-call; do not triage in the general channel.
2. Preserve evidence before mitigating: logs, access ranges, timestamps
   (Case 10 built the exposure audit on preserved gateway logs).
3. Mitigate with deny-by-default enforcement and a canary gate; a fix that
   403s everyone is a second incident.
4. Quantify exposure before any external statement; audit first, comms
   second (Q74, Q89).
5. Legal and comms join for anything touching customer data; the 72-hour
   clocks start at confirmation, not at notification.
```

### 14.7 How to use the scripts without becoming them

The scripts are ladders, not laws: they encode the first moves that worked in the incidents
in `examples/incident-postmortem-library.md`. When the evidence contradicts the ladder, the
evidence wins and the script gets corrected in the postmortem. A first-hour script that has
never been edited after a real incident is a script nobody is actually reading.
