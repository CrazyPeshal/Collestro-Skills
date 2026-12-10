# Engineering, API, Backend & Database Skills

## SK-05 - Test-Driven Development

<a id="sk-05"></a>

| Field | Value |
| --- | --- |
| ID | SK-05 |
| Domain | Engineering workflow |
| Purpose | Use tests to define behavior before implementation and keep changes safe. |
| Order in library | 5 of 76 |

> **Purpose**
>
> Use tests to define behavior before implementation and keep changes safe.

### SK-05.1 Activation rules

<a id="sk-05-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When implementing business logic, fixing a bug, or changing a critical path. | When writing throwaway prototypes or exploring an unknown API. | Relevant project context and the stated inputs. |

### SK-05.2 Workflow

<a id="sk-05-2-workflow"></a>

1. Write a failing test that describes the desired behavior.

2. Run the test and confirm it fails for the right reason.

3. Write the smallest implementation that passes.

4. Run the test and confirm it passes.

5. Refactor while keeping the test green.

6. Repeat for the next behavior.

### SK-05.3 Standards and best practices

<a id="sk-05-3-standards-and-best-practices"></a>

- Test behavior, not implementation details.
- One behavior per test.
- Keep tests fast and deterministic.
- Use fakes at the boundaries, not mocks for everything.
- Never merge with a red test.

### SK-05.4 Implementation guidance

<a id="sk-05-4-implementation-guidance"></a>

TDD is a design technique, not a coverage ritual. The act of writing the test first forces the team to name the behavior and the interface, which often produces simpler code. The red-green-refactor loop keeps the change small and gives immediate feedback.

Do not apply TDD to code that has no stable behavior or to exploratory spikes. Apply it to business rules, parsers, state machines, and anywhere a regression would be expensive. When a bug is found, write a failing test that reproduces it before fixing it.

### SK-05.5 Anti-patterns

<a id="sk-05-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Testing implementation details | Tests break on harmless refactors. | Assert observable behavior. |
| One test for many behaviors | Failures are hard to localize. | Split by behavior. |
| Overusing mocks | Tests pass while integration fails. | Test at the boundary with real collaborators where practical. |
| Chasing coverage | Tests exist but verify little. | Measure defect escape, not only coverage. |

### SK-05.6 Quality checks

<a id="sk-05-6-quality-checks"></a>

- [ ] The test fails before the implementation exists.
- [ ] The test name describes the behavior.
- [ ] The test is fast and deterministic.
- [ ] The implementation is the smallest that passes.
- [ ] Refactoring keeps the test green.
- [ ] The bug has a regression test.

### SK-05.7 Tools and references

<a id="sk-05-7-tools-and-references"></a>

- Test runner
- Coverage report
- Mutation testing
- Fake or fixture builders

### SK-05.8 Inputs and outputs

<a id="sk-05-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Behavior specification, codebase, test framework. |
| Outputs | Tests plus implementation, regression coverage. |

### SK-05.9 Related skills

<a id="sk-05-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-04 | Skill | Task Decomposition |
| SK-09 | Skill | Regression Detection |
| SK-35 | Skill | Frontend Testing |

### SK-05.10 Skill card

<a id="sk-05-10-skill-card"></a>

```yaml
name: Test-Driven Development
id: SK-05
domain: Engineering workflow
purpose: Use tests to define behavior before implementation and keep changes safe.
activate_when: >
  When implementing business logic, fixing a bug, or changing a critical path.
do_not_activate_when: >
  When writing throwaway prototypes or exploring an unknown API.
inputs: Behavior specification, codebase, test framework.
outputs: Tests plus implementation, regression coverage.
related: SK-04, SK-09, SK-35
review_cadence: quarterly
owner: agent skill system
```

### SK-05.11 Activation prompt

<a id="sk-05-11-activation-prompt"></a>

```text
Use the Test-Driven Development skill.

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

## SK-12 - Implementation Verification

<a id="sk-12"></a>

| Field | Value |
| --- | --- |
| ID | SK-12 |
| Domain | Engineering workflow |
| Purpose | Prove that the implementation works in the real environment, not only in the editor. |
| Order in library | 12 of 76 |

> **Purpose**
>
> Prove that the implementation works in the real environment, not only in the editor.

### SK-12.1 Activation rules

<a id="sk-12-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| Before declaring a task complete, and before requesting review. | When the change is documentation-only or has no runtime behavior. | Relevant project context and the stated inputs. |

### SK-12.2 Workflow

<a id="sk-12-2-workflow"></a>

1. Re-read the acceptance criteria.

2. Run the relevant tests and lint.

3. Start the application and exercise the change locally.

4. Verify the behavior at the boundaries and in the error state.

5. Check logs, metrics, and network calls.

6. Record the evidence and the remaining risks.

### SK-12.3 Standards and best practices

<a id="sk-12-3-standards-and-best-practices"></a>

- Run it, do not assume it.
- Verify in the real environment.
- Exercise the boundaries.
- Check the observability signals.
- Record what was not verified.

### SK-12.4 Implementation guidance

<a id="sk-12-4-implementation-guidance"></a>

Implementation verification is the difference between 'the code is written' and 'the feature works'. A passing unit test does not prove the integration works, and a local success does not prove production behavior. Start the application, exercise the change, and inspect the logs and network calls.

Record the evidence: commands run, screens tested, data used, and results. If something could not be verified, say so explicitly. An honest 'not verified' is more useful than a false 'done'.

### SK-12.5 Anti-patterns

<a id="sk-12-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Declaring done after tests pass | Integration and environment issues remain. | Run the application and exercise the change. |
| Testing only the happy path | Error states are broken. | Exercise loading, empty, error, and recovery. |
| Ignoring logs and network | Silent failures remain. | Inspect observability signals. |
| Hiding uncertainty | The team discovers the gap later. | Record what was not verified. |

### SK-12.6 Quality checks

<a id="sk-12-6-quality-checks"></a>

- [ ] Acceptance criteria are met.
- [ ] Tests and lint pass.
- [ ] The application was run locally.
- [ ] Boundaries and error states were exercised.
- [ ] Logs and network calls were checked.
- [ ] Evidence and remaining risks are recorded.

### SK-12.7 Tools and references

<a id="sk-12-7-tools-and-references"></a>

- Local environment
- Browser and device
- Logs and traces
- Network inspector

### SK-12.8 Inputs and outputs

<a id="sk-12-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Implementation, acceptance criteria, environment. |
| Outputs | Verification evidence, remaining risks, completion record. |

### SK-12.9 Related skills

<a id="sk-12-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-09 | Skill | Regression Detection |
| SK-13 | Skill | Release Readiness |
| SK-26 | Skill | Browser and Device Verification |

### SK-12.10 Skill card

<a id="sk-12-10-skill-card"></a>

```yaml
name: Implementation Verification
id: SK-12
domain: Engineering workflow
purpose: Prove that the implementation works in the real environment, not only in the editor.
activate_when: >
  Before declaring a task complete, and before requesting review.
