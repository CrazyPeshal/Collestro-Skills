# Debug Rule Catalog

Sixty numbered rules that operationalize the debugging laws in
`../laws/debugging-laws.md`. Each rule carries an RFC 2119 keyword (MUST,
SHOULD, MAY), a rationale, a verification method, a good example, a bad
example, and one edge case. Rules are grouped into six bands that follow the
debug workflow: reproduction, evidence collection, hypothesis design,
experimentation, root cause and fix, and regression testing with
documentation.

This catalog complements the playbooks in `../references/playbooks.md`: the
playbooks are recipes for four expensive bug classes (flaky tests, memory
leaks, race conditions, slow queries), while this catalog covers the general
debug workflow for any bug in any layer. The laws file explains why the rules
work; when a rule seems to fail in a concrete session, check the law it
operationalizes before amending the rule.

## Table of contents

- [1. How to use this catalog](#1-how-to-use-this-catalog)
- [2. Severity legend](#2-severity-legend)
- [3. Reproduction rules (R-DBG-01 to R-DBG-10)](#3-reproduction-rules-r-dbg-01-to-r-dbg-10)
- [4. Evidence collection rules (R-DBG-11 to R-DBG-20)](#4-evidence-collection-rules-r-dbg-11-to-r-dbg-20)
- [5. Hypothesis design rules (R-DBG-21 to R-DBG-30)](#5-hypothesis-design-rules-r-dbg-21-to-r-dbg-30)
- [6. Experimentation rules (R-DBG-31 to R-DBG-40)](#6-experimentation-rules-r-dbg-31-to-r-dbg-40)
- [7. Root cause and fix rules (R-DBG-41 to R-DBG-50)](#7-root-cause-and-fix-rules-r-dbg-41-to-r-dbg-50)
- [8. Regression testing and documentation rules (R-DBG-51 to R-DBG-60)](#8-regression-testing-and-documentation-rules-r-dbg-51-to-r-dbg-60)
- [9. Mapping rules to the debug workflow](#9-mapping-rules-to-the-debug-workflow)

## 1. How to use this catalog

Rules are indexed by phase, not by technology. When a session starts, identify
the current workflow step, load that band, and work its rules in order; the
rules inside a band are numbered in the order they normally apply. Agents
executing the skill SHOULD treat the current band as a checklist and report
which rules were followed, adapted, or skipped, with reasons. Engineers
SHOULD skim the band titles when time is short and return to full rule text
when a step stalls.

Keyword strength is normative, not decorative. A MUST rule that cannot be
followed is a finding to record, not an option to drop silently: note the
blocker in the ticket and continue with the closest safe alternative. The
verification method under each rule tells an auditor, human or agent, how to
check compliance from the outside, which is what distinguishes a rule from
advice.

Do not attempt to load all sixty rules at once; the catalog is a reference,
not a reading task. The mapping section at the end ties each workflow step to
its band and to the laws that justify the band, so a session can load one
band at a time and still stay consistent with the whole method.

## 2. Severity legend

The keywords follow RFC 2119 semantics, adapted to debugging sessions:

| Keyword | Meaning here | Typical violation cost |
| --- | --- | --- |
| MUST | Skipping it invalidates the step's output; record a blocker if blocked. | Verification impossible; evidence destroyed. |
| MUST NOT | The behavior is prohibited; there is no safe context for it. | Hidden causes; repeat incidents. |
| SHOULD | Follow by default; deviations need a stated reason in the log. | Slower sessions; weaker attribution. |
| MAY | Genuinely optional; choose when it adds information cheaply. | None; a missed opportunity at worst. |

A violated MUST is a finding for the postmortem, the same category as a
failed check. A violated SHOULD is a judgment call to review, not an error to
hide: the deviation and its reason belong in the session log either way.

## 3. Reproduction rules (R-DBG-01 to R-DBG-10)

Rules in this band run before any code, config, or data is modified. Their
shared law is law 1 (reproduce or it did not happen); their output is a
reproduction, a measured rate, or an instrumentation ticket with an owner.

### R-DBG-01 Record the reproduction before changing anything

**Statement.** The reproduction steps and their expected failure output MUST
be recorded in the ticket or debug log before any code, configuration, or
data is modified. A session that cannot state what "still broken" looks like
cannot later state what "fixed" means.

**Rationale.** The recorded reproduction is the session's contract: it
defines success, enables bisecting, and survives context loss between
shifts. Sessions without one drift toward speculative patching, and their
fixes are unverifiable by construction.

**Verification.** Open the ticket of any fix and check that a runnable or
stepwise reproduction with expected output exists and predates the first
diff.

**Good example.** Ticket body, written before the first commit:

```text
repro:    POST /v2/orders {"plan":"pro"} twice within 60s
expected: second POST returns 409 idempotency_conflict
observed: second POST returns 200, charge duplicated
env:      staging, build 2024.11.3-r2, 2 node pool
```

**Bad example.** Investigation starts in code with no record:

```text
fix commit b31f0 "guard double charge" -- repro steps recorded: nowhere
```

**Edge case.** The report arrives via chat or a call: recreate the steps in a
ticket first, because an unverifiable report cannot anchor a verification
later.

---

### R-DBG-02 Reproduce at production scale for performance defects

**Statement.** A performance defect MUST be reproduced against a
production-shaped dataset before any optimization, index, or capacity change
is proposed. Plans, cache behavior, and contention change with row counts.

**Rationale.** A hundred-row local table lies about latency in both
directions: it hides sequential scans and hides lock contention, and it makes
"optimized" unverifiable because the defect never appeared there.

**Verification.** The reproduction artifacts state row counts and data shape;
the plan or profile cited was captured at that scale.

**Good example.** Staging sized like production before profiling:

```text
staging dataset: orders 18.4M rows (masked copy, 2024-03-01 snapshot)
EXPLAIN (ANALYZE, BUFFERS): Seq Scan on orders.status, 4120ms
local 1.2k-row table: 3ms, different plan -- discarded as evidence
```

**Bad example.** Closing on the wrong scale:

```text
"query is fast locally (3ms), ticket closed as cannot reproduce"
```

**Edge case.** Production data cannot be copied: generate synthetic data with
matching distribution and cardinality, and record the generator and seed.

---

### R-DBG-03 Pin the environment before reproducing

**Statement.** A reproduction MUST state the artifact versions it ran
against: image digest, dependency lock, config hash, and schema version.
Unpinned reproductions are not transferable and prove nothing about the
system that failed.

**Rationale.** "Latest everything" changes under the investigation; the next
engineer then reproduces a different system and draws conclusions about the
wrong one, which is the quietest way to waste a day.

**Verification.** The reproduction log contains a digest or commit for every
moving layer cited in the report.

**Good example.** Reproduction preamble with pinned layers:

```text
image:  registry/app@sha256:5f1c...e2a
deps:   package-lock.json @ a09f12c
config: config-hash 7d21b0 (staging overlay)
schema: migration 0042 applied
```

**Bad example.** The unpinned anecdote:

```text
"ran it on my laptop, latest everything, it worked"
```

**Edge case.** Kubernetes sidecars and init containers also move; pin them or
record their versions alongside the main container.

---

### R-DBG-04 Freeze time and randomness for time-dependent defects

**Statement.** For defects involving schedules, TTLs, or ordering, the
reproduction SHOULD inject a clock and a fixed seed rather than sleeping or
waiting for wall-clock luck.

**Rationale.** Waiting couples the reproduction to the calendar and makes CI
flaky; injected time makes the trigger deterministic and runnable in seconds
at any hour, which keeps the red-then-green cycle honest.

**Verification.** The test that exercises the trigger contains no sleeps
longer than a retry backoff and passes when run at arbitrary times of day.

**Good example.** Deterministic trigger:

```text
clock.freeze("2024-03-10T01:30:00Z"); rng.seed(1234)
test: expire session TTL, assert refresh path -> deterministic pass
```

**Bad example.** Calendar roulette:

```text
time.sleep(3700)  // hope the hourly rollover hits during CI
```

**Edge case.** True wall-clock interactions such as certificate expiry: shrink
the real TTL in a test environment instead of freezing everything.

---

### R-DBG-05 Quantify intermittents before investigating

**Statement.** An intermittent defect MUST have a measured failure rate,
with run count, failure count, and window, recorded before hypothesis work
begins.

**Rationale.** The rate determines how many trials verify a fix and whether
an experiment is even observable; guessing the rate wastes experiments on
noise and makes "it failed again" meaningless as evidence.

**Verification.** The ticket contains numbers rather than the word "flaky"
alone.

**Good example.** Rate line at the top of the ticket:

```text
runs=2000 fail=14 (0.7%) window=72h job=ingest-nightly
```

**Bad example.** The rateless report:

```text
"it's flaky, sometimes fails"  -- no rate, no window, no count
```

**Edge case.** Rates that drift over time from leak growth or calendar
effects: record the rate per day and look at the trend, not the average.

---

### R-DBG-06 Shrink to the minimal reproducing case

**Statement.** Before deep investigation, the reproduction SHOULD be reduced
by removing steps, inputs, and configuration while the failure persists.

**Rationale.** A minimal case removes confounders, shortens every later
experiment, and often reveals the mechanism by showing which ingredients the
failure does not need.

**Verification.** The final reproduction is an order of magnitude smaller
than the report's scenario, or the ticket says why shrinking stopped.

**Good example.** The shrink log in the ticket:

```text
start: 41-step checkout flow, 3 services, 2 feature flags
end:   2 API calls + 1 fixture row; failure identical
```

**Bad example.** Evidence by volume:

```text
"attached the whole repo and the prod dump, good luck"
```

**Edge case.** The failure disappears during shrinking: that is evidence
about a required condition (law 13); note the removed step and restore it.

---

### R-DBG-07 Reproduce with real data shape, masked

**Statement.** Data-dependent defects SHOULD be reproduced against masked
real data or synthetic data that preserves shape, nulls, unicode, and extreme
values.

**Rationale.** Clean fixtures miss exactly the properties that trigger
defects: long strings, odd encodings, empty sets, duplicate keys, and
boundary dates survive sanitization and break production.

**Verification.** The reproduction data's provenance, masked dump or
generator, is recorded next to the reproduction.

**Good example.** Fixture with the trigger class present:

```text
fixture: masked dump, emails redacted, unicode preserved
         includes NULL middle_name rows (the trigger class)
```

**Bad example.** The ever-passing fixture:

```text
fixture: alice@test.dev / bob@test.dev, every field populated
```

**Edge case.** Legal limits forbid dumps: use a generator that preserves
distributions and record its seed with the ticket.

---

### R-DBG-08 Replay captured traffic for order- and load-dependent defects

**Statement.** When defect timing depends on request order, concurrency, or
volume, the team MAY record and replay real traffic against an isolated
environment.

**Rationale.** Synthetic loops hide the interleavings that real client
behavior produces; replay restores them without a debugger and often
reproduces in minutes what guessing could not reproduce in days.

**Verification.** The replay run's configuration, traffic source, window, and
mutation policy, is recorded with the results.

**Good example.** Replay against a disposable copy:

```text
replay: 20min of anonymized checkout traffic -> staging
result: 3 duplicate-charge events reproduced (0 in synthetic loop)
```

**Bad example.** The reassuring loop:

```text
"stress test with 500 identical requests passed, must be fixed"
```

**Edge case.** Replay mutates state: point it at a disposable database and
reset between runs.

---

### R-DBG-09 Check the oldest supported platform before ruling out compatibility

**Statement.** When a defect might be version-dependent, the team SHOULD
reproduce against the oldest supported platform version, not only the newest.

**Rationale.** Compatibility defects concentrate at the edges of the support
matrix; testing only current versions hides them, and testing only old ones
wastes the session on versions nobody ships.

**Verification.** The compatibility note lists which versions were tried and
what failed where.

**Good example.** The matrix row that found it:

```text
tried: node 20.11 (pass), node 18.19 (fail), node 16 EOL (out of scope)
```

**Bad example.** The untested assumption:

```text
"works on current LTS; closing"  (oldest supported: never tried)
```

**Edge case.** A platform past end of support: record the decision to drop it
rather than silently ignoring reports from it.

---

### R-DBG-10 Instrument and wait when reproduction is impossible

**Statement.** A defect that resists reproduction MUST receive an
instrumentation ticket with an owner and a review date, and the original
ticket stays open until evidence arrives or the deadline passes.

**Rationale.** "Cannot reproduce" is a state, not a verdict; instrumentation
converts the next natural occurrence into evidence instead of another
anecdote, and the open ticket keeps the cost visible.

**Verification.** The ticket links an instrumentation change and carries an
owner; no ticket closes as "works for me" without evidence.

**Good example.** The reproduction-debt ticket:

```text
ticket ING-2291: add structured log to checkout failure path
owner: @dana  review: 2024-04-01  state: open, awaiting occurrence
```

**Bad example.** The quiet close:

```text
ticket closed: "cannot reproduce, closing" (no instrumentation added)
```

**Edge case.** The reporter is unreachable: instrument anyway; the next
occurrence is the reporter.

---
## 4. Evidence collection rules (R-DBG-11 to R-DBG-20)

Rules in this band run before hypotheses are formed. Their shared laws are 2
(evidence beats intuition), 4 (recent change), and 14 (log-first); their
output is an artifact set with provenance, stored where review can find it.

### R-DBG-11 Attach a correlation ID before the deep dive

**Statement.** Before cross-service investigation, a correlation ID MUST be
propagated and used to join logs across the failing path.

**Rationale.** Joining by timestamp alone misleads across clock skew and
concurrency; the ID converts three separate log stores into one timeline and
makes the sequence of events checkable instead of remembered.

**Verification.** The timeline in the ticket cites request IDs, not just
timestamps.

**Good example.** One ID across three stores:

```text
gateway req_id=77c1 -> orders req_id=77c1 -> billing req_id=77c1
```

**Bad example.** Joining by hope:

```text
grep "error" three stores, eyeball timestamps, hope
```

**Edge case.** A legacy service without propagation: add propagation for the
investigation window and record the gap for permanent fix.

---

### R-DBG-12 Collect the change diff before forming hypotheses

**Statement.** The first evidence action MUST be capturing what changed: git
log, deploy records, config edits, and infrastructure events inside the
window.

**Rationale.** The change window is the shortest suspect list available
(law 4); hypotheses formed before reading it routinely duplicate work the
diff would have redirected in the first ten minutes.

**Verification.** The debug log shows the change capture as the first entry,
before the first hypothesis.

**Good example.** Change capture first:

```text
git log --since="48 hours ago" --oneline | head -40
deploys: 14:00 api, 15:20 worker   flags: none flipped
```

**Bad example.** The late diff:

```text
day 1: read code all day. day 2: someone mentions Thursday's config change
```

**Edge case.** Infrastructure drift lives outside git: query the config store
or IaC history as part of the capture.

---

### R-DBG-13 Normalize timestamps to UTC with the zone stated

**Statement.** All timestamps used in an investigation MUST be UTC, and any
conversion from local-time sources MUST be stated explicitly in the artifact.

**Rationale.** Mixed time zones fabricate phase agreement and hide real
coincidences; UTC is the only baseline across regions, and unstated
conversions are how false correlations survive review.

**Verification.** Every timeline entry in the ticket is UTC; conversions
carry the original local value in parentheses.

**Good example.** Conversion kept visible:

```text
14:02:11Z gateway 500 (orig 16:02:11 Europe/Berlin)
```

**Bad example.** The zoneless timeline:

```text
"error at 2pm, deploy at 9am" (time zones unstated)
```

**Edge case.** Daylight-saving transitions: double-check converted values
that land inside the switch hour.

---

### R-DBG-14 Preserve volatile state before any restart

**Statement.** When a process is failing, memory dumps, open file tables, and
current logs MUST be captured before the process is restarted.

**Rationale.** Restarts destroy the highest-value evidence: heap contents,
thread or goroutine states, and live connection tables cannot be recovered
afterwards, and the symptom often vanishes with them.

**Verification.** The incident timeline shows capture commands preceding the
restart command.

**Good example.** Dump, then restart:

```text
kubectl exec app -- gcore /tmp/dump.core   # then, and only then:
kubectl rollout restart deploy/app
```

**Bad example.** Evidence by deletion:

```text
"pod looked wedged, restarted it, came back fine, moved on"
```

**Edge case.** Memory pressure prevents dumping: dump to tmpfs or use the
coredump filter; if still impossible, record exactly what was lost.

---

### R-DBG-15 Capture the plan before optimizing a query

**Statement.** Before touching a slow query, its execution plan MUST be
captured with actual timings at production scale and saved as an artifact.

**Rationale.** The plan is the baseline every candidate change is judged
against; without it, "faster" is unmeasurable and the optimization is
unverifiable, which fails law 11 before the work even starts.

**Verification.** The ticket links the before-plan and the after-plan,
captured with the same settings and scale.

**Good example.** Plan saved before touching anything:

```text
EXPLAIN (ANALYZE, BUFFERS) SELECT ... -> Seq Scan, rows=18.4M, 4120ms
saved: /tickets/2291/plan-before.txt
```

**Bad example.** Optimization by vibes:

```text
"added an index, feels faster"  (no plan captured at all)
```

**Edge case.** Plans differ by data volume and statistics: capture at
production scale and after ANALYZE, or state why not.

---

### R-DBG-16 Log at boundaries with structured fields

**Statement.** Debug logging added during an investigation SHOULD be
structured, key-value or JSON, and placed at layer boundaries: ingress,
egress, queue handoff, and transaction commit.

**Rationale.** Boundary logs answer the two questions every investigation
asks, what arrived and what left, and they survive grep-based joins; prose
logs rot and cannot be queried.

**Verification.** Added log lines parse as structured records and include the
correlation ID and a duration field.

**Good example.** A structured egress line:

```text
log.info("egress", extra={"req_id": rid, "upstream": "billing",
          "status": 503, "duration_ms": 812})
```

**Bad example.** The unqueryable whisper:

```text
print("got error from downstream, retrying maybe?")
```

**Edge case.** Log volume cost: sample the success path, keep the failure
path at full fidelity.

---

### R-DBG-17 Query the database state, not the code's assumption of it

**Statement.** When data is implicated, the actual rows MUST be queried
directly; the application's model of the data is a hypothesis, not evidence.

**Rationale.** Migrations, drift, backfills, and concurrent writers mean the
database frequently differs from what the code expects; reading code before
data inverts evidence and hypothesis, the exact failure law 2 warns about.

**Verification.** The investigation includes at least one direct query whose
result is quoted in the ticket.

**Good example.** The query that found the stuck rows:

```text
SELECT status, count(*) FROM orders WHERE created > now() - interval '1 day'
  GROUP BY status;   -- found 3,412 rows stuck in 'pending'
```

**Bad example.** Reasoning from the model:

```text
"the service sets status to 'paid' here, so the rows must be 'paid'"
```

**Edge case.** Read replica lag: query the primary for truth, or record the
replica's lag alongside the result.

---

### R-DBG-18 Record the network path for connectivity defects

**Statement.** For timeout, reset, and reachability defects, a network
capture such as curl -v, a HAR file, or a packet capture MUST be saved from a
failing context.

**Rationale.** Connectivity symptoms collapse into several distinct causes,
DNS, TLS, proxy, MTU, and keepalive among them, that only a capture
separates; assumptions about "the network" waste hours on the wrong layer.

**Verification.** The ticket contains capture output distinguishing at least
DNS, connect, and TLS phases.

**Good example.** Phases separated, stall located:

```text
curl -v https://api.internal/health
* TLS handshake, 1411ms   * connect 3ms   * DNS 2ms
-> stall after handshake: server-side, not DNS
```

**Bad example.** The unmeasured shrug:

```text
"network seems fine from here"  (no capture, phases never separated)
```

**Edge case.** Intermittent connectivity: run the probe in a loop and save
failing iterations only, with timestamps.

---

### R-DBG-19 Check the machine before the code

**Statement.** For unexplained degradation or crashes, host-level state MUST
be checked first: disk, memory, file descriptors, load, and clock.

**Rationale.** Full disks, exhausted descriptors, clock skew, and memory
pressure produce symptoms that look exactly like application bugs; checking
them takes minutes and eliminates a large class of causes instantly.

**Verification.** The investigation log records host metrics with timestamps
near the failure window.

**Good example.** Two commands, one class eliminated:

```text
df -h /var/log -> 100% used
ulimit -n -> 1024 (app opens ~4k sockets under load)
```

**Bad example.** Profiling a doomed host:

```text
three days profiling application code on a disk-full host
```

**Edge case.** Containers mask host pressure: check the node's metrics, not
only the container's.

---

### R-DBG-20 Version-stamp every artifact

**Statement.** Every artifact attached to an investigation SHOULD carry the
build version and capture time, in its name or its content.

**Rationale.** Evidence without provenance decays into decoration; traces
from an older build are actively misleading, and log retention expires
quietly before review ever reads the file.

**Verification.** Artifact filenames include a build SHA or version and a UTC
timestamp.

**Good example.** Self-describing artifact:

```text
trace-a1f9-build2024.11.3-r2-20240302T0914Z.json
```

**Bad example.** The anonymous file:

```text
"the trace" (which build? which day? nobody can say)
```

**Edge case.** Retention expires before review: export the relevant slices
into the ticket.

---
## 5. Hypothesis design rules (R-DBG-21 to R-DBG-30)

Rules in this band govern the thinking between evidence and experiments.
Their shared laws are 2 (evidence beats intuition) and 10 (hunch budget);
their output is a ranked hypothesis list with predictions and refuters.

### R-DBG-21 List at least three hypotheses before experimenting

**Statement.** Before the first experiment, the team MUST write at least
three plausible hypotheses, each with a one-line mechanism.

**Rationale.** The first plausible story is usually wrong; forcing three
breaks premature commitment and makes the discriminating experiment
designable, because design needs alternatives to discriminate between.

**Verification.** The debug log shows a numbered hypothesis list with priors
before any change or probe.

**Good example.** Three stories, ranked:

```text
H1 pool exhaustion (p 0.5)  H2 upstream 503 (p 0.3)  H3 GC thrash (p 0.2)
```

**Bad example.** The single-theory session:

```text
"it's the database" (only hypothesis; experiments follow immediately)
```

**Edge case.** Only one mechanism is genuinely plausible: write the single
hypothesis plus its two strongest refuters instead.

---

### R-DBG-22 Rank hypotheses by likelihood times cheapness

**Statement.** Hypotheses SHOULD be ordered for testing by likelihood
multiplied by test cheapness, not by likelihood alone or by interest.

**Rationale.** Investigation value is information per minute; a cheap test on
a medium hypothesis often outranks an expensive test on the likeliest one,
because elimination is what narrows the session.

**Verification.** The hypothesis list shows a test order consistent with the
ranking, or states why it deviates.

**Good example.** Cheap eliminations first:

```text
order: H2 (30s log check) -> H1 (5m metric query) -> H3 (1h profile)
```

**Bad example.** Habit over ranking:

```text
"start with the profiler" (most expensive, done out of habit)
```

**Edge case.** The only discriminating test is expensive: justify the cost in
the log and split it into stages if possible.

---

### R-DBG-23 Every hypothesis states a predicted observation

**Statement.** Each hypothesis MUST be written with the observation that
would confirm it and the observation that would refute it.

**Rationale.** A hypothesis without distinct predictions is unfalsifiable and
cannot drive an experiment; writing predictions exposes vague hunches
immediately, before they cost a deploy.

**Verification.** Each hypothesis in the log has both a prediction and a
refuter before its first experiment.

**Good example.** Testable from the start:

```text
H1 pool exhaustion: predict connect-time spike, flat query time
   refuter: connect times flat during failures
```

**Bad example.** The unfalsifiable shrug:

```text
H1 "maybe the database is involved somehow"
```

**Edge case.** Two hypotheses with identical predictions: merge them or
redesign the experiment (rule R-DBG-39).

---

### R-DBG-24 Kill hypotheses with the cheapest discriminating test

**Statement.** When several hypotheses stand, the first experiment SHOULD be
the cheapest one whose outcome eliminates at least one of them.

**Rationale.** Elimination is faster than confirmation; a single log query
can remove two of three hypotheses and redirect the session in minutes,
while confirmation experiments multiply.

**Verification.** The experiment log records which hypotheses each step
eliminated.

**Good example.** Thirty seconds, one hypothesis gone:

```text
30s: grep upstream status in gateway log -> 0x 503
     eliminates H2; two remain
```

**Bad example.** The expensive non-discriminator:

```text
day-long staging deployment to test what one log query answers
```

**Edge case.** The cheapest test destroys evidence: preserve first (rule
R-DBG-14), then test.

---

### R-DBG-25 Prefer observation over intervention

**Statement.** While hypotheses stand, evidence SHOULD be gathered by
observation, meaning read-only queries, traces, and logs, rather than by
changing the system.

**Rationale.** Interventions destroy state, add variables, and produce
outcomes that are confessions of ignorance; observation is reversible by
definition and keeps the system available for the next probe.

**Verification.** The change log shows no mutation before the observation
entries that motivated it.

**Good example.** Read-only while deciding:

```text
read-only: SELECT pg_locks... ; trace inspection; no restarts
```

**Bad example.** Intervention as curiosity:

```text
"let's restart it and see if it happens again"
```

**Edge case.** Active mitigation is required by impact: intervene, but record
pre-state so observation can resume after.

---

### R-DBG-26 Write the falsification condition before running

**Statement.** Before each experiment runs, the log MUST contain the
condition under which the hypothesis is declared dead.

**Rationale.** Post-hoc reinterpretation is the default human failure mode
(law 2); a written refuter converts ambiguous outcomes into decisions instead
of debates that the loudest voice wins.

**Verification.** Each experiment entry is preceded by its refuter line.

**Good example.** Refuter on record:

```text
exp: purge CDN in staging
refuter: symptom persists after purge -> H4 dead
```

**Bad example.** Interpretation after the fact:

```text
"purged, feels a bit faster? keep H4 alive for now" (no refuter written)
```

**Edge case.** Genuine ambiguity: the outcome is "experiment inconclusive",
which sends the design back to rule R-DBG-39 rather than the hypothesis into
limbo.

---

### R-DBG-27 Check hypotheses against all known facts

**Statement.** A hypothesis that contradicts any established fact, timestamp,
log line, or metric, MUST be demoted or discarded, not held for convenience.

**Rationale.** Cherry-picked facts produce theories that survive one
experiment and fail in production; contradictions are the cheapest evidence
available and arrive free, before any experiment is run.

**Verification.** The debug log lists the facts each surviving hypothesis is
consistent with.

**Good example.** Contradiction respected:

```text
H3 dropped: requires failure before 14:00; logs show none before 14:01
```

**Bad example.** The exception that ate the theory:

```text
"except for that one log line, the theory holds" (kept anyway)
```

**Edge case.** Facts conflict with each other: resolve the evidence conflict
first (rule R-DBG-37); do not build on disputed ground.

---

### R-DBG-28 Argue against the favorite hypothesis

**Statement.** Before committing resources to the leading hypothesis, the
team SHOULD spend ten minutes arguing it is wrong and recording the strongest
counterarguments and their resolution.

**Rationale.** The leading hypothesis accumulates social momentum; a short
structured red-team catches the confirmations-only pattern that Wason
documented, before it costs a deploy and a rollback.

**Verification.** The ticket contains the counterargument list and the
responses to it.

**Good example.** Red-team with checks:

```text
red-team H1: what would make this NOT the pool?
  - connect times flat in 3 sampled failures -> checked, holds
  - error rate uncorrelated with pool metric -> checked, holds
```

**Bad example.** The confirmation spiral:

```text
H1 stated, H1 confirmed in chat, H1 shipped (no counter-test recorded)
```

**Edge case.** Severe time pressure: at minimum write the two strongest
refuters and check those only.

---

### R-DBG-29 A change that cannot fail is not a hypothesis

**Statement.** A proposed change MUST NOT be counted as testing a hypothesis
unless a failure outcome was defined in advance.

**Rationale.** "Added a try/catch, maybe it helps" is hardening, not
investigation; calling it a test manufactures false evidence and hides the
real cause behind a success that could not fail.

**Verification.** Every change labeled as an experiment has a pre-written
failure outcome in the log.

**Good example.** A real experiment:

```text
exp: raise pool max 50 -> 80
fail-if: connect-time p99 unchanged -> outcome: unchanged, H1 demoted
```

**Bad example.** Hardening dressed as diagnosis:

```text
"added retry wrapper, might fix it" (no prediction, logged as "tested")
```

**Edge case.** Genuine defensive hardening is fine; label it as hardening
with its own ticket, not as a diagnosis.

---

### R-DBG-30 Re-rank after every experiment

**Statement.** After each experiment, the hypothesis list SHOULD be re-ranked
with the new evidence, and the ranking SHOULD be written down.

**Rationale.** Undocumented re-ranking drifts toward the favorite hypothesis;
written priors keep the session honest and make the handover to the next
engineer, or the next agent step, loadable.

**Verification.** The debug log shows a ranking update after each
discriminating experiment.

**Good example.** Priors moving with evidence:

```text
after exp2: H1 0.5 -> 0.2 (connect times flat), H3 0.2 -> 0.6
```

**Bad example.** Ranking by volume:

```text
ranking never updated; session follows whoever spoke last
```

**Edge case.** Update only on discriminating evidence; redundant
confirmations deserve a note, not a rerank.

---
## 6. Experimentation rules (R-DBG-31 to R-DBG-40)

Rules in this band govern running experiments. Their shared laws are 3 (one
variable at a time), 10 (hunch budget), and 7 (Heisenbug); their output is an
experiment log where each entry has one change, one outcome, and one decision.

### R-DBG-31 One variable per experiment, logged

**Statement.** Each experiment MUST change exactly one candidate variable,
and the change MUST be written down before the outcome is observed.

**Rationale.** Bundled changes destroy attribution (law 3); the log entry
converts each experiment into a re-runnable fact rather than an anecdote, and
it is what makes reverting safe.

**Verification.** The experiment log has one change line and one outcome line
per experiment.

**Good example.** Clean experiment entries:

```text
exp3: change ci image 21.6 -> 20.11 (single change)
outcome: 0 failures / 20 runs
```

**Bad example.** The confounded bundle:

```text
"bumped deps, changed image, added retry; all green now"
```

**Edge case.** Inseparable pairs such as schema plus code: expose the seam
with expand-and-contract and a flag, and treat the flag flip as the variable.

---

### R-DBG-32 Baseline with the same method

**Statement.** Before-and-after comparisons MUST use the same measurement
method, tool, and window shape for both sides.

**Rationale.** Comparing a production percentile to a laptop microbenchmark
produces confident nonsense; identical methods are what make deltas
meaningful and what make a fix claim checkable in review.

**Verification.** Both sides of every cited delta state their measurement
method.

**Good example.** Like-for-like delta:

```text
before: p95 /trace endpoint, prod, 7d, same cohort mix: 840ms
after:  same query, same window shape: 610ms
```

**Bad example.** The fake 10x:

```text
before: prod p95 840ms; after: local benchmark 12ms -> "10x faster"
```

**Edge case.** No baseline exists because instrumentation was missing:
reconstruct one from logs and state the reconstruction error bars.

---

### R-DBG-33 Toggle experiments behind flags or config

**Statement.** Candidate fixes used as experiments SHOULD ship disabled
behind a flag so the flip is the experiment and rollback is instant.

**Rationale.** Deploy-per-experiment couples the variable to release
mechanics, slows iteration, and makes reverting a ceremony; flags isolate the
variable and bound the blast radius of a wrong guess.

**Verification.** Experimental changes carry flags, and the flag history is
in the ticket.

**Good example.** Flip, measure, decide:

```text
flag: checkout_new_serializer default off
flip in staging -> p95 861ms -> 84ms -> keep; flip in prod same day
```

**Bad example.** Deploy as experiment loop:

```text
four full deploys in one afternoon to try serializer variants
```

**Edge case.** Flags add states that outlive the experiment: remove the flag
once the decision is recorded.

---

### R-DBG-34 Timebox every experiment

**Statement.** Each experiment SHOULD have a declared timebox, and an
experiment that exceeds it MUST be stopped and redesigned or escalated.

**Rationale.** Experiments expand to fill available time exactly when they
are ambiguous (law 10); a box forces the redesign decision instead of another
"one more try" that produces the same ambiguity.

**Verification.** The experiment log shows declared timeboxes and their
actual durations.

**Good example.** Box respected:

```text
exp4 box: 45m. stopped at 45m, ambiguous -> redesigned (R-DBG-39)
```

**Bad example.** The forever experiment:

```text
"still running exp4" (day 2, no redesign, no escalation)
```

**Edge case.** Long-running soaks: split the box into scheduled checks rather
than one open-ended block.

---

### R-DBG-35 Never experiment directly on production users

**Statement.** Exploratory changes MUST NOT be exposed to production traffic
except through canary or shadow mechanisms designed for that purpose.

**Rationale.** Production is not a lab; uncontrolled experiments create
incidents, corrupt data, and destroy the evidence the investigation needs,
which is the exact outcome a debug session exists to prevent.

**Verification.** Every production-affecting change in the window maps to a
canary or shadow config, or to an approved mitigation.

**Good example.** Shadow before switch:

```text
experiment: shadow traffic to twin service; compare, then decide
```

**Bad example.** Users as test subjects:

```text
"flipped cache TTL in prod to see if that's it" (users now in the lab)
```

**Edge case.** The bug only manifests under real load: use canary with a tiny
cohort, instant rollback, and cohort labels for reading results.

---

### R-DBG-36 Record negative results

**Statement.** Every experiment that kills a hypothesis MUST have its result
recorded, including the refuting evidence, even when the session continues
elsewhere.

**Rationale.** Unrecorded eliminations get re-tested by the next person, or
by you next week; negative results are the cheapest knowledge the session
produces and the most likely to be lost.

**Verification.** The debug log lists killed hypotheses with their refuters,
and later entries do not re-test them.

**Good example.** The kill stays dead:

```text
killed: H4 CDN cache (purge + bypass, symptom persisted, 2024-03-02)
```

**Bad example.** The repeated funeral:

```text
week 2: new engineer spends a day testing the CDN theory again
```

**Edge case.** Evidence changed since the kill, such as a new deploy:
re-testing is legitimate; cite the new evidence.

---

### R-DBG-37 Repeat surprising measurements

**Statement.** A measurement that contradicts expectations or prior evidence
SHOULD be repeated with the same method and, when possible, a different
method before it becomes the basis of a decision.

**Rationale.** Single surprising datapoints are usually artifacts: sampling
quirks, clock skew, one-off GC pauses, or a mis-set filter. Repetition
separates signal from coincidence before the session bets on it.

**Verification.** Surprising values cited in decisions show at least two
consistent captures.

**Good example.** Surprise verified:

```text
anomaly: latency 3s at 09:41; re-measured 3x -> 2.9-3.1s; confirmed
cross-check with second probe -> same -> real signal
```

**Bad example.** Anecdote as baseline:

```text
"once I saw it take 3 seconds, that's the bug" (never re-measured)
```

**Edge case.** The event is unrepeatable by nature: record the context and
look for the class, not the instance.

---

### R-DBG-38 Compare failing runs against passing runs

**Statement.** When a defect is intermittent, the investigation SHOULD diff a
failing run against a passing run matched on workload, rather than examining
the failure alone.

**Rationale.** The matched pair isolates what differs; memory-based
comparison ("it usually works") conflates environment drift with the
mechanism and hides the condition pair law 13 describes.

**Verification.** The ticket contains a side-by-side of at least one failing
and one passing run with matched conditions.

**Good example.** The pair that found the condition:

```text
fail run: retry=1 ttl_remaining=0s lease_epoch=41
pass run: retry=0 ttl_remaining=45s lease_epoch=41
delta: ttl expired at write time -> condition B found
```

**Bad example.** The unanchored feeling:

```text
"the failing trace looks weird" (compared to what?)
```

**Edge case.** No naturally matched pair exists: force one by re-running the
same scenario until both outcomes occur, saving both.

---

### R-DBG-39 Redesign ambiguous experiments

**Statement.** An experiment whose outcome cannot distinguish the hypotheses
MUST be treated as a failed design; the team MUST redesign it rather than
re-reading the same output more carefully.

**Rationale.** Ambiguity lives in the design, not in the reading; squinting
harder at ambiguous data converts noise into confidence, which is the exact
failure law 2 warns about.

**Verification.** Each "inconclusive" outcome in the log is followed by a
redesign entry, not a repeat of the same experiment.

**Good example.** Redesign to discriminate:

```text
exp4 inconclusive: both H1/H3 predict flat connect time
redesign: instrument per-connection acquire wait -> distinguishes
```

**Bad example.** Squinting seven times:

```text
exp4 rerun x7, staring at the same graph harder each time
```

**Edge case.** The hypotheses genuinely cannot be distinguished by any
available observation: say so, and choose an action by risk, not by pretend
evidence.

---

### R-DBG-40 Stop collecting when evidence converges

**Statement.** When independent artifacts agree on the cause, the
investigation SHOULD move to the fix instead of accumulating confirmations.

**Rationale.** Additional confirmations add little information and cost
incident minutes; convergence from independent methods, log, metric, and
forced reproduction, is the practical threshold for action.

**Verification.** The ticket shows at least two independent artifact classes
supporting the cause before fix work starts.

**Good example.** Converged, acting:

```text
log timeline + forced repro + metric signature all agree -> fix now
```

**Bad example.** The testimonial collection:

```text
ninth confirmation collected while the incident clock runs
```

**Edge case.** The fix is irreversible or data-destructive: one more
independent check is justified before acting.

---
## 7. Root cause and fix rules (R-DBG-41 to R-DBG-50)

Rules in this band govern the analysis and the change. Their shared laws are
8 (fix the cause, not the symptom), 15 (root cause recursivity), and 11 (the
cannikin law); their output is a stated cause with evidence and a fix that
fails the old reproduction.

### R-DBG-41 Separate trigger, cause, and contributing conditions

**Statement.** The final analysis MUST state the trigger (the event that lit
the failure), the mechanism (the defect that made it possible), and the
contributing conditions (what let it matter).

**Rationale.** Collapsing the three into one sentence, "the deploy caused the
outage", blocks correct fixes: reverting the trigger without fixing the
mechanism guarantees recurrence, and fixing the mechanism without the
contributing conditions leaves the blast radius.

**Verification.** The ticket's cause section names all three, each with
evidence.

**Good example.** Three-part cause:

```text
trigger: 14:00 deploy switched cache key
mechanism: key builder not covered by any test
contributing: no canary on cache hit-rate metric
```

**Bad example.** The one-sentence dead end:

```text
cause: "the deploy" (single sentence, nothing fixable beyond revert)
```

**Edge case.** Multiple triggers exist for one mechanism: list the class of
triggers instead of enumerating endlessly.

---

### R-DBG-42 Continue the why-chain until the answer is actionable

**Statement.** Root-cause analysis MUST continue asking why until the answer
names something the team can change; it MUST NOT stop at a person's name or
at "the system is complex".

**Rationale.** Stopping early fixes triggers (law 8); stopping at humans
produces blame without change (law 15); the actionable test is the only
stopping rule that reliably produces corrective action with an owner.

**Verification.** The why-chain's last line names an artifact a team can
change, and actions carry owners and dates.

**Good example.** Chain stops where action lives:

```text
why4: no pairing rule in runbook -> why5: no CI check
stop: actionable -> CI pairing check, owner, date
```

**Bad example.** Chain ends at a person:

```text
why1: deploy failed -> why2: dev forgot -> (chain ends at a person)
```

**Edge case.** The actionable answer belongs to another team: escalate the
action with evidence rather than inventing a local placebo.

---

### R-DBG-43 Fix at the layer that owns the invariant

**Statement.** The fix MUST be placed in the layer responsible for enforcing
the broken invariant, not at the layer where the symptom is loudest.

**Rationale.** Invariants enforced at their owner's layer hold against every
path, including future ones; patches at symptom layers protect one path and
rot as the code evolves until someone removes them as noise.

**Verification.** The fix's PR states which invariant it enforces and why
that layer owns it.

**Good example.** Invariant moved to its owner:

```text
invariant: order charged at most once
fix: unique constraint on (idem_key) in DB + upsert
```

**Bad example.** The bypassable check:

```text
fix: application-level check "if seen_recently skip" (races bypass it)
```

**Edge case.** The owning layer cannot change, vendor or legacy: enforce at
the nearest capable layer and document the delegation.

---

### R-DBG-44 Prefer constraints and deletions over compensating patches

**Statement.** When choosing a fix shape, the team SHOULD prefer adding a
constraint or deleting the faulty path over adding compensating code.

**Rationale.** Constraints make the failure mode unrepresentable and
self-documenting; compensating code adds a second behavior that must itself
be correct and tested forever, doubling the surface that can fail.

**Verification.** The fix discussion records at least the considered
constraint or deletion alternative and why it was taken or rejected.

**Good example.** Failure made unrepresentable:

```text
fix chosen: DELETE dead retry path; ADD NOT NULL on applied_at
```

**Bad example.** The patch museum:

```text
fix chosen: new flag + branch + fallback + comment "should not happen"
```

**Edge case.** Constraints too strict for legacy rows: stage them, backfill
first and enforce second, instead of abandoning the constraint.

---

### R-DBG-45 The fix must fail the old reproduction

**Statement.** A fix MUST be validated against the original reproduction: it
must fail before the fix and pass after, with no other changes.

**Rationale.** Fixes validated only against new tests prove only that new
tests pass; the original reproduction is the definition of the bug, and
skipping it fails laws 1 and 11 at once.

**Verification.** The ticket records the red run and the green run of the
original reproduction.

**Good example.** Red and green on record:

```text
repro (before fix): duplicate charge reproduced 187/200
repro (after fix):  0/200, same script, same data
```

**Bad example.** New tests only:

```text
"new unit tests pass; the original scenario was never replayed"
```

**Edge case.** The reproduction needs an environment that no longer exists:
verify the closest proxy and record exactly what was and was not verified.

---

### R-DBG-46 One fix per change

**Statement.** A fix change MUST contain the fix and its test; unrelated
refactoring, upgrades, and cleanup MUST NOT ride in the same change.

**Rationale.** Bundling destroys verification and revertability: if the
bundle misbehaves, every element is suspect, and the revert takes the fix
down with the noise, re-opening the original defect.

**Verification.** The fix PR's diff touches only the mechanism, its test, and
required registration.

**Good example.** Two files, one purpose:

```text
PR 8812: registry eviction fix + regression test (2 files)
```

**Bad example.** The ride-along commit:

```text
PR 8812: fix + dependency upgrades + eslint config + README (14 files)
```

**Edge case.** A pure revert bundled with the fix: label the revert clearly
as restoration, separate from the new fix.

---

### R-DBG-47 Roll back first when the trigger is a deploy

**Statement.** When the failure window coincides with a deploy, the default
action MUST be to roll back or disable the release path first, then fix
forward.

**Rationale.** User impact accumulates during debugging; rollback buys time
at known risk, while debugging in production trades user minutes for engineer
comfort, which is the wrong exchange rate.

**Verification.** For deploy-triggered incidents, the timeline shows rollback
or a documented refusal before cause-hunting.

**Good example.** Revert, then think:

```text
14:07 rollback v2.31.0 (error rate normal at 14:12)
14:15+ cause hunt with users unaffected
```

**Bad example.** Debugging through the outage:

```text
3 hours debugging in production while error rate holds
```

**Edge case.** Rollback unsafe because of forward-only schema or data written
by new code: document why, disable the new path by flag, and fix forward.

---

### R-DBG-48 Dry-run and count before data fixes

**Statement.** Data-modifying fixes MUST be validated with a dry run that
reports affected row counts, and MUST run inside a transaction with a bounded
scope.

**Rationale.** Data fixes are the only changes that can be silently wrong at
scale; a count mismatch found in a dry run is free, while found after the run
it is a second incident with fewer options.

**Verification.** The change log includes the dry-run output with counts
before the real run.

**Good example.** Counted, batched, matched:

```text
dry run: UPDATE ... WHERE status='pending' RETURNING id -> 3,412 rows
real run: transaction, batch 1000, counts match dry run
```

**Bad example.** The blind UPDATE:

```text
"ran the fix script on prod" (no count, no transaction, no backup)
```

**Edge case.** Huge affected sets: batch with progress logging and a stop
condition.

---

### R-DBG-49 Verify in the environment that showed the bug

**Statement.** Verification MUST run in the environment class where the
failure occurred, staging for staging bugs and canary for production bugs,
not only on a developer machine.

**Rationale.** Environment-specific defects in config, scale, network, and
data pass locally by construction; local verification is evidence about the
wrong system and hides the failure class the bug belongs to.

**Verification.** The ticket's verification section names the environment and
reproduces the original conditions there.

**Good example.** Verified where it broke:

```text
verify: staging with prod-shaped dataset (18.4M rows) -> plan uses index
```

**Bad example.** The laptop verdict:

```text
"fixed on my machine, shipping" (bug was scale-dependent)
```

**Edge case.** The failing environment is unreproducible, such as a specific
tenant: verify via the closest cohort in canary and label the gap.

---

### R-DBG-50 Do not ship symptom masks as final fixes

**Statement.** A change that hides the symptom without addressing the
mechanism MUST NOT be recorded as the fix; it MAY ship as mitigation with a
linked follow-up ticket that carries an owner and a date.

**Rationale.** Masks reduce rate and visibility at once, which hides both the
bug and the follow-up; the tracking link is what keeps the mechanism from
being forgotten (law 8) when the noise goes quiet.

**Verification.** Every mitigation in the incident record links a follow-up
with an owner and date; no ticket closes on a mask alone.

**Good example.** Mitigation with a leash:

```text
mitigation: retry wrapper (shipped) -> follow-up ING-2302, owner, date
```

**Bad example.** The closed mask:

```text
"fixed: added retries" (ticket closed; mechanism never named)
```

**Edge case.** The mask is the correct design, such as an idempotent retry
for a legitimately flaky dependency: document why, add the monitor, and
close with that reasoning.

---
## 8. Regression testing and documentation rules (R-DBG-51 to R-DBG-60)

Rules in this band govern the close-out. Their shared laws are 9 (every bug
is a missing test), 11 (the cannikin law), and 15 (root cause recursivity);
their output is a guard that fails on the old code and a note the next
engineer can use instead of repeating the investigation.

### R-DBG-51 Every fix ships with a regression test that failed before it

**Statement.** Each fixed defect MUST add a test that fails on the pre-fix
code and passes on the post-fix code.

**Rationale.** The red-then-green cycle is the only proof the test tests the
fix; a test written after may pass on both and protect nothing, which is the
most common way suites pretend to have coverage they lack.

**Verification.** The PR shows the test failing in CI or locally before the
fix commit and passing after.

**Good example.** Two commits, provable guard:

```text
commit 1 (test only): CI red on expected failure
commit 2 (fix):       CI green; test stays
```

**Bad example.** The always-green guardian:

```text
test written after the fix; passed immediately; "protects" nothing
```

**Edge case.** The defect is not testable in unit terms, infra or config: the
equivalent guard is a CI check, lint, or startup assertion, linked from the
ticket.

---

### R-DBG-52 The regression test targets the failure mode, not the code path

**Statement.** Regression tests SHOULD assert the user-visible failure mode
at the most stable interface available, rather than white-box assertions on
the patched line.

**Rationale.** Failure-mode tests survive refactors and catch the defect
through new paths; line-targeted tests break on legitimate changes and miss
recurrence elsewhere, becoming maintenance noise instead of guards.

**Verification.** The test's assertions reference behavior such as output,
state, or status, not internals the fix happened to touch.

**Good example.** Assertion at the API boundary:

```text
test: replay retry-after-reset scenario; expect exactly one charge
      (API level; survives serializer rewrites)
```

**Bad example.** The brittle introspection:

```text
test: expect registry._entries.size === 0 (breaks on any refactor)
```

**Edge case.** The failure mode is only observable internally: assert at the
nearest stable boundary and document the limitation.

---

### R-DBG-53 Add a signature alert for previously silent failures

**Statement.** If the defect produced no alert before it was reported by
users, an alert on its signature SHOULD be added as part of the fix.

**Rationale.** A bug that users detect first will repeat that way; the
signature alert converts the next occurrence from a support ticket into a
page with context, hours earlier and with better data.

**Verification.** The fix PR or a linked change adds or updates an alert
referencing the failure signature.

**Good example.** The silent failure gets a voice:

```text
alert: duplicate_charge_events > 0 in 5m -> page oncall
```

**Bad example.** Vigilance by optimism:

```text
"we'll notice if it happens again" (nothing added; it will)
```

**Edge case.** Alert noise risk: use the specific signature with a threshold,
and link the runbook entry from the alert.

---

### R-DBG-54 Quarantined flaky tests get an owner and a deadline

**Statement.** A test quarantined for flakiness MUST carry an owner and a
resolution date; silent skips MUST NOT accumulate in the suite.

**Rationale.** Quarantine without ownership is how suites rot; each silently
skipped test is a blind spot someone decided to keep, and the flaky-test
playbook's guard exists precisely to stop this.

**Verification.** The quarantine list shows owner and date per entry; entries
older than two sprints are escalated.

**Good example.** Quarantine with a leash:

```text
quarantine: test_billing_race @dana due 2024-04-15 (ING-2305)
```

**Bad example.** The anonymous skip:

```text
@pytest.mark.skip("flaky")  # no owner, no ticket, no date
```

**Edge case.** A test flaky because the product is genuinely racy: fix the
product behavior instead of quarantining forever.

---

### R-DBG-55 Document symptom, trigger, cause, fix, and prevention

**Statement.** Every investigation MUST end with a short note containing the
symptom, the trigger, the mechanism, the fix, and the prevention, each in one
to three sentences.

**Rationale.** The note is what the next engineer reads instead of repeating
the investigation; five fields are enough to transfer the lesson, and
brevity is what keeps notes written at all under real deadlines.

**Verification.** The ticket's final comment contains all five fields, no
field empty.

**Good example.** Five fields, thirty seconds to read:

```text
symptom: duplicate charges, 1/5000
trigger: client retry after slow response
mechanism: idempotency TTL shorter than worst-case latency
fix: TTL 72h + persisted key store
prevention: contract test on TTL vs p99 latency
```

**Bad example.** The closed void:

```text
"fixed idempotency stuff" (documented by no one, for no one)
```

**Edge case.** Minor bugs get one-paragraph notes; the fields can be inline
as long as all five exist.

---

### R-DBG-56 Link the incident, PR, and test from the note

**Statement.** The investigation note SHOULD link the incident record, the
fix PR, and the regression test, so the chain from report to guard is one
click.

**Rationale.** Unlinked artifacts orphan each other: the postmortem loses the
fix, the PR loses the context, and the next search starts from scratch at
the exact moment speed matters most.

**Verification.** The note contains working links to all three artifacts.

**Good example.** One line, three hops:

```text
incident: INC-118 | fix: PR 8812 | test: test_replay_idem_key
```

**Bad example.** The dangling reference:

```text
"see the ticket" (which one? linked from where?)
```

**Edge case.** Cross-team work: link the external tracker too, so either
team's search lands.

---

### R-DBG-57 Feed the failure case library

**Statement.** A novel failure mode MAY be added to the team's failure case
library or error catalog with symptom, cause, detection signal, and
prevention.

**Rationale.** The library compounds: a case recorded today is a recognition
shortcut for the next incident, and review sessions teach better with real
cases than with abstractions nobody has lived through.

**Verification.** New entries appear in the library with the four fields;
duplicates link to existing cases instead.

**Good example.** A case future-you will thank you for:

```text
new case: "stale idempotency key after connection reset"
          detection: retry count > 1 with same key in logs
```

**Bad example.** The unrecorded lesson:

```text
nothing recorded; the same investigation repeats next quarter
```

**Edge case.** Too niche to generalize: record it in the team wiki section
anyway; niche cases cluster.

---

### R-DBG-58 Convert lessons into system changes

**Statement.** At least one prevention action per significant defect SHOULD
be a system change, such as a lint rule, CI check, default, or runbook step,
not advice to be careful.

**Rationale.** Advice decays with staff turnover; system changes enforce the
lesson against every future change, including those by people who never read
the postmortem (law 15's endpoint).

**Verification.** The prevention section lists at least one enforced
artifact or explains why none was feasible.

**Good example.** The lesson, enforced:

```text
prevention: CI check rejects deploy pairing without migration step
```

**Bad example.** The decaying plea:

```text
prevention: "team will be more careful with migrations"
```

**Edge case.** No automatable guard exists: write the runbook step with a
checklist item and schedule its review.

---

### R-DBG-59 Close the loop with the reporter

**Statement.** When the reporter of a defect is a user or a support contact,
the fix MUST be confirmed back to them with a statement of what changed and,
where possible, evidence.

**Rationale.** Confirmation is both courtesy and verification: reporters
often re-test their exact scenario and answer questions the team did not
think to ask, which is cheap extra verification of law 11.

**Verification.** The ticket shows a reporter-facing update after
verification, and their confirmation or a note that they were unreachable.

**Good example.** The loop, closed:

```text
"fixed in 2024.11.4; your duplicate-charge scenario now returns 409"
reply: "confirmed, tested the same flow"
```

**Bad example.** The bot closure:

```text
ticket auto-closed by bot; reporter learns nothing
```

**Edge case.** Reporter unreachable: record the verification evidence in the
ticket so the loop is documented even without their reply.

---

### R-DBG-60 Review the investigation, not just the fix

**Statement.** After closure, the team SHOULD review the session against the
rules and laws: which were skipped, which would have shortened the path, and
what to change next time.

**Rationale.** The fix prevents the bug; the review prevents the wasted path
that found it. Without review, sessions repeat their inefficiencies for
years and the catalog never learns from the field.

**Verification.** Reviews reference specific rules with skip reasons, and
produce at most three catalog or checklist amendments.

**Good example.** Session turned into amendments:

```text
review: R-DBG-14 nearly violated (restart before dump) -> added to
        on-call checklist; laws 6, 10 shortened next session
```

**Bad example.** The skipped retro:

```text
"retro skipped, everyone busy" (same detours next incident)
```

**Edge case.** Review fatigue: review only sessions above a cost threshold,
and cap actions at three.

---
## 9. Mapping rules to the debug workflow

The collestor-debug workflow has nine steps: reproduce, collect evidence, form
hypotheses, design the cheapest experiment, change one variable at a time,
find the cause, fix the cause, verify in the real environment, and document.
Each step draws from one band of this catalog, so a session can load only the
band it needs and still stay consistent with the whole method.

| Workflow step | Rule band | Laws most relevant | Load when |
| --- | --- | --- | --- |
| 1. Reproduce | R-DBG-01 to 10 | 1, 13, 14 | before touching code |
| 2. Collect evidence | R-DBG-11 to 20 | 2, 4, 6, 14 | before hypotheses |
| 3. Form hypotheses | R-DBG-21 to 30 | 2, 10, 13 | before experiments |
| 4. Design experiments | R-DBG-24, 26, 31 | 3, 10 | before running |
| 5. Change one variable | R-DBG-31 to 40 | 3, 7, 12 | during experiments |
| 6. Find the cause | R-DBG-41 to 45 | 5, 6, 15 | after evidence converges |
| 7. Fix the cause | R-DBG-46 to 50 | 8, 9 | once cause is actionable |
| 8. Verify | R-DBG-49, 51 to 54 | 11, 13 | before closing |
| 9. Document | R-DBG-55 to 60 | 15 | after verification |

The overlap is deliberate: steps 4 and 5 share band 6, and step 8 borrows
R-DBG-49 from band 7, because verification is a cause-side obligation as much
as a close-out one.

### Three canonical routes

Most sessions follow one of three routes. Each route lists the rules in the
order they typically fire; the lists are starting points, not scripts, and a
route ends whenever the evidence converges early.

**Route A: deterministic bug.** The failure is consistent and the steps are
known. Load band 3, then band 4, then band 7. Typical sequence: record the
reproduction (01), pin the environment (03), shrink it (06), capture the
change diff (12), collect artifacts (11, 15, 17), state the cause in three
parts (41), fix at the owning layer (43), keep the fix single-purpose (46),
replay the old reproduction (45), add the red-then-green test (51), and
document in five fields (55). Routes A sessions that stall usually have an
unstated second condition; fall back to Route B.

**Route B: intermittent bug.** The failure has a rate and a condition pair.
Load band 3 with emphasis on 05 and 08, then band 4 with emphasis on 14 and
19, then bands 5 and 6 in full. The pivotal moves are quantifying the rate
(05), tabulating occurrences against candidate conditions (38), designing
experiments that isolate each condition (31), and forcing the interleaving
deterministically for the regression test (52, with the flaky-test playbook).
Verification is rate-based (49), not anecdotal, and the fix is judged against
the predicted bound, not against "it feels rarer".

**Route C: incident with root-cause analysis.** Users are affected now and the
cause analysis follows stabilization. Load band 7 first (rollback decision 47,
mitigation tracking 50), then bands 3 to 6 after the fire is out, then band 8
for the systemic close-out. The distinguishing obligations are preserving
volatile state before any restart (14), logging each mitigation change so
attribution can resume (31), continuing the why-chain to the actionable
answer (42), and converting the lesson into a system change (58). Route C
sessions that skip the post-stabilization bands produce postmortems that read
like weather reports.

### Agent execution pattern

Agents running under this skill SHOULD execute a session as an explicit
sequence of band loads and rule checks, reporting per rule. The pattern keeps
the session auditable and makes skipped rules visible instead of silent.

```text
session: ING-2291 (intermittent duplicate charge)
step 1 reproduce:    01 ok | 03 ok | 05 rate=1/5000 | 06 ok | 10 n/a
step 2 evidence:     11 ok | 12 ok | 13 ok | 14 ok | 17 ok | 18 n/a
step 3 hypotheses:   21 three listed | 23 predictions ok | 26 refuters ok
step 4 experiments:  31 one variable each | 34 boxes 45m | 36 kills logged
step 5-6 cause:      41 trigger/mechanism/contributing | 42 chain to CI check
step 7-8 fix+verify: 43 DB constraint | 45 red 187/200 -> green 0/200
                     49 canary 24h, 0 events | 51 test forced interleave
step 9 document:     55 five fields | 56 links | 58 CI pairing check
skipped: 08 (no traffic capture rig) -- recorded as blocker, not silent
```

The skip line matters as much as the passes: an agent that reports every rule
as "ok" without evidence is performing compliance, not doing it, and the
verification methods in each band are how a reviewer tells the difference.

### What to do when a rule cannot be followed

A MUST rule that cannot be followed is a finding, not an option. The pattern:

1. Record the rule ID and the blocker in the session log, in one line.
2. Choose the closest safe alternative that preserves the rule's intent.
3. Name what evidence or capability would make the rule followable next time.
4. Feed items 1 and 3 into the review (R-DBG-60) so the blocker can become a
   catalog amendment, a tooling request, or an accepted, documented exception.

For example, if production data cannot be copied for R-DBG-07, the
alternative is a shape-preserving generator with a recorded seed, and the
follow-up is a request for a masked-dump pipeline. If R-DBG-14 cannot run
because the pod is OOM-thrashing, record what evidence was lost with the
restart; that line teaches the next responder to dump earlier.

Two rules deserve a standing note. R-DBG-35 (never experiment on production
users) has no exception without an approved canary mechanism; "it was just a
config change" is the sentence most often found in incident timelines that
violate it. R-DBG-50 (no symptom masks as final fixes) is the rule whose
violation is least visible immediately and most expensive later; the mask
works, the noise goes quiet, and the mechanism is forgotten until it returns.

### Closing notes

This catalog changes more often than the laws file. Sessions break rules,
reviews amend rules, and the flow of amendments is: session finding, review
decision, catalog edit, with at most three amendments per review so the
catalog stays learnable. New rules enter only with a verification method; a
rule without one is advice, and advice belongs in the laws file, not here.

When this catalog and a playbook disagree for a specific bug class, follow
the playbook's recipe and the catalog's discipline at the same time: the
playbook says what to try for that class, the catalog says how to try it.
When this catalog and the laws disagree in a concrete case, the law wins and
the rule gets a ticket, because the laws are the layer that decides when the
operational layer needs to change.
