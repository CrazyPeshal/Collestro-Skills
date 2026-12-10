# Testing patterns — test-first recipes per layer

Read this when you are about to implement and need concrete "what test do I write first" patterns, or when `collestro-build` says "write the smallest failing test" and the repo has no test infrastructure yet.

## First: does a test runner exist?

- **Yes** — use it. Do not introduce a second runner for convenience.
- **No, and the change has stable behavior worth protecting** — add the smallest standard runner for the language (Vitest/Jest for JS, pytest for Python, JUnit for Java/Kotlin, `go test` is built in). One config file, one test file, no coverage tooling yet.
- **No, and the change is a throwaway prototype or a one-line fix with an obvious diff** — say so explicitly in the delivery: "no automated test added because <reason>; verified by <the exact command/observation>". That is a recorded exception, not a silent skip.

## Pattern A: UI component (behavior-first)

Before the component, write the behavior list — what a user does and observes:

1. Render with real props → asserts the visible essentials (heading text, button label), not the DOM tree.
2. Primary interaction → click/submit, assert the observable result (state change, API call payload, success message).
3. Each failure state you must handle → error message shown, input preserved, retry offered.
4. Accessibility contract → accessible name on icon-only controls, label association, keyboard reachability (testing-library queries by role/name make this free).

Do **not** assert: class names, internal state variables, snapshot-of-everything. Those break on harmless refactors.

Smoke-level if the component is trivial: one render assertion + one interaction. Not every component needs four tests.

## Pattern B: API endpoint / handler

Test the contract, in this order:

1. **Happy path** — valid request → expected status + response shape (assert fields the client relies on, not the whole JSON).
2. **Validation** — each invalid field class → 4xx with a specific error, no partial writes.
3. **Authorization matrix** — for each role: allowed action succeeds; disallowed action gets 403, *not* 404/500, and the other tenant's data is unreachable (assert with two tenants).
4. **Failure injection** — dependency down/timeouts → mapped error response, no internal stack in the body.

If the endpoint is a thin pass-through, one happy-path + one authz test is sufficient.

## Pattern C: data / migration / model

1. **Schema contract test** — apply migrations to an empty test DB, assert tables/columns/constraints exist; run all migrations in order (catches reorder breakage).
2. **Round-trip** — write a model with realistic values (unicode, long strings, nulls), read it back, assert equality. This catches silent truncation and encoding bugs.
3. **Idempotency** — run the migration/seed twice, assert no duplicates and no errors.
4. **Backward compatibility** — for one release, old code must run against the new schema: keep the expand/contract rule (see `collestro-ship/references/release.md`).

## Pattern D: pure logic (parsers, calculators, state machines)

The classic TDD loop from `collestro-build` applies most cleanly here:

1. Failing test on the primary example.
2. Boundary examples: empty, one, many, maximum, malformed.
3. Property-style check when cheap (round-trip, idempotence, invariant holds) — a 10-line property test beats 30 examples.

## Red flags in your own tests

- A test suite that passes but the feature fails → you tested implementation details. Rewrite at the layer above.
- Tests that need to be updated for every harmless refactor → assert less internals.
- Mocks that restate the implementation ("mock returns X, assert X") → assert the observable outcome instead.
- One giant test file nobody can navigate → one file per unit under test, named by behavior.

## What "verified" means after the tests pass

Per `collestro-build`: run the application and exercise the change; inspect logs/console/network. A green suite is evidence about the code you wrote, not about the environment it runs in.
