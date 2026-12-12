<!-- collestro:begin v2.2.0 (generated block owned by the Collestro installer — safe to move, do not edit; regenerate with `node scripts/build-adapters.mjs`) -->

## Collestro skills

Evidence-driven skill pack (define before building, verify before claiming, gate before shipping). Canonical tree installed at `[[SKILLS_ROOT]]/`.

## Skill index

| Skill | Load when | Entry point |
|---|---|---|
| `collestro-skills` | Use when planning, building, reviewing, debugging, designing, securing, or shipping software or interfaces. Routes the task to the right Collestro skill, enforces quality gates, and prevents generic, unverified, or over-engineered output. | `[[SKILLS_ROOT]]/collestro-skills/SKILL.md` |
| `collestro-plan` | Use before building or refactoring anything non-trivial. Turns a vague request into a defined problem, inspects the existing project, chooses an architecture, decomposes the work, and records the decision. | `[[SKILLS_ROOT]]/collestro-plan/SKILL.md` |
| `collestro-build` | Use when implementing a feature, fixing a bug, or refactoring. Enforces small slices, test-driven behavior, real-environment verification, and honest reporting of what was and was not verified. | `[[SKILLS_ROOT]]/collestro-build/SKILL.md` |
| `collestro-debug` | Use when a bug is not explained by the first hypothesis, a failure is intermittent, or an incident needs root-cause analysis. Replaces guessing with reproduction, evidence, hypotheses, and regression testing. | `[[SKILLS_ROOT]]/collestro-debug/SKILL.md` |
| `collestro-review` | Use when reviewing a pull request, auditing code, or checking a change for security, performance, and regressions. Reviews the design before the syntax and separates blocking issues from suggestions. | `[[SKILLS_ROOT]]/collestro-review/SKILL.md` |
| `collestro-design` | Senior-level UI/UX design and front-end craft. Use when designing, building, redesigning, critiquing, or polishing any interface - websites, landing pages, dashboards, mobile screens, design systems, components, forms, onboarding, checkout, emails, or when the user says "make it beautiful / professional / premium / better / not AI-looking". Enforces subject-specific visual direction, tokens, accessibility, meaningful motion, and a craft layer, then hands off to the collestro-secure gate before delivery. | `[[SKILLS_ROOT]]/collestro-design/SKILL.md` |
| `collestro-secure` | Use before handing over any code, interface, or release, and whenever the task involves a security review, threat model, hardening, authentication, forms, user input, third-party scripts, secrets, or privacy. Runs a severity-ranked Security Gate (BLOCK, WARN, NOTE) and appends a short security report to the delivery. | `[[SKILLS_ROOT]]/collestro-secure/SKILL.md` |
| `collestro-ship` | Use when preparing a release, configuring CI/CD, testing rollback, or responding to an incident. Makes shipping a decision with monitoring, recovery, communication, and a blameless postmortem. | `[[SKILLS_ROOT]]/collestro-ship/SKILL.md` |
| `collestro-web` | Use when building a React, Next.js, TypeScript, or Tailwind frontend. Covers component architecture, state, data fetching, forms, performance, testing, and accessibility. | `[[SKILLS_ROOT]]/collestro-web/SKILL.md` |
| `collestro-ai` | Use when adding an AI feature, RAG pipeline, agent, prompt, or evaluation. Enforces bounded tasks, grounded answers, human oversight, measurable quality, and cost safety. | `[[SKILLS_ROOT]]/collestro-ai/SKILL.md` |
| `collestro-android` | Use when building or refactoring an Android app with Kotlin and Jetpack Compose. Covers architecture, Compose state, coroutines, networking, dependency injection, testing, performance, and security. | `[[SKILLS_ROOT]]/collestro-android/SKILL.md` |

## How to use these skills

- This block was appended by the Collestro installer; everything outside it is yours.

### Loading rules

1. Match the task against the "Load when" column. Reading the matched `SKILL.md` **in full is mandatory** before starting the work — do not improvise from the description alone.
2. If the task is vague or spans several areas, start with `[[SKILLS_ROOT]]/collestro-skills/SKILL.md` (the router) and let it pick 3–5 specialists. Never load every skill at once.
3. Skills may point at depth files (laws/, rules/, workflows/, references/, checklists/, templates/, examples/, faq/) beside them — open those only when the skill says to.
4. Finish with the evidence contract: state what was verified (with the command or file), what was not, and run the Security Gate (`S1–S7` + a `SECURITY:` report line) for any UI/API delivery.

<!-- collestro:end -->
