# Web & UI Ecosystem Repository Notes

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
