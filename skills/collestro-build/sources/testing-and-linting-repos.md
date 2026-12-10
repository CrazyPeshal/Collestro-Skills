# Testing and Linting Repositories - Reference Sources for the Collestro Build Skill

This file is a research source for the Collestro build skill, not a rulebook.
It records what twelve widely used testing and linting repositories publish
about themselves, and it deliberately separates that first-hand material from
general engineering knowledge. Statements tagged [repo] come from the
repository's own README as fetched on 2026-12-07. Statements tagged [std] are
standard public knowledge - textbook material, widely shared style guides,
and long-standing community practice - and are never attributed to the
repository, even when the repository would agree with them. Statements tagged
[inferred] are this file's own judgements, marked so a reader can weigh them.
Where anything here disagrees with a direct user instruction in a build task,
the user instruction wins.

## Table of contents

- [1. How to read this file](#1-how-to-read-this-file)
- [2. Playwright (microsoft/playwright)](#2-playwright-microsoftplaywright)
- [3. Vitest (vitest-dev/vitest)](#3-vitest-vitestdevvitest)
- [4. Cypress (cypress-io/cypress)](#4-cypress-cypressiocypress)
- [5. React Testing Library (testing-library/react-testing-library)](#5-react-testing-library-testinglibraryreact-testing-library)
- [6. JUnit 5 (junit-team/junit5)](#6-junit-5-junitteamjunit5)
- [7. MockK (mockk/mockk)](#7-mockk-mockkmockk)
- [8. Kotest (kotest/kotest)](#8-kotest-kotestkotest)
- [9. pytest (pytest-dev/pytest)](#9-pytest-pytestdevpytest)
- [10. GoogleTest (google/googletest)](#10-googletest-googlegoogletest)
- [11. Prettier (prettier/prettier)](#11-prettier-prettierprettier)
- [12. ESLint (eslint/eslint)](#12-eslint-eslinteslint)
- [13. Biome (biomejs/biome)](#13-biome-biomejsbiome)
- [14. Decision guide: which test tool for which layer](#14-decision-guide-which-test-tool-for-which-layer)
- [15. Status table](#15-status-table)
- [16. What was not verified](#16-what-was-not-verified)

## 1. How to read this file

Status legend:

- [repo]     - fact taken from the repository's own README during the
  2026-12-07 fetch described below.
- [std]      - standard public knowledge: established practice or community
  consensus that this file does not credit to the repository.
- [inferred] - a conclusion drawn by this file rather than published by the
  project.
- OK / unavailable - fetch status of the repository at review time.

Method:

1. The GitHub project page for each assigned URL was fetched first.
2. Where the page alone was not enough, the README was fetched from
   raw.githubusercontent.com on the default branch - main first, master
   where main did not serve a README - and the branch used is recorded in
   Section 15.
3. Notes were written from README text only. Issue trackers, chat logs,
   release notes, and other repository files were not mined, except where a
   README pointed at them and the pointer itself is quoted here.
4. Short wording that matters is quoted in double quotes; longer paraphrases
   stay unquoted but tagged.

How to use this file in a Collestro build task:

- Use it to choose tools, shape suites, and explain choices in the user's
  own vocabulary.
- When the user wants a source for a specific claim, cite the project's
  documentation URL, not this file.
- [std] material is fair background for any task but is never written up as
  "the repo says".
- Repos marked unavailable contribute no repo-derived facts; their entries
  are status lines plus clearly labeled standard knowledge.

## 2. Playwright (microsoft/playwright)

Fetch status at 2026-12-07: OK. README read from the main branch.
Documentation site linked from the README: https://playwright.dev.

### 2.1 What it is (repo-derived facts only)

[repo] The README calls Playwright "a framework for web automation and
testing" that "drives Chromium, Firefox, and WebKit with a single API - in
your tests, in your scripts, and as a tool for AI agents."

[repo] One README table presents five entry points: Playwright Test, a test
runner "built for end-to-end testing"; a Playwright CLI aimed at coding
agents; a Playwright MCP server that gives AI agents "full browser control"
through structured accessibility snapshots; the plain Playwright Library for
automation scripts; and a VS Code extension for authoring and debugging.

[repo] The cross-browser support table lists Chromium, WebKit, and Firefox
on Linux, macOS, and Windows, with headed and headless execution on all
platforms, and notes that Chromium runs "Chrome for Testing" by default.

[repo] An "Other Languages" section states Playwright is also available for
Python, .NET, and Java, each with its own documentation site.

[std] The community usually sums this up as Microsoft's Node-first browser
automation library, with bindings for other languages maintained as sibling
projects. Those sibling repos were not fetched; this file reports only what
the microsoft/playwright README itself says.

### 2.2 What it enforces (conventions, API contracts, guidance the tool publishes)

[repo] Test files import `test` and `expect` from `@playwright/test`; every
README example is an async function receiving a `page` fixture, and none of
them constructs a browser by hand inside the test body.

[repo] Assertions are "web-first": `expect(page).toHaveTitle(...)` and
locator assertions "automatically retry until conditions are met"; the README
advertises auto-waiting for elements to be actionable and "no artificial
timeouts".

[repo] Locators mirror users: `getByRole`, `getByLabel`, `getByPlaceholder`,
and `getByTestId` are the four locator forms the README demonstrates.

[repo] Isolation is a stated contract: "Each test runs in its own browser
context - equivalent to a fresh browser profile." Login state is saved once
with `storageState` and reused via `test.use({ storageState: 'auth.json' })`.

[repo] Configuration lives in `playwright.config.ts`; the README shows
`trace: 'on-first-retry'` inside the config's `use` block, plus
`npx playwright show-trace trace.zip` as the inspection workflow.

[repo] Parallelism is a default, not an opt-in: "Tests run in parallel across
all configured browsers, in headless mode by default."

[std] The resulting convention: an end-to-end suite is its own workspace with
a config file, fixtures, an isolation strategy, and an artifacts strategy -
not loose scripts scattered through application code.

### 2.3 Patterns worth copying (annotated examples)

[std] Good: express intent in user terms and wait on state, never on clocks.

```ts
import { test, expect } from '@playwright/test';

test('cart shows the added item', async ({ page }) => {
  await page.goto('/products/42');
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByRole('status')).toContainText('Added');
  await page.getByRole('link', { name: 'Cart' }).click();
  await expect(page.getByRole('listitem')).toHaveCount(1);
});
```

Why it is good [std]:

- roles and accessible names describe what a user perceives, so markup
  refactors that keep semantics do not break the test;
- `toHaveCount` retries until the state holds, so no sleeps are needed;
- one behavior per test keeps a red run explainable from the log alone.

[std] Bad: implementation-bound selectors and manual timing.

```ts
// Anti-pattern; do not copy into a build task.
await page.goto('/products/42');
await page.waitForTimeout(3000);      // fixed sleep instead of waiting on state
await page.click('#btn-add-42');      // id bound to markup details
const n = await page.$$('.cart li');  // raw handles, no auto-waiting
if (n.length !== 1) throw new Error('wrong');
```

[std] The bad version passes on a fast machine and fails on a slow one, hides
a broken UI behind the sleep, and breaks on any markup change. The published
locator and auto-wait guidance exists to steer suites toward the first shape.

### 2.4 Laws and principles it embodies

- [std] Test observable behavior, not implementation: role- and label-based
  locators make user-visible state the interface under test, which is why
  they survive redesigns that CSS-class selectors do not.
- [std] Determinism over wall-clock timing: auto-waiting and retrying
  assertions are the tool's answer to sleeps, the classic source of flakes.
- [std] Fast feedback: default parallelism, trace viewer, codegen, and headed
  debug mode all shorten the diagnose-then-fix cycle after a red run.
- [std] Test through the same entry point users have: real browser engines on
  all three platforms, so what gets verified is what ships.
- [inferred] A UI suite is itself a product surface; it deserves config,
  fixtures, review discipline, and artifact hygiene like any other code.

### 2.5 How to apply it in a Collestro build task

Reach for Playwright when:

- the task asks for end-to-end, browser, UI, cross-browser, or visual
  testing of a web application, or for page screenshots and PDFs;
- the project already has `@playwright/test`, a `playwright.config.*` file,
  or generated tests in an e2e folder;
- CI must run a headless browser and upload traces on failure.

Reach for something else when:

- the goal is component testing in isolation - a DOM-level runner plus
  React Testing Library is faster and cheaper than full browser runs;
- the deliverable is not a browser application (CLI, backend service,
  library, or batch job);
- the user already picked a different e2e tool - do not introduce a second
  e2e framework alongside it.

Practical defaults [inferred]: one config project per browser the user
actually cares about; `baseURL` read from the environment; traces enabled on
retry; test artifacts written to a directory version control ignores; test
names phrased as behaviors, never as page names.

### 2.6 Verification and common mistakes

Verify before relying on any detail above:

- the README is release-coupled; the CLI and MCP surfaces are recent
  additions, so confirm capabilities against the installed version
  (`npm ls @playwright/test`) before quoting them to the user;
- the README does not document Python, Java, or .NET syntax; read the
  per-language documentation it links before writing code in those stacks.

Common mistakes in build tasks [std]:

- "fixing" a flaky test by adding `waitForTimeout` instead of waiting on
  state;
- selecting by CSS classes or element order instead of accessible names;
- sharing one logged-in browser across tests, creating order-dependent
  failures, instead of reusing saved storageState per worker;
- committing traces, screenshots, and videos to the repository instead of
  uploading them as CI artifacts from an ignored directory.

## 3. Vitest (vitest-dev/vitest)

Fetch status at 2026-12-07: OK. README read from the main branch.
Documentation site linked from the README: https://vitest.dev.

### 3.1 What it is (repo-derived facts only)

[repo] The README tagline: "Next generation testing framework powered by
Vite." The credits section thanks the Jest team for "a delightful testing
API", the uvu project, and the Vite team - a public admission of ancestry.

[repo] The feature list includes: Vite's "config, transformers, resolvers,
and plugins. Use the same setup from your app!"; Jest-compatible snapshot
testing; Chai built in for assertions "with Jest expect compatible APIs";
"Smart & instant watch mode, like HMR for tests!"; native code coverage via
v8 or istanbul; "Jest-compatible mocking, stubbing, and spies"; JSDOM and
happy-dom for DOM and browser API mocking; Browser Mode for running
component tests in the browser; component-testing support named for Vue,
React, Svelte, Lit, and Marko; benchmarking with Tinybench; Projects
support; expect-type for type-level testing; "ESM first, top level await";
out-of-the-box TypeScript and JSX; filtering, timeouts, and concurrency
controls; sharding support; and reporting of uncaught errors.

[repo] A hard requirement line pins the toolchain: "Vitest requires
Vite >=v6.4.0 and Node >=v22.12.0."

[repo] The README example mixes both assertion dialects - Chai's
`expect(true).to.be.true` alongside Jest-style `expect(1 + 1).toEqual(2)` -
plus `toMatchSnapshot()`, and runs with plain `npx vitest`.

[repo] License line: MIT, "2021-Present VoidZero Inc. and Vitest
contributors".

[std] In community practice Vitest is the default unit and component test
runner for Vite-based JavaScript and TypeScript projects, and a frequent
Jest replacement in new TypeScript codebases.

### 3.2 What it enforces (conventions, API contracts, guidance the tool publishes)

[repo] Tests import their building blocks from the package itself:
`import { assert, describe, expect, it } from 'vitest'`.

[repo] Two assertion dialects are published as first-class: Chai's fluent
style and Jest's `expect` style. A suite may mix them; both are supported
API surfaces, as the README's own example demonstrates.

[repo] Snapshots are "Jest Snapshot" compatible, and mocking, stubbing, and
spies are "Jest-compatible" - the compatibility itself is the contract.

[repo] Coverage is pluggable between the v8 and istanbul providers rather
than being one hard-wired reporter.

[repo] DOM support is explicit, not silent: JSDOM and happy-dom are named for
"DOM and browser API mocking", and Browser Mode is the published route for
running component tests in a real browser.

[repo] Multi-package work is a first-class concern through "Projects
support", with sharding listed for splitting runs across machines.

[std] The convention that follows: colocate specs next to the code under
test, keep one runner per repository, and let the shared Vite config resolve
aliases and transforms instead of duplicating build logic for tests.

### 3.3 Patterns worth copying (annotated examples)

[std] Good: small behavior-focused units with the error path covered too.

```ts
import { describe, expect, it } from 'vitest';

describe('formatPrice', () => {
  it('rounds half up to two decimals', () => {
    expect(formatPrice(1.005, 'EUR')).toBe('1.01');
  });

  it('rejects a negative amount', () => {
    expect(() => formatPrice(-1, 'EUR')).toThrow(/negative/);
  });
});
```

Why it is good [std]: each case names one behavior; the error path is tested
as deliberately as the happy path; assertions check outputs, not internal
call order.

[std] Bad: a test that runs code but proves nothing.

```ts
// Anti-pattern: no assertions, only side effects.
it('works', () => {
  const result = formatPrice(1.005, 'EUR');
  console.log('result is', result);
});
```

[std] The bad shape fails only if the function throws, hides regressions
behind console noise, and cannot fail for the right reason. Keep one
assertion cluster per behavior and delete tests that cannot fail.

### 3.4 Laws and principles it embodies

- [std] Test behavior, not implementation: assertions belong on outputs and
  user-visible state, never on private call graphs.
- [std] Deterministic tests: fixed clock and locale, no dependence on network
  or leftover filesystem state, so a green suite stays green.
- [std] Fast feedback: watch mode modeled on hot module replacement makes the
  edit-test loop take seconds, not minutes - the reason the tool exists.
- [std] Isolation and scale: Projects and sharding keep suites scoped and
  parallel so a monorepo does not collapse into one serial run.
- [inferred] Reuse the app's build pipeline for tests: when the runner shares
  Vite's transform pipeline, "works in the app but fails in tests" bugs
  mostly disappear.

### 3.5 How to apply it in a Collestro build task

Reach for Vitest when:

- the project is Vite-based or already has a `vitest.config.*` or
  `vite.config.*`, and the task needs unit or component tests;
- the user asks to migrate from Jest and wants familiar expect, snapshot,
  and mocking APIs in an ESM and TypeScript setup;
- a monorepo needs per-package runs or CI sharding.

Reach for something else when:

- the project standardized on Jest with plugins the user wants to keep, and
  no migration was requested;
- the task is end-to-end browser testing - that is Playwright or Cypress
  territory, not a unit runner's job;
- the stack is not JavaScript or TypeScript at all.

Practical defaults [inferred]: colocate specs and name them `*.test.ts`;
enable coverage only when the user asked for it; set a DOM environment only
for suites that touch the DOM, not globally.

### 3.6 Verification and common mistakes

Verify before relying on any detail above:

- the requirements line (Vite and Node floors) moves with each major
  release; check the installed version with `npx vitest --version` and the
  local lockfile before writing config;
- the feature list describes the latest release, not whatever version the
  user's project pins.

Common mistakes in build tasks [std]:

- asserting on component internals or spying on private functions instead of
  testing rendered output;
- snapshotting whole pages, so every review of a snapshot diff becomes a
  rubber stamp;
- setting a DOM environment globally, then wondering why node-only suites
  got slower;
- duplicating build configuration in the test setup instead of importing the
  app's Vite config, which drifts apart over time.

## 4. Cypress (cypress-io/cypress)

Fetch status at 2026-12-07: OK. README read from the master branch.
Documentation site linked from the README: https://docs.cypress.io.

### 4.1 What it is (repo-derived facts only)

[repo] The README describes Cypress as "a JavaScript and TypeScript testing
framework for end-to-end and component testing" where tests "run in a real
browser" and failures can be rewound, "on your machine, CI, or your coding
agent."

[repo] A wider sentence frames it as "a quality platform for teams shipping
modern web applications. It tests anything that runs in a browser, on your
machine and in CI."

[repo] Named capabilities in the README: end-to-end and component testing
"in a real browser, re-running your tests every time you save";
"Time-travel debugging that snapshots each step of a test"; `cypress tap`
"to drive Cypress with an AI agent from your terminal, so it can run specs,
read failures, and fix them as it codes"; continuous runs with GitHub
Actions, GitLab, CircleCI, Jenkins, and other CI providers; and Cypress
Cloud for Test Replay, accessibility checks, and UI Coverage.

[repo] Installation is a dev dependency: `npm install cypress --save-dev`
(the README shows Yarn, pnpm, and Bun variants too), with `npx cypress open`
as the quick start that opens the interactive runner.

[repo] An ecosystem section points to a plugins directory "covering
everything from visual testing and accessibility to authentication and
reporting."

[repo] License line: MIT.

### 4.2 What it enforces (conventions, API contracts, guidance the tool publishes)

[repo] Cypress runs the test loop from its own interactive runner: you open
it once (`npx cypress open`) and it re-runs specs on save. The README treats
the app as the primary workflow, with headless CI runs as the second.

[repo] Specs live in a Cypress project layout the runner understands; the
README's guidance assumes specs that the app UI and the agent can both
drive, and `cypress tap` is the documented terminal channel for agents to
run specs and read failures.

[repo] The README is explicit that tests can be driven by coding agents:
"Give your coding agent the official Cypress skills so it writes, runs, and
debugs tests the Cypress way" (`npx skills add cypress-io/ai-toolkit`).

[repo] Cloud features are framed as operational contracts: replay failed CI
runs with Test Replay, catch accessibility barriers, and see "what your
tests never reach" with UI Coverage.

[std] The convention the tool is known for in community practice: commands
chained in order (`cy.visit`, `cy.get`, `cy.click`), automatic waiting
between commands, and queries limited to things a user can reach, which
keeps specs readable as behavior scripts.

### 4.3 Patterns worth copying (annotated examples)

[std] Good: read like a user narrating a session.

```js
describe('login', () => {
  it('rejects a wrong password with an inline error', () => {
    cy.visit('/login');
    cy.findByLabelText(/username/i).type('ada');
    cy.findByLabelText(/password/i).type('wrong-password');
    cy.findByRole('button', { name: /sign in/i }).click();
    cy.findByRole('alert').should('contain.text', 'Invalid credentials');
  });
});
```

Why it is good [std]: each line is one user action or one observable
outcome; no waits are inserted; the assertion is on visible text, not on
internal state.

[std] Bad: conditional logic and sleeps inside a spec.

```js
// Anti-pattern: turns a test into a script nobody trusts.
cy.visit('/login');
cy.wait(5000);
if (Cypress.$('.error').length === 0) {
  cy.reload(); // retry logic hidden in the test
}
cy.get('.error').should('exist');
```

[std] Conditionals make the outcome path-dependent, the fixed sleep wastes
time and still races, and retries inside the test mask real defects. Cypress
community guidance keeps specs linear precisely so a failure has one cause.

### 4.4 Laws and principles it embodies

- [std] Test observable behavior: a spec is a sequence of user-visible
  actions and outcomes, not a walk through component internals.
- [std] Deterministic tests: automatic waiting replaces sleeps; a spec
  should have exactly one path through its actions.
- [std] Fast feedback: re-run on save, time-travel snapshots, and Test
  Replay all exist to shorten the distance between a red run and its cause.
- [std] Test through the real browser: the same rendering surface the user
  has, for both whole-app flows and single components.
- [inferred] Debuggability is a first-class feature: a test tool that
  records its own runs changes how teams argue about failures.

### 4.5 How to apply it in a Collestro build task

Reach for Cypress when:

- the project already has Cypress installed, a `cypress.config.*` file, or
  a `cypress/` folder with specs;
- the task asks for end-to-end or component tests in a real browser and the
  user wants an interactive runner while developing;
- the team wants agent-driven test authoring (`cypress tap`, the skills
  package) as part of the workflow.

Reach for something else when:

- Playwright is already established in the repo - one e2e framework per
  project;
- the target is a non-browser surface (API-only service, CLI, library);
- the user needs browser engines or parallelization patterns the team's
  existing tooling already provides better.

Practical defaults [inferred]: keep specs linear and short; put reusable
login flows behind custom commands; never encode sleep-based retries; make
CI run the same specs headlessly the developer just watched pass locally.

### 4.6 Verification and common mistakes

Verify before relying on any detail above:

- the README's Cloud, `cypress tap`, and skills features are recent and
  product-coupled; confirm what the installed `cypress` version supports
  (`npx cypress version`) before promising them;
- component testing support depends on bundler integration; check the
  project's config rather than assuming it is enabled.

Common mistakes in build tasks [std]:

- adding `cy.wait(N)` to "stabilize" specs instead of asserting on state;
- branching inside tests to accommodate flaky app behavior;
- mixing two e2e frameworks in one repo, doubling CI time and maintenance;
- writing specs against `data-*` hooks nobody owns, then wondering why they
  rot after redesigns.

## 5. React Testing Library (testing-library/react-testing-library)

Fetch status at 2026-12-07: OK. README read from the main branch.
Documentation site linked from the README: https://testing-library.com/react.

### 5.1 What it is (repo-derived facts only)

[repo] The README's one-line description: "Simple and complete React DOM
testing utilities that encourage good testing practices."

[repo] "The problem" section states the goal precisely: tests that "avoid
including implementation details of your components", so that refactors -
"changes to implementation but not functionality" - do not break tests and
slow the team down.

[repo] "The solution" section: "The React Testing Library is a very
lightweight solution for testing React components. It provides light utility
functions on top of react-dom and react-dom/test-utils, in a way that
encourages better testing practices."

[repo] The primary guiding principle, quoted twice in the README: "The more
your tests resemble the way your software is used, the more confidence they
can give you."

[repo] Installation note: distributed via npm as a devDependency; from RTL
version 16, `@testing-library/dom` must also be installed; versions 13+
require React v18. Peer dependencies are `react`, `react-dom`, and (from
v16) `@testing-library/dom`.

[repo] The README recommends `@testing-library/jest-dom` for its custom
matchers ("jest-dom adds handy assertions to Jest and is recommended, but
not required").

[repo] The Hooks section advises against testing single-use custom hooks in
isolation: "It's better to test the component that's using the hook rather
than the hook itself."

### 5.2 What it enforces (conventions, API contracts, guidance the tool publishes)

[repo] The API contract centers on three verbs: `render` mounts a component,
queries find elements, and `fireEvent` (or the companion user-event library
[std]) simulates interaction. The README examples use `screen` as the query
surface.

[repo] Query semantics are a published contract: "query* functions will
return the element or null if it cannot be found", while "get* functions
will return the element or throw an error if it cannot be found."

[repo] Selectors should survive content tweaks: the README example notes
"the queries can accept a regex to make your selectors more resilient to
content tweaks and changes," and queries like `getByLabelText` target
labels, not internals.

[repo] Async UI is handled with `findBy*` queries - the README's login
example awaits `screen.findByRole('alert')` after a submit.

[repo] Network stubbing guidance: "We recommend using Mock Service Worker ...
to declaratively mock API communication in your tests instead of stubbing
window.fetch, or relying on third-party adapters."

[std] The published philosophy boils down to a rule build tasks can reuse:
query by what a user perceives (role, label, text), and reserve test ids for
the small remainder.

### 5.3 Patterns worth copying (annotated examples)

[std] Good: test what the user sees, including the async update.

```jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

test('shows an error after a failed submit', async () => {
  render(<LoginForm />);
  await userEvent.type(screen.getByLabelText(/password/i), 'nope');
  await userEvent.click(screen.getByRole('button', { name: /sign in/i }));
  expect(await screen.findByRole('alert')).toHaveTextContent(/invalid/i);
});
```

Why it is good [std]: interaction goes through the accessibility surface;
the async assertion uses `findBy*` instead of sleeping; the expected text is
user-visible copy.

[std] Bad: reach into the component instance.

```jsx
// Anti-pattern: implementation detail under test.
const wrapper = shallow(<LoginForm />);
wrapper.find('[data-internal="submit-handler"]').simulate('click');
expect(wrapper.state('loading')).toBe(true);   // internal state, not behavior
expect(wrapper.instance().handleAuth).toHaveBeenCalled();  // private function
```

[std] The bad version breaks on every refactor that keeps behavior, encodes
internal names, and would pass while the user sees nothing. The README's
"problem" statement is a direct argument against this style.

### 5.4 Laws and principles it embodies

- [std] Test behavior, not implementation: the guiding principle is the
  cleanest one-line statement of this law in the whole testing ecosystem.
- [std] Deterministic tests: async updates are awaited through queries, so
  suites do not race the event loop or sleep.
- [std] Fast feedback: DOM-level rendering is much faster than full browser
  runs, enabling many small component tests inside the inner loop.
- [std] Accessibility as the contract: role- and label-based queries nudge
  components toward being operable by assistive technology.
- [inferred] Utilities should be few: a small API keeps tests readable, and
  the library's own principles say implementations "should be simple and
  flexible."

### 5.5 How to apply it in a Collestro build task

Reach for React Testing Library when:

- the task adds or changes React components and the repo tests with RTL
  already (`render(` in `*.test.*` files is the tell);
- the user asks for component tests that "don't test implementation";
- a runner (Vitest or Jest) exists and only DOM-environment wiring is
  missing.

Reach for something else when:

- the app is not React (the Testing Library family has per-framework
  siblings, but this repo is the React one);
- the check needs real layout, styles, or cross-browser behavior - that is
  Playwright or Cypress territory;
- the user wants to test a one-off hook in isolation; the README itself
  advises testing the component using it instead.

Practical defaults [inferred]: pair with jest-dom matchers; prefer
user-event over raw `fireEvent` for realism; keep cleanup enabled; one
behavior per test, named after the user outcome.

### 5.6 Verification and common mistakes

Verify before relying on any detail above:

- the peer dependency rules changed across majors (v13 requiring React 18,
  v16 requiring `@testing-library/dom`); read the installed package's
  metadata before wiring installs;
- matchers like `toBeInTheDocument` come from jest-dom, not from RTL itself -
  configure the import or the assertions will not exist.

Common mistakes in build tasks [std]:

- querying by `getByTestId` everywhere when roles and labels are available;
- mixing `get*` with async updates, causing races that `findBy*` would
  prevent;
- asserting component state or instance methods instead of rendered output;
- forgetting that `screen` queries throw on zero matches - use `queryBy*`
  only to assert absence.

## 6. JUnit 5 (junit-team/junit5)

Fetch status at 2026-12-07: OK. README read from the main branch.
Documentation linked from the README: https://docs.junit.org.

### 6.1 What it is (repo-derived facts only)

[repo] The README states plainly: "This repository is the home of JUnit
Platform, Jupiter, and Vintage." The three artifacts ship to Maven Central
under the `org.junit.platform`, `org.junit.jupiter`, and `org.junit.vintage`
group ids, per the README's dependency metadata badges.

[repo] The README's release list shows the project's cadence: a general
availability release and a milestone preview are published side by side
(the README names a 6.x GA and a 6.x milestone, released months apart).

[repo] Documentation pointers: a User Guide, Javadoc, Release Notes, and a
separate examples repository, all linked from the README and hosted under
docs.junit.org.

[repo] Build facts: "You need JDK 25 to build JUnit", Gradle toolchains
"are used to detect and potentially download additional JDKs", all modules
build with `./gradlew build`, and local consumption uses
`./gradlew publishToMavenLocal`.

[repo] Project infrastructure named in the README: GitHub Actions CI, JaCoCo
coverage published to Codecov, Develocity build scans, build cache, and
predictive test selection; contributions follow CONTRIBUTING.md with an
`up-for-grabs` issue label; help goes to Stack Overflow (tag junit5) and
GitHub Discussions.

[std] Community knowledge fills in the roles the short README does not
spell out: Jupiter is the annotation-driven programming and extension model
for writing tests; Platform is the launcher API that IDEs and build tools
run; Vintage lets existing JUnit 3/4 tests run under the new platform.

### 6.2 What it enforces (conventions, API contracts, guidance the tool publishes)

[repo] The project publishes modules as independently versioned Maven
artifacts, and the README directs consumers to the User Guide's dependency
metadata for the full artifact list - the packaging is the contract.

[repo] The build requires a current JDK and delegates JDK selection to
Gradle toolchains; contributors are told to build with the wrapper
(`./gradlew build`), which pins the build tool version for everyone.

[repo] Testing the framework itself uses JaCoCo with a documented local
report command, signaling that coverage is part of the project's own
verification loop.

[repo] The release process is published: GA and milestone lines run in
parallel, so consumers can pin stable or preview deliberately.

[std] For users of the framework, the conventions are well known: one
public test class per concern, `@Test` methods named after behavior,
lifecycle annotations for setup and teardown, extension points instead of
inheritance, and parameterized tests for input matrices.

### 6.3 Patterns worth copying (annotated examples)

[std] Good: behavior-named tests with clear lifecycle and parameters.

```java
class PriceFormatterTest {

    private PriceFormatter formatter;

    @BeforeEach
    void setUp() {
        formatter = new PriceFormatter(Locale.US);
    }

    @Test
    void roundsHalfUpToTwoDecimals() {
        assertEquals("$1.01", formatter.format(new BigDecimal("1.005")));
    }

    @ParameterizedTest
    @ValueSource(strings = {"-1", "-0.001"})
    void rejectsNegativeAmounts(String amount) {
        assertThrows(IllegalArgumentException.class,
                () -> formatter.format(new BigDecimal(amount)));
    }
}
```

Why it is good [std]: method names read as requirements; setup is
centralized; the invalid-input matrix is one parameterized method instead of
five copy-pasted ones.

[std] Bad: a test class coupled to global state.

```java
// Anti-pattern: order-dependent, shared mutable state.
static Map<String, Account> accounts = new HashMap<>();   // shared field

@Test
void createAccount() {
    accounts.put("a", new Account("a"));                  // leaks to next test
}

@Test
void findAccount() {
    assertNotNull(accounts.get("a"));                     // passes only if run after
}
```

[std] JUnit's lifecycle contract exists so tests are independent; shared
static state makes the suite order-dependent and unshrinkable. Reset state
in setup, or inject it through fixtures.

### 6.4 Laws and principles it embodies

- [std] Test behavior, not implementation: test methods document the
  behavior they verify; assertion messages name intent.
- [std] Deterministic tests: independent tests with clean lifecycle are the
  framework's core promise; anything global breaks it.
- [std] Fast feedback: the platform's launcher model is designed so IDEs and
  build tools run exactly the tests that matter, immediately.
- [std] Extensibility over intrusion: extensions and parameter resolution
  replace framework hooks in business code.
- [inferred] A mature ecosystem keeps old tests running (Vintage) while the
  new model lands (Jupiter) - migration is a first-class concern, not an
  afterthought.

### 6.5 How to apply it in a Collestro build task

Reach for JUnit 5 when:

- the task is a Java (or Kotlin-on-JVM) project with Maven or Gradle and
  needs unit or integration tests;
- the repo already declares `org.junit.jupiter` dependencies or runs tests
  through the platform;
- the user wants parameterized tests, lifecycle control, or an extension
  model replacing legacy JUnit 4 rules.

Reach for something else when:

- the language is Kotlin and the user wants Kotest's style and assertions -
  MockK still pairs with either;
- the project is pinned to JUnit 4 by legacy tooling and no migration was
  requested;
- the build does not resolve Maven Central artifacts (air-gapped setups
  need the user's own repository policy first).

Practical defaults [inferred]: use the BOM or the aggregated `junit-jupiter`
artifact to keep versions aligned; keep test sources in the standard test
source set; let Gradle's toolchain handle the JDK rather than hardcoding
paths.

### 6.6 Verification and common mistakes

Verify before relying on any detail above:

- release lines move; the README's version numbers are a snapshot, so read
  the User Guide for the current artifact set instead of copying this
  file's numbers;
- module roles (Platform/Jupiter/Vintage) are stated here as standard
  knowledge, not quoted from the short README - confirm against the User
  Guide when precision matters.

Common mistakes in build tasks [std]:

- mixing JUnit 4 and 5 annotations in one class, then blaming the runner
  for tests that "do not run";
- sharing static state between tests instead of using setup and teardown;
- asserting with `assertTrue(x.equals(y))` instead of `assertEquals`,
  losing the diff in the failure message;
- ignoring the Vintage engine when migrating, then reclassifying all old
  tests as broken.

## 7. MockK (mockk/mockk)

Fetch status at 2026-12-07: OK. README read from the master branch.
Documentation site linked from the README: https://mockk.io.

### 7.1 What it is (repo-derived facts only)

[repo] MockK's README opens with the artifacts that matter: a Kotlin
mocking library consumed through `io.mockk:mockk-jvm` on the JVM and
`io.mockk:mockk-android` plus `io.mockk:mockk-agent` on Android, for both
unit and instrumented tests.

[repo] "All you need to get started is just to add a dependency to MockK
library" - the README keeps onboarding to one line, then teaches through
DSL examples.

[repo] The core DSL example carries the library's philosophy in one
sentence: "By default mocks are strict, so you need to provide some
behaviour." The example stubs a method with `every { ... } returns ...`,
exercises it, verifies with `verify { ... }`, and closes with
`confirmVerified(car)`.

[repo] An optional `mockk-bdd` module maps the DSL to BDD vocabulary -
`every`/`coEvery` become `given`/`coGiven`, `verify`/`coVerify` become
`then`/`coThen` - as a published alias table.

[repo] Ecosystem integrations are named rather than built in: springmockk
from Ninja-Squad ("introduced in official Spring Boot Kotlin tutorial") and
quarkus-mockk for Quarkus beans.

[repo] Compatibility notes are published as "Known issues": inline
functions cannot be mocked; on JDK 21+ tests print a dynamic-agent warning
(JEP 451); spies and `mockkStatic` may not work on JDK 16+ due to access
exceptions. The README also states Kotlin 1.4+ support since version 1.13.0.

[repo] The README's feature index lists coverage unusual for mocking
libraries: object mocks, class and enumeration mocks, constructor mocks,
extension and top-level functions, coroutines, private and protected
methods, property backing fields, scoped mocks, and verification with
timeouts, order, and cardinality.

### 7.2 What it enforces (conventions, API contracts, guidance the tool publishes)

[repo] Strictness first: a plain `mockk<Car>()` has no behavior until `every`
stubs it, so each test states exactly which collaborators matter.

[repo] Hygiene switches are published as opt-ins that fail tests:
`checkUnnecessaryStub` verifies "that all stubbed methods are useful - used
at least once", and `ConfirmVerification` calls `confirmVerified` on all
mocks after each test. Both integrate through the JUnit 4 rule or the
JUnit 5 extension.

[repo] Lifecycle is a contract: the JUnit 5 `MockKExtension` calls
`unmockkAll` and `clearAllMocks` in an `@AfterAll` callback unless the test
class opts out with `@MockKExtension.KeepMocks`, and offers
`RequireParallelTesting` for parallel suites.

[repo] Dependency wiring has a documented deterministic mode:
`MockKAnnotations.init(this, useDependencyOrder = true)` applies a
topological sort across `@InjectMockKs` properties and throws
`MockKException` on circular dependencies.

[repo] The README ships a "Usage patterns and anti-patterns" section whose
headers are guidance by themselves: extract shared stubbing blocks, shared
verification blocks, and shared argument matchers; and the anti-patterns
"Don't mock data classes", "Don't mock value classes", and "Don't copy-paste
stubbing and verification blocks."

### 7.3 Patterns worth copying (annotated examples)

[std] Good: mock one collaborator boundary, stub only what this behavior
needs.

```kotlin
@Test
fun `charges card when balance is sufficient`() {
    val ledger = mockk<Ledger>()
    every { ledger.post(any(), any()) } returns Posted

    val result = Checkout(ledger).pay(order, card)

    assertEquals(Posted, result)
    verify(exactly = 1) { ledger.post(order.id, card) }
}
```

Why it is good [std]: the fake stands in for an out-of-process or stateful
dependency; the interaction verified is the behavior; nothing else on the
mock is asserted.

[std] Bad: mocking value-like data, the pattern the README's anti-patterns
section calls out.

```kotlin
// Anti-pattern: mocking a data class adds machinery for nothing.
val invoice = mockk<Invoice>()
every { invoice.total } returns Money(100)
every { invoice.toString() } returns "Invoice(total=100)"  // pure noise
```

[std] Data classes and value classes are cheap to construct and compare;
faking them adds stubbing noise, hides real equality semantics, and breaks
when a copy method appears. Build real instances instead.

### 7.4 Laws and principles it embodies

- [std] Test behavior, not implementation: interaction verification belongs
  at collaborator boundaries, never on internal helpers.
- [std] Deterministic tests: strict mocks surface missing stubs loudly
  instead of returning silent defaults that make tests lie.
- [std] Fast feedback: JVM-level mocks keep tests out of the network and
  the database, which is what keeps a suite fast enough to run always.
- [std] Fail on waste: unnecessary-stubbing checks and verification
  confirmation turn "dead mock code" into test failures.
- [inferred] Mocking needs are a design smell detector: a test that must
  mock ten collaborators is arguing for a smaller unit, not for a bigger
  setup block.

### 7.5 How to apply it in a Collestro build task

Reach for MockK when:

- a Kotlin JVM or Android project needs mocks for collaborators, coroutines,
  objects, or extension functions that Java mocking libraries handle poorly;
- the repo already declares `io.mockk` dependencies or uses
  `@MockK`/`@InjectMockKs` annotations;
- the user wants BDD-style stubbing vocabulary via `mockk-bdd`.

Reach for something else when:

- plain hand-written fakes would be simpler and more honest than a mock -
  MockK itself points at data/value classes as anti-patterns to fake;
- the codebase is pure Java and team convention is a Java mocking library;
- the target function is `inline` or runs on JDK 16+ spies/`mockkStatic`
  paths listed in the README's known issues - check feasibility first.

Practical defaults [inferred]: annotate with `@MockK`/`@InjectMockKs` and
the JUnit extension instead of manual init; enable unnecessary-stubbing
checks; keep `verify` calls to one or two meaningful interactions per test.

### 7.6 Verification and common mistakes

Verify before relying on any detail above:

- the README is long and tracks recent releases closely (dependency-order
  options, extension flags); confirm exact option names against the
  installed MockK version before writing config;
- platform limitations (JDK 16/21 items) depend on the JVM the user's
  project runs - check their toolchain, not this file.

Common mistakes in build tasks [std]:

- verifying every call on a mock, which turns the test into an
  implementation transcript;
- sprinkling `relaxed = true` everywhere, hiding missing stubs until
  production;
- mocking data classes or value classes;
- leaving mocks registered across tests instead of relying on the
  extension's cleanup, causing cross-test contamination.

## 8. Kotest (kotest/kotest)

Fetch status at 2026-12-07: OK. README read from the master branch.
Documentation site linked from the README: https://kotest.io.

### 8.1 What it is (repo-derived facts only)

[repo] The README is deliberately small. Its one description line: "Kotest
is a flexible and comprehensive testing tool for Kotlin with multiplatform
support."

[repo] The README routes all substance elsewhere: "To learn more about
Kotest, visit kotest.io or see our quick start guide", plus a changelog
link and community channels (a Kotlin Slack channel, Stack Overflow tag
"kotest", a contributing guide, and a blog index).

[repo] Infrastructure hints in the badges: a Maven Central artifact named
`io.kotest:kotest-runner-junit5` (the runner ships as a JUnit-platform
runner), a JetBrains IntelliJ plugin, and a master-branch CI badge.

[std] The wider public knowledge this README assumes: Kotest is a toolkit of
three parts - a spec framework with many test styles (FunSpec, StringSpec,
BehaviorSpec, FreeSpec, WordSpec, FeatureSpec, ExpectSpec, DescribeSpec and
more), an assertions library, and a property-testing module - running on
JVM, JavaScript, and Native, formerly known as KotlinTest.

[std] Community guidance: pick one spec style per codebase, use the
assertions module or a JUnit assertion set consistently, and reach for
property testing when input domains are large.

### 8.2 What it enforces (conventions, API contracts, guidance the tool publishes)

[repo] The README's own contract is navigational: docs and quick start live
at kotest.io, releases at the changelog, questions in Slack and Stack
Overflow with the "kotest" tag, contributions via CONTRIBUTING.md.

[repo] The artifact naming (`kotest-runner-junit5`) commits the JVM runner
to the JUnit platform contract, which is why IDEs and build tools can run
Kotest suites without special plugins.

[inferred] A "flexible and comprehensive" positioning plus a multiplatform
claim enforces a convention of choice: the framework expects teams to pick
a style and stay consistent rather than prescribing one.

[std] The framework conventions practitioners follow: spec classes extend a
style class and declare tests inside an initializer block; lifecycle hooks
are `beforeEach`/`afterEach`-style overrides or `TestListener`s; tests are
isolated by instance or per-spec configuration; assertions use infix
helpers like `shouldBe` or the `assertSoftly` block for grouped failures.

[std] Property tests declare input generators (`Gen`) and shrink on
failure, so a failing case reduces to a minimal seed rather than a random
blob.

### 8.3 Patterns worth copying (annotated examples)

[std] Good: BehaviorSpec reads as requirements.

```kotlin
class CheckoutSpec : BehaviorSpec({
    Given("an empty cart") {
        When("checkout is requested") {
            Then("it is rejected with a clear reason") {
                val result = Checkout().run(cart = emptyCart())
                result.shouldBeTypeOf<Rejected>()
                result.reason shouldBe "cart is empty"
            }
        }
    }

    Given("a cart with items") {
        When("checkout succeeds") { /* ... */ }
        Then("an order id is returned") { /* ... */ }
    }
})
```

Why it is good [std]: the nesting mirrors user language, so a failing
"Then" names the requirement; non-Kotlin readers can review the spec.

[std] Bad: one giant test function with comments instead of structure.

```kotlin
// Anti-pattern: structure lives only in comments.
class CheckoutTest : FreeSpec({
    "test checkout" {
        // first check empty cart
        // then add item
        // then verify order
        // then verify email sent
    }
})
```

[std] When everything is one block, one failure hides the rest and the name
tells nothing. Split into named behaviors; a spec style is the tool.

### 8.4 Laws and principles it embodies

- [std] Test behavior, not implementation: spec styles exist to make tests
  read as requirements, and assertions compare outcomes.
- [std] Deterministic tests: isolation modes and lifecycle hooks give every
  test a clean world; property tests shrink failing inputs to reproduce.
- [std] Fast feedback: multiplatform specs run where the code runs - JVM
  unit tests stay in milliseconds on the JVM instead of requiring devices.
- [std] Fail with information: soft assertions collect all failures in a
  block instead of stopping at the first.
- [inferred] Style plurality is a feature with a cost: the convention a
  team must supply is "pick one and write it down."

### 8.5 How to apply it in a Collestro build task

Reach for Kotest when:

- a Kotlin project (including multiplatform) wants behavior-style specs, an
  assertions library, or property testing;
- the repo already has `io.kotest` artifacts or spec classes extending a
  Kotest style;
- the user asks for BDD-like readability without adopting a separate BDD
  tool.

Reach for something else when:

- the project is Java-centric with JUnit already; Kotest on the JVM runs
  through the JUnit platform anyway, so adopting it should be a deliberate
  style choice, not a default;
- the team has one consistent JUnit style and the task is small - matching
  the codebase beats introducing a second framework;
- Android instrumented tests need specific runners; verify compatibility
  before mixing.

Practical defaults [inferred]: one spec style per module; assertions from
one module; use property tests for parsers and mappers, example-based tests
for business rules.

### 8.6 Verification and common mistakes

Verify before relying on any detail above:

- the README is intentionally thin; every capability claim beyond the one
  description line must be checked against kotest.io and the installed
  version, because this file marks those as [std], not [repo];
- the runner artifact name implies JUnit-platform integration - confirm the
  Gradle wiring the user's project actually uses.

Common mistakes in build tasks [std]:

- mixing several spec styles in one module, making review conventions
  impossible;
- asserting with raw JUnit asserts inside Kotest specs, losing the
  failure-message benefits;
- writing property tests with unbounded generators, so CI time explodes;
- assuming Kotlin/JS and Native targets run identically to the JVM - check
  each target's docs.

## 9. pytest (pytest-dev/pytest)

Fetch status at 2026-12-07: OK. README read from the main branch
(README.rst). Documentation site linked from the README:
https://docs.pytest.org.

### 9.1 What it is (repo-derived facts only)

[repo] The README's framing sentence is the classic one: "The pytest
framework makes it easy to write small tests, yet scales to support complex
functional testing for applications and libraries."

[repo] The README leads with a two-function example and its failure output,
to show "pytest's detailed assertion introspection": a plain
`assert inc(3) == 5` failing produces a report that shows the call
(`where 4 = inc(3)`), with "no need to remember `self.assert*` names".

[repo] The published feature list: detailed info on failing assert
statements; "Auto-discovery of test modules and functions"; "Modular
fixtures for managing small or parametrized long-lived test resources";
running unittest (or trial) test suites out of the box; support for
Python 3.10+ or PyPy3; and a "Rich plugin architecture, with over 1300+
external plugins and thriving community."

[repo] The README documents process facts: documentation and changelog live
at docs.pytest.org, bugs and requests go to the GitHub issue tracker,
security vulnerabilities are reported via GitHub security advisories rather
than public issues, and the project offers commercial support through the
Tidelift subscription.

[repo] License line: "Copyright Holger Krekel and others, 2004";
"distributed under the terms of the MIT license".

[std] Community shorthand: pytest is the default Python test runner for new
projects, with fixtures, parametrization, and a plugin ecosystem
(pytest-django, pytest-asyncio, pytest-cov and friends) as the standard
extension surface.

### 9.2 What it enforces (conventions, API contracts, guidance the tool publishes)

[repo] Assertions are plain `assert` statements; the framework's contract is
introspection, not a custom assertion API.

[repo] Discovery is a contract: the framework finds test modules and
functions automatically, which pushes suites toward standard naming and
layout instead of registration lists.

[repo] Fixtures are the published dependency-injection mechanism for test
resources, "small or parametrized long-lived" alike.

[repo] Compatibility is a promise: existing unittest suites run "out of the
box", so adoption is incremental rather than a rewrite.

[repo] Extensibility is a stated architecture: a rich plugin architecture
with an external plugin directory, so capabilities land as plugins instead
of core changes.

[std] Conventions practitioners pair with the above: test files named
`test_*.py`, tests as `test_*` functions, fixtures declared in `conftest.py`
files whose scope grows with locality, and CLI selection flags (`-k`,
`-m`, `-x`) for fast loops.

### 9.3 Patterns worth copying (annotated examples)

[std] Good: parametrize the matrix, fixture the resource.

```python
import pytest

@pytest.fixture
def store(tmp_path):
    s = KeyValueStore(path=tmp_path / "db")
    yield s
    s.close()

@pytest.mark.parametrize("key", ["", "x" * 300, "with space", "ok"])
def test_key_validation_rejects_bad_keys(store, key):
    with pytest.raises(ValueError):
        store.put(key, "value")
```

Why it is good [std]: the fixture owns setup and teardown; `tmp_path` keeps
the test hermetic; one parametrized method replaces four near-identical
ones and each case is named in output.

[std] Bad: a test with hidden state and no real assertion.

```python
# Anti-pattern: proves nothing, pollutes the workspace.
def test_export():
    os.chdir("fixtures")                  # global side effect
    run_export("out.txt")
    print("export finished")              # no assert at all
```

[std] The bad version passes if the function merely returns, leaves global
process state changed for other tests, and cannot fail for the right
reason. Assert on outputs; keep the filesystem inside the fixture.

### 9.4 Laws and principles it embodies

- [std] Test behavior, not implementation: plain-assert introspection means
  tests compare values, not call graphs.
- [std] Deterministic tests: fixtures and `tmp_path` give each test a fresh,
  reproducible world; ordering is not a substitute for setup.
- [std] Fast feedback: auto-discovery plus selection flags make the inner
  loop seconds; unittest compatibility means legacy suites get the same
  speed.
- [std] Scale by composition: fixtures and plugins extend the runner instead
  of inventing frameworks in-repo.
- [inferred] The runner stays boring on purpose: nearly all power lives in
  fixtures and plugins, which keeps test code portable across projects.

### 9.5 How to apply it in a Collestro build task

Reach for pytest when:

- the task is any Python project needing unit, functional, or integration
  tests, or the repo already runs `pytest`;
- the user asks for parametrized cases, fixture-managed resources, or
  coverage wired through a plugin;
- a unittest suite exists and should keep running under one runner.

Reach for something else when:

- the project is a doctest-only micro library and the user wants zero
  dependencies;
- CI conventions mandate another runner (unittest discovery) and no
  migration was requested;
- the code is not Python - each ecosystem has its own standard runner.

Practical defaults [inferred]: one `conftest.py` per meaningful directory;
fixtures over setup modules; `pytest.raises` for error contracts; add
coverage via a plugin only when asked; keep plugin count small and pinned.

### 9.6 Verification and common mistakes

Verify before relying on any detail above:

- the plugin count ("1300+") and Python floors move with time; read
  docs.pytest.org for current numbers before quoting them;
- the README states the version floor (Python 3.10+ or PyPy3) as of the
  fetch; the user's environment may pin an older interpreter.

Common mistakes in build tasks [std]:

- writing fixtures with mutable defaults or module-level shared state;
- depending on test execution order instead of declaring dependencies
  explicitly;
- catching exceptions broadly around a test instead of using `pytest.raises`
  on the specific call;
- installing dozens of plugins "just in case", slowing startup and pinning
  conflicting versions.

## 10. GoogleTest (google/googletest)

Fetch status at 2026-12-07: OK. README read from the main branch.
Documentation site linked from the README:
https://google.github.io/googletest/.

### 10.1 What it is (repo-derived facts only)

[repo] The README greets readers with: "Welcome to GoogleTest, Google's C++
test framework!" and immediately states a structural fact: "This repository
is a merger of the formerly separate GoogleTest and GoogleMock projects.
These were so closely related that it makes sense to maintain and release
them together."

[repo] The features list names the framework's shape: an xUnit test
framework; automatic test discovery ("eliminating the need to manually
register your tests"); a rich set of assertions covering equality,
inequality, and exceptions; user-defined assertions; death tests that
"verify that your code exits in a certain way"; fatal and non-fatal
failures; value-parameterized tests that "run multiple times with different
input values"; type-parameterized tests that "run with different data
types"; and "various options for running the tests including running
individual tests, running tests in a specific order and running tests in
parallel."

[repo] Platform support is governed by Google's Foundational C++ Support
Policy, with a linked matrix of supported compilers, platforms, and build
tools; the README notes the 1.18.x release branch "requires at least
C++17."

[repo] Adoption is listed by name: "In addition to many internal projects
at Google, GoogleTest is also used by" Chromium, LLVM, Protocol Buffers,
and OpenCV.

[repo] Process facts: documentation lives on GitHub Pages and the README
recommends browsing it there; continuous integration runs on Google's
internal systems; a dependency on Abseil is announced as planned; building
details live in a subdirectory README (googletest/README.md).

[repo] A related-projects section lists community runners and adapters:
GTest Runner, GoogleTest UI, a TAP listener, gtest-parallel, and two VS
Code test adapters.

### 10.2 What it enforces (conventions, API contracts, guidance the tool publishes)

[repo] Tests register themselves: the discovery contract means a test is a
macro-defined case (`TEST`, `TEST_F` in common usage [std]) plus the
framework's runner - no manual suites to maintain.

[repo] Failure severity is an explicit choice: fatal assertions stop the
current test, non-fatal ones let it continue, so authors decide whether
later checks still make sense.

[repo] Parameterization is the published answer to input and type matrices:
value-parameterized and type-parameterized tests are first-class, not
add-ons.

[repo] Mocking is in the same project: the GoogleMock merger means fakes,
matchers, and expectations ship with the test framework rather than as a
separate dependency.

[repo] The version policy is published: C++ standard requirements are
per-branch (C++17 for 1.18.x) and platform support follows a named support
policy document.

[std] Conventions the C++ community pairs with it: one test binary per
module, tests named `SuiteName.TestCaseName`, matchers for argument checks,
and XML output for CI parsing.

### 10.3 Patterns worth copying (annotated examples)

[std] Good: behavior-named cases, matcher-based checks, parameterized
inputs.

```cpp
TEST(ParseDurationTest, AcceptsValidUnits) {
  EXPECT_THAT(ParseDuration("10s"), Eq(Seconds(10)));
  EXPECT_THAT(ParseDuration("2m"), Eq(Seconds(120)));
}

TEST(ParseDurationTest, DiesOnInvalidInput) {
  EXPECT_DEATH(ParseDuration("10 parsecs"), "invalid duration");
}
```

Why it is good [std]: names read as requirements; matchers describe intent;
the death test pins the failure contract instead of hoping the process
misbehaves.

[std] Bad: assertions after state poisoning and sleeps.

```cpp
// Anti-pattern: order dependence hidden inside a "unit" test.
TEST(Suite, Sequence) {
  InitGlobalRegistry();                 // shared global state
  EXPECT_TRUE(Register("a"));
  sleep(3);                             // timing "fix" for a race
  EXPECT_TRUE(Register("a"));           // passes only if first run happened
}
```

[std] Shared globals make tests order-dependent; sleeps hide races; a
second run in isolation fails. GoogleTest's fixtures and discovery exist so
each case can construct exactly what it needs.

### 10.4 Laws and principles it embodies

- [std] Test behavior, not implementation: names and matchers state
  requirements; assertions compare values and contracts.
- [std] Deterministic tests: fresh fixtures per test, death tests for
  process-level contracts, no sleeps.
- [std] Fast feedback: discovery, per-test selection flags, and parallel
  runners keep the inner loop local and tight.
- [std] Failure must be informative: fatal versus non-fatal control is a
  readability feature - it says what a failure means for the rest of the
  test.
- [inferred] A framework that ships its own mocking library pushes teams to
  treat fakes as part of the test design, not as an afterthought.

### 10.5 How to apply it in a Collestro build task

Reach for GoogleTest when:

- the task touches C++ code and the build already integrates googletest
  (CMake's FetchContent or a system package, Bazel dep, or vendored copy);
- the user asks for unit tests with parameterization, death tests, or
  matcher-based assertions;
- the project mixes testing and mocking needs and wants one dependency.

Reach for something else when:

- the project standardized on Catch2 or doctest and no migration was
  requested;
- the task is C (not C++) where a lighter harness may fit the team better;
- build constraints forbid the C++ standard floor the release branch needs.

Practical defaults [inferred]: link googletest as a test-only dependency;
one test target per library target; enable the XML output option in CI but
keep local runs human-readable; never share mutable globals between cases.

### 10.6 Verification and common mistakes

Verify before relying on any detail above:

- C++ standard floors and support policy move with releases; check the
  release the user's build pins rather than this file's snapshot;
- the Abseil dependency is announced as planned, not shipped - do not write
  build files assuming it exists today.

Common mistakes in build tasks [std]:

- using `EXPECT_EQ` on floating-point values instead of near-equality
  matchers;
- building one mega-binary for all tests, slowing link times and parallel
  runs;
- forgetting `TEST_F` fixtures need the fixture type, then blaming the
  compiler;
- asserting inside destructors or static initializers, where failures are
  silently swallowed.

## 11. Prettier (prettier/prettier)

Fetch status at 2026-12-07: OK. README read from the main branch.
Documentation site linked from the README: https://prettier.io.

### 11.1 What it is (repo-derived facts only)

[repo] The README's self-description is a single phrase rendered large:
"Opinionated Code Formatter."

[repo] The mechanics are stated precisely: "Prettier is an opinionated code
formatter. It enforces a consistent style by parsing your code and
re-printing it with its own rules that take the maximum line length into
account, wrapping code when necessary."

[repo] The README shows an input/output pair: a long function call goes in,
a multi-line call with one argument per line and a trailing comma comes out.
Formatting is presented as deterministic re-printing, not advisory
suggestions.

[repo] The supported-language block lists JavaScript, TypeScript, Flow,
JSX, JSON, CSS, SCSS, Less, HTML, Vue, Angular, GraphQL, Markdown, and
YAML, followed by a plugins link for anything else.

[repo] Integration guidance: "Prettier can be run in your editor on-save,
in a pre-commit hook, or in CI environments to ensure your codebase has a
consistent style without devs ever having to post a nit-picky comment on a
code review ever again!"

[repo] The README links docs (Install, Options, CLI, API), a live
Playground, and a "code style: prettier" badge; contributing goes through
CONTRIBUTING.md.

### 11.2 What it enforces (conventions, API contracts, guidance the tool publishes)

[repo] The core contract: one style, chosen for you. "Opinionated" is the
README's own word, and the re-print model means the tool owns whitespace,
wrapping, and quoting decisions rather than negotiating them.

[repo] Line length is the main published knob ("take the maximum line
length into account"), with the rest of the options intentionally few -
the README links an Options page, not a rules catalog.

[repo] The enforcement points are workflow-level: on-save in the editor,
pre-commit hooks, and CI runs; the README names all three as legitimate
gates.

[repo] The badge convention ("code style: prettier") exists so repositories
can announce their formatter publicly.

[std] Community practice that completes the picture: commit a `.prettierrc`
even if nearly empty, run `prettier --check` in CI to fail style drift, and
disable conflicting lint formatting rules so the two tools do not fight
over the same bytes.

### 11.3 Patterns worth copying (annotated examples)

[std] Good: let the formatter own layout; keep the diff mechanical.

```yaml
# .prettierrc - minimal, checked into the repo
printWidth: 100
singleQuote: true
```

```sh
# CI gate: fail the build when formatting drifts
npx prettier --check .
```

Why it is good [std]: two decisions, both reviewable; the CI check converts
style from opinion into a build signal; developers stop discussing
whitespace in review.

[std] Bad: hand-maintained formatting as a review requirement.

```js
// Anti-pattern: style enforced by humans, one nit at a time.
const payment = {provider: gateway,        // aligned by hand
                 amount:    total,         // will drift on the next edit
                 currency:  'EUR'};
```

[std] Hand alignment is unenforceable: the next edit breaks it, reviewers
burn attention on it, and blameless diffs become noisy. De-layout to the
formatter and review logic instead.

### 11.4 Laws and principles it embodies

- [std] Consistency is a feature, not taste: one canonical rendering of any
  valid program removes whole classes of review debate.
- [std] Fast feedback: formatting happens on save and in CI before humans
  ever see the diff.
- [std] Determinism: same input, same output - which is what makes
  `--check` trustworthy as a gate.
- [std] Review for behavior: style disputes are eliminated so review
  attention goes to correctness.
- [inferred] A small option surface is deliberate: every option re-opens
  the debate the tool exists to close.

### 11.5 How to apply it in a Collestro build task

Reach for Prettier when:

- the project already has a `.prettierrc`, `.prettierignore`, or an
  on-save integration, or the user asks for consistent formatting;
- the repo mixes JavaScript-family languages (TS, CSS, HTML, Markdown, YAML)
  and wants one formatter across them;
- CI should fail on style drift via `--check`.

Reach for something else when:

- the user picked Biome and wants one toolchain for format plus lint -
  running both formatters is asking for churn;
- an ESLint stylistic plugin set is already the single source of truth and
  the user does not want a formatter;
- the codebase is not in the supported language list without plugins.

Practical defaults [inferred]: commit the config and an ignore file
(generated code, lockfiles, build output); run format on save locally and
`--check` in CI; never hand-edit formatted files mid-review.

### 11.6 Verification and common mistakes

Verify before relying on any detail above:

- the supported-language list and defaults move with versions; check the
  installed Prettier's docs rather than quoting this file;
- plugin-based languages need the plugin actually installed in the project.

Common mistakes in build tasks [std]:

- enabling Prettier and a competing stylistic lint plugin simultaneously,
  producing endless reformat churn;
- formatting generated or vendored code because the ignore file is missing;
- treating formatter output as reviewable content instead of skipping
  whitespace-only diffs;
- pinning no version, so CI formats with a different Prettier than
  developers use locally.

## 12. ESLint (eslint/eslint)

Fetch status at 2026-12-07: OK. README read from the main branch.
Documentation site linked from the README: https://eslint.org.

### 12.1 What it is (repo-derived facts only)

[repo] The README defines ESLint as "a tool for identifying and reporting
on patterns found in ECMAScript/JavaScript code," then names three things
that distinguish it from JSLint and JSHint: "ESLint uses Espree for
JavaScript parsing", "ESLint uses an AST to evaluate patterns in code", and
"ESLint is completely pluggable, every single rule is a plugin and you can
add more at runtime."

[repo] Configuration is shown as code: an `eslint.config.js` exporting
`defineConfig([...])` (from `eslint/config`) with a `files` glob and a
`rules` map; rule severities are `"off"`/`"warn"`/`"error"` (or 0/1/2),
where `"error"` makes the exit code 1 and `"warn"` does not.

[repo] Onboarding is a wizard: `npm init @eslint/config@latest`, then
`npx eslint yourfile.js`.

[repo] Runtime requirements are published: Node.js `^20.19.0`, `^22.13.0`,
or `>=24`, built with SSL and ICU; TypeScript 5.3 or later is required only
for ESLint's own TypeScript type definitions.

[repo] Version support is explicit: ongoing support for the current
version and six months of limited support for the previous one, with
commercial support for older versions through a partner.

[repo] The README's FAQ answers two questions build tasks ask often: JSX
syntax is parsed natively but React semantics need eslint-plugin-react; and
"Does Prettier replace ESLint? No, ESLint and Prettier have different jobs:
ESLint is a linter (looking for problematic patterns) and Prettier is a code
formatter. Using both tools is common."

[repo] Release and compatibility policies are documented: scheduled
releases every two weeks; a semantic versioning policy that classifies
which changes can add linting errors (minor) versus break builds (major),
with a recommendation to use tilde ranges in package.json; a Node.js
version support policy updated each major; and a documented ESM dependency
policy for a CommonJS package.

### 12.2 What it enforces (conventions, API contracts, guidance the tool publishes)

[repo] Rules are the unit of enforcement; each is a plugin, and the config
file declares which apply to which files - pattern checking is
configuration, not folklore.

[repo] Severity levels have defined CI meaning: `"error"` fails the run
(exit code 1), `"warn"` reports without failing - a contract for
gate-keeping.

[repo] The AST-based model means lint rules reason about syntax, not
string matching, which is what makes autofixes safe-ish and rules precise
[std, inferred].

[repo] Ecosystem boundaries are published: React semantics via
eslint-plugin-react; experimental syntax via parsers like
@babel/eslint-parser; the core parser tracks the latest final ECMAScript
standard (the README states full support for ES3, ES5, and every yearly
edition from 2015 to the latest stage 4).

[std] Community conventions around it: extend a recommended config, keep
fixable rules autofixed in a dedicated commit or PR, and reserve
`"error"` for rules the team always honors.

### 12.3 Patterns worth copying (annotated examples)

[std] Good: minimal, layered config with explicit severities.

```js
import { defineConfig } from 'eslint/config';

export default defineConfig([
  {
    files: ['**/*.{js,mjs}'],
    rules: {
      'no-constant-binary-expression': 'error',
      'prefer-const': 'warn',
    },
  },
  {
    files: ['**/*.test.*'],
    rules: { '@typescript-eslint/no-explicit-any': 'off' }, // tests stay loose
  },
]);
```

Why it is good [std]: per-file overrides encode reality (tests are looser);
error-level rules are few and certain; warn-level rules coach without
blocking.

[std] Bad: rules cargo-culted to zero effect.

```js
// Anti-pattern: hundreds of rules, no ownership.
module.exports = {
  rules: { /* 400 pasted rules, 60 disabled inline across the repo */ },
};
```

[std] When everything is an error and half the codebase has inline
disables, the linter teaches nobody anything. Fewer owned rules beat more
ignored rules.

### 12.4 Laws and principles it embodies

- [std] Static analysis catches classes of bugs before runtime: AST rules
  encode invariants (no unreachable code, no shadowed globals) as build
  gates.
- [std] Fast feedback: lint runs in milliseconds per file and integrates
  with editor squiggles and pre-commit hooks.
- [std] Deterministic gates: severity plus exit codes make "the build
  passes" mean the same thing for everyone.
- [std] Separation of concerns: the README's own FAQ draws the
  linter-formatter line - ESLint finds problematic patterns; Prettier owns
  layout.
- [inferred] Rules are policy: adopting one is a team commitment, which is
  why the recommended sets exist as opinionated starting points.

### 12.5 How to apply it in a Collestro build task

Reach for ESLint when:

- the project is JavaScript/TypeScript and already has
  `eslint.config.*` or `.eslintrc.*`, or the user asks for linting;
- the task adds new patterns (custom rules, plugin adoption, per-directory
  overrides);
- CI must fail on real problem patterns while Prettier handles layout.

Reach for something else when:

- the user chose Biome as a single toolchain for format plus lint;
- the repo is not ECMAScript-based (other languages have their own
  linters);
- the ask is type checking - that belongs to TypeScript's compiler, with
  typed lint rules as a supplement.

Practical defaults [inferred]: run the config wizard for a fresh project;
keep error-level rules owned and small; wire `eslint . --max-warnings N`
into CI only after fixing the existing backlog.

### 12.6 Verification and common mistakes

Verify before relying on any detail above:

- Node.js floors and the semver policy are version-coupled; read the
  README/docs of the installed major before scripting upgrades;
- flat config (`eslint.config.js`) versus legacy `.eslintrc` differs by
  major version - check which the project uses.

Common mistakes in build tasks [std]:

- pasting a giant ruleset the team will not maintain;
- using inline `eslint-disable` without a reason comment, hiding real
  issues;
- letting stylistic ESLint rules fight Prettier over formatting;
- upgrading ESLint across a major with tilde expectations, then being
  surprised by new lint errors the semver policy promised.

## 13. Biome (biomejs/biome)

Fetch status at 2026-12-07: OK. The repository root `README.md` is a
pointer file to `packages/@biomejs/biome/README.md`, which this file read.
Documentation site linked from the README: https://biomejs.dev.

### 13.1 What it is (repo-derived facts only)

[repo] The README's first line: "Biome is a performant toolchain for web
projects, it aims to provide developer tools to maintain the health of said
projects."

[repo] Formatter identity: "Biome is a fast formatter for JavaScript,
TypeScript, JSX, JSON, CSS, GraphQL, HTML, Markdown, YAML, and SCSS that
scores 97% compatibility with Prettier" - the README links both a benchmark
repository and the compatibility challenge.

[repo] Linter identity: "Biome is a performant linter" for the same
language list, "that features more than 750 rules from ESLint,
typescript-eslint, and other sources," and "outputs detailed and
contextualized diagnostics."

[repo] Editor-first design: "Biome is designed from the start to be used
interactively within an editor. It can format and lint malformed code as
you are writing it," with a VS Code extension and Open VSX distribution in
the badges.

[repo] Operational claims: "Biome has sane defaults and it doesn't require
configuration"; it "aims to support all main languages of modern web
development"; it "doesn't require Node.js to function"; it "has first-class
LSP support, with a sophisticated parser that represents the source text in
full fidelity and top-notch error recovery."

[repo] Unification is the stated thesis: "Biome unifies functionalities
that have previously been separate tools," giving "a cohesive experience
for processing code, displaying errors, parallelize work, caching, and
configuration."

[repo] Governance facts: dual licensed MIT or Apache 2.0; moderated under
the Contributor Covenant; a twelve-language README translation set; an
online playground "compiled to WebAssembly"; enterprise support and
sponsorship programs described.

### 13.2 What it enforces (conventions, API contracts, guidance the tool publishes)

[repo] One binary, three verbs: `format --write`, `lint --write` ("apply
the safe fixes"), and `check --write` ("run format, lint, etc. and apply
the safe fixes"), plus `ci` - "check all files against format, lint, etc.
in CI environments."

[repo] The install guidance pins exactness: `npm install --save-dev
--save-exact @biomejs/biome` - formatting output is version-sensitive
enough that the README itself recommends an exact pin.

[repo] Default-first configuration: "sane defaults and it doesn't require
configuration" is the published baseline, with configuration available
where a project must deviate.

[repo] Fix safety is a published concept: `lint --write` applies "safe
fixes," acknowledging a fix-safety classification rather than blindly
rewriting.

[repo] Language scope is a contract: the ten-language list appears twice,
for formatter and linter, so a project can expect one toolchain across
those files.

[std] Community practice: adopt Biome per project with a config file in the
repo, run `biome ci` as the CI gate, and treat editor integration as the
fast loop.

### 13.3 Patterns worth copying (annotated examples)

[std] Good: one gate command in CI, one fix command locally.

```sh
# local: apply everything fixable
npx @biomejs/biome check --write .

# CI: verify without touching files
npx @biomejs/biome ci .
```

Why it is good [std]: the two commands are symmetric; developers fix, CI
verifies; no third tool runs in the gate.

[std] Bad: two formatters and two linters fighting over the same files.

```json
// Anti-pattern: contradictory toolchain in one package.json
{
  "scripts": {
    "format": "prettier --write .",
    "lint": "eslint . && biome check ."
  }
}
```

[std] Two formatters disagree constantly, producing whitespace churn in
every PR; two linters report the same issue twice with different names.
Pick one toolchain per repository.

### 13.4 Laws and principles it embodies

- [std] Static analysis as a build gate: lint problems fail CI, not
  code review.
- [std] Fast feedback: a single fast toolchain makes on-save format and
  lint practical, which is the design's stated goal.
- [std] Determinism: exact-pinned versions plus one formatter give stable
  diffs.
- [std] Consolidation: shared parsing, diagnostics, caching, and parallelism
  across tools remove whole categories of tool-interop bugs.
- [inferred] Safe-fix classification is an honesty contract: the tool tells
  you which rewrites it trusts, so automation does not overreach.

### 13.5 How to apply it in a Collestro build task

Reach for Biome when:

- the user wants one tool for both formatting and linting on a
  JavaScript-family project, or the repo already has `biome.json`;
- setup cost matters more than ecosystem breadth (no Node.js requirement,
  single binary);
- CI needs one fast gate covering both concerns.

Reach for something else when:

- the project depends on an ESLint plugin ecosystem Biome cannot replace
  (framework-specific rules with no equivalent) - verify equivalence before
  switching;
- the team's conventions are expressed as ESLint config and no migration
  was requested;
- formatting must match an existing Prettier-locked codebase exactly, where
  even high compatibility risks churn.

Practical defaults [inferred]: pin the version exactly as the README
suggests; start from defaults and add config only for real disagreements;
replace, do not stack on top of, an existing formatter.

### 13.6 Verification and common mistakes

Verify before relying on any detail above:

- rule counts and language lists grow between releases; check the
  installed version's documentation before quoting numbers;
- the "97% compatibility with Prettier" figure is the README's claim with
  its own benchmark link - present it as such, never as an independent
  measurement.

Common mistakes in build tasks [std]:

- running Biome and Prettier/ESLint together instead of replacing them;
- assuming every ESLint rule has a Biome equivalent before migrating;
- skipping the exact version pin, then chasing diff churn;
- treating `lint --write` as safe for uncommitted work without reviewing
  the fix diff.

## 14. Decision guide: which test tool for which layer

[std] The layer names below are standard vocabulary, not claims from any
repository in this file.

### 14.1 Layer definitions

- Unit: one function, class, or module in isolation; dependencies are fakes
  or mocks; milliseconds per test.
- Component: one UI component (or small cluster) rendered at the DOM or
  browser level; user-visible behavior is the contract.
- Integration: several real modules together - router plus handler, or
  service plus test database.
- End-to-end: the whole application in a real browser (or real binary),
  driven like a user would.
- Static analysis: no execution - formatting, linting, and type checking
  gate every commit.

### 14.2 JavaScript and TypeScript stacks

| Layer         | First choice            | Alternative            | Notes |
| ------------- | ----------------------- | ---------------------- | ----- |
| Unit          | Vitest                  | Jest [std]             | Vitest reuses the app's Vite config |
| Component     | React Testing Library   | Playwright component   | RTL for DOM speed; browser mode for realism |
| E2E           | Playwright              | Cypress                | Pick one per repository |
| Integration   | Vitest with real deps   | -                      | Spin the DB in CI, not in unit tests |
| Format        | Prettier                | Biome format           | Exactly one formatter |
| Lint          | ESLint                  | Biome lint             | ESLint wins on plugin breadth |

Pairing rules [std]:

- one runner, one formatter, one e2e framework; anything more is churn;
- RTL plus Vitest/Jest covers component layers; Playwright or Cypress
  covers user journeys; never both e2e tools;
- if Biome is adopted, it replaces both ESLint and Prettier rather than
  joining them.

### 14.3 Python stacks

| Layer         | First choice | Notes |
| ------------- | ------------ | ----- |
| Unit          | pytest       | Plain asserts, fixtures |
| Integration   | pytest       | Fixture-scoped test databases |
| Functional    | pytest       | Plugins per framework (community ecosystem) |
| Format/lint   | -            | Outside this file's scope; the repo set covers tests only |

[std] Legacy unittest suites keep running under pytest; migrate gradually
instead of rewriting.

### 14.4 JVM stacks (Java and Kotlin)

| Layer         | Java        | Kotlin       | Notes |
| ------------- | ----------- | ------------ | ----- |
| Unit          | JUnit 5     | JUnit 5 or Kotest | Kotest adds styles and property tests |
| Mocking       | (team pick) | MockK        | MockK understands Kotlin idioms |
| Component/UI  | -           | -            | Out of scope for these repos |
| Assertions    | JUnit built-ins | Kotest assertions | One dialect per module |

[std] MockK also runs on pure Java projects, but its value is highest where
Kotlin features (objects, extension functions, coroutines) need faking.
JUnit 4 suites run on the JUnit platform through the Vintage engine.

### 14.5 C++ stacks

| Layer         | First choice | Notes |
| ------------- | ------------ | ----- |
| Unit          | GoogleTest   | Includes GoogleMock |
| Integration   | GoogleTest   | Same binary conventions, heavier fixtures |
| Mocking       | GoogleMock   | Shipped with GoogleTest since the merger |

[std] Death tests are for failure contracts; most code should be tested
with ordinary assertions.

### 14.6 Other stacks

- Go: none of the fetched repos targets Go; the standard library's testing
  package is the default there [std].
- Rust, C#: outside this file's assignment; do not stretch these tools to
  fit.

### 14.7 Combining tools in one repository

[std] A workable default stack for a TypeScript web app:

- Vitest for unit and component tests, with React Testing Library for UI
  components;
- Playwright (or Cypress) for end-to-end journeys in CI;
- Prettier for format, ESLint for lint - or Biome for both;
- type checking from the compiler, not from lint rules alone.

[std] Anti-combinations to avoid:

- two formatters (Prettier plus Biome format) - endless churn;
- two e2e frameworks (Playwright plus Cypress) - doubled CI and flaky
  ownership;
- linter rules that re-implement formatting - conflicts with the
  formatter;
- mocking libraries used to test inside a unit - keeps refactor costs
  high.

### 14.8 When NOT to add a test tool at all

- The task is a prototype or throwaway script; a smoke run may suffice -
  ask the user first.
- The repo has no test infrastructure and the task is a one-line fix:
  propose, do not impose, a full suite.
- The user's CI budget cannot carry browser tests; component tests give
  most of the confidence cheaper.
- The code is generated or vendored; tests belong upstream.

### 14.9 Fast decision table

| Situation                                    | Reach for        |
| -------------------------------------------- | ---------------- |
| TS/JS function or module logic               | Vitest           |
| React component behavior                     | RTL + Vitest/Jest|
| Whole-app user journey                       | Playwright/Cypress |
| Python code, any layer                       | pytest           |
| Java unit tests                              | JUnit 5          |
| Kotlin unit tests with idioms to fake        | JUnit 5 + MockK  |
| Kotlin specs with behavior style             | Kotest           |
| C++ unit tests                               | GoogleTest       |
| Format across the web stack                  | Prettier or Biome|
| Lint plus format in one tool                 | Biome            |

## 15. Status table

Fetch date: 2026-12-07. "Branch" is where the README was read from; the
github.com project page returned HTTP 200 for every entry below.

| #  | Repository (owner/name)         | URL                                        | Status |
| -- | ------------------------------- | ------------------------------------------ | ------ |
| 2  | microsoft/playwright            | https://github.com/microsoft/playwright    | OK - main, README.md |
| 3  | vitest-dev/vitest               | https://github.com/vitest-dev/vitest       | OK - main, README.md |
| 4  | cypress-io/cypress              | https://github.com/cypress-io/cypress      | OK - master, README.md |
| 5  | testing-library/react-testing-library | https://github.com/testing-library/react-testing-library | OK - main, README.md |
| 6  | junit-team/junit5               | https://github.com/junit-team/junit5       | OK - main, README.md |
| 7  | mockk/mockk                     | https://github.com/mockk/mockk             | OK - master, README.md |
| 8  | kotest/kotest                   | https://github.com/kotest/kotest           | OK - master, README.md |
| 9  | pytest-dev/pytest               | https://github.com/pytest-dev/pytest       | OK - main, README.rst |
| 10 | google/googletest               | https://github.com/google/googletest       | OK - main, README.md |
| 11 | prettier/prettier               | https://github.com/prettier/prettier       | OK - main, README.md |
| 12 | eslint/eslint                   | https://github.com/eslint/eslint           | OK - main, README.md |
| 13 | biomejs/biome                   | https://github.com/biomejs/biome           | OK - main, README.md (root file is a pointer; content read from packages/@biomejs/biome/README.md) |

Notes:

- No repository in this file was marked unavailable.
- The junit-team/junit5 README links its releases and issue tracker to
  junit-team/junit-framework paths; both URLs are the same project's
  published homes, and only README content was used.
- The Biome root README.md resolves to a package README; both files were
  considered part of the repository's published README material.

## 16. What was not verified

- Version-specific behavior: every fact here describes the README as of
  2026-12-07; no installed versions were queried in real projects.
- Performance and benchmark claims (Vitest speed, Biome's Prettier
  compatibility score, Cypress platform claims) are reported as the
  repositories' own statements, not independently measured.
- Star counts, download counts, sponsor lists, and contributor rosters were
  read but deliberately not reproduced; they change daily.
- Code of conduct contents, license file texts, and security policies were
  not fetched; only README references to them are recorded.
- Sibling repositories (playwright-python, playwright-java, playwright-dotnet,
  testing-library/dom, testing-library/jest-dom, prisma/orm, junit-examples)
  were not fetched; facts about them stay unverified.
- API syntax for non-Node Playwright bindings, Kotest spec internals, and
  GoogleMock matcher details came from standard knowledge, not from this
  fetch, and are tagged accordingly.
- Whether each project's latest release still matches its README claims
  (feature lists move with releases) was not checked beyond the fetch
  date.

