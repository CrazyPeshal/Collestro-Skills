# Volume 12 - Failure Case Library (309 Failure Cases) (Part 3 of 4)

## Case 176: Webhook Signatures - Verification fails after body parsing

<a id="case-176-webhook-signatures-verification-fails-after-body-parsing"></a>

**Context.** This case concerns the symptom "Verification fails after body parsing" in the deployment & development workflow control Webhook Signatures. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Verification fails after body parsing

**Cause.** Body modified before verification

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use the raw body.

**Prevention.** Use the provider's signing secret. See the full implementation sequence in PR-059.

| Field | Value |
| --- | --- |
| Control | PR-059 - Webhook Signatures |
| Category | Deployment & Development Workflow |
| SLO | Unsigned webhook acceptance: Zero |
| First verification | Send a request with an invalid signature and confirm rejection. |
| Related controls | PR-027, PR-028, PR-077 |

## Case 177: Webhook Signatures - Secret leak

<a id="case-177-webhook-signatures-secret-leak"></a>

**Context.** This case concerns the symptom "Secret leak" in the deployment & development workflow control Webhook Signatures. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Secret leak

**Cause.** Secret stored in code or logs

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Use environment variables and rotate.

**Prevention.** Use the provider's signing secret. See the full implementation sequence in PR-059.

| Field | Value |
| --- | --- |
| Control | PR-059 - Webhook Signatures |
| Category | Deployment & Development Workflow |
| SLO | Unsigned webhook acceptance: Zero |
| First verification | Send a request with an invalid signature and confirm rejection. |
| Related controls | PR-027, PR-028, PR-077 |

## Case 178: Upload Limits - Disk fills up

<a id="case-178-upload-limits-disk-fills-up"></a>

**Context.** This case concerns the symptom "Disk fills up" in the deployment & development workflow control Upload Limits. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Disk fills up

**Cause.** No size limit

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Enforce a maximum.

**Prevention.** Set a maximum file size at the proxy and application layer. See the full implementation sequence in PR-060.

| Field | Value |
| --- | --- |
| Control | PR-060 - Upload Limits |
| Category | Deployment & Development Workflow |
| SLO | Oversized upload incidents: Zero |
| First verification | Upload an oversized file and confirm rejection. |
| Related controls | PR-048, PR-020, PR-060 |

## Case 179: Upload Limits - Malicious file executes

<a id="case-179-upload-limits-malicious-file-executes"></a>

**Context.** This case concerns the symptom "Malicious file executes" in the deployment & development workflow control Upload Limits. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Malicious file executes

**Cause.** Executable stored in web root

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Store outside and serve with a safe content type.

**Prevention.** Set a maximum file size at the proxy and application layer. See the full implementation sequence in PR-060.

| Field | Value |
| --- | --- |
| Control | PR-060 - Upload Limits |
| Category | Deployment & Development Workflow |
| SLO | Oversized upload incidents: Zero |
| First verification | Upload an oversized file and confirm rejection. |
| Related controls | PR-048, PR-020, PR-060 |

## Case 180: Upload Limits - Large upload crashes parser

<a id="case-180-upload-limits-large-upload-crashes-parser"></a>

**Context.** This case concerns the symptom "Large upload crashes parser" in the deployment & development workflow control Upload Limits. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Large upload crashes parser

**Cause.** No streaming

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Stream uploads.

**Prevention.** Set a maximum file size at the proxy and application layer. See the full implementation sequence in PR-060.

| Field | Value |
| --- | --- |
| Control | PR-060 - Upload Limits |
| Category | Deployment & Development Workflow |
| SLO | Oversized upload incidents: Zero |
| First verification | Upload an oversized file and confirm rejection. |
| Related controls | PR-048, PR-020, PR-060 |

## Case 181: Dependency Updates - Known vulnerability remains for months

<a id="case-181-dependency-updates-known-vulnerability-remains-for-months"></a>

**Context.** This case concerns the symptom "Known vulnerability remains for months" in the deployment & development workflow control Dependency Updates. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Known vulnerability remains for months

**Cause.** No scanning or ownership

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Automate scanning and assign owners.

**Prevention.** Enable automated dependency scanning. See the full implementation sequence in PR-061.

| Field | Value |
| --- | --- |
| Control | PR-061 - Dependency Updates |
| Category | Deployment & Development Workflow |
| SLO | Critical vulnerability remediation: Within 7 days |
| First verification | Confirm a known vulnerable test dependency is flagged. |
| Related controls | PR-061, PR-065, PR-066 |

## Case 182: Dependency Updates - Upgrade breaks the app

<a id="case-182-dependency-updates-upgrade-breaks-the-app"></a>

**Context.** This case concerns the symptom "Upgrade breaks the app" in the deployment & development workflow control Dependency Updates. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Upgrade breaks the app

**Cause.** No test coverage

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Expand tests before major upgrades.

**Prevention.** Enable automated dependency scanning. See the full implementation sequence in PR-061.

| Field | Value |
| --- | --- |
| Control | PR-061 - Dependency Updates |
| Category | Deployment & Development Workflow |
| SLO | Critical vulnerability remediation: Within 7 days |
| First verification | Confirm a known vulnerable test dependency is flagged. |
| Related controls | PR-061, PR-065, PR-066 |

## Case 183: Dependency Updates - Transitive dependency vulnerability

<a id="case-183-dependency-updates-transitive-dependency-vulnerability"></a>

**Context.** This case concerns the symptom "Transitive dependency vulnerability" in the deployment & development workflow control Dependency Updates. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Transitive dependency vulnerability

**Cause.** Lock file is stale

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Regenerate lock files regularly.

**Prevention.** Enable automated dependency scanning. See the full implementation sequence in PR-061.

| Field | Value |
| --- | --- |
| Control | PR-061 - Dependency Updates |
| Category | Deployment & Development Workflow |
| SLO | Critical vulnerability remediation: Within 7 days |
| First verification | Confirm a known vulnerable test dependency is flagged. |
| Related controls | PR-061, PR-065, PR-066 |

## Case 184: Least Privilege - Compromised service deletes data

<a id="case-184-least-privilege-compromised-service-deletes-data"></a>

**Context.** This case concerns the symptom "Compromised service deletes data" in the deployment & development workflow control Least Privilege. The control is owned by the security engineer and is classified as P0.

**Symptom.** Compromised service deletes data

**Cause.** Admin credentials used by a service

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Scope the service account.

**Prevention.** Inventory all service accounts and keys. See the full implementation sequence in PR-062.

| Field | Value |
| --- | --- |
| Control | PR-062 - Least Privilege |
| Category | Deployment & Development Workflow |
| SLO | Wildcard permission usage: Zero in production |
| First verification | Attempt an operation outside the granted scope and confirm denial. |
| Related controls | PR-057, PR-063, PR-062 |

## Case 185: Least Privilege - Developer has production write access

<a id="case-185-least-privilege-developer-has-production-write-access"></a>

**Context.** This case concerns the symptom "Developer has production write access" in the deployment & development workflow control Least Privilege. The control is owned by the security engineer and is classified as P0.

**Symptom.** Developer has production write access

**Cause.** Broad role assignment

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use just-in-time access.

**Prevention.** Inventory all service accounts and keys. See the full implementation sequence in PR-062.

| Field | Value |
| --- | --- |
| Control | PR-062 - Least Privilege |
| Category | Deployment & Development Workflow |
| SLO | Wildcard permission usage: Zero in production |
| First verification | Attempt an operation outside the granted scope and confirm denial. |
| Related controls | PR-057, PR-063, PR-062 |

## Case 186: Least Privilege - Unused keys accumulate

<a id="case-186-least-privilege-unused-keys-accumulate"></a>

**Context.** This case concerns the symptom "Unused keys accumulate" in the deployment & development workflow control Least Privilege. The control is owned by the security engineer and is classified as P0.

**Symptom.** Unused keys accumulate

**Cause.** No rotation or review

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Audit and revoke quarterly.

**Prevention.** Inventory all service accounts and keys. See the full implementation sequence in PR-062.

| Field | Value |
| --- | --- |
| Control | PR-062 - Least Privilege |
| Category | Deployment & Development Workflow |
| SLO | Wildcard permission usage: Zero in production |
| First verification | Attempt an operation outside the granted scope and confirm denial. |
| Related controls | PR-057, PR-063, PR-062 |

