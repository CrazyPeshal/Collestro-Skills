# Web Frontend Engineering Skills

## SK-29 - React Architecture

<a id="sk-29"></a>

| Field | Value |
| --- | --- |
| ID | SK-29 |
| Domain | Frontend |
| Purpose | Structure a React application so state, data flow, and boundaries stay clear as it grows. |
| Order in library | 1 of 76 |

> **Purpose**
>
> Structure a React application so state, data flow, and boundaries stay clear as it grows.

### SK-29.1 Activation rules

<a id="sk-29-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When starting a React app, refactoring a tangled component tree, or adding a major feature. | When the change is a small component in an established structure. | Relevant project context and the stated inputs. |

### SK-29.2 Workflow

<a id="sk-29-2-workflow"></a>

1. Separate UI, state, and data-fetching concerns.

2. Define component boundaries by responsibility.

3. Choose state placement: local, context, or external store.

4. Keep data flow unidirectional and explicit.

5. Extract hooks for reusable stateful logic.

6. Define error boundaries and loading states.

### SK-29.3 Standards and best practices

<a id="sk-29-3-standards-and-best-practices"></a>

- Components do one thing.
- State lives as close to where it is used as possible.
- Lift state only when siblings need it.
- Avoid prop drilling through context only when justified.
- Handle loading, error, and empty states by default.

### SK-29.4 Implementation guidance

<a id="sk-29-4-implementation-guidance"></a>

React architecture is about where state lives and how data flows. A component tree becomes unmaintainable when state is scattered, duplicated, or passed through many levels. Keep state local when possible, lift it only when siblings need it, and use a store for cross-cutting state that changes often.

Separate presentational components from data-fetching and stateful logic. Extract custom hooks for reusable behavior. Define error boundaries at the route or region level so one broken widget does not blank the page.

### SK-29.5 Anti-patterns

<a id="sk-29-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Giant components | Changes are risky and review is hard. | Split by responsibility. |
| Prop drilling everything | Coupling and churn. | Lift or use context/store appropriately. |
| Duplicated server state | Inconsistent UI. | Treat server state separately from client state. |
| No error boundaries | One error blanks the page. | Add boundaries and fallbacks. |

### SK-29.6 Quality checks

<a id="sk-29-6-quality-checks"></a>

- [ ] Component responsibilities are clear.
- [ ] State placement is justified.
- [ ] Data flow is unidirectional.
- [ ] Loading, error, and empty states exist.
- [ ] Hooks are extracted for reuse.
- [ ] Error boundaries are present.

### SK-29.7 Tools and references

<a id="sk-29-7-tools-and-references"></a>

- React docs
- React DevTools
- Error boundary
- State library

### SK-29.8 Inputs and outputs

<a id="sk-29-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Product requirements, existing component tree. |
| Outputs | Component architecture with state and data flow. |

### SK-29.9 Related skills

<a id="sk-29-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-30 | Skill | Next.js App Router |
| SK-31 | Skill | TypeScript Rigor |
| SK-32 | Skill | State Management |
| SK-37 | Skill | Data Fetching |

### SK-29.10 Skill card

<a id="sk-29-10-skill-card"></a>

```yaml
name: React Architecture
id: SK-29
domain: Frontend
purpose: Structure a React application so state, data flow, and boundaries stay clear as it grows.
activate_when: >
  When starting a React app, refactoring a tangled component tree, or adding a major feature.
do_not_activate_when: >
  When the change is a small component in an established structure.
inputs: Product requirements, existing component tree.
outputs: Component architecture with state and data flow.
related: SK-30, SK-31, SK-32, SK-37
review_cadence: quarterly
owner: agent skill system
```

### SK-29.11 Activation prompt

<a id="sk-29-11-activation-prompt"></a>

