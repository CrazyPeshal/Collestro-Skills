# Volume 23 - Repository research notes

<a id="volume-23-repository-research-notes"></a>

This volume records what was researched, what was learned, and what remains unverified. It is organized by category and includes a status for each repository: Inspected, Referenced, or Linked. The distinction matters because a repository name is not evidence of a capability.

The notes are deliberately conservative. Where a repository was only referenced, the entry describes the project at a general level and directs the reader to verify current documentation. Where a repository was inspected, the note records a specific, observed characteristic and its implication for the skill system.

## Chapter 1: How to evaluate a repository before adopting it

<a id="chapter-1-how-to-evaluate-a-repository-before-adopting-it"></a>

| Criterion | Question | Evidence |
| --- | --- | --- |
| Maintenance | Is it actively maintained and responsive to issues? | Recent commits, releases, issue activity |
| License | Does the license permit the intended use and redistribution? | LICENSE file and dependency licenses |
| Scope | Does it solve the problem without importing unnecessary complexity? | README, examples, API surface |
| Security | Is the supply chain trustworthy and the code reviewable? | Source, signatures, maintainer reputation |
| Compatibility | Does it fit the language, framework, and platform versions? | Peer dependencies and documented support |
| Community | Is there a real user base and documentation? | Stars, issues, docs, case studies |
| Exit cost | Can you remove it if it fails? | Coupling, data formats, migration path |

**Rule.** Do not install a dependency or a skill because it appears in a list. Verify the repository, read the license, inspect the code or skill instructions, and prefer the smallest reputable option that solves the problem.

## Chapter 2: Installable skills, libraries, and references

<a id="chapter-2-installable-skills-libraries-and-references"></a>

| Type | Definition | Examples | Adoption rule |
| --- | --- | --- | --- |
| Installable skill | A skill package that a coding agent can load and activate. | obra/superpowers, anthropics/skills examples, design skills | Inspect the SKILL.md and scripts; check the license; test in a sandbox. |
| Library or framework | Code you import into a project. | React, FastAPI, Next.js, Compose, vLLM | Check maintenance, compatibility, security, and license. |
| Educational reference | Material you read to learn, not code you ship. | system-design-primer, eng-practices, build-your-own-x | Learn the principles; do not copy production code from tutorials. |
| Tool | A tool you run in development or CI. | Playwright, Semgrep, Gitleaks, Trivy | Pin versions, verify supply chain, configure safely. |

## Chapter 3: Agent skills and workflows

<a id="chapter-3-agent-skills-and-workflows"></a>

### obra/superpowers

<a id="obra-superpowers"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/obra/superpowers |
| Status | Inspected |
| What it is | A composable skills framework and software development methodology for coding agents, with skills such as brainstorming, systematic debugging, test-driven development, writing plans, and verification before completion. |
| What to adopt | The skill composition model and the discipline of planning, testing, debugging, and verifying before completion. |
| Caution | Verify the current version, license, and platform plugin before installing; do not copy the methodology wholesale without adapting it to your workflow. |

### anthropics/skills

<a id="anthropics-skills"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/anthropics/skills |
| Status | Inspected |
| What it is | Public repository demonstrating Agent Skills, including a skill-creator skill. Agent Skills use a SKILL.md file with metadata such as name and description, and are loaded on demand. |
| What to adopt | The SKILL.md metadata model, progressive disclosure, and the idea of a skill that creates and improves other skills. |
| Caution | Treat repository examples as demonstrations, not as a prescribed format for every tool; confirm the current specification in the official documentation. |

### nextlevelbuilder/ui-ux-pro-max-skill

<a id="nextlevelbuilder-ui-ux-pro-max-skill"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill |
| Status | Referenced |
| What it is | An AI skill described by its repository as providing design intelligence for building professional UI/UX across multiple platforms. |
| What to adopt | The intent to encode design intelligence as an activatable skill rather than a long prompt. |
| Caution | Inspect the current README, license, and supported platforms before installation; do not assume specific features from the name. |

### Leonxlnx/taste-skill

<a id="leonxlnx-taste-skill"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/leonxlnx/taste-skill |
| Status | Inspected |
| What it is | A design skill that gives coding agents art direction, reference images, a page system, palettes, type, and a browser check at desktop and mobile sizes; positioned as an anti-slop frontend skill. |
| What to adopt | The combination of a defined visual direction, real references, and browser verification before declaring a page done. |
| Caution | Verify the current skill version and license; adapt the art-direction method rather than copying its visual output. |

### heydamir/unslop

<a id="heydamir-unslop"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/heydamir/unslop |
| Status | Inspected |
| What it is | A skill for turning AI-looking, vibecoded interfaces into designed interfaces with their own character. |
| What to adopt | The audit-then-redesign sequence: identify generic tells, decide how much to change, then apply a distinct direction. |
| Caution | Do not treat the output as automatically better; verify usability and accessibility after any redesign. |

### pbakaus/impeccable

<a id="pbakaus-impeccable"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/pbakaus/impeccable |
| Status | Inspected |
| What it is | A design vocabulary for coding agents with commands such as polish, bolder, critique, and audit, plus deterministic slop-detection rules and context files such as PRODUCT.md and DESIGN.md. |
| What to adopt | The vocabulary approach: named commands for specific design moves, a scored critique, and a technical audit with severity ranking. |
| Caution | The command set and rule count may change; verify the current documentation before relying on specific commands. |

### emilkowalski/skills

<a id="emilkowalski-skills"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/emilkowalski/skills |
| Status | Linked |
| What it is | Animation and interaction skills for coding agents. |
| What to adopt | Motion and interaction guidance. |
| Caution | Inspect before installing. |

### ibelick/ui-skills

<a id="ibelick-ui-skills"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/ibelick/ui-skills |
| Status | Linked |
| What it is | UI-focused skills for coding agents. |
| What to adopt | Interface implementation patterns. |
| Caution | Inspect before installing. |

### jakubkrehel/skills

<a id="jakubkrehel-skills"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/jakubkrehel/skills |
| Status | Linked |
| What it is | A collection of agent skills. |
| What to adopt | Skill organization patterns. |
| Caution | Inspect before installing. |

### nutlope/hallmark

<a id="nutlope-hallmark"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/nutlope/hallmark |
| Status | Linked |
| What it is | A skills and workflow project. |
| What to adopt | Workflow composition. |
| Caution | Inspect before installing. |

### wshobson/agents

<a id="wshobson-agents"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/wshobson/agents |
| Status | Linked |
| What it is | Agent and skill collections. |
| What to adopt | Agent orchestration patterns. |
| Caution | Inspect before installing. |