## Case 187: Git Branches - Broken main branch

<a id="case-187-git-branches-broken-main-branch"></a>

**Context.** This case concerns the symptom "Broken main branch" in the deployment & development workflow control Git Branches. The control is owned by the engineering manager and is classified as P1.

**Symptom.** Broken main branch

**Cause.** Direct pushes allowed

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Protect the branch.

**Prevention.** Protect main and require pull requests. See the full implementation sequence in PR-063.

| Field | Value |
| --- | --- |
| Control | PR-063 - Git Branches |
| Category | Deployment & Development Workflow |
| SLO | Direct pushes to main: Zero |
| First verification | Attempt a direct push to main and confirm rejection. |
| Related controls | PR-064, PR-065, PR-066 |

## Case 188: Git Branches - Review is bypassed

<a id="case-188-git-branches-review-is-bypassed"></a>

**Context.** This case concerns the symptom "Review is bypassed" in the deployment & development workflow control Git Branches. The control is owned by the engineering manager and is classified as P1.

**Symptom.** Review is bypassed

**Cause.** Admins are exempt

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Enforce protection for admins where feasible.

**Prevention.** Protect main and require pull requests. See the full implementation sequence in PR-063.

| Field | Value |
| --- | --- |
| Control | PR-063 - Git Branches |
| Category | Deployment & Development Workflow |
| SLO | Direct pushes to main: Zero |
| First verification | Attempt a direct push to main and confirm rejection. |
| Related controls | PR-064, PR-065, PR-066 |

## Case 189: Git Branches - Long-lived branches diverge

<a id="case-189-git-branches-long-lived-branches-diverge"></a>

**Context.** This case concerns the symptom "Long-lived branches diverge" in the deployment & development workflow control Git Branches. The control is owned by the engineering manager and is classified as P1.

**Symptom.** Long-lived branches diverge

**Cause.** No merge cadence

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Use short-lived branches and frequent merges.

**Prevention.** Protect main and require pull requests. See the full implementation sequence in PR-063.

| Field | Value |
| --- | --- |
| Control | PR-063 - Git Branches |
| Category | Deployment & Development Workflow |
| SLO | Direct pushes to main: Zero |
| First verification | Attempt a direct push to main and confirm rejection. |
| Related controls | PR-064, PR-065, PR-066 |

## Case 190: Code Review - Bugs reach production

<a id="case-190-code-review-bugs-reach-production"></a>

**Context.** This case concerns the symptom "Bugs reach production" in the deployment & development workflow control Code Review. The control is owned by the engineering manager and is classified as P1.

**Symptom.** Bugs reach production

**Cause.** Reviews are rubber-stamped

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Set clear criteria and require substantive review.

**Prevention.** Require at least one approval. See the full implementation sequence in PR-064.

| Field | Value |
| --- | --- |
| Control | PR-064 - Code Review |
| Category | Deployment & Development Workflow |
| SLO | Review turnaround: Under 24 hours |
| First verification | Confirm merges require approval. |
| Related controls | PR-063, PR-065, PR-065 |

## Case 191: Code Review - Reviews take days

<a id="case-191-code-review-reviews-take-days"></a>

**Context.** This case concerns the symptom "Reviews take days" in the deployment & development workflow control Code Review. The control is owned by the engineering manager and is classified as P1.

**Symptom.** Reviews take days

**Cause.** Large pull requests

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Keep changes small.

**Prevention.** Require at least one approval. See the full implementation sequence in PR-064.

| Field | Value |
| --- | --- |
| Control | PR-064 - Code Review |
| Category | Deployment & Development Workflow |
| SLO | Review turnaround: Under 24 hours |
| First verification | Confirm merges require approval. |
| Related controls | PR-063, PR-065, PR-065 |

## Case 192: Code Review - Knowledge silos

<a id="case-192-code-review-knowledge-silos"></a>

**Context.** This case concerns the symptom "Knowledge silos" in the deployment & development workflow control Code Review. The control is owned by the engineering manager and is classified as P1.

**Symptom.** Knowledge silos

**Cause.** Same reviewer always

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Rotate reviewers.

**Prevention.** Require at least one approval. See the full implementation sequence in PR-064.

| Field | Value |
| --- | --- |
| Control | PR-064 - Code Review |
| Category | Deployment & Development Workflow |
| SLO | Review turnaround: Under 24 hours |
| First verification | Confirm merges require approval. |
| Related controls | PR-063, PR-065, PR-065 |

## Case 193: Tests - Regression reaches production

<a id="case-193-tests-regression-reaches-production"></a>

**Context.** This case concerns the symptom "Regression reaches production" in the deployment & development workflow control Tests. The control is owned by the qa engineer and is classified as P0.

**Symptom.** Regression reaches production

**Cause.** No test for the changed path

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Add tests before changing critical logic.

**Prevention.** Identify critical user journeys. See the full implementation sequence in PR-065.

| Field | Value |
| --- | --- |
| Control | PR-065 - Tests |
| Category | Deployment & Development Workflow |
| SLO | Critical path coverage: 100% of signup, checkout, and auth |
| First verification | Confirm critical flows fail when behavior changes. |
| Related controls | PR-066, PR-067, PR-020 |

## Case 194: Tests - Tests are flaky

<a id="case-194-tests-tests-are-flaky"></a>

**Context.** This case concerns the symptom "Tests are flaky" in the deployment & development workflow control Tests. The control is owned by the qa engineer and is classified as P0.

**Symptom.** Tests are flaky

**Cause.** Timing or shared state

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Isolate state and avoid sleeps.

**Prevention.** Identify critical user journeys. See the full implementation sequence in PR-065.

| Field | Value |
| --- | --- |
| Control | PR-065 - Tests |
| Category | Deployment & Development Workflow |
| SLO | Critical path coverage: 100% of signup, checkout, and auth |
| First verification | Confirm critical flows fail when behavior changes. |
| Related controls | PR-066, PR-067, PR-020 |

## Case 195: Tests - Coverage is high but shallow

<a id="case-195-tests-coverage-is-high-but-shallow"></a>

**Context.** This case concerns the symptom "Coverage is high but shallow" in the deployment & development workflow control Tests. The control is owned by the qa engineer and is classified as P0.

**Symptom.** Coverage is high but shallow

**Cause.** Tests assert implementation details

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Test behavior, not internals.

**Prevention.** Identify critical user journeys. See the full implementation sequence in PR-065.

| Field | Value |
| --- | --- |
| Control | PR-065 - Tests |
| Category | Deployment & Development Workflow |
| SLO | Critical path coverage: 100% of signup, checkout, and auth |
| First verification | Confirm critical flows fail when behavior changes. |
| Related controls | PR-066, PR-067, PR-020 |

## Case 196: CI/CD - Broken code reaches main

<a id="case-196-ci-cd-broken-code-reaches-main"></a>

**Context.** This case concerns the symptom "Broken code reaches main" in the deployment & development workflow control CI/CD. The control is owned by the platform engineer and is classified as P1.

**Symptom.** Broken code reaches main

**Cause.** Checks are optional

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Make checks required.

**Prevention.** Define a pipeline with lint, test, build, and deploy stages. See the full implementation sequence in PR-066.

| Field | Value |
| --- | --- |
| Control | PR-066 - CI/CD |
| Category | Deployment & Development Workflow |
| SLO | Pipeline duration: Under 10 minutes |
| First verification | Push a failing test and confirm the pipeline blocks merge. |
| Related controls | PR-065, PR-063, PR-042 |

## Case 197: CI/CD - Pipeline is slow

<a id="case-197-ci-cd-pipeline-is-slow"></a>

**Context.** This case concerns the symptom "Pipeline is slow" in the deployment & development workflow control CI/CD. The control is owned by the platform engineer and is classified as P1.

**Symptom.** Pipeline is slow

**Cause.** No caching or parallelization

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Cache and parallelize.

**Prevention.** Define a pipeline with lint, test, build, and deploy stages. See the full implementation sequence in PR-066.

