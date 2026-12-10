# Systematic Debugging & Root-Cause Analysis Skills

## SK-06 - Systematic Debugging

<a id="sk-06"></a>

| Field | Value |
| --- | --- |
| ID | SK-06 |
| Domain | Engineering workflow |
| Purpose | Replace guessing with a repeatable process for finding the cause of a failure. |
| Order in library | 6 of 76 |

> **Purpose**
>
> Replace guessing with a repeatable process for finding the cause of a failure.

### SK-06.1 Activation rules

<a id="sk-06-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When a bug is not explained by the first hypothesis or when the failure is intermittent. | When the cause is obvious from a stack trace and the fix is local. | Relevant project context and the stated inputs. |

### SK-06.2 Workflow

<a id="sk-06-2-workflow"></a>

1. Reproduce the failure reliably and record the exact steps.

2. Gather evidence: logs, traces, metrics, state, and recent changes.

3. Form multiple hypotheses ranked by likelihood.

4. Design the cheapest experiment that distinguishes the hypotheses.

5. Run one experiment at a time and record the result.

6. Fix the cause, add a regression test, and document the finding.

### SK-06.3 Standards and best practices

<a id="sk-06-3-standards-and-best-practices"></a>

- Reproduce before fixing.
- Change one variable at a time.
- Prefer evidence over intuition.
- Keep a debugging log of hypotheses and results.
- Fix the cause, not the symptom.

### SK-06.4 Implementation guidance

<a id="sk-06-4-implementation-guidance"></a>

Debugging is an investigation, not a series of random edits. The first step is always reproduction, because an unreproducible bug cannot be verified as fixed. The second is evidence collection: logs, traces, metrics, database state, and the diff of recent changes.

Form hypotheses and design experiments that discriminate between them. Change one variable at a time, and record what you did and what happened. When you find the cause, add a regression test and document the failure mode so the next engineer does not repeat the investigation.

### SK-06.5 Anti-patterns

<a id="sk-06-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Editing without reproducing | The fix cannot be verified. | Reproduce first. |
| Changing many things at once | The actual cause remains unknown. | Change one variable at a time. |
| Fixing the symptom | The bug returns in another form. | Trace to the root cause. |
| No regression test | The same bug reintroduces silently. | Add a failing test before the fix. |

### SK-06.6 Quality checks

<a id="sk-06-6-quality-checks"></a>

- [ ] The failure is reproducible.
- [ ] Evidence is collected before changes.
- [ ] Multiple hypotheses were considered.
- [ ] One variable was changed at a time.
- [ ] The root cause is identified.
- [ ] A regression test exists.

### SK-06.7 Tools and references

<a id="sk-06-7-tools-and-references"></a>

- Debugger
- Logs and traces
- Metrics and dashboards
- Git bisect

### SK-06.8 Inputs and outputs

<a id="sk-06-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Bug report, environment, logs, recent changes. |
| Outputs | Root cause, fix, regression test, debugging note. |

### SK-06.9 Related skills

<a id="sk-06-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-07 | Skill | Root-Cause Analysis |
| SK-09 | Skill | Regression Detection |
| SK-70 | Skill | Logging and Observability |

### SK-06.10 Skill card

<a id="sk-06-10-skill-card"></a>

```yaml
name: Systematic Debugging
id: SK-06
domain: Engineering workflow
purpose: Replace guessing with a repeatable process for finding the cause of a failure.
activate_when: >
  When a bug is not explained by the first hypothesis or when the failure is intermittent.
do_not_activate_when: >
  When the cause is obvious from a stack trace and the fix is local.
inputs: Bug report, environment, logs, recent changes.
outputs: Root cause, fix, regression test, debugging note.
related: SK-07, SK-09, SK-70
review_cadence: quarterly
owner: agent skill system
```

### SK-06.11 Activation prompt

<a id="sk-06-11-activation-prompt"></a>

