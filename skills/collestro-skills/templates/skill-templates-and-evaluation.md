# Volume 24 - Skill templates and evaluation

<a id="volume-24-skill-templates-and-evaluation"></a>

This volume provides the templates needed to create, evaluate, and maintain skills. Use them to extend the library without breaking its conventions.

## Chapter 1: Skill card template

<a id="chapter-1-skill-card-template"></a>

```yaml
name: [Skill name]
id: [SK-XX]
domain: [Engineering workflow | Design intelligence | Frontend | Mobile | Backend and APIs | Data | AI and LLM | Security and operations | Documentation]
purpose: [One sentence describing the value]
activate_when: >
  [Specific conditions]
do_not_activate_when: >
  [Specific exclusions]
workflow:
  - [Step 1]
  - [Step 2]
standards:
  - [Non-negotiable practice]
implementation: |
  [How to apply the skill]
anti_patterns:
  - pattern: [Anti-pattern]
    why: [Why it fails]
    fix: [Corrective action]
checks:
  - [Quality check]
tools:
  - [Tool or reference]
inputs: [What the skill needs]
outputs: [What the skill produces]
related: [SK-XX, SK-XX]
review_cadence: quarterly
owner: [Role]
license_note: [Attribution and license obligations]
```

## Chapter 2: SKILL.md template

<a id="chapter-2-skill-md-template"></a>

```markdown
---
name: [skill-name]
description: [When to use this skill and what it does. Be specific about triggers.]
---

# [Skill name]

## Purpose
[One paragraph.]

## When to activate
- [Condition]
- [Condition]

## When not to activate
- [Condition]

## Workflow
1. [Step]
2. [Step]

## Standards
- [Standard]

## Quality checks
- [ ] [Check]
```

## Chapter 3: Evaluation harness

<a id="chapter-3-evaluation-harness"></a>

A skill evaluation is a small, repeatable test of whether the skill produces the intended output. It does not need to be elaborate; it needs to be honest.

| Step | Action | Evidence |
| --- | --- | --- |
| 1 | Write a realistic task that should activate the skill. | Task prompt and context |
| 2 | Run the skill without extra coaching. | Transcript and artifacts |
| 3 | Score the output against the quality checks. | Pass/fail per check |
| 4 | Compare against the previous version or a baseline. | Delta and regression |
| 5 | Record one improvement. | Change and retest |

## Chapter 4: Activation prompt template

<a id="chapter-4-activation-prompt-template"></a>

```text
Use the [skill name] skill.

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

## Chapter 5: Skill writing checklist

<a id="chapter-5-skill-writing-checklist"></a>

- [ ] The purpose is one sentence and specific.
- [ ] Activation rules include both when to activate and when not to.
- [ ] The workflow is ordered and complete.
- [ ] Standards are non-negotiable, not aspirational.
- [ ] Anti-patterns include why they fail and how to fix them.
- [ ] Quality checks are testable.
- [ ] Tools and references are current and reputable.
- [ ] Inputs and outputs are explicit.
- [ ] Related skills are accurate.
- [ ] The skill card is valid YAML.
- [ ] The activation prompt is ready to use.
- [ ] License and attribution are documented where applicable.

## Chapter 6: Maintenance and versioning

<a id="chapter-6-maintenance-and-versioning"></a>

Version skills the way you version APIs: deliberately, with a changelog, and with a clear migration path. A skill change can alter agent behavior as much as a code change.

- Use semantic versioning for skill behavior: major for activation changes, minor for new guidance, patch for corrections.
- Record every change in a changelog with the reason and the affected tasks.
- Deprecate skills with a notice and a replacement.
- Review skills after major framework or tool releases.
- Remove skills that no longer earn their context cost.



# Volume 25 - Quick reference and maintenance

<a id="volume-25-quick-reference-and-maintenance"></a>

This volume is the one-page operational summary of the skill system. It lists the core skills, the task-to-skill map, and the maintenance cadence. Use it when you need a fast answer and then read the full entry for detail.

## Chapter 1: The ten core skills

<a id="chapter-1-the-ten-core-skills"></a>

If you use only ten skills, use these. They cover the highest-leverage parts of the workflow and compose well with the rest of the library.

| Skill | Why it is core |
| --- | --- |
| SK-01 Requirements Discovery | Prevents building the wrong thing. |
| SK-02 Project Inspection | Prevents breaking implicit contracts. |
| SK-03 Architecture Planning | Keeps change affordable. |
| SK-04 Task Decomposition | Makes work reviewable and predictable. |
| SK-05 Test-Driven Development | Defines behavior and protects regressions. |
| SK-06 Systematic Debugging | Replaces guessing with evidence. |
| SK-08 Code Review | Improves code health before merge. |
| SK-12 Implementation Verification | Proves the feature works. |
| SK-13 Release Readiness | Makes shipping a decision, not a hope. |
| SK-76 Incident Response | Restores service and learns from failure. |

## Chapter 2: Task-to-skill quick map

<a id="chapter-2-task-to-skill-quick-map"></a>

| If the task is... | Start with... |
| --- | --- |
| A vague new idea | SK-01 |
| An unfamiliar codebase | SK-02 |
| A cross-cutting change | SK-03 |
| A large story | SK-04 |
| A bug | SK-06 |
| A repeated incident | SK-07 |
| A pull request | SK-08 |
| A security-sensitive change | SK-10 or SK-63 |
| A performance problem | SK-11 |
| A release | SK-13 |
| A new screen | SK-17 and SK-23 |
| A design that looks generic | SK-27 |
| An Android feature | SK-39 and SK-40 |
| An API | SK-47 |
| A slow query | SK-54 |
| An AI feature | SK-57 and SK-59 |
| A security review | SK-63 |
| An outage | SK-76 |
| Documentation | SK-75 |

## Chapter 3: Maintenance cadence

<a id="chapter-3-maintenance-cadence"></a>

| Cadence | Activity | Owner |
| --- | --- | --- |
| Weekly | Review new skills, broken references, and task fit. | Skill system owner |
| Monthly | Run a lightweight eval on the most-used skills. | Skill authors |
| Quarterly | Review the whole library against project changes and licenses. | Skill system owner |
| After major framework release | Update affected skills and references. | Domain owner |
| After incident | Add or revise the skill that would have prevented it. | Incident commander |

## Chapter 4: What not to do

<a id="chapter-4-what-not-to-do"></a>

- Do not load the entire library for every task; select three to seven skills.
- Do not copy a repository's README or code without attribution.
- Do not install an untrusted skill or run its scripts without inspection.
- Do not treat a skill as a substitute for testing, review, or judgment.
- Do not activate a skill whose assumptions do not match the project.
- Do not let the library grow faster than the maintenance cadence.
