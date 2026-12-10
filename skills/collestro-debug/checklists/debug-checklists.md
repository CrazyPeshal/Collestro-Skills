# Debug Checklists

Nine printable worksheets that turn the debug workflow into items you can
mark, one phase per sheet: triage, reproduction, evidence collection,
hypotheses, fix, regression testing, intermittent failures, data corruption,
and the post-incident review. Each item carries an evidence hint naming what
to look at or paste, so a completed sheet is itself a record of the session.

This file is the worksheet layer of the collestor-debug skill. The laws in
[debugging-laws.md](../laws/debugging-laws.md) explain why the items matter,
the numbered rules in [debug-rule-catalog.md](../rules/debug-rule-catalog.md)
give each band its normative text, the recipes in
[playbooks.md](../references/playbooks.md) cover four expensive bug classes,
and the full worked investigations in
[rca-case-studies.md](../examples/rca-case-studies.md) show every phase
executed end to end.

## Table of contents

- [1. How to use these checklists](#1-how-to-use-these-checklists)
- [2. Triage checklist](#2-triage-checklist)
- [3. Reproduction checklist](#3-reproduction-checklist)
- [4. Evidence collection checklist](#4-evidence-collection-checklist)
- [5. Hypothesis checklist](#5-hypothesis-checklist)
- [6. Fix checklist](#6-fix-checklist)
- [7. Regression test checklist](#7-regression-test-checklist)
- [8. Intermittent-failure checklist](#8-intermittent-failure-checklist)
- [9. Data-corruption checklist](#9-data-corruption-checklist)
- [10. Post-incident checklist](#10-post-incident-checklist)
- [11. Mapping and the one-page session card](#11-mapping-and-the-one-page-session-card)
- [12. A completed mini-session, marked](#12-a-completed-mini-session-marked)
- [13. Quick paths by symptom class](#13-quick-paths-by-symptom-class)

## 1. How to use these checklists

### 1.1 The marking rule

Work the sheet top to bottom and replace every empty bracket with exactly
one mark:

- `[P]` pass: you observed the condition hold, and you can point at evidence.
- `[F]` fail: you observed the condition not hold. Every `F` gets a one-line
  note naming the gap and, where a MUST-class item fails, a blocker and an
  owner. A failed `F` on an exit-critical item blocks leaving the phase.
- `[N/A]` not applicable: the condition cannot arise in this incident class,
  and you can say why in one line. Honest `N/A` is a finding, not an escape.

A marked sheet is the deliverable. An unmarked sheet is a decoration.

### 1.2 What makes an N/A honest

An item earns `N/A` only when all three hold:

1. The underlying condition is genuinely absent from this incident class
   (for example, "ABI matrix" has no meaning for a pure backend change), not
   merely unverified or inconvenient.
2. The absence is not hiding work: if the item would apply with a different
   reproduction choice, it is an `F`, not an `N/A`.
3. The reason fits on one line and survives a reviewer reading it cold.

"Not done yet", "could not find time", and "skipped to move faster" are `F`
marks with a note, never `N/A`. If more than a third of a sheet ends up
marked `N/A`, you are probably running the wrong sheet; switch sheets and
say so in the session log.

### 1.3 Evidence hints and what to paste

The `Evidence hint` line under each item names the artifact that proves the
mark: a query with its output, a metric name with its window, a log line, a
commit range, a screenshot, a test run. Paste a pointer, not a dump: a link
or a short excerpt belongs in the ticket, the full artifact belongs in the
evidence store with a retention label. Sensitive data is redacted before
pasting, always.

A marked sheet, excerpt:

```text
- [P] R-07  The failing seed or time window is pinned in the ticket.
      Evidence hint: the seed string or the minute-precision window.
- [F] R-12  The dataset is production-shaped.
      Evidence hint: row counts of the fixture versus production.
      Note: masked copy unavailable this week; owner data-platform, due Fri.
- [N/A] R-30  Container parity is checked.
      Reason: the service runs on bare metal in every environment.
```

### 1.4 Item IDs and scope

IDs are stable for cross-referencing: `T-` triage, `R-` reproduction, `E-`
evidence, `H-` hypothesis, `X-` fix, `G-` regression, `I-` intermittent, `D-`
data corruption, `P-` post-incident. The mapping section at the end ties each
sheet to its rules band and laws. The sheets overlap on purpose: a session
that turns intermittent or corrupting picks up the extra sheet mid-flight
and keeps its marks.

Print one sheet per phase, one page, and keep marks in the ticket rather
than on paper if the session is shared. The sheets assume the workflow's
rule: nothing is fixed before the reproduction contract and the evidence
collected for it exist.

## 2. Triage checklist

Purpose: convert a report into a classified, owned, severity-rated ticket
with a stated reproduction status, before anyone edits code. Triage decides
what kind of session this is; the other sheets execute it.

Run this sheet: at report intake, on every page or escalation, and again at
handoff between shift owners. Total 33 items; exit-critical items are marked
with an asterisk in the hint.

### 2.1 Classify the report

- [ ] T-01  State the failure in one sentence a support agent could read to
      a user.
      Evidence hint: the sentence, quoted verbatim in the ticket.
- [ ] T-02  Name the failing surface: endpoint, screen, job, or pipeline,
      with its identifier.
      Evidence hint: the surface id and the version or build that carries it.
- [ ] T-03  Record when the failure started, at minute precision, in UTC.
      Evidence hint: the first timestamp from logs, metrics, or the reporter.
- [ ] T-04  Check whether the failure coincides with a deploy, config push,
      rotation, migration, or flag flip in the preceding window.
      Evidence hint: the change calendar entry or the deploy log line.
- [ ] T-05  Decide the failure class: regression, outage, corruption,
      data-quality, or flake, and name it.
      Evidence hint: the class word in the ticket title or label.
- [ ] T-06  Search past incidents for the same symptom signature.
      Evidence hint: the linked prior ticket or the "no match" search note.
- [ ] T-07  Note whether the reporter can reproduce on demand.
      Evidence hint: the reporter's reply, or the "unverified report" tag.
- [ ] T-08  Capture the environment the report came from: version, region,
      client, locale, device where relevant.
      Evidence hint: the environment block pasted into the ticket.
- [ ] T-09  Label the report verified, plausible, or unverified before work
      begins.
      Evidence hint: the label and one line of justification.

### 2.2 Severity and impact

- [ ] T-10  Apply the severity matrix to the failure, not to the reporter's
      tone.*
      Evidence hint: the matrix row quoted, with the tier chosen.
- [ ] T-11  Count or bound the affected users, accounts, or records.
      Evidence hint: the impact query or the bounded estimate with its method.
- [ ] T-12  State the money, safety, or trust exposure in one line.
      Evidence hint: the line, and the finance or security owner paged when
      the exposure is material.
- [ ] T-13  Determine whether the impact is growing, flat, or shrinking.
      Evidence hint: the trend metric with its two data points or window.
- [ ] T-14  Identify the data at risk, if any, and say whether it is
      corrupted, lost, or exposed.
      Evidence hint: the data-risk line, which gates the data-corruption sheet.
- [ ] T-15  Check whether an SLA or error budget applies and start its clock.
      Evidence hint: the SLA name and the clock start time.
- [ ] T-16  Pick the communication tier: none, status page, direct notice,
      or executive brief.
      Evidence hint: the tier and the draft message link.
- [ ] T-17  Write the one-line executive summary a leader can repeat.
      Evidence hint: the sentence, reviewed by the incident owner.

### 2.3 Reproduce or not

- [ ] T-18  Record the reported steps and their expected failure output.*
      Evidence hint: the reproduction block, per rule R-DBG-01's contract.
- [ ] T-19  Attempt the reproduction once before any code or config change.
      Evidence hint: the attempt log with its outcome and duration.
- [ ] T-20  If reproduction failed, state the reproduction status as
      "reproduced", "intermittent", or "unreproduced", with the rate so far.
      Evidence hint: the status line and the run count behind it.
- [ ] T-21  For unreproduced failures, open the instrumentation task with an
      owner and a deadline instead of guessing.
      Evidence hint: the task link, owner, and due date.
- [ ] T-22  For intermittent failures, open the intermittent-failure sheet
      now, not later.
      Evidence hint: the link to the marked I-sheet.
- [ ] T-23  Estimate the reproduction rate from available telemetry: how
      often does the signature appear in logs or metrics.
      Evidence hint: the count query and its result.
- [ ] T-24  Confirm whether the failure still occurs on the current build.
      Evidence hint: the build id and the observed outcome.
- [ ] T-25  Record what "fixed" will look like, in observable terms.
      Evidence hint: the acceptance line in the ticket.
- [ ] T-26  Decide whether mitigation precedes diagnosis, and say which.
      Evidence hint: the decision line, with the mitigation ticket if chosen.

### 2.4 Ownership and communication

- [ ] T-27  Name the incident owner who decides, not necessarily who types.*
      Evidence hint: the owner in the ticket title or channel topic.
- [ ] T-28  Open or link the incident channel and put the ticket id in it.
      Evidence hint: the channel link.
- [ ] T-29  List responders and their current task.
      Evidence hint: the responder table, one row per person.
- [ ] T-30  Notify affected internal teams: support, on-call neighbors,
      downstream owners.
      Evidence hint: the notification links or the sent-message excerpts.
- [ ] T-31  Set the status update cadence and the next update time.
      Evidence hint: the cadence line and the scheduled reminder.
- [ ] T-32  Give support a holding macro: what to tell users, what to
      collect from reporters.
      Evidence hint: the macro text and the fields it asks for.
- [ ] T-33  Write the handoff note so a new owner can resume without
      rereading the channel.
      Evidence hint: the note, linked in the ticket.

### 2.5 Exit criteria

- Severity, impact, class, and owner are recorded and visible.
- Reproduction status is stated, with rate or instrumentation task.
- Communication tier is chosen and the first update is out if warranted.
- No fix work has started before the reproduction contract exists, unless
  mitigation-before-diagnosis was explicitly chosen and recorded.
- Every `F` mark on this sheet has a note and, where exit-critical, a
  blocker with an owner.

### 2.6 Common false passes

- Marking T-10 pass because the reporter used the word "critical": severity
  comes from the matrix, not adjectives.
- Counting one successful retry as T-24 pass: the failure may be
  environment-bound; the build id must match the incident's.
- Writing the executive summary from the hypothesis instead of the impact:
  leaders repeat what you write, so write the observed cost only.
- Treating "cannot reproduce" as a dead end rather than opening the
  instrumentation task at T-21: the wait is work, and it needs an owner.

### 2.7 Cross-references

- Rules: reproduction band, [debug-rule-catalog.md](../rules/debug-rule-catalog.md).
- Laws: law 1 and law 4, [debugging-laws.md](../laws/debugging-laws.md).
- Worked examples: Case 05 and Case 10 triage decisions,
  [rca-case-studies.md](../examples/rca-case-studies.md).
- Next sheet: reproduction (section 3), then evidence (section 4).

## 3. Reproduction checklist

Purpose: build a trigger you control, or an honest statement of why you
cannot yet. The reproduction contract defines "fixed" for the whole session,
so this sheet runs before any hypothesis work and gates every fix claim.

Run this sheet: once for every bug session, again when a new environment or
dataset becomes available, and whenever a reproduction rate changes. Total
42 items.

### 3.1 Environment matrix

- [ ] R-01  List the environments to attempt: local, CI, staging, prod-like
      shadow, and production itself if safe.*
      Evidence hint: the list, each row marked attempted or pending.
- [ ] R-02  For each environment, record the runtime and version: language,
      framework, database, browser, OS.
      Evidence hint: the version matrix table.
- [ ] R-03  Record the variables that differ across environments: region,
      locale, timezone, device or ABI, feature flags, config, scale.
      Evidence hint: the differing-variables table, one row per variable.
- [ ] R-04  Diff the configuration of the failing environment against a
      passing one.
      Evidence hint: the diff output, trimmed to meaningful lines.
- [ ] R-05  Note the data shape per environment: row counts, payload sizes,
      user mix.
      Evidence hint: the counts, pasted beside production's.
- [ ] R-06  Mark which environment reproduces and at what rate.
      Evidence hint: the per-environment rate table.
- [ ] R-07  Pin the failing seed or time window if the failure is
      nondeterministic.*
      Evidence hint: the seed string or minute-precision window.
- [ ] R-08  Record the exact commit or build of every attempt.
      Evidence hint: the SHA or build id in each attempt log line.
- [ ] R-09  Check third-party versions: dependencies, proxies, gateway,
      SDKs, runtimes on the box.
      Evidence hint: the lockfile or platform versions, captured.
- [ ] R-10  Decide the smallest environment that still reproduces.
      Evidence hint: the smallest-repro statement with its rate.

### 3.2 Data

- [ ] R-11  Capture a dataset that matches production in shape, not just in
      kind.*
      Evidence hint: the row-count comparison fixture versus production.
- [ ] R-12  Use a masked or synthetic copy and confirm no live secrets or
      personal data travel with it.
      Evidence hint: the masking checklist or the generator script.
- [ ] R-13  Include the edge records the failure involves: the long strings,
      empty sets, boundary timestamps, duplicate keys.
      Evidence hint: the edge-record list with their ids.
- [ ] R-14  Save the failing fixture to a checked-in location or a versioned
      store, not a laptop.
      Evidence hint: the fixture path and its version.
- [ ] R-15  Record how the data reaches the system: seed script, API calls,
      queue messages.
      Evidence hint: the runnable seeding script or command list.
- [ ] R-16  Verify the dataset survives reruns: idempotent seed, unique ids
      per run.
      Evidence hint: the second run's output showing stability.
- [ ] R-17  Document which records are load-bearing so a cleanup does not
      break the repro later.
      Evidence hint: the load-bearing record list in the ticket.
- [ ] R-18  For user-reported data, get consent or use the reporter's own
      environment snapshot.
      Evidence hint: the consent note or the snapshot reference.

### 3.3 Timing and rate

- [ ] R-19  Write the exact steps, numbered, with the tool for each.
      Evidence hint: the numbered steps block in the ticket.
- [ ] R-20  Record the timing pattern: bursts, idle gaps, scheduled jobs,
      cron overlap.*
      Evidence hint: the timing description with timestamps.
- [ ] R-21  Measure the failure rate over N attempts, and state N.
      Evidence hint: the attempts-versus-failures tally.
- [ ] R-22  Record the load level during attempts: requests per second,
      users, queue depth.
      Evidence hint: the load numbers or the load-test profile.
- [ ] R-23  Test the timing boundaries the failure might depend on: just
      before and just after timeouts, expiries, and rollovers.
      Evidence hint: the boundary table with outcomes.
- [ ] R-24  Note clock factors: NTP drift, timezone, DST boundary, lease or
      certificate expiry.
      Evidence hint: the clock comparison or the boundary date named.
- [ ] R-25  Capture seasonality: end of month, weekend, marketing events,
      batch days.
      Evidence hint: the calendar correlation note.
- [ ] R-26  State how long a reproduction attempt takes, so the wait is
      budgeted.
      Evidence hint: the attempt duration in the repro log.

### 3.4 Determinism

- [ ] R-27  Change one variable at a time between attempts, and log what
      changed and what happened.*
      Evidence hint: the attempt table: variable, value, outcome.
- [ ] R-28  For suspected races, force the interleaving with gates or delays
      rather than hoping for luck.
      Evidence hint: the forced-interleave test or its harness.
- [ ] R-29  Freeze time and network where the playbook calls for it, then
      unfreeze to confirm the mechanism.
      Evidence hint: the frozen-clock run versus the real run.
- [ ] R-30  Check container or VM parity when environments differ in
      runtime: image, kernel, resource limits.
      Evidence hint: the parity notes or the reason parity is absent.
- [ ] R-31  Randomize execution order for flaky-suite reproduction.
      Evidence hint: the order and seed of the failing shuffle.
- [ ] R-32  Run the repro from a clean checkout or a fresh container to rule
      out local state.
      Evidence hint: the clean-run log.
- [ ] R-33  Verify the repro reproduces for someone else, or on another
      machine.*
      Evidence hint: the second operator's result.
- [ ] R-34  Keep the repro runnable: a script, a test, a curl set, a saved
      session.
      Evidence hint: the runnable artifact's path.

### 3.5 Reproduction contract

- [ ] R-35  Record the contract before any code, config, or data change:
      steps, expected failure output, environment, rate.*
      Evidence hint: the contract block, dated before the first diff.
- [ ] R-36  State what "still broken" looks like and what "fixed" looks
      like, observably.
      Evidence hint: the two lines, quoted in later PR discussion.
- [ ] R-37  Link the contract from the PR and the incident ticket.
      Evidence hint: the links.
- [ ] R-38  Save the artifacts with retention labels: logs, HARs, traces,
      fixtures.
      Evidence hint: the artifact store links.
- [ ] R-39  If reproduction is impossible, say so explicitly in the ticket
      and route to the intermittent sheet's wait path.*
      Evidence hint: the explicit statement and the instrumentation task.
- [ ] R-40  Re-verify the contract after environment changes: upgrades,
      migrations, region moves.
      Evidence hint: the re-verification note.
- [ ] R-41  Record the repro's cost: minutes to run, resources needed, so
      the fix can claim verification honestly.
      Evidence hint: the cost line.
- [ ] R-42  Archive the repro with the postmortem so the next person starts
      from the trigger, not from scratch.
      Evidence hint: the archive link.

### 3.6 Exit criteria

- A deterministic trigger exists, or an explicit unreproducible statement
  with an instrumentation task and owner.
- The environment matrix is filled with per-environment outcomes.
- The contract is recorded, linked, and includes the expected failure
  output.
- Every `F` carries a note; exit-critical items marked with an asterisk
  block leaving the phase.

### 3.7 Common false passes

- Calling a two-minute local run a reproduction for a defect that needs
  production scale: shape matters more than kind, per R-DBG-02.
- Marking R-03 pass from memory: differing variables go in a table, or they
  will be forgotten mid-session.
- Treating "ran it twice, failed once" as a rate: state N, or the claim is
  uncheckable.
- Skipping R-33 because the bug "obviously" reproduces: half of sessions
  that skip the second-operator check discover local-state coupling later.

### 3.8 Cross-references

- Rules: R-DBG-01 to R-DBG-10, [debug-rule-catalog.md](../rules/debug-rule-catalog.md).
- Laws: law 1 and law 7, [debugging-laws.md](../laws/debugging-laws.md).
- Recipes: the reproduce blocks of all four playbooks,
  [playbooks.md](../references/playbooks.md).
- Worked examples: the reproduction paths in every case of
  [rca-case-studies.md](../examples/rca-case-studies.md).

## 4. Evidence collection checklist

Purpose: gather what decides, before changing anything. Items are grouped by
source; collect the cheapest sources first and stop when hypotheses have
enough to be ranked, not when everything is gathered.

Run this sheet: immediately after the reproduction contract, before code
changes, and again after each experiment that produces new artifacts. Total
46 items.

### 4.1 Logs

- [ ] E-01  Align the time window across every source before querying, in
      UTC.*
      Evidence hint: the window line, repeated in each query.
- [ ] E-02  Search by correlation id first, then by time, then by level.
      Evidence hint: the id query and its result count.
- [ ] E-03  Pull the last success before the first failure, not just the
      failures.
      Evidence hint: the success log line and its timestamp.
- [ ] E-04  Count signatures, do not sample them: how many of each error
      shape per window.*
      Evidence hint: the group-by query and its counts.
- [ ] E-05  Check warn and info levels for signals masked as noise:
      throttling warnings, listener warnings, retries.
      Evidence hint: the found-or-absent note per level.
- [ ] E-06  Verify retention covers the window; if not, record what was
      lost and switch sources.
      Evidence hint: the retention check note.
- [ ] E-07  Extract the signature line verbatim for the ticket, redacted.
      Evidence hint: the redacted excerpt.
- [ ] E-08  Compare logged outcomes with client-observed outcomes for the
      same requests.
      Evidence hint: the paired examples.

### 4.2 Metrics

- [ ] E-09  Pull the four traffic panels around the window: volume, errors,
      latency, saturation.*
      Evidence hint: the panel links with the window annotated.
- [ ] E-10  Break down by dimension before averaging: per pod, region,
      route, client version, ABI.
      Evidence hint: the dimension table that shows or hides the split.
- [ ] E-11  Compare rate against load to separate load-bound from
      load-independent failures.
      Evidence hint: the rate-versus-load graph link.
- [ ] E-12  Mark deploy, config, and rotation times on every graph.
      Evidence hint: the annotation list.
- [ ] E-13  Check the baseline: the same window one week earlier, same day
      of week.
      Evidence hint: the comparison graph.
- [ ] E-14  Check downstream dependencies' metrics before blaming shared
      infrastructure, and after, to avoid false exculpation.
      Evidence hint: both checks with timestamps.
- [ ] E-15  Record the metric source of truth: which backend, which scrape
      interval, which retention.
      Evidence hint: the source note.
- [ ] E-16  Export the raw series for the postmortem; graphs get re-cut
      later.
      Evidence hint: the exported series link.

### 4.3 Traces

- [ ] E-17  Capture a full trace for at least one failed request, end to
      end.*
      Evidence hint: the trace id and its waterfall.
- [ ] E-18  Note the sampling regime; a sampled trace is evidence, an
      unsampled gap is a caveat to record.
      Evidence hint: the sampling note.
- [ ] E-19  Count spans per request where the shape matters: queries per
      call, calls per journey.
      Evidence hint: the span count per request.
- [ ] E-20  Look for the N+1 signature: many short spans of one statement
      shape.
      Evidence hint: the grouped span table.
- [ ] E-21  Compare hop latencies across services to localize the added
      time.
      Evidence hint: the hop table with deltas.
- [ ] E-22  Pair traces with logs by id so statements and observations
      agree.
      Evidence hint: one paired example.
- [ ] E-23  Save exemplar traces: one failing, one passing, same operation.
      Evidence hint: both trace links.
- [ ] E-24  Record clock context for cross-service traces: skew between
      hosts if timestamps disagree.
      Evidence hint: the skew note.

### 4.4 Database state

- [ ] E-25  Record row counts and table sizes for the involved tables at
      production scale.*
      Evidence hint: the counts query output.
- [ ] E-26  Capture the query plan of the involved statements with
      `EXPLAIN (ANALYZE, BUFFERS)` before changing anything.
      Evidence hint: the plan, saved as an artifact.
- [ ] E-27  Check locks and blocking at the time of failure.
      Evidence hint: the lock snapshot or its absence note.
- [ ] E-28  Check constraints and indexes as they are now, including
      invalid or dropped ones.
      Evidence hint: the catalog query output.
- [ ] E-29  Record the migration history window around the incident.
      Evidence hint: the migration list.
- [ ] E-30  Pull the slow-query log or statistics view for the window.
      Evidence hint: the top statements by time and by calls.
- [ ] E-31  Snapshot the corrupted rows before any repair, on the data-
      corruption sheet's authority.
      Evidence hint: the snapshot artifact link.

### 4.5 Network

- [ ] E-32  Capture the actual requests: HAR, preflight curl, or packet
      capture, in both failing and passing contexts.*
      Evidence hint: both captures, linked.
- [ ] E-33  Record full request and response headers, redacted, including
      status and timing.
      Evidence hint: the header dump excerpt.
- [ ] E-34  Check the proxy chain: gateway, ingress, service mesh hops, and
      their timeout budgets.
      Evidence hint: the chain diagram or table.
- [ ] E-35  Compare DNS resolution and TLS handshake between environments.
      Evidence hint: the comparison output.
- [ ] E-36  Record retry behavior: who retries, how often, with which
      backoff.
      Evidence hint: the retry counts per window.
- [ ] E-37  Note client-server clock deltas when timestamps matter.
      Evidence hint: the delta table.
- [ ] E-38  Save connection-lifecycle evidence for reuse failures: idle
      gaps, resets, premature closes.
      Evidence hint: the log signature and its count.

### 4.6 Recent diffs

- [ ] E-39  Map the failure start to the release boundary and list the
      commits in it.*
      Evidence hint: the tag-to-tag commit list.
- [ ] E-40  Run a bisect when the window is known and the repro is fast;
      record the first bad commit.
      Evidence hint: the bisect result or the reason it was skipped.
- [ ] E-41  Diff configuration and infrastructure between the last good and
      first bad state.
      Evidence hint: the config diff.
- [ ] E-42  List dependency upgrades in the window, including transitive.
      Evidence hint: the lockfile diff.
- [ ] E-43  List feature-flag flips and rollout percentages in the window.
      Evidence hint: the flag history export.
- [ ] E-44  Note the changelog claims of the upgrade or release involved,
      and check what they stop doing by default.
      Evidence hint: the quoted changelog lines.

### 4.7 Artifacts and retention

- [ ] E-45  Preserve evidence before it expires: extend retention or export
      to the incident store.*
      Evidence hint: the preservation action with its expiry note.
- [ ] E-46  Redact secrets and personal data before sharing; note what was
      redacted.
      Evidence hint: the redaction note.

### 4.8 Exit criteria

- At least one artifact per involved source exists in the incident store,
  with the time window aligned.
- Signature counts, not anecdotes, back every symptom claim.
- The recent-diff mapping is done, with the release boundary named.
- Every `F` has a note; sources that were checked-and-empty are recorded as
  `P` with the empty result, which is evidence too.

### 4.9 Common false passes

- Gathering only failure logs: the last success is half the evidence, and
  sessions that skip it re-gather later.
- Averaging metrics across dimensions and calling the result a picture:
  per-dimension splits exist because averages hide the answer.
- Treating a sampled trace as complete coverage: record the sampling regime
  or the trace is decoration.
- Skipping E-45 on day one: expired evidence is the most common cause of
  "we could not verify afterwards".

### 4.10 Cross-references

- Rules: R-DBG-11 to R-DBG-20, [debug-rule-catalog.md](../rules/debug-rule-catalog.md).
- Laws: law 2 and law 14, [debugging-laws.md](../laws/debugging-laws.md).
- Recipes: the evidence blocks of all four playbooks,
  [playbooks.md](../references/playbooks.md).
- Worked examples: the evidence sections of every case in
  [rca-case-studies.md](../examples/rca-case-studies.md).

## 5. Hypothesis checklist

Purpose: turn evidence into ranked, distinct mechanisms and a cheapest
distinguishing experiment. The sheet exists because most debugging waste is
not wrong hypotheses but indistinguishable ones: two theories that predict
the same outcome cannot compete, and the session dithers between them.

Run this sheet: after the evidence sheet's first pass, and re-run it after
every experiment that changes the picture. Total 38 items.

### 5.1 Generating mechanisms

- [ ] H-01  State at least three candidate mechanisms before designing any
      experiment.*
      Evidence hint: the numbered hypothesis list in the session log.
- [ ] H-02  Make the hypotheses mechanistic, not symptom-shaped: say what
      state changes, where, and why.
      Evidence hint: each hypothesis's mechanism sentence.
- [ ] H-03  Include the boring causes first: expired credentials, full
      disks, wrong environment, stale config.
      Evidence hint: the boring-cause check per hypothesis round.
- [ ] H-04  Include the most-recent-change hypothesis explicitly, with the
      change named.
      Evidence hint: the named change and its timestamp.
- [ ] H-05  Include a data hypothesis: which row, which shape, which
      boundary, which user cohort.
      Evidence hint: the data condition named in at least one hypothesis.
- [ ] H-06  Include a config or environment hypothesis, with the exact
      setting that would differ.
      Evidence hint: the setting named.
- [ ] H-07  Write down, per hypothesis, one observation that would kill it.*
      Evidence hint: the kill-condition column in the hypothesis table.
- [ ] H-08  Reject fix-shaped hypotheses: "we should add a retry" is not a
      mechanism.
      Evidence hint: the reworded mechanism where a fix-shaped line existed.

### 5.2 Ranking

- [ ] H-09  Rank by likelihood, with a stated reason per rank: base rate,
      evidence fit, two-failure shape.
      Evidence hint: the ranked table with reasons.
- [ ] H-10  Rank by cost to test as a secondary key; the cheapest
      kill-condition runs first.*
      Evidence hint: the cost column: free, minutes, hours, deploy.
- [ ] H-11  Note the blast radius of each experiment: what could it disturb
      if run in production.
      Evidence hint: the radius note per experiment.
- [ ] H-12  Revisit the ranking after each experiment, in writing.
      Evidence hint: the updated table with timestamps.
- [ ] H-13  Keep base-rate humility: the favorite hypothesis loses often
      enough that ranking must be by evidence, not by seniority.
      Evidence hint: the session-log line where a favorite was demoted.
- [ ] H-14  Record when two hypotheses merged or were eliminated, so the
      table stays honest.
      Evidence hint: the strike-through list.

### 5.3 Designing the distinguishing experiment

- [ ] H-15  Verify the chosen experiment separates at least two hypotheses:
      different predictions, same run.*
      Evidence hint: the prediction table: hypothesis, predicted outcome.
- [ ] H-16  Prefer the cheapest experiment class: a log line, a query, a
      curl, a flag, a local repro before any deploy.*
      Evidence hint: the experiment class chosen and the classes skipped.
- [ ] H-17  Write the expected result before running, per hypothesis.
      Evidence hint: the prediction lines, timestamped before the run.
- [ ] H-18  Confirm the measurement exists and works: the query returns
      rows, the metric has points, the log level is enabled.
      Evidence hint: the measurement pre-check.
- [ ] H-19  Timebox the experiment and say what you will conclude from each
      possible outcome.
      Evidence hint: the decision table: outcome, conclusion, next move.
- [ ] H-20  Design for reversibility: no destructive action without a
      backup, no unrevertable deploy without a canary.
      Evidence hint: the reversibility note.
- [ ] H-21  For production experiments, state the user impact and get the
      incident owner's nod.
      Evidence hint: the approval line.
- [ ] H-22  Prefer an experiment that also improves the reproduction
      contract when the current one is weak.
      Evidence hint: the contract upgrade note, if any.

### 5.4 Running with one variable

- [ ] H-23  Change exactly one variable per run and record it in the attempt
      log.*
      Evidence hint: the attempt log: variable, old value, new value, result.
- [ ] H-24  Capture the baseline run before the first variable change.
      Evidence hint: the baseline artifact.
- [ ] H-25  Keep everything else pinned: environment, data, seed, load,
      clock.
      Evidence hint: the pinned-variables list.
- [ ] H-26  Repeat runs where the mechanism is stochastic; a single trial of
      a race proves nothing.
      Evidence hint: the trial count and the tally.
- [ ] H-27  Revert the variable after the run, or record why it stays.
      Evidence hint: the revert note or the keep reason.
- [ ] H-28  Watch for confounds that ride along with the change: deploys
      bring more than one commit; rotations bring more than one key.
      Evidence hint: the confound check per change.
- [ ] H-29  Log what happened with numbers, not adjectives: counts, rates,
      latencies.
      Evidence hint: the numeric result per attempt.
- [ ] H-30  When the result is ambiguous, run the second-best distinguishing
      experiment instead of re-running the same one.
      Evidence hint: the pivot note.

### 5.5 Hypothesis hygiene

- [ ] H-31  Mark each hypothesis confirmed, killed, or unresolved after
      every round; no hypothesis stays implicit.*
      Evidence hint: the status column, current.
- [ ] H-32  Log the session so a handoff reader can see the ranking trail.
      Evidence hint: the session-log link.
- [ ] H-33  Check the hunch budget: if intuition has driven the last three
      moves without evidence, stop and re-collect.
      Evidence hint: the budget line per law 10.
- [ ] H-34  Share the current table in the incident channel after each
      round.
      Evidence hint: the posted table.
- [ ] H-35  Escalate when the experiment budget is spent without separation:
      new eyes, new instrument, or a scope cut.
      Evidence hint: the escalation note.
- [ ] H-36  Kill the sunk cost: a hypothesis you have invested in still dies
      when its kill-condition fires.
      Evidence hint: the killed-favorite line, if it happened.
- [ ] H-37  Keep the survivor honest: state what would have falsified it,
      and why that did not happen.
      Evidence hint: the falsification check on the winner.
- [ ] H-38  Hand off the table unresolved rather than collapsing it into a
      guess at shift end.
      Evidence hint: the handoff table state.

### 5.6 Exit criteria

- A ranked hypothesis table exists with distinct mechanisms and stated
  kill-conditions.
- The distinguishing experiment ran with one variable, its prediction
  written before the run, and its outcome recorded numerically.
- The winning mechanism survives an explicit falsification check.
- Every `F` has a note; H-01, H-15, and H-23 are exit-critical.

### 5.7 Common false passes

- Listing three symptoms as three hypotheses: they share one mechanism and
  cannot compete; reword until mechanisms differ.
- Running the loud experiment first because it feels productive, when the
  log line would have decided it: cost ranking exists for a reason.
- Writing predictions after seeing the result: predictions are only worth
  their timestamp.
- Treating one lucky trial as proof for a stochastic mechanism.

### 5.8 Cross-references

- Rules: R-DBG-21 to R-DBG-40, [debug-rule-catalog.md](../rules/debug-rule-catalog.md).
- Laws: law 3, law 5, law 10, law 13, [debugging-laws.md](../laws/debugging-laws.md).
- Recipes: the ranked root-cause lists in all four playbooks,
  [playbooks.md](../references/playbooks.md).
- Worked examples: the hypothesis tables in every case of
  [rca-case-studies.md](../examples/rca-case-studies.md), where H1 loses
  about half the time.

## 6. Fix checklist

Purpose: ship a change against the identified mechanism, bounded, reversible,
and verified against the reproduction contract in the real environment. The
sheet also guards the boundary between fixing and papering over.

Run this sheet: once per proposed fix, before the PR is opened, and again at
rollout. Total 40 items.

### 6.1 Cause, not symptom

- [ ] X-01  State the mechanism the fix corrects, in one sentence, using the
      hypothesis table's winner.*
      Evidence hint: the sentence, echoed in the PR description.
- [ ] X-02  Distinguish trigger from cause in the PR: the trigger fired it,
      the cause allowed it.*
      Evidence hint: the two lines, per the three-layer breakdown.
- [ ] X-03  List the contributing conditions the fix does not address, each
      with its own follow-up.
      Evidence hint: the leftover list with ticket links.
- [ ] X-04  Flag any symptom patch that ships alongside the cause fix, and
      bound its lifetime.
      Evidence hint: the patch ticket with its removal date.
- [ ] X-05  Confirm the fix makes the illegal state unrepresentable or the
      race impossible, where the mechanism allows it.
      Evidence hint: the constraint, lock, or type change in the diff.
- [ ] X-06  Check second-order effects: what the change alters for paths
      that were previously "working".
      Evidence hint: the affected-paths list.
- [ ] X-07  Write down the rejected patches and why, so the next reviewer
      does not relitigate them.
      Evidence hint: the rejected-options note in the PR.

### 6.2 Blast radius

- [ ] X-08  Enumerate the callers and consumers of the changed surface.*
      Evidence hint: the caller list from search or telemetry.
- [ ] X-09  Review shared code the diff touches for other behaviors that
      inherit the change.
      Evidence hint: the shared-path notes.
- [ ] X-10  Assess performance impact at production scale, not on a laptop
      dataset.
      Evidence hint: the before-and-after measurements.
- [ ] X-11  Assess security impact: does the fix open or close an access
      path.
      Evidence hint: the security note or the review ping.
- [ ] X-12  Review any data migration for lock time, backfill cost, and
      reversibility.
      Evidence hint: the migration plan lines.
- [ ] X-13  List config, flags, and environment values the fix introduces.
      Evidence hint: the parameter table.
- [ ] X-14  Update the docs and runbooks the change invalidates.
      Evidence hint: the doc diff.
- [ ] X-15  Notify downstream owners when contracts change shape, even
      slightly.
      Evidence hint: the notification links.

### 6.3 Rollback and safety

- [ ] X-16  Write the rollback procedure and rehearse it: what gets reverted,
      by whom, in what order.*
      Evidence hint: the rollback runbook section.
- [ ] X-17  Ship behind a flag or staged rollout when the surface is wide.
      Evidence hint: the rollout plan with percentages.
- [ ] X-18  Define the canary cohort and its success metric before rollout.
      Evidence hint: the cohort definition and metric.
- [ ] X-19  Set the alerts that watch the rollout, with thresholds from the
      reproduction contract.
      Evidence hint: the alert config lines.
- [ ] X-20  Define the kill switch and who can pull it.
      Evidence hint: the kill-switch note with owner.
- [ ] X-21  For data-changing fixes, snapshot affected rows before the
      change runs.
      Evidence hint: the snapshot artifact.
- [ ] X-22  Choose the change window so a failure lands with staff present.
      Evidence hint: the window note.
- [ ] X-23  Record the automated checks that gate the rollout and their
      current status.
      Evidence hint: the CI or pipeline run link.

### 6.4 Verification

- [ ] X-24  Demonstrate the regression test failing on the old code and
      passing on the new, with both runs recorded.*
      Evidence hint: the red run and the green run, linked.
- [ ] X-25  Re-run the reproduction contract verbatim after the fix, in the
      environment that failed.*
      Evidence hint: the contract re-run output.
- [ ] X-26  Verify at real scale where the defect is scale-bound: load,
      data shape, device class, locale set.
      Evidence hint: the scale-verification artifact.
- [ ] X-27  Smoke the adjacent journeys that share the changed surface.
      Evidence hint: the smoke list with results.
- [ ] X-28  Watch the prod metric the symptom was found by, for at least the
      symptom's typical cycle.*
      Evidence hint: the metric panel after rollout.
- [ ] X-29  Confirm no new regressions in the suite that covers the area.
      Evidence hint: the suite run link.
- [ ] X-30  Re-run the intermittent sheet's rate measurement if the defect
      was intermittent: the rate should be zero, not "seems fine".
      Evidence hint: the post-fix rate measurement.
- [ ] X-31  Close the loop with the original reporter or cohort where
      feasible.
      Evidence hint: the reporter confirmation.

### 6.5 Change hygiene

- [ ] X-32  Keep the PR one logical change; unrelated cleanups go to their
      own PRs.*
      Evidence hint: the PR diff, reviewed for scope.
- [ ] X-33  Link the reproduction contract, hypothesis table, and evidence
      from the PR.
      Evidence hint: the three links in the PR body.
- [ ] X-34  Write the commit message around cause and mechanism, not around
      the symptom.
      Evidence hint: the commit message text.
- [ ] X-35  Update the runbook or playbook the fix amends.
      Evidence hint: the runbook diff.
- [ ] X-36  Add the changelog entry users and operators need.
      Evidence hint: the changelog diff.
- [ ] X-37  Note any accepted-risk you are shipping with the fix.
      Evidence hint: the risk note with owner.
- [ ] X-38  Hand the fix's story to the post-incident sheet, not just the
      diff.
      Evidence hint: the handoff line.
- [ ] X-39  Confirm the fix's prevention item is filed with an enforcement
      mechanism, not only with good intentions.
      Evidence hint: the prevention ticket with its mechanism.
- [ ] X-40  Archive the fix's artifacts with the incident record.
      Evidence hint: the archive link.

### 6.6 Exit criteria

- The mechanism sentence, the three-layer breakdown, and the rejected
  patches are written down.
- Rollback, rollout, and kill switch exist and are rehearsed or at least
  dry-read.
- Red-green regression proof and contract re-run are recorded.
- Every `F` has a note; the asterisked items block exit.

### 6.7 Common false passes

- Marking X-25 pass from a different environment than the failure: a fix
  verified only where the bug never appeared verifies nothing.
- Rolling out without a metric to watch: "deploy and see" is not a rollout
  plan.
- Bundling the cleanup refactor into the fix PR: when the fix is reverted,
  the cleanup reverts with it, and both histories blur.
- Declaring the fix done at merge time: the symptom's cycle has not yet
  elapsed, and X-28 exists for that reason.

### 6.8 Cross-references

- Rules: R-DBG-41 to R-DBG-50, [debug-rule-catalog.md](../rules/debug-rule-catalog.md).
- Laws: law 8, law 9, law 11, law 15, [debugging-laws.md](../laws/debugging-laws.md).
- Recipes: the fix patterns in all four playbooks,
  [playbooks.md](../references/playbooks.md).
- Worked examples: the fix and prevention sections of
  [rca-case-studies.md](../examples/rca-case-studies.md).

## 7. Regression test checklist

Purpose: turn the fixed bug into a permanent tripwire. A fix without a
regression test is a deferral, per law 9; this sheet makes the test real,
deterministic, cheap enough to run forever, and impossible to delete
quietly.

Run this sheet: once per fix, while the red run is still fresh. Total 36
items.

### 7.1 Design

- [ ] G-01  The test fails on the pre-fix code; prove it before trusting
      anything else.*
      Evidence hint: the recorded red run with the old code.
- [ ] G-02  The test passes on the fixed code.*
      Evidence hint: the recorded green run.
- [ ] G-03  The test targets the mechanism, not the symptom: it fails when
      the mechanism regresses, not when a string changes.
      Evidence hint: the assertion mapping to the mechanism sentence.
- [ ] G-04  The test is minimal: the smallest fixture and the shortest path
      that exercises the mechanism.
      Evidence hint: the fixture size and runtime.
- [ ] G-05  The test is deterministic: no sleeps-as-synchronization, no
      wall-clock dependence, no network roulette.
      Evidence hint: the determinism notes or the injected clock.
- [ ] G-06  The test is order-independent: no reliance on other tests having
      run.
      Evidence hint: a run in isolation and a run in the full suite.
- [ ] G-07  The test is named after the bug, so the history is greppable.
      Evidence hint: the test name referencing the ticket or mechanism.
- [ ] G-08  The test lives beside related tests and uses the suite's
      conventions.
      Evidence hint: the file path.

### 7.2 Fidelity to the failure

- [ ] G-09  The test reproduces the real conditions: scale, data shape, or
      the environment factor the defect needs.*
      Evidence hint: the condition note per the environment matrix.
- [ ] G-10  For races, the test forces the exact interleaving with gates,
      not by luck.
      Evidence hint: the barrier or gate construction.
- [ ] G-11  For flakes, the test pins the seed and the order that failed.
      Evidence hint: the seed and order in the test or its matrix job.
- [ ] G-12  For leaks, the test bounds heap or listener growth across N
      iterations against a warmup baseline.
      Evidence hint: the growth bound asserted in code.
- [ ] G-13  For queries, the test asserts the statement count or plan shape,
      not only the latency.
      Evidence hint: the query-count assertion.
- [ ] G-14  For device or locale classes, the test runs in the matrix that
      covers them: ABI, OS, locale, timezone.
      Evidence hint: the matrix configuration.
- [ ] G-15  The test prefers contract level: API, CLI, or wire format, so
      refactors do not delete the signal.
      Evidence hint: the level note.
- [ ] G-16  The test documents its environment parity assumptions.
      Evidence hint: the parity comment or matrix row.

### 7.3 Execution

- [ ] G-17  The test runs on every PR that could regress the area.*
      Evidence hint: the CI job configuration line.
- [ ] G-18  Slow tests run on a nightly schedule, with a runtime budget and
      an owner for failures.
      Evidence hint: the schedule and owner.
- [ ] G-19  A flake-detector job repeats the fixed pair or scenario N times
      on the known-bad configuration.
      Evidence hint: the repeat count and config.
- [ ] G-20  A quarantine policy exists for flaky tests: named owner,
      deadline, no silent skips.
      Evidence hint: the policy link and the current quarantine list.
- [ ] G-21  Failure output is actionable: the message points at the
      mechanism and the ticket.
      Evidence hint: the failure message text.
- [ ] G-22  Test data is checked in or generated deterministically.
      Evidence hint: the fixture source.
- [ ] G-23  External services are mocked deterministically or replaced by
      containers with pinned versions.
      Evidence hint: the mock or container note.
- [ ] G-24  The test's runtime is recorded and respected in suite budgets.
      Evidence hint: the runtime line.

### 7.4 Proof and permanence

- [ ] G-25  The red run was reviewed by a second engineer or recorded as
      video or log, so the proof is not a claim.*
      Evidence hint: the review or recording link.
- [ ] G-26  The test survived a local mutation check: reverting the fix in a
      scratch branch turns it red again.
      Evidence hint: the mutation check note.
- [ ] G-27  The test is linked from the PR, the ticket, and the postmortem.
      Evidence hint: the three links.
- [ ] G-28  The test covers adjacent regressions where cheap: sibling
      parameters, sibling locales, sibling routes.
      Evidence hint: the coverage note.
- [ ] G-29  The suite docs say what the test guards, so nobody deletes it
      as "slow and mysterious".
      Evidence hint: the docs line.
- [ ] G-30  The test is versioned with the fix; a revert of the fix reverts
      the expectation, never the test.
      Evidence hint: the commit pairing.
- [ ] G-31  A guard prevents deleting the test without review: ownership
      line, suite manifest, or review rule.
      Evidence hint: the guard mechanism.
- [ ] G-32  The regression test's budget line is added to the suite's
      documented runtime.
      Evidence hint: the budget doc diff.
- [ ] G-33  The test's prevention story is one sentence: what reintroduction
      would look like.
      Evidence hint: the sentence in the docs or PR.
- [ ] G-34  The test ran green for at least one full CI cycle on the main
      branch before the incident closed.*
      Evidence hint: the main-branch run link.
- [ ] G-35  The test was included in the flake statistics so it can be
      trusted later.
      Evidence hint: the statistics entry.
- [ ] G-36  The post-incident sheet links this test as the prevention
      artifact.
      Evidence hint: the link.

### 7.5 Exit criteria

- Red-then-green proof exists and was witnessed.
- The test is deterministic, order-independent, and runs in CI on the right
  trigger.
- A mutation check or second-operator review confirmed the test can fail.
- Every `F` has a note; G-01, G-02, and G-17 are exit-critical.

### 7.6 Common false passes

- Writing a test that was green on the old code too: the most expensive
  false pass in this file, and G-01 exists to stop it.
- Using `sleep` to make a race test "pass": it hides the mechanism and
  flakes later.
- Adding the test but leaving it `@skip`-adjacent: an owned quarantine has a
  deadline; an abandoned skip is a kept bug.
- Asserting the symptom string: the refactor changes the string, the
  mechanism regresses, and the test stays green.

### 7.7 Cross-references

- Rules: R-DBG-51 to R-DBG-60, [debug-rule-catalog.md](../rules/debug-rule-catalog.md).
- Laws: law 9 and law 11, [debugging-laws.md](../laws/debugging-laws.md).
- Recipes: the regression guards in all four playbooks,
  [playbooks.md](../references/playbooks.md).
- Worked examples: the regression-test sections of
  [rca-case-studies.md](../examples/rca-case-studies.md).

## 8. Intermittent-failure checklist

Purpose: give failures without a stable trigger the discipline the stable
ones get. Intermittent sessions fail by drifting between "cannot reproduce"
and "tried a thing, feels better"; this sheet forces rates, factors, and an
owned wait path.

Run this sheet: whenever the reproduction rate is below 100 percent, or the
failure is reported as "sometimes", "random", or "only sometimes, on my
machine". Total 44 items.

### 8.1 Time factors

- [ ] I-01  Measure the failure rate against time of day and day of week.
      Evidence hint: the rate-by-hour table.
- [ ] I-02  Correlate failures with deploys, rotations, migrations, and
      scheduled jobs in the window.
      Evidence hint: the overlay of event markers on the rate graph.
- [ ] I-03  Correlate failures with idle gaps and connection reuse
      horizons.*
      Evidence hint: the idle-gap histogram.
- [ ] I-04  Correlate failures with GC phases, compaction, cache expiry, or
      lease renewal cycles.
      Evidence hint: the cycle overlay or its absence note.
- [ ] I-05  Check certificate, token, and session expiries near the failure
      times.
      Evidence hint: the expiry timeline.
- [ ] I-06  Check timezone and DST boundaries for date-sensitive failures.
      Evidence hint: the boundary dates and the failure calendar.
- [ ] I-07  Check month-end, quarter-end, and batch-day effects.
      Evidence hint: the calendar note.
- [ ] I-08  Record the deployment age of failing instances: is this a
      fresh-boot problem or a long-uptime problem.
      Evidence hint: the uptime-versus-failure table.

### 8.2 Load factors

- [ ] I-09  Plot failure rate against load, not against time alone.*
      Evidence hint: the rate-versus-load graph.
- [ ] I-10  Test at concurrency boundaries: pool limits, thread counts,
      connection caps.
      Evidence hint: the boundary test results.
- [ ] I-11  Watch queue depths and backpressure signals at failure times.
      Evidence hint: the depth series.
- [ ] I-12  Check cache hit-ratio shifts: a cold cache changes everything.
      Evidence hint: the ratio series around failures.
- [ ] I-13  Correlate with autoscaling events and scale-down windows.
      Evidence hint: the scaling event log.
- [ ] I-14  Check for thundering-herd alignment: synchronized retries,
      cron clusters, TTL stampedes.
      Evidence hint: the alignment analysis.
- [ ] I-15  Reproduce under synthetic load at the observed failure level,
      and above it.
      Evidence hint: the load-test results.
- [ ] I-16  Record whether the failure is load-independent, which is itself
      a strong clue.
      Evidence hint: the load-independence statement.

### 8.3 Environment factors

- [ ] I-17  Fill the environment matrix from the reproduction sheet with
      per-environment rates.*
      Evidence hint: the rate column per environment.
- [ ] I-18  Compare regions, zones, and racks; isolate the split.
      Evidence hint: the per-region table.
- [ ] I-19  Compare device classes: ABI, OS version, RAM class, locale,
      timezone.
      Evidence hint: the per-class table.
- [ ] I-20  Diff configuration across instances; find the skew.
      Evidence hint: the config diff.
- [ ] I-21  Compare dependency and platform versions across failing and
      passing instances.
      Evidence hint: the version table.
- [ ] I-22  Compare data shape per instance or shard: a hot shard is an
      environment in itself.
      Evidence hint: the shard profile.
- [ ] I-23  Check the network path: proxy chain, keepalive budgets, DNS
      spread.
      Evidence hint: the path table.
- [ ] I-24  Verify whether the failure exists in a clean environment, ruling
      out local state.
      Evidence hint: the clean-run result.

### 8.4 Ordering and concurrency

- [ ] I-25  For test suites, run with randomized order and pinned seed; hunt
      test pollution.*
      Evidence hint: the failing order and seed.
- [ ] I-26  For services, compare single-instance versus multi-instance
      behavior; skew follows the fleet.
      Evidence hint: the per-instance outcome split.
- [ ] I-27  Force interleavings with gates rather than hoping; one lucky
      failure is not a reproduction.
      Evidence hint: the forced-interleave run.
- [ ] I-28  Inspect shared state: singletons, module scope, caches, temp
      files, ports.
      Evidence hint: the shared-state inventory.
- [ ] I-29  Check message and event ordering assumptions: redelivery,
      duplicates, out-of-order arrivals.
      Evidence hint: the ordering evidence.
- [ ] I-30  Check time-of-check to time-of-use gaps in authorization, file,
      and existence checks.
      Evidence hint: the gap analysis.
- [ ] I-31  Run the suspect path single-threaded; a failure that vanishes is
      a concurrency signature.
      Evidence hint: the single-thread result.

### 8.5 Observation discipline

- [ ] I-32  Measure the rate; never accept "sometimes" as a finding.*
      Evidence hint: the rate with its denominator N.
- [ ] I-33  Count each distinct signature separately; two mechanisms hide
      inside one symptom.
      Evidence hint: the signature-count table.
- [ ] I-34  Promote log signatures to metrics so rates are queryable.
      Evidence hint: the new metric definition.
- [ ] I-35  Attach correlation ids to every occurrence so pairings are
      possible.
      Evidence hint: the id coverage note.
- [ ] I-36  Beware survivorship: only successful users file tickets; query
      the failure side directly.
      Evidence hint: the direct-count query.
- [ ] I-37  Beware observation effects: adding logging changes timing; note
      when an instrumented window behaved differently.
      Evidence hint: the effect note.
- [ ] I-38  Keep one canonical dashboard for the failure so everyone reads
      the same picture.
      Evidence hint: the dashboard link.

### 8.6 The wait path

- [ ] I-39  When the trigger cannot be built, instrument and wait rather
      than patching blind; record that decision.*
      Evidence hint: the decision line and the instrumentation task.
- [ ] I-40  Give the instrumentation task an owner and a deadline; waiting
      is assigned work, not abandonment.
      Evidence hint: the owner and due date.
- [ ] I-41  Add capture-on-failure hooks: heap snapshot, thread dump, HAR,
      core dump, trace bundle.
      Evidence hint: the hook config and a sample capture.
- [ ] I-42  Leave a repro environment running the candidate conditions with
      alerting on the signature.
      Evidence hint: the environment and its alert.
- [ ] I-43  State the wait budget and the escalation trigger: rate, cost, or
      elapsed time that moves the case up.
      Evidence hint: the budget line.
- [ ] I-44  Re-triage the failure class each week the wait continues:
      intermittent is a status, not a diagnosis.
      Evidence hint: the weekly re-triage note.

### 8.7 Exit criteria

- A rate with a denominator exists, and the factors that move it are named.
- At least one distinguishing experiment ran, or the owned wait path is
  active with capture hooks.
- The failure class was re-stated: time-bound, load-bound, environment-bound,
  ordering-bound, or unknown-with-instrumentation.
- Every `F` has a note; I-03, I-09, I-17, and I-39 are exit-critical.

### 8.8 Common false passes

- Declaring victory when a rate drops from 3 percent to 0 percent for one
  hour: stochastic mechanisms need windows, not moments.
- Chasing the loudest dimension first instead of filling the matrix: the
  matrix is the map.
- Patching "to see if it helps": that is a two-variable experiment and
  destroys attribution.
- Letting the wait path run ownerless: unowned waiting is where intermittent
  bugs go to retire.

### 8.9 Cross-references

- Rules: R-DBG-01 to R-DBG-10 and R-DBG-31 to R-DBG-40,
  [debug-rule-catalog.md](../rules/debug-rule-catalog.md).
- Laws: law 1, law 7, law 13, [debugging-laws.md](../laws/debugging-laws.md).
- Recipes: the flaky-test and race-condition playbooks,
  [playbooks.md](../references/playbooks.md).
- Worked examples: Cases 03, 05, 06, and 08, all intermittent in origin,
  [rca-case-studies.md](../examples/rca-case-studies.md).

## 9. Data-corruption checklist

Purpose: contain, measure, repair, and prove a case where stored data is
wrong. Corruption sessions differ from other bugs in one decisive way: the
damage grows while you think, so containment and scoping run before
diagnosis, and every repair step is auditable.

Run this sheet: the moment triage marks data at risk (item T-14), and again
after each repair batch. Total 56 items.

### 9.1 Stop the bleeding

- [ ] D-01  Pause or gate the writer that produces bad data before touching
      anything else.*
      Evidence hint: the flag flip, queue pause, or deploy freeze with its
      timestamp.
- [ ] D-02  Record what continues to run and what is frozen during triage.
      Evidence hint: the freeze scope note.
- [ ] D-03  Snapshot the current state before any change: table dumps,
      queue payloads, object versions.*
      Evidence hint: the snapshot artifacts with their ids.
- [ ] D-04  Preserve the write-ahead or binlog window and the queue
      retention that could expire.
      Evidence hint: the retention extension action.
- [ ] D-05  Identify whether the corruption is still active or was a one-
      time event.
      Evidence hint: the activity check with its window.
- [ ] D-06  Place a compliance or legal hold where the data class requires
      it.
      Evidence hint: the hold reference.
- [ ] D-07  Freeze deploys of the producing service until scoped.
      Evidence hint: the freeze notice.
- [ ] D-08  Define the rollback point in case repair must be undone.
      Evidence hint: the rollback artifact.
- [ ] D-09  Name the containment owner who decides when to unfreeze.
      Evidence hint: the owner line.

### 9.2 Scope of bad data

- [ ] D-10  State the correctness invariant that is violated, in one
      sentence.*
      Evidence hint: the invariant sentence.
- [ ] D-11  Find the earliest affected record and its timestamp.*
      Evidence hint: the scan query and the boundary row.
- [ ] D-12  Find the latest known-good record and its timestamp.
      Evidence hint: the verification query and row.
- [ ] D-13  Write the enumeration query that returns exactly the affected
      set, and save it.*
      Evidence hint: the query and its row count.
- [ ] D-14  Count affected entities: rows, users, orders, accounts.
      Evidence hint: the counts table.
- [ ] D-15  Sample-validate the enumeration on a random subset, expecting
      zero false positives.
      Evidence hint: the sample audit result.
- [ ] D-16  Map per-entity impact: which users see what wrong value.
      Evidence hint: the impact table.
- [ ] D-17  Enumerate downstream copies: replicas, caches, warehouses,
      exports, third parties.
      Evidence hint: the copy inventory.
- [ ] D-18  Check which backups contain corrupted rows; a restore can
      re-import damage.
      Evidence hint: the backup scan note.
- [ ] D-19  Check external systems that consumed the bad data.
      Evidence hint: the outbound evidence.
- [ ] D-20  State the affected window: from earliest to latest, plus the
      exposure during containment.
      Evidence hint: the window statement in the ticket.
- [ ] D-21  Quantify the blast radius for the communication tier: money,
      trust, obligations.
      Evidence hint: the quantified impact line.

### 9.3 Backfill and repair

- [ ] D-22  Name the source of truth the repair derives from.*
      Evidence hint: the source table or event stream.
- [ ] D-23  Write the repair as a deterministic function of known-good data,
      not of judgment.
      Evidence hint: the repair function or SQL with its derivation note.
- [ ] D-24  Dry-run the repair and diff expected-versus-computed for a
      sample.*
      Evidence hint: the dry-run diff artifact.
- [ ] D-25  Make the repair idempotent: running it twice changes nothing.
      Evidence hint: the double-run check.
- [ ] D-26  Batch the repair with rate limits so downstream systems survive
      it.
      Evidence hint: the batch size and pacing parameters.
- [ ] D-27  Keep an audit trail of every changed row: before value, after
      value, when, by what.
      Evidence hint: the audit table or log.
- [ ] D-28  Order operations so dependencies repair before dependents.
      Evidence hint: the ordering plan.
- [ ] D-29  Watch the repair's own metrics: throughput, errors, invariant
      violations during the run.
      Evidence hint: the repair dashboard.
- [ ] D-30  Prepare the repair's rollback: what un-repairs, what cannot.
      Evidence hint: the rollback note per batch.
- [ ] D-31  Prevent new corruption during repair: dual-write guard or
      writer paused, stated explicitly.
      Evidence hint: the guard status.
- [ ] D-32  Get explicit sign-off for financial, personal, or contractual
      data changes.
      Evidence hint: the approval record.
- [ ] D-33  Run the repair inside a change window with staff present.
      Evidence hint: the window note.

### 9.4 Validation

- [ ] D-34  Re-run the enumeration query after repair; it must return
      zero.*
      Evidence hint: the post-repair count.
- [ ] D-35  Reconcile counts and checksums between source and every copy.
      Evidence hint: the reconciliation output.
- [ ] D-36  Verify a user-visible sample by hand or with the reporter.
      Evidence hint: the sample confirmation.
- [ ] D-37  Re-sync downstream copies and warehouses.
      Evidence hint: the re-sync job results.
- [ ] D-38  Invalidate or refresh caches that hold bad values.
      Evidence hint: the invalidation action.
- [ ] D-39  Re-run reports and state the deltas the correction caused.
      Evidence hint: the before-and-after report diff.
- [ ] D-40  Verify the invariant holds under new writes, not just old rows.
      Evidence hint: the fresh-write probe.
- [ ] D-41  Obtain data-owner acceptance in writing.
      Evidence hint: the acceptance note.

### 9.5 Prevention

- [ ] D-42  Add the durable constraint that makes this corruption
      unrepresentable.*
      Evidence hint: the constraint DDL.
- [ ] D-43  Validate at the write boundary: schema, format, offset, range,
      checksum.
      Evidence hint: the validation code.
- [ ] D-44  Apply the idempotency policy: durable effects guarded by
      durable constraints; caches accelerate, never decide.
      Evidence hint: the policy line and the changed code.
- [ ] D-45  Schedule a reconciliation job that would have caught this.
      Evidence hint: the job config and its first run.
- [ ] D-46  Alert on invariant violations rather than waiting for reports.
      Evidence hint: the alert definition.
- [ ] D-47  Review the write paths that share the flawed pattern.
      Evidence hint: the review findings.
- [ ] D-48  Update the schema contract so the bad shape is rejected at
      ingest.
      Evidence hint: the contract diff.
- [ ] D-49  Write the runbook entry for the next corruption of this class.
      Evidence hint: the runbook diff.
- [ ] D-50  Link the regression test that pins the repair behavior.
      Evidence hint: the test link.
- [ ] D-51  Record the corruption in the case library or postmortem with
      the enumeration query, for pattern reuse.
      Evidence hint: the document link.
- [ ] D-52  Set the review cadence for the repaired table until two clean
      cycles pass.
      Evidence hint: the cadence note.

### 9.6 Exit criteria

- Enumeration returns zero, reconciliation is clean, and acceptance is
  recorded.
- The audit trail covers every repaired row, and the dry-run diff is
  archived.
- The durable constraint and its regression test exist.
- Every `F` has a note; the asterisked items and D-32 block exit.

### 9.7 Common false passes

- Repairing before scoping: the repair becomes another corruption event
  with no enumeration to verify against.
- Treating a passing sample as a clean set: sampling validates the query,
  never the whole set.
- Restoring from backup without checking it for the same corruption: half
  of bad restores re-import the bug.
- Declaring done when the primary store is fixed: stale caches and
  downstream copies are where users meet the bug next.

### 9.8 Cross-references

- Rules: R-DBG-41 to R-DBG-50, [debug-rule-catalog.md](../rules/debug-rule-catalog.md).
- Laws: law 8, law 9, law 15, [debugging-laws.md](../laws/debugging-laws.md).
- Recipe: the race-condition playbook's idempotency patterns,
  [playbooks.md](../references/playbooks.md).
- Worked example: Case 11, end to end,
  [rca-case-studies.md](../examples/rca-case-studies.md).

## 10. Post-incident checklist

Purpose: convert the session into durable change. The incident is over when
the record is complete, the monitoring gap is closed, the alerting is
tested, and the follow-through items have owners and dates. Anything less
and the same bug will be rediscovered, with the same cost, by someone with
no access to this session.

Run this sheet: once, within the review window the incident policy sets,
typically five working days. Total 52 items.

### 10.1 Documentation

- [ ] P-01  Write the timeline in UTC with minute precision, from first
      signal to closure.*
      Evidence hint: the timeline table in the postmortem.
- [ ] P-02  Quantify impact: users, requests, records, money, duration.
      Evidence hint: the impact block with its sources.
- [ ] P-03  Separate root cause, trigger, and contributing conditions, each
      one line.*
      Evidence hint: the three-layer section.
- [ ] P-04  Link the evidence store: logs, metrics, traces, snapshots,
      reproduction contract.
      Evidence hint: the artifact links.
- [ ] P-05  Record detection: who or what detected it, and how long it took
      from onset.
      Evidence hint: the detection line with both timestamps.
- [ ] P-06  Record mitigation and resolution as separate events with their
      times.
      Evidence hint: the two milestones.
- [ ] P-07  Log the key decisions with their reasons, including the ones
      that turned out wrong.
      Evidence hint: the decision log.
- [ ] P-08  Archive customer and internal communications sent during the
      incident.
      Evidence hint: the comms archive.
- [ ] P-09  State how the bug escaped: which gate should have caught it and
      why it did not.*
      Evidence hint: the escape line.
- [ ] P-10  List what went well, honestly, including luck, labeled as luck.
      Evidence hint: the went-well list.
- [ ] P-11  Run the blameless review; correct people, not people's names,
      into the record.
      Evidence hint: the review notes.
- [ ] P-12  Publish the postmortem to the searchable archive with the
      standard tags.
      Evidence hint: the archive link.

### 10.2 Monitoring gap

- [ ] P-13  Answer how the failure was detected: signal, human report, or
      chance.*
      Evidence hint: the detection classification.
- [ ] P-14  Name the metric that should have detected it earlier.
      Evidence hint: the metric name and the would-have-fired timestamp.
- [ ] P-15  Add the missing metric if it does not exist, with a panel.*
      Evidence hint: the metric and panel links.
- [ ] P-16  Compare time-to-detect against the target, and state the gap.
      Evidence hint: the gap line.
- [ ] P-17  Compare time-to-mitigate against the target, and state the gap.
      Evidence hint: the gap line.
- [ ] P-18  Check the observability the responder had access to; missing
      debug endpoints are monitoring gaps too.
      Evidence hint: the access notes.
- [ ] P-19  Add the runbook section the responder needed and did not have.
      Evidence hint: the runbook diff.
- [ ] P-20  Verify the fix is observable: a metric or log line that moves
      when the mechanism regresses.
      Evidence hint: the observability diff.
- [ ] P-21  Backfill history for the new metric where the pipeline allows.
      Evidence hint: the backfill note.
- [ ] P-22  Record the monitoring debt found during the incident, with
      owners.
      Evidence hint: the debt list.

### 10.3 Alerting

- [ ] P-23  Define the alert threshold from the reproduction contract's
      numbers, not from vibes.*
      Evidence hint: the threshold and its derivation.
- [ ] P-24  Test the alert by firing it in staging.*
      Evidence hint: the test-fire record.
- [ ] P-25  Route the alert to the owning team with an escalation path.
      Evidence hint: the routing config.
- [ ] P-26  Check the alert would have fired for this incident's data.
      Evidence hint: the replay result.
- [ ] P-27  Deduplicate and group so one incident makes one page, not
      forty.
      Evidence hint: the grouping config.
- [ ] P-28  Map severity to response: which alerts page, which ticket.
      Evidence hint: the severity mapping.
- [ ] P-29  Balance alert additions with removals so alert fatigue does not
      grow.
      Evidence hint: the removal list.
- [ ] P-30  Add synthetic checks where user reports were the detector.
      Evidence hint: the check config.
- [ ] P-31  Review the alerts fired in the last month; mute the ones that
      never mattered.
      Evidence hint: the review note.
- [ ] P-32  Attach the runbook link to every new alert.
      Evidence hint: the links.

### 10.4 Follow-through

- [ ] P-33  Merge the regression test; a filed-not-merged test is a wish.*
      Evidence hint: the merged PR link.
- [ ] P-34  Ship every prevention item with its enforcement mechanism, or
      rescope it honestly.
      Evidence hint: the action-item table with owners and dates.
- [ ] P-35  Archive the reproduction contract with the incident record.*
      Evidence hint: the archive link.
- [ ] P-36  Follow up on capacity or budget items the incident exposed.
      Evidence hint: the ticket links.
- [ ] P-37  Escalate dependency issues to their owners with the incident as
      evidence.
      Evidence hint: the escalation links.
- [ ] P-38  Share the lesson where the affected teams read it.
      Evidence hint: the post link.
- [ ] P-39  Feed new items back into these checklists and the rule catalog.
      Evidence hint: the file diffs.
- [ ] P-40  Add the case to the failure case library or link the RCA case
      study.
      Evidence hint: the library entry.
- [ ] P-41  Verify action items from previous, similar incidents were not
      skipped.
      Evidence hint: the comparison note.
- [ ] P-42  Close the incident channel with a summary and the postmortem
      link.
      Evidence hint: the closing message.
- [ ] P-43  Schedule the review-of-the-review: did the process help, what
      to change once.
      Evidence hint: the scheduled item.
- [ ] P-44  Confirm the fix survived its first full symptom cycle before
      closing.*
      Evidence hint: the cycle-elapsed check.
- [ ] P-45  Re-run the triage sheet's impact lines against final numbers.
      Evidence hint: the corrected impact block.
- [ ] P-46  Update the severity matrix or runbook where the incident showed
      they were wrong.
      Evidence hint: the doc diff.
- [ ] P-47  Mark the incident's tags and severity in the archive for trend
      analysis.
      Evidence hint: the tags.
- [ ] P-48  Close only when every `F` on this sheet has an owner and a
      date, or an explicit accepted risk.*
      Evidence hint: the closure note.

### 10.5 Exit criteria

- Postmortem published with timeline, impact, three-layer cause, and
  evidence links.
- Monitoring and alerting items shipped and test-fired.
- Every action item has an owner and a date, and the accepted risks are
  written down.
- Every `F` has a note; the asterisked items and P-48 block closure.

### 10.6 Common false passes

- Writing action items without enforcement mechanisms: "be more careful" is
  not a plan, and the next postmortem will say the same words.
- Closing while the fix has not survived one symptom cycle: intermittent
  mechanisms outlive the ticket.
- Blaming a name in the timeline: the record becomes unusable, and the next
  person hides their mistake instead of reporting it.
- Treating the postmortem as the end: P-38 and P-39 are the part that
  compounds; skipping them is why libraries stay empty.

### 10.7 Cross-references

- Rules: R-DBG-51 to R-DBG-60, [debug-rule-catalog.md](../rules/debug-rule-catalog.md).
- Laws: law 15 and law 9, [debugging-laws.md](../laws/debugging-laws.md).
- Sibling skill: the incident response and postmortem workflow in the
  collestor-ship skill, per the references of
  [the skill entry point](../../collestro-debug/SKILL.md).
- Worked examples: the prevention and faster sections of
  [rca-case-studies.md](../examples/rca-case-studies.md).

## 11. Mapping and the one-page session card

### 11.1 Sheet-to-band mapping

Each sheet corresponds to a band of the rule catalog and a cluster of laws.
Load one band at a time during a session; the mapping is the reading order,
not the execution order.

| Sheet | Rules band | Laws | Gates |
| --- | --- | --- | --- |
| Triage (section 2) | R-DBG-01 to R-DBG-05 | Law 1, law 4 | Fix waits for the contract |
| Reproduction (section 3) | R-DBG-01 to R-DBG-10 | Law 1, law 7 | Everything waits for it |
| Evidence (section 4) | R-DBG-11 to R-DBG-20 | Law 2, law 14 | Hypotheses wait for a first pass |
| Hypothesis (section 5) | R-DBG-21 to R-DBG-40 | Law 3, law 5, law 10, law 13 | One variable per run |
| Fix (section 6) | R-DBG-41 to R-DBG-50 | Law 8, law 11, law 15 | Red-green proof gates merge |
| Regression (section 7) | R-DBG-51 to R-DBG-60 | Law 9, law 11 | Closure waits for the test |
| Intermittent (section 8) | R-DBG-01 to R-DBG-10, R-DBG-31 to R-DBG-40 | Law 1, law 7, law 13 | Rate with denominator required |
| Data corruption (section 9) | R-DBG-41 to R-DBG-50 | Law 8, law 9, law 15 | Containment gates diagnosis |
| Post-incident (section 10) | R-DBG-51 to R-DBG-60 | Law 9, law 15 | Closure gates the archive |

### 11.2 Which sheet when

- Every session starts with triage and runs at least reproduction and
  evidence; that is the floor, not a ceremony.
- Add hypothesis and fix when the cause is not visible in the first evidence
  pass, which is most sessions that justify the skill at all.
- Add regression for every fix, without exception; if the answer is "the
  test already exists", the regression sheet verifies that claim in five
  items.
- Add intermittent the moment a rate below 100 percent appears, even if the
  session later finds determinism; the measured-rate habit pays for itself.
- Add data corruption the instant triage marks data at risk; containment
  runs before diagnosis or the diagnosis happens on moving ground.
- Post-incident runs once, within the policy window, and pulls marks from
  every sheet used.
- If a sheet produces mostly `N/A`, switch sheets and record the switch; the
  mapping table above is the menu.

### 11.3 The one-page session card

Print or paste this card as the session spine; it compresses the nine sheets
into the moves that matter, in order.

```text
SESSION CARD
1. TRIAGE      class | severity | impact line | owner | repro status
2. CONTRACT    steps + expected failure output + environment + rate
3. EVIDENCE    window aligned | logs counted | metrics per dimension
               traces paired | DB state | network | recent diffs
4. HYPOTHESES  >= 3 mechanisms | kill-condition each | ranked, cheapest first
5. EXPERIMENT  one variable | prediction written first | numeric outcome
6. CAUSE       root cause | trigger | contributing conditions  (three lines)
7. FIX         mechanism diff | blast radius | rollback | red-green proof
8. VERIFY      contract re-run in the failing environment | rate = 0
9. REGRESS     test named after the bug | runs in CI | cannot be deleted
10. CLOSE      postmortem | monitoring gap closed | alert test-fired
```

The card is a map, not a substitute for the sheets; when a move stalls,
open the corresponding sheet and work its items with marks.

### 11.4 Session log template

A session log that fits the sheets; paste once per session and keep it
current, because the log is what a handoff reader sees.

```text
# Debug session log

ticket:      <id>        owner: <name>     sheet: triage/evidence/...
started:     <UTC time>  status: reproduced | intermittent | unreproduced

## Reproduction contract (before any change)
steps:       <numbered steps>
expected:    <the failure, observably>
env:         <environment, versions, seed or window>
rate:        <k/n attempts>

## Evidence (link each artifact, one line each)
logs:        <query + count>
metrics:     <panel + dimension>
traces:      <trace id>
db state:    <plan/counts>
network:     <HAR/preflight>
recent diffs:<tag..tag list>

## Hypotheses
| # | mechanism | kill-condition | cost | status |
| --- | --- | --- | --- | --- |
| H1 | <mechanism> | <observation that kills it> | <free/minutes/hours> | open |
| H2 | ... | ... | ... | ... |

## Experiments (one variable per row)
| when | variable | old -> new | predicted | observed | verdict |
| --- | --- | --- | --- | --- | --- |

## Cause (three lines)
root cause:  <mechanism>
trigger:     <event that fired it>
contributing:<conditions that made it likely or loud>

## Fix and proof
fix:         <diff link>
regression:  <test name, red run link, green run link>
verified in: <environment + rate after fix>

## Handoff or closure
next:        <what remains, with owners>
archive:     <artifact links>
```

## 12. A completed mini-session, marked

This section shows the marking style in situ, compressed from Case 06 in
[rca-case-studies.md](../examples/rca-case-studies.md), where one API call
in three hundred returned 502 from the edge. Read it next to that case; the
case gives the narrative, this shows what the worksheets looked like.

### 12.1 Triage marks, excerpt

```text
- [P] T-04  Failure coincides with a hardening PR that moved server timeouts.
      Evidence hint: deploy log line 2025-01-15T10:02Z, PR #5120.
- [P] T-10  Severity matrix row applied.
      Evidence hint: P2 chosen; 0.3 percent of calls, no data risk.
- [P] T-18  Reported steps and expected failure output recorded.
      Evidence hint: contract block below.
- [F] T-20  Reproduction status: intermittent.
      Note: staging rate unknown until R-items run; owner assigned.
- [P] T-26  Mitigation before diagnosis: retry-once at edge, flagged.
```

### 12.2 Reproduction marks, excerpt

```text
- [P] R-07  Time window pinned: failures cluster 30-60 s after idle.
      Evidence hint: gap histogram, 75 percent of 502s in that window.
- [P] R-16  Staging dataset survives reruns.
      Evidence hint: 180 k requests scripted, rerunnable.
- [F] R-24  Clock factors checked.
      Note: NTP drift ruled out later by experiment, not at triage time;
      mark corrected to [P] in the final sheet.
- [P] R-35  Contract recorded before changes.
      Evidence hint: proxy idle above server idle reproduces in staging.
- [N/A] R-30  Container parity.
      Reason: no container boundary between edge and upstream in this stack.
```

### 12.3 Hypothesis and experiment marks, excerpt

```text
| # | mechanism                          | kill-condition            | status |
| --- | --- | --- | --- |
| H1 | reuse of server-closed connections | gap histogram flat        | confirmed |
| H2 | burst rejection                    | rate independent of load  | killed |
| H3 | oversized headers                  | endpoint spread absent    | killed |
| H4 | health-check flapping              | pool log clean            | killed |

- [P] H-15  Experiment separates H1 from H2-H4: gap histogram.
      Evidence hint: predictions written before computing the histogram.
- [P] H-23  One variable per run: staging matrix moved one timeout at a time.
      Evidence hint: three-row matrix in Case 06, section 7.4.
- [P] H-37  Survivor falsification check: keepalive-off run cleared it.
```

### 12.4 Fix and closure marks, excerpt

```text
- [P] X-02  Trigger (timeout PR) separated from cause (budget inversion).
      Evidence hint: PR line in the diff discussion.
- [P] X-16  Rollback: revert two config keys, rehearsed in staging.
- [P] X-24  Red-green proof: soak red on old budgets, green on new.
- [P] X-28  Prod metric watched for one full idle-cycle week.
- [P] G-17  Regression soak wired to CI for timeout-touching PRs.
- [P] P-15  New metric: nginx signature counter with per-signature alert.
- [P] P-24  Alert test-fired in staging; page received.
- [P] P-44  Fix survived one full symptom cycle before closure.
```

### 12.5 What the marks prove

- The sheet is the record: a reviewer can audit the session from the marks
  alone, because every mark points at an artifact.
- The `F` marks stayed visible instead of being silently converted; the
  corrected mark carries its note, per the marking rule.
- The single honest `N/A` names a structural absence, not skipped work,
  which is what keeps `N/A` trustworthy for the next reader.

### 11.5 Adapting the sheets per stack

The items are written stack-neutral on purpose. When a sheet runs against a
specific stack, some items become honest `N/A` and others gain weight. The
table names the shift per common stack; a team can copy its row into the
project README as local guidance.

| Stack | Common honest N/A | Items that gain weight | Typical local additions |
| --- | --- | --- | --- |
| SPA frontend | DB state block; container parity | Locale, timezone, hydration, and network items | Browser matrix; bundle and build-id checks |
| Backend API | Device and ABI items; hydration | Logs, metrics, traces, and blast-radius items | Per-route smoke; contract tests |
| Mobile apps | Proxy chain items | ABI, OS version, RAM class, device matrix | Tombstone and vitals triage; store rollout gates |
| Data pipelines | Browser and network items | Data-corruption sheet in full; schema contracts | Enumeration queries; reconciliation jobs |
| Serverless | Instance-skew items | Cold-start, timeout, and quota items | Concurrency limits; region parity |
| Batch jobs | User-visible latency items | Time factors, idempotency, redelivery | Job-window overlap checks |
| Test suites | Production impact items | Ordering, seeds, pollution, quarantine | Seed pinning; flake statistics |
| Embedded or native | Warehouse and pipeline items | Pointer-width, memory, and toolchain items | Tombstone discipline; ABI matrices |

Two cautions when adapting: do not delete items locally; mark them `N/A`
with the stack reason, so a stack change re-opens them automatically. And do
not add items without an evidence hint; an unhinted item is a slogan, and
slogans do not survive a shift change.

### 11.6 Auditing the marks

Marks are gameable, and a gamed sheet is worse than no sheet, because it
converts skipped work into a record of diligence. The audit below is cheap
and catches the common fakes.

Fakes and their tells:

- The all-pass sheet: no `F` and no `N/A` on a session that took real time.
  Real sessions produce failed experiments, honest gaps, and structural
  absences; a spotless sheet from a hard bug is a draft, not a record.
- The evidence-free pass: `[P]` marks whose evidence hints point at nothing.
  Every `P` must name a query, a log line, a graph, a run, or a path.
- The post-hoc prediction: predictions timestamped after the experiment.
  The session log's ordering is the tell.
- The decorative `N/A`: a third or more of a sheet marked `N/A` without
  one-line reasons, or reasons that read like skipped work.
- The zombie `P`: marks copied from a previous session's sheet. Item IDs
  plus artifact links make copying visible.

The audit itself:

1. Pick one completed sheet per team per month at random.
2. Check three `P` marks for their named artifacts; missing artifacts
   convert the marks to `F` in the audit record.
3. Check every `N/A` reason against the three tests in section 1.2.
4. Feed systematic misses back as amended items through the maintenance
   rule in section 11.7, not as scolding in a channel.

### 11.7 Maintaining these sheets

The sheets are versioned with the skill and change only through evidence.

- New items enter through the post-incident sheet's P-39: an incident that
  exposes a missing check proposes the item, its evidence hint, and the
  sheet it belongs to, with the incident linked.
- An item is retired only when two consecutive audits find it both
  unmarkable and unmissable for every stack the team runs; retirement is
  recorded with its reasons, not done silently.
- Item IDs are permanent; renumbering breaks cross-references from tickets,
  postmortems, and the rule catalog, so additions take the next free number
  and retirements leave the number unused.
- The mapping table in section 11.1 updates whenever the rule catalog gains
  or reorganizes bands.
- Wording follows the skill's standards: no emojis, no placeholders, and
  every hint names an artifact that can actually exist.
- The sheets are reviewed alongside the laws and rules whenever those
  files change, so the three layers stay aligned instead of drifting.
- Each change gets a one-line note in the file's history through the same
  commit as the change itself; reviewers see wording and motive together.

The intended outcome of this file is narrow: a session that marks its
sheets honestly ends with a reproduction contract, a ranked hypothesis
table, a red-green proof, and an archive. When those four artifacts exist,
the sheets have done their job, and the next engineer starts from the
trigger instead of from the tickets.

## 13. Quick paths by symptom class

These paths are entry orders, not substitutes for the sheets. Each names the
items that pay off first for a recurring symptom shape, in the order they
should be marked; the full sheet still runs, and the linked case study shows
the path executed at full depth.

### 13.1 The suite is flaky: fails in CI, passes locally

- T-05, T-18: classify as flake and record the contract before re-running.
- R-31: randomize order and pin the seed; the seed is the handle for
  everything that follows.
- E-04: count the failure signatures; two signatures mean two mechanisms.
- I-25: run the suspect pair in isolation; order sensitivity is pollution.
- H-15: distinguish pollution from timing before touching the test.
- X-24, G-11: prove red-green and pin the seed in the detector job.
- Worked reference: Case 01, recipe P1.

### 13.2 The service slowly eats memory

- T-14, T-20: mark the OOM cycle and the rate so the clock is explicit.
- I-08: correlate failures with instance age; leaks are uptime-shaped.
- E-09, E-04: pull the RSS and heap panels; count warning signatures that
  everyone filters as noise.
- R-26: budget the soak; short runs hide slow leaks by construction.
- H-15: separate fragmentation, caches, listeners, and native growth with
  one diagnostic endpoint.
- X-05, G-12: fix the registration lifecycle and bound growth in a soak
  test.
- Worked reference: Case 02, recipe P2.

### 13.3 State goes wrong under concurrency

- T-18, R-28: record the contract, then force the interleaving instead of
  waiting for luck.
- E-17, E-22: capture a full trace and pair it with logs by id.
- I-27, I-29, I-31: gates, ordering assumptions, and the single-thread
  probe that makes a race signature visible.
- H-15: verify the experiment separates race from clock and config.
- X-05, G-10: make the illegal state unrepresentable and replay the exact
  interleaving in CI.
- Worked reference: Case 03, recipe P3.

### 13.4 Latency regressed after a release

- T-04, E-39: bind the regression to the release boundary and list the
  commits.
- E-19, E-20: count spans per request; the N+1 signature hides in averages.
- E-26, E-30: capture plans and the top statements by calls before changing
  anything.
- R-11: demand production-shaped data; small datasets lie in both
  directions.
- H-15: separate plan regressions from query-shape fan-out with one look at
  the span list.
- X-25, G-13: re-run the contract at scale and assert the query count.
- Worked reference: Case 04, recipe P4.

### 13.5 Works locally, fails in production

- R-03, R-04: fill the environment matrix and diff the configuration; the
  answer is usually one differing variable.
- I-26: split outcomes per instance; fleet skew hides in averages.
- E-04, E-10: count signatures per dimension before reading any single
  trace.
- H-06: name the exact setting that would differ, then test that name.
- X-02: separate the trigger, often a rotation or deploy, from the cause,
  often a boot-time assumption.
- Worked reference: Case 05.

### 13.6 Rare 5xx behind a proxy

- I-03: histogram failures by idle gap before chasing load.
- I-09: plot rate against load; load-independence is a finding, not a
  dead end.
- E-38, E-34: collect connection-lifecycle evidence and the proxy chain
  with its timeout budgets.
- R-23: probe the timing boundaries where reuse and closure overlap.
- H-15: four mechanisms, four histograms; compute the histogram that
  already has data.
- X-16: align budgets and rehearse the rollback of both layers.
- Worked reference: Case 06.

### 13.7 Numbers on a dashboard look wrong

- D-10: state the invariant the numbers violate before debating causes.
- D-13, D-14: write the enumeration query; totals that sum correctly with a
  shifted mix are redistribution, not loss.
- I-01, I-06: test time-of-day and boundary factors; calendars are suspects
  in every metrics bug.
- R-07: pin the window and rerun on raw rows, bypassing the dashboard.
- H-15: separate client-vs-server time from dashboard timezone with a
  per-region delta.
- D-42: add the schema contract so the bad shape cannot return.
- Worked reference: Case 07.

### 13.8 Crash only on some devices

- E-10, I-19: slice crashes by ABI, OS version, and RAM class before device
  model.
- E-45: preserve tombstones and core evidence before retention eats them.
- H-15: register dumps against fault addresses decide memory-corruption
  classes without a rebuild.
- R-03: run the device matrix from the reproduction sheet, not from tickets.
- G-14: wire the passing matrix into CI so the class is covered forever.
- Worked reference: Case 08.

### 13.9 Blank page or console errors after an SSR deploy

- R-03: run the locale by timezone matrix; environment parity items decide
  this class fast.
- E-32: capture server HTML and client DOM for the same node.
- E-04: count hydration signatures per locale; clustering is the map.
- H-15: separate ambient formatting from nondeterministic render and
  nesting issues in one matrix run.
- X-25, G-17: re-run the contract per locale and wire the matrix into CI.
- Worked reference: Case 09.

### 13.10 Browser blocks requests only in production

- E-32, E-33: capture the preflight and full headers in both environments;
  the status code of the bare preflight decides most of the sheet.
- R-04: diff the rendered gateway chain across environments.
- I-17: fill the environment matrix with per-environment outcomes; "works
  locally" often means "same origin locally".
- H-15: separate header stripping, allowlists, chain order, and credentials
  conflicts with one curl each.
- G-21: add the per-route preflight smoke so the deploy gates on it.
- Worked reference: Case 10.

### 13.11 Records are wrong or duplicated

- D-01 to D-09: containment first; diagnosis on moving ground double-counts.
- E-31: snapshot the bad rows before any repair.
- D-13, D-15: enumerate exactly, then sample-validate the enumeration.
- I-29: check delivery semantics; redelivery and duplicates live here.
- H-15: separate guard expiry from crash-after-commit by spread timing.
- D-22 to D-41: repair from a source of truth, idempotently, audited.
- D-42, D-50: add the durable constraint and the test that proves it.
- Worked reference: Case 11.


### 13.12 When no path fits

Some sessions start with a symptom that matches none of the eleven shapes.
The path then is the floor, unchanged: triage, reproduction, evidence,
hypotheses. Two rules keep the unmapped session honest.

- Do not stretch the nearest path; a wrong entry order wastes the same hours
  as no order, but with false confidence attached. Mark the sheets as they
  apply and let the kill-conditions, not the pattern, drive the session.
- When the session closes, propose the new shape as a quick path through
  P-39, with the case study or postmortem linked. The eleven paths above
  all entered this file that way, and the twelfth should arrive the same
  route: an incident, a marked sheet, and an editor who was there.


### 13.13 One-page path summary

| Symptom shape | First item to mark | The item that usually decides | Exit artifact |
| --- | --- | --- | --- |
| Flaky suite | R-31 | I-25, isolation pair | Seed-pinned detector job |
| Slow memory growth | I-08 | H-15, one diagnostic endpoint | Bounded soak test |
| Concurrency corruption | R-28 | I-31, single-thread probe | Forced-interleave replay |
| Latency after release | E-39 | E-19, spans per request | Query-count budget |
| Local-pass prod-fail | R-04 | I-26, per-instance split | Config diff plus skew proof |
| Rare 5xx at the edge | I-03 | I-09, rate versus load | Aligned timeout budgets |
| Dashboard numbers wrong | D-10 | D-13, enumeration query | Schema contract on ingest |
| Device-class crash | I-19 | H-15, registers versus fault | ABI matrix in CI |
| SSR blank pages | R-03 | E-32, HTML versus DOM | Locale-timezone matrix |
| CORS in production only | E-32 | R-04, rendered chain diff | Per-route preflight smoke |
| Duplicate or wrong records | D-01 | D-13, enumeration plus sample | Durable constraint and test |


A last note on using this table: it compresses eleven investigations into
eleven rows, and compression is where pattern-matching starts. Treat each
row as the fastest way to start marking, not as a shortcut around the
sheets it compresses.

