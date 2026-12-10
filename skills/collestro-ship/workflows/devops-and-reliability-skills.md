# DevOps & Reliability Skills

## SK-13 - Release Readiness

<a id="sk-13"></a>

| Field | Value |
| --- | --- |
| ID | SK-13 |
| Domain | Engineering workflow |
| Purpose | Decide whether a change is safe to ship and prepare the organization for it. |
| Order in library | 13 of 76 |

> **Purpose**
>
> Decide whether a change is safe to ship and prepare the organization for it.

### SK-13.1 Activation rules

<a id="sk-13-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| Before every production release, and especially for changes to critical paths. | When the change is a documentation edit with no runtime impact. | Relevant project context and the stated inputs. |

### SK-13.2 Workflow

<a id="sk-13-2-workflow"></a>

1. Confirm the scope and the acceptance criteria.

2. Verify tests, performance, accessibility, and security checks.

3. Confirm monitoring, alerts, and rollback.

4. Brief support and prepare communication.

5. Define go/no-go criteria and the decision owner.

6. Record the decision and the follow-up plan.

### SK-13.3 Standards and best practices

<a id="sk-13-3-standards-and-best-practices"></a>

- No release without monitoring and rollback.
- Verify in a production-like environment.
- Communicate early and honestly.
- Make the go/no-go decision explicit.
- Plan the post-release review.

### SK-13.4 Implementation guidance

<a id="sk-13-4-implementation-guidance"></a>

Release readiness is a decision, not a checklist. The checklist gathers evidence; the decision weighs risk, benefit, and timing. A release that meets every functional criterion but has no rollback plan is not ready.

Define the criteria before the release window so the decision is not made under pressure. If the criteria are not met, do not release. A delayed release is usually cheaper than a bad one.

### SK-13.5 Anti-patterns

<a id="sk-13-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Releasing without monitoring | Failures are discovered by users. | Confirm dashboards and alerts before shipping. |
| No rollback plan | A bad release becomes an outage. | Test rollback and define abort criteria. |
| Skipping support briefing | Support is surprised by user issues. | Brief support and prepare macros. |
| Deciding by consensus under pressure | The decision is unclear and reversible. | Name a decision owner and record the decision. |

### SK-13.6 Quality checks

<a id="sk-13-6-quality-checks"></a>

- [ ] Scope and acceptance criteria are confirmed.
- [ ] Tests, performance, accessibility, and security are verified.
- [ ] Monitoring and alerts are live.
- [ ] Rollback is tested.
- [ ] Support is briefed.
- [ ] Go/no-go is recorded.

### SK-13.7 Tools and references

<a id="sk-13-7-tools-and-references"></a>

- Release checklist
- Monitoring dashboards
- Rollback runbook
- Status page

### SK-13.8 Inputs and outputs

<a id="sk-13-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Change set, verification evidence, risk assessment. |
| Outputs | Release decision, communication, rollback plan. |

### SK-13.9 Related skills

<a id="sk-13-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-12 | Skill | Implementation Verification |
| SK-72 | Skill | CI/CD |
| SK-76 | Skill | Incident Response |

### SK-13.10 Skill card

<a id="sk-13-10-skill-card"></a>

```yaml
name: Release Readiness
id: SK-13
domain: Engineering workflow
purpose: Decide whether a change is safe to ship and prepare the organization for it.
activate_when: >
  Before every production release, and especially for changes to critical paths.
do_not_activate_when: >
  When the change is a documentation edit with no runtime impact.
inputs: Change set, verification evidence, risk assessment.
outputs: Release decision, communication, rollback plan.
related: SK-12, SK-72, SK-76
review_cadence: quarterly
owner: agent skill system
```

### SK-13.11 Activation prompt

<a id="sk-13-11-activation-prompt"></a>

