# Android & Mobile Engineering Skills

## SK-39 - Android Architecture

<a id="sk-39"></a>

| Field | Value |
| --- | --- |
| ID | SK-39 |
| Domain | Mobile |
| Purpose | Structure an Android app with clear layers, modularization, and testability. |
| Order in library | 11 of 76 |

> **Purpose**
>
> Structure an Android app with clear layers, modularization, and testability.

### SK-39.1 Activation rules

<a id="sk-39-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When starting an Android app, modularizing a monolith, or adding a major feature. | When the change is a small screen in an established architecture. | Relevant project context and the stated inputs. |

### SK-39.2 Workflow

<a id="sk-39-2-workflow"></a>

1. Define modules by feature and layer.

2. Separate UI, domain, and data layers.

3. Define the data flow and state ownership.

4. Use dependency inversion at boundaries.

5. Plan navigation and deep links.

6. Write tests at each layer.

### SK-39.3 Standards and best practices

<a id="sk-39-3-standards-and-best-practices"></a>

- UI, domain, and data separation.
- Unidirectional data flow.
- Dependency inversion.
- Feature modules where scale requires.
- Testability at each layer.

### SK-39.4 Implementation guidance

<a id="sk-39-4-implementation-guidance"></a>

Android architecture is about boundaries and data flow. A common shape separates UI (Compose and ViewModels), domain (use cases and models), and data (repositories and data sources). Dependencies point inward toward the domain, so the domain can be tested without Android.

Modularize by feature when the team and build times justify it. Define navigation and deep links explicitly. Test each layer with the lightest test that verifies the behavior.

### SK-39.5 Anti-patterns

<a id="sk-39-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| God activities or fragments | Untestable and fragile. | Split by responsibility and use ViewModels. |
| Domain depending on Android | Unit tests require a device. | Keep the domain pure. |
| Skipping modularization at scale | Build times and ownership degrade. | Modularize by feature when needed. |
| No navigation plan | Deep links and back behavior break. | Define navigation explicitly. |

### SK-39.6 Quality checks

<a id="sk-39-6-quality-checks"></a>

- [ ] Layers are separated.
- [ ] Data flow is unidirectional.
- [ ] Dependencies point inward.
- [ ] Modules are justified.
- [ ] Navigation is defined.
- [ ] Tests exist at each layer.

### SK-39.7 Tools and references

<a id="sk-39-7-tools-and-references"></a>

- Android architecture guide
- Jetpack Compose
- ViewModel
- Hilt
- Gradle modules

### SK-39.8 Inputs and outputs

<a id="sk-39-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | App requirements, team size, scale expectations. |
| Outputs | Android architecture with layers, modules, and tests. |

### SK-39.9 Related skills

<a id="sk-39-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-40 | Skill | Jetpack Compose |
| SK-41 | Skill | Kotlin Coroutines and Flow |
| SK-43 | Skill | Android Dependency Injection |
| SK-44 | Skill | Android Testing |

### SK-39.10 Skill card

<a id="sk-39-10-skill-card"></a>

```yaml
name: Android Architecture
id: SK-39
domain: Mobile
purpose: Structure an Android app with clear layers, modularization, and testability.
activate_when: >
  When starting an Android app, modularizing a monolith, or adding a major feature.
do_not_activate_when: >
  When the change is a small screen in an established architecture.
inputs: App requirements, team size, scale expectations.
outputs: Android architecture with layers, modules, and tests.
related: SK-40, SK-41, SK-43, SK-44
review_cadence: quarterly
owner: agent skill system
```

### SK-39.11 Activation prompt

<a id="sk-39-11-activation-prompt"></a>

