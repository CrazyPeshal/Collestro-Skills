# Coroutines and Flow — Depth Reference

Collestro Android -- concurrency layer. This file is the deep reference on Kotlin coroutines and Flow: how scopes and Jobs form a hierarchy, how exceptions actually propagate, how cancellation cooperates (and how it silently fails), how dispatchers are chosen and limited, how cold and hot flows differ, and how `StateFlow` and `SharedFlow` policy decisions -- replay, buffer, conflation -- are made deliberately instead of by copy-paste. Forty-plus annotated good/bad pairs carry the patterns, and the decision tables compress the recurring choices into one glance.

It does not restate the layer around it: the short answers live in the FAQ's coroutines group (`../faq/android-faq.md`, Q27-Q37), the checkable contracts live in the rule catalog (`../rules/android-rule-catalog.md`, R-AND-23 to R-AND-32), the law-level reasoning lives in `../laws/android-architecture-laws.md`, and the screen-state composition that consumes these flows lives in the sibling reference [android-compose-ui-states.md](android-compose-ui-states.md). Where a pair here has a full six-part topic in the examples file, the pair cites it.

## Table of contents

- [1. What this file is](#1-what-this-file-is)
- [2. Scope anatomy: scopes, Jobs, parents, and children](#2-scope-anatomy-scopes-jobs-parents-and-children)
- [3. Structured concurrency in practice](#3-structured-concurrency-in-practice)
- [4. Exception hierarchy and propagation](#4-exception-hierarchy-and-propagation)
- [5. Cancellation: cooperation, interruption, and the pitfalls](#5-cancellation-cooperation-interruption-and-the-pitfalls)
- [6. Dispatchers: selection, limits, and immediacy](#6-dispatchers-selection-limits-and-immediacy)
- [7. Test dispatchers and virtual time](#7-test-dispatchers-and-virtual-time)
- [8. Flow fundamentals: cold, hot, and the builders](#8-flow-fundamentals-cold-hot-and-the-builders)
- [9. StateFlow and SharedFlow: policy decisions](#9-stateflow-and-sharedflow-policy-decisions)
- [10. Combining operators and the decision table](#10-combining-operators-and-the-decision-table)
- [11. Backpressure: buffer, conflate, collectLatest](#11-backpressure-buffer-conflate-collectlatest)
- [12. Retry and timeout patterns](#12-retry-and-timeout-patterns)
- [13. Testing flows: collectors and virtual time](#13-testing-flows-collectors-and-virtual-time)
- [14. Leak patterns: how Android scopes leak](#14-leak-patterns-how-android-scopes-leak)
- [15. Decision tables: the master index](#15-decision-tables-the-master-index)
- [16. Dispatcher selection deep-dive](#16-dispatcher-selection-deep-dive)
- [17. flatMap decision table with annotated examples](#17-flatmap-decision-table-with-annotated-examples)
- [18. SharedFlow replay and buffer: worked scenarios](#18-sharedflow-replay-and-buffer-worked-scenarios)
- [19. Leak-pattern gallery: five more bad/good pairs](#19-leak-pattern-gallery-five-more-badgood-pairs)
- [20. Testing flows with virtual time: worked examples](#20-testing-flows-with-virtual-time-worked-examples)
- [21. Migration notes: lifecycleScope, repeatOnLifecycle, and collectAsState](#21-migration-notes-lifecyclescope-repeatonlifecycle-and-collectasstate)
- [22. Snippet index and cross-references](#22-snippet-index-and-cross-references)

## 1. What this file is

### 1.1 The reading contract

Every pair in sections 2 through 14 has the same shape: a broken version that compiles and passes a casual manual test, a corrected version that changes as little as possible, and the named failure modes. The broken version is not a strawman -- it is code seen in real repositories, and it fails under rotation, backgrounding, a slow network, or a second concurrent event, which is exactly when manual testing stops.

| Artifact | Question it answers | Used when |
|---|---|---|
| This file | How do coroutines and Flow actually behave? | Designing, reviewing, or debugging concurrency |
| FAQ (Q27-Q37) | Short operational answers | Quick lookups during a task |
| Rules R-AND-23 to R-AND-32 | What must be true, and how do I verify it? | Gates and review citations |
| Laws | Why the rules exist | Disagreements and trade-offs |
| Examples file topics 5-6 | Full six-part walkthroughs of two central pairs | Onboarding and deep dives |

### 1.2 What is out of scope

- Library versions and migration steps: those live in `../sources/android-library-repos.md`; snippets here assume a current stable coroutines line without pinning versions.
- Compose-specific consumption (collectAsStateWithLifecycle, LaunchedEffect): the sibling reference [android-compose-ui-states.md](android-compose-ui-states.md) and examples topic 4 carry the UI side; this file carries the machinery underneath.
- Networking shape (Retrofit error mapping, token refresh): examples topic 7 and the FAQ networking group own that; this file supplies the cancellation and retry mechanics those patterns sit on.

### 1.3 A map of the whole subject, in one paragraph

A coroutine runs inside a scope; the scope holds a Job; Jobs form a tree where a parent waits for all children and one child's failure cancels the siblings. Structured concurrency means that tree mirrors call structure: work launched in a scope dies with the scope. Exceptions propagate up that tree unless a supervisor boundary stops them. Cancellation is cooperative: code must check, or run inside operators that check. Dispatchers decide which threads run the work and how many run at once. Flow is a cold asynchronous stream built on the same machinery; `StateFlow` and `SharedFlow` are the hot shapes for UI state and one-shot events. Every decision in this file descends from those seven sentences.

## 2. Scope anatomy: scopes, Jobs, parents, and children

A `CoroutineScope` is a small object with two duties: carry a `CoroutineContext` (dispatcher, exception handler, name) and own a root `Job`. Everything launched in the scope becomes a child of that root, and the scope's cancellation means "cancel the root, which cancels the tree". The anatomy questions are: who owns the scope, what is in its context, and is the root a plain Job or a SupervisorJob.

**Pair 2.1 -- owned scope with an explicit context versus ad-hoc scopes.**

Broken:

```kotlin
// PROBLEM: a scope is created per call, with no owner, no handler, no lifecycle
fun syncOrders() {
    CoroutineScope(Dispatchers.IO).launch {          // PROBLEM: nobody ever cancels this
        val orders = api.fetchOrders()
        db.insertAll(orders)                          // PROBLEM: survives the screen that started it
    }
}
```

Corrected:

```kotlin
// WHY: the owner is explicit, the context is explicit, the lifetime is explicit
class OrderSynchronizer(
    private val api: OrderApi,
    private val db: OrderDao,
    externalScope: CoroutineScope,                    // WHY: injected, app-scoped for this class
) {
    fun syncOrders() = externalScope.launch {         // WHY: dies when the app-level scope dies
        val orders = api.fetchOrders()
        db.insertAll(orders)
    }
}

// Provided at the graph root:
val appScope = CoroutineScope(SupervisorJob() + Dispatchers.IO + CoroutineName("app-scope"))
```

Why it matters: a scope nobody references is a leak with a timer on it -- the work runs to completion even when nothing wants it, and its failure crashes the process because a launch failure with no parent handler hits the default handler. R-AND-25 (owned scopes) and the examples file's topic 5 carry the full contract. The app-level scope shown above is one of the few legitimate hand-made scopes: it is created once, injected, and lives as long as the process.

**Pair 2.2 -- parent-child obligations: launch returns a Job you may need.**

Broken:

```kotlin
// PROBLEM: the Job is discarded; nothing tracks completion or failure timing
fun preload() {
    scope.launch { cache.warm() }
    scope.launch { images.prefetch() }
}   // PROBLEM: caller cannot await, cannot time, cannot observe failure
```

Corrected:

```kotlin
// WHY: join() exposes completion without exposing child internals
suspend fun preload() = coroutineScope {
    val cacheJob = launch { cache.warm() }
    val imageJob = launch { images.prefetch() }
    joinAll(cacheJob, imageJob)                       // WHY: caller suspends until both finish
}
```

Why it matters: structured concurrency's promise -- "the parent waits for children" -- only helps when the work actually hangs in the tree. A launch whose Job is discarded and whose scope outlives the caller is orphaned work wearing structured clothing. The rule of thumb: if a function's caller needs to know when the work finished, the function must either return the Job, suspend until it is done (`join`), or run it inside its own `coroutineScope` so completion is implicit.

**Pair 2.3 -- SupervisorJob: where child failure must not cancel siblings.**

Broken:

```kotlin
// PROBLEM: one failing feature's scope kills every feature's work
val appScope = CoroutineScope(Dispatchers.Default + CoroutineName("app"))
// launch A throws -> Job is cancelled -> launch B, C (unrelated) are cancelled too
```

Corrected:

```kotlin
// WHY: SupervisorJob makes children independent; a failure cancels only its own branch
val appScope = CoroutineScope(SupervisorJob() + Dispatchers.Default + CoroutineName("app"))
// launch A throws -> A is cancelled, B and C keep running
```

Why it matters: a plain Job makes every child failure fatal to the whole tree, which is correct *inside one logical operation* (two halves of one sync should die together) and wrong *across unrelated operations* (the analytics flush must not die because image prefetch failed). The placement rule: supervisor boundaries go at ownership boundaries -- one SupervisorJob for the app scope, one per screen's independent work streams, plain Jobs inside single operations. R-AND-26 states it as the must; the exceptions file's topic 5 demonstrates the viewModelScope variant. Note the trap: `supervisorScope` and a `SupervisorJob` stop propagation *downward into siblings*, not *upward into parents* -- section 4 maps the whole propagation table.

## 3. Structured concurrency in practice

Structured concurrency is the contract that work launched inside a scope finishes or fails inside that scope -- and that the scope's owner decides the lifetime. In practice the contract shows up in three decisions: run independent work in parallel with `async`, give long-lived workers their own injected scope rather than borrowing one, and never let `async` results escape unawaited.

**Pair 3.1 -- parallel async versus accidental sequential work.**

Broken:

```kotlin
// PROBLEM: sequential launches look parallel but run one at a time
suspend fun loadScreen() {
    launch { user = repo.fetchUser() }     // PROBLEM: launch inside coroutineScope is fine,
    launch { feed = repo.fetchFeed() }     //        but each awaits the next only by luck of
}                                          //        the dispatcher queue, and errors here
                                           //        cancel the sibling anyway
```

Corrected:

```kotlin
// WHY: async starts both immediately; awaitAll joins them with typed results
suspend fun loadScreen(): ScreenData = coroutineScope {
    val user = async { repo.fetchUser() }
    val feed = async { repo.fetchFeed() }
    ScreenData(user.await(), feed.await())  // WHY: explicit join point, explicit failure point
}
```

Why it matters: `launch` is for fire-and-track work; `async` is for work whose result joins other work. Two `async` blocks inside one `coroutineScope` run concurrently on the dispatcher's threads, and a failure in either cancels the scope -- which is the right behavior for two halves of one screen load. The sequential-launch broken version still *works* on an unconfined test dispatcher, which is why it survives code review and fails under profiling. Edge case: when one half is optional (feed failure should still show the user), split the scopes per section 4's supervisor patterns instead of widening this one.

**Pair 3.2 -- repositories own their scope; ViewModels do not lend theirs.**

Broken:

```kotlin
// PROBLEM: repository work hangs off the caller's viewModelScope
class SyncRepository(private val api: OrderApi) {
    fun startSync(scope: CoroutineScope) {          // PROBLEM: lifetime borrowed from the screen
        scope.launch { periodicSyncLoop() }         // PROBLEM: dies with rotation by accident,
    }                                               //        or lives forever by accident
}
```

Corrected:

```kotlin
// WHY: the repository declares its lifetime need; the graph supplies the matching scope
class SyncRepository(
    private val api: OrderApi,
    @ApplicationScope private val externalScope: CoroutineScope,   // WHY: lives with the app
) {
    fun startSync(): Job = externalScope.launch { periodicSyncLoop() }
    fun stopSync(job: Job) = job.cancel()          // WHY: the caller may still stop it explicitly
}

@Qualifier @Retention(AnnotationRetention.RUNTIME)
annotation class ApplicationScope
```

Why it matters: the scope a coroutine runs in *is* its lifetime decision, so borrowing a screen scope for app-length work (or the reverse) is a lifetime bug even when no crash occurs. R-AND-25's statement: long-lived work runs in an injected, app-scoped, supervisor-rooted scope; screen-scoped work runs in `viewModelScope`. The qualifier makes the injection intent visible at the call site. Edge case: a repository that only services short requests needs no scope of its own at all -- its suspend functions inherit the caller's context.

**Pair 3.3 -- async results must be awaited; unawaited async hides failures.**

Broken:

```kotlin
// PROBLEM: the async Job is dropped; its failure surfaces only as an unhandled exception
suspend fun refreshAll(repos: List<Repo>) {
    coroutineScope {
        repos.forEach { repo ->
            async { repo.refresh() }               // PROBLEM: result Job discarded
        }
    }   // coroutineScope DOES wait for children -- but a failing child cancels everything,
}       // and if this were in a wider supervisor scope the failure would be silent
```

Corrected:

```kotlin
// WHY: awaitAll joins every result and propagates the first failure deterministically
suspend fun refreshAll(repos: List<Repo>): List<RefreshResult> = coroutineScope {
    repos.map { repo -> async { repo.refresh() } }.awaitAll()
}
```

Why it matters: `async` without `await` is a launch with deferred exceptions -- inside a plain `coroutineScope` the deferred failure still cancels the scope (child failure propagates immediately), but under a supervisor the failure is stored in the `Deferred` and vanishes if nobody awaits. Either way, "fire async and walk away" is unreviewable: nobody can tell from the call site whether the result is joined. Edge case: when partial success is acceptable, wrap each `async` body in a `runCatching` that returns a typed result (section 4, pair 4.4), so `awaitAll` yields per-item outcomes instead of failing the batch.

## 4. Exception hierarchy and propagation

Coroutines have two exception flows. The *immediate* flow: a `launch` child fails, the failure travels to its parent Job, which cancels itself and its siblings, and the root handler decides what happens to the process. The *deferred* flow: an `async` child fails, the failure is stored in its `Deferred` and only surfaces at `await`. `CoroutineExceptionHandler` sits at the root of the immediate flow; `supervisorScope` and `SupervisorJob` shape where the immediate flow is allowed to travel. The pairs below walk the whole table.

**Pair 4.1 -- CoroutineExceptionHandler placement.**

Broken:

```kotlin
// PROBLEM: the handler is attached to a child launch, where it is never consulted
val handler = CoroutineExceptionHandler { _, e -> log(e) }
scope.launch(handler) {            // PROBLEM: child -- handler ignored by propagation rules
    throw IOException("sync failed")
}
```

Corrected:

```kotlin
// WHY: the handler belongs on the scope (root), where uncaught launch failures land
val handler = CoroutineExceptionHandler { _, e ->
    log(e)                          // WHY: last-resort logging, never recovery
}

val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO + handler)
scope.launch { throw IOException("sync failed") }   // -> handler invoked
```

Why it matters: `CoroutineExceptionHandler` is consulted only when the exception reaches a root job uncaught -- installing it on a child is a no-op that reads like protection. Its job is logging and crash-metrics, not recovery: recovery happens in the code that knows the operation. Edge case: handlers installed on `androidx.lifecycle`'s built-in scopes (viewModelScope) are impossible, which is one more reason screen-level code catches its own expected failures instead of relying on root handlers.

**Pair 4.2 -- coroutineScope versus supervisorScope in business logic.**

Broken:

```kotlin
// PROBLEM: one invalid section aborts the whole document build
suspend fun buildDocument(sections: List<Section>): Doc = coroutineScope {
    val parts = sections.map { s -> async { render(s) } }   // one throw cancels all renders
    Doc(parts.awaitAll())
}
```

Corrected:

```kotlin
// WHY: supervisorScope keeps siblings alive; each section carries its own outcome
suspend fun buildDocument(sections: List<Section>): Doc = supervisorScope {
    val parts = sections.map { s ->
        async {
            runCatching { render(s) }
                .getOrElse { RenderResult.Failed(s.id, it) }
        }
    }
    Doc(parts.awaitAll())           // WHY: every section returns a result, none cancels a sibling
}
```

Why it matters: the choice between `coroutineScope` and `supervisorScope` is the choice between "these operations are one transaction" and "these operations are independent". Document sections are independent; the two halves of one screen load (pair 3.1) are not. Edge case: inside `supervisorScope`, `async` failures no longer auto-propagate -- the `runCatching` per item is what keeps the outcome typed; dropping it reintroduces the silent-deferred problem of pair 3.3.

**Pair 4.3 -- catching around launch does not catch the launch's body.**

Broken:

```kotlin
// PROBLEM: try/catch wraps launch, not the work
viewModelScope.launch {
    try {
        launch { api.sync() }        // PROBLEM: this child's exception goes to the PARENT job,
    } catch (e: Exception) {         //            not to this catch block
        showError(e)                 // PROBLEM: never reached for sync()'s failure
    }
}
```

Corrected:

```kotlin
// WHY: catch inside the coroutine that can fail
viewModelScope.launch {
    try {
        api.sync()                   // WHY: the suspending call is in the try
    } catch (e: CancellationException) {
        throw e                      // WHY: never swallow cancellation (see pair 4.5)
    } catch (e: IOException) {
        showError(e)
    }
}
```

Why it matters: `try` catches exceptions thrown in the same coroutine's call stack. A child launched from inside the try throws into the *child's* stack, propagates to the parent Job structurally, and bypasses the enclosing catch. The rule: catch where the suspend call happens. Edge case: if the child's failure should not kill the parent, the child runs under `supervisorScope` or its own supervisor root, and the parent observes it via a `Job`'s completion rather than a catch.

**Pair 4.4 -- async failure is deferred; supervisorScope plus runCatching makes outcomes typed.**

Broken:

```kotlin
// PROBLEM: failures vanish because nothing awaits the deferreds
val deferreds = tasks.map { t -> scope.async { risky(t) } }   // supervisor-rooted scope
// ... later, no awaitAll anywhere
```

Corrected:

```kotlin
// WHY: every deferred is awaited and every failure becomes a value
suspend fun runAll(tasks: List<Task>): List<Result<Item>> = coroutineScope {
    tasks.map { t ->
        async {
            try {
                Result.success(risky(t))
            } catch (e: CancellationException) {
                throw e              // WHY: cancellation is not a business outcome
            } catch (e: Exception) {
                Result.failure(e)
            }
        }
    }.awaitAll()
}
```

Why it matters: under a supervisor, a stored deferred failure is invisible until `await` -- code that spawns async work and never awaits it has an error channel nobody reads. Making outcomes typed (`Result.success/failure` or a domain result) turns "did it work?" into a return value instead of a crash report. Edge case: `runCatching` also catches `CancellationException`, which is why the corrected version catches cancellation first and rethrows -- pair 4.5 is the whole story.

**Pair 4.5 -- never swallow CancellationException.**

Broken:

```kotlin
// PROBLEM: the catch swallows the cancellation signal; the coroutine refuses to stop
suspend fun load(): Data = try {
    api.fetch()
} catch (e: Exception) {             // PROBLEM: CancellationException is an Exception
    Data.fallback()                  // PROBLEM: cancelled coroutine keeps running
}
```

Corrected:

```kotlin
// WHY: cancellation rethrows; business exceptions map
suspend fun load(): Data = try {
    api.fetch()
} catch (e: CancellationException) {
    throw e                          // WHY: the scope asked us to stop; we stop
} catch (e: IOException) {
    Data.fallback()
}
```

Why it matters: `CancellationException` is the control signal of cooperative cancellation, not an error in the business sense. Swallowing it turns a cancelled coroutine into an immortal one -- it stops receiving cancellation checks on suspension points and keeps occupying threads and memory. The catch-first-rethrow pattern (or Kotlin 2.x's `runCatching` alternatives that skip cancellation) is a lint target: Detekt's `SwallowCancellation`-class rules and review citation R-AND-27 both look for it. Edge case: wrapping an API that throws wrapped exceptions (Retrofit's `CancellationException` wrapping history) -- unwrap at the mapping boundary so cancellation stays recognizable, as examples topic 7 shows for the Retrofit result mapping.

## 5. Cancellation: cooperation, interruption, and the pitfalls

Cancellation in coroutines is cooperative by design: `cancel()` sets a flag and wakes every suspension point, but running code stops only where the library checks -- every `suspend` function in `kotlinx.coroutines` does, plain loops do not. The practical rules: check between units of work (`ensureActive`, `isActive`), hand blocking calls to `runInterruptible`, protect cleanup with `NonCancellable`, and rethrow the signal you catch.

**Pair 5.1 -- ensureActive in long loops versus a loop that cannot stop.**

Broken:

```kotlin
// PROBLEM: CPU-bound loop never suspends, never checks -- cancel() does nothing
suspend fun crunch(dataset: DataSet): Stats {
    var acc = 0L
    dataset.rows.forEach { row ->
        acc += transform(row)          // PROBLEM: pure CPU, no suspension point
    }
    return Stats(acc)
}
```

Corrected:

```kotlin
// WHY: explicit cooperation at chunk boundaries
suspend fun crunch(dataset: DataSet): Stats {
    var acc = 0L
    dataset.chunks(BULK).forEach { chunk ->
        ensureActive()                 // WHY: throws CancellationException promptly on cancel
        chunk.forEach { acc += transform(it) }
    }
    return Stats(acc)
}
```

Why it matters: cancellation is a request until the code cooperates; a tight CPU loop ignores the request indefinitely, which shows up as a screen that keeps burning battery after the user left it. `ensureActive()` throws the cancellation exception at a chosen boundary; `isActive` reads the state when the code prefers branching to throwing. R-AND-27 (cooperative cancellation) is the rule; the check cadence is a judgment call -- between rows is overkill, between chunks is right. Edge case: `yield()` both checks and offers the dispatcher a chance to run other work -- use it when the loop should also be polite, not merely stoppable.

**Pair 5.2 -- runInterruptible for blocking calls versus an IO call that ignores cancel.**

Broken:

```kotlin
// PROBLEM: blocking socket read cannot be cancelled by coroutine machinery
suspend fun pollService(): Response = withContext(Dispatchers.IO) {
    legacySocket.read()                // PROBLEM: blocks the thread; cancel() waits forever
}
```

Corrected:

```kotlin
// WHY: runInterruptible maps thread interruption into coroutine cancellation
suspend fun pollService(): Response = withContext(Dispatchers.IO) {
    runInterruptible { legacySocket.read() }   // WHY: cancel() interrupts the thread,
}                                              //      the read aborts, the coroutine stops
```

Why it matters: most `kotlinx.coroutines` machinery cooperates through suspension, but a blocking JDBC call, a legacy socket, or a filesystem lock suspends nothing and hears nothing. `runInterruptible` bridges the two worlds: cancellation interrupts the thread, and if the blocked call responds to interruption (most IO primitives do), the coroutine finishes promptly. Edge case: code that catches `InterruptedException` and keeps running defeats the bridge -- the same rethrow discipline as pair 4.5 applies at the Java layer.

**Pair 5.3 -- NonCancellable cleanup versus cleanup that silently never runs.**

Broken:

```kotlin
// PROBLEM: cleanup suspends into a cancelled context and throws before finishing
try {
    stream = files.open(tempFile)
    stream.writeAll(payload)
} finally {
    stream.use { it.flushAndClose() }   // PROBLEM: cancelled coroutine -> suspend inside
}                                       //            finally throws immediately
```

Corrected:

```kotlin
// WHY: cleanup runs in a NonCancellable context; it cannot be interrupted mid-way
try {
    stream = files.open(tempFile)
    stream.writeAll(payload)
} finally {
    withContext(NonCancellable) {
        stream.use { it.flushAndClose() }
    }
}
```

Why it matters: a cancelled coroutine's suspension points throw immediately -- including the ones inside `finally` -- so cleanup that suspends gets a `CancellationException` before it completes, leaving half-flushed files, unclosed resources, and locks held forever. `NonCancellable` is the escape hatch: it makes the cleanup block immune to the cancellation it is responding to. Edge case: keep the `NonCancellable` block short and non-suspending where possible; `close()` calls that never suspend do not need it, and wrapping everything in it hides genuine suspension points from review.

**Pair 5.4 -- withTimeout and the exception it throws.**

Broken:

```kotlin
// PROBLEM: TimeoutCancellationException is a CancellationException -- it is caught, swallowed,
// and the surrounding coroutine (already cancelled by the timeout) misbehaves
suspend fun loadProfile(): Profile = try {
    withTimeout(3_000) { api.profile() }
} catch (e: Exception) {
    Profile.cached()                   // PROBLEM: catches TimeoutCancellationException AND
}                                      //            any outer cancellation in the same net
```

Corrected:

```kotlin
// WHY: the timeout type is caught specifically; cancellation rethrows
suspend fun loadProfile(): Profile = try {
    withTimeout(3_000) { api.profile() }
} catch (e: TimeoutCancellationException) {
    Profile.cached()                   // WHY: only the timeout maps to a fallback
} catch (e: CancellationException) {
    throw e                            // WHY: outer cancellation still cancels
} catch (e: IOException) {
    Profile.cached()
}
```

Why it matters: `withTimeout` cancels the block by throwing `TimeoutCancellationException`, which is a subclass of `CancellationException` -- a broad `catch (e: Exception)` both handles the timeout and swallows real cancellations, merging two very different situations into one fallback path. Catch the timeout type specifically when timeout means fallback, and rethrow plain cancellation. Edge case: `withTimeoutOrNull` returns null on timeout instead of throwing -- preferred at call sites where "no value in time" is a normal outcome rather than an exceptional one; it also cannot be confused with outer cancellation because it only swallows its own timeout.

**Pair 5.5 -- cancel a stored Job, not a borrowed one.**

Broken:

```kotlin
// PROBLEM: the screen cancels the ViewModel's whole scope to stop one stream
class PlayerViewModel : ViewModel() {
    private val streamJob = viewModelScope.launch { ticker() }

    fun stopTicker() {
        viewModelScope.cancel()        // PROBLEM: kills every job in the scope, silently
    }                                  //            and breaks further launches on this scope
}
```

Corrected:

```kotlin
// WHY: the specific job is cancelled; the scope stays healthy for the rest
class PlayerViewModel : ViewModel() {
    private var streamJob: Job? = null

    fun startTicker() {
        streamJob?.cancel()            // WHY: restart-safe; previous run stops first
        streamJob = viewModelScope.launch { ticker() }
    }

    fun stopTicker() {
        streamJob?.cancel()            // WHY: one job, not the scope
        streamJob = null
    }
}
```

Why it matters: `cancel()` on a scope cancels the root job -- every child dies, further launches on that scope are ignored, and the failure looks like "my second click does nothing". Unit-of-work cancellation goes through the returned `Job`. R-AND-28's verification greps for `Scope.cancel()` outside lifecycle owners on purpose. Edge case: cancelling a Job that already completed is a no-op, so the restart-safe `cancel-then-launch` shape above needs no liveness check.

## 6. Dispatchers: selection, limits, and immediacy

Dispatchers decide where work runs and how much runs at once. `Dispatchers.Main` is the UI thread; `Main.immediate` is the same thread without the trailing post (safe from within an already-running main block); `Default` is the CPU pool sized to core count; `IO` is the elastic pool for blocking work, capped at 64 threads by default. The selection is a table, the limits are real, and the immediacy distinction fixes a class of double-frame bugs.

| Work | Dispatcher | Why |
|---|---|---|
| UI state writes, Compose reads | Main / Main.immediate | UI thread; immediate avoids an extra frame on hot paths |
| JSON, parsing, diffing, image transforms | Default | CPU-bound; core-count parallelism, no thread thrash |
| Retrofit/Room/OkHttp calls | Their own (Room/Retrofit manage it) | The library blocks internally and dispatches back |
| Legacy blocking IO, file copy, JDBC | IO | Elastic pool for code that blocks a thread |
| Single-flight background loops | IO.limitedParallelism(1) | Serializes without a mutex; see pair 6.2 |

**Pair 6.1 -- withContext for the blocking call versus calling it on Main.**

Broken:

```kotlin
// PROBLEM: blocking file IO on the main thread -- jank first, ANR second
fun exportData() {
    viewModelScope.launch {
        val json = buildJson(state.value)        // CPU work, fine on Default
        files.writeSync(exportPath, json)        // PROBLEM: blocks main for the write
        _done.value = true
    }
}
```

Corrected:

```kotlin
// WHY: each stage runs on the dispatcher shaped for it
fun exportData() {
    viewModelScope.launch {
        val json = withContext(Dispatchers.Default) { buildJson(state.value) }
        withContext(Dispatchers.IO) { files.writeSync(exportPath, json) }
        _done.value = true                       // WHY: back on the caller's (main) context
    }
}
```

Why it matters: `withContext` is the inline thread hop -- it suspends the current coroutine, runs the block on the target dispatcher, and resumes on the caller's dispatcher, so the surrounding code stays main-shaped and only the blocking middle hops. The anti-pattern "make everything IO" costs context switches on CPU work; the anti-pattern "it's only a small write" costs a dropped frame today and an ANR under load. Edge case: Room and Retrofit already dispatch their blocking work internally and expose suspend functions -- wrapping them in another `withContext(IO)` is noise, not safety.

**Pair 6.2 -- IO's 64-thread limit and limitedParallelism.**

Broken:

```kotlin
// PROBLEM: 500 queued syncs flood Dispatchers.IO; the 64-thread cap queues everything else
fun syncAll(users: List<User>) {
    users.forEach { user ->
        appScope.launch(Dispatchers.IO) { sync(user) }   // PROBLEM: unbounded fan-out
    }
}
```

Corrected:

```kotlin
// WHY: a limited view of IO caps concurrency for this feature; others keep their threads
private val syncDispatcher = Dispatchers.IO.limitedParallelism(8)

fun syncAll(users: List<User>) = appScope.launch {
    users.forEach { user ->
        launch(syncDispatcher) { sync(user) }    // WHY: at most 8 concurrent syncs
    }
}
```

Why it matters: `Dispatchers.IO` is shared infrastructure with a default cap of 64 threads; a feature that floods it starves every other feature's IO work (the classic symptom: unrelated image uploads stall because a batch sync swallowed the pool). `limitedParallelism` is not a new pool -- it is a view over the same pool with a concurrency cap, so the feature queues locally instead of starving neighbors. Edge case: `limitedParallelism(1)` is the idiomatic single-flight worker -- it serializes a feature's work without hand-rolled mutexes, and the section 15 table lists it as the answer to "how do I make this loop one-at-a-time".

**Pair 6.3 -- Main.immediate on hot paths versus a frame of delay.**

Broken:

```kotlin
// PROBLEM: LaunchedEffect writes state via Main (posted) -- one extra frame before UI reacts
suspend fun onEvent(e: Event) = withContext(Dispatchers.Main) {
    _uiState.value = reduce(_uiState.value, e)    // PROBLEM: the write lands next frame
}
```

Corrected:

```kotlin
// WHY: immediate dispatches inline when already on main -- no trailing post
suspend fun onEvent(e: Event) = withContext(Dispatchers.Main.immediate) {
    _uiState.value = reduce(_uiState.value, e)    // WHY: lands within the current frame
}
```

Why it matters: `Dispatchers.Main` queues the block onto the main thread's message loop even when the caller is already on main; `Main.immediate` runs inline in that case and queues only when off-main. The visible difference is a dropped-frame delay on event handling and state writes that lag their triggers by one frame. Edge case: the viewModelScope family (and `setStateIn(WhileSubscribed)` collectors) already run `Main.immediate` -- this pair matters for hand-rolled `withContext` hops and custom scope builders where the default was written explicitly.

**Pair 6.4 -- dispatcher injection versus hard-coded dispatchers in tested code.**

Broken:

```kotlin
// PROBLEM: the class chooses dispatchers internally; tests cannot control threading
class ReportGenerator {
    suspend fun generate(): File = withContext(Dispatchers.IO) {   // PROBLEM: hard-wired
        computeAndWrite()
    }
}
```

Corrected:

```kotlin
// WHY: dispatchers arrive through the constructor; production wiring, test wiring
class ReportGenerator(
    private val io: CoroutineDispatcher = Dispatchers.IO,
) {
    suspend fun generate(): File = withContext(io) {
        computeAndWrite()
    }
}
```

Why it matters: a hard-coded dispatcher makes the class untestable on virtual time (section 7) and unmovable in refactors; the constructor default keeps production behavior while letting tests inject a `StandardTestDispatcher`. This is R-AND-23's testability clause. Edge case: injection is for *classes that do the work*; one-off composables and effects that merely hop threads (`withContext(Dispatchers.IO)`) in presentation glue do not need constructor plumbing -- the boundary is business logic, not every call site.

## 7. Test dispatchers and virtual time

The test machinery replaces the dispatcher and the clock. `StandardTestDispatcher` queues coroutines without running them until the test advances; `UnconfinedTestDispatcher` runs eagerly until the first suspension; `runTest` provides virtual time so `delay(60_000)` completes instantly under `advanceTimeBy`. Together they make concurrency deterministic: a flaky test is a bug in the test's threading model, not a bad luck day.

**Pair 7.1 -- runTest with an injected test dispatcher versus sleeping in tests.**

Broken:

```kotlin
// PROBLEM: Thread.sleep couples the test to wall-clock speed and real dispatchers
@Test
fun `reload emits loaded`() = runBlocking {
    val vm = ReloadViewModel(FakeRepo())            // PROBLEM: real dispatchers inside
    vm.reload()
    Thread.sleep(300)                               // PROBLEM: slow CI, flaky everywhere
    assertEquals(Loaded, vm.state.value)
}
```

Corrected:

```kotlin
// WHY: virtual dispatcher + virtual time; the test is deterministic and fast
@Test
fun `reload emits loaded`() = runTest {
    val dispatcher = StandardTestDispatcher(testScheduler)
    val vm = ReloadViewModel(FakeRepo(), io = dispatcher)
    vm.reload()
    advanceUntilIdle()                              // WHY: runs every queued task to completion
    assertEquals(Loaded, vm.state.value)
}
```

Why it matters: `Thread.sleep` tests two things at once -- the code and the CI machine's mood -- and both flake. The test dispatcher queue is deterministic: `advanceUntilIdle()` runs queued coroutines until none remain, and `testScheduler` advances virtual time so any `delay` in the path completes without waiting. R-AND-49's JVM-first rule is enforceable precisely because of this machinery. Edge case: code that reads real wall-clock time (`System.currentTimeMillis` inside the loop) defeats virtual time; inject a `TimeSource` or a clock like a dispatcher.

**Pair 7.2 -- StandardTestDispatcher versus UnconfinedTestDispatcher.**

Broken:

```kotlin
// PROBLEM: Unconfined chosen by default; init-order bugs appear that never happen in prod
@Test
fun `init loads`() = runTest {
    val vm = ReloadViewModel(FakeRepo(), io = UnconfinedTestDispatcher(testScheduler))
    // PROBLEM: vm's init coroutine ran eagerly on this thread, mid-constructor calls,
    //          and its first suspension hopped to whatever resumes it
}
```

Corrected:

```kotlin
// WHY: Standard is the default shape -- queued, ordered, advanced explicitly
@Test
fun `init loads`() = runTest {
    val dispatcher = StandardTestDispatcher(testScheduler)
    val vm = ReloadViewModel(FakeRepo(), io = dispatcher)
    advanceUntilIdle()
    assertEquals(Loaded, vm.state.value)            // WHY: deterministic after the advance
}
```

Why it matters: `StandardTestDispatcher` mirrors production semantics (queued on the dispatcher, run when the scheduler advances); `UnconfinedTestDispatcher` runs each coroutine eagerly until its first suspension, which is fast but changes when side effects happen -- constructors that launch work behave differently under the two. Default to Standard; reach for Unconfined when a specific test needs eager execution and the eager-first-resume behavior is part of what is being asserted. Edge case: `runTest` already installs an `UnconfinedTestDispatcher` for the *test body itself* on some versions -- inject dispatchers into the code under test explicitly, never rely on ambient defaults across this boundary.

## 8. Flow fundamentals: cold, hot, and the builders

A `Flow` is an asynchronous sequence. Cold flows (`flow { }`, `flowOf`, operators on other flows) run their builder per collector: two collectors mean two executions. Hot flows (`StateFlow`, `SharedFlow`) run independently of collectors and share one upstream among all of them. Almost every "why did my flow collect twice?" or "why does my network call happen twice?" question is a cold-flow question, and almost every "why did my screen miss that event?" is a hot-flow question.

**Pair 8.1 -- cold flows re-execute per collector; the repository function returns a flow.**

Broken:

```kotlin
// PROBLEM: the side effect lives in the builder -- two collectors trigger two syncs
fun observeAndSync(): Flow<List<Order>> = flow {
    syncClient.sync()                               // PROBLEM: runs once per collector
    emitAll(dao.observeAll())
}
// Screen A collects, Screen B collects -> sync() ran twice
```

Corrected:

```kotlin
// WHY: pure observation in the builder; side effects are explicit and shared upstream
val orders: Flow<List<Order>> = flow {
    emitAll(dao.observeAll())
}.stateIn(appScope, SharingStarted.Eagerly, emptyList())   // WHY: one upstream for all

suspend fun refreshNow() = syncClient.sync()        // WHY: called where refresh is meant
```

Why it matters: a cold flow's builder is its body -- side effects in the body are side effects per collector, which is invisible at the call site and wrong whenever the work is expensive or global. Observation belongs in flows; commands belong in suspend functions; sharing belongs to `stateIn`/`shareIn` (pair 8.3). Edge case: per-collector work is sometimes exactly right (a flow that opens its own subscription per collector) -- the discipline is that the builder does it *deliberately*, documented at the builder, not by accident inside a query chain.

**Pair 8.2 -- callbackFlow wraps async APIs with awaitClose.**

Broken:

```kotlin
// PROBLEM: no awaitClose -- the listener leaks and the collector never sees completion
fun observeConnectivity(): Flow<Boolean> = callbackFlow {
    cm.registerNetworkCallback(request, callback)
    // PROBLEM: nothing unregisters; callbackFlow warns and hangs on close
}
```

Corrected:

```kotlin
// WHY: registration and unregistration are symmetric; trySend replaces blocking sends
fun observeConnectivity(): Flow<Boolean> = callbackFlow {
    val callback = object : ConnectivityManager.NetworkCallback() {
        override fun onAvailable(network: Network) { trySend(true) }
        override fun onLost(network: Network) { trySend(false) }
    }
    cm.registerNetworkCallback(request, callback)
    awaitClose { cm.unregisterNetworkCallback(callback) }   // WHY: runs on close or cancel
}
```

Why it matters: `callbackFlow` (and `channelFlow`) bridge push-style APIs into Flow; the contract is symmetry -- everything registered in the builder is unregistered in `awaitClose`, which runs when the collector cancels or the flow closes. Without it, every collect leaves a listener registered forever, the callback keeps calling `trySend` into a closed channel, and the leak shows up as the screen reacting to events after it left. Edge case: `trySend` (non-suspending) is correct inside callbacks, which run on foreign threads; `send` (suspending) is correct inside coroutines you own -- mixing them up either drops values or blocks a foreign thread.

**Pair 8.3 -- shareIn/stateIn turn cold into hot once, deliberately.**

Broken:

```kotlin
// PROBLEM: each screen collects the same cold chain -> Room re-queries per screen,
// and mapping work doubles
class FeedRepository(private val dao: FeedDao) {
    fun feed(): Flow<List<Post>> = dao.observeAll().map { it.toDomain() }
}
```

Corrected:

```kotlin
// WHY: one upstream execution shared by every collector, started with the first subscriber
class FeedRepository(private val dao: FeedDao) {
    val feed: Flow<List<Post>> = dao.observeAll()
        .map { it.toDomain() }
        .shareIn(appScope, SharingStarted.WhileSubscribed(5_000), replay = 1)
}
```

Why it matters: `shareIn` (and `stateIn` for state-shaped flows, section 9) moves the cold-to-hot boundary to a place someone decided: the repository owns one upstream, screens share it, and `WhileSubscribed(5_000)` stops the upstream five seconds after the last collector leaves -- rotation survives without re-querying, and a truly backgrounded app stops observing. Edge case: sharing is not free -- the upstream runs even when a collector "would have" arrived, replayed values are stale by definition, and the sharing scope must be the app scope, not a screen scope, or the shared flow dies with the screen.

## 9. StateFlow and SharedFlow: policy decisions

`StateFlow` holds state: one value always present, conflated by design, new collectors get the current value immediately. `SharedFlow` carries events: zero or more values, optionally replayed, optionally buffered. Choosing between them -- and choosing replay, buffer, and conflation -- is a policy decision with four questions: is it state or an event, who must see it, how stale may it be, and what happens to a slow collector.

**Pair 9.1 -- stateIn with WhileSubscribed for screen state.**

Broken:

```kotlin
// PROBLEM: Eagerly keeps the upstream running forever; the screen's queries never stop
val uiState: StateFlow<ProfileUi> =
    repo.observeProfile(id)
        .map { ProfileUi.Ready(it) }
        .stateIn(viewModelScope, SharingStarted.Eagerly, ProfileUi.Loading)
```

Corrected:

```kotlin
// WHY: upstream runs while subscribed, survives rotation, stops when truly backgrounded
val uiState: StateFlow<ProfileUi> =
    repo.observeProfile(id)
        .map { it.toUi() }
        .stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5_000),
            initialValue = ProfileUi.Loading,
        )
```

Why it matters: `WhileSubscribed(5_000)` is the policy that answers three lifecycle questions at once: the upstream starts when the UI starts collecting, survives rotation (the five-second timeout rides out the configuration-change gap), and stops when the app backgrounds so Room observers and network flows stop burning resources. `Eagerly` is the version that keeps observing a screen nobody is looking at. Edge case: use `Lazily` when the upstream should run once started and never stop (a cheap, self-owned subscription), and use a longer timeout when a screen has collectors that legitimately pause for longer than five seconds.

**Pair 9.2 -- one-shot events: SharedFlow with replay 0, or channel-backed events.**

Broken:

```kotlin
// PROBLEM: the event lives in StateFlow -- rotation re-delivers "show toast" forever
private val _snackbar = MutableStateFlow<String?>(null)
val snackbar = _snackbar.asStateFlow()
fun saved() { _snackbar.value = "Saved" }        // PROBLEM: re-shown on every recollect
```

Corrected:

```kotlin
// WHY: replay 0 means new collectors get nothing; the event belongs to its moment
private val _snackbar = MutableSharedFlow<String>(replay = 0, extraBufferCapacity = 1)
val snackbar = _snackbar.asSharedFlow()
fun saved() { _snackbar.tryEmit("Saved") }

// collected under repeatOnLifecycle so an unsubscribed screen never loses it silently
```

Why it matters: state and events have opposite replay needs. State must re-deliver to a new collector (that is what state is); an event must not (the user already saw the toast). `replay = 0` SharedFlow delivers only to collectors present at emit time -- which pushes the second question: what if nobody is subscribed? For events that must not be lost (navigation, undo prompts), the channel-backed pattern from the FAQ and the Compose reference is the answer; `SharedFlow` replay 0 is for events that may be dropped with the screen. Edge case: `replay = 1` on SharedFlow is for "last event wins" flows (a refresh tick) and is not a fix for event loss -- it just delays it by one screen.

**Pair 9.3 -- buffer and conflation for fast emitters.**

Broken:

```kotlin
// PROBLEM: no buffer, no suspension context -- tryEmit drops values silently on overflow
private val _events = MutableSharedFlow<Int>(replay = 0)   // default buffer 0
fun tick(n: Int) { _events.tryEmit(n) }     // PROBLEM: returns false when nobody is
}                                           //            subscribed and the value is lost
```

Corrected:

```kotlin
// WHY: the policy names what happens to bursts: bounded buffer, then conflation
private val _events = MutableSharedFlow<Int>(
    replay = 0,
    extraBufferCapacity = 16,               // WHY: ride out short bursts
    onBufferOverflow = BufferOverflow.DROP_OLDEST,   // WHY: newest wins, documented
)
fun tick(n: Int) { _events.tryEmit(n) }     // WHY: never fails with the buffer above
```

Why it matters: `SharedFlow` without buffer capacity drops emissions when no collector is suspended ready to receive (or suspends the emitter, if the emitter uses `emit` instead of `tryEmit`). The policy decision is explicit: how big is the burst you tolerate, and what is dropped when it overflows -- newest (`DROP_OLDEST`), oldest (`DROP_LATEST`), or nothing (suspend the emitter via `emit`). Edge case: `StateFlow` needs none of this thinking -- it is conflated by design and always holds the latest value; the buffer question only exists for event flows.

**Pair 9.4 -- expose immutable flows; mutations behind named methods.**

Broken:

```kotlin
// PROBLEM: the Mutable flow leaks; any layer can write "state" from outside
class ProfileViewModel {
    val uiState = MutableStateFlow(ProfileUi.Loading)   // PROBLEM: public and mutable
}
// elsewhere: vm.uiState.value = ProfileUi.Ready(fake)  // PROBLEM: state from nowhere
```

Corrected:

```kotlin
// WHY: reads are a StateFlow; writes are methods with named intent
class ProfileViewModel(private val repo: ProfileRepository) : ViewModel() {
    private val _uiState = MutableStateFlow(ProfileUi.Loading)
    val uiState: StateFlow<ProfileUi> = _uiState.asStateFlow()   // WHY: read-only view

    fun onRetry() {
        viewModelScope.launch { _uiState.value = repo.reload().toUi() }
    }
}
```

Why it matters: unidirectional data flow is enforceable by type -- `asStateFlow()`/`asSharedFlow()` return read-only views, and the type system rejects writes from outside the owner. A public `MutableStateFlow` is a global variable with extra steps: writes from any layer make state untraceable and tests flaky. R-AND-30's verification greps for `MutableStateFlow` in public signatures. Edge case: two ViewModels that genuinely share state share it through the repository's flow (FAQ Q5), not by passing one mutable object around.

## 10. Combining operators and the decision table

The combining family answers "how do several streams become one screen state?" The four load-bearing members: `combine` (latest of each, re-emit on any), `zip` (pairwise, waits for both), `flatMapLatest` (cancel the previous inner on a new outer), and its siblings `flatMapConcat` (sequential) and `flatMapMerge` (concurrent, unordered). The decision is about ordering, cancellation, and concurrency -- not aesthetics.

| Need | Operator | Ordering | Concurrency | Previous inner |
|---|---|---|---|---|
| Latest of each stream | combine | Any (re-emit on each) | All upstreams active | n/a |
| Pairwise aligned | zip | In lockstep | Waits for both | n/a |
| Newest query wins | flatMapLatest | Latest only | One inner at a time | Cancelled |
| Preserve request order | flatMapConcat | Sequential | One inner at a time | Completes first |
| All results, unordered | flatMapMerge | Arrival order | Many inner | Kept running |

**Pair 10.1 -- combine for screen state from several sources.**

Broken:

```kotlin
// PROBLEM: chained collects and manual reassembly -- two emitters race, state interleaves
fun screenState(): Flow<Ui> = flow {
    var user: User? = null
    var settings: Settings? = null
    launch {
        repo.user().collect { user = it; emit(Ui(user, settings)) }  // PROBLEM: null settings
    }
    launch {
        repo.settings().collect { settings = it; emit(Ui(user, settings)) }
    }
}
```

Corrected:

```kotlin
// WHY: combine re-emits with the latest of every source; the pair is always coherent
val screenState: Flow<Ui> = combine(repo.user(), repo.settings()) { user, settings ->
    Ui(user, settings)
}
```

Why it matters: `combine` subscribes to all sources, keeps the latest of each, and emits whenever any changes -- the closure always sees a coherent snapshot, which the hand-rolled two-variable version races to produce and usually fails at first emission (both nulls). Three and more sources have overloads; beyond ~5, group sources into intermediate data classes rather than fighting the arity. Edge case: `combine` waits for every source's first value before the first emission -- a source that never emits (an empty DB query flow still emits `emptyList()`, but a broken upstream might not) blocks the screen; pair it with timeouts or defaults at the source.

**Pair 10.2 -- flatMapLatest for search-as-you-type.**

Broken:

```kotlin
// PROBLEM: flatMapMerge runs every keystroke's query concurrently; stale results arrive late
// and overwrite fresher ones (out-of-order completion)
val results = query
    .flatMapMerge { q -> repo.search(q) }     // PROBLEM: race between old and new queries
```

Corrected:

```kotlin
// WHY: latest query cancels the previous inner; results always belong to the newest input
val results = query
    .debounce(300)
    .distinctUntilChanged()
    .flatMapLatest { q -> repo.search(q) }
```

Why it matters: search wants exactly one inner flow -- the newest query's -- and the previous one cancelled, because a slower old query finishing after a newer one produces UI that contradicts the input. `flatMapLatest` encodes "newest wins" structurally; `debounce` and `distinctUntilChanged` reduce the query count so cancellation is rare rather than constant. Edge case: when the previous request must *complete* (it is a mutation, not a read), `flatMapLatest` is wrong -- cancelling a POST mid-flight is its own bug; use `flatMapConcat` for ordered mutations or queue explicitly.

**Pair 10.3 -- flatMapConcat and flatMapMerge: order versus throughput.**

Broken:

```kotlin
// PROBLEM: concat for 50 independent lookups -- total time is the sum, all sequential
suspend fun loadAuthors(ids: List<Id>): List<Author> = flow {
    for (id in ids) { emitAll(repo.author(id)) }
}.toList()
```

Corrected:

```kotlin
// WHY: merge runs lookups concurrently and preserves results by reshaping, not by chance
suspend fun loadAuthors(ids: List<Id>): List<Author> = coroutineScope {
    ids.map { id -> async { repo.authorOnce(id) } }.awaitAll()
}
```

Why it matters: `flatMapConcat` is for ordered dependency chains (step 2 needs step 1's output); `flatMapMerge` is for independent fan-out where arrival order is acceptable; plain `async` plus `awaitAll` is the shape when the results must come back *in input order* -- `awaitAll` guarantees positional results, while `flatMapMerge` interleaves as they finish. The failure mode of the broken version is latency (50 sequential round trips), and the failure mode of the naive fix (`flatMapMerge` where order matters) is scrambled UI. Edge case: fan-out size belongs to `limitedParallelism` (pair 6.2) or an explicit chunking -- 500 concurrent inner flows is a self-inflicted IO starvation.

**Pair 10.4 -- zip is pairwise alignment, not "combine latest".**

Broken:

```kotlin
// PROBLEM: zip waits for pairs -- a slower ticker starves the screen entirely
val ui = combineLatestWannabe = ticks.zip(updates) { t, u -> Ui(t, u) }
// ticks emits every 10s; updates every 1s -> ui emits every 10s, updates queue behind
```

Corrected:

```kotlin
// WHY: combine emits on any source; zip is for genuinely paired production
val ui = combine(ticks, updates) { t, u -> Ui(t, u) }

// zip is right when items correspond 1:1 (e.g., matching uploads to their receipts):
val receipts = requests.zip(acks) { req, ack -> Receipt(req, ack) }
```

Why it matters: `zip` pairs the n-th item of one flow with the n-th of another and waits for both -- the right tool when two streams produce *corresponding* items (request/ack, question/answer), the wrong tool when they are independent rates of the same state. The broken version looks like a combine until one source slows down, then the whole screen stalls behind the slow producer. Edge case: `zip` completes when either side completes -- an upstream that finishes early silently truncates the output; if both must always run, the contract lives at the sources, not in the operator.

## 11. Backpressure: buffer, conflate, collectLatest

When an emitter outruns its collector, someone must wait, drop, or cancel. Flow's answer is three operators with three philosophies: `buffer` queues values for a fast-ish collector to catch up; `conflate` keeps only the newest and drops the middle; `collectLatest` cancels the in-flight handling of the previous value and starts the newest. Choosing is a product decision about which values are skippable.

| Operator | Slow collector behavior | Values skipped | Use when |
|---|---|---|---|
| (none) | Emitter suspends at emit | None | Correctness over throughput |
| buffer(n) | Emitter queues up to n, then suspends | None (until full) | Bursts, all values required |
| conflate() | Emitter never suspends | All but newest | State-like streams |
| collectLatest | Previous handler cancelled | Handler time | UI reactions to rapid updates |

**Pair 11.1 -- buffer for bursty-but-complete streams.**

Broken:

```kotlin
// PROBLEM: producer's emit suspends on every value; the pipeline runs at collector speed
val frames: Flow<Frame> = camera.stream()
frames.collect { frame -> encoder.write(frame) }   // PROBLEM: camera stalls waiting on encoder
```

Corrected:

```kotlin
// WHY: a bounded buffer decouples the producer; overflow still suspends, not drops
val frames: Flow<Frame> = camera.stream()
frames
    .buffer(capacity = 8)                          // WHY: ride out encoder hiccups
    .collect { frame -> encoder.write(frame) }
```

Why it matters: without a buffer, the producer suspends at each `emit` until the collector takes the value -- which is correct when every value is mandatory and unacceptable when the producer is something physical (camera, sensor, socket) that should not stall. A bounded buffer rides out jitter and *still* applies backpressure when full, so the guarantee is "never drop, may pause" rather than "never pause, may drop". Edge case: `buffer(Channel.UNLIMITED)` removes the pause but moves the memory risk to the queue -- unbounded queues under a slow collector are an OOM with extra steps; keep the capacity honest.

**Pair 11.2 -- conflate for state-shaped streams where newest is enough.**

Broken:

```kotlin
// PROBLEM: every position processed in order -- the map lags seconds behind the phone
val positions: Flow<LatLng> = gps.updates()
positions.collect { p -> renderOnMap(p) }          // PROBLEM: renders stale trail of points
```

Corrected:

```kotlin
// WHY: only the latest position matters; the middle ones are skippable by definition
val positions: Flow<LatLng> = gps.updates()
positions
    .conflate()                                    // WHY: render keeps up with now, not then
    .collect { p -> renderOnMap(p) }
```

Why it matters: conflation answers "if three updates arrived while you were busy, do you need all three?" -- for positions, progress bars, and any state-shaped stream the answer is no, and keeping the middle values only adds latency. `conflate()` means the emitter never suspends and the collector always sees the most recent value next. Edge case: conflating *commands* is a bug ("delete A, delete B" becoming "delete B" is data loss) -- the skippable test is semantic, and the section 15 table reduces it to one question: is the value the current state of something, or an instruction?

**Pair 11.3 -- collectLatest to cancel stale UI work.**

Broken:

```kotlin
// PROBLEM: each result handled fully -- slow handling stacks up behind fast emissions
val queryResults: Flow<SearchResult> = search.stream()
queryResults.collect { result ->
    animateToResult(result)                        // PROBLEM: animations queue per result
    highlightMatches(result)
}
```

Corrected:

```kotlin
// WHY: a new result cancels the previous handling mid-flight
val queryResults: Flow<SearchResult> = search.stream()
queryResults.collectLatest { result ->
    animateToResult(result)                        // WHY: interrupted when the next arrives
    highlightMatches(result)
}
```

Why it matters: `collectLatest` is conflation plus cancellation -- the block receives the newest value and the previous block's remaining suspension points are cancelled, so handling never queues. It is the right shape for UI reactions (highlight, scroll, re-render) where finishing the *previous* value's handling is worthless once a newer value exists. Edge case: the cancellation is the same machinery as section 5 -- code inside the block that ignores cancellation (blocking calls, uncooperative loops) defeats collectLatest exactly like it defeats `withTimeout`; cleanup inside the block follows pair 5.3's `NonCancellable` rule for anything that must finish.

**Pair 11.4 -- the emitter's side of backpressure: emit versus tryEmit.**

Broken:

```kotlin
// PROBLEM: tryEmit drops silently; the caller never learns the event was lost
private val _events = MutableSharedFlow<Event>()
fun report(e: Event) {
    _events.tryEmit(e)            // PROBLEM: false means "dropped", nobody checks
}
```

Corrected:

```kotlin
// WHY: emit suspends under backpressure; loss requires an explicit overflow policy
private val _events = MutableSharedFlow<Event>(
    extraBufferCapacity = 8,
    onBufferOverflow = BufferOverflow.SUSPEND,     // WHY: emit waits, nothing is lost
)
suspend fun report(e: Event) = _events.emit(e)     // WHY: the caller's coroutine applies
                                                    //      the pressure, visibly
```

Why it matters: backpressure is negotiated on both ends. `tryEmit` is a non-suspending offer -- with zero buffer it drops, and with a buffer it overflows per policy; `emit` suspends the caller until there is room, which surfaces the slowness as a slow producer instead of silent loss. The decision is whether loss is acceptable (analytics ticks often are -- DROP_OLDEST) or not (user events never are -- SUSPEND and let `emit` wait). Edge case: `tryEmit` from a foreign-thread callback cannot suspend by construction -- give it a buffer and a drop policy (pair 9.3) rather than pretending it will never overflow.

## 12. Retry and timeout patterns

Retries and timeouts are policies, not afterthoughts: which failures retry, how many times, with what backoff, under what deadline. The building blocks are `retryWhen`/`retry` for flows, `catch` for terminal mapping, `withTimeout`/`withTimeoutOrNull` for deadlines, and the discipline that distinguishes retryable failures (IO, 5xx) from permanent ones (4xx, cancellation).

**Pair 12.1 -- retry with exponential backoff and a retryable-failure filter.**

Broken:

```kotlin
// PROBLEM: retries everything including 401s and cancellation; no backoff; unbounded
val profile: Flow<Profile> = flow { emitAll(api.profileFlow()) }
    .retry()                                       // PROBLEM: infinite, immediate, indiscriminate
```

Corrected:

```kotlin
// WHY: bounded attempts, exponential backoff, only retryable causes
val profile: Flow<Profile> = flow { emitAll(api.profileFlow()) }
    .retryWhen { cause, attempt ->
        if (cause is CancellationException) throw cause    // WHY: never retry cancellation
        cause is IOException || (cause as? HttpException)?.code?.let { it >= 500 } == true
    }.let { flow ->
        flow // backoff rides inside the upstream; see pair 12.2 for delay composition
    }
```

Why it matters: an unfiltered retry loop retries auth failures until the server rate-limits the client, and an unbounded one retries forever in the background. The filter encodes the semantics: IOException and 5xx are transient; 4xx are permanent; cancellation is never a retry candidate. Edge case: `retry` (the simple variant) takes an attempt count and retries *everything* -- acceptable for a demo, wrong for production; `retryWhen`'s cause parameter is where the policy lives, and the delay composition below is where the politeness lives.

**Pair 12.2 -- backoff with delay composed into the retry loop.**

Broken:

```kotlin
// PROBLEM: retry storm -- every failure retries immediately, N times, in a tight loop
suspend fun fetch(): Payload =
    try { api.fetch() }
    catch (e: IOException) { fetch() }    // PROBLEM: recursion, no delay, no bound
```

Corrected:

```kotlin
// WHY: bounded attempts with exponential backoff and jitter
suspend fun fetch(maxAttempts: Int = 4): Payload {
    var attempt = 0
    while (true) {
        try {
            return api.fetch()
        } catch (e: CancellationException) {
            throw e
        } catch (e: IOException) {
            attempt += 1
            if (attempt >= maxAttempts) throw e
            delay((1L shl attempt) * 250 + Random.nextLong(250))   // WHY: 0.5s,1s,2s + jitter
        }
    }
}
```

Why it matters: the retry storm is a self-inflicted denial of service -- a failing service gets hammered at loop speed by every client that thought "retry" instead of "retry politely". Exponential backoff spreads the load; jitter prevents synchronized retries from a fleet of clients; the bound caps the cost per call. Edge case: jitter matters more in fleets than in one device, but it costs one line -- write it anyway; and the delay is virtual-time friendly (section 7), which is why the test for this function sets no real sleeps.

**Pair 12.3 -- catch maps the terminal state; retry composes before it.**

Broken:

```kotlin
// PROBLEM: catch before retry swallows everything -- the retry never fires
val data = repo.fetchFlow()
    .catch { emit(Fallback) }        // PROBLEM: catch consumes the exception upstream
    .retry(3)                        // PROBLEM: retry is downstream; nothing to retry
```

Corrected:

```kotlin
// WHY: retry first (resubscribes upstream), then catch (maps what still fails)
val data = repo.fetchFlow()
    .retryWhen { cause, attempt -> cause is IOException && attempt < 3 }
    .catch { emit(Ui.error(it)) }    // WHY: terminal mapping after retries are exhausted
```

Why it matters: operator order is semantics. `catch` placed upstream of `retry` consumes the failure the retry was meant to see; placed downstream, it only handles what survived the retries -- which is the intent. The composition reads as a pipeline: resubscribe a few times, then degrade gracefully. Edge case: `catch` does not handle exceptions thrown in its own downstream or in collectors -- it sees failures from its upstream only; the collector-side try/catch remains the collector's job (pair 4.3's placement rule, transposed to flows).

**Pair 12.4 -- per-attempt timeout versus whole-operation deadline.**

Broken:

```kotlin
// PROBLEM: withTimeout wraps the retry loop -- one deadline for all attempts, silently
suspend fun load(): Payload = withTimeout(10_000) {
    fetchWithRetries()               // PROBLEM: retries share one budget; attempt 1 failing
}                                    //            at t=9.9s leaves no time for attempt 2
```

Corrected:

```kotlin
// WHY: each attempt gets its own deadline; the caller may still hold a total budget
suspend fun load(): Payload {
    val started = testSchedulerNowOrDefaultClock()   // WHY: a deadline is a product decision
    return fetchWithRetries(maxAttempts = 4, perAttemptMs = 3_000)
}
// fetchWithRetries applies withTimeout per attempt inside its loop
```

Why it matters: a timeout is two different promises: "each network call fails fast" (per-attempt) and "the user waits at most N seconds" (total deadline). Wrapping the retry loop with one `withTimeout` accidentally means the last attempt inherits a sliver of the budget and fails misleadingly. Decide both numbers deliberately; apply the per-attempt timeout inside the retry loop and the total budget at the use-case boundary. Edge case: `withTimeoutOrNull` per attempt composes cleanly with the retry filter -- null becomes just another retryable "failure" shaped as absence, as long as the null-vs-error distinction survives the mapping layer.

## 13. Testing flows: collectors and virtual time

Flow tests answer three questions: what does the collector see and when, what happens over time (debounces, timeouts, retries), and does the hot flow share state correctly. The tools are a Turbine-style collector API (or a hand-rolled job plus assertions), virtual time for the clock, and the same dispatcher-injection contract as section 6.

**Pair 13.1 -- a Turbine-style collector versus asserting on sleeps.**

Broken:

```kotlin
// PROBLEM: sleep-based ordering assertions -- flaky, slow, and order-blind
@Test
fun `loading then loaded`() = runBlocking {
    val vm = FeedViewModel(FakeRepo(), io = Dispatchers.IO)
    vm.load()
    Thread.sleep(50)
    assertTrue(vm.state.value is FeedUi.Loading)     // PROBLEM: races the whole pipeline
    Thread.sleep(200)
    assertTrue(vm.state.value is FeedUi.Ready)
}
```

Corrected:

```kotlin
// WHY: each emission is awaited in order; virtual time advances the clock deterministically
@Test
fun `loading then loaded`() = runTest {
    val vm = FeedViewModel(FakeRepo(), io = StandardTestDispatcher(testScheduler))
    vm.state.test {                                  // WHY: Turbine-style scope, cancels after
        vm.load()
        advanceUntilIdle()
        assertEquals(FeedUi.Loading, awaitItem())
        assertEquals(FeedUi.Ready, awaitItem())
    }
}
```

Why it matters: the collector API turns "what did the flow emit, in order" into sequential assertions -- `awaitItem()` pulls the next emission and fails with a clear message when the sequence diverges, `skipItems(n)` and `awaitComplete()` cover the rest of the vocabulary. Sleep-based tests assert on wall-clock luck and pass locally while failing in CI. Edge case: `advanceUntilIdle()` runs everything queued; when the test needs to assert *mid-pipeline* (Loading before the repo responds), the fake gates its response behind a deferrable (a `CompletableDeferred` the test resolves by hand) instead of relying on timing.

**Pair 13.2 -- virtual time for debounce, retry, and timeout logic.**

Broken:

```kotlin
// PROBLEM: the debounce test sleeps real time; it is slow and it still flakes on CI
@Test
fun `debounced search`() = runBlocking {
    vm.query.value = "kot"
    delay(50)                                        // PROBLEM: real clock, real waiting
    vm.query.value = "kotlin"
    delay(500)                                       // PROBLEM: 500ms paid per test run
    assertEquals("kotlin", lastQuery)
}
```

Corrected:

```kotlin
// WHY: testScheduler moves virtual time; debounce and delays collapse to instant
@Test
fun `debounced search`() = runTest {
    vm.query.value = "kot"
    advanceTimeBy(300)                                // WHY: virtual 300ms passes instantly
    vm.query.value = "kotlin"
    advanceUntilIdle()                                // WHY: debounce window elapses virtually
    assertEquals("kotlin", lastQuery)
}
```

Why it matters: every `delay` in the code under test reads the test scheduler's virtual clock, so debounce windows, backoff curves, and timeouts run at the speed of the test rather than the speed of the calendar. `advanceTimeBy(ms)` advances and runs what becomes due; `advanceUntilIdle()` runs to quiescence. The retry test from pair 12.2 asserts four attempts in microseconds. Edge case: virtual time only reaches code running on test dispatchers -- a `Thread.sleep` or a real clock read inside the code under test is outside the illusion, which is the same boundary pair 7.1 names.

**Pair 13.3 -- testing a stateIn flow's sharing policy.**

Broken:

```kotlin
// PROBLEM: the test collects the StateFlow directly -- sharing policy is never exercised
@Test
fun `repo upstream stops when unsubscribed`() = runTest {
    val repo = FakeRepo()
    val vm = FeedViewModel(repo)
    vm.uiState.value                                  // PROBLEM: reads the value without
}                                                     //            ever subscribing or leaving
```

Corrected:

```kotlin
// WHY: a real subscription exercises WhileSubscribed's start, timeout, and stop
@Test
fun `repo upstream stops when unsubscribed`() = runTest {
    val repo = FakeRepo()
    val vm = FeedViewModel(repo)
    val job = launch { vm.uiState.collect() }         // WHY: a genuine collector
    advanceUntilIdle()
    assertTrue(repo.isUpstreamRunning)
    job.cancel()                                      // WHY: unsubscribe like the UI would
    advanceTimeBy(5_000)                              // WHY: ride out the 5s grace virtually
    advanceUntilIdle()
    assertFalse(repo.isUpstreamRunning)               // WHY: the policy did its job
}
```

Why it matters: `WhileSubscribed(5_000)` is a policy with observable behavior -- start on first subscriber, stop five seconds after the last -- and it is testable exactly when the test drives real subscriptions and advances virtual time across the grace period. Reading `.value` from the side tests conflation, not policy. Edge case: the fake repo's upstream must be observable (a flag set by the flow builder's `onStart`/`onCompletion` is the clean way); otherwise the test asserts on internals it cannot see.

## 14. Leak patterns: how Android scopes leak

Every leak in this section is a lifetime mismatch: work whose scope outlives its reason, or a scope that outlives every reason at all. The five patterns cover the majority of coroutine leaks found in Android review: `GlobalScope` fire-and-forget, uncancelled jobs in `onCleared`, collecting in the wrong lifecycle, hand-rolled scopes in composables, and singleton scopes that never close.

**Pair 14.1 -- GlobalScope: the leak with no owner.**

Broken:

```kotlin
// PROBLEM: GlobalScope outlives everything -- the work outlives the screen, the feature,
// and possibly the process policy that should have stopped it
fun onSaveClicked() {
    GlobalScope.launch {                              // PROBLEM: no parent, no cancellation
        uploadAndMarkSynced()
    }
}
```

Corrected:

```kotlin
// WHY: the work's lifetime is a decision someone owns
fun onSaveClicked() = externalScope.launch {          // WHY: app-scoped for must-finish work
    uploadAndMarkSynced()
}

// or, for screen-scoped work:
viewModelScope.launch { draft.persist() }             // WHY: dies with the screen's ViewModel
```

Why it matters: `GlobalScope` is a rootless, ownerless scope that ignores structured concurrency entirely -- its jobs run until they finish regardless of screens, ViewModels, or app state, and their failures crash the process via the default handler. The correction is always the same question: whose lifetime does this work have? The answer is either the screen (`viewModelScope`) or the app (an injected supervisor scope, pair 2.1); the answer is never "the process, and nobody". R-AND-32 and lint's `ObsoleteCoroutineGlobalScope` both flag it. Edge case: documentation-level uses in library code exist; in app code the injected scope is strictly better because it is at least cancellable by its owner.

**Pair 14.2 -- uncancelled jobs in onCleared: the ViewModel that half-dies.**

Broken:

```kotlin
// PROBLEM: the ViewModel starts its own scope; onCleared cancels nothing
class SyncViewModel(private val repo: SyncRepository) : ViewModel() {
    private val scope = CoroutineScope(Dispatchers.IO)     // PROBLEM: no one cancels this

    fun start() { scope.launch { repo.runLongSync() } }
    // viewModelScope dies with the ViewModel -- but `scope` does not
}
```

Corrected:

```kotlin
// WHY: either use viewModelScope, or cancel the owned scope in onCleared
class SyncViewModel(private val repo: SyncRepository) : ViewModel() {
    fun start() = viewModelScope.launch(Dispatchers.IO) { repo.runLongSync() }
}

// when an owned scope is genuinely required:
class WorkerViewModel : ViewModel() {
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Default)
    override fun onCleared() { scope.cancel() }        // WHY: the owner's exit door
}
```

Why it matters: `viewModelScope` exists so the ViewModel's lifetime is honored automatically; a second hand-made scope inside the same class is a second lifetime that nobody wired to the exit. The symptom is the "zombie ViewModel" -- its network sync keeps running, logging, and writing after the screen is gone, and the leak compounds every time the screen is reopened. Edge case: when work must *outlive* the screen by design (an upload that must finish), the correct home is the app-scoped repository or a WorkManager task -- the decision is recorded at the method, not discovered in a leak report.

**Pair 14.3 -- collecting in the wrong lifecycle versus repeatOnLifecycle.**

Broken:

```kotlin
// PROBLEM: launchWhenStarted pauses collection but keeps the upstream hot in background
lifecycleScope.launchWhenStarted {
    vm.events.collect { handle(it) }     // PROBLEM: buffered events flood in on resume
}                                        // PROBLEM: upstream keeps observing while STOPPED
```

Corrected:

```kotlin
// WHY: the upstream starts and stops with the lifecycle state, every time
lifecycleScope.launch {
    repeatOnLifecycle(Lifecycle.State.STARTED) {
        vm.events.collect { handle(it) }  // WHY: cancelled on stop, restarted on start
    }
}
```

Why it matters: `launchWhenStarted` suspends the *collector* while backgrounded but leaves the upstream running -- buffers fill, SharedFlows drop or hold values per their policy, and the resumed screen receives a flood or a loss depending on configuration. `repeatOnLifecycle` cancels the collection wholesale on stop and restarts it on start, matching the upstream's lifetime to what the screen can actually process. This is the Compose/UI boundary's most cited rule (R-AND-21's collect-in-lifecycle clause; the FAQ and the Compose reference both carry the UI-side version). Edge case: one-shot flows that must complete regardless of lifecycle (a single fetch on first composition) belong in `LaunchedEffect` (examples topic 4), not in a `repeatOnLifecycle` loop.

**Pair 14.4 -- hand-rolled scopes in composables versus rememberCoroutineScope.**

Broken:

```kotlin
// PROBLEM: a scope built in the composable body is recreated per recomposition
@Composable
fun PlayerControls() {
    val scope = CoroutineScope(Dispatchers.Main)     // PROBLEM: new scope, every recomposition
    Button(onClick = { scope.launch { player.play() } }) { Text("Play") }
}   // PROBLEM: old scopes and their jobs are never cancelled -- the leak compounds
```

Corrected:

```kotlin
// WHY: rememberCoroutineScope is bound to the composition's leave, cancelling its children
@Composable
fun PlayerControls(player: Player) {
    val scope = rememberCoroutineScope()
    Button(onClick = { scope.launch { player.play() } }) { Text("Play") }
}
```

Why it matters: a scope created in composition body runs on every recomposition, each leaving behind an uncancelled job tree with a `Main` dispatcher -- the classic "button works, app slows down" report after a few minutes of tapping. `rememberCoroutineScope` returns one scope per composition lifetime and cancels its jobs when the composable leaves. Edge case: event callbacks that need to survive the composable leaving (fire a navigation that outlives the screen) belong to the ViewModel, not to a longer-lived composable scope -- extending the scope's life to make a callback "work" is the same lifetime mistake in nicer clothes.

**Pair 14.5 -- singleton scopes that never close versus closeable ownership.**

Broken:

```kotlin
// PROBLEM: the service owns a scope, but the service's stop path forgets it
class SyncService : Service() {
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    override fun onStartCommand(...) : Int { scope.launch { sync() }; return START_STICKY }
    // PROBLEM: onDestroy never cancels -- the scope leaks past every service restart
}
```

Corrected:

```kotlin
// WHY: every scope owner cancels in its teardown path, symmetric with creation
class SyncService : Service() {
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    override fun onStartCommand(...): Int { scope.launch { sync() }; return START_STICKY }
    override fun onDestroy() { scope.cancel() }      // WHY: teardown mirrors setup
}
```

Why it matters: any owner that creates a scope -- Service, Application-component singleton, Worker, custom controller -- owns its teardown symmetrically. The audit is mechanical, mirroring the front-end cleanup rule of the secure skill: find every `CoroutineScope(` construction and match it to a `cancel()` in the same class's teardown (`onCleared`, `onDestroy`, `stop`, `close`). Edge case: long-lived singletons that should run for the process lifetime still close in tests (`close()` on the DI container cancels the scope) -- "lives forever" is a production property, not a property tests should inherit.

## 15. Decision tables: the master index

Nine tables compress the recurring decisions of sections 2 through 14. Each row names the situation, the decision, and the pair or section that carries the full reasoning. Use them in review the way the rule catalog is used: to locate the contract fast, not to replace reading it.

### 15.1 Scope ownership

| Situation | Decision | Anchor |
|---|---|---|
| Work tied to one screen's lifetime | `viewModelScope` | Pair 14.2 |
| Work that must outlive the screen | App-scoped repository or WorkManager | Pair 2.1, 14.2 |
| App-level background work | One injected `SupervisorJob` scope at the graph root | Pair 2.1 |
| Unrelated concurrent operations in one owner | `SupervisorJob` at the owner, plain children inside | Pair 2.3 |
| One logical operation with several parts | Plain Job: one part's failure cancels the rest | Pair 3.1 |
| Scope in a Service/Worker/singleton | Create and cancel symmetrically in teardown | Pair 14.5 |
| Scope in a composable | `rememberCoroutineScope`, never hand-rolled | Pair 14.4 |
| "Nobody should cancel this" | There is no such work; find the owner | Pair 14.1 |

### 15.2 Exception handling

| Situation | Decision | Anchor |
|---|---|---|
| Uncaught `launch` failure at the root | `CoroutineExceptionHandler` on the scope, for logging only | Pair 4.1 |
| Independent operations under one call | `supervisorScope` + per-item typed outcomes | Pair 4.2 |
| One transaction with several parts | `coroutineScope`: first failure cancels all | Pair 4.2 |
| Catching a child's failure | Catch inside the child, not around `launch` | Pair 4.3 |
| Partial success acceptable | `async` + `runCatching`-style typed results, `awaitAll` | Pair 4.4, 3.3 |
| Any catch block | Rethrow `CancellationException` first | Pair 4.5 |
| Timeout means fallback | Catch `TimeoutCancellationException` specifically | Pair 5.4 |

### 15.3 Cancellation

| Situation | Decision | Anchor |
|---|---|---|
| Long CPU loop | `ensureActive()` (or `yield()`) at chunk boundaries | Pair 5.1 |
| Blocking call inside a coroutine | `runInterruptible` on the IO dispatcher | Pair 5.2 |
| Cleanup that suspends | Wrap the finally block in `NonCancellable` | Pair 5.3 |
| Deadline per operation | `withTimeout` / `withTimeoutOrNull`, per attempt | Pair 5.4, 12.4 |
| Stop one unit of work | Cancel its returned `Job`, never the scope | Pair 5.5 |
| Restart a stream | Cancel the previous job, then launch anew | Pair 5.5 |
| Ignoring cancellation anywhere | Never swallow `CancellationException` | Pair 4.5 |

### 15.4 Dispatchers

| Situation | Decision | Anchor |
|---|---|---|
| UI state writes from off-main | `withContext(Main.immediate)` | Pair 6.3 |
| CPU work (parse, diff, transform) | `Dispatchers.Default` | Pair 6.1 |
| Blocking legacy IO | `Dispatchers.IO`, capped via `limitedParallelism` | Pair 6.1, 6.2 |
| Feature fan-out | `IO.limitedParallelism(n)` view, n tuned per feature | Pair 6.2 |
| Single-flight worker | `IO.limitedParallelism(1)` | Pair 6.2 |
| Room / Retrofit suspend calls | Call directly; libraries dispatch internally | Pair 6.1 |
| Tested business logic | Dispatcher injected through the constructor | Pair 6.4 |

### 15.5 Flow type decisions

| Situation | Decision | Anchor |
|---|---|---|
| Screen state with a current value | `StateFlow` via `stateIn(WhileSubscribed(5_000))` | Pair 9.1 |
| One-shot event to whoever is present | `SharedFlow(replay = 0)` | Pair 9.2 |
| One-shot event that must not be lost | Channel-backed event flow (FAQ, Compose reference) | Pair 9.2 |
| Shared expensive upstream | `shareIn(appScope, WhileSubscribed(5_000))` | Pair 8.3 |
| Per-collector subscription semantics | Keep it cold, document the per-collector work | Pair 8.1 |
| Wrapping a callback API | `callbackFlow` with symmetric `awaitClose` | Pair 8.2 |
| Bursty emissions into a hot flow | `extraBufferCapacity` + explicit overflow policy | Pair 9.3, 11.4 |
| State writes from outside the owner | Forbidden; expose read-only via `asStateFlow()` | Pair 9.4 |

### 15.6 Combining operators

| Situation | Decision | Anchor |
|---|---|---|
| Coherent snapshot of several sources | `combine` | Pair 10.1 |
| A source never emits, screen hangs | Default or timeout at the source | Pair 10.1 |
| Newest query wins | `debounce` + `distinctUntilChanged` + `flatMapLatest` | Pair 10.2 |
| Ordered dependent steps | `flatMapConcat` | Pair 10.3 |
| Independent fan-out, arrival order OK | `flatMapMerge` (bounded) | Pair 10.3 |
| Results in input order | `async` + `awaitAll` | Pair 10.3 |
| Corresponding items from two streams | `zip` | Pair 10.4 |
| Independent rates of the same state | `combine`, not `zip` | Pair 10.4 |

### 15.7 Backpressure

| Situation | Decision | Anchor |
|---|---|---|
| Every value mandatory, tolerate pauses | `buffer(n)`, bounded and honest | Pair 11.1 |
| Value is "the current state of something" | `conflate()` | Pair 11.2 |
| Handling of stale values is worthless | `collectLatest` | Pair 11.3 |
| Value is an instruction (command) | Never conflate; buffer or suspend | Pair 11.2 |
| Emitting from a foreign-thread callback | `tryEmit` + buffer + documented overflow policy | Pair 11.4 |
| Loss is unacceptable | `emit` with `SUSPEND` overflow policy | Pair 11.4 |

### 15.8 Retry and timeout

| Situation | Decision | Anchor |
|---|---|---|
| Transient failures (IO, 5xx) | Retry with backoff, bounded attempts, jitter | Pair 12.1, 12.2 |
| Permanent failures (4xx) | No retry; map to a terminal UI state | Pair 12.1 |
| Retry composition order | `retryWhen` upstream, `catch` downstream | Pair 12.3 |
| Timeout semantics | Per-attempt timeout inside the loop; total budget at the boundary | Pair 12.4 |
| "No value in time" is normal | `withTimeoutOrNull` | Pair 5.4 |
| Cancellation arrives mid-retry | Rethrow; never retry it | Pair 12.1, 4.5 |

### 15.9 Testing

| Situation | Decision | Anchor |
|---|---|---|
| Deterministic JVM test | `runTest` + injected `StandardTestDispatcher` | Pair 7.1 |
| Assert emission order | Turbine-style collector: `awaitItem()` per emission | Pair 13.1 |
| Mid-pipeline state assertion | Gate the fake behind a `CompletableDeferred` | Pair 13.1 |
| Debounce / backoff / timeout logic | `advanceTimeBy` / `advanceUntilIdle` on virtual time | Pair 13.2 |
| Sharing policy behavior | Real collect + `advanceTimeBy(5_000)` | Pair 13.3 |
| Eager constructor behavior under test | `UnconfinedTestDispatcher`, only when intended | Pair 7.2 |
| Real wall-clock reads in code under test | Inject a clock; virtual time cannot reach them | Pair 7.1 |

### 15.10 Reading the tables in review

The tables are citations, not verdicts. A review comment says "pair 10.2: flatMapMerge on search races stale results -- see the decision table row" and the developer lands on the pair with the broken/corrected versions. When a situation is not in any table, it is a design discussion, not a lookup -- and the laws file (`../laws/android-architecture-laws.md`) is where those discussions get grounded. When two rows seem to apply, the stricter one wins unless the difference is written down; the same convention the security gate uses for conflicting checks.

---

## 16. Dispatcher selection deep-dive

Section 6 gave the selection table and the pairs. This section goes one level down: what each dispatcher actually is, what its misuse signature looks like, and the questions to ask when a dispatcher choice is contested in review. The rule from pair 6.4 still governs -- tested business logic receives dispatchers through the constructor; this section is for the wiring around that logic.

| Dispatcher | What it is | Right for | Misuse signature |
|---|---|---|---|
| `Dispatchers.Main` | the UI thread's message loop, queued | UI state writes, navigation | CPU or IO work on it: dropped frames, ANRs |
| `Dispatchers.Main.immediate` | same thread, runs inline when already on main | hot-path state writes (pair 6.3) | using it where ordering must be queued |
| `Dispatchers.Default` | CPU pool sized to core count | parsing, diffing, transforms | blocking calls inside it: pool starvation |
| `Dispatchers.IO` | elastic pool for blocking work, 64 cap | legacy blocking IO, file, JDBC | unbounded fan-out (pair 6.2) |
| `IO.limitedParallelism(n)` | a capped *view* over IO | feature fan-out, single-flight | treating it as a separate pool to size |
| `Default.limitedParallelism(1)` | serial CPU worker | one-at-a-time CPU pipeline | using IO for CPU-bound serialization |
| `Dispatchers.Unconfined` | runs on the caller/resumer thread | almost nothing in app code | frame-order bugs, reentrancy surprises |
| custom (`Executor.asCoroutineDispatcher`) | a wrapper over an owned executor | legacy libs needing one specific thread | leaking executor lifecycle; shutting down mid-use |

Three clarifications that settle most review arguments. First, `Default` and `IO` share threads: `IO` is an extension of the same underlying pool with extra threads allowed for blocking work, so hopping between them is cheap but not free, and wrapping an already-suspending library call in `withContext(Dispatchers.IO)` is noise, as pair 6.1 said. Second, `limitedParallelism` is a view, not a pool -- there is nothing to "size" per se; the cap is a local queue length for one feature so its bursts do not starve neighbors. Third, `Unconfined` in production code is almost always a bug: it executes on whatever thread resumed the coroutine, which makes ordering unpredictable and breaks the main-thread assumptions UI code is written under; its legitimate home is the test suite (pair 7.2) and launch-time work that is known to not touch the UI.

The JVM-test wrinkle deserves its own note: `Dispatchers.Main` does not exist under a plain JVM test runner, and code that touches it in constructors or companion initializers fails with a service-loader error rather than a clear message. Two clean options: inject dispatchers (pair 6.4 -- the preferred fix, because it fixes testability too), or install a `MainDispatcherRule` that calls `Dispatchers.setMain(StandardTestDispatcher(...))` in setup and `Dispatchers.resetMain()` in teardown. The rule is test infrastructure, not an invitation to keep `Main` hard-coded in business logic.

The decision questions, in order, when a choice is contested:

```text
1. Does the work block a thread?         -> IO (or a limited view of it)
2. Is it CPU-bound compute?              -> Default (limited view if fan-out)
3. Does it mutate UI state?              -> Main / Main.immediate
4. Does a library own it (Room/Retrofit)? -> call directly; it dispatches
5. Must it be serial for correctness?    -> limitedParallelism(1) + Job order
6. Will a JVM test run it?               -> injected dispatcher, no exceptions
```

Anything that answers "yes" to more than one question is two operations and should be two hops (`withContext` stages), not one compromise dispatcher. That decomposition -- matching pair 6.1's staged export -- is the review comment to leave when a contested choice is really two kinds of work wearing one launch.

---

## 17. flatMap decision table with annotated examples

Section 10 gave the four operators and the first-line decision table. This section handles the cases the first table does not settle: what ordering means for *errors*, what happens when the inner flow is slower than the outer is producing, and how to bound concurrency on each. The columns that matter are the ones people argue about, so the table carries them explicitly.

| Situation | Operator | Stale results | Inner errors | Bounded how |
|---|---|---|---|---|
| Newest input wins, old must vanish | `flatMapLatest` | cancelled mid-flight | cancel the whole chain unless caught inside | one inner at a time |
| Requests must complete in submission order | `flatMapConcat` | cannot occur (sequential) | stop the chain at first failure | one inner at a time |
| Independent fan-out, arrival order OK | `flatMapMerge` | possible; reorder at the shape layer | one failure kills all unless typed | `concurrency = n` param |
| Results must come back in input order | `async` + `awaitAll` | cannot occur | first failure throws; use typed results | launch inside a bounded chunk |
| Outer is a *trigger*, inner is long-lived | `flatMapLatest` + `catch` inside | cancelled on new trigger | catch inside keeps the stream alive | one inner at a time |
| Inner is a mutation that must not be cancelled | `flatMapConcat` (or explicit queue) | cannot occur | stop at first failure, or type the outcome | one at a time, by design |

**Pair 17.1 -- an ordered outbox with per-item outcomes.**

Broken:

```kotlin
// PROBLEM: flatMapMerge sends outbox items concurrently -- server-side order
// is arrival order, and one failure cancels every sibling mid-flight
fun syncOutbox(): Flow<SyncOutcome> =
    outbox.pending()
        .flatMapMerge { item -> api.send(item) }     // PROBLEM: order + blast radius
```

Corrected:

```kotlin
// WHY: concat preserves submission order; each item is typed so one failure
// is an outcome, not a cancellation of the queue
fun syncOutbox(): Flow<SyncOutcome> =
    outbox.pending().flatMapConcat { item ->
        try {
            flow { emit(SyncOutcome.Ok(item.id, api.sendNow(item))) }
        } catch (ce: CancellationException) {
            throw ce                                 // WHY: never swallow cancellation
        } catch (t: Throwable) {
            flow { emit(SyncOutcome.Failed(item.id, t)) }   // WHY: typed, queue continues
        }
    }
```

Why it matters: mutations to a shared backend are ordered by *submission*, so concurrency here changes server-visible behavior, not just latency. `flatMapConcat` is slower and correct; the typed outcome (pair 4.2's per-item results, transposed into flows) keeps one bad item from killing the queue. Edge case: if ordering matters only per-user and not globally, bound the fan-out with `flatMapMerge(concurrency = 4)` *per user* rather than concat across the board -- the requirement is "ordered per key", not "ordered".

**Pair 17.2 -- bounded fan-out with flatMapMerge's concurrency parameter.**

Broken:

```kotlin
// PROBLEM: 500 authors -> 500 concurrent inner flows -> IO pool starved
// (pair 6.2's failure, one operator earlier in the chain)
fun loadAuthors(ids: List<Id>): Flow<Author> =
    ids.asFlow().flatMapMerge { id -> repo.author(id) }
```

Corrected:

```kotlin
// WHY: concurrency is a parameter; the cap is local to this feature
fun loadAuthors(ids: List<Id>): Flow<Author> =
    ids.asFlow()
        .flatMapMerge(concurrency = 8) { id -> repo.author(id) }
```

Why it matters: `flatMapMerge` has a `concurrency` parameter (default is generous, not bounded-by-you), and setting it is the flow-shaped version of pair 6.2's `limitedParallelism` -- the fan-out queues locally instead of flooding shared infrastructure. Note what it does *not* do: it does not sort results (merge emits in arrival order), so if the UI needs input order, reshape at the end (`toList()` then sort by id, or `async`/`awaitAll` per pair 10.3). Edge case: the cap belongs to the operator when the *flow shape* owns the fan-out, and to `limitedParallelism` when the *dispatcher* owns it; either is fine, both at once is noise.

**Pair 17.3 -- keeping the outer stream alive when an inner fails.**

Broken:

```kotlin
// PROBLEM: the inner network call throws -> the exception cancels the whole
// collection -- one failed query ends the search session
val results = query
    .flatMapLatest { q -> repo.search(q) }    // PROBLEM: no error boundary
```

Corrected:

```kotlin
// WHY: the error boundary lives INSIDE the inner flow, per attempt
val results = query
    .flatMapLatest { q ->
        repo.search(q)
            .catch { emit(SearchResult.Error(q, it)) }   // WHY: outer keeps collecting
    }
```

Why it matters: an exception inside an inner flow propagates to the outer collection and cancels it -- the whole point of `flatMapLatest` (newest wins) dies with it, because the next keystroke never arrives to a dead chain. Catching *inside* the inner keeps the failure scoped to one attempt and the outer stream ready for the next query; catching *outside* is the terminal mapping of pair 12.3 and belongs after the flatMap, not instead of the inner boundary. Edge case: the same rule explains why `retryWhen` belongs on the inner flow (per-query retries) while `catch` sits downstream (terminal mapping) -- the composition from pair 12.3 is the inner/outer rule applied twice.

---

## 18. SharedFlow replay and buffer: worked scenarios

Section 9 fixed the policy vocabulary (replay, buffer, overflow) and the state/event split. This section walks the scenarios where the policy is chosen wrong in practice, because the interactions between replay, buffer, and subscriber presence are not intuitive. One fact settles most of them: `extraBufferCapacity` absorbs values for *slow subscribers that are present*, not for absent ones -- with `replay = 0`, an emit with no active subscribers is dropped regardless of buffer size.

| Scenario | replay | extraBufferCapacity | overflow | Why this policy |
|---|---|---|---|---|
| Screen state, one current value | use `StateFlow` | n/a | conflated by design | state, not events |
| Last event shown again on re-entry | 1 | 1 | DROP_OLDEST | "current tick" semantics |
| Recent-events backlog on entry | N (small) | N | DROP_OLDEST | bounded history, newest kept |
| Foreign-thread producer, bursty | 0 | burst x max latency | SUSPEND (via `emit`) | nothing lost, caller waits |
| Commands to a worker | 0 | sized to queue | SUSPEND | instructions never conflated |
| Notifications feed, logout-sensitive | 0..N | N | DROP_OLDEST | cache must be cleared per user |

**Scenario 18.1 -- replay = 1 is not a StateFlow replacement.**

```kotlin
// PROBLEM: replay=1 SharedFlow where StateFlow belongs -- no current value,
// so a screen that collects before any event gets NOTHING, not Loading
private val _ui = MutableSharedFlow<Ui>(replay = 1)
val ui = _ui.asSharedFlow()          // PROBLEM: the "current" value may not exist
```

The repair is the type: if the value has a meaningful "always present" shape, `StateFlow` (pair 9.1) gives the current-value guarantee and conflation for free. `replay = 1` on SharedFlow is for *event* streams where the newest one should be visible on re-entry (a refresh tick, a "session refreshed" marker) -- the re-delivery is the feature, the absence-before-first-event is accepted. If the collector cannot tolerate absence, that is the signal the stream is state.

**Scenario 18.2 -- the replay cache crosses user sessions.**

```kotlin
// PROBLEM: replayed events from user A delivered to user B's first screen
// after a logout/login cycle -- the cache outlived the session
private val _events = MutableSharedFlow<Event>(replay = 8)

fun logout() {
    // PROBLEM: subscribers and scope handled, cache never cleared
}
```

```kotlin
// WHY: session teardown clears the cache; replay is per-session state
fun logout() {
    _events.resetReplayCache()       // WHY: user A's events die with user A
}
```

Why it matters: the replay cache is memory, and memory persists past the screen, the session, and sometimes the user. Any flow that replays user-scoped content (notifications, drafts, balances) needs `resetReplayCache()` in the logout path -- the same teardown symmetry section 14 demands of scopes. Edge case: a flow that is *created per login session* needs no reset; the reset belongs wherever the flow is a long-lived singleton.

**Scenario 18.3 -- sizing the buffer for a foreign-thread producer.**

```kotlin
// WHY: capacity = burst size x worst-case collector latency, then verify
private val _telemetry = MutableSharedFlow<Telemetry>(
    replay = 0,
    extraBufferCapacity = 64,                       // WHY: measured burst is ~20
    onBufferOverflow = BufferOverflow.DROP_OLDEST,  // WHY: ticks are skippable
)
// producer thread: sensor callback thread -- tryEmit is correct here
fun onSensor(t: Telemetry) { _telemetry.tryEmit(t) }
```

The math is a product decision stated in code: how big does the burst get (pair 9.3), how long can the collector stall, and what is dropped when both exceed. DROP_OLDEST fits skippable state-shaped ticks; SUSPEND (via `emit` on a suspending path) fits commands. The buffer number is verified in test (section 20) by emitting a synthetic burst and asserting what survived -- the policy is behavior, so it is asserted, not commented.

**Scenario 18.4 -- replay interacts with shareIn/WhileSubscribed.**

```kotlin
// WHY: replayed value paints instantly on re-entry while upstream restarts
val feed: StateFlow<FeedUi> = repo.observe()
    .map { FeedUi.Ready(it) }
    .stateIn(appScope, SharingStarted.WhileSubscribed(5_000), FeedUi.Loading)
```

The nuance: after the grace period expires, the upstream stops, and the *last replayed value* is what the next subscriber sees -- potentially minutes stale, painted instantly, with no loading indicator. That is correct for fast-moving-but-fresh-enough data and wrong for anything where staleness is a decision (balances, availability). Where staleness matters, the stale window is closed at the composition layer: a refresh trigger fires on subscribe (`onStart { refresh() }`) so the painted value is labeled stale-or-fresh, not silent.

**Scenario 18.5 -- the slow subscriber under SUSPEND is a stalled producer.**

```kotlin
// PROBLEM: SUSPEND policy + slow collector = the producer thread stalls,
// which for a sensor callback means sensor-thread congestion
```

The symptom appears far from the cause: the producer's own thread (a callback thread, a service loop) backs up because `emit` waits on the collector. The fixes are the section 11 vocabulary applied at the subscriber: `conflate()` when the values are state-shaped, `collectLatest` when stale handling is worthless, or a bigger buffer when the stall is burst-shaped. Choosing SUSPEND for commands while collecting them slowly is a design contradiction, not a tuning problem -- commands need a queue-shaped home (channel-backed events, FAQ Q35) or a faster consumer.

---

## 19. Leak-pattern gallery: five more bad/good pairs

Section 14 carried the five classic scope leaks. These five are subtler: each survives the obvious audit (`GlobalScope` grep, scope/cancel symmetry) because the leak hides inside a subscriber, a buffer, a foreign queue, or a wrapper. The shape is unchanged -- broken that compiles and passes a casual test, corrected that changes as little as possible, and the named failure mode.

**Pair 19.1 -- the subscriber that never unsubscribes.**

Broken:

```kotlin
// PROBLEM: the screen registers itself into an app-scoped flow and never
// leaves -- the collector holds the ViewModel/Activity for the app's life
class CartViewModel(repo: CartRepository) : ViewModel() {
    init {
        repo.priceUpdates.subscribe { update ->    // PROBLEM: no handle, no exit
            _prices.value = update                  //          `this` is retained
        }
    }
}
```

Corrected:

```kotlin
// WHY: collection runs in a scope that dies with the owner
class CartViewModel(private val repo: CartRepository) : ViewModel() {
    init {
        viewModelScope.launch {
            repo.priceUpdates.collect { update -> _prices.value = update }
        }   // WHY: viewModelScope cancel = collector gone = reference released
    }
}
```

Why it matters: an app-scoped flow (or bus, or registry) that accepts anonymous subscribers retains them forever; every "subscribe" needs a symmetric "unsubscribe", and the coroutine answer is to make the collector a child of a scope that cancels. The audit is the mirror of pair 14.5's: find every subscribe-style API and confirm the caller holds the unsubscribe -- a Job, a Disposable, a removal -- in a teardown path. Edge case: genuinely app-lifetime observers (logging, analytics) are legitimate, but they observe app-scoped data and never capture screens; the capture is what makes it a leak.

**Pair 19.2 -- re-subscribing on every resume without cancelling the last collector.**

Broken:

```kotlin
// PROBLEM: each onResume launches a fresh poller; after five resumes,
// five pollers run concurrently, each re-executing the cold upstream
class LocationFragment : Fragment() {
    override fun onResume() {
        super.onResume()
        viewLifecycleOwner.lifecycleScope.launch {     // PROBLEM: previous job?
            mapRepo.track().collect { render(it) }
        }
    }
}
```

Corrected:

```kotlin
// WHY: the lifecycle owns start/stop; one collector, restarted per state
class LocationFragment : Fragment() {
    override fun onStart() {
        super.onStart()
        viewLifecycleOwner.lifecycleScope.launch {
            viewLifecycleOwner.repeatOnLifecycle(Lifecycle.State.STARTED) {
                mapRepo.track().collect { render(it) }   // WHY: stop cancels it
            }
        }
    }
}
```

Why it matters: `repeatOnLifecycle` exists precisely to make "start collecting on visible, stop on hidden" a single owned block -- the manual version accumulates collectors because nothing tracks the previous Job. The symptom is N-times duplicated upstream work (a cold flow re-executes per collector, pair 8.1): doubled network polls, multiplied DB observers, jank that scales with rotations. Edge case: in Compose the equivalent is `collectAsStateWithLifecycle` (section 21); in a ViewModel, one `stateIn(WhileSubscribed)` upstream with the screen collecting once.

**Pair 19.3 -- the unbounded buffer standing in for a queue.**

Broken:

```kotlin
// PROBLEM: Channel(UNLIMITED) as a "to-do" list -- the producer outruns the
// consumer forever, and memory grows until the process dies
class InboxManager {
    private val work = Channel<WorkItem>(Channel.UNLIMITED)   // PROBLEM: no backpressure
    suspend fun submit(i: WorkItem) = work.send(i)
    suspend fun run() { for (i in work) process(i) }          // PROBLEM: one slow consumer
}
```

Corrected:

```kotlin
// WHY: bounded capacity + explicit overflow policy + teardown drain
class InboxManager(private val scope: CoroutineScope) {
    private val work = Channel<WorkItem>(capacity = 64, onBufferOverflow = BufferOverflow.SUSPEND)
    suspend fun submit(i: WorkItem) = work.send(i)   // WHY: waits when full -- visible
    suspend fun run() {
        try { for (i in work) process(i) }
        finally { work.close() }                     // WHY: teardown is symmetric
    }
}
```

Why it matters: unbounded capacity is deferred memory failure -- the OOM arrives hours later, in a heap dump pointing at a queue nobody remembers writing. Bounded capacity makes the pressure visible at the producer (`send` waits), and the overflow policy (pair 11.4) names the drop or wait decision instead of defaulting to infinite. Edge case: a real need for "everything, eventually" is WorkManager's job, not a channel -- persistence is the feature being hand-rolled badly.

**Pair 19.4 -- the Handler bridge outliving the coroutine.**

Broken:

```kotlin
// PROBLEM: the coroutine posts a delayed Runnable that holds the View --
// cancelling the coroutine does NOT remove the posted callback
fun scheduleHint(view: View, scope: CoroutineScope) {
    scope.launch {
        delay(4_000)   // WHY: fine here, but the PROBLEM below is the bridge
    }
    view.postDelayed({ view.showHint() }, 4_000)   // PROBLEM: survives scope cancel
}
```

Corrected:

```kotlin
// WHY: the delay lives in the coroutine, so cancellation covers it
fun scheduleHint(view: View, scope: CoroutineScope) {
    scope.launch {
        delay(4_000)
        view.showHint()      // WHY: cancelled together with the scope
    }
}
// when a Handler must stay: symmetric removal in teardown
// view.removeCallbacks(pendingHint) in onDestroy -- same rule as pair 14.5
```

Why it matters: a coroutine cancel and a Handler's message queue are different worlds; anything handed to `post`/`postDelayed` escapes cancellation and retains its captures (the View, the Activity behind it) until the queue drains. Keep delays and sequencing inside coroutines where they are cancellable; where a foreign queue is unavoidable, remove the callback in teardown with the same symmetry audit as scopes. Edge case: `view.post {}` for a one-frame hop has the same rule -- it is one frame, but it is still a capture outside cancellation, so it never carries long-lived work.

**Pair 19.5 -- NonCancellable wrapped around the whole body.**

Broken:

```kotlin
// PROBLEM: the entire unit is non-cancellable -- scope.cancel() returns
// instantly, but the work runs to completion, holding the thread and
// the references for the full duration regardless
suspend fun persistDraft(d: Draft) = withContext(NonCancellable + Dispatchers.IO) {
    validate(d); normalize(d); write(d); index(d); notifySync(d)   // PROBLEM: all of it
}
```

Corrected:

```kotlin
// WHY: cancellable by default; NonCancellable covers only the atomic write
suspend fun persistDraft(d: Draft) = withContext(Dispatchers.IO) {
    val clean = validateAndNormalize(d)
    withContext(NonCancellable) { write(clean) }    // WHY: the one atomic step
    index(clean); notifySync(clean)                 // WHY: cancellable again
}
```

Why it matters: `NonCancellable` is a scalpel for the small suspend-cleanup-or-atomic-write that must finish (pair 5.3), and wrapping a whole body with it converts every cancel into a lie -- the caller believes the work stopped, the work is still running, and the resources it holds are invisible to the audit. The corrected shape keeps the atomic core (the write that must not half-happen) non-cancellable and everything else cancellable. Edge case: if "the whole operation must finish" is a real requirement, the requirement belongs to the *scope owner* (an app-scoped upload, pair 14.1's corrected version) -- not to a blanket inside the function.

---

## 20. Testing flows with virtual time: worked examples

Sections 7 and 13 gave the machinery (runTest, test dispatchers, `advanceTimeBy`) and the collector shape. These examples are the worked end-to-end cases reviewers ask for when a time-based flow ships: each one tests a *policy* (backoff, deadline, ticking, silence) and each fails loudly when the policy is wrong, at the speed of the machine rather than the calendar.

**Example 20.1 -- the backoff retry chain, attempt by attempt.**

```kotlin
@Test
fun `retries transient failures with backoff, then surfaces the error`() = runTest {
    val clock = VirtualSleep(testScheduler)          // injected sleep: virtual
    var attempts = 0
    val under = { suspend { attempts++; if (attempts < 4) throw IOException() else "ok" } }
    val result = runCatching { withRetry(attempts = 4, sleep = clock::sleep) { under()() } }
    advanceUntilIdle()                               // WHY: backoff is virtual time
    assertEquals("ok", result.getOrNull())
    assertEquals(4, attempts)                        // WHY: the bound was honored
}
```

The test proves three things at once -- the filter retried the right class, the bound stopped the loop, and the backoff delays did not become real waits -- because the sleep is injected (pair 6.4's rule applied to time). The broken variant is the same test against a helper that reads `System.currentTimeMillis()` or sleeps on a real thread: it passes slowly locally and flakes in CI, which is the signature pair 7.1 named.

**Example 20.2 -- a deadline that converts to a fallback.**

```kotlin
@Test
fun `no value within the deadline yields the fallback`() = runTest {
    val repo = FakeRepo()                            // its flow never emits on demand
    vm = BalanceViewModel(repo, timeoutMs = 3_000)
    vm.state.test {
        awaitItem()                                  // the initial Loading state
        advanceTimeBy(3_000)                         // WHY: the deadline elapses virtually
        advanceUntilIdle()
        assertEquals(BalanceUi.Unavailable, awaitItem())   // withTimeoutOrNull landed
    }
}
```

The policy under test is "absence in time is a state, not a crash" (pair 12.4's `withTimeoutOrNull`). The fake gates its emission behind a deferrable (pair 13.1's edge case), so the test is deterministic: the deadline fires because the fake is silent, and the fallback is asserted exactly when the clock says so.

**Example 20.3 -- a ticker that stops when cancelled.**

```kotlin
@Test
fun `ticker emits per interval and stops on cancel`() = runTest {
    val seen = mutableListOf<Int>()
    val job = launch { tickerFlow(intervalMs = 1_000).collect { seen += it } }
    advanceTimeBy(3_500)                             // WHY: 3 whole ticks, then silence
    runCurrent()
    assertEquals(listOf(1, 2, 3), seen)              // WHY: the 4th tick never fired
    job.cancel()
    advanceTimeBy(10_000)
    assertEquals(listOf(1, 2, 3), seen)              // WHY: cancellation stopped the clock
}
```

Two assertions carry the policy: the count in the window (the interval is honest) and the frozen list after cancel (cancellation reaches the loop -- section 5's cooperation requirement, verified). A ticker built on a non-cancelling loop fails the second assertion by never stopping, which is the exact defect the test exists to catch before it ships.

**Example 20.4 -- asserting silence in a window.**

```kotlin
@Test
fun `emits nothing before the debounce window closes`() = runTest {
    vm.state.test {
        vm.query.value = "ko"
        advanceTimeBy(200)                           // window is 300 -- still open
        expectNoEvents()                             // WHY: silence is the policy
        vm.query.value = "kotlin"
        advanceTimeBy(300)
        assertEquals(FeedUi.Searching, awaitItem())  // one emission, after the close
    }
}
```

Silence assertions are the half of time testing everyone forgets: the policy is not only "emits after 300ms" but also "does not emit at 200ms". `expectNoEvents()` (Turbine) or a counter checked mid-window makes the negative claim explicit, and `runCurrent()` runs what is due *at* the current instant without advancing -- the difference matters at boundaries, which is where debounce bugs live.

**Example 20.5 -- the real-clock escape hatch.**

```kotlin
// PROBLEM: virtual time cannot reach this -- the code reads the wall clock
suspend fun hold(ms: Long) {
    val start = System.currentTimeMillis()   // PROBLEM: outside the illusion
    while (System.currentTimeMillis() - start < ms) { yield() }
}
```

```kotlin
// WHY: the clock is injected, so virtual time drives it and the test is instant
interface Clock { fun now(): Long }
class VirtualClock(private val scheduler: TestCoroutineScheduler) : Clock {
    override fun now(): Long = scheduler.currentTime
}
```

The rule, restated from pair 7.1's edge case: virtual time reaches `delay` on test dispatchers and any time source built on the test scheduler; it never reaches `System.currentTimeMillis`, `Date()`, `Instant.now()`, or `Thread.sleep`. The grep for those calls in tested code is a review gate -- each hit is either injected (like the clock above, like Q 94's fixed clock in the build FAQ) or justified at that line with a reason a reviewer accepts.

---

## 21. Migration notes: lifecycleScope, repeatOnLifecycle, and collectAsState

The View system and Compose express the same contract -- collect while the screen can process, stop when it cannot -- in two vocabularies. This section maps one to the other so migrations do not trade a leak for a bug. The underlying rule is unchanged from pair 14.3: the collector's lifetime must match the screen's visible lifetime, and the upstream's lifetime must match the collector's.

| Situation | View system | Compose | Anchor |
|---|---|---|---|
| Continuous state to UI | `repeatOnLifecycle(STARTED) { flow.collect {} }` | `collectAsStateWithLifecycle()` | Pair 14.3 |
| One-shot load on entry | `lifecycleScope.launch { vm.load() }` in `onCreate` | `LaunchedEffect(Unit) { vm.load() }` | Examples topic 4 |
| One-shot work per navigation argument | same, keyed by the argument | `LaunchedEffect(key) { vm.load(key) }` | Compose reference |
| Events to whoever is present | `repeatOnLifecycle` + `SharedFlow(replay = 0)` | `LaunchedEffect` collecting the event flow | Pair 9.2 |
| Call UI from a click | `viewLifecycleOwner.lifecycleScope.launch` in the listener | `rememberCoroutineScope().launch` in the callback | Pair 14.4 |
| Screen-scoped upstream policy | `stateIn(viewModelScope, WhileSubscribed(5_000))` | identical -- the policy is ViewModel-side | Pair 9.1 |

**Pair 21.1 -- the same state pipeline, both vocabularies.**

```kotlin
// View system: the screen drives the lifecycle, the flow just flows
override fun onViewCreated(v: View, s: Bundle?) {
    viewLifecycleOwner.lifecycleScope.launch {
        viewLifecycleOwner.repeatOnLifecycle(Lifecycle.State.STARTED) {
            vm.uiState.collect { render(it) }
        }
    }
}

// Compose: the collector IS the composition; lifecycle-aware by default
@Composable
fun BalanceScreen(vm: BalanceViewModel) {
    val state by vm.uiState.collectAsStateWithLifecycle()
    when (state) { is BalanceUi.Loading -> Loader(); is BalanceUi.Ready -> Body(state) }
}
```

The migration trap is plain `collectAsState()`: it collects while STOPPED, which is the Compose spelling of pair 14.3's `launchWhenStarted` defect -- upstream stays hot in the background and buffers fill. The fix is the lifecycle-aware variant, which needs no extra ceremony because the policy lives in the ViewModel (`WhileSubscribed(5_000)`) and the collector merely respects the visible state.

**Pair 21.2 -- retiring the launchWhenStarted habit.**

```kotlin
// PROBLEM: deprecated shape -- the collector pauses but the upstream runs hot
lifecycleScope.launchWhenStarted { vm.events.collect { handle(it) } }

// WHY: the wholesale start/stop of repeatOnLifecycle (View) ...
lifecycleScope.launch {
    repeatOnLifecycle(Lifecycle.State.STARTED) { vm.events.collect { handle(it) } }
}
// ...or, in Compose, the effect-bound collector:
LaunchedEffect(Unit) { vm.events.collect { handle(it) } }   // WHY: dies with composition
```

`launchWhenStarted` is deprecated because the pause-without-cancel behavior is the bug, not a feature; both replacements cancel the collection wholesale on the stop path. The event-shape nuance from pair 9.2 applies to both vocabularies equally: a `replay = 0` event flow delivered through a collector that stops will drop events the screen missed, so events that must not be lost ride the channel-backed pattern regardless of UI framework.

Migration rules worth writing on the PR description:

```text
1. State:   collectAsStateWithLifecycle (Compose) / repeatOnLifecycle (View),
            with the WhileSubscribed(5_000) policy left in the ViewModel
2. One-shot: LaunchedEffect keyed by what changes (Unit only when truly once)
3. Events:  LaunchedEffect + replay-0 flow, or channel-backed when loss is fatal
4. Callbacks: rememberCoroutineScope, never a hand-rolled scope (pair 14.4)
5. Tests:   the sharing policy is asserted with a real subscription (pair 13.3),
            in both vocabularies -- the policy is ViewModel-side either way
```

---

## 22. Snippet index and cross-references

An index of the pairs and examples this file carries, for pasting into review comments. The section 15 tables remain the decision layer; this index is the citation layer.

| Anchor | One-line summary |
|---|---|
| Pair 6.1-6.4 | thread hops, pool limits, immediacy, dispatcher injection |
| Pair 7.1-7.2 | virtual time and the two test dispatchers |
| Pair 8.1-8.3 | cold re-execution, callbackFlow symmetry, shareIn boundaries |
| Pair 9.1-9.4 | stateIn policy, event replay, buffer policy, immutability |
| Pair 10.1-10.4 | combine, flatMapLatest, concat/merge, zip alignment |
| Pair 11.1-11.4 | buffer, conflate, collectLatest, emit vs tryEmit |
| Pair 12.1-12.4 | retry filters, backoff, catch order, timeout budgets |
| Pair 13.1-13.3 | collector API, virtual time, sharing-policy tests |
| Pair 14.1-14.5 | the five classic scope leaks |
| Section 16 | dispatcher deep-dive table and the six decision questions |
| Pair 17.1-17.3 | ordered outbox, bounded merge, inner error boundaries |
| Scenario 18.1-18.5 | replay/buffer policy interactions and session resets |
| Pair 19.1-19.5 | subscriber leaks, resume duplication, unbounded queues, Handler bridges, NonCancellable misuse |
| Example 20.1-20.5 | backoff, deadline, ticker, silence, real-clock escape |
| Pair 21.1-21.2 | View/Compose collection mappings, launchWhenStarted retirement |

Cross-references: the short operational answers live in the FAQ's coroutines group (`../faq/android-faq.md`, Q27-Q37); the checkable contracts are R-AND-23 to R-AND-32 in `../rules/android-rule-catalog.md`; the reasoning layer is `../laws/android-architecture-laws.md`; the Compose-side state composition is [android-compose-ui-states.md](android-compose-ui-states.md); and the six-part worked topics referenced above live in the examples file. When a situation matches no row in section 15 or 16, it is a design discussion -- take it to the laws file, and record the resolution the way section 1's reading contract records everything else: as a pair, with the failure mode named.
