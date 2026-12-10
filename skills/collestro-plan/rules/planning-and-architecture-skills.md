# Planning, Architecture, Estimation & ADR Skills

## SK-01 - Requirements Discovery

<a id="sk-01"></a>

| Field | Value |
| --- | --- |
| ID | SK-01 |
| Domain | Engineering workflow |
| Purpose | Turn a vague request into a testable problem statement before writing code. |
| Order in library | 1 of 76 |

> **Purpose**
>
> Turn a vague request into a testable problem statement before writing code.

### SK-01.1 Activation rules

<a id="sk-01-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When the request is ambiguous, new, cross-cutting, or describes a workflow rather than a single fix. | When the change is a one-line fix with a precise specification and no design trade-offs. | Relevant project context and the stated inputs. |

### SK-01.2 Workflow

<a id="sk-01-2-workflow"></a>

1. Restate the request in your own words and identify what is still unknown.

2. Ask about the user, the situation, and the outcome the user wants, not the feature.

3. Inspect the existing project and any referenced material before asking questions.

4. Write a one-sentence problem statement with a measurable outcome.

5. List assumptions and the evidence that would confirm or refute each.

6. Agree on scope, non-goals, and the first testable slice.

### SK-01.3 Standards and best practices

<a id="sk-01-3-standards-and-best-practices"></a>

- Ask about past behavior, not hypothetical preferences.
- Separate the problem from the solution.
- Name the user and the job, not the department.
- State what would change your mind.
- Keep the brief to one page and make it testable.

### SK-01.4 Implementation guidance

<a id="sk-01-4-implementation-guidance"></a>

Requirements discovery is not a meeting; it is an evidence-gathering loop. Read the code, logs, and prior decisions first, because the project already answers many questions. Then ask only what the project cannot answer, and record the answers as assumptions with owners and validation methods.

The output is not a document; it is shared understanding. A good brief lets a new engineer explain the problem, the target user, the desired outcome, and the non-goals without a meeting. If the brief requires a meeting to interpret, it is not finished.

### SK-01.5 Anti-patterns

<a id="sk-01-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Starting with a feature request | The team builds the requested feature without testing whether it solves the problem. | Rewrite the request as a user problem and a measurable outcome. |
| Asking leading questions | The research confirms the team's existing plan. | Ask open questions about past behavior and concrete situations. |
| Skipping the existing project | The team rebuilds something that already exists or breaks a hidden constraint. | Inspect the code, logs, and prior decisions first. |
| Treating assumptions as facts | The plan rests on untested beliefs. | List assumptions and define the cheapest test for each. |

### SK-01.6 Quality checks

<a id="sk-01-6-quality-checks"></a>

- [ ] The problem statement names a user, a situation, and a barrier.
- [ ] The desired outcome has a metric or an observable signal.
- [ ] At least three assumptions are listed with a validation method.
- [ ] Scope and non-goals are explicit.
- [ ] The brief fits on one page.
- [ ] A new team member can restate the problem without a meeting.

### SK-01.7 Tools and references

<a id="sk-01-7-tools-and-references"></a>

- Project repository and README
- Product analytics and support tickets
- User interviews or recordings
- Decision records and prior briefs

### SK-01.8 Inputs and outputs

<a id="sk-01-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Request, project context, user evidence, constraints. |
| Outputs | One-page problem brief, assumption list, scope, first slice. |

### SK-01.9 Related skills

<a id="sk-01-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-02 | Skill | Project Inspection |
| SK-03 | Skill | Architecture Planning |
| SK-04 | Skill | Task Decomposition |

### SK-01.10 Skill card

<a id="sk-01-10-skill-card"></a>

```yaml
name: Requirements Discovery
id: SK-01
domain: Engineering workflow
purpose: Turn a vague request into a testable problem statement before writing code.
activate_when: >
  When the request is ambiguous, new, cross-cutting, or describes a workflow rather than a single fix.
do_not_activate_when: >
  When the change is a one-line fix with a precise specification and no design trade-offs.
inputs: Request, project context, user evidence, constraints.
outputs: One-page problem brief, assumption list, scope, first slice.
related: SK-02, SK-03, SK-04
review_cadence: quarterly
owner: agent skill system
```

### SK-01.11 Activation prompt

<a id="sk-01-11-activation-prompt"></a>