```text
Use the Android Architecture skill.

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

## SK-40 - Jetpack Compose

<a id="sk-40"></a>

| Field | Value |
| --- | --- |
| ID | SK-40 |
| Domain | Mobile |
| Purpose | Build declarative UIs with predictable state and composition. |
| Order in library | 12 of 76 |

> **Purpose**
>
> Build declarative UIs with predictable state and composition.

### SK-40.1 Activation rules

<a id="sk-40-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When building or refactoring Android UI in Compose. | When the project uses Views and has no migration plan. | Relevant project context and the stated inputs. |

### SK-40.2 Workflow

<a id="sk-40-2-workflow"></a>

1. Model UI state explicitly.

2. Make composables stateless where possible.

3. Use state hoisting for reusable components.

4. Handle configuration changes and process death.

5. Optimize recomposition.

6. Test composables and semantics.

### SK-40.3 Standards and best practices

<a id="sk-40-3-standards-and-best-practices"></a>

- Unidirectional data flow.
- State hoisting.
- Stable and immutable state.
- Minimal recomposition.
- Semantics for accessibility and testing.

### SK-40.4 Implementation guidance

<a id="sk-40-4-implementation-guidance"></a>

Compose is declarative: UI is a function of state. Model state explicitly, hoist it to the owner, and keep leaf composables stateless. Use stable and immutable parameters to avoid unnecessary recomposition.

Handle configuration changes and process death by saving state appropriately. Use semantics for accessibility and testing. Do not over-optimize before measuring recomposition.

### SK-40.5 Anti-patterns

<a id="sk-40-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Stateful everything | Recomposition and testing problems. | Hoist state and keep leaves stateless. |
| Unstable lambdas | Unnecessary recomposition. | Use stable references and remember. |
| Ignoring process death | Users lose state. | Save and restore appropriately. |
| Skipping semantics | Accessibility and testing suffer. | Add content descriptions and test tags. |

### SK-40.6 Quality checks

<a id="sk-40-6-quality-checks"></a>

- [ ] UI state is explicit.
- [ ] State is hoisted.
- [ ] Recomposition is reasonable.
- [ ] Process death is handled.
- [ ] Semantics are present.
- [ ] Composables are tested.

### SK-40.7 Tools and references

<a id="sk-40-7-tools-and-references"></a>

- Android Studio
- Compose compiler
- Compose testing
- Layout Inspector

### SK-40.8 Inputs and outputs

<a id="sk-40-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Screen requirements, state model, design system. |
| Outputs | Compose UI with state handling and tests. |

### SK-40.9 Related skills

<a id="sk-40-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-39 | Skill | Android Architecture |
| SK-41 | Skill | Kotlin Coroutines and Flow |
| SK-44 | Skill | Android Testing |
| SK-23 | Skill | Accessibility Design |

### SK-40.10 Skill card

<a id="sk-40-10-skill-card"></a>

```yaml
name: Jetpack Compose
id: SK-40
domain: Mobile
purpose: Build declarative UIs with predictable state and composition.
activate_when: >
  When building or refactoring Android UI in Compose.
do_not_activate_when: >
  When the project uses Views and has no migration plan.
inputs: Screen requirements, state model, design system.
outputs: Compose UI with state handling and tests.
related: SK-39, SK-41, SK-44, SK-23
review_cadence: quarterly
owner: agent skill system
```

### SK-40.11 Activation prompt

<a id="sk-40-11-activation-prompt"></a>

```text
Use the Jetpack Compose skill.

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

## SK-41 - Kotlin Coroutines and Flow

<a id="sk-41"></a>

| Field | Value |
| --- | --- |
| ID | SK-41 |
| Domain | Mobile |
| Purpose | Write asynchronous Android code that is structured, cancellable, and testable. |
| Order in library | 13 of 76 |

> **Purpose**
>
> Write asynchronous Android code that is structured, cancellable, and testable.

### SK-41.1 Activation rules

<a id="sk-41-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When adding concurrency, streams, or background work in Kotlin. | When the operation is synchronous and trivial. | Relevant project context and the stated inputs. |

### SK-41.2 Workflow

<a id="sk-41-2-workflow"></a>

1. Choose the appropriate dispatcher for the work.

2. Structure concurrency with coroutines and scopes.

3. Handle cancellation and exceptions explicitly.

4. Use Flow for streams and StateFlow/SharedFlow for UI state.

5. Test with virtual time and turbine-style tests.

6. Avoid blocking the main thread.

### SK-41.3 Standards and best practices

