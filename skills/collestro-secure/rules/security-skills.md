# Security & Privacy Skills

## SK-10 - Security Review

<a id="sk-10"></a>

| Field | Value |
| --- | --- |
| ID | SK-10 |
| Domain | Engineering workflow |
| Purpose | Find and fix security weaknesses in a change before it reaches production. |
| Order in library | 10 of 76 |

> **Purpose**
>
> Find and fix security weaknesses in a change before it reaches production.

### SK-10.1 Activation rules

<a id="sk-10-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| On changes to authentication, authorization, input handling, payments, data access, or dependencies. | When the change is purely visual and touches no data or trust boundary. | Relevant project context and the stated inputs. |

### SK-10.2 Workflow

<a id="sk-10-2-workflow"></a>

1. Identify the assets, actors, and trust boundaries affected by the change.

2. Trace input from entry point to data store and output.

3. Check authentication, authorization, validation, and encoding.

4. Check secrets, logging, and error disclosure.

5. Check dependencies and configuration.

6. Record findings with severity, evidence, and remediation.

### SK-10.3 Standards and best practices

<a id="sk-10-3-standards-and-best-practices"></a>

- Assume all input is hostile.
- Enforce authorization on the server.
- Deny by default.
- Do not leak secrets or internals.
- Fix the cause, not the symptom.

### SK-10.4 Implementation guidance

<a id="sk-10-4-implementation-guidance"></a>

Security review is a threat-modeling exercise applied to a diff. Ask what an attacker could do with the new input, the new endpoint, or the new data flow. Trace data across trust boundaries and check that every boundary has a control.

Use a checklist but do not stop at the checklist. The most damaging issues are often design choices: a missing authorization check, a client-side decision that should be server-side, or a secret that is convenient to embed. Record findings with severity and evidence, and verify the fix with a test.

### SK-10.5 Anti-patterns

<a id="sk-10-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Client-side authorization | Any user can call the endpoint directly. | Enforce permissions on the server. |
| Trusting input because it comes from the app | A modified client sends malicious data. | Validate and authorize on the server. |
| Secrets in code or logs | Credentials leak. | Use a secret manager and scrub logs. |
| Ignoring dependencies | A vulnerable package compromises the app. | Scan and update dependencies. |

### SK-10.6 Quality checks

<a id="sk-10-6-quality-checks"></a>

- [ ] Trust boundaries are identified.
- [ ] Input is validated server-side.
- [ ] Authorization is enforced on every request.
- [ ] Secrets are not exposed.
- [ ] Errors do not leak internals.
- [ ] Dependencies were checked.
- [ ] Findings have severity and remediation.

### SK-10.7 Tools and references

<a id="sk-10-7-tools-and-references"></a>

- Threat model
- OWASP ASVS
- OWASP Cheat Sheet Series
- Semgrep
- Dependency scanner

### SK-10.8 Inputs and outputs

<a id="sk-10-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Change set, architecture, data classification, compliance requirements. |
| Outputs | Security findings, fixes, verification evidence. |

### SK-10.9 Related skills

<a id="sk-10-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-08 | Skill | Code Review |
| SK-63 | Skill | Threat Modeling |
| SK-64 | Skill | Authentication |
| SK-65 | Skill | Authorization |
| SK-66 | Skill | Secrets Management |

### SK-10.10 Skill card

<a id="sk-10-10-skill-card"></a>

```yaml
name: Security Review
id: SK-10
domain: Engineering workflow
purpose: Find and fix security weaknesses in a change before it reaches production.
activate_when: >
  On changes to authentication, authorization, input handling, payments, data access, or dependencies.
do_not_activate_when: >
  When the change is purely visual and touches no data or trust boundary.
inputs: Change set, architecture, data classification, compliance requirements.
outputs: Security findings, fixes, verification evidence.
related: SK-08, SK-63, SK-64, SK-65, SK-66
review_cadence: quarterly
owner: agent skill system
```

### SK-10.11 Activation prompt

<a id="sk-10-11-activation-prompt"></a>

