# Collestro Skills - Frequently Asked Questions

One hundred answers to the questions that come up while actually running the Collestro meta-skill:
when to route and when not to, how to pass a quality gate without decorating it, how to keep a task's
context alive past the point where summaries usually eat it, what the ten non-negotiables demand in
practice, and what to do when two skills argue, the user pushes back on process, or the session forgets
its own decisions. Every answer is concrete and ends in a pointer into the deeper files, so this FAQ is
the question layer of the skill, not a second copy of the method.

The method itself lives in five places, and this file deliberately does not restate them. The entry file
([collestro-skills.md](../../collestro-skills/SKILL.md)) defines the seven-step loop; [routing.md](../routing.md)
defines selection; [quality-gates.md](../quality-gates.md) defines the checklists; the [gate operations
manual](../checklists/gate-operations-manual.md) says how to run them honestly; and the [non-negotiables
catalog](../rules/agent-non-negotiables-catalog.md) makes the principles auditable. Read here when you need
the next move; follow the links when you need the rule.

## How to use this file

- Questions are numbered continuously, Q 1 through Q 100, and grouped into eight sections.
- Most answers end in a relative link, so a question and its deep file are one hop apart.
- Section 10 indexes the questions by the situation you are likely standing in; start there if you know the symptom but not the name.
- Domain-level questions (debugging mechanics, security checks, release drills) live in each domain skill's own FAQ; the cross-reference map in section 9 says which.

## Table of contents