```text
Use the Release Readiness skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-70 - Logging and Observability

<a id="sk-70"></a>

| Field | Value |
| --- | --- |
| ID | SK-70 |
| Domain | Security and operations |
| Purpose | Make system behavior visible, diagnosable, and alertable without leaking sensitive data. |
| Order in library | 8 of 76 |

> **Purpose**
>
> Make system behavior visible, diagnosable, and alertable without leaking sensitive data.

### SK-70.1 Activation rules

<a id="sk-70-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When building a service, debugging production, or preparing for an incident. | When the system is a one-off local script. | Relevant project context and the stated inputs. |

### SK-70.2 Workflow

<a id="sk-70-2-workflow"></a>

1. Define the events and metrics that matter.

2. Use structured logs with a request ID.

3. Collect metrics, traces, and logs centrally.

4. Scrub secrets and personal data.

5. Create dashboards and alerts tied to runbooks.

6. Review alert quality.

### SK-70.3 Standards and best practices

<a id="sk-70-3-standards-and-best-practices"></a>

- Structured logs.
- Request IDs.
- Sensitive data scrubbed.
- Actionable alerts.
- Runbooks linked.

### SK-70.4 Implementation guidance

<a id="sk-70-4-implementation-guidance"></a>

Observability is the ability to ask questions about a system without shipping new code. Logs, metrics, and traces each answer different questions; use all three. Correlate them with a request ID so an investigation can move from symptom to cause.

Scrub secrets and personal data at the source, not only at the destination. Create alerts tied to user impact and link them to runbooks. Review alert quality regularly, because alert fatigue makes real incidents invisible.

### SK-70.5 Anti-patterns

<a id="sk-70-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Unstructured logs | Debugging is grep archaeology. | Use structured logs. |
| No request ID | Cross-service traces cannot be correlated. | Propagate a request ID. |
| Logging secrets | Leaks and compliance risk. | Scrub at source. |
| Alert noise | Real incidents are ignored. | Tune thresholds and link runbooks. |

### SK-70.6 Quality checks

<a id="sk-70-6-quality-checks"></a>

- [ ] Logs are structured.
- [ ] Request IDs are propagated.
- [ ] Metrics and traces exist.
- [ ] Sensitive data is scrubbed.
- [ ] Alerts are actionable.
- [ ] Runbooks are linked.

### SK-70.7 Tools and references

<a id="sk-70-7-tools-and-references"></a>

- OpenTelemetry
- Prometheus
- Grafana
- Sentry
- structured logger

### SK-70.8 Inputs and outputs

<a id="sk-70-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Service architecture, user journeys, SLOs. |
| Outputs | Observability stack with logs, metrics, traces, and alerts. |

### SK-70.9 Related skills

<a id="sk-70-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-06 | Skill | Systematic Debugging |
| SK-76 | Skill | Incident Response |
| SK-72 | Skill | CI/CD |

### SK-70.10 Skill card

<a id="sk-70-10-skill-card"></a>

```yaml
name: Logging and Observability
id: SK-70
domain: Security and operations
purpose: Make system behavior visible, diagnosable, and alertable without leaking sensitive data.
activate_when: >
  When building a service, debugging production, or preparing for an incident.
do_not_activate_when: >
  When the system is a one-off local script.
inputs: Service architecture, user journeys, SLOs.
outputs: Observability stack with logs, metrics, traces, and alerts.
related: SK-06, SK-76, SK-72
review_cadence: quarterly
owner: agent skill system
```

### SK-70.11 Activation prompt

<a id="sk-70-11-activation-prompt"></a>

```text
Use the Logging and Observability skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-71 - Backup and Recovery

<a id="sk-71"></a>

| Field | Value |
| --- | --- |
| ID | SK-71 |
| Domain | Security and operations |
| Purpose | Ensure data can be restored and service can recover after a failure. |
| Order in library | 9 of 76 |

> **Purpose**
>
> Ensure data can be restored and service can recover after a failure.

### SK-71.1 Activation rules

<a id="sk-71-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When defining data storage, recovery objectives, or a launch checklist. | When the system has no persistent data. | Relevant project context and the stated inputs. |

### SK-71.2 Workflow

<a id="sk-71-2-workflow"></a>

1. Define RTO and RPO for each data store.

2. Schedule automated backups to a separate location.

3. Encrypt and restrict access.

4. Test restores regularly.

5. Document the recovery runbook.

6. Run a full drill.

