# Volume 17 - Skill system architecture and activation

<a id="volume-17-skill-system-architecture-and-activation"></a>

This volume explains the architecture of the skill system: the anatomy of a skill, activation rules, routing, context budgets, composition, evaluation, security, and licensing. It also contains the master index, the activation matrix, and the composition patterns that connect skills into workflows.

## Chapter 1: Why a skill system

<a id="chapter-1-why-a-skill-system"></a>

A coding agent without a skill system relies on a long prompt or the model's general knowledge. That works for simple tasks and fails for complex ones: the agent forgets steps, skips verification, applies a generic pattern to a specific context, or loads irrelevant material until the context window is exhausted. A skill system replaces that with a modular, searchable, activatable library.

The value is not the number of skills. It is the selection. A good system activates three to seven skills for a task, each with a clear purpose, a workflow, and quality checks. The rest remain dormant until a later task needs them. This keeps context small and decisions explicit.

## Chapter 2: Anatomy of a skill

<a id="chapter-2-anatomy-of-a-skill"></a>

Every skill in this library has the same structure. The structure is the contract between the skill author and the coding agent.

| Element | Purpose | Example |
| --- | --- | --- |
| ID | Stable identifier for routing and citation | SK-06 |
| Name | Human-readable name | Systematic Debugging |
| Domain | Category for filtering and search | Engineering workflow |
| Purpose | One-sentence statement of value | Replace guessing with a repeatable debugging process |
| Activation rules | When to activate and when not to | Intermittent failure; not obvious stack trace |
| Workflow | Ordered steps | Reproduce, gather evidence, hypothesize, experiment, fix |
| Standards | Non-negotiable practices | Reproduce before fixing |
| Implementation guidance | How to apply the skill in practice | Evidence collection and hypothesis design |
| Anti-patterns | Common failure modes and fixes | Editing without reproducing |
| Quality checks | Verification checklist | The failure is reproducible |
| Tools and references | Relevant tools and links | Debugger, logs, traces, git bisect |
| Inputs and outputs | What the skill needs and produces | Bug report; root cause and regression test |
| Related skills | Composition links | SK-07, SK-09 |
| Skill card | Machine-readable metadata | YAML block |
| Activation prompt | Ready-to-use prompt | Text block |

## Chapter 3: Activation rules

<a id="chapter-3-activation-rules"></a>

Activation is the most important design decision in the system. A skill that activates too often becomes noise; a skill that activates too rarely is never used. The rules are intentionally conservative: activate when the task matches the stated conditions, the project context provides the inputs, and the risk justifies the overhead.

| Rule | Meaning | Example |
| --- | --- | --- |
| Task match | The task is within the skill's stated scope. | Use SK-06 when debugging a non-obvious failure. |
| Input availability | The skill's inputs are available or can be obtained. | SK-53 needs the domain model and query patterns. |
| Risk justification | The cost of the skill is justified by the risk. | A one-line fix does not need SK-03. |
| Context budget | The skill fits within the available context. | Do not load ten skills for a small change. |
| Non-duplication | No other active skill covers the same ground. | Do not run SK-10 and SK-63 simultaneously without dividing scope. |
| Explicit deactivation | The skill ends when its outputs are produced. | Stop SK-06 after the regression test is added. |

**Never activate a skill when its assumptions are violated.** If the project context does not match, the skill will produce plausible but wrong guidance. State the mismatch and choose a different skill or ask for clarification.

## Chapter 4: Routing algorithm

<a id="chapter-4-routing-algorithm"></a>

The routing algorithm selects skills in a deterministic order so that the same task produces the same selection. It is deliberately simple enough to audit and adjust.

1. **Classify the task**
   Bug, feature, design, API, data, security, performance, release, incident, documentation, or exploration.

2. **Determine the project context**
   Language, framework, platform, architecture, test setup, deployment, and risk profile.

3. **Select the primary skill**
   The skill whose purpose most directly matches the task.

4. **Select supporting skills**
   One to four skills that cover verification, quality, or a cross-cutting concern.

5. **Check for conflicts**
   If two skills overlap, choose the more specific one and state why.

6. **Check the context budget**
   If the selection is too large, defer optional skills until the primary output exists.

7. **Record the selection**
   State which skills are active and why, so the choice is auditable.

8. **Deactivate when done**
   Stop skills whose outputs have been produced and verified.

## Chapter 5: Context budgets

<a id="chapter-5-context-budgets"></a>

A coding agent has a finite context window. Every skill instruction, code file, and conversation turn consumes it. A skill system that ignores context budgets will degrade into summarization and lost detail. The budget is a design constraint, not an afterthought.