| Field | Value |
| --- | --- |
| Control | PR-066 - CI/CD |
| Category | Deployment & Development Workflow |
| SLO | Pipeline duration: Under 10 minutes |
| First verification | Push a failing test and confirm the pipeline blocks merge. |
| Related controls | PR-065, PR-063, PR-042 |

## Case 198: CI/CD - Deploy succeeds but app fails

<a id="case-198-ci-cd-deploy-succeeds-but-app-fails"></a>

**Context.** This case concerns the symptom "Deploy succeeds but app fails" in the deployment & development workflow control CI/CD. The control is owned by the platform engineer and is classified as P1.

**Symptom.** Deploy succeeds but app fails

**Cause.** No smoke test

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Add a post-deploy smoke test.

**Prevention.** Define a pipeline with lint, test, build, and deploy stages. See the full implementation sequence in PR-066.

| Field | Value |
| --- | --- |
| Control | PR-066 - CI/CD |
| Category | Deployment & Development Workflow |
| SLO | Pipeline duration: Under 10 minutes |
| First verification | Push a failing test and confirm the pipeline blocks merge. |
| Related controls | PR-065, PR-063, PR-042 |

## Case 199: Staging - Works in dev, fails in prod

<a id="case-199-staging-works-in-dev-fails-in-prod"></a>

**Context.** This case concerns the symptom "Works in dev, fails in prod" in the deployment & development workflow control Staging. The control is owned by the platform engineer and is classified as P1.

**Symptom.** Works in dev, fails in prod

**Cause.** Staging does not mirror production

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Increase parity.

**Prevention.** Provision staging with production-like infrastructure. See the full implementation sequence in PR-067.

| Field | Value |
| --- | --- |
| Control | PR-067 - Staging |
| Category | Deployment & Development Workflow |
| SLO | Production parity: Same versions and configuration |
| First verification | Confirm staging matches production configuration. |
| Related controls | PR-066, PR-068, PR-070 |

## Case 200: Staging - Staging is publicly accessible

<a id="case-200-staging-staging-is-publicly-accessible"></a>

**Context.** This case concerns the symptom "Staging is publicly accessible" in the deployment & development workflow control Staging. The control is owned by the platform engineer and is classified as P1.

**Symptom.** Staging is publicly accessible

**Cause.** No access control

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Restrict access.

**Prevention.** Provision staging with production-like infrastructure. See the full implementation sequence in PR-067.

| Field | Value |
| --- | --- |
| Control | PR-067 - Staging |
| Category | Deployment & Development Workflow |
| SLO | Production parity: Same versions and configuration |
| First verification | Confirm staging matches production configuration. |
| Related controls | PR-066, PR-068, PR-070 |

## Case 201: Staging - Staging data contains real PII

<a id="case-201-staging-staging-data-contains-real-pii"></a>

**Context.** This case concerns the symptom "Staging data contains real PII" in the deployment & development workflow control Staging. The control is owned by the platform engineer and is classified as P1.

**Symptom.** Staging data contains real PII

**Cause.** Data copied without anonymization

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Anonymize.

**Prevention.** Provision staging with production-like infrastructure. See the full implementation sequence in PR-067.

| Field | Value |
| --- | --- |
| Control | PR-067 - Staging |
| Category | Deployment & Development Workflow |
| SLO | Production parity: Same versions and configuration |
| First verification | Confirm staging matches production configuration. |
| Related controls | PR-066, PR-068, PR-070 |

## Case 202: Dev vs Prod - Developer deletes production data

<a id="case-202-dev-vs-prod-developer-deletes-production-data"></a>

**Context.** This case concerns the symptom "Developer deletes production data" in the deployment & development workflow control Dev vs Prod. The control is owned by the platform engineer and is classified as P0.

**Symptom.** Developer deletes production data

**Cause.** Shared database

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Separate environments.

**Prevention.** Use separate projects, accounts, or clusters. See the full implementation sequence in PR-068.

| Field | Value |
| --- | --- |
| Control | PR-068 - Dev vs Prod |
| Category | Deployment & Development Workflow |
| SLO | Environment separation violations: Zero |
| First verification | Confirm no production credentials exist in development. |
| Related controls | PR-067, PR-062, PR-084 |

## Case 203: Dev vs Prod - Production secrets leaked

<a id="case-203-dev-vs-prod-production-secrets-leaked"></a>

**Context.** This case concerns the symptom "Production secrets leaked" in the deployment & development workflow control Dev vs Prod. The control is owned by the platform engineer and is classified as P0.

**Symptom.** Production secrets leaked

**Cause.** Secrets copied to local

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use secret managers.

**Prevention.** Use separate projects, accounts, or clusters. See the full implementation sequence in PR-068.

| Field | Value |
| --- | --- |
| Control | PR-068 - Dev vs Prod |
| Category | Deployment & Development Workflow |
| SLO | Environment separation violations: Zero |
| First verification | Confirm no production credentials exist in development. |
| Related controls | PR-067, PR-062, PR-084 |

## Case 204: Dev vs Prod - Wrong environment deployed

<a id="case-204-dev-vs-prod-wrong-environment-deployed"></a>

**Context.** This case concerns the symptom "Wrong environment deployed" in the deployment & development workflow control Dev vs Prod. The control is owned by the platform engineer and is classified as P0.

**Symptom.** Wrong environment deployed

**Cause.** Ambiguous configuration

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Require explicit environment selection.

**Prevention.** Use separate projects, accounts, or clusters. See the full implementation sequence in PR-068.

| Field | Value |
| --- | --- |
| Control | PR-068 - Dev vs Prod |
| Category | Deployment & Development Workflow |
| SLO | Environment separation violations: Zero |
| First verification | Confirm no production credentials exist in development. |
| Related controls | PR-067, PR-062, PR-084 |

## Case 205: Preview Deploys - Preview shows stale data

<a id="case-205-preview-deploys-preview-shows-stale-data"></a>

**Context.** This case concerns the symptom "Preview shows stale data" in the deployment & development workflow control Preview Deploys. The control is owned by the platform engineer and is classified as P2.

**Symptom.** Preview shows stale data

**Cause.** No seed step

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Seed data on creation.

**Prevention.** Integrate preview deployments with the pull request workflow. See the full implementation sequence in PR-069.

| Field | Value |
| --- | --- |
| Control | PR-069 - Preview Deploys |
| Category | Deployment & Development Workflow |
| SLO | Preview availability: Under 3 minutes after push |
| First verification | Open a pull request and confirm a preview URL appears. |
| Related controls | PR-066, PR-067, PR-070 |

## Case 206: Preview Deploys - Preview is public

<a id="case-206-preview-deploys-preview-is-public"></a>

**Context.** This case concerns the symptom "Preview is public" in the deployment & development workflow control Preview Deploys. The control is owned by the platform engineer and is classified as P2.

**Symptom.** Preview is public

**Cause.** No access control

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Protect it.

**Prevention.** Integrate preview deployments with the pull request workflow. See the full implementation sequence in PR-069.

| Field | Value |
| --- | --- |
| Control | PR-069 - Preview Deploys |
| Category | Deployment & Development Workflow |
| SLO | Preview availability: Under 3 minutes after push |
| First verification | Open a pull request and confirm a preview URL appears. |
| Related controls | PR-066, PR-067, PR-070 |

## Case 207: Preview Deploys - Previews accumulate

<a id="case-207-preview-deploys-previews-accumulate"></a>

**Context.** This case concerns the symptom "Previews accumulate" in the deployment & development workflow control Preview Deploys. The control is owned by the platform engineer and is classified as P2.

**Symptom.** Previews accumulate

**Cause.** No teardown

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Delete on merge or close.

**Prevention.** Integrate preview deployments with the pull request workflow. See the full implementation sequence in PR-069.

| Field | Value |
| --- | --- |
| Control | PR-069 - Preview Deploys |
| Category | Deployment & Development Workflow |
| SLO | Preview availability: Under 3 minutes after push |
| First verification | Open a pull request and confirm a preview URL appears. |
| Related controls | PR-066, PR-067, PR-070 |

## Case 208: Seed Data - New developer waits days for data

<a id="case-208-seed-data-new-developer-waits-days-for-data"></a>

**Context.** This case concerns the symptom "New developer waits days for data" in the deployment & development workflow control Seed Data. The control is owned by the backend engineer and is classified as P2.

**Symptom.** New developer waits days for data