### SK-71.3 Standards and best practices

<a id="sk-71-3-standards-and-best-practices"></a>

- Separate storage.
- Encryption.
- Tested restores.
- Documented RTO and RPO.
- Regular drills.

### SK-71.4 Implementation guidance

<a id="sk-71-4-implementation-guidance"></a>

A backup that has never been restored is an assumption. Store backups in a separate account or region so the same incident cannot destroy both. Encrypt them and restrict access. Test restores on a regular cadence and measure the duration against the recovery objective.

Document the recovery runbook and run a full drill. Recovery involves credentials, DNS, infrastructure, and people; a plan that has never been exercised is a hypothesis.

### SK-71.5 Anti-patterns

<a id="sk-71-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Backups in the same region | A regional failure destroys both. | Replicate separately. |
| No restore testing | Corruption is discovered during an incident. | Test restores. |
| No RTO or RPO | Recovery expectations are undefined. | Define objectives. |
| No drill | The team freezes during a real outage. | Practice. |

### SK-71.6 Quality checks

<a id="sk-71-6-quality-checks"></a>

- [ ] RTO and RPO are defined.
- [ ] Backups are separate and encrypted.
- [ ] Restores are tested.
- [ ] The runbook exists.
- [ ] A drill was run.
- [ ] Recovery time was measured.

### SK-71.7 Tools and references

<a id="sk-71-7-tools-and-references"></a>

- Database backups
- Object storage replication
- Restore scripts
- Runbook

### SK-71.8 Inputs and outputs

<a id="sk-71-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Data stores, RTO/RPO, infrastructure. |
| Outputs | Backup and recovery plan with tested restores. |

### SK-71.9 Related skills

<a id="sk-71-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-55 | Skill | Database Migrations |
| SK-72 | Skill | CI/CD |
| SK-76 | Skill | Incident Response |

### SK-71.10 Skill card

<a id="sk-71-10-skill-card"></a>

```yaml
name: Backup and Recovery
id: SK-71
domain: Security and operations
purpose: Ensure data can be restored and service can recover after a failure.
activate_when: >
  When defining data storage, recovery objectives, or a launch checklist.
do_not_activate_when: >
  When the system has no persistent data.
inputs: Data stores, RTO/RPO, infrastructure.
outputs: Backup and recovery plan with tested restores.
related: SK-55, SK-72, SK-76
review_cadence: quarterly
owner: agent skill system
```

### SK-71.11 Activation prompt

<a id="sk-71-11-activation-prompt"></a>

```text
Use the Backup and Recovery skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-72 - CI/CD

<a id="sk-72"></a>

| Field | Value |
| --- | --- |
| ID | SK-72 |
| Domain | Security and operations |
| Purpose | Make integration, testing, and deployment repeatable, fast, and safe. |
| Order in library | 10 of 76 |

> **Purpose**
>
> Make integration, testing, and deployment repeatable, fast, and safe.

### SK-72.1 Activation rules

<a id="sk-72-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When setting up or improving a delivery pipeline. | When the project has no automated tests and no deployment process. | Relevant project context and the stated inputs. |

### SK-72.2 Workflow

<a id="sk-72-2-workflow"></a>

1. Define pipeline stages: lint, test, build, deploy.

2. Run on every pull request.

3. Cache dependencies and parallelize.

4. Deploy to staging automatically and production with approval.

5. Add smoke tests and rollback.

6. Measure duration and failure rate.

### SK-72.3 Standards and best practices

<a id="sk-72-3-standards-and-best-practices"></a>

- Fast feedback.
- Required checks.
- Staging parity.
- Production approval.
- Rollback tested.

### SK-72.4 Implementation guidance

<a id="sk-72-4-implementation-guidance"></a>

CI/CD turns deployment from a ceremony into a routine. The pipeline should fail fast on lint and tests, build once, and deploy the same artifact to staging and production. Keep it fast enough that developers do not bypass it.

Add smoke tests after deployment and a rollback path. Measure duration and failure rate; a pipeline that takes an hour encourages workarounds. Protect the main branch and require passing checks.

### SK-72.5 Anti-patterns

<a id="sk-72-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Manual deployments | Inconsistent and error-prone. | Automate. |
| Optional checks | Broken code merges. | Require checks. |
| No staging parity | Works in staging, fails in production. | Mirror production. |
| No rollback | A bad deploy becomes an outage. | Test rollback. |

### SK-72.6 Quality checks

<a id="sk-72-6-quality-checks"></a>

- [ ] Stages are defined.
- [ ] Checks are required.
- [ ] Staging mirrors production.
- [ ] Production requires approval.
- [ ] Smoke tests exist.
- [ ] Rollback is tested.

### SK-72.7 Tools and references

<a id="sk-72-7-tools-and-references"></a>

- GitHub Actions
- GitLab CI
- CircleCI
- ArgoCD
- Deployment platform

### SK-72.8 Inputs and outputs

<a id="sk-72-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Repository, test suite, environments, risk tolerance. |
| Outputs | CI/CD pipeline with stages, approvals, and rollback. |

### SK-72.9 Related skills

<a id="sk-72-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-13 | Skill | Release Readiness |
| SK-55 | Skill | Database Migrations |
| SK-68 | Skill | Dependency Security |

### SK-72.10 Skill card

<a id="sk-72-10-skill-card"></a>

```yaml
name: CI/CD
id: SK-72
domain: Security and operations
purpose: Make integration, testing, and deployment repeatable, fast, and safe.
activate_when: >
  When setting up or improving a delivery pipeline.