```text
Use the Requirements Discovery skill.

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

## SK-02 - Project Inspection

<a id="sk-02"></a>

| Field | Value |
| --- | --- |
| ID | SK-02 |
| Domain | Engineering workflow |
| Purpose | Understand an existing codebase, its conventions, and its risk areas before changing it. |
| Order in library | 2 of 76 |

> **Purpose**
>
> Understand an existing codebase, its conventions, and its risk areas before changing it.

### SK-02.1 Activation rules

<a id="sk-02-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| Before any non-trivial change in a repository you did not build, and after a long absence from a project. | When the change is isolated to a file you already understand and the surrounding code is stable. | Relevant project context and the stated inputs. |

### SK-02.2 Workflow

<a id="sk-02-2-workflow"></a>

1. Read the README, contributing guide, and package manifests.

2. Map the directory structure and identify the entry points.

3. Trace one critical path from entry point to data store.

4. Identify conventions, tests, CI, and deployment configuration.

5. Run the test suite and the application locally.

6. Write a short orientation note with risks and open questions.

### SK-02.3 Standards and best practices

<a id="sk-02-3-standards-and-best-practices"></a>

- Read before writing.
- Trace behavior, not only files.
- Run the tests before changing code.
- Note conventions that are enforced and conventions that are accidental.
- Record open questions with owners.

### SK-02.4 Implementation guidance

<a id="sk-02-4-implementation-guidance"></a>

Project inspection is the fastest way to avoid breaking implicit contracts. A repository is a set of decisions, not only code: naming, layering, error handling, and test strategy all carry history. Read the tests and the CI configuration, because they encode what the team considers correct.

The output is an orientation note: architecture summary, critical paths, conventions, test and deploy commands, and the top risks. Keep it short enough to read before the first commit and update it as you learn.

### SK-02.5 Anti-patterns

<a id="sk-02-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Changing code without running the tests | The baseline is unknown, so regressions are invisible. | Run the suite and record the baseline before editing. |
| Ignoring local conventions | The change looks foreign and increases review cost. | Follow naming, layering, and error patterns already present. |
| Skipping the data model | The change breaks a constraint or duplicates a concept. | Trace the schema and the data flow first. |
| Assuming the README is current | The team follows outdated instructions. | Verify commands against the actual configuration. |

### SK-02.6 Quality checks

<a id="sk-02-6-quality-checks"></a>

- [ ] Architecture and entry points are documented.
- [ ] One critical path is traced end to end.
- [ ] Test, lint, and deploy commands are verified.
- [ ] Conventions and risks are recorded.
- [ ] Open questions have owners.
- [ ] The orientation note is updated after the first change.

### SK-02.7 Tools and references

<a id="sk-02-7-tools-and-references"></a>

- Repository and README
- Dependency manifest and lockfile
- CI configuration
- Test suite and local environment

### SK-02.8 Inputs and outputs

<a id="sk-02-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Repository access, local environment, existing documentation. |
| Outputs | Orientation note, risk list, verified commands. |

### SK-02.9 Related skills

<a id="sk-02-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-01 | Skill | Requirements Discovery |
| SK-03 | Skill | Architecture Planning |
| SK-08 | Skill | Code Review |

### SK-02.10 Skill card

<a id="sk-02-10-skill-card"></a>

```yaml
name: Project Inspection
id: SK-02
domain: Engineering workflow
purpose: Understand an existing codebase, its conventions, and its risk areas before changing it.
activate_when: >
  Before any non-trivial change in a repository you did not build, and after a long absence from a project.
do_not_activate_when: >
  When the change is isolated to a file you already understand and the surrounding code is stable.
inputs: Repository access, local environment, existing documentation.
outputs: Orientation note, risk list, verified commands.
related: SK-01, SK-03, SK-08
review_cadence: quarterly
owner: agent skill system
```

### SK-02.11 Activation prompt

<a id="sk-02-11-activation-prompt"></a>

```text
Use the Project Inspection skill.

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

## SK-03 - Architecture Planning

<a id="sk-03"></a>

| Field | Value |
| --- | --- |
| ID | SK-03 |
| Domain | Engineering workflow |
| Purpose | Choose a structure that satisfies the requirements while keeping change affordable. |
| Order in library | 3 of 76 |

> **Purpose**
>
> Choose a structure that satisfies the requirements while keeping change affordable.

### SK-03.1 Activation rules

<a id="sk-03-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When a change crosses multiple modules, introduces a new service, or alters data flow. | When the change is local and the existing structure already fits. | Relevant project context and the stated inputs. |