<a id="sk-41-3-standards-and-best-practices"></a>

- Structured concurrency.
- Main-safety by default.
- Cancellation is cooperative.
- Exceptions are handled.
- Flows are tested with virtual time.

### SK-41.4 Implementation guidance

<a id="sk-41-4-implementation-guidance"></a>

Coroutines make concurrency easier to read but not automatically safe. Use structured concurrency so work is cancelled with its scope. Choose dispatchers deliberately: main for UI, IO for blocking I/O, Default for CPU work. Make main-safety a rule, not a convention.

Handle cancellation and exceptions explicitly. Use Flow for streams and StateFlow for UI state. Test with virtual time so timing-dependent code is deterministic.

### SK-41.5 Anti-patterns

<a id="sk-41-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| GlobalScope everywhere | Leaks and unstructured work. | Use viewModelScope or lifecycle scopes. |
| Blocking the main thread | Jank and ANRs. | Use IO or Default dispatchers. |
| Ignoring cancellation | Work continues after the screen is gone. | Cooperate with cancellation. |
| Untested flows | Timing bugs reach production. | Test with virtual time. |

### SK-41.6 Quality checks

<a id="sk-41-6-quality-checks"></a>

- [ ] Dispatchers are appropriate.
- [ ] Concurrency is structured.
- [ ] Cancellation is handled.
- [ ] Exceptions are handled.
- [ ] Flows are tested.
- [ ] The main thread is not blocked.

### SK-41.7 Tools and references

<a id="sk-41-7-tools-and-references"></a>

- Kotlin coroutines
- Flow
- Turbine
- Dispatchers

### SK-41.8 Inputs and outputs

<a id="sk-41-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Concurrency requirements, lifecycle, data streams. |
| Outputs | Coroutine-based concurrency with tests. |

### SK-41.9 Related skills

<a id="sk-41-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-39 | Skill | Android Architecture |
| SK-42 | Skill | Android Networking |
| SK-44 | Skill | Android Testing |

### SK-41.10 Skill card

<a id="sk-41-10-skill-card"></a>

```yaml
name: Kotlin Coroutines and Flow
id: SK-41
domain: Mobile
purpose: Write asynchronous Android code that is structured, cancellable, and testable.
activate_when: >
  When adding concurrency, streams, or background work in Kotlin.
do_not_activate_when: >
  When the operation is synchronous and trivial.
inputs: Concurrency requirements, lifecycle, data streams.
outputs: Coroutine-based concurrency with tests.
related: SK-39, SK-42, SK-44
review_cadence: quarterly
owner: agent skill system
```

### SK-41.11 Activation prompt

<a id="sk-41-11-activation-prompt"></a>