### VoltAgent/awesome-agent-skills

<a id="voltagent-awesome-agent-skills"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/VoltAgent/awesome-agent-skills |
| Status | Linked |
| What it is | A curated list of agent skills. |
| What to adopt | Discovery and comparison. |
| Caution | Curated lists go stale; verify each link. |

### whatif-dev/skills-awesome-agent-skills

<a id="whatif-dev-skills-awesome-agent-skills"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/whatif-dev/skills-awesome-agent-skills |
| Status | Linked |
| What it is | Another curated skill list. |
| What to adopt | Discovery. |
| Caution | Verify before installing. |

### gptnius/skills-library

<a id="gptnius-skills-library"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/gptnius/skills-library |
| Status | Linked |
| What it is | A skills library. |
| What to adopt | Discovery. |
| Caution | Verify before installing. |

### github/awesome-copilot

<a id="github-awesome-copilot"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/github/awesome-copilot |
| Status | Linked |
| What it is | A curated list of Copilot-related resources. |
| What to adopt | Discovery of prompts and workflows. |
| Caution | Verify license and compatibility. |

## Chapter 4: UI, UX, and design

<a id="chapter-4-ui-ux-and-design"></a>

### shadcn-ui/ui

<a id="shadcn-ui-ui"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/shadcn-ui/ui |
| Status | Inspected |
| What it is | A set of composable, accessible components that can be copied and customized, built with Radix and Tailwind in the common setup, with a registry and CLI. |
| What to adopt | The copy-and-own component model and the registry approach to distributing components. |
| Caution | Confirm the current package names, framework support, and license for the version you adopt. |

### radix-ui/primitives

<a id="radix-ui-primitives"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/radix-ui/primitives |
| Status | Referenced |
| What it is | Unstyled, accessible UI primitives for React, including dialog, dropdown, select, and similar components. |
| What to adopt | Use primitives for accessible behavior and style them with your own design system. |
| Caution | Verify the current API and React version support. |

### mui/material-ui

<a id="mui-material-ui"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/mui/material-ui |
| Status | Referenced |
| What it is | A React component library implementing Material Design. |
| What to adopt | Component breadth and theming. |
| Caution | Material styling may not fit a custom brand. |

### chakra-ui/chakra-ui

<a id="chakra-ui-chakra-ui"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/chakra-ui/chakra-ui |
| Status | Referenced |
| What it is | A component library and styling system for React. |
| What to adopt | Theming and component composition. |
| Caution | Verify current version and framework support. |

### tailwindlabs/headlessui

<a id="tailwindlabs-headlessui"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/tailwindlabs/headlessui |
| Status | Referenced |
| What it is | Unstyled, accessible components for React and Vue, designed to pair with Tailwind. |
| What to adopt | Headless behavior with custom styling. |
| Caution | Verify framework and version support. |

### motiondivision/motion

<a id="motiondivision-motion"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/motiondivision/motion |
| Status | Referenced |
| What it is | A motion library for React and other environments. |
| What to adopt | Animation and gesture implementation. |
| Caution | Use motion purposefully and respect reduced-motion preferences. |

### greensock/GSAP

<a id="greensock-gsap"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/greensock/GSAP |
| Status | Referenced |
| What it is | A animation library for the web. |
| What to adopt | Complex timelines and scroll effects. |
| Caution | Check the license for commercial use and avoid decorative excess. |

### airbnb/lottie-web

<a id="airbnb-lottie-web"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/airbnb/lottie-web |
| Status | Referenced |
| What it is | A renderer for Lottie JSON animations. |
| What to adopt | Design-authored motion. |
| Caution | Validate performance and accessibility of exported animations. |

### lucide-icons/lucide

<a id="lucide-icons-lucide"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/lucide-icons/lucide |
| Status | Referenced |
| What it is | An open-source icon set. |
| What to adopt | Consistent iconography. |
| Caution | Pair icons with labels where meaning is not obvious. |

### mermaid-js/mermaid

<a id="mermaid-js-mermaid"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/mermaid-js/mermaid |
| Status | Referenced |
| What it is | A diagramming and charting language that renders from text. |
| What to adopt | Architecture and flow diagrams in documentation. |
| Caution | Keep diagrams simple and accessible; provide text descriptions. |

### ant-design/ant-design

<a id="ant-design-ant-design"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/ant-design/ant-design |
| Status | Referenced |
| What it is | An enterprise React UI library. |
| What to adopt | Dense admin interfaces and data display. |
| Caution | Customization and bundle size require evaluation. |

### eBay/nice-modal-react

<a id="ebay-nice-modal-react"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/eBay/nice-modal-react |
| Status | Referenced |
| What it is | A modal management library for React. |
| What to adopt | Programmatic modal workflows. |
| Caution | Verify accessibility and focus management. |

### formkit/auto-animate

<a id="formkit-auto-animate"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/formkit/auto-animate |
| Status | Referenced |
| What it is | A utility for automatic animations on DOM changes. |
| What to adopt | Lightweight list and layout transitions. |
| Caution | Respect reduced motion and avoid animating everything. |

### storybookjs/storybook

<a id="storybookjs-storybook"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/storybookjs/storybook |
| Status | Referenced |
| What it is | A tool for building and documenting UI components in isolation. |
| What to adopt | Component documentation, state coverage, and visual review. |
| Caution | Keep stories current and accessible. |

### openpencil/openpencil

<a id="openpencil-openpencil"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/openpencil/openpencil |
| Status | Linked |
| What it is | A development and inspection tool. |
| What to adopt | Local development workflows. |
| Caution | Inspect current features and security model before use. |

## Chapter 5: Android and Kotlin

<a id="chapter-5-android-and-kotlin"></a>

### android/nowinandroid

<a id="android-nowinandroid"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/android/nowinandroid |
| Status | Referenced |
| What it is | A reference Android app built with Kotlin and Jetpack Compose, demonstrating a modular architecture and modern Android practices. |
| What to adopt | The modularization and feature-module structure, Compose usage, and testing approach. |
| Caution | Do not copy the architecture blindly; adapt module boundaries to the app's scale. |

### android/compose-samples

<a id="android-compose-samples"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/android/compose-samples |
| Status | Referenced |
| What it is | Official Jetpack Compose samples. |
| What to adopt | Compose patterns and state handling. |
| Caution | Check sample versions against your Compose version. |

### android/architecture-samples

<a id="android-architecture-samples"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/android/architecture-samples |
| Status | Referenced |
| What it is | Samples demonstrating Android architecture patterns. |
| What to adopt | UI, domain, and data separation. |
| Caution | Adapt to the product's complexity. |