**Cause.** No seed scripts

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Create them.

**Prevention.** Define a representative dataset. See the full implementation sequence in PR-070.

| Field | Value |
| --- | --- |
| Control | PR-070 - Seed Data |
| Category | Deployment & Development Workflow |
| SLO | Environment setup time: Under 30 minutes |
| First verification | Run the seed on an empty database and confirm the app is usable. |
| Related controls | PR-067, PR-068, PR-070 |

## Case 209: Seed Data - Seed creates duplicates

<a id="case-209-seed-data-seed-creates-duplicates"></a>

**Context.** This case concerns the symptom "Seed creates duplicates" in the deployment & development workflow control Seed Data. The control is owned by the backend engineer and is classified as P2.

**Symptom.** Seed creates duplicates

**Cause.** Script is not idempotent

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use upserts.

**Prevention.** Define a representative dataset. See the full implementation sequence in PR-070.

| Field | Value |
| --- | --- |
| Control | PR-070 - Seed Data |
| Category | Deployment & Development Workflow |
| SLO | Environment setup time: Under 30 minutes |
| First verification | Run the seed on an empty database and confirm the app is usable. |
| Related controls | PR-067, PR-068, PR-070 |

## Case 210: Seed Data - Seed data reaches production

<a id="case-210-seed-data-seed-data-reaches-production"></a>

**Context.** This case concerns the symptom "Seed data reaches production" in the deployment & development workflow control Seed Data. The control is owned by the backend engineer and is classified as P2.

**Symptom.** Seed data reaches production

**Cause.** Unsafe environment detection

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Guard with an environment check.

**Prevention.** Define a representative dataset. See the full implementation sequence in PR-070.

| Field | Value |
| --- | --- |
| Control | PR-070 - Seed Data |
| Category | Deployment & Development Workflow |
| SLO | Environment setup time: Under 30 minutes |
| First verification | Run the seed on an empty database and confirm the app is usable. |
| Related controls | PR-067, PR-068, PR-070 |

## Case 211: Versioning - Clients break unexpectedly

<a id="case-211-versioning-clients-break-unexpectedly"></a>

**Context.** This case concerns the symptom "Clients break unexpectedly" in the deployment & development workflow control Versioning. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Clients break unexpectedly

**Cause.** Breaking change without a version bump

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Increment the major version.

**Prevention.** Adopt semantic versioning. See the full implementation sequence in PR-071.

| Field | Value |
| --- | --- |
| Control | PR-071 - Versioning |
| Category | Deployment & Development Workflow |
| SLO | Undocumented breaking changes: Zero |
| First verification | Confirm the version is visible in the API response and docs. |
| Related controls | PR-072, PR-035, PR-075 |

## Case 212: Versioning - Version drift

<a id="case-212-versioning-version-drift"></a>

**Context.** This case concerns the symptom "Version drift" in the deployment & development workflow control Versioning. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Version drift

**Cause.** No single source of version truth

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Automate versioning from the release pipeline.

**Prevention.** Adopt semantic versioning. See the full implementation sequence in PR-071.

| Field | Value |
| --- | --- |
| Control | PR-071 - Versioning |
| Category | Deployment & Development Workflow |
| SLO | Undocumented breaking changes: Zero |
| First verification | Confirm the version is visible in the API response and docs. |
| Related controls | PR-072, PR-035, PR-075 |

## Case 213: Versioning - Old version supported forever

<a id="case-213-versioning-old-version-supported-forever"></a>

**Context.** This case concerns the symptom "Old version supported forever" in the deployment & development workflow control Versioning. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Old version supported forever

**Cause.** No sunset policy

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Publish a deprecation schedule.

**Prevention.** Adopt semantic versioning. See the full implementation sequence in PR-071.

| Field | Value |
| --- | --- |
| Control | PR-071 - Versioning |
| Category | Deployment & Development Workflow |
| SLO | Undocumented breaking changes: Zero |
| First verification | Confirm the version is visible in the API response and docs. |
| Related controls | PR-072, PR-035, PR-075 |

## Case 214: Changelogs - Users do not know about new features

<a id="case-214-changelogs-users-do-not-know-about-new-features"></a>

**Context.** This case concerns the symptom "Users do not know about new features" in the deployment & development workflow control Changelogs. The control is owned by the product manager and is classified as P2.

**Symptom.** Users do not know about new features

**Cause.** No changelog

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Publish one.

**Prevention.** Create a changelog file or page. See the full implementation sequence in PR-072.

| Field | Value |
| --- | --- |
| Control | PR-072 - Changelogs |
| Category | Deployment & Development Workflow |
| SLO | Changelog coverage: 100% of releases |
| First verification | Confirm the changelog is updated with each release. |
| Related controls | PR-071, PR-072, STATE-40 |

## Case 215: Changelogs - Changelog is unreadable

<a id="case-215-changelogs-changelog-is-unreadable"></a>

**Context.** This case concerns the symptom "Changelog is unreadable" in the deployment & development workflow control Changelogs. The control is owned by the product manager and is classified as P2.

**Symptom.** Changelog is unreadable

**Cause.** Only commit messages

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Write user-facing notes.

**Prevention.** Create a changelog file or page. See the full implementation sequence in PR-072.

| Field | Value |
| --- | --- |
| Control | PR-072 - Changelogs |
| Category | Deployment & Development Workflow |
| SLO | Changelog coverage: 100% of releases |
| First verification | Confirm the changelog is updated with each release. |
| Related controls | PR-071, PR-072, STATE-40 |

## Case 216: Changelogs - Security notes leak details

<a id="case-216-changelogs-security-notes-leak-details"></a>

**Context.** This case concerns the symptom "Security notes leak details" in the deployment & development workflow control Changelogs. The control is owned by the product manager and is classified as P2.

**Symptom.** Security notes leak details

**Cause.** Overly specific disclosure

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Summarize and link to the advisory.

**Prevention.** Create a changelog file or page. See the full implementation sequence in PR-072.

| Field | Value |
| --- | --- |
| Control | PR-072 - Changelogs |
| Category | Deployment & Development Workflow |
| SLO | Changelog coverage: 100% of releases |
| First verification | Confirm the changelog is updated with each release. |
| Related controls | PR-071, PR-072, STATE-40 |

## Case 217: Infrastructure as Code - Environment cannot be recreated

<a id="case-217-infrastructure-as-code-environment-cannot-be-recreated"></a>

**Context.** This case concerns the symptom "Environment cannot be recreated" in the deployment & development workflow control Infrastructure as Code. The control is owned by the platform engineer and is classified as P1.

**Symptom.** Environment cannot be recreated

**Cause.** Manual dashboard changes

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Move to code.

**Prevention.** Choose an IaC tool. See the full implementation sequence in PR-073.

| Field | Value |
| --- | --- |
| Control | PR-073 - Infrastructure as Code |
| Category | Deployment & Development Workflow |
| SLO | Infrastructure coverage: 100% of production resources |
| First verification | Destroy and recreate a staging environment from code. |
| Related controls | PR-068, PR-073, PR-103 |

## Case 218: Infrastructure as Code - State is corrupted

<a id="case-218-infrastructure-as-code-state-is-corrupted"></a>

**Context.** This case concerns the symptom "State is corrupted" in the deployment & development workflow control Infrastructure as Code. The control is owned by the platform engineer and is classified as P1.

**Symptom.** State is corrupted

**Cause.** Local state file

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use remote state with locking.

**Prevention.** Choose an IaC tool. See the full implementation sequence in PR-073.

| Field | Value |
| --- | --- |
| Control | PR-073 - Infrastructure as Code |
| Category | Deployment & Development Workflow |
| SLO | Infrastructure coverage: 100% of production resources |
| First verification | Destroy and recreate a staging environment from code. |
| Related controls | PR-068, PR-073, PR-103 |

## Case 219: Infrastructure as Code - Secrets in code

<a id="case-219-infrastructure-as-code-secrets-in-code"></a>

**Context.** This case concerns the symptom "Secrets in code" in the deployment & development workflow control Infrastructure as Code. The control is owned by the platform engineer and is classified as P1.

**Symptom.** Secrets in code

**Cause.** Hardcoded credentials

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Use a secret manager.