| Budget | Allocation | Guidance |
| --- | --- | --- |
| Task and constraints | 10-15% | State the task, scope, and constraints explicitly. |
| Project context | 20-30% | Read only the files and data needed for the task. |
| Skill instructions | 15-20% | Load three to seven skills; avoid loading the whole library. |
| Working memory | 20-30% | Leave room for code, evidence, and intermediate results. |
| Verification and output | 10-15% | Reserve space for tests, review, and the final answer. |

**Rule of thumb.** If the combined skill instructions exceed a quarter of the context, the selection is too broad. Defer optional skills, summarize the project context, or split the task into smaller pieces.

## Chapter 6: Skill composition

<a id="chapter-6-skill-composition"></a>

Skills compose in sequences, not in piles. A workflow is a directed sequence of skills with explicit inputs and outputs. The output of one skill becomes the input of the next, and the final skill verifies the whole chain.

| Pattern | Sequence | Use when |
| --- | --- | --- |
| New feature | SK-01 > SK-02 > SK-03 > SK-04 > SK-05 > SK-12 > SK-08 > SK-13 | Building something new in an existing product |
| Bug fix | SK-06 > SK-07 > SK-05 > SK-09 | A defect that is not explained by the first hypothesis |
| Screen design | SK-17 > SK-20 > SK-23 > SK-26 > SK-27 | Designing or redesigning a user-facing screen |
| Release | SK-12 > SK-10 > SK-11 > SK-13 > SK-72 | Shipping a change to production |
| AI feature | SK-57 > SK-58 > SK-59 > SK-62 | Adding a model-powered feature |
| Security hardening | SK-63 > SK-64 > SK-65 > SK-66 > SK-67 | Protecting a service and its data |
| Performance | SK-11 > SK-54 > SK-56 | A slow path or a database under pressure |
| Incident | SK-76 > SK-07 > SK-70 | An outage or a serious degradation |
| Codebase onboarding | SK-02 > SK-15 > SK-75 | Joining or handing over a project |
| Design system | SK-25 > SK-18 > SK-19 > SK-23 | Building or consolidating a system |

## Chapter 7: Evaluation and maintenance

<a id="chapter-7-evaluation-and-maintenance"></a>

A skill library decays without evaluation. Skills drift from the project, repositories change, and new tools appear. The maintenance system is deliberately lightweight: a quarterly review, a lightweight eval per skill, and a changelog.

- Review each skill quarterly against real tasks and project changes.
- Run a lightweight eval: give the skill a task and score the output against the quality checks.
- Remove or merge skills that no longer earn their context cost.
- Update references when a linked repository changes its license, API, or scope.
- Record changes in the skill changelog.
- Prefer fewer, better skills over a large, stale library.

## Chapter 8: Security, licensing, and trust

<a id="chapter-8-security-licensing-and-trust"></a>

Skills are instructions, not trusted code. A skill can still cause harm if it tells an agent to run an unsafe command, install an untrusted package, or ignore a security control. Treat skill installation like dependency installation: inspect the source, check the license, and prefer maintained, reputable sources.

| Risk | Control | Verification |
| --- | --- | --- |
| Untrusted instructions | Read the skill before installing; prefer reviewed sources. | Skill review checklist |
| Untrusted scripts | Do not execute scripts from a skill without inspection and sandboxing. | Read the script and run in isolation |
| License conflict | Check the license before copying or redistributing. | License review |
| Supply-chain compromise | Pin versions and verify checksums where available. | Lockfile and checksum |
| Data leakage | Do not paste secrets or personal data into a skill prompt. | Prompt hygiene |
| Overbroad permissions | Run agents with least privilege and isolated environments. | Sandbox and permissions review |

**Attribution.** When a skill is derived from a repository, name the repository and its license. Do not copy README content or code without attribution. Distinguish installable skills, libraries, and educational references; they have different obligations.

## Chapter 9: Master skill index

<a id="chapter-9-master-skill-index"></a>

The index lists all 76 skills. Use it to select skills by domain or to find a skill by name. The full entry for each skill appears in Volumes 18 to 22.