### android/sunflower

<a id="android-sunflower"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/android/sunflower |
| Status | Referenced |
| What it is | A gardening app demonstrating Android architecture and Compose. |
| What to adopt | End-to-end app structure. |
| Caution | Use as a learning reference, not a template. |

### JetBrains/compose-multiplatform

<a id="jetbrains-compose-multiplatform"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/JetBrains/compose-multiplatform |
| Status | Referenced |
| What it is | Compose for multiple platforms. |
| What to adopt | Shared UI across platforms. |
| Caution | Evaluate platform parity and maturity. |

### Kotlin/kotlinx.coroutines

<a id="kotlin-kotlinx-coroutines"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/Kotlin/kotlinx.coroutines |
| Status | Referenced |
| What it is | Kotlin coroutines and Flow. |
| What to adopt | Structured concurrency and reactive streams. |
| Caution | Handle cancellation and dispatchers explicitly. |

### square/okhttp

<a id="square-okhttp"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/square/okhttp |
| Status | Referenced |
| What it is | An HTTP client for Android and Java. |
| What to adopt | Networking, interceptors, and caching. |
| Caution | Configure timeouts and logging carefully. |

### square/retrofit

<a id="square-retrofit"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/square/retrofit |
| Status | Referenced |
| What it is | A type-safe HTTP client for Android and Java. |
| What to adopt | Declarative API definitions. |
| Caution | Validate serialization and error handling. |

### coil-kt/coil

<a id="coil-kt-coil"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/coil-kt/coil |
| Status | Referenced |
| What it is | An image loading library for Android and Compose. |
| What to adopt | Image loading and caching. |
| Caution | Handle placeholders and errors. |

### InsertKoinIO/koin

<a id="insertkoinio-koin"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/InsertKoinIO/koin |
| Status | Referenced |
| What it is | A pragmatic dependency injection framework for Kotlin. |
| What to adopt | Lightweight DI. |
| Caution | Keep scopes explicit. |

### google/dagger

<a id="google-dagger"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/google/dagger |
| Status | Referenced |
| What it is | A compile-time dependency injection framework for Java and Kotlin. |
| What to adopt | Strict DI graphs. |
| Caution | Prefer Hilt for Android apps. |

### mobile-dev-inc/maestro

<a id="mobile-dev-inc-maestro"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/mobile-dev-inc/maestro |
| Status | Referenced |
| What it is | A mobile UI testing framework. |
| What to adopt | End-to-end mobile flows. |
| Caution | Keep flows stable and maintainable. |

### cashapp/paparazzi

<a id="cashapp-paparazzi"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/cashapp/paparazzi |
| Status | Referenced |
| What it is | A library for snapshot testing Android UI. |
| What to adopt | Visual regression testing. |
| Caution | Review snapshot diffs carefully. |

### robolectric/robolectric

<a id="robolectric-robolectric"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/robolectric/robolectric |
| Status | Referenced |
| What it is | A framework for running Android tests on the JVM. |
| What to adopt | Fast unit tests with Android APIs. |
| Caution | Do not use it as a substitute for instrumented tests. |

## Chapter 6: Frontend

<a id="chapter-6-frontend"></a>

### vercel/next.js

<a id="vercel-next-js"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/vercel/next.js |
| Status | Referenced |
| What it is | The React framework with the App Router, server components, and deployment features. |
| What to adopt | Server-first rendering and routing. |
| Caution | Caching defaults and APIs change; verify the version. |

### vitejs/vite

<a id="vitejs-vite"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/vitejs/vite |
| Status | Referenced |
| What it is | A frontend build tool with a fast development server. |
| What to adopt | Build and dev experience. |
| Caution | Evaluate plugin compatibility. |

### facebook/react

<a id="facebook-react"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/facebook/react |
| Status | Referenced |
| What it is | The React library. |
| What to adopt | Component model and hooks. |
| Caution | Follow current React documentation for concurrent features. |

### vuejs/core

<a id="vuejs-core"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/vuejs/core |
| Status | Referenced |
| What it is | The Vue.js framework. |
| What to adopt | Reactive component model. |
| Caution | Verify version and ecosystem compatibility. |

### sveltejs/kit

<a id="sveltejs-kit"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/sveltejs/kit |
| Status | Referenced |
| What it is | A framework for Svelte applications. |
| What to adopt | Compiler-based reactivity. |
| Caution | Evaluate ecosystem maturity. |

### tailwindlabs/tailwindcss

<a id="tailwindlabs-tailwindcss"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/tailwindlabs/tailwindcss |
| Status | Referenced |
| What it is | A utility-first CSS framework. |
| What to adopt | Design tokens and utility composition. |
| Caution | Configure a theme and build components. |

### remix-run/react-router

<a id="remix-run-react-router"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/remix-run/react-router |
| Status | Referenced |
| What it is | A routing library for React. |
| What to adopt | Data loading and navigation. |
| Caution | Verify the current data-loading API. |

### microsoft/fluentui

<a id="microsoft-fluentui"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/microsoft/fluentui |
| Status | Referenced |
| What it is | Microsoft's Fluent UI component libraries. |
| What to adopt | Enterprise components and theming. |
| Caution | Evaluate bundle size and customization. |

### TanStack/query

<a id="tanstack-query"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/TanStack/query |
| Status | Inspected |
| What it is | An asynchronous state management library for fetching, caching, synchronizing, and updating server state. |
| What to adopt | Server-state caching and mutation patterns. |
| Caution | Configure query keys and invalidation deliberately. |

### TanStack/router

<a id="tanstack-router"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/TanStack/router |
| Status | Referenced |
| What it is | A type-safe router for React. |
| What to adopt | Typed routing and data loading. |
| Caution | Verify the current API. |

### pmndrs/zustand

<a id="pmndrs-zustand"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/pmndrs/zustand |
| Status | Referenced |
| What it is | A small state management library for React. |
| What to adopt | Simple client state. |
| Caution | Do not put server state in it by hand. |

### pmndrs/react-three-fiber

<a id="pmndrs-react-three-fiber"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/pmndrs/react-three-fiber |
| Status | Referenced |
| What it is | A React renderer for Three.js. |
| What to adopt | 3D interfaces. |
| Caution | Evaluate performance and accessibility. |

## Chapter 7: Backend and APIs

<a id="chapter-7-backend-and-apis"></a>

### fastapi/fastapi

<a id="fastapi-fastapi"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/fastapi/fastapi |
| Status | Inspected |
| What it is | A Python framework for building APIs, with Pydantic models, dependency injection, async support, and automatic OpenAPI documentation. |
| What to adopt | Typed request and response models, dependency injection, and generated documentation. |
| Caution | Avoid blocking calls in async handlers; configure error handling explicitly. |

