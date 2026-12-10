# Android Feature Workflows

Collestro Android — workflows layer. Nine end-to-end workflows for the tasks an Android team repeats: building screens, wiring networking and persistence, migrating UI, integrating platform services, structuring modules, and cutting releases. Each workflow carries preconditions, numbered steps with per-step verification, decision points as text diagrams, deliverables, and the failure points that show up in practice.

## Table of contents

- [1. How to run a workflow](#1-how-to-run-a-workflow)
- [2. Workflow 1: New screen end-to-end](#2-workflow-1-new-screen-end-to-end)
- [3. Workflow 2: Network layer with Retrofit and OkHttp](#3-workflow-2-network-layer-with-retrofit-and-okhttp)
- [4. Workflow 3: Local persistence](#4-workflow-3-local-persistence)
- [5. Workflow 4: Migrate an XML screen to Compose](#5-workflow-4-migrate-an-xml-screen-to-compose)
- [6. Workflow 5: Push notifications](#6-workflow-5-push-notifications)
- [7. Workflow 6: Deep links](#7-workflow-6-deep-links)
- [8. Workflow 7: WorkManager background job](#8-workflow-7-workmanager-background-job)
- [9. Workflow 8: Feature module extraction](#9-workflow-8-feature-module-extraction)
- [10. Workflow 9: Release build setup](#10-workflow-9-release-build-setup)
- [11. Workflow selection map and cross-references](#11-workflow-selection-map-and-cross-references)
- [12. Workflow execution record](#12-workflow-execution-record)
- [13. Pre-flight questionnaires](#13-pre-flight-questionnaires)
- [14. Environment and tooling prerequisites](#14-environment-and-tooling-prerequisites)
- [15. Sequencing and pairing](#15-sequencing-and-pairing)
- [16. Rollback and exit criteria per workflow](#16-rollback-and-exit-criteria-per-workflow)
- [17. Pre-run gatekeeper trees](#17-pre-run-gatekeeper-trees)
- [18. Timing, staffing, and feedback loops](#18-timing-staffing-and-feedback-loops)

## 1. How to run a workflow

### 1.1 The fixed structure

Every workflow in this file has the same five parts:

1. **Preconditions** — what must exist or be decided before step 1.
2. **Steps** — numbered actions, each with a **Verify** line: the check that proves the step landed. A step is complete only when its verification passes; "it compiles" is not verification.
3. **Decision points** — branch diagrams in fenced text blocks; the branches cite law and rule IDs.
4. **Deliverables** — the artifacts the workflow must produce (code, tests, docs, evidence).
5. **Common failure points** — the recurring ways this workflow goes wrong, with the symptom to watch for.

### 1.2 Reading the decision diagrams

Decision diagrams are plain text inside code fences so they render everywhere:

```text
Do the screens share this state?
├─ yes → hoist to ViewModel or repository (LAW-02, LAW-03)
└─ no  → keep local with remember (LAW-10)
```

Arrows carry the governing rule or law ID; open the cited file when the branch is non-obvious. Where a decision needs judgment beyond the diagram, the workflow says who decides (tech lead, reviewer) and what evidence to record.

### 1.3 Verification conventions

- **Unit**: JVM test named in the step runs green.
- **Device**: emulator or device action named in the step observed with the expected result.
- **CI**: the named job/step is green on the PR.
- **Evidence**: a screenshot, log excerpt, or checklist entry attached to the PR or the gate checklist (`../checklists/android-gate-checklists.md`).

### 1.4 Choosing a workflow

Start from the task, not the file: section 11 maps tasks to workflows and lists which rules apply where. Workflows compose — a new screen (workflow 1) with a network-backed list reuses workflow 2's steps for the client and workflow 3's for the cache; the composition is explicit in workflow 1's preconditions.

## 2. Workflow 1: New screen end-to-end

**Preconditions.**

- The screen's purpose and entry point are decided (which route or deep link opens it).
- The data it shows is identified, and the repository that owns that data exists (if not, run workflow 2/3 first for the data layer).
- Design inputs exist in some form; if only rough, the state machine is still derivable (states do not need pixel-perfect design).

### Steps

1. **Define the UI state machine.** Write the `sealed interface`/`data class` covering Loading, Empty, Error(retryable/non-retryable), and Ready variants (R-AND-13, `../references/android-compose-ui-states.md`).
   Verify: the type compiles; each variant has a one-line comment saying when it occurs.
2. **Define the ViewModel contract.** Inputs (repositories, use cases), exposed `StateFlow`, callbacks, one-shot events channel (R-AND-02, R-AND-04, R-AND-09).
   Verify: the ViewModel compiles against fakes; `asStateFlow()` at the boundary.
3. **Wire the repository projection.** The ViewModel maps repository streams into UI state with `stateIn(..., WhileSubscribed(5_000), Loading)` (R-AND-31).
   Verify: unit test collects the state through Loading then Ready with a fake repository (R-AND-50).
4. **Build the stateless screen composable.** Values in, callbacks out; exhaustive `when` over the state (R-AND-11).
   Verify: no ViewModel import below the route; the `when` compiles exhaustively.
5. **Write previews per state.** `PreviewParameterProvider` with one entry per variant; dark and 200% font where meaningful (R-AND-19, LAW-12).
   Verify: previews render in the IDE; preview file compiles in CI.
6. **Add semantics and a11y.** Roles, labels, state descriptions, 48 dp targets (R-AND-18, LAW-15).
   Verify: semantics assertions in the UI test; manual TalkBack pass recorded for the flow.
7. **Compose tests.** Semantics-based, no sleeps: drive callbacks, `waitUntil` for transitions (R-AND-51).
   Verify: test passes on emulator; no `Thread.sleep` in the file.
8. **Restore verification.** Navigate deep, input data, `adb shell am kill <package>`, relaunch (LAW-04).
   Verify: list rehydrates from the repository, form draft restores from `SavedStateHandle`; steps recorded as evidence.
9. **Configuration verification.** Rotate, toggle dark mode, change font scale (LAW-06).
   Verify: state preserved, no refetch in logs, layout adapts via size classes.
10. **Performance sanity.** If the screen renders lists or images, check keys/contentType (R-AND-16), stable params (R-AND-15), sized images (R-AND-58); run Layout Inspector recomposition counts on scripted interaction.
    Verify: no whole-screen recomposition on per-frame state; counts recorded for a feed-scale screen.
11. **Gate pass.** Run the Compose UI gate and the architecture gate items for this screen (`../checklists/android-gate-checklists.md`).
    Verify: gates marked with evidence; exceptions recorded per catalog section 22.2.

### Decision points

```text
Where does the state live?
├─ shared across screens or durable → repository (source of truth) → ViewModel projection (LAW-03)
├─ survives process death only      → SavedStateHandle / rememberSaveable (LAW-04)
├─ survives configuration change    → ViewModel (LAW-06)
└─ visual/ephemeral                 → remember in the leaf (LAW-02, LAW-10)
```

```text
Is the content server-backed?
├─ yes → offline-first read path (R-AND-39): render cache, refresh in background
│         └─ no cache yet? → run workflow 3 (persistence) first
└─ no  → ephemeral screen state; still model Loading/Error explicitly (R-AND-13)
```

```text
One-shot event or state?
├─ user must see it until acknowledged (banner, error) → state (LAW-01)
└─ fire-and-forget (navigation, snackbar, toast)       → event channel (R-AND-04)
```

### Deliverables

- `XUiState` + `XViewModel` + `XRoute`/`XScreen` composables.
- ViewModel unit tests (virtual time) and Compose UI tests (semantics).
- Preview file per state family.
- Restore and rotation evidence in the PR description.
- Gate checklist entries for this screen.

### Common failure points

- **Boolean soup state**: unmodeled variants surface as blank screens in QA; the fix is the state machine in step 1, not patches.
- **ViewModel welded into the screen**: previews and tests die; split at step 4.
- **Fetch-on-appear**: refetch loops on rotation; expose the cached projection (LAW-03) and refresh deliberately.
- **Events as state**: toasts replay after process restore; move to the event channel.
- **Skipped restore test**: the screen ships with a restore bug that only low-memory devices reveal.
## 3. Workflow 2: Network layer with Retrofit and OkHttp

**Preconditions.**

- API contract is available (spec or captured payloads); auth model is known (none, bearer, refresh flow).
- Error semantics agreed with the backend: which codes mean retryable, which mean fatal, which mean client bug.
- The module that will host the client exists (single-module `data` package or `:core:network` per LAW-13).

### Steps

1. **Build one shared client.** Explicit timeouts (connect 10 s, read/write 20 s, call 30 s as defaults, tune per traffic), connection pool defaults, no logging yet (R-AND-28, R-AND-33).
   Verify: grep audit — exactly one `OkHttpClient.Builder()` construction site in production code.
2. **Add the auth interceptor.** Reads the token from the token store, attaches `Authorization`; never logs the token (R-AND-41, security workflow layer 5).
   Verify: unit test asserts header present on requests and absent from logs.
3. **Add the authenticator with single-flight refresh.** Mutex-protected refresh manager; concurrent 401s share one refresh; failures emit one session-expired event (R-AND-35).
   Verify: JVM test with a mock server — two parallel 401-triggering requests cause exactly one refresh call; both succeed after.
4. **Configure TLS.** `cleartextTrafficPermitted="false"` in `network_security_config.xml`; SPKI pins plus backup pin for owned domains (R-AND-36, security workflow layer 5).
   Verify: config file reviewed; pin test against a stub server; backup pin documented for rotation.
5. **Define DTOs with contract tests.** One data class per wire type, `@JsonClass(generateAdapter = true)` (Moshi) or Kotlinx equivalents; captured-sample decode tests (R-AND-37, R-AND-52).
   Verify: contract test decodes the captured payload and re-encodes field-stable.
6. **Define the Retrofit interface and converters.** `suspend` functions returning DTOs; base URL from build config for variants (R-AND-46).
   Verify: the interface compiles; a smoke test hits staging with a known endpoint.
7. **Map errors in the repository.** One mapping function: IOException→Offline, 401→Unauthorized (handled by authenticator), 4xx→Client(rateLimit/validation/...), 5xx→Server(code), else Unknown; return `Result<T, DataError>` sealed type (R-AND-34, R-AND-29).
   Verify: repository unit tests per sealed variant using fake transport exceptions.
8. **Write through to the source of truth.** Successful reads upsert the local store; UI observes the store (R-AND-07, workflow 3).
   Verify: airplane-mode device test renders cached data with the offline banner.
9. **Wire retry policy.** Reads may retry with backoff; mutations carry idempotency keys and bounded backoff (R-AND-42).
   Verify: unit test bounds retry count; WorkManager backoff criteria inspected for deferred mutations.
10. **Logging policy.** Debug-only `HttpLoggingInterceptor` with redaction patterns for tokens and PII; release strips `Log.*` via R8 (R-AND-41, security workflow layer 2).
    Verify: release build contains no verbose interceptor; R8 rules reviewed.
11. **Instrument and document.** Add the client to DI (R-AND-46), document timeout choices and pin rotation plan in the module README.
    Verify: DI graph compiles (R-AND-48); README reviewed in PR.

### Decision points

```text
Auth model?
├─ none            → skip steps 2-3; still set timeouts and TLS
├─ static token    → interceptor only; no authenticator
└─ refresh flow    → interceptor + single-flight authenticator (step 3 mandatory)
        └─ refresh revokes credentials? → emit one session-expired event; cap attempts per request
```

```text
Where does refresh happen for background work?
├─ short-lived screen work → screen scope with its own deadline (LAW-07)
├─ must survive navigation → app-scoped repository call (LAW-05)
└─ must survive process death → WorkManager with CONNECTED constraint (workflow 7, R-AND-42)
```

```text
Error mapping ambiguity?
├─ 429 / 503 → retryable with backoff; surface as "try again" state
├─ 401 → authenticator path; only surface if refresh fails (session expired)
├─ 403 → permission issue; non-retryable, support link
└─ 5xx → retryable; message without raw code in UI (map to friendly text)
```

### Deliverables

- Shared OkHttp client + Retrofit interface + DTOs with contract tests.
- Token store, interceptor, single-flight authenticator, session-expired event.
- `DataError` sealed type + repository mapping with per-variant tests.
- Network security config and pin documentation.
- Contract-test suite green in CI.

### Common failure points

- **Parallel 401 storms**: missing single-flight; the mock-server test in step 3 is the only reliable detector.
- **Default timeouts**: requests hang on captive portals; the client-builder grep catches this at CI level.
- **Pinning without a backup pin**: certificate rotation bricks the release; rotation plan is a deliverable, not an afterthought.
- **Transport types leaking upward**: `HttpException` in a ViewModel; the Konsist import test fails this before review does.
- **Logging tokens in debug builds**: redaction patterns are part of step 10, not a deferred item.
- **Error messages exposing internals**: map codes to friendly text at the repository boundary; the UI never formats raw statuses.

## 4. Workflow 3: Local persistence

**Preconditions.**

- Data shape and ownership decided: which facts are durable, who writes them (LAW-03).
- Schema versioning plan agreed: every future change ships a migration (R-AND-38).
- Choose Room (relational, queries) or DataStore (key-value, proto) — not both for the same data.

### Steps

1. **Define entities and DAOs.** Entities mirror domain needs (not the API shape); DAOs expose `suspend` for one-shots and `Flow` for observation (R-AND-38).
   Verify: schema compiles; DAO queries annotated; Room compiles query validation.
2. **Set up the database.** Version 1, `exportSchema = true`, no destructive fallback in production sources (R-AND-38).
   Verify: schema JSON exported into VCS; grep for `fallbackToDestructiveMigration` empty outside tests.
3. **Write the repository.** Single write path; reads are the UI's source of truth; remote sync (if any) writes through the repository (R-AND-07, workflow 2 step 8).
   Verify: repository unit test: refresh merges remote rows; UI stream reflects them.
4. **Map entities to domain.** Explicit mapper functions; entity types never leave the data module (R-AND-37).
   Verify: Konsist import test; mapper unit tests.
5. **Add the first migration test harness.** Migration test helper ready before the first real migration ships.
   Verify: helper runs a trivial 1→2 migration on Robolectric or emulator.
6. **Wire DataStore for settings** (if needed). Typed serializers; one repository per domain area; no direct DataStore access from UI (R-AND-05, R-AND-07).
   Verify: settings repository unit test; UI modules have no DataStore imports.
7. **Indices and query review.** Add indices for frequent WHERE/ORDER BY columns; review EXPLAIN QUERY PLAN for hot queries.
   Verify: hot query runs under the budget on a mid-range device; plan recorded.
8. **Threading audit.** No blocking DAO calls on main (LAW-09); suspend everywhere; `Dispatchers.IO` only for raw file ops outside Room.
   Verify: StrictMode run on device: no disk violations.
9. **Restore integration.** Screens rehydrate from the store after process death (workflow 1 step 8 evidence).
   Verify: `am kill` restore test shows rehydrated content.
10. **Backup rules.** Exclude sensitive tables from auto-backup (`dataExtractionRules`), align with the security workflow (layer 5).
    Verify: backup rules file reviewed; restore-from-backup smoke test.

### Decision points

```text
Room or DataStore?
├─ relational data, queries, joins, paging → Room
├─ key-value settings, small blobs → DataStore (Preferences or Proto)
└─ files (PDFs, media) → file storage + MediaStore; never DB blobs over ~2 MB
```

```text
Sync strategy?
├─ read-mostly, server authoritative  → pull + upsert (workflow 2 step 8)
├─ offline edits allowed              → local writes + pending queue + WorkManager push (workflow 7)
└─ conflict-prone collaborative data  → server-side conflict resolution; UI shows conflict state
   (see ../references/android-compose-ui-states.md conflict states)
```

### Deliverables

- Entities, DAOs, database class with exported schema.
- Repository with tests; mappers with tests.
- Migration harness (before the first migration is needed).
- DataStore repositories for settings where applicable.
- Backup/extraction rules aligned with security workflow.

### Common failure points

- **Schema drift without migrations**: version bumped, migration forgotten, release wipes user data; the harness in step 5 exists to prevent exactly this.
- **UI importing DAOs**: second write path appears; Konsist test blocks it.
- **Blocking queries**: Room `allowMainThreadQueries` sneaks in for "just one call"; StrictMode and review both block it.
- **Unindexed hot queries**: feed screen janks on scroll; EXPLAIN review is part of the deliverables.
- **Storing large blobs in the DB**: cursor loads drag; keep media in files, paths in rows.
## 5. Workflow 4: Migrate an XML screen to Compose

**Preconditions.**

- The screen's ViewModel (or equivalent state source) is identified and its behavior captured by tests where they exist; if tests are missing, write behavior tests first (the migration must not change behavior and tests are the only referee).
- minSdk and Compose availability confirmed; the module compiles with the Compose compiler (LAW-14).
- Decide the migration unit: whole screen in one PR is preferred; partial (leaf components first) when the screen is large.

### Steps

1. **Snapshot the current behavior.** Screenshot the screen in each reachable state (empty, loading, error, populated, dialog shown); record scroll/focus behaviors.
   Verify: screenshots attached to the PR; state list written down (this becomes the preview list).
2. **Bind ComposeView into the existing Fragment/Activity.** Set `viewLifecycleOwner` as the lifecycle owner; keep the old layout temporarily behind a flag if doing incremental.
   Verify: empty ComposeView renders without lifecycle crashes; `setViewCompositionStrategy.DisposeOnViewTreeLifecycleDestroyed` applied where appropriate.
3. **Port state consumption.** `collectAsStateWithLifecycle` on the same ViewModel streams the old code used (R-AND-12).
   Verify: behavior tests pass with the new renderer; no new fetches in logs on configuration change.
4. **Build the stateless screen composable.** Values and callbacks; `when` over the same state machine the ViewModel already exposes (R-AND-11, R-AND-13).
   Verify: exhaustive `when`; no ViewModel references below the route.
5. **Port lists to LazyColumn.** Stable keys and content types (R-AND-16); flatten nested scrollables.
   Verify: scroll test compares position/state preservation with the XML baseline.
6. **Port custom Views.** Each custom View either maps to a standard Compose component or becomes a small composable; `AndroidView` interop is a last resort with a documented exit plan.
   Verify: visual parity screenshots; interop components listed in the PR with their migration note.
7. **Re-establish semantics.** Roles, labels, state descriptions; this is where legacy a11y bugs (double announcements, missing labels) get fixed deliberately (R-AND-18, LAW-15).
   Verify: TalkBack pass on the migrated screen; semantics assertions added to tests.
8. **Handle insets and themes.** Window insets via Compose APIs; theme from the design-system module; edge-to-edge behavior checked for targetSdk (LAW-14).
   Verify: dark mode and landscape screenshots match the recorded baseline or improve it deliberately.
9. **Write previews per state.** The snapshot list from step 1 becomes the preview provider (R-AND-19).
   Verify: previews render; Paparazzi/Roborazzi screenshot tests added for the states (R-AND-53).
10. **Remove the XML path.** Delete layouts, adapters, and unused resources; resource shrinking run to confirm nothing dangling (R-AND-60).
    Verify: build passes with shrinkResources; grep for removed ids returns nothing.
11. **Regression pass.** Restore test (`am kill`), rotation, font scale 200%, TalkBack walk — all recorded as evidence.
    Verify: gate checklist Compose UI gate marked for the screen.

### Decision points

```text
Migration unit?
├─ small screen (< ~300 lines of layout+adapters) → whole screen in one PR
├─ large screen → leaves first (stepwise), route last; keep the flag until parity
└─ screen shared by multiple flows → migrate behind a debug flag, enable per-flow
```

```text
Custom View encountered?
├─ maps to standard Compose (button, card, slider) → port directly
├─ custom drawing → composable with Canvas + explicit semantics (LAW-15)
└─ deep platform integration (WebView, Maps) → AndroidView interop + exit-plan comment
```

### Deliverables

- Migrated screen composables + route wiring.
- Preview and screenshot tests per state.
- Semantics assertions and TalkBack evidence.
- Deleted legacy layouts and adapters.
- Migration note in the module README (what changed, what to watch).

### Common failure points

- **Behavior change smuggled in**: ViewModel tweaks during migration; keep the ViewModel untouched and let tests referee.
- **Interop forever**: `AndroidView` wrappers that never get their exit plan; the PR must list each one with a removal condition.
- **Insets regressions**: content under system bars after edge-to-edge; step 8 exists for this.
- **Silent a11y regressions**: ported screens lose roles; step 7 is a deliverable, not a nicety.
- **Flag never removed**: debug flag ships enabled in both paths; the deliverable list includes flag deletion.

## 6. Workflow 5: Push notifications

**Preconditions.**

- Firebase project configured; `google-services.json` in place; notification channel strategy agreed (channels are permanent and user-visible).
- Decide what is server-sent vs locally generated; the client never fetches payload content that should ride in the message data.

### Steps

1. **Add the SDK and token plumbing.** FirebaseMessagingService; token retrieval and refresh forwarded to the backend via the network layer (workflow 2).
   Verify: token delivered to backend on install and on refresh (log in staging).
2. **Create channels.** One channel per user-visible category; importance set per channel semantics; channel creation idempotent at app start.
   Verify: device Settings shows channels with correct importance.
3. **Handle data messages.** Parse payload, validate fields (R-AND-22's discipline applies), route into navigation or WorkManager for fetch-then-notify patterns.
   Verify: unit tests per payload variant; malformed payload test lands safely (no crash, logged).
4. **Notification building.** Use templates (MessagingStyle for chat), deep-link intents validated before navigation, notification permission requested in context on API 33+ (LAW-14, R-AND-22).
   Verify: permission flow test on API 33+ emulator and pre-33 device; tapping the notification lands on the right screen cold and warm.
5. **Foreground behavior.** Decide show/quiet policy; foreground service types declared if persistent (targetSdk audit item, LAW-14).
   Verify: manifest audit; foreground service test on API 34+.
6. **Badging and grouping.** Summary notifications for grouped items; unread counts via the store (LAW-03: the badge derives from truth, not from a counter race).
   Verify: group expansion test; badge matches store count after sync.
7. **Background fetch-then-notify.** If the payload is a pointer ("new message"), the client fetches content then notifies; route through WorkManager if it may run in background (workflow 7).
   Verify: killed-process test: message arrives, fetch completes, notification shows.
8. **Opt-out plumbing.** Per-channel settings screen links; disable path removes the token server-side.
   Verify: disabling a channel stops notifications for that category; token removal confirmed in backend staging.
9. **Analytics and redaction.** Track delivery/open events without PII in the event payload (R-AND-41).
   Verify: event schema review; no tokens or message bodies in events.
10. **Gate pass.** Security gate items for the receiver export state and intent validation; release gate for the permission request copy.
    Verify: gates marked with evidence.

### Decision points

```text
Payload style?
├─ full content in data → validate + render; never log the body
├─ pointer only ("type": "message", "id": ...) → fetch via store/repo then notify (preferred)
└─ display notification only (no client code) → ensure channel + permission path still correct
```

```text
When is permission requested?
├─ onboarding with value explanation → convert first, request after (recommended)
├─ context of first meaningful event → request at the moment of highest user intent
└─ never: request at cold start (rejected; low grant rates, bad UX)
```

### Deliverables

- MessagingService with payload validation tests.
- Channel setup and settings screen wiring.
- Deep-link integration with workflow 6.
- Permission flow per API level with test evidence.
- Analytics event schema (PII-free).

### Common failure points

- **Token drift**: backend holds stale tokens; refresh handler missing. The step 1 staging log is the detector.
- **Cold-start crash on tap**: notification tap path assumes an initialized graph; test cold start explicitly.
- **Over-requesting permission**: blanket request at startup; the decision tree exists to prevent it.
- **Unvalidated payload navigation**: deep link from a push navigates into another user's record; R-AND-22 validation required.
- **Channel sprawl**: one channel per notification type recreated per version; channels are permanent — version them in names, do not delete.
## 7. Workflow 6: Deep links

**Preconditions.**

- Route inventory agreed: which screens are linkable, with which parameters, and who owns access to them.
- App Links domain chosen and the team controlling the web server identified (assetlinks.json needs their cooperation).
- Access-control rules per route written down before wiring (R-AND-22).

### Steps

1. **Define typed routes.** Navigation routes with typed arguments (Long/Float/String-with-regex); one source of truth for route patterns (`:core:navigation` or equivalent) (R-AND-06).
   Verify: routes compile as typed builders; no raw string assembly at call sites.
2. **Manifest intent filters.** `autoVerify="true"` for https App Links; custom scheme only for app-internal shortcuts, never for sensitive operations.
   Verify: manifest merger output reviewed; no duplicate filters.
3. **Server verification file.** `/.well-known/assetlinks.json` published with the release signing fingerprint; both Play App Signing and local upload keys listed where applicable.
   Verify: `adb shell pm get-app-links <package>` shows verified domain; statement checker tool passes.
4. **Parameter validation layer.** Every linkable route validates argument type, range, and ownership before rendering or mutating (R-AND-22).
   Verify: deep-link test table — each route with valid, malformed, unauthorized, and missing-parameter cases; unauthorized lands on safe screen.
5. **Cold-start handling.** Link opens the process: navigation graph resolves the route after init; no flicker-to-home path.
   Verify: cold-start test per link on emulator; landing screen correct with restored state intact.
6. **Warm-start handling.** Link arrives while app is in foreground: single-top navigation, no duplicate back stack entries; back stack built up to the target per UX spec.
   Verify: warm-start test; back behavior matches spec (back returns to prior screen, not to home).
7. **Pending links during auth.** Unauthenticated user tapping a protected link: store the pending route (SavedStateHandle/session layer), complete auth, resume navigation.
   Verify: auth-interruption test: login, then land on the originally requested screen.
8. **Error path.** Invalid or unverifiable link: land on a safe screen with a friendly message, log non-fatally.
   Verify: malformed link test; crash-free in logs.
9. **Analytics.** Link opens tracked with source (app link vs custom scheme) without PII (R-AND-41).
   Verify: event schema reviewed.
10. **Gate pass.** Security gate deep-link items (`../workflows/android-security-and-build-hardening.md` layer 6).
    Verify: exported components audit and validation evidence recorded.

### Decision points

```text
Link type?
├─ https App Links (autoVerify) → primary public surface; assetlinks required
├─ custom scheme (myapp://) → internal shortcuts only; treat as untrusted input
└─ web fallback URL → required for users without the app; must render the same content
```

```text
Route requires auth?
├─ yes → pending-link flow (step 7); never auto-logout-and-retry
└─ no  → validate ownership anyway if data is per-user (R-AND-22)
```

```text
Parameter is an id?
├─ numeric id → typed NavType.Long/Int + range check + ownership check
├─ uuid string → regex arg + ownership check
└─ free text → sanitize; only ever used as a search term, never in a route
```

### Deliverables

- Typed route table with access rules per route.
- Manifest filters + published assetlinks.json + verification evidence.
- Deep-link test table green in CI (instrumented or Robolectric navigation tests).
- Pending-link auth flow with tests.
- Error-path screenshots.

### Common failure points

- **Verification fails silently**: fingerprint mismatch between assetlinks.json and the shipped signature; step 3's `pm get-app-links` check catches it pre-release.
- **Cold-start race**: navigation before the graph/ViewModel init completes; step 5's cold-start test is mandatory per link.
- **IDOR through links**: any authenticated user can open `order/{anyId}`; the ownership check in step 4 is the fix and its absence is a security-gate failure.
- **Duplicate back stacks**: warm-start creates stacked copies of the same screen; single-top flags and the back-stack spec in step 6.
- **Custom scheme overreach**: sensitive operations (password reset) via custom scheme; they belong on verified https links only.

## 8. Workflow 7: WorkManager background job

**Preconditions.**

- The work's contract is decided: what it does, its idempotency strategy, its retry policy, its constraints (network type, charging, storage).
- If the work is user-triggered and must complete visibly now, question whether WorkManager is the tool; it is for deferrable, durable work (LAW-07).

### Steps

1. **Classify the work.** One-time vs periodic; expedited vs regular; constraints; backoff policy (R-AND-42).
   Verify: classification written in the worker's KDoc with the retry bounds.
2. **Implement the CoroutineWorker.** Constructor injection via Hilt worker factory; `doWork` is suspend; input data carries ids, not payloads (R-AND-43).
   Verify: worker unit test with work-testing `TestListenableWorkerBuilder` and fakes.
3. **Make it idempotent.** Re-running produces the same outcome (upserts, idempotency keys); progress reported via `setProgress` (R-AND-42).
   Verify: run the worker twice against a fake API; no duplicate side effects.
4. **Cancellation correctness.** Worker honors cancellation (LAW-08): suspension points in loops, no swallowing, cleanup under `NonCancellable`.
   Verify: unit test stops the worker mid-run; no orphaned writes to the fake API.
5. **Schedule it.** One-time with backoff + constraints, or periodic with flex window; unique names to avoid duplicates (`ExistingWorkPolicy.KEEP`/`REPLACE` chosen deliberately).
   Verify: scheduling code reviewed; a duplicate-schedule test shows the policy behavior.
6. **Observe state in UI (where useful).** `WorkManager.getWorkInfoByIdFlow` mapped into UI state; the UI derives status from the work store, not from assumptions (LAW-01).
   Verify: UI test or ViewModel test showing pending → running → succeeded transitions.
7. **Result handling.** Retry (`Result.retry()`), failure (`Result.failure()` with structured output data), success outputs minimal; large results go to the store, not into output Data (LAW-04).
   Verify: test asserts output payload size and content.
8. **Foreground form (if long).** Long-running workers use `setForeground` with a declared service type (targetSdk audit, LAW-14) and a visible notification.
   Verify: run on API 34+ emulator; type declared and notification shown.
9. **Battery and quota audit.** Periodic minimum interval respected; expedited quota acknowledged; debug vs prod constraints differ only in timing.
   Verify: JobScheduler dump inspection; review sign-off.
10. **Gate pass.** Concurrency gate (scope, cancellation) and release gate (service types) items.
    Verify: gates marked with evidence.

### Decision points

```text
Work durability?
├─ survives process death and app exit → WorkManager (this workflow)
├─ survives screen only → app-scoped repository call (LAW-05)
└─ needs exact timing / alarms → AlarmManager; document why WorkManager is insufficient
```

```text
Retry semantics?
├─ idempotent read/write → exponential backoff, cap attempts (e.g. 5)
├─ non-idempotent mutation → idempotency key + server dedupe, or manual retry UI
└─ permanent failure → Result.failure with structured reason; surface to UI
```

```text
Scheduling conflicts?
├─ same logical job rescheduled → unique name + KEEP (don't restart running work)
├─ parameters changed → REPLACE with a version comment
└─ chain of steps → WorkManager chains with success/failure continuation policies
```

### Deliverables

- Worker(s) with injection, idempotency, cancellation tests.
- Scheduling code with documented policies.
- UI status wiring where user-visible.
- Foreground notification (if applicable) with service type audit.
- Battery/quota review note.

### Common failure points

- **Non-idempotent jobs double-execute** after backoff retries; step 3's double-run test is the detector.
- **Payload bloat**: images/JSON dumped into input/output Data; keep ids, store content elsewhere (LAW-04).
- **GlobalScope inside workers**: escapes WorkManager's structure; detekt R-AND-23 catches it.
- **Missing foreground type on API 34**: runtime crash at start; step 8's emulator test catches it pre-release.
- **Duplicated schedules**: two entry points enqueue the same job without unique names; step 5's policy decision prevents it.
## 9. Workflow 8: Feature module extraction

**Preconditions.**

- The LAW-13 thresholds are measured and cited in the PR (build time over budget, team split, or change-frequency imbalance); extraction on taste is rejected in review.
- Core modules exist (`:core:designsystem`, `:core:domain`, `:core:data`, `:core:navigation`); extract core first if not.
- Convention plugins exist so the new module inherits configuration (R-AND-46).

### Steps

1. **Define the module's API surface.** List the types other modules may touch: route entries, screen composables, DI bindings. Everything else becomes `internal`.
   Verify: the list is in the PR description; `internal` audit grep confirms no leaking types.
2. **Create the module with conventions.** Apply the shared convention plugin; add to settings.gradle.kts; wire Hilt aggregation.
   Verify: `./gradlew :feature:x:assembleDebug` green with inherited config; build scan shows expected cache hits.
3. **Move code by package, not by rewrite.** Relocate the feature's UI + ViewModel code; references to data/domain switch to `:core:*` imports (R-AND-01).
   Verify: full build green; Konsist layer tests still green.
4. **Cut forbidden edges.** Feature-to-feature references route through `:core:navigation` contracts or extracted shared code (R-AND-06).
   Verify: dependency-analysis plugin or Konsist module test fails on any remaining edge; then passes after the move.
5. **Repoint DI.** Feature bindings live in the feature module (`@InstallIn`); app-level aggregation includes the module.
   Verify: app builds with the graph; Koin graph check or Hilt full-graph route green (R-AND-48).
6. **Move tests.** Unit tests move with code; shared fakes go to `:core:testing` (R-AND-49).
   Verify: `:feature:x:testDebugUnitTest` green; no duplicated fakes (grep audit).
7. **Move resources with prefixes.** `resourcePrefix` set; conflicting names renamed.
   Verify: build warns nothing; resource shrink run clean.
8. **Configure variants and proguard consistently.** Feature inherits release minification via conventions; consumer rules only where reflection demands (R-AND-60).
   Verify: release build of `:app` with the module green; mapping produced.
9. **Measure the win.** Build scan comparison before/after: module build time, parallelism, cache hit rate.
   Verify: numbers recorded in the PR; the extraction is justified by them going forward.
10. **Update the architecture docs.** Module graph diagram and ownership table updated.
    Verify: docs PR merged together.

### Decision points

```text
What kind of module?
├─ feature (screens + VMs)        → depends on core only
├─ core capability (data, design) → depended on by features; no feature deps
└─ navigation contracts           → pure Kotlin; no Android deps
```

```text
Shared code discovered during extraction?
├─ design component → :core:designsystem
├─ repository/table → :core:data
├─ use case         → :core:domain
└─ one-off          → duplicate deliberately with a comment, converge later
```

### Deliverables

- New module with conventions applied and API surface documented.
- Moved code, tests, resources with prefix.
- Dependency-graph enforcement test updated.
- Build-scan comparison numbers.
- Updated architecture docs.

### Common failure points

- **Extraction without conventions**: hand-rolled build files drift from the app within weeks; step 2 exists to prevent it.
- **Leaked internals**: other modules import the feature's ViewModel; `internal` audit (step 1) blocks it.
- **Hidden app dependency**: `:app` still wires feature internals directly; the graph test fails it.
- **Test fixtures duplicated**: fakes copied per module then diverging; `:core:testing` is the home.
- **Resource collisions**: two modules define `colors.xml` names that clash; prefixes at step 7.

## 10. Workflow 9: Release build setup

**Preconditions.**

- Store account access for Play App Signing; keystore ceremony decided (who holds upload key, how it is stored).
- Versioning policy chosen (versionCode scheme, versionName format).
- The security workflow (`../workflows/android-security-and-build-hardening.md`) reviewed; its layers 2/5/6 items map to steps below.

### Steps

1. **Signing configuration.** Upload keystore referenced from a non-VCS file (`keystore.properties`), Play App Signing enabled; CI injects secrets from the vault.
   Verify: signed bundle produced by CI from a clean checkout; keystore never committed (gitignore audit).
2. **Build types and variants.** `debug`, `release`, plus staging flavor if used; `debuggable=false` in release; applicationIdSuffix per non-prod variant.
   Verify: `./gradlew tasks` shows the variant matrix; manifest audit per variant.
3. **Minification and shrinking.** R8 full mode, resource shrinking, `proguard-android-optimize.txt` + project rules; every keep rule commented with its reflection source (R-AND-60).
   Verify: release bundle builds; smoke test against minified build (serialization, reflection paths).
4. **Log stripping.** R8 `-assumenosideeffects` for verbose logs in release (security workflow layer 2).
   Verify: decompile check or test asserting `Log.d` absent from release artifact.
5. **Network security config.** `cleartextTrafficPermitted="false"` globally; pins configured (workflow 2 step 4).
   Verify: config audit; cleartext request attempt fails in release build.
6. **Backup rules.** `allowBackup` false or `dataExtractionRules` excluding sensitive keys (security workflow layer 6).
   Verify: adb backup test where applicable; rules file reviewed.
7. **Versioning automation.** versionCode from a monotonic scheme (CI build number or date-based); versionName semantic; release notes templated.
   Verify: two consecutive CI builds produce increasing codes without manual edits.
8. **Mapping files to crash reporting.** Upload ProGuard/R8 mapping to Play Console and Crashlytics per build (R-AND-60).
   Verify: a synthetic crash in the staging build deobfuscates in the dashboard.
9. **Staged rollout plan.** Track selection (internal → closed → production), halt criteria (crash rate, ANR rate thresholds), and the rollback story (disable track; versionCode monotonicity blocks downgrade installs).
   Verify: the plan document reviewed; thresholds align with the store console alerts.
10. **Pre-launch checks.** Internal test track install on minSdk device and latest device; cold start, restore, login, deep link, push smoke list executed.
    Verify: smoke checklist evidence attached to the release ticket.
11. **Release gate.** Full release gate from `../checklists/android-gate-checklists.md` run with evidence; exceptions recorded.
    Verify: gate marked complete; build uploaded; rollout started per plan.

### Decision points

```text
Signing keys?
├─ Play App Signing (recommended) → upload key + Google-held app signing key
├─ self-signed distribution (enterprise) → full control, rotation is your problem
└─ CI signing → vault-injected keystore.properties; never in VCS
```

```text
Versioning scheme?
├─ CI build number as versionCode (simple, monotonic)
├─ date-based (yyyyMMddNN) — human-readable, still monotonic
└─ manual bump (rejected: forgot-the-bump failures ship duplicate codes)
```

```text
Rollout speed?
├─ high-churn app → staged 5% → 20% → 50% → 100% with halt criteria at each stage
├─ low-traffic app → closed track soak, then production with alerts armed
└─ hotfix → expedited track via Play console policies
```

### Deliverables

- Signed release bundle from CI (clean checkout reproducible).
- R8 configuration with commented rules; stripped logs verified.
- Network security config + backup rules audited.
- Versioning automation producing monotonic codes.
- Mapping upload step in CI with deobfuscation evidence.
- Staged rollout plan with halt criteria; smoke checklist evidence.

### Common failure points

- **Missing keep rules in minified builds**: reflection-based SDKs crash only in release; step 3's smoke test on the minified artifact is the detector.
- **Mapping not uploaded**: crash reports unreadable for weeks; step 8 is a CI step, not a manual hope.
- **Non-monotonic versionCode**: a hotfix cannot install over a bad release; step 7 automation prevents it.
- **Backup leaks tokens**: `allowBackup=true` with keystore-backed prefs; step 6 audit.
- **Keystore in VCS**: a credential scanner is part of CI; step 1's gitignore audit plus scanning job.

## 11. Workflow selection map and cross-references

### 11.1 Task to workflow

| Task | Workflow | Notes |
| --- | --- | --- |
| Build a new screen | 1 | Compose with workflows 2/3 if data-backed |
| Connect an API | 2 | Client + auth + error mapping |
| Store data locally | 3 | Room/DataStore with source-of-truth wiring |
| Convert legacy UI | 4 | Behavior-preserving migration |
| Notify the user | 5 | Channels, permission, payloads |
| Make the app linkable | 6 | Typed routes + validation |
| Run durable background work | 7 | Idempotent, cancellable workers |
| Split the codebase | 8 | Threshold-driven extraction |
| Ship a release | 9 | Signing to staged rollout |

### 11.2 Cross-references

- Laws: `../laws/android-architecture-laws.md` — every decision point cites IDs from here.
- Rules: `../rules/android-rule-catalog.md` — the checkable contracts each step's Verify line references.
- Gates: `../checklists/android-gate-checklists.md` — final gate passes close each workflow.
- Examples: `../examples/annotated-kotlin-examples.md` — annotated pairs for the code shapes the workflows produce.
- State composition: `../references/android-compose-ui-states.md` — the per-state rendering the workflows assume.
- Concurrency mechanics: `coroutines-and-flow-depth.md` — deep background for workflow 2/7 decisions.
- Security: `../workflows/android-security-and-build-hardening.md` — the hardening layers behind workflows 2, 5, 6, 9.
- Library facts: `../sources/android-library-repos.md`, `../sources/android-platform-repos.md` — versions, README-derived contracts, and cautions for the tools each workflow uses.
## Appendix A: Scaffolding for workflow 1 (new screen)

Copy-shape scaffolding for the flagship workflow. Names are placeholders; the structure is the deliverable.

### A.1 State machine and ViewModel

```kotlin
sealed interface ProjectsUiState {
    data object Loading : ProjectsUiState
    data object Empty : ProjectsUiState
    data class Error(val message: String, val isRetryable: Boolean = true) : ProjectsUiState
    data class Ready(
        val projects: ImmutableList<ProjectUi>,
        val isRefreshing: Boolean = false,
        val isOffline: Boolean = false,
    ) : ProjectsUiState
}

@HiltViewModel
class ProjectsViewModel @Inject constructor(
    private val observeProjects: ObserveProjectsUseCase,
    private val refreshProjects: RefreshProjectsUseCase,
) : ViewModel() {

    private val _events = Channel<ProjectsEvent>(Channel.BUFFERED)
    val events: Flow<ProjectsEvent> = _events.receiveAsFlow()

    val uiState: StateFlow<ProjectsUiState> = observeProjects()
        .map { projects ->
            if (projects.isEmpty()) ProjectsUiState.Empty
            else ProjectsUiState.Ready(projects.map(Project::toUi).toImmutableList())
        }
        .stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5_000),
            initialValue = ProjectsUiState.Loading,
        )

    fun onRefresh() {
        viewModelScope.launch {
            refreshProjects().onFailure { e ->
                _events.send(ProjectsEvent.ShowRefreshError(e.userMessage()))
            }
        }
    }
}

sealed interface ProjectsEvent {
    data class ShowRefreshError(val message: String) : ProjectsEvent
}
```

### A.2 Route and stateless screen

```kotlin
@Composable
fun ProjectsRoute(
    viewModel: ProjectsViewModel = hiltViewModel(),
    onProjectClick: (String) -> Unit,
    onCreateProject: () -> Unit,
) {
    val state by viewModel.uiState.collectAsStateWithLifecycle()
    val snackbarHostState = remember { SnackbarHostState() }
    val context = LocalContext.current

    viewModel.events.collectAsEffect { event ->
        when (event) {
            is ProjectsEvent.ShowRefreshError ->
                snackbarHostState.showSnackbar(event.message)
        }
    }

    ProjectsScreen(
        state = state,
        onProjectClick = onProjectClick,
        onCreateProject = onCreateProject,
        onRefresh = viewModel::onRefresh,
        snackbarHostState = snackbarHostState,
    )
}

@Composable
fun ProjectsScreen(
    state: ProjectsUiState,
    onProjectClick: (String) -> Unit,
    onCreateProject: () -> Unit,
    onRefresh: () -> Unit,
    snackbarHostState: SnackbarHostState,
    modifier: Modifier = Modifier,
) {
    Scaffold(snackbarHost = { SnackbarHost(snackbarHostState) }, modifier = modifier) { padding ->
        when (val s = state) {
            ProjectsUiState.Loading -> ProjectsShimmerGrid(Modifier.padding(padding))
            ProjectsUiState.Empty -> EmptyProjects(onCreateProject, Modifier.padding(padding))
            is ProjectsUiState.Error -> ErrorPane(s.message, s.isRetryable, onRetry = onRefresh)
            is ProjectsUiState.Ready -> ProjectList(
                projects = s.projects,
                isOffline = s.isOffline,
                onProjectClick = onProjectClick,
                contentPadding = padding,
            )
        }
    }
}
```

### A.3 The ViewModel test that anchors the workflow

```kotlin
@OptIn(ExperimentalCoroutinesApi::class)
class ProjectsViewModelTest {
    private val testDispatcher = StandardTestDispatcher()

    @Test
    fun `empty repository renders Empty state`() = runTest(testDispatcher) {
        val vm = ProjectsViewModel(
            observeProjects = UseCaseStub { flowOf(emptyList()) },
            refreshProjects = UseCaseStub { Result.success(Unit) },
        )
        vm.uiState.test {
            assertEquals(ProjectsUiState.Loading, awaitItem())
            advanceUntilIdle()
            assertEquals(ProjectsUiState.Empty, awaitItem())
        }
    }

    @Test
    fun `refresh failure emits one-shot event`() = runTest(testDispatcher) {
        val vm = ProjectsViewModel(
            observeProjects = UseCaseStub { flowOf(SAMPLE_PROJECTS) },
            refreshProjects = UseCaseStub { Result.failure(IOException("offline")) },
        )
        advanceUntilIdle()
        vm.events.test {
            assertEquals("offline", (awaitItem() as ProjectsEvent.ShowRefreshError).message)
        }
    }
}
```

### A.4 Verification commands

```bash
# Unit tests for the screen's state machine.
./gradlew :feature:projects:testDebugUnitTest --tests "ProjectsViewModelTest"

# Restore evidence (run manually, record in PR).
adb shell am kill com.example.app   # then relaunch from Recents and compare state

# Recomposition sanity for feed-scale screens.
# Open Layout Inspector -> enable "Track recomposition counts" -> scripted scroll.
```

## Appendix B: Scaffolding for workflow 2 (network layer)

### B.1 Client construction

```kotlin
@Module @InstallIn(SingletonComponent::class)
object NetworkModule {
    @Provides @Singleton @AuthClient
    fun okHttpClient(
        authenticator: TokenAuthenticator,
        authInterceptor: AuthInterceptor,
    ): OkHttpClient = OkHttpClient.Builder()
        .connectTimeout(10, TimeUnit.SECONDS)
        .readTimeout(20, TimeUnit.SECONDS)
        .writeTimeout(20, TimeUnit.SECONDS)
        .callTimeout(30, TimeUnit.SECONDS)
        .authenticator(authenticator)
        .addInterceptor(authInterceptor)
        .apply {
            if (BuildConfig.DEBUG) {
                addInterceptor(HttpLoggingInterceptor { msg ->
                    Log.d("Http", REDACTOR.redact(msg))
                }.apply { level = HttpLoggingInterceptor.Level.BODY })
            }
        }
        .build()
}
```

### B.2 Single-flight refresh

```kotlin
@Singleton
class RefreshManager @Inject constructor(
    @ApplicationScope private val scope: CoroutineScope,
    private val authApi: AuthApi,
    private val tokenStore: TokenStore,
) {
    private val mutex = Mutex()

    suspend fun refreshSingleFlight(): Result<String> = mutex.withLock {
        tokenStore.currentRefreshToken()?.let { refreshToken ->
            runCatching {
                val response = authApi.refresh(RefreshRequest(refreshToken))
                tokenStore.update(response.accessToken, response.refreshToken)
                response.accessToken
            }.onFailure {
                tokenStore.clear()
                _sessionExpired.emit()   // exactly once
            }
        } ?: Result.failure(SessionRevoked)
    }
}
```

### B.3 Repository error mapping

```kotlin
class TaskApiSource @Inject constructor(private val api: TaskApi) {
    suspend fun getTasks(): Result<List<TaskDto>> = try {
        Result.success(api.getTasks())
    } catch (ce: CancellationException) {
        throw ce
    } catch (e: HttpException) {
        Result.failure(e.toDataError())
    } catch (e: IOException) {
        Result.failure(DataError.Offline)
    }
}

fun HttpException.toDataError(): DataError = when (code()) {
    401 -> DataError.Unauthorized
    in 400..499 -> DataError.Client(code())
    else -> DataError.Server(code())
}
```

### B.4 The single-flight test (the one that matters)

```kotlin
@Test
fun `two concurrent 401s trigger one refresh`() = runTest {
    val server = MockWebServer()
    server.enqueue(MockResponse().setResponseCode(401))          // first request
    server.enqueue(MockResponse().setResponseCode(401))          // second request
    server.enqueue(MockResponse().setBody(REFRESH_JSON))         // one refresh only
    server.enqueue(MockResponse().setBody(TASKS_JSON))           // retry succeeds
    server.enqueue(MockResponse().setBody(TASKS_JSON))

    val client = clientWith(server, refreshManager = spyRefreshManager())
    listOfAsync(client.getTasks(), client.getTasks()).awaitAll()

    verify(refreshManager, times(1)).refreshSingleFlight()
    assertEquals(1, server.requestCount / 3)   // 2 initial + 1 refresh pattern holds
}
```
## Appendix C: Scaffolding for workflow 3 (local persistence)

### C.1 Entity, DAO, database

```kotlin
@Entity(tableName = "projects", indices = [Index("updatedAt")])
data class ProjectEntity(
    @PrimaryKey val id: String,
    val name: String,
    val updatedAt: Long,
    val pendingSync: Boolean = false,
)

@Dao
interface ProjectDao {
    @Query("SELECT * FROM projects ORDER BY updatedAt DESC")
    fun observeAll(): Flow<List<ProjectEntity>>

    @Upsert
    suspend fun upsertAll(projects: List<ProjectEntity>)

    @Query("UPDATE projects SET pendingSync = 1 WHERE id = :id")
    suspend fun markPending(id: String)

    @Query("SELECT * FROM projects WHERE pendingSync = 1")
    suspend fun pendingSync(): List<ProjectEntity>
}

@Database(entities = [ProjectEntity::class], version = 1, exportSchema = true)
abstract class AppDatabase : RoomDatabase() {
    abstract fun projectDao(): ProjectDao
}
```

### C.2 Repository as the single write path

```kotlin
@Singleton
class ProjectRepository @Inject constructor(
    private val dao: ProjectDao,
    private val api: ProjectApi,
) {
    fun observeProjects(): Flow<List<Project>> =
        dao.observeAll().map { rows -> rows.map(ProjectEntity::toDomain) }

    suspend fun refresh(): Result<Unit> = runCatching {
        val remote = api.getProjects()
        dao.upsertAll(remote.map { it.toEntity(pendingSync = false) })
    }.onFailure { e ->
        if (e is IOException) { /* offline: cache remains the truth; UI shows banner */ }
    }

    suspend fun editProjectLocally(project: Project) {
        dao.upsertAll(listOf(project.toEntity(pendingSync = true)))   // offline-first edit
        syncScheduler.schedule()                                      // workflow 7 pushes later
    }
}
```

### C.3 Migration harness (ready before version 2)

```kotlin
class MigrationTest {
    @Test
    fun migrate1To2_addsColumnWithDefault() {
        val helper = MigrationTestHelper(
            InstrumentationRegistry.getInstrumentation(),
            AppDatabase::class.java,
        )
        helper.createDatabase(TEST_DB, 1).apply {
            execSQL("INSERT INTO projects (id, name, updatedAt) VALUES ('p1', 'First', 100)")
            close()
        }
        val db = helper.runMigrationsAndValidate(TEST_DB, 2, true, MIGRATION_1_2)
        db.query("SELECT pendingSync FROM projects WHERE id = 'p1'").use { cursor ->
            assertTrue(cursor.moveToFirst())
            assertEquals(0, cursor.getInt(0))
        }
    }
}
```

### C.4 DataStore settings repository

```kotlin
private val Context.settingsStore by preferencesDataStore(name = "settings")

@Singleton
class SettingsRepository @Inject constructor(@ApplicationContext private val context: Context) {
    private val THEME_KEY = stringPreferencesKey("theme")

    val theme: Flow<ThemeSetting> = context.settingsStore.data
        .map { prefs -> ThemeSetting.valueOfOrDefault(prefs[THEME_KEY]) }

    suspend fun setTheme(theme: ThemeSetting) {
        context.settingsStore.edit { it[THEME_KEY] = theme.name }
    }
}
```

### C.5 Verification commands

```bash
# Schema export check: schema JSON committed for each version.
git diff --exit-code -- app/schemas || echo "Schema changed: migrations must accompany."

# Migration tests.
./gradlew :core:database:connectedCheck   # or testDebugUnitTest with Robolectric harness

# Offline render evidence (manual, record in PR): airplane mode on, open screen,
# cached list renders with offline banner; network back on, refresh merges rows.
```

## Appendix D: Scaffolding for workflow 4 (XML to Compose)

### D.1 ComposeView binding inside an existing Fragment

```kotlin
class SettingsFragment : Fragment() {
    private val viewModel: SettingsViewModel by viewModels()

    override fun onCreateView(inflater: LayoutInflater, container: ViewGroup?, savedState: Bundle?): View =
        ComposeView(requireContext()).apply {
            setViewCompositionStrategy(ViewCompositionStrategy.DisposeOnViewTreeLifecycleDestroyed)
            setContent {
                AppTheme {
                    val state by viewModel.uiState.collectAsStateWithLifecycle()
                    SettingsScreen(
                        state = state,
                        onToggled = viewModel::onToggled,
                        onOpenAbout = { findNavController().navigate(SettingsDirections.toAbout()) },
                    )
                }
            }
        }
}
```

### D.2 Interop exit-plan comment

```kotlin
// AndroidView interop: WebView-based article reader.
// Exit plan: replace with a native reader once the API returns structured content
// (tracked in issue 931). Until then this stays the single interop point in :feature:reader.
@Composable
fun ArticleWebView(html: String, modifier: Modifier = Modifier) {
    AndroidView(
        modifier = modifier,
        factory = { context -> WebView(context).apply { settings.javaScriptEnabled = false } },
        update = { it.loadData(html, "text/html", null) },
    )
}
```

### D.3 Parity checklist used at review

```text
Behavior parity checklist (attach to the migration PR):
- [ ] Every state from the snapshot list renders identically or better.
- [ ] Scroll position and selection state preserved across rotation.
- [ ] Dialogs reappear after configuration change.
- [ ] TalkBack: no double announcements; roles correct; targets >= 48dp.
- [ ] Dark mode and 200% font screenshots captured.
- [ ] Old XML files deleted; resource shrink passes.
- [ ] No new fetch-on-appear: ViewModel state reused.
```

### D.4 Verification commands

```bash
# Screenshot tests pin the migrated states.
./gradlew :feature:settings:paparazziRelease  # or roborazzi task per setup

# Behavior tests must pass unchanged.
./gradlew :feature:settings:testDebugUnitTest

# Confirm the legacy path is gone.
! grep -rn "R.layout.settings" feature/settings/src/main --include="*.kt"
```

## Appendix E: Scaffolding for workflow 5 (push notifications)

### E.1 Service with validated payloads

```kotlin
@AndroidEntryPoint
class AppMessagingService : FirebaseMessagingService() {
    @Inject lateinit var notificationRouter: NotificationRouter
    @Inject lateinit var tokenSync: TokenSync

    override fun onNewToken(token: String) {
        tokenSync.push(token)   // repository call, app-scoped (workflow 2 wiring)
    }

    override fun onMessageReceived(message: RemoteMessage) {
        val data = message.data
        when (data["type"]?.let { PayloadType.safeValueOf(it) }) {
            PayloadType.Message -> notificationRouter.notifyMessage(
                id = data["id"] ?: return safeDiscard("missing id"),
                preview = data["preview"].takeUnless { it.isNullOrBlank() },
            )
            PayloadType.Sync -> WorkScheduler.scheduleSync()   // fetch-then-notify pointer
            null, PayloadType.Unknown -> safeDiscard("unknown type: ${data["type"]}")
        }
    }

    private fun safeDiscard(reason: String) {
        Log.w("Push", "Discarding message: $reason")   // no payload bodies in logs (R-AND-41)
    }
}
```

### E.2 Channels created once per process

```kotlin
object NotificationChannels {
    fun ensureCreated(context: Context) {
        val manager = context.getSystemService(NotificationManager::class.java)
        manager.createNotificationChannel(
            NotificationChannel(CHANNEL_MESSAGES, context.getString(R.string.channel_messages),
                NotificationManager.IMPORTANCE_HIGH),
        )
        manager.createNotificationChannel(
            NotificationChannel(CHANNEL_SYNC, context.getString(R.string.channel_sync),
                NotificationManager.IMPORTANCE_MIN),
        )
    }
}
```

### E.3 Permission flow (API 33+)

```kotlin
@Composable
fun NotificationPermissionGate(content: @Composable () -> Unit) {
    val context = LocalContext.current
    var requested by rememberSaveable { mutableStateOf(false) }
    val launcher = rememberLauncherForActivityResult(
        ActivityResultContracts.RequestPermission(),
    ) { granted -> telemetry.permissionResult("POST_NOTIFICATIONS", granted) }

    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
        ContextCompat.checkSelfPermission(context, Manifest.permission.POST_NOTIFICATIONS) !=
        PackageManager.PERMISSION_GRANTED && !requested
    ) {
        PermissionRationalePane(onContinue = {
            requested = true
            launcher.launch(Manifest.permission.POST_NOTIFICATIONS)
        })   // value-explanation first, request after: the recommended branch
    } else {
        content()
    }
}
```

### E.4 Verification commands

```bash
# Payload table tests.
./gradlew :core:notifications:testDebugUnitTest

# Cold-start tap test (manual, record in PR):
# kill the app, send a staging push, tap the notification, confirm correct screen.

# Channel audit (manual): device Settings shows channels with intended importance.
```
## Appendix F: Scaffolding for workflow 6 (deep links)

### F.1 Typed route table

```kotlin
object AppRoutes {
    // Every linkable route: pattern, arg types, access rule. The table is the source of truth.
    val Order = RouteSpec(
        pattern = "order/{orderId}",
        arguments = listOf(navArgument("orderId") { type = NavType.LongType }),
        access = Access.AuthenticatedAndOwner,
        analyticsName = "order",
    )
    val Profile = RouteSpec(
        pattern = "profile/{userId}",
        arguments = listOf(navArgument("userId") { type = NavType.StringType }),
        access = Access.Public,
        analyticsName = "profile",
    )
}

sealed interface Access {
    data object Public : Access
    data object Authenticated : Access
    data object AuthenticatedAndOwner : Access
}
```

### F.2 Validation gate in the nav host

```kotlin
composable(
    route = AppRoutes.Order.pattern,
    arguments = AppRoutes.Order.arguments,
) { entry ->
    val orderId = entry.arguments?.getLong("orderId") ?: -1L
    when {
        orderId <= 0 -> SafeFallbackRoute(reason = "malformed order id")
        !session.isSignedIn -> PendingLinkRoute(afterAuth = AppRoutes.Order.pattern to orderId)
        !orderAccess.canView(orderId) -> NotFoundRoute()
        else -> OrderRoute(orderId)
    }
}
```

### F.3 Pending-link resume after auth

```kotlin
@HiltViewModel
class PendingLinkViewModel @Inject constructor(
    savedStateHandle: SavedStateHandle,
    private val session: SessionManager,
) : ViewModel() {
    // The pending target survives process death too (LAW-04).
    private val pending = savedStateHandle.getStateFlow(PENDING_KEY, PendingLink.None)
    val pendingLink: StateFlow<PendingLink> = pending.asStateFlow()

    fun onAuthSuccess() {
        val link = pending.value
        if (link != PendingLink.None) {
            savedStateHandle[PENDING_KEY] = PendingLink.None
            viewModelScope.launch { navigator.navigate(link) }
        }
    }

    private companion object { const val PENDING_KEY = "pending_link" }
}
```

### F.4 Assetlinks verification note

```text
# 1. Build: the release signature fingerprint must match what the web server publishes.
keytool -list -printcert -jarfile app-release.aab   # record SHA-256 of the signing cert
# 2. Server: /.well-known/assetlinks.json lists that SHA-256 under the app's package name.
# 3. Device check (staging build installed):
adb shell pm get-app-links com.example.app
#    Expect: the domain listed with status "verified".
# 4. Cold-start link test (manual): open the https link from a browser; app lands on the
#    target screen without going through the chooser (verified App Links skip the chooser).
```

### F.5 Deep-link test table skeleton

```kotlin
@RunWith(AndroidJUnit4::class)
class DeepLinkTableTest {
    @Test fun `valid order link lands on order`() = launchDeepLink("https://app.example.com/order/42") {
        onNodeWithText("Order 42").assertIsDisplayed()
    }

    @Test fun `malformed order id lands on safe fallback`() =
        launchDeepLink("https://app.example.com/order/abc") {
            onNodeWithText("Could not open that link").assertIsDisplayed()
        }

    @Test fun `unauthorized owner id lands on not-found`() =
        launchDeepLinkAsOtherUser("https://app.example.com/order/999") {
            onNodeWithText("Not found").assertIsDisplayed()
        }
}
```

## Appendix G: Scaffolding for workflow 7 (WorkManager)

### G.1 Worker with injection and idempotency

```kotlin
@HiltWorker
class SyncProjectsWorker @AssistedInject constructor(
    @Assisted context: Context,
    @Assisted params: WorkerParameters,
    private val projectRepository: ProjectRepository,
) : CoroutineWorker(context, params) {

    override suspend fun doWork(): Result {
        val attempt = runAttemptCount
        return try {
            // Idempotent by construction: refresh upserts the same truth.
            projectRepository.refreshPendingSync()
                .onSuccess { Result.success(workDataOf("syncedAt" to System.currentTimeMillis())) }
                .getOrElse { e ->
                    if (e is IOException && attempt < MAX_ATTEMPTS) Result.retry()
                    else Result.failure(workDataOf("reason" to e.safeReason()))
                }
        } catch (ce: CancellationException) {
            throw ce   // LAW-08: worker cancellation must propagate
        }
    }

    companion object {
        const val MAX_ATTEMPTS = 5
        const val UNIQUE_NAME = "sync_projects"
    }
}
```

### G.2 Scheduling with a deliberate policy

```kotlin
object WorkScheduler {
    fun scheduleSync() {
        val request = OneTimeWorkRequestBuilder<SyncProjectsWorker>()
            .setConstraints(
                Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build(),
            )
            .setBackoffCriteria(BackoffPolicy.EXPONENTIAL, 10, TimeUnit.SECONDS)
            .build()
        WorkManager.getInstance(context).enqueueUniqueWork(
            SyncProjectsWorker.UNIQUE_NAME,
            ExistingWorkPolicy.KEEP,    // do not restart running syncs
            request,
        )
    }
}
```

### G.3 Worker test

```kotlin
@Test
fun `retry capped at max attempts`() = runTest {
    val repo = FakeProjectRepository(failWith = IOException("offline"))
    val worker = TestListenableWorkerBuilder<SyncProjectsWorker>(context)
        .setRunAttemptCount(SyncProjectsWorker.MAX_ATTEMPTS)
        .setWorkerFactory(factoryWith(repo))
        .build()
    val result = worker.doWork()
    assertTrue(result is ListenableWorker.Result.Failure)
    assertEquals("offline", result.outputData.getString("reason"))
}
```

### G.4 Verification commands

```bash
# Worker unit tests.
./gradlew :core:work:testDebugUnitTest

# Inspect scheduled jobs on device (manual evidence).
adb shell dumpsys jobscheduler | grep -A4 "com.example.app"

# Foreground type audit for API 34+ (manual): run a long worker, observe the notification
# and confirm the manifest declares the matching foregroundServiceType.
```

## Appendix H: Scaffolding for workflow 8 (module extraction)

### H.1 Convention plugin applied by the new module

```kotlin
// build-logic/src/main/kotlin/collestro.android.feature.gradle.kts
plugins {
    id("collestro.android.library")
    id("collestro.android.compose")
    id("com.google.devtools.ksp")
    id("com.google.dagger.hilt.android")
}

android {
    namespace = "com.example.app.feature.${project.name}"
    defaultConfig { resourcePrefix = project.name }
}

dependencies {
    implementation(project(":core:designsystem"))
    implementation(project(":core:domain"))
    implementation(project(":core:data"))
    implementation(project(":core:navigation"))
    implementation(project(":core:testing"))
    implementation(libs.hilt.android)
    ksp(libs.hilt.compiler)
}
```

### H.2 Feature module build file (thin by convention)

```kotlin
plugins {
    id("collestro.android.feature")
}

dependencies {
    testImplementation(project(":core:testing"))
    androidTestImplementation(project(":core:testing"))
}
```

### H.3 Forbidden-edge test

```kotlin
@Test
fun `features do not import other features`() {
    Konsist.scopeFromProduction("**/feature/**")
        .imports
        .assertFalse { import ->
            import.contains(".feature.") && !import.contains(currentModuleFeaturePackage)
        }
}
```

### H.4 Verification commands

```bash
# Module builds alone (conventions applied, config inherited).
./gradlew :feature:checkout:assembleDebug

# Graph enforcement.
./gradlew testDebugUnitTest --tests "ForbiddenEdgeTest"

# Build-scan comparison (record in PR).
./gradlew :app:assembleDebug --scan
```

## Appendix I: Scaffolding for workflow 9 (release)

### I.1 Release block

```kotlin
android {
    signingConfigs {
        create("upload") {
            // keystore.properties is vault-injected in CI, git-ignored locally.
            val props = Properties().apply {
                rootProject.file("keystore.properties").takeIf { it.exists() }
                    ?.inputStream()?.use { load(it) }
            }
            storeFile = props["storeFile"]?.let { file(it) }
            storePassword = props["storePassword"] as String?
            keyAlias = props["keyAlias"] as String?
            keyPassword = props["keyPassword"] as String?
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            isDebuggable = false
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
            signingConfig = signingConfigs.getByName("upload")
        }
    }
}
```

### I.2 R8 rules with provenance comments

```text
# Every rule names its reflection source. Blanket keeps are review findings.

# Moshi codegen needs no keeps; exclude generated adapters from obfuscation naming only.
-keepnames class **JsonAdapter

# Retrofit interface methods are reflective (R-AND-34 wiring).
-keepattributes Signature, InnerClasses, EnclosingMethod
-keep,allowobfuscation,allowshrinking interface com.example.app.data.network.TaskApi

# Crash reporting mapping upload relies on source line numbers staying truthful.
-keepattributes SourceFile,LineNumberTable

# Strip verbose logs in release (security workflow layer 2).
-assumenosideeffects class android.util.Log {
    public static int v(...);
    public static int d(...);
    public static int i(...);
}
```

### I.3 Monotonic versioning

```kotlin
// versionCode from CI build number; falls back locally to a date scheme.
val ciBuildNumber: String? = System.getenv("BUILD_NUMBER")
val versionCodeValue: Int = ciBuildNumber?.toIntOrNull()
    ?: DateTimeFormatter.ofPattern("yyyyMMdd").format(LocalDate.now()).toInt() * 100

android {
    defaultConfig {
        versionCode = versionCodeValue
        versionName = "2.$versionCodeValue.0"
    }
}
```

### I.4 Verification commands

```bash
# Clean-checkout signed bundle from CI is the deliverable; local verification:
./gradlew :app:bundleRelease

# Confirm logs stripped (no Log.d/i in the artifact).
apkanalyzer dex packages --release app/build/outputs/bundle/release/app-release.aab | grep "android/util/Log"

# Confirm cleartext blocked: attempt an http:// request in the release build; expect failure.

# Mapping upload is a CI step; deobfuscation evidence: synthetic staging crash resolves
# to real class names in the crash dashboard.
```

## 12. Workflow execution record

### 12.1 Run sheet template

Each workflow run produces a record (in the PR or the ticket) so the next engineer can trust the verification history:

```text
Workflow run sheet
- Workflow: <name and section>
- Date: <date>
- Preconditions met: <yes/no with notes>
- Steps verified: <list of step numbers with verify results>
- Decision points taken: <branch chosen per diagram, with reason>
- Deliverables produced: <artifacts and links>
- Failure points encountered: <none, or symptoms and resolutions>
- Gate evidence: <checklist sections marked>
- Exceptions recorded: <rule IDs with expiry conditions, or none>
```

### 12.2 Composition notes

- Workflow 1 composes 2 and 3 for data-backed screens; run the data workflow first when the repository does not exist.
- Workflow 6 composes with 5: notification taps are deep links, validated by the same table.
- Workflow 7 composes with 3: pending-sync writes rely on the store's pending flags.
- Workflow 8 composes with 9: a newly extracted module must build through the release pipeline before its first release.
- Workflow 9 composes with everything: the release gate is the final pass over all other workflows' evidence.

### 12.3 Failure escalation

When a workflow hits a failure point not listed in its section, the engineer records the symptom and resolution in the run sheet and opens a catalog change to add the failure point to this file. Workflows are living documents; an unrecorded failure repeats.
## 13. Pre-flight questionnaires

Run the matching questionnaire before starting a workflow; every unanswered question becomes a precondition to resolve.

### 13.1 For workflow 1 (new screen)

1. What is the screen's route, and which entries open it (nav, deep link, notification)?
2. What states can it show, including offline and empty? (Enumerate against the state catalog.)
3. What must survive process death for this screen: ids, drafts, scroll?
4. Is the content server-backed, cached, or local-only?
5. Does it mutate data? If yes, is the mutation idempotent and where is the truth updated?
6. Which design tokens apply, and does the design-system module already have the pieces?
7. Who is the reviewer for the a11y walk?

### 13.2 For workflow 2 (network layer)

1. Which endpoints, and what are their deadlines and retry semantics?
2. Auth model, refresh contract, and what happens on revocation?
3. Which statuses map to which user-visible outcome?
4. Is there a staging environment, and can it reproduce 401/403/429/5xx on demand?
5. Are payloads captured for contract tests, including unknown-field tolerance?
6. Is TLS pinning required for these domains, and who owns rotation?
7. What is logged and what is redacted?

### 13.3 For workflow 3 (persistence)

1. Which facts are durable, and who is their single writer?
2. Room or DataStore — and why (relational vs key-value)?
3. What is the schema versioning plan, and who reviews migrations?
4. Which queries are hot, and what indices do they need?
5. What is excluded from backup, and why?
6. How does offline mutation reconcile (pending flags, queues, conflict states)?

### 13.4 For workflow 4 (XML to Compose)

1. What is the migration unit, and is the behavior test suite ready?
2. Which custom Views exist, and what is each one's exit plan?
3. Where are insets and edge-to-edge handled today?
4. Which accessibility bugs exist in the legacy screen that the migration should fix deliberately?
5. Who signs off visual parity, and with what screenshots?

### 13.5 For workflow 5 (push)

1. Payload style: full content or pointer?
2. Channel list, importances, and who owns channel naming?
3. Permission request moment and rationale copy?
4. What happens cold-start, and what is the tap-to-screen map?
5. What is logged about payloads (answer: nothing sensitive) and what is tracked?
6. Opt-out plumbing: which channel disables remove which server state?

### 13.6 For workflow 6 (deep links)

1. Route inventory with parameter types and access rules?
2. Domain for App Links, and who publishes assetlinks.json?
3. Pending-link flow for unauthenticated users: where stored, when resumed?
4. Error path for invalid links, and its analytics?
5. Which routes must never be reachable by link (settings internals, admin surfaces)?

### 13.7 For workflow 7 (WorkManager)

1. Work contract: one-time or periodic; expedited or regular?
2. Constraints and backoff policy with caps?
3. Idempotency mechanism per retry?
4. What lands in input/output Data (ids only) and what in the store?
5. Foreground type needed, and its notification copy?
6. Who observes state, and where in the UI?

### 13.8 For workflow 8 (module extraction)

1. Which threshold triggered this, with measured numbers?
2. What is the module's public API surface, exactly?
3. Which shared code was discovered, and where does it go (core modules)?
4. Who owns the module after extraction?
5. What is the build-time expectation after extraction (scan comparison)?

### 13.9 For workflow 9 (release)

1. Signing ceremony: upload key custody, CI injection, rotation plan?
2. Versioning scheme and automation source?
3. Minified smoke list (which flows get exercised on the R8 build before upload)?
4. Staged rollout percentages, halt thresholds, and who has halt authority?
5. What evidence does the release gate need this cycle?

## 14. Environment and tooling prerequisites

### 14.1 The standard dev environment

- JDK 17, current Android Studio, emulator images at minSdk, a mid API level, and the latest level.
- A physical low-end device for performance evidence (R-AND-59) — the emulator lies about frame pacing.
- CI: JVM unit tests, instrumented subset on emulator (migration tests, deep-link table), macrobenchmark job, and the rule-catalog jobs from `../rules/android-rule-catalog.md` section 26.

### 14.2 Device matrix minimum

| Device class | Purpose |
| --- | --- |
| minSdk emulator | LAW-14 floor: guarded paths, legacy behavior |
| Latest-API emulator | targetSdk behavior changes, edge-to-edge |
| Mid-range physical | performance evidence, camera/battery-sensitive features |
| Low-end physical (or throttled) | frame budget, memory pressure, restore-under-pressure |

### 14.3 Tooling per workflow

| Workflow | Tooling |
| --- | --- |
| 1 | Layout Inspector (recomposition counts), preview pane, `am kill` |
| 2 | MockWebServer, staging API, `adb shell pm get-app-links` (workflow 6 overlap) |
| 3 | Room schema export, migration test helper, EXPLAIN QUERY PLAN |
| 4 | Paparazzi/Roborazzi, Espresso/Compose test harness |
| 5 | Firebase console test messages, permission adb commands |
| 6 | `pm get-app-links`, statement checker tool |
| 7 | work-testing builders, `dumpsys jobscheduler` |
| 8 | Gradle build scans, dependency-analysis plugin |
| 9 | apkanalyzer, Play Console, crash dashboard |

## 15. Sequencing and pairing

### 15.1 Recommended sequencing for a greenfield feature

```text
1. Workflow 3 (store exists?)         ── no data? build it first
2. Workflow 2 (network exists?)       ── client, auth, error mapping
3. Workflow 1 (screen)                ── state machine, tests, previews
4. Workflow 6/5 (entry points)        ── links and notifications touch the screen
5. Workflow 7 (background work)       ── sync and pending mutations
6. Workflow 9 (release evidence)      ── gate + smoke on the minified build
```

Skipping ahead (building the screen before the store exists) is the classic source of throwaway mocks that linger for quarters; the sequencing is the guard.

### 15.2 Pairing matrix

| Workflow | Pairs with | Shared evidence |
| --- | --- | --- |
| 1 | 2, 3 | restore test, offline banner |
| 2 | 7 | retry/backoff, token single-flight |
| 3 | 7 | pending-sync flags, migrations |
| 4 | 1 | previews, semantics, screenshots |
| 5 | 6 | tap-to-screen deep link validation |
| 6 | 5 | assetlinks + permission flows |
| 7 | 2, 3 | idempotency, constraints |
| 8 | 9 | release build through the new module |
| 9 | all | gate evidence roll-up |

### 15.3 Anti-sequences (what not to do)

- Release setup (9) after the feature freeze: signing and R8 surprises then have no room; run 9's smoke on the minified build early.
- Module extraction (8) mid-feature: extraction is a structural change; it lands between features, not during one.
- Migration (4) with a ViewModel refactor: two variables in one change; behavior tests need a stable subject.
- Deep links (6) after marketing ships the URLs: assetlinks and validation must exist before the links go public.

### 15.4 Workflow retrospective

After each substantial run, two questions close the loop:

1. Which verification caught a real problem, and which was ceremony? (Adjust the workflow's steps.)
2. Which failure point repeated despite being listed? (Move it earlier in the workflow or make its check mechanical.)

The answers update this file in the same sprint, keeping the workflows aligned with how the team actually ships.

## 16. Rollback and exit criteria per workflow

A workflow ends in one of two states: **closed** (exit criteria met, evidence attached to the PR or the gate checklist) or **aborted along a ladder** (partial artifacts either kept deliberately or reverted cleanly). This section gives both, per workflow. It complements the workflow bodies above and never repeats them: each entry answers "when may I stop" and "how do I back out at each stage". The rollback ladders are written as fenced maps so they can be pasted into the change note when an abort actually happens.

### 16.1 Workflow 1 (new screen)

**Exit criteria.**

- All step verifications recorded; restore (`am kill`) and rotation evidence attached to the PR.
- ViewModel and Compose tests green in CI; previews compile in the preview job.
- Gate items for the screen marked with evidence; exceptions recorded per the catalog's exception format.

**Rollback ladder.**

```text
before the screen compiles → nothing merged; close the branch, keep the state-machine notes
after ViewModel exists     → keep state type + ViewModel + tests; revert only UI files (they are additive)
after restore test         → do not revert silently: a found restore bug is real; fix or file before merge
after gate                 → revert means re-running workflow 1 for this screen; the evidence ledger starts over
```

**No-return point.** Once restore evidence exists, a revert hides a known property; any revert carries a follow-up task that re-runs the restore step.

### 16.2 Workflow 2 (network layer)

**Exit criteria.**

- Contract tests, single-flight refresh test, and error-mapping tests green in CI.
- Client-builder grep returns exactly one production construction site.
- Security-layer evidence (TLS config, pin documentation) attached.

**Rollback ladder.**

```text
before the authenticator → client + timeouts can merge alone; auth lands in a later PR behind a flag
after DTO freeze         → DTOs merge only with their contract tests; revert DTO and tests together, never apart
after error mapping      → the sealed error type is API; a revert needs a deprecation note for consumers
after pinning            → revert pins but keep the rotation plan on file; the plan is a deliverable
```

**No-return point.** Once staging traffic runs through the client, timeouts and pins are live contract; changes go through workflow 9's release evidence.

### 16.3 Workflow 3 (local persistence)

**Exit criteria.**

- Migration test passes from every shipped schema version to the new one.
- Airplane-mode render evidence for the screens that read the store.
- Writer inventory confirmed: one repository per table, no UI-level DAO access.

**Rollback ladder.**

```text
before schema freeze    → entity churn is free; no migrations exist yet
after first migration   → every later change is forward-only; a destructive edit needs a new version and a written plan
after store is truth    → reverting the store breaks readers; new work must build on it instead
```

**No-return point.** A shipped schema version never changes; it only accretes. Version numbers are history, not configuration.

### 16.4 Workflow 4 (XML to Compose migration)

**Exit criteria.**

- Screenshot parity accepted (light, dark, enlarged font) for the migrated screen.
- Behavior tests green on the Compose path; semantics inventory carried over fully.
- Telemetry or manual QA confirms no interaction regressions during the overlap window.

**Rollback ladder.**

```text
before the swap   → XML stays the source of truth; the Compose file lives preview-only
after the swap    → keep both entry points for one release, compare crash and jank rates, then remove XML
after XML cleanup → removal is final; rollback is git history, not a resurrected layout file
```

**No-return point.** Layout-file deletion. Restoring the XML path afterward means re-authoring, not checkout.

### 16.5 Workflow 5 (push notifications)

**Exit criteria.**

- Token lifecycle evidence on install and refresh; backend staging confirms receipt.
- Cold-start and warm-start tap tests pass per notification type.
- Permission flow evidence per API level; channel settings screen wired.

**Rollback ladder.**

```text
before channels exist → SDK and token plumbing can ship dark; nothing is displayed yet
after channel creation → channel names are permanent; changes are new channels, never edits
after permission UX    → lowering or widening request timing needs a design note; never silent
```

**No-return point.** The backend token registry going live; a client-side revert must keep the token-removal endpoint functional.

### 16.6 Workflow 6 (deep links)

**Exit criteria.**

- Verified-domain evidence from `pm get-app-links`; statement file matches the shipped signature.
- Full validation test table green (valid, malformed, unauthorized, missing parameter).
- Pending-auth resumption test passes; error path lands on a safe screen.

**Rollback ladder.**

```text
before assetlinks    → intent filters may ship unverified; links fall back to the browser safely
after verification   → keep the statement file in sync with every signing-key rotation (workflow 9)
after URLs go public → validation changes are security fixes with expedited review, not refactors
```

**No-return point.** Once marketing ships the URLs, the validation table is release-blocking; the links are public contract.

### 16.7 Workflow 7 (WorkManager background job)

**Exit criteria.**

- Idempotency test green; retry bounds verified under virtual time.
- Constraint behavior observed on a device (network type, charging, storage).
- Cancel/replace policy tested with the unique work name.

**Rollback ladder.**

```text
before first enqueue → worker code merges dormant behind a feature flag
after enqueue        → enqueued work survives app updates; the new version must still handle old work
after periodic start → interval changes need a documented replace policy for existing periodic work
```

**No-return point.** A periodic work name is contract with the OS; renaming orphans jobs on updated installs.

### 16.8 Workflow 8 (feature module extraction)

**Exit criteria.**

- The module builds alone; the dependency graph matches the target drawn in the extraction plan.
- CI wall-clock time improves measurably; the build-scan comparison is the evidence.
- No dangling imports of the old package anywhere in the repo.

**Rollback ladder.**

```text
before the move      → strict package boundaries; extraction stays mechanical
mid-extraction       → movement PRs contain moves only; a behavior change found mid-move is split into its own PR
after consumers move → the old package is deleted in the same PR; nothing imports both shapes
```

**No-return point.** Once two features import the new module, the extraction direction is locked; reversing it repeats the whole workflow.

### 16.9 Workflow 9 (release build setup)

**Exit criteria.**

- Signed artifact installs and runs on the min and target API devices; minified smoke passes on the chosen flows.
- Mapping file uploaded and retrievable; version recorded in the execution record (section 12).
- R8 keep-rule audit reviewed; no suppressed warnings without comments.

**Rollback ladder.**

```text
before first upload  → all settings are reversible in build files; iterate freely
after version scheme → the versionCode scheme is frozen; changes need a written migration note
after store push     → rollback is a hotfix, not a revert; keep the previous mapping retrievable
```

**No-return point.** A published release. Everything after it is forward fixes.

## 17. Pre-run gatekeeper trees

Each tree is the go/no-go map run before spending workflow time. It encodes the sequencing rules of section 15 and the selection map of section 11 as executable questions: when an early branch fails, the tree routes to the prerequisite workflow instead of letting the run start and stall. Paste the relevant tree into the planning note and tick the branch taken; the ticked tree is part of the execution record (section 12).

### 17.1 Gatekeeper for workflow 1 (new screen)

```text
Want a new screen
├─ Does the data already exist in a store or repository?
│     └─ no → workflow 3 (persistence) or workflow 2 (network) first
├─ Is the entry point decided (route, link, notification)?
│     ├─ deep link → workflow 6's route table first
│     └─ plain route → continue
├─ Are the states derivable from contract or design?
│     └─ no → blocked: get the contract; previews come from states, not pixels
├─ Are preview and emulator tooling available (section 14)?
│     └─ no → install before step 1; previews are steps, not decoration
└─ GO → run workflow 1
```

### 17.2 Gatekeeper for workflow 2 (network layer)

```text
Want a network layer
├─ Does the API contract exist (spec or captured payloads)?
│     └─ no → capture staging payloads first; guessed shapes fail contract tests later
├─ Is the auth model decided (none, static token, refresh)?
│     └─ undecided → decide now; the single-flight design depends on it
├─ Does an OkHttp client already exist in the app?
│     ├─ yes → extend it; a second client violates R-AND-33
│     └─ no → continue
├─ Are error semantics agreed with the backend (retryable vs fatal)?
│     └─ no → agree per status class; mapping without agreement is guesswork
└─ GO → run workflow 2
```

### 17.3 Gatekeeper for workflow 3 (local persistence)

```text
Want local persistence
├─ Is the data durable across sessions?
│     └─ no → in-memory state is enough (LAW-03 escape); skip the store
├─ Is the schema drafted with keys, indices, nullability?
│     └─ no → draft first; migrations inherit every early mistake
├─ Does a store already exist on devices?
│     ├─ yes → migration plan required from every shipped version
│     └─ no → version 1 starts free of migration debt
├─ Are the writers identified (one repository per table)?
│     └─ no → name them now; two writers later is a LAW-03 failure
└─ GO → run workflow 3
```

### 17.4 Gatekeeper for workflow 4 (XML to Compose)

```text
Want an XML to Compose migration
├─ Is screen behavior covered by tests?
│     └─ no → write behavior tests on the XML screen first; they become the safety net
├─ Is the semantics inventory taken (roles, labels, actions)?
│     └─ no → walk TalkBack on the XML screen; parity is the acceptance bar
├─ Are parity screenshots captured (light, dark, enlarged font)?
│     └─ no → capture before touching anything
├─ Is a ViewModel refactor pending too?
│     └─ yes → split the changes: migration first, refactor second (section 15.3)
└─ GO → run workflow 4
```

### 17.5 Gatekeeper for workflow 5 (push notifications)

```text
Want push notifications
├─ Are the Firebase project and google-services.json in place?
│     └─ no → infrastructure first; this is a blocking external dependency
├─ Is the payload style decided (full content vs pointer)?
│     └─ pointer → the fetch-then-notify path needs workflow 7 readiness
├─ Is the channel taxonomy drafted (names are permanent)?
│     └─ no → draft now; renaming later creates duplicate channels
├─ Is the permission strategy agreed (contextual, never cold start)?
│     └─ no → agree with design; over-requesting is a listed failure point
└─ GO → run workflow 5
```

### 17.6 Gatekeeper for workflow 6 (deep links)

```text
Want deep links
├─ Are the route inventory and access rules written?
│     └─ no → write them; a linkable screen without rules is an IDOR candidate
├─ Is the web team contacted for assetlinks.json?
│     └─ no → start now; server cooperation is the long pole
├─ Are signing keys known (Play App Signing and upload)?
│     └─ fingerprints feed the statement file; workflow 9 must be settled
├─ Is the validation test table scaffolded (valid, malformed, unauthorized)?
│     └─ no → scaffold it before wiring; the table is the acceptance test
└─ GO → run workflow 6
```

### 17.7 Gatekeeper for workflow 7 (WorkManager job)

```text
Want background work
├─ Is the work deferrable and durable?
│     └─ no, the user waits → screen scope or repository call, not WorkManager
├─ Is the idempotency strategy decided (key, upsert, transaction)?
│     └─ no → decide; retries without idempotency duplicate effects
├─ Are constraints known (network type, charging, storage)?
│     └─ undecided → list them; constraints are the correctness mechanism
├─ Is the cancel/replace policy defined (unique name)?
│     └─ no → name it now; renaming later orphans jobs (section 16.7)
└─ GO → run workflow 7
```

### 17.8 Gatekeeper for workflow 8 (module extraction)

```text
Want a module extraction
├─ Is a threshold met (build time, ownership, reuse; LAW-13)?
│     └─ no → stay single-module; tighten package boundaries instead
├─ Is the change between features?
│     └─ mid-feature → schedule after the feature lands (section 15.3)
├─ Is the shared core extracted first?
│     └─ no → extract :core:* before any :feature:*
├─ Is the CI budget reviewed for the larger graph?
│     └─ no → module count is a cost; confirm build minutes first
└─ GO → run workflow 8
```

### 17.9 Gatekeeper for workflow 9 (release build)

```text
Want a release build
├─ Do signing keys exist and are they stored per the security workflow?
│     └─ no → generate and secure first; signing is a hard dependency
├─ Is the minSdk/targetSdk audit current (LAW-14)?
│     └─ stale → run the behavior-change audit before minification masks failures
├─ Is the version scheme decided (code, name, hotfix policy)?
│     └─ no → decide; the scheme freezes after first upload (section 16.9)
├─ Is the minified smoke plan ready (which flows, which device tier)?
│     └─ no → pick the top flows; R8 issues surface only on real usage
└─ GO → run workflow 9
```

## 18. Timing, staffing, and feedback loops

Planning numbers from past runs. They are medians for a fluent pair on a codebase that already follows this skill; first runs on a new codebase take roughly double. Use them to size tasks, and use the feedback order to pick the cheapest first signal — when a step is uncertain, run the loop that fails fastest before running the loop that proves most. When an actual run diverges from these numbers by more than a factor of two, record it in the retrospective (section 15.4); these entries are maintained like rules, with evidence.

### 18.1 Workflow 1 (new screen)

- **Staffing**: one engineer plus a reviewer; no cross-team dependency.
- **Wall clock**: two to three days for a screen of feed complexity.
- **Feedback order**: JVM state test, then preview render, then emulator UI test, then the device restore test.
- **Parallelizable**: previews and semantics work once the screen compiles; restore and rotation checks run on a device while tests mature.

### 18.2 Workflow 2 (network layer)

- **Staffing**: one engineer; backend contact for error-semantics agreement.
- **Wall clock**: three to four days including mock-server auth tests.
- **Feedback order**: contract tests, then the concurrent-401 single-flight test, then staging smoke.
- **Parallelizable**: DTO contract tests versus interceptor code after the interface freeze.

### 18.3 Workflow 3 (local persistence)

- **Staffing**: one engineer; deeper migrations add review time, not headcount.
- **Wall clock**: two to four days depending on migration depth.
- **Feedback order**: migration test on the JVM (Robolectric), then a device upgrade test from the oldest shipped build.
- **Parallelizable**: DAO tests versus entities after the schema freeze.

### 18.4 Workflow 4 (XML to Compose)

- **Staffing**: one engineer who knows the screen; a second reviewer with Compose depth.
- **Wall clock**: three to five days for a mid-complexity screen.
- **Feedback order**: screenshot parity first (fastest catch of visual drift), then behavior tests, then the TalkBack pass.
- **Parallelizable**: not across people unless split per component; the migration is one subject.

### 18.5 Workflow 5 (push notifications)

- **Staffing**: one engineer plus backend coordination for token registration.
- **Wall clock**: about three days, plus external lead time for the backend piece.
- **Feedback order**: payload-validation unit tests, then emulator tap tests (cold and warm), then a staging push end to end.
- **Parallelizable**: channel setup and settings screen wiring while payload tests run.

### 18.6 Workflow 6 (deep links)

- **Staffing**: one engineer; web-team cooperation for the statement file.
- **Wall clock**: about two days of client work plus external wait for verification.
- **Feedback order**: the navigation test table on Robolectric, then `pm get-app-links` on a device.
- **Parallelizable**: validation layer tests while the statement file propagates.

### 18.7 Workflow 7 (WorkManager job)

- **Staffing**: one engineer.
- **Wall clock**: about two days.
- **Feedback order**: worker unit test with the test driver, then constraint behavior on an emulator (airplane toggle, charging state).
- **Parallelizable**: none of substance; the work is serial by nature.

### 18.8 Workflow 8 (module extraction)

- **Staffing**: one engineer for the moves; reviewer checks that moves stay moves.
- **Wall clock**: two to three days, purely mechanical when the gatekeeper tree passed.
- **Feedback order**: build the module alone in CI on every movement commit; the graph check fails fastest.
- **Parallelizable**: no; parallel movement across features creates merge conflict storms.

### 18.9 Workflow 9 (release build setup)

- **Staffing**: one engineer with access to signing material; release captain approves.
- **Wall clock**: one to two days the first time, hours on later runs.
- **Feedback order**: local `assembleRelease`, then minified smoke on the low-end tier, then a store upload dry run.
- **Parallelizable**: smoke plan and mapping pipeline while signing config stabilizes.