do_not_activate_when: >
  When the change is documentation-only or has no runtime behavior.
inputs: Implementation, acceptance criteria, environment.
outputs: Verification evidence, remaining risks, completion record.
related: SK-09, SK-13, SK-26
review_cadence: quarterly
owner: agent skill system
```

### SK-12.11 Activation prompt

<a id="sk-12-11-activation-prompt"></a>

```text
Use the Implementation Verification skill.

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

## SK-14 - Refactoring

<a id="sk-14"></a>

| Field | Value |
| --- | --- |
| ID | SK-14 |
| Domain | Engineering workflow |
| Purpose | Improve internal structure without changing external behavior. |
| Order in library | 14 of 76 |

> **Purpose**
>
> Improve internal structure without changing external behavior.

### SK-14.1 Activation rules

<a id="sk-14-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When code is hard to change, duplicate, or unclear, and the tests are green. | When the behavior is not covered by tests or the change is urgent. | Relevant project context and the stated inputs. |

### SK-14.2 Workflow

<a id="sk-14-2-workflow"></a>

1. Ensure the behavior is covered by tests.

2. Identify the smallest structural improvement.

3. Make one change at a time.

4. Run the tests after each change.

5. Keep the diff separate from feature work.

6. Measure whether the change reduced cost or risk.

### SK-14.3 Standards and best practices

<a id="sk-14-3-standards-and-best-practices"></a>

- Refactor with green tests.
- One change at a time.
- Do not mix refactoring with behavior changes.
- Keep the public interface stable unless intentional.
- Measure the benefit.

### SK-14.4 Implementation guidance

<a id="sk-14-4-implementation-guidance"></a>

Refactoring is a disciplined activity, not a rewrite. The tests define the behavior that must not change; the refactoring changes the structure underneath. Without tests, refactoring is guessing.

Keep refactoring commits separate from feature commits so they can be reviewed and reverted independently. If a refactor does not reduce complexity, duplication, or risk, it is not worth the churn.

### SK-14.5 Anti-patterns

<a id="sk-14-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Refactoring without tests | Behavior changes silently. | Add characterization tests first. |
| Mixing refactor and feature | Review and rollback become difficult. | Separate the commits. |
| Large rewrites | Risk and review cost explode. | Refactor incrementally. |
| Refactoring for taste | Churn without benefit. | Measure complexity and change cost. |

### SK-14.6 Quality checks

<a id="sk-14-6-quality-checks"></a>

- [ ] Behavior is covered by tests.
- [ ] One change at a time.
- [ ] Tests remain green.
- [ ] Refactoring is separated from features.
- [ ] The benefit is observable.

### SK-14.7 Tools and references

<a id="sk-14-7-tools-and-references"></a>

- Test suite
- Static analysis
- Code coverage
- Git history

### SK-14.8 Inputs and outputs

<a id="sk-14-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Codebase, tests, structural problem. |
| Outputs | Refactored code, green tests, reduced complexity. |

### SK-14.9 Related skills

<a id="sk-14-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-05 | Skill | Test-Driven Development |
| SK-08 | Skill | Code Review |
| SK-09 | Skill | Regression Detection |

### SK-14.10 Skill card

<a id="sk-14-10-skill-card"></a>

```yaml
name: Refactoring
id: SK-14
domain: Engineering workflow
purpose: Improve internal structure without changing external behavior.
activate_when: >
  When code is hard to change, duplicate, or unclear, and the tests are green.
do_not_activate_when: >
  When the behavior is not covered by tests or the change is urgent.
inputs: Codebase, tests, structural problem.
outputs: Refactored code, green tests, reduced complexity.
related: SK-05, SK-08, SK-09
review_cadence: quarterly
owner: agent skill system
```

### SK-14.11 Activation prompt

<a id="sk-14-11-activation-prompt"></a>

