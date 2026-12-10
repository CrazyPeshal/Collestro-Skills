# Android Library Repos: Deep Reference (Collestro Skills)

Knowledge base reference file for Collestro android tasks. It covers seven core
libraries: the HTTP stack (OkHttp), the REST facade (Retrofit), image loading (Coil),
both dependency-injection options (Koin and Dagger), and the JVM testing pair
(Paparazzi and Robolectric).

Fetched: 2026-12-07. Primary evidence is raw README content retrieved over HTTPS from
raw.githubusercontent.com. All seven repos were retrieved successfully. See section 9
(status table) and section 10 (what was not verified) before trusting any single claim.

## Table of contents

- [1. How to read this file](#1-how-to-read-this-file)
- [2. OkHttp (square/okhttp)](#2-okhttp-squareokhttp)
- [3. Retrofit (square/retrofit)](#3-retrofit-squareretrofit)
- [4. Coil (coil-kt/coil)](#4-coil-coil-ktcoil)
- [5. Koin (InsertKoinIO/koin)](#5-koin-insertkoiniokoin)
- [6. Dagger (google/dagger)](#6-dagger-googledagger)
- [7. Paparazzi (cashapp/paparazzi)](#7-paparazzi-cashapppaparazzi)
- [8. Robolectric (robolectric/robolectric)](#8-robolectric-robolectricrobolectric)
- [9. Status table](#9-status-table)
- [10. What was not verified](#10-what-was-not-verified)

## 1. How to read this file

### 1.1 Purpose and scope

This file is the library-side companion to `android-platform-repos.md`, which covers
Google and JetBrains sample/platform repositories. Each library here gets one section
with the same six-part structure:

- N.1 What it is: repo-derived facts only (traceable to the fetched README text).
- N.2 What it enforces: conventions, API contracts and rules the library follows or
  documents.
- N.3 Patterns worth copying: annotated good/bad Kotlin examples written from standard
  public knowledge of the tool. The code is illustrative for this file, not copied
  from the repos.
- N.4 Laws and principles: mapping the Collestro android concepts - unidirectional
  data flow, state hoisting, structured concurrency, lifecycle awareness, layered
  architecture, testability - onto this library's feature set.
- N.5 How to apply it in a Collestro android task: when to reach for the library and
  when not to.
- N.6 Verification and common mistakes: local checks and typical failure modes.

The platform file handles app-level architecture (unidirectional data flow, modular
samples, multiplatform UI) and end-to-end testing; this file handles the single
libraries those apps are built from: transport, serialization, images, wiring, and JVM
test tooling.

### 1.2 How the data was fetched

- Method: raw `README.md` files were fetched from raw.githubusercontent.com over HTTPS
  with curl, from each repo's default branch (branch per repo is recorded in section
  9). No repo's README is quoted beyond what was retrieved.
- The GitHub REST API (api.github.com) answered HTTP 403 in this environment, so star
  counts, issue counts, release tags and push dates were NOT captured. All
  repo-derived statements come from README text only.
- The github.com HTML pages returned HTTP 200 but were not parsed; README text is the
  evidence base.

### 1.3 Status legend

- [FETCHED]: README retrieved successfully on 2026-12-07; sections N.1 and N.2 are
  grounded in that text.
- [UNAVAILABLE]: neither the main nor the master README could be retrieved; such a
  repo would get a status line in section 9 and NO content section. In this revision,
  all seven libraries are [FETCHED]; the legend is retained for future refreshes.

### 1.4 What is repo-derived vs general engineering knowledge

- Repo-derived claims appear in N.1 and N.2 and are traceable to fetched README text.
- Sections N.3 to N.6 mix standard public knowledge of well-known libraries (marked
  "(general knowledge)") with Collestro-specific application advice. General-knowledge
  statements must not be read as "the repo says".
- Nothing is invented about a repository. Facts that could not be verified are either
  marked as general knowledge or listed in section 10.

### 1.5 Suggested reading order for a task

1. OkHttp (section 2) first if the task touches any networking: it defines the client
   object model everything else sits on.
2. Retrofit (section 3) for the REST API surface; Coil (section 4) for images.
3. Koin (section 5) and Dagger (section 6) when a decision between runtime and
   compile-time dependency injection is on the table; read both before choosing.
4. Paparazzi (section 7) and Robolectric (section 8) when building the JVM test layer;
   they are complementary, not competing.

### 1.6 Cautions

- Library READMEs are marketing-adjacent: they describe intent, not your project's
  integration state. Verify versions and behavior locally before quoting.
- Version numbers visible in the fetched text (for example OkHttp 5.5.1 or Coil
  3.6.3) are from the fetch date and will drift.
- Retrofit's README is intentionally minimal and points to its website for everything;
  the facts captured here are only those the README itself states.
- Code examples in N.3 are simplified patterns, not production-ready drops.

## 2. OkHttp (square/okhttp)

Status: [FETCHED] (branch main).
Default branch used for fetch: main.

### 2.1 What it is (repo-derived facts only)

OkHttp is "an HTTP client that's efficient by default". The README opens with the
positioning that HTTP is how modern applications network and that doing it efficiently
makes apps load faster and saves bandwidth.

Efficiency features (repo-derived):

- HTTP/2 support allows all requests to the same host to share a socket.
- Connection pooling reduces request latency when HTTP/2 is not available.
- Transparent GZIP shrinks download sizes.
- Response caching avoids the network completely for repeat requests.

Resilience features (repo-derived, the README's "perseveres when the network is
troublesome" passage):

- Silently recovers from common connection problems.
- If a service has multiple IP addresses, OkHttp attempts alternate addresses when the
  first connect fails - necessary for IPv4+IPv6 and services hosted in redundant data
  centers.
- Supports modern TLS features: TLS 1.3, ALPN, certificate pinning; can be configured
  to fall back for broad connectivity.

API model (repo-derived):

- Request/response API designed with fluent builders and immutability.
- Supports both synchronous blocking calls and async calls with callbacks.
- README examples: a `run(url)` function that builds a `Request`, calls
  `client.newCall(request).execute()`, and reads `response.body().string()` inside
  try-with-resources; and a `post(url, json)` function using `RequestBody.create` with
  a JSON `MediaType`.

Specification posture (repo-derived):

- OkHttp "follows modern HTTP specifications": RFC 9110 (HTTP semantics), RFC 9111
  (HTTP caching), RFC 9112 (HTTP/1.1), RFC 9113 (HTTP/2), RFC 6455 (WebSockets), and
  the WHATWG server-sent events spec.
- Where the spec is ambiguous, OkHttp follows modern user agents such as popular
  browsers or common HTTP libraries.
- It is "principled and avoids being overly configurable", especially configuration
  that works around buggy servers, tests invalid scenarios, or contradicts the RFCs.
  Documented example limitations: it does not allow GET with a body; the cache is not
  an interface with alternative implementations.

Platform and runtime facts (repo-derived):

- Works on Android 5.0+ (API level 21+) and Java 8+.
- On Android, uses AndroidX Startup; if the initializer is disabled in the manifest,
  apps must call `OkHttp.initialize(applicationContext)` in `Application.onCreate`.
- Depends on Okio for high-performance I/O and the Kotlin standard library.
- The README recommends keeping OkHttp up to date "as with auto-updating web
  browsers", because the TLS ecosystem changes and OkHttp tracks it to improve
  connectivity and security.
- Uses the platform's built-in TLS implementation; on JVM platforms it supports
  Conscrypt (BoringSSL integration) when Conscrypt is inserted as the first security
  provider.
- The legacy 3.12.x branch supports Android 2.3+ (API 9) and Java 7, and the README
  says these platforms should not be used (they lack TLS 1.2 support).

Release and packaging facts (repo-derived):

- Latest release cited in the README: 5.5.1 on Maven Central, with a BOM
  (`okhttp-bom`) that lets you add artifacts without pinning each version.
- OkHttp is published as a Kotlin Multiplatform project; Maven users must choose
  between `okhttp-jvm` and `okhttp-android` (the plain `okhttp` artifact is empty in
  Maven projects). Gradle handles this automatically.
- R8 and ProGuard rules are available.

Testing and tooling facts (repo-derived):

- MockWebServer is "a library for testing HTTP, HTTPS, and HTTP/2 clients", published
  as `mockwebserver3` (with junit4 and junit5 companion modules). The README states it
  is used firstly for OkHttp's internal testing and for basic testing of apps using
  OkHttp; it is not a full-featured standalone HTTP testing library and is not being
  actively developed for new features - the README suggests MockServer for such needs.
- GraalVM native images should work automatically; the `okcurl` module is the example.
- OkHttp 5.2+ implements Java 9 modules: builds fail if application code attempts to
  use internal packages (the README's example error is about
  `okhttp3.internal.platform`). The stable public API is defined by the module list:
  `okhttp3`, `okhttp3.brotli`, `okhttp3.coroutines`, `okhttp3.dnsoverhttps`,
  `okhttp3.java.net.cookiejar`, `okhttp3.logging`, `okhttp3.sse`, `okhttp3.tls`,
  `okhttp3.urlconnection`, `mockwebserver3`, `mockwebserver3.junit4`,
  `mockwebserver3.junit5`.

License: Apache 2.0 (Copyright 2019 Square, Inc. in the README header).

### 2.2 What it enforces (repo-derived conventions and contracts)

- One client, many requests: the API model is a shared `OkHttpClient` with immutable
  `Request`/`Response` objects built by fluent builders. The examples instantiate one
  client and reuse it, which is the contract Retrofit and Coil both build upon.
- RFC compliance over configurability: the library deliberately refuses certain
  escape hatches (no GET bodies; non-swappable cache implementation). Integration code
  should not try to bend it toward invalid HTTP.
- Module-enforced API surface: since 5.2, internal packages are not visible across
  Java module boundaries, so depending on `okhttp3.internal.*` is a build error by
  design, not a lint warning.
- Version currency is a security contract: the README ties staying current to TLS
  ecosystem changes; pinning an old OkHttp is treated as a security problem.
- Blocking and async are both first-class: `execute()` and the callback-based path are
  part of the core API surface; the `okhttp3.coroutines` module exists in the stable
  module list for coroutine integration.
- MockWebServer's scope is basic client testing: the README's own framing tells you
  when you have outgrown it.

General knowledge additions (not repo claims from this fetch): the interceptor chain
(application vs network interceptors) is OkHttp's best-known extension point, and the
logging-interceptor artifact is the standard debugging tool. Both are consistent with
the module list above but were not in the fetched README text.

### 2.3 Patterns worth copying (general knowledge, annotated)

Pattern A: one shared, tuned client; requests are cheap and disposable.

Good:

```kotlin
class AppHttp(
    auth: AuthTokenProvider,
    cacheDir: File,
) {
    val client: OkHttpClient = OkHttpClient.Builder()
        .cache(Cache(cacheDir, 20L * 1024 * 1024))          // honor response caching
        .connectTimeout(10, TimeUnit.SECONDS)
        .readTimeout(30, TimeUnit.SECONDS)
        .addInterceptor(AuthInterceptor(auth))              // application-level header
        .addInterceptor(HttpLoggingInterceptor().apply {
            level = HttpLoggingInterceptor.Level.BASIC      // never log bodies in prod
        })
        .build()
}
```

Why it is good: connection pool, cache, and TLS settings are configured once; the
interceptor that adds auth runs at the application layer so it survives redirects; the
client is injected and therefore replaceable in tests.

Bad:

```kotlin
suspend fun fetchUser(id: String): User {
    val client = OkHttpClient()                 // new pool, new cache, per request
    val request = Request.Builder()
        .url("https://api.example.com/users/$id")
        .build()
    val response = client.newCall(request).execute()   // blocking on the caller thread
    return response.body!!.string().fromJson()         // leak-prone and thread-blocking
}
```

Why it is bad: a fresh client per request defeats connection pooling and caching;
`execute()` blocks the calling thread (crashes with NetworkOnMainThreadException on the
UI thread); `!!` on the body plus a one-shot string read invites resource leaks.

Pattern B: interceptors as cross-cutting middleware.

Good:

```kotlin
class AuthInterceptor(private val tokens: AuthTokenProvider) : Interceptor {
    override fun intercept(chain: Interceptor.Chain): Response {
        val request = chain.request().newBuilder()
            .header("Authorization", "Bearer ${tokens.current()}")
            .build()
        val response = chain.proceed(request)
        if (response.code == 401) {
            tokens.refresh()
            val retry = chain.request().newBuilder()
                .header("Authorization", "Bearer ${tokens.current()}")
                .build()
            return chain.proceed(retry)     // one bounded retry, no recursion
        }
        return response
    }
}
```

Why it is good: auth lives in one place instead of every call site; the retry is
bounded and explicit; the interceptor composes with Retrofit and Coil because they all
run on the same client.

Bad:

```kotlin
fun apiCall(): Response {
    val token = tokens.current()
    val r1 = Request.Builder().url(url).header("Authorization", "Bearer $token").build()
    val resp = client.newCall(r1).execute()
    if (resp.code == 401) {
        tokens.refresh()
        val r2 = Request.Builder().url(url).header("Authorization", "Bearer ${tokens.current()}").build()
        return client.newCall(r2).execute()   // duplicated in every repository
    }
    return resp
}
```

Why it is bad: auth logic is copy-pasted per call site; one forgotten retry path is an
intermittent production failure.

Pattern C: test the transport with MockWebServer3, not the real network.

Good (general knowledge of the mockwebserver3 API):

```kotlin
class UserServiceTest {
    private lateinit var server: MockWebServer

    @BeforeEach fun setUp() {
        server = MockWebServer()
        server.start()
    }

    @AfterEach fun tearDown() {
        server.shutdown()
    }

    @Test
    fun `parses user from json`() {
        server.enqueue(
            MockResponse().setBody("""{"id":1,"name":"Ada"}""").setHeader("Content-Type", "application/json"),
        )
        val service = UserService(OkHttpClient(), server.url("/").toString())

        val user = runBlocking { service.fetch(1) }

        assertEquals("Ada", user.name)
        assertEquals("/users/1", server.takeRequest().path)
    }
}
```

Why it is good: the test pins both parsing and the actual request path; no network
flakiness; failures are reproducible because responses are scripted.

Bad:

```kotlin
@Test
fun `fetches real user`() = runBlocking {
    val user = service.fetch(1)   // hits production; depends on data and uptime
    assertTrue(user.name.isNotBlank())
}
```

Why it is bad: the assertion depends on live server data; the test fails for reasons
unrelated to the code under test.

Coroutines note (general knowledge): the `okhttp3.coroutines` module in the stable
module list provides suspend integration for calls; when adopting it, keep the same
client instance so interceptors and pooling apply.

### 2.4 Laws and principles it embodies (Collestro android mapping)

- Layered architecture: the interceptor chain is a middleware stack layered between
  your code and the socket; application vs network interceptors are two explicit
  layers (general knowledge of the documented interceptor model).
- Testability: MockWebServer makes the transport layer testable in isolation, which is
  what makes repository-level tests meaningful.
- Structured concurrency: coroutine integration turns blocking calls into suspend
  functions that obey caller scopes; unscoped callbacks remain available but are the
  lower-level path.
- Lifecycle awareness: not an OkHttp concern by itself; the correct pattern is that
  lifecycle owners cancel their scopes and in-flight calls die with them (general
  knowledge).
- Unidirectional data flow: OkHttp sits below the flow of state; immutable Request and
  Response objects keep the boundary values safe to pass between layers.
- RFC discipline as a design law: refusing invalid-but-convenient configuration is the
  library's stated principle; teams inherit correctness by default.

### 2.5 How to apply it in a Collestro android task

Reach for OkHttp when:

- The task involves any HTTP: direct client use, or as the engine under Retrofit and
  Coil (both integrate with it; Coil even ships a dedicated network artifact for it).
- The task mentions retries, auth headers, logging, or caching policy: those live in
  interceptors and client configuration, not in each repository.
- A test plan mentions deterministic network behavior: MockWebServer3 is the tool.
- TLS/connectivity issues are reported on specific devices: the README's resilience
  features (alternate addresses, TLS fallback) are the relevant behavior surface.

Do NOT reach for it when:

- The task is WebSocket or SSE-focused but the team wants typed API definitions;
  evaluate whether OkHttp's sse/websocket support plus a thin wrapper suffices before
  adding another stack.
- The task wants to fake invalid HTTP behavior (bad headers, GET bodies): OkHttp
  deliberately refuses; use a different tool for protocol conformance testing.
- You are pinning the legacy 3.12.x branch: the README says those platforms should not
  be used.

Checklist:

1. Exactly one OkHttpClient in the DI graph, configured with timeouts and cache.
2. Cross-cutting headers and retries are interceptors, not per-call code.
3. Network-dependent tests run against MockWebServer3.
4. OkHttp version is current; R8 rules resolve from the artifacts.

### 2.6 Verification and common mistakes

How to verify claims locally:

- Check the version catalog for a single `okhttp` (or `okhttp-bom`) version and
  confirm no module pins its own client configuration.
- Confirm interceptors are registered on the shared client, by reading the client
  provider in the DI module.
- Run a MockWebServer3-based test and assert on `takeRequest()` to verify paths and
  headers actually sent.

Common mistakes:

- Constructing `OkHttpClient()` per request; it silently discards pooling and caching.
- Calling `response.body` more than once or after the response is consumed; the body
  is a one-shot stream (general knowledge of Okio-backed bodies).
- Logging at BODY level in release builds; request bodies carry user data.
- Assuming interceptors are free: each application interceptor runs on every request;
  network interceptors see retries, so measure before stacking heavy logic there.
- Using internal APIs (`okhttp3.internal.*`): with Java module enforcement in 5.2+,
  this fails the build by design.
- Treating MockWebServer as a general-purpose HTTP mock for all needs; the README
  itself states it is basic and not actively developed for new features.

## 3. Retrofit (square/retrofit)

Status: [FETCHED] (branch master).
Default branch used for fetch: master.

### 3.1 What it is (repo-derived facts only)

Retrofit is "a type-safe HTTP client for Android and Java". Its README is
deliberately minimal: nearly every substantive question is answered by pointing to the
project website, so the facts captured here are exactly those the README states.

Distribution and requirements (repo-derived):

- Maven coordinates: `com.squareup.retrofit2:retrofit:3.0.0`; the latest JAR is linked
  from Maven Central; development snapshots are available in Sonatype's snapshots
  repository.
- Requires at minimum Java 8+ or Android API 21+.

Obfuscation facts (repo-derived):

- With R8, shrinking and obfuscation rules are included automatically.
- ProGuard users must manually add the options from the bundled `retrofit2.pro` file,
  and may also need OkHttp's rules, since OkHttp is a dependency of Retrofit.

Documentation posture (repo-derived):

- The README's only substantive content beyond the above is a link to the project
  website "for more information", plus the Apache 2.0 license block (Copyright 2013
  Square, Inc.). Anything more specific about annotations, converters, or adapters
  must come from general knowledge (sections below) and be verified against the
  website, which was not fetched (see section 10).

### 3.2 What it enforces (repo-derived where available, general knowledge otherwise)

From the repo (directly or by definition of "type-safe HTTP client"):

- Your HTTP API is declared as a typed interface rather than imperative call code; the
  type signature is the contract.
- Retrofit sits on top of OkHttp (the README names OkHttp as a dependency whose rules
  you may need), so transport behavior is owned by the OkHttp layer (section 2 of this
  file).

General knowledge of the library (standard, widely documented; verify against the
website before quoting):

- Endpoints are described with annotations: `@GET`, `@POST`, `@PUT`, `@DELETE`,
  `@Path`, `@Query`, `@Body`, `@Header`, `@Field`, `@Multipart`, `@Url`.
- Serialization is delegated to converter factories (Gson, Moshi, kotlinx
  serialization, protobuf, wire); Retrofit itself does not parse your payloads.
- A `Retrofit` instance is built with a `baseUrl`, an OkHttp client, and ordered
  converter factories; creating one instance per API base is the normal shape.
- Suspend functions are supported natively in the API interface (no extra adapter
  needed for coroutines); non-suspend functions return `Call<T>` and can be wrapped
  with call adapters (RxJava and others) via separate artifacts.
- Error signaling: a `suspend fun` returning `T` throws `HttpException` on non-2xx;
  returning `Response<T>` hands the caller the full response for explicit branching.
- Request bodies are converted once, at the boundary; converters also handle response
  parsing, so DTO models are the natural return types of the interface.

Together with section 2, the layered contract is: Retrofit owns the typed facade, the
converters own the bytes-to-models mapping, and OkHttp owns the socket.

### 3.3 Patterns worth copying (general knowledge, annotated)

Pattern A: the API interface as the single source of truth for the remote contract.

Good:

```kotlin
interface NiaNewsApi {
    @GET("v1/news")
    suspend fun getNewsResources(
        @Query("after") afterId: String? = null,
    ): NewsResponseDto

    @POST("v1/bookmarks")
    suspend fun bookmark(
        @Body body: BookmarkRequestDto,
    ): Response<Unit>
}
```

Why it is good: the interface reads like the API documentation; every call site is a
suspend function inside the caller's structured-concurrency scope; `Response<Unit>`
is used only where the status code itself matters, making success/failure explicit.

Bad:

```kotlin
class NewsClient(private val http: OkHttpClient) {
    fun getNews(onSuccess: (List<NewsDto>) -> Unit, onError: (Throwable) -> Unit) {
        val request = Request.Builder().url("https://api.example.com/v1/news").build()
        http.newCall(request).enqueue(object : Callback {
            override fun onResponse(call: Call, response: Response) {
                val json = response.body?.string() ?: return onError(IllegalStateException("no body"))
                onSuccess(gson.fromJson(json, Array<NewsDto>::class.java).toList())
            }
            override fun onFailure(call: Call, e: IOException) = onError(e)
        })
    }
}
```

Why it is bad: hand-written URL, hand-written JSON mapping, callback plumbing in every
client; nothing about the contract is type-checked, and cancellation must be wired
manually.

Pattern B: DTOs stop at the repository boundary.

Good:

```kotlin
// Network layer only.
@JsonClass(generateAdapter = true)
data class NewsResourceDto(
    val id: String,
    val title: String,
    val publishDate: Instant,
    val topics: List<String>,
)

class OfflineFirstNewsRepository(
    private val api: NiaNewsApi,
    private val dao: NewsDao,
) : NewsRepository {

    override fun observeNews(): Flow<List<NewsResource>> =
        dao.observeNews().map { rows -> rows.map { it.toDomain() } }

    suspend fun sync(): Boolean {
        val dto = api.getNewsResources()
        dao.upsertAll(dto.news.map { it.toEntity() })
        return true
    }
}
```

Why it is good: UI layers see `NewsResource`, never Gson/Moshi annotations; changing
the wire format is a mapping change, not an app-wide refactor.

Bad:

```kotlin
@Composable
fun NewsScreen(api: NiaNewsApi) {
    var items by remember { mutableStateOf<List<NewsResourceDto>>(emptyList()) }
    LaunchedEffect(Unit) { items = api.getNewsResources().news }   // DTO in the UI
}
```

Why it is bad: serialization annotations and network concerns leak into the
composition; there is no caching, no mapping, and the screen is coupled to the exact
wire shape.

Pattern C: explicit error mapping into a domain result.

Good:

```kotlin
sealed interface NewsResult {
    data class Success(val news: List<NewsResource>) : NewsResult
    data class Failure(val code: Int?, val message: String) : NewsResult
}

suspend fun fetchNews(api: NiaNewsApi): NewsResult =
    try {
        NewsResult.Success(api.getNewsResources().news.map { it.toDomain() })
    } catch (e: HttpException) {
        NewsResult.Failure(e.code(), e.message())        // status code is data here
    } catch (e: IOException) {
        NewsResult.Failure(null, "network unavailable")
    } catch (e: CancellationException) {
        throw e                                           // never swallow cancellation
    }
```

Why it is good: callers pattern-match instead of parsing exceptions; HTTP status and
IO failures are distinguishable; cancellation propagates.

Bad:

```kotlin
suspend fun fetchNews(api: NiaNewsApi): List<NewsResource> =
    try {
        api.getNewsResources().news.map { it.toDomain() }
    } catch (e: Exception) {          // eats HttpException, IOException, AND cancellation
        emptyList()
    }
```

Why it is bad: the caller cannot tell "no news" from "network down" from "screen
disposed"; zombie coroutines result from swallowing cancellation.

### 3.4 Laws and principles it embodies (Collestro android mapping)

- Layered architecture: the interface plus converters form the network boundary;
  repositories own DTO-to-domain mapping; the UI never sees DTO types. This is the
  canonical layered-architecture seam for networking.
- Unidirectional data flow: Retrofit functions are events/commands reaching outward;
  the resulting state flows back up through repositories as streams; Retrofit itself
  never feeds UI state directly.
- Structured concurrency: suspend functions inherit the caller's scope and are
  cancelled with it; no callback lifetimes to manage.
- Testability: because the API is an interface, tests inject a fake implementation or
  pair Retrofit with MockWebServer (section 2, Pattern C).
- State hoisting: not a Retrofit concern; the nearest mapping is that hoisted screen
  state should be produced from repositories, with Retrofit hidden two layers down.
- Lifecycle awareness: not a Retrofit concern by design; cancellation is delegated to
  the scopes that lifecycle owners cancel.

### 3.5 How to apply it in a Collestro android task

Reach for Retrofit when:

- The task is "wire up REST endpoints": the typed interface is the fastest way to get
  compile-time-checked calls.
- The task mixes several converters or adapters: Retrofit's factory model keeps them
  ordered and explicit.
- A repository needs the response status for control flow: the `Response<T>` return
  shape makes that first-class.

Do NOT reach for it when:

- The backend is not resource-shaped REST (heavy RPC, GraphQL, streaming): a typed
  facade buys little there; evaluate OkHttp directly or a purpose-built client.
- The task needs per-request dynamic hosts beyond what `@Url` and a base URL express:
  hand-rolling may be simpler than fighting the facade.
- The team wants WebSockets-first communication: OkHttp's websocket support or an SSE
  client is the primary tool, with Retrofit reserved for REST.

Checklist:

1. One `Retrofit` instance per base URL, built with the shared OkHttp client.
2. DTO types live in a network-only module; mapping to domain models happens in
   repositories.
3. Every interface method is `suspend` (or explicitly returns `Response<T>`).
4. Error mapping is centralized; cancellation exceptions always rethrow.

### 3.6 Verification and common mistakes

How to verify claims locally:

- Read the generated behavior by pairing a fake or MockWebServer3-backed test with the
  interface; assert the request path, query, and parsed model.
- Confirm converter ordering: the first factory that claims a type wins, so a catch-all
  converter placed first will swallow types meant for another factory.
- Check R8 output or build logs that no manual rules are needed (they are bundled per
  the README).

Common mistakes:

- Forgetting the network dependency chain: Retrofit without a configured OkHttp client
  still works but silently loses shared interceptors, caching, and timeouts.
- Using `execute()` from a suspend context or the main thread; blocking calls do not
  participate in coroutine cancellation and crash on the UI thread.
- Returning DTO types from repositories "just for now"; the boundary erodes from
  there.
- Treating `HttpException` as an IOException subclass; they are different failure
  classes and need different user-facing messages.
- Adding a second converter for the same format with different configuration
  (two Gson instances with different date formats) and being surprised which one runs.
- Quoting detailed annotation behavior as repo-derived; this README defers to the
  website, which was not fetched.

## 4. Coil (coil-kt/coil)

Status: [FETCHED] (branch main).
Default branch used for fetch: main.

### 4.1 What it is (repo-derived facts only)

Coil is "an image loading library for Android and Compose Multiplatform". The README
states that Coil is an acronym for **Co**routine **I**mage **L**oader, and describes
the library with four adjectives, each with stated justifications:

- Fast: performs optimizations including memory and disk caching, downsampling the
  image, and automatically pausing/cancelling requests.
- Lightweight: depends only on Kotlin, Coroutines, and Okio, and works seamlessly with
  Google's R8 code shrinker.
- Easy to use: the API leverages Kotlin's language features for simplicity and minimal
  boilerplate.
- Modern: Kotlin-first, and interoperates with modern libraries including Compose,
  Coroutines, Okio, OkHttp, and Ktor.

Naming and positioning (repo-derived): the quick start places the library in the
`io.coil-kt.coil3` artifact group for version 3.x, so the quick start describes the
third major generation of the library rather than the older `io.coil-kt:coil` line.
The positioning sentence names exactly two supported surfaces - Android and Compose
Multiplatform - and the only code example in the README is the Compose one, making
the Compose API the documented entry point for new work.

Quick start (repo-derived, including the exact artifact coordinates):

- Import the Compose library AND a networking library:
  `io.coil-kt.coil3:coil-compose:3.6.3` and `io.coil-kt.coil3:coil-network-okhttp:3.6.3`.
- Load an image with the `AsyncImage` composable:

```kotlin
AsyncImage(
    model = "https://example.com/image.jpg",
    contentDescription = null,
)
```

- Full documentation lives at the project's documentation site (linked from the README;
  not fetched in this pass).
- License: Apache 2.0. The README also links community translations (Japanese, Korean,
  Russian, Swedish, Turkish, Chinese, Persian, Uzbek).

### 4.2 What it enforces (repo-derived conventions and contracts)

- Requests are coroutines: the library's name and its dependency set (Kotlin +
  Coroutines + Okio) encode that image loading is suspension-based, not callback- or
  thread-based.
- Network fetching is an explicit, pluggable dependency: the quick start says to
  import the Compose library AND a networking library (OkHttp or, per the interop
  list, Ktor). A Coil 3 integration without a network artifact simply cannot fetch
  remote images - the contract forces you to choose your engine.
- Cache-first behavior is default: memory and disk caching plus downsampling are
  listed as the built-in optimizations; callers get them without configuring them.
- Requests are lifecycle-observant: "automatically pausing/cancelling requests" is a
  stated built-in behavior, meaning requests track the context they are started from.
- R8 compatibility is a stated contract: no manual keep rules expected (consistent
  with the Lightweight claim).
- Compose-first API: the quick start's only code sample is a Composable with
  `contentDescription` as a required parameter, encoding accessibility as part of the
  primary API surface.

### 4.3 Patterns worth copying (general knowledge, annotated)

Pattern A: AsyncImage with real accessibility text and a sized container.

Good:

```kotlin
@Composable
fun ArticleHeader(article: Article) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        AsyncImage(
            model = ImageRequest.Builder(LocalContext.current)
                .data(article.authorAvatarUrl)
                .crossfade(true)
                .build(),
            contentDescription = stringResource(R.string.author_avatar, article.authorName),
            modifier = Modifier
                .size(48.dp)
                .clip(CircleShape),
        )
        Text(article.title, style = MaterialTheme.typography.titleMedium)
    }
}
```

Why it is good: the composable declares a concrete size (so Coil can downsample to
exactly the pixels needed), a meaningful `contentDescription`, and a smooth transition;
the request builder keeps intent explicit.

Bad:

```kotlin
@Composable
fun ArticleHeader(article: Article) {
    // 4000px source rendered into a 48dp box; every list row decodes full size.
    AsyncImage(
        model = article.authorAvatarUrl,
        contentDescription = null,
        modifier = Modifier.wrapContentSize(),
    )
}
```

Why it is bad: unbounded size defeats downsampling and memory cache keys grow per
container; `contentDescription = null` removes the image from accessibility.

Pattern B: one configured ImageLoader for the whole app.

Good:

```kotlin
class App : Application() {
    // Built once, injected by the DI layer; caches and decode settings are shared.
    val imageLoader = ImageLoader.Builder(this)
        .memoryCache {
            MemoryCache.Builder(this)
                .maxSizePercent(0.20)
                .build()
        }
        .diskCache {
            DiskCache.Builder()
                .directory(cacheDir.resolve("images"))
                .maxSizeBytes(64L * 1024 * 1024)
                .build()
        }
        .respectCacheHeaders(false)
        .build()
}
```

Why it is good: cache sizing is a deliberate, testable decision in one place; every
screen and library consumer shares the same memory budget.

Bad:

```kotlin
// Somewhere deep in a list item:
val loader = ImageLoader(context)     // a fresh cache per image
loader.enqueue(ImageRequest(context, data = url))
```

Why it is bad: per-request loaders mean per-request caches; memory churn and cache
misses grow with the list.

Pattern C: loading/error/placeholder as explicit UI states.

Good (general knowledge of the painter state API):

```kotlin
@Composable
fun PodcastCover(coverUrl: String, modifier: Modifier = Modifier) {
    val painter = rememberAsyncImagePainter(
        model = ImageRequest.Builder(LocalContext.current).data(coverUrl).build(),
    )
    val state = painter.state
    Box(modifier, contentAlignment = Alignment.Center) {
        when (state) {
            is AsyncImagePainter.State.Loading -> CircularProgressIndicator(Modifier.size(24.dp))
            is AsyncImagePainter.State.Error -> Icon(Icons.Filled.BrokenImage, null)
            else -> Image(painter = painter, contentDescription = null, modifier = Modifier.fillMaxSize())
        }
    }
}
```

Why it is good: each render state is designed, not accidental; skeletons and error
icons are intentional UI instead of blank boxes.

Bad:

```kotlin
AsyncImage(model = coverUrl, contentDescription = null)   // blank while loading,
// gray spinner flashing on slow networks, nothing on failure
```

Why it is bad: the user cannot distinguish "loading" from "broken"; flashes look like
bugs.

### 4.4 Laws and principles it embodies (Collestro android mapping)

- Lifecycle awareness: automatic pausing/cancelling of requests is one of the README's
  headline features; requests stop when their context stops.
- Structured concurrency: image requests are coroutines tied to their launch context;
  nothing decodes on a thread the caller does not own.
- Layered architecture: the image pipeline is a UI-layer utility sitting on the same
  OkHttp engine as the data layer; keeping one engine preserves one interceptor/auth
  policy for images and API calls alike.
- Unidirectional data flow: image state (loading/success/error) is observable state
  flowing to the UI; the UI reacts instead of polling decoders.
- Testability: the `ImageLoader` is an injectable object; fakes or no-op loaders make
  image-dependent screens testable without network.
- State hoisting: painter state can be hoisted and styled by parents (general
  knowledge), consistent with Compose's hoisting discipline.

### 4.5 How to apply it in a Collestro android task

Reach for Coil when:

- Any task loads images from network, disk, or resources in a Compose app: AsyncImage
  is the smallest correct API.
- The task mentions caching, thumbnails, or list scrolling performance: downsampling
  plus caches are the built-in answer.
- The app already standardized on OkHttp: use the coil network-okhttp artifact so
  images share the same client semantics.
- The task is multiplatform (Android plus desktop/iOS via CMP): Coil 3 advertises
  Compose Multiplatform support in its opening line.
- The task includes accessibility requirements: `contentDescription` is a required
  parameter on the library's primary composable, so a11y text is part of the main API.
- The task wants consistent placeholder, crossfade, or transition behavior across many
  screens: centralize it once in the shared ImageLoader and request builders instead
  of per-screen hacks.
- The task is a legacy View app: the README names Android (View system included, per
  general knowledge of the artifacts) alongside Compose, but the documented quick
  start is Compose-first; treat View integration as a secondary path to verify.

Do NOT reach for it when:

- The task needs video frames, camera previews, or GPU-heavy media pipelines: that is
  media/player territory, not an image loader.
- The task requires exact byte-level cache control or custom protocol support beyond
  what the engine provides: consider whether an interceptor on the shared engine meets
  the need first.
- A legacy View-based app mandates a different loader already wired in (Glide et al):
  mixing two loaders splits caches; migrate deliberately.

Checklist:

1. Add both artifacts (compose + a network engine); verify remote images actually load.
2. One shared, sized ImageLoader from the DI graph.
3. Every AsyncImage has a considered `contentDescription` and a bounded size.
4. Loading and error states are designed, not blank.

### 4.6 Verification and common mistakes

How to verify claims locally:

- Load one remote image in a fresh module to confirm the network artifact is present
  and functional; a build that compiles without it will fail at fetch time.
- Inspect memory behavior in the profiler while scrolling a list to confirm
  downsampling (bitmap sizes should match composable sizes, not source sizes).
- Toggle airplane mode to confirm the error state renders as designed.

Common mistakes:

- Adding only `coil-compose` and wondering why remote URLs fail: the network engine is
  a separate artifact in Coil 3.
- Passing `contentDescription = null` everywhere "to make lint quiet"; screen-reader
  users lose the image entirely.
- No explicit size on AsyncImage inside lazy lists; decode cost explodes.
- Creating ImageLoaders per screen; caches fragment and memory pressure rises.
- Assuming cache keys follow HTTP semantics by default in every setup; verify the
  cache-header policy you configure matches your CDN.
- Shipping without a deliberate disk-cache policy and rediscovering defaults under
  memory pressure; cache sizing is a product decision, not an accident.
- Using a different HTTP stack for images than for API calls; you lose shared auth,
  interceptors, and connection behavior - prefer the OkHttp engine artifact when the
  app already runs on OkHttp.
- Attributing the fine-grained API details (builders, painter states) to the README;
  those come from general knowledge and the docs site, which was not fetched.

## 5. Koin (InsertKoinIO/koin)

Status: [FETCHED] (branch main).
Default branch used for fetch: main.

### 5.1 What it is (repo-derived facts only)

Koin is "a pragmatic, lightweight dependency injection framework for Kotlin developers,
developed by Kotzilla and open-source contributors". The README's own tagline is "The
pragmatic Kotlin & Kotlin Multiplatform Dependency Injection framework - Simple,
Powerful and now Compile-Safe".

Compile safety (repo-derived, the README's headline section):

- Koin is now compile-safe thanks to the Koin Compiler Plugin (a companion repository,
  InsertKoinIO/koin-compiler-plugin, linked from the README). The dependency graph is
  verified at compile time: missing bindings, broken definitions, and misconfigured
  modules are caught by the compiler instead of crashing at runtime.
- Stated benefits: catch missing or invalid dependencies before you run your app; keep
  Koin's concise, idiomatic DSL with no extra boilerplate; works across Kotlin and
  Kotlin Multiplatform targets.

Ecosystem and tooling (repo-derived):

- Setup: a dedicated setup page on insert-koin.io; the latest version of `koin-core`
  is published on Maven Central. The CI badge targets Kotlin 2.3.20.
- Koin Skills for AI coding agents: an official skills repository teaches coding agents
  to set up Koin, write Koin code, migrate from Hilt, Dagger, Toothpick, Kodein, Metro
  or older Koin, and diagnose Koin apps "following the Koin Compiler Plugin rules".
  Installation is documented for Claude Code (plugin marketplace) and for Cursor,
  Codex, Copilot and other agents via `npx skills add` (Node.js 22+).
- Kotzilla Platform: a companion observability platform for Kotlin Multiplatform apps
  (free signup) with full KMP crash reporting, screen rendering impact analysis,
  performance monitoring, and visualization of the Koin module structure.
- Koin IDE Plugin: a free plugin on the JetBrains Marketplace for IntelliJ IDEA and
  Android Studio with navigation, inspections, and productivity features across
  Kotlin and KMP projects.

Support model (repo-derived):

- Community: Kotlin Slack #koin channel, Stack Overflow `koin` tag, GitHub issues, the
  Koin blog and social accounts.
- Enterprise: Koin LTS via Kotzilla offers SLA-backed updates, long-term maintenance
  on stabilized versions (the README names Koin 3.5 LTS as an example), security and
  compliance patches, direct access to Kotzilla experts, and priority bug fixes with
  advisory support for architecture and migration.
- Contributions: open an issue, discuss on Slack #koin-dev, then open a (possibly
  draft) pull request; the README references a CONTRIBUTING.adoc and thanks
  contributors via a live contributor graph. Sponsorship runs through OpenCollective.
- License: Apache 2.0 (badge).

Note: the fetched README is ecosystem-focused; it does not itself document the DSL
syntax. DSL specifics below are general knowledge of the framework.

### 5.2 What it enforces (repo-derived where available, general knowledge otherwise)

From the repo:

- The graph must now be verifiable at compile time: the compiler plugin checks missing
  bindings and misconfigured modules. The README frames runtime DI failures as the
  thing this tooling exists to eliminate.
- Kotlin-first and Kotlin-Multiplatform-first: definitions live in Kotlin code and
  work across KMP targets.
- Migration paths are first-class: the skills repository explicitly covers migrating
  from Hilt, Dagger, Toothpick, Kodein, Metro, and older Koin versions.

General knowledge of the framework (standard, widely documented; verify before
quoting):

- Definitions are written in a DSL inside `module { }` blocks: `single { }` (one
  instance), `factory { }` (new instance per resolution), `scoped { }` (bound to a
  scope), and Android helpers such as `viewModel { }` and `androidContext()`.
- The registry is started once (`startKoin { modules(...) }`, typically in the
  `Application` class); components either get dependencies passed in or resolve via
  `KoinComponent` / `get()`.
- Historically, resolution failures surfaced at runtime; the compiler plugin is the
  newer compile-time net.
- `koin-test` provides module verification utilities (for example checking that every
  definition can be resolved), and test modules can be swapped by loading override
  modules with fakes.

### 5.3 Patterns worth copying (general knowledge, annotated)

Pattern A: one module file per feature, with explicit interfaces and bindings.

Good:

```kotlin
val dataModule = module {
    single<NewsRemoteDataSource> { RetrofitNewsRemoteDataSource(get()) }
    single<NewsRepository> { OfflineFirstNewsRepository(
        remote = get(),
        local = get(),
    ) }
}

val uiModule = module {
    viewModel { ForYouViewModel(getUserNewsResources = GetuserNewsResourcesUseCase(get())) }
    viewModel { TopicViewModel(get()) }
}

class App : Application() {
    override fun onCreate() {
        super.onCreate()
        startKoin {
            androidContext(this@App)
            modules(dataModule, uiModule)
        }
    }
}
```

Why it is good: each feature's wiring is reviewable in one place; interfaces are bound
to implementations at a single seam; the ViewModel depends on abstractions, so tests
can substitute them.

Bad:

```kotlin
object ServiceLocator {
    lateinit var repo: NewsRepository          // set in App.onCreate
    lateinit var analytics: Analytics
}

class TopicViewModel : ViewModel() {
    private val repo = ServiceLocator.repo     // hidden global dependency
}
```

Why it is bad: dependencies are invisible in constructors, tests must reset global
state, and the lateinit crash is exactly the "crashing at runtime" failure mode Koin's
compile-safe tooling exists to remove.

Pattern B: constructor injection everywhere; `get()` only at graph edges.

Good:

```kotlin
class BookmarksViewModel(
    private val bookmarksRepository: BookmarksRepository,   // injected, visible
) : ViewModel() {
    val bookmarks = bookmarksRepository.observeAll()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), emptyList())
}
```

Why it is good: the class states its dependencies; tests construct it directly with
fakes, no Koin involvement at all.

Bad:

```kotlin
class BookmarksViewModel : ViewModel() {
    private val repo: BookmarksRepository = get()   // Koin lookup inside a plain class
    private val analytics: Analytics = KoinJavaComponent.get(Analytics::class.java)
}
```

Why it is bad: the class cannot be instantiated outside a running Koin registry; the
dependency list is hidden; unit tests need the whole framework for a constructor call.

Pattern C: swapping definitions in tests with override modules.

Good:

```kotlin
private val testModule = module {
    single<NewsRepository> { FakeNewsRepository() }   // replaces the production binding
}

@Before fun setUp() {
    startKoin { modules(dataModule, testModule) }     // later module wins the override
}

@After fun tearDown() = stopKoin()
```

Why it is good: the graph under test is the real graph plus one override, so wiring
mistakes surface in tests instead of production.

Bad:

```kotlin
@Test fun bookmarksLoad() {
    // Spies on static singletons and stubs internal state:
    mockkStatic(ServiceLocator::class)
    every { ServiceLocator.repo } returns FakeNewsRepository()
}
```

Why it is bad: tests couple to the locator instead of the graph; a refactor of wiring
breaks every such test.

### 5.4 Laws and principles it embodies (Collestro android mapping)

- Testability: interface bindings plus override modules make the whole graph swappable
  in tests; constructor injection keeps unit tests framework-free.
- Layered architecture: modules mirror layers (data, domain, ui) and feature
  boundaries; the binding seam (interface -> implementation) is where layers meet.
- Lifecycle awareness: Android integration resolves `Application` context and
  ViewModel instances into lifecycle owners' scopes (general knowledge of the Android
  artifacts).
- Unidirectional data flow: ViewModels resolved from the graph produce state streams;
  the DI layer never bypasses the state flow.
- Structured concurrency: coroutine-based components (repositories exposing Flow) are
  wired through the same graph; Koin does not own concurrency, it just constructs the
  participants.
- State hoisting: not a Koin concern; the nearest mapping is that hoisted state
  producers (ViewModels) are the usual resolution targets.

### 5.5 How to apply it in a Collestro android task

Reach for Koin when:

- The task says "pragmatic DI", "fast setup", or the team prefers definitions in plain
  Kotlin without annotation processors.
- The project is Kotlin Multiplatform and wants one DI story across targets (the
  README's framing).
- Migration from Hilt/Dagger/Toothpick/Kodein/Metro is requested: the README names
  these as supported migration sources with dedicated tooling.
- Compile-time safety is required but the team wants to keep a DSL: adopt the Koin
  Compiler Plugin per the README.

Do NOT reach for it when:

- The codebase is large and strictly requires every dependency error to be a compile
  error in plain code without extra tooling: Dagger/Hilt guarantee that by default.
- The team cannot adopt the compiler plugin or disciplined `koin-test` verification:
  runtime resolution without either check is the historical failure mode.
- A task mandates JSR-330 annotations everywhere (enterprise standard): Koin's DSL is
  intentionally different.

Checklist:

1. Enable the Koin Compiler Plugin so missing bindings fail the build.
2. One module per feature/layer; interfaces bound at exactly one seam.
3. `get()` only inside module definitions or framework adapters; classes take
   constructor parameters.
4. Tests load the real modules plus an override module with fakes.

### 5.6 Verification and common mistakes

How to verify claims locally:

- Add the compiler plugin and introduce a deliberately missing binding; the build
  should fail. That single check validates the README's compile-safety claim in your
  setup.
- Run `koin-test` module verification in CI to catch unresolved definitions the plugin
  generation might miss.
- Confirm ViewModel wiring by launching one screen with a fake repository override.

Common mistakes:

- Resolving from `get()` inside deep domain classes: converts DI into a service
  locator and breaks testability.
- Storing an `Activity`/`View` context in a `single { }`: leaks; only the application
  context belongs in long-lived definitions.
- Forgetting `androidContext()` at startup and crashing on the first context
  resolution.
- Loading the same module twice with conflicting definitions and relying on override
  order by accident; make overrides explicit in test modules.
- Treating "compile-safe" as automatic: it requires adopting the compiler plugin, per
  the README.
- Quoting DSL syntax as repo-derived; the fetched README defers DSL details elsewhere.

## 6. Dagger (google/dagger)

Status: [FETCHED] (branch master).
Default branch used for fetch: master.

### 6.1 What it is (repo-derived facts only)

Dagger is "a fast dependency injector for Java and Android". The README's defining
paragraph is explicit about the mechanism:

- Dagger is a compile-time framework for dependency injection.
- It uses no reflection or runtime bytecode generation.
- It does all its analysis at compile-time and generates plain Java source code.
- Dagger is actively maintained by Google; snapshot releases are auto-deployed to
  Sonatype's central Maven repository with the version `HEAD-SNAPSHOT`; the current
  version builds upon previous work done at Square.

Documentation (repo-derived):

- Project website for extended usage instructions and the API documentation.
- The README links the original proposal, a talk by Greg Kick, and the
  dagger-discuss@googlegroups.com mailing list.

Installation surface (repo-derived, condensed):

- Bazel: import the Dagger repository via `http_archive` pointing at a tagged release
  (the README's example pins DAGGER_TAG `2.61` with a SHA). Exposed targets include
  `:dagger` (core), `:dagger-spi` (SPI), and `:dagger-producers` (the beta producers
  extension supplying parallelizable execution graphs).
- Dagger Android: `:dagger-android` and `:dagger-android-support` targets.
- Hilt Android: `:hilt-android` and `:hilt-android-testing` targets; the README
  includes Hilt Android setup as part of this repository's build matrix, which places
  Hilt inside the same project.
- Other build systems: include `dagger-2.x.jar` at runtime and `dagger-compiler-2.x`
  as the annotation processor at compile time; Maven examples show
  `annotationProcessorPaths`; Gradle examples use `annotationProcessor` with the note
  that for Kotlin projects you use `kapt` in its place.
- Build hygiene notes (repo-derived): use `implementation` instead of `api` for better
  compilation performance; if using Android Databinding, increase javac's
  `-Xmaxerrs` because Dagger errors can otherwise be drowned by the default 100-error
  limit (referenced as issue 306).

License: Apache 2.0. (The "Building Dagger" section of the README was truncated in the
fetch; see section 10.)

### 6.2 What it enforces (repo-derived where available, general knowledge otherwise)

From the repo:

- Every dependency edge must be resolvable at compile time; the framework's identity
  is that the graph is analyzed by a compiler, not a container.
- Generated code is plain Java source: what you ship is readable factory code, not
  runtime magic.
- Hilt is part of this repository's build matrix (`:hilt-android`,
  `:hilt-android-testing`), so the Android-standardized layer sits on the same core.
- The producers extension exists for parallelizable graphs, as a separate opt-in
  artifact.

General knowledge of the annotation set and semantics (standard, widely documented;
verify against the website before quoting):

- JSR-330 annotations (`@Inject`, `@Qualifier`, `@Scope`, `@Named`) plus Dagger's
  `@Module`, `@Provides`, `@Binds`, `@Component`, `@Subcomponent`, `@Reusable`, and
  multibindings (`@IntoSet`, `@IntoMap`).
- `Lazy<T>` and `Provider<T>` injections defer or multiply resolution.
- Scopes: `@Singleton` on the singleton component; custom scopes tie subcomponents to
  lifetimes.
- Hilt adds `@HiltAndroidApp`, `@AndroidEntryPoint`, `@HiltViewModel`,
  `@HiltWorker`, `@InstallIn(SingletonComponent::class)` and friends, with standard
  components per Android lifetime and `@TestInstallIn`/`@TestComponent` for tests.
- Constructor injection is preferred; `@Provides`/`@Binds` exist for classes you do
  not own or interfaces with multiple implementations.

### 6.3 Patterns worth copying (general knowledge, annotated)

Pattern A: interfaces bound with @Binds, third-party classes provided with @Provides.

Good:

```kotlin
@Module
@InstallIn(SingletonComponent::class)
abstract class DataModule {

    @Binds
    abstract fun bindNewsRepository(impl: OfflineFirstNewsRepository): NewsRepository

    companion object {
        @Provides
        fun provideNewsDao(db: NiaDatabase): NewsResourceDao = db.newsResourceDao()

        @Provides
        @Singleton
        fun provideDatabase(@ApplicationContext context: Context): NiaDatabase =
            NiaDatabase.build(context)
    }
}
```

Why it is good: `@Binds` states the substitution without running code; `@Provides`
contains the only place that knows how to construct the third-party database; the
graph reads like an architecture diagram.

Bad:

```kotlin
object Graph {
    val newsRepository: NewsRepository by lazy {
        OfflineFirstNewsRepository(RetrofitNiaNetwork(OkHttpClient()), NiaDatabase.build(appContext))
    }
}

class TopicViewModel : ViewModel() {
    private val repo = Graph.newsRepository
}
```

Why it is bad: a hand-rolled container with reflection-free but hand-maintained
lifetimes; no compile-time check that `TopicViewModel`'s dependencies exist; every new
edge is a manual edit to `Graph`.

Pattern B: @HiltViewModel with SavedStateHandle for navigation arguments.

Good:

```kotlin
@HiltViewModel
class TopicViewModel @Inject constructor(
    savedStateHandle: SavedStateHandle,
    private val topicsRepository: TopicsRepository,
) : ViewModel() {

    private val topicId: String = checkNotNull(savedStateHandle["topicId"])

    val topic: StateFlow<TopicUiState> = topicsRepository.getTopic(topicId)
        .map { TopicUiState.Success(it) }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), TopicUiState.Loading)
}
```

Why it is good: the graph constructs the ViewModel with its arguments and
dependencies; the screen code never calls `ViewModelProvider` factories manually;
process-death restoration flows through `savedStateHandle`.

Bad:

```kotlin
class TopicViewModel(private val topicsRepository: TopicsRepository) : ViewModel()

// In the fragment:
val vm = ViewModelProvider(this, object : ViewModelProvider.Factory {
    override fun <T : ViewModel?> create(modelClass: Class<T>): T {
        return TopicViewModel((activity?.application as Graph).topicsRepository) as T
    }
})[TopicViewModel::class.java]
```

Why it is bad: a hand-written factory per screen, casting, application casts, and no
standardized scope for the repository.

Pattern C: replacing bindings in tests with @TestInstallIn or component replacement.

Good:

```kotlin
@Module
@TestInstallIn(components = [SingletonComponent::class], replaces = [DataModule::class])
abstract class FakeDataModule {
    @Binds
    abstract fun bindNewsRepository(impl: FakeNewsRepository): NewsRepository
}

@HiltAndroidTest
class ForYouScreenTest {
    // The activity under test now resolves FakeNewsRepository everywhere.
}
```

Why it is good: the replacement is a module-level swap, so every consumer of
`NewsRepository` gets the fake; no per-test reflection or static state.

Bad:

```kotlin
@Test
fun forYouRenders() {
    val field = Graph::class.java.getDeclaredField("newsRepository").apply {
        isAccessible = true
    }
    field.set(Graph, FakeNewsRepository())     // reflection into app internals
}
```

Why it is bad: reflection defeats the compile-time guarantee, breaks under R8, and
leaks between tests.

### 6.4 Laws and principles it embodies (Collestro android mapping)

- Testability: compile-time graph validation plus module replacement gives both a
  build-time and a test-time story; `:hilt-android-testing` exists in the repo's own
  target list for exactly this.
- Layered architecture: components per lifetime (application, activity, ViewModel)
  and modules per layer keep the graph mirroring the architecture.
- Unidirectional data flow: the graph constructs the state producers (ViewModels,
  repositories); it does not participate in state flow itself.
- Lifecycle awareness: Hilt's standard components are keyed to Android lifetimes
  (general knowledge), which is what prevents activity-scoped objects leaking into
  singletons.
- Structured concurrency: injected `CoroutineScope` qualifiers (for example an
  application-wide `@ApplicationScope` scope) are the common pattern for background
  work owners (general knowledge), keeping scope ownership explicit in the graph.
- State hoisting: not a DI concern; ViewModels are the hoisted-state producers and are
  the graph's main UI-layer residents.

### 6.5 How to apply it in a Collestro android task

Reach for Dagger/Hilt when:

- The task is a medium-to-large Android app where every missing dependency should be a
  build failure: the compile-time contract is the product.
- The task names Hilt explicitly (ViewModels, workers, entry points): Hilt is part of
  this repository per the fetched README's build targets.
- The task needs injection into non-Android-JVM code (plain Java/Kotlin modules):
  core Dagger works there without Hilt.
- Instrumentation tests must swap real bindings: `@TestInstallIn` plus the
  `:hilt-android-testing` target are the sanctioned path.

Do NOT reach for it when:

- The task is a small app or a KMP-shared module set where annotation processors per
  target add friction and Koin's DSL would do (that trade-off is section 5's subject).
- The team wants to avoid build-time codegen cost entirely: any compile-time DI pays
  at build time by design.
- The graph is genuinely tiny (two or three objects): hand-wiring is honest and
  simpler.

Checklist:

1. Prefer constructor injection; reserve `@Provides` for third-party types and
   `@Binds` for interface substitution.
2. One module per layer/feature, installed in the smallest sufficient component.
3. Every navigation argument reaches ViewModels through `SavedStateHandle`.
4. Tests replace modules, never reflect into the graph.

### 6.6 Verification and common mistakes

How to verify claims locally:

- Break the graph on purpose (remove a binding) and confirm the build fails with a
  clear missing-binding error; that validates the core compile-time contract.
- Confirm Hilt artifacts in the build match the README's target names
  (`:hilt-android`, `:hilt-android-testing`).
- Run one instrumentation test with a `@TestInstallIn` replacement to prove the test
  path before relying on it.

Common mistakes:

- Solving a missing binding by making things public singletons instead of adding the
  binding; this silently abandons the compile-time guarantee.
- Using `kapt` where KSP is available for Hilt/Dagger processing and paying avoidable
  build time (general knowledge of current Android tooling).
- Confusing `@Binds` (abstract, no body) with `@Provides` (function returning the
  instance); mixing them in the same module without `companion object` or separate
  modules fails.
- Installing feature modules into `SingletonComponent` "for convenience", making
  everything app-scoped and untestable per feature.
- Ignoring the README's javac `-Xmaxerrs` note and losing the real Dagger error under
  Databinding noise.
- Citing detailed annotation semantics as repo-derived; the fetched README documents
  build setup, while annotation behavior comes from general knowledge and the website.

## 7. Paparazzi (cashapp/paparazzi)

Status: [FETCHED] (branch master).
Default branch used for fetch: master.

### 7.1 What it is (repo-derived facts only)

Paparazzi is "an Android library to render your application screens without a physical
device or emulator". Its README leads with a code sample that shows both supported
rendering targets:

- Views: a JUnit rule (`val paparazzi = Paparazzi(deviceConfig = PIXEL_5, theme =
  "android:Theme.Material.Light.NoActionBar")`), then either
  `paparazzi.inflate<LaunchView>(R.layout.launch)` or constructing the view from
  `paparazzi.context`, setting a model, and calling `paparazzi.snapshot(view)`.
- Compose: `paparazzi.snapshot { MyComposable() }` inside the same rule.

JUnit 5 usage (repo-derived): a `@BeforeEach` builds the `Paparazzi` object with a
`TestName` derived from `TestInfo`, a `@AfterEach` calls `teardown()`, and a test
inflates a framework layout, mutates it, and calls `paparazzi.snapshot(view)`.

Gradle tasks (repo-derived, the workflow's backbone):

- `./gradlew :sample:testDebug`: runs tests and generates an HTML report at
  `build/reports/paparazzi/` showing all test runs and snapshots.
- `./gradlew :sample:recordPaparazziDebug`: saves snapshots as golden values to a
  predefined, source-controlled location (defaults to `src/test/snapshots`).
- `./gradlew :sample:verifyPaparazziDebug`: runs tests and verifies against
  previously-recorded golden values; failures generate diffs at
  `build/paparazzi/failures`.

Snapshot storage guidance (repo-derived):

- Git LFS is recommended for storing snapshots, with concrete setup:
  `git lfs install --local`, `git lfs track "**/snapshots/**/*.png"`, commit
  `.gitattributes`, plus an optional `lfs.setlockablereadonly` performance tweak.
- CI guidance: a `pre-receive` hook that compares files matching the LFS filter
  against files actually tracked by LFS (to catch binaries committed without LFS), and
  a build script that runs `git lfs install --local && git lfs pull` before snapshot
  tests.

Compatibility notes (repo-derived, each a documented workaround):

- Jetifier: if migrating off support libraries, add
  `android.jetifier.ignorelist=android-base-common,common` to gradle.properties.
- Lottie: force Lottie animations not to run on a background thread or Paparazzi can
  throw (referenced issues #494 and #630), via
  `LottieTask.EXECUTOR = Executor(Runnable::run)` in a `@Before`.
- LocalInspectionMode: some composables (the README's example is `GoogleMap()`)
  branch to a preview-safe implementation when `LocalInspectionMode` is true.
  Paparazzi deliberately does NOT set it globally, "to ensure that the snapshot
  represents the true production output, similar to how it overrides
  View.isInEditMode for legacy views". The documented workaround is to wrap such a
  composable in `CompositionLocalProvider(LocalInspectionMode provides true)` inside
  the test.

Release facts (repo-derived): the gradle plugin is `app.cash.paparazzi` (version
`2.0.0-alpha05.1` shown in both the classpath and plugins-DSL examples); development
snapshots publish to the Central Portal Snapshots repository. License: Apache 2.0
(Copyright 2019 Square, Inc.). Project website: cashapp.github.io/paparazzi.

### 7.2 What it enforces (repo-derived conventions and contracts)

- Rendering happens in the JVM test cycle, not on devices: the library's definition is
  that screens render "without a physical device or emulator". That makes snapshot
  tests regular unit tests from Gradle's perspective.
- Goldens are source-controlled artifacts: they live in `src/test/snapshots` by
  default and are expected to be committed (with Git LFS), so UI regressions are
  reviewable diffs.
- Three-command discipline: record (accept a new truth after manual verification),
  verify (fail on unintended change), compare/diff (inspect failures). The README's
  task list is the entire workflow contract.
- Environment fidelity over convenience: Paparazzi does not set
  `LocalInspectionMode` globally, because the snapshot must represent production
  output; preview-only shortcuts in composables are opt-in at the test level.
- Determinism is the caller's responsibility where third parties are involved: the
  Lottie executor note encodes that background-thread rendering breaks deterministic
  JVM snapshots.
- Device configuration is explicit per test: `deviceConfig = PIXEL_5` and a theme are
  declared in the rule, so every golden is tied to a stated screen/theme context.

### 7.3 Patterns worth copying (general knowledge, annotated)

Pattern A: golden-file regression test for a design-system component.

Good:

```kotlin
class PrimaryButtonTest {

    @get:Rule
    val paparazzi = Paparazzi(
        deviceConfig = DeviceConfig.PIXEL_5,
        theme = "android:Theme.Material.Light.NoActionBar",
    )

    @Test
    fun primaryButton_enabled() {
        paparazzi.snapshot {
            CollestroTheme {
                PrimaryButton(text = "Start", onClick = {}, enabled = true)
            }
        }
    }

    @Test
    fun primaryButton_disabled() {
        paparazzi.snapshot {
            CollestroTheme {
                PrimaryButton(text = "Start", onClick = {}, enabled = false)
            }
        }
    }
}
```

Why it is good: each visual permutation is one named golden; `verifyPaparazziDebug`
fails the PR when any permutation drifts; the component is rendered in isolation, so
the diff points at the component, not a screen.

Bad:

```kotlin
@Test
fun wholeAppLooksRight() {
    paparazzi.snapshot {
        AppRoot()   // every screen, one golden, full of timers and random data
    }
}
```

Why it is bad: one mega-golden changes for dozens of unrelated reasons; failures are
unattributable; dynamic content makes the golden unstable.

Pattern B: deterministic inputs before snapshotting.

Good:

```kotlin
@Test
fun transactionRow_rendersAmount() {
    val fixed = Clock.fixed(Instant.parse("2026-01-01T00:00:00Z").toSystemInstant(), ZoneOffset.UTC)
    paparazzi.snapshot {
        TransactionRow(
            title = "Coffee",
            amount = 4.50,
            timestamp = fixed,          // frozen time: text layout is stable
        )
    }
}
```

Why it is good: snapshot tests must be byte-stable between runs; freezing clocks,
seeding randomness, and passing literal strings are what make goldens meaningful.

Bad:

```kotlin
@Test
fun transactionRow_rendersAmount() {
    paparazzi.snapshot {
        TransactionRow(
            title = "Coffee",
            amount = Random.nextDouble(100.0),     // new value every run
            timestamp = Clock.systemDefaultZone().now(),   // new value every run
        )
    }
}
```

Why it is bad: the golden fails on the second run by construction.

Pattern C: opt-in preview branches only where needed (repo-derived workaround).

Good (the README's own workaround shape):

```kotlin
@Test
fun mapSection_renders() {
    paparazzi.snapshot(
        CompositionLocalProvider(LocalInspectionMode provides true) {
            MapSection()   // component short-circuits to a lightweight preview map
        }
    )
}
```

Why it is good: the wrapper scopes the preview branch to exactly the test that needs
it; every other component keeps rendering production output, honoring the library's
fidelity rule.

Bad:

```kotlin
@Composable
fun MapSection() {
    if (LocalInspectionMode.current) { Placeholder() }
    else { RealMap() }
    // ...and then testing only ever exercises Placeholder() implicitly
}
```

Why it is bad: if every snapshot run silently renders placeholders, the goldens
verify nothing about production.

Environment notes worth copying from the repo: pin the Lottie executor to a same-thread
executor in test setup (repo-derived), and store goldens via Git LFS with a CI pull
step (repo-derived).

### 7.4 Laws and principles it embodies (Collestro android mapping)

- Testability: snapshot tests run as plain JVM unit tests; UI becomes part of the
  same CI gate as logic tests.
- Layered architecture: components render in isolation, which only works when design
  system composables are separable from screens and screens are separable from the
  app shell; the tool rewards good layering.
- State hoisting: stateless composables take parameters and are the ideal snapshot
  targets; hoisting is what makes "render this exact state" possible.
- Unidirectional data flow: a snapshot pins the "data up" half - given fixed inputs,
  the rendered output must be stable.
- Lifecycle awareness: not Paparazzi's subject; rendering is lifecycle-free, which is
  precisely why goldens are stable. The mapping is: keep lifecycle effects out of leaf
  components.
- Structured concurrency: not applicable to rendering; the relevant law is
  determinism (freeze time and randomness) rather than scope management.

### 7.5 How to apply it in a Collestro android task

Reach for Paparazzi when:

- The task says "UI regression tests", "visual tests in CI", or "design system
  safety": component-level goldens are the sweet spot.
- PRs must not require an emulator farm: Paparazzi renders on the JVM.
- A theme change (dark mode, dynamic color) needs a broad visual diff: parameterize
  the rule's theme and record both variants.

Do NOT reach for it when:

- The task needs interaction behavior (click-through flows): that is Robolectric,
  compose-ui-test on device, or Maestro territory.
- The UI depends on live hardware (camera, sensors, real maps data): wrap those
  islands or skip them; goldens cannot capture them honestly.
- The team cannot keep goldens byte-stable across environments: rendering can differ
  across OS/font stacks (general knowledge, same class of problem documented in the
  platform file for Roborazzi goldens); decide on a recording environment first.

Checklist:

1. Add the `app.cash.paparazzi` plugin; write one component snapshot; run `record`
   then `verify`.
2. Freeze all inputs (clock, random, IDs) before recording.
3. Store goldens via Git LFS and pull them in CI before the verify task.
4. Keep `LocalInspectionMode` opt-in per test, never global.

### 7.6 Verification and common mistakes

How to verify claims locally:

- Run `verifyPaparazziDebug` on a clean CI-like environment (Linux) and confirm zero
  diffs; then intentionally change a color and confirm the failure plus diff output
  under `build/paparazzi/failures`.
- Confirm the HTML report at `build/reports/paparazzi/` renders the snapshot grid for
  review.

Common mistakes:

- Recording goldens locally on macOS and verifying on Linux CI; pixel output differs
  and every test "fails" spuriously. Pick one recording environment (the platform
  file documents the identical issue for Roborazzi).
- Snapshotting components with unseeded randomness or wall-clock text.
- Forgetting the Lottie executor fix and chasing thread exceptions.
- Committing PNGs without LFS and bloating the repo; the README's hook exists to stop
  exactly this.
- Testing preview branches by default, defeating production-output fidelity.
- Treating a green verify as behavioral coverage; it proves pixels, not interaction.

## 8. Robolectric (robolectric/robolectric)

Status: [FETCHED] (branch master).
Default branch used for fetch: master.

### 8.1 What it is (repo-derived facts only)

Robolectric is "the industry-standard unit testing framework for Android". Core claims
from the README:

- Tests run in a simulated Android environment inside a JVM, without the overhead and
  flakiness of an emulator.
- Robolectric tests "routinely run 10x faster than those on cold-started emulators".
- It supports running unit tests for 14 different versions of Android, from Nougat
  (API level 24) to Cinnamon Bun (API level 37).

Usage (repo-derived, from the README's dependency block):

```groovy
testImplementation("junit:junit:4.13.2")
testImplementation("org.robolectric:robolectric:4.18.1")
testImplementation("androidx.test.ext:junit:1.3.0")
```

The README's canonical example is a Java test annotated with
`@RunWith(AndroidJUnit4.class)`: it uses
`Robolectric.buildActivity(MyActivity.class)` inside try-with-resources, calls
`controller.setup()` - documented as moving the Activity to the RESUMED state - then
performs a click on a view by id and asserts on a TextView's text. The README points
to robolectric.org for installation, usage, extension, community, and an architecture
overview page.

Development model (repo-derived, and unusual):

- The GitHub repository is the primary location and source-of-truth where community
  contributions land.
- An active internal development tree at Google is synced to the `google` branch via
  Copybara every time a change occurs; bidirectional merges between the `google` and
  `master` branches happen regularly.
- Robolectric is also used inside the Android platform itself via the
  `external/robolectric` repo project; contributions there are typically about new SDK
  support and evolving platform APIs, and are upstreamed to the internal tree and
  onward to public releases.
- Snapshot builds (example version `4.20-SNAPSHOT`) are published from the Central
  Portal Snapshots repository and may contain bugs.

Coding agents (repo-derived):

- The project encourages using coding agents both to write contributions and to review
  them, and ships an AGENTS.md with instructions for agents working in the repository.
- The README states the project has historically been hard to understand because it
  relies on many low-level JVM APIs such as bytecode instrumentation and custom class
  loaders, and that agents help contributors work through that complexity.

Build facts: Robolectric is built with Gradle; Android Studio and IntelliJ can import
the top-level `build.gradle.kts`.

### 8.2 What it enforces (repo-derived conventions and contracts)

- Android tests are JVM unit tests: the framework simulates Android inside the JVM, so
  tests execute in the unit-test toolchain with emulator-free speed (the README's
  10x claim).
- A supported SDK window is part of the contract: API 24 through 37 across 14
  versions; tests can target different SDK levels within that window.
- Activity lifecycles are driven explicitly: `controller.setup()` moves an Activity to
  RESUMED, which encodes that lifecycle transitions are under test control, not
  ambient.
- Version currency: the README's dependency block pins `robolectric:4.18.1` with
  `androidx.test.ext:junit:1.3.0`; upgrading Robolectric is how new SDK simulation
  arrives.

General knowledge of the mechanism (standard, widely documented; verify before
quoting):

- Robolectric loads real Android framework code (android-all jars) and intercepts it
  with "shadows" - replacement implementations of framework classes that run on the
  JVM.
- The main looper is controllable in tests: queued messages run when you idle the
  looper, which makes View/Handler behavior deterministic.
- Resources, layouts, and drawables are resolvable in tests, enabling real inflation.
- `@Config(sdk = [...], qualifiers = ...)` selects the simulated environment per test
  or class.

### 8.3 Patterns worth copying (general knowledge, annotated)

Pattern A: view behavior without an emulator.

Good (mirrors the README's canonical shape, in Kotlin):

```kotlin
@RunWith(AndroidJUnit4::class)
class LoginActivityTest {

    @Test
    fun emptyEmail_showsValidationError() {
        Robolectric.buildActivity(LoginActivity::class.java).use { controller ->
            controller.setup()                     // drives to RESUMED
            val activity = controller.get()

            activity.findViewById<Button>(R.id.submit).performClick()

            val error = activity.findViewById<TextView>(R.id.email_input_layout).error
            assertEquals(activity.getString(R.string.error_blank_email), error)
        }
    }
}
```

Why it is good: the real layout inflates, the click is real view dispatch, and the
assertion reads like a manual test script - at JVM speed.

Bad:

```kotlin
@Test
fun emptyEmail_showsValidationError() {
    val activity = Robolectric.buildActivity(LoginActivity::class.java).setup().get()
    // Reach into the ViewModel instead of the view:
    val vm = ViewModelProvider(activity)[LoginViewModel::class.java]
    vm.submit()
    assertTrue(vm.error.value == null)   // never validates the wiring to the view
}
```

Why it is bad: it exercises neither the layout nor the view binding, so a broken
`android:onClick` or a missing observer still passes.

Pattern B: controlling the main looper for determinism.

Good:

```kotlin
@Test
fun delayedBanner_showsAfterTimeout() {
    val scenario = Robolectric.buildActivity(BannerActivity::class.java).setup()
    ShadowLooper.idleMainLooper(2, TimeUnit.SECONDS)   // advance simulated time
    assertEquals(View.VISIBLE, scenario.get().findViewById<View>(R.id.banner).visibility)
}
```

Why it is good: Handler-posted work runs exactly when the test says, so timing logic
is tested without sleeps.

Bad:

```kotlin
@Test
fun delayedBanner_showsAfterTimeout() {
    val activity = Robolectric.buildActivity(BannerActivity::class.java).setup().get()
    activity.scheduleBanner()
    Thread.sleep(3000)                                  // does nothing: looper is paused
    assertEquals(View.VISIBLE, activity.findViewById<View>(R.id.banner).visibility)   // flaky/false
}
```

Why it is bad: sleeping the test thread does not advance Robolectric's simulated
queue; the assertion races or fails.

Pattern C: SDK matrix for behavior differences.

Good:

```kotlin
@RunWith(AndroidJUnit4::class)
@Config(sdk = [24, 30, 34])
class NotificationPermissionTest {
    @Test fun requestsPermissionOnModernSdkOnly() {
        val activity = Robolectric.buildActivity(SettingsActivity::class.java).setup().get()
        activity.maybeRequestNotificationPermission()
        val expected = Build.VERSION.SDK_INT >= 33
        assertEquals(expected, activity.systemServiceRequested)
    }
}
```

Why it is good: the same test asserts version-conditional behavior across the
supported window, catching accidental floor bumps.

Bad:

```kotlin
@RunWith(AndroidJUnit4::class)
class NotificationPermissionTest {
    // No @Config: runs on default SDK only; version branches go untested.
}
```

Why it is bad: version-gated code paths rot silently when only one SDK is simulated.

Keep the pyramid honest: pure logic (parsers, reducers, mappings) belongs in plain
JUnit tests with no Robolectric; Robolectric is for the framework boundary; real
device/instrumentation tests are for camera, sensors, and UI integration the JVM
cannot simulate.

### 8.4 Laws and principles it embodies (Collestro android mapping)

- Testability: the README's own positioning - JVM speed, no emulator flakiness -
  makes the framework boundary itself testable in CI.
- Lifecycle awareness: `controller.setup()` and the RESUMED-state documentation make
  lifecycle transitions explicit test inputs; activity-scoped behavior can be asserted
  at each state.
- Layered architecture: Robolectric lets data-layer code that touches framework types
  (context, resources, Room) run on the JVM, so each layer gets the cheapest possible
  harness.
- Structured concurrency: coroutine work dispatched on the (simulated) main looper
  runs when the looper idles; tests control virtual time instead of racing real
  threads (general knowledge, combined with the coroutines-test module).
- Unidirectional data flow / state hoisting: not direct subjects; the mapping is that
  Robolectric can assert the rendered result of hoisted state at the view boundary.

### 8.5 How to apply it in a Collestro android task

Reach for Robolectric when:

- The task asks for fast, emulator-free tests of View code, resources, Room
  migrations, or framework interactions.
- The task mentions SDK-version-specific behavior: the @Config SDK matrix is the
  tool.
- Compose tests must run without a device: Robolectric can host Compose UI tests
  (general knowledge of the androidx compose-ui-test setup) - verify the exact
  artifact set before promising it.

Do NOT reach for it when:

- The logic under test is framework-free: plain JUnit is faster and simpler.
- The behavior depends on real hardware, GPU rendering, or real Google Play services:
  simulation lies at those edges; use devices.
- Pixel-accurate visual regression is the goal: use snapshot tooling (Paparazzi or
  Roborazzi), which pins pixels rather than simulating framework behavior.

Checklist:

1. Add the three dependencies from the README block and one
   `@RunWith(AndroidJUnit4::class)` test that inflates a real layout.
2. Drive lifecycle explicitly (`setup()`, and further transitions if the behavior
   needs them).
3. Idle the main looper for posted work; never sleep.
4. Pin the SDK list with `@Config` and keep it aligned with the min/target SDK.

### 8.6 Verification and common mistakes

How to verify claims locally:

- Run one README-shaped test and compare wall-clock time against the same test on an
  emulator to sanity-check the 10x claim in your environment.
- Confirm the supported SDK range in your Robolectric version (the README states 24
  to 37 for 4.18.x-era releases); older versions support fewer APIs.
- Check `robolectric.org/architecture` before describing the shadow mechanism in
  deliverables (the site was not fetched here).

Common mistakes:

- Testing business logic in Robolectric that plain JUnit could test; you inherit
  framework startup cost for nothing.
- Sleeping instead of idling the looper; posted work never runs.
- Forgetting that `controller.setup()` is required; using the activity before
  lifecycle start causes NPEs that look like framework bugs.
- Assuming all Android APIs are simulated faithfully; the README itself notes the
  complexity of the simulation - validate risky APIs on devices too.
- Pinning ancient Robolectric versions while targeting new SDKs; simulation of new
  APIs arrives with library updates.
- Not reviewing agent-written Robolectric contributions carefully; the README
  explicitly asks humans to review code before sending PRs, even in agent-assisted
  flows.

## 9. Status table

Fetch date for all entries: 2026-12-07. The evidence base for each [FETCHED] entry is
the raw README pulled from raw.githubusercontent.com over HTTPS. The GitHub REST API
(api.github.com) answered HTTP 403 during the fetch, so no API-derived metadata
(stars, issues, releases, push dates) appears anywhere in this file.

| # | Repository | URL | Status | Branch fetched | Notes |
|---|------------|-----|--------|----------------|-------|
| 2 | OkHttp | https://github.com/square/okhttp | [FETCHED] | main | README is substantive; MockWebServer caveats captured |
| 3 | Retrofit | https://github.com/square/retrofit | [FETCHED] | master | README is minimal by design; defers to project website |
| 4 | Coil | https://github.com/coil-kt/coil | [FETCHED] | main | README includes quick-start artifact coordinates |
| 5 | Koin | https://github.com/InsertKoinIO/koin | [FETCHED] | main | README is ecosystem-focused; DSL details deferred |
| 6 | Dagger | https://github.com/google/dagger | [FETCHED] | master | README includes Bazel/Maven/Gradle setup and Hilt targets |
| 7 | Paparazzi | https://github.com/cashapp/paparazzi | [FETCHED] | master | README includes task names, Git LFS and workaround notes |
| 8 | Robolectric | https://github.com/robolectric/robolectric | [FETCHED] | master | README includes usage, development model, agents note |

No repository was unavailable: all seven assigned libraries were fetched
successfully, and each therefore has a full content section above.

## 10. What was not verified

Fetch-scope limitations (apply to every repo):

- Only the README of each repo was fetched (from the default branch, on 2026-12-07).
  Documentation websites, changelogs, per-module READMEs, javadocs/kdoc sites,
  contribution guides, and linked sample code were NOT fetched.
- The fetched text is a snapshot from the fetch date; library READMEs in particular
  change with every release. Re-fetch before quoting any version or behavior claim in
  a deliverable.
- GitHub API metadata (stars, forks, open issues, latest release tags, license
  detection) was not captured because the API returned HTTP 403 in the fetch
  environment.

Per-repo gaps:

- OkHttp: the fetched README portion did not include the interceptor documentation;
  interceptor patterns in 2.3 are general knowledge. The complete list of artifact
  modules beyond the Java-module list, plus changelog details, were not fetched.
  MockWebServer's current API surface (mockwebserver3 classes) was not fetched; the
  test example in 2.3 is general knowledge of the published API.
- Retrofit: the README defers everything to the project website, which was not
  fetched. Annotation semantics, converter/adapter lists, and version-specific
  behavior (for example suspend support details) are general knowledge and must be
  verified against the website before being cited as current.
- Coil: the documentation site (builders, painter state API, disk-cache policy) was
  not fetched; Pattern B and Pattern C code in 4.3 uses APIs documented there, marked
  general knowledge. Exact current version beyond the README's `3.6.3` example was
  not captured.
- Koin: the setup page, DSL reference, koin-test details, and the compiler plugin
  repository were not fetched. DSL syntax and test-override behavior in 5.3 are
  general knowledge. The README does not document DSL specifics at all.
- Dagger: the "Building Dagger" section of the README was truncated in the fetch; the
  annotation semantics, Hilt API details, and javadoc-linked pages were not fetched.
  Everything about annotations in 6.2-6.3 is general knowledge; only the build
  targets (`:dagger`, `:dagger-spi`, `:dagger-producers`, `:dagger-android`,
  `:hilt-android`, `:hilt-android-testing`) and build-setup notes are repo-derived.
- Paparazzi: the project website and changelog were not fetched. The API used in the
  README's own examples (rule, inflate, snapshot) is repo-derived; anything beyond
  those (for example failure-report internals) is unverified. Version pinned in the
  README (`2.0.0-alpha05.1`) may be an alpha; current stable status was not checked.
- Robolectric: robolectric.org pages (installation guide, architecture overview) were
  not fetched. The shadow mechanism, looper control, and @Config details in 8.2-8.3
  are general knowledge. The AGENTS.md file exists per the README but its contents
  were not fetched.

Content-type boundary:

- Code in N.3 subsections is illustrative: it was composed from standard public
  knowledge of each library and was not extracted from any repository file.
- Statements marked "(general knowledge)" reflect standard public knowledge of
  well-known libraries and are deliberately not attributed to any repo.
- Statements in N.1 and N.2 are repo-derived from the fetched README text as of the
  fetch date; the README-to-repo relationship was not independently audited beyond the
  text itself.

Suggested refresh procedure for a future task:

1. Re-fetch each README (main or master) plus the per-repo documentation sites listed
   above; verify the pinned versions still match what your tasks use.
2. Diff sections N.1 and N.2 against the new fetch and move drifted facts into a
   dated changelog note at the top of each section.
3. Re-run the verification steps in each N.6 (for example the deliberate
   missing-binding check for Dagger/Koin, the LFS pull for Paparazzi goldens) before
   relying on the claims in a live task.
