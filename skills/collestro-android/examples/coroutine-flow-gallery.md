# Coroutine and Flow Gallery (Collestro Android)

Collestro Android -- concurrency gallery. Twenty-two annotated coroutine and Flow pairs, one per recurring scenario: the click that leaks, the collector with no teardown, the job `init` forgot, retry and timeout wiring, hot-flow policy, parallel decomposition, races, main-thread discipline, polling, debounce, API-shape choices, mutual exclusion, cancellation hygiene, exception plumbing, and the saved-state round trip. Every pair is scenario-shaped: it starts from the task ("send a beacon on click", "stop double-submit"), shows the broken version that compiles and passes a manual test, and shows the minimal corrected version.

The machinery behind every pair here lives in [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) -- scope anatomy, exception propagation, cancellation cooperation, hot-flow policy. Where that file already has the generalized pair (its 14.1 for `GlobalScope`, its 5.3 for `NonCancellable`), this file links to it and keeps only the scenario. The lifecycle and saved-state side of Pair 22 lives in [../references/lifecycle-and-state-depth.md](../references/lifecycle-and-state-depth.md). The six-part topics (effects, ViewModel state, flow combination) live in [annotated-kotlin-examples.md](annotated-kotlin-examples.md). Rules R-AND-23 to R-AND-32 (`../rules/android-rule-catalog.md`) and FAQ Q27-Q37 (`../faq/android-faq.md`) are the contracts and short answers this gallery demonstrates.

## Table of contents