```text
Use the Security Review skill.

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

## SK-63 - Threat Modeling

<a id="sk-63"></a>

| Field | Value |
| --- | --- |
| ID | SK-63 |
| Domain | Security and operations |
| Purpose | Identify and prioritize security risks before building a feature. |
| Order in library | 1 of 76 |

> **Purpose**
>
> Identify and prioritize security risks before building a feature.

### SK-63.1 Activation rules

<a id="sk-63-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When designing a new feature, service, or data flow. | When the change is purely cosmetic and touches no data or trust boundary. | Relevant project context and the stated inputs. |

### SK-63.2 Workflow

<a id="sk-63-2-workflow"></a>

1. Identify assets, actors, and trust boundaries.

2. Enumerate abuse cases and entry points.

3. Assess likelihood and impact.

4. Choose preventive and detective controls.

5. Document residual risk and owner.

6. Review after implementation.

### SK-63.3 Standards and best practices

<a id="sk-63-3-standards-and-best-practices"></a>

- Assets before threats.
- Trust boundaries explicit.
- Preventive and detective controls.
- Residual risk documented.
- Review after implementation.

### SK-63.4 Implementation guidance

<a id="sk-63-4-implementation-guidance"></a>

Threat modeling is structured imagination. List the assets, the actors, and the boundaries, then ask how each could be abused. The goal is not a complete list; it is a prioritized set of risks with controls and owners.

Combine preventive controls (validation, authorization) with detective controls (logging, alerting). Document residual risk so the team knows what is accepted. Review the model after implementation, because designs change during build.

### SK-63.5 Anti-patterns

<a id="sk-63-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Starting with tools | The design is not examined. | Start with assets and boundaries. |
| Only happy-path abuse cases | Obvious attacks are missed. | Enumerate abuse cases. |
| No residual risk | The team has false confidence. | Document and accept risk explicitly. |
| One-time exercise | The model decays. | Review after implementation. |

### SK-63.6 Quality checks

<a id="sk-63-6-quality-checks"></a>

- [ ] Assets and boundaries are identified.
- [ ] Abuse cases are enumerated.
- [ ] Risks are prioritized.
- [ ] Controls are preventive and detective.
- [ ] Residual risk is documented.
- [ ] The model was reviewed.

### SK-63.7 Tools and references

<a id="sk-63-7-tools-and-references"></a>

- Threat model template
- STRIDE
- Data flow diagram
- Security review

### SK-63.8 Inputs and outputs

<a id="sk-63-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Architecture, data flows, actors, compliance. |
| Outputs | Threat model with prioritized risks and controls. |

### SK-63.9 Related skills

<a id="sk-63-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-10 | Skill | Security Review |
| SK-64 | Skill | Authentication |
| SK-65 | Skill | Authorization |
| SK-66 | Skill | Secrets Management |

### SK-63.10 Skill card

<a id="sk-63-10-skill-card"></a>

```yaml
name: Threat Modeling
id: SK-63
domain: Security and operations
purpose: Identify and prioritize security risks before building a feature.
activate_when: >
  When designing a new feature, service, or data flow.
do_not_activate_when: >
  When the change is purely cosmetic and touches no data or trust boundary.
inputs: Architecture, data flows, actors, compliance.
outputs: Threat model with prioritized risks and controls.
related: SK-10, SK-64, SK-65, SK-66
review_cadence: quarterly
owner: agent skill system
```

### SK-63.11 Activation prompt

<a id="sk-63-11-activation-prompt"></a>

```text
Use the Threat Modeling skill.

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

## SK-64 - Authentication

<a id="sk-64"></a>

| Field | Value |
| --- | --- |
| ID | SK-64 |
| Domain | Security and operations |
| Purpose | Verify identity securely without creating friction that users cannot recover from. |
| Order in library | 2 of 76 |

> **Purpose**
>
> Verify identity securely without creating friction that users cannot recover from.

### SK-64.1 Activation rules

<a id="sk-64-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When adding login, signup, session management, or account recovery. | When the app has no user accounts. | Relevant project context and the stated inputs. |