### django/django

<a id="django-django"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/django/django |
| Status | Referenced |
| What it is | A high-level Python web framework with ORM, admin, auth, and migrations. |
| What to adopt | Batteries-included web development. |
| Caution | Keep views thin and test migrations. |

### pallets/flask

<a id="pallets-flask"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/pallets/flask |
| Status | Referenced |
| What it is | A lightweight Python web framework. |
| What to adopt | Small services and APIs. |
| Caution | Structure and extensions are the team's responsibility. |

### expressjs/express

<a id="expressjs-express"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/expressjs/express |
| Status | Referenced |
| What it is | A minimal Node.js web framework. |
| What to adopt | Routing and middleware. |
| Caution | Structure and error handling are the team's responsibility. |

### nestjs/nest

<a id="nestjs-nest"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/nestjs/nest |
| Status | Referenced |
| What it is | A structured Node.js framework with modules and dependency injection. |
| What to adopt | Opinionated structure and testability. |
| Caution | Evaluate the learning curve and decorator usage. |

### honojs/hono

<a id="honojs-hono"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/honojs/hono |
| Status | Referenced |
| What it is | A lightweight web framework for edge and Node.js environments. |
| What to adopt | Small, fast services. |
| Caution | Verify middleware and runtime support. |

### laravel/laravel

<a id="laravel-laravel"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/laravel/laravel |
| Status | Referenced |
| What it is | A PHP web framework with ORM, routing, and testing. |
| What to adopt | Full-stack PHP applications. |
| Caution | Follow framework conventions and security defaults. |

### symfony/symfony

<a id="symfony-symfony"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/symfony/symfony |
| Status | Referenced |
| What it is | A PHP framework of reusable components. |
| What to adopt | Enterprise PHP applications. |
| Caution | Evaluate the component set you need. |

### golang/go

<a id="golang-go"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/golang/go |
| Status | Referenced |
| What it is | The Go programming language. |
| What to adopt | Simple, concurrent services. |
| Caution | Handle errors and goroutine ownership explicitly. |

### tokio-rs/axum

<a id="tokio-rs-axum"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/tokio-rs/axum |
| Status | Referenced |
| What it is | A Rust web framework built on Tokio. |
| What to adopt | High-performance services. |
| Caution | Rust's learning curve and ecosystem must fit the team. |

### grpc/grpc

<a id="grpc-grpc"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/grpc/grpc |
| Status | Referenced |
| What it is | A high-performance RPC framework. |
| What to adopt | Typed service communication. |
| Caution | Use for internal contracts where it fits. |

### OAI/OpenAPI-Specification

<a id="oai-openapi-specification"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/OAI/OpenAPI-Specification |
| Status | Referenced |
| What it is | The OpenAPI Specification. |
| What to adopt | API contracts and documentation. |
| Caution | Version the spec deliberately. |

## Chapter 8: Testing and code quality

<a id="chapter-8-testing-and-code-quality"></a>

### microsoft/playwright

<a id="microsoft-playwright"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/microsoft/playwright |
| Status | Inspected |
| What it is | A framework for cross-browser end-to-end testing and automation across Chromium, Firefox, and WebKit. |
| What to adopt | Reliable end-to-end tests and cross-browser verification. |
| Caution | Keep end-to-end tests focused on critical journeys. |

### vitest-dev/vitest

<a id="vitest-dev-vitest"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/vitest-dev/vitest |
| Status | Referenced |
| What it is | A fast test runner for JavaScript and TypeScript. |
| What to adopt | Unit and component tests. |
| Caution | Configure the environment to match the runtime. |

### cypress-io/cypress

<a id="cypress-io-cypress"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/cypress-io/cypress |
| Status | Referenced |
| What it is | An end-to-end testing framework for web applications. |
| What to adopt | Interactive debugging and E2E tests. |
| Caution | Evaluate flakiness and cross-browser coverage. |

### testing-library/react-testing-library

<a id="testing-library-react-testing-library"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/testing-library/react-testing-library |
| Status | Referenced |
| What it is | A testing library for React that emphasizes user-visible behavior. |
| What to adopt | Behavior-focused component tests. |
| Caution | Avoid implementation-detail queries. |

### junit-team/junit5

<a id="junit-team-junit5"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/junit-team/junit5 |
| Status | Referenced |
| What it is | The JUnit 5 testing framework for Java and Kotlin. |
| What to adopt | Unit and integration tests. |
| Caution | Use parameterized tests for edge cases. |

### mockk/mockk

<a id="mockk-mockk"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/mockk/mockk |
| Status | Referenced |
| What it is | A mocking library for Kotlin. |
| What to adopt | Kotlin-friendly test doubles. |
| Caution | Prefer fakes at boundaries where practical. |

### kotest/kotest

<a id="kotest-kotest"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/kotest/kotest |
| Status | Referenced |
| What it is | A flexible testing framework for Kotlin. |
| What to adopt | Property testing and assertions. |
| Caution | Evaluate team familiarity. |

### pytest-dev/pytest

<a id="pytest-dev-pytest"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/pytest-dev/pytest |
| Status | Referenced |
| What it is | A Python testing framework. |
| What to adopt | Fixtures, parametrization, and plugins. |
| Caution | Keep tests independent and fast. |

### google/googletest

<a id="google-googletest"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/google/googletest |
| Status | Referenced |
| What it is | A C++ testing framework. |
| What to adopt | Unit and integration tests. |
| Caution | Use the version appropriate to your toolchain. |

### prettier/prettier

<a id="prettier-prettier"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/prettier/prettier |
| Status | Referenced |
| What it is | An opinionated code formatter. |
| What to adopt | Consistent formatting. |
| Caution | Automate it and stop debating style. |

### eslint/eslint

<a id="eslint-eslint"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/eslint/eslint |
| Status | Referenced |
| What it is | A configurable JavaScript and TypeScript linter. |
| What to adopt | Static analysis and code quality rules. |
| Caution | Enable type-aware rules where useful. |

### biomejs/biome

<a id="biomejs-biome"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/biomejs/biome |
| Status | Referenced |
| What it is | A fast formatter and linter for web languages. |
| What to adopt | Unified formatting and linting. |
| Caution | Evaluate rule coverage and migration effort. |

## Chapter 9: Security

<a id="chapter-9-security"></a>

### OWASP/CheatSheetSeries