```text
Use the React Architecture skill.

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

## SK-30 - Next.js App Router

<a id="sk-30"></a>

| Field | Value |
| --- | --- |
| ID | SK-30 |
| Domain | Frontend |
| Purpose | Use the App Router's server, routing, and rendering primitives correctly. |
| Order in library | 2 of 76 |

> **Purpose**
>
> Use the App Router's server, routing, and rendering primitives correctly.

### SK-30.1 Activation rules

<a id="sk-30-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When building or refactoring a Next.js application with the App Router. | When the project uses the Pages Router or a different framework. | Relevant project context and the stated inputs. |

### SK-30.2 Workflow

<a id="sk-30-2-workflow"></a>

1. Map routes to the app directory and define layouts.

2. Choose server components by default and client components only where interactivity is needed.

3. Place data fetching on the server where possible.

4. Define loading, error, and not-found boundaries.

5. Configure caching and revalidation explicitly.

6. Verify navigation, metadata, and streaming.

### SK-30.3 Standards and best practices

<a id="sk-30-3-standards-and-best-practices"></a>

- Server components by default.
- Client boundaries only where needed.
- Explicit caching and revalidation.
- Loading and error boundaries.
- Metadata per route.

### SK-30.4 Implementation guidance

<a id="sk-30-4-implementation-guidance"></a>

The App Router favors server-first rendering. Server components reduce client JavaScript and keep data access on the server, while client components provide interactivity at the leaf. Mark client boundaries deliberately, because a client boundary pulls its imports into the bundle.

Caching and revalidation must be explicit; defaults have changed across releases and are a common source of stale data. Add loading and error boundaries for every route segment. Verify metadata, navigation, and streaming behavior in a production build.

### SK-30.5 Anti-patterns

<a id="sk-30-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Making everything a client component | Bundle size and data exposure grow. | Use client components only where interactivity requires it. |
| Implicit caching assumptions | Stale data or over-fetching. | Configure caching and revalidation explicitly. |
| No loading or error boundaries | Navigation feels broken. | Add segment-level boundaries. |
| Fetching in the client when the server can do it | Slower and more exposed. | Fetch on the server where possible. |

### SK-30.6 Quality checks

<a id="sk-30-6-quality-checks"></a>

- [ ] Routes and layouts are mapped.
- [ ] Client boundaries are deliberate.
- [ ] Caching is explicit.
- [ ] Loading and error boundaries exist.
- [ ] Metadata is defined.
- [ ] Production build was verified.

### SK-30.7 Tools and references

<a id="sk-30-7-tools-and-references"></a>

- Next.js docs
- Next.js DevTools
- Production build
- Lighthouse

### SK-30.8 Inputs and outputs

<a id="sk-30-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Application requirements, data sources, deployment target. |
| Outputs | App Router architecture with routes, boundaries, and caching. |

### SK-30.9 Related skills

<a id="sk-30-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-29 | Skill | React Architecture |
| SK-31 | Skill | TypeScript Rigor |
| SK-34 | Skill | Frontend Performance |
| SK-37 | Skill | Data Fetching |

### SK-30.10 Skill card

<a id="sk-30-10-skill-card"></a>

```yaml
name: Next.js App Router
id: SK-30
domain: Frontend
purpose: Use the App Router's server, routing, and rendering primitives correctly.
activate_when: >
  When building or refactoring a Next.js application with the App Router.
do_not_activate_when: >
  When the project uses the Pages Router or a different framework.
inputs: Application requirements, data sources, deployment target.
outputs: App Router architecture with routes, boundaries, and caching.
related: SK-29, SK-31, SK-34, SK-37
review_cadence: quarterly
owner: agent skill system
```

### SK-30.11 Activation prompt

<a id="sk-30-11-activation-prompt"></a>

```text
Use the Next.js App Router skill.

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

## SK-31 - TypeScript Rigor

<a id="sk-31"></a>

| Field | Value |
| --- | --- |
| ID | SK-31 |
| Domain | Frontend |
| Purpose | Use TypeScript to model the domain and catch errors without weakening the type system. |
| Order in library | 3 of 76 |

> **Purpose**
>
> Use TypeScript to model the domain and catch errors without weakening the type system.

### SK-31.1 Activation rules

<a id="sk-31-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When designing types, refactoring, or fixing recurring runtime errors. | When writing a throwaway script with no consumers. | Relevant project context and the stated inputs. |

### SK-31.2 Workflow

<a id="sk-31-2-workflow"></a>

1. Model the domain with explicit types.

2. Make invalid states unrepresentable.

3. Narrow unknown input at the boundary.

4. Avoid any, non-null assertions, and unnecessary casts.

5. Use discriminated unions for state.

6. Enable strict compiler options.

### SK-31.3 Standards and best practices

<a id="sk-31-3-standards-and-best-practices"></a>

- Strict mode.
- No any without a justification.
- Validate unknown input.
- Discriminated unions for state.
- Types describe the domain, not the implementation.

### SK-31.4 Implementation guidance

<a id="sk-31-4-implementation-guidance"></a>

TypeScript is most valuable when types describe the domain and make invalid states unrepresentable. A union of 'idle' | 'loading' | 'success' | 'error' with required payloads is safer than a bag of optional booleans. Narrow unknown input at the boundary with a schema validator.