| ID | Skill | Domain | Purpose |
| --- | --- | --- | --- |
| SK-01 | Requirements Discovery | Engineering workflow | Turn a vague request into a testable problem statement before writing code. |
| SK-02 | Project Inspection | Engineering workflow | Understand an existing codebase, its conventions, and its risk areas before changing it. |
| SK-03 | Architecture Planning | Engineering workflow | Choose a structure that satisfies the requirements while keeping change affordable. |
| SK-04 | Task Decomposition | Engineering workflow | Break work into small, independently verifiable slices that can be completed without heroics. |
| SK-05 | Test-Driven Development | Engineering workflow | Use tests to define behavior before implementation and keep changes safe. |
| SK-06 | Systematic Debugging | Engineering workflow | Replace guessing with a repeatable process for finding the cause of a failure. |
| SK-07 | Root-Cause Analysis | Engineering workflow | Find the systemic cause of a failure rather than the immediate trigger. |
| SK-08 | Code Review | Engineering workflow | Improve code health and catch defects before merge without becoming a bottleneck. |
| SK-09 | Regression Detection | Engineering workflow | Detect behavior changes that tests miss before users do. |
| SK-10 | Security Review | Engineering workflow | Find and fix security weaknesses in a change before it reaches production. |
| SK-11 | Performance Review | Engineering workflow | Keep latency, throughput, and resource use within budget as the system changes. |
| SK-12 | Implementation Verification | Engineering workflow | Prove that the implementation works in the real environment, not only in the editor. |
| SK-13 | Release Readiness | Engineering workflow | Decide whether a change is safe to ship and prepare the organization for it. |
| SK-14 | Refactoring | Engineering workflow | Improve internal structure without changing external behavior. |
| SK-15 | Technical Decision Records | Engineering workflow | Capture why a technical decision was made so future teams do not relitigate it. |
| SK-16 | Estimation and Risk | Engineering workflow | Produce estimates that support decisions rather than create false certainty. |
| SK-17 | Visual Direction | Design intelligence | Choose an intentional visual direction before drawing screens. |
| SK-18 | Typography | Design intelligence | Build a type system that supports hierarchy, reading, and brand. |
| SK-19 | Color System | Design intelligence | Create a semantic color system that is accessible and consistent. |
| SK-20 | Spacing and Layout | Design intelligence | Create rhythm, hierarchy, and responsive structure through spacing and grid. |
| SK-21 | Platform Conventions | Design intelligence | Design with the conventions users already know on each platform. |
| SK-22 | Responsive Design | Design intelligence | Preserve hierarchy and usability across viewport sizes and input methods. |
| SK-23 | Accessibility Design | Design intelligence | Design interfaces that people with disabilities can perceive, operate, and understand. |
| SK-24 | Micro-interactions | Design intelligence | Use motion and feedback to explain state, cause, and effect without decoration. |
| SK-25 | Design System Architecture | Design intelligence | Build a reusable system of tokens, components, patterns, and governance. |
| SK-26 | Browser and Device Verification | Design intelligence | Verify the design in real browsers, devices, and conditions before calling it done. |
| SK-27 | Anti-Generic-AI Design | Design intelligence | Remove the visual and structural tells of generic AI-generated interfaces. |
| SK-28 | Content Design | Design intelligence | Write interface language that guides action and reduces cognitive load. |
| SK-29 | React Architecture | Frontend | Structure a React application so state, data flow, and boundaries stay clear as it grows. |
| SK-30 | Next.js App Router | Frontend | Use the App Router's server, routing, and rendering primitives correctly. |
| SK-31 | TypeScript Rigor | Frontend | Use TypeScript to model the domain and catch errors without weakening the type system. |
| SK-32 | State Management | Frontend | Choose the simplest state architecture that fits the application's sharing and update needs. |
| SK-33 | Tailwind System | Frontend | Use utility classes without losing design consistency or maintainability. |
| SK-34 | Frontend Performance | Frontend | Meet performance budgets for loading, interaction, and visual stability. |
| SK-35 | Frontend Testing | Frontend | Test user-visible behavior with a balanced portfolio of unit, integration, and end-to-end tests. |
| SK-36 | Forms and Validation | Frontend | Design forms that are easy to complete and recover from errors. |
| SK-37 | Data Fetching | Frontend | Fetch, cache, and synchronize server state without duplicating or stale data. |
| SK-38 | Component API Design | Frontend | Design component APIs that are expressive, consistent, and hard to misuse. |
| SK-39 | Android Architecture | Mobile | Structure an Android app with clear layers, modularization, and testability. |
| SK-40 | Jetpack Compose | Mobile | Build declarative UIs with predictable state and composition. |
| SK-41 | Kotlin Coroutines and Flow | Mobile | Write asynchronous Android code that is structured, cancellable, and testable. |
| SK-42 | Android Networking | Mobile | Build reliable, secure, and testable network communication on Android. |
| SK-43 | Android Dependency Injection | Mobile | Wire dependencies explicitly and keep construction testable. |
| SK-44 | Android Testing | Mobile | Test Android apps across unit, integration, and UI layers with reliable tools. |
| SK-45 | Android Performance | Mobile | Keep Android apps smooth, responsive, and efficient across devices. |
| SK-46 | Android Security | Mobile | Protect Android app data, credentials, and communication. |
| SK-47 | API Design | Backend and APIs | Design APIs that are consistent, evolvable, and safe to consume. |
| SK-48 | FastAPI | Backend and APIs | Build typed, async Python APIs with validation and automatic documentation. |
| SK-49 | Django | Backend and APIs | Build maintainable Django applications with clear apps, models, and migrations. |
| SK-50 | Express and NestJS | Backend and APIs | Build structured Node.js services with clear modules and middleware. |
| SK-51 | Go Services | Backend and APIs | Build reliable Go services with simple concurrency and explicit errors. |
| SK-52 | gRPC and OpenAPI | Backend and APIs | Choose and implement the right service contract for internal and external consumers. |
| SK-53 | Database Schema Design | Data | Design a schema that enforces integrity and supports the queries the product needs. |
| SK-54 | Query Optimization | Data | Make database queries fast and predictable at production scale. |
| SK-55 | Database Migrations | Data | Change the schema safely without downtime or data loss. |
| SK-56 | Caching | Data | Reduce latency and load without serving stale or incorrect data. |
| SK-57 | AI Application Patterns | AI and LLM | Design AI features that are useful, bounded, and safe to operate. |
| SK-58 | Retrieval-Augmented Generation | AI and LLM | Ground model answers in retrieved, authorized, relevant context. |
| SK-59 | LLM Evaluation | AI and LLM | Measure AI quality so changes do not regress silently. |
| SK-60 | Agent Design | AI and LLM | Design AI agents with bounded tools, clear roles, and safe failure modes. |
| SK-61 | Prompt Engineering | AI and LLM | Write prompts that are clear, testable, and robust to variation. |
| SK-62 | AI Cost and Safety | AI and LLM | Keep AI features economically viable and safe to operate. |
| SK-63 | Threat Modeling | Security and operations | Identify and prioritize security risks before building a feature. |
| SK-64 | Authentication | Security and operations | Verify identity securely without creating friction that users cannot recover from. |
| SK-65 | Authorization | Security and operations | Enforce what each user and service is allowed to do on every request. |
| SK-66 | Secrets Management | Security and operations | Keep credentials out of code, logs, and client bundles. |
| SK-67 | Input Validation | Security and operations | Reject or sanitize untrusted input before it reaches the domain. |
| SK-68 | Dependency Security | Security and operations | Keep third-party dependencies free of known vulnerabilities. |
| SK-69 | Privacy Engineering | Security and operations | Collect, use, retain, and delete personal data lawfully and transparently. |
| SK-70 | Logging and Observability | Security and operations | Make system behavior visible, diagnosable, and alertable without leaking sensitive data. |
| SK-71 | Backup and Recovery | Security and operations | Ensure data can be restored and service can recover after a failure. |
| SK-72 | CI/CD | Security and operations | Make integration, testing, and deployment repeatable, fast, and safe. |
| SK-73 | Containers and Kubernetes | Security and operations | Package and operate applications with reproducible, isolated environments. |
| SK-74 | Infrastructure as Code | Security and operations | Define infrastructure in versioned, reviewable, reproducible code. |
| SK-75 | Documentation and ADRs | Documentation | Write documentation that helps the next reader act without asking. |
| SK-76 | Incident Response | Security and operations | Restore service quickly, communicate honestly, and learn from failure. |