<a id="owasp-cheatsheetseries"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/OWASP/CheatSheetSeries |
| Status | Inspected |
| What it is | A collection of concise, community-maintained cheat sheets on specific application security topics, with indexes connecting to ASVS, MASVS, and the OWASP Top 10. |
| What to adopt | Practical, topic-specific security guidance for implementation and review. |
| Caution | Use the current published sheets; do not treat a cheat sheet as a complete threat model. |

### OWASP/ASVS

<a id="owasp-asvs"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/OWASP/ASVS |
| Status | Inspected |
| What it is | The Application Security Verification Standard, a framework of security requirements for designing, developing, and testing web applications and services; the latest stable version is 5.0.0 (May 2025). |
| What to adopt | A requirements checklist for verification and a shared vocabulary for security acceptance. |
| Caution | Select the level appropriate to the application; do not claim compliance without evidence. |

### OWASP/Top10

<a id="owasp-top10"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/OWASP/Top10 |
| Status | Referenced |
| What it is | The OWASP Top 10 awareness document for common web application security risks. |
| What to adopt | Awareness and prioritization. |
| Caution | It is not a complete standard; use ASVS for verification. |

### OWASP/NodeGoat

<a id="owasp-nodegoat"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/OWASP/NodeGoat |
| Status | Referenced |
| What it is | An intentionally vulnerable Node.js application for security training. |
| What to adopt | Learning and demonstration. |
| Caution | Never deploy it to a public or production environment. |

### OWASP/juice-shop

<a id="owasp-juice-shop"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/OWASP/juice-shop |
| Status | Referenced |
| What it is | An intentionally vulnerable web application for security training. |
| What to adopt | Learning and capture-the-flag exercises. |
| Caution | Isolate it from production and real data. |

### semgrep/semgrep

<a id="semgrep-semgrep"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/semgrep/semgrep |
| Status | Referenced |
| What it is | A static analysis tool that supports custom rules resembling code patterns. |
| What to adopt | Custom security and quality rules in CI. |
| Caution | Write and test rules; tune false positives. |

### google/osv-scanner

<a id="google-osv-scanner"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/google/osv-scanner |
| Status | Referenced |
| What it is | A vulnerability scanner that uses the Open Source Vulnerability database. |
| What to adopt | Dependency vulnerability scanning. |
| Caution | Integrate findings into the remediation process. |

### gitleaks/gitleaks

<a id="gitleaks-gitleaks"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/gitleaks/gitleaks |
| Status | Inspected |
| What it is | A tool for detecting secrets such as passwords, API keys, and tokens in git repositories, files, and stdin. |
| What to adopt | Secret scanning in CI and pre-commit hooks. |
| Caution | The project notes it is feature-complete with security patches only; evaluate maintained alternatives and rotate any leaked secret immediately. |

### aquasecurity/trivy

<a id="aquasecurity-trivy"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/aquasecurity/trivy |
| Status | Inspected |
| What it is | A scanner for vulnerabilities, misconfigurations, secrets, and SBOM across containers, Kubernetes, code repositories, and clouds. |
| What to adopt | Image, repository, and infrastructure scanning. |
| Caution | Pin a trusted version and verify supply-chain integrity before CI use. |

### trufflesecurity/trufflehog

<a id="trufflesecurity-trufflehog"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/trufflesecurity/trufflehog |
| Status | Referenced |
| What it is | A tool for finding secrets in git history and other sources. |
| What to adopt | Secret scanning across history. |
| Caution | Rotate any discovered secret; removal from the current tree is insufficient. |

## Chapter 10: AI, LLM, and machine learning

<a id="chapter-10-ai-llm-and-machine-learning"></a>

### huggingface/transformers

<a id="huggingface-transformers"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/huggingface/transformers |
| Status | Referenced |
| What it is | A library of pretrained transformer models and tooling. |
| What to adopt | Model access and fine-tuning. |
| Caution | Evaluate model licenses and compute requirements. |

### ggml-org/llama.cpp

<a id="ggml-org-llama-cpp"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/ggml-org/llama.cpp |
| Status | Referenced |
| What it is | A C/C++ implementation for running large language models on local hardware. |
| What to adopt | Local inference and quantization. |
| Caution | Evaluate hardware and model compatibility. |

### ollama/ollama

<a id="ollama-ollama"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/ollama/ollama |
| Status | Referenced |
| What it is | A tool for running and managing large language models locally. |
| What to adopt | Local model development. |
| Caution | Evaluate security and network exposure. |

### pytorch/pytorch

<a id="pytorch-pytorch"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/pytorch/pytorch |
| Status | Referenced |
| What it is | A deep learning framework. |
| What to adopt | Model training and research. |
| Caution | Require explicit device and memory management. |

### vllm-project/vllm

<a id="vllm-project-vllm"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/vllm-project/vllm |
| Status | Inspected |
| What it is | A high-throughput and memory-efficient inference and serving engine for LLMs, associated with PagedAttention and continuous batching. |
| What to adopt | Production inference serving and throughput optimization. |
| Caution | Benchmark on your own hardware and workload; do not assume published throughput. |

### mlc-ai/mlc-llm

<a id="mlc-ai-mlc-llm"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/mlc-ai/mlc-llm |
| Status | Referenced |
| What it is | A machine learning compiler and runtime for LLM deployment. |
| What to adopt | Cross-platform LLM deployment. |
| Caution | Evaluate platform support and maturity. |

### karpathy/nanoGPT

<a id="karpathy-nanogpt"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/karpathy/nanoGPT |
| Status | Referenced |
| What it is | A minimal implementation of GPT training. |
| What to adopt | Learning and experimentation. |
| Caution | Not a production serving solution. |

### karpathy/micrograd

<a id="karpathy-micrograd"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/karpathy/micrograd |
| Status | Referenced |
| What it is | A tiny autograd engine for learning. |
| What to adopt | Understanding backpropagation. |
| Caution | Educational; not for production. |

### karpathy/llm.c

<a id="karpathy-llm-c"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/karpathy/llm.c |
| Status | Referenced |
| What it is | A C implementation for training LLMs. |
| What to adopt | Performance-oriented training experiments. |
| Caution | Requires expertise and hardware. |

### langchain-ai/langchain

<a id="langchain-ai-langchain"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/langchain-ai/langchain |
| Status | Referenced |
| What it is | A framework for building LLM applications with integrations and abstractions. |
| What to adopt | Orchestration and integrations. |
| Caution | Abstractions can obscure behavior; instrument and test carefully. |

### run-llama/llama_index

<a id="run-llama-llama-index"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/run-llama/llama_index |
| Status | Referenced |
| What it is | A framework for data-connected LLM applications, including retrieval. |
| What to adopt | RAG and indexing. |
| Caution | Evaluate retrieval quality separately from generation. |