```text
Use the Refactoring skill.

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

## SK-47 - API Design

<a id="sk-47"></a>

| Field | Value |
| --- | --- |
| ID | SK-47 |
| Domain | Backend and APIs |
| Purpose | Design APIs that are consistent, evolvable, and safe to consume. |
| Order in library | 1 of 76 |

> **Purpose**
>
> Design APIs that are consistent, evolvable, and safe to consume.

### SK-47.1 Activation rules

<a id="sk-47-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When creating or changing a public or internal API. | When the API is internal to a single process and has no contract. | Relevant project context and the stated inputs. |

### SK-47.2 Workflow

<a id="sk-47-2-workflow"></a>

1. Define resources, actions, and error semantics.

2. Use consistent naming and versioning.

3. Design pagination, filtering, and sorting.

4. Define authentication, authorization, and rate limits.

5. Document the contract with examples.

6. Test the contract against consumers.

### SK-47.3 Standards and best practices

<a id="sk-47-3-standards-and-best-practices"></a>

- Resource-oriented naming.
- Consistent error envelopes.
- Explicit versioning.
- Narrow scopes and rate limits.
- Contract tests.

### SK-47.4 Implementation guidance

<a id="sk-47-4-implementation-guidance"></a>

An API is a promise. Every endpoint, field, and error code is a contract that consumers will depend on. Design resources and actions consistently, use a stable error envelope, and version breaking changes with a deprecation window.

Define pagination, filtering, and sorting before the first consumer asks. Authenticate and authorize every endpoint. Test the contract with real consumers so the documentation matches behavior.

### SK-47.5 Anti-patterns

<a id="sk-47-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| verbs in URLs for resources | The API becomes inconsistent. | Use resource-oriented routes. |
| Inconsistent errors | Clients cannot handle failures. | Use one error envelope. |
| No versioning | Breaking changes surprise consumers. | Version and deprecate deliberately. |
| Trusting client-side authorization | Any user can call the endpoint. | Enforce authorization server-side. |

### SK-47.6 Quality checks

<a id="sk-47-6-quality-checks"></a>

- [ ] Naming is consistent.
- [ ] Errors use one envelope.
- [ ] Versioning is defined.
- [ ] Pagination and filtering are designed.
- [ ] Auth and rate limits are enforced.
- [ ] Contract tests exist.

### SK-47.7 Tools and references

<a id="sk-47-7-tools-and-references"></a>

- OpenAPI
- API design guidelines
- Contract tests
- Documentation

### SK-47.8 Inputs and outputs

<a id="sk-47-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Domain model, consumers, security requirements. |
| Outputs | API contract with errors, versioning, and docs. |

### SK-47.9 Related skills

<a id="sk-47-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-52 | Skill | gRPC and OpenAPI |
| SK-48 | Skill | FastAPI |
| SK-49 | Skill | Django |
| SK-65 | Skill | Authorization |

### SK-47.10 Skill card

<a id="sk-47-10-skill-card"></a>

```yaml
name: API Design
id: SK-47
domain: Backend and APIs
purpose: Design APIs that are consistent, evolvable, and safe to consume.
activate_when: >
  When creating or changing a public or internal API.
do_not_activate_when: >
  When the API is internal to a single process and has no contract.
inputs: Domain model, consumers, security requirements.
outputs: API contract with errors, versioning, and docs.
related: SK-52, SK-48, SK-49, SK-65
review_cadence: quarterly
owner: agent skill system
```

### SK-47.11 Activation prompt

<a id="sk-47-11-activation-prompt"></a>

```text
Use the API Design skill.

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

## SK-48 - FastAPI

<a id="sk-48"></a>

| Field | Value |
| --- | --- |
| ID | SK-48 |
| Domain | Backend and APIs |
| Purpose | Build typed, async Python APIs with validation and automatic documentation. |
| Order in library | 2 of 76 |

> **Purpose**
>
> Build typed, async Python APIs with validation and automatic documentation.

### SK-48.1 Activation rules

<a id="sk-48-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When building a Python API or service with FastAPI. | When the project uses Django, Flask, or another framework by policy. | Relevant project context and the stated inputs. |

### SK-48.2 Workflow

<a id="sk-48-2-workflow"></a>

1. Model requests and responses with Pydantic.

2. Use dependency injection for shared concerns.

3. Choose sync or async handlers deliberately.

4. Validate input at the boundary.

5. Configure OpenAPI and error handling.

6. Test with a test client and contract tests.

### SK-48.3 Standards and best practices

<a id="sk-48-3-standards-and-best-practices"></a>

- Pydantic models at the boundary.
- Dependency injection for shared concerns.
- Async where it helps, not everywhere.
- Explicit error handlers.
- Test the contract.

### SK-48.4 Implementation guidance

<a id="sk-48-4-implementation-guidance"></a>

FastAPI combines Pydantic validation, dependency injection, and OpenAPI generation. Model requests and responses explicitly so validation and documentation stay in sync. Use dependencies for authentication, database sessions, and shared configuration rather than repeating setup in every route.

Choose async only when the work is genuinely non-blocking; wrapping blocking calls in async handlers blocks the event loop. Add explicit exception handlers so errors use a consistent envelope.

### SK-48.5 Anti-patterns

<a id="sk-48-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Blocking calls in async handlers | The event loop is blocked. | Use sync handlers or offload blocking work. |
| Unvalidated input | Invalid data reaches the domain. | Use Pydantic models at the boundary. |
| No error envelope | Clients cannot parse failures. | Add exception handlers. |
| Untested serialization | Contract drift. | Add contract tests. |

### SK-48.6 Quality checks

<a id="sk-48-6-quality-checks"></a>

- [ ] Request and response models are typed.
- [ ] Dependencies are used.
- [ ] Async is justified.
- [ ] Errors are handled consistently.
- [ ] OpenAPI is generated.
- [ ] Contract tests pass.

### SK-48.7 Tools and references

<a id="sk-48-7-tools-and-references"></a>

- FastAPI
- Pydantic
- httpx
- pytest
- OpenAPI

### SK-48.8 Inputs and outputs