### SK-64.2 Workflow

<a id="sk-64-2-workflow"></a>

1. Choose the authentication factors and flows.

2. Hash passwords with Argon2id or bcrypt.

3. Set session lifetime, rotation, and revocation.

4. Secure reset and recovery flows.

5. Add MFA for privileged accounts.

6. Test attack paths.

### SK-64.3 Standards and best practices

<a id="sk-64-3-standards-and-best-practices"></a>

- Strong password hashing.
- Secure session cookies.
- Token rotation.
- MFA for admins.
- Secure recovery.

### SK-64.4 Implementation guidance

<a id="sk-64-4-implementation-guidance"></a>

Authentication is the front door. Password hashing, session management, and recovery are all attack surfaces. Use Argon2id or bcrypt with an appropriate cost, set HttpOnly Secure SameSite cookies, and rotate session identifiers on login.

Recovery is often the weakest link. Use single-use, expiring tokens and require re-authentication for sensitive changes. Require MFA for administrators and offer it to all users. Test brute force, credential stuffing, and reset poisoning.

### SK-64.5 Anti-patterns

<a id="sk-64-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Weak hashing | Breaches expose passwords. | Use Argon2id or bcrypt. |
| Long-lived sessions | Theft is valuable. | Set expiry and rotation. |
| Insecure recovery | Account takeover. | Use single-use expiring tokens. |
| No MFA for admins | A single password compromise is catastrophic. | Require MFA. |

### SK-64.6 Quality checks

<a id="sk-64-6-quality-checks"></a>

- [ ] Passwords are strongly hashed.
- [ ] Cookies are secure.
- [ ] Sessions expire and rotate.
- [ ] Recovery is secure.
- [ ] MFA is required for admins.
- [ ] Attack paths were tested.

### SK-64.7 Tools and references

<a id="sk-64-7-tools-and-references"></a>

- Argon2id
- bcrypt
- OAuth
- TOTP
- session library

### SK-64.8 Inputs and outputs

<a id="sk-64-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | User model, risk tolerance, compliance. |
| Outputs | Authentication system with sessions, recovery, and MFA. |

### SK-64.9 Related skills

<a id="sk-64-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-63 | Skill | Threat Modeling |
| SK-65 | Skill | Authorization |
| SK-66 | Skill | Secrets Management |
| SK-69 | Skill | Privacy Engineering |

### SK-64.10 Skill card

<a id="sk-64-10-skill-card"></a>

```yaml
name: Authentication
id: SK-64
domain: Security and operations
purpose: Verify identity securely without creating friction that users cannot recover from.
activate_when: >
  When adding login, signup, session management, or account recovery.
do_not_activate_when: >
  When the app has no user accounts.
inputs: User model, risk tolerance, compliance.
outputs: Authentication system with sessions, recovery, and MFA.
related: SK-63, SK-65, SK-66, SK-69
review_cadence: quarterly
owner: agent skill system
```

### SK-64.11 Activation prompt

<a id="sk-64-11-activation-prompt"></a>

