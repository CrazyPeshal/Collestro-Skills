# Collestro-Skills — Index

## Table of contents

1. [Skills](#skills)
2. [Laws and principles](#laws-and-principles)
3. [Expansion library](#expansion-library)
4. [Depth packs](#depth-packs)
5. [Sources](#sources)
6. [Project files](#project-files)

## Skills

| Skill | Entry point | Purpose |
|---|---|---|
| collestro-ai | [skills/collestro-ai.md](skills/collestro-ai/SKILL.md) | AI features, RAG, agents, evals |
| collestro-android | [skills/collestro-android.md](skills/collestro-android/SKILL.md) | Kotlin and Compose |
| collestro-build | [skills/collestro-build.md](skills/collestro-build/SKILL.md) | Implementation, TDD, verification |
| collestro-debug | [skills/collestro-debug.md](skills/collestro-debug/SKILL.md) | Reproduce, evidence, root cause |
| collestro-design | [skills/collestro-design.md](skills/collestro-design/SKILL.md) | UI/UX protocol and craft layer |
| collestro-plan | [skills/collestro-plan.md](skills/collestro-plan/SKILL.md) | Problem definition, options, slices, ADRs |
| collestro-review | [skills/collestro-review.md](skills/collestro-review/SKILL.md) | PR and code review |
| collestro-secure | [skills/collestro-secure.md](skills/collestro-secure/SKILL.md) | Security Gate S1-S8 |
| collestro-ship | [skills/collestro-ship.md](skills/collestro-ship/SKILL.md) | Release, CI/CD, incidents |
| collestro-skills | [skills/collestro-skills.md](skills/collestro-skills/SKILL.md) | Router, gates, non-negotiables |
| collestro-web | [skills/collestro-web.md](skills/collestro-web/SKILL.md) | React, Next.js, TypeScript |

## Laws and principles

| Area | File |
|---|---|
| UX laws (24 entries with origins, applications, anti-examples, edge cases) plus a 30-conflict manual | [ux-laws.md](skills/collestro-design/laws/ux-laws.md), [ux-law-conflicts.md](skills/collestro-design/laws/ux-law-conflicts.md) |
| Gestalt principles | [gestalt.md](skills/collestro-design/laws/gestalt.md) |
| Information architecture | [information-architecture.md](skills/collestro-design/laws/information-architecture.md) |
| Accessibility (WCAG 2.2, ARIA, Material 3, HIG) | [accessibility.md](skills/collestro-design/laws/accessibility.md) |
| Engineering laws (SOLID, DRY, KISS, YAGNI, Conway, Hyrum, Gall, Brooks, Goodhart, Demeter, CAP, Amdahl) | [engineering-laws.md](skills/collestro-build/laws/engineering-laws.md) |
| Planning and architecture laws (Conway, Gall, Brooks, Hyrum, Goodhart, planning fallacy, Chesterton's fence, two-way doors) | [planning-laws.md](skills/collestro-plan/laws/planning-laws.md) |
| Debugging laws (reproduce-or-it-did-not-happen, one variable, Heisenbug, fix-cause-not-symptom) | [debugging-laws.md](skills/collestro-debug/laws/debugging-laws.md) |
| Review laws (small diffs, design before syntax, approval as contract) | [review-laws.md](skills/collestro-review/laws/review-laws.md) |
| Security laws (Saltzer/Schroeder set, client-is-hostile, secrets-are-liabilities) | [security-laws.md](skills/collestro-secure/laws/security-laws.md) |
| Web architecture laws (server state is not client state, hydration is not free, client is hostile) | [web-architecture-laws.md](skills/collestro-web/laws/web-architecture-laws.md) |
| AI engineering laws (bounded tasks, grounding, eval-first, non-determinism) | [ai-engineering-laws.md](skills/collestro-ai/laws/ai-engineering-laws.md) |
| Android architecture laws (process death, unidirectional data flow, recomposition locality) | [android-architecture-laws.md](skills/collestro-android/laws/android-architecture-laws.md) |
| Security standards (OWASP Top 10, ASVS, STRIDE) | [owasp-asvs-threat-modeling.md](skills/collestro-secure/references/owasp-asvs-threat-modeling.md) |

## Expansion library

Every depth file in the pack, grouped by skill. Entry points link these from their own "Expansion library" sections; they are loaded only when a task needs them.

### collestro-ai (14 files)

**Laws and principles** (laws/)

- [Ai engineering laws](skills/collestro-ai/laws/ai-engineering-laws.md)

**Rule catalogs** (rules/)

- [Ai engineering skills](skills/collestro-ai/rules/ai-engineering-skills.md)
- [Ai rule catalog](skills/collestro-ai/rules/ai-rule-catalog.md)

**Workflows** (workflows/)

- [Ai feature workflows](skills/collestro-ai/workflows/ai-feature-workflows.md)

**Examples and case libraries** (examples/)

- [Eval set library](skills/collestro-ai/examples/eval-set-library.md)
- [Prompt and rag examples](skills/collestro-ai/examples/prompt-and-rag-examples.md)

**Checklists** (checklists/)

- [Ai gate checklists](skills/collestro-ai/checklists/ai-gate-checklists.md)
- [Ai production controls part 01](skills/collestro-ai/checklists/ai-production-controls-part-01.md)
- [Ai production controls part 02](skills/collestro-ai/checklists/ai-production-controls-part-02.md)

**Depth references** (references/)

- [Agent design patterns](skills/collestro-ai/references/agent-design-patterns.md)

**FAQ** (faq/)

- [Ai faq](skills/collestro-ai/faq/ai-faq.md)

**Source notes (linked repositories)** (sources/)

- [Ai ecosystem repos](skills/collestro-ai/sources/ai-ecosystem-repos.md)
- [Ai frameworks and agent repos](skills/collestro-ai/sources/ai-frameworks-and-agent-repos.md)
- [Ai models inference and vector repos](skills/collestro-ai/sources/ai-models-inference-and-vector-repos.md)

### collestro-android (16 files)

**Laws and principles** (laws/)

- [Android architecture laws](skills/collestro-android/laws/android-architecture-laws.md)

**Rule catalogs** (rules/)

- [Android mobile skills](skills/collestro-android/rules/android-mobile-skills.md)
- [Android rule catalog](skills/collestro-android/rules/android-rule-catalog.md)

**Workflows** (workflows/)

- [Android feature workflows](skills/collestro-android/workflows/android-feature-workflows.md)
- [Android security and build hardening](skills/collestro-android/workflows/android-security-and-build-hardening.md)

**Examples and case libraries** (examples/)

- [Annotated kotlin examples](skills/collestro-android/examples/annotated-kotlin-examples.md)
- [Coroutine flow gallery](skills/collestro-android/examples/coroutine-flow-gallery.md)

**Checklists** (checklists/)

- [Android gate checklists](skills/collestro-android/checklists/android-gate-checklists.md)

**Depth references** (references/)

- [Android compose ui states](skills/collestro-android/references/android-compose-ui-states.md)
- [Coroutines and flow depth](skills/collestro-android/references/coroutines-and-flow-depth.md)
- [Lifecycle and state depth](skills/collestro-android/references/lifecycle-and-state-depth.md)
- [Testing depth](skills/collestro-android/references/testing-depth.md)

**FAQ** (faq/)

- [Android faq](skills/collestro-android/faq/android-faq.md)

**Source notes (linked repositories)** (sources/)

- [Android ecosystem repos](skills/collestro-android/sources/android-ecosystem-repos.md)
- [Android library repos](skills/collestro-android/sources/android-library-repos.md)
- [Android platform repos](skills/collestro-android/sources/android-platform-repos.md)

### collestro-build (15 files)

**Laws and principles** (laws/)

- [Engineering laws](skills/collestro-build/laws/engineering-laws.md)

**Rule catalogs** (rules/)

- [Backend and api skills](skills/collestro-build/rules/backend-and-api-skills.md)
- [Build rule catalog](skills/collestro-build/rules/build-rule-catalog.md)

**Workflows** (workflows/)

- [Implementation workflows](skills/collestro-build/workflows/implementation-workflows.md)

**Examples and case libraries** (examples/)

- [Annotated code examples](skills/collestro-build/examples/annotated-code-examples.md)
- [Refactoring case library](skills/collestro-build/examples/refactoring-case-library.md)

**Checklists** (checklists/)

- [Data and database readiness part 01](skills/collestro-build/checklists/data-and-database-readiness-part-01.md)
- [Data and database readiness part 02](skills/collestro-build/checklists/data-and-database-readiness-part-02.md)
- [Data and database readiness part 03](skills/collestro-build/checklists/data-and-database-readiness-part-03.md)
- [Implementation gates](skills/collestro-build/checklists/implementation-gates.md)

**Depth references** (references/)

- [Api and contract design](skills/collestro-build/references/api-and-contract-design.md)
- [Testing](skills/collestro-build/references/testing.md)

**FAQ** (faq/)

- [Build faq](skills/collestro-build/faq/build-faq.md)

**Source notes (linked repositories)** (sources/)

- [Data and docs repos](skills/collestro-build/sources/data-and-docs-repos.md)
- [Testing and linting repos](skills/collestro-build/sources/testing-and-linting-repos.md)

### collestro-debug (15 files)

**Laws and principles** (laws/)

- [Debugging laws](skills/collestro-debug/laws/debugging-laws.md)

**Rule catalogs** (rules/)

- [Debug rule catalog](skills/collestro-debug/rules/debug-rule-catalog.md)

**Workflows** (workflows/)

- [Debugging and rca skills](skills/collestro-debug/workflows/debugging-and-rca-skills.md)
- [Environment debugging workflows](skills/collestro-debug/workflows/environment-debugging-workflows.md)

**Examples and case libraries** (examples/)

- [Failure case library part 01](skills/collestro-debug/examples/failure-case-library-part-01.md)
- [Failure case library part 02](skills/collestro-debug/examples/failure-case-library-part-02.md)
- [Failure case library part 03](skills/collestro-debug/examples/failure-case-library-part-03.md)
- [Failure case library part 04](skills/collestro-debug/examples/failure-case-library-part-04.md)
- [Rca case studies](skills/collestro-debug/examples/rca-case-studies.md)
- [Rca minis](skills/collestro-debug/examples/rca-minis.md)

**Checklists** (checklists/)

- [Debug checklists](skills/collestro-debug/checklists/debug-checklists.md)

**Depth references** (references/)

- [Error and recovery catalog](skills/collestro-debug/references/error-and-recovery-catalog.md)
- [Observability triage depth](skills/collestro-debug/references/observability-triage-depth.md)
- [Playbooks](skills/collestro-debug/references/playbooks.md)

**FAQ** (faq/)

- [Debug faq](skills/collestro-debug/faq/debug-faq.md)

### collestro-design (35 files)

**Laws and principles** (laws/)

- [Accessibility](skills/collestro-design/laws/accessibility.md)
- [Gestalt](skills/collestro-design/laws/gestalt.md)
- [Information architecture](skills/collestro-design/laws/information-architecture.md)
- [Ux law conflicts](skills/collestro-design/laws/ux-law-conflicts.md)
- [Ux laws encyclopedia part 01](skills/collestro-design/laws/ux-laws-encyclopedia-part-01.md)
- [Ux laws encyclopedia part 02](skills/collestro-design/laws/ux-laws-encyclopedia-part-02.md)
- [Ux laws encyclopedia part 03](skills/collestro-design/laws/ux-laws-encyclopedia-part-03.md)
- [Ux laws encyclopedia part 04](skills/collestro-design/laws/ux-laws-encyclopedia-part-04.md)
- [Ux laws encyclopedia part 05](skills/collestro-design/laws/ux-laws-encyclopedia-part-05.md)
- [Ux laws encyclopedia part 06](skills/collestro-design/laws/ux-laws-encyclopedia-part-06.md)
- [Ux laws encyclopedia part 07](skills/collestro-design/laws/ux-laws-encyclopedia-part-07.md)
- [Ux laws](skills/collestro-design/laws/ux-laws.md)

**Rule catalogs** (rules/)

- [Design rule catalog](skills/collestro-design/rules/design-rule-catalog.md)
- [Design system and accessibility](skills/collestro-design/rules/design-system-and-accessibility.md)

**Workflows** (workflows/)

- [Design intelligence skills](skills/collestro-design/workflows/design-intelligence-skills.md)
- [Design workflows](skills/collestro-design/workflows/design-workflows.md)

**Examples and case libraries** (examples/)

- [Critique case library](skills/collestro-design/examples/critique-case-library.md)

**Templates** (templates/)

- [Screen specification library](skills/collestro-design/templates/screen-specification-library.md)

**Depth references** (references/)

- [35 ui ux states visual guide](skills/collestro-design/references/35-ui-ux-states-visual-guide.md)
- [Anti default](skills/collestro-design/references/anti-default.md)
- [Layout and responsive patterns](skills/collestro-design/references/layout-and-responsive-patterns.md)
- [Motion and interaction craft](skills/collestro-design/references/motion-and-interaction-craft.md)
- [Tokens](skills/collestro-design/references/tokens.md)
- [Ui state encyclopedia part 01](skills/collestro-design/references/ui-state-encyclopedia-part-01.md)
- [Ui state encyclopedia part 02](skills/collestro-design/references/ui-state-encyclopedia-part-02.md)
- [Ui state encyclopedia part 03](skills/collestro-design/references/ui-state-encyclopedia-part-03.md)
- [Ui state encyclopedia part 04](skills/collestro-design/references/ui-state-encyclopedia-part-04.md)
- [Ui state encyclopedia part 05](skills/collestro-design/references/ui-state-encyclopedia-part-05.md)
- [Ui state encyclopedia part 06](skills/collestro-design/references/ui-state-encyclopedia-part-06.md)
- [Ui state encyclopedia part 07](skills/collestro-design/references/ui-state-encyclopedia-part-07.md)

**FAQ** (faq/)

- [Design faq](skills/collestro-design/faq/design-faq.md)

**Source notes (linked repositories)** (sources/)

- [Component library repos](skills/collestro-design/sources/component-library-repos.md)
- [Design skill repos](skills/collestro-design/sources/design-skill-repos.md)
- [Motion and diagramming repos](skills/collestro-design/sources/motion-and-diagramming-repos.md)
- [Motion icons tooling repos](skills/collestro-design/sources/motion-icons-tooling-repos.md)

### collestro-plan (14 files)

**Laws and principles** (laws/)

- [Planning laws](skills/collestro-plan/laws/planning-laws.md)

**Rule catalogs** (rules/)

- [Planning and architecture skills](skills/collestro-plan/rules/planning-and-architecture-skills.md)
- [Planning rule catalog](skills/collestro-plan/rules/planning-rule-catalog.md)

**Workflows** (workflows/)

- [Planning workflows](skills/collestro-plan/workflows/planning-workflows.md)
- [Product process](skills/collestro-plan/workflows/product-process.md)
- [Research methods](skills/collestro-plan/workflows/research-methods.md)

**Examples and case libraries** (examples/)

- [Planning case library](skills/collestro-plan/examples/planning-case-library.md)
- [Risk register cases](skills/collestro-plan/examples/risk-register-cases.md)

**Checklists** (checklists/)

- [Planning gate checklists](skills/collestro-plan/checklists/planning-gate-checklists.md)

**Templates** (templates/)

- [Adr and plan templates](skills/collestro-plan/templates/adr-and-plan-templates.md)

**Depth references** (references/)

- [Architecture patterns catalog](skills/collestro-plan/references/architecture-patterns-catalog.md)
- [Domain playbooks](skills/collestro-plan/references/domain-playbooks.md)
- [Estimation and uncertainty](skills/collestro-plan/references/estimation-and-uncertainty.md)

**FAQ** (faq/)

- [Planning faq](skills/collestro-plan/faq/planning-faq.md)

### collestro-review (12 files)

**Laws and principles** (laws/)

- [Review laws](skills/collestro-review/laws/review-laws.md)

**Rule catalogs** (rules/)

- [Review and performance skills](skills/collestro-review/rules/review-and-performance-skills.md)
- [Review rule catalog](skills/collestro-review/rules/review-rule-catalog.md)

**Workflows** (workflows/)

- [Review workflows](skills/collestro-review/workflows/review-workflows.md)

**Examples and case libraries** (examples/)

- [Design review scenarios part 01](skills/collestro-review/examples/design-review-scenarios-part-01.md)
- [Design review scenarios part 02](skills/collestro-review/examples/design-review-scenarios-part-02.md)
- [Design review scenarios part 03](skills/collestro-review/examples/design-review-scenarios-part-03.md)
- [Review findings library](skills/collestro-review/examples/review-findings-library.md)

**Templates** (templates/)

- [Critique prompt library](skills/collestro-review/templates/critique-prompt-library.md)
- [Review communication library](skills/collestro-review/templates/review-communication-library.md)

**Depth references** (references/)

- [Calibration and consistency](skills/collestro-review/references/calibration-and-consistency.md)

**FAQ** (faq/)

- [Review faq](skills/collestro-review/faq/review-faq.md)

### collestro-secure (17 files)

**Laws and principles** (laws/)

- [Security laws](skills/collestro-secure/laws/security-laws.md)

**Rule catalogs** (rules/)

- [Security rule catalog](skills/collestro-secure/rules/security-rule-catalog.md)
- [Security skills](skills/collestro-secure/rules/security-skills.md)

**Workflows** (workflows/)

- [6 layer security playbook](skills/collestro-secure/workflows/6-layer-security-playbook.md)

**Examples and case libraries** (examples/)

- [Vulnerability case library](skills/collestro-secure/examples/vulnerability-case-library.md)

**Checklists** (checklists/)

- [20 advanced exploit checks](skills/collestro-secure/checklists/20-advanced-exploit-checks.md)
- [Security gate expanded](skills/collestro-secure/checklists/security-gate-expanded.md)
- [Security production controls part 01](skills/collestro-secure/checklists/security-production-controls-part-01.md)
- [Security production controls part 02](skills/collestro-secure/checklists/security-production-controls-part-02.md)
- [Security production controls part 03](skills/collestro-secure/checklists/security-production-controls-part-03.md)

**Depth references** (references/)

- [Application security and anti re](skills/collestro-secure/references/application-security-and-anti-re.md)
- [Cryptography and auth depth](skills/collestro-secure/references/cryptography-and-auth-depth.md)
- [Frontend checklist](skills/collestro-secure/references/frontend-checklist.md)
- [Owasp asvs threat modeling](skills/collestro-secure/references/owasp-asvs-threat-modeling.md)
- [Threat model](skills/collestro-secure/references/threat-model.md)

**FAQ** (faq/)

- [Security faq](skills/collestro-secure/faq/security-faq.md)

**Source notes (linked repositories)** (sources/)

- [Security tooling repos](skills/collestro-secure/sources/security-tooling-repos.md)

### collestro-ship (25 files)

**Rule catalogs** (rules/)

- [Release rule catalog](skills/collestro-ship/rules/release-rule-catalog.md)

**Workflows** (workflows/)

- [Deployment workflows](skills/collestro-ship/workflows/deployment-workflows.md)
- [Devops and reliability skills](skills/collestro-ship/workflows/devops-and-reliability-skills.md)

**Examples and case libraries** (examples/)

- [Go no go decision library](skills/collestro-ship/examples/go-no-go-decision-library.md)
- [Incident postmortem library](skills/collestro-ship/examples/incident-postmortem-library.md)

**Checklists** (checklists/)

- [103 production readiness checklist](skills/collestro-ship/checklists/103-production-readiness-checklist.md)

**Depth references** (references/)

- [Analytics event catalog](skills/collestro-ship/references/analytics-event-catalog.md)
- [Ci cd patterns](skills/collestro-ship/references/ci-cd-patterns.md)
- [Observability and slo depth](skills/collestro-ship/references/observability-and-slo-depth.md)
- [Production readiness controls part 01](skills/collestro-ship/references/production-readiness-controls-part-01.md)
- [Production readiness controls part 02](skills/collestro-ship/references/production-readiness-controls-part-02.md)
- [Production readiness controls part 03](skills/collestro-ship/references/production-readiness-controls-part-03.md)
- [Production readiness controls part 04](skills/collestro-ship/references/production-readiness-controls-part-04.md)
- [Production readiness controls part 05](skills/collestro-ship/references/production-readiness-controls-part-05.md)
- [Production readiness controls part 06](skills/collestro-ship/references/production-readiness-controls-part-06.md)
- [Production readiness controls part 07](skills/collestro-ship/references/production-readiness-controls-part-07.md)
- [Production readiness controls part 08](skills/collestro-ship/references/production-readiness-controls-part-08.md)
- [Reference appendices part 01](skills/collestro-ship/references/reference-appendices-part-01.md)
- [Reference appendices part 02](skills/collestro-ship/references/reference-appendices-part-02.md)
- [Reference appendices part 03](skills/collestro-ship/references/reference-appendices-part-03.md)
- [Reference appendices part 04](skills/collestro-ship/references/reference-appendices-part-04.md)
- [Reference appendices part 05](skills/collestro-ship/references/reference-appendices-part-05.md)
- [Release](skills/collestro-ship/references/release.md)

**FAQ** (faq/)

- [Ship faq](skills/collestro-ship/faq/ship-faq.md)

**Source notes (linked repositories)** (sources/)

- [Devops repos](skills/collestro-ship/sources/devops-repos.md)

### collestro-skills (15 files)

**Rule catalogs** (rules/)

- [Agent non negotiables catalog](skills/collestro-skills/rules/agent-non-negotiables-catalog.md)

**Workflows** (workflows/)

- [Context and session management](skills/collestro-skills/workflows/context-and-session-management.md)
- [Delegation and parallelism](skills/collestro-skills/workflows/delegation-and-parallelism.md)
- [Skill system architecture](skills/collestro-skills/workflows/skill-system-architecture.md)

**Examples and case libraries** (examples/)

- [Routing decision cases](skills/collestro-skills/examples/routing-decision-cases.md)

**Checklists** (checklists/)

- [Gate operations manual](skills/collestro-skills/checklists/gate-operations-manual.md)

**Templates** (templates/)

- [Skill authoring templates](skills/collestro-skills/templates/skill-authoring-templates.md)
- [Skill templates and evaluation](skills/collestro-skills/templates/skill-templates-and-evaluation.md)

**Depth references** (references/)

- [Anti pattern gallery](skills/collestro-skills/references/anti-pattern-gallery.md)
- [Evidence and verification methods](skills/collestro-skills/references/evidence-and-verification-methods.md)
- [Foundations](skills/collestro-skills/references/foundations.md)

**FAQ** (faq/)

- [Agent methodology faq](skills/collestro-skills/faq/agent-methodology-faq.md)

**Source notes (linked repositories)** (sources/)

- [Agent and learning repos](skills/collestro-skills/sources/agent-and-learning-repos.md)
- [Repository research notes](skills/collestro-skills/sources/repository-research-notes.md)
- [Superpowers](skills/collestro-skills/sources/superpowers.md)

### collestro-web (13 files)

**Laws and principles** (laws/)

- [Web architecture laws](skills/collestro-web/laws/web-architecture-laws.md)

**Rule catalogs** (rules/)

- [Web frontend skills](skills/collestro-web/rules/web-frontend-skills.md)
- [Web rule catalog](skills/collestro-web/rules/web-rule-catalog.md)

**Workflows** (workflows/)

- [Web feature workflows](skills/collestro-web/workflows/web-feature-workflows.md)

**Examples and case libraries** (examples/)

- [Annotated react examples](skills/collestro-web/examples/annotated-react-examples.md)

**Checklists** (checklists/)

- [Web gate checklists](skills/collestro-web/checklists/web-gate-checklists.md)
- [Web production controls](skills/collestro-web/checklists/web-production-controls.md)

**Depth references** (references/)

- [Performance depth](skills/collestro-web/references/performance-depth.md)
- [State and data patterns](skills/collestro-web/references/state-and-data-patterns.md)

**FAQ** (faq/)

- [Web faq](skills/collestro-web/faq/web-faq.md)

**Source notes (linked repositories)** (sources/)

- [Backend framework repos](skills/collestro-web/sources/backend-framework-repos.md)
- [Frontend framework repos](skills/collestro-web/sources/frontend-framework-repos.md)
- [Web ecosystem repos](skills/collestro-web/sources/web-ecosystem-repos.md)

## Depth packs

Original references: [debug playbooks](skills/collestro-debug/references/playbooks.md), [testing patterns](skills/collestro-build/references/testing.md), [threat model](skills/collestro-secure/references/threat-model.md), [frontend security checklist](skills/collestro-secure/references/frontend-checklist.md), [release mechanics](skills/collestro-ship/references/release.md), [anti-default field guide](skills/collestro-design/references/anti-default.md), [token sets](skills/collestro-design/references/tokens.md).

## Sources

[SOURCES.md](SOURCES.md) lists all 139 repositories from the brief with status: 136 fetched (per-repo notes in each skill's `sources/` folder), 3 unavailable (status lines only, nothing invented). [Superpowers note](skills/collestro-skills/sources/superpowers.md).

## Capability Atlas

The v3.0.0 capability layer: [atlas usage guide](skills/collestro-skills/atlas/README.md), [full guide](docs/CAPABILITY-ATLAS.md), [catalog](CATALOG.md), [roadmap](ROADMAP.md), [progress](PROGRESS.md), [license review](capabilities/LICENSE-REVIEW.md), and the machine registry at `skills/collestro-skills/atlas/registry.json` (query it with `bin/capabilities.js`).

## Project files

[README.md](README.md), [CHANGELOG.md](CHANGELOG.md), [CREDITS.md](CREDITS.md), [REPORT.md](REPORT.md), [AUDIT.md](AUDIT.md), [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md).