## Chapter 10: Activation matrix

<a id="chapter-10-activation-matrix"></a>

The matrix maps common task types to a recommended skill set. It is a starting point, not a mandate; adjust the selection to the project context and the risk.

| Task type | Primary skills | Supporting skills |
| --- | --- | --- |
| Greenfield product | SK-01, SK-03 | SK-04, SK-13, SK-17 |
| Feature in an existing app | SK-02, SK-04 | SK-05, SK-12, SK-08 |
| Bug investigation | SK-06, SK-07 | SK-05, SK-09 |
| API design | SK-47 | SK-52, SK-48, SK-67 |
| Database change | SK-53, SK-55 | SK-54, SK-56 |
| UI screen | SK-17, SK-20 | SK-23, SK-26, SK-27 |
| Mobile screen | SK-40, SK-21 | SK-41, SK-44 |
| AI feature | SK-57, SK-58 | SK-59, SK-61, SK-62 |
| Security review | SK-63, SK-10 | SK-64, SK-65, SK-66 |
| Performance issue | SK-11, SK-54 | SK-34, SK-56 |
| Release | SK-13, SK-12 | SK-09, SK-72 |
| Incident | SK-76, SK-07 | SK-70, SK-71 |
| Documentation | SK-75, SK-15 | SK-02 |
| Design system | SK-25, SK-18 | SK-19, SK-23 |
| Refactor | SK-14, SK-05 | SK-08, SK-09 |