```text
Use the Kotlin Coroutines and Flow skill.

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

## SK-42 - Android Networking

<a id="sk-42"></a>

| Field | Value |
| --- | --- |
| ID | SK-42 |
| Domain | Mobile |
| Purpose | Build reliable, secure, and testable network communication on Android. |
| Order in library | 14 of 76 |

> **Purpose**
>
> Build reliable, secure, and testable network communication on Android.

### SK-42.1 Activation rules

<a id="sk-42-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When adding or refactoring API communication, caching, or serialization. | When the app is fully offline and has no network layer. | Relevant project context and the stated inputs. |

### SK-42.2 Workflow

<a id="sk-42-2-workflow"></a>

1. Define the API contract and serialization model.

2. Configure timeouts, retries, and caching.

3. Handle authentication and token refresh.

4. Model loading, error, and offline states.

5. Intercept and log safely.

6. Test with mocks and contract tests.

### SK-42.3 Standards and best practices

<a id="sk-42-3-standards-and-best-practices"></a>

- Explicit timeouts.
- Safe logging.
- Token refresh.
- Offline and error states.
- Contract tests.

### SK-42.4 Implementation guidance

<a id="sk-42-4-implementation-guidance"></a>

Networking on mobile is unreliable by default. Set explicit connect and read timeouts, configure retries with backoff, and handle token refresh without racing requests. Never log tokens or personal data.

Model loading, error, and offline states in the UI. Use contract tests to verify serialization and error handling. Test on throttled networks and with interrupted connections.

### SK-42.5 Anti-patterns

<a id="sk-42-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Default timeouts | Requests hang and drain battery. | Set explicit timeouts. |
| Logging tokens | Secrets leak. | Redact sensitive headers and bodies. |
| No offline handling | The app feels broken on the subway. | Cache and queue where appropriate. |
| Ignoring serialization errors | Crashes on unexpected payloads. | Validate and handle errors. |

### SK-42.6 Quality checks

<a id="sk-42-6-quality-checks"></a>

- [ ] Timeouts are configured.
- [ ] Retries use backoff.
- [ ] Token refresh is handled.
- [ ] Sensitive data is redacted.
- [ ] Offline states are designed.
- [ ] Contract tests exist.

### SK-42.7 Tools and references

<a id="sk-42-7-tools-and-references"></a>

- OkHttp
- Retrofit
- Kotlinx Serialization
- MockWebServer

### SK-42.8 Inputs and outputs

<a id="sk-42-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | API contract, auth model, offline requirements. |
| Outputs | Networking layer with timeouts, caching, and tests. |

### SK-42.9 Related skills

<a id="sk-42-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-41 | Skill | Kotlin Coroutines and Flow |
| SK-43 | Skill | Android Dependency Injection |
| SK-47 | Skill | API Design |

### SK-42.10 Skill card

<a id="sk-42-10-skill-card"></a>

```yaml
name: Android Networking
id: SK-42
domain: Mobile
purpose: Build reliable, secure, and testable network communication on Android.
activate_when: >
  When adding or refactoring API communication, caching, or serialization.
do_not_activate_when: >
  When the app is fully offline and has no network layer.
inputs: API contract, auth model, offline requirements.
outputs: Networking layer with timeouts, caching, and tests.
related: SK-41, SK-43, SK-47
review_cadence: quarterly
owner: agent skill system
```

### SK-42.11 Activation prompt

<a id="sk-42-11-activation-prompt"></a>

```text
Use the Android Networking skill.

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

## SK-43 - Android Dependency Injection

<a id="sk-43"></a>

| Field | Value |
| --- | --- |
| ID | SK-43 |
| Domain | Mobile |
| Purpose | Wire dependencies explicitly and keep construction testable. |
| Order in library | 15 of 76 |

> **Purpose**
>
> Wire dependencies explicitly and keep construction testable.

### SK-43.1 Activation rules

<a id="sk-43-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When adding DI, modularizing, or fixing manual dependency construction. | When the app is a single-screen prototype with no dependencies. | Relevant project context and the stated inputs. |

### SK-43.2 Workflow

<a id="sk-43-2-workflow"></a>

1. Define the dependency graph and scopes.

2. Use constructor injection for classes.

3. Bind interfaces to implementations in modules.

4. Scope dependencies to the correct lifecycle.

5. Avoid service locators and hidden global state.

6. Test with fakes.

### SK-43.3 Standards and best practices

<a id="sk-43-3-standards-and-best-practices"></a>

- Constructor injection.
- Explicit bindings.
- Lifecycle-appropriate scopes.
- No hidden global state.
- Fakes for testing.

### SK-43.4 Implementation guidance

<a id="sk-43-4-implementation-guidance"></a>

Dependency injection is about making dependencies explicit and construction testable. Use constructor injection for classes and modules for bindings. Scope dependencies to the correct lifecycle: application-wide, navigation graph, or ViewModel.

Avoid service locators and hidden global state because they make dependencies hard to trace and test. Provide fakes for tests, and keep the graph small enough to understand.

### SK-43.5 Anti-patterns

<a id="sk-43-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Manual construction everywhere | Hard to test and change. | Use DI. |
| Wrong scopes | Leaks or stale state. | Scope to the lifecycle. |
| Service locators | Hidden dependencies. | Use constructor injection. |
| Overusing DI for value objects | Unnecessary complexity. | Inject services, not data. |

### SK-43.6 Quality checks

<a id="sk-43-6-quality-checks"></a>