**Prevention.** Choose an IaC tool. See the full implementation sequence in PR-073.

| Field | Value |
| --- | --- |
| Control | PR-073 - Infrastructure as Code |
| Category | Deployment & Development Workflow |
| SLO | Infrastructure coverage: 100% of production resources |
| First verification | Destroy and recreate a staging environment from code. |
| Related controls | PR-068, PR-073, PR-103 |

## Case 220: DNS - Site goes down after a change

<a id="case-220-dns-site-goes-down-after-a-change"></a>

**Context.** This case concerns the symptom "Site goes down after a change" in the deployment & development workflow control DNS. The control is owned by the platform engineer and is classified as P1.

**Symptom.** Site goes down after a change

**Cause.** Incorrect record

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Validate and stage changes.

**Prevention.** Document all DNS records. See the full implementation sequence in PR-074.

| Field | Value |
| --- | --- |
| Control | PR-074 - DNS |
| Category | Deployment & Development Workflow |
| SLO | DNS-related outage time: Under 5 minutes |
| First verification | Confirm the domain resolves from multiple regions. |
| Related controls | PR-075, PR-073, PR-036 |

## Case 221: DNS - Migration cannot be rolled back

<a id="case-221-dns-migration-cannot-be-rolled-back"></a>

**Context.** This case concerns the symptom "Migration cannot be rolled back" in the deployment & development workflow control DNS. The control is owned by the platform engineer and is classified as P1.

**Symptom.** Migration cannot be rolled back

**Cause.** TTL is too high

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Lower TTL in advance.

**Prevention.** Document all DNS records. See the full implementation sequence in PR-074.

| Field | Value |
| --- | --- |
| Control | PR-074 - DNS |
| Category | Deployment & Development Workflow |
| SLO | DNS-related outage time: Under 5 minutes |
| First verification | Confirm the domain resolves from multiple regions. |
| Related controls | PR-075, PR-073, PR-036 |

## Case 222: DNS - Email stops working

<a id="case-222-dns-email-stops-working"></a>

**Context.** This case concerns the symptom "Email stops working" in the deployment & development workflow control DNS. The control is owned by the platform engineer and is classified as P1.

**Symptom.** Email stops working

**Cause.** MX record changed accidentally

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Protect critical records.

**Prevention.** Document all DNS records. See the full implementation sequence in PR-074.

| Field | Value |
| --- | --- |
| Control | PR-074 - DNS |
| Category | Deployment & Development Workflow |
| SLO | DNS-related outage time: Under 5 minutes |
| First verification | Confirm the domain resolves from multiple regions. |
| Related controls | PR-075, PR-073, PR-036 |

## Case 223: SSL Renewal - Certificate expires

<a id="case-223-ssl-renewal-certificate-expires"></a>

**Context.** This case concerns the symptom "Certificate expires" in the deployment & development workflow control SSL Renewal. The control is owned by the platform engineer and is classified as P0.

**Symptom.** Certificate expires

**Cause.** No automated renewal

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Automate renewal.

**Prevention.** Enable automated renewal. See the full implementation sequence in PR-075.

| Field | Value |
| --- | --- |
| Control | PR-075 - SSL Renewal |
| Category | Deployment & Development Workflow |
| SLO | Certificate-related outage: Zero |
| First verification | Confirm auto-renewal is scheduled. |
| Related controls | PR-074, PR-052, PR-036 |

## Case 224: SSL Renewal - Renewal fails silently

<a id="case-224-ssl-renewal-renewal-fails-silently"></a>

**Context.** This case concerns the symptom "Renewal fails silently" in the deployment & development workflow control SSL Renewal. The control is owned by the platform engineer and is classified as P0.

**Symptom.** Renewal fails silently

**Cause.** No monitoring

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Monitor expiry and alert.

**Prevention.** Enable automated renewal. See the full implementation sequence in PR-075.

| Field | Value |
| --- | --- |
| Control | PR-075 - SSL Renewal |
| Category | Deployment & Development Workflow |
| SLO | Certificate-related outage: Zero |
| First verification | Confirm auto-renewal is scheduled. |
| Related controls | PR-074, PR-052, PR-036 |

## Case 225: SSL Renewal - Users see warnings

<a id="case-225-ssl-renewal-users-see-warnings"></a>

**Context.** This case concerns the symptom "Users see warnings" in the deployment & development workflow control SSL Renewal. The control is owned by the platform engineer and is classified as P0.

**Symptom.** Users see warnings

**Cause.** Chain is incomplete

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Install the full chain.

**Prevention.** Enable automated renewal. See the full implementation sequence in PR-075.

| Field | Value |
| --- | --- |
| Control | PR-075 - SSL Renewal |
| Category | Deployment & Development Workflow |
| SLO | Certificate-related outage: Zero |
| First verification | Confirm auto-renewal is scheduled. |
| Related controls | PR-074, PR-052, PR-036 |

## Case 226: Email SPF + DKIM - Password resets land in spam

<a id="case-226-email-spf-dkim-password-resets-land-in-spam"></a>

**Context.** This case concerns the symptom "Password resets land in spam" in the email, payments & billing control Email SPF + DKIM. The control is owned by the platform engineer and is classified as P1.

**Symptom.** Password resets land in spam

**Cause.** No SPF or DKIM

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Configure authentication.

**Prevention.** Publish an SPF record listing authorized senders. See the full implementation sequence in PR-076.

| Field | Value |
| --- | --- |
| Control | PR-076 - Email SPF + DKIM |
| Category | Email, Payments & Billing |
| SLO | Inbox placement rate: Above 95% |
| First verification | Send a test email and confirm SPF, DKIM, and DMARC pass. |
| Related controls | PR-077, PR-024, PR-086 |

## Case 227: Email SPF + DKIM - Mail is rejected

<a id="case-227-email-spf-dkim-mail-is-rejected"></a>

**Context.** This case concerns the symptom "Mail is rejected" in the email, payments & billing control Email SPF + DKIM. The control is owned by the platform engineer and is classified as P1.

**Symptom.** Mail is rejected

**Cause.** SPF too strict or incorrect

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Fix the include list.

**Prevention.** Publish an SPF record listing authorized senders. See the full implementation sequence in PR-076.

| Field | Value |
| --- | --- |
| Control | PR-076 - Email SPF + DKIM |
| Category | Email, Payments & Billing |
| SLO | Inbox placement rate: Above 95% |
| First verification | Send a test email and confirm SPF, DKIM, and DMARC pass. |
| Related controls | PR-077, PR-024, PR-086 |

## Case 228: Email SPF + DKIM - Spoofing damages the brand

<a id="case-228-email-spf-dkim-spoofing-damages-the-brand"></a>

**Context.** This case concerns the symptom "Spoofing damages the brand" in the email, payments & billing control Email SPF + DKIM. The control is owned by the platform engineer and is classified as P1.

**Symptom.** Spoofing damages the brand

**Cause.** No DMARC policy

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Publish DMARC.

**Prevention.** Publish an SPF record listing authorized senders. See the full implementation sequence in PR-076.

| Field | Value |
| --- | --- |
| Control | PR-076 - Email SPF + DKIM |
| Category | Email, Payments & Billing |
| SLO | Inbox placement rate: Above 95% |
| First verification | Send a test email and confirm SPF, DKIM, and DMARC pass. |
| Related controls | PR-077, PR-024, PR-086 |

## Case 229: Stripe Webhooks - User gets free access

<a id="case-229-stripe-webhooks-user-gets-free-access"></a>

**Context.** This case concerns the symptom "User gets free access" in the email, payments & billing control Stripe Webhooks. The control is owned by the backend engineer and is classified as P0.

**Symptom.** User gets free access

**Cause.** Redirect trusted instead of webhook

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Activate only from verified webhooks.

**Prevention.** Verify webhook signatures. See the full implementation sequence in PR-077.

| Field | Value |
| --- | --- |
| Control | PR-077 - Stripe Webhooks |
| Category | Email, Payments & Billing |
| SLO | Payment reconciliation mismatch: Zero |
| First verification | Complete a test payment and confirm the entitlement activates without relying on the redirect. |
| Related controls | PR-059, PR-027, PR-078 |

## Case 230: Stripe Webhooks - Subscription does not renew