### SK-03.2 Workflow

<a id="sk-03-2-workflow"></a>

1. Write the quality attributes the design must satisfy: performance, security, maintainability, cost.

2. Identify the boundaries and the data that crosses them.

3. Sketch at least two options with their trade-offs.

4. Choose the smallest structure that meets the attributes.

5. Define the interfaces and failure modes.

6. Record the decision, consequences, and review date.

### SK-03.3 Standards and best practices

<a id="sk-03-3-standards-and-best-practices"></a>

- Optimize for the change you expect, not every possible change.
- Make boundaries explicit and enforce them.
- Prefer boring technology where the risk is low.
- Design for failure, not only for the happy path.
- Record the decision and the alternatives.

### SK-03.4 Implementation guidance

<a id="sk-03-4-implementation-guidance"></a>

Architecture is the set of decisions that are expensive to reverse. The goal is not the most elegant design; it is the design that makes the next change cheap and the current failure modes visible. Start with quality attributes, because they are the criteria for choosing between options.

Document the decision as a record with context, options, decision, consequences, and review date. Keep the record short enough that a new team member can understand why the system is shaped this way.

### SK-03.5 Anti-patterns

<a id="sk-03-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Designing for every future | The system becomes complex before the need arrives. | Design for the next one or two changes and defer the rest. |
| Ignoring failure modes | The design works only when every dependency is healthy. | Enumerate failure modes and define degradation. |
| Premature microservices | Operational cost exceeds the benefit. | Start with a modular monolith unless scale demands otherwise. |
| No decision record | Future teams relitigate the choice. | Write a short ADR with alternatives and consequences. |

### SK-03.6 Quality checks

<a id="sk-03-6-quality-checks"></a>

- [ ] Quality attributes are explicit and prioritized.
- [ ] At least two options were considered.
- [ ] Boundaries and interfaces are defined.
- [ ] Failure modes and degradation are designed.
- [ ] The decision is recorded with a review date.
- [ ] The design fits the team's operational capability.

### SK-03.7 Tools and references

<a id="sk-03-7-tools-and-references"></a>

- Architecture decision records
- C4 or context diagrams
- Data flow diagrams
- Quality attribute scenarios

### SK-03.8 Inputs and outputs

<a id="sk-03-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Requirements, constraints, existing architecture, team capability. |
| Outputs | Architecture decision record, boundaries, interfaces, failure modes. |

### SK-03.9 Related skills

<a id="sk-03-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-02 | Skill | Project Inspection |
| SK-04 | Skill | Task Decomposition |
| SK-15 | Skill | Technical Decision Records |

### SK-03.10 Skill card

<a id="sk-03-10-skill-card"></a>

```yaml
name: Architecture Planning
id: SK-03
domain: Engineering workflow
purpose: Choose a structure that satisfies the requirements while keeping change affordable.
activate_when: >
  When a change crosses multiple modules, introduces a new service, or alters data flow.
do_not_activate_when: >
  When the change is local and the existing structure already fits.
inputs: Requirements, constraints, existing architecture, team capability.
outputs: Architecture decision record, boundaries, interfaces, failure modes.
related: SK-02, SK-04, SK-15
review_cadence: quarterly
owner: agent skill system
```

### SK-03.11 Activation prompt

<a id="sk-03-11-activation-prompt"></a>