- [1. What this file is](#1-what-this-file-is)
- [2. Pair 1: GlobalScope in a click handler](#2-pair-1-globalscope-in-a-click-handler)
- [3. Pair 2: the collector with no teardown](#3-pair-2-the-collector-with-no-teardown)
- [4. Pair 3: the uncancelled job launched in init](#4-pair-3-the-uncancelled-job-launched-in-init)
- [5. Pair 4: catch versus catch-and-continue semantics](#5-pair-4-catch-versus-catch-and-continue-semantics)
- [6. Pair 5: retryWhen backoff that actually backs off](#6-pair-5-retrywhen-backoff-that-actually-backs-off)
- [7. Pair 6: conflate on a command stream drops commands](#7-pair-6-conflate-on-a-command-stream-drops-commands)
- [8. Pair 7: stateIn versus shareIn policy choices](#8-pair-7-statein-versus-sharein-policy-choices)
- [9. Pair 8: a timeout around the network call](#9-pair-8-a-timeout-around-the-network-call)
- [10. Pair 9: parallel decomposition with async and await](#10-pair-9-parallel-decomposition-with-async-and-await)
- [11. Pair 10: the race between two clicks](#11-pair-10-the-race-between-two-clicks)
- [12. Pair 11: the database write off the main thread](#12-pair-11-the-database-write-off-the-main-thread)
- [13. Pair 12: polling with a flow](#13-pair-12-polling-with-a-flow)
- [14. Pair 13: debounced search from the UI](#14-pair-13-debounced-search-from-the-ui)
- [15. Pair 14: one-shot versus stream API design](#15-pair-14-one-shot-versus-stream-api-design)
- [16. Pair 15: channel versus flow](#16-pair-15-channel-versus-flow)
- [17. Pair 16: a mutex around shared state](#17-pair-16-a-mutex-around-shared-state)
- [18. Pair 17: cancellation in finally](#18-pair-17-cancellation-in-finally)
- [19. Pair 18: runInterruptible for blocking IO](#19-pair-18-runinterruptible-for-blocking-io)
- [20. Pair 19: exception handler propagation](#20-pair-19-exception-handler-propagation)
- [21. Pair 20: test dispatchers and virtual time](#21-pair-20-test-dispatchers-and-virtual-time)
- [22. Pair 21: flow collection in lifecycleScope with repeatOnLifecycle](#22-pair-21-flow-collection-in-lifecyclescope-with-repeatonlifecycle)
- [23. Pair 22: the saved-state round trip with coroutines](#23-pair-22-the-saved-state-round-trip-with-coroutines)
- [24. Pair index and cross-references](#24-pair-index-and-cross-references)
- [25. Pair 23: emit from another context](#25-pair-23-emit-from-another-context)
- [26. Pair 24: runBlocking at startup](#26-pair-24-runblocking-at-startup)
- [27. Pair 25: the missing SupervisorJob kills siblings](#27-pair-25-the-missing-supervisorjob-kills-siblings)
- [28. Pair 26: bridging a callback with suspendCancellableCoroutine](#28-pair-26-bridging-a-callback-with-suspendcancellablecoroutine)
- [29. Pair 27: cancelChildren to reset in-flight work](#29-pair-27-cancelchildren-to-reset-in-flight-work)
- [30. Pair 28: bounded fan-out with async](#30-pair-28-bounded-fan-out-with-async)
- [31. Pair 29: per-attempt timeout with an overall deadline](#31-pair-29-per-attempt-timeout-with-an-overall-deadline)
- [32. The quick decision table](#32-the-quick-decision-table)

## 1. What this file is

### 1.1 The gallery format

Each pair below has the same seven parts, compressed compared to the six-part topics in `annotated-kotlin-examples.md`: a two-to-four-line scenario, a broken block whose comments all start `// PROBLEM:`, a short "why it breaks", a corrected block whose comments all start `// WHY:`, a short "why the fix holds", one-to-three edge cases, and cross-references into the depth reference, the rules, and the FAQ. The format exists for review: a reviewer can paste one section as the evidence for a comment citing the rule the pair demonstrates.

### 1.2 Relationship to the other concurrency files

The depth reference explains *how the machine works* and carries the generalized pairs; this file carries *the scenario you are actually in*. If a pair here feels too specific, its cross-references point at the general version; if the depth reference feels too abstract, the pair here is the worked instance. Neither file restates the other: where both cover a topic (retry, timeout, virtual time), the depth reference holds the operator-level detail and the decision table, and the pair here holds the screen-level shape. The saved-state pair (22) is the bridge file's twin: its state-side mechanics live in `../references/lifecycle-and-state-depth.md`, sections 4 and 5.

### 1.3 How to use it in review

Find the pair by scenario, not by operator: "two clicks racing" is Pair 10 even if the fix turns out to be about jobs, and "my flow stops after one item" is Pair 4 even if the fix is about `catch`. Section 24 indexes the pairs by rule, gate, and FAQ item for exactly this purpose.

## 2. Pair 1: GlobalScope in a click handler

Scenario: a checkout screen must send an analytics beacon when the user places an order, and the beacon should not be cut short if the user navigates away mid-send. `GlobalScope` looks like exactly that guarantee.

Broken:

```kotlin
class CheckoutViewModel(
    private val analytics: AnalyticsClient,
) : ViewModel() {

    fun onPlaceOrderClicked(cart: Cart) {
        // PROBLEM: GlobalScope has no owner, no lifetime, and no exception policy
        GlobalScope.launch {
            // PROBLEM: the beacon outlives the ViewModel and can observe a torn-down screen
            analytics.track(
                "order_placed",
                mapOf(
                    "total" to cart.total,
                    "items" to cart.items.size,
                    "screen" to "checkout",
                ),
            )
            // PROBLEM: a hand-rolled retry loop keeps a process-wide coroutine alive
            var attempt = 0
            while (attempt < 5) {
                try {
                    analytics.flush()
                    return@launch
                } catch (e: IOException) {
                    attempt++
                    delay(2_000L * attempt)   // PROBLEM: sleeps in GlobalScope; nobody owns it
                }
            }
        }
    }
}
```

Why it breaks: `GlobalScope` is an escape hatch from structured concurrency (LAW-07). The coroutine outlives the screen and the ViewModel, so it reads state nobody maintains anymore; it runs with no exception handler, so a crash inside it goes to the default handler and kills the process; and because nothing holds the `Job`, no test can step it or cancel it deterministically (R-AND-23, R-AND-50). The `delay` in the retry loop makes the last two lines untestable without real waiting.

Corrected:

```kotlin
// WHY: a process-lifetime scope exists on purpose, is injected, is named, and observes
// its failures -- fire-and-forget that must outlive a screen but not the process
@Module
@InstallIn(SingletonComponent::class)
object ConcurrencyModule {
    @Provides
    @Singleton
    @ApplicationScope
    fun provideApplicationScope(): CoroutineScope =
        CoroutineScope(
            SupervisorJob() + Dispatchers.Default +
                CoroutineName("app-fire-and-forget"),
        )
}

class CheckoutViewModel(
    private val analytics: AnalyticsClient,
    @ApplicationScope private val appScope: CoroutineScope,
) : ViewModel() {

    fun onPlaceOrderClicked(cart: Cart) {
        // WHY: lifetime is stated in the constructor -- "as long as the process"
        appScope.launch {
            analytics.track(
                "order_placed",
                mapOf(
                    "total" to cart.total,
                    "items" to cart.items.size,
                    "screen" to "checkout",
                ),
            )
            // WHY: expected failures are data for metrics, not crashes
            runCatching { analytics.flush() }
                .onFailure { analytics.recordFlushFailure(it) }
        }
        // WHY: if the beacon must survive process death, it is a WorkManager job
        // (lifecycle-and-state-depth.md, section 9), not a longer-lived scope
    }
}
```

Why the fix holds: the scope's lifetime is now a fact the constructor states ("as long as the process"), the supervisor root means one failed beacon cannot cancel the next, and failures are observed data instead of a crash path. Injection keeps the scope swappable in tests (R-AND-47).

Edge cases: if the beacon must survive process death, no in-process scope of any kind is correct -- move it to WorkManager with a unique name. If the beacon must *not* outlive the screen, the scope was the wrong tool and the launch belongs in `viewModelScope`.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pair 14.1 (the generalized `GlobalScope` pair) and section 2 (scope anatomy); R-AND-23; LAW-07; `../faq/android-faq.md` Q27.

## 3. Pair 2: the collector with no teardown

Scenario: a cart badge must update whenever the repository's cart flow emits, so a Fragment starts a collector in `onViewCreated` and never stops it. Manual testing never catches the bug because the first pass always works.

The badge is only the visible half. The invisible half is `invalidateOptionsMenu()` -- a side effect whose correct frequency is exactly once per state change, and whose wrong frequency is a bug the user can feel before they can name it.

Broken:

```kotlin
class CartBadgeFragment : Fragment(R.layout.fragment_cart_badge) {

    private val cartRepository: CartRepository by activityViewModels<CartViewModel>()
        .value.cartRepository   // PROBLEM: indirection aside, the flow is process-wide

    private val badgeScope = CoroutineScope(Dispatchers.Main.immediate)  // PROBLEM: hand-rolled

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        badgeScope.launch {
            // PROBLEM: nothing ever cancels this collector
            cartRepository.cartCount.collect { count ->
                badgeView.text = count.toString()
                // PROBLEM: a side effect that must run once per state now runs once per
                // collector -- and destroyed views re-register it
                if (count > 0) requireActivity().invalidateOptionsMenu()
            }
        }
    }

    override fun onResume() {
        super.onResume()
        // PROBLEM: a second registration path -- onResume runs after onViewCreated and
        // again on every foreground return, stacking another never-cancelled collector
        badgeScope.launch {
            cartRepository.cartCount.collect { badgeView.text = it.toString() }
        }
    }
}
```

Why it breaks: the collector's lifetime is the fragment's *view* lifetime, but its scope's lifetime is not tied to anything the system clears. Every time the view is recreated (back-stack return, nested navigation), a second collector stacks on top of the first: side effects double, a detached `badgeView` is written into, and the leak survives until the fragment object itself dies. R-AND-12 and R-AND-26 exist because this pattern is the single most common flow bug in View-system code.

Named failure modes:

- Two collectors render one badge: the second write wins, the options menu invalidates twice per emission.
- A detached view is written into after `onDestroyView` -- harmless-looking, wrong by contract.
- The `CoroutineScope` field outlives the fragment object on back-stack returns, so the collector count only ever grows.

Corrected:

```kotlin
class CartBadgeFragment : Fragment(R.layout.fragment_cart_badge) {

    private val viewModel: CartViewModel by activityViewModels()

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        // WHY: the collector belongs to the view lifecycle owner, STARTED to STOPPED,
        // so recreation cannot stack collectors and backgrounding stops the work
        viewLifecycleOwner.lifecycleScope.launch {
            viewLifecycleOwner.repeatOnLifecycle(Lifecycle.State.STARTED) {
                viewModel.cartCount.collect { count ->
                    badgeView.text = count.toString()
                    if (count > 0) requireActivity().invalidateOptionsMenu()
                }
            }
        }
    }
    // WHY: no custom scope to cancel -- the owner's scope dies with the view

    private fun render(count: Int) {
        badgeView.text = count.toString()          // WHY: the single write site
        if (count > 0) requireActivity().invalidateOptionsMenu()
    }
}
```

Why the fix holds: `repeatOnLifecycle(STARTED)` cancels the whole collection on stop and restarts it on start, so the collector count always matches the live view count. The scope is the owner's, so there is nothing to manually cancel and nothing to forget.

The deeper property: the collector's lifetime and the side effect's intended lifetime are the same thing -- "while this view exists and the screen is visible". Any mechanism that makes those two lifetimes coincide removes the bug class instead of one instance of it.

Edge cases:

- A side effect that must run exactly once per process (a one-time migration prompt) does not belong in a per-view collector at all -- move it to the ViewModel or an app-scoped worker.
- In Compose, the equivalent pair is `collectAsStateWithLifecycle()` versus bare `collectAsState()` (examples topic 4).
- A badge that must survive process death is state, not collection: persist the count and render it after restore (lifecycle-depth section 4).

Variations and near-misses:

- `launchWhenStarted { }` instead of `repeatOnLifecycle`: the collector pauses but the upstream keeps producing -- Pair 21 owns that variant.
- Collecting in `onCreate` with `lifecycleScope`: the same leak, one clock earlier.
- A `MutableStateFlow` badge instead of the repository flow: hides the bug behind conflation while the side effect still multiplies.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pair 14.3 and section 21 (migration notes); R-AND-12, R-AND-26; `../faq/android-faq.md` Q33.

## 4. Pair 3: the uncancelled job launched in init

Scenario: a stock-ticker ViewModel starts a polling job in `init`, and also restarts polling when the user picks a new symbol. Nobody stores the `Job`, so nothing can stop the old poller.

The failure is not the polling itself -- it is that "replace the running work" is unexpressible. Two pollers write one state, and the interleaving is a bug only a second selection reveals.

Broken:

```kotlin
class TickerViewModel(
    private val marketApi: MarketApi,
) : ViewModel() {

    init {
        // PROBLEM: a launch whose Job is dropped can never be cancelled by name
        launch { pollForever("DEFAULT") }
    }

    fun onSymbolSelected(symbol: String) {
        // PROBLEM: a second poller starts; the first keeps running on the old symbol
        launch { pollForever(symbol) }
    }

    private suspend fun pollForever(symbol: String) {
        while (true) {
            val quote = marketApi.quote(symbol)
            updateQuote(symbol, quote)
            // PROBLEM: no isActive check -- the loop stops only when the whole scope dies
            delay(1_000)
        }
    }
    // PROBLEM: onCleared cancels viewModelScope, which does cancel these -- but only
    // because the scope dies wholesale; the screen's *intent* ("stop the old poller")
    // is unexpressible without the Job reference
}
```

Why it breaks: two pollers now write into the same state from different symbols, interleaving stale and fresh quotes; `pollForever` has no cancellation check of its own, so it only stops when the whole scope dies; and the intent "replace the active poller" cannot be expressed because the handle to the running work was dropped at the launch site. The screen fails under its second event, which is exactly when manual testing stops (examples topic 1's rule).

Named failure modes:

- Stale and fresh quotes interleave from two symbols in one state.
- The refresh button becomes a poller multiplier.
- Battery and network burn while the screen is backgrounded.

Corrected:

```kotlin
class TickerViewModel(
    private val marketApi: MarketApi,
) : ViewModel() {

    private var pollJob: Job? = null   // WHY: the running work has a name and an owner

    init {
        poll("DEFAULT")
    }

    fun onSymbolSelected(symbol: String) {
        poll(symbol)
    }

    private fun poll(symbol: String) {
        pollJob?.cancel()                       // WHY: the old poller stops before the new starts
        pollJob = viewModelScope.launch {
            // WHY: the loop itself is cancellation-aware -- isActive is the belt to the
            // scope-cancel suspenders
            while (isActive) {
                val quote = marketApi.quote(symbol)
                updateQuote(symbol, quote)
                delay(1_000)
            }
        }
    }

    override fun onCleared() {
        // WHY: explicit and nameable -- the poller's death is a decision, not a side effect
        pollJob?.cancel()
    }
}
```

Why the fix holds: there is exactly one poller at any time because the new one cannot start until the old one is cancelled, and `isActive` means the loop also stops on scope cancellation even mid-iteration. The state has a single writer again, which is what R-AND-10 actually protects.

The stored `Job` is also the test seam: with a test dispatcher (Pair 20) a fake advances the loop deterministically, and `pollJob?.cancel()` in a test asserts the poller actually stops -- the dropped-Job version had no handle to assert against.

Edge cases:

- When the "restart" wants to dedupe instead of cancel (same symbol picked twice), check `pollJob?.isActive` first rather than churn.
- When polling should stop while nobody is watching, do not hand-roll it -- a `WhileSubscribed`-backed flow (Pair 12) ties the lifetime to collection.
- If each poll must not overlap the previous request, the guard is a single-flight job (Pair 10), not a longer delay.

Variations and near-misses:

- A `MutableStateFlow` for the symbol plus `flatMapLatest` to derive the poller: the restart becomes data-driven instead of imperative.
- Storing the `Job` but never cancelling on relaunch: the two-poller bug returns on the first symbol change.
- Polling from a `LaunchedEffect(Unit)`: right lifetime, wrong owner -- the screen now owns fetch policy (examples topic 4).

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pair 2.2 (`launch` returns a `Job`) and Pair 14.2; R-AND-10, R-AND-23; `../faq/android-faq.md` Q28.

## 5. Pair 4: catch versus catch-and-continue semantics

Scenario: a messages screen shows cached messages and appends new ones from the network. When the network flow fails, the engineer expects `.catch { }` to "keep the stream going". It does not, and the screen goes silent after the first failure.

The expectation is reasonable and wrong in a specific way: `catch` is terminal mapping, not supervision. The screen degrades into silence -- worse than an error state, because nothing announces it.

Broken:

```kotlin
val messages: Flow<List<Message>> =
    combine(repo.cachedMessages(), repo.incomingMessages()) { cached, incoming ->
        cached + incoming
    }.catch { e ->
        // PROBLEM: intent reads "log and continue", semantics are "log and COMPLETE"
        log(e)
    }

// THE COLLECTOR'S SIDE -- why "complete" is the worst possible outcome here
fun inboxState(): Flow<InboxState> = messages.map { InboxState.Ready(it) }
// PROBLEM: after ONE upstream failure this flow is COMPLETE. No error state, no retry,
// no frame for the user -- the collector waits forever for a value that never comes
// PROBLEM: an empty catch body converts a crash into a slow, invisible data-loss bug
```

Why it breaks: `catch` is terminal mapping. It fires when the upstream throws, emits whatever the lambda emits, and then **completes the collection normally** -- the upstream is not re-subscribed, and nothing will ever arrive again. The screen shows one failure-free frame and then stops updating forever, which is worse than crashing because nobody notices. The same trap applies to `retry`: without a bound it loops, and with `.catch` downstream of a cold source it never restarts the source.

Named failure modes:

- One failure ends the stream: no error state, no retry, a permanently silent inbox.
- `retry` placed downstream of `catch` re-subscribes a stream that already completed -- the restart never happens.
- An empty `catch { }` hides the failure from dashboards and crash reporters alike.

Corrected:

```kotlin
// WHY: "catch and continue" is spelled as a flow that RE-SUBSCRIBES after failure,
// with a bounded pause -- the upstream restarts, the UI keeps receiving
fun incomingWithRecovery(): Flow<List<Message>> =
    repo.incomingMessages()
        .retryWhen { cause, attempt ->
            // WHY: retry re-subscribes the SOURCE -- it must sit between source and catch
            log(cause)
            delay(backoff(attempt))                 // WHY: upstream re-subscribes; see Pair 5
            true                                    // keep trying, bounded by caller cancel
        }
        .catch { e ->
            // WHY: the TERMINAL mapping lives DOWNSTREAM of retry -- when attempts are
            // exhausted, the failure becomes a renderable state instead of an exception
            emitAll(renderInboxError(e))
        }
// ORDER MATTERS: retry first (restart the source), catch last (map the give-up).
// The cache frame for a mid-flight failure comes from the offline-first cache shape
// (examples topic 8) or from emitting the last known snapshot in the catch body.
```

Why the fix holds: `retryWhen` (and `retry`) re-subscribe the upstream on failure, which is the actual meaning engineers want when they write `.catch` expecting continuation; `catch` remains in its true role -- mapping the *terminal* failure into a renderable state before the stream gives up. The screen degrades to cache, retries on a backoff, and keeps its collector alive.

The mental model: `catch` is a terminal operator -- it answers "what does the user see when this is over?". `retry` and `retryWhen` are restart operators -- they answer "should we try again first?". Reading them as the same thing is what produces the silent screen.

Edge cases:

- A cold flow built from Room emits failures per collection, so "continue" is also achieved by simply re-collecting -- the `repeatOnLifecycle` restart does it for free on screen return.
- Do not put an unbounded `true` in `retryWhen` without a delay and a caller-side cancellation path; that is the hammering loop of Pair 5's broken block.
- Terminal mapping that emits a *value* (stale data with a banner) must be distinguishable from fresh data -- model it in the state, not in a null.

Variations and near-misses:

- `catch` placed before `retry`: the restart never triggers because the failure was already consumed and the stream completed.
- `retry(3)` without a delay: bounded but immediate -- three failures as fast as the network allows.
- Catching inside the flow *builder* and re-emitting: legitimate, but it changes the flow's contract for every collector; do it in one named place.
- Swallowing the error in the collector's `try/catch` instead: moves the mapping to the UI layer and multiplies it per screen.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pair 12.3 (`catch` maps the terminal state; retry composes before it) and section 12 (retry and timeout patterns); R-AND-29; `../faq/android-faq.md` Q31.

## 6. Pair 5: retryWhen backoff that actually backs off

Scenario: a price feed reconnects after flaky-network failures, and the engineer wants "retry with backoff, give up after a while". A bare `retry()` reads like the right call.

The four decisions hiding inside "retry": how long to wait, which failures deserve a retry, when to stop, and what the user sees when stopping. Every one of them is a policy the code must state explicitly.

Broken:

```kotlin
val priceFeed: Flow<Price> = flow {
    while (true) {
        emit(api.price(symbol))
        delay(1_000)
    }
}.retry()   // PROBLEM: infinite retries, no delay -- a hammer on a failing endpoint
// PROBLEM: even retry(3) here retries IMMEDIATELY; "backoff" never entered the picture
// PROBLEM: non-transient failures (a 401, a parse error) retry on the same policy --
// a loop that can never succeed but never gives up either
// PROBLEM: when the loop finally exhausts its attempts, the failure escapes as an
// exception into a collector that has no error state modeled
```

Why it breaks: `retry()` with no argument re-subscribes instantly and forever. When the endpoint is down, the app becomes its own denial-of-service client: thousands of requests, battery drain, and the server-side rate limiter starts rejecting everything -- including the requests that would have worked after recovery. `retry(3)` bounds it but still retries with zero delay, which fails three times as fast and looks identical to the user. R-AND-42's "retries are idempotent and bounded" is violated twice.

Named failure modes:

- A thundering herd of one: the app itself, thousands of requests against a dying endpoint.
- Auth and parse failures retried forever under the transient policy.
- Terminal failure surfaces as an unmodeled exception instead of a state.

Corrected:

```kotlin
// WHY: exponential backoff with jitter, a transient-only filter, and a hard cap
private fun backoffDelay(attempt: Long): Long =
    (BASE_DELAY_MS * 2.0.pow(attempt.toDouble()).toLong())
        .coerceAtMost(MAX_DELAY_MS)
        .plus(Random.nextLong(0, JITTER_MS))   // WHY: jitter spreads a thundering herd

fun priceFeed(): Flow<Price> = flow {
    while (true) {
        emit(api.price(symbol))
        delay(1_000)
    }
}.retryWhen { cause, attempt ->
    // WHY: only failures worth retrying retry -- auth errors surface immediately
    val transient = cause is IOException
    if (transient && attempt < MAX_ATTEMPTS) {
        log("feed retry #$attempt in ${backoffDelay(attempt)}ms: ${cause.message}")
        delay(backoffDelay(attempt))     // WHY: the backoff lives INSIDE the predicate
        true                             // re-subscribes the upstream
    } else {
        false                            // WHY: terminal -- downstream `catch` takes over
    }
}.catch { e ->
    emitAll(cachedPricesOrStaleBanner()) // WHY: give-up is a renderable state, not a crash
}
// WHY: the attempts counter resets on the first SUCCESS -- the cap is per episode,
// not per lifetime, so a feed that recovers keeps working for the rest of the session
```

Why the fix holds: the delay inside the `retryWhen` predicate runs before each re-subscription, so the endpoint sees 1s, 2s, 4s... instead of a wall; the transient-only filter stops the loop from retrying a 401 forever; and the cap hands terminal failure to `catch`, which renders a stale-data banner (R-AND-29's single mapping boundary).

The jitter matters more than the exponent: without it, every client that lost the connection at the same moment retries at the same millisecond, and the endpoint's recovery is stamped out by its own clientele. Jitter plus backoff is what turns "retry" into "retry politely".

Edge cases:

- `attempt` is zero-based and counts *this* flow's failures since the last success, so the cap is per-episode, not forever -- a feed that recovers resets the counter.
- When the retry must span screen leaves (reconnect even while backgrounded), the retry loop belongs in the repository's sharing scope, not the screen collector (depth file section 18).
- Retries against a non-idempotent endpoint need an idempotency key or a dedupe on the server; backoff does not make a double-post safe (R-AND-42).

Variations and near-misses:

- `.retryWhen { cause, _ -> cause is IOException }` with no delay: the filter without the pause -- still a hammer.
- Fixed-delay retry: legitimate when the server advertises a `Retry-After`; honor the header first.
- Wrapping the whole flow in `flow { while(true) { try { ... } catch { delay() } } }`: correct behavior, untestable shape -- keep the policy in operators where virtual time can see it (Pair 20).

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pairs 12.1 and 12.2 (backoff composition), section 12 (retry and timeout patterns); R-AND-42; `../faq/android-faq.md` Q31.

## 7. Pair 6: conflate on a command stream drops commands

Scenario: a shopping-cart module emits user commands (`AddItem`, `RemoveItem`, `ApplyCoupon`) through a shared flow; the collector conflates for "performance". Under burst interaction, the cart silently desyncs.

Broken:

```kotlin
// PRODUCER SIDE
val cartCommands = MutableSharedFlow<CartCommand>(extraBufferCapacity = 64)

// CONSUMER SIDE -- in a ViewModel
cartCommands
    .conflate()                 // PROBLEM: conflate DROPS intermediate values
    .collect { command ->
        when (command) {
            is AddItem -> cart.add(command.item)
            is RemoveItem -> cart.remove(command.id)
            is ApplyCoupon -> cart.apply(command.code)
        }
        persist(cart)           // PROBLEM: with drops, persistence never saw the lost ops
    }
```

Why it breaks: `conflate` keeps only the newest value when the collector falls behind -- correct for *state-shaped* streams (the newest position IS the position) and catastrophic for *command* streams, where every value is a distinct fact the consumer must observe. Dropping `RemoveItem(3)` between two `AddItem` calls leaves the cart containing an item the user deleted, and the persisted state matches the lie. The failure only appears when the collector is slower than the emitter, i.e. in real usage with real IO in `persist`.

Corrected:

```kotlin
// COMMANDS: keep every value -- buffer instead of conflate
val cartCommands = MutableSharedFlow<CartCommand>(
    extraBufferCapacity = 64,          // WHY: bounded, suspends emitter only on overflow
    onBufferOverflow = BufferOverflow.SUSPEND,
)

fun observeCart(): Flow<CartSnapshot> = cartCommands
    .onStart { emitAll(repo.snapshot()) }
    .scan(repo.emptySnapshot()) { acc, command -> apply(acc, command) }   // WHY: every op lands
    .distinctUntilChanged()

// PROGRESS: newest-wins is correct here -- a 60fps tick stream is state-shaped
fun uploadProgress(): Flow<Int> = uploader.ticks
    .conflate()                        // WHY: the collector only renders the latest percent
    .map { percent -> percent.coerceIn(0, 100) }
```

Why the fix holds: the command path buffers (bounded, with a policy) so no fact is lost and backpressure is explicit; the progress path conflates because its values are idempotent snapshots of "where are we now". The distinction -- fact streams buffer, state streams conflate -- is the whole decision (R-AND-30).

Edge cases: if the command handler itself is the slow part and older commands are *superseded* (e.g., repeated "scroll to top"), then the stream is state-shaped after all and `collectLatest` (cancel the stale handler) or conflate is right -- classify the stream by what its values mean, not by its throughput. A command stream consumed by exactly one worker may also be a `Channel` (Pair 15).

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pair 11.2 (conflate for state-shaped streams), section 11 (backpressure operators); R-AND-30; `../faq/android-faq.md` Q30.

## 8. Pair 7: stateIn versus shareIn policy choices

Scenario: one ViewModel needs (a) a screen-state flow the UI collects, and (b) a broadcast of sync events that several components listen to. Both were built with the same one-liner template -- and one of them is wrong.

Broken:

```kotlin
// SCREEN STATE
val uiState: StateFlow<SyncUiState> = repo.syncProgress()
    .shareIn(viewModelScope, SharingStarted.Eagerly, replay = 1)   // PROBLEM: wrong shape x3

// EVENT BROADCAST
val syncEvents: SharedFlow<SyncEvent> = repo.syncEvents()
    .shareIn(viewModelScope, SharingStarted.Eagerly, replay = 5)   // PROBLEM: stale replays
```

Why it breaks: three mistakes compound. `Eagerly` starts the upstream at construction and never stops it, so backgrounded screens keep the repository observing Room and issuing network refreshes (R-AND-31's exact complaint). `replay = 1` on what is genuinely a state is fine, but the *type* is `SharedFlow` -- new collectors can emit `null`-free but the API no longer guarantees a current value, breaking `value`-access discipline. And `replay = 5` on the event flow means every screen that opens receives five old events -- "sync finished" toasts pile up from sessions ago (R-AND-04).

Corrected:

```kotlin
// SCREEN STATE: stateIn, WhileSubscribed with a grace period, replay 1 by construction
val uiState: StateFlow<SyncUiState> = repo.syncProgress()
    .stateIn(
        scope = viewModelScope,
        started = SharingStarted.WhileSubscribed(5_000),  // WHY: starts on collect,
        initialValue = SyncUiState.Idle,                  // survives rotation, stops on
    )                                                     // background past the grace period

// EVENT BROADCAST: shareIn, no replay -- subscribers get events FROM NOW ON
val syncEvents: SharedFlow<SyncEvent> = repo.syncEvents()
    .shareIn(
        scope = viewModelScope,
        started = SharingStarted.WhileSubscribed(5_000),
        replay = 0,                        // WHY: events are not state; nothing replays
    )
```

Why the fix holds: `stateIn` is the state shape -- typed `StateFlow`, guaranteed initial value, exactly one replayed current value; `shareIn` with `replay = 0` is the broadcast shape. Both share `WhileSubscribed(5_000)` because both should ride the screen's lifetime: start on first collector, ride out rotation's five-second gap, stop when nobody is listening (R-AND-31).

Edge cases: `Eagerly` is correct for process-lifetime warmups (an app-level cache builder), `Lazily` for subscriptions that should start once and never stop (a cheap self-owned subscription). A grace period longer than 5 seconds is justified only when a screen's collectors legitimately pause longer than that (a video fullscreen handoff); the default exists because it matches the rotation gap.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pairs 8.3, 9.1, 9.2 and section 9; R-AND-25, R-AND-31; `../faq/android-faq.md` Q29.

## 9. Pair 8: a timeout around the network call

Scenario: a detail screen fetches through a repository; QA reports the spinner freezing forever on a dead connection. The fix attempted was `withTimeout` plus a broad `catch` -- which then eats real cancellation too.

Broken:

```kotlin
suspend fun fetchDetail(id: Long): Detail = withTimeout(10_000) {
    api.getDetail(id)
}

// IN THE VIEWMODEL
fun load(id: Long) = viewModelScope.launch {
    _state.value = Loading
    try {
        _state.value = Loaded(fetchDetail(id))
    } catch (e: Exception) {
        // PROBLEM: catches TimeoutCancellationException AND cancellation from scope death;
        // a cancelled ViewModel keeps updating dead state, and the screen may misrender
        _state.value = Error("failed")
    }
}
```

Why it breaks: two different cancellations flow through one `catch (e: Exception)`. `TimeoutCancellationException` (the timeout fired) is a business-relevant failure and deserves the error path; the *scope's* cancellation (user left the screen, `onCleared`) is not a failure at all -- catching it means the coroutine ignores that it was cancelled and writes to dead state (LAW-05), and if the code resumes other suspend calls afterward, it throws `CancellationException` again in worse places. R-AND-27 bans swallowing it for exactly this reason.

Corrected:

```kotlin
suspend fun fetchDetail(id: Long): Detail =
    try {
        withTimeout(DEADLINE_MS) { api.getDetail(id) }
    } catch (e: TimeoutCancellationException) {
        // WHY: ONLY the timeout is mapped; the exception type is the discriminator
        throw DetailDeadlineExceeded(e)
    }

fun load(id: Long) = viewModelScope.launch {
    _state.value = Loading
    try {
        _state.value = Loaded(fetchDetail(id))
    } catch (e: CancellationException) {
        throw e                          // WHY: real cancellation is rethrown, always
    } catch (e: Exception) {
        _state.value = Error(mapToDomain(e))
    }
}
```

Why the fix holds: the timeout is converted into a domain error at the repository boundary (R-AND-28, R-AND-34), the ViewModel's `catch` treats cancellation as pass-through (`throw e`), and every other failure maps into the state machine. For flows, the same rule is spelled with the `timeout` operator's `onTimeout` block, which runs without swallowing upstream cancellation.

Edge cases: `withTimeout` covers one suspension region; a "whole-operation deadline" across several calls composes the timeout at the caller (depth file Pair 12.4 shows the per-attempt versus whole-deadline split). Never wrap `withTimeout` around work that must not be interrupted (a token refresh racing a logout) without considering what a half-finished token means.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pair 5.4, Pair 4.5, Pair 12.4; R-AND-27, R-AND-28; `../faq/android-faq.md` Q32.

## 10. Pair 9: parallel decomposition with async and await

Scenario: a profile screen needs the user, their orders, and their preferences -- three independent network calls. The screen must appear as soon as all three arrive, and one failure should not strand the others.

Broken:

```kotlin
suspend fun loadProfile(userId: Long): ProfileData {
    val user = api.getUser(userId)          // PROBLEM: sequential -- 3 round trips stacked
    val orders = api.getOrders(userId)
    val prefs = api.getPreferences(userId)
    return ProfileData(user, orders, prefs)
}

// ALTERNATIVE BROKEN SHAPE, seen in the wild:
fun loadProfileAsync(userId: Long) {
    GlobalScope.async { api.getUser(userId) }    // PROBLEM: launched, never awaited
    GlobalScope.async { api.getOrders(userId) }  // PROBLEM: failures vanish or crash later
    GlobalScope.async { api.getPreferences(userId) }
}
```

Why it breaks: the sequential version triples latency by construction -- every independent call pays for the ones before it. The async version is worse: unawaited `async` results are computed and thrown away, exceptions sit in the deferred until someone reads it (or crash the process via the default handler), and no caller can ever receive the data (depth file Pair 3.3's exact failure).

Corrected:

```kotlin
suspend fun loadProfile(userId: Long): ProfileData = coroutineScope {
    // WHY: the scope is the structure -- all three run in parallel, ALL are awaited,
    // and a failure in any child fails the scope fast, cancelling the siblings
    val user = async { api.getUser(userId) }
    val orders = async { api.getOrders(userId) }
    val prefs = async { api.getPreferences(userId) }
    ProfileData(user.await(), orders.await(), prefs.await())
}
```

Why the fix holds: `coroutineScope` gives the three `async` blocks a common structured parent: they run concurrently on the caller's dispatcher, `await` retrieves each result, and the first failure cancels the other two and rethrows -- the caller's `catch` (Pair 8's shape) turns that into one error state. No deferred is orphaned; no failure is deferred to nowhere.

Edge cases: when a failure in one call should not cancel the others (render what arrived, mark what failed), wrap each `async` body in a `runCatching` inside a `supervisorScope` and await typed outcomes -- the depth file's Pair 4.4 is the full pattern. Keep decomposition at the data-assembly layer: parallel `async` inside a composable's click handler is a design smell the examples file's topic 5 covers.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pairs 3.1, 3.3, 4.4; R-AND-23; LAW-07; `../faq/android-faq.md` Q28.

## 11. Pair 10: the race between two clicks

Scenario: "Place order" submits a cart. The user double-taps (or taps while the first request is in flight), and two orders are created. The button has no guard because "the network is fast".

Broken:

```kotlin
class CheckoutViewModel(
    private val orders: OrderRepository,
) : ViewModel() {

    fun onPlaceOrderClicked(cart: Cart) {
        // PROBLEM: one launch per click, no guard -- two taps, two orders
        viewModelScope.launch {
            val receipt = orders.place(cart)
            _state.value = _state.value.copy(receipt = receipt)
        }
    }
}

// IN THE COMPOSABLE
Button(
    onClick = { viewModel.onPlaceOrderClicked(cart) },   // PROBLEM: always enabled
) { Text("Place order") }
```

Why it breaks: each click is an independent coroutine; nothing serializes them. Even with a "submitting" spinner, the state flip happens *inside* the coroutine -- after the second click was already dispatched. The duplicate POST is invisible in manual testing on a fast emulator and routine on a real device over a slow network. This is also an idempotency hole: the server sees two create-order calls (R-AND-42's concern), and only one can be undone.

Corrected:

```kotlin
class CheckoutViewModel(
    private val orders: OrderRepository,
) : ViewModel() {

    private var placeOrderJob: Job? = null    // WHY: the in-flight unit has a handle

    val isSubmitting: StateFlow<Boolean> = _state
        .map { it.isSubmitting }
        .distinctUntilChanged()

    fun onPlaceOrderClicked(cart: Cart) {
        // WHY: single-flight guard -- a second click while active is a no-op, not a queue
        if (placeOrderJob?.isActive == true) return
        placeOrderJob = viewModelScope.launch {
            _state.value = _state.value.copy(isSubmitting = true)
            try {
                val receipt = orders.place(cart)
                _state.value = _state.value.copy(receipt = receipt, isSubmitting = false)
            } catch (e: CancellationException) {
                throw e                                    // WHY: never swallow cancellation
            } catch (e: Exception) {
                _state.value = _state.value.copy(error = mapToDomain(e), isSubmitting = false)
            }
        }
    }
}

// IN THE COMPOSABLE: the state also disables the button, belt to suspenders
Button(
    onClick = { viewModel.onPlaceOrderClicked(cart) },
    enabled = !state.isSubmitting,
) { Text("Place order") }
```

Why the fix holds: the guard checks the *job*, which is the truth about whether work is running -- not a boolean that can drift from reality. The state-driven `enabled` covers the UI half (a disabled button cannot launch the race), and the job guard covers programmatic callers and double-taps that land in the same frame. Failure resets the flag on exactly one path because cancellation is rethrown, not handled.

Edge cases: if the second click should *replace* the first (a "refresh" button), the fix is cancel-then-launch (`placeOrderJob?.cancel()` before relaunch), not a guard -- the semantics decide the shape (depth file Pair 5.5). For operations the server must dedupe regardless (payment capture), pair the client guard with an idempotency key; the client alone cannot make the race harmless.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pairs 2.2, 5.5; R-AND-42, R-AND-28; `../faq/android-faq.md` Q28.

## 12. Pair 11: the database write off the main thread

Scenario: an order is confirmed and the DAO insert runs. It works in every test -- until a large order, a slow flash bus, or StrictMode in debug logs "disk I/O on main thread" and the frame drops.

Broken:

```kotlin
class CheckoutViewModel(
    private val dao: OrderDao,          // PROBLEM: the DAO boundary leaks into the ViewModel
) : ViewModel() {

    fun onOrderConfirmed(order: Order) {
        viewModelScope.launch {
            // PROBLEM: viewModelScope defaults to Dispatchers.Main.immediate
            dao.insertBlocking(order)    // PROBLEM: blocking Room call on the main thread
        }
    }
}

// ALTERNATIVE BROKEN SHAPE, in the Application class:
// builder.allowMainThreadQueries()   // PROBLEM: silences the crash by legalizing the bug
```

Why it breaks: `viewModelScope` runs on `Dispatchers.Main.immediate` (depth file Pair 6.3), and the blocking `insertBlocking` freezes that thread for the whole write -- jank on every insert, ANR territory on batch writes. `allowMainThreadQueries()` does not fix anything; it removes the guardrail so the same freeze happens silently and Room's own flow invalidation still needs the worker threads anyway. R-AND-38 and R-AND-55 exist because both shapes are common and both are wrong.

Corrected:

```kotlin
// DAO: suspend methods are the contract -- Room moves them to its own executor
@Dao
interface OrderDao {
    @Insert
    suspend fun insert(order: Order)

    @Query("SELECT * FROM orders ORDER BY placedAt DESC")
    fun observeOrders(): Flow<List<Order>>   // WHY: observation is a Flow; reads are suspend
}

// REPOSITORY: the boundary that owns dispatching
class OrderRepository(private val dao: OrderDao, private val io: CoroutineDispatcher) {
    suspend fun place(order: Order) = withContext(io) {   // WHY: explicit, injectable (R-AND-24)
        dao.insert(order)
    }
}

// VIEWMODEL: no dispatcher knowledge at all
class CheckoutViewModel(private val repo: OrderRepository) : ViewModel() {
    fun onOrderConfirmed(order: Order) {
        viewModelScope.launch {
            repo.place(order)        // WHY: the suspend call is the only shape the UI sees
        }
    }
}
```

Why the fix holds: suspend DAO methods make the main-thread call a compile-time impossibility, the repository's `withContext(io)` is the one place dispatching is decided, and the ViewModel contains no dispatcher vocabulary -- which is what makes it JVM-testable with a test dispatcher (R-AND-47, R-AND-50).

Edge cases: for `suspend` and `Flow` DAO methods, Room already dispatches to its own executors -- adding `withContext(IO)` around them is harmless but redundant; keep the explicit context for *blocking* JDBC-style or file APIs. Batch writes belong in a transaction (`@Transaction` or `withTransaction`) so a failure cannot half-write the order.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pairs 6.1, 6.3; R-AND-38, R-AND-55; `../faq/android-faq.md` Q28, and the StrictMode gate in `../checklists/android-gate-checklists.md`.

## 13. Pair 12: polling with a flow

Scenario: a delivery-tracking screen refreshes a courier's location every 15 seconds until delivered. The first implementation used a `Handler` because "it is not really a stream".

Broken:

```kotlin
class TrackingViewModel(...) : ViewModel() {

    private val handler = Handler(Looper.getMainLooper())   // PROBLEM: framework timer in a VM
    private var runnable: Runnable? = null

    fun startTracking(tripId: Long) {
        val r = object : Runnable {
            override fun run() {
                viewModelScope.launch { refresh(tripId) }    // PROBLEM: two clocks, one truth
                handler.postDelayed(this, 15_000)
            }
        }
        runnable = r
        handler.postDelayed(r, 15_000)
    }
    // PROBLEM: nothing cancels the handler on onCleared; the runnable outlives the screen,
    // keeps hitting the network from a dead ViewModel, and leaks the reference
    // PROBLEM: a second startTracking() stacks a second loop
}
```

Why it breaks: there are now two time bases -- the handler schedules, the coroutine refreshes -- and neither owns cancellation. The handler is not cancelled in `onCleared`, so the loop continues after the screen (and ViewModel) is gone; every tick allocates a coroutine the dead ViewModel then services; and `startTracking` twice means two interleaved loops. This is depth file Pair 19.4's "handler bridge outliving the coroutine", in its most common screen-level costume.

Corrected:

```kotlin
class TrackingViewModel(
    private val api: DeliveryApi,
    private val tripIdProvider: () -> Long,
) : ViewModel() {

    // WHY: polling IS a stream -- a cold flow whose lifetime is its collector's
    fun trackingStatus(intervalMs: Long = 15_000): Flow<TripStatus> = flow {
        while (currentCoroutineContext().isActive) {     // WHY: the loop respects cancel
            emit(api.tripStatus(tripIdProvider()))
            delay(intervalMs)                            // WHY: the pause is cancellable
        }
    }.distinctUntilChanged()                             // WHY: "delivered" stops spamming

    val status: StateFlow<TripStatus> = trackingStatus()
        .stateIn(
            viewModelScope,
            SharingStarted.WhileSubscribed(5_000),       // WHY: polls only while watched
            TripStatus.Loading,
        )
}
```

Why the fix holds: the flow's own loop is cancellation-aware (`isActive` plus a cancellable `delay`), so cancelling the collection stops everything -- no handler to forget. `WhileSubscribed(5_000)` ties polling to an actual watcher: the feed starts when the screen collects, survives the rotation gap, and stops (no requests, no battery) when nobody is listening.

Edge cases: polling must stop at a terminal state -- either the loop checks the last status and completes, or the collector cancels on `Delivered`; a poll that never ends against a finished trip is a bug the server cannot fix for you. When polling must run while backgrounded (a navigation app), the lifetime is a foreground service or a WorkManager periodic job, not a screen collector.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pairs 5.1, 19.4, section 18; R-AND-31; `../faq/android-faq.md` Q30.

## 14. Pair 13: debounced search from the UI

Scenario: search-as-you-type hits the network. The naive fix debounces in the composable, one coroutine per keystroke.

Broken:

```kotlin
@Composable
fun SearchField(viewModel: SearchViewModel) {
    var query by remember { mutableStateOf("") }
    val scope = rememberCoroutineScope()

    OutlinedTextField(
        value = query,
        onValueChange = { q ->
            query = q
            scope.launch {
                delay(300)                    // PROBLEM: one coroutine per keystroke
                viewModel.search(q)           // PROBLEM: none of the earlier ones are cancelled
            }
        },
    )
}

// IN THE VIEWMODEL
fun search(q: String) {
    viewModelScope.launch {
        val results = repo.search(q)          // PROBLEM: late responses overwrite newer ones
        _results.value = results              // PROBLEM: out-of-order arrival = stale screen
    }
}
```

Why it breaks: each keystroke schedules its own delayed search; nothing cancels the previous one, so ten coroutines hit the network for ten prefixes of the same word, and whichever response arrives last -- often the *first*, shortest query -- wins the screen. The debounce lives in the wrong layer too: recomposition code now owns request policy, which makes the policy untestable at the ViewModel level (R-AND-50) and duplicated for every screen that searches.

Corrected:

```kotlin
class SearchViewModel(private val repo: SearchRepository) : ViewModel() {

    val query = MutableStateFlow("")

    val results: StateFlow<SearchResults> = query
        .debounce(300)                              // WHY: one debounce, in the state layer
        .flatMapLatest { q ->                       // WHY: a new query CANCELS the old request
            if (q.isBlank()) flowOf(SearchResults.Empty)
            else repo.search(q)
        }
        .stateIn(
            viewModelScope,
            SharingStarted.WhileSubscribed(5_000),
            SearchResults.Empty,
        )

    fun onQueryChanged(q: String) { query.value = q }   // WHY: the UI's whole job
}

// IN THE COMPOSABLE: no policy, no scope, no delay
OutlinedTextField(
    value = state.query,
    onValueChange = viewModel::onQueryChanged,
)
```

Why the fix holds: `debounce` collapses the keystroke storm to one emission per 300 ms pause; `flatMapLatest` cancels the in-flight request the moment a newer query arrives, so out-of-order arrivals are impossible -- the newest query owns the screen by construction; and the policy lives in one testable place with virtual time (Pair 20).

Edge cases: debounce only the *request*, never the field's echo -- the text the user typed must render per keystroke, which is why `query` and `results` are separate flows. Empty and blank queries short-circuit before the network; a "minimum 2 characters" rule belongs in the same `flatMapLatest` guard. For DB-backed local search, debounce is often unnecessary -- Room queries are cheap and `flatMapLatest` alone is enough.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pair 10.2 (`flatMapLatest` for search-as-you-type), Pair 13.2 (virtual time for debounce); R-AND-30, R-AND-50; `../examples/annotated-kotlin-examples.md` topic 6.

## 15. Pair 14: one-shot versus stream API design

Scenario: a repository interface grows "one of everything": every read is a `Flow`, every caller wraps `first()`, and nobody can tell which calls are observable contracts and which are just functions that happen to return flows.

Broken:

```kotlin
interface OrderRepository {
    // PROBLEM: one-shot reads disguised as streams -- every caller must know that
    // collecting once is the intent, and every cold flow re-runs its source per collector
    fun currentCart(): Flow<Cart>
    fun order(id: Long): Flow<Order?>
    fun placeOrder(draft: OrderDraft): Flow<Receipt>   // PROBLEM: a command as a stream

    // PROBLEM: the observable half is missing -- UI that wants updates must re-call
    // currentCart() on a timer or after every mutation
    suspend fun observeCart(): Cart
}
```

Why it breaks: commands (`placeOrder`) as flows invite collectors to "run it once per subscriber" -- a double-submit generator (Pair 10). One-shot reads as flows make cold-flow semantics a trap: `order(id)` re-executes per collector, so two collectors on one screen issue two fetches, and `first()` hides the fact that the value is a snapshot, not a subscription. Meanwhile the *actual* stream (cart updates) is a suspend function, so UIs poll or re-fetch manually. The API shape, not the caller, owns these semantics.

Corrected:

```kotlin
interface OrderRepository {
    // ONE-SHOT: suspend, verb-named, returns the value once -- call sites are obvious
    suspend fun currentCart(): Cart
    suspend fun order(id: Long): Order?
    suspend fun placeOrder(draft: OrderDraft): Receipt   // WHY: a command is a function

    // STREAM: observe-named, cold flow, re-runs per collector BY CONTRACT --
    // callers who want "latest while watching" wrap it in stateIn (Pair 7)
    fun observeCart(): Flow<Cart>
    fun observeOrder(id: Long): Flow<Order?>
}
```

Why the fix holds: the signature now carries the semantics -- `suspend` + verb for one-shot commands and reads, `observe*` + `Flow` for subscriptions. `first()` disappears from call sites because nobody needs to hack a snapshot out of a stream, and no collector can accidentally execute a command twice. When a screen needs "the cart and its updates", it calls both, and the offline-first cache makes the first call instant (examples topic 8).

Edge cases: a "one-shot" read that is really a cache-then-refresh belongs to the offline-first pattern (`emit` cached value, then the network result) and stays a flow with a name that says so. A command that streams progress (upload percent) is a flow of *progress*, not a streamed command -- name it `uploadWithProgress` and return the progress flow while the completion is a separate suspend call or a terminal value.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pair 8.1 (cold flows re-execute per collector), section 8 (the builders); R-AND-02, R-AND-39; `../examples/annotated-kotlin-examples.md` topic 8.
## 16. Pair 15: channel versus flow

Scenario: a background worker consumes photo-upload jobs produced by screens and sync workers. The team piped everything through `MutableSharedFlow` -- including the state the UI renders -- and now some values vanish, some collectors receive duplicates, and nobody can say which is intended.

Broken:

```kotlin
// ONE primitive for two different jobs
val uploadJobs = MutableSharedFlow<UploadJob>(replay = 0)     // PROBLEM: work as broadcast
val uploadState = MutableSharedFlow<UploadState>(replay = 0)  // PROBLEM: state as broadcast

// PRODUCER
suspend fun enqueue(job: UploadJob) {
    uploadJobs.emit(job)      // PROBLEM: nobody collecting? the job is dropped forever
}

// CONSUMER (a worker launched once)
uploadJobs.collect { job ->
    uploader.run(job)         // PROBLEM: a second consumer (debug screen, retry helper)
}                             // would STEAL jobs -- SharedFlow fans out, not rounds-robin
```

Why it breaks: the two streams have opposite semantics and one primitive serves neither. Work items are *consumed exactly once*: `SharedFlow` with no replay drops items when no one is collecting and delivers every item to *every* collector, so two consumers double-process a job. State is *broadcast with a current value*: replay-0 means a late subscriber never learns the upload is 60% done. Both bugs are silent until the collector count changes -- a debug screen, a second worker, a re-subscription.

Corrected:

```kotlin
// WORK QUEUE: a Channel -- consumed exactly once, buffered, backpressured
private val jobs = Channel<UploadJob>(capacity = 32)   // WHY: bounded work queue

suspend fun enqueue(job: UploadJob) {
    jobs.send(job)             // WHY: suspends when full -- the queue is the backpressure
}

suspend fun runWorker() = coroutineScope {
    for (job in jobs) {        // WHY: exactly-once consumption, closes with the channel
        try {
            uploader.run(job)
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            jobs.send(job.copy(retry = job.retry + 1))   // WHY: requeue, bounded by caller
        }
    }
}

// STATE: a StateFlow -- broadcast with a current value, any number of collectors
private val _state = MutableStateFlow(UploadState.Idle)
val state: StateFlow<UploadState> = _state.asStateFlow()   // WHY: everyone sees the latest
```

Why the fix holds: the work queue became a `Channel` -- `send` suspends on a full bounded buffer, `for (job in jobs)` consumes each item once and exits when the channel closes, and requeuing is explicit. The state became a `StateFlow`, so a collector attaching at any moment receives the current snapshot. Each primitive now does exactly one job, and the semantics are visible in the type.

Edge cases: fan-out work (every subscriber must act on every event) is `SharedFlow`'s job -- that is the *broadcast* half, and Pair 7 shows its policy. When the queue must survive process death, neither primitive qualifies: the queue is Room-backed (an outbox table) or WorkManager, and this in-memory pair is only the "while the process lives" layer.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pair 9.2 (channel-backed events), Pair 8.2 (wrapping callbacks), section 18 (outbox with per-item outcomes); R-AND-25; `../faq/android-faq.md` Q29.

## 17. Pair 16: a mutex around shared state

Scenario: two screens and a sync worker all mutate a per-user cart cache. Under concurrency, totals double-count: the read-modify-write of the cache is not atomic across suspensions.

Broken:

```kotlin
class CartCache(private val dao: CartDao) {

    private val lock = Any()                    // PROBLEM: a monitor lock around suspending code

    suspend fun addItem(item: Item) = withContext(Dispatchers.IO) {
        synchronized(lock) {                    // PROBLEM: blocks the thread, not the logic
            val cart = dao.load()               // suspending read...
            dao.save(cart + item)               // ...and suspending write, inside a monitor
        }
    }
}
```

Why it breaks: `synchronized` is a thread-lock, and coroutines are not threads. A coroutine that suspends inside the block (Room IO) releases nothing useful but pins its worker; a *different* coroutine can interleave its own load-save between another's load and save -- the lock guards the block, not the invariant. Worse, holding a monitor across a suspension can deadlock dispatchers, and the compiler does not warn because the suspending calls hide inside the lambda. The race is reproducible exactly when two writers are close in time -- the sync worker and the user's tap.

Corrected:

```kotlin
class CartCache(private val dao: CartDao) {

    private val mutex = Mutex()                 // WHY: a coroutine lock -- suspends, never blocks

    suspend fun addItem(item: Item) = withContext(Dispatchers.IO) {
        mutex.withLock {                        // WHY: the read-modify-write is one unit
            val cart = dao.load()
            dao.save(cart + item)
        }
    }

    // WHY: the single-writer alternative -- all mutations funnel through one coroutine
    // that owns the state; callers send commands instead of sharing the lock
}
```

Why the fix holds: `Mutex.withLock` keeps the lock *across* the suspending calls (it is designed to), so the load and the save are one atomic unit against other `withLock` holders; no thread is pinned while waiting. The single-writer alternative goes further: a `Channel`-fed worker owns all mutations, and the lock disappears because concurrency did (depth file section 18's outbox shape).

Edge cases: `Mutex` serializes writers only if every writer takes it -- a new write path that skips the lock reopens the race, which is why the single-writer shape is preferred when mutations multiply. Do not confuse this with `@Volatile` or `AtomicReference` (single-word atomicity, no multi-step invariants) or with locking the *database* (a transaction is the right tool when the invariant lives in SQL).

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) section 3 (repositories own their scope), section 18 (single-writer outbox); R-AND-10, R-AND-38; `../faq/android-faq.md` Q28.

## 18. Pair 17: cancellation in finally

Scenario: a screen must report "session ended" analytics and close a socket when it stops -- including when the user backs out mid-request and the coroutine is cancelled. The cleanup sits in `finally`, so it must run, right?

Broken:

```kotlin
suspend fun runSession(socket: Socket, analytics: AnalyticsClient) {
    try {
        handshake(socket)
        while (currentCoroutineContext().isActive) {
            val frame = socket.readFrame()
            process(frame)
        }
    } finally {
        // PROBLEM: this is a suspend call in a finally -- when the coroutine is already
        // cancelled, the call refuses to run or throws immediately
        analytics.send("session_ended", durationMs = elapsed())   // silently skipped
        socket.close()
    }
}
```

Why it breaks: when the coroutine reaches `finally` it is *already cancelled*; every suspending call inside it checks cancellation first and throws or returns immediately, so the analytics call never happens and even a `delay` inside cleanup aborts. Non-suspending cleanup (`socket.close()`) survives, which is why the bug hides: the socket closes, the metric does not, and dashboards quietly undercount sessions. Depth file Pair 5.3 names this "cleanup that silently never runs".

Corrected:

```kotlin
suspend fun runSession(socket: Socket, analytics: AnalyticsClient) {
    try {
        handshake(socket)
        while (currentCoroutineContext().isActive) {
            val frame = socket.readFrame()
            process(frame)
        }
    } finally {
        // WHY: NonCancellable makes this region run TO COMPLETION even in a cancelled
        // coroutine -- cleanup is not a cancellation checkpoint
        withContext(NonCancellable) {
            runCatching { analytics.send("session_ended", durationMs = elapsed()) }
            runCatching { socket.close() }
        }
    }
}
```

Why the fix holds: `withContext(NonCancellable)` suspends the cleanup *outside* the cancellation contract -- the block runs to completion even though the coroutine is dying -- while keeping the overall coroutine cancelled (it does not resurrect anything). `runCatching` per step keeps one failing cleanup step from swallowing the next, and the swallowed errors are logged, not lost (R-AND-41's redaction rule applies to what they log).

Edge cases: `NonCancellable` is for short, must-finish cleanup -- never wrap a whole body in it (depth file Pair 19.5 shows that abuse). Cleanup that itself must not be interrupted by a *deadline* (a token revocation call) gets its own `withTimeout` inside the `NonCancellable` region, decided deliberately, not inherited.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pair 5.3, Pair 19.5; R-AND-27; `../faq/android-faq.md` Q32.

## 19. Pair 18: runInterruptible for blocking IO

Scenario: a legacy SDK reads a certificate stream with blocking calls that check nothing -- no cancellation, no timeouts. The screen that launched it can close, but the IO thread stays pinned for minutes.

Broken:

```kotlin
class CertificateLoader(private val legacy: LegacyPkcsApi) {

    suspend fun load(path: String): Certificate =
        withContext(Dispatchers.IO) {
            // PROBLEM: the blocking call ignores cancellation entirely -- cancelling the
            // coroutine leaves the thread blocked inside readCertificate() anyway
            legacy.readCertificate(FileInputStream(path))
        }
}
```

Why it breaks: cancellation is cooperative (LAW-08), and this call does not cooperate: no suspension points, no `isActive` checks, nothing interruptible. `withContext` moves the work off Main but cannot stop it; a cancelled loader leaves the IO dispatcher's limited thread pool (64 threads, depth file Pair 6.2) holding a zombie read -- repeat it a few times and unrelated IO work starts queueing behind dead requests. The failure is invisible until a slow-storage device or a hung server pin enough threads at once.

Corrected:

```kotlin
class CertificateLoader(private val legacy: LegacyPkcsApi) {

    suspend fun load(path: String): Certificate =
        withContext(Dispatchers.IO) {
            // WHY: runInterruptible maps coroutine cancellation to thread interruption,
            // which blocking IO APIs DO respond to
            runInterruptible {
                FileInputStream(path).use { input ->
                    legacy.readCertificate(input)
                }
            }
        }
}
```

Why the fix holds: `runInterruptible` interrupts the worker thread when the coroutine is cancelled, and `FileInputStream`-style IO throws on interrupt -- so the blocking call ends promptly and the thread returns to the pool. The `use` block still closes the stream in every path, cancelled or not, and the caller's `catch` (Pair 8's shape) converts the resulting exception into a domain error.

Edge cases: `runInterruptible` only helps APIs that respond to `Thread.interrupt()`; a busy-looping native call will not -- for those the honest options are a bounded timeout around the call or replacing the call. Do not use it as a general "make blocking safe" wrapper for code that *does* suspend (double-wrapping coroutines inside `runInterruptible` breaks their dispatching).

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pair 5.2, Pair 6.2; R-AND-32, LAW-08; `../faq/android-faq.md` Q36.

## 20. Pair 19: exception handler propagation

Scenario: after a crash spike, an engineer adds a `CoroutineExceptionHandler` to every `launch` in the app "so it never crashes again". The crashes continue, and now failures are also silent.

Broken:

```kotlin
class OrderViewModel(private val repo: OrderRepository) : ViewModel() {

    private val handler = CoroutineExceptionHandler { _, e ->
        log("swallowed: ${e.message}")          // PROBLEM: a handler on a CHILD is decoration
    }

    fun refresh() {
        viewModelScope.launch(handler) {        // PROBLEM: viewModelScope has its own root;
            val orders = repo.orders()          // this handler never sees uncaught failures
            _state.value = Loaded(orders)       // that propagate to the scope's Job instead
        }
    }
}
```

Why it breaks: `CoroutineExceptionHandler` is consulted only when an exception reaches the *root* of a scope uncaught -- installing it on a child `launch` is a no-op, because the failure first cancels the parent chain and surfaces at `viewModelScope`'s root (whose handler the platform owns). The comment "swallowed" is false: nothing is swallowed; on some paths the exception still reaches the default handler and crashes the process, on others it dies invisibly at a scope the engineer cannot see. Depth file Pair 4.1 is the generalized version; the screen-level error is believing the handler is a `catch`.

Corrected:

```kotlin
// AT THE ROOT of an owned scope: the handler is crash-and-metrics plumbing
val appScope = CoroutineScope(
    SupervisorJob() + Dispatchers.Default + CoroutineName("app") +
        CoroutineExceptionHandler { context, e ->
            crashReporter.record(e, context[CoroutineName])   // WHY: report, do not recover
        },
)

// AT THE OPERATION SITE: recovery happens where the failure is understood
class OrderViewModel(private val repo: OrderRepository) : ViewModel() {

    fun refresh() = viewModelScope.launch {
        try {
            _state.value = Loaded(repo.orders())
        } catch (e: CancellationException) {
            throw e                                  // WHY: cancellation is never an error case
        } catch (e: Exception) {
            _state.value = Error(mapToDomain(e))     // WHY: the one mapping boundary (R-AND-29)
        }
    }
}
```

Why the fix holds: the root handler now sits where the contract says it is consulted -- the root of a scope the app owns -- and its job is reporting, not recovery; the ViewModel catches what it can map into state and rethrows cancellation untouched. Expected failures are recovered at their site; unexpected ones are reported once and loudly, which is what "never crashes again" should have meant.

Edge cases: a root handler on `viewModelScope` is impossible to install (the platform owns that scope) -- one more reason screen code catches its own expected failures (depth file Pair 4.1's note). Handlers never see failures inside `async` (they surface at `await`), so parallel decomposition (Pair 9) must await everything.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pairs 4.1, 4.3, 4.5; R-AND-29, R-AND-27; `../faq/android-faq.md` Q31.
## 21. Pair 20: test dispatchers and virtual time

Scenario: a ViewModel with debounce, retry, and timeout logic must be tested. The first test suite "works" by sleeping.

Broken:

```kotlin
@Test
fun `search debounces`() = runBlocking {
    val vm = SearchViewModel(FakeRepo())      // PROBLEM: real Dispatchers inside the test
    vm.onQueryChanged("kotlin")
    delay(400)                                // PROBLEM: a real 400 ms sleep per assertion
    vm.onQueryChanged("kotlin coroutines")
    delay(400)                                // PROBLEM: and again -- suite now takes seconds
    assertEquals(listOf("kotlin coroutines"), vm.results.value.items)
    // PROBLEM: flaky by design -- CI load stretches the real delays past the assertions
}
```

Why it breaks: the test waits on real time, so it is slow (every `delay` is real), flaky (a loaded CI machine makes 400 ms "not enough"), and blind (a 350 ms bug passes because the sleep outran it). It also inherits the production dispatchers, so `Dispatchers.IO` calls hit real threads and make the test nondeterministic (R-AND-47's injectability rule exists for exactly this).

Corrected:

```kotlin
class SearchViewModel(
    private val repo: SearchRepository,
    private val io: CoroutineDispatcher = Dispatchers.IO,   // WHY: injectable in production
) : ViewModel()

@Test
fun `search debounces and cancels the stale query`() = runTest {
    val dispatcher = StandardTestDispatcher(testScheduler)   // WHY: virtual time, one scheduler
    val vm = SearchViewModel(FakeRepo(), dispatcher)
    val collector = launch { vm.results.collect { records += it } }

    vm.onQueryChanged("kotlin")
    advanceTimeBy(200)                     // WHY: inside the debounce window -- nothing fires
    vm.onQueryChanged("kotlin coroutines") // WHY: the newer query replaces the pending one
    advanceTimeBy(300)                     // WHY: the debounce elapses on virtual time
    advanceUntilIdle()
    assertEquals(listOf("kotlin coroutines"), vm.results.value.items)
    collector.cancelAndJoin()
}
```

Why the fix holds: `runTest` plus a `StandardTestDispatcher` makes every `delay`, `debounce`, `retry` pause, and `withTimeout` advance on *virtual* time -- the test runs in microseconds and is deterministic on any CI. Assertions happen at exact virtual instants, so a 350 ms bug now fails, and the injected dispatcher is the only coupling between production and test time (R-AND-50).

Edge cases: `UnconfinedTestDispatcher` runs eagerly and suits collectors that must observe emissions synchronously; `StandardTestDispatcher` queues and suits flow pipelines (depth file Pair 7.2 compares them). `advanceUntilIdle` hides missed emissions if the code under test is still mid-pipeline -- prefer targeted `advanceTimeBy` steps that mirror the user's timing.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pairs 7.1, 7.2, 13.1, 13.2, section 20; [../references/testing-depth.md](../references/testing-depth.md) section 5 (flow testing patterns); R-AND-47, R-AND-50.

## 22. Pair 21: flow collection in lifecycleScope with repeatOnLifecycle

Scenario: a screen collects the ViewModel's event flow from `onCreate` so it "never misses anything". It never misses anything -- including everything emitted while the screen was backgrounded.

Broken:

```kotlin
class InboxFragment : Fragment(R.layout.fragment_inbox) {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // PROBLEM: collects from CREATED -- the screen is not visible, not interactive,
        // and receives every event emitted while backgrounded
        lifecycleScope.launch {
            viewModel.events.collect { event -> handle(event) }
        }
    }
}
```

Why it breaks: the collector runs from `CREATED` through backgrounded `STOPPED` and back. Events emitted while the user was elsewhere queue up (or vanish, per the flow's buffer policy -- depth file section 18), so on return the screen processes a backlog the user never asked for: stale toasts, re-navigation to old destinations, double side effects. `launchWhenStarted` is the tempting half-fix and shares the flaw -- it pauses the collector but keeps the upstream alive, so buffers still fill (depth file Pair 21.2's exact subject).

Corrected:

```kotlin
class InboxFragment : Fragment(R.layout.fragment_inbox) {

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        // WHY: the collection's lifetime IS the visible lifetime -- cancelled on stop,
        // restarted on start, and the upstream stops with it (WhileSubscribed upstreams)
        viewLifecycleOwner.lifecycleScope.launch {
            viewLifecycleOwner.repeatOnLifecycle(Lifecycle.State.STARTED) {
                launch { viewModel.events.collect { event -> handle(event) } }
                launch { viewModel.uiState.collect(::render) }
            }
        }
    }
}

// COMPOSE EQUIVALENT: collectAsStateWithLifecycle() -- same contract, one call
```

Why the fix holds: `repeatOnLifecycle(STARTED)` cancels the whole block on stop and relaunches it on start, so backgrounded emissions are never delivered, the upstream shuts down with the collector, and re-entry always renders the *current* state. The collector count can never exceed the live view count, which retires the duplicate-collector family of bugs (Pair 2) by construction.

Edge cases: events that must survive backgrounding are state in the handle, not flow emissions (Pair 22; lifecycle-depth section 4.6) -- repeatOnLifecycle does not make events durable, it makes them *current*. One-shot work that must complete even when the user leaves mid-flight belongs to the ViewModel or WorkManager, not to a lifecycle-scoped collector.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pair 14.3, Pair 21.2, section 21; [../references/lifecycle-and-state-depth.md](../references/lifecycle-and-state-depth.md) section 2; R-AND-12, R-AND-26; `../faq/android-faq.md` Q33.

## 23. Pair 22: the saved-state round trip with coroutines

Scenario: a trip-detail screen shows a route list with a selected stop. The screen loads via coroutine, the user picks a stop, the app is backgrounded, the system kills it, the user returns. Everything must come back.

Broken:

```kotlin
class TripViewModel(private val api: TripApi) : ViewModel() {

    val stops = MutableStateFlow<List<Stop>>(emptyList())
    val selectedStopId = MutableStateFlow<Long?>(null)   // PROBLEM: live-only selection

    init {
        viewModelScope.launch {
            // PROBLEM: recompute-from-scratch is fine, but nothing anchors the restore:
            // no id, no selection, no scroll -- the user lands on stop 1 of a dead screen
            stops.value = api.getStops(tripIdGlobal)     // PROBLEM: identity from a global
        }
    }
}
```

Why it breaks: after death the fresh ViewModel has an empty `StateFlow`, the selection is gone, and the trip id itself came from a global that died with the process -- the restored screen may not even be showing the right trip. LAW-04's contract is violated at three points: identity, content anchor, and selection. The coroutines are fine; the *state* they load into has no restore story.

Corrected:

```kotlin
class TripViewModel(
    private val repo: TripRepository,
    savedStateHandle: SavedStateHandle,                  // WHY: the restore contract, in full
) : ViewModel() {

    // WHY: identity comes from the route via the handle (R-AND-09)
    val tripId: Long = checkNotNull(savedStateHandle[TRIP_ID_KEY])

    // WHY: the selection survives death because it is written through the handle
    val selectedStopId: StateFlow<Long?> =
        savedStateHandle.getStateFlow(KEY_SELECTED_STOP, null as Long?)

    val uiState: StateFlow<TripUiState> = repo.observeStops(tripId)
        .map { stops -> TripUiState.Ready(stops, savedStateHandle[KEY_SELECTED_STOP]) }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), TripUiState.Loading)

    fun onStopSelected(stopId: Long) {
        savedStateHandle[KEY_SELECTED_STOP] = stopId     // WHY: one write = state + restore point
    }
}

// UI: scroll position rides LazyListState's own saveable support (lifecycle-depth 7)
```

Why the fix holds: identity comes from the route through the handle; content rehydrates from the repository (Room-backed, so the first frame can come from cache); the selection is a handle key written at change time; and scroll position rides the composition's saveable registry. Every tier (section 3.1 of the lifecycle reference) holds exactly what it is good at, and death restores each one.

Edge cases: the selection id must be validated against the rehydrated list at render time (a stale release or a changed list must degrade to no-selection, not crash -- lifecycle-depth 4.8). Selection sets too large for the handle cap overflow into Room; the handle holds the id of the "selection document", not the set.

Cross-references: [../references/lifecycle-and-state-depth.md](../references/lifecycle-and-state-depth.md) sections 3.1, 4, 5 (mechanics and recovery patterns), section 11 (the round-trip test); R-AND-09; LAW-04; `../faq/android-faq.md` Q34.

## 24. Pair index and cross-references

### 24.1 The pairs, indexed

| Pair | Scenario | Rules | Machinery lives in |
|---|---|---|---|
| 1 | GlobalScope in a click handler | R-AND-23 | depth 14.1 |
| 2 | The collector with no teardown | R-AND-12, R-AND-26 | depth 14.3 |
| 3 | The uncancelled job launched in init | R-AND-10 | depth 2.2, 14.2 |
| 4 | catch versus catch-and-continue | R-AND-29 | depth 12.3 |
| 5 | retryWhen backoff | R-AND-42 | depth 12.1, 12.2 |
| 6 | Conflate drops commands | R-AND-30 | depth 11.2 |
| 7 | stateIn versus shareIn policies | R-AND-25, R-AND-31 | depth 8.3, 9.1, 9.2 |
| 8 | Timeout around the network | R-AND-27, R-AND-28 | depth 5.4, 12.4 |
| 9 | Parallel decomposition | R-AND-23 | depth 3.1, 3.3, 4.4 |
| 10 | The race between two clicks | R-AND-42 | depth 2.2, 5.5 |
| 11 | Database write off the main thread | R-AND-38, R-AND-55 | depth 6.1 |
| 12 | Polling with a flow | R-AND-31 | depth 5.1, 19.4 |
| 13 | Debounced search from the UI | R-AND-30, R-AND-50 | depth 10.2, 13.2 |
| 14 | One-shot versus stream API design | R-AND-02, R-AND-39 | depth 8.1 |
| 15 | Channel versus flow | R-AND-25 | depth 9.2, 18 |
| 16 | Mutex around shared state | R-AND-10, R-AND-38 | depth 3, 18 |
| 17 | Cancellation in finally | R-AND-27 | depth 5.3, 19.5 |
| 18 | runInterruptible for blocking IO | R-AND-32 | depth 5.2, 6.2 |
| 19 | Exception handler propagation | R-AND-27, R-AND-29 | depth 4.1, 4.3 |
| 20 | Test dispatchers and virtual time | R-AND-47, R-AND-50 | depth 7, 13.1-13.2; testing-depth 5 |
| 21 | repeatOnLifecycle collection | R-AND-12, R-AND-26 | depth 14.3, 21.2 |
| 22 | The saved-state round trip | R-AND-09, LAW-04 | lifecycle-depth 4, 5, 11 |

### 24.2 Symptom to pair

| Symptom | Start at |
|---|---|
| "It crashed after I left the screen" | Pairs 1, 3, 19 |
| "The screen updates twice / side effects fire twice" | Pairs 2, 21 |
| "Values disappear under load" | Pairs 6, 15 |
| "My flow stops after the first failure" | Pairs 4, 5 |
| "Two orders / two submits" | Pair 10 |
| "Jank when writing to the database" | Pair 11 |
| "Stale results overwrite fresh ones" | Pairs 13, 9 |
| "Battery drain from background polling" | Pairs 12, 7 |
| "Spinner never resolves" | Pair 8 |
| "Cleanup / metrics missing after cancel" | Pair 17 |
| "IO threads pinned by dead work" | Pair 18 |
| "State lost after backgrounding and returning" | Pairs 22, 21 |
| "Tests sleep and flake" | Pair 20 |

### 24.3 What is deliberately not here

- Operator mechanics and the decision tables behind every fix: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md).
- Six-part worked topics (effects, ViewModel state, flow combination, DI): [annotated-kotlin-examples.md](annotated-kotlin-examples.md).
- The lifecycle and saved-state mechanics Pair 22 leans on: [../references/lifecycle-and-state-depth.md](../references/lifecycle-and-state-depth.md).
- Short answers and troubleshooting trees: `../faq/android-faq.md` (Q27-Q37, and the restore-after-death item).
- Gate-level pass/fail evidence: `../checklists/android-gate-checklists.md`, concurrency gate and test gate.

### 24.4 Extending this gallery

New pairs earn a section when a scenario recurs across reviews -- not when an operator is merely interesting. A new pair keeps the seven-part format, cites the depth reference pair it specializes, indexes itself into 24.1 and 24.2, and links the rule it demonstrates. If the scenario is a *decision* rather than a *bug* (a policy choice, an API-shape choice), the six-part topic format of `annotated-kotlin-examples.md` fits better than this one.

## 25. Pair 23: emit from another context

Scenario: a sync repository streams progress while it pulls: an optimistic first frame, then the network snapshot. The engineer hops to IO around the call and leaves the `emit` inside the same `withContext` block, because the code reads top to bottom that way.

Broken:

```kotlin
class SyncRepository(private val api: SyncApi) {

    fun pullUntilDone(): Flow<SyncEvent> = flow {
        emit(SyncEvent.Started)                     // this one is fine -- builder's own context
        // PROBLEM: the hop and the emission are in one block -- emit now runs in the
        // IO context, not in the context the collector provided
        withContext(Dispatchers.IO) {
            val snapshot = api.pull()
            persist(snapshot)
            emit(SyncEvent.Ready(snapshot))         // PROBLEM: emission from another context
        }
    }
}

// IN THE VIEWMODEL -- where the crash actually surfaces
class SyncViewModel(private val repo: SyncRepository) : ViewModel() {

    val syncState: StateFlow<SyncState> = repo.pullUntilDone()   // collected on Main
        .map { SyncState.from(it) }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), SyncState.Idle)
    // PROBLEM: the unit test collected on the same dispatcher the builder switched to
    // and passed; the screen collects on Main.immediate and the first cross-context
    // emit throws IllegalStateException("Flow invariant is violated")
}
```

Why it breaks: the flow builders enforce one invariant -- an emission happens in the context the collector provided, because builder and collector share one channel handshake and the invariant is what keeps emissions single-threaded and ordered. `withContext(Dispatchers.IO)` inside the builder switches that context; when the collector runs on `Dispatchers.Main.immediate`, the first cross-context `emit` throws `IllegalStateException: Flow invariant is violated` and the collection dies. The test passed because it collected on the same dispatcher the builder switched to -- the bug is invisible until a real screen collects.

Named failure modes:

- "Works in the unit test, crashes on the screen": a same-dispatcher test cannot see a context mismatch.
- The crash lands on the collector's stack trace, which points at the ViewModel while the fault sits in the repository builder.
- A downstream `buffer(Channel.UNLIMITED)` that silences the symptom instead of declaring the upstream context.

Corrected:

```kotlin
class SyncRepository(
    private val api: SyncApi,
    private val io: CoroutineDispatcher,            // WHY: injectable (R-AND-24)
) {

    fun pullUntilDone(): Flow<SyncEvent> = flow {
        emit(SyncEvent.Started)                     // WHY: every emission is the builder's own coroutine
        val snapshot = api.pull()                   // WHY: the suspend call owns its dispatcher contract
        persist(snapshot)                           // WHY: side effects between emissions stay in the builder
        emit(SyncEvent.Ready(snapshot))
    }.flowOn(io)                                    // WHY: the upstream context is declared ONCE, at the source
    // WHY: flowOn moves everything ABOVE it -- calls and effects -- onto `io`, while the
    // emissions themselves still happen in whatever context the collector brings
}

// WHEN TWO PRODUCERS REALLY MUST EMIT CONCURRENTLY: the source becomes hot
class AuctionFeed(private val socket: SocketGateway, appScope: CoroutineScope) {

    private val bids = MutableSharedFlow<Bid>(extraBufferCapacity = 32)

    fun connect() {
        appScope.launch {                           // WHY: concurrency lives at the source,
            socket.incoming.collect { bids.tryEmit(it) }   // never inside a builder
        }
    }

    val stream: SharedFlow<Bid> = bids.asSharedFlow()
}
```

Why the fix holds: `flowOn` is the sanctioned way to give an upstream a different context -- everything above it runs on `io`, and emissions still occur in the collector's context, so the invariant holds for every collector regardless of the dispatcher it brings. Where two producers genuinely race, the source itself is made hot (`SharedFlow`), and concurrency happens at the source instead of inside a builder that promises single-threaded emission.

The deeper property: the invariant is not an obstacle -- it is the guarantee that downstream never observes interleaved partial emissions from one builder. The escape hatches exist precisely because they buffer through a channel: `callbackFlow` and `channelFlow` convert "many producers, one stream" into an ordered queue instead of an invariant violation.

Edge cases: operator bodies (`map`, `onEach`, `transform`) obey the same rule -- they run in the collector's context unless `flowOn` moves them, so a `withContext` wrapped around an operator one level up is the same bug with a different stack trace. Emission timing is unaffected by `delay`-based loops; only context switches violate the invariant.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) section 8 (the builders) and Pair 8.1; R-AND-24.

## 26. Pair 24: runBlocking at startup

Scenario: cold start needs the persisted session before "anything can work", so `Application.onCreate` calls `runBlocking { sessionStore.load() }`. It passes smoke tests on an emulator and then meets StrictMode and a slow-flash device in the field.

Broken:

```kotlin
class CollestroApp : Application() {

    lateinit var session: Session

    override fun onCreate() {
        super.onCreate()
        // PROBLEM: runBlocking parks the MAIN thread until disk IO returns
        session = runBlocking { sessionStore.load() }
        // PROBLEM: a second blocking call "because it is small" -- the freezes stack
        val flags = runBlocking { flagStore.load() }
        initGraph(flags)
    }
}

// THE EARLIER VARIANT -- a ContentProvider runs BEFORE Application.onCreate
class BootConfigProvider : ContentProvider() {

    override fun onCreate(): Boolean {
        // PROBLEM: the freeze happens before the process finishes starting
        ConfigBootstrap.init(runBlocking { configRepo.load() })
        return true
    }
    // ...query/insert/update/delete stubs omitted
}
```

Why it breaks: `runBlocking` parks the calling thread until the block completes; at startup the calling thread is the main thread during launch-critical work, so every blocked millisecond lands on the startup budget (R-AND-56), StrictMode logs disk-read violations (R-AND-55), and a slow storage device stretches the freeze into an ANR before the first frame. The ContentProvider variant is worse -- its `onCreate` runs before the Application's, freezing the process at its earliest, most contended moment. A `runBlocking` on a thread that a child coroutine also needs (waiting on `Dispatchers.Main` from the main thread) is the deadlock flavor of the same mistake.

Named failure modes:

- StrictMode "disk read on main thread" during launch, triaged as noise and shipped.
- ANR traces clustered at `Application.attachBaseContext` or provider install on low-end devices.
- `lateinit` session fields that force every consumer to know the blocking contract.

Corrected:

```kotlin
@HiltAndroidApp
class CollestroApp : Application() {

    @Inject
    lateinit var bootstrapLoader: BootstrapLoader   // WHY: owns its scope and dispatcher

    override fun onCreate() {
        super.onCreate()
        bootstrapLoader.start()                     // WHY: launch, never await
    }
}

class BootstrapLoader(
    private val sessionStore: SessionStore,
    private val appScope: CoroutineScope,           // WHY: an owned, named scope
) {
    private val _state = MutableStateFlow<Bootstrap>(Bootstrap.Starting)
    val state: StateFlow<Bootstrap> = _state.asStateFlow()

    fun start() {
        appScope.launch {
            _state.value = try {
                Bootstrap.Ready(sessionStore.load())    // WHY: IO on the loader's dispatcher
            } catch (e: CancellationException) {
                throw e
            } catch (e: Exception) {
                Bootstrap.Failed(e)                 // WHY: failure is modeled, not thrown away
            }
        }
    }
}

// CONSUMERS gate on state instead of reading a lateinit field -- the first screen's
// ViewModel awaits on ITS scope, the splash covers the wait, and the main thread
// never parks
suspend fun awaitSession(loader: BootstrapLoader): Session =
    when (val boot = loader.state.first { it != Bootstrap.Starting }) {
        is Bootstrap.Ready -> boot.session
        is Bootstrap.Failed -> throw BootException(boot.cause)
    }
```

Why the fix holds: nothing parks the main thread -- the load runs on an owned scope, consumers gate on a modeled `Bootstrap` state, and the failure path is a state instead of a hung process. Work that genuinely gates the first frame moves to the first screen's load path, where the splash covers the wait and where cancellation (the user quits during boot) is structured rather than fatal.

The mental model: startup has a budget, not a right to block. "Synchronous for convenience" at `onCreate` is the same main-thread freeze Pair 11 guards against in screens -- it is only harder to see because the UI has not appeared yet to jank.

Edge cases: dependency graphs that need a value at construction (an OkHttp interceptor reading the session) take it lazily -- a `StateFlow` read inside the call or a suspend provider -- not at graph-build time. Initialization libraries, WorkManager, and ContentProviders that force early ordering are the audit list for this pattern, and StrictMode's startup mode finds them.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) section 6 (dispatchers) and Pair 6.1; R-AND-55, R-AND-56; `../faq/android-faq.md` Q31.

## 27. Pair 25: the missing SupervisorJob kills siblings

Scenario: a settings screen launches two independent side jobs from one hand-rolled scope -- an export and a theme prefetch. The export hits a disk-full error, and the user reports that the prefetch "also just stopped", plus a crash report neither feature produced on its own.

Broken:

```kotlin
class SettingsViewModel(
    private val exporter: Exporter,
    private val themeStore: ThemeStore,
) : ViewModel() {

    // PROBLEM: a hand-rolled scope with a plain Job root -- one failure cancels the tree
    private val sideJobs = CoroutineScope(Dispatchers.Default)

    fun onExportClicked(folder: Uri) {
        sideJobs.launch {                            // PROBLEM: child of the plain root
            exporter.runAll(folder)                  // PROBLEM: disk-full fails this child...
        }
    }

    fun onPrefetchClicked() {
        sideJobs.launch { themeStore.prefetch() }    // PROBLEM: ...and kills this sibling mid-flight
    }

    // PROBLEM: no handler at the root either -- the export's failure travels past the
    // scope, reaches the process default handler, and crashes the app
    // PROBLEM: nothing cancels the scope in onCleared -- Pair 3's leak, second verse
}
```

Why it breaks: a plain root `Job` makes child failure fatal to the whole tree: the export's `IOException` cancels the root, the root cancels the prefetch mid-flight, and because the failure reaches the scope root uncaught, it also lands in the process default handler -- one feature's expected error becomes a crash plus collateral cancellation. "One operation dies together" is correct inside an operation and wrong across unrelated operations; the supervisor boundary belongs at the ownership boundary (depth Pair 2.3).

Named failure modes:

- One screen action's failure silently cancels every other action that scope owns.
- The crash report blames the prefetch stack while the real cause is the export's uncaught `IOException`.
- The scope is never cancelled, so side jobs outlive the screen and mutate shared stores behind it.

Corrected:

```kotlin
class SettingsViewModel(
    private val exporter: Exporter,
    private val themeStore: ThemeStore,
) : ViewModel() {

    // WHY: SupervisorJob -- siblings are independent; the handler OBSERVES, not recovers
    private val sideJobs = CoroutineScope(
        SupervisorJob() + Dispatchers.Default +
            CoroutineName("settings-side-jobs") +
            CoroutineExceptionHandler { context, e ->
                crashReporter.record(e, context[CoroutineName])   // WHY: report, once
            },
    )

    fun onExportClicked(folder: Uri) {
        sideJobs.launch {
            try {
                exporter.runAll(folder)
            } catch (e: CancellationException) {
                throw e                          // WHY: cancellation is never an error case
            } catch (e: IOException) {
                _exportState.value = ExportState.Failed(mapToDomain(e))  // WHY: expected failure
            }
        }
    }

    fun onPrefetchClicked() {
        sideJobs.launch { themeStore.prefetch() }    // WHY: survives the export's failure
    }

    override fun onCleared() {
        sideJobs.cancel()                        // WHY: the scope's death is a decision
    }
}
```

Why the fix holds: the `SupervisorJob` stops downward propagation into siblings, so the prefetch finishes regardless of the export; the handler at the root reports what escapes (it is consulted exactly because this scope is the root); and expected failures are still mapped at their operation site, so `crashReporter` sees only the genuinely unexpected. `onCleared` cancels the scope, tying its lifetime to the ViewModel's.

The placement rule: `supervisorScope` for independent sections inside one function; a `SupervisorJob` root for independent work streams inside one owner; plain Jobs inside one operation whose halves should fail together. A supervisor inside an operation that must be transactional is the inverse bug -- one half keeps running while the other failed.

Edge cases: supervision is failure isolation, not error handling -- each launch site still maps its own expected failures (R-AND-29's boundary stays). `async` failures never reach the root handler at all; they surface at `await`, so decomposition with deferreds must await everything (Pair 9).

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pair 2.3, Pair 4.2, section 2 (scope anatomy); R-AND-23, R-AND-29; `../faq/android-faq.md` Q37.

## 28. Pair 26: bridging a callback with suspendCancellableCoroutine

Scenario: a legacy auth SDK exposes `login(user, pass, AuthCallback)` with `onSuccess(token)` and `onError(t)`. The repository wraps it as a suspend function; the first wrapper resumes the continuation from both callbacks, never unregisters the listener, and has no answer for an SDK that calls back... never.

Broken:

```kotlin
class AuthRepository(private val sdk: LegacyAuth) {

    suspend fun login(user: String, pass: String): Token =
        suspendCancellableCoroutine { cont ->
            // PROBLEM: both callbacks can resume -- whichever fires second resumes an
            // already-resumed continuation and throws IllegalStateException
            sdk.login(user, pass, object : AuthCallback {
                override fun onSuccess(token: Token) = cont.resume(token)
                override fun onError(e: Throwable) = cont.resumeWithException(e)
            })
            // PROBLEM: nothing unregisters -- after cancellation the SDK still holds
            // the callback; each retry adds a stale listener to the SDK's session
            // PROBLEM: a callback that never fires leaves the caller suspended forever,
            // with no timeout to end it
        }
}

// IN THE VIEWMODEL: the retry button hangs the screen -- the launch never returns,
// the button stays disabled, and no error state ever arrives
```

Why it breaks: `suspendCancellableCoroutine` hands out a continuation with an exactly-once contract -- resume it twice and the second resume throws; never resume it and the caller suspends forever with nothing to save it; and because cancellation is cooperative (LAW-08), a cancelled caller leaves the registration alive inside the SDK, which keeps a reference to a dead screen's callback and, on a later session flush, replays into it. Each failure mode is silent until it is the third retry in a row.

Named failure modes:

- `IllegalStateException("Already resumed")` when an SDK that double-fires races its own callbacks.
- A hung login with no exception and no state change -- the one that support tickets describe as "the button does nothing".
- Listener counts that grow by one per cancelled attempt, found only when the SDK's session dumps its registrations.

Corrected:

```kotlin
class AuthRepository(
    private val sdk: LegacyAuth,
    private val io: CoroutineDispatcher,            // WHY: the SDK is blocking-ish; pin the context
) {

    suspend fun login(user: String, pass: String): Token = withContext(io) {
        withTimeout(LOGIN_DEADLINE_MS) {            // WHY: a silent SDK still ends
            suspendCancellableCoroutine { cont ->
                // WHY: a one-shot adapter folds both callbacks into ONE guarded resume --
                // the continuation can only be resumed once, by construction
                val handle = sdk.login(user, pass) { result ->
                    result.fold(
                        onSuccess = { cont.resume(it) },
                        onFailure = { e ->
                            if (e is CancellationException) cont.cancel(e)
                            else cont.resumeWithException(e)
                        },
                    )
                }
                // WHY: symmetric teardown -- cancellation disposes exactly what
                // registration registered
                cont.invokeOnCancellation { handle.dispose() }
            }
        }
    }
}
// WHY: a chatty SDK that fires a second callback after the first resume lands on a
// completed continuation -- a logged anomaly in debug builds, not a crash
```

Why the fix holds: the adapter makes double-resume structurally impossible (one fold, one resume site), `withTimeout` bounds an SDK that never calls back, and `invokeOnCancellation` unregisters exactly what registration registered -- so a cancelled login leaves nothing behind in the SDK. The exception surface matches Pair 8's catch shape at the ViewModel, and cancellation stays a `CancellationException`, never converted into a "login failed" state.

The mental model: bridging is registration, resumption, and teardown -- three obligations, not one. `callbackFlow` with `awaitClose` (depth Pair 8.2) carries the same three obligations for a *stream* of callbacks; `suspendCancellableCoroutine` is its one-shot sibling, and the same symmetry-or-leak rule applies to both.

Edge cases: callbacks that deliver on the main thread need no dispatcher hop in the wrapper -- resumption moves the caller back to its own context anyway. Do not suspend inside the callback before resuming; do the work after the continuation returns. Never wrap an already-suspend API inside `suspendCancellableCoroutine` -- double-wrapping breaks dispatching, the same edge Pair 18 warns about.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pair 8.2, section 5 (cancellation cooperation); R-AND-32, R-AND-27; `../faq/android-faq.md` Q33.

## 29. Pair 27: cancelChildren to reset in-flight work

Scenario: switching accounts on a workspace screen must cancel everything the screen started -- two searches, an upload, a poller -- while the ViewModel itself stays alive for the new account. The first fix tracks every `Job` in a list; the second calls `viewModelScope.cancel()`.

Broken:

```kotlin
class WorkspaceViewModel(private val repo: WorkspaceRepository) : ViewModel() {

    private val liveJobs = mutableListOf<Job>()     // PROBLEM: bookkeeping parallel to reality

    private fun track(job: Job) {
        liveJobs += job
        job.invokeOnCompletion { liveJobs.remove(job) }   // PROBLEM: two sources of truth
    }

    fun onAccountSwitched(newId: Long) {
        liveJobs.forEach { it.cancel() }             // PROBLEM: anything launched without track()
        liveJobs.clear()                             // survives -- a flow operator's internal
        load(newId)                                  // coroutine, a stateIn upstream, a launch
    }                                                // written last sprint by someone else

    // ALTERNATIVE BROKEN SHAPE, seen in review:
    fun onAccountSwitchedHard(newId: Long) {
        viewModelScope.cancel()                      // PROBLEM: the scope never comes back --
        load(newId)                                  // every later launch is a silent no-op and
    }                                                // the screen looks alive and renders nothing
}
```

Why it breaks: a hand-tracked list drifts from reality the moment one launch site forgets to register -- and flow operators, `stateIn` upstreams, and operator-internal coroutines were never in the list to begin with. `viewModelScope.cancel()` is the worse fix: the scope's root Job is cancelled permanently, every subsequent `launch` starts already-cancelled, and the screen becomes a shell that receives no state. The intent -- "all in-flight work dies, the owner lives" -- is one operation on the scope, not a bookkeeping project.

Named failure modes:

- One untracked launch site resurrects the stale-account bug on the first use after a switch.
- The hard-cancel variant ships as a "fix" and is discovered by a screen that stops responding days later.
- Completion-handler bookkeeping grows until `onCleared` is the only thing that can be trusted.

Corrected:

```kotlin
class WorkspaceViewModel(private val repo: WorkspaceRepository) : ViewModel() {

    fun onAccountSwitched(newId: Long) {
        // WHY: one call cancels EVERY child the screen started; the scope stays usable
        viewModelScope.coroutineContext.cancelChildren()
        accountId.value = newId                      // WHY: the reset is state-driven -- new
    }                                                // work derives from the new account

    // WHEN ONLY ONE GROUP MUST DIE (searches, not the poller): a named generation Job
    private var searchGeneration = Job()

    fun search(query: String) {
        viewModelScope.launch(searchGeneration) {
            results.value = repo.search(query)
        }
    }

    fun onSearchScopeChanged() {
        // WHY: cancel the generation and install a fresh one -- the poller, launched
        // without it, is untouched
        searchGeneration.cancel()
        searchGeneration = Job()
    }
}
```

Why the fix holds: `cancelChildren` operates on the scope's own context -- every child the scope owns dies in one call, including ones no list ever tracked, and the scope remains a valid parent for the next generation. The generation `Job` gives the reset a granularity when a blanket cancel is too much: work launched into it dies together, work outside it survives, and the rule is visible at the launch site.

The nuance worth naming: sharing coroutines started by `stateIn`/`shareIn` in this scope are children too. Under `WhileSubscribed` a cancelled sharing restarts on the next collection, so the reset is self-healing; under `Eagerly` or `Lazily` the upstream stays dead until rebuilt -- which is why blanket `cancelChildren` pairs with `WhileSubscribed` policies, and the generation Job otherwise.

Edge cases: `cancelChildren` cancels but does not join -- if the next step must observe the old work's completion (a compaction before reload), keep per-group Jobs and `cancelAndJoin` them, or await the generation Job itself before proceeding.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) section 2 (scope anatomy), section 3 (structured concurrency in practice); R-AND-23; `../faq/android-faq.md` Q33.

## 30. Pair 28: bounded fan-out with async

Scenario: media sync uploads every pending attachment "in parallel": one `async` per item, `awaitAll` at the end. On the office Wi-Fi it works; on a mid-range device over LTE the app churns, the server rate-limits, and every upload is slower than doing them one at a time.

Broken:

```kotlin
suspend fun syncAttachments(items: List<Attachment>): List<UploadResult> = coroutineScope {
    // PROBLEM: one coroutine per item, no bound -- 400 in-flight requests, 400 live
    // continuations, and a server that starts rejecting everything at once
    items.map { item ->
        async { uploader.upload(item) }
    }.awaitAll()
}

// THE CLOSER LOOK, at review: each async is small, but the COST is the request storm --
// connection-pool churn, 400 idempotency keys in flight at once, and no honest answer
// to "how many uploads are running right now?"
// PROBLEM: the failure blast radius scales with the list -- one 500 cancels every
// sibling mid-upload, so a single flaky object can turn a 90% batch into a 0% batch
```

Why it breaks: `map { async { } }` has no concurrency limit -- the limit lives implicitly in OkHttp's connection pool, which is a queue, not a policy: all 400 coroutines exist, all 400 requests are issued, and the pool's backpressure is invisible to the caller. The server sees a burst sized by the list, rate-limits it, and now every upload retries into the same burst. Latency and failure both get worse with scale, which is the signature of a missing bound rather than a slow endpoint.

Corrected:

```kotlin
class MediaSyncer(private val uploader: Uploader) {

    // WHY: the concurrency limit is a NAMED number, owned where the resource is owned
    private val uploadGate = Semaphore(permits = 6)

    suspend fun syncAttachments(items: List<Attachment>): List<UploadResult> = coroutineScope {
        items.map { item ->
            // WHY: every item gets a coroutine -- order and results are preserved --
            // but only PERMITS of them proceed at once
            async {
                uploadGate.withPermit { uploader.upload(item) }
            }
        }.awaitAll()        // WHY: input-order results; first failure fails the batch fast
    }
}

// THE FLOW-SHAPED ALTERNATIVE, when the items arrive as a stream:
fun syncAttachments(items: Flow<Attachment>): Flow<UploadResult> =
    items.flatMapMerge(concurrency = 6) { item ->
        flow { emit(uploader.upload(item)) }    // WHY: the parameter IS the bound
    }
// WHY: a dispatch-level cap (io.limitedParallelism(n)) is the third tool -- it bounds
// THREADS, not requests; use it when the cost is CPU or blocking, not connections
```

Why the fix holds: the semaphore turns "all at once" into "at most six at once" without giving up decomposition -- results keep input order through `awaitAll`, and the first failure still fails the batch fast inside `coroutineScope`. The bound is visible, tunable, and sits where the resource is owned; the flow variant expresses the same policy as an operator parameter.

The mental model: a concurrency limit is a product and server decision, not an emergent property of a thread pool. The pool decides how many threads exist; the gate decides how many requests are polite. Pair 9 fixed three calls; this pair is what Pair 9 becomes when the list length is data.

Edge cases: if partial success should survive one failure, wrap each body in `runCatching` inside a `supervisorScope` and await typed outcomes (depth Pair 4.4) -- the same shape as Pair 9's edge case. Retries after rate-limit responses belong to the uploader's own policy (Pair 5), not to a wider gate; and the bound belongs to the layer that owns the endpoint, not the caller, or every new caller re-learns the number.

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pair 6.2, Pair 10.3, section 16 (dispatcher selection); R-AND-24, R-AND-42; `../faq/android-faq.md` Q37.

## 31. Pair 29: per-attempt timeout with an overall deadline

Scenario: the detail screen retries transient failures, and product asks for two promises at once: "each attempt fails fast" and "the user never waits more than twelve seconds total". The first implementation wraps the whole retry loop in one `withTimeout`, and the last attempt inherits a sliver of the budget.

Broken:

```kotlin
suspend fun loadDetail(id: Long): Detail =
    withTimeout(DETAIL_TOTAL_MS) {              // PROBLEM: ONE budget wraps EVERY attempt
        var attempt = 0
        while (true) {
            try {
                return withTimeout(PER_ATTEMPT_MS) { api.getDetail(id) }
            } catch (e: IOException) {
                attempt++
                delay(backoffDelay(attempt))    // PROBLEM: backoff eats the shared budget too
            }
        }
    }
// PROBLEM: at t = 9.9s of a 10s budget, attempt N starts with a 100 ms sliver and
// fails with TimeoutCancellationException -- which the UI renders as "network slow",
// when the real answer is "we spent the budget"
// PROBLEM: scope cancellation and budget exhaustion both surface as
// CancellationException here -- one catch cannot tell screen-death from give-up
```

Why it breaks: a timeout is two different promises, and one `withTimeout` collapses them: the outer budget is supposed to answer "when do we give up on the user?", the inner one "when is a single call hopeless?". Wrapped together, the backoff delays and the attempts drain the same pool, so the final attempt starts inside a sliver it cannot use and fails misleadingly -- and the outer `TimeoutCancellationException` is a `CancellationException` subclass, so a careless `catch (e: Exception)` in the ViewModel swallows *scope* cancellation and *budget* exhaustion into one wrong state (Pair 8's trap, now with two sources).

Corrected:

```kotlin
class DetailLoader(
    private val api: DetailApi,
    private val monotonic: MonotonicClock,      // WHY: injectable clock (R-AND-47)
) {

    suspend fun load(id: Long): Detail {
        val startedAt = monotonic.now()         // WHY: the TOTAL budget is owned here, outside
        var attempt = 0                         // the attempt loop, on a monotonic source
        while (true) {
            val remaining = DETAIL_TOTAL_MS - (monotonic.now() - startedAt)
            // WHY: give-up is decided BEFORE an attempt, never mid-attempt -- no slivers
            if (remaining <= 0) throw DetailDeadlineExceeded()
            try {
                // WHY: per-attempt budget = the smaller of the cap and what remains
                return withTimeout(minOf(PER_ATTEMPT_MS, remaining)) { api.getDetail(id) }
            } catch (e: TimeoutCancellationException) {
                attempt++                       // WHY: per-attempt timeout = retry signal
                if (attempt >= MAX_ATTEMPTS) throw DetailDeadlineExceeded(e)
                delay(backoffDelay(attempt))
            } catch (e: CancellationException) {
                throw e                         // WHY: scope death stays scope death
            } catch (e: IOException) {
                attempt++
                if (attempt >= MAX_ATTEMPTS) throw TransientExhausted(e)
                delay(backoffDelay(attempt))
            }
        }
    }
}
```

Why the fix holds: the two budgets have two owners -- the monotonic deadline answers "give up?", checked before each attempt so no attempt starts inside a sliver; the per-attempt `withTimeout` answers "is this call hopeless?" and its failure is a retry signal. `TimeoutCancellationException` is caught specifically before the `CancellationException` pass-through (it is a subclass, so the order matters), which keeps screen death and budget exhaustion on different paths with different states.

The mental model: budget composition is "smallest wins per attempt, outermost owns the end". The same shape in flow operators is `timeout(perAttempt)` under `retryWhen`, with the total riding the collector's own cancellation -- the layering matters more than the tool.

Edge cases: `withTimeoutOrNull` per attempt reads cleanly when "null means retry" -- but the null must become a typed retryable signal before the mapping boundary (R-AND-29), or the absence leaks to the UI. The total deadline lives in the layer that owns retry policy; a repository that silently owns both budgets and the retry loop is where per-layer review questions start. Both budgets advance on virtual time under `runTest`, so the composition is testable without sleeps (Pair 20).

Cross-references: [../references/coroutines-and-flow-depth.md](../references/coroutines-and-flow-depth.md) Pair 12.4, section 12 (retry and timeout patterns); R-AND-28, R-AND-42; `../faq/android-faq.md` Q34.

## 32. The quick decision table

One screen of answers for the review moment when the pair numbers are not at hand: the situation you are about to approve, the shape it should have, and the pair (or reference) that carries the evidence. The depth file's section 15 is the operator-level master tables; this one is the scenario-level short list for Pairs 1-29.

### 32.1 Scope and lifetime

| If the code is... | The shape it should be | Pair |
|---|---|---|
| `GlobalScope.launch` in screen code | injected app scope, or `viewModelScope` when screen-bound | 1 |
| `launch` in `init` with the `Job` dropped | store the `Job`; cancel before relaunch | 3 |
| `Handler`/`Runnable` loop beside a coroutine | one flow, one clock | 12 |
| Hand-rolled `CoroutineScope` in a Fragment | owner's scope + `repeatOnLifecycle` | 2, 21 |
| Side jobs under a plain `Job` root | `SupervisorJob` at ownership boundaries | 25 |
| "Reset everything the screen started" | `cancelChildren` or a generation `Job` | 27 |
| Blocking startup work in `onCreate` | launch on an owned scope; gate consumers on state | 24 |

### 32.2 Dispatchers and blocking

| If the code is... | The shape it should be | Pair |
|---|---|---|
| Disk or network on the main thread | suspend boundary; repository owns `withContext` | 11 |
| `runBlocking` at startup | no blocking at the edge; lazy suspend gate | 24 |
| Blocking legacy call that ignores cancellation | `runInterruptible` on `Dispatchers.IO` | 18 |
| `emit` inside `withContext` in a builder | `flowOn` at the source; emit in builder context | 23 |
| Unbounded `map { async { } }` fan-out | `Semaphore(n)` or `flatMapMerge(concurrency)` | 28 |
| `Thread.sleep` inside a coroutine | `delay` (cancellable), or move real blocking to IO | 24 |
| Hardcoded dispatcher in a ViewModel | injected dispatcher; tests swap it | 11, 20 |

### 32.3 Flow type and sharing

| If the code is... | The shape it should be | Pair |
|---|---|---|
| Screen state exposed to UI | `StateFlow` + `stateIn` + `WhileSubscribed(5_000)` | 7 |
| One-shot events | `SharedFlow` with `replay = 0`, or channel-to-flow | 7, 15 |
| Work items consumed once | bounded `Channel` with a named consumer | 15 |
| Cold flow collected by two screens | shared upstream (`stateIn`) or accept re-execution | 7, 14 |
| One-shot read returned as `Flow` + `first()` | suspend, verb-named function | 14 |
| `Eagerly`/`Lazily` as the default policy | `WhileSubscribed(5_000)` unless warmup is deliberate | 7, 12 |

### 32.4 Shaping and backpressure

| If the code is... | The shape it should be | Pair |
|---|---|---|
| Command stream with `conflate` | bounded buffer; every fact lands | 6 |
| Progress ticks at high frequency | `conflate` or `collectLatest` -- newest wins | 6 |
| Search-as-you-type | `debounce` + `flatMapLatest` in the ViewModel | 13 |
| Periodic refresh | cold flow + `WhileSubscribed`; stop at terminal state | 12 |
| Slow collector, mandatory values | bounded buffer with `SUSPEND` overflow | 6 |
| Side effects per emission | one write site, keyed on state change | 2 |

### 32.5 Errors, cancellation, deadlines

| If the code is... | The shape it should be | Pair |
|---|---|---|
| `catch (e: Exception)` around suspend work | rethrow `CancellationException` first | 8, 19 |
| `.catch { }` expected to "keep the stream going" | `retry`/`retryWhen` before `catch`; catch maps the end | 4, 5 |
| `retry()` bare or `retry(n)` with no delay | backoff + jitter + cap + transient filter | 5 |
| Retry loop under one `withTimeout` | per-attempt timeout; total deadline at the boundary | 29 |
| Suspend cleanup in `finally` | `withContext(NonCancellable)` around the steps | 17 |
| Handler installed on a child `launch` | handler at an owned scope root; recover at the site | 19 |
| Callback bridge around a legacy API | one-shot resume + `invokeOnCancellation` + timeout | 26 |

### 32.6 Structure and testing

| If the code is... | The shape it should be | Pair |
|---|---|---|
| Independent calls awaited sequentially | `coroutineScope` + `async` + `awaitAll` | 9 |
| Siblings that must survive one failure | `supervisorScope` + typed per-item outcomes | 9, 25 |
| Tests that sleep on real time | `runTest` + `StandardTestDispatcher`, virtual time | 20 |
| Assertions on debounce or backoff timing | `advanceTimeBy` steps mirroring user timing | 5, 13, 20 |
| Shared state mutated across suspensions | `Mutex.withLock` or a single-writer owner | 16 |
| Deferreds launched and never awaited | await everything; orphaned failures vanish | 9, 19 |

How to read it: find the row by the code you are reviewing, not the operator it uses -- "two collectors, double side effects" is Pair 2 even when the fix is about scopes. When the row's pair does not exist here, the depth file's section 15 holds the operator-level table, and the rule IDs in each pair's cross-references are the citable contracts. A new row earns its place the way a new pair does (24.4): when the same situation recurs across reviews.
