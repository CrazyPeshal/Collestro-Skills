# Android Ecosystem Repository Notes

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

### docker/compose

<a id="docker-compose"></a>

| Field | Value |
| --- | --- |
| URL | https://github.com/docker/compose |
| Status | Referenced |
| What it is | A tool for defining and running multi-container applications. |
| What to adopt | Local development and simple deployments. |
| Caution | Do not treat Compose as a production orchestrator without evaluation. |