<a id="sk-48-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | API contract, domain model, performance needs. |
| Outputs | FastAPI service with validation and docs. |

### SK-48.9 Related skills

<a id="sk-48-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-47 | Skill | API Design |
| SK-53 | Skill | Database Schema Design |
| SK-67 | Skill | Input Validation |

### SK-48.10 Skill card

<a id="sk-48-10-skill-card"></a>

```yaml
name: FastAPI
id: SK-48
domain: Backend and APIs
purpose: Build typed, async Python APIs with validation and automatic documentation.
activate_when: >
  When building a Python API or service with FastAPI.
do_not_activate_when: >
  When the project uses Django, Flask, or another framework by policy.
inputs: API contract, domain model, performance needs.
outputs: FastAPI service with validation and docs.
related: SK-47, SK-53, SK-67
review_cadence: quarterly
owner: agent skill system
```

### SK-48.11 Activation prompt

<a id="sk-48-11-activation-prompt"></a>

```text
Use the FastAPI skill.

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

## SK-49 - Django

<a id="sk-49"></a>

| Field | Value |
| --- | --- |
| ID | SK-49 |
| Domain | Backend and APIs |
| Purpose | Build maintainable Django applications with clear apps, models, and migrations. |
| Order in library | 3 of 76 |

> **Purpose**
>
> Build maintainable Django applications with clear apps, models, and migrations.

### SK-49.1 Activation rules

<a id="sk-49-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When building or refactoring a Django project. | When the project is a lightweight API better served by a smaller framework. | Relevant project context and the stated inputs. |

### SK-49.2 Workflow

<a id="sk-49-2-workflow"></a>

1. Organize apps by domain.

2. Model data with explicit constraints.

3. Use migrations for every schema change.

4. Keep views thin and business logic in services or models.

5. Configure authentication and permissions.

6. Test models, views, and migrations.

### SK-49.3 Standards and best practices

<a id="sk-49-3-standards-and-best-practices"></a>

- Apps by domain.
- Explicit model constraints.
- Migrations for every change.
- Thin views.
- Test before deploy.

### SK-49.4 Implementation guidance

<a id="sk-49-4-implementation-guidance"></a>

Django is a batteries-included framework: ORM, admin, auth, and migrations. Its power is also its risk; it is easy to put business logic in views and templates. Keep views thin and move logic into services or model methods.

Use migrations for every schema change and test them against production-like data. Keep apps organized by domain, not by technical layer, so features remain cohesive.

### SK-49.5 Anti-patterns

<a id="sk-49-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Business logic in views | Untestable and duplicated. | Move logic to services or models. |
| Editing the database manually | Drift and broken migrations. | Use migrations. |
| God apps | Ownership and build times degrade. | Split by domain. |
| Skipping migration tests | Production breaks. | Test migrations on production-like data. |

### SK-49.6 Quality checks

<a id="sk-49-6-quality-checks"></a>

- [ ] Apps are domain-organized.
- [ ] Models have constraints.
- [ ] Migrations exist for every change.
- [ ] Views are thin.
- [ ] Auth is configured.
- [ ] Migrations were tested.

### SK-49.7 Tools and references

<a id="sk-49-7-tools-and-references"></a>

- Django
- Django ORM
- pytest-django
- migration loader

### SK-49.8 Inputs and outputs

<a id="sk-49-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Domain model, admin needs, auth requirements. |
| Outputs | Django project with apps, models, and migrations. |

### SK-49.9 Related skills

<a id="sk-49-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-53 | Skill | Database Schema Design |
| SK-55 | Skill | Database Migrations |
| SK-64 | Skill | Authentication |

### SK-49.10 Skill card

<a id="sk-49-10-skill-card"></a>

```yaml
name: Django
id: SK-49
domain: Backend and APIs
purpose: Build maintainable Django applications with clear apps, models, and migrations.
activate_when: >
  When building or refactoring a Django project.
do_not_activate_when: >
  When the project is a lightweight API better served by a smaller framework.
inputs: Domain model, admin needs, auth requirements.
outputs: Django project with apps, models, and migrations.
related: SK-53, SK-55, SK-64
review_cadence: quarterly
owner: agent skill system
```

### SK-49.11 Activation prompt

<a id="sk-49-11-activation-prompt"></a>

```text
Use the Django skill.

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

## SK-50 - Express and NestJS

<a id="sk-50"></a>

| Field | Value |
| --- | --- |
| ID | SK-50 |
| Domain | Backend and APIs |
| Purpose | Build structured Node.js services with clear modules and middleware. |
| Order in library | 4 of 76 |

> **Purpose**
>
> Build structured Node.js services with clear modules and middleware.

### SK-50.1 Activation rules

<a id="sk-50-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When building a Node.js API or service. | When the project uses another runtime or framework by policy. | Relevant project context and the stated inputs. |

### SK-50.2 Workflow

<a id="sk-50-2-workflow"></a>

1. Organize routes, controllers, services, and data access.

2. Use middleware for cross-cutting concerns.

3. Validate input at the boundary.

4. Handle errors and async rejections.

5. Configure logging and graceful shutdown.

6. Test routes and services.

### SK-50.3 Standards and best practices

<a id="sk-50-3-standards-and-best-practices"></a>

- Layered structure.
- Middleware for cross-cutting concerns.
- Validation at the boundary.
- Central error handling.
- Graceful shutdown.

### SK-50.4 Implementation guidance

<a id="sk-50-4-implementation-guidance"></a>

Express is minimal, so structure is the team's responsibility. NestJS adds modules, dependency injection, and decorators, but the same layering principles apply. Keep routes thin, put business logic in services, and keep data access separate.