Avoid any, non-null assertions, and casts that silence the compiler without fixing the model. Enable strict mode and treat compiler errors as design feedback, not obstacles.

### SK-31.5 Anti-patterns

<a id="sk-31-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Using any everywhere | The type system provides no safety. | Model the domain or use unknown with narrowing. |
| Optional booleans for state | Impossible combinations are representable. | Use discriminated unions. |
| Non-null assertions | Runtime crashes. | Handle null explicitly. |
| Casting input | Invalid data flows through. | Validate at the boundary. |

### SK-31.6 Quality checks

<a id="sk-31-6-quality-checks"></a>

- [ ] Strict mode is enabled.
- [ ] Domain types are explicit.
- [ ] Invalid states are unrepresentable.
- [ ] Unknown input is validated.
- [ ] No unjustified any or assertions.
- [ ] Compiler errors are resolved.

### SK-31.7 Tools and references

<a id="sk-31-7-tools-and-references"></a>

- TypeScript compiler
- Schema validator
- ESLint type-aware rules
- ts-essentials or type helpers

### SK-31.8 Inputs and outputs

<a id="sk-31-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Domain model, API contracts, existing types. |
| Outputs | Typed domain model with strict compiler settings. |

### SK-31.9 Related skills

<a id="sk-31-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-29 | Skill | React Architecture |
| SK-36 | Skill | Forms and Validation |
| SK-47 | Skill | API Design |

### SK-31.10 Skill card

<a id="sk-31-10-skill-card"></a>

```yaml
name: TypeScript Rigor
id: SK-31
domain: Frontend
purpose: Use TypeScript to model the domain and catch errors without weakening the type system.
activate_when: >
  When designing types, refactoring, or fixing recurring runtime errors.
do_not_activate_when: >
  When writing a throwaway script with no consumers.
inputs: Domain model, API contracts, existing types.
outputs: Typed domain model with strict compiler settings.
related: SK-29, SK-36, SK-47
review_cadence: quarterly
owner: agent skill system
```

### SK-31.11 Activation prompt

<a id="sk-31-11-activation-prompt"></a>

```text
Use the TypeScript Rigor skill.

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

## SK-32 - State Management

<a id="sk-32"></a>

| Field | Value |
| --- | --- |
| ID | SK-32 |
| Domain | Frontend |
| Purpose | Choose the simplest state architecture that fits the application's sharing and update needs. |
| Order in library | 4 of 76 |

> **Purpose**
>
> Choose the simplest state architecture that fits the application's sharing and update needs.

### SK-32.1 Activation rules

<a id="sk-32-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When state is shared across routes, updated frequently, or synchronized with a server. | When state is local and simple. | Relevant project context and the stated inputs. |

### SK-32.2 Workflow

<a id="sk-32-2-workflow"></a>

1. Separate client state from server state.

2. Identify what must be shared and how often it changes.

3. Choose local state, context, or an external store.

4. Define update semantics and derived state.

5. Handle persistence and synchronization.

6. Test state transitions.

### SK-32.3 Standards and best practices

<a id="sk-32-3-standards-and-best-practices"></a>

- Server state is not client state.
- Keep state minimal and normalized.
- Derive instead of duplicate.
- Make updates explicit.
- Test transitions.

### SK-32.4 Implementation guidance

<a id="sk-32-4-implementation-guidance"></a>

State management is a design choice, not a library choice. Server state has different semantics from client state: it is cached, asynchronous, and can become stale. Use a data-fetching library for server state and a small store or context for client state.

Keep state minimal and derive the rest. Duplicated state drifts. Make updates explicit and test transitions, especially for multi-step flows and optimistic updates.

### SK-32.5 Anti-patterns

<a id="sk-32-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Putting server data in a global store by hand | Stale data and cache bugs. | Use a data-fetching library. |
| Duplicating derived state | Inconsistency. | Derive with selectors or memoization. |
| Using a store for everything | Unnecessary complexity. | Keep local state local. |
| Implicit updates | Bugs are hard to trace. | Make updates explicit and testable. |

### SK-32.6 Quality checks

<a id="sk-32-6-quality-checks"></a>

- [ ] Client and server state are separated.
- [ ] State is minimal.
- [ ] Updates are explicit.
- [ ] Derived state is computed.
- [ ] Persistence and sync are handled.
- [ ] Transitions are tested.

### SK-32.7 Tools and references

<a id="sk-32-7-tools-and-references"></a>

- TanStack Query
- Zustand
- React context
- Redux if justified

### SK-32.8 Inputs and outputs

<a id="sk-32-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Application state needs, server APIs, persistence. |
| Outputs | State architecture with update and sync rules. |

### SK-32.9 Related skills

<a id="sk-32-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-29 | Skill | React Architecture |
| SK-37 | Skill | Data Fetching |
| SK-36 | Skill | Forms and Validation |

### SK-32.10 Skill card

<a id="sk-32-10-skill-card"></a>

```yaml
name: State Management
id: SK-32
domain: Frontend
purpose: Choose the simplest state architecture that fits the application's sharing and update needs.
activate_when: >
  When state is shared across routes, updated frequently, or synchronized with a server.