- [ ] Constructor injection is used.
- [ ] Bindings are explicit.
- [ ] Scopes are correct.
- [ ] No hidden global state.
- [ ] Fakes exist for tests.
- [ ] The graph is understandable.

### SK-43.7 Tools and references

<a id="sk-43-7-tools-and-references"></a>

- Hilt
- Dagger
- Koin
- Kotlinx Inject

### SK-43.8 Inputs and outputs

<a id="sk-43-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Class graph, lifecycle, test requirements. |
| Outputs | DI configuration with scopes and fakes. |

### SK-43.9 Related skills

<a id="sk-43-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-39 | Skill | Android Architecture |
| SK-42 | Skill | Android Networking |
| SK-44 | Skill | Android Testing |

### SK-43.10 Skill card

<a id="sk-43-10-skill-card"></a>

```yaml
name: Android Dependency Injection
id: SK-43
domain: Mobile
purpose: Wire dependencies explicitly and keep construction testable.
activate_when: >
  When adding DI, modularizing, or fixing manual dependency construction.
do_not_activate_when: >
  When the app is a single-screen prototype with no dependencies.
inputs: Class graph, lifecycle, test requirements.
outputs: DI configuration with scopes and fakes.
related: SK-39, SK-42, SK-44
review_cadence: quarterly
owner: agent skill system
```

### SK-43.11 Activation prompt

<a id="sk-43-11-activation-prompt"></a>

```text
Use the Android Dependency Injection skill.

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

## SK-44 - Android Testing

<a id="sk-44"></a>

| Field | Value |
| --- | --- |
| ID | SK-44 |
| Domain | Mobile |
| Purpose | Test Android apps across unit, integration, and UI layers with reliable tools. |
| Order in library | 16 of 76 |

> **Purpose**
>
> Test Android apps across unit, integration, and UI layers with reliable tools.

### SK-44.1 Activation rules

<a id="sk-44-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When adding features, fixing bugs, or changing lifecycle behavior. | When the change is a resource-only edit. | Relevant project context and the stated inputs. |

### SK-44.2 Workflow

<a id="sk-44-2-workflow"></a>

1. Write JVM unit tests for domain and repository logic.

2. Write instrumented tests for database and framework integration.

3. Write Compose UI tests for critical screens.

4. Test lifecycle, rotation, and process death.

5. Run tests on CI with a stable emulator.

6. Fix flaky tests immediately.

### SK-44.3 Standards and best practices

<a id="sk-44-3-standards-and-best-practices"></a>

- Prefer JVM tests for speed.
- Test lifecycle behavior.
- Use fakes at boundaries.
- Stable CI emulator.
- No flaky tests.

### SK-44.4 Implementation guidance

<a id="sk-44-4-implementation-guidance"></a>

Android testing has a spectrum: JVM tests are fast and cover domain logic; instrumented tests cover database and framework integration; Compose UI tests cover screens and semantics. Lifecycle behavior, rotation, and process death need explicit tests because they are common sources of bugs.

Use fakes at boundaries and keep the suite deterministic. Run on CI with a stable emulator configuration. Flaky tests destroy trust; quarantine and fix them quickly.

### SK-44.5 Anti-patterns

<a id="sk-44-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Only testing on a device | Slow feedback. | Use JVM tests for domain logic. |
| Ignoring lifecycle | Rotation and process-death bugs ship. | Test lifecycle explicitly. |
| Flaky tests | CI becomes noise. | Fix or remove them. |
| No CI | Regressions reach users. | Run on every pull request. |

### SK-44.6 Quality checks

<a id="sk-44-6-quality-checks"></a>

- [ ] Domain tests are JVM-based.
- [ ] Integration tests exist.
- [ ] Compose UI tests exist.
- [ ] Lifecycle is tested.
- [ ] CI runs on every change.
- [ ] Flaky tests are fixed.

### SK-44.7 Tools and references

<a id="sk-44-7-tools-and-references"></a>

- JUnit
- MockK
- Turbine
- Compose testing
- Maestro
- Paparazzi
- Robolectric

### SK-44.8 Inputs and outputs

<a id="sk-44-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | App architecture, test scope, CI environment. |
| Outputs | Test suite covering logic, integration, and UI. |

### SK-44.9 Related skills

<a id="sk-44-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-35 | Skill | Frontend Testing |
| SK-40 | Skill | Jetpack Compose |
| SK-41 | Skill | Kotlin Coroutines and Flow |

### SK-44.10 Skill card

<a id="sk-44-10-skill-card"></a>

```yaml
name: Android Testing
id: SK-44
domain: Mobile
purpose: Test Android apps across unit, integration, and UI layers with reliable tools.
activate_when: >
  When adding features, fixing bugs, or changing lifecycle behavior.