Use middleware for authentication, logging, and error handling. Validate input at the boundary. Handle async rejections and add graceful shutdown so deploys do not drop in-flight requests.

### SK-50.5 Anti-patterns

<a id="sk-50-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Business logic in routes | Untestable and duplicated. | Move logic to services. |
| No central error handling | Unhandled rejections crash the process. | Add error middleware. |
| Callback-style async | Errors are missed. | Use async/await with try/catch. |
| No graceful shutdown | Deploys drop requests. | Handle SIGTERM and drain. |

### SK-50.6 Quality checks

<a id="sk-50-6-quality-checks"></a>

- [ ] Structure is layered.
- [ ] Middleware handles cross-cutting concerns.
- [ ] Input is validated.
- [ ] Errors are centralized.
- [ ] Shutdown is graceful.
- [ ] Routes are tested.

### SK-50.7 Tools and references

<a id="sk-50-7-tools-and-references"></a>

- Express
- NestJS
- Zod
- pino
- supertest

### SK-50.8 Inputs and outputs

<a id="sk-50-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | API contract, domain logic, runtime constraints. |
| Outputs | Node.js service with layered structure and tests. |

### SK-50.9 Related skills

<a id="sk-50-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-47 | Skill | API Design |
| SK-67 | Skill | Input Validation |
| SK-70 | Skill | Logging and Observability |

### SK-50.10 Skill card

<a id="sk-50-10-skill-card"></a>

```yaml
name: Express and NestJS
id: SK-50
domain: Backend and APIs
purpose: Build structured Node.js services with clear modules and middleware.
activate_when: >
  When building a Node.js API or service.
do_not_activate_when: >
  When the project uses another runtime or framework by policy.
inputs: API contract, domain logic, runtime constraints.
outputs: Node.js service with layered structure and tests.
related: SK-47, SK-67, SK-70
review_cadence: quarterly
owner: agent skill system
```

### SK-50.11 Activation prompt

<a id="sk-50-11-activation-prompt"></a>

```text
Use the Express and NestJS skill.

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

## SK-51 - Go Services

<a id="sk-51"></a>

| Field | Value |
| --- | --- |
| ID | SK-51 |
| Domain | Backend and APIs |
| Purpose | Build reliable Go services with simple concurrency and explicit errors. |
| Order in library | 5 of 76 |

> **Purpose**
>
> Build reliable Go services with simple concurrency and explicit errors.

### SK-51.1 Activation rules

<a id="sk-51-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When building a Go service or CLI. | When the project uses another language by policy. | Relevant project context and the stated inputs. |

### SK-51.2 Workflow

<a id="sk-51-2-workflow"></a>

1. Keep packages small and focused.

2. Make the zero value useful.

3. Handle errors explicitly.

4. Use goroutines and channels with clear ownership.

5. Add context and cancellation.

6. Test with table-driven tests.

### SK-51.3 Standards and best practices

<a id="sk-51-3-standards-and-best-practices"></a>

- Small packages.
- Explicit error handling.
- Context for cancellation.
- Ownership for goroutines.
- Table-driven tests.

### SK-51.4 Implementation guidance

<a id="sk-51-4-implementation-guidance"></a>

Go favors simplicity: small packages, explicit errors, and composition over inheritance. Make the zero value useful so types work without initialization. Handle errors at the boundary rather than ignoring them.

Concurrency is cheap but not free. Every goroutine must have an owner and a way to stop. Use context for cancellation and deadlines. Test with table-driven tests for clear coverage of edge cases.

### SK-51.5 Anti-patterns

<a id="sk-51-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Ignoring errors | Failures are silent. | Handle or wrap errors. |
| Leaking goroutines | Memory and resource leaks. | Give every goroutine an owner and exit. |
| Giant packages | Coupling and build issues. | Keep packages small. |
| No context cancellation | Work continues after the request. | Pass context and honor it. |

### SK-51.6 Quality checks

<a id="sk-51-6-quality-checks"></a>

- [ ] Packages are small.
- [ ] Errors are handled.
- [ ] Goroutines have owners.
- [ ] Context is used.
- [ ] Tests are table-driven.
- [ ] Cancellation is honored.

### SK-51.7 Tools and references

<a id="sk-51-7-tools-and-references"></a>

- Go
- context
- errgroup
- testing
- pprof

### SK-51.8 Inputs and outputs

<a id="sk-51-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Service requirements, concurrency needs, SLOs. |
| Outputs | Go service with explicit errors and tests. |

### SK-51.9 Related skills

<a id="sk-51-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-52 | Skill | gRPC and OpenAPI |
| SK-70 | Skill | Logging and Observability |
| SK-72 | Skill | CI/CD |

### SK-51.10 Skill card

<a id="sk-51-10-skill-card"></a>

```yaml
name: Go Services
id: SK-51
domain: Backend and APIs
purpose: Build reliable Go services with simple concurrency and explicit errors.
activate_when: >
  When building a Go service or CLI.
do_not_activate_when: >
  When the project uses another language by policy.
inputs: Service requirements, concurrency needs, SLOs.
outputs: Go service with explicit errors and tests.
related: SK-52, SK-70, SK-72
review_cadence: quarterly
owner: agent skill system
```

### SK-51.11 Activation prompt

<a id="sk-51-11-activation-prompt"></a>

```text
Use the Go Services skill.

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

## SK-52 - gRPC and OpenAPI

<a id="sk-52"></a>

| Field | Value |
| --- | --- |
| ID | SK-52 |
| Domain | Backend and APIs |
| Purpose | Choose and implement the right service contract for internal and external consumers. |
| Order in library | 6 of 76 |

> **Purpose**
>
> Choose and implement the right service contract for internal and external consumers.