<a id="case-230-stripe-webhooks-subscription-does-not-renew"></a>

**Context.** This case concerns the symptom "Subscription does not renew" in the email, payments & billing control Stripe Webhooks. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Subscription does not renew

**Cause.** Invoice webhook not handled

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Handle invoice events.

**Prevention.** Verify webhook signatures. See the full implementation sequence in PR-077.

| Field | Value |
| --- | --- |
| Control | PR-077 - Stripe Webhooks |
| Category | Email, Payments & Billing |
| SLO | Payment reconciliation mismatch: Zero |
| First verification | Complete a test payment and confirm the entitlement activates without relying on the redirect. |
| Related controls | PR-059, PR-027, PR-078 |

## Case 231: Stripe Webhooks - Duplicate extension

<a id="case-231-stripe-webhooks-duplicate-extension"></a>

**Context.** This case concerns the symptom "Duplicate extension" in the email, payments & billing control Stripe Webhooks. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Duplicate extension

**Cause.** Webhook retried

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Make handlers idempotent.

**Prevention.** Verify webhook signatures. See the full implementation sequence in PR-077.

| Field | Value |
| --- | --- |
| Control | PR-077 - Stripe Webhooks |
| Category | Email, Payments & Billing |
| SLO | Payment reconciliation mismatch: Zero |
| First verification | Complete a test payment and confirm the entitlement activates without relying on the redirect. |
| Related controls | PR-059, PR-027, PR-078 |

## Case 232: Failed Payments - Paying customer silently loses access

<a id="case-232-failed-payments-paying-customer-silently-loses-access"></a>

**Context.** This case concerns the symptom "Paying customer silently loses access" in the email, payments & billing control Failed Payments. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Paying customer silently loses access

**Cause.** No dunning

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Retry and notify.

**Prevention.** Detect failed payments from webhooks. See the full implementation sequence in PR-078.

| Field | Value |
| --- | --- |
| Control | PR-078 - Failed Payments |
| Category | Email, Payments & Billing |
| SLO | Involuntary churn rate: Under 1% per month |
| First verification | Simulate a declined card and confirm retries and emails fire. |
| Related controls | PR-077, PR-079, PR-032 |

## Case 233: Failed Payments - Customer never updates the card

<a id="case-233-failed-payments-customer-never-updates-the-card"></a>

**Context.** This case concerns the symptom "Customer never updates the card" in the email, payments & billing control Failed Payments. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Customer never updates the card

**Cause.** No secure update link

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Send a link.

**Prevention.** Detect failed payments from webhooks. See the full implementation sequence in PR-078.

| Field | Value |
| --- | --- |
| Control | PR-078 - Failed Payments |
| Category | Email, Payments & Billing |
| SLO | Involuntary churn rate: Under 1% per month |
| First verification | Simulate a declined card and confirm retries and emails fire. |
| Related controls | PR-077, PR-079, PR-032 |

## Case 234: Failed Payments - Data deleted on failure

<a id="case-234-failed-payments-data-deleted-on-failure"></a>

**Context.** This case concerns the symptom "Data deleted on failure" in the email, payments & billing control Failed Payments. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Data deleted on failure

**Cause.** No retention policy

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Preserve data and offer export.

**Prevention.** Detect failed payments from webhooks. See the full implementation sequence in PR-078.

| Field | Value |
| --- | --- |
| Control | PR-078 - Failed Payments |
| Category | Email, Payments & Billing |
| SLO | Involuntary churn rate: Under 1% per month |
| First verification | Simulate a declined card and confirm retries and emails fire. |
| Related controls | PR-077, PR-079, PR-032 |

## Case 235: Refunds - Refund issued but access remains

<a id="case-235-refunds-refund-issued-but-access-remains"></a>

**Context.** This case concerns the symptom "Refund issued but access remains" in the email, payments & billing control Refunds. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Refund issued but access remains

**Cause.** Entitlement not revoked

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Revoke on refund.

**Prevention.** Expose a refund flow in the admin interface. See the full implementation sequence in PR-079.

| Field | Value |
| --- | --- |
| Control | PR-079 - Refunds |
| Category | Email, Payments & Billing |
| SLO | Refund processing time: Under 24 hours |
| First verification | Process a full and a partial refund in test mode. |
| Related controls | PR-078, PR-080, PR-082 |

## Case 236: Refunds - Partial refund miscalculated

<a id="case-236-refunds-partial-refund-miscalculated"></a>

**Context.** This case concerns the symptom "Partial refund miscalculated" in the email, payments & billing control Refunds. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Partial refund miscalculated

**Cause.** Tax and fees ignored

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Calculate from the net amount.

**Prevention.** Expose a refund flow in the admin interface. See the full implementation sequence in PR-079.

| Field | Value |
| --- | --- |
| Control | PR-079 - Refunds |
| Category | Email, Payments & Billing |
| SLO | Refund processing time: Under 24 hours |
| First verification | Process a full and a partial refund in test mode. |
| Related controls | PR-078, PR-080, PR-082 |

## Case 237: Refunds - Customer not notified

<a id="case-237-refunds-customer-not-notified"></a>

**Context.** This case concerns the symptom "Customer not notified" in the email, payments & billing control Refunds. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Customer not notified

**Cause.** No email

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Send confirmation.

**Prevention.** Expose a refund flow in the admin interface. See the full implementation sequence in PR-079.

| Field | Value |
| --- | --- |
| Control | PR-079 - Refunds |
| Category | Email, Payments & Billing |
| SLO | Refund processing time: Under 24 hours |
| First verification | Process a full and a partial refund in test mode. |
| Related controls | PR-078, PR-080, PR-082 |

## Case 238: Proration - Customer overcharged on upgrade

<a id="case-238-proration-customer-overcharged-on-upgrade"></a>

**Context.** This case concerns the symptom "Customer overcharged on upgrade" in the email, payments & billing control Proration. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Customer overcharged on upgrade

**Cause.** No proration

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Enable proration.

**Prevention.** Use provider proration or implement a day-based calculation. See the full implementation sequence in PR-080.

| Field | Value |
| --- | --- |
| Control | PR-080 - Proration |
| Category | Email, Payments & Billing |
| SLO | Proration-related disputes: Zero |
| First verification | Upgrade mid-cycle and confirm the prorated charge is correct. |
| Related controls | PR-077, PR-081, PR-083 |

## Case 239: Proration - Customer undercharged on downgrade

<a id="case-239-proration-customer-undercharged-on-downgrade"></a>

**Context.** This case concerns the symptom "Customer undercharged on downgrade" in the email, payments & billing control Proration. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Customer undercharged on downgrade

**Cause.** Credit not applied

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Apply credits.

**Prevention.** Use provider proration or implement a day-based calculation. See the full implementation sequence in PR-080.

| Field | Value |
| --- | --- |
| Control | PR-080 - Proration |
| Category | Email, Payments & Billing |
| SLO | Proration-related disputes: Zero |
| First verification | Upgrade mid-cycle and confirm the prorated charge is correct. |
| Related controls | PR-077, PR-081, PR-083 |

## Case 240: Proration - Tax calculated on the wrong amount

<a id="case-240-proration-tax-calculated-on-the-wrong-amount"></a>

**Context.** This case concerns the symptom "Tax calculated on the wrong amount" in the email, payments & billing control Proration. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Tax calculated on the wrong amount

**Cause.** Tax applied before proration

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Calculate after proration.

**Prevention.** Use provider proration or implement a day-based calculation. See the full implementation sequence in PR-080.

| Field | Value |
| --- | --- |
| Control | PR-080 - Proration |
| Category | Email, Payments & Billing |
| SLO | Proration-related disputes: Zero |
| First verification | Upgrade mid-cycle and confirm the prorated charge is correct. |
| Related controls | PR-077, PR-081, PR-083 |

## Case 241: Sales Tax and VAT - Under-collected tax

<a id="case-241-sales-tax-and-vat-under-collected-tax"></a>

**Context.** This case concerns the symptom "Under-collected tax" in the email, payments & billing control Sales Tax and VAT. The control is owned by the finance lead and is classified as P1.

**Symptom.** Under-collected tax

**Cause.** Nexus not identified

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Review nexus with a tax advisor.

**Prevention.** Identify the jurisdictions where you have nexus. See the full implementation sequence in PR-081.