do_not_activate_when: >
  When state is local and simple.
inputs: Application state needs, server APIs, persistence.
outputs: State architecture with update and sync rules.
related: SK-29, SK-37, SK-36
review_cadence: quarterly
owner: agent skill system
```

### SK-32.11 Activation prompt

<a id="sk-32-11-activation-prompt"></a>

```text
Use the State Management skill.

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

## SK-33 - Tailwind System

<a id="sk-33"></a>

| Field | Value |
| --- | --- |
| ID | SK-33 |
| Domain | Frontend |
| Purpose | Use utility classes without losing design consistency or maintainability. |
| Order in library | 5 of 76 |

> **Purpose**
>
> Use utility classes without losing design consistency or maintainability.

### SK-33.1 Activation rules

<a id="sk-33-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When adopting Tailwind, building a component library, or fixing class sprawl. | When the project uses a different styling approach. | Relevant project context and the stated inputs. |

### SK-33.2 Workflow

<a id="sk-33-2-workflow"></a>

1. Configure the theme with design tokens.

2. Build reusable components instead of repeating utilities.

3. Extract variant patterns with class utilities.

4. Enforce consistent spacing, color, and type.

5. Purge unused classes in production.

6. Document component usage.

### SK-33.3 Standards and best practices

<a id="sk-33-3-standards-and-best-practices"></a>

- Theme tokens, not arbitrary values.
- Components over repeated utilities.
- Consistent variants.
- Accessibility classes preserved.
- Production purge configured.

### SK-33.4 Implementation guidance

<a id="sk-33-4-implementation-guidance"></a>

Tailwind is powerful when it is used as a design-token system and dangerous when every element gets a bespoke set of classes. Configure the theme to match the design system, then build components that compose utilities. Extract repeated variant patterns with a class utility.

Avoid arbitrary values that bypass the theme. Keep accessibility-related classes such as focus-visible and sr-only. Verify the production purge does not remove dynamic classes.

### SK-33.5 Anti-patterns

<a id="sk-33-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Arbitrary values everywhere | The theme is meaningless. | Extend the theme instead. |
| Copy-pasting utility strings | Inconsistency and churn. | Build components. |
| Dynamic class names | Purge removes them. | Safelist or compose statically. |
| Ignoring focus styles | Keyboard users lose focus. | Always include focus-visible styles. |

### SK-33.6 Quality checks

<a id="sk-33-6-quality-checks"></a>

- [ ] The theme is token-based.
- [ ] Components encapsulate utilities.
- [ ] Variants are consistent.
- [ ] Focus styles are present.
- [ ] Purge is configured.
- [ ] Documentation exists.

### SK-33.7 Tools and references

<a id="sk-33-7-tools-and-references"></a>

- Tailwind config
- Class variance authority
- Prettier plugin
- Storybook

### SK-33.8 Inputs and outputs

<a id="sk-33-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Design tokens, component inventory, existing markup. |
| Outputs | Tailwind theme and component system. |

### SK-33.9 Related skills

<a id="sk-33-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-20 | Skill | Spacing and Layout |
| SK-25 | Skill | Design System Architecture |
| SK-31 | Skill | TypeScript Rigor |

### SK-33.10 Skill card

<a id="sk-33-10-skill-card"></a>

```yaml
name: Tailwind System
id: SK-33
domain: Frontend
purpose: Use utility classes without losing design consistency or maintainability.
activate_when: >
  When adopting Tailwind, building a component library, or fixing class sprawl.
do_not_activate_when: >
  When the project uses a different styling approach.
inputs: Design tokens, component inventory, existing markup.
outputs: Tailwind theme and component system.
related: SK-20, SK-25, SK-31
review_cadence: quarterly
owner: agent skill system
```