### deepset-ai/haystack

<a id="deepset-ai-haystack"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/deepset-ai/haystack |
| Status | Referenced |
| What it is | A framework for building LLM pipelines. |
| What to adopt | Retrieval and pipeline composition. |
| Caution | Test end-to-end quality, not only components. |

### crewAIInc/crewAI

<a id="crewaiinc-crewai"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/crewAIInc/crewAI |
| Status | Referenced |
| What it is | A framework for multi-agent orchestration. |
| What to adopt | Agent role composition. |
| Caution | Bound tools and add human oversight. |

### microsoft/autogen

<a id="microsoft-autogen"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/microsoft/autogen |
| Status | Referenced |
| What it is | A framework for multi-agent applications. |
| What to adopt | Agent conversation and tool use. |
| Caution | Evaluate safety and observability. |

### All-Hands-AI/OpenHands

<a id="all-hands-ai-openhands"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/All-Hands-AI/OpenHands |
| Status | Referenced |
| What it is | An open-source agent platform for software engineering tasks. |
| What to adopt | Agent task automation. |
| Caution | Run in isolated environments with review. |

### SWE-agent/SWE-agent

<a id="swe-agent-swe-agent"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/SWE-agent/SWE-agent |
| Status | Referenced |
| What it is | A research agent for software engineering tasks. |
| What to adopt | Agentic issue resolution. |
| Caution | Evaluate on real tasks and sandbox execution. |

### continuedev/continue

<a id="continuedev-continue"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/continuedev/continue |
| Status | Referenced |
| What it is | An open-source AI code assistant. |
| What to adopt | IDE integration and code assistance. |
| Caution | Review code suggestions before merging. |

### Aider-AI/aider

<a id="aider-ai-aider"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/Aider-AI/Aider |
| Status | Referenced |
| What it is | A terminal-based AI pair programmer. |
| What to adopt | Git-aware code editing. |
| Caution | Review diffs and tests before committing. |

## Chapter 11: Databases and storage

<a id="chapter-11-databases-and-storage"></a>

### postgres/postgres

<a id="postgres-postgres"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/postgres/postgres |
| Status | Referenced |
| What it is | The PostgreSQL database. |
| What to adopt | Relational storage and advanced querying. |
| Caution | Tune configuration and monitor query plans. |

### sqlite/sqlite

<a id="sqlite-sqlite"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/sqlite/sqlite |
| Status | Referenced |
| What it is | A lightweight embedded database. |
| What to adopt | Local and embedded storage. |
| Caution | Evaluate concurrency and scale limits. |

### redis/redis

<a id="redis-redis"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/redis/redis |
| Status | Referenced |
| What it is | An in-memory data store and cache. |
| What to adopt | Caching, queues, and ephemeral state. |
| Caution | Define eviction and persistence policies. |

### mongodb/mongo

<a id="mongodb-mongo"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/mongodb/mongo |
| Status | Referenced |
| What it is | A document database. |
| What to adopt | Flexible document storage. |
| Caution | Model schemas deliberately despite flexibility. |

### prisma/prisma

<a id="prisma-prisma"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/prisma/prisma |
| Status | Referenced |
| What it is | A TypeScript ORM with a schema language and migrations. |
| What to adopt | Typed database access. |
| Caution | Evaluate query performance and migration tooling. |

### drizzle-team/drizzle-orm

<a id="drizzle-team-drizzle-orm"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/drizzle-team/drizzle-orm |
| Status | Referenced |
| What it is | A TypeScript ORM with a SQL-like query API. |
| What to adopt | Lightweight typed queries. |
| Caution | Verify migration and relation support. |

### qdrant/qdrant

<a id="qdrant-qdrant"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/qdrant/qdrant |
| Status | Referenced |
| What it is | A vector database. |
| What to adopt | Semantic search and RAG. |
| Caution | Tune indexes and filtering. |

### chroma-core/chroma

<a id="chroma-core-chroma"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/chroma-core/chroma |
| Status | Referenced |
| What it is | An embedding database. |
| What to adopt | Prototyping and RAG. |
| Caution | Evaluate operational maturity for production. |

### milvus-io/milvus

<a id="milvus-io-milvus"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/milvus-io/milvus |
| Status | Referenced |
| What it is | A vector database for large-scale similarity search. |
| What to adopt | Large-scale retrieval. |
| Caution | Evaluate operational complexity. |

### pgvector/pgvector

<a id="pgvector-pgvector"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/pgvector/pgvector |
| Status | Referenced |
| What it is | A PostgreSQL extension for vector similarity search. |
| What to adopt | RAG inside an existing relational database. |
| Caution | Tune indexes and measure recall. |

## Chapter 12: DevOps and architecture

<a id="chapter-12-devops-and-architecture"></a>

### donnemartin/system-design-primer

<a id="donnemartin-system-design-primer"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/donnemartin/system-design-primer |
| Status | Inspected |
| What it is | A collection of system design topics, trade-offs, and resources, including Anki flashcards. |
| What to adopt | A structured starting point for system design study. |
| Caution | It is educational, not a design document; apply the trade-offs to your context. |

### docker/compose

<a id="docker-compose"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/docker/compose |
| Status | Referenced |
| What it is | A tool for defining and running multi-container applications. |
| What to adopt | Local development and simple deployments. |
| Caution | Do not treat Compose as a production orchestrator without evaluation. |

### kubernetes/kubernetes

<a id="kubernetes-kubernetes"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/kubernetes/kubernetes |
| Status | Referenced |
| What it is | A container orchestration platform. |
| What to adopt | Scaling, scheduling, and service management. |
| Caution | Operational complexity is significant; adopt deliberately. |

### hashicorp/terraform

<a id="hashicorp-terraform"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/hashicorp/terraform |
| Status | Referenced |
| What it is | An infrastructure as code tool. |
| What to adopt | Reproducible cloud infrastructure. |
| Caution | Use remote state with locking and review plans. |

### ansible/ansible

<a id="ansible-ansible"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/ansible/ansible |
| Status | Referenced |
| What it is | An automation and configuration management tool. |
| What to adopt | Provisioning and configuration. |
| Caution | Prefer immutable infrastructure where practical. |

### prometheus/prometheus

<a id="prometheus-prometheus"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/prometheus/prometheus |
| Status | Referenced |
| What it is | A monitoring and alerting toolkit. |
| What to adopt | Metrics and alerting. |
| Caution | Define useful metrics and alert thresholds. |

### grafana/grafana

