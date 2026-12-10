# Debug playbooks — reproduction recipes for four expensive bug classes

Read this when the bug matches one of these classes and the generic workflow's "reproduce → evidence → hypotheses" needs concrete steps. Each playbook is a starting recipe, not a guarantee: change one variable at a time and stop when evidence, not hope, points at the cause.

## P1. Flaky test

**Symptom:** test passes locally, fails in CI, or fails 1-in-N runs.

**Reproduce:**
1. Run the single test 20×: `jest -t "name" --repeat=20` (pytest: `pytest --count=20`), record failure rate.
2. Run with shuffled order and isolated: `jest --randomize --runInBand`, `pytest -p no:randomly` vs `--randomly-seed=<failing seed>`.
3. Freeze time and network: mock the clock, block external calls. If it stops failing, the flake is time/network coupling.

**Evidence to collect before changing code:** the failing seed, the assertion diff, whether failure correlates with order (test pollution) or timing.

**Common root causes, ranked:** shared mutable state between tests > real timeouts on slow CI > time/datezone dependence > async race (missing await / unhandled promise) > resource exhaustion (ports, files).

**Fix pattern:** make the test deterministic (inject clock/seed, unique fixtures per test), fix the missing `await`, or quarantine with an owner and a deadline — a skipped test with no owner is a bug you decided to keep.

**Regression guard:** the fixed test runs 50× green in CI on the same seed matrix.

## P2. Memory leak

**Symptom:** RSS/heap grows over hours; GC pressure; OOM in production but not in a 5-minute local run.

**Reproduce:**
1. Load the real workload in a loop (script the user journey, not a synthetic loop over one function).
2. Take 3 heap snapshots 5 minutes apart (`node --inspect` + Chrome DevTools, Chrome DevTools Memory tab for pages).
3. Compare snapshots: growth between snapshot 2 and 3, filtered by "allocated between snapshot 1 and 2".

**Evidence:** retainer chain of the 3 largest growing constructors. The retainer, not the object, is the bug.

**Common root causes, ranked:** listeners/observers never removed on unmount > caches without bounds (Map/arrays keyed by user input) > closures capturing large scopes > timers (setInterval without clearInterval) > module-level state accumulating per request.

**Fix pattern:** remove the listener/timer in the symmetric lifecycle hook; bound the cache (LRU or max size); null the captured reference. Verify by re-running the loop: heap should plateau, not grow.

**Regression guard:** a soak test in CI that asserts heap after N iterations stays within a band (e.g. < 1.5× heap after warmup).

## P3. Race condition

**Symptom:** intermittent wrong state — duplicated requests, out-of-order writes, "works with one user, breaks with two", counter off by small amounts.

**Reproduce:**
1. Write the interleaving down: two (or three) operations, numbered steps, on one table — which steps can interleave?
2. Force the interleave: in tests, make step boundaries awaitable (`await barrier1; await barrier2`) or add controllable delays; in DB code, run two transactions concurrently against a test container.
3. If you cannot force it, add evidence (structured logs with request IDs and timestamps) and wait for a real occurrence — do not "fix" blind.

**Evidence:** the interleaving that produces the wrong final state, plus who observed it (log line, row values, response).

**Common root causes, ranked:** check-then-act without a lock/unique constraint > unguarded shared client state (double submit, token refresh racing requests) > event ordering assumptions (message processed twice, out of order) > time-of-check to time-of-use on files/authz.

**Fix pattern:** make the operation idempotent (unique constraint, upsert, idempotency key), serialize the critical section (DB transaction with the right isolation, single-flight in the client), or make the state machine explicit so illegal interleavings are unrepresentable.

**Regression guard:** a test that replays the exact interleaving deterministically; CI runs it with the forced barriers.

## P4. Slow query

**Symptom:** endpoint p95 regressed; dashboard loads time out; DB CPU high.

**Reproduce:**
1. Capture the actual statement (structured logs, `pg_stat_statements`, APM trace) — not the one you think runs.
2. `EXPLAIN (ANALYZE, BUFFERS)` it against a production-shaped dataset (staging or a masked copy). Local dev with 100 rows lies.
3. Record the plan before touching anything: seq scan? nested loop over 100k rows? sort without index? rows estimate vs actual (a big gap = stale statistics)?

**Evidence:** the before-plan, saved. Every change gets compared against it.

**Common root causes, ranked:** N+1 from ORM lazy loading > missing or unusable index (function-wrapped column, wrong type cast) > stale statistics > fetch-all-then-filter-in-app > lock contention (check `pg_locks`, not just query time).

**Fix pattern:** fix the query shape first (batch the N+1, filter in SQL), add the smallest index that serves the real predicate, run `ANALYZE`, re-run the same `EXPLAIN (ANALYZE, BUFFERS)`, and attach before/after timing to the change.

**Regression guard:** a test or CI check on the query count for the critical journey (assert 3 queries, not 300), or a slow-query alert with a budget.

## Cross-playbook rules (from the debug skill, applied)

- Reproduce before fixing; if not reproducible, instrument and wait.
- One variable at a time; write down what you changed and what happened.
- Every fix ships with the regression test from the playbook's guard.
- Document symptom, cause, fix, prevention — the next person should not repeat the investigation.
