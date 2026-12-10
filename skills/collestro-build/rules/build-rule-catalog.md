# Build Rule Catalog

Part of `collestro-build`. This file is the numbered rule set for building features, fixes, and refactors. Every rule states a requirement in RFC-strength wording (MUST, MUST NOT, SHOULD), the reason it exists, how a reviewer or implementer verifies it, a short good and bad snippet, and one edge case. The catalog is written for citation: a review comment that says "violates R-BLD-24" must be enough for the author to look the rule up here without asking.

This catalog deliberately does not restate the engineering laws. SOLID, DRY, KISS, YAGNI, Conway, Hyrum, Gall, Brooks, Goodhart, Demeter, CAP, and Amdahl live in [laws/engineering-laws.md](../laws/engineering-laws.md) and that file stays the authority on when a principle applies and when it does not; rules below name the relevant law where the connection matters. Likewise, the layer-by-layer test recipes (UI component, API contract, data and migration, pure logic) live in [references/testing.md](../references/testing.md); the rules in section 2 govern the practice of testing, that file shows what the tests look like.

## Table of contents

- [How to use this catalog](#how-to-use-this-catalog)
- [Severity legend](#severity-legend)
- [1. Pre-implementation (R-BLD-01 to R-BLD-08)](#1-pre-implementation-r-bld-01-to-r-bld-08)
- [2. Test-first practice (R-BLD-09 to R-BLD-18)](#2-test-first-practice-r-bld-09-to-r-bld-18)
- [3. Implementation (R-BLD-19 to R-BLD-30)](#3-implementation-r-bld-19-to-r-bld-30)
- [4. Verification (R-BLD-31 to R-BLD-40)](#4-verification-r-bld-31-to-r-bld-40)
- [5. Refactoring (R-BLD-41 to R-BLD-48)](#5-refactoring-r-bld-41-to-r-bld-48)
- [6. Dependency and configuration changes (R-BLD-49 to R-BLD-54)](#6-dependency-and-configuration-changes-r-bld-49-to-r-bld-54)
- [7. Reporting (R-BLD-55 to R-BLD-60)](#7-reporting-r-bld-55-to-r-bld-60)
- [8. Quick selection by situation](#8-quick-selection-by-situation)
- [9. Citation snippets for reviews](#9-citation-snippets-for-reviews)
- [10. Recording an exception](#10-recording-an-exception)
- [11. Mapping rules to the implementation workflows](#11-mapping-rules-to-the-implementation-workflows)
- [12. Glossary of terms used in this catalog](#12-glossary-of-terms-used-in-this-catalog)
- [13. Scope and limits of this catalog](#13-scope-and-limits-of-this-catalog)
- [14. Rule-to-law cross-reference](#14-rule-to-law-cross-reference)
- [15. Worked micro-cases](#15-worked-micro-cases)
- [16. Compliance spot-checks](#16-compliance-spot-checks)
- [17. Adoption in the first week](#17-adoption-in-the-first-week)
- [18. Keyword index](#18-keyword-index)
- [19. The ten rules to keep when everything else is forgotten](#19-the-ten-rules-to-keep-when-everything-else-is-forgotten)
- [Appendix A: Worked delivery note](#appendix-a-worked-delivery-note)
- [Appendix B: Verification command cookbook](#appendix-b-verification-command-cookbook)
- [Appendix C: Common objections and answers](#appendix-c-common-objections-and-answers)

## How to use this catalog

- **Cite by number.** In reviews, delivery notes, and task comments, refer to rules as `R-BLD-XX` plus a one-line reason. Do not copy rule text into other files; link here so the wording has one authoritative home.
- **Order of application.** Sections 1 and 2 apply before and while the first test is written. Section 3 applies while writing the implementation. Section 4 applies before any claim of done. Section 5 applies whenever the change is structural. Section 6 applies whenever dependencies, build inputs, or environment values change. Section 7 applies at handover, always.
- **MUST deviations need recorded exceptions.** A recorded exception names the rule, the reason, the compensating check, and the owner. An unrecorded deviation is a defect, not a judgement call.
- **SHOULD deviations need a stated reason.** One sentence in the delivery note is enough; silence is not.
- **Specificity wins.** A project-level convention or a direct user instruction overrides a rule; the deviation is then stated, not silent, and it is stated once, where the decision is made.
- **Rules compose.** Verification rules (31-40) apply to every other section: a refactor, an upgrade, and a flag removal all end in the same verification and reporting gate.
- **Do not widen scope with rules.** The catalog governs the change at hand. Applying section 5 refactoring rules to a docs-only change, or section 6 rules to a one-file fix, is misapplication, not rigor.

## Severity legend

| Marker | Meaning | Handling of deviation |
|---|---|---|
| MUST | A requirement. The change is not acceptable without it. | Blocker. Fix, or record an explicit exception before handover. |
| MUST NOT | A prohibition. The change is not acceptable with it. | Blocker. Remove the behavior or record an explicit exception with a compensating check. |
| SHOULD | A strong default. Follow it unless the specific situation gives a reason not to. | State the reason in one sentence in the delivery note. No exception ritual needed. |

Effort to verify is intentionally not part of the legend: a cheap-to-check MUST is still a MUST, and an expensive-to-check SHOULD still needs a stated reason. If verification cost is the reason a SHOULD is skipped, that is exactly the sentence the delivery note needs.

## 1. Pre-implementation (R-BLD-01 to R-BLD-08)

These rules govern everything that happens before the first line of the change is written. They exist because the cheapest moment to prevent a defect is before the code exists, and because most rework traces to a criterion or a caller that was never read.

### R-BLD-01  -  Re-read the acceptance criteria before writing code

**Statement.** The implementer MUST re-read the acceptance criteria immediately before the first edit of every task and MUST be able to name, in one sentence each, the observable outcome and the method by which it will be proven.

**Rationale.** Most "done" disputes trace to criteria that were read once at kickoff and never again. Criteria also drift: tickets get edited, reviewers add notes, and the implementer who works from memory builds the first version of the task. Re-reading costs one minute and catches drift between what was planned, what the ticket now says, and what is about to be built.

**Verification.** The delivery note paraphrases each acceptance criterion and points to the evidence that satisfies it; R-BLD-60 closes this mapping at handover.

```text
Good: the task opens with the contract restated.
  AC-1: "A logged-out visitor submitting the form sees a confirmation page
         and receives no email."
  Proof: run the app, submit the form, observe the page; inspect logs for
         absence of email events.
```

```text
Bad: the task opens with "add the form component". No outcome named, no
proof method. Two days later the implementer discovers the no-email rule
and rewrites the submission flow.
```

**Edge case.** When criteria are genuinely ambiguous, re-reading is not enough: the implementer MUST resolve the ambiguity with the requester before the first edit, because a guessed criterion amplifies into rework proportional to the size of the change.

---

### R-BLD-02  -  Read the affected module, its callers, and its tests before editing

**Statement.** Before editing a module, the implementer MUST read the module itself, every direct caller in the repository, and the tests that cover it. MUST NOT make the first edit based on the diff view alone.

**Rationale.** A change that looks local often breaks a hidden contract: an ordering assumption, a shared cache key, a method that is also an interface implementation. Callers and tests encode those contracts; the diff view shows none of them. This is the practical application of the Law of Demeter and Hyrum's Law from [laws/engineering-laws.md](../laws/engineering-laws.md)  -  with enough callers, observable behavior is the contract, whether or not it was promised.

**Verification.** The delivery note or pull request description lists the callers found and states, for each, whether it needed a change or was confirmed unaffected.

```bash
# Good: enumerate the callers before touching the signature
rg "calculate_total\(" --type py
```

```text
Bad: rename calculate_total to compute_total, run the service tests,
ship. A caller in the reporting job that imports the old name breaks the
nightly batch, which no service test exercises.
```

**Edge case.** In dynamically typed languages the caller search is textual and can miss reflective or string-built calls; where reflection is plausible, the implementer MUST widen verification to runtime exercise (R-BLD-32) instead of trusting grep.

---

### R-BLD-03  -  Name the proof before naming the code

**Statement.** For every change, the implementer MUST decide, before implementation, how the result will be proven: which test, which manual exercise, which observation. A change whose proof cannot be stated MUST NOT be started.

**Rationale.** "How will I know it works" is a design question. Answering it early exposes missing test infrastructure, missing fixtures, and missing observability while they are still cheap to fix. Answering it late turns verification into a formality performed on whatever code happened to get written.

**Verification.** The first artifact of the task (test file, checklist entry, or delivery note draft) states the proof method explicitly.

```text
Good: "Proof = pytest tests/orders/test_discount.py::test_bulk_cap plus
manual run: apply 12 items, observe capped total in UI and response."
```

```text
Bad: the change is written first; verification is later described as
"tests pass", with nobody able to say which behavior the tests protect.
```

**Edge case.** Exploratory spikes with no stable behavior are the legitimate exception, per [references/testing.md](../references/testing.md): the exception is stated up front ("spike, verified by manual observation only"), not discovered at handover.

---

### R-BLD-04  -  Establish the current behavior before changing it

**Statement.** Before changing behavior, the implementer MUST observe the current behavior by running the affected path once: the exact request, the exact click, the exact query. MUST NOT fix a defect that has not been reproduced, and MUST NOT extend behavior without knowing what it does today.

**Rationale.** An unreproduced bug report may be a stale client, a permissions issue, or a different environment; fixing blind produces a change that does not address the cause and cannot be shown to have fixed anything. For extensions, the baseline is what makes the diff reviewable: the reviewer compares observed before against observed after.

**Verification.** The delivery note records the reproduction: the steps, the observed result, and the environment in which both were observed.

```bash
# Good: baseline captured before the fix
curl -s -X POST /api/orders -d '{"qty": -1}' | jq .
# -> 200 {"total": 0}   (defect reproduced: negative qty accepted)
```

```text
Bad: the fix for "total is wrong for negative quantity" is written from
the ticket text; after deployment the reporter still sees the old behavior
because the actual path was the mobile client's separate endpoint.
```

**Edge case.** When a defect cannot be reproduced locally, the implementer MUST NOT push a speculative fix to production paths; the correct artifact is the smallest reproduction attempt plus the environmental differences that were ruled out, reported honestly (R-BLD-55).

---

### R-BLD-05  -  Slice the work so one change does one thing

**Statement.** The implementer MUST decompose work into changes that are individually reviewable and individually shippable. One change MUST NOT mix a behavior fix with an unrelated refactor, an upgrade, or a formatting sweep.

**Rationale.** Small slices are the core standard of `collestro-build`: they make review fast, rollback safe, and blame precise. A mixed change forces the reviewer to untangle intent from incident, and it forces rollback to be all-or-nothing when the defect is in one part.

**Verification.** The pull request description states the single outcome of the change in one sentence; every file in the diff is explainable by that sentence.

```text
Good PR: "Cap bulk discounts at the item price floor."
  - discount.py (cap logic), test file, nothing else.
```

```text
Bad PR: "Discount cap + upgrade pydantic + rename variables in orders/ +
black reformat of the repo." Review of the cap logic is buried under
4000 lines of noise; the upgrade and the cap cannot be rolled back apart.
```

**Edge case.** When a refactor is genuinely required before the fix can land (a missing seam), the refactor is its own change with green tests before and after (R-BLD-43), and the fix follows as a second change.

---

### R-BLD-06  -  Name the behavior before writing the test

**Statement.** The implementer MUST be able to state the behavior under test as a sentence naming an actor, an action, and an observable result, and MUST use that sentence as the test name. MUST NOT begin with a test named after a method or a code path.

**Rationale.** The test-first loop is a design technique, not a coverage ritual: writing the sentence forces the interface into words before it exists in code. A test named `test_calculator_2` says nothing when it fails; a test named `bulk discount never drops total below item price floor` is a specification that reads aloud.

**Verification.** Every new test name is a behavior sentence; no test name contains only method names, numbers, or the word "works".

```python
# Good
def test_bulk_discount_caps_at_item_price_floor():
    ...
```

```python
# Bad
def test_discount_logic_v2():
    ...
```

**Edge case.** When the natural name exceeds one sentence (a rule with several clauses), that is a signal the behavior needs splitting: several tests, each one clause, is the correct outcome, not one long test.

---

### R-BLD-07  -  Map the blast radius before the change

**Statement.** For every change, the implementer MUST identify what depends on the code being changed: direct callers, persisted data shapes, public contracts (APIs, events, queues, files), and configuration read at startup. MUST NOT describe a change as local without having checked these four surfaces.

**Rationale.** The four surfaces are where local changes become incidents: callers break on renames, consumers break on data-shape drift, contract consumers break on schema drift (Hyrum's Law again), and startup config breaks on deploy rather than on test. Mapping them converts "should be safe" into an enumerated argument.

**Verification.** The delivery note lists the four surfaces with a yes/no/unaffected verdict for each.

```text
Good:
  callers:    orders.api, orders.cli  -> unaffected (signature unchanged)
  data:       none persisted by this path
  contracts:  GET /orders response    -> adds optional field, additive, OK
  config:     reads DISCOUNT_CAP env  -> new, default set, added to env docs
```

```text
Bad: "small change to the serializer"  -  which also widens the queue
message schema consumed by two other services; neither service is
checked, one crashes on the next deploy.
```

**Edge case.** In monorepos with generated clients, contracts are the generated types: regenerate them as part of the change and commit the diff, or the two services will pass tests against stale shapes.

---

### R-BLD-08  -  Check for an existing implementation before adding one

**Statement.** Before adding a helper, an abstraction, or a configuration knob, the implementer MUST search the repository for an existing implementation of the same knowledge, including dead code, feature-flagged alternatives, and utility modules. MUST NOT introduce a second definition of a rule that already exists.

**Rationale.** Duplicated knowledge is the DRY violation that matters (see [laws/engineering-laws.md](../laws/engineering-laws.md)): two definitions of the same rule will drift, and the drift will be found by users rather than by tests. Repositories also accumulate dormant implementations behind flags; wiring to those beats writing a third path.

**Verification.** The delivery note names the search performed and the result ("existing limit util found, reused" or "none found, added one").

```bash
rg -i "rate.?limit" src/ --type py
```

```python
# Bad: a new throttle written in the endpoint while
# middleware/ratelimit.py already enforces a global one; two budgets now
# disagree under load and neither test suite covers the other.
```

**Edge case.** Two implementations that look alike but change for different reasons are not a violation; extracting them into a shared helper would be the wrong abstraction. The search rules out duplication of knowledge, not similarity of text.

---

## 2. Test-first practice (R-BLD-09 to R-BLD-18)

These rules govern how tests are written and what they are allowed to assert. They implement the red-green-refactor standard from the main `collestro-build` skill; the concrete per-layer shapes (UI, API, data, pure logic) are recipes in [references/testing.md](../references/testing.md) and are not repeated here.

### R-BLD-09  -  Write the failing test before the implementation when behavior is stable

**Statement.** When the behavior is stable and known, the implementer MUST write the smallest failing test before writing the implementation that satisfies it. MUST NOT apply this to throwaway prototypes or code with no stable behavior; those follow the recorded-exception path of R-BLD-18 instead.

**Rationale.** The failing test is a design instrument: it forces the interface to exist in words and usage before it exists in code, which regularly produces a simpler interface than implementing first. It also guarantees the test can fail, which is the only way the test proves anything at all.

**Verification.** The diff or commit history shows the test existing and failing before the implementation exists; the delivery note states the observed failure.

```python
# Good: behavior named, smallest assertion that can fail
def test_bulk_discount_caps_at_item_price_floor():
    assert total_for(qty=12, unit_price=10.0) == 100.0
```

```python
# Bad: the "test-first" step is a 40-line fixture suite written after the
# feature, exercising three code paths nobody designed for.
```

**Edge case.** When the failing test requires infrastructure that does not exist yet (a runner, a fixture, a test database), building that infrastructure is part of the first slice; do not silently skip the test because setup is missing (see [references/testing.md](../references/testing.md), first section).

---

### R-BLD-10  -  Confirm the failure is the expected failure

**Statement.** After writing the failing test, the implementer MUST run it once and confirm it fails because the behavior is missing, not because of a typo, an import error, or a broken fixture. MUST NOT write implementation against a test that fails for an unexamined reason.

**Rationale.** A test that fails for the wrong reason can pass for the wrong reason. The classic case is a fixture that never loads: the test "fails" before and "passes" after because the fixture silently returns nothing, and the suite is now theater. The red step exists to be read, not just observed.

**Verification.** The delivery note states the failure mode observed ("fails: AssertionError, cap not applied"), not just "red".

```text
Good: "red for the right reason:
  AssertionError: assert 90.0 == 100.0  (cap missing)"
```

```text
Bad: "red"  -  the actual failure is ModuleNotFoundError on a mistyped
import; after "fixing" the import the test is green without ever
exercising the new code.
```

**Edge case.** Parameterized tests must be checked individually on first run: confirm at least one parameter produces the expected failure, or the suite may be vacuously green.

---

### R-BLD-11  -  Assert observable behavior, not implementation details

**Statement.** Tests MUST assert what a caller or user observes: returned values, rendered text and roles, sent payloads, status codes, persisted rows. Tests MUST NOT assert class names, internal state variables, call-order of private functions, or snapshot-of-everything, except where that snapshot is itself the contract (a serializer's output schema, a compiler's AST).

**Rationale.** Tests coupled to internals break on harmless refactors, which trains the team to update tests mechanically and eventually to distrust them. Tests coupled to behavior survive refactoring and only fail when the user-visible contract changes. This is the anti-pattern table's first row from the main skill, stated as a rule.

**Verification.** Review reads each new assertion and asks "would this assertion still hold after renaming internals?" If not, the assertion is rewritten at the layer above.

```python
# Good: observable through the public surface
assert response.status_code == 422
assert response.json()["errors"][0]["field"] == "qty"
```

```python
# Bad: coupled to internals
assert order_service._validate_qty.call_count == 2
```

**Edge case.** Legacy code sometimes has no observable seam short of the database; in that case the observable layer is the persisted row, not the private method  -  go one layer out, not one layer in.

---

### R-BLD-12  -  One behavior per test, named by that behavior

**Statement.** Each test function MUST verify exactly one behavior. MUST NOT chain assertions across unrelated behaviors in one test, and MUST NOT parameterize parameters that change the behavior under test rather than its input data.

**Rationale.** When a multi-behavior test fails, the failure does not localize: the reader cannot tell which contract broke without debugging the test itself. One-behavior tests also act as a checklist of the contracts; deleting or skipping one is visible.

**Verification.** Each new test's body can be described by its name alone; a failing test's name is enough to know what broke without opening the file.

```python
# Good: input varies, behavior does not
@pytest.mark.parametrize("qty,expected", [(1, 10.0), (12, 100.0), (13, 110.0)])
def test_bulk_price_per_ten_units(qty, expected): ...
```

```python
# Bad: one test asserting validation, pricing, and notification; a
# notification regression is reported as a pricing failure.
```

**Edge case.** End-to-end tests legitimately traverse many behaviors; there the rule applies at the assertion level  -  each assertion names one observable outcome, and the test is understood as a journey, not a unit.

---

### R-BLD-13  -  Cover every state the user can hit, not only the happy path

**Statement.** For any user-facing change, the test set MUST include the states the user can reach: loading, empty, error, permission-denied, and recovery. MUST NOT merge a change whose tests or manual exercise cover only the success path.

**Rationale.** The happy path is the minority of executions. Most support tickets and most incidents originate in states the implementer did not exercise: the empty list, the timed-out request, the second retry, the missing permission. Handling every state is a standard of the main skill; testing them is what makes the standard checkable.

**Verification.** The delivery note lists the five states with the evidence for each (test name or manual observation), or names the states that do not apply and why.

```javascript
// Good: error state is part of the component contract
test("shows retry and keeps the draft when save fails", async () => {
  server.use(saveError);
  await user.type(draft, "half-written note");
  await user.click(save);
  expect(screen.getByRole("button", { name: /retry/i })).toBeEnabled();
  expect(screen.getByDisplayValue("half-written note")).toBeVisible();
});
```

```javascript
// Bad: tests click save, assert the success toast, merge. The 500 path
// clears the textarea; users lose work and the bug ships.
```

**Edge case.** Internal-only changes (a CLI flag, a build script) do not have all five states; the rule then applies to the reachable states  -  for a CLI, success, invalid input, and failure with nonzero exit.

---

### R-BLD-14  -  Test the endpoint contract in order: happy path, validation, authorization, failure

**Statement.** Tests for an HTTP or RPC endpoint MUST cover, at minimum: one valid request with the response shape clients rely on; one test per invalid-field class with the mapped 4xx; the authorization matrix (allowed role succeeds, disallowed role gets 403 and cannot reach another tenant's data); and one injected dependency failure mapped to the error contract. A thin pass-through endpoint MAY reduce this to happy path plus authorization.

**Rationale.** These four are the contract's load-bearing parts, in the order clients discover them: what a valid call returns, what an invalid call costs, who may call it, and what happens when the system behind it is down. Testing them in order catches the most expensive class of defect first  -  silent partial writes and cross-tenant reads.

**Verification.** The endpoint's test file contains one test (or parameter group) per quadrant; the delivery note references them.

```python
def test_other_tenant_order_is_403_not_404(client, tenant_a, tenant_b):
    r = client.get(f"/orders/{tenant_b.order_id}", headers=tenant_a.auth)
    assert r.status_code == 403
    assert tenant_b.order_id not in r.text
```

```python
# Bad: only the happy path is tested; authorization lives in a decorator
# that the e2e suite never loads with two tenants.
```

**Edge case.** Idempotent and retried requests (webhooks, payment callbacks) are part of the contract: add a replayed-duplicate test to the matrix, or a redelivered webhook will double-apply.

---

### R-BLD-15  -  Prefer fakes at boundaries over mocking everything

**Statement.** Tests MUST use real implementations or hand-written fakes for stable boundaries (time, storage, queue) and MUST NOT mock the unit under test's own internals. Third-party mocks are permitted only where the real dependency cannot run in the test environment, and each such mock MUST encode the dependency's real contract, including its failure mode.

**Rationale.** A mock that restates the implementation ("mock returns X, assert X") verifies wiring to the mock, not behavior. Fakes that implement the real contract  -  an in-memory store, a fake clock  -  keep tests fast while keeping them honest, and they encode the failure mode, which is the part that matters in incidents.

**Verification.** Review inspects each mock: if deleting the mock's behavior would not make any assertion fail, the test is testing the mock and is rewritten.

```python
class FakeClock:
    def __init__(self, start): self.now = start
    def advance(self, **kw): self.now += timedelta(**kw)

def test_token_expires_after_15_minutes(fake_clock):
    tok = issue(user, clock=fake_clock)
    fake_clock.advance(minutes=16)
    assert is_valid(tok, clock=fake_clock) is False
```

```python
# Bad: MagicMock(clock) with a scripted now() that never moves; the
# expiry test passes and real tokens never expire.
```

**Edge case.** Some SDKs have no stable contract to fake; when mocking is the only option, pin the mocked interaction with one integration test against the real service, run on a slower cadence, so the mock's assumptions are periodically audited.

---

### R-BLD-16  -  Tests are fast and deterministic; a flaky test is a failing test

**Statement.** The implementer MUST keep new tests deterministic (no sleeps, no wall-clock reads, no network, no ordering dependence) and fast enough to run on every change. MUST NOT merge a change on top of a known-flaky test; a flaky test is quarantined or fixed in the same change that touches its area, and a skip MUST carry a reason and an owner.

**Rationale.** A flaky test destroys the value of the whole suite: once red means "maybe", green means nothing, and the team stops investigating failures. Determinism also protects the red-green loop  -  R-BLD-10 is impossible on a test whose result varies.

**Verification.** New tests pass 20 consecutive local runs for any test found to involve timing or async behavior; the suite runs in minutes, not tens of minutes.

```python
# Good: time is controlled, no sleeps
fake_clock.advance(minutes=16)
```

```python
# Bad: the test passes locally and flakes in CI
time.sleep(1.5)
assert job.completed
```

**Edge case.** Some integration tests genuinely need real timing (a lease that expires server-side). Where the system under test cannot be clock-controlled, prefer polling with deadline over sleeps, and mark the test to run on the slower cadence rather than on every commit.

---

### R-BLD-17  -  Every bug fix ships with a regression test that failed first

**Statement.** A change that fixes a defect MUST include a test that fails against the pre-fix code and passes against the fixed code. MUST NOT describe a defect as fixed if no such test exists; the only recorded exception is a defect that cannot be exercised automatically, and that exception MUST state how the fix was verified manually.

**Rationale.** The regression test is the only durable proof the fix addresses the defect and the cheapest insurance against reintroduction. It also documents the bug in executable form, which outlives the ticket. "Fixed and verified by hand" rots; "fails first, passes now" does not.

**Verification.** Reverting the fix commit makes the regression test red; restoring it makes it green. This one-line check is run by the author before handover and is cheap enough to demand every time.

```bash
git revert --no-commit HEAD && pytest tests/test_qty_cap.py::test_negative_qty_rejected ; git revert --abort
```

```text
Bad: the fix is a one-line guard; no test because "it's trivial".
Six months later a refactor of the guard clause silently reintroduces
the defect that paged someone at 3am.
```

**Edge case.** Environment-only defects (a broken volume mount, a missing env var) cannot be regression-tested in code; the recorded artifact is then the reproduction command and the configuration diff, filed where configuration lives, not in the code tests.

---

### R-BLD-18  -  Record an explicit exception when no automated test is added

**Statement.** When a change ships without an automated test, the delivery note MUST state: that no test was added, the reason, the exact commands or observations used instead, and what would justify adding the test later. Silence is a defect.

**Rationale.** Un-tested changes are sometimes right: a rename, a copy edit, a throwaway spike. The failure mode is not the exception itself but the unrecorded exception, which later readers discover by incident. A recorded exception converts "we forgot" into "we decided, and here is the evidence".

**Verification.** The delivery note contains a sentence of the form: "No automated test because <reason>; verified by <exact command/observation>; add a test when <trigger>."

```text
Good: "No automated test because this is a one-line copy fix in the
legal footer; verified by rendering the page locally and diffing the
text; add a test if the footer ever becomes data-driven."
```

```text
Bad: PR body says "tests pass" while the changed file has no tests and
nobody records why  -  the reviewer must ask, and the answer is lost.
```

**Edge case.** The exception does not exempt the change from R-BLD-31 through R-BLD-33: lint, running the application, and inspecting logs still apply to un-tested changes, often mattering more there.

---

## 3. Implementation (R-BLD-19 to R-BLD-30)

These rules govern the code written while the tests are being turned green. They are the smallest-unit disciplines: what a change may touch, what it must handle, and what it must not smuggle in.

### R-BLD-19  -  Implement the smallest change that passes the test

**Statement.** The implementer MUST implement the smallest change that turns the failing test green, and MUST NOT build ahead for anticipated needs. Genericity is added when a second real case arrives, not before (YAGNI, see [laws/engineering-laws.md](../laws/engineering-laws.md)).

**Rationale.** The smallest passing change keeps the diff reviewable and the intent legible. Built-ahead abstractions encode guesses, and guesses are wrong more often than their cost justifies; every unused branch is also untested code the team maintains.

**Verification.** The diff contains no branch, parameter, or abstraction that no test or caller exercises. Review asks of each addition: "which test made this necessary?"

```python
# Good: exactly the rule the test demands
def price(qty, unit_price):
    return qty * unit_price
```

```python
# Bad: a DiscountStrategy registry, a config knob for future tiers, and
# a plugin interface  -  all for one multiplication, none exercised.
```

**Edge case.** Things expensive to retrofit (data migrations, public API shapes, security boundaries) deserve earlier thought even under YAGNI; "smallest" applies to code, not to the consequence surface named in R-BLD-07.

---

### R-BLD-20  -  Fix the cause, not the symptom

**Statement.** When a test or an incident reveals a defect, the fix MUST address the originating cause. Symptom patches (a guard clause where state is produced, a retry where a contract is broken, a catch-all where an error should be mapped) MUST NOT ship without also addressing the origin, or without a recorded reason why the origin cannot be fixed now.

**Rationale.** Symptom patches accumulate into defensive thickets that hide real faults: the system keeps producing bad state, and each new layer papers over it at runtime cost and comprehension cost. Cause fixes keep the system legible.

**Verification.** The delivery note states the cause in one sentence and explains how the change addresses that cause, not only its visible effect.

```python
# Good: the cause is unvalidated input crossing the boundary
if qty <= 0:
    raise ValidationError("qty must be positive")
```

```python
# Bad: the symptom patch
try:
    total = price(order)
except ValueError:
    total = 0  # swallows the invalid order into a fake zero-total
```

**Edge case.** Genuine defense at boundaries (validating at the API edge as well as the domain) is not a symptom patch; it is boundary validation per R-BLD-23. The rule targets patches inside the domain that exist to absorb errors the domain itself should never produce.

---

### R-BLD-21  -  Handle every state: loading, empty, error, disabled, success

**Statement.** User-facing changes MUST define and implement all five states: loading, empty, error, disabled, and success. MUST NOT ship a view or flow for which any reachable state is undefined  -  the blank screen, the eternal spinner, the disabled button with no explanation.

**Rationale.** Undefined states are where users lose trust: they cannot tell whether the system is working, whether their input was kept, or whether to retry. Defining the five states is cheap at design time and expensive at 3am.

**Verification.** Each state is exercised once in the real application (R-BLD-32) or in a component test (R-BLD-13), and the delivery note lists them.

```jsx
{isLoading ? <Spinner label="Loading invoices" />
 : items.length === 0 ? <EmptyState action={<NewInvoiceButton />} />
 : error ? <ErrorState onRetry={refetch} />
 : <InvoiceTable items={items} />}
```

```jsx
// Bad: only the success render; the first-load shows a white panel and
// the failure shows the same white panel forever.
```

**Edge case.** States can be compound (loading an empty list after an error). Define precedence explicitly  -  usually error over empty over loading  -  or the UI will flicker between states on retries.

---

### R-BLD-22  -  Preserve user input across errors and reloads

**Statement.** Any flow that accepts user input MUST preserve that input across validation failures, network errors, retries, and accidental reloads, unless the user explicitly discards it. MUST NOT clear a form, a draft, or a selection as a side effect of an error.

**Rationale.** Lost work is the fastest way to lose a user. The main skill's standards name this directly ("Never clear user input or lose a draft as a side effect"); the rule makes it checkable: for each input surface, the error path is exercised and the value is still there.

**Verification.** The error-state test or manual exercise asserts the previously typed value is still present after the failure and after the retry.

```javascript
test("failed save keeps the draft", async () => {
  await user.type(title, "Q3 report");
  server.use(saveError);
  await user.click(save);
  expect(screen.getByDisplayValue("Q3 report")).toBeVisible();
});
```

```javascript
// Bad: catch (e) { reset(form); toast("Something went wrong") }  - 
// the user's paragraph is gone and the toast is the only explanation.
```

**Edge case.** Security-sensitive surfaces (a password field, a one-time code) may legitimately clear on failure; the clearing is then deliberate, stated in the delivery note, and never applied to long-form content.

---

### R-BLD-23  -  Validate at the boundary; treat everything crossing it as untrusted

**Statement.** Data entering the system  -  HTTP bodies, query strings, queue messages, uploaded files, environment values, third-party responses  -  MUST be validated against a schema at the point of entry. MUST NOT pass raw boundary data into domain logic, and MUST NOT validate the same fact in five places instead of one.

**Rationale.** One validated boundary keeps the domain able to trust its inputs, which is what lets domain code stay simple. Scattered ad-hoc checks rot; a schema check at the edge is declarative, testable, and produces the error contract for free.

**Verification.** For each new input, review can name the schema that validates it and the error that a malformed value produces.

```python
class OrderIn(BaseModel):
    qty: PositiveInt
    unit_price: Decimal = Field(max_digits=12, decimal_places=2)
```

```python
# Bad: handler reads request.json() directly and does
# int(data["qty"])  -  a string "12" or a float 12.5 becomes a
# TypeError in the domain, or worse, a silent truncation.
```

**Edge case.** Internal calls between the system's own modules are not boundaries; validating their arguments with schemas everywhere is ceremony. The rule applies where the data source is outside the process's trust domain.

---

### R-BLD-24  -  Map internal failures to the error contract; never leak internals

**Statement.** Every failure that crosses an interface MUST be expressed in the interface's error contract: defined codes or types, stable field names, and a message safe to show. MUST NOT return stack traces, driver messages, SQL fragments, or internal hostnames to clients; MUST NOT invent a new error shape per endpoint.

**Rationale.** The error contract is part of the API, and clients build on it  -  inventing shapes per endpoint makes client error handling impossible, while leaking internals turns every exception into an information-disclosure incident. A mapped error is also the difference between a debuggable and an undiscoverable failure.

**Verification.** The failure-injection test (R-BLD-14 quadrant four) asserts the mapped shape, and the response body contains no stack trace or driver text.

```python
@app.exception_handler(AppError)
def mapped(request, exc):
    return JSONResponse(422, {"error": {"code": exc.code, "message": exc.safe_message}})
```

```python
# Bad: an unhandled IntegrityError surfaces as
# 500 {"detail": 'duplicate key value violates unique constraint
# "orders_email_key"'}  -  schema details in the response, no code.
```

**Edge case.** Log the rich internal detail where the team can see it (structured logs with the correlation id), and return the correlation id in the contract  -  the client can report it, the operator can find it, and nothing internal crosses the wire.

---

### R-BLD-25  -  Keep the change focused; do not smuggle scope

**Statement.** A change MUST contain only what its stated outcome requires (R-BLD-05). MUST NOT bundle drive-by fixes, dependency bumps, generated-file churn, or formatting sweeps into a behavior change; each belongs in its own change.

**Rationale.** Hidden scope is where review fails: the reviewer approves the named outcome and unknowingly approves the unbundled upgrade. Mixed changes also make bisect and rollback useless  -  the one commit that "fixed the login bug" also migrated the database.

**Verification.** The file list of the diff is walked once; every file is explainable by the stated outcome, or the extra work is split out.

```text
Good diff: 3 files  -  handler, schema, test. Each traceable to
"validate qty at the order boundary".
```

```text
Bad diff: the same 3 files plus package-lock.json, a renamed column,
and 200 reformatted lines "while we were here".
```

**Edge case.** When a shared file (generated types, a lockfile) changes as a mechanical consequence of the named outcome, keep the consequence in the change but mark it in the description as generated or mechanical, so the reviewer knows what to skim.

---

### R-BLD-26  -  Leave no dead code, debug logging, or commented-out blocks

**Statement.** Before handover, the change MUST NOT contain: debug prints or console logs added for investigation, commented-out code, unused branches or parameters, feature leftovers behind nothing (a flag that no longer exists), or TODOs that promise work this change was supposed to do. VCS history is the archive; deleted code is not lost.

**Rationale.** Dead code misleads the next reader about what runs, and debug logging in shared paths leaks noise (and sometimes data) into production. The main skill names this as a standard; the rule makes it a pre-handover gate rather than a hope.

**Verification.** The author greps their own diff for `console.log`, `print(`, leftover marker comments, `# debug`, and commented-out blocks; the delivery note states the check was done.

```bash
rg -n "console\.log|print\(|fixme|hack|debug" --glob '!**/tests/**'
```

```python
# Bad: the investigation left behind
# print(f"DEBUG order={order}")   # remove before merge? "later"
if flag or True:                  # leftover experiment, always true
    ...
```

**Edge case.** Intentional, permanent logging is not debug logging: structured logs with levels and correlation ids are part of the deliverable (R-BLD-24's log-side twin). The rule targets investigation artifacts, not observability.

---

### R-BLD-27  -  Follow the project's conventions over personal preference

**Statement.** The implementer MUST match the conventions of the surrounding code: naming, module layout, error style, test organization, framework idioms. MUST NOT introduce a second idiom for the same problem, and MUST NOT reformat untouched lines.

**Rationale.** Consistency is what makes a codebase navigable; two idioms for one problem doubles the reader's vocabulary and halves trust in patterns ("is this repository the old style or the new?"). Convention also carries hidden contracts  -  the framework's idioms often wire behavior that a private idiom silently drops.

**Verification.** The diff's new code is indistinguishable in style from its neighbors; the linter with the project's config passes without new suppressions.

```python
# Good: matches the surrounding handlers' structure and naming
def create_order(...) -> OrderResponse: ...
```

```python
# Bad: one functional-style pipeline among class-based handlers, plus
# a reformat of every import in the touched file.
```

**Edge case.** When the surrounding convention is itself the defect (hardcoded secrets, SQL string interpolation), the implementer fixes the defect in the change, states the deviation, and keeps it minimal  -  convention loses to correctness, but only where correctness is at stake.

---

### R-BLD-28  -  Keep behavior-neutral edits out of behavior changes

**Statement.** Renames, moves, and mechanical edits needed by the change MUST be limited to what the change requires. A change MUST NOT rename unrelated identifiers, reorder unrelated functions, or churn imports in files it merely touches.

**Rationale.** Behavior-neutral churn inflates the diff and hides behavior changes inside it: the reviewer diffing a rename cannot also see the one-line logic change in the same hunk. This is R-BLD-25 applied at file granularity.

**Verification.** For each file, the diff hunks outside the named outcome are counted; any beyond mechanical necessity are split into a separate change.

```text
Good: the renamed function's callers are updated  -  that is the change.
```

```text
Bad: while renaming, the author also "tidies" parameter order in the
same function  -  reviewers can no longer see which change is behavioral.
```

**Edge case.** Merge conflicts sometimes force small mechanical edits in shared files; those are allowed, but they are stated in the description ("conflict resolution only") so the reviewer knows where to look for behavior.

---

### R-BLD-29  -  Keep secrets and environment-specific values out of code

**Statement.** Credentials, tokens, connection strings, and environment-specific endpoints MUST come from configuration, not source. MUST NOT commit secrets, sample credentials, or real customer data into the repository, including in tests, fixtures, and examples; test secrets MUST be clearly fake values.

**Rationale.** Committed secrets are effectively permanent  -  history rewriting is expensive and incomplete  -  and leaked credentials convert a code change into a security incident. Environment-specific values in code also break the next environment silently.

**Verification.** The diff is scanned for secret-shaped strings and real-looking data; configuration reads are named in the delivery note with their source.

```python
redis_url = os.environ["REDIS_URL"]
```

```python
# Bad: REDIS_URL = "redis://admin:hunter2@prod-redis.internal:6379"
# committed "temporarily for the demo".
```

**Edge case.** Tests need connection strings too; use obviously fake values (`redis://localhost:6399`, `postgres://test:test@localhost/test_db`) so a scan can distinguish them from real ones, and never point test fixtures at shared or production instances (see the data readiness checklists for the storage-side rules).

---

### R-BLD-30  -  Improve the structure only where tests stay green and intent stays clear

**Statement.** Opportunistic improvement while implementing is allowed only when it is small, behavior-neutral, covered by green tests, and within the files the change already touches. MUST NOT chain structural improvements beyond the change's outcome; larger restructuring follows the refactoring rules in section 5 as its own change.

**Rationale.** The boy-scout instinct is valuable at the scale of a function and destructive at the scale of a subsystem: an unbounded cleanup inside a feature change recreates the mixed-diff problem of R-BLD-25 with good intentions.

**Verification.** The structural edits in the diff fit in one sentence ("extracted the cap calculation into a helper"); tests remain green throughout and after.

```python
# Good: the helper the new tests already exercise
def capped_discount(qty, unit_price): ...
```

```python
# Bad: "while implementing the cap I also unified the three pricing
# modules"  -  900 lines, no review possible, rollback impossible.
```

**Edge case.** When the needed structure does not exist and building it exceeds the slice, the change states the debt explicitly in the delivery note ("cap logic is duplicated with pricing.py; refactor tracked") rather than expanding silently.

---

## 4. Verification (R-BLD-31 to R-BLD-40)

These rules define what counts as checked. Their shared premise is the main skill's sentence: a green suite is evidence about the code you wrote, not about the environment it runs in. Verification is only complete when the change has been exercised where it will actually run, with the boundary conditions that will actually occur.

### R-BLD-31  -  Run the relevant tests and lint before every claim of progress

**Statement.** The implementer MUST run, at minimum, the tests covering the touched modules and the project's linter/formatter before stating that a step is done, before opening a pull request, and again after the final commit. MUST NOT report "tests pass" for a suite that was not run in this session against this code.

**Rationale.** Stale claims are the most common form of dishonest reporting, and they are usually accidental: the author remembers yesterday's green run. Running the scoped suite takes minutes and makes every later statement about the change stand on evidence produced now, for this diff.

**Verification.** The delivery note quotes the actual command and its summary line, not a paraphrase from memory.

```bash
pytest tests/orders/ -q
# 27 passed, 0 failed, 2 skipped in 4.1s
ruff check src/orders && ruff format --check src/orders
```

```text
Bad: the PR says "all tests pass" while the last local run was three
commits ago and the new code has never executed under the runner.
```

**Edge case.** When the full suite cannot run locally (it needs infrastructure the laptop lacks), the scoped run happens locally and the full suite is named as pending CI; that statement is honest  -  claiming the full result without the run is not.

---

### R-BLD-32  -  Run the application and exercise the change where it will run

**Statement.** The implementer MUST start the application in a real environment (local or staging) and perform the change's action at least once: send the request, click the flow, run the command. MUST NOT declare a user-facing change done on the strength of tests alone.

**Rationale.** Tests prove the code paths the author imagined. The application run proves the paths the environment chooses: the real database dialect, the real proxy timeout, the real asset pipeline, the real order of middleware. A large fraction of "tests pass but the feature is broken" incidents end here.

**Verification.** The delivery note records the run: the command used to start the app, the action performed, and the observed result, including one boundary case from R-BLD-34.

```bash
npm run dev &
# then: log in as test user, create an order with qty=-1, observe the
# inline validation; create with qty=0.5, observe the rounded total.
```

```text
Bad: 100% coverage and green CI, and the feature 404s in staging because
the route was registered under a prefix the tests never load.
```

**Edge case.** Background and scheduled work (cron jobs, queue consumers, workers) must be exercised by triggering the trigger  -  running the job by hand, publishing the message  -  not by calling the job's function and calling that a run.

---

### R-BLD-33  -  Inspect logs, console, and network after exercising the change

**Statement.** After the application run, the implementer MUST inspect the three observability surfaces  -  application logs, browser console (for UI work), and the network traffic  -  for errors, warnings, failed requests, and duplicated calls that the UI absorbed silently. MUST NOT treat "the screen looked right" as complete.

**Rationale.** The UI is forgiving: it renders the success case even when a request failed and a retry loop is running in the background. Silent absorption is exactly what turns small defects into slow degradations  -  the 402 that retries forever, the console error that nobody sees.

**Verification.** The delivery note states what was inspected and what was found, including "clean" when nothing appeared, so the check is visible.

```text
Good: "Network: POST /orders 200 (412ms), then GET /orders 200.
Console: one React key warning, fixed in this change. Server log: no
errors, two slow-query warnings on the join  -  noted as follow-up."
```

```text
Bad: the change is declared verified from the rendered page alone; the
console shows a failed analytics beacon and a duplicated GET that the
author never noticed.
```

**Edge case.** Warnings that predate the change are not made worse and not fixed silently here; they are reported in the delivery note as pre-existing, so the reviewer does not attribute them to the diff.

---

### R-BLD-34  -  Exercise the boundaries: empty, one, many, maximum, malformed, slow, denied

**Statement.** Verification MUST include the boundary inputs of the changed path: empty collection, single item, many items, maximum allowed size, malformed input, slow or unavailable dependency, and denied permission. Which boundaries apply follows from the change; the list is not a ritual but a checklist to select from, and the delivery note names those exercised and those not applicable.

**Rationale.** Defects cluster at edges: the empty list that renders a bare `None`, the 10,000-row page that locks the table, the 2MB upload that times out the proxy. Boundaries are cheap to enumerate and disproportionately likely to break in production first.

**Verification.** Each exercised boundary has one line of evidence in the delivery note (test name or observed behavior).

```python
@pytest.mark.parametrize("qty", [0, 1, 10_000, "abc", None])
def test_qty_boundaries(qty):
    r = client.post("/orders", json={"qty": qty})
    assert r.status_code == 422
```

```text
Bad: verification submits one realistic order once and stops; the
10,000-row export is discovered by the first customer with 10,000 rows.
```

**Edge case.** Not every boundary is reachable in every environment (denied permission may need a second test account). When a boundary cannot be exercised, it is named as unverified (R-BLD-56) rather than silently dropped from the list.

---

### R-BLD-35  -  Verify authorization with two identities, never one

**Statement.** Any change touching permissions, scoping, or data visibility MUST be verified with at least two identities: one allowed, one disallowed, ideally from different tenants. MUST NOT verify authorization by reasoning about the middleware; the disallowed request MUST be sent and its response observed.

**Rationale.** Authorization fails in two directions  -  allowing what should be denied, and denying what should be allowed  -  and reasoning alone reliably catches only the second. The cross-tenant request is the single most expensive defect class in multi-tenant systems, and it is one `curl` away from being checked.

**Verification.** The delivery note shows the disallowed request and its response code (403, not 404, not 500), and asserts no other tenant's data appears in the body.

```bash
curl -s -H "Auth: $ALICE_A" /orders/$BOB_ORDER_ID | jq '.error.code'
# -> "forbidden"   (and Bob's data appears nowhere in the body)
```

```text
Bad: the developer logs in as themselves, sees the new permission work,
ships. The admin-only report is reachable by any authenticated user
because the guard was added below the router that the e2e test uses.
```

**Edge case.** When the same object is reachable through several routes (UI, API, export, webhook), each route needs the two-identity check; a guard on one route is not a guard on the object.

---

### R-BLD-36  -  Exercise the failure path of every dependency the change touches

**Statement.** For each external dependency the change relies on  -  database, cache, queue, third-party API, filesystem  -  verification MUST include at least one exercised failure or timeout of that dependency, and the observed behavior MUST match the error contract (R-BLD-24). MUST NOT verify only with all dependencies healthy.

**Rationale.** The failure path is code too, and it is usually the least-tested code: the retry, the fallback, the circuit breaker. It is also where errors compound  -  a mapped 503 is fine, an unhandled socket timeout is a hung worker. Exercising it once converts hope into observation.

**Verification.** The delivery note states how each failure was induced (stop the service, revoke the token, point at a black hole port) and what was observed.

```bash
docker stop orders-cache
curl -s -o /dev/null -w "%{http_code} %{time_total}s\n" /orders
# -> 200 0.31s   (cache down -> DB fallback, within SLA)
```

```text
Bad: the happy path is verified; the third-party price API's timeout
path was never run, and the first outage hangs every checkout thread.
```

**Edge case.** Some failures cannot be induced safely in a shared environment (killing the shared database). Induce the equivalent locally, or inject at the client layer (a stub that raises), and say which method was used  -  the evidence must match the method.

---

### R-BLD-37  -  Verify write paths by round-trip, not by absence of exceptions

**Statement.** Any change that writes data MUST be verified by writing realistic values  -  unicode, long strings, nulls, boundary numbers, concurrent writes where relevant  -  reading them back, and asserting equality of what matters. MUST NOT infer correctness from a succeeded transaction alone.

**Rationale.** Silent truncation and encoding damage are invisible on write: the insert succeeds, the `VARCHAR(20)` stores 20 characters, the emoji becomes `?`, the timestamp loses its timezone. Only the read-back compares intent against storage, and it catches the defect before real data is damaged.

**Verification.** The round-trip test or manual exercise is named in the delivery note with the realistic values used.

```python
row = save(Note(title="na\u00efve - \u6d4b\u8bd5 \U0001F600", body="x" * 5000, tags=None))
assert read(row.id).title == "na\u00efve - \u6d4b\u8bd5 \U0001F600"
```

```text
Bad: the migration "worked" (exit 0); three days later support reports
every accented name imported since is mangled, and the data is gone.
```

**Edge case.** Where the read-back goes through a different encoding layer than the write (an API response, a message queue), round-trip through that same layer  -  the goal is to verify the pair the user depends on, not the pair that is easy.

---

### R-BLD-38  -  Never merge with a red or a skipped test

**Statement.** A change MUST NOT merge while any test is failing, and a skipped test MUST NOT be introduced by the change without a stated reason, an owner, and a trigger for un-skipping. Existing skips encountered by the change are reported, not accumulated.

**Rationale.** Red tests are the suite's alarm system; merging past them trains everyone that alarms are advisory. Skipped tests are quieter  -  they rot invisibly until someone re-enables them and finds a year of drift. Both are forms of debt that grow interest.

**Verification.** The merge-time run (R-BLD-31) shows zero failures and zero new skips; the delivery note accounts for every skip the suite reports in the touched area.

```text
Good: "test_export_pdf skipped since March (owner: @m, unskip when the
PDF service lands)  -  pre-existing, unrelated, reported."
```

```text
Bad: "@pytest.mark.skip("flaky") added to make CI green; reason never
expanded, owner never assigned, test never seen again."
```

**Edge case.** A genuinely flaky third-party-dependent test that blocks the release is quarantined, not deleted: it moves to a separate job with a bug ticket carrying its name and owner, and the quarantine is visible in the delivery note.

---

### R-BLD-39  -  Verify performance-sensitive changes on production-shaped data

**Statement.** A change whose purpose or side effect is performance  -  queries, indexes, caching, batch jobs, payload sizes  -  MUST be measured before and after on data shaped like production (row counts, distributions, skew), and the measurement MUST be part of the delivery note. MUST NOT verify performance on developer-size tables.

**Rationale.** Query plans and cache hit rates change completely between 1,000 and 10,000,000 rows; on small data everything is fast and nothing is informative. The measurement also protects against the silent regression: the new index that helped reads but halved write throughput.

**Verification.** The note contains the numbers: baseline, after, dataset shape, and the measurement command, so the result is reproducible.

```bash
EXPLAIN ANALYZE SELECT ... -- plan before and after, timing and row estimates
pgbench -n -t 200 -f order_bench.sql orders_db
```

```text
Bad: "the query now uses the index" is verified on a 400-row dev table
and shipped; at 8M rows the planner picks a seq scan and the endpoint
times out in production the next morning.
```

**Edge case.** When production-shaped data cannot be staged, measure on the largest available shape, state the shortfall explicitly, and flag the change for a production observation window after rollout rather than claiming full verification.

---

### R-BLD-40  -  Re-run the full verification after any late change, however small

**Statement.** Any change introduced after verification  -  a review-driven tweak, a rebase, a conflict resolution, a fixup commit  -  MUST re-trigger the applicable verification of R-BLD-31 through R-BLD-37 for the affected area. MUST NOT treat post-verification edits as exempt because they are small.

**Rationale.** The last edit before merge is disproportionately dangerous: it is made under time pressure, it is often unreviewed, and it silently invalidates the evidence already gathered. "One-line change" describes the effort, not the risk.

**Verification.** The delivery note's evidence timestamps postdate the final commit; the diff between verified and merged state is empty, or the re-verification is recorded.

```text
Good: review suggests renaming the field; the rename is committed, the
scoped tests and the app run are repeated, and the evidence is updated.
```

```text
Bad: the rename is committed after the evidence was gathered; the
renamed field broke the serializer mapping, and the "verified" change
ships broken.
```

**Edge case.** Rebase-induced conflicts count as late changes: resolving a conflict is editing code, and the conflicted area is re-verified even if the resolution "only picked theirs".

---

## 5. Refactoring (R-BLD-41 to R-BLD-48)

Refactoring is structural change with behavior held constant. These rules govern when it is allowed, how it is sequenced, and when it stops. The law-level guidance (DRY's rule of three, KISS's definition of simple) lives in [laws/engineering-laws.md](../laws/engineering-laws.md); the rules here are the operating procedure around it.

### R-BLD-41  -  Refactor only with green tests

**Statement.** The implementer MUST refactor only when the tests covering the affected area are green before the refactor starts and green after each step. A structural change MUST NOT be combined with a behavior change in the same commit; where behavior must also change, the refactor lands first as its own change, with green tests on both sides.

**Rationale.** Green tests are the only instrument that tells the author the structure change preserved behavior. Refactoring on red means every observed failure is ambiguous  -  is it the new bug being written or the old bug being fixed?  -  and the author cannot tell. Mixing the two in one commit produces diffs where structural motion hides the behavioral delta: the reviewer cannot separate intent from incident, and neither can bisect or rollback later. This is the main skill's red-green-refactor loop stated as a gate.

**Verification.** The suite is run immediately before the refactor and after each structural step; the delivery note records the runs and confirms no behavior assertion changed in the refactor commit.

```text
commit 1 (refactor only): suite green before, green after.
  Extract method, move module, rename with confidence.
commit 2 (behavior): the new rule, with its failing test written first.
```

```text
Bad: one commit that "cleaned up pricing and added the volume
discount"  -  the discount is invisible inside 300 moved lines, review
approves structure and unknowingly approves the discount, and rolling
back the discount requires rolling back the cleanup.
```

**Edge case.** When the area has no tests and the refactor is urgent, the sequence is: write characterization tests for the current behavior (they define what "unchanged" means), get them green, then refactor. Refactoring uncovered code "because it is mechanical" is how mechanical errors become incidents.

---

### R-BLD-42  -  Make one structural change at a time and run the tests after each

**Statement.** A refactor MUST be decomposed into single structural steps  -  one extraction, one move, one rename  -  with the suite run after each step. MUST NOT stack several structural edits before running anything, even when the edits feel trivially related.

**Rationale.** The stepwise loop localizes failures: when the suite goes red, the fault is in the step just taken, which is usually one keystroke away from fixed. Stacked steps turn a five-minute recovery into an archaeology exercise, and they teach the author to distrust the refactor rather than the step.

**Verification.** The refactor's commit history (or working-tree checkpoints) shows the steps; the delivery note confirms the suite ran between them.

```text
Step 1: extract capped_discount() -> tests green (2.1s)
Step 2: move it to pricing/rules.py -> tests green (2.2s)
Step 3: inline the old copy -> tests green (2.2s)
```

```text
Bad: steps 1-3 stacked in one editing session, suite run once at the
end  -  red, cause unknown, two hours of stepping backward through three
changes at once.
```

**Edge case.** Pure mechanical renames performed by tooling (an IDE-wide rename) count as one step even though they touch many files; the unit of the rule is the transformation, not the diff size.

---

### R-BLD-43  -  Create the missing seam before adding behavior that needs it

**Statement.** When new behavior must hook into code with no extension point, the implementer MUST introduce the seam (interface, parameter, strategy point) as a separate refactor-first change with green tests on both sides, then add the behavior against the seam. MUST NOT wedge new behavior into existing conditionals when the conditional chain is already the defect.

**Rationale.** Behavior added to a structure that resists it comes out distorted: the growing `switch` gains one more arm, the 200-line function gains one more block, and the next change repeats the pattern. A seam-first change costs an hour and leaves the second behavior cheap to add; wedging costs the same hour and leaves the structure worse. This is the Open/Closed principle from [laws/engineering-laws.md](../laws/engineering-laws.md) applied as sequencing, not as prophecy  -  the seam is added for the case in hand, not for imagined ones.

**Verification.** The refactor commit contains no new behavior and no new tests beyond characterization; the behavior commit is small and its test targets the seam.

```python
# After: the seam exists, the behavior commit is small
class DiscountRule(Protocol):
    def apply(self, total: Money) -> Money: ...

# Bad: arm #7 added to the switch that already needed extracting
elif rule_type == "volume_cap_floor":
    ...
```

**Edge case.** When the seam would serve exactly one implementation with no second case in sight, the "seam" may be no more than a well-named private function; full interface machinery on the first case violates YAGNI and the edge case of R-BLD-19.

---

### R-BLD-44  -  Extract duplicated knowledge on the third occurrence, not the second

**Statement.** Similar code MAY be extracted on the second occurrence only when the pieces demonstrably encode the same rule and change for the same reason. On the third occurrence the implementer MUST extract or MUST record why extraction is unsafe. Extraction MUST NOT merge pieces that change for different reasons into one parameterized function.

**Rationale.** Rule of three balances two failure modes: extracting too early welds together coincidentally similar code (the wrong abstraction, named by Sandi Metz and discussed under DRY in [laws/engineering-laws.md](../laws/engineering-laws.md)), while extracting too late spreads a rule across copies that drift. Waiting for the third occurrence is evidence  -  the first two prove similarity, the third proves recurrence.

**Verification.** For each extraction, the delivery note or commit message states the rule being unified and where the copies lived; the extraction commit contains no behavior change.

```python
# Same rule, three homes -> one home
def capped_discount(qty, unit_price): ...
# pricing.py, invoice.py, export.py now all call it
```

```python
# Bad: second occurrence merged via a `kind` flag with four branches
def calc(a, b, kind): ...
# call sites now read `calc(x, y, "orders")` and nobody knows why.
```

**Edge case.** Generated code is exempt in one direction: two modules generated from one schema are already single-source; do not hand-deduplicate them, fix or extend the generator instead.

---

### R-BLD-45  -  Do not unify through flags what should be two paths

**Statement.** When two code paths differ in behavior, the implementer MUST NOT merge them into one path controlled by boolean or mode flags merely because the code text is similar. Unification is justified only when the paths share the same knowledge and differ only in data; otherwise duplication is the cheaper defect.

**Rationale.** A flag-merged function multiplies its paths invisibly: every `if kind == "x"` doubles the states the function can be in, and the test burden grows as 2^n while the readability shrinks faster. The merged version also inherits both paths' risks  -  a change for one caller breaks the other. This is the wrong-abstraction trap in its most common costume.

**Verification.** Review reads the merged function and asks: can I name the behavior of each flag combination in one sentence each? If any combination's answer is "depends", the merge is reverted.

```python
# Bad: six behaviors behind three booleans, half untested
def process(order, legacy=False, dry_run=False, notify=True): ...
```

```python
# Good: two honest functions, each readable in isolation
def process_order(order): ...
def process_refund(order): ...
```

**Edge case.** The rule does not forbid legitimate configuration: a feature flag with a documented owner and a removal date is lifecycle management (see the flag workflow), not abstraction-hiding. The target is flags that exist to make dissimilar code look similar.

---

### R-BLD-46  -  Keep refactors behavior-neutral and provable by diff

**Statement.** Every refactor commit MUST be explainable as behavior-neutral: for each hunk, the reviewer can confirm the runtime behavior is unchanged. The refactor MUST NOT alter error messages clients may match on, log text alerts grep for, ordering of side effects, or persisted values  -  those are behavior (Hyrum's Law, see [laws/engineering-laws.md](../laws/engineering-laws.md)).

**Rationale.** The value of a refactor commit is precisely its neutrality: it can be reviewed fast, reverted safely, and bisected past. Every incidental behavior change folded into it converts that asset back into a risk  -  the alert that stops firing, the client that matched the old message and now fails.

**Verification.** The author walks the diff once asking "does any observable output change?" and the answer is recorded in the commit message; characterization tests, where they exist, are untouched.

```text
Refactor: extract validation into validators.py. No response body,
status code, log line, or stored value changes. Suite green.
```

```text
Bad: the same refactor also "fixes" a typo in an error string; a client
matches on the exact message and silently mis-handles every failure.
```

**Edge case.** Sometimes a refactor's whole purpose is enabling a behavior change in the next commit; even then the refactor commit itself stays neutral, and the behavior change carries its own test as R-BLD-41 requires.

---

### R-BLD-47  -  Stop refactoring when it stops reducing complexity, duplication, or risk

**Statement.** A refactor MUST have a stated aim  -  less complexity, less duplication, less risk  -  and MUST stop when that aim is reached. Further "improvements" beyond the aim, and refactors that only move code or satisfy aesthetic preference, MUST NOT ship.

**Rationale.** Churn is not free: every structural move rewrites blame, invalidates in-flight branches, and consumes review attention. The main skill's bar is explicit  -  if the refactor does not reduce complexity, duplication, or risk, it is not worth the churn  -  and the rule turns the bar into a stopping condition the author must be able to state before starting.

**Verification.** The refactor's description opens with its aim in one sentence, and its delivery note states what got simpler, measured by something a reader can check (fewer modules touched by a change, one definition of a rule, a smaller blast radius).

```text
Aim: one definition of the quantity cap (was three).
Result: pricing.py owns it; two callers deleted their copies. Done.
```

```text
Bad: the same refactor continues through five more commits of
"cleanups"  -  renames, re-sorts, re-wraps  -  each defensible alone,
together a week of review debt for zero behavior or risk change.
```

**Edge case.** The stated aim may legitimately be preparation (R-BLD-43's seam). Preparation refactors stop when the seam exists, not when the code around it is also "nicer".

---

### R-BLD-48  -  Move tests with the code and keep their behavior names stable

**Statement.** When refactoring moves or renames code, the covering tests MUST move with it in the same commit, keeping their names and assertions describing the same behavior as before. Test reorganization MUST NOT change what is asserted; where an assertion must change, that change is a behavior decision and belongs in a behavior commit, stated as such.

**Rationale.** Tests that drift away from the code they cover become undiscoverable  -  the suite still runs, but nothing tells the next author that `test_discount_legacy.py` guards the module they are editing. Keeping the behavior names stable across moves preserves the suite's value as a specification: the names read the same before and after.

**Verification.** The refactor diff moves test files with `git mv`-style intent, and a name-level comparison shows the same behavior sentences before and after.

```text
Refactor moves pricing -> pricing/rules.py:
  tests/orders/test_discount.py -> tests/pricing/rules/test_discount.py
  names unchanged: test_bulk_discount_caps_at_item_price_floor ...
```

```text
Bad: the move silently drops three tests that "no longer applied"  - 
nobody notices for months, and the behavior they guarded regresses.
```

**Edge case.** When a move makes a test's old name inaccurate (the unit's vocabulary changed), rename the test in the same commit and say so in the message; the behavior sentence stays, only its vocabulary updates.

---

## 6. Dependency and configuration changes (R-BLD-49 to R-BLD-54)

Dependencies and configuration are code the team did not write and values the process reads before the first test runs. They bypass the ordinary review instincts  -  no test fails for a week when a flag changes meaning  -  so these rules add deliberate friction where the feedback loop is slow.

### R-BLD-49  -  Read the changelog before upgrading a dependency

**Statement.** Before upgrading any dependency, the implementer MUST read the release notes or changelog for every version between the pinned one and the target, and MUST enumerate which breaking changes, deprecations, and behavior changes could touch this repository's usage. MUST NOT upgrade a dependency without that list.

**Rationale.** The changelog is the only record of what the upgrade will change, and semantic versioning describes intent, not coverage  -  minors carry behavior changes in practice, and majors carry both. The enumeration converts "should be fine" into a checkable list: for each named change, either this repo does not use the affected API, or the diff shows the migration.

**Verification.** The upgrade's delivery note lists the breaking changes reviewed and, for each, the verdict: not-used, migrated (with file), or accepted-risk (with reason).

```bash
git log --oneline v3.1.0..v3.4.0 -- CHANGELOG.md   # or read releases
# Breaking: `retry` default 3 -> 5; `parse()` now rejects unknown keys.
# Verdicts: retry  -  we pass ours explicitly; parse()  -  migrate
# src/loader.py:12, strict keys added to fixture.
```

```text
Bad: npm update && tests green -> ship. Two weeks later: a deprecation
warning removed a default the reporting job relied on; the nightly
batch has been failing since the deploy.
```

**Edge case.** Transitive dependencies carry the same risk with worse visibility; when a lockfile jump includes a major of a transitive dep, it is named in the delivery note too, or the upgrade is split so the jump does not hide inside a routine patch bump.

---

### R-BLD-50  -  Upgrade one dependency per change and verify between upgrades

**Statement.** A change MUST contain at most one dependency upgrade  -  one direct dependency to one target version, or one lockfile jump reviewed as a whole. MUST NOT bundle several upgrades into one change, even when they are "all just patch bumps". Each upgrade lands with its own verification before the next begins.

**Rationale.** Bundled upgrades destroy attribution: when three libraries move at once and behavior changes, the rollback candidates are three, the bisect space is nine, and the changelogs to read are three sets. One-at-a-time makes each upgrade's evidence (R-BLD-31 through R-BLD-33) attributable to exactly one cause, which is the entire value of the exercise.

**Verification.** The diff touches exactly one `dependencies`/`requirements`/`package.json` entry (plus its lockfile), and the delivery note names that dependency and version range.

```text
Good sequence:
  change 1: pydantic 2.4 -> 2.7; suite + app run + logs inspected
  change 2: httpx 0.26 -> 0.27; suite + app run + logs inspected
  each note names its own breaking-change verdicts (R-BLD-49)
```

```text
Bad: "bump deps" PR  -  fourteen packages move, one test breaks, author
downgrades all fourteen, the actual incompatible pair ships next week
as a "fix".
```

**Edge case.** Interlocked upgrades (framework plus its companion plugin that must move together) count as one upgrade unit; the delivery note says so explicitly and names why they cannot be separated.

---

### R-BLD-51  -  Pin versions and commit lockfiles; no floating ranges

**Statement.** Applications MUST commit their lockfile and MUST NOT use floating version ranges (`^`, `~`, `>=`, bare names) in their manifests for runtime dependencies. Libraries MAY keep ranges in their package metadata, but their CI MUST test against a locked set. Any lockfile change is part of a reviewed change, never a side effect of an unrelated edit.

**Rationale.** A floating range means the build is not reproducible: two builds of the same commit can differ, so "it worked yesterday" and "it fails today" can both be true of identical code. Lockfiles turn dependency drift from silent to reviewable  -  the upgrade is a diff, the diff is an event, the event has evidence attached.

**Verification.** The repository contains the lockfile; the manifest's runtime dependencies carry exact or locked-compatible pins; any diff to the lockfile is explainable by the change's stated outcome.

```toml
# Good: the lockfile (poetry.lock / package-lock.json / uv.lock)
# is committed; the manifest pins what the lock enforces.
httpx = "0.27.0"
```

```yaml
# Bad: floating range in a deployable service
dependencies:
  httpx: ">=0.26"   # two deploys of one commit, two behaviors
```

**Edge case.** When a security patch must ship before a full upgrade cycle, the exception is a targeted lockfile-only bump of the affected package, stated as such in the delivery note with the advisory link  -  not a wholesale "update everything" that smuggles in other drift.

---

### R-BLD-52  -  Treat configuration as code: schema it, version it, review it

**Statement.** Every configuration value the change introduces or alters MUST be declared with a type, a default, and a validation range (schema or typed settings class), documented where configuration is documented, and reviewed like code. MUST NOT introduce stringly-typed configuration read without validation, and MUST NOT leave a new knob out of the environment documentation.

**Rationale.** Configuration is executable: a misread type or a missing value produces runtime failures in environments the change was never run in. A typed, validated declaration moves the failure to startup with a readable message; documentation makes the value discoverable to the operator who must change it at 3am; review catches the knob that silently changed meaning.

**Verification.** The diff shows the typed declaration, its default, its validation, and its documentation line; the delivery note lists each new value and the environments it must exist in.

```python
class Settings(BaseSettings):
    discount_cap: Decimal = Field(default="0.30", ge=0, le=1)
    retry_budget: int = Field(default=3, ge=0, le=10)
```

```text
Bad: os.environ["DISCOUNT_CAP"] parsed with float() inside a handler  - 
no default, no range check, typo discovered by the first 500 error.
```

**Edge case.** Configuration that differs per environment (staging versus production capacity) keeps one schema and per-environment values, not one schema per environment; divergence of the schema itself is the drift that nothing else will catch.

---

### R-BLD-53  -  After a dependency or configuration change, verify boot and the affected path in a real environment

**Statement.** A change to dependencies or configuration MUST be verified by starting the application in a real environment (local first, then staging for shared configuration) and exercising the paths the change could affect  -  not only the path that motivated the change. MUST NOT consider tests alone sufficient, because tests exercise neither the boot sequence nor the environment wiring.

**Rationale.** Dependency upgrades and configuration changes fail in two places tests do not reach: startup (a moved entry point, a renamed variable, an incompatible compiled extension) and the environment (a value set in staging that no local run sees). Exercising boot catches the first class immediately; exercising the affected path in staging catches the second before users do.

**Verification.** The delivery note records: the boot command and its clean start (or the error found), the exercised paths, and the environment each was exercised in.

```bash
npm run build && npm start
# -> listens on :3000, startup clean, 0 warnings
curl -s localhost:3000/healthz | jq .status     # -> "ok"
# then: the two flows that read RETRY_BUDGET, in staging
```

```text
Bad: the suite is green locally and the "bump" ships; production fails
to boot  -  the new major dropped a legacy export the config loader
imports  -  and the outage outlasts the rollback debate.
```

**Edge case.** For configuration read by infrastructure rather than the application (proxy rules, queue bindings, scheduled jobs), "boot" is the reload or apply command and "the path" is one real event flowing through the changed binding  -  verified the same way, with the same evidence.

---

### R-BLD-54  -  Rehearse the rollback before applying shared-environment changes

**Statement.** Before applying a dependency or configuration change to a shared environment (staging, production), the implementer MUST be able to state the rollback: the exact prior value or pinned version, the command or commit that restores it, and the time it takes. MUST NOT apply a change whose rollback is unknown, and MUST NOT treat "we can revert forward" as a rollback plan when the prior state is not recoverable.

**Rationale.** Rollback is the safety net that makes the rest of this section's rules affordable  -  one-at-a-time upgrades (R-BLD-50) and staged verification (R-BLD-53) pay off only if the previous state can be restored quickly when staging or production disagrees. An unknown rollback turns a five-minute incident into a migration-out-of-a-mess.

**Verification.** The delivery note or runbook entry contains the rollback line: previous version or value, restore command, expected duration  -  stated before the apply, not discovered during it.

```text
Apply:  httpx 0.26.3 -> 0.27.0 (commit abc123)
Rollback: git revert abc123 && npm ci && npm start  (~4 min)
Config rollback: RETRY_BUDGET=3 in staging vault, key unchanged
```

```text
Bad: "we'd just patch it forward"  -  the previous version was pruned
from the registry, the old config value was overwritten, and the
five-minute incident is now an archaeology dig.
```

**Edge case.** Additive schema changes (expand phase of a migration) usually need no rollback of the schema itself  -  the rollback is reverting the application code while the schema stays; state that explicitly, because "no rollback needed" must be an argument, not an omission.

---

## 7. Reporting (R-BLD-55 to R-BLD-60)

Reporting is where the change becomes transferable knowledge. These rules govern the delivery note  -  the text that accompanies the diff  -  and they exist because a correct change with a dishonest or empty report is indistinguishable from a broken one to everyone downstream.

### R-BLD-55  -  State what was verified, with the commands and observations that prove it

**Statement.** The delivery note MUST state, for each claim of verification: what was checked, the exact command or action that checked it, and the observed result. Claims MUST be specific enough that a reviewer could re-run them; MUST NOT include claims of the form "tested", "works", or "verified" without the evidence attached.

**Rationale.** Verification claims are the currency of handover: reviewers, operators, and future authors budget their trust on them. A specific claim ("suite: 27 passed; app run: negative qty rejected with 422, draft preserved on retry") can be audited and re-run; a bare claim cannot be anything but accepted or ignored, and both choices are bad.

**Verification.** Every sentence of the delivery note's verification section names either a command with its output or an observation with its result; R-BLD-60 provides the mapping to criteria.

```text
Verified:
- pytest tests/orders -q -> 27 passed (4.1s)
- app run: POST /orders qty=-1 -> 422, field error returned; qty=12
  -> 200, capped at price floor
- logs: no new warnings; console clean; network: no duplicate calls
```

```text
Bad: "All tested and working."  -  no command, no observation, no way
to tell whether "all" includes the two-tenant check it needed.
```

**Edge case.** Where output is too large to quote, quote the summary line and name the full log location; the requirement is re-runnability and checkability, not transcription.

---

### R-BLD-56  -  State what was not verified, explicitly

**Statement.** The delivery note MUST contain a "not verified" section listing every check that was skipped, was not applicable, or could not be run in the available environment, each with the reason. MUST NOT present a change as fully checked when any check in sections 1 through 6 was skipped silently.

**Rationale.** Honest reporting is a named standard of the main skill, and the un-verified list is its concrete form: it tells reviewers where to spend their attention, tells operators what to watch after rollout, and tells the next author what debt exists. Omitted checks do not disappear  -  they become surprise findings in production, discovered by whoever is on call.

**Verification.** The delivery note's "not verified" section exists even when short ("not applicable: performance measurement  -  change touches no query path"), and every item names its reason.

```text
Not verified:
- cross-tenant check: needs a second staging tenant; requested access
  (ticket OPS-221), unverified in this change
- 10k-row boundary: staging dataset caps at 800 rows; flagged for
  post-deploy observation window
```

```text
Bad: the note's silence implies everything was checked; the reviewer
assumes the tenant test ran, the two-tenant defect ships, and the
first discovery is a customer's data in another customer's report.
```

**Edge case.** "Not verified" includes checks the author decided not to do; that is a legitimate decision, but it is still recorded. The section is where decision and omission look identical by design  -  so that neither can hide.

---

### R-BLD-57  -  Record remaining risks and known limitations

**Statement.** The delivery note MUST list the risks the change carries forward: known limitations of the new behavior, technical debt taken on (with a tracking reference), dependencies of the change on un-landed work, and the conditions under which the change should be revisited. MUST NOT deliver a change whose limitations exist only in the author's head.

**Rationale.** Risks recorded are risks managed: they inform the review's depth, the rollout's caution, and the next planning cycle's priorities. Risks unrecorded are risks transferred silently to whoever inherits the code  -  they will rediscover each one at incident cost instead of design cost.

**Verification.** The delivery note's risks section names each risk with its boundary ("cap is per-request, not per-day; revisit if bulk abuse appears") and, where applicable, a ticket reference.

```text
Risks / limitations:
- discount cap is per order; a repeated-order loop can still discount
  repeatedly (tracked: PRICING-88)
- fallback path on cache failure is untested under real load; observe
  p99 after rollout
```

```text
Bad: the author knows the export is O(n^2) "for now" and says nothing;
the first customer with 50k rows finds it, and nobody knows it was
known all along.
```

**Edge case.** Risks the change removes are also worth one line ("this closes the double-submit window"), because the reviewer's mental risk model needs subtractions as much as additions.

---

### R-BLD-58  -  List every file touched and account for it

**Statement.** The delivery note MUST account for every file in the diff: what changed and why it belongs to the stated outcome. Generated or mechanical changes (lockfiles, regenerated clients, formatting) are marked as such. MUST NOT present a diff whose contents the author cannot enumerate, and MUST NOT include files the outcome does not explain (R-BLD-25, R-BLD-28).

**Rationale.** The file list is the reviewer's map: with it, review effort follows risk; without it, review degenerates into skimming every file for anything. The account also enforces scope honesty on the author  -  walking the list once is the cheapest way to notice the stray edit that does not belong.

**Verification.** The delivery note contains the list (or a grouped summary for mechanical churn) and every entry is traceable to the outcome sentence.

```text
Files:
- src/orders/pricing.py  -  cap logic (the change)
- tests/orders/test_pricing.py  -  behavior tests (the change)
- package-lock.json  -  mechanical: typescript types bump only
```

```text
Bad: 23 files, note says "mostly refactoring"  -  the reviewer misses
that src/auth/session.py was "also touched a bit", which is where the
regression ships from.
```

**Edge case.** Wide mechanical churn (a formatter sweep, a generated rename) gets a grouped entry with counts and the command that produced it, so the reviewer can skim the group deliberately instead of discovering it file by file.

---

### R-BLD-59  -  Never claim test, lint, or build success without the actual output

**Statement.** Claims about tool results  -  tests passing, lint clean, build succeeding, types checking  -  MUST be backed by output produced in this session against this code. MUST NOT infer success from memory, from another branch's run, or from an assumption that nothing changed; where the tool did not run, the claim is replaced by "not run" (R-BLD-56).

**Rationale.** Fabricated success is the most damaging reporting failure because it is indistinguishable from real success until something breaks downstream  -  and it is also the easiest to avoid, since the fix is running the command. In an agent-assisted workflow this rule is absolute: a tool result that was not observed must not be asserted, no matter how probable it seems.

**Verification.** Each tool claim in the delivery note pairs with output quoted in the note or linked from it with a timestamp; claims without output are rewritten as un-verified entries.

```text
Good: "lint: ruff check src/orders -> All checks passed (12 files)"
Good: "build: not run in this environment; CI will run it on push"
```

```text
Bad: "build passes" where the build has not been executed since the
import refactor; CI goes red, and the note's other claims lose their
credibility too.
```

**Edge case.** A run that produced partial output (tests ran, but the log tail was cut) is reported as partial with what was seen; rounding a partial run up to full success is the same defect as not running.

---

### R-BLD-60  -  Map each acceptance criterion to its evidence

**Statement.** The delivery note MUST close with a mapping from each acceptance criterion (R-BLD-01) to the evidence that satisfies it: the test name, the command and observation, or an explicit entry in the not-verified list with its reason. A criterion with no evidence entry MUST NOT be marked done, and the change MUST NOT be reported as complete while any criterion's mapping is empty without that entry.

**Rationale.** The mapping is the handover's last line of defense: it is where scope drift, missed criteria, and wishful verification become visible, because a criterion that nothing points to cannot quietly count as met. It also closes the loop the task opened  -  the criteria read before coding (R-BLD-01) are the same list the delivery is checked against, which is what makes "done" a fact rather than a mood.

**Verification.** Every criterion appears in the mapping; each entry points to evidence from R-BLD-55, or to a "not verified" entry from R-BLD-56 with its reason.

```text
AC-1 (confirmation page, no email): test_submit_flow::test_no_email;
   app run observed; logs show no mail event. Met.
AC-2 (draft preserved on retry): test_failed_save_keeps_the_draft. Met.
AC-3 (works under 2k concurrent): NOT verified  -  no load rig in this
   environment; flagged for staging load pass (RISK-9).
```

```text
Bad: the note says "criteria met" without the mapping; the third
criterion  -  the one nobody could test locally  -  ships as assumed, and
the assumption is discovered by the first traffic spike.
```

**Edge case.** Criteria added mid-task (review notes, follow-up tickets folded in) join the same mapping; a criterion that arrives after evidence was gathered re-triggers R-BLD-40 for the affected area before its entry is written.

---

## 8. Quick selection by situation

The catalog is sequential when followed end to end, but work rarely arrives sequentially. This table maps common situations to the rules that matter most, so a task can load a targeted subset instead of the whole file. "Core" is the minimum set; "also applies" is the cluster that catches the situational failure modes.

| Situation | Core rules | Also applies |
|---|---|---|
| New endpoint or RPC handler | R-BLD-01, 02, 07, 14, 23, 24 | 09-12, 31-38, 55-60 |
| New UI component or flow | R-BLD-01, 13, 21, 22 | 09-12, 31-34, 55-60 |
| Bug fix in existing behavior | R-BLD-04, 17, 20 | 02, 09, 10, 31-33, 40, 55-60 |
| Pure logic (parser, calculator, state machine) | R-BLD-06, 09, 12 | 19, 34, 37 as applicable |
| Refactor before a feature (seam missing) | R-BLD-41, 42, 43, 46 | 44, 48, 31, 40 |
| Dependency upgrade | R-BLD-49, 50, 51, 53, 54 | 31-33, 40, 55-60 |
| New or changed configuration | R-BLD-52, 53, 54 | 29, 31, 40, 55-60 |
| Database write path change | R-BLD-04, 07, 37 | 14, 23, 32, 36, 39 |
| Permission or scoping change | R-BLD-35, 07 | 14, 32, 34, 55-56 |
| Change touching a public contract (API, event, queue) | R-BLD-07, 24, 14 | 39, 46, 55-57 |
| Work behind a feature flag | R-BLD-52, 53, 54 | 26, 40, 55-57 |
| Integrating generated or AI-assisted code | R-BLD-02, 11, 23, 26 | 09, 19, 29, 31-33, 55-60 |
| Documentation or migration-only change | R-BLD-31, 55, 56, 58 | 01, 03, 26, 40 |
| Performance-motivated change | R-BLD-39, 04 | 32, 34, 37, 55-57 |
| Hotfix under time pressure | R-BLD-01, 04, 17, 20 | 31, 38, 40, 54-56, 59 |

Two reading orders cover almost every task. The builder's order: section 1 before the first edit, section 2 before the first test, section 3 while implementing, section 4 before declaring progress, section 7 at handover. The reviewer's order: skim the table above for the task's row, read those rules in full, then read sections 4 and 7 completely, since verification and reporting are where the reviewable evidence lives.

---

## 9. Citation snippets for reviews

Rules are cited by number plus a one-line reason; the reason names the observed fact, and the number carries the requirement. These are the citation shapes that keep review comments short and actionable.

```text
Blocking:
  "R-BLD-17: no regression test for the defect being fixed  -  please add
   one that fails against pre-fix code."
  "R-BLD-24: the 500 body leaks the driver message; map to the error
   contract (see rule for the correlation-id pattern)."
  "R-BLD-38: suite is red on CI; merge is blocked until green."
```

```text
Non-blocking, with stated reason requested:
  "R-BLD-39 SHOULD: verified on a 400-row table; if staging can hold a
   bigger shape, add the numbers to the note, else record as not
   verified."
  "R-BLD-05: the formatting sweep looks mechanical but is in the same
   PR as the behavior fix  -  please split."
```

Citation discipline: one rule per finding, the finding first, the rule number in parentheses or leading. Do not stack five numbers on one comment  -  five findings are five comments, or the weakest gets skipped. Do not cite a rule to win an argument about style; section 2 rules govern tests, section 5 governs structure, and the laws file governs principles  -  citing outside a rule's domain is misapplication (see the how-to-use section).

When a cited rule looks wrong for the situation, the resolution is a recorded exception (section 10), not a silent ignore and not a debate about whether the rule is "real". The rule set is deliberately small enough that exceptions stay cheap.

---

## 10. Recording an exception

A recorded exception is the mechanism that keeps MUST rules compatible with real work. It is always: the rule, the reason, the compensating check, the owner, and the trigger that retires the exception. Anything less is an unrecorded deviation, which is a defect by definition (see the how-to-use section).

Template, one block per exception, placed in the delivery note:

```text
EXCEPTION: R-BLD-XX
Reason:    why the requirement cannot be met in this change
Compensating check: what is done instead to reduce the same risk
Owner:     who carries the exception
Retire when: the condition under which the exception is no longer valid
```

Three worked examples, each solving the same shape of problem differently:

```text
EXCEPTION: R-BLD-09 (no automated test for the new webhook parser)
Reason:    the upstream sandbox cannot emit the retry envelope; a fake
           would only restate our assumptions.
Compensating check: manual replay of the three recorded envelope
           samples into the local consumer; outputs diffed.
Owner:     @backend-oncall
Retire when: the sandbox supports retries, or two real samples are
           captured from staging traffic.
```

```text
EXCEPTION: R-BLD-40 (verification evidence predates the final rename)
Reason:    release train departs in 40 minutes; rename is mechanical.
Compensating check: scoped suite re-run post-rename (green, 27
           passed); app boot verified; two-tenant check deferred and
           listed in "not verified".
Owner:     @alice
Retire when: the deferred checks run in staging tonight.
```

```text
EXCEPTION: R-BLD-51 (floating range for one library in a library-repo)
Reason:    this repository is a shared library; pins would constrain
           every consumer.
Compensating check: CI matrix pins three reference versions and runs
           the suite against each.
Owner:     @platform-team
Retire when: the library ships a lockfile with its release process.
```

Exception hygiene: an exception is granted by the change's owner plus the reviewer, recorded in the delivery note (and in the ticket when the ticket system is the archive), and re-justified at each touch  -  an exception encountered by a later change is either renewed with a fresh reason or retired by doing the work. Exceptions do not compound: two overlapping exceptions on one path is a design conversation, not two entries.

---

## 11. Mapping rules to the implementation workflows

The step-by-step procedures for common task types live in [workflows/implementation-workflows.md](../workflows/implementation-workflows.md). Each workflow cites rule clusters; the mapping below is the reverse view, so a rule can be traced to where it is most often exercised. Read this table when a rule is repeatedly violated: the workflow is usually the better place to fix the habit than the rule.

| Workflow | Rules it exercises end to end | Rules it leans on most |
|---|---|---|
| Implementing a backend endpoint | 01, 02, 03, 05, 06, 07, 09-14, 19, 23-26, 31-38, 55-60 | 14, 23, 24 |
| Implementing a UI feature slice | 01, 02, 03, 05, 09-13, 21, 22, 27, 31-34, 55-60 | 13, 21, 22 |
| Bug fix with regression test | 01, 04, 17, 20, 31-33, 40, 55-60 | 04, 17, 20 |
| Dependency upgrade, safely | 03, 05, 31-33, 40, 49-54, 55-60 | 49, 50, 53, 54 |
| Configuration and environment change | 03, 29, 31, 40, 52-54, 55-60 | 52, 53, 54 |
| Database schema change (expand-contract) | 04, 05, 07, 37, 39, 54, 55-57 | 07, 37, 54 |
| Feature behind a flag | 01, 03, 05, 21, 26, 40, 52-54, 55-60 | 26, 52, 53 |
| Generated-code integration | 02, 03, 11, 19, 23, 26, 29, 31-33, 55-60 | 02, 11, 19 |
| Docs-only or migration-only change | 01, 03, 26, 31, 40, 55-58 | 31, 55, 56 |

The mapping also shows the catalog's load-bearing rules: R-BLD-31 (run the tools), R-BLD-32 (run the application), and R-BLD-55 through R-BLD-60 (report honestly) appear in every workflow, because they are the gate every change passes regardless of kind. If time is short, those are the wrong rules to skip and the right ones to state exceptions against.

---

## 12. Glossary of terms used in this catalog

Terms are defined as this catalog uses them; where a term has a broader industry meaning, the narrower definition here governs citations.

**Acceptance criterion.** The observable outcome a task is required to produce, stated so that its satisfaction can be checked by someone other than its author. Criteria name what is observed, not how it is implemented; the proof method (below) names how the observation is made.

**Blast radius.** The set of things a change can affect beyond its edit surface: direct callers, persisted data shapes, public contracts, and configuration read at startup (R-BLD-07's four surfaces). A change is "local" only after its blast radius is enumerated, not before.

**Boundary.** A point where data crosses between trust domains: HTTP bodies, query strings, queue messages, uploads, environment values, third-party responses. Boundaries are where validation lives (R-BLD-23) and where malformed input is expected rather than exceptional.

**Boundary states.** The input and situation edges of a path: empty, one, many, maximum, malformed, slow, denied (R-BLD-34). The list is a checklist to select from, not a ritual to perform in full for every change.

**Characterization test.** A test written against current behavior, without judging it, to define what "unchanged" means before a refactor. Characterization tests make behavior-neutral commits provable (R-BLD-41, R-BLD-46).

**Contract.** Anything a consumer can build on: an API response shape, an event schema, a queue message, a file format, a stable error code. Contracts include observable behavior consumers actually rely on, whether or not it was promised (Hyrum's Law, [laws/engineering-laws.md](../laws/engineering-laws.md)).

**Correlation id.** A value that ties a client-visible failure to the internal log entries that explain it. The error contract returns it; the logs index it (R-BLD-24).

**Delivery note.** The text accompanying a change  -  pull request description, task comment, or handover document  -  that carries the reporting required by section 7. The delivery note is the artifact the reporting rules cite; "in the note" means "in that text".

**Error contract.** The defined set of failure responses an interface produces: codes or types, stable field names, safe messages. Every failure crossing the interface is expressed in it (R-BLD-24); inventing shapes per endpoint is the violation.

**Expand-contract.** The two-phase pattern for changing a schema or contract without downtime: expand adds the new shape alongside the old (backward compatible), contract removes the old shape only after consumers have moved off it. Used by the database schema change workflow and referenced by R-BLD-54's edge case.

**Fake.** A hand-written implementation of a boundary's contract, in-memory or otherwise cheap, that encodes both the success and the failure mode. Preferred over generated mocks (R-BLD-15) because it tests against the contract rather than against a script of the implementation.

**Flag lifecycle.** The managed life of a feature flag: introduction with an owner and a removal condition, staged rollout states, and eventual removal including dead-branch cleanup. Flags without a lifecycle are permanent code (feature-behind-a-flag workflow; R-BLD-26).

**Lockfile.** The committed, exact-resolution record of dependency versions for an application. Its presence makes builds reproducible and its diff makes dependency changes reviewable (R-BLD-51).

**Proof method.** The named way a change's result will be demonstrated: which test, which manual exercise, which observation (R-BLD-03). Stated before implementation; revisited when the change moves.

**Recorded exception.** The sanctioned deviation from a MUST rule: rule, reason, compensating check, owner, retire-when (section 10). The only mechanism by which a MUST may be unmet without the change being defective.

**Regression test.** The test that fails against pre-fix code and passes against fixed code (R-BLD-17). Its two-state property is the proof; a test that never observed the defect proves nothing.

**Round-trip.** Writing data with realistic values and reading it back through the same layers the user depends on, asserting equality of what matters (R-BLD-37). The check that catches silent truncation, encoding damage, and lost precision.

**Seam.** A designed extension point where new behavior attaches without editing existing conditionals: an interface, a parameter, a strategy, a well-named function. Created refactor-first when behavior needs one (R-BLD-43).

**Slice.** A change that does one reviewable, shippable thing (R-BLD-05). One slice per change; slices are the unit of review, rollback, and bisect.

**Two-identity check.** Verifying authorization by sending the request as an allowed identity and as a disallowed one, ideally from different tenants, and observing both responses (R-BLD-35). Reasoning about guards does not substitute.

---

## 13. Scope and limits of this catalog

**What this catalog covers.** The conduct of building a defined change: what is read before editing, how tests are written, how code is shaped, how results are verified, how structure is changed, how dependencies and configuration are altered, and how the result is reported. It applies to agent-assisted and human-assisted work alike; for generated code, the generated-code integration workflow adapts the rules to review-first sequencing.

**What it does not cover, by pointer.** Principles and their limits: [laws/engineering-laws.md](../laws/engineering-laws.md). Test shapes per layer: [references/testing.md](../references/testing.md). Framework and API technique: [rules/backend-and-api-skills.md](../rules/backend-and-api-skills.md). Storage, caching, and data production controls: [checklists/](../checklists/) parts 01 through 03. Tool choices grounded in repository research: [sources/testing-and-linting-repos.md](../sources/testing-and-linting-repos.md) and [sources/data-and-docs-repos.md](../sources/data-and-docs-repos.md). Planning and decomposition: the `collestro-plan` skill. Security gating: the `collestro-secure` skill.

**Precedence.** A direct user instruction for a specific task outranks this catalog; a project convention outranks it where the convention is stricter and defers to it where correctness is at stake (R-BLD-27's edge case). Between rules, the more specific governs the more general: R-BLD-14's endpoint quadrants specify R-BLD-13's state coverage for endpoints; R-BLD-40 re-opens evidence that R-BLD-55 already recorded.

**Cost honesty.** The catalog asks for verification and reporting that cost real time. It does not apologize for that; the premise of `collestro-build` is that un-verified correctness is a rumor. When the cost is genuinely unaffordable, the mechanism is the recorded exception  -  never the silent skip.

**Revision note.** The catalog is numbered for stability: rule numbers are identifiers, not positions. Adding a rule takes the next free number in its section; changing a rule's meaning is a rename (new number, old number retired) so that citations in tickets and reviews do not silently change meaning. Rules are removed by marking them retired in this file for one revision cycle before deletion, so that stale citations can be found.

## 14. Rule-to-law cross-reference

Each rule operationalizes one or more of the engineering laws in [laws/engineering-laws.md](../laws/engineering-laws.md). This table is a pointer, not a restatement: the law files own the definitions, the limits, and the "when it does not apply" cases. Read the row here to find which law is behind a rule; read the law there before arguing with the rule.

| Rules | Law(s) they operationalize | How the rule applies the law |
|---|---|---|
| R-BLD-02, 07, 14 | Hyrum's Law; Law of Demeter | Observable behavior is the contract; callers and surfaces are enumerated before editing, not trusted to stay unaffected. |
| R-BLD-05, 25, 28 | Brooks's Law; KISS | Small slices keep review effort proportional to change risk; un-sliced changes hide complexity under volume. |
| R-BLD-08, 44, 45 | DRY; KISS | One authoritative representation of each rule of knowledge; extraction waits for evidence (rule of three) and never merges different reasons. |
| R-BLD-19, 43 | YAGNI; Open/Closed | Smallest passing change; seams added for the case in hand, after the first real case, not prophesied. |
| R-BLD-06, 09, 11, 12 | Goodhart's Law | Tests measure behavior so the metric cannot be gamed by asserting internals; coverage is not the target, contracts are. |
| R-BLD-15, 16 | Goodhart's Law; KISS | Fakes encode real contracts (mocks restate implementations); determinism keeps the metric trustworthy. |
| R-BLD-20, 26 | KISS; Single Responsibility | Cause fixes keep systems legible; dead code and symptom patches accumulate hidden responsibility. |
| R-BLD-23, 24 | Dependency Inversion; Hyrum's Law | Boundaries validate and map failures so the domain depends on its own abstractions; observable failures are part of the interface. |
| R-BLD-31, 32, 33, 40 | Goodhart's Law | Evidence is produced now, for this code, so reported truth cannot drift from measured truth. |
| R-BLD-35, 36, 37 | Hyrum's Law; CAP thinking | Cross-tenant and failure-path behavior is exercised, not reasoned about, because consumers will depend on whatever actually happens. |
| R-BLD-39 | Amdahl's Law | Measurement on production-shaped data finds the dominant cost; small-data speedups mislead about the system's bottleneck. |
| R-BLD-41 to 48 | DRY; KISS; Gall's Law | Refactoring preserves the working system while improving structure, one provable step at a time. |
| R-BLD-49 to 54 | Hyrum's Law; Conway's Law | Upgrades and configuration change the contract the org has actually built against; review and rollback treat them as behavior changes. |
| R-BLD-55 to 60 | Goodhart's Law; Brooks's Law | Reporting binds claims to evidence, keeping the human communication layer as trustworthy as the code layer. |

When a rule and its law seem to disagree for a specific case, the law file's "Edge" lines usually resolve it; when they genuinely conflict, the more protective rule wins and the exception records the trade-off (section 10).

---

## Appendix A: Worked delivery note

This appendix is one complete delivery note for a small backend change, showing how sections 55 to 60 assemble. The feature is the volume-discount cap used as a running example in this catalog: "bulk discounts never drop the total below the item price floor." The note is deliberately complete; most notes for trivial changes are shorter, but every section here earns its place.

```text
Title: Cap bulk discount at the item price floor

Outcome (one sentence): Orders with quantity >= 10 now receive a bulk
discount that can reduce the unit price no lower than the item's price
floor; previously the discount could drive the total negative.

Acceptance criteria:
  AC-1: a 12-unit order at 10.00/unit totals 100.00, not 90.00.
  AC-2: totals are never negative for any quantity and price input.
  AC-3: the cap is observable in the API response (`discount_applied`,
        `capped: true`) so the client can display it.
```

```text
Files:
- src/orders/pricing.py - the cap logic (the change)
- tests/orders/test_pricing.py - behavior tests (the change)
- docs/api/orders.md - response field addition (the change)
No other files. No lockfile movement (no dependency change).
```

```text
Verified:
- pytest tests/orders -q
  -> 31 passed, 0 failed, 0 skipped in 4.8s
- ruff check src/orders -> All checks passed
- App run (local, uvicorn orders.app:app):
    POST /orders {"qty": 12, "unit_price": 10.0}
    -> 200 {"total": "100.00", "discount_applied": "0.10",
            "capped": true}
    POST /orders {"qty": 0}
    -> 422 {"error": {"code": "validation_failed",
                      "field": "qty"}}
- Failure path: stopped the price-service container;
  POST /orders -> 503 {"error": {"code": "upstream_unavailable",
  "correlation_id": "9f2c..."}}; log entry carries the same id.
- Logs/console/network: server log clean except one pre-existing
  slow-query warning on the orders join (noted, unrelated);
  no console (backend-only change); network inspected via curl -v.
- Boundaries exercised: qty 0, 1, 9, 10, 12, 10000, "abc" (422 each
  where expected); price floor 0.01 and 999.99.
```

```text
Not verified:
- Cross-tenant visibility: endpoints unchanged, but the pricing path
  is shared; two-identity check deferred to tonight's staging slot
  (staging has one tenant configured).
- 10k-row performance: the change adds no query; the response grew by
  two fields (~40 bytes); no measurement taken, none believed needed.
```

```text
Risks / limitations:
- The cap is per order line, not per customer per day; a repeated
  ordering loop can still discount repeatedly. Tracked: PRICING-88.
- `capped` is a new response field; additive and optional, clients
  unaware of it are unaffected.
```

```text
EXCEPTION: none.
```

```text
Criterion mapping:
  AC-1: test_bulk_discount_caps_at_item_price_floor; app run above. Met.
  AC-2: test_total_never_negative (parameterized over qty and price);
        app run at boundary prices. Met.
  AC-3: response fields asserted in test_bulk_price_response_fields;
        app run output above. Met.
Remaining: the two staging items under "Not verified" are follow-ups,
not criteria; both have owners and slots.
```

What makes this note work: every claim pairs with output; the file list is accounted for; the not-verified section exists even though it is short; the risks are named with their boundary; the criteria from the task's opening (R-BLD-01) are the same list the mapping closes. A reviewer can re-run any line; an operator can read the risks and know what to watch; the next author can find the debt.

---

## Appendix B: Verification command cookbook

Concrete ways to produce the evidence that sections 3 and 4 ask for. Each entry gives the situation, a command or technique, and what to observe. Commands are illustrative shapes, not prescriptions; adapt them to the stack. This appendix is technique, not policy - the rules own the policy.

### Inducing a dependency failure (R-BLD-36)

```bash
# Stop the dependency outright
docker stop orders-cache && curl -s -o /dev/null -w "%{http_code} %{time_total}\n" localhost:8000/orders

# Black-hole a TCP port (connect succeeds at TCP level, then hangs;
# exercises timeout handling, unlike a refusal which is instant)
sudo iptables -A OUTPUT -p tcp --dport 6379 -j DROP

# In-process injection when shared infra cannot be touched: point the
# client at a closed local port in the test environment only.
PRICE_API_URL=http://127.0.0.1:1 pytest tests/orders/test_price_down.py
```

Observe: the mapped error code, the timeout duration, whether callers hang or fail fast, and whether the recovery path works after the dependency returns.

### The two-identity check (R-BLD-35)

```bash
ALICE=$(curl -s -X POST .../token -d 'user=alice&tenant=A' | jq -r .token)
BOB=$(curl   -s -X POST .../token -d 'user=bob&tenant=B'   | jq -r .token)
# Alice asks for Bob's object: expect 403, Bob's data nowhere in body
curl -s -H "Auth: $ALICE" .../orders/$BOB_ORDER_ID | tee /tmp/resp | jq .error.code
! grep -q "$BOB_ORDER_ID" <(tr ',' '\n' < /tmp/resp)   # body leaks check
# Bob asks for his own: expect 200
curl -s -H "Auth: $BOB" .../orders/$BOB_ORDER_ID -o /dev/null -w "%{http_code}\n"
```

Observe: 403 not 404 or 500 on the cross-tenant case; no other tenant's identifiers in any response field, including error text.

### Controlling time (R-BLD-16, R-BLD-34)

```python
# Preferred: inject a controllable clock at the boundary
class FakeClock:
    def __init__(self, start): self.now = start
    def advance(self, **kw): self.now += timedelta(**kw)

def test_lease_expires(fake_clock):
    lease = acquire(clock=fake_clock)
    fake_clock.advance(seconds=31)
    assert renew(lease, clock=fake_clock) is None
```

For code that cannot accept a clock parameter, prefer a library-level shim over process-wide faketime, and never leave wall-clock `sleep`-based assertions in the suite; where real server-side timing must be observed, poll with a deadline instead of sleeping a fixed amount:

```bash
for i in $(seq 1 30); do
  curl -sf localhost:8000/ready && break; sleep 1
done; curl -sf localhost:8000/ready || echo "NOT READY after 30s"
```

### Round-trip checks (R-BLD-37)

```bash
# Write with the realistic awkward values, read back through the same
# layers the user depends on
psql "$DB" -c "INSERT INTO notes (title, body) VALUES ('naive - test', repeat('x', 5000)) RETURNING id"
psql "$DB" -t -c "SELECT title, length(body) FROM notes WHERE id = $ID"
# then the same rows through the API, not just the database
curl -s localhost:8000/notes/$ID | jq -r '.title, (.body | length)'
```

Observe: encoding intact (accents, CJK, emoji if supported), no truncation, nulls preserved as nulls and not as the strings "null" or "".

### Duplicates and replays (R-BLD-14 edge case)

```bash
# Deliver the same webhook twice in quick succession; idempotency key
# or natural key must make the second a no-op
for i in 1 2; do
  curl -s -X POST .../webhooks/payment -H "Idempotency-Key: evt_1042" \
       -d @event_1042.json -o /dev/null -w "%{http_code}\n"
done
psql "$DB" -t -c "SELECT count(*) FROM payments WHERE event_id = 'evt_1042'"
# expect: 200 then 200-or-409, count(*) = 1
```

### Baseline and after measurement (R-BLD-39)

```bash
EXPLAIN (ANALYZE, BUFFERS) SELECT ... FROM orders WHERE customer_id = 42 ORDER BY created_at DESC;
# before: seq scan, rows=8.1M, 4.2s   after: index scan, 41ms
# write side, so the new index is not hiding a write regression:
pgbench -n -t 200 -j 4 -f writes_bench.sql "$DB"
```

Observe: plan change and timings on production-shaped data; write throughput before and after; the numbers go in the delivery note, not just in the commit message.

### Keeping the evidence

Quote the summary lines into the delivery note as the run happens; commands whose output is only observed and not recorded are re-run by reviewers and forgotten by authors. The note is the evidence store, and timestamps in it postdate the final commit (R-BLD-40).

---

## Appendix C: Common objections and answers

The objections below recur in real work. Each answer cites the rules it rests on, so the discussion can move from opinion to citation in one step. This appendix does not create new requirements; it argues the ones that exist.

**"It is a one-line change; the process costs more than the change."**
The rules scale with risk, not with line count. A one-line change still needs its criterion named (R-BLD-01), its blast radius checked (R-BLD-07), its proof produced (R-BLD-31, R-BLD-32), and its delivery note written (R-BLD-55). For most one-liners that is ten minutes. What the rules do not demand for a one-liner: a framework, a schema migration, or a test suite where a recorded exception (R-BLD-18) and a manual observation suffice. The process you are feeling is probably scope imported from a bigger change, not this catalog.

**"We are under deadline pressure."**
Deadline pressure is the strongest argument for the catalog, not against it: small slices review faster (R-BLD-05), one-dependency upgrades roll back faster (R-BLD-50), and rehearsed rollbacks (R-BLD-54) convert outages from hours to minutes. Under pressure, cut breadth, not evidence: fewer boundaries exercised (named as such per R-BLD-56), fewer rules fully satisfied - each with an exception - rather than all rules silently skipped.

**"Tests are slow; writing them first doubles the work."**
Slow tests are usually boundary contamination: real networks, real clocks, heavy fixtures (R-BLD-15, R-BLD-16). Test-first is not what makes suites slow; un-owned infrastructure is. Fix the boundary with fakes and a controlled clock, and the first-test cost drops to minutes. And the loop's payoff is measured in rework avoided (R-BLD-10, R-BLD-20): the red run is the cheapest debugging session the change will ever have.

**"We will add the tests later."**
Later has a mechanism: the recorded exception (R-BLD-18, section 10) with an owner and a retire-when. "We will add tests later" without those fields is the skip that never returns (R-BLD-38's edge case is where skipped tests go to disappear). If later is real, write the sentence; if the sentence cannot be written, the tests are not coming and the risk should be faced now.

**"Coverage is already high; this code is tested."**
Coverage measures execution, not assertion quality (R-BLD-11, R-BLD-12; Goodhart's Law in the laws file). A suite can execute every line while asserting nothing the user depends on. The catalog asks about behavior names and observable assertions, not percentages; high coverage with internals-coupled tests is the red-flag list in [references/testing.md](../references/testing.md), not a pass.

**"The refactor is mechanical; nothing can break."**
Mechanical refactors are exactly where trust in neutrality is earned, not assumed (R-BLD-46). Renames break reflective callers, moves break import-time side effects, "harmless" reordering breaks initialization order. The rule does not forbid mechanical refactors; it asks for the one walk through the diff asking "does any observable output change?" - which is how "nothing can break" becomes "nothing breaks".

**"AI generated the code and it looks right."**
Looks-right is not a verification method; the generated-code integration workflow exists precisely because generated code is fluent, plausible, and full of plausible-but-wrong details (R-BLD-02, R-BLD-11, R-BLD-23 apply with double weight: read callers, assert observables, validate at the boundary). Generated code also arrives with its own idioms; R-BLD-27 governs whether they stay.

**"The changelog is huge; reading it all is unrealistic."**
R-BLD-49 does not require reading everything; it requires enumerating what could touch this repository's usage and recording a verdict per item. Start from this repo's usages of the dependency (R-BLD-08's search), intersect with the changelog's breaking sections, and the list is usually short. "Huge changelog, nothing we use, verdicts recorded" is a fully compliant note.

**"Configuration is just a flag; why treat it as code?"**
Because it executes before the first test and outside every suite (R-BLD-52, R-BLD-53): a renamed variable fails at boot in the one environment nobody ran. Typed declaration, default, range, documentation, review - the checklist is short and it prevents the class of incident whose fix is always "we set the wrong value in prod".

**"Nobody reads delivery notes anyway."**
Then the note is the cheapest insurance in the repo: the person who reads it is the reviewer deciding where to spend attention, the operator reading risks before rollout, and the author six months later reconstructing intent (R-BLD-55 to R-BLD-60). If nobody reads notes, that is an argument for making them shorter and evidence-dense (Appendix A's shape), not for writing none.

## 15. Worked micro-cases

Short cases drawn from recurring situations, each showing which rules fire and how the situation resolves. They are compressed on purpose: the full procedures live in the workflows file; these show the rules making the call in a paragraph.

### Case: the rename that broke the nightly job

An author renames `calculate_total` to `compute_total`, runs the service tests, and ships. The reporting job - a caller the service tests never load - imports the old name and the nightly batch fails.

Rules fired: R-BLD-02 (callers enumerated before editing), R-BLD-07 (blast radius: callers, data, contracts, config), R-BLD-31 (scoped run only proves what it covers). Resolution: search callers textually before the rename; in dynamic languages treat the search as incomplete and add one runtime exercise (R-BLD-32) of any scheduled or background caller. If the break already happened: R-BLD-17's two-state test is written against the restored name before the rename re-lands.

### Case: the test that went green after a fixture "fix"

A failing test starts passing after an unrelated fixture change; the author believes the feature works.

Rules fired: R-BLD-10 (the failure is read, not just observed), R-BLD-11 (assertions on observables). Resolution: the red run's output must show the expected assertion failing; if it showed a loader error instead, the green run is re-examined for vacuous passage - the test is made to fail deliberately (break one production line temporarily) and to pass again, proving it exercises the behavior. A test that cannot be made to fail does not stay.

### Case: the 500 that leaked a driver message

An unhandled `IntegrityError` surfaces to the client with the constraint name and table name in the body.

Rules fired: R-BLD-24 (error contract, no internals across the wire), R-BLD-23 (boundary validation would have caught the duplicate earlier), R-BLD-36 (failure path exercised). Resolution: map the exception class to the contract with a correlation id, log the rich detail internally, and add the failure-injection test to the endpoint's quadrant set (R-BLD-14). The boundary validation that prevents the duplicate is a separate, smaller change - not bundled (R-BLD-05).

### Case: the flaky CI test everyone restarts

A test fails once per five runs; the team's habit is to press "re-run".

Rules fired: R-BLD-16 (flaky equals failing), R-BLD-38 (no merging past red). Resolution: quarantine with an owner and a bug ticket, not deletion; fix the determinism cause (uncontrolled clock, ordering, shared state) the same week the area is touched. The habit of re-running is the suite's alarm being disconnected one press at a time.

### Case: the config value that differed in staging only

A feature behaves correctly locally and in tests, but staging shows doubled retries.

Rules fired: R-BLD-52 (typed, documented, reviewed configuration), R-BLD-53 (boot and affected path in the real environment). Resolution: the typed settings class with a range would have rejected the duplicate key at startup; the staging exercise is added to the change's verification before rollout, and the environment documentation gains the value's correct shape. Post-incident, the drift is found by diffing declared configuration against each environment's actual values - a spot-check worth scheduling.

### Case: the agent's confident "all tests pass"

An agent-assisted change reports success; the run output was never produced in the session.

Rules fired: R-BLD-59 (no claim without output), R-BLD-31 (run now, for this code), R-BLD-55 (evidence in the note). Resolution: the claim is rewritten as "not run" and the commands are executed; where output cannot be produced in the environment, that is stated and the check moves to CI with its result reported back into the note. The rule is absolute precisely because a probable success is indistinguishable from an observed one until it fails.

---

## 16. Compliance spot-checks

Ten questions a lead or reviewer can ask periodically, each mapping to the rules it audits. They are spot-checks, not audits: any "no" answer is a conversation starter, and repeated "no" answers point at a workflow to fix (see section 11) rather than a person to blame.

1. **Do delivery notes in the last month quote command output, or only conclusions?** (R-BLD-55, R-BLD-59)
2. **Does every bug fix of the last month have a test that fails against its pre-fix parent?** (R-BLD-17)
3. **Were any changes merged with red or newly skipped tests?** (R-BLD-38)
4. **Are there recorded exceptions whose "retire when" has already come true?** (Section 10)
5. **Did any change bundle an upgrade, a refactor, and a behavior fix?** (R-BLD-05, R-BLD-25)
6. **Do new configuration values have typed declarations, defaults, ranges, and documentation?** (R-BLD-52)
7. **Were two-identity checks run for permission-touching changes, or only reasoning about guards?** (R-BLD-35)
8. **Do the "not verified" sections exist, and do their reasons hold water?** (R-BLD-56)
9. **Are lockfiles committed, and did any lockfile change ride along inside an unrelated diff?** (R-BLD-51, R-BLD-25)
10. **For performance-motivated changes: are before-and-after numbers recorded on production-shaped data?** (R-BLD-39)

Scoring guidance: the point is trend, not grade. A team that moves from four "no" answers to one over a quarter has moved; the remaining "no" is usually one habit attached to one workflow step, which is the cheapest place to fix it. Spot-check findings that recur across people are workflow defects and belong in the workflows file's next revision, not in blame.

## 17. Adoption in the first week

Adopting all sixty rules at once produces rule-following without understanding, which collapses the first time a deadline arrives. This section sequences adoption so the load-bearing habits land first and the rest accumulate behind them. It is written for a team (or an agent-assisted workflow owner) starting from zero.

### Day 1: the reporting gate

Start with section 7 alone (R-BLD-55 through R-BLD-60). It requires no code changes, works on existing changes, and produces an immediate, visible effect: claims start arriving with output attached, and the gap between "done" and "verified" becomes measurable for the first time. The one-sentence version for the team: no claim without the command that produced it; no done without the criterion mapping.

### Days 2-3: before the first edit

Add section 1 (R-BLD-01 through R-BLD-08). These are checklists, not skills, and they pay off the same day: criteria re-read, callers searched, blast radius enumerated, current behavior observed. The most common early friction is R-BLD-04 on unreproducible defects; the rule's edge case - smallest reproduction attempt plus ruled-out differences, reported honestly - is the answer, and it is worth stating aloud in standup the first time it happens.

### Days 4-5: the test-first loop

Add R-BLD-09, R-BLD-10, R-BLD-11, and R-BLD-17 - the loop's spine: failing test first, red read, behavior asserted, regression two-state proof. Leave the subtler test rules (12, 15, 16) for the following week when the spine is habitual. Pair this with [references/testing.md](../references/testing.md)'s recipes for whichever layer the team lives in.

### Week 2: verification and the boundaries

Add section 4 in full, with R-BLD-32 as the anchor: the application run with one boundary exercised (R-BLD-34). The two-identity check (R-BLD-35) usually lands this week because it is one curl and it finds things; expect the first finding to justify the whole adoption.

### Week 3: implementation discipline and scope control

Add section 3, emphasizing R-BLD-05, R-BLD-19, R-BLD-25, and R-BLD-26: slices, smallest change, no smuggled scope, no dead code. These are the rules reviewers cite most; they are also where resistance concentrates, because they forbid habits that feel productive. The citation discipline in section 9 keeps the arguments short.

### Week 4: structure, dependencies, and the rest

Add sections 5 and 6. Refactoring rules need the test-first spine from week 2 to be safe; dependency rules need nothing but commitment. Section 2's remaining rules and the appendices (exceptions in practice, the cookbook, the objections) fill the remaining gaps as situations arise rather than by calendar.

### Wiring the catalog into the machinery

- **Pull request template:** a five-line skeleton - outcome sentence, files accounted, verified (with output), not verified, criterion mapping - which is section 7 in form.
- **Review checklist:** the task's row from the quick-selection table (section 8) pasted into the review, so reviewer and author audit the same subset.
- **CI:** the suite and lint gates enforce R-BLD-31 and R-BLD-38 mechanically; the catalog supplies the reasons when the red build blocks a merge.
- **Exception log:** one place (file, ticket label, or wiki page) where recorded exceptions live, so section 10's retire-when conditions are checkable at a glance.
- **Agent-assisted work:** the rules translate directly - the agent runs the commands and quotes the output (R-BLD-59), reads callers before editing (R-BLD-02), and produces the delivery note (section 7); the generated-code workflow adapts the sequence to review-first.

### Signals the adoption has taken

The leading indicators are boring: delivery notes arrive filled in without being requested; reviewers cite rule numbers and authors answer with evidence rather than defense; the exception log has entries and retires them; the two-identity check appears in notes for permission changes unprompted. When those are true, stop pushing the catalog and start maintaining it - revision discipline is section 13's last paragraph, and a catalog the team edits is worth more than one the team memorizes.

---

End of the build rule catalog. For step-by-step procedures that sequence these rules into concrete task types, see [workflows/implementation-workflows.md](../workflows/implementation-workflows.md).

## 18. Keyword index

An alphabetical index from the words people actually use to the rules that govern them. Use it when a situation has a name but not yet a number; cite the rule, not the keyword.

| Keyword | Rules |
|---|---|
| acceptance criteria, done, scope of task | R-BLD-01, R-BLD-60 |
| agents, generated code, AI output | R-BLD-02, R-BLD-11, R-BLD-19, R-BLD-23, R-BLD-27, R-BLD-59; generated-code workflow |
| authorization, permissions, tenants | R-BLD-07, R-BLD-14, R-BLD-35 |
| baseline, current behavior, reproduction | R-BLD-04 |
| boundaries, empty, maximum, malformed, slow | R-BLD-34 |
| changelog, upgrade, version bump | R-BLD-49, R-BLD-50 |
| commits, mixed changes, drive-by edits | R-BLD-05, R-BLD-25, R-BLD-28 |
| configuration, environment values, knobs | R-BLD-29, R-BLD-52, R-BLD-53, R-BLD-54 |
| contracts, API shape, events, queues | R-BLD-07, R-BLD-14, R-BLD-24 |
| dead code, debug logs, unfinished markers | R-BLD-26 |
| delivery note, handover, evidence | R-BLD-55 to R-BLD-60; Appendix A |
| dependencies, packages, lockfile, pinning | R-BLD-49 to R-BLD-54 |
| errors, stack traces, error contract | R-BLD-23, R-BLD-24 |
| exceptions (recorded), waivers | Section 10; R-BLD-18, R-BLD-38 |
| fakes, mocks, test doubles | R-BLD-15 |
| failure path, outage, dependency down | R-BLD-36 |
| flags, feature toggles, rollout | R-BLD-52, R-BLD-53, R-BLD-54; flag workflow |
| flaky, determinism, sleeps, clock | R-BLD-16, R-BLD-38 |
| migrations, backfill, schema change | R-BLD-04, R-BLD-07, R-BLD-37, R-BLD-54; schema workflow |
| naming, conventions, style | R-BLD-27, R-BLD-28 |
| performance, latency, benchmarks | R-BLD-39 |
| refactor, extract, seam, churn | R-BLD-41 to R-BLD-48 |
| regression, reintroduction | R-BLD-17, R-BLD-40 |
| rollback, revert, recovery | R-BLD-54 |
| round-trip, truncation, encoding | R-BLD-37 |
| secrets, credentials, tokens | R-BLD-29 |
| skipped tests, quarantine | R-BLD-38 |
| slices, PR size, scope creep | R-BLD-05, R-BLD-19, R-BLD-25 |
| states, loading, empty, error, disabled | R-BLD-13, R-BLD-21 |
| tests, failing first, red-green | R-BLD-09, R-BLD-10, R-BLD-17 |
| two identities, cross-tenant check | R-BLD-35 |
| un-verified, not checked, limitations | R-BLD-56, R-BLD-57 |
| user input, drafts, forms | R-BLD-22 |
| validation, schemas, untrusted input | R-BLD-23 |

Keywords map to rules approximately; when two rows both seem to fit, the more specific situation governs. Where a keyword has no rule, that is either a deliberate gap (the laws file or another skill owns it, per section 13) or a proposal for the next revision - both are better handled by citing the nearest existing rule than by inventing a local standard.

## 19. The ten rules to keep when everything else is forgotten

A distillation for the day the full catalog cannot be consulted. Each line names the rule to read when the moment allows; the one-liners are handles, not substitutes.

1. **Read the criteria and the callers before the first edit.** (R-BLD-01, R-BLD-02)
2. **Know how the result will be proven before writing any code.** (R-BLD-03)
3. **One change, one outcome; everything else is another change.** (R-BLD-05, R-BLD-25)
4. **The failing test comes first, and its red run is read.** (R-BLD-09, R-BLD-10)
5. **Assert what the user observes, never what the code looks like inside.** (R-BLD-11, R-BLD-12)
6. **Handle every state, and never lose user input on failure.** (R-BLD-13, R-BLD-21, R-BLD-22)
7. **Validate at the boundary; map failures to the contract; leak nothing.** (R-BLD-23, R-BLD-24)
8. **Run the application, exercise the boundaries, inspect the logs.** (R-BLD-31, R-BLD-32, R-BLD-33, R-BLD-34)
9. **Never merge red; every bug fix proves itself both ways.** (R-BLD-38, R-BLD-17)
10. **Report what was verified, what was not, and map criteria to evidence.** (R-BLD-55, R-BLD-56, R-BLD-60)

If a rule must be skipped, it is skipped as a recorded exception (section 10), never as silence. That single habit - stated deviations over silent ones - is the difference between a team that follows a catalog and a team that merely has one.
