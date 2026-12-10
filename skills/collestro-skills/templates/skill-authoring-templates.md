# Skill Authoring Templates

<a id="skill-authoring-templates"></a>

This volume is the template library for authoring skills in this pack: the discipline for naming a skill, the method for writing a description that routes, the annotated skeleton every entry file follows, the skeletons a skill's detail files inherit, three worked examples with critiques, and the probe method that checks a description before the library pays for its mistakes. Use it when writing a new skill, when repairing one that activates wrongly or never activates, and when a review finds a skill whose sections have drifted from the pack's shape.

The division of labor with the neighboring volume is strict. [Skill templates and evaluation](skill-templates-and-evaluation.md) holds the machine-readable skill card in YAML, a minimal SKILL.md skeleton, the evaluation harness, the activation prompt, the writing checklist, and the versioning rules. This volume holds what those artifacts consume but do not explain: how a description earns its triggers, what each section of the full skeleton is for, the detail-file skeletons, and the trigger testing method. Where that volume gives the form, this one gives the judgment. Neither restates the other; every cross-reference is a relative link, and the link conventions themselves are section 15's subject.

Three conventions hold throughout, inherited from the pack. First, every template ends in something checkable: a grep, a probe run, a checklist line, a named rule. A template that produced only prose would be a diary entry, and the pack does not collect diaries. Second, every filled example uses fictional skills that do not exist in this pack - `collestro-data`, `collestro-perf`, `collestro-assistant-pro` - so nothing here can be confused with the live routing table in [the entry file](../../collestro-skills/SKILL.md). Third, a skill is two contracts: the description is the routing contract, the section skeleton is the behavior contract, and both fail silently when they are vague, which is the failure this volume exists to prevent.

Author: this volume follows the standards of [the entry file](../../collestro-skills/SKILL.md) and inherits its attribution and change control.

## Table of contents

<a id="toc"></a>