```text
Use the Authentication skill.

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

## SK-65 - Authorization

<a id="sk-65"></a>

| Field | Value |
| --- | --- |
| ID | SK-65 |
| Domain | Security and operations |
| Purpose | Enforce what each user and service is allowed to do on every request. |
| Order in library | 3 of 76 |

> **Purpose**
>
> Enforce what each user and service is allowed to do on every request.

### SK-65.1 Activation rules

<a id="sk-65-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When adding roles, permissions, multi-tenancy, or admin features. | When the app has a single user and no permissions. | Relevant project context and the stated inputs. |

### SK-65.2 Workflow

<a id="sk-65-2-workflow"></a>

1. Define roles and permissions.

2. Enforce authorization on the server for every request.

3. Scope data access by tenant and owner.

4. Use deny-by-default policies.

5. Audit access and review quarterly.

6. Test cross-tenant access.

### SK-65.3 Standards and best practices

<a id="sk-65-3-standards-and-best-practices"></a>

- Deny by default.
- Server-side enforcement.
- Tenant and owner scoping.
- Least privilege.
- Quarterly review.

### SK-65.4 Implementation guidance

<a id="sk-65-4-implementation-guidance"></a>

Authorization is where most data breaches happen. A client-side check is a convenience, not a control. Enforce permissions on the server for every request, and scope data by tenant and owner so a changed identifier cannot expose another user's data.

Use deny-by-default policies and least privilege for services and keys. Audit access and review it quarterly. Test cross-tenant and cross-user access explicitly, because these are the failures that make headlines.

### SK-65.5 Anti-patterns

<a id="sk-65-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Client-side authorization | Any user can call the endpoint. | Enforce on the server. |
| Missing tenant scoping | Data leaks across tenants. | Scope every query. |
| Wildcard permissions | A compromised key has full access. | Use least privilege. |
| No review | Access accumulates. | Review quarterly. |

### SK-65.6 Quality checks

<a id="sk-65-6-quality-checks"></a>

- [ ] Roles and permissions are defined.
- [ ] Server-side enforcement exists.
- [ ] Tenant scoping is enforced.
- [ ] Policies are deny-by-default.
- [ ] Access is reviewed.
- [ ] Cross-tenant tests pass.

### SK-65.7 Tools and references

<a id="sk-65-7-tools-and-references"></a>

- RBAC
- ABAC
- Row-level security
- Policy engine

### SK-65.8 Inputs and outputs

<a id="sk-65-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | User roles, data model, compliance. |
| Outputs | Authorization model with enforced policies. |

### SK-65.9 Related skills

<a id="sk-65-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-63 | Skill | Threat Modeling |
| SK-64 | Skill | Authentication |
| SK-66 | Skill | Secrets Management |
| SK-53 | Skill | Database Schema Design |

### SK-65.10 Skill card

<a id="sk-65-10-skill-card"></a>

```yaml
name: Authorization
id: SK-65
domain: Security and operations
purpose: Enforce what each user and service is allowed to do on every request.
activate_when: >
  When adding roles, permissions, multi-tenancy, or admin features.
do_not_activate_when: >
  When the app has a single user and no permissions.
inputs: User roles, data model, compliance.
outputs: Authorization model with enforced policies.
related: SK-63, SK-64, SK-66, SK-53
review_cadence: quarterly
owner: agent skill system
```

### SK-65.11 Activation prompt

<a id="sk-65-11-activation-prompt"></a>

```text
Use the Authorization skill.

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

## SK-66 - Secrets Management

<a id="sk-66"></a>

| Field | Value |
| --- | --- |
| ID | SK-66 |
| Domain | Security and operations |
| Purpose | Keep credentials out of code, logs, and client bundles. |
| Order in library | 4 of 76 |

> **Purpose**
>
> Keep credentials out of code, logs, and client bundles.

### SK-66.1 Activation rules

<a id="sk-66-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When adding any API key, token, password, or encryption key. | When the app has no secrets. | Relevant project context and the stated inputs. |

### SK-66.2 Workflow

<a id="sk-66-2-workflow"></a>

1. Inventory every secret and its owner.

2. Store secrets in a secret manager.

3. Inject them at runtime, not build time where avoidable.

4. Rotate regularly and on exposure.

5. Scan repositories and logs.

6. Never ship secrets to the client.

### SK-66.3 Standards and best practices

<a id="sk-66-3-standards-and-best-practices"></a>

- No secrets in code.
- Secret manager.
- Rotation.
- Scanning.
- No client secrets.

### SK-66.4 Implementation guidance

<a id="sk-66-4-implementation-guidance"></a>

Secrets leak through code, logs, build artifacts, and Git history. Use a secret manager and inject secrets at runtime. Never ship a service credential to a client; use short-lived user tokens instead.

Rotate secrets regularly and immediately on exposure. Scan repositories and build outputs with a secret scanner. Treat a leaked secret as compromised even if it was removed from the current version, because it remains in history.

### SK-66.5 Anti-patterns