```text
Use the Architecture Planning skill.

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

## SK-04 - Task Decomposition

<a id="sk-04"></a>

| Field | Value |
| --- | --- |
| ID | SK-04 |
| Domain | Engineering workflow |
| Purpose | Break work into small, independently verifiable slices that can be completed without heroics. |
| Order in library | 4 of 76 |

> **Purpose**
>
> Break work into small, independently verifiable slices that can be completed without heroics.

### SK-04.1 Activation rules

<a id="sk-04-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When a story is too large for one pull request or the team cannot estimate it. | When the task is already small and well understood. | Relevant project context and the stated inputs. |

### SK-04.2 Workflow

<a id="sk-04-2-workflow"></a>

1. State the outcome and the acceptance criteria.

2. Identify the vertical slice that delivers observable value.

3. List the steps that must happen in order.

4. Split each step until it can be completed in one to two days.

5. Define the test or verification for each slice.

6. Sequence by dependency and risk.

### SK-04.3 Standards and best practices

<a id="sk-04-3-standards-and-best-practices"></a>

- Slice vertically through the stack, not horizontally by layer.
- Every slice must be independently verifiable.
- Keep pull requests small enough to review in one sitting.
- Sequence risky or uncertain work early.
- Leave refactoring and cleanup as explicit tasks.

### SK-04.4 Implementation guidance

<a id="sk-04-4-implementation-guidance"></a>

Decomposition is a risk-management tool. Large tasks hide unknowns, delay feedback, and make review superficial. A vertical slice forces the team to confront integration early and produces something demonstrable at the end of each step.

The test is simple: can the slice be demonstrated to a stakeholder or verified by a test without the rest of the work? If not, it is still too large. Keep splitting until the answer is yes.

### SK-04.5 Anti-patterns

<a id="sk-04-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Horizontal slicing | The frontend, backend, and database are built separately and integrate late. | Slice by user-visible outcome. |
| Tasks without acceptance criteria | Done is ambiguous and review becomes negotiation. | Define the observable outcome before starting. |
| Ignoring dependencies | Work stalls waiting for another team. | Map dependencies and sequence around them. |
| No time for verification | The slice is 'done' but untested. | Include testing in the slice, not after it. |

### SK-04.6 Quality checks

<a id="sk-04-6-quality-checks"></a>

- [ ] Every slice has an observable outcome.
- [ ] Every slice fits in one to two days.
- [ ] Acceptance criteria are written.
- [ ] Dependencies are mapped.
- [ ] Testing is part of the slice.
- [ ] The sequence reflects risk.

### SK-04.7 Tools and references

<a id="sk-04-7-tools-and-references"></a>

- Issue tracker
- Story map
- Definition of done
- Pull request template

### SK-04.8 Inputs and outputs

<a id="sk-04-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Requirements, architecture, team capacity, dependencies. |
| Outputs | Ordered task list with acceptance criteria. |

### SK-04.9 Related skills

<a id="sk-04-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-01 | Skill | Requirements Discovery |
| SK-05 | Skill | Test-Driven Development |
| SK-16 | Skill | Estimation and Risk |

### SK-04.10 Skill card

<a id="sk-04-10-skill-card"></a>

```yaml
name: Task Decomposition
id: SK-04
domain: Engineering workflow
purpose: Break work into small, independently verifiable slices that can be completed without heroics.
activate_when: >
  When a story is too large for one pull request or the team cannot estimate it.
do_not_activate_when: >
  When the task is already small and well understood.
inputs: Requirements, architecture, team capacity, dependencies.
outputs: Ordered task list with acceptance criteria.
related: SK-01, SK-05, SK-16
review_cadence: quarterly
owner: agent skill system
```

### SK-04.11 Activation prompt

<a id="sk-04-11-activation-prompt"></a>

```text
Use the Task Decomposition skill.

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

## SK-15 - Technical Decision Records

<a id="sk-15"></a>

| Field | Value |
| --- | --- |
| ID | SK-15 |
| Domain | Engineering workflow |
| Purpose | Capture why a technical decision was made so future teams do not relitigate it. |
| Order in library | 15 of 76 |

> **Purpose**
>
> Capture why a technical decision was made so future teams do not relitigate it.

### SK-15.1 Activation rules

<a id="sk-15-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When a decision is significant, expensive to reverse, or crosses team boundaries. | When the decision is trivial and easily changed. | Relevant project context and the stated inputs. |

### SK-15.2 Workflow

<a id="sk-15-2-workflow"></a>

1. State the context and the forces at play.

2. List the options considered.

3. Record the decision and the rationale.

4. Describe the consequences and trade-offs.

5. Set a review date and owner.

6. Link the record to the relevant code and design.

### SK-15.3 Standards and best practices

<a id="sk-15-3-standards-and-best-practices"></a>

- Record the decision, not the meeting.
- Include the alternatives.
- State the consequences.
- Keep it short.
- Review it when the context changes.

### SK-15.4 Implementation guidance

<a id="sk-15-4-implementation-guidance"></a>

A decision record is a memory aid for the organization. It captures the context that the code cannot express: why this database, why this boundary, why not the obvious alternative. Without it, teams repeat the same debate or reverse a decision without understanding why it was made.

Keep the record to one page. Include the decision, the alternatives, the consequences, and the review date. Link it from the code or the architecture document so it is discoverable.

### SK-15.5 Anti-patterns

