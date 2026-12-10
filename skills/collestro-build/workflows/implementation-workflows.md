# Implementation Workflows

Part of `collestro-build`. This file contains nine step-by-step procedures for the task
types that make up most building work. Each workflow states its purpose and preconditions,
renders its decision points as a decision tree, lists numbered steps with a per-step
verification, and closes with deliverables, failure points, and exit criteria. The workflows
apply the rules in [rules/build-rule-catalog.md](../rules/build-rule-catalog.md) by number;
they never restate rule text. The test shapes they refer to live in
[references/testing.md](../references/testing.md); the storage and data controls they refer
to live in the [checklists/](../checklists/) directory.

## Table of contents

- [How to use these workflows](#how-to-use-these-workflows)
- [1. Implementing a backend endpoint](#1-implementing-a-backend-endpoint)
- [2. Implementing a UI feature slice](#2-implementing-a-ui-feature-slice)
- [3. Bug fix with regression test](#3-bug-fix-with-regression-test)
- [4. Dependency upgrade, safely](#4-dependency-upgrade-safely)
- [5. Configuration and environment change](#5-configuration-and-environment-change)
- [6. Database schema change (expand-contract with backfill)](#6-database-schema-change-expand-contract-with-backfill)
- [7. Feature behind a flag](#7-feature-behind-a-flag)
- [8. Generated-code integration](#8-generated-code-integration)
- [9. Docs-only or migration-only change](#9-docs-only-or-migration-only-change)
- [10. Choosing between workflows](#10-choosing-between-workflows)
- [11. The evidence block: a delivery-note template](#11-the-evidence-block-a-delivery-note-template)
- [12. What these workflows do not cover](#12-what-these-workflows-do-not-cover)
- [13. Running a workflow in agent-assisted mode](#13-running-a-workflow-in-agent-assisted-mode)
- [14. Workflow-to-rule map](#14-workflow-to-rule-map)
- [15. The pre-flight checklist](#15-the-pre-flight-checklist)
- [16. Cross-workflow invariants](#16-cross-workflow-invariants)
- [17. Symptoms that you picked the wrong workflow](#17-symptoms-that-you-picked-the-wrong-workflow)
- [18. The terse evidence block for small changes](#18-the-terse-evidence-block-for-small-changes)
- [19. Keeping this file maintained](#19-keeping-this-file-maintained)
- [20. Workflow interlocks](#20-workflow-interlocks)
- [21. Timing and interruption recovery](#21-timing-and-interruption-recovery)

## How to use these workflows

- **Pick one workflow per change.** A change that seems to fit two workflows (a flag-guarded
  endpoint, an upgrade plus a fix) is usually two changes (R-BLD-05); run each workflow
  separately, in sequence, each with its own evidence block.
- **Steps are sequential; verifications are per-step.** Do not batch verification to the
  end. A step that fails its verification stops the workflow until the issue is fixed or
  explicitly deferred with a stated reason in the note.
- **Rule citations are binding.** An `R-BLD-XX` reference points into
  [rules/build-rule-catalog.md](../rules/build-rule-catalog.md); where a step and a rule
  appear to disagree, the rule wins and the deviation is recorded, not argued away.
- **Missing prerequisites are work, not excuses.** A missing test runner, a missing error
  contract, a missing second test tenant: each is part of the slice, and building it is a
  step, not a skip.
- **Every workflow ends in the evidence block** (section 11): what was verified with output,
  what was not verified with reasons, files accounted for, risks named, and every acceptance
  criterion mapped to its evidence (R-BLD-55 to R-BLD-60).
- **Where to start if you read nothing else.** Sections 3 (bug fix), 1 (endpoint), and 2 (UI
  slice) cover the majority of daily work; section 11 is the shared ending of all nine.

---

## 1. Implementing a backend endpoint

**Purpose.** Turn a stated capability into an endpoint whose input is validated at the
boundary, whose failures are expressed in the surrounding API's error contract, and whose
tests cover the contract's four quadrants: happy path, validation, authorization, and
dependency failure. The endpoint lands as one slice - schema, handler, and tests in one
change - and the change closes with an evidence block a reviewer can re-run line by line.
The workflow is written for HTTP; the same shape applies to RPC handlers with the
transport's equivalents substituted (status codes become codes, middleware becomes
interceptors).

### Preconditions

- Acceptance criteria re-read and the proof method named (R-BLD-01, R-BLD-03); the outcome
  is observable - "a logged-out visitor submitting the form receives a confirmation and no
  email" - not "add an endpoint".
- The endpoint's place in the API is known: route, prefix, version, and whether its response
  extends an existing contract or creates a new one (R-BLD-07).
- The error contract is known: the codes, field names, and safe messages other endpoints
  already use (R-BLD-24). If the API has none, defining one is part of this slice and is
  stated as such in the note.
- The authorization model is known: which roles may call the endpoint, and how to obtain a
  second identity - ideally a second tenant - for the two-identity check (R-BLD-35).
- Dependencies the handler will touch (database, cache, downstream services) are named, and
  each can be run locally, faked in-process, or safely stopped in the test environment
  (R-BLD-15, R-BLD-36).
- The test runner exists, or its absence was resolved per
  [references/testing.md](../references/testing.md): one standard runner for the language,
  one config file, no coverage tooling yet.

### Inputs and outputs

| Direction | Content |
| --- | --- |
| Inputs | Acceptance criteria, the error contract, the authorization model, the named dependencies and their failure modes. |
| Outputs | The endpoint with a typed schema, the contract-matrix tests, the failure mapping with correlation ids, and the completed evidence block. |

### Decision tree

```text
START: new or changed endpoint
  |
  +- Endpoint already exists?
  |    +- yes, change is additive (new optional field or param)
  |    |     -> extend the schema; keep the old shape; record the
  |    |        contract addition in the note (R-BLD-07)
  |    +- yes, change is breaking (renamed field, new required param)
  |    |     -> STOP: version the endpoint or coordinate consumers
  |    |        first; in-place breakage violates Hyrum's Law
  |    +- no -> new endpoint; continue below
  |
  +- Handler is a thin pass-through (no rules, no writes)?
  |    +- yes -> reduced contract matrix: happy path + authz only
  |    |        (Pattern B, reduced, in references/testing.md)
  |    +- no  -> full contract matrix (step 6)
  |
  +- Does the endpoint write data?
       +- yes -> decide the transaction boundary before coding;
       |        multi-table writes are atomic (PR-008 in the
       |        data readiness checklists)
       +- no  -> read-only path; still verify there are no
                 hidden writes (caches, counters, audits)
```

### Steps

1. **Restate the contract.** Before any code, write three things at the top of the delivery
    note draft: the acceptance criteria, the proof method for each, and the response shape
    clients will rely on - field names and types, not the whole JSON. If the response shape
    is not stated anywhere, writing it down is the step's real output. Verify: the draft
    names every criterion and the command or test that will prove it (R-BLD-01, R-BLD-03).

2. **Read the neighborhood.** Read the route module, the service and model layers the
    handler will call, and the existing tests for both; then search for callers of anything
    this change extends. In dynamically typed code, treat the search as incomplete and plan
    a runtime exercise for scheduled or background callers. Verify: the note lists every
    caller with a verdict - unaffected, or changed in this slice (R-BLD-02, R-BLD-07).

3. **Define the request schema at the boundary.** Write the typed request model first:
    fields, types, ranges, defaults. Wire it into the route so malformed input is rejected
    before any handler logic exists. This is deliberately before the handler: the schema is
    the endpoint's first behavior, and the 4xx path is part of the contract. Verify: sending
    a malformed body now returns the mapped 4xx in the error contract's shape - tested, not
    assumed (R-BLD-23).

```python
class SignupIn(BaseModel):
    email: EmailStr
    accepted_terms: Literal[True]
```

4. **Write the happy-path test, red for the right reason.** One test: valid request, assert
    the status and the response fields clients rely on. Run it and read the failure: it must
    be the missing behavior - a missing route, a missing return - not an import error or a
    fixture that never loaded. Verify: the red output is quoted in the note with its reason
    (R-BLD-09, R-BLD-10, R-BLD-12).

5. **Implement the smallest handler.** The least code that turns the test green: validate,
    call the service or query layer, return the response. No anticipated parameters, no
    unused branches, no abstraction for a second case that does not exist (R-BLD-19). Run
    the scoped suite, not just the new test, so the change is known to have broken nothing
    nearby. Verify: the happy-path test is green and the scoped suite passes (R-BLD-31).

6. **Complete the contract matrix.** Add, in this order: validation tests, one per
    invalid-field class, each asserting the mapped 4xx and the specific error; the
    authorization matrix - the allowed role succeeds, the disallowed role gets 403 (not 404,
    not 500), and the other tenant's data appears nowhere in the body; and, for write
    endpoints, a replayed-duplicate test proving idempotency. Verify: the two identity
    requests were actually sent over the wire, and both responses are quoted in the note
    (R-BLD-14, R-BLD-35).

```bash
curl -s -H "Auth: $ALICE" .../orders/$BOB_ORDER_ID | jq '.error.code'                  # -> forbidden
curl -s -H "Auth: $BOB"   .../orders/$BOB_ORDER_ID -o /dev/null -w '%{http_code}\n'    # -> 200
```

7. **Map the failure paths.** For each dependency the handler touches - database, cache,
    downstream service - induce one real failure: stop the container, revoke the token,
    black-hole the port. Observe that the response matches the error contract with a
    correlation id, and that the same id appears in the logs. Client-visible internals in
    the body are a defect here, not a nitpick. Verify: the induced-failure observation is in
    the note, with the method used to induce it (R-BLD-36, R-BLD-24).

8. **Run the application and exercise the boundaries.** Start the app in a real environment
    and send real requests: the happy path, plus the boundary set that applies - empty
    collection, maximum size, malformed input, denied permission. Inspect the server logs
    afterward for new warnings and errors, and note the pre-existing ones as pre-existing.
    Verify: one observation line per boundary in the note, and the log inspection reported
    even when it is clean (R-BLD-32, R-BLD-34, R-BLD-33).

9. **Close with the evidence block.** Assemble the note: verified list with output,
    not-verified list with reasons, the file list accounted for, the risks, and the
    criterion mapping. If review or a late edit touches the endpoint - a rename, a conflict
    resolution, a fixup - re-run steps 5 through 8 for the affected area before the note is
    finalized; evidence must postdate the last edit (R-BLD-40, R-BLD-55 to R-BLD-60).

### Deliverables

- The endpoint: route, typed request schema, handler, and response schema, in one focused
  change.
- The contract matrix tests: happy path, one test per validation class, authorization with
  two identities, replay test for writes.
- The failure mapping: exceptions translated to the error contract with correlation ids,
  plus the induced-failure evidence for each dependency.
- The application-run evidence: boundaries exercised, logs and (for client-facing paths)
  network inspected and reported.
- The delivery note with the complete evidence block, including the caller list from step 2.
- The endpoint's documentation entry, including any new error codes introduced.

### Failure points

| Failure | Where it happens | Correction |
|---|---|---|
| Handler validates with scattered ad-hoc checks | Step 3 | Move validation to the boundary schema; the domain trusts its inputs (R-BLD-23). |
| Authorization verified by reasoning about the guard | Step 6 | Send the two-identity requests and observe the responses (R-BLD-35). |
| Error bodies leak driver text or stack traces | Step 7 | Map exceptions to the contract; log rich detail internally only (R-BLD-24). |
| Tests assert the whole JSON snapshot | Step 4 | Assert the fields clients rely on; rewrite at the observable layer (R-BLD-11). |
| Happy path green, dependencies never exercised | Step 7 | Induce each dependency's failure once; observe the mapping (R-BLD-36). |
| A breaking change ships disguised as additive | Decision tree | Version the endpoint or coordinate consumers; never edit in place. |
| Evidence predates a late rename or conflict fix | Step 9 | Re-run the scoped verification; the note's timestamps must postdate the last edit (R-BLD-40). |

### Variants

- **RPC handler:** status codes become codes, middleware becomes interceptors, and the four contract quadrants stay exactly as they are.
- **Queue consumer:** the request schema is the message schema; the replay test is the duplicate delivery; idempotency is part of the contract, not an optimization.
- **Webhook receiver:** signature validation is the first boundary; the matrix gains a signature-failure test alongside the replay test.
- **Long-running endpoint:** accept with 202 and a status resource; the happy-path test asserts the accepted shape and the polling contract, and the boundaries move to the status resource.

### Exit criteria

- [ ] All four contract quadrants have tests, or the reduced matrix is justified in the
  note.
- [ ] The two-identity authorization check was exercised over the wire, not reasoned about.
- [ ] Every dependency failure was induced once and mapped to the error contract with a
  correlation id.
- [ ] The application was run; the applicable boundaries were exercised; logs were inspected
  and reported.
- [ ] The scoped suite and lint pass on the final commit, and the evidence postdates the
  last edit.
- [ ] The evidence block is complete: no criterion without evidence or a recorded
  not-verified entry.

### Verification cheat-sheet

```bash
pytest tests/orders -q                    # scoped suite (R-BLD-31)
ruff check src/orders                     # lint
curl -s -X POST localhost:8000/orders -H 'Content-Type: application/json' \
     -d '{"qty": 12, "unit_price": "10.00"}' | jq .total      # happy path
curl -s -X POST localhost:8000/orders -H 'Content-Type: application/json' \
     -d '{"qty": -1}' -o /dev/null -w '%{http_code}\n'         # -> 422
curl -s -H "Auth: $ALICE" localhost:8000/orders/$BOB_ORDER_ID \
     | jq '.error.code'                                        # -> forbidden
docker stop orders-cache && curl -s -o /dev/null \
     -w '%{http_code} %{time_total}\n' localhost:8000/orders   # failure path
docker start orders-cache
```

---

## 2. Implementing a UI feature slice

**Purpose.** Deliver one user-facing feature as a complete slice: the component or flow,
every state it can render - loading, empty, error, disabled, success - the tests that pin
its behavior, and the evidence that it was exercised in the running application. The slice
is cut so a reviewer can read the behavior list and confirm the implementation matches it
line by line. UI work fails differently from backend work: the interface absorbs errors
silently, so this workflow's verifications lean on observing the running app, not only on
the test suite.

### Preconditions

- Acceptance criteria re-read; the user's observable outcome is stated as actor, action, and
  result (R-BLD-01, R-BLD-06).
- The behavior list is drafted before the component: render with real props, the primary
  interaction, each failure state, and the accessibility contract (Pattern A in
  [references/testing.md](../references/testing.md)).
- The API contracts the slice consumes are known, including their error shapes, so the error
  state renders from real error data rather than a canned string (R-BLD-24).
- Test infrastructure exists - a standard runner plus a testing-library setup - or its
  absence was resolved per [references/testing.md](../references/testing.md).
- Design inputs are available: what loading, empty, and error look like, or an explicit
  decision that they reuse the app's existing state patterns.
- A way exists to simulate failure states for real (a request-mocking server, network
  throttling, or a kill switch), because step 7 needs to exercise the error path in the real
  app, not only in tests.

### Inputs and outputs

| Direction | Content |
| --- | --- |
| Inputs | The behavior list, the API contracts including error shapes, the design inputs for loading, empty, and error states. |
| Outputs | The component with all five states, the behavior-list tests, permission-boundary evidence, console and network observations, and the evidence block. |

### Decision tree

```text
START: UI change requested
  |
  +- Does the slice add a new view or flow, or change an existing one?
  |    +- new    -> enumerate the five states now (step 1); the
  |    |            behavior list is the slice's specification
  |    +- change -> read the current render for ALL states first
  |    |            (step 2); a change that covers only success
  |    |            silently regresses the others
  |
  +- Is the data local (no fetch) or remote?
  |    +- local  -> loading state may be trivial; record it as N/A
  |    |            with a reason, not as silence
  |    +- remote -> loading, error, and recovery are required states
  |
  +- Does the flow accept user input?
       +- yes -> draft preservation across error and retry is part
       |        of the slice (R-BLD-22); it is tested (step 4)
       +- no  -> record the decision in the behavior list
```

### Steps

1. **Write the behavior list before the component.** One line per observable behavior: what
    the user does and what they see. Include the five states and the accessibility contract
    - accessible names on icon-only controls, label association, keyboard reachability. The
    list is the specification the tests will mirror; writing it first is what forces the
    interface into words. Verify: the list is in the note, and later steps map every line to
    a test or an observation (R-BLD-06, R-BLD-13, R-BLD-21).

2. **Read the surrounding UI.** The parent view, the components and patterns the app already
    uses for loading, empty, and error, and the conventions in force in the styling and
    directory layout. Reuse the app's existing state components before writing new ones; a
    second spinner pattern is a R-BLD-08 violation with a design budget. Verify: the note
    names the reused patterns; any new state component is justified, not accidental
    (R-BLD-08, R-BLD-27).

3. **Write the first failing test: render with real props.** Assert the visible essentials -
    heading text, button labels, the empty state's message - queried by role and accessible
    name, not by class names or DOM shape. Run it and read the failure: it must be the
    missing component, not a missing import or a broken setup. Verify: the red output is
    quoted; the assertions would survive renaming internals (R-BLD-09, R-BLD-10, R-BLD-11).

4. **Write the interaction and state tests.** The primary interaction (click, submit)
    asserting the observable result - the state change, the call payload, the success
    message; each failure state asserting the message, the preserved input, and the offered
    retry; the loading state's render. Keep one behavior per test so failures localize.
    Verify: every line of the behavior list has a test or a stated N/A with a reason
    (R-BLD-12, R-BLD-13, R-BLD-22).

```javascript
test("failed save keeps the draft and offers retry", async () => {
  await user.type(title, "Q3 report");
  server.use(saveError);
  await user.click(save);
  expect(screen.getByRole("button", { name: /retry/i })).toBeEnabled();
  expect(screen.getByDisplayValue("Q3 report")).toBeVisible();
});
```

5. **Implement the component, state by state.** The smallest change that turns the tests
    green, one state at a time, running the tests between states so each state's addition is
    isolated. Wire real error data into the error state; a hardcoded message hides the
    contract the API actually returns. Verify: all state tests green, and no branch exists
    that no test or observation exercises (R-BLD-19, R-BLD-21).

6. **Wire the real data source and verify the permission boundary.** Connect the slice to
    its actual API or store; render it as an allowed user and as a disallowed one - or with
    the slice's permission withheld - and observe both renders. The denied render must be a
    designed state: a message, a disabled control with a reason, a redirect. Verify: both
    renders are observed and described; "it would probably show the error state" is not an
    observation (R-BLD-35, R-BLD-21).

7. **Run the application and inspect the three surfaces.** Exercise the flow for real: the
    happy path, one error path (throttle the network or trigger the mocked failure), and a
    reload mid-flow. Then inspect the browser console and the network traffic: silent failed
    requests, duplicate calls, unhandled rejections, and retry loops are the defects the
    rendered page hides. Verify: observations recorded, including "console clean" and "no
    duplicate requests" when true (R-BLD-32, R-BLD-33).

8. **Check the accessibility contract by hand.** Keyboard-only pass through the flow: reach
    every control by tab, activate by enter or space, confirm focus is visible and the order
    is logical. Automated role assertions make this cheap but do not replace it; a modal
    that traps focus is found by hands, not by queries. Verify: the pass is noted with the
    path taken; failures found are fixed in this slice (Pattern A in
    [references/testing.md](../references/testing.md)).

9. **Close with the evidence block.** Assemble the note: verified list with outputs,
    not-verified with reasons - the browser matrix, the screen-reader pass, and real
    slow-network conditions are common honest entries here - files accounted, risks,
    criterion mapping. Late edits re-trigger the affected steps and refresh the evidence
    (R-BLD-40, R-BLD-55 to R-BLD-60).

### Deliverables

- The component or flow, with all five states implemented and reachable.
- The behavior list as tests: render, interaction, failure states, and accessibility
  assertions, one behavior per test.
- The permission-boundary evidence: the allowed and the denied renders, both observed.
- The application-run evidence: console and network observations from the real exercise.
- The delivery note with the evidence block and the behavior-list mapping.
- Any new shared state components justified against the app's existing patterns.

### Failure points

| Failure | Where it happens | Correction |
|---|---|---|
| Only the success state is implemented | Step 5 | Implement and test the five states; error renders from real error data (R-BLD-21). |
| The error path clears user input | Step 4 | Preserve drafts across failure and retry; assert the value survives (R-BLD-22). |
| Tests assert class names or internal state | Step 3 | Rewrite by role, accessible name, and visible text (R-BLD-11). |
| Denied permission crashes the view | Step 6 | Design the denied state; verify it with a disallowed identity (R-BLD-35). |
| Console errors absorbed by the UI | Step 7 | Inspect console and network; fix or report what is found (R-BLD-33). |
| New one-off loading and error components | Step 2 | Reuse the app's existing state patterns (R-BLD-08, R-BLD-27). |
| Keyboard unreachable control discovered late | Step 8 | Fix in-slice; the accessibility contract is part of the behavior list (step 1). |

### Variants

- **Form-heavy slice:** draft persistence and validation errors dominate; the preserved-input test (R-BLD-22) is the centerpiece, not a formality.
- **Data-heavy view:** the empty and maximum states need realistically shaped fixtures; decide on pagination or virtualization before implementing, not after the jank.
- **Optimistic UI:** the failure path includes rolling back the optimistic update; test the revert and the restored state, not just the error toast.
- **Embedded widget:** render isolated plus inside the host page's styles; the denied state is usually an unauthorized-embed message, and it is designed like any other state.

### Exit criteria

- [ ] Every line of the behavior list has a test, an observation, or a stated N/A with a
  reason.
- [ ] All five states render correctly, including the denied-permission state.
- [ ] The flow was exercised in the running application; console and network were inspected
  and reported.
- [ ] Keyboard reachability was verified by hand, and failures were fixed in-slice.
- [ ] The scoped tests and lint pass on the final commit.
- [ ] The evidence block is complete, with the behavior-list mapping in place.

### Verification cheat-sheet

```bash
npm test -- src/features/orders --run     # scoped suite
npx eslint src/features/orders            # lint
npm run dev &                             # the real environment
# then: keyboard-only pass; throttle the network for the error path;
# devtools console and network open for the whole flow
```

---

## 3. Bug fix with regression test

**Purpose.** Fix a defect at its cause and prove the fix with a test that observed the
defect: failing against the pre-fix code, passing against the fixed code. The workflow is
deliberately short on coding and long on evidence, because a bug fix's main risks are fixing
the wrong thing (the symptom), fixing the right thing unprovably, and reintroducing the
defect later. It ends by sweeping for siblings: the same defect class in nearby code, which
is where "one bug" turns into "a pattern of bugs".

### Preconditions

- The defect is stated as an observation: what was done, what was expected, what happened
  instead, and in which environment (R-BLD-04).
- The defect has been reproduced at least once, or the unreproducibility itself is
  documented with the differences that were ruled out (R-BLD-04's edge case).
- The affected path can be exercised locally: the route clicked, the command run, the
  message published (R-BLD-32).
- The test runner exists, or its absence was resolved per
  [references/testing.md](../references/testing.md) with a recorded exception if no test
  will be added (R-BLD-18).
- The blast radius surfaces are identified: who else calls the defective code, what data the
  defect may have produced, whether the same pattern exists elsewhere (R-BLD-07).
- If the defect produced bad persisted data, a correction plan exists as its own follow-up:
  the fix stops future damage; data repair is a separate slice with its own evidence.

### Inputs and outputs

| Direction | Content |
| --- | --- |
| Inputs | The defect observation with its environment, the reproduction steps, and the blast-radius surfaces. |
| Outputs | The two-state regression test, the cause fix with its recorded decision, the sibling sweep result, the damage assessment, and the evidence block. |

### Decision tree

```text
START: defect reported or discovered
  |
  +- Reproducible locally?
  |    +- yes  -> capture the baseline observation (step 1)
  |    +- no   -> document attempts + ruled-out differences; do NOT
  |              push a speculative fix to shared paths; if a fix is
  |              forced, guard it behind review of the reproduction
  |
  +- Root cause known?
  |    +- yes  -> fix at the cause (steps 4-6)
  |    +- no   -> read producers of the bad state before editing;
  |              a symptom patch needs a recorded reason (R-BLD-20)
  |
  +- Does the fix change persisted data or a contract?
  |    +- yes  -> add the schema/contract workflow on top of this one
  |    +- no   -> single-slice fix
  |
  +- Is it a production incident (hotfix path)?
       +- yes -> smallest safe mitigation first, then this workflow
       |        in full before the mitigation becomes permanent
       +- no  -> normal slice cadence
```

### Steps

1. **Reproduce and capture the baseline.** Run the affected path and record the exact wrong
    observation: the command, the input, the output, the environment. This is the
    before-picture the fix will be judged against, and the regression test's seed. Verify:
    the baseline observation is quoted in the note, verbatim, including the wrong values
    (R-BLD-04).

```bash
curl -s -X POST /api/orders -d '{"qty": -1}' | jq '.total'
# -> 0.0   (defect: negative quantity accepted, total zeroes out)
```

2. **Write the regression test that fails.** Name it by the behavior that was violated - not
    by the function that misbehaves - and make it fail against the current code for the
    defect's reason, not for a fixture or import reason. Verify: the red run's output is
    quoted and names the defect, not the harness (R-BLD-17, R-BLD-09, R-BLD-10).

```python
def test_negative_qty_is_rejected_with_422():
    r = client.post("/orders", json={"qty": -1})
    assert r.status_code == 422
    assert r.json()["error"]["code"] == "validation_failed"
```

3. **Locate the cause, not the symptom.** Read the producers of the bad state: where the
    invalid value entered, where it was accepted, what downstream code compensated for it.
    The fix belongs at the origin; compensating layers stay or go depending on the cause
    decision. Verify: the note states the cause in one sentence and names the file where it
    originates (R-BLD-20).

4. **Decide the fix location.** Boundary values that should never have entered get boundary
    validation (R-BLD-23); a genuinely reachable state that the domain mishandled gets a
    domain fix; both is common and legitimate. A symptom patch alone - a guard, a retry, a
    swallowed exception - requires a recorded reason why the origin cannot be fixed now.
    Verify: the decision and its reason are in the note (R-BLD-20, section 10 of the
    catalog).

5. **Implement the smallest fix.** The least change that turns the regression test green,
    touching nothing else - no rename, no tidy, no drive-by (R-BLD-19, R-BLD-25). Run the
    scoped suite, not only the new test. Verify: regression test green; scoped suite green;
    the diff contains only the fix (R-BLD-31).

6. **Prove it both ways.** Revert the fix commit's content (not the test) and confirm the
    regression test goes red again; restore the fix and confirm green. This two-state
    property is what makes the test a regression test rather than a wish. Verify: the revert
    check's output is in the note (R-BLD-17).

```bash
git stash -- src/orders/pricing.py && pytest tests/orders/test_qty.py -q
# -> 1 failed   (defect re-observed by the test)
git stash pop && pytest tests/orders/test_qty.py -q
# -> 1 passed
```

7. **Exercise the neighborhood.** Run the application and exercise the fixed path plus its
    boundaries: the value class that broke, its extremes, its malformed cousins. If the fix
    touched a write path, round-trip the data (R-BLD-37); if it touched permissions, run the
    two-identity check (R-BLD-35). Verify: one observation line per boundary, and the logs
    inspected afterward (R-BLD-32, R-BLD-34, R-BLD-33).

8. **Sweep for the same defect class.** Search for the pattern that caused the defect
    elsewhere: the same unvalidated field in sibling endpoints, the same missing guard in
    sibling branches, the same misused call in sibling modules. Each sibling found is either
    fixed in its own slice or filed with the same regression-test shape. Verify: the search
    and its result are in the note; "none found" is a recorded result, not an omission
    (R-BLD-08).

9. **Assess for data damage and contract effects.** If the defect wrote bad rows, produced
    wrong totals, or emitted wrong events, quantify the damage window (first bad write to
    last) and file the correction as its own slice with its own evidence; if the fix changes
    any observable output, check which consumers relied on the old output (Hyrum's Law).
    Verify: the damage assessment or the "no data impact" statement is in the note
    (R-BLD-07).

10. **Close with the evidence block.** Assemble: cause sentence, fix decision, verified list
with output, not-verified with reasons, the sibling sweep result, files accounted, criterion
mapping. Late edits re-trigger steps 5 through 7 for the affected area (R-BLD-40, R-BLD-55
to R-BLD-60).

### Deliverables

- The regression test, named by the violated behavior, proven in both states.
- The fix, at the chosen location, with the cause decision recorded.
- The baseline observation and the boundary exercises from the real application run.
- The sibling sweep result: fixes filed or fixed, each as its own slice.
- The damage assessment or its explicit absence.
- The delivery note with the evidence block and the criterion mapping.

### Failure points

| Failure | Where it happens | Correction |
|---|---|---|
| Fix addresses the symptom; origin keeps producing bad state | Step 3 | Fix at the origin; record a reason if the origin must stay (R-BLD-20). |
| Regression test passes pre-fix (it never observed the defect) | Step 2 | Make it fail by reverting the fix; rebuild the test at the observable layer (R-BLD-11). |
| Test name describes the function, not the behavior | Step 2 | Rename by the violated behavior; the name is the specification (R-BLD-06). |
| The "one-line fix" bundle carries renames and tidy-ups | Step 5 | Split; the fix lands alone (R-BLD-05, R-BLD-25). |
| Bad data already persisted, nobody checks | Step 9 | Quantify the window; file the repair as its own slice. |
| Same defect class exists in siblings, unswept | Step 8 | Search the pattern; file or fix each sibling (R-BLD-08). |
| Evidence gathered before a late tweak | Step 10 | Re-run steps 5-7 for the affected area; refresh the note (R-BLD-40). |

### Variants

- **Data-repair defect:** the fix slice stops future damage; the repair of already-bad rows is its own slice with a dry-run and its own evidence.
- **Defect found by a flaky test:** quarantine the flake first (R-BLD-16), then fix the defect; the regression test pins the deterministic path.
- **Performance defect:** the fix carries before-and-after numbers on production-shaped data (R-BLD-39); the regression test is a budget assertion, marked as such.
- **Cross-team defect:** fix your boundary, file theirs; never patch another service from this slice, and never assume their deploy timing.

### Exit criteria

- [ ] The defect was reproduced and the baseline observation is recorded verbatim.
- [ ] The regression test fails against pre-fix code and passes against fixed code, both
  observed.
- [ ] The fix addresses the stated cause, and the decision (boundary, domain, or both) is
  recorded.
- [ ] The fixed path was exercised in the real application with its boundaries; logs were
  inspected.
- [ ] The sibling sweep ran, with its result recorded in the note.
- [ ] Data impact was assessed or explicitly ruled out.
- [ ] The scoped suite and lint pass on the final commit; the evidence postdates the last
  edit.
- [ ] The evidence block is complete: criterion mapping present, not-verified entries have
  reasons.

### Verification cheat-sheet

```bash
pytest tests/orders/test_qty.py -q                       # red first
git stash -- src/orders/pricing.py \
  && pytest tests/orders/test_qty.py -q                  # defect re-observed
git stash pop && pytest tests/orders/test_qty.py -q      # green again
rg -n "qty" src/orders/ | rg -v test                     # sibling sweep seed
curl -s -X POST /api/orders -d '{"qty": -1}' | jq .total # baseline in logs
```

---

## 4. Dependency upgrade, safely

**Purpose.** Move one dependency from one pinned version to another with the risk managed at
every step: the changelog read against this repository's actual usage, the upgrade isolated
in its own change, the application booted and exercised in a real environment, and the
rollback rehearsed before anything is applied to a shared environment. Upgrades fail quietly
- a default changes, a deprecation lands, a transitive jumps - so this workflow converts
"should be fine" into enumerated, verified verdicts.

### Preconditions

- The current pinned version and the target version are known, and the lockfile is committed
  (R-BLD-51).
- Changelogs or release notes are reachable for every version between current and target
  (R-BLD-49).
- This repository's usages of the dependency are enumerable: a search that lists where its
  API is called (R-BLD-08, R-BLD-02).
- A staging environment exists where the upgraded application can boot and serve real
  traffic paths (R-BLD-53).
- The rollback path is known: the prior pin, the restore command, and roughly how long a
  revert takes (R-BLD-54).
- The scoped test suite runs locally and passes at the current version; if it does not, fix
  that first - an upgrade on red destroys all attribution.

### Inputs and outputs

| Direction | Content |
| --- | --- |
| Inputs | The pinned current version, the target version, changelog access, staging availability, and the current suite's green state. |
| Outputs | The single-dependency upgrade diff with its reviewed lockfile, the breaking-change verdict list, boot and staging evidence, the failure-path check, the rollback line, and the evidence block. |

### Decision tree

```text
START: upgrade dependency X from A to B
  |
  +- How big is the jump?
  |    +- patch only    -> changelog skim for fixes touching usage
  |    +- minor         -> changelog read: deprecations + defaults
  |    +- major         -> full breaking-change enumeration (step 1)
  |
  +- Does any breaking change touch this repo's usage?
  |    +- yes  -> migrate in this slice; verdict per change (step 2)
  |    +- no   -> record "not used" verdicts; proceed
  |
  +- Does the lockfile jump include transitive majors?
  |    +- yes  -> name them in the note; consider splitting the jump
  |    +- no   -> single-unit upgrade
  |
  +- Is this an emergency security patch?
       +- yes -> targeted lockfile-only bump of the affected package,
       |        stated as such, with the advisory linked (R-BLD-51
       |        edge case); full upgrade follows as its own slice
       +- no  -> normal one-dependency cadence (R-BLD-50)
```

### Steps

1. **Enumerate what changed.** Read the changelog or release notes for every version between
    the pinned and target versions. For each breaking change, deprecation, and default
    change, record whether this repository uses the affected API, by checking the usage
    search - not by memory. Verify: the note lists each change with a verdict: not-used,
    migrated (with file), or accepted-risk (with reason) (R-BLD-49).

```text
pydantic 2.4 -> 2.7 verdicts:
  - parse() rejects unknown keys: USED -> migrate src/loader.py:12
  - retry default 3 -> 5: not used (we pass retries explicitly)
  - deprecated @validator removed: USED -> 2 call sites, migrated
```

2. **Migrate the used surface.** Apply the migrations the verdicts demand, as part of this
    same slice, but nothing else: no incidental modernization of code the changelog does not
    touch. Verify: every migrated file appears in the verdict list; no unrelated file
    changed (R-BLD-25, R-BLD-28).

3. **Upgrade exactly one dependency.** Bump the single manifest entry (or the lockfile, for
    a targeted bump) and commit. Review the lockfile diff for surprise transitive jumps; a
    lockfile diff larger than the upgrade's shape is a finding to investigate, not to wave
    through. Verify: the diff touches exactly one dependency unit plus its lockfile
    (R-BLD-50, R-BLD-51).

4. **Run the scoped suite and lint at the new version.** Full suite if it runs locally in
    minutes; scoped plus pending-CI statement if not (R-BLD-31's edge case). New failures
    here are attribution gold: each one maps to a verdict from step 1 or is a finding the
    changelog missed. Verify: suite output quoted; each failure traced to a changelog item
    or recorded as a new finding (R-BLD-31).

5. **Boot the application locally and exercise the affected paths.** Dependency upgrades
    fail at startup (moved entry points, renamed configuration, incompatible compiled
    extensions) before any test suite can save you. Start the app, hit the paths that use
    the dependency, and read the startup output for warnings. Verify: clean boot observed
    and quoted; affected paths exercised once each (R-BLD-32, R-BLD-53).

6. **Exercise the dependency's behavior differences in staging.** Defaults that changed
    (timeouts, retries, limits) show up under realistic conditions, not in unit tests.
    Deploy to staging, exercise the affected paths there, and compare behavior against the
    pre-upgrade staging where possible. Verify: staging exercise recorded with the paths and
    the observed differences (R-BLD-53).

7. **Re-verify the failure path.** If the dependency handles retries, timeouts, or error
    mapping, induce one failure against it and confirm the mapped behavior still matches the
    error contract - upgrade-induced changes here surface as user-visible 500s weeks later.
    Verify: the induced failure and its mapping are quoted (R-BLD-36, R-BLD-24).

8. **Sanity-check performance where the dependency sits on a hot path.** Serialization, HTTP
    clients, and database drivers move timings; measure the affected operation before and
    after on production-shaped data when the changelog claims performance work. Verify:
    numbers recorded, or the path marked as not performance-sensitive with a reason
    (R-BLD-39).

9. **Rehearse and record the rollback.** Before the change goes to shared environments,
    write the rollback line into the note: the prior pin, the exact restore command, the
    expected duration. For configuration-adjacent upgrades, include the prior environment
    values. Verify: the rollback line exists in the note before the staging apply, not after
    (R-BLD-54).

```text
Rollback: git revert <upgrade-commit> && npm ci && npm start  (~4 min)
Prior pin: httpx 0.26.3 (package.json @ tag pre-upgrade-2025-06)
Config: no env values changed by this upgrade.
```

10. **Close with the evidence block.** Assemble: the verdict list, the lockfile-diff
summary, the suite and boot outputs, the staging observations, the failure-path check, the
rollback line, and the criterion mapping. A late rebase or a second dependency riding along
restarts the workflow, not just the note (R-BLD-40, R-BLD-55 to R-BLD-60).

### Deliverables

- The single-dependency upgrade: one manifest entry plus its reviewed lockfile diff.
- The breaking-change verdict list: not-used, migrated, or accepted-risk, per changelog
  item.
- The migration diffs for the used surface, and nothing else.
- The boot and staging exercise evidence, including the failure-path check.
- The rollback line: prior pin, restore command, duration.
- The delivery note with the evidence block; the criterion mapping here is usually "upgrade
  lands without behavior change, except the documented verdicts".

### Failure points

| Failure | Where it happens | Correction |
|---|---|---|
| Changelog skipped; upgrade "should be fine" | Step 1 | Enumerate verdicts against real usage before bumping (R-BLD-49). |
| Several dependencies move in one change | Step 3 | Split; one upgrade per change, verified between (R-BLD-50). |
| Lockfile diff hides transitive majors | Step 3 | Name every jump in the note; split the upgrade if the jump is not explainable. |
| Suite green locally, boot fails in staging | Step 5 | Boot locally first; a clean local start is the cheapest staging-outage preventer (R-BLD-53). |
| Default change (retry, timeout) ships unnoticed | Step 6 | Exercise affected paths in staging; compare against pre-upgrade behavior. |
| Rollback unknown at incident time | Step 9 | Write the rollback line before the apply; prune registries are not a plan (R-BLD-54). |
| Security emergency becomes a wholesale update | Decision tree | Targeted lockfile-only bump, advisory linked; full upgrade as its own slice (R-BLD-51). |

### Variants

- **Security emergency:** targeted lockfile-only bump of the affected package with the advisory linked; the full upgrade follows as its own slice (R-BLD-51).
- **Framework major:** pair the upgrade with the surface's own workflow (endpoint or UI slice) and budget an extra staging cycle for the migrated code.
- **Monorepo lockfile jump:** the jump is reviewed as a whole; every transitive major is named with its verdict, or the jump is split.
- **Dev-only dependency:** staging requirements drop; the clean boot check stays, because build tooling runs in CI where its failures are most expensive.

### Exit criteria

- [ ] Every changelog item between the two versions has a recorded verdict against real
  usage.
- [ ] The change contains exactly one dependency unit; the lockfile diff is accounted for.
- [ ] The scoped suite passes and the application boots cleanly, both observed with output.
- [ ] The affected paths were exercised in staging, including one induced failure and its
  mapping.
- [ ] Performance-sensitive paths have before-and-after numbers or a reasoned N/A.
- [ ] The rollback line (prior pin, command, duration) was written before the staging apply.
- [ ] The evidence block is complete, and any late edit re-ran the affected steps.

### Verification cheat-sheet

```bash
git diff package-lock.json | head -50    # transitive jumps, named
npm ci && npm run build && npm start     # clean boot locally
curl -s localhost:3000/healthz | jq .status                 # -> "ok"
# staging: same boot, affected paths exercised, one induced failure
git revert <upgrade-commit> && npm ci && npm start          # rehearsed rollback
```

---

## 5. Configuration and environment change

**Purpose.** Introduce or alter a configuration value or an environment variable so that the
change is typed, validated, documented, and verified in every environment it will run in.
Configuration executes before the first test and outside every suite, which is why this
workflow's center of gravity is the boot check and the environment-by-environment
verification rather than the diff itself. It ends with the rollback line, because
configuration rollbacks are the most common 3am operations.

### Preconditions

- The value's purpose is stated: what reads it, what behavior it controls, and what happens
  at its extremes (R-BLD-52).
- The configuration system is known: typed settings class, schema, or raw environment reads
  - and whether the repo has a convention for each (R-BLD-27).
- Every environment that must carry the value is listed: local, CI, staging, production, and
  any worker or scheduled job that reads it separately (R-BLD-53).
- The secret boundary is clear: which values are credentials and must never be committed,
  and which are plain settings (R-BLD-29).
- The previous value (or its absence) is recorded somewhere restorable, so the rollback line
  can be written (R-BLD-54).
- A local way exists to run the app with the new value and to observe the behavior it
  controls.

### Inputs and outputs

| Direction | Content |
| --- | --- |
| Inputs | The value's purpose and extremes, the environment list, the secret boundary, and the prior value for rollback. |
| Outputs | The typed declaration, the documentation entry, the per-environment record, the boot and behavior evidence, the failure-mode checks, and the rollback line. |

### Decision tree

```text
START: new or changed configuration value
  |
  +- Is the value a secret?
  |    +- yes -> secret store only; never in code, docs, or logs;
  |    |        reference by name (R-BLD-29)
  |    +- no  -> typed setting with default + range (step 2)
  |
  +- Is the value per-environment?
  |    +- yes -> one schema, per-environment values; schema drift is
  |    |        the defect, divergence of values is normal
  |    +- no  -> single default in code; env override documented
  |
  +- Does the change alter an existing value's meaning?
       +- yes -> STOP and treat as a behavior change: migration note
       |        for consumers, staging verification, rollback line
       +- no  -> additive value; normal cadence below
```

### Steps

1. **Declare the value with type, default, and range.** Add it to the typed settings class
    or schema with a validation range and a default that is safe to boot with.
    Stringly-typed reads inside handlers are the defect this step exists to prevent. Verify:
    the declaration diff shows type, default, range; the app still boots with no environment
    value set (R-BLD-52).

```python
class Settings(BaseSettings):
    session_ttl_minutes: int = Field(default=30, ge=5, le=1440)
    export_row_limit: int = Field(default=10_000, ge=100, le=100_000)
```

2. **Document the value where configuration lives.** One entry in the environment
    documentation: name, meaning, default, valid range, who owns it, and which environments
    override it. Undocumented configuration is undiscoverable at incident time. Verify: the
    documentation entry exists and matches the declaration (R-BLD-52).

3. **Wire the value through the code path it controls.** Read it once at startup, inject it,
    and never re-read it mid-request except for genuinely dynamic settings. Verify: the read
    is singular and testable; the behavior responds to the value in a local run (R-BLD-32).

4. **Test the value's behavior.** At minimum: the default, one value inside the range, and
    one outside the range producing a startup error with a readable message. If the value
    gates a feature, the feature's tests run with the value both enabled and disabled.
    Verify: test outputs quoted, including the startup-failure message for the out-of-range
    value (R-BLD-31).

5. **Set the value in each environment, by its own process.** Local `.env` for development,
    the secret store or deployment configuration for CI, staging, and production - each
    through its own mechanism, never by copying files around. Verify: the note lists each
    environment and the mechanism used; secrets never appear in the diff or the note
    (R-BLD-29, R-BLD-52).

6. **Boot in staging and observe the controlled behavior.** The environment value can differ
    from every local value in type, shape, or presence; the boot check finds that before
    users do. Exercise the behavior the value controls, not just the health endpoint.
    Verify: staging boot clean, controlled behavior observed once, output quoted (R-BLD-53).

7. **Verify the failure modes of the value.** Missing value (does the default hold?),
    malformed value (does startup fail with a readable message?), and extreme value (does
    the behavior degrade gracefully at the range's ends?). Verify: each mode's observation
    is in the note (R-BLD-34, R-BLD-36).

8. **Write the rollback line before the production apply.** Previous value or absence, the
    restore mechanism, and the duration. For additive values the rollback is often "delete
    the override"; for meaning-changing values it is the full prior entry. Verify: the
    rollback line is in the note before the production change, not after the first incident
    (R-BLD-54).

9. **Close with the evidence block.** Declaration, documentation, per-environment setting,
    boot and behavior observations, failure-mode checks, rollback line, criterion mapping.
    Any late change to the value re-runs steps 4 through 6 for the environments affected
    (R-BLD-40).

### Variants

- **Removing a value:** deprecate first (log a warning when it is set), remove the read,
  then remove the documentation entry one release later; the removal order prevents silent
  breakage of environments that still carry it.
- **Renaming a value:** accept both names for one release with the old one logging a
  deprecation, then remove; both names share the single declaration (R-BLD-08).
- **Value that gates a feature:** this becomes the flag workflow (section 7) with the flag's
  lifecycle rules applied on top.
- **Infrastructure-read configuration:** "boot" is the reload or apply command, and "the
  controlled behavior" is one real event flowing through the changed binding (R-BLD-53's
  edge case).

### Deliverables

- The typed declaration with default and range, and the singular read wired through the
  controlled path.
- The documentation entry in the environment reference.
- The per-environment setting record: which environment, which mechanism, which value class
  (never secret values themselves).
- The behavior tests: default, in-range, out-of-range startup failure.
- The staging boot and behavior observations, plus the failure-mode checks.
- The rollback line and the completed evidence block.

### Failure points

| Failure | Where it happens | Correction |
|---|---|---|
| Value read with bare string parsing inside a handler | Step 1 | Declare it typed with range; fail at startup, not at request time (R-BLD-52). |
| New value exists in code but not in the docs | Step 2 | Document it where configuration lives; incident responders read docs, not diffs (R-BLD-52). |
| Secret committed "temporarily for the demo" | Step 5 | Secret store only; rotate immediately if it ever hit a diff (R-BLD-29). |
| Value set in staging but not in the worker that reads it | Step 5 | Enumerate every reader - services, workers, jobs - and set per environment (R-BLD-53). |
| Meaning-changing edit shipped as additive | Decision tree | Treat as behavior change: migration note, staging verify, rollback line. |
| Rollback improvised during an incident | Step 8 | Write the line before the apply; the prior value must be restorable (R-BLD-54). |

### Interaction with other workflows

- The flag workflow (section 7) takes over when the value gates a feature; the flag's lifecycle rules then govern removal.
- The schema workflow (section 6) runs on top when the value controls migration behavior such as batch size.
- The dependency workflow (section 4) runs when the value arrives with a new library that reads it at import time.

### Exit criteria

- [ ] The value is declared with type, default, and range, and boots safely when unset.
- [ ] The documentation entry exists and matches the declaration.
- [ ] Every environment that reads the value carries it, set through its own mechanism; no
  secrets in diffs or notes.
- [ ] Default, in-range, and out-of-range behaviors were tested, including the
  startup-failure message.
- [ ] Staging booted cleanly and the controlled behavior was observed in a real run.
- [ ] The rollback line was written before the production apply.
- [ ] The evidence block is complete with the per-environment record and the criterion
  mapping.

### Verification cheat-sheet

```bash
python -c "from orders.settings import Settings; print(Settings().model_dump())"
uvicorn orders.app:app                    # boots on defaults, value unset
DISCOUNT_CAP=0.9 uvicorn orders.app:app   # in-range override observed
DISCOUNT_CAP=9   uvicorn orders.app:app   # -> startup error, readable message
```

---

## 6. Database schema change (expand-contract with backfill)

**Purpose.** Change a schema without downtime and without losing the ability to roll back:
expand the schema so old and new code both work, backfill existing data in manageable
batches, verify the migration against production-shaped data, and contract - remove the old
shape - only after every consumer has moved off it. This workflow spans at least two
releases by design; trying to compress it into one is the single most common source of
deploy-time database incidents.

### Preconditions

- The current schema's consumers are enumerated: application code, other services reading
  replicas, reports, exports, and anything that queries the table directly (R-BLD-07).
- The migration tool and its conventions are known, and migrations run in order on an empty
  database in CI (Pattern C in [references/testing.md](../references/testing.md)).
- Table sizes are known, and the migration can be measured against production-shaped data
  locally or in staging (R-BLD-39).
- The backfill strategy is decidable: in-migration, batched job, or application-level dual
  write - with the trade-offs named.
- The contract phase has a planned trigger: which release, which signal proves no consumer
  reads the old shape anymore.
- The rollback posture is understood: additive changes usually roll back by reverting
  application code, not by reversing the schema (R-BLD-54's edge case).

### Inputs and outputs

| Direction | Content |
| --- | --- |
| Inputs | The consumer list, table sizes, migration conventions, and the backfill trade-offs. |
| Outputs | The two-phase plan, the expand migration, the backfill mechanism with rehearsal numbers, the round-trip and performance evidence, the per-phase rollback lines, and the scheduled contract slice. |

### Decision tree

```text
START: schema change requested
  |
  +- What kind of change?
  |    +- add nullable column / new table -> expand-only, low risk
  |    +- add column with required values -> expand + backfill
  |    +- change a type or constraint      -> expand (new column or
  |    |                                     check) + backfill + contract
  |    +- drop a column or table           -> contract-only; requires
  |                                          the expand from an
  |                                          earlier release
  |
  +- Can old code run against the new schema for one release?
  |    +- yes  -> expand-contract cadence (standard)
  |    +- no   -> coordinate consumers first; a big-bang migration
  |              is a scheduled outage, not a deploy
  |
  +- Backfill size?
       +- small (fits in one transaction, seconds) -> in-migration
       +- large -> batched background job with progress + resumability
```

### Steps

1. **Enumerate consumers and write the two-phase plan.** List every reader and writer of the
    affected tables, the expand step, the backfill step, and the contract step with its
    trigger. The plan is the deliverable reviewers approve; the SQL is downstream of it.
    Verify: the plan names consumers, phases, and the contract trigger (R-BLD-07).

2. **Write the expand migration.** Add the new column, table, or check as additive and
    backward compatible: nullable columns, defaults for new rows, constraints that accept
    existing data. Run it on an empty test database and then on a production-shaped copy.
    Verify: old code runs unchanged against the new schema - that is the definition of
    expand (Pattern C, R-BLD-39).

```sql
ALTER TABLE orders ADD COLUMN discount_capped boolean;
-- nullable, no constraint on existing rows: expand phase
```

3. **Verify the migration mechanics.** All migrations run in order on an empty database; the
    new migration is idempotent or guarded; the migration runs within an acceptable lock
    window on the production-shaped copy. Verify: the ordered-run test passes and the lock
    duration is measured, not guessed (R-BLD-37, R-BLD-39).

4. **Write the backfill.** For small data: inside the migration, bounded and measured. For
    large data: a batched, resumable job with progress logging and a rate limit, runnable in
    staging first. The backfill is restartable - killing it mid-way must leave valid state.
    Verify: a rehearsal on production-shaped data with row counts and timing in the note
    (R-BLD-39).

5. **Dual-write or backfill-decide, per the plan.** If new code writes the new shape while
    old rows lack it, decide explicitly: backfill-then-switch, or dual-write during
    transition. Both paths must state how the gap - rows written between deploy and backfill
    - is closed. Verify: the gap-closing mechanism is named and rehearsed (R-BLD-07, PR-008
    in the checklists).

6. **Round-trip the data.** Write realistic rows through the new path - unicode, long
    strings, nulls, boundary values - read them back through the same layers users depend
    on, and compare against pre-change behavior for the old shape. Verify: round-trip
    evidence quoted, including the awkward values (R-BLD-37).

7. **Verify performance on production-shaped data.** The new column's index, the changed
    query plans, the backfill's write throughput and its effect on live traffic. Measure
    before and after; lock windows and index builds are the classic silent regressions.
    Verify: numbers in the note (R-BLD-39).

8. **Rehearse the rollback.** Expand phase: reverting application code while the schema
    stays is the normal rollback - state it explicitly. Backfill job: the stop command and
    the resume behavior. Contract phase: the prior expand release. Verify: the rollback
    lines for each phase are written before the deploy (R-BLD-54).

9. **Ship the expand release, observe, then schedule the contract.** The contract migration
    - dropping the old column, tightening the constraint - happens only after the trigger
    from step 1 fires: a release with no reads of the old shape, verified by logging or by a
    release cycle with zero errors. Verify: the contract's own slice carries its
    verification and the observation evidence that justified it (R-BLD-40).

10. **Close each phase with an evidence block.** The expand slice and the contract slice
each get the full evidence block - phases are separate changes (R-BLD-05). Shared state (the
plan, consumer list, backfill status) lives in the tracking document the slices reference.

### Variants

- **Rename a column:** expand (add new), dual-write or backfill, switch readers, contract
  (drop old). Never rename in place against deployed readers.
- **Tighten a constraint:** add the constraint as `NOT VALID` + validate separately (in
  engines that support it), or expand with a check column; validate after backfill proves
  the data clean.
- **Change a column type:** new column + backfill with conversion + dual-write during
  transition + contract drop of the old column.
- **Backfill of a computed value:** the batched job recomputes from source-of-truth columns;
  a sample audit compares a random row sample against the computation before declaring
  completion.

### Deliverables

- The two-phase plan with the consumer list and the contract trigger.
- The expand migration, verified on empty and production-shaped databases.
- The backfill mechanism with rehearsal numbers, restart behavior, and the gap-closing
  decision.
- The round-trip and performance evidence.
- The rollback lines per phase, and the contract slice (scheduled, not bundled).
- The evidence blocks for each phase's change.

### Failure points

| Failure | Where it happens | Correction |
|---|---|---|
| Expand and contract shipped in one release | Step 1 / 9 | Split; old code must run against the new schema for a release (R-BLD-05). |
| Backfill is a single unbounded transaction | Step 4 | Batch, rate-limit, and make it resumable; rehearse on production-shaped data (R-BLD-39). |
| Lock window unmeasured; table locks under traffic | Step 3 | Measure on production-shaped data; use the engine's concurrent or not-valid options. |
| Gap rows between deploy and backfill are never closed | Step 5 | Name and rehearse the gap-closing mechanism (dual-write or backfill-decide). |
| Contract drops a column a report still reads | Step 9 | Prove zero reads over the trigger window; contract only after that evidence. |
| Rollback assumes schema reversal | Step 8 | Additive rollback reverts application code; state it per phase (R-BLD-54). |
| Migration order breaks on a fresh database | Step 3 | Run all migrations in order in CI (Pattern C); fix reorder breakage before merge. |

### Interaction with other workflows

- The endpoint and UI slice workflows (sections 1 and 2) run when the new shape is exposed to callers.
- The configuration workflow (section 5) documents the backfill's batch size and rate limit as typed settings.
- The flag workflow (section 7) runs when the feature reading the new column is itself flagged; the flag's removal gates the contract phase.

### Exit criteria

- [ ] The two-phase plan exists with consumers, phases, and the contract trigger named.
- [ ] The expand migration is additive, verified on empty and production-shaped databases.
- [ ] The backfill was rehearsed with numbers, is resumable, and its gap-closing mechanism
  is explicit.
- [ ] Round-trip and performance evidence is recorded for the new shape.
- [ ] Rollback lines exist for every phase, written before each deploy.
- [ ] The contract phase is a separate slice, gated on the agreed trigger evidence.
- [ ] Each phase's evidence block is complete; migrations run in order on a fresh database
  in CI.

### Verification cheat-sheet

```bash
alembic upgrade head                      # fresh DB, ordered run
alembic downgrade -1                      # expand-phase rollback shape
psql "$DB" -c 'ALTER TABLE orders ADD COLUMN discount_capped boolean;'
python -m jobs.backfill --batch 5000 --dry-run              # rehearsal
python -m jobs.backfill --batch 5000                        # measured run
```

---

## 7. Feature behind a flag

**Purpose.** Ship a feature incrementally behind a flag with a managed lifecycle: introduced
with an owner and a removal condition, verified in every flag state, rolled out in stages,
and removed - code and all - when its condition is met. The flag is a liability with a due
date, not a permanent configuration knob; the workflow's second half is about paying that
liability down on schedule instead of letting flags accumulate into dead branches that
nobody dares delete.

### Preconditions

- The feature's acceptance criteria are re-read, and they are written against the flag-on
  behavior; flag-off behavior is specified too - it is usually "exactly today's behavior"
  and must be stated (R-BLD-01).
- The flag mechanism is known and singular: one system for feature flags, not a tangle of
  settings, database rows, and hardcoded booleans (R-BLD-08).
- The flag's owner, rollout plan, and removal condition are decidable before the code lands;
  a flag without a removal condition is deferred scope, and it needs a recorded
  exception-style entry: owner, reason, retire-when (section 10 of the catalog).
- Every read site of the flag is enumerable in advance: the branch points, the tests that
  will cover each state, and the cleanup that removal will require (R-BLD-26).
- Staging can hold both flag states, and production rollout can be staged (percentage,
  tenant list, or allow-list) if the mechanism supports it.

### Inputs and outputs

| Direction | Content |
| --- | --- |
| Inputs | The feature's criteria for both flag states, the flag mechanism, the rollout plan, and the removal condition. |
| Outputs | The flag contract entry, the flagged slice with both-state tests, the runbook entry, the staged rollout observations, and the removal slice. |

### Decision tree

```text
START: feature ships behind a flag
  |
  +- What does flag-off mean?
  |    +- old behavior exactly -> flag wraps new code only; no edits
  |    |                          inside the old path (keeps removal
  |    |                          a deletion, not a re-merge)
  |    +- nothing (new path only) -> do not flag; ship the feature
  |
  +- Who can flip the flag?
  |    +- ops/config mechanism -> documented value + rollback line
  |    +- code deploy required -> that is a rollout, not a flag;
  |                               say so and plan accordingly
  |
  +- Rollout shape?
       +- all-at-once  -> verify both states in staging; ship
       +- staged       -> percentage / tenant list / allow-list;
                          observe each stage before widening
       +- long-lived   -> document the due date; schedule the removal
```

### Steps

1. **Name the flag and its contract.** One name, one meaning, one owner, one removal
    condition, and the exact behaviors in both states, written into the tracking document
    before the branch points exist. Verify: the contract entry exists and both states'
    behaviors are stated (R-BLD-01, section 10 of the catalog).

2. **Design the branch points to keep flag-off pristine.** Wrap the new path; do not edit
    the old path under the flag. This is what makes removal a deletion rather than an
    archaeology project, and it keeps the flag-off behavior bit-identical to today's.
    Verify: the diff shows additions under the flag and no edits to the old path beyond the
    branch point itself (R-BLD-25).

3. **Write tests for both states.** Flag-off: the old behavior's existing tests still pass
    untouched. Flag-on: the feature's tests from the corresponding workflow (endpoint, UI
    slice) run with the flag enabled. If the mechanism allows mid-request state, test that
    too. Verify: both states' suite outputs quoted (R-BLD-31, R-BLD-13).

4. **Implement the smallest flagged slice.** The feature code plus the branch points,
    nothing else: no dead branches for future flags, no second flag riding along. Every
    branch point is reachable in tests in both states. Verify: no test-undetectable branch
    exists; scoped suite green (R-BLD-19, R-BLD-26).

5. **Verify both states in staging by boot and exercise.** Boot with the flag off - the app
    behaves exactly as before, observed, not assumed; boot with it on - the feature's path
    exercised with its boundaries. A flag whose off-state was never exercised is the classic
    rollback that does not roll back. Verify: both staging observations quoted (R-BLD-32,
    R-BLD-53).

6. **Write the flag runbook entry.** Where the flag lives, who flips it, how to stage the
    rollout, how to revert to off in one step, and the removal condition with its due date.
    The runbook entry is the rollback line for the flag (R-BLD-54).

7. **Roll out in the planned stages, observing each.** Enable for the first stage
    (percentage, tenants, allow-list), observe logs and the feature's metrics for the agreed
    window, then widen. Each widening is a small change with its observation recorded.
    Verify: per-stage observations in the tracking document (R-BLD-33, R-BLD-55).

8. **Watch the on-state's boundaries in production.** The five states and the failure paths
    of the feature's dependencies, now under real traffic: the empty data, the denied
    permission, the dependency failure. Verify: the observation window's findings are
    recorded, defects fixed as their own slices (R-BLD-34, R-BLD-36).

9. **Remove the flag when its condition is met.** The removal is its own slice: delete the
    flag read, delete the off-path branches, delete the runbook entry, keep the on-behavior
    tests. Verify: the removal diff shows only deletions of the flag machinery plus on-path
    code; the flag name returns zero search hits (R-BLD-26, R-BLD-40).

10. **Close with the evidence block per slice.** The feature slice and the removal slice
each carry the full evidence block; the rollout observations live in the tracking document
the slices reference (R-BLD-55 to R-BLD-60).

### Variants

- **Experiment flags (A/B):** the removal condition is the experiment's end date plus a
  decision; the losing variant's code is removed in the removal slice, and the tracking
  document records the decision evidence.
- **Kill switches:** the off-state is the safety posture; the runbook entry documents what
  tripping it means for in-flight requests, and the flag is tested monthly by tripping it in
  staging.
- **Permission-shaped flags:** if "who sees this" is really authorization, use the
  authorization system, not a flag; the two-identity check (R-BLD-35) applies instead of a
  rollout percentage.
- **Migrations of flag systems:** moving flags between mechanisms is a configuration
  workflow (section 5) per flag, with both systems' values verified during the overlap.

### Deliverables

- The flag contract entry: name, owner, states' behaviors, rollout plan, removal condition,
  due date.
- The flagged slice: branch points that keep flag-off pristine, feature code, tests for both
  states.
- The runbook entry and the staged rollout with per-stage observations.
- The production observation findings for the on-state.
- The removal slice: flag machinery deleted, on-behavior tests kept, zero remaining
  references.
- The evidence blocks for the feature slice and the removal slice.

### Failure points

| Failure | Where it happens | Correction |
|---|---|---|
| Flag-off behavior silently changed by edits inside the old path | Step 2 | Wrap, do not edit; off-state must be bit-identical (R-BLD-25). |
| Flag has no owner or removal condition | Step 1 | Record owner, reason, retire-when; a flag without them is permanent code (section 10). |
| On-state verified, off-state assumed | Step 5 | Boot and exercise both states in staging before rollout (R-BLD-53). |
| Rollout widened without observing the prior stage | Step 7 | Observe each stage for the agreed window; widening is its own small change. |
| Flags accumulate; removal never happens | Step 9 | Schedule the removal slice at introduction; the due date is part of the contract. |
| Removal diff resurrects dead branches | Step 9 | Delete the machinery and the off-path; keep on-path tests green (R-BLD-26). |

### Interaction with other workflows

- The endpoint or UI slice workflow (sections 1 or 2) carries the feature itself; the flag only wraps it.
- The configuration workflow (section 5) documents the flag as a setting when it lives in configuration rather than a flag service.
- The removal slice reuses the two-state discipline in reverse: the deletion is proven by the zero-hit search and the kept on-path tests.

### Exit criteria

- [ ] The flag contract entry exists: owner, states' behaviors, rollout plan, removal
  condition, due date.
- [ ] Flag-off behavior is bit-identical to pre-feature behavior, observed in staging.
- [ ] Both states have test coverage; every branch point is reachable in tests in both
  states.
- [ ] The rollout was staged with per-stage observations, and the on-state's boundaries were
  watched in production.
- [ ] The runbook entry documents flip, stage, revert, and removal.
- [ ] The removal slice has landed or is scheduled with a date; zero references remain after
  it.
- [ ] Each slice's evidence block is complete.

### Verification cheat-sheet

```bash
FLAG_CHECKOUT_V2=false npm start          # off: old behavior observed
FLAG_CHECKOUT_V2=true  npm start          # on: feature path exercised
rg -n "checkout_v2" src/                  # removal sweep: zero hits after
```

---

## 8. Generated-code integration

**Purpose.** Take code produced by a generator or an AI assistant - a scaffold, a migration,
a component, a whole module - and turn it into reviewed, verified, owned code. Generated
code is fluent, plausible, and confidently wrong in specific, findable ways: it invents
APIs, misreads conventions, hardcodes secrets, and passes its own happy path while failing
every boundary. This workflow treats the generated output as an untrusted submission: the
review runs before anything merges, and the verification produces the same evidence a
human-authored change would.

### Preconditions

- The task's acceptance criteria and proof method are stated, so the generated output has a
  target to be judged against (R-BLD-01, R-BLD-03).
- The generation context is recorded: which tool or model, which prompt or template, which
  version - the output's provenance belongs in the delivery note (R-BLD-55).
- The surrounding code the output will live in has been read by the human integrator:
  conventions, existing utilities, the callers (R-BLD-02, R-BLD-27).
- The test runner exists and the generated code's claimed behavior can be executed, not just
  read (R-BLD-09, R-BLD-31).
- A stance exists on generated-code secrets: assume the output may contain plausible-looking
  credentials, real-looking endpoints, and sample data that is too real (R-BLD-29).

### Inputs and outputs

| Direction | Content |
| --- | --- |
| Inputs | The generated output with its provenance, the task's criteria, and the surrounding conventions and callers. |
| Outputs | The reviewed, adapted, convention-aligned diff; criteria-first tests; the sweep results; the provenance record; and the evidence block. |

### Decision tree

```text
START: generated output exists for the task
  |
  +- Does the output compile/run at all?
  |    +- no   -> treat as a draft, not a candidate; fix forward or
  |    |          regenerate with a tighter prompt + context
  |    +- yes  -> review before integration (step 1)
  |
  +- Does it use APIs that exist in THIS repo's dependencies?
  |    +- no   -> hallucinated API: replace with the real one; the
  |    |          invention pattern usually repeats elsewhere in the
  |    |          output - sweep it (step 5)
  |    +- yes  -> continue
  |
  +- Does it pass tests that were NOT written by the generator?
  |    +- no   -> generator-tested code proves the generator; write
  |    |          the behavior tests first (step 3)
  |    +- yes  -> continue; still sweep boundaries manually
  |
  +- Size and trust of the output?
       +- small, reviewable  -> line-by-line review, then integrate
       +- large              -> split into reviewable slices; never
                                review-and-merge a 2000-line blob
```

### Steps

1. **Review before integrating, not after.** Read the entire output as an untrusted
    submission: does every API call exist? Does every assumption match the surrounding code?
    Does it follow the repo's conventions or import its own? The review happens on the
    generated text before it touches the branch, because integrating first biases the review
    toward acceptance. Verify: review findings are listed before any integration edit
    (R-BLD-02, R-BLD-27).

2. **Verify the claimed behavior is real.** Run the output's code paths: compile, boot,
    execute. Generated code that "looks right" but has never run is the modal failure; the
    run also surfaces hallucinated entry points immediately. Verify: the run's output is
    quoted, including boot logs (R-BLD-31, R-BLD-32).

3. **Write the behavior tests first, then judge the code against them.** The tests encode
    the acceptance criteria, not the generated implementation. Generator-written tests are
    evidence about the generator, not about correctness; keep them only if they assert
    observable behavior you would have written. Verify: tests fail against the un-adapted
    output where the output is wrong, and the failures are read (R-BLD-09, R-BLD-10,
    R-BLD-11).

4. **Validate every boundary the output touches.** Generated handlers routinely skip schema
    validation; generated parsers accept everything; generated SQL interpolates strings.
    Apply R-BLD-23 to each input the output processes, and fix the omissions in the
    integration. Verify: each boundary has a schema or a validation test with malformed
    input (R-BLD-23).

5. **Sweep for the generator's failure patterns.** Hallucinated APIs (check every import and
    call against the real dependency), invented configuration keys (check against the
    settings class), secrets and real-looking endpoints (scan the output), leftover debug
    logging, dead branches for imagined cases, and swallowed exceptions. Verify: the sweep's
    findings and fixes are listed; "clean" is a recorded result (R-BLD-26, R-BLD-29,
    R-BLD-08).

6. **Adapt to conventions, not the reverse.** Rename, restructure, and re-file the output to
    match the repository: naming, module layout, error style, test organization. The output
    is a draft; the repository is the standard. Verify: the integrated diff is
    style-consistent with its neighbors; the linter with the project's config passes
    (R-BLD-27).

7. **Reduce to the smallest working change.** Generated output over-builds: abstractions for
    single cases, parameters nobody passes, branches for states the task does not have.
    Strip to what the acceptance criteria require. Verify: no branch, parameter, or
    abstraction lacks a test or caller (R-BLD-19).

8. **Run the full verification battery.** The same battery as any authored change: scoped
    suite and lint, the application run with boundaries, logs and console inspected, failure
    paths of dependencies exercised, two-identity checks where permissions appear. Generated
    code gets no discount here - if anything, it gets extra scrutiny on the boundaries.
    Verify: evidence block outputs quoted (R-BLD-31 to R-BLD-36).

9. **Attribute and own the result.** The delivery note records the provenance (tool, prompt,
    version), the review findings, the human modifications, and the tests. The integrating
    engineer owns the code as if they had written it; "the AI wrote it" is not a mitigation,
    it is the reason this workflow exists. Verify: the note's provenance and ownership
    statements are present (R-BLD-55, R-BLD-58).

10. **Close with the evidence block.** Criterion mapping, verified and not-verified lists,
files accounted, risks - identical to any authored change, plus the review-findings list
from step 1 and the sweep result from step 5 (R-BLD-55 to R-BLD-60).

### Variants

- **Generated tests:** keep only tests that assert observable behavior; rewrite generator
  tests that assert internals (R-BLD-11); never treat generator-written tests as the
  verification battery.
- **Generated migrations and schema:** run the database schema workflow (section 6) on top;
  generators know nothing about your consumers, your lock windows, or your backfill.
- **Generated UI:** run the UI slice workflow (section 2) with double weight on the
  accessibility contract and the error states, which generators habitually skip.
- **Regeneration loops:** if a regeneration is needed, tighten the prompt with the specific
  findings from the last review; untargeted regeneration loses the review's information.

### Deliverables

- The reviewed, adapted, convention-aligned integration diff - split into reviewable slices
  if the output was large.
- The behavior tests written against the criteria, with their red and green evidence.
- The boundary validation fixes and their malformed-input tests.
- The sweep results: hallucinated APIs, invented keys, secrets scan, dead branches - each
  fixed or recorded.
- The provenance record and the ownership statement in the delivery note.
- The completed evidence block, identical in shape to an authored change's.

### Failure points

| Failure | Where it happens | Correction |
|---|---|---|
| Output merged after a skim because it "looks right" | Step 1 | Full review before integration; generated fluency is not correctness (R-BLD-02). |
| Generator's own tests treated as proof | Step 3 | Write behavior tests from the criteria; judge the code against them (R-BLD-09). |
| Boundaries left unvalidated | Step 4 | Schema every input the output processes; test malformed input (R-BLD-23). |
| Hallucinated API survives into the build | Step 2 / 5 | Run everything; check every call against the real dependencies (R-BLD-31). |
| Plausible-but-real secrets or endpoints committed | Step 5 | Scan the output; rotate immediately if anything real leaked (R-BLD-29). |
| Over-built abstractions shipped as-is | Step 7 | Strip to the criteria; smallest working change (R-BLD-19). |
| Provenance missing; nobody can audit the output later | Step 9 | Record tool, prompt, version, findings, and modifications (R-BLD-55). |

### Interaction with other workflows

- The artifact's own workflow runs on top: endpoint, UI slice, schema, or configuration, whichever the output is.
- The docs workflow (section 9) applies when the output includes documentation updates; generated docs are fixed at the source.
- The bug-fix workflow (section 3) applies when the sweep finds defects the output introduced into neighboring code.

### Exit criteria

- [ ] The full review ran before integration, and its findings are recorded.
- [ ] The output was executed; boot and run outputs are quoted.
- [ ] Behavior tests from the criteria were written first and judged the code.
- [ ] Every input boundary the output touches is validated and tested with malformed input.
- [ ] The sweep ran: APIs checked against real dependencies, secrets scanned, dead code
  stripped.
- [ ] The integrated code follows repository conventions and passes the project's linter.
- [ ] The provenance and ownership statements are in the note, and the evidence block is
  complete.

### Verification cheat-sheet

```bash
rg -n '^import |^from ' src/assistant_parser/ | sort -u     # every import checked
rg -in 'api[_-]?key|secret|token|password' src/assistant_parser/
python -c 'import assistant_parser'                          # it runs at all
pytest tests/assistant_parser -q                             # criteria-first tests
```

---

## 9. Docs-only or migration-only change

**Purpose.** Change documentation, comments, or a data migration - changes with no runtime
behavior to exercise - and still close them with real evidence instead of a shrug. The trap
of this class of change is the opposite of every other workflow: because nothing runs,
nothing seems verifiable, and the change ships with no evidence at all. The workflow's core
move is redefining the proof: what the user of the artifact observes, and how that
observation is produced mechanically. A docs change has users (readers, other engineers,
generated clients); a migration has users (the schema, the seed data); both have verifiable
outputs.

### Preconditions

- The change's scope is stated as one sentence: which document or which migration, and what
  changes about it (R-BLD-05).
- For docs: the audience and the artifact's role are known - API reference, runbook, README,
  inline comments - because the standard differs (an API reference must match the contract;
  a runbook must be executable by a stranger).
- For migrations: the schema workflow's two-phase plan applies if the migration ships with
  code (section 6); this workflow covers the migration-only case - seeds, data corrections,
  index additions with no application change.
- The verification tools are known: the docs site builds (`mkdocs build`, `sphinx-build`),
  the link checker runs, the migration runs on a fresh database (R-BLD-31).
- The drift check is possible: for API docs, the contract or generated client can be diffed
  against the documentation; for runbooks, the commands can be run in a scratch environment.

### Inputs and outputs

| Direction | Content |
| --- | --- |
| Inputs | The artifact's contract (audience and must-be-true), the build and link tools, and the migration targets. |
| Outputs | The artifact change, the executed-claim evidence, the build and link-checker output, and for migrations the rehearsal, idempotency proof, rollback line, and application records. |

### Decision tree

```text
START: change with no runtime behavior
  |
  +- Docs or migration?
  |    +- docs
  |    |    +- describes an interface (API, CLI, config)?
  |    |    |    +- yes -> the artifact must MATCH the contract;
  |    |    |    |        diff it against code or generated clients
  |    |    |    +- no  -> narrative doc; verify build, links,
  |    |    |             and factual claims
  |    |    +- is it a runbook or instruction?
  |    |         +- yes -> every command in it must have been RUN
  |    |                  (step 4); an untested runbook is fiction
  |    |         +- no  -> build + link + review checks suffice
  |    +- migration
  |         +- ships with application code? -> section 6 workflow
  |         +- migration-only (seed, data fix, index)?
  |              +- yes -> dry-run + production-shaped rehearsal
  |    |                    + rollback line (steps 5-7)
  |
  +- Does the change touch generated docs?
       +- yes -> fix the SOURCE, not the generated output; regenerate
       |        and commit the generated diff (R-BLD-08)
       +- no  -> hand-maintained artifact; direct edit
```

### Steps

1. **State the artifact's contract.** One sentence: who reads this and what must be true
    after the change - "the orders endpoint reference matches the 2.7 response schema" or
    "the on-call can restore the cache from the runbook without asking questions". This is
    the acceptance criterion; the mapping at the end points at it (R-BLD-01, R-BLD-60).

2. **Check for a source of truth.** If the artifact is generated (client docs, schema docs),
    the change belongs in the source; edit the generator or its input, regenerate, and
    commit the generated diff. Hand-editing generated output creates two definitions of the
    same knowledge (R-BLD-08). Verify: the note states which artifacts are generated and how
    they were refreshed.

3. **Make the docs change.** The same writing discipline as code: one focused change, the
    surrounding artifact read first, conventions followed (R-BLD-02, R-BLD-27). No drive-by
    rewrites of unrelated sections, no formatting churn in the same change as content
    (R-BLD-25, R-BLD-28). Verify: the diff contains only the stated scope.

4. **Verify factual claims by execution.** Every command in a runbook is run in a scratch
    environment, in order, from a clean state; every code example in reference docs is
    executed or at least parsed; every claim about configuration is checked against the
    settings class. This is the docs equivalent of running the application. Verify: executed
    commands and their outputs are quoted in the note (R-BLD-32, R-BLD-59).

5. **Build the artifact and check its mechanics.** The docs site builds without warnings;
    internal links resolve; code blocks have languages; the table of contents matches the
    headings. Mechanical checks are the docs' lint, and they catch the drift that readers
    experience as broken pages. Verify: build output quoted, link checker clean (R-BLD-31).

6. **For migrations: dry-run, then rehearse on production-shaped data.** Run the migration
    on a fresh database and on a production-shaped copy; measure duration and lock behavior;
    confirm idempotency by running it twice. Verify: both runs' outputs and the measurements
    quoted (R-BLD-37, R-BLD-39).

7. **Write the migration's rollback line.** For additive migrations: reverting application
    code while the schema stays; for data corrections: the reverse statement, tested on the
    rehearsal copy; for seeds: the unseed or the re-runnability that makes it idempotent.
    Verify: the rollback line is in the note before the migration is applied anywhere shared
    (R-BLD-54).

8. **Apply to shared environments in order, with observation.** Staging first, observe, then
    production; each application is observed once - row counts, duration, errors - and
    recorded. A migration applied silently is a migration that cannot be audited. Verify:
    per-environment observations in the note (R-BLD-53, R-BLD-55).

9. **Close with the evidence block.** The artifact contract from step 1 mapped to evidence:
    build output, executed commands, migration runs, per-environment observations.
    Not-verified entries are common and honest here - "link checker does not cover external
    sites", "screen-reader pass not applicable". Verify: every criterion has evidence or a
    reasoned not-verified entry (R-BLD-55 to R-BLD-60).

### Variants

- **Comment-only change:** the artifact contract is "the comment no longer misleads"; the
  verification is reading the code the comment describes and confirming the description
  matches current behavior.
- **Deprecation notice:** the notice states what replaces the artifact, when removal
  happens, and who to contact; the removal is scheduled like a flag's due date (section 7).
- **Regenerated docs after a contract change:** the generator runs, the diff is reviewed for
  unexpected changes (a silent schema drift shows up here), and the generated diff is
  committed with the change that caused it.
- **Docs restructuring (moving, renaming files):** link checker plus redirects; the change
  is mechanical and gets a grouped file entry in the note (R-BLD-58).

### Deliverables

- The artifact change, scoped to one sentence's worth of outcome.
- The source fix for generated artifacts, plus the regenerated diff.
- The execution evidence: runbook commands run, examples parsed, claims checked.
- The build and link-checker output.
- For migrations: dry-run, rehearsal measurements, idempotency proof, rollback line,
  per-environment application records.
- The evidence block with the artifact-contract mapping.

### Failure points

| Failure | Where it happens | Correction |
|---|---|---|
| Runbook commands never executed | Step 4 | Run every command from a clean state; an untested runbook is fiction (R-BLD-32). |
| Generated docs hand-edited | Step 2 | Fix the source; regenerate and commit the generated diff (R-BLD-08). |
| Docs drift from the actual contract | Step 1 / 5 | Diff the artifact against code or generated clients; build mechanically (R-BLD-31). |
| Migration applied to production without rehearsal | Step 6 | Dry-run plus production-shaped rehearsal with measurements (R-BLD-39). |
| Non-idempotent seed re-run duplicates data | Step 6 | Run twice in rehearsal; guard by natural key (R-BLD-37). |
| Rollback improvised for a data correction | Step 7 | Write and test the reverse statement on the rehearsal copy (R-BLD-54). |

### Interaction with other workflows

- The schema workflow (section 6) takes over when the migration ships with application code; this workflow covers migration-only changes.
- The generated-code workflow (section 8) applies to regenerated artifacts; the generator is fixed at the source, the output is committed.
- Deprecation notices schedule their removals like flags do (section 7), with an owner and a date.

### Exit criteria

- [ ] The artifact's contract is stated as one sentence and mapped to evidence at the end.
- [ ] Generated artifacts were fixed at the source and regenerated, not hand-edited.
- [ ] Every executable claim was executed; build and link checks pass with output quoted.
- [ ] For migrations: rehearsal on production-shaped data, idempotency proven, rollback line
  written.
- [ ] Shared-environment applications were observed and recorded per environment.
- [ ] The evidence block is complete, with honest not-verified entries.

---

## 10. Choosing between workflows

Most tasks name their workflow themselves; the ambiguous middle cases are the ones this
section settles. Read the table, pick the primary workflow, and run secondary workflows on
top when the task genuinely spans two - each with its own slice and its own evidence block.

| Task as stated | Primary workflow | Run on top |
|---|---|---|
| "Add a field to the orders response" | Backend endpoint (section 1) | - |
| "Add a settings page" | UI feature slice (section 2) | Configuration change (section 5) if values persist |
| "Login is broken for one tenant" | Bug fix (section 3) | Two-identity check throughout (R-BLD-35) |
| "Upgrade React to 19" | Dependency upgrade (section 4) | UI slice (section 2) for the migrated surface |
| "Move RETRY_BUDGET to the settings class" | Configuration change (section 5) | - |
| "Add `last_login_at` to users" | Schema change (section 6) | Endpoint (section 1) when the column is exposed |
| "Ship the new checkout behind a kill switch" | Feature flag (section 7) | UI slice or endpoint, whichever carries the feature |
| "Integrate the assistant's parser module" | Generated-code integration (section 8) | The workflow of the artifact's own kind |
| "Fix the runbook for cache restores" | Docs-only (section 9) | - |
| "Backfill `discount_capped` for existing rows" | Schema change (section 6) | - |
| "Upgrade pydantic; it also broke validation" | Dependency upgrade (section 4), then bug fix (section 3) | Never both in one slice (R-BLD-05) |

Tiebreakers: the workflow that carries the risk ships last; slices split along workflow
boundaries, not along file boundaries; and when two workflows claim a step, the stricter
verification wins. A task that fits no workflow still gets the evidence block (section 11) -
the workflows are procedures, the evidence block is the law.

---

## 11. The evidence block: a delivery-note template

Every workflow ends here. The evidence block is the delivery note's spine (R-BLD-55 to
R-BLD-60); copy the shape, fill every field, delete nothing - "not applicable" is a valid
entry, silence is not.

```text
Outcome:     <one sentence; the single thing this change does>
Criteria:    <the acceptance criteria, quoted or linked>

Files:
  - <path>  <what changed and why it belongs to the outcome>
  - <path>  <mechanical: generated / lockfile / formatting>

Verified:
  - <tool/command> -> <output summary, quoted>
  - <app run: action> -> <observed result>
  - <boundary or failure path exercised> -> <observation>

Not verified:
  - <check>  <reason; owner and follow-up if one exists>

Risks / limitations:
  - <risk>  <boundary condition where it bites; ticket if tracked>

Exceptions: <R-BLD-XX, reason, compensating check, owner,
             retire-when; or "none">

Mapping:
  - <criterion> -> <test name / command+observation / not-verified entry>
```

Filling rules that reviewers actually check: the verified list quotes output, not
conclusions (R-BLD-59); the not-verified list exists even when it is short (R-BLD-56); every
file in the diff appears in the files section (R-BLD-58); the mapping covers every criterion
from the task's opening (R-BLD-60); and timestamps in the evidence postdate the final commit
(R-BLD-40). A worked example of the filled template lives in
[rules/build-rule-catalog.md](../rules/build-rule-catalog.md), Appendix A.

---

## 12. What these workflows do not cover

**Planning and decomposition.** Workflows start from stated criteria. Where criteria come
from, how work is sliced before a slice exists, and how estimates are formed: the
`collestro-plan` skill. A workflow entered without criteria is a workflow entered blind
(R-BLD-01).

**Security gating.** The workflows validate boundaries and check permissions as a side
effect of building; the systematic security pass - the Security Gate - belongs to
`collestro-secure` before handover, as the main skill's quality checks state.

**Debugging beyond the fix.** Section 3 covers the fix-and-prove path for a reproduced
defect. The deeper discipline - forming hypotheses from symptoms, instrumenting, bisecting -
belongs to `collestro-debug`, and hands back to section 3 when a cause is found.

**Review technique.** The rule catalog's citation snippets (section 9 there) serve
reviewers; the full review procedure is `collestro-review`, which consumes these workflows'
evidence blocks as its input.

**Storage-specific production controls.** Index choices, transaction isolation, cache
invalidation, and timezone handling are controlled by the data readiness checklists
([checklists/](../checklists/)); the schema workflow (section 6) references them and follows
their numbers where they overlap.

**Release mechanics.** Rollout ordering, canary analysis, and release notes are
`collestro-ship` territory; the workflows hand over clean evidence and rehearsed rollbacks,
which is what release mechanics consume.

---

## 13. Running a workflow in agent-assisted mode

The nine workflows translate directly to agent-assisted building, with three adaptations.
They exist because the failure modes of agent-assisted work concentrate in exactly the
places the workflows already guard: claims without runs, fluent output without review, and
verification skipped because "it probably passes".

- **The agent executes and quotes.** Every verification step is executed in the session and
  its output quoted into the note; a probable result is never asserted (R-BLD-59). Where the
  environment cannot run a check, the note says so and the check moves to CI with its result
  reported back (R-BLD-31's edge case).
- **Generated output enters through section 8.** Any agent-authored code is an untrusted
  submission with review before integration, behavior tests written first, and the sweep for
  hallucinated APIs and invented configuration (section 8). The generating agent's own tests
  are evidence about the generator (section 8, step 3).
- **Scope stays human-checked.** Agents drift toward over-building and scope creep; the
  slice rules (R-BLD-05, R-BLD-19, R-BLD-25) and the file-accounting step (R-BLD-58) are
  where the human catches it. The criterion mapping closes the loop: criteria the agent was
  given, criteria it invented, and criteria it silently dropped all become visible in the
  mapping (R-BLD-60).

The human role concentrates in three moments: before (criteria and proof method, R-BLD-01
and R-BLD-03), during (the review gates of section 8), and after (reading the evidence block
critically, R-BLD-55 to R-BLD-60). Everything between is the workflow running, whether the
hands are human or not.

---

## 14. Workflow-to-rule map

The reverse view of the rule catalog's own map (section 11 there): each workflow, the rules
it exercises end to end, and the rules it leans on hardest. Read it when a workflow step
keeps failing - the habit to fix is usually a rule's, and the rule names the correction.

| Workflow | Exercises end to end | Leans on hardest |
|---|---|---|
| 1. Backend endpoint | 01, 02, 03, 05, 07, 09-14, 19, 23-26, 31-38, 55-60 | 14, 23, 24, 35 |
| 2. UI feature slice | 01, 02, 03, 05, 08, 09-13, 19, 21, 22, 27, 31-34, 55-60 | 13, 21, 22 |
| 3. Bug fix with regression test | 01, 04, 06, 08, 09-11, 17, 19, 20, 25, 31-34, 37, 40, 55-60 | 04, 17, 20 |
| 4. Dependency upgrade | 02, 03, 08, 24, 25, 31-33, 36, 39, 40, 49-54, 55-60 | 49, 50, 53, 54 |
| 5. Configuration change | 01, 03, 08, 29, 31, 32, 34, 36, 40, 52-54, 55-60 | 52, 53, 54 |
| 6. Schema change | 04, 05, 07, 31, 37, 39, 40, 54, 55-57 | 07, 37, 39, 54 |
| 7. Feature behind a flag | 01, 05, 13, 19, 21, 25, 26, 31-34, 40, 52-54, 55-60 | 25, 26, 52, 53 |
| 8. Generated-code integration | 02, 08, 09-11, 19, 23, 26, 27, 29, 31-33, 55-60 | 02, 11, 19, 23 |
| 9. Docs-only or migration-only | 01, 02, 05, 08, 25, 27, 28, 31, 37, 39, 54, 55-58 | 31, 32, 55, 56 |

### Verification cheat-sheet

```bash
mkdocs build --strict                     # or: sphinx-build -W docs/ site/
npx markdown-link-check docs/index.md
psql "$DB" -f migrations/0042_backfill.sql                  # rehearsal, timed
psql "$DB" -f migrations/0042_backfill.sql                  # twice: idempotent
```

---

## 15. The pre-flight checklist

One page to run before the first edit of any change, whichever workflow applies. It consolidates the steps every workflow shares; a task that cannot complete it is not ready to build, and the honest output at that point is questions, not code. Print it, paste it into the task, or wire it into the pull-request template - the form matters less than the habit of running it before the editor opens.

```text
PRE-FLIGHT
[ ] 1. Acceptance criteria re-read; each is observable.         (R-BLD-01)
[ ] 2. Proof method named: which test, which run, which output. (R-BLD-03)
[ ] 3. Affected module, callers, and their tests read.          (R-BLD-02)
[ ] 4. Blast radius: callers / data / contracts / config listed
       with a verdict for each.                                 (R-BLD-07)
[ ] 5. Current behavior observed once - baseline captured.      (R-BLD-04)
[ ] 6. Slice statement: one sentence, one outcome.              (R-BLD-05)
[ ] 7. Test runner resolved; behavior list drafted.             (R-BLD-09, 13)
[ ] 8. Environments the change touches are listed.              (R-BLD-53)
[ ] 9. Workflow chosen; secondary workflows named if the task
       spans two.                                               (section 10)
[ ] 10. Rollback shape known, even if it is "revert the commit". (R-BLD-54)
```

Two notes on using it. First, the checklist is fast - ten minutes for most changes - because it asks for observations and statements, not for artifacts: the blast-radius verdicts are one line each, the baseline is one command. Second, items that fail are not blockers; they are the task's real first work. A missing proof method is a design conversation; an unreproducible defect is the reproduction attempt; a blast radius with unknown callers is the caller search. The pre-flight's product is exactly the material the delivery note's opening needs, which is why it exists: run it once and the evidence block is half-written.

---

## 16. Cross-workflow invariants

Eight properties hold in all nine workflows regardless of task type. They are the invariants that make the workflows interchangeable in review: a reviewer who has read one workflow's evidence can read any of them.

- **One slice, one outcome.** Every workflow assumes the change does one reviewable thing; tasks spanning two workflows split into two slices (R-BLD-05).
- **Evidence is produced, not asserted.** Every workflow's verifications quote output from runs that happened in this session, against this code (R-BLD-31, R-BLD-59).
- **The real environment gets a turn.** Tests prove imagined paths; every workflow boots the application and exercises the change where it will run (R-BLD-32).
- **Boundaries are exercised, not enumerated.** The boundary set is selected per change and observed, and unexercised ones are named as not-verified (R-BLD-34, R-BLD-56).
- **The evidence block ends every workflow.** Same shape, same fields, no exceptions for small changes (section 11; R-BLD-55 to R-BLD-60).
- **Nothing merges red.** Scoped suites pass on the final commit, and evidence postdates the last edit (R-BLD-38, R-BLD-40).
- **Rollback is stated before apply.** Whether it is a schema phase, a flag flip, or a revert command, the rollback line exists before the change reaches a shared environment (R-BLD-54).
- **Deviations are recorded, not silent.** Every skipped rule or step is a stated exception with a reason and a compensating check (section 10 of the rule catalog).

---

## 17. Symptoms that you picked the wrong workflow

Workflows fail gracefully - the wrong one simply starts generating friction. These symptoms mean the primary choice was wrong; switch before investing more, and record the switch in the note.

- **Half the steps keep coming back "not applicable".** The workflow's core verifications do not apply to the task; you are running the wrong procedure - a docs task dragged through the endpoint workflow, or vice versa.
- **The decision tree cannot route the task.** If every branch feels like a stretch, the task is probably two tasks; split along the branch that felt forced (R-BLD-05).
- **Verification keeps producing evidence for something else.** The proof method answers a different question than the task's criteria; either the criteria are wrong (fix them first) or the workflow is (switch).
- **The review conversation is about scope, not the change.** Reviewers keep asking "why is this in here?"; the slice boundary is wrong, and usually a secondary workflow should have been its own change.
- **The evidence block keeps having empty rows.** A workflow whose verifications cannot be filled is the wrong shape for the task; the not-verified section is for honest gaps, not for structural mismatch.

Switching workflows mid-task is legitimate and cheap if it happens early: keep the pre-flight output (it is workflow-neutral), keep the baseline observation, and re-route. Switching late is expensive and usually means the slice splits into the two changes it always was.

---

## 18. The terse evidence block for small changes

Small changes get small evidence, not no evidence. The evidence block never disappears (section 11), but for a change with one criterion and a two-line diff, the block legitimately compresses to the shape below - every field present, each entry one line. This is the honest minimum; anything less trades review trust for typing effort, which is a bad trade at any size.

```text
Outcome:   Correct the install docs' Redis port (6379, not 6380).
Criteria:  A stranger can copy the runbook's Redis line verbatim.

Files:
  - docs/install.md   one line corrected

Verified:
  - docs runbook executed in scratch env, in order, from clean state
    -> install completes; app connects to Redis on 6379
  - mkdocs build --strict -> 0 warnings
  - npx markdown-link-check docs/install.md -> all links resolve

Not verified:
  - external mirror sites linked from the page (checker scope only)

Risks / limitations:
  - none known; the port is confirmed against the deployed compose file

Exceptions: none.

Mapping:
  - "stranger can copy the Redis line" -> scratch-env run observed above
```

What the compression keeps: output quoted, not-verified present with a reason, files accounted, mapping closed. What it drops: nothing structural - the brevity comes from the change having one criterion and one file, not from omitting fields. A small change whose note is shorter than this shape is under-reported; a large one whose note is this short is mis-reported.

---

## 19. Keeping this file maintained

The workflows are numbered for stability, like the rule catalog. Adding a workflow takes the next number; a workflow's steps are identifiers, so renumbering existing steps breaks citations from delivery notes and reviews and is done only with a stated migration note. The maintenance rules:

- **A new workflow needs all eight sections** - purpose, preconditions, decision tree, steps with per-step verification, deliverables, failure points, exit criteria, and the cheat-sheet block - because reviewers navigate by structure.
- **Steps cite rules, never restate them.** If a step's text duplicates a rule's statement, the step links the rule instead; duplicated wording is how two files drift.
- **Decision trees stay ASCII and binary-branching.** Each branch answers one question; a tree that cannot decide within its fence is a precondition problem, not a diagram problem.
- **Failure points come from observed incidents,** not imagination; a row without a story behind it is a hypothesis, and hypotheses belong in the decision tree, not the failure table.
- **Retirement is visible.** A workflow that no longer matches practice is marked deprecated in its purpose line for one revision cycle, then removed - the same discipline the rule catalog applies to retired rules.

---

End of the implementation workflows. The procedures assume the rules; the rules assume the laws in [laws/engineering-laws.md](../laws/engineering-laws.md); and the evidence block assumes honesty, which is the one part no workflow can supply.
---

## 20. Workflow interlocks

The nine workflows are the execution stage of the Collestro loop. `collestro-plan` hands in
criteria and a slice statement; a workflow turns one slice into verified, evidenced work;
`collestro-review` consumes the evidence block as its primary input; `collestro-secure` runs
the Security Gate over the boundaries the work touched; `collestro-ship` releases against
the rehearsed rollback. Each workflow's closing artifacts are the next stage's opening
artifacts, which is why the evidence block's shape is fixed (section 11) and why shortcuts
in it are felt downstream, not here. Section 12 named the neighbors; this part specifies the
interfaces: what crosses each boundary, in what form, and what happens when a stage rejects
the work.

### The loop in one picture

```text
collestro-plan -> criteria, proof method, slice statement
  |
  -> build workflow (sections 1-9): one slice, per-step verification, evidence block
       |
       -> collestro-review: reads the evidence block, re-runs the verified list
            |
            +- accept -> collestro-secure: Security Gate over the boundary inventory
            |             +- pass -> collestro-ship: release with the rehearsed rollback
            |             +- fail  -> back to the owning workflow's step (routing table)
            +- reject -> back to the owning workflow's step (routing table)
       |
       -> next slice: riskiest last (section 10); the pre-flight re-runs
```

### The chaining table

| Workflow | Consumes | Hands to review | Hands to secure | Hands to ship |
|---|---|---|---|---|
| 1. Backend endpoint | Criteria, error contract, authorization model | Contract-matrix tests, evidence block | Authorization quadrants, validation points | Failure mapping with correlation ids |
| 2. UI feature slice | Criteria, component inventory | Behavior tests, evidence block | Client-side trust boundaries, token handling | Observed console and network evidence |
| 3. Bug fix with regression test | Reproduction, root cause | Regression test keyed to the cause, evidence block | The unvalidated input the defect exposed | Before and after observations |
| 4. Dependency upgrade | Upgrade intent, lockfile state | Behavioral diff evidence, evidence block | Advisory re-check of the new versions | Revert line, clean upgrade commit |
| 5. Configuration change | Setting inventory, environment list | Applied-environment evidence, evidence block | Secret handling at the new setting | Rollout order per environment |
| 6. Schema change | Expand-contract plan, rehearsal environment | Timed rehearsal output, evidence block | Data exposure of the new columns | Phase gating, reverse statement |
| 7. Feature behind a flag | Flag name, owner, retirement date | Both-states evidence, evidence block | Paths the flag unlocks when on | Flag states, retirement entry |
| 8. Generated-code integration | Untrusted module, behavior list | Sweep result, test-first order, evidence block | Sweep findings on APIs and configuration | The reviewed diff only |
| 9. Docs-only or migration-only | Artifact contract, runbook source | Executed-runbook evidence, evidence block | Statements that would reveal secrets | Regenerated diff, release notes |

Read the table by column: review always receives evidence plus the tests that make the claim
repeatable; secure always receives the boundary inventory plus the specific trust question
the slice raised; ship always receives the rollback shape plus whatever ordering the change
imposes. Read it by row when planning a slice: the row tells you which artifacts the workflow
must finish before the loop can move, and an artifact missing from the row is work the next
stage will bounce back.

### The evidence block as the loop's currency

The fixed shape of the evidence block (section 11) is what makes the handoffs mechanical.
Review parses the mapping field first; secure reads the exceptions line to know which rules
were waived and against what compensating check; ship reads the risks section to know what
the release inherits. A field filled with prose written for a human reader still serves, but
a field left empty forces the next stage to ask the author, which converts what should be a
mechanical handoff into a conversation.

### What review reads first

`collestro-review` starts from the mapping (R-BLD-60) and re-runs the verified list
(R-BLD-59). Beyond that shared entry point, the highest-leverage first check differs by
workflow: for an endpoint, whether the contract matrix covers all four quadrants; for an
upgrade, whether the revert line was rehearsed and the behavioral diff is quoted rather than
summarized; for a schema change, whether rehearsal timings and the reverse statement exist;
for a flag, whether both states were observed; for generated code, whether the sweep ran
before integration. Findings route back into a workflow, never into a free-form thread.

What review does not re-run: the pre-flight observations and the baseline. They are inputs
the workflow consumed, not claims it asserts, and review treats them as stated unless
something in the diff contradicts them - at which point the finding routes to the step that
produced them.

### What secure receives

The Security Gate consumes the workflow's boundary inventory, not the whole diff. Endpoints
declare the authorization quadrants and the validation points; configuration changes declare
how the new setting handles secrets; schema changes declare what the new columns expose;
flags declare the paths they unlock when on. The inventory is built during the workflow, at
the step where the boundary is designed, not assembled afterward for the gate: an inventory
built late is a summary, and a boundary not listed is a boundary not gated.

Where a slice touches no boundary at all - a docs correction, a comment-only diff - the
inventory says so in one line, and the gate records "no boundaries touched" as its finding.
That is a result, not a skip: the gate ran, the inventory was empty, and both facts are
stated in the note.

### Failure routing

A stage that rejects work sends it back to a named workflow step, not to a conversation.
The re-entry points:

| Finding at review or secure | Routed back to | Re-entry point |
|---|---|---|
| A contract quadrant is untested | Workflow 1 | The contract-matrix step; the missing quadrant is written first |
| The fix treats a symptom | Workflow 3 | The root-cause step; the regression test is rewritten against the real cause |
| The upgrade hides a behavior change | Workflow 4 | The behavioral-diff step; the change is classified or reverted |
| The rollback was never executed | The owning workflow | That workflow's rollback step; executed before re-review |
| The note's timestamps predate the final commit | The owning workflow | The verification steps re-run and re-quoted (R-BLD-40) |
| The mapping drops an acceptance criterion | The owning workflow | The mapping completed from the task's opening criteria before re-review |
| Scope crept past the slice | Split per R-BLD-05 | Pre-flight for the new slice; the old note surrenders the extra files |
| Generated code was integrated unreviewed | Workflow 8 | From the top; the integration is void, not patched |
| A boundary reached the gate undocumented | The owning workflow | The step where the boundary is designed; inventory first, gate second |

Re-entry is cheap early and expensive late, the same asymmetry section 17 records for
switching workflows. The finding names the step, the step's own verification re-runs, and
the note gains a line recording what review returned and what changed in response. A finding
that cannot name its re-entry step is a finding about the workflow itself, and is filed
against the maintenance process in section 19.

### Interlock anti-patterns

- **The evidence block assembled during the review conversation.** Review consumes it as
  input; a note written under the reviewer's questions is shaped by the conversation, not by
  the workflow's steps.
- **Secure invoked with a summary instead of the inventory.** "It is a normal endpoint" is
  not a boundary list; the gate either runs on specifics or does not run.
- **Ship receiving a rollback it did not rehearse.** The revert line comes from the
  workflow's own step; if ship has to invent one, the loop failed upstream and the release
  waits.
- **Stages run in parallel on the same slice.** Review of an unfinished slice reviews moving
  ground; the loop is sequential per slice by design, and parallelizing it costs more in
  re-review than it saves in wall time.
- **Findings routed to a person instead of a step.** The routing table is the contract;
  routing by chat converts a reproducible loop into a social one.

### Sequencing across slices

A task spanning two workflows runs them as two slices in sequence (R-BLD-05), riskiest last
(section 10's tiebreaker). Between slices the loop does not reset: the first slice's
evidence block is the second slice's context, the one-branch discipline holds per slice, and
the pre-flight re-runs because the criteria differ even when the environment does not. A
slice's loop closes when review accepts the evidence and the gate passes the inventory; ship
then holds a rehearsed rollback, a stated rollout order, and nothing that was asserted
without a run.

---

## 21. Timing and interruption recovery

Agent sessions end mid-workflow: context windows close, environments reset, a human stops a
run that drifted. An interrupted workflow is not a failed workflow; it is a paused one,
provided the checkpoints existed while it ran. This part defines what each step leaves
behind for the session that resumes, and the protocol that session follows. It exists
because the expensive part of an interruption is not the lost work; it is the lost
distinction between verified state and remembered state.

### The checkpoint discipline

- **A checkpoint is a durable artifact, not a memory.** The step's verification output
  quoted into the draft evidence block, plus a one-line marker naming the next step. An
  uncommitted edit is not a checkpoint; a quoted, timestamped output is. This is R-BLD-40's
  discipline applied mid-workflow instead of only at the end.
- **Checkpoint at step boundaries, not mid-step.** Mid-step state is recoverable by
  re-running the step; the checkpoint's job is to make the boundary visible, so the
  resuming session knows where the boundary is.
- **The resuming session re-verifies before it proceeds.** First act on resume: re-read the
  checkpoint trail, re-run the last recorded verification, and compare. A checkpoint whose
  re-run disagrees with its record invalidates everything after it; the session falls back
  to the last checkpoint that still holds.

The checkpoint record, appended to the draft evidence block as each step's verification
passes:

```text
CHECKPOINT  workflow <k>, step <n>
  verified:  <the step's verification; output quoted, timestamped>
  artifacts: <files created or changed by this step>
  env:       <servers started, migrations applied, flags set, by this step>
  next:      <step n+1; or "blocked: <reason>">
```

The `env` line is the one teams omit and interruptions punish. A resumed session that does
not know a dev server was started, a migration was applied, or a flag was flipped will
either redo the step blindly or build on the state invisibly. Restarting a server is cheap;
not knowing one is running is not.

### What survives an interruption

| State | Survives? | Recovery action |
|---|---|---|
| Committed work with quoted evidence | yes | continue at the checkpoint's next step |
| Uncommitted edits in the worktree | suspect | diff against the checkpoint's artifact list; unlisted edits are reverted, not kept |
| In-memory reasoning: hypotheses, plans, half-designs | no | re-derive from the checkpoint trail; conclusions never carry forward unrecorded |
| Running processes and dev servers | no | restart per the workflow's environment step |
| Environment state: applied migrations, set flags | verify | read it back from the environment, never from the note; record the read as a line |
| The pre-flight baseline observation | yes | it is quoted output; reuse it, do not re-capture |

### The recovery sweep

Before resuming, the new session runs one sweep: list the worktree's actual diff, compare
it against the checkpoint trail's artifact lists, and classify every unlisted change as
re-derivable or suspect. Re-derivable means a recorded step's re-run produces it; suspect
means nobody can say which step made it, and suspect changes are reverted, not inspected
charitably. The sweep's result is one line in the note:

```text
Recovery sweep: <n> unlisted changes; <k> re-derived by re-running step <m>; <j> reverted.
```

The sweep is also the honest answer to "how much of the previous session's work do we
trust": a clean sweep means the checkpoints were real; a sweep that keeps finding orphans
means the workflow ran ahead of its verifications, and the orphans are the proof.

### Per-workflow resume notes

The unit of resume differs by workflow. Resuming at a finer grain than the unit is how
partial state masquerades as progress.

1. **Backend endpoint.** Checkpoint after each contract quadrant lands with its tests
green. On resume, re-run the whole suite before writing the next quadrant: a quadrant that
passed before the interruption and fails after means the worktree drifted, and the drift is
resolved before new work begins. Never resume by shipping the endpoint with quadrants
remaining; the matrix is the deliverable, not scaffolding for it.

2. **UI feature slice.** Checkpoint per behavior test plus its console and network
observations. On resume, re-observe the last interaction: browser state did not survive,
and a screenshot from the dead session is context, not evidence.

3. **Bug fix.** The regression test is the anchor. On resume, run it: red means resume at
the fix step, green means the fix landed and the remaining work is verification. If the
interruption came before reproduction completed, the workflow restarts at reproduction; a
fix without a reproduced defect is restarted entirely (R-BLD-04).

4. **Dependency upgrade.** Never resume mid-upgrade. The lockfile sits at the old or the
new resolved state; re-install to a clean resolved state and restart the upgrade steps. The
behavioral baseline captured before the upgrade is quoted output and stays valid;
re-capturing it invites baseline drift, which is how upgrades get approved against the
wrong comparison.

5. **Configuration change.** Checkpoint per environment, after each application's evidence.
On resume, read the last-applied value back from the environment itself; a note claiming
the value was applied is exactly the claim-without-run pattern the workflows exist to
prevent.

6. **Schema change.** Phases are the resume unit; never resume inside a phase. A backfill
interrupted mid-run resumes by re-running the whole backfill, which is safe because
idempotency was proven in rehearsal, and is exactly why rehearsal precedes application. If
the interrupted step was not idempotent, restore from the rehearsal copy and restart the
phase; the reverse statement exists for this, not for improvisation.

7. **Feature behind a flag.** Checkpoint per state: off-behavior observed, on-behavior
observed. On resume, re-observe both states; the flag's position in the environment is part
of the checkpoint record and part of the re-verification.

8. **Generated-code integration.** The behavior tests were written before the generated
code was read closely, so they survive the interruption intact; resume by running them. If
the interruption preceded the hallucination sweep, the sweep runs before anything else in
the new session: no generated code integrates without a sweep having run, and the sweep
that counts is one whose output is quoted in the checkpoint trail.

9. **Docs-only or migration-only.** Checkpoint after each executed runbook section, always
from a clean state. On resume, re-run the section that was in progress from clean:
executed-runbook evidence comes from complete runs, never resumed ones, because a resumed
run inherits state the reader cannot reproduce.

### Resuming into review

Two interrupted-at-the-boundary cases deserve their own lines. If the interruption came
after the evidence block was complete but before review ran, the resuming session re-runs
the verified list itself before answering any reviewer question: the note's timestamps
predate the break, and review needs evidence postdating the last edit (R-BLD-40). If the
interruption came during review, review restarts; a half-read evidence block is a bias the
reviewer carries forward, and the re-read is cheap relative to a review built on it.

### Interruption is a test of the invariants

An interruption exercises section 16's invariants under worse conditions than review does.
Evidence produced before the break is still evidence, because it was quoted and timestamped;
state that was only remembered is gone, because it was never produced. A workflow that
resumes cleanly is a workflow whose checkpoints were real; one that cannot resume is saying
its verifications were assertions. The recovery sweep's line, the re-run of the last
checkpoint, and the resumed evidence block are reviewed by the same standard as the rest of
the work: interruption changes the session, never the standard.

---

End of the file. The nine workflows carry the rules by number; the two parts above carry the
loop and the interruptions. Everything either produces is judged by one standard: output
that was run, quoted, and timestamped, not output that was asserted.