### SK-33.11 Activation prompt

<a id="sk-33-11-activation-prompt"></a>

```text
Use the Tailwind System skill.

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

## SK-34 - Frontend Performance

<a id="sk-34"></a>

| Field | Value |
| --- | --- |
| ID | SK-34 |
| Domain | Frontend |
| Purpose | Meet performance budgets for loading, interaction, and visual stability. |
| Order in library | 6 of 76 |

> **Purpose**
>
> Meet performance budgets for loading, interaction, and visual stability.

### SK-34.1 Activation rules

<a id="sk-34-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When a page is slow, a bundle is large, or a release adds significant client code. | When the change is server-side and does not affect rendering. | Relevant project context and the stated inputs. |

### SK-34.2 Workflow

<a id="sk-34-2-workflow"></a>

1. Measure Core Web Vitals and bundle size.

2. Identify the dominant cost: JavaScript, images, fonts, or layout.

3. Reduce critical JavaScript and defer non-critical work.

4. Optimize images and fonts.

5. Prevent layout shift.

6. Add a budget and alert.

### SK-34.3 Standards and best practices

<a id="sk-34-3-standards-and-best-practices"></a>

- Measure in the field.
- Ship less JavaScript.
- Reserve space for media.
- Lazy-load below the fold.
- Enforce a budget.

### SK-34.4 Implementation guidance

<a id="sk-34-4-implementation-guidance"></a>

Frontend performance is dominated by JavaScript, images, and layout stability. Measure field data, not only lab data. Reduce the initial bundle, defer non-critical code, and avoid large dependencies for small tasks.

Reserve space for images and embeds to prevent layout shift. Lazy-load below-the-fold media. Set a performance budget and enforce it in CI, because performance decays silently without a budget.

### SK-34.5 Anti-patterns

<a id="sk-34-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Optimizing without measuring | Effort goes to the wrong cost. | Profile first. |
| Large dependencies for small tasks | Bundle bloat. | Use native APIs or smaller libraries. |
| No image dimensions | Layout shift. | Set width and height or aspect ratio. |
| No budget | Performance regresses silently. | Add CI checks. |

### SK-34.6 Quality checks

<a id="sk-34-6-quality-checks"></a>

- [ ] Core Web Vitals are measured.
- [ ] Bundle size is within budget.
- [ ] Images and fonts are optimized.
- [ ] Layout shift is minimized.
- [ ] Lazy loading is used appropriately.
- [ ] A budget is enforced.

### SK-34.7 Tools and references

<a id="sk-34-7-tools-and-references"></a>

- Lighthouse
- WebPageTest
- Bundle analyzer
- Browser performance panel

### SK-34.8 Inputs and outputs

<a id="sk-34-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Page, bundle, field data, performance targets. |
| Outputs | Optimized frontend with enforced budgets. |

### SK-34.9 Related skills

<a id="sk-34-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-30 | Skill | Next.js App Router |
| SK-33 | Skill | Tailwind System |
| SK-26 | Skill | Browser and Device Verification |

### SK-34.10 Skill card

<a id="sk-34-10-skill-card"></a>

```yaml
name: Frontend Performance
id: SK-34
domain: Frontend
purpose: Meet performance budgets for loading, interaction, and visual stability.
activate_when: >
  When a page is slow, a bundle is large, or a release adds significant client code.
do_not_activate_when: >
  When the change is server-side and does not affect rendering.
inputs: Page, bundle, field data, performance targets.
outputs: Optimized frontend with enforced budgets.
related: SK-30, SK-33, SK-26
review_cadence: quarterly
owner: agent skill system
```

### SK-34.11 Activation prompt

<a id="sk-34-11-activation-prompt"></a>

```text
Use the Frontend Performance skill.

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

## SK-35 - Frontend Testing

<a id="sk-35"></a>

| Field | Value |
| --- | --- |
| ID | SK-35 |
| Domain | Frontend |
| Purpose | Test user-visible behavior with a balanced portfolio of unit, integration, and end-to-end tests. |
| Order in library | 7 of 76 |

> **Purpose**
>
> Test user-visible behavior with a balanced portfolio of unit, integration, and end-to-end tests.

### SK-35.1 Activation rules

<a id="sk-35-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When adding a feature, fixing a UI bug, or changing a critical flow. | When the change is purely visual and covered by a screenshot test. | Relevant project context and the stated inputs. |

### SK-35.2 Workflow

<a id="sk-35-2-workflow"></a>

