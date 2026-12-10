# Collestro Debug - Frequently Asked Questions

One hundred and one answers to the questions engineers ask while a debugging session is actually stalled: a reproduction that refuses to cooperate, evidence that arrives as noise, hypotheses that all look plausible, and fixes that do not hold. Every answer is concrete -- commands you can paste, log excerpts you can compare against, and a pointer into the deeper files of this skill so nothing here duplicates them.

This file is the question layer of the collestor-debug skill. The laws in [debugging-laws.md](../laws/debugging-laws.md) say why the method holds, the rule catalog in [debug-rule-catalog.md](../rules/debug-rule-catalog.md) says what to type next, the worksheets in [debug-checklists.md](../checklists/debug-checklists.md) turn each phase into marks, and the worked investigations in [rca-case-studies.md](../examples/rca-case-studies.md) show whole sessions end to end. Read here when you need the next move, not the theory.

## Table of contents

- [1. Reproduction](#1-reproduction)
- [2. Evidence collection](#2-evidence-collection)
- [3. Hypotheses](#3-hypotheses)
- [4. Experimentation](#4-experimentation)
- [5. Root cause](#5-root-cause)
- [6. Regression testing](#6-regression-testing)
- [7. Environments](#7-environments)
- [8. Tooling](#8-tooling)
- [9. Troubleshooting](#9-troubleshooting)
- [10. Index by situation](#10-index-by-situation)
- [11. The question index](#11-the-question-index)
- [12. The one-page session card](#12-the-one-page-session-card)
- [13. Answer patterns worth memorizing](#13-answer-patterns-worth-memorizing)
- [14. A phrasing bank for incident channels](#14-a-phrasing-bank-for-incident-channels)
- [15. Weak versus strong pairs](#15-weak-versus-strong-pairs)
- [16. Glossary](#16-glossary)
- [17. Reading order by time available](#17-reading-order-by-time-available)
- [18. Cross-references to the rest of the skill](#18-cross-references-to-the-rest-of-the-skill)
- [19. Question intake and where this FAQ ends](#19-question-intake-and-where-this-faq-ends)
- [20. Audit your last session](#20-audit-your-last-session)
- [21. Common objections and answers](#21-common-objections-and-answers)
- [22. The severity decision card](#22-the-severity-decision-card)
- [23. Session anti-patterns](#23-session-anti-patterns)
- [24. Training drills](#24-training-drills)
- [25. Maintenance notes](#25-maintenance-notes)
- [26. Before your next session: the ninety-second warmup](#26-before-your-next-session-the-ninety-second-warmup)
- [27. A closing note](#27-a-closing-note)

## 1. Reproduction

Reproduction is the foundation: an unreproducible bug cannot be verified as fixed. The nine answers here cover the record you keep before touching anything, the triggers you build for intermittent, timed, concurrent, and data-shaped bugs, and the honest fallback when no trigger exists.

### Q 1: What goes into a reproduction record before I touch any code?

Five facts another engineer could replay: exact steps, environment, input data, timing, and observed versus expected behavior. Write the record before changing anything; it is also what makes the eventual fix verifiable, because the fix is proven against this exact record.

```text
Steps:       POST /api/checkout twice within 400 ms, same cart
Environment: prod-eu, api v2026.3.7, postgres 15.6, 2 replicas
Input:       cart 55231, coupon WELCOME10, user 8812 (fixture copy)
Timing:      second POST arrives 380 ms after the first
Observed:    two charge rows of 42.00 each
Expected:    one charge of 42.00; idempotency key absent in request
```

Missing timing and input is the usual reason "cannot reproduce" gets written: those two facts are what turn a report into a trigger. If a fact is unknown, write "unknown" rather than guessing silently. The reproduction checklist in [debug-checklists.md](../checklists/debug-checklists.md) is the printable version of this record.

### Q 2: The bug report is one vague sentence. How do I get a reproduction out of it?

Convert the report into artifacts, not more questions. Ask the reporter for the cheapest evidence first -- a screenshot, an approximate time, a request ID -- then hunt that window in the logs yourself before asking anything else.

```bash
# anchor on the reported moment, not on a description
rg "2026-03-14T09:4[12]" logs/api.log | rg "8812|55231|checkout"
# then reply with one targeted question, not a questionnaire:
#   "request c7f19e at 09:41:22 -- is this the one?"
```

Produce your best-guess reproduction and show it back: "this is what I think you did, correct me." Two or three rounds of that converge faster than any form. If the reporter cannot give a timestamp, ask what they clicked immediately before the surprise; the preceding action usually carries the trigger.

### Q 3: The bug is intermittent. How do I find the conditions and a failure rate?

Intermittent means some variable is uncontrolled: ordering, timing, data, concurrency, or environment. Measure the rate first, because the rate decides whether any experiment has a chance to fail at all.

```bash
# measure the failure rate: 30 identical runs
for i in $(seq 1 30); do
  npm test -- --filter=tax-suite >> run.log 2>&1
  echo "run $i exit=$?" >> run.log
done
rg -c "exit=1" run.log   # failures out of 30
```

Then vary one suspected condition per batch: order with `--randomize`, time with a faked clock, load with two concurrent clients. A 1-in-30 flake needs roughly 90 runs per batch before a batch result means anything; a 1-in-3 flake needs 9. The intermittent-failure worksheet in [debug-checklists.md](../checklists/debug-checklists.md) tracks exactly this loop.

### Q 4: How do I reproduce with production-shaped data without copying user data?

Take shape, not content: schema, distribution, cardinality, and the specific corner values the bug touches. Copy only the rows involved in the incident by identifier, mask the rest, and keep everything inside the secured staging area.

```sql
-- pull only the incident's rows plus a band of shape around them
CREATE TABLE staging_orders AS
SELECT * FROM orders WHERE id IN (88412, 88413);
```

```bash
# synthetic bulk data at realistic scale, seeded for repeatability
pgbench --initialize --scale=40
```

Never paste a production dump onto a laptop. If the bug only fires on real skew -- say one tenant holding 40 percent of the rows -- reproduce that skew deliberately; the skew is evidence, not an inconvenience. Failure case libraries in [failure-case-library-part-01.md](../examples/failure-case-library-part-01.md) list the data shapes behind common database symptoms.

### Q 5: The bug depends on the clock. How do I reproduce it without waiting?

Freeze or shift time instead of waiting. Pick the tool by layer: an injected fake clock in tests, `faketime` for a binary you cannot edit, `TZ` for zone bugs, and a scheduled staging run for boundaries you cannot fake.

```bash
# shift the whole process: invoice due dates land in the past
faketime '2026-01-01 08:00:00' ./run-invoice-batch.sh

# timezone bug: same service, three zones, side by side
TZ=Pacific/Kiritimati ./api &
TZ=UTC ./api &
TZ=America/Los_Angeles ./api &
```

In tests, inject the clock -- Jest fake timers, `freezegun` in Python, a `Clock` interface in Go -- so the boundary is a parameter, not a date. If time cannot be controlled at all, schedule the trigger against the real boundary (midnight UTC, DST switch, leap day) in staging and record the run. Case 07 in [rca-case-studies.md](../examples/rca-case-studies.md) is a weekly-signup timestamp bug found this way.

### Q 6: How do I force a race condition to happen on demand?

Make the interleaving explicit. Name the two operations, mark the shared step, then synchronize both sides at that step so they arrive together instead of hoping they will.

```bash
# two clients fire the same protected operation simultaneously
( curl -s -XPOST localhost:8080/refund -d '{"order":88412}' ) &
( curl -s -XPOST localhost:8080/refund -d '{"order":88412}' ) &
wait
psql -c "select amount, created_at from refunds where order_id=88412;"
# two rows: the check-then-act lost the race
```

In tests, replace sleeps with awaitable barriers so the interleaving is deterministic, not lucky. If the race cannot be forced, add structured evidence and wait for a real occurrence rather than "fixing" blind -- the race playbook in [playbooks.md](../references/playbooks.md) ranks the causes (unguarded check-then-act first) and shows the idempotency-key fix pattern.

### Q 7: I only have a stack trace or crash dump. How do I get a reproduction from it?

Read the trace for three things: the operation, the input shape, and the version. Then rebuild those three; the frames below your code matter less than the arguments that reached them.

```text
SIGSEGV in native_copy()                      <- symptom, not cause
  at libjpeg.so (unknown)                     <- library + ABI matter
  at ImagePipeline.decode      Pipeline.kt:212
  at FeedAdapter.onBind        FeedAdapter.kt:88
  report: 12 MP photo, Android 15, arm64-v8a  <- rebuild these inputs
```

Reproduce the outermost named input first: same image dimensions, same format, same device profile. An `adb bugreport` and the tombstone give the ABI and memory state; a minidump gives module versions. The 64-bit-ABI crash in case 08 of [rca-case-studies.md](../examples/rca-case-studies.md) reproduced only after the ABI was matched, not the image.

### Q 8: I still cannot reproduce it after hours. What do I record instead of a reproduction?

Record the negative result with reproduction-grade rigor: what you tried, under what conditions, and what instrumentation is now armed for the next occurrence. This is a deliverable, not a defeat.

```text
Repro attempts (none succeeded):
  1. 30x tax-suite runs, shuffled order   -> 30 pass
  2. staging replay of order 88412        -> pass
  3. prod-shaped data at 40x scale        -> pass
Armed: corr-id echo + request dump at WARN+ in prod (flag: dbg-checkout)
Watch: alert "refund-two-rows" fires -> run sheet 8 in debug-checklists.md
```

An unreproducible bug cannot be verified as fixed, so the tripwire replaces the patch as the deliverable. Law 1 in [debugging-laws.md](../laws/debugging-laws.md) explains why faking a fix here is the expensive path, and Q 72 in this file is the full playbook for the unreproducible case.

### Q 9: The reproduction works manually. How do I turn it into a permanent test?

Freeze every variable the manual reproduction depended on: seed, clock, fixture, and ordering. The test must fail before the fix and pass after, or it is not a regression test -- it is decoration.

```javascript
it("charges once for a double-submitted checkout", async () => {
  const cart = seededCart(55231);            // fixed seed, no shared state
  clock.install({ now: new Date("2026-03-14T09:40:00Z") });
  const [a, b] = await Promise.all([         // the forced interleaving
    post("/checkout", bodyOf(cart)),
    post("/checkout", bodyOf(cart)),
  ]);
  expect(chargesFor(cart)).toHaveLength(1);  // the observed bug, asserted
});
```

Keep the scenario in the test name or an adjacent comment so the next engineer knows what the test guards. Section 7 of [debug-checklists.md](../checklists/debug-checklists.md) marks the rest of the regression gate, including where the test belongs when the bug crossed layers.

## 2. Evidence collection

Evidence comes before hypotheses and before any code change. The ten answers here cover the first hour, capture without a target, correlation IDs, state that perishes, reading stack traces honestly, environment diffs, bisect, suspect ranking, network capture, and the handoff record.

### Q 10: What belongs in the first hour of evidence collection on a fresh incident?

Collect in order of perishability: state that changes first, then logs around the first occurrence, then change history, then metrics. Nothing is edited until these are captured, because most evidence degrades or disappears while you investigate.

```bash
git log --oneline --since="48 hours ago" | head -20          # prime suspects
kubectl logs deploy/checkout --since=2h --tail=2000 > evidence-api.log
kubectl get events --sort-by=.lastTimestamp | tail -30       > evidence-events.txt
psql -c "select * from refunds where created_at > now() - interval '2h';" \
     > evidence-rows.txt
```

Copy or hash the files into the incident folder immediately; live logs rotate and rows get updated. The evidence band of the rule catalog (R-DBG-11 to R-DBG-20 in [debug-rule-catalog.md](../rules/debug-rule-catalog.md)) formalizes this, including what MUST be captured before any code change.

### Q 11: I do not know what to look for in the logs. How do I capture without a target?

Capture wide, filter late, and anchor every query to a time window and a correlation ID. Grep for the user-visible symptom words first, then widen to the surrounding minutes; do not start from the most verbose subsystem.

```bash
# anchor: everything in the three minutes around the report
awk '/09:41:00/,/09:44:00/' api.log > window.log
rg -i "error|timeout|denied|500" window.log | sort | uniq -c | sort -rn | head
```

The frequency table is the signal: a normal night has a stable per-pattern count, and the broken night has a spike. If logs lack request IDs, that absence is itself a finding -- record it and fix the logging as part of the incident, which is the point of the log-first law in [debugging-laws.md](../laws/debugging-laws.md).

### Q 12: How do I stitch one request across services with a correlation ID?

Propagate one ID through headers, log it at every hop, then collect by it in order. If it is missing, find the ingress record first -- the gateway usually injects one even when the services do not.

```bash
grep -h "c7f19e" gateway.log | head -2
grep -h "c7f19e" api.log     | head -3
grep -h "c7f19e" billing.log | head -3
```

```text
09:41:22.301 api     corr=c7f19e POST /checkout 200 in 212ms idem=missing
09:41:22.480 billing corr=c7f19e charge created amount=42.00 attempt=1
09:41:22.655 api     corr=c7f19e POST /checkout 200 in 566ms idem=missing
```

The excerpt above already shows the cause: two requests, no idempotency key, two charges. A missing ID is a finding in itself: record it and add propagation, or every future incident of this class starts blind. Case 03 in [rca-case-studies.md](../examples/rca-case-studies.md) shows a cross-service hunt done exactly this way.

### Q 13: Which database state must I capture before it changes?

The rows involved, their history columns, sequence positions, and anything your fix will overwrite. Capture to files, not to memory, and stop writes to the affected rows if you can.

```sql
\o evidence-order-88412.txt
SELECT * FROM orders WHERE id = 88412;
SELECT * FROM order_items WHERE order_id = 88412;
SELECT * FROM audit_log WHERE entity = 'order:88412'
  ORDER BY at DESC LIMIT 20;
\o
```

For corruption cases, snapshot before any repair, because the repair destroys the evidence. The data-corruption checklist in [debug-checklists.md](../checklists/debug-checklists.md) is the worksheet for exactly this, and its first item is "stop writes if you can".

### Q 14: How do I read a stack trace without being misled by it?

Trust the top frame for where, the message for what, and nothing in the trace for why. The trace shows the path that unwound, not the decision that went wrong; the bug is usually in a caller that passed bad data, not at the line that crashed.

```text
TypeError: Cannot read properties of undefined (reading 'id')
    at formatAddress (invoice/render.ts:118:22)
    at renderInvoice (invoice/render.ts:64:9)
    at POST /invoice (routes/invoice.ts:31:14)
```

Ask what `render.ts:118` needed -- an `address` object -- then ask who can pass an invoice without one: the route accepted a draft invoice. The fix lands at the boundary that allowed it, not at line 118 where it crashed. "Where did it stop" is the only question a trace answers; "who let the empty value in" is answered by reading the path from the entry point down.

### Q 15: How do I diff a broken environment against a working one?

Enumerate the inputs that make an environment -- image versions, env vars, config files, dependency versions, data shape, clocks -- and diff them pairwise instead of eyeballing dashboards.

```bash
docker image ls --format '{{.Repository}}:{{.Tag}}' | sort > imgs.txt
env | sort > env.txt
diff imgs.txt imgs.good.txt
diff env.txt env.good.txt
```

```bash
# dependencies, where most drift hides
pip freeze > reqs.txt          # or: npm ls --depth=0
diff reqs.txt reqs.good.txt
```

Whatever the diff shows is your hypothesis list, ordered by blast radius. Case 05 in [rca-case-studies.md](../examples/rca-case-studies.md) is a prod-only 401 whose entire environment diff was one rotated secret that staging had already received.

### Q 16: How do I bisect to the change that introduced a bug?

When the regression window is known, bisect replaces archaeology with a search. Automate the good/bad judgment so the run is hands-off and the result is a commit, not a suspicion.

```bash
git bisect start HEAD v2.14.0        # bad now, good at the release tag
git bisect run npm test -- --filter=tax-suite
# ... "abc1234 is the first bad commit"
git bisect log > bisect-log.txt      # keep for the incident record
```

The judgment command must be fast and deterministic: one test file, not the whole suite. If the bug needs data the test cannot build, run the manual reproduction at each step and answer `git bisect good|bad` by hand -- slower, but the same search. Evidence collected before bisecting still matters; bisect finds the change, not the cause.

### Q 17: Which recent changes are the prime suspects, and how do I rank them?

Rank by exposure: changes on the failing path outrank changes near it, which outrank infrastructure changes that touch everything. Recency is a tiebreaker, not the ranking itself.

```bash
git log --oneline v2.14.0..HEAD -- src/checkout/   # on the path: rank 1
git log --oneline -5 -- src/billing/               # adjacent: rank 2
git diff v2.14.0..HEAD --stat | tail -5            # blast radius check
```

A three-day-old rename inside a shared util can outrank a one-hour-old edit to an unrelated handler, because it is on the path and everything downstream recompiled against it. While ranking, compare the symptom against the short symptom-cause pairs in [failure-case-library-part-01.md](../examples/failure-case-library-part-01.md) and its three sibling parts; a match moves that hypothesis up.

### Q 18: How do I capture the network traffic behind a failing request?

Capture at the layer you control. App-level echo survives TLS and is usually enough; packet captures add timing and retransmit truth; full payload inspection needs a proxy that terminates TLS.

```bash
# app-level echo first (cheapest, works through TLS)
curl -sv -o /dev/null https://staging.example.com/api/checkout \
  -d @body.json 2>&1 | rg "^> |^< "
# packets, if you need timing and retransmits
tcpdump -i any host db.internal and port 5432 -w pg.pcap
```

For HTTPS payloads, point `mitmproxy` at the staging client with a test CA, or enable body echo behind a debug flag. Keep captures off shared drives -- they contain payloads -- and tie each capture to a correlation ID and window per the evidence rules in [debug-rule-catalog.md](../rules/debug-rule-catalog.md), or it is noise, not evidence.

### Q 19: How do I hand evidence to the next engineer so they never repeat the session?

Write the session log as you go, not after. The minimum viable handoff is the reproduction record, the evidence files, the hypothesis table with verdicts, and what instrumentation is armed.

```text
Session log -- checkout double charge (INC-1403)
Repro:      repro.md (manual, 1-in-2 with a 380 ms gap)
Evidence:   evidence-api.log, evidence-rows.txt, pg.pcap
Hypotheses: H1 idempotency key missing (CONFIRMED by log excerpt)
            H2 payment gateway retry (REJECTED: single gateway call)
            H3 client double submit (open; tracked as UI-401)
Armed:      dbg-checkout flag on; alert refund-two-rows
Next:       server-side idempotency; UI disable-while-pending
```

The hypothesis table with verdicts saves the most time: dead ends are expensive knowledge, and unrecorded dead ends get re-walked. The post-incident checklist in [debug-checklists.md](../checklists/debug-checklists.md) folds this log into the incident record at the end.

## 3. Hypotheses

The entry point demands at least three plausible causes, ranked. The eight answers here cover generating them, ranking them, making them falsifiable, untangling predictions that collide, escaping a pet theory, using repeated failures as a filter, knowing when to instrument instead, and keeping a log that survives interruption.

### Q 20: How many hypotheses do I need, and how do I generate more than my first hunch?

Three, minimum, because one hypothesis is a guess and two are a coin flip. Generation beats inspiration: sweep the layers (client, network, service, database, config, data), sweep the recent changes per layer, and sweep the known failure classes.

```text
Symptom: checkout 500s on retryable orders
H1  idempotency key missing at the API boundary        (data flow)
H2  gateway timeout re-raised as 500 instead of 503    (error mapping)
H3  config change removed the retry budget             (change sweep)
H4  order rows locked by the nightly backfill job      (state sweep)
```

Sweeps produce candidates mechanically, so you never present one hunch as the whole hypothesis space. Compare each candidate against the symptom-cause pairs in [failure-case-library-part-01.md](../examples/failure-case-library-part-01.md) and siblings: a library match jumps the queue because its trigger is already documented.

### Q 21: How do I rank hypotheses cheaply?

Rank on two axes: support from evidence already collected, and cost of the experiment that would test it. Evidence that actively contradicts a hypothesis retires it; evidence that merely fails to support it leaves it ranked but unproven.

```text
H   Evidence for   Evidence against   Cost to test   Verdict
H1  none           none               low (read log)  OPEN, test first
H2  none           none               med (repro)     OPEN
H3  strong         none               low (read cfg)  test first
H4  none           backfill paused    high (schedule) parked
```

Test cheap-and-supported first: H3 and H1 in the table cost a file read each, and either result reorders the list. This ranking table is the same one the hypothesis checklist in [debug-checklists.md](../checklists/debug-checklists.md) asks you to fill, so fill it there and link it from the ticket.

### Q 22: What makes a hypothesis falsifiable?

A hypothesis is falsifiable when it predicts an observation that differs depending on whether it is true. "Something is wrong with caching" predicts nothing; rewrite it until it does.

```text
Not testable:    the cache is stale
Testable:        prod cache TTL is 0, so every read misses and
                 re-queries; prediction: redis TTL for key
                 "orders:*" is 0 and MISS rate is ~100% in prod,
                 near 0% in staging
Falsifier:       TTL is 30 in prod too, or MISS rate is 4%
```

If you cannot write the prediction and its falsifier in two lines, you have a theme, not a hypothesis. The hypothesis-design band of [debug-rule-catalog.md](../rules/debug-rule-catalog.md) (R-DBG-21 to R-DBG-30) carries the full wording rules, including the requirement that the falsifier be observable in the environment you can reach.

### Q 23: Two hypotheses predict the same result. How do I design around that?

Find the divergence point: a second observable where the predictions differ. If no such observable exists in any environment you can reach, the two hypotheses are the same hypothesis wearing different words.

```text
H1 stale cache entry      and  H2 wrong DB value
  both predict: API returns the old address

Divergence: read the DB directly, bypassing the cache
  if DB is new and API is old  -> H1 confirmed
  if DB is old                 -> H2 confirmed (cache was innocent)
```

```bash
psql -c "select address from customers where id=8812;"   # bypass cache
redis-cli GET "address:8812" | head -1                   # cache side
```

Designing the divergence before running anything is what makes an experiment worth running; a shared-prediction experiment burns a deploy and teaches nothing. The entry point states this as "if two hypotheses predict the same result, the experiment is useless" -- this answer is the concrete form.

### Q 24: I have fallen for a pet theory. How do I escape it?

Budget the hunch, then force the inversion. Give the pet theory exactly one experiment and a time box; write its falsifier before running anything; and ask what you would expect to see if it were false -- then go look at that.

```text
Pet theory: the new ORM version breaks writes   [budget: 1 exp, 45 min]
Falsifier:  write succeeds in staging on the same ORM version
Result:     write succeeds -> theory retired, move to H2
Guardrail:  peer review of the hypothesis table before the next
            experiment (they ask "what would disprove this?")
```

The hunch budget law in [debugging-laws.md](../laws/debugging-laws.md) exists because unspent conviction always finds another experiment; a fixed budget makes the cost visible. A peer reading the table cold catches the missing falsifier faster than you will -- review is cheap, tunnel vision is not.

### Q 25: How does the two-failure law help separate signal from noise?

One failure is ambiguous: it mixes your bug with whatever else was true that day. Find the second occurrence and intersect the conditions; what the two incidents share is the condition, and what differs is noise.

```text
Incident A: 502s, prod-eu, deploy v2.14, high traffic, Tuesday
Incident B: 502s, prod-us, deploy v2.13, low traffic, Saturday
Shared:     both after LB idle-timeout change        <- condition
Different:  version, region, traffic, day            <- noise
```

The intersection survives even when the obvious suspect does not: here the deploy version was different in both failures, which retires any "v2.14 broke it" hypothesis before a single experiment runs. Law 13 in [debugging-laws.md](../laws/debugging-laws.md) states the principle; case 06 in [rca-case-studies.md](../examples/rca-case-studies.md) is a full investigation where two disagreeing idle timeouts were only found by intersecting two incidents.

### Q 26: When do I stop generating hypotheses and go instrument instead?

When no remaining hypothesis has observable predictions, or when every one has been rejected and the symptom persists. Instrumentation is the experiment that gathers evidence instead of testing a prediction, and it is a legitimate move, not a confession of failure.

```javascript
// one line, at the boundary where the value goes wrong
log.warn("invoice.bound", { corr, invoiceId,
  address: invoice?.address ?? null,          // H1: missing address
  renderedBy: "render.ts:118",                // H2: renderer bug
});
```

Ship it behind a debug flag, wait for a real occurrence, then regenerate hypotheses from what it captures. This is the honest fallback path for the unreproducible bug: the entry point's workflow says "if it cannot be reproduced, instrument the code and wait for the next occurrence," and Q 72 in this file is the full playbook.

### Q 27: How do I keep a hypothesis log that survives interruption?

One line per hypothesis, fixed fields, stored where the incident lives -- not in your terminal scrollback or your head. The log is what lets you resume after a weekend or hand the session to someone else mid-stream.

```text
# HYPOTHESES.md -- INC-1403, updated 2026-03-14 11:40 by kam
H1 idem key missing      OPEN     predicted: 2 charges/2 posts  exp: log grep
H2 gateway retry         REJECTED evidence: billing.log single call
H3 client double submit  OPEN     predicted: 2 requests in nginx exp: access log
NEXT: grep nginx access log for order 88412 (5 min)
```

Statuses are only OPEN, CONFIRMED, and REJECTED -- "probably" is not a status. Update the log immediately after each experiment, while the result is unambiguous; a log reconstructed from memory after lunch is a new hypothesis, not a record. The workflow card in [debugging-and-rca-skills.md](../workflows/debugging-and-rca-skills.md) names the log as a standard, and Q 19 shows the same table in the handoff format.

## 4. Experimentation

Experiments distinguish hypotheses; everything else is stirring. The eight answers here cover choosing the cheapest separating experiment, changing one variable under pressure, using flags, running experiments in production safely, recording results so they survive, reacting to surprise, budgeting, and reverting cleanly.

### Q 28: What is the cheapest experiment that separates my hypotheses?

Climb the cost ladder until you find the first rung that produces a divergence between your hypotheses. Reading a value costs nothing; a deploy costs a build, a review, and an incident window.

```text
Ladder, cheapest first:
1. read:   config value, DB row, redis key, header dump
2. query:  logs by corr id, metrics by window
3. toggle: feature flag, env var on your own machine
4. build:  instrumented run locally, test with forced interleaving
5. deploy: canary with the instrumented build
```

```bash
# rung 1 example: does prod really have the suspect TTL?
redis-cli -h prod-cache TTL "orders:88412"
```

A hypothesis that survives rungs 1 through 3 untouched is usually wrong or under-specified; re-read it before spending rung 5. The experimentation band of [debug-rule-catalog.md](../rules/debug-rule-catalog.md) (R-DBG-31 to R-DBG-40) makes "cheapest distinguishing experiment" a MUST for exactly this reason.

### Q 29: How do I change one variable at a time when everything is on fire?

Write the current state down, change exactly one thing, observe with the same instrument as before, and record both outcome and revert path. Under pressure the failure mode is three changes in one command and a result nobody can attribute.

```text
Exp 1  var: cache TTL 0 -> 30   obs: MISS 100% -> 3%   effect: none
Exp 2  var: retry budget 3 -> 0 obs: 500s unchanged    effect: none
Exp 3  var: rollback v2.14      obs: 500s stop          effect: YES
```

One row per experiment, and a "no effect" row is a kept result, not a wasted one -- it retires a hypothesis. If a change cannot be isolated (the deploy carries two fixes), say so in the row and treat the result as a combined signal, then separate them with the next two experiments.

### Q 30: How do I use feature flags as debugging experiments?

A flag turns a hypothesis into a cohort split: run the suspect behavior on a fraction of traffic with everyone else untouched, and compare. The flag is the variable knob that makes one-variable-at-a-time possible in production.

```text
Flag: checkout-new-pricing
Plan: 5% canary for 1h -> compare error rate and charge count
      vs the 95% control cohort, same window
Kill: flag off reverts behavior in seconds, no deploy
Evidence: metrics split by cohort label "flag=checkout-new-pricing"
```

```bash
curl -s localhost:9090/metrics | rg 'checkout_errors\{flag='
```

Keep debug flags separate from release flags and name them, or you will ship an investigation by accident. Case 11 in [rca-case-studies.md](../examples/rca-case-studies.md) shows a flag-guarded rollout where the canary comparison was the experiment that decided.

### Q 31: How do I run an experiment in production without making it worse?

Bound the blast radius first: smallest cohort, one instance, dry-run mode where the suspect path logs instead of writes, and a kill switch you have actually tested. An experiment that can corrupt data needs a dry run, not a canary.

```text
1. dry-run:  log the would-be write, do not write       (zero risk)
2. single:   one instance behind a header split         (one user)
3. canary:   5% cohort, error-rate alert armed          (bounded)
4. kill:     flag off rehearsed in staging first        (escape)
```

If none of the four is available, the experiment is not safe enough for production -- build the dry run first; that build is often half the fix. The release-side controls live in `collestro-ship`; from this file the nearest pointer is the production-readiness checklist in [../../collestro-ship/checklists/103-production-readiness-checklist.md](../../collestro-ship/checklists/103-production-readiness-checklist.md).

### Q 32: How do I record an experiment so its result means something later?

Pre-register before running: hypothesis, prediction, the one variable, and the observation method. Fill in the result and verdict immediately after. An experiment recorded after the fact reads like a justification, not a test.

```text
EXP-03  var: cache TTL 0 -> 30        date: 2026-03-14 10:12
hypothesis: H1 stale cache
prediction: if H1, 500s drop to baseline within 10 min
observation: error-rate dashboard, window 10:00-10:30
result:     500s unchanged (14/min -> 14/min)
verdict:    H1 REJECTED; next: H2 gateway retry, EXP-04
```

The verdict vocabulary is the same as the hypothesis log in Q 27, so the two files stay in sync. The record is short on purpose: five lines per experiment keeps the loop fast, and the full narrative belongs in the post-incident document, not here.

### Q 33: An experiment surprised me. What now?

A surprise is new evidence, not a failure. Stop, add it to the evidence pile, and re-rank the hypothesis table before running anything else; the worst move is squeezing the surprise into the pet theory.

```text
EXP-04 result: disabling retries did NOT stop the 500s
expected: 500s stop if H2 (gateway retry)
surprise: failures continue with retries off
updated:  H2 REJECTED; new H5: timeout is downstream of the
          retry layer (db pool exhaustion) -- rank 1
```

Surprises usually mean the causal chain is one hop longer than modeled: the retry is not the problem, the thing the retry hits is. Re-run the sweeps from Q 20 with the new fact included; the new hypothesis often comes from the change sweep rather than from inspiration.

### Q 34: How do I budget experiments on a stubborn bug?

Set the hunch budget before you start: a fixed number of intuition-driven experiments and a clock. When the budget is spent, stop experimenting and switch to the systematic sweep -- every layer, every variable, in order.

```text
Budget card -- INC-1403
hunches allowed: 3      clock: 90 min
spent: EXP-01 flag timing (dead), EXP-02 GC theory (dead)
       EXP-03 dns theory (dead) -> BUDGET SPENT
switch: full sweep client->gateway->api->db->data,
        one variable each, log every row
```

The budget turns "I have been poking at this for six hours" into a countable fact, and the switch is a rule, not a mood. Law 10 in [debugging-laws.md](../laws/debugging-laws.md) states the principle; Q 78 covers the same mechanism from the time-boxing side.

### Q 35: How do I revert an experiment cleanly?

Track every experimental change -- code, config, flags, data -- with its revert command, and unwind in reverse order. Then prove the baseline is back by re-running the original reproduction before the next experiment starts.

```text
Stack of changes (revert in this order):
3. EXP-03 cfg  LOG_LEVEL=debug      revert: set LOG_LEVEL=info
2. EXP-02 flag dbg-checkout=on      revert: flag off
1. EXP-01 cfg  cache TTL 30         revert: TTL 0  (was prod value)
Baseline check: repro.md steps -> observed bug returns? yes/no
```

The baseline check is the step teams skip and regret: without it, experiment N+1 inherits experiment N's residue and every later result is contaminated. The one-variable law in [debugging-laws.md](../laws/debugging-laws.md) is what this checklist enforces mechanically.

## 5. Root cause

The fix must land on the cause, and the cause must be stated so it can be acted on. The nine answers here cover separating trigger from cause, choosing the depth of the why-chain, proving the fix addressed the cause, handling process-level causes, writing actionable statements, juggling several contributing causes, deciding when a workaround is right, converting causes into guardrails, and running the debrief.

### Q 36: How do I tell the trigger from the root cause?

Ask what changed at the moment of failure (the trigger) and what made failure possible at all (the cause). The deploy that preceded an outage is usually the trigger; the missing test, missing guardrail, or wrong design is usually the cause.

```text
Trigger:  deploy v2.14 activated the new pricing path
Cause:    the new path skips the idempotency check the old
          path had -- nobody ported it
Why:      the check lived in a component, not in the contract;
          porting checklist had no "invariants" item
```

The trigger explains "why today"; the cause explains "why ever". Fixes aimed only at the trigger (roll back) are legitimate incident response, but they are not fixes until the cause is patched and the regression test exists. Root-cause recursivity, law 15 in [debugging-laws.md](../laws/debugging-laws.md), is the "ask why until actionable" engine behind this split.

### Q 37: How deep should the five-why chain go before I stop?

Stop at the first actionable layer: a change that is actually implementable this quarter. One layer deeper than that, causes turn into philosophy ("humans make mistakes") and the action list dies.

```text
500s on double submit
why 1: two charges          -> no idempotency check on new path
why 2: check not ported     -> porting checklist lacks invariants
why 3: checklist written    -> no owner for contract migrations
STOP:  action = add invariants item + owner (actionable)
(one more why: "teams forget" -> not actionable, stop)
```

The chain is a ladder, not a depth gauge. If a why cannot be answered with a nameable artifact -- a missing test, a missing review step, a wrong default -- you have left the evidence behind and are writing an essay. The fix checklist in [debug-checklists.md](../checklists/debug-checklists.md) marks "cause is actionable" as an exit item for exactly this reason.

### Q 38: The fix works. How do I prove it fixed the cause and not the symptom?

Re-run the original reproduction against the fix, then run the falsifier from Q 22 in reverse: the prediction that defined the cause should now fail. If only the symptom vanished and the predicted mechanism still operates, you patched the display, not the disease.

```text
Cause prediction was: prod TTL is 0, so every read misses
After fix:            TTL is 30, MISS rate 2%    <- mechanism gone
Repro (double post):  one charge                 <- symptom gone
Regression test:      charges-once test green    <- guard installed
```

All three lines must hold. If the repro stops failing but the mechanism prediction still succeeds, the symptom found another exit -- look for the new exit before declaring done. The cannikin law in [debugging-laws.md](../laws/debugging-laws.md) states that an unverified fix is not a fix; this triple check is the verification.

### Q 39: The root cause is a process gap, not a code defect. What does the fix look like?

Name the gap as an artifact that can exist or not exist: a missing checklist item, an absent review step, an unowned rotation. Then add it where the gap let the bug through, and verify it the same way you verify code -- by replaying the old path against the new guard.

```text
Gap:      porting checklist has no invariants item
Fix:      checklist gains "list invariants of the replaced
          component and port each" with a named owner
Verify:   replay the ORM port against the new checklist ->
          the idempotency invariant now surfaces in review
Evidence: the porting PR shows the checklist run
```

Process fixes fail silently when they are written as advice; they hold when they are checkable by an outsider, which is the law-versus-rule distinction from [debugging-laws.md](../laws/debugging-laws.md). Pair every process fix with the code fix that closes today's instance -- process alone leaves the live defect open.

### Q 40: What makes a root cause statement actionable?

A subject, a mechanism, and a changeable condition. Test any draft by asking: could a competent engineer who was not in the room change something based on this sentence alone?

```text
Not actionable:  flaky infrastructure caused the timeouts
Actionable:      the payment gateway client has no timeout,
                  so hung connections hold worker threads until
                  the pool drains; fix = 3s timeout + retry cap
```

The weak version assigns an adjective; the strong version names the component, the mechanism, and the fix. If two mechanisms are plausible, the statement is not done -- keep digging or state both with the evidence that separates them. The post-incident checklist in [debug-checklists.md](../checklists/debug-checklists.md) reviews cause statements with exactly this question.

### Q 41: Several causes contributed at once. How do I handle them without a 40-item action list?

Rank contributors by how much of the failure each explains, fix the top two or three, and record the rest as accepted risks with an owner. An action list nobody reads is a liability, not diligence.

```text
Contributors (ranked by explanatory power):
1. no idempotency on new path   FIX: add key + unique index
2. no integration test on port  FIX: contract test on checkout
3. alert fired 4h late          ACCEPT for now, owner: ops,
                                revisit next quarter
```

Each fix keeps its own regression test and evidence block; accepted risks get a date and a name. Case 04 in [rca-case-studies.md](../examples/rca-case-studies.md) is a multi-cause regression (major ORM upgrade) handled exactly this way, with the dead hypotheses recorded alongside the fixes.

### Q 42: When is a workaround the right answer?

When the trigger is live in production and the cause needs a slower fix: ship the workaround to stop the bleeding, file the cause fix as its own tracked change, and give the workaround an expiry. The failure mode is workarounds that quietly become the architecture.

```text
Workaround (now):  gateway client timeout 3s + retry cap
                   live in prod within the hour
Cause fix (PR-882): connection pool guard + backpressure
                   scheduled this sprint
Expiry:            workaround removed when PR-882 ships;
                   flagged "temporary" in config comments
```

A workaround without an expiry is a second system waiting to surprise the next engineer. Record both in the incident record: what stopped the pain, what fixes the disease, and the date the scaffolding comes down.

### Q 43: How do I turn a code-level cause into a missing guardrail?

Ask what automated check would have caught this before it shipped: a test, a type, a lint rule, a schema constraint, an alert. Then install the cheapest guard that catches the class, not just the instance.

```text
Instance: null address crashed the invoice renderer
Class:    invoice built from a draft must carry an address
Guards, cheapest first:
  - DB:  not null constraint on orders.address_id
  - API: 422 response when address missing (contract test)
  - UI:  disabled submit until address chosen
Installed: DB constraint + contract test
```

Law 9 in [debugging-laws.md](../laws/debugging-laws.md) says every bug is a missing test; this is the operational version -- choose the layer where the guard is cheapest and closest to the data. The failure case library pairs each symptom with its prevention line, which is a ready-made menu of guard candidates.

### Q 44: How do I run a 30-minute blameless debrief that produces actions?

Fixed agenda, fixed artifacts: ten minutes walking the timeline from the session log, ten minutes on the cause chain, ten minutes converting findings into owned actions. Blamelessness is enforced by reviewing conditions and artifacts, never decisions made with the information available then.

```text
0-10  timeline:  from evidence files + session log (read aloud)
10-20 cause chain: trigger / cause / why-chain (Q 36-37)
20-30 actions:   each one: owner, artifact, date, verify method
Template: sheet 9 (post-incident) in debug-checklists.md
```

Rules of the room: every action is checkable (a test, a doc, a guard), every action has one owner, and anything not owned is deleted rather than left as furniture. The debrief closes when the action list fits on one page and each line names its verification method.

## 6. Regression testing

Every fixed bug gets a test that would catch it, and the fix gets verified in the environment where it failed. The nine answers here cover what makes the test worth keeping, where it lives when the bug crossed layers, timing-sensitive and data-sensitive cases, class-level prevention, real-environment verification, the fix note, reviewing other people's fixes, and regression-by-upgrade.

### Q 45: What makes a regression test worth keeping?

Three properties: it fails on the old code, passes on the new code, and asserts the user-observable behavior rather than the repair's internals. A test that only passes proves nothing about what it guards.

```javascript
// guards: double-submit produced two charges (INC-1403)
it("charges once when checkout is submitted twice", async () => {
  await Promise.all([post("/checkout", body), post("/checkout", body)]);
  expect(await chargesFor(cartId)).toHaveLength(1);   // the bug itself
});
```

Verify the first property before merging: check out the parent commit, run the test, watch it fail, then apply the fix and watch it pass. The regression-test checklist in [debug-checklists.md](../checklists/debug-checklists.md) turns this into marks, including the "fails before" item that most skipped tests fail.

### Q 46: The bug crossed UI, API, and database. Where does the regression test live?

At the highest layer where the failure is deterministic and cheap to run, with thinner guards at each layer below. One end-to-end test plus one unit-level guard beats five overlapping end-to-end tests.

```text
E2E (slow, few):    double submit -> one charge, one email
API contract test:  second POST with same idem key -> same
                    response, no second charge
DB guard:           unique constraint on (order_id, idem_key)
```

The end-to-end test proves the user's experience; the lower guards prove the mechanism stays closed and fail with better error messages. The layer-by-layer recipes in `collestro-build`'s testing reference -- [../../collestro-build/references/testing.md](../../collestro-build/references/testing.md) -- show the shapes for each layer.

### Q 47: How do I write a regression test for a timing or race bug?

Encode the interleaving, not the timing. Sleeps re-flake; awaitable barriers, injected clocks, and forced step ordering make the once-racy path deterministic.

```javascript
it("applies one refund per order under concurrent calls", async () => {
  const gate = new Barrier(2);                    // both arrive together
  const [a, b] = await Promise.all([
    refund(orderId, { beforeSubmit: () => gate.arrive() }),
    refund(orderId, { beforeSubmit: () => gate.arrive() }),
  ]);
  expect(await refundRows(orderId)).toHaveLength(1);
});
```

If the interleaving cannot be forced in the test harness, replay the exact sequence at the lowest level you can control -- two transactions against a test container -- and cite the replay in the test comment. The race playbook in [playbooks.md](../references/playbooks.md) shows the barrier pattern and its transaction-level variant.

### Q 48: The trigger was customer data I cannot commit. How do I write the regression test?

Commit the shape, not the content: minimize the value until it still triggers, then embed the minimized value as a fixture with a comment naming the incident. If minimization fails, generate the shape at test time with a fixed seed.

```javascript
// minimized from INC-1403 (original: 14-line address with
// RTL script + zero-width joiner that broke the renderer)
const ADDRESS = { line1: "\u05D0\u200D", city: "x".repeat(255) };
```

Minimization is also diagnosis: each strip that keeps the bug alive narrows the cause. If the value cannot be minimized below a size that is safe to commit, keep the fixture in a private test-data store and have the test skip loudly when it is absent, stating why in the skip message.

### Q 49: How do I prevent the whole class of bug, not just this instance?

Step one layer up from the instance and ask what unvalidated assumption allowed it: an unchecked null, an unbounded cache, an unguarded check-then-act. Then install the guard that makes the assumption impossible or loud.

```text
Instance:  cache TTL 0 in prod caused the storm
Class:     cache config can silently degrade to no-TTL
Guard:     startup validation fails when cache TTL < 1s,
           plus a lint rule against hardcoded TTLs in call sites
```

The class guard usually costs an afternoon and prevents a family of incidents; the instance fix costs an hour and prevents one replay. The prevention lines in the failure case library are written exactly at class level -- mine them when choosing the guard.

### Q 50: How do I verify the fix in the environment where it failed?

Replay the original reproduction record in the original environment class: same data shape, same scale, same region, same clock. A fix verified only on a laptop is a hypothesis, not a fix.

```bash
# the record from Q 1, replayed in staging-prod-like
curl -s -XPOST https://staging.example.com/api/checkout -d @cart55231.json &
curl -s -XPOST https://staging.example.com/api/checkout -d @cart55231.json &
psql -h staging-db -c "select count(*) from charges where cart_id=55231;"
# expect: 1
```

If production verification is required, use the canary cohort and the correlation IDs of the original incident: find new requests matching the old fingerprint and confirm the signature is gone. The cannikin law in [debugging-laws.md](../laws/debugging-laws.md) makes this the closing gate of every fix.

### Q 51: What belongs in the fix note?

Four sections that a future reader can scan in one minute: symptom, cause, fix, prevention. The note is the artifact that stops the next engineer from repeating the investigation.

```text
Symptom:    double charges for double-submitted checkout
Cause:      new pricing path skipped the idempotency check
Fix:        check moved into the route contract; unique index
            on (order_id, idem_key); test charges-once
Prevention: porting checklist gains invariants item
Evidence:   INC-1403 session log, EXP-01..04, bisect log
```

Link the artifacts instead of pasting dumps: the session log, the bisect output, the marked checklist. The note goes in the PR or the incident record, wherever your team greps first -- discoverable beats thorough.

### Q 52: How do I review someone else's bug fix?

Review the fix against the reproduction, not against the diff alone: does the test fail before, pass after, assert behavior, and live at the right layer? Then check that the cause statement in the note matches the change actually made.

```text
Review checklist for a fix PR:
[ ] regression test fails on parent commit (author shows output)
[ ] test asserts the observed bug, not the repair
[ ] cause note and diff tell the same story
[ ] workaround (if any) has an expiry and an owner
[ ] fix verified in the original environment class
```

If the author cannot demonstrate "fails before", ask for the parent-commit run -- it is one command, and it is the difference between a test and a talisman. The review-side FAQ in [../../collestro-review/faq/review-faq.md](../../collestro-review/faq/review-faq.md) covers the review-craft side of the same conversation.

### Q 53: A dependency upgrade reintroduced an old bug. What now?

Treat it as a fresh regression with a known suspect: bisect the upgrade delta, then check whether the old regression test still exists and whether it was skipped, weakened, or scoped out.

```bash
git log --oneline -- tests/ | rg -i "idempot|charge"
git log -p --follow tests/charges-once.test.ts | rg -A3 "skip|only"
```

Three usual outcomes: the test was deleted (restore and find who removed it and why), the test was skipped as flaky (fix the flake per the playbook, do not leave it skipped), or the test never covered the upgraded layer (add it at the contract layer). Then run the upgrade playbook: `collestro-build`'s dependency workflow at [../../collestro-build/workflows/implementation-workflows.md](../../collestro-build/workflows/implementation-workflows.md) section 4, which stages upgrades behind their own verification gate.

## 7. Environments

Most "cannot reproduce" stories are environment stories. The nine answers here cover debugging inside Docker, the local-versus-container gap, CI-only failures, flaky CI versus broken code, staging-versus-production gaps, flags and partial rollouts, mobile-only failures, device logs, and timezone and locale traps.

### Q 54: How do I debug inside a Docker container?

Attach to the same environment the failure lives in: exec into the container with the same image, read its logs, and inspect its state. Debug the instance, not the image, when the symptom depends on runtime state.

```bash
docker ps --format '{{.Names}}  {{.Image}}  {{.Status}}'
docker exec -it checkout-api sh            # same FS, same env
docker logs checkout-api --since 30m --tail 500
docker inspect checkout-api | jq '.[0].Config.Env'
docker diff checkout-api                   # what changed in the FS
```

For a stateful repro that survives restarts, run a fresh shell in the same compose network: `docker compose run --rm sh -c 'env && curl api:8080/healthz'`. If the container exits on failure, keep it alive with `docker compose run` and a sleep entrypoint, then exec in and replay the failing step by hand.

### Q 55: It works locally and fails in Docker. Where is the gap?

Enumerate the differences in order of hit rate: environment variables, volume mounts, network names, base image versions, timezones, and filesystem case sensitivity. Then diff them pairwise, exactly like any environment comparison.

```bash
docker compose exec api env | sort > env.docker.txt
env | sort > env.local.txt
diff env.local.txt env.docker.txt | rg 'DATABASE_URL|TZ|REDIS'
```

```bash
# the classic traps, checked in seconds
docker compose exec api ls /app/assets        # case sensitivity
docker compose exec api date                  # TZ of the container
docker compose exec api getent hosts db      # service name vs localhost
```

`localhost` inside a container is the container itself -- the number one gap. The others in order: a bind mount shadowing a built artifact, a missing `.env` file, and a newer base image with a newer library. Each check above retires one trap in under a minute.

### Q 56: How do I debug a CI-only failure?

Pull the failed log first, then reproduce locally with the same toolchain versions the runner used. CI differs from laptops in four ways: runner resources, dependency versions, test order, and network position.

```bash
gh run view 88412 --log-failed | rg -C3 "FAIL|Error" | head -40
gh run download 88412 -n junit-results -D ./ci-artifacts
# local replay with pinned versions
docker run -it -v "$PWD":/repo -w /repo node:20.11-bookworm sh -c "npm ci && npm test"
```

If it passes locally, move the remaining variables one at a time: same node image, same install command (`npm ci`, not `npm install`), same test order (`--runInBand`), and a repeat loop to catch flakes. When the runner allows it, ssh into the failed job's machine and run the step by hand; when it does not, add step-level debug output behind a secret-gated flag.

### Q 57: Is it a flaky CI or genuinely broken code?

Run the exact same commit several times before theorizing: a failure that moves between jobs is usually flake, a failure that always lands on the same assertion is usually real. Then classify the flake by its mechanism.

```bash
for i in 1 2 3 4 5; do
  gh run rerun 88412 --failed && sleep 90
done
gh run list --limit 5   # same step every time? -> probably real
```

```text
Flake signatures:
  order-dependent    -> fails only in full suite, passes alone
  resource-starved   -> fails when jobs run in parallel
  time-coupled       -> fails near midnight / DST / month end
  network-dependent  -> fails when an external host is slow
```

The flaky-test playbook in [playbooks.md](../references/playbooks.md) ranks the causes and the fixes: deterministic seeds, unique fixtures, injected clocks, and quarantine with an owner and a deadline -- a skipped test with no owner is a bug you decided to keep.

### Q 58: Staging passed and production failed. How do I find the gap?

Diff the four inputs staging cannot fully imitate: data shape and scale, configuration and secrets, traffic shape, and third-party integrations. One of them differs; find which before touching code.

```bash
# config and secrets first (cheapest diff)
diff <(kubectl -n staging get cm app -o jsonpath='{.data}' | jq -S .) \
     <(kubectl -n prod get cm app -o jsonpath='{.data}' | jq -S .)
# then data shape: row counts and skew
psql -h prod-db -c "select tenant, count(*) from orders group by 1 order by 2 desc limit 5;"
```

The usual winners: a feature default that is off in staging config, a rotated secret prod received first, one tenant whose data volume staging never sees, and an integration partner that behaves differently under real credentials. Case 05 in [rca-case-studies.md](../examples/rca-case-studies.md) is a staged-passes-prod-fails hunt that ended at exactly such a secret.

### Q 59: How do I debug with feature flags and partial rollouts in the mix?

Log the flag state with every request, or you will chase phantom bugs across cohorts that are running different code. The flag dimension turns "intermittent" into "cohort-specific".

```text
09:41:22.301 api corr=c7f19e POST /checkout flags=checkout-new-pricing:on,fast-retry:off
```

```bash
# split the failure rate by cohort, same window
rg "corr=" api.log | rg "checkout-new-pricing:(on|off)" \
  | jq -r '.flags + " " + (.status|tostring)' | sort | uniq -c
```

If the failure follows the cohort, it is the flag's code path; if it cuts across cohorts, it is the environment. Keep the mapping of flags to code paths in the incident record -- a flag removed two weeks later makes the old logs unreadable without it.

### Q 60: How do I debug a mobile-only failure?

Reproduce on the lowest-risk pair that still fails: the same OS version on an emulator first, then real hardware. Mobile-only usually means one of five gaps: OS version, device resources, network conditions, app state age, or vendor skin.

```bash
adb devices -l                       # what is attached
adb shell getprop ro.build.version.release
adb shell dumpsys meminfo com.example.app | head -12
adb shell settings get global wifi_on
```

Try the failure path with airplane-mode toggles, low storage, backgrounded-and-resumed state, and an OS version one step behind. If the emulator will not reproduce, the difference list shrinks to hardware resources, vendor firmware, and real network conditions -- capture those explicitly (Q 61) rather than guessing.

### Q 61: How do I capture device logs for a mobile bug?

Capture before reproducing, because the buffer is a ring: start the stream, then reproduce. Pull a full bugreport afterward for the structured context a support ticket will need.

```bash
adb logcat -c                                       # clear the ring
adb logcat -v time -s MyApp:V AndroidRuntime:E OkHttp:W | tee device.log
# reproduce the steps now
adb bugreport bug-8812.zip                          # full context
```

```bash
# iOS simulator / device
xcrun simctl spawn booted log stream --predicate 'process == "MyApp"' > device.log
```

Redact user content before attaching logs to tickets, and keep timestamps in the captured format -- logcat's default hides the date, which matters for anything overnight. The crash cases in [rca-case-studies.md](../examples/rca-case-studies.md) cases 08 and 09 both started from device logs like these.

### Q 62: How do I debug a timezone or locale failure across environments?

Reproduce the zone explicitly on both sides of the boundary -- client, server, database -- because a single wrong layer is enough. Diff the zone assumptions before diffing the code.

```bash
docker compose exec api date                      # server zone
psql -h db -c "show timezone;"                    # DB zone
TZ=Pacific/Kiritimati npm test -- --filter=dates  # extreme zone in tests
node -e "console.log(new Date('2026-03-08').toString())"  # DST day
```

The recurring set: a server storing UTC but a query comparing against local midnight, a JS date parsed without an explicit zone, and an ICU version difference between your laptop and the container. Freeze the boundary -- serialize dates as UTC ISO strings end to end -- and the class disappears. Case 09 in [rca-case-studies.md](../examples/rca-case-studies.md) is a locale-shaped failure (hydration mismatch outside en-US) found by diffing locales rather than code.

## 8. Tooling

Tools do not debug; they expose state. The nine answers here cover choosing between print and debugger, the Node and Python setups, when profiling beats logging, reading flame graphs and traces honestly, what log levels are actually for, raising verbosity without drowning, and when record-and-replay earns its setup cost.

### Q 63: Print debugging or an interactive debugger -- how do I choose?

Choose by what you need: a value flowing past one point prints; a state machine stepping wrong attaches. Printing is durable (it survives in logs for the next occurrence); a debugger answers questions you could not anticipate in advance.

```javascript
// print: the value at one boundary, structured and greppable
console.warn(JSON.stringify({ at: "cart.merge", corr,
  incoming: cart.incoming?.items?.length,
  stored: cart.stored?.items?.length }));
```

```bash
# attach: when you need to inspect live state step by step
node --inspect-brk ./scripts/replay-cart.js
```

A useful hybrid: log the boundary values first (cheap, survives), and if the log lines alone cannot explain the transition, attach a conditional breakpoint at the same line. Do not leave the prints behind -- the no-dead-code standard in `collestro-build` applies to debug output too.

### Q 64: How do I debug Node and TypeScript efficiently?

Use the inspector with intentional breakpoints instead of sprinkling prints, and make the runtime tell you about its own pathologies: unhandled rejections, deprecations, and throw-on-warning.

```bash
node --inspect-brk app.js                 # break on first line
node --trace-warnings app.js              # where warnings originate
node --unhandled-rejections=strict app.js # fail loudly, not silently
NODE_OPTIONS="--stack-trace-limit=50" node app.js
```

In Chrome DevTools (`chrome://inspect`), set breakpoints on exceptions rather than stepping: "pause on caught exceptions" turns a swallowed error into a stack trace. For production-shaped replays, run the same script against a recorded fixture instead of live traffic, so breakpoints hit deterministically.

### Q 65: How do I use Python debugging without freezing a live service?

Never attach an interactive debugger to a production process; use post-mortem and sampling tools instead. `pdb` is for code you run yourself; live processes get `py-spy` and structured logs.

```bash
python -m pdb ./replay_order.py 88412     # interactive, yours to freeze
python -c "import faulthandler,sys; faulthandler.enable(file=sys.stderr)" \
  && python app.py                        # dumps stacks on crash
py-spy dump --pid 4213                   # live stacks, zero stop
py-spy top --pid 4213                    # live sampling view
```

In tests, `breakpoint()` drops into `pdb` cleanly and honors `PYTHONBREAKPOINT=0` to disable. For a hung production worker, `py-spy dump` answers "where is it stuck" without a restart -- capture it before restarting the process, or the state is gone.

### Q 66: When do I reach for a profiler?

When the question is quantitative -- what is slow, what is growing -- not what is wrong. Pick the profile type by the question: CPU for hot code, wall-clock for waiting, heap for growth, allocation for churn.

```bash
# Node: CPU profile for one realistic workload
node --cpu-prof --cpu-prof-dir=./prof app.js
# Python: sampling profiler against a live process
py-spy record -o profile.svg --pid 4213 --duration 60
# Go: the net/http/pprof endpoint
go tool pprof http://localhost:6060/debug/pprof/profile?seconds=30
```

Profile the real workload, not a synthetic loop over one function: microbenchmarks optimize the wrong thing with great confidence. The memory-leak playbook in [playbooks.md](../references/playbooks.md) pairs heap snapshots taken five minutes apart -- growth between snapshots two and three, filtered by allocation window, is the leak.

### Q 67: How do I read a flame graph without fooling myself?

Read width as share of samples, stack depth as call path, and flat wide plateaus as the suspect. Sort by self time first; the widest self-time frame is where time is spent, not necessarily where it is caused.

```text
[main                     ############################]  100%
  [handleCheckout         ####################      ]   70%
    [db.query             ##########                ]   35%  <- wide: waiting?
    [json.parse           #######                   ]   25%
    [serialize            ###                       ]   10%
```

Two classic misreads: a wide `db.query` frame may be network wait, not CPU (check wall-clock vs CPU profiles before optimizing), and inlining can hide small hot functions entirely. Compare two profiles -- before and after the suspected change -- instead of interpreting one in isolation.

### Q 68: How do I read a distributed trace?

Read the spans as a timeline: find the slowest span, then ask whether its siblings or its children explain it. The gap between parent and children is where hidden work lives.

```text
POST /checkout                      1200 ms  total
  auth                              4 ms
  load cart                          90 ms
  pricing                            880 ms   <- slowest span
    redis.get pricing                4 ms
    pricing.compute                  870 ms   <- child explains it
  charge                             200 ms   <- parallel? serialized?
```

In this shape, the work is in `pricing.compute`, not the database -- and `charge` starting after `pricing` asks whether that serialization is required. Missing spans are evidence too: a span with no children and long duration usually means an un-instrumented client call. The trace-plus-correlation-ID combination from Q 12 is what makes these queries possible at all.

### Q 69: What are log levels actually for?

Levels are a query interface: error pages on-call, warn feeds review, debug serves investigations. Discipline at the boundaries matters more than the taxonomy: an error must mean "someone should look", or the level becomes noise.

```text
ERROR  failed to charge order 88412 after 3 attempts; money not moved
WARN   charge retry 2/3 for order 88412 (gateway timeout 2.1s)
INFO   order 88412 created; 3 items; total 42.00
DEBUG  pricing cache key orders:88412 ttl=30 hit=false
```

The two abuses to avoid: logging recoverable conditions as ERROR (which trains on-call to ignore the page), and logging expected failures as DEBUG (which hides the incident). The logging example in `collestro-build`'s annotated examples -- [../../collestro-build/examples/annotated-code-examples.md](../../collestro-build/examples/annotated-code-examples.md), section 10 -- shows the same discipline in code.

### Q 70: How do I raise verbosity temporarily without drowning in noise?

Scope the raise: one logger, one module, one request class, and a deadline. A global debug level produces gigabytes you will never grep usefully.

```text
# targeted: only the pricing module, only errors upward elsewhere
LOG_LEVEL=INFO PRICING_LOG_LEVEL=DEBUG ./api
# request-scoped: debug for the corr ids under investigation
DEBUG_CORR=c7f19e ./api
# TTL: the flag expires tomorrow so the level cannot leak into prod
flag: verbose-pricing=on expires 2026-03-15
```

```bash
# dig signal out of what you already have, before raising anything
jq 'select(.corr=="c7f19e")' api.json.log | jq -r .msg | sort | uniq -c
```

Raise verbosity only after the existing logs have been mined -- half of investigations die here because the team turns on debug mode instead of reading what was already captured. Q 76 covers the digging-out playbook in full.

### Q 71: When is record-and-replay worth the setup?

When the bug is timing-dependent, hard to trigger, and recurs: the recording cost amortizes across the sessions you would otherwise spend re-triggering. Deterministic replay converts a heisenbug into a stepping-stone exercise.

```bash
# rr (C/C++/Rust on Linux): record once, debug many times
rr record ./checkout-replay cart88412.json
rr replay --continue            # reverse-step to the corruption
# browsers / node: record a trace and replay with time travel
node --experimental-inspector --record ./replay
```

Not worth it for a bug you can already trigger on demand with a fixture -- a test is cheaper and permanent. Worth it when every trigger attempt costs minutes and the failure is state-dependent, which is the case the heisenbug law in [debugging-laws.md](../laws/debugging-laws.md) describes. Check platform support before promising it to the team: replay tooling is narrower than the blog posts suggest.

## 9. Troubleshooting

These are the stalls: the bug that will not reproduce, the failure that only happens in production, the alert storm, the stubborn bug that eats a day. Each answer is a short playbook: the first command to run, the decision to make, and the pointer into the deeper files. Thirty answers cover the whole set, from "cannot reproduce" through post-fix monitoring.

### Q 72: I cannot reproduce the bug at all. What is the playbook?

Work the ladder in order and record every rung, because the negative results are the deliverable: confirm the report is current, extract the exact conditions, sweep the variable space, then arm instrumentation and wait.

```bash
# 1. is the report current? check the most recent occurrence
rg "order 88412" logs/api.log | tail -3
# 2. exact conditions from the reporter's evidence
rg "corr=c7f19e" gateway.log api.log billing.log
# 3. sweep the variable space mechanically, one variable per batch
for tz in UTC America/New_York; do TZ=$tz ./repro.sh; done
for v in 2.13 2.14; do docker run app:$v ./repro.sh; done
```

```text
4. arm instrumentation for the next real occurrence:
   flag dbg-checkout=on     -> request dump at the boundary
   alert refund-two-rows    -> fires on the signature
5. record the attempt table (what, how many times, result)
```

If step 3 produces the bug, you are done reproducing; if not, the tripwire from step 4 replaces the reproduction until it fires. The unreproducible case is the one place where "instrument and wait" is the correct answer rather than a delay -- law 1 in [debugging-laws.md](../laws/debugging-laws.md) and sheet 3 of [debug-checklists.md](../checklists/debug-checklists.md) both encode it.

### Q 73: The failure is intermittent. How do I chase it without losing my mind?

Stop re-running and hoping; start measuring the rate and bisecting the conditions. An intermittent bug is a deterministic bug with hidden inputs -- the job is naming the inputs.

```bash
# rate first: how often does it actually fail?
for i in $(seq 1 50); do ./repro.sh >> rate.log 2>&1; done
rg -c "FAIL" rate.log        # e.g. 4/50 = 8%
# then bisect conditions in batches: order, clock, concurrency, data
./repro.sh --shuffle-order --runs=30
./repro.sh --fake-clock=2026-03-30T23:59 --runs=30
./repro.sh --clients=2 --runs=30
```

```text
Decision table:
  fails shuffled only   -> test pollution / shared state
  fails on fake date    -> time or timezone coupling
  fails with 2 clients  -> race; go to the race playbook
  fails at random       -> resource exhaustion, check ports/fds/mem
```

Each batch either reproduces at elevated rate (found the condition) or retires a variable. Two batches usually collapse the space; if none do, the condition is in the environment layer -- run the environment diff from Q 15 before writing another loop.

### Q 74: It works on my machine. How do I break that frame?

The phrase means "my machine hides the trigger", so make the machines comparable instead of arguing. Diff the four inputs that differ between laptops and every shared environment: versions, env, config, and data.

```bash
# on BOTH machines, capture and compare
uname -a; node --version; python --version > versions.txt
env | sort > env.txt
npm ls --depth=0 > deps.txt
diff mine/versions.txt theirs/versions.txt
```

```bash
# then run the same container on both machines: same image,
# same compose file -- if it fails in the container on your
# machine too, your laptop was masking, not lacking
docker compose -f docker-compose.ci.yml up --exit-code-from app
```

If the container fails everywhere but the bare laptop passes, the gap is the laptop: usually a stale local service (old postgres data, a leftover dev server) or an env var exported in your shell. The environment answers in this file -- Q 54, Q 55, Q 58 -- cover each gap in turn.

### Q 75: Production-only failure. Where do I look first?

Look where production differs in kind, not degree: real data shape, real traffic concurrency, real secrets rotation, real third-party behavior, and real long-lived state (caches, connections, accumulated rows). Staging reproduces the code; production reproduces the conditions.

```bash
# 1. fingerprints: which requests fail, and what do they share?
rg "ERROR" api.log | jq -r '.path' | sort | uniq -c | sort -rn | head
# 2. what is different right now
kubectl get events --sort-by=.lastTimestamp | tail -15
diff <(kubectl -n staging get cm app -o json | jq -S .Config) \
     <(kubectl -n prod get cm app -o json | jq -S .Config)
```

```text
Top prod-only mechanisms, by hit rate:
  data skew: one tenant / one row shape staging lacks
  concurrency: two requests staging never issues together
  secrets: rotation staging has not received yet
  scale: query plan flips past a table-size threshold
  age: caches/pools/connections that only live for days
```

The failure case library parts ([part 01](../examples/failure-case-library-part-01.md), [part 02](../examples/failure-case-library-part-02.md), [part 03](../examples/failure-case-library-part-03.md), [part 04](../examples/failure-case-library-part-04.md)) are effectively catalogs of prod-only mechanisms -- match the symptom before writing a new hypothesis.

### Q 76: Log noise is hiding the signal. How do I dig it out?

Do not raise verbosity; reduce the surface. Filter to the window, then to the correlation ID, then to a frequency table -- the anomaly is a count that changed, not a line you happen to recognize.

```bash
awk '/09:41:00/,/09:44:00/' api.log > window.log
jq -r 'select(.corr=="c7f19e") | .msg' window.log | sort | uniq -c | sort -rn
# compare against a healthy window to see what moved
awk '/03:41:00/,/03:44:00/' api.log | jq -r .msg | sort | uniq -c | sort -rn
```

```text
Healthy window            Broken window
  order.created      412    order.created      409
  pricing.cache.hit  380    pricing.cache.hit  402   <- moved?
  charge.ok          405    charge.ok          390   <- moved?
  charge.retry         2    charge.retry      118   <- the signal
```

The two-window diff finds the changed pattern even when no single line looks wrong. If structured fields are missing, that gap is a finding to fix in the incident (log-first law, [debugging-laws.md](../laws/debugging-laws.md)); if the volume itself is the problem, Q 70's targeted levels beat a global debug switch.

### Q 77: An alert storm hit. How do I triage without fixing blind?

Group before acting: one storm usually has one cause wearing many alert names. Silence the duplicates, find the shared dimension (host, deploy, tenant, dependency), and confirm the common cause with evidence before touching anything.

```bash
# what actually fired, grouped by label
kubectl get alerts -o json | jq -r '.[] | .labels.alertname + " " + .labels.deployment' | sort | uniq -c
# the shared dimension is usually visible in the grouping
```

```text
fire-52   checkout-api, billing-api, worker      <- 3 alerts, 1 deploy
lat-17    checkout-api                            <- same deploy
Silence:  duplicate alerts for 30m, NOT the root alert
Action:   roll back deploy v2.14.2 (the only change in window)
```

The storm rule: fix the shared cause, and the storm collapses; chase individual alerts and you will "fix" symptoms all night while the cause keeps producing them. Alert storms are release events -- hand the incident to the ship-side process in [../../collestro-ship/workflows/deployment-workflows.md](../../collestro-ship/workflows/deployment-workflows.md) once the common cause is identified.

### Q 78: How do I time-box a stubborn bug so the box actually works?

A time box is a contract: a fixed budget, a deliverable per box, and a decision rule at the boundary. Without the deliverable, the box expires and you extend it -- which is just debugging without a budget again.

```text
Box 1 (2h): map the terrain
  deliverable: repro record + hypothesis table + evidence files
  if not achieved -> the bug is under-instrumented; arm flags
Box 2 (2h): test the top-3 hypotheses, cheapest experiments first
  deliverable: every hypothesis CONFIRMED or REJECTED
Box 3 (2h): instrument and arm the tripwire
  deliverable: dbg flag live + alert armed + handoff note
Boundary: hand off or park; do not start box 4 by reflex
```

Park the bug with the handoff format from Q 19 -- parked bugs with complete notes restart in minutes instead of hours. The hunch budget in Q 34 runs inside each box; the boxes themselves are law 10's operational shell in [debugging-laws.md](../laws/debugging-laws.md).

### Q 79: When do I stop and escalate or hand off?

Stop when any of these holds: the budget is spent without a surviving hypothesis, the fix requires ownership you do not have, the blast radius grew past your incident role, or you cannot state your current hypothesis in one sentence. Stopping with a clean handoff is faster than continuing in fog.

```text
Handoff note (5 lines, paste-ready):
Where:   INC-1403, cause still open, 2 of 3 hypotheses rejected
Known:   repro 1-in-2 with 380ms gap; logs + rows captured
Open:    H1 idem key missing -- test needs prod log access
Blocked: need gateway-side request ids (ask @payments)
Files:   evidence/, HYPOTHESES.md, EXP-01..03
```

Escalation is not failure; it is routing. The rule of thumb: if the next step is "wait for an occurrence", park and hand off; if it is "run one more cheap experiment", stay. The post-incident sheet in [debug-checklists.md](../checklists/debug-checklists.md) is what the receiver marks first.

### Q 80: I have stared at this for hours. How do I reset productively?

Change the input channel, not the effort: explain the bug aloud to a colleague (or a rubber duck) starting from the symptom, re-read the original report rather than your notes, and walk the path fresh in a clean checkout. The goal is to unlearn the assumptions hours of context have baked in.

```bash
git worktree add ../fresh-inc1403 v2.14.0   # clean checkout, no edits
# then: narrate the failure out loud, end to end, without notes
```

Three specific resets with a track record: re-read the very first report (it usually contains a fact your model has since edited away), print the full failing path on paper and mark where evidence is thin, and run the reproduction with the most extreme input you can construct -- extremes break assumptions quietly held since morning. If the reset does not move the hypothesis table, the bug is under-instrumented, and Q 72's step 4 applies.

### Q 81: The bug came back after the fix. What now?

Treat the recurrence as evidence about the fix: either the regression test did not cover the real trigger, the fix landed in one path among several, or the deploy did not actually carry the fix. Check deployment truth before code truth.

```bash
# is the fix actually running there?
kubectl exec deploy/checkout-api -- cat package.json | rg '"version"'
git log --oneline -1 v2.14.3 -- src/checkout/       # fix commit present?
rg "charges-once" k8s/prod/test-report.xml          # test ran in pipeline?
```

```text
If fix is deployed and test ran -> the trigger differs from the
  fixed one: compare this occurrence's fingerprint (path, flags,
  data shape) against the original repro record line by line
If fix is NOT deployed -> release problem, not code problem;
  route to the ship workflow, stop debugging code
```

Record the recurrence in the original incident file, not a new one -- the second occurrence is the two-failure law's gift: the intersection of both occurrences is the real condition. Case 01 in [rca-case-studies.md](../examples/rca-case-studies.md) is an order-dependent flake that returned until the ordering condition, not the assertion, was fixed.

### Q 82: Fixing the first bug unmasked a second. How do I untangle them?

Expect it: masking is common when two defects produce one symptom. Split the timeline -- first symptom before fix, new symptom after fix -- and verify each defect against its own reproduction instead of one merged story.

```text
Before fix: 500s on double submit (no idempotency check)
After fix:  422s on double submit (check added, error unmapped)
Verdict:    bug A fixed (no double charges); bug B is new:
            the 422 leaks validation internals to the client
```

The test suite is the referee: bug A's regression test must still pass, bug B gets its own failing test, and only then does bug B's fix proceed. Do not fold the second fix into the first PR -- the slices stay separate so the review, the revert, and the blame all remain truthful. If the unmasked bug is worse than the original, the rollback decision belongs to the ship process, not to this investigation.

### Q 83: The customer says it is broken and monitoring is green. How do I reconcile?

Trust neither; reconcile with the customer's own fingerprint. Monitoring aggregates, and aggregation averages away single-tenant failures -- ask for the customer's tenant ID, timestamp, and one affected record, then search for that shape specifically.

```bash
rg "tenant=acme" logs/api.log --since 24h \
  | jq -r 'select(.status>=400) | .msg' | sort | uniq -c
psql -c "select status, count(*) from jobs where tenant='acme'
         and created_at > now() - interval '24h' group by 1;"
```

```text
Green dashboards lie in three ways:
  averages: p50 fine, one tenant at p99.9
  coverage: job queue monitored, job *result* not
  window:   failure happens 02:00, dashboard seen at 09:00
```

If the fingerprint shows their failures, the SLO for the aggregate is fine but the tenant-level one is not -- that is a finding about monitoring coverage, and it belongs in the incident record. The error catalog in [error-and-recovery-catalog.md](../references/error-and-recovery-catalog.md) exists for this reconciliation: map the customer's report to a reference ID, reproduce the trigger, and answer with evidence.

### Q 84: The same error appears in three services. Who owns the investigation?

The service closest to the user owns the session; the others contribute evidence on demand. Establish one correlation ID, one incident file, and one hypothesis table -- parallel uncoordinated investigations triple the work.

```text
INC-1403 (owned: checkout-api)
  gateway:  contributes access log excerpt, no hypotheses
  billing:  contributes its own evidence file on request
  worker:   contributes queue depth at the window
One table, one owner, one verdict vocabulary (OPEN/CONFIRMED/REJECTED)
```

Ownership questions resolve by data flow, not org chart: whoever's code writes the last correct state before the symptom owns it. Cross-service debugging is where the correlation-ID answer (Q 12) pays for itself; if the ID does not propagate yet, establishing it is the first fix of the incident.

### Q 85: Only one customer can reproduce the bug. How do I handle it?

Reproduce the tenant's shape, not the tenant: their data distribution, their configuration, their integration setup. Single-customer bugs are usually configuration or data-shape bugs wearing a customer costume.

```bash
# what is different about them?
psql -c "select * from tenant_config where tenant='acme';"
psql -c "select count(*), avg(items) from orders where tenant='acme'
         and created_at > now() - interval '30 days';"
# then rebuild that shape in staging, masked
```

The five usual mechanisms, in order: a feature flag combination only they enable, a data volume threshold, a locale or timezone corner, an integration payload their partner sends differently, and an old row format from before a migration. Each has a different fix layer, which is why reproducing shape -- not copying rows -- is the goal (Q 4).

### Q 86: Support needs an answer before the root cause is complete. What do I say?

Answer with what is verified, in this order: is data safe, is there a workaround, what is the current status, and when is the next update. Never state a cause that is still an OPEN hypothesis -- the retraction costs more trust than the delay.

```text
Verified so far (say this):
  - your data is safe: no duplicate charges were settled
  - workaround: retry once after 30 seconds
  - status: engineering is reproducing; next update at 16:00
Not yet known (do not say): the cause, the permanent fix date
```

The error catalog in [error-and-recovery-catalog.md](../references/error-and-recovery-catalog.md) is written for exactly this moment: each entry has a reference ID, a trigger, and a recovery action, and support correlates the customer's report to it. Internally, keep the hypothesis table authoritative -- a cause promoted to the customer while still OPEN in the table is how a debugging session becomes a second incident.

### Q 87: The dashboard says healthy and the logs say failing. Which wins?

Neither: they measure different things, so first find out what each is actually measuring. A success-rate panel with a stale query, a wrong percentile, or a zero-traffic window will read green through any failure.

```bash
# what does the panel actually query?
rg "success_rate" dashboards/checkout.json | jq -r '.expr'
# does it match what the logs show over the same window?
rg "status=500" logs/api.log --since 1h | wc -l
```

```text
Common green-but-broken queries:
  sum(rate(errors)) / sum(rate(all))     -> low traffic dilutes
  errors on /api/* only                  -> new path unmonitored
  p95 latency of the happy path          -> failures excluded
```

Fix the query, not the dashboard color: coverage of the new path is a monitoring finding that goes into the incident record with an owner. Until the query is fixed, the logs and the raw error counts are the source of truth for the session.

### Q 88: I suspect the network but cannot prove it. How do I bound the claim?

Split the path into measurable segments and time each one independently: client to edge, edge to service, service to dependency. A suspicion becomes evidence when one segment's tail diverges from the others'.

```bash
# segment 1: edge -> service, from inside the cluster
for i in $(seq 1 50); do curl -so /dev/null -w '%{time_total}\n' http://api/healthz; sleep 1; done
# segment 2: service -> dependency, with the app's own metrics
rg "db.query.duration" metrics.log | jq -r .ms | sort -n | tail -5
```

```text
healthz (cluster-internal): p50 3ms, p99 6ms     -> network fine
db.query (via mesh):        p50 4ms, p99 890ms   <- the diverging tail
Verdict: not "the network" -- one hop: service -> db through the mesh
```

"The network" is almost never one thing; naming the hop is the deliverable. The 502 case in [rca-case-studies.md](../examples/rca-case-studies.md) (case 06) is two disagreeing idle timeouts found by exactly this segmenting -- the suspicion was "the network", the evidence was one hop with a tail.

### Q 89: My fix caused a new incident. What now?

Roll forward or back based on blast radius, not embarrassment: if the new failure is wider than the old one, revert now and debug with the revert data; if it is narrower and contained by a flag, flag off and debug live. The revert itself is evidence -- capture it before the next change muddies the window.

```bash
kubectl rollout undo deploy/checkout-api --to-revision=412
kubectl rollout status deploy/checkout-api
# capture the window BEFORE undo if you can: the failing
# logs of the fix build are evidence for both bugs
```

The incident record now holds two investigations: the original bug (its fix PR) and the regression the fix introduced (its own repro, its own test). This is why the fix PR carries its own evidence block -- when the regression is traced, the diff under review is one PR, not a week of commits. Route user-facing impact through the ship-side incident process at [../../collestro-ship/workflows/devops-and-reliability-skills.md](../../collestro-ship/workflows/devops-and-reliability-skills.md); keep this file's method for the code-level half.

### Q 90: Two unrelated services show the same symptom. Is it a shared library?

Intersect what the two services share: dependency versions, shared clients, common infrastructure, and deploy windows. Two failures are the two-failure law's input -- the intersection is the suspect set.

```bash
# what do they share?
rg '"pg"|"lodash"|"aws-sdk"' serviceA/package-lock.json serviceB/package-lock.json
jq -r '.appVersion' serviceA/deploy.yaml serviceB/deploy.yaml
# same stack symbol in both traces?
rg "at Pool._acquire" traces/serviceA.log traces/serviceB.log
```

```text
Shared suspects, ranked by how much code they touch:
1. a common client library (upgraded in both last week)
2. shared infrastructure (mesh upgrade, DNS, cert rotation)
3. same upstream dependency both call
Unshared: application code -> suspect retired
```

If a shared library version matches the failure window, the experiment is cheap: pin the previous version in one service and watch. Case 06 in [rca-case-studies.md](../examples/rca-case-studies.md) ended at shared infrastructure (idle timeouts), found by exactly this intersection.

### Q 91: The bug only appears under load. What do I do with that?

Load adds three inputs: concurrency, resource exhaustion, and queueing. Reproduce with the smallest load that triggers -- two clients, not a thousand -- because the smallest reproducible load is the one you can debug.

```bash
# smallest first: two concurrent requests, then grow
hey -n 200 -c 2 -t 30 http://staging.example.com/api/checkout
hey -n 200 -c 10 -t 30 http://staging.example.com/api/checkout
```

```text
Metrics to capture while load runs:
  db.pool.in_use        -> pool exhaustion?
  worker.queue.depth    -> queueing delay?
  fd.open / port.in_use -> resource leak?
  gc.pause.ms           -> pressure, not a leak
```

If two clients reproduce it, stop load-testing and switch to the race playbook in [playbooks.md](../references/playbooks.md): forcing the interleaving beats generating traffic. If only high concurrency reproduces it, the ranked suspects are pool sizing, connection limits, and unbounded fan-out.

### Q 92: A migration rolled back cleanly but the data looks half-written. What now?

Rollback restores schema, not the rows the forward step already touched. Reconcile by asking which rows the forward pass modified, then verify each against the migration's invariant.

```sql
-- rows the forward pass touched, by its own marker
SELECT id, status, migrated_at FROM orders
WHERE migrated_at BETWEEN '2026-03-14T02:00' AND '2026-03-14T02:40';
-- invariant check: every touched row must be complete
SELECT count(*) FROM orders
WHERE migrated_at IS NOT NULL AND new_total IS NULL;  -- expect 0
```

If the count is nonzero, write an idempotent backfill that completes the half-written rows -- the same backfill the migration should have shipped with. The expand-contract workflow in `collestro-build` ([../../collestro-build/workflows/implementation-workflows.md](../../collestro-build/workflows/implementation-workflows.md), section 6) makes the backfill and its verification part of the migration, which is what prevents the half-written state.

### Q 93: A third-party API changed behavior without notice. How do I confirm and contain?

Confirm with evidence, not anecdote: capture the actual response, diff it against your recorded fixture, and check the provider's changelog while the diff is fresh.

```bash
curl -s https://api.partner.example/v2/rates -H "Auth: ..." > live.json
diff fixtures/rates-2026-03-01.json live.json
# typical diffs: new field, null instead of [], error shape changed
```

Contain in layers: pin the documented version if the provider offers one, add an adapter so provider shape stops at one module, and add a contract test on the adapter so the next provider change fails a test instead of an incident. The failure case library holds several third-party-drift symptoms ([part 03](../examples/failure-case-library-part-03.md) covers integration controls); match yours before designing a new adapter.

### Q 94: A support ticket has almost no information. How do I rebuild the timeline from artifacts?

Work from what the ticket necessarily contains -- a tenant, an approximate time, a screen -- and expand outward through your own systems. Every layer logs something; the job is correlating, not asking the user to debug.

```bash
# from the ticket: tenant acme, "this morning", prices page
rg "tenant=acme" logs/api.log --since 12h | jq -r 'select(.path=="/prices") | .ts' | head
# then widen: their session, their errors, their job queue
psql -c "select id, status, error from exports where tenant='acme' order by created_at desc limit 5;"
rg "tenant=acme" logs/worker.log | jq -r 'select(.level=="ERROR") | .msg' | sort | uniq -c
```

Three artifacts usually rebuild the timeline: their requests in the access log, their rows in the database, their jobs in the queue. Hand the rebuilt timeline back to the reporter for confirmation -- one round-trip with a concrete story beats five rounds of questions, and it either reproduces the report or falsifies it.

### Q 95: The bug is confirmed but nobody is bleeding. Fix now or schedule?

Tribe it by class, not by loudness: data-corrupting, money-moving, and security-shaped bugs get fixed now with the workaround live first; cosmetic and edge-case bugs get scheduled with the tripwire armed so they cannot silently worsen.

```text
Fix now (workaround live today):
  - corrupts or duplicates data (idempotency, double submit)
  - moves money or breaches authorization
  - silently drops user work
Schedule with a tripwire:
  - wrong rendering in a corner locale
  - performance regression inside the SLO budget
  - error message quality
Every row keeps: severity rationale + link to the case library entry
```

The severity language of the rule catalog in [debug-rule-catalog.md](../rules/debug-rule-catalog.md) and the priority fields in the failure case library give the classification vocabulary, so the triage decision is citable, not arguable. Whatever the choice, the regression test and the fix note follow the same gates as an urgent fix -- the schedule changes, the discipline does not.

### Q 96: The bug reproduces in the test harness but not in the running app. Where is the gap?

The harness and the runtime differ in five standing ways: process model, network topology, data lifetime, timing, and configuration. Name which one the harness fakes, then make the app side match it deliberately instead of approximating.

```bash
# what does the harness fake?
rg -n "mock|stub|fake" tests/checkout.test.ts | head -10
# run the same steps against the dev app, same config
TEST_ENV=dev npm test -- --filter=checkout --e2e
diff <(env | rg 'CHECKOUT|PRICING') <(jq -r 'keys[]' config/dev.json)
```

```text
Standing gaps, by hit rate:
  mocked gateway  -> app hits a real one with real latency
  fresh fixtures  -> app reads rows a migration half-updated
  in-process bus  -> app uses a real queue with redeliveries
  frozen clock    -> app runs on wall time across a boundary
```

When the reverse holds -- app fails, harness passes -- the harness is hiding a startup path, a configuration default, or an ordering the app performs. The fix is rarely in the test; it is in making one deliberate difference the variable, per the one-variable law in [debugging-laws.md](../laws/debugging-laws.md).

### Q 97: There is nothing in the logs at the reported time. What does that absence mean?

Absence is evidence with four common meanings: the wrong service logged it, the level was filtered, the file rotated away, or the clocks disagree. Check all four before concluding "nothing happened".

```bash
ls -la logs/                        # rotation: was 09:41 rotated out?
rg -c "ERROR" logs/api.log.1        # does the level exist anywhere?
kubectl get pods -o wide            # which pod actually served?
curl -s app:8080/actuator/env | jq '.["LOG_LEVEL"]'
```

The clock trap is the sneaky one: the reporter's 09:41 and the server's 09:41 can be fifteen minutes apart across nodes with drifting NTP. Compare the reporter's screenshot timestamp with the nearest request burst in the access log, and widen the window by the observed skew. Then fix the logging gap itself -- a route with no logs is a finding, per the log-first law in [debugging-laws.md](../laws/debugging-laws.md).

### Q 98: The user only sees "Something went wrong". How do I find the real trigger behind a generic error?

Map the generic message to its internal reference ID, then walk the ID back to the control and trigger. The error catalog exists precisely for this correlation; the support ticket and the log share the ID.

```bash
# the user's screenshot shows ref ERR-014-02; find the trigger
rg "ERR-014-02" logs/api.log | tail -3
# catalog says the trigger is "per-item queries inside a loop"
rg "ERR-014-02" ../references/error-and-recovery-catalog.md
```

```text
Reconciliation path:
support ref ERR-014-02 -> control PR-014 (N+1 queries)
                       -> trigger: per-item queries in a loop
                       -> reproduce: list endpoint, 50 items
                       -> confirm: query count scales with rows
```

Then close the loop for the user: replace the generic wording with a specific, safe message and a recovery action, following the catalog's writing guidance -- no stack traces, no internal URLs, and an explicit word on whether their data is safe. The generic message was the symptom of a missing mapping, and the mapping is part of the fix.

### Q 99: This same bug was "fixed" twice before. Why does it keep coming back?

Because both earlier fixes patched instances while the class stayed open. Root-cause recursivity -- law 15 in [debugging-laws.md](../laws/debugging-laws.md) -- says a cause that cannot be addressed is a description; recurring bugs mean the stated cause was never the addressable one.

```bash
# archaeology: what did the previous fixes actually change?
git log --oneline --all --grep="double submit"
git show abc1234 --stat | head -8
git show def5678 --stat | head -8
```

```text
Pattern across the three PRs:
  PR-301: added a client-side disable  (UI layer)
  PR-640: added a catch-and-log        (error handling layer)
  both missed: the server accepted the second write
Fix that holds: unique constraint + idempotency key at the
  storage layer, where every caller inherits it
```

The shared layer across all instances is where the guard belongs. This time, run the full gate: regression test that fails before and passes after (Q 45), the class guard at the storage layer (Q 49), and a fix note that names why the previous two attempts did not hold (Q 51).

### Q 100: Data corruption is suspected but not confirmed. What are the first ten minutes?

Stop writes to the affected range if you can, snapshot before any repair, and run the invariant queries that confirm or clear the suspicion. Repairing on suspicion destroys the evidence you would need either way.

```bash
# 1. stop the writers (flag, pause the worker, or drain)
kubectl scale deploy/backfill-worker --replicas=0
# 2. snapshot before anything else
pg_dump -t orders -t refunds > pre-repair-snapshot.sql
```

```sql
-- 3. invariants: what would corruption actually look like?
SELECT count(*) FROM refunds r JOIN orders o ON o.id = r.order_id
WHERE r.amount <> o.total;                          -- mismatched rows
SELECT order_id, count(*) FROM charges GROUP BY 1
HAVING count(*) > 1;                                -- double charges
```

If the invariants are clean, the suspicion clears and you owe the reporter a reconciliation; if they are not, you have the evidence and the scope. Sheet 8 in [debug-checklists.md](../checklists/debug-checklists.md) is the data-corruption worksheet, and its first item is the stop-writes decision -- work it in order, not from memory.

### Q 101: The fix has shipped. What should I monitor to know it held?

Monitor the fingerprint, not the whole system: the metric that carries the bug's signature, an alert on the class, and the canary cohort if the rollout is staged. Post-fix monitoring is how the cannikin law stays honest after the deploy.

```text
Signature metric:  charges_per_checkout  (was 1.02 during INC-1403)
Alert:             charges_per_checkout > 1.001 for 15m -> page
Dashboard:         split by cohort and region, 7-day window
Flag TTL:          dbg-checkout flag expires 2026-03-21
Tripwire review:   2 weeks post-fix, decide keep or remove
```

```bash
curl -s localhost:9090/metrics | rg 'charges_per_checkout'
```

Keep the debug instrumentation only as long as the tripwire review needs, and record the decision in the fix note -- flags that outlive their investigation become the next incident's fog. The release-side rollout health checks live in the ship skill; this file's contribution is the fingerprint choice, which comes straight from the reproduction record you wrote in Q 1.

## 10. Index by situation

Find the situation you are in, take the question numbers, and jump. The left column is written as symptoms and stalls, not as topics, because that is how the moment feels.

| Situation | Questions |
| --- | --- |
| Bug report is vague, need a trigger | Q 2, Q 94 |
| Intermittent, need conditions and a rate | Q 3, Q 73, Q 91 |
| Cannot reproduce at all | Q 8, Q 72 |
| Only a stack trace or crash dump | Q 7, Q 14 |
| Clock, timezone, or locale suspected | Q 5, Q 62 |
| Race or double-submit suspected | Q 6, Q 47, Q 91 |
| Production-shaped data needed safely | Q 4, Q 48, Q 85 |
| First hour of an incident | Q 10, Q 13 |
| Logs are noise, no correlation ID | Q 11, Q 76, Q 70 |
| Cross-service hunt | Q 12, Q 84, Q 90 |
| Database state about to change | Q 13 |
| Working vs broken environment diff | Q 15, Q 55, Q 58 |
| Find the introducing change | Q 16, Q 17, Q 53 |
| Network traffic capture | Q 18, Q 88 |
| Hand off the session | Q 19, Q 27, Q 79 |
| Too few hypotheses, or a pet theory | Q 20, Q 24, Q 21 |
| Predictions collide | Q 22, Q 23 |
| One failure, ambiguous | Q 25 |
| No observable predictions left | Q 26 |
| Cheap vs expensive experiments | Q 28, Q 29 |
| Experiment in production safely | Q 30, Q 31 |
| Recording and reverting experiments | Q 32, Q 35 |
| Stubborn bug, budget and boxes | Q 34, Q 78, Q 80 |
| Trigger vs cause, how deep to dig | Q 36, Q 37, Q 40 |
| Fix works, proof needed | Q 38, Q 50 |
| Process gap, not a code defect | Q 39, Q 43 |
| Several contributing causes | Q 41 |
| Workaround vs real fix | Q 42 |
| Debrief and actions | Q 44 |
| Regression test quality and placement | Q 45, Q 46, Q 52 |
| Timing-sensitive regression test | Q 47 |
| Customer data in a test | Q 48 |
| Prevent the whole class | Q 49, Q 43 |
| Docker gaps | Q 54, Q 55 |
| CI-only failure or flaky CI | Q 56, Q 57 |
| Staging green, production red | Q 58, Q 75, Q 83 |
| Flags and partial rollouts | Q 59, Q 30 |
| Mobile-only failure | Q 60, Q 61 |
| Choosing and using tools | Q 63, Q 64, Q 65, Q 66 |
| Flame graphs and traces | Q 67, Q 68 |
| Log levels and verbosity | Q 69, Q 70 |
| Alert storm | Q 77 |
| Fix did not hold / came back | Q 81, Q 89 |
| Second bug unmasked | Q 82 |
| Dashboard vs logs disagree | Q 87 |
| Third-party drift | Q 93 |
| Migration left data half-written | Q 92 |
| Confirmed but not urgent | Q 95 |

## 11. The question index

Every question in order, as a scanning index. Numbers match the `Q n` headers above.

Reproduction: Q 1 -- the reproduction record; Q 2 -- vague report to trigger; Q 3 -- intermittent rate and conditions; Q 4 -- production-shaped data safely; Q 5 -- clock-dependent bugs; Q 6 -- forcing a race; Q 7 -- reproduction from a dump; Q 8 -- when nothing reproduces; Q 9 -- reproduction to permanent test.

Evidence: Q 10 -- the first hour; Q 11 -- capture without a target; Q 12 -- correlation IDs; Q 13 -- perishable database state; Q 14 -- reading stack traces; Q 15 -- environment diff; Q 16 -- bisect; Q 17 -- ranking recent changes; Q 18 -- network capture; Q 19 -- the handoff record.

Hypotheses: Q 20 -- generating three-plus; Q 21 -- cheap ranking; Q 22 -- falsifiable form; Q 23 -- colliding predictions; Q 24 -- escaping the pet theory; Q 25 -- the two-failure law; Q 26 -- instrument instead; Q 27 -- the surviving hypothesis log.

Experimentation: Q 28 -- cheapest separating experiment; Q 29 -- one variable under pressure; Q 30 -- flags as experiments; Q 31 -- production safety; Q 32 -- the experiment record; Q 33 -- reacting to surprise; Q 34 -- the hunch budget; Q 35 -- clean revert.

Root cause: Q 36 -- trigger vs cause; Q 37 -- five-why depth; Q 38 -- proving the fix; Q 39 -- process gaps; Q 40 -- actionable statements; Q 41 -- several causes; Q 42 -- workaround decisions; Q 43 -- cause to guardrail; Q 44 -- the 30-minute debrief.

Regression testing: Q 45 -- worth keeping; Q 46 -- layer placement; Q 47 -- timing bugs; Q 48 -- customer data; Q 49 -- class prevention; Q 50 -- verifying where it failed; Q 51 -- the fix note; Q 52 -- reviewing a fix; Q 53 -- upgrade regressions.

Environments: Q 54 -- inside Docker; Q 55 -- local vs container; Q 56 -- CI-only; Q 57 -- flaky CI vs broken code; Q 58 -- staging vs production; Q 59 -- flags in the mix; Q 60 -- mobile-only; Q 61 -- device logs; Q 62 -- timezone and locale.

Tooling: Q 63 -- print vs debugger; Q 64 -- Node and TypeScript; Q 65 -- Python without freezing prod; Q 66 -- profiler choice; Q 67 -- flame graphs; Q 68 -- distributed traces; Q 69 -- log levels; Q 70 -- verbosity without drowning; Q 71 -- record-and-replay.

Troubleshooting: Q 72 -- cannot reproduce; Q 73 -- intermittent chase; Q 74 -- works on my machine; Q 75 -- prod-only; Q 76 -- digging signal from noise; Q 77 -- alert storms; Q 78 -- time-boxing; Q 79 -- stop and hand off; Q 80 -- the reset; Q 81 -- the fix did not hold; Q 82 -- unmasked second bug; Q 83 -- customer sees red, dashboards green; Q 84 -- three services, one error; Q 85 -- one customer only; Q 86 -- support needs an answer; Q 87 -- dashboard vs logs; Q 88 -- bounding "the network"; Q 89 -- the fix caused an incident; Q 90 -- shared library suspects; Q 91 -- load-only failures; Q 92 -- half-written migration data; Q 93 -- third-party drift; Q 94 -- rebuilding from a thin ticket; Q 95 -- fix now or schedule; Q 96 -- harness vs runtime; Q 97 -- logs silent at failure time; Q 98 -- generic error messages; Q 99 -- the twice-fixed bug; Q 100 -- suspected data corruption; Q 101 -- post-fix monitoring.

## 12. The one-page session card

The whole method compressed to one page, in the order the workflow runs. Print it, or paste it into the incident doc; each line points back to the fuller answer in this file.

```text
REPRODUCE
  [ ] record: steps, env, input, timing, observed vs expected   (Q 1)
  [ ] intermittent? measure the rate, batch one variable        (Q 3)
  [ ] cannot reproduce after honest sweeps -> arm tripwire      (Q 72)

COLLECT EVIDENCE
  [ ] perishable state first: rows, queues, events              (Q 10, Q 13)
  [ ] anchor everything: corr id + time window                  (Q 11, Q 12)
  [ ] recent changes ranked by exposure                         (Q 17)
  [ ] bisect when the window is known                           (Q 16)

HYPOTHESES
  [ ] three or more, generated by sweeps, ranked by evidence    (Q 20, Q 21)
  [ ] each falsifiable: prediction + observation + falsifier    (Q 22)
  [ ] pet theory gets one experiment and a budget               (Q 24, Q 34)

EXPERIMENT
  [ ] cheapest separating experiment first (read < toggle < deploy)  (Q 28)
  [ ] one variable, recorded outcome, clean revert              (Q 29, Q 35)
  [ ] in prod: dry-run -> single -> canary, kill switch tested  (Q 31)

CAUSE AND FIX
  [ ] trigger (why today) vs cause (why ever)                   (Q 36)
  [ ] why-chain stops at the actionable layer                   (Q 37)
  [ ] fix the cause; workaround gets an expiry                  (Q 38, Q 42)

REGRESS AND VERIFY
  [ ] regression test fails before, passes after                (Q 45)
  [ ] verify in the original environment class                  (Q 50)
  [ ] fix note: symptom, cause, fix, prevention                 (Q 51)

DOCUMENT
  [ ] session log: evidence files + hypothesis verdicts         (Q 19, Q 27)
  [ ] debrief converts findings into owned, checkable actions   (Q 44)
```

The card is a summary, not a substitute: when a line does not fit the situation, the linked question owns the exception handling. When two lines appear to conflict, the laws file arbitrates -- that is the "when laws conflict" section of [debugging-laws.md](../laws/debugging-laws.md).

## 13. Answer patterns worth memorizing

Nine patterns that repeat across these answers, stated as reflexes. When a session stalls, run the matching pattern before writing new hypotheses.

1. **Measure the rate before theorizing.** An intermittent bug's rate decides whether any experiment can even fail (Q 3, Q 73).
2. **Anchor on time and ID.** Every log query carries a window and a correlation ID; everything else is noise (Q 11, Q 12).
3. **Diff environments pairwise.** Versions, env vars, config, dependencies -- as files, not as feelings (Q 15, Q 55, Q 58).
4. **Rank by exposure, not recency.** The prime suspect is on the failing path (Q 17).
5. **Cheapest experiment first.** Read, then query, then toggle, then build, then deploy (Q 28).
6. **Write the falsifier before the run.** A prediction without a falsifier is a wish (Q 22).
7. **Intersect two failures.** What two occurrences share is the condition; what differs is noise (Q 25, Q 90).
8. **Reproduce shape, not content.** Minimize the customer's data until it still triggers, then commit that (Q 4, Q 48, Q 85).
9. **Stop at the actionable why.** If the layer has no nameable artifact, you are writing philosophy (Q 37).

Each pattern is checkable after the fact: an observer can ask "what was the rate", "what was the falsifier", "which hop diverged" -- which is what makes them patterns rather than vibes. The laws file gives each one its justification and its limits.

## 14. A phrasing bank for incident channels

Paste-ready lines for the moments when a session needs to say where it stands. Short, factual, and blameless by construction.

```text
Opening a session:
  "INC-1403 opened. Symptom: double charges on double submit.
   Repro in progress; evidence gathering before any change."

Declaring the stall:
  "Cannot reproduce after 30 shuffled runs and a staging replay.
   Arming dbg-checkout flag and waiting for a real occurrence."

Reporting experiment results:
  "EXP-03: cache TTL 0 -> 30. Prediction said 500s would stop.
   They did not. H1 rejected. Next: H2, gateway retry."

Asking for the boundary:
  "Budget spent (3 hunch experiments). Switching to the full
   layer sweep. Requesting @payments for gateway-side ids."

Handing off:
  "Parking INC-1403. Note in ticket: repro, evidence files,
   2 of 3 hypotheses rejected, tripwire armed. Resume cheap."
```

The bank exists because under pressure sessions drift into either silence or blame. Each line above states facts, evidence, and the next move -- the same shape the checklists use for marks. Adapt the wording; keep the shape.

## 15. Weak versus strong pairs

Same meaning, different leverage. The left column is what sessions drift into; the right column is what these answers train instead.

| Weak | Strong |
| --- | --- |
| "It seems flaky." | "Fails 4 of 50 runs; fails only when order is shuffled." |
| "The cache might be stale." | "Prod TTL is 0; prediction: MISS rate near 100%; falsifier: TTL is 30." |
| "Something in the network." | "Healthz p99 is 6 ms; db.query p99 is 890 ms -- one hop diverges." |
| "Let me just try a fix." | "EXP-03: one variable (TTL), pre-registered prediction, recorded result." |
| "Probably the deploy." | "Two failures share the LB timeout change and differ in version -- version retired." |
| "Works on my machine." | "Container fails on both machines; laptop env diff shows a stale local postgres." |
| "I'll add a test later." | "Test fails on parent commit, passes on fix, lives in the PR." |
| "Root cause: infrastructure." | "Cause: gateway client has no timeout; fix: 3 s timeout plus retry cap." |

The strong column survives an auditor reading it cold, which is the test the rule catalog applies to every MUST. When your own sentence lands in the left column, you do not need more effort -- you need the question whose answer produces the right column.

## 16. Glossary

Terms used across this file and the rest of the skill, defined the way they are used here.

- **Correlation ID** -- one identifier propagated through headers and logged at every hop, so one request can be assembled across services (Q 12).
- **Trigger** -- the event that activated the failure today; contrasts with the cause, which made failure possible at all (Q 36).
- **Root cause** -- the changeable condition that, when fixed, ends the failure class; must be actionable in one sentence (Q 40).
- **Falsifier** -- the observation that would prove a hypothesis false; written before the experiment runs (Q 22).
- **Heisenbug** -- a failure that changes or vanishes under observation; the reason instrumentation replaces live debugging (law 7, Q 71).
- **Hunch budget** -- the fixed count of intuition-driven experiments before the systematic sweep begins (Q 34).
- **Two-failure law** -- intersect two occurrences of a symptom; the shared conditions are the suspects (Q 25).
- **Tripwire** -- instrumentation plus an alert armed for the next real occurrence of an unreproducible bug (Q 72).
- **Cannikin law** -- an unverified fix is not a fix; verification happens in the environment class where the failure lived (law 11, Q 50).
- **Divergence point** -- the observable where two hypotheses' predictions differ; the minimum useful experiment (Q 23).
- **Reproduction record** -- steps, environment, input, timing, and observed versus expected, written before any change (Q 1).
- **Evidence block** -- the delivery note stating what was verified, with what output, and what was not, with why; borrowed from the build skill's reporting gate.
- **Session log** -- the running record of reproduction, evidence, hypotheses, and verdicts that makes the session resumable (Q 19, Q 27).
- **Guardrail** -- the automated check (test, constraint, lint, alert) that catches the class of the bug, not just the instance (Q 43, Q 49).
- **Dry run** -- an experiment mode that logs the would-be write instead of performing it; the zero-risk first rung in production (Q 31).
- **Cohort** -- the flag-defined fraction of traffic a flag experiment applies to; the dimension that turns "intermittent" into "specific" (Q 30, Q 59).
- **Expand-contract** -- the migration pattern that adds before it removes, so old code runs against new schema for one release (Q 92).
- **Decorated gate** -- a checklist whose marks are filled but whose evidence is missing; passes nothing (checklist intro in [debug-checklists.md](../checklists/debug-checklists.md)).

## 17. Reading order by time available

Pick the row that matches your clock; each row is a coherent path through this file and its neighbors.

```text
2 minutes:  section 12 (the session card), then start the session
10 minutes: your situation in section 10, plus the two or three
            questions it names, then the matching checklist sheet
30 minutes: groups 1-2 (reproduction, evidence) before your next
            session starts; the first hour is where sessions are won
an hour:    groups 3-5 (hypotheses, experimentation, root cause) --
            the reasoning core of the method
half a day: the whole file plus the eleven worked cases in
            [rca-case-studies.md](../examples/rca-case-studies.md),
            which show every answer above surviving real mess
```

New to debugging: read groups 1, 2, and 6 first -- reproduction, evidence, and regression testing are the load-bearing walls. Experienced but stalled: section 10's situation index and Q 78 (the time box) usually move a stuck session more than another tool.

## 18. Cross-references to the rest of the skill

This FAQ is the question layer. Everything it links, and where it sits:

- [../../collestro-debug.md](../../collestro-debug/SKILL.md) -- the skill entry point: the workflow, standards, and anti-patterns this FAQ elaborates.
- [../laws/debugging-laws.md](../laws/debugging-laws.md) -- the sixteen laws; every "why" this file gestures at lives there.
- [../rules/debug-rule-catalog.md](../rules/debug-rule-catalog.md) -- sixty numbered rules in six bands; what to type next, with verification methods.
- [../checklists/debug-checklists.md](../checklists/debug-checklists.md) -- nine printable worksheets plus the one-page session card and quick paths by symptom class.
- [../references/playbooks.md](../references/playbooks.md) -- recipes for the four expensive classes: flaky tests, memory leaks, race conditions, slow queries.
- [../examples/rca-case-studies.md](../examples/rca-case-studies.md) -- eleven full investigations with the dead hypotheses left in.
- [../examples/failure-case-library-part-01.md](../examples/failure-case-library-part-01.md) through [part 04](../examples/failure-case-library-part-04.md) -- three hundred nine symptom-cause-prevention triples.
- [../references/error-and-recovery-catalog.md](../references/error-and-recovery-catalog.md) -- error codes, triggers, user messages, and recovery actions for the support-facing half of an incident.
- [../workflows/debugging-and-rca-skills.md](../workflows/debugging-and-rca-skills.md) -- the process card form of the workflow (SK-06).

Neighboring skills this file reaches into: the build skill's testing patterns at [../../collestro-build/references/testing.md](../../collestro-build/references/testing.md) and its migration workflow at [../../collestro-build/workflows/implementation-workflows.md](../../collestro-build/workflows/implementation-workflows.md); the review FAQ's fix-review craft at [../../collestro-review/faq/review-faq.md](../../collestro-review/faq/review-faq.md); the ship skill's release and incident halves at [../../collestro-ship/workflows/deployment-workflows.md](../../collestro-ship/workflows/deployment-workflows.md); and the build FAQ at [../../collestro-build/faq/build-faq.md](../../collestro-build/faq/build-faq.md), which covers the implementation discipline a fix's PR must satisfy.

## 19. Question intake and where this FAQ ends

When a question is not here, intake it with the same shape the answers use, so it can graduate into the file later:

```text
Situation:  the stall, in one line ("staging green, prod red")
Tried:      what was already run, with counts ("30 runs, 0 fails")
Constraint: what cannot be done here ("no prod ssh")
Best guess: current leading hypothesis, if any
```

This file deliberately does not cover: the four expensive bug classes' full recipes (the playbooks own those), the normative rule wording (the rule catalog owns it), the worked end-to-end narratives (the case studies own those), and release-side incident management (the ship skill owns that). When an answer here and a rule disagree, the rule wins and the deviation is recorded; when an answer here and a law disagree, re-read the law -- the answer is probably misapplied outside its edge cases.

Maintenance: when a session produces a question the file cannot answer, add it to the group that matches the workflow phase, in the same format -- a question, a concrete answer with commands or excerpts, and a pointer into the deeper files. Keep the count in the intro honest, keep the question index complete, and keep every answer ASCII, fence-balanced, and link-verified.

## 20. Audit your last session

Fifteen questions to ask after any debugging session, each with the artifact that proves the answer. A session that scores fifteen honest answers is a session the next engineer can inherit; a session that scores three was an hour of motion.

```text
1.  Did a reproduction record exist before the first edit?  (Q 1)
2.  Was the failure rate measured before theorizing?        (Q 3)
3.  Was evidence captured before any change?                (Q 10)
4.  Did every log query carry a window and an ID?           (Q 11)
5.  Were three or more hypotheses on the table?             (Q 20)
6.  Could each hypothesis state its own falsifier?          (Q 22)
7.  Did any experiment change two variables at once?        (Q 29)
8.  Was the cheapest separating experiment used first?      (Q 28)
9.  Is the trigger distinguished from the cause?            (Q 36)
10. Does the cause statement survive a cold reader?         (Q 40)
11. Does the regression test fail on the parent commit?     (Q 45)
12. Was the fix verified where the failure lived?           (Q 50)
13. Is the workaround (if any) expiring on a date?          (Q 42)
14. Are the dead hypotheses recorded with verdicts?         (Q 19, Q 27)
15. Could a stranger resume the session from the notes?     (Q 19)
```

Score honestly: questions 1, 3, and 11 are the load-bearing three -- a session that misses those is repeating itself regardless of how the other twelve went. Run the audit after incidents, not after every typo fix; the audit is for sessions that cost more than an hour.

## 21. Common objections and answers

The objections this method actually receives, with the answers that hold up in a room.

**"Reproduction takes too long -- the customer is waiting."** The workaround ships without a reproduction; the fix does not. A fix you cannot reproduce you cannot verify, and the cannikin law makes that explicit: an unverified fix is a rumor with a deploy attached (Q 1, Q 50).

**"I already know what it is."** Then one experiment should confirm it in minutes -- write the prediction and falsifier, run it, and either you are done or you have learned your certainty was a hypothesis (Q 22, Q 24).

**"The bug is on someone else's service."** Contribute evidence on demand; own the hypothesis table closest to the user. Parallel uncoordinated investigations triple the work and split the verdict vocabulary (Q 84).

**"Bisect is too slow for our repo."** Then narrow the judgment command to one test file and run it nightly against the failing fingerprint; bisect's cost is the test, not the search (Q 16).

**"Debug flags are tech debt."** Flags without TTLs are; flags with expiry dates and a tripwire review are the cheapest instrument you own (Q 26, Q 101).

**"This is too much process for a small bug."** The card scales down: for a one-file typo, the session is repro, fix, test, done. The process cost is proportional because every step's output is one line long for a small bug (section 12).

**"We ship the fix and skip the postmortem."** That is how the same incident returns wearing a different service's name. The 30-minute debrief with owned actions is the cheap version of learning (Q 44).

**"Logging fixes can wait."** They cannot: the next incident of this class starts blind without the correlation ID and the boundary log. The log-first law makes the logging fix part of this incident, not the next one (Q 11, Q 97).

## 22. The severity decision card

When the bug is confirmed but the room disagrees on urgency, decide by class in this order. The first matching row wins.

| Row | Class | Decision | Typical evidence |
| --- | --- | --- | --- |
| 1 | Corrupts, duplicates, or loses user data | Workaround today, fix now | Invariant query with nonzero count (Q 100) |
| 2 | Moves money or breaches authorization | Workaround today, fix now | Ledger mismatch or authz log excerpt |
| 3 | Blocks a user flow for everyone | Hotfix window | Error-rate split by path (Q 76) |
| 4 | Blocks one cohort, tenant, or locale | Scheduled fix, cohort tripwire | Cohort split of failures (Q 59, Q 85) |
| 5 | Degrades within SLO budget | Scheduled with budget owner sign-off | p95/p99 comparison (Q 88) |
| 6 | Cosmetic or message quality | Backlog with reproduction attached | Fixture that still triggers (Q 48) |

Every row's "typical evidence" column is checkable, which is the point: severity argued from evidence ends when the evidence is shown. The priority fields in the failure case library ([part 01](../examples/failure-case-library-part-01.md)) and the rule catalog's severity legend give the citable vocabulary when the room needs a source.

## 23. Session anti-patterns

Ten patterns that make sessions look busy while the cause stays hidden. Each names the correction; the anti-pattern tables in [../../collestro-debug.md](../../collestro-debug/SKILL.md) and the workflows file cover the general versions, these are the session-level ones this FAQ's answers correct.

| Anti-pattern | Signature | Correction |
| --- | --- | --- |
| Shotgun edit | Three files changed between two observations | Revert, then one variable (Q 29) |
| Dashboard staring | Same charts reloaded for an hour | Two-window log diff instead (Q 76) |
| Fix by revert ritual | Every incident ends in rollback, nothing learned | Pair the rollback with the cause chain (Q 36) |
| Hypothesis inflation | Ten open hypotheses, none falsifiable | Rewrite each with a prediction (Q 22) |
| Test talisman | Green test that never reproduced the bug | Fail it on the parent commit (Q 45) |
| Log re-run | Verbosity raised instead of logs read | Mine the existing window first (Q 70, Q 76) |
| Customer-data gravity | Full prod dump pulled to a laptop | Shape, mask, and seed (Q 4) |
| Premature ticket | RCA filed before the why-chain stops | Stop at the actionable layer (Q 37) |
| Blame leak | "Who deployed this?" in the channel | Conditions and artifacts, not people (Q 44) |
| Session amnesia | Verdicts held in memory, not in the log | One line per hypothesis, updated now (Q 27) |

## 24. Training drills

Ten drills that build the reflexes before an incident does. Each takes under an hour and uses only your own repositories.

```text
1.  Take any recent bug ticket and write its reproduction record
    from artifacts alone. Score it with Q 1's five facts.
2.  Pick a service and produce its two-window log diff for a
    healthy and a broken hour (Q 76).
3.  Run a bisect on a real historical regression; keep the log.
4.  Write the falsifiable form of three open hypotheses from a
    real ticket (Q 22).
5.  Design the divergence experiment for two colliding
    predictions (Q 23), then run the cheap half of it.
6.  Convert one fixed bug's cause into a class guard (Q 43, Q 49).
7.  Time-box yourself to 45 minutes on a parked bug; deliver the
    box's artifact, not a fix (Q 78).
8.  Write the session log for your last session from memory, then
    compare it with the terminal history (Q 19, Q 27).
9.  Reproduce a race with a two-client barrier script (Q 6).
10. Reconcile one old "Something went wrong" to its catalog
    reference ID and trigger (Q 98).
```

Run drill 8 first: the gap between the log you write from memory and the session you actually ran is the most persuasive argument for the whole method. Teams that drill quarterly write shorter session logs and stop re-walking dead hypotheses.

## 25. Maintenance notes

This file grows the way the session log does: one question at a time, in the format the existing answers use.

- **Intake.** A question enters when a real session stalls on it and the answer is not already in the laws, rules, checklists, playbooks, or case studies -- this file links, it does not duplicate.
- **Format.** Question as a heading, answer as concrete text with commands or excerpts, and one pointer into the deeper files. Answers stay ASCII, fence-balanced, and free of placeholders.
- **Grouping.** Questions join the group that matches the workflow phase where they arise; the troubleshooting group absorbs the stalls that are not yet their own class.
- **Counts.** When the totals change, the intro count and the question index in section 11 change with them; both are checked together.
- **Pruning.** An answer whose content has migrated into a rule or a playbook becomes a link to that file, not a second copy.

The neighbor FAQ files follow the same conventions: [../../collestro-build/faq/build-faq.md](../../collestro-build/faq/build-faq.md) for implementation questions, [../../collestro-review/faq/review-faq.md](../../collestro-review/faq/review-faq.md) for review craft, and the entry points `collestro-debug.md` and `collestro-build.md` remain the routing layer for everything else.

## 26. Before your next session: the ninety-second warmup

A short warmup that costs almost nothing and changes how the first hour goes. Run it once before any session expected to cost more than an hour.

```text
1.  Open a fresh note titled with the incident ID.
2.  Write the five-fact reproduction template, empty          (Q 1)
3.  List the three questions you expect this session to answer.
4.  Name your budget: hours, hunch experiments, stop rule      (Q 34, Q 78)
5.  Pick the first command you will run and why.               (Q 10)
```

```bash
# the fifth item usually looks like this -- one command, one reason
kubectl logs deploy/checkout --since=2h --tail=500 | rg "ERROR|timeout"
# reason: establish whether the failure is still occurring before
# any hypothesis gets a voice
```

The warmup works because it forces the session to start with artifacts instead of assumptions: the empty template, the named budget, and the first command are all commitments made while calm. Sessions that start this way produce session logs as a side effect, which is exactly what the handoff and the audit (sections 14, 20) consume later.

## 27. A closing note

Every method in this file exists to protect one resource: the next hour of the next engineer. A session that reproduces, measures, and records leaves the codebase and the team smarter; a session that flails leaves only a diff. When the two modes feel identical from the inside -- and they do -- the checklists and the question index are how you tell them apart from the outside.

Debugging is an investigation, not a series of random edits. The workflow is short: reproduce, collect evidence, hypothesize, experiment, fix the cause, add the regression test, verify where it failed, and write it down. Everything between those steps is this file: the questions that come up in the middle, answered concretely, with commands you can run and excerpts you can compare against.

Three habits keep this file honest as it grows: every new answer carries a command or an excerpt, every new question joins the question index the day it lands, and every claim that cannot be verified here links to the file that can. A FAQ that drifts from its sources is worse than none.

When in doubt about the next move, return to the first line of the entry point: reproduce, then evidence, then hypotheses, then the cheapest experiment. The order holds whether the bug is in a query plan, a container image, or a timezone corner.

That order, run patiently and recorded as you go, is the whole skill; this FAQ is only the questions that come up on the way.