do_not_activate_when: >
  When the project has no automated tests and no deployment process.
inputs: Repository, test suite, environments, risk tolerance.
outputs: CI/CD pipeline with stages, approvals, and rollback.
related: SK-13, SK-55, SK-68
review_cadence: quarterly
owner: agent skill system
```

### SK-72.11 Activation prompt

<a id="sk-72-11-activation-prompt"></a>

```text
Use the CI/CD skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-73 - Containers and Kubernetes

<a id="sk-73"></a>

| Field | Value |
| --- | --- |
| ID | SK-73 |
| Domain | Security and operations |
| Purpose | Package and operate applications with reproducible, isolated environments. |
| Order in library | 11 of 76 |

> **Purpose**
>
> Package and operate applications with reproducible, isolated environments.

### SK-73.1 Activation rules

<a id="sk-73-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When containerizing a service or operating Kubernetes. | When a simpler platform-as-a-service deployment meets the need. | Relevant project context and the stated inputs. |

### SK-73.2 Workflow

<a id="sk-73-2-workflow"></a>

1. Write a minimal, multi-stage container image.

2. Run as a non-root user with a read-only filesystem where possible.

3. Define health checks and resource limits.

4. Configure probes, scaling, and rollout strategy.

5. Scan images and dependencies.

6. Test deployment and rollback.

### SK-73.3 Standards and best practices

<a id="sk-73-3-standards-and-best-practices"></a>

- Minimal images.
- Non-root.
- Resource limits.
- Health checks.
- Image scanning.

### SK-73.4 Implementation guidance

<a id="sk-73-4-implementation-guidance"></a>

Containers make environments reproducible, but they do not make them secure by default. Use minimal base images, multi-stage builds, non-root users, and read-only filesystems where possible. Set resource requests and limits so the scheduler can place and protect workloads.

Define liveness and readiness probes correctly: liveness should be cheap and dependency-free; readiness should reflect the ability to serve traffic. Scan images for vulnerabilities and test rollout and rollback.

### SK-73.5 Anti-patterns

<a id="sk-73-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Latest tag and huge images | Unpredictable and slow. | Pin versions and minimize. |
| Running as root | Container escape risk. | Use a non-root user. |
| No resource limits | Noisy neighbors and instability. | Set requests and limits. |
| Wrong probes | Restarts or traffic to unready pods. | Separate liveness and readiness. |

### SK-73.6 Quality checks

<a id="sk-73-6-quality-checks"></a>

- [ ] Images are minimal.
- [ ] Containers run as non-root.
- [ ] Resource limits are set.
- [ ] Probes are correct.
- [ ] Images are scanned.
- [ ] Rollout and rollback are tested.