```text
Use the Systematic Debugging skill.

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

## SK-07 - Root-Cause Analysis

<a id="sk-07"></a>

| Field | Value |
| --- | --- |
| ID | SK-07 |
| Domain | Engineering workflow |
| Purpose | Find the systemic cause of a failure rather than the immediate trigger. |
| Order in library | 7 of 76 |

> **Purpose**
>
> Find the systemic cause of a failure rather than the immediate trigger.

### SK-07.1 Activation rules

<a id="sk-07-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| After an incident, a repeated bug, or a failure that crosses team boundaries. | When the failure is a simple typo with no systemic pattern. | Relevant project context and the stated inputs. |

### SK-07.2 Workflow

<a id="sk-07-2-workflow"></a>

1. Define the problem in terms of impact, not blame.

2. Build a timeline from evidence.

3. Ask why repeatedly until a systemic cause appears.

4. Identify the contributing factors and the controls that failed.

5. Choose corrective actions that address the system.

6. Assign owners, dates, and a verification method.

### SK-07.3 Standards and best practices

<a id="sk-07-3-standards-and-best-practices"></a>

- Focus on systems, not individuals.
- Use evidence, not memory.
- Ask why until the answer is actionable.
- Distinguish root cause from trigger.
- Track actions to completion.

### SK-07.4 Implementation guidance

<a id="sk-07-4-implementation-guidance"></a>

Root-cause analysis is often performed as a ritual after an incident. Done well, it changes the system so the failure cannot recur in the same way. The key is to distinguish the trigger, the contributing conditions, and the systemic cause. A deploy may trigger an outage, but the root cause may be a missing canary or an untested migration path.

Use a timeline and a why-chain, but stop when the answer becomes actionable. A cause that cannot be addressed is not a cause; it is a description. Every action needs an owner, a date, and a verification method.

### SK-07.5 Anti-patterns

<a id="sk-07-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Blaming a person | The system remains unchanged. | Ask what allowed the error and why it was not caught. |
| Stopping at the trigger | The same incident recurs. | Continue to the contributing conditions. |
| Vague actions | Nothing changes. | Make each action specific, owned, and verifiable. |
| No follow-up | Actions are forgotten. | Review actions until completion. |

### SK-07.6 Quality checks

<a id="sk-07-6-quality-checks"></a>

- [ ] The timeline is evidence-based.
- [ ] The trigger, contributing factors, and root cause are distinguished.
- [ ] The cause is actionable.
- [ ] Actions have owners and dates.
- [ ] A verification method is defined.
- [ ] Actions are tracked to completion.

### SK-07.7 Tools and references

<a id="sk-07-7-tools-and-references"></a>

- Incident timeline
- Five whys
- Fishbone diagram
- Postmortem template

### SK-07.8 Inputs and outputs

<a id="sk-07-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Incident evidence, logs, timeline, interviews. |
| Outputs | Root cause, contributing factors, corrective actions. |

### SK-07.9 Related skills

<a id="sk-07-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-06 | Skill | Systematic Debugging |
| SK-76 | Skill | Incident Response |
| SK-15 | Skill | Technical Decision Records |

### SK-07.10 Skill card

<a id="sk-07-10-skill-card"></a>

```yaml
name: Root-Cause Analysis
id: SK-07
domain: Engineering workflow
purpose: Find the systemic cause of a failure rather than the immediate trigger.
activate_when: >
  After an incident, a repeated bug, or a failure that crosses team boundaries.
do_not_activate_when: >
  When the failure is a simple typo with no systemic pattern.
inputs: Incident evidence, logs, timeline, interviews.
outputs: Root cause, contributing factors, corrective actions.
related: SK-06, SK-76, SK-15
review_cadence: quarterly
owner: agent skill system
```

### SK-07.11 Activation prompt

<a id="sk-07-11-activation-prompt"></a>

```text
Use the Root-Cause Analysis skill.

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