<a id="sk-66-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Secrets in code | They leak through the repository. | Use a secret manager. |
| Secrets in client bundles | Anyone can extract them. | Keep them server-side. |
| No rotation | A leaked key remains valid forever. | Rotate. |
| No scanning | Leaks are discovered late. | Scan in CI. |

### SK-66.6 Quality checks

<a id="sk-66-6-quality-checks"></a>

- [ ] Secrets are inventoried.
- [ ] A secret manager is used.
- [ ] Secrets are not in code or bundles.
- [ ] Rotation is defined.
- [ ] Scanning runs in CI.
- [ ] Exposure response exists.

### SK-66.7 Tools and references

<a id="sk-66-7-tools-and-references"></a>

- Secret manager
- Gitleaks
- TruffleHog
- environment variables

### SK-66.8 Inputs and outputs

<a id="sk-66-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Services, keys, rotation policy. |
| Outputs | Secrets management with scanning and rotation. |

### SK-66.9 Related skills

<a id="sk-66-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-63 | Skill | Threat Modeling |
| SK-64 | Skill | Authentication |
| SK-68 | Skill | Dependency Security |
| SK-72 | Skill | CI/CD |

### SK-66.10 Skill card

<a id="sk-66-10-skill-card"></a>

```yaml
name: Secrets Management
id: SK-66
domain: Security and operations
purpose: Keep credentials out of code, logs, and client bundles.
activate_when: >
  When adding any API key, token, password, or encryption key.
do_not_activate_when: >
  When the app has no secrets.
inputs: Services, keys, rotation policy.
outputs: Secrets management with scanning and rotation.
related: SK-63, SK-64, SK-68, SK-72
review_cadence: quarterly
owner: agent skill system
```

### SK-66.11 Activation prompt

<a id="sk-66-11-activation-prompt"></a>

```text
Use the Secrets Management skill.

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

## SK-67 - Input Validation

<a id="sk-67"></a>

| Field | Value |
| --- | --- |
| ID | SK-67 |
| Domain | Security and operations |
| Purpose | Reject or sanitize untrusted input before it reaches the domain. |
| Order in library | 5 of 76 |

> **Purpose**
>
> Reject or sanitize untrusted input before it reaches the domain.

### SK-67.1 Activation rules

<a id="sk-67-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| On every endpoint, form, file upload, or external message. | Never; all input is untrusted. | Relevant project context and the stated inputs. |

### SK-67.2 Workflow

<a id="sk-67-2-workflow"></a>

1. Define a schema for every input.

2. Validate type, length, format, and range.

3. Reject unknown fields where appropriate.

4. Normalize safe variations.

5. Return clear errors without leaking internals.

6. Test malicious payloads.

### SK-67.3 Standards and best practices

<a id="sk-67-3-standards-and-best-practices"></a>

- Schema at the boundary.
- Allowlist over denylist.
- Length and size limits.
- Safe error messages.
- Adversarial tests.

### SK-67.4 Implementation guidance

<a id="sk-67-4-implementation-guidance"></a>

Input validation is the first line of defense. Use a schema at the boundary and allowlist known fields rather than trying to block every bad value. Enforce length and size limits to prevent resource exhaustion.

Return clear errors without leaking stack traces or internal details. Test with malicious payloads, including injection strings, oversized values, and unexpected types. Validation is not a substitute for parameterized queries and output encoding.

### SK-67.5 Anti-patterns

<a id="sk-67-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Trusting client input | Injection and corruption. | Validate on the server. |
| Denylist filtering | Bypasses are inevitable. | Allowlist. |
| No size limits | Resource exhaustion. | Enforce limits. |
| Verbose errors | Information leakage. | Return safe messages. |

### SK-67.6 Quality checks

<a id="sk-67-6-quality-checks"></a>

- [ ] Schemas exist for every input.
- [ ] Unknown fields are rejected.
- [ ] Limits are enforced.
- [ ] Errors are safe.
- [ ] Adversarial tests pass.

### SK-67.7 Tools and references

<a id="sk-67-7-tools-and-references"></a>

- Zod
- Pydantic
- class-validator
- OWASP validation cheat sheet

### SK-67.8 Inputs and outputs

<a id="sk-67-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | API contracts, forms, file uploads. |
| Outputs | Validated inputs with safe errors. |

### SK-67.9 Related skills

<a id="sk-67-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-47 | Skill | API Design |
| SK-48 | Skill | FastAPI |
| SK-63 | Skill | Threat Modeling |

### SK-67.10 Skill card

<a id="sk-67-10-skill-card"></a>

```yaml
name: Input Validation
id: SK-67
domain: Security and operations
purpose: Reject or sanitize untrusted input before it reaches the domain.
activate_when: >
  On every endpoint, form, file upload, or external message.