1. Identify the critical user journeys.

2. Write unit tests for logic and hooks.

3. Write integration tests for components with real providers.

4. Write end-to-end tests for critical flows.

5. Test accessibility in the same suite.

6. Keep the suite fast and reliable.

### SK-35.3 Standards and best practices

<a id="sk-35-3-standards-and-best-practices"></a>

- Test behavior, not implementation.
- Use real providers in integration tests.
- Keep end-to-end tests few and critical.
- Test accessibility.
- Fix flaky tests immediately.

### SK-35.4 Implementation guidance

<a id="sk-35-4-implementation-guidance"></a>

Frontend testing is a portfolio. Unit tests cover logic and hooks; integration tests cover components with realistic providers; end-to-end tests cover critical journeys. Too many end-to-end tests are slow and flaky; too few leave regressions invisible.

Test the behavior users see, not internal state. Use real providers where a mock would hide integration issues. Include accessibility assertions in the same suite so they are not skipped. Flaky tests erode trust; fix or delete them quickly.

### SK-35.5 Anti-patterns

<a id="sk-35-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Testing implementation details | Refactors break tests without behavior changes. | Assert observable behavior. |
| Mocking everything | Integration failures are hidden. | Use real providers where practical. |
| Too many end-to-end tests | Slow and flaky. | Keep them for critical journeys. |
| Ignoring accessibility | Regressions ship. | Add axe assertions. |

### SK-35.6 Quality checks

<a id="sk-35-6-quality-checks"></a>

- [ ] Critical journeys are covered.
- [ ] Logic tests exist.
- [ ] Integration tests use real providers.
- [ ] End-to-end tests are focused.
- [ ] Accessibility is tested.
- [ ] The suite is fast and reliable.

### SK-35.7 Tools and references

<a id="sk-35-7-tools-and-references"></a>

- Vitest
- Testing Library
- Playwright
- axe

### SK-35.8 Inputs and outputs

<a id="sk-35-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Feature, component tree, critical journeys. |
| Outputs | Test suite with coverage of behavior and accessibility. |

### SK-35.9 Related skills

<a id="sk-35-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-05 | Skill | Test-Driven Development |
| SK-29 | Skill | React Architecture |
| SK-44 | Skill | Android Testing |

### SK-35.10 Skill card

<a id="sk-35-10-skill-card"></a>

```yaml
name: Frontend Testing
id: SK-35
domain: Frontend
purpose: Test user-visible behavior with a balanced portfolio of unit, integration, and end-to-end tests.
activate_when: >
  When adding a feature, fixing a UI bug, or changing a critical flow.
do_not_activate_when: >
  When the change is purely visual and covered by a screenshot test.
inputs: Feature, component tree, critical journeys.
outputs: Test suite with coverage of behavior and accessibility.
related: SK-05, SK-29, SK-44
review_cadence: quarterly
owner: agent skill system
```

### SK-35.11 Activation prompt

<a id="sk-35-11-activation-prompt"></a>

