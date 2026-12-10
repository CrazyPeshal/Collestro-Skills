# Gate operations manual

This manual says how to operate the seven quality gates of the Collestro pack honestly: what evidence satisfies each checklist line, what evidence merely looks like evidence, when "not applicable" is a legitimate mark and when it is a quiet skip, how gate fraud looks from the inside, and how the gates hold each other shut. The checklists themselves live in [quality-gates.md](../quality-gates.md); the claim, method, and verdict vocabulary lives in [evidence-and-verification-methods.md](../references/evidence-and-verification-methods.md); the rule-level audit language lives in [agent-non-negotiables-catalog.md](../rules/agent-non-negotiables-catalog.md). This file does not restate those checklists. It says how to run them.

A gate is passed when its evidence exists, not when its boxes are ticked. Everything in this manual serves that one distinction.

<a id="table-of-contents"></a>

## Table of contents

- [1. How to operate a gate](#1-how-to-operate-a-gate)
- [2. Marking rules: pass, fail, and N-A](#2-marking-rules-pass-fail-and-na)
- [3. Gate 1: Definition](#3-gate-1-definition)
- [4. Gate 2: Design](#4-gate-2-design)
- [5. Gate 3: Implementation](#5-gate-3-implementation)
- [6. Gate 4: Verification](#6-gate-4-verification)
- [7. Gate 5: Security](#7-gate-5-security)
- [8. Gate 6: Release](#8-gate-6-release)
- [9. Gate 7: Reflection](#9-gate-7-reflection)
- [10. Gate audits: sampling and calibration](#10-gate-audits-sampling-and-calibration)
- [11. Cross-gate quick reference](#11-cross-gate-quick-reference)

<a id="1-how-to-operate-a-gate"></a>

## 1. How to operate a gate

<a id="1-1-what-operating-a-gate-means"></a>

### 1.1 What operating a gate means

Operating a gate is not filling a form. Each checklist line in [quality-gates.md](../quality-gates.md) is an audit question, and operating the gate means answering it with an artifact that already exists: a command output, a diff, a record, a screenshot with provenance, a quoted log line. If the answer has to be invented at gate time, the gate is not being operated - it is being decorated.

The practical test for any line is: "could a reviewer who distrusts me settle this line from my report alone?" A report that says "tests pass" fails the test. A report that says "verified: `npm test -- --filter=autosave`, 214 passed / 0 failed / 0 skipped, on build a41f9e2" passes it, because the reviewer can replay the command and disagree with the verdict if the evidence is wrong.

Operating a gate honestly has three costs, and all three are cheap compared to the cost of a false pass:

- **Time before the gate.** Evidence is produced by the work, not by the gate. A session that follows the non-negotiables catalog arrives at Gate 4 with its evidence already lying around; a session that improvises has to fabricate a paper trail retroactively, and retroactive evidence is where fraud lives.
- **Writing.** Every mark needs a pointer to its artifact. One line per checklist item is enough; paragraphs are not the point.
- **Discomfort.** A gate run honestly will sometimes say "not verified" or "fail". That discomfort is the product working. A gate that never fails is a gate nobody is actually operating.

<a id="1-2-the-question-each-gate-answers"></a>

### 1.2 The question each gate answers

Each gate is one question. The checklist items are the sub-questions; if the main question cannot be answered, no amount of item-ticking rescues the gate.

| Gate | The question it answers | Cheapest honest evidence for the question itself |
| --- | --- | --- |
| 1 Definition | Does everyone, including the agent, know what problem is being solved, for whom, and what will count as done? | The definition block: problem, user, outcome, scope, ACs - in the working note or ticket |
| 2 Design | Was the chosen structure chosen against real alternatives, with failures designed, or did it merely arrive first? | The decision record: options, trade-offs, changes-if, review date |
| 3 Implementation | Is the diff the task, and only the task? | The diff itself plus the convention/linter run and the state-handling walkthrough |
| 4 Verification | Does the change work where the user lives? | The verification table: AC rows, verdicts, evidence pointers, tiers |
| 5 Security | What can this change be made to do that it should not? | The security report: surface, findings, exceptions on top |
| 6 Release | Is shipping a decision, with the failure already rehearsed? | The go/no-go record plus the rollback drill result and the live alert |
| 7 Reflection | Will the next session start smarter than this one did? | The reflection note: decision, evidence, changes-if, checklist delta, owned follow-ups |

<a id="1-3-evidence-over-assertion"></a>

### 1.3 Evidence over assertion

The whole manual rests on one rule: **a line is marked from artifacts, never from memory, intention, or confidence.** The [evidence file](../references/evidence-and-verification-methods.md) defines what counts; this section compresses it to what an operator needs while standing at a gate.

Evidence has three properties, and a missing property has a name:

| Property | Test | Failure name |
| --- | --- | --- |
| Provenance | The artifact names the run that produced it: command, build, timestamp, environment | Orphan artifact - "there is a screenshot somewhere" |
| Relevance | The artifact settles this line's question, not a neighboring one | Near-miss evidence - a unit test cited for a user-visible claim |
| Weight | The artifact's tier (E1-E5) carries the weight the report puts on it | Tier inflation - a borrowed number presented as a direct run |

The five evidence tiers, in one line each: E1 is assertion (memory, "should work"); E2 is borrowed evidence (docs, another session's numbers); E3 is inspected artifact (a diff read, a log opened); E4 is repeatable measurement (a command a reviewer can rerun); E5 is direct observation in the real environment (the feature exercised where the user lives). The operator's rule of thumb: **a line passes at E4 or E5; E3 passes only when the line is about the artifact itself (a diff, a record); E1 and E2 are never passes** - they appear only inside "not verified" rows as context.

Every claim ends in one of three verdicts, and the words are fixed:

1. **Verified** - evidence exists at the needed tier, and the report names it.
2. **Not verified** - evidence is absent or below the needed tier; the row also names the cheapest method that would settle it.
3. **Server must still enforce** - client-side evidence is complete, but the claim is structurally incomplete without a server-side check that this task did not include; the row names the check owed.

There is no fourth verdict. "Mostly done", "should be fine", and "tests passed so it works" are decorations of one of the three, and decorations are how false passes are born.

<a id="1-4-the-operating-sequence"></a>

### 1.4 The operating sequence

Run a gate in this order. The order matters because every shortcut inverts it.

1. **Read the line as a question.** "The change was exercised at the boundaries" means: which boundaries, exercised how, by whom, when? If you cannot turn the line into a question, you have not understood the line.
2. **Look for the artifact before writing anything.** Search the working note, the transcript, the terminal history, the report. The gate does not ask you to do the work; it asks you to find the work's leftovers.
3. **If the artifact exists, judge it.** Provenance, relevance, weight. An artifact that fails any of the three does not satisfy the line; it is context at best.
4. **If the artifact is missing, choose honestly:** produce the cheapest evidence that would settle the line (often one command), mark the line fail with the cheapest method named, or mark it N-A with the reason if the line's subject genuinely does not exist in this task. Do not mark it pass.
5. **Write the evidence pointer, then the mark.** Mark without pointer is decoration; pointer without mark is a note, not a gate.

One session-level habit keeps the sequence cheap: as work proceeds, drop one evidence line per artifact into the working note (the format the [context workflows](../workflows/context-and-session-management.md) call the verbatim layer). Gate time then becomes copying, not archaeology.

<a id="1-5-waivers-and-recorded-reasons"></a>

### 1.5 Waivers and recorded reasons

The catalog distinguishes MUST rules (no waiver) from SHOULD rules (waivable with a recorded reason). The gates inherit that split:

- **Gates 4, 5, and 7 accept no waivers.** A claim without evidence, a security hole, and a skipped reflection poison everything downstream; the catalog's rule-to-gate mapping encodes this. A waived Gate 4 item is simply a "not verified" row - which is allowed and honest - but the row cannot be silently converted into a pass.
- **Gates 1, 2, 3, and 6 accept waivers for SHOULD-level items** with the waiver format: rule, reason, risk accepted, owner, date, and the changes-if condition that would revoke it. A waiver lives in the gate report's disclosure block, at the top, not in a footnote.

A waiver is not a failure. A waiver nobody can find is.

<a id="1-6-when-each-gate-runs"></a>

### 1.6 When each gate runs

Gates are sequential in a full feature flow but asynchronous in practice; each has a trigger and a runner, and none waits for ceremony.

| Gate | Trigger | Who runs it | Typical duration |
| --- | --- | --- | --- |
| 1 Definition | Task accepted, before any edit | The session doing the work, with the requester if available | Minutes |
| 2 Design | Definition exists and the change has structure (endpoint, component, schema, workflow choice) | Same session, before the first edit | Minutes to an hour |
| 3 Implementation | Before declaring the diff done, against the actual diff | Same session | Minutes |
| 4 Verification | Diff exists and compiles; before any "done" claim | Same session; reviewer replays it | Minutes to hours |
| 5 Security | Before handoff or merge on any input-taking or data-showing change | Same session; `collestro-secure` owns the format | Minutes |
| 6 Release | After Gates 4 and 5 pass, before the deploy target changes | Ship owner; requester countersigns the go/no-go | Minutes to a day |
| 7 Reflection | At task end, always | Same session | Ten minutes |

Two timing rules prevent most gate pathology. First, no gate runs twice "to be safe" without a reason: re-running a gate after a change is normal, re-running it because the first result was disliked is fraud. Second, a gate never runs after its decision was announced: "we already told the team it ships" is not evidence, and Gate 6 explicitly requires the go/no-go record to postdate the evidence, not precede it.

<a id="2-marking-rules-pass-fail-and-na"></a>

## 2. Marking rules: pass, fail, and N-A

<a id="2-1-the-marking-rule"></a>

### 2.1 The marking rule

Every checklist line receives exactly one of three marks:

| Mark | Meaning | Obligation |
| --- | --- | --- |
| `[x]` Pass | Evidence at the needed tier exists, and the report points to it | Evidence pointer on the same line or in the line's row |
| `[ ]` Fail | The subject exists, the evidence is missing, insufficient, or contradicts the claim | Name the cheapest method that would settle it |
| `[-]` N-A | The line's subject does not exist in this task | One line stating what is absent and why that is a property of the task |

There is no fourth mark. "Partially", "mostly", "in progress", and an unmarked line are all **fail** with varying honesty. The unmarked line is the most dangerous of the four because it reads as "not yet looked at" to the writer and as "fine" to the reader; a gate report is only finished when every line carries a mark.

The marking rule has one extension for composite lines: some lines bundle two subjects (Gate 5 item 4: forms hardened *and* server-side enforcement stated). A composite line passes only when every subject passes; if one subject is verified and the other is owed, the line is **fail** (or the third verdict for the client/server split) and the report names which subject is settled and which is owed. Splitting the mark across subjects is the passive-voice of gate fraud.

<a id="2-2-what-a-legitimate-na-looks-like"></a>

### 2.2 What a legitimate N-A looks like

N-A is legitimate when the line's subject is genuinely absent from the task - not when the evidence is absent, not when the line is inconvenient, and not when the subject exists but was deemed unimportant. The test has two steps, and both must pass:

1. **Name the absent thing precisely.** "No UI changed in this diff" is precise; "accessibility not relevant" is not.
2. **Show the absence is a property of the task, not of the evidence.** If the absence would change under a slightly larger diff that is already planned, the line is not N-A; it is deferred with a pointer.

Honest N-A examples, drawn from the kinds of tasks the pack actually routes:

- Gate 4, accessibility item, on a server-only change: `[-] No user-facing surface changed; nearest surface untouched (api/ exports only).`
- Gate 4, real-device item, on a database migration: `[-] Server-side change; no device or browser runtime exists for it. Verification moved to staging rehearsal (see row 4).`
- Gate 5, privacy item, on a build script touching no user data: `[-] No user data collected, shown, or transmitted by this change; secrets line still applies and is marked above.`
- Gate 5, third-party-scripts item, on a change adding no script or dependency: `[-] No new third-party script, tag, or client dependency introduced; pre-existing list unchanged (audit owner: infra).`
- Gate 2, options item, on a change dictated mechanically by a compiler error: `[-] No design decision exists; the change is dictated by the type error at build. Recorded as dictated-by-evidence, not chosen.`
- Gate 6, comms item, on an internal config change with a two-person audience: `[-] Audience is the platform channel (two people), notified in the change record itself; no separate comms surface exists.`
- Gate 1, first-testable-slice item, on an investigation task whose deliverable is a diagnosis: `[-] Read-only task; deliverable is the diagnosis, not a slice. The slice concept re-enters when a fix task is opened from it.`

Notice what these have in common: each names the absent subject, each shows why the absence belongs to the task, and each redirects the reader to where the risk actually went. A legitimate N-A is informative; it does its part to keep the report trustworthy.

<a id="2-3-what-a-fraudulent-na-looks-like"></a>

### 2.3 What a fraudulent N-A looks like

Fraudulent N-A marks share a grammar: they explain why the line does not have to be answered instead of why it cannot be asked. The recurring forms:

- **The convenience N-A.** `[-]` on the accessibility line of a change that did touch UI, because axe had findings that would need triage. The subject exists; the work was skipped.
- **The scale N-A.** "It is a small change" used as a subject-eliminator. Gate lines do not scale with diff size; a four-line auth change still owns the validation and secrets lines at full weight.
- **The borrowed N-A.** "The framework handles that" - which is either an evidence pointer (name the framework mechanism) or an assertion wearing an N-A costume.
- **The silent N-A.** The line is left unmarked and the report ships. Silence is not a mark; it is the strongest form of the convenience N-A because nobody, including the author, committed to a claim.
- **The premature N-A.** The subject exists in the task *plan* even if not yet in the code - marking Gate 5's forms line N-A because "forms come later in this task" converts a schedule into an exemption.
- **The N-A that is really a defer.** "No device testing - hardware not available" on a touch-gesture change. The subject exists; the line is fail, and the honest report says what it would take (one device, one hour).

The two-step test from 2.2, run in reverse, catches all six: if you cannot name the absent subject precisely, or the absence is really an avoidance, the mark is fraud. An auditor (section 10) treats every N-A as a claim and samples them exactly like passes.

<a id="2-4-the-gate-report-shape"></a>

### 2.4 The gate report shape

Every filled gate report has the same six parts, whatever the gate. Sections 3 to 9 show concrete filled examples per gate; this is the skeleton they all follow.

```text
GATE REPORT
Gate:         4 - Verification
Task:         Autosave draft notes in the editor (note-web#482)
Session/date: 2026-12-07, single session, agent + human reviewer
Environment:  local dev (Chrome 131, Node 22), staging build a41f9e2

LINES (mark | evidence pointer)
1. [x] tests pass        -> suite run on a41f9e2: 214/0/0, output in note #482-4
2. [x] app run           -> M-RUN, exercised flow, screenshot #482-7
3. [x] boundaries        -> M-BOUND: 0-char, 50k-char, refresh mid-keystroke
4. [ ] failure paths      -> offline path not exercised; cheapest: devtools
                            offline mode replay, ~10 min
5. [x] logs inspected     -> console clean during exercise, log excerpt #482-9
6. [-] accessibility      -> no UI changed by this diff (api/ only)... (when false, do not write this)

DISCLOSURES (top of report, mandatory order)
- unverified criteria with cheapest settling methods
- waived rules with recorded reasons (none / list)
- accepted exceptions from scans or reviews

VERDICT: gate passes with 1 disclosed unverified row; blocking items: none
NEXT: settle row 4 before release gate; owner: agent, 2026-12-08
```

The parts, in order: identification (gate, task, session, environment), the lines with marks and pointers, the disclosure block (unverified rows first, waivers second, accepted exceptions third), the verdict as one sentence, and the next actions with owners and dates. Blanks are not entries; a line that would be blank gets "none" or "n/a" with the reason. The verdict sentence is the report's compressed truth, and it may never contradict the lines: if a line is fail, the verdict is not "passes with notes".

<a id="2-5-standing-rules"></a>

### 2.5 Standing rules

- Evidence before marks: never write a mark you cannot point to.
- One mark per line; composite lines fail unless every subject passes.
- Disclosures at the top; a buried disclosure is a concealment with paperwork.
- Verdict words are fixed: verified, not verified, server must still enforce.
- Waivers only where allowed (never Gates 4, 5, 7), always with the full format.
- The report is finished when every line is marked and every disclosure is readable in one screen.
- A gate that has never failed anything is a gate that has not been operated honestly; expect fails, name them, and settle them.
<a id="3-gate-1-definition"></a>

## 3. Gate 1: Definition

<a id="3-1-purpose-and-question"></a>

### 3.1 Purpose and the question it answers

Gate 1 exists to make a task sayable before it is doable. Its question: **does everyone - including the agent - know what problem is being solved, for whom, and what will count as done?** The seven lines of the [checklist](../quality-gates.md) are the decompositions of that question: problem, user, outcome, scope, acceptance criteria, risks, first slice.

The gate is the cheapest of the seven and the most frequently skipped, and the skip is expensive in a specific way: without a definition, Gate 4 has nothing to verify against, review becomes negotiation ("I think it is done" against "I wanted more"), and scope growth becomes invisible because there was no scope to grow from. The [foundations volume](../references/foundations.md) makes the same point from the product side - unnamed friction cannot be measured; unnamed scope cannot be defended.

Operating Gate 1 honestly also means operating it at the right depth. A one-line fix needs a two-line definition (problem, outcome). A feature slice needs all seven lines. The depth rule: **every line is either marked or N-A'd, and the compressed pass compresses the evidence, not the honesty.**

<a id="3-2-applies-and-na"></a>

### 3.2 When the gate applies, and honest N-A cases

The gate applies to every task that changes a system: features, refactors, bug fixes, migrations, releases, even documentation that will be read as truth. What varies is depth, not applicability.

- **Full depth** (all seven lines with individual evidence): new features, refactors with structure choices, anything touching auth, money, deletion, or data migration.
- **Compressed depth** (all seven lines, bundled evidence, one block): small fixes with a precise specification - the definition block is three sentences and still names user, outcome, and non-goals.
- **Investigation depth** (definition of the deliverable, not of a change): debugging and reviews, where the task produces diagnosis or findings first; the fix, if needed, opens its own Gate 1.

Honest N-A cases at this gate are rare and narrow, because most lines are satisfied by writing the thing down. The genuine ones:

- `[-] First testable slice` on a read-only investigation: the deliverable is a diagnosis; the slice concept re-enters when a fix task is spun off. Name the deliverable in the same line.
- `[-] Target user` on a task whose surface has no user at all (a cron script reading only service logs): the line becomes "the caller" - which is honest only if the caller is actually named, so in practice even this line resolves to satisfied-with-one-line rather than N-A.
- `[-] Risks and dependencies` does **not** have an honest N-A form. A task with no risks has a one-line risk list saying "none beyond the obvious; reasons: ...", which is a satisfied line, not an absent subject. Marking it N-A is the classic Gate 1 fraud.

Fraudulent N-A to watch for: "user not specified - the feature is for everyone" (absence of a decision presented as an absence of subject), and "acceptance criteria live in the ticket" when the ticket holds a feature wish list, not checkable criteria.

<a id="3-3-items"></a>

### 3.3 Item-by-item operation

The seven items follow. For each: evidence that satisfies the line, evidence that merely looks like it, the two false directions, and the N-A posture.

<a id="g1-item-1"></a>

#### Item G1-1: The problem is stated in one or two sentences.

- **Satisfied by:** a sentence naming the failing behavior or missing capability and its cost, anchored in observation: "Users lose draft notes when the editor tab regains focus, because the reload path clears local state; support has 14 tickets this month."
- **Weak evidence:** a goal wearing a problem's clothes ("improve the note-taking experience"), or the ticket title pasted back ("fix autosave").
- **Common false-pass:** the sentence describes the solution ("add a draft-saving feature"). Solution statements hide the problem and lock Gate 2 into one option before options are considered.
- **Common false-fail:** rejecting a working one-sentence definition because it is short. Length is not the criterion; settleability is.
- **N-A posture:** none. Every task has a problem, even if the problem is "the year in the footer is wrong".

<a id="g1-item-2"></a>

#### Item G1-2: The target user and context are named.

- **Satisfied by:** role + surface + trigger: "night-shift operator on the alerting dashboard, immediately after a page fires" or "free-tier user on mobile Safari during onboarding".
- **Weak evidence:** "users" with no surface or moment; a persona document nobody can point to.
- **Common false-pass:** a user label so broad it excludes no one ("power users") - it shapes no decision, so it is decoration.
- **Common false-fail:** demanding a formal persona write-up for an internal tool. "The on-call engineer" is a named user.
- **N-A posture:** nearly none; internal surfaces name their operator, libraries name the integrating developer.

<a id="g1-item-3"></a>

#### Item G1-3: The desired outcome is observable.

- **Satisfied by:** a state change a third party can check without reading code: "a draft survives a page refresh and a tab close, and the banner says 'Saved 3 seconds ago' within two seconds of typing".
- **Weak evidence:** "better UX", "more robust", "cleaner" - adjectives are not observations.
- **Common false-pass:** an outcome that is the test itself ("the autosave test passes") rather than the user-visible state the test stands in for. The test is evidence for the outcome, not the outcome.
- **Common false-fail:** rejecting an outcome for lacking a number when the observable state needs none ("a draft survives" is complete; a percentage target would be noise here).
- **N-A posture:** none. Tasks without observable outcomes cannot leave Gate 1.

<a id="g1-item-4"></a>

#### Item G1-4: Scope and non-goals are explicit.

- **Satisfied by:** two lists. In-scope: what changes and where. Non-goals: what is deliberately not changing, named even when obvious - "no changes to the mobile parity flow; no offline queue; no migration of existing drafts".
- **Weak evidence:** scope stated only as a file list (says what, not why-bounded), or non-goals copied from the previous task's definition without thought.
- **Common false-pass:** non-goals written after implementation from whatever the diff happens to avoid. The list exists to make choices visible *before* work, not to narrate the diff.
- **Common false-fail:** treating every mentioned idea as in-scope. A mention in chat is not a requirement; the definition is the contract, and adding to it mid-task reopens this gate explicitly.
- **N-A posture:** none. "No non-goals" is a decision and gets written; on a one-line fix the non-goal is "nothing else in the file changes".

<a id="g1-item-5"></a>

#### Item G1-5: Acceptance criteria are written.

- **Satisfied by:** numbered, individually checkable criteria mapping one-to-one onto Gate 4 rows: AC-1 "draft persists across refresh", AC-2 "save indicator appears within 2s of last keystroke", AC-3 "conflict banner shows when the server copy is newer".
- **Weak evidence:** criteria that restate the problem ("drafts are no longer lost") without a checkable state, or criteria only an insider can evaluate ("works well").
- **Common false-pass:** ACs that can only be decided by the implementation's own tests while the user-visible behavior differs - test-first criteria are good, test-*only* criteria hide the observable state.
- **Common false-fail:** demanding one AC per conceivable edge. Boundary cases belong to Gate 4's boundary item; ACs are the promises, boundaries are the stress tests.
- **N-A posture:** none for change tasks; investigation tasks write the criteria the diagnosis must meet ("reproducible command, named commit, named cause").

<a id="g1-item-6"></a>

#### Item G1-6: Risks, unknowns, and dependencies are listed.

- **Satisfied by:** three short lists with concrete entries: risks ("conflict case may corrupt concurrent drafts"), unknowns ("does the server API expose last-modified?"), dependencies ("needs the v2 auth endpoints from platform#91").
- **Weak evidence:** a generic risk boilerplate that would fit any task, or "risk: none" on work touching auth, money, deletion, or data.
- **Common false-pass:** unknowns listed as if they were risks, or vice versa - unknowns get answered during work; risks get designed against in Gate 2. The line needs both, distinguishable.
- **Common false-fail:** refusing to proceed because unknowns exist. The line requires listing them, not resolving them; resolution is the task's job.
- **N-A posture:** none. "None known" with a reason is a satisfied line; every task has at least the unknown that justified opening it.

<a id="g1-item-7"></a>

#### Item G1-7: The first testable slice is identified.

- **Satisfied by:** a named slice with its own check, small enough to finish and verify in one session: "flag + autosave endpoint writing to the drafts table; verify with curl POST then GET".
- **Weak evidence:** a phase name ("sprint one", "MVP part 1") with no verifiable boundary.
- **Common false-pass:** a slice whose verification depends on the whole feature ("the slice is the feature minus polish").
- **Common false-fail:** demanding a slice where no meaningful partial state exists (a schema-only change); the slice is then the migration rehearsal on a copy, not the schema itself.
- **N-A posture:** read-only investigations (see 3.2). Everything else names a slice, even if the slice is the diff's first commit.

<a id="3-4-filled-report"></a>

### 3.4 A filled Gate 1 report

Concrete example: the draft-autosave feature in the notes web app, written before any edit.

```text
GATE REPORT
Gate:         1 - Definition
Task:         Autosave draft notes (note-web#482)
Session/date: 2026-12-07, single session, agent + requester present first 20 min

PROBLEM
Users lose draft notes when the editor tab regains focus after being
backgrounded on mobile; the reload path clears unsaved state.
Cost: 14 support tickets this month; 3 churn-flags in exit surveys.

USER AND CONTEXT
Free-tier user, notes web app, mobile Safari or Android Chrome,
mid-note, switching apps briefly (call, message, lookup).

DESIRED OUTCOME (observable)
A draft survives tab backgrounding, page refresh, and accidental
close; a save indicator appears within 2 seconds of the last
keystroke and shows a relative time.

SCOPE
In: web editor only; local debounce + periodic save; last-write-wins
conflict banner. Server endpoint reused, no API change.
Non-goals: offline queue, multi-device sync, desktop app, existing
draft migration.

ACCEPTANCE CRITERIA
AC-1 draft survives refresh with >= 10s of typing
AC-2 indicator within 2s of last keystroke, relative time format
AC-3 banner when server copy is newer, with keep-local / keep-server
AC-4 no data loss when network fails mid-save (draft kept locally)

RISKS / UNKNOWNS / DEPENDENCIES
Risks: concurrent edit conflict may surprise users (AC-3 design);
debounce may mask a save that never lands (AC-4 covers).
Unknowns: does GET /drafts expose last-modified? (answer by first slice)
Dependencies: none external; auth endpoints already shipped.

FIRST TESTABLE SLICE
Flag-gated periodic save endpoint hit every 15s + curl check that a
draft written at t0 is readable at t0+16s. No UI in the slice.

LINES: 1 [x] 2 [x] 3 [x] 4 [x] 5 [x] 6 [x] 7 [x]
DISCLOSURES: unknown last-modified field carried into slice; no waivers
VERDICT: definition settled; proceed to Gate 2 with AC-3 as the design driver
```

Note what the report does not contain: enthusiasm, alternatives, implementation notes. Gate 1 records the contract; the rest belongs to later gates.

<a id="3-5-fraud-patterns"></a>

<a id="gate1-subtlest"></a>

### 3.5 The subtlest false pass: the definition everyone nods at

The most dangerous Gate 1 report is not the empty one - it is the definition that satisfies every line individually while being false as a whole. It reads well, each line has a sentence, nobody objects in the meeting, and the task proceeds on a definition that was never actually agreed - only read aloud. The mechanics, so an operator can recognize it live:

- The problem sentence is true but not causal: "users want faster search." True as a wish, silent about what makes search slow, so Gate 2 will optimize the wrong layer and cite this line as its constraint.
- The user line names a role with no decision attached: "power users." If swapping the label for any other role would not change the design, the line carried no information.
- The outcome is observable but unowned: "search results appear in under 500ms" - by whose measurement, in which environment, at what dataset size? The line passes; the criterion is unfalsifiable as written.
- The non-goals are real but the scope hides a decision inside a list: "in scope: caching, ranking, UI tweaks" - three tasks wearing one definition, and Gate 3 will count it as one.

The antidote is not more length; it is one question per line: **what would this sentence change if it were false?** A problem statement that would not redirect any design, a user label that would not move any choice, an outcome with no measurement attached - each is a line marked pass that is actually an ornament. The honest operator either sharpens the line until the counterfactual bites, or marks it fail with the missing piece named ("outcome needs a measurement method; pending requester input").

An audit's tell for this pattern: definitions where every line is grammatically complete and none is falsifiable. The text was written to end the conversation, not to start the work.

### 3.6 Gate 1 fraud patterns

- **Definition laundering.** The definition is written after the implementation, from the diff. It reads suspiciously well because it narrates what was built. Detection: dates. The definition block should predate the first edit; a definition whose only timestamp is post-implementation was assembled, not agreed.
- **The borrowed definition.** A similar past task's definition reused with the nouns swapped. Detection: non-goals and risks that do not match the current surface ("no offline queue" on a task about the export button).
- **Scope amnesia.** No non-goals, so nobody can object to scope growth later. Detection: a scope section that is one list long. Every real definition has a "not" list; writing only the "is" list is the fraud.
- **AC inflation.** Ten criteria where three would do, written to look thorough - the surplus ACs are unverifiable aspirations, and Gate 4 will inherit them as rows that can never be settled. Detection: any AC without a named observation method.
- **The definition that reads the ticket back.** The "problem" is the ticket title, the "outcome" is the ticket's last sentence. No new information entered the world; the gate performed no compression. Detection: ask "what did defining this teach us that the ticket did not say?" An honest answer exists for every non-trivial task.
- **The eternal unknown.** Unknowns never revisited, so the definition stays "open" forever as an excuse against Gate 4. Detection: unknowns in the Gate 1 report still unresolved at Gate 4 with no line saying who was to answer them.

<a id="3-6-interlocks"></a>

### 3.7 Interlocks with the other gates

- **Gate 2 consumes Gate 1.** Options are only meaningful against stated constraints; a design chosen before the definition exists is a design chosen in the dark. Gate 2's report cites the definition it worked from.
- **Gate 4 verifies Gate 1 line by line.** Each AC becomes a verification row with its own verdict. If Gate 4 cannot map ACs to rows, Gate 1 was a mural, not a contract - and the correct response is to reopen Gate 1, not to fudge Gate 4.
- **Gate 5 reads the scope.** Attack surface is scope-shaped: a change whose definition said "no API changes" but whose diff adds an endpoint has a Gate 1 fail hiding inside a Gate 5 finding.
- **Gate 6 releases the definition.** The go/no-go record re-reads the AC list against the shipped diff; the silent scope change (item passes locally, scope moved) is a Gate 1 fraud discovered at Gate 6.
- **Gate 7 closes the loop.** Reflection checks whether the decision held and whether the definition's unknowns were answered; unresolved unknowns become owned follow-ups with dates.

<a id="4-gate-2-design"></a>

## 4. Gate 2: Design

<a id="4-1-purpose-and-question"></a>

### 4.1 Purpose and the question it answers

Gate 2 exists to force the structure to compete. Its question: **was the chosen structure chosen against real alternatives, with failure modes designed, or did it merely arrive first?** The first idea is often fine; the gate's job is not to make it win but to make its win visible - to convert "I did what I thought of" into "I chose this, here is what it cost, and here is what would make me switch."

The gate is where the smallest-sufficient-structure principle is enforced, and it is the natural home of the decision record: context, options, choice, trade-offs, the changes-if condition, and a review date. The [entry file](../../collestro-skills/SKILL.md) states the rule ("at least two options; smallest structure that satisfies the constraints"); the gate asks for the evidence of it.

<a id="4-2-applies-and-na"></a>

### 4.2 When the gate applies, and honest N-A cases

The gate applies to any change with a structure: a new endpoint, component, schema, pipeline, state machine, or a choice between libraries and patterns. It does not apply to changes with no design act in them.

Honest N-A and honest short-form cases:

- `[-] Options` on a mechanically dictated change: a type error forces a signature fix; there is no second structure to consider. The line is marked with "dictated by evidence X; no design act" - which is a reason, not a dodge. If alternatives would exist with more effort, the line is fail, not N-A ("we could have chosen; we did not look").
- `[-] Accessibility` on a change with no rendered surface: no UI exists to be accessible; the line names the absent surface.
- `[-] Performance considered` on a cold-path admin script run monthly by one operator: the line is marked with why the path is cold (invocation counts, not vibes) - in practice this is satisfied-with-one-line, and pure N-A is rare here too.
- Short form is legitimate: a three-option comparison for a small feature is three bullets, not a document. The gate weighs honesty, not volume.

Fraudulent N-A: "options considered" satisfied by a strawman ("we could have used a quantum database"), "no design needed" on a change that moved a trust boundary, and the review-date marked N-A because "we will revisit naturally".

<a id="4-3-items"></a>

### 4.3 Item-by-item operation

<a id="g2-item-1"></a>

#### Item G2-1: At least two options were considered.

- **Satisfied by:** a second option that a reasonable team could have picked, named with the specific reason it lost: "Option B: client-side autosave to localStorage only - rejected because drafts must survive device loss, which localStorage does not cover."
- **Weak evidence:** a strawman option included to lose ("rewrite the whole editor in Rust"); two options that are the same design at two levels of detail ("use Redis" and "use Redis with a cache").
- **Common false-pass:** the second option documented after the first was already built - option theater. The tell is that the losing option's rejection reason was never available at decision time.
- **Common false-fail:** demanding options for a dictated change; mark the line "dictated" with the evidence instead of inventing a fake competitor.
- **N-A posture:** mechanical, evidence-dictated changes only (see 4.2).

<a id="g2-item-2"></a>

#### Item G2-2: The trade-offs are named.

- **Satisfied by:** each option's cost stated in the currency that mattered to the decision: latency budget, ops burden, failure blast radius, migration cost, team familiarity. The chosen option's downside must appear; a decision record that lists no cost for the winner is an advertisement.
- **Weak evidence:** generic pros/cons lists without weights ("scalable, but complex") - complexity for whom, under what growth?
- **Common false-pass:** trade-offs named after the fact as decoration; the decision did not hinge on them, and nobody can say which trade-off was accepted.
- **Common false-fail:** blocking a two-option choice (boring vs exotic) on a formal trade-off matrix; two bullets naming the accepted cost is a full credit at this gate.
- **N-A posture:** none; a choice with no trade-off is either dictated (see G2-1) or not yet understood.

<a id="g2-item-3"></a>

#### Item G2-3: The smallest sufficient structure was chosen.

- **Satisfied by:** the chosen structure plus the next-smaller candidate and the specific insufficiency: "a periodic save endpoint is the smallest structure that meets AC-4; a pure client debounce was smaller but cannot persist across device loss."
- **Weak evidence:** "we kept it simple" with no boundary named - simplicity is a claim about a comparison, not a mood.
- **Common false-pass:** smallest among strawmen rather than among real candidates; the abstraction was chosen because the real alternative was never on the list.
- **Common false-fail:** rejecting an abstraction the task genuinely needs three times in the same PR; the third duplication is evidence, and the line accepts "abstraction earned by the third use" with the three sites named.
- **N-A posture:** none; every change has a size, and the size was either chosen or defaulted.

<a id="g2-item-4"></a>

#### Item G2-4: Failure modes and recovery are designed.

- **Satisfied by:** per failure mode: trigger, user-visible symptom, recovery path. "Save request fails (network): draft stays local, indicator shows 'not saved - retrying', next debounce retries; user never loses text."
- **Weak evidence:** "errors are handled" - handled how, shown to whom, recovered into what?
- **Common false-pass:** only the happy path designed, with error branches added during implementation and no recovery story; the branch exists, the design does not.
- **Common false-fail:** enumerating network partitions for a pure function or offline behavior for a server-only batch job; the failure modes of the actual subject, not of failure in general.
- **N-A posture:** changes with genuinely no failure surface (a constant rename); name why the surface is empty.

<a id="g2-item-5"></a>

#### Item G2-5: Security, accessibility, and performance were considered.

- **Satisfied by:** one line each, even when the line is a boundary statement: "security: endpoint accepts only the owner's session, validated server-side (report at Gate 5); accessibility: indicator is aria-live polite; performance: save payload is the diff, not the document."
- **Weak evidence:** the single word "considered" - consideration that leaves no trace did not happen.
- **Common false-pass:** "secure by design" with no surface named; the phrase is a mood, and moods do not stop injection.
- **Common false-fail:** demanding threat-model depth for a config rename; the line needs the boundary named, not a threat model performed.
- **N-A posture:** per-dimension and honest: no UI, no accessibility obligation; no user data path, no privacy obligation here (Gate 5 still checks secrets).

<a id="g2-item-6"></a>

#### Item G2-6: The decision is recorded with a review date.

- **Satisfied by:** a decision record findable by a stranger: context sentence, options, choice, accepted trade-offs, changes-if ("if draft sizes exceed 200KB p50, move to delta payloads"), review date (real calendar quarter).
- **Weak evidence:** the decision living only in chat scrollback or in a commit message.
- **Common false-pass:** a record written by a different session than the one that decided, from memory - decision drift; the record then documents a decision nobody made.
- **Common false-fail:** refusing to decide because no ADR template exists; a dated two-line note in the working note is a record.
- **N-A posture:** none. Even dictated changes get one line ("dictated by type error; no decision to review").

<a id="4-4-filled-report"></a>

### 4.4 A filled Gate 2 report

The autosave task's structural decision, recorded before implementation.

```text
GATE REPORT
Gate:         2 - Design
Task:         Autosave draft notes (note-web#482)
Definition:   Gate 1 passed 2026-12-07 (AC-1..AC-4)

OPTIONS
A. Periodic server save: every 15s + on blur, POST /drafts, last-write-wins
   with a conflict banner when server last-modified > local base.
B. Client-only autosave to localStorage, sync on explicit save.
   Rejected: fails AC-1 on device loss and browser storage eviction;
   draft must survive more than the tab.
C. OTU/CRDT real-time sync engine.
   Rejected: solves concurrent multi-user editing, which is not in scope
   (single-author drafts); adds a sync subsystem to a note field.

TRADE-OFFS (accepted costs of the winner, A)
- Server write every 15s: +small load, bounded by debounce; acceptable
  at current DAU (measure: save-endpoint QPS after release).
- Last-write-wins can discard the older of two concurrent drafts;
  AC-3's banner is the disclosure. Accepted: single-author assumption.
- New dependency on server last-modified field: confirmed present.

SMALLEST STRUCTURE
A beats C on scope; beats B on AC-1. Next-smaller than A (debounce-only,
no periodic) fails AC-4: a failed final save must have a later retry.

FAILURE MODES
- Save fails (network 4xx/5xx/offline): draft stays local, indicator
  "not saved", retry on next debounce; no text loss (AC-4).
- Conflict (server newer): banner with keep-local / keep-server; local
  copy preserved either way (AC-3).
- Tab close mid-debounce: blur handler flushes; beforeunload flush.

SECURITY / A11Y / PERFORMANCE
Security: endpoint owner-checked server-side; payload validated; full
report at Gate 5. A11y: indicator aria-live=polite; banner focus-trap.
Performance: payload is delta since base, not full document.

RECORD
Decision: option A. Recorded in note-web#482 description + working note.
Changes-if: p50 draft size > 200KB or save QPS > 2x projection -> delta
payloads and backoff. Review date: 2027-03-01 (quarterly).

LINES: 1 [x] 2 [x] 3 [x] 4 [x] 5 [x] 6 [x]
DISCLOSURES: none; option B rejection relies on storage-eviction
behavior (E2, vendor docs) - acceptable for a rejection, not for a pass.
VERDICT: design settled; implement behind flag.
```

<a id="4-5-fraud-patterns"></a>

<a id="gate2-subtlest"></a>

### 4.5 The subtlest false pass: the design that answers last year's question

A Gate 2 report can be impeccable about its own content - real options, named trade-offs, honest costs - and still be a false pass, because the question it answers is the previous task's question. The mechanics: the design was formed before the definition was read, in the shape the last similar task took, and the gate then recorded that shape with full ceremony. Every line is satisfied; the constraints are borrowed.

Walk the failure live:

- The options differ inside a frame that was never in question ("Redis vs Memcached") while the frame itself - "is a cache the right layer at all?" - was the actual decision, and it went unexamined.
- The trade-offs are real trade-offs of the frame, not of the task: latency and ops burden are named, but the task's binding constraint was correctness under concurrent edits, which no option addresses because no option was built for it.
- The smallest-sufficient line compares sizes inside the frame: "smallest cache config" - while a no-cache design, which the definition's actual scale makes sufficient, never entered the record.
- The changes-if condition watches the frame's risks ("if cache hit rate falls below 60%") and not the task's ("if concurrent edit conflicts exceed one per week").

The antidote is the frame question, asked before the options line is marked: **"what did the definition say the problem was, and is this design answering that?"** One sentence of answer, cited to the Gate 1 line, is the evidence the options line actually needs. When the frame and the definition disagree, the design is fail and the definition was not read slowly enough - a finding worth recording at Gate 7, because "design before definition" is a habit, not an accident.

Auditors see this pattern as coherence: the report is unusually smooth because nothing in it was in tension with anything else. Real designs have at least one place where the constraint bit; a report with no bite answered a different question.

### 4.6 Gate 2 fraud patterns

- **Option theater.** The second option exists only to lose, and its rejection reason could not have been known at decision time. Detection: the losing option's weaknesses are all things the winning option also suffers from, unmentioned.
- **Trade-off mirage.** Trade-offs listed for dimensions nobody cares about (a CI script's "scalability") while the real cost (a migration users must perform) goes unrecorded. Detection: ask "what will annoy us first about the winner?"
- **The pre-decided ADR.** The record is written to legitimize a choice already implemented; options section is a museum. Detection: record timestamp postdates the first implementation commit.
- **Recovery decoration.** The failure-mode column says "retry" for unrecoverable failures (validation errors will fail again) and "alert" where nobody receives alerts. Detection: walk one row end-to-end and watch it collapse.
- **Review-date fiction.** The review date is set to a token value ("2027-01-01") with no calendar entry and no owner. Detection: audits check the date landed somewhere a human looks.
- **The absent downside.** The winner's trade-offs section is empty or reads as praise. Every structure costs something; a free win is an unexamined win.

<a id="4-6-interlocks"></a>

### 4.7 Interlocks with the other gates

- **Gate 1 feeds Gate 2.** Constraints and ACs are the option filter; a design that violates an AC is not an option, and a design that exceeds them is not smallest-sufficient.
- **Gate 3 checks the build against the record.** The diff is compared to the chosen structure; a diff that implements option C while the record says A is a fail at both gates.
- **Gate 5 audits the security line.** The design's one-line security statement becomes Gate 5's surface list; a design that said "no user input" gets re-checked at Gate 5, because designs lie about surfaces more often than code does.
- **Gate 4 exercises the failure modes.** Each row in the failure-mode table becomes a failure-path test; an unexercised row is a Gate 4 fail, not a design footnote.
- **Gate 7 replays changes-if.** The reflection step checks whether any trigger fired; the review date is the scheduled replay even when nothing fired.
<a id="5-gate-3-implementation"></a>

<a id="b2-comp"></a>

### 4.8 Operating Gate 2 under compression

Small changes do not escape the gate; they compress it. The compressed design record for a small feature is six lines, and every line is still real:

```text
Design note - "recent drafts" chip on the editor toolbar (web#494)
Frame: the chip reads the existing drafts index; no new surface.
Options: (A) client filter on drafts list - chosen; (B) new endpoint
  - rejected: duplicates an index the client already fetches.
Trade-off: chip shows only the first 5 (fine at n<5; changes-if:
  users with >5 drafts report crowding - toolbar telemetry owns it).
Smallest: yes - next-smaller (omit chip) fails the requester's actual
  ask; next-larger (pinning) is not in scope.
Failures: empty drafts -> chip hidden; fetch error -> chip hidden +
  console note (not a silent lie - the note records the choice).
Security/a11y/perf: none (no input, no surface risk); chip is a
  labeled button with aria-label; render cost trivial.
Recorded: 2026-12-06, PR description. Review: 2027-03-01.
```

What never compresses, even at this size: the reason the loser lost, the winner's accepted cost, and the changes-if condition. Those three lines are the gate's whole enforcement mechanism; everything else is context. The fraud form of compression is the design note that keeps the frame and drops the loser - "we chose the client filter" with no alternative - which is not a compressed record but an unmade decision wearing six lines.

## 5. Gate 3: Implementation

<a id="5-1-purpose-and-question"></a>

### 5.1 Purpose and the question it answers

Gate 3 exists to keep the diff identical to the task. Its question: **is the diff the task, and only the task?** The gate is run against the actual change, not the intention: a beautifully defined task with a diff that smuggles in a refactor, a formatting sweep, and a stray `console.log` fails this gate in four places while its tests all pass.

The gate is where the non-negotiables catalog's Group C (smallest sufficient change) and Group G (secure by default) become concrete. Gate 2 chose a structure; Gate 3 asks whether the structure is what got built, at the size the record promised, with the states the design named, and nothing else.

<a id="5-2-applies-and-na"></a>

### 5.2 When the gate applies, and honest N-A cases

The gate applies to every code, config, or schema change, including one-liners - the compressed pass for a one-line fix is real but not empty: the diff is read, conventions are checked by the project's own tooling, and the "does not break existing behavior" line is answered by the targeted tests that exist.

Honest N-A cases:

- `[-] Loading/empty/error states` on a change with no rendered surface: a serializer refactor renders nothing; the four states do not exist for it. Name the absent surface.
- `[-] Input validation` on a read-only refactor with no new input path: no new input enters the system; existing validation is untouched (and Gate 3 item 6 still checks that fact).
- `[-] Dead code` on a brand-new single-file script with no history: nothing exists to become dead - though in practice the line is satisfied by "diff contains no unused symbols" rather than N-A.
- `[-] Conventions` is nearly never N-A: every repo has either tooling to run or a neighboring file to match. "The repo has no conventions" is itself a finding that Gate 7 should record, not an exemption.

Fraudulent N-A: "edge states" marked N-A because "the API returns what it returns" (the states exist; they were not handled), and "no secrets introduced" marked N-A because "no new files" - secrets migrate into existing files too.

<a id="5-3-items"></a>

### 5.3 Item-by-item operation

<a id="g3-item-1"></a>

#### Item G3-1: The change is small and focused.

- **Satisfied by:** the diff stat plus one paragraph mapping the diff to the definition: which files implement which AC or design element, and why each hunk exists.
- **Weak evidence:** "it is all related, I had to touch many files" without the chain - a genuine cross-cutting fix can name the chain hunk by hunk; an unfocused one cannot.
- **Common false-pass:** the diff is small but semantically two tasks ("fix the bug" + "rename the module it lives in"). Line count is not the unit; task count is.
- **Common false-fail:** rejecting a genuinely cross-cutting change because it is large. Size alone is not a fail; map the hunks and let the map, not the number, decide.
- **N-A posture:** none; every change has a size and a focus, and both were either chosen or drifted into.

<a id="g3-item-2"></a>

#### Item G3-2: The code follows the project's conventions.

- **Satisfied by:** the project's formatter and linter run clean, with the commands named ("`pnpm lint` + `pnpm format:check` clean at a41f9e2") and any pre-existing baseline violations listed, not silently absorbed.
- **Weak evidence:** "I followed the surrounding style" while the linter output shows otherwise; conventions judged from memory of a different repo.
- **Common false-pass:** reformatting the entire file to satisfy conventions - that is a scope violation (G3-1) wearing a conventions badge. Conventions apply to touched lines; the sweep is a separate, declared task.
- **Common false-fail:** blocking on a convention the repo does not actually have. If the convention is undefined, propose it in the PR description and record the proposal at Gate 7; do not invent one silently and do not stall.
- **N-A posture:** nearly never; see 5.2.

<a id="g3-item-3"></a>

#### Item G3-3: Loading, empty, error, and edge states are handled.

- **Satisfied by:** each state named with its behavior, and at least one state shown reachable in a run or test: "loading: skeleton row; empty: 'no drafts yet' with create action; error: retry banner with the server message; edge: 50k-char draft renders with count, save still fires."
- **Weak evidence:** one spinner standing in for all four states; states described but never made to happen.
- **Common false-pass:** the error state is "handled" by swallowing (catch, log nothing, render nothing) - a state that renders nothing is a missing state with extra code.
- **Common false-fail:** demanding a bespoke empty state for a list that cannot be empty (a system singleton); mark that state N-A per state, not the whole line.
- **N-A posture:** per-state honesty beats per-line dishonesty; the line fails if any existing state is unhandled, passes when every existing state is handled or individually exempted with a reason.

<a id="g3-item-4"></a>

#### Item G3-4: Input is validated and authorization is enforced.

- **Satisfied by:** validation at the boundary with the rule stated ("draft size <= 200KB, UTF-8, schema-checked at the API edge"), plus the authorization decision per action ("owner-only; enforced server-side in the route guard"), plus a bypass check or the explicit third verdict: "UI hides the button; server must still enforce - curl without session returns 401, confirmed" or "curl check not yet run; owed before release."
- **Weak evidence:** client-only validation reported as enforcement; "the framework handles authz" with no mechanism named.
- **Common false-pass:** validation that only rejects what the happy path never sends (type-checking a field the UI always sends correctly); the boundary's adversarial inputs are the test.
- **Common false-fail:** demanding validation on an internal constant that no external path reaches; mark the subject N-A with the reachability argument, one line.
- **N-A posture:** read-only refactors with no new input path; anything taking input owns this line at full weight.

<a id="g3-item-5"></a>

#### Item G3-5: No secrets, debug code, or dead code were introduced.

- **Satisfied by:** a scanner run ("gitleaks clean on the diff") plus the debug-code sweep ("no console.log/print added; two removed"), plus the dead-code answer ("no unused symbols; helper from removed feature deleted in same diff").
- **Weak evidence:** "I checked it visually" - secrets hide in fixtures, sample payloads, and commented-out blocks, none of which a visual pass reliably catches.
- **Common false-pass:** a "removed" secret that was moved to a comment or a differently-named variable; the scanner exists precisely because intent does not survive refactoring.
- **Common false-fail:** flagging an obviously fake fixture token (`"test-token-DO-NOT-USE"`, never valid, never committed to a real environment) as a leaked secret without checking provenance; record the fixture policy instead - scanners may warn, operators triage.
- **N-A posture:** almost none; the secrets sub-line applies to every change, even ones with no new files.

<a id="g3-item-6"></a>

#### Item G3-6: The change does not break existing behavior.

- **Satisfied by:** the existing suite run at the touched boundaries with before/after results, plus the callers check ("three call sites of the changed function, all updated, all covered by the suite").
- **Weak evidence:** "nothing else uses that function" from memory; the search command and its result are the evidence.
- **Common false-pass:** the suite is green because it never covered the touched path - green is evidence only for what the suite actually exercises, which is why the line names boundaries, not just results.
- **Common false-fail:** holding a change to a standard the repo never met (pre-existing failures in unrelated areas). Record the baseline, mark the delta, and do not silently absorb new failures into an old red suite.
- **N-A posture:** none; even a new file has behavior someone else may already depend on (build, types, imports).

<a id="5-4-filled-report"></a>

### 5.4 A filled Gate 3 report

The autosave implementation, checked against the actual diff before declaring it done.

```text
GATE REPORT
Gate:         3 - Implementation
Task:         Autosave draft notes (note-web#482)
Diff:         +212 / -38 across 7 files; flag-gated (autosave_v1)

LINES (mark | evidence pointer)
1. [x] small and focused  -> hunks map to design A: debounce module,
       save client, conflict banner, indicator; no renames, no moves.
       Hunk map in PR description, one line per file.
2. [x] conventions        -> pnpm lint, pnpm format:check clean;
       one pre-existing warning in untouched file left as-is (baseline).
3. [x] four states        -> loading: skeleton on first fetch; empty:
       n/a (drafts cannot be empty here, singleton); error: retry banner
       with server message; edge: 50k-char draft tested locally, count
       renders, save fires. Banner focus-trap present.
4. [x] validation/authz   -> API edge: size cap 200KB + schema check;
       owner-only guard; bypass: curl POST without session -> 401
       (excerpt in note #482-11). UI-hidden-button is not the control.
5. [x] secrets/debug/dead -> gitleaks clean on diff; zero console.log
       added, two removed; no unused symbols (ts-prune clean on touched).
6. [x] no breakage        -> suite before: 205/3/0, after: 214/3/0;
       same 3 pre-existing failures (flaky billing clock, tracked);
       callers of changed fn: 3, all updated, all covered.

DISCLOSURES: empty-state n/a justified above (singleton); no waivers.
VERDICT: diff matches design A; proceed to Gate 4.
```

Note the pattern: every mark rides on an artifact the session already produced. The gate took minutes because the work took minutes - archaeology was never needed.

<a id="5-5-fraud-patterns"></a>

<a id="gate3-subtlest"></a>

### 5.5 The subtlest false pass: the diff that matches the record because the record moved

Gate 3 checks the diff against the design record. The subtlest false pass is a diff that matches perfectly - because the record was edited to match the diff. No single change was smuggled; the record simply drifted, one commit message at a time, until "the design" described what got built rather than what was chosen.

The mechanics, recognizable in review:

- The record has revisions with no decision trail: option A recorded Monday, option A-with-B's-flag-mechanism recorded Thursday, no line saying why the mechanism changed. Each edit looks like maintenance; together they are a design change without a design decision.
- The hunk map was written by the diff: every hunk has a home because the map was generated from what exists, not checked against what was agreed. The map that cannot fail is not a check.
- The conventions line cites a lint config committed in the same change: the code follows conventions the task itself wrote. The report is truthful and the evidence is self-sealing.
- The scope line in Gate 6 will pass for the same reason: the record and the diff agree, in the direction diff-to-record, which is the opposite of what the gate checks.

The antidote is direction: **the record constrains the diff, never the reverse.** Any change to the record mid-task is a re-decision - it reopens Gate 2 explicitly, with a dated note ("flag mechanism changed from cookie to localStorage: reason, trade-off, reviewer") or it is a fail at Gate 3. A silent record edit discovered later is worse than an open violation, because it launders the violation into history.

Audits detect this pattern with dates and versions: records with no history, records edited in the implementation commits, records whose "trade-offs" name costs that the shipped code does not pay. A record that never needed a revision across a multi-week task is not stability; it is a record nobody was checking against.

### 5.6 Gate 3 fraud patterns

- **The buried diff.** A small, clean PR plus a giant sibling commit ("CI fix", "chore") that carries the risky changes. Detection: compare PR diff to branch diff; compare to the hunk map.
- **Convention laundering.** The linter config was changed to make the code pass. Detection: the diff touches the config file without the definition saying so - a Gate 1 scope fail that shows up at Gate 3.
- **State padding.** The four states exist as code (skeleton div, empty div, error div) but render identically or never trigger. Detection: item G3-3's "make it happen" step; padding collapses when asked to demonstrate.
- **The validation that validates valid input.** Rules that reject only what the UI never sends. Detection: run the boundary inputs a hostile client would send (oversize, wrong type, missing field, duplicate submit) and watch what actually happens.
- **Dead-code migration.** The old path is "moved" (still shipped behind a flag nobody will flip) instead of deleted. Detection: ask what deletes it and when; "later" without an owner is a fail at Gate 7.
- **The absorbed baseline.** New failures hidden inside a previously red suite. Detection: the before/after counts differ only in the "same as before" claim; auditors re-run the suite.
- **The helpful refactor.** "While I was in there" improvements that the definition never contained. Detection: every hunk without a home in the hunk map is either scope creep or an undisclosed fix - both are fails until declared.

<a id="5-6-interlocks"></a>

### 5.7 Interlocks with the other gates

- **Gate 2 sets the shape Gate 3 checks.** The hunk map is diff-vs-record; a mismatch is either a design fail or an implementation fail, and the gates must agree on which.
- **Gate 4 cannot compensate Gate 3.** Verification proves behavior; it does not shrink a diff. A passing Gate 4 on a smuggled refactor means the refactor shipped unreviewed as design.
- **Gate 5 consumes items 4 and 5.** The validation and secrets lines are Gate 5's inputs; a clean Gate 3 makes Gate 5 short, a fudged one makes it a discovery exercise.
- **Gate 6 releases the actual diff.** The go/no-go re-reads scope against the shipped diff, catching the helpful refactor that never had a definition.
- **Gate 7 records the conventions proposal.** If the repo had no convention and one was proposed, reflection either ratifies it into the checklist or drops it explicitly.

<a id="5-7-the-diff-walkthrough-habit"></a>

### 5.8 The diff walkthrough habit

The cheapest honest way to run this gate is the ten-minute walkthrough: read the diff hunk by hunk before marking anything, and for each hunk ask three questions - which AC or design element does this serve, which state or boundary does it touch, and what could it break that I have not tested? The walkthrough produces the hunk map as a byproduct, and it is where most Gate 3 fails surface (the orphan hunk with no AC, the swallowed error, the log line left in).

The walkthrough is also the gate's defense against its most seductive fraud: trusting the implementation session's memory of what the diff contains. Memory says "I only changed the save path"; the diff says there are nine files. When memory and diff disagree, the diff wins, and the mark follows the diff.

<a id="6-gate-4-verification"></a>

<a id="b3-comp"></a>

### 5.9 Operating Gate 3 under compression

The one-line-fix diff still gets the walkthrough, at one-hunk scale. The compressed pass, on a real example:

```text
GATE 3 (compressed) - fix export cursor comparison (reports-web#310)
Diff: +1/-1 in streaming_writer.py; the hunk swaps an exclusive
  boundary comparison for an inclusive one. Hunk map: hunk 1 = AC-2.
Conventions: lint clean (pnpm lint); no format drift on touched lines.
States: error message unchanged; the empty-file state this hunk
  removes was the bug (see Gate 4 row 0).
Input/authz: no new input path; existing 422 path untouched.
Secrets/debug/dead: gitleaks clean; no logs added; nothing dead.
No breakage: targeted suite + export suite before/after: 311/2/0 ->
  312/2/0 (new regression test counted at Gate 4, not here).
Verdict: diff is the task. Proceed to Gate 4.
```

The three checks that never compress, at any diff size: the hunk map (one hunk, one claim), the no-breakage delta (numbers, including skips), and the secrets scan (a one-line fix can carry a credential the same way a feature can). The fraud form of compression here is the walkthrough performed from memory - "it is a one-line change, I know what it does" - which is the exact inversion of the diff-wins-over-memory rule from 5.7.

## 6. Gate 4: Verification

<a id="6-1-purpose-and-question"></a>

### 6.1 Purpose and the question it answers

Gate 4 exists to convert belief into evidence. Its question: **does the change work where the user lives?** Not "do the tests pass" - the tests are one input - but "did a session run the thing, at the boundaries, on the paths that fail, in an environment that resembles the user's, and write down what happened?"

The catalog's Groups D and E (test behavior, verify in the real environment) are both enforced here, which is why Gate 4 draws the most rules in the catalog's mapping and accepts no waivers. Its product is the verification table: one row per acceptance criterion and per gate line, each with a verdict (verified / not verified / server must still enforce), an evidence pointer, a tier, and a residual risk.

<a id="6-2-applies-and-na"></a>

### 6.2 When the gate applies, and honest N-A cases

The gate applies to every change that produces behavior - including investigation tasks, whose "verification" is that the diagnosis reproduces on demand. What varies with the change is which lines have subjects.

Honest N-A cases:

- `[-] Real device or browser` on a server-only change: no device or browser runtime participates; the line names the runtime that does (staging rehearsal, container run).
- `[-] Performance measured` on a cold path: the line is satisfied by the coldness argument with numbers (invocation counts, call frequency), not by the word "cold". Pure N-A is rare; "measured not needed because QPS < 1/month, measured anyway in staging: 40ms" is the honest form.
- `[-] Accessibility` when the diff genuinely touches no rendered surface - with the nearest surface named to prove the claim was checked rather than assumed.
- `[-] Failure paths` for a feature with no failure surface (a static page with no input, no network); the line names why the surface is empty.

Fraudulent N-A: "device testing not available" on a touch-gesture change (subject exists; environment is the problem - the line is fail, and the report says what one device would settle); "performance is fine, it is a cold path" on a change to the hottest function in the profile.

<a id="6-3-items"></a>

### 6.3 Item-by-item operation

<a id="g4-item-1"></a>

#### Item G4-1: The relevant unit and integration tests pass.

- **Satisfied by:** the suite command, the build it ran on, and the counts including skips: "`pnpm test --filter=editor` on a41f9e2: 214 passed, 0 failed, 0 skipped, 12s" - the claim is C2 in the evidence file, and the counts must include skipped tests because skipped tests are the classic hiding place.
- **Weak evidence:** "all tests green" with no command; a screenshot of a checkmark.
- **Common false-pass:** only tests written against the implementation pass (they assert internals, so they pass by construction); the evidence file's C2 chains require behavior-level tests, and a suite that grew by 30 implementation-tests is not evidence.
- **Common false-fail:** treating one pre-existing, unrelated, documented flake as a blocker; the honest form is baseline recorded, delta shown, flake referenced by its tracking issue.
- **N-A posture:** none; any change compiles into some suite or explicitly has none, and "there are no tests" is a fail of the line plus a Gate 7 follow-up, not an N-A.

<a id="g4-item-2"></a>

#### Item G4-2: The application was run locally.

- **Satisfied by:** M-RUN evidence: the app started (command quoted), the change was exercised (the actual flow driven), and an artifact exists (output excerpt, screenshot with provenance). "Build succeeded" is not "was run"; a build is C1, not C3.
- **Weak evidence:** the dev server started but the flow was never driven; the flow was driven by imagination ("it will work because the code is straightforward").
- **Common false-pass:** exercising a neighboring flow ("the editor opens") instead of the changed flow ("the draft survives refresh").
- **Common false-fail:** demanding a local run of a service whose dependencies exist only in staging; run the closest honest environment (staging, dockerized stack with real services) and label it - "verified on staging" is a pass at stated tier, "verified" when only the build ran is a lie.
- **N-A posture:** none for behavior changes; investigation tasks satisfy this by reproducing the reported behavior.

<a id="g4-item-3"></a>

#### Item G4-3: The change was exercised at the boundaries.

- **Satisfied by:** M-BOUND with the boundary list named and each result recorded: empty (0 chars), max (200KB cap - rejected?), huge (50k chars - renders? saves?), unicode and emoji, rapid-fire keystrokes, refresh mid-debounce, concurrent save while editing.
- **Weak evidence:** one boundary (the happy maximum) standing in for the set; boundaries copied from a different feature's report.
- **Common false-pass:** boundaries tested only through mocks that implement the boundary for you (a mock API that always succeeds and never rate-limits proves nothing about the boundary).
- **Common false-fail:** demanding every conceivable input; the design's failure-mode table names the boundaries that matter, and that list is the contract.
- **N-A posture:** changes with no input surface; the line names the surface that is absent.

<a id="g4-item-4"></a>

#### Item G4-4: Failure paths were tested.

- **Satisfied by:** each failure mode from the Gate 2 table exercised or explicitly taken to the path: kill the network mid-save (indicator shows "not saved", text intact, retry fires), force a 500 (banner, message, recovery), simulate the conflict (banner with both options working).
- **Weak evidence:** one generic 500 test standing in for the table; failure paths verified by reading code ("the catch block handles it").
- **Common false-pass:** the failure path verified in a unit test with a mocked fetch that behaves differently from the real network layer it mocks.
- **Common false-fail:** demanding chaos engineering for a form; the design table defines the depth, and depth beyond the table is scope, not honesty.
- **N-A posture:** only when the failure surface is genuinely empty (see 6.2), and the Gate 2 table is the arbiter of "genuinely".

<a id="g4-item-5"></a>

#### Item G4-5: Console, logs, and network were inspected.

- **Satisfied by:** M-OBS with quoted lines: console clean during the exercise (or the warnings triaged: two pre-existing deprecations, baseline issue #77), no failed network calls except the intentional ones, server logs show the save endpoint behaving.
- **Weak evidence:** "no errors in console" from a session where the console was closed during the boundary tests.
- **Common false-pass:** warnings dismissed as pre-existing without the baseline check; triage means citing the tracking issue or the baseline capture, not the phrase "probably old".
- **Common false-fail:** demanding zero warnings in a legacy app; the honest line is baseline plus delta - new warnings are the change's problem, old ones are the repo's.
- **N-A posture:** none; every runtime emits observable signal somewhere, and inspection is the cheapest verification habit there is.

<a id="g4-item-6"></a>

#### Item G4-6: Accessibility was checked where the UI changed.

- **Satisfied by:** M-AXE on the changed surface: axe run clean or findings triaged, the keyboard walk performed (tab order, focus trap in the banner), and the screen-reader announcement verified for the changed element ("indicator announced via aria-live: 'Saved, 3 seconds ago'").
- **Weak evidence:** axe run on the wrong page or the whole app with 200 findings nobody triaged; "we use a component library so it is accessible" with no check of how the component was composed.
- **Common false-pass:** color-contrast-only checks presented as accessibility; contrast is one failure class of many, and composition (focus, semantics, announcements) is where the changed code actually decides.
- **Common false-fail:** absorbing every axe finding as a failure without triage; some findings are false positives, and triage (fix / accept with reason / defer with ticket) is the honest response the evidence file's C6 chains require.
- **N-A posture:** no rendered surface changed; name the nearest surface to prove the look happened.

<a id="g4-item-7"></a>

#### Item G4-7: Performance was measured where the change is hot.

- **Satisfied by:** numbers with an environment and a baseline: M-PROF ("save handler p95 12ms local, was n/a - new code"), M-LIGHT ("LCP 2.1s staged vs 2.0s baseline"), M-PLAN ("draft SELECT uses index, 3ms at 100k rows - EXPLAIN attached").
- **Weak evidence:** "fast on my machine"; a lab number presented as field truth without the environment label.
- **Common false-pass:** measuring the wrong thing - timing the function in isolation while the user-visible cost is the render it triggers; the criterion is user-visible (AC-2's "within 2 seconds"), so the measurement must reach that surface.
- **Common false-fail:** demanding load tests for a cold path; G4-3's coldness argument with numbers satisfies the line honestly.
- **N-A posture:** cold path with numbers; no measurable surface (compile-time-only change).

<a id="g4-item-8"></a>

#### Item G4-8: The result was verified on a real device or browser where relevant.

- **Satisfied by:** the named device/browser/version and the exercise on it: "iPhone 12, Safari 17.4: backgrounded the tab mid-typing, returned, draft intact; saved screenshot #482-14."
- **Weak evidence:** emulator only for a touch-gesture or lifecycle change; a desktop window resize presented as mobile verification.
- **Common false-pass:** "responsive design means it works on mobile" - resize behavior is a proxy, and the change here (tab backgrounding on mobile Safari) is exactly the class proxies miss.
- **Common false-fail:** demanding a device farm for a server-side change; the line says "where relevant", and relevance is argued in one line, not purchased.
- **N-A posture:** server-only changes; changes whose surface has no device-dependent behavior, stated with the mechanism named (no touch, no lifecycle, no viewport dependency).

<a id="6-4-filled-report"></a>

### 6.4 A filled Gate 4 report

The autosave task's verification table, with all three verdicts in play.

```text
GATE REPORT
Gate:         4 - Verification
Task:         Autosave draft notes (note-web#482)
Environment:  local dev Chrome 131 + iPhone 12 Safari 17.4;
              staging build a41f9e2 for conflict path

ROWS (criterion | verdict | evidence | tier | residual risk)
AC-1 draft survives refresh | Verified | M-RUN: refresh with 10s of
    typing on Chrome + iPhone 12; screenshots #482-7, #482-14 | E5 |
    untested: Firefox ESR
AC-2 indicator within 2s | Verified | M-PROF local: p95 380ms from
    keystroke to aria-live text; excerpt #482-9 | E4 | no field data
AC-3 conflict banner | Verified on staging | M-RUN: two sessions,
    forced server-newer; keep-local/keep-server both exercised | E4 |
    real concurrency untested
AC-4 no loss on failed save | Not verified | offline path not yet
    exercised; cheapest: devtools offline replay of mid-debounce
    failure, ~10 min | - | the AC the feature exists for
G4-1 tests pass | Verified | suite on a41f9e2: 214/0/0 | E4 | none
G4-5 logs clean | Verified | console + network excerpt #482-9; two
    pre-existing deprecations (issue #77) | E4 | none

SERVER MUST STILL ENFORCE: none new this task (endpoint existed;
   owner-guard re-confirmed at Gate 3 item 4 via curl).

DISCLOSURES (top)
1. AC-4 not verified - the core promise; settling tonight, owner: agent
2. No waived rules; no accepted exceptions

VERDICT: gate FAILS pending AC-4; all other rows verified at E4-E5.
NEXT: offline replay before release gate; owner: agent, 2026-12-07.
```

The report fails the gate and says so in one sentence. That is the gate working: AC-4 is the reason the feature exists, and shipping with it unverified would be the exact false pass this manual exists to prevent.

<a id="6-5-fraud-patterns"></a>

<a id="gate4-subtlest"></a>

### 6.5 The subtlest false pass: verifying the demo path

A Gate 4 report can carry genuine E5 evidence - a real device, a real run, real screenshots - and still be a false pass, because the path exercised was the path the demo uses, not the path users live on. The demo path is the route a developer's session naturally takes: fresh state, fast network, the feature opened deliberately, nothing else running. Users arrive sideways: mid-task, on old state, with the app already holding data, half of it stale.

The mechanics:

- The refresh test used the draft the session had just typed; the user's case is the draft from yesterday, opened after an app update, with a schema migration in between. Nobody exercised state that predates the change.
- The boundary test ran against a seeded environment whose boundaries were chosen by the seeder; the user's "huge" is a pasted 80MB log file, which arrives as a different code path entirely.
- The failure-path test killed the network at a convenient moment (before the request); the user's failure arrives mid-request, on retry, twice, with the indicator already showing a state the tests never revisited.
- The device test ran the feature first-thing; the user runs it as the fourth tab of a cold Safari session, and the lifecycle events differ in ways the fresh run never touches.

The antidote is the sideways-entry question, asked per verified row: **"how did the user arrive at this state, and did the evidence arrive the same way?"** One line per row answering it converts the demo path into an honest one - usually by adding a second run with pre-existing state (yesterday's draft, a full cache, a resumed session). The cost is minutes; the false pass it prevents is the kind that survives every unit test and shows up as a support ticket with a scenario the team cannot reproduce because their repro is the demo path.

Audits spot the pattern by chronology: evidence where every artifact shows the feature as the first thing to happen in its environment. Real users are rarely first.

### 6.6 Gate 4 fraud patterns

- **The green-line harvest.** Tests were run to produce a green line for the report, not to answer an AC; the suite may even have been rerun after a "fix" that only changed the test. Detection: ask which AC each new test settles; tests with no AC are decoration.
- **Verdict inflation in prose.** The table says "not verified" and the summary says "works". Detection: the evidence file's rule - never upgrade a verdict in prose; auditors diff the summary against the table.
- **The borrowed run.** Last session's evidence attached to this session's claim (the build hash differs, the environment moved). Detection: provenance fields; a pointer whose build does not match the report's build is an orphan artifact.
- **Screenshot theater.** Screenshots exist but are of the neighboring flow, at a stale state, or undated. Detection: ask the screenshot to prove the specific row; a pretty picture that proves a different claim is context, not evidence.
- **The skipped-but-marked row.** The mark says pass and no pointer exists anywhere. Detection: trivially - auditors walk every pointer; unfindable pointers are converted to fails and the report is rescored.
- **Boundary mimicry.** The boundary list is present but every entry was "tested" through mocks that implement the boundary's success path. Detection: ask how each boundary was made to happen; "the mock returns 500" is not the boundary happening.
- **The swallowed residual.** The residual-risk column reads "none" on every row of a feature with concurrency, offline behavior, and third-party input. Detection: residuals of "none" everywhere mean the column was never operated; the honest report has residuals on most rows.

<a id="6-6-interlocks"></a>

### 6.7 Interlocks with the other gates

- **Gate 1 supplies the rows.** Every AC is a row; if Gate 4 invents rows Gate 1 does not contain, one of the two gates is lying, and the mismatch itself is the finding.
- **Gate 2 supplies the failure modes** that become G4-4's tests, and the boundary list that G4-3 walks.
- **Gate 5 consumes the failure-path rows** (error messages, disclosure behavior) and re-checks the client/server split with its own verdict vocabulary.
- **Gate 6 admits only verified rows.** The go/no-go record lists unverified criteria as release blockers or explicitly accepted risks with an owner; "probably fine" is neither.
- **Gate 7 records what could not be verified** and why; unverified rows with no follow-up are the classic way a known gap becomes a surprise incident.
<a id="7-gate-5-security"></a>

## 7. Gate 5: Security

<a id="7-1-purpose-and-question"></a>

### 7.1 Purpose and the question it answers

Gate 5 exists because security failures are silent until they are expensive. Its question: **what can this change be made to do that it should not?** The gate is run before anything is handed over, on any change that takes input, shows user data, loads third-party code, or touches authentication - and its product is the security report with exceptions disclosed at the top, in the format `collestro-secure` owns.

The gate's distinctive discipline is the trust-boundary walk: security is not a property of code in general but of crossings - data entering from a less trusted context, code rendering into a more sensitive sink, privileges moving between actors. The checklist lines are organized around those crossings, and the third verdict ("server must still enforce") exists specifically because the most common security lie is verifying the client half of a boundary and writing "verified" over the pair.

<a id="7-2-applies-and-na"></a>

### 7.2 When the gate applies, and honest N-A cases

The gate applies to anything that takes input, displays user data, loads third-party code, or changes authentication or authorization - including "internal tools", which face insiders, and including read paths, which leak data as reliably as write paths.

Honest N-A cases, per line rather than per gate:

- `[-] Third-party scripts` when the change adds no script, tag, or client dependency: the pre-existing inventory is unchanged, and the line points to the owner of that inventory rather than pretending the audit happened here.
- `[-] Privacy` when the change collects, displays, or transmits no user data at all: a build script with no data path. The secrets line still applies - N-A is per line, never per gate.
- `[-] Failure-state codes` for codes the API contract never returns: each code gets its status ("429: not in contract, cited; 401: handled"), and only genuinely absent codes are exempted per code.
- The attack-surface line is nearly never N-A: every change has *some* surface, even "none beyond the repo's existing boundary" - which is a satisfied one-liner, not an absence.

Fraudulent N-A: "internal tool, no attackers" (insiders are the threat model); "no user input" on a feature whose URL parameters are user input; "the framework handles security" with no mechanism named - the framework handles some things, at specific boundaries, and the line exists to name them.

<a id="7-3-items"></a>

### 7.3 Item-by-item operation

<a id="g5-item-1"></a>

#### Item G5-1: The attack surface and trust boundaries were listed.

- **Satisfied by:** the enumerated crossings for this change: input paths (form fields, URL params, webhooks, file uploads), output sinks (HTML, attributes, URLs, headers, SQL, logs), and privilege transitions (session to resource, user to admin, tenant to tenant).
- **Weak evidence:** "we use HTTPS" - transport encryption is not a surface list; a surface list copied from the previous task.
- **Common false-pass:** the surface listed for the feature as designed rather than as built; the diff added a query parameter the design never mentioned.
- **Common false-fail:** demanding trust boundaries for a pure static function with no I/O; the line is satisfied by naming the absence - "no I/O; no boundary crossings; nearest boundary unchanged."
- **N-A posture:** nearly none; the one-line "no new crossings, existing list unchanged" is the honest minimal form.

<a id="g5-item-2"></a>

#### Item G5-2: No unsafe HTML sinks, eval, or unvalidated URLs.

- **Satisfied by:** a sink grep with every hit explained or removed ("`innerHTML` x2, both in the isolated markdown renderer with sanitization upstream - renderer cited"), plus the URL rule stated ("external links via allowlist; `javascript:` scheme rejected at the boundary").
- **Weak evidence:** "we never use eval" from memory; a sanitization claim with no named sanitizer or context.
- **Common false-pass:** sanitization at one context claimed for another - HTML-escaped but dropped into an `href`, or escaped for HTML but interpolated into an attribute with a different quoting rule. The sink is the context, not the function.
- **Common false-fail:** flagging a template engine's default auto-escaping as a sink without checking the context; triage means verifying the escaping applies to the actual context and recording that check.
- **N-A posture:** changes that render nothing and construct no URLs; name the render path's absence.

<a id="g5-item-3"></a>

#### Item G5-3: No secrets, tokens, or real personal data in code, logs, or samples.

- **Satisfied by:** the scanner run on the diff ("gitleaks clean"), the log-sample review ("error logs contain status and request id, never payloads - two samples quoted"), and the fixture policy ("fixtures use synthetic names and the dummy token documented in fixtures/README").
- **Weak evidence:** "secrets are in .env" - and is .env gitignored, are the values rotated if ever committed, do samples import real rows?
- **Common false-pass:** placeholder-looking credentials in docs and test fixtures that turn out to be real (a demo API key that still authenticates); provenance is checked, not assumed.
- **Common false-fail:** blocking on an obviously synthetic fixture token that never was valid; record the fixture's provenance in one line and move on. Triage, not ritual.
- **N-A posture:** almost none; secrets reach into fixtures, logs, and comments of every change.

<a id="g5-item-4"></a>

#### Item G5-4: Forms and auth surfaces are hardened; server-side validation and authorization are stated.

- **Satisfied by:** per form field: the server-side rule ("email: format + length at API edge"), per action: the authorization decision ("draft delete: owner-only, enforced in route guard"), plus the bypass test: M-CURL with the UI bypassed ("POST /drafts without session -> 401; with another user's session -> 403; excerpt quoted") - or the explicit verdict "UI hides the button; server must still enforce: curl check owed before release."
- **Weak evidence:** client-only validation reported as hardening; "auth is handled" without the mechanism; a bypass test that only bypassed the form, not the API the form calls.
- **Common false-pass:** "the framework handles it" - which framework mechanism, at which layer, verified how? The line exists to convert that sentence into a name and a check.
- **Common false-fail:** demanding CSRF tokens on a token-authed JSON API without checking the actual auth model; the honest form is the model named and the relevant protections listed against it.
- **N-A posture:** changes with no form, no input path, and no privilege transition; all three absences named.

<a id="g5-item-5"></a>

#### Item G5-5: Third-party scripts are pinned, minimal, and use integrity checks where supported.

- **Satisfied by:** the script/dependency list for the change with versions pinned, SRI or lockfile integrity noted where supported, and the reason each script is needed ("analytics: consent-gated, version 1.4.2, SRI present").
- **Weak evidence:** "we only load two scripts" unpinned and unowned; a dependency added without a license and maintenance check (the [repository notes](../sources/repository-research-notes.md) adoption rule).
- **Common false-pass:** pinned versions but loaded through a proxy or loader that rewrites responses - pinning that the delivery path can silently break is decoration.
- **Common false-fail:** demanding SRI where the vendor legitimately rotates its bundle; record the compensating control (vendor allowlist, CSP connect-src) instead of inventing a check that cannot work.
- **N-A posture:** no new script, tag, or client dependency; point at the inventory owner.

<a id="g5-item-6"></a>

#### Item G5-6: Privacy: minimum data collected, consent explicit, no dark patterns.

- **Satisfied by:** the data inventory for the change ("collects: draft content, user id; nothing else"), the consent surface described ("analytics events fire only after the consent banner's accept, gated in code at x"), and the retention statement ("drafts retained 90 days, purge job cited").
- **Weak evidence:** a privacy-policy link added and presented as compliance; "we collect almost nothing" without the inventory.
- **Common false-pass:** reading analytics event names as data categories - the event `page_view` can still carry the full URL with query strings; the payload, not the name, is the data.
- **Common false-fail:** demanding consent flows for a change that collects nothing; the inventory is the argument, and its emptiness is the pass.
- **N-A posture:** genuinely zero data paths; the line names what was checked to conclude zero.

<a id="g5-item-7"></a>

#### Item G5-7: Failure states handle 401, 403, 404, 429, 5xx, and offline with a next step.

- **Satisfied by:** each code's user-visible message and next step, exercised or by-design: "401 -> redirect to login with return path (exercised); 403 -> 'no access' + contact owner (exercised); 404 -> not in contract for this endpoint (cited); 429 -> retry-after respected (staged test); 5xx -> retry banner (Gate 4 row); offline -> draft kept locally, indicator honest (settled at Gate 4 this task)."
- **Weak evidence:** one generic catch-all toast standing in for the set; codes handled by suppressing them.
- **Common false-pass:** the offline state marked from a design table rather than an exercise - offline is where honest UX dies quietly, and it is the most common falsely-marked entry on this line.
- **Common false-fail:** demanding distinct UX for codes the contract never returns; cite the contract per code and exempt it honestly.
- **N-A posture:** per code, with the contract cited; the line as a whole is N-A only when no network or auth surface exists at all.

<a id="g5-item-8"></a>

#### Item G5-8: The security report is appended; exceptions are stated at the top.

- **Satisfied by:** the report in the [secure skill's](../../collestro-skills/SKILL.md) format, appended to the handoff, with the disclosure block first: unverified items with their cheapest settling methods, then waived rules (none exist here - Gate 5 accepts no waivers), then accepted exceptions ("axe finding kept: contrast in the admin-only table, ticket #92, owner: design").
- **Weak evidence:** the report written after handoff; the report existing only in the session transcript.
- **Common false-pass:** exceptions in a footnote or an appendix - a buried disclosure is a concealment with paperwork; the top of the report is the only honest address.
- **Common false-fail:** blocking handoff on an advisory finding that is disclosed and owned; the gate's standard is disclosure and ownership, not a perfect scan.
- **N-A posture:** none; the report exists even when every finding is "none", and "no findings" is a claim that items 1-7 earned.

<a id="7-4-filled-report"></a>

### 7.4 A filled Gate 5 report

The registration form hardening task (separate from the autosave thread, chosen because forms exercise every line).

```text
SECURITY REPORT (Gate 5)
Task:    Registration form hardening (api-auth#77)
Change:  server-side field rules + rate limit + error message rework;
         client form trimmed to match. No new dependencies, no scripts.

EXCEPTIONS AND UNVERIFIED (top, mandatory)
- UNVERIFIED: 429 behavior under real concurrent load (staging test
  used a single client); cheapest: two-client scripted request burst.
- ACCEPTED: error message reveals "email already registered" on the
  signup path (usability vs enumeration trade-off, product call,
  ticket #103, owner: PM, review 2027-01).

SURFACE (item 1)
Input: POST /register {email, password, display_name}; no files, no
webhooks. Outputs: HTML error strings (escaped by framework - checked),
logs (payload-free, sampled). Transitions: anonymous -> session.

SINKS AND URLS (item 2)
Grep: no eval/Function/innerHTML in diff; display_name interpolated
only through the text pipeline (renderer cited). No URL construction
from user input; redirect whitelist untouched.

SECRETS AND DATA (item 3)
gitleaks clean on diff. Logs: request id + status only (two samples
quoted). Fixtures synthetic (policy cited). No real PII in tests.

FORMS AND AUTH (item 4)
Server rules: email format+len, password >= 12 chars, name <= 40.
Authz: registration is anonymous-by-design; session creation only
after verification. Bypass: curl POST with malformed email -> 422;
oversize payload -> 413; excerpt quoted. Rate limit: 5/min/IP.

THIRD-PARTY (item 5)
[-] No new script, tag, or dependency; inventory unchanged (owner: infra).

PRIVACY (item 6)
Collects: email, password hash, display name - minimum for the feature.
No analytics on the form. Retention: unverified accounts purged at 7
days (job cited). No dark patterns: no pre-checked consents.

FAILURE STATES (item 7)
422 -> inline field errors (exercised); 413 -> size message (exercised);
429 -> "too many attempts, try in a minute" (single-client test only,
see unverified); 5xx -> generic retry message (exercised); 401/403/404:
not in contract for /register (contract cited); offline -> client form
queues nothing, submits fail visibly (exercised).

REPORT (item 8)
This report appended to PR and handoff doc; exceptions above at top.

LINES: 1 [x] 2 [x] 3 [x] 4 [x] 5 [-] 6 [x] 7 [x] 8 [x]
VERDICT: gate passes with one disclosed unverified row and one owned
exception; blocking findings: none.
NEXT: two-client 429 burst before next release; owner: agent, 2026-12-09.
```

<a id="7-5-fraud-patterns"></a>

<a id="gate5-subtlest"></a>

### 7.5 The subtlest false pass: the hardened surface that moved

A Gate 5 report can be accurate about the surface it lists and still be a false pass, because the surface moved between listing and checking. Trust boundaries are not static while a task runs: the diff grows, an exception handler logs a payload, a debug route appears behind a flag, a parameter is added "temporarily" - and the report, honest about the original surface, is now an audit of a perimeter that no longer exists.

The mechanics:

- The surface was listed before implementation; the diff's last week added two fields and one log line, none of which appear in the report. Each addition was individually innocent; together they are an unlisted boundary.
- The bypass test ran against the endpoint as designed; the deployed handler silently accepts a second content type it never validates, because the framework is liberal by default. The curl that proved hardening never sent the type the attacker will.
- The secrets sweep ran on the diff at mid-task; the final commit moved a sample payload into a fixture, and the sweep's "clean" predates the move.
- The error-message review checked the designed messages; the catch-all handler emits the exception text, and the exception text contains the query.

The antidote is a surface re-statement at gate time, not at design time: the report's surface section is regenerated from the **final diff** (a mechanical re-read, minutes) immediately before the bypass tests and the sweep run. The sequence matters: re-state the surface, then run the checks, then write the report - never the reverse order, which produces a report about a perimeter that was true once.

Audits detect the pattern by comparing the report's field lists against the shipped schema, and by timestamp order: a secrets sweep that predates the last commit is a sweep of nothing.

### 7.6 Gate 5 fraud patterns

- **The compliance recital.** Items marked from memory of the framework's defaults ("we use React, we are safe") without a check of this change's actual composition. Detection: every pointer on the report is a framework name rather than a command or excerpt.
- **The bypass blind spot.** The client half verified thoroughly, the server half written as "verified" - the exact lie the third verdict exists to prevent. Detection: the report must contain either a bypass test artifact or the words "server must still enforce"; anything else on item 4 is fraud.
- **Scan-and-pray.** The scanner ran; "no criticals" is claimed from an unopened report; findings untriaged. Detection: ask for one finding, its triage, and its ticket; scan-and-pray has none.
- **The disclosed-but-unowned exception.** "Known issue: X" with no owner, no date, no review trigger - a disclosure shaped like a hiding place. Detection: the exception block requires owner and date; missing fields reopen the gate.
- **Security by obscurity.** "The endpoint is unlisted" or "attackers would need to read the source" presented as a control. Detection: any appearance of obscurity language where a mechanism should be.
- **The privacy vanishing act.** Item 6 marked N-A on a change that added a field to a logged payload. Detection: diff the data inventory against the diff; new fields with no inventory line are the finding.

<a id="7-6-interlocks"></a>

### 7.7 Interlocks with the other gates

- **Gate 2's security line is Gate 5's plan.** The one-line design statement named the surface; Gate 5 verifies the surface was real and complete, and a mismatch reopens the design, not just the gate.
- **Gate 3 items 4 and 5 are Gate 5's inputs.** Validation and secrets hygiene at the diff level become the boundary and scanner evidence at the report level; a fudged Gate 3 turns Gate 5 into archaeology.
- **Gate 4 shares the failure-path rows.** Error UX verified for behavior at Gate 4 is re-read for information disclosure at Gate 5 - the same banner is both a UX artifact and a potential leak.
- **Gate 6 requires the report before go/no-go.** The release record cites the security report and its unverified rows; an unverified 429 row is either settled, accepted by an owner, or the release waits.
- **Gate 7 records accepted risks** with owners and review dates, and feeds new boundaries back into the surface list template.

<a id="8-gate-6-release"></a>

## 8. Gate 6: Release

<a id="8-1-purpose-and-question"></a>

### 8.1 Purpose and the question it answers

Gate 6 exists to make shipping a decision instead of a hope. Its question: **is the release a recorded decision, with the failure already rehearsed?** The gate converts the work's evidence into an operational posture: someone decided to go, on stated conditions, with monitoring that can see the change, a recovery path that was actually exercised, and a review booked for after the traffic arrives.

The gate is distinctive in that its evidence is about the *future*: alerts that will fire, rollbacks that will be run, users who will need answers. The honest forms of that evidence are rehearsals - a synthetic error that proves the alert arrives, a rollback drill on a lower environment, a comms draft with a named channel - because a promise about the future is only as good as its dry run.

<a id="8-2-applies-and-na"></a>

### 8.2 When the gate applies, and honest N-A cases

The gate applies to anything users will reach: deploys, releases, flag flips, migrations, config changes with user-visible effect. It runs after Gates 4 and 5 pass, because it releases what they verified, not what they intended.

Honest N-A cases:

- `[-] Post-release review` on a deliberately temporary internal experiment: replaced by an explicit sunset date and owner - the review's subject (did it work in traffic?) has a smaller honest substitute, and the line names it.
- `[-] Rollback` for an immutable additive change with a tested forward-fix path (a new endpoint nobody calls until enabled): the line is satisfied by the forward-fix rehearsal, and the reasoning is recorded - pure N-A without the reasoning is the fraud form.
- `[-] Comms` for changes whose entire audience is one internal channel: the change record itself is the communication, named as such.
- `[-] Monitoring` has almost no honest N-A: even a config change has a health check somewhere; "nothing to monitor" on a user-reachable change is the classic pre-incident sentence.

Fraudulent N-A: "rollback not needed, it is additive" (migrations are additive until they are not), "support will figure it out" as comms readiness, and the GO recorded before Gates 4 and 5 finished - momentum is not evidence.

<a id="8-3-items"></a>

### 8.3 Item-by-item operation

<a id="g6-item-1"></a>

#### Item G6-1: The scope and acceptance criteria are confirmed.

- **Satisfied by:** the AC list re-read against the shipped diff, line by line, with the confirmation recorded ("AC-1..AC-4 verified at Gate 4; no scope additions since Gate 1; the helpful refactor from PR discussion was split to #495").
- **Weak evidence:** "it is what we discussed" - discussed where, and when did it last change?
- **Common false-pass:** the scope grew silently since Gate 1 (a flag system appeared, a second screen was "necessary"); that is a fail here and a Gate 1 reopen, not a release note.
- **Common false-fail:** blocking release on a stretch goal that was never in scope; the definition is the contract, and "not in this release" is the honest status for out-of-scope wishes.
- **N-A posture:** none; every release has a scope, and confirming it is the line.

<a id="g6-item-2"></a>

#### Item G6-2: Monitoring and alerting are live.

- **Satisfied by:** a synthetic error triggered in the deploy target with the alert observed arriving ("test save-failure error at 14:02; page received 14:02:47; runbook link correct") - the E5 form. Secondary: the dashboard shows the change's key metric (save success rate) and the alert thresholds are stated with the reason for each.
- **Weak evidence:** "the dashboard exists" - a dashboard nobody alerts on is decoration; "monitoring is configured" in code but never triggered.
- **Common false-pass:** alerting on a metric that cannot move (count of a new event on a feature behind a disabled flag) or thresholds so loose the incident ends before the alert starts.
- **Common false-fail:** demanding full observability for a default-off flag change; verify the flag-on path and the flag-off no-op, and say so - proportionality is part of honesty here.
- **N-A posture:** nearly none; see 8.2.

<a id="g6-item-3"></a>

#### Item G6-3: Rollback or recovery is tested.

- **Satisfied by:** the recovery path executed in a lower environment with time-to-recover measured ("rollback rehearsal on staging: 4m12s, data compatible, flag-off path also tested"), plus the data-safety answer for stateful changes ("migration is reversible; down migration run on a copy").
- **Weak evidence:** "we can redeploy the old tag" - asserted, never run; a rollback plan that exists only as a runbook nobody has walked.
- **Common false-pass:** rollback tested on paper only; migrations "reversible" in the developer's head; the drill skipped because the deploy "is small".
- **Common false-fail:** demanding rollback rehearsal for a genuinely immutable additive change; record the forward-fix rehearsal and the reasoning instead - the line wants a rehearsed recovery, in whichever direction the change's shape makes honest.
- **N-A posture:** narrow; the reasoning is the evidence, and "additive" alone is not reasoning.

<a id="g6-item-4"></a>

#### Item G6-4: Support and communication are prepared.

- **Satisfied by:** the message drafted, the channel named, the owner assigned ("release note drafted for #product-updates; known-issues list: conflict banner wording; questions route to support-2 rotation"), plus the internal answer for the first hour ("who is watching the dashboard: on-call has it on rotation").
- **Weak evidence:** "we will communicate if something breaks" - a plan whose first step is improvisation during an incident.
- **Common false-pass:** comms written but no channel or owner named; a draft that exists nowhere findable is not prepared.
- **Common false-fail:** demanding customer comms for an internal two-audience change; name the internal channel and the line is satisfied honestly.
- **N-A posture:** audience-of-one changes where the change record is the comms, named as such.

<a id="g6-item-5"></a>

#### Item G6-5: The go/no-go decision is recorded.

- **Satisfied by:** decision, decider, conditions, and time, after the evidence: "GO - PM (A. Rivera), 2026-12-08 16:40, conditions: AC-4 settled (done 15:55), security report accepted with owned exceptions; rollback rehearsal result attached."
- **Weak evidence:** silence treated as go; a GO in chat with no record of what it was based on.
- **Common false-pass:** GO recorded before Gates 4 and 5 completed, then evidence backfilled - the decision inverted the gate order; the record must postdate its evidence.
- **Common false-fail:** using NO-GO as indefinite parking; a NO-GO with no conditions-to-reopen is a decision to stop deciding, and the line requires the reopening conditions to be written.
- **N-A posture:** none; shipping without a recorded decision is the gate's cardinal fraud.

<a id="g6-item-6"></a>

#### Item G6-6: A post-release review is scheduled.

- **Satisfied by:** calendar entry + owner + the questions it will answer ("review 2026-12-15, owner: agent+PM: did save-failure rate match projection? did AC-2 hold in field p95? did the exception in the security report age well?").
- **Weak evidence:** "we will do a retrospective later" - later has no calendar, no owner, and no questions.
- **Common false-pass:** a review scheduled but not resourced (booked against a sprint with zero capacity); scheduling is a commitment of attention, not a slot name.
- **Common false-fail:** demanding a review for a config typo fix; the sunset note ("observed for one day, no anomalies, done") is the honest small form.
- **N-A posture:** deliberate temporary experiments with a named sunset (see 8.2).

<a id="8-4-filled-report"></a>

### 8.4 A filled Gate 6 report

The autosave task's release, after Gate 4 was settled (AC-4 verified at 15:55).

```text
GATE REPORT
Gate:         6 - Release
Task:         Autosave draft notes (note-web#482)
Release:      v2.3.0, flag autosave_v1 ON for 10% cohort

LINES (mark | evidence pointer)
1. [x] scope/AC confirmed -> AC-1..4 verified (Gate 4 report, 15:55);
       scope unchanged since Gate 1; refactor split to #495.
2. [x] monitoring live   -> synthetic save-failure error in staging
       prod-shape env 14:02; alert received 14:02:47; runbook linked.
       Dashboard: save success rate + save latency p95; thresholds
       set from Gate 4 numbers (p95 380ms local -> alert at 1s).
3. [x] rollback tested   -> staging drill: flag-off 22s; redeploy
       v2.2 4m12s; drafts table schema additive, compatible with v2.2.
4. [x] support/comms     -> release note drafted (#product-updates),
       known-issue: banner wording; support-2 briefed 16:00; first-hour
       watcher: on-call.
5. [x] go/no-go recorded -> GO - PM A. Rivera, 2026-12-08 16:40,
       conditions: AC-4 settled, security exceptions owned; record in
       release doc, postdates all evidence.
6. [x] review scheduled  -> 2026-12-15, agent+PM; questions listed in
       the record (field p95, failure rate vs projection, exception aging).

DISCLOSURES: 10% cohort is the risk control; full rollout decision
deferred to the review; no waivers (Gate 6 item set carries none).
VERDICT: gate passes; release authorized at 10%.
NEXT: review on the 15th decides 100%; owner: PM.
```

<a id="8-5-fraud-patterns"></a>

<a id="gate6-subtlest"></a>

### 8.5 The subtlest false pass: rehearsing on a different system than the release

Gate 6's evidence is rehearsals, and its subtlest false pass is the rehearsal that ran - on a system that is not the one being released. The drill was real, the alert arrived, the rollback completed; and none of it binds the release, because the environments diverged in exactly the dimension that will fail in production.

The mechanics:

- The rollback drill ran on staging, where deploys are blue-green; production rolls per-pod with a shared database. The 4-minute rollback measured a mechanism production does not use, and the migration's incompatibility window - a production-only property - was never in the drill.
- The alert drill fired a synthetic error through the staging logger; production's log volume triggers sampling, and the sampled-out error class is the one the feature fails with. The alert exists; the pipeline eats it.
- The monitoring check confirmed dashboards on the metrics service that production's newest pods do not report to yet, because the agent upgrade is gated behind the same release.
- The comms check confirmed the channel exists; the on-call rotation that owns the first hour was reorganized last week, and the runbook's pager target points at a schedule that no longer has an owner.

The antidote is the sameness question, asked of every rehearsal: **"which property of the production system does this rehearsal depend on, and is that property true of the rehearsal environment?"** Deploys: same mechanism? Logging: same volume and sampling? Dashboards: same agents? Rotation: same pager? One line per rehearsal naming the shared property - and the honest drill on a divergent property is marked fail ("rollback drill valid for app binaries, invalid for migration path; production rehearsal owed during the deploy window").

Audits see the pattern in environment drift: rehearsal artifacts whose environment descriptions differ from the release target in any dimension the artifact's meaning depends on. The description fields exist precisely so this comparison is possible; reports that omit environment detail are pre-softening the audit.

### 8.6 Gate 6 fraud patterns

- **The GO by momentum.** The decision is recorded because the date arrived, the demo went well, or the team is tired; evidence postdates the decision and is shaped to fit. Detection: timestamps - a GO that predates its evidence is the tell, and it is always in the record if the record is honest about times.
- **Dashboard decoration.** Charts exist, alerts do not, or alert on metrics that cannot move. Detection: the synthetic-error exercise; decoration fails it within minutes, which is why the gate demands it.
- **The rollback that was never run.** Runbooks written, drills skipped, "we know how to do it". Detection: ask for the drill artifact - a duration, an environment, a result. Memory is not a rehearsal.
- **The silent scope change.** The release note promises the definition; the shipped diff contains the helpful refactor and a second screen. Detection: G6-1's line-by-line re-read; the change is usually visible in under a minute.
- **The review that never reviews.** Scheduled, resourced on paper, then quietly converted into backlog grooming. Detection: audits check whether the review happened and whether its questions were answered anywhere findable.
- **The parked NO-GO.** The decision is NO-GO with no reopening conditions, and the work rots. Detection: the record must contain conditions; a NO-GO without them is indecision wearing a decision's clothes.

<a id="8-6-interlocks"></a>

### 8.7 Interlocks with the other gates

- **Gate 4 is the entry ticket.** Unverified criteria are either settled, accepted by an owner in the GO record, or the release waits; Gate 6 is where "not verified" rows become explicit risks instead of quiet ones.
- **Gate 5 rides along.** The security report and its exceptions are part of the release record; the 10% cohort is itself a security control (blast radius), and the record should say so.
- **Gate 2's review date** often lands near the post-release review; one calendar entry can honor both if the record notes the doubling.
- **Gate 7 consumes the review.** The post-release review is Gate 7 for the release decision: what held, what would change it, what the checklist learns.
- **Incidents loop back.** If the release causes an incident, the incident flow (ship response -> debug root cause -> review prevention) re-enters at Gate 6 with a NO-GO for the next cohort step.
<a id="9-gate-7-reflection"></a>

<a id="b6-comp"></a>

### 8.8 Operating Gate 6 under compression

Releases compress by change class, not by mood. The minimum per class, argued in the record rather than asserted:

- **Config flip (flag on):** scope re-read (one line), the alert on the affected metric confirmed live with the synthetic-error exercise, the flag-off path rehearsed (it is the rollback), GO recorded. No comms beyond the change record if the audience is internal.
- **Patch release (bug fix, no schema):** prior drill satisfies the rollback line with the reasoning stated (the 14.2 report shows the form), monitoring confirmed on the fixed path's error class, comms to the reporters of the bug, GO recorded.
- **Schema-touching change:** nothing compresses - migration rehearsal on a copy, production-shaped rollback analysis, the incompatibility window named, comms to every caller, and the GO carries the drill artifact.

The compressed example, for a flag flip:

```text
GATE 6 (compressed) - autosave_v1 10% -> 25% (note-web#482)
Scope: flag value change only; diff is one config line.
Monitoring: save-failure alert live (drilled 12-08); dashboard open.
Rollback: flag-off, rehearsed as the 10% step's own control.
Comms: change record in #platform; no external audience.
GO: PM A. Rivera, 2026-12-11 10:00, condition: prior-cohort failure
  rate < 0.5% (checked: 0.2%); record postdates the check.
Review: remains 2026-12-15; this step added to its agenda.
```

The fraud form is class confusion: a schema change recorded in the config-flip template because the schema change "is mostly a config change". The class is determined by the diff's blast radius, not by the deploy command's length.

## 9. Gate 7: Reflection

<a id="9-1-purpose-and-question"></a>

### 9.1 Purpose and the question it answers

Gate 7 exists because a task's most valuable outputs are the ones that outlive the task. Its question: **will the next session start smarter than this one did?** The gate records the decision and its evidence, states what would change the decision, updates the checklist or skill that the task exposed as incomplete, and attaches owners and dates to follow-ups. It is ten minutes of writing that prevents the same debugging session from being paid for twice.

The catalog's Group I (record decisions) and Group J (stop on sufficient evidence) meet here, and the [context workflows file](../workflows/context-and-session-management.md) supplies the format its output lives in (CW-08, the end-of-task reflection protocol). The gate accepts no waivers: a task that ends without reflection is a task whose lessons evaporate with the context window - which is the default behavior this whole system exists to defeat.

<a id="9-2-applies-and-na"></a>

### 9.2 When the gate applies, and honest N-A cases

The gate applies at the end of every task, including tasks that "went smoothly" - smooth tasks are precisely where silent gaps hide, because nothing forced the assumptions into the open. Including one-line fixes: their reflection is three sentences, but the sentences are real (what was decided, what would change it, no gap found).

Honest N-A cases, per line:

- `[-] Checklist or skill updated` when the task revealed no gap: the honest mark is actually a satisfied one - "no gap found; reasons: the checklist covered every failure the task produced" - because "no gap" is a claim with evidence, not an absence. A pure N-A is legitimate only when the update is structurally impossible this session (no write access to the skill repo), in which case the line becomes an owned follow-up instead.
- `[-] Follow-up actions` when none exist: "none - the task closed its own risks" is a satisfied line; N-A is for the genuinely empty set, and the empty set needs its one-line argument like any other N-A.
- The decision-and-evidence line is never N-A: every task made at least one decision, even "route this to NO-SKILL and change the footer year directly".

Fraudulent N-A: "no reflection needed, the task was small" (size changes the depth, not the applicability), "decisions are in the PR" (which PR description? findable by whom?), and the reflection skipped because the session is out of context - which is exactly when the [handoff workflow](../workflows/context-and-session-management.md) says the note matters most.

<a id="9-3-items"></a>

### 9.3 Item-by-item operation

<a id="g7-item-1"></a>

#### Item G7-1: The decision and evidence are recorded.

- **Satisfied by:** a pointer to a findable record: the decision block in the working note, the Gate 2 record, or the task ticket - plus the evidence table or its location. The record is findable when a stranger can locate it from the task name in one step ("record: note-web#482 description, section Decision; evidence: Gate 4 table attached").
- **Weak evidence:** "see PR" - the PR contains the diff, not the decision; "it is all in the session" - the session is about to evaporate.
- **Common false-pass:** the decision recorded in a file nobody will ever open again (a scratch doc with no link from the task); recording means linking, and the link lives where the next session looks.
- **Common false-fail:** demanding a new formal document when the working note already holds the record; the line asks for findability, not paperwork - point at what exists.
- **N-A posture:** none; every task decided something.

<a id="g7-item-2"></a>

#### Item G7-2: What would change the decision is stated.

- **Satisfied by:** a testable condition with the observation method attached: "if save-endpoint p95 exceeds 1s at 3x current traffic (dashboard: save latency), the periodic-save design moves to delta payloads; owner checks at the 12-15 review."
- **Weak evidence:** "more data might change it"; "we will see" - conditions that no evidence could ever settle are decor.
- **Common false-pass:** the changes-if that restates the decision ("if the design proves wrong, we change it"); the condition must name an observable, a threshold, and a consequence.
- **Common false-fail:** demanding certainty about the future; the line asks for a tripwire, not a prophecy. One good tripwire beats five vague ones.
- **N-A posture:** none; even a dictated change has one ("if the type error reappears after the fix, the diagnosis is wrong").

<a id="g7-item-3"></a>

#### Item G7-3: The relevant checklist or skill was updated.

- **Satisfied by:** the diff to the checklist, skill, or runbook with the task cited ("quality-gates.md Gate 4: added boundary-item example - from #482's unicode-emoji miss"), or the explicit no-gap statement with its reason.
- **Weak evidence:** "I will remember it" - the memory is the thing that evaporates; "noted for next time" with no next-time artifact.
- **Common false-pass:** a wording polish presented as a gap fix - the checklist changed in tone, not in content; the task's actual miss should be visible in the new text as a named example or a new check.
- **Common false-fail:** turning every reflection into a documentation project; one real change per reflection is the standard, and the rest of the lessons live in the decision record.
- **N-A posture:** no-gap-found with reasons, or no write access with the update converted to an owned follow-up.

<a id="g7-item-4"></a>

#### Item G7-4: The follow-up actions have owners and dates.

- **Satisfied by:** each follow-up with a name and a date or an explicit drop: "offline replay on Firefox ESR - agent, before 2026-12-15 review; contrast exception - design, ticket #92, review 2027-01."
- **Weak evidence:** "someone should look at the flaky billing test" - the graveyard form; follow-ups that duplicate existing backlog items without linking them.
- **Common false-pass:** follow-ups assigned to nobody ("the team") or dated "someday"; both convert the line into a wish list.
- **Common false-fail:** demanding owners in a solo session; the owner is you, the date is real, and the line is satisfied in first person.
- **N-A posture:** the empty set with its one-line argument; almost every non-trivial task produces at least one follow-up.

<a id="9-4-filled-report"></a>

### 9.4 A filled Gate 7 report

The autosave task's reflection, written after the release GO and before the session ended.

```text
GATE REPORT
Gate:         7 - Reflection
Task:         Autosave draft notes (note-web#482)

DECISION AND EVIDENCE (item 1)
Decision: periodic server save (design A) shipped at 10% under flag
autosave_v1; record: note-web#482 description "Decision" section;
evidence: Gate 4 table (attached) + Gate 6 release record. Findable
from the ticket in one step.

WHAT WOULD CHANGE THE DECISION (item 2)
- If save-endpoint p95 > 1s at 3x traffic (dashboard: save latency
  p95), move to delta payloads. Checked at 12-15 review by the PM.
- If conflict-banner support contacts exceed ~1/week per 1000 users,
  the last-write-wins disclosure is too costly; revisit design A's
  concurrency assumption. Source: support tag "autosave".
- If the last-modified field is ever removed from GET /drafts, the
  conflict detection silently breaks; grep for it in the release check.

CHECKLIST/SKILL UPDATE (item 3)
Updated: quality-gates.md Gate 4, boundary item - added "unicode and
emoji input" to the example boundary list (this task nearly missed it;
caught during M-BOUND). Diff in commit c7d21a; task cited in the
commit message. No other gaps: the checklist covered every other
failure the task produced.

FOLLOW-UPS (item 4)
- Firefox ESR exercise of AC-1 (residual risk from Gate 4) - agent,
  before 2026-12-15 review.
- Field p95 + failure-rate readout for the review - PM, 12-15.
- Contrast exception aging check - design, ticket #92, 2027-01.
- Dropped: none.

DISCLOSURES: none. VERDICT: gate passes.
NEXT: session closed; working note archived per CW-08.
```

<a id="9-5-the-changes-if-library"></a>

### 9.5 A small library of honest changes-if conditions

The changes-if line is where reflection quality is most visible, and most often faked. These examples are the shape the line wants - observable, thresholded, owned - across task types:

- Performance: "if p95 exceeds the budget under the projected 2x growth (measured on the existing dashboard), the chosen index strategy is wrong and the query moves to a materialized view."
- Design: "if more than one in ten support contacts mention the conflict banner, the last-write-wins disclosure fails; the fix is a real merge prompt, and the review date owns the check."
- Security: "if the rate-limit exception ever widens beyond the staging allowlist, the exception is revoked; the tripwire is the config diff alert."
- Data: "if the denormalized counter drifts from the source of truth by more than 0.1% in the nightly reconciliation, the event-listener design is wrong."
- Process: "if a third task in a quarter starts with 'rediscover why we did X', the decision record location is wrong, and the record moves into the repo."
- Routing: "if two more vague requests route to the wrong primary skill, the eval set gains the cases and the routing table gets the missing row."
- Release: "if the alert fires twice for one incident, the threshold is wrong; the review owns retuning it."
- Investigation: "if the diagnosis fails to reproduce on the reporter's environment, the hypothesis set reopens; the reproduction script stays in the repo until then."

Note the pattern: each condition names where the observation lives, what number or event ends the argument, and who owns the check. A changes-if without an observation location is a hope with punctuation.

<a id="9-6-fraud-patterns"></a>

<a id="gate7-subtlest"></a>

### 9.6 The subtlest false pass: the reflection that reflects the session, not the task

A Gate 7 report can be complete - decision recorded, changes-if stated, checklist updated, follow-ups owned - and still be a false pass, because it reflects the session's experience ("what I did, what I felt, what I would do differently") instead of the task's content ("what was decided, what would change it, what the system should now contain"). Session-reflection reads like a diary entry with boxes; it passes every line and teaches nothing.

The mechanics:

- The decision recorded is the session's flow ("we decided to try the flag approach first") rather than the task's decision ("periodic save over client-only, because AC-1 requires survival beyond the device"). The first is chronology; the second is transferable knowledge.
- The changes-if conditions describe effort ("if this turns out to be too slow to maintain") rather than observables; a future session cannot check a feeling.
- The checklist update captures the lesson the session found most narratable, not the one the evidence most supports: the write-up is about the interesting bug, while the silent gap the audit would care about - an unowned unverified row - goes unmentioned.
- The follow-ups own feelings ("revisit the approach if it feels fragile") instead of artifacts ("re-run the p95 readout on 12-15").

The antidote is the transfer test, applied per line: **"if a stranger ran the next task in this area, would this line change what they do?"** Decision lines transfer when they carry the choice and its reason; changes-if lines transfer when they carry an observable and a threshold; checklist lines transfer when they contain a named example from this task; follow-up lines transfer when a stranger could execute them without this conversation. Lines that fail the transfer test are diary entries, and the honest mark is fail with the transferable version written in place of the diary line.

Audits detect the pattern by pronoun density - reflections full of "we" and "I" and short on artifacts - and by the follow-up executability test: a stranger reads each follow-up and says whether they could start it tomorrow.

### 9.7 Gate 7 fraud patterns

- **The vanished reflection.** The task ends at "it works", the session closes, nothing is written. The most common fraud in the pack, and the most expensive, because it converts every lesson back into tribal memory. Detection: absence - audits look for tasks with no reflection artifact.
- **The feel-good changes-if.** Conditions that could never fire ("if it turns out badly") or that restate the decision. Detection: the observation-location test from 9.5.
- **The checklist edit that edits nothing.** Wording polish recorded as a gap fix. Detection: ask what failure the new text would have caught that the old text did not; if no answer, the edit is cosmetic and the gap is still open.
- **The follow-up graveyard.** Follow-ups without owners or dates, accumulating across tasks. Detection: audits sample old reflections and check the follow-ups' fate; a graveyard is a pattern, not an accident.
- **Reflection as blame ritual.** The record names a person's mistake instead of a condition and a correction ("the intern broke it"). Detection: honest reflections contain conditions, mechanisms, and process changes; blame contains only nouns for people.
- **The premature close.** Reflection written before the last evidence settled (the AC-4 row was still unverified when the reflection "closed" the task). Detection: the reflection must postdate the final gate verdicts, and it must reference them.

<a id="9-7-interlocks"></a>

### 9.8 Interlocks with the other gates

- **Gate 7 opens the next Gate 1.** The recorded decision and its evidence are the first artifacts the next related task reads; a strong reflection is a definition shortcut, a weak one is a trap.
- **Gate 4 and Gate 5 disclosures become follow-ups.** Every unverified row and owned exception either closes before the review or reappears at Gate 6/7 with its owner; disclosures that produce no follow-ups were probably not real disclosures.
- **Gate 6's review is Gate 7's scheduled replay.** The changes-if conditions are checked there, and their outcomes feed the next round of checklist updates.
- **Gate audits (section 10) sample reflections** for the vanished form and the graveyard form, because both are invisible in day-to-day flow and obvious in aggregate.
- **The skill system feeds on Gate 7.** The [templates volume's](../templates/skill-templates-and-evaluation.md) maintenance cadence assumes skills learn from tasks; the learning is delivered by this gate, and the cadence only audits the delivery.
<a id="10-gate-audits-sampling-and-calibration"></a>

<a id="b7-comp"></a>

### 9.9 Gate 7 in ten minutes

The full reflection is the standard; the ten-minute version is the floor for ordinary tasks, and its discipline is the timer, not the content. Three sentences, each doing one line's work:

```text
Reflection (10 min) - draft-autosave follow-up fix (web#494)
Decision: client-side filter for the recent-drafts chip; the drafts
  index already exists and the endpoint was duplication. Evidence:
  PR #494 description; Gate 4 table attached.
Changes-if: chip crowding complaints in toolbar telemetry (event:
  chip_overflow) -> revisit pinning; PM owns the readout 2027-01.
Checklist update: none - gap class (state hidden on fetch error)
  already covered by Gate 3 item 3; no new lesson. Follow-ups: none.
```

When to expand beyond the timer: any no-waiver gate produced a fail during the task; any disclosure stayed open at task end; the task changed type mid-flight (debug became design); or the session is a handoff (CW-04 takes over entirely). In all four, the ten-minute floor is insufficient by definition, and the honest move is the full report - the timer is a floor for the ordinary, not a cap for the important.

The fraud form of compression here is the three sentences that name no artifacts ("went well, decided the chip approach, will watch telemetry") - the vanished reflection wearing brevity. The transfer test from 9.6 still applies at this size: a stranger reads the three sentences and either knows what to do next or does not.

## 10. Gate audits: sampling and calibration

<a id="10-1-why-audit-your-own-gates"></a>

### 10.1 Why audit your own gates

A gate report is a claim about evidence, and claims drift under pressure the way code drifts under features. Nobody decides to start marking lines dishonestly; it happens one convenient N-A at a time, one pointerless pass at a time, one summary that quietly upgrades a "not verified" row at a time. The audit exists because the drift is invisible from inside the session that is drifting: each individual report reads plausibly, and only a sample across reports - re-walked with distrust - reveals the pattern.

Auditing your own gates has a second, less obvious effect: it calibrates the auditor. An agent (or a team) that audits five reports a month learns where its own false passes come from - usually a handful of recurring situations - and starts recognizing them live, mid-session, before the mark is written. The audit is not just quality control on the past; it is training for the next report.

The cadence that works: monthly, five reports, ninety minutes, no more. The audit that takes a day will be skipped by the second month; the audit that takes ninety minutes gets done, and twelve honest audits a year beat one heroic one.

<a id="10-2-the-sampling-protocol"></a>

### 10.2 The sampling protocol

Sample five gate reports per month under these rules, which exist to keep the sample honest rather than comfortable:

1. **Draw blindly.** Pick the five most recent *completed* tasks before looking at any of them. Do not hand-pick "interesting" ones; the interesting reports are the ones that were already polished, and a sample of polished reports measures nothing.
2. **Include at least one NO-skill or compressed-pass task.** The full feature flow gets audited anyway; the small tasks are where compressed passes quietly rot into skipped passes, and the sample must look there.
3. **Include at least one gate report produced by another session or operator, if any exist.** Cross-operator sampling is where "my reading of pass" meets someone else's, and that collision is the calibration.
4. **For each sampled report, re-walk one pass line and one N-A line.** Not all lines - one of each, chosen blind (highest line number containing each mark). The re-walk is the audit's core.
5. **Check the disclosures first, every time.** Unverified rows at the top, waivers formatted, exceptions owned. Disclosure drift is the fastest-moving drift.

The re-walk procedure for a single line: find the pointer, open the artifact, judge provenance (does it name the run?), relevance (does it settle *this* line?), and weight (is the tier what the mark claims?). Then ask the counterfactual: if this artifact did not exist, would the mark have been written anyway? A yes on the counterfactual means the mark was habit, not evidence - which is the audit's most important finding, because habit is what scales.

<a id="10-3-the-audit-replay-drill"></a>

### 10.3 The audit replay drill

Run the re-walk as a scripted drill so it cannot soften into skimming. The script below is the ninety-minute audit; each step produces a written line in the audit note.

```text
AUDIT DRILL (monthly, 5 reports, ~90 min)

SETUP (10 min)
- List completed tasks, newest first, no filtering. Take the first 5.
- Note which are compressed passes / NO-skill tasks (rule 2 of 10.2).

PER REPORT (~15 min each)
1. Disclosures: unverified rows present and on top? waivers formatted?
   exceptions owned with date?        -> audit note line
2. Re-walk one [x] pass line:
   - pointer exists and opens         -> y/n
   - provenance named (run/build/env) -> y/n
   - relevance (settles THIS line)    -> y/n
   - tier claimed vs tier earned      -> match/mismatch
   - counterfactual: mark written
     without the artifact?            -> y/n
3. Re-walk one [-] N-A line:
   - absent subject named precisely?  -> y/n
   - absence is task's, not effort's? -> y/n
   - redirected risk accounted for?   -> y/n
4. Composite lines: all subjects settled or verdict split honestly? y/n
5. Verdict sentence vs lines: contradiction? -> y/n

SCORE (10 min)
- evidence replay rate: re-walked passes whose pointer held, /5
- N-A legitimacy rate: legitimate N-As sampled, /5
- disclosure completeness: reports with complete top block, /5
- habit findings: counterfactual yes-count (target: 0)

CLOSE (10 min)
- Pick the single worst finding. Convert it into one manual, checklist,
  or skill change (Gate 7 style: cite the audited tasks).
- Schedule next audit. Note the date in the same place as the last one.
```

The drill's output is not a grade; it is one improvement and a rate trend. If the replay rate is 5/5 for three consecutive months, shrink the drill to three reports and spend the recovered time on the N-A sample - the honest-reports regime is exactly where N-A drift hides.

<a id="10-4-calibration-pairing-operators"></a>

### 10.4 Calibration: pairing two operators on the same report

Rates and drills catch drift against a standard; calibration catches drift against other people's standards. Once a quarter, two operators (or two independent agent sessions) audit the same report separately, then compare:

- **Mark disagreements** - one marked pass, the other fail or N-A. Each writes the reasoning first, then reads the other's. Most disagreements are not honesty failures but tier disagreements: one accepted E3 evidence where the other demanded E4. That conversation, made explicit, is the calibration.
- **Verdict-word disagreements** - "server must still enforce" used where the other said "not verified". This usually means the owed server check was named by one and forgotten by the other; the report format already contains the fix, the comparison just exposes whose discipline slipped.
- **Depth disagreements** - one demanded a device test, the other accepted an emulator with reasons. Proportionality is a judgment, and pairing is where the team's judgment becomes visible enough to converge.

Track a simple disagreement rate: disagreements found over lines compared. A rate that rises over quarters is not a problem in itself - it may mean the samples are getting harder - but a rate that rises while each operator's self-assessment stays "fine" is the classic calibration failure: two standards, drifting apart politely.

For a solo operator (or a single-agent team), the pairing substitute is temporal: re-audit one of your own reports from three months ago. Your standard has moved; the old report shows you by how much.

<a id="10-5-audit-scoring"></a>

### 10.5 Audit scoring

Score each month's audit with three rates and one count, and track the trend rather than the absolute numbers:

| Metric | Question | Healthy trend |
| --- | --- | --- |
| Evidence replay rate | Do sampled pass lines' pointers hold up when walked? | 5/5 sustained; a drop is investigated line by line |
| N-A legitimacy rate | Do sampled N-As name the absent subject and the task-property argument? | 5/5 sustained; convenience N-As cluster in compressed passes |
| Disclosure completeness | Do reports lead with unverified rows, formatted waivers, owned exceptions? | 5/5 sustained; missing disclosures correlate with inflated verdicts |
| Counterfactual count | How many marks would have been written without the artifact? | Zero, with each occurrence converted into a habit fix |

Two scoring rules keep the scores honest. First, score the sample, not the summary: the numbers come from lines actually re-walked, not from impressions of the reports. Second, never average across months to hide a bad one - a 3/5 month is the most informative month of the quarter, and smoothing it away throws away the finding.

<a id="10-6-what-audits-commonly-find"></a>

### 10.6 What audits commonly find

Across audits of this pack's style of work, the same findings recur. Knowing the catalogue is itself calibration - it tells the operator where to look hardest at their own reports:

- **The pointerless pass.** Mark says pass; the pointer names a command that was never run or an artifact that was never saved. Most common in compressed passes on small tasks, where "small" quietly became "nothing needed".
- **The stale pointer.** The artifact exists but belongs to an earlier build or a different branch. The work was done, then continued; the pointer did not follow.
- **The convenient N-A.** Accessibility or device lines N-A'd on changes where the subject existed but the session was out of time. Clustered at end-of-week tasks.
- **The buried exception.** Security or review exceptions in a footnote instead of the top block. Often the work was honest; the format was not.
- **The summary upgrade.** Lines and table say "not verified"; the closing paragraph says "working well". The prose drift is usually unintentional and is caught by the verdict-vs-lines check in the drill.
- **The orphan follow-up.** Reflection follow-ups with owners and dates that nobody ever saw, because they live in a reflection nobody reopens. The fix is structural: follow-ups go where the team's attention already cycles.
- **The rehearsed-but-never-run rollback.** Gate 6's most common honest-looking fail: the drill was "planned" and the report says tested.
- **The eternally-open unknown.** A Gate 1 unknown still listed as unknown at Gate 4, unanswered and unowned - the definition was never finished, only abandoned.

<a id="10-7-feeding-results-back"></a>

### 10.7 Feeding results back

An audit that changes nothing is a ritual. Every audit closes by converting its worst finding into one structural change, in the Gate 7 style: cite the audited tasks, make one change, name the owner and the check.

- **Change the manual or checklist** when the finding is a wording gap: an item that could be marked without evidence because its text under-specified the pointer. The change cites the audit.
- **Change the templates** when the finding is a format gap: a report shape that let the exception block slide to the bottom. Fix the template, and the drift loses its shelter.
- **Change the skill or eval set** when the finding is a routing or depth gap: tasks of one type systematically under-verified. The [routing cases file](../examples/routing-decision-cases.md) gains a case; the next audit checks whether the case holds.
- **Change the drill itself** when the finding is audit-blind: the drill kept passing reports that all shared a flaw the drill's steps never touch (it re-walks passes but never sampled N-A lines - so add the N-A sample, as this manual now has).

The audit's own reflection is a Gate 7 on the audit: what would change how we audit? If the rates stay perfect for a quarter, the drill is either genuinely embedded or no longer touching the risky work - and distinguishing those two is the next drill's first question.

<a id="11-cross-gate-quick-reference"></a>

## 11. Cross-gate quick reference

The one-screen version of the manual, for the moment a gate is about to be operated and the details are one scroll too far.

<a id="11-1-the-gates-at-a-glance"></a>

### 11.1 The gates at a glance

| Gate | Question | Cheapest honest evidence | Signature fraud | No waivers |
| --- | --- | --- | --- | --- |
| 1 Definition | What problem, for whom, done-how? | The definition block, timestamped before work | Definition written from the diff | no |
| 2 Design | Chosen against real alternatives? | Decision record: options, trade-offs, changes-if, review date | Option theater (a second option built to lose) | no |
| 3 Implementation | Is the diff the task, only the task? | Hunk map + linter run + state walkthrough on the actual diff | The helpful refactor smuggled into the fix | no |
| 4 Verification | Does it work where the user lives? | Verification table: verdicts, pointers, tiers, residuals | Green-line harvest; prose upgrading "not verified" | **yes** |
| 5 Security | What can it be made to do? | Report with surface, bypass test, exceptions on top | UI-half verified, server half written as "verified" | **yes** |
| 6 Release | Decision, with failure rehearsed? | GO record postdating evidence; alert drill; rollback drill | GO by momentum; dashboard decoration | no |
| 7 Reflection | Will the next session start smarter? | Reflection note: record pointer, changes-if, checklist delta, owned follow-ups | The vanished reflection | **yes** |

<a id="11-2-the-tier-reminders"></a>

### 11.2 Tier reminders for marks

- Passes live at E4 or E5 (repeatable measurement, direct observation). E3 passes only lines about artifacts themselves: a diff, a record, a listed surface.
- E1 and E2 (assertion, borrowed evidence) appear only inside "not verified" rows, as context and as the cheapest-method argument.
- The three verdicts are fixed words: verified, not verified, server must still enforce. No synonyms, no upgrades in prose.
- Negative evidence (grep found nothing, boundary held) is recorded like any artifact, with the command that produced it.

<a id="11-3-the-na-posture-per-gate"></a>

### 11.3 The N-A posture per gate, compressed

- Gates 1, 3, 5: N-A almost never; most "N-A" lines are satisfied-by-one-line (name the absence, cite the contract, redirect the risk).
- Gate 2: N-A only for evidence-dictated changes where no design act exists; the dictation is the evidence.
- Gate 4: N-A per line with the surface named; device and a11y lines fail rather than N-A whenever the subject exists.
- Gate 6: N-A narrow and argued; "additive" alone is not an argument for skipping rollback.
- Gate 7: "no gap found" is a satisfied line, not an N-A; the empty follow-up set needs its one-line argument.

<a id="11-4-the-two-questions-that-stop-most-fraud"></a>

### 11.4 The two questions that stop most fraud

Before writing any mark, two questions, in order:

1. **"Does the subject exist in this task?"** If yes, the line cannot be N-A; it is pass or fail.
2. **"Would I have written this mark if the artifact did not exist?"** If yes, the mark is habit; go produce the artifact or write the fail.

The whole manual compresses to these two questions operated consistently. Everything else - formats, drills, scores - exists to keep them cheap enough to ask every time.

<a id="12-frequently-asked-gate-questions"></a>

## 12. Frequently asked gate questions

**Q1. The task is a two-line fix. Do I really run seven gates?**
Run the gates that have subjects, compressed. Definition: three sentences. Implementation: read the diff, run the linter. Verification: the targeted check plus the run. Security: one look at the input path (two-line fixes touch input paths more often than their size suggests). Release: usually N-A to a lower environment or answered by the deploy checklist. Reflection: three sentences. The honesty is compressed, not skipped - and "N-A because small" is the exact fraud section 2.3 names.

**Q2. Who is the audience of a gate report - the reviewer or the future session?**
Both, and the report should be written so either can use it without you. The reviewer checks the present; the future session (CW-04's handoff, or your own reflection at Gate 7) checks the trail. Reports written only for the reviewer omit where artifacts live; reports written only for the trail omit the verdict. The six-part shape in 2.4 serves both by default.

**Q3. Can a gate pass with unverified rows?**
Yes - that is what disclosures are for. A Gate 4 pass with a named, owned "not verified" row is honest; the verdict sentence must say so ("passes with one disclosed unverified row"). What cannot happen is a pass with hidden unverified rows, or a release that inherits them without an owner. The gate's product is the truth about coverage, not full coverage.

**Q4. What if the evidence existed but I cannot find it anymore?**
The claim is not verified until the artifact is findable; "it existed" is E1. Re-produce it if cheap (most commands rerun in minutes), or mark fail with the honest note ("evidence produced in session, lost in context switch; rerun owed"). The recurring loss is itself a finding for Gate 7: the working note's verbatim layer exists to prevent exactly this.

**Q5. Another session's report passes a line my session re-walked and failed. What now?**
Re-verify first: environments and builds differ, and both reports may be right for their own builds. If the builds match, the disagreement is a tier or relevance dispute - walk the pointer together (or write both readings into the audit note). If the old report's evidence no longer holds, the old gate's verdict is stale, and updating it is a legitimate, recorded gate re-run - not gate-shopping, which is running gates until one agrees with you.

**Q6. When is re-running a gate legitimate versus gate-shopping?**
Legitimate: the subject changed (new diff, new environment, new evidence), or the first run found a real fail that was then fixed. Shopping: the subject did not change and the result was disliked. The test is what happened between runs; if the answer is "nothing", the re-run is fraud and the first result stands.

**Q7. The design is dictated by the platform (an API exists; we call it). Does Gate 2 apply?**
Compressed, not skipped. The options line is marked "dictated" with the dictating evidence. The failure-modes and security lines still have subjects - calling an API is a trust boundary, and platform changes are a dependency risk. Two lines of design honesty is the whole obligation here, but they are real lines.

**Q8. How much security evidence is enough for a change with no user input?**
The surface line names the absence; the secrets line still runs (secrets reach logs and fixtures of any change); the third-party line runs if dependencies changed; the rest are per-line honest N-A or compressed one-liners. Gate 5 is per-line proportional, never per-gate skippable.

**Q9. My Gate 4 table has a row that cannot be settled this week (staging-only path). Fail forever?**
No - fail now, with the cheapest settling method and the owner, and let the row become a release condition or an accepted risk at Gate 6. The verdicts describe the present, not the future; the follow-ups own the future. What is forbidden is converting the row to pass on the strength of the plan.

**Q10. The requester is in a hurry and wants the gate reports skipped. What is the honest minimal set?**
The no-waiver gates cannot be skipped: some verification evidence (even one honest run), the security look on any input path, and the reflection. Everything else can compress. Put the compression in the report itself ("compressed pass, reasons: deadline, owner agreed, date") - a compressed pass recorded is a decision; a skipped pass hidden is a fraud.

**Q11. Do gates apply to non-code work - docs, plans, decisions?**
The gates with subjects do. A decision memo runs Gates 1 (definition of the question), 2 (options and trade-offs), and 7 (record and changes-if); Gate 4 becomes "does the evidence in the memo hold", which is the audit question on prose. Documentation with factual claims is verified the way any claim is: provenance, relevance, weight.

**Q12. How do the gates relate to the non-negotiables catalog?**
The catalog is the rules; the gates are where the rules' evidence is collected at task scale. The mapping table in the [catalog](../rules/agent-non-negotiables-catalog.md) states which rules feed which gate, and the practical consequence is the one this manual repeats: a session that follows the rules arrives at the gates with its evidence already produced. The gates do not create honesty; they audit it.

---

End of manual. The gates are seven questions asked honestly, with artifacts where the answers live. Everything else in this file is scaffolding to make that cheap enough to actually do.
<a id="13-gates-under-special-conditions"></a>

## 13. Gates under special conditions

The preceding sections describe gates in their natural habitat: one session, cooperative requester, staging available, evidence producible. Real work happens in worse conditions, and the honest response to every one of them is the same shape - compress, label, own - applied to a specific obstacle. This section names the eight that occur most often, and what the gate report looks like in each.

<a id="13-1-no-staging-environment"></a>

### 13.1 No staging environment

The change must ship, but nothing production-shaped exists to verify against. The honest sequence: verify at the strongest available tier, label the gap, convert it into a release condition. Gate 4's rows say "verified locally against a dockerized stack with real services; production-shaped behavior not verified - cheapest settling method: canary at 1% with the alert on save-failure rate." Gate 6 then carries that row as an explicit condition of the GO: the canary *is* the verification, watched by a named person for a named window. What is fraudulent: "verified" plain, with the local-only detail omitted; and "cannot verify, shipping anyway" with neither label nor watcher - the second is the more common form, and it is just the first with the paperwork removed.

<a id="13-2-no-device-or-browser-access"></a>

### 13.2 No device or browser access

Touch and lifecycle changes without the hardware they target. Gate 4 marks the device row fail ("no iPhone in this session; emulator shows the flow but cannot reproduce tab-backgrounding; cheapest: one device hour, owner named"). Gate 6 treats it as a release condition, a flag, or a cohort limit - the 10% rollout of the autosave example exists partly for this reason. The fraud form is the emulator result wearing the device row's mark, or the row marked N-A "hardware unavailable" - availability is an evidence problem, not a subject absence, and section 2.3 already names that move.

<a id="13-3-requester-unavailable"></a>

### 13.3 Requester unavailable

The definition needs a decision nobody can answer. Gate 1 marks the blocked line fail and records the cheapest unblocking method ("two options need a product call: sync vs conflict banner; 15 minutes with PM, or default to banner and let review revisit"). Work proceeds on the non-blocked lines; the blocked line is carried into every downstream gate's disclosure block, because Gates 2 and 4 inherit a definition they did not fully receive. The fraud form is the agent deciding silently and writing the decision into the definition as if the requester had said it - a Gate 1 forgery, detectable in audits by decisions with no source.

<a id="13-4-multi-session-tasks"></a>

### 13.4 Tasks that cross sessions

When the context window ends mid-task, the gates travel in the working note, not in anyone's memory. The [handoff workflow](../workflows/context-and-session-management.md) (CW-04) defines the note; the gate-relevant additions: each gate already passed is listed with its date and its report location, unverified rows are listed verbatim (they are the next session's first work), and the definition is copied, not paraphrased - paraphrase is where definitions drift, and section 5.5's record-movement fraud usually enters through a handoff paraphrase. The next session re-walks the last gate's evidence pointers before continuing; stale pointers found at handoff are the cheapest fails in the whole system, caught before they became evidence for anything.

<a id="13-5-investigation-tasks"></a>

### 13.5 Investigation and debugging tasks

The deliverable is a diagnosis, so the gates compress around it. Gate 1 defines the diagnosis's acceptance criteria ("reproducible command, named commit, named mechanism"). Gate 4 becomes reproduction evidence: the diagnosis is verified when the failure follows its predicted pattern (the M-BISECT chain, the M-CURL reproduction). Gate 5 still applies - investigations touch logs and data, and a query during investigation has leaked more data than some features. The fraud form specific to this task type: the diagnosis that survives on its best-looking hypothesis, with the contradicting evidence unmentioned; the honest report lists the hypotheses rejected and why, which is exactly the negative-evidence recording the [evidence file](../references/evidence-and-verification-methods.md) demands.

<a id="13-6-review-tasks"></a>

### 13.6 Review tasks

The deliverable is findings, so Gate 4 verifies the findings, not a product: each BLOCK finding is reproduced or demonstrated before it is written (a finding a reviewer cannot demonstrate is a NOTE wearing armor), and the report's severity calls cite the catalog's severities rather than the reviewer's mood. Gate 7's checklist-update line is unusually rich here - a review that found nothing worth changing in the checklists either reviewed nothing or found a gap in its own completeness; one of the two is true. The fraud form: severity inflation for emphasis, and the review that "passes" by containing no findings - which is a claim that needs the same evidence any claim needs.

<a id="13-7-hotfix-flow"></a>

### 13.7 Hotfix under incident pressure

The gates do not pause during incidents; they compress to minutes and their evidence becomes the incident record. Gate 1 is the incident statement. Gate 3 is the minimal diff with its rationale. Gate 4 is the reproduction of the fix working (even one honest run). Gate 5's look happens immediately after the incident ends - hotfixes are the densest source of introduced security debt, because pressure and security review trade off exactly when nobody is watching. Gate 6's GO is the incident commander's call, recorded with time. Gate 7 is the post-incident review, which is both reflection and audit of the compressed gates: the review re-walks the hotfix's gate trail, and every "compressed for time" row either gained its evidence or became a follow-up with an owner.

<a id="13-8-solo-operator"></a>

### 13.8 The solo operator

When no second person exists, the gates' social functions (review, countersign, calibration) need substitutes, recorded rather than implied. The requester unavailable becomes asynchronous definition confirmation with a default decision carried as disclosure. Review becomes a structured self-review pass with fresh eyes tactics (re-read after a break, or the diff inverted - read tests first). Gate 6's countersign becomes a written GO with conditions, dated, that the operator could defend to the team after the fact. Calibration (section 10.4) becomes the temporal version: re-audit your own three-month-old report. The fraud form solo work invites is not dishonesty but loneliness drift - standards nobody else ever compares against - and its substitute is the archived report trail, which is why solo operators benefit most from the audit drill.

<a id="14-one-task-two-reports"></a>

## 14. One task, two reports

To make the difference between an operated gate and a decorated one concrete, the same small task is shown twice. The task: "the export button on the reports page produces an empty file for date ranges over 90 days." Both reports describe a session that made a similar fix. The first report is decorated; the second is operated. Every line difference is one this manual has already named - this section is where the names meet an example.

<a id="14-1-the-decorated-report"></a>

### 14.1 The decorated report

```text
GATE REPORT - Export fix (reports-web#310)

Gate 1: Done. Problem: export broken for long ranges. User: report
  users. Outcome: exports work. Scope: export. AC: export works.
  Risks: none. Slice: fix.
Gate 2: Considered client-side and server-side approaches; chose the
  best approach for maintainability and scalability.
Gate 3: Code follows existing patterns; all states handled; input
  validated; no secrets introduced.
Gate 4: All tests pass (green). Manually verified. Looks good.
Gate 5: No security concerns (internal export).
Gate 6: Deploying tomorrow; monitoring in place; can roll back.
Gate 7: Completed.

VERDICT: All gates passed. Ready for release.
```

What this report actually contains: eight gates of assertion with zero artifacts. Each line fails the counterfactual question - every mark would have been written without any evidence, because no evidence is anywhere named. The specific deformities, by name: the definition that reads the ticket back (Gate 1), option theater with no named loser (Gate 2), "all states handled" with no state named (Gate 3), the green-line harvest with no counts or command and a manual check that names no flow (Gate 4), "no security concerns" on a feature that streams user data to a file download - the surface was never listed (Gate 5), a rollback promised, never rehearsed (Gate 6), and a reflection marked "Completed", which is a status, not a reflection (Gate 7). The verdict sentence is the summary upgrade in full: nothing in the lines supports it.

Note also what is missing structurally: no build hash, no environment, no dates, no owners. The report cannot be audited even by its author - which is the point of the style, whether the author intended it or not.

<a id="14-2-the-operated-report"></a>

### 14.2 The operated report

```text
GATE REPORT - Export fix (reports-web#310)
Session/date: 2026-12-07, single session; environment: local dev
  (Node 22, Postgres 16 via docker), staging build b77e214

GATE 1 (compressed - small fix)
Problem: exports with start/end spanning >90 days produce an empty
  file; cause unknown at definition time. Cost: 6 tickets in Nov.
User: analyst on the reports page, month-end close.
Outcome: a 120-day range export downloads with all rows, within 30s.
Scope: server export query + streaming writer; non-goals: UI, formats,
  auth. AC-1: 120-day range returns full row set. AC-2: rows complete
  (no truncation at 90-day boundary). Risks: query cost on long
  ranges (unknowns: streaming writer's chunking). Slice: repro first.

GATE 2
Dictated in large part by diagnosis (date-cursor bug in the streaming
writer, see Gate 4 row 0): fix is in the existing structure.
Options considered within the fix: (A) windowed query by month chunks
- rejected: changes semantics at boundaries, needs migration of
downstream expectations; (B) correct the cursor comparison - chosen:
one-line cause, smallest change, no semantic shift. Trade-off: B
leaves the writer's memory profile unchanged (fine at current max
ranges; changes-if: ranges >1yr become routine -> revisit A).
Record: PR #310 description, dated 2026-12-07. Review date: 2027-03.

GATE 3
Diff +9/-3, 2 files, hunk map in PR: cursor comparison (the fix) +
regression test + one error-message clarity fix surfaced by the test
(was: silent empty file; now: explicit range error). States: loading
unchanged, empty now impossible for valid ranges (was the bug), error
state improved (message cites the range). No new input paths; no
secrets/debug/dead code (gitleaks clean; no logs added). Conventions:
lint + format clean. No breakage: suite before 311/2/0 (pre-existing
flake, issue #88), after 313/2/0.

GATE 4
Row 0 - diagnosis: M-BOUND reproduction on local: 90-day range empty,
89-day range full; writer's date-cursor comparison exclusive at the
wrong boundary; EXPLAIN not needed (no query change). Verified, E4.
AC-1: M-RUN staging b77e214: 120-day export downloads 41,208 rows,
28.4s. Screenshot + log excerpt in PR. Verified, E4.
AC-2: boundary walk: 89/90/91/120/365-day ranges all complete;
row counts cross-checked against SQL count on staging. Verified, E4.
Failure path: invalid range now returns explicit 422 with the range
named (was: silent empty file). Exercised via curl. Verified, E4.
Logs/console: clean on staging run; two pre-existing warnings
(issue #77). Verified, E4.
A11y: [-] no rendered surface changed (download only).
Perf: 28.4s for 41k rows on staging; p95 requirement is 30s (AC);
margin thin - changes-if fires at ~60k rows. Measured, E4.
Device/browser: exercised in Chrome 131 and Firefox ESR download flow.
Verified, E5 (staging).

DISCLOSURES: 28.4s is within budget but near it; flagged to Gate 6.
No waived rules. No accepted exceptions.

GATE 5
Surface: export endpoint (input: range params - now validated by the
fix's own 422 path), output: CSV to authenticated user's download;
no new deps, no scripts. Secrets: none (scan clean). Server-side
enforcement: unchanged, authz verified by curl without session -> 401
(excerpt in PR). Privacy: [-] no new data collected; export already
authenticated to owner. Report: this section, appended to PR.

GATE 6
Scope/AC confirmed against diff: AC-1, AC-2 shipped; no additions.
Monitoring: save... (n/a) - export-failure alert exists; synthetic
error fired on staging, alert received 16:12 (excerpt).
Rollback: not drilled this task - fix is a comparison correction,
forward-fix path trivial; redeploy of prior build rehearsed during
last release (2026-11-20 drill, 4m). Recorded as satisfied-by-prior
drill + trivial-forward-fix, with the reasoning stated here.
Comms: release note in #product-updates draft; support-2 notified of
the 90-day bug's fix. GO: PM A. Rivera, 2026-12-08 09:30, conditions:
none outstanding. Post-release check: 2026-12-15, export-failure
alert volume + ticket count.

GATE 7
Decision + evidence: PR #310 description "Decision" section; Gate 4
table attached. Changes-if: routine exports >1yr -> month-chunk
option A; alert on export duration p95 > 45s owns the observation.
Checklist update: none - the Gate 4 boundary example list already
contained the 90/91-day boundary class; miss was execution, not
checklist. Follow-ups: none. Reflection recorded in CW-08 note.

VERDICT: gates 1-7 pass at stated tiers; one thin-margin perf note
disclosed at Gate 6; nothing unverified at release.
```

<a id="14-3-what-the-contrast-teaches"></a>

### 14.3 What the contrast teaches

- **Same work, different paper.** The operated session did not take much longer than the decorated one - most evidence was produced by the work itself (the reproduction, the boundary walk, the curl checks). The difference is that the operated session wrote things down as they happened, which is the [working-note discipline](../workflows/context-and-session-management.md), and the decorated session tried to reconstruct plausibility at the end.
- **The decorated report's most expensive line is Gate 4's.** "Manually verified. Looks good" is exactly the sentence that precedes the incident where the export fails for 91-day ranges in production but not in anyone's local repro - because the boundary walk that would have caught it is the line the decoration replaced.
- **The operated report contains its own future.** The thin perf margin and the changes-if condition mean the next session inherits an observation to check, not a mystery to rediscover. The decorated report contains nothing a future session can use, which guarantees the rediscovery.
- **N-A lines appear in both philosophies, but differently.** The operated report N-A's a11y and privacy with the absence named; the decorated one would have marked them pass or left them blank. The absence, named, is evidence; the silence is nothing.
- **The verdict sentences are the tell.** "All gates passed. Ready for release" against "gates pass at stated tiers; one thin-margin note disclosed". Honesty lives in the qualifiers - a report that cannot name the tiers of its own claims has not looked at them.

Use the contrast as a calibration exercise: hand both reports to two operators and ask which lines they would re-walk first, and why. The disagreement patterns that come back are section 10.4's calibration material, generated from a case everyone can check against this manual line by line.
<a id="15-copyable-report-skeletons"></a>

## 15. Copyable report skeletons

The final section collects one compact skeleton per gate, ready to copy into a task and fill. Each is the six-part shape from 2.4 collapsed to the gate's own lines; the filled examples in sections 3 to 9 show them populated, and section 14 shows what happens when they are ignored. Line counts in these skeletons are minimal on purpose: a skeleton that takes an hour to fill will not survive contact with a real deadline.

<a id="15-1-skeletons-for-gates-1-and-2"></a>

### 15.1 Gates 1 and 2

```text
GATE 1 - Definition
Task/session/date:
Problem (1-2 sentences, causal, with cost):
User + context (role, surface, trigger):
Outcome (observable; measurement method named):
Scope / non-goals:
ACs (numbered, one-to-one with future Gate 4 rows):
Risks / unknowns / dependencies (distinguish all three):
First testable slice (with its own check):
Marks: 1 [ ] 2 [ ] 3 [ ] 4 [ ] 5 [ ] 6 [ ] 7 [ ]
Disclosures: (none / list)
Verdict: (one sentence)

GATE 2 - Design
Definition cited (Gate 1 date + location):
Options (each with the specific reason it lost):
Trade-offs (accepted costs of the WINNER, in the currency that mattered):
Smallest-sufficient (next-smaller candidate + why insufficient):
Failure modes (trigger / symptom / recovery, one row each):
Security / a11y / perf (one line each; per-dimension N-A allowed):
Record (location, date, changes-if, review date):
Marks: 1 [ ] 2 [ ] 3 [ ] 4 [ ] 5 [ ] 6 [ ]
Disclosures: Verdict:
```

<a id="15-2-skeletons-for-gates-3-and-4"></a>

### 15.2 Gates 3 and 4

```text
GATE 3 - Implementation
Diff stat + hunk map (one line per file: which AC/element it serves):
Conventions (commands run + baseline violations listed):
States (loading/empty/error/edge: each named or per-state N-A):
Input + authz (rule at boundary; server-side check or verdict owed):
Secrets/debug/dead (scan result; sweep result):
No breakage (suite before/after incl. skips; callers check):
Marks: 1 [ ] 2 [ ] 3 [ ] 4 [ ] 5 [ ] 6 [ ]
Disclosures: Verdict:

GATE 4 - Verification (no waivers; three verdicts; no synonyms)
Build/environment (hash, browser/device, dataset):
Rows: criterion | verdict | evidence (method + pointer) | tier | residual
  (one row per AC, per checklist line exercised)
Disclosures at top (unverified + cheapest method; waivers n/a; exceptions)
Verdict: (passes / passes with N disclosed rows / fails pending X)
Next: (row to settle, owner, date)
```

<a id="15-3-skeletons-for-gates-5-and-6"></a>

### 15.3 Gates 5 and 6

```text
GATE 5 - Security (no waivers)
EXCEPTIONS AND UNVERIFIED (top, mandatory order):
Surface (input paths / output sinks / privilege transitions, from the
  FINAL diff):
Sinks + URLs (grep + every hit explained; URL rule):
Secrets (scan on final diff; log samples; fixture policy):
Forms + authz (per-field server rule; per-action decision; bypass test
  or "server must still enforce" + owed check):
Third-party (versions, integrity, need; or inventory-unchanged pointer):
Privacy (inventory, consent, retention; or the zero-argument):
Failure states (per code: message + next step + how exercised):
Marks: 1 [ ] 2 [ ] 3 [ ] 4 [ ] 5 [ ] 6 [ ] 7 [ ] 8 [ ]
Verdict:

GATE 6 - Release
Scope/AC re-read against shipped diff (additions found: name them):
Monitoring (synthetic error fired; alert observed; thresholds + why):
Rollback/recovery (drill env, duration, data safety; or argued path):
Support/comms (draft, channel, owner, first-hour watcher):
GO/NO-GO (decision, decider, time, conditions; postdates evidence):
Post-release review (date, owner, questions):
Marks: 1 [ ] 2 [ ] 3 [ ] 4 [ ] 5 [ ] 6 [ ]
Disclosures: Verdict:
```

<a id="15-4-skeleton-for-gate-7"></a>

### 15.4 Gate 7

```text
GATE 7 - Reflection (no waivers; postdates final verdicts)
Decision + evidence (findable in one step from the task name):
Changes-if (observable + threshold + observation location + owner):
Checklist/skill update (diff + task cited; or no-gap-found + reasons):
Follow-ups (each: what, owner, date; or the empty-set argument):
Marks: 1 [ ] 2 [ ] 3 [ ] 4 [ ]
Disclosures: Verdict:
Transfer test: could a stranger run the next task from this alone?
```

<a id="15-5-using-the-skeletons"></a>

### 15.5 Using the skeletons without letting them become the gate

Two cautions, in the spirit of everything above. First, the skeletons are floors, not ceilings: a complex task pads them with rows; a two-line fix compresses them to three sentences per gate - but the compressed version still names its evidence, because compression of format is legal and compression of honesty is not. Second, the skeletons are not the gate: filling every field with assertions reproduces the decorated report of 14.1 at higher resolution. The marks still ride on artifacts; the skeletons just make sure no artifact can be forgotten for lack of a slot.

If an audit (section 10) finds skeleton lines being filled with prose-shaped assertions, the fix is not a longer skeleton - it is the counterfactual question from 11.4, applied at the moment of marking. The skeletons carry the memory; the two questions carry the honesty.
