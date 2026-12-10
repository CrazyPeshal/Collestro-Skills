# Calibration and Consistency

Reviewer calibration is the team-level machinery that keeps severity labels attached to evidence: the causes of drift, a rubric for finding quality, worked exercises, metrics computed from history, the team charter, override rules, and the ladder that resolves disagreement without volume.

## Table of contents

- [1. Introduction: what calibration is](#1-introduction-what-calibration-is)
- [2. Severity drift: same diff, different verdicts](#2-severity-drift-same-diff-different-verdicts)
- [3. The finding-quality rubric: specific, actionable, necessary](#3-the-finding-quality-rubric-specific-actionable-necessary)
- [4. Calibration exercises with answer keys](#4-calibration-exercises-with-answer-keys)
- [5. Consistency metrics computed from review history](#5-consistency-metrics-computed-from-review-history)
- [6. Review charters: the team-level agreement](#6-review-charters-the-team-level-agreement)
- [7. Overriding automation and human reviewers](#7-overriding-automation-and-human-reviewers)
- [8. The disagreement resolution ladder](#8-the-disagreement-resolution-ladder)
- [9. Cross-references to the rest of the skill](#9-cross-references-to-the-rest-of-the-skill)
- [10. Maintenance notes](#10-maintenance-notes)
- [Appendix A. The one-page calibration checklist](#appendix-a-the-one-page-calibration-checklist)
- [Appendix B. Glossary](#appendix-b-glossary)
- [Appendix C. The extended example set: Q-7 through Q-10](#appendix-c-the-extended-example-set-q-7-through-q-10)
- [Appendix D. The first-quarter rollout plan](#appendix-d-the-first-quarter-rollout-plan)
- [Appendix E. Metric computation walkthroughs](#appendix-e-metric-computation-walkthroughs)
- [Appendix F. Facilitator session scripts](#appendix-f-facilitator-session-scripts)
- [Appendix G. The drift tell gallery](#appendix-g-the-drift-tell-gallery)
- [Appendix H. The numbers, on one page](#appendix-h-the-numbers-on-one-page)

## 1. Introduction: what calibration is

Calibration is the agreement between a verdict and the evidence behind it. Consistency is the agreement between reviewers -- across people, across months, across moods. A review system can have perfect rules and still be uncalibrated: the rule catalog defines what BLOCK means, and nothing in the text of the rules stops four competent reviewers from applying four different labels to the same diff on the same afternoon. When that happens, authors learn that the real severity scale is the reviewer, not the catalog, and every downstream artifact -- metrics, escalations, the charter itself -- quietly stops measuring what it claims to measure.

Position in the skill, with the seams stated. The laws (`../laws/review-laws.md`) give principles. The rule catalog (`../rules/review-rule-catalog.md`) gives rules and the three severity tests. The workflows (`../workflows/review-workflows.md`) give order. The FAQ (`../faq/review-faq.md`) gives answers, and the findings library (`../examples/review-findings-library.md`) gives complete worked findings, while the communication library (`../templates/review-communication-library.md`) gives phrasing. This file operates one layer above all of those: it is about the distribution of verdicts across a team, not about any single verdict. Nothing here redefines severities or restates rules; it assumes both and asks how a team keeps its use of them uniform.

Who this file is for. Leads and senior reviewers auditing their own verdict patterns; engineering managers who need to see drift before it becomes culture; and new reviewers, for whom sections 3 and 4 are onboarding material -- the rubric is how to write a finding, and the exercises are how a team aligns without an argument.

How to read it. Sections 2 and 3 are the diagnostic layer: why verdicts diverge and what a quality finding is. Sections 4 and 5 are the measurement layer: exercises that surface disagreement cheaply and metrics that track agreement over time. Sections 6 through 8 are the agreement layer: the charter that fixes team-local rules, the override discipline, and the ladder that moves disputes without volume. Appendix A compresses the whole file into one page.

What the file provides:

- Section 2: the seven causes of severity drift, a worked example, and a blind re-review protocol.
- Section 3: a three-dimension rubric for finding quality, with six scored examples.
- Section 4: three worked calibration exercises with answer keys and facilitation notes.
- Section 5: five consistency metrics with formulas and the procedure for computing them from history.
- Section 6: the review charter template and a filled example.
- Section 7: the rules for overriding automation and human reviewers, with decision tables.
- Section 8: the disagreement resolution ladder, with a worked climb.

One honesty note before the machinery. Every metric in section 5 is computed from records that humans write under time pressure, and every exercise in section 4 is a conversation, not an exam. The goal of this file is a team that argues about evidence -- loudly, often, and cheaply -- not a team that agrees because disagreement became expensive.

## 2. Severity drift: same diff, different verdicts

### 2.1 The phenomenon

Show the same sixty-line diff to four competent reviewers and you can collect four different outcomes: BLOCK, WARN, approve-with-comments, and a NOTE about naming. None of the four is careless. Each applied a private severity test assembled from their last six months of incidents, teams, and threads -- and the label they produced is accurate for their private test and unreadable to everyone else. Drift is the failure mode of unmanaged severity: the label stops carrying information across reviewers, which is the only direction it needs to carry information.

Why drift matters more than individual error:

- Authors learn the real rule. If the same defect draws a BLOCK from one reviewer and a shrug from another, the lesson learned is "severity is roulette" -- and the rational response is to wait for a friendly reviewer rather than fix the defect.
- Escalations become arbitrary. When severity cannot be defended from the diff, escalations read as politics, and the maintainer's tiebreaks stop setting precedent.
- Metrics decay. Every consistency metric in section 5 is computed from labels; if labels are noise, the metrics are noise with decimals.
- The charter becomes theater. A team can ratify the most rigorous severity definitions on paper and drift within a month, because paper definitions do not survive contact with fatigue, recency, and audience effects.
- Trust concentrates in people, not process. Uncalibrated teams route reviews to "tough" or "safe" reviewers by reputation, which is how review becomes a relationship instead of a system.

### 2.2 Seven causes of drift

Each cause below has a mechanism (why it happens), a tell (how you can see it in your own threads), a counter (the intervention that specifically answers it), and a miniature thread moment showing the cause in action.

**Cause 1: Rubric substitution.**
Mechanism: under load, reviewers substitute an easier judgment -- how bad does this feel -- for the specified one: which catalog test fails. Feeling-based severity is sensitive to mood, the freshness of bad memories, and how much sleep the reviewer got; it produces confident labels with no defense.
Tell: severity justifications that read as adjectives -- "pretty bad", "not great", "this worries me" -- instead of tests.
Counter: the name-the-test rule. Before posting a BLOCK or WARN, the reviewer names which catalog test failed (merge, signature, action). If the test cannot be named, the label does not exist yet.
In miniature: "BLOCK, this feels risky" -- versus -- "BLOCK by the merge test: the flag defaults on, so tonight's merge starts the purge."

**Cause 2: Context asymmetry.**
Mechanism: the reviewer knows something the thread does not show -- the incident history, the tenant data, the org commitment -- and the verdict is correct for their context and unrepeatable for everyone else. The label is right and the review is still broken, because severity that cannot be re-derived cannot be trusted.
Tell: verdicts that change when the same finding is re-posted with context added; findings whose severity nobody else can reconstruct from the thread.
Counter: findings must carry their evidence. Context that justifies severity belongs in the thread, not in the reviewer's head; the communication library entries P-01 and P-02 are the phrasing side of this counter.
In miniature: "BLOCK, we have been bitten by this before" -- versus -- "BLOCK by the signature test: matches INC-152's mass-delete pattern, link in thread."

**Cause 3: Recency bias.**
Mechanism: last week's outage raises every severity this week; a quiet month lowers them. Availability does the work that the severity tests should do, and the whole team's labels oscillate with the incident calendar.
Tell: a severity mix that correlates with recent incidents -- BLOCK share spikes for two weeks after every incident and decays afterward. Section 5's severity-mix metric makes this visible.
Counter: severity tests are written against the diff, not the calendar. The blind re-review protocol in section 2.4 catches the oscillation, and naming the reflex out loud -- "this is the INC-221 reflex, and this diff is not that class" -- defuses it without suppressing real pattern matches.
In miniature: after the retry-storm incident, three separate diffs get BLOCK for plain `time.sleep(30)` loops that are off the hot path.

**Cause 4: Anchoring.**
Mechanism: the first verdict on a thread becomes the anchor; later reviewers adjust from it instead of judging independently. This is why second reviewers agree with first reviewers so often that the second pass adds almost no information on unmanaged teams.
Tell: second reviewers who never disagree, except when reviewing in the opposite order; threads where the first comment's label is never revisited even as facts arrive.
Counter: the silent first pass. In calibration exercises and in high-stakes reviews, each reviewer writes their verdict before reading anyone else's. Where the workflow allows, second reviewers are asked for their verdict before being shown the first.
In miniature: "I agree with the BLOCK above" -- six words that feel like review and contain none.

**Cause 5: Relational severity.**
Mechanism: reviewers are softer on mentees, friends, and their own team, and harsher on rival teams and unfamiliar code. Both directions are drift: leniency ships defects, and the unfamiliarity penalty taxes exactly the authors who most need honest review.
Tell: the same defect class drawing different labels by author -- visible in the per-author cross-tab of the severity-mix metric.
Counter: blind calibration rounds with author names stripped, plus the charter's clause that severity follows the diff. Reviewers who notice themselves grading the person re-read Law 4: the author is not the code.
In miniature: the swallowed exception is a NOTE when the mentee wrote it and a BLOCK when the other team did.

**Cause 6: Load and fatigue.**
Mechanism: attention collapses at the end of a long session or a long week, and collapsed attention drifts to one of two extremes: the rubber stamp (everything approved, nothing read) or the hair trigger (everything blocked, because blocking is faster than helping). Large queues amplify both.
Tell: verdict distributions clustered by hour and day -- Friday-evening approvals, end-of-day BLOCK storms, and the correlation between latency spikes and severity extremes.
Counter: timeboxing and handover, per the workflows file (section 11): a review that cannot be finished with attention is handed over rather than rushed. Reviewers who must push through anyway audit their own last ten comments before sending.
In miniature: the 18:47 approval whose coverage statement is "LGTM" -- and the 18:52 BLOCK on a variable name.

**Cause 7: Audience effects.**
Mechanism: threads with leadership watching inflate severity -- performing rigor -- and private channels inflate leniency, because there is no record to defend. The verdict becomes a function of who is reading instead of what the diff does.
Tell: verdicts that change when the thread is CC'd to a director; findings moved to DMs where they cannot be re-derived.
Counter: severity is decided in the thread of record, always. The charter states it as a clause: no severity changes by channel. Findings may be drafted privately; labels are decided where the diff lives.
In miniature: the WARN that became a BLOCK the morning a staff engineer subscribed to the thread.

### 2.3 A worked drift example

The diff below is small enough that every reviewer read all of it. It is a background sync job -- internal tool, low traffic, no destructive writes, no auth surface. Run your own verdict before reading the four.

```text
+async def sync_projects(cursor=None):
+    while True:
+        page = fetch_page(cursor)
+        if not page.items:
+            break
+        for item in page.items:
+            try:
+                upsert(item)
+            except IntegrationError:
+                log.warning("upsert failed for %s", item.id)
+        cursor = page.next_cursor
+        time.sleep(30)
```

Four reviewers, four verdicts:

Reviewer A: "BLOCK -- infinite retry with no cap and no backoff; this loop will hammer the API forever when the integration is down, and pinned sync workers are how we lost the pool in last week's outage. Must cap and back off before merge."

Reviewer B: "WARN -- add a cap and surface the swallowed IntegrationError: as written, a persistent failure is invisible outside the logs. Not merge-blocking; the blast radius is log volume on an internal sync."

Reviewer C: "NOTE, minor -- the swallow-then-log pattern is fine for a sync loop; maybe add a failure counter so dashboards can see it. Naming is clear, structure is fine."

Reviewer D: "Approved with comments -- works as intended, and the integration flakiness is a known issue the API team owns. Nothing blocking here."

Deconstruction, cause by cause:

- Reviewer A: recency bias (cause 3). Last week's worker-pool outage is doing the labeling. The mechanism A names is real, but this loop is a single background sync with sleep(30) between pages -- not the hot-path retry storm of the outage. The correct label for "loop runs forever while the integration is down" on an internal, low-traffic job is WARN, not BLOCK. The merge test asks whether merging tonight starts a user-visible failure; log volume and a stuck sync are degradation, not the outage signature.
- Reviewer B: calibrated. B walked the tests: the swallowed exception is the signature of INC-169 (silent integration rot), which is the signature test, and the cap is a real but bounded cost. WARN with two named changes is what the tests produce.
- Reviewer C: relational softening plus rubric substitution (causes 5 and 1). C wrote the original module, so the pattern reads as familiar rather than wrong -- and the justification is aesthetic ("fine", "clear", "fine") with no test named. The signature test still applies: a swallowed IntegrationError that ends a sync with no signal is exactly the INC-169 class. NOTE understates it.
- Reviewer D: no review (cause 6 and the coverage lie). "Works as intended" is a description-echo, not a verdict; nothing in the comment shows evidence of reading the diff. D's approval would have shipped the blind spot that B caught.

The verdict the tests produce, walked explicitly:

1. Merge test: does merging tonight cause a user-visible failure? No -- an internal sync degrades, nothing user-facing breaks. BLOCK fails the merge test.
2. Signature test: does the defect match a past incident class? Yes -- swallowed integration failures are INC-169's signature, and that incident cost three days of undetected sync rot. WARN passes the signature test.
3. Action test: can the author act without asking? Yes -- cap the loop, and re-raise or record the error where dashboards see it. The finding is actionable.

Verdict: WARN, with the cap and the surfaced error as the two changes. The spread from A's BLOCK to D's approval means the label carried no cross-reviewer information at all -- which is the cost of drift in one example.

The drift audit, one line per reviewer: A owed the merge test an honest no; C owed the signature test a yes; D owed the diff a read. B is the reviewer this file is trying to mass-produce.

### 2.4 Measuring drift: the blind re-review protocol

Protocol, for a team of any size, once per quarter:

1. Select six to ten diffs from the last quarter's merged history -- mixed types (feature, hotfix, migration, UI), mixed authors, and at least two that carried real findings. Pick them before looking at their threads; do not select diffs to prove a point.
2. Strip author names, reviewer names, and the original verdict. Attach the original PR description, because severity is judged against what the reviewer actually knew.
3. Three reviewers verdict independently, in writing, before seeing anyone else's verdict -- the silent first pass. Each writes the label and names the test that produced it.
4. The facilitator collects verdicts and computes agreement, then runs the discussion session from section 4.1, spending all of it on the diffs where verdicts split.
5. The session ends with one cause hypothesis and one intervention, recorded in the charter's decision log. One, not five: a calibration session that produces five actions produces none.

Computing agreement, worked example. Three reviewers, eight diffs, labels BLOCK/WARN/NOTE:

- Exact agreement (all three identical): five of eight diffs = 62 percent.
- Within one label (BLOCK/WARN adjacent, WARN/NOTE adjacent, BLOCK/NOTE not adjacent): on seven of eight diffs every reviewer sat within one label of the others = 88 percent.

Reading it: the two split diffs are where the session lives. Suppose both splits trace to adjective justifications -- that is cause 1, and the intervention is the name-the-test rule rolled out at the next review. Suppose instead one split is a known-author leniency and the other is a Friday-evening approval -- that is causes 5 and 6, and the interventions are a blind round and a timeboxing reminder. The diagnosis is the deliverable.

The numbers to expect and the numbers to act on: exact agreement at or above 70 percent on merge-gating decisions (BLOCK versus not-BLOCK) is a calibrated team; within-one-label at or above 90 percent is the realistic target for the full scale. Below that, do not score individuals -- diagnose the cause.

On chance-corrected agreement: percent agreement slightly overstates calibration because some agreement happens by chance, and formal statistics correct for that. For a team of three to five reviewers running a quarterly protocol, percent agreement with the targets above is honest and sufficient; add chance correction when the program matures and the sample grows. No metric here should outrun the team's ability to act on it.

### 2.5 Drift decision table

| Signal in your threads | Likely cause | First intervention |
| --- | --- | --- |
| Severity justifications read as adjectives | Cause 1: rubric substitution | Name-the-test rule before posting |
| Verdicts change when the thread is CC'd | Cause 7: audience effects | Thread-of-record clause in the charter |
| Severity mix oscillates with the incident calendar | Cause 3: recency bias | Blind re-review; name the reflex out loud |
| Second reviewers never disagree | Cause 4: anchoring | Silent first pass in exercises and stakes |
| Same defect, different labels by author | Cause 5: relational severity | Blind rounds; severity-follows-the-diff clause |
| Friday-evening approvals cluster | Cause 6: load and fatigue | Timeboxing and handover per workflows section 11 |
| Big PRs draw more BLOCKs | Causes 6 and 1 | Split requests; timebox; rubric before posting |
| Findings nobody can re-derive from the thread | Cause 2: context asymmetry | Evidence-in-thread rule (P-01, P-02 phrasing) |
| Severity inflates near release deadlines | Cause 7 plus cause 3 | Hotfix workflow instead of label inflation |

### 2.6 What drift is not

Disagreement is not drift, and flattening the distinction ruins calibration programs. Two reviewers who read the same diff and reach different verdicts may be doing exactly what the system asks: one found a fact the other missed, one applied a test the other misapplied, and the discussion settles it with evidence. That is review working. Drift is the systematic component -- the same reviewer trending harsher after incidents, the team trending softer toward known authors, labels moving with the audience rather than the diff. The test is re-derivability: can the verdict be reconstructed from the diff, the tests, and the thread, by someone who was not there? Disagreement survives re-derivation and gets settled by evidence; drift does not survive re-derivation because there is nothing to reconstruct.

The practical rule for facilitators: in a calibration session, treat every split as disagreement until the group shows it is patterned. A single split with a missing fact is a finding one reviewer missed. A split that repeats by author, by hour, or by audience is drift, and it gets a structural counter from section 2.5 rather than a conversation about being careful.

## 3. The finding-quality rubric: specific, actionable, necessary

### 3.1 Why quality, not volume

Counting findings rewards noise. A reviewer whose value is measured in comment count writes ten vague comments where one good one would do, and authors learn to skim. The rubric scores each finding on three dimensions -- specific, actionable, necessary -- before it is posted and again in calibration sessions. The score is a quality gate for the comment, not a grade for the reviewer: a 2 out of 6 finding is not a bad reviewer, it is a comment that should have been a question or a search.

The rubric also settles an argument that wastes threads: whether a true statement is automatically a finding. It is not. "This could use a comment explaining the regex" may be true, necessary zero -- preference with no consequence -- and the rubric's band rules tell the reviewer what to do with it: convert to a question, batch it as a nit, or drop it. Truth is the entry fee, not the score.

### 3.2 The three dimensions

**Specific (0-2).** Does the comment point at checkable code?

- 0: no location, no state. "The auth stuff seems off." Nothing to verify, nothing to find.
- 1: names a file or function but not the state that is wrong. "The retry loop in sync.py needs a look." The author must first find what the reviewer saw.
- 2: names the location and the claim is checkable as written. "The loop at sync.py:44 calls fetch_page until page.items is empty and never caps the iteration count." One minute to verify.

**Actionable (0-2).** Can the author act without asking a follow-up?

- 0: no path forward. "Fix this." A verdict, not a finding.
- 1: a direction that leaves the details to the author. "Add a cap somewhere in the loop." Real, but the author now designs the fix alone.
- 2: the change can start now. "Cap at five iterations with exponential backoff, and add the no-progress case to batch_retry_test.py:88." The author opens the file, not a discussion.

**Necessary (0-2).** Does fixing it change an outcome anyone cares about?

- 0: preference with no consequence. "Naming could be more intuitive here."
- 1: a consequence is implied but never tied to anything. "This will cause problems later." Which problems, for whom, when?
- 2: names the outcome that changes, or fails a catalog test. "Without the cap, a downed integration pins one sync worker indefinitely -- the INC-169 failure class." The cost is named, so the priority is decidable.

### 3.3 Scoring bands and the posting rule

The total runs 0 to 6. Bands decide what happens before the comment is sent:

- 5-6: post as written. This is what a finding looks like.
- 3-4: rewrite before posting. The rewrite usually takes one minute -- most 3s and 4s are missing one line: the location, the fix, or the consequence.
- 0-2: do not post as a finding. Convert to a genuine question (the communication library, P-36 to P-38), demote to a labeled nit, or drop it. A 0-2 finding posted anyway costs a round trip and teaches the author that review is noise.

Two boundary rules. First, the rubric does not set severity: a 6-of-6 finding may still be a WARN or a NOTE, because severity comes from the catalog's tests, not from comment quality. Second, necessity is not truth: a finding can be entirely accurate and still score 0 on necessary -- the right response is to drop it, not to inflate its consequence to justify the typing.

### 3.4 Six scored examples

Each example is a real-shaped comment on a real-shaped diff, scored with the reasoning shown. Cover the score before reading the walk.

**Q-1 (score: 6).**

```text
[F-02] BLOCK -- GET /orders returns every row when limit is
omitted. The repo method takes an optional limit and the handler
passes it straight through, so one client without paging can
pull the whole table. Fix: make the handler clamp to a default
of 50 and reject limit > 200, matching the pagination rule.
```

Walk: Specific 2 -- endpoint named, defect state named, claim checkable with one request. Actionable 2 -- the clamp default and the maximum are both named. Necessary 2 -- an unbounded read fails the merge test outright. No rewrite needed; this is the shape.

**Q-2 (score: 5).**

```text
WARN -- upsert() can be called twice for the same item when the
page cursor replays, and the function is not idempotent: a
replayed page doubles the counted revenue. Make upsert() accept
the item's external ID as a dedup key.
```

Walk: Specific 2 -- function named, the replay mechanism named. Actionable 2 -- the dedup key is the design. Necessary 1 -- "doubles the counted revenue" names a real cost but never links it to a stakeholder or an incident class, so the priority rests on the reviewer's tone. Rewrite: add the anchor -- "revenue numbers feed the monthly board report; this is the class of defect that forces a restatement memo." Necessity becomes 2, and the comment becomes unarguable.

**Q-3 (score: 4).**

```text
WARN -- order.items is accessed per row of the rendered
invoice list; page size 50 means 51 queries per request.
```

Walk: Specific 2 -- relation, loop, page size, count. Actionable 1 -- no fix proposed; the author must invent the eager-load or accept the cost. Necessary 1 -- the cost is quantified but the consequence ("51 queries") is left for the author to judge. Rewrite: one line closes both gaps -- "the eager-load pattern in Invoice#with_items exists and is one line here; staging p95 was 38 ms before the change."

**Q-4 (score: 3).**

```text
Consider using a context manager for this
somewhere in the resource handling.
```

Walk: Specific 0 -- no file, no function, no state; the author searches the diff for what the reviewer meant. Actionable 2 -- context manager is a concrete direction. Necessary 1 -- "resource handling" gestures at a cost without naming it. Rewrite: "The connection opened at pool.py:118 is never closed on the early-return at line 124; a try/finally or context manager closes it, and leaked connections are what paged us in INC-173."

**Q-5 (score: 2).**

```text
Nit-ish: the naming here could be more intuitive,
and maybe a comment would help.
```

Walk: Specific 0, Actionable 0, Necessary 1 -- it gestures at a cost without any of the three. This is not a finding; posted as-is it is a mood. Rewrite down, not up: either make it a labeled nit with a checkable claim ("getRows versus the fetchRows in the sibling module -- consistency nit, take or leave") or ask the genuine question ("what does this helper load -- I could not tell from the name").

**Q-6 (score: 1).**

```text
Add more tests please.
```

Walk: Specific 0, Actionable 0, Necessary 0. The demand has no location, no behavior, and no consequence -- and it is the most common comment shape in uncalibrated teams. The rewrite is the whole rubric in one sentence: "BLOCK (tests) -- the new webhook path has three outcomes (200, retryable 5xx, permanent 4xx) and the diff tests only the first; on the permanent-4xx path the delivery still gets marked done. One test per outcome."

### 3.5 The thirty-second check before posting

Six questions, in order, before any finding leaves the drafts:

1. Is the location named -- file, function, and the wrong state, not a vibe about an area?
2. Is the claim checkable as written -- could a stranger verify it in a minute?
3. Can the author start the fix without asking me anything?
4. Is the consequence named -- which user, which incident class, which cost, which catalog test?
5. Does the severity label come from a named test rather than a feeling?
6. Which band is the total in -- 5-6 post, 3-4 rewrite, 0-2 convert or drop?

Scoring yourself on all six takes about thirty seconds and replaces the "let me reread and hope it sounds fine" loop. In calibration sessions the same six questions score other people's findings, which is why the wording matches section 3.2 exactly.

### 3.6 Rubric decision table

| Total score | What it means | Action before posting |
| --- | --- | --- |
| 6 | Specific, actionable, and necessary; the reference shape | Post as written |
| 5 | One dimension at 1, usually necessity unanchored | Add the anchor line, then post |
| 3-4 | Location or fix or consequence is missing | Rewrite -- usually one added line |
| 2 | One real dimension, two missing | Convert to a question or a labeled nit |
| 0-1 | Not a finding; a mood or a demand | Drop it, or ask the genuine version |
| True but low-scoring | Accurate claim, no consequence | Demote to nit; never inflate to justify posting |

### 3.7 Rewriting a finding in stages

One worked rewrite, from the worst shape to the best, so the moves are visible. The starting comment is Q-4's 3-of-6 draft:

```text
Consider using a context manager for this
somewhere in the resource handling.
```

Stage one: make it specific. Read the diff until the claim has an address -- which resource, opened where, leaked on which path. The draft becomes:

```text
The connection opened at pool.py:118 is never closed on the
early return at line 124.
```

Stage two: make it actionable. Name the change the author can start, not the category it belongs to:

```text
The connection opened at pool.py:118 is never closed on the
early return at line 124. Wrap the usage in try/finally or the
pooled() context manager used at pool.py:96.
```

Stage three: make it necessary, honestly. If the consequence is real, anchor it; if it is not, the finding demotes to a nit and the rewrite stops at stage two. Here the anchor exists -- leaked connections paged the team in INC-173 -- so the final finding carries it:

```text
The connection opened at pool.py:118 is never closed on the
early return at line 124. Wrap the usage in try/finally or the
pooled() context manager used at pool.py:96 -- leaked
connections are what paged us in INC-173.
```

Three stages, one minute each, and the comment went from a mood to a 6-of-6 finding. The order is fixed -- location, then fix, then consequence -- because each stage depends on the one before it: a fix for an unlocated claim is a guess, and a consequence for an unactionable claim is a threat.

## 4. Calibration exercises with answer keys

Three exercises, each a complete session: the setup participants receive, the silent vote sheet, and the answer key with the tests walked. Exercise C-01 practices severity assignment, C-02 practices the quality rubric from section 3, and C-03 practices drift diagnosis using the causes from section 2. Run them in that order -- severity before quality before diagnosis -- because each builds on the vocabulary of the one before.

### 4.1 How to run a session

A calibration session is thirty to forty-five minutes, one diff, and a facilitator who is not the most senior person in the room. The mechanics:

1. Pick the diff in advance from merged history -- real code, real outcomes, small enough that every participant reads all of it. Mix types across sessions: a migration, a hotfix, a UI change, a generated-code PR.
2. Silent first pass: every participant reviews the diff alone, in writing, before the session -- verdict and one-line justification per candidate finding, no discussion, no reading each other's notes. Fifteen minutes inside the session works too, but pre-work produces honest first passes.
3. Reveal: the facilitator collects and displays all verdicts side by side before any discussion. Once verdicts are visible, nobody changes theirs silently; changes after the reveal are spoken and recorded as changes.
4. Discuss only the splits. Agreement needs no meeting time; the entire value sits in the diffs where labels diverge. The facilitator asks one question per split: which test produces your label?
5. Rule on the record: for each split, the group produces a ruling -- the label the tests produce, and one sentence a future reviewer could quote. The scribe writes it into the charter's decision log.
6. Close with one takeaway, not five. If the session surfaced two systemic issues, schedule the second; a session that tries to fix everything fixes nothing.

Roles: a facilitator who runs the clock and asks the one question; a scribe who owns the decision log; everyone else is a reviewer. The most senior person in the room speaks last on every split -- seniority-first anchoring is cause 4 operating live, and preventing it is the facilitator's main job.

Cadence: monthly for teams below the targets in section 2.4, quarterly once calibrated, and always within a week of a severity-1 incident -- incidents recalibrate everyone whether you schedule it or not, so schedule it.

### 4.2 Exercise C-01: severity assignment on a destructive default

Purpose: practice the three severity tests on a diff where the tempting answer is wrong. The teaching material is the disagreement between participants, so run it with the reveal and the one-question rule from section 4.1.

The setup, as participants receive it: a silent review, before the session. For each of the four candidate findings below, write the label -- BLOCK, WARN, or NOTE-or-nit -- and the name of the test that produces it. No discussing, no reading anyone else's sheet.

The diff:

```text
PR description: "Tighten session retention from 90 to 30 days
per the new security policy SEC-POL-7. Nightly cron."

+# retention.py
+DEFAULT_DAYS = 30          # was 90
+
+def purge_old_sessions():
+    cutoff = datetime.utcnow() - timedelta(days=DEFAULT_DAYS)
+    rows = db.execute(
+        "SELECT id FROM sessions WHERE last_seen < %s", (cutoff,))
+    for row in rows:
+        db.execute("DELETE FROM sessions WHERE id = %s", (row.id,))
+        audit_log.info("purged session %s", row.id)
+
+# scheduler: nightly 03:00 UTC, unchanged from before
```

Known context, provided with the diff:

- The sessions table holds 40M rows. Per the metrics dashboard, roughly 1.2M rows are older than 90 days and roughly 14M are older than 30.
- Deletes run with autocommit, one row per statement; the job shares its worker pool with report generation.
- SEC-POL-7 is a real, signed-off policy: sessions older than 30 days must be purged. The policy deadline is two weeks away.
- The job has run nightly for a year with DEFAULT_DAYS = 90 and has never been measured.

Candidate findings -- participants label each:

C1-a: "The retention cut from 90 to 30 days makes the first run purge roughly 14M rows, one statement per row, unmeasured, against a table this size -- that is hours of continuous deletes sharing a pool with report generation. Phase the cutoff, batch the deletes, and dry-run before the default flips."

C1-b: "Row-by-row deletes should be a single DELETE with a LIMIT loop; one statement per row is wasteful at any scale."

C1-c: "datetime.utcnow() is deprecated in recent Python versions; use the timezone-aware constructor."

C1-d: "No test covers the purge."

The silent vote sheet:

```text
Reviewer: ________   Date: ________
C1-a label: ____  test: ____________  one-line why: ______________
C1-b label: ____  test: ____________  one-line why: ______________
C1-c label: ____  test: ____________  one-line why: ______________
C1-d label: ____  test: ____________  one-line why: ______________
```

Answer key, with the tests walked:

**C1-a: BLOCK.** Merge test: the change is default-on and destructive -- merging tonight starts the 14M-row purge at 03:00, unmeasured, sharing a pool with report generation. That is a user-visible failure tomorrow morning with high probability; the merge test fails. Signature test: mass unbatched deletes on a large table are the INC-152 pattern. Action test: satisfiable -- phase the cutoff, batch, dry-run, measure. Why the neighbors are wrong: WARN understates a default-on destructive first run, and "it is just a cron" ignores that the diff moves the cutoff by 60 days, which is the whole blast radius. The policy deadline is real but lives in the schedule, not the severity: phase the rollout and the policy still lands in two weeks.

**C1-b: WARN.** Action test: yes -- the LIMIT-loop batching is a concrete, small change. Merge test: not on its own; at 90-day volumes the row-by-row shape has run nightly for a year without incident, so the loop shape is not tonight's problem. The trap: groups that rated C1-a BLOCK often rate C1-b BLOCK too, by association -- that is anchoring, cause 4. The volume change triggers the merge test; the loop shape does not, until the volume is there, at which point it is the same finding. Why NOTE is wrong: the change is necessary once the 30-day cutoff ships, because it is the fix C1-a needs; it stays attached to the thread.

**C1-c: Nit (NOTE).** Necessary 0: on the pinned runtime the deprecation changes no behavior, and the runtime-upgrade ticket already tracks it. The rubric's band rule sends it to the nit batch or the linter config, not to a thread of its own. The teaching point: "deprecated" reads like a defect but scores necessary-zero here; participants who labeled it WARN substituted recency -- a past deprecation incident -- for the test.

**C1-d: WARN.** Actionable and necessary: the purge is destructive and untested, and a test asserting that only rows older than the cutoff are deleted is cheap and would have caught the cutoff flip. Merge test: no, because the missing test is not itself tonight's failure -- the first-run volume (C1-a) is. Why BLOCK is wrong here: stacking BLOCKs dilutes the one that gates the merge; the catalog's tests assign one block for tonight's failure, and the rest support it.

Group debrief notes: splits on C1-a usually turn on whether "default-on destructive change" counts as the merge test when the failure lands at 03:00 rather than at request time -- rule on it and record the sentence. Splits on C1-b are usually anchoring from C1-a's verdict; re-run the vote for C1-b alone and watch how many labels move. Splits on C1-d separate teams that block on untested destructive behavior from teams that warn -- either is defensible if the charter says which; the charter is where that ruling belongs.

### 4.3 Exercise C-02: scoring findings with the rubric

Purpose: practice section 3's rubric until scoring is fast and stable. The group's score spread on the same comment is the teaching material -- if two participants score the same comment 2 and 5, the anchors are not shared yet, and that is exactly what the session fixes.

The setup: participants read the diff and the three findings below, then assign 0-2 to each dimension (specific, actionable, necessary) and compute the total, plus the band action. Ten minutes silent.

The diff:

```text
PR description: "Support ?locale= on the scheduled report
endpoint; translate headers and date formats."

# api/views.py
def report(request):
    locale = request.args.get("locale", DEFAULT_LOCALE)
    key = f"report:{request.user_id}:{request.report_type}"
    html = cached(key, lambda: render_report(locale))
    return html
```

Known context: the report cache lives for ten minutes; the endpoint serves the partner dashboard; locale values today are en, de, and fr.

The three findings to score:

S-1: "The cache key should probably include locale, that seems like something users would want."

S-2: "The cache key built at api/views.py:114 omits the locale that line 113 just read, so a user who switches from de to fr is served the de report until the cache expires -- ten minutes of visibly broken translations. Add locale to the key template, and add a test that flips the locale and asserts the payload changes."

S-3: "Have you considered what happens when the cache is cold? Just thinking out loud."

The silent scoring sheet:

```text
Finding | specific | actionable | necessary | total | band action
S-1     |    _     |     _      |     _     |  _    |  __________
S-2     |    _     |     _      |     _     |  _    |  __________
S-3     |    _     |     _      |     _     |  _    |  __________
```

Answer key:

**S-1: specific 1, actionable 0, necessary 1 -- total 2.** Specific 1, not 2: "the cache key" names the object but neither the line nor the wrong state, and the author must locate what the reviewer saw. Actionable 0: "should probably include" is a direction with no design -- include it where, formatted how, with what fallback? Necessary 1: "users would want" gestures at a stake without a consequence anyone could weigh. Band action per section 3.3: do not post as a finding. The honest versions are the rewrite below or a genuine question ("what is in the cache key today -- does locale need to be there?").

**S-2: specific 2, actionable 2, necessary 2 -- total 6.** Specific 2: line, mechanism, and observable symptom (the de report served to a fr user). Actionable 2: the fix is a one-line template change and the test is described. Necessary 2: the consequence is named with its duration -- ten minutes of broken translations on the partner dashboard -- which is exactly the anchoring that makes priority decidable. Post as written; this is the reference shape the rewrite of S-1 converges to.

**S-3: specific 0, actionable 0, necessary 0 -- total 0.** As posted, this is a mood wearing a question mark: no mechanism, no location, no consequence, and "thinking out loud" declines ownership of even the question. It is not scored low because it is a question -- good questions score high on the communication library's terms -- but because nothing in it can be checked or acted on. The salvage path: the underlying concern is real if the reviewer does the reading. Cold-cache stampede on a report render is a genuine failure mode (every worker renders the same 10k-row report simultaneously after a deploy or expiry), and the honest finding would be: "After expiry, N workers can render the same report concurrently; if the render is expensive this is the INC-142 stampede class. Worth a single-flight lock or a measured warm-up." That version scores 4-5. The difference between the two is thirty seconds of reading the render path -- which is the whole lesson of the exercise.

Common scoring errors, from running this exercise:

- Over-crediting specificity for file-level references. A file name alone is specific 1 at best; the wrong state must be named for 2.
- Inflating necessity with urgency words. "This will hit production" is not a mechanism; the anchor must say which user or which incident class, or it stays at 1.
- Treating questions as automatically low-scoring. A precise question ("does the gateway pre-validate cursors?") can outscore a vague finding; the rubric scores content, not sentence type.
- Scoring tone instead of content. A rude 6-of-6 is still 6-of-6; tone belongs to the communication library, and mixing the two scales ruins both.

### 4.4 Exercise C-03: diagnosing drift in four verdicts

Purpose: practice the cause taxonomy from section 2.2 until participants can name the cause from the comment text alone. This is the skill a facilitator needs to run sections 2.4's protocol and a lead needs to read a quarter of threads.

The setup: participants read the diff, the known context, and the four verdicts below, then assign each verdict a cause (1-7) and the intervention they would start. Fifteen minutes silent.

The diff:

```text
PR description: "Switch the project list endpoint to cursor
pagination. Internal partner API; the gateway rate-limits."

+def list_projects(cursor=None):
+    limit = int(request.args.get("limit", 50))     # client-controlled
+    if cursor:
+        start = decode(cursor)                     # client-controlled
+        projects = Project.objects.filter(
+            id__gt=start).order_by("id")[:limit]
+    else:
+        projects = Project.objects.order_by("id")[:limit]
+    next_cursor = encode(projects[-1].id) if projects else None
+    return {"items": projects, "next": next_cursor}
```

Known context: the gateway rate-limits per partner but does not inspect query parameters; page sizes above 500 are known to pin a worker for seconds; the endpoint serves partners directly.

The four verdicts:

R-1: "BLOCK -- pagination endpoints that return 500s are always blocks. If decode(cursor) throws on a tampered cursor, partners get a 500. I do not take chances with the partner API after last quarter's outage."

R-2: "WARN (x2) -- limit is client-controlled with no cap: a partner passing limit=100000 pins workers for the length of the scan, and page sizes above 500 already hurt (known context). And decode(cursor) on client input has no guard; if the gateway's behavior ever changes, malformed cursors become 500s. Cap the limit at 100 server-side and wrap the decode in the 400-path the API uses for bad input."

R-3: "NOTE -- maybe cap the limit someday, nice to have. The cursor math looks clean, and Priya's pagination work is always solid."

R-4: "Approved -- looks fine to me, ship it. (Posted 18:47 Friday.)"

The silent diagnosis sheet:

```text
Verdict | cause (1-7) | evidence in the comment | intervention
R-1     |     _       |                         |
R-2     |     _       |                         |
R-3     |     _       |                         |
R-4     |     _       |                         |
```

Answer key:

**R-1: cause 1 (rubric substitution) with a recency flavor (cause 3).** Evidence in the comment: "are always blocks" is a private absolute rule, not a catalog test, and "after last quarter's outage" is the calendar doing the labeling. The factual claim also fails on the known context: a tampered cursor 500s only if the gateway forwards garbage, and the severity of even that case is WARN-shaped -- a bounded error response, not a failure of existing behavior. The counter: the name-the-test rule would have surfaced that no test was applied. Intervention: R-1 re-reviews with the tests written out; the session records the sentence "partner-API 500s are WARN unless the merge test fails -- absolutes belong in the charter or the linter, not the thread."

**R-2: calibrated.** Two findings, each with location, mechanism, consequence, and fix; labels derived from blast radius, not mood. R-2 is the example the session holds up. The only note: the second finding is conditional ("if the gateway's behavior ever changes"), and the comment correctly keeps it WARN rather than inventing urgency.

**R-3: cause 5 (relational severity) plus cause 1.** Evidence: "Priya's pagination work is always solid" grades the author, not the diff -- and the author is R-3's mentee. The unbounded limit is a real, reachable problem (known context says page sizes above 500 pin workers) reduced to "nice to have." The counter: blind rounds strip author names; the charter's severity-follows-the-diff clause names the rule R-3 broke. Intervention: R-3 scores the same diff in the blind variant of this exercise, and the group watches whether the NOTE becomes a WARN when the name is gone.

**R-4: cause 6 (load and fatigue).** Evidence: no coverage statement, no finding either way, and the timestamp -- 18:47 Friday, the exact cluster the fatigue tell predicts. "Looks fine" is a description-echo, not a verdict. The counter: timeboxing and handover per the workflows file -- R-4 owed the diff a handover, not a shrug. Intervention: R-4's team adopts the end-of-session self-audit (the last ten comments before sending) and the charter's coverage-statement clause gives "looks fine" nowhere to live.

Two facilitation notes for this exercise. First, when two causes fit -- R-1 is substitution sitting on top of recency -- record the primary cause that produces the intervention; arguing the secondary is what "one takeaway per session" exists to prevent. Second, the deliverable is the diagnosis sheet itself: at the end of the session, the four causes and interventions are the quarter's calibration record, and the next blind re-review checks whether the interventions moved the numbers.

### 4.5 Facilitation notes and the session record

The session record, filled by the scribe:

```text
CALIBRATION SESSION -- date ____  facilitator ____  scribe ____
Diff: PR #____ (type: ______)  participants: ________________
Verdicts at reveal:  A:____  B:____  C:____  D:____
Splits discussed:    [finding | labels | test that settles it]
Rulings recorded:    [one quotable sentence per split]
Takeaway (one):      ______________________
Intervention (one):  ______________________
Owner and date:      ______________________
```

Common session failures, with the fixes:

- Senior voice first. The most senior reviewer speaks first and the room converges. Fix: the facilitator calls on the most junior first, every split, and the senior speaks last.
- Silent verdict changes after the reveal. Labels quietly move to match the room, which destroys the measurement. Fix: the rule that changes are spoken and recorded as changes; the scribe writes "B moved NOTE to WARN after C's evidence" -- that sentence is calibration data, not an embarrassment.
- Cherry-picked diffs. Selecting the diff that proves the facilitator's point turns the session into theater. Fix: diffs are chosen before their threads are examined, per section 2.4, and the selection rule is written in the charter.
- Skipping the answer-key discussion. Collecting verdicts and moving on measures nothing and teaches less. Fix: the discussion of splits is the session; the collection is just its input.
- Running it as an exam. Participants defend wrong labels to avoid looking wrong. Fix: the facilitator opens with a wrong verdict of their own; the charter's honesty clause covers sessions too.
- Session drift into design debate. A pagination exercise becomes an argument about pagination libraries. Fix: the parking-lot rule -- design topics get a ticket, the session stays on verdicts.

Remote adaptation: the silent first pass works better async (written verdicts in a shared doc before the call); the reveal is the doc's history, which prevents silent changes structurally; and the one-question rule matters more on video, where the facilitator is the only person who can stop the loudest voice from becoming the anchor.

## 5. Consistency metrics computed from review history

### 5.1 What to measure and why

Five metrics, computed quarterly from the records the team already writes, are enough to see drift. The point is a shared conversation about the distribution of verdicts -- not surveillance of reviewers, and never input to performance reviews. The charter's honesty clause (section 6) is what keeps this true: the moment false-block reporting becomes career-risky, the metric goes dark and stays dark while everyone pretends otherwise.

What the five metrics are, in one line each:

- M-1 Finding rate: how much review produces, per review.
- M-2 Severity mix: what kinds of labels review produces.
- M-3 False-block rate: how often BLOCKs survive contact with evidence.
- M-4 Nit ratio: how much of review is taste.
- M-5 Deferral follow-through: whether deferred work actually happens.

### 5.2 The five metrics, with formulas

**M-1: Finding rate.**
Definition: labeled findings (BLOCK, WARN, NOTE -- nits counted separately) per completed review, per reviewer.
Formula: `finding_rate = findings / reviews_completed`.
Healthy band: 0.5 to 3 findings per review for feature PRs; migrations and generated-code PRs run higher, docs-only lower -- compare within diff type.
Drift reads: near-zero rates on substantial diffs are the rubber stamp (cause 6); rates above 6 per review mean the diffs are oversized or review has become a gate that generates its own work.
Worked example: Priya completed 38 reviews last quarter with 61 labeled findings -- a rate of 1.6, mid-band.

**M-2: Severity mix.**
Definition: the distribution of finding labels -- the share of all findings that are BLOCK, WARN, or NOTE.
Formula: `block_share = blocks / (blocks + warns + notes)`, and likewise for the other two.
Healthy band: BLOCK 10-25 percent of findings, WARN 40-60 percent, NOTE 25-45 percent, for a team doing normal feature work; teams that review mostly security surfaces run higher BLOCK shares -- compare within case mix.
Drift reads: BLOCK share above 40 percent is the hair trigger or gatekeeping; below 5 percent is the rubber stamp or a team whose risky surfaces never reach review; NOTE share above 60 percent is review as taste audit (cross-check M-4).
Worked example: Priya's 61 findings split 9 / 27 / 25 -- BLOCK share 15 percent, mid-band.

**M-3: False-block rate.**
Definition: the share of BLOCKs later withdrawn or downgraded on evidence -- resolved-by-evidence, misapplied tests, or facts the reviewer did not have.
Formula: `false_block_rate = blocks_withdrawn_or_downgraded / blocks_posted`.
Healthy band: 10-20 percent. Nonzero is healthy: it means blocks are being tested by evidence rather than defended by authority.
Drift reads: above 30 percent is the hair trigger -- blocks are guesses; near zero is worse than it looks: either no author ever successfully pushes back (fear -- see the honesty clause) or the reviewer grades with such authority that the tests never run. Read it together with the pushback rate, not alone.
Worked example: Priya posted 9 blocks, 2 withdrawn on evidence -- 22 percent, top of band; Marcus posted 31 blocks, 11 withdrawn -- 35 percent, the hair-trigger signature.

**M-4: Nit ratio.**
Definition: the share of review comments that are labeled nits.
Formula: `nit_ratio = nit_comments / total_comments`.
Healthy band: 20-40 percent.
Drift reads: above 60 percent means review is spending authors' attention on taste (Law 11); below 10 percent usually means nits are unlabeled and hiding inside WARNs -- which is a severity problem wearing a style problem's clothes. The fix for the hiding case is a rubric session, not a nitting quota.
Worked example: Priya wrote 102 comments last quarter, 41 nits -- 40 percent, top of band; Aisha wrote 130 comments, 89 nits -- 68 percent, the taste-audit signature.

**M-5: Deferral follow-through.**
Definition: the share of deferred findings whose tickets closed by their trigger date.
Formula: `follow_through = deferrals_closed_by_trigger / deferrals_total`.
Healthy band: 70 percent or above; unlinked deferrals (no ticket) count as failures by definition, because a deferral without a ticket is amnesia with a nicer name.
Drift reads: below 50 percent means the deferral machinery is decorative -- the charter's deferral clause (section 6) needs teeth, and the reviewer who signs deferrals needs to check the trigger dates. Also read the denominator: a reviewer who never defers may be refusing reasonable WARN-deferrals (P-59's failure mode), which starves the merge path.
Worked example: Priya deferred 5 findings, 4 closed by trigger -- 80 percent; Tom deferred 12, 3 closed -- 25 percent, and two of his had no ticket at all.

### 5.3 Computing the metrics from history

The computation runs on records the team already writes -- the merge record is the unit. If merge records look like this, the metrics are a spreadsheet afternoon; if they do not, the first intervention is fixing the record, because no metric survives missing dispositions:

```text
REVIEW RECORD -- PR #____  author ____  reviewers ____
Workflow route: ______   Coverage statements: [links]
Findings: [ID | severity | rule | disposition | artifact link]
  disposition in {fixed, deferred, resolved-by-evidence, left-as-nit}
Deferrals: [ID | ticket | owner | trigger date | closed-by-trigger Y/N]
Overrides: [what | by whom | evidence | expiry]
Nits: count ____   labels correct: Y/N
```

The quarterly tally, by hand, takes about an hour for a six-reviewer team:

1. One row per reviewer; one column per input: reviews completed, findings, blocks, warns, notes, nits, blocks withdrawn or downgraded, deferrals, deferrals closed by trigger.
2. Compute the five metrics per row. Compare each against the band table in section 5.4.
3. Before concluding anything, annotate case mix: who reviewed security surfaces, migrations, generated code -- the reviewers whose case mix differs read their bands differently.
4. Take the three largest band violations to the retrospective as hypotheses, with the thread links attached. Metrics propose; threads dispose.

A worked quarter, six reviewers, feature-work mix:

| Reviewer | Reviews | Findings | B/W/N | Nits | Blocks withdrawn | Deferrals closed/total | F-rate | B-share | FB-rate | Nit% | Follow-through |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Priya | 38 | 61 | 9/27/25 | 41 | 2 | 4/5 | 1.6 | 15% | 22% | 40% | 80% |
| Marcus | 41 | 88 | 31/34/23 | 55 | 11 | 6/8 | 2.1 | 35% | 35% | 43% | 75% |
| Tom | 36 | 14 | 1/6/7 | 9 | 0 | 3/12 | 0.4 | 7% | 0% | 39% | 25% |
| Aisha | 33 | 52 | 8/22/22 | 89 | 1 | 5/5 | 1.6 | 15% | 13% | 68% | 100% |
| Deshawn | 39 | 70 | 12/31/27 | 47 | 3 | 5/7 | 1.8 | 17% | 25% | 36% | 71% |
| Lena | 35 | 63 | 11/28/24 | 38 | 0 | 4/6 | 1.8 | 17% | 0% | 34% | 67% |

Reading the table the way section 5.5 prescribes -- hypotheses, not verdicts:

- Marcus: BLOCK share 35 percent and false-block rate 35 percent together say hair trigger. The intervention is the name-the-test rule and a blind round, not a conversation about being nicer.
- Tom: finding rate 0.4 and zero withdrawn blocks say the rubber stamp -- his blocks are never tested because he posts almost nothing. The intervention is a timebox audit and a coverage-statement review of his last ten approvals.
- Aisha: nit ratio 68 percent says taste audit; her finding metrics are fine, so the fix is cheap -- batch nits, route machine-owned style to the linter config, and re-check next quarter.
- Tom's follow-through at 25 percent (with two unlinked deferrals) is a deferral-machinery failure. The charter's deferral clause gets an owner and the trigger-date check becomes someone's job.
- Lena's zero false-block rate with a normal BLOCK share is the honesty-clause check: either her blocks are genuinely untouchable, or pushback is not reaching her. One thread-level question in the retro settles which.
- Priya and Deshawn are mid-band everywhere; they get nothing but thanks this quarter, which is the point -- the program spends attention on drift, not on the calibrated.

Automated variant: if merge records live in a template, the tally is a script over the quarter's records. Keep the manual version documented even then -- teams that can only compute metrics when the script works stop computing them when it breaks, and a quarter with no metrics is exactly the quarter after a bad one.

Data quality, honestly: these metrics are only as good as the disposition habit. A quarter where half the merge records skip dispositions produces bands nobody should act on. The first month of any metrics program is therefore a record-completeness fix, and the record-completeness rate belongs in the table as its own line.

### 5.4 Thresholds table

| Metric | Healthy band | Drift signal | First intervention |
| --- | --- | --- | --- |
| Finding rate | 0.5-3 per review (by diff type) | Near zero on substantial diffs; above 6 | Timebox audit; split oversized PRs |
| Severity mix (BLOCK share) | 10-25 percent | Above 40 or below 5 percent | Name-the-test rule; case-mix check |
| False-block rate | 10-20 percent | Above 30 percent; near zero | Blind round; honesty-clause check |
| Nit ratio | 20-40 percent | Above 60; below 10 with hidden nits | Batch and label; linter config for style |
| Deferral follow-through | 70 percent or above | Below 50; unlinked deferrals | Charter deferral clause gets an owner |
| Record completeness | 95 percent or above | Any reviewer under 80 | Fix the record before reading the rest |

### 5.5 Metric pitfalls

- Goodharting. A metric that becomes a target stops measuring: finding rates inflate with duplicate comments, nits migrate into WARN to hold the severity mix, deferral tickets open without owners. Counter: read metrics in pairs (finding rate with false-block rate, severity mix with case mix), and pair every numeric review with a qualitative one -- three threads read end to end per quarter beats any dashboard.
- Small samples. A reviewer with ten reviews in a quarter has numbers that are mostly noise; one bad week moves every metric. Counter: aggregate before judging -- a reviewer's first read happens at twenty-plus reviews, and single-metric alarms below that threshold get a conversation, not a conclusion.
- Case mix. The reviewer who receives the security-sensitive diffs will show a higher BLOCK share and lower nit ratio, and it means nothing about their calibration. Counter: compare within diff type, and annotate the table before the retrospective reads it.
- Punishing honesty. False-block rate is only reported honestly where withdrawn blocks are cheap to admit. One sarcastic comment in a retro about "who got overruled this quarter" ends the program. Counter: the charter's honesty clause is explicit -- withdrawn blocks are calibration data, and the retro reviews causes, not people.
- Cross-team comparison. Bands differ with case mix, charter, and domain; a payments team's 25 percent BLOCK share and a docs-tools team's 8 percent can both be healthy. Counter: bands are team-local, set in the charter, and never used to rank teams.
- Metric theater. A dashboard nobody acts on is worse than no dashboard -- it teaches the team that measurement is decoration. Counter: every quarterly read ends with at most three actions with owners and dates, and last quarter's actions are reviewed first.

### 5.6 Cadence

Compute quarterly; glance monthly. The monthly glance is one question -- did anything leave its band -- and the answer is usually no; the quarterly read is the retrospective item with the worked table attached. After any severity-1 incident, re-run the affected metrics immediately, because incidents recalibrate reviewers (cause 3) whether you measure it or not, and the quarter's numbers will show it anyway. And once a year, retire the metrics that stopped producing actions -- a program that keeps every metric forever is metric theater with better tooling.

## 6. Review charters: the team-level agreement

A review charter is the team's local agreement about everything the org-level rules leave open. The rule catalog fixes what severities mean and what findings must contain; the charter fixes what this team does about response times, nit batches, deferral terms, waivers, second reviewers, and escalation clocks. It is the difference between "we follow the catalog" and "we follow the catalog, and here is how our queue, our domain, and our deadlines bend it -- in writing, where a new hire can read it in ten minutes."

The charter exists because drift is local. Section 2's causes are universal, but their expressions are not: one team's recency spiral runs through the release train, another's through the on-call rotation. The charter is where the team's own counters get written down, with numbers, so that "we usually review within a day" becomes "first response within one business day" -- and becomes checkable.

Two rules govern every charter. First, the catalog wins on substance: a charter clause can tighten the catalog's rules for this team, never loosen them -- a team that charters "nits are optional" is allowed, a team that charters "security BLOCKs can defer" is not. Second, the charter is short: one to two pages. A charter nobody can quote is a charter nobody follows, and a forty-page charter is a rule catalog nobody voted on.

### 6.1 What the charter fixes

Twelve decisions that unchartered teams re-litigate weekly:

- Severity source: which definitions and tests govern labels here, by reference.
- Coverage statements: what an approval asserts, so "approved" means the same thing from every reviewer.
- Response time and handover: how fast a review starts, and what happens when it cannot finish.
- Nit policy: how taste is labeled, batched, and capped.
- Deferral policy: the terms under which a WARN becomes a ticket, and which findings cannot defer.
- Second-reviewer triggers: when a second pass is mandatory, and what it is scoped to.
- Automation waivers: how a bot's verdict gets overridden, and how waivers expire.
- Human overrides: who may overrule whom, on what evidence, with what record.
- Escalation clocks: how long a thread may sit before escalation is mandatory, not rude.
- AI-generated attestations: what authors of generated code must put on record.
- Metrics honesty: the guarantee that withdrawn blocks and admitted misses cost nothing.
- Revision rule: how the charter itself changes, and how often it is checked against the metrics.

### 6.2 The charter template

Each clause below states what it fixes, how to write it, and the failure mode that appears when the clause is missing. Fill every clause with numbers; a clause without a number is a mood.

**Clause 1: Severity source.**
Fixes: which severity definitions govern. Write it by reference, not by restatement: "Labels follow the rule catalog, section 2, tests applied in order: merge, signature, action." Failure mode if omitted: local severity folklore grows -- "on this team, performance things are never BLOCKs" -- and new reviewers learn it by collision.

**Clause 2: Coverage statements.**
Fixes: what an approval asserts. Write it as a required shape: every approval carries what was read closely, what was scanned, what was run. Failure mode: "LGTM" becomes the team's normal approval, and nobody can reconstruct what an approval ever meant.

**Clause 3: Response time and handover.**
Fixes: the clock. Write two numbers: first response within one business day, review completed within two -- and the handover rule for when attention runs out: "a review that cannot be finished with attention is handed over with a coverage statement, not approved on fumes." Failure mode: Friday approvals and nine-day threads, each feeding the other.

**Clause 4: Nit policy.**
Fixes: how taste travels. Write it as: nits are labeled, batched in one comment, capped at three per review; more than three becomes a style-guide issue, not a longer batch. Failure mode: the fifteen-comment taste audit that trains authors to skim.

**Clause 5: Deferral policy.**
Fixes: when a WARN becomes a ticket. Write the five terms -- ticket, owner, trigger date, link back to the PR, and the re-block clause -- and the exclusion: security and data-exposure BLOCKs do not defer without the maintainer's written exception. Failure mode: "ticketed later" as a synonym for "never," and deferral follow-through metrics (section 5) reading 25 percent.

**Clause 6: Second-reviewer triggers.**
Fixes: when a second pass is mandatory. Write the triggers as conditions, not feelings: security surfaces, migrations on tables above a stated size, generated code above a stated share, and any review where the first reviewer declared a coverage gap. Failure mode: second reviewers requested for comfort, doubling latency, or none requested where the domain needed one.

**Clause 7: Automation waivers.**
Fixes: how a bot's verdict is overridden. Write the waive-with-expiry rule: every waiver carries a date and dies at it, and the tool gets a ticket for its false positive. Failure mode: a permanently waived check that everyone forgot was load-bearing.

**Clause 8: Human overrides.**
Fixes: who may overrule whom. Write the rule: only the module owner or maintainer named in the charter, only on evidence that a severity test was misapplied, never on deadline; the author may not override. Failure mode: the loudest or most senior voice becomes the de facto appeals court, and severity follows rank again.

**Clause 9: Escalation clocks.**
Fixes: when escalation stops being rude. Write the clocks: a BLOCK unanswered for two business days escalates to the module owner; a security BLOCK unanswered for one escalates to the security lead; a stalled thread past three rounds moves to the ladder (section 8). Failure mode: escalation as a personality trait, applied unevenly and read as an attack.

**Clause 10: AI-generated attestations.**
Fixes: what authors of generated code put on record. Write the three attestations -- every line read, load-bearing choices explainable without the chat log, tests run against seeded failure fixtures -- and the scale rule for partial generation. Failure mode: plausible generated code merging on the strength of its confidence.

**Clause 11: Metrics honesty.**
Fixes: whether section 5's metrics can be believed. Write it as a guarantee: withdrawn blocks, admitted misses, and calibration-session errors are recorded without blame and never appear in performance conversations. Failure mode: the false-block rate reads zero, and everyone quietly knows why.

**Clause 12: Revision rule.**
Fixes: how the charter changes. Write it: amendments go through the disagreement ladder's amendment rung, take effect as charter diffs, and the whole charter is reviewed against the quarterly metrics once per cycle -- clauses that produced no decisions get cut. Failure mode: a charter that only accretes, until nobody has read it since onboarding.

### 6.3 A filled example: the Orbital Payments Platform charter

The template filled in, for a payments team of seven. Every number here is invented but concrete; the point is the shape.

```text
REVIEW CHARTER -- Orbital Payments Platform team
Version 3 -- ratified 2025-02-06 -- owners: @module-owner, @lead
Conflicts resolve to the rule catalog; this charter tightens,
never loosens.

1. Severity. Labels follow the rule catalog section 2: merge,
   signature, action tests, in that order. No local scale.
2. Coverage. Every approval states: read closely (files),
   scanned (files), ran (what). No coverage statement, no
   approval.
3. Clocks. First response < 1 business day. Review done
   < 2 business days. Attention gone = handover with partial
   coverage, never an approval on fumes.
4. Nits. Labeled, batched, max 3 per review. Item 4 opens a
   style-guide issue instead.
5. Deferrals. WARN may defer with all five terms: ticket, owner,
   trigger date, PR link, re-block clause. Security and
   data-exposure BLOCKs never defer without @module-owner's
   written exception in the thread.
6. Second reviewer. Mandatory for: auth/session surfaces, any
   migration on tables > 10M rows, diffs > 30% generated, any
   declared coverage gap. Scoped to the question, named to a
   person.
7. Automation waivers. Waive with expiry only; expiry < 30 days;
   tool ticket filed same day. Secret scanning: never waived --
   rotate instead.
8. Overrides. Module owner or maintainer only, on evidence a
   severity test was misapplied. Deadline is not evidence.
   Authors never override. Ruling recorded in the thread.
9. Escalation clocks. BLOCK unanswered 2 business days ->
   module owner. Security BLOCK unanswered 1 day -> security
   lead. Three stalled rounds -> ladder section 8.
10. Generated code. The three attestations (read all lines;
    explain load-bearing choices unaided; tests against seeded
    failure fixtures) scale to the generated share, stated in
    the PR description.
11. Honesty. Withdrawn blocks and admitted misses are calibration
    data. They never enter performance conversations. This
    clause is what makes the metrics in section 5 real.
12. Revision. Amendments by charter diff at the quarterly retro;
    clauses that produced no decisions in a cycle are cut.
    Annual full re-ratification.
```

Reading the example against the failure modes: clause 3 exists because this team lost a week to a nine-day thread; clause 5 exists because OPS-214 was deferred into oblivion twice; clause 11 exists because a lead once joked about the "overruled leaderboard" and the false-block rate went to zero for a quarter. Charters are incident history with numbers attached -- that is what makes them followable.

### 6.4 Adoption and revision

Ratify the charter by reviewing it like a diff. Open a PR against the charter file, every reviewer comments under the normal rules, and the revision history becomes the record of what the team agreed and when. A charter that was never reviewed like code was never really adopted.

Keep version 1 short -- the twelve clauses, each with its numbers, in one sitting. The team will be tempted to add process beyond review (standup formats, on-call); refuse, because a charter that governs everything governs nothing well. Amend through the ladder's amendment rung (section 8, L5), which keeps amendments rare, argued, and recorded as diffs.

Review the charter against the metrics once per cycle at the retrospective: clauses that produced no decisions get cut, clauses the metrics contradicted get argued, and the annual re-ratification is where the whole document earns its keep or loses it. Onboarding reads the charter alongside the laws and the catalog -- new reviewers should meet the numbers before they meet the folklore.

### 6.5 Charter decision table

| Situation in a thread | Clause that answers it |
| --- | --- |
| Author asks how fast review must land | 3: response time and handover |
| Reviewer posts a sixth unlabeled preference | 4: nit policy |
| Author wants a security block deferred to a ticket | 5: deferral policy, exclusion rule |
| Migration on a 40M-row table has one reviewer | 6: second-reviewer trigger |
| CI check is crying wolf on a fixture | 7: automation waivers |
| Deadline pressure against a BLOCK | 8: overrides -- deadline is not evidence |
| Stalled thread, three rounds, no convergence | 9: escalation clocks, then section 8 |
| Generated diff, author silent on understanding | 10: attestations |
| Someone jokes about the "overruled leaderboard" | 11: metrics honesty -- stop it that day |
| "The charter says the old SLA" | 12: revision rule -- show the diff |

### 6.6 Charter anti-patterns

Five ways charters die, with the tells:

- The ten-page charter. Every incident added a clause until reading it cost an hour. Tell: nobody can quote clause 9 from memory. Fix: the revision rule cuts clauses that produced no decisions; cut until it fits on two pages.
- The vibe charter. Full of "timely reviews" and "reasonable nits" with no numbers. Tell: two disputes in one week resolve by who cites the charter louder. Fix: every clause gets a number or a named artifact, or it gets deleted.
- The catalog copy. The charter restates severity definitions and finding contracts in worse prose. Tell: the charter's section 2 disagrees with the catalog's section 2. Fix: reference, never restate; the catalog wins substance, the charter spends the local margin.
- The unamendable charter. Ratified at a retreat, guarded by whoever wrote it. Tell: amendments happen in hallways and never become diffs. Fix: the ladder's amendment rung exists precisely so amendment is possible and expensive.
- The charter with immortal waivers. Clause 7 exists, but the waived check from last March is still waived. Tell: "we've been skipping that one for a while" in a thread. Fix: expiry dates that die on schedule, and the waiver list read aloud at the quarterly retro.

## 7. Overriding automation and human reviewers

An override is a decision that a verdict produced by a rule-owned source does not apply here -- and the operative word is "owned". Every verdict in the system has an owner: a linter's verdict is owned by its config, a scanner's by the team that tunes it, a severity label by the catalog's tests as applied by a reviewer, a merge decision by the module owner. Overriding is what happens when the person closest to the evidence concludes that the owner's verdict is wrong for this diff -- and the whole discipline of this section is making that conclusion cheap where it is safe, expensive where it is precedential, and impossible where it is merely tired or hurried.

The charter fixes the constitutional layer. Clause 7 gives automation waivers their shape: waive with expiry, ticket the tool the same day, never waive secret scanning. Clause 8 gives human overrides theirs: module owner or named maintainer only, evidence that a severity test was misapplied only, deadline is not evidence, authors never override. This section is the operational layer under those clauses: which automation can be overridden by whom, what a waiver lifecycle looks like on an ordinary Tuesday, what separates an override from a resolution, what happens when the bot and the human disagree, and what the team owes the tools it overrides -- with decision tables and worked scenarios throughout, because override judgment under pressure is exactly the kind of judgment that needs rehearsal before the pressure arrives.

The asymmetry that organizes everything below: overriding automation is cheap, reversible, and administrative -- a waiver with an expiry, a ticket, a date. Overriding a human is expensive, precedential, and rare -- evidence, a ruling, a record that binds future threads. Overriding evidence is not a thing at all: when the facts change, nobody overrode anybody, the label moved because the world did. Teams in trouble run these gradients backwards -- waiving humans by seniority while bots gate forever -- and section 7.5's precedence stack is the correction. The rest of the section builds the two directions separately, then the collisions between them.

### 7.1 The two questions every override answers

Every override, of a bot or of a person, answers two questions in writing. Skip either and the override is not a decision; it is a mood with authority, and moods with authority are how severity drift got started in the first place (section 2.2, cause 1).

Question one is epistemic: is the verdict wrong on the evidence? Not "inconvenient", not "probably fine" -- wrong, in the specific sense that a named test or a named check, applied to the named facts, produces a different label. "The scanner flagged the sink at api/render.py:88, but the input is cast to an enum two frames up at api/render.py:81, so the taint cannot reach the sink" is question one answered. "It is a false positive, trust me" is question one declined, and declined overrides do not get approved.

Question two is procedural: who owns the rule that produced the verdict, and do they know? The scanner's owner learns from the waiver ticket that their pattern misfires on enum casts, which is how the pattern gets fixed for every future author. The module owner learns from the override record that their BLOCK was contested on evidence, which is how precedent gets made -- or refused, which is also precedent. An override that answers question one but not question two fixes this diff and leaves the rule broken for the next author; an override that answers question two but not question one is politics with paperwork attached.

The two questions share one record requirement, which is why sections 7.3 and 7.4 each carry a record template. If writing the record feels heavy for the decision at hand, that is the cost model working: heavyweight records for heavyweight decisions, and the lighter mechanisms -- a resolution, a config change -- carry lighter or no records. The weight is the signal.

### 7.2 What automation may be overridden, and by whom

Not all automation is one substance, and the fastest way to break a review system is to treat a formatter, a scanner, and a generative reviewer as the same kind of thing. Three classes behave differently under override pressure, and each class gets its own mechanism, its own approver, and its own record.

**Class A: deterministic style and format tools.** Formatters, import sorters, line-length linters -- tools whose verdict is a pure function of the diff and the config. These are not overridden; they are reconfigured. A formatter's opinion about brace placement is not a finding to argue with, it is the team's taste compiled into an executable, which is charter clause 4's nit policy in its strongest possible form: labeled, batched, and enforced by a machine so that no human ever spends a comment on it. The override move is an edit to the tool's config through the normal review process -- which is itself a diff with reviewers, so taste changes happen in the open, argued like any other change. What never happens: arguing the tool's verdict in a thread, or bypassing the check silently. The tool has no feelings to spare and the config change takes ten minutes.

Class A triage rule: if the team reconfigures the same tool more than a few times a quarter, the argument is not with the tool but about the style it encodes -- take the argument to the style guide once, instead of to the config every week. Chronic reconfiguration is drift in taste, and drift in taste gets settled by a ruling, not by attrition.

**Class B: analytic scanners.** SAST, dependency auditors, secret scanning, complexity gates -- tools that pattern-match against known failure classes and are right often enough that their verdicts gate merges. These are overridden by waiver, per charter clause 7: expiry at most thirty days, ticket filed the same day, and two hard edges. First hard edge: secret scanning is never waived -- a flagged secret is not a false positive to argue, it is a fact to rotate, and the rotation is the fix. Second hard edge: an expired waiver is not a renewal; it is a return to gating, and renewal requires new evidence, which means someone re-ran question one in writing.

Within class B, precision varies and the waiver discipline should say so. A dependency auditor that pins a CVE-affected version is near-deterministic, and its waivers are rare and short. A SAST rule matching a taint pattern is probabilistic, and its waivers are where scanner ownership earns its keep. A scanner whose findings are waived more than about one time in five is not being overridden -- it is being ignored, and that ratio belongs on the tool owner's dashboard as the precision metric, with the fix being pattern work rather than more waivers.

Class B triage rule: every waiver names the mechanism by which the finding fails -- sanitized input, test-only path, pinned version, unreachable branch. A waiver whose reason reads "known false positive" without the mechanism is a renewal waiting to happen, because nobody can check the mechanism against the rule's next version.

**Class C: generative reviewers.** Model-based review bots that post findings in natural language. Their outputs are advisory by charter: they never gate a merge, because their verdicts carry no severity test -- a fluent BLOCK from a model is a candidate finding, not a label. The override is simply to not act, and it needs no record. What the bot's findings do get is the section 3 rubric, scored like any reviewer's comment: a candidate finding that scores 5 or 6 is a finding, from an anonymous and tireless reviewer; one that scores 0-2 is noise, and the operator sees the score distribution either way. Section 7.5 gives the precedence rules for when a bot's candidate finding collides with a human verdict.

Class C triage rule: score the finding, not the fluency. A model that writes beautiful comments with 2-of-6 content is failing at its one job, and a terse model whose findings score 5s is the one worth keeping -- the rubric is the only fair referee here, because it scores content rather than provenance (section 4.3's fourth common error, applied to machines).

The class table, for the wall of the team channel:

| Class | Examples | Default stance | Override mechanism | Who approves | Record | Expiry |
| --- | --- | --- | --- | --- | --- | --- |
| A: deterministic style | formatters, import sorters | Comply; reconfigure to change | Config change, reviewed like code | Any reviewer, normal review | The config diff | None needed |
| B: analytic scanners | SAST, dep audit, secret scan | Triage; findings gate | Waiver with expiry, same-day ticket | Check owner or module owner | Waiver record (7.3) | 30 days max |
| C: generative reviewers | model review bots | Advisory; never gate | No action needed | Nobody -- nothing gates | None; rubric score optional | Not applicable |

One boundary cuts across all three classes: automation never overrides a human verdict by default. A CI gate that blocks because a scanner flagged something is carrying a class B verdict, and the waiver path is how it unblocks. A bot comment that says BLOCK is class C and gates nothing, no matter how it is phrased. When a team lets the loudest automation gate by default and requires a human hero to ungate, they have rebuilt the hierarchy backwards -- severity by tooling accident instead of by test -- and the precedence stack in section 7.5 exists to prevent exactly that.

### 7.3 The waiver lifecycle

A waiver is a bounded suspension of a check, and bounded is the operative word: it has an expiry, it has a ticket, it has an owner, and it dies on schedule. Four states, and the discipline is that every waiver sits in exactly one of them at all times:

- Active: within its expiry, the check is suspended for the named finding on the named diff. The owner listed on the record owns the risk.
- Expiring: within seven days of expiry. The owner is notified and either re-evidences -- re-runs question one, in writing -- or lets it die. No action means expiry, by design.
- Expired: the check returns to gating automatically. Nothing needs to happen, which is the design -- nobody has to remember to unwaive, because the unwaiving is the default.
- Retired: the underlying reason no longer exists -- the rule was fixed, the fixture allowlisted, the pattern reconfigured -- and the record is kept for the audit trail.

The record, filled for every waiver without exception:

```text
WAIVER -- tool: ____  check/rule: ____  repo/PR: ____
Finding: [what the tool claimed, one line]
Why wrong here: [the named mechanism -- sanitized input, pinned
  version, test-only path, unreachable branch]
Evidence link: [thread or comment]   Approved by: ____ (owner)
Expiry: YYYY-MM-DD (max 30 days out)   Ticket: ____
Rule version at waiver: ____
Renewals: ____ (each renewal re-runs question one, in writing)
```

Worked example, class B, the common shape:

```text
WAIVER -- tool: secscan  check: sql-injection/taint-001
repo/PR: orbital/billing-api #412
Finding: tainted input reaches db.execute at billing/query.py:91
Why wrong here: input is cast to enum PaymentKind two frames up
  (billing/query.py:74); non-enum values raise before the query.
Evidence link: thread, comment 3   Approved by: @module-owner
Expiry: 2025-03-14   Ticket: SEC-882 (add enum-cast shape to the
  rule's allowlist upstream)
Rule version at waiver: secscan 12.3
Renewals: 0
```

What happens next is the part teams skip. The ticket lands, the rule learns the enum-cast shape, and the waiver retires -- its reason no longer exists. If instead the ticket stalls and the expiry arrives, the check resumes gating on the next run and the author feels it immediately, which is the design working: expired waivers are self-enforcing, because the enforcement is the calendar. The renewal trap from section 6.6 bears repeating operationally: a waiver renewed three times is not a waiver anymore, it is a config-change request wearing a waiver's clothes -- the rule is wrong as written, and the fix is the rule.

Two rules that catch the subtle failures. First, waivers attach to findings, not to repos: "waive taint-001 on billing-api" is how a check dies everywhere at once, while "waive taint-001 on billing-api #412" is what survives an audit. Second, the waiver never travels: a rebase, a refactor, or a copy of the pattern into a sibling file re-triggers the check and needs its own question one -- which is annoying in exact proportion to how often the original waiver was actually wrong.

The register, one row per active waiver, reviewed at every quarterly audit; the columns make the lifecycle states computable instead of remembered:

| Tool | Check | Repo/PR | Mechanism named | Owner | Expiry | Renewals | Ticket |
| --- | --- | --- | --- | --- | --- | --- | --- |
| secscan | taint-001 | billing-api #412 | enum cast two frames up | @module-owner | 2025-03-14 | 0 | SEC-882 |
| depaudit | CVE-2025-1187 | orbital/web #402 | version not reachable from served paths | @lead | 2025-03-02 | 1 | SEC-864 |
| stylelint | declaration-order | orbital/web | (class A -- register lists config diffs only) | -- | -- | -- | -- |

Expiry mechanics, so no team hand-rolls them badly: expiries are dates, not "next quarter" -- a date is checkable, a season is a mood. The register sorts by expiry date, the audit reads the three soonest rows aloud, and renewal means a new record, never an edit to the old one -- the old record stays as the history of what was believed at the time.

### 7.4 Overriding a human verdict

Human overrides are the expensive end of the gradient, and the expense is the feature. Charter clause 8 fixes the who and the what: only the module owner or a maintainer named in the charter; only on evidence that a severity test was misapplied; never on deadline; never the author. This subsection is what those rules mean when a real thread hits them.

First, the distinction the whole subsection turns on: an override is not a resolution. Resolution happens when evidence changes the label -- the reviewer's BLOCK was built on a fact that turns out false ("the flag defaults on" -- it defaults off), anyone may supply that fact, and the label moves because the world moved. No owner, no ceremony, no precedent: the tests did their work on better input. Override happens when the evidence is not in dispute but the owner accepts the risk anyway -- the tests were applied correctly, the merge test genuinely fails, and the owner rules that this diff merges tonight regardless, with their name on it. Resolutions are cheap and common; overrides are rare and precedential. A team that cannot tell them apart treats every pushback as an override, drowns the record in noise, and loses the ability to see either.

The evidence bar, stated negatively because that is how it actually gets tested:

- Seniority is not evidence: the owner's rank produced the ruling, not the reason.
- Deadline is not evidence: the calendar is what the hotfix workflow in the workflows file exists for, and deferral (charter clause 5) is what release pressure uses instead.
- Volume is not evidence: four people agreeing is one opinion with a chorus.
- "We always do it this way" is not evidence: it is folklore asking to be checked against the charter, and half the time the charter says the opposite.

What IS evidence: a named test applied to named facts producing a different label -- "the merge test asks about user-visible failure and this endpoint is internal-only, so the tests produce WARN" -- or a fact about the diff that nobody had when the label was written. Evidence is the kind of thing a stranger could check from the thread in a minute, which is the same checkability the rubric demands of findings.

The interview: five questions an owner walks before ruling. One -- which test produced the original label? Two -- what evidence says it was misapplied? Three -- is this a resolution (label moves on new facts) or an override (label stands, risk accepted)? Four -- would this ruling, applied to the whole class as precedent, be sane? Five -- am I the owner of this surface per the charter, or just the loudest person present? Question three is the fork: "resolution" means the owner says so and the thread resolves without ceremony; "override" means questions one, two, and four had better have answers, because the record is about to make them permanent.

The record:

```text
OVERRIDE RULING -- PR #____  surface: ____
Original verdict: ____ by ____ (test named: ____)
Contested on: [the evidence, one line, with links]
Ruling: [resolve | override] -- new verdict: ____
Owner: ____   Date: ____
Precedent: [the quotable sentence, or "none -- diff-specific"]
Charter decision log: [link]
```

Worked example, filled -- and note that it resolves rather than overrides, because most contested verdicts should:

```text
OVERRIDE RULING -- PR #388  surface: orbital/ledger-api
Original verdict: BLOCK by Lena (merge test -- the retry loop
  has no cap; a ledger outage pins the worker pool)
Contested on: the loop runs in a sidecar with a five-second
  supervisor restart; INC-204 shows the supervisor absorbing
  this exact pattern without pool exhaustion
Ruling: resolve -- new verdict: WARN (cap the loop this week;
  the supervisor makes it WARN-shaped, not BLOCK-shaped)
Owner: @module-owner   Date: 2025-02-19
Precedent: sidecar retry loops are judged with the supervisor's
  restart behavior as part of the blast radius
Charter decision log: charter-log#41
```

Read that record for what it is not: nobody was overruled. The reviewer's test application was correct on the facts she had; the supervisor fact was missing; the label moved on evidence, which is a resolution -- and the record says so, which protects the reviewer's false-block rate (section 5, M-3) from a withdrawal she does not deserve. The precedent sentence is the part that outlives the thread: the next sidecar retry loop starts from that ruling instead of relitigating it, which is the entire return on the record's cost.

Refused overrides get records too, and the refusal is the cheaper document:

```text
OVERRIDE RULING -- PR #391  surface: orbital/session-store
Original verdict: BLOCK by Deshawn (merge test -- default-on
  purge cutoff moved 60 days)
Contested on: "release train leaves Thursday"
Ruling: refused -- deadline is not evidence (charter clause 8);
  the deferral path or the hotfix workflow carry schedule
  pressure, not the override record
Owner: @module-owner   Date: 2025-02-21
Precedent: refusals on deadline grounds are quotable as-is
Charter decision log: charter-log#43
```

A refusal record matters because it ends the thread's ladder climb at the correct rung (section 8) and because refusals are how the charter stays real: a team that never records a refusal is a team where every owner ruling is a yes, which is another way of saying the record is decorative.

Three doors are easy to confuse under pressure, so the table:

| You are holding... | The door | Who walks through it | What it costs |
| --- | --- | --- | --- |
| A fact the first reviewer lacked | Resolution (7.4) | Anyone | The label moves; M-3 counts a withdrawal |
| Evidence a test was misapplied | Owner override (7.4) | Module owner only | A record and a precedent |
| A conviction the rule itself is wrong | Amendment (section 8, L5) | Anyone, via charter diff | The quarterly amendment process |

### 7.5 When automation and humans disagree

Four collision shapes, each with a settled answer. The answers are not per-thread negotiable; they are the policy, with charter clauses 7 and 8 as their constitutional text.

**Bot blocks, human passes.** The scanner's finding is contested on evidence, and the waiver path (section 7.3) is the only road. The human who passes owns the outcome until expiry -- that is what the "approved by" line on the waiver record means. What is forbidden: silencing the check in config without a waiver record (the silent suppression, section 7.8), and waiting out the thread until the deadline excuses the block. The scan does not get tired; that is the whole reason it is trusted with the gate.

**Bot passes, human blocks.** The human wins on the record, full stop -- the scanner's pass is one input, not a verdict, and a named test outranks a pattern match. The obligation that keeps this honest: the false-negative ticket goes in the same day, because a scanner that misses a real BLOCK-shaped defect is broken in the direction nobody watches. The reviewer's finding text goes into the ticket verbatim; scanner owners calibrate on misses the same way they calibrate on waiver ratios.

**Generative bot's candidate finding versus a human verdict.** Nothing gates; both are advisory until a human adopts one. The bot's finding is rubric-scored: at 5 or above it is a finding the human either adopts -- with the bot cited as co-author, which the thread says plainly -- or refutes on evidence; below 5 it is noise the operator's dashboard absorbs. The failure mode to police is deference in both directions: humans who dismiss bot findings because a bot wrote them, and humans who defer to bot findings because sounding rigorous is cheap for a model. The rubric referees because it scores content, not provenance.

**Bot against bot.** Two scanners disagreeing is a configuration conversation, not a review thread. The tie goes to the more precise tool for gating, the ticket goes to the integration owner, and the author merges or waits per the gate outcome. The thread never becomes the place where two regexes fight.

Miniature, the first collision shape done wrong and then right:

```text
Wrong:  "secscan blocked it, nothing I can do, talk to platform."
Right:  "secscan's taint-001 fires on query.py:91; the input is
        enum-cast at line 74, so the taint cannot reach the
        sink. Waiver filed with that mechanism and a ticket to
        the scanner owner; I own this until the waiver expires."
```

The precedence stack, for the day every collision arrives at once:

- Evidence beats catalog tests: a fact the tests did not have moves the label without ceremony.
- Catalog tests beat owner rulings: the owner rules on whether a test was misapplied, not on whether the diff feels scary.
- Owner rulings beat automation: the surface's owner can waive or override; the tool cannot rule.
- Automation beats nothing: it is the floor of the stack, the input that provokes judgment, never a rival rung.

When people skip rungs of that stack -- "the scanner blocked it, so it is blocked" -- they are inverting it, and section 2.2's cause 1 is the diagnosis: the machine's verdict substituted for the judgment the machine exists to provoke. The correction is always the same and always unfashionable: name the test, walk the evidence, decide on the record.

### 7.6 Worked override scenarios

Eight scenarios, each with the wrong moves named, because the wrong moves are what happen under pressure. The ruling sentences are the deliverable -- each written to be quoted in the next thread like this one.

**O-1: the scanner false positive, handled correctly.** SAST flags taint reaching a sink; the input is enum-cast two frames up. Wrong move one: argue in the thread and merge when the gate times out. Wrong move two: suppress the rule repo-wide "just for this pattern". Correct: waiver with a thirty-day expiry, same-day ticket, the rule learns the enum shape, the waiver retires. Ruling sentence: "Scanner taint rules yield to a named sanitizer two frames up -- waive the instance, ticket the rule, never the repo."

**O-2: the style gate versus the hotfix.** The formatter gate blocks a hotfix branch because a generated file on the branch will not format clean, and the incident clock is running. Wrong move: waive the formatter for the repo -- there is no waiver mechanism for class A at all, which the team will rediscover mid-incident. Correct: the hotfix workflow (workflows file) carries the bypass with its own record, and the formatter issue is fixed on main in the follow-up that workflow already schedules. Ruling sentence: "Class A tools reconfigure or fix forward; incident bypasses go through the hotfix record, never through waivers."

**O-3: the deadline BLOCK.** A WARN on a migration is real, the release train leaves in three hours, and the author asks the maintainer to "just override it". Wrong move: the maintainer overrides because the train leaves -- clause 8's exact prohibition, immortalized in a record. Correct: the maintainer asks the resolution-or-override question. If evidence exists that the test was misapplied, resolve and merge. If not, deferral (charter clause 5) turns the WARN into a ticket with a trigger date before the next train, which is what the deferral machinery is for. Ruling sentence: "Deadlines route through deferral or hotfix, never through override; override needs a misapplied test, not a schedule."

**O-4: the bot found what the human missed.** The review bot posts a candidate finding -- a cache key missing tenant scope -- that scores 6 on the rubric: location, mechanism, fix, anchor. The human reviewer already approved. Wrong move one: ignore it because bots over-flag. Wrong move two: silently fix it without saying the bot caught it, which costs the team the calibration signal that the bot earns its keep. Correct: the reviewer adopts the finding as a BLOCK -- their own label now, with the bot cited as co-author -- the author fixes, and the operator's dashboard logs a hit. Ruling sentence: "Bot findings are scored, not weighed: 5-plus is a finding whoever wrote it, and adoption is on the record."

**O-5: the owner is not the owner.** A BLOCK on the auth surface is contested, and the nearest maintainer -- who owns the payments surface, not auth -- offers to rule. Wrong move: accept the ruling because seniority feels like jurisdiction. Correct: charter clause 8 names the ruling power, and clause 6's second-reviewer triggers already cover auth surfaces; the payments maintainer's opinion enters the thread as a comment, not a ruling. Ruling sentence: "Rulings come from the surface's owner or nobody; proximity is not jurisdiction."

**O-6: the waiver that ate the check.** The quarterly audit finds taint-001 waived on eleven open PRs, each with its own ticket, and the rule's precision problem is unfixed a quarter in. Wrong move: renew all eleven and move on. Correct: the renewals trigger the config-change rule from section 7.3 -- three renewals means the rule is wrong -- so the scanner owner ships the precision fix or the team retires the rule deliberately, and the eleven waivers resolve as part of that change. Ruling sentence: "A rule waived everywhere is a rule nobody believes; fix the rule or retire it in the open."

**O-7: the expired waiver mid-incident.** During an incident, the fix branch trips a check whose waiver expired last week, and the incident commander wants it gone. Wrong move: a retroactive waiver with hand-waved evidence. Correct: the hotfix workflow's incident bypass carries the record, and the dead waiver's original ticket gets escalated the same day -- an incident blocked by an expired waiver is the audit finding the audit exists to find. Ruling sentence: "Incidents route through the hotfix record; a dead waiver failing during an incident is an audit finding with a paging light on it."

**O-8: the advisory bot and the missing second reviewer.** The bot posts a candidate finding about tenant scoping on a surface where no second reviewer was assigned, and the first reviewer is not confident either way. Wrong move: approve because nothing gates. Correct: the candidate finding scores 6, which triggers the charter's second-reviewer clause for security surfaces (clause 6); the second pass is scoped to that question. Ruling sentence: "A 6-of-6 bot finding on a gated surface is a trigger for the clause that was already there, not a new kind of veto."

### 7.7 The override decision table

| Situation | Mechanism | Who decides | Record | Expiry or follow-up |
| --- | --- | --- | --- | --- |
| Formatter or linter verdict contested | Reconfigure the tool | Any reviewer, via config diff | The config PR | None |
| Scanner finding is wrong here | Waiver plus same-day ticket | Check owner or module owner | Waiver record (7.3) | 30 days max; dies automatically |
| Secret scanning fired | Rotate the secret | Nobody decides -- it is a fact | Incident record | Rotation completes first |
| Scanner missed a real defect | False-negative ticket | The blocking reviewer files | Ticket with finding text | Scanner owner triages |
| Human BLOCK, new fact arrives | Resolution -- label moves | Anyone supplies the fact | Thread; M-3 counts it | Precedent if the class repeats |
| Human BLOCK, test misapplied | Owner override | Module owner of the surface | Override record (7.4) | Precedent sentence logged |
| Human BLOCK, owner refuses | Refusal record | Module owner | Refusal record (7.4) | Quotable at the next attempt |
| Deadline against any verdict | Deferral or hotfix workflow | Author plus owner, per charter 5 | Deferral terms or hotfix record | Trigger date or incident retro |
| Bot finding versus human verdict | Rubric-score the bot finding | The human reviewer | Thread | Operator dashboard |
| Bot versus bot disagreement | Configuration conversation | Tool owners | Ticket | Not a review thread |

### 7.8 Override anti-patterns

Six ways override policy dies, with tells and fixes -- the same shape as sections 2.5 and 6.6, because every layer of this file ends in a table of failure modes.

- The immortal waiver. Covered in 6.6 and 7.3; the tell here is audit-specific: the waiver register has entries older than the current charter version. Fix: expired waivers auto-unwaive, and the audit reads the list aloud quarterly.
- The silent suppression. The CI config edit that turns a check off with no waiver record, because "it was obviously a false positive". Tell: a check's history shows config commits where waiver records should be. Fix: config changes that disable gating carry the waiver record in the commit message, so the record travels with the diff.
- The precedent creep. One deadline override, ruled with the best intentions, cited by three authors next sprint as "the maintainer did it in February". Tell: override records whose evidence field says "release train". Fix: clause 8's refusal is recorded too -- a refused override with the reason is as valuable as a granted one, and both live in the log.
- The bot shield. A human who disagrees with a human BLOCK hides behind the scanner -- "nothing I can do, CI says no" -- converting a judgment they could make into a verdict they can blame. Tell: waiver-or-override decisions routed to whoever can least make them. Fix: the precedence stack read aloud; if you own the surface, the judgment is yours and so is the record.
- The override leaderboard. Someone tracks who got overruled most this quarter, as a joke, and the false-block rate goes dark -- the honesty-clause failure from section 5.5 in its most common form. Tell: the joke. Fix: stop it the day it starts (charter clause 11), with one sentence of why: withdrawn blocks are calibration data, not score.
- The audit that never runs. Every rule above assumes the quarterly waiver-and-override audit happens. Tell: nobody can say how many waivers are active. Fix: the audit is a named person's twenty minutes -- register, override log, renewal counts -- read at the retro, one line each into the charter decision log.

The audit checklist, in full:

```text
QUARTERLY OVERRIDE AUDIT -- date ____  auditor ____
Active waivers: ____   expiring within 30 days: ____
Renewed 3+ times: ____ (each becomes a config-change request)
Expired and returned to gating: ____
Overrides granted: ____   refused: ____
Resolutions mislabeled as overrides: ____ (re-read 7.4)
Scanner waiver ratios: [per tool]   False-negative tickets: ____
Dead tickets behind live waivers: ____
Rulings promoted to charter amendments: ____
```

The audit feeds three places, which is what makes it worth the twenty minutes: the charter decision log gets the rulings and refusals; section 5's metrics get the false-block count and the waiver ratios; and the tool owners get their precision numbers. An audit whose output goes nowhere is the audit that never runs, one quarter later.

### 7.9 The tool operator's side of the contract

Override policy is half a contract; the other half is what the team owes the tools, because a scanner whose false positives are waived forever and whose false negatives are never reported is a scanner nobody has any reason to improve. Operators get four obligations, kept in the charter's clause 7 annex where the team maintains one:

- Ticket every contested verdict, with the finding text verbatim and the evidence that un-named it -- waiver records and false-negative reports are the scanner's only training signal.
- Publish the ratio: findings posted, waived, and confirmed, per check, per quarter; a check waived more than it is confirmed is failing in public and deserves a precision ticket, not quiet resentment.
- Version the rules: a scanner rule that changes behavior says so in its release notes, because a waiver granted against rule version 12 does not necessarily survive rule 13 -- the waiver record carries the version for exactly that reason.
- Answer the tickets: a waiver with a ticket that has been open for two quarters is not a process, it is a monument, and the audit counts those too.

The same contract runs in reverse for generative reviewers, scaled to their advisory role: operators publish the score distribution of their bot's findings (the rubric makes this measurable), retire prompt patterns that produce 0-2 noise, and treat a 6-of-6 bot finding that a human missed as the product working -- which means the operator's success metric is adopted findings per quarter, never comments posted. That last sentence is section 3.1's lesson wearing an operator's badge: count quality, not volume, or the tool will learn to make volume.

### 7.10 The override archive

The archive is append-only and boring, which is the point: every waiver record, every override and refusal, every audit line, in one place with dates. It feeds the charter decision log (clause 12's "clauses that produced no decisions get cut" needs the archive to know which is which), the quarterly metrics (M-3's withdrawals and the waiver ratios both come from here), and onboarding (a new reviewer reads the last quarter's refusals and learns the charter's teeth faster than from the charter itself).

The archive's one rule beyond append-only: records are never edited. A waiver that turned out to be wrong gets a superseding record, and the wrong one stays -- the history of what the team believed, and when it stopped believing it, is calibration data of exactly the kind the honesty clause protects.

## 8. The disagreement resolution ladder

A thread stalls when two verdicts both survive the evidence: each reviewer can re-derive their label from the diff, the tests, and the facts in the thread, and the labels still differ. That is the moment the disagreement has stopped being about the diff and started being about the rules -- which test applies, what a clause covers, whether a precedent from another thread binds this one. The disagreement resolution ladder is the ordered procedure for those moments: seven rungs that convert an argument into a ruling, an amendment, or an escalation, without volume, without seniority theater, and without the merge sitting hostage while two people type past each other.

The charter wires the ladder in at two points. Clause 9's escalation clocks send a stalled thread to the ladder after three rounds without convergence; clause 12 routes charter amendments through the ladder's amendment rung (L5), which keeps changes rare, argued, and recorded as diffs. The workflows file handles speed and handover; the FAQ handles the recurring personal questions ("what if the senior reviewer is wrong?"); the ladder handles the structural case: disagreement that evidence cannot settle because the rules themselves are ambiguous at this spot.

What the ladder replaces is worth naming, because every unmanaged team runs its own secret version: the loudest voice, the most senior voice, the most persistent voice, or whoever the author is most afraid of. Those mechanisms produce convergence without correctness -- threads end because someone got tired, not because anything was settled -- and their rulings are unrecorded, so the same argument is repurchased at full price every quarter. The ladder's trade is the opposite: disagreement is cheap to have and expensive to leave unresolved, because every rung has a timebox and every climb ends in a record.

### 8.1 What the ladder is for

The ladder resolves process disagreement: which severity label the tests produce, which clause governs, whether precedent binds. It does not resolve design disagreement -- that is what the parking-lot rule (section 4.1) is for; a pagination debate gets a ticket, not a climb -- and it is not a venue for people problems, which belong to the charter's owners and, where needed, to management. A ladder climbed to exhaust an opponent is the weaponized-ladder anti-pattern (section 8.6), and facilitators watch for it.

The connection to section 2.6's distinction: drift does not survive re-derivation and gets a structural counter; disagreement does survive re-derivation and gets evidence. The ladder starts where the evidence route ends. When both reviewers have supplied their facts (L1) and named their tests (L2) and the labels still differ, the thread has found a genuine ambiguity in the team's rules -- and ambiguity found in a live thread is the cheapest kind, because it comes with the exact case attached. Rungs L3 through L6 exist to turn that case into a ruling the next thread starts from.

What the ladder is not for: harassment dressed as procedure, speed (a timebox bounds cost, it does not force agreement), and relitigating rulings. Precedent is not challenged by climbing again -- it is cited, and if it is wrong, L5 amends it. The climb that opens by re-arguing a recorded ruling is a config change request in disguise, and the scribe sends it there.

Three outputs, and nothing else: a ruling (L4), an amendment (L5), an escalation (L6). A climb that ends without one of the three was a conversation -- which is fine, conversations resolve most threads -- but it was not a ladder climb, and the scribe does not record it as one. The distinction keeps the decision log meaningful: it holds rulings, not threads.

### 8.2 The rungs

Seven rungs, each with an entry condition, an exit condition, a timebox, an artifact, and a named failure mode for skipping it. The table is the map; the rungs below are the terrain.

| Rung | Name | What settles it | Timebox | Artifact |
| --- | --- | --- | --- | --- |
| L0 | Self-check | Your own verdict, re-derived | 10 minutes | None, or a posted correction |
| L1 | Evidence into the thread | The missing fact | 1 business day | Thread comments |
| L2 | Name the test | Which catalog test applies | 1 business day | Named tests in the thread |
| L3 | Charter lookup | Clause or prior ruling | 1 business day | Cited clause or log entry |
| L4 | Maintainer ruling | The surface owner's call | 2 business days | Ruling record (7.4) |
| L5 | Amendment | The rule itself, changed | Quarterly retro, or urgent charter PR | Charter diff |
| L6 | Org escalation | Cross-team and policy conflicts | 1 week | Escalation memo |

**L0: Self-check.** Before any climb, re-derive your own verdict from the diff and the named test, alone -- the same discipline the silent first pass applies before a session. Re-read the catalog test you are claiming; half of disagreements end here because one side was applying a remembered rule rather than the written one.
- Entry: any disagreement, before your second reply.
- Exit: you find you were wrong and post the correction (that is a resolution, and it counts in M-3), or your verdict stands on the named test and you move up.
- Timebox: ten minutes.
- Skip-failure: threads that jump past L0 argue from positions nobody has re-derived, which is how six-round stalemates are manufactured.

**L1: Evidence into the thread.** Supply the fact the other reviewer lacked -- the flag's default, the table's size, the endpoint's audience, the incident link. Most disagreements die here, and cheaply: one reviewer had a fact the other did not (cause 2), the fact lands in the thread, and the label moves because the world moved.
- Entry: L0 stands, both verdicts named.
- Exit: the facts change a label -- a resolution, no ceremony -- or they do not, and the disagreement is confirmed to be about the rules, not the diff.
- Timebox: one business day.
- Skip-failure: without the facts in the thread, every rung above is speculation with seniority, and the ruling that eventually lands is unreproducible by anyone who was not there.

**L2: Name the test.** Each side names the catalog test producing its label and applies it, in writing, to the facts now in the thread. This rung localizes the disagreement: either the parties are applying the same test differently (an interpretation question -- move up), or they are applying different tests (a priority question -- usually resolvable by walking the tests in order, merge then signature then action, as the catalog specifies).
- Entry: facts settled, labels still differ.
- Exit: one side concedes on the named test, or both tests stand applied and the disagreement is confirmed interpretive.
- Timebox: one business day.
- Skip-failure: unnamed tests make every rung above unrunnable -- you cannot check the application of a test nobody named, which is why the name-the-test rule (section 2.2, cause 1) is also the ladder's load-bearing rung.

**L3: Charter lookup.** Check the charter's clauses and the decision log before asking any human anything. Most "ambiguous" cases were already ruled -- the sidecar retry precedent, the deadline refusal, the purge-cutoff ruling -- and citing the log entry ends the thread in one comment.
- Entry: test application genuinely ambiguous, or either party suspects precedent exists.
- Exit: a ruling or clause found and cited -- the thread ends with the citation -- or none found, and the climb goes to L4.
- Timebox: one business day.
- Skip-failure: relitigating settled rulings repurchases the argument at full price and teaches the team that the log is decoration; the log's whole value is that arguments are paid for once.

**L4: Maintainer ruling.** The surface's module owner rules resolve-or-override using the interview and record from section 7.4, and the ruling sentence enters the decision log as quotable precedent. This is the first rung where a person outranks the argument -- which is exactly why four rungs of evidence-gathering stand between a disagreement and this person's authority.
- Entry: no applicable clause or prior ruling.
- Exit: a ruling recorded; either party may propose L5 if the ruling reveals the rule itself is wrong.
- Timebox: two business days, per the escalation clocks (charter clause 9); an unanswered ruling request escalates to the maintainer's manager, not to the loudest thread participant.
- Skip-failure: rulings from anyone but the surface's owner are the O-5 anti-pattern -- proximity is not jurisdiction, and a wrong-owner ruling sets precedent nobody else has to follow.

**L5: Amendment.** The ruling revealed that the rule is wrong, not the application: the tests produce a label everyone agrees is bad policy for this class. Change the rule, through the charter diff (clause 12) or, where the rule lives in the catalog, through the catalog's amendment process -- and until the diff merges, the old rule applies, because a team that works around its own charter is building the folklore layer that vibe charters grow under (section 6.6).
- Entry: an L4 ruling whose sentence says "the tests produce X here, and X is wrong as policy."
- Exit: charter diff merged, or rejected with a recorded reason -- both are clean ends.
- Timebox: the quarterly retro by default; immediately by charter PR when the ambiguity is gating real merges.
- Skip-failure: workaround accumulation -- each thread improvises a private exception, the charter and the practice diverge, and the next new reviewer learns the folklore by collision, which is the exact failure clause 1 exists to prevent.

**L6: Org escalation.** The disagreement is cross-team, or two charters conflict, or the ruling collides with org policy. The climb goes to the process owner or architecture council with the complete record -- every rung's artifact attached -- and the merge waits or proceeds under the interim agreement of both surface owners, in writing.
- Entry: an L4 ruling contested across teams, or two charters disagreeing about the same surface.
- Exit: an org-level ruling, or a new interface contract that removes the ambiguity.
- Timebox: one week.
- Skip-failure: cross-team standoffs fought inside a PR thread, with the merge hostage to an argument the thread's participants have no authority to settle.

One reading note: the rungs are a ladder, not a menu. A thread arrives at L3 only by passing through L0, L1, and L2 -- not because the process loves ceremony, but because each rung's output is the next rung's input, and a ruling made without the facts (L1) and the named tests (L2) is a coin flip with a title.

### 8.3 The five rules of the ladder

Five rules govern every climb. They are short because they are enforced by the scribe, not by memory.

1. One rung at a time. No skipping, and no rung revisited after its exit condition is met. Skipping is the tell that the climber wants leverage, not resolution -- and the scribe names it, once, without ceremony.
2. Evidence travels. Every rung-up carries the links: the thread, the named tests, the cited clause. A climb that arrives at L4 without the thread's facts is not a climb, it is a re-run, and the owner sends it back to L1.
3. Timeboxes are owned by the clock, not the loudest. Anyone may move a thread up when its timebox expires; the clock is neutral, which is what keeps cause 4 (anchoring) and cause 6 (fatigue) out of the climb.
4. Changes are spoken. As in sessions (section 4.1), a verdict that changes mid-climb is recorded as a change: "B moved NOTE to WARN after the log-entry citation." Silent convergence is measurement loss, and spoken changes are calibration data.
5. Every climb ends in the record. Ruling, amendment, or escalation -- the scribe writes the closing artifact, and the thread does not close without one. A climb that ends in silence happened for nothing, and the next thread will pay for it.

### 8.4 A worked climb

One climb, end to end, so the rung transitions are visible. The diff: a partner-facing endpoint cuts its default page size from 200 to 50; the PR description says "smaller default pages, per the gateway memory budget." One reviewer files WARN, the author answers, the thread stalls at two rounds -- which is charter clause 9's cue.

The material the climb starts from:

```text
Finding (WARN): the default page size change is an API contract
change for partners who paginate with defaults; partner scripts
that read page boundaries will silently see 4x fewer items per
call. Change: keep 200 as the default, expose the memory budget
as a max limit instead.

Author reply: "50 is what the gateway team asked for; partners
can pass limit=200 explicitly if they care."
```

L0, both parties, alone: the reviewer re-derives WARN from the action test -- the author can act (one default), and the consequence is named (partner scripts read fewer items). The author re-derives their position and finds it is not a verdict about the finding but a report of a constraint: the gateway team's budget. Both post their re-derivations, which costs two comments and surfaces the real disagreement: is the budget a fact that changes the label (L1 territory) or a policy the finding should work around (L4 territory)?

L1: the reviewer posts the missing fact -- the gateway budget memo says "max 500 per page," which caps the ceiling and says nothing about defaults. The author's constraint is real but does not force the default; the label survives on the named facts. One comment, one link, and the disagreement is now clean: not about facts.

L2: the reviewer names the action test, as above. The author names a different principle -- "the gateway owns its budget" -- which is not one of the catalog's tests, and saying so out loud (politely) is the rung's whole work: the author's position cannot be produced by the merge, signature, or action tests applied to this diff. The tests produce WARN. But the author's constraint points somewhere the tests do not reach: an inter-team policy question about who owns default page sizes. That is charter territory, not test territory.

L3: the scribe checks the charter and the decision log. No clause covers default page sizes; no prior ruling exists; the closest log entry -- "partner-API absolutes are WARN unless the merge test fails" (from the C-03 exercise, section 4.4) -- supports the label but does not settle the ownership question. L3's exit: nothing found, climb to L4.

L4: the module owner for the partner API walks the interview from 7.4. Question three's answer is neither resolve nor override -- it is "the rule does not cover this surface," so the ruling creates precedent rather than applying it:

```text
LADDER RULING -- PR #441  surface: orbital/partner-api
Disagreement: WARN (contract change via default) vs author
  position (gateway budget constraint)
Rungs walked: L0-L3; no clause, no prior ruling
Ruling: WARN stands -- defaults are partner-visible contract,
  and the budget caps the max, not the default. The gateway
  ownership question is real and goes to the interface doc.
Owner: @module-owner   Date: 2025-03-04
Precedent: default parameter changes on partner surfaces are
  contract changes and take the action test at full weight;
  gateway budgets bound ceilings, not defaults.
Charter decision log: charter-log#47
```

The climb cost four comments, two days, and one ruling. The unmanaged version of the same thread -- two people typing, the author's manager consulted in a hallway, the label quietly downgraded to unblock -- costs the same four comments and produces nothing the next thread can start from. The precedent sentence is the payoff: the next default-change PR on a partner surface opens with the ruling cited, and the argument is never repurchased.

One fork worth showing: had the owner believed the tests themselves produce the wrong answer for all partner surfaces -- "defaults are never contract changes" as policy -- the ruling would have said so and the climb would have continued to L5 with a charter diff, because that is a rule change, not a case ruling. The owner's actual ruling stayed inside the tests, so it stopped at L4.

### 8.5 The ladder decision table

| Situation in the thread | Start at | Why |
| --- | --- | --- |
| Your second reply would repeat your first | L0 | Re-derive before repeating |
| "You must have missed X" | L1 | The fact goes in the thread, not in a DM |
| Both sides cite different severity tests | L2 | Walk the tests in order before escalating |
| "Isn't this the thing we ruled on in January?" | L3 | Cite the log entry and close |
| Genuinely new ambiguity, facts and tests settled | L4 | The owner's jurisdiction, with the record |
| The ruling's answer is "the rule is bad for this class" | L5 | Charter diff, not private exceptions |
| Two teams, two charters, one surface | L6 | No thread participant can settle it |
| Thread stalled three rounds, no convergence | L4 via clause 9 | The clock did the moving, not the volume |
| Author under deadline, verdict contested | L0 for the label; clause 5 for the clock | Deadline never picks the rung |

### 8.6 Ladder anti-patterns

Six ways climbs go wrong, with tells and fixes. Facilitators read this list before every calibration session, because sessions are where the habits surface.

- The skip-to-L4. Escalation as the first move -- "let me just get the owner to settle this" -- with the facts and tests never posted. Tell: ruling requests that arrive without thread links. Fix: rule 2; the owner returns unclimbed requests to L1, every time, which makes skipping expensive instead of attractive.
- Camping. A thread parked at L3 for a quarter, "waiting on the ruling." Tell: climbs whose L3 lookup is older than two sprints. Fix: timeboxes are owned by the clock (rule 3); anyone moves a camped thread up, and the quarterly retro reads the camped list aloud.
- The weaponized ladder. Rung-ups used to exhaust: every author comment answered with a procedural move, the climb itself the punishment. Tell: climbs with more process comments than evidence comments. Fix: the scribe records the ratio and the facilitator names it; a ladder is for settling, not for grinding.
- Veto stacking. Collecting senior yeses instead of climbing -- three offline "agrees" presented as settlement. Tell: "several people concur" with no thread record. Fix: agreement that is not in the thread does not exist; the climb continues until a rung's artifact lands.
- Ladder theater. Climbing without recording: rulings made in standups, precedents that live in memory. Tell: the decision log has no entry for a dispute everyone remembers. Fix: rule 5 -- the thread does not close without the artifact, and the retro audits closed threads against the log.
- The delay ladder. Timeboxes used to run out a deadline-driven author: climb slowly, let the train leave. Tell: climbs whose pace correlates with the author's schedule pressure. Fix: the escalation clocks run both directions -- an author may accelerate any timebox to the owner with one comment, and the charter's deferral path (clause 5) handles the train regardless of where the climb stands.

### 8.7 The disagreement record and what precedent means

The record is the climb's product, and one format serves all three outputs -- the differences are one field:

```text
DISAGREEMENT RECORD -- PR #____  surface: ____
Parties: ____ (verdict/test) vs ____ (verdict/test)
Rungs walked: [L0 L1 L2 ...] with artifacts [links]
Output: [ruling | amendment | escalation]  by ____  date ____
The quotable sentence: ______________________
Decision log: [link]
```

What precedent means, precisely, because the word gets misused in both directions. A ruling binds the class of cases it names -- "default parameter changes on partner surfaces" -- until an amendment changes it. It does not bind by analogy stretched past its sentence, and it does not bind at all if the thread's facts were material to it; a ruling made on an internal-only endpoint does not silently cover public ones. When precedent's reach is disputed, that dispute is itself a climb: cite the sentence, argue the boundary at L2, and let L4 or L5 settle whether the sentence extends.

The decision log is the charter's working memory, and it gets read in three places: at L3 lookups (its whole purpose), at the quarterly retro (where rulings that produced no follow-on decisions propose their own retirement, mirroring clause 12's rule for charter clauses), and at onboarding -- a new reviewer who reads the last two quarters of rulings arrives calibrated on exactly the cases this team actually fights about, which is a better use of their first week than any document written in advance.

### 8.8 Async and cross-time-zone climbs

Distributed teams run the same ladder with three adjustments. Timeboxes run in the surface owner's business days, and the scribe states the zone when the climb reaches L4, so nobody discovers the clock was set to a hemisphere they do not live in. One comment per rung is the discipline: async climbs fail by ping-pong -- four short comments where one complete rung artifact would do -- so each rung-up is one self-contained comment with its links attached. And the record is the climb: an async team that writes complete rung artifacts can run the whole ladder without a single synchronous meeting, because the artifacts are the climb; the meeting version is just the artifacts written faster.

The one thing async cannot replace is the silent first pass (section 4.1), which is a sessions concern rather than a ladder concern -- but the same structure applies: written verdicts before written reactions, in the shared document, with the reveal in the doc's history. Teams that collapse that structure into video calls get the anchoring they built the structure to prevent.

### 8.9 Ladder metrics

Four numbers, computed quarterly from the decision log, read as hypotheses the way section 5.5 prescribes:

- Time-to-ruling: median business days from first disagreement to recorded output. Healthy: three or fewer. Above a week means the timeboxes are fiction or the owner queue is a bottleneck -- the fix is load, not policy.
- Rung distribution: the share of climbs ending at each output. Healthy: most threads end before the ladder (plain resolutions), most climbs end at L1-L2, a minority at L4. More than about a third of climbs at L4 means the charter has gaps the decision log is papering over -- schedule an amendment cycle.
- Reopen rate: rulings reopened within a quarter of being recorded. Healthy: near zero. A high rate means rulings are unclear in their sentences, not that the team is quarrelsome -- the fix is the quotable-sentence discipline, not more authority.
- Amendment yield: L5 climbs per cycle, and which clauses they touch. Zero for two cycles running means the charter may be overfit to old fights; more than a few per cycle means the charter was written to be ignored. Either tail is a charter problem, not a people problem.

The metrics share section 5's guardrails exactly: never per-person, never in performance conversations, always annotated with case mix before the retro reads them. A ladder whose metrics become a leaderboard has already been weaponized -- the metrics exist to keep the machinery honest, and the honesty clause (clause 11) covers them without being asked twice.

## 9. Cross-references to the rest of the skill

This file is one layer of a stack, and its authority is deliberately partial: it governs the distribution of verdicts across a team, not the verdicts themselves. Everything in it assumes the layer below and hands off to the layer beside. The seams were stated in section 1; this section is the seam map made operational -- where each recurring question routes, what this file defers to each sibling for, and the reading order each role should take on their first pass through the skill.

The map, by the questions that actually arrive in threads:

| When a thread asks... | Route to | What that layer fixes that this file does not |
| --- | --- | --- |
| "Is this BLOCK or WARN?" | Rule catalog, section 2 | The three severity tests (merge, signature, action) and their definitions -- this file only governs their uniform application |
| "What must a finding contain?" | Rule catalog, finding contract | The required shape and rule IDs (F-xx) -- section 3 scores quality, the catalog defines sufficiency |
| "Can I see a finding done perfectly?" | Findings library | Complete worked findings end to end, with the diff context attached |
| "How do I say this without starting a war?" | Communication library (P-01 to P-59) | Phrasing: evidence-first comments, genuine questions, deferral language -- this file governs what to say, not the sentences |
| "Who reviews next, and how fast?" | Workflows file, section 11 | Ordering, timeboxing, handover, the hotfix route -- this file's charter clause 3 points there for the mechanics |
| "Why does severity follow the diff?" | Laws file (Law 4, Law 11) | The principles underneath: the author is not the code; taste does not gate |
| "What do I tell a new reviewer on day one?" | FAQ file | The recurring personal questions, answered without a meeting |
| "Why do our verdicts disagree?" | This file, section 2 | The seven causes and their counters |
| "Is this comment good enough to post?" | This file, section 3 | The rubric and its bands |
| "How do we align the team cheaply?" | This file, section 4 | The exercises and their keys |
| "Are we drifting?" | This file, section 5 | The metrics and their bands |
| "What are our local numbers?" | This file, section 6 | The charter and its twelve clauses |
| "Can we skip the scanner?" | This file, section 7 | Waivers, overrides, the precedence stack |
| "Who settles this?" | This file, section 8 | The ladder and its rungs |

Reading orders, by role, for the first pass through the skill:

- New reviewer: laws for the principles, catalog for the tests and the finding contract, this file's sections 3 and 4 for the rubric and one exercise, communication library for phrasing, then this file's section 6 to read the team charter. Total: an afternoon, and the exercises happen live in their first month.
- Lead or calibration facilitator: this file end to end, then the charter's decision log, then section 5's procedure against the last quarter's records. The facilitator's working set is sections 2, 4, 5, and Appendix A.
- Module owner or maintainer: section 7.4 for the override interview and record, section 8.2 for the L4 rung, charter clauses 8 and 9 for the clocks. The ruling record and the refusal record are the two documents this role writes most.
- Tool operator (scanner or bot): section 7.2 for the class model, section 7.9 for the operator contract, section 7.5 for the collision rules. The waiver register and the score distribution are the operator's dashboards.
- Charter scribe: section 6.2 for the clause templates, section 8.7 for the record format, the charter decision log as the source of amendments. The scribe is the person who makes the rest of this file true by writing things down.

The boundaries, stated as negatives so nobody searches here in vain: this file does not define severities (catalog section 2), does not phrase findings (communication library), does not order the workflow (workflows file), does not restate rule text (catalog), and does not settle what the charter's clauses mean on a specific surface -- that is what rulings and the ladder are for. Where this file and the charter conflict, the charter wins on team-local numbers; where this file and the catalog conflict, the catalog wins on substance; where this file and the laws conflict, the laws win on principles. The order of precedence is short enough to memorize: laws, catalog, charter, this file's operational defaults.

## 10. Maintenance notes

This file is machinery, and machinery decays without an owner and a schedule. The lead owns the file; the scribe proposes changes from the decision log; the quarterly retro reviews it against the metrics in the same sitting where the charter is reviewed, because the two documents drift together -- a charter amendment that changes clause 5's deferral terms invalidates a metrics band or an exercise answer within a quarter, and only a shared review catches that.

The update triggers, each with the section it touches:

- Recurring rulings: when the same precedent sentence is cited three times, promote it into the worked examples (sections 2.3, 7.6, 8.4) or the exercise keys -- the file should teach with the team's actual fights, not with invented ones.
- Charter amendments: any change to clauses 5, 7, 8, or 9 requires re-reading sections 6 through 8 and the Appendix A checklist in the same edit, because those sections restate the clauses' consequences.
- Metrics band changes: a quarter of data that moves a healthy band (section 5.4) updates the band and the drift reads together -- a band changed without its drift read is a number without a story.
- New drift causes: section 2.2's seven are the observed set, not the closed set; a new cause enters with a mechanism, a tell, a counter, and a miniature, or it does not enter.
- Exercise wear: an exercise that has run three times with no splits stops teaching and gets a replacement diff; the answer keys are re-walked against the current catalog whenever the catalog changes.
- Override and ladder changes: any clause 7, 8, or 9 change re-opens sections 7 and 8, and the decision tables are re-checked row by row -- tables age faster than prose because nobody re-reads a table they have skimmed once.

The changelog discipline: every change is a dated line in the version history below, with the section touched and the trigger that caused it. The file changes by diff, reviewed like any diff, so the ratification habit the charter teaches (section 6.4) applies to its own reference material.

```text
VERSION HISTORY (append-only)
Date        Sections touched   Trigger
2025-03-01  all                Initial composition: sections 1-6, appendices A-B
2025-03-15  7, 8; C, D, E      Override policy, ladder, extended examples,
                               rollout plan, metric walkthroughs added;
                               triggers: clause 7/9 amendments, first quarter
                               of metrics data
```

Deprecation rules, so the file stays two pages shorter every year than it wants to be: examples that no longer match the current catalog get replaced, not edited in place -- an example whose score would change under the current rubric is teaching the wrong rubric, and the fix is a new example with the old one moved to the version history's graveyard line. Metrics that stopped producing actions for two consecutive quarters are retired (section 5.6's annual rule), and their retirement is recorded, because a metric someone might revive deserves a note saying why it died. Charter clauses that get cut take their charter-section prose with them in the same edit.

The maintainer's checklist, run before any revision ships:

- Every internal anchor resolves, and every cross-file path points at a file that exists.
- Every scored example still scores the same under the current rubric and the current catalog.
- Every decision table is consistent with the prose around it -- the tables are what people quote, so the tables go last, deliberately, after the prose they summarize has been checked.
- No paragraph duplicates another: after an amendment, search the file for the amended topic's key phrases, because repetition is how files rot.
- The TOC matches the headings, character for character in the anchors.

Known limits, stated so the file can be trusted honestly: the agreement targets in section 2.4 are percent-based and uncorrected for chance, which is honest at small samples and worth replacing with chance-corrected statistics as the program matures; the metrics in section 5 are only as good as the disposition habit (section 5.3), and a quarter of bad records invalidates a quarter of bands; the exercises age as the team's diff mix changes, and an exercise that stops producing splits is measuring the team's familiarity with itself; and every number in the filled examples -- the Orbital charter, the worked quarters, the incidents -- is invented but concrete, chosen to be checkable rather than true, so no reader should mistake any of them for this team's history.

One standing invitation that doubles as a standing warning: when a section of this file stops matching what the threads show, the threads are the evidence and the section is the hypothesis, and the file yields to the threads -- but only through the amendment process, never through quiet divergence, because quiet divergence is the folklore layer starting again.

## Appendix A. The one-page calibration checklist

The whole file compressed to one page, each line pointing back at the section that earns it. Print it, tape it inside the team channel's description, and let the pointers do the teaching.

Before posting a finding (section 3):

- Location named -- file, function, wrong state (3.2).
- Claim checkable by a stranger in a minute (3.2).
- The author can start the fix without asking anything (3.2).
- The consequence named: user, incident class, cost, or catalog test (3.2).
- Severity from a named test, never a feeling (2.2, cause 1).
- Band check: 5-6 post, 3-4 rewrite, 0-2 convert or drop (3.3).
- Thirty-second version: the six questions in 3.5.

Before labeling severity (section 2):

- Merge test first: does tonight's merge cause a user-visible failure? (2.3)
- Signature test second: a past incident class, with the link (2.3).
- Action test third: can the author act without asking? (2.3)
- One BLOCK gates the thread; the rest support it (4.2, C1-d).
- The calendar is not a test: name the INC reflex if it is speaking (2.2, cause 3).
- Grade the diff, not the author (2.2, cause 5; Law 4).

Before overriding anything (section 7):

- Which class is the tool -- A reconfigure, B waiver, C score (7.2)?
- Waiver: mechanism named, owner named, expiry dated, ticket filed (7.3).
- Secret scanning is never waived -- rotate (7.2, clause 7).
- Human verdict: resolution or override? (7.4)
- Deadline, seniority, volume, folklore -- none of them evidence (7.4).
- The surface's owner rules, or nobody does (7.6, O-5).
- The record, even for refusals (7.4).

Before escalating or climbing (section 8):

- Re-derive your own verdict first (L0).
- The missing fact goes in the thread, not in a DM (L1).
- Both tests named before any rung above L2 (L2).
- Charter and decision log checked before any human asked (L3).
- One rung at a time; evidence travels; the clock owns the timebox (8.3).
- The climb ends in a ruling, an amendment, or an escalation -- never silence (8.3).

Monthly (section 4.6):

- One blind replay, one line recorded (D-1).
- One pair swap with a debrief sentence (D-2).
- The ten-comment self-audit, one rewrite (D-3).
- One glance at the metrics: anything left its band? (5.6)

Quarterly (sections 2.4, 4.1, 5.3, 7.8):

- Blind re-review protocol: six to ten diffs, silent first pass, splits discussed (2.4).
- Metrics tally from records, case mix annotated, three actions with owners (5.3).
- Charter reviewed against the metrics; dead clauses cut (6.4, clause 12).
- Override audit: waiver register, override log, renewal counts (7.8).
- Decision log read; rulings that produced nothing propose their retirement (8.7).
- Session cadence check: monthly below target, quarterly once calibrated (4.1).

Annually (sections 5.6, 6.4):

- Retire metrics that stopped producing actions (5.6).
- Full charter re-ratification (clause 12).
- Exercise set rotated; answer keys re-walked against the current catalog (10).

Session day (section 4.1):

- Diff picked before its thread was examined; mixed types across sessions.
- Silent first pass, verdicts revealed side by side, no silent changes after.
- Most junior speaks first; most senior speaks last.
- Splits only; one question per split: which test produces your label?
- One ruling sentence per split, into the decision log.
- One takeaway, one intervention, one owner, one date.

Red flags in your own threads (section 2.5):

- Severity justified with adjectives.
- Second reviewers who never disagree.
- Verdicts that move when the audience does.
- Friday-evening approvals.
- Same defect, different labels by author.
- Findings nobody can re-derive from the thread.

If any line above is false in your threads for two weeks running, that line's section is your next calibration session's diff.

## Appendix B. Glossary

The working vocabulary of this file, defined as the file uses it. Where a term is load-bearing elsewhere in the skill, the entry points there instead of restating.

- **Action test.** The third catalog severity test: can the author act without asking a follow-up? Walked in section 2.3; part of the ordered triple this file assumes throughout.
- **Agreement, exact.** The share of calibration diffs on which all reviewers produce identical labels (section 2.4). Target: 70 percent or above on merge-gating decisions.
- **Agreement, within-one-label.** The share of diffs where every reviewer sits within one adjacent label of the others -- BLOCK/WARN adjacent, WARN/NOTE adjacent, BLOCK/NOTE not. Target: 90 percent or above (section 2.4).
- **Amendment rung (L5).** The ladder rung that changes the rule instead of applying it, through a charter diff (section 8.2; charter clause 12).
- **Anchoring.** Drift cause 4: the first verdict on a thread becomes the reference point later reviewers adjust from (section 2.2). Counter: the silent first pass.
- **Audience effects.** Drift cause 7: severity inflating when leadership watches and softening where no record exists (section 2.2). Counter: the thread-of-record clause.
- **Band.** A rubric total's action range: 5-6 post, 3-4 rewrite, 0-2 convert or drop (section 3.3). The band table can be overruled by the necessary-zero rule (section 3.4, Q-9).
- **Blind replay.** Drill D-1: re-reviewing your own merged diff from the description alone, then comparing with the thread you actually wrote (section 4.6).
- **Blind re-review protocol.** The quarterly measurement: six to ten stripped diffs, three reviewers, silent first passes, agreement computed, splits discussed (section 2.4).
- **Blind round.** Any exercise or review variant with author and reviewer names stripped, aimed at relational severity (section 2.2, cause 5).
- **BLOCK.** The label a severity test produces when tonight's merge causes a user-visible failure. One BLOCK gates the thread; the rest support it (section 4.2, C1-d).
- **Case mix.** The distribution of diff types and risk surfaces a reviewer receives, annotated before metrics are read (section 5.5). Comparing reviewers without it is comparing weather stations.
- **Charter.** The team-local agreement that fixes what the org-level rules leave open (section 6). Tightens the catalog, never loosens it.
- **Charter decision log.** The append-only record of rulings, refusals, and amendment decisions (sections 6.2, 8.7). The charter's working memory and the ladder's L3 lookup table.
- **Class A / B / C automation.** Deterministic style tools (reconfigure), analytic scanners (waive with expiry), generative reviewers (score, advisory) -- section 7.2's trust model for tooling.
- **Coverage statement.** What an approval asserts: what was read closely, scanned, run (charter clause 2). The anti-fabrication device for "LGTM".
- **Deferral.** A WARN turned ticket under five terms -- ticket, owner, trigger date, PR link, re-block clause -- with the security and data-exposure exclusions (charter clause 5). Measured by M-5.
- **Disposition.** A finding's recorded outcome: fixed, deferred, resolved-by-evidence, left-as-nit (section 5.3). No disposition, no metric.
- **Drift.** The systematic component of verdict divergence -- patterned by author, hour, audience, or calendar -- as distinct from ordinary disagreement (section 2.6).
- **False-block rate (M-3).** Blocks withdrawn or downgraded on evidence, divided by blocks posted. Healthy at 10-20 percent; near zero is a warning, not a trophy (section 5.2).
- **Finding rate (M-1).** Labeled findings per completed review, compared within diff type (section 5.2).
- **Handover.** Passing a review that cannot be finished with attention to another reviewer with a partial coverage statement, instead of approving on fumes (charter clause 3; workflows section 11).
- **Hair trigger.** The pattern of blocks as guesses: false-block rate above 30 percent, often with an elevated BLOCK share (section 5.2).
- **Honesty clause.** Charter clause 11: withdrawn blocks, admitted misses, and session errors are recorded without blame and never enter performance conversations. The precondition for every metric in section 5.
- **Ladder.** The seven-rung disagreement resolution procedure (section 8): self-check, evidence, named test, charter lookup, ruling, amendment, org escalation.
- **Merge test.** The first catalog severity test: does merging tonight cause a user-visible failure? Walked in section 2.3; the test most often shortcut by adjectives.
- **Name-the-test rule.** Before posting BLOCK or WARN, name the catalog test that produced it; no test, no label (section 2.2, cause 1). Also the ladder's L2.
- **NOTE.** The lowest labeled severity -- a real finding with no gate weight, distinct from a nit (section 5.2).
- **Nit.** A taste comment, labeled as such, batched, capped at three per review (charter clause 4). Measured by M-4; nits hiding inside WARNs are a severity problem in style clothing.
- **Override.** The surface owner's recorded decision to accept a risk the tests correctly identified (section 7.4). Rare, precedential, never on deadline, never the author.
- **Parking-lot rule.** Design debates get a ticket; the session or thread stays on verdicts (section 4.1).
- **Precedence stack.** Evidence over catalog tests over owner rulings over automation; automation beats nothing (section 7.5).
- **Precedent.** A ruling that binds the class of cases its sentence names, until amended (section 8.7). Cited, not relitigated; extended only through a climb.
- **Pushback rate.** The share of blocks the author contests on evidence -- the companion read that makes the false-block rate interpretable (section 5.2).
- **Re-derivability.** The test that separates disagreement from drift: can the verdict be reconstructed from the diff, the tests, and the thread by someone who was not there? (Section 2.6.)
- **Record completeness.** The share of merge records carrying full dispositions; 95 percent or above before any other metric is read (sections 5.3, 5.4).
- **Refusal record.** The recorded denial of an override, with the reason -- as valuable as a granted ruling (section 7.4).
- **Resolution.** A label that moves on new facts, available to anyone, no owner or ceremony required (section 7.4). Most contested verdicts are resolutions wearing override costumes.
- **Rubber stamp.** Near-zero finding rates on substantial diffs, blocks never withdrawn because blocks are never posted (section 5.2).
- **Ruling.** The recorded outcome of a split (session, section 4.1) or a climb (ladder, section 8.4): one quotable sentence, into the decision log.
- **Severity mix (M-2).** The distribution of findings across BLOCK, WARN, NOTE, read against case mix (section 5.2).
- **Signature test.** The second catalog severity test: does the defect match a past incident class? Walked in section 2.3.
- **Silent first pass.** Verdicts written before reading anyone else's -- in sessions, high-stakes reviews, and second-reviewer passes (sections 2.2, 4.1).
- **Silent suppression.** Disabling a check by config edit without a waiver record (section 7.8). The immortal waiver's fast lane.
- **Thread of record.** The channel where severity is decided, regardless of who is watching (section 2.2, cause 7).
- **Timebox.** A clock-owned bound on a review or a rung, enforced by anyone, owned by the calendar rather than the loudest participant (charter clause 3; section 8.3).
- **Waiver.** A bounded suspension of a check: finding-scoped, mechanism-named, owner-approved, expiring by date, ticketed the same day (section 7.3; charter clause 7).
- **WARN.** The middle severity: real and necessary, not tonight's gate (section 5.2).
- **Within-one-label agreement.** See "Agreement, within-one-label" -- the realistic headline number for a calibration program (section 2.4).

## Appendix C. The extended example set: Q-7 through Q-10

Section 3.4 ships six scored examples; with these four, the rubric's example set is ten, and the set now covers every shape the band table acts on -- including the band edge that arithmetic gets wrong. Same drill as section 3.4: cover the walk, score it yourself, then compare. The examples are new diffs, not retreads of section 3.4's, so the set can be run blind in a single session (the scoring drill at the end of this appendix).

**Q-7 (score: 5).**

```text
WARN -- worker.py:212 reads retry_budget once at worker startup,
so a config change lands only after a restart; during the last
rollout, stale budgets kept dropping messages for an hour.
Read the budget per batch instead.
```

Walk: Specific 2 -- file, line, and the wrong state (the budget is read once per worker lifetime where the behavior wants it per batch), checkable in a minute. Actionable 1 -- "read the budget per batch" is a direction, not a design: where the new value comes from, how a change is noticed, and which test pins it are all left to the author. Necessary 2 -- the consequence is named with an observed instance: an hour of dropped messages during a rollout. Band 5: the rewrite is one line, which is the 5 band's whole personality -- "config values already hot-reload through the settings bus (worker.py:44 uses it for pool_size); subscribe the same way and assert in config_test.py that a budget change propagates within one batch" closes the last gap and posts at 6.

**Q-8 (score: 4).**

```text
The billing webhook is not protected against replays and this
will matter someday -- we should handle it better.
```

Walk: Specific 1 -- "the billing webhook" names the object but not the wrong state: which handler, which check is absent, what a replay looks like on this endpoint. Actionable 1 -- "handle it better" is the 0-actionability of "fix this" wearing a softer coat: no design, no pattern, no test. Necessary 2 -- "will matter someday" is vague phrasing over a real anchor the reviewer never wrote down: unprotected webhook handlers are the INC-187 class, double-charges from provider retries. Two ends vague, the middle real: total 4, band says rewrite, and the rewrite replaces both vague ends with the concrete middle -- "The webhook handler at billing/hooks.py:40 processes every POST without checking the provider event ID; providers retry unacknowledged deliveries, so one outage replays into double charges (INC-187). Store the last event ID and return 409 on repeats, the way payments/listener.py:77 does." Both ends land at 2; the comment posts at 6.

**Q-9 (score: 3, and the band edge).**

```text
invoice.py:210 builds the customer name with string
concatenation -- an f-string would be cleaner and faster.
```

Walk: Specific 2 -- file, line, mechanism, and a checkable claim about what the code does. Actionable 1 -- the replacement is named but not the scope: does the pattern repeat at line 214, 222, 260? Necessary 0 -- nothing changes an outcome anyone cares about: the concatenation is correct, the speed claim is unmeasured at this call rate, and "cleaner" is taste. Arithmetic says 3 and band 3-4 says rewrite -- but the boundary rule in section 3.3 overrules the arithmetic: necessity cannot be fixed by a rewrite, because the missing ingredient is a consequence that does not exist, and inflating one to justify the post is the exact move the boundary rule forbids. The correct disposition is demote: a labeled nit at best, or a linter-config item if the team's style prefers f-strings wholesale. Q-9 earns its place because teams keep resurrecting it: the score is 3, and the rubric still says do not post.

**Q-10 (score: 6, phrased as a question).**

```text
Is migration 042 safe to run before the Sunday batch window?
CREATE INDEX on events (40M rows) without CONCURRENTLY holds the
write lock for the build, and migration 041 shows the pattern
this repo already uses. If running it in the window is the plan,
say so in the PR and this drops to a note.
```

Walk: Specific 2 -- the migration, the table, the row count, the missing flag, all checkable against the migration file. Actionable 2 -- the fix is named (CONCURRENTLY, with the 041 precedent), and the alternative that would satisfy the reviewer is named too. Necessary 2 -- the cost is a write lock during a named window, which makes the priority decidable instead of mood-based. It is phrased as a question and scores 6, which is the point: the rubric scores content, not sentence type (section 4.3's fourth common error), and a question that carries location, mechanism, fix, and cost outscores most declarative findings. It also collapses gracefully -- if the author's answer is "the window is the plan," the question becomes a note without anyone losing face, which is what a finding shaped as a question offers and a demand shaped as a finding does not.

The new four in one table:

| Example | S | A | N | Total | The lesson it carries |
| --- | --- | --- | --- | --- | --- |
| Q-7 | 2 | 1 | 2 | 5 | Direction is not design; name the mechanism and the test |
| Q-8 | 1 | 1 | 2 | 4 | Vague ends, real middle: the rewrite writes the middle down |
| Q-9 | 2 | 1 | 0 | 3 | Band 3 with necessary 0: demote, never inflate |
| Q-10 | 2 | 2 | 2 | 6 | Question form, finding content: content is what is scored |

The scoring drill, for running the full set of ten blind: the facilitator strips the scores and the walks, hands out all ten in random order, and every participant scores them silently in fifteen minutes. The reveal plots each example's scores on the wall; the teaching material is the spread, not the answer. A spread of one point on an example is normal anchoring noise; a spread of two points means the dimension anchors are not shared yet, and the fix is the dimension definitions in section 3.2 read aloud against the disputed example; a spread of three or more on the same example twice in a row means the group is scoring tone, and section 4.3's fourth common error is the session's takeaway. The drill closes by scoring one live finding from the team's own week, because the point of practicing on invented diffs is to be faster on real ones.

## Appendix D. The first-quarter rollout plan

For a team starting calibration from nothing. Four months from zero to steady state, one new mechanism per month, every mechanism referenced elsewhere in this file so nothing here requires inventing. The plan's one non-negotiable is its order: records before metrics, honesty before metrics, severity before quality before diagnosis -- each stage's output is the next stage's input, and reordering the plan reorders its failure modes (see the end of this appendix).

Prerequisites, checked before month 0 begins:

- The merge record template from section 5.3 exists, with dispositions, and reviewers agree to fill it.
- A monthly forty-five-minute slot exists on the calendar for sessions (section 4.1), protected like any other review surface.
- A scribe and a facilitator are named -- not necessarily the lead, and per section 4.1, deliberately not the most senior person in the room.
- The honesty clause (charter clause 11) is drafted and will be ratified first, in month 0, because every later measurement depends on it.

Roles and time costs, so nobody agrees to a plan nobody budgeted:

| Role | Steady-state commitment | Peak (month 3) |
| --- | --- | --- |
| Facilitator | 1 hour per session, monthly | 3 hours (protocol plus session) |
| Scribe | 30 minutes per session; 20 minutes for the quarterly audit | 2 hours |
| Every reviewer | 1 session per month; 15 minutes of drills | 1 hour (blind re-review) |
| Lead | Charter review and metrics read, quarterly | Half a day |

Month 0: records and rules, before any measurement. The team fixes the record habit first (section 5.3's warning is that no metric survives missing dispositions), ratifies charter version 1 in one sitting using the twelve-clause template (section 6.2), and adopts two rules that cost nothing and pay immediately: the name-the-test rule (section 2.2, cause 1) and the coverage-statement shape (charter clause 2). Nothing is measured this month. The failure this month prevents is computing metrics on records that are half dispositions and half memory -- a baseline built on noise that the team will then spend a quarter defending.

Month 1: severity. The team runs exercise C-01 (section 4.2), which teaches the three tests on a diff where the tempting answer is wrong, and starts drill D-1 (blind replays, section 4.6) as a personal habit. The monthly metrics glance (section 5.6) answers exactly one question: did anything leave its band? The month's deliverable is the session record (section 4.5) with at least one ruling sentence in the decision log -- evidence that the session produced something quotable rather than a mood.

Month 2: quality. The team runs C-02 (section 4.3), scores its own live findings against the rubric, and runs the ten-comment self-audit (D-3). The waiver register (section 7.3) goes live, even if it has one row. The first partial-quarter metrics tally is computed and explicitly labeled baseline -- annotated, case mix noted, no conclusions drawn (section 5.5's small-samples rule: nobody's numbers are read individually yet).

Month 3: diagnosis. The team runs C-03 (section 4.4), then the blind re-review protocol (section 2.4), then the first full quarterly metrics read with the worked-table shape from section 5.3. The charter is reviewed against the metrics in the same sitting (section 6.4), the override audit runs (section 7.8), and the retro closes with at most three actions, each with an owner and a date (section 5.5's metric-theater rule). Month 3 ends with the team at the cadence the file prescribes: sessions monthly until calibrated, quarterly after; drills ongoing; metrics quarterly; charter reviewed against metrics each cycle.

Steady state, from month 4 onward:

- Sessions: monthly while agreement sits below the section 2.4 targets, quarterly once above, and always within a week of a severity-1 incident (section 4.1).
- Drills: D-1 monthly per reviewer; D-3 when anyone's numbers look odd; D-2 as a rotation, one pair per month.
- Metrics: the quarterly tally and retro read; the monthly one-question glance; the annual retirement pass (section 5.6).
- The ladder and override records: appended as they happen, audited quarterly (sections 7.8, 8.7).

Three worksheets the rollout needs, filled by hand, kept in the charter's directory:

```text
CHARTER DRAFT WORKSHEET (month 0)
Clause 1 severity source: [reference to catalog tests] ____
Clause 2 coverage statement shape: ____________________
Clause 3 clocks: first response ____  complete ____  handover?
Clause 4 nit policy: batched, capped at ____
Clause 5 deferral terms + exclusions: __________________
Clause 6 second-reviewer triggers (conditions, not feelings):
  ____  ____  ____
Clause 7 automation waivers: expiry ____  never-waived: ____
Clause 8 human overrides: who ____  evidence bar ____
Clause 9 escalation clocks: ____ / ____ / ladder after ____
Clause 10 generated-code attestations: __________________
Clause 11 honesty clause: ratified? ____  date ____
Clause 12 revision rule: cadence ____  cut rule ____
```

```text
SESSION AGENDA (45 minutes, sections 4.1 and 4.5)
00-05  Facilitator: diff on screen, rules restated, junior first
05-15  Silent first pass (or pre-work verified)
15-20  Reveal: verdicts side by side; no silent changes
20-40  Splits only: one question per split -- which test?
40-45  Rulings to scribe; one takeaway; one intervention; owner
```

```text
ROLLOUT RETRO TEMPLATE (end of month 3)
What the records showed: ____________________
What the blind re-review showed (exact / within-one): ____ / ____
Which causes were diagnosed: ____________________
Actions carried (max 3, owner, date): ______________
What we drop next quarter: ____________________
```

Rollout failure modes, each with its tell:

- Skipping month 0. Metrics computed on half-empty records produce bands the team argues with for a quarter. Tell: the first tally has more questions than numbers. Fix: go back a month; the plan's order is the fix.
- Ratifying the charter after the metrics. A metrics program without the honesty clause measures fear. Tell: false-block rate reads zero in the first quarter. Fix: clause 11 first, always; section 5.1's warning is the reason.
- Three exercises in one week. Calibration fatigue is real and produces compliance, not calibration. Tell: verdicts converge suspiciously fast by session three. Fix: one exercise per month; the plan's cadence exists for this.
- Scoring individuals from day one. The program becomes surveillance and the honesty clause dies. Tell: reviewers asking who is "worst" in the table. Fix: aggregate only, annotate case mix, and name the rule aloud (section 5.5).
- The pilot that never ends. Two reviewers "piloting" calibration for three quarters while the team waits. Tell: no session record newer than a quarter. Fix: either the whole team rolls in or the pilot is honestly cancelled; limbo is the one state the plan does not survive.
- Month 3 as graduation. Treating the first quarterly read as done, after which everything stops. Tell: the month-4 calendar is empty. Fix: steady state is scheduled in month 3, in the same sitting as the retro.

You are calibrated when -- the checks that say the rollout took:

- Within-one-label agreement sits at 90 percent or above on the protocol (section 2.4), and the splits that remain trace to causes with counters, not to adjectives.
- The false-block rate sits in its 10-20 percent band and is nonzero -- blocks are being tested by evidence, and admitting a withdrawal costs nothing visible (sections 5.2, clause 11).
- Rulings get cited in live threads without anyone asking (L3 lookups, section 8.2), which is how you know the decision log became memory instead of decoration.
- Sessions still produce splits. A team that agrees instantly about everything is not calibrated; it is polite, and politeness is cause 5 wearing a lanyard (section 2.2).
- A new reviewer's first-month findings mostly score 5 or 6 on the rubric without coaching (section 3), because onboarding met the rubric before it met the folklore (section 6.4).

## Appendix E. Metric computation walkthroughs

Section 5.2 gives the formulas and section 5.3 gives the quarterly table; this appendix shows the arithmetic end to end, first for one reviewer and then for the team rollup, so the first person to compute the numbers does not have to invent conventions under time pressure. Every input is invented; the conventions are the point, because conventions are what make two quarters comparable, and comparability is the only thing that turns "are we drifting?" into an answerable question.

### E.1 The quarter's raw record

```text
REVIEWER: Sam   Quarter: Q1 2025   Team: orbital/web
Reviews completed: 22      Records complete: 22/22
Comments posted: 71
Labeled findings: 34   (BLOCK 5, WARN 17, NOTE 12)
Nits (labeled, batched): 30
Blocks withdrawn or downgraded on evidence: 1   (of 5 posted)
Pushback: 2 of 5 blocks contested by the author on evidence
Deferrals: 4   (all ticket-linked)   Closed by trigger: 3
Case mix: 14 feature, 4 migration, 2 generated, 2 docs-only
```

### E.2 Step zero: record completeness

- Check: records complete 22 of 22 = 100 percent, above the 95 percent gate in section 5.4.
- Verdict: the rest of the numbers may be read. Had the gate failed, the quarter's correct output is a record-hygiene fix and nothing else -- reading metrics on incomplete records produces bands the team argues with instead of acts on (section 5.3).

### E.3 Finding rate (M-1)

- Inputs: labeled findings 34, reviews completed 22.
- Division: 34 / 22 = 1.545...
- Rounding: one decimal, per convention -- 1.5 findings per review.
- Band: 0.5 to 3 for feature work. Sam's case mix is 64 percent feature (14 of 22), so the feature band applies directly; the four migrations and two generated-code reviews are annotated, not excluded.
- Verdict: mid-band, nothing to act on. The drift reads that would matter -- near zero on substantial diffs, or above 6 per review -- are nowhere in sight.

### E.4 Severity mix (M-2)

- Denominator: labeled findings only, 34. Nits never enter this metric; that is what makes the share meaningful.
- BLOCK share: 5 / 34 = 0.147, rounded to whole percent -- 15 percent.
- WARN share: 17 / 34 = 0.500 -- 50 percent.
- NOTE share: 12 / 34 = 0.353 -- 35 percent.
- Check: 15 + 50 + 35 = 100. The shares must sum to 100 after rounding; when they do not, a rounding convention slipped (see E.9) and the table gets recomputed before anyone reads it.
- Band: BLOCK 10-25, WARN 40-60, NOTE 25-45 -- Sam is mid-band on all three, and the case-mix annotation (two security surfaces in the feature set) is the footnote, not the headline.

### E.5 False-block rate (M-3)

- Inputs: blocks posted 5, withdrawn or downgraded on evidence 1.
- Division: 1 / 5 = 20 percent.
- Band: 10-20 -- at the top edge.
- Small-denominator warning: five blocks means one withdrawal moves the rate twenty points, so the honest read is "20 percent, denominator too small to alarm anyone." Report it, mark it, and lean on the companion metric.
- Companion read, the pushback rate: 2 of 5 blocks were contested by the author on evidence. Authors do test Sam's blocks -- which is exactly what makes a nonzero withdrawal believable rather than alarming, and what a zero rate with zero pushback would not be (section 5.2's fear read).
- What would change the read next quarter: zero withdrawals alongside lost pushbacks is the honesty-clause check (clause 11); three withdrawals on the same volume is the hair-trigger signature and a blind round (section 5.2).

### E.6 Nit ratio (M-4)

- Inputs: labeled nits 30, total comments 71.
- Division: 30 / 71 = 0.4225 -- 42 percent.
- Band: 20-40 -- one point above the top edge, which is a glance, not a finding.
- Cross-check before reading anything into it: 30 nits across 22 reviews is about 1.4 per review, well under the charter's batch cap of three, so the ratio reflects batch shape, not taste-audit volume. The pitfall list (section 5.5) pairs M-4 with M-1 deliberately: a reviewer whose finding rate is healthy and whose nits are batched is not the taste-audit pattern, whatever the raw percentage says.

### E.7 Deferral follow-through (M-5)

- Inputs: deferrals 4, closed by trigger 3, unlinked 0.
- Division: 3 / 4 = 75 percent.
- Band: 70 percent or above -- inside, near the edge.
- Denominator note: all four deferrals carried tickets. Had one been unlinked, the honest rate is 3 / 5 = 60 percent -- below band -- because an unlinked deferral counts as a failure by definition (section 5.2), and the fix is the ticket, not the arithmetic.

### E.8 The team rollup

Two reviewers, same quarter, so the rollup can show what pooling does and why case-mix annotation comes before any per-person read:

| Reviewer | Reviews | Findings | B/W/N | Blocks | Withdrawn | F-rate | B-share | FB-rate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Sam | 22 | 34 | 5/17/12 | 5 | 1 | 1.5 | 15% | 20% |
| Jo | 18 | 52 | 12/26/14 | 12 | 3 | 2.9 | 23% | 25% |
| Pooled | 40 | 86 | 17/43/26 | 17 | 4 | 2.2 | 20% | 24% |

- Pooled finding rate: 86 / 40 = 2.2, inside band -- but Jo's 2.9 sits at the edge, and the first check is case mix: twelve of Jo's eighteen reviews were migrations, which run higher by band definition. The annotation is the difference between "Jo is a gate" and "Jo got the migration queue."
- Pooled BLOCK share: 17 / 86 = 20 percent, mid-band. Jo's 23 percent is inside the 10-25 band once the migration and generated-code mix is on the table.
- Pooled false-block rate: 4 / 17 = 24 percent -- above the 20 top edge, and the honest read is thread-level, not statistical: two of Jo's three withdrawals trace to the same SAST rule misfiring on fixtures, which is an override story (section 7.3) wearing a metrics costume. Metrics propose, threads dispose (section 5.3, step 4).
- What pooling hides: both rates. No pooled number ever appears in the retro without the per-reviewer table beside it and the case-mix column attached -- pooled-only reporting is how drift hides in averages (section 5.5, case mix).

### E.9 Conventions

- Rates to one decimal, shares to whole percent, and the shares re-checked to sum to 100 before the table circulates.
- Never round into a band: 20.4 percent is outside a 10-20 band even though it rounds to 20. The honest read is "at the edge," and the action is a glance next month, not an intervention this one.
- Below ten in the denominator, the metric is noise wearing decimals: report it, mark it, and read the companion metric instead (M-3 with pushback rate, M-4 with M-1).
- Case mix is annotated before any per-person number is read; pooled numbers get the mix column or the read is disqualified.
- Every band violation goes to the retro as a hypothesis with thread links attached -- the arithmetic ends where the evidence begins (section 5.3, step 4).

### E.10 What the walkthrough shows

The whole computation is fifteen minutes for one reviewer and an afternoon for the team, by hand, per section 5.3's estimate. The arithmetic is trivial and deliberately so: the hard parts are the conventions (which make quarters comparable), the companion reads (which make single numbers honest), and the discipline of ending at hypotheses. A team that can do this by hand can also notice when the script that automates it starts disagreeing -- and per section 5.3, the manual version stays documented even after automation, because the quarter after a bad one is exactly when tooling breaks.

## Appendix F. Facilitator session scripts

Scripts for the three exercises, minute by minute, written to be read aloud from. They encode section 4.1's mechanics so that a first-time facilitator does not have to improvise the structure and facilitate the content at the same time -- improvising both is how sessions become conversations with a clock. Adjust the words to the room; keep the clock, the order, and the one-question rule.

### F.1 Script for C-01, severity assignment (45 minutes)

```text
Pre:   silent vote sheets completed per section 4.2
00-03  Facilitator: "One sentence of purpose: the tempting
       answer here is wrong, and we are here to watch the tests
       out-argue the vibes. Junior voices first, every split."
03-08  Tally the vote sheets; put the labels on the board per
       candidate (C1-a through C1-d), no names attached
08-28  C1-a first: one question, per split -- "which test
       produces your label?" Walk merge, signature, action in
       order. Rule on the record; scribe takes the sentence.
28-36  C1-b: re-vote alone first (the anchoring check from the
       answer key), then discuss only the movement
36-41  C1-c and C1-d: fast rulings -- deprecation is a nit here,
       and the missing test supports the one BLOCK, not stacks
41-45  One takeaway, one intervention, one owner, one date;
       scribe reads the rulings back before closing
```

Notes for the facilitator: the C1-a discussion is where the session's real ruling lives -- whether a default-on destructive first run at 03:00 satisfies the merge test -- and it is worth spending ten of the twenty minutes there even if it starves the others, because the ruling sentence gets quoted for quarters. The C1-b re-vote is the session's anchoring demonstration, and its value is the movement count, not the correctness: say that out loud before the re-vote so nobody performs consistency.

### F.2 Script for C-02, rubric scoring (40 minutes)

```text
Pre:   silent scoring sheets completed per section 4.3
00-03  Facilitator: "Same comment, same score. The spread is
       the material today, not the answer -- we are aligning
       the anchors, not grading anyone's eyes."
03-08  Reveal the sheets; plot each dimension score for each
       finding on the wall, so the spread is visible per axis
08-25  Take the finding with the largest spread first; walk the
       disputed dimension against the 3.2 anchors line by line,
       re-score in silence, re-plot
25-33  The salvage path: what thirty seconds of reading the
       render path does to a 0-of-6 question (the S-3 walk)
33-38  Read the four common errors aloud -- file-level
       specificity, urgency inflation, questions-as-losers,
       tone scoring -- and ask which one the room just did
38-40  Score one live finding from this week against the same
       anchors; one takeaway; scribe logs the ruling sentences
```

Notes for the facilitator: if two participants differ by two points on the same dimension, the fix is the anchor text read against the disputed example, not a vote -- votes on anchors teach that scores are opinions, which is the opposite of the exercise. If the room scores tone anywhere, stop and re-run that finding against the fourth error; it is the most common and the most corrosive, because it imports a second scale into the rubric.

### F.3 Script for C-03, drift diagnosis (45 minutes)

```text
Pre:   silent diagnosis sheets completed per section 4.4
00-03  Facilitator: "Name the cause from the comment text alone.
       Evidence means words in the comment, not inferences
       about the person -- we are reading texts, not minds."
03-08  Reveal the sheets; tally causes per verdict (R-1..R-4)
08-30  One verdict at a time: the evidence in the comment, the
       cause number, the intervention. Where two causes fit,
       record the primary and move -- the secondary goes in the
       log line (section 4.4's facilitation notes)
30-38  The blind variant live: strip R-3's name from the
       verdict, re-read it, and watch the room's label move;
       then name what that movement is (cause 5, measured)
38-43  Assemble the quarter's calibration record: the four
       causes and interventions, one line each, into the log
43-45  One takeaway, one intervention, one owner, one date
```

Notes for the facilitator: the blind-variant moment at minute 30 is the exercise's payoff and needs stagecraft -- reveal the stripped verdict on its own slide, collect labels, then show the name. The silence before the label moves is the lesson landing. Do not narrate it beforehand; the surprise is the measurement.

### F.4 The facilitator's lines for hard moments

Eight moments that recur in every calibration program, with the line to say. The line matters less than the speed -- hard moments handled slowly grow into the session's agenda.

- The senior reviewer speaks first: "Before we start -- [name], you are last on every split. Not personal; it is the anchoring counter (cause 4), and it applies to me next session."
- A silent verdict change after the reveal: "Your sheet said NOTE and you just said WARN -- what evidence moved you?" Then: "Scribe, record the move." The sentence is the demonstration of rule 4 in section 8.3, applied to sessions.
- Exam energy in the room: the facilitator opens by naming their own wrong verdict from the last session, dated, with what it cost. The honesty clause covers sessions (section 4.5), but the facilitator going first is what makes the clause believed.
- Design drift: "That is a ticket, not a verdict -- parking lot, next topic." The parking-lot rule exists precisely so this sentence never becomes an argument.
- All-agree in five minutes: "Agreement needs no meeting time. The value is in the split, so let's spend the clock where the labels differ."
- Two causes fit one verdict: "Primary cause gets the intervention; secondary goes in the log line. One takeaway per session -- that rule is why this session will produce something."
- The quiet reviewer with the good sheet: "We have not heard [name] on this split -- your sheet said X; walk us through it." Facilitators who never do this are running a seniority seminar with a timer.
- Running long at minute 40: "Clock check -- we owe the scribe a ruling sentence more than we owe each other one more argument."

## Appendix G. The drift tell gallery

Section 2.2 gave each drift cause a one-line miniature; this gallery gives each cause a full exchange -- the tell as it actually appears in a thread, the same exchange with the counter applied, and the note that ties it back. Facilitators drop these into sessions as reveal material; reviewers link them in live threads when a shape looks familiar. The gallery is about shapes, never names -- attaching an exchange to a person is the honesty clause dying (clause 11).

**Cause 1: rubric substitution.**

The tell:

```text
Reviewer: "BLOCK. This is scary code -- I would not ship it."
Author:  "Scary how? What breaks tonight if this merges?"
Reviewer: "It's just... a lot of risk sitting in one function."
```

The counter:

```text
Reviewer: "BLOCK by the merge test: the flag defaults on, so
tonight's merge starts the purge against 40M rows unmeasured.
Flip the default and the rest of it we can talk about as WARN."
Author:  "That I can act on. Flipping the default now."
```

The first version's severity cannot be re-derived, so it can only be argued with, never satisfied. The second is checkable in a minute -- which is the name-the-test rule doing its one job (section 2.2, cause 1).

**Cause 2: context asymmetry.**

The tell:

```text
Reviewer: "WARN -- we've been bitten by this exact thing before."
Author:  "Bitten by what, where? I can't see it from the diff."
Reviewer: "Trust me. Ask around the team."
```

The counter:

```text
Reviewer: "WARN by the signature test: matches INC-169's silent
integration rot -- link in thread. The swallow-then-log at
sync.py:116 hides a dead sync exactly the way INC-169 started."
Author:  "Reading the incident now -- adding a failure counter
while I'm in there."
```

Context that justifies severity belongs in the thread, not in the reviewer's head; the phrasing side of the counter is the communication library's evidence-first entries (P-01, P-02).

**Cause 3: recency bias.**

The tell:

```text
Reviewer: "BLOCK -- time.sleep(30) in a loop? After last month?
You know what loops like this cost us."
Author:  "This is a background sync on an internal tool."
Reviewer: "Doesn't matter. Sleep loops are banned around here."
```

The counter:

```text
Reviewer: "Watching myself -- this smells like the INC-221
reflex speaking. Walking the tests: internal sync, sleep(30)
between pages, no user-visible failure path. That's a NOTE,
and the cap is WARN-shaped only if the integration degrades."
Author:  "Thanks for walking it instead of rule-quoting."
```

Naming the reflex out loud defuses it without suppressing real pattern matches -- the counter from section 2.2, cause 3, and the reason "which INC is speaking?" is a legitimate review question.

**Cause 4: anchoring.**

The tell:

```text
First reviewer:  "WARN on the cursor decode."
Second reviewer: "Agreed with the WARN above."
Third reviewer:  "+1 to the WARN."
```

The counter:

```text
First reviewer:  "WARN on the cursor decode."
Second reviewer (before reading the first): "NOTE -- decode
throws on garbage cursors, but the gateway 400-path catches
it. Worth a guard, not a gate."
Third reviewer:  "Two labels, two tests -- that's a real split.
Walking it at L2: merge says no, action says yes, signature
says nothing. NOTE stands unless the gateway path is different."
```

The silent first pass is what produces the split; "agreed with the above" adds no information by definition, which is why second reviewers in high-stakes reviews give their verdict before being shown the first (section 2.2, cause 4).

**Cause 5: relational severity.**

The tell:

```text
Reviewer: "NOTE -- the unbounded limit is probably fine;
Priya's pagination work is always solid."
```

The counter:

```text
Same diff, blind round, names stripped:
Reviewer: "WARN -- the limit is client-controlled with no cap;
known context says pages above 500 pin workers. Cap at 100
server-side and take the 400-path for bad input."
```

The same diff with the name gone produces the label the tests produce. Severity-follows-the-diff is a charter clause, not a personality trait -- and the blind round is how a team measures how far its labels travel without it (section 2.2, cause 5).

**Cause 6: load and fatigue.**

The tell:

```text
18:47  Reviewer: "LGTM"
18:52  Reviewer (same thread): "Also BLOCK the variable name
       `data2` -- unreadable."
```

The counter:

```text
17:30  Reviewer: "Attention budget gone at about 60 percent
coverage. Handing over to Deshawn per clause 3 -- coverage so
far: read closely (retry loop, auth check), scanned (tests),
ran nothing."
17:35  Deshawn: "Taking it. I'll finish with my own coverage
statement tonight."
```

Handover replaces both fatigue extremes -- the rubber stamp and the hair trigger -- with a coverage statement that says exactly where the attention stopped (section 2.2, cause 6; charter clause 3).

**Cause 7: audience effects.**

The tell:

```text
(Reviewer, in a DM, after a director was CC'd on the thread)
"Moving my WARN up to a BLOCK given who's watching now --
let's look rigorous in public."
```

The counter:

```text
(Reviewer, in the thread of record)
"Label stays WARN no matter the audience -- the tests do not
have a channel parameter. If the director wants the reasoning,
it's all in the thread. That's the point of the thread."
```

No severity changes by channel. The charter's thread-of-record clause is what gives the second version its spine; the first version is cause 7 producing severity as a function of who is reading (section 2.2, cause 7).

Using the gallery, five rules:

- Reveal, do not lecture: show the wrong exchange, collect labels from the room, then show the countered version. The gap between the two collections is the cause, measured live.
- Link, do not quote, in live threads: "this is the cause-2 tell" plus the gallery anchor -- quoting it at a person is the honesty clause failing in miniature.
- Never attach an exchange to a name, ever, including yours in jest. The gallery is about shapes; names make it a leaderboard.
- When your own thread matches a wrong exchange, the counter is one post away: say the test, in the thread of record.
- Add pairs through the section 10 process, from real fights with the names stripped -- a gallery that grows only from invention drifts from the threads it exists to fix.

## Appendix H. The numbers, on one page

Every number in this file, in one place, with the section that owns it. These are defaults and targets, not commitments -- the charter is where they become this team's commitments (section 6.1), and when a charter amendment changes a number, the charter wins and this table takes the update in the same edit (section 10's triggers). Appendix A is where these numbers become checklists; this page is where they become comparable.

Measurement bands and targets:

| Number | Value | Owner section |
| --- | --- | --- |
| Exact agreement target | 70 percent or above, merge-gating decisions | 2.4 |
| Within-one-label target | 90 percent or above, full scale | 2.4 |
| Finding rate band | 0.5-3 per review, compared by diff type | 5.2 |
| BLOCK share band | 10-25 percent of findings | 5.2 |
| WARN share band | 40-60 percent of findings | 5.2 |
| NOTE share band | 25-45 percent of findings | 5.2 |
| False-block rate band | 10-20 percent; nonzero by design | 5.2 |
| Nit ratio band | 20-40 percent of comments | 5.2 |
| Deferral follow-through | 70 percent or above | 5.2 |
| Record completeness gate | 95 percent or above, before reading anything | 5.4 |
| Per-person read floor | 20 or more reviews in the quarter | 5.5 |
| Scanner waiver ratio alarm | waived more than about 1 in 5 findings | 7.2 |

Clocks and cadences:

| Number | Value | Owner section |
| --- | --- | --- |
| First response | under 1 business day | charter clause 3 |
| Review completed | under 2 business days | charter clause 3 |
| BLOCK unanswered | 2 business days, then module owner | charter clause 9 |
| Security BLOCK unanswered | 1 business day, then security lead | charter clause 9 |
| Stalled thread | 3 rounds, then the ladder | charter clause 9 |
| Waiver expiry | 30 days maximum, dies automatically | charter clause 7 |
| L0 self-check | 10 minutes | 8.2 |
| L1, L2, L3 timeboxes | 1 business day each | 8.2 |
| L4 ruling | 2 business days | 8.2 |
| L6 org escalation | 1 week | 8.2 |
| Session length | 30-45 minutes | 4.1 |
| Session cadence | monthly below target; quarterly once calibrated; within 1 week of a severity-1 incident | 4.1 |
| Blind re-review protocol | quarterly, 6-10 diffs, 3 reviewers | 2.4 |
| Metrics cadence | glance monthly; compute quarterly; retire annually | 5.6 |
| Override audit | quarterly, about 20 minutes | 7.8 |
| Drills | D-1 monthly; D-3 when numbers look odd; D-2 one pair per month | 4.6 |

Quality mechanics:

| Number | Value | Owner section |
| --- | --- | --- |
| Rubric scale | 0-6; specific, actionable, necessary at 0-2 each | 3.2 |
| Posting bands | 5-6 post; 3-4 rewrite; 0-2 convert or drop | 3.3 |
| Nit cap | 3 per review; more becomes a style-guide issue | charter clause 4 |
| Waiver renewals before config-change rule | 3 | 7.3 |
| Ladder reopen rate | near zero | 8.9 |
| L4 share of climbs | under about a third; more means charter gaps | 8.9 |
| Exercises per month | one (severity, then quality, then diagnosis, in order) | 4.2-4.4 |
| Actions per quarterly retro | at most 3, each with owner and date | 5.5 |

How to read this page: the bands are diagnosis ranges, not quotas -- a reviewer outside one band is a hypothesis to check against case mix and threads, never a verdict (section 5.5). The clocks are commitments once chartered and suggestions before that. And every number here exists to make one question answerable -- "are we drifting?" -- at a cost the team can pay quarterly without hating the answer.