### SK-73.7 Tools and references

<a id="sk-73-7-tools-and-references"></a>

- Docker
- Kubernetes
- Helm
- Trivy
- kubectl

### SK-73.8 Inputs and outputs

<a id="sk-73-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Application, deployment target, scaling needs. |
| Outputs | Container and Kubernetes deployment with probes and limits. |

### SK-73.9 Related skills

<a id="sk-73-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-72 | Skill | CI/CD |
| SK-68 | Skill | Dependency Security |
| SK-70 | Skill | Logging and Observability |

### SK-73.10 Skill card

<a id="sk-73-10-skill-card"></a>

```yaml
name: Containers and Kubernetes
id: SK-73
domain: Security and operations
purpose: Package and operate applications with reproducible, isolated environments.
activate_when: >
  When containerizing a service or operating Kubernetes.
do_not_activate_when: >
  When a simpler platform-as-a-service deployment meets the need.
inputs: Application, deployment target, scaling needs.
outputs: Container and Kubernetes deployment with probes and limits.
related: SK-72, SK-68, SK-70
review_cadence: quarterly
owner: agent skill system
```

### SK-73.11 Activation prompt

<a id="sk-73-11-activation-prompt"></a>

```text
Use the Containers and Kubernetes skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-74 - Infrastructure as Code

<a id="sk-74"></a>

| Field | Value |
| --- | --- |
| ID | SK-74 |
| Domain | Security and operations |
| Purpose | Define infrastructure in versioned, reviewable, reproducible code. |
| Order in library | 12 of 76 |

> **Purpose**
>
> Define infrastructure in versioned, reviewable, reproducible code.

### SK-74.1 Activation rules

<a id="sk-74-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When provisioning cloud resources or managing environments. | When the infrastructure is a single local machine. | Relevant project context and the stated inputs. |

### SK-74.2 Workflow

<a id="sk-74-2-workflow"></a>

1. Choose an IaC tool and state backend.

2. Define all production resources in code.

3. Use modules for reusable patterns.

4. Store state remotely with locking.

5. Review changes through pull requests.

6. Test in staging and plan before apply.

### SK-74.3 Standards and best practices

<a id="sk-74-3-standards-and-best-practices"></a>

- Everything in code.
- Remote state with locking.
- Review changes.
- Plan before apply.
- No secrets in code.

### SK-74.4 Implementation guidance

<a id="sk-74-4-implementation-guidance"></a>

Infrastructure as code makes environments reproducible and reviewable. Define all production resources in code, store state remotely with locking, and review changes through pull requests. Use modules for repeated patterns, but avoid over-abstraction.

Run plan before apply and test changes in staging. Never store secrets in code; use a secret manager. A dashboard change that is not in code will drift and cannot be recovered.

### SK-74.5 Anti-patterns

<a id="sk-74-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Manual dashboard changes | Drift and unrecoverable environments. | Move to code. |
| Local state | Corruption and collaboration issues. | Use remote state with locking. |
| Secrets in code | Leaks. | Use a secret manager. |
| No plan review | Destructive changes slip through. | Plan and review. |

### SK-74.6 Quality checks

<a id="sk-74-6-quality-checks"></a>

- [ ] Resources are in code.
- [ ] State is remote and locked.
- [ ] Changes are reviewed.
- [ ] Plan is checked.
- [ ] No secrets are in code.
- [ ] Staging was tested.

### SK-74.7 Tools and references

<a id="sk-74-7-tools-and-references"></a>

- Terraform
- Pulumi
- OpenTofu
- CloudFormation
- Ansible

### SK-74.8 Inputs and outputs

<a id="sk-74-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Cloud provider, environments, compliance. |
| Outputs | IaC modules with state, review, and testing. |

### SK-74.9 Related skills

<a id="sk-74-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-72 | Skill | CI/CD |
| SK-73 | Skill | Containers and Kubernetes |
| SK-66 | Skill | Secrets Management |

### SK-74.10 Skill card

<a id="sk-74-10-skill-card"></a>

```yaml
name: Infrastructure as Code
id: SK-74
domain: Security and operations
purpose: Define infrastructure in versioned, reviewable, reproducible code.
activate_when: >
  When provisioning cloud resources or managing environments.