<a id="sk-15-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| No record | The decision is relitigated or reversed blindly. | Write a short ADR. |
| Recording only the decision | The rationale is lost. | Include alternatives and consequences. |
| Vague context | Future readers cannot apply the decision. | State the forces and constraints. |
| Never reviewing | Outdated decisions persist. | Set a review date. |

### SK-15.6 Quality checks

<a id="sk-15-6-quality-checks"></a>

- [ ] Context and forces are stated.
- [ ] Alternatives are listed.
- [ ] The decision and rationale are clear.
- [ ] Consequences are described.
- [ ] A review date and owner exist.
- [ ] The record is linked and discoverable.

### SK-15.7 Tools and references

<a id="sk-15-7-tools-and-references"></a>

- ADR template
- Architecture documentation
- Decision log

### SK-15.8 Inputs and outputs

<a id="sk-15-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Decision context, options, constraints, consequences. |
| Outputs | Decision record with review date. |

### SK-15.9 Related skills

<a id="sk-15-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-03 | Skill | Architecture Planning |
| SK-07 | Skill | Root-Cause Analysis |
| SK-75 | Skill | Documentation and ADRs |

### SK-15.10 Skill card

<a id="sk-15-10-skill-card"></a>

```yaml
name: Technical Decision Records
id: SK-15
domain: Engineering workflow
purpose: Capture why a technical decision was made so future teams do not relitigate it.
activate_when: >
  When a decision is significant, expensive to reverse, or crosses team boundaries.
do_not_activate_when: >
  When the decision is trivial and easily changed.
inputs: Decision context, options, constraints, consequences.
outputs: Decision record with review date.
related: SK-03, SK-07, SK-75
review_cadence: quarterly
owner: agent skill system
```

### SK-15.11 Activation prompt

<a id="sk-15-11-activation-prompt"></a>

```text
Use the Technical Decision Records skill.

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

## SK-16 - Estimation and Risk

<a id="sk-16"></a>

| Field | Value |
| --- | --- |
| ID | SK-16 |
| Domain | Engineering workflow |
| Purpose | Produce estimates that support decisions rather than create false certainty. |
| Order in library | 16 of 76 |

> **Purpose**
>
> Produce estimates that support decisions rather than create false certainty.

### SK-16.1 Activation rules

<a id="sk-16-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When planning work that is not yet fully understood or that carries integration risk. | When the work is a repeat of a well-measured task. | Relevant project context and the stated inputs. |

### SK-16.2 Workflow

<a id="sk-16-2-workflow"></a>

1. Decompose the work into small units.

2. Use historical velocity for similar work.

3. Identify the unknowns and the dependencies.

4. Give a range with a confidence level.

5. Buffer for integration and review.

6. Re-estimate at milestones and record actuals.

### SK-16.3 Standards and best practices

<a id="sk-16-3-standards-and-best-practices"></a>

- Estimate ranges, not single points.
- Use historical data.
- Separate effort from elapsed time.
- Make unknowns explicit.
- Record actuals for calibration.

### SK-16.4 Implementation guidance

<a id="sk-16-4-implementation-guidance"></a>

Estimation is a forecast, not a commitment. Single-point estimates create false certainty and encourage sandbagging. A range with a confidence level communicates what the team knows and does not know, which is more useful for planning.

Use historical data where available, and decompose until the unit is small enough to understand. Include integration, review, and testing in the estimate, because they are often the largest hidden costs. Re-estimate at milestones and compare actuals to improve future forecasts.

### SK-16.5 Anti-patterns

<a id="sk-16-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Single-point estimates | False certainty and missed deadlines. | Give a range with confidence. |
| Ignoring integration and review | Estimates are systematically low. | Include them explicitly. |
| Padding every task | The critical path is hidden. | Buffer at the project level. |
| No calibration | Estimates never improve. | Record actuals and compare. |

### SK-16.6 Quality checks

<a id="sk-16-6-quality-checks"></a>

- [ ] Work is decomposed.
- [ ] Historical data was used.
- [ ] Unknowns and dependencies are explicit.
- [ ] A range and confidence were given.
- [ ] Buffer is explicit.
- [ ] Actuals are recorded.

### SK-16.7 Tools and references

<a id="sk-16-7-tools-and-references"></a>

- Issue tracker
- Velocity history
- Risk register
- Estimation worksheet

### SK-16.8 Inputs and outputs

<a id="sk-16-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Scope, team capacity, dependencies, historical data. |
| Outputs | Range estimate, risk list, calibration data. |

### SK-16.9 Related skills

<a id="sk-16-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-04 | Skill | Task Decomposition |
| SK-13 | Skill | Release Readiness |
| SK-03 | Skill | Architecture Planning |

### SK-16.10 Skill card

<a id="sk-16-10-skill-card"></a>

```yaml
name: Estimation and Risk
id: SK-16
domain: Engineering workflow
purpose: Produce estimates that support decisions rather than create false certainty.
activate_when: >
  When planning work that is not yet fully understood or that carries integration risk.
