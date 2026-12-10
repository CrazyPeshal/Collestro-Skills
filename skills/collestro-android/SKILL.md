---
name: collestro-android
description: Use when building or refactoring an Android app with Kotlin and Jetpack Compose. Covers architecture, Compose state, coroutines, networking, dependency injection, testing, performance, and security.
---

# Collestro Android

Android development rewards explicit state, lifecycle awareness, and disciplined concurrency. This skill exists to keep an Android app testable, smooth, and safe as it grows.

**Author:** @CrazyPeshal

## When to activate

- Building or refactoring an Android app.
- Adding Compose UI, coroutines, networking, or dependency injection.
- Fixing lifecycle, performance, or security issues.

Do not activate for a server-only task.

## Workflow

1. **Define the architecture.** Separate UI, domain, and data layers.
2. **Model state explicitly.** Use unidirectional data flow and state hoisting.
3. **Handle lifecycle.** Save state, handle rotation, and prepare for process death.
4. **Use structured concurrency.** Choose dispatchers and honor cancellation.
5. **Wire networking and DI.** Set timeouts, caching, token refresh, and scopes.
6. **Test at every layer.** JVM, instrumented, and Compose UI tests.
7. **Measure performance.** Startup, frame time, memory, and battery on low-end devices.
8. **Secure the app.** Keystore, HTTPS, exported components, and deep links.

## Standards

- **UI, domain, and data separation.**
- **Unidirectional data flow.**
- **State hoisting and stable parameters.**
- **Structured concurrency and cooperative cancellation.**
- **Explicit timeouts and safe logging.**
- **Constructor injection and lifecycle-appropriate scopes.**
- **JVM tests first, instrumented tests where needed.**
- **No main-thread blocking.**

## Implementation guidance

### Architecture

A common shape separates UI (Compose and ViewModels), domain (use cases and models), and data (repositories and data sources). Dependencies point inward toward the domain, so the domain can be tested without Android. Modularize by feature when the team and build times justify it.

### Compose

Model UI state explicitly, hoist it to the owner, and keep leaf composables stateless. Use stable and immutable parameters to avoid unnecessary recomposition. Handle configuration changes and process death by saving state appropriately. Add semantics for accessibility and testing.

### Coroutines

Use structured concurrency so work is cancelled with its scope. Choose dispatchers deliberately: main for UI, IO for blocking I/O, Default for CPU work. Handle cancellation and exceptions explicitly. Use Flow for streams and StateFlow for UI state. Test with virtual time.

### Networking

Set explicit timeouts, configure retries with backoff, and handle token refresh without racing requests. Never log tokens or personal data. Model loading, error, and offline states. Use contract tests for serialization and error handling.

### Testing

Use JVM tests for domain and repository logic, instrumented tests for database and framework integration, and Compose UI tests for screens and semantics. Test lifecycle, rotation, and process death. Run on CI with a stable emulator. Fix flaky tests immediately.

### Performance

Measure startup and frame time with real workloads, then profile. Common causes are blocking I/O on the main thread, heavy recomposition, large allocations, and inefficient layouts. Test on low-end devices.

## Anti-patterns

| Anti-pattern | Why it fails | Correction |
|---|---|---|
| God activities or fragments | Untestable and fragile. | Split by responsibility and use ViewModels. |
| Stateful everything | Recomposition and testing problems. | Hoist state and keep leaves stateless. |
| Blocking the main thread | Jank and ANRs. | Use IO or Default dispatchers. |
| Ignoring process death | Users lose state. | Save and restore appropriately. |
| Default timeouts | Requests hang and drain battery. | Set explicit timeouts. |
| Secrets in SharedPreferences | Rooted devices can read them. | Use Keystore. |

## Quality checks

- [ ] Layers are separated.
- [ ] State is hoisted and stable.
- [ ] Lifecycle and process death are handled.
- [ ] Dispatchers and cancellation are explicit.
- [ ] Networking has timeouts and safe logging.
- [ ] Tests exist at every layer.
- [ ] Performance was measured on a low-end device.
- [ ] Security controls are verified.
- [ ] The Security Gate in `collestro-secure` passed, or exceptions are stated.

## References

- `collestro-secure.md` — Security Gate before handover.
- `collestro-build.md` — implementation and tests.
- `collestro-review.md` — code and security review.
- `collestro-design.md` — UI and accessibility.

## Knowledge base

Deep reference files merged from the Product Operating Manual and uploaded guides:

- [Android Compose Ui States](references/android-compose-ui-states.md)
- [Android Mobile Skills](rules/android-mobile-skills.md)
- [Android Ecosystem Repos](sources/android-ecosystem-repos.md)
- [Android Security And Build Hardening](workflows/android-security-and-build-hardening.md)

## Expansion library

Deep reference files added in the v2.1.0 knowledge-base expansion pass. Loaded only when the task needs them; the entry point above stays lean.

### Laws (laws/)

Laws and principles: statement, origin, application, examples, anti-examples, edge cases, conflicts.

- [Android architecture laws](laws/android-architecture-laws.md)

### Rules (rules/)

Numbered rule catalogs (MUST / SHOULD / MUST NOT) with rationale and verification.

- [Android rule catalog](rules/android-rule-catalog.md)

### Workflows (workflows/)

Step-by-step workflows with decision trees and exit criteria.

- [Android feature workflows](workflows/android-feature-workflows.md)

### Examples (examples/)

Annotated good/bad examples, case libraries, and worked scenarios.

- [Annotated kotlin examples](examples/annotated-kotlin-examples.md)
- [Coroutine flow gallery](examples/coroutine-flow-gallery.md)

### Checklists (checklists/)

Printable gate checklists with pass/fail/N-A marking and evidence hints.

- [Android gate checklists](checklists/android-gate-checklists.md)

### References (references/)

Depth references for specific topics.

- [Coroutines and flow depth](references/coroutines-and-flow-depth.md)
- [Lifecycle and state depth](references/lifecycle-and-state-depth.md)
- [Testing depth](references/testing-depth.md)

### FAQ (faq/)

Frequently asked questions and troubleshooting entries.

- [Android faq](faq/android-faq.md)

### Sources (sources/)

Per-repository source notes (fetched from the linked repos).

- [Android library repos](sources/android-library-repos.md)
- [Android platform repos](sources/android-platform-repos.md)