do_not_activate_when: >
  Never; all input is untrusted.
inputs: API contracts, forms, file uploads.
outputs: Validated inputs with safe errors.
related: SK-47, SK-48, SK-63
review_cadence: quarterly
owner: agent skill system
```

### SK-67.11 Activation prompt

<a id="sk-67-11-activation-prompt"></a>

```text
Use the Input Validation skill.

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

## SK-68 - Dependency Security

<a id="sk-68"></a>

| Field | Value |
| --- | --- |
| ID | SK-68 |
| Domain | Security and operations |
| Purpose | Keep third-party dependencies free of known vulnerabilities. |
| Order in library | 6 of 76 |

> **Purpose**
>
> Keep third-party dependencies free of known vulnerabilities.

### SK-68.1 Activation rules

<a id="sk-68-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When adding or updating dependencies, and on a regular cadence. | Never; dependencies are a standing risk. | Relevant project context and the stated inputs. |

### SK-68.2 Workflow

<a id="sk-68-2-workflow"></a>

1. Inventory direct and transitive dependencies.

2. Scan for known vulnerabilities.

3. Prioritize critical and high findings.

4. Update and test.

5. Remove unused dependencies.

6. Review licenses and provenance.

### SK-68.3 Standards and best practices

<a id="sk-68-3-standards-and-best-practices"></a>

- Automated scanning.
- Prioritize by exploitability.
- Test upgrades.
- Remove unused packages.
- Review licenses.

### SK-68.4 Implementation guidance

<a id="sk-68-4-implementation-guidance"></a>

Most application code is dependency code. A single vulnerable package can expose the entire product. Enable automated scanning and review findings on a cadence, prioritizing critical and high severity issues that are reachable.

Test upgrades in staging and remove unused dependencies. Review licenses and provenance, especially for packages that are new, unmaintained, or unfamiliar. Do not blindly install packages or run untrusted scripts.

### SK-68.5 Anti-patterns

<a id="sk-68-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| No scanning | Known vulnerabilities remain. | Automate scanning. |
| Ignoring transitive dependencies | The vulnerable package is still present. | Scan the full tree. |
| Blind updates | Breaking changes reach production. | Test upgrades. |
| Ignoring licenses | Legal risk. | Review licenses. |

### SK-68.6 Quality checks

<a id="sk-68-6-quality-checks"></a>

- [ ] Dependencies are inventoried.
- [ ] Scanning is automated.
- [ ] Critical findings are remediated.
- [ ] Upgrades are tested.
- [ ] Unused packages are removed.
- [ ] Licenses are reviewed.

### SK-68.7 Tools and references

<a id="sk-68-7-tools-and-references"></a>

- OSV-Scanner
- Trivy
- Dependabot
- npm audit
- pip-audit

### SK-68.8 Inputs and outputs

<a id="sk-68-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Dependency manifests, lockfiles, CI. |
| Outputs | Dependency security with scanning and remediation. |

### SK-68.9 Related skills

<a id="sk-68-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-66 | Skill | Secrets Management |
| SK-72 | Skill | CI/CD |
| SK-73 | Skill | Containers and Kubernetes |

### SK-68.10 Skill card

<a id="sk-68-10-skill-card"></a>