### SK-52.1 Activation rules

<a id="sk-52-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When designing service-to-service communication or a public API. | When a simple REST endpoint with no contract is sufficient. | Relevant project context and the stated inputs. |

### SK-52.2 Workflow

<a id="sk-52-2-workflow"></a>

1. Choose REST/OpenAPI for broad external consumption and gRPC for internal typed contracts.

2. Define the schema and versioning.

3. Handle backward compatibility.

4. Add authentication, deadlines, and error mapping.

5. Generate clients and server stubs.

6. Test the contract across languages.

### SK-52.3 Standards and best practices

<a id="sk-52-3-standards-and-best-practices"></a>

- Schema-first.
- Backward-compatible evolution.
- Explicit deadlines and errors.
- Authentication at the channel.
- Contract tests.

### SK-52.4 Implementation guidance

<a id="sk-52-4-implementation-guidance"></a>

OpenAPI is the default for external HTTP APIs because it is readable and widely supported. gRPC is strong for internal typed contracts with streaming and code generation. Choose based on consumers, not fashion.

Evolve the schema backward-compatibly: add optional fields, avoid renaming, and deprecate before removing. Set deadlines and map errors consistently. Generate clients and test the contract across the languages you support.

### SK-52.5 Anti-patterns

<a id="sk-52-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Breaking schema changes | Consumers break. | Add optional fields and deprecate. |
| No deadlines | Calls hang. | Set deadlines and propagate cancellation. |
| Leaking internal errors | Clients depend on details. | Map errors to stable codes. |
| No contract tests | Drift between client and server. | Test the contract. |

### SK-52.6 Quality checks

<a id="sk-52-6-quality-checks"></a>

- [ ] The contract choice is justified.
- [ ] Schema is versioned.
- [ ] Evolution is backward-compatible.
- [ ] Deadlines are set.
- [ ] Errors are mapped.
- [ ] Contract tests pass.

### SK-52.7 Tools and references

<a id="sk-52-7-tools-and-references"></a>

- OpenAPI
- Protobuf
- gRPC
- buf
- generated clients

### SK-52.8 Inputs and outputs

<a id="sk-52-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Consumer needs, latency, streaming, language support. |
| Outputs | Typed service contract with clients and tests. |

### SK-52.9 Related skills

<a id="sk-52-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-47 | Skill | API Design |
| SK-48 | Skill | FastAPI |
| SK-51 | Skill | Go Services |

### SK-52.10 Skill card

<a id="sk-52-10-skill-card"></a>

```yaml
name: gRPC and OpenAPI
id: SK-52
domain: Backend and APIs
purpose: Choose and implement the right service contract for internal and external consumers.
activate_when: >
  When designing service-to-service communication or a public API.
do_not_activate_when: >
  When a simple REST endpoint with no contract is sufficient.
inputs: Consumer needs, latency, streaming, language support.
outputs: Typed service contract with clients and tests.
related: SK-47, SK-48, SK-51
review_cadence: quarterly
owner: agent skill system
```

### SK-52.11 Activation prompt

<a id="sk-52-11-activation-prompt"></a>

```text
Use the gRPC and OpenAPI skill.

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

## SK-53 - Database Schema Design

<a id="sk-53"></a>

| Field | Value |
| --- | --- |
| ID | SK-53 |
| Domain | Data |
| Purpose | Design a schema that enforces integrity and supports the queries the product needs. |
| Order in library | 7 of 76 |

> **Purpose**
>
> Design a schema that enforces integrity and supports the queries the product needs.

### SK-53.1 Activation rules

<a id="sk-53-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When creating a new schema or adding a significant entity. | When the change is a single nullable column in an existing table. | Relevant project context and the stated inputs. |

### SK-53.2 Workflow

<a id="sk-53-2-workflow"></a>

1. Model entities and relationships.

2. Choose keys and constraints.

3. Define indexes for the main queries.

4. Plan for soft deletes, auditing, and timezones.

5. Write the migration.

6. Test with production-like data.

### SK-53.3 Standards and best practices

<a id="sk-53-3-standards-and-best-practices"></a>

- Constraints enforce integrity.
- Keys are deliberate.
- Indexes match queries.
- Timezones are stored in UTC.
- Migrations are tested.

### SK-53.4 Implementation guidance

<a id="sk-53-4-implementation-guidance"></a>

A schema is a contract between the application and the database. Use constraints to enforce integrity: primary keys, foreign keys, unique indexes, and check constraints. Choose keys deliberately, and avoid natural keys that can change.

Index for the queries the product actually runs. Plan for soft deletes, auditing, and UTC timestamps. Write a migration and test it on production-like data, including the rollback path.

### SK-53.5 Anti-patterns

<a id="sk-53-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| No foreign keys | Orphaned records and corrupt joins. | Add constraints. |
| Missing unique constraints | Duplicates appear under concurrency. | Enforce uniqueness in the database. |
| Indexing everything | Write cost rises. | Index the queries that need it. |
| Local-time timestamps | Timezone bugs. | Store UTC. |

### SK-53.6 Quality checks

<a id="sk-53-6-quality-checks"></a>

- [ ] Entities and relationships are modeled.
- [ ] Constraints exist.
- [ ] Indexes match queries.
- [ ] Timezones are UTC.
- [ ] Migration is tested.
- [ ] Rollback is possible.

### SK-53.7 Tools and references

<a id="sk-53-7-tools-and-references"></a>

- PostgreSQL
- Prisma
- Drizzle
- SQL
- migration tool

### SK-53.8 Inputs and outputs

<a id="sk-53-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Domain model, query patterns, integrity requirements. |
| Outputs | Schema with constraints, indexes, and migration. |

### SK-53.9 Related skills

<a id="sk-53-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-54 | Skill | Query Optimization |
| SK-55 | Skill | Database Migrations |
| SK-56 | Skill | Caching |

### SK-53.10 Skill card

<a id="sk-53-10-skill-card"></a>

```yaml
name: Database Schema Design
id: SK-53
domain: Data
purpose: Design a schema that enforces integrity and supports the queries the product needs.
activate_when: >
  When creating a new schema or adding a significant entity.