<a id="grafana-grafana"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/grafana/grafana |
| Status | Referenced |
| What it is | A visualization and dashboarding platform. |
| What to adopt | Operational dashboards. |
| Caution | Keep dashboards focused on decisions. |

### getsentry/sentry

<a id="getsentry-sentry"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/getsentry/sentry |
| Status | Referenced |
| What it is | An error tracking and monitoring platform. |
| What to adopt | Crash and exception reporting. |
| Caution | Scrub sensitive data and manage alert noise. |

### open-telemetry/opentelemetry-collector

<a id="open-telemetry-opentelemetry-collector"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/open-telemetry/opentelemetry-collector |
| Status | Inspected |
| What it is | A vendor-agnostic way to receive, process, and export telemetry data. |
| What to adopt | A unified telemetry pipeline. |
| Caution | Configure sampling and sensitive-data scrubbing deliberately. |

### actions/runner

<a id="actions-runner"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/actions/runner |
| Status | Referenced |
| What it is | The runner for GitHub Actions. |
| What to adopt | Self-hosted and cloud CI execution. |
| Caution | Secure self-hosted runners and isolate untrusted code. |

## Chapter 13: Engineering and documentation

<a id="chapter-13-engineering-and-documentation"></a>

### google/eng-practices

<a id="google-eng-practices"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/google/eng-practices |
| Status | Inspected |
| What it is | Google's engineering practices documentation, including the Code Reviewer's Guide and the Change Author's Guide. |
| What to adopt | Code review standards, code health, and the author's responsibilities. |
| Caution | Adapt the practices to your organization's scale; do not copy policies verbatim. |

### google/styleguide

<a id="google-styleguide"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/google/styleguide |
| Status | Referenced |
| What it is | Style guides for several programming languages. |
| What to adopt | Consistency in large codebases. |
| Caution | Adapt to your language and team conventions. |

### codecrafters-io/build-your-own-x

<a id="codecrafters-io-build-your-own-x"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/codecrafters-io/build-your-own-x |
| Status | Referenced |
| What it is | Tutorials for building software from scratch. |
| What to adopt | Learning by implementation. |
| Caution | Educational; do not copy production code from tutorials. |

### public-apis/public-apis

<a id="public-apis-public-apis"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/public-apis/public-apis |
| Status | Referenced |
| What it is | A collective list of free public APIs. |
| What to adopt | Discovery of external services. |
| Caution | Verify terms, rate limits, and reliability before depending on an API. |

### sindresorhus/awesome

<a id="sindresorhus-awesome"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/sindresorhus/awesome |
| Status | Referenced |
| What it is | A curated list of awesome lists. |
| What to adopt | Discovery. |
| Caution | Verify quality and maintenance of linked projects. |

### freeCodeCamp/freeCodeCamp

<a id="freecodecamp-freecodecamp"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/freeCodeCamp/freeCodeCamp |
| Status | Referenced |
| What it is | A learning platform and curriculum. |
| What to adopt | Structured learning. |
| Caution | Use for learning, not as a project template. |

### readthedocs/sphinx

<a id="readthedocs-sphinx"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/readthedocs/sphinx |
| Status | Referenced |
| What it is | A documentation generator for Python projects. |
| What to adopt | Technical documentation. |
| Caution | Keep docs buildable and current. |

### mkdocs/mkdocs

<a id="mkdocs-mkdocs"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/mkdocs/mkdocs |
| Status | Referenced |
| What it is | A static site generator for project documentation. |
| What to adopt | Project documentation sites. |
| Caution | Organize content by task. |

### rust-lang/rust

<a id="rust-lang-rust"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/rust-lang/rust |
| Status | Referenced |
| What it is | The Rust programming language. |
| What to adopt | Systems programming with memory safety. |
| Caution | Evaluate team expertise and compile times. |

### microsoft/TypeScript

<a id="microsoft-typescript"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/microsoft/TypeScript |
| Status | Referenced |
| What it is | The TypeScript language and compiler. |
| What to adopt | Typed JavaScript at scale. |
| Caution | Enable strict settings and model the domain. |

## Chapter 14: Repository list and verification status

<a id="chapter-14-repository-list-and-verification-status"></a>