```yaml
name: Dependency Security
id: SK-68
domain: Security and operations
purpose: Keep third-party dependencies free of known vulnerabilities.
activate_when: >
  When adding or updating dependencies, and on a regular cadence.
do_not_activate_when: >
  Never; dependencies are a standing risk.
inputs: Dependency manifests, lockfiles, CI.
outputs: Dependency security with scanning and remediation.
related: SK-66, SK-72, SK-73
review_cadence: quarterly
owner: agent skill system
```

### SK-68.11 Activation prompt

<a id="sk-68-11-activation-prompt"></a>

```text
Use the Dependency Security skill.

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

## SK-69 - Privacy Engineering

<a id="sk-69"></a>

| Field | Value |
| --- | --- |
| ID | SK-69 |
| Domain | Security and operations |
| Purpose | Collect, use, retain, and delete personal data lawfully and transparently. |
| Order in library | 7 of 76 |

> **Purpose**
>
> Collect, use, retain, and delete personal data lawfully and transparently.

### SK-69.1 Activation rules

<a id="sk-69-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When adding analytics, accounts, payments, or any personal data. | When the app collects no personal data. | Relevant project context and the stated inputs. |

### SK-69.2 Workflow

<a id="sk-69-2-workflow"></a>

1. Map what personal data is collected and why.

2. Minimize collection to what is necessary.

3. Define retention and deletion.

4. Provide access, export, and deletion.

5. Honor consent and regional rules.

6. Review vendors and processors.

### SK-69.3 Standards and best practices

<a id="sk-69-3-standards-and-best-practices"></a>

- Data minimization.
- Purpose limitation.
- Retention and deletion.
- Consent.
- Vendor review.

### SK-69.4 Implementation guidance

<a id="sk-69-4-implementation-guidance"></a>

Privacy is a design constraint. Collect only what you need, define how long you keep it, and provide access, export, and deletion. Consent must be specific and freely given; bundled consent is not consent.

Review vendors and processors, because data sharing is part of the data flow. Honor regional rules such as GDPR and CCPA where they apply. Document the data map so engineering, legal, and security share a source of truth.

### SK-69.5 Anti-patterns

<a id="sk-69-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Collecting everything | Risk and compliance exposure. | Minimize. |
| No retention policy | Data accumulates indefinitely. | Define retention. |
| No deletion path | Users cannot exercise their rights. | Provide deletion. |
| Bundled consent | Consent is invalid. | Make consent specific. |

### SK-69.6 Quality checks

<a id="sk-69-6-quality-checks"></a>

- [ ] Data is mapped.
- [ ] Collection is minimized.
- [ ] Retention is defined.
- [ ] Deletion and export exist.
- [ ] Consent is specific.
- [ ] Vendors are reviewed.

### SK-69.7 Tools and references

<a id="sk-69-7-tools-and-references"></a>

- Data map
- Consent management
- Retention policy
- Privacy review

### SK-69.8 Inputs and outputs

<a id="sk-69-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Data flows, business purpose, regulations. |
| Outputs | Privacy controls with retention, consent, and deletion. |

### SK-69.9 Related skills

<a id="sk-69-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-63 | Skill | Threat Modeling |
| SK-64 | Skill | Authentication |
| SK-70 | Skill | Logging and Observability |
| SK-75 | Skill | Documentation and ADRs |

### SK-69.10 Skill card

<a id="sk-69-10-skill-card"></a>

```yaml
name: Privacy Engineering
id: SK-69
domain: Security and operations
purpose: Collect, use, retain, and delete personal data lawfully and transparently.
activate_when: >
  When adding analytics, accounts, payments, or any personal data.
do_not_activate_when: >
  When the app collects no personal data.
inputs: Data flows, business purpose, regulations.
outputs: Privacy controls with retention, consent, and deletion.
related: SK-63, SK-64, SK-70, SK-75
review_cadence: quarterly
owner: agent skill system
```

### SK-69.11 Activation prompt

<a id="sk-69-11-activation-prompt"></a>

```text
Use the Privacy Engineering skill.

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