```text
Use the Frontend Testing skill.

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

## SK-36 - Forms and Validation

<a id="sk-36"></a>

| Field | Value |
| --- | --- |
| ID | SK-36 |
| Domain | Frontend |
| Purpose | Design forms that are easy to complete and recover from errors. |
| Order in library | 8 of 76 |

> **Purpose**
>
> Design forms that are easy to complete and recover from errors.

### SK-36.1 Activation rules

<a id="sk-36-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When building signup, checkout, settings, or any multi-field form. | When the form is a single search input. | Relevant project context and the stated inputs. |

### SK-36.2 Workflow

<a id="sk-36-2-workflow"></a>

1. Model the form state and validation schema.

2. Group fields by meaning.

3. Validate on blur or submit, not every keystroke.

4. Show errors beside the field with a specific fix.

5. Preserve input on failure.

6. Handle submission, pending, success, and error states.

### SK-36.3 Standards and best practices

<a id="sk-36-3-standards-and-best-practices"></a>

- Validate at the right time.
- Specific, actionable errors.
- Preserve user input.
- Accessible labels and descriptions.
- Clear submission feedback.

### SK-36.4 Implementation guidance

<a id="sk-36-4-implementation-guidance"></a>

Forms are where most users abandon. Group fields by meaning, keep the number of questions to the minimum, and validate at a time that helps rather than punishes. Inline errors should name the field, the problem, and the fix, and should clear when the input becomes valid.

Preserve input on failure and submission errors. Handle pending, success, and error states explicitly. Use accessible labels and descriptions, and test with keyboard and screen reader.

### SK-36.5 Anti-patterns

<a id="sk-36-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Validating on every keystroke | Users are punished while typing. | Validate on blur or submit. |
| Generic errors | Users cannot fix the problem. | Be specific and give an example. |
| Clearing input on error | Users retype everything. | Preserve values. |
| Hiding disabled reasons | Users do not know what is missing. | Explain the missing requirement. |

### SK-36.6 Quality checks

<a id="sk-36-6-quality-checks"></a>

- [ ] Fields are grouped by meaning.
- [ ] Validation timing is appropriate.
- [ ] Errors are specific and actionable.
- [ ] Input is preserved.
- [ ] Submission states are handled.
- [ ] The form is accessible.

### SK-36.7 Tools and references

<a id="sk-36-7-tools-and-references"></a>

- React Hook Form
- Zod
- TanStack Form
- Testing Library

### SK-36.8 Inputs and outputs

<a id="sk-36-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Form requirements, validation rules, submission API. |
| Outputs | Accessible form with validation and recovery. |

### SK-36.9 Related skills

<a id="sk-36-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-23 | Skill | Accessibility Design |
| SK-31 | Skill | TypeScript Rigor |
| SK-35 | Skill | Frontend Testing |

### SK-36.10 Skill card

<a id="sk-36-10-skill-card"></a>

```yaml
name: Forms and Validation
id: SK-36
domain: Frontend
purpose: Design forms that are easy to complete and recover from errors.
activate_when: >
  When building signup, checkout, settings, or any multi-field form.
do_not_activate_when: >
  When the form is a single search input.
inputs: Form requirements, validation rules, submission API.
outputs: Accessible form with validation and recovery.
related: SK-23, SK-31, SK-35
review_cadence: quarterly
owner: agent skill system
```

### SK-36.11 Activation prompt

<a id="sk-36-11-activation-prompt"></a>

```text
Use the Forms and Validation skill.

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

## SK-37 - Data Fetching

<a id="sk-37"></a>

| Field | Value |
| --- | --- |
| ID | SK-37 |
| Domain | Frontend |
| Purpose | Fetch, cache, and synchronize server state without duplicating or stale data. |
| Order in library | 9 of 76 |

> **Purpose**
>
> Fetch, cache, and synchronize server state without duplicating or stale data.

### SK-37.1 Activation rules

<a id="sk-37-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When a component needs data from an API or a server action. | When the data is static and bundled at build time. | Relevant project context and the stated inputs. |

### SK-37.2 Workflow

<a id="sk-37-2-workflow"></a>

1. Define the query keys and cache boundaries.

2. Fetch on the server where possible and on the client where needed.

3. Handle loading, error, empty, and stale states.

4. Invalidate or update the cache after mutations.

5. Add optimistic updates only when rollback is safe.

6. Test the states.

### SK-37.3 Standards and best practices

<a id="sk-37-3-standards-and-best-practices"></a>

- Server state is cached, not stored manually.
- Query keys include all dependencies.
- Loading, error, and empty states are designed.
- Mutations update the cache.
- Optimistic updates require rollback.

### SK-37.4 Implementation guidance

<a id="sk-37-4-implementation-guidance"></a>

Data fetching is a state machine with caching. A data-fetching library handles the caching, deduplication, and synchronization; doing it by hand usually produces stale or duplicated state. Define query keys that include every dependency, including user and tenant.

Design loading, error, empty, and stale states. Invalidate or update the cache after mutations. Use optimistic updates only when the action is reversible and rollback is reliable.

### SK-37.5 Anti-patterns

<a id="sk-37-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Storing server data in local state manually | Stale and duplicated data. | Use a data-fetching library. |
| Query keys missing dependencies | Users see each other's data. | Include tenant and user in keys. |
| No loading or error states | The UI feels broken. | Design every state. |
| Optimistic updates without rollback | The UI lies after a failure. | Roll back on error. |

### SK-37.6 Quality checks

<a id="sk-37-6-quality-checks"></a>

- [ ] Query keys include dependencies.
- [ ] Loading, error, and empty states exist.
- [ ] Mutations update the cache.
- [ ] Optimistic updates can roll back.
- [ ] Server and client fetching are chosen deliberately.
- [ ] States are tested.

### SK-37.7 Tools and references

<a id="sk-37-7-tools-and-references"></a>

- TanStack Query
- SWR
- Server actions
- Fetch

### SK-37.8 Inputs and outputs

