# Android Platform Repos: Deep Reference (Collestro Skills)

Knowledge base reference file for Collestro android tasks. It covers seven foundational,
platform-level repositories: Google's flagship sample app (Now in Android), the Google
Compose and Architecture sample sets, the archived Sunflower sample, JetBrains Compose
Multiplatform, the Kotlin coroutines library, and the Maestro UI-testing framework.

Fetched: 2026-12-07. Primary evidence is raw README (and one docs page) retrieved over
HTTPS from raw.githubusercontent.com. All seven repos were retrieved successfully.
See section 9 (status table) and section 10 (what was not verified) before trusting any
single claim in this file.

## Table of contents

- [1. How to read this file](#1-how-to-read-this-file)
- [2. Now in Android (android/nowinandroid)](#2-now-in-android-androidnowinandroid)
- [3. Compose Samples (android/compose-samples)](#3-compose-samples-androidcompose-samples)
- [4. Architecture Samples (android/architecture-samples)](#4-architecture-samples-androidarchitecture-samples)
- [5. Sunflower (android/sunflower)](#5-sunflower-androidsunflower)
- [6. Compose Multiplatform (JetBrains/compose-multiplatform)](#6-compose-multiplatform-jetbrainscompose-multiplatform)
- [7. kotlinx.coroutines (Kotlin/kotlinx.coroutines)](#7-kotlinxcoroutines-kotlinkotlinxcoroutines)
- [8. Maestro (mobile-dev-inc/maestro)](#8-maestro-mobile-dev-incmaestro)
- [9. Status table](#9-status-table)
- [10. What was not verified](#10-what-was-not-verified)

## 1. How to read this file

### 1.1 Purpose and scope

This file is a working reference for planning and executing android tasks inside a
Collestro workspace. Each repository gets one section with a fixed six-part structure:

- N.1 What it is: repo-derived facts only (what the fetched material actually says).
- N.2 What it enforces: conventions, contracts and rules the repo follows or documents.
- N.3 Patterns worth copying: annotated good/bad Kotlin and Compose examples, written
  from standard public knowledge of the tool. These are illustrations for this file,
  not code copied out of the repos.
- N.4 Laws and principles: mapping to Collestro android concepts (unidirectional data
  flow, state hoisting, structured concurrency, lifecycle awareness, layered
  architecture, testability).
- N.5 How to apply it in a Collestro android task: when to reach for the repo and when
  not to.
- N.6 Verification and common mistakes: how to check claims locally and what typically
  goes wrong.

The companion file `android-library-repos.md` covers the library side: OkHttp,
Retrofit, Coil, Koin, Dagger, Paparazzi and Robolectric. The two files are written to be
non-overlapping: this file is about app-level architecture, multiplatform UI and the
coroutine platform layer; the companion is about individual libraries and their APIs.

### 1.2 How the data was fetched

- Method: raw files were fetched from raw.githubusercontent.com over HTTPS with curl,
  reading `README.md` from each repo's default branch (main or master; branch per repo
  is recorded in the status table in section 9). For Now in Android, the fetch also
  included the first part of `docs/ArchitectureLearningJourney.md`.
- The GitHub REST API (api.github.com) returned HTTP 403 in the fetch environment, so
  per-repo metadata (star counts, open issue counts, latest release tags, last push
  dates) was NOT captured. Claims in this file therefore come from README/docs text,
  not from API metadata.
- The github.com HTML pages returned HTTP 200 but were not parsed; the README text is
  the primary evidence.

### 1.3 Status legend

- [FETCHED]: the README (and for Now in Android, one architecture doc) was retrieved
  successfully on the fetch date. Sections N.1 and N.2 for that repo are grounded in the
  fetched text.
- [UNAVAILABLE]: neither the main nor the master README could be retrieved. Such a repo
  gets a status line in section 9 and NO content section in this file. In the current
  revision, all seven repos are [FETCHED]; the legend is kept so future refreshes stay
  honest.

### 1.4 What is repo-derived vs general engineering knowledge

Every claim in sections N.1 and N.2 is repo-derived: it is traceable to fetched README
or docs text from the fetch date. Sections N.3 to N.6 mix two kinds of content:

- General knowledge: standard, widely documented behavior of a well-known tool (for
  example, that `GlobalScope.launch` escapes structured concurrency). These bullets are
  marked "(general knowledge)" and must not be read as "the repo says".
- Application guidance: Collestro-specific recommendations for when to use the tool in
  a task. These are opinions grounded in the general knowledge above, not repo claims.

Nothing in this file is invented about a repo. If a fact could not be verified from the
fetch, it is either marked "(general knowledge)" or listed in section 10.

### 1.5 Suggested reading order for a task

1. Start with section 2 (Now in Android). It is the hub: layered architecture,
   unidirectional data flow, offline-first data, testing policy and modularization all
   appear there.
2. Read section 7 (kotlinx.coroutines) when the task touches Flow, dispatchers, or
   cancellation; it is the concurrency foundation every layer above sits on.
3. Read section 8 (Maestro) when the task needs end-to-end smoke tests of real user
   journeys without writing instrumentation code.
4. Use sections 3 to 6 as pattern catalogs: Compose UI patterns (3), testable app
   architecture on a small scale (4), incremental View-to-Compose migration (5), and
   multiplatform sharing (6).

### 1.6 Cautions

- Sample repositories move fast. A pattern that was true on the fetch date may have
  changed by the time a task runs; re-fetch before quoting.
- Sunflower (section 5) is explicitly unmaintained; treat everything in it as
  historical evidence, not as current guidance.
- Version numbers quoted in this file are those visible in the fetched text and may be
  stale within weeks.
- Code examples in N.3 are simplified. They demonstrate a pattern; they are not
  drop-in production code.

## 2. Now in Android (android/nowinandroid)

Status: [FETCHED] (branch main; README plus docs/ArchitectureLearningJourney.md).
Default branch used for fetch: main.

### 2.1 What it is (repo-derived facts only)

Now in Android is the repository for the "Now in Android" app: a fully functional
Android application built entirely with Kotlin and Jetpack Compose, intended to be a
useful reference for developers by following Android design and development best
practices. The README states it is a work in progress and that the `prodRelease`
variant is published on the Play Store.

From the fetched README and the architecture learning journey:

- The app helps developers keep up to date with Android development news: users browse
  links to recent videos and articles, follow topics they are interested in, and get
  notified when new content matches interests they follow.
- It is designed and documented openly: the README links a design case study (Figma,
  with a PDF of the design file), an architecture learning journey
  (docs/ArchitectureLearningJourney.md) and a modularization learning journey
  (docs/ModularizationLearningJourney.md).
- The app is fully modularized (README statement); the detailed modularization strategy
  lives in the modularization learning journey document, which was not fetched in this
  pass (see section 10).
- All screens and UI elements are built entirely with Jetpack Compose; the app follows
  Material 3 guidelines and supports two themes: dynamic color based on the user's
  current color theme (where supported) and a default predefined theme. Both themes
  support dark mode. Adaptive layouts support different screen sizes.

Build and run facts from the README:

- The project uses the Gradle build system and imports directly into Android Studio.
- Standard `debug` and `release` build variants exist. Product flavors control content
  source: `demo` uses static local data so the UI can be built and explored
  immediately; `prod` makes real network calls to a backend server, which currently has
  no public deployment.
- Recommended development variant: `demoDebug`. Recommended UI performance-testing
  variant: `demoRelease`.
- A `benchmark` variant of `app` exists to test startup performance and generate the
  baseline profile.
- `app-nia-catalog` is a standalone app that displays the list of components stylized
  for Now in Android.

Performance facts from the README:

- Benchmarks written with Macrobenchmark live in a `benchmarks` module, which also
  contains the test that generates the baseline profile.
- The baseline profile lives at `app/src/main/baseline-prof.txt` and contains rules
  enabling AOT compilation of the critical user path during app launch. It must be
  regenerated for release builds that touch startup-affecting code, by running the
  `BaselineProfileGenerator` benchmark test on an AOSP Android emulator and copying the
  result into that file.
- Compose compiler metrics are produced with
  `./gradlew assembleRelease -PenableComposeCompilerMetrics=true -PenableComposeCompilerReports=true`;
  reports land in `build/compose-reports` and metrics in `build/compose-metrics`.

Licensing: distributed under the Apache License, Version 2.0.

### 2.2 What it enforces (repo-derived conventions and contracts)

The architecture learning journey states explicit goals for the app architecture:

- Follow the official Android architecture guidance as closely as possible.
- Be easy for developers to understand; nothing too experimental.
- Support multiple developers working on the same codebase.
- Facilitate local and instrumented tests, both on the developer machine and in CI.
- Minimize build times.

Layered architecture rules (repo-derived):

- The architecture has three layers: data, domain and UI. The journey explicitly notes
  that official Android architecture differs from "Clean Architecture" and that
  concepts imported from other architectures may not apply or may apply differently.
- The app follows a reactive programming model with unidirectional data flow: higher
  layers react to changes in lower layers, events flow down, data flows up. The streams
  that carry this are Kotlin Flows.
- The data layer is an offline-first source of app data and business logic and is the
  source of truth for all data in the app.
- Each repository owns its models (for example `TopicsRepository` owns `Topic`;
  `NewsRepository` owns `NewsResource`).
- Repositories are the public API for other layers and the only way to access app data.
- Data is exposed as streams, not snapshots: every repository client must be prepared
  to react to data changes. Reads come from local storage as the source of truth, so
  read errors are not expected from repository instances; errors may occur when
  reconciling local storage with remote sources during sync.
- A concrete documented flow (the For You screen, twelve steps) shows the intended
  wiring: a WorkManager sync job is enqueued at startup (`Sync.initialize`); the
  `ForYouViewModel` obtains a stream through `GetUserNewsResourcesUseCase`; user data
  comes from a Proto DataStore-backed preferences data source; the sync worker drives
  `OfflineFirstNewsRepository`, which calls `RetrofitNiaNetwork` for the REST request
  and writes results into a Room database via `NewsResourceDao`; the DAO emits a Flow;
  the repository maps the internal `PopulatedNewsResource` database model to the public
  `NewsResource` model; the use case combines news resources with user data into
  `UserNewsResource`; the ViewModel moves feed state from `NewsFeedUiState.Loading` to
  `NewsFeedUiState.Success`; the `ForYouScreen` composable renders from that state.

Testing rules (repo-derived, and the most distinctive part of this repo):

- Dependency injection uses Hilt. Most data layer components are defined as interfaces;
  concrete implementations are bound to those interfaces.
- The project notably does NOT use any mocking libraries. Instead, production
  implementations are replaced with test doubles via Hilt's testing APIs, or with
  manual constructor injection for ViewModel tests.
- Test doubles implement the same interface as production code and provide a simplified
  but still realistic implementation plus test-only hooks. The stated payoff: less
  brittle tests that exercise more production code instead of verifying specific calls
  against mocks.
- Documented examples: instrumentation tests use a temporary folder for user
  preferences, wiped after each test, so the real DataStore and all related code is
  exercised; each repository has a `Test` implementation whose test-only hooks let
  ViewModel tests manipulate state and verify behavior rather than call counts.
- Test entry points: `testDemoDebug` runs all local tests against the demoDebug
  variant; `connectedDemoDebugAndroidTest` runs instrumented tests against it. The
  README warns NOT to run bare `./gradlew test` or `./gradlew connectedAndroidTest`
  because only demoDebug is supported for tests and other variants will fail.
- Screenshot testing uses Roborazzi with three gradle tasks:
  `verifyRoborazziDemoDebug` (verify against known-correct screenshots),
  `recordRoborazziDemoDebug` (record new goldens into `modulename/src/test/screenshots`
  after manual verification of UI changes), and `compareRoborazziDemoDebug` (produce
  comparison images for failures). Known-correct goldens are recorded on CI using
  Linux; other platforms will likely produce slightly different images and fail, and
  the documented workaround is to re-record on main before starting work on a
  non-Linux machine.

### 2.3 Patterns worth copying (general knowledge, annotated)

The patterns below are written for this file from standard public knowledge of Compose,
ViewModel and Flow idioms. They mirror what Now in Android documents and implements,
but the code itself is illustrative.

Pattern A: ViewModel state as a single immutable UiState, events as functions.

Good (matches the repo's `NewsFeedUiState.Loading -> Success` shape):

```kotlin
// One state class per screen; the ViewModel is the only writer.
sealed interface ForYouUiState {
    data object Loading : ForYouUiState
    data object Empty : ForYouUiState
    data class Success(
        val feed: List<UserNewsResource>,
    ) : ForYouUiState
}

@HiltViewModel
class ForYouViewModel(
    getUserNewsResources: GetUserNewsResourcesUseCase,
) : ViewModel() {

    val uiState: StateFlow<ForYouUiState> = getUserNewsResources()
        .map { feed ->
            if (feed.isEmpty()) ForYouUiState.Empty
            else ForYouUiState.Success(feed)
        }
        .stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5_000),
            initialValue = ForYouUiState.Loading,
        )

    // Events are plain functions that mutate the data layer; no event bus.
    fun updateTopicSelection(topicId: String, isSelected: Boolean) {
        viewModelScope.launch {
            topicsRepository.setTopicIdShouldBeFollowed(topicId, isSelected)
        }
    }
}
```

Why it is good: one source of truth per screen, exposed as an immutable StateFlow; the
Composable layer cannot corrupt it; events flow down as function calls into the data
layer; the stream-based constructor parameter means the ViewModel reacts to data
changes instead of polling.

Bad (do not do this):

```kotlin
class ForYouViewModel : ViewModel() {
    // Mutable, granular, and public: any screen can break any other screen.
    val items = mutableStateListOf<NewsResource>()
    var isLoading = mutableStateOf(false)
    var error: String? = null

    fun refresh() {
        isLoading.value = true
        // Fire-and-forget on a scope nobody cancels; races with itself.
        GlobalScope.launch {
            val result = api.getNews()          // snapshot fetch, not a stream
            items.clear()
            items.addAll(result)                // silent ordering bugs
            isLoading.value = false             // error path forgotten
        }
    }
}
```

Why it is bad: three independently mutable states invite impossible combinations;
`GlobalScope` escapes structured concurrency (no cancellation on screen exit); a
snapshot fetch drops the reactive pipeline the architecture is built on; the error
path is unhandled.

Pattern B: offline-first repository with a local stream plus an explicit sync.

Good:

```kotlin
class OfflineFirstNewsRepository(
    private val network: NiaNetworkDataSource,
    private val dao: NewsResourceDao,
) : NewsRepository {

    // The only read path: the database is the source of truth.
    override fun getNewsResources(): Flow<List<NewsResource>> =
        dao.getNewsResources().map { rows -> rows.map(PopulatedNewsResource::asPublicModel) }

    // The only write-from-network path, driven by a sync worker.
    override suspend fun syncWith(syncer: Synchronizer): Boolean {
        val networkNews = network.getNewsResources()
        dao.upsertAll(networkNews.map(NetworkNewsResource::asDbModel))
        return true
    }
}
```

Why it is good: reads never hit the network, so the UI works offline and read errors
are unexpected (as the repo documents); the network-to-DB write lives in one method the
sync worker calls; the internal database model is converted to a public model at the
repository boundary, keeping storage details out of the UI layer.

Bad:

```kotlin
class NewsRepository(private val api: NiaApi) {
    private var cache: List<NewsResource>? = null

    suspend fun getNews(): List<NewsResource>? {
        if (cache == null) cache = api.getNews()   // network read on the hot path
        return cache                               // stale forever until restarted
    }
}
```

Why it is bad: snapshot caching without invalidation, no stream for observers, network
on the first-read path, and a nullable cache that every caller must defend against.

Pattern C: interface-plus-test-double instead of mocks (mirrors the repo's testing
policy; code is illustrative).

Good:

```kotlin
interface NewsRepository {
    fun getNewsResources(): Flow<List<NewsResource>>
    suspend fun syncWith(syncer: Synchronizer): Boolean
}

// Test double: same interface, realistic behavior, extra hooks.
class TestNewsRepository : NewsRepository {
    private val flow = MutableStateFlow<List<NewsResource>>(emptyList())
    var syncCalls = 0   // hook, not a verification target

    override fun getNewsResources(): Flow<List<NewsResource>> = flow
    override suspend fun syncWith(syncer: Synchronizer): Boolean {
        syncCalls++
        return true
    }
    // Test-only mutation point:
    fun sendNews(resources: List<NewsResource>) { flow.value = resources }
}

class ForYouViewModelTest {
    @Test
    fun `empty feed maps to Empty state`() = runTest {
        val repo = TestNewsRepository()
        val vm = ForYouViewModel(GetUserNewsResourcesUseCase(repo, TestUserDataRepository()))
        vm.sendNews(emptyList())
        assertEquals(ForYouUiState.Empty, vm.uiState.first { it is ForYouUiState.Empty })
    }
}
```

Why it is good: the test asserts observable state, exercises the same pipeline as
production, and survives refactors of internal call order.

Bad:

```kotlin
@Test
fun `refresh calls api twice`() {
    val api = mockk<NiaApi> { coEvery { getNews() } returns manyNews }
    vm.refresh(); vm.refresh()
    verify(exactly = 2) { api.getNews() }   // asserts wiring, not behavior
}
```

Why it is bad: it pins implementation details; renaming an internal call breaks the
test even when behavior is unchanged.

### 2.4 Laws and principles it embodies (Collestro android mapping)

- Unidirectional data flow: stated directly in the journey - events flow down, data
  flows up, higher layers react to lower layers. This is the repo's first law.
- State hoisting: the UI layer renders from `NewsFeedUiState` exposed by the ViewModel;
  the screen composable is a function of state (repo-derived shape, applied with
  standard Compose hoisting practice).
- Structured concurrency: background sync is delegated to WorkManager jobs enqueued at
  startup, and ViewModel work runs in `viewModelScope` (general knowledge of the used
  libraries), so no coroutine outlives its owner.
- Lifecycle awareness: streams are collected by the UI layer only while the screen is
  visible, and sync is lifecycle-independent because WorkManager owns it (general
  knowledge applied to the documented design).
- Layered architecture: data / domain / UI with repositories as the only data API and
  per-repository models; the journey explicitly warns against importing foreign
  architecture concepts blindly.
- Testability: interfaces + Hilt bindings + test doubles, zero mocking libraries,
  Roborazzi screenshot verification, Macrobenchmark for performance - testability is a
  stated architecture goal, not an afterthought.

### 2.5 How to apply it in a Collestro android task

Reach for Now in Android when:

- The task is "set up a new app skeleton" or "restructure an existing app": copy the
  layered shape (data/domain/UI), repository-as-API rule, and UiState-per-screen
  pattern.
- The task involves offline-first data: the offline-first repository + sync worker
  pattern is the documented reference.
- The task needs a testing strategy: adopt interface-plus-double first, screenshot
  tests for UI regressions, and variant-scoped test tasks.
- The task mentions baseline profiles or compose compiler metrics: the README's exact
  gradle invocations are the reference.

Do NOT reach for it when:

- The task is a tiny utility app; full modularization and offline-first sync are
  overhead there.
- The task asks for a specific UI look; use the Compose catalog samples (section 3)
  instead.
- The task depends on a public backend; the README states the prod backend is not
  publicly available, so network behavior must be verified against your own API.

Checklist before claiming "NiA-style" in a deliverable:

1. One UiState type per screen, exposed as StateFlow.
2. Repositories are interfaces bound via Hilt; UI never touches data sources directly.
3. Local storage is the read source of truth; sync writes local, never the UI.
4. Tests assert state, not mock call counts; no mocking library in the test classpath.

### 2.6 Verification and common mistakes

How to verify claims locally:

- Confirm the architecture shape: open the repo and check that data layer components
  are interfaces, and that each feature module exposes a ViewModel producing a state
  class.
- Confirm testing policy: search the repo for mocking libraries in version catalogs;
  the README's "no mocking libraries" claim should match the dependency list.
- Run `./gradlew testDemoDebug` (not bare `test`) to reproduce the documented test
  entry point.
- For screenshot drift, follow the README's workaround: record on the same platform CI
  uses (Linux) before verifying changes.

Common mistakes:

- Running `./gradlew test` on all variants and reporting failures as repo bugs - the
  README explicitly says only demoDebug has tests.
- Reading NiA as "Clean Architecture with extra steps": the journey explicitly says
  official Android architecture is not Clean Architecture.
- Copying the demo flavor's static data path into a prod app and wondering why there
  is no network: demo exists so the UI runs without a backend.
- Assuming the README's module list is in the README; in this fetch the module tree
  was referenced via the modularization journey doc, not enumerated in the README
  itself (see section 10).
- Treating the baseline profile as a build artifact that stays valid forever: the
  README requires regeneration whenever startup-affecting code changes.

## 3. Compose Samples (android/compose-samples)

Status: [FETCHED] (branch main).
Default branch used for fetch: main.

### 3.1 What it is (repo-derived facts only)

The repository contains "a set of individual Android Studio projects to help you learn
about Compose in Android. Each sample demonstrates different use cases, complexity
levels and APIs." Import requires Android Studio; samples can be cloned or imported
directly from the IDE.

The main sample set (each entry is its own standalone project):

- JetNews: a sample blog post viewer that demonstrates Compose with a typical Material
  app and real-world architecture. Medium complexity; varied UI; light and dark themes;
  resource loading; UI testing.
- Jetchat: a sample chat app that focuses on UI state patterns and text input. Low
  complexity; Material Design 3 theme and Material You dynamic color; resource loading;
  back button handling; integration with Architecture Components (Navigation,
  Fragments, LiveData, ViewModel); animation; UI testing.
- Jetsnack: a sample snack ordering app. Medium complexity; custom design system;
  custom layouts; animation.
- Jetcaster: a sample podcast app with a "full-featured, Redux-style architecture" and
  dynamic themes. Advanced sample; dynamic theming using podcast artwork; image
  fetching; WindowInsets support; coroutines; local storage with Room.
- Reply: a Compose implementation of the Reply material study, an email client focused
  on adaptive design for mobile, tablets and foldables; Material 3 theming, dynamic
  colors and navigation components. Medium complexity; adaptive UI for phones, tablets
  and desktops; foldable support.
- JetLagged: a sample sleep tracker showcasing custom layouts and graphics in Compose;
  custom layouts; graphs drawn with Paths.

Additional samples the README points to:

- Now in Android: listed here as the compose-first app that implements the recommended
  Android architecture guidelines and integrates Jetpack libraries holistically in a
  real-world app (cross-reference to section 2 of this file).
- Material Catalog: a catalog of Material Design components and features in Compose,
  living in AOSP and always up to date, using the same samples as the API reference
  docs, with a theme picker to change Material Theming values at runtime.

The README also contains a feature index that maps techniques to sample code locations:

- Custom layouts: JetNews Interests screen, Jetchat AnimatedFabContent, Jetsnack Grid,
  Jetsnack CollapsingImageLayout.
- Theming: Jetchat Material 3, Jetcaster custom theme based on cover art, Jetsnack
  custom design system.
- Animations: Jetsurvey AnimatedContent, Jetcaster animated theme colors, Jetsnack
  animating bottom bar.
- Text: Jetchat downloadable fonts.
- Large screens: Jetcaster supporting pane, JetNews window size classes.
- TV: Jetcaster TV app. Wear: Jetcaster Wear app.

Formatting and maintenance facts:

- All samples are formatted by running `./scripts/format.sh`; a single sample can be
  checked with `./gradlew spotlessCheck` and reformatted with `./gradlew spotlessApply`
  inside its folder. This means Spotless is the enforced formatter across the repo.
- A dedicated "Updates" section of the README documents how dependencies are updated
  across samples (truncated in this fetch; see section 10).

### 3.2 What it enforces (repo-derived conventions and contracts)

- One independent Gradle project per sample: there is no shared build across samples,
  so each sample pins its own dependency versions and can be imported alone.
- Formatting is machine-enforced per sample via Spotless tasks (`spotlessCheck` /
  `spotlessApply`), with a repo-wide convenience script. A contribution that fails
  `spotlessCheck` is not style-clean by this repo's standard.
- Every sample states its complexity level and what it teaches, which makes the repo a
  curated curriculum rather than a grab bag: pick by complexity (low: Jetchat, medium:
  JetNews / Jetsnack / Reply, advanced: Jetcaster) and by technique (theming, custom
  layouts, adaptive design, TV/Wear).
- Samples that integrate with Architecture Components do so explicitly and by name
  (Jetchat: Navigation, Fragments, LiveData, ViewModel; Jetcaster: coroutines, Room,
  WindowInsets). Compose is presented as coexisting with existing architecture pieces,
  not replacing them.
- UI testing is part of at least JetNews and Jetchat per their README entries, so
  interactive samples ship with tests rather than being demos without coverage.
- The repo deliberately does not try to be the architecture reference: it points to
  Now in Android for that (see section 2). Its scope is Compose UI technique.

### 3.3 Patterns worth copying (general knowledge, annotated)

Pattern A: state hoisting, the pattern Jetchat's "UI state patterns" bullet points at.

Good (stateless content, stateful wrapper):

```kotlin
// Stateless: trivially testable and previewable; all inputs come from the caller.
@Composable
fun ChatInput(
    value: String,
    onValueChange: (String) -> Unit,
    onSend: (String) -> Unit,
    canSend: Boolean,
    modifier: Modifier = Modifier,
) {
    OutlinedTextField(
        value = value,
        onValueChange = onValueChange,
        modifier = modifier,
        trailingIcon = {
            IconButton(onClick = { onSend(value) }, enabled = canSend) {
                Icon(Icons.Filled.Send, contentDescription = null)
            }
        },
    )
}

// Stateful wrapper owns (or hoists) the state and adapts it for the content.
@Composable
fun ChatScreenStateful(viewModel: ChatViewModel) {
    val input by viewModel.input.collectAsStateWithLifecycle()
    ChatInput(
        value = input,
        onValueChange = viewModel::onInputChange,
        onSend = viewModel::onSend,
        canSend = input.isNotBlank(),
    )
}
```

Why it is good: the stateless function is the unit you test with
`compose-ui-test` and preview; the stateful one is the only place with side effects;
both are pure with respect to the other.

Bad:

```kotlin
@Composable
fun ChatInput(modifier: Modifier = Modifier) {
    // State buried inside the leaf, unsaveable, unreachable from tests.
    var text by remember { mutableStateOf("") }
    OutlinedTextField(
        value = text,
        onValueChange = { text = it },
        trailingIcon = {
            IconButton(onClick = { sendToViewModelSomewhere(text) }) {
                Icon(Icons.Filled.Send, contentDescription = null)
            }
        },
    )
}
```

Why it is bad: state is trapped at the leaf and cannot be hoisted, saved, previewed
with different values, or asserted in isolation; "sendToViewModelSomewhere" implies a
lookup that breaks unidirectional flow.

Pattern B: rememberSaveable for process death, LazyColumn keys for identity.

Good:

```kotlin
@Composable
fun SnackList(viewModel: SnackViewModel) {
    val snacks by viewModel.snacks.collectAsStateWithLifecycle()
    var lastQuery by rememberSaveable { mutableStateOf("") }  // survives process death

    LazyColumn {
        items(snacks, key = { it.id }) { snack ->            // stable identity
            SnackCard(snack)
        }
    }
}
```

Why it is good: `rememberSaveable` restores user input after Android kills the process;
stable keys let the Lazy list track item identity for scroll position and animations.

Bad:

```kotlin
LazyColumn {
    items(snacks) { snack -> SnackCard(snack) }   // positional identity
}
```

Why it is bad: with positional keys, inserting an item at the top shifts identity for
every row, breaking item animation state and scroll anchoring; combined with plain
`remember` (not shown) user input is lost on process death.

Pattern C: slot APIs and custom layouts (the technique Jetsnack's Grid and JetLagged's
Path graphs showcase).

Good:

```kotlin
@Composable
fun JetLaggedHeader(
    title: String,
    modifier: Modifier = Modifier,
    trailingContent: @Composable () -> Unit = {},   // slot: caller decides the tail
) {
    Row(modifier = modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
        Text(title, style = MaterialTheme.typography.titleLarge)
        trailingContent()
    }
}

// Custom layout when measure policy matters (a simplified graph marker layout):
@Composable
fun SleepGraphMarker(sleepGraphState: SleepGraphState) {
    val markerPosition by remember { derivedStateOf { sleepGraphState.currentMarkerOffset } }
    Canvas(modifier = Modifier.fillMaxSize()) {
        drawCircle(color = Accent, radius = 8f, center = markerPosition)
    }
}
```

Why it is good: slot parameters keep the component reusable without a configuration
explosion; `derivedStateOf` limits recomposition to actual marker movement; drawing in
Canvas is the cheap path for custom graphics versus stacking views.

Bad:

```kotlin
@Composable
fun Header(title: String, showSettings: Boolean, showSearch: Boolean, showProfile: Boolean) {
    Row { Text(title); if (showSettings) SettingsIcon(); if (showSearch) SearchIcon();
           if (showProfile) ProfileIcon() }
}
```

Why it is bad: boolean parameter explosion; every new trailing element changes the API
and every call site.

### 3.4 Laws and principles it embodies (Collestro android mapping)

- State hoisting: the samples' UI-state focus (Jetchat is explicitly described that
  way) makes hoisting the primary discipline; stateless leaf composables, stateful
  wrappers.
- Unidirectional data flow: state descends through parameters, events ascend through
  callbacks; Jetcaster's "Redux-style architecture" is the strongest statement of this
  inside the repo.
- Lifecycle awareness: WindowInsets support (Jetcaster) and window size classes
  (JetNews) encode adaptation to the window/lifecycle environment; Navigation and
  back-button handling (Jetchat) encode system-back lifecycle integration.
- Layered architecture: JetNews is described as "real-world architecture" and Jetcaster
  combines Room plus coroutines; the repo teaches the UI layer of a layered app rather
  than the whole stack.
- Testability: UI testing listed for interactive samples; stateless composables are
  cheap to test and preview.
- Structured concurrency: Jetcaster uses coroutines for data work (general knowledge:
  flows collected in a lifecycle-aware scope), keeping async inside the same
  disciplined structure as the architecture samples.

### 3.5 How to apply it in a Collestro android task

Reach for this repo when:

- You are designing a screen from scratch and want a reference for hoisting, theming,
  custom layouts, or adaptive layouts: pick the sample by technique from the feature
  index and read that single project.
- The task says "Material 3", "dynamic color", "foldable", "TV", or "Wear": Reply,
  Jetchat, Jetcaster cover each explicitly.
- You need a catalog of components: Material Catalog is the repo's pointer for that.
- You need to see Compose interop with existing stacks (Fragments, LiveData,
  Navigation): Jetchat demonstrates it.

Do NOT reach for it when:

- The task is about app architecture, DI, sync, or testing strategy: the repo
  explicitly points elsewhere (Now in Android for architecture, architecture-samples
  for structuring).
- You need a production backend, auth, or sync: none of the samples is a production
  app.
- You plan to copy a sample wholesale into a product: each sample pins its own
  dependency versions and is a teaching artifact.

Checklist:

1. Name the technique you need before opening a sample (theming? custom layout?
   adaptivity?).
2. Verify the sample's Spotless-clean formatting if you copy structure: run
   `spotlessCheck`.
3. Keep the stateless/stateful split from Pattern A in any screen you write.

### 3.6 Verification and common mistakes

How to verify claims locally:

- Import one sample in Android Studio and run it; confirm the README entry's claimed
  techniques exist in code (for example, find the custom `Layout` in Jetsnack's Grid).
- Run `./gradlew spotlessCheck` inside a sample folder to confirm the formatting gate.
- Check each sample's own README (per-project) for its current dependency versions;
  the top-level README does not pin versions.

Common mistakes:

- Treating compose-samples as an architecture reference; the repo itself defers that to
  Now in Android.
- Assuming all samples use the same Compose/Kotlin versions; each project is
  independent.
- Copying the "Redux-style" Jetcaster structure into a small app and drowning in
  reducers; match pattern weight to app weight.
- Using positional `items` in lazy lists (Pattern B's bad case) and then debugging
  mysterious scroll jumps.
- Reading the feature index as an API tutorial; it links to specific code locations
  meant to be read in context.

## 4. Architecture Samples (android/architecture-samples)

Status: [FETCHED] (branch main).
Default branch used for fetch: main.

### 4.1 What it is (repo-derived facts only)

"These samples showcase different architectural approaches to developing Android apps.
In its different branches you'll find the same task-list app implemented with small
differences." The fetched main branch is one point in that series; legacy branches
implement the same app with other architectural choices.

The main branch (all repo-derived):

- User interface built with Jetpack Compose.
- A single-activity architecture using Navigation Compose.
- A presentation layer that contains a Compose screen (View) and a ViewModel per screen
  (or feature).
- Reactive UIs using Flow and coroutines for asynchronous operations.
- A data layer with a repository and two data sources: local using Room, and a fake
  remote.
- Two product flavors, `mock` and `prod`, to ease development and testing.
- A collection of unit, integration and e2e tests, including "shared" tests that can be
  run both on the emulator/device and (per the phrasing) in JVM test runs.
- Dependency injection using Hilt.

Stated purpose (repo-derived):

- "Why a to-do app?": the app aims to be simple enough to understand quickly but
  complex enough to showcase difficult design decisions and testing scenarios; the full
  app specification lives on the project wiki.
- Who it is for: intermediate developers and beginners looking for a way to structure
  an app in a testable and maintainable way; advanced developers looking for a quick
  reference.
- What it is NOT: (1) not a template - the repo points to the separate
  android/architecture-templates project for that; (2) not a UI/Material Design sample
  - the interface is deliberately kept simple to focus on architecture, and the repo
  points to Compose Samples for UI; (3) not a real production app with network access
  or user authentication - it points to Now in Android for that.

Practical facts: open the repo root in Android Studio after cloning; the README's
instructions end with license text (Apache 2.0, Copyright 2024 Google).

### 4.2 What it enforces (repo-derived conventions and contracts)

- One ViewModel per screen or feature, paired with one Compose screen: the presentation
  layer contract is "screen + ViewModel", nothing bigger.
- Single activity: all navigation is Navigation Compose inside one activity; there is
  no multi-activity flow to synchronize.
- Data layer composition: exactly one repository in front of two data sources, where
  the remote one is fake in the default setup. This is the repo's canonical data shape.
- Flavor-based testability: the `mock` flavor exists specifically so development and
  testing do not require a real backend; `prod` is the real-configuration build.
- Test pyramid breadth: unit, integration and e2e tests are all present, and "shared"
  tests are written to run against both JVM and device environments, which forces the
  tested logic to stay framework-free.
- Hilt is the only sanctioned DI mechanism in this branch.
- Reactive discipline: Flow plus coroutines for asynchronous work; the UI layer reacts
  to streams rather than polling.

### 4.3 Patterns worth copying (general knowledge, annotated)

Pattern A: per-screen ViewModel with an immutable UiState and function-based events.

Good:

```kotlin
data class TaskDetailUiState(
    val title: String = "",
    val description: String = "",
    val isCompleted: Boolean = false,
    val isLoading: Boolean = true,
    val userMessage: Int? = null,
)

@HiltViewModel
class TaskDetailViewModel(
    savedStateHandle: SavedStateHandle,
    private val tasksRepository: TasksRepository,
) : ViewModel() {

    private val taskId: String = checkNotNull(savedStateHandle["taskId"])

    val uiState: StateFlow<TaskDetailUiState> =
        tasksRepository.getTaskStream(taskId)
            .map { task ->
                TaskDetailUiState(
                    title = task.title,
                    description = task.description,
                    isCompleted = task.isCompleted,
                    isLoading = false,
                )
            }
            .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), TaskDetailUiState())

    fun completeTask(completed: Boolean) {
        viewModelScope.launch { tasksRepository.completeTask(taskId, completed) }
    }

    fun snackbarShown() { /* clear one-shot message via a MutableStateFlow inside */ }
}
```

Why it is good: every field has a default so the state is always total (no null
states); `savedStateHandle` restores the navigation argument after process death;
events are explicit functions; one-shot messages are modeled as nullable state that the
UI acknowledges.

Bad:

```kotlin
class TaskDetailViewModel(private val repo: TasksRepository) : ViewModel() {
    val task = repo.getTaskStream("hardcoded-id")   // id hardcoded; not nav-driven
    fun onToggle() {
        viewModelScope.launch {
            val t = task.first()
            repo.completeTask(t.id, !t.isCompleted)  // reads stale snapshot
        }
    }
}
```

Why it is bad: hardcoded identity breaks single-activity navigation; reading
`.first()` of a stream inside an event handler races with in-flight writes and ignores
the stream's ongoing updates.

Pattern B: repository over local + fake-remote data sources, selected by flavor.

Good (structure, simplified):

```kotlin
interface TasksRepository {
    fun getTasksStream(): Flow<List<Task>>
    suspend fun save(task: Task)
}

class DefaultTasksRepository(
    private val local: TasksLocalDataSource,      // Room
    private val remote: TasksRemoteDataSource,    // fake remote in mock flavor
) : TasksRepository {

    override fun getTasksStream(): Flow<List<Task>> = local.observeTasks()

    override suspend fun save(task: Task) {
        local.save(task)
        remote.save(task)   // explicit, observable sync step
    }
}
```

Why it is good: the repository is the single write path and the stream source; the
fake remote is swappable per flavor, so tests never need real networking.

Bad:

```kotlin
class TasksRepository(
    private val api: TasksApi,          // real API injected everywhere
    private val db: TasksDatabase,
) {
    suspend fun load(): List<Task> {
        val net = api.getTasks()        // every caller hits the network
        db.dao().insertAll(net)
        return db.dao().getAll()
    }
}
```

Why it is bad: networking is entangled with every read; there is no stream to observe;
tests must stub HTTP or run against real servers; the UI cannot observe subsequent
changes.

Pattern C: shared tests that run in both worlds.

Good (test lives in a source set both unit and instrumented runs compile):

```kotlin
// A domain-level test with no Android framework dependency.
class TasksFilterTest {
    @Test
    fun `active filter hides completed tasks`() {
        val tasks = listOf(
            Task("a", completed = false),
            Task("b", completed = true),
        )
        val result = filterTasks(tasks, TasksFilterType.ActiveTasks)
        assertEquals(listOf("a"), result.map { it.title })
    }
}
```

Why it is good: the repo states shared tests run on emulator/device and in JVM runs;
writing them without framework APIs makes that possible and keeps domain logic honest.

Bad:

```kotlin
@Test
fun filterTest() {
    val activity = Robolectric.buildActivity(TasksActivity::class.java).setup().get()
    val text = activity.findViewById<TextView>(R.id.filter_label).text.toString()
    assertEquals("Active", text)   // framework-coupled, cannot be shared
}
```

Why it is bad: it needs a full activity and view ids, so it can only run in one
environment and breaks on any layout rename.

### 4.4 Laws and principles it embodies (Collestro android mapping)

- Layered architecture: presentation (screen + ViewModel) over data (repository over
  two data sources) is the whole point of the repo, proven across branches.
- Unidirectional data flow: ViewModel exposes streams; the Compose screen renders
  state; user events call ViewModel functions that write through the repository.
- State hoisting: screens are Compose functions of UiState; the repo's deliberately
  simple UI keeps the hoisting pattern visible.
- Testability: flavors (`mock`/`prod`), shared tests, and Hilt-replaced bindings make
  testing a first-class axis; the wiki specification exists to pin expected behavior.
- Lifecycle awareness: Navigation Compose scopes ViewModels to destinations (general
  knowledge), so per-screen ViewModels die with their screens.
- Structured concurrency: all async work is Flow/coroutines under ViewModel scopes
  (general knowledge), with no global jobs.

### 4.5 How to apply it in a Collestro android task

Reach for this repo when:

- The task is "structure a small-to-medium app for testability": copy screen+ViewModel,
  repository-over-two-data-sources, and the flavor split.
- The task needs a testing story that spans unit and instrumented runs: the shared-test
  approach is the reference.
- A task says "MVVM" or "reference architecture for a task-list-style CRUD domain": this is
  the canonical small specimen, and the branch history shows how alternatives differ.
- You need to explain a trade-off quickly to a team: the same app implemented several
  ways is a comparison tool.

Do NOT reach for it when:

- The task asks for a starter template: the README explicitly says it is not a
  template and points to architecture-templates.
- The task is UI-heavy: the UI is deliberately simple; use compose-samples.
- The task needs production networking, auth, or scale: the README says it is not a
  production app and points to Now in Android.

Checklist:

1. One ViewModel per screen; state as a single data class with defaults.
2. Repository interface with Room local source and an injectable remote source.
3. `mock` flavor present so tests run without a backend.
4. Shared tests written framework-free.

### 4.6 Verification and common mistakes

How to verify claims locally:

- Confirm the branch you checked out: architectural claims here are for `main`; other
  branches intentionally differ.
- Run the unit tests for the mock variant (`./gradlew testMockDebugUnitTest` is the
  variant-scoped shape; verify the exact task name in the module before quoting).
- Search for `fake` in the remote data source package to confirm the fake remote is
  what tests bind.

Common mistakes:

- Citing main-branch facts while reviewing a legacy branch (or vice versa); the repo's
  entire premise is that branches differ.
- Using the repo as a template; it says not to.
- Copying the deliberately simple UI into a design-driven task and calling it a design
  reference.
- Forgetting the flavor split and writing tests that require real networking.
- Assuming "shared tests" means the same binary runs everywhere; it means test code
  written to compile and pass in both environments.

## 5. Sunflower (android/sunflower)

Status: [FETCHED] (branch main). The repo itself announces it is no longer maintained.
Default branch used for fetch: main.

### 5.1 What it is (repo-derived facts only)

Sunflower is "a gardening app illustrating Android development best practices with
migrating a View-based app to Jetpack Compose." The fetched README carries a prominent
warning block:

- The repository is no longer under maintenance.
- The Android team is prioritizing android/compose-samples as the up-to-date source of
  truth for Compose best practices; readers are directed there (section 3 of this
  file).
- Anyone wanting to keep using Sunflower is encouraged to maintain their own fork.

Migration framing (repo-derived):

- The sample showcases how to migrate an existing View-based app (Material 2) to
  Compose (Material 3).
- A migration journey document (docs/MigrationJourney.md) explains how the migration
  was performed; it is linked from the README but was not fetched in this pass.
- The original View implementation remains available on the `views` branch, so the
  repository contains a before-and-after pair for the same app.

Interop evidence (repo-derived):

- Because Compose cannot render HTML code in `Text` (as stated by the README), the
  sample uses the `AndroidViewBinding` API to embed a `TextView` inside Compose; the
  README points to the `PlantDescription` composable in the
  `compose/plantdetail/PlantDetailView.kt` file as the concrete example.

Environment requirements (repo-derived):

- The app uses the Unsplash API to load pictures on the gallery screen. Developers must
  obtain a free developer API key and put it in `gradle.properties` (user home or
  project root) as `unsplash_access_key=<your key>`. The app remains usable without a
  key, but the gallery screen cannot be navigated to.
- Development requires the latest version of Android Studio.
- The project uses ktlint to enforce Kotlin coding style, with documented steps to
  configure ktlint inside Android Studio.

Other repo-derived facts:

- Stated non-goals: the sample was previously focused on demonstrating best practices
  for multiple Jetpack libraries, but "this is no longer the case"; development is
  focused on how to adopt Compose in an existing View-based app, and there are no plans
  to implement features outside that scope. Contributions are asked to respect this.
- Support is via the Stack Overflow tag `android-jetpack-compose` and GitHub issues.
- Third-party content: plant descriptions come from Wikipedia under CC BY-SA 3.0 US;
  the "seed" icon is CC BY 3.0 licensed.
- Community history is recorded on wiki pages (Notable Community Contributions,
  Publications).

### 5.2 What it enforces (repo-derived conventions and contracts)

- Style enforcement: ktlint is the declared Kotlin style gate; the README treats IDE
  configuration of ktlint as part of setup, so style conformance is a setup
  requirement, not a suggestion.
- Scope discipline: the non-goals section enforces a single purpose - demonstrating
  Compose adoption in a View-based app - and explicitly excludes new feature work
  unrelated to that purpose.
- Migration discipline: the same app exists as a View app (`views` branch) and a
  migrated app (main), which enforces the convention that migration steps are reviewable
  as a diff between two complete implementations.
- Interop contract: where Compose cannot do something (HTML in text), the sanctioned
  answer is `AndroidViewBinding` interop with a concrete documented composable, rather
  than a workaround inside Compose.
- Secret management contract: the Unsplash key is read from gradle.properties and the
  app must degrade gracefully when the key is absent (gallery unreachable, rest of app
  usable).

General knowledge context (not repo claims for this fetch): Sunflower historically also
demonstrated Room persistence, WorkManager-scheduled watering reminders, Hilt
dependency injection, MotionLayout animations, and a module-per-approach structure;
verify any of these against the tree before citing them as current facts.

### 5.3 Patterns worth copying (general knowledge, annotated)

Pattern A: incremental View-to-Compose migration, screen by screen.

Good (the strategy the repo's before/after branches embody):

```kotlin
// Step 1: keep the existing Activity/fragment shell; introduce Compose in one screen.
class PlantDetailFragment : Fragment() {

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?,
    ): View = ComposeView(requireContext()).apply {
        setViewCompositionStrategy(ViewCompositionStrategy.DisposeOnViewTreeLifecycleDestroyed)
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        (view as ComposeView).setContent {
            SunflowerTheme {           // themed bridge so both stacks share tokens
                PlantDetailScreen(plantId = requireArguments().getString("plantId")!!)
            }
        }
    }
}
```

Why it is good: one screen migrates at a time; the theme bridge keeps visual identity;
`DisposeOnViewTreeLifecycleDestroyed` ties composition lifetime to the view tree
lifecycle, avoiding leaks in fragment-based screens.

Bad:

```kotlin
// Big-bang rewrite: all screens move to Compose in one release branch.
class PlantDetailActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { App() }   // every screen, every dependency, rewritten at once
    }
}
```

Why it is bad: no incremental verification, the diff is unreviewable, and any regression
cannot be isolated to one screen.

Pattern B: View interop where Compose lacks a capability (mirrors the README's HTML
text case).

Good (repo-shaped, simplified from the documented `PlantDescription` approach):

```kotlin
@Composable
fun PlantDescription(plantHtmlDescription: String) {
    // Render HTML-rich text through the View system until Compose Text supports it.
    AndroidViewBinding(factory = PlantDescriptionBinding::inflate) {
        plantDescriptionText.text = HtmlCompat.fromHtml(
            plantHtmlDescription,
            HtmlCompat.FROM_HTML_MODE_LEGACY,
        )
    }
}
```

Why it is good: the capability gap is handled at the smallest possible surface, with
the View doing exactly one job, instead of reimplementing HTML rendering in Compose.

Bad:

```kotlin
Text(
    text = plant.htmlDescription,     // raw HTML tags show up as literal text
    style = MaterialTheme.typography.bodyMedium,
)
```

Why it is bad: Compose `Text` does not interpret HTML here; the user sees markup.

Pattern C: degrade gracefully when an external key is missing.

Good:

```kotlin
val unsplashKey: String? = BuildConfigFields.readOptional("unsplash_access_key")

NavHost(navController, startDestination = "garden") {
    composable("gallery") {
        if (unsplashKey == null) {
            GalleryUnavailable()      // honest empty state; garden flow still works
        } else {
            GalleryScreen(apiKey = unsplashKey)
        }
    }
}
```

Why it is good: absence of a third-party key disables exactly one destination instead
of crashing or blocking setup, matching the README's description that the app is
usable without the key.

Bad:

```kotlin
val key = BuildConfig.UNSPLASH_KEY   // throws / empty string
val result = unsplash.search(key)    // crash or silent failure for every user
```

Why it is bad: the whole app depends on an optional external credential.

### 5.4 Laws and principles it embodies (Collestro android mapping)

- Lifecycle awareness: view/composition interop forces explicit lifecycle ownership
  decisions (composition strategy, binding lifecycles); the pattern is "Compose lives
  inside the existing lifecycle world until migration completes" (general knowledge of
  interop APIs, applied to the repo's use case).
- State hoisting: migrated screens are Compose screens that receive state and emit
  events (general knowledge of the migrated UI), consistent with the Material 3 target.
- Layered architecture: the underlying app keeps its View-era data layer while the UI
  layer migrates, demonstrating that layers migrate independently (general knowledge).
- Testability: the two-branch structure makes the before/after diff a reviewable,
  verifiable artifact.
- Unidirectional data flow: preserved inside migrated Compose screens; not the repo's
  focus, but the migration must not break it.
- Structured concurrency: unchanged View-era coroutine usage continues during
  migration; the migration changes the UI layer, not the concurrency model (general
  knowledge).

### 5.5 How to apply it in a Collestro android task

Reach for Sunflower when:

- The task is "migrate an existing View-based Android app to Compose": use the
  MigrationJourney document plus the `views` vs `main` diff as a worked example.
- The task involves hybrid View/Compose interop: the `AndroidViewBinding` HTML-text
  case is the documented specimen.
- The task needs a Material 2 to Material 3 migration story: that is the stated
  showcase.

Do NOT reach for it when:

- Starting a greenfield Compose app: use Now in Android (section 2).
- The task needs current best practices: the README itself says compose-samples is the
  up-to-date source of truth and this repo is unmaintained.
- The task extends the sample with new features: the non-goals section rules that out,
  and the repo expects forks to carry such work.

Checklist:

1. Confirm the archived banner is understood by everyone consuming the reference.
2. Pair every citation with the branch name (`views` or `main`) it applies to.
3. Check the Unsplash-key requirement before promising a runnable gallery screen.

### 5.6 Verification and common mistakes

How to verify claims locally:

- Clone and check out both `main` and `views`; the migration story is only verifiable
  as a diff between them.
- Confirm the README warning banner is still present before treating anything as
  current guidance.
- Build the app without an Unsplash key and confirm only the gallery flow is affected,
  as documented.

Common mistakes:

- Citing Sunflower as current best practice; the repo explicitly delegates that role to
  compose-samples.
- Claiming Compose `Text` renders HTML; the README states the opposite and documents
  the interop workaround.
- Recommending new feature contributions to the upstream repo; non-goals forbid it.
- Assuming the fetched README describes the View implementation; the View app lives on
  the `views` branch.
- Copying Material 2-era patterns into a Material 3 task from the `views` branch.

## 6. Compose Multiplatform (JetBrains/compose-multiplatform)

Status: [FETCHED] (branch master).
Default branch used for fetch: master.

### 6.1 What it is (repo-derived facts only)

Compose Multiplatform is "a declarative framework for sharing UI code across multiple
platforms with Kotlin. It is based on Jetpack Compose and developed by JetBrains and
open-source contributors."

Targets (repo-derived):

- iOS, Android, Desktop (Windows, macOS, and Linux), and Web (Beta).
- Example use cases given: sharing UIs between iOS and Android, or between Windows and
  macOS.

Per-platform descriptions (repo-derived):

- iOS: Compose Multiplatform shares most of its API with Jetpack Compose, so the same
  APIs build UIs for both Android and iOS. Because Compose is built on Kotlin
  Multiplatform, you can access native APIs (the README's example is the iOS Camera
  API) and embed complex native UI views (the README's example is `MKMapView`).
- Android: when Android is a target, the experience is the same as developing an
  Android app with Jetpack Compose.
- Desktop: targets the JVM with high-performance hardware-accelerated UI rendering on
  all major desktop platforms; it has desktop extensions for menus, keyboard shortcuts,
  window manipulation, and notification management.
- Web: Web support is in Beta (the README links a September 2025 blog post about
  Compose Multiplatform 1.9.0 Compose for Web beta). It is based on Kotlin/Wasm, the
  newest Kotlin Multiplatform target, allowing Kotlin code to run in the browser with
  WebAssembly's predictable performance.
- Compose HTML: a separate library targeting Kotlin/JS that provides composable
  building blocks for web UIs with HTML and CSS. The README notes it is NOT
  multiplatform and can be used only with Kotlin/JS.
- Because the README lists both CMP Web (Kotlin/Wasm) and Compose HTML (Kotlin/JS),
  any web-target statement must first say which of the two it means; conflating them
  is a common reporting error this document guards against.

Release engineering and support (repo-derived):

- Three release channels are badged: stable, prerelease, and dev.
- Documentation set: FAQ, samples, tutorials, a compatibility-and-versioning document,
  changelog, and a contribution guide.
- Support channels: dedicated Slack channels (#compose-ios, #compose-desktop,
  #compose-web, plus a general #compose channel); issues are tracked on JetBrains
  YouTrack for the CMP project.

### 6.2 What it enforces (repo-derived conventions and contracts)

- One declarative UI codebase per app across chosen targets; you choose which platforms
  to share across rather than being forced into all four.
- API compatibility discipline: CMP "shares most of its API with Jetpack Compose";
  Android-target code is expected to feel like Jetpack Compose. The compatibility and
  versioning document exists to govern how CMP versions relate to Kotlin and Jetpack
  Compose versions (referenced; content not fetched).
- Interop boundary discipline: platform-native capabilities are reached through
  documented interop - native APIs via Kotlin Multiplatform, and native UI views via
  embedding (MKMapView example) - rather than by reimplementing native widgets in
  Compose.
- Maturity labeling: Web is labeled Beta explicitly; Compose HTML is labeled
  Kotlin/JS-only explicitly. The README forces you to acknowledge maturity differences
  per target.
- Desktop-specific capabilities live in "desktop extensions" (menus, shortcuts, window
  manipulation, notifications) rather than being smeared into the shared API.

### 6.3 Patterns worth copying (general knowledge, annotated)

Pattern A: shared screens with expect/actual for the few platform-specific pieces.

Good:

```kotlin
// commonMain - the whole screen is shared.
@Composable
fun ArticleList(
    articles: List<Article>,
    onArticleClick: (Article) -> Unit,
) {
    LazyColumn {
        items(articles, key = { it.id }) { article ->
            ArticleRow(article, onClick = { onArticleClick(article) })
        }
    }
}

// iosMain / androidMain / desktopMain - only the chrome differs.
@Composable
expect fun AppScaffold(content: @Composable () -> Unit)

// androidMain
@Composable
actual fun AppScaffold(content: @Composable () -> Unit) {
    Scaffold { padding -> Box(Modifier.padding(padding)) { content() } }
}
```

Why it is good: 95 percent of UI lives in commonMain; platform differences are declared
at named seams (`expect`/`actual`), so the compiler enforces that every target
implements every seam.

Bad:

```kotlin
@Composable
fun ArticleList(articles: List<Article>, platform: String) {
    if (platform == "ios") { IosList(articles) }
    else if (platform == "android") { AndroidList(articles) }
    // silent default for desktop/web: falls through to nothing
}
```

Why it is bad: string-typed platform branching is unenforced; adding a target
compiles fine and renders nothing.

Pattern B: embed the native view for heavy platform widgets instead of rebuilding them.

Good (iOS side, general knowledge of CMP interop):

```kotlin
@Composable
fun MapEmbed(coordinate: Coordinate) {
    UIKitView(
        factory = { MKMapView() },
        update = { view -> view.setRegion(regionFor(coordinate)) },
    )
}
```

Why it is good: the README's own example is `MKMapView`; native views already have
years of platform polish, and interop keeps one shared screen with a native island.

Bad:

```kotlin
@Composable
fun MapEmbed(coordinate: Coordinate) {
    Canvas { /* hand-rolled map tiles, gestures, and copyright handling */ }
}
```

Why it is bad: maps involve gesture recognition, tile caching, and legal attribution;
rebuilding them is a project, not a composable.

Pattern C: theme tokens as shared source of truth with platform previews.

Good:

```kotlin
// commonMain
object AppTheme {
    val colors: Colors
        get() = if (isSystemInDarkTheme()) DarkColors else LightColors
}

@Composable
fun App(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = AppTheme.colors.toColorScheme(),
        typography = AppTypography,
        content = content,
    )
}
```

Why it is good: one token set drives Android, iOS, desktop and web; platform teams
preview the same composables, so design drift is caught in review.

Bad:

```kotlin
// androidMain
val Colors = lightColorScheme(primary = Color(0xFF6750A4))
// iosMain
val Colors = Color(red = 0.40, green = 0.31, blue = 0.64)   // hand-copied
```

Why it is bad: hand-copied hex values drift; the two platforms diverge silently.

### 6.4 Laws and principles it embodies (Collestro android mapping)

- Layered architecture: CMP shares the UI layer; Kotlin Multiplatform shares domain and
  data layers beneath it. The layer split is what makes one shared screen possible
  (general knowledge of KMP structure).
- State hoisting: hoisted, stateless composables are exactly the units that can be
  shared across targets; platform-specific state lives in expect/actual seams.
- Unidirectional data flow: the same state-down/events-up discipline applies in shared
  UI; the shared screen cannot reach back into a platform's lifecycle directly, which
  enforces the flow.
- Lifecycle awareness: CMP provides its own lifecycle handling for non-Android targets
  (general knowledge); Android keeps Jetpack Compose behavior per the README.
- Structured concurrency: coroutines in commonMain (kotlinx-coroutines-core, section 7)
  are the async substrate under shared UI code.
- Testability: shared composables can be tested once for several targets (general
  knowledge); the samples repository referenced by the README is the place to see test
  setups.

### 6.5 How to apply it in a Collestro android task

Reach for Compose Multiplatform when:

- The task explicitly targets Android plus iOS, desktop, or web with one UI codebase.
- The task says "share business logic and UI across platforms" or "KMP app".
- A desktop companion app is required with hardware-accelerated rendering.
- The task needs native islands (camera, maps) inside a shared UI.

Do NOT reach for it when:

- The task is Android-only: CMP adds build complexity for zero benefit; use Jetpack
  Compose directly.
- Pixel-perfect platform-native look and feel is a hard requirement on iOS: shared UI
  means shared look; interop islands only cover specific widgets.
- The task needs a production web target today and the team treats Beta as
  unacceptable: the README labels web Beta.
- The task is web-frontend-shaped (DOM/CSS-heavy): Compose HTML is the README's
  pointer for Kotlin/JS web UIs, and it is JS-only.

Checklist:

1. List targets explicitly and mark maturity (web = Beta).
2. Move everything except chrome and native widgets into commonMain.
3. Replace string-platform branching with expect/actual seams.
4. Pin CMP, Kotlin, and Jetpack Compose versions together per the compatibility doc.

### 6.6 Verification and common mistakes

How to verify claims locally:

- Create the official CMP template app and run it on two targets before believing any
  specific claim about your machine.
- Check the compatibility and versioning document for the exact matrix of Kotlin and
  Jetpack Compose versions your CMP release requires.
- Confirm the web target's Beta status against the changelog on the date you work.

Common mistakes:

- Quoting web support as stable; the fetched README marks it Beta.
- Confusing Compose HTML (Kotlin/JS only) with CMP Web (Kotlin/Wasm); the README lists
  them as separate things.
- Using Jetpack Compose APIs that exist only on Android in shared code; the "shares
  most of its API" wording is not "all of it".
- Putting platform singletons in commonMain instead of expect/actual.
- Assuming desktop behaves like Android for windows and menus; those live in the
  desktop extensions.
- Expecting Android-only lifecycle machinery (permissions flow, back press
  semantics) to exist unchanged on desktop or iOS; the README's per-platform
  sections describe different capability sets per target.
- Ignoring the versioning coupling between CMP and Kotlin releases; mismatched pairs
  fail in non-obvious ways.

## 7. kotlinx.coroutines (Kotlin/kotlinx.coroutines)

Status: [FETCHED] (branch master).
Default branch used for fetch: master.

### 7.1 What it is (repo-derived facts only)

kotlinx.coroutines is the "library support for Kotlin coroutines with multiplatform
support". The fetched README badges it as Kotlin Stable and states it is a companion
version for the Kotlin `2.2.20` release, with the core artifact published as
`org.jetbrains.kotlinx:kotlinx-coroutines-core:1.11.0` on Maven Central. The README's
one-line taste of the library is a `suspend fun main()` that opens a `coroutineScope`,
launches a child, delays, and prints.

Module inventory (repo-derived, condensed from the README):

- core (all platforms): `launch` and `async` builders returning `Job` and `Deferred`
  "light-weight futures with cancellation support"; the `Dispatchers` object with
  `Dispatchers.Main` for Android/Swing/JavaFx (those need the corresponding runtime
  artifacts; Darwin dispatch is included out of the box) and `Dispatchers.Default` for
  background coroutines; `delay` and `yield`; `Flow` described as a "cold asynchronous
  stream" with the `flow` builder and a comprehensive operator set; `Channel`, `Mutex`
  and `Semaphore` as communication and synchronization primitives; scope builders
  `coroutineScope`, `supervisorScope`, `withContext`, `withTimeout`; `MainScope()` for
  Android and UI applications; `SupervisorJob()` and `CoroutineExceptionHandler` for
  "supervision of coroutines hierarchies"; `select` expression support.
- core/jvm: `Dispatchers.IO` for blocking coroutines; `Executor.asCoroutineDispatcher`
  and custom thread pools; integrations with `CompletableFuture` and other JVM-specific
  extensions.
- core/web and core/js: `Promise.await` / `promise` builder; `Window.asCoroutineDispatcher`.
- test: `Dispatchers.setMain` to override `Dispatchers.Main` in tests; `runTest` and
  `TestScope` for testing suspending functions and coroutines.
- debug: `DebugProbes` API to probe, track, print and dump active coroutines; a
  `CoroutinesTimeout` test rule that dumps coroutines on test timeout; automatic
  BlockHound integration.
- reactive: bridges for Reactive Streams (`Publisher.collect`, `Publisher.awaitSingle`),
  JDK 9 Flow, RxJava 2.x and 3.x (`rxFlowable`, `rxSingle`), and Project Reactor
  (`flux`, `mono`).
- ui: `Dispatchers.Main` for single-threaded UI libraries: Android, JavaFX, Swing.
- integration: Guava `ListenableFuture.await`, Google Play Services `Task.await`, and
  SLF4J `MDCContext`.

Android notes (repo-derived):

- Add `kotlinx-coroutines-android` to get the Android `Dispatchers.Main` and to ensure
  that an unhandled exception from a crashed coroutine is logged before the application
  crashes, "similarly to the way uncaught exceptions in threads are handled by the
  Android runtime".
- R8 and ProGuard rules are bundled into the `kotlinx-coroutines-android` module.
- The core artifact contains a `DebugProbesKt.bin` resource used only by the debugger;
  it can be excluded from release APKs at no functional loss via
  `packagingOptions { resources.excludes += "DebugProbesKt.bin" }`.

Multiplatform and docs (repo-derived):

- Core modules are available for Kotlin/JS and Kotlin/Native; in shared `commonMain`
  code you depend on `kotlinx-coroutines-core` directly.
- Documentation set: the coroutine guide by example (flagged "read it first"), a UI
  programming guide, a debugging document, a compatibility policy with experimental
  annotations, the changelog, the KEEP design document, and the full API reference.
- The README links the canonical talks, including "History of Structured Concurrency in
  Coroutines", which is the conceptual lineage of the library's core model.
- License: Apache 2.0. Community support: the `coroutines` Slack channel.

### 7.2 What it enforces (repo-derived conventions and contracts)

- Structured concurrency as the core contract: coroutines are created inside scopes;
  builders return `Job`/`Deferred` with cancellation support; supervision of coroutine
  hierarchies is provided by `SupervisorJob()` and `CoroutineExceptionHandler`. The
  library's own vocabulary - scopes, hierarchies, supervision - enforces parent-child
  lifetime coupling rather than free-floating threads.
- Blocking work must be quarantined: `Dispatchers.IO` exists specifically "for blocking
  coroutines" on the JVM, while `Dispatchers.Default` is for background (CPU) work and
  `Dispatchers.Main` for UI. The module list itself encodes which work belongs on which
  dispatcher.
- Data flows are cold streams: `Flow` is defined in the README as a "cold asynchronous
  stream" with a builder and operators - i.e., no work happens until collected.
- Interop is explicit and modular: bridging to reactive libraries, futures, and
  Play Services requires the corresponding module; the core library does not smuggle in
  adapters.
- Testing requires the dedicated module: `runTest`/`TestScope`/`Dispatchers.setMain`
  live in `kotlinx-coroutines-test`; production and test APIs are separate artifacts.
- Compatibility policy is documented: experimental annotations and the stability
  policy are part of the docs set, so API maturity is a stated, tracked property.

### 7.3 Patterns worth copying (general knowledge, annotated)

Pattern A: scoped work in a ViewModel, with blocking IO quarantined.

Good:

```kotlin
class SyncViewModel(
    private val repository: NewsRepository,
) : ViewModel() {

    private val _syncState = MutableStateFlow<SyncState>(SyncState.Idle)
    val syncState: StateFlow<SyncState> = _syncState.asStateFlow()

    fun refresh() {
        viewModelScope.launch {                        // dies with the ViewModel
            _syncState.value = SyncState.Loading
            _syncState.value = runCatching {
                SyncState.Done(repository.refresh())   // repository decides threading
            }.fold(
                onSuccess = { it },
                onFailure = { SyncState.Failed(it.message ?: "unknown") },
            )
        }
    }
}

class OfflineFirstNewsRepository(private val api: NewsApi, private val dao: NewsDao) {
    suspend fun refresh(): Boolean = withContext(Dispatchers.IO) {   // blocking IO here
        val fresh = api.getNews()
        dao.insertAll(fresh)
        true
    }
}
```

Why it is good: every coroutine has an owner (`viewModelScope`), UI state updates are
serial and observable, and blocking IO stays on the dispatcher designed for it.

Bad:

```kotlin
object NewsSyncer {
    fun refresh() {
        GlobalScope.launch {                 // unowned; outlives screens and tests
            val fresh = api.getNews()        // suspend call, but on Default: IO unsized
            Thread.sleep(500)                // blocking a Default worker
            dao.insertAll(fresh)
        }
    }
}
```

Why it is bad: `GlobalScope` escapes structured concurrency (no cancellation, leaks on
crash), blocking calls starve the CPU dispatcher, and a singleton owner makes testing
nondeterministic.

Pattern B: parallel decomposition inside `coroutineScope` with `async`.

Good:

```kotlin
suspend fun loadDashboard(): Dashboard = coroutineScope {
    val news = async { newsRepository.getNewsResources() }     // parallel
    val topics = async { topicsRepository.getTopics() }
    Dashboard(news.await(), topics.await())
}
```

Why it is good: both children are tied to the `coroutineScope`; if one fails, the
scope cancels the other - failure propagates instead of hanging.

Bad:

```kotlin
suspend fun loadDashboard(): Dashboard {
    val newsDeferred = CoroutineScope(Dispatchers.Default).async { newsRepository.getNews() }
    val topicsDeferred = CoroutineScope(Dispatchers.Default).async { topicsRepository.getTopics() }
    return Dashboard(newsDeferred.await(), topicsDeferred.await())
    // two ad-hoc scopes: a failure in one leaves the other running forever
}
```

Why it is bad: scopes are created out of thin air; cancellation and exception
propagation between them is broken by construction.

Pattern C: testing with `runTest`, `TestScope` and virtual time.

Good:

```kotlin
class SyncViewModelTest {
    @Test
    fun `refresh reports Done`() = runTest {
        val repo = FakeNewsRepository(delayMs = 1.seconds)   // uses virtual time
        val vm = SyncViewModel(repo)
        vm.refresh()
        advanceTimeBy(1.seconds)
        assertEquals(SyncState.Done(true), vm.syncState.value)
    }
}
```

Why it is good: `runTest` skips real delays, so tests with timeouts finish
instantaneously and deterministically; `Dispatchers.setMain` (from the test module)
replaces the UI dispatcher when the code under test needs it.

Bad:

```kotlin
@Test
fun refreshTest() = runBlocking {          // real delays, real dispatcher race
    vm.refresh()
    Thread.sleep(2000)                     // flaky timing gate
    assertEquals(SyncState.Done(true), vm.syncState.value)
}
```

Why it is bad: real-time sleeps are the classic source of flaky coroutine tests;
`runBlocking` also blocks the test thread instead of skipping virtual time.

Cancellation hygiene worth copying: never swallow `CancellationException`.

Good:

```kotlin
try {
    repository.refresh()
} catch (e: CancellationException) {
    throw e                       // rethrow: cancellation must keep propagating
} catch (e: IOException) {
    _state.value = SyncState.Failed(e.message ?: "network error")
}
```

Bad:

```kotlin
try {
    repository.refresh()
} catch (e: Exception) {          // swallows CancellationException: zombie coroutines
    _state.value = SyncState.Failed("error")
}
```

### 7.4 Laws and principles it embodies (Collestro android mapping)

- Structured concurrency: this is the library's organizing law, visible in its own
  module vocabulary (scopes, supervision, hierarchy) and in its linked history talk.
  Every coroutine must have a parent; cancellation flows down, failure flows up.
- Lifecycle awareness: `Dispatchers.Main`, `MainScope()`, and the Android module's
  crash logging tie coroutine lifetimes to UI components; scopes should be owned by
  lifecycle owners.
- Testability: a dedicated test module with `runTest`, `TestScope` and
  `Dispatchers.setMain`, plus a debug module that can dump live coroutines - the
  library treats debuggability and determinism as product features.
- Layered architecture: `Flow` as cold streams is the connective tissue between layers
  (data exposes Flow, domain transforms, UI collects); `withContext` defines where each
  layer's work runs.
- Unidirectional data flow and state hoisting: not this repo's job directly, but
  `StateFlow`/`MutableStateFlow` (general knowledge) are the standard carriers for
  hoisted state in the layers above.

### 7.5 How to apply it in a Collestro android task

Reach for it when:

- Any task touches async work: repositories, ViewModels, workers - all Android async
  flows through this library.
- The task mixes blocking IO (files, JDBC-style calls, legacy SDKs): route it through
  `Dispatchers.IO` explicitly.
- A test plan mentions determinism or flakiness: introduce `runTest` and virtual time
  before reaching for sleeps.
- Migration from RxJava or Reactor is in scope: the reactive module gives the bridge
  vocabulary.

Do NOT reach for it when:

- The code is purely synchronous with no suspension points: coroutines add ceremony.
- The task is about implementing a coroutine runtime or custom dispatcher machinery:
  that is library-internals territory.
- A team standard mandates another async model (RxJava end-to-end): use the official
  bridges instead of mixing semantics ad hoc.

Checklist:

1. Every `launch`/`async` sits in a named scope owned by a lifecycle or a test.
2. Blocking calls are on `Dispatchers.IO`; CPU work on `Default`.
3. `CancellationException` is never swallowed.
4. Tests use `runTest`; `Dispatchers.setMain` when Main is involved.

### 7.6 Verification and common mistakes

How to verify claims locally:

- Confirm the artifact set in your version catalog matches the module list you cite
  (for example, do not cite `Dispatchers.IO` behavior in a pure JS target).
- Run a `runTest` suite and confirm no test depends on real sleeps.
- Check the compatibility policy doc for the exact stability status of APIs you quote;
  several flow operators spent time as `@ExperimentalCoroutinesApi`.

Common mistakes:

- Using `Dispatchers.Main` in a plain unit test without `Dispatchers.setMain`: the
  test crashes or hangs.
- Treating `Dispatchers.IO` as "faster": it exists for blocking calls, not for
  speeding up CPU work.
- Creating `CoroutineScope(...)` inside functions (Pattern B's bad case), breaking
  hierarchy and cancellation.
- Catching `Exception` broadly and swallowing cancellation.
- Forgetting the `DebugProbesKt.bin` packaging exclude and shipping debugger-only
  bytes.
- Reading the KEEP design document as if it were user documentation; it is the design
  history.

## 8. Maestro (mobile-dev-inc/maestro)

Status: [FETCHED] (branch main).
Default branch used for fetch: main.

### 8.1 What it is (repo-derived facts only)

Maestro is "an open-source framework that makes UI and end-to-end testing for Android,
iOS, and web apps simple and fast." Developers can hand-write a first YAML flow with
the CLI in under five minutes, build flows visually in Maestro Studio, or add Maestro
MCP to a coding agent for agentic UI testing.

Runtime targets (repo-derived):

- Flows run on any emulator, simulator, browser, or physical Android device. Physical
  iOS devices are not yet supported.

Design decisions (repo-derived, quoted as the "3 decisions made early"):

- Drive the app through the platform's accessibility layer.
- Install as a single binary with no drivers or SDK.
- Keep every test a flat list of YAML commands.

The README explicitly positions the project as built on learnings from its
predecessors: Appium, Espresso, UIAutomator, XCTest, Selenium, Playwright.

Feature claims (repo-derived):

- Human-readable YAML flows: interactions are commands such as `launchApp`, `tapOn`,
  `assertVisible`.
- Built for coding agents: the Maestro MCP server ships inside the Maestro CLI
  (`maestro mcp`, nothing else to install). Claude Code, Cursor, Codex, Gemini CLI,
  Copilot, Grok Build, or any MCP client can control an app on a live device: inspect
  the screen, tap, scroll, assert. An agent can also write tests: ask for an
  end-to-end flow and it writes plain YAML, runs it until it passes, and the flow
  stays in the repo as a deterministic test for CI.
- Framework agnostic: React Native, Flutter, native iOS and Android, Ionic, and hybrid
  apps all use the same commands. The README states Meta uses Maestro to test React
  Native itself, and Expo supports Maestro as its preferred E2E testing platform.
- Cross-platform coverage: one flow syntax for Android, iOS, and web, across
  emulators, simulators, browsers, and physical Android devices.
- Resilience and smart waiting: built-in flakiness tolerance and automatic waiting
  handle dynamic UIs without manual `sleep()` calls.
- Fast iteration and simple install: one install line, no drivers, no SDK, no
  dependencies; flows are interpreted, so there is no compilation step; first test in
  five minutes.

Canonical example flow (repo-derived, from the README):

```yaml
# flow_contacts_android.yaml

appId: com.android.contacts
---
- launchApp
- tapOn: "Create new contact"
- tapOn: "First Name"
- inputText: "John"
- tapOn: "Last Name"
- inputText: "Snow"
- tapOn: "Save"
```

Tooling around the core (repo-derived):

- Requirements: Java 17 or higher; CLI install via
  `curl -fsSL "https://get.maestro.mobile.dev" | bash` (macOS, Linux, Windows WSL).
- Maestro Studio Desktop: a lightweight IDE to design and execute tests visually
  (record interactions, inspect elements, build flows). It is free but explicitly NOT
  an open-source project, and its code is not in this repository.
- Maestro Cloud: run hundreds of tests in parallel on dedicated infrastructure, cutting
  execution times by up to 90 percent, with built-in notifications, deterministic
  environments, and debugging tools; pricing is published, with a 7-day free trial.
- Community: Slack, documentation site, blog, X account, YouTube channel.
- License: Apache 2.0; contributions via fork, branch, pull request; the repo tags
  "good first issues".

### 8.2 What it enforces (repo-derived conventions and contracts)

- Tests are data: every test is a flat list of YAML commands. There is no compilation
  step, so test "code" is a serialized flow that can be reviewed, diffed, and generated
  by tools (including agents) like any other file.
- Black-box interaction: the framework drives the app through the accessibility layer;
  the app under test does not embed a Maestro SDK or driver. This is stated as an early
  design decision, and it is what makes React Native, Flutter, native and hybrid apps
  work with the same commands.
- Launch contract: a flow names the app by `appId` and starts from `launchApp`, which
  makes each flow self-contained and restartable.
- No sleeps: automatic waiting and built-in flakiness tolerance are the sanctioned way
  to handle dynamic UIs; manual `sleep()` calls are explicitly called out as what you
  should not need.
- Separation of the open core: the framework and CLI are open source under Apache 2.0;
  Maestro Studio is explicitly closed-source (free), and Maestro Cloud is the paid
  parallel-execution service. Any workflow proposal must respect that split.

### 8.3 Patterns worth copying (general knowledge, annotated)

The first pattern is the README's own shape; the others are standard Maestro workflow
practice from its public documentation, marked as general knowledge.

Pattern A: one journey per flow, launched by appId.

Good (mirrors the README example):

```yaml
# .maestro/flow_contacts_android.yaml
appId: com.android.contacts
---
- launchApp
- tapOn: "Create new contact"
- tapOn: "First Name"
- inputText: "John"
- tapOn: "Last Name"
- inputText: "Snow"
- tapOn: "Save"
- assertVisible: "John Snow"
```

Why it is good: each file is one user journey with a fresh app state; the final
`assertVisible` asserts the outcome, not the steps; the flat list reads like the
manual test case it replaces.

Bad:

```yaml
appId: com.android.contacts
---
- launchApp
- tapOn: "Create new contact"
- waitForAnimationToEnd        # fine, but then:
- waitFor: 5000                # arbitrary sleep to "make it stable"
- tapOn:
    point: "50%, 47%"         # coordinate tap in the middle of the screen
- inputText: "John"
- hideKeyboard
- tapOn: "Submit"              # label that may not exist in all locales
```

Why it is bad: sleeps and coordinate taps encode layout accidents instead of intent;
the flow breaks on unrelated UI changes and on localized builds.

Pattern B: compose journeys from reusable subflows.

Good (general knowledge of Maestro's `runFlow` composition):

```yaml
# .maestro/subflows/login.yaml
appId: com.example.app
---
- launchApp
- tapOn: "Email"
- inputText: ${EMAIL}
- tapOn: "Password"
- inputText: ${PASSWORD}
- tapOn: "Sign in"
- assertVisible: "Home"
```

```yaml
# .maestro/flow_checkout.yaml
appId: com.example.app
---
- runFlow: subflows/login.yaml
- tapOn: "Add to cart"
- tapOn: "Checkout"
- assertVisible: "Order confirmed"
```

Why it is good: login is a named subflow with environment variables; journeys stay
short; a login UI change is fixed in exactly one file.

Bad:

```yaml
appId: com.example.app
---
- launchApp
- tapOn: "Email"
- inputText: "qa-user@example.com"     # credentials pasted into journey one
- tapOn: "Password"
- inputText: "hunter2"
- tapOn: "Sign in"
# ... 40 lines later, the same block pasted into journey two, with drift
```

Why it is bad: duplicated setup drifts between files; secrets end up inline; one
rename breaks N journeys.

Pattern C: deterministic CI runs.

Good (general knowledge):

```yaml
appId: com.example.app
---
- launchApp:
    clearState: true            # every run starts from the same app state
- runFlow: subflows/onboarding.yaml
- assertVisible: "For you"
```

Why it is good: clearing state makes the journey reproducible regardless of what the
previous run left behind; Maestro Cloud's "deterministic environments" (repo-derived)
exists for exactly this reason.

Bad:

```yaml
appId: com.example.app
---
- launchApp                    # depends on whatever data the device already has
- assertVisible: "Your saved trip to Lisbon"
```

Why it is bad: the assertion depends on prior device state, so it passes locally and
fails in CI (or vice versa).

### 8.4 Laws and principles it embodies (Collestro android mapping)

- Testability: the entire framework is a statement about testability - black-box,
  accessibility-driven, no instrumentation code inside the app.
- Layered architecture: Maestro tests sit above the UI layer entirely; they verify the
  composed app, not classes, which complements (not replaces) unit tests.
- Unidirectional data flow: an E2E flow is the cleanest external check of UDF - a user
  action (event down) must produce a visible state change (data up); assertions like
  `assertVisible` verify the "up" half.
- Lifecycle awareness: flows start from `launchApp` and can clear state, so the tests
  explicitly control app lifecycle rather than assuming it.
- Structured concurrency: not applicable inside Maestro itself; the analogue is that
  each flow is a self-contained unit that cannot leak state into the next run when
  `clearState` is used.
- State hoisting: not applicable directly; the closest mapping is that Maestro asserts
  on rendered UI state, so screens that hoist state cleanly are also easy to assert
  from outside.

### 8.5 How to apply it in a Collestro android task

Reach for Maestro when:

- The task asks for E2E coverage of critical user journeys (login, checkout, save) in
  a repo where writing Espresso/UiAutomator code is too heavy.
- The task involves CI stability: interpreted YAML flows with auto-waiting and
  clearState are cheaper to keep green than compiled instrumentation suites.
- An agent-assisted workflow is desired: `maestro mcp` lets a coding agent drive a real
  device and leave deterministic YAML flows behind (repo-derived capability).
- The app mixes stacks (native screens plus Flutter or WebView islands): the same
  commands apply per the README's framework-agnostic claim.

Do NOT reach for it when:

- The task needs unit-level verification of logic: Maestro cannot see inside classes;
  use JUnit/Robolectric layers instead.
- The task is visual-regression testing (pixel diffs): that is snapshot tooling
  territory (Paparazzi/Roborazzi), not flow testing.
- The task needs physical iOS devices today: the README says they are not yet
  supported.
- Performance measurement is the goal: use macrobenchmark tooling, not UI flows.

Checklist:

1. Install the CLI (Java 17+), point it at an emulator, and run one README-style flow
   before designing the suite.
2. One journey per file; shared setup lives in subflows with env vars.
3. Every flow ends in at least one outcome assertion.
4. Use `clearState` (or an equivalent fresh environment) where prior state would leak.

### 8.6 Verification and common mistakes

How to verify claims locally:

- Run the contacts-style example flow from the README against a stock emulator; it is
  the fastest end-to-end check that the toolchain works in your environment.
- Confirm the CLI version and Java 17+ before blaming the framework for launch
  failures.
- Verify the "no SDK in the app" claim by checking your app's dependencies: adding a
  Maestro dependency would contradict the design; flows should work against the
  unmodified APK.

Common mistakes:

- Writing sleeps because the first run felt slow; the README positions automatic
  waiting as the replacement.
- Selecting elements by coordinates or by text that changes with locale.
- Building one 200-line mega-flow instead of composed subflows.
- Assuming Maestro Studio is open source; the README says it is not, even though it is
  free.
- Trying to run flows on physical iOS hardware today; not supported per the README.
- Treating Maestro as a replacement for unit tests; it verifies journeys, not logic.

## 9. Status table

Fetch date for all entries: 2026-12-07. Evidence for every [FETCHED] entry is the raw
README retrieved from raw.githubusercontent.com; Now in Android additionally includes
the head of docs/ArchitectureLearningJourney.md and the tail of its README. The GitHub
REST API was unavailable (HTTP 403) during the fetch, so no API metadata is cited
anywhere in this file.

| # | Repository | URL | Status | Branch fetched | Notes |
|---|------------|-----|--------|----------------|-------|
| 2 | Now in Android | https://github.com/android/nowinandroid | [FETCHED] | main | README (two segments) plus docs/ArchitectureLearningJourney.md head |
| 3 | Compose Samples | https://github.com/android/compose-samples | [FETCHED] | main | README; per-sample docs not fetched |
| 4 | Architecture Samples | https://github.com/android/architecture-samples | [FETCHED] | main | README; legacy branches not fetched |
| 5 | Sunflower | https://github.com/android/sunflower | [FETCHED] | main | README includes the archived/no-maintenance warning; views branch not fetched |
| 6 | Compose Multiplatform | https://github.com/JetBrains/compose-multiplatform | [FETCHED] | master | README; compatibility/versioning doc referenced but not fetched |
| 7 | kotlinx.coroutines | https://github.com/Kotlin/kotlinx.coroutines | [FETCHED] | master | README; core module README and API docs not fetched |
| 8 | Maestro | https://github.com/mobile-dev-inc/maestro | [FETCHED] | main | README; docs.maestro.dev not fetched |

Unavailable repos: none. All seven assigned repositories were fetched successfully, so
every repo has a full content section above and no section was skipped.

## 10. What was not verified

This section lists everything this file does NOT claim, so a later task can re-verify
instead of trusting silently.

Fetch-scope limitations (apply to every repo):

- Only README text (plus the two Now in Android extras) was fetched. Content below the
  truncated portion of each README, per-sample READMEs, wikis, changelogs, websites
  (developer.android.com, jb.gg, maestro.dev, cashapp.github.io, insert-koin.io,
  robolectric.org, square.github.io) and linked documents were NOT fetched in this pass.
- GitHub API metadata (star counts, fork counts, open issues, latest release tags,
  last-commit dates, license detection via API) was not captured because api.github.com
  returned HTTP 403. Any statement like "the repo has N stars" would be unverifiable
  and therefore absent from this file.
- The fetched branches are snapshots from 2026-12-07. Repositories move; re-fetch
  before quoting any fact in a deliverable.

Per-repo gaps:

- Now in Android: the full module tree is not enumerated in the fetched text; the
  README points to docs/ModularizationLearningJourney.md, which was not fetched.
  Specific module names beyond `app`, `app-nia-catalog`, and `benchmarks` were not
  verified. Version numbers of its dependencies were not captured.
- Compose Samples: each sample's own README, dependency versions, and the truncated
  "Updates" section were not fetched. The exact Compose/Kotlin version per sample is
  unknown from this fetch.
- Architecture Samples: legacy architecture branches (the "different architectural
  approaches") were not fetched; claims about main only. Exact gradle test task names
  were not verified against the build files (the body text hedges accordingly).
- Sunflower: docs/MigrationJourney.md and the wiki were not fetched; the historical
  library usage listed as "general knowledge context" in 5.2 was explicitly not
  verified from the fetched text.
- Compose Multiplatform: current stable/prerelease/dev version numbers were not
  captured; the compatibility-and-versioning document and tutorials were not fetched.
  iOS support maturity beyond the README's wording was not verified.
- kotlinx.coroutines: the per-module README (kotlinx-coroutines-core/README.md), the
  compatibility policy page, and API reference were not fetched. Statements about
  operator sets beyond the README's enumeration were not verified.
- Maestro: the documentation site, command reference (beyond the commands visible in
  the README example), and Maestro Cloud internals were not fetched. Feature parity
  details per platform are unknown beyond the README's claims.

Content-type boundary:

- All code in N.3 subsections was written for this file from standard public knowledge
  of the tools; it is illustrative and was not copied from repository sources.
- Anything marked "(general knowledge)" is standard public knowledge of a well-known
  tool and is deliberately not attributed to the repo.
- Anything not derivable from the fetch and not general knowledge was omitted or
  placed here.

Suggested refresh procedure for a future task:

1. Re-fetch each README (main or master) and the per-repo docs listed above.
2. Diff the fetched text against sections N.1 and N.2 of this file; move any drifted
   fact to a changelog note.
3. Re-run the verification steps in each N.6 against a live environment.