do_not_activate_when: >
  When the change is a resource-only edit.
inputs: App architecture, test scope, CI environment.
outputs: Test suite covering logic, integration, and UI.
related: SK-35, SK-40, SK-41
review_cadence: quarterly
owner: agent skill system
```

### SK-44.11 Activation prompt

<a id="sk-44-11-activation-prompt"></a>

```text
Use the Android Testing skill.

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

## SK-45 - Android Performance

<a id="sk-45"></a>

| Field | Value |
| --- | --- |
| ID | SK-45 |
| Domain | Mobile |
| Purpose | Keep Android apps smooth, responsive, and efficient across devices. |
| Order in library | 17 of 76 |

> **Purpose**
>
> Keep Android apps smooth, responsive, and efficient across devices.

### SK-45.1 Activation rules

<a id="sk-45-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When the app janks, drains battery, or starts slowly. | When the change is a backend-only optimization. | Relevant project context and the stated inputs. |

### SK-45.2 Workflow

<a id="sk-45-2-workflow"></a>

1. Measure startup, frame time, memory, and battery.

2. Profile with Android Studio tools.

3. Find the main-thread and layout bottlenecks.

4. Optimize recomposition, allocation, and I/O.

5. Test on low-end devices.

6. Add a performance budget to CI.

### SK-45.3 Standards and best practices

<a id="sk-45-3-standards-and-best-practices"></a>

- No blocking on the main thread.
- Stable frames.
- Minimal allocation in hot paths.
- Battery-conscious background work.
- Test on low-end devices.

### SK-45.4 Implementation guidance

<a id="sk-45-4-implementation-guidance"></a>

Android performance is dominated by main-thread work, layout, and memory. Measure startup and frame time with real workloads, then profile. Common causes are blocking I/O on the main thread, heavy recomposition, large allocations, and inefficient layouts.

Test on low-end devices, because a fast phone hides problems. Set a startup and frame-time budget and track it across releases. Battery-conscious background work is part of performance, not an afterthought.

### SK-45.5 Anti-patterns

<a id="sk-45-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Blocking the main thread | Jank and ANRs. | Move work to IO or Default. |
| Ignoring low-end devices | Most users have a worse experience. | Test on low-end hardware. |
| Heavy recomposition | Frame drops. | Stabilize parameters and hoist state. |
| No measurement | Optimization is guesswork. | Profile first. |

### SK-45.6 Quality checks

<a id="sk-45-6-quality-checks"></a>

- [ ] Startup is measured.
- [ ] Frame time is stable.
- [ ] Main thread is not blocked.
- [ ] Memory is reasonable.
- [ ] Low-end devices are tested.
- [ ] A budget exists.

### SK-45.7 Tools and references

<a id="sk-45-7-tools-and-references"></a>

- Android Studio Profiler
- Macrobenchmark
- Baseline profiles
- Perfetto

### SK-45.8 Inputs and outputs

<a id="sk-45-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | App, device matrix, performance targets. |
| Outputs | Performance improvements with measured evidence. |

### SK-45.9 Related skills

<a id="sk-45-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-40 | Skill | Jetpack Compose |
| SK-41 | Skill | Kotlin Coroutines and Flow |
| SK-34 | Skill | Frontend Performance |

### SK-45.10 Skill card

<a id="sk-45-10-skill-card"></a>