<a id="sk-37-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | API contracts, cache requirements, mutation behavior. |
| Outputs | Data-fetching layer with cache and state handling. |

### SK-37.9 Related skills

<a id="sk-37-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-30 | Skill | Next.js App Router |
| SK-32 | Skill | State Management |
| SK-36 | Skill | Forms and Validation |

### SK-37.10 Skill card

<a id="sk-37-10-skill-card"></a>

```yaml
name: Data Fetching
id: SK-37
domain: Frontend
purpose: Fetch, cache, and synchronize server state without duplicating or stale data.
activate_when: >
  When a component needs data from an API or a server action.
do_not_activate_when: >
  When the data is static and bundled at build time.
inputs: API contracts, cache requirements, mutation behavior.
outputs: Data-fetching layer with cache and state handling.
related: SK-30, SK-32, SK-36
review_cadence: quarterly
owner: agent skill system
```

### SK-37.11 Activation prompt

<a id="sk-37-11-activation-prompt"></a>

```text
Use the Data Fetching skill.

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

## SK-38 - Component API Design

<a id="sk-38"></a>

| Field | Value |
| --- | --- |
| ID | SK-38 |
| Domain | Frontend |
| Purpose | Design component APIs that are expressive, consistent, and hard to misuse. |
| Order in library | 10 of 76 |

> **Purpose**
>
> Design component APIs that are expressive, consistent, and hard to misuse.

### SK-38.1 Activation rules

<a id="sk-38-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When creating a reusable component or publishing a design system. | When the component is used in only one place and is unlikely to be reused. | Relevant project context and the stated inputs. |

### SK-38.2 Workflow

<a id="sk-38-2-workflow"></a>

1. Define the component's responsibility and non-responsibilities.

2. Design props around intent, not implementation.

3. Handle composition and slot patterns.

4. Design every state and accessibility attribute.

5. Write examples and usage guidance.

6. Test the API with real consumers.

### SK-38.3 Standards and best practices

<a id="sk-38-3-standards-and-best-practices"></a>

- Intent-revealing props.
- Composition over configuration.
- Every state designed.
- Accessibility built in.
- Examples and guidance.

### SK-38.4 Implementation guidance

<a id="sk-38-4-implementation-guidance"></a>

A component API is a contract. Props should describe what the caller wants, not how the component works. Prefer composition and slots over a long list of boolean props. Handle every state and accessibility attribute inside the component so consumers cannot forget them.

Write examples for common cases and guidance for when not to use the component. Test the API with real consumers before publishing, because an API that is awkward in one place will be awkward everywhere.

### SK-38.5 Anti-patterns

<a id="sk-38-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Boolean prop explosion | The API is hard to understand and test. | Use composition or variant objects. |
| Ignoring accessibility | Every consumer reimplements it incorrectly. | Build accessibility in. |
| No examples | Consumers guess. | Write examples. |
| Leaking implementation details | Refactors break consumers. | Keep the API intentional. |

### SK-38.6 Quality checks

<a id="sk-38-6-quality-checks"></a>

- [ ] Responsibility is clear.
- [ ] Props describe intent.
- [ ] Composition is supported.
- [ ] Every state is designed.
- [ ] Accessibility is built in.
- [ ] Examples exist.

### SK-38.7 Tools and references

<a id="sk-38-7-tools-and-references"></a>

- Storybook
- TypeScript
- Testing Library
- Design tokens

### SK-38.8 Inputs and outputs

<a id="sk-38-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Component requirements, design system, consumer needs. |
| Outputs | Component API with states, accessibility, and examples. |

### SK-38.9 Related skills

<a id="sk-38-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-25 | Skill | Design System Architecture |
| SK-29 | Skill | React Architecture |
| SK-35 | Skill | Frontend Testing |

### SK-38.10 Skill card

<a id="sk-38-10-skill-card"></a>

```yaml
name: Component API Design
id: SK-38
domain: Frontend
purpose: Design component APIs that are expressive, consistent, and hard to misuse.
activate_when: >
  When creating a reusable component or publishing a design system.
do_not_activate_when: >
  When the component is used in only one place and is unlikely to be reused.
inputs: Component requirements, design system, consumer needs.
outputs: Component API with states, accessibility, and examples.
related: SK-25, SK-29, SK-35
review_cadence: quarterly
owner: agent skill system
```

### SK-38.11 Activation prompt

<a id="sk-38-11-activation-prompt"></a>

```text
Use the Component API Design skill.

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
