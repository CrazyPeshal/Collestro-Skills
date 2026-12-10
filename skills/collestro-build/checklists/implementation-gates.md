# Implementation Gates

Part of `collestro-build`. This file is the printable instrument set for the build
discipline: eight gates, each a short checklist with PASS/FAIL/N-A marks and an evidence
hint per item. The rule catalog ([rules/build-rule-catalog.md](../rules/build-rule-catalog.md))
says what MUST hold; these gates are how a change is checked against it, item by item, on
paper, before handover. The workflows
([workflows/implementation-workflows.md](../workflows/implementation-workflows.md)) say when
each gate runs; this file says exactly what to mark and what to attach.

The gates are designed to be printed, or pasted into a task note, and filled in by hand.
Every item carries an evidence hint: the artifact that proves the mark. A gate whose marks
are filled but whose evidence is missing is not passed; it is decorated.

## Table of contents

- [How to use these gates](#how-to-use-these-gates)
- [The marking rule](#the-marking-rule)
- [Gate A: Pre-implementation](#gate-a-pre-implementation)
- [Gate B: Test-first](#gate-b-test-first)
- [Gate C: Implementation](#gate-c-implementation)
- [C.1 JavaScript and TypeScript items](#c1-javascript-and-typescript-items)
- [C.2 Python items](#c2-python-items)
- [C.3 Go items](#c3-go-items)
- [C.4 Kotlin items](#c4-kotlin-items)
- [Gate D: Verification (real-environment evidence)](#gate-d-verification-real-environment-evidence)
- [Gate E: Refactoring](#gate-e-refactoring)
- [Gate F: Dependency change](#gate-f-dependency-change)
- [Gate G: Config change](#gate-g-config-change)
- [Gate H: Reporting](#gate-h-reporting)
- [Running a gate: print, mark, attach](#running-a-gate-print-mark-attach)
- [Mapping the gates to collestro Gate 1-7](#mapping-the-gates-to-collestro-gate-1-7)
- [What to do when a gate fails](#what-to-do-when-a-gate-fails)
- [Questions the marking rule gets asked](#questions-the-marking-rule-gets-asked)
- [Worked example: a filled Gate D](#worked-example-a-filled-gate-d)
- [Worked example: a filled Gate F](#worked-example-a-filled-gate-f)
- [Incident-to-item cheatsheet](#incident-to-item-cheatsheet)
- [Gate interactions: which gate feeds which](#gate-interactions-which-gate-feeds-which)
- [Adopting the gates in a team: the first two weeks](#adopting-the-gates-in-a-team-the-first-two-weeks)
- [The one-page summary sheet](#the-one-page-summary-sheet)
- [Worked example: a filled Gate A](#worked-example-a-filled-gate-a)
- [Worked example: a filled Gate B](#worked-example-a-filled-gate-b)
- [Pairing the gates with the annotated examples](#pairing-the-gates-with-the-annotated-examples)
- [Scaling the gates to the change](#scaling-the-gates-to-the-change)
- [Marking anti-patterns: what a decorated gate looks like](#marking-anti-patterns-what-a-decorated-gate-looks-like)
- [Keeping this file maintained](#keeping-this-file-maintained)
- [The point of the gates](#the-point-of-the-gates)
- [Appendix A: Worked example -- a filled Gate H](#appendix-a-worked-example--a-filled-gate-h)
- [Appendix B: Worked example -- a filled Gate G](#appendix-b-worked-example--a-filled-gate-g)
- [Appendix C: Evidence cookbook](#appendix-c-evidence-cookbook)
- [Appendix D: Running the gates with an AI agent](#appendix-d-running-the-gates-with-an-ai-agent)
- [Appendix E: Glossary of gate terms](#appendix-e-glossary-of-gate-terms)
- [Appendix F: The shelf: what to read next in collestro-build](#appendix-f-the-shelf-what-to-read-next-in-collestro-build)
- [Appendix G: Worked example -- a filled Gate C with a language subsection](#appendix-g-worked-example--a-filled-gate-c-with-a-language-subsection)
- [Appendix H: Two ready-to-paste sheet templates](#appendix-h-two-ready-to-paste-sheet-templates)
- [Appendix I: Common objections and answers](#appendix-i-common-objections-and-answers)
- [Appendix J: Quick gate-selection decision tree](#appendix-j-quick-gate-selection-decision-tree)
- [Appendix K: The reviewer's five-minute gate check](#appendix-k-the-reviewers-five-minute-gate-check)
- [Appendix L: Where each gate sits in the workflow files](#appendix-l-where-each-gate-sits-in-the-workflow-files)
- [Appendix M: Change log for this file](#appendix-m-change-log-for-this-file)
- [Appendix N: Training drill: one item per day](#appendix-n-training-drill-one-item-per-day)
- [Appendix O: What each gate's exit statement sounds like](#appendix-o-what-each-gates-exit-statement-sounds-like)
- [Appendix P: Frequently confused pairs](#appendix-p-frequently-confused-pairs)
- [Appendix Q: The pocket card](#appendix-q-the-pocket-card)

## How to use these gates

- **One gate at a time, at its moment.** Gate A before the first edit, Gate B around the
  first test, Gate C while implementing and before declaring the code done, Gate D before
  any claim of verified, Gates E, F, and G when the change is structural,
  dependency-touching, or config-touching respectively, and Gate H at handover, always.
- **Cumulative but skippable by scope.** A one-file fix runs A, B, C (with one language
  subsection), D, and H. A refactor adds E. A dependency change adds F. A config change
  adds G. The reporting gate is never skipped; it is the gate that records which other
  gates ran and what they found.
- **Items cite their rule.** The `(R-BLD-xx)` after an item points into the rule catalog;
  PR-xx citations point into the data readiness checklists under [checklists/](.). Where an
  item and its rule seem to disagree, the rule wins and the item is a bug here.
- **Language subsections are additive.** Run the language-agnostic items of Gate C plus
  exactly one subsection per language the change touches. A TypeScript service with a
  Python worker runs C.1 and C.2.
- **Gates are per change, not per week.** Do not reuse last week's marks; stale PASS
  marks are how a gate becomes a rubber stamp.
- **The gate result is binary.** Every item PASS or justified N-A means the gate passes.
  Any FAIL, any blank mark, and any N-A without a written reason means it does not.
- **Honest scope cuts beat dishonest completeness.** If a change is small, the small
  change runs fewer gates; it never runs them with invented marks.

## The marking rule

Each item is marked exactly one of:

| Mark | Meaning | Requirement |
| --- | --- | --- |
| PASS | The item holds for this change. | The evidence hint's artifact exists and is attached or referenced by name (commit, test name, command with output). |
| FAIL | The item does not hold, or you cannot say. | The gate fails. Fix, record an exception, or descope before moving on. |
| N-A  | The item cannot apply to this change. | A written reason on the item line. An N-A with no reason is graded FAIL. |

Four honesty rules:

1. **An empty mark is a FAIL.** "I did not get to it" is a fact about the change, and the
   gate exists to surface facts, not to hide them.
2. **PASS without evidence is a FAIL.** The evidence hint says what counts; anything
   weaker ("I checked it", "it should be fine") does not.
3. **N-A is honest only when the item's subject is genuinely absent.** "No third-party
   dependencies touched" makes Gate F items N-A; "did not have time" makes them FAIL. If
   the reason does not fit in one sentence on the item line, it is not N-A.
4. **A FAIL discovered late is cheap.** The gate exists so a FAIL costs a fix now, not an
   incident later. Marking FAIL, fixing, and re-marking PASS with the new evidence is the
   intended loop; the FAIL that was fixed is part of the evidence, not an embarrassment.

Gate exit rule: a gate is PASSED when every item is PASS or N-A-with-reason and the
evidence is attached. The change then moves to the next gate. Otherwise it stays.

## Gate A: Pre-implementation

Run before the first edit. Purpose: prove the change is understood, bounded, and set up
while nothing has been written yet, which is the cheapest place in the whole process to
fail. Items map to rules R-BLD-01 to R-BLD-08.

```
Gate A -- Pre-implementation     Change: ____________     Date: ____________

A1. Re-read the acceptance criteria; restate the observable outcome and the proof
    method in one sentence each.                                          (R-BLD-01)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the task note quotes each criterion and names the test or manual step
    that proves it.

A2. The proof method is named before implementation starts: which test, which manual
    exercise, which observation.                                          (R-BLD-03)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the first artifact of the task states "Proof = <test or command>".

A3. The affected module, every direct caller, and its tests were read before
    editing.                                                              (R-BLD-02)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: caller search output attached; each caller listed as "needs change"
    or "confirmed unaffected".

A4. The current behavior was established first (run it, read the tests, note the
    actual output), not assumed.                                          (R-BLD-04)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the note records the observed current behavior and where it differs
    from the documented one, if it does.

A5. An existing implementation was searched for before writing a new one. (R-BLD-08)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the search terms used and what was found or not found.

A6. The slice is one focused change; anything discovered that belongs elsewhere is
    ticketed, not absorbed.                                               (R-BLD-05)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the PR contains one change; follow-ups carry ticket ids in the note.

A7. The behavior is named before the test is written ("a declined card keeps the
    cart"), not after the code exists.                                    (R-BLD-06)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the behavior name appears in the test list or task note first.

A8. The blast radius is mapped: files and modules expected to change, callers
    affected, contracts extended.                                         (R-BLD-07)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the expected file list is in the note; Gate D compares it with the
    real diff.

A9. The error contract this change must speak is known (codes, field names, safe
    messages), or defining it is an explicit part of this slice.          (R-BLD-24)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the note names the contract and one existing endpoint that speaks it.

A10. The authorization model is known, and a second identity (ideally a second
     tenant) is available for the two-identity check at verification.     (R-BLD-35)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the note names the roles and how identity #2 is obtained.

A11. Dependencies the change touches are named, and each can run locally, be faked
     in-process, or be safely stopped in the test environment.    (R-BLD-36, R-BLD-15)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: dependency list with "local / fake / stop" per item.

A12. Writes are identified; multi-table writes name their transaction boundary now,
     not during implementation.                            (R-BLD-37; PR-008)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the note states which statements share a transaction, or "no writes".

A13. A rollback story exists in one sentence: what reverts the change if it is wrong
     after deploy (revert commit, flag off, config value back).           (R-BLD-54)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the sentence is in the note and the mechanism is real.

A14. The test runner exists, or its absence was resolved per references/testing.md
     (add the standard runner, or record the explicit exception).         (R-BLD-18)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: runner name and config file, or the recorded exception sentence.

A15. A stopping rule exists: a condition that halts the change and sends a question
     back, instead of guessing forward.                          (R-BLD-01, edge case)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the note names at least one "if X turns out true, stop and ask".

Gate A result: PASS if every mark is PASS or justified N-A.
```

## Gate B: Test-first

Run while the first test is written and before the implementation is claimed to work.
Purpose: the test exists first, fails for the right reason, and asserts behavior.
Items map to rules R-BLD-06 and R-BLD-09 to R-BLD-18, plus the boundary rule R-BLD-34
from verification.

```
Gate B -- Test-first              Change: ____________     Date: ____________

B1. The failing test was written before the implementation, because the behavior is
    stable.                                                               (R-BLD-09)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: commit order shows the test first, or the pairing note says so.

B2. The failure was confirmed to be the expected failure (the assertion), not an
    import error, a typo, or a missing fixture.                           (R-BLD-10)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the failure output pasted into the note once.

B3. Each test is named by the behavior it pins, in one readable sentence.
                                                                          (R-BLD-12)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: test names read as behavior ("declined card keeps cart").

B4. Assertions are on observable behavior: responses, state the user sees, data
    written; not on internal calls, class names, or snapshots of everything.
                                                                          (R-BLD-11)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: each new assertion maps to something a user or a caller observes.

B5. Every state the user can hit is covered: loading, empty, error, disabled,
    success -- at least the ones this change introduces or touches.       (R-BLD-13)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the state list with the test per state.

B6. Endpoint changes run the contract matrix in order: happy path, validation,
    authorization matrix, dependency failure.                             (R-BLD-14)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: four test groups present; a thin pass-through may reduce to happy +
    authz with a stated reason.

B7. Doubles sit at boundaries: fakes over real protocols, injected; not module-level
    mocks of internal helpers.                                            (R-BLD-15)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the fake or test double named; no vi.mock/patch of internals.

B8. Tests are fast and deterministic: no sleeps, no real clocks or network, no
    ordering between tests. A flaky test is treated as a failing test.    (R-BLD-16)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the suite runs clean repeatedly (state the repeat count).

B9. Bug fixes ship with a regression test that failed on the old code first.
                                                                          (R-BLD-17)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the reproduction steps or the failing run attached.

B10. Where no automated test was added, the exception is recorded explicitly with
     the reason and the manual verification that replaces it.             (R-BLD-18)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the exception sentence in the delivery note.

B11. Data boundaries are exercised: empty, one, many, maximum, malformed.
                                                                          (R-BLD-34)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the boundary list with a test per class, or the scoped reason.

B12. Coverage was not the target: no test was written to hit a line, no behavior
     was left unpinned because a metric was already green.      (Goodhart, laws file)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: each new test names the behavior it pins, not the lines it touches.

B13. No red or skipped test is left behind; skips carry a reason and a ticket.
                                                                          (R-BLD-38)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: final run output shows zero failed and zero skipped, or the skip
    reasons with tickets.

Gate B result: PASS if every mark is PASS or justified N-A.
```

## Gate C: Implementation

Run while implementing and before the code is declared done. The language-agnostic items
below map one-to-one to the implementation rules R-BLD-19 to R-BLD-30; the annotated
shapes behind each item live in
[examples/annotated-code-examples.md](../examples/annotated-code-examples.md). Then run
exactly one language subsection per language the change touches.

```
Gate C -- Implementation         Change: ____________     Date: ____________

C1. The change is the smallest one that passes the test; no speculative generality,
    no framework built for a single call site.                            (R-BLD-19)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the diff reviewed against the stated slice; extra scope has tickets.

C2. The cause is fixed, not the symptom: the fix explains the bug, and the bug is
    named in one sentence.                                                (R-BLD-20)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the one-sentence bug explanation in the note; the fix matches it.

C3. Every state is handled: loading, empty, error, disabled, success -- for the
    UI, API, or job surfaces this change touches.                         (R-BLD-21)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the state list with where each is handled.

C4. User input survives errors and reloads: values are preserved on failed
    submits, drafts are not cleared as a side effect.                     (R-BLD-22)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the error-path exercise showing the input still present.

C5. Everything crossing the boundary is validated once against an explicit
    schema and rejected, not repaired.                                    (R-BLD-23)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the schema named; no clamping or String() coercion at the edge.

C6. Internal failures map to the error contract at one edge; no stack traces,
    SQL, or paths in any response body.                                   (R-BLD-24)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the edge mapping function; a failure-injection response pasted.

C7. The change stays focused; nothing smuggled in "while we were here".
                                                                          (R-BLD-25)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the diff contains only the stated slice.

C8. No dead code, debug logging, commented-out blocks, or unused branches
    remain.                                                               (R-BLD-26)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the final diff read top to bottom; console/print/log-level debug
    lines absent.

C9. Project conventions are followed over personal preference: naming, file
    placement, error style, test style match the surrounding module.      (R-BLD-27)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: one sentence naming the convention matched.

C10. Behavior-neutral edits (renames, formatting, moves) are not mixed into this
     change.                                                              (R-BLD-28)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the diff is behavior-only, or the neutral part is a separate commit.

C11. Secrets and environment-specific values are out of code: required at boot,
     injected, never defaulted, never dumped.                             (R-BLD-29)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the config surface named; a boot run without the variables fails fast.

C12. Structural improvement happened only where tests stayed green and intent
     stayed clear; none was smuggled into the behavior change.            (R-BLD-30)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: any structural edit is listed with the green run after it.

Gate C (agnostic) result: PASS if every mark is PASS or justified N-A.
```

### C.1 JavaScript and TypeScript items

```
Gate C.1 -- JavaScript / TypeScript     Change: ____________

C.1-1. Strict mode is on and the change introduces no new `any`; unknown input uses
       `unknown` plus narrowing. The boundary schema produces real types.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: no `any` in the diff (`rg ": any|as any"`); schema types flow through.

C.1-2. Async errors are awaited and caught; no floating promises (`void` only where
       the failure is genuinely ignorable, with a comment saying why).
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: lint rule on floating promises passes on the diff.

C.1-3. The package manifest and lockfile changed together or not at all; no
       floating ranges.                                              (R-BLD-51)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: lockfile diff present whenever package.json is.

C.1-4. Typecheck and lint commands run clean: `tsc --noEmit` (or the repo's
       equivalent) plus the configured linter on the changed files.  (R-BLD-31)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: both outputs pasted once in the note.

C.1-5. No `console.log`, `console.debug`, or `debugger` remains in the diff;
       logging goes through the structured logger.                   (R-BLD-26)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: `rg "console\."` clean on changed files.

C.1-6. Promise rejection paths handled: every `Promise.all` that can reject has a
       deliberate error strategy (fail-fast vs allSettled) matching the feature.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the concurrency sites listed with the chosen strategy.

C.1-7. No mutation of shared objects across modules; cache and module-level state
       is either frozen, cloned, or guarded with a named reason.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: shared mutable state sites listed, or none.

C.1-8. Event handlers and listeners added have removal paths (unsubscribe,
       off, AbortController), or a stated lifecycle reason to leak none.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: add/remove pairs present, or N-A reason.

C.1-9. Test files use the repo's runner and naming (`.test.ts` beside code or in
       the test tree); no second runner introduced for convenience.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the runner config untouched or the addition justified.

C.1-10. ESM/CJS interop is not broken by the change (import style matches the
        module system; no dual-package hazard introduced).
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the build runs; one import statement shown as the pattern.

Gate C.1 result: PASS if every mark is PASS or justified N-A.
```

### C.2 Python items

```
Gate C.2 -- Python                  Change: ____________

C.2-1. Public functions carry type hints; the boundary uses pydantic models or
       dataclasses, not bare dicts.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: signatures in the diff are hinted; the boundary model named.

C.2-2. No bare `except:` and no `except Exception: pass`; catches are specific
       and either handle or re-raise with context.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: `rg "except:"` clean; each broad catch justified in a comment.

C.2-3. Lint and types run clean: ruff (or the repo's linter) and mypy/pyright on
       changed files.                                                 (R-BLD-31)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: outputs pasted once in the note.

C.2-4. No mutable default arguments; `None` plus in-function initialization where
       a default collection is tempting.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: `rg "def .*=\\[\\]|def .*=\\{\\}"` clean on changed files.

C.2-5. Resources use context managers (`with`), including connections, files,
       sessions, and locks; no manual close without finally.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: every open/acquire in the diff is inside a `with`.

C.2-6. No `print` for diagnostics in library code; logging module used, and
       logger names follow the module convention.                     (R-BLD-26)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: `rg "print\\("` clean outside CLI entry points.

C.2-7. No global mutable state introduced; module-level constants are truly
       constant (UPPER_CASE) and immutable where possible.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: globals listed or none.

C.2-8. Test fixtures isolated per test; no shared mutable module state between
       tests; pytest fixtures used over copy-pasted setup.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: fixture definitions shown; tests run clean in any order.

C.2-9. Requirements and lockfile changed together (requirements.txt + lock, or
       pyproject + uv.lock/poetry.lock); no floating ranges.          (R-BLD-51)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: lockfile diff present whenever the manifest is.

C.2-10. Async code uses the event loop correctly: no blocking calls inside
        `async def` without a run-in-executor; awaits are not forgotten.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: async functions in the diff reviewed for blocking calls; list them.

Gate C.2 result: PASS if every mark is PASS or justified N-A.
```

### C.3 Go items

```
Gate C.3 -- Go                      Change: ____________

C.3-1. gofmt, go vet, and the repo's linter (staticcheck/golangci-lint) run clean
       on changed packages.                                           (R-BLD-31)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: outputs pasted once in the note.

C.3-2. Errors are wrapped with `%w` and context ("reading cart: %w"), so callers
       can inspect with errors.Is/As; no error strings concatenated by hand.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: `rg "fmt.Errorf"` uses %w; sentinel errors named where callers branch.

C.3-3. No panic in library or handler code for expected failures; panic is only
       for programmer error, and recover lives at the edge.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: `rg "panic\\("` reviewed; each occurrence justified.

C.3-4. context.Context is the first parameter and propagates to every I/O call;
       no context.Background() inside request paths.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: signatures in the diff take ctx; downstream calls receive it.

C.3-5. Closable resources use defer Close, and response bodies are drained and
       closed; no goroutine or connection leaks in the diff.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: defer pairs present; goroutines have exit conditions.

C.3-6. Goroutines are scoped: launched with a lifetime that ends (errgroup,
       done channel, or parent cancellation), never fire-and-forget.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: each `go func` in the diff has a stated lifecycle.

C.3-7. Shared state is guarded: mutexes or channels with a comment naming the
       invariant they protect; no naked maps across goroutines.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the invariant comment sits above the lock.

C.3-8. Table-driven tests for multi-case logic; testify or plain comparisons per
       repo convention; no test-only production code added.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: table test present where cases exceed two.

C.3-9. go.mod and go.sum changed together; versions pinned, no floating
       replaces without a comment.                                    (R-BLD-51)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: go.sum diff present whenever go.mod is.

C.3-10. Interfaces are defined where they are consumed, only when a second
        implementation or a boundary exists; no speculative interfaces.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: each new interface names its consumer and its second impl or boundary.

Gate C.3 result: PASS if every mark is PASS or justified N-A.
```

### C.4 Kotlin items

```
Gate C.4 -- Kotlin                  Change: ____________

C.4-1. Nullability is explicit: no `!!` outside a proven invariant with a
       comment; platform types from Java are handled at the boundary.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: `rg "!!"` reviewed on the diff; each use justified.

C.4-2. Coroutines use structured concurrency: scopes tied to a lifecycle; no
       GlobalScope.launch; cancellation is respected in loops.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: scopes named and owned; no GlobalScope in the diff.

C.4-3. runCatching/try blocks either handle or rethrow with context; swallowing
       CancellationException is treated as a bug.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: each catch in the diff handles or wraps.

C.4-4. ktlint/detekt (or the repo's linters) run clean on changed files.
                                                                          (R-BLD-31)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: outputs pasted once in the note.

C.4-5. Value shapes are data classes; builders/DSLs follow the surrounding
       convention; no mutable shared singletons introduced.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: new types listed with their mutability choice.

C.4-6. Resources closed with `use {}`; streams, channels, and database
       connections never rely on finalizers.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: every acquire in the diff is wrapped in use.

C.4-7. Tests use the repo's runner (JUnit5) and assertion library; one behavior
       per test, named by behavior.                                   (R-BLD-12)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: test names read as behaviors.

C.4-8. Version catalog / gradle files changed together; no floating versions;
       dependency additions justified in one line.                    (R-BLD-51)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: lock/catalog diff present when build files change.

C.4-9. No leaking of Android/JVM platform details into domain code where the
       repo separates layers; the change touches the layer it claims to.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: imports of the changed files stay within the layer's package rules.

C.4-10. Sequences/coroutine flows are not collected in loops hot paths; cold
        flows are built per collection, shared ones state their sharing.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: flow usage sites listed with their sharing choice.

Gate C.4 result: PASS if every mark is PASS or justified N-A.
```

## Gate D: Verification (real-environment evidence)

Run before any claim of "verified" or "done". A unit test is not proof that the feature
works: the application must run, the change must be exercised where it will run, and the
boundaries must be hit on purpose. Items map to rules R-BLD-31 to R-BLD-40. The evidence
column is the point of this gate: every PASS is a command that was run or an observation
that was made, nameable by someone else.

```
Gate D -- Verification            Change: ____________     Date: ____________

D1. The application was run with this change active, in the environment the
    change targets (local run, container, or staging).                    (R-BLD-32)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the start command and the URL/entry point used.

D2. The change was exercised end to end by hand, once, in that environment:
    the real action was performed, not simulated.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the steps performed, in order, with what was clicked/sent.

D3. Each acceptance criterion was demonstrated with an observed outcome.
                                                                          (R-BLD-60)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: criterion -> observation, one line each in the note.

D4. Tests and lint were run before the claim of progress, with the actual
    output present -- not from memory.                                    (R-BLD-31)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the command and its tail of output pasted.

D5. Empty state exercised: no data yet, first-run, or cleared input; the UI or
    response is sane, not a blank screen or a stack.                      (R-BLD-34)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the empty-state observation.

D6. Many/maximum exercised: a large page, a long input, a big batch; the
    bounds clamp or reject rather than degrade.                           (R-BLD-34)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the maximum used and the observed behavior.

D7. Malformed input exercised: wrong types, bad JSON, hostile strings; the
    answer is 4xx and a field-level message, not 500.                     (R-BLD-34)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: one malformed request and its response pasted.

D8. Slow/failed dependency exercised: stop or throttle the dependency the
    change touches and observe the mapped failure, not a hang.            (R-BLD-36)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: which dependency was stopped, how, and the observed response.

D9. Permission boundary exercised with two identities: allowed role succeeds,
    disallowed role gets 403, and the other tenant's data is unreachable.
                                                                          (R-BLD-35)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: both identities named and both outcomes pasted.

D10. Recovery exercised: restart, retry, or reconnect after the failure; the
     system returns to correct behavior without manual surgery.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the recovery action and the post-recovery observation.

D11. Logs, console, and network were inspected after exercising the change:
     no leaked stacks, no leaked secrets, no silent failed requests.
                                                                          (R-BLD-33)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: what was looked at and the anomaly found or absence confirmed.

D12. Write paths verified by round-trip: the data written is read back and
     checked, not assumed from an absence of exceptions.                  (R-BLD-37)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the row/document/record inspected, with its key.

D13. Migrations were applied to an empty database and to a realistic copy;
     applying twice is idempotent.                    (Pattern C, references/testing.md)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the migration commands and the twice-run result.

D14. If the change is behind a flag: both states were exercised (flag on and
     flag off), and the flag-off path is the old behavior, intact.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: both runs observed; the flag states recorded.

D15. If the change touches background jobs: the job ran, the retry path was
     observed, and the dead-letter path was observed once on purpose.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the queue/topic, the attempts observed, and the DLQ entry.

D16. Performance sanity on production-shaped data: the hot query/endpoint was
     exercised with realistic volume; no N+1, no unbounded scan.          (R-BLD-39)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the dataset size and the observed latency/query count.

D17. The expected blast radius (Gate A) was compared with the actual diff;
     surprises were investigated, not ignored.                           (R-BLD-07)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: expected vs actual file list, with the surprise explained.

D18. Any late change (however small) after verification triggered a re-run of
     the affected verification, not just a re-assertion.                  (R-BLD-40)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the late change named and the re-run output attached.

D19. Evidence is reproducible: commands are named so a reviewer can run them
     verbatim and see the same result.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the commands are copy-pasteable, no hidden state required.

D20. The "not verified" list has been started: what was deliberately not
     exercised, with the reason. This feeds Gate H.                       (R-BLD-56)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the list exists in the note, even if short.

Gate D result: PASS if every mark is PASS or justified N-A. A change that fails here
is not "mostly done"; it is not done.
```

## Gate E: Refactoring

Run when the change is structural: moves, renames, extractions, deduplication. Purpose:
prove the refactor is behavior-neutral, provable, and stopped when it stopped paying.
Items map to rules R-BLD-28 and R-BLD-41 to R-BLD-48.

```
Gate E -- Refactoring             Change: ____________     Date: ____________

E1. Tests were green before the refactor started, and stayed green after every
    step.                                                                 (R-BLD-41)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the pre-refactor run and at least one mid-refactor run.

E2. One structural change at a time, tests run after each; no batch of ten
    extractions verified by a single final run.                           (R-BLD-42)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the step list, each with its run.

E3. The refactor is provably behavior-neutral by diff: the tests did not need
    to change, and where one did, that part was split out.                (R-BLD-46)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: test files untouched in this diff, or the split explained.

E4. The refactor is in its own commit or PR, separate from any behavior change.
                                                                          (R-BLD-28)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the commit boundary is visible in history.

E5. Dead code was removed as part of the structural pass, not preserved
    "just in case".                                                       (R-BLD-26)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: what was deleted; version control is the just-in-case.

E6. Duplication was extracted on the third occurrence, not the second; two
    similar sites were left alone unless the knowledge is truly identical.
                                                                          (R-BLD-44)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the occurrences counted and the decision stated.

E7. A missing seam was created before behavior that needs it was added, and no
    seam was created for a single current implementation without a boundary.
                                                                          (R-BLD-43)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the seam named with its consumer.

E8. Complexity, duplication, or risk measurably decreased: say what got
    simpler, in one sentence.                                             (R-BLD-47)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the before/after description (nesting depth, function length,
    duplicate blocks).

E9. The refactor stopped when it stopped paying: no mechanical sweep of the
    whole codebase while a local problem was the goal.                    (R-BLD-47)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the stopping point named.

E10. Tests moved with the code and kept their behavior names stable; no test
     was rewritten to match a new internal shape.                         (R-BLD-48)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: moved tests listed; names unchanged.

E11. Two genuinely different paths were not unified behind a flag or a
     parameter; unification happened only where the behavior is one behavior.
                                                                          (R-BLD-45)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the unification described, or the two paths left alone.

E12. Public API was unchanged, or the change is versioned and callers were
     enumerated and updated.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the caller list from Gate A checked against the diff.

Gate E result: PASS if every mark is PASS or justified N-A.
```

## Gate F: Dependency change

Run when any dependency is added, upgraded, replaced, or removed. Purpose: the upgrade is
deliberate, its blast radius is known, and the rollback is real. Items map to rules
R-BLD-49 to R-BLD-53 and R-BLD-15.

```
Gate F -- Dependency change       Change: ____________     Date: ____________

F1. One dependency per change; no upgrade bundled with a fix or a feature.
                                                                          (R-BLD-50)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the diff touches exactly one dependency, or the bundling is split.

F2. The changelog/release notes for the target version were read, and breaking
    changes were checked against this repo's usage.                       (R-BLD-49)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the changelog link and the breaking-change checklist (each item
    marked "not used here" or "changed X").

F3. Callers of the replaced or changed API were enumerated before the change,
    by searching usage, not by memory.                                    (R-BLD-02)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the search output; each caller marked changed/unaffected.

F4. License and maintenance health were checked: license compatible with use,
    releases recent, issue tracker alive.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: license identifier, last release date, and the one-line health note.

F5. A vulnerability scan was run on the resolved tree, and findings are clean
    or explained with the tracking ticket.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the scan tool and its output summary.

F6. The transitive dependency diff was reviewed, not just the direct one; a
    surprise addition is investigated before proceeding.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the transitive diff (lockfile diff) and the note on surprises.

F7. Versions are pinned and the lockfile is committed; no floating ranges, no
    local-only replaces.                                                  (R-BLD-51)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the lockfile diff present in the PR.

F8. Build, typecheck, lint, and tests pass with the new version -- actual
    output attached, not asserted.                                        (R-BLD-31, R-BLD-59)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the commands and output tails.

F9. Boot and the affected path were verified in a real environment with the
    new version, not just in unit tests.                                  (R-BLD-53)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the app started; the affected flow exercised once.

F10. Deprecations introduced by the upgrade are ticketed with a removal date,
     not left to be discovered by a future breakage.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the deprecation list with ticket ids.

F11. The rollback is real: reverting the commit restores the lockfile and the
     previous behavior, and this was actually tried or is trivially true.
                                                                          (R-BLD-54)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the revert attempt, or the one-command revert with no data change.

F12. Major-version upgrades are staged behind a flag or branch, with both
     versions exercised before the switch.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the staging mechanism named, or N-A for minor/patch upgrades.

F13. Why this version, and why not newer, is stated in one line (a newer
     version exists is not a reason by itself).
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the version-choice sentence in the note.

F14. Removals: no dependency was deleted while any call site remained; the
     deletion was preceded by the call-site cleanup or accompanied by it.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: `rg "<package>"` clean after removal.

Gate F result: PASS if every mark is PASS or justified N-A.
```

## Gate G: Config change

Run when configuration, environment values, feature-flag defaults, or infrastructure
settings change. Purpose: config is code with sharper edges -- it cannot be tested in a
unit, and a bad default is a production incident with no stack trace. Items map to rules
R-BLD-52 to R-BLD-54 and R-BLD-29.

```
Gate G -- Config change           Change: ____________     Date: ____________

G1. The config change is versioned and reviewed like code: the diff shows old
    and new values (names, and non-secret values) in the repository.      (R-BLD-52)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the config diff is in the PR, not applied out-of-band.

G2. No secret value appears in the diff, the commit message, or the task note;
    secrets are referenced by name and injected at runtime.               (R-BLD-29)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the diff read for values; the secret store named for each secret.

G3. New values are documented: name, type, allowed range, default, owner, and
    what breaks without them.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the config table or README section updated.

G4. Defaults are fail-closed: missing or malformed values stop the service at
    boot or take the restrictive branch, never the permissive one.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the boot run with the value missing and its outcome.

G5. Values are validated at read time (type, range, enum); a nonsense value is
    rejected with a message naming the variable.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the validation code or schema; one invalid value tried.

G6. Parity is listed: which environments get which values (names, not secret
    values), and where the difference is deliberate.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the parity table in the note.

G7. Both old and new values work during the transition window: the change is
    expand-then-contract, not a hard cutover.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: a run with the old value and a run with the new value.

G8. Boot and the affected path were verified in a real environment with the
    new values applied.                                                   (R-BLD-53)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the environment, the applied values, and the observed behavior.

G9. The rollback value is recorded: the previous value, where it lives, and
    who can apply it; shared-environment changes were rehearsed first.    (R-BLD-54)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the rollback line in the note.

G10. No config is read per request from a remote source in a hot path; values
     are snapshotted at boot or cached with a stated staleness window.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the read path named and its caching stated.

G11. Temporary config (a bypass, a throttle, a migration toggle) carries a
     removal date and an owner, exactly like a feature flag.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the date and owner beside the key.

G12. Infrastructure-level effects were considered: connection pool sizes,
     timeouts, and limits that interact with the new value were checked for
     arithmetic sanity (sum of pools vs database capacity, and so on).
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the interacting values listed with the sum/limit check.

G13. The Security Gate in `collestro-secure` was run for the config change, or
     the exception is recorded with the compensating check.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the gate result or the exception record.

G14. Alerts and dashboards that reference the changed keys were updated, so
     the change does not silently blind the on-call.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the dashboard/alert names touched, or N-A with the reason.

Gate G result: PASS if every mark is PASS or justified N-A.
```

## Gate H: Reporting

Run at handover, always, for every change including docs-only ones. Purpose: the next
person (reviewer, on-call, future you) can see what was proven, what was not, and what
the server enforces regardless of any client. Items map to rules R-BLD-55 to R-BLD-60.
This gate is the delivery note's shape; the workflows' evidence block (section 11) is the
long form this gate summarizes.

```
Gate H -- Reporting               Change: ____________     Date: ____________

H1. A delivery note exists, in the PR description or the task, and it follows
    the evidence-block shape (verified / not verified / risks / files).
                                                                          (R-BLD-55)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the note link.

H2. Each acceptance criterion is mapped to its evidence: criterion -> the test,
    command, or observation that proves it.                               (R-BLD-60)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the mapping table, one line per criterion.

H3. What was verified is stated with the commands and observations that prove
    it -- outputs present, not remembered.                                (R-BLD-55)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the verified list with outputs attached or linked.

H4. What was NOT verified is stated explicitly, each with the reason: no time,
    no environment, not reachable from this change.                       (R-BLD-56)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the not-verified list; an empty list must mean it, not omit it.

H5. Remaining risks and known limitations are recorded with what to watch:
    the metric, the log line, or the alert that would catch the risk.
                                                                          (R-BLD-57)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: each risk has its watch-point named.

H6. Every file touched is listed and accounted for, including generated
    files, deleted files, and files whose change is incidental.           (R-BLD-58)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the file list against the actual diff; surprises explained.

H7. No success was claimed without the actual output: test, lint, build, and
    deploy claims all carry their real command output.                    (R-BLD-59)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: each claim's output attached once.

H8. Server-side enforcement is confirmed: validation, authorization, rate
    limits, and business rules are enforced by the server, independent of any
    client-side check this change adds. Client checks are UX, not security.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the server-side rule named and where it lives; the client
    behavior described as convenience only.

H9. Secrets were scanned out of the change: no token, password, connection
    string, or signing key in the diff, the tests' fixtures, or the fixtures'
    example files.                                                        (R-BLD-29)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the scan (manual or tool) and its result.

H10. Debug code is gone: temporary endpoints, verbose logs, seeded demo data,
     and commented-out branches were removed before handover.             (R-BLD-26)
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the final read-through of the diff; the search for debug keys.

H11. Documentation that the change makes wrong was updated: READMEs, runbooks,
     API references, config tables.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the doc files changed, or the explicit "no doc touched" with why.

H12. Every deviation from a MUST rule carries a recorded exception: rule, reason,
     compensating check, owner. Unrecorded deviations are defects.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the exception records, or "none" stated.

H13. Follow-ups discovered during the work are ticketed with ids, not implied
     by comments in the code alone.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the ticket ids in the note.

H14. The post-deploy watch is stated: what to look at for the first day
     (metrics, logs, alerts) and who owns the change now.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the watch list and the owner name.

H15. Which gates ran is recorded: this gate's summary line names the gates
     executed for this change and their results.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the summary line (see "Running a gate" below).

H16. Honest N-A audit: every N-A in every gate that ran has a written reason,
     and none of them is hiding a skipped obligation.
    Mark: [ ] PASS   [ ] FAIL   [ ] N-A
    Evidence: the N-A reasons read once, aloud, at handover.

Gate H result: PASS if every mark is PASS or justified N-A. This gate passing is the
change being handover-ready; nothing else substitutes for it.
```

## Running a gate: print, mark, attach

- **Print or paste one gate at a time**, at its moment in the workflow. Filling four
  gates at the end of the week is re-enactment, not verification; the marks come from
  work done at that gate's moment, not from memory at handover.
- **Marks live next to items; evidence lives next to marks.** The blank form has
  `Mark: [ ] PASS [ ] FAIL [ ] N-A` and an evidence hint; a filled item replaces the
  hint with the actual artifact: the command, its output tail, the test name, the
  commit, the row inspected, the screenshot.
- **One change, one sheet.** The sheet header carries the change id, the date, and the
  owner. Multiple small fixes in one PR are one change only if they pass Gate A's slice
  rule; otherwise they are separate sheets.
- **The summary line** goes into the delivery note at handover, in this shape:

```
Gates run: A PASS (15/15) | B PASS (13/13) | C PASS + C.1 (10/10) | D PASS (19/20,
  1 N-A: D15 jobs untouched by this change) | H PASS (16/16). Not run: E (no
  structural change), F (no dependency change), G (no config change).
Evidence: see PR description. Not verified: soak under real traffic (staging only).
```

- **The sheet is attached, not summarized away.** A link to the filled gate (or the
  pasted marks with evidence) is part of the PR; "gates passed" without the marks is
  the decorated gate the intro warns about.
- **Marks are per change, dated.** A gate sheet older than the latest commit on the
  change is stale; re-run the affected items after any late change (R-BLD-40).

## Mapping the gates to collestro Gate 1-7

The collestro skill set runs its quality checks as a ladder of seven gates shared across
the skills: Gate 1 Plan, Gate 2 Proof, Gate 3 Build, Gate 4 Verify, Gate 5 Secure, Gate 6
Ship, Gate 7 Review. Each skill owns the gates in its stage: `collestro-plan` owns the
entry gates, `collestro-build` owns build and verify, `collestro-secure` owns the Security
Gate, `collestro-ship` owns release readiness, and `collestro-review` owns the final
review. The eight printable gates in this file are the build-stage instruments for that
ladder: they do not replace any owning skill's own checklist, they feed it evidence.

| Gate in this file | Collestro gate | Owning skill | What carries forward |
| --- | --- | --- | --- |
| A Pre-implementation | Gate 1 (Plan) | collestro-plan | restated criteria, slice scope, caller list, rollback story |
| B Test-first | Gate 2 (Proof) | collestro-plan + collestro-build | proof method, failing test, behavior names |
| C Implementation | Gate 3 (Build) | collestro-build | boundary, error-contract, secrets, dead-code evidence |
| D Verification | Gate 4 (Verify) | collestro-build | real-environment observations, boundary exercises, outputs |
| E Refactoring | Gate 3 (Build) | collestro-build | behavior-neutrality proof, step-wise green runs |
| F Dependency change | Gate 5 (Secure) and Gate 6 (Ship) | collestro-secure, collestro-ship | scan results, changelog check, rehearsed rollback |
| G Config change | Gate 5 (Secure) | collestro-secure | no-secret diff, fail-closed defaults, boot verification |
| H Reporting | Gate 7 (Review) | collestro-review | verified / not-verified / risks / server-enforcement block |

Reading the table: each row is the evidence this file hands to the owning skill's gate.
Where an owning skill has its own gate checklist (the Security Gate in collestro-secure,
the review checklist in collestro-review), its checklist is authoritative for its stage
and this file's marks are the raw material it consumes. Where a change stops before a
stage (a local refactor never ships), the corresponding gate is recorded as not run, with
the reason, in Gate H's item 15.

Two composition rules:

- **Forward-only evidence.** A later gate never re-litigates an earlier gate's PASS;
  it consumes the evidence. If new information invalidates an earlier gate, the earlier
  gate is re-run (R-BLD-40), not silently overridden.
- **One gate, one owner, one moment.** If two skills claim the same moment (a config
  change is both build and secure), the change runs both gates and records both marks;
  the marks may cite the same evidence once, not twice with different words.

## What to do when a gate fails

A FAIL is the gate working, not the gate being broken. The failure handling is fixed and
short, in this order:

1. **Fix now, if the fix is inside this change's slice.** Most failures are: the evidence
   was not attached, one boundary was not exercised, a debug line survived. Fix, re-mark
   PASS, attach the new evidence, and record the FAIL-then-fix in the sheet. The recorded
   round trip is part of the evidence trail, not a stain.
2. **Record an exception, if the item cannot hold here.** The exception names the rule,
   the reason, the compensating check, and the owner -- the same four fields the rule
   catalog requires for MUST deviations. An exception without a compensating check is a
   wish, not an exception.
3. **Descope, if the failure reveals the slice was wrong.** Cut the change back until
   every item can honestly PASS or N-A. A smaller change that passes beats a larger one
   that almost passes; the almost is where incidents live.
4. **Stop and ask, if the item cannot be decided by the implementer.** Items touching
   authorization models, data retention, and shared-environment config can exceed one
   person's authority; the gate's job is to make the question explicit, and the question
   is part of the sheet until it is answered.
5. **Flag the item itself, if the item is wrong for the situation.** A rule misapplied is
   a process bug, not a discipline victory: record "item misapplied because ..." in the
   sheet, leave the item unmarked, and raise it in the maintenance backlog of this file.
   This is the only path that leaves a gate item unmarked.

Two hard rules:

- **A FAIL never crosses a gate silently.** Moving to the next gate with an unmarked or
  unexplained FAIL converts the gate into a form, and forms do not catch defects.
- **A FAIL that repeats across changes is a tooling gap, not a discipline gap.** If the
  same item fails on four consecutive changes, automate it (a lint rule, a CI step, a
  script) so the fifth change passes it by construction. Gates that stay manual forever
  are gates people learn to round.

## Questions the marking rule gets asked

**"The change is tiny. Do I really fill Gate A?"** Fill it honestly: for a one-line fix,
most items are quick PASSes with one-line evidence, and two or three are N-A with real
reasons. The sheet for a tiny change is short; the discipline is the same shape.

**"Who checks that the evidence is real?"** The reviewer, using the same file. Review is
cheaper when evidence is named: re-running one command beats re-deriving a whole claim.

**"Can two items share one piece of evidence?"** Yes, if both items are actually proven
by it. Cite the same output twice rather than performing the exercise twice; do not cite
evidence for an item it does not reach.

**"What if the environment makes an item impossible?"** That is exactly N-A's honest use:
name the environment fact ("staging has no third tenant until TICKET-xyz"), attach the
ticket, and treat the item as a tracked obligation, not a skipped one.

**"What if I find a failure in an earlier gate while filling a later one?"** Re-run the
earlier gate's affected items (R-BLD-40) and update both sheets. Forward-only evidence
does not mean forward-only honesty.

**"Is the sheet itself deliverable?"** It lives in the PR description or the task note;
it is not a file in the repository. The repository carries code and docs; the sheet
carries the proof about them.

## Worked example: a filled Gate D

Below is a filled Gate D for a real-shaped change -- "add a per-tenant export limit to
the orders export endpoint" -- so the marks and evidence have a concrete feel. The empty
form is above; this is what it looks like when the work was done.

```
Gate D -- Verification    Change: EXP-231 export limit   Date: 2025-06-14

D1. PASS  App run: docker compose up app worker db; exercised on
          http://localhost:8080 with tenant "acme".
D2. PASS  Exercised: POST /exports with limit=50 as acme admin; watched the
          worker log; downloaded the resulting CSV.
D3. PASS  AC-1 "limit honored": export with 120 orders, limit 50 -> CSV has 50
          rows, response says truncated=true. AC-2 "422 above cap": limit=9999
          -> 422 validation_failed, fields[0].path="limit".
D4. PASS  pytest tests/exports -q -> 41 passed in 3.9s; ruff check . -> clean.
D5. PASS  Empty state: tenant with zero orders -> CSV header only, HTTP 200,
          body "no orders in range" in the UI.
D6. PASS  Many: tenant "globex" copy with 100k orders; limit=50 run took 210ms;
          query log shows one query, not a loop.
D7. PASS  Malformed: limit="50; DROP TABLE users" -> 422 validation_failed,
          fields[0].message="not an integer". No 500 in the log.
D8. PASS  Dependency failure: stopped the worker's DB container; POST /exports
          -> 503 gateway_unavailable (retryable), no stack in body.
D9. PASS  Two identities: acme-admin (allowed) -> 200; acme-viewer (disallowed)
          -> 403 forbidden; tenant "otherco" admin -> 404, acme rows unseen.
D10. PASS Recovery: restarted DB; next export succeeded without manual cleanup;
     the 503's from the outage window are visible in metrics.
D11. PASS Logs/console/network: log lines carry tenant_id + export_id; no token
     or address fields; network tab shows one 503 during outage, no retries storm.
D12. PASS Round-trip: exports row after run: status=succeeded, row_count=50,
     truncated=true -- inspected with psql, not inferred from the 200.
D13. N-A  No migration in this change (limit is code + config, schema untouched).
D14. PASS Flag: exports_limit_flag off -> old behavior (no limit), on -> new;
     both exercised; flag-off run reproduced the old 9999-limit acceptance.
D15. N-A  No queue topology change; the existing export job's retry path was
     covered in EXP-198's Gate D and is untouched here.
D16. PASS Performance: 100k-row tenant, p95 240ms over 20 runs (was 230ms);
     query plan uses the (tenant_id, created_at DESC, id DESC) index.
D17. PASS Blast radius vs Gate A list: expected 4 files, actual 4; no surprises.
D18. PASS Late change: after review, error message copy edited; re-ran D3 AC-2
     and D7 (the affected checks) only, outputs re-attached.
D19. PASS Commands reproducible: the sheet lists the exact curl commands with
     the test tenant ids; a reviewer ran D3 and D9 verbatim.
D20. PASS Not verified: soak under a full day of real traffic (staging only so
     far); reason: tenant copy pipeline runs weekly, next slot 2025-06-17.

Gate D result: PASS (18 PASS, 2 justified N-A)
```

Notice what the sheet proves: every claim is a command someone else can run, both N-A
entries have reasons with ticket or change references, and the late change (D18) was
re-verified rather than waved through. That is the whole discipline on one page.

## Worked example: a filled Gate F

A dependency upgrade is the change type people most want to skip gates for, and the one
where the gates pay back fastest. Here is Gate F filled for "upgrade the Postgres driver
from 1.21 to 1.24".

```
Gate F -- Dependency change  Change: EXP-240 driver 1.21 -> 1.24  Date: 2025-06-20

F1. PASS  One dependency: go.mod diff touches github.com/lib/pq only.
F2. PASS  Changelog read (v1.22/v1.23/v1.24 notes); two breaking-ish items
          found: TLS default changed, error text on serialization failures
          reworded. Neither pattern is used in this repo (checked).
F3. PASS  Callers: rg "lib/pq" -> 3 files (db.go, migrate/main.go, tests).
          db.go uses StandardConnectionParameters only; migrate untouched.
F4. PASS  License BSD-3 (unchanged); last release 3 months ago; tracker active.
F5. PASS  govulncheck ./... -> no vulnerabilities in the resolved tree (output
          in the note).
F6. PASS  Transitive diff: go.sum shows +6/-4 lines, all within the driver's
          own test deps; no new module enters the runtime graph.
F7. PASS  go.mod pins v1.24.0; go.sum committed in the same commit.
F8. PASS  go build ./... clean; go vet ./... clean; go test ./... -> 214 passed,
          output tail attached.
F9. PASS  Real environment: docker compose up with the new driver; boot clean;
          exercised the export flow (the query-heaviest path) end to end.
F10. PASS Deprecations: v1.24 deprecates one helper we do not use; ticket
          EXP-244 tracks the future removal.
F11. PASS Rollback tried: git revert of the single commit restored go.sum and
          the app booted; no data change involved, so revert is complete.
F12. N-A  Minor/patch-family upgrade (1.21 -> 1.24 within the same major); the
          flag staging rule applies to major bumps.
F13. PASS Version choice: 1.24.0 is the newest stable; nothing newer exists.
F14. N-A  No removal in this change.

Gate F result: PASS (11 PASS, 3 justified N-A)
```

The pattern worth copying: the changelog check (F2) and the caller search (F3) are done
before the upgrade, not after the first compile error; the real-environment boot (F9) is
the item unit tests cannot substitute; and the rollback was actually tried (F11), which
took one command and made the claim unshakeable.

## Incident-to-item cheatsheet

Each gate item exists because some incident taught it. The table maps the common
incidents to the items that would have caught them, for training and for arguing for the
gates when someone asks why the sheets exist.

| Incident | The item that catches it |
| --- | --- |
| Client typo became a 500 page at 3am | C5, D7 |
| Export job charged or emailed twice after a retry | C7, B6, D8 |
| Tenant B saw tenant A's cached settings | C5, D9, C.1-7 |
| Deep pagination dropped orders on a busy day | C7, D6 |
| p95 doubled after a "trivial" list change | D16, C.2-10 |
| Secret found in a committed config default | C11, G2, H9 |
| Support ticket: "password reset logs show my email" | C8, D11, topic 10 |
| Flag flipped mid-checkout, totals disagreed | G11, C.1-8, topic 11 |
| Upgrade broke a caller nobody knew about | F2, F3, A3 |
| Refactor broke behavior with green tests | E3, E10 |
| "It worked on my machine" postmortem | D1, D19 |
| Release note says done, on-call says otherwise | H3, H4, H7 |

The table is also the maintenance map: when a new incident lands, ask which item should
have caught it. An item that exists and failed needs sharper evidence; a missing item is
a candidate addition (see maintenance, below).

## Gate interactions: which gate feeds which

The gates are sequential for a reason; each consumes the previous gate's output as its
input. The dependency chain, stated so a reviewer knows what to look for:

- **A -> B.** Gate A names the proof and the behavior; Gate B's tests must match those
  names. A test that pins a behavior Gate A never named is either scope creep (C7) or a
  missing criterion in the note.
- **B -> C.** Gate B's green tests are the safety net every Gate C structural decision
  leans on; Gate C's R-BLD-30 item explicitly refuses structural edits without them.
- **C -> D.** Gate D exercises what Gate C built; its D17 item compares the actual diff
  against Gate A's expected blast radius, closing the loop A opened.
- **D -> H.** Gate H's verified and not-verified lists are Gate D's observations, named
  and honest, plus anything verification refused to answer.
- **F/G -> D.** A dependency or config change re-enters verification at D1: boot and the
  affected path in a real environment (R-BLD-53), because unit tests do not load config.
- **E -> B.** A refactor re-runs Gate B's suites as its own proof; if any test needed
  editing, Gate E's E3 item has already failed and the work was split.

## Adopting the gates in a team: the first two weeks

- **Week one, one change.** Pick the next small real change and run A through H on it,
  filling every mark. The first full sheet takes a morning; that cost is the adoption
  cost, not the steady-state cost, because the sheets get faster as evidence habits form.
- **Week one, one reviewer.** The reviewer of that change reads the sheet before the diff.
  The review then starts from "D9's second identity was otherco-admin -- may I see?" 
  instead of "what did you verify?".
- **Week two, the cheat sheet.** Put the incident-to-item table where the team reads
  postmortems. Every new incident gets the question: which item should have caught it?
- **Week two, automate one item.** Take the most-repeated FAIL and automate it (a lint
  rule for C8, a CI step for D4, a boot check for G4). One automation per week keeps the
  sheets shrinking without the discipline shrinking.
- **Never mandate the sheet without the review.** A sheet nobody reads is a tax; the
  reviewer reading it is what converts marks into caught defects.
- **Retire loudly.** When an item stops catching anything for a quarter, retire it in the
  maintenance section below, with the date and the reason. Gates that never lose items
  become scripts people recite.

## The one-page summary sheet

For teams that want a single artifact per change, this compact sheet replaces carrying
eight full forms while keeping every gate visible. Paste it at the top of the delivery
note; the full sheets live behind it, attached.

```
GATE SUMMARY SHEET                Change: ____________     Date: ____________
Owner: ____________               Reviewer: ____________   PR: ____________

Gate | Ran | Result | Items | Notes (one line per N-A or FAIL)
A    | Y/N | _____ | __/__ | ______________________________________
B    | Y/N | _____ | __/__ | ______________________________________
C    | Y/N | _____ | __/__ | subsection(s): C._  __________________
D    | Y/N | _____ | __/__ | ______________________________________
E    | Y/N | _____ | __/__ | ______________________________________
F    | Y/N | _____ | __/__ | ______________________________________
G    | Y/N | _____ | _____ | ______________________________________
H    | Y/N | _____ | __/__ | ______________________________________

Acceptance criteria: __ proven, __ not proven (reasons in the note).
Verified with outputs: [ ] attached.   Not verified list: [ ] present.
Server still enforces: validation [ ]  authorization [ ]  limits [ ].
Secrets scanned: [ ].  Debug code removed: [ ].  Docs updated: [ ].
Exceptions recorded (rule/reason/check/owner): ____________________________
Follow-up tickets: ____________________________  Watch post-deploy: ______

Handover: the change is ready for review when every ran gate shows PASS
and every not-run gate has its reason in the Notes column.
```

## Worked example: a filled Gate A

Gate A is filled before any code exists, which is why its evidence is mostly sentences
and lists. Here it is for the same export-limit change used in the Gate D example, so
the two sheets can be read together.

```
Gate A -- Pre-implementation  Change: EXP-231 export limit  Date: 2025-06-12

A1. PASS  Criteria restated: AC-1 limit honored (120 orders, limit 50 -> 50
          rows, truncated=true); AC-2 cap enforced (limit 9999 -> 422).
          Proof method: manual export + pytest contract tests.
A2. PASS  Proof = tests/exports/test_limit.py plus manual run documented in
          D2 of the Gate D sheet.
A3. PASS  Callers: rg "exports" -> handler, worker, CLI report script; script
          confirmed unaffected (uses the DB, not the HTTP layer).
A4. PASS  Current behavior: no limit exists; exports of any size run (observed
          on staging with a 400k-row tenant; it took 40 seconds).
A5. PASS  Searched "limit", "max_rows", "export cap": an internal admin tool
          has a manual cap field; the API has none. New endpoint param is not
          a duplicate implementation.
A6. PASS  Slice: endpoint + tests only. Worker-side pagination improvements
          discovered during reading -> ticket EXP-237, not absorbed.
A7. PASS  Behaviors named: "oversized limit request is rejected with 422";
          "limit honored when data exceeds it"; both named before tests.
A8. PASS  Blast radius: exports/handler.py, exports/schemas.py,
          tests/exports/*, config/limits.yaml (4 files expected).
A9. PASS  Error contract: validation_failed + fields[] (used by /orders
          already); no new codes introduced.
A10. PASS Roles: tenant admin (allowed), tenant viewer (disallowed); second
          identity = staging tenant "otherco" admin; both available.
A11. PASS Dependencies: postgres (local compose), mailer (not touched),
          worker queue (touched read-only) -> "local" for all three.
A12. PASS Writes: exports table row only (single-statement insert via the
          existing job); no migration.
A13. PASS Rollback: revert commit; no schema, no config (flag is off by
          default), so revert is complete.
A14. PASS Runner: pytest with existing tests/exports tree; no new runner.
A15. PASS Stopping rule: if the limit must apply per-tenant-by-plan (pricing
          dependency), stop and ask -- ticket says it must not, verify.

Gate A result: PASS (15/15)
```

Note A5 and A15: the search that prevents duplicate work, and the stopping rule that
converts a likely scope drift into a checkable claim. Those two items are what make Gate
A feel slow for ten minutes and fast for the rest of the week.

## Worked example: a filled Gate B

Same change, the test-first sheet, filled at the moment the first test was written --
not at handover, which is the moment most sheets lie about.

```
Gate B -- Test-first         Change: EXP-231 export limit  Date: 2025-06-12

B1. PASS  test_oversized_limit_rejected written first; implementation had no
          cap yet (commit 4ab19e2 precedes the handler change 4ab19e9).
B2. PASS  First run failed on the assertion: expected 422, got 200 with a
          full export (output pasted in the note, once).
B3. PASS  Names: test_oversized_limit_rejected, test_limit_honored_when_data_
          exceeds_it, test_limit_none_keeps_old_behavior. All behavior words.
B4. PASS  Assertions: HTTP status, response fields[0].path, CSV row count.
          No internal calls asserted; no snapshot files added.
B5. PASS  States: success (rows written), empty (header-only CSV), error
          (422 payload), disabled (flag off -> old behavior). Loading state
          is the job's, covered by EXP-198, referenced.
B6. PASS  Contract matrix: happy (limit honored), validation (limit=0,
          limit=9999, limit="abc"), authz (viewer 403, other tenant 404),
          failure injection (DB stopped -> 503). Four groups present.
B7. PASS  Doubles: FakeExporter for the job path; no vi.mock/patch of
          internals; DB is the real local Postgres from compose.
B8. PASS  Suite runs clean 5 consecutive times locally; no sleeps; the CSV
          count assertions use a fixed seed dataset fixture.
B9. N-A   No bug fix in this change (feature, not fix); regression-test rule
          does not apply. Reason recorded here per the marking rule.
B10. N-A  Automated tests exist (see B1); no exception needed.
B11. PASS Boundaries: empty (0 orders), one (1 order), many (120), maximum
          (100k copy tenant), malformed ("50; DROP"). One test each.
B12. PASS Every test pins a behavior from Gate A's A7 list; coverage grew as
          a side effect and was not a target.
B13. PASS Final run: 41 passed, 0 failed, 0 skipped (output attached).

Gate B result: PASS (11 PASS, 2 justified N-A)
```

The B9 N-A is the marking rule working as designed: the item's subject (a bug fix) is
genuinely absent in a feature change, and the reason says so in one sentence.

## Pairing the gates with the annotated examples

Each gate item guards a failure shape that
[examples/annotated-code-examples.md](../examples/annotated-code-examples.md) shows in
code. When an item fails and the fix is not obvious, the example is the worked answer:

| Gate item | The example that shows the good shape |
| --- | --- |
| C5 (validate at boundary), D7 (malformed input) | Topic 1 |
| C6 (error contract), D8 (mapped failure) | Topic 2 |
| C7 (idempotent retried writes), D12 (round-trip) | Topic 3 |
| C7 with D6 (bounded many/maximum) | Topic 4 |
| D16 (no N+1, production-shaped data) | Topic 5 |
| C5 with D9 (tenant-scoped cache keys) | Topic 6 |
| D15 (retries observed, DLQ observed) | Topic 7 |
| C7 with D12 (atomic counters) | Topic 8 |
| C11, G2, H9 (secrets) | Topic 9 |
| C8 with D11 (logs) | Topic 10 |
| D14 (flag both states), G11 (removal date) | Topic 11 |
| B7 (fakes at boundaries) | Topic 12 |

The examples carry the shapes; the gates carry the proof that a given change used them.
Reviewers citing a failing item should link both: the item for the requirement, the
topic for the fix.

## Scaling the gates to the change

The gates are one discipline at every size; the sizes differ only in how long each item
takes and how many gates run.

- **The one-line fix.** A, B (or its recorded exception per R-BLD-18), C plus one
  language subsection, D1/D3/D4/D11, H. Five gates, one coffee. The temptation is
  skipping H "because it is small"; the delivery note for a one-line fix is five lines,
  and it has caught five-line PRs that broke prod.
- **The endpoint.** A through D and H, with B's contract matrix and D's boundary list at
  full length. This is the shape the sheets were written around.
- **The refactor.** E joins, and E3 is the item that decides whether the change was
  really a refactor: if tests had to change, it was not.
- **The upgrade or config change.** F or G joins, and D is re-entered from D1 (boot in a
  real environment), because these changes fail in loading, not in logic.
- **The risky rollout.** All of the above plus D14 and G11, and the kill switch rehearsed
  before ship (R-BLD-54), not after the incident.

A change that does not fit a size is two changes (R-BLD-05); split it, sheet it twice.

## Marking anti-patterns: what a decorated gate looks like

These are the shapes a gate sheet takes when it stops being an instrument and becomes a
form. Each one has appeared in real reviews; each is caught by the same cure, reading the
evidence.

- **The wall of PASS.** Twenty items, no evidence lines, handed over in ninety seconds.
  The cure: H7 (no claim without output) marks the sheet itself FAIL.
- **The future PASS.** "PASS -- will attach output tonight." The evidence exists at
  handover or the mark is FAIL; intentions are not artifacts.
- **The universal N-A.** Ten N-A reasons that all reduce to "did not get to it". The
  cure: the one-sentence rule; if the sentence cannot be written, the mark is FAIL.
- **The inherited sheet.** Last week's marks for this week's change. The cure: the sheet
  header carries the date and the commit it marks.
- **The shrugging FAIL.** "D16 FAIL (perf is fine though)". A FAIL with a contradiction
  is not a FAIL, it is an unverified claim; either the evidence says fine, or the mark
  stands and the fix begins.
- **The bonus gate.** Items invented mid-review to block a change for unrelated reasons.
  The cure: items come from this file; new requirements become tickets or maintenance
  proposals, not improvised marks.

## Keeping this file maintained

- **Items earn their place by catching defects.** A new item needs a rule citation
  (R-BLD-xx or PR-xx), an evidence hint, and the incident or review pattern that
  motivates it. Items without a catch record are retired after a quiet quarter.
- **Evidence hints are part of the item.** An item whose evidence cannot be named is a
  slogan, not a gate item; sharpen the hint before adding the item.
- **Language subsections grow from recurring review comments**, three occurrences make a
  rule of thumb (R-BLD-44), ten make an item. Keep each subsection to ten to twelve
  items; the subsection is a gate, not a style guide.
- **Worked examples age out with their tickets.** When the ticket ids in a worked example
  stop meaning anything to the team, replace the example with a newer change's sheet.
- **The marking rule changes last.** PASS/FAIL/N-A and the four honesty rules are the
  contract every other file cites; changing them requires touching the rule catalog's
  exception wording and the workflows' evidence block, so do it once, deliberately.
- **Keep every character ASCII**: arrows are `->`, dashes are `--`, marks are plain
  brackets, so the sheets print and diff cleanly everywhere.
- **Cite, do not restate.** Items point at rules and examples; where this file and the
  rule catalog disagree, the catalog wins and this file gets the fix.

## The point of the gates

The gates exist for one sentence at handover: "here is what was proven, here is what was
not, and here is what the server enforces regardless of the client." Everything above --
the marks, the evidence hints, the worked examples, the anti-patterns -- is machinery for
making that sentence true and cheap to say.

A change that cannot say that sentence is not a smaller failure; it is an unknown,
presented as a known, with an on-call rotation attached. The sheet is how the unknown
becomes visible while it is still a checkbox instead of an incident. Fill it honestly,
fail it early, fix it fast, and the gates do what the rule catalog promises: they make
the cheapest moment to prevent a defect coincide with the moment the defect is easiest to
see.

---

## Appendix A: Worked example -- a filled Gate H

The reporting gate closes every change; here it is for the export-limit change, so the
full A-B-D-H set can be read as one handover. The evidence lines cite what earlier gates
produced, which is how Gate H is supposed to stay fast.

```
Gate H -- Reporting          Change: EXP-231 export limit  Date: 2025-06-14

H1. PASS  Delivery note: PR #4312 description, evidence-block shape.
H2. PASS  AC-1 -> Gate D D3 first line; AC-2 -> Gate D D3 second line.
H3. PASS  Verified: 41 tests (output in note), manual export runs (D2),
          two-identity check (D9), DB-down 503 (D8), recovery (D10).
H4. PASS  Not verified: full-day soak on real traffic; reason: staging only,
          tenant copy slot 2025-06-17 (ticket EXP-238 tracks it).
H5. PASS  Risks: limit interact with worker pagination (EXP-237); watch
          metric exports_truncated_total for sudden growth.
H6. PASS  Files: exports/handler.py, exports/schemas.py, config/limits.yaml,
          tests/exports/* (3 files) -- 6 files, matches Gate A's list plus tests.
H7. PASS  Claims: test/lint/build claims carry output tails; deploy claim is
          the staging deploy log link.
H8. PASS  Server still enforces: the limit is checked in the handler from the
          server-side config value; the UI's dropdown max is convenience only.
          Authorization unchanged server-side (403/404 verified in D9).
H9. PASS  Secrets scanned: diff has no credentials; fixtures use "test-"
          prefixed fakes; scan command output attached.
H10. PASS Debug code: removed the temporary print of parsed limits used on
          day one; final diff clean (C8 re-checked).
H11. PASS Docs: config/limits.yaml comment block updated; API reference PR
          linked (doc change included in this PR).
H12. PASS Exceptions: none recorded; no MUST deviation occurred.
H13. PASS Follow-ups: EXP-237 (worker pagination), EXP-238 (soak slot),
          EXP-244 (driver deprecation, from EXP-240's Gate F).
H14. PASS Watch: exports_truncated_total, 422 rate on /exports, worker
          latency p95; owner @mika for the first 48 hours.
H15. PASS Gates run: A PASS, B PASS, C PASS + C.2, D PASS, H PASS; E/F/G not
          run (no structural change, no dependency change, no config change
          beyond the pre-existing limits.yaml value).
H16. PASS N-A audit: B9 (no bug fix), B10 (tests exist), D13/D15 (no
          migration, no queue change), F12/F14 in EXP-240's sheet -- all
          have reasons; none hides an obligation.

Gate H result: PASS (16/16)
```

## Appendix B: Worked example -- a filled Gate G

Config changes are the quietest gate and the most dangerous to skip. Here is Gate G for
"add the export limit to the shared config" -- the same change, at the moment the config
value landed.

```
Gate G -- Config change      Change: EXP-231 limits.yaml   Date: 2025-06-13

G1. PASS  Diff in PR: limits.yaml gains exports.max_limit: 500 with comment;
          old value (absent) visible in the diff.
G2. PASS  No secret values: the limit is a number; no secret names added
          either (this key needs no secret store entry).
G3. PASS  Documented: name exports.max_limit, type int, range 1-1000,
          default 500 (absent -> fail-closed to 500), owner @mika.
G4. PASS  Fail-closed: with limits.yaml removed entirely, the handler uses
          the built-in restrictive default 500 and logs a boot warning;
          it does not run unlimited.
G5. PASS  Validated at read: schema rejects max_limit: -5 and "abc" at boot
          with the variable named in the error; tried once each.
G6. PASS  Parity: dev 500, staging 500, prod 500 (deliberately equal until
          EXP-238's soak); names only, no secret values anywhere.
G7. PASS  Transition: with the key absent the service behaves exactly as
          before (old value = unlimited); with the key present, new behavior.
          Both runs exercised (also recorded as D14).
G8. PASS  Real environment: compose boot with the key present; export run
          honored 500; recorded in D2/D3 of the Gate D sheet.
G9. PASS  Rollback: delete the key (one-line revert, owner @mika); rehearsed
          by deleting it locally and re-running.
G10. PASS Read path: the value is snapshotted at boot into the handler's
          config object; no per-request file reads.
G11. N-A  Not temporary: this limit is permanent product behavior, not a
          bypass or a migration toggle; no removal date applies.
G12. PASS Interactions: worker concurrency (4) x request limit unchanged;
          the export limit bounds rows per run, reducing load; no pool
          arithmetic changes.
G13. PASS Security Gate: run per collestro-secure for the config change;
          result clean, referenced in the note.
G14. N-A  No dashboard or alert referenced limit keys before this change;
          the new exports_truncated_total alert is added in this PR.

Gate G result: PASS (12 PASS, 2 justified N-A)
```

## Appendix C: Evidence cookbook

What "counts" as evidence for the items people most often hand-wave. The rule: a
different person, given only the evidence line, must reach the same conclusion.

| Item | Weak evidence (does not count) | Evidence that counts |
| --- | --- | --- |
| D1 run the app | "It runs" | The compose/start command + the URL that answered |
| D4 tests and lint | "All green" | The command + the passed/failed tail of output |
| D9 two identities | "Authz is fine" | Both identities' names and both responses (200/403/404) |
| D12 round-trip | "The API returned 200" | The row/document inspected, with its key and fields |
| C5 boundary validation | "I validate it" | The schema named + one malformed request and its 422 body |
| C8 no dead code | "I checked" | The search command run on the final diff, clean |
| C11/G2 secrets | "No secrets added" | The scan or read-through result naming what was searched |
| D16 performance | "Feels fast" | Dataset size + measured latency/query count, before and after |
| F9 boot with new version | "Compiled fine" | Boot log line + one exercised request through the affected path |
| G8 config in real env | "Config loads" | The environment, the applied value, the observed behavior |
| H8 server enforces | "Client checks exist" | The server-side code path named; the client behavior called convenience |

When the evidence for an item is a screenshot, name what the screenshot must show, so a
reviewer can check it in five seconds instead of squinting for five minutes.

## Appendix D: Running the gates with an AI agent

The workflows file describes agent-assisted mode (section 13); the gates fit it directly,
because a gate sheet is exactly the artifact an agent can produce honestly or dishonestly.
Four rules keep it honest:

1. **The agent fills marks only with artifacts it can reproduce.** A PASS on D4 must
   include the command the agent ran and its output; "tests pass" from memory or from an
   earlier session is FAIL, same rule as for humans (R-BLD-59).
2. **N-A requires a fact, not an inference.** "D15 is N-A" needs the agent to show why no
   queue is involved (the diff, the dependency list from Gate A), not to assume it.
3. **The agent states what it could not do.** If it cannot start the app or stop a
   database, D1 and D8 are FAIL with the reason, and the human runs them. The agent
   handing over "the rest is verified" without the environment evidence is the classic
   decorated gate.
4. **The human reviews the sheet before the diff.** For agent-produced changes, the sheet
   is the fastest way to find the hallucinated verification: every evidence line that
   cannot be re-run by the reviewer demotes the whole sheet to suspect.

The agent is also useful in the other direction: given the empty gate and the diff, a
good agent drafts the evidence lines (commands to run, searches to show) that the human
then executes and confirms. The marks still come from executed reality, in either
direction.

## Appendix E: Glossary of gate terms

- **Gate.** A printable checklist for one moment in the build workflow, with binary
  result per item and per gate.
- **Item.** One checkable requirement, citing its rule (R-BLD-xx or PR-xx) and carrying
  an evidence hint.
- **Mark.** PASS, FAIL, or N-A, per the marking rule.
- **Evidence.** The artifact that a different person can use to reach the same
  conclusion: a command with output, a named test, a row inspected, a screenshot of a
  named thing.
- **Evidence hint.** The form's guidance for what evidence counts, written per item.
- **Honest N-A.** An N-A whose one-sentence reason names a fact about the change; an
  N-A without the reason is graded FAIL.
- **Decorated gate.** A sheet with marks but without evidence; the failure mode this
  file exists to prevent.
- **Gate exit.** The moment the gate's result is recorded: PASS with evidence attached,
  FAIL with handling chosen (fix, exception, descope, ask, or misapplication flag).
- **Not run.** The recorded status of a gate whose subject is absent from the change;
  recorded in Gate H item 15, never implied.
- **Re-run.** Re-execution of affected items after a late change (R-BLD-40); the
  re-run's output replaces the stale evidence.

## Appendix F: The shelf: what to read next in collestro-build

Where to go from this file, by need:

- Need the requirement behind an item: [rules/build-rule-catalog.md](../rules/build-rule-catalog.md),
  cited by R-BLD-xx on every item.
- Need the step-by-step procedure for the change type:
  [workflows/implementation-workflows.md](../workflows/implementation-workflows.md),
  whose section 11 defines the evidence block Gate H summarizes.
- Need the test shape: [references/testing.md](../references/testing.md), Patterns A
  through D, cited by Gate B.
- Need the failure shape in code: [examples/annotated-code-examples.md](../examples/annotated-code-examples.md),
  twelve topics, cited by the pairing table above.
- Need the data and caching controls: the
  [checklists/](.) directory (parts 01 to 03), cited by PR-xx items.
- Need the principles behind the rules: [laws/engineering-laws.md](../laws/engineering-laws.md),
  cited where a rule's edge case needs a reason.
- Need the security posture: the Security Gate in `collestro-secure`, which Gate F, G,
  and H items hand their evidence to.

## Appendix G: Worked example -- a filled Gate C with a language subsection

Gate C is the longest gate, so here is the abridged filled version for the export-limit
change (Python service, hence C.2), showing what PASS evidence looks like for the
agnostic items and the language items together.

```
Gate C -- Implementation + C.2   Change: EXP-231 export limit   Date: 2025-06-13

C1.  PASS  Diff is handler + schema + tests + config comment; no speculative
           framework (the limit is one config read and one comparison).
C2.  PASS  Cause: no server-side cap existed; fix adds the cap at the boundary,
           matching the one-sentence bug explanation ("unbounded export size").
C3.  PASS  States: success, empty (header-only), error (422/403/404/503),
           disabled (flag off); loading belongs to the job (EXP-198).
C4.  N-A  No user-typed form in this slice (API-only change); no input to
           preserve across reloads. Reason: API consumers resend by design.
C5.  PASS  Limit parsed by the pydantic schema (ge=1, le=1000); malformed
           values are rejected 422, never clamped.
C6.  PASS  Failures mapped via the shared to_response edge; D8's 503 body
           shows error=..., no stack (pasted in Gate D).
C7.  PASS  No scope smuggled: pagination improvement went to EXP-237.
C8.  PASS  rg "print\\(|breakpoint\\(" clean on the diff; the day-one debug
           print was removed before review.
C9.  PASS  Follows the module's existing naming (handler functions verb-first,
           schema classes singular).
C10. PASS  No renames or moves in the diff; behavior-only.
C11. PASS  No new secrets; config value is numeric and in-repo.
C12. PASS  One small structural touch (schema extraction) happened while
           green; listed and re-run after.

C.2-1.  PASS  Handler and schema functions typed; CreateExport is pydantic.
C.2-2.  PASS  No bare except; the worker catch is (TransientProviderError,
              PermanentError) as before this change.
C.2-3.  PASS  ruff check . -> clean; mypy exports/ -> clean (outputs attached).
C.2-4.  PASS  No mutable defaults added; `rg "def .*\\[\\]"` clean.
C.2-5.  PASS  DB access stays inside the existing `with` session helper.
C.2-6.  PASS  No print added; logging via the module logger.
C.2-7.  PASS  No new globals; limit value is a boot-time snapshot object.
C.2-8.  PASS  Tests use fixtures; run order-independent (ran with -p
              randomization once, clean).
C.2-9.  PASS  No dependency change in this PR; manifests untouched.
C.2-10. N-A  No async code touched in this slice (sync handler path); reason
              recorded.

Gate C result: PASS (11 PASS, 1 N-A agnostic) + C.2 (8 PASS, 1 N-A, C.2-9 N-A
recorded in Gate F as "no dependency change").
```

The C4 and C.2-10 N-A entries show the abridged sheet's honesty: both name the slice
fact that makes the item inapplicable, and neither hides an obligation that actually
applies.

## Appendix H: Two ready-to-paste sheet templates

For the two most common change shapes, the minimal honest sheet. Copy, fill, attach.

**The one-line fix:**

```
Change: ____________  One-line fix sheet          Date: ____________
A: criteria restated [ ]  callers read [ ]  rollback = revert [ ]
B: regression test failed first [ ]  (or exception: ____________ )
C: cause fixed not symptom [ ]  conventions [ ]  no dead code [ ]
   Language subsection items run: C._ ( ___/___ )
D: app run + exercised [ ]  logs/console inspected [ ]  output attached [ ]
H: verified list [ ]  not-verified list [ ]  files listed [ ]
Result: PASS only when every mark is PASS or justified N-A.
```

**The endpoint:**

```
Change: ____________  Endpoint sheet                Date: ____________
A: criteria [ ]  proof named [ ]  callers [ ]  authz model [ ]
   error contract [ ]  dependencies [ ]  blast radius [ ]  rollback [ ]
B: contract matrix: happy [ ]  validation [ ]  authz [ ]  failure [ ]
   fakes at boundary [ ]  deterministic [ ]
C: schema at boundary [ ]  error mapping [ ]  no N+1 [ ]  bounded query [ ]
   dead code [ ]  subsection C._ ( ___/___ )
D: app run [ ]  ACs demonstrated [ ]  empty/many/malformed [ ]
   two identities [ ]  dep failure [ ]  round-trip [ ]  logs [ ]
H: AC->evidence map [ ]  verified [ ]  not-verified [ ]  risks [ ]
   server enforces [ ]  secrets scanned [ ]  gates-run line [ ]
Result: PASS only when every mark is PASS or justified N-A.
```

Both templates are reductions, not replacements: when a template mark is uncertain, go
back to the full gate above and read the item's evidence hint.

## Appendix I: Common objections and answers

**"The sheet takes longer than the change."** For a one-line fix the sheet is ten marks
and one coffee, most of which the change already earned: you ran it, you wrote the test,
you read the logs. Writing down what you did is not extra work; it is the receipt for
work that was already done.

**"The reviewer does not look at the sheet anyway."** Then the review is the broken part,
not the sheet. The sheet's first job is to make the reviewer's question ("what did you
verify?") answerable by pointing, not re-deriving; its second job is to make skipping
verification visible.

**"We have CI; the gates are redundant."** CI proves the code that ran in CI. It cannot
exercise the permission boundary with two tenants, stop the dependency, or inspect the
logs -- the items that catch the incidents in the cheatsheet. The gates are the checklist
for what only a human at a real environment can do.

**"N-A everywhere means the gates do not fit my change."** Ten justified N-A entries are
a successful sheet: they prove the change's shape was read, not assumed. One unjustified
N-A is where the sheet fails.

**"The gates will grow until they are a style guide."** The maintenance section is the
guardrail: items earn their place by catching defects, and quiet items are retired with
a date. The catalog's "do not widen scope with rules" applies here verbatim.

**"An agent could fill this in."** An agent can draft it; only executed reality fills it
(see Appendix D). The sheet that the agent filled from inference is the decorated gate
with extra steps.

**"This is process for process's sake."** The process is one sentence long: state what
was proven, state what was not, and make the server, not the client, the enforcement
point. The sheets are that sentence, itemized so it cannot quietly shrink.

## Appendix J: Quick gate-selection decision tree

Which gates run for a given change, decided in six questions. When two answers apply,
run both sets; when none applies cleanly, split the change (R-BLD-05) and decide again.

```
START: a change exists (or is about to)
  |
  +- Is it behavior-neutral only (moves, renames, extractions)?
  |    +- yes -> A (light) + B (tests green) + C + E + D(smoke) + H
  |    +- no  -> continue
  |
  +- Does it add or change a dependency?
  |    +- yes -> add F, and re-enter D at D1 after the upgrade
  |    +- no  -> continue
  |
  +- Does it add or change config, flags, or environment values?
  |    +- yes -> add G, and re-enter D at D1 with the new values
  |    +- no  -> continue
  |
  +- Does it touch a shared write path (money, counts, inventory)?
  |    +- yes -> D at full length (D12, D9 are the ones that matter)
  |    +- no  -> continue
  |
  +- Is it a bug fix?
       +- yes -> B2 and B9 are the load-bearing items; the regression test
       |        failed first, or the sheet says why no test exists
       +- no  -> standard set: A + B + C(+ subsection) + D + H
       |
       +- Finally: H always runs, for every change, no exceptions.
```

## Appendix K: The reviewer's five-minute gate check

The reviewer's job with a filled sheet is not to re-do the change; it is to find the
decorated gate. Five minutes, in order:

1. **Read the summary line** (Gate H item 15). Which gates ran, which did not, and do
   the not-run reasons match the diff's shape? A diff that touches config with "G not
   run" is found here.
2. **Scan for N-A density and reasons.** Every N-A has a sentence; any sentence that
   reduces to "did not get to it" demotes the sheet. More than a third N-A means the
   sheet's scope was wrong, not that the change was bad.
3. **Pick the three riskiest PASSes and demand their evidence.** For a write path: D12
   (round-trip), D9 (two identities), D8 (dependency failure). Evidence that is not
   reproducible on request demotes those items to FAIL.
4. **Check H8 (server enforces) against the diff.** This is the item most often PASSed
   on vibes. The enforcement code must be server-side and named.
5. **Re-run one command, verbatim.** Any one. If it does not reproduce the claimed
   output, the sheet is suspect as a whole, and the review becomes a verification
   session rather than a read-through.

The reviewer's output is one of three: approved (gates PASS and evidence spot-checks
hold), changes requested (specific items FAIL with the evidence gap named), or escalated
(an item exceeds the reviewer's authority -- the same four fields as an exception).

## Appendix L: Where each gate sits in the workflow files

For orientation only -- the authoritative sequencing lives in the workflows file; this
table shows which workflow steps this file's gates instrument. It is a map, not a
mandate.

| Workflow (implementation-workflows.md) | Gates that instrument it |
| --- | --- |
| 1. Backend endpoint | A, B, C(+subsection), D, H |
| 2. UI feature slice | A, B, C(+subsection), D, H |
| 3. Bug fix with regression test | A(light), B (B2, B9 heavy), C, D, H |
| 4. Dependency upgrade | A(light), B, F, D (re-entered), H |
| 5. Configuration change | A(light), G, D (re-entered), H |
| 6. Schema change | A, B, C, D (D13 heavy), H |
| 7. Feature behind a flag | A, B, C, D (D14 heavy), G (flag config), H |
| 8. Generated-code integration | A, B, C, D, H (H11 heavy: docs) |
| 9. Docs-only change | H only (with honest marks) |

Reading the table bottom-up is the fastest scope sanity check: if a change claims to be
docs-only (row 9) but its diff would fail rows 1 through 8's gates, it is not a docs-only
change, and the sheets are how that is noticed before the merge instead of after.

## Appendix M: Change log for this file

- Initial set: eight gates (A through H), the marking rule, the mapping to collestro
  Gate 1-7, five worked examples (A, B, C, D, F, G, H), the incident-to-item cheatsheet,
  the evidence cookbook, and the appendices. Language subsections: JavaScript and
  TypeScript, Python, Go, Kotlin.
- Maintenance rule for this log: every addition or retirement of an item lands here with
  a date and a one-line reason, so the next reader can tell a fresh gate from a stale one.

## Closing

Print the gate, do the work the items describe, mark what happened, attach what proves
it, and hand over a change whose verification is a fact rather than a feeling. That is
the whole practice. The gates are not there to slow the change down; they are there to
make the fastest possible path to "honestly done" the default one, for humans and for
the agents working alongside them.

## Appendix N: Training drill: one item per day

The gates stick fastest when each item is met once, deliberately, in real work. A
two-week drill that turns the sheet from a form into a reflex:

- **Day 1, A2.** For today's change, write "Proof = ..." as the first artifact, before
  any code. Notice how the proof decides the test shape before the implementation does.
- **Day 2, A3.** Run the caller search for one module you are about to edit and read one
  caller end to end. Notice at least one contract you did not know the module carried.
- **Day 3, B2.** Run the first test before implementing and paste the failure. Notice
  how often the failure is not the expected one (a fixture, an import) and what that
  saves you from trusting later.
- **Day 4, C5.** Pick one request field and move its validation from the handler body
  into the schema. Notice the handler lines that delete.
- **Day 5, C8.** Grep your own last diff for console/print/debugger and count what
  survived. Fix the survivors; feel the difference in the next read-through.
- **Day 6, D5 and D7.** Exercise the empty state and one malformed request against
  today's endpoint, on purpose. Notice which one returns the surprise.
- **Day 7, D9.** Do the two-identity check once. If a second tenant is not available,
  file the ticket that makes it available; that ticket is itself Gate A evidence next
  time.
- **Day 8, D11.** After exercising the change, read your own log lines as an on-call
  would, cold. Anything you cannot act on from the line alone is a logging defect.
- **Day 9, D12.** Inspect one row in the database that your change wrote, and match it
  to the response your API returned. Differences are the bugs that round-trip checks
  exist for.
- **Day 10, E1 and E3.** Refactor one small function with tests run after each step and
  no test edits at all. If a test needed an edit, that was a behavior change wearing a
  refactor's name.
- **Day 11, F2.** Read one changelog for a dependency you use. Note one deprecation that
  will eventually be yours.
- **Day 12, G4.** Remove one config value locally and boot. If the service started
  permissive, that is a defect in the default, found on purpose.
- **Day 13, H4.** Write the not-verified list before someone asks for it. Notice the
  temptation to soften it, and resist; the list is the credibility of the whole note.
- **Day 14, H16.** Audit your N-A reasons out loud. Anything you would not say to the
  on-call engineer is graded FAIL.

After the drill, the full sheets take a fraction of the day-one time, because every item
has a body memory behind it.

## Appendix O: What each gate's exit statement sounds like

Each gate has an exit sentence; if the sentence cannot be said truthfully, the gate is
not passed, whatever the marks say.

- **Gate A:** "I can name the outcome, the proof, the callers, and the rollback, and I
  have not written a line yet."
- **Gate B:** "A test that failed for the expected reason now exists, and it pins
  behavior I named before the code."
- **Gate C:** "The boundary validates, the errors speak the contract, nothing dead
  remains, and the language subsection is clean."
- **Gate D:** "I ran it where it will run, hit the boundaries on purpose, watched the
  logs, and I can show every observation on request."
- **Gate E:** "Structure moved, behavior did not, tests stayed untouched and green
  throughout."
- **Gate F:** "The dependency changed alone, its changelog was checked against our
  usage, the environment was booted with it, and reverting is one command."
- **Gate G:** "The config is reviewed code, its default is fail-closed, its absence is
  a boot failure or a restrictive branch, and the old value still works."
- **Gate H:** "Here is what was proven with outputs, here is what was not and why, and
  the server enforces the rules regardless of the client."

The exit statements are also the fastest way to teach the gates: a new engineer who can
say all eight sentences truthfully has internalized the sheet.

## Appendix P: Frequently confused pairs

- **FAIL vs N-A.** FAIL means the obligation applies and is unmet; N-A means the
  obligation does not apply. "No tests were added" is FAIL on B1 and only N-A on the
  migration item.
- **Not run vs N-A.** "Not run" is the status of a whole gate whose subject is absent
  (Gate F for a change with no dependency diff); N-A is the status of an item inside a
  gate that ran. Gate H item 15 records not-run gates; item 16 audits N-A reasons.
- **Evidence vs narration.** "I checked the row" is narration; "row 8123:
  status=succeeded, row_count=50, via psql output in the note" is evidence.
- **Refactor vs rewrite.** A refactor is E-gated: tests untouched, steps green. If the
  tests must be rewritten to keep passing, the change is a behavior change and owes the
  full A-through-D sheet.
- **Smoke vs verification.** Booting the app is D1, the entry ticket; hitting the
  boundaries with observations is the gate. A boot alone never PASSes Gate D.
- **Client convenience vs server enforcement.** H8. A client-side maximum length is
  convenience; the server-side schema check is the enforcement. PASS requires the second,
  whatever the first.
- **Exception vs habit.** A recorded exception names rule, reason, compensating check,
  and owner, once. The same exception every week is a habit of skipping, and habits go
  through the FAIL path, not the exception path.

## Appendix Q: The pocket card

The whole file, compressed to what fits beside a keyboard. When there is no time for a
sheet, there is still time for the card:

```
BEFORE:  criteria? proof? callers? slice? rollback?
TEST:    failing first?  failed for the expected reason?  behavior-named?
BUILD:   validate at the boundary?  typed errors?  atomic writes?
         bounded queries?  no dead code?  secrets in env only?
VERIFY:  ran it where it runs?  empty/many/malformed/slow/denied?
         two identities?  logs read?  row round-tripped?
REFactor: green throughout?  tests untouched?  one step at a time?
DEP/CFG: one at a time?  changelog?  fail-closed?  boot verified?
         rollback real?
REPORT:  verified with outputs?  not verified with reasons?
         server still enforces?  no secrets?  no debug?  ACs mapped?
MARKING: empty = FAIL.  PASS without evidence = FAIL.
         N-A needs a one-sentence fact, or it is FAIL.
```

If only three items survive compression, keep D9 (two identities), D12 (round-trip the
writes), and H4 (the honest not-verified list): they are the three that most often stand
between a green pipeline and a bad week.

The card is a reminder, not a substitute; when any line is uncertain, the full gate
above has the evidence hint that makes the line decidable.
