# Collestro Web Sources: Frontend Framework Repositories

This file is a deep reference on twelve frontend repositories (frameworks, build
tools, styling, routing, data, state, rendering, and the TypeScript language)
curated for the Collestro web knowledge base. Each repo was fetched live from
GitHub during this task; the notes below separate what the fetched files
actually say from standard public engineering knowledge about the tool.

## Table of contents

- [1. How to read this file](#1-how-to-read-this-file)
- [2. vercel/next.js](#2-vercelnextjs)
- [3. facebook/react](#3-facebookreact)
- [4. vuejs/core](#4-vuejscore)
- [5. sveltejs/kit](#5-sveltejskit)
- [6. vitejs/vite](#6-vitejsvite)
- [7. tailwindlabs/tailwindcss](#7-tailwindlabstailwindcss)
- [8. remix-run/react-router](#8-remix-runreact-router)
- [9. TanStack/query](#9-tanstackquery)
- [10. TanStack/router](#10-tanstackrouter)
- [11. pmndrs/zustand](#11-pmndrszustand)
- [12. pmndrs/react-three-fiber](#12-pmndrsreact-three-fiber)
- [13. microsoft/TypeScript](#13-microsofttypescript)
- [14. Status table](#14-status-table)
- [15. What was not verified](#15-what-was-not-verified)

## 1. How to read this file

### 1.1 Purpose and scope

This reference exists so a Collestro web task can decide, in minutes, which
frontend tool to reach for, what conventions that tool will impose on the
code, and how to verify the result. It is descriptive, not promotional: each
section records what the repository itself communicates and then maps that
onto Collestro web quality bars.

The twelve repos are covered in the exact order they were assigned, one
numbered section each, always with the same six subsections (N.1 through N.6)
so identical questions can be answered by scanning the same slot in every
section.

### 1.2 Status legend

- FETCHED: the GitHub repository page and its README (or, where no README
  exists, equivalent root files) were retrieved over the network during this
  task on 2026-12-07. Facts marked with a provenance tag come from those
  fetched artifacts.
- UNAVAILABLE: nothing could be fetched. Such repos get a row in the status
  table and no content section at all. All twelve repos in this file are
  FETCHED; none were skipped.

### 1.3 Provenance tags

- (README): a quote or close paraphrase of the repository README fetched
  during this task. Short quotes are verbatim.
- (repo page metadata): the repository "description" and default branch, read
  from the GitHub repository page HTML fetched during this task.
- (CONTRIBUTING): the repository's contributing guide fetched during this
  task.
- (AGENTS.md): the repository's agent-facing development guide fetched during
  this task (vercel/next.js publishes one).
- (general): standard public knowledge of a well-known tool, used only in
  subsections N.3 to N.6 (patterns, laws, application guidance, verification).
  Such material is never attributed to "the repo says" and may predate or
  postdate the fetched snapshot.

### 1.4 Fetch method notes

The GitHub REST API was rate-limited (HTTP 403) for this environment's IP, so
metadata was extracted from the repository page HTML instead (default branch,
description). READMEs were fetched from raw.githubusercontent.com using the
default branch discovered from the repo page, falling back to main/master.
Two quirks mattered and are recorded here because they shape the next.js and
react-three-fiber sections:

- vercel/next.js (default branch canary) currently has no root README.md; the
  repo was still treated as FETCHED because its page, AGENTS.md, and
  contributing.md were fetched successfully.
- pmndrs/react-three-fiber names its readme `readme.md` (lowercase); the
  root README.md path is a symlink-style stub, so the crate readme was
  fetched from the master branch.

### 1.5 What is repo-derived versus general

Sections N.1 and N.2 are repo-derived only: if a claim appears there, it came
from a fetched file and carries a provenance tag. Sections N.3 to N.6 mix
standard public knowledge (annotated code examples, typical failure modes,
verification commands) with the Collestro concept mapping (server/client
state split, strict types, accessibility, performance budgets, error states).
When a claim in N.3 to N.6 repeats something the fetched files actually say,
the sentence is tagged; otherwise it should be read as community-standard
practice, not as a statement by the repository.

### 1.6 Reading order for a task

1. Scan section 14 (status table) to confirm provenance for each repo.
2. Read the target repo's N.1 and N.2 for hard facts and imposed conventions.
3. Read N.5 for the reach-for / avoid decision, then N.6 before shipping.
4. Use N.3 examples as starting points for reviews; rewrite them for the task
   at hand rather than pasting them.

## 2. vercel/next.js

> Status: FETCHED. Repo page (description "The React Framework", default
> branch canary), AGENTS.md (30.5 KB) and contributing.md (3.0 KB) fetched
> 2026-12-07. Note: canary currently has no root README.md; verified from the
> fetched repo file listing.

### 2.1 What it is (repo-derived facts only)

- (repo page metadata) GitHub describes the project as "The React Framework";
  the default branch is `canary`, not main or master.
- (fetched file listing) The canary tree has no `README.md` at the root. Root
  files include `AGENTS.md`, `REVIEW.md`, `UPGRADING.md`, `contributing.md`,
  and `license.md`, plus Cargo files and a `pnpm-workspace.yaml`.
- (AGENTS.md) "This is a pnpm monorepo containing the Next.js framework and
  related packages." Top-level layout: `packages/` (published npm packages),
  `turbopack/` (Rust bundler, git subtree), `crates/` (Rust crates for SWC
  bindings), `test/`, `examples/`, `docs/`, `scripts/`.
- (AGENTS.md) The main framework lives in `packages/next`; source in
  `packages/next/src/`. Key entry points: dev server
  `src/cli/next-dev.ts` -> `src/server/dev/next-dev-server.ts`; production
  server `src/cli/next-start.ts` -> `src/server/next-server.ts`; build
  `src/cli/next-build.ts` -> `src/build/index.ts`.
- (AGENTS.md) Other packages: `create-next-app` (CLI), `next-swc` (native
  Rust SWC bindings), `eslint-plugin-next`, `font`, `third-parties`, and
  `next-mcp` (MCP servers from App Router route handlers).
- (AGENTS.md) Compiled output goes to `packages/next/dist/`, mirroring the
  `src/` structure.
- (AGENTS.md) Turbopack is described as the default bundler for both dev and
  build; webpack remains available via explicit `--webpack` flags.
- (CONTRIBUTING) Contributions link to Vercel's "Commitment to Open Source"
  page and ask contributors to search existing PRs and issues first.

### 2.2 What it enforces

- (AGENTS.md) A README-first rule for editors: "Before editing or creating
  files in any subdirectory (e.g., `packages/*`, `crates/*`), read all
  `README.md` files in the directory path from the repo root up to and
  including the target file's directory."
- (AGENTS.md) A default agent workflow: "If you are changing Next.js source,
  start `pnpm --filter=next dev` in a separate terminal session before making
  edits", with an explicit duty to state why if skipped (docs-only,
  test-only, read-only investigation, CI-only analysis).
- (AGENTS.md) Mode-specific test scripts: `pnpm test-dev-turbo`,
  `pnpm test-dev-webpack`, `pnpm test-start-turbo`, `pnpm test-start-webpack`,
  plus `pnpm test-unit`. Test-only changes must not trigger a framework
  rebuild.
- (AGENTS.md) Fast type checking: "For type errors only: Use
  `pnpm --filter=next types` (~10s) instead of `pnpm --filter=next build`
  (~60s)."
- (AGENTS.md) "Prefer integration tests over unit tests", using the e2e,
  development, and production suites for framework features.
- (AGENTS.md) "Generating tests using `pnpm new-test` is mandatory" for new
  tests, with a non-interactive `--args` form documented for AI agents.
- (AGENTS.md) "Turbopack is the default bundler for both `next dev` and
  `next build`" and "There is no `--no-turbopack` flag."
- (CONTRIBUTING) "This repository requires verified commit signatures on
  protected branches"; unsigned commits are rejected and a `Signed-off-by`
  line alone is not enough.
- (CONTRIBUTING) "Reviewer attention is the scarcest resource the project
  has." Trivial PRs (typos, formatting, style) are "likely to be closed",
  and new features need an accepted proposal in Discussions first.

### 2.3 Patterns worth copying

Good: server components fetch and render by default; the component stays
small and the cache intent is explicit.

```tsx
// app/products/page.tsx  (server component, no "use client")
import { db } from "@/lib/db";

export const revalidate = 60;

export default async function ProductsPage() {
  const products = await db.product.findMany({ orderBy: { id: "asc" } });
  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>{p.name}</li>
      ))}
    </ul>
  );
}
```

Bad: pushing server-capable work into the browser, then compensating with
effects and loading spinners the framework could have handled.

```tsx
// BAD: server data fetched in a client component via effect
"use client";
import { useEffect, useState } from "react";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("/api/products")           // extra hop, extra error path
      .then((r) => r.json())
      .then(setProducts);            // no abort, no error state
  }, []);
  return <ul>{products.map((p) => <li key={p.id}>{p.name}</li>)}</ul>;
}
```

Notes: keep `"use client"` boundaries at the leaves (a button, a chart), not
at the page root; colocate `loading.tsx` and `error.tsx` beside each route
segment so suspense and error states are structural rather than bolted on;
prefer route handlers or server actions over a parallel "API for my own UI"
when the caller is always your own tree.

### 2.4 Laws and principles it embodies

- Server/client state split: the framework's core contract (general;
  mirrored by AGENTS.md's server-side entry points) is that data access
  starts on the server and the client receives rendered output plus the
  minimal islands that need interactivity.
- Strict types: the repo builds with TypeScript end to end and ships
  `eslint-plugin-next` and a dedicated fast type-check task (AGENTS.md).
- Performance budgets: turbopack-as-default, watch builds with per-change
  rebuilds of roughly 1-2 seconds versus ~60 second full builds, and a
  fast types task all encode the idea that feedback loops are a budget
  (AGENTS.md numbers).
- Error states: integration tests are preferred over unit tests, and test
  modes exist for development and production builds separately, because
  error behavior differs by mode (AGENTS.md).
- Reviewer economics: signed commits, closed trivial PRs, and
  proposal-before-feature rules encode "reviewer attention is the scarcest
  resource" as a project law (CONTRIBUTING).

### 2.5 How to apply it in a Collestro web task

- Reach for it when a task needs a React app with routing, server-rendered
  data, or a mix of static and dynamic content; the file conventions give
  you loading and error states for free.
- Reach for `create-next-app` rather than hand-rolling a React + bundler
  setup; the repo's own tooling (create-next-app, eslint-plugin-next) is the
  supported path.
- Do NOT reach for it when the task is a single static page, a component
  library, or an environment that forbids a Node server; a Vite SPA or
  plain React library is simpler.
- Do NOT fight the conventions: if you find yourself disabling the
  server-first defaults everywhere, pick a plain SPA instead.
- When the task mentions self-hosted or edge deployment, say so and confirm
  the runtime assumptions before choosing caching and revalidation settings.

### 2.6 Verification and common mistakes

- Verify: `next build` passes; `tsc --noEmit` (or the repo's types task) is
  clean; `eslint` with `eslint-plugin-next` reports no errors; every route
  segment with data has a visible loading and error path.
- Mistake: fetching your own route handlers from server components instead
  of calling the data layer directly; it doubles latency and error paths.
- Mistake: putting `"use client"` on a page root "to be safe", which kills
  server rendering benefits for the whole subtree.
- Mistake: treating `revalidate`/cache options as decoration; wrong values
  turn into stale-data or hammering-the-DB bugs that only appear in
  production mode.
- Mistake: assuming webpack-only config still applies; Turbopack is the
  default now, so port custom webpack plugins deliberately or drop them.


## 3. facebook/react

> Status: FETCHED. README.md (5.3 KB) and CONTRIBUTING.md from branch main,
> plus repo page metadata, fetched 2026-12-07.

### 3.1 What it is (repo-derived facts only)

- (README) "React is a JavaScript library for building user interfaces."
- (repo page metadata) GitHub describes it as "The library for web and
  native user interfaces."; default branch is `main`.
- (README) Three self-declared pillars: **Declarative** ("React makes it
  painless to create interactive UIs"), **Component-Based** ("Build
  encapsulated components that manage their own state, then compose them to
  make complex UIs"), and **Learn Once, Write Anywhere** ("We don't make
  assumptions about the rest of your technology stack").
- (README) On declarative views: they "make your code more predictable,
  simpler to understand, and easier to debug."
- (README) "React has been designed for gradual adoption from the start, and
  you can use as little or as much React as you need."
- (README) JSX is optional: "JSX is not required to use React, but it makes
  code more readable, and writing it feels like writing HTML."
- (README) React can render on the server using Node and power mobile apps
  via React Native.
- (README) Documentation lives at react.dev, with a deliberately named
  curriculum: Quick Start, Tutorial, "Thinking in React", Describing the UI,
  Adding Interactivity, Managing State, and "Escape Hatches".
- (README) React is MIT licensed; the repo links a Code of Conduct, a
  contributing guide, and a `good first issue` label for newcomers.

### 3.2 What it enforces

- (README) The component contract: components manage their own state and
  compose into complex UIs; logic lives in JavaScript rather than templates,
  so "you can easily pass rich data through your app and keep the state out
  of the DOM."
- (README) The declarative contract: you describe views per application
  state and React updates and renders "just the right components when your
  data changes."
- (README) Render-target neutrality: the same component model runs in the
  browser, on the server, and on native, which forces UI code to avoid
  assuming a DOM-only world.
- (general) Hooks rules (call hooks at the top level, same order every
  render), one-way data flow, immutable state updates, and `key`-based list
  identity are the operating rules every React codebase is held to by lint
  tooling (`eslint-plugin-react-hooks`) and the community.
- (general) The library enforces very little mechanically; the ecosystem
  (frameworks like Next.js, lint rules, TypeScript) is where React's
  conventions become enforceable, which is exactly why Collestro pairs React
  with a framework and a type checker rather than using it raw.

### 3.3 Patterns worth copying

Good: state lives at the lowest common owner; derived values are computed,
not duplicated; list identity is stable.

```tsx
type Item = { id: string; qty: number; price: number };

function CartSummary({ items }: { items: Item[] }) {
  const total = items.reduce((sum, i) => sum + i.qty * i.price, 0); // derived
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.qty} x {item.price}
        </li>
      ))}
      <li>Total: {total}</li>
    </ul>
  );
}
```

Bad: mirrored state, index keys, and mutation that React cannot observe.

```tsx
// BAD
function CartSummary({ items }: { items: Item[] }) {
  const [total, setTotal] = useState(0);
  useEffect(() => {
    setTotal(items.reduce((s, i) => s + i.qty * i.price, 0)); // duplicated state
  }, [items]);
  return (
    <ul>
      {items.map((item, i) => (
        <li key={i}>{/* index key breaks identity on reorder */}</li>
      ))}
      <li>Total: {total}</li>
    </ul>
  );
}
```

Notes: lift state only to the nearest common parent; pass data down as
props and events up as callbacks; keep effects for synchronization with
external systems (network, DOM, timers), not for deriving data already in
props or state.

### 3.4 Laws and principles it embodies

- Strict types: React itself is untyped JavaScript, but its API is designed
  for TypeScript integration (typed hooks and elements); Collestro treats
  `tsc --noEmit` plus `eslint-plugin-react-hooks` as the enforcement layer
  (general).
- Server/client state split: React 18+ exposes the primitives (server
  components via frameworks, Suspense, streaming) while keeping the
  component model unchanged; the split is pushed to frameworks, which is why
  the README stresses "Learn Once, Write Anywhere" (README + general).
- Error states: error boundaries are the sanctioned mechanism for render
  failures; every async tree needs one (general).
- Accessibility: JSX compiles to real DOM, so semantic markup, labeled
  inputs, and focus management remain the author's job; there is no
  automatic a11y (general).
- Performance budgets: React's scheduling and memoization tools
  (`memo`, `useMemo`, `useCallback`, lists keyed by identity) exist so teams
  can spend re-renders deliberately (general).

### 3.5 How to apply it in a Collestro web task

- Reach for React when the task names a React ecosystem tool (Next.js,
  TanStack, Zustand, react-three-fiber) or when component reuse and a large
  ecosystem outweigh bundle-size minimalism.
- Use it through a framework for anything with routing or server data; raw
  React is for widgets, embeds, and libraries.
- Do NOT reach for it when the team has a strong Vue/Svelte/Angular
  investment, or when the task is a zero-JS static page.
- Default to function components and hooks only; classes are legacy.
- When a task mixes "server data" and "client interactivity", sketch the
  server/client boundary first (what renders where, what refetches) before
  writing components.

### 3.6 Verification and common mistakes

- Verify: `tsc --noEmit` passes; `eslint-plugin-react-hooks` reports no
  violations (rules of hooks, exhaustive deps); component tests (Testing
  Library) assert rendered output rather than internals.
- Mistake: index keys on sortable or filterable lists cause state to attach
  to the wrong row.
- Mistake: mutating state or props directly (pushing into arrays, editing
  nested objects) silently skips re-render.
- Mistake: copying props into state and syncing with effects instead of
  deriving during render.
- Mistake: missing error boundaries around data-dependent trees, so one
  failed fetch blanks the entire page.
- Mistake: ignoring cleanup in effects (no AbortController on fetches),
  which leaks requests after unmount in Strict Mode.

## 4. vuejs/core

> Status: FETCHED. README.md (2.7 KB) from branch main plus repo page
> metadata, fetched 2026-12-07.

### 4.1 What it is (repo-derived facts only)

- (repo page metadata) GitHub describes the project as "Vue.js is a
  progressive, incrementally-adoptable JavaScript framework for building UI
  on the web"; default branch is `main`.
- (README) The README itself is intentionally minimal: "Please follow the
  documentation at vuejs.org!" The repository is the core package behind the
  `vue` npm package.
- (README) The issue tracker has a hard scope rule: "The issue list of this
  repo is **exclusively** for bug reports and feature requests." Support
  goes to the official forum or community chat instead.
- (README) Issue hygiene is enforced: "Please make sure to respect issue
  requirements and use the new issue helper when opening an issue. Issues
  not conforming to the guidelines may be closed immediately."
- (README) Contributions must read the Contributing Guide (kept in
  `.github/contributing.md`); ecosystem projects are aggregated in the
  curated `awesome-vue` list rather than the core README.
- (README) Vue.js is "an MIT-licensed open source project" funded by
  sponsors; the core library license is MIT, copyright "2013-present, Yuxi
  (Evan) You".

### 4.2 What it enforces

- (repo page metadata) "Progressive, incrementally-adoptable": the framework
  is designed to be introduced into an existing page incrementally rather
  than demanding a rewrite.
- (README) A strict separation between bug reports/feature requests and
  support/usage questions, with automated closure for non-conforming issues.
- (general) Vue's framework contract (from its docs, not this README):
  Single-File Components (SFC) with `<template>`, `<script setup>`,
  `<style>` blocks; a reactive proxy-based core; `ref`/`reactive` for state,
  `computed` for derived values, `watch`/`watchEffect` for side effects;
  props flow down, events up; templates compile to render functions.
- (general) Reactivity rules that behave like law: do not destructure
  `props` or `reactive()` objects (breaks tracking), do not mutate props,
  prefer `computed` over manual synchronization, and keep side effects out
  of render.

### 4.3 Patterns worth copying

Good: typed props, derived computed values, emits declared explicitly.

```vue
<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{ items: { id: number; qty: number }[] }>();
const emit = defineEmits<{ restock: [id: number] }>();

const lowStock = computed(() => props.items.filter((i) => i.qty < 5));
</script>

<template>
  <ul>
    <li v-for="item in lowStock" :key="item.id">
      {{ item.id }} low
      <button @click="emit('restock', item.id)">restock</button>
    </li>
  </ul>
</template>
```

Bad: mutating props, mixing `v-if` and `v-for` on one element, and
destructuring away reactivity.

```vue
<!-- BAD -->
<script setup>
const { items } = defineProps(["items"]); // loses reactivity
function bump(item) {
  item.qty++; // mutating prop object: hard-to-trace bugs
}
</script>

<template>
  <!-- v-if and v-for on the same element: v-if runs per item, wrong scope -->
  <li v-for="item in items" v-if="item.qty > 0" :key="item.id" @click="bump(item)">
    {{ item.qty }}
  </li>
</template>
```

Notes: put list-level conditions in a `computed` (as in the good example)
or use `v-for` on a `<template>` tag with `v-if` inside; treat props as
read-only and emit events upward; keep components single-responsibility and
extract composables (`useX()`) for reusable logic.

### 4.4 Laws and principles it embodies

- Server/client state split: Vue ships an official SSR story (Nuxt is the
  meta-framework); the core repo stays render-target flexible, so Collestro
  treats the split as a framework-level concern layered on Vue (general).
- Strict types: Vue 3 core is written in TypeScript and SFCs support
  `lang="ts"` with typed props and emits, enabling per-component type
  checking (general).
- Performance budgets: the reactive system's fine-grained tracking means
  re-render scope is a component, so budgets are enforced by keeping
  computeds pure and watchers scoped (general).
- Error states: `onErrorCaptured`/error boundaries equivalents plus
  Suspense-compatible async setup give structured failure handling
  (general).
- Community governance: the README's issue rules encode "the tracker is for
  bugs and features only" as an actual enforced standard (README).

### 4.5 How to apply it in a Collestro web task

- Reach for Vue when the task specifies Vue/Nuxt, when templates plus
  fine-grained reactivity fit the team, or when migrating an existing
  jQuery/server-templated page incrementally (the "progressive" claim).
- Use SFCs with `<script setup lang="ts">` by default; Options API only
  when the codebase already uses it.
- Do NOT reach for it when the task mandates React ecosystem tooling, or
  when only vanilla JS is allowed.
- Do NOT adopt a global state library before trying `ref`/`computed` plus
  provide/inject; most "needs a store" tasks do not.
- Keep templates declarative: if a template expression gets complex, move
  it into a computed with a name.

### 4.6 Verification and common mistakes

- Verify: `vue-tsc --noEmit` (typed SFCs) passes; `eslint-plugin-vue`
  reports no errors; Vitest + Vue Testing Library style tests mount real
  components.
- Mistake: destructuring props or a `reactive` object and losing reactivity
  silently.
- Mistake: `v-for` with `v-if` on the same element, causing wrong scoping
  and full-list iteration.
- Mistake: mutating props or reaching into child component internals via
  template refs instead of defined emits.
- Mistake: forgetting `:key`, or using array index as key on reorderable
  lists.
- Mistake: putting support questions on the core tracker; per the README
  they are closed on sight.


## 5. sveltejs/kit

> Status: FETCHED. README.md (2.9 KB) and CONTRIBUTING.md (8.9 KB) from
> branch main plus repo page metadata, fetched 2026-12-07.

### 5.1 What it is (repo-derived facts only)

- (README) SvelteKit brands itself as "Web development, streamlined." and
  points to its documentation for getting started.
- (repo page metadata) The repository description matches the tagline:
  "web development, streamlined"; default branch `main`.
- (README) It is a package monorepo: `@sveltejs/kit` plus first-party
  deployment adapters `adapter-auto`, `adapter-cloudflare`,
  `adapter-netlify`, `adapter-node`, `adapter-static`, `adapter-vercel`,
  and tooling packages `enhanced-img` and `package`.
- (README) Community-maintained additional adapters exist outside the repo
  (linked from the README), so deployment targets are pluggable by design.
- (README) Bug-report triage explicitly routes issues: "Many issues related
  to how a project builds originate from Vite, which is used to build a
  SvelteKit project", and such issues belong on the Vite tracker; the README
  even documents how to produce client-side-only and SSR repro projects with
  `npm create vite@latest` and `npm create vite-extra@latest`.
- (README) Development happens per CONTRIBUTING.md; the project is
  MIT-licensed and funded through Open Collective.

### 5.2 What it enforces

- (README) A build-tool boundary: SvelteKit sits on Vite, and build problems
  are expected to be diagnosed in Vite terms first.
- (CONTRIBUTING) Before sending PRs: "At a minimum, run `pnpm format`,
  `pnpm lint`, `pnpm check`, and `pnpm -F @sveltejs/kit test:unit`."
- (CONTRIBUTING) Preview builds for review: "Each pull request will be built
  and published via pkg.pr.new", so changes are installable by PR number.
- (CONTRIBUTING) Flakiness discipline for browser tests: when fixing a flaky
  test, run it to failure repeatedly (the guide shows
  `--workers=1 --repeat-each 1000 --max-failures 1`) to gain confidence.
- (CONTRIBUTING) Dependency-testing workflow using `pnpm.overrides` to point
  a real project at local Vite or kit builds.
- (general) Application-level conventions (framework docs, not this README):
  file-based routing with `+page.svelte`, `+layout.svelte`, `+page.server.ts`
  and `+layout.server.ts`; `load` functions split into server (secrets safe)
  and universal (runs on client too); form actions for progressive
  enhancement; adapters compile the same app to different deploy targets.

### 5.3 Patterns worth copying

Good: server-only load for secrets, form action for mutation, universal
load only for client-safe data.

```ts
// +page.server.ts : runs only on the server
import type { PageServerLoad, Actions } from "./$types";
import { db } from "$lib/server/db";

export const load: PageServerLoad = async () => ({
  orders: await db.order.findMany(),
});

export const actions: Actions = {
  ship: async ({ request }) => {
    const data = await request.formData();
    await db.order.update({ where: { id: data.get("id") }, data: { shipped: true } });
    return { success: true };
  },
};
```

Bad: fetching your own API from server load, or handling secrets in a
universal module that ships to the browser.

```ts
// BAD (+page.ts, universal): extra HTTP hop + secret exposure risk
export const load = async ({ fetch }) => {
  // calls own /api endpoint that just wraps db calls
  const res = await fetch("/api/orders");        // hop through own server
  const SECRET_HEADER = import.meta.env.VITE_SECRET; // VITE_ vars ship to client
  if (SECRET_HEADER) throw new Error("never do this");
  return { orders: await res.json() };
};
```

Notes: name server-only modules `$lib/server/...` so imports from client
code fail at build time; return plain serializable objects from load;
prefer form actions over hand-rolled POST endpoints for internal mutations
so a no-JS browser still works.

### 5.4 Laws and principles it embodies

- Server/client state split: the `load`/universal split plus `$lib/server`
  is a compile-enforced version of the Collestro server/client rule
  (general, but reinforced by the README's SSR repro guidance).
- Error states: the framework's error page conventions (`+error.svelte`
  per routing segment) make failure a first-class route concern (general).
- Performance budgets: adapter choices (static, node, edge) and the
  adapter-auto default show deploy cost is part of the framework's job
  (README).
- Strict types: generated route types (`./$types`) let `load` and actions
  be checked against real route params (general).
- Build-hygiene governance: the README's Vite-issue routing and
  CONTRIBUTING's format/lint/check/unit checklist encode "diagnose in the
  right repo, run the checks locally" as law (README + CONTRIBUTING).

### 5.5 How to apply it in a Collestro web task

- Reach for SvelteKit when the task is a Svelte app of any complexity: it
  is the official Svelte application framework with routing, SSR, and
  deployment adapters included.
- Reach for `adapter-static` when the output must be fully static;
  `adapter-node` for self-hosting; let `adapter-auto` detect the platform
  when deploying to a known host.
- Do NOT reach for it when the task is a Svelte component library (use
  plain Svelte packaging) or when the target stack is fixed to React.
- Keep server data access in `+page.server.ts` / `+server.ts` files and
  never import those modules from client code.
- When the task mentions SEO or first-paint budgets, default to server
  rendering with hydration rather than client-only rendering.

### 5.6 Verification and common mistakes

- Verify: `pnpm check` (svelte-check) and `pnpm lint` clean; unit tests plus
  a Playwright smoke test of the main flow; build with the chosen adapter.
- Mistake: importing a `$lib/server` module from a universal file; the
  build should fail, and silencing it with dynamic imports is a security
  smell.
- Mistake: using `+page.ts` (universal) for data that only the server may
  see; move it to `+page.server.ts`.
- Mistake: reimplementing form POST handling in client JS when a form
  action would keep the flow working without JavaScript.
- Mistake: blaming the framework for build errors that originate in Vite
  config; reproduce in a minimal Vite project first (the README's advice).
- Mistake: shipping environment variables through `VITE_`-prefixed names
  that are actually secrets; prefix rules make them public.

## 6. vitejs/vite

> Status: FETCHED. README.md (3.4 KB) and CONTRIBUTING.md (23.6 KB) from
> branch main plus repo page metadata, fetched 2026-12-07.

### 6.1 What it is (repo-derived facts only)

- (README) Tagline: "Next Generation Frontend Tooling". The name is the
  French word for "quick".
- (README) Six advertised properties: Instant Server Start; Lightning Fast
  HMR; Rich Features; Optimized Build; Universal Plugin Interface; Fully
  Typed APIs.
- (README) Vite "consists of two major parts": a dev server providing "rich
  feature enhancements over native ES modules", including "extremely fast
  Hot Module Replacement (HMR)", and a build command that bundles "with
  Rolldown, pre-configured to output highly optimized static assets for
  production."
- (README) Extensibility is a headline: "Vite is highly extensible via its
  Plugin API and JavaScript API with full typing support."
- (README) Package layout: `vite`, `@vitejs/plugin-legacy` (legacy browser
  support), and `create-vite` (project scaffolding).
- (repo page metadata) GitHub description: "Next generation frontend
  tooling. It's fast!"; default branch `main`.
- (README) MIT licensed; development guided by CONTRIBUTING.md.

### 6.2 What it enforces

- (README) A two-mode contract: unbundled native-ESM serving in dev,
  bundled optimized output in production; code must work in both, which
  rules out dev-only shortcuts that break the prod build.
- (README) Typed plugin and JavaScript APIs: plugins are written against
  typed interfaces, making plugin composition contract-driven.
- (README) Legacy browsers are opt-in via `@vitejs/plugin-legacy`, not a
  default cost everyone pays.
- (CONTRIBUTING) The repo is a pnpm workspace with setup, lint, and test
  workflows documented before PRs; contributions are expected to follow the
  guide's build and test commands.
- (general) Environment variables follow the `VITE_` public prefix rule
  (`import.meta.env`), and config lives in a typed `vite.config.ts`
  evaluated in Node; import specifiers should stay ESM-correct (no bare
  `.js` vs `.ts` mismatches) because the same graph is served in dev.

### 6.3 Patterns worth copying

Good: typed config, path aliases, mode-aware env access.

```ts
// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  build: {
    target: "es2020",
    rollupOptions: {
      output: { manualChunks: { vendor: ["react", "react-dom"] } },
    },
  },
});
```

Bad: deep relative imports, node-only globals in client code, and
importing build artifacts.

```ts
// BAD
import Button from "../../../components/ui/Button/Button.tsx"; // fragile path
const secret = process.env.PAYMENT_KEY; // process undefined in browser
import { version } from "../dist/version.json"; // importing dist output
```

Notes: alias `@` to `src` and ban long relative chains; access browser env
via `import.meta.env.VITE_*` and server secrets only in server code; keep
dynamic imports for route-level code splitting; use the dev server's error
overlay as a quality gate, not as documentation of tolerated breakage.

### 6.4 Laws and principles it embodies

- Performance budgets: instant dev server start and fast HMR are stated
  goals (README), and the prod build is "highly optimized" by default;
  Collestro mirrors this with bundle-size and build-time budgets.
- Strict types: "Fully Typed APIs" for plugins and config (README) means
  tooling customization is type-checked like product code.
- Error states: HMR error overlay plus build-time diagnostics surface
  breakage early; treat any persistent overlay as a blocking defect
  (general).
- Server/client split: `VITE_`-prefixed env vars are the explicit public
  boundary; everything unprefixed stays server-side (general).
- Ecosystem leverage: the Universal Plugin Interface (README) makes shared
  tooling (framework plugins) the default extension path instead of
  per-project hacks.

### 6.5 How to apply it in a Collestro web task

- Reach for Vite when the task is an SPA, a component library, or any
  client-side app without framework-imposed tooling; it is the default
  scaffold under `create-vite` templates for React, Vue, Svelte, and
  others.
- Reach for it even under frameworks (SvelteKit, TanStack Start) since they
  build on it; knowing Vite config semantics is transferable.
- Do NOT reach for it when the task demands SSR/SSG out of the box; plain
  Vite is a build tool, not an application framework - pair it with a
  framework or keep the app client-only.
- Prefer `vite.config.ts` over shell-scripted build tricks; anything a
  script does can usually be a plugin.
- For legacy-browser requirements, add `@vitejs/plugin-legacy` explicitly
  and confirm the browserslist targets with the task owner.

### 6.6 Verification and common mistakes

- Verify: `vite build` succeeds; `vite preview` serves the built app and
  the main flows work from the bundle; dev server shows no overlay errors;
  `tsc --noEmit` (or `vue-tsc`) is clean.
- Mistake: using `process.env` in client code; it is undefined at runtime
  in the browser.
- Mistake: importing from `dist/` or deep package internals instead of the
  package entry, which breaks after any bundling change.
- Mistake: assuming dev behavior equals prod behavior (unbundled ESM vs
  bundled output); always smoke-test the production build.
- Mistake: committing `VITE_`-prefixed secrets into public env files.
- Mistake: hand-maintaining vendor chunk lists while dependencies drift;
  revisit `manualChunks` when dependencies change.

## 7. tailwindlabs/tailwindcss

> Status: FETCHED. README.md (1.8 KB) and .github/CONTRIBUTING.md (6.6 KB)
> from branch main plus repo page metadata, fetched 2026-12-07.

### 7.1 What it is (repo-derived facts only)

- (README) "A utility-first CSS framework for rapidly building custom user
  interfaces."
- (repo page metadata) GitHub description variant: "A utility-first CSS
  framework for rapid UI development."; default branch `main`.
- (README) Documentation lives at tailwindcss.com; community discussion of
  "best practices" and feature ideas is routed to GitHub Discussions.
- (README) Contributors must read the contributing docs "before submitting
  a pull request".
- (CONTRIBUTING) The build now spans TypeScript and Rust: setup requires
  installing a Rust toolchain and WASM targets, and playground projects
  exist for testing changes in real Vite apps.
- (CONTRIBUTING) Browser-level tests exist for CSS behavior ("to ensure CSS
  variable resolution works as expected") alongside TS and Rust suites.
- (CONTRIBUTING) The changelog is user-visible-only: "Only add an entry when
  users can see the change. A bug fix needs an entry. A refactor, a test, a
  CI change or a bump of an internal dependency does not."

### 7.2 What it enforces

- (CONTRIBUTING) Tests are mandatory: "Include a test plan section that
  outlines how you tested your contributions. We do not accept contributions
  without tests", and "If you're adding new features to Tailwind CSS,
  always include tests."
- (CONTRIBUTING) Coding standards are enforced via the repo's lint command
  (`pnpm run lint`), and all tests must pass on submission, with a
  `[ci-all]` tag available to fan CI out across platforms.
- (README + CONTRIBUTING) Community etiquette: best-practice discussion in
  Discussions, PRs gated by the contributing docs.
- (general) Application-level contract (framework docs): utility classes
  composed in markup; design tokens exposed as a consistent scale
  (spacing, color, typography); variants (`hover:`, `focus-visible:`,
  `dark:`) as the mechanism for states; content scanning keeps shipped CSS
  limited to used utilities.

### 7.3 Patterns worth copying

Good: utilities composed from the token scale, with shared patterns
extracted once and states handled with variants.

```html
<button
  class="inline-flex items-center gap-2 rounded-md px-4 py-2
         bg-slate-900 text-white hover:bg-slate-700
         focus-visible:outline-2 focus-visible:outline-offset-2
         disabled:opacity-50"
>
  Save changes
</button>
```

Bad: arbitrary values everywhere, `!important`, and unreadable class
blobs that drift between components.

```html
<!-- BAD -->
<button
  class="!p-[13px] mt-[7px] w-[231px] text-[#123456]
         bg-[rgb(12,34,56)] shadow-[0_1px_2px_rgba(0,0,0,.4)]"
>
  Save
</button>
```

Notes: use the scale (`px-4`, `mt-3`) before arbitrary values; when the
same class string repeats, extract a component (framework component or
`@apply`-free shared partial) instead of copy-pasting; keep contrast and
focus styles as real utilities so accessibility survives refactors; let
the scanner purge unused classes rather than disabling it.

### 7.4 Laws and principles it embodies

- Accessibility: state variants like `focus-visible:` and screen-reader-only
  utilities (`sr-only`) make a11y part of the utility vocabulary rather
  than an afterthought (general; the README routes "best practices"
  questions to Discussions, indicating expected community standards).
- Performance budgets: the utility-first model plus content scanning
  yields CSS bounded by what is actually used; Collestro maps this to a
  shipped-CSS size budget per page (general).
- Consistency through tokens: spacing/color scales prevent per-developer
  magic numbers; arbitrary-value abuse is the recognized failure mode
  (general).
- Contribution economics: "we do not accept contributions without tests"
  and user-visible-only changelogs encode a verification-first culture
  (CONTRIBUTING).
- Server/client state split: neutral; styling is a client concern, but the
  scanner requires class names to be statically discoverable, which shapes
  how dynamic classes may be constructed (general).

### 7.5 How to apply it in a Collestro web task

- Reach for it when markup-heavy tasks need fast, consistent styling
  without a component CSS layer, or when the task already pins Tailwind.
- Use variant utilities for interactive states (hover, focus-visible,
  disabled) and `sr-only` for non-visual text, so a11y checks pass by
  construction.
- Do NOT reach for it when the task requires complex design-system theming
  beyond tokens (consider CSS modules or a styled-system approach), or in
  email/HTML where utility scanning is unavailable.
- Keep arbitrary values rare and justified; if a value repeats more than
  twice, promote it to config (theme extension) instead.
- When integrating, wire the content scanner to the real source globs;
  missed globs silently produce missing styles.

### 7.6 Verification and common mistakes

- Verify: build output CSS contains the classes you used and only those;
  run a visual smoke test at mobile and desktop widths; check focus
  outlines and color contrast on key screens.
- Mistake: constructing class names dynamically (string concatenation),
  which the scanner cannot see; keep full class names in code or a
  whitelist file.
- Mistake: styling only the default state; hover/focus/disabled variants
  missing means keyboard users get nothing.
- Mistake: fighting specificity with `!important` utilities instead of
  fixing structure or order.
- Mistake: treating spacing/color scales as suggestions; off-scale values
  are the root cause of most "looks inconsistent" review comments.
- Mistake: disabling purging "to be safe", shipping megabytes of CSS.

## 8. remix-run/react-router

> Status: FETCHED. README.md (2.9 KB) and CONTRIBUTING.md stub from branch
> main plus repo page metadata, fetched 2026-12-07.

### 8.1 What it is (repo-derived facts only)

- (README) "React Router is a multi-strategy router for React. You can use
  it maximally as a Framework or minimally as a library with your own
  architecture."
- (README) The package table exposes three modes - Framework, Data,
  Declarative - with `react-router` as the core package used by all modes.
- (README) Framework-mode packages: `create-react-router` (project
  creation), `@react-router/dev` (development tooling), `@react-router/node`
  and `@react-router/serve` (Node/server), plus adapters `@react-router/
  express`, `@react-router/architect`, `@react-router/cloudflare`, and
  `@react-router/fs-routes` for file-system routes.
- (README) Documentation lives at reactrouter.com with a "modes" entry point
  for choosing between the strategies.
- (README) The README links docs for previous major versions (v7, v6, v5)
  and upgrade guides between them, signalling long-lived multi-version
  support.
- (repo page metadata) GitHub description: "Declarative routing for React";
  default branch `main`.

### 8.2 What it enforces

- (README) A mode decision as the first architectural act: Framework mode
  (full-stack, Vite-based, its own dev server and adapters), Data mode
  (router + loaders inside your own stack), or Declarative mode
  (component-level `<Route>` trees inside an existing app).
- (README) Framework mode is adapter-driven: the same app compiles for
  Node, Express, Architect, or Cloudflare, so deploy-target code must stay
  behind the adapter boundary.
- (general) Data-mode contract (docs): route modules export `loader`
  (server-side data), `clientLoader`, and `action` (mutations); navigation
  uses `Link`/`useNavigate`; params and search params are provided by the
  matched route; nested routes render into parent `<Outlet>`s.
- (general) URL-as-state discipline: loaders/actions plus form submissions
  keep navigation-driven state in the URL, enabling deep links, reloads,
  and back/forward to work without extra code.

### 8.3 Patterns worth copying

Good: nested route tree with loaders and outlets; errors scoped per
segment.

```tsx
// routes.ts
import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  route("projects/:projectId", "pages/project.tsx", [
    index("pages/overview.tsx"),
    route("settings", "pages/settings.tsx"),
  ]),
] satisfies RouteConfig;
```

Bad: string-splitting the URL, and route paths duplicated by hand.

```tsx
// BAD
function DeepLink() {
  const parts = window.location.pathname.split("/"); // re-parsing the URL
  const projectId = parts[2]; // silent breakage on route refactor
  navigate("/projects/" + projectId + "/settings"); // duplicated literal path
}
```

Notes: read params from the matched route (`useParams`) instead of parsing
`window.location`; keep route literals in one place (config or file-system
routes); use `<Link>`/`prefetch` so hover-time data loading is automatic;
scope error boundaries per route segment so one broken child does not
blank the app.

### 8.4 Laws and principles it embodies

- Server/client state split: Framework and Data modes put first-load data
  in loaders on the server, with the client hydrating into an interactive
  tree; the URL is the shared source of truth across both sides (general,
  consistent with the README's Framework/Data split).
- Strict types: route modules and config are typed against generated
  route definitions in Framework mode, and params flow through typed
  hooks (general).
- Error states: per-segment `ErrorBoundary` and pending/loading UIs tied
  to navigation transitions are the sanctioned failure model (general).
- Performance budgets: prefetching (`<Link prefetch>`), granular nested
  rendering via `<Outlet>`, and per-route code splitting are the built-in
  budget tools (general).
- Migration friendliness: published docs and upgrade guides for v5-v8
  (README) encode "multi-version continuity" as a project law.

### 8.5 How to apply it in a Collestro web task

- Reach for it as the default router for any React app; choose the mode by
  ownership: Framework mode for full-stack apps you also deploy, Data mode
  to add loaders to an existing SPA stack, Declarative mode inside an app
  that already owns its data layer.
- Prefer file-system routes (`@react-router/fs-routes`) when routes mirror
  content structure; central config when routes are computed or dynamic.
- Do NOT reach for it in non-React apps; and do not mix two routers
  (e.g., hand-rolled state-based "views") in one app.
- Keep the URL authoritative: filters, tabs, and pagination belong in
  search params via the router, not component state.
- When an existing Express app must host pages, use the Express adapter
  rather than bolting a second server.

### 8.6 Verification and common mistakes

- Verify: `react-router build` (Framework mode) or the app build passes;
  type-check route modules against generated types; smoke-test back/forward
  and direct URL loads for every route; assert error boundaries render on
  failed loaders.
- Mistake: parsing `window.location` manually instead of using route
  params/search params.
- Mistake: duplicating path literals across components; change one route
  and half the app breaks.
- Mistake: loaders that fetch the app's own JSON endpoints instead of
  calling the data layer directly.
- Mistake: forgetting `ErrorBoundary`/pending UI, so failures show a blank
  segment or stale spinner.
- Mistake: mixing mode concepts (declarative `<Routes>` inside a Framework
  app), which splits routing truth across two systems.


## 9. TanStack/query

> Status: FETCHED. README.md (5.1 KB) and CONTRIBUTING.md (9.3 KB) from
> branch main plus repo page metadata, fetched 2026-12-07.

### 9.1 What it is (repo-derived facts only)

- (README) "TanStack Query - An async state management library built to
  simplify fetching, caching, synchronizing, and updating server state."
- (repo page metadata) GitHub description: "Powerful asynchronous state
  management, server-state utilities and data fetching for the web.
  TS/JS, React Query, Solid Query, Svelte Query and Vue Query." Default
  branch `main`.
- (README) Capability list: "Protocol-agnostic fetching (REST, GraphQL,
  promises, etc.)"; "Caching, refetching, pagination & infinite scroll";
  "Mutations, dependent queries & background updates"; "Prefetching,
  cancellation & React Suspense support".
- (README) Framework adapters are separate packages on one core
  (`@tanstack/query-core`), so the cache engine is shared across React,
  Solid, Svelte, and Vue bindings.
- (README) The project publishes under semantic-release automation (badge
  in the README), meaning release notes come from conventional commits.
- (README) It situates itself in a wider TanStack ecosystem (config, db,
  devtools, form, pacer, ranger, router, store, table, virtual), with
  TanStack Start described as "Full-stack SSR & streaming".

### 9.2 What it enforces

- (README) The core conceptual contract: server state is a cache problem
  (fetching, caching, synchronizing, updating), deliberately separated
  from client state; you declare queries and the library owns refetch
  timing, deduplication, and invalidation.
- (README) Protocol neutrality: the fetcher is user-supplied, so REST,
  GraphQL, or plain promises all flow through one caching layer.
- (CONTRIBUTING) Development is set up per CONTRIBUTING.md with pnpm,
  typed packages, and per-framework test runs expected before PRs.
- (general) Query identity law (docs): a query is uniquely identified by
  its query key; any variable used by the fetcher must be part of the key,
  or caching and refetching become wrong. Mutations pair with
  invalidation (`invalidateQueries`) or cache updates (`setQueryData`).
- (general) Declarative staleness: `staleTime` and `gcTime` (formerly
  cacheTime) express freshness and retention budgets; refetch triggers
  (mount, window focus, reconnect, interval) are configured, not
  hand-coded.

### 9.3 Patterns worth copying

Good: parameterized keys, bounded staleness, mutation with invalidation.

```tsx
const queryClient = new QueryClient();

function useOrder(id: string) {
  return useQuery({
    queryKey: ["order", id],               // every variable in the key
    queryFn: () => fetchOrder(id),
    staleTime: 30_000,                     // fresh for 30s
    retry: 2,
  });
}

function useShipOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => shipOrder(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["order"] }),
  });
}
```

Bad: effects doing the fetching, and keys that hide their variables.

```tsx
// BAD
const [order, setOrder] = useState(null);
useEffect(() => {
  fetch("/api/order?id=" + id)             // no cache, no dedupe
    .then((r) => r.json())
    .then(setOrder);                       // races when id changes fast
}, [id]);

const q = useQuery({
  queryKey: ["order"],                     // id missing from key!
  queryFn: () => fetchOrder(id),           // cache collides across ids
});
```

Notes: derive loading/error/data from the query result object instead of
parallel useState flags; disable queries with `enabled` rather than
conditional mounting; prefetch navigable data on hover/focus for instant
transitions; keep optimistic updates paired with rollback on error.

### 9.4 Laws and principles it embodies

- Server/client state split: this library is the canonical client-side
  expression of Collestro's split - server state lives in a query cache,
  client UI state stays in component/store state, and the two never mix.
- Error states: every query carries `isPending`/`isError`/`error`, making
  error UI mandatory structure rather than an afterthought (general).
- Performance budgets: request dedupe by key, `staleTime` to cut network
  chatter, prefetching, and Suspense streaming integration are the budget
  controls (README bullets + general).
- Strict types: adapters are typed per framework, and query keys feed
  typed inference for query data (general).
- Repeatable releases: semantic-release (README badge) ties history to
  machine-readable commit messages, the same discipline Collestro expects
  in changelog hygiene.

### 9.5 How to apply it in a Collestro web task

- Reach for it whenever a React (or Vue/Svelte/Solid) task fetches server
  data with caches, pagination, or refetch-on-focus requirements; it
  replaces the entire hand-rolled `useEffect` + `useState` + dedupe layer.
- Pair mutations with explicit invalidation so the UI cannot show stale
  data after a write.
- Do NOT reach for it for pure client state (theme, form fields, selected
  tab) - that belongs in component state or a store; and do not use it as
  a substitute for the URL as shareable state.
- Set `staleTime` deliberately per query family; the default (always
  stale) maximizes refetches, not speed.
- When the task has SSE/websocket-driven data, decide explicitly between
  query invalidation and a client store subscription before mixing both.

### 9.6 Verification and common mistakes

- Verify: devtools show each query key with its data/staleness; mutation
  flows assert that dependent queries refetch; tests use a fresh
  QueryClient per test to avoid cross-test cache bleed.
- Mistake: variables missing from the query key, so different inputs share
  one cached result.
- Mistake: unconditionally refetching in effects "to be safe", doubling
  network traffic.
- Mistake: storing derived/joined data back into the cache instead of
  computing it at read time.
- Mistake: sharing a module-level QueryClient in SSR code without
  per-request isolation, leaking data between users.
- Mistake: swallowing `error` in production UIs; every query consumer
  needs an error branch.

## 10. TanStack/router

> Status: FETCHED. README.md (9.4 KB) and CONTRIBUTING.md (7.2 KB) from
> branch main plus repo page metadata, fetched 2026-12-07.

### 10.1 What it is (repo-derived facts only)

- (README) "TanStack Router - A modern router designed for type safety,
  data-driven navigation, and seamless developer experience."
- (repo page metadata) GitHub description: "A client-first, server-capable,
  fully type-safe router and full-stack framework for the web (React and
  more)." Default branch `main`.
- (README) Router feature list: "End-to-end type safety (routes, params,
  loaders)"; "Schema-driven search params with validation"; "Built-in
  caching, prefetching & invalidation"; "Nested layouts, transitions &
  error boundaries".
- (README) TanStack Start is introduced in the same README: "A full-stack
  framework built on Router, designed for server rendering, streaming, and
  production-ready deployments", with "Full-document SSR & streaming",
  "Server functions & end-to-end type safety", and "Deployment-ready
  bundling & builds".
- (README) Router and Start are described as one system: Start offers "All
  the power of TanStack Router, plus full-stack features."
- (README) The project publishes via semantic-release (badge) and invites
  contributions through the same CONTRIBUTING.md process as TanStack
  Query.

### 10.2 What it enforces

- (README) Type safety as a router feature, not an add-on: routes, params,
  and loaders are part of the type-checked surface.
- (README) Search params are validated data: schema-driven (validation
  libraries) rather than raw strings, making the URL a typed state store.
- (README) Data-driven navigation: caching, prefetching, and invalidation
  are built into routing, so navigation and data are coordinated by
  design.
- (README) Nested structure: layouts, transitions, and error boundaries
  are declared per route segment.
- (general) Route trees are defined in typed config (code-based or
  file-based generation); `navigate`/`Link` accept only routes present in
  the tree, so broken links are compile errors; loaders return data that
  components consume type-safely.

### 10.3 Patterns worth copying

Good: typed route tree, validated search params, loader-coupled data.

```tsx
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const searchSchema = z.object({
  page: z.coerce.number().min(1).default(1),
  status: z.enum(["open", "shipped"]).optional(),
});

export const Route = createFileRoute("/orders")({
  validateSearch: searchSchema,
  loader: ({ params }) => fetchOrders(params),
  component: OrdersPage,
});

function OrdersPage() {
  const orders = Route.useLoaderData();       // typed
  const page = Route.useSearch().page;        // parsed and validated
  return <OrderTable orders={orders} page={page} />;
}
```

Bad: untyped navigation and hand-rolled query parsing.

```tsx
// BAD
const status = new URLSearchParams(window.location.search).get("status"); // unvalidated
navigate("/orders/" + id + "?page=" + page); // string-built, untyped
const r = await fetch(url); // loader logic duplicated in the component
```

Notes: express filters, pagination, and tabs in validated search params so
every state is linkable; keep data fetching in loaders (with the built-in
cache) rather than effects; lean on generated route types so renames are
caught at compile time; render pending and error states per segment.

### 10.4 Laws and principles it embodies

- Strict types: "fully type-safe router" is the project's first claim
  (README and repo description); broken navigation is a type error, which
  is exactly Collestro's strict-types bar.
- Server/client state split: Start's server functions and SSR/streaming
  (README) give the server-first side; the router's cache gives the client
  side; search params are the shared channel.
- Error states: nested error boundaries are an advertised feature
  (README), so each segment owns its failure UI.
- Performance budgets: built-in prefetching plus loader-driven parallel
  data loading make navigation latency a designed property (README).
- URL-as-state: schema-driven search params (README) elevate the URL from
  string soup to validated application state.

### 10.5 How to apply it in a Collestro web task

- Reach for it in React tasks that demand maximal type safety for
  navigation, or where search-param-heavy screens (filters, pagination)
  dominate the UI.
- Use TanStack Start when the task wants SSR/streaming plus server
  functions in the same typed system as routing.
- Do NOT reach for it when the project standardizes on React Router or a
  framework router (Next.js App Router); two routers in one app is a
  non-starter.
- Define route-level loaders before writing components, so data flow is
  designed rather than discovered.
- Treat `validateSearch` schemas as API contracts: version them and test
  them like any other parser boundary.

### 10.6 Verification and common mistakes

- Verify: `tsc --noEmit` catches route/param type errors; navigate to
  every route directly (cold load), including invalid search params, and
  assert the error/pending UIs; check back/forward behavior with search
  params.
- Mistake: bypassing types with `as any` casts around `navigate` or
  params, reintroducing silent 404s.
- Mistake: loaders that mutate global stores or perform writes; loaders
  are for reads, mutations belong in actions/mutations.
- Mistake: duplicating loader fetches inside components "just in case".
- Mistake: search-param schemas that accept anything (loose objects),
  defeating the validation contract.
- Mistake: rendering route components without their pending boundary,
  causing unhandled suspense flashes.

## 11. pmndrs/zustand

> Status: FETCHED. README.md (18.1 KB) and CONTRIBUTING.md (4.4 KB) from
> branch main plus repo page metadata, fetched 2026-12-07.

### 11.1 What it is (repo-derived facts only)

- (README) "A small, fast and scalable bearbones state-management solution
  using simplified flux principles. Has a comfy API based on hooks, isn't
  boilerplatey or opinionated."
- (repo page metadata) GitHub description: "Bear necessities for state
  management in React"; default branch `main`.
- (README) Correctness claims: "lots of time was spent dealing with common
  pitfalls, like the dreaded zombie child problem, react concurrency, and
  context loss between mixed renderers."
- (README) Core API: "Your store is a hook! You can put anything in it:
  primitives, objects, functions. State has to be updated immutably and
  the `set` function merges state to help it."
- (README) Consumption: "Use the hook anywhere, no providers are needed.
  Select your state and the component will re-render on changes."
- (README) Stated advantages over Redux: simple and un-opinionated, hooks
  as the primary consumption model, no context providers, and "Can inform
  components transiently (without causing render)".
- (README) Stated advantages over context: less boilerplate, components
  render only on changes, centralized action-based state management.
- (README) Selector mechanics: change detection is strict equality by
  default; `useShallow` exists for object/array picks; custom equality is
  available via `createWithEqualityFn`.

### 11.2 What it enforces

- (README) Immutability: "State has to be updated immutably"; the `set`
  function merges updates by default, and `set(next, true)` replaces the
  whole state ("Be careful not to wipe out parts you rely on, like
  actions").
- (README) Selector-based subscriptions: reading the whole store is
  possible but "will cause the component to update on every state change",
  so atomic picks are the expected style.
- (README) Async is ordinary: "Just call `set` when you're ready, zustand
  doesn't care if your actions are async or not."
- (CONTRIBUTING) Commits follow "conventional commit spec"; PRs should
  "keep it focused in scope and avoid including unrelated commits"; fixes
  and features come with failing tests first in the `tests` folder, and
  `pnpm run test` must pass.
- (general) Middleware ecosystem (persist, devtools, immer) is opt-in;
  stores are plain modules, so testing means importing the hook's store
  and asserting state transitions.

### 11.3 Patterns worth copying

Good: atomic selectors, actions in the store, immutable updates.

```tsx
import { create } from "zustand";

type Cart = {
  items: { id: string; qty: number }[];
  add: (id: string) => void;
  clear: () => void;
};

const useCart = create<Cart>((set) => ({
  items: [],
  add: (id) =>
    set((s) => ({ items: [...s.items, { id, qty: 1 }] })), // new array
  clear: () => set({ items: [] }),
}));

function Badge() {
  const count = useCart((s) => s.items.length); // atomic pick
  return <span>{count}</span>;
}
```

Bad: whole-store reads and stored derived data.

```tsx
// BAD
function CartPanel() {
  const state = useCart(); // re-renders on every store change
  const total = state.items.reduce(...); // fine, but derived per render
}

// Worse: mirroring the total back into the store on every change
useEffect(() => { setTotal(computeTotal(items)); }, [items]); // duplicate truth
```

Notes: keep derived values out of the store (compute in selectors or
`useMemo`); group related state into small stores instead of one giant
object; use `useShallow` when a selector must return a new object/array;
never mutate state objects in place.

### 11.4 Laws and principles it embodies

- Server/client state split: zustand is for client state only; pairing it
  with TanStack Query (or server loaders) keeps the Collestro split
  honest - cache server data, store client intent (general).
- Performance budgets: selector-level subscriptions and strict-equality
  checks are the re-render budget controls (README).
- Strict types: `create<Cart>((set) => ...)` gives end-to-end typed state
  and actions (general; the README notes a dedicated TypeScript usage
  section exists in its docs).
- Error states: stores hold error and loading slices like any other
  state, but async failures belong to the data layer, not the store;
  mixing both is a recognized smell (general).
- Boilerplate aversion: "isn't boilerplatey or opinionated" (README)
  encodes minimal-ceremony as a project value; conventions come from your
  codebase, not the library.

### 11.5 How to apply it in a Collestro web task

- Reach for it when multiple distant components share client state
  (drafts, UI mode, selections) and prop drilling or context re-renders
  hurt; it needs no providers, so adoption is incremental.
- Prefer several small stores over one global store; it keeps selectors
  cheap and tests isolated.
- Do NOT reach for it when server data is the payload - use a query
  cache; do not mirror server responses into a zustand store "for
  convenience".
- Do NOT reach for it for form-local state (a controlled input does not
  need a store).
- When a task says "state management", first prove context or local state
  is insufficient; then pick the smallest store that fits.

### 11.6 Verification and common mistakes

- Verify: component tests assert re-render scope (spy on selectors);
  strict-equality expectations on state transitions; devtools middleware
  shows a legible action timeline during flows.
- Mistake: `useStore()` without a selector in real components - every
  store change re-renders them.
- Mistake: mutating state objects (pushing into arrays) instead of
  returning new ones; the merge sees identical references and skips
  updates.
- Mistake: storing derived data (totals, filtered lists) in the store,
  creating two sources of truth.
- Mistake: using `set({}, true)` (replace mode) and silently deleting
  actions or slices.
- Mistake: putting async server fetches with error handling into store
  actions instead of the query layer, losing cache and retry semantics.

## 12. pmndrs/react-three-fiber

> Status: FETCHED. readme.md (14.3 KB, lowercase filename; root README.md
> is a stub) and CONTRIBUTING.md (2.8 KB) from branch master plus repo page
> metadata, fetched 2026-12-07.

### 12.1 What it is (repo-derived facts only)

- (readme) "react-three-fiber is a React renderer for threejs."
- (readme) Mission statement: "Build your scene declaratively with
  re-usable, self-contained components that react to state, are readily
  interactive and can participate in React's ecosystem."
- (repo page metadata) GitHub description: "A React renderer for Three.js"
  (with a flag emoji in the original); default branch `master`.
- (readme) Version pairing is a hard rule: "it must pair with a major
  version of React, just like react-dom, react-native, etc.
  @react-three/fiber@8 pairs with react@18, @react-three/fiber@9 pairs
  with react@19."
- (readme) On limitations: "None. Everything that works in Threejs will
  work here without exception."
- (readme) On performance: "No. There is no overhead. Components render
  outside of React. It outperforms Threejs in scale due to React's
  scheduling abilities."
- (readme) On tracking three.js: "`<mesh />` dynamically turns into
  `new THREE.Mesh()`. If a new Threejs version adds, removes or changes
  features, it will be available to you instantly without depending on
  updates to this library."
- (readme) The canonical example shows `Canvas`, `useFrame`, refs to the
  underlying THREE objects, pointer events, and declarative lights/geometry.

### 12.2 What it enforces

- (readme) JSX-as-three.js mapping: elements are not DOM tags but three.js
  classes; the library mirrors the upstream API rather than wrapping it,
  so three.js knowledge transfers directly.
- (readme) React major-version pairing (8 with 18, 9 with 19) is stated as
  a requirement, like any other renderer.
- (readme) Refs are the sanctioned imperative escape hatch (the example
  mutates `ref.current.rotation` inside `useFrame`), while state drives
  declarative properties (`scale`, `color` from `useState`).
- (readme) The render loop is a subscription: `useFrame((state, delta) => ...)`
  runs per frame; frame-driven work belongs there, not in React effects.
- (CONTRIBUTING) Changesets are used for releases (the repo keeps a
  `.changeset` directory), and contributions follow the repo's guide.

### 12.3 Patterns worth copying

Good: declarative scene graph, refs for per-frame mutation, state only
for UI-visible facts.

```tsx
function SpinningBox({ speed = 1 }: { speed?: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_, delta) => {
    ref.current.rotation.x += delta * speed;   // outside React state
  });
  return (
    <mesh ref={ref}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
}
```

Bad: React state as the frame loop, and scene mutation from effects.

```tsx
// BAD
function SpinningBox() {
  const [rot, setRot] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setRot((r) => r + 0.01), 16); // re-render per frame
  }, []);
  return <mesh rotation={[rot, 0, 0]}>...</mesh>; // 60 setState calls/second
}
```

Notes: pass `args` to geometries only when they change (re-creating GPU
buffers is expensive); dispose objects via fiber's automatic disposal or
explicit cleanup; keep pointer interactions as JSX events on meshes; put
heavy non-React work in `useFrame` and scale it with delta time.

### 12.4 Laws and principles it embodies

- Performance budgets: the "no overhead, components render outside React"
  claim (readme) plus useFrame batching define the budget rule - per-frame
  work never flows through React state.
- Strict types: the readme shows a typed example (`ThreeElements['mesh']`
  prop types, `useRef<THREE.Mesh>`), so scene code is type-checked against
  three.js definitions (readme).
- Server/client state split: three.js scenes are client-only; Collestro
  treats the canvas as an island over server-rendered pages, with data
  fetched outside and passed as props (general).
- Error states: `Canvas` requires React error boundaries for WebGL/context
  failures, and fallbacks for no-WebGL environments (general).
- Accessibility: canvas content is invisible to assistive tech; Collestro
  requires DOM alternatives (labels, descriptions) alongside 3D scenes
  (general).

### 12.5 How to apply it in a Collestro web task

- Reach for it when a task needs 3D inside React (product viewers, data
  viz scenes, effects) while keeping React's ecosystem (state, suspense,
  ecosystem components like drei are community-standard).
- Keep scenes as isolated islands: server-render the page, hydrate the
  canvas lazily (dynamic import) so 3D does not tax first paint.
- Do NOT reach for it for simple 2D decoration (CSS/SVG is cheaper), or
  when the bundle budget forbids three.js (~600 KB raw).
- Model state carefully: UI facts (hovered, clicked) may be React state;
  per-frame transforms must live in refs and `useFrame`.
- Version React and fiber together: pin react@18 with fiber@8, react@19
  with fiber@9 (readme rule).

### 12.6 Verification and common mistakes

- Verify: `tsc --noEmit` with three types; run the scene on a low-end
  device profile and watch frame timing; assert cleanup on unmount (no
  leaked WebGL contexts) in tests.
- Mistake: driving transforms through setState per frame (the classic
  60-re-render bug).
- Mistake: creating new geometry/material instances every render instead
  of memoizing them.
- Mistake: forgetting React version pairing and shipping a broken runtime.
- Mistake: no error boundary around `Canvas`, so context-loss crashes the
  whole page.
- Mistake: treating the scene as the whole page; without DOM text
  equivalents the content is inaccessible to screen readers and crawlers.


## 13. microsoft/TypeScript

> Status: FETCHED. README.md (2.8 KB) and CONTRIBUTING.md (8.2 KB) from
> branch main plus repo page metadata, fetched 2026-12-07.

### 13.1 What it is (repo-derived facts only)

- (README) "TypeScript is a language for application-scale JavaScript.
  TypeScript adds optional types to JavaScript that support tools for
  large-scale JavaScript applications for any browser, for any host, on
  any OS."
- (README) "TypeScript compiles to readable, standards-based JavaScript."
- (repo page metadata) GitHub description: "TypeScript is a superset of
  JavaScript that compiles to clean JavaScript output."; default branch
  `main`.
- (README) Install path: `npm install -D typescript` for stable, nightly
  via `typescript@next`; exploration via the online playground.
- (README) The roadmap is public in the repo wiki; docs are hosted at
  typescriptlang.org ("TypeScript in 5 minutes", the programming handbook).
- (README) The project adopts the Microsoft Open Source Code of Conduct and
  displays an OpenSSF Scorecard badge, indicating supply-chain hygiene is
  tracked.
- (CONTRIBUTING) The compiler is no longer self-hosted in the old sense:
  commands like `npx hereby test` cover "compiler and language-service Go
  tests" plus the TypeScript package, and `npx hereby lint` lints "both Go
  modules and the TypeScript package".

### 13.2 What it enforces

- (CONTRIBUTING) PR-to-issue linkage is mandatory: "If your PR doesn't say
  what issue it's fixing, it will probably be closed."
- (CONTRIBUTING) Milestone gating: "Issues without assigned Milestones are
  not accepting PRs; these PRs will be automatically closed."
- (CONTRIBUTING) No duplicate PRs: "Don't open a PR for an issue that
  already has an open PR for it, unless you can specifically explain (in
  the PR description) why you're doing that."
- (CONTRIBUTING) Explicit AI/agent rules: "Don't use AI to do anything 'at
  scale' in this repo (e.g. creating large numbers of issues, PRs, or
  comments) unless you've discussed with a maintainer first"; "Setting your
  AI loose to fix arbitrarily-selected issues is not allowed (see 'No
  Undirected Activity')"; agents must act only when "a human" directs them
  to fix a specific issue by number or URL.
- (CONTRIBUTING) Anti-bot enforcement is explicit: a designated issue "exists
  to catch agents that don't read the rules! You'll be banned if you open a
  PR for this issue", and "Automated comments (e.g. posting auto-generated
  PR or issue 'summaries') are not allowed and will result in an immediate
  block for inauthentic activity."
- (CONTRIBUTING) Compiler tests use baselines: new tests live under
  `tsc/testdata/tests/cases/compiler/`; generated baselines go to
  `baselines/local/` and accepted baselines to `baselines/reference/`.
- (general) The language itself enforces a type contract on user code:
  annotations are optional but checked; `strict` mode enables the
  no-implicit-any family that Collestro requires.

### 13.3 Patterns worth copying

Good: discriminated unions plus exhaustive handling and narrow casts at
boundaries.

```ts
type Result<T> = { ok: true; value: T } | { ok: false; error: string };

function assertNever(x: never): never {
  throw new Error("unreachable: " + JSON.stringify(x));
}

function render(r: Result<number>): string {
  if (r.ok) return String(r.value);
  return "error: " + r.error;
  // adding a third variant is a compile error until this is updated
}
```

Bad: `any` at the edges and truthiness-driven narrowing.

```ts
// BAD
function handle(msg: any) {          // any erases every guarantee
  if (msg.type === "click") {        // no type narrowing, typo-proofing gone
    doClick(msg.payload.id);         // id may be undefined at runtime
  }
}
const user = response as User;       // blind cast: trust me, compiler
```

Notes: type the network boundary once (parsers with schemas), then keep
`unknown` outside and concrete types inside; use `satisfies` to check
shape without widening; prefer unions over boolean flag pairs; let
exhaustiveness (`never`) police state machines.

### 13.4 Laws and principles it embodies

- Strict types: this repo is the enforcement engine for Collestro's
  strict-typing bar; "optional types" (README) means adoption can be
  incremental, but once enabled, checking is total.
- Error states: types encode error paths explicitly (Result unions,
  discriminated states), so unhandled failures are compile errors rather
  than runtime surprises (general).
- Server/client state split: shared type definitions between server and
  client (one source of truth for payloads) are the practical glue that
  keeps the split honest (general).
- Accessibility and performance budgets are neutral here, but typed props
  and typed design tokens make both checkable in the components layer
  (general).
- Governance of automated contributions: the repo's agent rules
  (CONTRIBUTING) are a template for Collestro's own AI-contribution
  etiquette: directed tasks only, disclosure, no mass actions.

### 13.5 How to apply it in a Collestro web task

- Reach for it on every web task by default: enable `strict: true` in a
  fresh project, and extend it only with a written reason.
- Type the boundaries first: API responses, env access, and route params;
  interior code then needs fewer annotations.
- Do NOT reach for it when the task explicitly demands plain JavaScript;
  in that case replicate the safety with JSDoc types and
  `checkJs` where possible.
- Do not fight the checker with `as`/`any`; widen types or fix the data
  model instead. Repeated `@ts-ignore` is a review-blocker.
- Keep `tsconfig` visible in the repo and deterministic across local and
  CI; drift between them hides errors.

### 13.6 Verification and common mistakes

- Verify: `tsc --noEmit` in CI; no `any` leaks (`--noImplicitAny`), no new
  `@ts-ignore` without a linked issue; lint with type-aware rules.
- Mistake: `any` from JSON.parse or untyped fetch flows; wrap them in
  parsers.
- Mistake: non-exhaustive switches over unions that silently grow; add
  `assertNever`.
- Mistake: blind casts (`as`) to silence errors instead of narrowing.
- Mistake: divergent `strict` settings between projects, making shared
  types unsound across the boundary.
- Mistake: for repo contributions, ignoring the issue-linkage and agent
  rules above; PRs are auto-closed and repeat bot behavior gets blocked.

## 14. Status table

Legend: FETCHED means the listed artifacts were retrieved from GitHub
during this task (2026-12-07). Bytes are the fetched file sizes.

| # | Repo | URL | Status | Notes |
| --- | --- | --- | --- | --- |
| 2 | vercel/next.js | https://github.com/vercel/next.js | FETCHED | Default branch canary; no root README.md on canary; AGENTS.md (30.5 KB) + contributing.md (3.0 KB) fetched |
| 3 | facebook/react | https://github.com/facebook/react | FETCHED | README.md (5.3 KB) + CONTRIBUTING.md stub from main |
| 4 | vuejs/core | https://github.com/vuejs/core | FETCHED | README.md (2.7 KB) from main; no root CONTRIBUTING.md |
| 5 | sveltejs/kit | https://github.com/sveltejs/kit | FETCHED | README.md (2.9 KB) + CONTRIBUTING.md (8.9 KB) from main |
| 6 | vitejs/vite | https://github.com/vitejs/vite | FETCHED | README.md (3.4 KB) + CONTRIBUTING.md (23.6 KB) from main |
| 7 | tailwindlabs/tailwindcss | https://github.com/tailwindlabs/tailwindcss | FETCHED | README.md (1.8 KB) + .github/CONTRIBUTING.md (6.6 KB) from main |
| 8 | remix-run/react-router | https://github.com/remix-run/react-router | FETCHED | README.md (2.9 KB) from main; CONTRIBUTING.md is a 72-byte stub |
| 9 | TanStack/query | https://github.com/TanStack/query | FETCHED | README.md (5.1 KB) + CONTRIBUTING.md (9.3 KB) from main |
| 10 | TanStack/router | https://github.com/TanStack/router | FETCHED | README.md (9.4 KB) + CONTRIBUTING.md (7.2 KB) from main |
| 11 | pmndrs/zustand | https://github.com/pmndrs/zustand | FETCHED | README.md (18.1 KB) + CONTRIBUTING.md (4.4 KB) from main |
| 12 | pmndrs/react-three-fiber | https://github.com/pmndrs/react-three-fiber | FETCHED | readme.md (14.3 KB, lowercase) + CONTRIBUTING.md (2.8 KB) from master; root README.md is a symlink-style stub |
| 13 | microsoft/TypeScript | https://github.com/microsoft/TypeScript | FETCHED | README.md (2.8 KB) + CONTRIBUTING.md (8.2 KB) from main |

All twelve assigned repos were fetched successfully; none are marked
unavailable, so no repo is missing a content section in this file.

## 15. What was not verified

### 15.1 Provenance limits of this snapshot

- Star counts, fork counts, and license metadata via the GitHub REST API
  could not be captured: the API returned HTTP 403 rate-limit responses
  for this environment. Only the repository page description and default
  branch were harvested from repo page HTML.
- Versions and releases were not recorded: no package registry lookups
  were made, so no section states a specific latest version. Any version
  claim in this file is general knowledge and must be re-checked during a
  task.
- The fetched snapshot reflects the default branch at fetch time
  (2026-12-07); READMEs change, especially on canary/master-led repos like
  next.js.

### 15.2 Per-repo gaps

- vercel/next.js: no README existed to fetch; framework behavior (App
  Router conventions, caching semantics) in sections 2.3-2.6 is standard
  public knowledge, not from a fetched file. The AGENTS.md was read to
  line 170 of 533; deeper sections (error-link adding, release channels)
  were not read.
- facebook/react: the fetched CONTRIBUTING.md is a stub (~208 bytes) that
  links elsewhere; the linked guide was not fetched.
- vuejs/core: no CONTRIBUTING.md at repo root; the README links a guide in
  `.github/` which was not fetched.
- sveltejs/kit: the CONTRIBUTING.md was skimmed via targeted search, not
  read end to end.
- vitejs/vite: CONTRIBUTING.md (23.6 KB) was not read in full; specific
  internal workflow claims are avoided in this file.
- tailwindlabs/tailwindcss: application-level conventions (utility usage,
  variants) are docs knowledge, not README knowledge; the README is 37
  lines.
- remix-run/react-router: Framework/Data/Declarative mode details come
  from the README's package table and mode links; the linked docs pages
  were not fetched.
- TanStack/query and TanStack/router: feature bullets are quoted from the
  READMEs; deeper API behavior is general knowledge.
- pmndrs/zustand: the README was read to about line 150 of 513; recipes
  beyond that point (persist, devtools details) were not read.
- pmndrs/react-three-fiber: readme read to about line 130 of 303; the
  TypeScript example beyond that point was only partially seen.
- microsoft/TypeScript: CONTRIBUTING.md was searched for contribution and
  agent rules; build internals beyond the hereby commands were not read.

### 15.3 What a task must re-verify before relying on it

- Any performance claim quoted here (Next.js rebuild timings, fiber "no
  overhead", axum/hono/golang speed talk in the backend file) is the
  project's own claim or common lore, not a measurement taken in this
  task.
- Accessibility guidance in N.4 subsections is Collestro's mapping, not
  something the repos state; verify against the actual component output
  (focus order, labels, contrast) in the produced app.
- Framework behavior differences across versions (React 18 vs 19, Query
  v4 vs v5 option names, Next.js bundler defaults) shift quickly; treat
  code examples as patterns to adapt, not as pinned API references.
- Repo state changes: next.js gained AGENTS.md and lost a root README at
  some point; check the live tree again if this file is used much later
  than 2026-12-07.


### 15.4 Fetch verification log

The following anomalies were encountered and resolved during fetching; they
are recorded so a future reader knows why each repo's evidence looks the way
it does.

- vercel/next.js: README.md was requested at canary, main, and master. All
  three attempts returned 404. The repo page file listing was then fetched
  and confirmed there is no root readme of any casing on canary; the fetch
  was reclassified as "fetched via AGENTS.md + contributing.md" rather than
  "unavailable". jsDelivr's mirror also reported the file missing,
  corroborating the listing.
- pmndrs/react-three-fiber: README.md at master returned 404; the file
  listing showed `readme.md` (lowercase), which fetched cleanly (14.3 KB).
  The name casing is recorded in the status table.
- facebook/react and remix-run/react-router: root CONTRIBUTING.md files
  exist but are tiny stubs (208 and 72 bytes) that link to external guides;
  they were treated as pointers, not as policy text.
- Default branches were discovered from repo page HTML after the REST API
  proved rate-limited; the branches found were canary (next.js), master
  (react-three-fiber), 13.x and 8.3 style release branches elsewhere in the
  backend set, and main for most of this file's repos.
- Each fetched README was sanity-checked for size and head content before
  being quoted; no fetched file was empty, and no quote in this file
  exceeds a handful of lines.
- The quotes in sections 2.1-2.2 and 13.1-13.2 were transcribed from the
  fetched AGENTS.md/contributing.md/README text; ASCII-only transcription
  means punctuation-level differences (curly quotes, asterisks used for
  emphasis) are normalized.

### 15.5 General-knowledge ledger (claims used but not repo-verified)

The N.3-N.6 subsections deliberately use standard public knowledge of these
tools. The table below lists, per repo, the main concepts used from general
knowledge so a reviewer knows exactly what is NOT backed by the fetched
snapshot. All of it is documentation-level knowledge that changes over time
and must be re-checked against current docs during any real task.

| Repo | Concepts used from general knowledge | Where used |
| --- | --- | --- |
| vercel/next.js | App Router file conventions (page/layout/error/loading), server components default, revalidate semantics, caching tiers | 2.3, 2.4, 2.6 |
| facebook/react | Rules of hooks, keys, error boundaries, memoization API, Strict Mode double-invoke | 3.2, 3.3, 3.4, 3.6 |
| vuejs/core | SFC blocks, script setup, defineProps/defineEmits, reactivity loss on destructuring | 4.2, 4.3, 4.6 |
| sveltejs/kit | +page.server vs +page load, form actions, $lib/server protection, svelte-check | 5.2, 5.3, 5.6 |
| vitejs/vite | VITE_ env prefix rule, typed config, aliases, manualChunks, preview server | 6.2, 6.3, 6.6 |
| tailwindlabs/tailwindcss | Utility model, variants, sr-only, content scanning, theme tokens | 7.2, 7.3, 7.5 |
| remix-run/react-router | Loaders/actions, Outlet nesting, Link prefetch, per-segment error boundaries | 8.2, 8.3, 8.6 |
| TanStack/query | queryKey identity contract, staleTime/gcTime, invalidateQueries, SSR isolation | 9.2, 9.3, 9.6 |
| TanStack/router | Generated route types, validateSearch, loader coupling, Start server functions | 10.2, 10.3, 10.5 |
| pmndrs/zustand | useShallow, persist/devtools middleware, createWithEqualityFn beyond README notes | 11.3, 11.4 |
| pmndrs/react-three-fiber | useFrame batching, drei ecosystem, disposal behavior, canvas laziness | 12.3, 12.5, 12.6 |
| microsoft/TypeScript | strict flag family, satisfies, unknown-at-boundaries, exhaustive never checks | 13.2, 13.3, 13.6 |

### 15.6 Ambiguities noticed in the fetched material

- TanStack Router's repo description says "client-first, server-capable"
  while its feature list leads with loaders and caching; section 10 treats
  both as true and frames the URL as the shared channel rather than
  picking a side.
- vercel/next.js's AGENTS.md is written for AI agents and humans at once;
  its watch-build "default agent rule" presumes a repo-development context
  (working on Next.js itself), not app development. Sections 2.2 quotes it
  with that context; do not apply pnpm filter commands to app tasks.
- The tailwindlabs repo description ("rapid UI development") differs
  slightly from the README tagline ("rapidly building custom user
  interfaces"); both are recorded in section 7.1 for traceability.
- facebook/react's README example mounts into an element by id
  ("container"), which is fine for embeds but differs from app-framework
  conventions; section 3 keeps the quote but frames raw React as the
  library mode.
- pmndrs/react-three-fiber's "no overhead" claim is the project's own
  performance statement; section 15.3 already flags it as unmeasured here.

### 15.7 Maintenance rules for this file

- Keep the six-subsection skeleton per repo; do not add or remove
  subsections, or cross-referencing by slot number breaks.
- Keep every repo section between roughly 150 and 170 lines; if new facts
  arrive from a re-fetch, replace rather than append inside sections.
- Re-run the fetch procedure (repo page for default branch, raw README at
  that branch, fallbacks for casing) if this file is updated later than
  about a month after 2026-12-07, and update the status table rows.
- Preserve ASCII-only text, straight quotes, and balanced code fences; the
  knowledge-base validator treats non-ASCII prose as a defect.
- Do not introduce star counts or version numbers unless they are
  re-fetched on the update date; this snapshot deliberately contains none.

### 15.8 Relationship to the companion backend file

- The companion file `backend-framework-repos.md` covers the thirteen
  backend repositories (FastAPI through the OpenAPI Specification) fetched
  in the same session with the same method.
- The Collestro concept names (server/client state split, strict types,
  accessibility, performance budgets, error states) are used identically
  in both files, but the prose explaining them is written independently;
  the two files intentionally share no paragraphs.
- When a task spans both files (full-stack feature), read the frontend
  N.5 for the client side, the backend N.5 for the service side, and use
  the OpenAPI section (in the backend file) as the contract between them.

### 15.9 Reader's bottom line

- Everything tagged (README), (repo page metadata), (CONTRIBUTING), or
  (AGENTS.md) in this file was verified against fetched bytes on
  2026-12-07.
- Everything else is standard public practice, clearly listed in 15.5, and
  should be treated as strong defaults that still require verification
  against the tool's current documentation during a live task.
- The strongest repo-derived signals in this snapshot are: Next.js's
  agent-facing build/test rules, TypeScript's contribution governance,
  zustand's immutability contract, Vite's typed-tooling claims, and the
  SvelteKit/Vite issue-triage boundary.


### 15.10 Reproducible fetch procedure

For future updates, the exact retrieval order used in this snapshot, so the
same provenance tags can be regenerated:

1. Fetch the GitHub repository page HTML and extract the default branch
   from the embedded JSON ("defaultBranch") and the description string.
2. Request the README from raw.githubusercontent.com at the discovered
   default branch, trying these filenames in order: README.md, README.rst,
   readme.md, Readme.md.
3. If the default-branch attempt fails, retry main, then master, before
   declaring the repo unavailable.
4. Fetch CONTRIBUTING.md from the branch that supplied the README, trying
   CONTRIBUTING.md, then .github/CONTRIBUTING.md, then CONTRIBUTING.rst.
5. Record fetched byte sizes in the status table so a later snapshot can
   prove what changed.
6. If a README cannot be found but the repo page loads and equivalent root
   files (AGENTS.md, contributing.md) exist, classify as FETCHED with an
   explanatory note rather than UNAVAILABLE; only true network failure or
   a missing repository justifies UNAVAILABLE.

### 15.11 How to reuse the N.3 examples

- The good/bad example pairs are pattern sketches, not drop-in code: they
  omit imports, styling, and project conventions on purpose so the pattern
  is visible.
- When adapting an example, keep its annotation discipline: state in one
  sentence why the good version is good and why the bad version fails;
  unannotated snippets lose their teaching value in review.
- Do not copy the bad examples into a task even as scaffolding; several
  contain deliberate defects (index keys, missing aborts, secret leaks)
  that are embarrassing if they ship.
- Examples in this file use ASCII identifiers and comments so they render
  identically in terminals and in the knowledge-base UI.
- If a task's stack differs (Vue instead of React, Jest instead of Vitest),
  translate the pattern rather than the syntax; the principle (server
  first, keys stable, errors explicit) is the transferable part.


### 15.12 Document changelog

- 2026-12-07: initial version. Twelve frontend repositories fetched, twelve
  content sections written, zero repos unavailable. Status table and
  not-verified ledger generated from the same fetch session.
- Known gaps at publication: REST API metadata (stars, topics, license
  fields) absent due to rate limiting; six CONTRIBUTING guides read only by
  targeted search; two READMEs partially read (zustand, react-three-fiber)
  with read ranges recorded in 15.2.
- Planned maintenance: re-fetch before the next major knowledge-base
  release; re-check next.js root files first, since that repo has already
  changed its top-level structure once (README removed in favor of
  AGENTS.md and other guides).


### 15.13 Quick answers index

- "Which framework should I scaffold?" -> sections 2.5, 5.5, 10.5: Next.js
  for React full-stack, SvelteKit for Svelte, TanStack Start for
  type-safety-first React SSR, plain Vite for client-only SPAs.
- "Where do I put server data?" -> 9.4 and 2.4 (query cache and server
  components), never in zustand stores (11.5).
- "How do I keep URLs meaningful?" -> 8.2 and 10.2 (loaders plus validated
  search params).
- "What typing bar applies?" -> 13.2 and 13.5 (strict mode, typed
  boundaries), plus each repo's typed-API claims.
- "What must every screen have?" -> error and loading states per segment
  (2.4, 5.4, 8.4, 10.4) and keyboard-visible focus styling (7.4).