| Field | Value |
| --- | --- |
| Control | PR-081 - Sales Tax and VAT |
| Category | Email, Payments & Billing |
| SLO | Tax calculation accuracy: 100% for configured jurisdictions |
| First verification | Calculate tax for several jurisdictions and confirm rates. |
| Related controls | PR-080, PR-082, PR-076 |

## Case 242: Sales Tax and VAT - Customer charged wrong rate

<a id="case-242-sales-tax-and-vat-customer-charged-wrong-rate"></a>

**Context.** This case concerns the symptom "Customer charged wrong rate" in the email, payments & billing control Sales Tax and VAT. The control is owned by the finance lead and is classified as P1.

**Symptom.** Customer charged wrong rate

**Cause.** Location detected incorrectly

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Validate billing address.

**Prevention.** Identify the jurisdictions where you have nexus. See the full implementation sequence in PR-081.

| Field | Value |
| --- | --- |
| Control | PR-081 - Sales Tax and VAT |
| Category | Email, Payments & Billing |
| SLO | Tax calculation accuracy: 100% for configured jurisdictions |
| First verification | Calculate tax for several jurisdictions and confirm rates. |
| Related controls | PR-080, PR-082, PR-076 |

## Case 243: Sales Tax and VAT - Audit failure

<a id="case-243-sales-tax-and-vat-audit-failure"></a>

**Context.** This case concerns the symptom "Audit failure" in the email, payments & billing control Sales Tax and VAT. The control is owned by the finance lead and is classified as P1.

**Symptom.** Audit failure

**Cause.** No stored calculation

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Store the calculation.

**Prevention.** Identify the jurisdictions where you have nexus. See the full implementation sequence in PR-081.

| Field | Value |
| --- | --- |
| Control | PR-081 - Sales Tax and VAT |
| Category | Email, Payments & Billing |
| SLO | Tax calculation accuracy: 100% for configured jurisdictions |
| First verification | Calculate tax for several jurisdictions and confirm rates. |
| Related controls | PR-080, PR-082, PR-076 |

## Case 244: Invoices - Invoice missing required fields

<a id="case-244-invoices-invoice-missing-required-fields"></a>

**Context.** This case concerns the symptom "Invoice missing required fields" in the email, payments & billing control Invoices. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Invoice missing required fields

**Cause.** Template is outdated

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Update for each jurisdiction.

**Prevention.** Generate invoices from the transaction record. See the full implementation sequence in PR-082.

| Field | Value |
| --- | --- |
| Control | PR-082 - Invoices |
| Category | Email, Payments & Billing |
| SLO | Invoice generation success: 100% |
| First verification | Generate an invoice for a test transaction and inspect the fields. |
| Related controls | PR-081, PR-082, PR-079 |

## Case 245: Invoices - Invoice numbers duplicate

<a id="case-245-invoices-invoice-numbers-duplicate"></a>

**Context.** This case concerns the symptom "Invoice numbers duplicate" in the email, payments & billing control Invoices. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Invoice numbers duplicate

**Cause.** No sequence lock

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use a database sequence.

**Prevention.** Generate invoices from the transaction record. See the full implementation sequence in PR-082.

| Field | Value |
| --- | --- |
| Control | PR-082 - Invoices |
| Category | Email, Payments & Billing |
| SLO | Invoice generation success: 100% |
| First verification | Generate an invoice for a test transaction and inspect the fields. |
| Related controls | PR-081, PR-082, PR-079 |

## Case 246: Invoices - Customer cannot download

<a id="case-246-invoices-customer-cannot-download"></a>

**Context.** This case concerns the symptom "Customer cannot download" in the email, payments & billing control Invoices. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Customer cannot download

**Cause.** No account link

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Expose in billing history.

**Prevention.** Generate invoices from the transaction record. See the full implementation sequence in PR-082.

| Field | Value |
| --- | --- |
| Control | PR-082 - Invoices |
| Category | Email, Payments & Billing |
| SLO | Invoice generation success: 100% |
| First verification | Generate an invoice for a test transaction and inspect the fields. |
| Related controls | PR-081, PR-082, PR-079 |

## Case 247: Usage Limits - Free users exceed limits

<a id="case-247-usage-limits-free-users-exceed-limits"></a>

**Context.** This case concerns the symptom "Free users exceed limits" in the email, payments & billing control Usage Limits. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Free users exceed limits

**Cause.** Enforcement only in the UI

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Enforce server-side.

**Prevention.** Define quota metrics per plan. See the full implementation sequence in PR-083.

| Field | Value |
| --- | --- |
| Control | PR-083 - Usage Limits |
| Category | Email, Payments & Billing |
| SLO | Quota enforcement accuracy: 100% |
| First verification | Exceed a test quota and confirm the request is blocked. |
| Related controls | PR-038, PR-083, STATE-38 |

## Case 248: Usage Limits - Usage count drifts

<a id="case-248-usage-limits-usage-count-drifts"></a>

**Context.** This case concerns the symptom "Usage count drifts" in the email, payments & billing control Usage Limits. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Usage count drifts

**Cause.** Non-atomic increments

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use atomic counters.

**Prevention.** Define quota metrics per plan. See the full implementation sequence in PR-083.

| Field | Value |
| --- | --- |
| Control | PR-083 - Usage Limits |
| Category | Email, Payments & Billing |
| SLO | Quota enforcement accuracy: 100% |
| First verification | Exceed a test quota and confirm the request is blocked. |
| Related controls | PR-038, PR-083, STATE-38 |

## Case 249: Usage Limits - Users are surprised by the cap

<a id="case-249-usage-limits-users-are-surprised-by-the-cap"></a>

**Context.** This case concerns the symptom "Users are surprised by the cap" in the email, payments & billing control Usage Limits. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Users are surprised by the cap

**Cause.** No warning

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Warn at 80% and 100%.

**Prevention.** Define quota metrics per plan. See the full implementation sequence in PR-083.

| Field | Value |
| --- | --- |
| Control | PR-083 - Usage Limits |
| Category | Email, Payments & Billing |
| SLO | Quota enforcement accuracy: 100% |
| First verification | Exceed a test quota and confirm the request is blocked. |
| Related controls | PR-038, PR-083, STATE-38 |

## Case 250: Account Deletion - Data remains after deletion

<a id="case-250-account-deletion-data-remains-after-deletion"></a>

**Context.** This case concerns the symptom "Data remains after deletion" in the user data & privacy control Account Deletion. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Data remains after deletion

**Cause.** Deletion only affects one table

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Map all data stores.

**Prevention.** Provide a self-service deletion flow. See the full implementation sequence in PR-084.

| Field | Value |
| --- | --- |
| Control | PR-084 - Account Deletion |
| Category | User Data & Privacy |
| SLO | Deletion completion: Within 30 days, immediate where feasible |
| First verification | Delete a test account and confirm personal data is removed across systems. |
| Related controls | PR-085, PR-086, PR-013 |

## Case 251: Account Deletion - Legal records deleted

<a id="case-251-account-deletion-legal-records-deleted"></a>

**Context.** This case concerns the symptom "Legal records deleted" in the user data & privacy control Account Deletion. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Legal records deleted

**Cause.** No retention policy

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Document and preserve required records.

**Prevention.** Provide a self-service deletion flow. See the full implementation sequence in PR-084.

| Field | Value |
| --- | --- |
| Control | PR-084 - Account Deletion |
| Category | User Data & Privacy |
| SLO | Deletion completion: Within 30 days, immediate where feasible |
| First verification | Delete a test account and confirm personal data is removed across systems. |
| Related controls | PR-085, PR-086, PR-013 |

## Case 252: Account Deletion - User cannot delete without support

<a id="case-252-account-deletion-user-cannot-delete-without-support"></a>

**Context.** This case concerns the symptom "User cannot delete without support" in the user data & privacy control Account Deletion. The control is owned by the backend engineer and is classified as P0.

**Symptom.** User cannot delete without support

**Cause.** No self-service flow

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Provide one.

**Prevention.** Provide a self-service deletion flow. See the full implementation sequence in PR-084.

