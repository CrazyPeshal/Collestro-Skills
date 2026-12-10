# Review Laws

## Table of contents

- [1. Introduction](#1-introduction)
- [2. Law 1: Review catches defects proportional to attention spent](#law-01-attention-proportional)
- [3. Law 2: Small diffs get real review](#law-02-small-diffs-get-real-review)
- [4. Law 3: Design before syntax](#law-03-design-before-syntax)
- [5. Law 4: The author is not the code](#law-04-the-author-is-not-the-code)
- [6. Law 5: Questions beat verdicts](#law-05-questions-beat-verdicts)
- [7. Law 6: The reviewer owns blocking, the author owns the fix](#law-06-blocking-and-fix-ownership)
- [8. Law 7: Style belongs to machines](#law-07-style-belongs-to-machines)
- [9. Law 8: Tests are part of the change](#law-08-tests-are-part-of-the-change)
- [10. Law 9: The hot path deserves the long look](#law-09-hot-path-deserves-the-long-look)
- [11. Law 10: Approval is a contract](#law-10-approval-is-a-contract)
- [12. Law 11: NITs must be labeled or omitted](#law-11-nits-labeled-or-omitted)
- [13. Law 12: Review latency kills momentum](#law-12-review-latency-kills-momentum)
- [14. Law 13: Context is the reviewer's scarcest resource](#law-13-context-is-the-reviewers-scarcest-resource)
- [15. Law 14: Security findings outrank style findings](#law-14-security-findings-outrank-style-findings)
- [16. Law 15: The second reviewer changes the outcome](#law-15-the-second-reviewer-changes-the-outcome)
- [17. Conflicts between laws](#17-conflicts-between-laws)

## 1. Introduction

A review law is a stable principle about how people review changes and how authors and reviewers cooperate. Laws are the layer beneath workflows and checklists: a workflow says what step comes next, a law says why the step matters and what breaks when it is skipped. When a checklist fails in practice, the cause is usually a violated law, not a missing checkbox.

This file is the law layer of the collestro-review skill. It deliberately does not duplicate the other reference files in this knowledge base:

- `examples/design-review-scenarios-part-01..03.md` pair UI states with UX laws such as the Doherty Threshold and the Zeigarnik Effect. Those files cover what the user sees. This file covers how reviewers work, and it does not restate any UX law.
- `rules/review-and-performance-skills.md` holds workflow skill entries (SK-08 and related) with activation rules and quality checks. Those files give the steps. This file gives the principles the steps encode, and it does not restate the workflows.
- `templates/critique-prompt-library.md` is a bank of critique questions keyed to UX laws. This file is principle text, not a question bank; it quotes no prompts.
- `rules/review-rule-catalog.md` turns the laws of this file into sixty numbered rules with severities and verification methods. Use the catalog for the one-line version; use this file to understand or defend the principle.

**Evidence discipline.** Every law carries an honest origin. When a principle has a named, checkable source, the source is named: Fagan's inspection studies, Boehm's cost-of-change work, Weinberg's psychology of programming, Humphrey's quality-process work, Knuth's efficiency note, Sweller's cognitive load theory, and the published industry studies on review size and latency. When a principle is best described as engineering folklore, it is marked as folklore. No law is dressed up with a citation it does not have.

**Shape of each law.** Every law section follows the same template so it can be skimmed, quoted, and audited:

- **Statement.** The law in one or two sentences, written to be quotable in a review thread.
- **Origin and observation.** Where the principle comes from and what it observes, with honest attribution.
- **Why it works.** The mechanism, not just the rule.
- **How to apply.** Concrete moves a reviewer or author can make this week.
- **Good example.** A realistic review artifact that follows the law.
- **Anti-example.** A realistic artifact that violates it, and what the violation costs.
- **Edge cases.** Where the law bends, and what to do there.
- **Common mistakes.** The frequent ways the law is violated while appearing to be followed.
- **Signals.** Observable warnings that the law is being violated.
- **Related laws.** The laws this one leans on or collides with.

The fifteen laws fall into three groups. Craft laws govern where review attention goes. Conduct laws govern how reviewers and authors treat each other and the thread. Contract laws govern what a review commits to and how that commitment stays trustworthy as the team scales.

| Group | Laws | Concern |
| --- | --- | --- |
| Craft | 1, 2, 3, 9, 13 | Where attention goes and where defects actually live. |
| Conduct | 4, 5, 6, 7, 11 | How people behave in the thread so findings survive contact. |
| Contract | 8, 10, 12, 14, 15 | What approval commits to and how the commitment scales. |

| # | Law | One-line version |
| --- | --- | --- |
| 1 | Attention proportional | Defect detection is bounded by the attention actually spent. |
| 2 | Small diffs | Past the size a reviewer can hold, review becomes skimming. |
| 3 | Design before syntax | Boundaries and contracts carry the defects syntax cannot fix. |
| 4 | Author is not the code | Attack the change, never the person; defensiveness hides defects. |
| 5 | Questions beat verdicts | Questions surface constraints; verdicts invite defense. |
| 6 | Blocking and fix ownership | The reviewer decides acceptability; the author decides the repair. |
| 7 | Style to machines | Formatting is zero-sum attention spent on what tools do better. |
| 8 | Tests in the change | An untested change is an unverified claim, not a reviewed one. |
| 9 | Hot path | Frequency multiplies per-call cost; spend the long look there. |
| 10 | Approval is a contract | An approval records what you read and what you would defend. |
| 11 | NITs labeled or omitted | Unlabeled optional comments make every other label less meaningful. |
| 12 | Latency kills momentum | Stale reviews get re-read, conflict, and teach authors to batch. |
| 13 | Context is scarcest | Reviewer working memory is the budget; the description feeds it. |
| 14 | Security outranks style | Exploitability and impact reorder every other priority. |
| 15 | Second reviewer | Independent eyes re-sample defect classes and calibrate severity. |

**How to use this file.**

- Before a review, read the laws that match the change's risk. A schema change pulls in Laws 3, 8, 9, and 14. A contentious refactor pulls in Laws 4, 5, 6, and 11.
- During a review, quote laws instead of inventing policy. "Small diffs get real review" carries more weight than a reviewer's mood.
- In self-review, run your own change against the laws before requesting review. Most blocking comments are predictable from the author's side, which means most of them are avoidable.
- In onboarding, one law per week with a live example from the team's own merged history beats handing over the whole file at once.
- In calibration, when two reviewers disagree, find which law each is standing on. Most disagreements are law collisions, and the closing section lists the standard resolutions.
- In retrospectives, when a defect escapes, trace which law would have caught it. That trace is the most honest review-process metric a team has.

**Vocabulary.** The laws use three severity words, defined precisely in the rule catalog: BLOCK (a defect or standard violation that must be resolved before merge), WARN (a real risk the author should address or accept explicitly), and NOTE (information that requires no action). Reviewers who use these words loosely dissolve the meaning of all three, and authors stop being able to hear them.

A law is not a rule. A rule can be checked by a script, a linter, or a checkbox; a law is a judgment aid for the calls automation cannot make. When a rule and a law appear to conflict, resolve the collision with the protocols in section 17, and record the resolution so the next reviewer inherits it instead of relitigating it.

Read the laws in order the first time; they reference each other. After that, treat the file as a reference: each section stands alone, and the "Related laws" lines are the intended paths between them.

One warning before the laws begin. None of these fifteen principles makes a review good by itself. A reviewer who follows every law and reads nothing still produces nothing. The laws structure attention and conduct; they do not replace them.

**Reading order for a hot review.** When a change is waiting and there is no time for the whole file: read Law 1, then Law 6, then the law named by the change's risk -- Law 14 for anything touching a trust boundary, Law 9 for anything on a hot path, Law 3 for anything that adds a contract. Fifteen minutes of three laws beats an hour of hunting through the file for the one you need.

Collisions are expected. Review is a practice of tension management, not rule application: the closing section of this file resolves the eight collisions that account for most review disputes, and each resolution ends in a protocol the team can adopt verbatim.

**A note on tone.** Several laws are about conduct, and it is worth saying why in one place: detection is a social act. Every mechanism in this file -- labels, questions, coverage notes, second passes -- exists to keep the channel cheap enough that the expensive information, a real defect or an admitted uncertainty, still flows. The day the channel becomes expensive is the day defects start shipping silently, whatever the checklists say.

If you adopt only three things from this file, adopt these: label your severities (Laws 6 and 11), state your coverage (Laws 1 and 10), and answer fast even when the answer is only a plan (Law 12). Most of what teams call review culture is those three habits compounded.

## 2. Law 1: Review catches defects proportional to attention spent

<a id="law-01-attention-proportional"></a>

**Statement.** The number and seriousness of defects a review finds is bounded by the attention actually spent on the change: its size, its difficulty, and the reviewer's working conditions. Reviews are sampling, not scanning, and the sampling rate is attention.

**Origin and observation.** Michael Fagan's inspection research at IBM (1976) showed that structured reading with defined roles and reading rates found substantially more defects than ad hoc reading. Steve McConnell's Code Complete (2004) summarized decades of inspection studies: formal review reliably finds roughly 60 to 75 percent of seeded defects, while casual reading finds far less, and unit testing finds fewer still.

The practical observation behind this law is duller and more universal: the same reviewer, on the same code, finds different defects depending on how much of the change they actually read, at what hour, under what interruption. The defect is not created by the reviewer's mood, but the detection of it is.

**Why it works.**

- Defect detection is a sampling problem. Each pass over the code has a detection probability per defect, and that probability is a function of concentration, not goodwill.
- Attention is the only resource a reviewer spends that cannot be delegated to a tool. Formatting, dependency scanning, and type checking are automatable; "does this boundary handle the negative case" is not.
- Reviewers read fast by default. Unstructured readers skim structure and meaning, so defects that require tracing two functions together are systematically missed.
- Fatigue has a measurable shape. Detection rates fall over long sessions, so a 4,000-line diff reviewed in one sitting gets less attention per line than a 300-line diff.
- Attention compounds across passes. A requirements pass, a design pass, and a logic pass find different defect classes because each pass changes what the reader is looking for.
- Stated intention changes behavior. A reviewer who plans to spend forty minutes on the auth change spends measurably more than one who "has a look".
- The corollary protects the budget: attention spent on formatting or naming trivia is attention unavailable for boundary conditions. Spending is zero-sum within a review.
- Defects cluster where complexity clusters. Directing attention at the highest-complexity hunks raises the yield per minute of reading.
- Tooling raises the floor but not the ceiling. Linters remove the shallow defects, which raises the average severity of what remains and makes human attention even more decisive.
- Detection probability differs by defect class. Typos are caught by nearly any pass; boundary defects need traces; concurrency defects need deliberate modeling, which is the most expensive attention of all.
- Attention is re-allocatable only before it is spent. A reviewer who notices late that a hunk is risky can redirect, but attention already burned on trivia cannot be recalled.
- The law explains rubber-stamping. An approval produced without attention is not a review result; it is a signature on an unaudited claim.

**How to apply.**

1. Before reading the diff, read the requirement. You cannot spend attention on the right question until you know what the change claims to do.
2. Set an explicit reading plan per review: one pass for intent and design, one pass for logic and boundaries, one pass for tests and failure paths.
3. Timebox by risk, not by habit. Give security-sensitive and hot-path changes a stated budget of 45 to 90 minutes; give mechanical changes minutes, and say so.
4. Track your own signal honestly: if you have read less than half the diff carefully, your comments should say which parts were read and which were skipped.
5. Split reviews that exceed your attention budget. Ask the author to split the change rather than pretending to have reviewed what you skimmed.
6. Use checklists for defect classes you know you miss, such as timezone handling, cleanup on error paths, or authorization on new endpoints.
7. Comment at the level you actually read. If you only skimmed a file, say "I skimmed this file for structure, not logic" instead of implying a full read.
8. Prefer finding one deep defect over ten shallow ones when attention is scarce; depth of trace is what testing cannot reproduce.
9. Do not spend scarce attention on formatting, import order, or names a linter will fix; that attention belongs to boundaries and contracts.
10. When you notice your attention fading mid-review, stop and resume later rather than continuing to read with detection probability near zero.
11. Record what was not reviewed. An honest "I did not review the migration logic" prevents the team from mistaking your approval for a full audit.
12. Protect the reviewer's conditions. Reviews done in a notification pane, on a phone, or between meetings are documented in name only; schedule real review time like code time.
13. Match reviewers to subsystems when assigning. Fluency raises the honest attention yield; a fluent reviewer traces faster and deeper than a passer-by on the same minutes.

**Good example.**

```text
Reviewer thread on the pagination change:

  "I traced get_page() with page_size=500 against the LIMIT/OFFSET
   arithmetic. At offset >= 2^31 the integer overflows in SQLite
   and the query silently returns the first page again.

   Steps: request page 4,294,967 with page_size 500 on the
   paginated-export endpoint.

   BLOCK (correctness): clamp offset at the repository layer and
   add a test at the overflow boundary.

   Note: I read db/repository.py fully and traced the query path;
   I only skimmed the serializers for shape."
```

This passes because the comment shows the trace that produced the finding, states what was and was not read, and directs the remaining attention at one deep defect instead of scattering it.

**Anti-example.**

```text
Pull request with 3,800 changed lines across 61 files, reviewed in
six minutes between meetings:

  Reviewer: "LGTM"

  Merged. Three days later the export endpoint 500s on any page
  past 50,000 rows, and the postmortem asks how the review missed
  a defect that a slow trace of one function would have caught.

  No part of the diff was traced; the approval recorded attention
  that was never spent.
```

This fails because the approval claims a review outcome that the elapsed attention could not have produced, and the team later inherits the cost of the observation nobody made.

**Edge cases.**

| Case | Handling |
| --- | --- |
| Mechanical change (rename, format-only, dependency bump) | Spend minutes, not hours; verify the transform is truly mechanical and spot-check exceptions. |
| Generated or vendored code | Do not line-review; review the generator, the version, and the diff boundary where it enters the tree. |
| Reviewer interrupted repeatedly | Restart the pass after interruption; an interrupted trace is worse than no trace, because it feels complete. |
| Two reviewers share one change | Partition attention by defect class, not by file count, so each class is actually read. |
| Trivial-looking one-line fix | Attention is not proportional to diff size. A one-line change in a shared utility can deserve the longest look. |
| Reviewer new to the subsystem | Attention goes to reconstruction first. Say so, and ask for a walkthrough before line-level comments. |
| Reviewer fluent in the subsystem | The honest ceiling is higher; state the fluency instead of pretending every file got equal depth. |
| Time pressure before a release | State the reduced scope in the approval instead of silently reviewing less. |
| Late-night review | Detection per minute falls; either defer the deep pass or shorten the stated scope honestly. |

**Common mistakes.**

- Treating approval as the goal, so attention is spent on reaching the end of the diff rather than on the highest-risk hunks.
- Reading with the author's explanation in your head instead of the requirement's; the diff must stand on its own claims.
- Confusing time spent with attention spent; an hour of distracted reading yields less than twenty focused minutes.
- Skipping the tests, then spending full attention on the implementation as if coverage were someone else's review.
- Reviewing in the notification pane, where context, line numbers, and scroll position all work against tracing.
- Treating a checklist as a substitute for tracing instead of a prompt for where to trace.
- Measuring review quality by comment count, which rewards shallow volume over deep tracing.

**Signals you are violating this law.**

- Approvals arrive within minutes of the request on changes that alter contracts or schemas.
- Comments appear only in the first two files of a large diff, and the rest is never mentioned.
- Findings repeat the description's own claims instead of describing evidence from the code.

**Related laws.**

- Law 2 (Small diffs get real review) - the size cap exists because attention, not patience, is the binding constraint.
- Law 13 (Context is the reviewer's scarcest resource) - attention and context are the two budgets a reviewer manages.
- Law 15 (The second reviewer changes the outcome) - a second reader re-samples the same code with fresh attention.
- Law 10 (Approval is a contract) - an approval is only honest when it records what the attention actually covered.
- Law 12 (Review latency kills momentum) - the fast response must not be bought with invisible attention; section 17 gives the two-phase protocol.

## 3. Law 2: Small diffs get real review

<a id="law-02-small-diffs-get-real-review"></a>

**Statement.** Review quality collapses once a diff grows past the size a reviewer can actually hold: small, focused diffs receive line-level attention, while large diffs receive skimming that finds shallow defects and approves deep ones by accident.

**Origin and observation.** The size effect is documented rather than folkloric. An industry study at Cisco, reported by Jason Cohen in Best Kept Secrets of Peer Code Review (2006), found review effectiveness falling sharply once a review exceeded roughly 200 to 400 changed lines. Bacchelli and Bird's 2013 empirical study of review discussions in a ten-million-line codebase documented how feedback thins as changes grow. The popular "review no more than 11 lines at a time" figure that circulates from the same research family is folklore relative to the underlying data, which supports a ceiling, not a magic number.

**Why it works.**

- Attention is bounded per session (Law 1). When the diff exceeds the budget, the reviewer does not stop; they skim, and skimming has a detection profile biased toward shallow defects.
- First-file bias: reviewers read the first files with full attention and the last files on fumes, so defects concentrate undetected at the end of large diffs.
- Large diffs mix intents. A reviewer cannot evaluate a refactor and a behavior change in one pass, because each needs a different reading mode.
- Revert granularity: a small diff can be reverted precisely; a large one gets reverted wholesale, taking correct parts down with it.
- Latency: large diffs sit longer in the queue (Law 12), so they also go stale, and staleness compounds the reading cost.
- Context reconstruction scales with size (Law 13); past a threshold the reviewer spends the whole budget rebuilding context and none tracing logic.
- Feedback density drops: on a 3,000-line diff a reviewer writes fewer comments per line, and authors experience the review as thinner and later.
- Author-side splitting forces intent clarity: writing the description for a small diff requires stating the change's purpose, which is itself a defect-finding step.
- Small diffs make tests legible (Law 8): the changed behavior and its tests fit in one view, so the reviewer can check the claim against the proof.
- Reviews of small diffs finish in one sitting, so findings arrive before the author has switched context away.
- Total detection improves: smaller samples per review and more reviews beat one giant pass at the same total effort.
- The ceiling is per reviewer and per subsystem. A maintainer fluent in a module can honestly review more of it than a passer-by; the law is about honest limits, not one universal number.

**How to apply.**

1. Split by intent, not by size: behavior change, refactor, formatting, and dependency bumps each get their own pull request.
2. Prefer stacked pull requests: a base PR with the refactor merged first, then the small feature PR on top of it.
3. Use feature flags or configuration to merge infrastructure early and behavior later, keeping each visible diff small.
4. Cap what you request. As an author, keep the changed-line count within what one reviewer can read carefully in one sitting. As a team, name the cap in norms rather than improvising it per pull request.
5. Move mechanical transforms (renames, formatting, import fixes) to separate PRs and review them with a skim-and-spot-check protocol, not a line review.
6. Put tests in the same PR as the behavior they cover (Law 8); do not create a "tests will follow" diff.
7. Write the description as the review's map: what changed, why, and what was intentionally not changed.
8. When a large diff is unavoidable (API migration, vendored update), pre-split the review: agree with the reviewer on sessions and checkpoints before requesting review.
9. Review generated or vendored output by reviewing the generator, the version bump, and the boundary diff, not every line.
10. As a reviewer, if the diff is too big to review honestly, say so and propose the split instead of skimming silently.
11. Track the team's own data: if defects found after merge cluster in large PRs, the cap is evidence, not preference.
12. Keep each split shippable and revertible on its own; a split that only makes sense merged is a fake split.
13. Re-review only the delta between force-pushes; large rewrites invalidate prior reading (Law 10).

**Good example.**

```text
Pull request #481: "Add per-tenant rate limiting (2/2)"

  Builds on #480 ("Extract RateLimitStore interface (1/2)").

  What changed: the middleware now consults RateLimitStore and
  returns 429 with Retry-After. Scope: 214 changed lines across
  5 files. No refactoring here; the extraction happened in #480,
  so this diff only wires the behavior.

  Risk: tenants with many concurrent requests may hit the limit
  during rollout. Flag set to 5% of traffic; rollback is flag-off.

  Tests: limit-at-boundary, tenant-isolation, flag-off passthrough
  (12 new tests under tests/ratelimit/).
```

This passes because each PR carries one intent, the size is honest, the tests travel with the behavior, and the reviewer's attention has a bounded target with a stated risk and rollback.

**Anti-example.**

```text
Pull request #773: "Billing refactor + invoicing feature + CSS cleanup"

  3,180 changed lines across 44 files, mixing a service-layer
  refactor, a new invoice scheduler, and formatting fixes.

  Reviewer, two days later: "Looks good overall. One thought on
  the CSS: consider a variable for the spacing."

  The scheduler's retry logic had an off-by-one that no comment
  ever approached, and the refactor's dead code was approved
  with it.

  Merged. The off-by-one shipped; the revert two weeks later took
  the correct refactor down with it.
```

This fails because three intents in one diff made line-level attention impossible, the only comment was cosmetic, and the size forced an imprecise revert.

**Edge cases.**

| Case | Handling |
| --- | --- |
| Generated or lockfile churn | Review the generator, the version, and the boundary diff; never line-review output. |
| Broad mechanical rename | Separate PR with a spot-check protocol; the compiler and linter are the real reviewers. |
| Security hotfix touching many files | Split by layer where possible; where not, agree on sessions and checkpoints in advance. |
| Large data migration script | Review the script logic and a dry-run output separately; row count is not review size. |
| Author cannot split (framework constraint) | Record the constraint in the description; reviewer plans a multi-session review with checkpoints. |
| Stacked PRs blocked by tooling | Use draft PRs or stacked-diff tooling; do not fold the stack back into one diff. |
| Reviewer fluent in the subsystem | Fluency raises the honest ceiling; state it rather than pretending all files got equal depth. |
| Tiny PRs in unbounded number | Ten one-line PRs can be worse than one ten-line PR; batch trivialities into one change. |
| Reverting a large merge | The revert PR is its own small diff, linked to the original review for context. |

**Common mistakes.**

- Defending a large PR as "well organized"; organization does not raise the attention ceiling.
- Splitting by file or by layer instead of by intent, producing PRs that are small but unshippable.
- Promising tests in a follow-up PR, which converts review of behavior into review of claims (Law 8).
- Reviewing a large diff across many days and commenting as if the passes were one coherent read.
- Using a size template that caps lines but allows intent mixing, so the split satisfies the template and not the reviewer.
- Skipping the description on small PRs because "it's obvious"; small diffs still need stated intent.
- Treating the size cap as a target and padding small changes to look substantial.

**Signals you are violating this law.**

- Reviews of the team's largest PRs consistently produce only style or summary comments.
- Post-merge defects correlate with PR size in the team's own history.
- Authors request review before CI finishes, hoping speed substitutes for size.

**Related laws.**

- Law 1 (attention proportional) - the size cap is attention arithmetic, not aesthetics.
- Law 8 (tests are part of the change) - splitting must never split tests from behavior.
- Law 12 (review latency) - large diffs also wait longer, and staleness compounds the cost.
- Law 13 (context) - reconstruction cost scales with diff size until it consumes the budget.
- Law 10 (approval contract) - re-review scope follows the delta between revisions.

## 4. Law 3: Design before syntax

<a id="law-03-design-before-syntax"></a>

**Statement.** Review the shape of a change before its surface: boundaries, contracts, and data flow carry the defects that syntax comments cannot fix, and polishing surface on a wrong shape spends scarce attention on a doomed structure.

**Origin and observation.** The economics behind the law are attributed to Barry Boehm's software engineering research (Software Engineering Economics, 1981, with later updates), which found the cost of repairing a defect rising steeply the later it is caught, with design-level defects among the most expensive. Fagan's inspection studies also found design defects dominating severity counts. The phrasing "design before syntax" is engineering folklore, but the distribution it encodes is measured, not invented.

**Why it works.**

- A wrong boundary cannot be repaired locally. Renaming a function inside a module whose contract is wrong fixes nothing the user can observe.
- Design defects multiply downstream: every caller built on the wrong contract inherits the defect.
- Syntax findings on a doomed structure are sunk attention (Law 1); the structure will be rewritten and the comments with it.
- The reviewer's first pass is structural anyway: readers form a shape model before reading operators. Making that model explicit turns instinct into findings.
- Contracts are where multiplicity hides: one wrong API shape generates defects at every future call site.
- Data flow carries the classes of defects hardest to test: ownership, nullability, encoding, and error propagation across boundaries.
- Design feedback is cheapest before the author has invested in polish; late design feedback feels like rejection of work, not of structure (Law 4).
- Design review answers the smallest-sufficient-structure question: is this the minimal change that meets the requirement, or a system built to answer it?
- Failure modes live at boundaries: what happens on timeout, partial failure, and empty input is a design property, not a syntax property.
- Approving a well-formatted wrong design is worse than rejecting it late, because approval makes the structure load-bearing.
- Design comments age well; syntax comments are consumed by tooling (Law 7) and disappear within a week.
- The law also bounds the reviewer: if the design is sound, minor style residue is not a design objection and must not be escalated into one (Law 11).

**How to apply.**

1. Read the requirement, then the description, then the diff's structure: file list first, then the main contract changes.
2. Name the boundaries the change creates or crosses: new endpoints, new tables, new modules, new dependencies, new events.
3. For each boundary, ask who owns the decision (validation, authorization, defaulting) and where that ownership lives in this change.
4. Trace the primary data flow end to end once before commenting on any line.
5. Ask the smallest-sufficient-structure question: could this be fewer moving parts, or must it be more?
6. Check failure modes at each boundary: timeout, partial failure, empty input, duplicate delivery.
7. State design objections as design objections, with the requirement they endanger: "This couples the exporter to the ORM session; the requirement says exports run in background jobs."
8. Offer alternatives at the same altitude: name the contract change you would accept, not just the one you reject.
9. Do not annotate syntax inside a structure you have already objected to; hold those comments until the shape question resolves.
10. If the shape is wrong and the fix is large, move the discussion to a design review or a written proposal rather than the PR thread.
11. For spikes and prototypes, ask the author to label them; a prototype exempts itself from design review but not from the label and the follow-up ticket.
12. For hotfixes, review design with a bias to revert: approve the smallest reversible structure and file the design debt explicitly.
13. Verify the tests sit at the boundary level (Law 8): tests that only exercise internals will not catch the next contract violation.

**Good example.**

```text
Reviewer's first comment on the PR, before any line notes:

  "Design question before I read the rest: this adds
   POST /orders/{id}/recalculate as a new write endpoint, but the
   requirement says recalculation must also run when prices are
   imported nightly.

   Two structures meet that requirement:
     a) the endpoint and a nightly job both call an
        OrderRecalculator;
     b) the nightly job enqueues a RecalculateOrder command and
        the endpoint enqueues the same command.

   Option (b) gives one ownership point for ordering and locks.
   The current shape makes the endpoint the only writer, so the
   nightly path will fork the logic.

   BLOCK (design): pick one writer path; happy to discuss here."
```

This passes because the reviewer read the requirement first, objected at the level of ownership and contracts, named acceptable alternatives, and deferred all syntax commentary until the shape question resolves.

**Anti-example.**

```text
The same PR, reviewed the usual way:

  Comment 1: "recalculate -> recalc?"
  Comment 2: "Missing type hint on the handler."
  Comment 3: "This import is unused."
  Comment 4: "Prefer f-strings here."
  ... 11 more syntax comments over two days ...

  No comment mentions that the endpoint is the only writer of
  recalculated totals, which the nightly import requirement
  directly contradicts.

  Merged with every syntax note resolved. The nightly job then
  forked the recalculation logic, and the two paths diverged
  within a quarter.
```

This fails because attention went to surface polish while the load-bearing defect (single-writer ownership) went unexamined, and the polish comments were consumed by tooling a week later.

**Edge cases.**

| Case | Handling |
| --- | --- |
| Spike or prototype | Require the label; exempt from design review, add the follow-up ticket in the same PR. |
| Urgent hotfix | Bias to the smallest reversible structure; record design debt with an owner and a date. |
| Author mid-flight on a wrong design | Raise the design objection immediately, in the first comment, not after syntax passes. |
| Reviewer unfamiliar with the domain | Spend reconstruction on the requirement first; state assumptions before shape verdicts. |
| Requirements genuinely ambiguous | Design review becomes a requirements conversation; pull in the requirement's owner. |
| Tiny change inside a sound design | The law does not license design relitigation; review the change's own boundaries. |
| Design dispute persists | Escalate to the module owner with both structures written down; do not block indefinitely on taste. |
| Generated code | Review the generator's contract, not its output's style. |
| Contract-first APIs | Review the spec as the design artifact before the implementation diff. |

**Common mistakes.**

- Reviewing design by familiarity ("we do it differently") instead of by the requirement.
- Raising design objections as a pile of line comments, which hides the structural claim inside noise.
- Blocking on taste phrased as design, which poisons the word BLOCK (Law 6).
- Demanding a redesign when a contained change meets the requirement; smallest sufficient structure cuts both ways.
- Doing design review after hours of syntax commentary, when the author is already committed emotionally.
- Confusing "different from how I would have built it" with "violates a requirement".
- Skipping the data-flow trace and reviewing only the hunks the tool highlights.

**Signals you are violating this law.**

- Comment threads are dense in naming and formatting but never mention ownership, contracts, or failure modes.
- Post-merge rewrites happen at module scale rather than line scale.
- Design discussions start in the PR thread only after the author has finished polishing.

**Related laws.**

- Law 1 (attention proportional) - surface polish consumes the budget that boundaries need.
- Law 5 (questions beat verdicts) - early design questions outperform late design verdicts.
- Law 6 (blocking ownership) - a design BLOCK must cite the requirement, not preference.
- Law 13 (context) - the requirement is the context that makes shape judgments possible.
- Law 8 (tests are part of the change) - boundary-level tests are the design's proof of work.

## 5. Law 4: The author is not the code

<a id="law-04-the-author-is-not-the-code"></a>

**Statement.** Review the change, never the person. Criticism aimed at code is evidence the author can act on; criticism aimed at the author is identity threat, and threatened people defend, conceal, and stop reporting defects.

**Origin and observation.** Gerald Weinberg argued for "egoless programming" in The Psychology of Computer Programming (1971): programs are artifacts to be improved by many eyes, and the developer who treats each program as an extension of the self cannot hear what the eyes find. Amy Edmondson's psychological-safety research (1999) supplied the organizational evidence: teams where people can raise problems without fear surface and fix more defects than teams where raising a problem is socially expensive. The phrasing of this law is folklore; the mechanism behind it is one of the best-measured effects in software organizations.

**Why it works.**

- Identity threat triggers defense, and defense consumes the thread: the conversation shifts from the defect to the relationship, and the defect survives both participants.
- Authors who feel attacked stop volunteering information. The unstated assumption, the risky shortcut, the known-ugly area: all of it goes unmentioned precisely when the reviewer most needs it (Law 13).
- Separate the artifact from the author and criticism becomes cheap. Cheap criticism gets exercised; expensive criticism gets rationed, and rationed criticism misses defects.
- The code outlives the exchange. In a year the author may be gone and the reviewer may maintain the module; the artifact is the only durable party to the conversation.
- Attribution errors compound. "This author always forgets null checks" reads a pattern into one diff and primes the reviewer to stop checking for it.
- The law is symmetric. Reviewers who had their own code shredded remember it, and either pass the tone down or overcorrect into silence; both outcomes degrade detection.
- Psychological safety and high standards are not opposites. Edmondson's finding is that safety plus accountability outperforms safety alone and comfort alone; this law supplies the safety half while Laws 6 and 10 supply the accountability half.
- Defensiveness is detectable and expensive. Once an author starts justifying instead of explaining, the remaining findings in the thread are read as attacks, not information.
- The law protects reviewers too. A reviewer who attacks the person owns the fallout; a reviewer who attacks the code owns only the evidence.
- Teams that comment on code can disagree hard and still work; teams that comment on people learn to stop disagreeing, which is how grade inflation starts (Law 15).
- Ego is not eliminated by politeness alone. The structure matters: findings tied to evidence and standards give the author something to fix that is not themselves.

**How to apply.**

1. Point at the code, not the coder: "this function drops the header when the queue is empty", never "you forgot the header".
2. Ban the universal quantifier: "always", "never", "again" convert one diff into a character verdict and close the thread.
3. Lead findings with the behavior's consequence for users or maintainers, not with a judgment of effort or care.
4. Give specific praise where it is true; generic praise is noise, but "the retry test caught the case I would have missed" is information.
5. As an author, respond to findings with clarification, evidence, or fixes. If a finding feels personal, name that separately from the technical dispute rather than folding the grievance into it.
6. As a reviewer, check your phrasing before sending: replace "you" with the noun of the artifact ("this path", "this module", "the migration").
7. Take repeated personal patterns to a private channel or a one-to-one, not to the eleventh comment thread where they become public character reviews.
8. Never review two authors against each other in one thread ("why didn't you do it like her PR last month").
9. Sarcasm is a personal attack wearing a technical costume; if a comment would sting read aloud, rewrite it (Law 11 shows how to say less and mean more).
10. When the author is the reviewer's manager or senior, apply the same code-level focus with extra care; power asymmetry makes tone land harder, not softer.
11. Disagree with evidence in the thread, and if the disagreement becomes about people, stop typing and move to a call.
12. Review your own old code being refactored by others as if it were someone else's; territorial defense is the same failure with the sign flipped.
13. Keep an eye on silence. An author who stops replying or starts approving everything silently is not converted; the thread has become too expensive, and the review culture needs repair, not the author.

**Good example.**

```text
Review thread on the importer change:

  Reviewer: "This branch assumes order status is never null, but
   migration #1182 sets status to null for legacy rows. The
   importer will drop those orders silently on the first run.

   Repro: import the staging fixture after migration #1182; 41
   orders vanish with no error.

   BLOCK (correctness): filter or default the null status, and
   add a test with the legacy fixture."

  Author: "Good catch -- I only tested against fresh fixtures.
   Pushing a default of 'pending' plus the legacy test."

  Thread stays on the defect for six comments and ends with the
  fix verified. No sentence addresses the author.
```

This passes because every sentence names the code's behavior, the evidence, and the repair; the author can engage fully without defending anything but the change.

**Anti-example.**

```text
The same defect, reviewed the usual way:

  Reviewer: "You always forget null handling. Third time this
   month. Maybe run your own migrations before opening a PR."

  Author: "I did run them. And last month's null bug was in your
   code, not mine."

  The next four comments argue about history. The defect is fixed
  eventually, but the author starts requesting review only after
  private pre-approval, and two real risks in later PRs go
  unmentioned because the thread had become a place to survive.
```

This fails because the finding arrived dressed as a verdict on the author; the review got the fix and lost the author, and the lost information is worth more than the fix.

**Edge cases.**

| Case | Handling |
| --- | --- |
| Author is the reviewer's manager | Extra care on tone, unchanged rigor on substance; write findings as if the author will quote them upward. |
| Author is the domain's senior expert | Defer genuinely to their constraints; challenge with evidence, and ask before contradicting their stated tradeoff. |
| Author is new to the team | Pair guidance with the finding; explain the standard, not just the miss. |
| Same defect class from one author repeatedly | Address the pattern privately with examples; in threads, keep reviewing each instance as new evidence. |
| Reviewer's own code is being refactored | Treat it as someone else's change; welcome the improvement or object with evidence, never with ownership. |
| Author responds defensively | Stay on the evidence for one or two exchanges, then move to a call; the thread cannot de-escalate identity threat. |
| Anonymized or bot-authored changes | The law still applies; review the change and the generator's owner, not the "author" that does not exist. |
| Author asks for blunt feedback explicitly | Honor the preference for directness, never for personal verdicts; blunt is about the code. |
| Public postmortem culture | Findings about process belong in the postmortem, framed on systems; PR threads stay on the diff. |

**Common mistakes.**

- Softening findings until they carry no information ("maybe possibly consider" a real defect), which is discourtesy dressed as kindness.
- Passive aggression: "someone should probably add a test here" aimed at a known author.
- Praising only juniors and challenging only seniors, which is a status habit, not a review habit.
- Treating the author's explanation of constraints as an excuse, when it is usually the missing context (Law 13).
- Escalating tone under deadline pressure; deadlines are a reason to prioritize findings, not to sharpen them.
- Reading a confident author as arrogant and calibrating findings downward to avoid the collision.
- Believing the law bans rigor. It bans the target, not the force; hard findings on code remain fully available.

**Signals you are violating this law.**

- Comment threads regularly drift from the diff to history, habits, or other people's PRs.
- Authors pre-approve changes privately to avoid the public thread.
- The word "you" appears in most review comments, and praise appears almost never.

**Related laws.**

- Law 5 (questions beat verdicts) - questions are the phrasing that keeps findings on the code.
- Law 6 (blocking ownership) - blocking is about standards and evidence, which is why it never needs the person.
- Law 11 (NITs labeled or omitted) - unlabeled nitpicks are the most common accidental personal attack.
- Law 14 (security outranks style) - directness on security is required; directness about the author is not.
- Law 15 (the second reviewer) - a second reviewer de-escalates by moving the argument from persons to independent readings.

## 6. Law 5: Questions beat verdicts

<a id="law-05-questions-beat-verdicts"></a>

**Statement.** When intent or constraints are unclear, ask before asserting: a genuine question surfaces the author's hidden context and invites evidence, while a verdict based on incomplete context is often wrong and always expensive to be wrong in public.

**Origin and observation.** Bacchelli and Bird's 2013 study of modern code review found that many review comments never lead to code changes, and that the dialogue around a change carries much of the value. Google's published code review guidance tells reviewers to ask questions when confused and to frame comments about the code. The Socratic framing itself is folklore; the research behind "talk before you judge" is not.

**Why it works.**

- The reviewer holds less context than the author (Law 13). A question trades on that gap honestly: "what does this return for an empty queue?" buys information before spending a verdict.
- Verdicts are commitments. Once a reviewer writes "this is wrong", correcting themselves costs status, so weak verdicts get defended instead of withdrawn; questions carry no such debt.
- Questions invite the author's constraints into the thread, where they become shared facts; verdicts leave constraints implicit and force the author to reveal them defensively.
- A good question teaches the reviewer's concern without prescribing: "does this survive two tokens expiring simultaneously?" communicates the risk model better than an order to rewrite.
- Questions scale to ambiguity. Early in a review, most objections are hypotheses; phrasing them as questions keeps them cheap to discard.
- Verdicts have a place, and knowing it raises their value: when a standard is genuinely violated, a direct, evidenced statement outperforms a coy question (Law 6, Law 14).
- Dialogue produces different fixes. A verdict implies one repair; a question opens a design space the author, who owns the fix (Law 6), can search better than the reviewer.
- The author's answer often dissolves the concern. Roughly speaking, a large fraction of would-be findings die on contact with a sentence of context; questions make that death cheap and public.
- Questions model joint diagnosis. Teams that review as "two people examining the change" find more than teams that review as "judge and defendant" (Law 4).
- Rhetorical questions are verdicts in disguise and inherit verdict costs without verdict clarity; the law requires genuine questions.
- Question-first review slows down nothing. The exchange of one comment is cheaper than the exchange of a rejected rewrite.
- Questions keep severity honest: a reviewer who must ask is forced to notice whether they actually hold evidence, which prevents verdicts issued on vibes.
- In distributed teams, questions are the async-safe move: they do not force a decision before the other time zone has had a chance to speak.

**How to apply.**

1. Phrase early concerns as questions with the evidence attached: "What happens here when `retries` is zero? The loop at line 42 looks like it spins."
2. State your assumptions inside the question so the author can correct the cheapest wrong part: "If orders can arrive out of order, this index does not help -- do they?"
3. Convert to a verdict when the concern survives the answer and a standard applies: "Since deliveries can be duplicated, this needs idempotency -- BLOCK (correctness)."
4. Never fake curiosity. "Why is this not just X?" when you mean "make it X" is a verdict with an incentive to be defensive.
5. Ask one question per thread; a five-question comment is five conversations wearing one costume.
6. Use questions to learn the requirement's edge, not to relitigate settled design (Law 3): ask about what the requirement implies, not whether the team should want it.
7. When the author does not respond to a question before your deadline, escalate it to a stated expectation with a severity label instead of letting the silence decide.
8. Pair every question with a direction when you have one: "Could the store own the expiry instead, so callers cannot forget it?"
9. As an author, answer questions with evidence and links, not with apologies; the answer is the review's product.
10. Reserve questions for genuine uncertainty about intent or facts; do not use them to soften an already-decided blocking call, which reads as ambush.
11. In security and correctness threads, follow the directness exception: if you already know it is a defect, say so and label it (Law 14); do not interrogate the author toward your conclusion.
12. If a question reveals a misunderstanding of the requirement on your side, say so plainly; reviewers who visibly update build the credibility that makes their later verdicts cheap.
13. Keep question threads short. Two exchanges should either resolve the concern or promote it to a labeled finding; a question that lives forever is a verdict hiding from ownership.
14. When a question thread ends unresolved, close it with a decision note -- resolved, promoted to a finding, or parked with an owner -- so the thread never ends in limbo.
15. Model the behavior as an author too: ask your reviewer questions before defending, because the habit transfers in both directions and the thread stays diagnostic.

**Good example.**

```text
Review thread on the session-change:

  Reviewer: "What happens here when two tokens for the same user
   expire in the same second? The delete looks like it keys on
   user_id only, so the second logout could revoke a session the
   user just refreshed."

  Author: "Refresh tokens carry a jti; the delete is scoped by
   (user_id, jti) -- see the index two lines down. I added a
   test for the double-expiry case last week."

  Reviewer: "Missed the composite index. Concern resolved --
   and the test is exactly the right one."
```

This passes because the question was genuine, the author's evidence resolved it in one exchange, and no verdict had to be issued or withdrawn.

**Anti-example.**

```text
The same change, reviewed the usual way:

  Reviewer: "This is wrong. You can't delete sessions by user_id."

  Author: "It's scoped by (user_id, jti), there's an index."

  Reviewer: "Well, it's still fragile."

  Author rewrites the query to satisfy the verdict, the jti
  scoping is lost, the double-expiry bug is introduced by the
  rewrite, and the reviewer never mentions the index again.
```

This fails because a confident verdict met an incomplete context; defending it cost more than being useful, and the rewrite it forced created the defect it was meant to prevent.

**Edge cases.**

| Case | Handling |
| --- | --- |
| Obvious defect, no uncertainty | Do not perform curiosity; state the finding with evidence and a label. |
| Author not answering before a deadline | Promote the question to a stated expectation with severity; silence is not an answer. |
| New team member as author | Pair questions with more guidance; pure Socratic review of a newcomer is abdication, not mentorship. |
| Reviewer has authority over the author | Questions read as tests under power asymmetry; state concerns plainly and invite correction. |
| Security or correctness finding already established | Directness exception applies; label the BLOCK first, discuss after (Law 14). |
| Ambiguous requirement behind the design | Ask the requirement's owner, not only the author; the author may be guessing too. |
| Author answers with constraints the reviewer lacks | Thank, record, and re-evaluate; constraints disclosed in answers are review inputs, not excuses. |
| Long-running question threads | Timebox to two exchanges, then promote, resolve, or move to a call. |
| Questions used to stall a merge indefinitely | That is blocking without a standard; the team lead re-buckets it (Law 6). |
| Author asks for directness instead of questions | State the finding plainly with evidence; question-first is a default, not a cage. |
| Question answered by a third party with better context | Thank them and integrate; useful context can arrive from anywhere in the thread. |

**Common mistakes.**

- Rhetorical questions ("you're not really going to ship this, are you?") that are attacks in interrogative mood.
- Stacking five questions in one comment, so each gets half an answer.
- Asking questions whose answers you already have, which trains authors to expect ambushes.
- Never converting surviving concerns into verdicts, leaving the author to guess which questions actually mattered.
- Using questions to avoid owning a blocking call that standards require (Law 6).
- Treating the author's answer as resistance instead of evidence; the point of asking was to receive it.
- Asking questions that a linked design doc already answers, which wastes both parties' budget (Law 13).
- Converting to a verdict without acknowledging the answer that triggered it, which reads as having decided in advance.

**Signals you are violating this law.**

- Verdict-heavy threads where most objections turn out to rest on missing context the author had all along.
- Authors write long defensive preambles before answering the simplest questions.
- Concerns raised as questions sit unresolved until merge because no one was supposed to act on them.
- Verdicts in threads are repeatedly softened or retracted once the author explains, a pattern visible across many pull requests.

**Related laws.**

- Law 4 (the author is not the code) - questions keep findings off the person by keeping them on the evidence.
- Law 6 (blocking and fix ownership) - questions find the problem; labeled findings and the author's fix resolve it.
- Law 14 (security outranks style) - the directness exception tells you when to stop asking and start stating.
- Law 13 (context) - questions are the cheapest tool for importing the author's context.
- Law 3 (design before syntax) - early design questions outperform late design verdicts.
- Law 12 (review latency) - one genuine question answered fast beats five verdicts negotiated slowly.

## 7. Law 6: The reviewer owns blocking, the author owns the fix

<a id="law-06-blocking-and-fix-ownership"></a>

**Statement.** The reviewer decides whether the change is acceptable against stated standards; the author decides how to repair it. Mixing the two decisions makes reviewers into second authors and authors into defendants, and both roles degrade the review.

**Origin and observation.** Google's published engineering practices guide ("The Standard of Code Review") documents the split: reviewers may request changes only for substantive standards, while the author remains responsible for the change and may push back through discussion and escalation. Outside such guides the split is folklore, but every mature review process reinvents it, because its absence is visibly dysfunctional.

**Why it works.**

- Two decisions are genuinely different: acceptability is a judgment against standards; repair is a design act requiring the author's context. Assigning each to its owner keeps both cheap.
- If reviewers write the fix, review throughput halves: every contested change becomes a pair-programming session the reviewer did not sign up for, and the queue grows (Law 12).
- If authors override blockers, the review is theater: approval stops meaning anything, and reviewers learn that blocking is pointless (Law 10).
- A labeled BLOCK tied to a standard is actionable without negotiation; a blocking rewrite demand tied to taste is a fight the team pays for twice.
- Fix ownership respects information asymmetry: the author knows the constraints, the callers, and the follow-up plans; imposed fixes silently violate them.
- The split de-personalizes conflict (Law 4): "this violates the standard" and "here is how I choose to fix it" are statements no one has to defend their identity against.
- It preserves reviewer attention (Law 1): reviewers spend it locating and evidencing defects, not drafting diffs for changes they do not own.
- It makes approval meaningful. When blocking is reserved for standards and authors own repairs, an approval means "the standards are met", not "the author surrendered".
- Escalation becomes rare and legitimate. Disputes about standards go to the module owner with both positions written down, instead of being fought in comment threads.
- The split protects junior reviewers: they can block with evidence and defer fixes to the author without needing the seniority to design the repair.
- It keeps the change shippable: authors can satisfy a standard in several ways, choosing the one that fits the system they know.

**How to apply.**

1. Label every actionable finding BLOCK, WARN, or NOTE (Law 11 defines the boundary between WARN and NOTE).
2. Attach a standard or a concrete risk to every BLOCK: "unindexed scan on the tenant table violates our query budget" -- not "I would do this differently".
3. Leave the how to the author. Suggest, sketch, or link a pattern, but do not impose an implementation the author has not agreed to.
4. If you must show code, write it as a suggestion with the reasoning, and hand the decision back explicitly: "one way, not the only way."
5. As an author, respond to every BLOCK with a fix, a counter-evidence, or an escalation; "resolved" with no change is not a response.
6. Never merge with open BLOCK findings. If the deadline forces it, escalate for an explicit, recorded risk acceptance by an owner (Law 10).
7. Disagree with the standard, not the reviewer: take "I think this standard is wrong here" to the module owner with both options written down.
8. Reviewers: if you cannot articulate the standard behind your block, downgrade it to a WARN or a question until you can.
9. Keep the blocking set small. A review with eleven BLOCKs usually means one design problem wearing eleven costumes (Law 3).
10. When the fix grows beyond the change's scope, stop and re-plan: the reviewer and author agree the change needs its own design discussion, not a bigger diff in the thread.
11. Re-block after a fix only with new evidence; re-litigating a resolved finding without new facts is veto cosplay.
12. Record the resolution of each BLOCK in the thread: what changed, or why it was accepted. The record is what future readers inherit.
13. Pair the split with timeliness: block fast, explain fast, and do not let a blocking review become a silent veto by absence (Law 12).

**Good example.**

```text
Review thread on the export endpoint:

  Reviewer: "BLOCK (performance standard: no unindexed scans on
   tenant tables). The export filters by created_at and tenant_id;
   the tenant_id index exists but created_at does not, and the
   plan shows a full scan at 4.2M rows.

   The fix is yours: index, batched cursor, or a smaller default
   window all satisfy the standard."

  Author: "Taking the batched cursor -- the index would bloat
   writes on the busiest table. Pushing with a plan check."

  Two comments, one standard, one owner per decision.
```

This passes because the reviewer named the standard and the evidence, offered the decision space, and the author chose the repair that fits the system they maintain.

**Anti-example.**

```text
The same endpoint, reviewed the other way:

  Reviewer pushes a commit to the author's PR at midnight: a new
  index, a rewrite of the query, and a renamed method, with the
  comment "just merge this."

  Author: "The index locks the table for 20 minutes in prod and
   the rename breaks two callers you didn't see."

  Reviewer: "Then fix it properly."

  Author merges after the reviewer goes on vacation, with the
  BLOCK neither resolved nor accepted. The deploy stalls on the
  index build, and the postmortem cannot tell who approved what.
```

This fails because the reviewer seized the fix and the author seized the gate; both decisions were made by the wrong owner, and the record shows nothing.

**Edge cases.**

| Case | Handling |
| --- | --- |
| Incident hotfix under deadline | An owner may accept the risk explicitly and record it; the BLOCK is closed by acceptance, not silence. |
| Reviewer unreachable for days | Escalate to the team lead for a substitute reviewer; authors never self-approve a blocked change. |
| Dispute is about taste, not standards | Downgrade to WARN or NOTE, or propose a standards change; taste never holds BLOCK. |
| Fix spans another team's system | Pause the change and coordinate; the thread is not the place to modify another team's contract. |
| Author is also the module owner | Same split applies; a second reviewer supplies the independent blocking judgment (Law 15). |
| Junior reviewer blocks on strong evidence | The block stands; seniority affects design advice, not the right to cite standards. |
| Author proposes a better fix than suggested | Accept gladly; the reviewer owns acceptability, and better is acceptable. |
| Multiple reviewers disagree on blocking | Resolve with the calibration protocol in section 17; the stricter standard holds until an owner relaxes it. |
| The standard itself is being questioned | File the standards change separately; the current review applies the standard as written. |

**Common mistakes.**

- Reviewers who block on preferences and authors who treat all findings as preferences; both are the same failure of vocabulary.
- "Resolved" clicked on threads with no change pushed, which launders blocking findings into approvals.
- Reviewers ghost-writing large diffs in the author's PR, uninvited and unowned.
- Blocking, then disappearing; a BLOCK without availability to verify the fix is a veto without a warranty.
- Authors merging "to unblock the team" with open BLOCKs and no recorded acceptance.
- Reviewers converting every WARN to BLOCK under deadline pressure, which teaches authors that labels are moods.
- Owners accepting risks they were never asked to evaluate, because the escalation arrived as a complaint, not a decision memo.

**Signals you are violating this law.**

- Reviewers regularly push commits into authors' PRs during review.
- Merged PRs carry unresolved blocking threads, and no one can say who accepted the risk.
- Authors ask "what do you actually want me to change?" because the thread contained verdicts without standards.

**Related laws.**

- Law 5 (questions beat verdicts) - questions locate the defect; the labeled BLOCK and the author's fix resolve it.
- Law 10 (approval is a contract) - approval is withheld until BLOCKs are resolved or explicitly accepted.
- Law 11 (NITs labeled or omitted) - the label vocabulary is what keeps blocking meaningful.
- Law 14 (security outranks style) - security findings block without negotiation, and their fixes remain the author's.
- Law 15 (the second reviewer) - disagreement between reviewers is resolved by standards and owners, not by seniority theater.

## 8. Law 7: Style belongs to machines

<a id="law-07-style-belongs-to-machines"></a>

**Statement.** Formatting, import order, quoting, and other mechanical style questions are settled by tools in CI, never by human comments; reviewers spend their attention on what no linter can judge, such as clarity of names, dead code, and confusing control flow.

**Origin and observation.** The practice is mainstream and the slogan is folklore: Go shipped `gofmt` as a cultural statement that format is not a discussion; Prettier, Black, ESLint, RuboCop, and their kin turned style debates into configuration. Google's code review guidance tells reviewers not to comment on style points the automated tooling handles. The economics behind the slogan come straight from Law 1: human attention is the scarce input, and style comments are its least valuable purchase.

**Why it works.**

- Style comments are unbounded: on any diff there are infinitely many defensible micro-preferences, so a style-talking reviewer never runs out of things to say and never says the important thing.
- Machines are consistent, instant, and immune to fatigue; a formatter applies one opinion to every file at zero attention cost.
- Style debates are status debates in costume (Law 4): "I prefer semicolons" is a claim about the speaker, and it drags every thread toward identity.
- Consistent formatting has mechanical value beyond taste: diffs stop carrying formatting noise, blame stays on real changes, and reviews get smaller inputs.
- Encoding a preference as a lint rule converts an argument into a decision made once, by the team, applied everywhere, changeable by one pull request.
- Reviewer credibility rises when comments are scarce and load-bearing; forty style comments teach authors to skim every comment (Law 11).
- The law draws a clean line for tools to own: everything a machine can decide, a machine decides; everything else is human work, and the law protects that work from dilution.
- Readability findings that tools cannot make -- misleading names, dead branches, clever one-liners, wrong abstraction -- are exactly the findings worth human attention.
- Enforcement belongs in CI, not in review, because CI is consistent and review is not: a build that fails on format is fair to every author in a way no reviewer is.
- Author-facing fairness: humans should never be the reason a change is held up for something a script could fix in seconds.
- Automation is also a fairness device: a rule applied by a script cannot depend on who the author is or how senior they are (Law 4).
- Style comments are the cheapest comments to write and the most expensive to read: authors must parse, decide, and respond to content with no defect behind it.

**How to apply.**

1. Put the formatter and linter in CI with a failing build on violation; the review thread is not the enforcement point.
2. Encode recurring team preferences as lint rules with a rationale in the rule name or config comment; revisit the rules, not the threads.
3. Stop hand-commenting anything the tool can fix; if you notice it, the tool missed it, so fix the tool configuration, not the author.
4. Review clarity where machines cannot: names that lie, dead code, comments that contradict code, conditionals that need re-reading three times.
5. When a language lacks mature tooling, propose the minimum rule set before debating style inline; adopt the rules in a separate PR, then enforce by machine.
6. Keep formatting-only changes in their own PRs (Law 2) so logic diffs stay reviewable and blame stays honest.
7. If style must deviate (generated code, third-party style, a deliberate readability exception), require an inline rationale or a lint directive with a comment, not a per-review negotiation.
8. As a reviewer, if you catch yourself typing "prefer X here", ask whether a rule could say it once; if yes, file the rule.
9. As an author, never hand-apply style feedback that the linter would reject as inconsistent; fix the pipeline instead.
10. Do not loosen lint rules to unblock a review; if a rule is wrong, changing it is a team decision with its own PR and rationale.
11. Upgrade tooling deliberately: a new lint rule that fires on hundreds of existing lines ships as a mechanical PR with a spot-check, not as comments on live work.
12. Keep machine findings out of the review record; the review thread is for judgment, and judgment drowned in lint noise stops being read.
13. Measure the point of the law: if the linter's verdicts and the reviewers' style comments overlap heavily, the humans are spending attention on the machine's job.
14. Give the formatter the final word on what "done" looks like: pre-commit hooks and CI checks together remove any human need to look at whitespace.
15. When a diff mixes formatting and logic, ask for the split (Law 2) instead of filtering the noise by hand.

**Good example.**

```text
CI run on PR #512: FAIL
  eslint: 3 errors -- indent (2), quotes (1)
  prettier: 2 files unformatted
  typescript: clean

Review thread, single comment:

  "CI will fix the formatting on the next run after you apply
   the hook. One human comment: `parse_entries(raw)` is misleading
   -- it also mutates the cache, so the name says less than it
   does. `parse_and_cache_entries` or splitting the two jobs
   would both read better. Nit: batched as non-blocking."

  Formatting: zero human comments. Naming: one, where the tool
  could not judge.
```

This passes because the machine owns the mechanical layer completely, and the human comment is spent on the one finding no linter can make.

**Anti-example.**

```text
The same PR, reviewed by hand:

  14 comments: semicolons, quote style, import order, arrow
  function vs function keyword, two blank lines vs one, trailing
  comma, brace position, and "this could be a ternary".

  The formatter would have fixed every one of them in 900 ms.

  The author's misleadingly named function -- the actual risk in
  the diff -- is never mentioned, because the reviewer's budget
  went to the machine's job.
```

This fails because scarce human attention was spent where a script outperforms any human, and the finding only a human could make went unmade.

**Edge cases.**

| Case | Handling |
| --- | --- |
| Language without mature tooling | Adopt a minimal written style; automate what exists, review the rest lightly, revisit as tooling matures. |
| Generated or vendored code | Exclude from linting; style inside generated output is the generator's concern. |
| Deliberate deviation (readability, parity with a spec) | Require an inline rationale or lint directive; one comment, not a negotiation. |
| Formatting noise drowning logic diffs | Split formatting into its own PR (Law 2) so the logic diff is reviewable. |
| Team lacks agreement on rules | Decide rules in a separate proposal; reviews apply rules as written, they do not relitigate them. |
| Linter wrong on a judgment call (e.g., flags a necessary escape) | Use a scoped directive with a comment; the tool's blind spot is documented where it occurs. |
| New hire used to another house style | The rules apply from day one; migrating habits is onboarding, not per-PR debate. |
| Machine checks too slow for CI | Optimize the pipeline, never move style back into human review. |
| Rule conflicts between two tools | Fix the configuration as a team decision; do not let reviewers arbitrate per thread. |
| Monorepo with many languages | One toolchain per language and one CI job per toolchain; the law applies per language, not per repository. |
| Style rule that conflicts with a domain need | Fix the rule with a scoped override; the override is reviewed once, not on every PR. |

**Common mistakes.**

- Commenting style by habit while claiming the tool owns it; the habit is the violation.
- Disabling or weakening lint rules to pass a review, which trades a permanent guard for a temporary merge.
- Reviewing formatting on mechanical PRs that exist precisely to be format-only.
- Demanding style beyond what the tools enforce, which smuggles taste back through the "clarity" exit.
- Configuring the linter mid-PR to win an argument; rule changes are team decisions with their own review.
- Treating lint suppression comments as forbidden; a suppression with a reason is information, an unreasoned one is not.
- Debating tool choice inside PR threads; tool selection is a team decision with its own proposal and its own review.
- Reviewing the formatting of a formatting PR; a format-only change gets a spot-check of scope, not a line review.

**Signals you are violating this law.**

- More than a handful of review comments per PR address formatting, quoting, or import order.
- CI passes but review threads still argue about semicolons.
- Authors report that reviews "feel long" while post-merge defects trace to findings nobody had budget left to make.

**Related laws.**

- Law 1 (attention proportional) - the law exists to protect the attention budget from its cheapest drain.
- Law 4 (the author is not the code) - style arguments are status arguments; automating them removes the trigger.
- Law 11 (NITs labeled or omitted) - a style nit the tool can fix is omitted, not labeled.
- Law 13 (context) - mechanical noise in diffs and threads consumes the context budget with no detection return.
- Law 2 (small diffs) - format-only PRs keep logic diffs clean and reviewable.
- Law 12 (review latency) - machine checks are instant; human style comments are the slowest and least valuable feedback loop in the process.

## 9. Law 8: Tests are part of the change

<a id="law-08-tests-are-part-of-the-change"></a>

**Statement.** A change is not reviewed as done until its tests arrive with it: behavior changes carry tests that cover the behavior and its failure paths, and bug fixes carry a test that fails without the fix. "Tests will follow" is a claim, not a change.

**Origin and observation.** The test-first discipline descends from Kent Beck's work on Extreme Programming and test-driven development in the late 1990s, which made the failing test the unit of progress. Watts Humphrey's Personal Software Process required engineers to plan, run, and record their own unit testing as part of quality work a decade earlier. Published review guidance (including Google's) treats missing tests as a blocking finding. The one-line law here is folklore; the lineage is real.

**Why it works.**

- An untested change is an unverified claim. The reviewer can read the code and agree that it looks right, but "looks right" is exactly the standard testing exists to exceed.
- The failing test pins the defect. A bug fix without a test that fails before and passes after is a patch whose reason is documented only in prose, and prose rots.
- Tests are executable specification: they state the intended behavior in a form the machine checks on every future change, so the review's judgment keeps paying after merge.
- Reviewing tests catches wrong specifications. A test that asserts the buggy behavior would have passed forever; reading the test is how the review discovers the author fixed the wrong thing.
- Tests defend the boundaries the reviewer traced (Law 3): a boundary-level test encodes the contract, so the next author who breaks it gets a red build instead of a silent regression.
- Failure-path tests are the only systematic check of the paths nobody exercises in normal use: empty input, dependency failure, timeout, partial completion.
- Coverage numbers are a floor, not a target; the review's question is whether the tests would catch the regressions this change could cause, not whether the percentage moved.
- Tests carry intent across time better than comments, because they cannot lie silently: a comment that contradicts code is ignored, a test that contradicts code fails.
- The law closes the escape hatch of review-by-difficulty: hard-to-test changes usually signal design problems (Law 3), so "I couldn't test it" is itself a finding.
- Reviewing tests is cheaper than reviewing production incidents; both are reading, but only one of them is scheduled.

**How to apply.**

1. For every bug fix, require the regression test: it fails on the old code, passes on the new, and names the defect in its title.
2. For every behavior change, require tests at the boundary the change introduces: new endpoint, new table, new flag, new event.
3. Review the failure paths first: invalid input, dependency down, timeout, empty result, duplicate delivery. If no test exercises them, that is a WARN at minimum.
4. Check that tests assert behavior, not implementation: asserting a mock's return value or a private method's call count is testing the wiring, not the product.
5. Read the test for the claim it makes if the fix were reverted; if the suite would stay green on the old buggy code, the test is decoration.
6. Verify boundary data shapes: empty, one, many, maximum, negative, null, unicode, and malformed input have cheap tests that catch expensive defects.
7. Treat new flakiness as blocking; a suite that fails randomly trains the team to ignore red, which is how real regressions ship.
8. Do not demand coverage of generated or vendored code; demand coverage at the boundary where it enters the system.
9. When a change genuinely cannot carry tests (visual tweak, config flip), require the author to say so and record what was verified instead, and how.
10. Watch for tests changed alongside behavior: if assertions were weakened to make the suite pass, the change is hiding a regression from itself.
11. Prefer a few behavior-level tests over many implementation-level ones; test count is not test quality, and both are review subjects.
12. Review test names as contracts: "returns_403_when_tenant_mismatch" states a claim anyone can audit against the code.
13. If the author cannot test the behavior, propose the design change that makes it testable; untestability is a design finding, not a testing inconvenience.

**Good example.**

```text
Bug: invoice totals rounded down per line, so a 3-line invoice
     with cents drifted from the charged total.

Pull request #902: "Round at invoice level, not per line"

  invoice/service.py        |  8 +-
  tests/test_invoice_total.py | 34 +

  New test: test_total_rounds_once_after_summing_lines
    - builds a 3-line invoice with 0.005 cent remainders
    - asserts the invoice total equals the sum BEFORE rounding
    - on the old code this test fails (drift of 0.01 per 3 lines)

  Failure-path tests added:
    - test_total_with_zero_lines_returns_zero
    - test_total_with_refund_line_keeps_sign

  Verified against the staging fixture from ticket #3377 where
  the drift was first reported.
```

This passes because the fix travels with a test that fails without it, the failure paths are covered, and the review can audit the claim mechanically instead of trusting the prose.

**Anti-example.**

```text
The same bug, fixed the other way:

Pull request #903: "Fix invoice rounding"

  invoice/service.py | 8 +-

  No tests. Description: "Rounds at invoice level now. Reviewed
  the math twice, it's correct."

  Two sprints later a refund-line change re-introduces per-line
  rounding in a sibling function. The suite stays green, the
  drift returns for a week, and support finds it before the
  nightly reconciliation does.
```

This fails because the review approved an unverified claim; the regression it enabled was exactly the one the missing test existed to catch.

**Edge cases.**

| Case | Handling |
| --- | --- |
| Spike or prototype | Allowed without tests only when labeled, with the follow-up ticket naming the test debt (Law 3). |
| Visual or CSS-only changes | Screenshot or snapshot review where available; otherwise record what was manually verified and on which viewports. |
| Integration environments unavailable | Test what is testable locally; record the unverified integration points as explicit risks in the description. |
| Generated code | Test the generator and the boundary, not the output. |
| Performance changes | Benchmarks replace unit tests; require the measurement plan and the budget (Law 9). |
| Config or flag flips | Test both paths exist and the default is verified; a flag with an untested off-state is an untested change. |
| Migration scripts | Require a dry-run against a production-shaped fixture and a rollback test. |
| Author claims "the e2e suite covers it" | Check that it does for this behavior specifically; a suite existing is not a test existing. |
| Test-only PRs | Still reviewable: assertions can be wrong or weakened; a PR that only changes tests gets the same scrutiny of claims. |

**Common mistakes.**

- Approving on coverage percentage while the new behavior's failure paths are untested.
- Accepting tests that mirror implementation details, which break on refactor and prove nothing on defect.
- Allowing "tests in a follow-up PR" for behavior changes (Law 2 covers splitting, not splitting tests from behavior).
- Reviewing only the production code and treating the test diff as boilerplate.
- Letting snapshot tests approve by byte-diff alone; a reviewed snapshot is a contract, an unreviewed one is a shrug.
- Deleting or skipping flaky tests instead of fixing or quarantining them with an owner and a date.
- Writing the regression test after approval, when the fix's correctness has already been socially decided.

**Signals you are violating this law.**

- PRs whose test diff is empty and whose description does not say why.
- Tests that would pass on the pre-fix code if reverted, discovered by accident during a later refactor.
- Regression defects whose postmortems read "the change was reviewed but untested".

**Related laws.**

- Law 1 (attention proportional) - the test diff deserves real reading; it is where the change's claims live.
- Law 3 (design before syntax) - untestability is a design finding; tests sit at the boundaries design creates.
- Law 9 (hot path) - performance claims need benchmarks the same way behavior claims need tests.
- Law 10 (approval contract) - approving an untested change is signing an unaudited claim.
- Law 2 (small diffs) - splitting never separates tests from the behavior they cover.

## 10. Law 9: The hot path deserves the long look

<a id="law-09-hot-path-deserves-the-long-look"></a>

**Statement.** Code is not reviewed in the abstract but at a frequency: a small constant cost inside a path that runs millions of times per day is a production incident, while the same cost in a monthly report is a note. Find where the change sits on the frequency map before judging its efficiency, and spend the long look where the multiplications happen.

**Origin and observation.** Donald Knuth's 1974 note "Structured Programming with go to Statements" contains the famous warning against premature optimization -- and, in the sentence everyone omits, its complement: "we should not pass up our opportunities in that critical 3%." Gene Amdahl's 1967 law quantifies why: end-to-end speedup is bounded by the fraction of time spent on the path being improved, so the frequently executed path dominates everything. The review rule derived from both is folklore, but the arithmetic is not.

**Why it works.**

- Frequency is a multiplier. A 2 ms tax on a path called 50 times per request, 800 requests per minute, is 400 wasted seconds per minute; the same tax in a monthly job is invisible.
- Defect classes differ by temperature. Hot paths fail by saturation (connection pools, caches, GC pressure), cold paths by correctness; a reviewer applying cold-path standards to a hot path approves a standing denial of service.
- N+1 patterns are invisible per call and catastrophic in aggregate: one query that looks fine is a different defect when the loop runs per row of an unbounded set.
- Latency budgets are cumulative across layers. A change that adds 80 ms to a path already carrying 700 ms of budget converts the p95 from acceptable to breached with no single line looking wrong.
- Hot paths are where users are. Cold-path defects lose data or money occasionally; hot-path defects degrade every user's experience continuously, which is the difference between an incident and an era.
- The law disciplines the opposite failure too: Knuth's warning stands, and reviewers who demand micro-optimizations in monthly jobs are spending team attention on 3% of the payoff.
- Measurement beats intuition on both sides: intuition misses hot paths (they are usually boring code) and over-weights clever code (which is usually cold).
- Growth moves the map. A path that is cold today at 10k users is warm at 100k; the review asks where the change's frequency is going, not only where it is.
- Cache behavior lives on hot paths: a cache added without an invalidation story converts a latency defect into a correctness defect at the busiest possible moment.
- Budgets make performance a reviewed contract instead of a hope: a number in the description turns "seems slow" into a finding with a threshold.
- The multiplier disciplines review order too: a reviewer who checks frequency first spends the deep look once, on the path that matters, instead of uniformly on everything (Law 1).

**How to apply.**

1. Ask first: how often does this code run per request, per session, per day? If nobody can answer, that is the first finding -- the change sits on an unmeasured path.
2. Check the loop context of every added query, allocation, or network call; a per-row cost inside an unbounded loop is a BLOCK candidate regardless of its size.
3. For changed queries, require the plan: index used, rows scanned, and the growth story (what happens at 10x the data).
4. Verify payload sizes and serialization on hot endpoints; a convenience field that doubles the response is a budget spent without a decision.
5. Review cache keys, TTLs, and invalidation as correctness questions, not optimizations; a stale cache on an auth path is a security finding (Law 14).
6. For suspected hot paths, ask for a measurement against a stated budget: p50 and p95 before and after, on production-shaped data.
7. Review concurrency invariants where frequency meets parallelism: idempotency, locking, retry storms, and pool exhaustion.
8. Do not demand micro-optimizations in demonstrably cold paths; say "cold path, style is fine" and move on, which is the law applied in both directions.
9. Watch batch jobs that share code with request paths: the report query that also runs in the API inherits whichever review it got.
10. Treat migrations and backfills as hot paths of their own: they run once, but against every row, so per-row cost is the whole cost.
11. When the reviewer cannot estimate frequency, ask for the trace or metric that answers it; approving an unmeasured hot-path change is approving a bet.
12. Growth-plan findings are WARNs with an owner: "this is fine at current volume and needs a partition or archive plan by 10x."
13. Record hot-path review findings with their numbers; "slow" is a mood, "p95 412 ms against a 300 ms budget" is a finding.
14. Review shutdown and cleanup on hot paths: a leak that grows per request is a defect whose severity is set entirely by the multiplier.
15. When the change lowers cost (caching, batching), review what the saving breaks: staleness, ordering, and partial-failure behavior are the price of the fast path.

**Good example.**

```text
Review thread on the search endpoint:

  Reviewer: "This handler runs on the top query path (about 1.2M
   calls/day). The change adds a per-result license check that
   queries `licenses` by token -- that is an N+1 of size 25 on
   every search.

   Plan at current data: 25 x 3 ms = 75 ms added, on a path with
   40 ms of budget headroom.

   BLOCK (performance): batch the check into one query for the
   result set, or cache by token with a TTL and an invalidation
   story. Please attach p95 before/after on staging traffic."

  Author: "Batching it -- one IN query for the page's tokens.
   Plan check attached; p95 went 188 ms -> 174 ms."
```

This passes because the reviewer located the frequency first, computed the multiplier against the budget, and offered two acceptable repairs for the author to choose (Law 6).

**Anti-example.**

```text
The same change, reviewed the usual way:

  Reviewer: "Code looks clean, nice extraction of the checker.
   LGTM"

  The license check ships. Search p95 crosses the budget the
  same afternoon traffic peaks; the on-call spends the evening
  blaming the database, and the fix -- one IN query -- takes
  eleven minutes once someone profiles the path the review
  never looked at.
```

This fails because the review judged style and structure on a path whose only important property was frequency, and the one question that mattered went unasked.

**Edge cases.**

| Case | Handling |
| --- | --- |
| Cold path today, growth tomorrow | WARN with a growth threshold and an owner; do not block on a volume that does not exist yet. |
| Batch job sharing code with request paths | Review the code twice, once per context; the shared function carries both standards. |
| Micro-benchmark looks great, production does not | Trust the production-shaped measurement; synthetic benchmarks on toy data are a different defect class. |
| Reviewer cannot estimate frequency | Require the metric or trace before efficiency comments; unmeasured is unreviewed for this purpose. |
| Caching introduced for latency | Review invalidation as correctness first; a fast wrong answer outranks a slow right one on trust paths. |
| One-off migration or backfill | Per-row cost is the total cost; require a dry run with production-shaped row counts and a resumable design. |
| Optimization demanded in a monthly report | Refuse politely with the law's arithmetic; Knuth's warning applies to the reviewer too. |
| Hot path already over budget before the change | The change does not get a pass because the path was already broken; require "no worse" plus a ticket for the debt. |
| Frequency varies by tenant or plan | Review the max-frequency tenant, not the median; the budget is breached by the worst user, not the average one. |
| Hot path with no budget defined | The budget is the first finding; reviewing efficiency without a threshold produces opinions, not findings. |
| Multi-tenant isolation with quotas | Quotas turn frequency into a correctness topic; review what happens when one tenant saturates the shared path. |

**Common mistakes.**

- Reviewing efficiency by reading style: clean code on a hot path can be catastrophic, ugly code on a cold path can be fine.
- Demanding benchmarks with no budget, which produces numbers nobody can act on.
- Approving per-row work because the example dataset is small.
- Ignoring p95 and p99 because the median looks fine; queues and saturation live in the tail.
- Treating caching as a performance topic only, when its invalidation is a correctness and security topic.
- Optimizing the code the reviewer finds interesting rather than the code the users execute.
- Reviewing the hot path only after a complaint exists; the long look is scheduled at review time, not at incident time.
- Optimizing without measuring first, which trades a known cost for an unknown one and usually just moves the bottleneck.

**Signals you are violating this law.**

- Reviews of request-path changes contain no numbers, budgets, or plans.
- Post-merge latency incidents whose fixes are small enough that one traced review would have caught them.
- The phrase "it's fine, it's only N rows" appears in threads about unbounded loops.

**Related laws.**

- Law 1 (attention proportional) - frequency tells the reviewer where the long look buys the most.
- Law 8 (tests are part of the change) - performance claims need benchmarks as behavior claims need tests.
- Law 13 (context) - the frequency map is context the author must supply or the reviewer must demand.
- Law 14 (security outranks style) - cache and auth interactions on hot paths are security findings, not tuning notes.
- Law 3 (design before syntax) - per-row work inside the wrong structure is a design finding wearing a performance label.
- Law 12 (review latency) - hot-path changes deserve both the long look and the fast response; the two-phase protocol in section 17 resolves them.

## 11. Law 10: Approval is a contract

<a id="law-10-approval-is-a-contract"></a>

**Statement.** An approval records what the reviewer read, which standards they checked, and which risks they accept on the team's behalf. It is not a mood, a favor, or a speed bump: whoever approves stands behind the change in production, and the approval's words are what the postmortem reads.

**Origin and observation.** As a named law this is folklore, but the obligation it encodes is institutional: regulated software domains give formal review sign-off legal weight (DO-178C for airborne software and IEC 62304 for medical device software both require documented verification by identified reviewers), and open-source maintainership has long treated "Reviewed-by" trailers as reputational contracts. The engineering lesson is the same everywhere: the signature is the review's only durable artifact.

**Why it works.**

- Approval is the moment private judgment becomes team commitment; before it, findings are opinions, after it, they are standards the change met.
- Future readers inherit the approval, not the caveats that lived in the reviewer's head; an unrecorded assumption is a defect with a delayed fuse.
- Postmortems, audits, and on-callers reconstruct trust from the record: a precise approval tells them what was verified, and a rubber stamp tells them nothing was.
- The contract framing fixes the failure modes of politeness: "LGTM (didn't get to the migration part)" is not an approval, it is a disclosure of unaudited risk wearing approval clothing.
- It prices re-review correctly: a force-push after approval invalidates the contract, so the delta is what must be re-read (Law 2), not the whole PR again.
- It resolves the unblock temptation: approving to be kind is signing a risk someone else will live with, and the contract vocabulary makes that visible at the moment of choice.
- It makes conditional approvals impossible by definition; conditions are findings with severities (Law 6), and until they resolve, the correct artifact is "Comment" or "Request changes".
- It assigns accountability without blame: if the approved change causes an incident, the review record shows which risks were accepted and by whom, which is how processes improve instead of reviewers being punished.
- Contract discipline spreads knowledge: recording what was checked teaches the team what a full review covers, which is onboarding by artifact (Law 15).
- The signature raises the reviewer's own stakes honestly: reviewers read more when their names mean something, which is Law 1 expressed socially.
- The contract framing survives reviewer turnover: a precise approval note teaches the next reviewer what full coverage looks like, which is how standards outlive individuals.
- Approvals are the team's unit of auditability: "who approved the change that caused this" must have a factual answer with a scope attached.
- Coverage notes raise detection directly: reviewers who must write what they verified read differently than reviewers who must click a button.

**How to apply.**

1. Approve only what you read. State the coverage explicitly: "read fully: service and tests; skimmed: serializers; not reviewed: migration."
2. Record assumptions the approval rests on: "assumes the nightly job never runs concurrently -- verified against the scheduler config."
3. Resolve every BLOCK before approving; an approval with open blocking threads is a contradiction, and tools that permit it should not be trusted with it.
4. After new commits, re-review the delta and say what you re-checked; a silent approval survives a force-push only as a lie.
5. Distinguish the platform's three actions honestly: Comment means nothing is settled; Request changes means BLOCKs are open; Approve means the standards are met.
6. Conditional approval is not approval: "LGTM if you add the index" is a Request changes with polite phrasing; send it as one.
7. Never approve to unblock. If the team needs the merge before the review can finish, escalate for a recorded risk acceptance by an owner, which is honest and auditable (Law 6).
8. For bot dependency PRs, verify the changelog, the semver impact, and the advisory scan before approving; the bot's green check is input, not conclusion.
9. For reverts, verify the revert is exact and the incident's fix is tracked; a revert approval is a claim that the world returns to a known state.
10. Keep the approval note short but factual; a paragraph of "what I verified and what I accept" outperforms a novel of feelings.
11. Reviewers who cannot stand behind a change should say what specifically they cannot stand behind; "not comfortable" is a finding waiting for its evidence.
12. Team norm: approval notes survive in the PR record; if your note would embarrass you in the postmortem, it is not the note you mean.
13. Invalidate and re-approve when the requirement changes mid-review; approving against a moved target is a contract signed with fog.
14. For generated or AI-assisted changes, verify the intent independently; the approval certifies your verification, not the tool's confidence.
15. When the change depends on another open PR, name the dependency; a contract on a moving foundation states its foundations.
16. Keep the approval vocabulary consistent across the team -- same words for coverage, assumptions, and accepted risks -- so notes are comparable.

**Good example.**

```text
Approval note on PR #1188 (payments webhook):

  "Reviewed fully: webhook handler, signature verification,
   idempotency store, and the new tests. Skimmed: retry config.
   Not reviewed: the Terraform change (owned by infra in #1190).

   Verified: replay of 3 recorded production webhooks against
   staging; duplicate delivery handled; signature mismatch
   returns 401 without logging the payload.

   Accepted risks: retry jitter may delay settlement up to 90 s
   (documented in the runbook). No BLOCKs open.

   -- reviewer r2, standing behind this in prod."
```

This passes because the approval states its coverage, its evidence, and its accepted risks; the postmortem, if one ever comes, starts from facts.

**Anti-example.**

```text
The same webhook change, approved the usual way:

  Reviewer: "LGTM! (sorry, slammed today -- didn't get to the
   signature part, but your tests look solid)"

  Approved on Tuesday, merged on Tuesday. Three weeks later a
  replay attack ships forged events. The postmortem finds an
  approval on the record, no note of what was skipped, and a
  reviewer who cannot say what they verified.
```

This fails because the approval claimed assurance the review never produced, and the disclosure of the gap lived only where the record could not use it.

**Edge cases.**

| Case | Handling |
| --- | --- |
| Docs-only or comment-only changes | Fast approval is honest, but the approver still owns the claims the docs make. |
| Dependency bumps from bots | Approve after changelog, semver, and advisory review; never on green checks alone. |
| Revert PRs | Verify exactness and that the original defect's fix is tracked; an approval of a revert is a claim about state. |
| Force-push after approval | The approval is void; re-review the delta and re-approve explicitly. |
| Requirement changed mid-review | Re-confirm the target with the author; approve against the new requirement, not the old one. |
| Reviewer is the author (small teams) | Require a second reviewer for anything risky (Law 15); self-approval is a contract with yourself. |
| Team pressure to merge Friday | Escalate for recorded risk acceptance; the pressure is real, the silent approval is not a solution. |
| Partial re-review after updates | State the delta covered; "re-reviewed the webhook changes, earlier reads stand" is a contract update. |
| Approval as a gate ritual | If approvals are rubber stamps in practice, fix the review culture (Laws 1, 6); do not fix the rubber stamp. |
| Compliance requires a recorded reviewer for every change | The approval note doubles as the compliance artifact; keep it short enough to stay truthful under audit load. |
| Reviewer disagrees with the requirement itself | Approving an implementation is not endorsing the requirement; state both judgments separately. |

**Common mistakes.**

- Approving with open blocking threads because the platform's button allowed it.
- Treating approval as the reviewer's reward for finishing reading, rather than the team's record of assurance.
- Leaving coverage and assumptions in chat instead of the PR record, where the postmortem will not look.
- Re-approving after a large force-push with no new reading.
- Using "Approve" to mean "no strong feelings", which drains the word for everyone downstream.
- Reviewers accepting risks that belong to owners (cost, compliance, capacity) without routing the decision.
- Approving changes to systems the reviewer has never seen run, without saying so; fluency belongs in the coverage note.
- Using approval comments as a chat log; the approval is the contract, and the thread around it is not.

**Signals you are violating this law.**

- Approval notes in the team's history are mostly "LGTM" with no coverage statements.
- Postmortems repeatedly open with "the PR was approved" and stop there.
- Reviewers say "I assume it's fine" in chat about changes their names approve.
- When asked, reviewers cannot reconstruct what a past approval covered.

**Related laws.**

- Law 6 (blocking ownership) - the contract's first clause is that BLOCKs resolve or get accepted before the signature.
- Law 12 (review latency) - fast, honest partial responses beat slow, whole approvals that never arrive.
- Law 13 (context) - the approval records the context the judgment was made in.
- Law 15 (the second reviewer) - high-risk changes need two contracts, not one, because two readers sample different defect classes.
- Law 1 (attention proportional) - the approval is only as true as the attention behind it.
- Law 3 (design before syntax) - the approval note is where a design acceptance or rejection is recorded durably.

## 12. Law 11: NITs must be labeled or omitted

<a id="law-11-nits-labeled-or-omitted"></a>

**Statement.** A comment the author may apply or decline without discussion is optional polish, and optional polish is either labeled as a nit or not written. Unlabeled optional comments force authors to guess severity, and every wrong guess spends either wasted work or a real defect.

**Origin and observation.** The convention is documented in Google's and Chromium's published review guidance, which prescribes prefixing optional comments with "Nit:" so authors can apply or ignore them without negotiation; the practice is widespread open-source etiquette beyond those projects. As a law it is folklore, but it rests on measured ground: Bacchelli and Bird's 2013 study found that a large share of review comments never change the code, which is acceptable only when the comments were optional by design rather than mislabeled by accident.

**Why it works.**

- Severity is information. A thread of twelve unlabeled comments is a cipher; the author must either treat all twelve as blocking (burning the sprint) or guess which matter (burning the review).
- The BLOCK label only works while it is rare and true (Law 6). Nit inflation destroys it: authors who receive fake blocks stop believing real ones.
- Labeled nits hand the decision to the author, which is where optional polish belongs; blocking belongs to standards (Law 6), and the boundary between the two is the point of the label.
- Nit spam has a compounding cost: authors skim threads that burned them before, and the skim is how a labeled BLOCK eventually gets missed.
- Omission is often the better half of the law: a nit a formatter or linter will fix is noise by definition (Law 7), and the kindest comment is the one nobody had to read.
- The label protects the reviewer too: it marks the comment as opinion, so the reviewer is not committed to defending a preference as if it were a standard.
- Honesty about severity builds the calibration the whole system runs on (Law 15): teams that label precisely can disagree precisely.
- The law disciplines review volume: writing fewer, truer comments is a detection strategy, because attention per comment rises when comment count falls (Law 1).
- For authors, the label converts review from an exam into a menu; for reviewers, it converts taste into a gift the recipient can decline.
- The label also prices the reviewer's uncertainty honestly: "Nit:" often means "I have not verified this", which is information the author can use.
- Threads with labeled severities are skim-able; authors act on BLOCKs first and sweep nits in one commit, which shortens the whole cycle.
- The convention survives tooling differences: text labels travel across platforms, forks, and patches, where platform severity buttons do not.
- Omission is a detection tool: every nit not written leaves budget for a finding that matters, which is the law's quiet half (Law 1).

**How to apply.**

1. Prefix optional comments with "Nit:" and nothing else changes: the comment stays short, specific, and non-blocking by construction.
2. Omit nits the tooling will fix; if the formatter, linter, or compiler will handle it, the comment is noise and the tool is the right audience (Law 7).
3. Batch nits: one comment listing three optional polish items beats three comments competing with real findings for attention.
4. Never label a nit as BLOCK, and never bury a real defect inside nit phrasing; if the concern is real, promote it with evidence (Law 6).
5. If a "nit" turns out to hide a genuine defect, say so explicitly: "Promoting my earlier nit to BLOCK: the rename also changes the API shape, here is the caller that breaks."
6. As an author, apply or decline nits without discussion and say which; "declining the nit on naming -- the domain term is load-bearing" is a complete answer.
7. Do not label WARN-level risks as nits to avoid conflict; the vocabulary exists so you do not have to choose between candor and kindness.
8. When most of your review is nits, that is a finding about your review: either the change is near-perfect (say so) or your attention went to the wrong layer (Law 3).
9. Keep nit phrasing factual and kind: "Nit: `load_users` might read better as `load_active_users`" carries no verdict on the author.
10. A nit that expresses a repeated team preference belongs in a lint rule or a style guide entry, not in threads (Law 7).
11. Reviewers new to a codebase: mark uncertain suggestions as nits until you know the constraints; certainty is earned, labels are cheap.
12. If the platform has no severity labels, make the first word carry it ("Nit:", "Blocking:", "Question:") so severity survives copy-paste into any tool.
13. When you have more than a handful of nits, deliver them as one list under a single label, ordered by how much each would help.
14. Keep nit suggestions actionable: a nit that names the alternative can be applied in one keystroke; a nit that only complains cannot.
15. Re-read your thread before sending: if nits outnumber findings five to one, delete nits until the ratio says something you mean.
16. As an author, never fix a nit silently inside a blocking fix; separate commits keep the review's severity map intact.

**Good example.**

```text
Review thread on the report-builder PR:

  "BLOCK (correctness): the paginator drops the last page when
   total % size == 0. Repro: 100 rows, size 50 -- 'next' renders
   an empty page 2. Failing test attached in my last comment.

  Nit: consider `build_report` over `do_report` -- the current
   name reads like a placeholder. Optional either way.

  Nit: the log message says 'failed' for a case that is only
   'empty'. Optional."
```

This passes because severity is explicit: one finding must be fixed, two suggestions may be applied or declined, and the author can triage the thread in seconds.

**Anti-example.**

```text
The same PR, reviewed the usual way:

  "rename do_report -> build_report"
  "log message should say empty not failed"
  "add a blank line here"
  "this var name is too short"
  "paginator drops the last page when total % size == 0"

  The author fixes the four cosmetic items in one commit, misreads
  the fifth as the same class, and ships the paginator defect the
  next day. No label ever said which sentence was the incident.
```

This fails because the thread withheld its own severity map; the author's triage had no information to work with, and the review's most important sentence drowned in its least important four.

**Edge cases.**

| Case | Handling |
| --- | --- |
| Nit on the same line as a blocking finding | File them separately; a nit sharing a thread with a BLOCK inherits BLOCK urgency. |
| Nit that reveals a real defect on closer look | Promote explicitly with evidence and re-label; do not let the old label stand. |
| Author asks to fix all nits | Fine; record the decision so the thread shows the nits were optional, not silently mandatory. |
| Review culture where everything is a nit | Calibration problem: re-anchor severities with examples (Law 15); real BLOCKs must become rare and true again. |
| Style nits the tooling could enforce | Omit and file a lint rule instead (Law 7). |
| Author new to the team | Label even more carefully; newcomers apply every comment literally, including the optional ones. |
| Nit about a deliberate, documented choice | Omit it; relitigating a recorded decision in nit clothing is friction with no finding. |
| Platform lacks inline labels | Use prefixes in the text; severity must survive the tooling, not depend on it. |
| Nit storms on large PRs | Most are Law 2 and Law 7 failures wearing this law's clothes; split the diff and automate the style. |
| Nits applied by hand that tooling could apply | Prefer tooling; if the tool cannot do it yet, the nit is a tooling ticket wearing a comment. |
| Nit raised during a security review | Keep the security thread clean; file the nit separately so the BLOCK stays legible (Law 14). |
| Author declines a nit the reviewer feels strongly about | Escalate only if it is actually a standard; otherwise the decline is the decision the label promised. |

**Common mistakes.**

- Using "Nit:" as a softener for findings the reviewer actually believes are blocking; that is dishonesty in both directions.
- Marking real risks as nits to keep the thread friendly, which converts candor into a trap for the author.
- Writing unlabeled one-word comments ("rename this?") whose severity only the author's paranoia can determine.
- Burying the one BLOCK in a list of nits "to keep things positive", which is the exact failure the label exists to prevent.
- Authors treating every comment as a command and burning review cycles on optional polish under deadline.
- Reviewers defending nits as if they were standards, spending thread goodwill on preferences.
- Labeling tone ("Nit: maybe consider possibly...") instead of severity; hedging is not labeling, and the author still cannot triage.
- Using "Nit:" on every comment to seem low-maintenance while expecting all of them applied.
- Treating the author's nit declines as rudeness; the label is an offer, and offers can be declined.

**Signals you are violating this law.**

- Authors ask "which of these comments actually matter?" in most threads.
- Review comment counts per PR are high while the fraction that changes code is low.
- A real defect recently shipped inside a thread full of cosmetic comments.
- Threads routinely mix mandatory and optional comments with no markers, and merge commits mix them the same way.

**Related laws.**

- Law 6 (blocking ownership) - the label vocabulary is what keeps BLOCK rare, true, and meaningful.
- Law 7 (style belongs to machines) - the strongest nit is the one the formatter made unnecessary.
- Law 4 (the author is not the code) - unlabeled nitpicks are the most common accidental personal attack in reviews.
- Law 1 (attention proportional) - fewer, truer comments raise detection per comment.
- Law 13 (context) - a labeled thread is a map; an unlabeled one is a puzzle the author solves with guesses.
- Law 14 (security outranks style) - nits sit at the bottom of the triage order, and the label is what keeps them there.

## 13. Law 12: Review latency kills momentum

<a id="law-12-review-latency-kills-momentum"></a>

**Statement.** A review that arrives late costs more than a review that arrives fast: work in progress stacks up, branches diverge, the author's context evaporates, and the eventual feedback lands on code the author can no longer hear. Speed of response is a detection property of review, not a courtesy.

**Origin and observation.** The effect is empirical. Bacchelli and Bird's 2013 study documented how delay and batching degrade review usefulness; Google's engineering-productivity research has repeatedly identified slow review turnaround as a leading drag on developer velocity, and their published guidance asks reviewers to respond within about one business day. The one-line law itself is folklore, but every queueing diagram in an engineering dashboard tells the same story.

**Why it works.**

- Latency multiplies work in progress. An author waiting on review starts the next change, then the next; three open changes mean three future review debt payments at once (Law 2 inverts: authors batch bigger PRs to amortize waiting, which lowers review quality further).
- Branches diverge while diffs wait. A rebase after a week of main's movement can invalidate the review that was pending, so the review cost is paid twice.
- Context evaporates. The author who wrote the change on Monday is a different reader on Friday; findings arrive at a person who must reconstruct their own reasoning (Law 13, mirrored).
- Conflicts multiply with wall time: the longer a change waits, the more likely another change lands on the same files and turns comments into merge conflicts.
- Feedback arrives when it can no longer be heard. A finding on Monday is a fix; the same finding on Thursday, phrased identically, is an interruption of a different task and a demotivator.
- Latency converts review from a gate into a queue, and queues teach avoidance: authors route around slow reviewers, approvals migrate to whoever answers, and the calibration of who reviews what decays (Law 15).
- Fast first responses are cheap and honest: "reviewing today, deep pass tomorrow" costs one sentence and buys the author a plan.
- Partial answers now beat complete answers never; a thread that starts early accumulates understanding in parallel with the author's availability.
- Stale reviews are re-read reviews: the reviewer returns after days and must rebuild the context they already paid for once.
- The team's throughput metric is honest about this: cycle time from PR open to merge is the one number where review latency cannot hide.
- Latency asymmetry poisons norms: one chronically slow reviewer makes the whole process feel optional, and optional gates are skipped (Law 10).

**How to apply.**

1. First response within hours on a business day, even if the response is "I have this; design pass by 15:00, deep pass tomorrow morning."
2. Never let a PR sit in silence; if you cannot reach it today, hand it off or say when you will, and update the thread if the plan changes.
3. Do not wait for the uninterrupted hour; two focused passes on consecutive days outperform one mythical block of time that never comes.
4. Review after CI passes, and make CI fast; a review requested before green is a review that will be interrupted.
5. Authors: ping once after a day of silence with the context needed to start ("the risky part is the migration, the rest is mechanical"), and escalate to the team lead after the norm's window passes.
6. Stagger review load explicitly; a reviewer with five open reviews is a queue with a name, and handing two off is faster than letting all five age.
7. Prefer async review, then escalate to sync: a fifteen-minute pair pass resolves what three days of comments cannot.
8. Reply promptly during the thread as well; a review that pauses mid-thread for two days strands the author mid-fix.
9. Measure the right numbers: time to first response, time to decision, and review round count; celebrate improvements, and use them to staff review capacity.
10. Time-zone teams define a follow-the-sun norm: the reviewer in the next zone takes the first pass, and the originating zone does the deep pass.
11. Emergencies are scheduled, not ignored: for deep security reviews, book the slot when the PR opens and publish the date in the thread.
12. Weekend and after-hours norms are team decisions made explicitly, not defaults produced by guilt.
13. When latency is chronic, fix capacity or standards (smaller PRs, reviewer rotation, automation of the shallow layers), not the reviewer's conscience.

**Good example.**

```text
10:07  Author opens PR #1402 (auth change, 340 lines) and pings
       the on-duty reviewer.

10:22  Reviewer: "Taking this. Plan: design and auth-flow pass by
       13:00, trace of the token refresh logic and the tests
       tomorrow morning. @author the migration is the part I will
       look hardest at."

12:50  Reviewer posts design findings (2 WARNs on key rotation)
       and confirms the rest of the shape is sound.

09:15  Next day: deep pass, one BLOCK on the refresh race, traced
       with a repro and a suggested fix sketch.

11:00  Author pushes the fix; reviewer verifies the delta and
       approves with a coverage note.

Total: 25 hours open-to-merge on a risky change, with the author
never waiting more than 15 minutes for a signal about the plan.
```

This passes because every gap carries a stated plan; the author always knew when the next signal was coming and could plan their own work around it.

**Anti-example.**

```text
Monday   PR #1403 opened, review requested.
Tuesday  Nothing. Author starts the next change anyway.
Thursday Reviewer returns: 22 comments, including a design
         objection that requires restructuring.
Friday   Author, now two changes deep, rebases #1403 against a
         main that moved; three of the comments now apply to code
         that no longer exists.
Next Tue The re-review finds two new defects introduced by the
         rebase. The design objection is resolved by a discussion
         that could have been held Monday for the cost of a call.
```

This fails because every day of silence raised the cost of the same review: the rebase, the stale comments, the second defect find, and the author's attention spent somewhere else entirely.

**Edge cases.**

| Case | Handling |
| --- | --- |
| On-call incident interrupts the reviewer | Hand off immediately with a status note; latency is owned by the team, not the individual's calendar. |
| Deep security or compliance review needed | Book the slot when the PR opens; publish the date in the thread so the author can plan. |
| Time zones spread the team | Follow-the-sun first pass; the deep pass returns to the author's working hours. |
| Reviewer on vacation | Their queue is redistributed by default, not held "until they are back". |
| Author unresponsive after findings | Timebox: after the norm window, decide with the team lead -- merge with recorded risks, or close and re-land later. |
| Huge diff nobody claimed | Law 2 applies; splitting is also the latency fix, because pieces get claimed and reviewed in parallel. |
| Holiday weeks and geographies | Norms are published per team; silence during an agreed holiday is not a violation. |
| Tooling delays (CI slow, platform outage) | Fix the tooling latency and say so in the thread; invisible delays still cost author trust. |
| Chronic latency by one team | Treat as a capacity or standards problem in planning, with a number attached, not as a personal failing. |

**Common mistakes.**

- Treating review speed as the reviewer's private virtue rather than a team property with norms and numbers.
- Batching replies at the end of a long review instead of streaming findings as they are found.
- Opening a review in a spare moment, getting two files deep, and abandoning it silently.
- Reviewing from notifications over days, which is latency and incoherence at once (Law 1).
- Authors batching large PRs specifically to amortize waiting, which deepens the queue the batching created.
- Using "busy" as a standing reason without redistribution; busyness is a scheduling input, not a policy.

**Signals you are violating this law.**

- Median time to first review response exceeds a day on ordinary business days.
- Authors describe waiting for review as the main blocker in retrospectives, repeatedly.
- Rebases and stale-comment rework show up as a regular line item in PR histories.

**Related laws.**

- Law 1 (attention proportional) - attention decays over stale threads; fast review spends attention where it still compounds.
- Law 2 (small diffs) - small diffs are also fast diffs; splitting is the queue fix, not just the quality fix.
- Law 10 (approval contract) - approvals that arrive stale are contracts signed with a moving pen.
- Law 13 (context) - latency destroys the reviewer's and the author's context symmetrically.
- Law 15 (second reviewer) - parallel independent reviews are also a latency tool when done concurrently.

## 14. Law 13: Context is the reviewer's scarcest resource

<a id="law-13-context-is-the-reviewers-scarcest-resource"></a>

**Statement.** A reviewer must reconstruct the requirement, the architecture, and the history behind a change before judging it, and that reconstruction -- not line reading -- is what consumes the budget. The change description is context supply; a diff without it is a puzzle the reviewer solves by guessing.

**Origin and observation.** The mechanism is cognitive load theory, formalized by John Sweller (1988) on the foundation of George Miller's working-memory limits (1956): performance degrades sharply when the problem exceeds what working memory can hold, and expertise is largely the management of that limit. Applied to review -- where the reviewer was absent from every design conversation -- the folklore conclusion is direct: attention (Law 1) is spent first on rebuilding what the author already knows, and only the remainder finds defects.

**Why it works.**

- The reviewer starts knowing almost nothing the author knows: why now, what constraint binds, what was tried and rejected, what the requirement's edge cases are. Reconstruction precedes judgment.
- Overloaded reviewers do not produce more findings; they produce wrong approvals. Past the load limit, the reader pattern-matches to "looks plausible" and signs.
- Missing context manufactures false verdicts: a comment that looks like rigor ("why not cache this?") is often a question the design already answered somewhere the reviewer never saw.
- The description is a context cache the author writes once and every reviewer reads; a good description transfers an hour of tribal memory for thirty lines of text.
- One-topic changes minimize reconstruction (Law 2): the reviewer holds one requirement, one architecture slice, one history.
- Reviewers who state their assumptions make missing context visible: "I'm assuming orders are immutable once shipped" converts a private guess into a checkable claim.
- Asking for a walkthrough when reconstruction cost exceeds review cost is not weakness; it is budget arithmetic (Law 1).
- Context asymmetry explains the two classic review failures: approving what the author explained well and rejecting what the author explained badly, regardless of defect count.
- The requirement is the anchor for every severity judgment: the same code is a BLOCK against a payment requirement and a NOTE against a prototype (Law 14, Law 6).
- Screenshots, traces, and repro steps are context densified: one captured query plan replaces twenty comments reconstructing it.
- A reviewer without context is a different defect generator: they flag style (which needs no context) because style is all they can judge, which is Law 7's failure in reverse.
- Context artifacts compound: a good description becomes the incident doc's source, the onboarding example, and the next author's template.
- The law explains why domain experts review faster: their reconstruction is cheaper, which is also why their coverage must be stated (Law 10) rather than assumed.

**How to apply.**

1. As an author, write the description for a competent stranger: what changes, why now, what was intentionally left out, what the riskiest part is.
2. Link the requirement, the design doc, the incident, or the ticket; the reviewer must be able to reach the "why" without asking.
3. Put the map in the description: the three files that matter, the one file that does not, and where the failure paths live.
4. State constraints the reviewer cannot see: "the scheduler guarantees no concurrent runs", "tenants can rename themselves mid-session".
5. As a reviewer, read the requirement and the description before the diff (R-REV-01 in the catalog), and refuse to guess silently: ask when the why is missing.
6. State your assumptions explicitly in the thread so the author can correct them cheaply ("assuming sessions never outlive their job").
7. One topic per PR, and when a diff mixes topics, ask for the split rather than reviewing through the noise (Law 2).
8. When reconstruction cost exceeds the change's risk, request a fifteen-minute walkthrough; it is the highest-yield context purchase available.
9. Capture context as artifacts: paste the plan, the profile, the screenshot, the failing log. Context in prose evaporates; context in the thread is auditable.
10. Reviewers new to a subsystem: spend the budget on a guided tour once, and then review that subsystem for months at a discount.
11. Authors: do not hide the ugly part. Pre-disclosing the known-weak spot ("the error branch is thin, here is why") converts a future confrontation into a recorded decision.
12. When the description is missing, ask for it before reviewing; a review built on guesses is a finding generator pointed at random.
13. At merge time, record the context the approval rested on (Law 10); the next reader inherits the review's context, not just its verdict.
14. Review the description itself as an artifact: a description that could not brief a stranger is a WARN before any code comment exists.
15. When context lives in a meeting, write the meeting's conclusions into the thread; decisions that exist only in memory are decisions that did not happen.

**Good example.**

```text
PR #1777 description (written for a stranger):

  "What: move coupon validation from checkout render to the cart
   service. Why: requirement #2210 -- coupons must validate for
   API clients, which never render checkout.

   Riskiest part: cart-service/validate.py, the expiry branch.
   The error branch is thin: validation is retried by the client,
   so we chose fail-fast over detail. Deliberate; happy to add
   codes if you disagree.

   Not changed: checkout render still shows cached discount text;
   the mismatch window is < 2 s and covered by a test.

   Test plan: fixture from incident #44 (expired coupon accepted)
   included; API-client path covered in tests/test_cart_api.py."
```

This passes because the description transfers the requirement, the risk map, the deliberate tradeoff, and the test plan; the reviewer starts judging instead of excavating.

**Anti-example.**

```text
PR #1778: "please review"

  12 changed files, no description, no links. The reviewer
  guesses it is a refactor, approves the mechanical parts, and
  asks one question about an odd branch.

  The odd branch was the fix for incident #44 -- expired coupons
  must fail fast for API clients. The reviewer's approval, based
  on a wrong reconstruction, covered the change's riskiest claim
  without ever seeing it.
```

This fails because the review was performed against a context the author kept in their head; the approval certified a different change than the one that merged.

**Edge cases.**

| Case | Handling |
| --- | --- |
| Urgent fix with no time for description | Merge with a minimal note, then write the full context into the merge record the same day; the debt is dated, not denied. |
| Author on vacation after opening the PR | Reconstruct from tickets and history, state assumptions as assumptions, and hold verdicts that depend on unverified guesses. |
| Legacy subsystem with no documentation | Time-box the archaeology; review what is knowable and mark the unknowable explicitly rather than approving past it. |
| Contract-first changes | The spec is the context; review the spec diff before the implementation diff. |
| Reviewer is the only expert available | Their reconstruction is cheap; pair them with a novice reviewer so the context purchase transfers (Law 15). |
| Long-running PR across sprints | Re-state context in the thread after long gaps; the description was written for a reader who no longer exists. |
| Description exists but contradicts the diff | That is a finding before any other: the change does not do what it says, and everything else waits. |
| AI-generated implementation | Verify the stated intent independently; generated changes carry confident descriptions and unverifiable claims (see collestro-secure gate). |
| Reviewer with partial context comments anyway | Acceptable if labeled ("commenting on the handler only; I have not read the scheduler"), which is honesty, not guessing. |
| Context lives in a private channel | Move the decision into the PR thread in summary form; private context is unauditable context. |
| Reviewer holds more context than the author | Rare but real after reorgs and returns; state the extra context as linked facts, not as authority. |

**Common mistakes.**

- Reviewing the diff with the author's verbal explanation in the room but not in the record; the record is what merges.
- Authors writing descriptions that restate the diff ("adds a function") instead of the intent ("closes the coupon replay window").
- Reviewers guessing intent silently and converting guesses into verdicts.
- Treating "ask the author" as the context plan; every question is a latency cost (Law 12).
- Giant PRs whose descriptions describe one of the four things they actually do.
- Reviewers skipping the linked requirement because the diff is small; small diffs of big contracts are the most context-hungry changes of all.
- Writing the description after review feedback arrives, when it becomes a defense instead of a map.
- Reviewers filling description gaps with their own assumptions and reviewing against those; the gap is the finding.

**Signals you are violating this law.**

- Most PR descriptions on the team are one line or empty.
- Review threads open with three questions of the form "why is this...?" that a linked ticket would have answered.
- Approvals and reverts cite different understandings of the same change.

**Related laws.**

- Law 1 (attention proportional) - reconstruction is the tax attention pays before it can find anything.
- Law 2 (small diffs) - one topic per change is a context strategy, not just a size policy.
- Law 3 (design before syntax) - the requirement is the only lens that makes shape judgments possible.
- Law 12 (review latency) - staleness destroys context on both sides of the review.
- Law 10 (approval contract) - the approval records the context the judgment stood on.

## 15. Law 14: Security findings outrank style findings

<a id="law-14-security-findings-outrank-style-findings"></a>

**Statement.** Findings are triaged by risk, not by taste or by the order the reviewer happened to read: a security defect with a reachable exploit path blocks merge ahead of every aesthetic and ergonomic concern, and style findings never delay a security fix.

**Origin and observation.** The ordering is standard risk practice. CVSS, maintained by FIRST since 2005, formalizes severity as a function of exploitability and impact; MITRE's CWE catalogs the recurring defect classes that reviewers hunt; threat-modeling methods such as STRIDE organize where to look. The adage itself is folklore, but it encodes the same arithmetic the frameworks do: a style defect annoys once, a security defect is exploited whenever an attacker chooses, at a cost the attacker does not pay.

**Why it works.**

- Asymmetry of initiative: the team fixes defects on a roadmap; attackers fix nothing and probe continuously. A reachable injection flaw nullifies every feature stacked above it, no matter how well formatted.
- Exploitability times impact is the honest unit. A style miss costs a reformat; a broken object-level authorization check (CWE-639) costs every tenant's data, once, irreversibly.
- Review is the last cheap control. After merge, the same finding costs a hotfix, a rotation of leaked credentials, and a disclosure letter; before merge, it costs one comment (Law 1's economics at their steepest).
- Security findings are blocking by nature because their fixes are usually small and their risks are usually large: parameterized queries, session checks, and secret handling are seconds of work.
- The ordering disciplines triage vocabulary (Law 11, Law 6): security findings are BLOCK with evidence, never NOTE with hope.
- It prevents the two review cultures that both fail: one that ranks everything by elegance, and one that treats security as someone else's pipeline stage.
- Server-side ownership is the recurring mechanism: authorization, validation, and rate limits enforced only in the UI or client bundle are findings regardless of how correct the server code looks.
- Trust boundaries are where the law concentrates attention: every crossing from user input to interpreter (SQL, shell, path, template, header, script context) is a candidate finding worth the long look (Law 9).
- Dependency risk is review scope: a new dependency imports its own CVE history, and the advisory scan is as much a review artifact as the test run.
- The law is bounded honestly: theoretical findings with no reachable path are documented accepted risks, not drama; exploitability analysis is what separates a finding from security theater.
- The ordering disciplines reviewer attention: security passes use a fixed checklist of trust boundaries, so the deep look lands on a small, learnable set of questions (Law 1).
- Security findings are the rare class where bluntness serves the author: an evidenced, labeled block reads as protection, not aggression (Law 4, Law 5).

**How to apply.**

1. Triage in a fixed order: security, then correctness, then performance, then accessibility, then style. A lower-priority finding may be filed while a higher one is open, but never used to close it.
2. Treat every input as hostile at the trust boundary: validate type, length, range, and shape server-side, and validate authorization per object, not per route.
3. Check the six crossing surfaces on every relevant change: SQL composition, shell arguments, filesystem paths, template rendering, response headers, and script/markup contexts.
4. Hunt secrets as a class: keys in code, tokens in logs, credentials in error messages, bundled API responses that leak server config.
5. Verify authorization server-side and per object: a tenant ID from the payload is a finding; a tenant ID derived from the session is a design (Law 3).
6. Check error paths for information leakage: stack traces, query text, internal IDs, and library versions in responses to untrusted callers.
7. For dependency changes, review the advisory scan, the semver jump, and the changelog's security section before approving (Law 10).
8. Block with evidence and a class label: "BLOCK (security, CWE-89): `user_id` is interpolated into the query; parameterize and add a forged-tenant test."
9. Run the exploitability test before blocking on theoreticals: name the attacker, the entry point, and the impact. If you cannot, the finding is a WARN with the analysis attached, not a shrug.
10. Record accepted security risks in writing with an owner and a review date; a risk accepted silently is a risk discovered by an attacker (Law 10).
11. Security fixes outrank style in scheduling too: a PR that fixes an injection defect does not wait behind formatting on the same files (Law 7 inverts here, deliberately).
12. Keep the security pass proportional: threat-model the significant changes (new trust boundary, new auth path, new external input), scan everything, panic about nothing without evidence.
13. Feed the loop: recurring security findings become lint rules, secret scanners, and framework defaults, so the review layer stops paying for what automation catches for free (Law 7).
14. Review data deletion and retention paths with the same weight as auth paths; deletion defects are security defects with a compliance clock attached.
15. Check logging as a security surface: what is logged, at what level, with which fields, and what an attacker learns from a single log line.

**Good example.**

```text
Review thread on the reporting endpoint:

  "BLOCK (security, CWE-89 / broken access control, CWE-639):
   `create_report()` takes `tenant_id` from the request body and
   interpolates it into the SQL filter. Two defects in one line:
   injection surface and cross-tenant read.

   Repro: POST /reports with tenant_id of another tenant returns
   their invoices (verified on staging with account B against
   account A).

   Fix: derive tenant_id from the authenticated session, move the
   query to the parameterized repository call, add a test that a
   forged tenant_id returns 403. All small; the rest of this PR
   is fine and I have no other findings."
```

This passes because the finding names the class, shows the exploit, and pairs the fix with a test; the style observations the reviewer might have made are absent, not because they were forgotten but because the law ranks them out of the way.

**Anti-example.**

```text
The same endpoint, reviewed the usual way:

  "Small note: this query could use a repository method for
   consistency. Otherwise clean, LGTM!"

  The interpolated tenant_id ships. A customer discovers the
  cross-tenant read before any attacker does, this time. The
  postmortem finds the review saw the exact line, praised its
   neighborhood, and ranked the finding that mattered below a
  naming preference.
```

This fails because triage by familiarity replaced triage by risk; the reviewer's only comment was the one the law ranks last.

**Edge cases.**

| Case | Handling |
| --- | --- |
| Theoretical finding, no reachable path | Document as accepted risk with the exploitability analysis attached; do not silently NOTE it away, do not dramatize it to BLOCK. |
| Scanner flags a vulnerable pattern | Verify reachability before blocking; false positives are common and cost reviewer credibility (Law 15). |
| Internal-only tooling | The threat model still applies; "internal" is a network claim, and networks change (Law 13: state the assumption). |
| Prototype or spike endpoints | Still block on authorization; prototypes get labels (Law 3), not exemptions from trust boundaries. |
| Security fix blocked by process latency | Escalate; law 12's norms bend for security findings by explicit team decision, and the bend is recorded. |
| Framework claims to prevent the class | Verify the claim for this usage; framework defaults have exceptions, and the exception is the finding. |
| Secrets already committed | The review blocks the merge and opens rotation; a rotated credential is the only closed finding of that kind. |
| Disagreement on severity between reviewers | Strictest evidence-backed rating holds until an owner relaxes it (section 17, Law 15). |
| Compliance-mandated exceptions | Record the exception, the owner, and the expiry; compliance without a date is a finding with a delay fuse. |
| Fix requires a change the author cannot ship | BLOCK the usage, not the framework: containment, disablement, or a documented compensating control. |
| Security review requested after design approval | Late is still required; record that the design gate was missed in the finding's process notes. |

**Common mistakes.**

- Demoting security findings to NOTE "to keep the review friendly", which trades trust for comfort at the worst exchange rate in engineering.
- Raising security findings without exploitability analysis, which trains the team to ignore the label that must stay credible.
- Reviewing authorization at the route level only; object-level checks are where cross-tenant reads live.
- Trusting client-side validation or UI-gated endpoints; the server is the only place a check exists.
- Treating dependency bumps as mechanical (Law 2's protocol) while skipping the advisory review that is the actual risk.
- Approving with open security findings because the team "will harden it later"; later is where attackers live.
- Scanning for vulnerability keywords instead of tracing data flow from input to sink; keyword lists age, flow traces do not.
- Assuming tests prove security; a test proves the case it names, and attackers specialize in the cases it does not.

**Signals you are violating this law.**

- Review threads rank findings by ease of fixing rather than by impact.
- Security findings appear in threads as afterthoughts ("btw, is this safe?") rather than as labeled, evidenced blocks.
- Post-merge security incidents whose fixes were visible, small, and unranked during review.
- Security findings arrive only from scanners, never from human tracing, across many reviews.

**Related laws.**

- Law 6 (blocking ownership) - security findings block with standards and evidence; the author owns the fix as always.
- Law 9 (hot path) - trust boundaries on hot paths concentrate both laws at once; frequency multiplies exposure too.
- Law 11 (NITs labeled or omitted) - the severity vocabulary is what makes "security outranks style" executable.
- Law 15 (the second reviewer) - a security-focused second reviewer samples a defect class a style-focused pass never will.
- Law 10 (approval contract) - an approval with open security findings is a contract the reviewer cannot stand behind.
- Law 13 (context) - the threat model is context; an unnameable attacker means the security pass has not really started.

## 16. Law 15: The second reviewer changes the outcome

<a id="law-15-the-second-reviewer-changes-the-outcome"></a>

**Statement.** A second independent reviewer does not duplicate the first; they sample different defect classes, de-bias the first reader's calibration, and spread the knowledge that keeps a module from having a single point of human failure. For high-risk changes, one reviewer is a sampling error with a name.

**Origin and observation.** The mechanism has three checkable roots. Fagan's inspection process assigns multiple roles -- moderator, recorder, checkers -- precisely because different inspectors find different defects. Medicine's independent double-reading in radiology and pathology measurably raises detection rates over single reads. And the "truck factor" research (Avelino and colleagues, 2015-2016) quantified the risk of knowledge concentrated in one or two people per module. The bus-factor name is folklore; the sampling logic is not.

**Why it works.**

- Detection is sampling (Law 1), and two independent readers sample twice. Their defect classes overlap less than intuition suggests: one reader traces state, the other reads contracts; neither finds what only the other's angle exposes.
- Independence matters before discussion. A second reader who sees the first's comments anchors on them and finds little else; the independent first pass is where the value lives.
- The second reviewer calibrates severity. Grade inflation (approving everything) and grade deflation (blocking everything) are both single-reader failure modes, and a second opinion exposes both.
- Knowledge spreads. Modules reviewed by a rotation of two or three people survive vacations, departures, and reorgs; modules reviewed by one person do not, which is the truck factor with a calendar attached.
- Disagreement is information. When two careful reviewers disagree on severity, the standard itself is ambiguous, and the disagreement is the cheapest possible discovery of that (Law 6).
- The second reviewer defends the first: a lone reviewer who approves a bad change under pressure has no witness; two reviewers who both read it can state what was covered (Law 10).
- Fresh attention is real attention: the second reader arrives without the first reader's fatigue, familiarity, or history with the author (Law 4).
- Complementary assignment beats duplication: "you take the security pass, I take the design pass" samples two classes in the same minutes that two generic passes would spend sampling one.
- Rotation prevents the reviewer-author monoculture: the same reviewer-author pair on every PR develops private standards, private shortcuts, and private blind spots that no process audits.
- The law's cost is real and bounded: it is reserved for high-risk changes, which is what makes it affordable and what makes skipping it on ordinary changes honest rather than lazy.
- The second reviewer also slows the corruption of the first: normalization of deviance -- the slow drift of what gets approved -- needs a second data point to be visible.
- Independent passes are cheaper than they look: the comparison is fifteen minutes, and the merged findings are worth more than the minutes cost (Law 1).

**How to apply.**

1. Define the high-risk list explicitly: authentication and authorization, schema migrations, payments and billing, cryptography, permission models, data deletion, and anything crossing a trust boundary for the first time.
2. Require two independent reviewers there: both read the diff before any comment is visible to the other, then compare findings.
3. Assign complementary roles for the deep pass: one reviewer takes design and contracts (Law 3), the other takes security and failure paths (Law 14); record who took which.
4. Rotate reviewers across modules; a module whose PRs are always reviewed by the same pair is accumulating silent risk (Law 13).
5. When reviewers disagree, resolve by evidence first, standard second, owner third: compare findings, name the standard in question, and escalate to the module owner with both positions written down.
6. Do not let the second reviewer rubber-stamp the first's verdicts; if their pass produces no new findings, ask which files they read and record that (Law 1's honesty clause).
7. Bot approvals and tool checks are inputs, not the second reviewer; they sample zero judgment classes.
8. For genuinely scarce teams, stage it: first reviewer now, second reviewer async within the norm's window (Law 12); independence is required, simultaneity is not.
9. Use the second pass to de-escalate: when the first review is contentious, the second reviewer's independent read either corroborates the findings or retires them with evidence.
10. Keep both approvals on the record with coverage notes (Law 10); two vague approvals are one vague approval with extra steps.
11. Cross-team second review for changes that cross system boundaries; the owning team is the wrong only sample for a contract other teams must live with (Law 3).
12. Train the rotation deliberately: novices second-review with a senior's findings hidden until after their pass, then compare -- the delta is the fastest calibration lesson that exists.
13. Audit the distribution quarterly: a heatmap of reviewer-per-module is the truck-factor dashboard, and it needs a number and an owner like any other risk.
14. Record the two passes separately before comparing; a merged notes document destroys the independence the practice exists to buy.
15. When the second pass repeatedly finds nothing, audit the assignment: same-angle double review is cost without sampling benefit.

**Good example.**

```text
PR #2003 (new permission model, 610 lines). Team norms mark
permission models as two-reviewer changes.

Pass 1 (independent, parallel):
  r1 (design pass): contracts and migration -- 2 BLOCKs on
  backfill ordering; coverage note names the files read.
  r2 (security pass): authorization paths -- 1 BLOCK on a default-
  allow branch, 1 WARN on role-deletion audit logging.

Comparison: no overlap in findings. The four findings are merged,
the standard for the default-allow branch is confirmed with the
module owner, and both reviewers re-verify the delta before
approval.

Postmortem insurance, one quarter later: when a permission edge
case surfaces, the review record shows which classes both readers
covered and which (the audit path) only one did.
```

This passes because independence produced four findings no single reader found, the coverage is on the record, and the module's knowledge now lives in two heads instead of one.

**Anti-example.**

```text
The same PR, reviewed the usual way:

  Senior reviewer approves in 40 minutes, having reviewed every
  permission-model change for two years.

  Second reviewer opens the PR, sees "approved", adds "LGTM,
  agreed with the above", and moves on.

  The default-allow branch ships. The module's standards, risks,
  and history live in exactly one head, and that head is on
  vacation when the incident lands.
```

This fails twice at once: the second reader anchored instead of sampling, so the second pass found nothing by construction, and the knowledge concentration that caused the blind spot was certified as coverage.

**Edge cases.**

| Case | Handling |
| --- | --- |
| Second reviewer disagrees with the first | Evidence first, then the standard, then the owner; the stricter evidence-backed rating holds until relaxed in writing. |
| Reviewer scarcity (solo maintainer, small team) | Stage the second pass async, or borrow a reviewer from an adjacent team for high-risk changes only. |
| Second reviewer anchors on the first's comments | Require independent passes before visibility, or compare findings offline before the thread is shared. |
| Change is genuinely small but on the high-risk list | Two short reviews still apply; risk lives in the contract, not the line count. |
| Second review doubles latency | Run the passes in parallel; the latency cost is bounded, and the norms window absorbs it (Law 12). |
| No disagreements ever arise in the team | That is a calibration alarm, not harmony: either standards are perfectly clear (rare) or second passes are not independent (common). |
| Expert reviewer plus novice reviewer | The novice's independent pass is the training; hide the expert's findings until after, then diff. |
| Module rotates through many reviewers but defects persist | The problem is standards or design (Law 3), not sampling; adding a third reviewer will not find a missing standard. |
| Author requests a specific "friendly" second reviewer | Decline for high-risk changes; rotation exists precisely so severity does not follow relationships (Law 4). |
| Reviewer pair shares a blind spot | Add a reviewer from a different role (SRE, security, support) for the risky class; angle diversity is the mechanism, not headcount. |
| Second reviewer drifts into module ownership | Watch the rotation; ownership drift recreates the single point of knowledge the practice prevents. |

**Common mistakes.**

- Sequential approvals where the second reviewer reads the first's verdicts and concurs; that is one review wearing two names.
- Doubling latency instead of parallelizing the passes, then abandoning the practice under queue pressure.
- Counting bot and tool approvals as the second reviewer.
- Assigning the second reviewer by availability rather than by complementary defect class.
- Using a second reviewer as a tiebreaker to override the first, rather than as an independent sample to compare with the first.
- Never auditing who reviews what, so the truck factor dashboard stays at zero data and maximum confidence.
- Treating the comparison step as optional; without comparing findings, a second pass is two reviews stapled together, not one calibrated one.
- Doubling reviewer count when defects persist instead of fixing standards; sampling has diminishing returns that standards do not.

**Signals you are violating this law.**

- One module's PRs are reviewed by the same single reviewer for quarters at a time.
- Second approvals regularly add no findings, no coverage notes, and no questions.
- Reviewer disagreements are treated as process friction rather than as information about standards.

**Related laws.**

- Law 1 (attention proportional) - two independent samples double the sampling rate where it matters most.
- Law 6 (blocking ownership) - reviewer disagreement is resolved by standards and owners, not by seniority.
- Law 10 (approval contract) - two recorded coverage notes are the minimum honest record for high-risk changes.
- Law 12 (review latency) - parallel second passes keep the rule affordable inside the norms window.
- Law 14 (security outranks style) - the security-focused second pass is the law's highest-yield application.

## 17. Conflicts between laws

<a id="17-conflicts-between-laws"></a>

Laws collide in practice, and the collisions are where review culture is actually decided. A reviewer who resolves each collision on the spot, by mood, produces inconsistent reviews; a team that resolves them by protocol produces consistent ones. The eight collisions below account for most review disputes. Each lists the tension, the resolution protocol, and which law yields when the protocol cannot hold.

| Collision | Laws in tension | Resolution rule of thumb |
| --- | --- | --- |
| Deep attention versus fast response | 1 vs 12 | Two-phase response: fast plan, scheduled depth. |
| Small diffs versus tests travel with the change | 2 vs 8 | Split by intent; never split tests from behavior. |
| Design objections versus author ownership | 3 vs 6 | State the objection and alternatives; the author re-plans. |
| Questions versus directness on security | 5 vs 14 | Directness exception: label first, discuss after. |
| Nit labeling versus machine style | 11 vs 7 | If a machine can fix it, omit the comment entirely. |
| Second reviewer versus review latency | 15 vs 12 | Parallel independent passes, never sequential anchoring. |
| Approval contract versus unblock pressure | 10 vs 6 | Escalate for recorded risk acceptance; never approve to be kind. |
| Blocking standards versus improvement suggestions | 6 vs 11 | BLOCK cites a standard; suggestions carry WARN or Nit labels. |

### 17.1 Deep attention versus fast response

**The tension.** Law 1 demands hours of tracing on risky changes; Law 12 demands a response within hours. Taken naively, both cannot hold on the same morning: the deepest honest review and the fastest useful response compete for the same reviewer, and the naive resolution is either a rubber stamp (fast, dishonest) or silence (deep, unresponsive).

**Resolution protocol.**

1. Separate response from completion. Acknowledge within hours and state the plan: what gets read, in what order, by when.
2. Deliver the design-and-contracts pass quickly; schedule the deep pass and publish its date in the thread.
3. Record partial coverage honestly so the author can plan around the gaps (Law 1's disclosure clause).
4. Hand off rather than hold if the deep pass slips; latency is a team property, not a personal virtue.
5. Escalation: if the author is blocked, the team lead re-buckets attention; nobody silently compresses a review to fit a clock.

**Which law yields.** Neither. The protocol is exactly what both laws ask for: attention spent deliberately, latency spent communicating. A fast "I have not read it yet" satisfies both laws; a fast "LGTM" violates both at once.

### 17.2 Small diffs versus tests travel with the change

**The tension.** Law 2 caps the diff a reviewer can hold; Law 8 forbids splitting tests from behavior. Test-heavy changes are often the ones that want splitting, and the naive resolution -- "tests in a follow-up PR" -- satisfies the size cap by violating the coverage rule.

**Resolution protocol.**

1. Split by intent, not by artifact: behavior change and its tests are one intent, however many lines they total.
2. Extract the enabling refactor into a base PR so the behavior PR stays small (Law 2's stacking protocol).
3. Where tests alone exceed the cap, split them by failure path, with the bug-fix test always in the fix PR.
4. Record test debt as labeled debt only when a framework genuinely prevents same-PR tests: ticket, owner, date (Law 3's spike rules).
5. Escalation: if the author and reviewer disagree on where the split sits, the reviewer's reading budget wins, because detection is the point.

**Which law yields.** Neither. Law 2 caps attention, not line count; a 600-line PR that is one intent and one reading mode can be honest, and a 90-line PR with no tests cannot.

### 17.3 Design objections versus author ownership

**The tension.** Law 3 says raise the design objection early and clearly; Law 6 says the author decides how the change is built. In practice a strong design objection reads like an order, and a deferential one reads like a shrug. The collision is about force, not substance.

**Resolution protocol.**

1. State the objection against the requirement, with evidence: what breaks if the shape ships.
2. Offer alternatives at the same altitude, written down, with their costs; one acceptable option is the minimum.
3. Hand the decision back explicitly: "which of these you pick is yours; shipping the current shape I will block against the requirement."
4. If the design dispute does not resolve in one exchange, move it out of the PR thread to a written proposal or a design review (Law 3).
5. Escalation: the module owner decides between the written alternatives; the thread does not relitigate the owner's call.

**Which law yields.** Neither. The reviewer owns the standard and the evidence; the author owns the repair and the plan. The collision dissolves once the objection names a requirement instead of a preference.

### 17.4 Questions versus directness on security

**The tension.** Law 5 says ask before asserting; Law 14 says security findings block with evidence and no negotiation. A reviewer who wraps an injection finding in a Socratic question wastes a round trip the attacker does not spend; a reviewer who treats every style hunch as a security verdict burns credibility.

**Resolution protocol.**

1. Apply the directness exception when the defect class is known and the evidence is concrete: label it BLOCK, cite the class, show the path.
2. Use questions for security topics you are still forming: "does this token ever reach the log?" is a genuine question until traced.
3. Convert in one exchange: a question whose answer confirms the defect becomes a labeled finding in the same thread, not a new interrogation.
4. Never soften a confirmed security finding into a nit or a hypothetical (Law 11, Law 14).
5. Escalation: disagreements about exploitability go to the security owner with the analysis attached, not to thread volume.

**Which law yields.** Law 5 yields, locally and temporarily, exactly as its own edge cases prescribe. Questions are for genuine uncertainty; certainty about a trust boundary is not genuine uncertainty.

### 17.5 Nit labeling versus machine style

**The tension.** Law 11 says label optional comments as nits; Law 7 says style belongs to machines. A reviewer who dutifully labels a formatter-fixable comment as a nit has still spent a human round trip on a machine's job, and the thread still carries the noise.

**Resolution protocol.**

1. Ask the routing question first: can a tool fix this? If yes, omit the comment and fix the tooling (Law 7).
2. Label as a nit only what a tool cannot fix: a name that misleads, a comment that contradicts code, a branch that reads backwards.
3. When unsure whether tooling covers it, check the lint config before commenting; the check costs seconds and the thread costs minutes.
4. Batch the remaining human-level nits into one labeled comment (Law 11).
5. Escalation: recurring nit topics that no tool catches become lint rules or style-guide entries with their own PR.

**Which law yields.** Law 11 yields on style: the correct number of style nits in a review thread is zero, labeled or otherwise. Law 11 keeps its full force on everything machines cannot judge.

### 17.6 Second reviewer versus review latency

**The tension.** Law 15 requires independent second passes on high-risk changes; Law 12 requires fast responses. Run sequentially, two deep passes double the latency exactly where latency hurts most, and the team's predictable response is to drop the second pass.

**Resolution protocol.**

1. Run the passes in parallel from the moment the PR opens; independence requires no communication until both passes finish.
2. Assign complementary defect classes so the parallel passes sample twice, not once (Law 15's assignment rule).
3. Compare findings in one short session, merge the record, and post the combined coverage note (Law 10).
4. If a second reviewer cannot start in parallel, stage: first pass now, second pass inside the norm's window, clearly scheduled in the thread.
5. Escalation: if parallel capacity genuinely does not exist, the team lead either provides it or records the decision to accept single review for this change, with a name on it.

**Which law yields.** Law 12 yields, briefly and visibly, for the high-risk list only. The latency cost of a real second pass is bounded and planned; the cost of skipping it is unbounded and discovered later.

### 17.7 Approval contract versus unblock pressure

**The tension.** Law 10 says approve only what you would stand behind; Law 6 and the deadline say the team needs the merge now. Pressure to approve-to-unblock is the most common corruption of review, and it always arrives wearing urgency.

**Resolution protocol.**

1. Name the open risk precisely: what exactly is unverified, and what does it endanger.
2. Route the acceptance decision to the owner who can make it: they accept in writing, with scope and expiry, or they do not (Law 6's escalation path).
3. Approve only after that acceptance is recorded; the reviewer's approval then stands behind a recorded decision, not behind a mood.
4. If the owner refuses acceptance, the merge waits; that is the process working, not the process failing.
5. Escalation: repeated unblock pressure is a planning failure and goes to planning, with the review-latency and PR-size data attached (Laws 2 and 12).

**Which law yields.** Neither. The contract is preserved by moving the acceptance decision to someone authorized to make it; the reviewer was never the right person to accept someone else's risk by clicking a button.

### 17.8 Blocking standards versus improvement suggestions

**The tension.** Law 6 reserves BLOCK for standards; Law 11 keeps optional polish labeled or omitted. Between them lies the most common mislabeling in review: the "nice-to-have" phrased as a blocker, and the "minor" defect that is actually a standard violation in disguise.

**Resolution protocol.**

1. Before labeling, name the source: a written standard, a measured risk, or a preference. Standards and risks block; preferences get WARN or Nit.
2. If two reviewers disagree on the label, the stricter evidence-backed rating holds until an owner relaxes it in writing (Law 15's calibration rule).
3. When a "preference" recurs across the team, promote it into a standard by a written decision, and only then does it block (Law 7's rule-encoding path).
4. Demote honestly: converting a BLOCK to a Nit after discussion is allowed and healthy; converting one to win an argument is not.
5. Escalation: label disputes that repeat weekly go to the standards list, not to another thread.

**Which law yields.** Neither. The collision is almost always missing vocabulary: once the team's standards are written down, the label follows from the source, and both laws do their jobs.

**Adopting the protocols.** A team that wants these defaults in its own norms can adopt them directly, one line each:

- Add the two-phase response to the team's review norms (17.1).
- Add the split-by-intent rule to the pull request template's checklist (17.2).
- Record design alternatives in the thread before any re-planning starts (17.3).
- Write the directness exception into the severity legend (17.4).
- Put "can a tool fix this" at the top of the reviewer checklist (17.5).
- Define the high-risk list and the parallel-pass norm in team standards (17.6).
- Name the risk-acceptance owner in the escalation path (17.7).
- Keep the standards list public so severity labels follow from sources (17.8).

Closing note. These protocols are defaults, not dogma: a team may resolve any collision differently, provided the resolution is written down once and applied consistently. What is not negotiable is resolving collisions by protocol instead of by mood. The mood version is how review cultures decay one reasonable-seeming exception at a time, and the protocol version is how they compound into something the team can stand behind at three in the morning.