```yaml
name: Android Performance
id: SK-45
domain: Mobile
purpose: Keep Android apps smooth, responsive, and efficient across devices.
activate_when: >
  When the app janks, drains battery, or starts slowly.
do_not_activate_when: >
  When the change is a backend-only optimization.
inputs: App, device matrix, performance targets.
outputs: Performance improvements with measured evidence.
related: SK-40, SK-41, SK-34
review_cadence: quarterly
owner: agent skill system
```

### SK-45.11 Activation prompt

<a id="sk-45-11-activation-prompt"></a>

```text
Use the Android Performance skill.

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

## SK-46 - Android Security

<a id="sk-46"></a>

| Field | Value |
| --- | --- |
| ID | SK-46 |
| Domain | Mobile |
| Purpose | Protect Android app data, credentials, and communication. |
| Order in library | 18 of 76 |

> **Purpose**
>
> Protect Android app data, credentials, and communication.

### SK-46.1 Activation rules

<a id="sk-46-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When adding authentication, storage, network communication, or sensitive data handling. | When the app stores no sensitive data and has no authentication. | Relevant project context and the stated inputs. |

### SK-46.2 Workflow

<a id="sk-46-2-workflow"></a>

1. Classify the data the app handles.

2. Store secrets in the Keystore, not SharedPreferences.

3. Use HTTPS and certificate pinning where appropriate.

4. Validate input and sanitize output.

5. Protect exported components and deep links.

6. Test with static analysis and a security review.

### SK-46.3 Standards and best practices

<a id="sk-46-3-standards-and-best-practices"></a>

- No secrets in code or plain storage.
- Encrypt sensitive data at rest.
- Secure network communication.
- Validate input.
- Minimize exported components.

### SK-46.4 Implementation guidance

<a id="sk-46-4-implementation-guidance"></a>

Android security starts with data classification. Secrets belong in the Keystore, not SharedPreferences or resources. Sensitive data should be encrypted at rest, and network communication should use HTTPS with pinning where the risk justifies the operational cost.

Protect exported components and validate deep links, because they are entry points for other apps. Validate input and sanitize output. Use static analysis and a manual review before release.

### SK-46.5 Anti-patterns

<a id="sk-46-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Secrets in SharedPreferences | Rooted devices can read them. | Use Keystore. |
| Cleartext traffic | Data is intercepted. | Enforce HTTPS. |
| Exported components without protection | Other apps can invoke them. | Restrict exported components. |
| Ignoring deep-link validation | Untrusted input enters the app. | Validate and sanitize. |

### SK-46.6 Quality checks

<a id="sk-46-6-quality-checks"></a>

- [ ] Data is classified.
- [ ] Secrets use Keystore.
- [ ] HTTPS is enforced.
- [ ] Sensitive data is encrypted.
- [ ] Exported components are restricted.
- [ ] Deep links are validated.

### SK-46.7 Tools and references

<a id="sk-46-7-tools-and-references"></a>

- Android Keystore
- Network Security Config
- Play Integrity
- Static analysis

### SK-46.8 Inputs and outputs

<a id="sk-46-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Data classification, auth model, network requirements. |
| Outputs | Secure Android app with verified controls. |

### SK-46.9 Related skills

<a id="sk-46-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-39 | Skill | Android Architecture |
| SK-42 | Skill | Android Networking |
| SK-63 | Skill | Threat Modeling |
| SK-64 | Skill | Authentication |

### SK-46.10 Skill card

<a id="sk-46-10-skill-card"></a>

```yaml
name: Android Security
id: SK-46
domain: Mobile
purpose: Protect Android app data, credentials, and communication.
activate_when: >
  When adding authentication, storage, network communication, or sensitive data handling.
do_not_activate_when: >
  When the app stores no sensitive data and has no authentication.
inputs: Data classification, auth model, network requirements.
outputs: Secure Android app with verified controls.
related: SK-39, SK-42, SK-63, SK-64
review_cadence: quarterly
owner: agent skill system
```

### SK-46.11 Activation prompt

<a id="sk-46-11-activation-prompt"></a>

```text
Use the Android Security skill.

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
