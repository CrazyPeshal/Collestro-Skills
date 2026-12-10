# Collestro Build - Frequently Asked Questions

Eighty-seven answers to the questions implementers ask between picking up a slice and reporting it honestly: where to start, what to test first, what the smallest change really is, and what to do when the discipline meets a repo that has none of it. Every answer is concrete -- commands, test shapes, evidence blocks -- and links into the skill's deeper files instead of duplicating them.

This file is the question layer of the collestor-build skill. The rules in [build-rule-catalog.md](../rules/build-rule-catalog.md) say what MUST hold and how to verify it, the workflows in [implementation-workflows.md](../workflows/implementation-workflows.md) give step-by-step procedures per change type, the gates in [implementation-gates.md](../checklists/implementation-gates.md) turn the rules into printable marks, the test shapes live in [testing.md](../references/testing.md), and the worked code in [annotated-code-examples.md](../examples/annotated-code-examples.md) shows each failure as it actually looks. When a bug surfaces mid-slice, switch to the debugging FAQ at [../../collestro-debug/faq/debug-faq.md](../../collestro-debug/faq/debug-faq.md).

## Table of contents

- [1. Getting started on a change](#1-getting-started-on-a-change)
- [2. Test-first practice](#2-test-first-practice)
- [3. Implementation discipline](#3-implementation-discipline)
- [4. Verification](#4-verification)
- [5. Refactoring](#5-refactoring)
- [6. Dependencies](#6-dependencies)
- [7. Configuration](#7-configuration)
- [8. Reporting](#8-reporting)
- [9. Troubleshooting](#9-troubleshooting)
- [10. Index by situation](#10-index-by-situation)
- [11. The question index](#11-the-question-index)
- [12. The evidence block, filled in](#12-the-evidence-block-filled-in)
- [13. The pre-flight checklist](#13-the-pre-flight-checklist)
- [14. Common objections and answers](#14-common-objections-and-answers)
- [15. Glossary](#15-glossary)
- [16. Audit your last slice](#16-audit-your-last-slice)
- [17. Reading order by time available](#17-reading-order-by-time-available)
- [18. The slice, end to end: a story in question numbers](#18-the-slice-end-to-end-a-story-in-question-numbers)
- [19. The one-page slice card](#19-the-one-page-slice-card)
- [20. Answer patterns worth memorizing](#20-answer-patterns-worth-memorizing)
- [21. Weak versus strong pairs](#21-weak-versus-strong-pairs)
- [22. A phrasing bank for PRs and tickets](#22-a-phrasing-bank-for-prs-and-tickets)
- [23. Before your next slice: the ninety-second warmup](#23-before-your-next-slice-the-ninety-second-warmup)
- [24. Adopting the discipline in a team: the first two weeks](#24-adopting-the-discipline-in-a-team-the-first-two-weeks)
- [25. Cross-references to the rest of the skill](#25-cross-references-to-the-rest-of-the-skill)
- [26. Maintenance notes](#26-maintenance-notes)
- [27. Keeping the discipline when the deadline is real](#27-keeping-the-discipline-when-the-deadline-is-real)
- [28. The gate-to-question map](#28-the-gate-to-question-map)
- [29. The slice retro](#29-the-slice-retro-converting-one-slices-findings-into-habits)
- [30. Question intake and where this FAQ ends](#30-question-intake-and-where-this-faq-ends)
- [31. The five states, expanded per platform](#31-the-five-states-expanded-per-platform)
- [32. Slice sizing](#32-slice-sizing-and-when-it-is-too-big-or-too-small)
- [33. What each gate costs](#33-what-each-gate-costs)
- [34. A closing note](#34-a-closing-note)
- [35. Test mechanics deep dives](#35-test-mechanics-deep-dives)

## 1. Getting started on a change

The cheapest moment to prevent a defect is before the code exists. Nine answers on reading the right things first, slicing, defining done, and setting up the work.

### Q 1: Where do I start on a change I have just picked up?

Re-read the acceptance criteria, then the affected code -- module, its tests, its callers -- in that order. The criteria name the observable outcome and the proof method; the callers name the contracts you must not break.

```bash
# the five-minute orientation pass
rg -n "acceptance|AC:" docs/tickets/USER-884.md
rg -l "exportSettings" src/           # the module and its callers
rg -n "exportSettings" src/ tests/    # who calls it, who tests it
git log --oneline -8 -- src/settings/ # what changed there recently
```

Write one sentence naming the outcome and one naming how it will be proven before opening a file to edit. Rule R-BLD-01 in [build-rule-catalog.md](../rules/build-rule-catalog.md) makes this a MUST, and it is the first item on Gate A in [implementation-gates.md](../checklists/implementation-gates.md).

### Q 2: How do I slice a large feature into small, shippable PRs?

Cut along observable behavior, not along architecture. Each slice must leave the system working and be reviewable in one sitting; if a slice needs another slice to make sense, the cut is wrong.

```text
Feature: saved checkout addresses
Slice 1: add address model + migration (expand only)
Slice 2: CRUD API with authz tests
Slice 3: UI list + add form, flag-gated, default off
Slice 4: use saved address in checkout, flag on at 10%
Rule:   each slice passes gates A-H alone; no slice says
        "will work once slice N lands"
```

The workflow file says a change that seems to fit two workflows is usually two changes -- the same logic cuts features: run each slice through its own evidence block. Flag-gating the last slices is what makes "shippable" literal; the flag workflow is section 7 of [implementation-workflows.md](../workflows/implementation-workflows.md).

### Q 3: How do I read an unfamiliar module before touching it?

Read the tests first -- they are the module's stated behavior -- then the public surface, then one call path end to end. Skipping to the function you plan to edit is how hidden contracts get broken.

```bash
ls src/export/ tests/export/
rg -n "describe\(|it\(" tests/export/ | head -20   # stated behavior
rg -n "export (function|class|const)" src/export/  # public surface
```

Then trace one path: entry point to side effect, naming each boundary crossed (validation, persistence, emission). The anti-pattern this answers is real and named in the entry point: writing code before reading the surrounding module breaks contracts that the tests did not cover because nobody knew they were contracts.

### Q 4: How do I define "done" before writing any code?

Done is three sentences: the observable outcome, the verification method, and the states that must be handled. If any of the three cannot be written, the slice is not ready -- that finding goes back to planning, not forward into code.

```text
Outcome:     user exports settings as JSON via POST /export
Proof:       contract test (200 shape + authz matrix) and a
             manual run in dev with a real download
States:      loading (stream starts), empty (no settings yet),
             error (storage down -> 503, retry after), denied
             (403 for viewer role), partial (disk full mid-stream)
```

This is Gate A of [implementation-gates.md](../checklists/implementation-gates.md), and the workflow's evidence block (section 11 of [implementation-workflows.md](../workflows/implementation-workflows.md)) closes the loop by mapping every acceptance criterion to its evidence. A "done" defined this way cannot quietly become "tests passed".

### Q 5: What belongs in the first commit of a slice?

The failing test, and nothing else. The first commit proves the behavior is real, is missing, and is wanted -- reviewable in a minute and revertable in one.

```bash
git add tests/export/contract.test.ts
git commit -m "test: settings export contract (USER-884)

Fails today: endpoint missing. Asserts observable shape,
authz matrix, and the denied role. Implementation follows."
```

A first commit of scaffolding, config churn, or generated files hides the intent and makes the diff review noisy. If the slice genuinely needs setup -- a test runner, a fixture harness -- that is its own commit with its own reason, before the failing test, never mixed into it.

### Q 6: The change seems to fit two workflows -- do I run both?

Split it. A flag-guarded endpoint is an endpoint change plus a flag change; an upgrade plus a fix is an upgrade plus a fix. One workflow per change, each with its own evidence block, run in sequence.

```text
Wrong:  one PR: upgrade ORM 5 -> 7 AND fix checkout rounding
Right:  PR-1: upgrade, verification per workflow section 4
        PR-2: fix, regression test per workflow section 3
        each PR revertable alone; blame and review stay clean
```

The rule citation is R-BLD-05 in [build-rule-catalog.md](../rules/build-rule-catalog.md), and the workflow file's opening section states it as "pick one workflow per change". Mixed changes make both review and rollback ambiguous: if the upgrade caused an incident, the fix must not roll back with it.

### Q 7: Scope creeps mid-change. When do I push back, and how?

Push back when the new work is not required by the acceptance criteria, and push back with the slice boundary: offer a ticket, not a refusal. The test is revertability -- could this PR still be reviewed and rolled back on its own?

```text
Reviewer asks: "since you're in there, also fix the CSV encoding"
Answer:        "separate slice: filed USER-889 with a failing
                test. Keeping USER-884 revertable on its own."
```

The one exception is the fix the change itself exposes: if your slice cannot pass its own gates without a small adjacent correction, do it, but in its own commit with its own note -- and say so in the evidence block. Everything else is a ticket with a link, and the reviewer asks because they trust the slice boundary; keep it.

### Q 8: How do I set up an isolated workspace for the slice?

One branch or worktree per slice, with the environment pinned in a file the slice ships -- so the reviewer and CI reproduce your context instead of approximating it.

```bash
git worktree add ../user-884 -b feat/user-884-export
cd ../user-884
docker compose -f docker-compose.dev.yml up -d
npm ci && npm run dev   # pinned by lockfile, not by luck
```

The worktree keeps a long-running slice from polluting your main checkout, and the compose file is the honest statement of what the slice needs. If the slice needs a seed or a service the repo does not define yet, adding that definition is part of the slice -- a missing prerequisite is work, not an excuse, as the workflow file puts it.

### Q 9: The acceptance criteria contradict what the code actually does. Who wins?

Neither, immediately: the contradiction is the finding. Stop, write down what the criterion says, what the code does, and which callers depend on the current behavior -- then take it to whoever owns the criteria before writing either.

```text
AC says:   export includes archived settings
Code does: filter excludes archived since PR-512
Callers:   two dashboards assume the filter (checked callers)
Decision needed: change AC, change code, or version the endpoint
```

The code is not the truth and the ticket is not the truth; the callers' reliance is the fact that makes the decision safe or dangerous. Hyrum's Law in [engineering-laws.md](../laws/engineering-laws.md) is the reading lens here: observable behavior is a contract whether or not it was intended.

## 2. Test-first practice

Test-first is a design technique, not a coverage ritual: the failing test names the behavior before the implementation exists. Thirteen answers cover the loop, the shapes per layer, the exceptions, and the traps that make tests brittle.

### Q 10: How do I write the first failing test?

Name the behavior a user or a caller observes, then assert exactly that -- the smallest test that could fail. The test is the specification; write it against the interface you wish existed.

```typescript
it("returns 403 when a viewer exports settings", async () => {
  const res = await request(app)
    .post("/export").set(auth("viewer"));
  expect(res.status).toBe(403);              // observable
  expect(res.body.error).toBe("forbidden");  // contract, not internals
});
```

One behavior per test, one assertion family per behavior. If the test cannot be written because the interface does not exist yet, that is the point: writing it defines the interface. The recipes per layer live in [testing.md](../references/testing.md); this answer is the loop, those are the shapes.

### Q 11: How do I confirm a test fails for the right reason?

Run it and read the failure. "Expected 403, received undefined" is the right reason -- the behavior is missing. "Cannot read property 'push' of undefined in test setup" is the wrong reason -- the harness is broken, and a green result later proves nothing.

```text
Right:   expect(res.status).toBe(403)
         Received: 200            <- behavior missing, proceed
Wrong:   TypeError: app.address is not a function
         at Object.<anonymous>    <- harness broken, fix setup
```

The failure output is the deliverable of this step; paste it into the evidence block. SK-05's workflow in [backend-and-api-skills.md](../rules/backend-and-api-skills.md) states it plainly: confirm the test fails for the right reason before writing the implementation, because a test that never failed is unfalsifiable later.

### Q 12: What do I test first: the happy path or the failure states?

The happy path first if the behavior is novel; the failure state first if the happy path already exists. Either way, failure states are not optional extras -- they are where most production incidents live.

```text
Novel behavior:  happy path defines the contract first
Existing path:   start at the failure states, because the
                 happy path is already pinned by other tests
Always before done: loading, empty, error, denied, recovery
```

The entry point's standard is explicit: handle every state -- loading, empty, error, disabled, and success. A slice that arrives with five happy-path tests and no failure tests is half-tested, and Gate D in [implementation-gates.md](../checklists/implementation-gates.md) will mark exactly that.

### Q 13: How do I test a UI component without asserting its internals?

Assert what a user does and observes: render with real props, interact, and check the visible result or the emitted call. Never assert class names, internal state variables, or full snapshots.

```tsx
it("shows the error and keeps the draft when save fails", () => {
  render(<SettingsForm initialName="Draft name" />);
  fireEvent.click(screen.getByRole("button", { name: /save/i }));
  await screen.findByRole("alert");
  expect(screen.getByRole("alert")).toHaveTextContent(/failed/i);
  expect(screen.getByLabelText("Name")).toHaveValue("Draft name");
});
```

Three behaviors in one test are fine for a small component; split when a failure cannot be attributed. The full pattern -- including the accessibility contract that comes free with role/name queries -- is Pattern A in [testing.md](../references/testing.md), and the preserve-data assertion above is the entry point's "never clear user input" standard made executable.

### Q 14: How do I test an API endpoint's contract?

Test in order: happy path, validation per invalid field class, the authorization matrix, and failure injection. Assert the fields the client relies on, not the whole JSON, and never let an internal stack reach the response body.

```typescript
it("rejects an unauthenticated export", async () => {
  const res = await request(app).post("/export");
  expect(res.status).toBe(401);
});
it("denies a viewer role with 403, not 404", async () => {
  const res = await request(app).post("/export").set(auth("viewer"));
  expect(res.status).toBe(403);
});
```

The two-tenant authorization check is the one most slices skip and most incidents need: assert with a second tenant that the other tenant's data is unreachable. Pattern B in [testing.md](../references/testing.md) has the full ordering, and R-BLD-13 in [build-rule-catalog.md](../rules/build-rule-catalog.md) governs contract tests' breadth.

### Q 15: How do I test a migration or schema change?

Four tests: schema contract on an empty database, round-trip with realistic values, idempotency (run twice), and backward compatibility for one release. Migrations fail in CI rarely and in prod epically because nobody ran them in order.

```bash
# apply all migrations to an empty test DB, in order
for f in migrations/*.sql; do psql "$TEST_DB" -f "$f" || exit 1; done
psql "$TEST_DB" -f migrations/0042_add_exported_at.sql   # twice: must be idempotent
```

```sql
-- round-trip: unicode, long strings, nulls
INSERT INTO settings (id, name, payload) VALUES (1, '日本語', NULL);
SELECT name IS NOT DISTINCT FROM '日本語' AS ok FROM settings WHERE id = 1;
```

The backward-compatibility rule is the expand-contract pattern: old code must run against the new schema for one release, which is why destructive migrations ship in two slices. Pattern C in [testing.md](../references/testing.md) and the database checklists in [data-and-database-readiness-part-01.md](../checklists/data-and-database-readiness-part-01.md) carry the full control set.

### Q 16: How do I test pure logic like parsers, calculators, and state machines?

This is where the classic loop runs cleanest: write the failing test from a real input-output pair, then the smallest implementation, then grow by example. Cover the corners -- empty input, oversized input, malformed input, and the boundary values.

```typescript
it.each([
  ["2026-03-14T09:00:00Z", 9],      // UTC noon boundary
  ["2026-01-01T00:00:00Z", 0],      // year boundary
  ["not-a-date", null],             // malformed -> defined outcome
])("parses %s to hour %i", (input, expected) => {
  expect(hourOf(input)).toBe(expected);
});
```

Generate examples from the corners, not from the code: each example should exist because a caller could send it, not because the implementation has a branch for it. The TDD skill (SK-05 in [backend-and-api-skills.md](../rules/backend-and-api-skills.md)) applies most cleanly here, exactly because no mocks are needed and failure is unambiguous.

### Q 17: When is test-first the wrong tool?

For throwaway prototypes, exploration of an unknown API, and code whose behavior is not yet stable. Test-first freezes a contract you would immediately rewrite; the honest alternative is to say so.

```text
Wrong for test-first:   spike to see if the partner API allows
                        batch calls; expected to be rewritten
Right for test-first:   the batch endpoint that survives the spike
Honest middle:          "no automated test added because this is a
                         spike; verified by <exact observation>.
                         Contract test scheduled with the real slice."
```

The recorded exception -- reason plus verification -- is the difference between a deliberate skip and a silent one, and [testing.md](../references/testing.md) says exactly that in its "does a test runner exist" preamble. The rule of thumb: if you would flinch at a reviewer deleting your test, it was not test-first, it was test-decorated.

### Q 18: How do I keep tests from pinning implementation details?

Assert outcomes a client could observe, and forbid yourself the shortcuts: no assertions on private fields, no mocking below your own boundary, no ordering assumptions the caller does not make. The test must survive a refactor that changes how, not what.

```typescript
// brittle: asserts HOW
expect(scheduler.queue.length).toBe(1);
expect(mailSpy.mock.calls[0][0].subject).toMatch(/Export/);
// durable: asserts WHAT
await waitFor(() => expect(mailBox()).toContainEqual(
  expect.objectContaining({ to: user.email, kind: "export-done" })
));
```

The review heuristic: delete the implementation and rewrite it differently -- if the test still passes, it tests behavior. The test-doubles example in [annotated-code-examples.md](../examples/annotated-code-examples.md), section 12, is the worked version of this boundary discipline.

### Q 19: How do I use test doubles without mocking the world?

Mock at the boundary you own: fake the network, the clock, and the storage -- not your own classes. Every mock is a hypothesis about a contract; mocking internals asserts your own implementation back at you.

```typescript
const clock = fakeClock.at("2026-03-14T09:00:00Z");  // boundary
const store = memoryStore();                          // boundary
const api = app({ clock, store });                    // real logic, fakes outside
```

Prefer fakes that implement the real interface (memory store over `db.query` mocks), reserve spies for things you cannot fake, and when a mock is unavoidable, assert against the contract -- the payload sent -- not the call count. R-BLD-14 in [build-rule-catalog.md](../rules/build-rule-catalog.md) and the doubles example in [annotated-code-examples.md](../examples/annotated-code-examples.md) both draw this line.

### Q 20: How do I name tests so failures read themselves in CI?

Name the behavior, including the condition and the outcome, so a CI red line needs no code reading. The convention that survives: `it("rejects <actor> when <condition>", ...)` or `charges once when checkout is submitted twice`.

```text
Weak:   test_export_3 / works / handles edge case
Strong: rejects viewer role on POST /export
        preserves draft input when storage returns 503
        keeps one charge when checkout is double-submitted
```

A test name is the first line of the incident report five months later -- write it for the person who was not in the room. When a fix references a test, the name should make the regression obvious without opening the file; that is also what the regression-test checklist in the debug FAQ looks for.

### Q 21: My new test passes immediately. Is that a problem?

Almost always yes: a test that passed before the implementation asserts behavior that already exists, so it guards nothing. Break the path deliberately -- rename the endpoint, invert the condition, return the wrong status -- and watch it fail, or delete it.

```bash
# prove the test can fail: sabotage the behavior
rg -n "status\(403\)" src/export/routes.ts
# temporarily expect(401) or comment the guard, rerun
npm test -- --filter=export   # must go red
```

The rare legitimate case is a characterization test -- pinning existing behavior before a refactor -- and those are labeled as such, because their job is different: they exist to be broken loudly by the refactor, not to define new behavior. Gate B in [implementation-gates.md](../checklists/implementation-gates.md) has the "fails first" item for exactly this check.

### Q 22: How many tests is enough for a slice?

Enough that every acceptance criterion, every state, and every authz role has an owning test -- and no more. Coverage percentage is not the goal; unmapped criteria and untested states are the findings.

```text
Slice: POST /export
[ ] happy path: 200 + shape clients rely on          (criterion 1)
[ ] validation: bad scope -> 422, no partial writes  (criterion 2)
[ ] authz: viewer 403 / editor 200 / other tenant 404 (criterion 3)
[ ] failure: storage down -> 503, no stack in body    (state)
[ ] empty: zero settings -> 200 with empty payload    (state)
[ ] loading/streaming: asserted via integration run   (state)
Six owning tests; no assertion-free coverage padding.
```

If the endpoint is a thin pass-through, one happy-path plus one authz test is sufficient -- proportionality is in [testing.md](../references/testing.md), not in a coverage number. The mapping exercise above is Gate H's "every criterion mapped to evidence", done at test-writing time instead of reporting time.

## 3. Implementation discipline

The smallest change that passes is a discipline, not an instinct. Eleven answers on diff size, error states, user data, dead code, inline versus deferred refactors, principle application, reviewer-friendly code, and logging.

### Q 23: What is the smallest change that passes, really?

The one whose removal makes the test fail again. Everything else -- speculative branches, config options "for later", defensive checks against impossible states -- is scope wearing a disguise.

```diff
-// smallest implementation
+export async function exportSettings(user) {
+  assertRole(user, "editor");
+  return streamOf(await store.settingsFor(user.tenant));
+}
```

Two heuristics keep the change honest: write it so the diff is readable top to bottom in one sitting, and name every file you touched in the evidence block with a one-line reason. If a file's reason is "might need it later", delete it -- YAGNI in [engineering-laws.md](../laws/engineering-laws.md) is the operative law, not a slogan.

### Q 24: How do I keep the diff small when the feature is big?

Slice again, and sequence the slices so each lands green. A big feature is not one diff with a summary; it is a chain of small diffs, each shippable, each revertable.

```text
Big feature: 14 files, 900 lines
Reslice:
  PR-1 migration + model (120 lines, expand only)
  PR-2 service + contract tests (220 lines)
  PR-3 routes + authz tests (150 lines)
  PR-4 UI behind flag (300 lines)
  PR-5 flag enable + cleanup (40 lines)
Each: own gates, own evidence block, own revert path
```

The number that matters is reviewability: a reviewer can hold about 300 changed lines in their head with context. If your slice cannot be reviewed well, it is not small; the split point is almost always between data, logic, and surface.

### Q 25: How do I fix a lint failure at the cause, not the symptom?

Read what the rule protects, then change the code so the rule's concern is genuinely addressed. Disabling the rule is a recorded exception with a reason -- not a habit.

```text
Error:   no-unused-vars: "req" defined but never used
Cause:   handler signature copied from a 3-arg template
Symptom: eslint-disable-next-line
Fix:     drop the unused parameter (framework allows it),
         or underscore-prefix with a comment if required
```

The workflow standard says it directly: run the relevant tests and lint, and fix the cause, not the symptom. A suppressed rule is a time bomb only if nobody wrote down why; the recorded-exception format -- rule, reason, compensating check, owner -- lives in section 10 of [build-rule-catalog.md](../rules/build-rule-catalog.md).

### Q 26: Which states must a change handle beyond the happy path?

Loading, empty, error, permission-denied, and recovery -- all five, because users meet all five. The states are checkable: a reviewer can click each one, and Gate D asks for evidence of each.

```text
Loading:    stream starts, spinner or skeleton, no layout jump
Empty:      zero settings -> empty state with a next action
Error:      storage down -> message + retry, input preserved
Denied:     viewer role -> 403 surface, no partial render
Recovery:   after retry succeeds, state returns to normal
```

The anti-pattern the entry point names -- "the feature works only on the happy path" -- is really five separate unhandled states wearing one name. Write the five rows into the task note before implementing; each row becomes a test or a verification observation.

### Q 27: How do I preserve user input when a request fails?

Keep the local state; show the error; offer the retry. Clearing a form because the network blinked is the fastest way to lose a user's work and their trust, and the entry point names it a standard, not a nicety.

```tsx
async function save() {
  setSaving(true);
  try { await api.put("/settings", draft); }
  catch (e) {
    setError(messageFor(e));          // specific, safe wording
    // no setDraft(initialValues) -- the draft stays
  } finally { setSaving(false); }
}
```

The test from Q 13 asserts exactly this contract: error shown, value preserved. Server-side, the same principle is a transaction rule -- no partial writes on failure, which is the validation row of Pattern B in [testing.md](../references/testing.md).

### Q 28: How do I keep dead code and debug output out of the diff?

Grep your own diff before requesting review: console logs, commented-out blocks, unused branches, and TODOs are all visible to the reviewer and none of them are work product.

```bash
git diff main...HEAD | rg '^\+.*(console\.log|debugger|fixme|hack)'
git diff main...HEAD | rg '^\+\s*//'     # commented-out code
```

The entry point's no-dead-code standard is not aesthetic: debug logs leak payloads, commented-out blocks rot into lies, and unused branches pass tests nobody wrote. Everything flagged by the grep either gets deleted or gets a stated reason in the evidence block -- silence is not a reason.

### Q 29: When do I refactor inline versus defer to its own change?

Inline only when the refactor is load-bearing for the change -- the new code cannot be written cleanly otherwise. Everything else is its own PR, because mixing behavior and structure makes review ambiguous and rollback impossible.

```text
Inline (rare):   the new test needs an interface the current
                 shape cannot express -> extract before adding
Own PR (usual):  rename churn, method moves, dependency tidy
Rule:            behavior PRs reference refactors; refactor PRs
                 change zero behavior, proven by green tests
```

Gate E in [implementation-gates.md](../checklists/implementation-gates.md) is the refactor gate, and its first item is "tests were green before and after". The anti-pattern table in the entry point calls the mixed change out by name: review and rollback become difficult, which is the whole cost in one phrase.

### Q 30: How do I apply SOLID and DRY without over-engineering a slice?

Apply the principles to problems the slice actually has. A second implementation case justifies a seam; a hypothetical one does not. The laws file states the timing for each -- extension points arrive after the second case, not before the first.

```text
DRY trap:  three similar-but-distinct handlers unified into
           one generic one with flags everywhere
DRY hold:  two identical error-mapping blocks -> one function
SOLID hold: one implementation behind an interface "for later"
SOLID use:  payment provider abstraction when the second
            provider is on the roadmap and the seam is natural
```

The tension map at the end of [engineering-laws.md](../laws/engineering-laws.md) exists because these principles pull against each other -- DRY against flexibility, KISS against extension. When two laws disagree on a slice, the smaller change wins; when the winner is unclear, the reviewer decides with the slice boundary as the tiebreaker.

### Q 31: How do I write code a reviewer can follow?

Order the diff to tell the story: tests first (the contract), then the interface, then the implementation, then the wiring. Name things for the domain, not the mechanism, and keep one idea per commit.

```bash
git log --oneline main..HEAD
# test: settings export contract
# feat: ExportService with role check
# feat: route /export wired to service
# chg:  flag export-v2 added
```

A reviewer reading your commit list should understand the change before opening a single file; a reviewer reading a "stuff" commit needs the whole diff at once. The annotated examples in [annotated-code-examples.md](../examples/annotated-code-examples.md) are written as GOOD-vs-BAD pairs precisely so reviewers can name what they are seeing instead of re-deriving it.

### Q 32: How do I log inside a change without leaking or spamming?

Log at boundaries with structured fields, never payloads, and at the level the condition deserves: error means someone should look, warn means review, info means business events, debug means investigation support.

```javascript
log.info("settings.export.done", {
  tenant: user.tenant, bytes, durationMs,      // fine: dimensions
});
log.warn("settings.export.retry", { tenant, attempt: 2 });
// never: log.info("export", { draft })       // payload leak
```

The logging example in [annotated-code-examples.md](../examples/annotated-code-examples.md), section 10, is the worked version, and the security gate in `collestro-secure` will flag payload logging before review does. The debug-FAQ's log-level answers (its Q 69-70) cover the investigation side; this answer is the authoring side.

### Q 33: What do I do when the implementation reveals a defect in existing code?

If the defect blocks the slice's own gates, fix it in its own commit with its own test -- and name it in the evidence block. If it does not block, file it with a failing test attached and keep the slice revertable.

```text
Blocked by:    existing filter drops archived settings, the AC
               needs them -> fix now (own commit + own test)
Not blocking:  unrelated CSV encoding bug nearby
               -> filed USER-889 with failing test, slice proceeds
Evidence:      both moves recorded in the delivery note
```

The routing rule keeps diffs honest: a defect fix is a behavior change and must stay revertable on its own. If the "defect" turns out to be intended behavior with dependent callers, it is not a defect -- it is Q 9's contradiction, and the decision goes back to the criteria owner.

## 4. Verification

A change is not verified until it has been exercised in the real environment. Eleven answers on the minimum pass, boundaries, silent errors, evidence, and the verification of database, config, flag, and load-shaped changes.

### Q 34: What is the minimum real-environment verification for a slice?

Run the application, perform the action, look at the result, and inspect the logs. A unit suite is evidence about logic, not about the feature; the minimum pass is what converts one into the other.

```bash
npm run dev &
curl -s -X POST localhost:3000/export -H "$(authz editor)" -o /tmp/out.json
jq 'keys' /tmp/out.json                       # the observable result
rg "settings.export" logs/dev.log | tail -3   # no silent errors
```

Four observations, each with output: the action performed, the result correct, the logs clean, and the failure path exercised (stop the storage, retry, watch recovery). Gate D in [implementation-gates.md](../checklists/implementation-gates.md) is this list, printable and markable.

### Q 35: How do I exercise the change locally, end to end?

Use the compose file or the runbook the repo defines, with seeded data that matches the slice's shape. If the slice cannot be exercised locally -- it needs a partner or real scale -- the delivery note must say what was exercised where, which is the honest form of this answer.

```bash
docker compose -f docker-compose.dev.yml up -d
./scripts/seed.sh --scenario=multi-tenant   # shape, not size
# then click the path: list -> edit -> export -> error path
```

End-to-end means through the UI or the public API, not through a test double of your own layer. The checklists' phrase for it is "the application was run and the change exercised" -- a checkbox that is empty for integration-shaped slices should stop the slice from being declared done, not be checked optimistically.

### Q 36: Which boundaries do I test beyond the happy path?

The entry point names the boundaries: slow network, empty data, missing permission, and failed request. Each boundary is a question with an expected answer; a boundary without an expected answer is an unhandled state from Q 26.

```text
Slow:     throttle to 3G -> loading state visible, no timeout storm
Empty:    no settings -> empty state, next action shown
Denied:   viewer token -> 403 surface, no partial render
Failed:   kill storage mid-request -> error + retry, draft kept
Recovery: restart storage -> retry succeeds, state normal
```

Boundaries are where the "works on my machine" failures are born, because they need the environment to misbehave on purpose. The verification band rules (R-BLD-31 to R-BLD-40 in [build-rule-catalog.md](../rules/build-rule-catalog.md)) require the boundary list in the evidence block, not just the happy path's screenshot.

### Q 37: How do I inspect logs, console, and network for silent errors?

Silent errors are the ones that do not reach the screen: 4xx/5xx in the network tab, unhandled promise rejections in the console, warn-level lines in the server log. Look at all three surfaces after the happy path and again after the failure path.

```bash
rg "WARN|ERROR" logs/dev.log | tail -10
# browser console: filter to errors and unhandled rejections
# network tab: any red? any request that returned 200 with an
# error-shaped body?
```

The 200-with-error-body case is the classic silent error: the transport succeeded, the contract failed, and nothing on screen changed. When you find one, it is a defect in the change or in the layer below it -- fix at the cause per Q 33, and add the contract test that would have caught it.

### Q 38: What belongs in the evidence block?

Five parts, in order: what was verified with output, what was not verified with reasons, files accounted for, risks named, and every acceptance criterion mapped to its evidence. It is the shared ending of all nine workflows in [implementation-workflows.md](../workflows/implementation-workflows.md), section 11.

```text
VERIFIED:
  - contract tests (6) green: output pasted in CI run 88412
  - manual run in dev: export produced valid JSON (attached)
NOT VERIFIED:
  - real partner storage (staging stub used); reason: no creds
  - load beyond 10 concurrent: no perf environment in this repo
FILES: src/export/* (3), tests/export/* (3), flag config (1)
RISKS: flag default off; rollback = flag off + revert PR-4
CRITERIA MAP: AC-1 -> contract test; AC-2 -> manual run; AC-3 -> authz tests
```

The terse variant for small changes is section 18 of the workflows file. The block is not paperwork: it is what the reviewer checks first, and what the on-call reads at 3 a.m. two months later.

### Q 39: How do I verify a database change?

Apply migrations to an empty database in order, run the round-trip and idempotency tests, rehearse the backfill on prod-shaped data, and rehearse the rollback. A migration verified only "against my dev database" has never been verified.

```bash
psql "$TEST_DB" -c "drop schema public cascade; create schema public;"
for f in migrations/*.sql; do psql "$TEST_DB" -f "$f" || exit 1; done
psql "$TEST_DB" -f migrations/0042.sql   # second time: idempotent
./scripts/backfill --dry-run             # plan, row counts, timing
```

The expand-contract rehearsal matters most: prove old code runs against the new schema for one release before the contract half ships. The database readiness controls in [data-and-database-readiness-part-01.md](../checklists/data-and-database-readiness-part-01.md) through [part 03](../checklists/data-and-database-readiness-part-03.md) define the gates this verification satisfies.

### Q 40: How do I verify a config change before it reaches staging?

Diff the effective config, validate it at startup with a dry run, and stage it behind a flag or a canary first. Config changes bypass tests entirely, which is why their verification is procedural rather than automated.

```bash
diff <(app --print-config --env=staging | jq -S .) \
     <(app --print-config --env=prod | jq -S .)
# startup validation must pass with the new value before deploy
app --validate-only --env=staging && echo OK
```

The config-change workflow (section 5 of [implementation-workflows.md](../workflows/implementation-workflows.md)) and Gate G in [implementation-gates.md](../checklists/implementation-gates.md) carry the checklist; the two questions every config change must answer are "what reads this value" and "what is the rollback command", both answered before merge, not after.

### Q 41: How do I do a five-minute accessibility pass on a UI slice?

Keyboard first, then names, then contrast. The pass catches the defects that dominate real audits, and testing-library's role/name queries make half of it automatic at test-writing time.

```text
1. Tab through the flow: focus visible, order sensible,
   nothing keyboard-trapped
2. Icon-only controls have accessible names (role + name)
3. Labels associated with inputs (label[for] or aria)
4. Error states announced (role=alert or live region)
5. Contrast: text 4.5:1, large text 3:1 (sample the theme)
```

The five-minute pass is not an audit; it is a floor. The web skill's gate checklist at [../../collestro-web/checklists/web-gate-checklists.md](../../collestro-web/checklists/web-gate-checklists.md) carries the full accessibility items when the slice is UI-heavy.

### Q 42: How do I verify a feature-flagged change before enabling it?

Verify the off path (identical to today), the on path (the new behavior), the mixed path (some requests on, some off), and the kill path (flag off mid-request-life). The flag is a fourth dimension of state, and the mixed path is where surprises live.

```text
off:   flag absent/false -> old behavior, byte-identical logs
on:    flag true -> new behavior, new metrics present
mixed: 50/50 split -> no error-rate delta between cohorts
kill:  flag off while a request is in flight -> no orphan state
```

The flag workflow (section 7 of [implementation-workflows.md](../workflows/implementation-workflows.md)) requires the cohort comparison before ramp-up; the debug FAQ's Q 59 shows the same split used during an investigation. A flag without a kill path rehearsed in staging is not a flag, it is a one-way door.

### Q 43: How do I verify under light load without a perf lab?

Two concurrent clients and one honest comparison: the same load against the old and the new build, watching the metrics that matter for the slice. Most load-shaped defects -- pool exhaustion, unbounded fan-out, N+1 -- show at two clients.

```bash
hey -n 200 -c 2 -t 30 http://localhost:3000/export | tail -5
# compare against the pre-change build on the same machine
rg "db.pool.in_use|db.query.count" metrics.log | tail -10
```

If two clients show a query count that scales with item count, that is the N+1 signature, and the fix example in [annotated-code-examples.md](../examples/annotated-code-examples.md), section 5, is the worked correction. Anything beyond this belongs in a planned load test, not in a slice's verification.

### Q 44: What counts as "not verified" and how do I record it?

Anything a reasonable reviewer would assume you checked but you did not. Record it as a list with reasons -- the honest form, not a confession -- because the alternative is the reviewer discovering it in staging.

```text
NOT VERIFIED:
  - iOS Safari rendering (no device today; manual test ticketed
    USER-890 before flag ramp)
  - rollback rehearsal (compose file changed; command written
    but not executed -- will run in staging deploy)
  - other tenants' flag interactions (only tenant acme seeded)
```

The reporting rules (R-BLD-55 to R-BLD-60 in [build-rule-catalog.md](../rules/build-rule-catalog.md)) make the not-verified list mandatory, and the gates' marking rule treats an unmarked item as a finding, not an escape. Honest gaps are cheap; discovered gaps are incidents.

## 5. Refactoring

Refactor only with green tests, separate from behavior, one structural move at a time. Nine answers on when to refactor at all, the safety net, the no-test case, the churn decision, and stopping.

### Q 45: When is refactoring justified inside a slice?

When the new behavior cannot be added cleanly otherwise: the seam is missing, the name lies, or the duplication forces the bug you are fixing. Refactoring justified by taste alone waits for its own PR.

```text
Justified now:   the export service has no interface, and the
                 flag needs a second implementation to exist
Justified later: method is 80 lines but the change touches
                 three of them -- extract nothing this PR
Test:            "will the review of THIS change be honest if
                 the refactor rides along?" If no, defer.
```

Gate E in [implementation-gates.md](../checklists/implementation-gates.md) marks the decision, and the refactoring band of [build-rule-catalog.md](../rules/build-rule-catalog.md) (R-BLD-41 to R-BLD-48) carries the normative wording. The one-line rule: refactoring serves the slice, never the reverse.

### Q 46: How do I keep refactors separate from behavior changes?

Separate commits, separate PRs where possible, and a mechanical proof of separation: the refactor PR changes zero behavior, demonstrated by the same tests passing unchanged.

```bash
# the refactor commit must not touch tests
git diff main..refactor --stat -- tests/   # expect: empty
npm test                                    # green, unchanged suite
# behavior PR references the refactor; never the reverse
```

The entry point's anti-pattern row says mixing them makes review and rollback difficult; the mechanical check above is how a reviewer verifies the claim in seconds. If a test must change during a refactor, the refactor was not behavior-neutral -- rename the PR honestly.

### Q 47: How do I refactor with green tests as the only safety net?

Never refactor against red: fix or quarantine the failing test first, with an owner. Then work in small commits, running the suite after each structural move, so the blast radius of any red is one commit.

```bash
npm test                                    # must be green first
git commit -m "refactor: extract RateCalculator (no behavior)"
npm test                                    # after each move
git commit -m "refactor: inline duplicate mapping in two callers"
```

The suite is the contract that makes refactoring cheap; a refactor without it is a rewrite with better grammar. Where coverage is thin, Q 49's characterization tests come first -- the green suite is the entry condition, and section 5 of [implementation-workflows.md](../workflows/implementation-workflows.md) applies to config-shaped refactors.

### Q 48: What does "one structural change at a time" mean concretely?

One kind of move per commit: extract this function, move this module, rename this concept -- not three at once. The discipline is what makes a red suite attributable to the last move instead of the last three.

```text
Commit 1: extract InvoiceTaxCalculator (pure move + delegation)
Commit 2: rename Price -> Money across the module
Commit 3: move persistence out of the calculator
Each commit: suite green; a red names its own commit
```

If two moves must land together because the intermediate state does not compile, that is one move with a bigger diff -- say so in the commit message. The refactoring rules (R-BLD-41 to R-BLD-48) phrase this as one structural change per step with tests between; this answer is what it looks like in a terminal.

### Q 49: How do I refactor code that has no tests?

Write characterization tests first: pin what the code currently does, warts included, then refactor against them. Without them, every refactor is a coin flip on behavior you did not know existed.

```typescript
// characterization: pins CURRENT behavior, warts included
it("returns 0 for negative quantities (existing quirk)", () => {
  expect(total([{ qty: -2, price: 100 }])).toBe(0);
});
```

Cover the entry points and the corners before moving anything, label the tests as characterization so nobody mistakes them for a spec, and expect some to break during the refactor -- each break is either the refactor fixing an accidental behavior (stop, decide, separate PR) or your move being wrong. The debugging FAQ's Q 45 shares the standard: a test worth keeping fails for the right reason.

### Q 50: How do I decide a refactor is not worth the churn?

Ask what it reduces -- complexity, duplication, or risk. If the honest answer is "uniformity", the churn is negative: review cost, rebase cost, and blame archaeology all rise, and the next rebase will eat the diff anyway.

```text
Worth it:  the 40-line function hides a real second concept,
           and the slice needs it
Not worth: 30-line function is linear, tested at the API
           layer, and has one caller
Decision note: one line in the delivery note ("extracted X;
               declined Y because single-caller and linear")
```

The laws file's KISS entry carries the edge case: simplicity is measured by the reader, not by the line count. The reviewer can veto with the same test -- "what does this reduce?" -- and the absence of an answer is the veto.

### Q 51: How do I spot a refactor that changed behavior by accident?

Diff the observable surfaces: API responses, log lines, error messages, ordering, and defaults. Behavior hides in these strings more often than in types, and a refactor that "only moved code" loves to reorder them.

```bash
git diff main..refactor -- src/ | rg '^[-+].*(message|status|default|sort|order)'
# snapshot the outputs before and after, then diff them
./scripts/capture-outputs.sh > before.txt
# ... refactor ...
./scripts/capture-outputs.sh > after.txt && diff before.txt after.txt
```

Characterization tests catch most of this; the capture diff catches what the tests never pinned -- log wording and default ordering especially. Any diff that is not explained by the refactor's stated intent is a finding: stop, decide whether the change is wanted, and split it into its own behavior PR if it is.

### Q 52: How do I get a large refactor reviewed at all?

Review it in the same units you built it: design first, then commit-by-commit, then a behavior-diff proof. A 40-commit refactor reviewed as one diff will be approved with a prayer or rejected with a shrug.

```text
1. design note: the moves, the order, the risk, one page
2. first commit reviewed carefully -- it sets the pattern
3. mid-review: reviewer samples 3 commits + the capture diff
4. closing proof: tests unchanged, outputs identical (Q 51)
```

The reviewer's five-minute gate check in [implementation-gates.md](../checklists/implementation-gates.md) (Appendix K) is the entry ticket: gates marked, evidence attached. For genuinely mechanical refactors (codemods, renames), the design note plus the mechanical proof can replace per-commit review -- state that in the note, do not assume it.

### Q 53: When is the right moment to stop refactoring?

When the next move no longer reduces complexity, duplication, or risk -- or when the suite goes red and the cause is structural ambition rather than real coupling. The refactor ends; the slice ships; the next refactor files its own PR.

```text
Stop signals:
  - you are renaming to make a diff "feel" cleaner
  - the suite is red and the fix is another refactor
  - the risk table in your head has grown, not shrunk
Ship signal: behavior PR merges with its evidence block;
             refactor PRs follow on their own schedule
```

The point of the gates, as [implementation-gates.md](../checklists/implementation-gates.md) puts it, is not decoration but checkable discipline -- and "stop" is a checkable state: the next move fails the reduces-something test.

## 6. Dependencies

Every dependency change is a behavior change you did not write. Nine answers on upgrading, evaluating, transitive breakage, versioning policy, lockfiles, advisories, replacement, and when to fork.

### Q 54: How do I upgrade a dependency safely?

Upgrade one dependency per slice, read the changelog between your version and the target, run the suite plus a real-environment pass, and keep the old version one command away. The upgrade workflow is section 4 of [implementation-workflows.md](../workflows/implementation-workflows.md).

```bash
npm outdated                         # what is behind, and by how much
npm install orm@7 --save-exact       # one dep per slice
npm test && npm run lint             # suite is the first gate
git checkout HEAD~1 -- package-lock.json   # one-command revert
```

Major upgrades get the full verification pass of Gate D plus the flag workflow when the dependency is load-bearing: an ORM upgrade is a behavior change in every query, which is exactly what case 04 in the debug skill's case studies documents. Patch bumps in a monorepo still get their own slice -- the slice boundary is the dependency, not the line count.

### Q 55: How do I evaluate a new dependency before adding it?

Five questions in five minutes: is it maintained, what does it pull in, what is its license, what is its real footprint, and what is the exit cost. A dependency is a long-term tenant; evaluate like a landlord.

```bash
npm view left-pad time.modified dependencies license
npm install --dry-run left-pad       # what actually gets added
```

```text
Verdict template (paste into the PR):
  maintained: last release 2026-02; issues answered
  footprint:  3 deps, 41 KB gzipped
  license:    MIT
  exit cost:  2 call sites, interface thin -> replaceable
  adopt:      yes, exact-pinned, owner named
```

The research sources for testing and linting tools live in [testing-and-linting-repos.md](../sources/testing-and-linting-repos.md) and for data stores in [data-and-docs-repos.md](../sources/data-and-docs-repos.md) -- consult them before evaluating from scratch, because someone may have already done the homework.

### Q 56: How do I handle a transitive dependency breakage?

Pin the transitive to the last known good in your own lockfile, add a resolution with a comment, and open or track the upstream issue. The breakage is not yours to fix, but the build is yours to keep green.

```json
"overrides": {
  "left-pad": "1.3.0"
}
```

```text
Build broke overnight with no local change:
  npm ls left-pad          # who pulled it in
  npm view left-pad time   # published 3 hours ago
  pin to 1.3.0, note upstream issue #812 in the override
  comment, file the tracking ticket with owner
```

The overnight-no-local-change signature is diagnostic: nothing in your diff, everything in the registry. The verification rules still apply -- the pinned build runs the suite before merge -- and the override gets removed when upstream fixes it, not "eventually".

### Q 57: When do I pin versions and when do I use ranges?

Applications pin (the lockfile is the truth; builds must be reproducible); libraries use ranges (you are a guest in someone else's dependency tree). The repo has one policy, stated in one file, and every change follows it.

```text
App:    exact or lockfile-pinned; npm ci / pip sync in CI
Lib:    caret ranges, tested against a supported matrix
Rule:   no "latest", no floating major versions anywhere
Review: a lockfile change must be explainable line by line
```

The reproducibility argument is CI's: a build that cannot be reproduced cannot be bisected, which breaks the debugging workflow too. Where the two worlds meet -- a library in a monorepo -- the application policy wins for deployables and the library policy wins for published packages, written down rather than remembered.

### Q 58: How do I keep a lockfile change reviewable?

Regenerate deliberately, never incidentally: one command, one reason, and a diff you can read. A 4,000-line lockfile change that rides along with a feature PR hides dependency swaps inside noise.

```bash
# intentional regeneration, own commit
npm install --package-lock-only
git diff --stat package-lock.json    # expect the expected
rg '^[-+].*"version"' package-lock.json | head -20
```

If the lockfile diff shows packages you did not intend to touch, resolve them before merge -- the reviewer should find exactly the story the PR tells. The dependency gate (Gate F in [implementation-gates.md](../checklists/implementation-gates.md)) has a worked example of a filled Gate F showing what evidence a lockfile change carries.

### Q 59: How do I respond to a security advisory on a dependency?

Triage same day: is the vulnerable code reachable from your usage? Then patch within the window your severity policy sets, verify the upgrade does not change behavior, and record the advisory in the slice's evidence.

```bash
npm audit --production | head -20
rg "axios" src/ --files-with-matches   # do we call the vulnerable path?
npm install axios@1.7.4 --save-exact && npm test
```

```text
Reachable:   yes (SSRF via baseURL override) -> today
Unreachable: vulnerable function unused -> patch this sprint,
             note "unreachable, usage checked" in the evidence
Verify:      suite + one manual run on the affected path
```

The security gate lives in `collestro-secure` -- [../../collestro-secure.md](../../collestro-secure/SKILL.md) -- and its dependency controls define the windows; the build skill's contribution is the reachability check and the behavior verification, which is what turns an advisory into a calm Tuesday instead of a fire drill.

### Q 60: How do I replace a dependency in small slices?

Introduce the replacement behind an interface, run both implementations in parallel where it is cheap, switch call sites one slice at a time, and remove the old dependency when the last caller is gone. Replacement is an expand-contract migration for code.

```text
Slice 1: define PaymentPort interface; old gateway implements it
Slice 2: new gateway implements the port; contract tests shared
Slice 3: switch call sites to the port (no behavior change)
Slice 4: remove old gateway + its dependency; lockfile shrinks
```

The shared contract tests are the hinge: both implementations must pass the same suite, which makes the switch a configuration change instead of a behavior change. The exit cost you estimated in Q 55 was a promise; this schedule is how it gets paid.

### Q 61: How do I verify an upgrade did not change behavior?

Run the same inputs through both versions and diff the outputs: a capture harness over real request samples beats reading changelogs and hoping. Where outputs legitimately changed, the changelog explains them -- and the unexplained diff is the finding.

```bash
./scripts/capture-outputs.sh --with=v6 > v6.txt
npm install orm@7
./scripts/capture-outputs.sh --with=v7 > v7.txt
diff v6.txt v7.txt | head -40
```

Changelog reading is the complement, not the substitute: the diff finds what changed, the changelog says whether it was intended. Case 04 in [../../collestro-debug/examples/rca-case-studies.md](../../collestro-debug/examples/rca-case-studies.md) is a checkout regression after a major ORM upgrade -- exactly the class this capture diff catches before staging does.

### Q 62: When should I fork or vendor instead of upgrading?

When you need behavior the upstream will not take, and the maintenance cost is understood and owned. Forking is a decision about who maintains a library forever; make it in writing, with an exit plan, not in a hurry at 6 p.m. on a Friday.

```text
Fork justified:  security fix needed now, upstream unreachable,
                 patch is 4 lines, you own the patch file
Vendor justified: spec-adjacent code you will heavily modify,
                  with the source pinned and the license kept
Not justified:   "the new version changed something" -- pin the
                 old version instead and file the issue
```

The fork record names the upstream commit, the patch set, the rebase cadence, and the owner -- a fork without a record is a dependency you forgot you have. Most "fork now" urges are answered by the pin from Q 56 plus a tracking ticket; reach for the fork when the pin cannot hold.

## 7. Configuration

Configuration is behavior the code does not contain. Seven answers on adding values, secrets, environments, startup validation, documentation, rollback, and cross-environment drift.

### Q 63: How do I add a new config value safely?

Decide its type, default, owner, and validation before it exists; add it to every environment in the same slice; and make the missing value fail loudly at startup rather than silently at request time.

```yaml
# config schema entry, alongside the value
exportMaxBytes:
  type: int
  default: 10485760
  env: EXPORT_MAX_BYTES
  owner: platform
  validates: "> 1024 && <= 104857600"
```

The config-change workflow (section 5 of [implementation-workflows.md](../workflows/implementation-workflows.md)) and Gate G in [implementation-gates.md](../checklists/implementation-gates.md) carry the checklist, and the questions it forces -- who reads this, what is the rollback -- are the same two from Q 40. A value with no owner is a future incident with no responder.

### Q 64: How do I keep secrets out of config files and diffs?

Secrets live in a secret manager referenced by name; config files hold the reference and never the value. The scan for leaked secrets runs on the diff before it runs on the world.

```bash
git diff main...HEAD | rg -i '(api[_-]?key|secret|password|token)\s*[:=]'
# hit? stop: rotate the secret, scrub history if it was pushed,
# then reference it by name instead
config:
  storageKey: ${SECRET_STORAGE_KEY}    # reference, not value
```

The secrets-handling example in [annotated-code-examples.md](../examples/annotated-code-examples.md), section 9, is the worked pattern, and the security gate in [../../collestro-secure.md](../../collestro-secure/SKILL.md) owns the scanning controls. The one-command memory: a secret pasted into a diff is a secret that must be rotated today, regardless of whether the merge was blocked.

### Q 65: How do I handle environment-specific values?

Values that differ per environment live in per-environment config; values that never differ live in code. The test for the boundary: if changing it per environment would be a bug, it is code, not config.

```text
Config (differs by env):  db url, pool size, feature defaults
Code (must not differ):   retry backoff shape, authz rules,
                          rounding, error mapping
Drift smell:              "prod has different rounding" -- that
                          value moved from code to config in error
```

The environment-diff technique from the debug FAQ (Q 15) applies at authoring time: before merge, print the effective config for staging and production and diff it, so the drift is a reviewed line instead of a discovered incident.

### Q 66: How do I validate config at startup instead of at failure time?

Parse and validate every value against its schema at boot, and refuse to start on failure. A bad config that starts is an incident scheduled for the first request; a bad config that refuses to boot is a five-minute rollback.

```javascript
const cfg = schema.parse(process.env);
// schema.parse throws on missing/invalid with the field named:
// "EXPORT_MAX_BYTES must be <= 104857600, got 999999999"
```

```bash
app --validate-only --env=staging   # CI runs this per environment
```

The validation error naming the field and the received value is what makes startup failures debuggable from a log line. The gate check for this lives in Gate G, and the same pattern extends to feature defaults: unknown flags fail at boot, not at click time.

### Q 67: How do I document a config value for the next engineer?

Document in the schema, next to the value: what it does, who owns it, its bounds, and its rollback. A README paragraph and a schema field drift apart; a single source next to the value cannot.

```yaml
sessionsTtl:
  type: duration
  default: 30m
  owner: identity
  doc: >-
    Idle lifetime of a dashboard session. Lower than 15m breaks
    the long report render (USER-402); raise only with identity.
  rollback: set back to 30m, no restart needed
```

The config-change gate requires owner and rollback; the doc field carries the rest. When a value's documentation and its behavior disagree, that is a bug in the config slice -- the schema is the contract, and Q 66's startup validation enforces it.

### Q 68: How do I roll back a bad config change?

Roll back the value first -- config rollback is faster and safer than code rollback -- verify with the same check that detected the problem, and then decide whether the code needs a guard. The rollback command is written before the change ships, not improvised after.

```bash
# the pre-written command, from the evidence block:
kubectl -n prod set env deploy/app EXPORT_MAX_BYTES=10485760
kubectl -n prod rollout status deploy/app
curl -s localhost:3000/healthz | jq .config.exportMaxBytes
```

If rollback needs a restart, rehearse the restart in staging first -- an unrehearsed restart during an incident is how config incidents become availability incidents. After the value is restored, file the guard: startup validation that would have rejected the bad value (Q 66), so the class closes.

### Q 69: How do I debug a config value that differs between environments?

Print the effective config in both environments and diff -- the same pairwise discipline as any environment comparison, but against the rendered result, not the raw files, because includes, defaults, and templating are where values hide.

```bash
diff <(app --print-config --env=staging | jq -S .) \
     <(app --print-config --env=prod | jq -S .) | head -30
# then trace one key back through its sources
app --explain sessionsTtl --env=prod
```

The usual mechanisms behind "it differs": a default that only fires when the key is absent, an include file that shadows a later value, and a templated expression that renders differently under prod's variables. Each is found by the diff, confirmed by the explain, and fixed by making the effective value visible in the health endpoint so the next drift is observable, not mysterious.

## 8. Reporting

Honest reporting is the delivery: what was verified, what was not, and what remains. Five answers on the PR description, the not-verified list, escalation, handover, and the risk summary.

### Q 70: What does honest reporting look like in a PR description?

Three blocks: what changed and why in two sentences, what was verified with output, and what was not verified with reasons. The description a reviewer trusts is the one whose claims each map to an artifact they can check.

```text
What:   adds POST /export (USER-884), flag-gated as export-v2
Verified:
  - 6 contract tests green (CI run 88412)
  - manual run in dev: JSON downloaded, logs clean
Not verified:
  - partner storage (stub used, no creds) -- before ramp
  - rollback rehearsal -- command written, runs in staging
Criteria map: AC-1 -> tests; AC-2 -> manual run; AC-3 -> authz
```

The reporting rules (R-BLD-55 to R-BLD-60 in [build-rule-catalog.md](../rules/build-rule-catalog.md)) define the mandatory shape, and Gate H marks it. The description is also the merge record's raw material -- what you write here is what the archaeologist reads later.

### Q 71: How do I report what was not verified?

As a list with reasons, in the PR, where the reviewer is looking. The failure mode to avoid is the silent gap: the reviewer assumes the device pass happened because nothing says it did not.

```text
NOT VERIFIED
- iOS Safari: no device in this session; ticketed USER-890,
  must close before flag ramp (owner: me)
- Load beyond 2 concurrent clients: no perf environment here;
  risk accepted, flagged in the evidence block
- Rollback rehearsal: command written (see below), runs at
  staging deploy; not executed on this laptop
```

An unverified item with an owner and a gate ("before ramp") is a plan; the same item with no owner is a landmine. The gates' marking rule treats an unmarked item as a finding, and this list is where the finding becomes visible early instead of late.

### Q 72: How do I escalate a blocker without burying it?

State the blocker in the first line of the ticket and the PR, with what you need and from whom -- then keep building the parts that are not blocked. Buried blockers are how a three-day slip becomes a three-week discovery.

```text
BLOCKED: waiting on partner sandbox creds (asked @ops 03-14,
         ticket OPS-221). Building behind the flag meanwhile;
         everything except live-path verification is done.
```

The escalation names the ask, the asker, and the date -- and the work continues in the space the blocker leaves open, which is what the flag workflow is for. A blocker is not an excuse to stop; it is a boundary that moves the not-verified list.

### Q 73: What goes in a handover note when I stop mid-slice?

Where the slice stands, what is proven, what is open, and the very next step -- in five lines, in the ticket. The reader must be able to continue without reading your terminal history or your mind.

```text
Where:   USER-884 slice 3 (UI) -- form done, save path failing
Proven:  contract tests green on slice 2 (merged PR-881)
Open:    save returns 502 in dev; suspect storage stub config
Next:    reproduce with curl against the stub, check stub logs
Files:   branch feat/user-884-export, commits 1-4, none pushed
```

The debugging FAQ's Q 19 and Q 79 carry the same format for investigation handoffs; the build version adds the branch state, because a half-slice's unpushed commits are invisible to everyone else. Hand over while the note is still five lines -- after two more days it becomes a short story nobody reads.

### Q 74: How do I summarize risks for the reviewer in one block?

Name each risk with its blast radius and its tripwire: what goes wrong, who feels it, and what detects it. A risk block that says "none" is a red flag in itself, because every change has at least the rollout.

```text
RISKS
1. Flag default off; blast radius = 0 until ramp.
2. Migration expands only; rollback = drop column (rehearsed).
3. Export streams unbounded for huge tenants -> tripwire:
   alert export.duration.p99 > 30s (added with this PR).
```

Every risk row has the same three fields, which makes the block scannable in ten seconds and comparable across PRs. The reviewer's five-minute gate check in [implementation-gates.md](../checklists/implementation-gates.md) reads this block first; a reviewer who trusts the risk block reads the diff faster and better.

## 9. Troubleshooting

The stalls: no runner, green tests with a broken feature, conflicts mid-slice, AI-generated bulk, legacy code, flaky builds, drift. Sixteen answers, each a short playbook with the first command and the decision.

### Q 75: The repo has no test runner. Do I add one?

Yes, if the slice has stable behavior worth protecting -- and the runner is part of the slice: smallest standard runner for the language, one config file, one test file, no coverage tooling yet.

```bash
# JavaScript: Vitest, one config, one test
npm i -D vitest && npx vitest init
# Python: pytest needs no config to start
pip install pytest && pytest tests/test_export.py
```

If the change is a throwaway or a one-liner with an obvious diff, the recorded exception wins instead: "no automated test added because <reason>; verified by <exact command or observation>". [testing.md](../references/testing.md) opens with exactly this decision, and a second runner for convenience -- because you like yours better -- is the one wrong answer here.

### Q 76: Tests pass but the feature is broken. What went wrong?

The tests and the feature are verifying different layers: unit tests green on logic, integration seam broken, or the environment differs, or the tested contract is not the shipped one. Find which layer the tests never touched.

```bash
# what do the tests actually cover?
rg -n "describe\(" tests/ | rg -i "export"   # unit vs contract?
npm run dev &                                  # run the real app
curl -s -X POST localhost:3000/export -H "$(authz editor)" -o /dev/null -w '%{http_code}\n'
rg "ERROR" logs/dev.log | tail -5
```

```text
Common seams the unit suite skips:
  wiring: route registered but flag defaults off
  config: prod value not in the test environment
  data:   seed differs from the shape the UI sends
  order:  migration applied in tests, not in dev db
```

The fix is a test at the seam where the break lives -- a contract test, a compose-based integration run -- so the next regression is red in CI instead of red in staging. This is the entry point's standard made concrete: a unit test is not proof that the feature works.

### Q 77: CI is green but staging is broken. Where do I look?

Look for what CI does not run: migrations against real data, config values, integration credentials, scale, and the deploy itself. CI proves the code compiles and the tests pass; staging adds the environment.

```bash
# 1. did staging actually get this build?
kubectl -n staging get deploy app -o jsonpath='{.spec.template.spec.containers[0].image}'
# 2. what differs from CI's world?
diff <(app --print-config --env=ci | jq -S .) \
     <(app --print-config --env=staging | jq -S .)
# 3. migrations applied?
kubectl -n staging logs job/migrate --tail=20
```

```text
Usual suspects, ranked:
  migration not applied or applied out of order
  config value present in CI, absent in staging
  integration stub used in tests, real partner in staging
  build cached: image is older than the merge
```

If the same break would have been caught by a compose-based integration run, that run is the process fix this incident donates. The debug FAQ's Q 58 is the same hunt one environment up, between staging and production.

### Q 78: Merge conflicts hit mid-slice. How do I resolve without losing the slice?

Rebase onto the new base one commit at a time, keeping the slice's commits intact, and re-run the slice's tests after each resolution -- not once at the end.

```bash
git fetch origin && git rebase origin/main
# conflict in commit 2 of 5: resolve, then
npm test -- --filter=export     # slice's own tests only
git rebase --continue
# repeat per commit; abort cleanly if it goes sideways:
git rebase --abort
```

```text
Resolution rules:
  - keep BOTH behaviors only if the AC requires it; otherwise
    the incoming change wins and the slice adapts
  - a semantic conflict (both sides compile, behavior breaks)
    is caught by the per-commit test run, not by the compiler
  - if the other change replaces the feature you were building,
    stop and re-scope the slice before rebasing further
```

The per-commit test run is the part teams skip and regret: a semantic conflict discovered at commit 5 means four unverified resolutions stacked underneath it. If the rebase grows past an hour, park the slice with Q 73's note and take the conflict to the other author -- two people, one screen, fifteen minutes.

### Q 79: AI-generated code is piling up review burden. How do I reduce it?

Treat generated code as a diff, not a decision: same slice rules, same gates, and the author -- human -- owns every line. The burden shrinks when the input shrinks: smaller prompts, one slice per generation, tests in the prompt.

```text
Reduction levers, in order:
1. one slice per generation: paste Gate A's three sentences
   (outcome, proof, states) into the prompt, not the ticket
2. demand the failing test first in the generated output,
   and verify it fails (Q 11) before reading the rest
3. run the mechanical checks before reading: gates, lint,
   dead-code grep (Q 28), secret grep (Q 64)
4. reject diffs that fail the slice boundary (Q 7); regenerate
   narrower instead of trimming by hand
```

The review-side FAQ covers the reviewer's craft for generated code at [../../collestro-review/faq/review-faq.md](../../collestro-review/faq/review-faq.md) (its Q 77); the build-side discipline is the same gates with the same evidence block. Generated code that arrives with an evidence block -- what was run, what failed -- reviews in half the time; require it.

### Q 80: Legacy code with no tests. How do I change it safely?

Characterize first, change second, exactly as in Q 49: pin the current behavior at the entry points and corners, then make the change against the pins, then keep or fix the pins knowingly.

```bash
# find the real entry points before writing pins
rg -n "module.exports|export " src/legacy/export.ts
# pin at the widest observable boundary first:
# the API response, not the internal function
```

```text
Order of operations:
1. characterization tests: 5-10, entry points + corners
2. the change, one structural move at a time (Q 48)
3. red pin? stop: accidental behavior or wrong move (Q 51)
4. keep pins that describe wanted behavior; replace the rest
   with behavior tests as the change defines the new contract
```

The anti-pattern to refuse is "rewrite it while I am here" -- that is a new slice with its own gates, not a change to legacy code. The characterization layer is also where the debugging FAQ's Q 45 and Q 49 overlap with this one: same standard, different starting point.

### Q 81: The build is flaky. How do I stabilize it?

Classify before fixing: same step every time is real, moving failures are flake, and timeout-shaped failures are resources. Then fix the mechanism, not the symptom -- reruns are a bandage that trains everyone to ignore red.

```bash
# same commit, five runs, record which step fails each time
for i in 1 2 3 4 5; do
  gh run rerun 88412 --failed && sleep 120
done
gh run list --limit 5
```

```text
Signatures and fixes:
  order-dependent  -> pin seed, isolate state per test (Q of debug 3)
  time-coupled     -> inject the clock; freeze fixtures
  network-waiting  -> mock the external call or add an
                      in-memory stub at the boundary
  resource-starved -> parallelism down or runner up; measure
                      before buying (fd count, mem, cpu)
Quarantine rule: owner + deadline on every quarantined test
```

The flaky-test playbook in [../../collestro-debug/references/playbooks.md](../../collestro-debug/references/playbooks.md) owns the deep recipe, and the debug FAQ's Q 57 covers the classification. The build-side rule: a flaky build makes every gate dishonest, so stabilization is not optional polish, it is the precondition for the rest of this file working at all.

### Q 82: Environment drift -- my laptop, CI, and prod disagree. How do I fix the base?

Make one environment definition the source and have every environment consume it: same image, same compose file, same config schema, with per-environment values as data rather than as artifacts of who set them up when.

```yaml
# docker-compose.ci.yml -- the ONE definition
services:
  app: { build: ., env_file: .env.schema }
  db:  { image: postgres:15.6 }   # version pinned here
```

```bash
# then prove every environment matches the definition
docker compose -f docker-compose.ci.yml run --rm app npm test
diff <(app --print-config --env=prod | jq -S .) \
     <(app --print-config --env=ci | jq -S .)
```

Drift is fixed by deleting the divergent copies, not by patching each: the laptop that "just works" is the most dangerous environment in the building, because nothing reproduces it. The startup validation from Q 66 plus the config diff from Q 69 keep the base honest after the cleanup.

### Q 83: The build works locally and fails in CI -- not flakily, every time. What is systematically different?

Four standing differences, in order of hit rate: dependency resolution, environment variables, resource limits, and file-system behavior. Walk them in order and the failure usually names itself.

```bash
# 1. dependencies: ci installs clean, laptop has residue
npm ci --dry-run | rg "added|removed"
# 2. env: what does CI inject or omit?
gh run view 88412 --log | rg "process.env|Environment" | head
# 3. resources: CI runners are smaller than laptops
gh run view 88412 --log-failed | rg -i "heap|memory|timeout|killed"
# 4. filesystem: case sensitivity and symlinks
git config core.ignorecase false && npm test
```

The same-commit-every-time signature rules out flake and points at determinism: something present locally and absent in CI (or vice versa). Reproduce CI's exact world on your laptop with the same container image the runner uses -- if the failure appears, you have the bug locally and a debugger; if it does not, the runner itself is the difference, and you ssh into it next.

### Q 84: A reviewer cannot reproduce the failure they reported on my slice. What now?

Treat both claims as claims and reconcile with the fingerprint: their environment, their steps, their data. The disagreement is usually a missing precondition -- seed, flag, tenant, or timezone -- not a wrong reviewer.

```text
Reconciliation path:
1. ask for the artifact: screenshot, request id, or log line
2. diff the environments (Q 82's diff, one line each)
3. replay their steps on a fresh checkout + fresh seed
4. report back with what you found either way:
   "reproduced once flag x=true (default in your env, mine off)"
```

The worst response is "works for me" -- it ends the conversation and starts the incident. The best is the reproduction record both of you can point at, which is Q 1 of the debug FAQ doing double duty. If neither of you can reproduce it after honest sweeps, arm the tripwire and move on; the bug will introduce itself when it is ready.

### Q 85: The sprint ends mid-slice. Ship it, stash it, or stop it?

Stop it honestly: the slice that cannot pass its gates does not ship partially, and the decision is between landing a smaller complete sub-slice or parking with a handover note. Shipping an unverifiable slice is the only wrong answer.

```text
Options, in order of preference:
1. smaller complete slice exists? land it (flag off) with
   full gates and evidence
2. nothing complete? park: branch pushed, note per Q 73,
   flag never enabled, next sprint resumes from the note
3. never: merge-with-known-gaps, skip the verification
   pass, or flip the flag "so it is not wasted"
```

The evidence block survives every option -- that is what makes the resume cheap. The sunk-cost feeling is real and irrelevant: the gates exist to protect the codebase from exactly this pressure, and the note preserves the work better than a half-verified merge does.

### Q 86: My change broke another feature. How do I find and frame it fast?

Bisect the behavior with the failing feature's own test if one exists, otherwise with its fingerprint in logs; then frame it as a regression with a test, not as an apology in the PR thread.

```bash
# does the broken feature have an owning test?
rg -rn "describe\(" tests/ | rg -i "billing|invoice" | head
npm test -- --filter=billing          # red on your branch?
# red here -> bisect your commits
git bisect start HEAD main
git bisect run npm test -- --filter=billing
```

```text
Framing the fix PR:
- regression test from the broken feature's perspective
- root cause note: which shared contract changed (Q 33)
- evidence: the failing feature green again, plus your
  slice's own tests still green
```

The shared-contract story matters more than the fix itself: your change and the broken feature were both relying on an unstated contract, and the guard now lives where the contract should have been written down. The debugging FAQ's Q 53 covers the same shape when the break came from a dependency rather than your code.

### Q 87: Deadline pressure is real. How do I cut scope without lying?

Cut scope in the acceptance criteria, never in the verification: land fewer criteria, each fully gated, and say so in the PR. The lie that pressure invites is "verified" on items that were not.

```text
Honest cut:
  AC-1 export works for JSON:    done, verified
  AC-2 CSV format:               next slice, filed USER-891
  AC-3 scheduled exports:        next slice, filed USER-892
Delivery note: "AC-2/AC-3 moved by agreement with the owner;
  flag stays off until AC-2 lands."
Dishonest cut: CSV "mostly works", shipped, unverified.
```

The scope decision belongs to the criteria owner, and the implementer's job is making the cost visible -- which is what the evidence block does in one page. Slices cut this way compose cleanly next sprint; slices cut silently become the Q 76 investigation next month.

### Q 88: The slice needs a refactor that is bigger than the slice. What now?

Refactor just enough to make the change clean, file the rest, and record both halves. The trap is letting a refactor annex the slice; the opposite trap is hacking the change into a shape you just filed a ticket to remove.

```text
In-slice (now): extract the interface the flag's second
  implementation needs (Q 45's justified-now case)
Filed (rest):   the caller cleanup, the rename campaign,
  the module move -> USER-893 with the design note
Delivery note:  "extracted PaymentPort (needed for the flag);
  full cleanup tracked as USER-893, not in this PR."
```

The line between the two halves is the same one Gate E draws: does the refactor serve the slice? The filed half is not a promise to never do it -- it is a refactor with its own PR, its own green suite, and its own review, which is where it belongs.

### Q 89: The test suite takes too long to run. Discipline is dying -- what do I do?

Split the suite by purpose and move the slow parts to where they pay rent: unit and contract tests on every commit, integration and end-to-end on merge to main or nightly, with the boundary written down.

```text
Tier 1 (every commit, < 2 min):   unit + contract
Tier 2 (merge to main, < 15 min): integration via compose
Tier 3 (nightly):                 e2e, migrations rehearsal,
                                  characterization pins
Rule: a slice's OWN tests always run in full before merge --
      tiering is for the repo, not for the slice
```

```bash
npm test -- --tier=1              # the pre-push habit
npm run test:integration          # locally before requesting review
```

The discipline dies when the feedback loop passes ten minutes, because people context-switch and stop fixing at the cause. Tiering restores the loop without deleting coverage; the forbidden shortcuts are skipping the slice's own tests and marking gates without evidence.

### Q 90: I inherited a half-finished slice from someone else. How do I take it over?

Rebuild the slice's state before writing code: read the note, run the tests as they are, diff the branch against main, and reproduce the claimed failure yourself. Inheritance without a baseline is how two half-slices become one mystery.

```bash
git fetch origin feat/half-done-slice && git checkout feat/half-done-slice
git log --oneline main..HEAD          # what they did
npm test 2>&1 | tail -20              # what actually passes
git diff main...HEAD --stat           # the real scope
```

```text
Baseline note (write it before changing anything):
- 6 commits: model + service done, route stubbed
- tests: contract green, route test red (failing for the
  right reason per Q 11)
- open: authz matrix untested; flag config absent
Next: finish route, add authz tests, then gates C-D
```

The baseline note is Q 73's handover note written in reverse -- you are the receiver, and you are writing it because the sender could not. From there the slice proceeds by the same gates as your own work; inherited code gets no discount and no extra suspicion, only the same evidence.

## 10. Index by situation

Find the situation you are in, take the question numbers, and jump. The left column is written as the moment feels, not as the topic is named.

| Situation | Questions |
| --- | --- |
| Just picked up a slice | Q 1, Q 3, Q 8 |
| Feature too big for one PR | Q 2, Q 24 |
| Unfamiliar module ahead | Q 3 |
| "Done" is fuzzy | Q 4, Q 26 |
| Ticket and code disagree | Q 9, Q 33 |
| Scope creeping | Q 7, Q 88 |
| First commit | Q 5 |
| Two change types in one | Q 6 |
| Writing the first test | Q 10, Q 11, Q 21 |
| Choosing what to test | Q 12, Q 22 |
| UI component tests | Q 13, Q 18 |
| API contract tests | Q 14 |
| Migration and schema tests | Q 15, Q 39 |
| Pure logic tests | Q 16 |
| Prototype, spike, unstable behavior | Q 17 |
| Mocks and doubles | Q 19 |
| Test names that read in CI | Q 20 |
| Diff size and slice boundaries | Q 23, Q 24, Q 29, Q 88 |
| Lint failures | Q 25 |
| Error and edge states | Q 26, Q 27 |
| Dead code and debug output | Q 28 |
| Principles without over-engineering | Q 30 |
| Reviewer-friendly diffs | Q 31 |
| Logging in changes | Q 32 |
| Defect found mid-slice | Q 33 |
| Minimum verification | Q 34, Q 35 |
| Boundaries beyond the happy path | Q 36 |
| Silent errors | Q 37 |
| Evidence block | Q 38, Q 44, Q 70 |
| Database change verification | Q 15, Q 39 |
| Config change verification | Q 40, Q 66 |
| Accessibility pass | Q 41 |
| Flagged changes | Q 42 |
| Light load checks | Q 43 |
| Refactor decisions | Q 45, Q 50, Q 53 |
| Refactor mechanics | Q 46, Q 47, Q 48 |
| Refactor without tests | Q 49 |
| Accidental behavior change | Q 51 |
| Large refactor review | Q 52 |
| Dependency upgrade | Q 54, Q 61 |
| Evaluating a new dependency | Q 55 |
| Transitive breakage | Q 56 |
| Version policy and lockfiles | Q 57, Q 58 |
| Security advisory | Q 59 |
| Replacing a dependency | Q 60 |
| Fork or vendor | Q 62 |
| Adding config values | Q 63, Q 66, Q 67 |
| Secrets | Q 64 |
| Environment-specific values | Q 65, Q 69 |
| Config rollback | Q 68 |
| PR description and reporting | Q 70, Q 71, Q 74 |
| Blockers and handover | Q 72, Q 73 |
| No test runner in the repo | Q 75 |
| Tests green, feature broken | Q 76 |
| CI green, staging broken | Q 77 |
| Merge conflicts mid-slice | Q 78 |
| AI-generated code burden | Q 79 |
| Legacy code, no tests | Q 80 |
| Flaky build | Q 81 |
| Environment drift | Q 82 |
| Local green, CI red (deterministic) | Q 83 |
| Reviewer cannot reproduce | Q 84 |
| Sprint ends mid-slice | Q 85 |
| My change broke another feature | Q 86 |
| Deadline pressure | Q 87 |
| Suite too slow to run | Q 89 |
| Inheriting a half-finished slice | Q 90 |

## 11. The question index

Every question in order, as a scanning index. Numbers match the `Q n` headers above.

Getting started: Q 1 -- where to start; Q 2 -- slicing a large feature; Q 3 -- reading an unfamiliar module; Q 4 -- defining done; Q 5 -- the first commit; Q 6 -- two workflows, split them; Q 7 -- scope pushback; Q 8 -- isolated workspace; Q 9 -- criteria versus code.

Test-first: Q 10 -- the first failing test; Q 11 -- failing for the right reason; Q 12 -- happy path or failure states; Q 13 -- UI without internals; Q 14 -- API contract; Q 15 -- migrations; Q 16 -- pure logic; Q 17 -- when test-first is wrong; Q 18 -- avoiding implementation pinning; Q 19 -- doubles without mocking the world; Q 20 -- readable test names; Q 21 -- the test that passed immediately; Q 22 -- how many tests.

Implementation: Q 23 -- the smallest change; Q 24 -- small diffs, big features; Q 25 -- lint at the cause; Q 26 -- the five states; Q 27 -- preserving user input; Q 28 -- dead code out of the diff; Q 29 -- inline versus deferred refactor; Q 30 -- principles without over-engineering; Q 31 -- reviewer-friendly code; Q 32 -- logging discipline; Q 33 -- defects found mid-slice.

Verification: Q 34 -- the minimum pass; Q 35 -- end-to-end locally; Q 36 -- boundaries; Q 37 -- silent errors; Q 38 -- the evidence block; Q 39 -- database verification; Q 40 -- config verification; Q 41 -- accessibility; Q 42 -- flag verification; Q 43 -- light load; Q 44 -- what "not verified" means.

Refactoring: Q 45 -- when justified; Q 46 -- separation from behavior; Q 47 -- the green suite; Q 48 -- one structural change; Q 49 -- no-test code; Q 50 -- the churn decision; Q 51 -- accidental behavior; Q 52 -- reviewing large refactors; Q 53 -- when to stop.

Dependencies: Q 54 -- safe upgrade; Q 55 -- evaluation; Q 56 -- transitive breakage; Q 57 -- pin versus range; Q 58 -- lockfile review; Q 59 -- advisories; Q 60 -- replacement in slices; Q 61 -- upgrade behavior proof; Q 62 -- fork or vendor.

Configuration: Q 63 -- adding values; Q 64 -- secrets; Q 65 -- environment-specific values; Q 66 -- startup validation; Q 67 -- documentation; Q 68 -- rollback; Q 69 -- cross-environment diffs.

Reporting: Q 70 -- the PR description; Q 71 -- the not-verified list; Q 72 -- escalation; Q 73 -- handover notes; Q 74 -- risk summary.

Troubleshooting: Q 75 -- no test runner; Q 76 -- tests pass, feature broken; Q 77 -- CI green, staging broken; Q 78 -- conflicts mid-slice; Q 79 -- AI-generated review burden; Q 80 -- legacy code; Q 81 -- flaky build; Q 82 -- environment drift; Q 83 -- deterministic local-green-CI-red; Q 84 -- reviewer cannot reproduce; Q 85 -- sprint ends mid-slice; Q 86 -- broke another feature; Q 87 -- cutting scope honestly; Q 88 -- refactor bigger than the slice; Q 89 -- suite too slow; Q 90 -- inheriting a half-slice.

## 12. The evidence block, filled in

The evidence block is the shared ending of every workflow in [implementation-workflows.md](../workflows/implementation-workflows.md) (section 11). These two filled examples show the full form and the terse form; both are paste-ready.

### Full form: a flagged UI slice

```text
USER-884 slice 3 -- saved addresses UI (flag: addresses-v2)

VERIFIED
- 8 component tests green: render, save, error-preserves-draft,
  authz-denied, empty, loading, a11y names, retry (CI run 88413)
- manual run in dev against compose stack: add, list, delete;
  logs clean; network tab shows no 4xx/5xx
- flag kill path rehearsed in dev: off mid-session, no orphan

NOT VERIFIED
- partner geocoder (stub used): before ramp, ticket USER-895
- iOS Safari manual pass: ticket USER-896, before ramp
- load: 2-client check only; nightly tier covers more

FILES: src/addresses/* (4), tests/addresses/* (3),
       flag config (1), migration (0 -- landed in slice 1)
RISKS: flag default off; rollback = flag off; geocode latency
       tripwire alert added with this PR
CRITERIA MAP: AC-1 add form -> tests; AC-2 list -> manual;
              AC-3 states -> tests; AC-4 a11y -> tests + pass
```

### Terse form: a one-file fix

```text
USER-890 -- export rejects 422 instead of 403 for viewers

VERIFIED: 2 tests (403 for viewer, 200 for editor), manual curl
NOT VERIFIED: none -- no schema or config touched
RISKS: none beyond rollout; rollback = revert one commit
CRITERIA MAP: AC -> the 403 test
```

The full form reads in ninety seconds and answers every question a reviewer asks before opening the diff. Anything the block claims must be checkable: a run ID, a pasted output, a file list -- a claim without an artifact is a finding, not evidence.

## 13. The pre-flight checklist

Run before the first edit of any slice. It is Gate A in [implementation-gates.md](../checklists/implementation-gates.md) compressed; mark it in the task note so the review can see it.

```text
[ ] Acceptance criteria re-read; outcome and proof named (Q 1, Q 4)
[ ] Module, tests, and callers read (Q 3)
[ ] Slice boundary stated: one workflow, one behavior (Q 2, Q 6)
[ ] Five states listed: loading, empty, error, denied, recovery (Q 26)
[ ] Environment defined: branch, compose, seed (Q 8)
[ ] Test runner situation known (Q 75)
[ ] Config or dependency impact identified (Q 63, Q 54)
[ ] "Done" contradictions resolved with the owner (Q 9)
```

The checklist costs five minutes and prevents the rework that costs five hours; the items map one-to-one to the questions of groups 1, 6, and 7. If any item cannot be marked, the slice is not ready to edit -- that is the finding, not a delay.

## 14. Common objections and answers

The objections this discipline actually receives, with the answers that hold up in a room.

**"Test-first slows me down."** It moves time from debugging reviews and staging failures to writing tests, and the total goes down on anything with a regression cost. Where the behavior is genuinely unstable, Q 17's recorded exception applies -- the method excludes itself, honestly.

**"The PR is big but the change is simple."** Then the split is easy: data, logic, surface. If no split point exists, the design note goes in the PR and the reviewer reads it first (Q 52); "simple" that cannot be split is usually several decisions riding one diff.

**"We do not have time for the evidence block."** You do not have time for the staging incident it prevents. The terse form is six lines (Q 38); the archaeologist two months later is reading it either way -- the only question is whether you wrote it.

**"Mocking is faster than real integration."** It is, at the boundary you own; it is a liability below it. Q 19's rule keeps the speed and drops the brittleness: fake the network and the clock, keep your own logic real.

**"Refactoring is never urgent, so it never happens."** Correct as stated; the fix is the justified-now test in Q 45 -- refactor when the slice needs the seam, file the rest. Refactor PRs that follow slices stay small enough to actually merge.

**"Dependencies are boring, upgrade later."** Later is where the case-study checkout regression lives. One dependency per slice, changelog read, capture diff run (Q 54, Q 61) -- twenty minutes now or a weekend then.

**"Config is just YAML."** Config is behavior the code does not contain, and it bypasses every test you have. Startup validation and the rollback command (Q 66, Q 68) are the two sentences that keep it boring.

**"AI wrote most of it and it looks right."** Looking right is not the standard; the gates are. The reduction levers in Q 79 make the review cheap; the alternative -- reading a 900-line generated diff on faith -- is how the review queue dies.

## 15. Glossary

Terms used across this file and the rest of the skill, defined the way they are used here.

- **Slice** -- one focused change, shippable and revertable on its own, with its own gates and evidence block.
- **Acceptance criteria** -- the observable outcome and the verification method, agreed before the first edit (R-BLD-01).
- **Red-green-refactor** -- failing test, smallest implementation, improve structure while green; the entry point's loop.
- **Fails for the right reason** -- the test's failure names the missing behavior, not a broken harness (Q 11).
- **Characterization test** -- a test pinning current behavior, warts included, written before refactoring untested code (Q 49).
- **Contract test** -- a test asserting the shape a client relies on: status, fields, error mapping (Q 14).
- **Boundary** -- a condition the environment controls: slow network, empty data, denied permission, failed request (Q 36).
- **Evidence block** -- the delivery note: verified with output, not verified with reasons, files, risks, criteria map (Q 38).
- **Gate** -- a printable checklist with PASS/FAIL/N-A marks and an evidence hint per item; eight of them in [implementation-gates.md](../checklists/implementation-gates.md).
- **Recorded exception** -- a MUST-rule deviation with rule, reason, compensating check, and owner; the alternative to silent skipping (Q 17, Q 75).
- **Expand-contract** -- the migration pattern: add the new shape, backfill, run old code against it for one release, then remove (Q 15, Q 60).
- **Lockfile** -- the reproducibility contract for dependencies; regenerated deliberately, reviewed line by line (Q 58).
- **Flag** -- a runtime switch that makes behavior deployable and reversible; requires an off path, a mixed path, and a rehearsed kill path (Q 42).
- **Kill path** -- the rehearsed sequence that turns a flag off mid-flight without orphan state (Q 42).
- **Silent error** -- a failure that does not reach the screen: error-shaped 200, unhandled rejection, warn-level log (Q 37).
- **Semantic conflict** -- a merge that compiles cleanly but breaks behavior; caught by per-commit test runs, not compilers (Q 78).
- **Environment drift** -- laptop, CI, and production disagreeing on versions, values, or data; fixed by one definition (Q 82).
- **Tier** -- a test-suite speed class: tier 1 on every commit, integration on merge, slow suites nightly (Q 89).
- **Baseline note** -- the receiver's version of a handover note: what exists, what passes, what is open (Q 90).
- **Tripwire** -- the alert or test armed to catch the failure class recurring, named in the risk block (Q 74).

## 16. Audit your last slice

Fifteen questions with their artifacts. Run after any slice that cost more than a day; three items are load-bearing and marked.

```text
1.  Were the criteria re-read before the first edit?       (Q 1)
2.  Did the first commit contain the failing test?         (Q 5)
3.  Did the first test fail for the right reason?          (Q 11)
4.  Were all five states handled and evidenced?            (Q 26)
5.  Did the diff survive the dead-code grep?               (Q 28)
6.  Were refactor and behavior separated?                  (Q 46)
7.  Was the app run and the change exercised?              (Q 34)
8.  Were the boundaries exercised, not just the happy path?(Q 36)
9.  Logs, console, and network inspected for silent errors?(Q 37)
10. Every criterion mapped to evidence?                    (Q 38)
11. Not-verified list present and honest?                  (Q 44)
12. Config and dependency changes followed their gates?    (Q 40, Q 54)
13. Risks named with tripwires?                            (Q 74)
14. Can the next engineer resume from the notes alone?     (Q 73)
15. Was anything "verified" that only compiled?            (Q 76)
```

Items 3, 8, and 11 are the load-bearing three: a failing-for-the-right-reason test, a real-environment boundary pass, and an honest not-verified list. A slice missing those three is a coin flip wearing a checklist; the audit exists to catch it before the reviewer or the pager does.

## 17. Reading order by time available

Pick the row that matches your clock; each row is a coherent path through this file and its neighbors.

```text
2 minutes:  section 19 (the slice card), then start Gate A
10 minutes: your situation in section 10, plus the two or three
            questions it names, then mark the pre-flight list
30 minutes: groups 1-2 (getting started, test-first) before your
            next slice; the first commit sets everything after it
an hour:    groups 3-4 (implementation, verification) -- the
            discipline core, including the evidence block
half a day: the whole file plus the twelve worked examples in
            [annotated-code-examples.md](../examples/annotated-code-examples.md),
            which show each rule meeting real code
```

New to the skill: groups 1, 2, and 4 first -- reading, testing, and verification are the load-bearing walls. Experienced but stalled: the situation index and Q 76 (tests pass, feature broken) are the two most-visited pages of this file for a reason.

## 18. The slice, end to end: a story in question numbers

One ordinary slice, told entirely in question numbers, so the method's shape is visible without a worked code dump. The code lives in the examples file; this is the path through the questions.

```text
Pick up USER-884 "export settings as JSON"
  Q 1  re-read criteria; name outcome and proof
  Q 3  read module, tests, callers
  Q 4  write done: outcome, proof, five states
  Q 8  worktree, compose, seed
  Q 5  first commit: the failing contract test
  Q 11 confirm it fails for the right reason
  Q 14 API contract tests: happy, validation, authz, failure
  Q 23 smallest implementation; Q 30 no speculative seams
  Q 26 the five states; Q 27 draft preserved on failure
  Q 28 dead-code grep on the diff
  Q 34 minimum verification pass in dev
  Q 36 boundaries; Q 37 silent errors; Q 41 a11y pass
  Q 38 evidence block; Q 44 not-verified list
  Q 70 PR description; Q 74 risk block
  review: Q 84 if the reviewer cannot reproduce; Q 86 if a
  sibling feature breaks; merge; Q 101 of the debug FAQ
  arms the post-fix monitor for the flag ramp
```

The story is deliberately boring: no incident, no heroics, forty-five minutes of discipline. The debugging FAQ is what the same slice looks like when step "Q 34" finds a failure instead of a clean run -- the two files share the evidence block as their border.

## 19. The one-page slice card

The whole method compressed to one page, in the order the work runs. Print it, or paste it into the task note; each line points back to the fuller answer.

```text
BEFORE THE FIRST EDIT
  [ ] criteria re-read; outcome + proof named              (Q 1, Q 4)
  [ ] module, tests, callers read                          (Q 3)
  [ ] one slice, one workflow; states listed               (Q 2, Q 26)
  [ ] workspace defined; runner situation known            (Q 8, Q 75)

TEST FIRST
  [ ] failing test committed alone                         (Q 5)
  [ ] fails for the right reason                           (Q 11)
  [ ] behavior asserted, not internals                     (Q 13, Q 18)

IMPLEMENT
  [ ] smallest change; diff readable in one sitting        (Q 23, Q 24)
  [ ] five states handled; user input preserved            (Q 26, Q 27)
  [ ] lint at the cause; no dead code                      (Q 25, Q 28)
  [ ] refactor separate or justified                       (Q 29, Q 45)

VERIFY FOR REAL
  [ ] app run, change exercised, logs inspected            (Q 34, Q 37)
  [ ] boundaries exercised                                 (Q 36)
  [ ] config, dependency, flag gates as applicable         (Q 40, Q 54, Q 42)

REPORT
  [ ] evidence block: verified, not verified, risks, map   (Q 38, Q 74)
  [ ] PR description maps claims to artifacts              (Q 70)
```

The card is a summary, not a substitute: when a line does not fit the slice, the linked question owns the exception, and the exception gets a sentence in the delivery note. When the card feels like overhead, section 14 has the answers that hold up in a room.

## 20. Answer patterns worth memorizing

Eight patterns that repeat across these answers, stated as reflexes. When a slice stalls, run the matching pattern before writing new code.

1. **Criteria before keys.** Re-read the acceptance criteria immediately before the first edit (Q 1).
2. **The first commit is the failing test.** It proves the behavior is real, missing, and wanted (Q 5, Q 11).
3. **Assert what a client observes.** Never pin internals; the test must survive a rewrite (Q 13, Q 18).
4. **Five states or it is not done.** Loading, empty, error, denied, recovery -- each with evidence (Q 26).
5. **Smallest change whose removal breaks the test.** Everything else is scope in disguise (Q 23).
6. **Verify where it will run.** Unit green is logic evidence; the app run is feature evidence (Q 34, Q 76).
7. **Claims map to artifacts.** Every "verified" names a run, a paste, or a file (Q 38, Q 70).
8. **Cut criteria, never verification.** Under pressure, land less, fully gated (Q 87).

Each pattern is checkable after the fact -- an observer can ask "what did the first commit contain", "which states were evidenced" -- which is what makes them patterns rather than slogans. The rules catalog gives each one its normative home when a review needs a citation.

## 21. Weak versus strong pairs

Same meaning, different leverage. The left column is what slices drift into; the right column is what these answers train instead.

| Weak | Strong |
| --- | --- |
| "I'll add tests after it works." | "First commit: failing contract test; output of the red run attached." |
| "It should work, I ran the unit tests." | "Ran the app, exercised export and its failure path; logs clean." |
| "Done except for edge cases." | "Five states listed; four evidenced, error path ticketed with owner." |
| "Big PR, but mostly generated." | "Split into three slices; generated part arrives with its gates marked." |
| "Upgraded the ORM, tests pass." | "Capture diff v6 vs v7 over real samples; one diff, explained by changelog." |
| "Config is in the PR." | "Startup validation added; rollback command written and rehearsed." |
| "Verified everything, ship it." | "Verified X, Y; not verified: partner storage -- before ramp, USER-895." |
| "It broke billing, but billing was fragile." | "Regression test from billing's perspective; shared contract now guarded." |

The strong column survives a reviewer reading it cold, which is the same test the rule catalog applies to every MUST. When your own sentence lands in the left column, you do not need more effort -- you need the question whose answer produces the right column.

## 22. A phrasing bank for PRs and tickets

Paste-ready lines for the moments a slice needs to say where it stands. Short, factual, and honest by construction.

```text
Opening the PR:
  "Adds POST /export per USER-884, flag-gated. Criteria map in
   the evidence block; verification claims each carry a run id."

Declaring the not-verified list:
  "Not verified: partner geocoder (stub used) and iOS Safari.
   Both ticketed with owners and a before-ramp gate."

Escalating a blocker:
  "BLOCKED on sandbox creds (OPS-221, asked @ops 03-14).
   Building behind the flag meanwhile; everything else done."

Cutting scope:
  "AC-2/AC-3 move to next slices by agreement with the owner;
   this PR lands AC-1 fully gated. Flag stays off."

Handing over mid-slice:
  "Branch feat/half-slice pushed (6 commits). Baseline note in
   ticket: what passes, what fails, the very next step."
```

The bank exists because pressure bends reporting toward silence or sales. Each line states facts, artifacts, and the next move -- the same shape the gates use for marks. Adapt the wording; keep the shape.

## 23. Before your next slice: the ninety-second warmup

A short warmup that costs almost nothing and changes how the slice goes. Run it once before any slice expected to cost more than a day.

```text
1.  Open a fresh note titled with the ticket ID.
2.  Write the three done-sentences: outcome, proof, states   (Q 4)
3.  Name the slice boundary: what this PR will NOT contain   (Q 2, Q 7)
4.  List the gates that will apply: which, in what order     (section 13)
5.  Write the first command you will run and why.            (Q 3)
```

```bash
# the fifth item usually looks like this -- one command, one reason
rg -n "exportSettings" src/ tests/ --files-with-matches
# reason: find the module's real surface before trusting the
# ticket's file list
```

The warmup works because it forces the slice to start with commitments made while calm: the done-sentences, the boundary, the gate list. Slices that start this way produce their evidence blocks as a side effect, which is exactly what the review and the audit (sections 16, 20) consume later.

## 24. Adopting the discipline in a team: the first two weeks

The discipline lands one habit at a time; all at once, it lands nowhere. This is the sequence that has worked, one week per theme.

```text
Week 1: make verification honest
  - evidence block required on every PR (terse form allowed)
  - "not verified" list normalized as a strength, not a confession
  - the app-run check (Q 34) becomes a review question
Week 2: make the first commit mean something
  - failing test first, red output pasted (Q 5, Q 11)
  - characterization tests for legacy work (Q 80)
  - flaky builds classified, not rerun (Q 81)
Then:   gates scale to the change; the one-page card circulates;
        the situation index becomes the team's front door.
```

Adoption fails in the predictable ways: demanding the full evidence block on two-line fixes, adding coverage mandates before the loop is fast (Q 89), and letting the flags pile up without kill paths. The corrective is in the gates' own language: scale the gate to the change, and keep the three load-bearing habits -- failing-first tests, real-environment verification, honest reporting.

## 25. Cross-references to the rest of the skill

This FAQ is the question layer. Everything it links, and where it sits:

- [../../collestro-build.md](../../collestro-build/SKILL.md) -- the skill entry point: the ten-step workflow, standards, and anti-patterns this FAQ elaborates.
- [../rules/build-rule-catalog.md](../rules/build-rule-catalog.md) -- sixty numbered rules in seven bands, with verification methods and citation snippets for reviews.
- [../workflows/implementation-workflows.md](../workflows/implementation-workflows.md) -- nine step-by-step procedures per change type, ending every time in the evidence block.
- [../checklists/implementation-gates.md](../checklists/implementation-gates.md) -- the eight printable gates (A through H) with marking rules, worked examples, and appendices.
- [../references/testing.md](../references/testing.md) -- the test shapes per layer: UI, API contract, data and migration, pure logic.
- [../examples/annotated-code-examples.md](../examples/annotated-code-examples.md) -- twelve BAD-versus-GOOD pairs with the rule numbers cited inline.
- [../laws/engineering-laws.md](../laws/engineering-laws.md) -- SOLID, DRY, KISS, YAGNI, Conway, Hyrum, Gall, Brooks, Goodhart, Demeter, CAP, Amdahl, with limits and a tension map.
- [../checklists/data-and-database-readiness-part-01.md](../checklists/data-and-database-readiness-part-01.md), [part 02](../checklists/data-and-database-readiness-part-02.md), [part 03](../checklists/data-and-database-readiness-part-03.md) -- the database, data management, and caching controls.
- [../sources/testing-and-linting-repos.md](../sources/testing-and-linting-repos.md) and [../sources/data-and-docs-repos.md](../sources/data-and-docs-repos.md) -- the research sources behind the tooling recommendations.
- [../rules/backend-and-api-skills.md](../rules/backend-and-api-skills.md) -- the SK-05 test-driven development card and the backend, API, and database skill set.

Neighboring skills this file reaches into: the debug FAQ at [../../collestro-debug/faq/debug-faq.md](../../collestro-debug/faq/debug-faq.md), which takes over when the implementation reveals a defect; the review FAQ at [../../collestro-review/faq/review-faq.md](../../collestro-review/faq/review-faq.md), which owns the review-craft half of the handover; the secure skill at [../../collestro-secure.md](../../collestro-secure/SKILL.md), whose gate every change passes before handover; the plan skill at [../../collestro-plan.md](../../collestro-plan/SKILL.md), which owns the criteria before they arrive here; and the ship skill at [../../collestro-ship.md](../../collestro-ship/SKILL.md), which owns the release half of every flag and migration this file gates.

## 26. Maintenance notes

This file grows the way the evidence block does: one claim at a time, each with its artifact.

- **Intake.** A question enters when a real slice stalls on it and the answer is not already in the rules, workflows, gates, testing patterns, or annotated examples -- this file links, it does not duplicate.
- **Format.** Question as a heading, answer as concrete text with commands, test shapes, or evidence blocks, and one pointer into the deeper files. Answers stay ASCII, fence-balanced, and free of placeholders.
- **Grouping.** Questions join the group that matches the workflow phase where they arise; the troubleshooting group absorbs the stalls that are not yet their own class.
- **Counts.** When the totals change, the intro count and the question index in section 11 change with them; both are checked together.
- **Pruning.** An answer whose content has migrated into a rule or a workflow becomes a link to that file, not a second copy.

The neighbor FAQ files follow the same conventions; the entry points `collestro-build.md` and `collestro-debug.md` remain the routing layer for everything else.

## 27. Keeping the discipline when the deadline is real

Deadlines do not remove the gates; they reveal which ones were load-bearing. The three that stay when time is shortest: the failing-first test (Q 11), the real-environment pass on the changed path (Q 34), and the honest not-verified list (Q 44). Everything else scales down with the slice -- the terse evidence block, the smoke-level component tests, the two-tenant authz matrix reduced to the roles the slice actually touches.

The failure mode under pressure is predictable and named: the flag flipped so the work "is not wasted", the migration shipped without a rehearsed rollback, the generated diff merged on faith. Each of those trades a visible delay for an invisible incident, and the Q 85 and Q 87 answers are the two honest escapes -- park with a note, or cut criteria with the owner's agreement.

## 28. The gate-to-question map

The eight gates and their most-consulted appendices, mapped to the questions of this file that answer them in practice. Use it when a gate item needs a how-to rather than a norm.

| Gate | Governs | Questions that answer it |
| --- | --- | --- |
| A: Pre-implementation | criteria, callers, slice boundary | Q 1, Q 3, Q 4, Q 9 |
| B: Test-first | failing test, right reason | Q 5, Q 10, Q 11, Q 21 |
| C: Implementation | smallest change, states, dead code | Q 23, Q 26, Q 28, Q 32 |
| D: Verification | real environment, boundaries, silent errors | Q 34, Q 35, Q 36, Q 37 |
| E: Refactoring | separation, green suite, one move | Q 45, Q 46, Q 48 |
| F: Dependency | upgrade, evaluation, lockfile | Q 54, Q 55, Q 58 |
| G: Config | values, secrets, validation, rollback | Q 63, Q 64, Q 66, Q 68 |
| H: Reporting | evidence block, not-verified, risks | Q 38, Q 44, Q 70, Q 74 |

The gate is the instrument and the question is the guidance: when an item keeps failing across slices, the mapped question is where the team habit lives, and the retro in section 29 is where the habit gets fixed. The gates' own appendices -- the evidence cookbook, the objections file, the reviewer's five-minute check -- remain the authority on the marking mechanics.

## 29. The slice retro: converting one slice's findings into habits

After any slice that fought the discipline, run a ten-minute retro with three prompts and produce at most two changes. More than two means nothing changes.

```text
Prompts:
1. Where did this slice lie to us? (a gate marked without
   evidence, a "verified" that was only compilation)
2. Where did the discipline pay? (the failing-first test that
   caught it, the boundary pass that found the 200-error-body)
3. What will we do differently on the NEXT slice? -- at most
   two, each one checkable, each with an owner
```

```text
Example output:
1. It lied: "verified" on the CSV path was a typecheck.
2. It paid: the draft-preservation test caught the clearing bug.
3. Change 1: integration run for every writer endpoint, not
   just readers (owner: ken, starts with USER-896).
   Change 2: flag kill paths rehearsed in dev, not in prod
   (owner: ami, applies from the next flagged slice).
```

The retro converts individual discipline into team defaults without a process document: two checkable changes per slice, reviewed the way code is reviewed. The audit in section 16 is the personal version; the retro is the team version; both read the same evidence block.

## 30. Question intake and where this FAQ ends

When a question is not here, intake it with the same shape the answers use, so it can graduate into the file later:

```text
Situation:  the stall, in one line ("CI green, staging broken")
Tried:      what was already run, with outputs ("compose up,
            config diff -- both clean")
Constraint: what cannot be done here ("no staging ssh")
Best guess: current leading hypothesis, if any
```

This file deliberately does not cover: the normative rule wording (the rule catalog owns it), the per-change step sequences (the workflows own those), the marking mechanics of the gates (the gates file owns those), the full test shapes per layer (the testing reference owns those), and the worked code (the annotated examples own those). When an answer here and a rule disagree, the rule wins and the deviation is recorded; when an answer here and a law disagree, re-read the law -- the answer is probably misapplied outside its edge cases.

Maintenance follows the same conventions as the debug FAQ: a question joins the group matching the workflow phase, in the same format -- a question, a concrete answer with commands or shapes, and a pointer into the deeper files. Keep the intro count honest, keep the question index complete, and keep every answer ASCII, fence-balanced, and link-verified.

## 35. Test mechanics deep dives

Questions 91 through 98 extend the count to ninety-eight. They are grouped at the end because they share one shape: a test-mechanics decision that, made casually, manufactures the very flakiness the rest of this file fights. The section-30 intake rule still governs -- a question here keeps the same answer format (situation, concrete commands or shapes, pointer into the deeper files), and when an answer here and a rule in [build-rule-catalog.md](../rules/build-rule-catalog.md) disagree, the rule wins.

### Q 91: A single test is flaky. How do I triage it instead of retrying it into silence?

Classify before you fix: every flake belongs to one of four classes, and each class has a different mechanism and a different fix. Retrying at the test level hides the class, which is why it is banned here -- a retry suite is a suite that has agreed to stop learning from its failures.

```bash
# 1. alone or with company? order dependency shows here
npm test -- --runInBand tests/export/contract.test.ts   # passes alone?
npm test -- tests/export/                               # fails with siblings?
# 2. same commit, twenty runs -- the flake rate is data, not vibes
for i in $(seq 1 20); do npm test -- -t "export shape" >> flake.log 2>&1; done
rg -c "FAIL|fail [0-9]+" flake.log
```

```text
Class          Signature                        Mechanism-level fix
order-dep      passes alone, fails in suite     reset state per test (Q 93)
time-coupled   fails on slow machines / CI      inject the clock (Q 94)
resource       fails at -j4, passes at -j1      isolation per worker (Q 96)
genuinely rnd  seeded RNG, unsorted iteration   pin the seed, sort the inputs
```

Triage output is one sentence in the PR -- "flake class: order-dep; fixed by resetting the module cache between tests" -- because the class is the reusable finding. If the class cannot be named after the sweep above, the test goes to quarantine per Q 97, never to retry.

### Q 92: Monorepo: how do I run only the tests my change can affect?

Run the affected closure, never a guess: changed files map to owning packages, owning packages map to their downstream dependents, and the tests of that closure run -- in that order, because the dependent map is where guesses go wrong.

```bash
# which packages did this slice touch?
git diff --name-only origin/main... | cut -d/ -f1-2 | sort -u

# run the affected closure with the graph the tooling already has
nx affected --target=test                    # nx: graph-derived selection
turbo run test --filter=...[origin/main]     # turbo: same idea
pnpm --filter "...[origin/main]" test        # pnpm: workspace protocol deps
```

Rules that keep selection honest: over-approximate rather than under-approximate (include a package if you are unsure -- a slow correct run beats a fast wrong one); contract tests at package edges are the cheapest insurance for graph blind spots; and when the dependency graph is unknown or stale, run everything and fix the graph -- selection quality is a graph-quality problem, not a discipline problem. Locally, affected selection is for the inner loop; CI at the merge gate still runs the full suite or a documented, reviewable affected closure.

### Q 93: How do I isolate database state between tests so order never matters?

Pick the cheapest rung of the isolation ladder that your code actually allows, and apply it uniformly -- one strategy per suite, not one per developer's taste. Tests that share a database share a failure mode.

```bash
# CI baseline: a fresh database per run, from the pinned version
docker run -d --rm --name test-db -p 5432:5432 postgres:15.6
```

```text
Isolation ladder, cheapest first:
1. transaction per test, rolled back at the end   -- fastest; breaks when
                                                     code commits internally
2. truncate between tests (FK order handled)      -- slower; predictable
3. database per worker/process                    -- parallel-safe (Q 96)
4. container per run                              -- strongest; the CI baseline
```

Seed discipline closes the ladder: schema truth comes from migrations (never from a hand-built test schema that drifts), data truth comes from factories that build only what the test names, and shared fixture rows that tests mutate are banned -- a shared row is shared state, whatever the docs say. If rung 1 breaks because the code under test commits internally, that is a finding about the code, not a reason to move the suite down a rung quietly.

### Q 94: How do I handle clock, sleep, and timezones in tests?

Inject the clock, freeze it at a fixed UTC instant, and let only the presentation layer render local time. `Thread.sleep` and real `Date.now()` deep in domain code are the two defects this answer exists to remove -- both make the test read the machine's mood instead of the code's behavior.

```ts
const FIXED = new Date("2025-03-09T01:30:00Z");  // DST spring-forward day, on purpose
class FixedClock { now(): number { return FIXED.getTime(); } }
const svc = new ExpiryService(new FixedClock());  // injected, like a dispatcher
```

```text
Timezone rules for tests:
- store and assert in UTC; render in a pinned TZ for golden-output checks
- grep the domain for Date.now()/Instant.now()/LocalDate.now() -- each hit
  is either injected or justified at that exact line
- nasty instants are chosen deliberately: DST gaps, month ends, year
  boundaries, and the 23:59:59 -> 00:00:00 cutover your billing uses
```

Virtual time belongs to the same family: anything driven by injected sleeps (`delay`, backoff) runs on the test clock, so a 30-day expiry test takes microseconds. The deep shapes are in [testing.md](../references/testing.md), and the startup-validation habit from Q 66 is what stops a timezone config from being discovered by a failing test in March.

### Q 95: How do I implement retry-with-backoff that is testable and does not mask real failures?

One helper, four properties: bounded attempts, exponential backoff with jitter, an explicit retryable-failure filter, and an injected sleep so tests never wait real time. Retries without these are a retry storm wearing a helper's name.

```ts
type RetryOpts = {
  attempts?: number;                    // bound: default 4, never Infinity
  baseMs?: number;                      // backoff base
  sleep?: (ms: number) => Promise<void>; // injectable: virtual in tests
  shouldRetry?: (e: unknown) => boolean; // the policy lives here
};
async function withRetry<T>(fn: () => Promise<T>, o: RetryOpts = {}): Promise<T> {
  const { attempts = 4, baseMs = 250, sleep = (ms) => new Promise(r => setTimeout(r, ms)),
          shouldRetry = (e: any) => e?.status >= 500 || e?.code === "ECONNRESET" } = o;
  for (let i = 0; ; i++) {
    try { return await fn(); }
    catch (e) {
      if (i >= attempts - 1 || !shouldRetry(e)) throw e;   // policy + bound decide
      await sleep(baseMs * 2 ** i + Math.floor(Math.random() * baseMs)); // exp + jitter
    }
  }
}
```

The mask rule separates good retries from bad ones: a retry that turns a red suite green is a mask (Q 91 -- fix the class), while a retry that survives a real transient outage is a fix; the difference is visible at the attempt counter, so emit one metric per call. Three rules finish it: never retry non-idempotent operations without an idempotency key; never retry 4xx (the server has spoken); and the retry budget belongs at the call boundary, not sprinkled inside loops -- two nested retriers multiply into a storm.

### Q 96: Parallel test runs share resources -- ports, files, queues. How do I stop the cross-talk?

Anything two tests can touch gets an owner per run: a directory, a schema, a port, a queue topic. Allocation beats coordination -- you cannot fix shared resources by making tests polite to each other.

```bash
# ports: let the OS hand one out instead of hardcoding 3000
PORT=0 npm test          # app binds an ephemeral port; the test reads it back
# files: a temp dir per worker, never a shared ./tmp
mktemp -d                # the harness creates one per worker and cleans it up
```

```text
Allocation rules:
- network:  bind :0, report the port; never hardcode one in tests
- disk:     one mktemp dir per worker; teardown deletes it
- database: schema or database per worker (Q 93 rung 3)
- queues:   topic or queue name suffixed with worker id
```

The meta-rule: parallelism is a CI knob, not a correctness mechanism. If the suite passes only at `-j1`, isolation is broken and the fix is Q 93's ladder, not lowering the worker count until the noise stops. Record the worker count in the test report so flake triage (Q 91) can read resource-class failures against it, and treat "flaky only at higher parallelism" as an isolation bug report, not an infrastructure opinion.

### Q 97: How do I quarantine a flaky test without lying in the report?

Quarantine is a labeled state, not a silent skip: the test still runs on every CI pass, its result appears in a separate quarantine lane, and the lane carries three mandatory fields -- owner, ticket, expiry date. On the expiry date the lane turns red; extensions need the owner's manager, not the owner.

```text
Quarantine contract:
  run:    the test executes on every CI pass (no skip, no ignore)
  report: a separate "quarantined" lane in the summary -- amber, visible
  fields: owner, ticket, expiry date -- all three, machine-readable
  expiry: on the date the lane goes red; a stale quarantine is a defect

Anti-pattern: skip()/ignore in a PR titled "stabilize CI" --
  that is deletion wearing a costume, and it lies in the report.
```

The workflow order matters: triage first (Q 91 -- a named class often makes the fix smaller than the quarantine), quarantine only what resists naming, and cap the lane (more than a handful of quarantined tests means the suite is sick, and that finding goes to the retro in section 29). The reporting rule from Q 71 applies unchanged -- what was not verified is reported, and a quarantined test is exactly a "not verified" that has been given a name, an owner, and a deadline.

### Q 98: How do I choose between a mock, a fake, and the real dependency?

Choose by what the test must prove, not by habit: interaction protocols are mocked, stateful behavior is faked, integration truth is real. The ladder is consistent with Gate D: unit tests may mock, slice tests prefer fakes, and the verification gate requires at least one real-environment pass that no double can satisfy.

```text
The choice, by proof required:
  interaction protocol  -> mock at the boundary (auth calls, audit events,
                           "did the publisher fire"): cheap, sharp, brittle
  stateful behavior     -> fake: an in-memory implementation of the port
                           (FakeRepo with working queries, not a recorder)
  integration truth     -> real dependency in a container (Q 93 baseline),
                           reserved for the contract-test layer
```

The drift rule keeps the ladder honest: a fake drifts from the real implementation silently, so the contract-test layer exists to prevent exactly that -- the fake and the real dependency must pass the same fixture corpus, and a change to the real one that the fake's corpus does not catch is a hole in the corpus. When a bug escapes a fake and shows up only against the real dependency, the finding is not "fakes are bad"; it is "that contract test was missing" -- add it, and the fake becomes trustworthy again. The full shapes per layer are in [testing.md](../references/testing.md), and the worked code is in [annotated-code-examples.md](../examples/annotated-code-examples.md).
