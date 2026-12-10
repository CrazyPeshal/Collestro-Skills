# Environment-Specific Debugging Workflows

This document is the environment-by-environment companion to the debugging laws
(`../laws/debugging-laws.md`) and the debug rule catalog
(`../rules/debug-rule-catalog.md`). The laws state what is true about debugging in
general. The rule catalog states what to do regardless of location. This document
states where to look: the same defect produces completely different evidence in a
browser, in a Node.js service, in a Python worker, on an Android handset, in a CI
pipeline, in production, inside a container, and in the database. An engineer who
knows only one evidence landscape will keep searching the wrong one and will report
"no evidence found" when the evidence was sitting in a different instrument.

## Table of contents

- [1. Introduction: evidence differs by environment](#1-introduction-evidence-differs-by-environment)
- [2. Browser debugging workflows](#2-browser-debugging-workflows)
- [3. Node.js service debugging workflows](#3-nodejs-service-debugging-workflows)
- [4. Python service debugging workflows](#4-python-service-debugging-workflows)
- [5. Android app debugging workflows](#5-android-app-debugging-workflows)
- [6. CI pipeline debugging workflows](#6-ci-pipeline-debugging-workflows)
- [7. Production debugging workflows](#7-production-debugging-workflows)
- [8. Docker and local-versus-production divergence](#8-docker-and-local-versus-production-divergence)
- [9. Database debugging workflows](#9-database-debugging-workflows)
- [10. Cross-environment comparison method](#10-cross-environment-comparison-method)

## 1. Introduction: evidence differs by environment

### 1.1 Why a per-environment document exists

The laws and rules are environment-neutral on purpose. Law 2 ("Evidence beats
intuition") does not care whether the evidence is a heap snapshot or a kernel log.
But in practice, debugging time is lost not to bad reasoning about evidence; it is
lost to looking for evidence in places where it cannot exist. A developer staring at
browser DevTools will never learn that the API gateway drops keep-alive connections
after 60 seconds. A developer reading application logs will never learn that the GPU
driver on one device model renders the surface differently. The instrument must
match the environment, and the environment must be named before the search starts.

This document therefore names the environment first, then lists:

1. What evidence sources exist there and what questions each one answers.
2. A decision tree that routes a symptom class to an evidence source.
3. Numbered investigation steps, each with its own verification so you always
   know whether the step worked before moving on.
4. Failure points: the ways the evidence source itself lies, decays, or misleads.

### 1.2 The one idea that organizes everything

Every environment exposes a different slice of the system's truth. A defect is
visible in an environment only if that environment records something the defect
touches. The workflow for every environment follows the same skeleton:

- Stabilize the environment: pin versions, freeze inputs, remove noise
  (R-DBG-03 "Pin the environment before reproducing").
- Enumerate the evidence sources available there.
- Route the symptom through the decision tree to the cheapest source that can
  discriminate between live hypotheses (R-DBG-24 "Kill hypotheses with the
  cheapest discriminating test").
- Collect evidence with per-step verification.
- Preserve the volatile evidence before anything rotates or restarts
  (R-DBG-14 "Preserve volatile state before any restart").

The environment is also a variable. When a defect appears in one environment and
not another, the difference between those environments is itself evidence, and
Section 10 gives the method for exploiting it systematically.

### 1.3 What every environment section contains

Each of Sections 2 through 9 has the same six parts:

| Part | What it gives you |
|------|-------------------|
| Purpose | The failure classes this workflow covers and when to enter it |
| Evidence sources | Every instrument available in that environment, with the question it answers and the way it lies |
| Decision tree | A routed map from symptom class to first evidence source |
| Investigation steps | Numbered actions, each with a verification criterion |
| Failure points | Known ways the workflow or its instruments mislead |
| Handoff | What to carry into the next environment or back to the laws |

### 1.4 The evidence landscape at a glance

| Environment | Entry symptom | Primary evidence sources | Classic blind spot |
|-------------|---------------|--------------------------|--------------------|
| Browser | Page error, jank, or leak visible in the client | Console, Network, Performance, Memory panels | Server-side causes invisible unless network evidence is read |
| Node.js service | Crash, hang, latency, or RSS growth in a process | Logs, CPU profiles, heap snapshots, loop lag | Native and OS causes invisible to V8 tooling |
| Python service | Tracebacks, hangs, worker deaths | Logs, tracebacks, py-spy, allocator stats | C extensions and GIL effects invisible to pure-Python tools |
| Android app | Crash, ANR, jank, battery drain on a device | logcat, ANR traces, frame and battery profilers | OEM and OS-version divergence invisible in the IDE |
| CI pipeline | Red run, flaky step, missing artifact | Step logs, artifacts, run-to-run diffs | Infrastructure failure wearing a code-failure costume |
| Production | Live error or latency spike, user impact | Sampled logs, metrics, traces, canary cohorts, flags | Averages hide the tail; evidence decays or rotates away |
| Docker / local vs prod | Same code behaves differently in two worlds | Runtime config diffs, digests, mounts, network path | Divergence axes multiply silently across layers |
| Database | Slow queries, lock waits, wrong results | Query plans, lock graphs, slow log, catalog stats | Plan changes driven by data shape, not code |

### 1.5 Laws and rules referenced throughout

The workflows lean on these entries from the companion documents. Read them before
running the workflows under time pressure.

- Law 1 "Reproduce or it did not happen" (`../laws/debugging-laws.md`).
- Law 2 "Evidence beats intuition".
- Law 3 "One variable at a time".
- Law 4 "The most recent change is the prime suspect".
- R-DBG-03 "Pin the environment before reproducing".
- R-DBG-11 "Attach a correlation ID before the deep dive".
- R-DBG-13 "Normalize timestamps to UTC with the zone stated".
- R-DBG-14 "Preserve volatile state before any restart".
- R-DBG-15 "Capture the plan before optimizing a query".
- R-DBG-24 "Kill hypotheses with the cheapest discriminating test".
- R-DBG-33 "Toggle experiments behind flags or config".
- R-DBG-38 "Compare failing runs against passing runs".
- R-DBG-47 "Roll back first when the trigger is a deploy".

### 1.6 Conventions used in this document

- Times are UTC with the zone stated, per R-DBG-13. Local-time log lines are
  treated as a defect of the evidence, not of the reader.
- Every decision tree is ASCII so it survives any terminal, pager, or paste target.
- "Verify" lines under each step are pass criteria. If verification fails, do not
  advance to the next step; the later steps assume the earlier ones produced
  trustworthy output.
- Evidence bundles (HAR files, heap snapshots, flame graphs, trace archives) are
  stored with a timestamp, a version stamp, and the environment name, per
  R-DBG-20 "Version-stamp every artifact".

### 1.7 How to enter and exit a workflow

- Enter at the section whose environment hosts the symptom, not the section whose
  code you suspect. The symptom lives where the user sees it; the cause often
  lives one hop away.
- Follow the decision tree to its first evidence source before reading code.
  Reading code before evidence converts the session into a code review.
- Exit a workflow only when you can write its handoff sentence: what the evidence
  says, which environment is now implicated, and which artifact proves it. A
  session that ends in "it seemed fine" has produced no evidence and no exit.
- If two environments are involved from the start (for example, a browser and a
  service), run the cheaper workflow first (usually the client), capture its
  evidence bundle, and hand off with exact request bytes so the server-side
  search starts from a pinned input, not a story.

## 2. Browser debugging workflows

### 2.1 Purpose

This workflow covers defects whose only reliable reproduction is inside a browser
or webview: rendering failures, client-side exceptions, network behavior seen by
the page, interaction jank, memory growth across navigation, and the broad class
of "works in my browser, fails in theirs". Enter this workflow when the defect
manifests in the client, even if you suspect the server; the browser Network panel
is often the fastest place to prove or disprove a server hypothesis because it
records exactly what the client sent and received.

Covered failure classes:

- Page loads blank, partially rendered, or with a console exception.
- Requests fail, retry, or return unexpected payloads.
- Interactions stutter: dropped frames, long input delay, slow handlers.
- Memory grows over a session: leaks across navigations or long-lived widgets.
- Environment-dependent behavior: only one browser, one extension set, one locale,
  or only behind a proxy or service worker.

### 2.2 Evidence sources available in this environment

| Source | Question it answers | How it lies |
|--------|---------------------|-------------|
| Console (Errors, Warnings, Logs) | What exception fired, with stack and sourcemap | Collapsed duplicate messages; errors before DevTools opened are lost |
| Network panel | What was requested, status, headers, timing phases, payload | Cache and service workers bypass entries; "finish" hides streaming |
| Performance panel | Main-thread tasks, layout shifts, frame timing, long tasks | Sampling under-represents rare frames; recording perturbs timing |
| Memory panel | Heap snapshots, allocation timelines, detached DOM | Snapshot itself perturbs the heap; lazy snapshots hide weak refs |
| Application panel | Storage, cookies, service workers, caches | Stale registrations survive reload; quota errors appear here first |
| Sources panel | Breakpoints, logpoints, watch expressions, call stacks | Breakpoints change timing; async stacks need the async checkbox |
| HAR export | Portable record of network traffic for later diffing | HAR omits bodies unless enabled; sensitive headers included |
| Coverage tool | Which JS/CSS actually executed | Only meaningful for the exercised path |
| Device emulation | Approximate viewport, DPR, touch, throttling | Emulation is not a device; GPU and sensors differ |
| Lighthouse audit | Structured perf/a11y/SEO findings with opportunities | Scores are synthetic loads, not your users' distribution |

Order of usefulness for most defects: Console, then Network, then Performance,
then Memory, then the rest. Start cheap, escalate only when the cheap source
cannot discriminate between hypotheses.

### 2.3 Decision tree

```
START: symptom is visible only in the browser (page, tab, webview)
  |
  +-- Does it reproduce in a clean profile?
  |     (fresh profile, no extensions, default settings)
  |       |
  |       +-- NO ---> contamination is the suspect field:
  |       |            extensions, cached assets, service worker,
  |       |            storage state, enterprise policy.
  |       |            Step 1; then re-run this tree.
  |       |
  |       +-- YES -> Which symptom class?
  |                 |
  |                 +-- Console exception / blank region
  |                 |     +-- Stack readable (sourcemaps loaded)?
  |                 |           +-- YES -> Step 2, then Step 7.
  |                 |           +-- NO  -> Step 2, then Step 3 to
  |                 |                     see which asset is wrong.
  |                 |
  |                 +-- Request failed / wrong payload
  |                 |     +-- Status >= 400, or status 200 with
  |                 |         wrong body?
  |                 |           +-- Network-visible problem
  |                 |           |   (status/timing odd) -> Step 3.
  |                 |           +-- Request looks perfect -> the
  |                 |               defect is downstream; capture
  |                 |               HAR (Step 9) and hand off to the
  |                 |               service workflow (Sections 3/4).
  |                 |
  |                 +-- Slow load or slow interaction
  |                 |     +-- Network-bound or CPU-bound?
  |                 |           +-- Throttle test (Step 4)
  |                 |               discriminates. Then Step 5.
  |                 |
  |                 +-- Memory grows over time
  |                 |     +-- Grows across navigation, or within
  |                 |         one view? Three-snapshot method
  |                 |         (Step 6).
  |                 |
  |                 +-- Only one browser / locale / device class
  |                       +-- Step 8: pairwise browser comparison,
  |                           then Section 10 for the matrix.
  |
  +-- Cannot reproduce interactively at all?
        +-- Capture from real user telemetry; record what differs;
            Step 9 for the evidence bundle; fall back to R-DBG-10
            (instrument and wait).
```

### 2.4 Investigation steps

1. Stabilize the browser environment.
   - Action: open a clean profile (or guest window), disable all extensions,
     unregister service workers for the origin, clear site data for the origin,
     note the browser version and OS.
   - Verify: the browser's version page shows the expected version and no
     extensions are listed as active; a hard reload (cache bypass) reproduces
     the symptom the same way as the normal reload. If the clean profile does
     not reproduce, the contaminant is your hypothesis space, not the code.

2. Capture the console before anything else.
   - Action: open DevTools, switch to the Console, enable "preserve log", set
     the log level to Verbose, then reproduce the defect once. Export the
     console output. If sourcemaps are available, resolve the minified stack.
   - Verify: the exported console text contains the exception with a stack
     pointing at named files and line numbers (not just minified column
     offsets). If stacks stay minified, sourcemaps are missing in this
     environment; record that as a finding, and continue with the minified
     frame names rather than guessing.

3. Read the Network panel waterfall for the failing transaction.
   - Action: enable "preserve log" and "disable cache" in the Network panel,
     filter to the failing request, and read: status, initiator, request
     headers actually sent, response headers actually received, timing phases
     (queueing, DNS, connect, TLS, waiting, download), and payload preview.
   - Verify: you can state in one sentence whether the request that failed is
     byte-identical to the request that succeeds elsewhere (same URL, same
     headers, same body). If they differ, the divergence list is your evidence.
     If they match and the response differs, the server environment is now the
     suspect; hand off per Sections 3, 4, or 7 with the HAR attached.

4. Discriminate network-bound from CPU-bound with throttling.
   - Action: reproduce once with network throttling ("Slow 4G") and once with
     CPU throttling (4x or 6x slowdown), keeping everything else constant
     (Law 3: one variable at a time).
   - Verify: exactly one of the two runs changes the symptom materially. If
     network throttling dominates, profile the payload and request count; if
     CPU throttling dominates, record a performance trace (next step). If both
     change it equally, re-run with only one throttle applied; a result that
     needs both variables is not yet a discriminating result.

5. Record a performance trace for jank and slow interactions.
   - Action: in the Performance panel, record 5 to 10 seconds around the
     interaction with CPU throttling set to the class of device you are
     targeting. Look for: long tasks over 50 ms, forced synchronous layout,
     repeated style recalculations, excessive listener work, and frame drops
     aligned with specific script execution.
   - Verify: the trace identifies at least one named function or task that
     accounts for the dominant share of main-thread time, and you can name it
     with its file and line. A trace that shows only "idle" or evenly spread
     tiny tasks does not support a jank hypothesis; re-record during the exact
     symptomatic interaction instead.

6. Apply the three-snapshot method for suspected leaks.
   - Action: take Heap Snapshot 1 at a stable baseline, perform the
     suspected-leaking action N times (a fixed, counted N), take Snapshot 2,
     then force a full garbage collection and take Snapshot 3. Compare 3
     against 1, filtering to objects that grew, then to detached DOM nodes
     and detached listeners.
   - Verify: the retained-size delta names a retaining path (a chain of
     references from a GC root). If the growth appears in snapshot 2 but
     vanishes in snapshot 3, the memory was garbage waiting for collection,
     not a leak; re-check your baseline instead. If snapshot 3 retains more
     than snapshot 1 by a per-iteration amount that scales with N, you have
     a leak with a named retainer.

7. Bisect with logpoints and breakpoints, not by editing code.
   - Action: set logpoints (non-pausing) at the boundary functions around the
     faulty region; narrow the window by moving them inward; use conditional
     breakpoints only when the logpoints cannot discriminate; use "pause on
     exceptions" only when the exception is the symptom.
   - Verify: each bisection round halves the suspect region, and you can write
     down the current region in one sentence. Two rounds without shrinkage
     mean the bug is not in the code region you are bisecting; return to the
     decision tree and check the storage, worker, or network branch.

8. Compare pairwise against a known-good browser or profile.
   - Action: run the identical scenario in the suspect browser and in the
     reference browser, with the same data, the same time of use, and the same
     interaction script. Record every difference you can observe in the four
     main panels (console, network, performance, memory).
   - Verify: the comparison produces a written divergence list (even a list of
     "no divergence in these ten attributes" is evidence). A comparison that
     was not scripted identically on both sides must be redone; differing
     interactions produce differences that are artifacts of the test, not the
     defect.

9. Assemble and store the evidence bundle.
   - Action: export the HAR (with bodies if policy allows), the console log,
     the performance trace, the heap snapshots, screenshots of the panels,
     plus browser version, OS, locale, timezone, and the exact URL and data
     set used. Name the bundle with UTC timestamp and version stamp.
   - Verify: a colleague can reproduce your defect using only the bundle's
     metadata (URL, data, build) and see the same console output. If not, the
     bundle is missing a pinning fact (cookie, flag, locale); find it and add
     it before leaving this environment.

### 2.5 Failure points

- Sourcemaps are absent or wrong in production builds. Minified stacks then
  mislead you into blaming the bundler's runtime instead of the real frame.
  Verify map availability before reading any stack (Step 2).
- Cache and service workers mask the defect. A "hard reload" does not
  unregister a service worker. If behavior changes between reload types,
  treat the service worker as a first-class suspect (Application panel).
- DevTools changes the program. A debugger pause stretches timers; an open
  console can defeat "console-only" feature detection; a recording slows the
  page. Reconfirm the symptom once with DevTools closed.
- The Performance panel's default sampling under-represents rare, short
  functions. Do not conclude "nothing hot here" from one sample; raise the
  sampling rate or use an allocation timeline for allocation-driven jank.
- Extension interference is asymmetric: an extension can alter requests,
  inject script, or patch APIs only in the affected user's browser. The clean
  profile in Step 1 exists precisely to kill this branch early.
- Browser and platform matrix: a defect that reproduces only on one engine
  (Chromium, Gecko, WebKit) or one OS input method is a compatibility finding,
  not a general bug. Record the matrix cell, not just the symptom
  (see R-DBG-09).
- Timezone and locale shift behavior: date parsing, number formatting, and
  first-day-of-week logic break per locale. Pin `Intl` defaults in your
  evidence bundle; screenshots of dates without a stated zone violate R-DBG-13.
- Privacy modes and storage partitions: private windows block or partition
  storage, and third-party cookie policy differences can reproduce defects
  that have nothing to do with your code. Note the storage state of every run.

### 2.6 Handoff

Leave this workflow with: the symptom class confirmed in a clean profile, the
discriminating evidence source named (console, network, performance, or memory),
the evidence bundle stored per Step 9, and one of three destinations chosen:
- The defect is client-side: continue bisecting (Step 7) and then write the
  regression test in the browser test suite.
- The defect is in what the server sent: hand the HAR to the service workflow
  (Sections 3 or 4) or production workflow (Section 7) with the exact request
  bytes recorded.
- The defect is environment-dependent: queue a cross-environment comparison per
  Section 10 with browser version and locale as the axes.

## 3. Node.js service debugging workflows

### 3.1 Purpose

This workflow covers defects in Node.js server processes and background workers:
request handlers that hang or return wrong results, memory that grows until the
OOM killer intervenes, CPU saturation with no request progress, event-loop lag
that turns fast code into slow requests, and crashes that leave only a signal
behind. Enter this workflow when the defect lives in a Node process, whether it
is behind a load balancer or running as a one-shot script.

Covered failure classes:

- Unhandled rejection or exception terminates the process.
- Latency climbs over minutes while CPU stays low (loop starvation).
- CPU pegged at 100 percent with normal traffic (hot function or spin loop).
- RSS grows steadily; container gets OOM-killed without a JS stack.
- Intermittent wrong results under concurrency (shared state, ordering).
- Startup or deploy-time failures tied to module resolution or native modules.

### 3.2 Evidence sources available in this environment

| Source | Question it answers | How it lies |
|--------|---------------------|-------------|
| Application logs (stdout, files, shipper) | What the process did and in what order | Buffered tails lost on hard kill; async logging reorders under load |
| CPU profile (`node --prof`, `--cpu-prof`, inspector) | Which functions burn the samples | Only shows sampled ticks; native and GC time need separate reading |
| Flame graph (`0x`, clinic doctor, speedscope) | Where the hot path is, visually | Widths are sample counts, not durations; misread as time |
| Heap snapshot (inspector, `--heapsnapshot-signal`) | What is retained and by whom | Snapshot pauses the process and inflates memory while taken |
| Allocation profiling (inspector) | Which call sites allocate | Sampling allocation misses short-lived objects |
| Event-loop lag monitor (`perf_hooks.monitorEventLoopDelay`) | How far behind the loop is | Percentiles hide short stalls; measured lag excludes handler time |
| Async hooks / async context tracking | What is pending, what leaked a handle | Enormous overhead; use only in reproduction, not production |
| `process` counters (rss, heapUsed, external, handles) | Memory shape and handle leaks | heapUsed excludes Buffers (external); handle counts need interpretation |
| OS view (`top`, `ss`, `lsof`, `dmesg`, cgroup stats) | Truth outside V8: sockets, fds, OOM kills | Container cgroup limits differ from host numbers |
| Core dump + `--inspect` on core | Post-mortem state of a crashed process | Requires core dumps enabled and symbolicated native frames |
| Dependency graph (`npm ls`, lockfile diff) | Whether the code running is the code you think | Transitive dedupe surprises; `latest` tags drift |

### 3.3 Decision tree

```
START: a Node.js process misbehaves
  |
  +-- Is the process alive right now?
        |
        +-- NO (crashed, OOM-killed, exited)
        |     +-- Exit reason known?
        |           +-- Unhandled error/rejection in logs -> Step 1, 2.
        |           +-- Signal 9 / OOM in dmesg or cgroup events
        |           |   -> memory branch: Step 1, 5, 6.
        |           +-- Signal 11 or native abort -> native branch:
        |           |   Step 1, 8 (core dump, native frames).
        |           +-- No logs at all -> Step 1 (recover the tail),
        |               then Step 9 (version and dependency pins).
        |
        +-- YES (alive but wrong)
              +-- Slow requests, low CPU?
              |     +-- Step 3 (event-loop lag) then Step 4.
              |
              +-- High CPU?
              |     +-- Step 4 (CPU profile, flame graph).
              |
              +-- Memory climbing?
              |     +-- Step 5 (counters) then Step 6 (snapshot diff).
              |
              +-- Wrong results under concurrency?
              |     +-- Step 7 (isolate with one worker, add
              |         async context tracking in repro).
              |
              +-- Hangs entirely (no logs, no responses)?
                    +-- Step 3 (lag) plus Step 8 (inspect the live
                        process, dump pending handles and stacks).
```

### 3.4 Investigation steps

1. Preserve volatile state before any restart (R-DBG-14).
   - Action: before restarting or redeploying, capture: last 500 log lines,
     `process` counters from any metrics endpoint, open handles if an inspect
     port is available, `dmesg` OOM entries, and the exact image digest and
     Node version (`node -v`, `process.version`).
   - Verify: the captured bundle includes a UTC timestamp, the image digest,
     and at least one artifact that survives the restart (log tail written to
     persistent storage). Restart only after this bundle exists.

2. Read the crash signature from logs, not from memory.
   - Action: find the final logged error and classify it: unhandled rejection,
     thrown exception, native abort, or silent exit. For unhandled rejections,
     enable explicit handling (`--unhandled-rejections=strict` in repro) so
     the process fails at the guilty point instead of limping on.
   - Verify: you can quote the exact rejection or exception with its stack and
     the correlation ID of the request it belonged to (R-DBG-11). If logs end
     mid-line with no error, suspect a signal; move to `dmesg` and core
     analysis rather than reading more application logs.

3. Measure event-loop lag before touching handler code.
   - Action: monitor `monitorEventLoopDelay` percentiles (p50, p99, max) and
     correlate with request latency at the same timestamps. Optionally log
     loop utilization. Compare a healthy baseline with the symptomatic period.
   - Verify: either lag tracks the latency defect (loop is the suspect field;
     go find the blocking handler in Step 4's profile) or lag is flat while
     latency climbs (loop is fine; the suspect field is downstream I/O, pool
     exhaustion, or the network path). Do not optimize handler code without
     this discrimination.

4. Profile CPU with a flame graph and read the wide frames first.
   - Action: reproduce under representative load (R-DBG-02: production
     scale, not toy scale). Capture a CPU profile via `--cpu-prof` or the
     inspector and render a flame graph. Read top-down from the widest
     plateau; separate JS frames from GC frames from native frames.
   - Verify: the flame graph names one or two functions that account for the
     majority of samples on the hot path, and re-profiling after a candidate
     fix shows the expected width change (same load, same method,
     R-DBG-32). A profile whose width is dominated by GC points to
     allocation churn, not compute; route to Step 6.

5. Classify the memory shape before snapshotting.
   - Action: chart rss, heapUsed, heapTotal, external, and arrayBuffers over
     the symptomatic period. Determine whether growth lives in the V8 heap
     (JS objects), in external memory (Buffers, native), or in RSS above both
     (fragmentation, native libraries, threads).
   - Verify: you can state which bucket grows. Heap-only growth goes to
     Step 6; external growth goes to buffer/native audit (Step 8); RSS-only
     growth with flat heap goes to the OS view and native libraries. Skipping
     this step wastes snapshot effort on the wrong heap.

6. Diff heap snapshots to name the retainer.
   - Action: take snapshot A at baseline, apply the load that grows memory a
     fixed, counted number of iterations, take snapshot B. Compare by
     constructor, then follow the "retained by" path for the largest deltas.
     Use `--heapsnapshot-signal=SIGUSR2` to snapshot without an inspector
     connection in constrained environments.
   - Verify: the comparison yields a named retainer path (for example, a cache
     keyed by unbounded request IDs, or listeners registered per connection).
     A diff that shows only anonymous growth or growth spread evenly across
     many constructors is not yet actionable; take a third snapshot after a
     forced GC to separate garbage from retained objects.

7. Isolate concurrency defects by removing concurrency.
   - Action: run the failing scenario with one worker, one connection, and
     serialized requests; confirm correct behavior; then add concurrency back
     one dimension at a time (parallel requests, then multiple workers, then
     multiple instances), testing after each addition (Law 3).
   - Verify: the step at which wrongness appears is recorded, and the defect
     is reproducible on demand at that concurrency. If wrongness requires
     timing (not just concurrency), freeze time and randomness per R-DBG-04
     and re-run.

8. Inspect a live hung process or a core dump.
   - Action: for a live hang, connect the inspector and capture both the CPU
     profile of a few seconds and the list of pending handles/async resources;
     for a native crash, enable core dumps and inspect the native stack along
     with the JS frames.
   - Verify: the capture names the pending resource (socket, timer, lock) or
     the native frame (library and symbol) involved. "It is hung somewhere"
     is not a verification; name the frame or resource or treat the capture
     as failed and re-attempt with a different instrument.

9. Pin versions and dependencies for reproduction (R-DBG-03, R-DBG-20).
   - Action: record Node version, V8 version, lockfile hash, image digest, and
     native module versions; reproduce in a container from the same digest
     with the same data shape (R-DBG-07).
   - Verify: the reproduction container prints the same versions as the
     symptomatic environment, and the failure reproduces with the pinned
     inputs. A reproduction that needs different versions is a different bug.

### 3.5 Failure points

- OOM kills leave no JavaScript stack. The kernel sends SIGKILL; the last
  log line is innocent. Only `dmesg`, cgroup events, or prior heap counters
  tell the truth. Do not restart blindly (R-DBG-14).
- Profiling in development does not reproduce production load shape. A flame
  graph of a synthetic test can be honestly misleading; match the load curve
  (R-DBG-02) before believing the widths.
- Heap snapshots perturb the process: hundreds of megabytes and a pause.
  On a marginal container this triggers the very OOM you are chasing.
  Snapshot a replica or a shadow instance when headroom is thin.
- Async logging loses its tail exactly when the crash happens. Configure
  immediate flush for the fatal path or ship logs with an atexit hook.
- Cluster and worker pools scatter the evidence. The failing request may be
  served by a different worker than the one you inspect; use a routing header
  or sticky repro to keep the evidence in one process.
- Native modules crash below V8's visibility. JS profilers show a blank
  plateau; only OS-level tools and core dumps see inside. Check the native
  branch of the tree before concluding "no hot code".
- `heapUsed` excludes Buffers and external arrays. A leak of Buffers shows
  flat heapUsed and climbing rss; reading only heapUsed hides it (Step 5).
- Swallowed rejections: a logging wrapper that catches and continues converts
  crashes into silent wrongness. Verify error-handling middleware actually
  rethrows or terminates; the strict unhandled-rejection mode in repro exists
  for this.

### 3.6 Handoff

Leave with: crash signature or misbehavior class, the discriminating evidence
(loop lag, flame graph, snapshot diff, or native frame), version pins, and the
reproduction container. Handoffs: to Section 8 when the divergence between the
pinned container and production remains; to Section 9 when the flame graph or
lag trace points at database I/O; to Section 7 when the same signature appears
in production sampling; to Section 10 when behavior differs only across
instances of the same service.

## 4. Python service debugging workflows

### 4.1 Purpose

This workflow covers defects in Python services and workers: unhandled
tracebacks, endpoints that hang, CPU-bound saturation, memory growth, worker
crashes under a WSGI/ASGI server, and failures that appear only with specific
data or specific dependency versions. Enter this workflow when the failing
process is CPython (or PyPy) and the evidence will come from logs, sampling
profilers, or tracebacks rather than from the client or the database.

Covered failure classes:

- Requests raise and return 500s with a traceback in logs.
- A worker hangs; the queue backs up; CPU may be zero or 100 percent.
- Memory grows per request or per task until the worker is recycled.
- Import-time or startup failures tied to dependency drift.
- Intermittent failures that appear only under real traffic ordering.

### 4.2 Evidence sources available in this environment

| Source | Question it answers | How it lies |
|--------|---------------------|-------------|
| Application logs (logging, structlog) | What ran, in what order, with what fields | Multi-worker interleaving; buffered writes lost on kill |
| Full tracebacks (chained exceptions) | The complete causal chain of a failure | A bare `except:` truncates the chain; frameworks may summarize |
| `py-spy dump` | Threads and stacks of a live process, no instrumentation | Needs ptrace permission; a single dump is a point-in-time sample |
| `py-spy record` / `py-spy top` | Sampling flame graph of CPU over time | GIL contention and native frames need `--native` to be visible |
| `cProfile` / `profile` | Deterministic call counts and cumulative time | Instrumentation overhead distorts timing; useless for hangs |
| `tracemalloc` | Python allocation sites and growth | Tracing overhead; does not see C-level allocations |
| `memray` | Allocations including native, flame graph of memory | Heavier; usually reproduction-only |
| Worker server logs (Gunicorn, uWSGI, Celery) | Worker timeouts, respawns, signal handling | Default logs omit the handler-level traceback unless configured |
| Error tracker (Sentry-class) | Deduplicated tracebacks with local variables | Grouping can merge distinct causes; sampling may drop instances |
| `faulthandler` | Stacks on fatal signals and on demand (SIGUSR1) | Must be enabled before the hang; C frames summarized |
| Dependency inventory (`pip freeze`, lock hash) | Whether the running env matches the declared one | Venv drift; system site-packages bleed-through |

### 4.3 Decision tree

```
START: a Python service misbehaves
  |
  +-- Is there a traceback in the logs?
        |
        +-- YES -> Read the FULL chain, not the last line (Step 1).
        |     +-- Cause is in your frames -> Step 4 (bisect with
        |     |   log fields at boundaries).
        |     +-- Cause is in a dependency frame -> Step 6 (pin
        |     |   versions, reproduce outside the framework).
        |     +-- Cause is data-dependent (value visible in the
        |         traceback locals) -> Step 5 (reproduce with the
        |         same data shape, masked per R-DBG-07).
        |
        +-- NO traceback
              +-- Process alive and hanging?
              |     +-- Step 2: py-spy dump on the live process.
              |           +-- Stacks show blocking call -> name it.
              |           +-- Stacks differ between dumps (spinning)
              |           |   -> Step 3: py-spy record flame graph.
              |
              +-- CPU saturated?
              |     +-- Step 3: sampling flame graph, --native on.
              |
              +-- Memory growing?
              |     +-- Step 7: tracemalloc or memray growth diff.
              |
              +-- Worker dies silently (no traceback)?
                    +-- Step 8: worker server logs, OOM check,
                        faulthandler for the next occurrence.
```

### 4.4 Investigation steps

1. Extract the full traceback, including chained causes.
   - Action: locate the traceback in logs or error tracker; capture the whole
     chain (`During handling... another exception occurred` sections), the
     frame locals if available, and the correlation ID of the failing request
     (R-DBG-11).
   - Verify: you can state the exception type, the deepest frame in your own
     code, and one data-dependent fact (a value, a key, a type) that the
     traceback exposes. A last-line-only reading ("KeyError: 'x'") is not a
     completed step.

2. Dump a live hung process with py-spy.
   - Action: run `py-spy dump --pid <pid>` (grant ptrace in the container if
     needed) three times, ten seconds apart, and compare the stacks.
   - Verify: at least one thread shows the same blocking frame in all three
     dumps (a socket read, a lock acquire, a C call), or the stacks rotate in
     a recognizable loop. If ptrace is denied, fix the capability or run the
     dump from the host namespace; a denied dump is not evidence of anything.

3. Record a sampling flame graph for CPU saturation.
   - Action: `py-spy record --pid <pid> -o profile.svg --duration 60 --native`
     under the symptomatic load; read the widest plateaus, separating Python
     frames from native frames.
   - Verify: the graph names the hot function(s) with sample share, and a
     second recording after the candidate fix shows the width change (same
     load, same method, R-DBG-32). If GIL wait dominates, the suspect is
     thread contention, not compute; consider the concurrency redesign or
     process-pool route.

4. Add boundary logging with structured fields (R-DBG-16).
   - Action: log at service boundaries (handler entry, DB call, external call)
     with fields: request ID, duration, outcome, and one domain key. Keep
     levels honest (debug for chatty, warning for anomalies).
   - Verify: one request's full path can be reconstructed from log fields by
     its correlation ID alone, and the faulty request's log line diverges
     from a healthy one at a named boundary. If no boundary diverges, the
     defect is inside a single frame; bisect there with logpoints instead.

5. Reproduce with the same data shape, masked (R-DBG-07).
   - Action: extract the failing input from the traceback locals or logs,
     mask identifying fields, preserve shape (sizes, nesting, encodings,
     edge values like empty strings, unicode, huge payloads), and run the
     failing function directly in a REPL or test harness.
   - Verify: the direct call raises the same exception type at the same
     frame. If it does not, the missing variable is context (order, thread,
     configuration); return to Step 2's concurrency view.

6. Pin the environment and reproduce outside the framework.
   - Action: export `pip freeze` (or the lock hash), recreate the venv, and
     reproduce the failure in a minimal script that calls the dependency the
     way the service does (R-DBG-03, R-DBG-06).
   - Verify: the minimal script fails with the same exception chain. If the
     minimal script passes, the suspect moves to the framework layer
     (middleware, server, worker config) and Step 8.

7. Diff allocation growth with tracemalloc or memray.
   - Action: enable tracemalloc in a reproduction (or run memray), exercise
     the leaking path a counted number of iterations, snapshot before and
     after, and rank allocation sites by growth.
   - Verify: the top growth site is a named line in your code or a named
     library call, and the growth is roughly linear in the iteration count.
     Flat-but-unbounded rss with flat tracemalloc means native or buffer
     growth; switch tools rather than trusting the wrong instrument.

8. Read the worker server logs and enable faulthandler.
   - Action: check Gunicorn/uWSGI/Celery logs for timeout kills, respawn
     storms, and worker signal exits; enable `faulthandler` (and
     `PYTHONFAULTHANDLER=1`) so the next silent death leaves C-level stacks.
   - Verify: the worker's death is classified (timeout, OOM signal, explicit
     exit) with timestamps, and if faulthandler fired, its stack names the
     blocking or faulting frame. Deploy the faulthandler change only after
     preserving current evidence (R-DBG-14).

9. Verify the fix against the old reproduction.
   - Action: run the minimal reproduction from Steps 5 and 6 against the
     patched code, and re-run the same profiler or tracer used to find the
     defect, confirming the measured behavior changed as predicted.
   - Verify: the old reproduction now passes (R-DBG-45) and the flame graph
     or allocation diff shows the expected change; record both artifacts
     next to the fix. A fix verified only by "tests pass" has not met this
     workflow's exit criterion.

### 4.5 Failure points

- `except: pass` and broad `except Exception` handlers erase the causal
  chain. If tracebacks look complete but behavior stays wrong, search the
  code for swallowed exceptions before trusting logs.
- Log buffering loses the tail at crash time. The default stream handler can
  hold the last lines in userspace; flush or unbuffered writes on the fatal
  path, or the last traceback never lands.
- py-spy needs ptrace rights: hardened containers, seccomp profiles, and some
  CI images deny it. Verify permission first; a permission error is not a
  clean process.
- The GIL turns some CPU questions into concurrency questions. A flame graph
  can show pure Python compute while the real defect is threads contending;
  read GIL wait before rewriting hot code.
- Deterministic profilers (cProfile) distort the very timing you measure.
  Use them for call structure, not for latency truth; use sampling for time.
- Worker recycling (max-requests settings) resets memory growth and makes
  leaks look intermittent. Note recycle counters in logs when charting
  memory.
- Dependency drift between environments: a venv built weeks ago, a wheel
  rebuilt with a different native library, or a `pip install -U` in a base
  image can change behavior with no code change. The freeze output is
  evidence; the lockfile claim is not (R-DBG-20).
- Async event-loop hangs look like sleep: a hung coroutine awaiting a future
  that never resolves shows an idle stack to py-spy unless the framework's
  task list is dumped too. Dump pending tasks, not just thread stacks.
- Timezone-naive datetimes compare across zones and fail intermittently with
  UTC-offset shifts. Normalize to UTC per R-DBG-13 before comparing
  timestamp-based evidence.

### 4.6 Handoff

Leave with: the exception chain or the named blocking frame, the version pins,
and the minimal reproduction. Handoffs: to Section 9 when the blocking frame
is a database call; to Section 8 when the same code behaves differently in
another container or host; to Section 7 when the failure appears in sampled
production logs; to Section 10 when two deployments of the same code diverge.

## 5. Android app debugging workflows

### 5.1 Purpose

This workflow covers defects whose evidence lives on an Android device: crashes,
application-not-responding (ANR) dialogs, dropped frames and slow interactions,
battery drain, and behavior that differs across devices, OEM skins, or OS
versions. Enter this workflow when the reproduction requires a handset or
emulator and the client is the suspect field, even when a backend is involved;
logcat and the frame profiler usually settle the client-versus-server question
in minutes.

Covered failure classes:

- Foreground crash with a stack trace in the crash buffer.
- ANR: the main thread is blocked past the system threshold.
- Jank: frame drops, slow cold start, stuttering lists and animations.
- Battery drain: wakelocks, alarms, radios held awake by the app.
- Device-specific divergence: only one OEM build, one Android version, or only
  on real hardware rather than the emulator.

### 5.2 Evidence sources available in this environment

| Source | Question it answers | How it lies |
|--------|---------------------|-------------|
| logcat (main buffer) | App logs in time order with PIDs and tags | Rotates fast; unfiltered output floods; device clock skew |
| logcat (crash buffer) | FATAL exceptions and native tombstones | ProGuard/R8 obfuscation without mapping hides real frames |
| logcat (system, events buffers) | System decisions: ActivityManager kills, ANR starts | Verbose off by default; some events only on userdebug builds |
| ANR trace (`/data/anr/`, bugreport) | What every thread was doing when the main thread hung | Needs the moment captured; traces rotate and vanish |
| `adb bugreport` | Bundled system state: logs, dumps, battery history, kernel | Large; timestamps inside use multiple clocks |
| Battery stats (`dumpsys batterystats`, Historian) | Which app held wakelocks, radios, sensors, and for how long | Aggregated per charge cycle; needs a reset for clean windows |
| Frame metrics (`dumpsys gfxinfo`, JankStats, Perfetto) | Per-frame durations, jank counts, which stage is slow | Requires stats reset before measurement; overlays inflate |
| Perfetto / Systrace traces | Timeline of threads, binder calls, GPU, sched events | Trace length trades detail for duration; starts can perturb |
| StrictMode violations | Disk and network work on the main thread | Only catches what policy checks; production builds disable it |
| Crash reporter (Crashlytics-class) | Field crash distribution by device and version | Sampling and dedupe can hide device-specific variants |
| Play vitals / console metrics | Field ANR, crash, and battery rates per release cohort | Days of delay; aggregated, not per-user |
| Device settings and state (Doze, standby buckets) | Whether OS power policy changed the app's timing | Hard to observe directly; infer via logs and tests |

### 5.3 Decision tree

```
START: an Android defect is reported or observed
  |
  +-- Is it a crash (process dies)?
  |     +-- YES -> Step 1 (capture logcat) then Step 3 (crash buffer).
  |           +-- Stack readable (mapping present)?
  |           |     +-- YES -> bisect in code; reproduce (Step 7).
  |           |     +-- NO  -> de-obfuscate with the release mapping;
  |           |               then bisect.
  |           +-- Native tombstone? -> symbolicate with native debug
  |               symbols; check device model concentration (Step 8).
  |
  +-- Is it an ANR (app freezes, system dialog)?
  |     +-- Step 1, then Step 4 (ANR trace: what blocked the main
  |         thread). Classify: binder call, lock, disk I/O, or
  |         broadcast storm.
  |
  +-- Is it jank or slow interaction?
  |     +-- Step 5 (frame profiling) on real hardware, then
  |         Perfetto for the slow stage (main, render, GPU).
  |
  +-- Is it battery drain?
  |     +-- Step 6 (batterystats window) then wakelock audit.
  |
  +-- Does it differ by device / OS / emulator?
  |     +-- Step 8 (device matrix narrowing) then Section 10.
  |
  +-- None of the above (silent wrong behavior)?
        +-- Step 2 (time-boxed logcat window with tags), then
            StrictMode and debug build comparisons.
```

### 5.4 Investigation steps

1. Capture logcat with a pinned window and a stated clock.
   - Action: clear buffers (`adb logcat -c`), reproduce the defect, then pull
     all buffers with timestamps (`adb logcat -v threadtime -d`) to a file.
     Record device model, Android version, build fingerprint, and the device
     UTC offset at capture time.
   - Verify: the captured file contains the defect's window (first line before
     the event, last line after), and the header metadata names the exact
     device build. A capture without the surrounding window is redone, not
     interpreted.

2. Classify the failure before reading stacks.
   - Action: decide crash vs ANR vs jank vs silent failure from the logcat
     window: process death, ActivityManager ANR records, frame stats, or
     neither (silent).
   - Verify: the classification is written down with the log line that proves
     it. If two classes coexist (crash during jank, ANR then crash), split the
     windows and treat them as separate defects; merged evidence merges two
     causes into one wrong conclusion.

3. Read the crash buffer and symbolicate.
   - Action: pull the FATAL exception with its full stack; if the build was
     minified, apply the mapping file for that exact release; if native,
     symbolicate the tombstone with the matching debug symbols.
   - Verify: the topmost frame in your own package is named with file and
     line, and the stack references the release you are debugging (mapping
     hash matches). De-obfuscation with a mismatched mapping file is a
     fabricated stack; verify the hash.

4. Analyze the ANR trace for the blocked main thread.
   - Action: capture the ANR trace (bugreport or `/data/anr/`), find the main
     thread's stack, and identify what it waits on: a binder call to another
     process, a lock held by a worker, disk I/O, or message-queue flooding.
     Then find the holder's stack in the same trace.
   - Verify: you can name both the blocked frame and the holding frame or
     process. An ANR analysis that stops at "main thread blocked" without the
     holder is incomplete; the fix location is the holder, not the waiter.

5. Profile frames on real hardware, not only the emulator.
   - Action: reset frame stats (`dumpsys gfxinfo <pkg> reset`), exercise the
     symptomatic interaction for a fixed duration, then read jank counts and
     percentiles; for deeper answers, capture a Perfetto trace during the
     same interaction and look at main-thread slices, render thread, and GPU
     completion.
   - Verify: the slow stage is named (input handling, layout, draw, GPU, or
     scheduler starvation) with numbers from the same interaction repeated
     twice with similar results. A single run's numbers are a sample; confirm
     the stage before optimizing.

6. Window the battery measurement properly.
   - Action: reset battery stats (`dumpsys batterystats --reset`), unplug,
     run the workload (or the user's scenario), then pull
     `dumpsys batterystats` and open it in Battery Historian; rank wakelocks,
     radio, sensor, and GPS time by app.
   - Verify: the ranking names one holding mechanism (a repeated alarm, a
     wakelock held through a screen-off period, a polling loop). Aggregated
     numbers without a reset window average other apps' behavior; discard
     windows that include charging or screen-on periods you did not control.

7. Reproduce deterministically on the device.
   - Action: script the interaction (`adb shell input` sequences or a UI test)
     with fixed data and network conditions; freeze irrelevant OS variability
     where possible; record the exact sequence in the evidence bundle.
   - Verify: the scripted sequence reproduces the defect on demand, three for
     three, on the affected device class. Flaky scripted reproduction moves
     to the quantification rules (R-DBG-05) before any fix claim.

8. Narrow the device matrix before writing the fix.
   - Action: from field data (crash reporter, vitals) and local testing,
     build the matrix: affected and unaffected cells across OEM skin, Android
     version, and hardware class (R-DBG-09). Test the nearest unaffected
     neighbor of each affected cell.
   - Verify: the matrix table exists with at least one affected and one
     unaffected cell per axis, and the pattern is stated in one sentence
     (for example, "only API 31+ with vendor X camera HAL"). A pattern-less
     matrix needs more cells, not a hypothesis.

### 5.5 Failure points

- Log buffers rotate in seconds under a chatty app. The decisive lines vanish
  before you pull them. Capture immediately, filter by PID and tag after the
  capture, never during it (filtering during capture drops lines).
- Release builds are obfuscated. Reading obfuscated frames as class names
  produces confident nonsense; always check the mapping hash (Step 3).
- Emulators differ from devices: GPU drivers, sensors, power policy, OEM
  process management, and clocks. An emulator-only pass is a hypothesis, not
  a reproduction; confirm on the affected hardware class.
- Doze, app standby, and OEM task killers change timing nondeterministically.
  A defect that appears only after screen-off periods is a power-policy
  interaction; reproduce with the same policy state.
- Multi-process apps split evidence: services, providers, and isolated
  processes log under different PIDs. Grep by package misses half the story;
  collect all PIDs of the app during the window.
- Frame stats include overlays and system UI when the app draws under them;
  gfxinfo attribution can mislead on some OEM builds. Cross-check with
  Perfetto slices before blaming the app's layout code.
- Battery stats need clean windows. Numbers across a charge cycle, screen-on
  usage, and other apps' traffic attribute drain to the wrong holder.
- Timestamps across logcat, traces, and server logs use different clocks.
  Normalize to UTC with the stated zone (R-DBG-13) before correlating with
  backend evidence, or ordering conclusions will be wrong.
- Field data (vitals, crash reporters) is sampled and delayed days. Use it to
  choose the matrix cell (Step 8), not to prove the fix; prove fixes on the
  device (R-DBG-49).
- Startup performance claims ignore baseline profiles and first-run costs:
  JIT warmup, profile-guided compilation, and first-launch migrations change
  numbers between runs. Compare like runs against like runs (R-DBG-32).

### 5.6 Handoff

Leave with: the classification (crash, ANR, jank, battery), the named frame
pair (blocked/holder) or slow stage, the device matrix pattern, and the
on-demand reproduction script. Handoffs: to Section 7 when only field devices
show the defect (canary rollout of the candidate fix); to Section 10 when the
device matrix pattern needs a systematic comparison; back to the rule catalog
(R-DBG-10) when no local reproduction is possible and instrumentation plus
waiting is the only path.

## 6. CI pipeline debugging workflows

### 6.1 Purpose

This workflow covers defects whose evidence lives in continuous-integration
runs: steps that fail only on CI, tests that pass locally and fail remotely,
flaky tests, artifacts that are missing or wrong, timeouts, and infrastructure
errors wearing code-failure costumes. Enter this workflow when the run is red
and the primary evidence is the pipeline's own logs, artifacts, and run-to-run
differences.

Covered failure classes:

- A step fails on every run after a change (consistently broken).
- A step fails intermittently across runs (flaky).
- Tests pass locally but fail on CI runners (environment divergence).
- Artifacts, caches, or images are wrong, stale, or missing.
- Timeouts and OOMs on runners under parallel load.

### 6.2 Evidence sources available in this environment

| Source | Question it answers | How it lies |
|--------|---------------------|-------------|
| Step logs (expanded, raw) | Exact commands, environment, and output per step | Collapsed folds hide the first failure; vendor truncation drops heads |
| Job metadata (runner image, label, queue time) | Which machine class and image executed the run | Labels change semantics over time; shared queues add noise |
| Artifacts (test reports, screenshots, dumps, coverage) | The state captured at failure time | Missing artifacts if the step failed before upload; overwrite per run |
| Cache entries (dependency, build layers) | What was reused instead of rebuilt | Stale caches pin old artifacts; cache keys hide drift |
| Run history (green/red timeline) | When the failure started, under which commits | Reruns overwrite status; ordering assumes triggers are recorded |
| Git diff between green and red runs | The most recent change (Law 4) | Merges squash unrelated work; skip-CI commits hide context |
| Container image digests used by steps | Whether the toolchain drifted | Digests pinned in config may differ from actually pulled layers |
| Flaky test databases / dashboards | Quantified flake rate per test | Only as good as the detection heuristics feeding them |
| Runner system logs (if self-hosted) | Disk, memory, network on the machine itself | Often accessible only to platform owners |
| Workflow config history (pipeline YAML diffs) | When pipeline logic itself changed | Config changes ride along silently with code changes |

### 6.3 Decision tree

```
START: a CI run is red (or intermittently red)
  |
  +-- Does the step fail on every attempt?
        |
        +-- YES (consistent)
        |     +-- Did it start with a specific run? (Law 4)
        |     |     +-- YES -> Step 2 (diff green vs red), then
        |     |     |           Step 1 (log archaeology for the
        |     |     |           first failing assertion).
        |     |     +-- NO  -> Step 5 (environment pinning: image,
        |     |               toolchain, external service drift).
        |     +-- Failure is a timeout or OOM? -> Step 6
        |         (reproduce in a container with the same limits).
        |
        +-- NO (intermittent)
              +-- Fails on CI only, passes locally?
              |     +-- Step 3 (artifact diffing green vs red),
              |         then Step 6 (same-image local repro).
              |
              +-- Fails randomly everywhere?
                    +-- Step 4 (quantify the flake rate first,
                        R-DBG-05), then order-dependence and
                        time-dependence tests (R-DBG-04),
                        then Step 7 (shrink the case).
```

### 6.4 Investigation steps

1. Perform log archaeology: find the first failure, not the loudest.
   - Action: expand all folded steps, read from the first red step top-down,
     and locate the first assertion, error, or nonzero exit; distinguish it
     from cascading failures after it. Export the raw log for the run.
   - Verify: you can quote the first failing line and state whether the
     following red steps are consequences or independent failures. If vendor
     truncation cut the head of the log, rerun the job with raised limits or
     stream logs to storage before interpreting anything.

2. Diff the last green run against the first red run.
   - Action: list the commit range between them, the changed files, the
     dependency lock diffs, the base image or runner image changes, and any
     config/workflow file changes in that window (R-DBG-12).
   - Verify: the diff list is written down and each entry is classified:
     plausibly related, unrelated, or unknown. "Nothing changed" is not a
     valid diff; at minimum, external images and dependencies can drift
     without any repository change, which is itself a finding.

3. Diff artifacts between green and red runs (R-DBG-38).
   - Action: download the same artifacts from a green run and a red run
     (test reports, screenshots, generated files, coverage, logs) and compare
     them: file lists, sizes, hashes, and content diffs for small files.
   - Verify: the comparison yields a concrete divergence list (a missing
     file, a shifted number, a different screenshot region). If artifacts
     were not produced, treat "missing artifact" as the finding and fix
     upload ordering before interpreting test results.

4. Quantify flakiness before rerunning (R-DBG-05).
   - Action: for an intermittently failing test or step, run it N times on
     the same commit (N sized to the suspected rate; 10 to 30 for rough
     rates), on the same runner class, recording failures per run.
   - Verify: a rate is written down (for example, 4/20), and the failure
     conditions are described. Rerun-until-green policies without a rate
     convert real defects into background noise; the rate is the evidence
     that stops that.

5. Pin the environment and hunt drift.
   - Action: compare the runner image version, toolchain versions printed by
     the failing step, pulled image digests, and external service versions
     between a green and a red period. Re-run the red commit on the previous
     runner image when the vendor allows pinning.
   - Verify: either a drift axis is found and named (image tag, toolchain
     bump, dependency float) or the axis list is written as "all pinned and
     equal" with proof. Unpinned floating tags are findings even when they
     turn out innocent.

6. Reproduce locally inside the same container image.
   - Action: pull the exact image digest the runner used, mount the same
     commit, apply the same env and resource limits, and run the failing
     command locally in that container (R-DBG-03).
   - Verify: the local container run fails (or passes) the same way as CI.
     A divergence between the container repro and CI narrows the field to
     runner-specific factors (network egress, secrets, parallelism), which
     are now the evidence queue.

7. Shrink the failing case (R-DBG-06).
   - Action: reduce the failing test set to the single test, then reduce its
     setup: fewer fixtures, smaller data, fewer mocks; keep the failure
     alive at each reduction step.
   - Verify: the minimal case fails on CI with the same assertion, and the
     reduction path is recorded. If shrinkage changes the failure mode, you
     passed through a second defect; split and track both.

8. Choose the rerun policy deliberately.
   - Action: for confirmed flaky tests, either quarantine with a ticket and a
     flake-rate target, or fix at the root (order, time, shared state); set
     an explicit rule for when reruns are allowed (infra errors only, not
     assertion failures).
   - Verify: the policy is written into pipeline configuration or team docs,
     and the flaky test's rate is tracked across weeks. A "fix" that only
     reruns is a symptom mask (R-DBG-50) unless the rate goes to zero.

9. Prove the fix against the old reproduction.
   - Action: once a candidate fix lands, re-run the exact minimal failing
     case from Step 7 (or the quantified flake run from Step 4) on the new
     commit, and confirm the previously failing assertion now fails without
     the fix and passes with it (R-DBG-45).
   - Verify: both runs are recorded (red before, green after) with commit
     hashes and run links. A fix accepted with only "it stopped failing"
     and no before/after pair has not met this workflow's exit criterion.

### 6.5 Failure points

- Collapsed log folds hide the first failure; the visible red is often the
  cascade. Always expand and find patient zero (Step 1).
- Vendors truncate or sample logs on long jobs. If the head is missing, the
  run must be repeated with streaming or raised limits; interpreting a
  truncated log is interpreting a rumor.
- Sharded parallel runs scatter the failing shard across attempts; aggregate
  logs by run, not by shard, or you will compare half-evidences.
- Caches pin stale worlds: stale dependencies, stale build outputs, stale
  snapshots. A cache-busting rerun is a cheap discriminating experiment
  (one variable: cache on/off).
- Order-dependent tests pass in isolation and fail in sequence. Run the
  suite in reversed or shuffled order to expose inter-test state; seed and
  record the shuffle seed (R-DBG-04 for randomness).
- Retry blocks in workflow config mask intermittent defects automatically;
  count retries as failures when computing flake rates, or the dashboard
  under-reports by exactly the amount the policy hides.
- Time and network: certificate expiries, rate limits, and external API
  changes produce CI-only failures with clean diffs. Classify "no repo diff"
  findings as environment drift immediately (Step 2).
- Infra errors (queue evictions, disk full, image pull failures) wear red Xs
  identical to code failures. Classify before spending test-debug effort;
  the rerun policy exists for this class.
- Matrix jobs multiply cells; the failing cell must be named, not the whole
  matrix. "The matrix is red" hides which OS-version-toolchain combination
  actually fails.
- Artifact overwrite per run destroys the green baseline; archive the
  evidence bundle per run (R-DBG-20) or the comparison in Step 3 is
  impossible later.

### 6.6 Handoff

Leave with: the first failing line, the green-to-red diff list, the flake
rate if intermittent, the minimal failing case, the rerun policy change if
any, and the before/after proof pair. Handoffs: to Section 8 when the
container repro diverges from CI (environment axis); to Section 3 or 4 when
the failing step is a service test that hangs or leaks; to Section 9 when the
failing test is data-dependent against a real-shaped database; to Section 10
for a systematic local-versus-CI comparison.

## 7. Production debugging workflows

### 7.1 Purpose

This workflow covers defects observed where real users run the system: error
rate spikes, latency regressions, data corruption, region-specific failures,
and anything that appears during or after a deploy. Production is the only
environment with the true load shape and the true data, and it is also the
environment where evidence decays fastest and where every action has user
impact. Enter this workflow when the defect is live, and leave when the
reproduction has moved to a lower environment (verification returns here at
the end, per R-DBG-49).

Covered failure classes:

- Error rate or latency spike correlated with a deploy, flag flip, or event.
- Partial impact: one region, one cohort, one shard, one flag population.
- Load-shaped defects that never reproduce below production traffic.
- Data mutations that are wrong and possibly accumulating damage.
- Incidents where evidence must be preserved under time pressure.

### 7.2 Evidence sources available in this environment

| Source | Question it answers | How it lies |
|--------|---------------------|-------------|
| Aggregated logs (sampled, shipped) | What exceptions and warnings fired, in what volume | Sampling biased to hot instances; tail lost under load; rotation |
| Metrics (rate, errors, duration; utilization, saturation) | When the anomaly started and which percentile moved | Averages hide the tail; relabeling can split series silently |
| Distributed traces | The path of individual slow or failed requests | Head/tail sampling drops exactly the interesting outliers |
| Canary cohorts | Whether a new version misbehaves before full rollout | Small cohorts have noisy rates; canary traffic may differ |
| Feature flags | Whether behavior differs by flag population | Flag flips confound with deploys on the same timeline |
| Error tracker (grouped exceptions) | New exception types and their counts | Grouping merges distinct causes; client reports lack server context |
| Database slow log and lock data (Section 9) | Whether the data layer is the bottleneck | Slow log thresholds hide fast-but-frequent queries |
| Platform events (restarts, evictions, OOM kills, scheduling) | Whether the platform disturbed the service | Events expire after an hour; pod logs vanish with the pod |
| Request logs with correlation IDs (R-DBG-11) | Which user, shard, and version served a given failure | IDs must be propagated by every hop or the chain breaks |
| Change log (deploys, config, flags, migrations) | The candidate trigger list (Law 4) | Untimed manual changes are the ghosts of every incident |
| Gateway and load balancer logs | What happened before the request reached the service | Retries and timeouts mask origin failures with synthetic codes |

### 7.3 Decision tree

```
START: production misbehaves right now
  |
  +-- Is user impact ongoing and growing?
  |     +-- YES -> Step 1 (preserve evidence, no restarts) and
  |     |          Step 2 (blast radius) in parallel. Then:
  |     |          +-- Deployed in the last hours? -> Step 5
  |     |          |   (rollback decision, R-DBG-47).
  |     |          +-- Flag flipped? -> Step 4 (flag isolation,
  |     |          |   R-DBG-33/R-DBG-35).
  |     |          +-- Neither -> Step 3 (cohort comparison:
  |     |              version, region, shard, tenant).
  |     |
  |     +-- NO (observable but not urgent)
  |           +-- Step 3 (cohort comparison), then Step 6
  |               (raise sampling deliberately), then move
  |               reproduction to a lower environment.
  |
  +-- Is the defect load-shaped (only under real traffic)?
        +-- Step 6 (log sampling under load), Step 7
            (correlation-ID path analysis), and queue a
            production-scale reproduction per R-DBG-02.
  |
  +-- Is data already wrong (mutation defect)?
        +-- Step 8 (stop the writer, snapshot the damage,
            dry-run the repair per R-DBG-48).
```

### 7.4 Investigation steps

1. Preserve evidence before touching anything (R-DBG-14).
   - Action: snapshot or export the current logs, metric series, traces, and
     platform events for the symptomatic window; raise log retention if the
     platform allows; annotate the incident timeline with UTC timestamps.
     Do not restart, redeploy, or scale during this step unless mitigation
     demands it, and if mitigation runs anyway, record what changed.
   - Verify: the evidence bundle for the symptomatic window exists in
     persistent storage and includes: UTC start time, affected services and
     versions, and at least one raw artifact (log export, trace export,
     metric dump) that will survive restarts and rotations.

2. Measure the blast radius before forming hypotheses.
   - Action: split the affected signal by every dimension you can query:
     version, region, instance or shard, tenant, flag population, user
     cohort, request class. State the affected set precisely.
   - Verify: you can write one sentence of the form "version X in region Y
     serving flag-population Z shows N-times the baseline error rate;
     everything else is flat." If no dimension separates affected from
     unaffected, the split is at a dimension you do not label yet; say so
     explicitly and widen the dimension list.

3. Compare canary against stable cohorts.
   - Action: run the same query over the canary cohort and the stable
     cohort for the same time window, comparing rate, latency percentiles,
     and new exception types. Account for cohort size when judging noise.
   - Verify: the comparison yields either a cohort-attributed divergence or
     a documented no-difference result (which is evidence too, per
     R-DBG-36). A comparison over mismatched windows or mismatched traffic
     shapes is invalid; re-run with matched windows before believing it.

4. Isolate with feature flags when a flag is in play.
   - Action: identify flags flipped within the suspect window; for the
     highest-ranked suspect, flip it off for a small cohort first, then
     wider if the small cohort recovers (R-DBG-33; never experiment on all
     users at once, R-DBG-35).
   - Verify: the flip is recorded with its UTC time and scope, and the
     metric for the flipped cohort returns toward baseline within the
     expected propagation time. A flip that changes nothing kills the flag
     hypothesis (R-DBG-36 records the negative result); move to the next
     candidate.

5. Decide rollback on the deploy trigger, not on hope.
   - Action: if the impact started with a deploy and the blast radius is
     widening, roll back that deploy first (R-DBG-47), then debug calmly
     with the evidence preserved in Step 1. Record the rollback as an
     experiment: one variable (the deploy), observed outcome.
   - Verify: the metric begins recovering within one propagation interval
     after rollback, and the recovery is stated with numbers. A rollback
     with no recovery is a killed hypothesis and must be recorded as such;
     the trigger list is then re-ranked.

6. Sample logs deliberately under load.
   - Action: when volume forces sampling, sample per-instance and
     per-exception-type rather than uniform random: keep all new exception
     types, keep a per-instance floor, and keep every request carrying the
     incident's correlation ID. Confirm the sampler's bias and document it.
   - Verify: after re-sampling, logs contain at least one full instance of
     each distinct error signature plus a stated fraction of the rest, and
     the sampling rate is recorded next to the evidence. Uniform sampling
     that drops the rare failure class has destroyed evidence; this step
     exists to prevent exactly that.

7. Follow correlation IDs across the path (R-DBG-11).
   - Action: pick a failed request from the error tracker, extract its
     correlation ID, and collect its log lines and trace spans across every
     hop (gateway, services, queue consumers, database layer).
   - Verify: the assembled path names the hop where behavior diverges from
     a healthy reference request (same route, same class, similar time).
     A path that breaks at a hop without logging means that hop's
     instrumentation is the finding; add the boundary logging per R-DBG-16
     before continuing.

8. Handle data corruption as a separate protocol.
   - Action: stop or gate the writer that mutates wrongly (flag or config,
     not a code deploy if time is short), snapshot the affected rows and
     their volume (dry-run the repair query and count first, R-DBG-48),
     and preserve before/after samples for the post-incident analysis.
   - Verify: the writer is verifiably not running (log proof), the damage
     census is stored with counts and examples, and no repair statement has
     run without its dry-run count attached. Repairs run before evidence is
     preserved are unfixable mistakes.

9. Verify recovery against the pre-incident baseline.
   - Action: after mitigation or fix, run the exact same queries and
     dashboards used to detect the incident (R-DBG-32) and compare against
     the baseline window captured in Step 1; state residual differences.
   - Verify: the comparison shows recovery to baseline (or names the
     residual) using the same method as detection. "It looks better" is not
     verification; the same query with the same window is.

### 7.5 Failure points

- Averages and p50s hide the tail. A latency defect can hide behind a stable
  mean while p99 triples; always compare percentiles against baseline.
- Evidence rots: pod logs vanish on restart, platform events expire, trace
  sampling drops outliers, log retention closes windows. Step 1 exists
  because tomorrow the incident will be unfalsifiable folklore.
- One bad instance among many: averages across instances dilute a hot shard.
  Split by instance before concluding "systemic".
- Flag flips and deploys on the same timeline confound each other; the
  change log (candidate triggers) must include flags, config, migrations,
  and manual operations, not just deploys.
- Incident-time pressure produces fixes without evidence. Timebox experiments
  (R-DBG-34), record negative results (R-DBG-36), and prefer rollback over
  blind patching when the trigger is a deploy.
- Client-reported failures arrive without server context: correlate by ID or
  you will debug the client's story, not the server's behavior.
- Dashboards drift: relabeling, renamed metrics, and broken exporters create
  silent zeros that look like recovery. Verify an exporter emits (a data
  point exists for now) before trusting a flat line.
- Alert routing delay means the symptomatic window in logs is earlier than
  the alert time. Anchor on the metric inflection, not the page time.
- Multi-region clocks skew independently; ordering events across regions by
  local timestamps fabricates causality. Normalize to UTC per R-DBG-13 and
  prefer event identifiers to time ordering when clocks are suspect.

### 7.6 Handoff

Leave with: the preserved evidence bundle, the blast-radius sentence, the
trigger decision (rollback or flag isolation) with its observed outcome, the
correlation-ID path for at least one failed request, and the recovery
comparison. Handoffs: to Sections 3 or 4 to reproduce the service-level
defect with production-shaped load (R-DBG-02); to Section 9 when the path
diverges at the database hop; to Section 8 when a cohort difference has no
code or flag explanation; back to production (R-DBG-49) to verify the final
fix on the environment that showed the bug.

## 8. Docker and local-versus-production divergence

### 8.1 Purpose

This workflow covers the defect class "works locally, fails in the container
or in production" and its mirror image "works in the container, fails on the
host". The evidence is the difference between two environment definitions, so
this workflow is fundamentally comparative: it collects runtime facts from
both worlds and diffs them along known divergence axes. Enter this workflow
whenever the same code and same data behave differently in two environments.

Covered failure classes:

- Behavior differs between host and container, or between two containers.
- Configuration exists locally but is missing or different in production.
- File system semantics differ: permissions, mounts, case, line endings.
- Networking differs: localhost assumptions, DNS names, proxies, MTU.
- Time differs: timezone, clock skew, NTP, monotonic assumptions.
- Resources differ: memory limits, CPU shares, ulimits, PID caps.

### 8.2 Evidence sources available in this environment

| Source | Question it answers | How it lies |
|--------|---------------------|-------------|
| `docker inspect` / `kubectl get pod -o yaml` | Actual runtime env, mounts, network, limits | Shows the spec as deployed, not as the process sees it |
| Process view (`/proc/<pid>/environ`) | The environment the process actually received | Needs access inside the container; unreadable vars truncate |
| Compose files vs production manifests | Declared intent on both sides | Defaults and overrides hide; layering order is easy to misread |
| Image digests and layer history (`docker history`) | What is actually baked into each image | Tags move; the digest is the truth, the tag is a rumor |
| Container logs (`docker logs`, `kubectl logs`) | What each world reported | Previous-container logs vanish on restart unless retained |
| Interactive exec (`docker exec`) | Live checks inside: DNS, files, sockets, tools | A debugging shell has different PATH and tools than PID 1 |
| File system facts (`stat`, `mount`, `df`) | Permissions, ownership, mounts, free space | OverlayFS semantics differ from bind mounts and volumes |
| Network facts (`getent hosts`, `curl`, `ss`, MTU checks) | DNS answers, routing, proxy variables, path MTU | Proxies and service meshes rewrite traffic invisibly to the app |
| Time facts (`date -u`, timedatectl, skew checks) | Zone, sync state, skew between machines | Virtualized clocks and skipped NTP break assumptions silently |
| Resource facts (cgroup limits, `ulimit -a`, oom events) | Effective limits the process lives under | Host numbers differ from container cgroup numbers |
| Platform facts (arch, libc, kernel versions) | ARM vs x86, glibc vs musl divergences | "Same image" on different arch runs different paths |

### 8.3 Decision tree

```
START: same code + same input, different behavior in two environments
  |
  +-- Which divergence axis is cheapest to diff first?
        |
        +-- Configuration (env vars, config files, secrets)
        |     -> Step 1: diff runtime env on both sides.
        |
        +-- Image / dependency identity
        |     -> Step 2: compare digests, lockfiles, toolchains.
        |
        +-- File system (mounts, permissions, case, line endings)
        |     -> Step 3: stat the same path in both worlds.
        |
        +-- Network (DNS, localhost, proxy, MTU)
        |     -> Step 4: resolve and connect from inside both worlds.
        |
        +-- Time (timezone, skew, NTP, epoch math)
        |     -> Step 5: compare UTC clocks and zone settings.
        |
        +-- Resources (memory, CPU, ulimits, PID caps)
        |     -> Step 6: compare cgroup and ulimit facts.
        |
        +-- Data shape (table contents, fixture drift)
              -> Step 7: compare data shape, not just schema
                 (R-DBG-07). Then Section 9 for query behavior.
```

### 8.4 Investigation steps

1. Diff the runtime environment variable by variable (R-DBG-03).
   - Action: from inside each environment, dump the process's actual
     environment (`/proc/<pid>/environ` or `docker exec ... env`), normalize
     secrets to their lengths, and diff the two lists. Include PATH, HOME,
     LANG, TZ, and proxy variables; these differ silently and change behavior.
   - Verify: the diff list exists with every difference classified as
     expected, suspicious, or unknown. An "expected" difference that later
     gets implicated must be reclassified; a diff that shows no differences
     needs a config-file diff next (env vars are not the only config channel).

2. Prove image and dependency identity with digests.
   - Action: compare image digests (not tags), lockfile hashes, and printed
     toolchain versions from both environments' logs or banners.
   - Verify: both sides report the same digest and the same versions, or the
     difference is now named and is the prime suspect (Law 4). Tag-based
     comparisons do not count as verification; a tag can point to two
     different digests hours apart.

3. Compare file system facts at the exact paths the code touches.
   - Action: in both worlds run `stat`, `mount`, and permission checks on the
     same paths: working directory, upload directories, tmp dirs, and any
     mounted volume. Compare case sensitivity (`test.TMP` vs `test.tmp` on a
     case-insensitive mount), ownership, mode bits, and line endings of
     checked-in scripts and config files.
   - Verify: for each path the app reads or writes, you can state both sides'
     permissions, mount type, and case behavior, and the list contains no
     "assumed same" entries. A path that exists locally but is empty in the
     container is the classic bind-mount surprise; it must appear in the list.

4. Test the network path from inside each world.
   - Action: from inside each environment: resolve the same hostname
     (`getent hosts`), connect to the same endpoint, and record proxy
     variables and MTU for the route. Compare listening sockets (`ss -ltnp`)
     to verify which process actually owns the port.
   - Verify: both worlds resolve and connect to the same resolved addresses,
     or the divergence is named (split DNS, missing service name, proxy that
     only exists in one world). "localhost works here" is only evidence when
     the other side also runs on the same host; service names replace
     localhost in most container networks.

5. Compare time and zone settings, not just wall clocks.
   - Action: in both worlds record `date -u`, the local zone, NTP sync state,
     and skew between the two hosts; check any cron or scheduler's zone
     assumptions.
   - Verify: skew is quantified (sub-second, or the measured value), zones
     are stated, and every timestamped comparison in the case file uses UTC
     (R-DBG-13). A two-minute skew between replicas is enough to reorder
     events and fabricate causality in correlated logs.

6. Compare effective resource limits.
   - Action: read the cgroup memory and CPU limits, `ulimit -a` for the
     process user, and kernel oom/kill events for each world; compare PID and
     file-descriptor caps.
   - Verify: both sides' limits are recorded with numbers, and any
     difference is paired with a behavior hypothesis (for example, smaller
     heap limits changing GC behavior). A difference with no plausible
     behavioral link is still recorded; the link is often found later.

7. Compare data shape, not just schema (R-DBG-07).
   - Action: for the tables or datasets the feature touches, compare row
     counts, cardinalities of key columns, presence of edge-case values
     (empty, null, unicode, very long), and size distributions, masking
     identifying values.
   - Verify: the shape diff states at least one quantitative difference or a
     documented match. Production-shaped data reproduces defects that toy
     fixtures never show; a match on schema alone proves nothing about
     behavior.

8. Rebuild the production world locally as the final check.
   - Action: run the production image digest, with the production-shaped
     config from Step 1, the production-shaped data sample from Step 7, and
     equivalent resource limits from Step 6, locally.
   - Verify: the divergence reproduces locally in that rebuilt world. If it
     does not, the remaining axis is platform or network (Step 4 or arch),
     and the evidence queue is explicitly named. This is the environment
     version of the minimal reproduction (R-DBG-06).

### 8.5 Failure points

- `.env` files and secret stores differ per environment and are excluded from
  most diffs by tooling. The runtime `/proc/<pid>/environ` dump is the truth;
  the deploy manifest is a claim about the truth.
- Volume mounts mask image contents: a stale host directory hides what the
  image actually ships, making image upgrades look like no-ops. Check mounts
  before blaming the image.
- Docker Compose defaults (network names, restart policies, resource limits)
  are invisible in the running process; inspect the runtime, not the YAML.
- Shell debugging differs from process debugging: `docker exec bash` starts
  with a different environment, user, and working directory than PID 1. Use
  the same user and environment when comparing.
- Emulation layers (ARM images on x86 hosts, and vice versa) change timing
  and even feature flags in native libraries; verify architecture before
  declaring two worlds identical.
- OverlayFS copy-up semantics and inode behavior differ from bind mounts;
  file-watching code behaves differently across them (missed change events
  are a classic divergence).
- Timezones in cron schedules and "daily" jobs are per-container defaults
  (often UTC) versus developer hosts (often local); the schedule fires at a
  different absolute time, and rate windows shift silently.
- Comparing at different times or loads invalidates the diff: gather both
  sides' facts close together in time, under comparable load, and record the
  timestamps (Section 10 relies on this discipline).
- Health checks and startup probes run with different timeouts in each
  world; a service that "fails to start" in one environment may simply have
  a tighter probe budget. Compare probe settings alongside Step 1.

### 8.6 Handoff

Leave with: the divergence matrix (filled per Section 10's method), the named
axis and its proof, and the locally rebuilt world that reproduces (Step 8).
Handoffs: to Section 9 when the data shape axis is implicated; to Sections 3
or 4 to debug the process-level behavior inside the rebuilt world; to Section
7 when the divergence only manifests under production traffic; to the rule
catalog (R-DBG-03) to propose the pinning changes that prevent recurrence.

## 9. Database debugging workflows

### 9.1 Purpose

This workflow covers defects whose evidence lives in the database layer: queries
that became slow, statements that block each other, deadlocks, results that are
wrong because the data is not what the code assumes, connection exhaustion, and
replication lag. Enter this workflow when the evidence trail from Sections 3, 4,
or 7 points at a data hop, or when the symptom itself is at the data layer. The
database is often the most honest witness in the system: it records plans, waits,
and state precisely, if you ask it in its own language.

Covered failure classes:

- A query or endpoint regressed from milliseconds to seconds.
- Statements pile up on locks; latency spreads to unrelated endpoints.
- Deadlocks kill transactions intermittently.
- Results are wrong (counts, ordering, duplicated or missing rows).
- Connection pools drain; new connections time out.
- Replicas fall behind and reads observe stale data.

### 9.2 Evidence sources available in this environment

| Source | Question it answers | How it lies |
|--------|---------------------|-------------|
| `EXPLAIN` / `EXPLAIN ANALYZE` output | What plan the planner chose and what it cost | Without ANALYZE it is a promise, not a measurement; buffers need flags |
| Plan history (auto_explain, pg_stat_statements, sys schema) | When the plan changed and what regressed | Aggregates normalize queries; sampled statements miss outliers |
| Slow query log | Which statements exceed the threshold | Threshold hides fast-but-frequent offenders; totals mislead |
| Lock and wait data (`pg_locks`, `pg_stat_activity`, InnoDB status) | Who blocks whom right now | A snapshot misses transient waits; deadlocked pairs are already rolled back |
| Deadlock logs | The two statements and the resources involved | Log retention and verbosity settings decide whether the detail survives |
| Catalog statistics (`pg_stats`, table/index bloat, ANALYZE history) | What the planner believes about the data | Stale statistics produce confident wrong plans |
| Execution counters (index scans, seq scans, cache hit ratio) | Whether indexes are actually used | Ratios across different workloads mislead; resets erase history |
| Table data itself (counts, distributions, edge values) | Whether the state matches the code's assumption | Sampling without masking leaks data; shape differs from prod (R-DBG-07) |
| Connection pool metrics (active, idle, wait time) | Whether the pool is the bottleneck | Pool health hides statement-level problems behind queueing |
| Replication metrics (lag bytes, replay position) | How far behind reads are | Lag measured at the primary hides per-replica replay stalls |

### 9.3 Decision tree

```
START: the data layer is suspected or obviously wrong
  |
  +-- Is the symptom slowness?
        |
        +-- One statement is slow?
        |     +-- Step 1: capture EXPLAIN ANALYZE (R-DBG-15).
        |           +-- Plan uses seq scan / wrong index?
        |           |     +-- Step 2 (statistics and data shape).
        |           +-- Plan is fine but slow?
        |           |     +-- Step 3 (slow log triage: is it
        |           |         frequency, not depth?).
        |
        +-- Everything is slow?
              +-- Step 4 (who blocks whom: lock waits), then
              |   Step 7 (pool accounting).
              +-- Deadlocks in the log? -> Step 5.
              +-- Slow only on replicas? -> Step 8 (replication
                  lag and stale reads).
  |
  +-- Is the symptom wrong results?
        +-- Step 6 (query the state, not the assumption, R-DBG-17),
            then compare expectations row by row.
  |
  +-- Is the symptom exhaustion (connections, locks, disk)?
        +-- Step 7 (pool accounting) and Step 4 (waits),
            then find the holder of the resource.
```

### 9.4 Investigation steps

1. Capture the plan before optimizing anything (R-DBG-15).
   - Action: run the suspect statement with `EXPLAIN ANALYZE` (and buffer
     counts if available) on the environment that shows the defect, inside a
     read-only transaction where the statement allows it. Store the output
     with the statement text, the timestamp, and the data volume.
   - Verify: the captured plan shows estimated versus actual rows per node,
     and the costliest node is named. A plan captured without actual rows is
     a hypothesis; capture again with execution, or explain why you cannot.

2. Check what the planner believes against what is true.
   - Action: compare estimated versus actual row counts on each plan node;
     check when statistics were last collected and whether the table has
     changed mass since (bulk loads, deletes, bloat).
   - Verify: the misestimation is quantified (for example, "estimated 10,
     actual 2 million at the join node"). If estimates are accurate but the
     plan is slow, the defect is not statistics; move to Step 3 or Step 4.

3. Triage the slow log by total cost, not single-query duration.
   - Action: rank statements by total time (frequency times mean duration)
     and by p95 duration separately; the two rankings usually disagree, and
     the disagreement is the finding.
   - Verify: the top offender by total time is named with its call count.
     Fixing a 2-second query that runs once per hour rarely matters; a
     40-millisecond query running 500 times per second usually does.

4. Identify who blocks whom.
   - Action: capture the wait graph (locking statements, their PIDs, the
     blocked and waiting relationships, and what each is waiting for) during
     the congested window, several times if waits are transient.
   - Verify: the graph names a holder (statement, PID, duration) and the
     waiting queue length. A single snapshot that shows no waits when users
     report stalls means the capture missed the window; sample repeatedly.

5. Read deadlock logs pairwise.
   - Action: for each deadlock entry, extract both statements, both lock
     targets, and their order; look for the classic signature: the same two
     resources touched in opposite order.
   - Verify: you can reproduce the deadlock by running both transactions
     concurrently with the same ordering, or you can state why the recorded
     pair cannot be reproduced (timing, different data). Unreproduced
     deadlocks get instrumented, not guessed at.

6. Query the state, not the code's assumption (R-DBG-17).
   - Action: for wrong results, run the smallest queries that reveal the
     actual rows involved: counts with the same filters, distinct values of
     the join keys, boundary rows at the sort or window edges, and NULL or
     duplicated-key checks.
   - Verify: the difference between the returned result and the expected
     result is pinned to specific rows and a specific rule (a duplicate key,
     a NULL in a join column, a timezone-shifted timestamp). "The data looks
     weird" is not a verification; name the rows and the rule.

7. Account for connections and pools.
   - Action: chart pool state (active, idle, waiting) against the incident
     window; compare max-connection settings, pool sizes per instance, and
     statement timeouts; find who holds connections longest (idle in
     transaction is the usual suspect).
   - Verify: the exhaustion has a named holder pattern (for example, "80
     connections idle in transaction over 5 minutes from worker pool B").
     A pool that is merely busy is different from a pool that is leaked;
     the evidence distinguishes them.

8. Measure replication lag and stale reads.
   - Action: record lag from both the primary's and each replica's view;
     identify which read paths hit which replica; reproduce the stale-read
     symptom against a pinned replica.
   - Verify: the lag number, the replica, and the affected read path are
     named, and the symptom reproduces deterministically against that
     replica. Lag that exists at the primary but not the replica means the
     metric, not the data, is wrong.

9. Verify the fix with the same measurement (R-DBG-32, R-DBG-45).
   - Action: after any index, query, or isolation change, re-run the exact
     plan capture, wait graph, or repro from Steps 1-8 on the same data
     volume, and compare before and after numbers.
   - Verify: the before/after pair is recorded with matching data volume;
     the improvement is stated in the same units as the original defect.
     A fix validated only on toy data has not met the exit criterion
     (R-DBG-02 and R-DBG-49 together).

### 9.5 Failure points

- Plans differ by data volume. A plan captured on a 10,000-row test table
  says nothing about the production plan on 100 million rows; always capture
  where the defect lives (R-DBG-02).
- Prepared statements may switch between custom and generic plans; the plan
  you see interactively can differ from the plan the driver uses. Capture
  the plan with the same statement form the application sends.
- Cached plans survive DDL in some layers; an index added "but still slow"
  may simply not be visible to the already-compiled statement pool.
- Implicit casts and functions on indexed columns silently disable index
  use. The plan, not the schema, is the proof.
- MVCC bloat and long-running transactions inflate tables and plans without
  any query change; check the oldest running transaction when behavior
  drifts with no deploy.
- The slow log's threshold hides the hot-but-fast class; total time ranking
  (Step 3) is the antidote.
- Lock snapshots are point-in-time; transient waits vanish between polls.
  Sample repeatedly and keep the samples; a missed wait is not a refuted
  hypothesis.
- Masking failures: exporting "shaped" data without masking leaks personal
  data into evidence bundles; masking that changes shape invalidates the
  reproduction. Do both deliberately (R-DBG-07).

### 9.6 Handoff

Leave with: the captured plan or wait graph, the named holder or misestimation,
the before/after measurement pair, and the data-shape facts. Handoffs: back to
Sections 3 or 4 to fix the statement at the layer that owns it (R-DBG-43); to
Section 8 when the same query plans differently in two environments (data
shape axis); to Section 7 to verify under real load; to the rule catalog
(R-DBG-15, R-DBG-17) for the standing practices that prevent recurrence.

## 10. Cross-environment comparison method

### 10.1 Purpose and principle

Sections 2 through 9 each debug inside one environment. This closing section
debugs the difference between environments, which is often the defect itself:
the code is correct, the data is correct, and the world they run in differs.
The governing principle: when behavior differs between two environments, the
difference between those environments is a finite, enumerable set of facts.
Make the set explicit, measure each axis, and flip one axis at a time
(Law 3) until the defect moves. An unmeasured "works on my machine" is a
hypothesis with no falsification condition; a divergence matrix turns it into
a discriminating experiment (R-DBG-24).

This method applies whenever two of the earlier workflows meet: browser versus
service, local versus CI, staging versus production, container versus host,
this replica versus that replica.

### 10.2 The divergence axis inventory

Every pair of environments differs along a bounded set of axes. Enumerate them
before comparing; the inventory prevents the classic mistake of comparing only
the axis you already suspect.

| Axis | What to record on each side | Typical tell |
|------|------------------------------|--------------|
| Code identity | Commit, build ID, image digest | Builds minutes apart, different content |
| Dependency identity | Lockfile hash, resolved versions, native libs | Floating ranges resolved differently per env |
| Runtime | Interpreter or engine version, flags, VM options | Feature flags of the runtime itself differ |
| Configuration | Effective env vars, config files, secret presence | Present locally, absent or defaulted in prod |
| Data shape | Row counts, cardinalities, edge values, masking preserved | Toy fixtures hide data-dependent defects |
| File system | Mounts, case sensitivity, permissions, line endings, free space | Bind mounts and case-insensitive volumes |
| Network | DNS answers, proxy vars, MTU, egress rules, TLS interception | localhost vs service names; split DNS |
| Time | UTC offset, NTP sync, skew between machines | Cron zones; reordered events from skew |
| Resources | CPU shares, memory limits, ulimits, PID caps | Smaller limits change GC and timeouts |
| Load and timing | Request rate, concurrency, request ordering | Local single-user never hits races |
| Platform | Architecture, kernel, libc, OEM or vendor layer | ARM vs x86; glibc vs musl; OEM skins |
| Instrumentation | Log levels, sampling rates, profiler overhead | The instrument changes the behavior it measures |

### 10.3 Method: five steps

1. Name the two environments precisely.
   - Action: write down both environments with their full identity facts:
     image digests, commit hashes, host classes, timestamps of observation.
   - Verify: a third party could reconstruct both worlds from your naming
     alone. "Local" and "prod" are not names; they are rumors.

2. Fill the divergence matrix.
   - Action: for each axis in the inventory (Section 10.2), record both
     sides' facts, using the evidence sources of the relevant section
     (Section 8 for runtime config, Section 9 for data shape, and so on).
     Mark each row: same, different (with the values), or unknown.
   - Verify: no row is left marked unknown without a follow-up note saying
     which evidence source would resolve it and why it has not been run yet.
     A matrix with silent unknowns is where the defect hides.

3. Rank axes by likelihood times cheapness (R-DBG-22).
   - Action: order the "different" rows by how plausibly each axis explains
     the symptom and how cheaply it can be tested. One sentence per axis:
     "If this axis were the cause, we would observe X."
   - Verify: every ranked axis has a stated predicted observation (R-DBG-23)
     before any experiment runs. Predictions written after seeing results
     are not predictions.

4. Flip one axis at a time toward the failing environment.
   - Action: in the passing environment, import the failing side's value for
     the top-ranked axis only, re-run the scenario, and record the outcome.
     Move down the ranking (Law 3: one variable at a time).
   - Verify: each flip is logged with the axis, the old value, the new
     value, and the outcome. When the defect appears, the last flip plus the
     matrix row is the root-cause candidate with a causal story, not a
     correlation; state the mechanism before celebrating.

5. Confirm the mechanism by restoring the axis in reverse.
   - Action: with the defect reproduced, revert the implicated axis in the
     previously failing environment (or fix it forward) and confirm the
     defect disappears, then re-introduce and re-remove once more.
   - Verify: the defect toggles reproducibly with the single axis, and both
     toggles are documented artifacts (R-DBG-45). If it does not toggle
     cleanly, another axis is confounded with it; return to Step 2 and
     unconfound before claiming the root cause.

### 10.4 Worked example: a divergence matrix in practice

Symptom: an import job succeeds locally and times out in staging, same commit.

```
Axis            | Local                        | Staging                 | Status
----------------+------------------------------+-------------------------+-----------
Code identity   | commit 9f3c2e1, image a41bc  | same                    | same
Dependencies    | lock hash 88d2               | same                    | same
Configuration   | IMPORT_BATCH=500             | IMPORT_BATCH=unlimited  | DIFFERENT
Data shape      | 12,000 rows fixture          | 4,100,000 rows snapshot | DIFFERENT
Resources       | no memory limit              | 512 MiB container limit | DIFFERENT
Time            | UTC, NTP-synced              | UTC, NTP-synced         | same
Network         | direct to DB host            | via pooler proxy        | DIFFERENT
```

Ranking by likelihood times cheapness: batch configuration (cheap to flip,
plausibly changes memory and transaction duration), then data shape (expensive
to move but highly plausible), then resource limit (cheap, plausible with the
batch), then network path (cheap, least plausible for a timeout shape).

Flip 1: set IMPORT_BATCH=unlimited locally. Outcome: local run now slows and
memory-climbs the same way. The mechanism is stated: unbounded batches hold
one transaction open and buffer the whole result set, so the staging memory
limit and pooler idle timeout act on a transaction shape that never existed
locally. Reverse flip in staging (batch 500) ends the timeout. The matrix
plus the two flips is the case file; the fix lands as a bounded batch with a
regression test at production-shaped volume (R-DBG-02).

### 10.5 Statistical and timing hygiene for comparisons

- Compare like windows: same time-of-day shape, comparable load, and the
  same duration, or throughput differences will fabricate a divergence.
- Repeat discriminating runs: a single green-versus-red pair may be a coin
  flip; quantify with repeated runs (R-DBG-05, R-DBG-37) before believing.
- Record the instrument: sampling rates, profiler overhead, and log levels
  are themselves axes (Section 10.2, last row) and can produce the very
  divergence you are measuring.
- Normalize all timestamps to UTC with the zone stated (R-DBG-13); cross-
  environment correlations built on local times are fiction.
- Keep evidence pairs: store the green artifact next to the red artifact
  with the same name scheme and UTC stamps (R-DBG-20); a comparison without
  its retained artifacts cannot be re-examined.

### 10.6 Common comparison mistakes

- Comparing code identity by tag or branch name instead of digest or commit;
  two machines can build the "same" branch minutes apart from different
  dependency resolutions.
- Stopping at the first plausible axis and shipping a "fix" for it without
  the reverse flip; confounded axes make lucky fixes that regress later.
- Comparing under different loads and calling the difference a defect; load
  shape is an axis, and it must be matched or held as the variable.
- Letting the matrix rot: environments drift weekly. Re-verify the matrix
  rows implicated in a case file before reusing them in a new case.
- Treating "unknown" rows as "same" because filling them is tedious; the
  unknown row is statistically the most likely home of the answer.
- Comparing one environment's best day against another's worst hour; pick
  windows with matched external conditions (deploy freeze, traffic events).

### 10.7 Closing: how this document connects to the laws and rules

Every workflow above is an application of the same small set of laws. Law 1
(reproduce) is Section 5's scripted device interactions and Section 6's
quantified flake runs. Law 2 (evidence beats intuition) is every "Verify"
line: each step ends in an observable fact, not a feeling. Law 3 (one
variable at a time) is the throttling experiment in Section 2, the
concurrency ladder in Section 3, and the axis flips in Section 10. Law 4
(the most recent change is the prime suspect) is the green-to-red diff in
Section 6 and the trigger list in Section 7. Law 5's caution about
correlation lives in Section 7's confounded flags and deploys, and in
Section 10's reverse-flip requirement.

The rule catalog supplies the standing disciplines the workflows cite:
pinning (R-DBG-03), correlation IDs (R-DBG-11), evidence preservation
(R-DBG-14), plan capture (R-DBG-15), boundary logging (R-DBG-16), state over
assumptions (R-DBG-17), version-stamped artifacts (R-DBG-20), hypothesis
ranking (R-DBG-22), predicted observations (R-DBG-23), cheapest
discriminating tests (R-DBG-24), baselining (R-DBG-32), flagged
experimentation (R-DBG-33), and verification in the environment that showed
the bug (R-DBG-49).

The final discipline is the handoff sentence. Every section ends by asking
for one sentence: what the evidence says, which environment is implicated
next, and which stored artifact proves it. A debugging session that cannot
produce that sentence is not finished; it is paused. Write the sentence,
store the artifacts, and hand off.

### 10.8 Symptom-to-environment router

When a defect arrives with a story instead of a stack trace, route the story to
its first environment. The router below maps the most common entry symptoms to
the section to open first and the section most likely to inherit the case next.
Enter at the environment that observed the symptom; the cause usually lives one
hop away, and the handoff rules in each section tell you what to carry.

| Entry symptom | Open first | Likely handoff |
|---------------|------------|----------------|
| Blank page, console exception, wrong payload in the tab | Section 2 | Sections 3, 4, or 7 with the HAR attached |
| API latency climbs; CPU idle; logs quiet | Section 3 | Section 9 if the profile points at the data hop |
| Worker memory grows until the kernel intervenes | Section 3 or 4 | Section 8 if only one deployment diverges |
| 500s with Python tracebacks under specific inputs | Section 4 | Section 9 for data-state hypotheses |
| Crash or ANR on one device class only | Section 5 | Section 10 for the device matrix |
| Tests green locally, red on CI | Section 6 | Section 8 for the runner-image axis |
| Flaky step that reruns usually pass | Section 6 | Sections 3 or 4 for order/time dependence |
| Live error-rate spike after a deploy or flag flip | Section 7 | Sections 3 or 4 for the reproduction |
| Works locally, times out in staging | Section 8 | Section 10 for the divergence matrix |
| Query regressed; unrelated endpoints now slow too | Section 9 | Sections 3 or 4 for the owning layer |
| Reads return stale or inconsistent data | Section 9 | Section 7 if user-facing impact is live |
| One tenant or region affected, others fine | Section 7 | Sections 8 and 10 for the cohort axis |

### 10.9 Pairing playbook for common defect classes

Cross-environment comparison is most powerful when the right pair of
environments is compared. The pairs below recur across debugging work; for
each, the note describes what the pair discriminates and what artifact to
collect on both sides.

- Browser versus service: discriminates client-side from server-side causes.
  Collect the HAR from the browser side and the request-log line (same
  correlation ID) from the service side; the request bytes must match before
  either side can be blamed.
- Local versus CI: discriminates code defects from runner drift. Collect the
  failing step's raw log and the runner image digest from both worlds; run
  the same commit in the same image locally (Section 6, Step 6).
- Staging versus production: discriminates data-shape and load-shape defects.
  Collect masked data-shape facts (R-DBG-07) and the load curve for the
  same hour; never compare a staging afternoon against a production peak.
- Container versus host: discriminates image contents from host state.
  Collect `docker inspect` facts, mount tables, and cgroup limits from both
  sides (Section 8, Steps 1, 3, 6).
- Primary versus replica: discriminates write-path defects from replication
  lag. Collect lag from both vantage points and the read path's replica
  selection (Section 9, Step 8).
- Device versus emulator: discriminates hardware and power-policy effects
  from logic defects. Collect the same scripted interaction's logcat window
  on both, plus the device build fingerprint (Section 5, Steps 1 and 8).
- Canary versus stable cohort: discriminates release defects from systemic
  drift. Collect matched-window metric queries for both cohorts and their
  sizes (Section 7, Step 3).

### 10.10 The portable evidence bundle

Every handoff in this document assumes the evidence survives the trip. Assemble
bundles the same way every time, or the receiving environment's workflow starts
with archaeology instead of analysis.

- Identity block: UTC timestamp of capture, environment name, image digest or
  build ID, commit hash, and the operator who captured it (R-DBG-20).
- Symptom block: the observation that defines the defect, stated with numbers
  (rates, percentiles, counts), plus the window in UTC.
- Discriminating artifact: the single artifact that separates the leading
  hypotheses: HAR, flame graph, heap snapshot pair, wait graph, ANR trace,
  run log, or plan capture. Name it explicitly in the handoff sentence.
- Context artifacts: logs around the window (not just the error line), the
  configuration facts (R-DBG-03), and the data-shape facts (R-DBG-07),
  masked on export and noted as masked.
- Comparison baseline: the equivalent artifact from a healthy run or
  environment, captured with the same method (R-DBG-32). A discriminating
  artifact without its baseline twin is only half the evidence.
- Storage discipline: write bundles to persistent storage before any restart
  or redeploy; record the storage path in the incident or ticket record;
  retain per the team's incident policy, not per individual memory.

### 10.11 Final checklist before closing any cross-environment case

- [ ] The two environments are named by digest, commit, and host class, not
      by nickname alone.
- [ ] The divergence matrix is filled and no row is silently unknown.
- [ ] Each ranked axis has a written predicted observation (R-DBG-23).
- [ ] Axis flips were performed one at a time and logged with outcomes.
- [ ] The implicated axis toggles the defect in both directions (R-DBG-45).
- [ ] The mechanism, not just the correlation, is stated in one sentence.
- [ ] Evidence bundles (red and green) are stored with UTC stamps and
      version stamps (R-DBG-20, R-DBG-13).
- [ ] The fix was verified in the environment that showed the bug
      (R-DBG-49), or the open gap is written down with an owner.
- [ ] Negative results are recorded alongside the winning hypothesis
      (R-DBG-36).
- [ ] The workflows that misled you are noted as candidates for updates to
      this document (see 10.12).

### 10.12 Keeping the workflows honest

This document describes instruments and their failure modes; instruments and
their lies drift together with the platforms they observe. Treat the sections
as living checklists with the same discipline the rest of this skill applies
to evidence.

- When a workflow's step fails to verify in practice, record why in the
  section's failure points rather than silently improvising; the next reader
  inherits your shortcut otherwise.
- When a new evidence source appears in an environment (a new profiler, a
  new panel, a new platform event), add it to that section's evidence table
  with the question it answers and the way it lies.
- When an environment changes shape (a new deploy mechanism, a new device
  policy, a new vendor), re-verify the decision tree's routing against one
  recent real defect before trusting it again.
- Pair this file with the checklists in `../checklists/` for pre-incident
  preparation: the workflows assume the evidence sources exist; the
  checklists exist to guarantee that.


### 10.13 A second worked example: local versus CI on a flaky test

Symptom: an integration test passes locally on every run and fails on CI in
roughly three of ten runs, with no repository change in the window.

```
Axis            | Local                  | CI runner                 | Status
----------------+------------------------+---------------------------+----------
Code identity   | commit 41d9aa7         | same                      | same
Dependencies    | lock hash 5510         | same (cache hit verified) | same
Data shape      | container DB, 900 rows | same fixture              | same
Time            | warm machine, mid-day  | cold runner, burst start  | DIFFERENT
Load            | 1 test at a time       | 8 shards in parallel      | DIFFERENT
Network         | local bridge           | shared egress, slower DNS | DIFFERENT
Resources       | 8 CPUs, no cap         | 2 CPU shares              | DIFFERENT
```

Quantification first (R-DBG-05): 30 reruns on CI produce 9 failures, so the
rate is 30 percent and the defect is real, not noise. The matrix suggests
parallelism and CPU shares as the cheap, plausible axes.

Flip 1 (parallelism): run the suite on CI with shards disabled; 10 runs, zero
failures. Flip 2 (restored parallelism, serialization added around the shared
table): 10 runs, zero failures. The mechanism: two shards truncate and reseed
the same shared table concurrently; the assertion counts rows mid-reseed.
The reverse flip (re-enable the concurrent reseed) reproduces the failure at
will. The fix is fixture isolation per shard, verified by the before/after
run pair and by a production-scale check of the seeding logic (R-DBG-02).

### 10.14 Quick reference: first evidence command per environment

The table lists, for each environment, the single command or panel action
that most often produces the first useful fact. It is a starting point, not a
substitute for the full workflow.

| Environment | First evidence action |
|-------------|------------------------|
| Browser | Open DevTools Console with "preserve log", reproduce, export |
| Node.js service | Capture last log lines plus `process.memoryUsage()` before restart |
| Python service | `py-spy dump --pid 4242` on the live process, three samples |
| Android app | `adb logcat -c`, reproduce, `adb logcat -v threadtime -d` |
| CI pipeline | Expand all folds; find the first failing line in the raw log |
| Production | Export logs, metrics, and events for the window; no restarts |
| Docker divergence | `docker inspect` both worlds; diff env, mounts, limits |
| Database | `EXPLAIN ANALYZE` the suspect statement; store plan and timestamp |
| Cross-environment | Fill the divergence matrix; flip one axis at a time |

### 10.15 Glossary of evidence terms used across the workflows

The workflows share a vocabulary; the terms below are defined once so the
sections can reference them without re-explaining.

- Evidence bundle: the versioned collection of artifacts (logs, exports,
  snapshots, traces) captured for one defect in one environment, stored
  before any restart or rotation, per R-DBG-14 and R-DBG-20.
- Divergence matrix: the per-axis comparison table defined in 10.2 and 10.3,
  used whenever two environments disagree about the same code and input.
- Discriminating artifact: the single artifact whose presence or value
  separates two live hypotheses; the output of the cheapest discriminating
  test (R-DBG-24).
- Baseline twin: the equivalent artifact captured from a healthy run with
  the same method, required for every before/after claim (R-DBG-32).
- Handoff sentence: the one-sentence exit criterion of every section: what
  the evidence says, which environment is implicated next, and which stored
  artifact proves it.
- Volatile window: the time between defect observation and evidence
  collection, during which logs rotate, pods restart, and traces expire;
  the workflows are ordered to shrink it.
- Blast radius: the set of cohorts (version, region, shard, tenant, flag
  population) that show the defect, stated precisely (Section 7, Step 2).
- Holder: the process, transaction, thread, or lock that owns the resource
  everyone else is waiting on; found in Sections 5, 7, and 9.
- Trigger: the change (deploy, flag flip, config push, migration) that
  marked the onset of the defect; the top-ranked suspect per Law 4.
- Shape, masked: reproduction data that preserves sizes, distributions,
  encodings, and edge cases while removing identifying values (R-DBG-07).

A closing note on scope: this document deliberately does not teach the
general method; the laws do that. It teaches the local geography of evidence.
Carry both. The laws tell you why the matrix, the baseline, and the preserved
bundle are non-negotiable; the sections above tell you which panel, which
flag to the profiler, and which system table holds the next fact.

End of document.