do_not_activate_when: >
  When the change is a single nullable column in an existing table.
inputs: Domain model, query patterns, integrity requirements.
outputs: Schema with constraints, indexes, and migration.
related: SK-54, SK-55, SK-56
review_cadence: quarterly
owner: agent skill system
```

### SK-53.11 Activation prompt

<a id="sk-53-11-activation-prompt"></a>

```text
Use the Database Schema Design skill.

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

## SK-54 - Query Optimization

<a id="sk-54"></a>

| Field | Value |
| --- | --- |
| ID | SK-54 |
| Domain | Data |
| Purpose | Make database queries fast and predictable at production scale. |
| Order in library | 8 of 76 |

> **Purpose**
>
> Make database queries fast and predictable at production scale.

### SK-54.1 Activation rules

<a id="sk-54-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When a query is slow, a page times out, or the database CPU is high. | When the query is already fast and covered by a budget. | Relevant project context and the stated inputs. |

### SK-54.2 Workflow

<a id="sk-54-2-workflow"></a>

1. Capture the slow query and its plan.

2. Identify the dominant cost: scan, join, sort, or lock.

3. Add or adjust indexes.

4. Rewrite N+1 and pagination patterns.

5. Measure again with production-like data.

6. Add a regression check.

### SK-54.3 Standards and best practices

<a id="sk-54-3-standards-and-best-practices"></a>

- Measure with real volume.
- Read the execution plan.
- Index the predicate and sort.
- Avoid N+1.
- Measure after every change.

### SK-54.4 Implementation guidance

<a id="sk-54-4-implementation-guidance"></a>

Query optimization starts with the execution plan, not intuition. A sequential scan may be correct for a small table and catastrophic for a large one. Look at the predicate, the join order, the sort, and the number of rows returned.

Index the columns used in filters and sorts. Eliminate N+1 patterns with joins or batched loading. Use cursor pagination for large or changing datasets. Measure with production-like volume, because plans change with data distribution.

### SK-54.5 Anti-patterns

<a id="sk-54-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Optimizing without a plan | Effort goes to the wrong cost. | Read the execution plan. |
| N+1 queries | Latency scales with rows. | Batch related data. |
| Offset pagination on large tables | Slow and inconsistent. | Use cursor pagination. |
| Indexing everything | Write cost rises. | Index what the queries need. |

### SK-54.6 Quality checks

<a id="sk-54-6-quality-checks"></a>

- [ ] The slow query is captured.
- [ ] The plan is analyzed.
- [ ] Indexes match predicates.
- [ ] N+1 is eliminated.
- [ ] Pagination is appropriate.
- [ ] Improvement is measured.

### SK-54.7 Tools and references

<a id="sk-54-7-tools-and-references"></a>

- EXPLAIN ANALYZE
- Query profiler
- pg_stat_statements
- ORM query logging

### SK-54.8 Inputs and outputs

<a id="sk-54-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Slow query, schema, data volume, workload. |
| Outputs | Optimized query with measured improvement. |

### SK-54.9 Related skills

<a id="sk-54-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-53 | Skill | Database Schema Design |
| SK-56 | Skill | Caching |
| SK-11 | Skill | Performance Review |

### SK-54.10 Skill card

<a id="sk-54-10-skill-card"></a>

```yaml
name: Query Optimization
id: SK-54
domain: Data
purpose: Make database queries fast and predictable at production scale.
activate_when: >
  When a query is slow, a page times out, or the database CPU is high.
do_not_activate_when: >
  When the query is already fast and covered by a budget.
inputs: Slow query, schema, data volume, workload.
outputs: Optimized query with measured improvement.
related: SK-53, SK-56, SK-11
review_cadence: quarterly
owner: agent skill system
```

### SK-54.11 Activation prompt

<a id="sk-54-11-activation-prompt"></a>