| Field | Value |
| --- | --- |
| Control | PR-084 - Account Deletion |
| Category | User Data & Privacy |
| SLO | Deletion completion: Within 30 days, immediate where feasible |
| First verification | Delete a test account and confirm personal data is removed across systems. |
| Related controls | PR-085, PR-086, PR-013 |

## Case 253: Data Export - Export misses data

<a id="case-253-data-export-export-misses-data"></a>

**Context.** This case concerns the symptom "Export misses data" in the user data & privacy control Data Export. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Export misses data

**Cause.** Stores are not mapped

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Inventory all data.

**Prevention.** Identify all personal data stores. See the full implementation sequence in PR-085.

| Field | Value |
| --- | --- |
| Control | PR-085 - Data Export |
| Category | User Data & Privacy |
| SLO | Export completeness: 100% of identified stores |
| First verification | Request an export and inspect its contents. |
| Related controls | PR-084, PR-086, PR-039 |

## Case 254: Data Export - Export contains other users' data

<a id="case-254-data-export-export-contains-other-users-data"></a>

**Context.** This case concerns the symptom "Export contains other users' data" in the user data & privacy control Data Export. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Export contains other users' data

**Cause.** Query not scoped

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Scope by user ID.

**Prevention.** Identify all personal data stores. See the full implementation sequence in PR-085.

| Field | Value |
| --- | --- |
| Control | PR-085 - Data Export |
| Category | User Data & Privacy |
| SLO | Export completeness: 100% of identified stores |
| First verification | Request an export and inspect its contents. |
| Related controls | PR-084, PR-086, PR-039 |

## Case 255: Data Export - Link remains valid forever

<a id="case-255-data-export-link-remains-valid-forever"></a>

**Context.** This case concerns the symptom "Link remains valid forever" in the user data & privacy control Data Export. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Link remains valid forever

**Cause.** No expiry

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Use a signed URL with expiry.

**Prevention.** Identify all personal data stores. See the full implementation sequence in PR-085.

| Field | Value |
| --- | --- |
| Control | PR-085 - Data Export |
| Category | User Data & Privacy |
| SLO | Export completeness: 100% of identified stores |
| First verification | Request an export and inspect its contents. |
| Related controls | PR-084, PR-086, PR-039 |

## Case 256: Privacy Policy - Policy omits a data category

<a id="case-256-privacy-policy-policy-omits-a-data-category"></a>

**Context.** This case concerns the symptom "Policy omits a data category" in the user data & privacy control Privacy Policy. The control is owned by the legal counsel and is classified as P0.

**Symptom.** Policy omits a data category

**Cause.** No data map

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Create a data inventory.

**Prevention.** Document what data is collected and why. See the full implementation sequence in PR-086.

| Field | Value |
| --- | --- |
| Control | PR-086 - Privacy Policy |
| Category | User Data & Privacy |
| SLO | Policy coverage: 100% of data categories |
| First verification | Confirm the policy covers every data category collected. |
| Related controls | PR-087, PR-084, PR-085 |

## Case 257: Privacy Policy - Third parties undisclosed

<a id="case-257-privacy-policy-third-parties-undisclosed"></a>

**Context.** This case concerns the symptom "Third parties undisclosed" in the user data & privacy control Privacy Policy. The control is owned by the legal counsel and is classified as P0.

**Symptom.** Third parties undisclosed

**Cause.** No processor list

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Document processors.

**Prevention.** Document what data is collected and why. See the full implementation sequence in PR-086.

| Field | Value |
| --- | --- |
| Control | PR-086 - Privacy Policy |
| Category | User Data & Privacy |
| SLO | Policy coverage: 100% of data categories |
| First verification | Confirm the policy covers every data category collected. |
| Related controls | PR-087, PR-084, PR-085 |

## Case 258: Privacy Policy - Policy is outdated

<a id="case-258-privacy-policy-policy-is-outdated"></a>

**Context.** This case concerns the symptom "Policy is outdated" in the user data & privacy control Privacy Policy. The control is owned by the legal counsel and is classified as P0.

**Symptom.** Policy is outdated

**Cause.** No review cadence

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Review quarterly.

**Prevention.** Document what data is collected and why. See the full implementation sequence in PR-086.

| Field | Value |
| --- | --- |
| Control | PR-086 - Privacy Policy |
| Category | User Data & Privacy |
| SLO | Policy coverage: 100% of data categories |
| First verification | Confirm the policy covers every data category collected. |
| Related controls | PR-087, PR-084, PR-085 |

## Case 259: Cookie Consent - Trackers fire before consent

<a id="case-259-cookie-consent-trackers-fire-before-consent"></a>

**Context.** This case concerns the symptom "Trackers fire before consent" in the user data & privacy control Cookie Consent. The control is owned by the legal counsel and is classified as P1.

**Symptom.** Trackers fire before consent

**Cause.** Scripts load unconditionally

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Gate them.

**Prevention.** Classify cookies as essential or non-essential. See the full implementation sequence in PR-087.

| Field | Value |
| --- | --- |
| Control | PR-087 - Cookie Consent |
| Category | User Data & Privacy |
| SLO | Consent compliance: 100% in regulated regions |
| First verification | Load the site in a consent-required region and confirm trackers do not fire before consent. |
| Related controls | PR-086, PR-088, PR-050 |

## Case 260: Cookie Consent - Consent cannot be withdrawn

<a id="case-260-cookie-consent-consent-cannot-be-withdrawn"></a>

**Context.** This case concerns the symptom "Consent cannot be withdrawn" in the user data & privacy control Cookie Consent. The control is owned by the legal counsel and is classified as P1.

**Symptom.** Consent cannot be withdrawn

**Cause.** No preference center

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Provide one.

**Prevention.** Classify cookies as essential or non-essential. See the full implementation sequence in PR-087.

| Field | Value |
| --- | --- |
| Control | PR-087 - Cookie Consent |
| Category | User Data & Privacy |
| SLO | Consent compliance: 100% in regulated regions |
| First verification | Load the site in a consent-required region and confirm trackers do not fire before consent. |
| Related controls | PR-086, PR-088, PR-050 |

## Case 261: Cookie Consent - Consent record is missing

<a id="case-261-cookie-consent-consent-record-is-missing"></a>

**Context.** This case concerns the symptom "Consent record is missing" in the user data & privacy control Cookie Consent. The control is owned by the legal counsel and is classified as P1.

**Symptom.** Consent record is missing

**Cause.** No audit trail

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Persist consent with a version.

**Prevention.** Classify cookies as essential or non-essential. See the full implementation sequence in PR-087.

| Field | Value |
| --- | --- |
| Control | PR-087 - Cookie Consent |
| Category | User Data & Privacy |
| SLO | Consent compliance: 100% in regulated regions |
| First verification | Load the site in a consent-required region and confirm trackers do not fire before consent. |
| Related controls | PR-086, PR-088, PR-050 |

## Case 262: Analytics - PII leaks into analytics

<a id="case-262-analytics-pii-leaks-into-analytics"></a>

**Context.** This case concerns the symptom "PII leaks into analytics" in the user data & privacy control Analytics. The control is owned by the product analyst and is classified as P1.

**Symptom.** PII leaks into analytics

**Cause.** Free-text properties

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Use enumerated properties and scrub.

**Prevention.** Define the events that answer product questions. See the full implementation sequence in PR-088.

| Field | Value |
| --- | --- |
| Control | PR-088 - Analytics |
| Category | User Data & Privacy |
| SLO | Analytics PII findings: Zero |
| First verification | Inspect outgoing analytics payloads for PII. |
| Related controls | PR-087, PR-086, PR-034 |

## Case 263: Analytics - Funnels are unreliable

<a id="case-263-analytics-funnels-are-unreliable"></a>

**Context.** This case concerns the symptom "Funnels are unreliable" in the user data & privacy control Analytics. The control is owned by the product analyst and is classified as P1.

**Symptom.** Funnels are unreliable

**Cause.** Inconsistent event naming

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use a tracking plan.

**Prevention.** Define the events that answer product questions. See the full implementation sequence in PR-088.

| Field | Value |
| --- | --- |
| Control | PR-088 - Analytics |
| Category | User Data & Privacy |
| SLO | Analytics PII findings: Zero |
| First verification | Inspect outgoing analytics payloads for PII. |
| Related controls | PR-087, PR-086, PR-034 |
