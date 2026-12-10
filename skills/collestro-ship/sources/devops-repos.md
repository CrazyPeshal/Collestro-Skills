# DevOps and Observability Repos: Reference Sources for the Collestro Ship Skill

This file is a research source for the Collestro ship skill, not a rulebook. It
summarizes what nine widely used DevOps and observability repositories publish
about themselves, and it distills the practices a ship task can borrow when it
plans a release, wires up monitoring, ships an immutable versioned artifact,
watches user impact, and rolls back when the numbers say so.

Two kinds of statements appear here, and they are labeled:

- Repo-derived statements come from the fetched repository README or from
  repository metadata visible on the github.com page (the About description,
  the license shown in the sidebar). They are quoted or closely paraphrased
  and never go beyond what the fetched text supports.
- Standard-knowledge statements are common public practice taken from official
  documentation sites, long community use, and widely published example files.
  They are never attributed to a repository with wording like "the repo says"
  unless the fetched text actually says it.

No star counts, fork counts, popularity claims, or benchmark numbers appear in
this file. Popularity is not evidence. A ship task should reach for a tool
because its published practice fits the task, not because it is fashionable.

## Table of contents

- [1. How to read this file](#1-how-to-read-this-file)
- [2. docker/compose](#2-dockercompose)
- [3. kubernetes/kubernetes](#3-kuberneteskubernetes)
- [4. hashicorp/terraform](#4-hashicorpterraform)
- [5. ansible/ansible](#5-ansibleansible)
- [6. prometheus/prometheus](#6-prometheusprometheus)
- [7. grafana/grafana](#7-grafanagrafana)
- [8. getsentry/sentry](#8-getsentrysentry)
- [9. open-telemetry/opentelemetry-collector](#9-open-telemetryopentelemetry-collector)
- [10. actions/runner](#10-actionsrunner)
- [11. Platform decision guide and monitoring stack wiring](#11-platform-decision-guide-and-monitoring-stack-wiring)
- [12. Status table](#12-status-table)
- [13. What was not verified](#13-what-was-not-verified)

## 1. How to read this file

### 1.1 Status legend

| Status | Meaning |
| --- | --- |
| fetched | The repository's README on its default branch and its github.com page metadata were fetched on 2026-12-07 and used in the corresponding section. |
| unavailable | Neither the github.com page nor raw README content could be retrieved; the section would carry a status line only. |

All nine repositories in this pack have status `fetched`. No section in this
file is a stub.

### 1.2 Method

- For each repository, the github.com project page was fetched first to
  capture the About description and the license shown in the page sidebar;
  the README.md on the default branch (main, or master where that is the
  default) was then fetched from raw.githubusercontent.com.
- Fetch date: 2026-12-07. Quotes are verbatim from the default branch as of
  that date; branches read were main for docker/compose, hashicorp/terraform,
  prometheus/prometheus, grafana/grafana, open-telemetry/
  opentelemetry-collector, and actions/runner, and master for
  kubernetes/kubernetes, ansible/ansible, and getsentry/sentry.
- Long documentation sites (kubernetes.io, developer.hashicorp.com,
  docs.ansible.com, prometheus.io/docs, grafana.com/docs, docs.sentry.io,
  opentelemetry.io, docs.github.com) were NOT fetched. Statements that depend
  on those sites are labeled standard knowledge, not repo-derived.
- The GitHub REST API was rate-limited during the fetch window, so repository
  metadata comes from the github.com page and README text rather than from
  api.github.com JSON. That limitation is recorded again in section 13.

### 1.3 Labeling conventions used in every section

- "Repo-derived:" the fact is visible in the fetched README or page metadata.
- "Standard knowledge:" the fact is common public practice; the repository
  neither states nor endorses it in the fetched text.
- Code in section N.3 is annotated example material assembled from standard
  public knowledge (compose files, Kubernetes manifests, HCL, alert rules,
  workflow YAML). It is written for this file; it is not copied out of the
  repositories and it is not guaranteed to run without adjustment.
- No section silently upgrades a standard-knowledge statement into a
  repo-derived one. When attribution is uncertain, the weaker label wins.

### 1.4 How the sections map to a Collestro ship task

- N.1 gives the vocabulary and the honest scope of each tool.
- N.2 collects published conventions and configuration contracts; they become
  checkable preconditions in a ship task.
- N.3 gives copyable patterns with good and bad variants plus annotations.
- N.4 maps the tool to the ship principles this skill cares about: monitoring
  and rollback ready before release, immutable versioned artifacts, alert
  quality tied to user impact, and blameless evidence.
- N.5 says when to reach for the tool in a ship task and when not to.
- N.6 lists verification commands and the mistakes that recur in practice.

## 2. docker/compose

- Repository: https://github.com/docker/compose
- Status: fetched (github.com page metadata plus README.md on main, 2026-12-07)
- License (page sidebar): Apache-2.0 license
- About description: "Define and run multi-container applications with Docker"

### 2.1 What it is (repo-derived facts only)

Repo-derived facts from the fetched README:

- "Docker Compose is a tool for running multi-container applications on Docker
  defined using the Compose file format."
- "A Compose file is used to define how one or more containers that make up
  your application are configured."
- Once a Compose file exists, you "can create and start your application with
  a single command: `docker compose up`."
- The file format is the Compose Specification, linked from the README via
  compose-spec.io.
- Installation story from the README: Compose is included in Docker Desktop
  for Windows and macOS; on Linux, binaries come from the repository's
  release page and install as a Docker CLI plugin into
  `$HOME/.docker/cli-plugins` or one of the system-wide cli-plugins
  directories.
- The README documents a three-step quick start: (1) define the app
  environment with a Dockerfile "so it can be reproduced anywhere"; (2)
  define the services that make up the app in `compose.yaml` "so they can be
  run together in an isolated environment"; (3) run `docker compose up` and
  "Compose will start and run your entire app".
- The README's example file has two services: `web`, built from the current
  directory, publishing port 5000 and bind-mounting the source directory,
  and `redis`, pulled as an image.
- A "Legacy" section says the Python implementation of Compose remains on the
  `v1` branch, which marks the current Go implementation as the maintained
  path.
- A note about Docker Swarm says Swarm "used to rely on the legacy compose
  file format but did not adopt the compose specification", so some current
  Compose features are not accessible to Swarm users.
- Repository process facts: the README links a CONTRIBUTING.md and a templated
  issue tracker, and the page shows CI, Codecov, and OpenSSF Scorecard
  badges; a pkg.go.dev badge points at the Go module v5 import path.

Standard knowledge framing (not attributed to the repo): Compose is the
default way Docker users describe a local, single-host, multi-container
environment as code. It serves developer workflows and test environments; it
is not a cluster scheduler, and the fetched README does not claim it is.

### 2.2 What it enforces (conventions and configuration contracts)

The fetched text establishes the file-plus-command contract. The bullets
below add documented, standard Compose semantics a ship task can rely on:

- One declarative file per project. Service topology, networks, volumes, and
  build contexts live in `compose.yaml`, not in shell scripts or wiki pages.
- Each service is defined by `image:` or `build:`; using both builds locally
  and tags the result, which keeps local runs on a concrete artifact.
- Startup order is declared with `depends_on`; readiness is declared with
  `healthcheck` blocks. Documented standard behavior allows
  `depends_on` with `condition: service_healthy`, so a dependent service
  does not start until its dependency reports healthy.
- `docker compose up --wait` (documented standard behavior) waits for
  services and their health checks before returning, which makes it a usable
  local release gate.
- Optional services are grouped under `profiles`; services without a profile
  always run, so the core stack stays reproducible while debug add-ons stay
  opt-in.
- Environment is layered: shell values override `.env` values next to the
  compose file, and `${VAR:-default}` interpolation is supported. Secrets
  belong in the environment or in `secrets:`, not in committed files.
- Project identity: the project name defaults to the directory name and can
  be overridden, which namespaces containers, networks, and volumes so that
  two checkouts do not collide.
- Inside the project network, services reach each other by service name as a
  DNS name; publishing ports to the host is for humans and external tools,
  not for service-to-service traffic.
- The quick start's insistence on a Dockerfile for the app environment
  enforces reproducibility: the image is defined in the repository, not
  hand-built on a laptop.
- Resource limits and restart policies are part of the service contract
  (standard documented behavior), so a local stack can approximate how a
  service behaves under a memory ceiling.

### 2.3 Patterns worth copying

Good: a local integration stack that doubles as a release smoke test
(standard knowledge, annotated):

```yaml
# compose.yaml -- good example (standard knowledge, annotated)
services:
  api:
    build:
      context: .
      dockerfile: Dockerfile
    image: acme/api:1.4.2            # pin a version; never rely on latest
    environment:
      DATABASE_URL: postgres://postgres:postgres@db:5432/acme
      SENTRY_RELEASE: "1.4.2"        # release id matches the image tag
    depends_on:
      db:
        condition: service_healthy   # boot after the DB accepts queries
    healthcheck:
      test: ["CMD", "wget", "-qO-", "http://localhost:8080/healthz"]
      interval: 10s
      timeout: 3s
      retries: 3
    restart: unless-stopped
    ports:
      - "8080:8080"
  db:
    image: postgres:16.4-alpine      # pin dependencies too, not just apps
    environment:
      POSTGRES_PASSWORD: postgres
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      retries: 10
volumes:
  pgdata:
```

Bad: the anti-patterns that break local reproducibility and rollback
(standard knowledge, annotated):

```yaml
# docker-compose.yml -- bad example (standard knowledge, annotated)
services:
  api:
    image: acme/api:latest          # floating tag: today's latest is not
                                    # yesterday's latest; rollback is a guess
    ports:
      - "8080"                      # random host port; scripts cannot find it
    environment:
      - SENTRY_DSN=https://real-secret@o0.ingest.sentry.io/1234
                                    # real DSN committed; rotate and move it
                                    # out of the file into the environment
    depends_on:
      - db                          # starts when the db container starts,
                                    # not when it accepts connections
  db:
    image: postgres                 # unpinned major version; a silent
    # no healthcheck                # upgrade can break schema assumptions
```

Annotations (standard knowledge):

- `condition: service_healthy` converts "container exists" into "service is
  usable"; without it, boot-order races produce flaky first-run failures.
- Pinning `image:` tags turns the compose file into a deployable contract:
  the same tag can be promoted between environments and rolled back to.
- Healthchecks are what `docker compose up --wait` consumes; an unhealthy
  service should fail the gate at startup, not fail an assertion five
  minutes later.
- A committed secret is an incident even when the repository is private;
  treat the bad example's DSN line as an automatic review blocker.

### 2.4 Laws and principles it embodies

- Environment as code: the whole local system is one reviewed file in the
  repository. That is the blameless-evidence principle at local scale: after
  an incident, the stack that reproduces the failure is in git, not in
  someone's terminal history.
- Reproducibility first: the README's quick start puts the Dockerfile before
  the compose file, which is the immutable-versioned-artifact principle at
  the smallest scale: build an image once, run the same tag everywhere.
- Readiness before traffic: healthchecks plus
  `depends_on: condition: service_healthy` embody "monitoring ready before
  release": a stack that cannot say it is healthy cannot be declared up.
- Explicit dependencies over implicit timing: the dependency graph is
  declared, not guessed with sleeps.
- Namespaced isolation: project names keep experiments from contaminating
  each other, the same principle that keeps a canary pool separate from the
  stable pool in production.

### 2.5 How to apply it in a Collestro ship task

Reach for Compose when the ship task involves:

- bringing up a multi-service local environment to smoke-test a release
  branch before merge;
- validating a new image tag end to end (app plus database plus cache) with
  `docker compose up -d --wait` followed by a request against the health
  endpoint;
- hosting the local monitoring stack wiring from section 11: Prometheus,
  Grafana, the OpenTelemetry collector, and an app configured to emit
  telemetry.

Do not reach for Compose when:

- the deployment target is Kubernetes; simulating the release in Compose does
  not prove probe behavior, resource ceilings, or rollout semantics (see
  section 11.1 for the decision table);
- the task needs multi-host scheduling, cross-host service discovery, or
  production-grade secret management;
- someone proposes running production traffic on it; Compose is a local and
  CI-level tool in standard practice, and the fetched README does not claim
  cluster duties.

Concrete wiring for a ship task:

1. `docker compose config -q` validates the merged file before commit.
2. `docker compose build --pull` and then `docker compose up -d --wait` act
   as the local gate; the command exits nonzero if a healthcheck never
   passes.
3. `docker compose ps` and `docker compose logs --tail=100` are the evidence
   captured into the release notes.

### 2.6 Verification and common mistakes

Verification checklist (standard knowledge):

- `docker compose config` prints the merged, interpolated model; use it to
  catch typos and broken interpolation before runtime.
- `docker compose ps` should show every service running and healthy; script
  the check instead of eyeballing it.
- Force a healthcheck failure locally (point the check at a dead endpoint)
  and confirm that `--wait` actually blocks; a gate that has never fired is
  decoration.

Common mistakes:

- Relying on `image: latest` and losing the ability to roll back to a known
  tag.
- Using `restart: always` to mask crash loops instead of fixing the cause;
  restart counts are invisible to most dashboards.
- Publishing every port to the host "for debugging", then shipping that file,
  which turns debug surfaces into attack surfaces.
- Committing real DSNs, passwords, or API keys into the compose file instead
  of using environment indirection.
- Assuming service-name DNS works across separate compose projects; it does
  not without an explicitly shared external network.
- Treating bare `depends_on` as readiness; without conditions it is only
  start order.

## 3. kubernetes/kubernetes

- Repository: https://github.com/kubernetes/kubernetes
- Status: fetched (github.com page metadata plus README.md on master,
  2026-12-07)
- License (page sidebar): Apache-2.0 license
- About description: "Production-Grade Container Scheduling and Management"

### 3.1 What it is (repo-derived facts only)

Repo-derived facts from the fetched README:

- "Kubernetes, also known as K8s, is an open source system for managing
  containerized applications across multiple hosts. It provides basic
  mechanisms for the deployment, maintenance, and scaling of applications."
- The project "builds upon a decade and a half of experience at Google
  running production workloads at scale using a system called Borg, combined
  with best-of-breed ideas and practices from the community."
- "Kubernetes is hosted by the Cloud Native Computing Foundation (CNCF)."
- Usage and support path: the README points to kubernetes.io for
  documentation and to a troubleshooting guide for support.
- A hard boundary stated in the README: "Use of the `k8s.io/kubernetes`
  module or `k8s.io/kubernetes/...` packages as libraries is not supported";
  the supported path is the list of published components under staging.
- Development path: the community repository hosts build-from-source and
  contribution information; the README shows two immediate build options,
  plain `make` with a Go environment and `make quick-release` with a Docker
  environment.
- Governance: the README describes a framework of principles, values,
  policies and processes, points to the Kubernetes Community repository, and
  names the Steering Committee (via the kubernetes/steering repo) as the
  oversight body.
- Release and feature tracking: the README says the Kubernetes Enhancements
  repo (kubernetes/enhancements) "provides information about Kubernetes
  releases, as well as feature tracking and backlogs".
- Community process: a public calendar of community meetings, adopter case
  studies on kubernetes.io, and a CII Best Practices badge on the README.
- The default branch is master; the README is fetched from it.

Standard knowledge framing (not attributed to the repo): Kubernetes is a
declarative control-loop system. You declare desired state as API objects;
controllers watch and reconcile actual state toward it. Pods, Deployments,
Services, ConfigMaps, and Secrets are the everyday vocabulary; kubectl is the
declarative client over the API.

### 3.2 What it enforces (conventions and configuration contracts)

The fetched text establishes the project's scope and boundaries. The bullets
below add documented, standard API semantics a ship task can rely on:

- Desired-state manifests are the contract: every workload change is an
  object with apiVersion, kind, metadata, and spec, applied through the API;
  imperative hot-fixes on live objects are the documented anti-pattern.
- Readiness is gated by probes: readinessProbe controls whether a pod
  receives traffic, livenessProbe restarts a wedged container, and
  startupProbe covers slow boots (documented standard behavior).
- Rollouts are controller-managed: a Deployment's rollingUpdate strategy
  (maxUnavailable, maxSurge) and revisionHistoryLimit govern how new Replica
  Sets replace old ones and how far back `kubectl rollout undo` can reach.
- Capacity is declared: resource requests and limits feed scheduling and
  quality-of-service classes; pods without requests are best-effort and get
  evicted first.
- Configuration and images are separated: ConfigMaps and Secrets carry
  environment and file configuration; images stay immutable and versioned.
- Access is enforced by RBAC: service accounts, roles, and bindings are part
  of the manifest surface, not an afterthought.
- The README's library boundary enforces an architectural rule: consume
  Kubernetes through its published components and APIs, not by importing the
  monolith module.
- The README's governance and enhancements links enforce a process rule:
  features and releases are tracked publicly, with dates and backlogs
  visible, which is what lets a ship task pin against a specific Kubernetes
  feature level instead of folklore.

### 3.3 Patterns worth copying

Good: a release-shaped Deployment manifest (standard knowledge, annotated):

```yaml
# deployment.yaml -- good example (standard knowledge, annotated)
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
  labels:
    app: api
    app.kubernetes.io/version: "1.4.2"
spec:
  replicas: 3
  revisionHistoryLimit: 5        # keep revisions so rollback stays possible
  strategy:
    rollingUpdate:
      maxUnavailable: 0          # never drop below full capacity
      maxSurge: 1                # add one new pod before removing old ones
  selector:
    matchLabels:
      app: api                   # must match template labels exactly
  template:
    metadata:
      labels:
        app: api
        app.kubernetes.io/version: "1.4.2"
    spec:
      containers:
        - name: api
          image: registry.example.com/acme/api:1.4.2   # immutable tag
          ports:
            - containerPort: 8080
          readinessProbe:        # gate traffic on real readiness
            httpGet:
              path: /healthz
              port: 8080
            initialDelaySeconds: 2
            periodSeconds: 5
          livenessProbe:         # restart on wedge
            httpGet:
              path: /livez
              port: 8080
            periodSeconds: 10
          startupProbe:          # protect slow boots from liveness kills
            httpGet:
              path: /livez
              port: 8080
            failureThreshold: 30
            periodSeconds: 2
          resources:
            requests:
              cpu: 100m
              memory: 128Mi
            limits:
              memory: 512Mi
```

Rollback wiring that pairs with the manifest (standard knowledge):

```text
kubectl rollout status  deployment/api --timeout=120s   # gate the release
kubectl rollout history deployment/api                  # evidence: revisions
kubectl rollout undo    deployment/api --to-revision=3  # rollback path
```

Bad: the release that cannot be monitored or rolled back (standard
knowledge, annotated):

```yaml
# bad-example.yaml (standard knowledge, annotated)
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 1
  revisionHistoryLimit: 0        # no old ReplicaSets: rollout undo is
                                 # impossible, rollback becomes archaeology
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      containers:
        - name: api
          image: acme/api:latest          # floating tag; three replicas may
                                          # run three different builds
          # no readinessProbe:            # pod counts as ready the instant
          #                               # the process starts, before the
          #                               # app can serve
          # no livenessProbe:             # wedged processes accumulate
          # no resources:                 # best-effort pod; first evicted,
          #                               # neighbors feel it as flapping
```

Annotations (standard knowledge):

- Probes are the smallest unit of "monitoring tied to user impact": readiness
  decides whether users can be hurt, liveness decides whether the platform
  intervenes.
- revisionHistoryLimit is the rollback budget; zero is a promise that you
  will never need to undo.
- Pinning the image tag and stamping the version label lets dashboards and
  issue trackers correlate impact with the exact build.

### 3.4 Laws and principles it embodies

- Desired state over procedure: the cluster converges toward declared state,
  which is the same mental model as declaring a release's monitoring and
  rollback plan before shipping instead of improvising during an incident.
- Self-healing is a control loop, not a runbook: controllers reconcile
  continuously; a ship task should assume the same posture (checks that keep
  firing, not one-time verifications).
- Immutable versioned artifacts: images are referenced by tag and digest, and
  ReplicaSets freeze pod templates per revision; rollback is
  re-instantiating a previous immutable revision, not patching a live system.
- Readiness gates blast radius: maxUnavailable zero plus readiness probes
  means a bad build cannot take more capacity than it proves it can serve.
- Public process as evidence: the README's links to governance, enhancements,
  and community process embody decisions recorded in public, reviewable
  places, which is the blameless-evidence habit applied to a whole project.

### 3.5 How to apply it in a Collestro ship task

Reach for Kubernetes when:

- the deployment target is a cluster and the task must express rollout
  strategy, probes, resources, and rollback as reviewed manifests;
- the task requires wiring monitoring for a cluster workload ( scrape
  annotations, pod labels that Prometheus or the OTel collector will select);
- the task's rollback story must be mechanical: `kubectl rollout undo` with
  evidence from `rollout history`.

Do not reach for Kubernetes when:

- the task is a local two-service development environment; a compose file is
  simpler and honest about its scope;
- the cluster is not actually available for verification; dry-run against a
  fictitious cluster proves nothing;
- the team has no operator; an unmaintained cluster is a liability the ship
  task would be amplifying.

Concrete wiring for a ship task:

1. `kubectl apply --dry-run=server -f deployment.yaml` (or `kubectl diff`)
   validates against the real API before changing anything.
2. Ship the manifest with probes and resources in the same pull request as
   the code; a manifest that only appears during a release is unaudited.
3. Gate the release on `kubectl rollout status` returning success, and record
   the revision number as the rollback pointer.

### 3.6 Verification and common mistakes

Verification checklist (standard knowledge):

- `kubectl apply --dry-run=server` catches schema and selector errors against
  the target API version, not just against local YAML parsing.
- `kubectl get endpoints <service>` after rollout proves the ready pods are
  actually wired into the Service; readiness without endpoints is a silent
  outage.
- Exercise rollback in a staging namespace: `rollout undo` to the previous
  revision and watch readiness recover; document the observed recovery time.

Common mistakes:

- No readinessProbe, so traffic arrives during boot and the release "breaks
  nothing" only because users never got served.
- LivenessProbe without startupProbe on a slow-starting app, producing a
  crash loop the platform itself causes.
- revisionHistoryLimit set to zero, which quietly deletes the rollback path.
- Selector labels that drift from template labels, producing Deployments
  that own zero pods.
- Image tags of `latest` in cluster manifests, which defeats both cache
  consistency and rollback evidence.
- Hand-editing live objects with `kubectl edit` during an incident and never
  back-porting the change into the manifest, so the next apply reverts the
  fix.
## 4. hashicorp/terraform

- Repository: https://github.com/hashicorp/terraform
- Status: fetched (github.com page metadata plus README.md on main, 2026-12-07)
- License (README, verbatim link text): "Business Source License 1.1"
- About description: "Terraform enables you to safely and predictably create,
  change, and improve infrastructure. It is a source-available tool that
  codifies APIs into declarative configuration files that can be shared..."

### 4.1 What it is (repo-derived facts only)

Repo-derived facts from the fetched README:

- "Terraform is a tool for building, changing, and versioning infrastructure
  safely and efficiently. Terraform can manage existing and popular service
  providers as well as custom in-house solutions."
- The README lists four key features, quoted here in compressed form:
  - "Infrastructure as Code": infrastructure is described with a
    high-level configuration syntax, so "a blueprint of your datacenter" is
    versioned and treated like any other code and can be shared and reused.
  - "Execution Plans": a "planning" step "generates an execution plan"
    showing "what Terraform will do when you call apply", which "lets you
    avoid any surprises".
  - "Resource Graph": Terraform "builds a graph of all your resources" and
    "parallelizes the creation and modification of any non-dependent
    resources", giving operators "insight into dependencies".
  - "Change Automation": complex changesets can be applied "with minimal
    human interaction" because the plan and the graph make the change order
    explicit.
- Architecture boundary: "This repository contains only Terraform core, which
  includes the command line interface and the main graph engine. Providers
  are implemented as plugins, and Terraform can automatically download
  providers that are published on the Terraform Registry."
- The README points to developer.hashicorp.com for documentation and
  tutorials, and to a certification exam path.
- Process: a contributing guide (.github/CONTRIBUTING.md) and a bug triage
  guide (BUGPROCESS.md) are linked from the README.
- The license section of the README names Business Source License 1.1.

Standard knowledge framing (not attributed to the repo): configuration is
written in HCL; the daily loop is write, `terraform init`, `terraform plan`,
review, `terraform apply`; state files record what Terraform believes the
world looks like; modules package reusable resource groups; backends store
state remotely.

### 4.2 What it enforces (conventions and configuration contracts)

The fetched text establishes plan-then-apply as the product's philosophy. The
bullets below add documented, standard workflow rules a ship task can rely on:

- Plans precede changes: a reviewed `terraform plan` output is the contract
  between author and reviewer; apply without a fresh plan is the documented
  anti-pattern of the ecosystem.
- Versions are pinned: a `required_version` constraint in the terraform
  block and version constraints on providers (with the generated
  `.terraform.lock.hcl` lockfile committed) make a configuration reproducible
  (standard documented behavior).
- State is remote and locked: backends with locking (standard documented
  behavior) prevent two applies from racing; state files never belong in git
  because they can contain secrets.
- Modules are the reuse unit: inputs as variables, behavior as resources,
  promises as outputs; consumers pin module sources to versions or commits.
- Formatting and validation are mechanical: `terraform fmt` and
  `terraform validate` are part of the standard workflow the toolchain
  ships with.
- Sensitive values are declared `sensitive` and supplied by environment or
  secret stores; the standard guidance is that state and plans must still be
  treated as secret-bearing artifacts.
- Provider scope is explicit: each provider block declares where resources
  live (regions, endpoints), so the blast radius of an apply is readable
  from the diff.
- Import and drift: standard workflow treats manual console changes as a
  hazard; `plan` is the drift detector, and the fix is to codify or revert,
  not to ignore.

### 4.3 Patterns worth copying

Good: pinned, reviewable infrastructure change (standard knowledge,
annotated):

```hcl
# versions-and-backend.tf -- good example (standard knowledge, annotated)
terraform {
  required_version = "~> 1.9.0"        # pin the toolchain, not just code
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "5.72.0"               # exact provider pin; upgrades are
    }                                  # their own reviewed change
  }
  backend "s3" {                       # remote, lockable state
    bucket = "acme-tfstate"
    key    = "prod/monitoring.tfstate"
    region = "us-east-1"
  }
}

# module usage: behavior is packaged, inputs are explicit
module "release_alerts" {
  source  = "./modules/alerts"
  version = "v1.3.0"                   # or a commit sha for local modules

  env                  = "prod"
  service              = "api"
  error_rate_threshold = 2.0           # percent of requests
  page_channel         = "oncall-primary"
}

output "alert_rule_ids" {
  value     = module.release_alerts.rule_ids
  sensitive = false
}
```

Bad: the apply that cannot be reviewed or undone (standard knowledge,
annotated):

```hcl
# bad-example.tf (standard knowledge, annotated)
terraform {
  # no required_version:               any Terraform from 0.12 to current may
  #                                    reinterpret the same code differently
  required_providers {
    aws = {
      source = "hashicorp/aws"         # no version constraint: provider
    }                                  # upgrades land silently mid-release
  }
  # no backend block:                  state lives on the operator's laptop;
  #                                    two applies race; laptop loss = state
  #                                    loss
}

resource "aws_db_instance" "db" {
  identifier = "prod-db"
  password   = "hunter2"               # secret in code; it is now in git
                                       # history forever
}
```

Annotations (standard knowledge):

- The plan artifact for the release is archived next to the pull request;
  "what will change" is evidence, not a ceremony.
- Pinning providers and versions is the infrastructure twin of pinning image
  tags: immutable inputs, reviewable diffs.
- A committed database password means rotation plus history scrub; the review
  comment is not "nit", it is a blocker.

### 4.4 Laws and principles it embodies

- Review the blast radius before it exists: the execution plan makes the
  change visible before it is real, which is the ship principle of deciding
  rollback and monitoring before release, applied to infrastructure.
- Immutable versioned artifacts: pinned toolchain, pinned providers, pinned
  modules, and (in CI flows) saved plan files make each change a concrete,
  reviewable object rather than an intention.
- Rollback is a forward application of previously reviewed state: standard
  Terraform practice does not rewind state; it applies a corrective,
  reviewed configuration. The rollback plan is therefore "the previous plan
  is still in the repository and still applies".
- Drift is an alert: a plan that shows unexpected changes is telling you
  that reality moved away from the declared state; the response is codify or
  revert, with evidence attached, never silent acceptance.
- Blameless evidence: plan outputs, apply logs, and state lock events are
  artifacts that describe what happened without blaming anyone; archiving
  them is the habit this file recommends.

### 4.5 How to apply it in a Collestro ship task

Reach for Terraform when:

- the ship task must provision or change backing infrastructure: databases,
  queues, DNS, the monitoring stack's own resources (a Prometheus workspace,
  a Grafana instance, alert channels);
- the task needs an auditable answer to "what exactly will change if we
  proceed", delivered as a plan diff in the pull request;
- drift detection should run as part of release verification.

Do not reach for Terraform when:

- the change is application deployment (that is image build plus
  Compose/Kubernetes/runner territory; Terraform provisions platforms, it
  does not release each build);
- the task cannot guarantee locked remote state; a solo laptop apply in a
  release window is how parallel applies corrupt state;
- the change is a one-off experiment; use a throwaway workspace and destroy
  it, keeping the main workspace clean.

Concrete wiring for a ship task:

1. In CI: `terraform fmt -check`, `terraform validate`, then
   `terraform plan -detailed-exitcode` (exit 2 means changes exist; archive
   the plan file).
2. Apply from CI with the saved plan file, never a fresh speculative plan.
3. Record the apply output and plan digest in the release evidence.

### 4.6 Verification and common mistakes

Verification checklist (standard knowledge):

- `terraform fmt -check -recursive` enforces style mechanically, which keeps
  plan diffs readable.
- `terraform validate` catches schema and type errors without touching
  state.
- `terraform plan -detailed-exitcode` distinguishes no-changes (0), changes
  (2), and error (1); release automation branches on it.
- Prove the rollback path: apply the previous reviewed configuration in
  staging and time it; that number goes into the release notes.

Common mistakes:

- Local applies during a release window: state races produce half-applied
  infrastructure that the next plan will "fix" unpredictably.
- Committing terraform state, plan files, or `.tfvars` with secrets; state
  is a secret-bearing artifact.
- Unpinned providers, so a provider release changes resource behavior
  between review and apply.
- Ignoring a plan that shows unexpected destroys; "it probably resolves
  itself" is how databases get deleted.
- Treating `terraform apply -auto-approve` as acceptable outside of CI
  pipelines for throwaway resources.
- Never running a rollback rehearsal, then discovering during an incident
  that the previous configuration no longer applies because another change
  consumed its assumptions.

## 5. ansible/ansible

- Repository: https://github.com/ansible/ansible
- Status: fetched (github.com page metadata plus README.md on master,
  2026-12-07)
- License (page sidebar): GPL-3.0 license
- About description: "Ansible is a radically simple IT automation platform
  that makes your applications and systems easier to deploy and maintain.
  Automate everything from code deployment to network configuration to
  clo..." (truncated in the page meta tag)

### 5.1 What it is (repo-derived facts only)

Repo-derived facts from the fetched README:

- "Ansible is a radically simple IT automation system. It handles
  configuration management, application deployment, cloud provisioning,
  ad-hoc task execution, network automation, and multi-node orchestration."
- "Ansible makes complex changes like zero-downtime rolling updates with
  load balancers easy."
- The README publishes explicit Design Principles, quoted in compressed
  form:
  - "Have an extremely simple setup process with a minimal learning curve."
  - "Manage machines quickly and in parallel."
  - "Avoid custom-agents and additional open ports, be agentless by
    leveraging the existing SSH daemon."
  - "Describe infrastructure in a language that is both machine and human
    friendly."
  - "Focus on security and easy auditability/review/rewriting of content."
  - "Manage new remote machines instantly, without bootstrapping any
    software."
  - "Allow module development in any dynamic language, not just Python."
  - "Be usable as non-root."
  - "Be the easiest IT automation system to use, ever."
- Release structure: "The `devel` branch corresponds to the release actively
  under development" and "the `stable-2.X` branches correspond to stable
  releases"; released versions are installed with pip or a package manager.
- Process: pull requests go to the `devel` branch; a Contributor's Guide and
  a Developer Guide (including module conventions and "Conventions, tips,
  and pitfalls") are linked; CI runs on Azure for the devel branch.
- Governance of tone: the README states the project is sponsored by Red Hat
  and "substantially coded by humans".
- License: "GNU General Public License v3.0 or later".
- Community: an Ansible forum, Matrix chat, and a newsletter are listed as
  communication channels.

Standard knowledge framing (not attributed to the repo): automation is
written as playbooks (YAML) over an inventory of hosts; reusable units are
roles and collections (installed from Galaxy); modules do the work per host;
tasks should be idempotent; `ansible-playbook --check --diff` previews
changes.

### 5.2 What it enforces (conventions and configuration contracts)

The fetched text establishes the design principles; the bullets below add
documented, standard workflow rules a ship task can rely on:

- Agentless contract: control reaches hosts over SSH with no daemon to
  install, so the tool's own footprint on a host is minimal and the network
  contract is the SSH port plus sudo policy.
- Idempotence as the correctness bar: running the same playbook twice should
  converge to the same state; modules report `changed` or `ok` rather than
  executing blindly.
- Check mode as a preview: standard documented behavior lets a playbook run
  with `--check --diff` to show what would change, which turns configuration
  review into evidence.
- Structure conventions: inventory groups environments, roles package
  reusable behavior (tasks, handlers, templates, defaults), collections
  distribute roles and modules with namespaces.
- Handlers declare restarts: services restart once, at the end of the run,
  when something actually changed, instead of restarting on every apply.
- Secrets travel encrypted: Ansible Vault encrypts variables in the
  repository; plaintext secrets in playbooks are a review blocker.
- Named tasks: every task carries a human-readable name; logs and check
  output become readable evidence.
- Branch hygiene: the README's devel-versus-stable split enforces the
  convention that automation code, like application code, has a development
  branch and stable release lines.

### 5.3 Patterns worth copying

Good: a release-shaped playbook (standard knowledge, annotated):

```yaml
# playbook.yml -- good example (standard knowledge, annotated)
- name: Deploy release 1.4.2 of the api service
  hosts: api_prod
  serial: 2                      # rolling: two hosts at a time, so a bad
                                 # batch cannot take the whole fleet down
  become: true
  vars_files:
    - vars/release-1.4.2.yml     # release-specific values live in one file
  tasks:
    - name: Ensure release package is installed
      ansible.builtin.package:          # module first, never raw shell
        name: "acme-api-1.4.2"
        state: present
      notify: restart acme-api    # handler fires only if something changed
    - name: Render service configuration
      ansible.builtin.template:
        src: api.conf.j2
        dest: /etc/acme/api.conf
        mode: "0640"
      notify: restart acme-api
  handlers:
    - name: restart acme-api
      ansible.builtin.service:
        name: acme-api
        state: restarted
```

Bad: the playbook that looks finished and lies (standard knowledge,
annotated):

```yaml
# bad-playbook.yml (standard knowledge, annotated)
- hosts: api_prod
  tasks:
    - name: install                              # unnamed work in the log
      shell: |
        curl -fsSL https://example.com/install.sh | bash
        echo "1.4.2" > /opt/acme/version
        systemctl restart acme-api               # restarts every run
      # shell + curl | bash: not idempotent, unaudited code execution,
      # and always reports changed
    - name: copy config
      copy:
        src: /local/api.conf                     # absolute local path;
        dest: /etc/acme/api.conf                 # breaks outside one laptop
    - name: set api key
      lineinfile:
        path: /etc/acme/api.conf
        line: "API_KEY=sk-live-9f3ac2"           # plaintext secret committed
```

Annotations (standard knowledge):

- `serial` turns deployment into a rolling update with a blast radius of two
  hosts; combined with a health check between batches it is the Ansible
  form of "monitoring before release".
- Handlers plus idempotent modules mean an unchanged system has a quiet run;
  a log full of "changed" on every host is evidence the automation is
  masking drift instead of removing it.
- A `curl | bash` task is unreviewable third-party code executed as root;
  the fix is a pinned artifact from a repository you control.

### 5.4 Laws and principles it embodies

- Convergence over procedures: the design principle of minimal, agentless
  setup plus idempotent modules means the desired end state is declared and
  re-derivable; a ship task inherits the habit of declaring target state
  instead of narrating steps.
- Auditability is a design principle, not an afterthought: the README's
  "easy auditability/review/rewriting of content" is exactly the blameless-
  evidence principle; playbooks and their check-mode diffs are the record.
- Zero-downtime change is a first-class goal: the README names "zero-downtime
  rolling updates with load balancers" as a core capability, which is the
  ship principle of never releasing all at once and never releasing blind.
- Readiness gates batches: standard practice interleaves health checks with
  `serial` batches, so monitoring exists before the rollout continues, not
  after it finishes.
- Least privilege in transit: "Be usable as non-root" pushes automation away
  from blanket root, which keeps the audit trail meaningful about who can do
  what.

### 5.5 How to apply it in a Collestro ship task

Reach for Ansible when:

- the ship task must touch real hosts: installing dependencies, updating
  configuration, rotating files, restarting services in controlled batches;
- the task needs a repeatable, reviewable preview of what will change
  (`--check --diff`) before a release window;
- environments must be bootstrapped for the monitoring stack itself
  (installing exporters, wiring systemd units).

Do not reach for Ansible when:

- the artifact is a container image (build that in the image pipeline;
  playbooks inside images duplicate the image's job);
- the target is a Kubernetes cluster; cluster objects belong in manifests or
  a cluster tool, not in per-host SSH loops;
- the task is one-shot and invisible later; an unrecorded manual SSH session
  is at least honest, while a playbook that is never committed pretends to
  be automation.

Concrete wiring for a ship task:

1. Lint and syntax-check: `ansible-lint` (standard knowledge) and
   `ansible-playbook --syntax-check` before the window opens.
2. Preview: `ansible-playbook site.yml --check --diff`, attach the diff to
   the release pull request.
3. Execute with `serial` batches and a health check task between batches;
   abort the run if a batch fails and record which hosts completed.

### 5.6 Verification and common mistakes

Verification checklist (standard knowledge):

- `--syntax-check` catches YAML and module-argument errors cheaply.
- `--check --diff` on a canary group proves the preview matches reality;
  a clean preview that still breaks hosts means templates or facts lied.
- Idempotence test: run the playbook twice; the second run should report
  zero changes for every task not deliberately mutating (like a deploy).

Common mistakes:

- `shell` where a module exists: loses idempotence, check mode, and diffing.
- Restarting services unconditionally instead of using handlers.
- Plaintext secrets in playbooks or group_vars instead of Vault.
- Ignoring `changed_when`/`failed_when` for commands whose success is not
  exit-code shaped.
- Disabling host key checking in production inventories "to make CI work".
- Rolling the whole inventory at once because serial "slows the release
  down"; that is the failure mode the README's zero-downtime promise exists
  to prevent.

## 6. prometheus/prometheus

- Repository: https://github.com/prometheus/prometheus
- Status: fetched (github.com page metadata plus README.md on main,
  2026-12-07)
- License (README): "Apache License 2.0"
- About description: "The Prometheus monitoring system and time series
  database."

### 6.1 What it is (repo-derived facts only)

Repo-derived facts from the fetched README:

- "Prometheus, a Cloud Native Computing Foundation project, is a systems and
  service monitoring system. It collects metrics from configured targets at
  given intervals, evaluates rule expressions, displays the results, and can
  trigger alerts when specified conditions are observed."
- The README lists the features that "distinguish Prometheus from other
  metrics and monitoring systems", quoted in compressed form:
  - "A multi-dimensional data model (time series defined by metric name and
    set of key/value dimensions)";
  - "PromQL, a powerful and flexible query language";
  - "No dependency on distributed storage; single server nodes are
    autonomous";
  - "An HTTP pull model for time series collection";
  - "Pushing time series is supported via an intermediary gateway for batch
    jobs";
  - "Targets are discovered via service discovery or static configuration";
  - "Multiple modes of graphing and dashboarding support";
  - "Support for hierarchical and horizontal federation".
- The README's Docker example publishes the UI on localhost only by default:
  `docker run --name prometheus -d -p 127.0.0.1:9090:9090 prom/prometheus`.
- The README points to an example configuration file at
  `documentation/examples/prometheus.yml` and shows the runtime flag
  `--config.file=your_config.yml`.
- Build tooling: the Makefile exposes `build`, `test`, `test-short`,
  `format`, `vet`, and `assets` targets, and the build produces the
  `prometheus` and `promtool` binaries.
- Service discovery is pluggable at build time: build tags such as
  `remove_all_sd` and `enable_<name>_sd` can strip optional discovery
  integrations out of a binary.
- Library boundary: the README states this repository "builds a stand-alone
  program and is not designed for use as a library"; the reusable libraries
  are prometheus/common and prometheus/client_golang.
- The Remote Write protobuf is published independently on buf.build and the
  README marks that path "experimental".

Standard knowledge framing (not attributed to the repo): services expose a
/metrics endpoint; prometheus.yml declares scrape jobs; alerting and
recording rules are evaluated periodically; Alertmanager (a separate
project) routes, groups, and deduplicates notifications.

### 6.2 What it enforces (conventions and configuration contracts)

The fetched text establishes the pull model and rule evaluation. The bullets
below add documented, standard behavior a ship task can rely on:

- The pull contract: the server scrapes configured targets at intervals;
  the target's job is to expose metrics in the exposition format at /metrics,
  cheaply and truthfully, even while unhealthy (standard documented
  behavior).
- The dimension contract: metric identity is name plus label set; the
  standard guidance is to keep labels low-cardinality (no user IDs, no full
  request URLs) because every unique combination is a new time series.
- The alert contract: alerting rules have an expression, a `for` duration,
  and labels; an alert only fires after the condition holds for the
  duration, which is the standard mechanism that separates a blip from a
  problem.
- The gateway caveat, straight from the README: pushing is "supported via an
  intermediary gateway for batch jobs", which the ecosystem reads as:
  pushgateway is for short-lived batch work, not for long-running services
  that could simply be scraped.
- Configuration is a file: `--config.file` plus reload; `promtool check
  config` and `promtool check rules` validate before runtime (standard
  tooling behavior).
- Autonomous single nodes: the README's "no dependency on distributed
  storage" shapes the operational contract: capacity and retention are
  per-server planning problems.
- Federation and Remote Write define how numbers move between servers;
  the README marks the independent Remote Write protobuf publication as
  experimental, which is a honest label for consumers to respect.

### 6.3 Patterns worth copying

Good: alert rules that encode user impact (standard knowledge, annotated):

```yaml
# alerts.yml -- good example (standard knowledge, annotated)
groups:
  - name: api-release-slo
    rules:
      - alert: ApiHighErrorRate
        expr: |
          sum(rate(http_requests_total{service="api",code=~"5.."}[5m]))
          /
          sum(rate(http_requests_total{service="api"}[5m])) > 0.02
        for: 5m                 # hold for five minutes: a blip is not a page
        labels:
          severity: page        # page severity only for user-impacting
          service: api
        annotations:
          summary: "api error rate above 2 percent for 5 minutes"
          runbook_url: "https://runbooks.example.com/api-high-error-rate"

      - alert: ApiReleaseUnhealthy
        expr: |
          sum(kube_deployment_status_replicas_unavailable{deployment="api"})
          > 0
        for: 10m
        labels:
          severity: ticket      # degraded but serving: file, do not page
          service: api
        annotations:
          summary: "api rollout has unavailable replicas for 10 minutes"
```

Bad: alerts that page on noise (standard knowledge, annotated):

```yaml
# bad-alerts.yml (standard knowledge, annotated)
groups:
  - name: noise
    rules:
      - alert: HighCPU
        expr: node_cpu_seconds_total{mode="idle"} < 0.1
        # no for clause: fires on a single scrape; one noisy cron = one page
        labels:
          severity: page        # CPU is a cause, not user impact; this
                                # page does not tell on-call what broke
      - alert: InstanceDown
        expr: up == 0
        # fires per instance across every deploy and scale event;
        # with no grouping it duplicates into a page storm
```

Annotations (standard knowledge):

- Ratio-of-rates over sums beats `avg()` across instances: averages hide
  the one pod that is dying while the rest are fine.
- Every alert carries a runbook link; a page without a next action trains
  on-call to ignore pages.
- `for:` durations are tuned to the service's real blip profile; five
  minutes for request rates, longer for slow-burn capacity signals.

### 6.4 Laws and principles it embodies

- Monitoring exists before release: the pull model means the target list and
  the alert rules are deployed before the new build takes traffic; a ship
  task that wires scraping after the rollout had no monitoring during it.
- Alerts encode impact, not causes: the rule evaluation model (expression,
  duration, severity, annotations) pushes you to state the user-visible
  condition and the next action, which is the alert-quality principle.
- Cheap, honest exposition: the multi-dimensional model plus pull scraping
  means instrumentation is a library call, not a special release event;
  metrics arrive as a property of the artifact.
- Autonomy as a reliability choice: single autonomous servers mean the
  monitoring system does not need the cluster to be healthy to tell you the
  cluster is not, which is why it can be trusted as release evidence.
- Public evaluation: rules are files, checked by promtool and stored in git;
  a firing alert cites a reviewed expression, which keeps the evidence
  blameless and reproducible.

### 6.5 How to apply it in a Collestro ship task

Reach for Prometheus when:

- the ship task must add metrics for a new service: scrape job, metric
  names, and the first release alert rules tied to user impact;
- the release needs a before/after comparison (error rate, latency,
  saturation) to decide continue or roll back;
- the monitoring stack in section 11 needs a metrics core.

Do not reach for Prometheus when:

- the signal is logs, traces, or exceptions; those belong to log systems,
  tracing systems, and error trackers (see sections 7 through 9);
- the requirement is durable multi-year storage or global views; standard
  practice puts long-term storage in downstream systems, and the README's
  own feature list frames the server as autonomous single nodes;
- someone wants per-user analytics; high-cardinality labels are the known
  failure mode, and a ship task should refuse to encode user IDs as labels.

Concrete wiring for a ship task:

1. Add the scrape job (or discovery annotations) before the release takes
   traffic; verify the target is up at /api/v1/targets.
2. Ship alert rules with the release pull request; run `promtool check rules`
   and `promtool test rules` in CI.
3. Watch the new series during the canary batch; roll back on the release
   alert, not on vibes.

### 6.6 Verification and common mistakes

Verification checklist (standard knowledge):

- `promtool check config prometheus.yml` and `promtool check rules alerts.yml`
  validate syntax and semantics before runtime.
- `promtool test rules` runs unit tests against recorded series; the release
  alert gets a test case with a synthetic failure series.
- Query the target view (/api/v1/targets) and confirm scrape duration and
  last error are clean for the new job.

Common mistakes:

- High-cardinality labels (user IDs, session IDs) that melt the time series
  database and dashboards with it.
- Paging on causes (CPU, memory) instead of symptoms (error rate, latency at
  the user boundary).
- Missing `for:` durations, so every blip becomes a page.
- Alerting on `up == 0` without grouping or inhibition, producing page
  storms during planned rollouts.
- Expressions that average away the incident: `avg(rate(...))` across all
  instances.
- Wiring Alertmanager after the first release instead of with it, so the
  first real page has nowhere to go.
## 7. grafana/grafana

- Repository: https://github.com/grafana/grafana
- Status: fetched (github.com page metadata plus README.md on main, 2026-12-07)
- License (README): "Grafana is distributed under AGPL-3.0-only", with
  Apache-2.0 exceptions listed in a LICENSING.md
- About description: "The open and composable observability and data
  visualization platform. Visualize metrics, logs, and traces from multiple
  sources like Prometheus, Loki, Elasticsearch, InfluxDB, Postgres and many
  mo..." (truncated in the page meta tag)

### 7.1 What it is (repo-derived facts only)

Repo-derived facts from the fetched README:

- Tagline: "The open-source platform for monitoring and observability".
- "Grafana allows you to query, visualize, alert on and understand your
  metrics no matter where they are stored. Create, explore, and share
  dashboards with your team and foster a data-driven culture."
- The README enumerates feature areas:
  - "Visualizations: Fast and flexible client side graphs with a multitude
    of options. Panel plugins offer many different ways to visualize metrics
    and logs."
  - "Dynamic Dashboards: Create dynamic & reusable dashboards with template
    variables that appear as dropdowns at the top of the dashboard."
  - "Explore Metrics: Explore your data through ad-hoc queries and dynamic
    drilldown. Split view and compare different time ranges, queries and
    data sources side by side."
  - "Explore Logs: Experience the magic of switching from metrics to logs
    with preserved label filters. Quickly search through all your logs or
    streaming them live."
  - "Alerting: Visually define alert rules for your most important metrics.
    Grafana will continuously evaluate and send notifications to systems
    like Slack, PagerDuty, VictorOps, OpsGenie."
  - "Mixed Data Sources: Mix different data sources in the same graph! You
    can specify a data source on a per-query basis. This works for even
    custom datasources."
- The README points to a public demo (play.grafana.org), installation guides,
  a Contributing guide, a developer guide, and a UI style guide with a
  Storybook.
- License facts from the README: AGPL-3.0-only with documented exceptions.

Standard knowledge framing (not attributed to the repo): Grafana is the
visualization and alerting layer on top of data sources; a dashboard is a
JSON model; data sources and dashboards can be provisioned from YAML files
on disk at startup; alert rules, contact points, and notification policies
live under the unified alerting system.

### 7.2 What it enforces (conventions and configuration contracts)

The fetched text establishes the query-visualize-alert loop. The bullets
below add documented, standard behavior a ship task can rely on:

- Data sources are named contracts: dashboards reference data sources, and
  provisioning them from files with stable uids keeps dashboards portable
  across environments.
- Dashboards are JSON models and therefore reviewable artifacts; provisioning
  them from a watched directory makes git the source of truth instead of
  click-ops in the UI.
- Alerting is continuous evaluation with notification routing (the README
  names Slack, PagerDuty, VictorOps, OpsGenie as notification systems), so
  alert rules and routes are configuration, not habits.
- Template variables make one dashboard serve many services and
  environments; the standard convention is to design the release dashboard
  so the service and environment are dropdowns, not copies.
- Permissions and folders scope who sees and edits what (standard
  documented behavior), which keeps release dashboards separated from
  experiment dashboards.
- The mixed-data-source feature means a release dashboard can put metrics
  and logs side by side, which is exactly what an incident review wants.

### 7.3 Patterns worth copying

Good: provisioned data source and dashboards (standard knowledge, annotated):

```yaml
# /etc/grafana/provisioning/datasources/prom.yml
# good example (standard knowledge, annotated)
apiVersion: 1
datasources:
  - name: Prometheus
    type: prometheus
    uid: prom-prod              # stable uid: dashboards and alert rules
                                # survive re-provisioning
    url: http://prometheus:9090
    isDefault: true
```

```yaml
# /etc/grafana/provisioning/dashboards/provider.yml
apiVersion: 1
providers:
  - name: release-dashboards
    folder: Releases           # scoped folder: release evidence has a home
    type: file
    updateIntervalSeconds: 30
    options:
      path: /var/lib/grafana/dashboards   # files watched from git checkout
```

Bad: dashboards as folklore (standard knowledge, annotated):

- The only copy of the release dashboard lives in one person's browser
  profile; when they are on holiday, the release has no eyes.
- Data source is referenced by the auto-generated default uid, so a
  re-provision silently breaks every panel at once.
- Alert rules exist only as panel annotations with no notification route;
  the first real page goes to an inbox nobody watches.
- Every service gets a duplicated dashboard instead of template variables,
  so the error-rate panel is defined nine times and drifts nine ways.

Annotations (standard knowledge):

- Provisioning files turn the monitoring UI into reviewed code; a dashboard
  change gets the same pull request treatment as the release it watches.
- Stable uids and folder naming are what make "attach the dashboard link to
  the release" possible as an automated step.

### 7.4 Laws and principles it embodies

- Observability is layered over the metrics core: the README's "no matter
  where they are stored" is the law that visualization must not be coupled
  to a particular storage vendor; a ship task can swap the metrics backend
  without redrawing every panel.
- Alerts are evaluated continuously, not glanced at: the README's alerting
  description ("continuously evaluate and send notifications") is the
  monitoring-before-release principle in product form; the rule fires
  whether or not anyone is watching the dashboard.
- Dashboards are shared artifacts: "Create, explore, and share dashboards
  with your team" makes the release dashboard a team contract with an owner,
  not a personal tool.
- Correlation across signal types: Explore and mixed data sources embody
  the principle that an operator should move from symptom (metrics) to
  evidence (logs, traces, error clusters) without leaving the tool.
- Composability over monolith: panel plugins, custom data sources, and the
  style guide show a system designed to be extended; a ship task should
  prefer wiring well-defined pieces over bespoke one-off screens.

### 7.5 How to apply it in a Collestro ship task

Reach for Grafana when:

- the release needs its first release dashboard: request rate, error rate,
  latency percentiles, and rollback status on one screen;
- alert rules need routing to real humans (contact points, policies, quiet
  hours) as part of the ship's monitoring wiring;
- the incident review needs a stable link that shows the release window and
  the impact curves.

Do not reach for Grafana when:

- the task expects it to collect anything; Grafana queries, it does not
  scrape or store metrics (the collectors and servers from sections 6 and 9
  do that);
- the team has no alert routing conventions yet; a dashboard without routed
  alerts is a spectator, not monitoring;
- it would be the only source of truth for configuration that should live in
  code and be reviewed.

Concrete wiring for a ship task:

1. Provision the Prometheus data source with a stable uid before the release
   dashboard is created.
2. Ship the release dashboard as a JSON file in the repository, loaded via
   the provisioning provider, with service and environment template
   variables.
3. Point the release alert rules at a contact point that reaches a human;
   test the route with a synthetic rule before the release window.

### 7.6 Verification and common mistakes

Verification checklist (standard knowledge):

- Restart Grafana against a clean data directory with the provisioning path
  mounted: the data source and dashboards should reappear without manual
  clicks; that is the proof the stack is code.
- Export a provisioned dashboard and diff it against the file in git; a
  non-empty diff means someone edited the live system and broke the
  source-of-truth rule.
- Fire a test notification through the contact point; untested routes fail
  exactly when they are needed.

Common mistakes:

- Hand-building dashboards in the UI and never exporting them; the release
  evidence then depends on memory.
- Hardcoded data source uids and panel queries that break on re-provision.
- Alert rules without notification policies, or policies that route
  everything to a channel no one reads.
- One mega-dashboard per service instead of variables, which turns every
  refactor into a copying festival.
- Granting broad edit rights so dashboards drift silently; folder
  permissions exist for this exact reason.

## 8. getsentry/sentry

- Repository: https://github.com/getsentry/sentry
- Status: fetched (github.com page metadata plus README.md on master and
  LICENSE.md, 2026-12-07)
- License (LICENSE.md, first line): "Functional Source License, Version 1.1,
  Apache 2.0 Future License"
- About description: "Developer-first error tracking and performance
  monitoring"

### 8.1 What it is (repo-derived facts only)

Repo-derived facts from the fetched README:

- Tagline: "Users and logs provide clues. Sentry provides answers."
- "Sentry is the debugging platform that helps every developer detect, trace,
  and fix issues. Code breaks, fix it faster."
- The README's screenshot set names the product surfaces: issue details,
  seer, insights, traces, trace explorer, replays, logs, and uptime.
- SDK strategy is explicit: the README lists official SDKs as separate
  repositories under the same organization (JavaScript, Electron, React
  Native, Python, Ruby, PHP, Laravel, Go, Rust, Java/Kotlin, Cocoa, .NET,
  Native, Dart/Flutter, Perl, Clojure, Elixir, Unity, Unreal, Godot,
  PowerShell).
- Contribution and support paths: documentation at docs.sentry.io, GitHub
  Discussions for "Bugs, feature requests, general questions", a Discord
  server, a contributing guide, and the issue tracker.
- License: the repository's LICENSE.md opens with "Functional Source
  License, Version 1.1, Apache 2.0 Future License", a source-available
  license that converts to Apache 2.0 under its own terms.

Standard knowledge framing (not attributed to the repo): this repository
hosts the core Sentry service; SDKs capture exceptions, performance traces,
and related events with a DSN, and the platform groups them into issues,
correlates them with releases, and routes alerts. Self-hosted packaging is
published separately.

### 8.2 What it enforces (conventions and configuration contracts)

The fetched text establishes the product's positioning. The bullets below
add documented, standard SDK behavior a ship task can rely on:

- The DSN is the intake contract: every event carries the project's DSN, so
  projects and environments are separated at the SDK configuration level.
- The release is a first-class field: SDKs accept a release identifier, and
  the platform uses it to attribute issues to builds and to detect
  regressions in a new release; the standard convention is that the release
  string equals the immutable artifact's version.
- Environments separate production from staging data; the standard contract
  is one DSN per logical backend, with the environment as metadata, not as
  separate secrets pasted into configs.
- Grouping: events are aggregated into issues by fingerprint; the standard
  guidance is that deliberate fingerprints separate known-benign noise from
  real signals instead of disabling capture.
- Context travels with the error: breadcrumbs and scope (user id without
  PII where policy allows, request ids, feature flags) are what turn a stack
  trace into a debuggable story.
- Sampling is a contract: performance traces are configured with a sample
  rate, so volume is a decision, not an accident.
- Alerting on new issues in a release is the standard operational loop:
  the platform notifies when a fresh build produces errors the previous one
  did not.

### 8.3 Patterns worth copying

Good: SDK initialization that ties errors to artifacts (standard knowledge,
annotated):

```python
# sentry_init.py -- good example (standard knowledge, annotated)
import os
import sentry_sdk

sentry_sdk.init(
    dsn=os.environ["SENTRY_DSN"],        # from the environment, not code
    release=f"api@{os.environ['APP_VERSION']}",   # equals the image tag
    environment=os.environ["APP_ENV"],   # production, staging, dev
    traces_sample_rate=0.2,              # sampled on purpose: volume is a
                                         # decision, not a side effect
    send_default_pii=False,              # do not ship personal data by
                                         # default
)
```

Bad: error capture that cannot answer "since when" (standard knowledge,
annotated):

```python
# bad_example.py (standard knowledge, annotated)
import sentry_sdk

sentry_sdk.init(
    dsn="https://real-key@o0.ingest.sentry.io/1234",  # secret in source
    # no release:                                      every issue is
    #                                                  "some build, some
    #                                                  time"; regression
    #                                                  detection is off
    # no environment:       staging noise pollutes production triage
    traces_sample_rate=1.0, # capture everything; cost and noise explode
)

try:
    serve()
except Exception:
    pass  # swallow locally, hope Sentry saw it; local handler hides the
          # failure from users AND from logs, while the SDK may have
          # recorded it with no context
```

Annotations (standard knowledge):

- The release field is the link between a user-visible error and the exact
  immutable artifact; without it, "did 1.4.2 make it worse" is unanswerable.
- Sending PII by default converts the error tracker into a compliance
  incident; scrubbing belongs in SDK hooks, not in promises.
- A swallowed exception is a monitoring lie even when the SDK captured it:
  the process continues in a state the code says is impossible.

### 8.4 Laws and principles it embodies

- Errors are user impact with a stack trace attached: the platform's whole
  posture (detect, trace, fix) treats an exception as an event that matters
  because a user hit it, which is the alert-quality principle in its purest
  form.
- Releases are the unit of blame and of evidence: attributing issues to
  releases makes "the new build regressed" a data question, not an opinion;
  that is blameless evidence, mechanized.
- Instrumentation ships with the artifact: SDK integration happens in the
  same pull request as the code, so monitoring exists before the release,
  not after the first incident.
- Sampling respects cost: traces at a sample rate acknowledge that telemetry
  itself is a workload with a budget.
- Separation of signals: error events, traces, replays, and uptime checks
  are distinct surfaces (the README lists them), which keeps "the app is
  slow" and "the app threw" separately actionable.

### 8.5 How to apply it in a Collestro ship task

Reach for Sentry when:

- the ship task adds error tracking for a service: SDK init with release and
  environment wired from the deployment's environment variables;
- the release flow must include regression detection: new issues attributed
  to the release string become automatic roll-back signals;
- background jobs and cron need failure capture (and, in standard product
  terms, heartbeat monitors for scheduled work).

Do not reach for Sentry when:

- the signal is aggregate health (that is metrics; error counts should also
  exist as metrics for dashboards, but Sentry does not replace Prometheus);
- the task wants full request logs; the platform captures events and traces,
  not a general-purpose log stream;
- the DSN would be shared across environments with no environment field;
  that destroys the signal-to-noise ratio permanently.

Concrete wiring for a ship task:

1. Initialize the SDK in the app's entrypoint with release and environment
   sourced from build metadata, before the server accepts traffic.
2. Tag the deployment so the release string in Sentry equals the image tag
   that the rollback procedure knows how to re-deploy.
3. Configure an alert for new issues in the current release and route it to
   the same channel as the metrics pager.

### 8.6 Verification and common mistakes

Verification checklist (standard knowledge):

- Trigger a synthetic exception in a canary environment and confirm it
  arrives grouped under the correct release and environment; capture without
  attribution is half-configured.
- Confirm the release string visible in the platform matches
  `kubectl rollout history` / the compose image tag / the workflow's
  artifact name; one release, one name, everywhere.
- Check the PII scrubbing path with a test event containing a fake email;
  it should not survive into the event payload.

Common mistakes:

- One DSN for dev, staging, and production; triage drowns in duplicate
  issues from unrelated code.
- Release strings that are git SHAs in one pipeline and semver in another;
  correlation breaks silently.
- Leaving debug SDK verbosity or full trace capture enabled in production.
- Treating grouped issues as noise and muting them globally instead of
  fixing fingerprints and alert rules.
- Shipping the DSN in client-side bundles without considering that it is
  public there and must be scoped accordingly.

## 9. open-telemetry/opentelemetry-collector

- Repository: https://github.com/open-telemetry/opentelemetry-collector
- Status: fetched (github.com page metadata plus README.md on main,
  2026-12-07)
- License (page sidebar): Apache-2.0 license
- About description: "OpenTelemetry Collector"

### 9.1 What it is (repo-derived facts only)

Repo-derived facts from the fetched README:

- "The OpenTelemetry Collector offers a vendor-agnostic implementation on
  how to receive, process and export telemetry data. In addition, it removes
  the need to run, operate and maintain multiple agents/collectors in order
  to support open-source telemetry data formats (e.g. Jaeger, Prometheus,
  etc.) to multiple open-source or commercial back-ends."
- The README publishes five objectives:
  - "Usable: Reasonable default configuration, supports popular protocols,
    runs and collects out of the box."
  - "Performant: Highly stable and performant under varying loads and
    configurations."
  - "Observable: An exemplar of an observable service."
  - "Extensible: Customizable without touching the core code."
  - "Unified: Single codebase, deployable as an agent or collector with
    support for traces, metrics and logs."
- Documentation surface linked from the README: Getting Started and
  Configuration pages on opentelemetry.io, a Vision document, a security
  best practices document (docs/security-best-practices.md), and a page on
  using the collector's internal telemetry to monitor the collector.
- Protocol stability: "This code base is currently built against using OTLP
  protocol v1.10.0, considered Stable."
- Supply chain: release images (the core and contrib distributions) are
  signed with sigstore cosign, the README shows the verification command and
  notes that signing started with release v0.95.0.
- Process rules from the README: the community states "our source of truth
  is GitHub: every decision made via Slack or video calls has to be recorded
  in the relevant GitHub issue"; release management is a rotated role among
  core approvers; component stability levels are documented separately.

Standard knowledge framing (not attributed to the repo): configuration is a
YAML file built from receivers, processors, exporters, and extensions, wired
into service.pipelines for traces, metrics, and logs; apps send OTLP to the
collector; the collector fans out to backends; exporter helpers provide
retry and queueing.

### 9.2 What it enforces (conventions and configuration contracts)

The fetched text establishes vendor-agnostic intake. The bullets below add
documented, standard collector behavior a ship task can rely on:

- The pipeline contract: a valid config declares its components and then
  wires them per signal (traces, metrics, logs) under `service.pipelines`;
  a component not listed in a pipeline does not run.
- OTLP is the standard input: applications emit OTLP over gRPC (4317) or
  HTTP (4318) (standard documented defaults), which decouples app code from
  backend choice.
- Backpressure protection is declared, not hoped for: the standard processor
  set includes memory_limiter (protects the process) and batch (efficient
  outbound sends).
- Delivery is at-least-best-effort with helpers: exporters support retry and
  queued sending (standard documented behavior), which is what lets a
  backend outage degrade telemetry slowly instead of dropping it instantly.
- Self-observation is part of the contract: the README links the internal
  telemetry page, and standard practice exposes collector metrics (including
  a health_check extension) so the monitoring of the monitoring is itself
  monitored.
- Distribution discipline: core and contrib are separate distributions; a
  ship task pins one and documents why, because component sets differ.
- Supply-chain verification: the README's cosign instructions establish the
  convention that collector images are verified, not just pulled.

### 9.3 Patterns worth copying

Good: a release-grade collector config (standard knowledge, annotated):

```yaml
# otelcol-config.yaml -- good example (standard knowledge, annotated)
receivers:
  otlp:
    protocols:
      grpc:
        endpoint: 0.0.0.0:4317
      http:
        endpoint: 0.0.0.0:4318
processors:
  memory_limiter:            # shed load before the process dies
    check_interval: 1s
    limit_mib: 512
  batch:                     # efficient outbound flushes
    timeout: 5s
exporters:
  otlp/monitoring-backend:
    endpoint: backend.example.com:4317
    tls:
      insecure: false
    sending_queue:           # survive short backend outages
      enabled: true
    retry_on_failure:
      enabled: true
extensions:
  health_check:              # the collector reports its own health
    endpoint: 0.0.0.0:13133
service:
  extensions: [health_check]
  pipelines:
    traces:
      receivers: [otlp]
      processors: [memory_limiter, batch]
      exporters: [otlp/monitoring-backend]
    metrics:
      receivers: [otlp]
      processors: [memory_limiter, batch]
      exporters: [otlp/monitoring-backend]
    logs:
      receivers: [otlp]
      processors: [memory_limiter, batch]
      exporters: [otlp/monitoring-backend]
```

Bad: the collector that drops data silently (standard knowledge, annotated):

```yaml
# bad-config.yaml (standard knowledge, annotated)
receivers:
  otlp:
    protocols:
      grpc:
processors:
  # no memory_limiter:       a traffic spike kills the collector and every
  #                          service loses its telemetry path at once
exporters:
  otlp/backend:
    endpoint: backend.example.com:4317
    # no retry, no queue:    one backend blip = permanent data loss
extensions: {}
service:
  # no health_check:         nobody notices the collector is dead; alerts
  pipelines:                 # about the app keep firing while evidence
    traces:                  # stops arriving
      receivers: [otlp]
      exporters: [otlp/backend]
  # metrics and logs pipelines missing: two signal types silently disabled
```

Annotations (standard knowledge):

- memory_limiter before batch is the canonical ordering; a collector that
  dies under load takes the observability for the incident down with it.
- Queue plus retry turns a backend outage from data loss into delay, which
  preserves the release evidence window.
- Every pipeline must be present and listed; a missing pipeline is a silent
  regression in coverage that no app-side error will reveal.

### 9.4 Laws and principles it embodies

- Vendor neutrality as an escape hatch: the README's "vendor-agnostic" claim
  is the law that no backend owns the instrumentation; a ship task can swap
  backends without touching app code, and rollback of a monitoring vendor
  becomes an operational change instead of a code change.
- One pipeline for all signals: the "Unified" objective (traces, metrics,
  and logs in a single deployable) is the law that telemetry wiring is one
  reviewed configuration, not per-tool snowflakes.
- The collector is itself observable: "An exemplar of an observable service"
  makes self-monitoring a published goal; a ship task should wire the
  collector's health and drop counters before trusting it in a release.
- Durability of evidence: queue and retry helpers embody the principle that
  telemetry is evidence and evidence must survive short failures.
- Supply-chain verification: cosign-signed images and published verification
  steps embody the immutable-artifact principle: run what you verified, not
  what the registry happens to serve.

### 9.5 How to apply it in a Collestro ship task

Reach for the collector when:

- the ship task wires telemetry for a service with more than one consumer
  (metrics to Prometheus, traces to a tracing backend, errors or logs
  elsewhere) and wants one intake protocol;
- the release needs a stable local telemetry path for the monitoring stack
  in section 11;
- the team wants sampling, attribute filtering, or redaction applied
  centrally instead of per-service.

Do not reach for the collector when:

- the app already speaks the backend's native protocol and there is exactly
  one backend; direct SDK export is one less moving part;
- someone expects it to store anything; it routes and processes, storage
  belongs to backends;
- the deployment cannot give it memory headroom; a starved collector is
  worse than no collector because it lies about coverage.

Concrete wiring for a ship task:

1. Ship the collector config in the same repository as the app config;
   validate it (run the binary against the config; invalid configs fail at
   startup) before the release window.
2. Point app SDKs at the collector with OTLP; confirm all three pipelines
   receive data (traces, metrics, logs) from the canary instance.
3. Scrape the collector's own metrics and alert on dropped spans or records;
   a collector that drops silently is a monitoring outage wearing a costume.

### 9.6 Verification and common mistakes

Verification checklist (standard knowledge):

- Start the collector with the release config in a staging environment and
  read its startup log: every component listed must appear as built and
  started.
- Send one synthetic OTLP request through each signal type and confirm
  arrival at each exporter's backend.
- Check the health_check endpoint and the collector's own metrics for drop
  counters under a synthetic burst; prove shedding behaves as configured.

Common mistakes:

- Forgetting a pipeline (usually logs), so a signal type disappears without
  an error.
- No memory_limiter or batch processor in production configs.
- Debug/logz-style verbose exporters left enabled in production, printing
  every record and saturating disks.
- Hardcoding backend endpoints in app code instead of pointing SDKs at the
  collector, which re-couples the app to vendors.
- Pulling unsigned or unpinned collector images in a supply-chain-sensitive
  environment when the README documents verification steps.
- Assuming at-least-once delivery means exactly-once; retries can duplicate,
  and downstream deduplication is the receiver's problem to plan for.
## 10. actions/runner

- Repository: https://github.com/actions/runner
- Status: fetched (github.com page metadata plus README.md on main,
  2026-12-07)
- License (page sidebar): MIT license
- About description: "The Runner for GitHub Actions"

### 10.1 What it is (repo-derived facts only)

Repo-derived facts from the fetched README:

- "The runner is the application that runs a job from a GitHub Actions
  workflow. It is used by GitHub Actions in the hosted virtual environments,
  or you can self-host the runner in your own environment."
- Get-started links point at the published documentation for adding
  self-hosted runners and using them in workflows.
- Distribution: runner binaries are downloaded from the repository's
  releases page, with per-operating-system prerequisite documents for
  Windows, macOS, and Linux (docs/start/envwin.md, envosx.md, envlinux.md).
- The README carries a Runner CI badge, so the project runs its own CI on
  itself.
- A prominent note states: "Thank you for your interest in this GitHub repo,
  however, right now we are not taking contributions." It directs questions
  and support to Community Discussions, high-priority bugs to discussions or
  the support team, and "Security Issues" to the repository's SECURITY.md
  process.
- The same note commits: "We will still provide security updates for this
  project and fix major breaking changes during this time."

Standard knowledge framing (not attributed to the repo): a job in a workflow
declares `runs-on`; the service dispatches the job to a matching runner
(hosted or self-hosted, selected by labels); the runner checks out code,
executes steps, streams logs, and reports results; self-hosted runners
register against a repository or organization with a token and can run in
ephemeral mode.

### 10.2 What it enforces (conventions and configuration contracts)

The fetched text establishes the runner's role. The bullets below add
documented, standard behavior a ship task can rely on:

- The workflow file is the contract: jobs, steps, `runs-on`, permissions,
  and timeouts are declared in the repository; the runner executes exactly
  what is declared, which is why the file is the reviewable release gate.
- Runner selection is by label; hosted environments provide the operating
  system contract, and self-hosted pools advertise custom labels (standard
  documented behavior). A release that requires a specific environment
  should express it as a label, not as a hope.
- Secrets are injected into the job environment by the service and are the
  runner's most sensitive cargo; standard guidance is to mask them, never
  echo them, and scope them per environment.
- Third-party actions execute code in the job; pinning action references to
  versions (or full commit SHAs for sensitive repos) is the standard supply
  chain rule.
- Ephemeral self-hosted runners (standard documented option) take one job
  and deregister, which limits what a compromised job can persist across
  runs.
- Concurrency groups and `cancel-in-progress` decide what happens when a
  second run starts; release pipelines are the case where superseding a run
  mid-air is dangerous.
- The README's contribution freeze is itself a contract: expect the runner
  to move slowly, rely on security updates, and keep runner versions pinned
  and upgraded deliberately.

### 10.3 Patterns worth copying

Good: a release workflow that is a verifiable gate (standard knowledge,
annotated):

```yaml
# .github/workflows/release.yml -- good example (standard knowledge)
name: release
on:
  push:
    tags: ["v*"]
concurrency:
  group: release-${{ github.ref }}
  cancel-in-progress: false   # a release run is never superseded mid-air
jobs:
  build-and-verify:
    runs-on: ubuntu-latest    # hosted runner label; the OS is the contract
    timeout-minutes: 30       # a hung job cannot hold the pipeline hostage
    permissions:
      contents: read          # least privilege for the job token
    steps:
      - uses: actions/checkout@v4
      - run: docker compose build --pull
      - run: docker compose up -d --wait
      - run: ./scripts/smoke.sh
      - uses: actions/upload-artifact@v4
        with:
          name: acme-api-1.4.2
          path: image.tar
          retention-days: 90  # the artifact outlives the pipeline that
                              # built it, so rollback has something to
                              # redeploy
```

Bad: the pipeline that leaks and drifts (standard knowledge, annotated):

```yaml
# bad-workflow.yml (standard knowledge, annotated)
jobs:
  build:
    runs-on: [self-hosted, big-machine]   # long-lived shared runner on the
                                          # internal network; forked PR code
                                          # must never land here
    steps:
      - uses: actions/checkout@master     # floating ref: the action's code
                                          # can change under the release
      - run: echo "token: ${{ secrets.DEPLOY_TOKEN }}"
                                          # secret echoed into logs forever
      - run: ./deploy.sh                  # no timeout-minutes; a hung
                                          # deploy occupies the runner and
                                          # blocks the next release
```

Annotations (standard knowledge):

- The workflow is the release's audit trail: pin actions, cap time, cap
  permissions, and keep the smoke test next to the build so the gate is
  exercised where the artifact was born.
- Artifacts with retention are the immutable versioned artifact of CI; the
  deploy step should consume the artifact, not rebuild it.

### 10.4 Laws and principles it embodies

- CI is the release gate, not a formality: the runner exists to execute
  declared verification; a ship task treats a red run as a stopped release,
  unconditionally.
- Immutable versioned artifacts flow from here: the built image or artifact
  is produced once, named with its version, stored with retention, and
  promoted; nothing rebuilds it downstream.
- Declared, reviewable execution: workflows live in the repository and go
  through review like code; the runner never invents steps, which keeps the
  evidence of what ran blameless and reproducible.
- Environment isolation: hosted runners give a clean machine per job, and
  ephemeral self-hosted runners approximate that; long-lived shared runners
  erode the isolation the evidence depends on.
- Security process over heroics: the README's SECURITY.md routing and its
  security-update commitment are the law that trust in the runner is
  maintained deliberately, not assumed.

### 10.5 How to apply it in a Collestro ship task

Reach for the runner (that is, for GitHub Actions workflows) when:

- the ship task must wire CI: build, local smoke test via Compose, artifact
  upload, and the deploy job that promotes the exact artifact;
- the release process needs a mechanical gate that blocks merge and deploy
  until checks pass;
- self-hosted capacity is required for private resources, with labels,
  ephemeral mode, and network isolation spelled out.

Do not reach for the runner when:

- the "CI" would run on a long-lived shared self-hosted machine that also
  serves internal traffic; that combines the pipeline with the production
  blast radius;
- the task expects to modify runner behavior; the README states
  contributions are not accepted, so treat it as a pinned dependency;
- the pipeline would rebuild artifacts at deploy time, breaking the
  one-artifact-per-version rule.

Concrete wiring for a ship task:

1. Build and smoke-test in one job; upload the versioned artifact.
2. Deploy from the artifact in a separate job gated on the first passing,
   so rollback is "redeploy artifact N-1", not "rebuild and hope".
3. Record the run URL and artifact digest in the release notes as evidence.

### 10.6 Verification and common mistakes

Verification checklist (standard knowledge):

- Prove the gate: force a failing smoke test on a branch and confirm the
  deploy job cannot start; a gate that has never blocked is not a gate.
- Confirm artifact retention and that the deploy job downloads the artifact
  rather than rebuilding it.
- Check logs for masked secrets by searching for a known test token after a
  run; anything visible is a leak to fix immediately.

Common mistakes:

- Floating action references (`@master`, `@main`) in release workflows.
- Echoing secrets, even "temporarily"; log retention outlives intentions.
- Long-lived self-hosted runners without ephemeral mode, exposed to
  untrusted pull requests.
- Missing `timeout-minutes`, so hung jobs serialize every later release.
- Over-broad job `permissions` instead of least privilege.
- Treating a green run as monitoring; CI proves the artifact before
  release, it does not watch it after.

## 11. Platform decision guide and monitoring stack wiring

### 11.1 Compose or Kubernetes: a decision table

This table is standard knowledge assembled for this file; it is not a
publication of any repository above.

| Question | If yes | Why |
| --- | --- | --- |
| Is the target a developer or CI environment on one host? | Compose | One file, one command, honest scope; section 2. |
| Is the target multi-host production with scheduling, rescheduling, and scaling? | Kubernetes | Controllers, probes, rollout strategy; section 3. |
| Is the rollback story "redeploy previous image tag by hand"? | Compose | Fine for local and small stacks; keep tags pinned. |
| Is the rollback story "mechanical revision undo"? | Kubernetes | ReplicaSet revisions plus `rollout undo`. |
| Do readiness and liveness need separate semantics? | Kubernetes | Probes are the API; Compose healthchecks are single checks. |
| Do secrets need platform-scoped storage? | Kubernetes | Secrets plus RBAC; Compose leans on host environment. |
| Is the team without cluster operations capacity? | Compose | An unmaintained cluster amplifies incidents. |
| Does the release need canary or batch rollouts? | Kubernetes | Strategy fields; Compose has no rollout concept. |

The honest summary: Compose proves the artifact runs with its dependencies;
Kubernetes proves the artifact survives production traffic patterns. A ship
task that validates only in Compose has not validated the rollout.

### 11.2 The monitoring stack: who does what

Standard knowledge for wiring the four pieces this pack covers:

- Prometheus (section 6): scrapes and stores metrics, evaluates alert rules
  against user impact, and exposes targets for verification.
- Grafana (section 7): visualizes those metrics, hosts the release
  dashboard, and routes alert notifications to humans.
- OpenTelemetry collector (section 9): receives OTLP traces, metrics, and
  logs from the app, processes them once, and fans out to backends.
- Sentry (section 8): captures exceptions and performance events from SDKs,
  groups them into issues, and attributes them to releases for regression
  detection.

Division of labor in one sentence: Prometheus answers "how is the release
behaving", Sentry answers "what broke and in which build", the collector
moves the evidence, and Grafana makes all of it visible to the person who
must decide continue or roll back.

### 11.3 Annotated wiring example

A single-file local stack that mirrors a production topology (standard
knowledge, annotated):

```yaml
# compose.yaml -- monitoring stack for one release (standard knowledge)
services:
  app:
    image: acme/api:1.4.2            # the immutable artifact under test
    environment:
      OTEL_EXPORTER_OTLP_ENDPOINT: http://otel-collector:4317
      SENTRY_RELEASE: "1.4.2"        # release string equals the image tag
    depends_on:
      otel-collector:
        condition: service_started
    healthcheck:
      test: ["CMD", "wget", "-qO-", "http://localhost:8080/healthz"]
      interval: 10s
  otel-collector:
    image: otel/opentelemetry-collector-contrib:0.98.0
    volumes:
      - ./otelcol-config.yaml:/etc/otelcol-contrib/config.yaml
    ports:
      - "4317:4317"
      - "4318:4318"
  prometheus:
    image: prom/prometheus:v2.54.1
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml
    ports:
      - "127.0.0.1:9090:9090"        # UI reachable locally only, matching
  grafana:                           # the upstream README's own example
    image: grafana/grafana:11.2.0
    volumes:
      - ./grafana/provisioning:/etc/grafana/provisioning
    ports:
      - "127.0.0.1:3000:3000"
```

The Prometheus configuration that watches the app and the collector
(standard knowledge, annotated):

```yaml
# prometheus.yml
scrape_configs:
  - job_name: app
    static_configs:
      - targets: ["app:8080"]        # the app must expose /metrics before
                                     # the release takes traffic
  - job_name: otel-collector
    static_configs:
      - targets: ["otel-collector:8888"]   # monitor the monitoring: drops
                                           # and queue usage are visible here
  - job_name: grafana
    static_configs:
      - targets: ["grafana:3000"]
```

The release-and-rollback loop this stack supports (standard knowledge):

1. The CI runner (section 10) builds `acme/api:1.4.2`, boots this stack with
   `docker compose up -d --wait`, and runs the smoke script against the
   health endpoint.
2. The same image tag is promoted; the Sentry release string and the
   Prometheus labels both say 1.4.2, so every signal is attributable.
3. During the canary window, the release dashboard shows request rate,
   error rate, and latency; the alert rules from section 6.3 decide
   severity by user impact, not by cause.
4. Rollback trigger: `ApiHighErrorRate` holds for five minutes, or a new
   issue group appears in Sentry for release 1.4.2 that did not exist for
   1.4.1.
5. Rollback action: redeploy the previous immutable tag (in Kubernetes,
   `kubectl rollout undo`; in Compose, retag and restart with 1.4.1), then
   confirm the error-rate series recovers.
6. Evidence for the review: dashboard link for the window, alert firing
   records, Sentry issue list per release, CI run URL, and artifact digest.
   Nobody is blamed; the artifact chain is.

### 11.4 When to deviate

- One backend, one signal: skip the collector and export directly; the
  pipeline earns its keep when there are multiple consumers.
- Serverless or single-script releases: a full stack is overhead; a health
  endpoint plus an error tracker may be the honest minimum.
- Compliance-heavy environments: the wiring above is a starting point, not
  a substitute for the environment's own access and audit requirements.

## 12. Status table

Fetches performed on 2026-12-07. "fetched" means the github.com page
metadata and the default-branch README were retrieved and used.

| Repository | URL | Status |
| --- | --- | --- |
| docker/compose | https://github.com/docker/compose | fetched (README on main) |
| kubernetes/kubernetes | https://github.com/kubernetes/kubernetes | fetched (README on master) |
| hashicorp/terraform | https://github.com/hashicorp/terraform | fetched (README on main) |
| ansible/ansible | https://github.com/ansible/ansible | fetched (README on master) |
| prometheus/prometheus | https://github.com/prometheus/prometheus | fetched (README on main) |
| grafana/grafana | https://github.com/grafana/grafana | fetched (README on main) |
| getsentry/sentry | https://github.com/getsentry/sentry | fetched (README on master; LICENSE.md checked) |
| open-telemetry/opentelemetry-collector | https://github.com/open-telemetry/opentelemetry-collector | fetched (README on main) |
| actions/runner | https://github.com/actions/runner | fetched (README on main) |

No repository in this pack is unavailable. If a future revision cannot fetch
one of them, its section must shrink to a status line with the word
"unavailable" and nothing else.

## 13. What was not verified

- Documentation sites were not fetched: kubernetes.io, developer.hashicorp.com,
  docs.ansible.com, prometheus.io/docs, grafana.com/docs, docs.sentry.io,
  opentelemetry.io, and docs.github.com. Every statement that leans on them
  is labeled standard knowledge in the sections above.
- The GitHub REST API was rate-limited during the fetch window, so metadata
  came from page HTML and README text instead of api.github.com JSON. The
  About descriptions for ansible/ansible and grafana/grafana were truncated
  in the page meta tags; truncations are marked where quoted.
- Version numbers were not checked against release feeds: the only version
  strings quoted are the ones visible in fetched text (for example, the
  collector's OTLP v1.10.0 build target and cosign signing starting at
  v0.95.0, and the example image tags used in section 11, which are
  illustrative, not recommendations).
- Licenses were read from page badges, README license sections, or license
  files, but no legal analysis was done; the sentry LICENSE.md was read only
  from its first line, and the FSL's conversion terms were not reviewed in
  full.
- No example code in this file was executed. YAML, HCL, Python, and workflow
  snippets are annotated teaching material assembled from standard public
  knowledge; they need adaptation before use.
- No benchmarks, star counts, contributor counts, or popularity metrics were
  collected or verified, by design.
- Feature claims about recent product behavior (Compose watch mode, Grafana
  unified alerting details, Sentry product surfaces beyond the README's
  screenshot names, runner ephemeral mode details) rely on standard knowledge
  and were not re-verified against upstream documentation on the fetch date.
- Repository content changes continuously; quotes reflect the default
  branches as of 2026-12-07 only.
