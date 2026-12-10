# Debugging Laws

This file holds the fifteen laws that govern debugging and root-cause
investigation under the collestor-debug skill. A law is a principle that holds
across languages, stacks, and team sizes; it explains why a method works. The
companion catalog `../rules/debug-rule-catalog.md` holds sixty rules that turn
these laws into numbered, verifiable procedures. Laws say why; rules say what
to type next.

Two failure modes recur in debugging practice. The first is flailing: changing
code in whatever order feels productive until the symptom moves or disappears.
The second is ritual: following a process card so literally that evidence is
collected but never allowed to overturn the plan. The laws below exist to
prevent both. They are few on purpose, stated sharply on purpose, and each one
names the mistake it exists to stop.

Attribution policy: when a law traces to a named researcher, book, or company
practice, the source is named with its date. When a law is engineering
folklore with no reliable author, it is marked as folklore. Nothing in this
file is attributed to a person who did not say or write it.

## Table of contents

- [0. Introduction: law versus rule](#0-introduction-law-versus-rule)
- [1. Reproduce or it did not happen](#1-reproduce-or-it-did-not-happen)
- [2. Evidence beats intuition](#2-evidence-beats-intuition)
- [3. One variable at a time](#3-one-variable-at-a-time)
- [4. The most recent change is the prime suspect](#4-the-most-recent-change-is-the-prime-suspect)
- [5. Correlation is not causation](#5-correlation-is-not-causation)
- [6. The bug hides where you are not looking](#6-the-bug-hides-where-you-are-not-looking)
- [7. The Heisenbug law](#7-the-heisenbug-law)
- [8. Fix the cause, not the symptom](#8-fix-the-cause-not-the-symptom)
- [9. Every bug is a missing test](#9-every-bug-is-a-missing-test)
- [10. The hunch budget](#10-the-hunch-budget)
- [11. The cannikin law: an unverified fix is not a fix](#11-the-cannikin-law-an-unverified-fix-is-not-a-fix)
- [12. Simpson's paradox in metrics debugging](#12-simpsons-paradox-in-metrics-debugging)
- [13. The two-failure law](#13-the-two-failure-law)
- [14. The log-first law](#14-the-log-first-law)
- [15. Root cause recursivity](#15-root-cause-recursivity)
- [16. When laws conflict](#16-when-laws-conflict)

## 0. Introduction: law versus rule

A rule is checkable from the outside. "Attach a correlation ID before querying
logs" is a rule: an observer can look at a session and say whether it happened.
A law is checkable only by outcome. "Evidence beats intuition" is a law: you
cannot verify compliance mid-session, but a team that ignores it will show a
characteristic signature of waste -- deploys made on hunches, fixes that do
not hold, debates settled by seniority.

The distinction matters because rules and laws fail differently. A broken rule
is obvious immediately and cheap to correct. A broken law is invisible for
weeks and expensive to discover, because the session still produces commits,
tickets, and even fixes -- just the wrong ones. When a debugging session feels
busy but the cause never gets closer, audit the session against the laws
before adding more rules.

Each law in this file uses the same nine-part anatomy so it can be skimmed
under pressure:

1. Statement: the law in two to four sentences, including what it forbids.
2. One-line form: the version to repeat in an incident channel.
3. Origin and observation: where the idea comes from, honestly attributed.
4. Why it works: the mechanism that makes the law hold.
5. How to apply: the operational steps, in order.
6. Good example: a scenario where the law produces a faster or safer outcome.
7. Anti-example: a scenario where breaking the law produced waste or risk.
8. Edge cases: where the law bends or needs reinterpretation.
9. Common mistakes: the recurring misreadings of the law.

The laws are ordered by where they bite in an investigation. Laws 1 and 14
govern the start (reproduction and first evidence). Laws 2, 4, and 6 govern
evidence discipline. Laws 3, 10, and 13 govern experiments and hypotheses.
Laws 5 and 12 govern reading data. Law 7 governs interference between
observation and behavior. Laws 8, 9, 11, and 15 govern the fix and its proof.
That order is a reading order, not an execution order; real investigations
interleave them.

Relationship to the other knowledge files: the failure case library
(`../examples/`) lists concrete symptom-cause pairs; the error and recovery
catalog (`../references/error-and-recovery-catalog.md`) maps triggers to user
messages; the playbooks (`../references/playbooks.md`) give recipes for four
expensive bug classes; the workflow cards
(`../workflows/debugging-and-rca-skills.md`) define the process. This file
holds the layer under all of them: the principles that decide what to do when
the case library has no matching case, the playbook has no matching class, and
the process card says nothing about the anomaly in front of you.

How to use this file during an incident: read the law titles, apply the
one-line forms, and return to full sections only when the investigation
stalls. How to use it during review: score the postmortem against the laws
that were relevant, and feed each miss back into the rules catalog as a new or
amended rule. A law violated twice in one quarter deserves a rule with a
verification method; a rule nobody verifies deserves to be re-derived from
its law.

## 1. Reproduce or it did not happen

**Statement.** A defect that cannot be triggered on demand is not a defect you may
fix, guess at, or patch around; it is a defect you must instrument until a
reproduction exists. Until the failure happens when you choose to make it happen,
every conclusion about it is unverified and every fix you ship is untestable.

**One-line form.** No reproduction, no fix: instrument, narrow, and wait until the failure obeys you.

### Origin and observation

This maxim has no single author; it is the working consensus of engineering
practice, and its closest formal relative is Karl Popper's falsifiability
("Logik der Forschung", 1934): a claim that no observation could refute is not
part of science. An unreproducible bug report is the engineering analogue, a
claim no current observation can check. Reproducibility is treated the same
way in empirical research, where a result that cannot be repeated is not yet a
result. Inside this skill the law is operationalized by rules R-DBG-01 through
R-DBG-10, and it exists because teams keep observing the same expensive loop:
a developer patches code for a failure nobody can trigger, ships it, and the
failure returns, because nobody could say what was fixed or whether anything
was fixed at all.

### Why it works

Reproduction converts debugging from archaeology into science. With a reliable
trigger you gain four capabilities at once: you can bisect history to find the
change that introduced the failure; you can test candidate fixes and observe
the outcome in minutes; you can write the regression test that pins the fix;
and you can prove the bug existed at all, because some reported failures turn
out to be misread screens, stale caches on the reporter's side, or second-hand
stories. Reproduction also bounds the search: a trigger that needs a specific
browser, a specific row count, and a specific clock skew eliminates hundreds
of candidate causes before you read a single line of code. Without
reproduction you have none of these, and you are choosing a patch by taste.
The decisive argument is asymmetric cost: reproduction usually costs hours,
while an unreproducible "fix" costs days and returns.

### How to apply

1. Write down the exact steps, environment, inputs, and timing from the report
   before touching code; vague reports are the top reason reproduction fails.
2. Reproduce once using the report's literal steps; a half-matching
   reproduction may be triggering a different defect and will mislead you.
3. Shrink the reproduction: remove steps, rows, and configuration until the
   smallest script that still fails remains (rule R-DBG-06).
4. If it does not reproduce, instrument instead of guessing: add structured
   logs with request IDs, dump the relevant state, and ship the instrumentation.
5. For intermittents, measure a rate (per hour, per deploy, per cohort) so you
   know how many trials a fair test of a hypothesis requires.
6. When you believe you fixed it, replay the original reproduction; if it no
   longer exists in executable form, you have not finished (law 11).
7. Keep the reproduction in the repository or ticket so the next engineer can
   run it rather than read about it.

### Good example

A checkout endpoint fails for roughly one request in two hundred. The team
adds a request ID to the failure path plus a structured log that records the
idempotency key and the retry count. Within a day the log captures the failing
case: retries reuse a stale idempotency key after a connection reset.

```text
POST /checkout attempt=1 idem_key=ord-9f2c -> 500 conn_reset
POST /checkout attempt=2 idem_key=ord-9f2c -> 500 already_paid
POST /checkout attempt=3 idem_key=ord-9f2c -> 200 order_created
log 2024-03-02T09:14:02Z req_id=a1f9 stale idem key reused after reset
repro: replay the captured request against the patched build
verify: 200 order created exactly once across 200 replays
pinned: regression test check_replay_idem_key committed with the fix
```

### Anti-example

A developer reads a report that "the settings page is blank sometimes", cannot
reproduce it in an hour, and ships a guard that clears local storage on
render. The reported users still see a blank page, because their failure was a
null locale in a cookie the new guard never touches.

```text
support: "still blank" reported on 11 tickets over 6 weeks
code:    if (settings === undefined) localStorage.clear();
note:    guard shipped without a reproduction; no test added
cause:   null locale cookie set by an old subdomain redirect
cost:    ticket bounced between support and engineering twice
```

### Edge cases

- Truly nondeterministic hardware failures: reproduction is statistical (load,
  fault injection), not a deterministic script; state that openly.
- Data-dependent bugs: the reproduction may require the customer's data; export
  a masked copy before declaring the bug unreproducible.
- One-off incidents with destroyed evidence: the honest output is a hypothesis
  list plus instrumentation to capture the next occurrence.
- Time-locked bugs (month-end, DST switch): schedule the reproduction instead
  of waiting; the calendar is part of the trigger.

### Common mistakes

- Declaring "cannot reproduce" after three attempts from an armchair.
- Reproducing a different bug than the one reported because the steps were
  reconstructed from memory instead of taken from the report.
- Shipping a speculative fix and closing the ticket on hope.
- Treating the reporter as noise instead of asking for screenshots, console
  output, and environment details.
- Deleting the reproduction once the fix works, losing the verification tool.

### Related laws

- Law 7 (Heisenbug): instrumentation can suppress the very failure you reproduce.
- Law 13 (two-failure): intermittents need two conditions; find both to reproduce.
- Law 14 (log-first): logs are usually the cheapest path to a first reproduction.
- Law 11 (cannikin): the reproduction is also the instrument that verifies the fix.
- Law 10 (hunch budget): time spent chasing an unreproducible bug needs a cap.

---

## 2. Evidence beats intuition

**Statement.** When a hunch and an artifact disagree, the artifact wins without
appeal, no matter how senior the hunch or how experienced its holder.
Intuition may propose hypotheses; only evidence may eliminate them.

**One-line form.** The trace outranks the gut.

### Origin and observation

The psychological basis is measured, not guessed. Peter Wason's experiments on
hypothesis testing (reported in 1960 using the 2-4-6 task) showed that people
seek confirming instances of their rule and rarely search for refuters.
Daniel Kahneman and Amos Tversky's research program on judgment under
uncertainty (started 1974, synthesized in Kahneman's "Thinking, Fast and
Slow", 2011) documented how a fluent story overrides statistical facts and how
confidence tracks the coherence of a story rather than the amount of evidence
behind it. Debugging inherits both effects because a plausible causal story
about a bug feels like knowledge. The law is the engineering consequence: a
strong hunch is a hypothesis with a prior probability slightly above chance,
and it must earn the rest of its credibility from artifacts.

### Why it works

Intuition is trained on the failures an engineer has personally survived, so
it is excellent on frequent, local failure modes and poor on novel or
distributed ones. Memory also reconstructs: by the third day of an
investigation, engineers confidently "remember" log lines that were never
written. Artifacts cannot do this. A trace, a heap dump, or a query result is
dated, shareable, and re-checkable, which is why two engineers arguing from
artifacts converge in minutes while two arguing from experience converge only
when one outranks the other. Evidence also transfers: an artifact linked in
the incident document lets the next responder re-derive the conclusion without
repeating the investigation. The asymmetry of cost settles it: pulling a trace
is minutes; a wrong confident deploy is days.

### How to apply

1. Before reading code, pull the cheapest artifacts: logs for the failing
   request, the trace with timings, the metric around the failure window.
2. Write the hunch down as a hypothesis with a prediction: "if the pool is
   exhausted, connect time should spike while query time stays flat."
3. State in advance which observation would refute the hunch, and go look for
   that observation first, not last.
4. Treat seniority as a prior, not a proof: an expert guess still needs one
   artifact before it justifies a change.
5. When evidence contradicts the hunch, record why the hunch was wrong; that
   record is how intuition actually improves over years.
6. In discussions, require artifacts instead of adjectives: "slow" needs a
   number in milliseconds, "random" needs a rate, "since the deploy" needs two
   timestamps.
7. Link every claim in the ticket to the artifact that supports it, so
   reviewers can check rather than trust.

### Good example

An API times out for a subset of users. The channel fills with theories about
the database. Someone posts the trace instead: database time is 38 ms, and
serialization is 810 ms for users with large profile payloads. The two
database theories die in one message, and the fix (streaming serialization)
lands the same day.

```text
trace req_id=a1f9 total=861ms
  db.query users      38ms  rows=1
  db.query orders     12ms  rows=214
  serialize orders   810ms  rows=214   <- 94 percent of total
metric db.p95 (1h window) = 12ms, unchanged during incidents
conclusion: serialization, not the database
fix: stream serialization; timeout reports stop same day
```

### Anti-example

A senior engineer "knows" the ORM generates bad SQL, spends a night rewriting
the data layer, and ships it. The timeout reports keep arriving, and the
database p95 never moved because the database was never the problem. The real
cause is found two days later in the query log everyone skipped.

```text
deploy 2024-04-11 "rewrite data layer on hunch"
metric db.p95 before=14ms after=14ms (unchanged)
report: timeouts continue, ticket age +7d
rollback 2024-04-12; query log shows unindexed new filter column
index added 2024-04-13; timeouts stop
```

### Edge cases

- No telemetry exists yet: the hunch is then all you have, and the correct
  move is to spend it on choosing what to instrument, not what to change.
- Deep expertise in a stable domain (a language's type errors, a parser's
  quirks) is legitimate fast recognition; the law still requires one artifact
  before a production change rides on it.
- Artifacts can mislead (sampled traces, clock skew, dropped log lines); when
  two artifacts conflict, collect a third rather than picking the convenient
  one.

### Common mistakes

- Treating one user anecdote as evidence while ignoring aggregated metrics.
- Reading source code before pulling logs because reading code feels like work.
- Dismissing inconvenient artifacts as "probably stale" without checking age.
- Letting the loudest voice settle a factual question one query could settle.
- Recording conclusions without links, so nothing can be re-checked later.
- Calling a hunch "evidence" once it has been repeated aloud three times.

### Related laws

- Law 5 (correlation): the most seductive false evidence is a coincident graph.
- Law 10 (hunch budget): caps how long a hunch may run without an artifact.
- Law 14 (log-first): names the cheapest artifact to collect first.
- Law 6 (observability gap): explains why the artifact you need may not exist.
- Law 12 (Simpson's paradox): aggregate evidence can point the wrong way.

---

## 3. One variable at a time

**Statement.** Each experiment must change exactly one candidate cause and
observe one outcome. Changing several things between measurements destroys
attribution: even a successful outcome cannot tell you which change worked,
and a failed outcome cannot tell you whether all of them were wrong.

**One-line form.** If you changed two things, you learned nothing.

### Origin and observation

This is the debugging application of John Stuart Mill's method of difference
("A System of Logic", 1843): if two situations differ in exactly one
circumstance, and one produces the effect while the other does not, that
circumstance is causally connected to the effect. Modern controlled
experiments, clinical trials, and A/B testing are institutionalized versions
of the same method. Debugging needs the method more than most fields because
systems under investigation are noisy and the temptation to "try everything"
is strongest exactly when the engineer feels most behind schedule. Rule
R-DBG-31 turns the principle into a logged procedure.

### Why it works

Two simultaneous changes already confound attribution, and the confounding
grows multiplicatively: four changes produce fifteen distinct combinations you
cannot distinguish. Attribution is not a nicety; it is what makes reverting
safe. If the bundle "fixed" the bug, you cannot remove the part that carries
risk, and if the bundle "did nothing", you cannot tell whether one component
helped while another hurt. Single-variable changes also keep the feedback loop
honest: a before-and-after comparison with one delta is a measurement, while a
comparison across five deltas is a mood. Finally, one variable at a time
protects the system state: after each experiment the system returns to a known
configuration, so the next experiment starts from solid ground.

### How to apply

1. List the candidate variables you intend to touch: config, versions, data,
   ordering, and environment.
2. Order them by expected information gain per unit of effort; cheapest
   discriminating tests first.
3. Change exactly one variable, and write down what you changed before you
   change it, not after.
4. Measure the same signal with the same method before and after; switching
   probes midstream is itself a second variable.
5. Revert the change if it had no effect, so the system returns to a known
   state before the next experiment.
6. If two variables are genuinely inseparable (schema plus code), say so and
   design the deploy to expose the seam, for example expand-and-contract with
   a flag-gated reader.
7. In an emergency, mitigation may change many things at once; log each one so
   the attribution work can be reconstructed after the fire.
8. On a release train, isolate bundled changes behind flags so the flag flip
   is the experiment.

### Good example

A CI suite flakes on one job. The team suspends judgment and runs a
two-experiment sequence, recording each result before starting the next
experiment. Two clean steps separate the variables and identify the cause.

```text
exp1: parallelism=off          -> 3 failures / 20 runs  (reverted)
exp2: ci-node 21.6 -> 20.11    -> 0 failures / 20 runs  (kept)
baseline: 21 runs on pinned 20.11 before exp2, all green
diff: - image: ci-node:21  + image: ci-node:20.11
note: retry added earlier had masked the version mismatch
follow-up: remove retry; suite stays green 50 runs
law check: two experiments, two variables, two log lines
```

### Anti-example

One commit upgrades dependencies, changes the runner image, and adds retries
around the flaky assertion. The suite goes green and the team moves on. Two
weeks later the retry is removed during cleanup and the flake returns worse.

```text
commit 7c31d0 "deps + ci image + retry flaky test"  (3 changes)
merge -> green, closed as fixed
cleanup 84ee2b removes retry -> flake returns, worse
bisect impossible: bundle spans package.lock + image + test
panic revert of whole upgrade; root cause still unknown
```

### Edge cases

- Deploy pipelines that batch changes: use flags or staged rollouts to keep
  the runtime state one-variable even when the repository is not.
- The measurement itself is a variable: changing the probe and the target
  together is two changes; keep the probe fixed or calibrate it separately.
- Interacting causes are real (law 13): when two conditions are required, the
  discipline stays one variable per experiment, just with two experiments.
- Time is a variable: re-running at a different hour can flip a timing bug;
  note the clock in the experiment log.
- Reverts count as a variable change too; log them like any experiment.

### Common mistakes

- Bundling a fix with "while I am here" cleanup in the same change.
- Calling a revert plus a new change a single variable; it is two experiments.
- Skipping the baseline measurement, leaving the before state in memory only.
- Changing the test data along with the code, then crediting the code.
- Measuring a different signal after the change than before it.
- Recording what changed after the results, from memory, incompletely.

### Related laws

- Law 4 (recent change): narrows which single variable to try first.
- Law 11 (cannikin): a bundled fix cannot be verified as the actual fix.
- Law 10 (hunch budget): stops blind permutation of variables.
- Law 13 (two-failure): interacting conditions need one experiment each.
- Law 12 (Simpson's paradox): aggregation is a hidden variable in metrics.

---

## 4. The most recent change is the prime suspect

**Statement.** If a system behaved acceptably before a change and misbehaves
after it, that change is the prime suspect regardless of how innocent it
looks, how well it was reviewed, or how unrelated it appears. Suspect means
interrogate, not convict: the change explains the trigger, and only evidence
decides the case.

**One-line form.** New bug, new code: interrogate the diff before the architecture.

### Origin and observation

No single author claims this maxim; it is codified practice, strengthened by
tooling. Git's bisect command mechanizes the search over the change window,
and release engineering's change freezes exist because the correlation between
change and failure is reliable enough to institutionalize. Incident reviews
across organizations that never coordinated repeat the same first question:
"what changed?". The maxim's honest caveat: the change that triggers the
failure is not always the change that contains the defect; a dormant flaw can
sit for months until an unrelated change activates it. That caveat is why the
law says "prime suspect", not "guilty party", and why confirmation (rule
R-DBG-31) is still required.

### Why it works

A system that worked yesterday and fails today crossed from a known state into
an unknown one, and the diff between the states is the shortest list of
candidate causes you will ever get. Human memory is a poor substitute: "we
did not change anything" is usually false once config, data volume, traffic
mix, certificates, and dependency versions are counted as changes. The prior
probability that the recent change is involved is high enough that skipping it
wastes the cheapest investigation available. The law also protects against the
opposite bias: blaming the new feature by association even when it is
innocent. Treating the change as a suspect, not a verdict, keeps the method
honest: interrogate it, revert or fix it, and verify what happened.

### How to apply

1. Build the change timeline before theorizing: deploys, config edits, schema
   migrations, feature flags, infrastructure updates, and data backfills.
2. Read the diff of the suspect change end to end before running anything;
   the defect is often visible to a careful reader.
3. If the regression window is known, bisect it mechanically instead of
   guessing which commit is guilty; six runs can search forty commits.
4. Decide revert-versus-fix-forward on user impact, not on pride; a revert
   buys time and is itself evidence (rule R-DBG-47).
5. Count non-code changes as changes: TTL expiries, certificate rotations,
   upstream API updates, traffic mix shifts, and calendar effects all count
   as suspects.
6. Confirm attribution by re-applying the suspect change and observing the
   failure return, then removing it again.
7. When no recent change fits, widen the search to the un-instrumented layers
   (law 6) and to drift in the environment itself.

### Good example

The p95 latency of an endpoint doubles the morning after release 2.31.0. The
team resists theory and bisects the release window, forty commits, in six test
runs. The culprit is a commit that switched a cache key from a static prefix
to a date-based one, and the whole path takes under an hour.

```text
bisect: 40 commits, 6 runs -> 0f2b1c7 "cache key: use date prefix"
effect: hit rate 91% -> 34% after 00:00 UTC rollover
revert: hit rate 91%, p95 back to baseline within 15 minutes
reapply: regression reproduces on demand
fix: static key + version bump, regression test on key stability
ticket: links bisect log and before/after hit-rate graph
note: found in 50 minutes; no profiling sessions needed
```

### Anti-example

Error rates rise on Thursday. The team spends three days studying the service
framework, the oldest component, because it is the code everyone knows least.
Nobody checks the Wednesday config change that raised the pool's minimum
size, even though pulling the week's diff was a ten-minute task.

```text
wed 18:04 config: db.pool.min_idle 2 -> 20 (untouched during debugging)
fri-sun: framework study, no findings
mon 09:12 diff review of week's changes -> config commit found
mon 09:40 revert -> error rate normal in 20 minutes
cost: 3.5 days; suspect was in the first diff that was never pulled
```

### Edge cases

- Long-dormant defects surface without any code change: the "change" is in
  the data (row count crossed a threshold) or in the calendar (month-end
  load), so widen the definition of change before abandoning the law.
- Two changes landed the same day: treat them as two suspects and test one at
  a time (law 3); reverting both at once teaches nothing about either.
- The change is external (a vendor API update): you cannot revert it, so you
  reproduce it against a pinned old version to confirm the trigger.
- The change window is unknown: widen with logs and metrics, or instrument
  for the next occurrence rather than guessing the window.

### Common mistakes

- Excluding config, infrastructure, and data changes from "what changed".
- Trusting "we changed nothing" because nobody remembers a change.
- Blaming the newest feature by association without reading its diff.
- Reverting silently, losing the evidence that attribution requires.
- Stopping at the trigger change without chasing the systemic cause (law 15).
- Treating "prime suspect" as a verdict and skipping confirmation.

### Related laws

- Law 3 (one variable): the suspect list is a variable list; test one at a time.
- Law 15 (root cause recursivity): the change explains the trigger, not the systemic cause.
- Law 6 (observability gap): when no change fits, look in the dark layers.
- Law 11 (cannikin): reverting is verified by the metric, not by hope.
- Law 10 (hunch budget): caps time spent on changes that were never in the window.

---

## 5. Correlation is not causation

**Statement.** A metric that moves together with the failure is a lead, not a
verdict. Before acting on a correlation, name the mechanism that connects
cause to effect, check the direction and lag, and where possible confirm by
intervention. Two graphs that overlap on a dashboard share a timestamp axis,
not necessarily a mechanism.

**One-line form.** Moving together is not "because of".

### Origin and observation

The principle is a standard caution of statistics rather than a single named
theorem. The formal study of how associations mislead goes back at least to
Udny Yule (1903) and was formalized in Edward H. Simpson's 1951 paper on
contingency tables; Austin Bradford Hill's 1965 viewpoints for causation in
epidemiology gave practitioners a checklist for moving from association to
cause. Debugging borrows the caution wholesale because dashboards present
coincidence in the visual grammar of causation: two lines that move together
look guilty even when they share only a clock. The law's job is to force the
mechanism question before the intervention, not after the regret.

### Why it works

Large systems are full of common causes: a shared host, a shared clock, a
shared deploy, a shared traffic pattern. When a common cause drives two
metrics, they correlate strongly without either influencing the other. Time
of day is the classic confounder (errors and deploys both peak in working
hours), traffic mix is another (a slow cohort grows and drags the aggregate).
Correlation is still valuable: it is a lead with priority, and sometimes it is
the trail to the mechanism. The law forbids only the shortcut from "moves
together" to "because of", and demands the middle step: a mechanism that
explains the direction, the lag, and the size of the relationship.

### How to apply

1. When a metric correlates with the failure, write down the proposed
   mechanism in one sentence before acting on it.
2. Check the direction and lag: the cause should precede the effect, and
   bigger causes should produce bigger effects.
3. Hunt the third variable: time of day, weekday, traffic mix, region, and
   release cohort are the usual suspects.
4. Overlay the graphs in UTC with the same scale, and check whether the
   correlation survives correct alignment.
5. Segment the metric by cohort before concluding anything (law 12).
6. Confirm causation by intervention where possible: toggle the candidate
   cause and watch the effect move the predicted way.
7. If intervention is impossible, demand a mechanism consistent with all
   known facts, and mark the conclusion as unconfirmed.
8. Record the confirmed or refuted correlation in the ticket so the next
   responder does not re-test it.

### Good example

Error rates rise every night between 02:00 and 02:40. The on-call suspects
capacity and resists scaling the fleet. Instead, the mechanism question is
asked, and the database log answers it: nightly backups lock tables during
that exact window, and two interventions confirm the chain.

```text
errors/min (7d overlay, UTC): spike 02:00-02:40 nightly
db log: 02:00 backup starts; pg_dump holds locks on core tables
hypothesis: backup contention, not capacity
intervention: move backup to 04:00 -> spike moves to 04:00
intervention 2: hot standby for backup -> spike disappears
conclusion: correlation confirmed causal by moved intervention
ticket: backup schedule documented; alert tied to backup window
```

### Anti-example

A connection pool bump and an error spike land the same afternoon. The team
reverts the pool change, certain it is the cause. The spike continues, and
only later does anyone pull the vendor status page: the upstream API had been
degrading since lunch, unrelated to anything the team touched.

```text
14:12 config: pool.max 50 -> 80
14:20 errors/min: 3 -> 41
16:30 revert pool.max -> errors/min stays 44
17:05 vendor status: upstream degradation since 13:50
cost: one wasted deploy; real mitigation (circuit breaker) delayed a day
```

### Edge cases

- Causal chains do produce correlation, so a correlation remains a priority
  lead; the law demands verification, not dismissal.
- Small samples manufacture correlation constantly; require enough events for
  the pattern to be distinguishable from noise before over-reading it.
- A pre-registered experiment replaces inference: when you can randomize the
  suspected cause, do that and skip the debate.
- Proxy metrics can correlate while the true driver differs; trace to the
  user-visible outcome when stakes are high.
- Coincident deploys and vendor incidents deserve a shared blame check: ask
  what else changed.

### Common mistakes

- Concluding cause from a single dashboard screenshot without alignment checks.
- Overlaying graphs in local time zones and seeing false phase agreement.
- Stopping at the first plausible correlation instead of testing alternatives.
- Confusing the disappearance of a symptom with the cure of a cause.
- Ignoring cohort mix changes when reading aggregate movement.
- Treating vendor status pages as gossip rather than evidence.

### Related laws

- Law 12 (Simpson's paradox): the sharpest form of misleading correlation.
- Law 2 (evidence beats intuition): correlation feels intuitive; artifacts win.
- Law 3 (one variable): the confirming intervention must be single-variable.
- Law 4 (recent change): the change timeline often supplies the confounder.
- Law 11 (cannikin): correlation-based fixes fail verification most often.

---

## 6. The bug hides where you are not looking

**Statement.** If every instrumented region has been cleared and the failure
persists, the cause lives in a region you cannot see. Failures in
un-observed layers surface as symptoms in observed ones, and absence of logs
reads as absence of problems. The cure is to map the dark areas and light
them, not to stare harder at the bright ones.

**One-line form.** You will find the bug in the layer you have no reason to check.

### Origin and observation

The parable behind this law is the streetlight effect, usually told as a
drunken man searching for lost keys under the lamppost because the light is
better there. The story is folklore: it appears in collections of jokes and in
academic discussions of observation bias, with no reliable original author.
The mechanism it names is well documented in incident reviews: responders
examine the layers that have telemetry and the code they know best, while the
failure sits in a queue worker, a cron job, a proxy, a browser extension, or a
timezone conversion that nobody instrumented. The phrase "observability gap"
in this file names the blind region itself, not the parable.

### Why it works

Attention flows to what is visible. Instrumented code produces data, data
produces hypotheses, and hypotheses produce experiments, so the bright areas
of a system are investigated many times over while the dark areas are
investigated zero times. Failures in unobserved layers surface as symptoms in
observed ones: a worker's bad cache write appears as a web tier 500; a DNS
blip appears as random request timeouts; a timezone bug appears as wrong
aggregates. Because the dark layer emits nothing, its innocence cannot be
established by looking; only by instrumenting or by eliminating it
structurally. The law reframes "we checked everything" as "we checked
everything that emits signals", which is a smaller claim than it sounds.

### How to apply

1. Draw the full path of the failing operation, including invisible layers:
   clients, proxies, queues, workers, cron, DNS, storage, and time.
2. Mark each box as observed or dark; the dark boxes are your candidate list,
   and the least-understood dark box is the prime suspect.
3. Instrument a dark box before theorizing about it; passive logging beats
   speculation (rule R-DBG-25).
4. Check boundaries first: serialization, encodings, timezones, retries, and
   caches sit between layers and belong to neither.
5. Eliminate by construction: replace each layer with a stub and see whether
   the failure survives; where it dies is the home.
6. When truly stuck, test the cheapest blind spots first: clock skew, disk
   space, file descriptor limits, and DNS.
7. After the incident, close the gap: the dark box that hid this bug needs
   permanent telemetry, or the next bug will hide there too.

### Good example

Random 500s persist while every application service shows clean logs. The
team draws the request path and finds the unmonitored edge proxy with a
recently tuned buffer. Instrumenting the proxy reveals coalesced client
timeouts that the application tier records as 500s.

```text
path map: browser -> CDN -> edge proxy -> app -> db
observed: app(clean) db(clean)   dark: edge proxy
edge proxy access log (enabled): upstream timed out while reading
window: matches tuning commit from last quarter (buffer 8k -> 4k)
repro: payload of 6k triggers truncation on demand
fix: restore buffer + alert on proxy upstream timeouts
lesson: dark box instrumented; gap closed permanently
```

### Anti-example

Two engineers spend two days reading the controller code because it is the
layer they know best and the layer with the richest dashboards. Nobody opens
the nightly cron that refreshes the cache table, which has no logging at all
and has been writing rows with a bad locale since a Tuesday deploy.

```text
dashboards: web tier rich, worker tier rich, batch: none
debug: 2 days in controller and repository layers
actual: cron job cache_refresh wrote locale=de rows into en cache
symptom: wrong labels rendered for a subset of users
fix: cron corrected in 30 minutes once anyone looked
```

### Edge cases

- The gap can be in time, not space: a bug that fires only at 03:00 or at
  month-end needs scheduled observation, not just more code coverage.
- The gap can be in state: it fires only for users with a specific
  combination of flags, locale, or data shape.
- Instrumenting everything is unaffordable; prioritize dark boxes along the
  failing path by likelihood and blast radius.
- Some dark boxes belong to other teams; opening the gap may be an
  organizational task with its own ticket, not a local code change.
- A gap closed for one bug becomes permanent telemetry for the next.

### Common mistakes

- Treating "no errors logged in X" as "X is healthy" without checking what X
  logs.
- Debugging the layer with the best tools instead of the layer on the failing
  path.
- Forgetting client-side and network segments when the symptom is server-side.
- Assuming dashboards cover the system because they cover the services.
- Instrumenting only success paths, leaving failure paths dark.

### Related laws

- Law 14 (log-first): read what exists before adding what does not.
- Law 7 (Heisenbug): observation changes behavior; prefer passive probes.
- Law 13 (two-failure): one condition often lives in a dark layer.
- Law 2 (evidence beats intuition): absence of signals is not innocence.
- Law 1 (reproduce): the dark layer is where reproductions usually get stuck.

---

## 7. The Heisenbug law

**Statement.** Instrumentation can change the behavior under investigation. A
bug that disappears under the debugger, under extra logging, or in a debug
build is not fixed; it is displaced. The disappearance is evidence about the
bug's mechanism, and the ticket may not close until the failure is gone in
the configuration that failed.

**One-line form.** The bug that vanishes when watched is relocated, not removed.

### Origin and observation

The term "heisenbug" emerged in the IBM research community during the 1980s;
which researcher coined it first is disputed, so the honest attribution is to
that community as a whole. The name plays on Werner Heisenberg's uncertainty
principle: the act of measurement disturbs the measured system. The
complement, a "bohrbug" that fails deterministically under inspection,
appeared in the same vocabulary. Both terms are software folklore in the best
sense: widely used, precisely understood, and honest about their origin. The
law here is the operational discipline the term implies.

### Why it works

Observation perturbs systems through real mechanisms. Breakpoints halt
threads and collapse races that exist only when threads run freely; extra
logging changes timing, buffer sizes, and lock hold times; debug builds
disable inlining and pad memory layouts, so dangling pointers and
initialization-order bugs change behavior; profilers slow everything and move
contention. A bug that is timing-sensitive can therefore vanish the moment
you look at it, and the disappearance is evidence about the bug's mechanism,
not about its absence. Treating vanishing as fixing guarantees the bug's
return in production, where no debugger is attached and the timing that
surfaced it still exists.

### How to apply

1. Prefer passive, low-overhead evidence: structured logs written regardless
   of failure, trace spans, core dumps, and snapshot tools.
2. When the bug vanishes under instrumentation, treat the instrumentation as
   a variable: vary its overhead and watch the failure rate follow.
3. Use deterministic replay or forced scheduling (barriers, seeded delays)
   instead of waiting for luck to reproduce a race.
4. Extract the timing dependency explicitly: name the two events that must
   interleave and design a test that forces the interleave on demand.
5. Never close a ticket on the grounds that the bug "does not reproduce with
   logging on"; that sentence describes the probe, not the bug.
6. After the fix, verify with the instrumentation removed: the production
   configuration is the one that must pass (law 11).
7. Record which probe changed the behavior; that sensitivity is part of the
   diagnosis.

### Good example

A worker dies roughly once per hour, never under the debugger. The team
switches from debugger to passive tracing with per-event timestamps, captures
the interleaving, and forces it deterministically in a test with two
awaitable barriers.

```text
passive trace (no halts):
  09:41:02.113 worker: lease acquired ttl=30s
  09:41:03.050 gc: pauses 1.4s
  09:41:33.611 coordinator: lease expired -> reassign
  09:41:33.650 worker: writes with stale lease
forced repro: barrier after acquire; expire lease; assert no write
fix: fence token check before write
verify: forced interleaving 200/200 clean; probe removed, rate zero
```

### Anti-example

Adding debug prints makes the crash disappear, so the developer concludes the
logging fixed it and ships the logging. The crash returns in production the
following week, the prints are removed to reduce noise, and the cycle repeats
monthly for a quarter.

```text
with prints: 0 crashes in 500 runs (timing shifted)
without prints: 4 crashes in 500 runs
action taken: keep prints, close ticket            <- wrong
production: crash returns when load pattern shifts
quarterly cost: 3 repeats of the same investigation
```

### Edge cases

- Not all perturbation matters: coarse logging often leaves the failure rate
  unchanged; the law binds when observation changes the failure statistics.
- In tests, deterministic seeds and virtual clocks shrink the heisenbug
  surface; use them before fighting the effect in production.
- Some perturbation is beyond user-space control (CPU cache effects, NUMA,
  ECC), and the honest response is statistical reproduction plus hardware
  evidence.
- Record/replay tools convert heisenbugs into bohrbugs by freezing
  scheduling; prefer them when available.

### Common mistakes

- Concluding "cannot reproduce" from "does not reproduce under the debugger".
- Adding sleep() calls as a "fix" for races; the race remains, only less often.
- Shipping debug builds to production to catch the bug, forgetting to revert.
- Measuring with a probe whose overhead is comparable to the effect.
- Removing instrumentation before verification because the noise annoyed
  someone.
- Crediting the probe with the fix when the rate only moved slightly.

### Related laws

- Law 1 (reproduce): the vanishing act is reproduction's hardest case.
- Law 3 (one variable): the probe is a variable and must be isolated.
- Law 13 (two-failure): timing pairs are the classic two conditions.
- Law 11 (cannikin): verification must happen in the un-perturbed configuration.
- Law 6 (observability gap): passive telemetry is the gap-closing tool.

---

## 8. Fix the cause, not the symptom

**Statement.** A change that silences the visible failure without addressing
the mechanism that produced it is mitigation, not a fix. Mitigation has a
legitimate role during incidents, but it must be labeled, tracked, and
followed by a fix at the mechanism, or the failure will return wearing a new
face.

**One-line form.** If the mechanism survives the patch, the bug will be back.

### Origin and observation

The cause-versus-symptom discipline comes to engineering mostly through the
Toyota Production System. Sakichi Toyoda's five-whys method was developed
inside Toyota, and Taiichi Ohno codified it for a wider audience in "Toyota
Production System" (1988), describing repeated why-questions as the way to
reach the cause that removing the symptom never reaches. Modern root-cause
practice keeps the vocabulary: trigger, symptom, mechanism, systemic cause.
The law's sharp form, "if the mechanism survives the patch, the bug returns",
is the working consensus of incident review; it is stated here as a law
because in practice it is violated most often under deadline pressure, exactly
when the cost of violation is highest.

### Why it works

A symptom is the defect projected onto a surface far from its origin: memory
pressure appears as user-facing timeouts, a bad cache row appears as a wrong
price, DNS decay appears as intermittent 503s. Patching the projection leaves
the mechanism running, so the same defect will resurface under different
load, through a different path, or as a second symptom, usually at a worse
time. Symptom patches also accumulate: each one adds a guard, a retry, or a
restart, and the system becomes a museum of workarounds that engineers fear
to touch. Fixing the mechanism is usually more work once, and far less work
forever; it is the only outcome that lets the regression test assert
something true and stable instead of asserting on an accident of timing.

### How to apply

1. Write the mechanism sentence: "X causes Y, which surfaces as Z", and keep
   it in the ticket.
2. Locate the layer that owns the invariant the defect breaks; fix there, not
   where the symptom is loud.
3. If an incident forces mitigation first (restart, rollback, retry), file
   the follow-up for the cause with an owner and a date before the channel
   goes quiet.
4. Run the original reproduction against the fix; the old failure mode must
   disappear for the mechanism, not just for this input.
5. Re-expose the trigger deliberately in staging to confirm the fix holds
   under the original conditions.
6. Distinguish the trigger from the cause (law 15); a fix aimed at the
   trigger is a mitigation by definition.
7. Search the codebase for siblings of the defect; the same mechanism often
   has more than one surface.

### Good example

Pods restart nightly with out-of-memory errors. The tempting fix is a bigger
memory limit. The team writes the mechanism sentence, finds the listener
registry that never evicts disconnected clients, and fixes the eviction.
Memory stays flat for weeks without raising any limit.

```text
symptom:   OOMKilled at 03:40 nightly
mechanism: ListenerRegistry.add() never removes on disconnect
evidence:  heap dump: 1.9M ClientListener objects, all disconnected
fix:       registry.remove() on channelInactive + cap with metrics
verify:    soak 24h, heap plateaus at 410MB (was 1.6GB at hour 12)
test:      regression test forces connect/disconnect x 10k, asserts size
incident:  mitigation (bigger limit) noted as rejected with reason
```

### Anti-example

The team "fixes" the OOM with a nightly scheduled restart and closes the
ticket. The leak keeps growing; restarts move to every six hours as traffic
rises, and a year later the registry code is deleted by a refactor that never
knew it mattered, because nothing recorded the mechanism.

```text
cron: 03:30 kubectl rollout restart checkout   <- the "fix"
week 12: restart moved to 6h interval under growth
heap: leak untouched; registry grows monotonically
refactor: registry deleted as "dead code", leak now unbounded
outage: OOM within 40 minutes; nobody remembers the mechanism
```

### Edge cases

- Some symptoms deserve their own permanent fixes: a bounded retry around a
  genuinely flaky dependency is a design decision, not a mask, when the
  dependency is outside your control and the retry is documented as such.
- Mitigation and cause-fix can ship together during incidents; the violation
  is shipping the mitigation as final without a tracked follow-up.
- The "cause" has a cause (law 15): stop the chain when actionable, but do
  not stop at the first code-level cause if the system-level one is cheap to
  fix too.
- Fixes that change the mechanism require re-checking the siblings of the old
  symptom.

### Common mistakes

- Confusing the trigger with the cause and fixing the trigger.
- Calling a mitigation "temporary" without a ticket, owner, or date.
- Removing an old symptom guard before fixing the mechanism beneath it.
- Declaring victory at the first green build instead of replaying the
  original reproduction.
- Writing the mechanism sentence after the fix, untestable against evidence.

### Related laws

- Law 15 (root cause recursivity): supplies the stopping rule for "cause".
- Law 11 (cannikin): mitigation without verification is not a fix.
- Law 9 (missing test): the regression test asserts on the mechanism.
- Law 4 (recent change): separates the trigger from the preexisting cause.
- Law 13 (two-failure): partial mechanism fixes leave the other condition.

---

## 9. Every bug is a missing test

**Statement.** A defect that reached the user reveals a gap in the checks
that should have caught it. Finishing the fix therefore means closing that
gap: adding the test, check, lint, or alert that would have failed before the
bug shipped. A fix without its guard is half a fix, and the same class of
defect will enter through another door.

**One-line form.** If no test would have caught it, the fix is not finished.

### Origin and observation

This maxim belongs to the test-driven development community. Kent Beck's
Extreme Programming work (late 1990s) and his book "Test-Driven Development:
By Example" (2002) established the discipline of writing the failing test
first and treating the suite as the memory of every defect the team has paid
for. No single sentence is attributable to one author, and the phrasing here
is this file's; the underlying practice, however, is documented and widely
adopted. The maxim's edge is its universality: it holds even when the fix is
configuration, infrastructure, or a runbook change, because every one of
those can be guarded by some check.

### Why it works

Tests are how a codebase remembers. A defect that reached users crossed a
specific gap: no check existed that would have failed at build, deploy, or
runtime. The act of writing the failing test closes the gap and, done in that
order, verifies reproduction (law 1) and the fix (law 11) in one motion. The
test also encodes the mechanism at the right level, which makes the fix
reviewable: a reviewer can see what failure the change addresses. Finally,
the guard generalizes beyond the incident when it asserts on the failure mode
rather than the patched line, catching the same defect arriving through a
different door.

### How to apply

1. Before fixing, write the test that fails exactly as the bug did; run it
   and watch it fail.
2. Aim the test at the failure mode, not the code path, so the class of bug
   is caught, not this instance.
3. Keep it fast and deterministic: fixed clock, fixed seed, no network.
4. If the bug was environmental (config, infra), encode a check instead: CI
   job, config lint, or a startup assertion.
5. If the bug was a data shape, add a contract test or schema check.
6. Confirm red-before-green: the test must fail before the fix and pass after
   it, with no other changes in between; a test that was always green
   protects nothing.
7. If a test cannot exist, name the guard that will (alert, canary, runbook
   step) and treat it as the regression test equivalent.
8. Run the full suite, not just the new test; fixes often break neighbors.

### Good example

A report aggregation endpoint returns wrong totals for users west of UTC. The
fix starts with a test: freeze the clock at a boundary instant, set the
user's zone, assert the bucket. It fails before the fix and passes after, and
the suite now owns the lesson.

```text
test report_bucket_boundary:
  clock.freeze("2024-03-10T01:30:00Z"); user.tz = "Pacific/Kiritimati"
  expect bucket date "2024-03-10" (UTC+14 local date)
before fix: expected "2024-03-10", got "2024-03-09"  (FAIL)
fix: bucket by instant, format per-user tz at render
after fix: PASS; suite green; zone matrix added (UTC-11..UTC+14)
guard: contract test on aggregation, not on the patched line
note: red-before-green recorded in the PR
```

### Anti-example

A truncation bug is hotfixed with the message "trivial fix, no test needed".
The same truncation appears next quarter in a different endpoint, and the
second investigation repeats the first because nothing recorded the
mechanism.

```text
commit 5b2a11 "fix truncation" (no tests)
quarter later: same truncation in export endpoint
second investigation: 6 hours, identical root cause
third occurrence: in the nightly digest
pattern: a class of bug, not an instance; no guard ever added
```

### Edge cases

- Not every defect maps to a unit test; infrastructure and process bugs are
  guarded by CI checks, alerts, or runbook steps, which count as the
  regression test for this purpose.
- The reproduction is too slow for CI (hours-long soak): keep the fast test
  that asserts the mechanism, and schedule the soak separately.
- Legacy code without a harness: the first guard may be coarse (smoke test at
  the boundary); refine it later rather than shipping with nothing.
- A flaky regression test counts as a missing test; fix it or quarantine it
  with an owner.

### Common mistakes

- Writing the test after the fix and tuning it until it passes, without
  verifying it against the original defect.
- Testing the patched line only, leaving the failure mode uncovered.
- Letting regression tests become flaky and silently skipped.
- Counting coverage percentage instead of covered failure modes.
- Skipping the guard for trivial fixes, where bug classes hide.

### Related laws

- Law 11 (cannikin): the red-before-green test is the fix's verification.
- Law 1 (reproduce): the test is the reproduction in executable form.
- Law 8 (cause not symptom): the test asserts on the mechanism.
- Law 15 (root cause recursivity): systemic actions also need guards.
- Law 13 (two-failure): the test must force both conditions, not one.

---

## 10. The hunch budget

**Statement.** Cap the time spent on an untested hypothesis before demanding
evidence. Every hunch gets a declared budget and a written falsification
condition; when the budget expires, the session must produce an artifact or
park the hypothesis in writing. Unbounded pursuit of an untested idea is the
most expensive habit in debugging.

**One-line form.** Every hunch gets a timer; when it rings, produce evidence or park it.

### Origin and observation

This is a team practice rather than a named theorem, built on two documented
psychological results. The sunk cost effect (Arkes and Blumer, 1985, and the
escalation-of-commitment literature it belongs to) shows that people continue
investing in a failing course because of what they already spent. The planning
fallacy (Kahneman and Tversky) shows that people systematically underestimate
how long a task will take. A hunch without a budget suffers from both: each
experiment "almost" works, so quitting feels like waste, and the next test
always feels like the last one. Timeboxing converts the decision to drop from
a personal admission into a procedure.

### Why it works

Untested hypotheses absorb unbounded time because they generate their own
momentum: every failed experiment feels like progress toward the almost. The
budget makes the cost explicit and forces a written artifact at each
boundary: either the hypothesis gained evidence, or it is parked with a note.
Parking is not abandoning; parked hypotheses are revisited after cheaper
evidence is exhausted, which is exactly the order an investigation should
consume them. The budget also protects the person: time spent on a dead
hypothesis under a declared budget is process working as designed, not
individual failure, which keeps escalation and handover honest.

### How to apply

1. Set the budget when the hypothesis is formed, before the first experiment;
   thirty to ninety minutes is typical for a single hunch.
2. Write down what would count as confirmation or refutation before starting;
   a budget without a falsification condition is just a delay.
3. When the timer rings, produce the artifact or park the hypothesis in the
   written list with its state and next step.
4. Parked hypotheses are revisited only after cheaper evidence is exhausted,
   not in the same session by default.
5. Track the session as a whole: total time, hypotheses tried, artifacts
   gained; the log is the budget's receipt.
6. When all budgets are spent without convergence, escalate: a second pair of
   eyes is cheaper than a third day.
7. Announce extensions out loud and in writing; a budget that silently grows
   does not exist.
8. Mitigation during incidents is exempt; the budget governs cause-hunting,
   not stabilization.

### Good example

An engineer believes the CDN cache is serving stale bundles. The 45-minute
budget is declared in the channel with the falsification condition written
down. Purging cache in staging changes nothing; the hypothesis is parked in
the debug log with its state, and the session moves to the log evidence path,
where the real cause is found.

```text
hypothesis: stale CDN cache serves old bundle
budget: 45m; falsifier: purge + hard reload still fails
exp: purge staging CDN + bypass cache header -> symptom persists
result: hypothesis parked at 31m (under budget)
next: log-first; gateway log shows 404 from assets service
cause: deploy missed assets step for legacy entrypoint
budget spent total: 1h10m; artifacts: purge log, gateway log
```

### Anti-example

The same engineer spends two days on the CDN theory because each experiment
"almost" reproduces the symptom. No falsification condition was written, so
every ambiguous result counts as encouragement. The on-call rotation burns a
night, and the parked-at-minute-31 path above never happens.

```text
day 1: 6 cache experiments, all ambiguous, none recorded
day 2: "one more test" x 9, still no artifact
on-call: paged overnight for an unrelated alert, no handover
day 3: new engineer finds cause via gateway log in 40 minutes
postmortem note: no falsification conditions existed at any point
```

### Edge cases

- Incidents with user impact: mitigation first; the budget applies to cause
  hunting, not stabilization.
- Cheap-to-test but expensive-to-think hypotheses: budget the thinking too; a
  hypothesis that consumes an hour of design before its first experiment is
  already spending.
- When the timer rings exactly as evidence appears, extend once, out loud,
  with the new boundary written down.
- Very small budgets create thrash; tune the default to the team's
  environment rather than copying a number from elsewhere.

### Common mistakes

- Running with no explicit budget, so "a bit longer" repeats forever.
- Budgets without written falsification conditions; the box rings and nothing
  was decided.
- Parking without writing; memory-only parking is loss.
- Extending budgets silently, one experiment at a time.
- Applying the budget to stabilization work during live incidents.

### Related laws

- Law 2 (evidence beats intuition): the budget forces the artifact.
- Law 3 (one variable): budgeted experiments stay single-variable.
- Law 6 (observability gap): parking often means a dark layer needs light.
- Law 13 (two-failure): the second condition usually explains "almost".
- Law 15 (root cause recursivity): budgets apply to why-chains too.

---

## 11. The cannikin law: an unverified fix is not a fix

**Statement.** A change that has not been observed to correct the original
failure is not a fix; it is a hope with a commit hash. A green build, a clean
lint, and a successful deploy verify none of the things a fix must verify.
The ticket closes only when the original reproduction passes and the failure
signature stays absent in the environment that failed.

**One-line form.** Green build, shipped, closed: none of these verify anything.

### Origin and observation

The name comes from the "cannikin law", also told as the wooden barrel
principle: a barrel's capacity is set by its shortest stave, a story usually
presented as an old tale about a barrel with unequal planks. Its origin story
is folklore with no reliable first source, so it is marked as folklore here;
the phrase survives because the image is memorable. The discipline it labels
is standard engineering verification and validation practice: a change counts
as fixed only after observation against the original failure conditions. The
barrel image warns of the specific failure mode this law targets: a fix
verified anywhere except where the bug lives.

### Why it works

Fixes fail for three common reasons. The cause was wrong (law 2), so the
patch changed something unrelated. The fix was partial (law 13), removing one
of two required conditions. The verification environment differed from the
failure environment, so the patch passed where the bug never existed. Only
verification against the original reproduction distinguishes these from
success. The cost asymmetry is extreme: verification takes minutes when the
reproduction exists, while an unverified fix re-opens the incident, spends
credibility, and teaches the team that closing tickets is optional. The green
build, the clean lint, and the successful deploy verify none of these,
because none of them runs the failing scenario.

### How to apply

1. Replay the original reproduction before the fix (red) and after it
   (green); record both outcomes in the ticket.
2. Verify in the environment where the bug appeared, not only locally; if
   production-only, use canary or shadow verification with cohort labels.
3. Check rates, not anecdotes: one success proves little for an intermittent
   bug; run enough trials given the observed failure rate.
4. Define the verification window and the signature: what metric, what
   threshold, what duration counts as fixed.
5. For rate-based bugs, compute the trials needed so that zero failures in
   the window is meaningful, not lucky.
6. Write the verification method into the ticket before deploying, so the
   success criteria cannot drift.
7. Only close the ticket after the window closes with the signature absent;
   if the window is long, note the close as pending verification rather than
   fixed.

### Good example

A race condition fix lands with verification attached: the captured
interleaving is replayed two hundred times in CI, the canary runs twenty-four
hours with the failure signature monitored, and the ticket closes with the
numbers inside it.

```text
pre-fix:  forced interleaving fails 187/200 (red recorded)
post-fix: forced interleaving fails 0/200 (green recorded)
canary:   signature "duplicate_charge" count 24h = 0 (rate was 1/5000)
window:   24h chosen; at 1/5000 per request, ~1.4M requests observed
ticket:   verification method, windows, and numbers linked
status:   closed as fixed-with-verification
note:     same replay committed as the regression test (law 9)
```

### Anti-example

The fix ships on Friday with "works on my machine" and a green lint run. On
Monday the same ticket is reopened by a user report. Reviewing the change
shows it was a retry wrapper that masks the error rather than addressing the
mechanism, and no verification had been defined anywhere.

```text
fri 17:58 merge "wrap charge call in retry" (no tests, no canary)
mon 09:14 ticket reopened: duplicate_charge seen again
review: retry masks the error; mechanism untouched
audit: no verification method recorded pre-deploy
cost: incident + rollback + credibility
```

### Edge cases

- Customer-environment-specific bugs cannot always be verified directly;
  verify the closest proxy and state in the ticket exactly what was and was
  not verified.
- Urgent mitigation ships before verification; record the deferral with an
  owner and a date so "unverified" cannot become invisible.
- Some fixes are probabilistic by design (circuit breakers, retries); verify
  the bound, not the absence: the signature stays under threshold under the
  provoking conditions.
- Verification data belongs in the ticket, not in chat scrollback.
- When verification is impossible for now, say so in the ticket and keep it
  open.

### Common mistakes

- Verifying with new test paths instead of the original reproduction.
- Treating one successful run as proof for an intermittent bug.
- Verifying only on a developer laptop while the bug lived in production.
- Confusing "no more error logs" with "fixed" when logs are sampled.
- Closing tickets on deploy success instead of signature absence.
- Skipping the recorded red state, so the test may have always been green.

### Related laws

- Law 1 (reproduce): supplies the instrument this law requires.
- Law 9 (missing test): the verification usually becomes the regression test.
- Law 13 (two-failure): partial fixes pass single-condition verification.
- Law 8 (cause not symptom): masks fail verification eventually.
- Law 12 (Simpson's paradox): verification metrics need cohort honesty.

---

## 12. Simpson's paradox in metrics debugging

**Statement.** An aggregate metric can move in the opposite direction of
every cohort it contains. When an aggregate improves or degrades, check
whether the traffic mix shifted before crediting or blaming any change; the
weighted average answers a different question than the one you are asking.

**One-line form.** Check the mix before you celebrate or mourn the aggregate.

### Origin and observation

The paradox is named for Edward H. Simpson, whose 1951 paper "The
Interpretation of Interaction in Contingency Tables" described how an
association present in every subpopulation can reverse in the combined
population. Udny Yule discussed the phenomenon earlier (1903), and the name
"Simpson's paradox" was popularized later by Colin Blyth (1972). The honest
attribution therefore spans a century of statistics. Debugging inherits the
paradox wherever traffic is heterogeneous: releases, regions, device classes,
and plan tiers all create cohorts whose proportions shift, and every shift can
move an aggregate while every cohort moves the other way.

### Why it works

An aggregate is a weighted average, and the weights are cohort shares. When a
release reroutes traffic, an outage shifts load, or a feature changes who
uses a path, the weights move. Two consequences follow. First, the aggregate
can improve while every cohort worsens, because the share of the
fast-growing-but-slow cohort shrank; crediting a fix that hurt is the
dangerous direction. Second, a real regression can hide inside a stable
aggregate because a fast cohort grew. Both directions waste effort when read
naively: one cancels correct work, the other approves bad work. Cohort labels
turn the aggregate from a verdict into a question.

### How to apply

1. When an aggregate moves materially, segment it by the drivers that exist
   in your system: release version, region, device class, plan tier, and
   entry point are the usual generators of mix shifts.
2. Compare like-for-like windows: the same weekday and hour band, since
   weekly seasonality imitates cohort effects with embarrassing fidelity.
3. Check the mix first: compute each cohort's share before and after the
   window; a share change explains most reversals.
4. Report per-cohort metrics alongside aggregates in dashboards, so the
   reversal is visible before decisions are made.
5. When cohort trends disagree with the aggregate, trust the cohorts and
   investigate the mix shift as the primary suspect.
6. Pre-register which segments you will check during an incident; exploratory
   slicing finds noise as easily as signal (law 2).
7. Note cohort definition changes mid-window; renamed or re-keyed cohorts
   manufacture fake reversals.
8. Keep the segment query saved next to the dashboard link in the ticket.

### Good example

The p95 of the checkout API improves 20 percent the day after an
"optimization" release. Before celebrating, the team segments by release
version: both old and new cohorts are slower; the aggregate improved because
cached-plan traffic absorbed a bigger share. The release is reverted.

```text
aggregate p95: 840ms -> 672ms  (looks like a win)
by version:    v2.30: 810 -> 860ms (worse)
               v2.31: 815 -> 878ms (worse)
mix shift:     cached-plan share 38% -> 57% after release
conclusion:    release regressed both cohorts; aggregate lied
action:        revert; p95 by cohort recovers within the hour
lesson:        cohort panel pinned to the incident dashboard
```

### Anti-example

The team ships the release, quotes the aggregate improvement in the
changelog, and moves on. Two weeks later support tickets spike from the
slowest cohort, and the investigation starts from scratch because nobody kept
the cohort panel.

```text
changelog: "checkout p95 improved 20%"
tickets:   region-B mobile users +340% over 2 weeks
re-investigation: 3 days; finds the same regression
cause:     cohort panel never built; aggregate was the only view
repeat risk: next release repeats the pattern
```

### Edge cases

- Segmentation can overfit: slice too finely and noise will produce
  reversals everywhere; pre-register the segments and their expected
  directions.
- The paradox also appears in rates and counts (conversion, error ratios),
  not only in latency percentiles.
- Small cohorts carry wide error bars; a cohort-level "regression" may be
  sampling noise, so check event counts alongside percentages.
- Percentile aggregates are especially fragile; the p95 of a mix is not a mix
  of p95s.
- Cohort labels must survive log sampling, or slices will be biased.

### Common mistakes

- Comparing aggregates across a release boundary without cohort labels.
- Treating a mix-driven improvement as evidence that a fix worked.
- Discarding the segmentation when it contradicts the announcement.
- Ignoring that cohort definitions changed during the window.
- Slicing after seeing the anomaly without recording which slices were
  checked.

### Related laws

- Law 5 (correlation): mix shifts are the classic confounder.
- Law 2 (evidence beats intuition): pre-registered slices are artifacts; post-hoc slices are stories.
- Law 4 (recent change): releases are the most common mix-shift generator.
- Law 11 (cannikin): verification metrics must be cohort-honest.
- Law 13 (two-failure): a cohort effect can be the hidden second condition.

---

## 13. The two-failure law

**Statement.** Intermittent failures usually require at least two independent
conditions to be true at once. Each condition alone is common and benign;
their co-occurrence breaks an invariant. Finding and fixing only one
condition reduces the rate without eliminating the bug, which looks exactly
like a fix until the second condition returns.

**One-line form.** Find both conditions, or your fix only removed one.

### Origin and observation

The nearest formal relative is the accident-analysis model of conjunctive
causation: James Reason's Swiss cheese model ("Human Error", 1990) describes
failures as alignments of holes across multiple defense layers, each hole
benign alone. The two-conditions phrasing is this file's engineering
generalization from practice: intermittent bugs overwhelmingly require at
least two independent circumstances (a client retry plus an expired lock, a
GC pause plus a leader election, a cold cache plus a cold pool). Reason's
model is the documented foundation; the tabulation method below is the
debugging adaptation of it.

### Why it works

Single-condition failures are deterministic; they are found immediately and
never earn the name "intermittent". What survives to become intermittent is a
conjunction: each condition alone is common and harmless, and only their
co-occurrence breaks an invariant. This explains the classic symptoms. The
bug is rare, because two probabilities multiply. It "almost" reproduces,
because experiments usually satisfy one condition and not the other. Partial
fixes reduce the rate instead of eliminating it, because one condition was
removed. And the bug returns during unrelated incidents, because some other
event raised the probability of the still-live condition.

### How to apply

1. From each occurrence, extract the full condition set: state, timing,
   environment, and the sequence of events around the failure.
2. Tabulate occurrences and search for the pair (or triple) present in every
   one of them.
3. Test each candidate condition alone; each must be benign by itself, or it
   is a single-condition bug in disguise.
4. Fix by making at least one condition impossible, choosing the side that is
   cheaper to guarantee, not the side you know how to patch.
5. Verify the rate drops to the prediction, not merely downward (law 11); a
   reduced rate is the signature of a partial fix.
6. Build the regression test to force both conditions deterministically
   (barriers, seeds, injected delays), not to loop and hope.
7. If a second condition cannot be identified, instrument occurrences to
   capture more context until the pair is visible.
8. Expect the bug rate to drop before it reaches zero; that gradient is data.

### Good example

Duplicate charges appear roughly once in five thousand orders. Tabulating
occurrences shows two conditions in every one: a client retry, and a response
slow enough to outlive the idempotency key's TTL. Both conditions are
eliminated and the test forces both on demand.

```text
occurrence table (14 rows): retry=true 14/14; latency>ttl 14/14
condition A alone: retry without slow response -> benign (0/4000)
condition B alone: slow response without retry -> benign (0/4000)
fix: idempotency TTL 24h -> 72h AND persisted key store
verify: 1.4M requests, 0 duplicates; predicted bound met
regression: test replays retry-after-ttl interleave deterministically
note: client backoff alone had cut rate 5x (partial, kept as defense)
```

### Anti-example

The first engineer adds client backoff, which removes condition A in their
build. The rate drops from one in five thousand to one in forty thousand, the
ticket closes as fixed, and the bug returns during a latency incident, when
condition B spikes and the still-live pair aligns again.

```text
fix 1: client backoff -> rate 1/5000 -> 1/40000  (closed as fixed)
latency incident: p99 +800ms -> condition B common again
duplicate_charge alerts resume; reopened ticket
audit: condition B (ttl expiry) never addressed
lesson: rate reduction is not elimination
```

### Edge cases

- Some intermittents need three or more conditions; the method is the same,
  but tabulation needs more occurrences before the set is visible.
- Sometimes the conditions are not independent: one causes the other, and the
  conjunction collapses into a single chain worth tracing directly.
- The second condition may be environmental rather than computational (clock
  skew, a particular proxy version); widen the condition definition beyond
  code.
- When conditions cannot be forced in tests, reproduce statistically (load,
  fault injection) instead.
- A condition that looks uncontrolled may be a dark layer; see law 6.

### Common mistakes

- Mistaking rate reduction for elimination and closing the ticket.
- Fixing the condition that is easiest to patch instead of the right one to
  guarantee.
- Writing a regression test that forces only one of the two conditions.
- Blaming "the environment" for flakiness and stopping the investigation.
- Discarding occurrence data before the condition table is built.

### Related laws

- Law 11 (cannikin): rate-based verification catches partial fixes.
- Law 7 (Heisenbug): timing pairs are where probes distort outcomes most.
- Law 1 (reproduce): the pair is what the reproduction must contain.
- Law 6 (observability gap): the second condition often lives in a dark layer.
- Law 3 (one variable): test each condition separately before combining.

---

## 14. The log-first law

**Statement.** Before attaching debuggers, adding breakpoints, or rewriting
code, read the logs the system already wrote. The logs were collected without
a deploy, timed at the failure moment, and cover layers no single engineer
can hold in their head. The investigation begins with a search, not a build,
and interventions that destroy logs are themselves bugs in the process.

**One-line form.** The system usually told you what happened; go read it.

### Origin and observation

This is a working maxim rather than a theorem; its modern champion is the
observability movement, codified for practitioners in "Observability
Engineering" (Majors, Fong-Jones, and Miranda, O'Reilly, 2022), which argues
for interrogating the telemetry a system already emits before intervening.
The maxim predates the book by decades in operational practice: the first
response to a page has always been to read what the system wrote. The law is
stated here because two habits erode it under pressure: attaching a debugger
because it feels active, and rewriting code on speculation because reading
feels passive.

### Why it works

Logs are the evidence that already exists: collected without a deploy, timed
at the failure moment, and covering layers no single engineer can hold in
their head. Reading them first builds the timeline before any theory narrows
it, and it routinely answers the question in minutes. Reading first also
prevents the most expensive class of mistake in live debugging: interventions
that destroy evidence. A restart clears the heap that held the answer; a
redeploy rotates the logs; a speculative patch changes the behavior that the
next occurrence would have recorded. The failure context (request ID,
retries, upstream status) is usually already written; the investigation
begins with a search, not a build.

### How to apply

1. Locate the failure in logs by the strongest key available: request ID,
   user, or exact timestamp window; weak keys waste the head start.
2. Reconstruct the event sequence across services in one place, with UTC
   timestamps (rule R-DBG-13).
3. Treat absences as evidence: a missing expected line is a finding, often
   pointing at a dark layer (law 6).
4. Only after the timeline exists choose deeper tools: traces, heap dumps,
   profilers, or a debugger.
5. If the logs cannot answer the question, improve logging and wait for the
   next occurrence rather than changing behavior first.
6. Write the timeline into the ticket as you reconstruct it; it is the
   artifact every later step cites.
7. Note log coverage gaps found along the way; they become instrumentation
   work, not folklore.
8. Grep less, correlate more: one request ID beats fifty error-text hits.

### Good example

A 500 storm is reported with no obvious cause. The responder greps the
gateway log by request ID, follows it through the service and the database
proxy, and finds connection refusals during a deploy overlap. Cause
identified in ten minutes with zero code changes.

```text
gateway:  req_id=77c1 500 upstream_error (14:02:11Z)
service:  req_id=77c1 db.connect refused (14:02:11Z)
db proxy: 14:01:55Z restart: maintenance overlap
timeline: deploys 14:00 + proxy maintenance 14:01 = overlap window
absence:  no 500s outside the 90s overlap window
cause:    maintenance window collided with deploy; both rescheduled
note:     zero code changes; two calendar entries fixed
```

### Anti-example

The responder attaches a local debugger and rewrites the retry logic on
speculation about flaky connections. The production logs sat unread and would
have shown the upstream 503 pattern within minutes; the speculative change
ships, adds latency, and masks the real dependency failure for a month.

```text
day 1: local debugging; retry wrapper written
day 1: prod logs unopened; upstream 503s visible at 14:02 daily
day 2: speculative retry merged; p99 +40ms
month: upstream degradation continues behind the mask
ticket history: no timeline ever reconstructed
```

### Edge cases

- Logs may be sampled or lossy; check retention and sampling settings before
  trusting an absence.
- Privacy constraints limit what can be dumped; log shapes and IDs, not
  payloads, and pull payloads only through approved tooling.
- High-cardinality search requires indexed request IDs; invest in that
  capability before the incident, not during it.
- Log volume is a cost; sample the happy path, keep the failure path at full
  fidelity.
- Absences are only evidence when you know what should have been logged.

### Common mistakes

- Grepping for the error text instead of the request context.
- Reading only the failing service's logs and calling the neighbors clean.
- Assuming silence means no failure without checking log levels and sampling.
- Turning on verbose logging in production with no plan to reduce it.
- Reconstructing the timeline from memory instead of from the logs.
- Skipping the UTC conversion, then correlating events across regions wrongly.

### Related laws

- Law 2 (evidence beats intuition): logs are the first artifact, not the last.
- Law 6 (observability gap): missing logs define the gap to close.
- Law 1 (reproduce): logs often provide the missing reproduction context.
- Law 4 (recent change): the timeline anchors the change window.
- Law 7 (Heisenbug): passive logs observe without perturbing.

---

## 15. Root cause recursivity

**Statement.** Keep asking why until the answer is actionable, then stop.
Stopping early fixes triggers and leaves the mechanism (law 8); continuing
forever produces descriptions no team can act on. The actionable answer is
the boundary: a guard, a contract, a default, a check, or a design that a
team could actually change this quarter.

**One-line form.** Stop the why-chain at the last answer you can change.

### Origin and observation

The method descends from the five whys of the Toyota Production System:
attributed to Sakichi Toyoda, developed inside Toyota, and codified by
Taiichi Ohno in "Toyota Production System" (1988). The modern refinement in
this law replaces the fixed count of five with a stopping rule: ask why until
the answer is actionable. The refinement exists because the fixed count fails
in both directions; practitioners have documented chains that stop early at a
trigger and chains that continue past the point of usefulness into statements
no team can act on. The stopping rule keeps the recursion honest.

### Why it works

Stopping early fixes triggers, and the same failure returns wearing a new
face (law 8). Continuing forever is the opposite failure: chains that end at
"humans make mistakes" or "the system is complex" are descriptions, not
causes, and they produce no action. The actionable stopping rule marks the
boundary: an answer is actionable when a team could change something that
would make the failure less likely, more detectable, or cheaper to recover
from. Recursion also exposes the chain of controls that failed, which is
where durable fixes live: the spark matters less than the conditions that let
the spark matter.

### How to apply

1. Write the why-chain with one cause per line, each supported by evidence
   from the timeline, not from memory.
2. Stop when the answer names something a team can change: a guard, a
   contract, a default, a check, or a design.
3. Distinguish trigger (what lit it), contributing conditions (what allowed
   it), and systemic cause (what made the conditions possible).
4. Generate corrective actions at several levels, not only the bottom of the
   chain.
5. Give each action an owner, a date, and a verification method; actions
   without all three are wishes.
6. If a "why" answer is a person's name, stop one level later: ask what made
   the error possible and undetected.
7. Record forks: when two contributing systems diverge, follow the strongest
   branch and note the other for follow-up.
8. Review the chain with someone who did not debug the incident; gaps show
   immediately.

### Good example

A staging deploy ships with a broken schema and pages the on-call. The
why-chain runs from the alert to the missing migration step in the runbook to
the absence of a pairing check in CI, and stops there, because a CI check is
something the team can change this week.

```text
why 1: alert fired         -> staging app failed to start
why 2: app failed          -> migration not applied to staging
why 3: not applied         -> deploy pipeline skipped migration step
why 4: step skipped        -> runbook has no schema+deploy pairing rule
why 5: no rule             -> CI has no check for pairing
stop: actionable (CI check) -> action: pairing check, owner, date
extra: deploy checklist updated; verification: forced bad deploy caught
```

### Anti-example

The same incident's review stops at "the developer forgot to run the
migration". A training session is scheduled, and the slide deck says "be
careful with migrations". Next sprint a different developer forgets again;
the systemic cause was never named, so nothing could change.

```text
review: "developer forgot" (chain length 1)
action: training session, "be careful" slide
next sprint: different developer, same failure
audit: no checklist, no CI check, no runbook change existed
cost: two incidents, one lesson not learned
```

### Edge cases

- Chains fork; follow the strongest branch and record the fork so the other
  branch is not silently dropped.
- Some causes are organizational and beyond the team's authority; escalate
  with the evidence rather than inventing a local pseudo-action.
- Chains written after the fact must cite the timeline; memory-written
  chains inherit memory's errors.
- Depth varies by failure; "five" is a mnemonic, not a rule.
- Actionable does not mean easy; a hard action with an owner beats an easy
  placebo.
- Revisit the chain after actions land; the next occurrence tests it.

### Common mistakes

- Stopping at the trigger because the ticket needs closing.
- Ending a chain at a person's name and calling it a cause.
- Writing causes that are descriptions ("the system is complex") without
  action attached.
- Producing actions without owners, dates, or verification.
- Writing the chain from memory instead of the evidence timeline.

### Related laws

- Law 8 (cause not symptom): recursivity is how "cause" is located.
- Law 2 (evidence beats intuition): every "why" needs an artifact.
- Law 13 (two-failure): chains often reveal the missing condition.
- Law 4 (recent change): the timeline distinguishes trigger from cause.
- Law 9 (missing test): each systemic action usually ends in a guard.

---
## 16. When laws conflict

Laws are principles, not switches, and under pressure two of them can pull in
opposite directions at once. A conflict is not a defect in the set; it is a
signal that a decision needs to be made explicitly instead of by whichever law
was read last. This section names the eight recurring tensions, gives the
resolution used in practice, and closes with a protocol for conflicts this
file does not name.

| Tension | The pull | The resolution in practice |
| --- | --- | --- |
| Law 1 vs Law 7 | Reproduction demands instrumentation; instrumentation can suppress heisenbugs. | Passive evidence first; treat the probe as a variable; verify with the probe removed. |
| Law 2 vs Law 10 | Evidence takes time; the hunch budget cuts time short. | The budget governs untested hypotheses, not evidence gathering; one log line is always in scope. |
| Law 3 vs urgency | One variable at a time is slow during an outage. | Mitigation may change many things; log each one; attribution resumes after stabilization. |
| Law 4 vs Law 6 | The recent change points one way; the dark layer points another. | Spend one hunch budget on the diff, then instrument the dark path; neither wins by default. |
| Law 8 vs Law 11 | Verifying a cause fix may require re-introducing the failure. | Re-introduce in staging with the captured reproduction; verify signature absence in production. |
| Law 9 vs Law 13 | A regression test for an intermittent must force two conditions. | Encode the interleaving deterministically (barriers, seeds); do not loop and pray. |
| Law 12 vs Law 2 | Cohort slicing can overfit; evidence discipline wants pre-registration. | Pre-register the segments during the incident; treat exploratory slices as hypotheses. |
| Law 15 vs Law 10 | Why-chains can recurse without end; budgets say stop. | The stopping rule is "actionable", not "exhausted"; budget each branch of the chain. |

The eight tensions, resolved in prose:

**Reproduction versus the Heisenbug (laws 1 and 7).** Law 1 says a bug you
cannot trigger is a bug you cannot fix; law 7 says the trigger you build may
suppress the bug. The joint protocol: prefer passive evidence first (logs,
traces, core dumps), because it perturbs least; when active instrumentation
is unavoidable, record the failure rate with and without the probe; and treat
the probe as a variable in the experiment log. Verification then happens
twice: once with the probe attached (mechanism confirmed) and once without
(behavior confirmed in the configuration that failed). Teams that skip the
second verification routinely ship probes as fixes.

**Evidence discipline versus the clock (laws 2 and 10).** Law 2 says pull the
artifact before trusting a story; law 10 says an unproductive line of inquiry
must die at its budget. These agree more than they appear to: the budget
governs hypotheses, while evidence gathering is how hypotheses die. The rule
of thumb is that reading logs, pulling traces, and querying state are always
in scope, while "one more experiment on my favorite theory" is what the
budget bounds. If a budget expires with no artifact at all, that is a
signal: the session has been theorizing, not investigating.

**Attribution versus the fire (law 3 and incident urgency).** One variable at
a time is the discipline of cause-hunting, and an outage is not the time to
hunt a cause with users down. The resolution splits the session in two: the
mitigation phase may change many things (rollback, scale up, fail over), and
each change is logged so the system state stays reconstructable; the
attribution phase happens after stabilization, replaying changes one at a
time in staging. Teams that skip the second phase learn nothing and are
surprised twice by the same bug.

**The diff versus the dark (laws 4 and 6).** "Check what changed" and "check
where you are not looking" can point in opposite directions, and both feel
productive. The resolution is to spend one hunch budget on each: a bounded
pass over the change window, then a bounded pass mapping and instrumenting
the dark layers. If the diff pass produces a concrete suspect, the dark pass
becomes cheap confirmation. If neither converges within two budgets, escalate
with the artifact trail; the failure is probably a conjunction (law 13) with
one condition in each place.

**Proof versus impracticality (laws 8 and 11).** Law 8 demands a fix at the
mechanism; law 11 demands verification against the original failure, and
sometimes the original failure cannot be recreated safely (data destroyed,
environment gone, third-party fixed silently on their side). The resolution
is honesty about what was verified: fix the mechanism, verify the closest
reproducible proxy, and write in the ticket exactly what was verified and
what was assumed. An unverifiable fix that says so is process working; an
unverifiable fix that claims verification is how incidents repeat.

**The test that cannot exist (laws 9 and 13).** Law 9 demands a regression
test for every fix; law 13 says the intermittent needs two conditions, and a
naive test that loops and hopes will be flaky and eventually skipped. The
resolution is deterministic forcing: barriers, injected delays, seeded
schedulers, virtual clocks, or record/replay of the captured interleave. When
the interleaving truly cannot be forced in-process, the test becomes a
soak-plus-signature check in CI, and its flakiness budget is declared rather
than hidden.

**Cohort honesty versus evidence discipline (laws 12 and 2).** Law 12 says
segment the aggregate; law 2 says prefer pre-registered artifacts over
post-hoc stories. Slicing after the anomaly is exactly how noise becomes a
narrative. The joint protocol: during the incident, pre-register the segments
you will check and their expected directions; exploratory slices are allowed
but enter the log as hypotheses, not findings; and every slice that informs a
decision must be re-checkable, meaning the query is saved in the ticket.

**The why-chain versus the budget (laws 15 and 10).** Law 15 wants the
investigation to continue until the cause is actionable; law 10 wants every
open line of inquiry bounded. These agree once the scope of each is clear:
the budget governs hypotheses about the mechanism, while the why-chain
governs the recursion after the mechanism is known. If the chain itself
becomes an unbounded hunt across teams and systems, cap each branch with a
budget and an owner, and escalate the branches that outlive their budget with
the evidence attached.

The pattern behind all eight tensions: each conflict pairs a depth discipline
(keep digging, keep verifying, keep segmenting) against a stopping discipline
(budget, timebox, pre-register). Debugging fails in both directions, and the
resolution is nearly always the same move: make the stopping condition
explicit and written, so depth is spent on purpose rather than by momentum.
A session that names its stopping conditions out loud resolves almost every
conflict on this list without a debate.

A protocol for conflicts this section does not name:

1. Name the two laws pulling against each other, out loud, in the ticket.
2. Identify what each law protects: what is lost if it is ignored here.
3. Decide which protection the current context can least afford to lose.
4. Write the decision and the reason in one sentence; revisit it after the
   incident in review.
5. If the same conflict recurs across incidents, promote the written
   resolution into a new rule in the catalog with a verification method.

This is deliberately lightweight. Conflicts are decided in seconds once
named; the cost lives in the ones nobody notices, where one law silently ate
the other.

Quick reference: the one-line forms, for the incident channel.

- Law 1: No reproduction, no fix: instrument, narrow, and wait until the failure obeys you.
- Law 2: The trace outranks the gut.
- Law 3: If you changed two things, you learned nothing.
- Law 4: New bug, new code: interrogate the diff before the architecture.
- Law 5: Moving together is not "because of".
- Law 6: You will find the bug in the layer you have no reason to check.
- Law 7: The bug that vanishes when watched is relocated, not removed.
- Law 8: If the mechanism survives the patch, the bug will be back.
- Law 9: If no test would have caught it, the fix is not finished.
- Law 10: Every hunch gets a timer; when it rings, produce evidence or park it.
- Law 11: Green build, shipped, closed: none of these verify anything.
- Law 12: Check the mix before you celebrate or mourn the aggregate.
- Law 13: Find both conditions, or your fix only removed one.
- Law 14: The system usually told you what happened; go read it.
- Law 15: Stop the why-chain at the last answer you can change.

Template for logging a resolved conflict during a session, so review can
check it later:

```text
conflict: law 3 (one variable) vs stabilization urgency
decision: rollback + scale-out now (2 changes, both logged)
reason:   user impact outranks attribution this hour
deferred: replay each change in staging after stabilization
review:   POST-118, action: flag-gate the serializer next release
```

The laws are a lens, not a cage. When a situation genuinely fits none of
them, the honest report is "no law applies; we acted on judgment", which is
vastly better than a law quoted to decorate a decision already made. The set
is expected to grow slowly: a new law earns its place only after it has
explained several real investigations, survived a review, and shown that it
changes behavior, not just vocabulary. When a law and a rule disagree in a
concrete case, the law wins and the rule gets a ticket; the catalog is the
operational layer, and this file is the layer that decides when the
operational layer needs to change.

## 17. Appendix: session checklist and attribution notes

This appendix serves two uses that did not fit the law sections: a compact
checklist for scoring a debug session against the laws, and notes on
attribution traps worth avoiding when the laws are retold. Both are intended
for review time, not for the middle of an incident.

### Session checklist against the laws

Score a session (a ticket, an incident, or an agent run) by asking one
question per law. A "no" is a finding for the postmortem, not a blame item;
the output is a list of process amendments, not a list of people.

- [ ] Law 1: Did a reproduction exist, or was one created by instrumentation
      before any fix was proposed?
- [ ] Law 2: Did every decision cite an artifact, and do the links in the
      ticket still resolve?
- [ ] Law 3: Was each experiment single-variable, and was each change logged
      before its outcome was observed?
- [ ] Law 4: Was the change window captured first, and were config, infra,
      and data changes counted as changes?
- [ ] Law 5: Was any correlation acted on before a mechanism was written
      down?
- [ ] Law 6: Was the full path drawn, and were dark boxes instrumented before
      being declared innocent?
- [ ] Law 7: Was any "it stops failing when I watch it" moment investigated
      as displacement rather than celebrated as a fix?
- [ ] Law 8: Does the final fix address the mechanism, with any mitigation
      tracked by a linked follow-up?
- [ ] Law 9: Does a guard now exist that fails on the pre-fix code?
- [ ] Law 10: Did every hunch carry a budget and a written falsification
      condition?
- [ ] Law 11: Was the original reproduction replayed after the fix, in the
      environment that failed?
- [ ] Law 12: Were aggregate movements segmented before being credited or
      blamed?
- [ ] Law 13: For intermittents, were both conditions identified and the test
      forcing both?
- [ ] Law 14: Were logs read before debuggers attached or code rewritten?
- [ ] Law 15: Does the why-chain end at something the team can change, with
      actions owned and verifiable?

A session that passes twelve or more of these is process working. A session
that fails the same law across multiple incidents is the highest-value
review finding available: it names the exact rule to amend in the companion
catalog.

### Attribution notes: traps to avoid when retelling these laws

The laws get retold in talks, docs, and training, and retelling is where
honest attribution erodes. Four traps recur.

First, invented quotes. Kahneman and Tversky wrote about judgment under
uncertainty; neither wrote the debugging maxims in this file. When a law
borrowed their mechanism is quoted, quote this file, not them. The same
applies to Mill: "one variable at a time" is this file's phrasing of his
method of difference, not his sentence.

Second, folk attributions presented as facts. Murphy's law is engineering
folklore: the popular story about Edward A. Murphy Jr. and the 1949 rocket
sled tests is part of the lore, and the details are disputed, so any telling
that treats the story as documented history is already wrong. The cannikin
(barrel) tale in law 11 is the same category: memorable, unfalsifiable,
folklore.

Third, misattributed methods. The five whys are properly credited to
Sakichi Toyoda and Toyota's practice as codified by Taiichi Ohno; they are
not a Six Sigma invention, and they are not automatically "exactly five".
Simpson's paradox predates Simpson's paper in Yule's work, and Blyth
popularized the name; a retelling that gives the whole phenomenon to one
person flattens a century of statistics.

Fourth, drifted terms. "Heisenbug" is 1980s IBM-community slang with a
disputed coiner; it names a real phenomenon, but a retelling that assigns
it a precise author is inventing history. When in doubt, the retelling
should carry the same hedging this file carries: named source with a date,
or "folklore".

### Maintenance notes

This file changes slowly and deliberately. A law is added only after it has
explained several real investigations and survived review; a law is amended
only with the evidence of the sessions that broke it; a law is retired only
when its mechanism no longer holds in the team's current systems. The
companion rule catalog changes more often, and the flow between them is
one-directional in stability: sessions break rules, reviews amend rules, and
only repeated rule failures at the same law reach back into this file.

When this file and a playbook, a case entry, or a process card disagree, the
resolution order is: evidence first, law second, playbook third, process
card fourth. The knowledge base is layered precisely so that the most
general statements are the most stable, and the most specific recipes are
the first to be revised when reality moves.