do_not_activate_when: >
  When the infrastructure is a single local machine.
inputs: Cloud provider, environments, compliance.
outputs: IaC modules with state, review, and testing.
related: SK-72, SK-73, SK-66
review_cadence: quarterly
owner: agent skill system
```

### SK-74.11 Activation prompt

<a id="sk-74-11-activation-prompt"></a>

```text
Use the Infrastructure as Code skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-76 - Incident Response

<a id="sk-76"></a>

| Field | Value |
| --- | --- |
| ID | SK-76 |
| Domain | Security and operations |
| Purpose | Restore service quickly, communicate honestly, and learn from failure. |
| Order in library | 14 of 76 |

> **Purpose**
>
> Restore service quickly, communicate honestly, and learn from failure.

### SK-76.1 Activation rules

<a id="sk-76-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When an incident is detected or declared, and during drills. | When the issue is a routine bug with no user impact. | Relevant project context and the stated inputs. |

### SK-76.2 Workflow

<a id="sk-76-2-workflow"></a>

1. Declare severity and assign an incident commander.

2. Communicate the impact and the response.

3. Mitigate before diagnosing the root cause.

4. Preserve evidence and keep a timeline.

5. Restore service and verify recovery.

6. Write a blameless postmortem with actions.

### SK-76.3 Standards and best practices

<a id="sk-76-3-standards-and-best-practices"></a>

- Severity levels.
- Clear roles.
- Mitigate first.
- Honest communication.
- Blameless postmortem.

### SK-76.4 Implementation guidance

<a id="sk-76-4-implementation-guidance"></a>

Incident response is a coordination problem before it is a technical one. Assign an incident commander who owns decisions, a communications lead who owns user updates, and a technical lead who owns diagnosis. Mitigate before diagnosing, because restoring service is the priority.

Preserve evidence and keep a timeline so the postmortem is accurate. Communicate honestly, even when the news is bad. After recovery, write a blameless postmortem with concrete actions and owners, and track them to completion.

### SK-76.5 Anti-patterns

<a id="sk-76-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| No incident commander | Decisions are chaotic. | Assign a commander. |
| Diagnosing before mitigating | Outage lasts longer. | Mitigate first. |
| Silence | Users lose trust. | Communicate early and often. |
| Blame | People hide mistakes. | Use blameless review. |

### SK-76.6 Quality checks

<a id="sk-76-6-quality-checks"></a>

- [ ] Severity is declared.
- [ ] Roles are assigned.
- [ ] Mitigation is prioritized.
- [ ] Evidence is preserved.
- [ ] Recovery is verified.
- [ ] A postmortem exists with actions.

### SK-76.7 Tools and references

<a id="sk-76-7-tools-and-references"></a>

- Incident toolkit
- Status page
- Runbooks
- Postmortem template

### SK-76.8 Inputs and outputs

<a id="sk-76-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Incident, monitoring, runbooks, team. |
| Outputs | Restored service, timeline, postmortem, actions. |

### SK-76.9 Related skills

<a id="sk-76-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-07 | Skill | Root-Cause Analysis |
| SK-13 | Skill | Release Readiness |
| SK-70 | Skill | Logging and Observability |
| SK-71 | Skill | Backup and Recovery |

### SK-76.10 Skill card

<a id="sk-76-10-skill-card"></a>

```yaml
name: Incident Response
id: SK-76
domain: Security and operations
purpose: Restore service quickly, communicate honestly, and learn from failure.
activate_when: >
  When an incident is detected or declared, and during drills.
do_not_activate_when: >
  When the issue is a routine bug with no user impact.
inputs: Incident, monitoring, runbooks, team.
outputs: Restored service, timeline, postmortem, actions.
related: SK-07, SK-13, SK-70, SK-71
review_cadence: quarterly
owner: agent skill system
```

### SK-76.11 Activation prompt

<a id="sk-76-11-activation-prompt"></a>

```text
Use the Incident Response skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```