```text
Use the Query Optimization skill.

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

## SK-55 - Database Migrations

<a id="sk-55"></a>

| Field | Value |
| --- | --- |
| ID | SK-55 |
| Domain | Data |
| Purpose | Change the schema safely without downtime or data loss. |
| Order in library | 9 of 76 |

> **Purpose**
>
> Change the schema safely without downtime or data loss.

### SK-55.1 Activation rules

<a id="sk-55-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When adding, changing, or removing tables, columns, or constraints. | When the change is a code-only fix with no schema impact. | Relevant project context and the stated inputs. |

### SK-55.2 Workflow

<a id="sk-55-2-workflow"></a>

1. Classify the change as reversible, staged, or irreversible.

2. Write the migration with a rollback or expansion plan.

3. Test on production-like data.

4. Deploy backward-compatible code first.

5. Apply the migration during low traffic.

6. Verify the application and data after.

### SK-55.3 Standards and best practices

<a id="sk-55-3-standards-and-best-practices"></a>

- Backward compatibility for one release.
- Test migrations on real volume.
- Never delete data without a backup.
- Monitor during and after.
- Document the rollback.

### SK-55.4 Implementation guidance

<a id="sk-55-4-implementation-guidance"></a>

Migrations fail in ways that code changes do not: they can lock tables, rewrite data, or leave the schema incompatible with the running application. Use the expand-contract pattern: add the new structure, migrate data, switch reads and writes, then remove the old structure in a later release.

Test on production-like data and measure the duration. Never delete data without a backup. Monitor the application and the database during and after the migration.

### SK-55.5 Anti-patterns

<a id="sk-55-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Big-bang migrations | Long locks and downtime. | Stage the change. |
| No rollback | A failed migration becomes an outage. | Write a reversal plan. |
| Deleting data without a backup | Permanent loss. | Back up first. |
| Deploying code and schema together incompatibly | The app breaks. | Deploy backward-compatible code first. |

### SK-55.6 Quality checks

<a id="sk-55-6-quality-checks"></a>

- [ ] The change is classified.
- [ ] A rollback exists.
- [ ] The migration was tested on real volume.
- [ ] Code is backward-compatible.
- [ ] Monitoring is in place.
- [ ] Data is backed up.

### SK-55.7 Tools and references

<a id="sk-55-7-tools-and-references"></a>

- Migration tool
- Database backups
- pg_dump
- pt-online-schema-change
- gh-ost

### SK-55.8 Inputs and outputs

<a id="sk-55-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Schema change, data volume, downtime tolerance. |
| Outputs | Safe migration with rollback and verification. |

### SK-55.9 Related skills

<a id="sk-55-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-53 | Skill | Database Schema Design |
| SK-71 | Skill | Backup and Recovery |
| SK-72 | Skill | CI/CD |

### SK-55.10 Skill card

<a id="sk-55-10-skill-card"></a>

```yaml
name: Database Migrations
id: SK-55
domain: Data
purpose: Change the schema safely without downtime or data loss.
activate_when: >
  When adding, changing, or removing tables, columns, or constraints.
do_not_activate_when: >
  When the change is a code-only fix with no schema impact.
inputs: Schema change, data volume, downtime tolerance.
outputs: Safe migration with rollback and verification.
related: SK-53, SK-71, SK-72
review_cadence: quarterly
owner: agent skill system
```

### SK-55.11 Activation prompt

<a id="sk-55-11-activation-prompt"></a>

```text
Use the Database Migrations skill.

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

## SK-56 - Caching

<a id="sk-56"></a>

| Field | Value |
| --- | --- |
| ID | SK-56 |
| Domain | Data |
| Purpose | Reduce latency and load without serving stale or incorrect data. |
| Order in library | 10 of 76 |

> **Purpose**
>
> Reduce latency and load without serving stale or incorrect data.

### SK-56.1 Activation rules

<a id="sk-56-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When a read-heavy path is slow or the database is under pressure. | When the data changes constantly and staleness is unacceptable. | Relevant project context and the stated inputs. |

### SK-56.2 Workflow

<a id="sk-56-2-workflow"></a>

1. Identify the read-heavy path and its freshness requirement.

2. Choose a cache: in-memory, Redis, or CDN.

3. Define a key that includes all dependencies.

4. Set a TTL and invalidation strategy.

5. Protect against stampedes.

6. Measure hit rate and staleness.

### SK-56.3 Standards and best practices

<a id="sk-56-3-standards-and-best-practices"></a>

- Cache keys include dependencies.
- TTL matches freshness.
- Invalidate on writes.
- Protect against stampedes.
- Measure hit rate and staleness.

### SK-56.4 Implementation guidance

<a id="sk-56-4-implementation-guidance"></a>

Caching is a trade-off between performance and freshness. Choose the freshness requirement first, then the TTL and invalidation strategy. A cache key must include every parameter that changes the response, including tenant and user.

Invalidate or update the cache on writes. Protect against stampedes with locking or stale-while-revalidate. Measure hit rate and staleness; a high hit rate with stale data is a failure.

### SK-56.5 Anti-patterns

<a id="sk-56-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Cache key missing tenant | Users see each other's data. | Include tenant and user. |
| TTL too long | Users see stale data. | Shorten the TTL or invalidate. |
| No stampede protection | The database is overwhelmed on expiry. | Use locking or early refresh. |
| No invalidation | Stale data persists. | Invalidate on writes. |

### SK-56.6 Quality checks

<a id="sk-56-6-quality-checks"></a>

- [ ] Freshness is defined.
- [ ] Keys include dependencies.
- [ ] TTL is appropriate.
- [ ] Invalidation exists.
- [ ] Stampede protection exists.
- [ ] Hit rate and staleness are measured.

### SK-56.7 Tools and references

<a id="sk-56-7-tools-and-references"></a>

- Redis
- CDN
- In-memory cache
- Cache headers

### SK-56.8 Inputs and outputs

<a id="sk-56-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Read patterns, freshness requirements, invalidation events. |
| Outputs | Caching layer with keys, TTL, and invalidation. |

### SK-56.9 Related skills

<a id="sk-56-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-54 | Skill | Query Optimization |
| SK-17 | Skill | Visual Direction |
| SK-70 | Skill | Logging and Observability |

### SK-56.10 Skill card

<a id="sk-56-10-skill-card"></a>

```yaml
name: Caching
id: SK-56
domain: Data
purpose: Reduce latency and load without serving stale or incorrect data.
activate_when: >
  When a read-heavy path is slow or the database is under pressure.
do_not_activate_when: >
  When the data changes constantly and staleness is unacceptable.
inputs: Read patterns, freshness requirements, invalidation events.
outputs: Caching layer with keys, TTL, and invalidation.
related: SK-54, SK-17, SK-70
review_cadence: quarterly
owner: agent skill system
```

### SK-56.11 Activation prompt

<a id="sk-56-11-activation-prompt"></a>

```text
Use the Caching skill.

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