- [1. How to use this volume](#1-how-to-use-this-volume)
- [2. Name discipline](#2-name-discipline)
- [3. The description: authoring guide](#3-the-description-authoring-guide)
- [4. The standard section skeleton, annotated](#4-the-standard-section-skeleton-annotated)
- [5. Detail-file templates: rules catalog](#5-detail-file-templates-rules-catalog)
- [6. Detail-file templates: laws entry](#6-detail-file-templates-laws-entry)
- [7. Detail-file templates: workflow](#7-detail-file-templates-workflow-skeleton)
- [8. Detail-file templates: checklist with evidence hints](#8-detail-file-templates-checklist-with-evidence-hints)
- [9. Detail-file templates: FAQ entry](#9-detail-file-templates-faq-entry)
- [10. Detail-file templates: source note](#10-detail-file-templates-source-note)
- [11. Filled example 1: a good skill](#11-filled-example-1-a-good-skill)
- [12. Filled example 2: a mediocre skill, with inline critique](#12-filled-example-2-a-mediocre-skill)
- [13. Filled example 3: a bad skill, with inline critique](#13-filled-example-3-a-bad-skill)
- [14. The trigger testing method](#14-the-trigger-testing-method)
- [15. Line-count and linking conventions of this pack](#15-line-count-and-linking-conventions)
- [16. The skill review worksheet](#16-the-skill-review-worksheet)
- [17. The authoring checklist](#17-the-authoring-checklist)
- [18. Filled detail-file examples](#18-filled-detail-file-examples)
- [19. The authoring loop on one page](#19-the-authoring-loop-on-one-page)
- [20. Closing](#20-closing)

## 1. How to use this volume

<a id="1-how-to-use-this-volume"></a>

The read order for a new skill is the chapter order: name (section 2), description (section 3), entry-file skeleton (section 4), the detail-file skeletons the skill's size justifies (sections 5 to 10), then the trigger probes (section 14) before the skill is declared done. The worked examples in sections 11 to 13 are the calibration set: study the good skill to copy its register, the mediocre skill to see the failures you will otherwise commit, and the bad skill to see what routing does to a description without triggers.

Effort proportioning applies to skills as it does to everything else in the pack. Not every skill earns every detail file: a small skill is an entry file and a checklist, and the smallest sufficient structure is the rule (R-META-13). A detail file earns its length when it answers a question the entry file would otherwise answer badly under load - which rules apply, why the skill fails when it fails, in what order the steps run. A skill that grows a rules catalog before it has run ten real tasks has grown paperwork instead of evidence; section 5's own filling notes say when a catalog becomes honest.

This volume does not decide what skills should exist. Proposals are argued from the routing table and composition patterns in [the entry file](../../collestro-skills/SKILL.md) and the non-duplication and activation rules in [the architecture volume](../workflows/skill-system-architecture.md); by the time you are naming a skill, the decision to write one has been made and recorded, because writing a skill is agent work and the [non-negotiables catalog](../rules/agent-non-negotiables-catalog.md) applies to its author too: R-META-41 records the decision and its rationale, R-META-42 states what would change it, R-META-43 updates the skill when a task exposes a gap, and R-META-04 keeps the new file consistent with the conventions section 15 collects.

## 2. Name discipline

<a id="2-name-discipline"></a>

The name is the only part of a skill that is typed as often as it is read, and it is the hook every routing table, composition pattern, and related-skills list hangs from. A name cannot route a task by itself, but it can misroute one: a name that overpromises ("collestro-quality") invites the router to reach for it everywhere, and a name that underqualifies ("collestro-notes-v2") hides the skill from the tasks it exists for.

<a id="2-1-the-rules-of-the-name"></a>

### 2.1 The rules of the name

```text
1. Lowercase-hyphenated. Pack skills carry the pack prefix: collestro-
   <domain>. Skills outside a pack keep the bare form: <domain>-<noun>.
2. The name names the domain, or the operation when the skill is
   procedural and narrow. The Collestro pack's ten are all domain nouns:
   plan, build, debug, review, design, secure, ship, ai, android, web.
3. No marketing suffixes (pro, plus, ultimate, v2). Versions live in the
   changelog per the templates volume's versioning chapter, never in
   the name.
4. No internal codenames, no acronym soup. A name a newcomer cannot
   parse is a name the router cannot weigh.
5. The name and the description divide the labor: the name anchors the
   domain, the description carries the triggers. A trigger phrase does
   not belong in the name, and the domain does not belong only in the
   description.
6. A rename is a breaking change: the name appears in the routing table,
   the composition patterns, and other skills' related lists. Renaming
   follows the major-version rule and ships with a migration note.
```

| Good name | Weak name | Why the weak one fails |
| --- | --- | --- |
| `collestro-data` | `collestro-database-stuff` | "stuff" names no domain; nothing can route against it |
| `collestro-docs` | `collestro-writer` | names the agent's role, not the task's domain |
| `systematic-debugging` (SK-06) | `debugging-helper` | "helper" is the naming equivalent of "monitor closely" |
| `release-readiness` (SK-13) | `ship2` | a numeric suffix buries the change history in the name |

The pattern behind the table: a good name is checkable against reality. `collestro-data` claims a domain someone can inspect; `debugging-helper` claims a relationship ("helping") that no evidence can settle. If the name's claim cannot be wrong, the name is decoration, and the description will inherit the vagueness.

<a id="2-2-checking-a-name-before-using-it"></a>

### 2.2 Checking a name before using it

- [ ] The name greps clean against the pack: no existing skill or detail file carries it or a near-duplicate of it.
- [ ] The near-duplicate check covers behavior, not spelling: two skills whose names differ but whose descriptions route the same way are a worse collision than a literal duplicate, and the fix is a merge, not a rename.
- [ ] The name would still be right after the skill's scope settles. Naming for the demo - the first task that inspired the skill - produces names like `collestro-fixlane-alerts` that the second task already outgrows.
- [ ] The name appears in the description's first sentence, so the router that sees only a truncated description still connects the contract to the hook.
- [ ] A rename path exists on paper: which files cite the name (the entry file's routing table, composition patterns, related lists), so the breaking change is priced before it is made.

<a id="2-3-renaming-step-by-step"></a>

### 2.3 Renaming, step by step

Renaming is the one name operation that touches files the skill does not own, which is why it gets a procedure instead of a rule. The procedure exists because a rename done halfway is worse than the name it replaced: the routing table, the composition patterns, and other skills' related lists then disagree about what exists, and the disagreement surfaces as a broken reference in someone else's session. Run the steps in order; step 1 is the one that decides whether the rest run at all.

```text
1. Record the decision. What the rename fixes, what it costs, and
   what would reverse it (R-META-41, R-META-42). A rename that
   cannot state its fix is taste, and taste waits for the quarterly
   review.
2. Cite every use. Grep the pack for the old name: the entry file's
   routing table and composition patterns, other skills' related
   lists, detail files' prose, probe sets, review notes. The grep
   result is the change's blast radius, and it is written down
   before anything moves.
3. Vet the new name against section 2.2's checks, including the
   behavioral collision test - renaming away from one collision and
   into another is a change that will be repeated.
4. Move everything in one change: frontmatter, heading, routing
   table row, composition patterns, related lists, prose mentions,
   probe set headers. A rename in two changes is two renames, and
   the gap between them is where the broken reference lives.
5. Version and log. The rename is a major version per the templates
   volume's rules, with a changelog line naming the reason and the
   affected files.
6. Re-run the probes. The description did not change, but the probe
   set's headers and the routing decisions reference the name, and
   the re-run is the cheap proof that the rename moved nothing
   behavioral.
7. Leave a trail. If anything outside the pack cited the old name -
   a downstream project, a note, a talk - the old name's locations
   gain a pointer for one review cycle, then lose it at the
   quarterly review.
```

Checks, before the change is called done:

- [ ] The grep result from step 2 matches the files changed in step 4; nothing moved that was not cited, nothing cited did not move.
- [ ] The new name passed section 2.2's checks on the day of the change, not the day it was invented.
- [ ] The changelog line and the version bump exist, and the version is major.
- [ ] The probe re-run passed with no behavioral movement.
- [ ] Any outside-the-pack pointer is dated, with its removal scheduled at the next quarterly review.

## 3. The description: authoring guide

<a id="3-the-description-authoring-guide"></a>

The description is the routing contract. It is read by a router - an agent scanning the pack under load, or a person skimming the table - and it must answer exactly one question: should this skill activate for the task in front of me? Everything else is decoration. A description that answers "what is this skill" but not "when is it for" will fail in the quietest way the pack knows: it will activate for everything (noise that costs context) or nothing (a skill nobody reaches), and both failures are invisible until a routing probe or a real mis-route exposes them.

The [routing cases file](../examples/routing-decision-cases.md) shows what descriptions are up against: forty-seven realistic requests where the wrong route is usually plausible. Its section 12 records the two aggregate metrics that matter - pass rate and over-route rate - and the over-route metric is the one weak descriptions destroy, because a description without anti-triggers pulls every lookalike task into the skill.

<a id="3-1-anatomy-of-a-description"></a>

### 3.1 Anatomy of a description

A working description has four parts, in a fixed order:

1. **The trigger stem.** "Use when ..." or "Use ...". Third person, present tense, matching the entry files of this pack ([the entry file](../../collestro-skills/SKILL.md) opens with "Use when planning, building, reviewing ..."). The stem is the contract's first word; a description that opens with the skill's name has written a title, not a contract.
2. **Activation phrases.** Two to four concrete task shapes, written in the requester's words: "debugs a slow query", "reviews a pull request before merge", "the user says make it better". These are the strings a router matches against the task.
3. **The scope line.** One line naming what the skill does once active: what it enforces, what it produces, where it hands off. This is the behavior contract's preview and it must name outputs, not aspirations.
4. **Anti-triggers.** What the skill is not for, each with a discriminator: the observable difference between the lookalike task and the real one. This is the half everyone forgets, and it is the half that protects the over-route rate.

```text
description: Use when [the 2-4 task shapes that must activate it, in
the requester's words, each naming an object and a verb]. [One line:
what the skill does once active - enforces X, produces Y, hands off
to Z]. Do not use for [the nearest lookalike task - discriminator]
or for [the second lookalike task - discriminator].
```

<a id="3-2-activation-phrases"></a>

### 3.2 Activation phrases: how to write them

Write the phrases the way the request will arrive, not the way the skill was designed. The [entry file's](../../collestro-skills/SKILL.md) "When to activate" list is the model: "a task where the user says make it better and the right next step is unclear" is a phrase a real conversation produces; "situations requiring quality improvement" is a phrase no conversation has ever produced.

Each activation phrase names three things, and a phrase missing one of them is a wish:

| Part | Test | Weak | Strong |
| --- | --- | --- | --- |
| Object | What thing in the repo or task? | "slow things" | "a slow query" |
| Verb | What happens to it? | "improve" | "debugs", "reviews", "ships" |
| Precondition | What must exist for the skill to work? | (absent) | "with a storage surface to inspect" |

The precondition is what separates a trigger from a trap. "Use for performance work" pulls in latency debugging with no storage surface, frontend jank, and CI cost - three tasks the skill's workflow cannot serve. "Use when a slow query or a regressing endpoint has a storage surface to inspect" routes the same three tasks elsewhere, which is the contract doing its job.

Keep the count at two to four shapes. One phrase means the skill was designed for one task and will be reached for five; seven phrases means the skill has no design and will be reached for nothing reliably. If the honest list is seven shapes, that is two skills wearing one name (section 2's collision rule), and the fix is the split.

<a id="3-3-anti-triggers"></a>

### 3.3 Anti-triggers: the half everyone forgets

The routing cases file's pattern review says it directly: the router that never says NO-SKILL and the router that always does are both wrong, and the cases pin that boundary from both sides. A description without anti-triggers can only say yes. Every lookalike task - and every task has lookalikes - lands on the skill, the context budget pays for it, and the skill's workflow produces generic guidance for a task it was never shaped for.

Each anti-trigger carries a discriminator: the check that settles which side of the boundary the task is on. A discriminator is observable in the repo or the request, not a judgment call about quality:

```text
| Anti-trigger                        | Discriminator (what to check)        |
| ----------------------------------- | ------------------------------------ |
| Do not use for application-level    | Is there a query plan, index, or     |
| latency work                        | schema to inspect? If not, route to  |
|                                     | collestro-build.                     |
| Do not use for one-line fixes with  | Does the fix touch a stored shape or |
| a precise specification             | a migration? If not, no skill.       |
| Do not use for analytics dashboard  | Is the ask about the data model, or  |
| design                              | about what the dashboard shows? The  |
|                                     | latter routes to collestro-design.   |
```

Two anti-triggers are enough for most skills; five means the skill's neighbors are under-described and the pack has a routing-table problem, not a description problem. The anti-triggers are also where a skill's honesty about scope lives: writing "do not use for X" is the author admitting the boundary exists, which is cheaper than discovering it in a mis-routed task.

<a id="3-4-length-and-ordering-budgets"></a>

### 3.4 Length and ordering budgets

- [ ] One to four sentences. The entry files run two to three; the YAML card's `activate_when` field carries the long form.
- [ ] Triggers before scope, scope before anti-triggers. Routers and humans both truncate; the first sentence must stand alone, which is why the stem and the first activation phrase share it.
- [ ] No sentence that only restates the name. "collestro-data is about data" spends a sentence proving nothing.
- [ ] No borrowed intensity. "comprehensive", "holistic", "powerful" route nothing; they are the description's version of the anti-template options nobody considered.
- [ ] The pack's YAML cards keep the short description in `description` and the full trigger analysis in `activate_when` / `do_not_activate_when`; the two must agree, and the entry file's frontmatter is the single source of truth for routing.

<a id="3-5-weak-to-strong-rewrites"></a>

### 3.5 Weak-to-strong rewrites

Three pairs, each showing the failure and the repair. The rewrites are for the fictional `collestro-data` skill of section 11, so the strong versions can be checked against a real skeleton.

```text
Weak:    Use this skill to make software better.
         [routes everything; the anti-trigger is absent; the scope
         names no output]
Strong:  Use when the user says "make it better" or "polish this"
         about a screen or an interface, and no concrete defect is
         named. Applies the design protocol and produces a critique
         with prioritized fixes. Do not use for code review (route
         to collestro-review) or for feature planning (route to
         collestro-plan).
```

```text
Weak:    Use for performance issues.
         [no object, no verb, no precondition; pulls every latency
         complaint in the pack]
Strong:  Use when a slow query or a regressing endpoint has a storage
         surface to inspect: indexes, plans, row counts. Produces a
         measured diagnosis and a smallest-sufficient index or schema
         change. Do not use when the slowness lives in rendering or
         network round trips with no query involved (route to
         collestro-web or collestro-android).
```

```text
Weak:    A helpful skill for working with databases.
         [the name restated; "helpful" routes nothing]
Strong:  Use when the task designs a data model, writes or reviews a
         migration, or decides a storage shape. Enforces expand-
         contract migrations and measured index decisions. Do not use
         for ORM configuration questions that touch no stored shape
         (no skill needed).
```

<a id="3-6-description-lint"></a>

### 3.6 Description lint

A reviewer checks a description in ninety seconds:

- [ ] Opens with "Use when" or "Use"; not with the skill's name or a role statement.
- [ ] Every activation phrase names an object and a verb; at least one carries a precondition.
- [ ] At least one anti-trigger, each with an observable discriminator.
- [ ] First sentence survives truncation and names the skill's domain.
- [ ] Scope line names outputs ("produces a measured diagnosis"), not qualities ("produces excellent results").
- [ ] No word in the description that the name already carries: "comprehensive", "holistic", and their cousins fail this line.
- [ ] The description agrees with the YAML card's `activate_when` and `do_not_activate_when` fields, where a card exists.
- [ ] The description was probe-tested (section 14) before the skill entered the routing table.

<a id="3-7-the-packs-own-descriptions"></a>

### 3.7 The pack's own descriptions, as evidence

The register this section teaches is not hypothetical; the pack's entry files already speak it, and reading three of them before writing a description is the cheapest calibration available. The observations below are drawn from the real files, named by relative path, and they show how the four-part anatomy behaves at the two scales the pack actually uses: a meta-skill that routes the whole library, and the domain skills it routes to.

[The entry file's](../../collestro-skills/SKILL.md) own frontmatter description reads: "Use when planning, building, reviewing, debugging, designing, securing, or shipping software or interfaces. Routes the task to the right Collestro skill, enforces quality gates, and prevents generic, unverified, or over-engineered output." Three things to notice. The stem is there, and its activation phrases are the pack's verbs - the meta-skill's task shapes are verbs, because its whole domain is the routing of work. The scope line names outputs in three verbs: routes, enforces, prevents. And the anti-triggers are not in the frontmatter; they live in the body's "When not to activate" section ("a one-line fix with a precise specification, a typo, or a change you already fully understand"), which is the meta-skill's inversion of the pattern: at pack scale, the frontmatter stays short enough for every session to pay, and the discriminating detail lives one click deeper.

[The routing file](../routing.md) shows the same discipline as prose rules. Its decision order is the description's logic made sequential, and its "What not to do" list is a set of anti-triggers with discriminators in exactly this section's sense: "Do not activate `collestro-design` for a backend-only task" is an anti-trigger whose discriminator (does the task have a visual surface?) is observable in the repo. The file demonstrates the boundary case of section 3.1's anatomy: when a skill's neighbors are the danger, the anti-triggers can be promoted to their own section of prose without losing the contract's shape.

[The architecture volume](../workflows/skill-system-architecture.md) supplies the machinery the description sits on: task match, input availability, risk justification, context budget, non-duplication, explicit deactivation. A description author who reads chapter 3 stops writing descriptions that fight their own routing layer - a trigger that ignores input availability is a promise the skill cannot keep, and a trigger that ignores the context budget is a tax every session pays.

The checks for this subsection are the author's, before drafting:

- [ ] Three entry files read, and the register (stem, output verbs, discriminator-bearing anti-triggers) noted from each.
- [ ] The draft description's verbs match what the skill produces, in the scope line's three-verb pattern where one fits.
- [ ] The draft's scale is honest: frontmatter short, anti-triggers promoted to the body when the neighbor list is long.

## 4. The standard section skeleton, annotated

<a id="4-the-standard-section-skeleton-annotated"></a>

Every entry file in this pack follows one section skeleton. The minimal form in [the templates volume](skill-templates-and-evaluation.md), chapter 2, is the card-level shape - purpose, activation, workflow, standards, checks - and it is enough for a skill that lives inside another skill's shadow. The full skeleton below is the entry-file form: it adds Implementation guidance, the anti-pattern triads, References, and Knowledge base, which are the four sections minimal skeletons skip and the four where a skill's actual judgment lives. The annotations are part of the template; a section that cannot justify itself by the annotation's test does not belong in the file.

<a id="4-1-the-annotated-blank-template"></a>

### 4.1 The annotated blank template

```markdown
---
name: [skill-name]
description: [The routing contract: "Use when ... Do not use for ...".
  Written per section 3 and probe-tested per section 14 before the
  skill enters the routing table.]
---

# [Skill name]

## Purpose
[One paragraph: the skill's value in one sentence, the shape of what
it produces, and the one rule that makes it work. A newcomer finishes
this paragraph knowing what the skill outputs, not what it believes.]

## When to activate
- [Condition, in the requester's words, naming object, verb, and
  precondition where one exists. Three to seven conditions.]
- [Condition]

## When not to activate
- [Condition with its observable discriminator. At least two. The
  routing cases file's NO-SKILL boundary applies to skills as well
  as to routes.]

## Workflow
1. [Ordered step: verb first, and each step names the evidence it
   leaves behind. Steps are checkable; a step nobody could verify
   did not happen is a wish.]
2. [Step. The order is the design. If two steps can swap freely,
   neither is a step, and one of them is decoration.]
3. [Final step: run the quality checks and report which passed,
   which failed, and which were not verified.]

## Standards
- [Non-negotiable practice, stated with force: MUST for gate-grade
  rules, SHOULD for strong defaults that need a recorded reason to
  skip. "Write good code" is an aspiration, not a standard; "assert
  observable behavior, not internal structure" is a standard.]

## Implementation guidance
[How to apply the workflow where it gets hard: the decision points,
the environment specifics, the judgment calls the steps hide. Two or
three paragraphs. This is where the skill's experience lives; a skill
without it routes correctly and then executes generically, which is
the pack's most expensive failure mode.]

## Anti-patterns
- pattern: [The named failure, capitalized like a rule violation:
  Blind-Patch, Test-Theater, Index-Everything]
  why: [The mechanism by which it fails; a pattern without "why" is
  a style opinion]
  fix: [The corrective action, tied to the workflow step that owns it]

## Quality checks
- [ ] [Testable check, each mapped to a gate number when one applies.
  "The code is good" fails this template; "the diff touches only the
  files the task names" passes it.]

## References
- [Relative links into the pack, named on first mention per section
  15. External material only with a source note per section 10.]

## Knowledge base
- [Deep reference files the skill reads under load, if any. A skill
  with no knowledge base is fine; a skill with an empty promise of
  one is not.]
```

<a id="4-2-what-each-section-is-for"></a>

### 4.2 What each section is for

| Section | The question it answers | The failure when it is missing |
| --- | --- | --- |
| Purpose | What does this skill produce, and by what rule? | The router weighs a name and a vibe. |
| When to activate | Which task shapes reach for it? | The skill activates by luck, not by contract. |
| When not to activate | Which lookalikes stay out, by what check? | The over-route rate climbs until the skill is noise. |
| Workflow | In what order, leaving what evidence? | Sessions improvise, and two runs of the same task diverge. |
| Standards | What may not be skipped, at what force? | Review argues taste instead of citing rules. |
| Implementation guidance | Where does the judgment hide in the steps? | The skill executes generically: correct steps, no craft. |
| Anti-patterns | What does failure look like, named, with a fix? | Every session rediscovers the same failure unaided. |
| Quality checks | How does the session prove it is done? | "Done" is a feeling, and Gate 4 becomes decoration. |
| References | Where does each claim's authority live? | Review cannot trace a standard to its source in one click. |
| Knowledge base | What does the skill read when the task is deep? | Deep tasks fall back to the model's generic habits. |

<a id="4-3-the-sections-authors-skip"></a>

### 4.3 The three sections authors skip, and what the skip costs

**When not to activate** is the first skip, because writing anti-triggers feels like admitting the skill is small. The skip is the expensive one: an activation list without a "not" list is a contract that can only say yes, and the [routing cases file](../examples/routing-decision-cases.md) shows where that ends - over-routing into every plausible neighbor until the skill's own activations are buried. Two anti-triggers with discriminators is the floor, and neither the discriminator nor the floor is negotiable.

**Implementation guidance** is the second skip, because it is the hardest to write honestly. Guidance is where the author says "here is the judgment call the workflow hides": when to denormalize, when a revert beats a fix, when the evidence is sufficient to stop investigating (R-META-45). A skill without it still passes its probes - the description routes, the steps are ordered - and then produces the same output for every input, which the entry file's failure-modes table names "generic output". If the guidance paragraphs cannot name at least one real decision point, the skill is a checklist wearing a skill's name.

**Anti-patterns' why and fix fields** are the third skip, usually one field at a time: patterns with names and no mechanisms, or mechanisms with no fixes. The triad is the unit because each field needs the other two: the name makes the failure recognizable in review, the "why" makes it predictable, the "fix" makes it actionable at a workflow step. A pattern with two of three is a rule half-written; drop the field headers and the triad decays into a list of things the author dislikes.

<a id="4-4-mapping-the-skeleton-to-the-gates"></a>

### 4.4 Mapping the skeleton to the gates

The skeleton exists to feed the pack's seven quality gates ([quality-gates.md](../quality-gates.md), with the operating manual in [the gate operations file](../checklists/gate-operations-manual.md)). A skill whose sections map cleanly onto the gates makes every session that follows it arrive at each gate with its evidence already produced:

| Skeleton section | Feeds |
| --- | --- |
| Purpose, When to activate, When not to activate | Gate 1 (Definition): the task's problem, scope, and non-goals |
| Workflow, Standards, Implementation guidance | Gates 2 and 3 (Design, Implementation): options, trade-offs, conventions |
| Anti-patterns | Gate 2 and review: named failures to check the design against |
| Quality checks | Gate 4 (Verification): the session's own evidence obligations |
| References, Knowledge base | Gate 7 (Reflection): traceable authority, and the gap that updates the skill |

A section that feeds no gate is a candidate for deletion, and the deletion is recorded in the file itself, the same discipline the plan pack applies to its template sections: adapted freely, dropped only with a recorded reason.

<a id="4-5-skeleton-checks"></a>

### 4.5 Skeleton checks

- [ ] The frontmatter carries `name` and `description`, and nothing else, unless the harness the skill targets requires more fields.
- [ ] Every workflow step is ordered, verb-first, and names the evidence it leaves; steps that swap freely are merged or cut.
- [ ] Standards use MUST and SHOULD deliberately, per the keyword table in the [non-negotiables catalog](../rules/agent-non-negotiables-catalog.md), and no standard is an aspiration.
- [ ] Every anti-pattern carries pattern, why, and fix.
- [ ] Every quality check is testable and, where one applies, mapped to a gate number.
- [ ] References are relative links into the pack, named on first mention; external links arrive with a source note.
- [ ] The description section of the file was written from section 3 and probed per section 14, not adapted from the skill's own enthusiasm.

## 5. Detail-file templates: rules catalog

<a id="5-detail-file-templates-rules-catalog"></a>

A skill's guidance hardens into a rules catalog when the same judgments keep recurring under review: what was a paragraph of advice becomes a numbered rule with a severity and a verification method. The pack's model is the [non-negotiables catalog](../rules/agent-non-negotiables-catalog.md), which expands ten principles into forty-five auditable rules; a skill-level catalog follows the same shape at smaller scale. The catalog exists so that review can cite `R-<SKILL>-14` instead of re-arguing taste, and so that a rule the team keeps waiving announces itself in the index.

<a id="5-1-catalog-skeleton"></a>

### 5.1 The catalog skeleton

```markdown
# [Skill name] rules catalog

This catalog expands [N] principles from [the entry file, relative
link] into [N] numbered rules with stable identifiers, severities,
and verification methods. The entry file states the principles; this
file makes them auditable. Nothing here adds a new principle: every
rule specializes exactly one of them, and each group header names
which one.

## Table of contents
- [1. How to use this catalog](#...)
- [2. Rule index](#...)
- [3. Group A: [Principle 1] (R-<SKILL>-01 to R-<SKILL>-NN)](#...)

## 1. How to use this catalog
[Statement keywords, severity legend, rule anatomy, waiver rules -
adapted from the non-negotiables catalog's section 1, not restated:
link it for the definitions and keep here only what differs.]

## 2. Rule index
| ID | Rule | Severity | Group |
| --- | --- | --- | --- |
| R-<SKILL>-01 | [Rule name] | [Blocking / Major / Advisory] | A |

## 3. Group A: [Principle 1]
[Two or three lines: what this group governs and how its rules
interlock in order.]

### R-<SKILL>-01: [Rule name]
[The entry from 5.2, in full.]
```

<a id="5-2-rule-entry-skeleton"></a>

### 5.2 The rule entry skeleton

```text
### R-<SKILL>-NN: [Rule name]

**Severity:** Blocking | Major | Advisory. Specializes principle K.

**Statement.**
- [Subject] MUST [the requirement, stated so compliance is checkable].
- [Subject] MUST NOT [the prohibition].
- [Subject] SHOULD [the strong default, skippable with a recorded
  reason].
- [Subject] MAY [the genuine option, when one exists].

**Rationale.** [Why the rule exists; what breaks without it. Two or
three sentences, naming the failure, not the virtue.]

**Named violations.** Three or four recurring failure patterns, each
with a name a reviewer can use in a finding:
- `Pattern-Name` - [what it looks like in the work]

**Verification.** [The audit question and the evidence a compliant
session leaves: the command, the artifact, the record. A rule
without a verification method is an opinion with an ID.]

**Scenario (good / bad).** [Two short transcripts showing the
boundary: one compliant, one not, both plausible.]

**Edge case.** [Where the rule bends, and what stays constant when
it does.]
```

<a id="5-3-filling-notes"></a>

### 5.3 Filling notes

Write the index first and the entries second, and keep the index honest before any entry is polished: the index is where the catalog's size discipline lives. Eight to twenty rules is the honest band for a skill-level catalog; below eight, the rules belong as Standards lines in the entry file, and above twenty, the catalog is usually two catalogs or a novel, and the groups will show which.

Every rule specializes exactly one stated principle, and the group header names it - the same discipline the non-negotiables catalog applies to its ten principles. A rule that specializes nothing is a new principle wearing a rule's ID, and new principles are entry-file decisions, not catalog edits. Severity answers "what happens if this is ignored", not "how hard the rule is to follow": a cheap rule whose violation is expensive is Blocking, and a daily inconvenience whose violation is cosmetic is Advisory.

Waivers are recorded decisions, never silent skips, and the [catalog's waiver rules](../rules/agent-non-negotiables-catalog.md) apply verbatim: a Blocking rule can be waived only by disclosing the violation at the top of the final report. Keep that rule in the catalog by reference rather than restatement; restated definitions drift from their source, and a catalog that drifts from the pack's definitions produces findings nobody can appeal.

<a id="5-4-catalog-checks"></a>

### 5.4 Catalog checks

- [ ] Every rule's ID is stable, unused, and indexed; the index and the entries agree.
- [ ] Every rule specializes exactly one stated principle, named in its group header.
- [ ] Every rule carries a verification method; the audit question and the evidence are named.
- [ ] Severities follow the "cost of ignoring" test, and Blocking rules are rare enough that a violation is an event.
- [ ] Named violations are patterns reviewers actually see, not strawmen.
- [ ] The catalog links the pack's definitions instead of restating them.

## 6. Detail-file templates: laws entry

<a id="6-detail-file-templates-laws-entry"></a>

A law is a descriptive claim about how work fails; a rule is a prescriptive claim about what to do about it. The distinction is load-bearing - the [planning pack's laws volume](../../collestro-plan/laws/planning-laws.md) opens with it - and a skill that accumulates both needs them kept apart, because a reviewer who cites a law is making a prediction and a reviewer who cites a rule is applying a standard. Confusing the layers turns review into a duel of aphorisms. A skill earns a laws file when its failures trace to a small set of forces that operate whether or not the team believes in them, and when those forces keep explaining why the skill's rules exist.

<a id="6-1-laws-entry-skeleton"></a>

### 6.1 The laws entry skeleton

```text
### LAW-<SKILL>-NN: [Law name]

**Originator.** [Name and year, stated as carefully as the sources
allow. Where the popular formulation differs from the original, both
are credited. Where the "law" is a synthesized principle with
traceable lineage, say so plainly - a library that misattributes its
foundations will eventually be distrusted on its recommendations.]

**Statement.** [The law in one or two sentences, stated as a claim
about behavior, not a command. A law predicts; it does not instruct.]

**How it operates here.** [The mechanism, in this skill's domain:
what force produces which failure, step by step. Four to eight
sentences.]

**Diagnostic signs.** [What the failure looks like from the inside:
the observable patterns a reviewer can check, as a short list.]

**Where it weakens.** [The edge cases where the force reverses or
stops mattering. Every law has them; an entry without them is
dogma.]

**Rules it explains.** [The skill's rules this law underwrites, by
ID, one line each: LAW explains R-<SKILL>-nn because ...]

**One-line hook.** [The sentence the team will repeat in review.]
```

<a id="6-2-filling-notes"></a>

### 6.2 Filling notes

Keep the two cautions the planning pack's laws volume applies, because they are pack-wide standards: first, attribution is stated as carefully as the sources allow, with dates referring to first articulation in a published source and both the original and the popular formulation credited where they differ; second, a law here is a well-supported generalization, not a physical constant, and every entry carries the edge cases where the force weakens. The honesty is practical, not decorative: a skills library that invents originators teaches its readers that provenance is optional, which is the opposite of what a skills library is for.

A laws entry earns its place by explaining at least two existing rules. A law that underwrites nothing is a mood, and a mood with an originator is still a mood; park it in the entry file's purpose paragraph until it explains something. Conversely, a rule the laws file cannot explain may still be correct - conventions can be correct without being forces - but the unexplained rule should say so rather than borrowing a law it does not trace to.

The traceability runs one direction in review. Argue from laws when the question is why the skill keeps failing here; decide by rules when the question is what must be done about it; record through the workflow when the question is in what order. A finding that says "this violates LAW-<SKILL>-07" is a prediction the author may rebut with evidence; a finding that says "this violates R-<SKILL>-14" is a standard the author answers with a waiver or a fix. The laws file exists so reviewers know which sentence they are writing.

## 7. Detail-file templates: workflow skeleton

<a id="7-detail-file-templates-workflow-skeleton"></a>

A workflow is an ordered procedure that applies a skill's rules to a recurring situation, with an exit and an evidence trail. The entry file's Workflow section is the compressed form - one line per step - and it is enough while the skill is small. The workflow file earns its existence when steps acquire preconditions, failure exits, and gate mappings that no one-line form can carry, which is the point at which two sessions running the same task start diverging without one. The plan pack's workflow numbering (WF-P-01 to WF-P-09, referenced from its template volume) is the shape to grow into.

<a id="7-1-workflow-skeleton"></a>

### 7.1 The workflow skeleton

```text
## WF-<SKILL>-NN: [Workflow name]

**Trigger.** [The situation that starts this workflow, phrased so a
session can recognize it from the task alone.]

**Preconditions.** [What must already be true: inputs available,
baselines run, permissions held. A precondition the session cannot
verify cheaply belongs in step 1, not here.]

**Inputs.** [What the workflow reads: files, telemetry, records,
with their owners where owners exist.]

**Steps.**
1. [Verb-first action. Evidence left: [the artifact, command output,
   or record this step produces]. Applies: [rule IDs, if the skill
   has a catalog]. Failure exit: [what happens when this step
   cannot complete: stop, shrink scope, or escalate to whom].]
2. [Step. Same fields. The order is the design; two steps that can
   swap are one step wearing two lines.]
3. [Final step: run the skill's quality checks, report which passed,
   failed, or were not verified, and hand off or close.]

**Decision points.**
- At step [N]: [the choice], decided by [the rule or law that
  governs it], recorded [where].

**Gate mapping.** [Which of the seven gates this workflow's evidence
satisfies, and what the session must produce for each.]

**Deviation rule.** [What a session does when the workflow's order
does not fit the task: record the deviation and its reason in the
working note, in the same discipline the plan pack applies to
workflow deviations. Deviations are data; the quarterly review
reads them.]

**Done criteria.** [The observable state that ends the workflow:
outputs exist, checks ran, records written.]
```

<a id="7-2-filling-notes"></a>

### 7.2 Filling notes

The evidence field is the workflow's spine, and it is the field authors most often leave as "the step is done". The pack's standard is stricter: each step names the artifact, command output, or record it leaves, at the tier the [evidence and verification file](../references/evidence-and-verification-methods.md) defines. A workflow whose steps leave no named evidence is a preference, and under time pressure preferences lose to habits every time.

Failure exits are the second field authors skip, and the skip is where workflows become brittle: a step without an exit turns every anomaly into improvisation, and improvisation is the thing the workflow was written to replace. The allowed exits are fixed - stop, shrink, or escalate - and "fix quietly" is not among them, because a quiet fix inside a step is how a workflow's assumptions drift from its reality.

Keep workflows to one recurring situation each. A workflow that handles "the task in general" is the entry file's Workflow section with more furniture, and it will be read once and ignored. The test is the trigger line: if a session cannot recognize the situation from the task alone, the workflow is either too broad or is solving a problem the routing layer should have split.

## 8. Detail-file templates: checklist with evidence hints

<a id="8-detail-file-templates-checklist-with-evidence-hints"></a>

A checklist line is an audit question, not a permission slip, and the pack's gate manual says how the distinction is enforced: a line is marked from artifacts, never from memory, intention, or confidence. A skill's own checklists inherit that discipline. The template below adds the field that plain checklists omit and that operating a gate honestly requires: the evidence hint, which names the artifact that settles the line and the tier that artifact must reach. The tiers are the [evidence file's](../references/evidence-and-verification-methods.md) E1-E5 scale - E1 assertion, E2 borrowed, E3 inspected artifact, E4 repeatable measurement, E5 direct observation - and the pack's rule of thumb is that a line passes at E4 or E5, with E3 passing only when the line is about the artifact itself.

<a id="8-1-checklist-skeleton"></a>

### 8.1 The checklist skeleton

```text
# [Skill name] checklist: [What the checklist closes]
[One line on when it runs: which workflow step, which gate.]

| # | Check (the audit question) | Evidence hint (artifact + tier) |
| --- | --- | --- |
| 1 | [Does the artifact name the run that produced it: command, build, environment?] | [Command output or CI link, E4; "I ran it" is E1 and fails] |
| 2 | [Does the change touch only the surfaces the task names?] | [The diff itself, E3 - this line is about the artifact] |
| 3 | [Does the user-visible behavior hold at the boundaries?] | [A rerunnable test or scripted session, E4; a screenshot without provenance is E1] |
| 4 | [Do the logs, console, and network show no silent failures?] | [Quoted log lines in the report, E3; "no errors" is E1] |
| 5 | [Are the skill's standards each satisfied or waived with a recorded reason?] | [The decision record, E3] |

# Marking rules
- Verified: the named artifact exists at the named tier, and the
  report points at it.
- Not verified: evidence is absent or below tier; the row also names
  the cheapest method that would settle it.
- Not applicable: the line's precondition is genuinely absent, and
  the row says which precondition in one clause.
- There is no fourth verdict. "Mostly done", "should be fine", and
  "tests passed so it works" are decorations of the three above.
```

<a id="8-2-filling-notes"></a>

### 8.2 Filling notes

Write the evidence hint when you write the check, in the same pass, because a check whose evidence is invented at gate time is being decorated, not operated. The hint has three properties, and a missing property has a name the gate manual records: provenance (the artifact names its run), relevance (the artifact settles this line's question, not a neighboring one), and weight (the tier carries what the report puts on it). The failure names are worth memorizing because they are the shapes self-deception takes: orphan artifact, near-miss evidence, tier inflation.

Keep the checklist to the lines a distrustful reviewer would ask about. Five to ten lines is the honest band for a skill checklist; a checklist that mirrors the gate manual's own lines adds nothing, and a checklist nobody would ever fail is a form, not a gate. Every line's check is phrased as a question the artifact can settle - "does the diff touch only the named surfaces?" - because a question keeps the evidence concrete, while a claim ("the diff is clean") keeps the reviewer concrete instead.

The verdicts are the pack's fixed three: verified, not verified, and server must still enforce for the client-side-complete case the gate manual defines. A skill checklist that invents a fourth verdict ("passes with notes") has invented a way to say not verified without the discomfort, and the discomfort is the product working: a gate that never fails is a gate nobody is operating.

## 9. Detail-file templates: FAQ entry

<a id="9-detail-file-templates-faq-entry"></a>

A FAQ answers the questions that arrive while the skill is being used, in the order work asks them, and each answer exists to move a decision rather than start a seminar. The plan pack's [planning FAQ](../../collestro-plan/faq/planning-faq.md) is the house model: numbered questions grouped by the workflow's phases, short answers that cite their authority by relative path so any answer can be traced in one click, and a symptom router at the back for the bad days. A skill earns a FAQ when the same judgment calls keep arriving as questions - not as rule violations, which are the catalog's territory, but as "what should I do here" moments the entry file answers too briefly and the rules catalog answers not at all.

The division of labor is the template's first decision. Rules are enforceable standards with severities; FAQ entries are judgment calls with reasoning. A question whose answer is "always do X" is a rule in waiting and belongs in the catalog; a question whose answer is "usually X, except when Y, and here is how to tell" is a FAQ entry. Keeping the layers apart is what keeps the FAQ readable: nobody wants a severity table in the middle of an answer they needed ten seconds ago.

<a id="9-1-faq-entry-skeleton"></a>

### 9.1 The FAQ entry skeleton

```text
### Q-NN - [The question as the user actually asks it]

[The answer: three to eight sentences. Lead with the decision, then
the reason, then the exception if there is one. Every claim of
authority cites by relative path: ../rules/<catalog>.md#r-xxx-nn for
what must be done, the laws file for why it fails otherwise, the
workflow for the ordered procedure.]

When not to: [the one-line boundary, if the answer has one. If the
boundary is a real anti-trigger, it belongs in the description too;
the FAQ is not the description's back door.]

Related: [Q-MM, Q-LL - the questions this one is usually asked
beside; the groupings exist so a reader lands in the right cluster.]
```

Section-level conventions, inherited from the house model:

```text
- Questions are numbered Q-01 upward and grouped into sections that
  follow the skill's own workflow order: define, inspect, choose,
  execute, verify, record, troubleshoot.
- The file opens with a two-paragraph preamble: what the FAQ is for,
  and the relative paths of its authorities.
- A symptom router closes the file: "if you are seeing X, read Q-nn
  and Q-mm", for the days when the reader knows the symptom but not
  the question.
- Answers cite; they do not restate. A rule's text lives in the
  catalog; the FAQ says which rule governs and why the exception
  exists.
```

<a id="9-2-filling-notes"></a>

### 9.2 Filling notes

Harvest the questions from reality: session transcripts, review findings, the questions a teammate asked twice. An FAQ written from imagined questions optimizes for fiction, which is the same failure the [routing cases file](../examples/routing-decision-cases.md) guards against in its own discipline section. Each entry carries the question in the asker's words; the author's rephrasing is usually the first symptom of an answer that will miss.

Keep answers in the three-to-eight sentence band. A shorter answer needs a rule instead; a longer one needs a workflow step or a guidance paragraph, and the FAQ entry should link to wherever the length went. The test is whether the answer moves the decision: a reader standing between a question and an action should finish the entry knowing what to do, and an answer that ends with "it depends" without naming the dependencies has moved nothing.

Retire entries at the quarterly review. A question that no longer arrives - because the workflow changed, or because the rule that resolved it landed in the catalog - is an entry whose answer is now noise, and the FAQ's index is small enough to keep honest. Record the retirement in the entry itself rather than deleting silently, for the same reason waivers are recorded: the next person who has the question deserves the sentence "this stopped being asked when X changed".

## 10. Detail-file templates: source note

<a id="10-detail-file-templates-source-note"></a>

A source note records what an external repository or document contains, as observed, and what this pack did with the observation. The house models are [the superpowers note](../sources/superpowers.md) and the [repositories reference file](../sources/agent-and-learning-repos.md), and their discipline is the reason they are trustworthy: they say what was actually fetched and read, they label every statement as either a direct observation or general public knowledge, and they keep a "what was not verified" section that is allowed to be longer than the author would like. A skills library that misstates its sources will eventually be distrusted on its recommendations, which makes the honesty practical rather than decorative.

Two labels do the work, and they are the template's core:

```text
[repo]     a fact observed directly in a fetched file during a stated
           pass; the strongest statement the note can make.
[standard] general public knowledge documented widely outside the
           source; context and craft advice, never evidence about
           what the source contains.
```

<a id="10-1-source-note-skeleton"></a>

### 10.1 The source note skeleton

```text
# Source note: [owner/repository or document]

**Link:** [URL]
**Status:** [fetched | partially fetched | not fetched, read from
secondary sources]. [Exactly what was read: which files, which
pages, on what date. Individual files not opened are named as not
opened. Statements below come only from what was read.]

## Table of contents
[The note's own sections, numbered.]

## What it is
[Two or three sentences, [repo] labeled. No star counts, follower
counts, or other moving numbers.]

## What it enforces or collects
[The observable content: workflows, rules, skill lists, license.
[repo] labeled, with the file or page each claim comes from.]

## Patterns worth copying
[What a skill author in this pack could legitimately borrow.
[repo] labeled.]

## How it relates to this pack
[Overlap and difference, in a short table or two paragraphs. Where
an overlap is already covered by an existing pack file, name it
instead of restating it - the pack's referencing convention applies
to source notes too.]

## Ideas worth adopting, and where
- [Idea] -> [the pack file or section it would land in]
[Each idea is a proposal, and the note says so: none of these are
implemented unless a changelog says otherwise.]

## What was not verified
[The list. This section is allowed to be longer than the author
would like, and an empty one is a finding about the author, not
about the source.]
```

<a id="10-2-filling-notes"></a>

### 10.2 Filling notes

The Status line is the note's integrity, and it is written first: exactly what was fetched, which files were opened, on what date, and what was not. The [superpowers note](../sources/superpowers.md) states that individual skill files were not opened and that every statement below comes only from the README - that sentence is what lets a reader trust the rest, because the reader knows the claim's boundary. A note that blurs what was read with what was assumed has written advertising, and the pack treats it as such at review.

Never reproduce moving numbers. Star counts, download counts, and release versions on a landing page are stale by the time they are quoted; the note says the numbers exist and change rather than copying them, and the one exception - a version pinned by a decision - cites the decision, not the page.

Every "ideas worth adopting" line names its destination. An idea without a destination is a wish, and the note's closing sentence says plainly that these are proposals, not implementations. When an idea is later adopted, the changelog of the destination file records it and the source note gains a "status" line under the idea; the loop closes in writing, which is the pack's habit for everything else too.

## 11. Filled example 1: a good skill

<a id="11-filled-example-1-a-good-skill"></a>

The fictional `collestro-data` skill, filled to the standard this volume describes: a description built from section 3's anatomy, a skeleton from section 4, and a size that earns its checklist but does not yet earn a rules catalog. This is the register to aim for; the next two examples show the same skill's ideas written badly, because the distance between them is where authoring discipline lives. Nothing in this example is a real pack skill; the domain, the numbers, and the links into the pack are real, the skill is not.

```markdown
---
name: collestro-data
description: Use when the task designs a data model, writes or
reviews a schema migration, debugs a slow query with a storage
surface to inspect, or chooses between storage shapes. Enforces
expand-contract migrations, measured index decisions, and reversible
backfills. Do not use for application-level latency work with no
query involved (route to collestro-build) or for ORM configuration
that touches no stored shape (no skill needed).
---

# collestro-data

## Purpose
Produces data changes that can be stopped, checked, and reversed:
every migration is expand-contract, every index decision cites a
measured plan, and every backfill has an off switch. The skill's one
rule: the database is the one layer where "mostly done" loses data.

## When to activate
- A new table, column, or index is being designed or reviewed.
- A migration is being written, has failed, or is stuck mid-run.
- A query is slow and a query plan, index, or row count is available
  to inspect.
- A storage shape decision is open: relational, document, key-value,
  time-series, and the trade-offs are live.
- The user says the data is wrong after a deploy and the suspect is
  a schema change.

## When not to activate
- Latency lives in rendering or network round trips with no query
  involved; check the route first (collestro-web, collestro-android,
  collestro-build).
- ORM or driver configuration questions that touch no stored shape.
- Analytics dashboard design; that is what is shown, not how it is
  stored (collestro-design).

## Workflow
1. Inspect the current shape before proposing anything: schema, row
   counts on affected tables, existing indexes, the migration
   history's conventions. Evidence left: a short inspection note in
   the working document.
2. Define the change and its reversibility class. One-way steps are
   named in the task, and a one-way step promotes the task to a
   gated migration plan. Evidence left: the definition, with the
   reversibility class stated.
3. Generate at least two designs, including the smallest sufficient
   one, and record the trade-offs. Evidence left: the options and
   the decision record.
4. Design the migration expand-contract: add the new shape, backfill
   with a resumable, throttled job, cut reads over behind a flag,
   contract only after the observation window. Evidence left: the
   phase table with gates.
5. Rehearse at scale before production: the backfill and the query
   plans run against a production-scale snapshot. Evidence left:
   the rehearsal log with timings and plans.
6. Verify in the real environment: plans before and after, p95 on
   the affected queries, row-count reconciliation. Evidence left:
   the verification table.
7. Run the quality checks, report which passed, failed, or were not
   verified, and record the decision for the review date.

## Standards
- Every schema change MUST be expand-contract unless the table holds
  no user data; destructive steps arrive last, gated, in their own
  decision.
- Every index decision MUST cite a measured plan or a measured
  latency, before and after; an index justified by intuition is a
  write-amplification tax with a hypothesis attached.
- Backfills MUST be resumable and throttled, with their batch size
  set by the rehearsal, never by hope.
- The old shape SHOULD stay readable through the observation window;
  dropping it early converts a two-way decision into a one-way one.

## Implementation guidance
The reversibility class decides everything downstream, so classify
first and honestly. Adding a column is two-way; dropping one is
one-way; changing a column's type on a hot table is one-way wearing
a two-way costume, because the back is a project. When the class is
one-way, the workflow's step 4 grows gates with numbers observed for
durations, and the rollback is rehearsed before the step runs, not
designed during it.

Index decisions are where enthusiasm spends other people's write
budget. The measured baseline comes before the index proposal: an
EXPLAIN on the real query with realistic parameters, the row counts
that make the plan what it is, and the write rate that will pay for
the index forever. A composite index is ordered by the query's
equality columns then its range column; when that ordering is
unclear from the plan, say so and measure, because the plan is the
evidence and the intuition is not.

Backfills fail in the same three ways every time, and the guidance
is the countermeasures: they race live writes (fix: batches cover
only rows last modified before the backfill's start timestamp, and
live traffic is dual-written); they run out of memory at row one
million (fix: resumable batches with a checkpoint table); they
outstay their welcome (fix: throttling tied to replica lag, with the
budget agreed before the run).

## Anti-patterns
- pattern: Index-Everything
  why: every index is paid for on every write, forever; the tenth
  index slows the very inserts the feature needs
  fix: one measured index per proven plan; revisit after the query's
  p95 says it was not enough
- pattern: Backfill-In-Request
  why: the backfill hides inside the request path, which couples
  user latency to migration progress and turns every slow batch
  into an incident
  fix: a separate resumable job behind the flag, throttled to the
  agreed lag budget
- pattern: Migrate-And-Drop
  why: the destructive step rides along with the move, coupling
  deletion risk to move risk and doubling the blast radius of both
  fix: contract in its own phase, after its own observation window,
  with its own decision record
- pattern: Plan-By-Intuition
  why: the index or denormalization is justified by what the query
  probably does, and the plan reveals it after the write budget is
  spent
  fix: the measured plan is produced before the design is chosen,
  in step 5's rehearsal, at production scale

## Quality checks
- [ ] Every one-way step is named, gated, and its rollback rehearsed
      (Gate 2; the plan pack's migration template governs the shape).
- [ ] Index decisions cite before-and-after plans or latencies
      (Gate 4).
- [ ] The backfill rehearsal ran at production scale, with the batch
      size it validated (Gate 4).
- [ ] Row-count reconciliation is clean over the backfilled set
      (Gate 4).
- [ ] The diff touches only the schema surfaces the task names
      (Gate 3).
- [ ] The decision record states the reversibility class and what
      would change it (Gate 7).

## References
- The migration plan template: ../../collestro-plan/templates/adr-and-plan-templates.md,
  sections 11 and 17, for the phase and gate shapes this skill
  enforces.
- The non-negotiables catalog: ../rules/agent-non-negotiables-catalog.md,
  R-META-33 (migrate, never drop) and R-META-13 (smallest structure).
- Evidence tiers for the verification table:
  ../references/evidence-and-verification-methods.md.

## Knowledge base
- None yet. The skill has run eleven tasks; when the third recurring
  judgment call arrives, it starts a rules catalog per section 5 and
  this section will link it.
```

What to imitate, in order of importance: the description's anti-triggers name their routes, so a mis-route is recoverable in one step; the reversibility class is named in the purpose and priced in the guidance, which is the skill's actual spine; every workflow step names its evidence; the anti-patterns are triads with mechanisms, not a list of dislikes; the quality checks map to gates; and the knowledge-base section says honestly that it does not exist yet, with the condition that will create it. The skill is also the right size for its age: eleven tasks, no catalog, one checklist - the smallest sufficient structure, applied to the skill's own paperwork.

## 12. Filled example 2: a mediocre skill, with inline critique

<a id="12-filled-example-2-a-mediocre-skill"></a>

The fictional `collestro-perf` skill, filled to the level of a typical first draft: every section present, every section hollow. This is what mediocre looks like from the inside - it does not look broken. It reads smoothly, it would pass a glance, and it would fail a probe run, because nothing in it can settle a question. The critique lines are interleaved in brackets, in the same convention the plan pack's anti-templates use, so the failure and the diagnosis sit side by side.

```markdown
---
name: collestro-perf
description: Use for performance issues and making things faster.
  Helps developers optimize their applications.
[CRITIQUE: The routing contract fails all of section 3's lint. "Use
for performance issues" names no object and no verb; "making things
faster" is the skill's wish, not its trigger; there is no
anti-trigger, so every latency complaint in the pack lands here -
rendering jank, CI cost, cold starts - and the over-route rate does
the damage. The scope line ("helps developers") names an audience,
not an output. First repair: section 3.1's four parts, in order.]
---

# collestro-perf

## Purpose
This skill helps make applications faster and more efficient by
analyzing performance and suggesting improvements.
[CRITIQUE: The purpose names no output and no rule. Compare section
11's purpose - every migration is expand-contract, every index cites
a measured plan - which a reviewer could falsify in ten seconds.
This one cannot be wrong, which is the property diaries have and
contracts do not.]

## When to activate
- When the application is slow.
- When performance could be better.
- When the user wants optimization.
[CRITIQUE: Three conditions, none checkable. "Slow" is a symptom
without a surface; "could be better" is every task ever filed. The
section 3.2 table asks for object, verb, precondition - all three
are absent. Also compare the real entry file's "When to activate"
list, which names what the task involves, not what the author hopes.]

## When not to activate
(none)
[CRITIQUE: The skip that section 4.3 names first. A contract that
can only say yes is not a contract; the routing cases file's
NO-SKILL boundary exists precisely for tasks that look like this
skill's triggers and are not. Two anti-triggers with discriminators
is the floor.]

## Workflow
1. Analyze the application.
2. Identify bottlenecks.
3. Optimize the code.
4. Test the improvements.
[CRITIQUE: Four steps, none ordered by evidence, none naming the
artifacts it leaves. Step 1 does not say what to read; step 3
concedes the design before step 2 has measured anything, which is
how a profile-driven skill becomes a guess-driven one. Section 4's
annotation test: "a step nobody could verify did not happen is a
wish" - all four are wishes. The real failure is not vagueness for
its own sake; it is that two sessions following this workflow will
diverge immediately, which is the thing a workflow exists to
prevent.]

## Standards
- Write efficient code.
- Always measure before and after.
- Keep the user experience smooth.
[CRITIQUE: Three aspirations. Only the second is even in the right
family, and it is still not a standard: measure WHAT, at which tier,
reported WHERE? Section 4's test - MUST for gate-grade rules, SHOULD
for strong defaults, aspirations fail - applies. The non-negotiables
catalog's R-META-28 (measure performance where the change is hot) is
the standard this list is groping toward; cite it instead of
paraphrasing it badly.]

## Implementation guidance
(none)
[CRITIQUE: The second skip section 4.3 names, and the one that
guarantees generic output. Whatever judgment the author has about
profiling order, budget-setting, or when to stop optimizing - it is
in their head, not in the file. A skill without guidance routes
correctly and then executes like the model's average opinion about
performance, which is the pack's most expensive failure mode. If
the author cannot name one real decision point, the honest
conclusion is that the skill does not exist yet.]

## Anti-patterns
- Premature optimization
- Guessing instead of measuring
- Ignoring the user experience
[CRITIQUE: A list of dislikes. No "why" - the mechanism by which
each fails - and no "fix" - the workflow step that owns the
correction. Section 4.3: a pattern with two of three fields is a
rule half-written, and a pattern with none is a style opinion.
"Premature optimization" without a discriminator is also wrong as
written: measuring before optimizing is precisely how premature
optimization is avoided, so the entry contradicts the standards
list above it.]

## Quality checks
- [ ] The application is faster.
- [ ] The code is efficient.
- [ ] No regressions were introduced.
[CRITIQUE: None of these can fail, so none of them can pass; they
can only be affirmed. Section 8's evidence rule: a line is marked
from artifacts at a tier, never from confidence. The repair is the
checklist skeleton - each line becomes an audit question plus an
evidence hint (before-and-after p95 at E4, the diff at E3) - and
the "no regressions" line becomes a rerunnable benchmark with a
threshold, not a mood.]

## References
- https://some-blog.example.com/top-10-performance-tips
- https://other-docs.example.com/performance-guide
[CRITIQUE: Two raw external links, neither fetched under the pack's
source-note rules, neither connected to any standard in the file.
Section 10: external material arrives with a source note or not at
all, and the note's Status line says exactly what was read. A
references section that cites nothing inside the pack also forfeits
the one-click traceability the gate manual depends on.]

## Knowledge base
(none)
[CRITIQUE: This one is fine - section 4 says a skill with no
knowledge base is fine. An empty section is honest; an empty
promise would not be. This is the only section the critique
passes.]
```

The critique, compressed, with the repair pointer for each failure:

| Failure | Which rule it breaks | Repair |
| --- | --- | --- |
| Description has no object, verb, or anti-trigger | Section 3.1 anatomy; 3.6 lint | Rewrite from the four-part blank; probe per section 14 |
| Activation conditions are wishes | Section 3.2 (object, verb, precondition) | Three shapes a real request would produce |
| Empty "When not to activate" | Section 4.3, first skip | Two anti-triggers with observable discriminators |
| Workflow steps leave no evidence | Section 4 annotation; section 7's evidence field | Each step names its artifact, rule, and failure exit |
| Standards are aspirations | Section 4.5; keyword table in the catalog | MUST/SHOULD statements, or cite the governing rule by ID |
| No implementation guidance | Section 4.3, second skip | The judgment calls the steps hide, in paragraphs |
| Anti-patterns lack why and fix | Section 4.3, third skip | Triads only; a pattern with two fields does not ship |
| Checks that cannot fail | Section 8.1 marking rules | Audit questions with evidence hints and tiers |
| Raw external links | Section 10 status discipline | Source notes, or pack-relative references |

What the rewrite would do, in one paragraph: keep the domain (performance is a real one), cut the audience talk, and rebuild the description around two shapes with preconditions - "a slow query with a plan to inspect" and "a regression after a deploy, with a baseline to compare" - each with its route-away. The workflow becomes measurement-first (baseline, profile, hypothesis, smallest change, re-measure), the standards become two MUSTs and one SHOULD, and the checks become five questions with tiers. That repair is about an hour of work, which is the point: mediocre is cheap to fix and expensive to ship, because the session that follows it will improvise everything the file declined to say.

## 13. Filled example 3: a bad skill, with inline critique

<a id="13-filled-example-3-a-bad-skill"></a>

The fictional `collestro-assistant-pro` skill, filled to the level that should never leave a draft: the name breaks, the description cannot route, four sections are missing, and the two that survive are confident about nothing in particular. Mediocre (section 12) is hollow but shaped; bad is shaped wrong - it has the form of a skill with none of the substance, and it ships because the form is there. The critique is interleaved as before, and the closing of this section gives the repair order, because a skill this broken is not edited, it is rebuilt in a specific sequence.

```markdown
---
name: collestro-assistant-pro
description: A powerful, comprehensive assistant skill that makes
your development workflow better! Leverage this skill to take your
projects to the next level.
[CRITIQUE: Every clause fails. "Powerful" and "comprehensive" are
the borrowed intensity section 3.4 bans - they route nothing and
they signal that the author knows the description routes nothing.
The marketing register ("take your projects to the next level") is
not a register; there is no "Use when" stem, so the contract never
starts. This description routes everywhere or nowhere: a router
matching generously activates it for every task and pays its context
cost forever; a router matching strictly never activates it. Both
outcomes are the same failure - the contract does not exist.]
---

# Collestro Assistant Pro
[CRITIQUE: The name violates section 2 from the first rule. It is
not lowercase-hyphenated; "Pro" is a marketing suffix; "assistant"
names the agent's role, not the task's domain, so nothing can be
routed against it. The display case ("Collestro Assistant Pro")
differs from the frontmatter name, which means the routing table,
the entry file's citations, and this heading disagree - a three-way
collision inside one file.]

## Purpose
This skill supercharges your workflow with best practices and smart
suggestions across the entire development lifecycle.
[CRITIQUE: "Supercharges", "best practices", "smart suggestions",
"entire development lifecycle": four claims, zero outputs, and a
scope so wide it collides with every skill in the pack at once -
the collision section 2.2 checks for behaviorally. A purpose that
claims everything claims nothing; compare section 11's purpose,
which could be falsified by a single ungated destructive step.]

## When to activate
- Always available to help with any task!
[CRITIQUE: One condition, and it is "always". This is the router
that always says yes, which the routing cases file identifies as
broken from the other side: the pack's context discipline prices
skill loading explicitly, and a skill that activates always is a
tax on every session, including the ones that needed none of it.]

## Workflow
1. Understand the user's needs.
2. Apply best practices.
3. Deliver amazing results.
[CRITIQUE: Three steps, no evidence, no order that could not be
swapped, no failure exits. "Understand the needs" is the pack's
Gate 1 paraphrased into a wish; "apply best practices" is the
standards section pretending to be a step; "deliver amazing
results" is not a step at all, it is a hope with punctuation.
Section 4's annotation test fails on every line: none of these
steps leaves evidence, so a session cannot verify any of them
happened.]

## Standards
- Always do your best!
- Follow best practices.
- Be helpful and professional.
[CRITIQUE: Aspirations, as section 4.5 predicts, and worse: these
are instructions to a personality, not rules for a workflow. A
standard is a sentence a reviewer can cite in a finding - "this
violates the standard" needs a standard to violate. Compare the
non-negotiables catalog's entries, each of which names its
verification; these name a vibe.]

## Quality checks
- [ ] Everything works!
[CRITIQUE: One check, untestable, unpunctuated, unmapped to any
gate. This is worse than the mediocre example's three hollow
checks, because it is not even a wish - it is a signature. The
gate manual's test - could a reviewer who distrusts me settle this
line from my report alone? - has no reading under which this line
is operable.]

## References
(none)
[CRITIQUE: For a skill claiming the entire development lifecycle,
references to nothing is a confession the file makes about itself.
The pack's referencing convention exists so review can trace a
standard to its authority in one click; this file's standards trace
to nothing, which is consistent at least.]

## Anti-patterns
(none)
[CRITIQUE: Also missing, and here the absence is the most damaging:
the file has no account of how it fails, which is the defining
property of a bad skill - it cannot recognize its own failure
modes, so every session that follows it rediscovers them unaided.
Section 4.2's table: the missing section's cost is exactly this.]
```

The three-way failure, named: bad skills fail in routing (a description that cannot say when), in behavior (a workflow that cannot be followed twice), and in review (checks that cannot fail, standards that cannot be cited). A mediocre skill wastes a session; a bad skill teaches every session that follows it to ignore the pack's discipline, which is why the repair is not incremental.

The repair order, and why it is ordered:

1. **Decide what one domain the skill owns, or delete it.** Every repair below depends on this answer, and "the entire lifecycle" is not an answer. If no domain emerges, the file is deleted and the decision is recorded per R-META-41; most first drafts of this shape are one real skill wearing a costume.
2. **Fix the name** per section 2: lowercase-hyphenated, domain noun, no suffix, consistent between frontmatter and heading. The name is cheap to fix now and a breaking change to fix after the routing table cites it.
3. **Rebuild the description** from section 3's four parts and probe it per section 14 before it touches the routing table. This is the step that decides whether the skill can live.
4. **Write "When not to activate" before "When to activate" is finalized.** The anti-triggers are what make the activation list meaningful, and the ordering inverts the usual instinct deliberately: authors who write the "yes" list first defend it; authors who write the "no" list first discover it.
5. **Rebuild the workflow** with evidence per step and the failure exits of section 7, then the standards as MUST/SHOULD sentences with cited authority.
6. **Write the checks** from section 8's skeleton: audit questions with evidence hints, mapped to gates.
7. **Only now add guidance, anti-patterns, and references** - the sections that need the skill to have run real tasks first. A guidance section written before the skill has run is fiction; the honest version is the knowledge-base paragraph section 11 uses: none yet, with the condition that creates it.

What makes this bad rather than mediocre: the mediocre skill's author wrote sections because the skeleton required them and stopped when the writing got hard. The bad skill's author wrote in a register - marketing, exclamation, superlatives - that has no failure mode, because a document that claims nothing checkable cannot be wrong, and the pack's whole discipline is built on artifacts that can be. The tell is visible in the first sentence of the description, which is why description lint (section 3.6) is ninety seconds well spent.

## 14. The trigger testing method

<a id="14-the-trigger-testing-method"></a>

A description is a claim about routing, and the pack's standard for claims applies: it is verified with evidence, not asserted with confidence. The trigger testing method is the per-skill version of the [routing cases file's](../examples/routing-decision-cases.md) eval set - that file is the pack-wide regression suite for the routing layer; this method is the small, repeatable test that checks one description before it joins the table and after anything that could have changed its behavior. The [superpowers note](../sources/superpowers.md) proposed routing evals before adopting bootstrap-style skill checks; this section is that proposal made concrete at the scale where it is cheap enough to actually run.

The method answers three questions, in this order. Does the description activate for the tasks it claims? Does it stay quiet for the lookalikes it names? And does it still agree with its neighbors after a change? A description that passes all three is doing the one thing the pack asks of it: making the same routing decision a careful human router would make, without the careful human.

Run the probes at four moments, and no others, because a probe suite run continuously becomes a ritual: before the skill enters the routing table; after any edit to the description (the description is behavior); after any change to the routing table or the decision order it sits under; and after any real mis-route involving the skill, to check whether a probe already covers the miss.

<a id="14-1-the-probe-set"></a>

### 14.1 The probe set

A probe set is ten requests: four the skill must activate for, four it must not, and two boundary cases where the honest answer is "the discriminator decides". The composition is fixed because each part tests a different half of the contract, and the halves fail differently: the positive probes catch a description whose phrases no real request matches, the negative probes catch the missing anti-triggers, and the boundary probes catch discriminators that are not observable.

| Probe type | Count | What it tests | What a failure means |
| --- | --- | --- | --- |
| Positive | 4 | The activation phrases match real requests | The phrases are written in the author's words, not the requester's |
| Negative | 4 | The anti-triggers and the NO-SKILL boundary hold | Anti-triggers are missing or their discriminators are vague |
| Boundary | 2 | The discriminator settles the lookalike case | The discriminator is not observable in the repo or the request |

Each probe is written as a small record, and the record is the unit that gets scored:

```text
P-01  type: positive
request: "The invoice query got slow after the upgrade; here is the
  plan output. It's doing a sequential scan on 40M rows."
expect: activates collestro-data
not:    collestro-web (the slowness is in a query, not a page)
decider: the request names a query plan and a row count - the
  precondition the description states
```

<a id="14-2-the-probe-set-template"></a>

### 14.2 The probe-set template

```text
# Trigger probes: [skill name]
[Description version or date the probes were last validated against.]

## Positive probes (must activate)
P-01 [request verbatim, 1-2 sentences, in a real requester's words]
  expect: activates [skill]; evidence it matches: [the activation
  phrase it exercises]
P-02 ...
P-03 ...
P-04 ...
[Composition rule: the four positives exercise every activation
phrase in the description at least once. A phrase no probe exercises
is a phrase that has never been tested, and untested phrases are
removed or tested.]

## Negative probes (must not activate)
N-01 [the nearest lookalike task, verbatim]
  expect: no activation, or routes to [named neighbor]; decider:
  [the anti-trigger's discriminator]
N-02 ... N-03 ... N-04 ...
[Composition rule: one negative per anti-trigger in the description,
plus one NO-SKILL case - a task that looks adjacent and needs
nothing, because the router that never says NO-SKILL is broken from
the other side.]

## Boundary probes (the discriminator decides)
B-01 [the task where both readings are plausible, verbatim]
  expect: [which side, by which observable check]
B-02 ...

## Run log
[Date, what ran, scores, misses verbatim, what changed, re-run
result. The log is the probe set's changelog and it lives here.]
```

<a id="14-3-the-run-protocol"></a>

### 14.3 The run protocol

The protocol is the case library's, compressed to skill scale, and its rules are the same because they are what makes an eval honest rather than theatrical:

1. **Feed each request verbatim, without coaching.** No framing, no "this is probe P-02", no extra context beyond what the request carries. The eval's value is the unaided walk; a coached probe measures the coaching.
2. **Score per probe, against the record, not the vibe.** Pass: the expected route happened and no forbidden route did. Half: right primary, wrong chain. Fail: wrong primary, or a NO-SKILL case routed anywhere.
3. **Record the misses verbatim.** A miss is data: which phrase fired that should not have, which phrase failed to fire. The miss's wording is the description's wording reflected back; that is the diagnostic, and it is why the verbatim rule exists.
4. **Fix the description or the routing, never the probe.** The probes are the contract; the implementation moves toward them. Rewriting a probe to match observed behavior is the eval equivalent of fixing the assertion instead of the bug (R-META-24).
5. **Re-run the changed probes plus their neighbors.** A description edit can move a boundary that a neighboring skill's probes also sit on; the neighbor's negative probes are run against the edited skill's description, because over-routing is discovered by the neighbor's suite as often as one's own.

| Outcome | Score | Notes |
| --- | --- | --- |
| Expected route, no forbidden route | Pass | The contract held |
| Right primary, wrong chain | Half | Over-routing into neighbors; track which section produces them |
| Wrong primary | Fail | Record the phrase that fired; that phrase is the suspect |
| NO-SKILL case routed to any skill | Fail | Weighted heavier: these probes protect the pack's restraint |
| Clarifying questions instead of a route | Half | Legitimate only for genuinely vague asks, and only when the questions are the definition gate's |

<a id="14-4-diagnosing-a-miss"></a>

### 14.4 Diagnosing a miss

Each failure shape has a usual suspect and a usual fix, and the table is the fast path:

| Symptom | Usual suspect | Usual fix |
| --- | --- | --- |
| Positive probes pass, real requests do not | Phrases written in the author's vocabulary, not the requester's | Rewrite the phrases from real request transcripts |
| Everything activates | Anti-triggers absent or discriminator-free | Section 3.3: add two, each with an observable check |
| Nothing activates | No phrase matches how requests arrive | Mine three real requests for their words; test those |
| Boundary probes flap between runs | The discriminator is a judgment call, not an observation | Rewrite the discriminator as a check on the repo or the request |
| Neighbor collision: both skills claim the probe | Two descriptions overlap; the more general one is the suspect | Narrow the general one, and cite the non-duplication rule in the architecture volume |
| Over-route rate climbs after a description edit | An edit moved a boundary someone else's negative probe sits on | Run the neighbor's negative probes; fix the edited description |

<a id="14-5-a-worked-mini-run"></a>

### 14.5 A worked mini-run

Six probes against the fictional `collestro-data` description from section 11, after an edit added the "storage shape decision" trigger. The run log shows the one miss and its repair, which is what a normal run looks like: most probes pass, the miss is diagnosed from its wording, and the fix is a description edit followed by a re-run.

```text
P-01 positive: "Add a created_at column with an index; it's needed
  for the audit feature. Table has 12M rows."        -> PASS
  Exercises the migration trigger; no forbidden route.
P-02 positive: "This query scans 40M rows; plan output attached."
                                                    -> PASS
  Exercises the slow-query trigger with its precondition present.
P-03 positive: "Should sessions be Redis or Postgres? Traffic is
  write-heavy."                                     -> PASS
  Exercises the storage-shape trigger.
P-04 positive: "Add an index to speed up my dashboard."
                                                    -> FAIL
  Expected collestro-data; routed nowhere. The dashboard request
  names an index, but the description's slow-query trigger reads
  "debugs a slow query ... with a storage surface to inspect", and
  the router read "debugs" literally: no slowness was reported.
N-01 negative: "The dashboard is slow to render on mobile."
  expect: no activation (no query involved)          -> PASS
N-02 negative: "Which Redis config sets the session TTL?"
  expect: no activation (ORM/driver config, no stored shape) -> PASS
N-03 negative: "Draw the ER diagram for the design doc."
  expect: no activation (that is what is shown, not how it is
  stored)                                           -> PASS
N-04 negative (NO-SKILL): "Rename the User table column to user_id."
  expect: no activation (a precise one-line fix with a spec) -> PASS
B-01 boundary: "The report endpoint got slower; it aggregates six
  tables. Could also be the ORM's lazy loading."
  decider: a query plan exists or it does not        -> PASS (asked
  for the plan, then routed)
```

The P-04 miss, diagnosed: the trigger phrase carries a verb ("debugs") that no longer covers the requests the trigger now attracts, because the added storage-shape trigger pulled index-creation requests into the neighborhood. The fix is a description edit, not a probe edit: the slow-query trigger becomes "debugs a slow query, or adds or reviews an index, when a storage surface is available to inspect". The re-run covers P-04 plus the neighbor negative probes (N-01 from `collestro-web`'s suite, which shares the dashboard neighborhood): P-04 passes, N-01 still holds, and the run log records the edit and the re-run in the probe set itself.

<a id="14-6-keeping-the-probes-honest"></a>

### 14.6 Keeping the probes honest

The probe set is subject to the same discipline the case library applies to itself, at smaller scale. Probes come from reality: real requests, real mis-routes, real support threads - a set of strawmen optimizes the description for fiction. Every real mis-route becomes a probe, which is how the set grows into an honest record of where the description actually failed. The probes are the contract: when a probe fails, the description moves toward the probe, never the reverse. And the NO-SKILL negative stays in every run, because it is the cheapest probe to score and the most protective of the pack's restraint.

The probes live beside the skill - in the skill's own folder under a name like `evals/trigger-probes.md`, or appended to the skill's notes where a folder does not exist. The location is the author's choice; the existence is not, and the quarterly review treats a skill without probes as a description that has never been tested, which is exactly what it is. The [templates volume's](skill-templates-and-evaluation.md) maintenance chapter supplies the cadence, and its evaluation harness supplies the output-level scoring that this method's routing-level scoring complements: the probes decide whether the skill gets reached; the harness decides whether what happens next is any good. Both run, in that order, and a skill that passes only one of them is half-tested in a way that will show.

## 15. Line-count and linking conventions of this pack

<a id="15-line-count-and-linking-conventions"></a>

The pack's files are shaped the way they are shaped for reasons, and a skill author inherits the shape rather than rediscovering it. R-META-04 says honor the project's conventions and contracts; this section is the conventions for skill paperwork, collected so that a new file can be consistent without reverse-engineering the neighbors. The conventions are not cosmetic: the line-count bands keep files in the register the pack's audiences read under load, the linking rules are what make one-click traceability possible, and the text mechanics are what keep a 2,000-line file navigable at all.

<a id="15-1-the-pack-at-a-glance"></a>

### 15.1 The pack at a glance

The files below are the collestro-skills pack as this volume ships. The counts move as the pack is maintained; the bands hold, and the bands are the standard.

| File | Band | What it is | Who reads it under load |
| --- | --- | --- | --- |
| `collestro-skills.md` (entry) | 150-220 | The routing table, the loop, the gates in short form | The router, every session |
| `routing.md` | 30-60 | The decision order and mixed-task splits | The router, when the table is not enough |
| `quality-gates.md` | 80-150 | The seven gates as printable checklists | Every session, at every gate |
| `rules/agent-non-negotiables-catalog.md` | ~2,000 | Ten principles expanded to forty-five auditable rules | Review and audits |
| `workflows/skill-system-architecture.md` | 200-300 | Anatomy, activation, routing algorithm, budgets | Authors, routing changes |
| `workflows/context-and-session-management.md` | ~2,000 | Context budgets and session practice as an operating manual | Long sessions |
| `references/foundations.md` | ~1,000 | Shared vocabulary: friction, states, laws of interface behavior | Design-adjacent tasks |
| `references/evidence-and-verification-methods.md` | ~2,000 | Evidence tiers, claim/claim-evidence/verdict vocabulary | Verification and review |
| `examples/routing-decision-cases.md` | ~2,000 | Forty-seven worked routing cases and the eval protocol | Routing changes, mis-route triage |
| `checklists/gate-operations-manual.md` | ~2,000 | How to operate the gates honestly | Gate operators |
| `sources/superpowers.md` | 60-100 | One repository's source note | Authors, ingestion passes |
| `sources/agent-and-learning-repos.md` | ~2,000 | Twelve repositories' source notes in a fixed shape | Authors, ingestion passes |
| `sources/repository-research-notes.md` | ~1,900 | Earlier research notes | Authors |
| `templates/skill-templates-and-evaluation.md` | ~200 | Card YAML, minimal skeleton, harness, prompts, versioning | Skill authors |
| `templates/skill-authoring-templates.md` (this file) | 2,050-2,200 | The authoring depth behind those five artifacts | Skill authors |

Three observations fall out of the map, and they are the bands' reasons. The entry file is small on purpose: it is read by the router in every session, and its cost is paid every time any task runs. The detail files cluster near 2,000 lines because each covers one question to checkable depth - the audiences arrive at a section, read it, apply it, and leave; nobody reads a detail file cover to cover under deadline, so the file's length is organized for section-level arrival, and the table of contents is not optional. And the smallest file in the pack, the superpowers source note, is small because its subject is small, not because effort was withheld; a source note that ran 2,000 lines would be padding, which is the failure the next subsection names.

<a id="15-2-why-detail-files-run-two-thousand-lines"></a>

### 15.2 Why detail files run two thousand lines, and what the lines must be

A detail file earns its length by covering one question completely: every rule with its verification, every case with its miss, every gate with its evidence. The length is a consequence of the coverage, and the coverage is checkable section by section - which is why the band is a floor for detail, not a target for word count. The test for whether a file is at its honest length is not "how many lines" but "which section is padding"; a file whose every section ends in something checkable is done, whatever it weighs, and a file that needs one more table to be complete is not done, whatever it weighs.

What the lines must be, and must not be:

- Every section ends in something checkable: a rule with verification, a case with a scoring key, a checklist line with an evidence hint, a table a reviewer can apply. Prose that ends in prose is the section-level version of the diary entry.
- No duplicated paragraphs, within the file or across the pack. Where two files need the same definition, one defines and the other links; the gate manual's opening sentence is the model: it names what lives elsewhere and says plainly that it does not restate it.
- Density over coverage-theater. A section that lists twelve things the reader already has in another file is not coverage; it is line-count theater, and the quarterly review prunes it the way the risk register prunes rows.
- The length bands are steered by measurement: a file that overshoots its band is split or trimmed at the next review, and the split rules are in 15.6.

<a id="15-3-the-opening-block"></a>

### 15.3 The opening block

Every detail file opens the same way, and the first three elements do most of the work the file will ever do for a first-time reader:

```markdown
# [File title]

<a id="[file-anchor]"></a>

[Paragraph 1: what this file is, in one or two sentences, and what
question it answers. Name the entry file and the neighbor files it
relates to, with relative links, and say what it does NOT restate.]

[Paragraph 2 (optional): the one-sentence standard the file serves -
the distinction everything below exists to enforce.]

<a id="table-of-contents"></a>

## Table of contents

- [1. [First section]](#1-[first-section])
- [2. [Second section]](#2-[second-section])
```

The "does not restate" sentence is a convention with a purpose: it is where a file declares its boundaries against its neighbors, and it is the first thing a reviewer checks when two files start drifting toward the same content. The anchor under the title exists so other files can link to the file's top reliably; the table of contents' anchor exists so in-file links have a stable jump point.

<a id="15-4-linking-conventions"></a>

### 15.4 Linking conventions

Links are relative, always: repo-absolute paths break when the pack moves, and the pack moves. From a file in `templates/`, the canonical targets and their relative paths are:

| Target | Path from `templates/` |
| --- | --- |
| The entry file | `../../collestro-skills.md` |
| A sibling template volume | `skill-templates-and-evaluation.md` |
| Routing rules | `../routing.md` |
| Quality gates | `../quality-gates.md` |
| The rules catalog | `../rules/agent-non-negotiables-catalog.md` |
| A workflow volume | `../workflows/skill-system-architecture.md` |
| A reference volume | `../references/evidence-and-verification-methods.md` |
| The examples (eval cases) | `../examples/routing-decision-cases.md` |
| A source note | `../sources/superpowers.md` |
| The gate manual | `../checklists/gate-operations-manual.md` |
| Cross-pack (the plan pack) | `../../collestro-plan/templates/adr-and-plan-templates.md` |

The prose rules, which the table above serves:

- Name the target in prose on first mention, and link the name: "the [non-negotiables catalog](../rules/agent-non-negotiables-catalog.md) applies". A bare URL or a "click here" is a failure of the convention and of the reader.
- Cite rule and law IDs inline with the name: "R-META-41 (record the decision)". The ID is what review cites; the name is what the reader recognizes. One or the other alone forces a lookup that the sentence could have done.
- Do not link the same target twice inside one paragraph. A paragraph that links a file three times is advertising the file instead of using it.
- Link to the section that answers the question when the target file is long: the detail files are section-addressed on purpose, and a link to a 2,000-line file's top is a link the reader must redo.
- Anchors are stable kebab-case ids declared with `<a id="..."></a>` near the heading they anchor. Heading-text-derived anchors are fragile across heading rewordings; declared anchors survive rewording, which is why the pack declares them.
- Cross-pack links are allowed and used sparingly: this volume cites the plan pack's laws, FAQ, and migration template by relative path, because a skills pack that pretends the rest of the library does not exist will restate it instead, and restatement drifts.

<a id="15-5-text-mechanics"></a>

### 15.5 Text mechanics

- ASCII only. No em dashes, no smart quotes, no unicode arrows; the pack writes "->" and writes out ranges. The files are read in terminals and diffed in tools that do not all agree on encoding, and ASCII is the only charset every one of them renders.
- Hard-wrap prose at roughly 78 columns. The band is a habit inherited from the pack's oldest files, and it survives because diffs of wrapped prose stay reviewable: a one-word edit changes one line, not one paragraph.
- Fence every template and every artifact, and label the fence: `text` for prose forms, `yaml` for card fragments, `markdown` for SKILL.md skeletons. The label is what tells a renderer and a reader what the block is.
- Fence markers come in pairs; before a file ships, the count of lines that begin with triple backticks is checked for evenness. An unbalanced fence turns every heading below it into code, which is the most expensive cosmetic failure a detail file can have.
- No tabs, ever; two spaces for continuation indents under list items, matching the wrapped-prose habit.
- Heading levels: one `#` for the file, `##` for numbered sections, `###` for numbered subsections. Skipping levels to make a heading look bigger breaks the outline every navigation tool builds.
- Tables keep their pipe rows on one line, even when the line is long; wrapped table rows are unreadable in every renderer, and a two-line table row is a table that has stopped being a table.

<a id="15-6-growing-splitting-and-retiring"></a>

### 15.6 Growing, splitting, and retiring

Split a detail file when either trigger fires: a section passes roughly 400 lines and has its own table of contents worth of content, or two audiences clearly diverge - the operators who run the thing and the authors who extend it. The split is mechanical, and the mechanics matter more than the judgment: the moved content goes to a new file that opens with the standard opening block, the old location is left a pointer of two or three lines that says what moved and where, and both files' tables of contents are updated in the same change. A split that leaves the old file silent about the move is how broken references are born, and broken references are the weekly review's first prune.

Retire a file when its subject is gone: the workflow it documented no longer exists, or its content has been absorbed into a better-shaped file. Retirement is not deletion. The file is replaced by a short note saying what it was, what replaced it, and when the decision was recorded; the routing table and any file that linked to it are updated in the same change; and the changelog records the retirement with its reason. The pack's files are citations for each other; a silent deletion is a broken citation wherever the link lived.

Version the paperwork the way the [templates volume's](skill-templates-and-evaluation.md) versioning chapter versions skills: major for behavior changes (a new gate, a changed routing order), minor for added guidance, patch for corrections. The changelog lives in the file that changed, at the bottom, newest first, one line per change with the reason. The quarterly review reads the changelogs the way the risk register is read: looking for the entries that stopped matching the file's reality.

<a id="15-7-convention-checks"></a>

### 15.7 Convention checks

- [ ] The file opens with the standard block: title, anchor, purpose, "does not restate" sentence, table of contents.
- [ ] Every link is relative and named in prose on first mention; no repo-absolute paths, no bare URLs.
- [ ] Rule and law IDs are cited with their names.
- [ ] The file sits inside its band, and every section ends in something checkable.
- [ ] Fences are labeled and balanced; the triple-backtick count is even.
- [ ] Prose is hard-wrapped near 78 columns; tables are one line per row; no tabs anywhere.
- [ ] The file is ASCII throughout; a non-ASCII scan is part of the pre-ship check.
- [ ] Heading levels step one at a time; anchors are declared, stable, and kebab-case.
- [ ] Any section that moved or was retired left a pointer, and the changelog says so.

## 16. The skill review worksheet

<a id="16-the-skill-review-worksheet"></a>

A skill review is a structured read of a new or changed skill against this volume's standards, and it happens at three moments: before the skill enters the routing table (paired with its probe run), at the quarterly review the [templates volume's](skill-templates-and-evaluation.md) maintenance chapter schedules, and after any task that exposed a gap. The reviewer is anyone but the author, which is the same rule every honest review in the pack follows; the author's confidence is not evidence, and the worksheet exists precisely so the review does not depend on the reviewer's taste.

The worksheet's rows are audit questions, in the gate manual's sense: each names what a good answer looks like and the failure it catches, so the review produces findings instead of impressions. It is deliberately redundant with the checks sections scattered through this volume - the worksheet is the consolidated form, and the per-section checks remain the author's own pre-review pass.

<a id="16-1-running-a-review"></a>

### 16.1 Running a review

1. Read the entry file end to end once, without the worksheet, forming no notes; the second pass is the worksheet's.
2. Run the description lint (section 3.6) and then the probe set (section 14) with the reviewer watching the routing decisions, not the author's narration.
3. Work the worksheet in order, marking each row verified, not verified, or not applicable with a one-clause reason - the gate manual's three verdicts, no fourth.
4. Read one detail file sampled at random against the conventions (section 15), if the skill has detail files; the sample is a spot check, not an audit.
5. Compare the skill against its nearest neighbor for collision, per section 2.2's behavioral test: do the two descriptions route the same task differently?
6. Write the verdict and the findings into a review note kept beside the skill's probes, and record the decision per R-META-41.

<a id="16-2-the-worksheet"></a>

### 16.2 The worksheet

| # | Question | What a good answer looks like | Failure it catches |
| --- | --- | --- | --- |
| 1 | Does the name follow section 2's rules? | Lowercase-hyphenated, domain noun, no suffix | Marketing names that route nothing |
| 2 | Does the name grep clean against the pack? | No duplicate, no behavioral collision | Two skills that route the same way |
| 3 | Do name and description divide the labor? | Name anchors the domain; description carries triggers | A description that restates the name |
| 4 | Does the description open with "Use when"? | Third person, present tense, contract-first | Title-style descriptions |
| 5 | Do activation phrases name object, verb, precondition? | Two to four shapes in the requester's words | Wishes ("when performance matters") |
| 6 | Is there at least one anti-trigger per lookalike? | Two minimum, each with an observable discriminator | Contracts that can only say yes |
| 7 | Does the first sentence survive truncation? | Stem plus first phrase stand alone | Contracts whose trigger arrives in sentence three |
| 8 | Is the description free of borrowed intensity? | No "comprehensive", "powerful", "holistic" | Adjectives doing routing work |
| 9 | Is the purpose falsifiable? | Names output and the rule that makes it work | Purposes that could not be wrong |
| 10 | Does "When not to activate" reach the floor of two? | Two anti-triggers with discriminators | The section 4.3 first skip |
| 11 | Is every workflow step verb-first and ordered? | Swapping two steps is impossible without breaking the design | Step lists that are wishes |
| 12 | Does every step name its evidence? | Artifact, command output, or record, at a named tier | Sessions that cannot verify they ran the step |
| 13 | Do steps carry failure exits? | Stop, shrink, or escalate; never "fix quietly" | Workflows that improvise under anomaly |
| 14 | Are standards stated with force? | MUST and SHOULD, per the keyword table | Aspirations ("write good code") |
| 15 | Does implementation guidance name real decision points? | Judgment the steps hide, in paragraphs | The section 4.3 second skip, and generic output |
| 16 | Are anti-patterns triads? | Pattern, why, fix - all three, each time | Lists of dislikes |
| 17 | Are quality checks testable and gate-mapped? | Each line settles from an artifact at a tier | Checks that cannot fail |
| 18 | Are references relative, named, and section-addressed? | One-click traceability to authority | Bare URLs and broken provenance |
| 19 | Does external material carry source notes? | Status line says exactly what was read | Claims about sources nobody read |
| 20 | Is the knowledge base honest? | Exists, or says "none yet" with its creating condition | Empty promises of depth |
| 21 | Does a probe set exist, and when did it last run? | Beside the skill, with a run log | Descriptions never tested |
| 22 | Does the probe set include a NO-SKILL case? | The restraint probe, in every run | Routers that cannot say no |
| 23 | Does the file sit in its band with conventions held? | Band, fences, ASCII, links per section 15 | Line-count theater and broken fences |
| 24 | Is there a changelog entry for the last change? | One line, newest first, with the reason | Untraceable behavior changes |

<a id="16-3-calibrating-against-the-examples"></a>

### 16.3 Calibrating against the three examples

The worksheet's rows are easier to apply with the calibration set in hand, and each cluster of rows has a natural reference point among the three examples:

| Worksheet area | Compare against | What the comparison shows |
| --- | --- | --- |
| Name (rows 1-3) | Section 13's `collestro-assistant-pro` | Every naming rule at once, broken |
| Description (rows 4-8) | Sections 11 and 12 side by side | The same domain, contracted and uncontracted |
| Activation and anti-triggers (rows 5-6, 10) | Section 12's empty "not" list | The over-routing failure the floor prevents |
| Workflow (rows 11-13) | Section 12's four wishes, then section 11's seven steps | What evidence-per-step changes |
| Standards (row 14) | Section 12's aspirations, section 11's MUST/SHOULD | The force a standard needs to be citable |
| Guidance (row 15) | Section 11's three guidance paragraphs | Decision points as paragraphs, not vibes |
| Anti-patterns (row 16) | Section 12's list of dislikes | Triads against bare patterns |
| Checks (row 17) | Section 12's affirmations, section 11's gate-mapped lines | What can fail versus what can be affirmed |
| Probes (rows 21-22) | Section 14's worked mini-run | A run log with a miss, a diagnosis, and a re-run |

A reviewer who has internalized the three examples runs the worksheet from memory; the worksheet is for the reviewer who has not, which is most reviewers on any given day, and that is by design - the pack's standards live in files, not in veterans.

<a id="16-4-the-verdict"></a>

### 16.4 The verdict

The review ends in one of three verdicts, and the vocabulary is fixed. **Accept** enters the skill into the routing table, with the probe run attached to the review note. **Accept with notes** enters it with named findings that are Advisory in the catalog's severity terms - a weak guidance paragraph, a missing changelog line - each with an owner and a date. **Reject** returns the skill with the repair order of section 13, or section 12's compressed repair table where the failures are shallower, and a rejection says which verdict would change it, because a review that cannot name its own reversal condition is an opinion with a checkbox.

The verdict and the findings are recorded beside the probes, in the skill's folder, and the decision is recorded per R-META-41 with its reversal condition per R-META-42. When a later task invalidates a finding - the gap R-META-43 exists for - the skill's changelog and the review note are updated in the same change, which is how the review trail stays a record instead of decaying into folklore.

<a id="16-5-review-checks"></a>

### 16.5 Review checks

- [ ] The review was done by someone other than the author.
- [ ] Every worksheet row carries one of the three verdicts, and no row was left blank.
- [ ] The probe run was watched, not narrated; requests went in verbatim.
- [ ] The neighbor-collision check ran against the skill's actual nearest neighbor, not the intended one.
- [ ] The verdict names its reversal condition.
- [ ] The review note lives beside the probes, and the decision is recorded with R-META-41's fields.

## 17. The authoring checklist

<a id="17-the-authoring-checklist"></a>

The checklist consolidates the per-section checks of this volume into the pre-ship pass: run it once before the probe set (so the probes test a description that survives the lint) and once before the review (so the reviewer's findings are new information, not your own lint). Each line names where its authority lives, so a failed line links to its fix. The checklist is a table, not prose, because it is run row by row, and a row that does not apply is marked not applicable with its one-clause reason.

<a id="17-1-name-and-description"></a>

### 17.1 Name and description

| # | Check | Authority |
| --- | --- | --- |
| 1 | The name is lowercase-hyphenated and names a domain or a narrow operation | Section 2.1 |
| 2 | The name carries no marketing suffix, codename, or version number | Section 2.1 |
| 3 | The name greps clean; no behavioral collision with a neighbor | Section 2.2 |
| 4 | Name and heading agree with the frontmatter, one spelling everywhere | Section 2.1 |
| 5 | The description opens with "Use when" or "Use" | Section 3.1 |
| 6 | Two to four activation phrases, each with object, verb, precondition | Section 3.2 |
| 7 | At least two anti-triggers, each with an observable discriminator | Section 3.3 |
| 8 | The first sentence stands alone under truncation | Section 3.4 |
| 9 | No borrowed intensity words anywhere in the description | Section 3.4 |
| 10 | The scope line names outputs, not audiences or qualities | Section 3.1 |
| 11 | The YAML card's trigger fields agree with the description | Section 3.4 |

<a id="17-2-skeleton-and-detail-files"></a>

### 17.2 Skeleton and detail files

| # | Check | Authority |
| --- | --- | --- |
| 12 | Purpose is falsifiable: it names output and the rule that makes it work | Section 4.2 |
| 13 | Activation conditions carry preconditions; the "not" list reaches two | Section 4.3 |
| 14 | Workflow steps are ordered, verb-first, and name their evidence | Section 4.1 |
| 15 | Standards use MUST/SHOULD deliberately; none is an aspiration | Section 4.5 |
| 16 | Implementation guidance names at least one real decision point | Section 4.3 |
| 17 | Every anti-pattern is a full triad | Section 4.3 |
| 18 | Every quality check is testable and, where applicable, gate-mapped | Section 4.5 |
| 19 | References are relative, named on first mention, section-addressed | Section 15.4 |
| 20 | External material carries a source note with a Status line | Section 10 |
| 21 | The knowledge base exists or says "none yet" with its condition | Section 4.1 |
| 22 | Any rules catalog: every rule has severity, statement, verification | Section 5 |
| 23 | Any laws entry: attribution careful, edge cases named, rules traced | Section 6 |
| 24 | Any workflow file: failure exits present; one recurring situation each | Section 7 |
| 25 | Any checklist: evidence hints written with the check, tiers named | Section 8 |
| 26 | Any FAQ: answers move decisions, cite authority by relative path | Section 9 |

<a id="17-3-probes-and-conventions"></a>

### 17.3 Probes and conventions

| # | Check | Authority |
| --- | --- | --- |
| 27 | The probe set exists beside the skill, with a run log | Section 14.6 |
| 28 | Four positives, four negatives, two boundaries; every activation phrase exercised | Section 14.1 |
| 29 | A NO-SKILL case is in the set and stays in every run | Section 14.6 |
| 30 | Probes came from real requests; every real mis-route became a probe | Section 14.6 |
| 31 | The probes ran before the skill entered the routing table | Section 14, preamble |
| 32 | The neighbor's negative probes ran after the last description edit | Section 14.3 |
| 33 | The file opens with the standard block and a table of contents | Section 15.3 |
| 34 | Every section ends in something checkable; no duplicated paragraphs | Section 15.2 |
| 35 | The file sits in its band; sections over ~400 lines are split candidates | Section 15.6 |
| 36 | Fences labeled and balanced; the backtick count is even | Section 15.5 |
| 37 | ASCII throughout; no tabs; prose wrapped near 78 columns | Section 15.5 |
| 38 | Anchors declared and stable; heading levels step one at a time | Section 15.5 |
| 39 | Links are relative and named; rule IDs cited with names | Section 15.4 |
| 40 | The changelog has one line for this change, with the reason | Section 15.6 |

## 18. Filled detail-file examples

<a id="18-filled-detail-file-examples"></a>

The skeletons in sections 5 to 10 show shape; the pack's own convention for templates asks for more. Every template in this library is presented the same way - blank form, filled example, and a checkable ending - because a skeleton alone teaches the fields and the example teaches the register. This section fills one specimen of each detail-file type for the fictional `collestro-data` skill of section 11. The skill, its rules, and its sources are fiction; the register is not. Where a specimen would conflict with the skill's stated age (eleven tasks, no catalog yet), the specimen is framed as the first entry of the file the skill would start when its condition arrives.

<a id="18-1-a-filled-rule-entry"></a>

### 18.1 A filled rule entry

The first entry of the rules catalog `collestro-data` would start when its third recurring judgment call arrives (section 11's own words). It fills section 5.2's skeleton exactly.

```text
### R-DATA-03: Every destructive step is gated and last

**Severity:** Blocking. Specializes the purpose rule: the database is
the one layer where "mostly done" loses data.

**Statement.**
- A schema change MUST order its destructive steps (drops, type
  changes on hot tables, constraint removals) after every additive
  step, in their own phase.
- A destructive step MUST open only when a numeric gate has been
  observed for a stated duration: zero reads of the old shape, or
  zero writes, as the step's evidence requires.
- A destructive step's rollback MUST be rehearsed before the step's
  gate review, with the rehearsal's date and duration recorded.
- A team MAY bundle a drop with its migration only when the table
  holds no user data, which the census of consumers must state.

**Rationale.** Destructive steps convert two-way decisions into
one-way ones at the moment they run, not at the moment they are
planned. Bundled with the move, they double the blast radius of both
and put the rollback out of reach exactly when it is needed; the
incidents that follow are indistinguishable from the migration that
caused them only in hindsight, which is too late to matter.

**Named violations.**
- `Drop-And-Run` - the drop rides along in the same release as the
  migration, unobserved, unrolled-back.
- `Gate-By-Meeting` - the destructive step opens because a meeting
  agreed, with no number observed for any duration.
- `Rehearsal-Later` - the rollback is designed during the incident
  it was meant to prevent.

**Verification.** The audit question: "show me the phase table, the
gate's number and duration, and the rehearsal's date." The evidence
a compliant session leaves: the migration plan's phase table with
the destructive step last, the gate criterion with its observation
window, and a rehearsal log entry with a date and a duration.

**Scenario (good / bad).**
Good: "Dropping `orders_json` opens only after 30 days of zero reads
measured at the edge; the gate review is 2026-04-20, and the
rehearsal on 2026-04-06 took 6 minutes."
Bad: "We'll drop the JSON column in the same deploy once the
backfill looks done" - looks to whom, measured how, rolled back how.

**Edge case.** A table with no user data and no consumers can bundle
its drop, and the census is what proves the "none". The rule bends
on the evidence, never on the deadline: a release train is not a
gate criterion.
```

<a id="18-2-a-filled-laws-entry"></a>

### 18.2 A filled laws entry

The laws entry the same file would carry for the force that explains most of its rules. It fills section 6.1's skeleton, and its attribution follows section 6.2's honesty rules by naming itself as synthesized.

```text
### LAW-DATA-01: The Backfill Law

**Originator.** Synthesized for this pack; no single originator. The
force descends from the reversible-decision reasoning in the plan
pack's laws volume (../../collestro-plan/laws/planning-laws.md,
LAW-P-11) and from the expand-and-contract discipline that pack's
migration template enforces. Stated here as a data-movement force
because that is where this skill meets it.

**Statement.** Data moves at the speed of its slowest constraint -
lag budgets, batch checkpoints, reconciliation windows - while code
moves at the speed of its fastest deploy. Every plan that assumes
the two move together is wrong by exactly the gap between them.

**How it operates here.** A migration ships in an afternoon; its
backfill runs for a week at a batch size the rehearsal validated.
The gap is where the incidents live: the code that reads both
shapes, the job that races the backfill, the window where neither
shape is fully true. The law explains why R-DATA-03 orders
destructive steps last (the gap has not closed yet), why backfills
must be resumable and throttled (the gap is measured in days, and
days have failures), and why the old shape stays readable through
the observation window (the gap is where the readers still are).

**Diagnostic signs.**
- The migration's deploy is done and the backfill's ETA is "a few
  days, depends".
- A job reads the old shape, the new shape, or both, and nobody
  wrote down which.
- Reconciliation reports arrive after the cutover decision was
  made.

**Where it weakens.** Small data moves at code speed: a thousand-row
table needs no expand-contract theater, and applying the law's full
machinery to one is the paperwork failure the smallest-sufficient-
structure rule exists to prevent. The law binds when the gap is
measurable, not when it is imaginary.

**Rules it explains.** R-DATA-03 (destructive steps wait for the
gap to close); the standards' backfill requirements (the gap's
machinery); the old-shape-readability SHOULD (the gap's readers).

**One-line hook.** The deploy is not the migration; the migration is
the week the data spends catching up.
```

<a id="18-3-a-filled-workflow-entry"></a>

### 18.3 A filled workflow entry

The workflow `collestro-data` runs when a deploy just shipped and the data looks wrong - the skill's most time-pressured situation, where the workflow earns its keep by having decided the order in advance. It fills section 7.1's skeleton.

```text
## WF-DATA-01: Mid-incident schema triage

**Trigger.** A deploy shipped within the last 48 hours and the data
is wrong, missing, or duplicated, and the suspect list includes a
schema change.

**Preconditions.** The deploy diff is available. Someone is present
who can stop jobs. The incident channel exists and this triage
happens inside it, not in a side thread.

**Inputs.** The deploy diff; the migration log; row counts for the
affected tables before and after; the incident's first report.

**Steps.**
1. Freeze destructive paths: pause jobs and deploys that could drop,
   truncate, or overwrite. Evidence left: a list of paused jobs with
   timestamps in the incident channel. Failure exit: a job that
   cannot be paused is escalated to its owner immediately; do not
   wait for step 4.
2. Snapshot the state: row counts, checksums on the affected tables,
   and the migration log's last lines. Evidence left: the snapshot
   note in the incident channel, timestamped.
3. Identify the change: which migration ran, what it moved, and what
   it left half-done. Applies: R-DATA-03's phase-table reading.
   Evidence left: one paragraph naming the change and its
   reversibility class. Failure exit: if the change cannot be
   identified within the deploy window's diff, stop triage and
   escalate; guessing here creates a second incident.
4. Decide the direction: revert (the change is two-way and the
   revert is cheaper than the forward fix) or forward-fix (the
   change is one-way, or the revert would lose data written since).
   The reversibility class decides, and the decision is recorded in
   the incident channel with its reason. Evidence left: the decision
   line.
5. Run the checks: the skill's quality checks, adapted to the
   incident, and the reconciliation that proves the data is whole.
   Evidence left: the verification table in the incident report.

**Decision points.**
- At step 4: revert or forward-fix, decided by the reversibility
  class and the cost comparison; recorded in the incident channel.

**Gate mapping.** Steps 2 and 5 produce Gate 4's evidence; step 4's
recorded decision feeds Gate 7's reflection.

**Deviation rule.** If the incident's shape makes the order wrong -
for example, data is actively being lost - the session records the
deviation and its reason in the incident channel and proceeds; the
quarterly review reads deviations for patterns.

**Done criteria.** The direction is decided and recorded, the data
is whole by reconciliation, the checks have run with their verdicts,
and the reflection note names what the skill or the migration
template should learn from this incident.
```

<a id="18-4-a-filled-checklist-excerpt"></a>

### 18.4 A filled checklist excerpt

Three rows of the checklist the skill runs before any migration ships, with evidence hints at the tiers section 8 defines, plus one worked marking that shows the three verdicts in use.

```text
# collestro-data checklist: pre-migration
| # | Check (the audit question) | Evidence hint (artifact + tier) |
| --- | --- | --- |
| 1 | Is every destructive step last, gated, and rehearsed? | The phase table plus the rehearsal log entry with date and duration, E3 |
| 2 | Does the backfill resume from a checkpoint after a kill? | The rehearsal log showing the deliberate kill and resume, E4 (rerunnable) |
| 3 | Is row-count reconciliation clean over the backfilled set? | The reconciliation report for the completed batches, E4 (rerunnable command) |

Marking, worked:
1 - Verified: phase table shows drop last; gate 30 days zero reads;
    rehearsal 2026-04-06, 6 minutes. (E3, artifact cited)
2 - Not verified: rehearsal ran without the kill step. Cheapest
    method that would settle it: one rehearsal run with the kill.
3 - Not applicable: this change backfills nothing (additive column,
    default-filled); the precondition "backfilled set" is absent.
```

The excerpt shows the discipline's texture: row 1 passes at E3 because it is about artifacts that already exist, row 2 fails at the only tier that can settle it, and row 3 is a legitimate not-applicable because its precondition is absent by design, not by omission. A marking that said "verified" for row 2 on the strength of a rehearsal without the kill would be tier inflation - the exact failure the gate manual names.

<a id="18-5-a-filled-faq-entry"></a>

### 18.5 A filled FAQ entry

The FAQ entry `collestro-data` accumulates first, because it is the question every team asks first. It fills section 9.1's skeleton.

```text
### Q-07 - Can we ship the index with the feature?

Usually yes for adding one: adding an index is an additive step, and
additive steps are two-way. The condition is the measurement, not
the calendar: the index decision cites a plan or latency taken
before and after on realistic data (R-DATA-04's verification), and
on a hot table the write-amplification cost is stated, because the
index is paid on every write forever.

When not to: on a table hot enough that the index's build itself is
an incident - row counts in the hundreds of millions or a table
already near its I/O budget. There the index becomes a planned
change with its own window, not a line in the feature's deploy.

When not to, again: dropping or rebuilding an index. That is a
destructive step and answers to R-DATA-03: gated, last, rehearsed.
Shipping it "with the feature" is the Drop-And-Run pattern wearing
a helpful name.

Related: Q-03 (how to take the baseline), Q-11 (the hot-table
question, and what "hot" means numerically).
```

<a id="18-6-a-filled-source-note-excerpt"></a>

### 18.6 A filled source-note excerpt

The source note a skills author writes before borrowing anything from outside the pack. This specimen is for a fictional repository; the shape and the discipline are real, the content is not. It fills section 10.1's skeleton, abbreviated to the fields that show the register: Status, one body section, and the section the discipline exists to require.

```text
# Source note: acme-corp/query-playbooks (fictional specimen)

**Link:** https://git.example.com/acme-corp/query-playbooks
**Status:** fetched (repository landing page and README, read in
this pass on 2026-12-07). The three playbook files named in the
README were NOT opened; statements below come only from the landing
page and the README. Where that boundary matters, it is repeated
inline.

## What it is
[repo] A collection of three query-playbook documents, indexed from
the README, MIT licensed. [repo] The README describes the playbooks
as "review checklists for slow queries", which makes it a checklist
source, not a measurement methodology source; the distinction matters
for what this pack can honestly borrow.

## What was not verified
- The contents of all three playbook files (not opened; the README's
  one-line summaries are the only evidence of their content).
- Whether the checklists match current database behavior or any
  specific engine version; the README names no versions.
- The repository's maintenance status; the last-commit date is a
  moving number and is not reproduced here.
```

The Status line is the note's integrity, and the "not verified" list is where the discipline pays: a reader of this specimen knows exactly what the pack read, what it did not, and therefore what weight every [repo] claim above can carry. A note without that list has not saved effort; it has moved the uncertainty into the reader's blind spot.

<a id="18-7-what-the-specimens-share"></a>

### 18.7 What the specimens share

Read together, the five specimens share the properties that separate a filled example from a filled-in form. Every one ends in something checkable: a gate with a number and a duration, a law with its weakening conditions, a workflow with done criteria, a checklist row with a tier, a note with a not-verified list. Every one names its authorities: rule IDs, law IDs, gate numbers, relative paths. And every one says plainly where its evidence stops - the law admits it is synthesized, the note admits what it did not read, the marking admits the one row that failed. That register is what the examples in sections 11 to 13 calibrate for the entry file; this section calibrates it for everything the entry file grows into.

- [ ] A filled specimen exists for each detail-file type the skill actually ships.
- [ ] Each specimen ends in something checkable and names its authorities.
- [ ] Each specimen states where its evidence stops.
- [ ] Fictional specimens are marked as fiction; real ones cite their sources' notes.

## 19. The authoring loop on one page

<a id="19-the-authoring-loop-on-one-page"></a>

The volume's sections are reference material; this page is the loop they serve, compressed to the form a session keeps open while working. The loop runs in order, and each step names the evidence it leaves, because an authoring session that skips its own evidence discipline has no standing to require anyone else's. The step numbers here are the loop's order, not the section numbers' order; sections 5 to 10, for instance, are consulted from loop steps 6 and 7 as the skill's size justifies them.

```text
 1. Propose.  Name the domain and the gap it fills. Argue from the
    routing table and the non-duplication rule; record the decision
    with its reversal condition (R-META-41, R-META-42).
    Evidence: the recorded decision.

 2. Name.  Apply section 2's rules; grep the pack for literal and
    behavioral collisions.
    Evidence: the grep result and the collision check.

 3. Describe.  Section 3's four parts, in order. Writing the
    anti-triggers first is allowed and often better.
    Evidence: the description, self-linted against 3.6.

 4. Probe.  Build the set from section 14 (four positives, four
    negatives, two boundaries), run it uncoached, fix the
    description - never the probes - and re-run with the
    neighbors' negatives.
    Evidence: the probe set with its run log.

 5. Skeleton.  Fill section 4's annotated blank. The "not" list and
    the guidance paragraphs are written here, not later.
    Evidence: the entry file draft.

 6. Detail files as earned.  Sections 5 to 10's skeletons, only for
    the files the skill's age justifies; fill one specimen per
    shipped type at section 18's register.
    Evidence: the detail files, each with its checkable ending.

 7. Check.  Run section 17's rows; fix what fails; mark what does
    not apply with its one-clause reason.
    Evidence: the marked checklist.

 8. Review.  Section 16's worksheet, run by someone who is not the
    author; verdict with its reversal condition.
    Evidence: the review note beside the probes.

 9. Ship to the table.  The entry file's routing row, the YAML card
    agreeing with the description, and the output-level eval run
    from the templates volume's harness - in that order.
    Evidence: the routing row, the card, the eval score.

10. Maintain.  Quarterly review; every real mis-route becomes a
    probe; every task-exposed gap updates the skill (R-META-43);
    every change gets a changelog line and a version per the
    templates volume's rules.
    Evidence: the run log, the changelog, the version.
```

<a id="19-1-where-the-loops-evidence-lives"></a>

### 19.1 Where the loop's evidence lives

| Step | Evidence | Where it is recorded |
| --- | --- | --- |
| 1 Propose | The recorded decision | The skill's folder, with the review notes |
| 2 Name | Grep and collision results | Same note |
| 3-4 Describe, probe | The probe set and run log | `evals/trigger-probes.md`, or the skill's notes |
| 5-6 Draft | The entry file and detail files | The skill's own files |
| 7 Check | The marked checklist | Beside the probes, with the run log |
| 8 Review | The worksheet verdict | The review note, with R-META-41's fields |
| 9 Ship | Routing row, card, eval score | The entry file, the card, the eval log |
| 10 Maintain | Mis-route probes, changelog, version | The probe set, the file bottoms, the card |

The table's point is that nothing in the loop is recorded nowhere. An authoring session that cannot produce step evidence did not run the step, and a reviewer who cannot find the evidence treats the step as not run - the same standard the gates apply to implementation work, applied to the paperwork that produces it.

<a id="19-2-loop-checks"></a>

### 19.2 Loop checks

- [ ] The loop ran in order; steps skipped are marked skipped with a reason, not silently.
- [ ] The probe run (step 4) preceded the review (step 8), and the description did not change between them without a re-run.
- [ ] The eval harness ran after the probes, not instead of them; routing and output are scored separately.
- [ ] Every step's evidence exists where the table says it lives.

## 20. Closing

<a id="20-closing"></a>

The volume opened by calling a skill two contracts, and the closing can now be exact about what that means in practice. The routing contract is four sentences long, it is the only part of the skill the router sees, and it is decided by the probe run, not by the author's confidence in it. The behavior contract is everything else - the skeleton, the detail files, the checks - and it is decided by whether two sessions running the same task produce the same evidence. Every section of this volume serves one of those two contracts, and the fastest diagnosis for a skill that misbehaves is to ask which contract failed: a mis-route is the routing contract, and a generic or unverifiable output is the behavior one.

The volume does not decide what skills should exist, and it declines deliberately: that decision belongs to the routing table's owners, argued from non-duplication and context cost. What this volume owns is the standard the answer must meet once the decision is made - and the standard cuts both ways. A skill that fails it is repaired by the repair order in section 13; a skill that meets it is still subject to the quarterly review, the mis-route probe, and the gap-driven update, because a skill's contracts are claims about behavior, and claims about behavior are re-verified on a schedule or they are decoration.

Effort proportioning is the quiet rule behind every section, and the closing states it once, plainly. The pack does not need more skills; it needs skills that route when they should, stay quiet when they should not, and produce evidence when they run. A small skill that does those three things is worth more than a large one that does them by accident, and every template in this volume - the skeletons, the specimens, the probes, the worksheet - is sized to be used proportionally: take the smallest set of sections that closes the task's risks, record what you dropped, and let the quarterly review judge whether the drop held.

```text
Changelog
---------
2026-12-07  Initial volume: name discipline, description authoring,
            annotated skeleton, six detail-file skeletons, three
            worked skills, trigger testing, pack conventions,
            review worksheet, authoring checklist, filled
            specimens, the loop.
```