| Repository | Status | Category |
| --- | --- | --- |
| obra/superpowers | Inspected | Agent skills and workflows |
| anthropics/skills | Inspected | Agent skills and workflows |
| nextlevelbuilder/ui-ux-pro-max-skill | Referenced | Agent skills and workflows |
| Leonxlnx/taste-skill | Inspected | Agent skills and workflows |
| heydamir/unslop | Inspected | Agent skills and workflows |
| pbakaus/impeccable | Inspected | Agent skills and workflows |
| emilkowalski/skills | Linked | Agent skills and workflows |
| ibelick/ui-skills | Linked | Agent skills and workflows |
| jakubkrehel/skills | Linked | Agent skills and workflows |
| nutlope/hallmark | Linked | Agent skills and workflows |
| wshobson/agents | Linked | Agent skills and workflows |
| VoltAgent/awesome-agent-skills | Linked | Agent skills and workflows |
| whatif-dev/skills-awesome-agent-skills | Linked | Agent skills and workflows |
| gptnius/skills-library | Linked | Agent skills and workflows |
| github/awesome-copilot | Linked | Agent skills and workflows |
| shadcn-ui/ui | Inspected | UI, UX, and design |
| radix-ui/primitives | Referenced | UI, UX, and design |
| mui/material-ui | Referenced | UI, UX, and design |
| chakra-ui/chakra-ui | Referenced | UI, UX, and design |
| tailwindlabs/headlessui | Referenced | UI, UX, and design |
| motiondivision/motion | Referenced | UI, UX, and design |
| greensock/GSAP | Referenced | UI, UX, and design |
| airbnb/lottie-web | Referenced | UI, UX, and design |
| lucide-icons/lucide | Referenced | UI, UX, and design |
| mermaid-js/mermaid | Referenced | UI, UX, and design |
| ant-design/ant-design | Referenced | UI, UX, and design |
| eBay/nice-modal-react | Referenced | UI, UX, and design |
| formkit/auto-animate | Referenced | UI, UX, and design |
| storybookjs/storybook | Referenced | UI, UX, and design |
| openpencil/openpencil | Linked | UI, UX, and design |
| android/nowinandroid | Referenced | Android and Kotlin |
| android/compose-samples | Referenced | Android and Kotlin |
| android/architecture-samples | Referenced | Android and Kotlin |
| android/sunflower | Referenced | Android and Kotlin |
| JetBrains/compose-multiplatform | Referenced | Android and Kotlin |
| Kotlin/kotlinx.coroutines | Referenced | Android and Kotlin |
| square/okhttp | Referenced | Android and Kotlin |
| square/retrofit | Referenced | Android and Kotlin |
| coil-kt/coil | Referenced | Android and Kotlin |
| InsertKoinIO/koin | Referenced | Android and Kotlin |
| google/dagger | Referenced | Android and Kotlin |
| mobile-dev-inc/maestro | Referenced | Android and Kotlin |
| cashapp/paparazzi | Referenced | Android and Kotlin |
| robolectric/robolectric | Referenced | Android and Kotlin |
| vercel/next.js | Referenced | Frontend |
| vitejs/vite | Referenced | Frontend |
| facebook/react | Referenced | Frontend |
| vuejs/core | Referenced | Frontend |
| sveltejs/kit | Referenced | Frontend |
| tailwindlabs/tailwindcss | Referenced | Frontend |
| remix-run/react-router | Referenced | Frontend |
| microsoft/fluentui | Referenced | Frontend |
| TanStack/query | Inspected | Frontend |
| TanStack/router | Referenced | Frontend |
| pmndrs/zustand | Referenced | Frontend |
| pmndrs/react-three-fiber | Referenced | Frontend |
| fastapi/fastapi | Inspected | Backend and APIs |
| django/django | Referenced | Backend and APIs |
| pallets/flask | Referenced | Backend and APIs |
| expressjs/express | Referenced | Backend and APIs |
| nestjs/nest | Referenced | Backend and APIs |
| honojs/hono | Referenced | Backend and APIs |
| laravel/laravel | Referenced | Backend and APIs |
| symfony/symfony | Referenced | Backend and APIs |
| golang/go | Referenced | Backend and APIs |
| tokio-rs/axum | Referenced | Backend and APIs |
| grpc/grpc | Referenced | Backend and APIs |
| OAI/OpenAPI-Specification | Referenced | Backend and APIs |
| microsoft/playwright | Inspected | Testing and code quality |
| vitest-dev/vitest | Referenced | Testing and code quality |
| cypress-io/cypress | Referenced | Testing and code quality |
| testing-library/react-testing-library | Referenced | Testing and code quality |
| junit-team/junit5 | Referenced | Testing and code quality |
| mockk/mockk | Referenced | Testing and code quality |
| kotest/kotest | Referenced | Testing and code quality |
| pytest-dev/pytest | Referenced | Testing and code quality |
| google/googletest | Referenced | Testing and code quality |
| prettier/prettier | Referenced | Testing and code quality |
| eslint/eslint | Referenced | Testing and code quality |
| biomejs/biome | Referenced | Testing and code quality |
| OWASP/CheatSheetSeries | Inspected | Security |
| OWASP/ASVS | Inspected | Security |
| OWASP/Top10 | Referenced | Security |
| OWASP/NodeGoat | Referenced | Security |
| OWASP/juice-shop | Referenced | Security |
| semgrep/semgrep | Referenced | Security |
| google/osv-scanner | Referenced | Security |
| gitleaks/gitleaks | Inspected | Security |
| aquasecurity/trivy | Inspected | Security |
| trufflesecurity/trufflehog | Referenced | Security |
| huggingface/transformers | Referenced | AI, LLM, and machine learning |
| ggml-org/llama.cpp | Referenced | AI, LLM, and machine learning |
| ollama/ollama | Referenced | AI, LLM, and machine learning |
| pytorch/pytorch | Referenced | AI, LLM, and machine learning |
| vllm-project/vllm | Inspected | AI, LLM, and machine learning |
| mlc-ai/mlc-llm | Referenced | AI, LLM, and machine learning |
| karpathy/nanoGPT | Referenced | AI, LLM, and machine learning |
| karpathy/micrograd | Referenced | AI, LLM, and machine learning |
| karpathy/llm.c | Referenced | AI, LLM, and machine learning |
| langchain-ai/langchain | Referenced | AI, LLM, and machine learning |
| run-llama/llama_index | Referenced | AI, LLM, and machine learning |
| deepset-ai/haystack | Referenced | AI, LLM, and machine learning |
| crewAIInc/crewAI | Referenced | AI, LLM, and machine learning |
| microsoft/autogen | Referenced | AI, LLM, and machine learning |
| All-Hands-AI/OpenHands | Referenced | AI, LLM, and machine learning |
| SWE-agent/SWE-agent | Referenced | AI, LLM, and machine learning |
| continuedev/continue | Referenced | AI, LLM, and machine learning |
| Aider-AI/aider | Referenced | AI, LLM, and machine learning |
| postgres/postgres | Referenced | Databases and storage |
| sqlite/sqlite | Referenced | Databases and storage |
| redis/redis | Referenced | Databases and storage |
| mongodb/mongo | Referenced | Databases and storage |
| prisma/prisma | Referenced | Databases and storage |
| drizzle-team/drizzle-orm | Referenced | Databases and storage |
| qdrant/qdrant | Referenced | Databases and storage |
| chroma-core/chroma | Referenced | Databases and storage |
| milvus-io/milvus | Referenced | Databases and storage |
| pgvector/pgvector | Referenced | Databases and storage |
| donnemartin/system-design-primer | Inspected | DevOps and architecture |
| docker/compose | Referenced | DevOps and architecture |
| kubernetes/kubernetes | Referenced | DevOps and architecture |
| hashicorp/terraform | Referenced | DevOps and architecture |
| ansible/ansible | Referenced | DevOps and architecture |
| prometheus/prometheus | Referenced | DevOps and architecture |
| grafana/grafana | Referenced | DevOps and architecture |
| getsentry/sentry | Referenced | DevOps and architecture |
| open-telemetry/opentelemetry-collector | Inspected | DevOps and architecture |
| actions/runner | Referenced | DevOps and architecture |
| google/eng-practices | Inspected | Engineering and documentation |
| google/styleguide | Referenced | Engineering and documentation |
| codecrafters-io/build-your-own-x | Referenced | Engineering and documentation |
| public-apis/public-apis | Referenced | Engineering and documentation |
| sindresorhus/awesome | Referenced | Engineering and documentation |
| freeCodeCamp/freeCodeCamp | Referenced | Engineering and documentation |
| readthedocs/sphinx | Referenced | Engineering and documentation |
| mkdocs/mkdocs | Referenced | Engineering and documentation |
| rust-lang/rust | Referenced | Engineering and documentation |
| microsoft/TypeScript | Referenced | Engineering and documentation |

**Limitations of this research.** The research was conducted through public search results and repository metadata. It did not clone and execute every repository, audit every license file, or verify every feature claim. Treat the notes as a map for further inspection, not as a substitute for your own review.