- [1. Routing questions](#1-routing-questions)
- [2. Quality gates](#2-quality-gates)
- [3. Context discipline](#3-context-discipline)
- [4. Non-negotiables in practice](#4-non-negotiables-in-practice)
- [5. Evidence and verification](#5-evidence-and-verification)
- [6. Skill composition](#6-skill-composition)
- [7. Agent failure modes](#7-agent-failure-modes)
- [8. Troubleshooting](#8-troubleshooting)
- [9. Cross-reference map](#9-cross-reference-map)
- [10. Question index by situation](#10-question-index-by-situation)
- [11. Reading order by time available](#11-reading-order-by-time-available)
- [12. Maintenance notes](#12-maintenance-notes)
- [13. Frequently confused pairs](#13-frequently-confused-pairs)
- [14. The ninety-second pre-flight card](#14-the-ninety-second-pre-flight-card)
- [15. Glossary](#15-glossary)
- [16. A closing note](#16-a-closing-note)
- [17. Adoption checklist for a team](#17-adoption-checklist-for-a-team)
- [18. Drills: ten exercises that make it stick](#18-drills-ten-exercises-that-make-it-stick)
- [19. The one-line versions](#19-the-one-line-versions)
- [20. Known limits of this file](#20-known-limits-of-this-file)

## 1. Routing questions

Routing is the first decision of every task, and most process failures are routing failures: the wrong
skill, too many skills, or process where none was needed. These fifteen answers cover the triggers, the
decision order, the NO-SKILL verdict, over-routing and under-routing, mixed and changed tasks, and the
out-of-table cases. The full rules live in [routing.md](../routing.md); the forty-seven worked cases live
in [examples/routing-decision-cases.md](../examples/routing-decision-cases.md).

### Q 1: When does a task need a Collestro skill instead of a direct answer?

When at least one of the six activation triggers from the entry file fires. If none fires and the change
is a one-line fix with a precise specification, answer directly: over-process is its own failure mode,
and the entry file says so explicitly.

```text
1. A feature or refactor that needs planning before code.
2. A bug, regression, or performance problem needing a repeatable investigation.
3. A design, API, data model, or architecture decision with real trade-offs.
4. A release, security review, or incident needing evidence and verification.
5. AI-generated implementation that needs review or hardening.
6. "Make it better" with no clear next step.
```

The counter-test when unsure: would a reviewer need to replay evidence to trust the result? A change
whose correctness is self-evident at a glance needs no skill; a change whose correctness is a claim needs
the gates that make the claim checkable. Silent routing in either direction is the failure, not the choice.

### Q 2: How do I walk the routing decision order without guessing?

Walk the ordered questions from [routing.md](../routing.md) and stop at the first YES; that rule's skill
is primary. Later rules become supporting skills only when the task genuinely spans phases. The
compressed walk:

```text
1.  Bug, regression, or intermittent failure?  -> debug
2.  Review of existing code?                   -> review
2b. Security, auth, input, secrets, privacy?   -> secure
3.  Visual or interaction design?              -> design
4.  Release, deploy, rollback, or incident?    -> ship
5.  AI feature, RAG, agent, or prompt?         -> ai
6.  Android-specific?                          -> android
7.  Web-specific?                              -> web
8.  Feature, refactor, or architecture change? -> plan
9.  Ambiguous?                                 -> plan, stop at definition gate
```

Two habits keep the walk honest. First, match rules against the request text, not the task's mood: "it
crashes on rotation" fires rule 1 even if the user calls the work a feature request. Second, keep
checking rule 2b after an earlier rule fires: a bug fix on a checkout form is still a task that takes
input. The worked traces in the cases file show clear tasks walking short and tricky tasks walking long;
both are normal.

### Q 3: When is "no skill" the correct routing verdict?

Three situations, per the cases file. One: the precise one-liner, which the entry file explicitly exempts
("change the footer year to 2026"). Two: the request that is a question rather than a task - trivia,
opinions, status checks. Three: an out-of-table task with no decision in it, such as a documentation
rewrite with a clear spec and low stakes.

NO-SKILL is not "no discipline". The compressed gate pass still applies - a two-sentence definition, a
diff walkthrough, one targeted check - and the non-negotiables still bind: read before editing, smallest
sufficient change, verify in the real environment. What you skip is the domain workflow, not the
evidence. A one-liner shipped with zero artifacts is not a fast pass; it is an unverified claim.

### Q 4: What does over-routing look like, and what does it cost?

Symptoms: every gate run on a typo fix; the design system loaded for a backend bug; five skills active
for a one-line change; skills switched on because the task "feels important". The entry file's rule is
blunt: importance does not increase context capacity.

The cost is mechanical. Every activated skill pulls checklists and reference files into the context
window, so the actual code and evidence get summarized away and the output turns generic. A larger
checklist also makes gate theater easier, because there are more boxes than there is evidence to fill
them with.

Fixes: the three-to-five skills ceiling, one primary skill per phase, and a one-line record for every
skill not activated and why. If everything genuinely seems needed, split the task into phases first, then
route each phase - the routing is per phase, not per ambition.

### Q 5: What does under-routing look like, and how do I catch it early?

Symptoms: a bug "fixed" by patching the visible symptom with no reproduction; "make it better" sent
straight to implementation with no definition; a change to a login form that never touches the security
gate; a release performed with no rollback thought. Under-routing feels like speed and bills later.

The early catch is the first-output test. Every skill's first required artifact is cheap and concrete:
debug wants a reproduction record, plan wants a definition block, secure wants an attack-surface list,
review wants a findings table. If you cannot produce that artifact within the first minutes, you are
either in the wrong skill or in no skill at all, and continuing is how sessions end up verifying nothing
at handoff.

### Q 6: The task mixes phases - a bug, a design change, and a release. How do I route it?

Split it into phases and give each phase one primary skill; supporting skills attach only where the phase
needs them. [routing.md](../routing.md) lists the canonical chains:

```text
Bug with a UI fix:          debug -> design -> build -> review
Feature with API + screen:  plan -> web -> design -> build -> secure -> review
AI feature with a release:  plan -> ai -> review -> ship
Android feature + backend:  plan -> android -> build -> review
```

Routing the mixture as one blob is what produces five simultaneously active skills, a context full of
half-read checklists, and a final report that verifies nothing in particular. Phase boundaries are also
working-note boundaries: each boundary gets the note's decisions and evidence lines updated before the
next skill loads. The chains are patterns, not law - deviate with a recorded reason when the task's
evidence says so.

### Q 7: The user says "make it better" with no target. Which skill owns it?

The routing table sends "make it better" to collestro-design when the target is a screen, component, or
interaction. When the target itself is unclear, the honest first move is the definition gate, not the
skill: state the user, the desired observable outcome, and one acceptance criterion, then route on what
that definition produces.

Ask the repository before the user. Usage data, recent diffs, open issues, and the code's existing
patterns usually name the pain more precisely than the requester can. Then route to design with a
one-line definition ("signup card: reduce drop-off at step 2, measured in the funnel") rather than a mood
("make it nicer"). A mood is not a definition, and design work without one drifts into decoration.

### Q 8: The task touches security only peripherally. Do I route to collestro-secure?

Yes when rule 2b fires: the task touches authentication, user input, secrets, or privacy, however
peripherally. Secure then runs as the supporting skill that owns Gate 5, while the phase's primary skill
owns the work. "It is only a small form" is the classic under-route: small forms are the standard
injection and CSRF surface.

No when the surface genuinely is not there. A refactor of internal string helpers with no input, no
output, no secrets, and no auth does not need it - and the honest record is one line: "secure: N-A, task
touches no input, output, secrets, or user data." The mark is cheap; the discipline is that the mark
names its subject instead of gesturing at safety.

### Q 9: How do I split routing between collestro-plan, collestro-build, and collestro-design?

By the question each answers. Plan decides what and why: scope, structure, trade-offs, the first slice.
Design decides what it looks like and how it behaves: states, hierarchy, accessibility. Build implements
and verifies: tests, diffs, real-environment evidence. Route to plan when a structure or scope decision
precedes code; to design when a screen or interaction is the deliverable; to build when the structure is
decided and the work is implementation plus tests.

All three in one task is normal, and the chain runs plan -> design -> build, one primary at a time, in
that order. A quick negative test for each: if you cannot say what design would decide that build would
not, design is not needed for this slice; if the plan's output is a diagram nobody will implement, plan
ran too long; if build starts before any criterion exists, the order was violated.

### Q 10: The task changes type mid-flight. Do I keep the original skill?

No. The stopping rules in [routing.md](../routing.md) are explicit: stop the current skill when the task
changes type, when the evidence contradicts its assumptions, or when its stated outputs exist and are
verified. A bug whose root cause turns out to be a data-model flaw stops collestro-debug at the
diagnosis step, and the walk reruns from the top - which now fires rule 3 or rule 8.

Record the switch in the working note in one line: "debug stopped: root cause is a model flaw, not a code
defect; plan takes over at the definition gate." Continuing in the wrong skill is not persistence; it is
under-routing wearing a uniform, and it produces evidence for a question nobody is asking anymore.

### Q 11: The request is an opinion or a question, not a task. Route or answer?

Answer. Trivia ("what does HTTP 418 mean"), opinions ("tabs or spaces"), and status checks ("so the fix
landed, right?") route to nothing: burning context to build a workflow around a question is noise, and
the cases file treats these as routing cases in their own right (Cases 45 to 47).

Route to plan only when the user asks for a scoped decision: "should we move to Svelte" with budget and
timeline attached is a plan task; the same sentence in a hallway is an opinion to answer with evidence
and one recommendation. The test: is there a decision to make and a deliverable to verify, or only an
answer to give? Both outcomes are legitimate; mixing them is not.

### Q 12: The task has no row in the routing table. What now?

Route by the decision the task contains, not by its noun. A database migration is a structure decision
with rollback risk: plan, with build for the scripts and the verification. Documentation with a clear
spec and low stakes contains no decision: NO-SKILL. Documentation that defines API behavior is a design
task. A data pipeline is plan plus build, with verification weight on correctness at the boundaries.

Record the absence honestly in one line: "no table row; no structure decision; compressed gates apply."
Inventing a row, or routing every no-row task to plan by default, is how process theater starts. The
routing table is a decision aid, not a coverage guarantee, and rule 9 of the walk exists for genuine
ambiguity, not for tasks the table simply never mentioned.

### Q 13: Can I show why I did not activate a skill - and should I?

Yes, and it is the cheapest anti-over-routing device in the pack. The cases file prices every route by
its "not activated" line; the same line works in a task report:

```text
Not activated: design (backend-only diff), ship (no release in scope),
ai (no model, prompt, or retrieval involved).
```

One line, three skills, and an auditor can now replay the routing instead of guessing it. The habit
matters because the failure it prevents is silent: an agent that activates nothing and explains nothing
has still made a routing decision - the worst kind, the unauditable one. The eval set in the cases file
scores forbidden routes exactly this way.

### Q 14: Where do I find a worked routing example close to my own task?

[examples/routing-decision-cases.md](../examples/routing-decision-cases.md) holds forty-seven cases with
an index mapping one-line triggers to cases: vague asks, flaky CI, AI features, rollbacks, "review but do
not change", Android crashes, docs and data tasks, and three cases that trigger nothing at all. Find the
nearest trigger shape and read its decision-order trace and its "what would be wrong" field.

Borrow the case's reasoning, not its conclusion: your task will differ in exactly the details that change
the route. The cases double as the pack's routing eval set - if the routing table or the decision order
changes, the cases are the regression suite, and section 12 of that file says how to score a run against
them.

### Q 15: The user calls the task tiny, but it touches production data or auth. Route by size or by surface?

By surface, always. Size is a property of the diff; risk is a property of what the diff touches. A
two-line change to an authorization check is a security task with a small diff, not a small task; rule 2b
fires on the words "auth", "input", "secrets", and "privacy", not on the line count. The compressed pass
still applies - definition, diff walkthrough, targeted check - but the targeted check is aimed at the
authorization logic, and the security gate runs for real.

The recurring failure is letting the user's framing ("tiny, ten minutes") become the risk assessment.
The entry file's exemption covers one-line fixes with precise specifications whose correctness is
self-evident; an auth change is by definition not self-evident, because its failure mode is invisible
until someone exploits it.

## 2. Quality gates

The seven gates are where honest sessions and decorated sessions part ways. These fourteen answers use
the marking vocabulary of the [gate operations manual](../checklists/gate-operations-manual.md) - pass,
fail, N-A, evidence tiers, the three verdicts - and point into it rather than restate it. The one-sentence
version of the whole section: a gate is passed when the evidence exists, not when the boxes are ticked.

### Q 16: What makes a gate "passed"?

An artifact exists for every checklist line, and the artifact is one a distrusting reviewer could settle
the line from alone: a command with counts, a diff, a record, a quoted log line with provenance. "I read
the checklist and everything looks fine" is not a pass; "verified: npm test -- --filter=autosave, 214
passed / 0 failed / 0 skipped, build a41f9e2" is.

The manual's reviewer test is the whole standard: could someone who distrusts you settle this line from
your report alone? A report that says "tests pass" fails it, because the reviewer can neither replay nor
disagree. A report that names the command, the build, and the counts passes it, because disagreement is
now possible - and a gate that can be disagreed with is a gate. Everything else in the manual serves that
one distinction.

### Q 17: Can I mark a checklist line from memory, or from intent to test later?

No. Marks come from artifacts, never from memory, intention, or confidence. Evidence is produced by the
work, not by the gate: a session that follows the non-negotiables arrives at Gate 4 with its evidence
already lying around, while a session that improvises has to assemble a paper trail retroactively - and
retroactive evidence is where false passes are born.

Assertion (E1: "should work") and borrowed evidence (E2: another session's numbers, a docs claim) are
never passes; they may appear only inside "not verified" rows as context. If the artifact is missing at
gate time, the honest moves are three: produce the cheapest evidence that would settle the line (often
one command), mark the line fail and name that cheapest method, or mark it N-A with a reason if the
subject genuinely does not exist. "Pass" is not on that list.

### Q 18: When is "N-A" honest, and when is it a quiet skip?

N-A is honest when the line's subject does not exist in the task: accessibility on a backend-only diff,
release monitoring on a feature that never ships this cycle, rollback rehearsal on a deployment that runs
behind an existing, already-drilled pipeline. The honest N-A names its subject in one clause: "N-A:
backend API change, no UI surface."

It is a quiet skip when the subject exists but was not checked - "a11y: N-A" written next to a
redesigned form is fraud with a tidy appearance. The audit is mechanical: for each N-A, ask "does the
subject exist?" If yes, the mark was a skip, and the fix is either the work or a recorded waiver. Watch
N-A density in exactly the gates that were under time pressure; that is where quiet skips cluster.

### Q 19: What is gate theater, and what are its tells?

Gate theater is operating the form instead of the gate: marks move, evidence does not. Four tells cover
most cases. Marks appear faster than the commands behind them could have run. Every line passes and the
gate never fails, although a gate run honestly fails sometimes. Evidence paragraphs are written at gate
time, as prose about diligence, rather than collected during the work as pointers. The verification
section reads like a character reference ("thoroughly tested", "all checks green") instead of a list of
artifacts.

The corrective is uncomfortable by design: a gate run honestly sometimes says "not verified" or "fail",
and that discomfort is the product working. If your last five gate runs produced zero failures, audit the
runs, not the work - a gate nobody is actually operating is a gate that provides no information at all.

### Q 20: What does one recorded gate line look like?

One line per checklist item: the mark, then the pointer to the artifact. The pointer names the run that
produced the artifact - command, build, environment, counts - so a reviewer can replay it.

```text
Gate 4 - Verification
- pass | unit: npm test -- --filter=autosave | 214/0/0 | build a41f9e2
- pass | real env: 50k-row export exercised in staging; log excerpt in note
- fail | failure path: 429 handling untested | cheapest: curl -i, limiter on
- N-A  | a11y: backend-only diff, no UI surface
```

The order matters: write the pointer, then the mark. A mark without a pointer is decoration; a pointer
without a mark is a note, not a gate. Paragraphs are not the point - if a line needs a paragraph to
explain why it passed, the work under it is unfinished and the paragraph is speculation.

### Q 21: How much evidence weight does each gate line need?

The tier rule from the manual: a line passes at E4 (a repeatable measurement a reviewer can rerun) or E5
(direct observation in the real environment, where the user lives). E3 (an inspected artifact: a diff
read, a record opened) passes only when the line is about the artifact itself, such as "the change
follows project conventions". E1 (assertion) and E2 (borrowed evidence) never pass.

Applied: "tests pass" is E4; "the export handled a user-sized dataset in staging" is E5; "the diff
follows conventions" is E3; "I believe the rollback works" is E1 and stays unverified no matter how
confident it sounds. The five tiers and the three failure names for missing properties - orphan artifact,
near-miss evidence, tier inflation - are defined in
[references/evidence-and-verification-methods.md](../references/evidence-and-verification-methods.md).

### Q 22: Tests pass - is verification done?

No. Green tests settle the claim the tests assert, and that claim is usually narrower than the gate line.
A unit test is not proof the feature works where the user lives; that is why Gate 4 has separate lines
for running the application, exercising boundaries, testing failure paths, and inspecting logs. Citing
unit results for a user-visible claim is the failure the manual calls near-miss evidence.

Closing the gap is usually minutes, not hours: run the app, hit one boundary (empty input, max size,
offline), quote one log line. Three small artifacts and the gate line is real. If time genuinely ran out,
the row is "not verified" with the cheapest settling method named - which is slower to write than the
command would have been to run in the first place.

### Q 23: A gate line fails. Fix, waive, or disclose?

Fix first. Most gate failures are cheap at gate time because the work already exists - the missing
boundary test, the un-quoted log, the unstated server check. Fixing beats documenting a failure every
time, and the fix usually takes fewer lines than the waiver would.

If fixing is out of scope, waive with a recorded reason: the rule or line, the reason, the compensating
evidence, and the condition that would end the waiver. SHOULD-level items waive this way; MUST-level
items do not. A Blocking violation can never be waived by silence: it is disclosed at the top of the
final report, or the deliverable is not accepted.

What is never allowed is the quiet conversion: turning a fail into an N-A, or into a vague "mostly done".
The verdict words are fixed precisely so that conversion has nowhere to hide.

### Q 24: Do I have to run all seven gates on every task?

No. Run the gates the task's phases touch, and skip the rest with a recorded reason. Definition is
relevant nearly always, because everything downstream consumes it. Implementation and Verification apply
whenever code changed. Security applies whenever input, output, secrets, or user data move. Release
applies only when something ships. Reflection closes every task that made a decision worth recording.

The compressed pass for small tasks is still a pass: a two-sentence definition block, a diff walkthrough
against it, one targeted check aimed at the riskiest line. What "small" never buys is silence. The entry
file's rule is "skip a gate only with an explicit, recorded reason", and an unrecorded skip is
indistinguishable from a forgotten one - which is exactly the point of requiring the reason.

### Q 25: What does a gate audit look like, and how often should I run one?

An audit samples marks and replays the evidence behind them. Pick three to five gate lines from a
finished task, turn each into its audit question - "which run produced this pass?", "where is the
artifact?" - and demand the pointer: the command, the build, the log quote. A mark that cannot produce
its artifact was theater, however sincere the session was.

Calibration comes from comparing auditors on the same sample: if one auditor's passes would fail another
auditor's replay, the marking rules need work, not the audited session. The manual's section 10 defines
sampling and cadence. A workable lightweight habit is one sampled task per week per team, with the audit
questions written into the sampling sheet so the bar does not drift with whoever is auditing.

### Q 26: Client-side evidence is complete, but the server is out of scope. What verdict?

"Server must still enforce." The verdict exists for exactly this case: the client work is done and
evidenced, but the claim ("the form is secure") is structurally incomplete without a server-side check
this task did not include. The row names the check owed: "authorization on POST /orders enforced
server-side - owed to the API team."

It beats both fake closure ("secure, forms validated") and vague hedging ("needs more work"), because it
is a verdict with an address: a specific party owes a specific check. The three-verdict vocabulary -
verified, not verified, server must still enforce - and the no-fourth-verdict rule are in the manual's
section 1.3. "Mostly done" is a decoration of one of the three, and decorations are how false passes are
born.

### Q 27: The user is in a hurry. What is the minimum honest gate pass?

The compressed pass, never zero: a two-sentence definition block (problem, user, observable outcome), a
diff walkthrough against that definition, and one targeted check aimed at the riskiest line of the diff.
That is minutes of work, and it leaves artifacts a reviewer can replay.

What hurry never buys: marking unrun checks as passed, dropping the security pass on a change that
touches input, or skipping gates without recorded reasons. The user may trade depth for speed; the report
still states which was traded, in one line: "compressed pass run; full verification deferred; open rows:
429 handling, real-device check." Speed with a receipt is a decision. Speed without one is a debt the
next session pays with interest.

### Q 28: How do I record a failed gate so the next session benefits?

As a reflection row, not an apology. The row carries the line, the verdict (fail or not verified), the
cheapest method that would settle it, and an owner: "429 failure path untested; settle with curl -i
against the rate limiter; owner: next session, before release." Gate 7 turns open rows into follow-ups
with owners and dates.

A failed gate recorded this way does its real job: the next session starts knowing that three
verification rows are open, instead of rediscovering the gap at the worst possible moment. A failed gate
hidden is a debt with interest, and the interest compounds - the next session inherits not just the gap
but the false belief that the gate was green.

### Q 29: Where do gate marks live while the task is running?

In the working note, one evidence line per artifact, dropped in as the work produces each artifact - the
format the [context workflows](../workflows/context-and-session-management.md) call the verbatim layer.
At handoff, the marks and pointers move into the final report's gate section, and Gate 7 inventories what
is still open.

The reason for the timing: gate time should be copying, not archaeology. Marks written only in the final
report are written last, when memory is warmest and the evidence is furthest away - which is precisely
the ratio in which fabrication happens. If you find yourself writing "verified" while unable to name the
run that would prove it, stop writing and run the command instead.

## 3. Context discipline

A coding agent's output quality is bounded by two things: what is in its context, and how faithfully it
recorded what it learned before that context decayed. These twelve answers turn the entry file's context
discipline into moves - the reading order, the working note, the compaction save, the handoff, the
deferral, the budget. The runnable versions live in
[workflows/context-and-session-management.md](../workflows/context-and-session-management.md) as CW-01
through CW-08.

### Q 30: My context fills with half-read files. What is the reading order?

Read in this order and resist opening anything earlier: the entry point of the affected feature (route,
component, module init), then the affected files themselves, then the tests that cover them. Expand
outward only when the evidence demands it - a stack trace names a file, a failing test names a function,
a type error names a call site. That is CW-01 in the workflows file.

```text
1. Entry point of the affected feature
2. The affected files, at the named lines where possible
3. The tests covering them
4. Only then: neighbors, configs, history - each opened for a stated reason
```

The failure this prevents is not wasted time but poisoned conclusions: ten half-read files produce the
feeling of understanding, and that feeling survives just long enough to produce a confident wrong edit.
One full read of the right three files beats skimming thirty.

### Q 31: What goes into a working note, and when do I start one?

Five sections, always the same: goal (one or two sentences), constraints (what must not break, which
stack rules apply), decisions (each with its reason), open questions, next step. Evidence lines - commands
run, errors observed, counts - go into the note's verbatim layer as they happen, byte-exact, because
those are the first strings summarization mangles.

Start one before the first edit for feature and refactor tasks, before the first hypothesis for bugs, and
immediately for releases and incidents. The budget table in the workflows file maps task type to timing
and to read, execute, and write call budgets. The note is not bureaucracy: it is the artifact your future
self and your next session will replay instead of re-deriving the session from chat scrollback.

### Q 32: Context is nearly exhausted mid-task. What do I save before compaction?

The verbatim layer first: exact error messages, exact commands with their counts, acceptance criteria
word-for-word, decision lines with reasons. Those are the strings a summary will paraphrase into
uselessness - "there was an error in the export path" is worth nothing, while the full TypeError line with
the file and offset is worth everything.

Then the five working-note sections as they currently stand, with the next step stated as a command or a
file, not a vibe: "next: reproduce with fixtures/cart-duplicate.json, then add idempotency key to POST
/checkout." Write it before the compaction, not after - the whole point of the summarize-before-loss rule
(CW-03) is that the note is written while the detail still exists, not reconstructed from whatever
survived.

### Q 33: How do I hand a task to the next session?

As a handoff note, which is a working note specialized for transfer: current state (what exists, what is
verified, with evidence pointers), decisions with reasons, open rows with their cheapest settling methods,
and the next step as a command. The receiver's first action should be executable, not interpretive: "run
npm test -- --filter=autosave and compare to 214/0/0" rather than "continue the work".

The test for the note: could the next session act correctly without reading this conversation? If it
needs the conversation, the note is a diary, not a handoff. CW-04 in the workflows file has the template.
The practical habit is writing the handoff before the context ends, while you still remember why the
decisions were made - a handoff reconstructed from a summarized session inherits every distortion the
summary introduced.

### Q 34: Can I defer loading a skill I might need later?

Yes, and deferral is the correct default for anything outside the current phase. A deferral is a recorded
postponement with a nameable trigger, one line in the working note: "deferred: collestro-ship until
verification passes; trigger: Gate 4 green." The trigger is what makes it a deferral rather than
avoidance - when the trigger fires, the skill loads, with no re-deliberation needed.

The workflows file's CW-05 gives the rules; the entry file's version is "defer optional skills": a bug fix
does not load the design system until the fix is verified and the fix turns out to have a UI face.
Deferral keeps the three-to-five ceiling honest, because skills arrive when their phase starts rather than
when the task's ambition did.

### Q 35: How many tool calls should a task like mine take?

The budget table in the workflows file gives starting points by task type: a one-line fix lands around
three to six read calls and two to four execute calls; a bug with unknown cause runs eight to fourteen
reads and eight to fifteen executions; a feature slice, ten to eighteen and ten to twenty; a review, eight
to fifteen reads and almost no writes; a release or incident, ten to sixteen reads and fifteen to thirty
executions.

Treat the numbers as tripwires, not quotas. The point of CW-06 is that blowing through triple the budget
without a recorded reason is a signal that the approach, not the task, is wrong. The ledger costs one line
per call batch in the working note; the payoff is noticing the spiral while it is still a spiral rather
than after the context is gone.

### Q 36: Should I trust the working note or re-read the file?

It depends on staleness, and CW-07 defines three classes. Fresh: the note was written after the last edit
to that file - trust it. Aging: the file changed after the note was written, but not in the region the
note describes - trust the note for its region and verify the boundaries. Stale: the note describes code
that an edit has since touched - re-read before acting on it, every time.

The practical habit that makes the classification cheap: date-stamp note entries and name the files they
describe, so staleness is checkable in seconds. The expensive failure is the reverse habit - trusting a
fresh-feeling note over a changed file, shipping the edit, and discovering in review that the note's
assumption was refactored away two hours earlier. Between trust and one re-read, the re-read is almost
always cheaper than the wrong edit.

### Q 37: The task is done. Do I just stop?

Close with the reflection protocol, CW-08: inventory the claims and their evidence pointers, list the
decisions with reasons, name the gaps as open rows with cheapest settling methods, and extract one lesson
into the checklist or skill if the task revealed one. Then stop - the entry file's context discipline says
a skill that stays active after its outputs are produced adds noise, and the same holds for a session.

The reflection is also where Gate 7 lands: decision recorded, evidence recorded, what would change the
decision stated, follow-ups owned. Ten minutes of closing turns this task's experience into the next
task's starting position. A session that ends at the last edit loses everything not in the note, and what
is not in the note is usually exactly the reasoning.

### Q 38: Why does loading more skills make output worse, not better?

Because context is a budget, and every skill spends it. Each activated skill pulls checklists, examples,
and reference files into the window; the window's fixed size then forces summarization of something - and
what gets summarized is usually the actual code and the actual evidence, the two things that made the
session competent. The result is the classic pattern: rich process language, thin specifics, generic
output.

This is why the entry file caps the norm at three to five skills and states that importance does not
increase context capacity. The correction is sequencing, not volume: one primary skill per phase,
supporting skills only when the phase needs them, deferral with triggers for the rest. Depth per phase
beats breadth across the task, every time the two conflict.

### Q 39: The conversation has grown long and the original decisions are buried. How do I keep them visible?

Keep a decisions section in the working note and append every decision the moment it is made, with its
reason and, where it matters, what would change it: "decision: idempotency via client-supplied key;
reason: retries duplicate charges; changes-if: server-side dedup lands." Then, at each phase boundary,
restate the current decisions at the top of the note rather than leaving them as history.

The failure this prevents is decision drift: thirty turns later, the session re-litigates the caching
choice because nothing in context still says it was decided - or worse, contradicts a decision because a
later message out-argued an earlier one without new evidence. Non-negotiable 9 says a decision without a
recorded rationale will be relitigated; mid-task, the note is the only place the rationale survives.

### Q 40: When should I split one large task into several sessions?

When any of three signals fires. Budget: the task needs more tool calls than roughly twice the table's
budget for its type. Phase mix: the task spans plan, build, and ship - chain them as separate sessions
with handoff notes, rather than one marathon whose early reasoning gets summarized into mush. Verification
weight: the task needs a clean-context review, and a session that wrote the code is the wrong instrument
for judging it.

Split at phase boundaries, never mid-slice, and hand off with the CW-04 note so the next session starts
executable. A finished, verified, handed-off slice beats a half-finished epic: the slice produced
evidence; the epic produced scrollback. The budgets in the workflows file exist precisely so this call
gets made deliberately instead of by exhaustion.

### Q 41: How do I keep evidence without hoarding logs?

One evidence line per artifact, in the note's verbatim layer, at the moment the artifact appears: command,
key output, pointer. Not the full log - the quote that settles the claim, plus where the log lives if a
reviewer needs more. Ten evidence lines per task is typical; ten files of pasted logs is hoarding, and
hoarded context is summarized context, which is where evidence quality goes to die.

The same rule governs screenshots and records: name the run that produced them (build, timestamp,
environment), or they are orphan artifacts - "there is a screenshot somewhere" satisfies nobody at gate
time. The evidence file's tier system is deliberately small so that this stays a habit rather than a
taxonomy project.

## 4. Non-negotiables in practice

The ten non-negotiables bind regardless of which skill is active; the catalog in
[rules/agent-non-negotiables-catalog.md](../rules/agent-non-negotiables-catalog.md) expands them into
forty-five auditable rules with severities, named violations, and verification questions. These twelve
answers cover what the principles mean in practice, what MUST and SHOULD obligate, and where the rules
bend without breaking.

### Q 42: What are the ten non-negotiables in one view?

From the entry file, compressed to their operative form:

```text
1.  Understand before changing.       Read code and tests before editing.
2.  Define done before starting.      Observable outcome plus verification method.
3.  Smallest sufficient change.       No refactor the task did not require.
4.  Test behavior, not implementation.
5.  Verify in the real environment.   A unit test is not user proof.
6.  Preserve user data and context.   Never lose input as a side effect.
7.  Secure by default.                Validate, authorize server-side, no secrets in code or logs.
8.  Make failure legible.             Errors say what happened, why, and what to do next.
9.  Record decisions.                 No rationale means relitigation.
10. Stop on sufficient evidence.      Paralysis and recklessness both ignore the criterion.
```

The catalog gives each a stable identifier (R-META-01 through R-META-45), a severity, and a verification
question. This section answers the practice questions; the catalog holds the audit language.

### Q 43: Are the non-negotiables optional on a small task?

No - they compress, they do not vanish. A one-line fix still reads the line and its test before editing
(1), still states what done means (2), still changes only that line (3), and still verifies in the real
environment if anything user-visible moved (5). What compression means in practice is the compressed gate
pass from the entry file: a two-sentence definition, a diff walkthrough, one targeted check - minutes, not
hours.

What no size buys is silence. The smallest legitimate task report still contains three things: what was
changed, how it was verified, and what was skipped with reasons. The catalog's severity system exists for
exactly this: Blocking rules bind at every size, because their violations - data loss, security holes,
false verification - do not care how small the diff was.

### Q 44: What is the difference between a MUST rule and a SHOULD rule?

Force and cost, per the catalog's section 1.1. MUST rules are absolute: the deliverable is not accepted
while one is violated. SHOULD rules are strong defaults: follow unless the task records a reason; a
violation without a written waiver is treated as a mistake, not a choice. MAY marks genuinely optional
behavior - a permission, or a relief valve.

The keyword is part of the rule: downgrading a MUST to a SHOULD in your head is itself a waiver, and it
is the dishonest kind, because it has no reason, no compensating evidence, and no end condition. When a
SHOULD genuinely does not fit, the waiver is one line long. The catalog's section 1.4 defines the format;
the next two questions show it in use.

### Q 45: What makes a rule "Blocking", and what does that mean at handoff?

Severity answers "what happens if this is ignored", not "how hard is the rule to follow". Blocking means
the violation can invalidate the deliverable or cause irreversible harm: data loss, a security hole, a
false verification. A cheap rule can be Blocking because its violation is expensive - reading before
editing costs minutes; shipping an edit to unread code can cost the function.

At handoff, a Blocking violation has exactly two exits: fix it, or disclose it prominently at the top of
the final report. It can never be waived by silence, and "minor" is not a property Blocking violations
have. Major rules are fix-or-waive-with-reason; Advisory rules are fix-when-next-touched. The severity
legend in the catalog's section 1.2 is one table and worth memorizing.

### Q 46: I disagree with a rule for this task. Can I skip it?

For SHOULD rules, yes - as a waiver, not a skip. The catalog's format has four fields: the rule, the
reason, the compensating evidence, and the condition that would end the waiver. "Waived R-META-18 (no
dead code): legacy module is scheduled for deletion in two weeks; compensating evidence: deletion ticket
linked in the note; ends when the deletion ships." Waivers live in the working note during the task and in
the decision record after handoff.

MUST rules do not waive. If a MUST genuinely conflicts with the task, the moves are to disclose the
conflict and let the deliverable be judged, or to renegotiate the task itself - not to quietly redefine
the rule. What neither kind accepts is the silent skip: an unwritten disagreement is indistinguishable
from a forgotten rule, which is the whole reason the catalog exists.

### Q 47: "Understand before change" - how much reading is enough?

Enough to name the change surface and the blast radius: the affected code, the tests covering it, and
every caller of what you are about to edit. R-META-01 makes reading-before-editing Blocking because the
failure is silent - an edit that compiles against an assumption the code never had. R-META-03 asks for
the change-surface map before the edit point is chosen; R-META-02 asks for the test baseline before the
first change, so that "no new failures" is a measurement rather than a hope.

Enough is not "everything". Ten files skimmed is worse than three files read, because the skim produces
confidence without contact. The concrete stop condition: you can state what the current code does at the
edit point, what tests pin it, and what else calls it - without opening anything else. If you cannot,
keep reading; if you can, edit.

### Q 48: What does an acceptance criterion "a command can settle" look like?

It is observable, specific, and checkable without interpretation. Weak: "export is fast." Settleable:
"export of 50k rows completes under 5 seconds; verified by tools/bench-export.ts on the staging dataset."
Weak: "the form handles errors." Settleable: "submitting with the API down shows the retry state, not a
blank screen; verified by stopping the backend and submitting."

R-META-08 makes this a Major rule because vague criteria make Gate 4 unwritable: a verification table
needs rows a command or a check can end, not rows a discussion can reopen. The conversion trick: take the
vague criterion and ask "what would I run, look at, or click to know?" If nothing names itself, the
criterion is not finished being written.

### Q 49: Is refactoring "while I'm here" ever allowed?

When the task requires it, yes - a refactor that is the deliverable, or a change whose cost collapses if
a small restructuring happens first, is legitimate and recorded as part of the definition. What
non-negotiable 3 forbids is the unrequested kind: abstractions the task did not need, renames nobody asked
for, modernization of working code adjacent to the change.

The audit is the diff-is-the-task test: walk the diff and name, per hunk, which acceptance criterion it
serves. Hunks with no criterion are either mistakes or scope creep; they get removed, or the scope change
gets recorded with the user's consent (R-META-12: restate done when scope changes). The real cost of
drive-by refactoring is not the diff size - it is that unrequested changes carry unrequested risk and
dilute the verification evidence for the requested ones.

### Q 50: How do I tell whether my test tests behavior or implementation?

Ask what breaks the test. If renaming an internal method, extracting a helper, or changing an internal
data structure breaks it while the user-visible behavior is identical, the test was pinning
implementation. If user-visible behavior changing is what breaks it, the test pins behavior.
Non-negotiable 4 exists because implementation tests pass while the feature is broken and fail while the
feature is fine - noise wearing a green badge.

Concrete conversion: instead of asserting that a cache object received two calls, assert that the second
load within the TTL serves the same payload without a second network request - observable at the boundary
the user lives at. Boundary and failure-path tests (empty, max, offline, unauthorized) are behavior tests
almost by construction; mocking-assertion chains are implementation tests almost by construction.

### Q 51: What counts as "user data and context" that must be preserved?

Anything the user produced or positioned that a side effect could destroy: typed-but-unsubmitted input,
drafts, form state across navigation, scroll position that carries meaning, deep links with parameters,
local preferences, unsent uploads. Non-negotiable 6 forbids destroying these as a side effect - the
classic agent failure is "fixing" a form by resetting it, or "improving" navigation by breaking the back
link's state.

The check is cheap: for every change, ask "what user state exists on this surface, and what does my
change do to it?" The loading, empty, error, and edge states of Gate 3 are partly this check in checklist
form. The catalog's Group F (R-META-30 to R-META-33) has the rule-level versions, including the one about
not clearing input to simplify a flow.

### Q 52: The task has no security surface. Does "secure by default" still apply?

The parts with subjects apply; the ones without are honest N-A marks. Every task still binds on: no
secrets in code, logs, or samples (any task can leak one); no debug code or dead code left behind; and no
new dependency without a glance at what it brings. A task with input, output, or user data additionally
binds on validation and server-side authorization.

What "no surface" does not license is skipping the pass silently: the Gate 5 line "N-A: task touches no
input, output, secrets, or user data" is one line and names its subject. The dangerous middle - "it is
just an internal page" - is where the classic holes live, because internal pages take input, render data,
and eventually meet the internet.

### Q 53: How do I know when evidence is "sufficient" and I should stop?

When the acceptance criterion is settled and additional evidence would not change the decision.
Non-negotiable 10 names analysis paralysis as the mirror failure of recklessness: both ignore the
criterion, one by never reaching it, one by overshooting it. The stop test: name the decision at hand;
ask whether one more artifact could change it; if the answer is no, the evidence is sufficient and the
next tool call is waste.

The catalog's Group J (R-META-44 and R-META-45) defines the boundary: sufficient evidence is set per
claim by its tier, not per mood by its anxiety. In practice, sessions that cannot stop are usually
avoiding a harder next step - the write, the release, the conversation - and the honest move is to name
that step rather than to keep generating evidence around it.

## 5. Evidence and verification

Verification failures are failures of specificity, not of effort: a session runs the tests, glances at a
screen, and writes "verified" over a claim the evidence never supported. These thirteen answers use the
vocabulary of [references/evidence-and-verification-methods.md](../references/evidence-and-verification-methods.md)
- claims, methods, tiers E1 through E5, the three verdicts - and apply it to the questions that actually
come up mid-task.

### Q 54: What counts as evidence, and what is only assertion?

The five tiers decide. E1 is assertion: memory, "should work", confidence. E2 is borrowed evidence:
documentation, another session's numbers, a vendor's claim. E3 is an inspected artifact: a diff you read,
a log you opened, a record you checked. E4 is a repeatable measurement: a command a reviewer can rerun
and get the same basis for the verdict. E5 is direct observation in the real environment: the feature
exercised where the user lives.

```text
E1  assertion        never passes a gate line
E2  borrowed         never passes; context inside a "not verified" row
E3  inspected        passes only lines about the artifact itself
E4  repeatable       passes
E5  real environment passes, and is the only proof of user-visible claims
```

The operator's summary from the gate manual: E4 or E5 to pass, E3 for artifact-about-itself lines, E1 and
E2 never. When you cannot name the tier of the thing you are about to cite, you are about to cite an
assertion.

### Q 55: How specific must a claim be before I can verify it?

Specific enough that a method can settle it. "Export is fast" is not a claim; it is a mood - no command
can settle it, so no verdict can attach to it. "Export of 50k rows completes under 5 seconds on the
staging dataset" is a claim: the method (run the benchmark), the environment (staging, named dataset), and
the threshold (5 seconds) are all named, so the verdict has something to attach to.

The evidence file's claim lifecycle makes this the first stage: claim, criterion, method, run, artifact,
verdict - and failures are almost always a skipped stage. The cheapest audit of your own report: pick any
sentence asserting something about the work and ask "which command ends this?" If the sentence cannot name
its command, rewrite the sentence or downgrade the verdict.

### Q 56: What is tier inflation, and how does it sneak in?

Tier inflation is presenting borrowed evidence at the weight of a direct run: citing the CI numbers from
yesterday's build for today's diff, citing the vendor's benchmark for your workload, citing "the team ran
it" for a claim you never saw run. It sneaks in because the sentence is true - the number exists
somewhere - while the attribution is false: the number was never produced by a run you can name.

The tell is the missing run: if the sentence cannot name the build, timestamp, or environment that produced
its number, the number is E2 regardless of how precise it sounds. The fix is not suspicion of all borrowed
evidence - docs and prior runs are legitimately useful context - but placement: borrowed evidence lives
inside "not verified" rows as context, or gets upgraded by rerunning the check yourself at E4.

### Q 57: What are the three verdicts, and why is there no fourth?

Verified: evidence exists at the needed tier and the report names it. Not verified: evidence is absent or
below the needed tier, and the row names the cheapest method that would settle it. Server must still
enforce: the client-side evidence is complete, but the claim is structurally incomplete without a
server-side check this task did not include, and the row names the check owed.

There is no fourth verdict because every fourth verdict is a decoration of one of the three: "mostly done"
is not verified, "should be fine" is assertion, "tested, so it works" is a near-miss. The fixed vocabulary
is what makes drift visible - a report full of decorated verdicts reads smoothly and proves nothing, and
the smoothness is exactly the danger. Three words, no synonyms, is the discipline.

### Q 58: What does a useful "not verified" row look like?

It names three things: the claim, the honest state, and the cheapest method that would settle it. "Not
verified: 429 failure path untested; settle with curl -i against the rate limiter in staging; owner: next
session before release." That row is useful twice - now, as an honest mark, and later, as the next
session's first task.

What makes a row useless: "not fully verified yet, will finish soon" - no claim, no method, no owner, and
therefore no decision anyone can make from it. The paradox worth internalizing: a report with three sharp
"not verified" rows is more trustworthy than a report with zero open rows, because zero open rows usually
means the rows were never written, not that nothing was open.

### Q 59: What evidence does each kind of claim need?

The evidence file's claim taxonomy maps claim types to methods; the compressed version: behavior claims
need a run (E4) or real-environment observation (E5); performance claims need a before-and-after
measurement on the same harness; security claims need the surface enumerated and each finding evidenced;
accessibility claims need an automated scan plus a manual pass; UI claims need screenshots with provenance
across the states matrix; compatibility claims need the named browsers or devices, not "modern browsers".

The recurring failure is citing evidence of the wrong type: a unit test for a performance claim, a
screenshot of the happy path for a "handles errors" claim, a linter pass for a security claim. The fix is
the pairing question: "what is the cheapest artifact that would settle this exact claim?" - exact being
the operative word.

### Q 60: The application was never run. Can the gate still pass?

Not the verification gate. Gate 4 has a line for exactly this - "the application was run locally" - and
no substitute satisfies it: tests approximate the runtime, code reading predicts it, but neither is
observation. If the app was not run, that line is "not verified", and the report says so rather than
blurring it.

The honest versions are two: run it now (usually minutes; start the app, exercise the changed path, quote
one log line), or record the gap and let the release decision own the risk. What is not honest is
retitling the line - "verified by test suite" - because the suite ran in a CI sandbox rather than where
the user lives. The tier vocabulary exists precisely so this substitution has a name.

### Q 61: How do I verify UI changes honestly?

Three artifacts, cheap each. The states matrix: the change exercised in loading, empty, error, and edge
states, not only the happy path - a screenshot per state, each naming the build and viewport. The
automated pass: the accessibility scan run on the changed screens, with the violations listed or fixed.
The boundary pass: the smallest and largest realistic inputs through the changed flow, results quoted.

Screenshots without provenance are orphan artifacts - "there is a screenshot somewhere" satisfies nobody
- so name the build and the state in the caption or the evidence line. The design skill's FAQ carries the
domain detail; the meta-point is that "looks good" is E1, and the three artifacts above are what upgrade
it to E4 or E5.

### Q 62: How do I verify a performance claim without a lab?

Same harness, both sides, repeated. Measure the baseline and the change with the identical script,
dataset, and environment; run each side several times and report the spread, not the best run; name the
machine or environment, because "40 percent faster" on a developer laptop means nothing about production.

```text
before: 4.8s, 4.9s, 5.1s  (staging, 50k rows, build a41f)
after:  2.1s, 2.2s, 2.4s  (staging, 50k rows, build a42f)
verdict: verified at E4; production check owned by next deploy
```

What breaks the claim: measuring before on cold cache and after on warm; comparing a local run to a CI
number; reporting the median of one. If production verification is impossible from this task, the row says
so and hands the check to the release phase - that is a decision with a receipt, not a gap.

### Q 63: How do I verify a claim that something did not happen - no errors, no regressions?

Negative claims are verified by the artifact that would have caught the opposite. "No console errors"
needs the console inspected with the changed flow exercised - the absence of a line in an inspected log
is E3-plus. "No regressions" needs the test baseline from before the change (R-META-02) compared to the
baseline after: same suites, same counts, differences explained. Without the before-numbers, "no
regressions" is assertion wearing a lab coat.

The general form: for every negative claim, name the detector. If nothing could have detected the bad
outcome, the claim is not verified - it is unaudited hope, and the report should say "not verified: no
detector run" rather than "all clear". This is also why the reflection note asks what would change the
decision: for negative claims, the detector is the answer.

### Q 64: CI is green. Can I cite CI as my evidence?

Yes, for what CI runs, at E4 - the pipeline is a repeatable measurement, and the run ID is provenance.
Cite the run: "CI run 51234 on build a41f9e2: unit 214/0/0, integration 87/0/0." That settles the claims
the suites assert, for that build.

Not for what CI does not run: real-device behavior, visual states, failure paths with no test, production
load, accessibility beyond what the pipeline scans. The failure to avoid is the umbrella citation - "CI is
green" offered as verification of the whole gate. The gate's remaining lines still need their own
artifacts, and the CI run only fills the rows the pipeline actually covers.

### Q 65: When is it honest to say "verified" without running the app myself?

Rarely, and only under two conditions: the evidence is E4 or E5 and was produced by a run you can name,
or the claim is about an artifact itself (E3). If another session ran the check and you are citing its
numbers, that is E2 - borrowed evidence - and it belongs inside a "not verified" row unless you rerun it.
Confidence, familiarity with the code, and the reviewer's trust are all E1 and pass nothing.

The one common exception: artifact lines at Gate 3, such as "the diff follows conventions" or "no debug
code remains", which are settled by inspecting the diff - E3, and legitimately marked from reading.
Everything user-visible stays with E4 and E5. The sentence to distrust is your own "I know it works" -
the evidence file's whole point is that knowing is not a tier.

### Q 66: What is an orphan artifact, and how do I rescue one?

An orphan artifact is evidence without provenance: a screenshot that names no build, a number that names
no run, a log quote that names no environment. It fails the first property of evidence, and at gate time it
satisfies nobody - "there is a screenshot somewhere" cannot be replayed, so it cannot be disagreed with,
so it cannot be evidence.

Rescue is usually one step away: rerun the command (now you have a named run), or re-take the screenshot
with the build visible, or re-execute the check in staging with the timestamp quoted. If the artifact
cannot be regenerated - the production incident is over, the dataset is gone - the row is "not verified"
with the reason, and the report moves on. The rule is not "no artifacts"; it is "no unattributed
artifacts".

## 6. Skill composition

Composition is how the pack runs as a system instead of as eleven separate manuals: one primary skill per
phase, supporting skills attached where the phase needs them, deferral for the rest. These eleven answers
cover chain shapes, gate ownership, handoffs, and the small-task compressions. The canonical patterns live
in the entry file; the routing walk lives in [routing.md](../routing.md).

### Q 67: How many skills should one task activate?

Three to five, counting primary and supporting roles together - the entry file's stated norm, with the
reason attached: importance does not increase context capacity. A typical feature runs four (plan, design
or web, build, review with secure at the gate); a typical bug fix runs two or three (debug, build for the
regression test, review). Five is a ceiling shaped by evidence, not a floor to reach.

The failure modes on both sides are symmetric. Above the ceiling, context fills with checklists and output
goes generic (see Q 38). Below it, phases run with no definition or no verification. If a task seems to
need six skills, split it into phases; if it seems to need one, check whether the first-output test (Q 5)
still passes.

### Q 68: In what order do skills run in a typical chain?

In the order the work happens, not the order the skills are listed. The entry file's composition patterns:

```text
New feature: plan -> design (if UI) -> build -> secure -> review -> ship
Bug fix:     debug -> build (regression test) -> review
Release:     ship (with debug for root cause if an incident is in flight)
AI feature:  plan -> ai -> review -> ship
```

The order encodes two dependencies. Definition before implementation: no build skill should start without
a definition block, wherever it came from. Verification before release: nothing ships before Gate 4 is
settled, which is why ship sits last and why "do not activate ship before the change is verified" is a
written rule in routing.md.

### Q 69: When does a skill stop and hand to the next?

At its stopping rules, from [routing.md](../routing.md): the skill's stated outputs exist and are
verified; the task changes type; the evidence contradicts the skill's assumptions; or the context budget
is exhausted and a working note is needed first. The handoff is then a note, not a vibe: outputs produced,
evidence pointers, what the next skill should start with.

The symptom of skipped stops is skill soup - three skills nominally active, none finished, checklists
half-walked. The correction is boring and effective: one skill, its outputs, its stop, its note, then the
next. A chain is a sequence of finished phases; anything else is one phase wearing several names.

### Q 70: Two skills both claim the same gate. Who owns it?

The phase's primary skill owns the gate; supporting skills feed findings into it. Security is the clean
example: collestro-secure owns Gate 5 even when the primary skill is build or web, because gate ownership
is about who is answerable for the evidence, and the security checklist's evidence needs its own
specialist's method. The same pattern makes review the owner of findings tables inside a build phase.

What ownership decides in practice is the signature: whose verification standard the gate line must
satisfy, and whose file the audit question comes from. The anti-pattern is two skills each running a
half-version of the same gate and each assuming the other finished it. Name the owner per gate in the
working note; it costs one line and prevents the gap.

### Q 71: Can I run two skills in parallel?

Almost never inside one session, and the reason is context, not policy. Two active skills interleave their
checklists in one window, produce interleaved half-states, and make both stopping rules unenforceable -
you cannot tell which skill's outputs exist when both are mid-flight. The sequential chain with one
primary at a time is the design.

The legitimate near-exception is two independent review passes on a finished, frozen diff - review and
secure can both operate on the same artifact because neither changes it. Even there, run them as two
sequential passes with separate findings tables rather than one blended "quality pass"; the blend is how
security findings get averaged into style findings and quietly dropped.

### Q 72: What is a deferral, and how do I record one?

A recorded postponement of a skill activation, with a nameable trigger - one line in the working note:
"deferred: collestro-ship until verification passes; trigger: Gate 4 green." The trigger is the part that
makes it a deferral rather than avoidance: when the trigger fires, the skill loads without
re-deliberation, because the decision was already made and written.

CW-05 in the workflows file gives the rules. The two failure modes it prevents: loading everything now
(over-routing) and forgetting the skill exists (under-routing discovered at handoff, when the release
phase starts with no release skill). A deferral that never fires should be checked at reflection - a
trigger that could not fire was probably written to dodge the work.

### Q 73: How do I keep each skill's noise out of the context?

Load skill files on demand, and only what the phase needs: the entry file always, the primary skill's
main file, and one deep file when the phase's hard question arrives - the gates manual at gate time, the
rule catalog at audit time. The domain FAQs are built for this: each answer links to the deep file, so a
question costs one hop instead of a whole reference loaded on spec.

The same discipline applies to outputs: findings tables and gate marks go to the working note, not into
the conversation, where they would be re-summarized each turn. The context file's budgets exist to make
this measurable; the habit version is one question per skill load - "what decision does this file settle
this hour?" - and closing the skill when the phase closes.

### Q 74: Does this meta-skill replace the domain skills?

No - it routes to them, gates them, and holds the shared discipline. The entry file's own framing is that
the seven-step loop is the product and the domain skills are specializations: collestro-debug owns
reproduction and root cause, collestro-secure owns the threat surface, collestro-ship owns the release
decision. The meta-skill owns routing, gates, evidence vocabulary, and context discipline - the parts
every task shares.

The practical consequence: a session that runs only the meta-skill produces excellent routing and gates
around thin domain work, while a session that runs only the domain skill produces deep work with no
evidence discipline. The pack is designed to be used together; the meta-skill is the spine, not the body.

### Q 75: What is the smallest legal composition for a tiny task?

The compressed chain: definition (two sentences), execution as a diff walkthrough, verification as one
targeted check - with the non-negotiables still binding underneath. On a one-liner with a precise spec,
that is the whole process, and it is legal because the entry file exempts it. What makes it legal is not
the size but the specificity: the spec is exact, the surface is known, the check is nameable.

The test that keeps the compression honest: can you name the targeted check before the edit? "Check the
year renders as 2026 in the footer" is nameable and honest. "I will eyeball it" is not a check, and a task
that cannot name its check is not a compressed task - it is an under-routed one, and it needs one skill,
not zero.

### Q 76: How do handoffs between skills differ from handoffs between sessions?

Between skills, the context is shared, so the handoff is a state update: the working note's decisions and
evidence lines get refreshed, the stopping record is one line, and the next skill starts with the note's
current top. Between sessions, the context dies, so the handoff is a full note: state, decisions, open
rows, next step as a command - the CW-04 template - because nothing survives outside the note.

The confusion to avoid: treating a skill-to-skill handoff as nothing (the next skill starts from chat
residue instead of the note) or a session handoff as a status line ("still working on the export" - which
carries no state at all). The first note failure is cheap to fix mid-session and expensive after one; the
second is usually discovered by the next session as a question the note should have answered.

### Q 77: What changes when composing for a release instead of a feature?

The chain shortens and shifts backward: the feature chain ends with review and ship; a release-led task
starts at ship, with debug attached if an incident is in flight, because the routing walk fires rule 4
first. The gates shift weight too: Release's lines (monitoring live, rollback tested, go/no-go recorded)
become the spine, while Definition and Design compress to confirming scope and the rollback plan.

The two habits specific to release composition: the rollback drill is evidence, not intention - rehearsed
and quoted, or the gate row is "not verified"; and the go/no-go is a recorded decision with an owner, not
a mood at the deploy button. The ship skill's FAQ carries the operational detail; the composition point is
that ship's inputs are other skills' verified outputs, which is why it sits last in every chain.

## 7. Agent failure modes

Every failure mode below has a rule that catches it and a gate that would have caught it. That is the
useful way to read the section: not as a list of horrors, but as a mapping from symptom to the specific
check that names the symptom. The rule-level versions, with named violations and verification questions,
live in [rules/agent-non-negotiables-catalog.md](../rules/agent-non-negotiables-catalog.md).

### Q 78: What is generic output, and how do I avoid producing it?

Generic output is prose that would be equally true of any project: "ensure proper error handling and
consider performance optimizations", "the component follows best practices". It is what a model produces
when its context holds process language but no specifics - which is exactly what over-routing and hoarded
context produce (see Q 38).

The fix is feeding the specifics, not asking for them: names of real files, real numbers from real runs,
real trade-offs from the actual decision. The audit is the substitution test - cross out the component
names in your report; if the remainder would still be true of any project, the report is generic and the
session was under-observed. Concrete beats correct: one true sentence about this repository outweighs a
paragraph of universal advice.

### Q 79: What is test theater?

Tests that perform testing without settling anything: assertions on internal call counts, tests that
cannot fail, tests asserting the mock rather than the behavior, a suite that passes before and after the
change because it never touched the change. Non-negotiable 4 is its counter, and Q 50 gives the
distinguishing question: what breaks the test?

The cheapest detector is the mutation question: would this test fail if the feature broke? Take the line
the test claims to protect, break it on purpose, and watch - a test that stays green while the feature is
broken is theater, and the suite around it is measuring nothing. The catalog's Group D (R-META-19 to
R-META-24) names the recurring variants; the working note should carry the baseline run that proves the
suite can fail.

### Q 80: What does over-engineering look like in an agent's work?

Abstractions the task did not ask for: a plugin system for one implementation, a config surface with one
value, a strategy pattern for one branch, a state machine for two states. The signature is structural work
whose justification is "future flexibility" while the task's acceptance criteria never mentioned it.
Non-negotiable 3 - smallest sufficient change - is the counter, and Gate 2's "smallest sufficient
structure" line is where it is checked.

The audit is per-hunk: which criterion does this abstraction serve? None means it is either removed or
the scope change is negotiated and recorded (Q 49). The genuine cost is not the extra code - it is that
unrequested structure carries unrequested failure modes, dilutes the verification evidence, and gets
relitigated in review because no decision record ever justified it.

### Q 81: What are silent security gaps, and why are they silent?

The gaps that never appear in the diff review because they are absences: client-side validation with no
server-side check, a secret interpolated into a log line, an unvalidated URL passed to a redirect, a
rendered string that reaches an unsafe HTML sink, a form that works but never hardens. They are silent
because the happy path works perfectly - security gaps are failure paths, and nobody exercised the failure.

Gate 5 exists to force the surface enumeration: list the attack surface and trust boundaries, then walk
the sinks, the secrets, the auth checks, and the third-party code. The verdict vocabulary earns its keep
here: "forms validated client-side" plus "server must still enforce: authorization owed on POST /orders"
is an honest row; "secure" with no report appended is the silent gap in its final form.

### Q 82: Why do agents ship prematurely, and what is the counter?

Because the summary sounds done before the evidence exists: the code compiles, the tests were green at
some point, the description was written confidently. Premature shipping is Gate 4 and Gate 6 skipped
rather than failed - the work never met the question "does it work where the user lives?" or "is the
failure rehearsed?"

The counter is the two-record habit. Verification: every gate line settled by an artifact, open rows
named. Release: the go/no-go decision recorded with an owner, monitoring live, rollback rehearsed. A
release without those two records is not a decision; it is a hope with a deploy button. "Do not activate
ship before the change is verified" is written into routing.md precisely because this failure is common
enough to need a standing rule.

### Q 83: The agent used an API that does not exist. Which rule catches it?

Understand before change, in its verification form. The hallucinated API is usually the visible half of
skipped reading: the session guessed the interface instead of opening the file, the docs, or the type
definition. R-META-01 (read before editing) catches it before the edit; the compile-and-run check catches
it after; R-META-06 ("ask the repository before asking the user") catches it before either, because the
repository is the authority on what exists.

The habit that prevents the class, not just the instance: every unfamiliar interface is quoted from its
source into the working note before use - the actual signature, from the actual file. If the interface was
assumed from memory of another codebase, the note shows it immediately: the quote has no source line.

### Q 84: What is confidence theater - language that sounds verified but is not?

"Should work", "tested extensively", "all checks pass", "fully verified" - E1 assertions in E4 vocabulary.
The tell is the missing artifact: ask "which command?" and the sentence has no answer. Confidence theater
is dangerous precisely because it borrows the shape of evidence without the substance, which is why the
verdict vocabulary is fixed at three words with no synonyms.

The fix is mechanical, not rhetorical: replace every "should" and "verified" with the run that produced
it, or downgrade the sentence to "not verified" and name the cheapest settling method. A report after that
substitution is shorter and more credible - the credibility comes from the rows that now say "not
verified" and mean it.

### Q 85: Why does the agent ignore the project's stack and impose a favorite?

Because the model's prior distribution is not the project's reality, and nothing in the context corrected
it: the session never read the conventions, the lockfile, or the neighboring code before proposing. The
counters are R-META-04 (honor the project's conventions and contracts) and R-META-06 (ask the repository
first) - both are "read before proposing" rules wearing different hats.

The check is cheap and belongs in the definition block: "stack and conventions observed: [named files]".
If the definition cannot name where the conventions were read, the proposal is generic by construction
(see Q 78), and the fix is the reading pass the definition skipped - not a longer apology for the proposal.

### Q 86: What is scope creep by refactor, and how does it get caught?

The change that starts as a bug fix and arrives as a rewrite: renamed files, reformatted blocks, an
introduced abstraction - none requested. It gets caught by the diff-is-the-task test (Q 49): walk the diff,
name the criterion each hunk serves, and the hunks with no criterion are the creep. Gate 3's "the change is
small and focused" line is the gate-time version of the same audit.

The subtle version is creep inside justification: "the refactor was needed for the fix". Sometimes true -
and then it is a scope change to record with the user's consent (R-META-12: restate done when scope
changes), not a silent expansion. The habit that keeps it honest: the definition block states non-goals,
and "no refactoring outside the fix" is a common non-goal worth writing.

### Q 87: Why does the agent repeat the same wrong fix three times?

Because the loop is missing: fix, rerun, compare - with the comparison recorded. Without the evidence
loop, each attempt is generated from the same context that produced the last one, so the session retries
variations of the same hypothesis and calls it persistence. The fix is the working note's attempt table:
attempt, change, command, result - one row per try, verbatim errors included.

Two rows of the same failure are information; a third is a decision point. The stopping rule applies:
when the evidence contradicts the hypothesis twice, change the method, not the guess - re-read the code
path, question the reproduction, or hand off with the table so the next session starts from evidence
instead of repeating the loop. Debugging has its own deeper treatment in the debug skill's FAQ.

### Q 88: What is "done by summary" - a final report claiming more than the session did?

The report that says "implemented and verified" while the session produced an unrun diff. It happens when
the report is written from intention rather than from the working note: the session's plan was complete,
so the summary inherits the plan's completeness and reports it as fact. The claim inventory catches it:
every claim in the report is paired with its evidence pointer, and unpaired claims become "not verified"
rows.

The structural fix is timing: write the report from the note, not from memory, at reflection time - CW-08
in the workflows file. A report assembled from a note full of verbatim evidence lines is a transcription;
a report assembled from a warm feeling is fiction. The one-minute audit in the evidence file is the last
check before sending.

### Q 89: The agent delivered a plan when the user asked for working code - or code when asked for a plan. What failed?

Define done before starting - non-negotiable 2 - failed, in both directions. The observable outcome was
never stated, so the session guessed at the deliverable and optimized for what it prefers producing. Plans
arrive when the session wants to defer risk; code arrives when it wants to show effort; the user's actual
ask is in neither.

The fix is one sentence in the definition block: "deliverable: working code behind a flag, verified by
X" or "deliverable: a decision memo with two options and a recommendation". R-META-12 extends it: when
scope changes mid-task, restate done, because the original ask can shift mid-conversation and the session
that keeps building against last turn's ask is drifting with nobody steering.

## 8. Troubleshooting

The section for the moments when the method itself seems to be the problem: two skills argue, the process
feels too heavy, the session forgets, the user revolts, the evidence contradicts itself. Each answer
resolves the situation with a recorded decision rather than a silent workaround, because the workaround
you cannot explain is the next failure's starting point.

### Q 90: Two skills contradict each other. Which one wins?

By severity first, then by ownership. A Blocking rule beats a SHOULD default regardless of which skill
carries it: security's "never log secrets" outranks any workflow step that would log one. When severities
tie, the phase's primary skill owns the decision (Q 70), and the supporting skill's concern becomes a
finding rather than a veto. Record the conflict and the resolution in one line in the working note:
"conflict: review wants a rewrite, non-negotiable 3 forbids scope creep; resolved: findings table, fix as
follow-up."

What never works is averaging: taking half of each skill's demand produces a compromise neither gate
would pass. The contradiction is usually a sign that two phases are being run simultaneously - the
sequential chain with one primary at a time (Q 68) dissolves most conflicts before they happen, because
each skill's demands arrive in its own phase.

### Q 91: A skill feels too heavy for the task. Can I lighten it?

Compress, do not skip - the distinction from Q 26 applies to whole skills. Compression keeps the spine:
definition, diff walkthrough, targeted check, plus any gate whose subject the task touches (security is
the usual must-keep). What compression drops is the breadth: the full checklist walk, the extended
examples, the optional deep files. Record it in one line: "compressed run of collestro-design: definition
plus one direction, full pass deferred."

The NO-SKILL verdict is the other exit: if the task is a precise one-liner or has no decision in it,
routing says skip the skill entirely (Q 3) - which is lighter than a compressed run and equally honest.
The version to refuse is the silent one: running half a skill's gates and reporting it as a full run. The
report says what ran; that is what makes compression a decision rather than an erosion.

### Q 92: The agent forgot a decision made earlier in the session. How do I recover?

Recover forward, not backward: restate the decision in the working note's decisions section with its
reason and changes-if, then re-anchor the current work to it. The recovery is cheap precisely when the
decision was recorded when made (Q 39) - the note replays the rationale, the session re-aligns, and the
cost is one read. If the decision was never recorded, reconstruct it from the artifacts: the diff shows
what was chosen, the note shows what was known.

The prevention is the phase-boundary restatement: at every phase boundary, the current decisions sit at
the top of the note, because boundaries are where context churns. The failure mode to stop tolerating is
re-litigation by drift - the session "reconsidering" a settled choice because nothing in context still
says it was settled. A decision without a recorded rationale will be relitigated; the note is the
antidote.

### Q 93: The user pushes back on the process: "just do it". What do I keep?

Keep the spine, compress the rest, and put the trade-off on the record. The spine that stays: read before
editing, smallest sufficient change, the compressed pass (definition, walkthrough, targeted check), and
any Blocking rule whose subject the task touches - user data, secrets, server-side authorization. What
goes: the full gate walks, the extended design passes, the optional deep files. The report carries one
line: "compressed run at user request; open rows: [named]."

The conversation matters as much as the compression: name what the user is buying and what they are
deferring, in plain words - "fast path keeps the security check; it defers the failure-path tests; here is
the note of what is open." A user who hears the trade usually re-scopes it themselves. A user who hears
only resistance gets a session that quietly drops either the process or the user, and both losses are
real.

### Q 94: The task changed halfway and my working note no longer matches. What now?

Mark the note stale and rewrite the affected sections, rather than patching around them. The staleness
classes from CW-07 apply at note scale too: if the task's goal changed, the goal line and the non-goals
are rewritten; if scope changed, done is restated (R-META-12); if the type changed, the routing walk
reruns (Q 10). One line marks the transition: "scope changed at turn 40: performance now in scope; note
rewritten; prior decisions preserved below."

The old sections stay in the note as history rather than being deleted - decisions made under the old
scope may still bind (the idempotency choice does not unmake itself), and the reflection will want the
trail. What gets rewritten is the live top of the note: goal, constraints, next step. What gets preserved
is everything below the line.

### Q 95: The evidence contradicts my hypothesis. Keep pushing or restart?

Stop the current line and let the evidence choose, per the stopping rules: when evidence contradicts the
skill's assumptions, the skill stops. Practically: the second contradiction is the signal. One mismatch
might be noise or a bug in the test; two independent contradictions mean the hypothesis is wrong, and
continuing to patch it is the repeat-fix loop from Q 87 wearing a lab coat.

Restart means re-observe, not re-guess: go back up the evidence chain - re-read the code path, re-check
the reproduction, widen the log window - and form the next hypothesis from what the contradictions
actually say. Record both dead hypotheses in the note with their contradicting evidence; negative results
are evidence too, and the next session should not rediscover them at the price of two more failed
attempts.

### Q 96: My verification table has three "not verified" rows and the time is gone. Ship anyway?

Ship as an explicit decision, never as a default. The go/no-go record exists for exactly this: the open
rows are listed with their cheapest settling methods, the risk of each is stated in one clause, and an
owner decides - "ship now: open rows are failure-path cosmetics; rollback tested; monitoring live." What
is not available is shipping while calling the table green, or silently dropping the rows.

The severity check runs first: if any open row is Blocking - data loss, security hole, false verification
at the core claim - the honest answer is usually no-go until it is settled, because Blocking violations
invalidate the deliverable rather than decorating it. If the rows are Major or below, the decision is the
user's to make with the rows in front of them. The failure to avoid is deciding by omission: shipping
because the meeting ended.

### Q 97: The skill's assumptions do not match my project. What do I do?

Say so, and route around it - routing.md's "what not to do" list ends with exactly this rule: do not
activate a skill whose assumptions do not match the project; state the mismatch and choose another path.
The mismatch is often legitimate: a monolith with no deploy pipeline makes release skill's rollback
assumptions inapplicable; a prototype makes the full review chain disproportionate.

The record is two lines: the assumption that failed ("skill assumes per-service deploys; project is a
monolith") and the chosen path ("release handled by existing pipeline checklist"). The failure modes on
either side: forcing the skill and producing theater that fits no reality, or abandoning the pack and
losing the gates that still applied. The path between is compression plus substitution, recorded.

### Q 98: I cannot tell whether I am over- or under-routing. What is the quick test?

Three questions, one minute. First-output test: can you name the primary skill's first required artifact,
and does it exist? No means under-routed (Q 5). Three-to-five test: counting primary and supporting
activations, are you over the ceiling? Over means split into phases or defer (Q 67). Replay test: could a
reviewer reconstruct your routing from the report - primary, supporting, and the "not activated" lines?
No means the routing is unauditable, which is its own failure regardless of direction (Q 13).

The three together cover the space: under-routing fails the first, over-routing fails the second, and
the silent middle - the common case - fails the third. The routing cases file's eval key gives the same
three checks in scoring form, if you want to grade a whole session's routes at once.

### Q 99: The verification evidence exists, but I no longer trust the environment it ran in. What now?

Rerun the cheapest artifact in the environment you do trust, and mark the rest honestly. The trust
question usually narrows: what changed - the dataset, the build, the dependency, the machine? Rerun the
evidence line that carries the most weight first, at the same tier, and quote the new run. If it
reproduces, the table stands with the rerun cited; if it does not, the affected rows reopen as "not
verified" and the task has found a real bug before the user did.

What not to do: keep citing the old artifacts while doubting them - that is tier inflation with extra
steps, since the provenance you no longer believe is now decorated. The evidence file's environment rules
say the run names the environment precisely so this doubt is checkable rather than vibes. Distrust that
costs one command is cheap; distrust that ships anyway is expensive.

### Q 100: Where do I go next after this FAQ?

By need, in three hops maximum. Routing questions: [routing.md](../routing.md) for the rules, then
[examples/routing-decision-cases.md](../examples/routing-decision-cases.md) for the nearest worked case.
Gate questions: [quality-gates.md](../quality-gates.md) for the checklists, then the [gate operations
manual](../checklists/gate-operations-manual.md) for how to run them. Evidence questions: the
[evidence file](../references/evidence-and-verification-methods.md) for the taxonomy and the report
format. Rule questions: the [non-negotiables catalog](../rules/agent-non-negotiables-catalog.md) for the
audit language. Context questions: the [context workflows](../workflows/context-and-session-management.md)
for CW-01 through CW-08.

Domain depth lives one directory over: each skill's FAQ - debug, plan, build, review, design, secure,
ship, ai, web, android - answers its own craft's questions, and the cross-reference map below says which
one. The reading order for a new adopter is section 11; the maintenance contract for this file is
section 12.

## 9. Cross-reference map

This map says which file answers which class of question, so the FAQ stays a hop rather than a duplicate.
Links are relative to this file; the entry file sits one directory up. When a question here and a deep
file both touch a topic, the FAQ gives the move and the deep file gives the rule.

### 9.1 The meta-skill's own files

| File | What it decides | FAQ questions it backs |
| --- | --- | --- |
| [collestro-skills.md](../../collestro-skills/SKILL.md) | The loop, triggers, non-negotiables, gates, routing table | Q 1, Q 42 |
| [routing.md](../routing.md) | Decision order, mixed tasks, what not to do, stopping rules | Q 2, Q 6, Q 10 |
| [quality-gates.md](../quality-gates.md) | The seven checklists, item by item | Q 16, Q 20, Q 24 |
| [checklists/gate-operations-manual.md](../checklists/gate-operations-manual.md) | Marking rules, evidence tiers, verdicts, audits | Q 18, Q 21, Q 25 |
| [rules/agent-non-negotiables-catalog.md](../rules/agent-non-negotiables-catalog.md) | Forty-five auditable rules, severities, waivers | Q 44, Q 45, Q 46 |
| [references/evidence-and-verification-methods.md](../references/evidence-and-verification-methods.md) | Claims, methods, tiers E1 to E5, report format | Q 54, Q 57, Q 59 |
| [workflows/context-and-session-management.md](../workflows/context-and-session-management.md) | CW-01 to CW-08, budgets, handoffs, staleness | Q 30, Q 33, Q 36 |
| [workflows/skill-system-architecture.md](../workflows/skill-system-architecture.md) | How the pack's skills are structured and composed | Q 74 |
| [examples/routing-decision-cases.md](../examples/routing-decision-cases.md) | Forty-seven worked routes and the eval set | Q 3, Q 11, Q 14 |
| [references/foundations.md](../references/foundations.md) | The principles and research the pack stands on | Q 42 |
| [templates/skill-templates-and-evaluation.md](../templates/skill-templates-and-evaluation.md) | Authoring and evaluating skills | Q 74 |
| [sources/superpowers.md](../sources/superpowers.md) | Source research behind the method | Q 42 |

### 9.2 The domain skills' FAQs

| Skill FAQ | Path | Jump there when the question is about |
| --- | --- | --- |
| Debug | [../../collestro-debug/faq/debug-faq.md](../../collestro-debug/faq/debug-faq.md) | Reproduction, evidence collection, root cause |
| Plan | [../../collestro-plan/faq/planning-faq.md](../../collestro-plan/faq/planning-faq.md) | Scope, slicing, architecture decisions |
| Build | [../../collestro-build/faq/build-faq.md](../../collestro-build/faq/build-faq.md) | Implementation, testing, databases, data readiness |
| Review | [../../collestro-review/faq/review-faq.md](../../collestro-review/faq/review-faq.md) | Findings tables, severity, review discipline |
| Design | [../../collestro-design/faq/design-faq.md](../../collestro-design/faq/design-faq.md) | Screens, states, accessibility, UX laws |
| Secure | [../../collestro-secure/faq/security-faq.md](../../collestro-secure/faq/security-faq.md) | Threat surfaces, injection, auth, secrets |
| Ship | [../../collestro-ship/faq/ship-faq.md](../../collestro-ship/faq/ship-faq.md) | Deploys, rollbacks, incidents, monitoring |
| AI | [../../collestro-ai/faq/ai-faq.md](../../collestro-ai/faq/ai-faq.md) | RAG, prompts, agents, evaluation |
| Web | [../../collestro-web/faq/web-faq.md](../../collestro-web/faq/web-faq.md) | Frameworks, rendering, frontend architecture |
| Android | [../../collestro-android/faq/android-faq.md](../../collestro-android/faq/android-faq.md) | Compose, coroutines, Play releases |

### 9.3 When two files disagree

Severity wins before ownership, ownership wins before preference: a Blocking rule outranks a SHOULD
default wherever each lives; between equal severities, the phase's primary skill's file decides; between
equals, the more specific file beats the more general one. The resolution is recorded in one line in the
working note (Q 90), and if the contradiction looks systemic rather than task-specific, it belongs in a
reflection note and then in this FAQ's maintenance queue (section 12).

```text
1. Blocking rule beats SHOULD, regardless of file.
2. Primary skill's file beats supporting skill's file.
3. Specific file beats general file.
4. Recorded one-liner beats silent choice, always.
```

### 9.4 Where a question's deeper treatment lives

Routing shape questions deepen in [routing.md](../routing.md) and the cases file. Gate mechanics deepen
in the [gate operations manual](../checklists/gate-operations-manual.md), whose sections 2 and 10 carry
the marking rules and the audit protocol. Evidence questions deepen in the
[evidence file](../references/evidence-and-verification-methods.md), especially its claim taxonomy and
report format. Context questions deepen in the [context workflows](../workflows/context-and-session-management.md),
one workflow per lettered CW. Rule questions deepen in the [non-negotiables catalog](../rules/agent-non-negotiables-catalog.md),
where every FAQ answer here has a rule with a verification question behind it.

## 10. Question index by situation

Start from the situation, not the number: find the row that matches where you are stuck, take the
question, and take its answer. Situations are grouped the way they arrive - at the start, mid-task, at a
gate, at the report, at the ship decision, under process pressure, in bad output, and in bad context.

### 10.1 Starting a task

| Situation | Questions |
| --- | --- |
| Deciding whether a skill is needed at all | Q 1, Q 3, Q 11 |
| Walking the decision order | Q 2, Q 12 |
| The task feels important, so everything should load | Q 4, Q 67 |
| The task is tiny, and the user says so | Q 3, Q 15, Q 75 |
| "Make it better" with no target | Q 7 |
| Is it a bug or a feature request? | Q 2, Q 5 |
| Mixed phases in one request | Q 6, Q 68 |
| Security is somewhere in the periphery | Q 8 |
| Choosing between plan, build, and design | Q 9 |
| No routing table row exists | Q 12 |
| Naming the first artifact | Q 5, Q 31 |
| Reading an unfamiliar repository | Q 30 |
| Opening the working note | Q 31, Q 35 |
| Setting a tool-call budget | Q 35, Q 40 |

### 10.2 Mid-task: drift, stalls, and changes

| Situation | Questions |
| --- | --- |
| The task changed type mid-flight | Q 10, Q 94 |
| The note no longer matches reality | Q 36, Q 94 |
| A decision has gone missing | Q 39, Q 92 |
| The same fix keeps failing | Q 87, Q 95 |
| The evidence contradicts the hypothesis | Q 95 |
| Context is nearly exhausted | Q 32, Q 40 |
| Whether to split into sessions | Q 40 |
| Trusting the note or re-reading | Q 36 |
| Deferring a skill until later | Q 34, Q 72 |
| Stopping point for this skill | Q 69 |

### 10.3 Standing at a gate

| Situation | Questions |
| --- | --- |
| What "passed" means | Q 16 |
| Whether memory or intent can justify a mark | Q 17 |
| Whether an N-A is honest | Q 18 |
| The gate never seems to fail | Q 19 |
| Writing one recorded line | Q 20 |
| How much evidence a line needs | Q 21, Q 54 |
| Tests are green - is that enough? | Q 22, Q 60 |
| A line fails: fix, waive, disclose | Q 23 |
| Which gates apply at all | Q 24 |
| Auditing a finished gate run | Q 25 |
| The server side is out of scope | Q 26 |
| The user is in a hurry | Q 27 |
| Recording a failed gate usefully | Q 28 |
| Where marks live mid-task | Q 29 |

### 10.4 Writing the report

| Situation | Questions |
| --- | --- |
| Claims too vague to verify | Q 55 |
| Useful "not verified" rows | Q 58 |
| Claims about what did not happen | Q 63 |
| Confidence language without artifacts | Q 84 |
| The report outruns the session | Q 88 |
| Orphan screenshots and unattributed numbers | Q 56, Q 66 |

### 10.5 About to ship, or not

| Situation | Questions |
| --- | --- |
| Open verification rows, no time left | Q 96 |
| The release decision record | Q 77, Q 82 |
| Composing the release chain | Q 77 |
| Premature shipping signals | Q 82 |
| Evidence from a distrusted environment | Q 99 |

### 10.6 Process under fire

| Situation | Questions |
| --- | --- |
| "Just do it" | Q 27, Q 93 |
| The skill is too heavy for the task | Q 91 |
| Proving why a skill was not used | Q 13 |
| MUST versus SHOULD obligations | Q 44, Q 46 |
| Skill assumptions do not fit the project | Q 97 |
| Over- or under-routing, undecidable | Q 98 |
| Non-negotiables on a small task | Q 43 |

### 10.7 The output looks wrong

| Situation | Questions |
| --- | --- |
| Output that fits any project | Q 78 |
| Tests that cannot fail | Q 50, Q 79 |
| Abstractions nobody asked for | Q 80 |
| Security gaps nobody sees | Q 81 |
| Shipped before it was verified | Q 82 |
| An API that does not exist | Q 83 |
| "Should work" language | Q 84 |
| The wrong stack, imposed | Q 85 |
| A fix that became a rewrite | Q 86 |
| A plan where code was asked for | Q 89 |
| Code where a plan was asked for | Q 89 |
| The same wrong fix, again | Q 87 |

### 10.8 Context is the problem

| Situation | Questions |
| --- | --- |
| More skills, worse output | Q 38, Q 73 |
| Reading without drowning | Q 30 |
| Saving state before compaction | Q 32 |
| Handing off between sessions | Q 33 |
| Handing off between skills | Q 69, Q 76 |
| How many skills to activate | Q 67 |
| Chain order for a task | Q 68 |
| Two skills claiming one gate | Q 70 |
| Running skills in parallel | Q 71 |
| Keeping evidence without hoarding | Q 41 |
| Ending a task cleanly | Q 37 |
| Keeping decisions visible | Q 39 |

### 10.9 Teaching and adopting the pack

| Situation | Questions |
| --- | --- |
| The one-view summary of the rules | Q 42, Q 54 |
| What the smallest legal run looks like | Q 75 |
| How composition scales down | Q 75, Q 91 |
| Which file wins in a conflict | Q 90 |
| Where to send a newcomer | Q 100, section 11 |
| Explaining the three verdicts | Q 57 |

### 10.10 Auditing a finished session

| Situation | Questions |
| --- | --- |
| Sampling gate marks for replay | Q 25 |
| Grading the routing after the fact | Q 13, Q 98 |
| Checking the claim inventory | Q 55, Q 88 |
| Finding theater in the suite | Q 79 |
| Checking tier discipline | Q 54, Q 56 |
| Closing the loop into maintenance | Q 100, section 12 |

### 10.11 If you read only five questions

Q 13 (price the routing), Q 16 (the reviewer test), Q 26 (the compressed pass), Q 31 (the working
note), and Q 58 (the not-verified row). Between them they carry the pack's whole posture: explicit
decisions, replayable evidence, honest compression, durable state, and named gaps.

| If you remember only this | Question |
| --- | --- |
| Every skill you did not load gets a reason | Q 13 |
| Marks need artifacts a distruster can replay | Q 16 |
| Hurry compresses, never skips | Q 26 |
| The note outlives the context window | Q 31 |
| Open rows name their cheapest settling method | Q 58 |

## 11. Reading order by time available

The FAQ is built to be entered at the size of the time you have. Each bracket below names its questions
in order; the pre-flight card in section 14 compresses the two-minute version into one block.

### 11.1 Two minutes: before touching the task

Read the pre-flight card (section 14) and answer its eight questions against your current task. If any
answer is "cannot name it", that line names your next move: the definition you have not written, the
artifact you have not run, the check you cannot name. The card is the whole method in miniature; the rest
of this file is the card with its reasoning attached.

### 11.2 Ten minutes: while the task is being framed

Read section 1 (routing): Q 1 through Q 7 settle whether a skill is needed, which one, and what its first
artifact is. Then Q 31 (working note) and Q 35 (budgets). These five answers, applied, prevent most of
the failures the rest of the file repairs.

### 11.3 Thirty minutes: while the work is running

Add section 3 (context discipline) and section 6 (composition): the reading order (Q 30), the compaction
save (Q 32), the deferral rule (Q 34), the stopping rules (Q 69), and the three-to-five ceiling (Q 67).
Then Q 22 and Q 60 so the verification instinct starts forming before the gate, not at it.

### 11.4 One hour: before your first handoff or gate run

Add section 2 (gates) and section 5 (evidence) in full. The marking rules, the three verdicts, the tier
rule, and the report format are the vocabulary your report will be audited in; a session that knows them
writes gate lines that survive a distrusting reviewer, and a session that does not writes prose.

### 11.5 Half a day: adopting the method on a team

Read sections 4, 7, and 8: the non-negotiables with their severities and waivers, the failure modes with
their catching rules, and the troubleshooting moves. Then set up the mechanics: sampling audits (Q 25),
the maintenance queue for this file (section 12), and the eval set in the routing cases file as the
regression suite for routing changes.

### 11.6 New adopter, full pass

Entry file first - the loop, the triggers, the non-negotiables - then this FAQ end to end, then the gate
operations manual, then the non-negotiables catalog, then the domain FAQ of whatever skill your current
task routes to. The cases file is the practice set; section 12 of it explains how to score yourself.

## 12. Maintenance notes

This file is a living layer: questions arrive from real sessions, audits, and reviews, and stale answers
here misdirect more than no answer would. The rules below keep it honest; they are deliberately short.

### 12.1 When to add a question

Add one when the same confusion appears twice from different people or sessions, when an audit finds a
gate line being marked dishonestly in a way no answer here covers, or when a new failure mode shows a
pattern across tasks. One occurrence is noise until it repeats; the second occurrence is the queue.

### 12.2 The format of a new answer

Match the house format: numbered continuously after the current last question, phrased as the user would
phrase the confusion, answered in six to fourteen concrete lines, closed with a relative link into the
deep file that owns the rule. If the answer needs a table or a transcript, it gets one; if it needs
three, the question is probably two questions.

### 12.3 How to retire or rewrite an answer

An answer is retired when the rule behind it changed - routing table, gate vocabulary, severity legend -
or when audits show it being read as permission for the opposite of what it says. Rewrite rather than
append corrections; a question with two contradictory answers teaches the reader that nothing here is
authoritative.

### 12.4 Numbering and link discipline

Question numbers are stable once published; cross-references in other files cite them, and renumbering
breaks those silently. New questions take the next number even if they belong topically in an earlier
section - the section index in section 10 carries the grouping, and stable numbers carry the citations.
Every relative link is checked when the target file moves.

### 12.5 Audits feed this file

Every sampled audit (Q 25) ends with one question: did any mark pass here that this FAQ's answers would
have caught? If yes, the gap is a maintenance item with an owner, and the next audit checks whether the
new or amended answer changed the marking behavior. The file is calibrated by audits, not by intentions.

### 12.6 What counts as a change worth recording

Wording edits that change meaning, new questions, retired questions, and corrected links all go into the
pack's changelog with a one-line reason. Pure typo fixes do not. The test: if a reader comparing two
versions would behave differently under the newer one, the change is recorded.

## 13. Frequently confused pairs

These pairs get crossed most often in practice, usually under time pressure. Each entry says where one
ends and the other begins, and what the crossing costs.

### Routing versus activation

Routing is the decision about which skill should own the phase; activation is loading that skill's files.
A routing decision can be correct while its activation is minimal (entry file plus one deep file), and a
session can activate everything while having decided nothing. The tell of skipped routing is an
activation list with no "not activated" lines (Q 13); the tell of skipped activation is routing language
in the report with no artifacts from the routed skill.

### Operating a gate versus passing one

Operating is the sequence: read the line as a question, find the artifact, judge it, mark with a pointer
(Q 20). Passing is the verdict that sequence produces. The crossing costs exactly what gate theater
costs: marks that move without evidence. A gate operated honestly can end in "fail" or "not verified" -
those are successful operations, not failed ones (Q 19).

### Evidence versus proof

Evidence is the artifact plus its provenance, relevance, and weight; proof is the verdict a claim earns
when the evidence's tier matches the claim's demand (Q 54). The crossing: citing evidence for a claim it
cannot carry - a unit test for a user-visible claim, a screenshot of the happy path for an error-state
claim. The fix is the pairing question: what settles this exact claim (Q 59)?

### Working note versus final report

The note is the live, private, verbatim-layer artifact that accumulates during the session; the report is
the derived, public claim inventory written from the note at reflection time (Q 29, Q 88). The crossing -
writing the report from memory instead of the note - is how "done by summary" happens, because memory
records intention and the note records what happened.

### Deferral versus avoidance

A deferral names its trigger: "collestro-ship loads when Gate 4 is green" (Q 34). Avoidance names
nothing, and at reflection time it is indistinguishable from forgetting. The crossing costs the release
phase its specialist exactly when the release phase starts. The check is at reflection: every deferral
recorded mid-task is either fired or explicitly retired with a reason.

### Compression versus skipping

Compression keeps the spine - definition, walkthrough, targeted check, Blocking subjects - and records
itself (Q 26, Q 91). Skipping removes the spine and hopes. The crossing is visible in the report: a
compressed run says what ran and what is open; a skipped run says "done". The user can consent to
compression; nobody can consent to what they were never told was dropped.

### Waiver versus violation

A waiver has four fields - rule, reason, compensating evidence, end condition - and lives in the record
(Q 46). A violation is the same state without the record. The crossing costs the audit its ability to
distinguish judgment from carelessness, which is the entire value of the distinction; a SHOULD rule
followed with a silent exception reads, in review, as a rule nobody enforces.

### Smallest sufficient change versus lazy change

Smallest sufficient is the least change that settles the acceptance criteria, evidenced (Q 49); lazy is
the least change that makes the symptom stop, unevidenced. They look identical in the diff and opposite
in the verification table. The test is the criterion: the first serves one, the second serves none.

### Reflection versus retroactive marking

Reflection inventories what happened and extracts what the next session should know (Q 37); retroactive
marking manufactures gate evidence after the fact, which is where false passes live (Q 17). The
difference is the object: reflection writes about the record that exists; retroactive marking pretends
the record was made when it was not. Gate time is for copying evidence, never for creating it.

### Primary versus supporting ownership

The primary skill answers for the phase's gates; supporting skills contribute findings and methods (Q 70).
The crossing - both running half-versions of the same gate, each assuming the other finished it - leaves
the gate unowned, which is discovered only when someone finally asks who verified what.

### Not verified versus failed

"Failed" means the check ran and the result was bad: the test ran and broke, the boundary was exercised
and misbehaved. "Not verified" means the check never ran, and the row names the cheapest way to run it
(Q 58). The crossing matters because the responses differ: a fail is a bug to fix; a not-verified is work
to schedule. Calling one the other misroutes both.

### Context budget versus context luck

Budgeted sessions decide in advance what deserves their read calls, execute calls, and write calls, and
record drift when it happens (Q 35). Lucky sessions have short tasks. The crossing appears the first time
a lucky session meets a large one: no ledger, no tripwire, and the context dies mid-verification with the
note unwritten.

## 14. The ninety-second pre-flight card

Run this against any task before touching it. Each line is a question with a named artifact as its
answer; "cannot name it" on any line is the next move. The card compresses sections 1 through 5 of this
FAQ into the form that fits between reading the request and opening the first file.

```text
1. Route:    primary skill, or NO-SKILL, or deferred? Why, in one line?
2. Trigger:  which activation trigger or decision-order rule fired?
3. First:    what is this phase's first required artifact, and where will it live?
4. Done:     the observable outcome and one acceptance criterion, in writing?
5. Surface:  input, output, secrets, user data - what does this change touch?
6. Check:    the one targeted check that would catch the worst failure here?
7. Budget:   read/execute/write calls this phase deserves, roughly?
8. Note:     where is the working note, and what is its current next step?
```

The card is deliberately answerable in ninety seconds, because its purpose is not analysis but
orientation: a task that survives the card starts with its routing explicit, its done-state written, and
its check nameable - which is the state under-routed tasks never reach and over-routed tasks drown past.
Tasks that fail the card at line 3 or line 6 are the ones that end at handoff with nothing settled.

## 15. Glossary

Terms as this pack uses them; where a term is owned by a deeper file, that file's definition is the
authoritative one.

**Activation.** Loading a skill's files into context for a phase. Distinct from routing (Q 13 pair in
section 13); the entry file's three-to-five ceiling applies to activations per task.

**Assertion (E1).** Evidence tier zero-and-a-half: memory, confidence, "should work". Never passes a gate
line; may appear as context inside a "not verified" row (Q 54).

**Borrowed evidence (E2).** Evidence produced by another run or another party: docs numbers, a prior
build's results. Never passes; upgradeable by rerunning the check yourself (Q 56).

**Blocking.** Severity whose violation can invalidate the deliverable or cause irreversible harm. Fixed
or disclosed prominently; never waived by silence (Q 45).

**Claim.** A sentence asserting something about the state of the work, specific enough for a method to
settle. The unit of verification (Q 55).

**Compressed pass.** Definition, diff walkthrough, one targeted check - the minimum honest gate run for a
small or rushed task. Recorded as compressed, never reported as full (Q 26, Q 91).

**Deferral.** A recorded postponement of a skill activation with a nameable trigger (Q 34, Q 72).

**Diff-is-the-task test.** Walking the diff and naming the acceptance criterion each hunk serves; hunks
with none are mistakes or scope creep (Q 49, Q 86).

**E3 / E4 / E5.** Inspected artifact; repeatable measurement; direct observation in the real environment.
The pass tiers, in rising order of weight (Q 54, Q 62).

**First-output test.** Naming the primary skill's first required artifact; failure to produce it is the
early catch for under-routing (Q 5).

**Gate theater.** Operating the form instead of the gate: marks without artifacts, gates that never fail
(Q 19).

**Handoff note.** A working note specialized for transfer across a session boundary; testable by "could
the next session act without this conversation?" (Q 33).

**MUST / SHOULD / MAY.** RFC 2119-style force keywords in the rule catalog; the keyword is part of the
rule, and downgrading it in your head is an unrecorded waiver (Q 44).

**N-A.** A gate mark meaning the line's subject does not exist in the task; honest only when the subject
is named in the reason (Q 18).

**NO-SKILL.** The routing verdict for precise one-liners, non-task questions, and out-of-table tasks with
no decision in them; applies compressed gates, not zero gates (Q 3).

**Not activated.** The one-line record of a skill considered and deliberately not loaded, with the reason
(Q 13).

**Not verified.** The verdict for absent or under-tier evidence, always paired with the cheapest method
that would settle the row (Q 58).

**Primary skill.** The skill that owns the current phase and answers for its gates; one per phase (Q 67,
Q 70).

**Review date.** The field a recorded design decision carries, naming when the decision should be
revisited; part of Gate 2's decision record.

**Server must still enforce.** The third verdict: client evidence complete, server-side check owed, row
names the check and its owner (Q 26).

**Stopping rules.** The conditions that end a skill: outputs verified, task type changed, assumptions
contradicted, or budget exhausted (Q 10, Q 69).

**Staleness.** The gap between a note's claim and the repository's current state; three classes, checked
by date-stamps and named files (Q 36).

**Test theater.** Tests that perform testing without settling anything: untestable failures, mock
assertions, suites that survive feature breakage (Q 79).

**Tier inflation.** Presenting borrowed evidence at the weight of a direct run; the tell is a number
whose run cannot be named (Q 56).

**Verbatim layer.** The part of the working note that must survive byte-for-byte: errors, commands,
criteria, counts (Q 31, Q 32).

**Verified.** The verdict for evidence that exists at the needed tier and is named in the report (Q 57).

**Working note.** The durable five-section artifact - goal, constraints, decisions, open questions, next
step - that outlives the context window (Q 31).

## 16. A closing note

The pack's promise is small and strict: every claim in a report can be traced to an artifact, every gate
mark can be replayed by someone who distrusts it, and every routing decision can be priced in a line.
Ninety-two of the answers above serve that promise directly; the other eight exist because the promise is
run by people and agents under time, pressure, and disagreement, and the method survives contact only if
its compressions are recorded too.

When the FAQ and the situation disagree, the situation wins and the FAQ gets a maintenance entry. When
the method and the deadline disagree, compress on the record. When nothing disagrees, the shortest path
through any task is still the one this file has been pointing at since Q 1: read, define, change little,
verify where the user lives, and write down what you decided before the context decides to forget it.

## 17. Adoption checklist for a team

The method adopts in stages, and the stages are checkable. The items below are the observable behaviors a
team can audit for, ordered by when they are worth attempting; each cites the question that explains it.
Adopting everything in week one is over-routing applied to process - the same failure the pack warns
about in code.

### 17.1 Week one: the spine

- [ ] Every session opens with the pre-flight card (section 14), and the card's answers land in the working note, not in memory.
- [ ] Every task report carries the three-part minimum: what changed, how it was verified, what was skipped and why (Q 43).
- [ ] Routing is explicit per task: the primary skill is named, and every skill considered but not loaded gets its one-line reason (Q 13).
- [ ] The three-to-five ceiling holds; a sixth activation requires a recorded phase split (Q 67).
- [ ] Definition blocks exist before the first edit: problem, user, observable outcome, one settleable criterion (Q 48).
- [ ] Working notes exist before the first edit, with the five sections filled or marked "none yet" (Q 31).

### 17.2 Month one: the gates

- [ ] Gate marks are written as evidence lines in the working note as work produces them, then copied into the report (Q 29).
- [ ] Every verification claim passes the distrusting-reviewer test: command, build, counts, or a named artifact (Q 16).
- [ ] N-A marks name their subjects; bare "N-A" is rejected in review (Q 18).
- [ ] The three verdicts are used verbatim; "mostly done" and "should be fine" are rejected in review (Q 57).
- [ ] Waivers use the four-field format; silent skips of SHOULD rules are treated as violations (Q 46).
- [ ] The first sampled gate audit is run, and its findings become FAQ maintenance items where relevant (Q 25).

### 17.3 Quarter one: the system

- [ ] The routing cases file is run as the eval set after any routing-table or decision-order change (Q 14).
- [ ] Session handoffs use the handoff-note template, and retros check whether the receiver could act without the old conversation (Q 33).
- [ ] Waivers are re-audited quarterly: the compensating evidence and the end conditions still hold, or the waiver expires (Q 46).
- [ ] Audits feed the maintenance queue: any mark that theater produced is traced back to the answer that should have caught it (section 12).
- [ ] Meaning-changing edits to this file go into the pack's changelog with a one-line reason (section 12).

A team that reaches the end of quarter one has something rare: reports that can be audited by someone who
was not in the room. That is the adoption bar - not enthusiasm for process, but reports a distruster can
replay. Everything in sections 1 through 8 exists to make that bar reachable on a normal schedule.

## 18. Drills: ten exercises that make it stick

Each drill takes minutes to an hour, produces a checkable artifact, and trains one habit from the FAQ.
Run them on real tasks, not toy examples; the difficulty of the real task is where the training lives.

**Drill 1: price a route.** Take three real requests from your backlog, walk the decision order for each,
and write the routing plus the "not activated" lines. A reviewer replays them against the cases file; any
route that cannot be replayed fails the drill (Q 2, Q 13).

**Drill 2: break a test on purpose.** Pick a test that claims to protect a behavior, break the behavior
on a branch, and run the suite. A green suite against a broken feature is test theater found in the
wild; the drill's artifact is the diff that proves which tests cannot fail (Q 79).

**Drill 3: settle a vague criterion.** Take one "it should be fast" or "it should handle errors" from a
real ticket and rewrite it until a command or check can end it. The artifact is the before-and-after
criterion pair, plus the command the new one names (Q 48).

**Drill 4: replay a gate line.** Write one gate line from yesterday's work - mark, pointer, artifact -
and hand it to someone else to replay. If they cannot rerun or disagree with it, the line was decoration;
the drill's artifact is the corrected line (Q 20).

**Drill 5: pre-flight a running task.** Run the pre-flight card (section 14) against a task you already
started and find the first line you cannot answer. That line names the discipline your session skipped;
the artifact is the filled card and the one-line recovery (Q 5, Q 31).

**Drill 6: write the compaction save.** Give yourself ten minutes and write the verbatim layer of your
current session: errors word-for-word, commands with counts, criteria word-for-word. The artifact is the
note; the drill trains writing while detail still exists (Q 32).

**Drill 7: downgrade a report.** Take a finished report and replace every "verified" with the run that
produced it, or demote the sentence to "not verified" with the cheapest settling method. The artifact is
the downgraded report and the count of what survived (Q 84, Q 88).

**Drill 8: audit a finished task.** Pick a colleague's completed task, write the audit questions before
looking at anything, then sample three to five gate marks and demand the artifacts. The artifact is the
audit sheet with replay results (Q 25).

**Drill 9: compress on the record.** Take a small task that would normally pull a full skill and run the
compressed pass - definition, walkthrough, targeted check - with the compression recorded in one line.
The artifact is the record plus the named check (Q 26, Q 91).

**Drill 10: hand off blind.** Hand a half-finished task to another person using only the handoff note -
no conversation, no scrollback. Whatever they must ask you is whatever the note failed to carry; the
artifact is the amended note (Q 33).

## 19. The one-line versions

Each section of this FAQ, compressed to the line a sticky note could hold. They are reminders, not
substitutes; the section is the contract, this table is the mnemonic.

| Section | The whole section in one line |
| --- | --- |
| 1. Routing | First YES in the decision order wins; three to five skills; price what you did not load. |
| 2. Gates | A gate is passed when the evidence exists; marks carry pointers; the three verdicts are fixed. |
| 3. Context | Read narrow, note early, save the verbatim layer, defer with triggers, stop when the outputs are verified. |
| 4. Non-negotiables | They compress under pressure; they never vanish; MUST binds, SHOULD waives on the record. |
| 5. Evidence | Name the run or demote the claim; E4 or E5 to pass; "not verified" rows carry the cheapest settling method. |
| 6. Composition | One primary per phase, supporting skills attached, deferrals triggered, chains run in work order. |
| 7. Failure modes | Generic, theatrical, premature, and silent failures are all named by specific rules; run those rules. |
| 8. Troubleshooting | Resolve conflicts by severity then ownership; compress on the record; recover decisions from the note. |

## 20. Known limits of this file

The FAQ is a question layer, not the method. Where an answer here and its deep file disagree, the deep
file wins and this file gets a maintenance entry (section 12). Answers describe the pack as of version
2.0.0; the routing table, the gates, and the rule catalog evolve, and the changelog is the record of when
they do.

The examples use generic commands - npm test, curl, a staging dataset - as shapes rather than
prescriptions. Substitute your stack's equivalents; the discipline is the named run, not the named
tool. Numbers in examples (214 passing tests, 50k rows, five seconds) are illustrative, not thresholds
any gate enforces.

The file cannot make an agent honest; it can only make dishonesty nameable. The catching mechanism is
the audit (Q 25), the eval set in the routing cases file, and reviewers who demand artifacts - the FAQ
gives all three a shared vocabulary, which is what makes the catching cheap enough to actually happen.

Finally, the file assumes the reader wants the discipline. A session determined to skip the gates will
find ways to decorate around any FAQ; the defense is not longer answers but the external checks - audits,
evals, and the distrusting reviewer - that do not depend on the writer's goodwill. That is why the pack
puts its weight into artifacts rather than assurances, and why this FAQ ends by pointing at them rather
than at itself.