do_not_activate_when: >
  When the work is a repeat of a well-measured task.
inputs: Scope, team capacity, dependencies, historical data.
outputs: Range estimate, risk list, calibration data.
related: SK-04, SK-13, SK-03
review_cadence: quarterly
owner: agent skill system
```

### SK-16.11 Activation prompt

<a id="sk-16-11-activation-prompt"></a>

```text
Use the Estimation and Risk skill.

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

## SK-75 - Documentation and ADRs

<a id="sk-75"></a>

| Field | Value |
| --- | --- |
| ID | SK-75 |
| Domain | Documentation |
| Purpose | Write documentation that helps the next reader act without asking. |
| Order in library | 13 of 76 |

> **Purpose**
>
> Write documentation that helps the next reader act without asking.

### SK-75.1 Activation rules

<a id="sk-75-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When onboarding, designing, changing architecture, or preparing a runbook. | When the change is a one-line typo in an isolated file. | Relevant project context and the stated inputs. |

### SK-75.2 Workflow

<a id="sk-75-2-workflow"></a>

1. Identify the reader and the task.

2. Write task-oriented content with prerequisites.

3. Include examples and verification steps.

4. Link to decisions and further reading.

5. Test with a new reader.

6. Review and update on a cadence.

### SK-75.3 Standards and best practices

<a id="sk-75-3-standards-and-best-practices"></a>

- Task-oriented.
- Prerequisites explicit.
- Examples included.
- Tested with a reader.
- Kept current.

### SK-75.4 Implementation guidance

<a id="sk-75-4-implementation-guidance"></a>

Documentation is a product with users. Write for the reader's task, not for the author's knowledge. Start with prerequisites and a quick start, then provide task-oriented guides and reference material. Include examples that can be copied and verified.

Test documentation with a new reader, because the author's blind spots are invisible. Keep it close to the code or workflow and review it on a cadence. Outdated documentation is worse than none because it misleads.

### SK-75.5 Anti-patterns

<a id="sk-75-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Documentation-driven development | Docs without behavior. | Document what exists. |
| Untested instructions | Readers get stuck. | Test with a new reader. |
| Outdated docs | Misleading and dangerous. | Review regularly. |
| No decision records | The why is lost. | Write ADRs. |

### SK-75.6 Quality checks

<a id="sk-75-6-quality-checks"></a>

- [ ] The reader and task are clear.
- [ ] Prerequisites are stated.
- [ ] Examples are included.
- [ ] Instructions were tested.
- [ ] Decisions are linked.
- [ ] A review cadence exists.

### SK-75.7 Tools and references

<a id="sk-75-7-tools-and-references"></a>

- Markdown
- MkDocs
- Sphinx
- ADR template
- README

### SK-75.8 Inputs and outputs

<a id="sk-75-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | System, audience, tasks, decisions. |
| Outputs | Documentation set with quick start, guides, and reference. |

### SK-75.9 Related skills

<a id="sk-75-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-15 | Skill | Technical Decision Records |
| SK-70 | Skill | Logging and Observability |
| SK-76 | Skill | Incident Response |

### SK-75.10 Skill card

<a id="sk-75-10-skill-card"></a>

```yaml
name: Documentation and ADRs
id: SK-75
domain: Documentation
purpose: Write documentation that helps the next reader act without asking.
activate_when: >
  When onboarding, designing, changing architecture, or preparing a runbook.
do_not_activate_when: >
  When the change is a one-line typo in an isolated file.
inputs: System, audience, tasks, decisions.
outputs: Documentation set with quick start, guides, and reference.
related: SK-15, SK-70, SK-76
review_cadence: quarterly
owner: agent skill system
```

### SK-75.11 Activation prompt

<a id="sk-75-11-activation-prompt"></a>

```text
Use the Documentation and ADRs skill.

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
