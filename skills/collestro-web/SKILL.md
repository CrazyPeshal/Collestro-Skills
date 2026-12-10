---
name: collestro-web
description: Use when building a React, Next.js, TypeScript, or Tailwind frontend. Covers component architecture, state, data fetching, forms, performance, testing, and accessibility.
---

# Collestro Web

Frontend complexity grows faster than backend complexity because state, rendering, network, and user input interact. This skill exists to keep a web application understandable, fast, and accessible.

**Author:** @CrazyPeshal

## When to activate

- Building or refactoring a React or Next.js application.
- Adding TypeScript, state management, data fetching, or forms.
- Fixing performance, accessibility, or rendering issues.

Do not activate for a backend-only task.

## Workflow

1. **Define the component boundaries.** Separate UI, state, and data fetching.
2. **Choose state placement.** Local, context, or an external store.
3. **Model the domain with TypeScript.** Make invalid states unrepresentable.
4. **Fetch server state deliberately.** Query keys, caching, invalidation, and optimistic updates.
5. **Design forms.** Validation timing, accessible labels, and error recovery.
6. **Optimize performance.** Bundle size, rendering, images, fonts, and layout shift.
7. **Test behavior.** Unit, integration, and end-to-end.
8. **Verify in a real browser.** Smallest and largest screens, keyboard, zoom, and screen reader.

## Standards

- **Components do one thing.**
- **State lives as close to where it is used as possible.**
- **Server state is not client state.**
- **Strict TypeScript.**
- **Accessible by default.**
- **Measure before optimizing.**
- **Test behavior, not implementation.**

## Implementation guidance

### React architecture

Keep state local when possible, lift it only when siblings need it, and use a store for cross-cutting state that changes often. Separate presentational components from data-fetching and stateful logic. Extract custom hooks for reusable behavior. Define error boundaries at the route or region level.

### Next.js App Router

Use server components by default and client components only where interactivity is needed. Mark client boundaries deliberately. Configure caching and revalidation explicitly. Add loading and error boundaries for every route segment. Verify metadata, navigation, and streaming in a production build.

### TypeScript

Model the domain with explicit types. Use discriminated unions for state. Narrow unknown input at the boundary. Avoid `any`, non-null assertions, and unnecessary casts. Enable strict mode and treat compiler errors as design feedback.

### Data fetching

Use a data-fetching library for server state. Define query keys that include every dependency, including tenant and user. Design loading, error, empty, and stale states. Invalidate or update the cache after mutations. Use optimistic updates only when rollback is reliable.

### Performance

Measure Core Web Vitals and bundle size. Reduce critical JavaScript and defer non-critical work. Optimize images and fonts. Reserve space for media to prevent layout shift. Set a performance budget and enforce it in CI.

## Anti-patterns

| Anti-pattern | Why it fails | Correction |
|---|---|---|
| Giant components | Changes are risky. | Split by responsibility. |
| Prop drilling everything | Coupling and churn. | Lift or use context/store appropriately. |
| Storing server data in local state | Stale and duplicated data. | Use a data-fetching library. |
| Making everything a client component | Bundle size grows. | Use server components by default. |
| Testing implementation details | Refactors break tests. | Assert observable behavior. |
| No real-browser verification | Rendering issues are missed. | Test in a real browser. |

## Quality checks

- [ ] Component responsibilities are clear.
- [ ] State placement is justified.
- [ ] Server and client state are separated.
- [ ] TypeScript is strict and domain-modeled.
- [ ] Loading, error, and empty states are designed.
- [ ] Performance is measured and within budget.
- [ ] Accessibility is verified.
- [ ] The application was tested in a real browser.
- [ ] The Security Gate in `collestro-secure` passed, or exceptions are stated.

## References

- `collestro-secure.md` — Security Gate before handover.
- `collestro-build.md` — implementation and tests.
- `collestro-design.md` — visual direction and accessibility.
- `collestro-review.md` — code review.

## Knowledge base

Deep reference files merged from the Product Operating Manual and uploaded guides:

- [Web Production Controls](checklists/web-production-controls.md)
- [Web Frontend Skills](rules/web-frontend-skills.md)
- [Web Ecosystem Repos](sources/web-ecosystem-repos.md)

## Expansion library

Deep reference files added in the v2.1.0 knowledge-base expansion pass. Loaded only when the task needs them; the entry point above stays lean.

### Laws (laws/)

Laws and principles: statement, origin, application, examples, anti-examples, edge cases, conflicts.

- [Web architecture laws](laws/web-architecture-laws.md)

### Rules (rules/)

Numbered rule catalogs (MUST / SHOULD / MUST NOT) with rationale and verification.

- [Web rule catalog](rules/web-rule-catalog.md)

### Workflows (workflows/)

Step-by-step workflows with decision trees and exit criteria.

- [Web feature workflows](workflows/web-feature-workflows.md)

### Examples (examples/)

Annotated good/bad examples, case libraries, and worked scenarios.

- [Annotated react examples](examples/annotated-react-examples.md)

### Checklists (checklists/)

Printable gate checklists with pass/fail/N-A marking and evidence hints.

- [Web gate checklists](checklists/web-gate-checklists.md)

### References (references/)

Depth references for specific topics.

- [Performance depth](references/performance-depth.md)
- [State and data patterns](references/state-and-data-patterns.md)

### FAQ (faq/)

Frequently asked questions and troubleshooting entries.

- [Web faq](faq/web-faq.md)

### Sources (sources/)

Per-repository source notes (fetched from the linked repos).

- [Backend framework repos](sources/backend-framework-repos.md)
- [Frontend framework repos](sources/frontend-framework-repos.md)
